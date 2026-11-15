// ZVPN Options Page Script
const SW = chrome.runtime;

function send(msg) {
  return new Promise(res => SW.sendMessage(msg, res));
}

async function load() {
  // Apply RTL if locale is RTL
  const lang = (chrome.i18n && chrome.i18n.getUILanguage) ? chrome.i18n.getUILanguage() : navigator.language;
  if (['ar', 'fa', 'he', 'ur'].some(l => lang.startsWith(l))) {
    document.documentElement.dir = 'rtl';
  }

  // Load state from SW
  const s = await send({ type: 'GET_STATE' });
  if (s) {
    document.getElementById('optPts').textContent    = s.points || 0;
    document.getElementById('optStreak').textContent = s.streak || 0;
    const id = s.accountId || '—';
    document.getElementById('optAcct').textContent   = id;
  }

  // Load saved preferences
  const prefs = await chrome.storage.local.get([
    'autoConnect', 'killSwitch', 'prefProtocol', 'prefTier',
    'notifConnect', 'notifStreak', 'notifPoints', 'lang'
  ]);

  document.getElementById('autoConnect').checked  = prefs.autoConnect  ?? false;
  document.getElementById('killSwitch').checked   = prefs.killSwitch   ?? false;
  document.getElementById('prefProtocol').value   = prefs.prefProtocol ?? '';
  document.getElementById('prefTier').value       = prefs.prefTier     ?? '';
  document.getElementById('notifConnect').checked = prefs.notifConnect ?? true;
  document.getElementById('notifStreak').checked  = prefs.notifStreak  ?? true;
  document.getElementById('notifPoints').checked  = prefs.notifPoints  ?? false;
  document.getElementById('langSelect').value     = prefs.lang         ?? navigator.language.slice(0, 2);
}

document.getElementById('saveBtn').addEventListener('click', async () => {
  const btn = document.getElementById('saveBtn');
  const msg = document.getElementById('saveStatus');
  btn.disabled = true;
  btn.textContent = 'Saving…';

  await chrome.storage.local.set({
    autoConnect:   document.getElementById('autoConnect').checked,
    killSwitch:    document.getElementById('killSwitch').checked,
    prefProtocol:  document.getElementById('prefProtocol').value,
    prefTier:      document.getElementById('prefTier').value,
    notifConnect:  document.getElementById('notifConnect').checked,
    notifStreak:   document.getElementById('notifStreak').checked,
    notifPoints:   document.getElementById('notifPoints').checked,
    lang:          document.getElementById('langSelect').value,
  });

  btn.textContent = 'Save Settings';
  btn.disabled    = false;
  msg.textContent = '✓ Settings successfully saved!';
  msg.className   = 'status-msg ok';
  setTimeout(() => { msg.textContent = ''; }, 3000);
});

document.getElementById('resetPoints').addEventListener('click', async () => {
  if (!confirm('Reset locally cached points?')) return;
  await chrome.storage.local.set({ points_balance: 0, points_synced_at: 0 });
  document.getElementById('optPts').textContent = '0';
  document.getElementById('saveStatus').textContent = '✓ Points reset.';
  document.getElementById('saveStatus').className   = 'status-msg ok';
});

document.getElementById('clearAll').addEventListener('click', async () => {
  if (!confirm('This will remove all ZVPN local data. Continue?')) return;
  await chrome.storage.local.clear();
  await chrome.storage.session.clear();
  document.getElementById('saveStatus').textContent = '✓ All data cleared. Please reopen extension.';
  document.getElementById('saveStatus').className   = 'status-msg ok';
});

load();
