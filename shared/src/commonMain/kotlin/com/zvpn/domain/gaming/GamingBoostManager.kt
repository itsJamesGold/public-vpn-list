package com.zvpn.domain.gaming

import com.zvpn.platform.KeyValueStore
import kotlinx.coroutines.flow.MutableStateFlow
import kotlinx.coroutines.flow.StateFlow
import kotlinx.coroutines.flow.asStateFlow

data class GamingDnsOption(
    val id: String,
    val name: String,
    val primaryIp: String,
    val secondaryIp: String,
    val description: String,
)

data class CuratedGame(
    val id: String,
    val name: String,
    val category: String,
    val packageNames: List<String>,
    val defaultUdpPortRange: String = "7000-8500",
)

object GamingBoostManager {

    private const val KEY_GAMING_BOOST_ENABLED = "zvpn_gaming_boost_enabled"
    private const val KEY_OPTIMAL_MTU = "zvpn_gaming_optimal_mtu"
    private const val KEY_UDP_FASTPATH = "zvpn_gaming_udp_fastpath"
    private const val KEY_JITTER_SMOOTHING = "zvpn_gaming_jitter_smoothing"
    private const val KEY_TCP_NODELAY = "zvpn_gaming_tcp_nodelay"
    private const val KEY_GAMING_DNS_ID = "zvpn_gaming_dns_id"
    private const val KEY_GAME_ONLY_MODE = "zvpn_gaming_game_only_mode"
    private const val KEY_SELECTED_PACKAGES = "zvpn_gaming_selected_packages"

    const val GAMING_OPTIMAL_MTU = 1380
    const val DEFAULT_MTU = 1420

    val DNS_OPTIONS = listOf(
        GamingDnsOption(
            id = "cloudflare",
            name = "Cloudflare Gaming (1.1.1.1)",
            primaryIp = "1.1.1.1",
            secondaryIp = "1.0.0.1",
            description = "Fastest global anycast resolution with ultra-low jitter",
        ),
        GamingDnsOption(
            id = "google",
            name = "Google Low-Latency (8.8.8.8)",
            primaryIp = "8.8.8.8",
            secondaryIp = "8.8.4.4",
            description = "Direct peering with major game server backbones",
        ),
        GamingDnsOption(
            id = "quad9",
            name = "Quad9 Anti-DDoS (9.9.9.9)",
            primaryIp = "9.9.9.9",
            secondaryIp = "149.112.112.112",
            description = "Protection against IP/DNS spoofing and DDoS attacks",
        ),
        GamingDnsOption(
            id = "opendns",
            name = "Cisco OpenDNS Game (208.67.222.222)",
            primaryIp = "208.67.222.222",
            secondaryIp = "208.67.220.220",
            description = "Reliable enterprise routing optimized for packet consistency",
        ),
    )

    val CURATED_GAMES = listOf(
        CuratedGame("pubg", "PUBG Mobile", "Battle Royale", listOf("com.tencent.ig", "com.pubg.krmobile", "com.vng.pubgmobile", "com.tencent.tmgp.pubgmhd")),
        CuratedGame("cod", "Call of Duty: Mobile", "FPS", listOf("com.activision.callofduty.shooter", "com.garena.game.codm")),
        CuratedGame("freefire", "Free Fire", "Battle Royale", listOf("com.dts.freefireth", "com.dts.freefiremax")),
        CuratedGame("roblox", "Roblox", "Sandbox", listOf("com.roblox.client")),
        CuratedGame("wildrift", "League of Legends: Wild Rift", "MOBA", listOf("com.riotgames.league.wildrift")),
        CuratedGame("mlbb", "Mobile Legends: Bang Bang", "MOBA", listOf("com.mobile.legends")),
        CuratedGame("genshin", "Genshin Impact", "Open-World RPG", listOf("com.miHoYo.GenshinImpact", "com.cognosphere.genshinimpact")),
        CuratedGame("starrail", "Honkai: Star Rail", "RPG", listOf("com.HoYoverse.hkrpgoversea")),
        CuratedGame("brawlstars", "Brawl Stars", "Action", listOf("com.supercell.brawlstars")),
        CuratedGame("fifamobile", "EA Sports FC Mobile", "Sports", listOf("com.ea.gp.fifamobile")),
        CuratedGame("efootball", "eFootball / PES", "Sports", listOf("jp.konami.pesam")),
        CuratedGame("asphalt9", "Asphalt Legends Unite", "Racing", listOf("com.gameloft.android.ANMP.GloftA9HM")),
        CuratedGame("minecraft", "Minecraft", "Sandbox", listOf("com.mojang.minecraftpe")),
        CuratedGame("stumble", "Stumble Guys", "Party", listOf("com.kitkagames.fallbuddies")),
        CuratedGame("amongus", "Among Us", "Party", listOf("com.innersloth.spacemafia")),
        CuratedGame("arenabreakout", "Arena Breakout", "Tactical Shooter", listOf("com.proximabeta.mf.uamo")),
        CuratedGame("clashofclans", "Clash of Clans", "Strategy", listOf("com.supercell.clashofclans")),
        CuratedGame("clashroyale", "Clash Royale", "Strategy", listOf("com.supercell.clashroyale")),
    )

    private var store: KeyValueStore? = null

    private val _isGamingBoostEnabled = MutableStateFlow(false)
    val isGamingBoostEnabled: StateFlow<Boolean> = _isGamingBoostEnabled.asStateFlow()

    private val _activeMtu = MutableStateFlow(DEFAULT_MTU)
    val activeMtu: StateFlow<Int> = _activeMtu.asStateFlow()

    private val _udpFastPath = MutableStateFlow(true)
    val udpFastPath: StateFlow<Boolean> = _udpFastPath.asStateFlow()

    private val _jitterSmoothing = MutableStateFlow(true)
    val jitterSmoothing: StateFlow<Boolean> = _jitterSmoothing.asStateFlow()

    private val _tcpNoDelay = MutableStateFlow(true)
    val tcpNoDelay: StateFlow<Boolean> = _tcpNoDelay.asStateFlow()

    private val _selectedDnsId = MutableStateFlow("cloudflare")
    val selectedDnsId: StateFlow<String> = _selectedDnsId.asStateFlow()

    private val _activeDnsOption = MutableStateFlow(DNS_OPTIONS.first())
    val activeDnsOption: StateFlow<GamingDnsOption> = _activeDnsOption.asStateFlow()

    private val _gameOnlyMode = MutableStateFlow(false)
    val gameOnlyMode: StateFlow<Boolean> = _gameOnlyMode.asStateFlow()

    private val _selectedPackages = MutableStateFlow<Set<String>>(emptySet())
    val selectedPackages: StateFlow<Set<String>> = _selectedPackages.asStateFlow()

    fun init(keyValueStore: KeyValueStore) {
        store = keyValueStore
        val enabled = keyValueStore.getBoolean(KEY_GAMING_BOOST_ENABLED, false)
        _isGamingBoostEnabled.value = enabled

        val savedMtu = keyValueStore.getInt(KEY_OPTIMAL_MTU, if (enabled) GAMING_OPTIMAL_MTU else DEFAULT_MTU)
        _activeMtu.value = savedMtu.coerceIn(1200, 1500)

        _udpFastPath.value = keyValueStore.getBoolean(KEY_UDP_FASTPATH, true)
        _jitterSmoothing.value = keyValueStore.getBoolean(KEY_JITTER_SMOOTHING, true)
        _tcpNoDelay.value = keyValueStore.getBoolean(KEY_TCP_NODELAY, true)
        _gameOnlyMode.value = keyValueStore.getBoolean(KEY_GAME_ONLY_MODE, false)

        val dnsId = keyValueStore.getString(KEY_GAMING_DNS_ID) ?: "cloudflare"
        _selectedDnsId.value = dnsId
        _activeDnsOption.value = DNS_OPTIONS.find { it.id == dnsId } ?: DNS_OPTIONS.first()

        val savedPkgs = keyValueStore.getString(KEY_SELECTED_PACKAGES)
        val defaultPkgs = CURATED_GAMES.flatMap { it.packageNames }.toSet()
        val parsed = if (savedPkgs != null) {
            savedPkgs.split(",").map { it.trim() }.filter { it.isNotEmpty() }.toSet()
        } else {
            defaultPkgs
        }
        _selectedPackages.value = parsed
    }

    fun setGamingBoostEnabled(enabled: Boolean) {
        _isGamingBoostEnabled.value = enabled
        _activeMtu.value = if (enabled) GAMING_OPTIMAL_MTU else DEFAULT_MTU
        store?.putBoolean(KEY_GAMING_BOOST_ENABLED, enabled)
        store?.putInt(KEY_OPTIMAL_MTU, _activeMtu.value)
    }

    fun setCustomMtu(mtu: Int) {
        val clamped = mtu.coerceIn(1200, 1500)
        _activeMtu.value = clamped
        store?.putInt(KEY_OPTIMAL_MTU, clamped)
    }

    fun setUdpFastPath(enabled: Boolean) {
        _udpFastPath.value = enabled
        store?.putBoolean(KEY_UDP_FASTPATH, enabled)
    }

    fun setJitterSmoothing(enabled: Boolean) {
        _jitterSmoothing.value = enabled
        store?.putBoolean(KEY_JITTER_SMOOTHING, enabled)
    }

    fun setTcpNoDelay(enabled: Boolean) {
        _tcpNoDelay.value = enabled
        store?.putBoolean(KEY_TCP_NODELAY, enabled)
    }

    fun setGamingDns(dnsId: String) {
        val option = DNS_OPTIONS.find { it.id == dnsId } ?: DNS_OPTIONS.first()
        _selectedDnsId.value = option.id
        _activeDnsOption.value = option
        store?.putString(KEY_GAMING_DNS_ID, option.id)
    }

    fun setGameOnlyMode(enabled: Boolean) {
        _gameOnlyMode.value = enabled
        store?.putBoolean(KEY_GAME_ONLY_MODE, enabled)
    }

    fun isGameAccelerated(game: CuratedGame): Boolean {
        val current = _selectedPackages.value
        return game.packageNames.any { it in current }
    }

    fun toggleCuratedGame(game: CuratedGame, enabled: Boolean) {
        val current = _selectedPackages.value.toMutableSet()
        if (enabled) {
            current.addAll(game.packageNames)
        } else {
            current.removeAll(game.packageNames.toSet())
        }
        _selectedPackages.value = current
        store?.putString(KEY_SELECTED_PACKAGES, current.joinToString(","))
    }

    fun togglePackage(pkg: String, enabled: Boolean) {
        val current = _selectedPackages.value.toMutableSet()
        if (enabled) current.add(pkg) else current.remove(pkg)
        _selectedPackages.value = current
        store?.putString(KEY_SELECTED_PACKAGES, current.joinToString(","))
    }

    fun selectAllCuratedGames() {
        val all = CURATED_GAMES.flatMap { it.packageNames }.toSet()
        _selectedPackages.value = all
        store?.putString(KEY_SELECTED_PACKAGES, all.joinToString(","))
    }

    fun deselectAllGames() {
        _selectedPackages.value = emptySet()
        store?.putString(KEY_SELECTED_PACKAGES, "")
    }

    fun getOptimalGamingUdpConfig(): String {
        return """
            [GamingBoost]
            UDP_Priority=High
            Jitter_Minimizer=${if (_jitterSmoothing.value) "Enabled" else "Disabled"}
            TCP_NoDelay=${if (_tcpNoDelay.value) "Active" else "Standard"}
            Optimal_MTU=${_activeMtu.value}
            Low_Latency_Direct=${if (_udpFastPath.value) "Active" else "Disabled"}
            DNS_Resolver=${_activeDnsOption.value.primaryIp}
        """.trimIndent()
    }
}
