<!--
  PROJECT 4O4 — public download repo README.
  Upload this file as README.md in thebagman8/project-4O4-Download,
  together with logo.png (the PROJECT 4O4 logo, transparent) and
  demo-video.mp4 (the launch demo) in the repo root, so the logo
  and the video link below resolve. The installers themselves live
  in Releases; this page only points at the latest one.
-->

<p align="center">
  <img src="logo.png" alt="PROJECT 4O4 logo" width="140" />
</p>

<h1 align="center">PROJECT 4O4</h1>

<p align="center">
  <strong>The World of Builders</strong><br />
  The collaborative workspace for startups and distributed teams —
  code together, talk, manage permissions, one place.
</p>

<p align="center">
  <a href="https://github.com/thebagman8/project-4O4-Download/releases/latest">
    <img alt="Download PROJECT 4O4"
      src="https://img.shields.io/badge/DOWNLOAD-PROJECT%204O4-007acc?style=for-the-badge" />
  </a>
</p>

<p align="center">
  <a href="https://github.com/thebagman8/project-4O4-Download/releases/latest"><strong>Download the latest release for Windows, macOS or Linux</strong></a>
</p>

<p align="center">
  Free for solo builders. Pro and Studio start with a
  <strong>7-day trial, no card</strong>.
</p>

<p align="center">
  <a href="launch-film.mp4">Watch the demo video</a>
</p>

## Download for your system

Every file below is in the
[latest release](https://github.com/thebagman8/project-4O4-Download/releases/latest) —
open it and pick the file for your system:

| System | File to download | Notes |
| --- | --- | --- |
| Windows 10 / 11 | `PROJECT.4O4_<version>_x64-setup.exe` | Recommended. Per-user install, no administrator password. |
| Windows (managed PCs) | `PROJECT.4O4_<version>_x64_en-US.msi` | Per-machine install, for IT-managed computers. |
| macOS (Apple Silicon + Intel) | `PROJECT.4O4_<version>_universal.dmg` | One universal build for both chip families. Open the DMG and drag PROJECT 4O4 into Applications. |
| Linux | `PROJECT.4O4_<version>_amd64.AppImage` | Make it executable (`chmod +x`), then run it. |
| Linux (Debian / Ubuntu) | `PROJECT.4O4_<version>_amd64.deb` | Install with your package manager. |

Each release also carries `SHA256SUMS.txt` (checksums, so you can
verify your download byte for byte) and `update.json` (the
auto-update manifest the app reads — you do not need to download
it yourself).

## First launch: honest warnings

The installers are **not code-signed yet**, so your system may
warn you the first time. That is expected for now:

- **Windows SmartScreen** may show "Windows protected your PC".
  Choose **More info**, then **Run anyway**.
- **macOS Gatekeeper** may refuse the first open. Right-click
  (or Control-click) the app and choose **Open**, then **Open**
  again — or allow it under System Settings, Privacy & Security,
  **Open Anyway**.

If you want to be sure the file is the real one, compare its
SHA-256 hash with the matching line in `SHA256SUMS.txt` from the
same release before running it.

## What you get

- An IDE-grade Workspace with AI agents, inline completion and a
  multi-file agent that asks before it changes anything.
- Groups with subgroups, projects, tasks and end-to-end encrypted
  direct messages — the team and the code in one place.
- Three modes for three kinds of builders: **Build** (describe an
  app in plain words), **Learn** (step by step) and **Code**
  (the full editor).
- Shared AI that works without a personal API key, with fair
  daily quotas; your own keys or Ollama stay unlimited.
- Automatic updates: the app checks for a new version, verifies
  it against the release checksums, and installs it when you say
  so. Your projects and settings stay.

Free keeps the full Workspace forever. Pro is $8/month per
person; Studio is $49/month for 10 people included. Both start
with the 7-day trial above — no card, nothing charged when it
ends.

## About this repository

This repository is the public download page for PROJECT 4O4.
The product itself is proprietary, closed-source software by
Elad Greenberg; only the installers are published here.
