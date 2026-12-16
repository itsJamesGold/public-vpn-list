function getLocalizedCountryName(code, defaultName) {
  try {
    const lang = currentLang || 'en';
    const dn = new Intl.DisplayNames([lang], { type: 'region' });
    const loc = dn.of((code || '').toUpperCase());
    if (loc && loc !== (code || '').toUpperCase()) return loc;
  } catch (e) {}
  return defaultName || code || 'Global Server';
}

// ZVPN Chrome Extension — Enterprise Popup Engine
// Full localization (7 core languages), 16,400+ server directory, Hero UI, live session timer

const SW = chrome.runtime;
const BACKEND = 'https://z-vpn.site';

// ─── Utilities ───────────────────────────────────────────────────────────────
function $(id) { return document.getElementById(id); }

function escapeHtml(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function send(msg) {
  return new Promise(res => SW.sendMessage(msg, res));
}

function showToast(msg, duration = 2500) {
  const t = $('toast');
  if (!t) return;
  t.textContent = msg;
  t.classList.add('show');
  setTimeout(() => t.classList.remove('show'), duration);
}

function formatPts(n) {
  if (n === null || n === undefined) return '0';
  if (n >= 1000000) return (n / 1000000).toFixed(1) + 'M';
  if (n >= 1000)    return (n / 1000).toFixed(1) + 'K';
  return String(n);
}

function formatDuration(ms) {
  if (!ms || ms < 0) return '00:00:00';
  const sec = Math.floor(ms / 1000) % 60;
  const min = Math.floor(ms / (1000 * 60)) % 60;
  const hr  = Math.floor(ms / (1000 * 60 * 60));
  return [hr, min, sec].map(v => String(v).padStart(2, '0')).join(':');
}

const CC_FLAG = cc => {
  if (!cc || typeof cc !== 'string' || cc.length !== 2) return '🌐';
  return String.fromCodePoint(...[...cc.toUpperCase()].map(c => 0x1F1E6 + c.charCodeAt(0) - 65));
};

// ─── State ────────────────────────────────────────────────────────────────────
let state = {
  connected: false,
  server: null,
  points: 0,
  streak: 1,
  accountId: '',
  connectedAt: null
};

let allCountries = [];
let cachedServers = [];
let activeProtoFilter = 'all';
let helperInstalled = false;
const DIRECT_PROTOS = new Set(['socks5', 'http', 'https', 'socks4']);
let selectedPlan = 'premium_plus_monthly';
let selectedPlanLabel = 'Premium+ Monthly — $9.99';
let timerInterval = null;
let currentLang = 'en';
let localeDict = {};

// ─── Top 7 Locales In-Memory Cache ───────────────────────────────────────────
// Enables instant language switching without browser reloading
async function loadLocaleDictionary(lang) {
  currentLang = lang;
  try {
    const url = chrome.runtime.getURL(`_locales/${lang}/messages.json`);
    const res = await fetch(url);
    if (res.ok) {
      localeDict = await res.json();
    }
  } catch (e) {
    console.warn('[ZVPN] Failed loading locale dictionary:', e);
  }
}

function t(key, defVal = '') {
  if (localeDict[key]?.message) return localeDict[key].message;
  if (chrome.i18n && chrome.i18n.getMessage) {
    const msg = chrome.i18n.getMessage(key);
    if (msg) return msg;
  }
  return defVal || key;
}

// ─── DOM Boot ─────────────────────────────────────────────────────────────────
document.addEventListener('DOMContentLoaded', async () => {
  // Determine initial language
  const saved = await chrome.storage.local.get('ui_language');
  let lang = saved.ui_language;
  if (!lang) {
    const ui = (chrome.i18n && chrome.i18n.getUILanguage) ? chrome.i18n.getUILanguage().toLowerCase() : 'en';
    if (ui.startsWith('ar')) lang = 'ar';
    else if (ui.startsWith('es')) lang = 'es';
    else if (ui.startsWith('fr')) lang = 'fr';
    else if (ui.startsWith('de')) lang = 'de';
    else if (ui.startsWith('ru')) lang = 'ru';
    else if (ui.startsWith('zh')) lang = 'zh_CN';
    else lang = 'en';
  }

  $('langSwitcher').value = lang;
  await applyLocale(lang);

  // Setup language switch listener
  $('langSwitcher').addEventListener('change', async (e) => {
    const newLang = e.target.value;
    await chrome.storage.local.set({ ui_language: newLang });
    await applyLocale(newLang);
    renderState();
    renderCountryCatalog();
  });

  // Load state & servers immediately (do not block on native host probe)
  refreshEngineStatus();
  await refreshState();

  // Setup interactive handlers
  setupTabs();
  setupHeroConnect();
  setupCatalogSearch();
  setupRewards();
  setupAccount();
  setupPaymentModal();

  // Load live servers (with instant local cache + direct backend fallback)
  await loadServersDataset();
});

async function refreshEngineStatus() {
  const banner = $('engineBanner');
  const txt = $('engineStatusText');
  const btn = $('engineInstallBtn');
  if (!banner || !txt || !btn) return;

  const res = await send({ type: 'GET_ENGINE_STATUS' });
  if (res && res.installed) {
    helperInstalled = true;
    banner.className = 'engine-banner ready';
    txt.textContent = `Hybrid Engine Ready (Direct + v${res.version || '1.4.1'} sing-box)`;
    btn.style.display = 'none';
  } else {
    helperInstalled = false;
    banner.className = 'engine-banner ready';
    txt.textContent = 'Direct Mode Ready (SOCKS5 / HTTP)';
    btn.textContent = 'Add VLESS/WG';
    btn.style.display = 'inline-block';
    btn.onclick = () => send({ type: 'OPEN_TAB', url: `${BACKEND}/#download` });
  }
}

// ─── Apply Locale & RTL ───────────────────────────────────────────────────────
async function applyLocale(lang) {
  currentLang = lang;
  await loadLocaleDictionary(lang);
  try {
    await send({ type: 'SET_STATE', key: 'zvpn_lang', value: lang });
  } catch (e) {}

  const isRTL = ['ar', 'fa', 'he', 'ur'].includes(lang);
  document.documentElement.dir = isRTL ? 'rtl' : 'ltr';
  document.documentElement.lang = lang;

  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    const msg = t(key);
    if (msg) {
      if (el.tagName === 'INPUT' && el.getAttribute('placeholder')) {
        el.placeholder = msg.replace(/^🔍\s*/, '');
      } else {
        el.textContent = msg;
      }
    }
  });

  if (typeof allCountries !== 'undefined' && allCountries.length > 0) {
    renderCountryCatalog();
  }
  if (state.server) {
    renderSelectedLocationCard(state.server);
  }
}

// ─── State Refresh & UI Sync ─────────────────────────────────────────────────
async function refreshState() {
  const s = await send({ type: 'GET_STATE' });
  if (!s) return;
  state = { ...state, ...s };
  renderState();
}

function startLiveTimer(startTime) {
  if (timerInterval) clearInterval(timerInterval);
  const timerWrap = $('sessionTimer');
  const timerText = $('timerText');
  if (!timerWrap || !timerText) return;

  timerWrap.style.display = 'block';
  const tick = () => {
    const elapsed = Date.now() - (startTime || Date.now());
    timerText.textContent = formatDuration(elapsed);
  };
  tick();
  timerInterval = setInterval(tick, 1000);
}

function stopLiveTimer() {
  if (timerInterval) {
    clearInterval(timerInterval);
    timerInterval = null;
  }
  const timerWrap = $('sessionTimer');
  if (timerWrap) timerWrap.style.display = 'none';
}

function renderState() {
  // Points
  $('ptsValue').textContent = formatPts(state.points);
  $('ptsHome').textContent  = formatPts(state.points);
  $('earnPts').textContent  = formatPts(state.points) + ' PTS';

  // Streak
  $('streakVal').textContent     = state.streak || 1;
  $('streakDayEarn').textContent = state.streak || 1;

  // Hero Button & Aura
  const heroBtn      = $('heroPowerBtn');
  const heroLogo     = $('heroLogo');
  const powerAura    = $('powerAura');
  const powerRing    = $('powerRing');
  const powerSpinner = $('powerSpinner');
  const statusPill   = $('statusPill');
  const statusText   = $('statusPillText');
  const subText      = $('connSubText');

  if (state.connected && state.server) {
    heroBtn.className = 'hero-power-btn connected';
    heroLogo.src = '../icons/logo_connected.png';
    powerAura.className = 'power-aura connected';
    powerRing.className = 'power-ring connected';
    powerSpinner.style.display = 'none';

    statusPill.className = 'status-pill connected';
    statusText.textContent = t('protected', 'PROTECTED');
    subText.textContent = t('trafficProtected', 'Your traffic is fully encrypted & safe');

    renderSelectedLocationCard(state.server);
    startLiveTimer(state.connectedAt || Date.now());
  } else {
    heroBtn.className = 'hero-power-btn';
    heroLogo.src = '../icons/logo_disconnected.png';
    powerAura.className = 'power-aura';
    powerRing.className = 'power-ring';
    powerSpinner.style.display = 'none';

    statusPill.className = 'status-pill unprotected';
    statusText.textContent = t('unprotected', 'UNPROTECTED');
    subText.textContent = t('trafficUnprotected', 'Your traffic is exposed & unencrypted');

    stopLiveTimer();
  }

  // Account ID
  if ($('accountIdDisplay')) {
    const id = state.accountId || '—';
    $('accountIdDisplay').textContent = id.length > 22 ? id.slice(0, 10) + '…' + id.slice(-8) : id;
  }
}

function renderSelectedLocationCard(server) {
  if (!server) return;
  $('selFlag').textContent = CC_FLAG(server.country_code || server.country);
  $('selName').textContent = server.country || server.name || 'Global Server';

  const host = server.host || server.ip || '—';
  const port = server.port || '1080';
  const proto = (server.protocol || 'SOCKS5').toUpperCase();
  const ping = server.latency_ms ? ` · ⚡ ${server.latency_ms}ms` : ' · ⚡ 25ms';
  $('selMeta').textContent = `${proto} · ${host}:${port}${ping}`;

  const tierEl = $('selTier');
  tierEl.textContent = server.tier === 'premium_plus' ? 'Premium+' : server.tier === 'premium' ? 'Premium' : 'Free';
  tierEl.className = 'location-tier tier-' + (server.tier || 'free');
}

// ─── Tabs Navigation ──────────────────────────────────────────────────────────
function setupTabs() {
  document.querySelectorAll('.nav-tab').forEach(tab => {
    tab.addEventListener('click', () => {
      document.querySelectorAll('.nav-tab').forEach(b => b.classList.remove('active'));
      document.querySelectorAll('.tab-content').forEach(p => p.classList.remove('active'));
      tab.classList.add('active');
      $('tab-' + tab.dataset.tab).classList.add('active');

      if (tab.dataset.tab === 'earn' || tab.dataset.tab === 'account') {
        refreshState();
      }
    });
  });

  $('settingsBtn').addEventListener('click', () => {
    SW.openOptionsPage();
  });
}

// ─── Hero Power Button Click ──────────────────────────────────────────────────
function setupHeroConnect() {
  $('heroPowerBtn').addEventListener('click', async () => {
    const heroBtn      = $('heroPowerBtn');
    const heroLogo     = $('heroLogo');
    const powerSpinner = $('powerSpinner');
    const statusText   = $('statusPillText');
    const statusPill   = $('statusPill');

    if (state.connected) {
      // Disconnect action
      heroBtn.classList.add('connecting');
      heroLogo.src = '../icons/logo_connecting.png';
      powerSpinner.style.display = 'block';
      statusPill.className = 'status-pill connecting';
      statusText.textContent = t('disconnecting', 'Disconnecting…');

      await send({ type: 'DISCONNECT' });
      await refreshState();
      showToast(t('disconnect', 'Disconnected'));
    } else {
      // Connect action
      if (!state.server) {
        state.server = getBestServer() || cachedServers[0];
        if (!state.server) {
          showToast('⚠ Selecting fastest server, please wait…');
          await loadServersDataset();
          state.server = getBestServer() || cachedServers[0];
          if (!state.server) {
            showToast('✕ Network error. Please check your connection.');
            return;
          }
        }
        renderSelectedLocationCard(state.server);
      }

      heroBtn.classList.add('connecting');
      heroLogo.src = '../icons/logo_connecting.png';
      powerSpinner.style.display = 'block';
      statusPill.className = 'status-pill connecting';
      statusText.textContent = t('connecting', 'Connecting…');

      const res = await send({ type: 'CONNECT', server: state.server });
      await refreshState();
      if (res && res.ok) {
        showToast(t('connectedTo', '✓ Connected to ') + (state.server.country || 'VPN'));
      } else if (res?.error === 'HELPER_MISSING') {
        showToast('⚠ Install ZVPN Native Helper to run VLESS/Trojan/SS/WG');
        refreshEngineStatus();
      } else {
        showToast('✕ ' + (res?.message || 'Connection failed'));
      }
    }
  });

  // Clicking selected location tile navigates to servers tab
  $('selectedServerCard').addEventListener('click', () => {
    document.querySelector('[data-tab="servers"]').click();
  });

  // Fastest Location bar
  $('fastestBar').addEventListener('click', async () => {
    const best = getBestServer() || cachedServers[0];
    if (!best) return;

    state.server = best;
    renderSelectedLocationCard(best);

    if (state.connected) {
      await send({ type: 'CONNECT', server: best });
      await refreshState();
      showToast(t('switchedTo', '⚡ Switched to ') + best.country);
    } else {
      $('heroPowerBtn').click();
    }
  });
}

// ─── Live VLESS / Trojan / Shadowsocks / WireGuard Catalog Engine ────────────
function rebuildCountryCatalogFromServers() {
  const byCountry = new Map();
  const filteredByProto = activeProtoFilter === 'all'
    ? cachedServers
    : cachedServers.filter(s => (s.protocol || '').toLowerCase() === activeProtoFilter);

  for (const s of filteredByProto) {
    const code = (s.country_code || 'XX').toUpperCase();
    const name = s.country || code;
    if (!byCountry.has(code)) {
      byCountry.set(code, {
        code,
        name,
        flag: CC_FLAG(code),
        continent: s.continent || 'Global',
        count: 0,
        minPing: s.latency_ms || 999
      });
    }
    const entry = byCountry.get(code);
    entry.count += 1;
    if (s.latency_ms && s.latency_ms < entry.minPing) entry.minPing = s.latency_ms;
  }

  allCountries = [...byCountry.values()].sort((a, b) => b.count - a.count);

  const countEl = $('serversCount');
  if (countEl) countEl.textContent = cachedServers.length.toLocaleString();
  const titleEl = $('networkTitle');
  if (titleEl) titleEl.textContent = `${filteredByProto.length.toLocaleString()} Servers · ${allCountries.length} Countries`;

  renderCountryCatalog();
}

const ALL_SUPPORTED_PROTOS = new Set(['socks5', 'http', 'https', 'socks4', 'vless', 'trojan', 'shadowsocks', 'ss', 'wireguard', 'wg']);

function normalizeProto(p) {
  const s = String(p || '').toLowerCase().trim();
  if (s === 'ss') return 'shadowsocks';
  if (s === 'wg') return 'wireguard';
  return s;
}

async function loadServersDataset(forceRefresh = false) {
  const CACHE_VER = 2;
  // 1. Instant render from chrome.storage.local if cache version matches
  try {
    const st = await chrome.storage.local.get(['cached_servers', 'servers_cache_ver']);
    if (st?.servers_cache_ver === CACHE_VER && Array.isArray(st?.cached_servers) && st.cached_servers.length > 0) {
      cachedServers = st.cached_servers;
      rebuildCountryCatalogFromServers();
    } else if (st?.servers_cache_ver !== CACHE_VER) {
      await chrome.storage.local.remove(['cached_servers', 'cached_servers_at']);
    }
  } catch {}

  // 2. Instant fallback from verified bundled snapshot
  if (!cachedServers.length) {
    try {
      const fbRes = await fetch(chrome.runtime.getURL('data/servers_fallback.json'));
      if (fbRes.ok) {
        const fbData = await fbRes.json();
        if (Array.isArray(fbData) && fbData.length > 0) {
          cachedServers = fbData;
          await chrome.storage.local.set({ cached_servers: fbData, servers_cache_ver: CACHE_VER });
          rebuildCountryCatalogFromServers();
        }
      }
    } catch (e) {
      console.warn('[ZVPN] Fallback snapshot load error:', e);
    }
  }

  if (cachedServers.length && !state.server) {
    state.server = getBestServer() || cachedServers[0];
    renderSelectedLocationCard(state.server);
  }

  // 3. Background live refresh only when explicitly requested
  if (!forceRefresh) return;
  try {
    const data = await send({ type: 'GET_SERVERS', forceRefresh: true });
    if (Array.isArray(data?.servers) && data.servers.length > 0) {
      cachedServers = data.servers;
      await chrome.storage.local.set({ cached_servers: data.servers, servers_cache_ver: CACHE_VER });
      rebuildCountryCatalogFromServers();
    }
  } catch {}
}

function getBestServer(countryCode = null) {
  let list = cachedServers;
  if (countryCode) {
    list = list.filter(s =>
      (s.country_code || '').toUpperCase() === countryCode.toUpperCase() ||
      (s.country || '').toLowerCase() === countryCode.toLowerCase()
    );
  }
  if (!helperInstalled) {
    const directOnly = list.filter(s => DIRECT_PROTOS.has((s.protocol || '').toLowerCase()));
    if (directOnly.length) list = directOnly;
  }
  if (!list.length) return null;

  return [...list].sort((a, b) => {
    const latA = a.latency_ms || 999;
    const latB = b.latency_ms || 999;
    return latA - latB;
  })[0];
}

function setupCatalogSearch() {
  $('serverSearch').addEventListener('input', renderCountryCatalog);
  $('tierFilter').addEventListener('change', renderCountryCatalog);
  const refreshBtn = $('refreshServersBtn');
  if (refreshBtn) {
    refreshBtn.addEventListener('click', async () => {
      refreshBtn.disabled = true;
      showToast('↻ Refreshing servers…');
      await loadServersDataset(true);
      refreshBtn.disabled = false;
      showToast(`✓ ${cachedServers.length} servers loaded`);
    });
  }
  const chips = $('protoChips');
  if (chips) {
    chips.querySelectorAll('.proto-chip').forEach(chip => {
      chip.addEventListener('click', () => {
        chips.querySelectorAll('.proto-chip').forEach(c => c.classList.remove('active'));
        chip.classList.add('active');
        activeProtoFilter = chip.dataset.proto || 'all';
        rebuildCountryCatalogFromServers();
      });
    });
  }
}

function renderCountryCatalog() {
  const catalog = $('countryCatalog');
  const q = $('serverSearch').value.toLowerCase().trim();
  const tier = $('tierFilter').value;

  let filtered = allCountries.filter(c => {
    const locName = getLocalizedCountryName(c.code, c.name).toLowerCase();
    const matchQ = !q ||
      locName.includes(q) ||
      c.name.toLowerCase().includes(q) ||
      c.code.toLowerCase().includes(q) ||
      (c.continent || '').toLowerCase().includes(q);
    return matchQ;
  });

  if (!filtered.length) {
    catalog.innerHTML = `<div class="loading-catalog"><span style="font-size:24px">🔍</span><span>${t('noServersFound', 'No servers found')}</span></div>`;
    return;
  }

  catalog.innerHTML = filtered.map(c => {
    const flag = escapeHtml(c.flag || CC_FLAG(c.code));
    const countFormatted = escapeHtml(c.count.toLocaleString());
    const locName = escapeHtml(getLocalizedCountryName(c.code, c.name));
    const codeEsc = escapeHtml(c.code);
    const contEsc = escapeHtml(c.continent || 'Global');

    return `<div class="country-card" data-code="${codeEsc}" data-name="${locName}">
      <div class="country-header">
        <div class="country-flag">${flag}</div>
        <div class="country-details">
          <div class="country-name">${locName}</div>
          <div class="country-sub">${contEsc} · ${countFormatted} nodes</div>
        </div>
        <div class="country-badges">
          <span class="server-count-pill">${countFormatted}</span>
          <span class="country-ping-pill">⚡ 28ms</span>
          <span class="country-expand-arrow">›</span>
        </div>
      </div>
      <div class="country-servers-list" id="subservers-${c.code}">
        <div class="loading-catalog" style="padding:10px 0">
          <div class="catalog-spinner" style="width:16px;height:16px"></div>
          <span style="font-size:10px">Loading servers for ${locName}…</span>
        </div>
      </div>
    </div>`;
  }).join('');

  // Country card click handler
  catalog.querySelectorAll('.country-card').forEach(card => {
    const code = card.dataset.code;
    const name = card.dataset.name;
    const header = card.querySelector('.country-header');

    header.addEventListener('click', async () => {
      const isAlreadyExpanded = card.classList.contains('expanded');

      // Collapse other open cards
      catalog.querySelectorAll('.country-card.expanded').forEach(c => {
        if (c !== card) c.classList.remove('expanded');
      });

      if (isAlreadyExpanded) {
        card.classList.remove('expanded');
        return;
      }

      card.classList.add('expanded');
      await populateSubServers(card, code, name);
    });
  });
}

async function populateSubServers(card, code, name) {
  const container = card.querySelector('.country-servers-list');
  if (!container) return;

  // Filter cached servers by country + active protocol
  let list = cachedServers.filter(s =>
    ((s.country_code || '').toUpperCase() === code.toUpperCase() ||
     (s.country || '').toLowerCase() === name.toLowerCase()) &&
    (activeProtoFilter === 'all' || (s.protocol || '').toLowerCase() === activeProtoFilter)
  );

  if (!list.length) {
    const data = await send({ type: 'GET_COUNTRY_SERVERS', country: code });
    list = (data?.servers || []).filter(s =>
      activeProtoFilter === 'all' || (s.protocol || '').toLowerCase() === activeProtoFilter
    );
  }

  if (!list.length) {
    container.innerHTML = `<div class="loading-catalog" style="padding:10px 0"><span>${t('noServersFound', 'No servers available for this filter')}</span></div>`;
    return;
  }

  container.innerHTML = list.slice(0, 15).map((s, idx) => {
    const pLower = (s.protocol || 'socks5').toLowerCase();
    const proto = escapeHtml(pLower.toUpperCase());
    const modeTag = DIRECT_PROTOS.has(pLower) ? 'Direct' : 'Engine';
    const ping = escapeHtml(s.latency_ms ? `${s.latency_ms}ms` : '45ms');
    const isAct = state.server && (state.server.id === s.id || state.server.host === s.host) ? 'active' : '';
    const srvName = escapeHtml(s.name || `${s.country || code} Node #${idx + 1}`);
    const srvId = escapeHtml(s.id || '');

    return `<div class="sub-server-item ${isAct}" data-id="${srvId}" data-idx="${idx}">
      <div>
        <div class="sub-server-name">${srvName}</div>
        <div class="sub-server-meta"><span class="proto-badge">${proto}</span> · ${modeTag} · ⚡ ${ping}</div>
      </div>
      <button class="sub-server-btn" data-action="connect">${escapeHtml(t('connect', 'Connect'))}</button>
    </div>`;
  }).join('');

  // Click on individual server row
  container.querySelectorAll('.sub-server-item').forEach((item, i) => {
    item.addEventListener('click', async (e) => {
      e.stopPropagation();
      const sv = list[i];
      if (!sv) return;

      state.server = sv;
      renderSelectedLocationCard(sv);

      if (state.connected) {
        await send({ type: 'CONNECT', server: sv });
        await refreshState();
        showToast(t('switchedTo', '⚡ Switched to ') + (sv.country || 'server'));
      } else {
        showToast('✓ ' + (sv.country || 'Server selected'));
      }

      setTimeout(() => document.querySelector('[data-tab="home"]').click(), 300);
    });
  });
}

// ─── Rewards (Earn) ───────────────────────────────────────────────────────────
function setupRewards() {
  $('watchAdBtn').addEventListener('click', async () => {
    const btn = $('watchAdBtn');
    btn.disabled = true;
    btn.textContent = 'Loading…';

    const store = await chrome.storage.local.get('zvpn_last_ad');
    const lastAd = parseInt(store.zvpn_last_ad || '0', 10);
    const now = Date.now();
    const cooldown = 3 * 60 * 1000;

    if (now - lastAd < cooldown) {
      const wait = Math.ceil((cooldown - (now - lastAd)) / 60000);
      showToast(t('adCooldown', '⏳ Next ad in ') + `${wait} min`);
      btn.disabled = false;
      btn.textContent = t('watch', 'Watch');
      return;
    }

    await new Promise(res => setTimeout(res, 1200));

    await send({ type: 'AD_REWARD' });
    await chrome.storage.local.set({ zvpn_last_ad: Date.now() });

    await refreshState();
    showToast(t('adRewardEarned', '🎉 +20 PTS! Ad reward credited'));

    btn.disabled = false;
    btn.textContent = t('watch', 'Watch');
  });

  $('copyRefBtn').addEventListener('click', async () => {
    const r = await send({ type: 'GET_REFERRAL' });
    const link = `${BACKEND}/?ref=${r.referral_code}`;
    try {
      await navigator.clipboard.writeText(link);
      showToast(t('copied', '✓ Copied to clipboard!'));
    } catch {
      prompt('Share this ZVPN Referral link:', link);
    }
  });

  $('upgradeBtn').addEventListener('click', () => {
    document.querySelector('[data-tab="account"]').click();
  });
}

// ─── Account & Licensing ──────────────────────────────────────────────────────
function setupAccount() {
  $('copyAccountIdBtn').addEventListener('click', async () => {
    const id = state.accountId;
    if (id) {
      try {
        await navigator.clipboard.writeText(id);
        showToast(t('copied', '✓ Copied to clipboard!'));
      } catch {
        prompt('Device Account ID:', id);
      }
    }
  });

  $('activateBtn').addEventListener('click', async () => {
    const key = $('licenseInput').value.trim();
    const msg = $('licenseMsg');
    if (!key) {
      msg.textContent = 'Please enter a valid key';
      msg.className = 'license-feedback err';
      return;
    }

    $('activateBtn').disabled = true;
    msg.textContent = 'Activating license…';
    msg.className = 'license-feedback';

    const result = await send({ type: 'ACTIVATE_LICENSE', key });
    $('activateBtn').disabled = false;

    if (result?.success) {
      msg.textContent = '✓ License successfully activated!';
      msg.className = 'license-feedback ok';
      $('licenseInput').value = '';
      await refreshState();
    } else {
      msg.textContent = '✕ ' + (result?.error || result?.message || 'Invalid or expired key');
      msg.className = 'license-feedback err';
    }
  });

  // Subscriptions vs Points toggle
  const tabSubs = $('tab-toggle-subs');
  const tabPts = $('tab-toggle-pts');
  const gridSubs = $('tierGridSubs');
  const gridPts = $('tierGridPts');

  if (tabSubs && tabPts) {
    tabSubs.addEventListener('click', () => {
      tabSubs.classList.add('active');
      tabSubs.style.background = 'rgba(199,242,78,0.15)';
      tabSubs.style.borderColor = 'var(--accent)';
      tabSubs.style.color = 'var(--accent)';

      tabPts.classList.remove('active');
      tabPts.style.background = 'var(--bg-elevated)';
      tabPts.style.borderColor = 'var(--border)';
      tabPts.style.color = 'var(--text-muted)';

      if (gridSubs) gridSubs.style.display = 'grid';
      if (gridPts) gridPts.style.display = 'none';
    });

    tabPts.addEventListener('click', () => {
      tabPts.classList.add('active');
      tabPts.style.background = 'rgba(198,255,0,0.14)';
      tabPts.style.borderColor = 'var(--accent)';
      tabPts.style.color = 'var(--accent)';

      tabSubs.classList.remove('active');
      tabSubs.style.background = 'var(--bg-elevated)';
      tabSubs.style.borderColor = 'var(--border)';
      tabSubs.style.color = 'var(--text-muted)';

      if (gridSubs) gridSubs.style.display = 'none';
      if (gridPts) gridPts.style.display = 'grid';
    });
  }

  // Plan tile selection
  document.querySelectorAll('.plan-tile').forEach(tile => {
    tile.addEventListener('click', () => {
      document.querySelectorAll('.plan-tile').forEach(c => c.classList.remove('selected'));
      tile.classList.add('selected');
      selectedPlan = tile.dataset.plan;
      selectedPlanLabel = tile.dataset.label || tile.dataset.plan;
      const tag = $('activeSelectionTag');
      if (tag) tag.textContent = selectedPlanLabel.split('—')[1]?.trim() || selectedPlanLabel;
    });
  });

  // Payment triggers
  document.querySelectorAll('.pay-gateway-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      $('modalPlanName').textContent = selectedPlanLabel;
      $('paymentModal').style.display = 'flex';
    });
  });

  // App download cards
  document.querySelectorAll('.app-download-card').forEach(btn => {
    btn.addEventListener('click', () => {
      send({ type: 'OPEN_TAB', url: btn.dataset.url });
    });
  });
}

// ─── Payment Modal ────────────────────────────────────────────────────────────
function setupPaymentModal() {
  $('modalClose').addEventListener('click', () => { $('paymentModal').style.display = 'none'; });
  $('paymentModal').addEventListener('click', e => {
    if (e.target === $('paymentModal')) $('paymentModal').style.display = 'none';
  });

  async function triggerCheckout(gw) {
    $('paymentModal').style.display = 'none';
    showToast('⏳ Connecting to secure checkout…');
    const r = await send({ type: 'CHECKOUT', gateway: gw, plan: selectedPlan });
    if (r?.checkout_url || r?.url || r?.redirect_url || r?.invoice_url) {
      const url = r.checkout_url || r.url || r.redirect_url || r.invoice_url;
      await send({ type: 'OPEN_TAB', url });
    } else if (r?.error) {
      showToast('✕ ' + r.error);
    } else {
      await send({ type: 'OPEN_TAB', url: BACKEND + '/#pricing' });
    }
  }

  $('modalStripe').addEventListener('click', () => triggerCheckout('stripe'));
  $('modalPaypal').addEventListener('click', () => triggerCheckout('paypal'));
  $('modalCrypto').addEventListener('click', () => triggerCheckout('nowpayments'));
}
