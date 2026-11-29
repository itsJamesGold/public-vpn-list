package com.zvpn.core

import kotlinx.coroutines.flow.MutableStateFlow
import kotlinx.coroutines.flow.StateFlow
import kotlinx.coroutines.flow.asStateFlow

/**
 * Local Zero-Cost Server Health Tracker:
 * - Tracks consecutive connection failures per server ID.
 * - After 3 consecutive failures, marks the server as locally removed so it won't appear again.
 * - Provides an instant same-country Premium/Premium+ gift fallback server and a user-friendly notice.
 */
object ServerHealthTracker {
    private const val MAX_FAILURES = 3

    private val failureCounts = mutableMapOf<String, Int>()
    private val _removedServerIds = MutableStateFlow<Set<String>>(emptySet())
    val removedServerIds: StateFlow<Set<String>> = _removedServerIds.asStateFlow()

    private val _giftNotice = MutableStateFlow<String?>(null)
    val giftNotice: StateFlow<String?> = _giftNotice.asStateFlow()

    /**
     * Records a successful connection and resets the server's failure counter.
     */
    fun recordSuccess(serverId: String?) {
        if (serverId.isNullOrBlank()) return
        failureCounts.remove(serverId)
    }

    /**
     * Records a connection failure for [serverId].
     * Returns true if the server reached [MAX_FAILURES] (3) and was removed locally.
     */
    fun recordFailure(serverId: String?): Boolean {
        if (serverId.isNullOrBlank()) return false
        val next = (failureCounts[serverId] ?: 0) + 1
        failureCounts[serverId] = next
        if (next >= MAX_FAILURES) {
            failureCounts.remove(serverId)
            _removedServerIds.value = _removedServerIds.value + serverId
            return true
        }
        return false
    }

    fun isRemoved(serverId: String?): Boolean {
        if (serverId.isNullOrBlank()) return false
        return serverId in _removedServerIds.value
    }

    fun showGiftFallbackNotice(isArabic: Boolean = false) {
        _giftNotice.value = if (isArabic) {
            "تمت إزالة الخادم المعطّل بسبب الضغط، وتم توصيلك بخادم بريميوم مجاني من الدولة نفسها كهدية منّا هذه المرة."
        } else {
            "Dead server removed due to high load — enjoy a FREE Premium server from the same country as our gift this time!"
        }
    }

    fun clearGiftNotice() {
        _giftNotice.value = null
    }
}
