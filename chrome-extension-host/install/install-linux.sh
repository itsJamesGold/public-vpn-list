#!/usr/bin/env bash
# Install the ZVPN Native Host manifest on Linux for Chrome, Chromium, Brave, Vivaldi & Edge.
# Usage: install-linux.sh <chrome-extension-id>
set -euo pipefail

EXT_ID="${1:-}"
if [[ -z "$EXT_ID" ]]; then
  EXT_ID="hkocdflghfepkjhhjcbclgnjbgigdfed"
fi

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
HOST_ROOT="$(cd "$SCRIPT_DIR/.." && pwd)"
INSTALL_DIR="$HOME/.local/share/zvpn/NativeHost"
mkdir -p "$INSTALL_DIR"

HOST_BIN="$HOST_ROOT/zvpn-host"
if [[ -f "$HOST_BIN" ]]; then
  cp "$HOST_BIN" "$INSTALL_DIR/zvpn-host"
  chmod +x "$INSTALL_DIR/zvpn-host"
else
  echo "zvpn-host binary not found at $HOST_BIN" >&2
  exit 1
fi

NM_NAME="com.zvpn.host"
MANIFEST_PATH="$INSTALL_DIR/$NM_NAME.json"

cat > "$MANIFEST_PATH" <<JSON
{
  "name": "$NM_NAME",
  "description": "ZVPN Browser Extension Native Host",
  "path": "$INSTALL_DIR/zvpn-host",
  "type": "stdio",
  "allowed_origins": [
    "chrome-extension://$EXT_ID/",
    "chrome-extension://hkocdflghfepkjhhjcbclgnjbgigdfed/"
  ]
}
JSON

TARGETS=(
  "$HOME/.config/google-chrome/NativeMessagingHosts"
  "$HOME/.config/chromium/NativeMessagingHosts"
  "$HOME/.config/BraveSoftware/Brave-Browser/NativeMessagingHosts"
  "$HOME/.config/microsoft-edge/NativeMessagingHosts"
  "$HOME/.config/vivaldi/NativeMessagingHosts"
)

written=0
for dir in "${TARGETS[@]}"; do
  mkdir -p "$dir"
  cp "$MANIFEST_PATH" "$dir/$NM_NAME.json"
  written=$((written + 1))
done

echo "ZVPN Native Host installed successfully for $written Linux browser(s)."
