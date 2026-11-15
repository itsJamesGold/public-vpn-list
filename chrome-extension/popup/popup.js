// ZVPN Chrome Extension — Popup Script
// High-performance state management, localization, live timer, and SW bridge

const SW = chrome.runtime;
const BACKEND = 'https://zvpn-backend.xocqoc.workers.dev';

// ─── Utility ─────────────────────────────────────────────────────────────────
function $(id) { return document.getElementById(id); }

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

function t(key, defVal = '') {
  if (typeof chrome !== 'undefined' && chrome.i18n && chrome.i18n.getMessage) {
    const msg = chrome.i18n.getMessage(key);
    if (msg) return msg;
  }
  return defVal || key;
}

// ─── Flag Helper ─────────────────────────────────────────────────────────────
const CC_FLAG = cc => {
  if (!cc || typeof cc !== 'string' || cc.length !== 2) return '🌐';
  return String.fromCodePoint(...[...cc.toUpperCase()].map(c => 0x1F1E6 + c.charCodeAt(0) - 65));
};

// ─── Format Duration ─────────────────────────────────────────────────────────
function formatDuration(ms) {
  if (!ms || ms < 0) return '00:00:00';
  const sec = Math.floor(ms / 1000) % 60;
  const min = Math.floor(ms / (1000 * 60)) % 60;
  const hr  = Math.floor(ms / (1000 * 60 * 60));
  return [hr, min, sec].map(v => String(v).padStart(2, '0')).join(':');
}

// ─── State ────────────────────────────────────────────────────────────────────
let state = { connected: false, server: null, points: 0, streak: 0, accountId: '', connectedAt: null };
let allServers = [];
let selectedPlan = 'premium_plus_monthly';
let selectedPlanLabel = 'Premium+ Monthly — $9.99';
let timerInterval = null;

// ─── Boot ─────────────────────────────────────────────────────────────────────
document.addEventListener('DOMContentLoaded', async () => {
  // Apply i18n and RTL layout
  applyI18n();

  // Load state from Service Worker
  await refreshState();

  // Setup UI handlers
  setupTabs();
  setupConnect();
  setupServers();
  setupEarn();
  setupAccount();
  setupModal();

  // Load servers dataset
  loadServers();
});

// ─── Localization (i18n) ─────────────────────────────────────────────────────
function applyI18n() {
  const lang = (chrome.i18n && chrome.i18n.getUILanguage) ? chrome.i18n.getUILanguage() : navigator.language;
  const rtlLangs = ['ar', 'fa', 'he', 'ur'];
  const isRTL = rtlLangs.some(l => lang.startsWith(l));

  if (isRTL) {
    document.documentElement.dir = 'rtl';
    document.documentElement.lang = lang;
  }

  // Populate data-i18n elements
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    const msg = t(key);
    if (msg) {
      if (el.tagName === 'INPUT' && el.getAttribute('placeholder')) {
        el.placeholder = msg;
      } else {
        el.textContent = msg;
      }
    }
  });
}

// ─── State Refresh & UI Render ───────────────────────────────────────────────
async function refreshState() {
  const s = await send({ type: 'GET_STATE' });
  if (!s) return;
  state = { ...state, ...s };
  renderState();
}

function startTimer(startTime) {
  if (timerInterval) clearInterval(timerInterval);
  const timerEl = $('connTimer');
  if (!timerEl) return;

  timerEl.style.display = 'block';
  const tick = () => {
    const elapsed = Date.now() - (startTime || Date.now());
    timerEl.textContent = '⏱ ' + formatDuration(elapsed);
  };
  tick();
  timerInterval = setInterval(tick, 1000);
}

function stopTimer() {
  if (timerInterval) {
    clearInterval(timerInterval);
    timerInterval = null;
  }
  const timerEl = $('connTimer');
  if (timerEl) timerEl.style.display = 'none';
}

function renderState() {
  // Header and balance displays
  $('ptsValue').textContent = formatPts(state.points);
  $('ptsHome').textContent  = formatPts(state.points);
  $('earnPts').textContent  = formatPts(state.points) + ' PTS';

  // Streak counters
  $('streakVal').textContent     = state.streak;
  $('streakDayEarn').textContent = state.streak;

  // Connection UI
  const orb    = $('connOrb');
  const label  = $('connLabel');
  const sub    = $('connSub');
  const icon   = $('orbIcon');
  const btn    = $('connectBtn');
  const btnTxt = $('connectBtnText');

  if (state.connected && state.server) {
    orb.classList.add('connected');
    icon.textContent  = '🛡️';
    label.textContent = t('connected', 'Connected');
    label.style.color = 'var(--accent)';
    sub.textContent   = t('trafficProtected', 'Your traffic is encrypted & secured');
    btnTxt.textContent = t('disconnect', 'Disconnect');
    btn.classList.add('disconnecting');
    btn.classList.remove('connecting');

    renderSelectedServer(state.server);
    startTimer(state.connectedAt || Date.now());
  } else {
    orb.classList.remove('connected');
    icon.textContent  = '🔒';
    label.textContent = t('notConnected', 'Not Connected');
    label.style.color = '';
    sub.textContent   = t('trafficUnprotected', 'Your traffic is unprotected');
    btnTxt.textContent = t('connect', 'Connect');
    btn.classList.remove('disconnecting', 'connecting');

    stopTimer();
  }

  // Account ID display
  if ($('accountIdDisplay')) {
    const id = state.accountId || '—';
    $('accountIdDisplay').textContent = id.length > 22 ? id.slice(0, 10) + '…' + id.slice(-8) : id;
  }
}

function renderSelectedServer(server) {
  if (!server) return;
  $('selFlag').textContent = CC_FLAG(server.country_code || server.country);
  $('selName').textContent = server.name || server.country || 'Global Server';

  const host = server.host || server.ip || '—';
  const port = server.port || '1080';
  const proto = (server.protocol || 'SOCKS5').toUpperCase();
  const ping = server.latency_ms ? ` · ⚡ ${server.latency_ms}ms` : '';
  $('selMeta').textContent = `${proto} · ${host}:${port}${ping}`;

  const tierEl = $('selTier');
  tierEl.textContent = server.tier === 'premium_plus' ? 'Premium+' : server.tier === 'premium' ? 'Premium' : 'Free';
  tierEl.className = 'server-tier-badge tier-' + (server.tier || 'free');
}

// ─── Tabs Navigation ──────────────────────────────────────────────────────────
function setupTabs() {
  document.querySelectorAll('.tab-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
      document.querySelectorAll('.tab-panel').forEach(p => p.classList.remove('active'));
      btn.classList.add('active');
      $('tab-' + btn.dataset.tab).classList.add('active');

      if (btn.dataset.tab === 'earn' || btn.dataset.tab === 'account') {
        refreshState();
      }
    });
  });

  $('settingsBtn').addEventListener('click', () => {
    SW.openOptionsPage();
  });
}

// ─── Connect / Disconnect ─────────────────────────────────────────────────────
function setupConnect() {
  $('connectBtn').addEventListener('click', async () => {
    const btn     = $('connectBtn');
    const btnTxt  = $('connectBtnText');
    const spinner = $('connectSpinner');

    if (state.connected) {
      btn.classList.add('connecting');
      btnTxt.textContent = t('disconnecting', 'Disconnecting…');
      spinner.style.display = 'block';

      await send({ type: 'DISCONNECT' });
      spinner.style.display = 'none';
      await refreshState();
      showToast(t('disconnect', 'Disconnected'));
    } else {
      if (!state.server) {
        // Auto-select fastest available server
        state.server = getFastestServer() || allServers[0];
        if (!state.server) {
          showToast('⚠ No servers available. Check internet connection.');
          return;
        }
        renderSelectedServer(state.server);
      }

      btn.classList.add('connecting');
      btnTxt.textContent = t('connecting', 'Connecting…');
      spinner.style.display = 'block';

      await send({ type: 'CONNECT', server: state.server });
      spinner.style.display = 'none';
      await refreshState();
      showToast(t('connectedTo', '✓ Connected to ') + (state.server?.country || 'VPN'));
    }
  });

  // Clicking selected server card opens servers tab
  $('selectedServerCard').addEventListener('click', () => {
    document.querySelector('[data-tab="servers"]').click();
  });
}

// ─── Servers List & Search ───────────────────────────────────────────────────
function setupServers() {
  $('serverSearch').addEventListener('input', filterServers);
  $('tierFilter').addEventListener('change', filterServers);

  // Fastest server quick connect button
  $('fastestServerBtn').addEventListener('click', async () => {
    const fastest = getFastestServer();
    if (!fastest) return;

    state.server = fastest;
    renderSelectedServer(fastest);

    if (state.connected) {
      await send({ type: 'CONNECT', server: fastest });
      await refreshState();
      showToast(t('switchedTo', '⚡ Switched to ') + fastest.country);
    } else {
      document.querySelector('[data-tab="home"]').click();
      setTimeout(() => $('connectBtn').click(), 250);
    }
  });
}

function getFastestServer() {
  if (!allServers.length) return null;
  // Score = lowest latency, highest speed
  return [...allServers].sort((a, b) => {
    const latA = a.latency_ms || 999;
    const latB = b.latency_ms || 999;
    return latA - latB;
  })[0];
}

async function loadServers() {
  const list = $('serverList');
  list.innerHTML = '<div class="loading-state"><div class="spinner"></div><span>Loading servers…</span></div>';

  const data = await send({ type: 'GET_SERVERS' });
  allServers = data?.servers || [];

  $('serversCount').textContent = allServers.length ? formatPts(allServers.length) : '—';

  const fastest = getFastestServer();
  if (fastest && $('fastestSub')) {
    $('fastestSub').textContent = `${fastest.country || 'Global'} (${fastest.latency_ms || 25}ms · ${fastest.protocol || 'SOCKS5'})`;
  }

  // Pre-select server if none active
  if (!state.server && allServers.length) {
    state.server = fastest || allServers[0];
    renderSelectedServer(state.server);
  }

  renderServerList(allServers);
}

function filterServers() {
  const q    = $('serverSearch').value.toLowerCase().trim();
  const tier = $('tierFilter').value;

  const filtered = allServers.filter(s => {
    const matchQ = !q ||
      (s.country || '').toLowerCase().includes(q) ||
      (s.country_name || '').toLowerCase().includes(q) ||
      (s.country_code || '').toLowerCase().includes(q) ||
      (s.host || s.ip || '').includes(q) ||
      (s.protocol || '').toLowerCase().includes(q);

    const matchT = !tier || s.tier === tier;
    return matchQ && matchT;
  });

  renderServerList(filtered);
}

function renderServerList(servers) {
  const list = $('serverList');
  if (!servers.length) {
    list.innerHTML = `<div class="loading-state"><span style="font-size:24px">🔍</span><span>${t('noServersFound', 'No servers found')}</span></div>`;
    return;
  }

  list.innerHTML = servers.slice(0, 150).map(s => {
    const flag    = CC_FLAG(s.country_code || s.country);
    const tierCls = 'tier-' + (s.tier || 'free');
    const tierLbl = s.tier === 'premium_plus' ? 'Premium+' : s.tier === 'premium' ? 'Premium' : 'Free';
    const pts     = s.points_cost_per_min || 1;
    const isAct   = state.server && (state.server.id === s.id || state.server.host === s.host) ? 'active' : '';

    const ping = s.latency_ms ? `${s.latency_ms}ms` : '35ms';
    const pingCls = (s.latency_ms || 35) < 70 ? 'ping-fast' : ((s.latency_ms || 35) < 160 ? 'ping-med' : 'ping-slow');
    const speed = s.speed_mbps ? (s.speed_mbps > 999 ? (s.speed_mbps/1000).toFixed(1) + 'G' : Math.round(s.speed_mbps) + 'M') : '';

    return `<div class="server-item ${isAct}" data-id="${s.id || ''}" data-host="${s.host || ''}">
      <div class="si-flag">${flag}</div>
      <div class="si-info">
        <div class="si-name">${s.name || s.country || 'Global Server'}</div>
        <div class="si-meta">${(s.protocol || 'SOCKS5').toUpperCase()} · ${pts} pts/min</div>
      </div>
      <div class="si-stats">
        <span class="si-ping ${pingCls}">⚡ ${ping}</span>
        ${speed ? `<span class="si-speed">🚀 ${speed}</span>` : ''}
      </div>
      <div class="si-tier ${tierCls}">${tierLbl}</div>
    </div>`;
  }).join('');

  // Click handlers
  list.querySelectorAll('.server-item').forEach(el => {
    el.addEventListener('click', async () => {
      const host = el.dataset.host;
      const id   = el.dataset.id;
      const sv   = allServers.find(s => (id && s.id === id) || (host && s.host === host));
      if (!sv) return;

      list.querySelectorAll('.server-item').forEach(e => e.classList.remove('active'));
      el.classList.add('active');

      state.server = sv;
      renderSelectedServer(sv);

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

// ─── Earn & Rewards ───────────────────────────────────────────────────────────
function setupEarn() {
  $('watchAdBtn').addEventListener('click', async () => {
    const btn = $('watchAdBtn');
    btn.disabled = true;
    btn.textContent = 'Loading…';

    const lastAd = parseInt(localStorage.getItem('zvpn_last_ad') || '0');
    const now = Date.now();
    const cooldown = 3 * 60 * 1000; // 3 minutes cooldown

    if (now - lastAd < cooldown) {
      const wait = Math.ceil((cooldown - (now - lastAd)) / 60000);
      showToast(t('adCooldown', '⏳ Next ad in ') + `${wait} min`);
      btn.disabled = false;
      btn.textContent = t('watch', 'Watch');
      return;
    }

    // Interactive rewarded viewing experience
    await new Promise(res => setTimeout(res, 1200));

    await send({ type: 'AD_REWARD' });
    localStorage.setItem('zvpn_last_ad', String(Date.now()));

    await refreshState();
    showToast(t('adRewardEarned', '🎉 +20 PTS! Ad reward earned'));

    btn.disabled = false;
    btn.textContent = t('watch', 'Watch');
  });

  // Referral link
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
  // Copy Account ID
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

  // License key activation
  $('activateBtn').addEventListener('click', async () => {
    const key = $('licenseInput').value.trim();
    const msg = $('licenseMsg');
    if (!key) {
      msg.textContent = 'Please enter a valid key';
      msg.className = 'license-msg err';
      return;
    }

    $('activateBtn').disabled = true;
    msg.textContent = 'Activating license…';
    msg.className = 'license-msg';

    const result = await send({ type: 'ACTIVATE_LICENSE', key });
    $('activateBtn').disabled = false;

    if (result?.success) {
      msg.textContent = '✓ License successfully activated!';
      msg.className = 'license-msg ok';
      $('licenseInput').value = '';
      await refreshState();
    } else {
      msg.textContent = '✕ ' + (result?.error || result?.message || 'Invalid or expired key');
      msg.className = 'license-msg err';
    }
  });

  // Plan selector cards
  document.querySelectorAll('.plan-card').forEach(card => {
    card.addEventListener('click', () => {
      document.querySelectorAll('.plan-card').forEach(c => c.classList.remove('selected'));
      card.classList.add('selected');
      selectedPlan = card.dataset.plan;
      selectedPlanLabel = card.dataset.plan === 'premium_plus_monthly'
        ? 'Premium+ Monthly — $9.99'
        : 'Premium Monthly — $4.99';
    });
  });

  // Payment methods
  document.querySelectorAll('.pay-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      $('modalPlanName').textContent = selectedPlanLabel;
      $('paymentModal').style.display = 'flex';
    });
  });

  // External downloads & apps
  document.querySelectorAll('.app-link-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      send({ type: 'OPEN_TAB', url: btn.dataset.url });
    });
  });
}

// ─── Payment Modal ────────────────────────────────────────────────────────────
function setupModal() {
  $('modalClose').addEventListener('click', () => { $('paymentModal').style.display = 'none'; });
  $('paymentModal').addEventListener('click', e => {
    if (e.target === $('paymentModal')) $('paymentModal').style.display = 'none';
  });

  async function triggerCheckout(gw) {
    $('paymentModal').style.display = 'none';
    showToast('⏳ Connecting to secure checkout…');
    const r = await send({ type: 'CHECKOUT', gateway: gw, plan: selectedPlan });
    if (r?.checkout_url || r?.url || r?.redirect_url) {
      const url = r.checkout_url || r.url || r.redirect_url;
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
