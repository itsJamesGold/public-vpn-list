# ZVPN Backend API Specification

The ZVPN backend is hosted on Cloudflare Workers edge nodes at `https://z-vpn.site/api/v1/` with a high-availability fallback mirror at `https://zvpn-backend.xocqoc.workers.dev/api/v1/`.

## Endpoints Summary

### 1. Server Catalog & Metadata
- `GET /api/v1/meta`
  - Returns global server counts, country counts, and breakdown by protocol.
- `GET /api/v1/servers`
  - Query parameters:
    - `platform`: `android` | `windows` | `macos` | `linux` | `chrome` | `firefox`
    - `verified`: `true` | `false`
    - `protocol`: `vless` | `vmess` | `trojan` | `shadowsocks` | `wireguard` | `openvpn` | `socks5` | `http`
    - `country`: 2-letter ISO country code (e.g. `US`, `DE`, `JP`)
    - `limit` / `per_page`: Number of results (default `100`, max `1500`)
    - `page`: Page number (1-based)
  - Returns JSON server list with pagination metadata.

### 2. User Rewards & License Activation
- `GET /api/v1/user/profile?uid=<USER_ID>`
  - Returns user points, streak days, and active tier.
- `POST /api/v1/user/claim-streak`
  - Claims daily login bonus points (enforces 20-hour interval).
- `POST /api/v1/user/ad-reward`
  - Credits sponsored video ad reward points (enforces nonce & IP rate limits).
- `POST /api/v1/license/activate`
  - Activates VIP voucher key (`{ key: "ZVPN-XXXX-XXXX-XXXX" }`).

### 3. Payment Webhooks & IPNs
- `POST /api/v1/webhook/stripe` (Stripe HMAC-SHA256 signature verified)
- `POST /api/v1/webhook/paypal` (PayPal signature verified)
- `POST /api/v1/webhook/nowpayments` (NOWPayments HMAC-SHA512 verified)
- `POST /api/v1/webhook/sha7nawy` (Sha7nawy API verified)

### 4. Health & System Status
- `GET /health`
  - Returns R2 bucket and KV binding health status.
- `GET /api/v1/updates`
  - Returns latest version number, release notes, and download links for all supported platforms.
