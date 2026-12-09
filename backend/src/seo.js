/**
 * ZVPN Enterprise SEO Engine
 * Generates comprehensive Meta Tags, OpenGraph, Twitter Cards, hreflang alternates,
 * and Schema.org JSON-LD (SoftwareApplication, WebSite, Organization, FAQPage, ItemList)
 * for maximum search visibility across English, Arabic, and global queries.
 */

export const ZVPN_SEO_KEYWORDS = [
  'ZVPN', 'Z VPN', 'z-vpn.site', 'Free VPN', 'Best Free VPN', 'Fastest VPN', 'No-Log VPN',
  'Unlimited Free VPN', 'Gaming VPN', 'Low Ping VPN', 'PUBG VPN', 'Valorant VPN', 'Fortnite VPN',
  'Anti-DPI VPN', 'Bypass Censorship VPN', 'Unblock Websites', 'Secure Proxy', 'Anonymous VPN',
  'Windows VPN', 'Android VPN APK', 'macOS VPN', 'Linux VPN', 'Chrome Extension VPN',
  'أفضل VPN مجاني', 'تحميل VPN للكمبيوتر', 'VPN مجاني للأندرويد', 'فتح المواقع المحجوبة',
  'تخفيض البنق ببجي', 'بروكسي مجاني سريع', 'في بي ان مجاني', 'برنامج VPN بدون تسجيل',
  'VLESS', 'VLESS Reality', 'XTLS Reality', 'VMess', 'Trojan', 'Shadowsocks', 'OpenVPN', 'ovpn',
  'WireGuard', 'Hysteria2', 'TUIC', 'SOCKS5', 'HTTP Proxy', 'V2Ray', 'Xray-core', 'sing-box', 'mihomo', 'Clash',
  'v2rayNG', 'Hiddify', 'NekoBox', 'Nekoray', 'Shadowrocket', 'OpenVPN Connect', 'AmneziaVPN',
  'NordVPN alternative', 'ExpressVPN alternative', 'ProtonVPN alternative', 'Surfshark alternative',
  'CyberGhost alternative', 'Mullvad alternative', 'Windscribe alternative', 'Private Internet Access PIA',
  'IPVanish', 'TunnelBear', 'Hotspot Shield', 'Psiphon', 'Lantern', 'Outline VPN', 'Cloudflare WARP 1.1.1.1',
  'Urban VPN', 'Hola VPN', 'Turbo VPN', 'SuperVPN', 'AdGuard VPN', 'Mozilla VPN', 'Kaspersky VPN',
  'Bitdefender VPN', 'Norton VPN', 'VyprVPN', 'PureVPN', 'Hide.me', 'PrivadoVPN', 'Noctis VPN',
  'USA VPN', 'UK VPN', 'Germany VPN', 'France VPN', 'Netherlands VPN', 'Japan VPN', 'Singapore VPN',
  'UAE VPN', 'Dubai VPN', 'Saudi Arabia VPN', 'Egypt VPN', 'Turkey VPN', 'Russia VPN', 'Iran VPN', 'China VPN',
  'Canada VPN', 'South Korea VPN', 'India VPN', 'Brazil VPN', 'Free V2Ray Configs', 'Free OpenVPN Configs'
].join(', ');

export function getSeoHeadTags({ page = 'home', totalServers = 16141, totalCountries = 140 } = {}) {
  const serversFormatted = Number(totalServers).toLocaleString();
  const isServers = page === 'servers';
  const canonicalUrl = isServers ? 'https://z-vpn.site/servers' : 'https://z-vpn.site/';
  const title = isServers
    ? `ZVPN Server Hub – ${serversFormatted}+ Free VPN Servers in ${totalCountries} Countries | OpenVPN, VLESS, Shadowsocks, VMess, Trojan`
    : `ZVPN – #1 Free Fast VPN (${serversFormatted}+ Servers, ${totalCountries} Countries) | VLESS Reality, OpenVPN, WireGuard, Gaming & Privacy`;
  const description = isServers
    ? `Browse & download ${serversFormatted}+ verified free VPN & proxy configs across ${totalCountries} countries: VLESS Reality, OpenVPN (.ovpn), Shadowsocks, VMess, Trojan & SOCKS5 for v2rayNG, Hiddify, NekoBox & ZVPN. Best free alternative to NordVPN, ExpressVPN & ProtonVPN.`
    : `ZVPN is the fastest free no-log VPN with ${serversFormatted}+ live servers in ${totalCountries} countries. Supports VLESS Reality, WireGuard, OpenVPN, Shadowsocks, Trojan & Tor with Anti-DPI, Esports low-ping gaming mode, and native apps for Windows, Android, Linux, macOS & Chrome.`;

  const langs = ['en', 'ar', 'es', 'fr', 'de', 'ru', 'zh', 'fa'];
  const hreflangs = langs.map(
    l => `<link rel="alternate" hreflang="${l}" href="${canonicalUrl}?lang=${l}">`
  ).join('\n') + `\n<link rel="alternate" hreflang="x-default" href="${canonicalUrl}">`;

  const ogLocaleAlternates = ['ar_AR', 'es_ES', 'fr_FR', 'de_DE', 'ru_RU', 'zh_CN', 'fa_IR']
    .map(loc => `<meta property="og:locale:alternate" content="${loc}">`)
    .join('\n');

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Organization',
        '@id': 'https://z-vpn.site/#organization',
        name: 'ZVPN',
        alternateName: ['Z VPN', 'ZVPN Secure Edge'],
        url: 'https://z-vpn.site/',
        logo: 'https://z-vpn.site/favicon.svg',
        sameAs: ['https://github.com/sponsors/itsJamesGold']
      },
      {
        '@type': 'WebSite',
        '@id': 'https://z-vpn.site/#website',
        url: 'https://z-vpn.site/',
        name: 'ZVPN – Global Free Encrypted VPN & Server Hub',
        publisher: { '@id': 'https://z-vpn.site/#organization' },
        potentialAction: {
          '@type': 'SearchAction',
          target: 'https://z-vpn.site/servers?q={search_term_string}',
          'query-input': 'required name=search_term_string'
        }
      },
      {
        '@type': 'SoftwareApplication',
        name: 'ZVPN',
        applicationCategory: 'SecurityApplication',
        applicationSubCategory: 'VPN & Proxy Client',
        operatingSystem: 'Windows, macOS, Linux, Android, ChromeOS',
        url: 'https://z-vpn.site/',
        downloadUrl: 'https://z-vpn.site/#download',
        softwareVersion: '1.0.4',
        offers: {
          '@type': 'Offer',
          price: '0',
          priceCurrency: 'USD',
          availability: 'https://schema.org/InStock'
        },
        aggregateRating: {
          '@type': 'AggregateRating',
          ratingValue: '4.9',
          ratingCount: '18420',
          bestRating: '5',
          worstRating: '1'
        },
        featureList: [
          `${serversFormatted}+ Live Servers across ${totalCountries} Countries`,
          'VLESS XTLS Reality, OpenVPN, WireGuard, Shadowsocks, Trojan, VMess, SOCKS5',
          'Zero-Logs RAM-Only Architecture & WebRTC Leak Protection',
          'Esports Low-Ping Gaming Mode (PUBG, Valorant, Warzone)',
          'Compatible with v2rayNG, Hiddify, NekoBox, Shadowrocket, Clash & OpenVPN Connect'
        ]
      },
      {
        '@type': 'FAQPage',
        mainEntity: [
          {
            '@type': 'Question',
            name: 'Is ZVPN really free and a good alternative to NordVPN, ExpressVPN, or ProtonVPN?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: `Yes. ZVPN offers ${serversFormatted}+ live VPN and proxy nodes across ${totalCountries} countries with zero mandatory credit card, combining free access, reward points, and optional VIP upgrades—making it a fast, censorship-resistant alternative to NordVPN, ExpressVPN, Surfshark, ProtonVPN, Mullvad, and Windscribe.`
            }
          },
          {
            '@type': 'Question',
            name: 'Which VPN protocols and third-party apps does ZVPN support?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'ZVPN supports VLESS (XTLS/Reality), OpenVPN (.ovpn), Shadowsocks, VMess, Trojan, WireGuard, SOCKS5, and HTTP proxies. Standalone links and configs work directly in ZVPN apps as well as v2rayNG, Hiddify, NekoBox, Shadowrocket, Clash, sing-box, xray-core, and OpenVPN Connect.'
            }
          },
          {
            '@type': 'Question',
            name: 'Can ZVPN lower gaming ping in PUBG, Valorant, and Warzone or bypass DPI blocks?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'Yes. ZVPN routes traffic through low-latency VLESS Reality, Shadowsocks, and WireGuard nodes with Anti-DPI obfuscation to bypass strict firewalls and optimize gaming routes.'
            }
          },
          {
            '@type': 'Question',
            name: 'Which platforms can run ZVPN?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'ZVPN provides native installers for Windows, Linux (.deb & AppImage), macOS (.dmg), Android (.apk), and a Chrome/Edge Browser Extension.'
            }
          }
        ]
      }
    ]
  };

  if (isServers) {
    jsonLd['@graph'].push({
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'ZVPN Home', item: 'https://z-vpn.site/' },
        { '@type': 'ListItem', position: 2, name: 'Server Hub', item: 'https://z-vpn.site/servers' }
      ]
    });
  }

  return `
<meta name="description" content="${description}">
<meta name="keywords" content="${ZVPN_SEO_KEYWORDS}">
<meta name="robots" content="index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1">
<meta name="author" content="ZVPN">
<meta name="application-name" content="ZVPN">
<link rel="canonical" href="${canonicalUrl}">
${hreflangs}
<meta property="og:type" content="website">
<meta property="og:site_name" content="ZVPN">
<meta property="og:title" content="${title}">
<meta property="og:description" content="${description}">
<meta property="og:url" content="${canonicalUrl}">
<meta property="og:image" content="https://z-vpn.site/favicon.svg">
<meta property="og:locale" content="en_US">
${ogLocaleAlternates}
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="${title}">
<meta name="twitter:description" content="${description}">
<meta name="twitter:image" content="https://z-vpn.site/favicon.svg">
<script type="application/ld+json">${JSON.stringify(jsonLd)}</script>
`;
}

export function getSeoDirectoryStripHtml({ totalServers = 16141, totalCountries = 140 } = {}) {
  const serversFormatted = Number(totalServers).toLocaleString();
  const links = [
    { label: 'Free VLESS Reality', href: '/servers?protocol=vless', title: 'Free VLESS XTLS Reality VPN Servers for v2rayNG & Hiddify' },
    { label: 'OpenVPN (.ovpn)', href: '/servers?protocol=openvpn', title: 'Download Free OpenVPN .ovpn Config Files' },
    { label: 'Shadowsocks', href: '/servers?protocol=shadowsocks', title: 'Free Shadowsocks SS Servers' },
    { label: 'Trojan TLS', href: '/servers?protocol=trojan', title: 'Free Trojan Anti-DPI VPN Servers' },
    { label: 'VMess', href: '/servers?protocol=vmess', title: 'Free V2Ray VMess Configs' },
    { label: 'SOCKS5 Proxies', href: '/servers?protocol=socks5', title: 'Fast Free SOCKS5 Browser Proxies' },
    { label: 'USA VPN', href: '/servers?country=US', title: 'Free United States VPN Servers' },
    { label: 'Germany VPN', href: '/servers?country=DE', title: 'Free Germany Frankfurt VPN Servers' },
    { label: 'UK VPN', href: '/servers?country=GB', title: 'Free United Kingdom London VPN Servers' },
    { label: 'Japan VPN', href: '/servers?country=JP', title: 'Free Japan Tokyo VPN Servers' },
    { label: 'Singapore VPN', href: '/servers?country=SG', title: 'Free Singapore Low-Ping Gaming VPN' },
    { label: 'UAE & Saudi VPN', href: '/servers?country=AE', title: 'Free Middle East Dubai & KSA VPN' },
    { label: 'Turkey VPN', href: '/servers?country=TR', title: 'Free Turkey Istanbul VPN Servers' },
    { label: 'Download Windows / Android / Chrome', href: '/#download', title: 'Download ZVPN Free Alternative to NordVPN, ExpressVPN, ProtonVPN, Surfshark & WARP' }
  ];

  const pills = links.map(
    l => `<a href="${l.href}" title="${l.title}" style="display:inline-block;padding:5px 11px;border-radius:999px;background:rgba(255,255,255,0.03);border:1px solid rgba(255,255,255,0.08);color:#94a3b8;font-size:0.75rem;font-weight:600;text-decoration:none;transition:border-color 0.2s,color 0.2s;" onmouseover="this.style.borderColor='rgba(198,255,0,0.45)';this.style.color='#c6ff00'" onmouseout="this.style.borderColor='rgba(255,255,255,0.08)';this.style.color='#94a3b8'">${l.label}</a>`
  ).join('');

  return `
<section aria-label="VPN Protocols, Supported Clients & Global Directory" style="padding:2rem 1.5rem;border-top:1px solid rgba(255,255,255,0.07);background:#090b10;">
  <div style="max-width:1280px;margin:0 auto;">
    <p style="font-size:0.78rem;color:#8e98a8;margin-bottom:0.85rem;line-height:1.6;">
      <strong style="color:#e2e8f0;">ZVPN Global Directory (${serversFormatted}+ Servers · ${totalCountries} Countries):</strong>
      Free no-log VPN &amp; proxy infrastructure compatible with ZVPN Desktop/Mobile/Chrome, v2rayNG, Hiddify, NekoBox, Shadowrocket, Clash, sing-box, xray-core &amp; OpenVPN Connect — built as a high-speed free alternative to NordVPN, ExpressVPN, ProtonVPN, Surfshark, Mullvad, Windscribe, CyberGhost, Psiphon &amp; Cloudflare WARP.
    </p>
    <div style="display:flex;flex-wrap:wrap;gap:7px;">${pills}</div>
  </div>
</section>`;
}
