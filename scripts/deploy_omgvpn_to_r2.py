import os
import sys
import json
import time
import socket
import requests
import subprocess

sys.stdout.reconfigure(encoding='utf-8')

# ISO code to country name mapping
ISO_TO_NAME = {
    "SA": "Saudi Arabia", "AE": "United Arab Emirates", "TR": "Turkey", "EG": "Egypt",
    "IL": "Israel", "CY": "Cyprus", "QA": "Qatar", "JP": "Japan", "KR": "South Korea",
    "US": "United States", "GB": "United Kingdom", "DE": "Germany", "FR": "France",
    "NL": "Netherlands", "SG": "Singapore", "AU": "Australia", "CA": "Canada",
    "IN": "India", "BR": "Brazil", "ZA": "South Africa", "IT": "Italy", "ES": "Spain",
    "SE": "Sweden", "CH": "Switzerland", "RU": "Russia", "UA": "Ukraine", "KZ": "Kazakhstan",
    "MO": "Macao", "HK": "Hong Kong", "TW": "Taiwan", "TH": "Thailand", "VN": "Vietnam",
    "MY": "Malaysia", "ID": "Indonesia", "PH": "Philippines", "PK": "Pakistan",
    "BD": "Bangladesh", "OM": "Oman", "KW": "Kuwait", "BH": "Bahrain", "JO": "Jordan",
    "LB": "Lebanon", "IQ": "Iraq", "MA": "Morocco", "DZ": "Algeria", "TN": "Tunisia",
    "PL": "Poland", "RO": "Romania", "BG": "Bulgaria", "GR": "Greece", "AT": "Austria",
    "CZ": "Czech Republic", "HU": "Hungary", "FI": "Finland", "NO": "Norway", "DK": "Denmark"
}

CONTINENT_MAP = {
    "SA": "Asia", "AE": "Asia", "TR": "Europe", "EG": "Africa", "IL": "Asia", "CY": "Europe", "QA": "Asia",
    "JP": "Asia", "KR": "Asia", "US": "North America", "GB": "Europe", "DE": "Europe", "FR": "Europe",
    "NL": "Europe", "SG": "Asia", "AU": "Oceania", "CA": "North America", "IN": "Asia", "BR": "South America",
    "ZA": "Africa", "IT": "Europe", "ES": "Europe", "SE": "Europe", "CH": "Europe", "RU": "Europe",
    "UA": "Europe", "KZ": "Asia", "MO": "Asia", "HK": "Asia", "TW": "Asia", "TH": "Asia", "VN": "Asia",
    "MY": "Asia", "ID": "Asia", "PH": "Asia", "PK": "Asia", "BD": "Asia", "OM": "Asia", "KW": "Asia",
    "BH": "Asia", "JO": "Asia", "LB": "Asia", "IQ": "Asia", "MA": "Africa", "DZ": "Africa", "TN": "Africa",
    "PL": "Europe", "RO": "Europe", "BG": "Europe", "GR": "Europe", "AT": "Europe", "CZ": "Europe",
    "HU": "Europe", "FI": "Europe", "NO": "Europe", "DK": "Europe"
}

def get_flag(cc):
    if not cc or len(cc) != 2:
        return "🌐"
    return chr(0x1F1E6 + ord(cc[0].upper()) - ord('A')) + chr(0x1F1E6 + ord(cc[1].upper()) - ord('A'))

DUMMY_CA = """<ca>
-----BEGIN CERTIFICATE-----
MIIFazCCA1OgAwIBAgIRAIIQz7DSQONZRGPgu2OCiwAwDQYJKoZIhvcNAQELBQAw
TzELMAkGA1UEBhMCVVMxKTAnBgNVBAoTIEludGVybmV0IFNlY3VyaXR5IFJlc2Vh
cmNoIEdyb3VwMRUwEwYDVQQDEwxJU1JHIFJvb3QgWDEwHhcNMTUwNjA0MTEwNDM4
WhcNMzUwNjA0MTEwNDM4WjBPMQswCQYDVQQGEwJVUzEpMCcGA1UEChMgSW50ZXJu
ZXQgU2VjdXJpdHkgUmVzZWFyY2ggR3JvdXAxFTATBgNVBAMTDElTUkcgUm9vdCBY
MTCCAiIwDQYJKoZIhvcNAQEBBQADggIPADCCAgoCggIBAK3oJHP0FDfzm54rVygc
h77ct984kIxuPOZXoHj3dcKi/vVqbvYATyjb3miGbESTtrFj/RQSa78f0uoxmyF+
0TM8ukj13Xnfs7j/EvEhmkvBioZxaUpmZmyPfjxwv60pIgbz5MDmgK7iS4+3mX6U
A5/TR5d8mUgjU+g4rk8Kb4Mu0UlXjIB0ttov0DiNewNwIRt18jA8+o+u3dpjq+sW
T8KOEUt+zwvo/7V3LvSye0rgTBIlDHCNAymg4VMk7BPZ7hm/ELNKjD+Jo2FR3qyH
B5T0Y3HsLuJvW5iB4YlcNHlsdu87kGJ55tukmi8mxdAQ4Q7e2RCOFvu396j3x+UC
B5iPNgiV5+I3lg02dZ77DnKxHZu8A/lJBdiB3QW0KtZB6awBdpUKD9jf1b0SHzUv
KBds0pjBqAlkd25HN7rOrFleaJ1/ctaJxQZBKT5ZPt0m9STJEadao0xAH0ahmbWn
OlFuhjuefXKnEgV4We0+UXgVCwOPjdAvBbI+e0ocS3MFEvzG6uBQE3xDk3SzynTn
jh8BCNAw1FtxNrQHusEwMFxIt4I7mKZ9YIqioymCzLq9gwQbooMDQaHWBfEbwrbw
qHyGO0aoSCqI3Haadr8faqU9GY/rOPNk3sgrDQoo//fb4hVC1CLQJ13hef4Y53CI
rU7m2Ys6xt0nUW7/vGT1M0NPAgMBAAGjQjBAMA4GA1UdDwEB/wQEAwIBBjAPBgNV
HRMBAf8EBTADAQH/MB0GA1UdDgQWBBR5tFnme7bl5AFzgAiIyBpY9umbbjANBgkq
hkiG9w0BAQsFAAOCAgEAVR9YqbyyqFDQDLHYGmkgJykIrGF1XIpu+ILlaS/V9lZL
ubhzEFnTIZd+50xx+7LSYK05qAvqFyFWhfFQDlnrzuBZ6brJFe+GnY+EgPbk6ZGQ
BebYhtF8GaV0nxvwuo77x/Py9auJ/GpsMiu/X1+mvoiBOv/2X/qkSsisRcOj/KK
NFtY2PwByVS5uCbMiogziUwthDyC3+6WVwW6LLv3xLfHTjuCvjHIInNzktHCgKQ5
ORAzI4JMPJ+GslWYHb4phowim57iaztXOoJwTdwJx4nLCgdNbOhdjsnvzqvHu7Ur
TkXWStAmzOVyyghqpZXjFaH3pO3JLF+l+/+sKAIuvtd7u+Nxe5AW0wdeRlN8NwdC
jNPElpzVmbUq4JUagEiuTDkHzsxHpFKVK7q4+63SM1N95R1NbdWhscdCb+ZAJzVc
oyi3B43njTOQ5yOf+1CceWxG1bQVs5ZufpsMljq4Ui0/1lvh+wjChP4kqKOJ2qxq
4RgqsahDYVvTH9w7jXbyLeiNdd8XM2w9U/t7y0Ff/9yi0GE44Za4rF2LN9d11TPA
mRGunUHBcnWEvgJBQl9nJEiU0Zsnvgc/ubhPgXRR4Xq37Z0j4r7g1SgEEzwxA57d
emyPxgcYxn/eR44/KJ4EBs+lVDR3veyJm+kXQ99b21/+jh5Xos1AnX5iItreGCc=
-----END CERTIFICATE-----
</ca>"""

def build_ovpn_config(host, port=1194):
    return f"""client
dev tun
proto tcp
remote {host} {port}
resolv-retry infinite
nobind
persist-key
persist-tun
cipher AES-256-GCM
auth SHA256
verb 3
{DUMMY_CA}
"""

def main():
    print("=== Step 1: Fetching current live catalog from Cloudflare Worker ===")
    res = requests.get("https://zvpn-backend.xocqoc.workers.dev/servers", timeout=20)
    if res.status_code != 200:
        print(f"Failed to fetch servers: HTTP {res.status_code}")
        return
    live_data = res.json()
    existing_servers = live_data.get("servers", [])
    print(f"Total existing servers fetched: {len(existing_servers)}")

    # Keep non-omgvpn servers untouched (VPNGate, Barry, IPspeed, etc.)
    non_omg_servers = [s for s in existing_servers if s.get("source_name") != "omgvpn"]
    print(f"Preserving {len(non_omg_servers)} non-OMGVPN servers (vpngate, barry, etc.).")

    print("\n=== Step 2: Harvesting ALL OMGVPN servers from omgvpn.com ===")
    headers = {"User-Agent": "Mozilla/5.0"}
    html = requests.get("https://omgvpn.com/", headers=headers, timeout=20).text

    def extract_array(name):
        prefix = f"let {name} = ["
        start = html.find(prefix)
        if start == -1: return []
        array_start = start + len(prefix) - 1
        array_end = html.find("];", array_start)
        if array_end == -1: return []
        return json.loads(html[array_start:array_end+1])

    arr1 = extract_array("array1")
    arr2 = extract_array("array2")
    print(f"Harvested {len(arr1)} Community nodes (array1) and {len(arr2)} VIP nodes (array2).")

    # 19 specific requested GIAMPING nodes
    targets = [
        'IL04.GIAMPING.COM', 'AE12.GIAMPING.COM', 'SA07.GIAMPING.COM', 'TR16.GIAMPING.COM',
        'EG05.GIAMPING.COM', 'SA20.GIAMPING.COM', 'TR03.GIAMPING.COM', 'IL01.GIAMPING.COM',
        'SA24.GIAMPING.COM', 'TR01.GIAMPING.COM', 'AE06.GIAMPING.COM', 'SA41.GIAMPING.COM',
        'IL02.GIAMPING.COM', 'TR09.GIAMPING.COM', 'AE03.GIAMPING.COM', 'SA23.GIAMPING.COM',
        'IL07.GIAMPING.COM', 'CY01.GIAMPING.COM', 'QA02.GIAMPING.COM'
    ]

    omg_catalog = []
    seen_keys = set()
    counter_by_country = {}

    # 1. Process VIP nodes (array2) first — GIAMPING servers
    print("\nProcessing VIP array2...")
    for raw in arr2:
        parts = [str(p).strip() for p in str(raw).split("\u2022")]
        if len(parts) >= 6:
            host = parts[3].strip()
            loc = parts[4].strip()
            ip = parts[5].strip()
            speed_str = parts[2].strip()

            target_host = host if host and "." in host else ip
            if not target_host or target_host in seen_keys:
                continue
            seen_keys.add(target_host)

            # Country info
            cc = loc.split("~")[0].strip().upper() if "~" in loc else host[:2].upper()
            c_name = ISO_TO_NAME.get(cc, cc)
            flag = get_flag(cc)
            continent = CONTINENT_MAP.get(cc, "Asia")

            counter_by_country[c_name] = counter_by_country.get(c_name, 0) + 1
            idx = counter_by_country[c_name]

            # Speed
            try:
                if "/" in speed_str:
                    speed_mbps = float(speed_str.split("/")[1])
                else:
                    speed_mbps = float(speed_str)
            except:
                speed_mbps = 50.0

            # Host short code for clean display name (e.g. SA07, AE12)
            prefix = host.split(".")[0].upper() if "." in host else f"VIP{idx}"
            display_name = f"⚡ {flag} {c_name} VIP {prefix}"

            entry = {
                "id": f"omgvip_{target_host}_{ip}_{idx}",
                "source_name": "omgvpn",
                "source_id": f"omgvip_{target_host}",
                "name": display_name,
                "display_name": display_name,
                "country": c_name,
                "country_code": cc,
                "country_name": c_name,
                "continent": continent,
                "flag": flag,
                "protocol": "openvpn",
                "engine": "OPENVPN",
                "host": target_host,
                "port": 1194,
                "raw_uri": None,
                "config_data": build_ovpn_config(target_host, 1194),
                "speed_mbps": speed_mbps,
                "latency_ms": 75,
                "tier": "premium_plus",
                "points_cost_per_min": 10,
                "status": "online"
            }
            omg_catalog.append(entry)

    print(f"Generated {len(omg_catalog)} VIP OMGVPN servers from array2.")

    # 2. Process Community nodes (array1)
    print("Processing Community array1...")
    arr1_count = 0
    for raw in arr1:
        parts = [str(p).strip() for p in str(raw).split("\u2022")]
        if len(parts) >= 7:
            host = parts[1].strip()
            ip = parts[6].strip()
            loc = parts[5].strip()
            speed_str = parts[3].strip()

            target_host = ip if ip and "." in ip else host
            if not target_host or target_host in seen_keys:
                continue
            seen_keys.add(target_host)

            # Country
            cc = loc.split("~")[0].strip().upper() if "~" in loc else None
            if not cc or len(cc) != 2:
                cc = "US"
            c_name = ISO_TO_NAME.get(cc, cc)
            flag = get_flag(cc)
            continent = CONTINENT_MAP.get(cc, "Europe")

            counter_by_country[c_name] = counter_by_country.get(c_name, 0) + 1
            idx = counter_by_country[c_name]

            try:
                speed_mbps = float(speed_str)
            except:
                speed_mbps = 25.0

            display_name = f"🔷 {flag} {c_name} OMG #{idx}"

            entry = {
                "id": f"omgcom_{target_host}_{ip}_{idx}",
                "source_name": "omgvpn",
                "source_id": f"omgcom_{target_host}",
                "name": display_name,
                "display_name": display_name,
                "country": c_name,
                "country_code": cc,
                "country_name": c_name,
                "continent": continent,
                "flag": flag,
                "protocol": "openvpn",
                "engine": "OPENVPN",
                "host": target_host,
                "port": 1194,
                "raw_uri": None,
                "config_data": build_ovpn_config(target_host, 1194),
                "speed_mbps": speed_mbps,
                "latency_ms": 110,
                "tier": "premium",
                "points_cost_per_min": 4,
                "status": "online"
            }
            omg_catalog.append(entry)
            arr1_count += 1

    print(f"Generated {arr1_count} Community OMGVPN servers from array1.")
    print(f"Total new OMGVPN servers: {len(omg_catalog)}")

    # Verify presence of the 19 targets
    found_in_omg = [t for t in targets if any(t.lower() == s["host"].lower() for s in omg_catalog)]
    print(f"\nTarget GIAMPING servers verified in generated catalog: {len(found_in_omg)} / {len(targets)}")

    # Combine non-omg servers + new full omg catalog
    final_servers = non_omg_servers + omg_catalog
    print(f"\nFinal catalog total servers: {len(final_servers)} (Non-OMG: {len(non_omg_servers)}, OMG: {len(omg_catalog)})")

    # Build Structured Hierarchy
    continents_tree = {}
    for server in final_servers:
        cont = server.get("continent", "Europe")
        c_n = server.get("country_name") or "United States"
        c_c = server.get("country_code") or "US"
        fl = server.get("flag", "🌐")
        pr = server.get("protocol", "openvpn").lower()

        if cont not in continents_tree:
            continents_tree[cont] = {"countries": {}}

        c_dict = continents_tree[cont]["countries"]
        if c_n not in c_dict:
            c_dict[c_n] = {
                "code": c_c,
                "flag": fl,
                "total_servers": 0,
                "protocols": {},
                "servers": []
            }

        c_dict[c_n]["servers"].append(server)
        c_dict[c_n]["total_servers"] += 1
        c_dict[c_n]["protocols"][pr] = c_dict[c_n]["protocols"].get(pr, 0) + 1

    timestamp = time.strftime("%Y-%m-%dT%H:%M:%SZ", time.gmtime())

    flat_payload = {
        "schema_version": 2,
        "version": timestamp,
        "total_servers": len(final_servers),
        "servers": final_servers
    }

    structured_payload = {
        "schema_version": 2,
        "version": timestamp,
        "updated_at": timestamp,
        "total_continents": len(continents_tree),
        "total_servers": len(final_servers),
        "continents": continents_tree
    }

    # Write locally to output/
    os.makedirs("c:/VPN/output", exist_ok=True)
    with open("c:/VPN/output/servers.json", "w", encoding="utf-8") as f:
        json.dump(flat_payload, f, ensure_ascii=False, separators=(',', ':'))
    print("Saved c:/VPN/output/servers.json")

    with open("c:/VPN/output/servers_structured.json", "w", encoding="utf-8") as f:
        json.dump(structured_payload, f, ensure_ascii=False, separators=(',', ':'))
    print("Saved c:/VPN/output/servers_structured.json")

    # Deploy via Wrangler R2 put
    print("\n=== Step 3: Uploading servers.json to Cloudflare R2 bucket publicvpnlist-profiles ===")
    cmd1 = ["npx", "wrangler", "r2", "object", "put", "publicvpnlist-profiles/servers.json", "--remote", "--file=c:\\VPN\\output\\servers.json"]
    p1 = subprocess.run(cmd1, cwd="c:\\VPN\\backend", capture_output=True, text=True, shell=True)
    print("Wrangler servers.json exit code:", p1.returncode)
    print(p1.stdout)
    if p1.stderr:
        print("STDERR:", p1.stderr)

    cmd2 = ["npx", "wrangler", "r2", "object", "put", "publicvpnlist-profiles/servers_structured.json", "--remote", "--file=c:\\VPN\\output\\servers_structured.json"]
    p2 = subprocess.run(cmd2, cwd="c:\\VPN\\backend", capture_output=True, text=True, shell=True)
    print("Wrangler servers_structured.json exit code:", p2.returncode)
    print(p2.stdout)

    print("\n=== Step 4: Live Verification from Cloudflare Worker ===")
    time.sleep(2)
    verify_res = requests.get("https://zvpn-backend.xocqoc.workers.dev/servers", timeout=20)
    verify_data = verify_res.json()
    verified_servers = verify_data.get("servers", [])
    print(f"Worker Live Total Servers: {len(verified_servers)}")

    omg_verified = [s for s in verified_servers if s.get("source_name") == "omgvpn"]
    print(f"Worker Live OMGVPN Count: {len(omg_verified)}")

    targets_verified = [t for t in targets if any(t.lower() == s.get("host", "").lower() for s in verified_servers)]
    print(f"Target GIAMPING Servers in Live Cloudflare Worker: {len(targets_verified)} / {len(targets)}")
    for t in targets:
        s_match = next((s for s in verified_servers if s.get("host", "").lower() == t.lower()), None)
        if s_match:
            print(f"   ✓ {t:20} -> {s_match.get('name')} | Tier: {s_match.get('tier')} | Port: {s_match.get('port')}")
        else:
            print(f"   ✗ {t:20} -> NOT FOUND")

if __name__ == "__main__":
    main()
