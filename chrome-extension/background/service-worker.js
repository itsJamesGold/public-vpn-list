// ZVPN Chrome Extension — Service Worker (MV3)
// Handles: Proxy management, WebRTC leak shield, Points engine, Alarms, Notifications, Backend sync

const BACKEND = 'https://zvpn-backend.xocqoc.workers.dev';
const CONNECT_ALARM = 'zvpn_session_tick';
const STREAK_ALARM  = 'zvpn_daily_streak';
const POINTS_SYNC_ALARM = 'zvpn_points_sync';

// ─── State helpers ──────────────────────────────────────────────────────────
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

// ─── WebRTC Leak Shield ─────────────────────────────────────────────────────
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

// ─── Account ID ─────────────────────────────────────────────────────────────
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
  try {
    const accountId = await getAccountId();
    const r = await fetch(`${BACKEND}${path}`, {
      headers: {
        'X-Device-ID': accountId,
        'X-Platform': 'chrome-extension',
        'Accept': 'application/json'
      }
    });
    if (!r.ok) throw new Error(`HTTP ${r.status}`);
    return await r.json();
  } catch (e) {
    console.warn('[ZVPN SW] apiGet error:', e);
    return null;
  }
}

async function apiPost(path, body = {}) {
  try {
    const accountId = await getAccountId();
    const r = await fetch(`${BACKEND}${path}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'X-Device-ID': accountId,
        'X-Platform': 'chrome-extension',
        'Accept': 'application/json'
      },
      body: JSON.stringify({ ...body, account_id: accountId, device_id: accountId })
    });
    if (!r.ok) throw new Error(`HTTP ${r.status}`);
    return await r.json();
  } catch (e) {
    console.warn('[ZVPN SW] apiPost error:', e);
    return null;
  }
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

// ─── Proxy Management ────────────────────────────────────────────────────────
async function applyProxy(server) {
  return new Promise((resolve) => {
    const host = server?.host || server?.ip;
    const port = parseInt(server?.port) || 1080;

    if (!server || !host) {
      chrome.proxy.settings.clear({ scope: 'regular' }, () => {
        resolve(false);
      });
      return;
    }

    const protocol = (server.protocol || 'socks5').toLowerCase();
    let scheme = 'socks5';
    if (protocol.includes('https')) scheme = 'https';
    else if (protocol.includes('http')) scheme = 'http';
    else if (protocol.includes('socks4')) scheme = 'socks4';
    else scheme = 'socks5'; // Default fallback for SOCKS/V2Ray/Shadowsocks

    const config = {
      mode: 'fixed_servers',
      rules: {
        singleProxy: {
          scheme: scheme,
          host: host,
          port: port
        },
        bypassList: ['localhost', '127.0.0.1', '::1', '<local>']
      }
    };

    chrome.proxy.settings.set({ value: config, scope: 'regular' }, () => {
      if (chrome.runtime.lastError) {
        console.warn('[ZVPN SW] Proxy set warning:', chrome.runtime.lastError.message);
      }
      resolve(true);
    });
  });
}

async function clearProxy() {
  return new Promise((resolve) => {
    chrome.proxy.settings.clear({ scope: 'regular' }, () => {
      resolve(true);
    });
  });
}

// ─── Connection Logic ────────────────────────────────────────────────────────
async function connect(server) {
  await updateBadge('connecting');
  const success = await applyProxy(server);
  await setWebRTCShield(true);

  const now = Date.now();
  await setState('connected', true);
  await setState('connected_server', server);
  await setState('connected_at', now);
  await setSession('vpn_active', true);

  // Start session tick (every 1 min = points earned)
  await chrome.alarms.clear(CONNECT_ALARM);
  await chrome.alarms.create(CONNECT_ALARM, { periodInMinutes: 1 });

  await updateBadge('connected');

  // Desktop notification
  try {
    chrome.notifications.create('zvpn_connected', {
      type: 'basic',
      iconUrl: 'icons/icon48.png',
      title: 'ZVPN Connected ✓',
      message: `Protected via ${server.country || 'Global Server'} (${server.protocol || 'SOCKS5'})`
    });
  } catch {}

  return success;
}

async function disconnect() {
  await clearProxy();
  await setWebRTCShield(false);

  await setState('connected', false);
  await setState('connected_server', null);
  await setState('connected_at', null);
  await setSession('vpn_active', false);
  await chrome.alarms.clear(CONNECT_ALARM);

  await updateBadge('disconnected');

  try {
    chrome.notifications.create('zvpn_disconnected', {
      type: 'basic',
      iconUrl: 'icons/icon48.png',
      title: 'ZVPN Disconnected',
      message: 'Your connection has been disconnected.'
    });
  } catch {}

  return true;
}

// ─── Daily Streak ────────────────────────────────────────────────────────────
async function checkDailyStreak() {
  const lastStreak = await getState('last_streak_date', null);
  const today = new Date().toDateString();
  if (lastStreak === today) return;

  const streak = (await getState('streak_count', 0)) + 1;
  await setState('streak_count', streak);
  await setState('last_streak_date', today);

  // Award streak bonus points locally + sync to backend
  const bonus = Math.min(streak * 5, 50); // max 50 pts/day
  await addLocalPoints(bonus);

  // Sync claim with backend
  await apiPost('/api/v1/user/claim-streak', { streak_day: streak, bonus_points: bonus });

  try {
    chrome.notifications.create('zvpn_streak', {
      type: 'basic',
      iconUrl: 'icons/icon48.png',
      title: `🔥 Day ${streak} Streak!`,
      message: `+${bonus} bonus points for staying active today!`
    });
  } catch {}
}

// ─── Alarm Handler ───────────────────────────────────────────────────────────
chrome.alarms.onAlarm.addListener(async (alarm) => {
  if (alarm.name === CONNECT_ALARM) {
    const isConn = await getState('connected', false);
    if (!isConn) return;

    const server = await getState('connected_server', null);
    const tier = server?.tier || 'free';
    const pts = tier === 'premium_plus' ? 10 : tier === 'premium' ? 4 : 1;
    await addLocalPoints(pts);

    // Sync to backend periodically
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

// ─── Message Handler (from popup/options) ───────────────────────────────────
chrome.runtime.onMessage.addListener((msg, sender, sendResponse) => {
  handleMessage(msg).then(sendResponse).catch(e => sendResponse({ error: e.message }));
  return true; // keep channel open for async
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
      const ok = await connect(msg.server);
      return { ok };
    }

    case 'DISCONNECT': {
      const ok = await disconnect();
      return { ok };
    }

    case 'GET_SERVERS': {
      const data = await apiGet('/api/v1/servers?limit=250');
      return data || { servers: [] };
    }

    case 'GET_POINTS': {
      const pts = await syncPointsFromBackend();
      return { points: pts };
    }

    case 'AD_REWARD': {
      const pts = await addLocalPoints(20);
      const nonce = Math.random().toString(36).slice(2) + Date.now().toString(36);
      await apiPost(`/api/v1/user/ad-reward?reward_points=20&nonce=${nonce}&timestamp=${Date.now()}`, {
        reward_points: 20,
        source: 'chrome_ext'
      });
      return { points: pts };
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
        success_url: 'https://zvpn-backend.xocqoc.workers.dev/#payment-success',
        cancel_url: 'https://zvpn-backend.xocqoc.workers.dev/#payment-cancel'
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

// ─── Lifecycle / Startup ─────────────────────────────────────────────────────
chrome.runtime.onInstalled.addListener(async (details) => {
  if (details.reason === 'install') {
    // Award welcome bonus
    await addLocalPoints(100);
    await setState('streak_count', 1);
    await setState('install_date', Date.now());
  }

  // Setup alarms
  await chrome.alarms.create(STREAK_ALARM, { periodInMinutes: 60 });
  await chrome.alarms.create(POINTS_SYNC_ALARM, { periodInMinutes: 10 });

  await checkDailyStreak();
});

chrome.runtime.onStartup.addListener(async () => {
  await checkDailyStreak();
  const wasConnected = await getState('connected', false);
  const server = await getState('connected_server', null);
  if (wasConnected && server) {
    await applyProxy(server);
    await updateBadge('connected');
    await setWebRTCShield(true);
  } else {
    await updateBadge('disconnected');
    await setWebRTCShield(false);
  }
});
