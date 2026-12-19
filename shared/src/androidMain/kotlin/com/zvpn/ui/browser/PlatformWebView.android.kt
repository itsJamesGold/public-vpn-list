package com.zvpn.ui.browser

import android.annotation.SuppressLint
import android.app.DownloadManager
import android.content.Context
import android.graphics.Bitmap
import android.net.Uri
import android.os.Environment
import android.webkit.CookieManager
import android.webkit.GeolocationPermissions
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
import java.io.ByteArrayInputStream
import java.net.InetSocketAddress
import java.net.Socket
import kotlin.coroutines.resume
import kotlin.coroutines.suspendCoroutine

/** MUST match the SOCKS port your Tor really listens on. */
private const val TOR_SOCKS_HOST = "127.0.0.1"
private val TOR_SOCKS_PORT get() = com.zvpn.domain.config.LocalPorts.TOR_SOCKS

private enum class TorGate { Checking, Ready, Blocked }

private val TRACKERS = setOf(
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

private fun isTracker(host: String): Boolean {
    val h = host.lowercase()
    return TRACKERS.any { h == it || h.endsWith(".$it") }
}

private fun portOpen(): Boolean = runCatching {
    Socket().use { it.connect(InetSocketAddress(TOR_SOCKS_HOST, TOR_SOCKS_PORT), 1500) }
    true
}.getOrDefault(false)

@SuppressLint("SetJavaScriptEnabled")
@Composable
actual fun PlatformWebView(tab: BrowserTabState, controller: BrowserController, modifier: Modifier) {
    val context = LocalContext.current
    val torState by TorStateHolder.state.collectAsStateWithLifecycle()
    val currentRoutingMode by BrowserDataManager.routingMode.collectAsStateWithLifecycle()
    val isTorMode = currentRoutingMode == BrowserRoutingMode.TorOnion

    // Persistent gate: in VPN Direct mode, always Ready. In Tor mode, check connection
    var gate by remember(isTorMode) {
        mutableStateOf(
            if (!isTorMode || torState is TorServiceState.Connected || portOpen()) TorGate.Ready else TorGate.Checking
        )
    }
    val web = remember { mutableStateOf<WebView?>(null) }

    // Manage Proxy override according to routing mode
    LaunchedEffect(isTorMode, torState) {
        if (!isTorMode) {
            // VPN Direct Fast Mode: clear any proxy override so traffic flows via default network (active VPN)
            gate = TorGate.Ready
            controller.torState = BrowserTorState.Connected
            controller.torVerified = true
            if (WebViewFeature.isFeatureSupported(WebViewFeature.PROXY_OVERRIDE)) {
                runCatching {
                    ProxyController.getInstance().clearProxyOverride({ it.run() }, {})
                }
            }
            return@LaunchedEffect
        }

        // Tor Mode:
        when (val s = torState) {
            is TorServiceState.Connected -> {
                controller.torState = BrowserTorState.Connected
                controller.torVerified = true
                controller.torProgress = 100
                gate = TorGate.Ready
                if (WebViewFeature.isFeatureSupported(WebViewFeature.PROXY_OVERRIDE)) {
                    val cfg = ProxyConfig.Builder()
                        .addProxyRule("socks://$TOR_SOCKS_HOST:$TOR_SOCKS_PORT")
                        .addProxyRule("socks5://$TOR_SOCKS_HOST:$TOR_SOCKS_PORT")
                        .addProxyRule("$TOR_SOCKS_HOST:$TOR_SOCKS_PORT")
                        .build()
                    suspendCoroutine<Unit> { cont ->
                        ProxyController.getInstance().setProxyOverride(cfg, { it.run() }, { cont.resume(Unit) })
                    }
                }
            }
            is TorServiceState.Connecting -> {
                if (gate != TorGate.Ready && !portOpen()) {
                    controller.torState = BrowserTorState.Connecting
                    controller.torProgress = s.progress
                    gate = TorGate.Checking
                } else {
                    controller.torState = BrowserTorState.Connected
                    gate = TorGate.Ready
                    if (WebViewFeature.isFeatureSupported(WebViewFeature.PROXY_OVERRIDE)) {
                        val cfg = ProxyConfig.Builder()
                            .addProxyRule("socks://$TOR_SOCKS_HOST:$TOR_SOCKS_PORT")
                            .addProxyRule("socks5://$TOR_SOCKS_HOST:$TOR_SOCKS_PORT")
                            .addProxyRule("$TOR_SOCKS_HOST:$TOR_SOCKS_PORT")
                            .build()
                        runCatching {
                            ProxyController.getInstance().setProxyOverride(cfg, { it.run() }, {})
                        }
                    }
                }
            }
            is TorServiceState.Error, is TorServiceState.Stopped -> {
                if (!portOpen()) {
                    controller.torState = BrowserTorState.Disconnected
                    controller.torVerified = false
                    gate = TorGate.Blocked
                    runCatching {
                        ProxyController.getInstance().clearProxyOverride({ it.run() }, {})
                    }
                } else {
                    controller.torState = BrowserTorState.Connected
                    gate = TorGate.Ready
                    if (WebViewFeature.isFeatureSupported(WebViewFeature.PROXY_OVERRIDE)) {
                        val cfg = ProxyConfig.Builder()
                            .addProxyRule("socks://$TOR_SOCKS_HOST:$TOR_SOCKS_PORT")
                            .addProxyRule("socks5://$TOR_SOCKS_HOST:$TOR_SOCKS_PORT")
                            .addProxyRule("$TOR_SOCKS_HOST:$TOR_SOCKS_PORT")
                            .build()
                        runCatching {
                            ProxyController.getInstance().setProxyOverride(cfg, { it.run() }, {})
                        }
                    }
                }
            }
        }
    }

    // Auto-start Tor Foreground Service if Tor mode is selected and Tor is stopped
    LaunchedEffect(isTorMode) {
        if (isTorMode && torState is TorServiceState.Stopped && !portOpen()) {
            TorForegroundService.start(context)
        }
    }

    // Manual Tor Connection Toggle
    LaunchedEffect(controller.triggerToggleTor) {
        if (controller.triggerToggleTor == 0) return@LaunchedEffect
        if (controller.torState == BrowserTorState.Connected || controller.torState == BrowserTorState.Connecting) {
            TorForegroundService.stop(context)
        } else {
            TorForegroundService.start(context)
        }
    }

    DisposableEffect(tab.id) {
        onDispose {
            controller.attach(tab.id, null)
            web.value?.destroy()
            web.value = null
        }
    }

    when (gate) {
        TorGate.Checking -> if (tab.url.isNotBlank() && !portOpen()) {
            Column(modifier.fillMaxSize(), Arrangement.Center, Alignment.CenterHorizontally) {
                CircularProgressIndicator()
                Spacer(Modifier.height(16.dp))
                Text("Connecting to Tor… ${controller.torProgress}%", style = MaterialTheme.typography.bodyLarge)
            }
        } else {
            gate = TorGate.Ready
        }

        TorGate.Blocked -> if (tab.url.isNotBlank()) {
            Column(modifier.fillMaxSize().padding(32.dp), Arrangement.Center, Alignment.CenterHorizontally) {
                Text("Tor Disconnected", style = MaterialTheme.typography.titleLarge)
                Spacer(Modifier.height(8.dp))
                Text(
                    "Connect Tor for onion routing or switch to VPN Direct Fast Mode in browser settings.",
                    style = MaterialTheme.typography.bodyMedium,
                    textAlign = TextAlign.Center,
                )
                Spacer(Modifier.height(16.dp))
                Button(onClick = { controller.toggleTor() }) { Text("Connect Tor Now") }
                Spacer(Modifier.height(8.dp))
                Button(onClick = { controller.setRoutingMode(BrowserRoutingMode.VpnDirect) }) { Text("Switch to VPN Direct Fast Mode") }
            }
        } else {
            Box(modifier.fillMaxSize())
        }

        TorGate.Ready -> AndroidView(
            modifier = modifier,
            factory = { ctx ->
                WebView(ctx).apply {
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
                        cacheMode = WebSettings.LOAD_NO_CACHE
                        mixedContentMode = WebSettings.MIXED_CONTENT_NEVER_ALLOW
                        setSupportMultipleWindows(false)
                        textZoom = controller.textZoom
                        if (controller.desktopMode) {
                            userAgentString = "Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36"
                            useWideViewPort = true
                            loadWithOverviewMode = true
                        }
                    }
                    CookieManager.getInstance().setAcceptThirdPartyCookies(this, false)

                    // Robust File Download Listener
                    setDownloadListener { downloadUrl, userAgent, contentDisposition, mimetype, _ ->
                        try {
                            val request = DownloadManager.Request(Uri.parse(downloadUrl)).apply {
                                setMimeType(mimetype)
                                addRequestHeader("User-Agent", userAgent)
                                setDescription("Downloading file via ZVPN Browser…")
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

                    webViewClient = object : WebViewClient() {
                        override fun shouldOverrideUrlLoading(v: WebView, r: WebResourceRequest): Boolean {
                            val s = r.url.scheme
                            val urlStr = r.url.toString()
                            // HTTPS Strict Upgrade
                            if (BrowserDataManager.httpsStrict.value && urlStr.startsWith("http://") && !urlStr.contains(".onion")) {
                                v.post { v.loadUrl(urlStr.replaceFirst("http://", "https://")) }
                                return true
                            }
                            return s != "http" && s != "https"
                        }

                        override fun shouldInterceptRequest(v: WebView, r: WebResourceRequest): WebResourceResponse? {
                            if (!isTracker(r.url.host.orEmpty())) return null
                            v.post {
                                tab.blocked++
                                controller.totalBlocked++
                                BrowserDataManager.incrementBlockedCount()
                            }
                            return WebResourceResponse("text/plain", "utf-8", ByteArrayInputStream(ByteArray(0)))
                        }

                        override fun onPageStarted(v: WebView, u: String, favicon: Bitmap?) {
                            tab.url = u; tab.loading = true; tab.progress = 0.05f
                        }

                        override fun doUpdateVisitedHistory(v: WebView, u: String, isReload: Boolean) {
                            tab.url = u; tab.canGoBack = v.canGoBack(); tab.canGoForward = v.canGoForward()
                        }

                        override fun onPageFinished(v: WebView, u: String) {
                            tab.loading = false; tab.progress = 1f
                            tab.canGoBack = v.canGoBack(); tab.canGoForward = v.canGoForward()
                            controller.recordVisit(u, v.title)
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
                    web.value = this
                    if (tab.url.startsWith("http://") || tab.url.startsWith("https://")) loadUrl(tab.url)
                }
            },
            update = { view ->
                view.settings.apply {
                    javaScriptEnabled = controller.javaScriptEnabled
                    textZoom = controller.textZoom
                    userAgentString = if (controller.desktopMode) {
                        "Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36"
                    } else {
                        null
                    }
                    useWideViewPort = controller.desktopMode
                    loadWithOverviewMode = controller.desktopMode
                }
            },
        )
    }
}
