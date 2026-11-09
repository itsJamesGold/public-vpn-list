"""
ZVPN Chrome Extension Packager
Creates a ready-to-upload ZIP for Chrome Web Store
Usage: python scripts/pack_extension.py
"""
import zipfile, os, sys, shutil
from pathlib import Path
from datetime import datetime

ROOT = Path(r"c:\VPN")
EXT_DIR = ROOT / "chrome-extension"
OUT_DIR = ROOT / "output"
OUT_DIR.mkdir(exist_ok=True)

VERSION = "1.0.4"
ts = datetime.now().strftime("%Y%m%d_%H%M")
ZIP_NAME = f"zvpn-chrome-extension-v{VERSION}-{ts}.zip"
ZIP_PATH = OUT_DIR / ZIP_NAME

# Files/dirs to exclude
EXCLUDE = {'.DS_Store', 'Thumbs.db', '__pycache__', '.git'}

def should_include(path: Path) -> bool:
    for part in path.parts:
        if part in EXCLUDE or part.startswith('.'):
            return False
    return True

print(f"[+] Packing ZVPN Chrome Extension v{VERSION}...")
count = 0

with zipfile.ZipFile(ZIP_PATH, 'w', zipfile.ZIP_DEFLATED) as zf:
    for file in EXT_DIR.rglob('*'):
        if file.is_file() and should_include(file.relative_to(EXT_DIR)):
            arcname = file.relative_to(EXT_DIR)
            zf.write(file, arcname)
            print(f"  + {arcname}")
            count += 1

size_kb = ZIP_PATH.stat().st_size // 1024
print(f"\n[OK] Done! {count} files -> {ZIP_NAME} ({size_kb} KB)")
print(f"[PATH] {ZIP_PATH}")
print(f"\n[UPLOAD] Chrome Web Store: https://chrome.google.com/webstore/devconsole")
