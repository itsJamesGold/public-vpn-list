import fs from 'fs';

// 1. Patch website.js
const webPath = 'c:/VPN/backend/src/website.js';
let webContent = fs.readFileSync(webPath, 'utf8');

// Update watchAdForPointsWeb
const startMarker = 'window.watchAdForPointsWeb = async function() {';
const startIndex = webContent.indexOf(startMarker);
const endMarker = 'async function claimDailyStreakWeb() {';
const endIndex = webContent.indexOf(endMarker, startIndex);

if (startIndex === -1 || endIndex === -1) {
  console.error('Markers not found in website.js');
  process.exit(1);
}

const newWatchAdFn = `window.watchAdForPointsWeb = async function() {
  const btn = document.getElementById('acc-watch-ad-btn');
  if (btn) {
    btn.disabled = true;
    btn.innerHTML = '<span style="display:inline-block;animation:spin 1s linear infinite;">⏳</span> ' + (currentLang === 'ar' ? 'جارٍ تحميل الإعلان...' : 'Loading Ad...');
  }

  // Open the Monetag Direct Link in a new tab
  try {
    window.open('https://uplcm.com/4/12319668', '_blank', 'noopener');
  } catch (_) {}

  // Create an engaging Cyberpunk Reward Modal
  let adModal = document.getElementById('zvpn-ad-watcher-modal');
  if (!adModal) {
    adModal = document.createElement('div');
    adModal.id = 'zvpn-ad-watcher-modal';
    adModal.className = 'modal-backdrop';
    adModal.style.cssText = 'position:fixed;inset:0;background:rgba(6,9,19,0.88);backdrop-filter:blur(10px);z-index:99999;display:flex;align-items:center;justify-content:center;padding:16px;';
    document.body.appendChild(adModal);
  }

  const isAr = currentLang === 'ar';
  adModal.innerHTML = 
    '<div style="background:#0c101d;border:1px solid #00E5FF;border-radius:18px;width:100%;max-width:440px;padding:24px;box-shadow:0 0 40px rgba(0,229,255,0.25);text-align:center;position:relative;direction:' + (isAr ? 'rtl' : 'ltr') + ';">' +
      '<div style="font-size:2rem;margin-bottom:8px;">🎁</div>' +
      '<h3 style="font-size:1.25rem;font-weight:800;color:#fff;margin:0 0 6px;">' + (isAr ? 'إعلان الراعي الرسمي' : 'Official Sponsor Ad') + '</h3>' +
      '<p style="font-size:0.85rem;color:#8E9BAE;margin:0 0 14px;">' + (isAr ? 'تم فتح إعلان الراعي الرسمي. تصفح الإعلان لمدة <b style="color:#C6FF00;">10 ثوانٍ</b> لتحصل فوراً على <b style="color:#C6FF00;">+10 نقاط مجانية</b>!' : 'Sponsor ad opened. View it for <b style="color:#C6FF00;">10 seconds</b> to earn <b style="color:#C6FF00;">+10 Free Reward Points</b>!') + '</p>' +
      '<a href="https://uplcm.com/4/12319668" target="_blank" rel="noopener" style="display:inline-flex;align-items:center;gap:6px;margin-bottom:16px;padding:8px 16px;border-radius:8px;background:rgba(0,229,255,0.12);border:1px solid #00E5FF;color:#00E5FF;font-size:0.8rem;font-weight:700;text-decoration:none;">' +
        '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg> ' +
        (isAr ? '🔗 فتح الإعلان مجدداً إذا لم يفتح تلقائياً' : '🔗 Reopen Sponsor Ad') +
      '</a>' +
      '<div style="background:#060913;border:1px solid rgba(255,255,255,0.08);border-radius:12px;padding:16px;margin-bottom:16px;position:relative;overflow:hidden;">' +
        '<div style="display:flex;align-items:center;justify-content:center;gap:8px;margin-bottom:8px;">' +
          '<div style="width:10px;height:10px;border-radius:50%;background:#C6FF00;animation:pulse 1.5s infinite;"></div>' +
          '<span style="font-size:0.8rem;color:#00E5FF;font-weight:700;font-family:var(--font-mono);">' + (isAr ? 'التحقق من مشاهدة إعلان الراعي...' : 'VERIFYING SPONSOR AD STREAM...') + '</span>' +
        '</div>' +
        '<div style="width:100%;height:8px;background:rgba(255,255,255,0.1);border-radius:4px;overflow:hidden;">' +
          '<div id="ad-progress-bar" style="width:0%;height:100%;background:linear-gradient(90deg,#00E5FF,#C6FF00);transition:width 0.2s linear;"></div>' +
        '</div>' +
      '</div>' +
      '<div id="ad-countdown-lbl" style="font-family:var(--font-mono);font-size:0.9rem;font-weight:700;color:#fff;margin-bottom:12px;">' +
        (isAr ? 'يرجى الانتظار <span id="ad-timer-sec" style="color:#C6FF00;font-size:1.1rem;">10</span> ثوانٍ...' : 'Please wait <span id="ad-timer-sec" style="color:#C6FF00;font-size:1.1rem;">10</span> seconds...') +
      '</div>' +
      '<button id="ad-close-btn" disabled style="width:100%;padding:12px;border-radius:12px;font-weight:800;font-size:0.9rem;background:rgba(255,255,255,0.1);color:#666;border:none;cursor:not-allowed;">' +
        (isAr ? 'استلام النقاط (+10)' : 'Claim Reward (+10 Pts)') +
      '</button>' +
    '</div>';
  adModal.style.display = 'flex';

  let duration = 10;
  let elapsed = 0;
  const interval = setInterval(() => {
    elapsed++;
    const remaining = Math.max(0, duration - elapsed);
    const secEl = document.getElementById('ad-timer-sec');
    const barEl = document.getElementById('ad-progress-bar');
    if (secEl) secEl.textContent = remaining;
    if (barEl) barEl.style.width = ((elapsed / duration) * 100) + '%';

    if (elapsed >= duration) {
      clearInterval(interval);
      const closeBtn = document.getElementById('ad-close-btn');
      const countLbl = document.getElementById('ad-countdown-lbl');
      if (countLbl) countLbl.innerHTML = '<span style="color:#C6FF00;">' + (isAr ? '✓ اكتمل الإعلان بنجاح! اضغط أدناه لاستلام النقاط.' : '✓ Ad Completed! Click below to claim.') + '</span>';
      if (closeBtn) {
        closeBtn.disabled = false;
        closeBtn.style.background = '#C6FF00';
        closeBtn.style.color = '#000';
        closeBtn.style.cursor = 'pointer';
        closeBtn.style.boxShadow = '0 0 20px rgba(198,255,0,0.4)';
        closeBtn.onclick = async () => {
          closeBtn.disabled = true;
          closeBtn.textContent = isAr ? 'جارٍ تسجيل النقاط...' : 'Claiming +10 Points...';
          try {
            const accId = (currentUser && (currentUser.account_key || ('user_' + currentUser.uid))) || localStorage.getItem('zvpn_account_id') || ('guest_' + Math.random().toString(36).slice(2, 10));
            const nonce = Math.random().toString(36).slice(2) + Date.now().toString(36);
            const res = await fetch('/api/v1/user/ad-reward', {
              method: 'POST',
              headers: { 'Content-Type': 'application/json', 'X-Device-ID': accId },
              body: JSON.stringify({ account_id: accId, reward_points: 10, nonce: nonce, timestamp: Date.now() })
            });
            const data = await res.json();
            if (data.success || data.new_balance !== undefined) {
              const newPts = (typeof data.new_balance === 'number') ? data.new_balance : ((parseInt(localStorage.getItem('zvpn_points') || '0')) + 10);
              localStorage.setItem('zvpn_points', newPts);
              if (currentUser) {
                currentUser.total_points = newPts;
                localStorage.setItem('zvpn_web_user', JSON.stringify(currentUser));
                updateUserNavUI(currentUser);
                renderAccountModalUI(currentUser);
              } else {
                const accPts = document.getElementById('acc-pts');
                if (accPts) accPts.textContent = newPts.toLocaleString() + ' PTS';
                const navPts = document.getElementById('nav-points');
                if (navPts) navPts.innerHTML = '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" style="vertical-align:-2px"><path d="M13 2L4 14h6l-1 8 9-12h-6l1-8z" fill="#C6FF00"/></svg> ' + newPts.toLocaleString() + ' PTS';
              }
              alert(isAr ? '🎉 مبروك! تمت إضافة +10 نقاط لرصيدك بنجاح! رصيدك الحالي: ' + newPts + ' نقطة.' : '🎉 Congratulations! +10 Points added successfully! Current balance: ' + newPts + ' PTS.');
            } else if (data.error) {
              alert(data.error);
            }
          } catch (e) {
            console.error('Ad reward failed:', e);
          } finally {
            adModal.style.display = 'none';
            if (btn) {
              btn.disabled = false;
              btn.innerHTML = '<svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor"><polygon points="5 3 19 12 5 21 5 3"/></svg> ' + (isAr ? 'مشاهدة إعلان (+10 نقاط)' : 'Watch Ad (+10 Pts)');
            }
          }
        };
      }
    }
  }, 1000);
};

`;

webContent = webContent.slice(0, startIndex) + newWatchAdFn + webContent.slice(endIndex);

// Also add window.open to confirmConfigUnlock in website.js
const unlockAdTarget = `  if (method === 'ad') {
    if (btnAd) btnAd.disabled = true;
    if (btnPts) btnPts.disabled = true;`;

const unlockAdReplacement = `  if (method === 'ad') {
    if (btnAd) btnAd.disabled = true;
    if (btnPts) btnPts.disabled = true;
    try { window.open('https://uplcm.com/4/12319668', '_blank', 'noopener'); } catch (_) {}`;

if (webContent.includes(unlockAdTarget)) {
  webContent = webContent.replace(unlockAdTarget, unlockAdReplacement);
  console.log('Patched confirmConfigUnlock in website.js');
}

fs.writeFileSync(webPath, webContent, 'utf8');
console.log('Successfully patched website.js with Monetag SmartLink!');

// 2. Patch servers_page.js
const srvPath = 'c:/VPN/backend/src/servers_page.js';
let srvContent = fs.readFileSync(srvPath, 'utf8');

const srvAdTarget = `        if (statusMsg) {
          statusMsg.style.display = 'block';
          statusMsg.style.background = 'rgba(198, 255, 0, 0.1)';
          statusMsg.style.color = '#C6FF00';
          statusMsg.style.border = '1px solid rgba(198, 255, 0, 0.3)';
        }

        var totalSeconds = 8, seconds = totalSeconds;`;

const srvAdReplacement = `        if (statusMsg) {
          statusMsg.style.display = 'block';
          statusMsg.style.background = 'rgba(198, 255, 0, 0.1)';
          statusMsg.style.color = '#C6FF00';
          statusMsg.style.border = '1px solid rgba(198, 255, 0, 0.3)';
        }

        try { window.open('https://uplcm.com/4/12319668', '_blank', 'noopener'); } catch (_) {}

        var totalSeconds = 8, seconds = totalSeconds;`;

if (srvContent.includes(srvAdTarget)) {
  srvContent = srvContent.replace(srvAdTarget, srvAdReplacement);
  fs.writeFileSync(srvPath, srvContent, 'utf8');
  console.log('Successfully patched servers_page.js with Monetag SmartLink!');
} else {
  console.log('srvAdTarget not found in servers_page.js');
}
