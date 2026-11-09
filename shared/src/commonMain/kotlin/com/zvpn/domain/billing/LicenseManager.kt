package com.zvpn.domain.billing

import com.zvpn.domain.ads.PointsManager
import com.zvpn.platform.KeyValueStore
import com.zvpn.platform.currentTimeMillis
import com.zvpn.platform.httpJson
import kotlinx.coroutines.flow.MutableStateFlow
import kotlinx.coroutines.flow.StateFlow
import kotlinx.coroutines.flow.asStateFlow
import kotlinx.serialization.Serializable
import kotlinx.serialization.json.Json

@Serializable
internal data class LicenseActivationResponse(
    val success: Boolean = false,
    val message: String = "",
    val tier: String = "premium_plus",
    val valid_until: Long? = null,
    val points_credited: Int = 0,
    val total_points: Int = 0,
    val error: String = "",
)

@Serializable
internal data class LicenseCheckResponse(
    val valid: Boolean = false,
    val tier: String = "premium_plus",
    val points: Int = 0,
    val valid_until: Long? = null,
    val plan_id: String = "",
    val error: String = "",
)

data class ActivationResult(
    val success: Boolean,
    val message: String,
    val tier: UserTier = UserTier.Free,
    val validUntil: Long? = null,
    val pointsCredited: Int = 0,
)

/**
 * Universal Multiplatform License Activation & Subscription Sync Engine.
 * Enables Android, Windows, macOS, and Linux clients to redeem web-purchased
 * licenses (Stripe, PayPal, Cryptomus) using format ZVPN-XXXX-XXXX-XXXX-XXXX.
 */
object LicenseManager {
    private const val KEY_ACTIVE_LICENSE_KEY    = "zvpn_active_license_key"
    private const val KEY_ACTIVE_LICENSE_TIER   = "zvpn_active_license_tier"
    private const val KEY_ACTIVE_LICENSE_EXPIRY = "zvpn_active_license_expiry"

    private const val API_BASE = "https://zvpn-backend.xocqoc.workers.dev"

    private var store: KeyValueStore? = null
    private val json = Json { ignoreUnknownKeys = true }

    private val _activeLicenseKey = MutableStateFlow<String?>(null)
    val activeLicenseKey: StateFlow<String?> = _activeLicenseKey.asStateFlow()

    private val _activeTier = MutableStateFlow(UserTier.Free)
    val activeTier: StateFlow<UserTier> = _activeTier.asStateFlow()

    private val _validUntilMs = MutableStateFlow(0L)
    val validUntilMs: StateFlow<Long> = _validUntilMs.asStateFlow()

    fun init(kvs: KeyValueStore) {
        store = kvs
        val savedKey = kvs.getString(KEY_ACTIVE_LICENSE_KEY)
        val savedExpiry = kvs.getString(KEY_ACTIVE_LICENSE_EXPIRY)?.toLongOrNull() ?: 0L
        val savedTierStr = kvs.getString(KEY_ACTIVE_LICENSE_TIER) ?: ""

        val now = currentTimeMillis()
        if (!savedKey.isNullOrBlank() && (savedExpiry == 0L || savedExpiry > now)) {
            _activeLicenseKey.value = savedKey
            _validUntilMs.value = savedExpiry
            _activeTier.value = when (savedTierStr.lowercase()) {
                "premium" -> UserTier.Premium
                "premium_plus", "pro", "vip" -> UserTier.PremiumPlus
                else -> UserTier.PremiumPlus
            }
        } else if (savedExpiry in 1..now) {
            clear()
        }
    }

    fun isLicenseActive(): Boolean {
        val expiry = _validUntilMs.value
        val hasKey = !_activeLicenseKey.value.isNullOrBlank()
        return hasKey && (expiry == 0L || expiry > currentTimeMillis())
    }

    suspend fun activateLicense(
        licenseKey: String,
        deviceId: String = "dev_client",
        accountId: String = ""
    ): ActivationResult {
        val cleanKey = licenseKey.trim().uppercase()
        if (cleanKey.isBlank() || !cleanKey.startsWith("ZVPN-")) {
            return ActivationResult(false, "Invalid format. Expected: ZVPN-XXXX-XXXX-XXXX-XXXX")
        }

        return try {
            val bodyJson = """{"license_key":"$cleanKey","device_id":"$deviceId","account_id":"$accountId"}"""
            val headers = mapOf("Content-Type" to "application/json")
            val resp = httpJson("POST", "$API_BASE/api/v1/license/activate", headers, bodyJson)

            if (resp.code == 200) {
                val data = json.decodeFromString<LicenseActivationResponse>(resp.body)
                if (data.success) {
                    val tier = when (data.tier.lowercase()) {
                        "premium" -> UserTier.Premium
                        else -> UserTier.PremiumPlus
                    }
                    val expiry = data.valid_until ?: 0L

                    _activeLicenseKey.value = cleanKey
                    _activeTier.value = tier
                    _validUntilMs.value = expiry

                    store?.putString(KEY_ACTIVE_LICENSE_KEY, cleanKey)
                    store?.putString(KEY_ACTIVE_LICENSE_TIER, data.tier)
                    store?.putString(KEY_ACTIVE_LICENSE_EXPIRY, expiry.toString())

                    if (data.points_credited > 0) {
                        PointsManager.addPointsDirect(data.points_credited)
                    }

                    ActivationResult(
                        success = true,
                        message = data.message.ifBlank { "License successfully activated!" },
                        tier = tier,
                        validUntil = data.valid_until,
                        pointsCredited = data.points_credited
                    )
                } else {
                    ActivationResult(false, data.error.ifBlank { "Activation rejected by server." })
                }
            } else {
                val err = runCatching { json.decodeFromString<LicenseActivationResponse>(resp.body).error }.getOrNull()
                ActivationResult(false, err ?: "Server returned status ${resp.code}")
            }
        } catch (e: Exception) {
            ActivationResult(false, "Connection error: ${e.message}")
        }
    }

    fun clear() {
        _activeLicenseKey.value = null
        _activeTier.value = UserTier.Free
        _validUntilMs.value = 0L
        store?.remove(KEY_ACTIVE_LICENSE_KEY)
        store?.remove(KEY_ACTIVE_LICENSE_TIER)
        store?.remove(KEY_ACTIVE_LICENSE_EXPIRY)
    }
}
