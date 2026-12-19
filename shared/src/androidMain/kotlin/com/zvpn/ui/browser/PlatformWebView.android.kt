package com.zvpn.ui.browser

import android.annotation.SuppressLint
import android.app.DownloadManager
import android.content.Context
import android.graphics.Bitmap
import android.net.Uri
import android.os.Environment
import android.webkit.CookieManager
import android.webkit.GeolocationPermissions
import android.webkit.SslErrorHandler
import android.webkit.URLUtil
import android.webkit.WebChromeClient
import android.webkit.WebResourceRequest
import android.webkit.WebResourceResponse
import android.webkit.WebSettings
import android.webkit.WebStorage
import android.webkit.WebView
import android.webkit.WebViewClient
import android.widget.Toast
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.Spacer
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.padding
import androidx.compose.material3.Button
import androidx.compose.material3.CircularProgressIndicator
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.runtime.DisposableEffect
import androidx.compose.runtime.LaunchedEffect
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.rememberCoroutineScope
import androidx.compose.runtime.setValue
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.platform.LocalContext
import androidx.compose.ui.text.style.TextAlign
import androidx.compose.ui.unit.dp
import androidx.compose.ui.viewinterop.AndroidView
import androidx.lifecycle.compose.collectAsStateWithLifecycle
import androidx.webkit.ProxyConfig
import androidx.webkit.ProxyController
import androidx.webkit.WebViewFeature
import com.zvpn.core.tor.TorForegroundService
import com.zvpn.core.tor.TorServiceState
import com.zvpn.core.tor.TorStateHolder
import com.zvpn.domain.model.ConnectionState
import java.io.ByteArrayInputStream
import java.io.File
import java.io.FileOutputStream
import java.net.HttpURLConnection
import java.net.InetSocketAddress
import java.net.Proxy
import java.net.URL
import kotlin.coroutines.resume
import kotlinx.coroutines.Dispatchers
import kotlinx.coroutines.launch
import kotlinx.coroutines.suspendCancellableCoroutine
import kotlinx.coroutines.withContext

/** MUST match the SOCKS port your Tor really listens on. */
private const val TOR_SOCKS_HOST = "127.0.0.1"
private val TOR_SOCKS_PORT get() = com.zvpn.domain.config.LocalPorts.TOR_SOCKS

private sealed class TorGate {
    object Checking : TorGate()
    object Ready : TorGate()
    data class Blocked(val reason: String) : TorGate()
}

private val TRACKERS_HASHSET: HashSet<String> = hashSetOf(
    "doubleclick.net", "googlesyndication.com", "google-analytics.com", "googletagmanager.com",
    "adservice.google.com", "connect.facebook.net", "scorecardresearch.com", "taboola.com",
    "outbrain.com", "hotjar.com", "criteo.com", "adnxs.com", "amazon-adsystem.com",
    "rubiconproject.com", "pubmatic.com", "openx.net", "smartadserver.com", "casalemedia.com",
    "moatads.com", "applovin.com", "unityads.unity3d.com", "ironsrc.com", "vungle.com",
    "chartboost.com", "inmobi.com", "adcolony.com", "flurry.com", "trafficjunky.net",
    "popads.net", "propellerads.com", "exoclick.com", "coinhive.com", "coin-hive.com",
    "cryptoloot.pro", "jsecoin.com", "mixpanel.com", "segment.io", "clarity.ms",
    "quantserve.com", "advertising.com", "bidswitch.net", "media.net", "adroll.com",
    "yieldmo.com", "sharethrough.com", "indexexchange.com", "zemanta.com", "revcontent.com",
)

private fun isTrackerHost(host: String): Boolean {
    if (host.isEmpty()) return false
    val h = host.lowercase()
    if (TRACKERS_HASHSET.contains(h)) return true
    var dotIdx = h.indexOf('.')
    while (dotIdx != -1 && dotIdx < h.length - 1) {
        val parent = h.substring(dotIdx + 1)
        if (TRACKERS_HASHSET.contains(parent)) return true
        dotIdx = h.indexOf('.', dotIdx + 1)
    }
    return false
}

private const val TOR_USER_AGENT = "Mozilla/5.0 (Windows NT 10.0; Win64; x64; rv:128.0) Gecko/20100101 Firefox/128.0"

private const val WEBRTC_ANTI_LEAK_JS = """
(function() {
  try {
    delete window.RTCPeerConnection;
    delete window.webkitRTCPeerConnection;
    if (navigator.mediaDevices) {
      navigator.mediaDevices.getUserMedia = function() { return Promise.reject(new Error("Disabled in Tor mode")); };
    }
    Object.defineProperty(navigator, 'hardwareConcurrency', { get: function() { return 4; } });
    Object.defineProperty(navigator, 'deviceMemory', { get: function() { return 8; } });
    Object.defineProperty(navigator, 'plugins', { get: function() { return []; } });
    Object.defineProperty(navigator, 'languages', { get: function() { return ['en-US', 'en']; } });
  } catch (e) {}
})();
"""

@SuppressLint("SetJavaScriptEnabled")
@Composable
actual fun PlatformWebView(tab: BrowserTabState, controller: BrowserController, modifier: Modifier) {
    val context = LocalContext.current
    val scope = rememberCoroutineScope()
    val torState by TorStateHolder.state.collectAsStateWithLifecycle()
    val vpnStatus by com.zvpn.core.VpnManager.status.collectAsStateWithLifecycle()
    val currentRoutingMode by BrowserDataManager.routingMode.collectAsStateWithLifecycle()
    val isTorMode = currentRoutingMode == BrowserRoutingMode.TorOnion

    val vpnConnected = vpnStatus.state == ConnectionState.Connected
    var gate by remember(isTorMode) {
        mutableStateOf<TorGate>(if (!isTorMode) TorGate.Ready else TorGate.Checking)
    }

    // Fail-Closed Tor Proxy Configuration
    LaunchedEffect(isTorMode, torState) {
        if (!isTorMode) {
            controller.torState = BrowserTorState.Disconnected
            gate = TorGate.Ready
            if (WebViewFeature.isFeatureSupported(WebViewFeature.PROXY_OVERRIDE)) {
                runCatching {
                    ProxyController.getInstance().clearProxyOverride({ it.run() }, {})
                }
            }
            return@LaunchedEffect
        }

        // Tor Mode Fail-Closed Logic:
        if (!WebViewFeature.isFeatureSupported(WebViewFeature.PROXY_OVERRIDE)) {
            controller.torState = BrowserTorState.Disconnected
            gate = TorGate.Blocked("PROXY_OVERRIDE unsupported on this Android WebView version")
            return@LaunchedEffect
        }

        when (val s = torState) {
            is TorServiceState.Connected -> {
                controller.torState = BrowserTorState.Connected
                controller.torVerified = true
                controller.torProgress = 100
                val overrideSuccess = runCatching {
                    suspendCancellableCoroutine<Boolean> { cont ->
                        val cfg = ProxyConfig.Builder()
                            .addProxyRule("socks5://$TOR_SOCKS_HOST:$TOR_SOCKS_PORT")
                            .build()
                        ProxyController.getInstance().setProxyOverride(
                            cfg,
                            { runnable -> runnable.run() },
                            { if (cont.isActive) cont.resume(true) }
                        )
                    }
                }.getOrDefault(false)

                if (overrideSuccess) {
                    gate = TorGate.Ready
                } else {
                    gate = TorGate.Blocked("Failed to apply SOCKS5 proxy override")
                }
            }
            is TorServiceState.Connecting -> {
                controller.torState = BrowserTorState.Connecting
                controller.torProgress = s.progress
                gate = TorGate.Checking
            }
            is TorServiceState.Error, is TorServiceState.Stopped -> {
                controller.torState = BrowserTorState.Disconnected
                controller.torVerified = false
                gate = TorGate.Blocked("Tor service disconnected")
                runCatching {
                    ProxyController.getInstance().clearProxyOverride({ it.run() }, {})
                }
            }
        }
    }

    // Auto-start Tor Service in Tor mode if stopped
    LaunchedEffect(isTorMode) {
        if (isTorMode && torState is TorServiceState.Stopped) {
            TorForegroundService.start(context)
        }
    }

    // Manual Tor Toggle
    LaunchedEffect(controller.triggerToggleTor) {
        if (controller.triggerToggleTor == 0) return@LaunchedEffect
        if (torState is TorServiceState.Connected || torState is TorServiceState.Connecting) {
            TorForegroundService.stop(context)
        } else {
            TorForegroundService.start(context)
        }
    }

    when (val g = gate) {
        is TorGate.Checking -> {
            Column(modifier.fillMaxSize(), Arrangement.Center, Alignment.CenterHorizontally) {
                CircularProgressIndicator(color = MaterialTheme.colorScheme.primary)
                Spacer(Modifier.height(16.dp))
                Text(
                    text = "Establishing Tor Circuit… ${controller.torProgress}%",
                    style = MaterialTheme.typography.bodyLarge,
                    color = MaterialTheme.colorScheme.onSurface,
                )
            }
        }

        is TorGate.Blocked -> {
            Column(
                modifier = modifier.fillMaxSize().padding(32.dp),
                verticalArrangement = Arrangement.Center,
                horizontalAlignment = Alignment.CenterHorizontally,
            ) {
                Text(
                    text = "Tor Protection Unavailable",
                    style = MaterialTheme.typography.titleLarge,
                    color = MaterialTheme.colorScheme.error,
                    textAlign = TextAlign.Center,
                )
                Spacer(Modifier.height(8.dp))
                Text(
                    text = g.reason,
                    style = MaterialTheme.typography.bodyMedium,
                    color = MaterialTheme.colorScheme.onSurfaceVariant,
                    textAlign = TextAlign.Center,
                )
                Spacer(Modifier.height(20.dp))
                Button(onClick = { controller.toggleTor() }) { Text("Retry Tor Connection") }
                Spacer(Modifier.height(8.dp))
                Button(onClick = { controller.setRoutingMode(BrowserRoutingMode.VpnDirect) }) { Text("Switch to VPN Direct Mode") }
            }
        }

        is TorGate.Ready -> {
            AndroidView(
                modifier = modifier,
                factory = { ctx ->
                    WebView(ctx).apply {
                        val defaultUA = settings.userAgentString
                        settings.apply {
                            javaScriptEnabled = controller.javaScriptEnabled
                            domStorageEnabled = true
                            allowFileAccess = false
                            allowContentAccess = false
                            @Suppress("DEPRECATION")
                            allowFileAccessFromFileURLs = false
                            @Suppress("DEPRECATION")
                            allowUniversalAccessFromFileURLs = false
                            setGeolocationEnabled(false)
                            cacheMode = WebSettings.LOAD_DEFAULT
                            mixedContentMode = WebSettings.MIXED_CONTENT_NEVER_ALLOW
                            setSupportMultipleWindows(false)
                            textZoom = controller.textZoom

                            userAgentString = when {
                                controller.desktopMode -> "Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36"
                                isTorMode -> TOR_USER_AGENT
                                else -> defaultUA
                            }
                        }
                        CookieManager.getInstance().setAcceptThirdPartyCookies(this, false)

                        // SOCKS5 Safe Downloader for Tor Mode & Standard Downloader for VPN Direct
                        setDownloadListener { downloadUrl, userAgent, contentDisposition, mimetype, _ ->
                            if (isTorMode) {
                                scope.launch(Dispatchers.IO) {
                                    downloadFileViaTorSocks(
                                        context = ctx,
                                        downloadUrl = downloadUrl,
                                        userAgent = userAgent.ifBlank { TOR_USER_AGENT },
                                        socksPort = TOR_SOCKS_PORT,
                                    )
                                }
                            } else {
                                try {
                                    val request = DownloadManager.Request(Uri.parse(downloadUrl)).apply {
                                        setMimeType(mimetype)
                                        addRequestHeader("User-Agent", userAgent)
                                        setDescription("Downloading via ZVPN Browser…")
                                        val filename = URLUtil.guessFileName(downloadUrl, contentDisposition, mimetype)
                                        setTitle(filename)
                                        setNotificationVisibility(DownloadManager.Request.VISIBILITY_VISIBLE_NOTIFY_COMPLETED)
                                        setDestinationInExternalPublicDir(Environment.DIRECTORY_DOWNLOADS, filename)
                                    }
                                    val dm = ctx.getSystemService(Context.DOWNLOAD_SERVICE) as DownloadManager
                                    dm.enqueue(request)
                                    val name = URLUtil.guessFileName(downloadUrl, contentDisposition, mimetype)
                                    Toast.makeText(ctx, "Downloading: $name", Toast.LENGTH_SHORT).show()
                                } catch (e: Exception) {
                                    Toast.makeText(ctx, "Download error: ${e.message}", Toast.LENGTH_SHORT).show()
                                }
                            }
                        }

                        webViewClient = object : WebViewClient() {
                            override fun shouldOverrideUrlLoading(v: WebView, r: WebResourceRequest): Boolean {
                                val s = r.url.scheme.orEmpty().lowercase()
                                val urlStr = r.url.toString()

                                // Block dangerous schemes
                                if (s !in setOf("http", "https")) {
                                    if (s == "intent") {
                                        Toast.makeText(ctx, "External app intent navigation blocked", Toast.LENGTH_SHORT).show()
                                    }
                                    return true
                                }

                                // HTTPS Strict Auto-Upgrade
                                if (BrowserDataManager.httpsStrict.value && urlStr.startsWith("http://") && !urlStr.contains(".onion")) {
                                    v.post { v.loadUrl(urlStr.replaceFirst("http://", "https://")) }
                                    return true
                                }
                                return false
                            }

                            override fun shouldInterceptRequest(v: WebView, r: WebResourceRequest): WebResourceResponse? {
                                val host = r.url.host.orEmpty()
                                if (!isTrackerHost(host)) return null
                                v.post {
                                    tab.blocked++
                                    controller.totalBlocked++
                                    BrowserDataManager.incrementBlockedCount()
                                }
                                return WebResourceResponse("text/plain", "utf-8", ByteArrayInputStream(ByteArray(0)))
                            }

                            override fun onPageStarted(v: WebView, u: String, favicon: Bitmap?) {
                                tab.url = u; tab.loading = true; tab.progress = 0.05f
                                if (isTorMode) {
                                    v.evaluateJavascript(WEBRTC_ANTI_LEAK_JS, null)
                                }
                            }

                            override fun doUpdateVisitedHistory(v: WebView, u: String, isReload: Boolean) {
                                tab.url = u; tab.canGoBack = v.canGoBack(); tab.canGoForward = v.canGoForward()
                            }

                            override fun onPageFinished(v: WebView, u: String) {
                                tab.loading = false; tab.progress = 1f
                                tab.canGoBack = v.canGoBack(); tab.canGoForward = v.canGoForward()
                                controller.recordVisit(u, v.title)
                                if (isTorMode) {
                                    v.evaluateJavascript(WEBRTC_ANTI_LEAK_JS, null)
                                }
                            }

                            override fun onReceivedSslError(v: WebView, handler: SslErrorHandler, error: android.net.http.SslError) {
                                handler.cancel()
                                tab.sslError = "SSL Certificate invalid: ${error.url}"
                            }
                        }

                        webChromeClient = object : WebChromeClient() {
                            override fun onProgressChanged(v: WebView, p: Int) { tab.progress = p / 100f }
                            override fun onReceivedTitle(v: WebView, title: String?) { tab.title = title.orEmpty() }
                            override fun onGeolocationPermissionsShowPrompt(o: String, cb: GeolocationPermissions.Callback) {
                                cb.invoke(o, false, false)
                            }
                        }

                        controller.attach(tab.id, object : WebHandle {
                            override fun back() = goBack()
                            override fun forward() = goForward()
                            override fun reload() = this@apply.reload()
                            override fun stop() = stopLoading()
                            override fun load(url: String) = loadUrl(url)
                            override fun clearData() {
                                clearCache(true); clearHistory(); clearFormData()
                                WebStorage.getInstance().deleteAllData()
                                CookieManager.getInstance().removeAllCookies(null)
                            }
                        })
                        if (tab.url.startsWith("http://") || tab.url.startsWith("https://")) loadUrl(tab.url)
                    }
                },
                update = { view ->
                    view.settings.apply {
                        javaScriptEnabled = controller.javaScriptEnabled
                        textZoom = controller.textZoom
                        userAgentString = when {
                            controller.desktopMode -> "Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36"
                            isTorMode -> TOR_USER_AGENT
                            else -> null
                        }
                    }
                },
            )
        }
    }
}

private suspend fun downloadFileViaTorSocks(
    context: Context,
    downloadUrl: String,
    userAgent: String,
    socksPort: Int,
) = withContext(Dispatchers.IO) {
    runCatching {
        withContext(Dispatchers.Main) {
            Toast.makeText(context, "Downloading via Tor SOCKS5 proxy…", Toast.LENGTH_SHORT).show()
        }

        val socksProxy = Proxy(Proxy.Type.SOCKS, InetSocketAddress("127.0.0.1", socksPort))
        val url = URL(downloadUrl)
        val connection = url.openConnection(socksProxy) as HttpURLConnection
        connection.connectTimeout = 30_000
        connection.readTimeout = 60_000
        connection.setRequestProperty("User-Agent", userAgent)
        connection.connect()

        if (connection.responseCode !in 200..299) throw Exception("HTTP ${connection.responseCode}")

        val filename = downloadUrl.substringAfterLast('/').substringBefore('?').ifBlank { "download_${System.currentTimeMillis()}" }
        val downloadDir = Environment.getExternalStoragePublicDirectory(Environment.DIRECTORY_DOWNLOADS)
        val file = File(downloadDir, filename)

        connection.inputStream.use { input ->
            FileOutputStream(file).use { output ->
                input.copyTo(output)
            }
        }

        withContext(Dispatchers.Main) {
            Toast.makeText(context, "Saved to Downloads: ${file.name}", Toast.LENGTH_LONG).show()
        }
    }.onFailure { e ->
        withContext(Dispatchers.Main) {
            Toast.makeText(context, "Tor Download failed: ${e.message}", Toast.LENGTH_LONG).show()
        }
    }
}
