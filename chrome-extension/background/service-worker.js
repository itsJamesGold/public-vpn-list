// ZVPN Chrome Extension — Service Worker (MV3)
// Handles: Proxy management, Points engine, Alarms, Notifications, Backend sync

const BACKEND = 'https://zvpn-backend.xocqoc.workers.dev';
const CONNECT_ALARM = 'zvpn_session_tick';
const STREAK_ALARM  = 'zvpn_daily_streak';
const POINTS_SYNC_ALARM = 'zvpn_points_sync';

// ─── State helpers ──────────────────────────────────────────────────────────
async function getState(key, def = null) {
  const r = await chrome.storage.local.get(key);
  return r[key] !== undefined ? r[key] : def;
}
async function setState(key, val) {
  await chrome.storage.local.set({ [key]: val });
}
async function getSession(key, def = null) {
  try {
    const r = await chrome.storage.session.get(key);
    return r[key] !== undefined ? r[key] : def;
  } catch { return def; }
}
async function setSession(key, val) {
  try { await chrome.storage.session.set({ [key]: val }); } catch {}
}

// ─── Account ID ─────────────────────────────────────────────────────────────
async function getAccountId() {
  let id = await getState('account_id');
  if (!id) {
    id = 'ext_' + Math.random().toString(36).slice(2) + Date.now().toString(36);
    await setState('account_id', id);
  }
  return id;
}

// ─── Backend API ─────────────────────────────────────────────────────────────
async function apiGet(path) {
  try {
    const accountId = await getAccountId();
    const r = await fetch(`${BACKEND}${path}`, {
      headers: { 'X-Device-ID': accountId, 'X-Platform': 'chrome-extension' }
    });
    if (!r.ok) throw new Error(`HTTP ${r.status}`);
    return await r.json();
  } catch (e) {
    console.warn('[ZVPN SW] apiGet error:', e);
    return null;
  }
}

async function apiPost(path, body) {
  try {
    const accountId = await getAccountId();
    const r = await fetch(`${BACKEND}${path}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'X-Device-ID': accountId,
        'X-Platform': 'chrome-extension'
      },
      body: JSON.stringify({ ...body, account_id: accountId })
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
  if (data && typeof data.points === 'number') {
    await setState('points_balance', data.points);
    await setState('points_synced_at', Date.now());
    return data.points;
  }
  return await getLocalPoints();
}

// ─── Proxy Management ────────────────────────────────────────────────────────
async function applyProxy(server) {
  return new Promise((resolve) => {
    if (!server || !server.ip || !server.port) {
      chrome.proxy.settings.clear({ scope: 'regular' }, resolve);
      return;
    }

    const protocol = (server.protocol || 'socks5').toLowerCase();
    let scheme = 'socks5';
    if (protocol.includes('http')) scheme = 'http';
    else if (protocol.includes('socks4')) scheme = 'socks4';

    const config = {
      mode: 'fixed_servers',
      rules: {
        singleProxy: {
          scheme: scheme,
          host: server.ip,
          port: parseInt(server.port) || 1080
        },
        bypassList: ['localhost', '127.0.0.1', '::1']
      }
    };

    chrome.proxy.settings.set({ value: config, scope: 'regular' }, resolve);
  });
}

async function clearProxy() {
  return new Promise((resolve) => {
    chrome.proxy.settings.clear({ scope: 'regular' }, resolve);
  });
}

// ─── Connection Logic ────────────────────────────────────────────────────────
async function connect(server) {
  await applyProxy(server);
  await setState('connected', true);
  await setState('connected_server', server);
  await setState('connected_at', Date.now());
  await setSession('vpn_active', true);

  // Start session tick (every 1 min = points earned)
  await chrome.alarms.clear(CONNECT_ALARM);
  await chrome.alarms.create(CONNECT_ALARM, { periodInMinutes: 1 });

  // Notify
  chrome.notifications.create('zvpn_connected', {
    type: 'basic',
    iconUrl: '../icons/icon48.png',
    title: 'ZVPN Connected ✓',
    message: `Connected to ${server.country || 'VPN'} — ${server.protocol || 'Proxy'}`
  });
}

async function disconnect() {
  await clearProxy();
  await setState('connected', false);
  await setState('connected_server', null);
  await setSession('vpn_active', false);
  await chrome.alarms.clear(CONNECT_ALARM);

  chrome.notifications.create('zvpn_disconnected', {
    type: 'basic',
    iconUrl: '../icons/icon48.png',
    title: 'ZVPN Disconnected',
    message: 'Your connection has been closed.'
  });
}

// ─── Daily Streak ────────────────────────────────────────────────────────────
async function checkDailyStreak() {
  const lastStreak = await getState('last_streak_date', null);
  const today = new Date().toDateString();
  if (lastStreak === today) return;

  const streak = await getState('streak_count', 0) + 1;
  await setState('streak_count', streak);
  await setState('last_streak_date', today);

  // Award streak bonus points locally + sync to backend
  const bonus = Math.min(streak * 5, 50); // max 50 pts/day
  await addLocalPoints(bonus);

  // Try to sync streak with backend
  await apiPost('/api/v1/user/streak', { streak_day: streak, bonus_points: bonus });

  chrome.notifications.create('zvpn_streak', {
    type: 'basic',
    iconUrl: '../icons/icon48.png',
    title: `🔥 Day ${streak} Streak!`,
    message: `+${bonus} bonus points for staying active!`
  });
}

// ─── Alarm Handler ───────────────────────────────────────────────────────────
chrome.alarms.onAlarm.addListener(async (alarm) => {
  if (alarm.name === CONNECT_ALARM) {
    // Award points per minute of connection
    const server = await getState('connected_server', null);
    if (!server) return;
    const tier = server.tier || 'free';
    const pts = tier === 'premium_plus' ? 10 : tier === 'premium' ? 4 : 1;
    await addLocalPoints(pts);

    // Sync to backend every 5 mins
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
      const [connected, server, points, streak, accountId] = await Promise.all([
        getState('connected', false),
        getState('connected_server', null),
        getLocalPoints(),
        getState('streak_count', 0),
        getAccountId()
      ]);
      return { connected, server, points, streak, accountId };
    }

    case 'CONNECT': {
      await connect(msg.server);
      return { ok: true };
    }

    case 'DISCONNECT': {
      await disconnect();
      return { ok: true };
    }

    case 'GET_SERVERS': {
      const data = await apiGet('/api/v1/servers?limit=200');
      return data || { servers: [] };
    }

    case 'GET_POINTS': {
      const pts = await syncPointsFromBackend();
      return { points: pts };
    }

    case 'AD_REWARD': {
      // Award ad points locally
      const pts = await addLocalPoints(20);
      // Sync to backend
      await apiPost('/api/v1/user/ad-reward', { reward_points: 20, source: 'chrome_ext' });
      return { points: pts };
    }

    case 'ACTIVATE_LICENSE': {
      const result = await apiPost('/api/v1/license/activate', { license_key: msg.key });
      return result || { success: false, error: 'Network error' };
    }

    case 'GET_REFERRAL': {
      const accountId = await getAccountId();
      return { referral_code: accountId.slice(-8).toUpperCase(), account_id: accountId };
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

// ─── Startup ─────────────────────────────────────────────────────────────────
chrome.runtime.onInstalled.addListener(async (details) => {
  if (details.reason === 'install') {
    // Award welcome bonus
    await addLocalPoints(100);
    await setState('streak_count', 0);
    await setState('install_date', Date.now());
  }

  // Setup recurring alarms
  await chrome.alarms.create(STREAK_ALARM, { periodInMinutes: 60 }); // check hourly
  await chrome.alarms.create(POINTS_SYNC_ALARM, { periodInMinutes: 10 });

  // Check streak on install/update
  await checkDailyStreak();
});

chrome.runtime.onStartup.addListener(async () => {
  await checkDailyStreak();
  // Restore proxy if was connected
  const wasConnected = await getState('connected', false);
  const server = await getState('connected_server', null);
  if (wasConnected && server) {
    await applyProxy(server);
  }
});
