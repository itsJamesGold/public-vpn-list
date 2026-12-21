"""
sync_patches.py — إصلاحات sync_backend.py (ضعه بجانب الملف الأصلي).

الاستخدام في آخر sync_backend.py (قبل  if __name__ == "__main__"):

    import sync_patches
    sync_patches.install(EnterpriseMultiSourceSyncEngine)

الملف لا يعتمد على sync_backend.py (لا استيراد دائري)، وكل الدوال قابلة للاختبار منفردة.
"""
import base64
import csv
import io
import json
import logging
import os
import random
import re
import sys
import threading
import time
from collections import Counter
from urllib.parse import quote

import requests

try:
    import cloudscraper
except ImportError:  # pragma: no cover
    cloudscraper = None

logger = logging.getLogger("SyncEngine")

# ─────────────────────────────────────────────────────────────────────────────
# 0) أسرار: لا قيم افتراضية أبداً
# ─────────────────────────────────────────────────────────────────────────────
def require_env(name: str) -> str:
    v = (os.getenv(name) or "").strip()
    if not v:
        logger.error("Missing required secret/env: %s", name)
        sys.exit(2)
    return v


# ─────────────────────────────────────────────────────────────────────────────
# 1) إصلاح NameError: extract_host_port_from_uri غير معرّفة في الأصل
#    (كان يبتلعها `except Exception: pass` فتسقط كل سيرفرات PVL المسحوبة من HTML)
# ─────────────────────────────────────────────────────────────────────────────
_URI_RE = re.compile(r"^[A-Za-z][A-Za-z0-9+.\-]*://(?:[^@/?#]*@)?(\[[^\]]+\]|[^:/?#@]+):(\d{1,5})")


def extract_host_port_from_uri(uri: str):
    """يرجع (host, port) أو ('', 0)."""
    try:
        uri = (uri or "").strip()
        if uri.startswith("vmess://"):
            b = uri[8:].split("#")[0].strip()
            b += "=" * (-len(b) % 4)
            d = json.loads(base64.b64decode(b).decode("utf-8", "ignore"))
            return str(d.get("add") or "").strip(), int(d.get("port") or 0)
        m = _URI_RE.match(uri)
        if m:
            return m.group(1).strip("[]"), int(m.group(2))
        if uri.startswith("ss://"):  # ss://BASE64(method:pass@host:port)#tag
            b = uri[5:].split("#")[0].split("?")[0]
            b += "=" * (-len(b) % 4)
            dec = base64.urlsafe_b64decode(b).decode("utf-8", "ignore")
            hp = dec.rsplit("@", 1)[1]
            h, p = hp.rsplit(":", 1)
            return h.strip("[]"), int(p)
    except Exception:
        pass
    return "", 0


# ─────────────────────────────────────────────────────────────────────────────
# 2) HTTP: تدوير UA حقيقي + مهل عشوائية + Retry-After + scraper لكل Thread
#    (الأصل: headers الممرَّرة كانت تستبدل User-Agent المدوَّر فيبطل التدوير)
# ─────────────────────────────────────────────────────────────────────────────
UA_POOL = [
    "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0.0.0 Safari/537.36",
    "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/125.0.0.0 Safari/537.36",
    "Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0.0.0 Safari/537.36",
    "Mozilla/5.0 (Windows NT 10.0; Win64; x64; rv:127.0) Gecko/20100101 Firefox/127.0",
    "Mozilla/5.0 (Macintosh; Intel Mac OS X 14_5) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.5 Safari/605.1.15",
]


def is_challenge(res) -> bool:
    if res is None:
        return False
    if res.headers.get("cf-mitigated"):
        return True
    head = (res.text or "")[:600].lower()
    return "just a moment" in head or "attention required" in head


class HttpClient:
    """requests أولاً ثم cloudscraper؛ حد أقصى للتوازي؛ يرجع None بدل رفع استثناء."""

    def __init__(self, max_parallel=3, jitter=(0.4, 1.6), session=None, sleep=time.sleep):
        self.session = session or requests.Session()
        self._gate = threading.Semaphore(max_parallel)
        self._tls = threading.local()
        self.jitter = jitter
        self._sleep = sleep

    def _scraper(self):
        if cloudscraper is None:
            return None
        if not hasattr(self._tls, "s"):
            self._tls.s = cloudscraper.create_scraper()
        return self._tls.s

    def get(self, url, headers=None, timeout=(10, 90), retries=4):
        extra = {k: v for k, v in (headers or {}).items() if k.lower() != "user-agent"}
        last = None
        for attempt in range(retries):
            h = {"User-Agent": random.choice(UA_POOL), "Accept-Language": "en-US,en;q=0.9", **extra}
            clients = [self.session] + ([self._scraper()] if self._scraper() else [])
            for client in clients:
                with self._gate:
                    self._sleep(random.uniform(*self.jitter))
                    try:
                        res = client.get(url, headers=h, timeout=timeout)
                    except requests.RequestException as e:
                        logger.debug("GET %s failed: %s", url, e)
                        continue
                if res.status_code == 200 and not is_challenge(res):
                    return res
                last = res
                if res.status_code == 429:
                    try:
                        wait = int(res.headers.get("Retry-After", "5"))
                    except ValueError:
                        wait = 5
                    self._sleep(min(90, wait + random.uniform(1, 3)))
            self._sleep(min(30, 2 ** attempt + random.random()))
        return last  # قد يكون None أو آخر Response فاشل؛ المستدعي يفحص status_code


# ─────────────────────────────────────────────────────────────────────────────
# 3) ترقيم صفحات عام: لا يتوقف عند len(items) < limit (قد يقص الخادم الـ limit)
# ─────────────────────────────────────────────────────────────────────────────
def paginate(http, url_for_page, parse, max_pages=400):
    """
    parse(res) -> (items, total|None, is_last)
    يرجع (items, report) ؛ report['complete'] = True فقط إذا انتهينا بصفحة فارغة
    أو بلغنا total المعلن من المصدر.
    """
    items, sigs, total = [], set(), None
    report = {"complete": False, "total": None, "got": 0, "repeat": False, "failed_page": None}
    for page in range(1, max_pages + 1):
        res = http.get(url_for_page(page))
        if res is None or res.status_code != 200:
            report["failed_page"] = page
            break
        try:
            page_items, t, is_last = parse(res)
        except (ValueError, KeyError, TypeError):
            report["failed_page"] = page
            break
        if t:
            total = int(t)
        if not page_items:
            report["complete"] = True
            break
        sig = json.dumps(page_items[:3], sort_keys=True, default=str)
        if sig in sigs:  # الـ API يتجاهل page → ما سحبناه قد يكون الصفحة الأولى فقط
            report["repeat"] = True
            break
        sigs.add(sig)
        items.extend(page_items)
        if (total and len(items) >= total) or is_last:
            report["complete"] = True
            break
    report.update(total=total, got=len(items))
    return items, report


# ─────────────────────────────────────────────────────────────────────────────
# 4) سيرفرات ProxyFreeOnly: ترقيم كامل للمسارات الثلاثة + SSTP بعد ترميز الاعتماد
# ─────────────────────────────────────────────────────────────────────────────
def build_sstp_uri(user, pwd, host, cc):
    # الأصل كان يضع user/pwd خاماً → أي @ # : فيهما يكسر urlparse(...).port ويُسقط السيرفر
    return f"sstp://{quote(str(user), safe='')}:{quote(str(pwd), safe='')}@{host}:443#{cc or 'PFO'}"


def _to_int(v):
    s = str(v if v is not None else "").replace("ms", "").strip()
    return int(float(s)) if re.fullmatch(r"\d+(\.\d+)?", s) else None


def harvest_proxyfreeonly(self):
    http = self.http
    base = "https://proxyfreeonly.com/api"
    seen_ips, count = set(), 0
    reports = {}

    # A) /data/vpn-list  → {items:[...], totalItems:N}
    def parse_a(res):
        d = res.json()
        return d.get("items", []), d.get("totalItems"), False

    items, reports["vpn-list"] = paginate(
        http, lambda p: f"{base}/data/vpn-list?page={p}&limit=500", parse_a)
    for item in items:
        ip = str(item.get("ip") or "").strip()
        host = str(item.get("host") or ip).strip()
        if not ip or ip in seen_ips:
            continue
        seen_ips.add(ip)
        co = item.get("country") or {}
        cc = str(co.get("countryCode") or "").strip().upper()
        c_name = str(co.get("name") or "").strip()
        lat_ms = _to_int(item.get("latency"))
        user = str(item.get("username") or "vpn").strip()
        pwd = str(item.get("password") or "vpn").strip()
        ovpn_txt = self._vpngate_ovpn_by_ip.get(ip)
        if ovpn_txt:
            if self._validate_ovpn(ovpn_txt)[0]:
                _, o_port, o_proto = self._extract_remote(ovpn_txt)
                self.raw_candidates.append({
                    "source_name": "proxyfreeonly", "source_id": f"pfo_ovpn_{ip.replace('.', '_')}_{o_port}",
                    "protocol": "openvpn", "transport": o_proto or "tcp", "server": ip, "port": o_port or 443,
                    "exit_ip": ip, "config_data": ovpn_txt, "country_code": cc, "country_name": c_name,
                    "latency_ms": lat_ms, "speed_mbps": None})
                count += 1
        sstp_host = host if "." in host else ip
        self.raw_candidates.append({
            "source_name": "proxyfreeonly", "source_id": f"pfo_sstp_{ip.replace('.', '_')}",
            "protocol": "sstp", "server": sstp_host, "port": 443, "exit_ip": ip,
            "raw_uri": build_sstp_uri(user, pwd, sstp_host, cc),
            "country_code": cc, "country_name": c_name, "latency_ms": lat_ms, "speed_mbps": None})
        count += 1

    # B) /free-vpn-list → [ {__0: ip, __2: ping, __3: speed, __4: cc, vpn_servers: name}, ... ]
    def parse_list(res):
        d = res.json()
        if not isinstance(d, list):
            raise ValueError("not a list")
        return d, None, False

    items, reports["free-vpn-list"] = paginate(
        http, lambda p: f"{base}/free-vpn-list?limit=500&page={p}&sortBy=lastChecked&sortType=desc", parse_list)
    for it in items:
        ip = str(it.get("__0") or "").strip()
        if not ip or ip in seen_ips:
            continue
        seen_ips.add(ip)
        cc = str(it.get("__4") or "").strip().upper()
        spd = it.get("__3")
        self.raw_candidates.append({
            "source_name": "proxyfreeonly",
            "source_id": f"pfo_fast_{str(it.get('vpn_servers') or ip).strip()}_{ip.replace('.', '_')}",
            "protocol": "sstp", "server": ip, "port": 443, "exit_ip": ip,
            "raw_uri": build_sstp_uri("vpn", "vpn", ip, cc), "country_code": cc,
            "latency_ms": _to_int(it.get("__2")),
            "speed_mbps": round(float(spd) / 1e6, 2) if str(spd).isdigit() else None})
        count += 1

    # C) /free-proxy-list → كان page=1&limit=500 فقط (≈500 من ≈15,000!)
    items, reports["free-proxy-list"] = paginate(
        http, lambda p: f"{base}/free-proxy-list?limit=500&page={p}&sortBy=lastChecked&sortType=desc", parse_list)
    proxy_count = 0
    for px in items:
        ip = str(px.get("ip") or "").strip()
        port_raw = str(px.get("port") or "").strip()
        if not ip or not port_raw.isdigit() or not (0 < int(port_raw) <= 65535):
            continue
        port, cc = int(port_raw), str(px.get("country") or "").strip().upper()
        lat = _to_int(px.get("latency") or px.get("responseTime"))
        for pr in (px.get("protocols") or ["http"]):
            pr = str(pr).lower().strip()
            if pr not in ("http", "https", "socks4", "socks5"):
                continue
            uri = (f"https://{ip}:{port}?allowInsecure=1#{cc or 'PFO'}" if pr == "https"
                   else f"{pr}://{ip}:{port}#{cc or 'PFO'}")
            self.raw_candidates.append({
                "source_name": "proxyfreeonly", "source_id": f"pfo_px_{pr}_{ip.replace('.', '_')}_{port}",
                "protocol": pr, "server": ip, "port": port, "exit_ip": ip, "raw_uri": uri,
                "country_code": cc, "latency_ms": lat, "speed_mbps": None})
            proxy_count += 1
            count += 1

    for name, r in reports.items():
        lvl = logging.INFO if r["complete"] else logging.WARNING
        logger.log(lvl, "[PFO %s] got=%s total=%s complete=%s repeat=%s failed_page=%s",
                   name, r["got"], r["total"], r["complete"], r["repeat"], r["failed_page"])
    self.source_reports["proxyfreeonly"] = reports
    logger.info("ProxyFreeOnly: %d candidates (%d proxies).", count, proxy_count)


# ─────────────────────────────────────────────────────────────────────────────
# 5) VPNGate: csv حقيقي + مهلة قراءة طويلة + إعادة محاولة (الرد عدة ميغابايت)
# ─────────────────────────────────────────────────────────────────────────────
VPNGATE_URLS = ["https://www.vpngate.net/api/iphone/", "http://www.vpngate.net/api/iphone/"]


def parse_vpngate_csv(text):
    """يرجع قائمة dict جاهزة. الأعمدة: HostName,IP,Score,Ping,Speed,CountryLong,CountryShort,...,Config(b64)"""
    rows = []
    lines = [l for l in text.splitlines() if l and not l.startswith("*") and not l.startswith("#")]
    for r in csv.reader(io.StringIO("\n".join(lines))):
        if len(r) < 15 or not r[14].strip():
            continue
        try:
            ovpn = base64.b64decode(r[14].strip()).decode("utf-8", "ignore")
        except Exception:
            continue
        rows.append({"ip": r[1].strip(), "ping": r[3].strip(), "speed": r[4].strip(),
                     "cc": r[6].strip().upper(), "country": r[5].strip(), "ovpn": ovpn})
    return rows


def harvest_vpngate(self):
    res = None
    for url in VPNGATE_URLS:
        res = self.http.get(url, timeout=(10, 120))
        if res is not None and res.status_code == 200 and len(res.text) > 500:
            break
        res = None
    if res is None:
        self.source_reports["vpngate"] = {"complete": False, "got": 0}
        logger.warning("VPNGate: all mirrors failed")
        return
    n = 0
    for r in parse_vpngate_csv(res.text):
        host, port, proto = self._extract_remote(r["ovpn"])
        self._vpngate_ovpn_by_ip[r["ip"]] = r["ovpn"]
        self.raw_candidates.append({
            "source_name": "vpngate", "source_id": f"{r['ip']}_{port}", "protocol": "openvpn",
            "transport": proto, "server": host or r["ip"], "port": port, "exit_ip": r["ip"],
            "config_data": r["ovpn"], "country_code": r["cc"], "country_name": r["country"],
            "speed_mbps": round(int(r["speed"]) / 1e6, 2) if r["speed"].isdigit() else None,
            "latency_ms": int(r["ping"]) if r["ping"].isdigit() else None})
        n += 1
    self.source_reports["vpngate"] = {"complete": n > 0, "got": n}
    logger.info("VPNGate: %d candidates", n)


# ─────────────────────────────────────────────────────────────────────────────
# 6) PublicVPNList: التجميع بين API + HTML دائماً (الأصل: HTML فقط إذا API < 100)
# ─────────────────────────────────────────────────────────────────────────────
def pvl_page_parser(per_page=100):
    def parse(res):
        d = res.json()
        items = d.get("data", []) if isinstance(d, dict) else []
        meta = (d.get("meta") or d.get("pagination") or {}) if isinstance(d, dict) else {}
        total = meta.get("total") or meta.get("total_items")
        last = int(meta.get("last_page") or meta.get("total_pages") or 0)
        cur = int(meta.get("current_page") or 0)
        return items, total, bool(last and cur and cur >= last)
    return parse


# ─────────────────────────────────────────────────────────────────────────────
# 7) سلامة المزامنة: أساس مقارنة حقيقي من R2 + حارس ضد الحصاد الجزئي
# ─────────────────────────────────────────────────────────────────────────────
def server_key(s):
    return (str(s.get("protocol") or "").lower().strip(),
            str(s.get("host") or s.get("server") or "").lower().strip(),
            int(s.get("port") or 0))


def read_baseline_from_r2(s3, bucket, key="servers.json"):
    """المرجع الحقيقي (R2) — وليس /api/v1/servers الذي يمر عبر فلاتر الـ Worker وكاش الحافة."""
    try:
        obj = s3.get_object(Bucket=bucket, Key=key)
        return json.loads(obj["Body"].read()).get("servers", [])
    except Exception as e:
        if "NoSuchKey" in repr(e) or "404" in repr(e):
            return []
        raise


def diff_catalogs(new, baseline):
    nk, bk = {server_key(s) for s in new}, {server_key(s) for s in baseline}
    return {"added": nk - bk, "removed": bk - nk, "kept": nk & bk}


def partial_harvest_problems(new, baseline, min_ratio=0.5, min_baseline=50):
    """يرجع قائمة مشاكل؛ فارغة = آمن للاستبدال الكامل (الحذف التلقائي لما أزالته المصادر)."""
    cnew = Counter((s.get("source_name") or "?") for s in new)
    cold = Counter((s.get("source_name") or "?") for s in baseline)
    problems = []
    for src, old_n in cold.items():
        if old_n >= min_baseline and cnew.get(src, 0) < old_n * min_ratio:
            problems.append(f"{src}: {cnew.get(src, 0)} الآن مقابل {old_n} سابقاً (<{int(min_ratio*100)}%)")
    return problems


def reuse_baseline_configs(new, baseline):
    """إذا فشل تنزيل config مؤقتاً نعيد استخدام القديم لنفس المفتاح بدل إسقاط السيرفر."""
    old = {server_key(s): s for s in baseline}
    reused = 0
    for s in new:
        if s.get("raw_uri") or s.get("config_data"):
            continue
        o = old.get(server_key(s))
        if o and (o.get("raw_uri") or o.get("config_data")):
            s["raw_uri"], s["config_data"] = o.get("raw_uri"), o.get("config_data")
            reused += 1
    return reused


# ─────────────────────────────────────────────────────────────────────────────
# 8) بلد غير معروف ≠ أمريكا  +  تقسيم المنصات بمصدر واحد للحقيقة
# ─────────────────────────────────────────────────────────────────────────────
UNKNOWN_COUNTRY = ("XX", "Unknown", "\U0001F310", "Unknown")


def resolve_country_strict(code, name, iso_to_name, name_to_code):
    c = str(code or "").strip().upper()
    if len(c) == 2 and c in iso_to_name:
        return c, iso_to_name[c]
    n = str(name or "").strip().upper()
    if n in name_to_code:  # تطابق تام فقط (الأصل: `sn in name` يعتمد على ترتيب القاموس)
        cc = name_to_code[n]
        return cc, iso_to_name.get(cc, name)
    return None, None


BROWSER_PROTOS = {"socks5", "http", "https", "socks4"}
DESKTOP_PROTOS = {"vless", "vmess", "trojan", "shadowsocks", "wireguard", "hysteria2", "tuic",
                  "ssh", "dnstunnel", "socks5", "http"}
ANDROID_PROTOS = DESKTOP_PROTOS | {"openvpn", "ikev2", "l2tp", "sstp", "openconnect", "psiphon", "tor"}
_ALIASES = {"ss": "shadowsocks", "shadowsocks2022": "shadowsocks", "hy2": "hysteria2", "hysteria": "hysteria2",
            "wg": "wireguard", "awg": "wireguard", "amneziawg": "wireguard", "socks": "socks5"}


def canon_proto(p):
    p = str(p or "").lower().strip()
    return _ALIASES.get(p, p)


def split_platforms(catalog):
    strip = lambda s: {k: v for k, v in s.items() if k != "config_data"}
    return {
        "servers_browser.json": [strip(s) for s in catalog if canon_proto(s["protocol"]) in BROWSER_PROTOS],
        "servers_desktop.json": [strip(s) for s in catalog if canon_proto(s["protocol"]) in DESKTOP_PROTOS],
        "servers_android.json": [s for s in catalog if canon_proto(s["protocol"]) in ANDROID_PROTOS],
    }


def build_meta(catalog, version):
    return {
        "version": version,
        "etag": 'W/"zvpn-srv-' + re.sub(r"[^a-zA-Z0-9_-]", "", version) + '"',
        "total_servers": len(catalog),
        "total_countries": len({s.get("country_code") for s in catalog if s.get("country_code")}),
        "counts_by_protocol": dict(Counter(s["protocol"] for s in catalog)),
        "counts_by_source": dict(Counter(s.get("source_name", "?") for s in catalog)),
    }


# ─────────────────────────────────────────────────────────────────────────────
# 9) رفع شبه ذري: الملفات الفرعية أولاً، و servers.json أخيراً (هو من يبدّل النسخة)
# ─────────────────────────────────────────────────────────────────────────────
UPLOAD_ORDER = ["servers_browser.json", "servers_desktop.json", "servers_android.json",
                "servers_structured.json", "meta.json", "servers.json"]
CACHE_CONTROL = "public, max-age=120, s-maxage=300, stale-while-revalidate=600"


def upload_all(s3, bucket, out_dir):
    for fn in UPLOAD_ORDER:
        path = os.path.join(out_dir, fn)
        if os.path.exists(path):
            s3.upload_file(path, bucket, fn,
                           ExtraArgs={"ContentType": "application/json", "CacheControl": CACHE_CONTROL})
            logger.info("uploaded %s", fn)


# ─────────────────────────────────────────────────────────────────────────────
# 10) ربط الدورة كاملة: baseline من R2 → حصاد → إثراء بلا إسقاط → حارس → رفع
# ─────────────────────────────────────────────────────────────────────────────
import hashlib
from concurrent.futures import ThreadPoolExecutor


def fingerprint(s):
    """مفتاح + بصمة المحتوى: تغيّر UUID/كلمة السر لنفس host:port يُعدّ تغييراً (الأصل كان يتجاهله)."""
    blob = (s.get("raw_uri") or s.get("config_data") or "").encode()
    return server_key(s) + (hashlib.sha1(blob).hexdigest()[:16],)


class R2RestAdapter:
    """Cloudflare R2 REST API fallback using CLOUDFLARE_API_TOKEN when S3 keys are absent."""
    def __init__(self, account_id: str, api_token: str):
        self.base = f"https://api.cloudflare.com/client/v4/accounts/{account_id}/r2/buckets"
        self.headers = {"Authorization": f"Bearer {api_token}"}

    def get_object(self, Bucket: str, Key: str):
        import io
        r = requests.get(f"{self.base}/{Bucket}/objects/{Key}", headers=self.headers, timeout=60)
        if r.status_code == 404:
            raise RuntimeError(f"404 NoSuchKey: {Key}")
        r.raise_for_status()
        return {"Body": io.BytesIO(r.content)}

    def upload_file(self, Filename: str, Bucket: str, Key: str, ExtraArgs=None):
        hdrs = dict(self.headers)
        if ExtraArgs:
            if ExtraArgs.get("ContentType"):
                hdrs["Content-Type"] = ExtraArgs["ContentType"]
            if ExtraArgs.get("CacheControl"):
                hdrs["Cache-Control"] = ExtraArgs["CacheControl"]
        with open(Filename, "rb") as f:
            r = requests.put(f"{self.base}/{Bucket}/objects/{Key}", headers=hdrs, data=f, timeout=180)
        r.raise_for_status()


def s3_targets():
    """[(client, bucket)] للحساب الرئيسي ثم الاحتياطي (R2_BACKUP_*) أو عبر CLOUDFLARE_API_TOKEN."""
    import boto3
    from botocore.config import Config
    out = []
    for prefix in ("", "BACKUP_"):
        acc = os.getenv(f"{prefix}CLOUDFLARE_ACCOUNT_ID")
        ak, sk = os.getenv(f"R2_{prefix}ACCESS_KEY_ID"), os.getenv(f"R2_{prefix}SECRET_ACCESS_KEY")
        api_tok = os.getenv(f"{prefix}CLOUDFLARE_API_TOKEN")
        bucket = os.getenv(f"R2_{prefix}BUCKET_NAME") or ("publicvpnlist-profiles" if not prefix else None)
        if acc and ak and sk and bucket:
            out.append((boto3.client("s3", endpoint_url=f"https://{acc}.r2.cloudflarestorage.com",
                                     aws_access_key_id=ak, aws_secret_access_key=sk,
                                     config=Config(signature_version="s3v4"), region_name="auto"), bucket))
        elif acc and api_tok and bucket:
            out.append((R2RestAdapter(acc, api_tok), bucket))
    return out


def fetch_baseline(self):
    """يقرأ servers.json الحالي مباشرةً من R2 (المرجع الحقيقي)."""
    self._baseline = []
    try:
        targets = self._s3_targets()
        if targets:
            self._baseline = read_baseline_from_r2(*targets[0])
            logger.info("[BASELINE] %d servers currently in R2", len(self._baseline))
        else:
            logger.warning("[BASELINE] no R2 credentials; guard & diff disabled")
    except Exception as e:  # فشل القراءة لا يجب أن يمرّ بصمت ثم نستبدل كل شيء
        logger.error("[BASELINE] could not read R2 baseline: %s", e)
        if os.getenv("FORCE_SYNC") != "1":
            sys.exit(1)


def finalize_and_enrich(self):
    """تنزيل config لسيرفرات PVL بتوازي معتدل + إعادة محاولة + إعادة استخدام القديم بدل الإسقاط."""
    hdrs = {"Authorization": f"Bearer {self.access_key}"} if self.access_key else {}
    todo = [s for s in self.verified_servers
            if s.get("source_name") == "publicvpnlist" and not s.get("raw_uri") and not s.get("config_data")]

    def fetch(c):
        url = c.get("config_download_url")
        if not url:
            return
        r = self.http_bulk.get(url, headers=hdrs, timeout=(10, 30), retries=4)
        if r is not None and r.status_code == 200 and len(r.text) > 5:
            txt = r.text.strip()
            if c.get("protocol") == "openvpn" or "client" in txt or "remote " in txt:
                c["config_data"] = txt
            else:
                c["raw_uri"] = txt

    if todo:
        with ThreadPoolExecutor(max_workers=6) as ex:
            list(ex.map(fetch, todo))
    still = sum(1 for s in todo if not (s.get("raw_uri") or s.get("config_data")))
    reused = reuse_baseline_configs(self.verified_servers, getattr(self, "_baseline", []))
    logger.info("PVL configs: requested=%d failed=%d reused_from_baseline=%d", len(todo), still, reused)


def deploy_to_cloudflare(self, file_paths):
    out_dir = os.path.dirname(file_paths[0]) or "output"
    with open(os.path.join(out_dir, "servers.json"), encoding="utf-8") as f:
        flat = json.load(f)
    catalog, version = flat["servers"], flat["version"]

    for fn, lst in split_platforms(catalog).items():  # مصدر واحد لتقسيم المنصات
        with open(os.path.join(out_dir, fn), "w", encoding="utf-8") as f:
            json.dump({"schema_version": 2, "version": version, "total_servers": len(lst), "servers": lst},
                      f, ensure_ascii=False, separators=(",", ":"))
    with open(os.path.join(out_dir, "meta.json"), "w", encoding="utf-8") as f:
        json.dump(build_meta(catalog, version), f)

    baseline = getattr(self, "_baseline", [])
    if baseline:
        problems = partial_harvest_problems(catalog, baseline)
        if problems and os.getenv("FORCE_SYNC") != "1":
            logger.error("ABORT: حصاد جزئي مشتبه به — لن يُستبدل R2 (الحل: راجع المصدر أو FORCE_SYNC=1):\n  - %s",
                         "\n  - ".join(problems))
            sys.exit(1)
        old_fp, new_fp = {fingerprint(s) for s in baseline}, {fingerprint(s) for s in catalog}
        d = diff_catalogs(catalog, baseline)
        logger.info("[DIFF] before=%d after=%d | +%d | -%d (حُذفت من المصادر) | changed-content=%d",
                    len(baseline), len(catalog), len(d["added"]), len(d["removed"]),
                    len(new_fp - old_fp) - len(d["added"]))
        if new_fp == old_fp:
            logger.info("[DIFF] محتوى مطابق تماماً — لا رفع.")
            return

    targets = self._s3_targets()
    if targets:
        for s3, bucket in targets:
            upload_all(s3, bucket, out_dir)
    else:
        logger.error("لا توجد بيانات اعتماد R2 — لم يتم الرفع.")
        sys.exit(1)


# ─────────────────────────────────────────────────────────────────────────────
def install(engine_cls):
    """يركّب الإصلاحات على الكلاس دون تعديل جسم الملف الأصلي.
    يعمل حتى عند تشغيل الملف كـ __main__ لأننا نرقّع وحدة الكلاس نفسها (engine_cls.__module__)."""
    mod = sys.modules[engine_cls.__module__]
    orig_init = engine_cls.__init__

    def __init__(self, *a, **kw):
        orig_init(self, *a, **kw)
        self.http = HttpClient()
        self.http_bulk = HttpClient(max_parallel=6, jitter=(0.15, 0.6))
        self.source_reports = {}
        self._baseline = []
        self._extract_remote = mod.extract_remote_host_port
        self._validate_ovpn = mod.validate_ovpn_config

    engine_cls.__init__ = __init__
    engine_cls._http_get = lambda self, url, headers=None, timeout=15: self.http.get(url, headers, (10, max(timeout, 30)))
    engine_cls._harvest_proxyfreeonly = harvest_proxyfreeonly
    engine_cls._harvest_vpngate = harvest_vpngate
    engine_cls._s3_targets = lambda self: s3_targets()
    engine_cls._fetch_cloudflare_current_state = fetch_baseline
    engine_cls._finalize_and_enrich_online_servers = finalize_and_enrich
    engine_cls._deploy_to_cloudflare = deploy_to_cloudflare
    mod.extract_host_port_from_uri = extract_host_port_from_uri  # يصلح NameError في fallback الـ PVL
