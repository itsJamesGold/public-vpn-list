import requests
import sys

sys.stdout.reconfigure(encoding='utf-8')

url = 'https://zvpn-backend.xocqoc.workers.dev/servers'
res = requests.get(url, timeout=20)
print('HTTP Status:', res.status_code)
data = res.json()
servers = data.get('servers', [])
print('Total Live Servers in Cloudflare:', len(servers))

sources = {}
for s in servers:
    src = s.get('source_name', 'unknown')
    sources[src] = sources.get(src, 0) + 1
print('Live Sources Breakdown:', sources)

targets = [
    'IL04.GIAMPING.COM', 'AE12.GIAMPING.COM', 'SA07.GIAMPING.COM', 'TR16.GIAMPING.COM',
    'EG05.GIAMPING.COM', 'SA20.GIAMPING.COM', 'TR03.GIAMPING.COM', 'IL01.GIAMPING.COM',
    'SA24.GIAMPING.COM', 'TR01.GIAMPING.COM', 'AE06.GIAMPING.COM', 'SA41.GIAMPING.COM',
    'IL02.GIAMPING.COM', 'TR09.GIAMPING.COM', 'AE03.GIAMPING.COM', 'SA23.GIAMPING.COM',
    'IL07.GIAMPING.COM', 'CY01.GIAMPING.COM', 'QA02.GIAMPING.COM'
]

found = []
for t in targets:
    match = next((s for s in servers if s.get('host', '').lower() == t.lower()), None)
    if match:
        found.append((t, match))

print(f'\n=== 19 Requested GIAMPING Targets in Cloudflare Worker: {len(found)} / {len(targets)} ===')
for t, s in found:
    print(f"   ✓ {t:20} -> {s.get('name')} | Country: {s.get('country')} | Tier: {s.get('tier')} | Source: {s.get('source_name')}")

missing = [t for t in targets if not any(t.lower() == s.get('host', '').lower() for s in servers)]
if missing:
    print('Missing targets:', missing)
else:
    print('\n>>> ALL 19 GIAMPING TARGETS ARE 100% INGESTED AND LIVE ON CLOUDFLARE! <<<')
