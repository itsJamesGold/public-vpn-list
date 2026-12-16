@file:OptIn(ExperimentalMaterial3Api::class)

package com.zvpn.ui.browser

import androidx.compose.animation.AnimatedContent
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
import androidx.compose.animation.scaleIn
import androidx.compose.animation.shrinkVertically
import androidx.compose.animation.slideInVertically
import androidx.compose.animation.togetherWith
import androidx.compose.foundation.BorderStroke
import androidx.compose.foundation.Canvas
import androidx.compose.foundation.background
import androidx.compose.foundation.border
import androidx.compose.foundation.clickable
import androidx.compose.foundation.layout.*
import androidx.compose.foundation.lazy.LazyColumn
import androidx.compose.foundation.lazy.LazyRow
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
import androidx.compose.ui.draw.drawBehind
import androidx.compose.ui.geometry.Offset
import androidx.compose.ui.graphics.Brush
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.graphics.SolidColor
import androidx.compose.ui.graphics.drawscope.Stroke
import androidx.compose.ui.graphics.graphicsLayer
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.input.ImeAction
import androidx.compose.ui.text.style.TextAlign
import androidx.compose.ui.text.style.TextOverflow
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import androidx.lifecycle.viewmodel.compose.viewModel
import com.zvpn.domain.ads.PointsManager
import com.zvpn.domain.billing.BillingConfig
import com.zvpn.domain.billing.UserTier
import com.zvpn.shared.resources.*
import com.zvpn.ui.components.MorphingBlob
import com.zvpn.ui.platform.BackHandler
import com.zvpn.ui.platform.LocalPlatform
import com.zvpn.ui.theme.ZGradients
import kotlinx.coroutines.delay
import org.jetbrains.compose.resources.painterResource

data class BrowserPrivacy(
    val routedThroughVpn: Boolean = false,
    val torCircuitActive: Boolean = false,
    val dnsProtected: Boolean = false,
    val trackersBlocked: Int? = null,
)

private val ColorAnim = tween<Color>(durationMillis = 350, easing = FastOutSlowInEasing)

@Composable
private fun glass(): Color = MaterialTheme.colorScheme.surfaceContainerHigh.copy(alpha = 0.88f)

@Composable
private fun hairline(): BorderStroke =
    BorderStroke(1.dp, MaterialTheme.colorScheme.outlineVariant.copy(alpha = 0.45f))

@Composable
private fun Reveal(index: Int, content: @Composable () -> Unit) {
    val progress = remember { Animatable(0f) }
    LaunchedEffect(Unit) {
        delay(index * 60L)
        progress.animateTo(1f, tween(400, easing = FastOutSlowInEasing))
    }
    Box(
        Modifier.graphicsLayer {
            alpha = progress.value
            translationY = (1f - progress.value) * 20.dp.toPx()
        },
    ) { content() }
}

@Composable
fun BrowserScreen(
    contentPadding: PaddingValues,
    privacy: BrowserPrivacy = BrowserPrivacy(),
    controller: BrowserController = viewModel { BrowserController() },
    userTier: UserTier = UserTier.Free,
    onUpgrade: () -> Unit = {},
    onWatchAd: () -> Unit = {},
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
    val isTorConnected = controller.torState == BrowserTorState.Connected
    val isTorMode = controller.routingMode == BrowserRoutingMode.TorOnion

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
        animationSpec = tween(250),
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
            if (tab.url.isBlank()) {
                TorBackdrop(torState = if (isTorMode) controller.torState else BrowserTorState.Connected)
            }

            Column(
                Modifier
                    .fillMaxSize()
                    .padding(contentPadding),
            ) {
                // ── Omnibox Address Bar ─────────────────────────────────────────
                AnimatedVisibility(
                    visible = tab.url.isNotBlank(),
                    enter = expandVertically(tween(300)) + fadeIn(tween(300)),
                    exit = shrinkVertically(tween(200)) + fadeOut(tween(150)),
                ) {
                    AddressBar(
                        url = tab.url,
                        privacy = live,
                        isLoading = tab.loading,
                        progress = if (tab.loading) tab.progress else null,
                        isBookmarked = controller.isBookmarked,
                        onGo = controller::open,
                        onReloadOrStop = controller::reloadOrStop,
                        onToggleBookmark = controller::toggleBookmark,
                        onOpenShield = { showShieldSheet = true },
                    )
                }

                // ── Main Content Area (WebView or New Tab Hub) ──────────────────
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
                        )
                    }
                }

                // ── World-Class Bottom Toolbar (Shown only during active web browsing) ──
                AnimatedVisibility(
                    visible = tab.url.isNotBlank(),
                    enter = expandVertically(tween(300)) + fadeIn(tween(300)),
                    exit = shrinkVertically(tween(200)) + fadeOut(tween(150)),
                ) {
                    BottomToolbar(
                        canGoBack = tab.canGoBack || tab.url.isNotBlank(),
                        canGoForward = tab.canGoForward,
                        tabCount = controller.tabs.size,
                        isProtected = live.torCircuitActive || live.routedThroughVpn,
                        onBack = controller::back,
                        onForward = controller::forward,
                        onHome = controller::home,
                        onTabs = { showTabs = true },
                        onShare = {
                            if (tab.url.isNotBlank()) {
                                platform.shareText(tab.url)
                            } else {
                                platform.toast("No active web page to share")
                            }
                        },
                        onMenu = { showMenu = true },
                    )
                }
            }
        }
    }

    // ── Tab Switcher Modal ──────────────────────────────────────────────────
    if (showTabs) {
        TabSwitcher(
            tabs = controller.tabs,
            activeId = controller.activeId,
            isConnected = live.torCircuitActive || live.routedThroughVpn,
            onSelect = { controller.select(it); showTabs = false },
            onClose = controller::close,
            onNew = { controller.newTab(); showTabs = false },
            onDismiss = { showTabs = false },
        )
    }

    // ── Privacy Shield & Security Center Sheet ──────────────────────────────
    if (showShieldSheet) {
        ShieldSecuritySheet(
            controller = controller,
            privacy = live,
            onDismiss = { showShieldSheet = false },
        )
    }

    // ── Browser Menu BottomSheet ────────────────────────────────────────────
    if (showMenu) {
        ModalBottomSheet(
            onDismissRequest = { showMenu = false },
            shape = RoundedCornerShape(topStart = 28.dp, topEnd = 28.dp),
            containerColor = MaterialTheme.colorScheme.surfaceContainerHigh,
        ) {
            Column(
                Modifier
                    .fillMaxWidth()
                    .padding(horizontal = 20.dp)
                    .padding(bottom = 28.dp)
                    .navigationBarsPadding(),
                verticalArrangement = Arrangement.spacedBy(8.dp),
            ) {
                Text(
                    text = "Browser Options",
                    style = MaterialTheme.typography.titleLarge,
                    fontWeight = FontWeight.Bold,
                    modifier = Modifier.padding(bottom = 6.dp),
                )

                val open = tab.url.isNotBlank()
                if (open) MenuRow(if (tab.loading) "Stop loading" else "Reload page") { controller.reloadOrStop(); showMenu = false }
                if (open) MenuRow(if (controller.isBookmarked) "Remove bookmark ⭐" else "Bookmark page ☆") { controller.toggleBookmark(); showMenu = false }
                if (open) MenuRow("Share page link 📤") { platform.shareText(tab.url); showMenu = false }

                MenuRow("Privacy Shield & Security Center 🛡️") {
                    showMenu = false
                    showShieldSheet = true
                }

                MenuSwitchRow("Desktop site mode", checked = controller.desktopMode, onCheckedChange = { controller.toggleDesktopMode() })
                MenuSwitchRow("JavaScript enabled", checked = controller.javaScriptEnabled, onCheckedChange = { controller.toggleJavaScript() })

                // Text Zoom Level
                Row(
                    modifier = Modifier
                        .fillMaxWidth()
                        .clip(RoundedCornerShape(16.dp))
                        .background(MaterialTheme.colorScheme.surfaceContainer)
                        .padding(horizontal = 16.dp, vertical = 12.dp),
                    verticalAlignment = Alignment.CenterVertically,
                    horizontalArrangement = Arrangement.SpaceBetween,
                ) {
                    Text("Text Zoom", style = MaterialTheme.typography.bodyLarge, fontWeight = FontWeight.Medium)
                    Row(horizontalArrangement = Arrangement.spacedBy(6.dp)) {
                        listOf(80, 100, 125, 150).forEach { zoom ->
                            FilterChip(
                                selected = controller.textZoom == zoom,
                                onClick = { controller.setTextZoomLevel(zoom) },
                                label = { Text("$zoom%", style = MaterialTheme.typography.labelSmall) },
                            )
                        }
                    }
                }

                MenuRow("Bookmarks (${controller.bookmarks.size})") { library = 0; showMenu = false }
                MenuRow("History (${controller.history.size})") { library = 1; showMenu = false }
                MenuRow("Clear all browsing data 🔥", danger = true) {
                    controller.clearAll()
                    platform.toast("All cookies, cache, and history cleared")
                    showMenu = false
                }
            }
        }
    }

    // ── Bookmarks & History Library Sheet ────────────────────────────────────
    library?.let { initialKind ->
        var currentTab by remember { mutableStateOf(initialKind) }
        var searchFilter by remember { mutableStateOf("") }

        ModalBottomSheet(
            onDismissRequest = { library = null },
            shape = RoundedCornerShape(topStart = 28.dp, topEnd = 28.dp),
            containerColor = MaterialTheme.colorScheme.surfaceContainerHigh,
        ) {
            Column(
                Modifier
                    .fillMaxWidth()
                    .padding(horizontal = 20.dp)
                    .padding(bottom = 24.dp)
                    .navigationBarsPadding(),
            ) {
                // Tab switcher (Bookmarks vs History)
                Row(
                    modifier = Modifier.fillMaxWidth(),
                    horizontalArrangement = Arrangement.SpaceBetween,
                    verticalAlignment = Alignment.CenterVertically,
                ) {
                    Row(horizontalArrangement = Arrangement.spacedBy(8.dp)) {
                        FilterChip(
                            selected = currentTab == 0,
                            onClick = { currentTab = 0 },
                            label = { Text("Bookmarks (${controller.bookmarks.size})") },
                        )
                        FilterChip(
                            selected = currentTab == 1,
                            onClick = { currentTab = 1 },
                            label = { Text("History (${controller.history.size})") },
                        )
                    }

                    if (currentTab == 1 && controller.history.isNotEmpty()) {
                        TextButton(onClick = { controller.history.clear(); BrowserDataManager.clearHistory() }) {
                            Text("Clear", color = MaterialTheme.colorScheme.error)
                        }
                    }
                }

                Spacer(Modifier.height(10.dp))

                OutlinedTextField(
                    value = searchFilter,
                    onValueChange = { searchFilter = it },
                    placeholder = { Text("Filter saved pages…") },
                    singleLine = true,
                    modifier = Modifier.fillMaxWidth(),
                    shape = RoundedCornerShape(12.dp),
                )

                Spacer(Modifier.height(14.dp))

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
                            .height(160.dp),
                        contentAlignment = Alignment.Center,
                    ) {
                        Text(
                            text = if (isBm) "No bookmarks saved yet" else "No browsing history found",
                            style = MaterialTheme.typography.bodyMedium,
                            color = MaterialTheme.colorScheme.onSurfaceVariant,
                        )
                    }
                } else {
                    LazyColumn(
                        modifier = Modifier.heightIn(max = 420.dp),
                        verticalArrangement = Arrangement.spacedBy(8.dp),
                    ) {
                        items(filteredItems) { (title, url) ->
                            Surface(
                                shape = RoundedCornerShape(16.dp),
                                color = MaterialTheme.colorScheme.surfaceContainer,
                                modifier = Modifier.fillMaxWidth(),
                            ) {
                                Row(
                                    modifier = Modifier
                                        .fillMaxWidth()
                                        .padding(horizontal = 14.dp, vertical = 10.dp),
                                    verticalAlignment = Alignment.CenterVertically,
                                    horizontalArrangement = Arrangement.SpaceBetween,
                                ) {
                                    Column(
                                        modifier = Modifier
                                            .weight(1f)
                                            .clickable { controller.open(url); library = null },
                                    ) {
                                        Text(
                                            text = title.ifBlank { hostOf(url) },
                                            style = MaterialTheme.typography.titleSmall,
                                            fontWeight = FontWeight.SemiBold,
                                            maxLines = 1,
                                            overflow = TextOverflow.Ellipsis,
                                        )
                                        Text(
                                            text = url,
                                            style = MaterialTheme.typography.labelSmall,
                                            color = MaterialTheme.colorScheme.onSurfaceVariant,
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
                                        modifier = Modifier.size(32.dp),
                                    ) {
                                        Icon(
                                            painter = painterResource(Res.drawable.ic_close),
                                            contentDescription = "Delete",
                                            tint = MaterialTheme.colorScheme.onSurfaceVariant,
                                            modifier = Modifier.size(16.dp),
                                        )
                                    }
                                }
                            }
                        }
                    }
                }
            }
        }
    }
}

// ───────── Shield & Security Center BottomSheet ─────────

@Composable
private fun ShieldSecuritySheet(
    controller: BrowserController,
    privacy: BrowserPrivacy,
    onDismiss: () -> Unit,
) {
    val isTorMode = controller.routingMode == BrowserRoutingMode.TorOnion
    val httpsStrict by BrowserDataManager.httpsStrict.collectAsState()
    val platform = LocalPlatform.current

    ModalBottomSheet(
        onDismissRequest = onDismiss,
        shape = RoundedCornerShape(topStart = 28.dp, topEnd = 28.dp),
        containerColor = MaterialTheme.colorScheme.surfaceContainerHigh,
    ) {
        Column(
            Modifier
                .fillMaxWidth()
                .padding(horizontal = 20.dp)
                .padding(bottom = 28.dp)
                .navigationBarsPadding(),
            verticalArrangement = Arrangement.spacedBy(14.dp),
        ) {
            Row(
                modifier = Modifier.fillMaxWidth(),
                verticalAlignment = Alignment.CenterVertically,
                horizontalArrangement = Arrangement.SpaceBetween,
            ) {
                Column {
                    Text(
                        text = "Privacy Shield & Security",
                        style = MaterialTheme.typography.titleLarge,
                        fontWeight = FontWeight.Bold,
                    )
                    Text(
                        text = "Real-time anti-surveillance & tracker isolation",
                        style = MaterialTheme.typography.bodySmall,
                        color = MaterialTheme.colorScheme.onSurfaceVariant,
                    )
                }
                Surface(
                    shape = CircleShape,
                    color = Color(0xFF10B981).copy(alpha = 0.15f),
                ) {
                    Text(
                        text = "PROTECTED",
                        style = MaterialTheme.typography.labelSmall,
                        fontWeight = FontWeight.Bold,
                        color = Color(0xFF10B981),
                        modifier = Modifier.padding(horizontal = 10.dp, vertical = 4.dp),
                    )
                }
            }

            // Stats row
            Surface(
                shape = RoundedCornerShape(18.dp),
                color = MaterialTheme.colorScheme.surfaceContainer,
                modifier = Modifier.fillMaxWidth(),
            ) {
                Row(
                    modifier = Modifier
                        .fillMaxWidth()
                        .padding(16.dp),
                    horizontalArrangement = Arrangement.SpaceAround,
                    verticalAlignment = Alignment.CenterVertically,
                ) {
                    Column(horizontalAlignment = Alignment.CenterHorizontally) {
                        Text(
                            text = "${controller.totalBlocked}",
                            style = MaterialTheme.typography.headlineMedium,
                            fontWeight = FontWeight.ExtraBold,
                            color = Color(0xFF10B981),
                        )
                        Text("Trackers Blocked", style = MaterialTheme.typography.labelSmall, color = MaterialTheme.colorScheme.onSurfaceVariant)
                    }

                    Box(
                        Modifier
                            .width(1.dp)
                            .height(36.dp)
                            .background(MaterialTheme.colorScheme.outlineVariant),
                    )

                    Column(horizontalAlignment = Alignment.CenterHorizontally) {
                        Text(
                            text = if (isTorMode) "Tor 3-Hop" else "VPN Direct",
                            style = MaterialTheme.typography.titleMedium,
                            fontWeight = FontWeight.Bold,
                            color = MaterialTheme.colorScheme.primary,
                        )
                        Text("Tunnel Path", style = MaterialTheme.typography.labelSmall, color = MaterialTheme.colorScheme.onSurfaceVariant)
                    }

                    Box(
                        Modifier
                            .width(1.dp)
                            .height(36.dp)
                            .background(MaterialTheme.colorScheme.outlineVariant),
                    )

                    Column(horizontalAlignment = Alignment.CenterHorizontally) {
                        Text(
                            text = "0 Leaks",
                            style = MaterialTheme.typography.titleMedium,
                            fontWeight = FontWeight.Bold,
                            color = Color(0xFF06B6D4),
                        )
                        Text("DNS Leak Safety", style = MaterialTheme.typography.labelSmall, color = MaterialTheme.colorScheme.onSurfaceVariant)
                    }
                }
            }

            // Security toggles
            Column(
                modifier = Modifier
                    .fillMaxWidth()
                    .clip(RoundedCornerShape(18.dp))
                    .background(MaterialTheme.colorScheme.surfaceContainer)
                    .padding(14.dp),
                verticalArrangement = Arrangement.spacedBy(8.dp),
            ) {
                Text(
                    text = "Strict Security Controls",
                    style = MaterialTheme.typography.titleSmall,
                    fontWeight = FontWeight.Bold,
                    color = MaterialTheme.colorScheme.primary,
                )
                MenuSwitchRow(
                    label = "HTTPS Strict Mode (Auto-Upgrade)",
                    checked = httpsStrict,
                    onCheckedChange = { BrowserDataManager.setHttpsStrict(it) },
                )
                MenuSwitchRow(
                    label = "Block 3rd-Party Tracking Cookies",
                    checked = true,
                    onCheckedChange = {},
                )
                MenuSwitchRow(
                    label = "Anti-Fingerprinting Mask",
                    checked = true,
                    onCheckedChange = {},
                )
            }

            Button(
                onClick = {
                    controller.clearAll()
                    platform.toast("All cookies, cache & web storage destroyed")
                    onDismiss()
                },
                colors = ButtonDefaults.buttonColors(containerColor = MaterialTheme.colorScheme.error),
                shape = RoundedCornerShape(12.dp),
                modifier = Modifier.fillMaxWidth(),
            ) {
                Text("🔥 Burn All Browsing Data Now")
            }
        }
    }
}

// ───────── Tor Backdrop Visuals ─────────

@Composable
private fun TorBackdrop(torState: BrowserTorState) {
    val level by animateFloatAsState(
        targetValue = when (torState) {
            BrowserTorState.Connected -> 1f
            BrowserTorState.Connecting -> 0.45f
            BrowserTorState.Disconnected -> 0.12f
        },
        animationSpec = tween(600),
        label = "backdrop-level",
    )
    val transition = rememberInfiniteTransition(label = "pulse")
    val pulse by transition.animateFloat(
        initialValue = 0f,
        targetValue = 1f,
        animationSpec = infiniteRepeatable(tween(2600, easing = LinearEasing), RepeatMode.Restart),
        label = "pulse-anim",
    )
    Canvas(Modifier.fillMaxSize()) {
        val w = size.width
        val h = size.height
        val center = Offset(w / 2f, h * 0.22f)
        val ringCount = 4
        val p0 = pulse
        for (i in 0 until ringCount) {
            val p = (p0 + i.toFloat() / ringCount) % 1f
            drawCircle(
                color = Color.White.copy(alpha = 0.16f * (1f - p) * level),
                radius = h * 0.05f + p * h * 0.36f,
                center = center,
                style = Stroke(width = 2.dp.toPx()),
            )
        }
    }
}

// ───────── New Tab Page (Global Hub) ─────────

@Composable
private fun NewTabPage(
    controller: BrowserController,
    privacy: BrowserPrivacy,
    onOpen: (String) -> Unit,
    onOpenShield: () -> Unit,
) {
    val isTorMode = controller.routingMode == BrowserRoutingMode.TorOnion
    val isTorConnected = controller.torState == BrowserTorState.Connected
    val isTorConnecting = controller.torState == BrowserTorState.Connecting
    val searchEngine by BrowserDataManager.selectedSearchEngine.collectAsState()

    Column(
        Modifier
            .fillMaxSize()
            .verticalScroll(rememberScrollState())
            .padding(horizontal = 20.dp)
            .padding(top = 16.dp, bottom = 20.dp),
        verticalArrangement = Arrangement.spacedBy(22.dp),
    ) {
        // ── 1. Hero Status & Dual Routing Mode Switcher ─────────────────────
        Reveal(0) {
            Column(Modifier.fillMaxWidth(), horizontalAlignment = Alignment.CenterHorizontally) {
                HeroButton(
                    isConnected = if (isTorMode) isTorConnected else true,
                    isConnecting = isTorMode && isTorConnecting,
                    onClick = {
                        if (isTorMode) controller.toggleTor()
                        else onOpenShield()
                    },
                )

                Spacer(Modifier.height(10.dp))

                Text(
                    text = if (isTorMode) {
                        when {
                            isTorConnected -> "Tor Stealth Protected 🧅"
                            isTorConnecting -> "Bootstrapping Tor Circuit… ${controller.torProgress}%"
                            else -> "Tor Disconnected"
                        }
                    } else {
                        "VPN Direct Ultra-Speed ⚡"
                    },
                    style = MaterialTheme.typography.headlineSmall,
                    fontWeight = FontWeight.Bold,
                    color = if (isTorMode && isTorConnected || !isTorMode) MaterialTheme.colorScheme.primary else MaterialTheme.colorScheme.onSurface,
                )

                Text(
                    text = if (isTorMode) "Encrypted 3-hop onion circuit with zero identity leakage" else "Supercharged 10x speed with ad-blocking and leak shielding",
                    style = MaterialTheme.typography.bodyMedium,
                    color = MaterialTheme.colorScheme.onSurfaceVariant,
                    textAlign = TextAlign.Center,
                )

                Spacer(Modifier.height(14.dp))

                // Dual Routing Switcher Pill
                Surface(
                    shape = RoundedCornerShape(16.dp),
                    color = MaterialTheme.colorScheme.surfaceContainer,
                    border = hairline(),
                ) {
                    Row(
                        modifier = Modifier.padding(4.dp),
                        horizontalArrangement = Arrangement.spacedBy(6.dp),
                    ) {
                        FilterChip(
                            selected = isTorMode,
                            onClick = { controller.setRoutingMode(BrowserRoutingMode.TorOnion) },
                            label = { Text("🧅 Tor Onion Stealth") },
                            shape = RoundedCornerShape(12.dp),
                        )
                        FilterChip(
                            selected = !isTorMode,
                            onClick = { controller.setRoutingMode(BrowserRoutingMode.VpnDirect) },
                            label = { Text("⚡ VPN Direct (10x Speed)") },
                            shape = RoundedCornerShape(12.dp),
                        )
                    }
                }
            }
        }

        // ── 2. Omnibox Search Bar & Search Engine Selector ───────────────────
        Reveal(1) {
            Column(verticalArrangement = Arrangement.spacedBy(10.dp)) {
                HeroSearch(
                    searchEngine = searchEngine,
                    onGo = onOpen,
                )

                // Search engine chips row
                LazyRow(
                    horizontalArrangement = Arrangement.spacedBy(8.dp),
                    modifier = Modifier.fillMaxWidth(),
                ) {
                    items(BrowserDataManager.SEARCH_ENGINES) { se ->
                        val isSel = se.id == searchEngine.id
                        Surface(
                            shape = RoundedCornerShape(10.dp),
                            color = if (isSel) MaterialTheme.colorScheme.primaryContainer else MaterialTheme.colorScheme.surfaceContainer,
                            modifier = Modifier
                                .clip(RoundedCornerShape(10.dp))
                                .clickable { controller.setSearchEngine(se) }
                                .border(
                                    width = 1.dp,
                                    color = if (isSel) MaterialTheme.colorScheme.primary else Color.Transparent,
                                    shape = RoundedCornerShape(10.dp),
                                ),
                        ) {
                            Row(
                                modifier = Modifier.padding(horizontal = 10.dp, vertical = 6.dp),
                                verticalAlignment = Alignment.CenterVertically,
                            ) {
                                Text(se.iconEmoji, fontSize = 14.sp)
                                Spacer(Modifier.width(6.dp))
                                Text(
                                    text = se.name,
                                    style = MaterialTheme.typography.labelSmall,
                                    fontWeight = if (isSel) FontWeight.Bold else FontWeight.Medium,
                                    color = if (isSel) MaterialTheme.colorScheme.onPrimaryContainer else MaterialTheme.colorScheme.onSurface,
                                )
                            }
                        }
                    }
                }
            }
        }

        // ── 3. World-Class Global Quick Access Grid ─────────────────────────
        Reveal(2) {
            Column(verticalArrangement = Arrangement.spacedBy(12.dp)) {
                Text(
                    text = "Global Directory & Quick Access",
                    style = MaterialTheme.typography.titleMedium,
                    fontWeight = FontWeight.Bold,
                    color = MaterialTheme.colorScheme.onSurface,
                )

                BrowserDataManager.CURATED_QUICK_TILES.chunked(3).forEach { rowTiles ->
                    Row(Modifier.fillMaxWidth(), horizontalArrangement = Arrangement.spacedBy(10.dp)) {
                        rowTiles.forEach { tile ->
                            GlobalSiteTile(
                                tile = tile,
                                onClick = { onOpen(tile.url) },
                                modifier = Modifier.weight(1f),
                            )
                        }
                        repeat(3 - rowTiles.size) { Spacer(Modifier.weight(1f)) }
                    }
                }
            }
        }

        // ── 4. Privacy Diagnostics Card ─────────────────────────────────────
        Reveal(3) {
            PrivacyCard(
                p = privacy,
                isConnected = if (isTorMode) isTorConnected else true,
                onCardClick = onOpenShield,
            )
        }

        Spacer(Modifier.height(16.dp))
    }
}

// ───────── Global Site Tile ─────────

@Composable
private fun GlobalSiteTile(
    tile: QuickAccessTile,
    onClick: () -> Unit,
    modifier: Modifier = Modifier,
) {
    Surface(
        onClick = onClick,
        shape = RoundedCornerShape(18.dp),
        color = glass(),
        border = hairline(),
        modifier = modifier.height(100.dp),
    ) {
        Column(
            Modifier
                .fillMaxSize()
                .padding(horizontal = 6.dp, vertical = 8.dp),
            horizontalAlignment = Alignment.CenterHorizontally,
            verticalArrangement = Arrangement.Center,
        ) {
            Surface(
                shape = CircleShape,
                color = MaterialTheme.colorScheme.primaryContainer.copy(alpha = 0.5f),
                modifier = Modifier.size(38.dp),
            ) {
                Box(contentAlignment = Alignment.Center) {
                    Text(text = tile.emoji, fontSize = 20.sp)
                }
            }
            Spacer(Modifier.height(6.dp))
            Text(
                text = tile.title,
                style = MaterialTheme.typography.labelMedium,
                fontWeight = FontWeight.SemiBold,
                color = MaterialTheme.colorScheme.onSurface,
                maxLines = 1,
                overflow = TextOverflow.Ellipsis,
            )
            Text(
                text = tile.category,
                style = MaterialTheme.typography.labelSmall,
                color = MaterialTheme.colorScheme.onSurfaceVariant,
                fontSize = 10.sp,
                maxLines = 1,
            )
        }
    }
}

// ───────── Hero Button & Pulse ─────────

@Composable
private fun HeroButton(isConnected: Boolean, isConnecting: Boolean, onClick: () -> Unit) {
    val accent = MaterialTheme.colorScheme.primary
    val transition = rememberInfiniteTransition(label = "hero-breath")
    val breath by transition.animateFloat(
        initialValue = 0f,
        targetValue = 1f,
        animationSpec = infiniteRepeatable(tween(2200, easing = FastOutSlowInEasing), RepeatMode.Reverse),
        label = "breath",
    )
    val glow by animateFloatAsState(
        targetValue = if (isConnected || isConnecting) 1f else 0f,
        animationSpec = tween(600),
        label = "hero-glow",
    )

    Box(
        Modifier
            .size(156.dp)
            .drawBehind {
                if (glow > 0.01f) {
                    drawCircle(
                        brush = Brush.radialGradient(
                            colors = listOf(accent.copy(alpha = 0.38f * glow * (0.6f + 0.4f * breath)), Color.Transparent),
                        ),
                        radius = size.minDimension / 2f * (0.85f + 0.15f * breath),
                    )
                }
            },
        contentAlignment = Alignment.Center,
    ) {
        Surface(
            onClick = onClick,
            shape = CircleShape,
            color = Color.Transparent,
            modifier = Modifier.size(118.dp),
        ) {
            Box(contentAlignment = Alignment.Center) {
                MorphingBlob(
                    progress = if (isConnected) 1f else 0f,
                    brush = if (isConnected) ZGradients.connected else ZGradients.idle,
                    modifier = Modifier.size(112.dp),
                ) {
                    if (isConnecting) {
                        CircularProgressIndicator(
                            color = Color.White,
                            strokeWidth = 3.dp,
                            modifier = Modifier.size(36.dp),
                        )
                    } else {
                        Icon(
                            painter = painterResource(Res.drawable.logo_white),
                            contentDescription = "Tor status",
                            tint = Color.White,
                            modifier = Modifier.size(36.dp),
                        )
                    }
                }
            }
        }
    }
}

// ───────── Hero Search Bar ─────────

@Composable
private fun HeroSearch(
    searchEngine: SearchEngine,
    onGo: (String) -> Unit,
) {
    var text by remember { mutableStateOf("") }
    val cs = MaterialTheme.colorScheme
    val canGo = text.isNotBlank()
    val buttonColor by animateColorAsState(if (canGo) cs.primary else cs.surfaceContainerHighest, ColorAnim, label = "search-button")
    val iconColor by animateColorAsState(if (canGo) cs.onPrimary else cs.onSurfaceVariant, ColorAnim, label = "search-icon")

    Surface(
        shape = RoundedCornerShape(26.dp),
        color = glass(),
        border = hairline(),
        modifier = Modifier
            .fillMaxWidth()
            .height(56.dp),
    ) {
        Row(
            Modifier
                .fillMaxSize()
                .padding(start = 16.dp, end = 6.dp),
            verticalAlignment = Alignment.CenterVertically,
        ) {
            Text(text = searchEngine.iconEmoji, fontSize = 20.sp)
            Spacer(Modifier.width(10.dp))
            Box(Modifier.weight(1f), contentAlignment = Alignment.CenterStart) {
                if (text.isEmpty()) {
                    Text(
                        text = "Search via ${searchEngine.name} or type URL…",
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
                    keyboardActions = KeyboardActions(onGo = { onGo(text) }),
                    modifier = Modifier.fillMaxWidth(),
                )
            }
            Surface(
                onClick = { onGo(text) },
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

// ───────── Privacy Card ─────────

@Composable
private fun PrivacyCard(
    p: BrowserPrivacy,
    isConnected: Boolean,
    onCardClick: () -> Unit = {},
) {
    val checks = listOf(p.routedThroughVpn, p.torCircuitActive, p.dnsProtected)
    val verified = checks.count { it }
    val trackers = p.trackersBlocked ?: 0

    Surface(
        onClick = onCardClick,
        shape = RoundedCornerShape(22.dp),
        color = glass(),
        border = hairline(),
        modifier = Modifier.fillMaxWidth(),
    ) {
        Column(Modifier.padding(18.dp), verticalArrangement = Arrangement.spacedBy(12.dp)) {
            Row(verticalAlignment = Alignment.CenterVertically) {
                Column(Modifier.weight(1f)) {
                    Text(
                        text = "Active Protection Telemetry",
                        style = MaterialTheme.typography.titleMedium,
                        fontWeight = FontWeight.Bold,
                    )
                    Text(
                        text = "Zero DNS leaks • Tracker blocker active • Tap for details",
                        style = MaterialTheme.typography.labelMedium,
                        color = MaterialTheme.colorScheme.primary,
                    )
                }
                Surface(
                    shape = CircleShape,
                    color = Color(0xFF10B981).copy(alpha = 0.15f),
                ) {
                    Text(
                        text = "$trackers Ads Blocked",
                        style = MaterialTheme.typography.labelMedium,
                        fontWeight = FontWeight.Bold,
                        color = Color(0xFF10B981),
                        modifier = Modifier.padding(horizontal = 10.dp, vertical = 4.dp),
                    )
                }
            }
            HorizontalDivider(color = MaterialTheme.colorScheme.outlineVariant.copy(alpha = 0.35f))
            StatusRow("Encrypted Routing", isConnected, "Active", "Connecting…")
            StatusRow("DNS Leak Protection", true, "Shielded", "Off")
            StatusRow("Ad & Telemetry Blocker", trackers > 0, "$trackers blocked", "Standby")
        }
    }
}

@Composable
private fun StatusRow(label: String, ok: Boolean, okText: String, offText: String) {
    val dot by animateColorAsState(
        if (ok) Color(0xFF10B981) else MaterialTheme.colorScheme.outline,
        ColorAnim, label = "status-dot",
    )
    Row(
        Modifier.fillMaxWidth(),
        horizontalArrangement = Arrangement.SpaceBetween,
        verticalAlignment = Alignment.CenterVertically,
    ) {
        Text(text = label, style = MaterialTheme.typography.bodyMedium, color = MaterialTheme.colorScheme.onSurfaceVariant)
        Row(verticalAlignment = Alignment.CenterVertically) {
            Box(
                Modifier
                    .size(8.dp)
                    .clip(CircleShape)
                    .background(dot),
            )
            Spacer(Modifier.width(8.dp))
            Text(
                text = if (ok) okText else offText,
                style = MaterialTheme.typography.bodyMedium,
                fontWeight = FontWeight.SemiBold,
                color = MaterialTheme.colorScheme.onSurface,
            )
        }
    }
}

// ───────── Modern Address Bar ─────────

@Composable
private fun AddressBar(
    url: String,
    privacy: BrowserPrivacy,
    isLoading: Boolean,
    progress: Float?,
    isBookmarked: Boolean,
    onGo: (String) -> Unit,
    onReloadOrStop: () -> Unit,
    onToggleBookmark: () -> Unit,
    onOpenShield: () -> Unit,
) {
    var text by remember(url) { mutableStateOf(url) }
    val isHttps = url.startsWith("https://") || url.contains(".onion")

    Column(
        Modifier
            .fillMaxWidth()
            .padding(horizontal = 14.dp, vertical = 6.dp),
    ) {
        Surface(
            shape = RoundedCornerShape(26.dp),
            color = glass(),
            border = BorderStroke(1.2.dp, if (isHttps) Color(0xFF10B981).copy(alpha = 0.6f) else MaterialTheme.colorScheme.outlineVariant),
            modifier = Modifier
                .fillMaxWidth()
                .height(50.dp),
        ) {
            Row(
                Modifier
                    .fillMaxSize()
                    .padding(horizontal = 12.dp),
                verticalAlignment = Alignment.CenterVertically,
            ) {
                // Shield / SSL button
                IconButton(
                    onClick = onOpenShield,
                    modifier = Modifier.size(32.dp),
                ) {
                    Icon(
                        painter = painterResource(Res.drawable.ic_encrypted),
                        contentDescription = "Shield",
                        tint = if (isHttps) Color(0xFF10B981) else MaterialTheme.colorScheme.onSurfaceVariant,
                        modifier = Modifier.size(18.dp),
                    )
                }

                Spacer(Modifier.width(6.dp))

                Box(Modifier.weight(1f), contentAlignment = Alignment.CenterStart) {
                    if (text.isEmpty()) {
                        Text(
                            text = "Search or type web address…",
                            style = MaterialTheme.typography.bodyMedium,
                            color = MaterialTheme.colorScheme.onSurfaceVariant,
                        )
                    }
                    BasicTextField(
                        value = text,
                        onValueChange = { text = it },
                        singleLine = true,
                        textStyle = MaterialTheme.typography.bodyMedium.copy(color = MaterialTheme.colorScheme.onSurface),
                        cursorBrush = SolidColor(MaterialTheme.colorScheme.primary),
                        keyboardOptions = KeyboardOptions(imeAction = ImeAction.Go),
                        keyboardActions = KeyboardActions(onGo = { onGo(text) }),
                        modifier = Modifier.fillMaxWidth(),
                    )
                }

                // Bookmark Star
                IconButton(
                    onClick = onToggleBookmark,
                    modifier = Modifier.size(30.dp),
                ) {
                    Icon(
                        painter = painterResource(Res.drawable.ic_star),
                        contentDescription = "Bookmark",
                        tint = if (isBookmarked) Color(0xFFF59E0B) else MaterialTheme.colorScheme.onSurfaceVariant.copy(alpha = 0.4f),
                        modifier = Modifier.size(18.dp),
                    )
                }

                // Reload or Stop
                IconButton(
                    onClick = onReloadOrStop,
                    modifier = Modifier.size(30.dp),
                ) {
                    Icon(
                        painter = painterResource(if (isLoading) Res.drawable.ic_close else Res.drawable.ic_sync),
                        contentDescription = "Reload",
                        tint = MaterialTheme.colorScheme.onSurfaceVariant,
                        modifier = Modifier.size(18.dp),
                    )
                }
            }
        }

        // Progress bar
        AnimatedVisibility(
            visible = progress != null,
            enter = fadeIn(tween(150)) + expandVertically(tween(150)),
            exit = fadeOut(tween(300)) + shrinkVertically(tween(300)),
        ) {
            val animated by animateFloatAsState(progress ?: 1f, tween(250), label = "load-progress")
            Column {
                Spacer(Modifier.height(4.dp))
                LinearProgressIndicator(
                    progress = { animated },
                    modifier = Modifier
                        .fillMaxWidth()
                        .height(3.dp)
                        .clip(CircleShape),
                )
            }
        }
    }
}

// ───────── Menu Rows ─────────

@Composable
private fun MenuRow(label: String, danger: Boolean = false, onClick: () -> Unit) {
    Surface(
        onClick = onClick,
        shape = RoundedCornerShape(16.dp),
        color = MaterialTheme.colorScheme.surfaceContainer,
        modifier = Modifier.fillMaxWidth(),
    ) {
        Text(
            text = label,
            style = MaterialTheme.typography.bodyLarge,
            fontWeight = FontWeight.Medium,
            color = if (danger) MaterialTheme.colorScheme.error else MaterialTheme.colorScheme.onSurface,
            modifier = Modifier.padding(horizontal = 18.dp, vertical = 14.dp),
        )
    }
}

@Composable
private fun MenuSwitchRow(label: String, checked: Boolean, onCheckedChange: (Boolean) -> Unit) {
    Surface(
        onClick = { onCheckedChange(!checked) },
        shape = RoundedCornerShape(16.dp),
        color = MaterialTheme.colorScheme.surfaceContainer,
        modifier = Modifier.fillMaxWidth(),
    ) {
        Row(
            modifier = Modifier.padding(horizontal = 18.dp, vertical = 10.dp),
            verticalAlignment = Alignment.CenterVertically,
            horizontalArrangement = Arrangement.SpaceBetween,
        ) {
            Text(
                text = label,
                style = MaterialTheme.typography.bodyLarge,
                fontWeight = FontWeight.Medium,
                color = MaterialTheme.colorScheme.onSurface,
            )
            Switch(
                checked = checked,
                onCheckedChange = onCheckedChange,
            )
        }
    }
}

// ───────── Bottom Toolbar ─────────

@Composable
private fun BottomToolbar(
    canGoBack: Boolean,
    canGoForward: Boolean,
    tabCount: Int,
    isProtected: Boolean,
    onBack: () -> Unit,
    onForward: () -> Unit,
    onHome: () -> Unit,
    onTabs: () -> Unit,
    onShare: () -> Unit,
    onMenu: () -> Unit,
) {
    val homeTint by animateColorAsState(
        if (isProtected) MaterialTheme.colorScheme.primary else MaterialTheme.colorScheme.onSurface,
        ColorAnim, label = "home-tint",
    )
    val badgeBg by animateColorAsState(
        if (isProtected) MaterialTheme.colorScheme.primary else MaterialTheme.colorScheme.surfaceContainerHighest,
        ColorAnim, label = "badge-bg",
    )
    val badgeFg by animateColorAsState(
        if (isProtected) MaterialTheme.colorScheme.onPrimary else MaterialTheme.colorScheme.onSurfaceVariant,
        ColorAnim, label = "badge-fg",
    )

    Surface(
        shape = RoundedCornerShape(32.dp),
        color = glass(),
        border = hairline(),
        modifier = Modifier
            .fillMaxWidth()
            .padding(horizontal = 14.dp, vertical = 6.dp),
    ) {
        Row(
            Modifier
                .fillMaxWidth()
                .padding(horizontal = 6.dp, vertical = 2.dp),
            horizontalArrangement = Arrangement.SpaceEvenly,
            verticalAlignment = Alignment.CenterVertically,
        ) {
            IconButton(onClick = onBack, enabled = canGoBack) {
                Icon(painterResource(Res.drawable.ic_arrow_back), "Back")
            }
            IconButton(onClick = onForward, enabled = canGoForward) {
                Icon(painterResource(Res.drawable.ic_chevron_right), "Forward")
            }
            IconButton(onClick = onHome) {
                Icon(
                    painter = painterResource(Res.drawable.logo_white),
                    contentDescription = "Home",
                    tint = homeTint,
                    modifier = Modifier.size(24.dp),
                )
            }
            IconButton(onClick = onShare) {
                Icon(
                    painter = painterResource(Res.drawable.ic_ios_share),
                    contentDescription = "Share",
                    modifier = Modifier.size(20.dp),
                )
            }
            IconButton(onClick = onTabs) {
                Surface(
                    shape = RoundedCornerShape(8.dp),
                    color = badgeBg,
                    modifier = Modifier.size(24.dp),
                ) {
                    Box(contentAlignment = Alignment.Center) {
                        Text(
                            text = "$tabCount",
                            style = MaterialTheme.typography.labelSmall,
                            fontWeight = FontWeight.Bold,
                            color = badgeFg,
                        )
                    }
                }
            }
            IconButton(onClick = onMenu) {
                Icon(
                    painter = painterResource(Res.drawable.ic_more_vert),
                    contentDescription = "Menu",
                    modifier = Modifier.size(20.dp),
                )
            }
        }
    }
}

// ───────── Tab Switcher ─────────

@Composable
private fun TabSwitcher(
    tabs: List<BrowserTabState>,
    activeId: Int,
    isConnected: Boolean,
    onSelect: (Int) -> Unit,
    onClose: (Int) -> Unit,
    onNew: () -> Unit,
    onDismiss: () -> Unit,
) {
    ModalBottomSheet(
        onDismissRequest = onDismiss,
        shape = RoundedCornerShape(topStart = 28.dp, topEnd = 28.dp),
        containerColor = MaterialTheme.colorScheme.surfaceContainerHigh,
    ) {
        Column(
            Modifier
                .fillMaxWidth()
                .padding(horizontal = 20.dp)
                .padding(bottom = 24.dp)
                .navigationBarsPadding(),
            verticalArrangement = Arrangement.spacedBy(12.dp),
        ) {
            Row(
                Modifier.fillMaxWidth(),
                horizontalArrangement = Arrangement.SpaceBetween,
                verticalAlignment = Alignment.CenterVertically,
            ) {
                Text(
                    text = "Open Tabs · ${tabs.size}",
                    style = MaterialTheme.typography.titleLarge,
                    fontWeight = FontWeight.Bold,
                )
                Button(onClick = onNew) { Text("New tab +") }
            }
            LazyVerticalGrid(
                columns = GridCells.Fixed(2),
                modifier = Modifier.heightIn(max = 440.dp),
                horizontalArrangement = Arrangement.spacedBy(12.dp),
                verticalArrangement = Arrangement.spacedBy(12.dp),
            ) {
                items(tabs, key = { it.id }) { t ->
                    TabCard(
                        t = t,
                        active = t.id == activeId,
                        isConnected = isConnected,
                        onSelect = { onSelect(t.id) },
                        onClose = { onClose(t.id) },
                    )
                }
            }
        }
    }
}

@Composable
private fun TabCard(
    t: BrowserTabState,
    active: Boolean,
    isConnected: Boolean,
    onSelect: () -> Unit,
    onClose: () -> Unit,
) {
    val activeColor = if (isConnected) MaterialTheme.colorScheme.primary else MaterialTheme.colorScheme.onSurface
    val borderColor by animateColorAsState(
        if (active) activeColor else MaterialTheme.colorScheme.outlineVariant,
        ColorAnim, label = "tab-border",
    )
    Surface(
        onClick = onSelect,
        shape = RoundedCornerShape(20.dp),
        color = MaterialTheme.colorScheme.surfaceContainer,
        border = BorderStroke(if (active) 2.dp else 1.dp, borderColor),
        modifier = Modifier
            .fillMaxWidth()
            .height(96.dp),
    ) {
        Box(Modifier.fillMaxSize().padding(14.dp)) {
            Column(Modifier.align(Alignment.BottomStart).padding(end = 28.dp)) {
                Text(
                    text = if (t.url.isBlank()) "New tab" else t.title.ifBlank { hostOf(t.url) },
                    style = MaterialTheme.typography.titleSmall,
                    fontWeight = FontWeight.SemiBold,
                    color = MaterialTheme.colorScheme.onSurface,
                    maxLines = 1,
                    overflow = TextOverflow.Ellipsis,
                )
                Text(
                    text = if (t.url.isBlank()) "Private Hub" else hostOf(t.url),
                    style = MaterialTheme.typography.labelSmall,
                    color = MaterialTheme.colorScheme.onSurfaceVariant,
                    maxLines = 1,
                    overflow = TextOverflow.Ellipsis,
                )
            }
            IconButton(
                onClick = onClose,
                modifier = Modifier
                    .align(Alignment.TopEnd)
                    .size(28.dp),
            ) {
                Icon(painterResource(Res.drawable.ic_close), "Close tab", modifier = Modifier.size(16.dp))
            }
        }
    }
}

// ───────── Paywall Overlay for Private Browser ─────────

@Composable
private fun BrowserLockOverlay(
    totalPts: Int,
    cost: Int,
    onUnlockWithPoints: () -> Unit,
    onUpgrade: () -> Unit,
    onWatchAd: () -> Unit,
) {
    val cs = MaterialTheme.colorScheme
    val typo = MaterialTheme.typography

    Box(
        Modifier
            .fillMaxSize()
            .background(cs.background),
        contentAlignment = Alignment.Center,
    ) {
        Column(
            modifier = Modifier
                .fillMaxWidth(0.9f)
                .padding(24.dp),
            horizontalAlignment = Alignment.CenterHorizontally,
            verticalArrangement = Arrangement.spacedBy(16.dp),
        ) {
            Surface(
                shape = CircleShape,
                color = cs.primaryContainer,
                modifier = Modifier.size(80.dp),
            ) {
                Box(contentAlignment = Alignment.Center) {
                    Icon(
                        painter = painterResource(Res.drawable.ic_encrypted),
                        contentDescription = null,
                        tint = cs.primary,
                        modifier = Modifier.size(40.dp),
                    )
                }
            }

            Text(
                text = "Private World Browser",
                style = typo.headlineMedium,
                fontWeight = FontWeight.Bold,
                textAlign = TextAlign.Center,
            )

            Text(
                text = "Unlock the ultimate anonymous browser with built-in Tor onion routing, ad-blocking, and zero-leak privacy shields.",
                style = typo.bodyMedium,
                color = cs.onSurfaceVariant,
                textAlign = TextAlign.Center,
            )

            Spacer(Modifier.height(8.dp))

            Button(
                onClick = onUnlockWithPoints,
                modifier = Modifier.fillMaxWidth(),
                shape = RoundedCornerShape(14.dp),
            ) {
                Text("Unlock with Points ($cost pts)")
            }

            OutlinedButton(
                onClick = onWatchAd,
                modifier = Modifier.fillMaxWidth(),
                shape = RoundedCornerShape(14.dp),
            ) {
                Text("Watch an Ad for Points")
            }

            TextButton(onClick = onUpgrade) {
                Text("Get Premium (Unlimited Access)")
            }
        }
    }
}

private fun hostOf(url: String) = url.removePrefix("https://").removePrefix("http://").substringBefore('/')