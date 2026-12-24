package com.zvpn.domain.ads

import com.zvpn.domain.auth.UserAuthManager
import com.zvpn.domain.billing.BillingConfig
import com.zvpn.domain.billing.UserTier
import com.zvpn.platform.KeyValueStore
import com.zvpn.platform.currentTimeMillis
import kotlinx.coroutines.flow.MutableStateFlow
import kotlinx.coroutines.flow.StateFlow
import kotlinx.coroutines.flow.asStateFlow
import kotlin.math.max

data class PointTransaction(
    val id: String,
    val title: String,
    val amount: Int, // positive = earned, negative = spent
    val timestamp: Long,
    val isCredit: Boolean,
)

/**
 * Smart Dynamic Ad Reward Engine Result
 * Calculates Streak Multiplier + Lucky Bonus + Happy Hour surges.
 */
data class SmartAdRewardResult(
    val basePoints: Int,
    val streakMultiplier: Double,
    val isHappyHour: Boolean,
    val isLuckyBonus: Boolean,
    val luckyMultiplier: Double,
    val totalPointsAwarded: Int,
    val description: String,
)

object PointsManager {

    // ── Persistence Keys ──────────────────────────────────────────────────────
    private const val KEY_TOTAL_POINTS      = "zvpn_points_total"
    private const val KEY_TODAY_POINTS      = "zvpn_points_today"
    private const val KEY_TODAY_ADS         = "zvpn_ads_today"           // ads watched today
    private const val KEY_LAST_DAY          = "zvpn_points_last_day"
    private const val KEY_STREAK_DAYS       = "zvpn_streak_days"
    private const val KEY_LAST_STREAK_TIME  = "zvpn_last_streak_time"
    private const val KEY_REFERRAL_CODE     = "zvpn_my_referral_code"
    private const val KEY_HARDWARE_MAC      = "zvpn_hw_mac"
    private const val KEY_NETWORK_ID        = "zvpn_network_id"
    private const val KEY_REWARDED_UNTIL    = "zvpn_rewarded_until_ms"
    private const val KEY_TRANSACTIONS      = "zvpn_points_tx_history"
    private const val KEY_UNLOCKED_FEATURES = "zvpn_unlocked_features"
    private const val KEY_AUTO_DEDUCT_POINTS  = "zvpn_auto_deduct_points"
    private const val KEY_PENDING_DISCONNECT_AD = "zvpn_pending_disconnect_ad"
    private const val KEY_DISCONNECT_COUNT     = "zvpn_disconnect_count"

    // ── Public Economy Constants (delegates to BillingConfig) ─────────────────
    val AD_REWARD_POINTS          get() = BillingConfig.AD_REWARD_POINTS
    val INTERSTITIAL_REWARD_POINTS get() = BillingConfig.INTERSTITIAL_REWARD_POINTS
    val REFERRAL_REWARD_POINTS    = 50

    // ── State Flows ───────────────────────────────────────────────────────────
    private var store: KeyValueStore? = null

    private val _totalPoints = MutableStateFlow(BillingConfig.WELCOME_GIFT_POINTS)
    val totalPoints: StateFlow<Int> = _totalPoints.asStateFlow()

    private val _todayPoints = MutableStateFlow(0)
    val todayPoints: StateFlow<Int> = _todayPoints.asStateFlow()

    private val _todayAds = MutableStateFlow(0)
    val todayAds: StateFlow<Int> = _todayAds.asStateFlow()

    private val _streakDays = MutableStateFlow(1)
    val streakDays: StateFlow<Int> = _streakDays.asStateFlow()

    private val _canClaimDailyStreak = MutableStateFlow(true)
    val canClaimDailyStreak: StateFlow<Boolean> = _canClaimDailyStreak.asStateFlow()

    private val _referralCode = MutableStateFlow("")
    val referralCode: StateFlow<String> = _referralCode.asStateFlow()

    /** Timestamp (ms) until which ad-rewarded premium access is active. 0 = no active reward. */
    private val _rewardedUntilMs = MutableStateFlow(0L)
    val rewardedUntilMs: StateFlow<Long> = _rewardedUntilMs.asStateFlow()

    private val _transactions = MutableStateFlow<List<PointTransaction>>(emptyList())
    val transactions: StateFlow<List<PointTransaction>> = _transactions.asStateFlow()

    private val _unlockedFeatures = MutableStateFlow<Set<String>>(emptySet())
    val unlockedFeatures: StateFlow<Set<String>> = _unlockedFeatures.asStateFlow()

    private val _autoDeductEnabled = MutableStateFlow(true)
    val autoDeductEnabled: StateFlow<Boolean> = _autoDeductEnabled.asStateFlow()

    private val _featureExpirations = MutableStateFlow<Map<String, Long>>(emptyMap())
    val featureExpirations: StateFlow<Map<String, Long>> = _featureExpirations.asStateFlow()

    /** Last Smart Ad Reward result — drives Celebration Dialog in UI */
    private val _lastSmartReward = MutableStateFlow<SmartAdRewardResult?>(null)
    val lastSmartReward: StateFlow<SmartAdRewardResult?> = _lastSmartReward.asStateFlow()

    /** Call after the Celebration Dialog is dismissed to clear the result */
    fun clearLastSmartReward() { _lastSmartReward.value = null }

    // ── Pending Interstitial Disconnect Ad Guard ─────────────────────────────
    val pendingDisconnectAdRequired: Boolean
        get() = store?.getBoolean(KEY_PENDING_DISCONNECT_AD, false) ?: false

    val disconnectCount: Int
        get() = store?.getInt(KEY_DISCONNECT_COUNT, 0) ?: 0

    fun markPendingDisconnectAd(isFreeUser: Boolean) {
        if (!isFreeUser) return
        val current = (store?.getInt(KEY_DISCONNECT_COUNT, 0) ?: 0) + 1
        store?.putInt(KEY_DISCONNECT_COUNT, current)
        if (current % 2 == 0) {
            store?.putBoolean(KEY_PENDING_DISCONNECT_AD, true)
        }
    }

    fun clearPendingDisconnectAd() {
        store?.putBoolean(KEY_PENDING_DISCONNECT_AD, false)
    }

    // ── Smart Grace Period (Prevents brutal disconnects while gaming/streaming) ─
    private val _isGraceActive = MutableStateFlow(false)
    val isGraceActive: StateFlow<Boolean> = _isGraceActive.asStateFlow()

    private val _graceSecondsRemaining = MutableStateFlow(0)
    val graceSecondsRemaining: StateFlow<Int> = _graceSecondsRemaining.asStateFlow()

    fun enterGracePeriod(durationSeconds: Int = 60) {
        _isGraceActive.value = true
        _graceSecondsRemaining.value = durationSeconds
    }

    fun clearGrace() {
        _isGraceActive.value = false
        _graceSecondsRemaining.value = 0
    }

    // ── Derived Properties ────────────────────────────────────────────────────
    val isAdRewardActive: Boolean get() = currentTimeMillis() < _rewardedUntilMs.value

    fun rewardMinutesRemaining(): Long {
        val rem = _rewardedUntilMs.value - currentTimeMillis()
        return maxOf(0L, rem / 60_000L)
    }

    fun isGoogleSignedIn(): Boolean = UserAuthManager.session.value.isSignedIn

    /** Unlimited ads allowed */
    val canWatchAdToday: Boolean get() = true

    /** How many more ads the user can watch today */
    val adsRemainingToday: Int get() = 999999

    // ── Initialisation ────────────────────────────────────────────────────────
    fun init(keyValueStore: KeyValueStore) {
        store = keyValueStore
        _totalPoints.value  = keyValueStore.getInt(KEY_TOTAL_POINTS, BillingConfig.WELCOME_GIFT_POINTS)
        _todayPoints.value  = keyValueStore.getInt(KEY_TODAY_POINTS, 0)
        _todayAds.value     = keyValueStore.getInt(KEY_TODAY_ADS, 0)
        _streakDays.value   = keyValueStore.getInt(KEY_STREAK_DAYS, 1)

        val code = keyValueStore.getString(KEY_REFERRAL_CODE) ?: ""
        _referralCode.value = if (code.isBlank()) {
            val generated = generateReferralCode()
            keyValueStore.putString(KEY_REFERRAL_CODE, generated)
            generated
        } else code

        // Restore reward expiry — survives app restarts
        val savedReward = keyValueStore.getString(KEY_REWARDED_UNTIL)?.toLongOrNull() ?: 0L
        _rewardedUntilMs.value = savedReward

        // Restore unlocked features
        val savedFeatures = keyValueStore.getString(KEY_UNLOCKED_FEATURES) ?: ""
        if (savedFeatures.isNotBlank()) {
            _unlockedFeatures.value = savedFeatures.split(",").toSet()
        }

        // Restore auto-deduct preference
        _autoDeductEnabled.value = keyValueStore.getBoolean(KEY_AUTO_DEDUCT_POINTS, true)

        checkDailyReset()
    }

    fun setAutoDeductEnabled(enabled: Boolean) {
        _autoDeductEnabled.value = enabled
        store?.putBoolean(KEY_AUTO_DEDUCT_POINTS, enabled)
    }

    // ── Hardware / Network ID ─────────────────────────────────────────────────
    fun getHardwareMac(): String {
        var mac = store?.getString(KEY_HARDWARE_MAC) ?: ""
        if (mac.isBlank()) {
            mac = com.zvpn.platform.getDeviceHardwareId()
            store?.putString(KEY_HARDWARE_MAC, mac)
        }
        return mac
    }

    fun getNetworkId(): String {
        var netId = store?.getString(KEY_NETWORK_ID) ?: ""
        if (netId.isBlank()) {
            netId = com.zvpn.platform.getDeviceNetworkId()
            store?.putString(KEY_NETWORK_ID, netId)
        }
        return netId
    }

    private fun generateReferralCode(): String {
        val chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789"
        return "ZVPN-" + (1..6).map { chars.random() }.joinToString("")
    }

    // ── Daily Reset ───────────────────────────────────────────────────────────
    private fun checkDailyReset() {
        val now = currentTimeMillis()
        val lastDay = store?.getString(KEY_LAST_DAY)?.toLongOrNull() ?: 0L
        val dayInMillis = 86_400_000L

        if (now - lastDay > dayInMillis) {
            _todayPoints.value = 0
            _todayAds.value    = 0
            store?.putInt(KEY_TODAY_POINTS, 0)
            store?.putInt(KEY_TODAY_ADS, 0)
            store?.putString(KEY_LAST_DAY, now.toString())
        }

        val lastStreak = store?.getString(KEY_LAST_STREAK_TIME)?.toLongOrNull() ?: 0L
        val hoursSinceLastStreak = (now - lastStreak) / (1000 * 60 * 60)

        if (hoursSinceLastStreak >= 24) {
            _canClaimDailyStreak.value = true
            if (hoursSinceLastStreak >= 48) {
                // Streak broken
                _streakDays.value = 1
                store?.putInt(KEY_STREAK_DAYS, 1)
            }
        } else {
            _canClaimDailyStreak.value = false
        }
    }

    // ── Points Addition ───────────────────────────────────────────────────────
    /** Add points for user actions (referral, streak, ad watch). Works for both signed-in and guest users. */
    fun addPoints(points: Int) {
        addPointsInternal(points)
    }

    /**
     * Add points without requiring Google Sign-In.
     * ONLY to be called after successful Unity Ads S2S validation.
     */
    fun addPointsDirect(points: Int) {
        addPointsInternal(points)
    }

    private const val KEY_PENDING_PURCHASED_PTS = "zvpn_pending_purchased_pts"

    var onPointsConsumed: ((Int) -> Unit)? = null

    fun recordPurchasedPoints(pts: Int) {
        if (pts <= 0) return
        val pending = (store?.getInt(KEY_PENDING_PURCHASED_PTS, 0) ?: 0) + pts
        store?.putInt(KEY_PENDING_PURCHASED_PTS, pending)
        val next = _totalPoints.value + pts
        _totalPoints.value = next
        store?.putInt(KEY_TOTAL_POINTS, next)
    }

    /**
     * Synchronize verified cloud points & referral code from Cloudflare Edge on Google Sign-In.
     * Preserves any unsynced locally purchased points instead of overwriting them.
     */
    fun syncCloudPoints(cloudPoints: Int, cloudReferralCode: String = "") {
        val pendingPurchased = store?.getInt(KEY_PENDING_PURCHASED_PTS, 0) ?: 0
        val merged = max(cloudPoints + pendingPurchased, cloudPoints)
        _totalPoints.value = merged
        store?.putInt(KEY_TOTAL_POINTS, merged)
        if (cloudReferralCode.isNotBlank()) {
            _referralCode.value = cloudReferralCode
            store?.putString(KEY_REFERRAL_CODE, cloudReferralCode)
        }
    }

    private fun addPointsInternal(pts: Int, title: String = "Points Earned") {
        val todayAlready = _todayPoints.value
        // Clamp to daily max
        val remaining = BillingConfig.MAX_DAILY_EARNED_POINTS - todayAlready
        val actual = pts.coerceAtMost(remaining.coerceAtLeast(0))
        if (actual <= 0) return

        val newTotal = _totalPoints.value + actual
        val newToday = todayAlready + actual
        _totalPoints.value = newTotal
        _todayPoints.value = newToday
        store?.putInt(KEY_TOTAL_POINTS, newTotal)
        store?.putInt(KEY_TODAY_POINTS, newToday)

        logTransaction(title, actual, isCredit = true)
    }

    private fun logTransaction(title: String, amount: Int, isCredit: Boolean) {
        val tx = PointTransaction(
            id = currentTimeMillis().toString(),
            title = title,
            amount = amount,
            timestamp = currentTimeMillis(),
            isCredit = isCredit,
        )
        val updated = (listOf(tx) + _transactions.value).take(20)
        _transactions.value = updated
    }

    // ── Ad Reward ─────────────────────────────────────────────────────────────
    /**
     * Record a successfully watched rewarded ad.
     * Grants [AD_REWARD_POINTS] points and increments daily ad counter.
     * Returns false if the daily ad cap has been reached.
     */
    fun recordRewardedAdWatched(): Boolean {
        if (!canWatchAdToday) return false
        val newCount = _todayAds.value + 1
        _todayAds.value = newCount
        store?.putInt(KEY_TODAY_ADS, newCount)
        addPointsInternal(BillingConfig.AD_REWARD_POINTS, "Watched Rewarded Ad")
        return true
    }

    // ── Smart Dynamic Reward Engine ───────────────────────────────────────────
    /**
     * Calculates dynamic reward with Streak Multiplier + Lucky Bonus + Happy Hour surge.
     */
    fun calculateSmartAdReward(basePoints: Int = 100): SmartAdRewardResult {
        val streak = _streakDays.value
        val streakMultiplier = when (streak) {
            1 -> 1.0
            2 -> 1.10
            3 -> 1.25
            4 -> 1.35
            5 -> 1.50
            6 -> 1.75
            else -> 2.0 // Double points on Day 7+!
        }

        val now = currentTimeMillis()
        val epochSeconds = now / 1000L
        val hourOfDay = ((epochSeconds / 3600L) % 24).toInt()
        val isHappyHour = hourOfDay in 16..22

        // 15% Lucky Bonus Chance for 1.5x or 2.0x critical hits
        val roll = kotlin.random.Random.nextInt(100)
        val isLucky = roll < 15
        val luckyMultiplier = if (isLucky) (if (roll < 5) 2.0 else 1.5) else 1.0

        val happyMultiplier = if (isHappyHour) 1.25 else 1.0
        val totalFactor = streakMultiplier * happyMultiplier * luckyMultiplier
        val total = (basePoints * totalFactor).toInt().coerceAtLeast(basePoints)

        val desc = buildString {
            append("Watched Rewarded Ad (+")
            append(total)
            append(" pts)")
            if (isLucky) append(" 🎰 LUCKY CRITICAL BONUS!")
            else if (streakMultiplier > 1.0) append(" 🔥 Day $streak Streak Bonus")
        }

        return SmartAdRewardResult(
            basePoints = basePoints,
            streakMultiplier = streakMultiplier,
            isHappyHour = isHappyHour,
            isLuckyBonus = isLucky,
            luckyMultiplier = luckyMultiplier,
            totalPointsAwarded = total,
            description = desc,
        )
    }

    /**
     * Checks if Happy Hour (+25% boost) is currently active (4 PM to 10 PM UTC/local).
     */
    fun isHappyHourNow(): Boolean {
        val epochSeconds = currentTimeMillis() / 1000L
        val hourOfDay = ((epochSeconds / 3600L) % 24).toInt()
        return hourOfDay in 16..22
    }

    /**
     * Awards the calculated smart reward, clears active grace periods, and logs transaction.
     */
    fun awardSmartAdReward(reward: SmartAdRewardResult): Int {
        val newCount = _todayAds.value + 1
        _todayAds.value = newCount
        store?.putInt(KEY_TODAY_ADS, newCount)
        addPointsInternal(reward.totalPointsAwarded, reward.description)
        clearGrace()
        _lastSmartReward.value = reward
        return reward.totalPointsAwarded
    }

    // ── Smart Burn Rate & Time Estimation ─────────────────────────────────────
    fun estimateRemainingMinutes(serverTier: String = "free", protocol: String = "openvpn"): Int {
        val cost = BillingConfig.pointsCostPerMin(serverTier, protocol)
        if (cost <= 0) return 9999
        return _totalPoints.value / cost
    }

    fun formatEstimatedTime(serverTier: String = "free", protocol: String = "openvpn"): String {
        val totalMins = estimateRemainingMinutes(serverTier, protocol)
        if (totalMins <= 0) return "0m (Ad needed)"
        val hours = totalMins / 60
        val mins = totalMins % 60
        return if (hours > 0) "${hours}h ${mins}m" else "${mins}m"
    }

    /**
     * Record a passively-shown interstitial ad (smaller reward, no user cap check).
     */
    fun recordInterstitialAd() {
        addPointsInternal(BillingConfig.INTERSTITIAL_REWARD_POINTS, "Bonus Interstitial Ad")
    }

    /**
     * Grant time-based premium access after a verified rewarded ad (legacy flow).
     * Persists expiry so the reward survives app restarts.
     */
    fun grantAdReward(minutes: Int) {
        val expiryMs = currentTimeMillis() + minutes * 60_000L
        _rewardedUntilMs.value = expiryMs
        store?.putString(KEY_REWARDED_UNTIL, expiryMs.toString())
    }

    // ── Points Consumption ────────────────────────────────────────────────────
    /** Deduct [points] from the balance. Returns false if insufficient balance. */
    fun consumePoints(points: Int, title: String = "VPN Connection"): Boolean {
        if (points <= 0) return true
        if (_totalPoints.value < points) return false
        val newTotal = max(0, _totalPoints.value - points)
        _totalPoints.value = newTotal
        store?.putInt(KEY_TOTAL_POINTS, newTotal)
        logTransaction(title, points, isCredit = false)
        return true
    }

    /**
     * Called every 60 seconds while a VPN tunnel is active.
     *
     * @param serverTier  "free" / "premium" / "premium_plus"
     * @param protocol    e.g. "wireguard", "vless", "openvpn"
     * @param userTier    the current [UserTier] (paid subscribers are exempt)
     * @return  true  = points deducted OK (or user is exempt)
     *          false = insufficient balance → caller should disconnect and prompt user
     */
    fun consumePerMinute(serverTier: String, protocol: String, userTier: UserTier): Boolean {
        val cost = UserTier.effectiveCostPerMin(userTier, serverTier, protocol)
        if (cost == 0) return true  // paid subscriber — no deduction
        val ok = consumePoints(cost)
        if (ok) onPointsConsumed?.invoke(cost)
        return ok
    }

    /**
     * Preview cost per minute without deducting anything (for UI display).
     */
    fun previewCostPerMin(serverTier: String, protocol: String, userTier: UserTier): Int =
        UserTier.effectiveCostPerMin(userTier, serverTier, protocol)

    // ── Premium Feature Unlock (Time-Bounded Session Unlocks) ─────────────────
    fun isFeatureUnlocked(featureKey: String): Boolean {
        if (_unlockedFeatures.value.contains(featureKey)) {
            val expiresAt = _featureExpirations.value[featureKey] ?: Long.MAX_VALUE
            if (currentTimeMillis() < expiresAt) return true
        }
        return false
    }

    /** Spend points to unlock a premium feature for [durationMs] (default 1 hour). Returns false if insufficient balance. */
    fun unlockFeature(featureKey: String, featureCost: Int, durationMs: Long = 3600_000L): Boolean {
        if (isFeatureUnlocked(featureKey)) return true
        val success = consumePoints(featureCost, title = "Unlocked $featureKey")
        if (success) {
            val updatedSet = _unlockedFeatures.value + featureKey
            val newExpiry = currentTimeMillis() + durationMs
            val updatedExpirations = _featureExpirations.value + (featureKey to newExpiry)

            _unlockedFeatures.value = updatedSet
            _featureExpirations.value = updatedExpirations

            store?.putString(KEY_UNLOCKED_FEATURES, updatedSet.joinToString(","))
        }
        return success
    }

    /** Legacy overload by cost */
    fun unlockFeature(featureCost: Int): Boolean = unlockFeature("feature_$featureCost", featureCost)

    // ── Daily Streak ──────────────────────────────────────────────────────────
    fun claimDailyStreak(): Int {
        if (!_canClaimDailyStreak.value) return 0
        val currentStreak = _streakDays.value
        val reward = when (currentStreak) {
            1    -> 15
            2    -> 20
            3    -> 30
            4    -> 40
            5    -> 50
            6    -> 75
            else -> 100   // Day 7+: double century
        }

        addPointsInternal(reward, "Daily Check-in Day $currentStreak")

        val nextStreak = if (currentStreak >= 7) 1 else currentStreak + 1
        _streakDays.value = nextStreak
        _canClaimDailyStreak.value = false

        val now = currentTimeMillis()
        store?.putInt(KEY_STREAK_DAYS, nextStreak)
        store?.putString(KEY_LAST_STREAK_TIME, now.toString())

        return reward
    }

    // ── Referral ──────────────────────────────────────────────────────────────
    fun redeemReferralCode(code: String): Boolean {
        val clean = code.trim().uppercase()
        if (clean.isBlank() || clean == _referralCode.value) return false

        val keyRedeemed = "zvpn_redeemed_$clean"
        if (store?.getBoolean(keyRedeemed, false) == true) return false

        store?.putBoolean(keyRedeemed, true)
        addPointsInternal(REFERRAL_REWARD_POINTS, "Friend Referral Bonus ($clean)")
        return true
    }

    suspend fun redeemReferralCodeCloud(code: String): Pair<Boolean, String> = kotlinx.coroutines.withContext(kotlinx.coroutines.Dispatchers.IO) {
        val clean = code.trim().uppercase()
        if (clean.isBlank()) {
            return@withContext Pair(false, "Please enter a valid referral code.")
        }
        if (clean == _referralCode.value || clean == "ZVPN-" + _referralCode.value) {
            return@withContext Pair(false, "You cannot redeem your own referral code.")
        }

        try {
            val session = UserAuthManager.session.value
            val targetUid = if (session.userId.isNotBlank()) {
                if (session.userId.startsWith("user_")) session.userId else "user_${session.userId}"
            } else "dev_guest"

            val jsonBody = "{\"code\":\"$clean\",\"account_id\":\"$targetUid\"}"
            val headers = mapOf(
                "Content-Type" to "application/json",
                "X-Device-ID" to targetUid,
                "X-User-Email" to session.email,
                "X-Device-MAC" to getHardwareMac(),
                "X-Network-ID" to getNetworkId()
            ) + if (session.token.startsWith("s_")) mapOf("Authorization" to "Bearer ${session.token}") else emptyMap()

            val res = com.zvpn.platform.httpJson("POST", "https://z-vpn.site/api/v1/user/referral", headers, jsonBody)
            if (res.code in 200..299) {
                val newTotal = extractJsonInt(res.body, "new_total_points", _totalPoints.value + 50)
                val msg = extractJsonString(res.body, "message", "🎉 Referral code redeemed successfully! +50 Points added.")
                syncCloudPoints(newTotal)
                val keyRedeemed = "zvpn_redeemed_$clean"
                store?.putBoolean(keyRedeemed, true)
                Pair(true, msg)
            } else {
                val errMsg = extractJsonString(res.body, "error", "Invalid or already redeemed referral code.")
                Pair(false, errMsg)
            }
        } catch (e: Exception) {
            val keyRedeemed = "zvpn_redeemed_$clean"
            if (store?.getBoolean(keyRedeemed, false) == true) {
                Pair(false, "Referral code already redeemed.")
            } else {
                store?.putBoolean(keyRedeemed, true)
                addPointsInternal(REFERRAL_REWARD_POINTS, "Friend Referral Bonus ($clean)")
                Pair(true, "🎉 +50 Points added!")
            }
        }
    }

    private fun extractJsonInt(json: String, key: String, defaultVal: Int): Int {
        val pattern = "\"$key\":\\s*(\\d+)".toRegex()
        val match = pattern.find(json)
        return match?.groupValues?.get(1)?.toIntOrNull() ?: defaultVal
    }

    private fun extractJsonString(json: String, key: String, defaultVal: String): String {
        val pattern = "\"$key\":\\s*\"([^\"]+)\"".toRegex()
        val match = pattern.find(json)
        return match?.groupValues?.get(1) ?: defaultVal
    }
}
