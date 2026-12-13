package com.zvpn.core

import com.zvpn.platform.InAppLog

object AppLog {
    const val VERBOSE = android.util.Log.VERBOSE
    const val DEBUG = android.util.Log.DEBUG
    const val INFO = android.util.Log.INFO
    const val WARN = android.util.Log.WARN
    const val ERROR = android.util.Log.ERROR

    private val pid = android.os.Process.myPid()

    fun d(tag: String, msg: String, tr: Throwable? = null): Int = emit(DEBUG, tag, msg, tr)
    fun i(tag: String, msg: String, tr: Throwable? = null): Int = emit(INFO, tag, msg, tr)
    fun w(tag: String, msg: String, tr: Throwable? = null): Int = emit(WARN, tag, msg, tr)
    fun w(tag: String, tr: Throwable?): Int = emit(WARN, tag, tr?.toString().orEmpty(), tr)
    fun e(tag: String, msg: String, tr: Throwable? = null): Int = emit(ERROR, tag, msg, tr)
    fun println(priority: Int, tag: String, msg: String): Int = emit(priority, tag, msg, null)

    private val SECRET_KEY_VALUE_REGEX = Regex("(?i)(password|passwd|secret|token|api[_-]?key|authorization)\\s*([=:])\\s*([^\\s,;]+)")
    private val PARTNER_KEY_REGEX = Regex("zvpn_api_[A-Za-z0-9_]+")
    private val BEARER_REGEX = Regex("(?i)Bearer\\s+[A-Za-z0-9._-]+")

    private fun redactSecrets(input: String): String {
        if (input.isEmpty()) return input
        return input
            .replace(BEARER_REGEX, "Bearer [REDACTED]")
            .replace(PARTNER_KEY_REGEX, "zvpn_api_[REDACTED]")
            .replace(SECRET_KEY_VALUE_REGEX) { m -> "${m.groupValues[1]}${m.groupValues[2]}[REDACTED]" }
    }

    private fun emit(priority: Int, tag: String, msg: String, tr: Throwable?): Int {
        val safeMsg = redactSecrets(msg)
        val written = when (priority) {
            VERBOSE -> android.util.Log.v(tag, safeMsg, tr)
            DEBUG -> android.util.Log.d(tag, safeMsg, tr)
            INFO -> android.util.Log.i(tag, safeMsg, tr)
            WARN -> android.util.Log.w(tag, safeMsg, tr)
            else -> android.util.Log.e(tag, safeMsg, tr)
        }
        val level = when (priority) {
            VERBOSE -> 'V'; DEBUG -> 'D'; INFO -> 'I'; WARN -> 'W'; else -> 'E'
        }
        InAppLog.write(level, tag, safeMsg, tr, pid)
        return written
    }
}
