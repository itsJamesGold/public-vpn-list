package com.zvpn.desktop

import androidx.compose.foundation.isSystemInDarkTheme
import androidx.compose.runtime.Composable
import androidx.compose.runtime.CompositionLocalProvider
import androidx.compose.runtime.LaunchedEffect
import androidx.compose.runtime.collectAsState
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.setValue
import androidx.compose.ui.Alignment
import androidx.compose.ui.unit.Dp
import androidx.compose.ui.unit.dp
import androidx.compose.ui.window.Notification
import androidx.compose.ui.window.Tray
import androidx.compose.ui.window.Window
import androidx.compose.ui.window.WindowPosition
import androidx.compose.ui.window.application
import androidx.compose.ui.window.rememberTrayState
import androidx.compose.ui.window.rememberWindowState
import coil3.ImageLoader
import kotlinx.coroutines.launch
import coil3.compose.setSingletonImageLoaderFactory
import coil3.svg.SvgDecoder
import com.zvpn.core.VpnManager
import com.zvpn.data.config.ConfigRepository
import com.zvpn.domain.model.ConnectionState
import com.zvpn.shared.resources.*
import com.zvpn.core.VaultImportBus
import com.zvpn.crypto.ZvxLegacyException
import org.jetbrains.compose.resources.getString
import org.jetbrains.compose.resources.stringResource
import com.zvpn.domain.ads.PointsManager
import com.zvpn.domain.billing.LicenseManager
import com.zvpn.domain.config.LocalProxy
import com.zvpn.domain.model.RunMode
import androidx.compose.runtime.rememberCoroutineScope
import kotlinx.coroutines.flow.first
import org.jetbrains.compose.resources.painterResource
import com.zvpn.desktop.core.Os
import com.zvpn.desktop.platform.AdminPassword
import com.zvpn.desktop.platform.DesktopKeyValueStore
import com.zvpn.desktop.platform.DesktopProbe
import com.zvpn.desktop.platform.DesktopPlatform
import com.zvpn.desktop.platform.DesktopSettings
import com.zvpn.desktop.platform.DesktopVpn
import com.zvpn.domain.model.ThemeMode
import com.zvpn.platform.AppInfo
import com.zvpn.ui.MainScaffold
import com.zvpn.ui.platform.LocalPlatform
import com.zvpn.ui.theme.LocalMotionBudget
import com.zvpn.ui.theme.MotionBudget
import com.zvpn.ui.theme.ZVpnTheme
import androidx.compose.ui.platform.LocalWindowInfo
import java.awt.GraphicsEnvironment

private val configRepository = ConfigRepository(DesktopKeyValueStore("configs"))
private val desktopSettings = DesktopSettings(DesktopKeyValueStore("settings"))

private val WIN_W = 420.dp
private val WIN_H = 860.dp
private val WIN_MIN_H = 480.dp
private val SCREEN_MARGIN = 16.dp

private fun fittedWindowHeight(): Dp {
    val usable = runCatching { GraphicsEnvironment.getLocalGraphicsEnvironment().maximumWindowBounds.height }
        .getOrNull()?.takeIf { it > 0 } ?: return WIN_H
    return minOf(WIN_H, maxOf(WIN_MIN_H, usable.dp - SCREEN_MARGIN))
}

private const val TRAY_SERVERS = 30

fun main(args: Array<String>) {
    if (args.firstOrNull() == "--version") {
        println("ZedSecure $BUILD_VERSION")
        return
    }
    AppInfo.versionName = BUILD_VERSION
    Runtime.getRuntime().addShutdownHook(Thread { runCatching { DesktopVpn.shutdown() } })

    val softwareRendering = "--software-rendering" in args ||
        System.getenv("ZVPN_SOFTWARE_RENDERING")?.lowercase() in setOf("1", "true", "yes") ||
        runCatching { desktopSettings.settings.value.renderingMode == com.zvpn.domain.model.RenderingMode.Software }.getOrDefault(false)
    if (softwareRendering) System.setProperty("skiko.renderApi", "SOFTWARE")

    runCatching {
        desktopSettings.settings.value.language.tag?.let {
            java.util.Locale.setDefault(java.util.Locale.forLanguageTag(it))
        }
    }

    DesktopVpn.settingsProvider = { desktopSettings.settings.value }

    DesktopVpn.ruleOutboundsProvider = { configRepository.resolveRuleOutbounds(it) }
    DesktopVpn.chainConfigProvider = { profile, options ->
        runCatching { configRepository.buildChainConfig(profile, options) }.getOrNull()
    }

    com.zvpn.core.CoreProbe.measureDelay = { url -> DesktopProbe.measureDelay(url) }

    com.zvpn.core.AutoSelect.readStatus = {
        com.zvpn.desktop.platform.DesktopStats.latestAutoSelect
    }

    VpnManager.deviceVpnProbe = { com.zvpn.desktop.platform.DesktopVpnDetector.anyVpn() }
    com.zvpn.core.CoreProbe.measureOutboundDelay = { cfg, url ->
        DesktopProbe.measureOutboundDelay(cfg, url)
    }

    configRepository.subscriptions.value
        .filter {
            it.url.contains("raw.githubusercontent") ||
            it.name == "ZVPN Cloud Servers" ||
            it.url.contains("vpngate.net") ||
            it.url.contains("ALIILAPRO") ||
            it.url.contains("omgvpn")
        }
        .forEach { configRepository.removeSubscription(it.id) }

    PointsManager.init(DesktopKeyValueStore("points"))
    LicenseManager.init(DesktopKeyValueStore("license"))
    com.zvpn.domain.auth.UserAuthManager.init(DesktopKeyValueStore("auth"))

    // Periodic auth sync — runs conservatively every 5 minutes to preserve network and Cloudflare resources
    kotlinx.coroutines.CoroutineScope(kotlinx.coroutines.SupervisorJob() + kotlinx.coroutines.Dispatchers.IO).launch {
        while (true) {
            kotlinx.coroutines.delay(300_000L)
            runCatching {
                val session = com.zvpn.domain.auth.UserAuthManager.session.value
                if (session.isSignedIn && session.userId.isNotBlank()) {
                    // Sync cloud points after sign-in
                    val url = "https://z-vpn.site/api/v1/user/profile?uid=${session.userId}"
                    val resp = java.net.URL(url).openConnection().also {
                        val conn = it as java.net.HttpURLConnection
                        conn.setRequestProperty("User-Agent", "ZVPN-Desktop/1.0")
                        if (session.token.startsWith("s_")) {
                            conn.setRequestProperty("Authorization", "Bearer ${session.token}")
                        }
                        conn.connectTimeout = 5000
                        conn.readTimeout = 5000
                    }.getInputStream().bufferedReader().readText()
                    val pts = Regex("\"points\":\\s*(\\d+)").find(resp)?.groupValues?.get(1)?.toIntOrNull()
                    if (pts != null && pts > 0) {
                        PointsManager.syncCloudPoints(pts)
                    }
                }
            }
        }
    }

    kotlinx.coroutines.CoroutineScope(kotlinx.coroutines.SupervisorJob() + kotlinx.coroutines.Dispatchers.IO).launch {
        runCatching { configRepository.syncSystemBackendServers() }
    }

    // Startup points sync
    kotlinx.coroutines.CoroutineScope(kotlinx.coroutines.SupervisorJob() + kotlinx.coroutines.Dispatchers.IO).launch {
        runCatching {
            val session = com.zvpn.domain.auth.UserAuthManager.session.value
            if (session.isSignedIn && session.userId.isNotBlank()) {
                val url = "https://z-vpn.site/api/v1/user/profile?uid=${session.userId}"
                val resp = java.net.URL(url).openConnection().also {
                    val conn = it as java.net.HttpURLConnection
                    conn.setRequestProperty("User-Agent", "ZVPN-Desktop/1.0")
                    if (session.token.startsWith("s_")) {
                        conn.setRequestProperty("Authorization", "Bearer ${session.token}")
                    }
                    conn.connectTimeout = 8000
                    conn.readTimeout = 8000
                }.getInputStream().bufferedReader().readText()
                val pts = Regex("\"points\":\\s*(\\d+)").find(resp)?.groupValues?.get(1)?.toIntOrNull()
                if (pts != null && pts > 0) {
                    PointsManager.syncCloudPoints(pts)
                }
            }
        }
    }

    kotlinx.coroutines.CoroutineScope(kotlinx.coroutines.SupervisorJob() + kotlinx.coroutines.Dispatchers.IO).launch {
        while (true) {
            val s = desktopSettings.settings.value
            if (s.autoUpdateSubscriptions) {
                runCatching { configRepository.updateDueSubscriptions(s.subscriptionUpdateIntervalHours) }
            }
            kotlinx.coroutines.delay(30 * 60 * 1000L)
        }
    }
    application {
        setSingletonImageLoaderFactory { ctx ->
            ImageLoader.Builder(ctx).components { add(SvgDecoder.Factory()) }.build()
        }

        val nativeTrayHost = remember {
            Os.current == Os.LINUX && LinuxDesktop.trayHostAvailable() && LinuxDesktop.nativeTrayLoads()
        }
        var nativeTrayFailed by remember { mutableStateOf(false) }
        val nativeTray = nativeTrayHost && !nativeTrayFailed
        val trayAvailable = remember(nativeTray) {
            nativeTray || java.awt.SystemTray.isSupported() && runCatching {
                val st = java.awt.SystemTray.getSystemTray()
                val img = java.awt.image.BufferedImage(16, 16, java.awt.image.BufferedImage.TYPE_INT_ARGB)
                val probe = java.awt.TrayIcon(img)
                st.add(probe); st.remove(probe); true
            }.getOrDefault(false)
        }
        var windowVisible by remember { mutableStateOf("--minimized" !in args) }
        var raiseWindow by remember { mutableStateOf(0) }
        val status by VpnManager.status.collectAsState()
        val desktopTier by LicenseManager.activeTier.collectAsState()
        val connecting = status.state == ConnectionState.Connecting || status.state == ConnectionState.Disconnecting
        val connected = status.state == ConnectionState.Connected
        val trayScope = rememberCoroutineScope()

        fun reconnectIfRunning() {
            val state = VpnManager.status.value.state
            if (state != ConnectionState.Connected && state != ConnectionState.Connecting) return
            trayScope.launch {
                DesktopVpn.stop()
                kotlinx.coroutines.withTimeoutOrNull(15_000) {
                    VpnManager.status.first { it.state == ConnectionState.Idle }
                } ?: return@launch
                DesktopVpn.toggle(configRepository)
            }
        }

        fun importLockedConfig() {
            trayScope.launch {
                val pick = DesktopPlatform.pickFileBytes() ?: return@launch
                val peeked = runCatching { configRepository.peekLocked(pick.bytes) }
                val meta = peeked.getOrNull()
                when {
                    meta == null -> DesktopPlatform.toast(
                        getString(
                            if (peeked.exceptionOrNull() is ZvxLegacyException) Res.string.zvx_legacy
                            else Res.string.zvx_invalid,
                        ),
                    )
                    meta.isExpired -> DesktopPlatform.toast(getString(Res.string.zvx_expired))
                    else -> VaultImportBus.request(pick.bytes, meta)
                }
            }
        }

        if (trayAvailable) {
            val trayState = rememberTrayState()
            val profiles by configRepository.profiles.collectAsState()
            val activeId by configRepository.activeId.collectAsState()
            val settings by desktopSettings.settings.collectAsState()
            var previous by remember { mutableStateOf(status.state) }
            val labelConnected = stringResource(Res.string.tray_status_connected)
            val labelConnecting = stringResource(Res.string.tray_status_connecting)
            val labelDisconnecting = stringResource(Res.string.tray_status_disconnecting)
            val labelFailed = stringResource(Res.string.tray_status_failed)
            val labelDisconnected = stringResource(Res.string.tray_status_disconnected)
            val labelActionConnect = stringResource(Res.string.tray_action_connect)
            val labelActionDisconnect = stringResource(Res.string.tray_action_disconnect)
            val labelMenuServer = stringResource(Res.string.tray_menu_server)
            val labelMenuQuit = stringResource(Res.string.tray_menu_quit)
            val brandName = stringResource(Res.string.tray_brand)

            LaunchedEffect(status.state) {
                val was = previous
                previous = status.state
                val notice = when {
                    status.state == ConnectionState.Connected && was != ConnectionState.Connected ->
                        Notification(brandName, "$labelConnected · ${status.serverName ?: "tunnel up"}", Notification.Type.Info)
                    status.state == ConnectionState.Error ->
                        Notification(
                            brandName,
                            labelFailed + (status.error?.takeIf { it.isNotBlank() }?.let { ": ${it.take(140)}" } ?: ""),
                            Notification.Type.Error,
                        )
                    status.state == ConnectionState.Idle && was == ConnectionState.Disconnecting ->
                        Notification(brandName, labelDisconnected, Notification.Type.None)
                    else -> null
                }
                notice?.let {
                    if (nativeTray) LinuxDesktop.notify(it.title, it.message) else trayState.sendNotification(it)
                }
            }
            val statusLine = when {
                connected -> "$labelConnected · ${status.serverName ?: ""}".trimEnd(' ', '·')
                status.state == ConnectionState.Connecting -> labelConnecting
                status.state == ConnectionState.Disconnecting -> labelDisconnecting
                status.state == ConnectionState.Error -> labelFailed
                else -> labelDisconnected
            }
            val tip = buildString {
                append("$brandName · ").append(statusLine)
                if (connected) {
                    append("\nâ†“ ").append(humanBps(status.downloadBps)).append("   â†‘ ").append(humanBps(status.uploadBps))
                }
            }
            val active = profiles.firstOrNull { it.id == activeId }
            val shown = (listOfNotNull(active) + profiles.filter { it.id != activeId }).take(TRAY_SERVERS)
            val proxyPort = VpnManager.activeSocksPort ?: LocalProxy.SOCKS_PORT
            val entries = buildList {
                add(TrayEntry.Action("$brandName ${AppInfo.versionName}", enabled = false))
                add(TrayEntry.Action(statusLine, enabled = false))
                if (connected) {
                    add(TrayEntry.Action("â†“ ${humanBps(status.downloadBps)}    â†‘ ${humanBps(status.uploadBps)}", enabled = false))
                }
                add(TrayEntry.Separator)
                add(
                    TrayEntry.Action(
                        if (connected || connecting) labelActionDisconnect else labelActionConnect,
                        enabled = status.state != ConnectionState.Disconnecting,
                    ) { DesktopVpn.toggle(configRepository) },
                )
                add(
                    TrayEntry.Action("Open Logs Directory") {
                        val workDir = when (Os.current) {
                            Os.WINDOWS -> System.getenv("LOCALAPPDATA")?.let { java.io.File(it, "ZVPN\\work") }
                            Os.MACOS -> java.io.File(System.getProperty("user.home"), "Library/Application Support/ZVPN/work")
                            else -> java.io.File(System.getProperty("user.home"), ".local/share/zvpn/work")
                        } ?: java.io.File(System.getProperty("java.io.tmpdir"), "zvpn/work")
                        runCatching { java.awt.Desktop.getDesktop().open(workDir.apply { mkdirs() }) }
                    },
                )
                if (profiles.isNotEmpty()) {
                    add(
                        TrayEntry.Sub(
                            labelMenuServer,
                            shown.map { profile ->
                                TrayEntry.Check(profile.name.take(48), checked = profile.id == activeId) {
                                    if (profile.id != activeId) {
                                        configRepository.setActive(profile.id)
                                        reconnectIfRunning()
                                    }
                                }
                            } + if (profiles.size > shown.size) {
                                listOf(
                                    TrayEntry.Separator,
                                    TrayEntry.Action("All ${profiles.size} serversâ€¦") { windowVisible = true; raiseWindow++ },
                                )
                            } else {
                                emptyList()
                            },
                        ),
                    )
                }
                add(
                    TrayEntry.Sub(
                        "Mode",
                        listOf(
                            RunMode.SystemProxy to "System proxy",
                            RunMode.ProxyOnly to "SOCKS only",
                            RunMode.Vpn to "TUN · all traffic",
                        ).map { (mode, label) ->
                            TrayEntry.Check(label, checked = settings.runMode == mode) {
                                if (settings.runMode != mode) {
                                    desktopSettings.update { it.copy(runMode = mode) }
                                    reconnectIfRunning()
                                }
                            }
                        },
                    ),
                )
                add(TrayEntry.Action("Copy proxy address · 127.0.0.1:$proxyPort") {
                    DesktopPlatform.copyToClipboard("127.0.0.1:$proxyPort")
                })
                add(TrayEntry.Separator)
                add(TrayEntry.Action(if (windowVisible) "Hide window" else "Show window") {
                    windowVisible = !windowVisible
                    if (windowVisible) raiseWindow++
                })
                add(TrayEntry.Action("$labelMenuQuit $brandName") { DesktopVpn.shutdown(); exitApplication() })
            }
            val trayIconKey = when {
                connected -> "connected"
                connecting -> "connecting"
                else -> "disconnected"
            }
            val trayIcon = painterResource(
                when (trayIconKey) {
                    "connected" -> Res.drawable.ic_tray_connected
                    "connecting" -> Res.drawable.ic_tray_connecting
                    else -> Res.drawable.ic_tray_disconnected
                },
            )
            if (nativeTray) {
                LinuxNativeTray(
                    iconKey = trayIconKey,
                    icon = trayIcon,
                    tooltip = tip,
                    onOpen = { windowVisible = true; raiseWindow++ },
                    onFailure = { nativeTrayFailed = true },
                    entries = entries,
                )
            } else {
                Tray(
                    state = trayState,
                    icon = trayIcon,
                    tooltip = tip,
                    onAction = { windowVisible = true; raiseWindow++ },
                    menu = { awtEntries(entries) },
                )
            }
        }

        val windowState = rememberWindowState(width = WIN_W, height = fittedWindowHeight(), position = WindowPosition(Alignment.Center))
        Window(
            onCloseRequest = { if (trayAvailable) windowVisible = false else { DesktopVpn.shutdown(); exitApplication() } },
            visible = windowVisible,
            title = "zvpn",
            icon = painterResource(Res.drawable.ic_z_mark),
            resizable = false,
            state = windowState,
        ) {
            LaunchedEffect(raiseWindow) {
                if (raiseWindow > 0) {
                    window.isMinimized = false
                    window.toFront()
                    window.requestFocus()
                }
            }
            val settings by desktopSettings.settings.collectAsState()
            val dark = when (settings.themeMode) {
                ThemeMode.System -> isSystemInDarkTheme()
                ThemeMode.Light -> false
                ThemeMode.Dark -> true
            }
            val langTag = settings.language.tag ?: "en"

            ProvideAppLanguage(langTag, dark) {
                ZVpnTheme(
                    darkTheme = dark,
                    dynamicColor = false,
                    accentColor = settings.accentColor,
                    amoledBlack = settings.amoledBlack,
                    languageTag = langTag,
                    fontScale = settings.uiFontScale.scale,
                ) {
                    val focused = LocalWindowInfo.current.isWindowFocused
                    val motion = if (windowVisible && !windowState.isMinimized && focused) {
                        MotionBudget.Throttled
                    } else {
                        MotionBudget.Paused
                    }
                    CompositionLocalProvider(LocalPlatform provides DesktopPlatform, LocalMotionBudget provides motion) {
                        MainScaffold(
                            settings = settings,
                            configRepository = configRepository,
                            userTier = desktopTier,
                            onToggleConnection = { DesktopVpn.toggle(configRepository) },
                            onImportZvx = { importLockedConfig() },
                            onActiveServerChanged = { reconnectIfRunning() },
                            onUpdateSettings = { transform -> desktopSettings.update(transform) },
                            onLanguage = { lang -> desktopSettings.update { it.copy(language = lang) } },
                            onPlanSelected = { planId ->
                                val webPlan = when (planId) {
                                    com.zvpn.domain.billing.BillingConfig.PRODUCT_PREMIUM_WEEKLY -> "weekly"
                                    com.zvpn.domain.billing.BillingConfig.PRODUCT_PREMIUM_MONTHLY -> "monthly"
                                    com.zvpn.domain.billing.BillingConfig.PRODUCT_PREMIUM_YEARLY -> "yearly"
                                    com.zvpn.domain.billing.BillingConfig.PRODUCT_PREMIUM_PLUS_YEARLY -> "yearly_plus"
                                    com.zvpn.domain.billing.BillingConfig.PRODUCT_PACK_500_PTS -> "pts_500"
                                    com.zvpn.domain.billing.BillingConfig.PRODUCT_PACK_1200_PTS -> "pts_1200"
                                    com.zvpn.domain.billing.BillingConfig.PRODUCT_PACK_3000_PTS -> "pts_3000"
                                    else -> "yearly"
                                }
                                val authSession = com.zvpn.domain.auth.UserAuthManager.session.value
                                val query = buildString {
                                    append("plan=").append(webPlan)
                                    if (authSession.userId.isNotBlank()) append("&account_id=").append(authSession.userId)
                                    if (authSession.email.isNotBlank()) append("&email=").append(authSession.email)
                                    append("#pricing")
                                }
                                DesktopPlatform.openUri("https://z-vpn.site/?$query")
                            },
                            onUpgrade = {
                                DesktopPlatform.openUri("https://z-vpn.site/#pricing")
                            },
                            onSignInWithGoogle = {
                                DesktopPlatform.openUri("https://z-vpn.site/#account")
                            },
                        )
                        val passwordRequest by AdminPassword.request.collectAsState()
                        passwordRequest?.let { request ->
                            LaunchedEffect(request) {
                                windowVisible = true
                                raiseWindow++
                            }
                            AdminPasswordDialog(request.retry) { AdminPassword.answer(request, it) }
                        }
                    }
                }
            }
        }
    }
}

@Composable
private fun ProvideAppLanguage(langTag: String, dark: Boolean, content: @Composable () -> Unit) {
    remember(langTag) {
        val target = if (langTag.isBlank()) java.util.Locale.getDefault() else java.util.Locale.forLanguageTag(langTag)
        java.util.Locale.setDefault(target)
        target
    }
    val layoutDirection = if (langTag == "ar" || langTag == "fa") androidx.compose.ui.unit.LayoutDirection.Rtl else androidx.compose.ui.unit.LayoutDirection.Ltr
    CompositionLocalProvider(
        androidx.compose.ui.platform.LocalLayoutDirection provides layoutDirection
    ) {
        androidx.compose.runtime.key(langTag) {
            content()
        }
    }
}

private fun humanBps(bps: Long): String {
    if (bps <= 0) return "0 B/s"
    val units = arrayOf("B/s", "KB/s", "MB/s", "GB/s")
    var v = bps.toDouble(); var i = 0
    while (v >= 1024 && i < units.size - 1) { v /= 1024; i++ }
    return (if (v >= 100 || i == 0) "%.0f".format(v) else "%.1f".format(v)) + " " + units[i]
}
