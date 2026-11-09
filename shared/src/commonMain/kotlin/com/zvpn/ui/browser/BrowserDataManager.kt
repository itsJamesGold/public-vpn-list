package com.zvpn.ui.browser

import com.zvpn.platform.KeyValueStore
import kotlinx.coroutines.flow.MutableStateFlow
import kotlinx.coroutines.flow.StateFlow
import kotlinx.coroutines.flow.asStateFlow
import kotlinx.serialization.Serializable
import kotlinx.serialization.encodeToString
import kotlinx.serialization.json.Json

data class SearchEngine(
    val id: String,
    val name: String,
    val searchUrl: String,
    val iconEmoji: String,
    val description: String,
)

enum class BrowserRoutingMode {
    TorOnion,   // Stealth multi-hop onion routing via Tor SOCKS5
    VpnDirect,  // High-speed direct routing via active VPN with AdBlock & DNS leak protection
}

data class QuickAccessTile(
    val title: String,
    val url: String,
    val category: String,
    val emoji: String,
)

object BrowserDataManager {

    private const val KEY_SEARCH_ENGINE_ID = "zvpn_browser_search_engine"
    private const val KEY_ROUTING_MODE = "zvpn_browser_routing_mode"
    private const val KEY_HTTPS_STRICT = "zvpn_browser_https_strict"
    private const val KEY_BOOKMARKS_JSON = "zvpn_browser_bookmarks"
    private const val KEY_HISTORY_JSON = "zvpn_browser_history"
    private const val KEY_BLOCKED_COUNT = "zvpn_browser_total_blocked"

    val SEARCH_ENGINES = listOf(
        SearchEngine("duckduckgo", "DuckDuckGo", "https://duckduckgo.com/?q=", "🦆", "Zero tracking private search"),
        SearchEngine("brave", "Brave Search", "https://search.brave.com/search?q=", "🦁", "Independent private index"),
        SearchEngine("ahmia", "Ahmia (Tor)", "https://ahmia.fi/search/?q=", "🧅", "Encrypted onion directory & darkweb"),
        SearchEngine("startpage", "Startpage", "https://www.startpage.com/sp/search?query=", "🛡️", "Google results without tracking"),
        SearchEngine("google", "Google", "https://www.google.com/search?q=", "🔍", "Standard worldwide web search"),
        SearchEngine("ecosia", "Ecosia", "https://www.ecosia.org/search?q=", "🌳", "Eco-friendly search engine"),
    )

    val CURATED_QUICK_TILES = listOf(
        QuickAccessTile("Tor Check", "https://check.torproject.org", "Security", "🧅"),
        QuickAccessTile("DuckDuckGo", "https://duckduckgo.com", "Search", "🦆"),
        QuickAccessTile("Ahmia Search", "https://ahmia.fi", "Onion", "🔍"),
        QuickAccessTile("Proton Mail", "https://proton.me", "Privacy", "✉️"),
        QuickAccessTile("DNS Leak Test", "https://www.dnsleaktest.com", "Diagnostics", "🛡️"),
        QuickAccessTile("Brave Search", "https://search.brave.com", "Search", "🦁"),
        QuickAccessTile("IP Inspector", "https://api.ip.sb/ip", "Network", "🌐"),
        QuickAccessTile("Wikipedia", "https://www.wikipedia.org", "Knowledge", "📚"),
        QuickAccessTile("Reuters", "https://www.reuters.com", "News", "📰"),
        QuickAccessTile("GitHub", "https://github.com", "Tech", "💻"),
        QuickAccessTile("Archive.org", "https://archive.org", "Library", "🏛️"),
        QuickAccessTile("CoinGecko", "https://www.coingecko.com", "Crypto", "🪙"),
    )

    private var store: KeyValueStore? = null
    private val json = Json { ignoreUnknownKeys = true; isLenient = true }

    private val _selectedSearchEngine = MutableStateFlow(SEARCH_ENGINES.first())
    val selectedSearchEngine: StateFlow<SearchEngine> = _selectedSearchEngine.asStateFlow()

    private val _routingMode = MutableStateFlow(BrowserRoutingMode.TorOnion)
    val routingMode: StateFlow<BrowserRoutingMode> = _routingMode.asStateFlow()

    private val _httpsStrict = MutableStateFlow(true)
    val httpsStrict: StateFlow<Boolean> = _httpsStrict.asStateFlow()

    private val _totalBlockedTrackers = MutableStateFlow(0)
    val totalBlockedTrackers: StateFlow<Int> = _totalBlockedTrackers.asStateFlow()

    fun init(keyValueStore: KeyValueStore) {
        store = keyValueStore

        val engineId = keyValueStore.getString(KEY_SEARCH_ENGINE_ID) ?: "duckduckgo"
        _selectedSearchEngine.value = SEARCH_ENGINES.find { it.id == engineId } ?: SEARCH_ENGINES.first()

        val modeName = keyValueStore.getString(KEY_ROUTING_MODE) ?: BrowserRoutingMode.TorOnion.name
        _routingMode.value = runCatching { BrowserRoutingMode.valueOf(modeName) }.getOrDefault(BrowserRoutingMode.TorOnion)

        _httpsStrict.value = keyValueStore.getBoolean(KEY_HTTPS_STRICT, true)
        _totalBlockedTrackers.value = keyValueStore.getInt(KEY_BLOCKED_COUNT, 0)
    }

    fun setSearchEngine(engine: SearchEngine) {
        _selectedSearchEngine.value = engine
        store?.putString(KEY_SEARCH_ENGINE_ID, engine.id)
    }

    fun setRoutingMode(mode: BrowserRoutingMode) {
        _routingMode.value = mode
        store?.putString(KEY_ROUTING_MODE, mode.name)
    }

    fun setHttpsStrict(enabled: Boolean) {
        _httpsStrict.value = enabled
        store?.putBoolean(KEY_HTTPS_STRICT, enabled)
    }

    fun incrementBlockedCount() {
        _totalBlockedTrackers.value += 1
        store?.putInt(KEY_BLOCKED_COUNT, _totalBlockedTrackers.value)
    }

    fun loadSavedBookmarks(): List<Pair<String, String>> {
        val raw = store?.getString(KEY_BOOKMARKS_JSON) ?: return emptyList()
        return runCatching {
            raw.split("\n\n").mapNotNull { entry ->
                val lines = entry.lines()
                if (lines.size >= 2) lines[0] to lines[1] else null
            }
        }.getOrDefault(emptyList())
    }

    fun saveBookmarks(bookmarks: List<Pair<String, String>>) {
        val raw = bookmarks.joinToString("\n\n") { "${it.first}\n${it.second}" }
        store?.putString(KEY_BOOKMARKS_JSON, raw)
    }

    fun loadSavedHistory(): List<Pair<String, String>> {
        val raw = store?.getString(KEY_HISTORY_JSON) ?: return emptyList()
        return runCatching {
            raw.split("\n\n").mapNotNull { entry ->
                val lines = entry.lines()
                if (lines.size >= 2) lines[0] to lines[1] else null
            }
        }.getOrDefault(emptyList())
    }

    fun saveHistory(history: List<Pair<String, String>>) {
        val raw = history.take(200).joinToString("\n\n") { "${it.first}\n${it.second}" }
        store?.putString(KEY_HISTORY_JSON, raw)
    }

    fun clearHistory() {
        store?.remove(KEY_HISTORY_JSON)
    }
}
