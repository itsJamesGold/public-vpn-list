#!/usr/bin/env python3
"""
ZVPN Release Publisher
======================
Publishes a new ZVPN release to the backend KV store so the website
downloads page automatically shows the latest version and links.

Usage:
    python publish_release.py --version 1.0.5 --win <url> --deb <url> --appimage <url> --mac <url> --apk <url>

Environment Variables:
    ZVPN_ADMIN_TOKEN   The admin token stored in Cloudflare (required)
    ZVPN_BACKEND_URL   Backend URL (default: https://zvpn-backend.xocqoc.workers.dev)
"""

import argparse
import json
import os
import sys
import urllib.request
import urllib.error
from datetime import date

BACKEND_URL = os.getenv('ZVPN_BACKEND_URL', 'https://zvpn-backend.xocqoc.workers.dev')
ADMIN_TOKEN = os.getenv('ZVPN_ADMIN_TOKEN', '')


def publish(version, files, changelog=''):
    if not ADMIN_TOKEN:
        print('ERROR: Set ZVPN_ADMIN_TOKEN environment variable first.')
        sys.exit(1)

    payload = {
        'version': version,
        'releaseDate': date.today().isoformat(),
        'changelog': changelog,
        'files': files,
    }

    data = json.dumps(payload).encode('utf-8')
    req = urllib.request.Request(
        f'{BACKEND_URL}/api/v1/releases/publish',
        data=data,
        headers={
            'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) ZVPN-Publisher/1.0',
            'Content-Type': 'application/json',
            'X-Admin-Token': ADMIN_TOKEN,
        },
        method='POST',
    )

    try:
        with urllib.request.urlopen(req) as resp:
            body = json.loads(resp.read())
            print(f'Success! Release v{version} published.')
            print(json.dumps(body, indent=2))
    except urllib.error.HTTPError as e:
        body = e.read().decode('utf-8', errors='replace')
        print(f'ERROR {e.code}: {body}')
        sys.exit(1)


def main():
    p = argparse.ArgumentParser(description='Publish ZVPN release to backend')
    p.add_argument('--version',   required=True,  help='Version string e.g. 1.0.5')
    p.add_argument('--changelog', default='',     help='Release notes (optional)')
    p.add_argument('--win',       default='',     help='Windows MSI download URL')
    p.add_argument('--deb',       default='',     help='Linux .deb download URL')
    p.add_argument('--appimage',  default='',     help='Linux .AppImage download URL')
    p.add_argument('--mac',       default='',     help='macOS DMG download URL')
    p.add_argument('--apk',       default='',     help='Android APK download URL')
    p.add_argument('--chrome',    default='',     help='Chrome Extension ZIP download URL')
    args = p.parse_args()

    files = {
        'windows':        args.win,
        'linux_deb':      args.deb,
        'linux_appimage': args.appimage,
        'macos':          args.mac,
        'android':        args.apk,
        'chrome_ext':     args.chrome,
    }

    print(f'Publishing ZVPN v{args.version} ...')
    publish(args.version, files, args.changelog)


if __name__ == '__main__':
    main()
