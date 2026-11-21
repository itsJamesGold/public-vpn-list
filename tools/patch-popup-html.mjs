import fs from 'fs';

const htmlFile = 'chrome-extension/popup/popup.html';
let html = fs.readFileSync(htmlFile, 'utf8');

const startMarker = '<!-- Upgrade Plans -->';
const endMarker = '<!-- Multi-Platform Ecosystem -->';

const sIdx = html.indexOf(startMarker);
const eIdx = html.indexOf(endMarker);

if (sIdx === -1 || eIdx === -1) {
  console.error('Markers not found');
  process.exit(1);
}

const newSection = `<!-- Upgrade Plans & Points Tiers -->
    <div class="card-section">
      <div class="section-heading" data-i18n="upgradePlan" style="display:flex; justify-content:space-between; align-items:center;">
        <span>💳 Upgrade & Points Tiers</span>
        <span id="activeSelectionTag" style="font-size:10px; font-weight:700; color:var(--accent); font-family:monospace;">$9.99/mo</span>
      </div>

      <!-- Mode Toggle -->
      <div style="display:flex; gap:6px; margin: 8px 0 10px;">
        <button type="button" id="tab-toggle-subs" class="tier-tab-btn active" style="flex:1; padding:6px; border-radius:8px; border:1px solid var(--accent); background:rgba(199,242,78,0.15); color:var(--accent); font-size:11px; font-weight:800; cursor:pointer;">VIP Subscriptions</button>
        <button type="button" id="tab-toggle-pts" class="tier-tab-btn" style="flex:1; padding:6px; border-radius:8px; border:1px solid var(--border); background:var(--bg-elevated); color:var(--text-muted); font-size:11px; font-weight:800; cursor:pointer;">Points Packs</button>
      </div>

      <!-- VIP Subscriptions Grid -->
      <div class="plans-duo-grid" id="tierGridSubs">
        <div class="plan-tile" data-plan="premium_monthly" data-label="Premium Monthly — $4.99">
          <div class="plan-title">Monthly VIP</div>
          <div class="plan-cost">$4.99<span>/mo</span></div>
          <div class="plan-perks">10Gbps · 4x Points</div>
        </div>
        <div class="plan-tile featured selected" data-plan="premium_plus_monthly" data-label="Premium+ Monthly — $9.99">
          <div class="plan-badge-top">POPULAR</div>
          <div class="plan-title">Premium+</div>
          <div class="plan-cost">$9.99<span>/mo</span></div>
          <div class="plan-perks">All 16,400+ Nodes</div>
        </div>
        <div class="plan-tile" data-plan="yearly" data-label="Annual VIP Pass — $39.99">
          <div class="plan-badge-top" style="background:#00E5FF; color:#000;">SAVE 60%</div>
          <div class="plan-title">Yearly VIP</div>
          <div class="plan-cost">$39.99<span>/yr</span></div>
          <div class="plan-perks">+10,000 Bonus Pts</div>
        </div>
        <div class="plan-tile" data-plan="lifetime" data-label="Lifetime Unlimited — $89.99">
          <div class="plan-badge-top" style="background:#ff9f43; color:#000;">LIFETIME</div>
          <div class="plan-title">Unlimited</div>
          <div class="plan-cost">$89.99</div>
          <div class="plan-perks">Permanent Pass</div>
        </div>
      </div>

      <!-- Points Packs Grid -->
      <div class="plans-duo-grid" id="tierGridPts" style="display:none;">
        <div class="plan-tile" data-plan="pts_500" data-label="500 Points Pack — $0.99">
          <div class="plan-title">500 Pts</div>
          <div class="plan-cost">$0.99</div>
          <div class="plan-perks">Starter Pack</div>
        </div>
        <div class="plan-tile featured" data-plan="pts_1200" data-label="1,200 Points Pack — $1.99">
          <div class="plan-badge-top">POPULAR</div>
          <div class="plan-title">1,200 Pts</div>
          <div class="plan-cost">$1.99</div>
          <div class="plan-perks">+200 Bonus Pts</div>
        </div>
        <div class="plan-tile" data-plan="pts_3000" data-label="3,000 Points Pack — $3.99">
          <div class="plan-badge-top" style="background:#00E5FF; color:#000;">BEST VALUE</div>
          <div class="plan-title">3,000 Pts</div>
          <div class="plan-cost">$3.99</div>
          <div class="plan-perks">+600 Bonus Pts</div>
        </div>
        <div class="plan-tile" data-plan="pts_10000" data-label="10,000 Mega Pack — $9.99">
          <div class="plan-badge-top" style="background:#ff9f43; color:#000;">MEGA</div>
          <div class="plan-title">10,000 Pts</div>
          <div class="plan-cost">$9.99</div>
          <div class="plan-perks">Never Expiring</div>
        </div>
      </div>

      <div class="payment-buttons-row">
        <button class="pay-gateway-btn" data-gw="stripe">💳 Card (Stripe)</button>
        <button class="pay-gateway-btn" data-gw="paypal">🅿 PayPal</button>
        <button class="pay-gateway-btn" data-gw="nowpayments">₿ Crypto</button>
      </div>
    </div>\n\n    `;

html = html.substring(0, sIdx) + newSection + html.substring(eIdx);
fs.writeFileSync(htmlFile, html, 'utf8');
console.log('✓ Successfully patched popup.html with upgraded tier selector!');
