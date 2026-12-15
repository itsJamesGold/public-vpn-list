# ZVPN Desktop Build & Packaging Guide

This document explains how to build and package ZVPN for Desktop (Windows `.msi`, macOS `.dmg`, Linux `.deb` / `.rpm` / `.AppImage`).

## Requirements
- JDK 17 or JDK 21 (Temurin / Liberica)
- Gradle 8.x
- `jpackage` (bundled with JDK 17+)
- WiX Toolset 3.11+ (for Windows `.msi` packaging)

## 1. Fetching Bundled Core Binaries
Before packaging desktop installers, ensure xray-core, sing-box, and hev-socks5-tunnel binaries are fetched into `desktop/src/main/resources/bin/`:

```bash
bash tools/fetch-cores.sh
```

## 2. Building Desktop Installers
Run the Gradle package tasks:

### Windows (.msi)
```bash
./gradlew :desktop:packageMsi
```

### macOS (.dmg)
```bash
./gradlew :desktop:packageDmg
```

### Linux (.deb / .rpm / .AppImage)
```bash
./gradlew :desktop:packageDeb :desktop:packageRpm :desktop:packageAppImage
```

## 3. Automated CI/CD
The GitHub Actions workflow at `.github/workflows/desktop-release.yml` automatically compiles, tests, and publishes release assets upon creating a tag like `desktop-v1.0.4`.
