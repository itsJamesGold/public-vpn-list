package com.zvpn.ui.browser

import androidx.compose.runtime.Stable
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableFloatStateOf
import androidx.compose.runtime.mutableIntStateOf
import androidx.compose.runtime.mutableStateListOf
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.setValue
import androidx.lifecycle.ViewModel
import kotlin.jvm.Volatile

enum class BrowserTorState { Disconnected, Connecting, Connected }

@Stable
class BrowserTabState(val id: Int, url: String = "", val isIncognito: Boolean = false) {
    var url by mutableStateOf(url)
    var title by mutableStateOf("")
    var progress by mutableFloatStateOf(0f)
    var loading by mutableStateOf(false)
    var canGoBack by mutableStateOf(false)
    var canGoForward by mutableStateOf(false)
    var blocked by mutableIntStateOf(0)
    var sslError by mutableStateOf<String?>(null)
}

/** Commands the UI sends to the platform web view of a tab. */
interface WebHandle {
    fun back()
    fun forward()
    fun reload()
    fun stop()
    fun load(url: String)
    fun clearData()
    fun findInPage(query: String) {}
    fun findNext(forward: Boolean) {}
}

data class Bookmark(val id: String = randomId(), val title: String, val url: String)
data class HistoryEntry(val id: String = randomId(), val title: String, val url: String, val timestamp: Long = com.zvpn.platform.currentTimeMillis())

private fun randomId(): String = (1..16).map { ('a'..'z').random() }.joinToString("")

class BrowserController : ViewModel() {
    val tabs = mutableStateListOf(BrowserTabState(1))
    var activeId by mutableIntStateOf(1)
    var totalBlocked by mutableIntStateOf(BrowserDataManager.totalBlockedTrackers.value)

    /** Independent Tor connection state for Browser. */
    var torState by mutableStateOf(BrowserTorState.Disconnected)
    var torProgress by mutableIntStateOf(0)
    var triggerToggleTor by mutableIntStateOf(0)

    var desktopMode by mutableStateOf(false)
    var javaScriptEnabled by mutableStateOf(true)
    var textZoom by mutableIntStateOf(100)

    var isIncognitoMode by mutableStateOf(false)
    var showFindInPage by mutableStateOf(false)
    var findQuery by mutableStateOf("")
    var findMatchIndex by mutableIntStateOf(0)
    var findMatchesCount by mutableIntStateOf(0)

    val routingMode get() = BrowserDataManager.routingMode.value
    val searchEngine get() = BrowserDataManager.selectedSearchEngine.value

    val bookmarks = mutableStateListOf<Bookmark>()
    val history = mutableStateListOf<HistoryEntry>()

    private val handles = mutableMapOf<Int, WebHandle>()
    private val webPool = mutableMapOf<Int, Any>()

    init {
        // Load persisted bookmarks & history
        val savedBm = BrowserDataManager.loadSavedBookmarks()
        if (savedBm.isNotEmpty()) {
            bookmarks.addAll(savedBm.map { Bookmark(title = it.first, url = it.second) })
        } else {
            // Default global bookmarks
            bookmarks.addAll(
                listOf(
                    Bookmark(title = "Tor Project", url = "https://check.torproject.org"),
                    Bookmark(title = "DuckDuckGo", url = "https://duckduckgo.com"),
                    Bookmark(title = "Ahmia Search", url = "https://ahmia.fi"),
                    Bookmark(title = "Proton", url = "https://proton.me"),
                )
            )
        }

        val savedHist = BrowserDataManager.loadSavedHistory()
        if (savedHist.isNotEmpty()) {
            history.addAll(savedHist.map { HistoryEntry(title = it.first, url = it.second) })
        }
    }

    fun getPooledWebView(id: Int): Any? = webPool[id]
    fun putPooledWebView(id: Int, view: Any) { webPool[id] = view }
    fun removePooledWebView(id: Int): Any? = webPool.remove(id)

    fun toggleDesktopMode() {
        desktopMode = !desktopMode
        reloadOrStop()
    }

    fun toggleJavaScript() {
        javaScriptEnabled = !javaScriptEnabled
        reloadOrStop()
    }

    fun setTextZoomLevel(level: Int) {
        textZoom = level.coerceIn(50, 200)
    }

    fun setRoutingMode(mode: BrowserRoutingMode) {
        BrowserDataManager.setRoutingMode(mode)
        reloadOrStop()
    }

    fun setSearchEngine(engine: SearchEngine) {
        BrowserDataManager.setSearchEngine(engine)
    }

    /** null = not checked yet, true = a real request through the proxy returned IsTor=true. */
    var torVerified by mutableStateOf<Boolean?>(null)

    private var nextId = 2

    val active: BrowserTabState get() = tabs.firstOrNull { it.id == activeId } ?: tabs.first()
    val isBookmarked: Boolean get() = bookmarks.any { it.url == active.url }

    fun toggleTor() {
        triggerToggleTor++
    }

    fun attach(id: Int, handle: WebHandle?) {
        if (handle == null) handles.remove(id) else handles[id] = handle
    }

    fun open(raw: String) {
        val u = normalizeUrl(raw, searchEngine.searchUrl)
        if (u.isBlank()) return
        val t = active
        t.url = u
        handles[t.id]?.load(u)
    }

    fun home() { active.url = ""; active.loading = false; active.canGoBack = false; active.canGoForward = false }
    fun back() { val t = active; val h = handles[t.id]; if (h != null && t.canGoBack) h.back() else home() }
    fun forward() { handles[active.id]?.forward() }
    fun reloadOrStop() { val t = active; handles[t.id]?.let { if (t.loading) it.stop() else it.reload() } }

    fun newTab(isIncognito: Boolean = isIncognitoMode) {
        val t = BrowserTabState(nextId, isIncognito = isIncognito)
        tabs.add(t)
        activeId = nextId
        nextId++
    }

    fun select(id: Int) { activeId = id }

    fun close(id: Int) {
        if (tabs.size == 1) {
            home()
            removePooledWebView(id)
            return
        }
        val wasActive = id == activeId
        tabs.removeAll { it.id == id }
        removePooledWebView(id)
        if (wasActive) activeId = tabs.last().id
    }

    fun toggleBookmark() {
        val t = active
        if (t.url.isBlank()) return
        if (!bookmarks.removeAll { it.url == t.url }) {
            bookmarks.add(0, Bookmark(title = t.title.ifBlank { hostOf(t.url) }, url = t.url))
        }
        BrowserDataManager.saveBookmarks(bookmarks.map { it.title to it.url })
    }

    fun deleteBookmark(bookmark: Bookmark) {
        bookmarks.remove(bookmark)
        BrowserDataManager.saveBookmarks(bookmarks.map { it.title to it.url })
    }

    fun removeBookmark(url: String) {
        bookmarks.removeAll { it.url == url }
        BrowserDataManager.saveBookmarks(bookmarks.map { it.title to it.url })
    }

    fun recordVisit(url: String, title: String?) {
        if (url.isBlank() || active.isIncognito || history.firstOrNull()?.url == url) return
        history.add(0, HistoryEntry(title = title.orEmpty().ifBlank { hostOf(url) }, url = url))
        while (history.size > 200) history.removeAt(history.lastIndex)
        BrowserDataManager.saveHistory(history.map { it.title to it.url })
    }

    fun deleteHistoryEntry(entry: HistoryEntry) {
        history.remove(entry)
        BrowserDataManager.saveHistory(history.map { it.title to it.url })
    }

    fun removeHistory(url: String) {
        history.removeAll { it.url == url }
        BrowserDataManager.saveHistory(history.map { it.title to it.url })
    }

    fun clearHistory() {
        history.clear()
        BrowserDataManager.clearHistory()
    }

    fun clearAll() {
        handles.values.forEach { it.clearData() }
        webPool.clear()
        history.clear()
        BrowserDataManager.clearHistory()
        totalBlocked = 0
        tabs.forEach { it.blocked = 0 }
    }

    override fun onCleared() {
        handles.values.forEach { it.clearData() }
        webPool.clear()
        handles.clear()
    }
}

private fun hostOf(url: String) = url.removePrefix("https://").removePrefix("http://").substringBefore('/')

private fun normalizeUrl(raw: String, searchPrefix: String = "https://duckduckgo.com/?q="): String {
    val s = raw.trim()
    return when {
        s.isEmpty() -> ""
        s.startsWith("http://") || s.startsWith("https://") -> s
        s.endsWith(".onion") -> "http://$s"
        '.' in s && ' ' !in s -> "https://$s"
        else -> searchPrefix + s.replace(' ', '+')
    }
}
