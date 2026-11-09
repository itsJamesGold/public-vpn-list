// ZVPN Chrome Extension — Popup Script
// Handles all UI interactions, state management, and messaging with service worker

const SW = chrome.runtime;
const BACKEND = 'https://zvpn-backend.xocqoc.workers.dev';

// ─── Utility ─────────────────────────────────────────────────────────────────
function $(id) { return document.getElementById(id); }
function send(msg) {
  return new Promise(res => SW.sendMessage(msg, res));
}
function showToast(msg, duration = 2500) {
  const t = $('toast');
  t.textContent = msg;
  t.classList.add('show');
  setTimeout(() => t.classList.remove('show'), duration);
}
function formatPts(n) {
  if (n >= 1000000) return (n/1000000).toFixed(1) + 'M';
  if (n >= 1000)    return (n/1000).toFixed(1) + 'K';
  return String(n);
}

// ─── Flag helper ─────────────────────────────────────────────────────────────
const CC_FLAG = cc => {
  if (!cc || cc.length !== 2) return '🌐';
  return String.fromCodePoint(...[...cc.toUpperCase()].map(c => 0x1F1E6 + c.charCodeAt(0) - 65));
};

// ─── State ────────────────────────────────────────────────────────────────────
let state = { connected: false, server: null, points: 0, streak: 0, accountId: '' };
let allServers = [];
let selectedPlan = 'premium_monthly';
let selectedPlanLabel = 'Premium Monthly — $4.99';

// ─── Boot ─────────────────────────────────────────────────────────────────────
document.addEventListener('DOMContentLoaded', async () => {
  // Apply RTL if needed
  applyLocale();

  // Load state from SW
  await refreshState();

  // Setup all UI handlers
  setupTabs();
  setupConnect();
  setupServers();
  setupEarn();
  setupAccount();
  setupModal();

  // Load servers in background
  loadServers();
});

// ─── Locale / RTL ────────────────────────────────────────────────────────────
function applyLocale() {
  const lang = chrome.i18n ? chrome.i18n.getUILanguage() : navigator.language;
  const rtlLangs = ['ar', 'fa', 'he', 'ur'];
  if (rtlLangs.some(l => lang.startsWith(l))) {
    document.documentElement.dir = 'rtl';
    document.documentElement.lang = lang;
  }
}

// ─── State Refresh ───────────────────────────────────────────────────────────
async function refreshState() {
  const s = await send({ type: 'GET_STATE' });
  if (!s) return;
  state = { ...state, ...s };
  renderState();
}

function renderState() {
  // Header points
  $('ptsValue').textContent = formatPts(state.points);
  $('ptsHome').textContent  = formatPts(state.points);
  $('earnPts').textContent  = formatPts(state.points) + ' PTS';

  // Streak
  $('streakVal').textContent     = state.streak;
  $('streakDayEarn').textContent = state.streak;

  // Connection orb
  const orb   = $('connOrb');
  const label = $('connLabel');
  const sub   = $('connSub');
  const icon  = $('orbIcon');
  const btn   = $('connectBtn');
  const btnTxt= $('connectBtnText');

  if (state.connected && state.server) {
    orb.classList.add('connected');
    icon.textContent  = '🛡️';
    label.textContent = 'Connected';
    label.style.color = 'var(--accent)';
    sub.textContent   = `${state.server.country || '—'} · ${state.server.protocol || 'Proxy'}`;
    btnTxt.textContent = '⬛ Disconnect';
    btn.classList.add('disconnecting');
    btn.classList.remove('connecting');

    // Update selected server card
    renderSelectedServer(state.server);
  } else {
    orb.classList.remove('connected');
    icon.textContent  = '🔒';
    label.textContent = 'Not Connected';
    label.style.color = '';
    sub.textContent   = 'Your traffic is unprotected';
    btnTxt.textContent = '⚡ Connect';
    btn.classList.remove('disconnecting', 'connecting');
  }

  // Account ID
  if ($('accountIdDisplay')) {
    const id = state.accountId || '—';
    $('accountIdDisplay').textContent = id.length > 20 ? id.slice(0,10) + '…' + id.slice(-8) : id;
  }
}

function renderSelectedServer(server) {
  if (!server) return;
  $('selFlag').textContent = CC_FLAG(server.country_code || server.country);
  $('selName').textContent = server.country || server.name || 'Unknown';
  $('selMeta').textContent = `${server.protocol || 'Proxy'} · ${server.ip || '—'}:${server.port || '—'}`;
  const tierEl = $('selTier');
  tierEl.textContent = server.tier === 'premium_plus' ? 'Premium+' : server.tier === 'premium' ? 'Premium' : 'Free';
  tierEl.className  = 'server-tier-badge tier-' + (server.tier || 'free');
}

// ─── Tabs ─────────────────────────────────────────────────────────────────────
function setupTabs() {
  document.querySelectorAll('.tab-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
      document.querySelectorAll('.tab-panel').forEach(p => p.classList.remove('active'));
      btn.classList.add('active');
      $('tab-' + btn.dataset.tab).classList.add('active');

      // Refresh data on tab switch
      if (btn.dataset.tab === 'earn')    refreshState();
      if (btn.dataset.tab === 'account') refreshState();
    });
  });
  $('settingsBtn').addEventListener('click', () => {
    SW.openOptionsPage();
  });
}

// ─── Connect/Disconnect ───────────────────────────────────────────────────────
function setupConnect() {
  $('connectBtn').addEventListener('click', async () => {
    const btn    = $('connectBtn');
    const btnTxt = $('connectBtnText');
    const spinner = $('connectSpinner');

    if (state.connected) {
      // Disconnect
      btn.classList.add('connecting');
      btnTxt.textContent = 'Disconnecting…';
      spinner.style.display = 'block';
      await send({ type: 'DISCONNECT' });
      spinner.style.display = 'none';
      await refreshState();
    } else {
      // Need a server selected
      if (!state.server) {
        // Auto-select best free server
        const best = allServers.find(s => s.tier === 'free') || allServers[0];
        if (!best) {
          showToast('⚠ No servers available. Try again.');
          return;
        }
        state.server = best;
        renderSelectedServer(best);
      }

      btn.classList.add('connecting');
      btnTxt.textContent = 'Connecting…';
      spinner.style.display = 'block';
      await send({ type: 'CONNECT', server: state.server });
      spinner.style.display = 'none';
      await refreshState();
      showToast('✓ Connected to ' + (state.server?.country || 'VPN'));
    }
  });

  // Clicking selected server card → go to servers tab
  $('selectedServerCard').addEventListener('click', () => {
    document.querySelector('[data-tab="servers"]').click();
  });
}

// ─── Servers ──────────────────────────────────────────────────────────────────
function setupServers() {
  $('serverSearch').addEventListener('input', filterServers);
  $('tierFilter').addEventListener('change', filterServers);
}

async function loadServers() {
  const list = $('serverList');
  list.innerHTML = '<div class="loading-state"><div class="spinner"></div><span>Loading servers…</span></div>';

  const data = await send({ type: 'GET_SERVERS' });
  allServers = data?.servers || [];

  // Update server count
  $('serversCount').textContent = allServers.length || '—';

  // Auto-select best free server if none selected
  if (!state.server && allServers.length) {
    const best = allServers.find(s => s.tier === 'free') || allServers[0];
    state.server = best;
    renderSelectedServer(best);
  }

  renderServerList(allServers);
}

function filterServers() {
  const q    = $('serverSearch').value.toLowerCase();
  const tier = $('tierFilter').value;
  let filtered = allServers.filter(s => {
    const matchQ = !q ||
      (s.country || '').toLowerCase().includes(q) ||
      (s.country_code || '').toLowerCase().includes(q) ||
      (s.ip || '').includes(q);
    const matchT = !tier || s.tier === tier;
    return matchQ && matchT;
  });
  renderServerList(filtered);
}

function renderServerList(servers) {
  const list = $('serverList');
  if (!servers.length) {
    list.innerHTML = '<div class="loading-state"><span style="font-size:24px">🔍</span><span>No servers found</span></div>';
    return;
  }

  list.innerHTML = servers.slice(0, 150).map(s => {
    const flag    = CC_FLAG(s.country_code || s.country);
    const tierCls = 'tier-' + (s.tier || 'free');
    const tierLbl = s.tier === 'premium_plus' ? 'Premium+' : s.tier === 'premium' ? 'Premium' : 'Free';
    const pts     = s.points_cost_per_min || 1;
    const isAct   = state.server && state.server.id === s.id ? 'active' : '';

    return `<div class="server-item ${isAct}" data-id="${s.id || ''}" data-idx="${servers.indexOf(s)}">
      <div class="si-flag">${flag}</div>
      <div class="si-info">
        <div class="si-name">${s.country || 'Unknown'}</div>
        <div class="si-meta">${s.protocol || 'Proxy'} · ${pts} pts/min</div>
      </div>
      <div class="si-tier ${tierCls}">${tierLbl}</div>
    </div>`;
  }).join('');

  // Click handlers
  list.querySelectorAll('.server-item').forEach((el, i) => {
    el.addEventListener('click', async () => {
      const idx = parseInt(el.dataset.idx);
      const sv  = servers[idx];
      if (!sv) return;

      // Update selection
      list.querySelectorAll('.server-item').forEach(e => e.classList.remove('active'));
      el.classList.add('active');

      state.server = sv;
      renderSelectedServer(sv);

      // If already connected, reconnect with new server
      if (state.connected) {
        await send({ type: 'CONNECT', server: sv });
        await refreshState();
        showToast('⚡ Switched to ' + (sv.country || 'server'));
      } else {
        showToast('✓ Selected: ' + (sv.country || 'server'));
      }

      // Switch to home tab
      setTimeout(() => document.querySelector('[data-tab="home"]').click(), 400);
    });
  });
}

// ─── Earn ─────────────────────────────────────────────────────────────────────
function setupEarn() {
  // Watch Ad
  $('watchAdBtn').addEventListener('click', async () => {
    const btn = $('watchAdBtn');
    btn.disabled = true;
    btn.textContent = 'Loading…';

    // Cooldown: 1 ad per 5 mins
    const lastAd = parseInt(localStorage.getItem('zvpn_last_ad') || '0');
    const now = Date.now();
    if (now - lastAd < 5 * 60 * 1000) {
      const wait = Math.ceil((5 * 60 * 1000 - (now - lastAd)) / 60000);
      showToast(`⏳ Next ad available in ${wait} min`);
      btn.disabled = false;
      btn.textContent = 'Watch';
      return;
    }

    // Simulate ad (open a new tab as "ad experience")
    await new Promise(res => setTimeout(res, 1500));

    const result = await send({ type: 'AD_REWARD' });
    localStorage.setItem('zvpn_last_ad', String(Date.now()));

    await refreshState();
    showToast('🎉 +20 PTS! Ad reward earned');

    btn.disabled = false;
    btn.textContent = 'Watch';

    // Cooldown visual
    btn.textContent = '5min ⏳';
    setTimeout(() => { btn.textContent = 'Watch'; }, 5 * 60 * 1000);
  });

  // Copy referral link
  $('copyRefBtn').addEventListener('click', async () => {
    const r = await send({ type: 'GET_REFERRAL' });
    const link = `${BACKEND}/?ref=${r.referral_code}`;
    try {
      await navigator.clipboard.writeText(link);
      showToast('📋 Referral link copied!');
    } catch {
      // Fallback: show in alert
      prompt('Copy your referral link:', link);
    }
  });

  // Upgrade button
  $('upgradeBtn').addEventListener('click', () => {
    document.querySelector('[data-tab="account"]').click();
    setTimeout(() => $('paymentModal').style.display = 'flex', 100);
  });
}

// ─── Account ──────────────────────────────────────────────────────────────────
function setupAccount() {
  // License activation
  $('activateBtn').addEventListener('click', async () => {
    const key = $('licenseInput').value.trim();
    const msg = $('licenseMsg');
    if (!key) { msg.textContent = 'Please enter a key'; msg.className = 'license-msg err'; return; }

    $('activateBtn').disabled = true;
    msg.textContent = 'Activating…'; msg.className = 'license-msg';

    const result = await send({ type: 'ACTIVATE_LICENSE', key });
    $('activateBtn').disabled = false;

    if (result?.success) {
      msg.textContent = '✓ License activated! Enjoy your plan.';
      msg.className   = 'license-msg ok';
      $('licenseInput').value = '';
      await refreshState();
    } else {
      msg.textContent = '✕ ' + (result?.error || result?.message || 'Invalid or expired key');
      msg.className   = 'license-msg err';
    }
  });

  // Plan selection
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

  // Payment buttons
  document.querySelectorAll('.pay-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      $('modalPlanName').textContent = selectedPlanLabel;
      $('paymentModal').style.display = 'flex';
    });
  });

  // App links
  document.querySelectorAll('.app-link-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      send({ type: 'OPEN_TAB', url: btn.dataset.url });
    });
  });
}

// ─── Payment Modal ────────────────────────────────────────────────────────────
function setupModal() {
  $('modalClose').addEventListener('click', () => $('paymentModal').style.display = 'none');
  $('paymentModal').addEventListener('click', e => {
    if (e.target === $('paymentModal')) $('paymentModal').style.display = 'none';
  });

  async function checkout(gw) {
    $('paymentModal').style.display = 'none';
    showToast('⏳ Preparing checkout…');
    const r = await send({ type: 'CHECKOUT', gateway: gw, plan: selectedPlan });
    if (r?.checkout_url || r?.url || r?.redirect_url) {
      const url = r.checkout_url || r.url || r.redirect_url;
      await send({ type: 'OPEN_TAB', url });
    } else if (r?.error) {
      showToast('✕ Error: ' + r.error);
    } else {
      // Fallback: open pricing page
      await send({ type: 'OPEN_TAB', url: BACKEND + '/#pricing' });
    }
  }

  $('modalStripe').addEventListener('click',  () => checkout('stripe'));
  $('modalPaypal').addEventListener('click',  () => checkout('paypal'));
  $('modalCrypto').addEventListener('click',  () => checkout('nowpayments'));
}
