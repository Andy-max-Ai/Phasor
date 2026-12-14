# Phasor v0.2.1 — macOS 本地 CLI 识别修复与引擎安装更新提速

> **[中文发布说明](#中文发布说明)** | **[English Release Notes](#english-release-notes)**

---

## 中文发布说明

### 🐛 问题修复（Bug Fixes）
- **修复 macOS 桌面应用（`.app`）无法识别本地已安装 CLI（如 Codex / Claude / Gemini 等）的问题**：
  - macOS 从访达 / 程序坞直接启动 GUI 应用时默认不会加载 `~/.zshrc` / `~/.zprofile`，导致 `PATH` 缺失。
  - 新增登录 Shell `PATH` 自动加载与缓存，并补全 macOS / Linux / Windows 常见版本管理器与包管理器目录扫描（`~/.nvm/versions/node/*/bin`、`~/Library/pnpm`、`fnm`、`mise`、`asdf`、`volta`、`scoop`、`cargo`、`NPM_CONFIG_PREFIX`、`PNPM_HOME`、`Yarn` 等）。
  - 为 `which` / `where` 查找及 `--version` 探测统一注入补全后的 `PATH`，修复 `#!/usr/bin/env node` 在 GUI 环境下找不到 `node` 的问题。
- **修复 `dsh` 版本检查**：将 `dsh` 版本检查目标对齐为当前托管版本，避免版本比对不一致。

### ⚡ 性能优化（Performance）
- **引擎 CLI 下载与更新提速**：
  - 为 `npm install -g <pkg>@latest` 自动启用 `--no-audit --no-fund --prefer-offline` 以及更紧凑的重试超时策略，并关闭非必要的 `npm` 后台更新提示与进度条开销。
  - 勾选「使用国内镜像源 (npmmirror)」时，自动将 `registry.npmmirror.com` / `cdn.npmmirror.com` 写入 `NO_PROXY`，避免开启海外代理时国内镜像流量绕道变慢。

---

### 📦 多平台安装包下载
| 平台 | 架构 | 文件 | 说明 |
| :--- | :--- | :--- | :--- |
| **macOS** | `Apple Silicon (arm64)` | `Phasor-0.2.1-mac-arm64.dmg` / `.zip` | 适用于 M1 / M2 / M3 / M4 芯片 Mac |
| **macOS** | `Intel (x64)` | `Phasor-0.2.1-mac-x64.dmg` / `.zip` | 适用于 Intel 芯片 Mac |
| **Windows** | `x64` | `Phasor-0.2.1-win-x64-setup.exe` | 标准 NSIS 安装程序（内置独立后台 Daemon 与原生辅助工具） |
| **Linux** | `x64` | `Phasor-0.2.1-linux-x64.AppImage` / `.deb` | 通用 AppImage 或 Debian / Ubuntu 安装包 |

> **安装提示**：
> - **macOS**：当前版本暂未进行 Apple 公证，首次打开如提示「无法验证开发者 / 已损坏」，请在终端执行 `xattr -cr /Applications/Phasor.app` 后正常打开。
> - **Linux AppImage**：执行 `chmod +x Phasor-*.AppImage` 后双击或命令行运行。

### 💬 社区交流群
欢迎加入 **phasor交流群（QQ 群号：`1077815165`）** 反馈建议、交流多 Agent 编排实践！

---

## English Release Notes

### 🐛 Bug Fixes
- **Fixed macOS GUI `.app` failing to detect locally installed CLIs (e.g. Codex, Claude, Gemini)**:
  - Automatically loads and caches the user's POSIX login shell `PATH` when launched from Finder / Dock.
  - Expanded cross-platform CLI bin discovery to scan `nvm` (`~/.nvm/versions/node/*/bin` sorted by SemVer), `~/Library/pnpm`, `fnm`, `mise`, `asdf`, `volta`, `scoop`, `cargo`, `NPM_CONFIG_PREFIX`, `PNPM_HOME`, and Yarn global directories.
  - Passed the augmented environment into `which`/`where` lookup and `--version` probing so `#!/usr/bin/env node` shims resolve reliably.
- **Aligned `dsh` version check** with the current managed runner version.

### ⚡ Performance
- **Faster CLI installation & updates**:
  - Added `--no-audit --no-fund --prefer-offline` and tighter fetch-retry timeouts to `npm install -g`, disabling redundant npm update-notifier and progress overhead.
  - Automatically adds `npmmirror.com` hosts to `NO_PROXY` when the China mirror option is enabled so mirror downloads go direct even when an overseas proxy is active.

### 📦 Multi-Platform Downloads
| Platform | Architecture | Package | Notes |
| :--- | :--- | :--- | :--- |
| **macOS** | `Apple Silicon (arm64)` | `Phasor-0.2.1-mac-arm64.dmg` / `.zip` | For M1 / M2 / M3 / M4 Macs |
| **macOS** | `Intel (x64)` | `Phasor-0.2.1-mac-x64.dmg` / `.zip` | For Intel Macs |
| **Windows** | `x64` | `Phasor-0.2.1-win-x64-setup.exe` | NSIS Installer (bundled standalone daemon & native helpers) |
| **Linux** | `x64` | `Phasor-0.2.1-linux-x64.AppImage` / `.deb` | Universal AppImage or Debian/Ubuntu package |
