package com.zvpn.core

import android.content.Context
import com.zvpn.core.AppLog as Log
import libv2ray.Libv2ray
import java.io.File

internal object CoreCrashLog {
    private const val TAG = "CoreCrash"
    private const val FILE = "core-crash.txt"
    private const val LAST = "core-crash-last.txt"
    private const val SHOWN = 8 * 1024

    fun install(context: Context) {
        val dir = context.filesDir
        val problem = runCatching { Libv2ray.setCrashFile(File(dir, FILE).absolutePath) }
            .getOrElse { it.message ?: it.javaClass.simpleName }
        if (problem.isNotEmpty()) Log.w(TAG, "crash file unavailable: $problem")

        val previous = File(dir, "$FILE.prev")
        if (!previous.isFile || previous.length() == 0L) return
        val text = runCatching { previous.readText() }.getOrNull().orEmpty()
        runCatching {
            previous.copyTo(File(dir, LAST), overwrite = true)
            previous.delete()
        }
        if (text.isNotBlank()) Log.e(TAG, "the core failed during the last run:\n" + text.take(SHOWN))
    }

    fun sanitizedReport(context: Context): String {
        val dir = context.filesDir
        val file = File(dir, LAST).takeIf { it.isFile } ?: File(dir, FILE)
        if (!file.isFile) return "No core crash logs found."
        val text = runCatching { file.readText() }.getOrDefault("Unable to read crash log.")
        return text
            .replace(Regex("""(?i)(password|secret|key|token|auth|uuid)=[^&\s\n]+"""), "$1=[REDACTED]")
            .replace(Regex("""(?i)(vless|vmess|trojan|ss|hy2)://[^\s\n]+"""), "$1://[REDACTED]")
    }
}
