# ZVPN Firefox Extension Packaging Script
$ErrorActionPreference = "Stop"

$Root = Split-Path -Parent $MyInvocation.MyCommand.Path
$ProjectRoot = Split-Path -Parent $Root
$FirefoxDir = Join-Path $ProjectRoot "firefox-extension"
$ZipOutput = Join-Path $ProjectRoot "zvpn-firefox-extension.zip"

Write-Host "Packaging Firefox Extension from $FirefoxDir -> $ZipOutput"

if (Test-Path $ZipOutput) {
    Remove-Item $ZipOutput -Force
}

Compress-Archive -Path (Join-Path $FirefoxDir "*") -DestinationPath $ZipOutput -Force

Write-Host "zvpn-firefox-extension.zip created successfully."
