@file:OptIn(androidx.compose.material3.ExperimentalMaterial3Api::class)

package com.zvpn.ui.settings

import androidx.compose.animation.AnimatedVisibility
import androidx.compose.animation.animateColorAsState
import androidx.compose.animation.core.tween
import androidx.compose.foundation.background
import androidx.compose.foundation.border
import androidx.compose.foundation.clickable
import androidx.compose.foundation.layout.*
import androidx.compose.foundation.lazy.LazyColumn
import androidx.compose.foundation.lazy.items
import androidx.compose.foundation.shape.CircleShape
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material3.*
import androidx.compose.runtime.*
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.style.TextOverflow
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import com.zvpn.data.net.PingService
import com.zvpn.domain.ads.PointsManager
import com.zvpn.domain.billing.BillingConfig
import com.zvpn.domain.gaming.CuratedGame
import com.zvpn.domain.gaming.GamingBoostManager
import com.zvpn.domain.gaming.GamingDnsOption
import com.zvpn.ui.components.PickerField
import com.zvpn.ui.platform.LocalPlatform
import kotlinx.coroutines.Dispatchers
import kotlinx.coroutines.async
import kotlinx.coroutines.awaitAll
import kotlinx.coroutines.launch

data class LivePingCluster(
    val id: String,
    val region: String,
    val flag: String,
    val serverHost: String,
    val port: Int = 443,
    val pingMs: Long = -1L,
    val isTesting: Boolean = false,
)

@Composable
fun GamingScreen(
    contentPadding: PaddingValues,
    modifier: Modifier = Modifier,
) {
    val platform = LocalPlatform.current
    val coroutineScope = rememberCoroutineScope()

    val isEnabled by GamingBoostManager.isGamingBoostEnabled.collectAsState()
    val activeMtu by GamingBoostManager.activeMtu.collectAsState()
    val udpFastPath by GamingBoostManager.udpFastPath.collectAsState()
    val jitterSmoothing by GamingBoostManager.jitterSmoothing.collectAsState()
    val tcpNoDelay by GamingBoostManager.tcpNoDelay.collectAsState()
    val selectedDnsId by GamingBoostManager.selectedDnsId.collectAsState()
    val activeDnsOption by GamingBoostManager.activeDnsOption.collectAsState()
    val gameOnlyMode by GamingBoostManager.gameOnlyMode.collectAsState()
    val selectedPackages by GamingBoostManager.selectedPackages.collectAsState()

    var searchQuery by remember { mutableStateOf("") }
    var customPackageInput by remember { mutableStateOf("") }
    var showAddDialog by remember { mutableStateOf(false) }

    // Regional live ping state
    var pingClusters by remember {
        mutableStateOf(
            listOf(
                LivePingCluster("me_riyadh", "Middle East (Riyadh / GCC)", "🇸🇦", "157.241.0.1"),
                LivePingCluster("eu_frankfurt", "Europe Central (Frankfurt)", "🇩🇪", "185.255.179.1"),
                LivePingCluster("tr_istanbul", "Turkey & Balkans (Istanbul)", "🇹🇷", "185.193.124.1"),
                LivePingCluster("asia_singapore", "Asia Pacific (Singapore)", "🇸🇬", "103.169.142.1"),
                LivePingCluster("us_east", "US East (Virginia / Ashburn)", "🇺🇸", "146.70.244.1"),
                LivePingCluster("us_west", "US West (California)", "🇺🇸", "142.250.80.46"),
                LivePingCluster("jp_tokyo", "East Asia (Tokyo)", "🇯🇵", "108.61.201.119"),
            )
        )
    }
    var isMeasuringPings by remember { mutableStateOf(false) }

    fun runLivePingTest() {
        if (isMeasuringPings) return
        isMeasuringPings = true
        coroutineScope.launch(Dispatchers.Default) {
            val updated = pingClusters.map { cluster ->
                async {
                    val ms = runCatching {
                        PingService.tcpPing(cluster.serverHost, cluster.port, 2000)
                    }.getOrDefault(-1L)
                    cluster.copy(pingMs = ms, isTesting = false)
                }
            }.awaitAll()
            pingClusters = updated
            isMeasuringPings = false
        }
    }

    LaunchedEffect(Unit) {
        runLivePingTest()
    }

    // Installed apps detection
    val installedPackages = remember {
        runCatching {
            platform.installedApps().map { it.packageName }.toSet()
        }.getOrDefault(emptySet())
    }

    val filteredGames = remember(searchQuery, selectedPackages) {
        val q = searchQuery.trim().lowercase()
        if (q.isEmpty()) {
            GamingBoostManager.CURATED_GAMES
        } else {
            GamingBoostManager.CURATED_GAMES.filter {
                it.name.lowercase().contains(q) ||
                    it.category.lowercase().contains(q) ||
                    it.packageNames.any { pkg -> pkg.lowercase().contains(q) }
            }
        }
    }

    val activeCount = remember(selectedPackages) {
        GamingBoostManager.CURATED_GAMES.count { GamingBoostManager.isGameAccelerated(it) }
    }

    val bestCluster = remember(pingClusters) {
        pingClusters.filter { it.pingMs in 1..999 }.minByOrNull { it.pingMs }
    }

    SettingsPageScaffold(
        title = "Gaming Mode & Accelerator",
        subtitle = "Zero-lag UDP fast-path, anti-bufferbloat routing & real-time game telemetry",
        contentPadding = contentPadding,
        modifier = modifier,
    ) {
        // ── 1. Cyberpunk Status Master Card ─────────────────────────────────
        val headerBg by animateColorAsState(
            targetValue = if (isEnabled) Color(0xFF0F172A) else MaterialTheme.colorScheme.surfaceContainerHigh,
            animationSpec = tween(300),
        )
        val accentColor = if (isEnabled) Color(0xFF10B981) else MaterialTheme.colorScheme.outline

        Surface(
            shape = RoundedCornerShape(24.dp),
            color = headerBg,
            modifier = Modifier
                .fillMaxWidth()
                .border(
                    width = if (isEnabled) 1.5.dp else 1.dp,
                    color = if (isEnabled) Color(0xFF10B981).copy(alpha = 0.6f) else MaterialTheme.colorScheme.outlineVariant,
                    shape = RoundedCornerShape(24.dp),
                ),
        ) {
            Column(
                modifier = Modifier
                    .fillMaxWidth()
                    .padding(20.dp),
            ) {
                Row(
                    modifier = Modifier.fillMaxWidth(),
                    verticalAlignment = Alignment.CenterVertically,
                    horizontalArrangement = Arrangement.SpaceBetween,
                ) {
                    Column(modifier = Modifier.weight(1f)) {
                        Row(verticalAlignment = Alignment.CenterVertically) {
                            Box(
                                modifier = Modifier
                                    .size(10.dp)
                                    .clip(CircleShape)
                                    .background(accentColor),
                            )
                            Spacer(Modifier.width(8.dp))
                            Text(
                                text = if (isEnabled) "GAMING ACCELERATOR ACTIVE" else "GAMING ACCELERATOR IDLE",
                                style = MaterialTheme.typography.labelSmall,
                                fontWeight = FontWeight.Bold,
                                color = accentColor,
                                letterSpacing = 1.2.sp,
                            )
                        }
                        Spacer(Modifier.height(6.dp))
                        Text(
                            text = if (isEnabled) "Pro Esports Low-Latency Mode" else "Gaming Acceleration Mode",
                            style = MaterialTheme.typography.titleLarge,
                            fontWeight = FontWeight.ExtraBold,
                            color = if (isEnabled) Color.White else MaterialTheme.colorScheme.onSurface,
                        )
                        Text(
                            text = if (isEnabled) {
                                "${activeMtu}B MTU • ${activeDnsOption.name.substringBefore(' ')} DNS • $activeCount Games Tuned"
                            } else {
                                "Tap to activate UDP direct fast-path & anti-jitter packet routing"
                            },
                            style = MaterialTheme.typography.bodySmall,
                            color = if (isEnabled) Color(0xFF94A3B8) else MaterialTheme.colorScheme.onSurfaceVariant,
                        )
                    }

                    Switch(
                        checked = isEnabled,
                        onCheckedChange = { targetState ->
                            if (targetState) {
                                val ok = PointsManager.unlockFeature("gaming_boost", BillingConfig.FEATURE_GAMING_BOOST_COST)
                                if (!ok) {
                                    platform.toast("Points required (${BillingConfig.FEATURE_GAMING_BOOST_COST} pts). Please watch an ad or get points.")
                                    return@Switch
                                }
                            }
                            GamingBoostManager.setGamingBoostEnabled(targetState)
                        },
                    )
                }

                if (isEnabled) {
                    Spacer(Modifier.height(16.dp))
                    HorizontalDivider(color = Color(0xFF334155))
                    Spacer(Modifier.height(14.dp))

                    // Mode switch pills (Full Device vs Game Only)
                    Row(
                        modifier = Modifier.fillMaxWidth(),
                        horizontalArrangement = Arrangement.spacedBy(10.dp),
                    ) {
                        Surface(
                            shape = RoundedCornerShape(12.dp),
                            color = if (!gameOnlyMode) Color(0xFF10B981).copy(alpha = 0.2f) else Color(0xFF1E293B),
                            modifier = Modifier
                                .weight(1f)
                                .clickable { GamingBoostManager.setGameOnlyMode(false) }
                                .border(
                                    width = 1.dp,
                                    color = if (!gameOnlyMode) Color(0xFF10B981) else Color(0xFF334155),
                                    shape = RoundedCornerShape(12.dp),
                                )
                                .padding(vertical = 10.dp, horizontal = 12.dp),
                        ) {
                            Column {
                                Text(
                                    text = "🌐 Full Device",
                                    style = MaterialTheme.typography.labelMedium,
                                    fontWeight = FontWeight.Bold,
                                    color = if (!gameOnlyMode) Color(0xFF10B981) else Color.White,
                                )
                                Text(
                                    text = "All phone apps get low jitter",
                                    style = MaterialTheme.typography.labelSmall,
                                    color = Color(0xFF94A3B8),
                                )
                            }
                        }

                        Surface(
                            shape = RoundedCornerShape(12.dp),
                            color = if (gameOnlyMode) Color(0xFF10B981).copy(alpha = 0.2f) else Color(0xFF1E293B),
                            modifier = Modifier
                                .weight(1f)
                                .clickable { GamingBoostManager.setGameOnlyMode(true) }
                                .border(
                                    width = 1.dp,
                                    color = if (gameOnlyMode) Color(0xFF10B981) else Color(0xFF334155),
                                    shape = RoundedCornerShape(12.dp),
                                )
                                .padding(vertical = 10.dp, horizontal = 12.dp),
                        ) {
                            Column {
                                Text(
                                    text = "🎯 Games Only",
                                    style = MaterialTheme.typography.labelMedium,
                                    fontWeight = FontWeight.Bold,
                                    color = if (gameOnlyMode) Color(0xFF10B981) else Color.White,
                                )
                                Text(
                                    text = "Split-tunnel: only games via VPN",
                                    style = MaterialTheme.typography.labelSmall,
                                    color = Color(0xFF94A3B8),
                                )
                            }
                        }
                    }
                }
            }
        }

        Spacer(Modifier.height(16.dp))

        AnimatedVisibility(visible = isEnabled) {
            Column(verticalArrangement = Arrangement.spacedBy(18.dp)) {

                // ── 2. Regional Game Server Ping Telemetry Radar ────────────────
                SettingsGroup(title = "Regional Game Server Latency Radar") {
                    Column(modifier = Modifier.fillMaxWidth().padding(horizontal = 16.dp, vertical = 12.dp)) {
                        Row(
                            modifier = Modifier.fillMaxWidth(),
                            verticalAlignment = Alignment.CenterVertically,
                            horizontalArrangement = Arrangement.SpaceBetween,
                        ) {
                            Column(modifier = Modifier.weight(1f)) {
                                Text(
                                    text = "Live Cluster Telemetry",
                                    style = MaterialTheme.typography.bodyLarge,
                                    fontWeight = FontWeight.Bold,
                                )
                                Text(
                                    text = if (bestCluster != null) "Recommended: ${bestCluster.region} (${bestCluster.pingMs} ms)" else "Testing global gaming backbones...",
                                    style = MaterialTheme.typography.bodySmall,
                                    color = if (bestCluster != null) Color(0xFF10B981) else MaterialTheme.colorScheme.onSurfaceVariant,
                                    fontWeight = if (bestCluster != null) FontWeight.SemiBold else FontWeight.Normal,
                                )
                            }
                            Button(
                                onClick = { runLivePingTest() },
                                enabled = !isMeasuringPings,
                                contentPadding = PaddingValues(horizontal = 14.dp, vertical = 6.dp),
                                shape = RoundedCornerShape(10.dp),
                            ) {
                                if (isMeasuringPings) {
                                    CircularProgressIndicator(modifier = Modifier.size(16.dp), strokeWidth = 2.dp, color = MaterialTheme.colorScheme.onPrimary)
                                    Spacer(Modifier.width(6.dp))
                                    Text("Testing...")
                                } else {
                                    Text("Test Ping ⚡")
                                }
                            }
                        }

                        Spacer(Modifier.height(12.dp))

                        pingClusters.forEach { cluster ->
                            val isBest = bestCluster?.id == cluster.id
                            val pingColor = when {
                                cluster.pingMs in 1..65 -> Color(0xFF10B981) // Green
                                cluster.pingMs in 66..115 -> Color(0xFF06B6D4) // Cyan
                                cluster.pingMs in 116..175 -> Color(0xFFF59E0B) // Amber
                                cluster.pingMs > 175 -> Color(0xFFEF4444) // Red
                                else -> MaterialTheme.colorScheme.onSurfaceVariant.copy(alpha = 0.5f)
                            }

                            Row(
                                modifier = Modifier
                                    .fillMaxWidth()
                                    .padding(vertical = 7.dp),
                                verticalAlignment = Alignment.CenterVertically,
                                horizontalArrangement = Arrangement.SpaceBetween,
                            ) {
                                Row(verticalAlignment = Alignment.CenterVertically, modifier = Modifier.weight(1f)) {
                                    Text(text = cluster.flag, fontSize = 20.sp)
                                    Spacer(Modifier.width(10.dp))
                                    Column {
                                        Row(verticalAlignment = Alignment.CenterVertically) {
                                            Text(
                                                text = cluster.region,
                                                style = MaterialTheme.typography.bodyMedium,
                                                fontWeight = FontWeight.SemiBold,
                                            )
                                            if (isBest) {
                                                Spacer(Modifier.width(6.dp))
                                                Surface(
                                                    shape = RoundedCornerShape(6.dp),
                                                    color = Color(0xFF10B981).copy(alpha = 0.2f),
                                                ) {
                                                    Text(
                                                        text = "BEST",
                                                        style = MaterialTheme.typography.labelSmall,
                                                        color = Color(0xFF10B981),
                                                        fontWeight = FontWeight.Bold,
                                                        modifier = Modifier.padding(horizontal = 6.dp, vertical = 2.dp),
                                                    )
                                                }
                                            }
                                        }
                                        Text(
                                            text = cluster.serverHost,
                                            style = MaterialTheme.typography.labelSmall,
                                            color = MaterialTheme.colorScheme.onSurfaceVariant,
                                        )
                                    }
                                }

                                Surface(
                                    shape = RoundedCornerShape(8.dp),
                                    color = pingColor.copy(alpha = 0.12f),
                                ) {
                                    Text(
                                        text = if (cluster.pingMs > 0) "${cluster.pingMs} ms" else if (isMeasuringPings) "..." else "Timeout",
                                        style = MaterialTheme.typography.labelMedium,
                                        fontWeight = FontWeight.Bold,
                                        color = pingColor,
                                        modifier = Modifier.padding(horizontal = 10.dp, vertical = 4.dp),
                                    )
                                }
                            }
                        }
                    }
                }

                // ── 3. Selected Games Library & Auto-Detection ──────────────────
                SettingsGroup(title = "Accelerated Games & Package Routing") {
                    Column(modifier = Modifier.fillMaxWidth().padding(horizontal = 16.dp, vertical = 12.dp)) {
                        Row(
                            modifier = Modifier.fillMaxWidth(),
                            verticalAlignment = Alignment.CenterVertically,
                            horizontalArrangement = Arrangement.SpaceBetween,
                        ) {
                            Text(
                                text = "$activeCount of ${GamingBoostManager.CURATED_GAMES.size} Games Tuned",
                                style = MaterialTheme.typography.bodyMedium,
                                fontWeight = FontWeight.Bold,
                            )
                            Row(horizontalArrangement = Arrangement.spacedBy(8.dp)) {
                                OutlinedButton(
                                    onClick = {
                                        val installed = GamingBoostManager.CURATED_GAMES.filter { game ->
                                            game.packageNames.any { it in installedPackages }
                                        }
                                        if (installed.isNotEmpty()) {
                                            installed.forEach { GamingBoostManager.toggleCuratedGame(it, true) }
                                            platform.toast("Auto-detected ${installed.size} installed games!")
                                        } else {
                                            GamingBoostManager.selectAllCuratedGames()
                                            platform.toast("All competitive games enabled!")
                                        }
                                    },
                                    contentPadding = PaddingValues(horizontal = 10.dp, vertical = 4.dp),
                                    shape = RoundedCornerShape(8.dp),
                                ) {
                                    Text("Auto-Detect 🔍", style = MaterialTheme.typography.labelSmall)
                                }

                                TextButton(
                                    onClick = { GamingBoostManager.selectAllCuratedGames() },
                                    contentPadding = PaddingValues(horizontal = 8.dp, vertical = 4.dp),
                                ) {
                                    Text("All", style = MaterialTheme.typography.labelSmall)
                                }

                                TextButton(
                                    onClick = { GamingBoostManager.deselectAllGames() },
                                    contentPadding = PaddingValues(horizontal = 8.dp, vertical = 4.dp),
                                ) {
                                    Text("Clear", style = MaterialTheme.typography.labelSmall)
                                }
                            }
                        }

                        Spacer(Modifier.height(8.dp))

                        OutlinedTextField(
                            value = searchQuery,
                            onValueChange = { searchQuery = it },
                            placeholder = { Text("Search games (e.g. PUBG, COD, Free Fire)") },
                            singleLine = true,
                            modifier = Modifier.fillMaxWidth(),
                            shape = RoundedCornerShape(12.dp),
                        )

                        Spacer(Modifier.height(10.dp))

                        filteredGames.forEach { game ->
                            val isAcc = GamingBoostManager.isGameAccelerated(game)
                            val isInstalled = game.packageNames.any { it in installedPackages }

                            Row(
                                modifier = Modifier
                                    .fillMaxWidth()
                                    .clip(RoundedCornerShape(12.dp))
                                    .clickable {
                                        GamingBoostManager.toggleCuratedGame(game, !isAcc)
                                    }
                                    .padding(vertical = 8.dp, horizontal = 4.dp),
                                verticalAlignment = Alignment.CenterVertically,
                                horizontalArrangement = Arrangement.SpaceBetween,
                            ) {
                                Column(modifier = Modifier.weight(1f)) {
                                    Row(verticalAlignment = Alignment.CenterVertically) {
                                        Text(
                                            text = game.name,
                                            style = MaterialTheme.typography.bodyLarge,
                                            fontWeight = FontWeight.SemiBold,
                                        )
                                        if (isInstalled) {
                                            Spacer(Modifier.width(6.dp))
                                            Surface(
                                                shape = RoundedCornerShape(4.dp),
                                                color = Color(0xFF06B6D4).copy(alpha = 0.15f),
                                            ) {
                                                Text(
                                                    text = "INSTALLED",
                                                    style = MaterialTheme.typography.labelSmall,
                                                    color = Color(0xFF06B6D4),
                                                    fontWeight = FontWeight.Bold,
                                                    modifier = Modifier.padding(horizontal = 5.dp, vertical = 2.dp),
                                                )
                                            }
                                        }
                                    }
                                    Text(
                                        text = "${game.category} • UDP Ports: ${game.defaultUdpPortRange}",
                                        style = MaterialTheme.typography.labelSmall,
                                        color = MaterialTheme.colorScheme.onSurfaceVariant,
                                    )
                                }
                                Checkbox(
                                    checked = isAcc,
                                    onCheckedChange = { checked ->
                                        GamingBoostManager.toggleCuratedGame(game, checked)
                                    },
                                )
                            }
                        }
                    }
                }

                // ── 4. Advanced Network & Protocol Tuning ───────────────────────
                SettingsGroup(title = "Network Engine & Packet Optimization") {
                    // UDP FastPath
                    Row(
                        modifier = Modifier
                            .fillMaxWidth()
                            .padding(horizontal = 16.dp, vertical = 12.dp),
                        verticalAlignment = Alignment.CenterVertically,
                        horizontalArrangement = Arrangement.SpaceBetween,
                    ) {
                        Column(modifier = Modifier.weight(1f)) {
                            Text("UDP Direct Fast-Path", style = MaterialTheme.typography.bodyLarge, fontWeight = FontWeight.SemiBold)
                            Text("Bypasses TCP encapsulation bottlenecks for real-time multiplayer UDP packets", style = MaterialTheme.typography.bodySmall, color = MaterialTheme.colorScheme.onSurfaceVariant)
                        }
                        Switch(checked = udpFastPath, onCheckedChange = { GamingBoostManager.setUdpFastPath(it) })
                    }

                    // Jitter & Anti-Bufferbloat
                    Row(
                        modifier = Modifier
                            .fillMaxWidth()
                            .padding(horizontal = 16.dp, vertical = 12.dp),
                        verticalAlignment = Alignment.CenterVertically,
                        horizontalArrangement = Arrangement.SpaceBetween,
                    ) {
                        Column(modifier = Modifier.weight(1f)) {
                            Text("Jitter & Packet Loss Minimizer", style = MaterialTheme.typography.bodyLarge, fontWeight = FontWeight.SemiBold)
                            Text("Anti-bufferbloat pacing prevents ping spikes during mobile tower handoffs", style = MaterialTheme.typography.bodySmall, color = MaterialTheme.colorScheme.onSurfaceVariant)
                        }
                        Switch(checked = jitterSmoothing, onCheckedChange = { GamingBoostManager.setJitterSmoothing(it) })
                    }

                    // TCP NoDelay
                    Row(
                        modifier = Modifier
                            .fillMaxWidth()
                            .padding(horizontal = 16.dp, vertical = 12.dp),
                        verticalAlignment = Alignment.CenterVertically,
                        horizontalArrangement = Arrangement.SpaceBetween,
                    ) {
                        Column(modifier = Modifier.weight(1f)) {
                            Text("TCP_NODELAY (Bypass Nagle Algorithm)", style = MaterialTheme.typography.bodyLarge, fontWeight = FontWeight.SemiBold)
                            Text("Transmits TCP packets immediately without waiting for buffer coalescence", style = MaterialTheme.typography.bodySmall, color = MaterialTheme.colorScheme.onSurfaceVariant)
                        }
                        Switch(checked = tcpNoDelay, onCheckedChange = { GamingBoostManager.setTcpNoDelay(it) })
                    }

                    // Gaming DNS Picker
                    Column(modifier = Modifier.fillMaxWidth().padding(horizontal = 16.dp, vertical = 10.dp)) {
                        Text("Low-Latency Gaming DNS", style = MaterialTheme.typography.bodyLarge, fontWeight = FontWeight.SemiBold)
                        Text("Select ultra-fast anycast DNS to resolve game lobbies instantly", style = MaterialTheme.typography.bodySmall, color = MaterialTheme.colorScheme.onSurfaceVariant)
                        Spacer(Modifier.height(8.dp))
                        PickerField(
                            label = "Gaming DNS Server",
                            options = GamingBoostManager.DNS_OPTIONS.map { it.id to "${it.name} (${it.description})" },
                            selected = selectedDnsId,
                            onSelect = { GamingBoostManager.setGamingDns(it) },
                        )
                    }

                    // Dynamic MTU Tuning
                    Column(modifier = Modifier.fillMaxWidth().padding(horizontal = 16.dp, vertical = 12.dp)) {
                        Row(
                            modifier = Modifier.fillMaxWidth(),
                            horizontalArrangement = Arrangement.SpaceBetween,
                        ) {
                            Text("Gaming MTU Packet Size", style = MaterialTheme.typography.bodyLarge, fontWeight = FontWeight.SemiBold)
                            Text(
                                "$activeMtu Bytes",
                                style = MaterialTheme.typography.bodyMedium,
                                fontWeight = FontWeight.Bold,
                                color = MaterialTheme.colorScheme.primary,
                            )
                        }
                        Text(
                            text = when (activeMtu) {
                                1380 -> "Optimal for LTE/5G Mobile Connections (Prevents fragmentation)"
                                1420 -> "Optimal for Home Fiber & High-Speed Wi-Fi"
                                1280 -> "Safe fallback for strict Carrier-Grade NAT"
                                else -> "Custom MTU buffer size"
                            },
                            style = MaterialTheme.typography.bodySmall,
                            color = MaterialTheme.colorScheme.onSurfaceVariant,
                        )
                        Spacer(Modifier.height(10.dp))
                        Slider(
                            value = activeMtu.toFloat(),
                            onValueChange = { GamingBoostManager.setCustomMtu(it.toInt()) },
                            valueRange = 1200f..1492f,
                            steps = 29,
                        )

                        // Quick preset buttons
                        Row(
                            modifier = Modifier.fillMaxWidth(),
                            horizontalArrangement = Arrangement.spacedBy(8.dp),
                        ) {
                            FilterChip(
                                selected = activeMtu == 1380,
                                onClick = { GamingBoostManager.setCustomMtu(1380) },
                                label = { Text("1380 (5G/4G)", style = MaterialTheme.typography.labelSmall) },
                            )
                            FilterChip(
                                selected = activeMtu == 1420,
                                onClick = { GamingBoostManager.setCustomMtu(1420) },
                                label = { Text("1420 (Wi-Fi)", style = MaterialTheme.typography.labelSmall) },
                            )
                            FilterChip(
                                selected = activeMtu == 1280,
                                onClick = { GamingBoostManager.setCustomMtu(1280) },
                                label = { Text("1280 (Strict NAT)", style = MaterialTheme.typography.labelSmall) },
                            )
                        }
                    }
                }
            }
        }
    }
}
