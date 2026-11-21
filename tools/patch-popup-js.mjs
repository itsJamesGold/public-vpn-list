import fs from 'fs';

const jsFile = 'chrome-extension/popup/popup.js';
let js = fs.readFileSync(jsFile, 'utf8');

const oldPlanLogic = `  // Plan tile selection
  document.querySelectorAll('.plan-tile').forEach(tile => {
    tile.addEventListener('click', () => {
      document.querySelectorAll('.plan-tile').forEach(c => c.classList.remove('selected'));
      tile.classList.add('selected');
      selectedPlan = tile.dataset.plan;
      selectedPlanLabel = tile.dataset.plan === 'premium_plus_monthly'
        ? 'Premium+ Monthly — $9.99'
        : 'Premium Monthly — $4.99';
    });
  });`;

const newPlanLogic = `  // Subscriptions vs Points toggle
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
      tabPts.style.background = 'rgba(0,229,255,0.15)';
      tabPts.style.borderColor = '#00E5FF';
      tabPts.style.color = '#00E5FF';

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
  });`;

const normJs = js.replace(/\r\n/g, '\n');
const normOld = oldPlanLogic.replace(/\r\n/g, '\n');

if (normJs.includes(normOld)) {
  js = normJs.replace(normOld, newPlanLogic);
  fs.writeFileSync(jsFile, js, 'utf8');
  console.log('✓ Successfully patched popup.js with tier selection logic!');
} else {
  console.error('! oldPlanLogic not found in popup.js');
}
