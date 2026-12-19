package com.zvpn.core.tor

import android.content.Context
import android.os.Build
import android.util.Log
import com.zvpn.domain.model.AppSettings
import java.io.File
import java.util.concurrent.atomic.AtomicBoolean

class TorController(
    private val context: Context,
    private val settings: AppSettings,
    private val onBootstrapped: () -> Unit,
    private val onStopped: (String?) -> Unit,
    private val upstreamSocksPort: Int? = null,
    private val onProgress: (Int) -> Unit = {},
) {
    private val active = AtomicBoolean(false)
    private var process: Process? = null
    private var reader: Thread? = null

    val socksPort: Int get() = TorConfigBuilder.SOCKS_PORT
    val isRunning: Boolean get() = active.get()

    fun start(): Boolean {
        if (active.get()) stop()

        val supportedAbis = Build.SUPPORTED_ABIS
        Log.i(TAG, "Device supported ABIs: ${supportedAbis.joinToString()}")
        val hasValidAbi = supportedAbis.any { it == "arm64-v8a" || it == "armeabi-v7a" || it == "x86_64" }
        if (!hasValidAbi) {
            val err = "Unsupported device architecture ABIs: ${supportedAbis.joinToString()}"
            Log.e(TAG, err)
            onStopped(err)
            return false
        }

        return try {
            val nativeLibDir = context.applicationInfo.nativeLibraryDir
            val torBinary = getTorBinary()
            if (torBinary == null || !torBinary.exists()) {
                val err = "Tor binary (libtor.so) missing in nativeLibraryDir ($nativeLibDir). Ensure app is properly installed."
                Log.e(TAG, err)
                onStopped(err)
                return false
            }
            if (!torBinary.canExecute()) {
                torBinary.setExecutable(true, false)
            }

            listOf("libobfs4proxy.so", "libsnowflake.so", "libconjure.so").forEach { name ->
                val f = File(nativeLibDir, name)
                if (f.exists() && !f.canExecute()) {
                    f.setExecutable(true, false)
                }
            }

            val torDir = File(context.filesDir, "tor").apply { mkdirs() }
            extractAssetSafe("geoip", torDir)
            extractAssetSafe("geoip6", torDir)
            extractAssetSafe("bridges_default.lst", torDir)

            val dataDir = File(context.filesDir, "tor_data").apply { mkdirs() }
            val torrc = File(torDir, "torrc").apply {
                val effectiveSettings = if (settings.torBridgesMode == "default") settings.copy(torBridgesMode = "none") else settings
                writeText(TorConfigBuilder.build(effectiveSettings, nativeLibDir, torDir, dataDir, upstreamSocksPort))
            }

            val cmd = mutableListOf(
                torBinary.absolutePath,
                "-f", torrc.absolutePath,
                "--pidfile", File(dataDir, "tor.pid").absolutePath,
            )

            val webtunnel = settings.torBridgesMode != "none" && settings.torBridgeTransport == "webtunnel"
            if (settings.torFakeSniEnabled && !webtunnel) {
                val hosts = settings.torFakeSniHosts.split(',', '\n').map { it.trim() }
                    .filter { it.isNotEmpty() }.ifEmpty { DEFAULT_FAKE_SNI }.joinToString(",")
                cmd += "--fake-hosts"
                cmd += hosts
            }

            Log.i(TAG, "Launching Tor binary: ${torBinary.absolutePath}")
            val pb = ProcessBuilder(cmd)
            pb.environment()["LD_LIBRARY_PATH"] = nativeLibDir
            pb.redirectErrorStream(true)
            val p = pb.start()
            process = p
            active.set(true)

            reader = Thread {
                var bootstrapped = false
                runCatching {
                    p.inputStream.bufferedReader().forEachLine { line ->
                        Log.i(TAG, line)
                        BOOTSTRAP_PCT.find(line)?.groupValues?.get(1)?.toIntOrNull()
                            ?.let { pct -> runCatching { onProgress(pct) } }
                        if (!bootstrapped && (line.contains("Bootstrapped 100%") || line.contains("Done establishing"))) {
                            bootstrapped = true
                            Log.i(TAG, "Tor successfully bootstrapped 100%")
                            Thread { runCatching { onBootstrapped() } }
                                .apply { isDaemon = true; start() }
                        }
                    }
                }

                if (active.compareAndSet(true, false)) {
                    val code = runCatching { p.waitFor() }.getOrDefault(-1)
                    Log.i(TAG, "Tor exited ($code)")
                    onStopped(if (bootstrapped) null else "Tor exited before connecting (exit code $code)")
                }
            }.apply { isDaemon = true; start() }
            true
        } catch (e: Exception) {
            active.set(false)
            Log.e(TAG, "Tor failed to start", e)
            onStopped(e.message ?: "Tor failed to start")
            false
        }
    }

    fun stop() {
        active.set(false)
        runCatching { process?.destroy() }
        process = null
        reader = null
    }

    private fun extractAssetSafe(name: String, destDir: File) {
        val dest = File(destDir, name)
        if (dest.exists() && dest.length() > 0) return
        runCatching {
            context.assets.open("tor/$name").use { input ->
                dest.outputStream().use { input.copyTo(it) }
            }
        }.onFailure {
            if (!dest.exists()) {
                dest.writeText("")
            }
        }
    }

    private fun getTorBinary(): File? {
        val nativeLibDir = context.applicationInfo.nativeLibraryDir
        val sysTor = File(nativeLibDir, "libtor.so")
        if (sysTor.exists() && sysTor.length() > 0) return sysTor

        val stagedTor = File(context.filesDir, "tor/libtor.so")
        if (stagedTor.exists() && stagedTor.length() > 0) {
            stagedTor.setExecutable(true, false)
            return stagedTor
        }

        val extractedFromApk = runCatching {
            val apkFile = File(context.applicationInfo.sourceDir)
            if (apkFile.exists()) {
                val abis = Build.SUPPORTED_ABIS
                java.util.zip.ZipFile(apkFile).use { zip ->
                    for (abi in abis) {
                        val entry = zip.getEntry("lib/$abi/libtor.so") ?: continue
                        stagedTor.parentFile?.mkdirs()
                        zip.getInputStream(entry).use { input ->
                            stagedTor.outputStream().use { input.copyTo(it) }
                        }
                        stagedTor.setExecutable(true, false)
                        return@runCatching stagedTor
                    }
                }
            }
            null
        }.getOrNull()

        if (extractedFromApk != null && extractedFromApk.exists()) return extractedFromApk

        val extracted = runCatching {
            context.assets.open("tor/libtor.so").use { input ->
                stagedTor.parentFile?.mkdirs()
                stagedTor.outputStream().use { input.copyTo(it) }
            }
            stagedTor.setExecutable(true, false)
            stagedTor
        }.getOrNull()

        if (extracted != null && extracted.exists()) return extracted
        return File(nativeLibDir).listFiles()?.firstOrNull { it.name.contains("tor") }
    }

    private companion object {
        const val TAG = "Tor"
        val BOOTSTRAP_PCT = Regex("""Bootstrapped (\d{1,3})%""")
        val DEFAULT_FAKE_SNI = listOf(
            "play.googleapis.com", "drive.google.com", "cdn.ampproject.org", "api.github.com",
            "ajax.aspnetcdn.com", "verizon.com", "eset.com",
        )
    }
}
