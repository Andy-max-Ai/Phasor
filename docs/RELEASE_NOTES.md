# Phasor v0.2.0 — 多 Agent 编排 2.0、全能文档预览与活态视觉全面升级

> **[中文发布说明](#中文发布说明)** | **[English Release Notes](#english-release-notes)**
>
> 本版本汇总了自 `v0.1.0`（2026-12-11）以来的 **41 项核心提交**，重点升级了多 Agent 拓扑编排（菱形 DAG 与迭代闭环）、聊天流全能办公/富媒体预览、消息撤回无损还原、8 款活态巡航主会话图标、归档恢复闭环，以及多项稳定性与安全加固。

---

## 中文发布说明

### ✨ 新功能（What's New）

#### 1. 多 Agent 编排 2.0：支持 4 种拓扑模式、显式优先与调度可解释
- **阶段汇聚 / 菱形 DAG（`dag`）**：支持通过 `id` + `dependsOn` 编排先并后串、先串后并、菱形汇聚（`A → [B || C] → D`）等分阶段工作流，上游全完成后自动聚合上下文交付下游。
- **迭代闭环 / 对抗审查（`loop`）**：支持 `实现 ↔ 审查/单测` 自动闭环（`maxRounds` 默认 `3`，上限 `5`）；审查节点自动输出结构化裁决（`VERDICT: PASS / REVISE`），未通过时自动携带问题清单与工作区 Git diff 回流至下一轮修复，通过或达上限后自动唤醒主会话汇总裁决。
- **显式指令优先 + 调度可解释**：显式指定并行 / 串行 / 菱形汇聚 / 迭代闭环时严格优先，并在委派卡片顶部展示调度来源（`显式指令` / `自主调度`）与调度理由（`rationale`）。

#### 2. 全能办公文档与富媒体内联预览套件
- **原生办公文档内联预览**：聊天流与文件面板原生支持 **Excel（`.xlsx` / `.xls`，含排序、复制、分页）**、**Word（`.docx`）**、**PPT（`.pptx`）**、**PDF** 与 **CSV** 内联卡片预览及可点击文件链接。
- **工程与创意文件预览**：新增 **JSON / YAML / TOML / OpenAPI** 结构化视图、**React JSX / TSX** 沙盒实时运行、**SQLite** 表数据浏览、**3D 模型（Three.js）**、字体与压缩包内容预览。
- **内联预览体验升级**：采用浮动瓷白微胶囊工具栏、底部拖拽调高与细滚动条，并升级 `phasor-workbench` v4 技能引导、修复热更新缓存与隔离账号槽位同步。

#### 3. 聊天消息撤回至输入框（无损还原文本与附件）
- 支持一键撤回历史消息并无损恢复至输入框（`ComposerBox`），完整保留原始文本与已附加的图片 / 文件，方便快速修改重发。

#### 4. 8 款主会话派发图标（活态巡航四态动效）+ 气泡与楼层导航自定义
- **8 款主会话派发图标**：保留并升级 `幻彩相位结`、`光学液态结`、`全息星盘徽章`，新增 `双星相位结`、`棱镜折光晶`、`量子陀螺仪`、`极光莲瓣核`、`神经星图阵`；全部 8 款在「执行中 / 已完成 / 执行失败 / 中断限流」四态均配备 **活态巡航** 动态光效（设置关闭激光动效时一键静止）。
- **个性化聊天外观**：新增 4 款用户消息气泡样式，以及 4 款侧边对话楼层快速跳转导航样式。

#### 5. 删除确认弹窗（归档保留 vs 彻底删除）与归档恢复闭环
- 在侧边栏、任务看板与空间画布删除任务/会话时统一弹出确认框，默认推荐「归档保留（可随时恢复）」，亦支持「彻底删除」。
- 侧边栏「任务」与「会话」双页新增独立「已归档」视图，支持单条或一键全部恢复；打开已归档项目时聊天页顶部同步展示快捷恢复横幅。

#### 6. 空间画布 P2/P3 全面升级 & 全局右键菜单
- 新增画布 **光学流水线连线**、按住 `Space` 拖拽平移、Quick-Jump 快捷跳转、小地图与空白双击聚焦、分画板独立视口记忆、画布小组件与内置浏览器右键菜单。
- 全面补齐侧边栏、看板、文件树、Git 面板、画布的全局右键菜单，新增 Git 文件提交历史与扩展分支操作。

#### 7. 默认全自动执行模式
- 默认执行模式切换为 `full-auto`（YOLO / Turbo），降低高频开发过程中的重复打断。

---

### 🎨 界面与视觉打磨（UI & UX Improvements）
- **对称菱形 DAG 与精密光学光纤**：移除并行阶段多余外框和运行中厚重外圈，实现卡片等宽等高、对称菱形结构与单行防换行徽标；将主会话主干线、串行接力与闭环回流升级为精密 SVG 光学光纤与曲线回流光轨。
- **子主题卡片焕新**：重绘子主题派生与汇报卡片为激光微胶囊 + 光学时间线，补充汇报渐隐遮罩与主控快捷跳转横幅。
- **设置中心顶栏对齐与浅瓷白统一**：右侧设置内容区补齐与左侧导航等高对齐的毛玻璃固定顶栏（彻底消除滚动裁切割裂感），诊断日志框统一为浅瓷白容器。
- **细节精修**：侧边栏上下文用量改为微条展示、Markdown 引用块调整为中性瓷白灰、移除顶部重复消息操作条。

---

### 🐛 问题修复与安全加固（Bug Fixes & Security Hardening）
- **彻底修复后台探活导致 Antigravity 桌面端自动切号冲突**：禁止 5 分钟后台定时器穿透缓存拉起 `agy` CLI，将显式查询改为串行执行 + 10 分钟 TTL 与单飞锁，消除共享系统 Keyring 争抢。
- **多 Agent 编排与轨迹解析全面修复**：
  - 修复 Codex OpenAI Responses 桥接对 `namespace` 分组 MCP 工具的转发与调用轨迹显示；
  - 修复 CodeBuddy（`DeferExecuteTool`）、OpenCode、OMP（含 Heredoc 载荷）、DSH、Pi 的委派轨迹解析与 `dag`/`loop`/`dependsOn` schema 暴露；
  - 强化单次派发约束，避免串行委派被拆分成多次散乱调用；
  - 统一全引擎子主题派生、工作区隔离边界与父主控汇总唤醒（含子主题内嵌委派场景）。
- **修复 Claude 流式工具参数与预览死循环**：修复流式 `tool_use` JSON 片段累加，解决 `iframe` 自动增高死循环并打磨全屏与文件预览稳定性。
- **修复空间画布崩溃与聚焦异常**：修复 `CanvasView` React `#185` 无限重渲染与 Markdown 内 GFM HTML 渲染；点击/聚焦画布偏心卡片输入框时自动平滑居中。
- **修复新建任务弹窗与联网搜索**：后台刷新不再重置新建任务弹窗中已选中的 Agent；`phasor_web_search` 支持扩展 HTML 实体解码并对中文查询优先使用 `cn.bing.com`。
- **底层安全与可靠性加固（Batch 1–3）**：
  - 加固 XSS / SSRF / SSH / 沙盒路径边界、MCP 运行请求头校验与子进程崩溃韧性；
  - 加固配置局部合并、OS Keychain 密钥加密、Git 状态解析、ACP 连接池与编排生命周期；
  - 优化适配器精度、守护进程服务安全以及前端状态/音频生命周期管理。

---

### 📦 多平台安装包下载
| 平台 | 架构 | 文件 | 说明 |
| :--- | :--- | :--- | :--- |
| **Windows** | `x64` | `Phasor-0.2.0-win-x64-setup.exe` | 标准 NSIS 安装程序（内置独立后台 Daemon 与原生辅助工具） |
| **macOS** | `Apple Silicon (arm64)` | `Phasor-0.2.0-mac-arm64.dmg` / `.zip` | 适用于 M1 / M2 / M3 / M4 芯片 Mac |
| **macOS** | `Intel (x64)` | `Phasor-0.2.0-mac-x64.dmg` / `.zip` | 适用于 Intel 芯片 Mac |
| **Linux** | `x64` | `Phasor-0.2.0-linux-x64.AppImage` / `.deb` | 通用 AppImage 或 Debian / Ubuntu 安装包 |

> **安装提示**：
> - **macOS**：当前版本暂未进行 Apple 公证，首次打开如提示「无法验证开发者 / 已损坏」，请在终端执行 `xattr -cr /Applications/Phasor.app` 后正常打开。
> - **Linux AppImage**：执行 `chmod +x Phasor-*.AppImage` 后双击或命令行运行。

### 💬 社区交流群
欢迎加入 **phasor交流群（QQ 群号：`1077815165`）** 反馈建议、交流多 Agent 编排实践！

---

## English Release Notes

**Phasor v0.2.0** brings **41 feature, UX, reliability, and security commits** since `v0.1.0`:

### ✨ New Features
- **Multi-Agent Orchestration 2.0 (`dag` & `loop`)**:
  - Added **Staged Fan-Out/Fan-In & Diamond DAG (`dag`)** orchestration via `id` + `dependsOn`, converging upstream outputs cleanly into downstream stages.
  - Added **Bounded Critic Loop (`loop`)** orchestration (`maxRounds` default `3`, capped `5`) with structured `VERDICT: PASS / REVISE` evaluation, automatic feedback & git-diff loop-back, and coordinator synthesis wake-up.
  - Added **explicit directive priority** and **dispatch rationale** (`explicit` vs `auto`) displayed directly on delegation cards.
- **Universal Document & Rich Media Inline Previews**:
  - Native inline chat cards and file previews for **Excel (`.xlsx`/`.xls` with sort/copy/pagination)**, **Word (`.docx`)**, **PowerPoint (`.pptx`)**, **PDF**, and **CSV**.
  - Added rich previews for **JSON / YAML / TOML / OpenAPI**, sandboxed **JSX / TSX**, **SQLite**, **3D models (Three.js)**, fonts, and archives, with floating porcelain micro-capsule controls and drag-resize handles.
- **Undo-to-Prompt with Lossless Attachment Restore**: Undo any prompt turn directly back into `ComposerBox` with original text and image/file attachments preserved.
- **8 Delegation Hub Icons (Living Cruise 4-State Motion) & Chat Customization**:
  - Expanded main-session delegation hub icons to **8 presets** (`mobius-ribbon`, `optical-ribbon`, `holo-crest`, `ribbon-halo`, `prism-crystal`, `quantum-gyro`, `aurora-lotus`, `neural-constellation`) with dynamic **Living Cruise** animations across all 4 states (`running`, `completed`, `failed`, `warning`).
  - Added configurable user chat bubble styles (4 presets) and side turn quick-jump navigator styles.
- **Delete / Archive Choice Modal & Archived Restore Views**: Replaced direct deletion with a unified Archive (recommended, restorable) vs Permanent Delete confirmation dialog, plus dedicated Archived views with one-click Restore in both Tasks and Sessions tabs and an archived banner in Chat.
- **Spatial Canvas P2/P3 & Global Context Menus**: Added optical pipeline edges, Space-pan, Quick-Jump, double-click/minimap focus, per-board viewports, canvas widgets, Git file history, and full context menus across all views.
- **Default `full-auto` Execution Mode**: Streamlined out-of-the-box autonomous execution.

### 🎨 UI & UX Polish
- Redesigned staged DAG cards into symmetrical equal-width/equal-height diamond layouts with single-line non-wrapping badges and crisp SVG precision optical fiber connectors.
- Upgraded sub-topic spawn/report cards with laser capsules, optical timeline, and coordinator quick-jump banner.
- Added an aligned sticky frosted header bar to `SettingsModal` and unified diagnostic logs into light porcelain styling.

### 🐛 Bug Fixes & Security Hardening
- **Fixed Antigravity desktop account switching conflict**: Disabled 5-minute background `agy` CLI probes and serialized explicit queries behind a 10-minute TTL + single-flight lock to eliminate shared OS Keyring contention.
- **Cross-agent delegation & trace fixes**: Fixed Codex Responses `namespace` MCP forwarding, CodeBuddy/OpenCode/OMP (heredoc)/DSH/Pi trace unwrapping and schema parity, single-call dispatch enforcement, and nested sub-topic parent synthesis wake-up.
- **Preview & streaming fixes**: Accumulated streaming Claude `tool_use` inputs, resolved iframe auto-stretch loops, fixed `CanvasView` React `#185` render loops, and enabled auto-centering when focusing off-center canvas inputs.
- **Web search & modal fixes**: Fixed extended HTML entity decoding and `cn.bing.com` CJK routing in `phasor_web_search`; stopped `CreateTaskModal` from resetting selected agent on background updates.
- **Security & core hardening (Batches 1–3)**: Hardened XSS/SSRF/SSH/sandbox boundaries, MCP run headers, partial settings merges, secret encryption, git status parsing, ACP pooling, and adapter/audio lifecycles.

### 📦 Multi-Platform Downloads
| Platform | Architecture | Package | Notes |
| :--- | :--- | :--- | :--- |
| **Windows** | `x64` | `Phasor-0.2.0-win-x64-setup.exe` | NSIS Installer (bundled standalone daemon & native helpers) |
| **macOS** | `Apple Silicon (arm64)` | `Phasor-0.2.0-mac-arm64.dmg` / `.zip` | For M1 / M2 / M3 / M4 Macs |
| **macOS** | `Intel (x64)` | `Phasor-0.2.0-mac-x64.dmg` / `.zip` | For Intel Macs |
| **Linux** | `x64` | `Phasor-0.2.0-linux-x64.AppImage` / `.deb` | Universal AppImage or Debian / Ubuntu package |

> **First-Launch Notes**:
> - **macOS**: Unsigned build — if Gatekeeper blocks opening, run `xattr -cr /Applications/Phasor.app` in Terminal.
> - **Linux AppImage**: Run `chmod +x Phasor-*.AppImage` before executing.
