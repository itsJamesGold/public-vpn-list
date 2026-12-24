package com.zvpn.auth

import android.content.Context
import android.content.Intent
import android.util.Log
import com.google.android.gms.auth.api.signin.GoogleSignIn
import com.google.android.gms.auth.api.signin.GoogleSignInOptions
import com.google.firebase.auth.FirebaseAuth
import com.google.firebase.auth.FirebaseUser
import com.google.firebase.auth.GoogleAuthProvider
import com.zvpn.domain.ads.PointsManager
import com.zvpn.domain.auth.UserAuthManager
import com.zvpn.domain.auth.UserSession
import com.zvpn.domain.billing.UserTier
import kotlinx.coroutines.Dispatchers
import kotlinx.coroutines.flow.MutableStateFlow
import kotlinx.coroutines.flow.StateFlow
import kotlinx.coroutines.flow.asStateFlow
import kotlinx.coroutines.tasks.await
import kotlinx.coroutines.withContext
import org.json.JSONObject
import java.net.HttpURLConnection
import java.net.URL

class FirebaseAuthManager(private val context: Context) {

    private val TAG = "FirebaseAuthManager"

    // Official Web Client ID from Firebase Console (client_type: 3)
    private val WEB_CLIENT_ID = "618576060813-lce4v7sepii5e6ohua4ct4hflkg1mju7.apps.googleusercontent.com"

    private val auth = FirebaseAuth.getInstance()

    private val _currentUser = MutableStateFlow<FirebaseUser?>(auth.currentUser)
    val currentUser: StateFlow<FirebaseUser?> = _currentUser.asStateFlow()

    val isSignedIn: Boolean get() = auth.currentUser != null

    private val gso = GoogleSignInOptions.Builder(GoogleSignInOptions.DEFAULT_SIGN_IN)
        .requestIdToken(WEB_CLIENT_ID)
        .requestEmail()
        .build()

    val googleSignInClient = GoogleSignIn.getClient(context, gso)

    fun getSignInIntent(): Intent = googleSignInClient.signInIntent

    suspend fun handleSignInResult(data: Intent?): Result<FirebaseUser> = runCatching {
        val account = GoogleSignIn.getSignedInAccountFromIntent(data).await()
        val credential = GoogleAuthProvider.getCredential(account.idToken, null)
        val authResult = auth.signInWithCredential(credential).await()
        val user = authResult.user ?: throw Exception("Sign-in failed")
        _currentUser.value = user

        // Fetch fresh Firebase ID Token
        val idToken = runCatching { user.getIdToken(true).await()?.token }.getOrNull() ?: ""

        // Update local session
        UserAuthManager.updateSession(
            UserSession(
                userId = user.uid,
                email = user.email.orEmpty(),
                displayName = user.displayName.orEmpty(),
                isAnonymous = false,
                token = idToken,
            )
        )

        // Sync with Cloudflare Edge KV (Restores cloud points, sets sole active device & checks transfer limit)
        val syncResult = syncWithCloudflareEdge(user, idToken)
        syncResult.getOrThrow()

        user
    }

    suspend fun syncWithCloudflareEdge(user: FirebaseUser, idToken: String): Result<Pair<Int, Boolean>> = withContext(Dispatchers.IO) {
        runCatching {
            val url = URL("https://z-vpn.site/api/v1/auth/firebase-login")
            val conn = url.openConnection() as HttpURLConnection
            conn.requestMethod = "POST"
            conn.doOutput = true
            conn.connectTimeout = 12000
            conn.readTimeout = 12000
            conn.setRequestProperty("Content-Type", "application/json")
            conn.setRequestProperty("Authorization", "Bearer $idToken")
            val targetUid = if (user.uid.startsWith("user_")) user.uid else "user_${user.uid}"
            conn.setRequestProperty("X-Device-ID", targetUid)
            conn.setRequestProperty("X-User-Email", user.email ?: "")
            conn.setRequestProperty("X-Device-MAC", PointsManager.getHardwareMac())
            conn.setRequestProperty("X-Network-ID", PointsManager.getNetworkId())

            val jsonBody = JSONObject().apply {
                put("uid", user.uid)
                put("email", user.email ?: "")
                put("name", user.displayName ?: "")
                put("local_points", PointsManager.totalPoints.value)
            }.toString()

            conn.outputStream.use { os ->
                os.write(jsonBody.toByteArray(Charsets.UTF_8))
            }

            val responseCode = conn.responseCode
            if (responseCode in 200..299) {
                val respText = conn.inputStream.bufferedReader().use { it.readText() }
                val jsonObj = JSONObject(respText)
                // Keep the server session token: it is what proves the account on later calls.
                val sessionToken = jsonObj.optString("session_token", "")
                if (sessionToken.isNotBlank()) {
                    UserAuthManager.updateSession(UserAuthManager.session.value.copy(token = sessionToken))
                }
                val cloudPoints = jsonObj.optInt("total_points", 0)
                val referralCode = jsonObj.optString("referral_code", "")
                val transferred = jsonObj.optBoolean("transferred", false)

                // Sync Tier and Subscription Info from Cloudflare KV
                val tierObj = jsonObj.optJSONObject("tier_info")
                if (tierObj != null) {
                    val tierStr = tierObj.optString("tier", "free").lowercase()
                    val validUntil = tierObj.optLong("valid_until", 0L)
                    val isPro = tierStr.contains("premium") || tierStr.contains("vip") || tierStr.contains("plus")
                    UserAuthManager.setProStatus(isPro, validUntil)
                    if (isPro) {
                        val cloudTier = if (tierStr.contains("plus") || tierStr.contains("vip")) UserTier.PremiumPlus else UserTier.Premium
                        com.zvpn.billing.BillingManager.instance?.setCloudTier(cloudTier)
                    }
                }

                Log.i(TAG, "Cloudflare Edge Auth Sync Successful: Points=$cloudPoints, RefCode=$referralCode, Transferred=$transferred")
                PointsManager.syncCloudPoints(cloudPoints, referralCode)
                Pair(cloudPoints, transferred)
            } else if (responseCode == 403) {
                val errText = conn.errorStream?.bufferedReader()?.use { it.readText() } ?: ""
                val errJson = runCatching { JSONObject(errText) }.getOrNull()
                val errMsg = errJson?.optString("error") ?: "Device transfer limit reached: Account is locked to previous device."
                Log.w(TAG, "Device transfer rejected: $errMsg")
                signOut()
                throw IllegalStateException(errMsg)
            } else {
                Log.w(TAG, "Cloudflare Edge Auth Sync Warning: HTTP $responseCode")
                Pair(PointsManager.totalPoints.value, false)
            }
        }
    }

    /**
     * Checks if the current local device is still the sole active device for the Google account.
     * If the account was logged into on another phone, this returns false and signs out locally.
     */
    suspend fun verifySessionValidity(): Boolean = withContext(Dispatchers.IO) {
        val user = auth.currentUser ?: return@withContext true
        try {
            val url = URL("https://z-vpn.site/api/v1/user/points")
            val conn = url.openConnection() as HttpURLConnection
            conn.requestMethod = "GET"
            conn.connectTimeout = 8000
            conn.readTimeout = 8000
            val sessionToken = UserAuthManager.session.value.token
            if (sessionToken.startsWith("s_")) {
                conn.setRequestProperty("Authorization", "Bearer $sessionToken")
            }
            val targetUid = if (user.uid.startsWith("user_")) user.uid else "user_${user.uid}"
            conn.setRequestProperty("X-Device-ID", targetUid)
            conn.setRequestProperty("X-User-Email", user.email ?: "")
            conn.setRequestProperty("X-Device-MAC", PointsManager.getHardwareMac())
            conn.setRequestProperty("X-Network-ID", PointsManager.getNetworkId())

            val code = conn.responseCode
            if (code == 409) {
                Log.w(TAG, "Session superseded: active on another device! Logging out.")
                signOut()
                false
            } else {
                if (code == 200) {
                    val respText = conn.inputStream.bufferedReader().use { it.readText() }
                    val jsonObj = runCatching { JSONObject(respText) }.getOrNull()
                    if (jsonObj != null) {
                        val cloudPoints = jsonObj.optInt("total_points", -1)
                        val referralCode = jsonObj.optString("referral_code", "")
                        if (cloudPoints >= 0) {
                            PointsManager.syncCloudPoints(cloudPoints, referralCode)
                        }
                    }
                }
                true
            }
        } catch (e: Exception) {
            true // Network failure should not abruptly kick user
        }
    }

    fun signOut(onComplete: (() -> Unit)? = null) {
        try {
            auth.signOut()
            googleSignInClient.signOut().addOnCompleteListener {
                _currentUser.value = null
                UserAuthManager.signOut()
                onComplete?.invoke()
            }
        } catch (e: Exception) {
            Log.e(TAG, "Sign out error", e)
            _currentUser.value = null
            UserAuthManager.signOut()
            onComplete?.invoke()
        }
    }

    fun refreshUser() {
        _currentUser.value = auth.currentUser
    }
}
