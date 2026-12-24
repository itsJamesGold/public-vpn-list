import {
  SUPPORTED_PROTOCOLS,
  normalizeProtocol,
  requiresNativeHelper,
  isSupportedServer,
  checkEngineStatus,
  startCoreForServer,
  stopCore
} from './engine.js';

function getNotifStrings(lang) {
  const S = {
    ar: {
      connTitle: 'ZVPN متصل ✓',
      connMsg: (c, p) => `محمي عبر ${c} (${p})`,
      discTitle: 'تم قطع اتصال ZVPN',
      discMsg: 'تم إنهاء اتصالك الآمن بنجاح.',
      streakTitle: (d) => `🔥 سلسلة اليوم ${d}!`,
      streakMsg: (b) => `+${b} نقطة إضافية لاستمرارك اليوم!`
    },
    es: {
      connTitle: 'ZVPN Conectado ✓',
      connMsg: (c, p) => `Protegido mediante ${c} (${p})`,
      discTitle: 'ZVPN Desconectado',
      discMsg: 'Tu conexión segura ha sido cerrada.',
      streakTitle: (d) => `🔥 ¡Racha del Día ${d}!`,
      streakMsg: (b) => `¡+${b} puntos extra por mantenerte activo hoy!`
    },
    fr: {
      connTitle: 'ZVPN Connecté ✓',
      connMsg: (c, p) => `Protégé via ${c} (${p})`,
      discTitle: 'ZVPN Déconnecté',
      discMsg: 'Votre connexion sécurisée a été fermée.',
      streakTitle: (d) => `🔥 Série du Jour ${d} !`,
      streakMsg: (b) => `+${b} points bonus pour votre activité aujourd'hui !`
    },
    de: {
      connTitle: 'ZVPN Verbunden ✓',
      connMsg: (c, p) => `Geschützt über ${c} (${p})`,
      discTitle: 'ZVPN Getrennt',
      discMsg: 'Ihre sichere Verbindung wurde geschlossen.',
      streakTitle: (d) => `🔥 Serie Tag ${d}!`,
      streakMsg: (b) => `+${b} Bonuspunkte für deine Aktivität heute!`
    },
    ru: {
      connTitle: 'ZVPN Подключено ✓',
      connMsg: (c, p) => `Защищено через ${c} (${p})`,
      discTitle: 'ZVPN Отключено',
      discMsg: 'Ваше безопасное соединение закрыто.',
      streakTitle: (d) => `🔥 Серия: День ${d}!`,
      streakMsg: (b) => `+${b} бонусных баллов за активность сегодня!`
    },
    zh: {
      connTitle: 'ZVPN 已连接 ✓',
      connMsg: (c, p) => `已通过 ${c} (${p}) 保护`,
      discTitle: 'ZVPN 已断开',
      discMsg: '您的安全连接已关闭。',
      streakTitle: (d) => `🔥 连续连接第 ${d} 天！`,
      streakMsg: (b) => `今日保持活跃获得 +${b} 奖励积分！`
    },
    en: {
      connTitle: 'ZVPN Connected ✓',
      connMsg: (c, p) => `Protected via ${c} (${p})`,
      discTitle: 'ZVPN Disconnected',
      discMsg: 'Your connection has been disconnected.',
      streakTitle: (d) => `🔥 Day ${d} Streak!`,
      streakMsg: (b) => `+${b} bonus points for staying active today!`
    }
  };
  const key = (lang || 'en').toLowerCase().split('-')[0];
  return S[key] || S.en;
}

function getLocalizedCountry(code, name, lang) {
  try {
    const dn = new Intl.DisplayNames([lang || 'en'], { type: 'region' });
    const loc = dn.of((code || '').toUpperCase());
    if (loc && loc !== (code || '').toUpperCase()) return loc;
  } catch (e) {}
  return name || code || 'Global Server';
}

// ZVPN Chrome Extension — Enterprise Service Worker (MV3)
// Real-time proxy routing, WebRTC anti-leak shield, points engine, multi-country server catalog

const BACKENDS = [
  'https://z-vpn.site',
  'https://zvpn-backend.itsbaask.workers.dev'
];
const CONNECT_ALARM = 'zvpn_session_tick';
const STREAK_ALARM  = 'zvpn_daily_streak';
const POINTS_SYNC_ALARM = 'zvpn_points_sync';

// ─── State Helpers ──────────────────────────────────────────────────────────
async function getState(key, def = null) {
  try {
    const r = await chrome.storage.local.get(key);
    return r[key] !== undefined ? r[key] : def;
  } catch {
    return def;
  }
}

async function setState(key, val) {
  try {
    await chrome.storage.local.set({ [key]: val });
  } catch (e) {
    console.warn('[ZVPN SW] setState error:', e);
  }
}

async function getSession(key, def = null) {
  try {
    const r = await chrome.storage.session.get(key);
    return r[key] !== undefined ? r[key] : def;
  } catch {
    return def;
  }
}

async function setSession(key, val) {
  try {
    await chrome.storage.session.set({ [key]: val });
  } catch {}
}

// ─── Toolbar Action Badge ───────────────────────────────────────────────────
async function updateBadge(status) {
  try {
    if (status === 'connected') {
      await chrome.action.setBadgeText({ text: 'ON' });
      await chrome.action.setBadgeBackgroundColor({ color: '#2ed573' });
      await chrome.action.setTitle({ title: 'ZVPN: Protected ✓' });
    } else if (status === 'connecting') {
      await chrome.action.setBadgeText({ text: '…' });
      await chrome.action.setBadgeBackgroundColor({ color: '#ffa502' });
      await chrome.action.setTitle({ title: 'ZVPN: Connecting…' });
    } else {
      await chrome.action.setBadgeText({ text: '' });
      await chrome.action.setTitle({ title: 'ZVPN: Disconnected' });
    }
  } catch (e) {
    console.warn('[ZVPN SW] updateBadge error:', e);
  }
}

// ─── WebRTC Anti-Leak Shield ────────────────────────────────────────────────
async function setWebRTCShield(enable) {
  try {
    if (chrome.privacy && chrome.privacy.network && chrome.privacy.network.webRTCIPHandlingPolicy) {
      if (enable) {
        chrome.privacy.network.webRTCIPHandlingPolicy.set({
          value: 'disable_non_proxied_udp',
          scope: 'regular'
        });
      } else {
        chrome.privacy.network.webRTCIPHandlingPolicy.clear({ scope: 'regular' });
      }
    }
  } catch (e) {
    console.warn('[ZVPN SW] WebRTC Shield warning:', e);
  }
}

// ─── Unique Device Account ──────────────────────────────────────────────────
async function getAccountId() {
  let id = await getState('account_id');
  if (!id) {
    id = 'ext_' + Math.random().toString(36).slice(2, 10) + Date.now().toString(36);
    await setState('account_id', id);
  }
  return id;
}

// ─── Backend API ─────────────────────────────────────────────────────────────
async function apiGet(path) {
  const accountId = await getAccountId();
  for (const base of BACKENDS) {
    try {
      const controller = new AbortController();
      const timer = setTimeout(() => controller.abort(), 15000);
      const r = await fetch(`${base}${path}`, {
        signal: controller.signal,
        headers: {
          'X-Device-ID': accountId,
          'X-Platform': 'chrome-extension',
          'Accept': 'application/json'
        }
      });
      clearTimeout(timer);
      if (r.ok) return await r.json();
    } catch (e) {
      console.warn(`[ZVPN SW] apiGet error on ${base}:`, e.message || e);
    }
  }
  return null;
}

async function apiPost(path, body = {}) {
  const accountId = await getAccountId();
  for (const base of BACKENDS) {
    try {
      const controller = new AbortController();
      const timer = setTimeout(() => controller.abort(), 8000);
      const r = await fetch(`${base}${path}`, {
        method: 'POST',
        signal: controller.signal,
        headers: {
          'Content-Type': 'application/json',
          'X-Device-ID': accountId,
          'X-Platform': 'chrome-extension',
          'Accept': 'application/json'
        },
        body: JSON.stringify({ ...body, account_id: accountId, device_id: accountId })
      });
      clearTimeout(timer);
      if (r.ok) return await r.json();
      if (r.status < 500) {
        const errBody = await r.json().catch(() => ({ error: `HTTP ${r.status}` }));
        return { success: false, ...errBody, _status: r.status };
      }
    } catch (e) {
      console.warn(`[ZVPN SW] apiPost error on ${base}:`, e.message || e);
    }
  }
  return null;
}

// ─── Points Engine ───────────────────────────────────────────────────────────
async function getLocalPoints() {
  return await getState('points_balance', 0);
}

async function addLocalPoints(n) {
  const cur = await getLocalPoints();
  const next = Math.max(0, cur + n);
  await setState('points_balance', next);
  return next;
}

async function syncPointsFromBackend() {
  const accountId = await getAccountId();
  const data = await apiGet(`/api/v1/user/points?account_id=${accountId}`);
  if (data) {
    const pts = data.total_points !== undefined ? data.total_points : data.points;
    if (typeof pts === 'number') {
      await setState('points_balance', pts);
      await setState('points_synced_at', Date.now());
      if (data.streak_days) await setState('streak_count', data.streak_days);
      if (data.referral_code) await setState('referral_code', data.referral_code);
      return pts;
    }
  }
  return await getLocalPoints();
}

// ─── Proxy Management (Firefox proxy.onRequest + Noctis Native Host) ────────
let activeFirefoxProxy = null;

function isBypassHost(urlStr) {
  try {
    const h = new URL(urlStr).hostname.toLowerCase();
    return h === 'localhost' || h === '127.0.0.1' || h === '::1' || h.endsWith('.local');
  } catch {
    return false;
  }
}

const fxProxyApi = globalThis.browser?.proxy || chrome.proxy;
if (fxProxyApi?.onRequest) {
  fxProxyApi.onRequest.addListener(
    (details) => {
      if (!activeFirefoxProxy || isBypassHost(details.url)) {
        return { type: 'direct' };
      }
      const pType = activeFirefoxProxy.scheme === 'socks5' || activeFirefoxProxy.scheme === 'socks4'
        ? 'socks'
        : activeFirefoxProxy.scheme === 'https' ? 'https' : 'http';
      return {
        type: pType,
        host: activeFirefoxProxy.host,
        port: activeFirefoxProxy.port,
        ...(pType === 'socks' ? { proxyDNS: true } : {})
      };
    },
    { urls: ['<all_urls>'] }
  );
}

async function applyProxyEndpoint(scheme, host, port) {
  activeFirefoxProxy = { scheme, host, port: parseInt(port, 10) };
  await setState('active_firefox_proxy', activeFirefoxProxy);
  return true;
}

async function fetchSupportedServersFromBackend(forceRefresh = false) {
  const cached = await getState('cached_servers', []);
  const cachedAt = await getState('cached_servers_at', 0);
  if (!forceRefresh && Array.isArray(cached) && cached.length > 0 && (Date.now() - cachedAt < 10 * 60 * 1000)) {
    return cached;
  }

  let list = [];
  for (const base of BACKENDS) {
    try {
      const controller = new AbortController();
      const timer = setTimeout(() => controller.abort(), 15000);
      const r = await fetch(`${base}/api/v1/servers?platform=firefox&light=true&limit=1500`, {
        signal: controller.signal,
        headers: { 'Accept': 'application/json' }
      });
      clearTimeout(timer);
      if (r.ok) {
        const data = await r.json();
        if (Array.isArray(data?.servers) && data.servers.length > 0) {
          list = data.servers;
          break;
        }
      }
    } catch (e) {
      console.warn(`[ZVPN SW] Direct server fetch error on ${base}:`, e?.message || e);
    }
  }

  const seen = new Set();
  const merged = [];
  for (const s of list) {
    if (!isSupportedServer(s)) continue;
    const key = s.id || `${normalizeProtocol(s.protocol)}:${s.host}:${s.port}`;
    if (seen.has(key)) continue;
    seen.add(key);
    merged.push({
      ...s,
      protocol: normalizeProtocol(s.protocol)
    });
  }

  if (merged.length > 0) {
    await setState('cached_servers', merged);
    await setState('cached_servers_at', Date.now());
    return merged;
  }
  return Array.isArray(cached) ? cached : [];
}

async function clearProxy() {
  activeFirefoxProxy = null;
  await setState('active_firefox_proxy', null);
  return true;
}

// ─── Connection Lifecycle ────────────────────────────────────────────────────
// ─── Zero-Cost 3-Fail Auto-Remove & Same-Country Premium Gift Fallback ───────
async function handleServerConnectionFailure(server) {
  if (!server || !server.id) return null;
  const fails = (await getState('server_fail_counts', {})) || {};
  const nextCount = (fails[server.id] || 0) + 1;
  fails[server.id] = nextCount;
  await setState('server_fail_counts', fails);

  if (nextCount < 3) return null;

  // 3rd failure reached: remove server locally + notify backend (0 KV cost) + gift fallback!
  delete fails[server.id];
  await setState('server_fail_counts', fails);

  const removed = (await getState('removed_dead_servers', [])) || [];
  if (!removed.includes(server.id)) {
    removed.push(server.id);
    if (removed.length > 500) removed.shift();
    await setState('removed_dead_servers', removed);
  }

  const cached = (await getState('cached_servers', [])) || [];
  const filtered = cached.filter(s => s.id !== server.id);
  await setState('cached_servers', filtered);

  const cc = (server.country_code || '').toUpperCase();
  let giftServer = null;

  // Fire-and-forget crowd report to Worker (returns gift_server from same country)
  try {
    const resp = await apiPost('/api/v1/servers/report-dead', {
      server_id: server.id,
      country_code: cc
    });
    if (resp && resp.gift_server) giftServer = resp.gift_server;
  } catch {}

  if (!giftServer && filtered.length > 0) {
    const sameCountry = filtered.filter(s => (s.country_code || '').toUpperCase() === cc && !removed.includes(s.id));
    sameCountry.sort((a, b) => {
      const gA = (a.tier === 'premium_plus' || a.tier === 'premium') ? 0 : 1;
      const gB = (b.tier === 'premium_plus' || b.tier === 'premium') ? 0 : 1;
      if (gA !== gB) return gA - gB;
      return (a.latency_ms || 150) - (b.latency_ms || 150);
    });
    giftServer = sameCountry[0] || null;
  }

  if (giftServer) {
    try {
      const lang = await getState('zvpn_lang', 'en');
      const isAr = lang === 'ar';
      chrome.notifications.create('zvpn_gift_fallback', {
        type: 'basic',
        iconUrl: 'icons/icon48.png',
        title: isAr ? '🎁 هدية خادم بريميوم مجاني' : '🎁 Free Premium Gift Server',
        message: isAr
          ? 'تمت إزالة الخادم المعطّل بسبب الضغط، وتم توصيلك بخادم بريميوم مجاني من الدولة نفسها كهدية منّا هذه المرة.'
          : 'Dead server removed due to high load — connected you to a FREE Premium server from the same country!'
      });
    } catch {}
    await connect(giftServer);
  }
  return giftServer;
}

if (chrome.proxy && chrome.proxy.onProxyError) {
  chrome.proxy.onProxyError.addListener(async (details) => {
    const isConn = await getState('connected', false);
    const srv = await getState('connected_server', null);
    if (isConn && srv && details && details.fatal) {
      await handleServerConnectionFailure(srv);
    }
  });
}

async function probeActiveProxy(timeoutMs = 4500) {
  try {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), timeoutMs);
    const res = await fetch('https://cp.cloudflare.com/generate_204', {
      method: 'GET',
      cache: 'no-store',
      signal: controller.signal
    });
    clearTimeout(timer);
    return res.status === 204 || res.ok;
  } catch {
    return false;
  }
}

async function connect(server, allowFailover = true) {
  await updateBadge('connecting');
  let success = false;
  let socksPort = null;

  if (requiresNativeHelper(server)) {
    try {
      socksPort = await startCoreForServer(server);
      success = await applyProxyEndpoint('socks5', '127.0.0.1', socksPort);
    } catch (err) {
      await updateBadge('disconnected');
      const msg = err?.message || String(err);
      if (msg.includes('HELPER_MISSING') || msg.includes('Specified native messaging host not found')) {
        return { ok: false, error: 'HELPER_MISSING', message: msg };
      }
      return { ok: false, error: 'ENGINE_FAILED', message: msg };
    }
  } else {
    // Direct browser proxy (SOCKS5 / HTTP / HTTPS / SOCKS4) — zero external helper required
    await stopCore();
    const host = server?.host || server?.ip;
    const port = parseInt(server?.port, 10) || 1080;
    const p = normalizeProtocol(server?.protocol || 'socks5');
    const scheme = p === 'https' ? 'https' : p === 'http' ? 'http' : p === 'socks4' ? 'socks4' : 'socks5';
    success = await applyProxyEndpoint(scheme, host, port);
    if (success) {
      const alive = await probeActiveProxy(4500);
      if (!alive) {
        await clearProxy();
        // Drop dead server from local cache
        const cached = (await getState('cached_servers', [])) || [];
        const remaining = cached.filter(s => s.id !== server.id && !(s.host === host && s.port === port));
        await setState('cached_servers', remaining);

        if (allowFailover && remaining.length > 0) {
          const fallback = remaining.find(s => !requiresNativeHelper(s));
          if (fallback) {
            return await connect(fallback, false);
          }
        }
        await updateBadge('disconnected');
        return { ok: false, error: 'PROXY_DEAD', message: 'Proxy server did not respond. Please pick another server.' };
      }
    }
  }

  if (!success) {
    await clearProxy();
    await stopCore();
    await updateBadge('disconnected');
    return { ok: false, error: 'PROXY_FAILED' };
  }
  await setWebRTCShield(true);

  const now = Date.now();
  await setState('connected', true);
  await setState('connected_server', server);
  await setState('connected_at', now);
  await setSession('vpn_active', true);

  await chrome.alarms.clear(CONNECT_ALARM);
  await chrome.alarms.create(CONNECT_ALARM, { periodInMinutes: 1 });

  await updateBadge('connected');

  try {
    const lang = await getState('zvpn_lang', 'en');
    const strings = getNotifStrings(lang);
    const cName = getLocalizedCountry(server.country_code || server.country, server.country || server.name, lang);
    chrome.notifications.create('zvpn_connected', {
      type: 'basic',
      iconUrl: 'icons/icon48.png',
      title: strings.connTitle,
      message: strings.connMsg(cName, (server.protocol || 'VLESS').toUpperCase())
    });
  } catch {}

  return { ok: true, socksPort };
}

async function disconnect() {
  await clearProxy();
  await stopCore();
  await setWebRTCShield(false);

  await setState('connected', false);
  await setState('connected_server', null);
  await setState('connected_at', null);
  await setSession('vpn_active', false);
  await chrome.alarms.clear(CONNECT_ALARM);

  await updateBadge('disconnected');

  try {
    const lang = await getState('zvpn_lang', 'en');
    const strings = getNotifStrings(lang);
    chrome.notifications.create('zvpn_disconnected', {
      type: 'basic',
      iconUrl: 'icons/icon48.png',
      title: strings.discTitle,
      message: strings.discMsg
    });
  } catch {}

  return true;
}

// ─── Daily Streak Claim ──────────────────────────────────────────────────────
async function checkDailyStreak() {
  const lastStreak = await getState('last_streak_date', null);
  const today = new Date().toDateString();
  if (lastStreak === today) return;

  const streak = (await getState('streak_count', 0)) + 1;
  await setState('streak_count', streak);
  await setState('last_streak_date', today);

  const bonus = Math.min(streak * 5, 50);
  await addLocalPoints(bonus);

  await apiPost('/api/v1/user/claim-streak', { streak_day: streak, bonus_points: bonus });

  try {
    const lang = await getState('zvpn_lang', 'en');
    const strings = getNotifStrings(lang);
    chrome.notifications.create('zvpn_streak', {
      type: 'basic',
      iconUrl: 'icons/icon48.png',
      title: strings.streakTitle(streak),
      message: strings.streakMsg(bonus)
    });
  } catch {}
}

// ─── Alarms ──────────────────────────────────────────────────────────────────
chrome.alarms.onAlarm.addListener(async (alarm) => {
  if (alarm.name === CONNECT_ALARM) {
    const isConn = await getState('connected', false);
    if (!isConn) return;

    const server = await getState('connected_server', null);
    const tier = server?.tier || 'free';
    const pts = tier === 'premium_plus' ? 10 : tier === 'premium' ? 4 : 1;
    await addLocalPoints(pts);

    const lastSync = await getState('points_synced_at', 0);
    if (Date.now() - lastSync > 5 * 60 * 1000) {
      await syncPointsFromBackend();
    }
  }

  if (alarm.name === STREAK_ALARM) {
    await checkDailyStreak();
  }

  if (alarm.name === POINTS_SYNC_ALARM) {
    await syncPointsFromBackend();
  }
});

// ─── Firefox Proxy Error Failover ─────────────────────────────────────────────
if (globalThis.browser?.proxy?.onError) {
  globalThis.browser.proxy.onError.addListener(async (err) => {
    console.warn('[ZVPN Firefox] Proxy error detected:', err);
    const activeServer = await getState('connected_server', null);
    if (activeServer) {
      await handleServerConnectionFailure(activeServer);
    }
  });
}

// ─── Message Dispatcher & Lifecycle Cleanup ──────────────────────────────────
chrome.runtime.onMessage.addListener((msg, sender, sendResponse) => {
  handleMessage(msg).then(sendResponse).catch(e => sendResponse({ error: e.message }));
  return true;
});

async function handleMessage(msg) {
  switch (msg.type) {
    case 'GET_STATE': {
      const [connected, server, points, streak, accountId, connectedAt] = await Promise.all([
        getState('connected', false),
        getState('connected_server', null),
        getLocalPoints(),
        getState('streak_count', 0),
        getAccountId(),
        getState('connected_at', null)
      ]);
      return { connected, server, points, streak, accountId, connectedAt };
    }

    case 'CONNECT': {
      return await connect(msg.server);
    }

    case 'DISCONNECT': {
      const ok = await disconnect();
      return { ok };
    }

    case 'GET_ENGINE_STATUS': {
      return await checkEngineStatus();
    }

    case 'SET_STATE': {
      if (msg.key) await setState(msg.key, msg.value);
      return { ok: true };
    }

    case 'SET_WEBRTC': {
      const enabled = Boolean(msg.enabled);
      await setState('webrtc_shield', enabled);
      await setWebRTCShield(enabled);
      return { ok: true, enabled };
    }

    case 'GET_SERVERS': {
      const servers = await fetchSupportedServersFromBackend(Boolean(msg.forceRefresh));
      return { servers };
    }

    case 'GET_COUNTRY_SERVERS': {
      const servers = await fetchSupportedServersFromBackend(false);
      const cc = (msg.country || '').toUpperCase();
      const filtered = servers.filter(s => (s.country_code || '').toUpperCase() === cc);
      return { servers: filtered };
    }

    case 'GET_POINTS': {
      const pts = await syncPointsFromBackend();
      return { points: pts };
    }

    case 'AD_REWARD': {
      const nonce = Math.random().toString(36).slice(2) + Date.now().toString(36);
      const res = await apiPost(`/api/v1/user/ad-reward?reward_points=20&nonce=${nonce}&timestamp=${Date.now()}`, {
        reward_points: 20,
        source: 'firefox_ext'
      });
      if (!res || res.error || res.success === false) {
        return { ok: false, error: res?.error || 'Ad reward rejected by server', points: await getLocalPoints() };
      }
      const pts = Number.isFinite(res.total_points) ? res.total_points : await addLocalPoints(Number(res.granted_points || 20));
      await setState('points_balance', pts);
      return { ok: true, points: pts };
    }

    case 'ACTIVATE_LICENSE': {
      const result = await apiPost('/api/v1/license/activate', { license_key: msg.key });
      return result || { success: false, error: 'Network error' };
    }

    case 'GET_REFERRAL': {
      const accountId = await getAccountId();
      let ref = await getState('referral_code', null);
      if (!ref) {
        ref = 'ZVPN-' + accountId.slice(-6).toUpperCase();
      }
      return { referral_code: ref, account_id: accountId };
    }

    case 'CHECKOUT': {
      const result = await apiPost(`/api/v1/checkout/${msg.gateway}`, {
        plan: msg.plan,
        currency: msg.currency || 'USD',
        success_url: 'https://z-vpn.site/#payment-success',
        cancel_url: 'https://z-vpn.site/#payment-cancel'
      });
      return result || { success: false };
    }

    case 'OPEN_TAB': {
      chrome.tabs.create({ url: msg.url });
      return { ok: true };
    }

    default:
      return { error: 'Unknown message type' };
  }
}

// ─── Bootstrap ───────────────────────────────────────────────────────────────
chrome.runtime.onInstalled.addListener(async (details) => {
  if (details.reason === 'install') {
    await addLocalPoints(100);
    await setState('streak_count', 1);
    await setState('install_date', Date.now());
  }

  await chrome.alarms.create(STREAK_ALARM, { periodInMinutes: 60 });
  await chrome.alarms.create(POINTS_SYNC_ALARM, { periodInMinutes: 10 });

  await checkDailyStreak();
});

chrome.runtime.onStartup.addListener(async () => {
  await checkDailyStreak();
  const wasConnected = await getState('connected', false);
  const server = await getState('connected_server', null);
  if (wasConnected && server) {
    const res = await connect(server);
    if (!res?.ok) {
      await clearProxy();
      await setState('connected', false);
      await updateBadge('disconnected');
      await setWebRTCShield(false);
    }
  } else {
    await updateBadge('disconnected');
    await setWebRTCShield(false);
  }
});
