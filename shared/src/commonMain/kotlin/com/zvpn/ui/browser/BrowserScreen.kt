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
private fun hairline(color: Color = MaterialTheme.colorScheme.outlineVariant.copy(alpha = 0.35f)): BorderStroke =
    BorderStroke(1.dp, color)

@Composable
private fun Reveal(index: Int, content: @Composable () -> Unit) {
    val progress = remember { Animatable(0f) }
    LaunchedEffect(Unit) {
        delay(index * 50L)
        progress.animateTo(1f, tween(380, easing = FastOutSlowInEasing))
    }
    Box(
        Modifier.graphicsLayer {
            alpha = progress.value
            translationY = (1f - progress.value) * 16.dp.toPx()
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
                // ── Address Bar (Shown only during active web page navigation) ───
                AnimatedVisibility(
                    visible = tab.url.isNotBlank(),
                    enter = expandVertically(tween(300)) + fadeIn(tween(300)),
                    exit = shrinkVertically(tween(200)) + fadeOut(tween(150)),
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

                // ── Navigation Toolbar (Shown ONLY during active web browsing) ──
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
                verticalArrangement = Arrangement.spacedBy(10.dp),
            ) {
                Text(
                    text = "Browser Options",
                    style = MaterialTheme.typography.titleLarge,
                    fontWeight = FontWeight.Bold,
                    color = MaterialTheme.colorScheme.onSurface,
                    modifier = Modifier.padding(bottom = 4.dp),
                )

                // Quick Action Bar
                Row(
                    modifier = Modifier.fillMaxWidth(),
                    horizontalArrangement = Arrangement.SpaceBetween,
                ) {
                    val open = tab.url.isNotBlank()
                    QuickActionButton(
                        icon = if (tab.loading) Res.drawable.ic_close else Res.drawable.ic_sync,
                        label = if (tab.loading) "Stop" else "Reload",
                        enabled = open,
                        onClick = { controller.reloadOrStop(); showMenu = false },
                    )
                    QuickActionButton(
                        icon = Res.drawable.ic_star,
                        label = if (controller.isBookmarked) "Saved" else "Bookmark",
                        enabled = open,
                        onClick = { controller.toggleBookmark(); showMenu = false },
                    )
                    QuickActionButton(
                        icon = Res.drawable.ic_ios_share,
                        label = "Share",
                        enabled = open,
                        onClick = { platform.shareText(tab.url); showMenu = false },
                    )
                    QuickActionButton(
                        icon = Res.drawable.ic_encrypted,
                        label = "Shield",
                        enabled = true,
                        onClick = { showMenu = false; showShieldSheet = true },
                    )
                }

                HorizontalDivider(color = MaterialTheme.colorScheme.outlineVariant.copy(alpha = 0.3f))

                MenuSwitchRow("Desktop Site", checked = controller.desktopMode, onCheckedChange = { controller.toggleDesktopMode() })
                MenuSwitchRow("JavaScript", checked = controller.javaScriptEnabled, onCheckedChange = { controller.toggleJavaScript() })

                // Text Zoom Level
                Row(
                    modifier = Modifier
                        .fillMaxWidth()
                        .clip(RoundedCornerShape(16.dp))
                        .background(MaterialTheme.colorScheme.surfaceContainer)
                        .padding(horizontal = 16.dp, vertical = 10.dp),
                    verticalAlignment = Alignment.CenterVertically,
                    horizontalArrangement = Arrangement.SpaceBetween,
                ) {
                    Text("Text Zoom", style = MaterialTheme.typography.bodyMedium, fontWeight = FontWeight.Medium, color = MaterialTheme.colorScheme.onSurface)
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
                MenuRow("Clear Browsing Data", danger = true) {
                    controller.clearAll()
                    platform.toast("Browsing data cleared")
                    showMenu = false
                }
            }
        }
    }

    // ── Bookmarks & History Library Sheet ────────────────────────────────────
    library?.let { initialKind ->
        var currentTab by remember { mutableIntStateOf(initialKind) }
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
                            text = if (isBm) "No saved bookmarks" else "No browsing history",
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
                                            color = MaterialTheme.colorScheme.onSurface,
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

// ───────── Quick Action Button ─────────

@Composable
private fun QuickActionButton(
    icon: org.jetbrains.compose.resources.DrawableResource,
    label: String,
    enabled: Boolean,
    onClick: () -> Unit,
) {
    Surface(
        onClick = onClick,
        enabled = enabled,
        shape = RoundedCornerShape(14.dp),
        color = MaterialTheme.colorScheme.surfaceContainer,
        modifier = Modifier.size(72.dp),
    ) {
        Column(
            Modifier.fillMaxSize(),
            horizontalAlignment = Alignment.CenterHorizontally,
            verticalArrangement = Arrangement.Center,
        ) {
            Icon(
                painter = painterResource(icon),
                contentDescription = label,
                tint = if (enabled) MaterialTheme.colorScheme.onSurface else MaterialTheme.colorScheme.onSurfaceVariant.copy(alpha = 0.4f),
                modifier = Modifier.size(20.dp),
            )
            Spacer(Modifier.height(4.dp))
            Text(
                text = label,
                style = MaterialTheme.typography.labelSmall,
                color = if (enabled) MaterialTheme.colorScheme.onSurface else MaterialTheme.colorScheme.onSurfaceVariant.copy(alpha = 0.4f),
                maxLines = 1,
            )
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
                        color = MaterialTheme.colorScheme.onSurface,
                    )
                    Text(
                        text = "Real-time anti-surveillance & tracker isolation",
                        style = MaterialTheme.typography.bodySmall,
                        color = MaterialTheme.colorScheme.onSurfaceVariant,
                    )
                }
                Surface(
                    shape = CircleShape,
                    color = MaterialTheme.colorScheme.primaryContainer,
                ) {
                    Text(
                        text = "PROTECTED",
                        style = MaterialTheme.typography.labelSmall,
                        fontWeight = FontWeight.Bold,
                        color = MaterialTheme.colorScheme.onPrimaryContainer,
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
                            color = MaterialTheme.colorScheme.primary,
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
                            text = "Shielded",
                            style = MaterialTheme.typography.titleMedium,
                            fontWeight = FontWeight.Bold,
                            color = MaterialTheme.colorScheme.primary,
                        )
                        Text("DNS Protection", style = MaterialTheme.typography.labelSmall, color = MaterialTheme.colorScheme.onSurfaceVariant)
                    }
                }
            }

            // Security controls
            Column(
                modifier = Modifier
                    .fillMaxWidth()
                    .clip(RoundedCornerShape(18.dp))
                    .background(MaterialTheme.colorScheme.surfaceContainer)
                    .padding(14.dp),
                verticalArrangement = Arrangement.spacedBy(8.dp),
            ) {
                Text(
                    text = "Security Controls",
                    style = MaterialTheme.typography.titleSmall,
                    fontWeight = FontWeight.Bold,
                    color = MaterialTheme.colorScheme.primary,
                )
                MenuSwitchRow(
                    label = "HTTPS Strict Mode (Auto-Upgrade)",
                    checked = httpsStrict,
                    onCheckedChange = { BrowserDataManager.setHttpsStrict(it) },
                )
            }

            Button(
                onClick = {
                    controller.clearAll()
                    platform.toast("All cookies, cache & web storage cleared")
                    onDismiss()
                },
                colors = ButtonDefaults.buttonColors(containerColor = MaterialTheme.colorScheme.error),
                shape = RoundedCornerShape(12.dp),
                modifier = Modifier.fillMaxWidth(),
            ) {
                Text("Clear All Browsing Data")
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
    val primaryColor = MaterialTheme.colorScheme.primary
    Canvas(Modifier.fillMaxSize()) {
        val w = size.width
        val h = size.height
        val center = Offset(w / 2f, h * 0.22f)
        val ringCount = 4
        val p0 = pulse
        for (i in 0 until ringCount) {
            val p = (p0 + i.toFloat() / ringCount) % 1f
            drawCircle(
                color = primaryColor.copy(alpha = 0.22f * (1f - p) * level),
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
            .padding(horizontal = 18.dp)
            .padding(top = 8.dp, bottom = 24.dp),
        verticalArrangement = Arrangement.spacedBy(16.dp),
    ) {
        // ── 1. Header & Dual Routing Mode Switcher ─────────────────────────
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

                Spacer(Modifier.height(8.dp))

                Text(
                    text = if (isTorMode) {
                        when {
                            isTorConnected -> "Tor Circuit Connected"
                            isTorConnecting -> "Establishing Tor Circuit (${controller.torProgress}%)"
                            else -> "Tor Disconnected"
                        }
                    } else {
                        "Direct VPN Connection"
                    },
                    style = MaterialTheme.typography.titleMedium,
                    fontWeight = FontWeight.Bold,
                    color = MaterialTheme.colorScheme.primary,
                )

                Spacer(Modifier.height(2.dp))

                Text(
                    text = if (isTorMode) "Multi-hop onion routing via Tor network" else "Standard browser routing via active VPN",
                    style = MaterialTheme.typography.bodySmall,
                    color = MaterialTheme.colorScheme.onSurfaceVariant,
                    textAlign = TextAlign.Center,
                )

                Spacer(Modifier.height(12.dp))

                // Dual Routing Switcher Pill
                Surface(
                    shape = RoundedCornerShape(20.dp),
                    color = MaterialTheme.colorScheme.surfaceContainerHigh,
                    border = hairline(),
                ) {
                    Row(
                        modifier = Modifier.padding(4.dp),
                        horizontalArrangement = Arrangement.spacedBy(6.dp),
                    ) {
                        FilterChip(
                            selected = isTorMode,
                            onClick = { controller.setRoutingMode(BrowserRoutingMode.TorOnion) },
                            label = { Text("Tor Onion", fontWeight = FontWeight.Bold) },
                            shape = RoundedCornerShape(14.dp),
                        )
                        FilterChip(
                            selected = !isTorMode,
                            onClick = { controller.setRoutingMode(BrowserRoutingMode.VpnDirect) },
                            label = { Text("VPN Direct", fontWeight = FontWeight.Bold) },
                            shape = RoundedCornerShape(14.dp),
                        )
                    }
                }
            }
        }

        // ── 2. Omnibox Search Bar & Search Engine Selector ───────────────────
        Reveal(1) {
            Column(verticalArrangement = Arrangement.spacedBy(8.dp)) {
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
                            shape = RoundedCornerShape(12.dp),
                            color = if (isSel) MaterialTheme.colorScheme.primaryContainer else MaterialTheme.colorScheme.surfaceContainer,
                            border = BorderStroke(1.dp, if (isSel) MaterialTheme.colorScheme.primary else MaterialTheme.colorScheme.outlineVariant.copy(alpha = 0.2f)),
                            modifier = Modifier
                                .clip(RoundedCornerShape(12.dp))
                                .clickable { controller.setSearchEngine(se) },
                        ) {
                            Row(
                                modifier = Modifier.padding(horizontal = 12.dp, vertical = 6.dp),
                                verticalAlignment = Alignment.CenterVertically,
                            ) {
                                Text(
                                    text = se.name,
                                    style = MaterialTheme.typography.labelMedium,
                                    fontWeight = if (isSel) FontWeight.Bold else FontWeight.Medium,
                                    color = if (isSel) MaterialTheme.colorScheme.onPrimaryContainer else MaterialTheme.colorScheme.onSurface,
                                )
                            }
                        }
                    }
                }
            }
        }

        // ── 3. Quick Access Directory Grid (4 Columns) ─────────────────────
        Reveal(2) {
            Column(verticalArrangement = Arrangement.spacedBy(10.dp)) {
                Text(
                    text = "Quick Access Directory",
                    style = MaterialTheme.typography.titleMedium,
                    fontWeight = FontWeight.Bold,
                    color = MaterialTheme.colorScheme.onSurface,
                )

                BrowserDataManager.CURATED_QUICK_TILES.chunked(4).forEach { rowTiles ->
                    Row(Modifier.fillMaxWidth(), horizontalArrangement = Arrangement.spacedBy(8.dp)) {
                        rowTiles.forEach { tile ->
                            GlobalSiteTile(
                                tile = tile,
                                onClick = { onOpen(tile.url) },
                                modifier = Modifier.weight(1f),
                            )
                        }
                        repeat(4 - rowTiles.size) { Spacer(Modifier.weight(1f)) }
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

// ───────── Global Site Tile (Compact 4-Col Card) ─────────

@Composable
private fun GlobalSiteTile(
    tile: QuickAccessTile,
    onClick: () -> Unit,
    modifier: Modifier = Modifier,
) {
    Surface(
        onClick = onClick,
        shape = RoundedCornerShape(16.dp),
        color = MaterialTheme.colorScheme.surfaceContainerHigh,
        border = hairline(),
        modifier = modifier.height(86.dp),
    ) {
        Column(
            Modifier
                .fillMaxSize()
                .padding(horizontal = 4.dp, vertical = 6.dp),
            horizontalAlignment = Alignment.CenterHorizontally,
            verticalArrangement = Arrangement.Center,
        ) {
            Surface(
                shape = CircleShape,
                color = MaterialTheme.colorScheme.surfaceContainerHighest,
                modifier = Modifier.size(32.dp),
            ) {
                Box(contentAlignment = Alignment.Center) {
                    Icon(
                        painter = painterResource(Res.drawable.ic_public),
                        contentDescription = tile.title,
                        tint = MaterialTheme.colorScheme.primary,
                        modifier = Modifier.size(16.dp),
                    )
                }
            }
            Spacer(Modifier.height(4.dp))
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
                fontSize = 11.sp,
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
            .size(124.dp)
            .drawBehind {
                if (glow > 0.01f) {
                    drawCircle(
                        brush = Brush.radialGradient(
                            colors = listOf(accent.copy(alpha = 0.35f * glow * (0.6f + 0.4f * breath)), Color.Transparent),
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
            modifier = Modifier.size(96.dp),
        ) {
            Box(contentAlignment = Alignment.Center) {
                MorphingBlob(
                    progress = if (isConnected) 1f else 0f,
                    brush = if (isConnected) Brush.linearGradient(listOf(accent, accent.copy(alpha = 0.7f))) else ZGradients.idle,
                    modifier = Modifier.size(90.dp),
                ) {
                    if (isConnecting) {
                        CircularProgressIndicator(
                            color = MaterialTheme.colorScheme.onPrimary,
                            strokeWidth = 3.dp,
                            modifier = Modifier.size(30.dp),
                        )
                    } else {
                        Icon(
                            painter = painterResource(Res.drawable.logo_white),
                            contentDescription = "Browser status",
                            tint = Color.White,
                            modifier = Modifier.size(30.dp),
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
        color = cs.surfaceContainerHigh,
        border = hairline(cs.primary.copy(alpha = 0.35f)),
        modifier = Modifier
            .fillMaxWidth()
            .height(52.dp),
    ) {
        Row(
            Modifier
                .fillMaxSize()
                .padding(start = 14.dp, end = 6.dp),
            verticalAlignment = Alignment.CenterVertically,
        ) {
            Icon(
                painter = painterResource(Res.drawable.ic_search),
                contentDescription = "Search",
                tint = cs.onSurfaceVariant,
                modifier = Modifier.size(18.dp),
            )
            Spacer(Modifier.width(10.dp))
            Box(Modifier.weight(1f), contentAlignment = Alignment.CenterStart) {
                if (text.isEmpty()) {
                    Text(
                        text = "Search via ${searchEngine.name} or type URL…",
                        style = MaterialTheme.typography.bodyMedium,
                        color = cs.onSurfaceVariant,
                        maxLines = 1,
                        overflow = TextOverflow.Ellipsis,
                    )
                }
                BasicTextField(
                    value = text,
                    onValueChange = { text = it },
                    singleLine = true,
                    textStyle = MaterialTheme.typography.bodyMedium.copy(color = cs.onSurface),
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
                modifier = Modifier.size(40.dp),
            ) {
                Box(contentAlignment = Alignment.Center) {
                    Icon(
                        painter = painterResource(Res.drawable.ic_chevron_right),
                        contentDescription = "Go",
                        tint = iconColor,
                        modifier = Modifier.size(20.dp),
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
    val trackers = p.trackersBlocked ?: 0

    Surface(
        onClick = onCardClick,
        shape = RoundedCornerShape(20.dp),
        color = MaterialTheme.colorScheme.surfaceContainerHigh,
        border = hairline(),
        modifier = Modifier.fillMaxWidth(),
    ) {
        Column(Modifier.padding(16.dp), verticalArrangement = Arrangement.spacedBy(10.dp)) {
            Row(verticalAlignment = Alignment.CenterVertically) {
                Column(Modifier.weight(1f)) {
                    Text(
                        text = "Privacy Telemetry",
                        style = MaterialTheme.typography.titleMedium,
                        fontWeight = FontWeight.Bold,
                        color = MaterialTheme.colorScheme.onSurface,
                    )
                    Text(
                        text = "Real-time protection & DNS shielding",
                        style = MaterialTheme.typography.labelMedium,
                        color = MaterialTheme.colorScheme.primary,
                    )
                }
                Surface(
                    shape = CircleShape,
                    color = MaterialTheme.colorScheme.primaryContainer,
                ) {
                    Text(
                        text = "$trackers Trackers Blocked",
                        style = MaterialTheme.typography.labelMedium,
                        fontWeight = FontWeight.Bold,
                        color = MaterialTheme.colorScheme.onPrimaryContainer,
                        modifier = Modifier.padding(horizontal = 10.dp, vertical = 4.dp),
                    )
                }
            }
            HorizontalDivider(color = MaterialTheme.colorScheme.outlineVariant.copy(alpha = 0.35f))
            StatusRow("Encrypted Routing", isConnected, "Active", "Standby")
            StatusRow("DNS Protection", true, "Shielded", "Off")
            StatusRow("Tracker Isolation", trackers > 0, "$trackers blocked", "Active")
        }
    }
}

@Composable
private fun StatusRow(label: String, ok: Boolean, okText: String, offText: String) {
    val dot by animateColorAsState(
        if (ok) MaterialTheme.colorScheme.primary else MaterialTheme.colorScheme.outline,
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
            Spacer(Modifier.width(6.dp))
            Text(
                text = if (ok) okText else offText,
                style = MaterialTheme.typography.labelMedium,
                fontWeight = FontWeight.Bold,
                color = if (ok) MaterialTheme.colorScheme.primary else MaterialTheme.colorScheme.onSurfaceVariant,
            )
        }
    }
}

// ───────── Modern Address Bar ─────────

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
    var text by remember(url) { mutableStateOf(url) }
    val isHttps = url.startsWith("https://") || url.contains(".onion")

    Column(
        Modifier
            .fillMaxWidth()
            .padding(horizontal = 14.dp, vertical = 6.dp),
    ) {
        Surface(
            shape = RoundedCornerShape(26.dp),
            color = MaterialTheme.colorScheme.surfaceContainerHigh,
            border = BorderStroke(1.2.dp, if (isHttps) MaterialTheme.colorScheme.primary.copy(alpha = 0.6f) else MaterialTheme.colorScheme.outlineVariant),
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
                        tint = if (isHttps) MaterialTheme.colorScheme.primary else MaterialTheme.colorScheme.onSurfaceVariant,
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
                        tint = if (isBookmarked) MaterialTheme.colorScheme.primary else MaterialTheme.colorScheme.onSurfaceVariant.copy(alpha = 0.4f),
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
                        tint = MaterialTheme.colorScheme.onSurface,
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
                    color = MaterialTheme.colorScheme.primary,
                    trackColor = MaterialTheme.colorScheme.outlineVariant.copy(alpha = 0.2f),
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
    val cs = MaterialTheme.colorScheme
    val homeTint by animateColorAsState(
        if (isProtected) cs.primary else cs.onSurface,
        ColorAnim, label = "home-tint",
    )
    val badgeBg by animateColorAsState(
        if (isProtected) cs.primary else cs.surfaceContainerHighest,
        ColorAnim, label = "badge-bg",
    )
    val badgeFg by animateColorAsState(
        if (isProtected) cs.onPrimary else cs.onSurfaceVariant,
        ColorAnim, label = "badge-fg",
    )

    Surface(
        shape = RoundedCornerShape(32.dp),
        color = cs.surfaceContainerHigh,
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
            IconButton(onClick = onBack, enabled = canGoBack, modifier = Modifier.size(40.dp)) {
                Icon(painterResource(Res.drawable.ic_arrow_back), "Back", tint = cs.onSurface, modifier = Modifier.size(20.dp))
            }
            IconButton(onClick = onForward, enabled = canGoForward, modifier = Modifier.size(40.dp)) {
                Icon(painterResource(Res.drawable.ic_chevron_right), "Forward", tint = cs.onSurface, modifier = Modifier.size(20.dp))
            }
            IconButton(onClick = onHome, modifier = Modifier.size(40.dp)) {
                Icon(
                    painter = painterResource(Res.drawable.ic_home),
                    contentDescription = "Home",
                    tint = homeTint,
                    modifier = Modifier.size(20.dp),
                )
            }
            IconButton(onClick = onShare, modifier = Modifier.size(40.dp)) {
                Icon(
                    painter = painterResource(Res.drawable.ic_ios_share),
                    contentDescription = "Share",
                    tint = cs.onSurface,
                    modifier = Modifier.size(20.dp),
                )
            }
            IconButton(onClick = onTabs, modifier = Modifier.size(40.dp)) {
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
            IconButton(onClick = onMenu, modifier = Modifier.size(40.dp)) {
                Icon(
                    painter = painterResource(Res.drawable.ic_more_vert),
                    contentDescription = "Menu",
                    tint = cs.onSurface,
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
    onSelect: (Int) -> Unit,
    onClose: (Int) -> Unit,
    onNew: () -> Unit,
    onDismiss: () -> Unit,
) {
    val cs = MaterialTheme.colorScheme
    ModalBottomSheet(
        onDismissRequest = onDismiss,
        shape = RoundedCornerShape(topStart = 28.dp, topEnd = 28.dp),
        containerColor = cs.surfaceContainerHigh,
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
                    color = cs.onSurface,
                )
                Button(
                    onClick = onNew,
                    colors = ButtonDefaults.buttonColors(containerColor = cs.primary, contentColor = cs.onPrimary)
                ) { Text("New Tab +", fontWeight = FontWeight.Bold) }
            }
            LazyVerticalGrid(
                columns = GridCells.Fixed(2),
                modifier = Modifier.heightIn(max = 440.dp),
                horizontalArrangement = Arrangement.spacedBy(12.dp),
                verticalArrangement = Arrangement.spacedBy(12.dp),
            ) {
                items(tabs) { t ->
                    val isSel = t.id == activeId
                    Surface(
                        onClick = { onSelect(t.id) },
                        shape = RoundedCornerShape(18.dp),
                        color = if (isSel) cs.primaryContainer else cs.surfaceContainer,
                        border = BorderStroke(1.5.dp, if (isSel) cs.primary else cs.outlineVariant.copy(alpha = 0.2f)),
                        modifier = Modifier.height(110.dp),
                    ) {
                        Box(Modifier.fillMaxSize().padding(12.dp)) {
                            Column(Modifier.align(Alignment.TopStart).padding(end = 28.dp)) {
                                Text(
                                    text = t.title.ifBlank { if (t.url.isBlank()) "New Tab" else hostOf(t.url) },
                                    style = MaterialTheme.typography.titleSmall,
                                    fontWeight = FontWeight.Bold,
                                    color = if (isSel) cs.onPrimaryContainer else cs.onSurface,
                                    maxLines = 2,
                                    overflow = TextOverflow.Ellipsis,
                                )
                                Spacer(Modifier.height(4.dp))
                                Text(
                                    text = t.url.ifBlank { "Search or type URL" },
                                    style = MaterialTheme.typography.labelSmall,
                                    color = cs.onSurfaceVariant,
                                    maxLines = 1,
                                    overflow = TextOverflow.Ellipsis,
                                )
                            }
                            IconButton(
                                onClick = { onClose(t.id) },
                                modifier = Modifier
                                    .align(Alignment.TopEnd)
                                    .size(24.dp),
                            ) {
                                Icon(
                                    painter = painterResource(Res.drawable.ic_close),
                                    contentDescription = "Close tab",
                                    tint = cs.onSurfaceVariant,
                                    modifier = Modifier.size(14.dp),
                                )
                            }
                        }
                    }
                }
            }
        }
    }
}

// ───────── Browser Lock Overlay ─────────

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
        Surface(
            shape = CircleShape,
            color = cs.primary.copy(alpha = 0.15f),
            modifier = Modifier.size(84.dp),
        ) {
            Box(contentAlignment = Alignment.Center) {
                Icon(
                    painter = painterResource(Res.drawable.ic_lock),
                    contentDescription = "Lock",
                    tint = cs.primary,
                    modifier = Modifier.size(40.dp),
                )
            }
        }

        Spacer(Modifier.height(20.dp))

        Text(
            text = "Unlock Stealth Browser",
            style = MaterialTheme.typography.headlineSmall,
            fontWeight = FontWeight.Bold,
            color = cs.onSurface,
        )

        Spacer(Modifier.height(8.dp))

        Text(
            text = "Access encrypted Tor onion routing, tracker isolation, and ad-blocking.",
            style = MaterialTheme.typography.bodyMedium,
            color = cs.onSurfaceVariant,
            textAlign = TextAlign.Center,
        )

        Spacer(Modifier.height(24.dp))

        if (totalPts >= cost) {
            Button(
                onClick = onUnlockWithPoints,
                shape = RoundedCornerShape(16.dp),
                colors = ButtonDefaults.buttonColors(containerColor = cs.primary, contentColor = cs.onPrimary),
                modifier = Modifier.fillMaxWidth(),
            ) {
                Text("Unlock Browser ($cost Points)", fontWeight = FontWeight.Bold)
            }
            Spacer(Modifier.height(10.dp))
        }

        Button(
            onClick = onWatchAd,
            shape = RoundedCornerShape(16.dp),
            colors = ButtonDefaults.buttonColors(containerColor = cs.surfaceContainerHigh, contentColor = cs.onSurface),
            modifier = Modifier.fillMaxWidth(),
        ) {
            Text("Earn Points via Ad", fontWeight = FontWeight.SemiBold)
        }

        Spacer(Modifier.height(10.dp))

        TextButton(onClick = onUpgrade) {
            Text("Upgrade to Premium for Unlimited Access", color = cs.primary)
        }
    }
}

private fun hostOf(url: String) = url.removePrefix("https://").removePrefix("http://").substringBefore('/')
