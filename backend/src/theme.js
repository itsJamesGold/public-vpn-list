// Design layer for the public site: injected after the base styles so it can be tuned or removed in one place.
export const THEME = `
<link href="https://fonts.googleapis.com/css2?family=Sora:wght@600;700;800&display=swap" rel="stylesheet">
<style id="zvpn-theme">
:root{--bg:#050507;--bg-card:#0c0d12;--text-muted:#a9adbd;--border:#20222d;--font-display:"Sora","IBM Plex Sans Arabic",sans-serif}
*,*::before,*::after,a,button,select,label,[role=button],.btn,.plan-card,.dl-card,.faq-item,.lang-opt,.logo{cursor:auto!important}
a,button,select,[role=button],.btn,.faq-item,.lang-opt,.method-opt{cursor:pointer!important}
input,textarea{cursor:text!important}
#zvpn-cursor-trail{display:none!important}
:focus-visible{outline:2px solid var(--accent);outline-offset:3px}
h1,h2,h3{font-family:var(--font-display);letter-spacing:-.025em;text-wrap:balance}
[dir=rtl] h1,[dir=rtl] h2,[dir=rtl] h3{letter-spacing:0;line-height:1.3}
header{backdrop-filter:blur(14px);background:rgba(5,5,7,.82)}
.nav-links a{white-space:nowrap}
.hero{position:relative;isolation:isolate}
.hero::after{content:"";position:absolute;inset:0;z-index:1;pointer-events:none;background:linear-gradient(90deg,var(--bg) 0%,rgba(5,5,7,.92) 34%,rgba(5,5,7,0) 66%)}
[dir=rtl] .hero::after{transform:scaleX(-1)}
.hero .container,.hero-content{position:relative;z-index:2}
#hero-title{font-size:clamp(2.4rem,5.2vw,4.4rem);line-height:1.06;max-width:13ch}
[dir=rtl] #hero-title{line-height:1.35}
#hero-title .highlight{color:var(--text)}
.hero-content p{max-width:52ch;line-height:1.7}
.hero-cta{display:flex;flex-wrap:wrap;gap:12px;align-items:center}
.hero-cta>*:nth-child(3){border-color:transparent!important;background:transparent!important;text-decoration:underline;text-underline-offset:5px}
main section h2{font-size:clamp(1.8rem,3.4vw,2.7rem)}
main section{scroll-margin-top:80px}
.plan-card,.dl-card,.config-card{border-color:var(--border);box-shadow:none;transition:border-color .2s}
.plan-card:hover,.dl-card:hover,.config-card:hover{border-color:var(--accent);transform:none}
#zvpn-menu{display:none;background:none;border:1px solid var(--border);border-radius:10px;color:var(--text);width:42px;height:42px;font-size:20px}
@media (max-width:1100px){
 #zvpn-menu{display:block}
 header .nav-links{display:none!important}
 header.menu-open .nav-links{display:flex!important;position:absolute;top:100%;inset-inline:0;flex-direction:column;gap:0;padding:8px 20px 16px;background:#07080b;border-bottom:1px solid var(--border);max-height:75vh;overflow:auto;z-index:50}
 header.menu-open .nav-links li{display:block!important}
 header.menu-open .nav-links a{display:block;padding:12px 0;font-size:1rem}
 .hero::after{background:rgba(5,5,7,.72)}
}
@media (max-width:480px){header .nav-actions>a.btn{display:none}.hero-cta>*{width:100%;justify-content:center;text-align:center}}
@media (prefers-reduced-motion:reduce){*{animation:none!important;transition:none!important;scroll-behavior:auto!important}}
</style>`;

export const THEME_SCRIPT = `
<script>
(function () {
  var header = document.querySelector('header'), actions = header && header.querySelector('.nav-actions');
  if (actions && header.querySelector('.nav-links')) {
    var b = document.createElement('button');
    b.id = 'zvpn-menu'; b.type = 'button'; b.textContent = '☰';
    b.setAttribute('aria-label', 'Menu'); b.setAttribute('aria-expanded', 'false');
    function set(open) { header.classList.toggle('menu-open', open); b.setAttribute('aria-expanded', String(open)); }
    b.onclick = function () { set(!header.classList.contains('menu-open')); };
    header.addEventListener('click', function (e) { if (e.target.closest('.nav-links a')) set(false); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') set(false); });
    actions.appendChild(b);
  }
  // Referral links (?ref=CODE): remember the code and redeem it once the visitor has signed in.
  try {
    var ref = new URLSearchParams(location.search).get('ref');
    if (ref && /^[A-Za-z0-9-]{4,32}$/.test(ref)) localStorage.setItem('zvpn_ref', ref);
    var code = localStorage.getItem('zvpn_ref');
    var tok = localStorage.getItem('zvpn_web_token');
    if (code && tok) {
      fetch('/api/v1/user/referral', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'Authorization': 'Bearer ' + tok },
        body: JSON.stringify({ code: code })
      }).then(function (r) { if (r.status < 500) localStorage.removeItem('zvpn_ref'); });
    }
  } catch (e) {}
})();
</script>`;
