import base64, json, sys, types
sys.path.insert(0, "/home/claude/zvpn"); sys.path.insert(0, ".")
sys.modules["cloudscraper"] = None  # بدون شبكة
import sync_patches as P
import sync_backend as sb

class R:
    def __init__(s, code=200, body=None, text="", headers=None):
        s.status_code, s._b, s.text, s.headers = code, body, text or json.dumps(body or ""), headers or {}
    def json(s): return s._b

class FakeHttp:
    def __init__(s, routes): s.routes, s.calls = routes, []
    def get(s, url, **kw):
        s.calls.append(url); return s.routes(url)

# 1) NameError الأصلي
assert P.extract_host_port_from_uri("vless://abcd1234@1.2.3.4:443?x=1#t") == ("1.2.3.4", 443)
assert P.extract_host_port_from_uri("trojan://pw@[2001:db8::1]:8443#x") == ("2001:db8::1", 8443)
vm = "vmess://" + base64.b64encode(json.dumps({"add": "h.example", "port": "8080", "id": "x"}).encode()).decode()
assert P.extract_host_port_from_uri(vm) == ("h.example", 8080)
ss = "ss://" + base64.urlsafe_b64encode(b"aes-256-gcm:pw@9.9.9.9:8388").decode() + "#n"
assert P.extract_host_port_from_uri(ss) == ("9.9.9.9", 8388)
print("1 ok: extract_host_port_from_uri")

# 2) SSTP مع رموز خاصة لا يسقط في validate_uri_completeness
uri = P.build_sstp_uri("a@b", "p#ss:word", "1.2.3.4", "DE")
assert sb.validate_uri_completeness(uri, "sstp") == (True, "ok"), sb.validate_uri_completeness(uri, "sstp")
bad = "sstp://a@b:p#ss:word@1.2.3.4:443#XX"
assert sb.validate_uri_completeness(bad, "sstp")[0] is False   # السلوك الأصلي (إسقاط)
print("2 ok: SSTP quoting")

# 3) paginate لا يتوقف عند len < limit ويكتشف تجاهل page
pages = {1: [{"i": 1}, {"i": 2}], 2: [{"i": 3}], 3: []}   # الخادم قصّ limit إلى 2
h = FakeHttp(lambda u: R(body={"items": pages[int(u.split("page=")[1])], "totalItems": 3}))
items, rep = P.paginate(h, lambda p: f"x?page={p}", lambda r: (r.json()["items"], r.json()["totalItems"], False))
assert len(items) == 3 and rep["complete"], rep
same = FakeHttp(lambda u: R(body=[{"a": 1}]))
items, rep = P.paginate(same, lambda p: f"x?page={p}", lambda r: (r.json(), None, False))
assert rep["repeat"] and not rep["complete"] and len(items) == 1
fail = FakeHttp(lambda u: R(500) if "page=2" in u else R(body=[{"a": 1}]))
items, rep = P.paginate(fail, lambda p: f"x?page={p}", lambda r: (r.json(), None, False))
assert rep["failed_page"] == 2 and not rep["complete"]
print("3 ok: paginate (truncated-limit, ignored-page, mid-failure)")

# 4) حارس الحصاد الجزئي + الفرق
base = [{"source_name": "publicvpnlist", "protocol": "vless", "host": f"h{i}", "port": 443} for i in range(100)]
newbad = base[:10]
assert P.partial_harvest_problems(newbad, base)
assert not P.partial_harvest_problems(base[:80], base)
d = P.diff_catalogs(base[:90] + [{"protocol": "vless", "host": "new", "port": 1}], base)
assert len(d["removed"]) == 10 and len(d["added"]) == 1
print("4 ok: guard + diff")

# 5) إعادة استخدام config القديم بدل الإسقاط
old = [{"protocol": "vless", "host": "a", "port": 1, "raw_uri": "vless://u@a:1"}]
new = [{"protocol": "vless", "server": "a", "port": 1}]
assert P.reuse_baseline_configs(new, old) == 1 and new[0]["raw_uri"]
print("5 ok: reuse_baseline_configs")

# 6) البلد
assert P.resolve_country_strict("", "Niger", sb.ALL_ISO_TO_NAME, sb.EXACT_COUNTRY_NAME_TO_CODE)[0] == "NE"
assert P.resolve_country_strict("", "Narnia", sb.ALL_ISO_TO_NAME, sb.EXACT_COUNTRY_NAME_TO_CODE) == (None, None)
print("6 ok: country strict (unknown != US)")

# 7) المنصات — مطابقة حرفية لمتطلباتك
cat = [{"protocol": p, "config_data": "x"} for p in
       ["socks5", "http", "https", "socks4", "vless", "openvpn", "sstp", "ss", "wg", "tor", "dnstunnel"]]
pl = P.split_platforms(cat)
prot = lambda k: sorted(canon for canon in (P.canon_proto(s["protocol"]) for s in pl[k]))
assert prot("servers_browser.json") == ["http", "https", "socks4", "socks5"]
assert "http" in prot("servers_android.json") and "openvpn" in prot("servers_android.json")
assert "openvpn" not in prot("servers_desktop.json") and "https" not in prot("servers_desktop.json")
assert all("config_data" not in s for s in pl["servers_desktop.json"] + pl["servers_browser.json"])
assert any("config_data" in s for s in pl["servers_android.json"])
print("7 ok: platform split (android includes http)")

# 8) HttpClient: UA المدوَّر لا يُستبدل + Retry + None عند الفشل
seen = []
class Sess:
    def get(s, url, headers=None, timeout=None): seen.append(headers["User-Agent"]); return R(200, text="ok")
c = P.HttpClient(session=Sess(), sleep=lambda *_: None)
assert c.get("u", headers={"User-Agent": "python-requests/2"}).text == "ok"
assert seen[0] in P.UA_POOL
print("8 ok: UA rotation not overridden")

# 9) VPNGate csv
row = ",".join(["h", "1.1.1.1", "9", "20", "5000000", "Japan", "JP", "1", "1", "1", "1", "l", "o", "m",
                base64.b64encode(b"client\nremote 1.1.1.1 1194\n").decode()])
rows = P.parse_vpngate_csv("*vpn_servers\n#HostName,IP\n" + row)
assert rows and rows[0]["cc"] == "JP" and rows[0]["ip"] == "1.1.1.1"
print("9 ok: vpngate csv")
print("ALL PYTHON TESTS PASSED")

# ── 10) دورة النشر كاملة بـ S3 وهمي ─────────────────────────────────────────
import os, tempfile, shutil
class FakeS3:
    def __init__(s, servers): s.uploaded, s._srv = [], servers
    def get_object(s, Bucket, Key): 
        import io; return {"Body": io.BytesIO(json.dumps({"servers": s._srv}).encode())}
    def upload_file(s, path, bucket, key, ExtraArgs=None): s.uploaded.append(key)

def mk_engine(baseline, s3):
    e = types.SimpleNamespace(_baseline=baseline, _s3_targets=lambda: [(s3, "b")])
    return e

def write_out(catalog):
    d = tempfile.mkdtemp()
    json.dump({"servers": catalog, "version": "2026-12-20T00:00:00Z"}, open(d + "/servers.json", "w"))
    return d, [d + "/servers.json"]

mkcat = lambda n, src="publicvpnlist": [{"source_name": src, "protocol": "vless", "host": f"h{i}", "port": 443,
                                         "raw_uri": f"vless://u{i}@h{i}:443", "country_code": "DE"} for i in range(n)]
# (a) حصاد جزئي → يُجهض (SystemExit) ولا يُرفع شيء
base = mkcat(100); s3 = FakeS3(base); out, fp = write_out(mkcat(10))
try: P.deploy_to_cloudflare(mk_engine(base, s3), fp); raise AssertionError("should abort")
except SystemExit as e: assert e.code == 1 and not s3.uploaded
# (b) تغيّر طبيعي (حذف 5 وإضافة 3) → يُرفع وبالترتيب الصحيح (servers.json أخيراً)
s3 = FakeS3(base); out, fp = write_out(base[5:] + mkcat(3, "publicvpnlist")[:0] + [{"source_name": "publicvpnlist", "protocol": "vless", "host": f"n{i}", "port": 1, "raw_uri": f"vless://z{i}@n{i}:1", "country_code": "US"} for i in range(3)])
P.deploy_to_cloudflare(mk_engine(base, s3), fp)
assert s3.uploaded[-1] == "servers.json" and "meta.json" in s3.uploaded and s3.uploaded[0] == "servers_browser.json", s3.uploaded
meta = json.load(open(out + "/meta.json")); assert meta["total_servers"] == 98
# (c) محتوى مطابق → لا رفع
s3 = FakeS3(base); out, fp = write_out(base); P.deploy_to_cloudflare(mk_engine(base, s3), fp); assert s3.uploaded == []
# (d) نفس host:port لكن UUID تغيّر → يُعدّ تغييراً ويُرفع (الأصل كان سيتجاهله)
rot = [dict(s) for s in base]; rot[0]["raw_uri"] = "vless://ROTATED@h0:443"
s3 = FakeS3(base); out, fp = write_out(rot); P.deploy_to_cloudflare(mk_engine(base, s3), fp); assert s3.uploaded
print("10 ok: deploy guard / ordering / identical-skip / credential-rotation")
print("ALL PYTHON TESTS PASSED (incl. deploy)")
