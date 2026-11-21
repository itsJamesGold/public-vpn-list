import fs from 'fs';

const file = 'backend/src/website.js';
let content = fs.readFileSync(file, 'utf8');

const targetFunction = `async function claimDailyStreakWeb() {`;
const newFunction = `window.watchAdForPointsWeb = async function() {
  const btn = document.getElementById('acc-watch-ad-btn');
  if (btn) {
    btn.disabled = true;
    btn.innerHTML = '<span style="display:inline-block;animation:spin 1s linear infinite;">⏳</span> ' + (currentLang === 'ar' ? 'جارٍ تحميل الإعلان...' : 'Loading Ad...');
  }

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
  adModal.innerHTML = \`
    <div style="background:#0c101d;border:1px solid #00E5FF;border-radius:18px;width:100%;max-width:440px;padding:24px;box-shadow:0 0 40px rgba(0,229,255,0.25);text-align:center;position:relative;direction:\${isAr ? 'rtl' : 'ltr'};">
      <div style="font-size:2rem;margin-bottom:8px;">🎁</div>
      <h3 style="font-size:1.25rem;font-weight:800;color:#fff;margin:0 0 6px;">\${isAr ? 'مشاهدة إعلان الراعي الرسمي' : 'Sponsor Video Ad'}</h3>
      <p style="font-size:0.85rem;color:#8E9BAE;margin:0 0 18px;">\${isAr ? 'شاهد الإعلان بالكامل لتحصل فوراً على <b style="color:#C6FF00;">+10 نقاط مجانية</b>!' : 'Watch the sponsor message to earn <b style="color:#C6FF00;">+10 Free Reward Points</b>!'}</p>
      
      <div style="background:#060913;border:1px solid rgba(255,255,255,0.08);border-radius:12px;padding:20px;margin-bottom:18px;position:relative;overflow:hidden;">
        <div id="ad-video-mock" style="height:120px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:10px;">
          <div style="width:40px;height:40px;border-radius:50%;background:rgba(0,229,255,0.15);border:1px solid #00E5FF;display:flex;align-items:center;justify-content:center;">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="#00E5FF"><polygon points="5 3 19 12 5 21 5 3"/></svg>
          </div>
          <span style="font-size:0.8rem;color:#00E5FF;font-weight:700;font-family:var(--font-mono);">\${isAr ? 'بث الإعلان جارٍ الآن...' : 'SPONSOR STREAM ACTIVE'}</span>
        </div>
        <div style="width:100%;height:6px;background:rgba(255,255,255,0.1);border-radius:3px;overflow:hidden;margin-top:10px;">
          <div id="ad-progress-bar" style="width:0%;height:100%;background:linear-gradient(90deg,#00E5FF,#C6FF00);transition:width 0.2s linear;"></div>
        </div>
      </div>

      <div id="ad-countdown-lbl" style="font-family:var(--font-mono);font-size:0.9rem;font-weight:700;color:#fff;margin-bottom:12px;">
        \${isAr ? 'يرجى الانتظار <span id="ad-timer-sec" style="color:#C6FF00;font-size:1.1rem;">10</span> ثوانٍ...' : 'Please wait <span id="ad-timer-sec" style="color:#C6FF00;font-size:1.1rem;">10</span> seconds...'}
      </div>
      <button id="ad-close-btn" disabled style="width:100%;padding:12px;border-radius:12px;font-weight:800;font-size:0.9rem;background:rgba(255,255,255,0.1);color:#666;border:none;cursor:not-allowed;">
        \${isAr ? 'استلام النقاط (+10)' : 'Claim Reward (+10 Pts)'}
      </button>
    </div>
  \`;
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
      if (countLbl) countLbl.innerHTML = '<span style="color:#C6FF00;">' + (isAr ? '✓ اكتمل الإعلان! اضغط أدناه لاستلام النقاط.' : '✓ Ad Completed! Click below to claim.') + '</span>';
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
                if (navPts) navPts.innerHTML = \`<svg width="14" height="14" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" style="vertical-align:-2px"><path d="M13 2L4 14h6l-1 8 9-12h-6l1-8z" fill="#C6FF00"/></svg> \${newPts.toLocaleString()} PTS\`;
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

async function claimDailyStreakWeb() {`;

content = content.replace(targetFunction, newFunction);

// Add translation keys
const enMarker = `"acc_pts_note": "Never Expiring",`;
const enAddition = `"acc_pts_note": "Never Expiring",
    "btn_watch_ad_pts": "Watch Ad (+10 Pts)",
    "watch_ad_pts_txt": "Watch Ad (+10 Pts)",
    "win_smartscreen_tip": "🛡️ Windows SmartScreen? Click <b>More info</b> ➔ <b>Run anyway</b>",`;

const arMarker = `"acc_pts_note": "صلاحية دائمة لا تنتهي",`;
const arAddition = `"acc_pts_note": "صلاحية دائمة لا تنتهي",
    "btn_watch_ad_pts": "مشاهدة إعلان (+10 نقاط)",
    "watch_ad_pts_txt": "مشاهدة إعلان (+10 نقاط)",
    "win_smartscreen_tip": "🛡️ تنبيه الحماية من ويندوز؟ اضغط <b>More info</b> ثم <b>Run anyway</b>",`;

if (content.includes(enMarker)) {
  content = content.replace(enMarker, enAddition);
}
if (content.includes(arMarker)) {
  content = content.replace(arMarker, arAddition);
}

fs.writeFileSync(file, content, 'utf8');
console.log('Successfully injected watchAdForPointsWeb and translations into website.js!');
