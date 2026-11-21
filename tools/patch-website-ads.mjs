import fs from 'fs';

const file = 'backend/src/website.js';
let content = fs.readFileSync(file, 'utf8');

// 1. Add SmartScreen helper note under Windows download button
const winDlBtnMarker = `<button type="button" id="dl-link-win" onclick="triggerDownload('windows')" class="dl-btn" style="cursor:pointer;">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"><path d="M12 3v14M5 17l7 7 7-7"/><path d="M3 21h18"/></svg>
              Download .MSI Installer
            </button>`;

const winDlBtnReplacement = `<button type="button" id="dl-link-win" onclick="triggerDownload('windows')" class="dl-btn" style="cursor:pointer;">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"><path d="M12 3v14M5 17l7 7 7-7"/><path d="M3 21h18"/></svg>
              Download .MSI Installer
            </button>
            <div style="font-size: 0.72rem; color: var(--text-muted); text-align: center; margin-top: 4px; line-height: 1.3;" data-t="win_smartscreen_tip">
              🛡️ Windows SmartScreen? Click <b>More info</b> ➔ <b>Run anyway</b>
            </div>`;

if (content.includes(winDlBtnMarker)) {
  content = content.replace(winDlBtnMarker, winDlBtnReplacement);
  console.log('✓ Added SmartScreen helper under Windows download button');
} else {
  console.warn('! winDlBtnMarker not found');
}

// 2. Add Watch Ad button in Account Modal stats
const accPtsMarker = `<div class="stat-lbl" data-t="acc_pts_lbl">Point Balance</div>
        <div class="stat-val" id="acc-pts" style="color: var(--accent);">0 PTS</div>
        <div style="font-size: 0.75rem; color: var(--text-muted);" data-t="acc_pts_note">Never Expiring</div>
      </div>`;

const accPtsReplacement = `<div class="stat-lbl" data-t="acc_pts_lbl">Point Balance</div>
        <div class="stat-val" id="acc-pts" style="color: var(--accent);">0 PTS</div>
        <div style="font-size: 0.75rem; color: var(--text-muted);" data-t="acc_pts_note">Never Expiring</div>
        <button class="btn-sm" id="acc-watch-ad-btn" onclick="watchAdForPointsWeb()" style="margin-top: 6px; background: linear-gradient(135deg, #00E5FF, #00B0FF); color: #000; font-weight: 800; border: none; cursor: pointer; display: inline-flex; align-items: center; justify-content: center; gap: 4px; width: 100%; border-radius: 8px; padding: 4px 8px; font-size: 0.75rem;" data-t="btn_watch_ad_pts">
          <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor"><polygon points="5 3 19 12 5 21 5 3"/></svg>
          <span data-t="watch_ad_pts_txt">Watch Ad (+10 Pts)</span>
        </button>
      </div>`;

if (content.includes(accPtsMarker)) {
  content = content.replace(accPtsMarker, accPtsReplacement);
  console.log('✓ Added Watch Ad button in Account Modal');
} else {
  console.warn('! accPtsMarker not found');
}

fs.writeFileSync(file, content, 'utf8');
console.log('Website modifications part 1 applied!');
