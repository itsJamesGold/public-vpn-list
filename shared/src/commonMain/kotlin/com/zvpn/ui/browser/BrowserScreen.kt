@file:OptIn(ExperimentalMaterial3Api::class)

package com.zvpn.ui.browser

import androidx.compose.animation.AnimatedVisibility
import androidx.compose.animation.animateColorAsState
import androidx.compose.animation.core.Animatable
import androidx.compose.animation.core.FastOutSlowInEasing
import androidx.compose.animation.core.LinearEasing
import androidx.compose.animation.core.RepeatMode
import androidx.compose.animation.core.animateFloat
import androidx.compose.animation.core.animateFloatAsState
import androidx.compose.animation.core.infiniteRepeatable
import androidx.compose.animation.core.rememberInfiniteTransition
import androidx.compose.animation.core.tween
import androidx.compose.animation.expandVertically
import androidx.compose.animation.fadeIn
import androidx.compose.animation.fadeOut
import androidx.compose.animation.shrinkVertically

import androidx.compose.foundation.BorderStroke
import androidx.compose.foundation.Canvas
import androidx.compose.foundation.background
import androidx.compose.foundation.border
import androidx.compose.foundation.clickable
import androidx.compose.foundation.layout.*
import androidx.compose.foundation.lazy.LazyColumn
import androidx.compose.foundation.lazy.grid.GridCells
import androidx.compose.foundation.lazy.grid.LazyVerticalGrid
import androidx.compose.foundation.lazy.grid.items
import androidx.compose.foundation.lazy.items
import androidx.compose.foundation.rememberScrollState
import androidx.compose.foundation.shape.CircleShape
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.foundation.text.BasicTextField
import androidx.compose.foundation.text.KeyboardActions
import androidx.compose.foundation.text.KeyboardOptions
import androidx.compose.foundation.verticalScroll
import androidx.compose.material3.*
import androidx.compose.runtime.*
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.alpha
import androidx.compose.ui.draw.clip
import androidx.compose.ui.focus.FocusRequester
import androidx.compose.ui.focus.focusRequester
import androidx.compose.ui.focus.onFocusChanged
import androidx.compose.ui.geometry.Offset
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.graphics.PathEffect
import androidx.compose.ui.graphics.SolidColor
import androidx.compose.ui.graphics.graphicsLayer
import androidx.compose.ui.graphics.luminance
import androidx.compose.ui.text.SpanStyle
import androidx.compose.ui.text.TextRange
import androidx.compose.ui.text.buildAnnotatedString
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.input.ImeAction
import androidx.compose.ui.text.input.TextFieldValue
import androidx.compose.ui.text.style.TextAlign
import androidx.compose.ui.text.style.TextOverflow
import androidx.compose.ui.text.withStyle
import androidx.compose.ui.unit.Dp
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import androidx.lifecycle.viewmodel.compose.viewModel
import com.zvpn.domain.ads.PointsManager
import com.zvpn.domain.billing.BillingConfig
import com.zvpn.domain.billing.UserTier
import com.zvpn.shared.resources.*
import com.zvpn.ui.platform.BackHandler
import com.zvpn.ui.platform.LocalPlatform
import kotlin.math.absoluteValue
import org.jetbrains.compose.resources.painterResource

data class BrowserPrivacy(
    val routedThroughVpn: Boolean = false,
    val torCircuitActive: Boolean = false,
    val dnsProtected: Boolean = false,
    val trackersBlocked: Int? = null,
)

// ───────── Design tokens ─────────
// One accent (theme primary). Green means "connected" and nothing else.
// Each site gets its own quiet hue through SiteAvatar; everything else stays neutral.

private val StatusOk = Color(0xFF2E9E6B)
private val ColorAnim = tween<Color>(durationMillis = 250, easing = FastOutSlowInEasing)
private val SheetShape = RoundedCornerShape(topStart = 28.dp, topEnd = 28.dp)
private val GroupShape = RoundedCornerShape(20.dp)

private enum class RouteState { Off, Connecting, On }

// ───────── Screen ─────────

@Composable
fun BrowserScreen(
    contentPadding: PaddingValues,
    privacy: BrowserPrivacy = BrowserPrivacy(),
    controller: BrowserController = viewModel { BrowserController() },
    userTier: UserTier = UserTier.Free,
    onUpgrade: () -> Unit = {},
    onWatchAd: () -> Unit = {},
    onOpenServers: () -> Unit = {},
) {
    val platform = LocalPlatform.current
    val unlockedFeatures by PointsManager.unlockedFeatures.collectAsState()
    val totalPts by PointsManager.totalPoints.collectAsState()
    val isBrowserUnlocked = userTier != UserTier.Free || unlockedFeatures.contains("browser")

    var showTabs by remember { mutableStateOf(false) }
    var showMenu by remember { mutableStateOf(false) }
    var showShieldSheet by remember { mutableStateOf(false) }
    var library by remember { mutableStateOf<Int?>(null) } // 0 = bookmarks, 1 = history

    val tab = controller.active
    val currentRoutingMode by BrowserDataManager.routingMode.collectAsState()
    val isTorConnected = controller.torState == BrowserTorState.Connected
    val isTorMode = currentRoutingMode == BrowserRoutingMode.TorOnion

    val live = privacy.copy(
        trackersBlocked = controller.totalBlocked,
        torCircuitActive = isTorMode && isTorConnected,
        routedThroughVpn = !isTorMode || isTorConnected,
        dnsProtected = true,
    )

    BackHandler(enabled = tab.url.isNotBlank() || controller.tabs.size > 1) {
        if (tab.url.isNotBlank()) {
            controller.back()
        } else if (controller.tabs.size > 1) {
            controller.close(tab.id)
        }
    }

    val webAlpha by animateFloatAsState(
        targetValue = if (tab.url.isBlank()) 0f else 1f,
        animationSpec = tween(200),
        label = "web-alpha",
    )

    Box(
        Modifier
            .fillMaxSize()
            .background(MaterialTheme.colorScheme.background),
    ) {
        if (!isBrowserUnlocked) {
            BrowserLockOverlay(
                totalPts = totalPts,
                cost = BillingConfig.FEATURE_BROWSER_UNLOCK,
                onUnlockWithPoints = {
                    PointsManager.unlockFeature("browser", BillingConfig.FEATURE_BROWSER_UNLOCK)
                },
                onUpgrade = onUpgrade,
                onWatchAd = onWatchAd,
            )
        } else {
            Column(
                Modifier
                    .fillMaxSize()
                    .padding(contentPadding),
            ) {
                AnimatedVisibility(
                    visible = tab.url.isNotBlank(),
                    enter = expandVertically(tween(220)) + fadeIn(tween(220)),
                    exit = shrinkVertically(tween(160)) + fadeOut(tween(120)),
                ) {
                    AddressBar(
                        url = tab.url,
                        isLoading = tab.loading,
                        progress = if (tab.loading) tab.progress else null,
                        isBookmarked = controller.isBookmarked,
                        onGo = controller::open,
                        onReloadOrStop = controller::reloadOrStop,
                        onToggleBookmark = controller::toggleBookmark,
                        onOpenShield = { showShieldSheet = true },
                    )
                }

                Box(
                    Modifier
                        .weight(1f)
                        .fillMaxWidth(),
                ) {
                    key(tab.id) {
                        PlatformWebView(tab, controller, Modifier.fillMaxSize().alpha(webAlpha))
                    }

                    if (tab.url.isBlank()) {
                        NewTabPage(
                            controller = controller,
                            privacy = live,
                            onOpen = controller::open,
                            onOpenShield = { showShieldSheet = true },
                            onOpenTabs = { showTabs = true },
                            onOpenMenu = { showMenu = true },
                            onOpenServers = onOpenServers,
                        )
                    }
                }

                AnimatedVisibility(
                    visible = tab.url.isNotBlank(),
                    enter = expandVertically(tween(220)) + fadeIn(tween(220)),
                    exit = shrinkVertically(tween(160)) + fadeOut(tween(120)),
                ) {
                    BottomToolbar(
                        canGoBack = tab.canGoBack || tab.url.isNotBlank(),
                        canGoForward = tab.canGoForward,
                        tabCount = controller.tabs.size,
                        onBack = controller::back,
                        onForward = controller::forward,
                        onHome = controller::home,
                        onTabs = { showTabs = true },
                        onMenu = { showMenu = true },
                    )
                }
            }
        }
    }

    if (showTabs) {
        TabSwitcher(
            tabs = controller.tabs,
            activeId = controller.activeId,
            onSelect = { controller.select(it); showTabs = false },
            onClose = controller::close,
            onNew = { controller.newTab(); showTabs = false },
            onDismiss = { showTabs = false },
        )
    }

    if (showShieldSheet) {
        ShieldSecuritySheet(
            controller = controller,
            onDismiss = { showShieldSheet = false },
        )
    }

    if (showMenu) {
        BrowserMenuSheet(
            controller = controller,
            hasPage = tab.url.isNotBlank(),
            isLoading = tab.loading,
            onShare = { platform.shareText(tab.url) },
            onOpenShield = { showShieldSheet = true },
            onOpenLibrary = { library = it },
            onClearAll = {
                controller.clearAll()
                platform.toast("Browsing data cleared")
            },
            onDismiss = { showMenu = false },
        )
    }

    library?.let { initialKind ->
        LibrarySheet(
            initialKind = initialKind,
            controller = controller,
            onOpen = { controller.open(it); library = null },
            onDismiss = { library = null },
        )
    }
}

// ───────── Shared building blocks ─────────

/** Circle with the site's initial, tinted by a stable hue derived from the name. */
@Composable
private fun SiteAvatar(name: String, size: Dp, modifier: Modifier = Modifier) {
    val dark = MaterialTheme.colorScheme.background.luminance() < 0.5f
    val hue = (name.lowercase().hashCode().absoluteValue % 360).toFloat()
    val fg = if (dark) Color.hsv(hue, 0.45f, 0.95f) else Color.hsv(hue, 0.75f, 0.40f)
    Box(
        modifier
            .size(size)
            .clip(CircleShape)
            .background(fg.copy(alpha = 0.16f)),
        contentAlignment = Alignment.Center,
    ) {
        Text(
            text = name.trim().take(1).uppercase().ifEmpty { "•" },
            fontSize = (size.value * 0.42f).sp,
            fontWeight = FontWeight.SemiBold,
            color = fg,
        )
    }
}

@Composable
private fun GroupCard(content: @Composable ColumnScope.() -> Unit) {
    Column(
        Modifier
            .fillMaxWidth()
            .clip(GroupShape)
            .background(MaterialTheme.colorScheme.surfaceContainer)
            .padding(horizontal = 16.dp, vertical = 4.dp),
        content = content,
    )
}

@Composable
private fun GroupDivider() {
    HorizontalDivider(color = MaterialTheme.colorScheme.outlineVariant.copy(alpha = 0.4f))
}

/**
 * The one memorable element: your device → Tor/VPN → the website.
 * Lit when the route is active, dashed when it is not, a dot travels while connecting.
 */
@Composable
private fun RouteDiagram(via: String, state: RouteState, modifier: Modifier = Modifier) {
    val cs = MaterialTheme.colorScheme
    val active = cs.primary
    val idle = cs.outlineVariant

    val sweep: State<Float> = if (state == RouteState.Connecting) {
        rememberInfiniteTransition(label = "route").animateFloat(
            initialValue = 0f,
            targetValue = 1f,
            animationSpec = infiniteRepeatable(tween(1400, easing = LinearEasing), RepeatMode.Restart),
            label = "route-sweep",
        )
    } else {
        remember { mutableStateOf(0f) }
    }

    Column(modifier) {
        Canvas(
            Modifier
                .fillMaxWidth()
                .height(28.dp),
        ) {
            val w = size.width
            val cy = size.height / 2f
            val xs = listOf(w / 6f, w / 2f, w * 5f / 6f)
            val r = 5.dp.toPx()
            val gap = r + 5.dp.toPx()
            val stroke = 2.dp.toPx()

            for (i in 0..1) {
                val lit = when (state) {
                    RouteState.On -> true
                    RouteState.Connecting -> i == 0
                    RouteState.Off -> false
                }
                drawLine(
                    color = if (lit) active else idle,
                    start = Offset(xs[i] + gap, cy),
                    end = Offset(xs[i + 1] - gap, cy),
                    strokeWidth = stroke,
                    pathEffect = if (lit) null else PathEffect.dashPathEffect(floatArrayOf(10f, 10f)),
                )
            }
            for (i in 0..2) {
                val lit = state == RouteState.On || (state == RouteState.Connecting && i == 0)
                if (lit) drawCircle(active.copy(alpha = 0.2f), radius = r * 2f, center = Offset(xs[i], cy))
                drawCircle(if (lit) active else idle, radius = r, center = Offset(xs[i], cy))
            }
            if (state == RouteState.Connecting) {
                val x = xs[0] + (xs[2] - xs[0]) * sweep.value
                drawCircle(active, radius = 3.dp.toPx(), center = Offset(x, cy))
            }
        }
        Row(Modifier.fillMaxWidth()) {
            listOf("You", via, "Website").forEach {
                Text(
                    text = it,
                    modifier = Modifier.weight(1f),
                    textAlign = TextAlign.Center,
                    style = MaterialTheme.typography.labelMedium,
                    color = cs.onSurfaceVariant,
                )
            }
        }
    }
}

// ───────── New tab page ─────────

@Composable
private fun NewTabPage(
    controller: BrowserController,
    privacy: BrowserPrivacy,
    onOpen: (String) -> Unit,
    onOpenShield: () -> Unit,
    onOpenTabs: () -> Unit,
    onOpenMenu: () -> Unit,
    onOpenServers: () -> Unit = {},
) {
    val cs = MaterialTheme.colorScheme
    val isTorMode = controller.routingMode == BrowserRoutingMode.TorOnion
    val isTorConnected = controller.torState == BrowserTorState.Connected
    val isTorConnecting = controller.torState == BrowserTorState.Connecting
    val searchEngine by BrowserDataManager.selectedSearchEngine.collectAsState()

    val vpnStatus by com.zvpn.core.VpnManager.status.collectAsState()
    val vpnConnected = vpnStatus.state == com.zvpn.domain.model.ConnectionState.Connected
    val vpnConnecting = vpnStatus.state == com.zvpn.domain.model.ConnectionState.Connecting || vpnStatus.state == com.zvpn.domain.model.ConnectionState.Disconnecting

    var showVpnDisconnectConfirmDialog by remember { mutableStateOf(false) }

    val routeState = when {
        isTorMode -> when {
            isTorConnected -> RouteState.On
            isTorConnecting -> RouteState.Connecting
            else -> RouteState.Off
        }
        else -> when {
            vpnConnected -> RouteState.On
            vpnConnecting -> RouteState.Connecting
            else -> RouteState.Off
        }
    }
    val statusText = when {
        isTorMode -> when {
            isTorConnected -> "Connected through Tor"
            isTorConnecting -> "Connecting to Tor… ${controller.torProgress}%"
            else -> "Tor is off"
        }
        else -> when {
            vpnConnected -> "Browsing through VPN"
            vpnConnecting -> "Connecting to VPN…"
            else -> "VPN is off"
        }
    }

    // A single entrance for the whole page.
    val enter = remember { Animatable(0f) }
    LaunchedEffect(Unit) { enter.animateTo(1f, tween(450, easing = FastOutSlowInEasing)) }

    Column(
        Modifier
            .fillMaxSize()
            .graphicsLayer {
                alpha = enter.value
                translationY = (1f - enter.value) * 14.dp.toPx()
            },
    ) {
        // Top row: tabs + menu stay reachable on the home page.
        Row(
            Modifier
                .fillMaxWidth()
                .padding(horizontal = 12.dp, vertical = 4.dp),
            horizontalArrangement = Arrangement.End,
            verticalAlignment = Alignment.CenterVertically,
        ) {
            IconButton(onClick = onOpenTabs) {
                Box(
                    Modifier
                        .size(24.dp)
                        .border(1.5.dp, cs.onSurface, RoundedCornerShape(7.dp)),
                    contentAlignment = Alignment.Center,
                ) {
                    Text(
                        text = "${controller.tabs.size}",
                        style = MaterialTheme.typography.labelSmall,
                        fontWeight = FontWeight.Bold,
                        color = cs.onSurface,
                    )
                }
            }
            IconButton(onClick = onOpenMenu) {
                Icon(
                    painter = painterResource(Res.drawable.ic_more_vert),
                    contentDescription = "Menu",
                    tint = cs.onSurface,
                    modifier = Modifier.size(22.dp),
                )
            }
        }

        Column(
            Modifier
                .fillMaxSize()
                .verticalScroll(rememberScrollState())
                .padding(horizontal = 24.dp)
                .padding(bottom = 28.dp),
            horizontalAlignment = Alignment.CenterHorizontally,
        ) {
            Spacer(Modifier.height(8.dp))

            // ── Route: the hero ──
            Column(
                Modifier
                    .widthIn(max = 320.dp)
                    .fillMaxWidth()
                    .clip(RoundedCornerShape(16.dp))
                    .clickable(onClick = onOpenShield)
                    .padding(8.dp),
                horizontalAlignment = Alignment.CenterHorizontally,
            ) {
                RouteDiagram(
                    via = if (isTorMode) "Tor" else "VPN",
                    state = routeState,
                    modifier = Modifier.fillMaxWidth(),
                )
                Spacer(Modifier.height(10.dp))
                Row(verticalAlignment = Alignment.CenterVertically) {
                    Text(
                        text = statusText,
                        style = MaterialTheme.typography.titleMedium,
                        fontWeight = FontWeight.SemiBold,
                        color = cs.onSurface,
                    )
                    if (isTorMode && !isTorConnecting) {
                        Spacer(Modifier.width(10.dp))
                        Text(
                            text = if (isTorConnected) "Disconnect" else "Connect",
                            style = MaterialTheme.typography.labelLarge,
                            fontWeight = FontWeight.SemiBold,
                            color = cs.primary,
                            modifier = Modifier
                                .clip(CircleShape)
                                .clickable { controller.toggleTor() }
                                .padding(horizontal = 8.dp, vertical = 4.dp),
                        )
                    }
                }
            }

            Spacer(Modifier.height(28.dp))

            SearchField(
                searchEngine = searchEngine,
                engines = BrowserDataManager.SEARCH_ENGINES.toList(),
                onSelectEngine = { controller.setSearchEngine(it) },
                onGo = onOpen,
            )

            Spacer(Modifier.height(16.dp))

            // ── Dual Routing & Direct Disconnect / Connect Control Card ──
            val platform = LocalPlatform.current
            val vpnStatus by com.zvpn.core.VpnManager.status.collectAsState()
            val vpnConnected = vpnStatus.state == com.zvpn.domain.model.ConnectionState.Connected

            Surface(
                shape = RoundedCornerShape(22.dp),
                color = cs.surfaceContainerHigh,
                border = BorderStroke(1.dp, cs.outlineVariant.copy(alpha = 0.35f)),
                modifier = Modifier.fillMaxWidth(),
            ) {
                Column(
                    modifier = Modifier.padding(14.dp),
                    verticalArrangement = Arrangement.spacedBy(12.dp)
                ) {
                    // Mode Switcher Pills
                    Row(
                        modifier = Modifier.fillMaxWidth(),
                        horizontalArrangement = Arrangement.spacedBy(8.dp)
                    ) {
                        Surface(
                            onClick = { controller.setRoutingMode(BrowserRoutingMode.TorOnion) },
                            shape = RoundedCornerShape(16.dp),
                            color = if (isTorMode) cs.primaryContainer else cs.surfaceContainer,
                            border = BorderStroke(1.dp, if (isTorMode) cs.primary else cs.outlineVariant.copy(alpha = 0.2f)),
                            modifier = Modifier.weight(1f).height(40.dp),
                        ) {
                            Row(
                                modifier = Modifier.fillMaxSize().padding(horizontal = 10.dp),
                                verticalAlignment = Alignment.CenterVertically,
                                horizontalArrangement = Arrangement.Center
                            ) {
                                Box(
                                    modifier = Modifier
                                        .size(7.dp)
                                        .clip(CircleShape)
                                        .background(if (isTorConnected) Color(0xFF10B981) else if (isTorConnecting) Color(0xFFF59E0B) else cs.outline)
                                )
                                Spacer(Modifier.width(8.dp))
                                Text(
                                    text = "Tor Network",
                                    style = MaterialTheme.typography.labelMedium,
                                    fontWeight = FontWeight.Bold,
                                    color = if (isTorMode) cs.onPrimaryContainer else cs.onSurface
                                )
                            }
                        }

                        Surface(
                            onClick = { controller.setRoutingMode(BrowserRoutingMode.VpnDirect) },
                            shape = RoundedCornerShape(16.dp),
                            color = if (!isTorMode) cs.primaryContainer else cs.surfaceContainer,
                            border = BorderStroke(1.dp, if (!isTorMode) cs.primary else cs.outlineVariant.copy(alpha = 0.2f)),
                            modifier = Modifier.weight(1f).height(40.dp),
                        ) {
                            Row(
                                modifier = Modifier.fillMaxSize().padding(horizontal = 10.dp),
                                verticalAlignment = Alignment.CenterVertically,
                                horizontalArrangement = Arrangement.Center
                            ) {
                                Box(
                                    modifier = Modifier
                                        .size(7.dp)
                                        .clip(CircleShape)
                                        .background(if (vpnConnected) Color(0xFF10B981) else cs.outline)
                                )
                                Spacer(Modifier.width(8.dp))
                                Text(
                                    text = "VPN Direct",
                                    style = MaterialTheme.typography.labelMedium,
                                    fontWeight = FontWeight.Bold,
                                    color = if (!isTorMode) cs.onPrimaryContainer else cs.onSurface
                                )
                            }
                        }
                    }

                    // Direct Connect / Disconnect Action Button
                    Row(
                        modifier = Modifier
                            .fillMaxWidth()
                            .clip(RoundedCornerShape(16.dp))
                            .background(cs.surfaceContainer)
                            .padding(horizontal = 14.dp, vertical = 10.dp),
                        verticalAlignment = Alignment.CenterVertically,
                        horizontalArrangement = Arrangement.SpaceBetween
                    ) {
                        Column(modifier = Modifier.weight(1f)) {
                            Text(
                                text = if (isTorMode) {
                                    when {
                                        isTorConnected -> "Tor Circuit Active"
                                        isTorConnecting -> "Establishing Tor (${controller.torProgress}%)"
                                        else -> "Tor Disconnected"
                                    }
                                } else {
                                    if (vpnConnected) "VPN Direct Connected" else "VPN Direct Standby"
                                },
                                style = MaterialTheme.typography.titleSmall,
                                fontWeight = FontWeight.Bold,
                                color = cs.onSurface,
                            )
                            Text(
                                text = if (isTorMode) "Multi-hop onion circuit" else "Direct VPN server routing",
                                style = MaterialTheme.typography.labelSmall,
                                color = cs.onSurfaceVariant,
                            )
                        }

                        if (isTorMode) {
                            Button(
                                onClick = { controller.toggleTor() },
                                shape = RoundedCornerShape(12.dp),
                                colors = ButtonDefaults.buttonColors(
                                    containerColor = if (isTorConnected || isTorConnecting) cs.errorContainer else cs.primaryContainer,
                                    contentColor = if (isTorConnected || isTorConnecting) cs.onErrorContainer else cs.onPrimaryContainer,
                                ),
                                contentPadding = PaddingValues(horizontal = 12.dp, vertical = 4.dp),
                                modifier = Modifier.height(34.dp)
                            ) {
                                Text(
                                    text = if (isTorConnected || isTorConnecting) "Disconnect Tor" else "Connect Tor",
                                    style = MaterialTheme.typography.labelMedium,
                                    fontWeight = FontWeight.Bold,
                                )
                            }
                        } else {
                            Button(
                                onClick = {
                                    if (vpnConnected) {
                                        showVpnDisconnectConfirmDialog = true
                                    } else {
                                        onOpenServers()
                                    }
                                },
                                shape = RoundedCornerShape(12.dp),
                                colors = ButtonDefaults.buttonColors(
                                    containerColor = if (vpnConnected) cs.errorContainer else cs.primaryContainer,
                                    contentColor = if (vpnConnected) cs.onErrorContainer else cs.onPrimaryContainer,
                                ),
                                contentPadding = PaddingValues(horizontal = 12.dp, vertical = 4.dp),
                                modifier = Modifier.height(34.dp)
                            ) {
                                Text(
                                    text = if (vpnConnected) "Disconnect VPN" else "Connect VPN",
                                    style = MaterialTheme.typography.labelMedium,
                                    fontWeight = FontWeight.Bold,
                                )
                            }
                        }
                    }
                }
            }

            if (showVpnDisconnectConfirmDialog) {
                AlertDialog(
                    onDismissRequest = { showVpnDisconnectConfirmDialog = false },
                    title = { Text("Disconnect VPN?") },
                    text = { Text("Disconnecting VPN will stop encrypted traffic routing.") },
                    confirmButton = {
                        TextButton(
                            onClick = {
                                showVpnDisconnectConfirmDialog = false
                                com.zvpn.core.VpnManager.onStopping()
                                com.zvpn.core.VpnManager.onDisconnected()
                                platform.toast("VPN disconnected")
                            }
                        ) {
                            Text("Disconnect", color = cs.error)
                        }
                    },
                    dismissButton = {
                        TextButton(onClick = { showVpnDisconnectConfirmDialog = false }) {
                            Text("Cancel")
                        }
                    }
                )
            }

            Spacer(Modifier.height(28.dp))

            Column(
                Modifier.fillMaxWidth(),
                verticalArrangement = Arrangement.spacedBy(12.dp),
            ) {
                BrowserDataManager.CURATED_QUICK_TILES.chunked(4).forEach { rowTiles ->
                    Row(Modifier.fillMaxWidth(), horizontalArrangement = Arrangement.spacedBy(4.dp)) {
                        rowTiles.forEach { tile ->
                            SiteTile(
                                tile = tile,
                                onClick = { onOpen(tile.url) },
                                modifier = Modifier.weight(1f),
                            )
                        }
                        repeat(4 - rowTiles.size) { Spacer(Modifier.weight(1f)) }
                    }
                }
            }

            val trackers = privacy.trackersBlocked ?: 0
            if (trackers > 0) {
                Spacer(Modifier.height(20.dp))
                Text(
                    text = "$trackers trackers blocked",
                    style = MaterialTheme.typography.bodySmall,
                    color = cs.onSurfaceVariant,
                    modifier = Modifier
                        .clip(CircleShape)
                        .clickable(onClick = onOpenShield)
                        .padding(horizontal = 12.dp, vertical = 6.dp),
                )
            }
        }
    }
}

@Composable
private fun SiteTile(
    tile: QuickAccessTile,
    onClick: () -> Unit,
    modifier: Modifier = Modifier,
) {
    Column(
        modifier = modifier
            .clip(RoundedCornerShape(14.dp))
            .clickable(onClick = onClick)
            .padding(vertical = 8.dp),
        horizontalAlignment = Alignment.CenterHorizontally,
        verticalArrangement = Arrangement.spacedBy(8.dp),
    ) {
        SiteAvatar(name = tile.title, size = 52.dp)
        Text(
            text = tile.title,
            style = MaterialTheme.typography.labelMedium,
            color = MaterialTheme.colorScheme.onSurface,
            maxLines = 1,
            overflow = TextOverflow.Ellipsis,
        )
    }
}

@Composable
private fun SearchField(
    searchEngine: SearchEngine,
    engines: List<SearchEngine>,
    onSelectEngine: (SearchEngine) -> Unit,
    onGo: (String) -> Unit,
) {
    var text by remember { mutableStateOf("") }
    var menuOpen by remember { mutableStateOf(false) }
    val cs = MaterialTheme.colorScheme
    val canGo = text.isNotBlank()
    val buttonColor by animateColorAsState(if (canGo) cs.primary else cs.surfaceContainerHighest, ColorAnim, label = "search-button")
    val iconColor by animateColorAsState(if (canGo) cs.onPrimary else cs.onSurfaceVariant, ColorAnim, label = "search-icon")

    Surface(
        shape = RoundedCornerShape(30.dp),
        color = cs.surfaceContainerHigh,
        tonalElevation = 2.dp,
        shadowElevation = 3.dp,
        modifier = Modifier
            .fillMaxWidth()
            .height(60.dp),
    ) {
        Row(
            Modifier
                .fillMaxSize()
                .padding(start = 10.dp, end = 8.dp),
            verticalAlignment = Alignment.CenterVertically,
        ) {
            Box {
                SiteAvatar(
                    name = searchEngine.name,
                    size = 40.dp,
                    modifier = Modifier.clickable { menuOpen = true },
                )
                DropdownMenu(expanded = menuOpen, onDismissRequest = { menuOpen = false }) {
                    engines.forEach { se ->
                        DropdownMenuItem(
                            text = { Text(se.name) },
                            onClick = { onSelectEngine(se); menuOpen = false },
                            leadingIcon = { SiteAvatar(name = se.name, size = 28.dp) },
                        )
                    }
                }
            }
            Spacer(Modifier.width(12.dp))
            Box(Modifier.weight(1f), contentAlignment = Alignment.CenterStart) {
                if (text.isEmpty()) {
                    Text(
                        text = "Search or enter address",
                        style = MaterialTheme.typography.bodyLarge,
                        color = cs.onSurfaceVariant,
                        maxLines = 1,
                        overflow = TextOverflow.Ellipsis,
                    )
                }
                BasicTextField(
                    value = text,
                    onValueChange = { text = it },
                    singleLine = true,
                    textStyle = MaterialTheme.typography.bodyLarge.copy(color = cs.onSurface),
                    cursorBrush = SolidColor(cs.primary),
                    keyboardOptions = KeyboardOptions(imeAction = ImeAction.Go),
                    keyboardActions = KeyboardActions(onGo = { if (canGo) onGo(text) }),
                    modifier = Modifier.fillMaxWidth(),
                )
            }
            Surface(
                onClick = { if (canGo) onGo(text) },
                shape = CircleShape,
                color = buttonColor,
                modifier = Modifier.size(44.dp),
            ) {
                Box(contentAlignment = Alignment.Center) {
                    Icon(
                        painter = painterResource(Res.drawable.ic_chevron_right),
                        contentDescription = "Go",
                        tint = iconColor,
                        modifier = Modifier.size(22.dp),
                    )
                }
            }
        }
    }
}

// ───────── Address bar ─────────

@Composable
private fun AddressBar(
    url: String,
    isLoading: Boolean,
    progress: Float?,
    isBookmarked: Boolean,
    onGo: (String) -> Unit,
    onReloadOrStop: () -> Unit,
    onToggleBookmark: () -> Unit,
    onOpenShield: () -> Unit,
) {
    val cs = MaterialTheme.colorScheme
    var field by remember(url) { mutableStateOf(TextFieldValue(url)) }
    var editing by remember(url) { mutableStateOf(false) }
    val focusRequester = remember { FocusRequester() }
    val isSecure = url.startsWith("https://") || url.contains(".onion")

    LaunchedEffect(editing) {
        if (editing) {
            field = field.copy(selection = TextRange(0, field.text.length))
            focusRequester.requestFocus()
        }
    }

    Column(
        Modifier
            .fillMaxWidth()
            .padding(horizontal = 12.dp, vertical = 6.dp),
    ) {
        Surface(
            shape = RoundedCornerShape(24.dp),
            color = cs.surfaceContainerHigh,
            modifier = Modifier
                .fillMaxWidth()
                .height(48.dp),
        ) {
            Row(
                Modifier
                    .fillMaxSize()
                    .padding(horizontal = 6.dp),
                verticalAlignment = Alignment.CenterVertically,
            ) {
                IconButton(onClick = onOpenShield, modifier = Modifier.size(36.dp)) {
                    Icon(
                        painter = painterResource(Res.drawable.ic_encrypted),
                        contentDescription = if (isSecure) "Secure connection" else "Connection not secure",
                        tint = if (isSecure) cs.onSurfaceVariant else cs.error,
                        modifier = Modifier.size(18.dp),
                    )
                }

                Box(Modifier.weight(1f), contentAlignment = Alignment.CenterStart) {
                    if (editing) {
                        var hadFocus by remember { mutableStateOf(false) }
                        BasicTextField(
                            value = field,
                            onValueChange = { field = it },
                            singleLine = true,
                            textStyle = MaterialTheme.typography.bodyMedium.copy(color = cs.onSurface),
                            cursorBrush = SolidColor(cs.primary),
                            keyboardOptions = KeyboardOptions(imeAction = ImeAction.Go),
                            keyboardActions = KeyboardActions(onGo = { editing = false; onGo(field.text) }),
                            modifier = Modifier
                                .fillMaxWidth()
                                .focusRequester(focusRequester)
                                .onFocusChanged {
                                    if (it.isFocused) hadFocus = true
                                    else if (hadFocus) editing = false
                                },
                        )
                    } else {
                        val shown = remember(url, cs.onSurface, cs.onSurfaceVariant) {
                            buildAnnotatedString {
                                val clean = url.removePrefix("https://").removePrefix("http://")
                                val rawHost = clean.substringBefore('/')
                                val rest = clean.removePrefix(rawHost)
                                withStyle(SpanStyle(color = cs.onSurface, fontWeight = FontWeight.Medium)) {
                                    append(rawHost.removePrefix("www."))
                                }
                                withStyle(SpanStyle(color = cs.onSurfaceVariant)) { append(rest) }
                            }
                        }
                        Text(
                            text = shown,
                            style = MaterialTheme.typography.bodyMedium,
                            maxLines = 1,
                            overflow = TextOverflow.Ellipsis,
                            modifier = Modifier
                                .fillMaxWidth()
                                .clickable { editing = true },
                        )
                    }
                }

                IconButton(onClick = onToggleBookmark, modifier = Modifier.size(36.dp)) {
                    Icon(
                        painter = painterResource(Res.drawable.ic_star),
                        contentDescription = if (isBookmarked) "Remove bookmark" else "Add bookmark",
                        tint = if (isBookmarked) cs.primary else cs.onSurfaceVariant,
                        modifier = Modifier.size(20.dp),
                    )
                }

                IconButton(onClick = onReloadOrStop, modifier = Modifier.size(36.dp)) {
                    Icon(
                        painter = painterResource(if (isLoading) Res.drawable.ic_close else Res.drawable.ic_sync),
                        contentDescription = if (isLoading) "Stop" else "Reload",
                        tint = cs.onSurfaceVariant,
                        modifier = Modifier.size(20.dp),
                    )
                }
            }
        }

        AnimatedVisibility(
            visible = progress != null,
            enter = fadeIn(tween(120)) + expandVertically(tween(120)),
            exit = fadeOut(tween(250)) + shrinkVertically(tween(250)),
        ) {
            val animated by animateFloatAsState(progress ?: 1f, tween(250), label = "load-progress")
            Column {
                Spacer(Modifier.height(4.dp))
                LinearProgressIndicator(
                    progress = { animated },
                    color = cs.primary,
                    trackColor = cs.outlineVariant.copy(alpha = 0.25f),
                    modifier = Modifier
                        .fillMaxWidth()
                        .height(2.dp)
                        .clip(CircleShape),
                )
            }
        }
    }
}

// ───────── Bottom toolbar (floating) ─────────

@Composable
private fun BottomToolbar(
    canGoBack: Boolean,
    canGoForward: Boolean,
    tabCount: Int,
    onBack: () -> Unit,
    onForward: () -> Unit,
    onHome: () -> Unit,
    onTabs: () -> Unit,
    onMenu: () -> Unit,
) {
    val cs = MaterialTheme.colorScheme
    Surface(
        shape = RoundedCornerShape(28.dp),
        color = cs.surfaceContainerHigh,
        tonalElevation = 3.dp,
        shadowElevation = 6.dp,
        modifier = Modifier
            .fillMaxWidth()
            .padding(horizontal = 20.dp, vertical = 8.dp),
    ) {
        Row(
            Modifier
                .fillMaxWidth()
                .padding(horizontal = 4.dp),
            horizontalArrangement = Arrangement.SpaceEvenly,
            verticalAlignment = Alignment.CenterVertically,
        ) {
            IconButton(onClick = onBack, enabled = canGoBack) {
                Icon(
                    painter = painterResource(Res.drawable.ic_arrow_back),
                    contentDescription = "Back",
                    tint = if (canGoBack) cs.onSurface else cs.onSurface.copy(alpha = 0.38f),
                    modifier = Modifier.size(22.dp),
                )
            }
            IconButton(onClick = onForward, enabled = canGoForward) {
                Icon(
                    painter = painterResource(Res.drawable.ic_chevron_right),
                    contentDescription = "Forward",
                    tint = if (canGoForward) cs.onSurface else cs.onSurface.copy(alpha = 0.38f),
                    modifier = Modifier.size(22.dp),
                )
            }
            IconButton(onClick = onHome) {
                Icon(
                    painter = painterResource(Res.drawable.logo_white),
                    contentDescription = "Home",
                    tint = cs.primary,
                    modifier = Modifier.size(22.dp),
                )
            }
            IconButton(onClick = onTabs) {
                Box(
                    Modifier
                        .size(24.dp)
                        .border(1.5.dp, cs.onSurface, RoundedCornerShape(7.dp)),
                    contentAlignment = Alignment.Center,
                ) {
                    Text(
                        text = "$tabCount",
                        style = MaterialTheme.typography.labelSmall,
                        fontWeight = FontWeight.Bold,
                        color = cs.onSurface,
                    )
                }
            }
            IconButton(onClick = onMenu) {
                Icon(
                    painter = painterResource(Res.drawable.ic_more_vert),
                    contentDescription = "Menu",
                    tint = cs.onSurface,
                    modifier = Modifier.size(22.dp),
                )
            }
        }
    }
}

// ───────── Menu sheet ─────────

@Composable
private fun BrowserMenuSheet(
    controller: BrowserController,
    hasPage: Boolean,
    isLoading: Boolean,
    onShare: () -> Unit,
    onOpenShield: () -> Unit,
    onOpenLibrary: (Int) -> Unit,
    onClearAll: () -> Unit,
    onDismiss: () -> Unit,
) {
    ModalBottomSheet(
        onDismissRequest = onDismiss,
        shape = SheetShape,
        containerColor = MaterialTheme.colorScheme.surface,
    ) {
        Column(
            Modifier
                .fillMaxWidth()
                .verticalScroll(rememberScrollState())
                .padding(horizontal = 16.dp)
                .padding(bottom = 20.dp)
                .navigationBarsPadding(),
            verticalArrangement = Arrangement.spacedBy(12.dp),
        ) {
            if (hasPage) {
                Row(
                    Modifier.fillMaxWidth(),
                    horizontalArrangement = Arrangement.spacedBy(10.dp),
                ) {
                    QuickAction(
                        icon = Res.drawable.ic_sync,
                        label = if (isLoading) "Stop" else "Reload",
                        modifier = Modifier.weight(1f),
                    ) { controller.reloadOrStop(); onDismiss() }
                    QuickAction(
                        icon = Res.drawable.ic_star,
                        label = if (controller.isBookmarked) "Saved" else "Bookmark",
                        active = controller.isBookmarked,
                        modifier = Modifier.weight(1f),
                    ) { controller.toggleBookmark(); onDismiss() }
                    QuickAction(
                        icon = Res.drawable.ic_ios_share,
                        label = "Share",
                        modifier = Modifier.weight(1f),
                    ) { onShare(); onDismiss() }
                }
            }

            GroupCard {
                MenuSwitchRow("Desktop site", controller.desktopMode) { controller.toggleDesktopMode() }
                GroupDivider()
                MenuSwitchRow("JavaScript", controller.javaScriptEnabled) { controller.toggleJavaScript() }
                GroupDivider()
                Row(
                    Modifier
                        .fillMaxWidth()
                        .padding(vertical = 10.dp),
                    verticalAlignment = Alignment.CenterVertically,
                    horizontalArrangement = Arrangement.SpaceBetween,
                ) {
                    Text("Text size", style = MaterialTheme.typography.bodyLarge)
                    Row(horizontalArrangement = Arrangement.spacedBy(6.dp)) {
                        listOf(80, 100, 125, 150).forEach { zoom ->
                            FilterChip(
                                selected = controller.textZoom == zoom,
                                onClick = { controller.setTextZoomLevel(zoom) },
                                label = { Text("$zoom%", style = MaterialTheme.typography.labelMedium) },
                            )
                        }
                    }
                }
            }

            GroupCard {
                MenuRow("Privacy and security") { onDismiss(); onOpenShield() }
                GroupDivider()
                MenuRow("Bookmarks", trailing = "${controller.bookmarks.size}") { onDismiss(); onOpenLibrary(0) }
                GroupDivider()
                MenuRow("History", trailing = "${controller.history.size}") { onDismiss(); onOpenLibrary(1) }
            }

            GroupCard {
                MenuRow("Clear browsing data", danger = true) { onClearAll(); onDismiss() }
            }
        }
    }
}

@Composable
private fun QuickAction(
    icon: org.jetbrains.compose.resources.DrawableResource,
    label: String,
    modifier: Modifier = Modifier,
    active: Boolean = false,
    onClick: () -> Unit,
) {
    val cs = MaterialTheme.colorScheme
    Surface(
        onClick = onClick,
        shape = GroupShape,
        color = if (active) cs.primaryContainer else cs.surfaceContainer,
        modifier = modifier,
    ) {
        Column(
            Modifier.padding(vertical = 16.dp),
            horizontalAlignment = Alignment.CenterHorizontally,
            verticalArrangement = Arrangement.spacedBy(8.dp),
        ) {
            Icon(
                painter = painterResource(icon),
                contentDescription = null,
                tint = if (active) cs.onPrimaryContainer else cs.onSurface,
                modifier = Modifier.size(22.dp),
            )
            Text(
                text = label,
                style = MaterialTheme.typography.labelMedium,
                color = if (active) cs.onPrimaryContainer else cs.onSurface,
            )
        }
    }
}

@Composable
private fun MenuRow(
    label: String,
    danger: Boolean = false,
    trailing: String? = null,
    onClick: () -> Unit,
) {
    val cs = MaterialTheme.colorScheme
    Row(
        Modifier
            .fillMaxWidth()
            .clickable(onClick = onClick)
            .padding(vertical = 15.dp),
        verticalAlignment = Alignment.CenterVertically,
        horizontalArrangement = Arrangement.SpaceBetween,
    ) {
        Text(
            text = label,
            style = MaterialTheme.typography.bodyLarge,
            color = if (danger) cs.error else cs.onSurface,
        )
        if (trailing != null) {
            Text(
                text = trailing,
                style = MaterialTheme.typography.bodyMedium,
                color = cs.onSurfaceVariant,
            )
        }
    }
}

@Composable
private fun MenuSwitchRow(label: String, checked: Boolean, onCheckedChange: (Boolean) -> Unit) {
    Row(
        Modifier
            .fillMaxWidth()
            .clickable { onCheckedChange(!checked) }
            .padding(vertical = 6.dp),
        verticalAlignment = Alignment.CenterVertically,
        horizontalArrangement = Arrangement.SpaceBetween,
    ) {
        Text(
            text = label,
            style = MaterialTheme.typography.bodyLarge,
            color = MaterialTheme.colorScheme.onSurface,
        )
        Switch(checked = checked, onCheckedChange = onCheckedChange)
    }
}

// ───────── Bookmarks & history sheet ─────────

@Composable
private fun LibrarySheet(
    initialKind: Int,
    controller: BrowserController,
    onOpen: (String) -> Unit,
    onDismiss: () -> Unit,
) {
    var currentTab by remember { mutableIntStateOf(initialKind) }
    var searchFilter by remember { mutableStateOf("") }
    val cs = MaterialTheme.colorScheme

    ModalBottomSheet(
        onDismissRequest = onDismiss,
        shape = SheetShape,
        containerColor = cs.surface,
    ) {
        Column(
            Modifier
                .fillMaxWidth()
                .padding(horizontal = 20.dp)
                .padding(bottom = 20.dp)
                .navigationBarsPadding(),
        ) {
            Row(
                modifier = Modifier.fillMaxWidth(),
                horizontalArrangement = Arrangement.SpaceBetween,
                verticalAlignment = Alignment.CenterVertically,
            ) {
                Row(horizontalArrangement = Arrangement.spacedBy(8.dp)) {
                    FilterChip(
                        selected = currentTab == 0,
                        onClick = { currentTab = 0 },
                        label = { Text("Bookmarks") },
                    )
                    FilterChip(
                        selected = currentTab == 1,
                        onClick = { currentTab = 1 },
                        label = { Text("History") },
                    )
                }

                if (currentTab == 1 && controller.history.isNotEmpty()) {
                    TextButton(onClick = { controller.history.clear(); BrowserDataManager.clearHistory() }) {
                        Text("Clear all", color = cs.error)
                    }
                }
            }

            Spacer(Modifier.height(12.dp))

            OutlinedTextField(
                value = searchFilter,
                onValueChange = { searchFilter = it },
                placeholder = { Text("Search saved pages") },
                singleLine = true,
                modifier = Modifier.fillMaxWidth(),
                shape = RoundedCornerShape(16.dp),
            )

            Spacer(Modifier.height(8.dp))

            val isBm = currentTab == 0
            val filteredItems = if (isBm) {
                controller.bookmarks.filter {
                    searchFilter.isBlank() || it.title.contains(searchFilter, true) || it.url.contains(searchFilter, true)
                }.map { it.title to it.url }
            } else {
                controller.history.filter {
                    searchFilter.isBlank() || it.title.contains(searchFilter, true) || it.url.contains(searchFilter, true)
                }.map { it.title to it.url }
            }

            if (filteredItems.isEmpty()) {
                Box(
                    modifier = Modifier
                        .fillMaxWidth()
                        .height(140.dp),
                    contentAlignment = Alignment.Center,
                ) {
                    Text(
                        text = if (isBm) "No bookmarks yet. Tap the star in the address bar to save a page." else "Your history is empty.",
                        style = MaterialTheme.typography.bodyMedium,
                        color = cs.onSurfaceVariant,
                        textAlign = TextAlign.Center,
                    )
                }
            } else {
                LazyColumn(modifier = Modifier.heightIn(max = 420.dp)) {
                    items(filteredItems) { (title, url) ->
                        val host = hostOf(url).removePrefix("www.")
                        Row(
                            modifier = Modifier
                                .fillMaxWidth()
                                .clip(RoundedCornerShape(14.dp))
                                .clickable { onOpen(url) }
                                .padding(vertical = 8.dp),
                            verticalAlignment = Alignment.CenterVertically,
                        ) {
                            SiteAvatar(name = host, size = 40.dp)
                            Spacer(Modifier.width(14.dp))
                            Column(Modifier.weight(1f)) {
                                Text(
                                    text = title.ifBlank { host },
                                    style = MaterialTheme.typography.bodyLarge,
                                    color = cs.onSurface,
                                    maxLines = 1,
                                    overflow = TextOverflow.Ellipsis,
                                )
                                Text(
                                    text = host,
                                    style = MaterialTheme.typography.bodySmall,
                                    color = cs.onSurfaceVariant,
                                    maxLines = 1,
                                    overflow = TextOverflow.Ellipsis,
                                )
                            }
                            IconButton(
                                onClick = {
                                    if (isBm) {
                                        controller.bookmarks.removeAll { it.url == url }
                                        BrowserDataManager.saveBookmarks(controller.bookmarks.map { it.title to it.url })
                                    } else {
                                        controller.history.removeAll { it.url == url }
                                        BrowserDataManager.saveHistory(controller.history.map { it.title to it.url })
                                    }
                                },
                                modifier = Modifier.size(36.dp),
                            ) {
                                Icon(
                                    painter = painterResource(Res.drawable.ic_close),
                                    contentDescription = "Remove",
                                    tint = cs.onSurfaceVariant,
                                    modifier = Modifier.size(18.dp),
                                )
                            }
                        }
                    }
                }
            }
        }
    }
}

// ───────── Privacy & security sheet ─────────

@Composable
private fun ShieldSecuritySheet(
    controller: BrowserController,
    onDismiss: () -> Unit,
) {
    val cs = MaterialTheme.colorScheme
    val isTorMode = controller.routingMode == BrowserRoutingMode.TorOnion
    val isTorConnected = controller.torState == BrowserTorState.Connected
    val isTorConnecting = controller.torState == BrowserTorState.Connecting
    val httpsStrict by BrowserDataManager.httpsStrict.collectAsState()
    val platform = LocalPlatform.current

    val routeState = when {
        !isTorMode || isTorConnected -> RouteState.On
        isTorConnecting -> RouteState.Connecting
        else -> RouteState.Off
    }

    ModalBottomSheet(
        onDismissRequest = onDismiss,
        shape = SheetShape,
        containerColor = cs.surface,
    ) {
        Column(
            Modifier
                .fillMaxWidth()
                .verticalScroll(rememberScrollState())
                .padding(horizontal = 20.dp)
                .padding(bottom = 24.dp)
                .navigationBarsPadding(),
            verticalArrangement = Arrangement.spacedBy(16.dp),
        ) {
            Text(
                text = "Privacy and security",
                style = MaterialTheme.typography.titleLarge,
                fontWeight = FontWeight.SemiBold,
                color = cs.onSurface,
            )

            RouteDiagram(
                via = if (isTorMode) "Tor" else "VPN",
                state = routeState,
                modifier = Modifier
                    .fillMaxWidth()
                    .padding(horizontal = 8.dp),
            )

            Row(horizontalArrangement = Arrangement.spacedBy(12.dp)) {
                StatTile(
                    value = "${controller.totalBlocked}",
                    label = "Trackers blocked",
                    modifier = Modifier.weight(1f),
                )
                StatTile(
                    value = if (isTorMode) "Tor" else "VPN",
                    label = when (routeState) {
                        RouteState.On -> "Connected"
                        RouteState.Connecting -> "Connecting"
                        RouteState.Off -> "Not connected"
                    },
                    modifier = Modifier.weight(1f),
                )
            }

            GroupCard {
                MenuSwitchRow(
                    label = "Always use HTTPS",
                    checked = httpsStrict,
                    onCheckedChange = { BrowserDataManager.setHttpsStrict(it) },
                )
            }

            OutlinedButton(
                onClick = {
                    controller.clearAll()
                    platform.toast("Browsing data cleared")
                    onDismiss()
                },
                shape = RoundedCornerShape(16.dp),
                colors = ButtonDefaults.outlinedButtonColors(contentColor = cs.error),
                border = BorderStroke(1.dp, cs.error.copy(alpha = 0.6f)),
                modifier = Modifier
                    .fillMaxWidth()
                    .height(50.dp),
            ) {
                Text("Clear cookies, cache and history")
            }
        }
    }
}

@Composable
private fun StatTile(value: String, label: String, modifier: Modifier = Modifier) {
    val cs = MaterialTheme.colorScheme
    Column(
        modifier
            .clip(GroupShape)
            .background(cs.surfaceContainer)
            .padding(16.dp),
        verticalArrangement = Arrangement.spacedBy(2.dp),
    ) {
        Text(
            text = value,
            style = MaterialTheme.typography.headlineSmall,
            fontWeight = FontWeight.SemiBold,
            color = cs.onSurface,
        )
        Text(
            text = label,
            style = MaterialTheme.typography.bodySmall,
            color = cs.onSurfaceVariant,
        )
    }
}

// ───────── Tab switcher ─────────

@Composable
private fun TabSwitcher(
    tabs: List<BrowserTabState>,
    activeId: Int,
    onSelect: (Int) -> Unit,
    onClose: (Int) -> Unit,
    onNew: () -> Unit,
    onDismiss: () -> Unit,
) {
    val cs = MaterialTheme.colorScheme
    ModalBottomSheet(
        onDismissRequest = onDismiss,
        shape = SheetShape,
        containerColor = cs.surface,
    ) {
        Column(
            Modifier
                .fillMaxWidth()
                .padding(horizontal = 20.dp)
                .padding(bottom = 20.dp)
                .navigationBarsPadding(),
            verticalArrangement = Arrangement.spacedBy(14.dp),
        ) {
            Row(
                Modifier.fillMaxWidth(),
                horizontalArrangement = Arrangement.SpaceBetween,
                verticalAlignment = Alignment.CenterVertically,
            ) {
                Text(
                    text = "${tabs.size} ${if (tabs.size == 1) "tab" else "tabs"}",
                    style = MaterialTheme.typography.titleLarge,
                    fontWeight = FontWeight.SemiBold,
                    color = cs.onSurface,
                )
                FilledTonalButton(onClick = onNew) { Text("New tab") }
            }
            LazyVerticalGrid(
                columns = GridCells.Fixed(2),
                modifier = Modifier.heightIn(max = 460.dp),
                horizontalArrangement = Arrangement.spacedBy(10.dp),
                verticalArrangement = Arrangement.spacedBy(10.dp),
            ) {
                items(tabs) { t ->
                    val isSel = t.id == activeId
                    val host = if (t.url.isBlank()) "New tab" else hostOf(t.url).removePrefix("www.")
                    Surface(
                        onClick = { onSelect(t.id) },
                        shape = GroupShape,
                        color = if (isSel) cs.primaryContainer.copy(alpha = 0.45f) else cs.surfaceContainer,
                        border = if (isSel) BorderStroke(1.5.dp, cs.primary) else null,
                        modifier = Modifier.height(112.dp),
                    ) {
                        Column(
                            Modifier
                                .fillMaxSize()
                                .padding(12.dp),
                            verticalArrangement = Arrangement.SpaceBetween,
                        ) {
                            Row(
                                Modifier.fillMaxWidth(),
                                horizontalArrangement = Arrangement.SpaceBetween,
                                verticalAlignment = Alignment.CenterVertically,
                            ) {
                                SiteAvatar(name = host, size = 32.dp)
                                IconButton(
                                    onClick = { onClose(t.id) },
                                    modifier = Modifier.size(28.dp),
                                ) {
                                    Icon(
                                        painter = painterResource(Res.drawable.ic_close),
                                        contentDescription = "Close tab",
                                        tint = cs.onSurfaceVariant,
                                        modifier = Modifier.size(16.dp),
                                    )
                                }
                            }
                            Column {
                                Text(
                                    text = t.title.ifBlank { host },
                                    style = MaterialTheme.typography.titleSmall,
                                    fontWeight = FontWeight.SemiBold,
                                    color = cs.onSurface,
                                    maxLines = 1,
                                    overflow = TextOverflow.Ellipsis,
                                )
                                Text(
                                    text = host,
                                    style = MaterialTheme.typography.bodySmall,
                                    color = cs.onSurfaceVariant,
                                    maxLines = 1,
                                    overflow = TextOverflow.Ellipsis,
                                )
                            }
                        }
                    }
                }
            }
        }
    }
}

// ───────── Lock overlay ─────────

@Composable
private fun BrowserLockOverlay(
    totalPts: Int,
    cost: Int,
    onUnlockWithPoints: () -> Unit,
    onUpgrade: () -> Unit,
    onWatchAd: () -> Unit,
) {
    val cs = MaterialTheme.colorScheme
    Column(
        modifier = Modifier
            .fillMaxSize()
            .background(cs.background)
            .padding(28.dp),
        horizontalAlignment = Alignment.CenterHorizontally,
        verticalArrangement = Arrangement.Center,
    ) {
        RouteDiagram(
            via = "Tor",
            state = RouteState.Off,
            modifier = Modifier
                .widthIn(max = 260.dp)
                .fillMaxWidth(),
        )

        Spacer(Modifier.height(28.dp))

        Text(
            text = "Unlock the private browser",
            style = MaterialTheme.typography.headlineSmall,
            fontWeight = FontWeight.SemiBold,
            color = cs.onSurface,
            textAlign = TextAlign.Center,
        )

        Spacer(Modifier.height(8.dp))

        Text(
            text = "Browse over Tor or your VPN, with tracker and ad blocking built in.",
            style = MaterialTheme.typography.bodyMedium,
            color = cs.onSurfaceVariant,
            textAlign = TextAlign.Center,
        )

        Spacer(Modifier.height(28.dp))

        if (totalPts >= cost) {
            Button(
                onClick = onUnlockWithPoints,
                shape = RoundedCornerShape(16.dp),
                modifier = Modifier
                    .fillMaxWidth()
                    .height(52.dp),
            ) {
                Text("Unlock for $cost points")
            }
            Spacer(Modifier.height(10.dp))
        }

        OutlinedButton(
            onClick = onWatchAd,
            shape = RoundedCornerShape(16.dp),
            modifier = Modifier
                .fillMaxWidth()
                .height(52.dp),
        ) {
            Text("Watch an ad to earn points")
        }

        Spacer(Modifier.height(6.dp))

        TextButton(onClick = onUpgrade) {
            Text("Upgrade to VIP")
        }
    }
}

private fun hostOf(url: String) = url.removePrefix("https://").removePrefix("http://").substringBefore('/')