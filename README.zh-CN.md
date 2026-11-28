# Agy-ClaudeFlow

[English](README.md) | **简体中文**

**Agy-ClaudeFlow** 为 Google Antigravity 带来接近 Claude 风格的 **AI 执行节奏、平铺步骤流、原生工作流插件以及桌面端与 CLI 交互增强**。

它不只是一套视觉皮肤——而是同时打通 Agent 的工作习惯与客户端呈现方式，将原生「静默连跑工具、回合末折叠成黑盒」改造为 **「阶段汇报 + 实时步骤平铺 + 可验证交付」** 的透明体验。全部功能通过仓库自带的零依赖本地 CDP 守护进程与用户目录配置实现，不修改 Antigravity 应用安装包，不破坏系统签名。

![Agy-ClaudeFlow 效果预览](assets/preview.png)

## 快速开始

桌面与 CLI 增强需要 **Node.js `>= 22`**（零外部运行时依赖）。如果只需要执行规则与技能，可以直接安装下方的原生工作流插件。

```bash
git clone https://github.com/LXK2138607721/Agy-ClaudeFlow.git ~/Developer/Agy-ClaudeFlow
node ~/Developer/Agy-ClaudeFlow/install.mjs install
```

当正在运行的 Antigravity 窗口开启了本地调试端口时，桌面增强会自动热生效。

### 平台支持

| 平台 | 桌面增强 | CLI 增强（`agy`） |
| --- | --- | --- |
| **macOS** | 通过 LaunchAgent 后台运行并自动重挂（内置 `v2.33+` 冷启动调试端口引导），可选定期同步更新。 | `install --cli-only` |
| **Windows** | 通过启动项运行守护进程。已在启用本机回环调试端口的 Antigravity 2.36 上实测验证。 | `install --cli-only` |
| **Linux** | 支持用户级 systemd 服务或独立后台进程。`v1.0.0` 暂未实测 Linux 桌面挂载。 | `install --cli-only` |

**Windows** 用户请先完全退出 Antigravity，再以本机回环调试端口重新启动（若安装路径不同请替换）：

```powershell
Start-Process "$env:LOCALAPPDATA\Programs\antigravity\Antigravity.exe" -ArgumentList '--remote-debugging-address=127.0.0.1','--remote-debugging-port=0'
```

### 常用命令

```bash
node ~/Developer/Agy-ClaudeFlow/install.mjs install --cli-only    # 仅安装 Antigravity CLI (agy) 支持（全平台免桌面端）
node ~/Developer/Agy-ClaudeFlow/install.mjs sync-upgrade --force  # 拉取更新并热重载
node ~/Developer/Agy-ClaudeFlow/install.mjs doctor                # 检查桌面端与 CLI 各层健康状态
node ~/Developer/Agy-ClaudeFlow/install.mjs doctor --live         # 只读探查当前打开窗口的模块挂载状态
node ~/Developer/Agy-ClaudeFlow/install.mjs uninstall             # 完整卸载并还原原始配置
```

`doctor --live` 只读检查当前窗口，不会注入或重载客户端。先打开想确认的界面，输出会标注已挂载（`mounted`）、使用原生界面（`native`）、已停用（`disabled`）或未观察到（`not_observed`）。

## 原生工作流插件

仓库内置的 [Agy-ClaudeFlow Workflow 插件](plugins/agy-claudeflow-workflow) 封装了常驻执行规则与 `/fix-regression`（回归修复）、`/verify-requirements`（需求验收）两项技能。它使用 Antigravity App 与 `agy` CLI 共用的原生插件加载器，无需启动桌面守护进程即可独立使用。

仅安装工作流插件时，在仓库根目录执行：

```sh
agy plugin validate --strict ./plugins/agy-claudeflow-workflow
agy plugin install ./plugins/agy-claudeflow-workflow
```

若此前已通过安装器写入 `~/.gemini/AGENTS.md` 全局规则，可运行 `node install.mjs install-workflow`（`agy` 不在 `PATH` 时传入 `--agy <绝对路径>`）。命令会在确认插件启用后，仅移除可识别的托管规则块并保留你的个人规则；若检测到手动修改则自动停止并保留原文。可在客户端 **Customizations → Installed → Plugins → Agy-ClaudeFlow Workflow** 核对。

桌面升级会尊重插件的安装与停用状态；如需切回全局规则，卸载插件后再运行 `node install.mjs install --agents-rule`。

## 核心能力

### 1. AI 执行节奏与可验证交付
- **阶段汇报与原生清单**：简单任务直接完成；多阶段任务使用原生 `update_steps` 与 `update_focus`，在阶段切换、关键发现与受阻时简短同步，并跟随对话语言。失败、受阻或未验证步骤保持真实状态。
- **有据可查的验收交付**：实质改动会在原生 Walkthrough 或最终回复中逐项列出验收标准、实际执行的检查与观察结果。右侧概览面板会高亮原生 Walkthrough 卡片，方便随时查看验收证据与 diff。
- **完整步骤平铺与实时计时**：自动解锁客户端完整步骤引擎并展开回合末的「已工作 Xm」折叠包装；执行中的工具行显示蓝色旋转指示与实时读秒，思考区退为次级灰字，主次分明。

### 2. 桌面端界面与高频交互
- **精致浅/深配色与中文排版**：浅色纯白、深色暖炭灰，去除多余嵌套边框；统一系统字体并提供 `94.5% / 95% / 100%` 三档中文字高校准实时切换、防段尾孤字及输入法/听写光标隔离。
- **分层模型菜单与上下文圆环**：将平铺模型列表收敛为 5 个主力模型（支持 `1–5` 快捷键），将「思考强度（`Low / Medium / High / Extra`）」与「更多模型」拆入下级菜单；支持 `v2.34+` 编排器规划模型三级思考强度与官方白名单「执行模型」，底部常驻「官方菜单」入口（及 `Option`+点击直通），绝不遮挡 Best-of-N 或后续新特性。模型旁提供实时上下文圆环，点击可看 5 小时 / 每周额度并一键 `/compact`，底栏保留 `tok/s · TTFT` 及悬停缓存命中率明细。
- **右侧「概览」增强仪表盘**：汇聚四宫格快捷入口、原生产物与 Walkthrough 卡片、本地环境与 Git 状态、上下文缓存拆解与 `Compact`、随模型联动的 20 段双窗口额度条、子智能体状态以及折叠式 MCP / 技能 / 规则清单。
- **长代码折叠与顶栏吸顶**：超过 40 行的代码块默认折起为渐隐预览，一键展开且跨虚拟滚动记忆状态，滚动时语言标签与复制按钮持续吸顶。
- **Claude 风格「项目」工作台与「技能与自定义」增强**：新增独立「项目」三级入口（项目卡片墙 → 含 `@` 引用、粘贴/拖入图片、`⌘+点击` 链接、多目录切换、项目根目录 `AGENTS.md` 双向编辑、参考文件与定时任务的工作台 → 直达对话），同时为「技能与自定义」补充分类标签、技能卡片化排版与 `+ 添加技能` / `+ 新建子 Agent` 向导。
- **侧栏统一「最近对话」、全场景拖拽引用与气泡内撤回编辑**：默认通过 `claudeUxHideSidebarProjects` 开启统一最近对话，在紧凑单行「置顶对话」下方混排全部项目与普通对话，支持置顶、行内重命名、归档、二次确认删除及直达所属项目（关闭即恢复原生分组）。打通左栏「最近对话」「置顶对话」（按住 `Option`/`Alt` 拖拽保留分屏）与项目对话/参考文件直接拖入输入框形成 `@` 引用；撤回消息时可在原气泡内直接修改重发并预览文件回滚。
- **默认英文与实时模块开关**：默认保持英文原版界面，打开 **Settings → UI Enhancements** 可免重启单独开关所有模块，并随时开启「中文界面汉化」与字高校准。

### 3. Antigravity CLI（`agy`）支持
- **自动识别与独立 CLI 模式**：运行 `install` 时自动检测并配置 `agy`（可用 `--no-cli` 跳过），或直接运行 `install --cli-only` 在 macOS / Linux / Windows 上仅部署 CLI 层。
- **零依赖终端状态栏**：部署 `~/.gemini/antigravity-cli/agy-claudeflow-statusline.mjs` 并配置 `settings.json` 中的 `statusLine`，展示当前模型、分级配色上下文进度条、Git 分支与脏标记、工作区名称与运行状态，支持东亚宽字符宽度计算与窄终端自动精简（可用 `--no-cli-statusline` 跳过）。
- **无损升级与干净回滚**：升级时尊重用户手动修改的 `statusLine` 与脚本，卸载时按安装清单逐项恢复。

### 可选的工作区验收 Hook

将 [examples/verification-hooks.json](examples/verification-hooks.json) 合并到项目的 `.agents/hooks.json`，填入脚本与工作区的绝对路径、配置 Node 检查参数并将 `enabled` 设为 `true`（默认关闭，安装器不会自动启用）。在任务开头加上如 `[verify:parser-fix]` 的唯一标记后，Agent 首次正常结束且完全空闲时，[examples/verification-stop.mjs](examples/verification-stop.mjs) 会执行一次检查（限时 45 秒）；未通过时请求一次跟进，下一次允许结束。详见 [Antigravity Hooks 文档](https://antigravity.google/docs/hooks)。

## 本机改动范围与无损卸载

安装器不修改 Antigravity 应用程序本体，所有用户层变更均记录在 `~/.gemini/antigravity/agy-claudeflow/install-state.json`，执行 `uninstall` 即可幂等还原：

- `~/.gemini/AGENTS.md`：写入托管工作流规则块（`--no-agents-rule` 可跳过）。
- `antigravity_state.pbtxt` 与 `~/.gemini/config/config.json`：开启完整步骤详情（`--no-step-unlock` 可跳过）。
- `~/.gemini/antigravity/agy-claudeflow/user/`：由内置 `core/` CDP 守护进程驱动的样式、脚本与配置（升级采用三路 JSON 合并保留自定义）。
- `~/.gemini/antigravity-cli/agy-claudeflow-statusline.mjs` 与 `settings.json`：CLI 状态栏脚本及开关配置。
- 后台服务注册：macOS LaunchAgents（`com.antigravity.agy-claudeflow.{daemon,autosync}.plist`）、Windows 启动项（`Agy-ClaudeFlow-Daemon.vbs`）或 Linux 用户级 systemd 服务（`agy-claudeflow-daemon.service`）。

## 致谢与许可

项目自带零外部依赖的独立 CDP 注入与 SQLite 遥测内核；早期架构与部分配色思路受 [@Anarcadia/chuanban-antigravity-theme-patch](https://github.com/Anarcadia/chuanban-antigravity-theme-patch) 与 [@AlexByoung/Claudized-Antigravity](https://github.com/AlexByoung/Claudized-Antigravity) 启发，特此鸣谢。

本项目基于 [MIT License](LICENSE) 开源。
