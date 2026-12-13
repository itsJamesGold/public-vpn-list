param(
  [Parameter(Mandatory=$false)]
  [string]$ExtensionId = "*"
)

$ErrorActionPreference = "Stop"
$InstallDir = Join-Path $env:LOCALAPPDATA "ZVPN\NativeHost"
New-Item -ItemType Directory -Force -Path $InstallDir | Out-Null

$ScriptDir = Split-Path -Parent $MyInvocation.MyCommand.Path
$HostRoot = Split-Path -Parent $ScriptDir

$BinPath = Join-Path $HostRoot "zvpn-host.exe"
if (-not (Test-Path $BinPath)) {
  Write-Host "Building zvpn-host.exe..."
  Push-Location $HostRoot
  go build -o (Join-Path $InstallDir "zvpn-host.exe") .
  Pop-Location
} else {
  Copy-Item $BinPath (Join-Path $InstallDir "zvpn-host.exe") -Force
}

$ManifestPath = Join-Path $InstallDir "com.zvpn.host.json"
$Origins = if ($ExtensionId -eq "*") { @("chrome-extension://*/") } else { @("chrome-extension://$ExtensionId/") }

$Manifest = @{
  name = "com.zvpn.host"
  description = "ZVPN Browser Extension Native Proxy Engine"
  path = (Join-Path $InstallDir "zvpn-host.exe")
  type = "stdio"
  allowed_origins = $Origins
} | ConvertTo-Json -Depth 4

Set-Content -Path $ManifestPath -Value $Manifest -Encoding UTF8

$RegPaths = @(
  "HKCU:\Software\Google\Chrome\NativeMessagingHosts\com.zvpn.host",
  "HKCU:\Software\Microsoft\Edge\NativeMessagingHosts\com.zvpn.host",
  "HKCU:\Software\BraveSoftware\Brave-Browser\NativeMessagingHosts\com.zvpn.host"
)

foreach ($rp in $RegPaths) {
  New-Item -Path $rp -Force | Out-Null
  Set-ItemProperty -Path $rp -Name "(Default)" -Value $ManifestPath
}

$FxManifestPath = Join-Path $InstallDir "com.zvpn.host.firefox.json"
$FxManifest = @{
  name = "com.zvpn.host"
  description = "ZVPN Browser Extension Native Proxy Engine for Firefox"
  path = (Join-Path $InstallDir "zvpn-host.exe")
  type = "stdio"
  allowed_extensions = @("zvpn@z-vpn.site")
} | ConvertTo-Json -Depth 4
Set-Content -Path $FxManifestPath -Value $FxManifest -Encoding UTF8

$FxRegPath = "HKCU:\Software\Mozilla\NativeMessagingHosts\com.zvpn.host"
New-Item -Path $FxRegPath -Force | Out-Null
Set-ItemProperty -Path $FxRegPath -Name "(Default)" -Value $FxManifestPath

Write-Host "ZVPN Native Host installed successfully at $InstallDir"
