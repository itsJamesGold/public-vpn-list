# ZVPN Dual-Environment Cloudflare Deployment Script
$ErrorActionPreference = "Stop"

$Root = Split-Path -Parent $MyInvocation.MyCommand.Path
$BackendDir = Join-Path (Split-Path -Parent $Root) "backend"

Push-Location $BackendDir

Write-Host "Deploying ZVPN Backend to Primary Environment (xocqoc)..."
npx wrangler deploy --env production

Write-Host "Deploying ZVPN Backend to Fallback Mirror Environment (itsbaask)..."
npx wrangler deploy --env fallback

Pop-Location

Write-Host "Dual deployment completed successfully!"
