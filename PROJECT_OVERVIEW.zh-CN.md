# Agy-ClaudeFlow 项目实现说明

Agy-ClaudeFlow 为 Google Antigravity 提供受 Claude 风格启发的执行流与交互增强。它涵盖 Agent 任务推进与验收规范、桌面端项目工作台/模型菜单/运行概览增强，以及 `agy` CLI 终端状态栏。核心模型调用、执行引擎与会话存储仍由 Antigravity 自身提供。

本文以当前源码为准。项目首发正式版本为 `1.0.0`，随附的 **Agy-ClaudeFlow Workflow** 原生插件版本为 `1.0.0`。安装速查见 [中文 README](README.zh-CN.md)，项目采用 [MIT 许可](LICENSE)。

## 1. Agent 执行节奏与可验证交付

- **阶段汇报与原生清单**：短任务直接执行；多阶段任务通过执行规则引导 Agent 使用 Antigravity 原生 `update_steps` 建立清单，并在合适时用 `update_focus` 标注当前阶段。阶段切换、关键发现或受阻时简短汇报，语言自动跟随对话。复杂或高风险改动可先探索再提交 Implementation Plan 审阅。
- **真实状态与验收证据**：清单完成态严格对应实际进度与检查结果。有实质改动时，要求逐项记录验收点、实际运行的检查、观察结果与可用 diff/截图，优先写入原生 **Walkthrough** 或在最终回复中交代。桌面端概览面板可识别并高亮原生 Walkthrough 卡片，方便沿原入口核对。
- **可选工作区验收 Hook**：[Stop Hook 示例](examples/verification-hooks.json)可按需合并到项目 `.agents/hooks.json`（默认关闭，安装器不自动启用）。配置脚本与工作区绝对路径和 Node 检查参数后，任务开头附带 `[verify:<id>]` 标记时，[示例脚本](examples/verification-stop.mjs)会在 Agent 首次完全空闲停止时运行一次检查（限时 45 秒）；未通过则提示再处理一次，随后放行。

## 2. Antigravity 原生工作流插件

[Agy-ClaudeFlow Workflow](plugins/agy-claudeflow-workflow/plugin.json) 将执行规则与技能封装为原生插件，供 Antigravity App 与 `agy` 共用；仅需工作流时可独立安装，无需桌面守护进程。

| 插件组件 | 实现内容 |
| --- | --- |
| [执行规则](plugins/agy-claudeflow-workflow/rules/AGENTS.md) | 按任务复杂度决定计划、阶段汇报与清单策略；交付时如实区分通过、失败、受阻与未验证项。 |
| [`/fix-regression`](plugins/agy-claudeflow-workflow/skills/fix-regression/SKILL.md) | 确认预期与故障、最小复现、沿正常入口定位并修复，随后复跑同项与相关检查。 |
| [`/verify-requirements`](plugins/agy-claudeflow-workflow/skills/verify-requirements/SKILL.md) | 将需求拆解为逐项验收标准，匹配可重复检查并记录预期、实测与结论。 |

已通过安装器使用全局规则的用户，可运行 `node install.mjs install-workflow` 平滑迁移：安装器会校验并启用插件，再移除 `~/.gemini/AGENTS.md` 中可识别的托管块并保留个人内容；遇到手动修改则停止迁移并保留原文，失败时自动回滚。

## 3. 桌面端增强架构

桌面端功能通过本机 CDP 加载，不改 Antigravity 安装包。[守护进程](core/daemon.mjs)负责端点发现、热注入、本地状态与 SQLite 指标读取；[运行时](core/runtime.js)负责宿主隔离、主题模式同步与指标胶囊；[桌面模块](user/custom.js)与[样式表](user/custom.css)提供具体交互：

- **步骤与概览**：解锁完整步骤详情并展开回合末折叠，执行中工具行显示计时；右侧概览聚合原生产物、Walkthrough、工作环境、Git 状态、上下文缓存拆解与 `Compact`、双窗口配额条、子智能体及 MCP/技能/规则清单。
- **模型菜单与配额圆环**：主力模型支持 `1–5` 快捷键，思考强度与编排器规划/执行模型分级展开，内置原生菜单逃生通道；上下文圆环展示实时占比与 5 小时/每周额度，底栏保留 `tok/s · TTFT` 与悬停缓存命中率。
- **项目工作台与侧栏交互**：独立三级项目工作台（含 `@` 引用、粘贴/拖入图片、项目根目录 `AGENTS.md` 双向编辑、参考文件与定时任务）；默认配置模板启用 `claudeUxHideSidebarProjects` 统一最近对话（关闭即恢复原生分组，旧版独立列表 `claudeUxRecentSection` 默认关闭），支持全场景拖拽引用与气泡内撤回编辑。
- **外观与开关**：默认保持英文界面，**Settings → UI Enhancements** 可免重启开关全部模块，包括简体中文汉化与 `94.5% / 95% / 100%` 中文字高校准。

## 4. `agy` CLI 增强

标准 `install` 检测到 `agy` 时会自动配置 CLI 层，也可通过 `install --cli-only` 在无桌面环境单独部署。[状态栏脚本](cli/statusline.mjs)零外部依赖，从标准输入读取遥测数据，支持东亚宽字符列宽计算与窄终端逐级精简。升级尊重用户自定义 `statusLine`，卸载按清单逐项还原。

## 5. 安装、诊断与回滚命令

在仓库根目录执行（需 Node.js `>= 22`）：

| 操作 | 命令 |
| --- | --- |
| 安装桌面增强并按环境配置 CLI | `node install.mjs install` |
| 仅安装 CLI 增强 | `node install.mjs install --cli-only` |
| 校验并直接安装原生工作流插件 | `agy plugin validate --strict ./plugins/agy-claudeflow-workflow` && `agy plugin install ./plugins/agy-claudeflow-workflow` |
| 全局规则迁移至原生插件 | `node install.mjs install-workflow`（`agy` 不在 PATH 时传 `--agy <绝对路径>`） |
| 检查各层状态 | `node install.mjs doctor` |
| 只读探查当前桌面窗口模块 | `node install.mjs doctor --live` |
| 拉取并热重载更新 | `node install.mjs sync-upgrade --force` |
| 卸载并还原原始配置 | `node install.mjs uninstall` |

[安装器](install.mjs)记录全部托管文件与设置，支持原子写入（保留符号链接目标与权限）、三路 JSON 合并、本地改动保护与幂等卸载。

## 6. 自动化测试与验证现状

| 验证项 | 结果 |
| --- | --- |
| Windows Antigravity 2.36 桌面端 | 已实测长任务阶段汇报、原生清单、验收通过/未达标场景及右侧 Walkthrough 卡片高亮与打开。 |
| 原生工作流插件 | 规则与两项技能已在独立副本完成端到端验收，插件清单与迁移回滚逻辑均有回归测试覆盖。 |
| 本地与跨平台全量测试 | [测试目录](test/)共 93 项测试，覆盖安装/回滚、插件迁移、CLI 状态栏、CDP 安全与超时、UI 模块、Antigravity 2.35/2.36 兼容与 Stop Hook。 |
| GitHub Actions 跨平台 CI | [全量 CI](.github/workflows/ci.yml)（Ubuntu 24.04 Node 22/24、macOS Node 24、Windows Node 24）与 [Linux 符号链接专项](.github/workflows/linux-symlink.yml)已在 GitHub 托管 Runner 全部实测通过。 |
