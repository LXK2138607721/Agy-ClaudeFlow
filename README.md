# Agy-ClaudeFlow

**English** | [简体中文](README.zh-CN.md)

**Agy-ClaudeFlow** brings a Claude-inspired **AI execution rhythm, unfolded step-stream presentation, native workflow plugin, and desktop + CLI polish** to Google Antigravity.

Instead of letting agents run silent tool batches and collapse the entire turn into a black box when finished, Agy-ClaudeFlow aligns both agent working habits and client rendering into a transparent **"narrate at milestones + unfolded live step stream + verifiable delivery"** workflow. Everything runs through a standalone, zero-runtime-dependency local CDP daemon and user-level configuration—the Antigravity application bundle is never modified and its code signature stays intact.

![Agy-ClaudeFlow Preview](assets/preview.png)

## Quick Start

Desktop and CLI add-ons require **Node.js `>= 22`** (zero external runtime dependencies). If you only want the execution rule and skills, install the standalone native workflow plugin below.

```bash
git clone https://github.com/LXK2138607721/Agy-ClaudeFlow.git ~/Developer/Agy-ClaudeFlow
node ~/Developer/Agy-ClaudeFlow/install.mjs install
```

Desktop UI changes hot-reload automatically when the running Antigravity window exposes a local debugging endpoint.

### Platform Support

| Platform | Desktop add-on | CLI add-on (`agy`) |
| --- | --- | --- |
| **macOS** | LaunchAgent background daemon with automatic reattach (handles `v2.33+` cold-launch CDP bootstrap). Optional periodic source sync. | `install --cli-only` |
| **Windows** | Startup daemon. Verified with Antigravity 2.36 launched with loopback debugging. | `install --cli-only` |
| **Linux** | User systemd service or detached daemon. Desktop attach has not been field-verified in `v1.0.0`. | `install --cli-only` |

On **Windows**, fully quit any running Antigravity instance before launching it with the local loopback debugging port (adjust the executable path if installed elsewhere):

```powershell
Start-Process "$env:LOCALAPPDATA\Programs\antigravity\Antigravity.exe" -ArgumentList '--remote-debugging-address=127.0.0.1','--remote-debugging-port=0'
```

### Common Commands

```bash
node ~/Developer/Agy-ClaudeFlow/install.mjs install --cli-only    # Antigravity CLI (agy) only — macOS / Linux / Windows
node ~/Developer/Agy-ClaudeFlow/install.mjs sync-upgrade --force  # Pull latest changes and hot-reload
node ~/Developer/Agy-ClaudeFlow/install.mjs doctor                # Inspect health across Desktop & CLI layers
node ~/Developer/Agy-ClaudeFlow/install.mjs doctor --live         # Read-only probe of visible desktop UI modules
node ~/Developer/Agy-ClaudeFlow/install.mjs uninstall             # Cleanly uninstall and restore original config
```

`doctor --live` inspects the open Antigravity window without injecting or reloading. Open the target view first; each module reports `mounted`, `native` (client using its own UI), `disabled`, or `not_observed`.

## Native Workflow Plugin

The bundled [Agy-ClaudeFlow Workflow plugin](plugins/agy-claudeflow-workflow) packages the always-on execution rule together with two focused skills—`/fix-regression` and `/verify-requirements`. It runs on Antigravity's native plugin loader shared by the Desktop App and `agy` CLI, and does not require the desktop daemon.

For a workflow-only install from the repository root:

```sh
agy plugin validate --strict ./plugins/agy-claudeflow-workflow
agy plugin install ./plugins/agy-claudeflow-workflow
```

If you already deployed the global `~/.gemini/AGENTS.md` rule via the installer, run `node install.mjs install-workflow` (pass `--agy <absolute-path>` if `agy` is not on `PATH`). It validates and enables the native plugin, removes only the recognized managed rule block while preserving your own instructions, and stops safely if manual edits are detected. Check **Customizations → Installed → Plugins → Agy-ClaudeFlow Workflow** in the App to verify.

Desktop upgrades respect the installed plugin state (including when disabled). To switch back to the global rule, uninstall the plugin and run `node install.mjs install --agents-rule`.

## Highlights

### 1. AI Execution Rhythm & Verifiable Delivery
- **Milestone updates & accurate native checklists**: Straightforward tasks execute directly; multi-step work uses native `update_steps` and `update_focus` with brief milestone updates in the user's conversation language. Incomplete, blocked, or failed items stay accurately labeled.
- **Evidence-backed handoff**: Substantive changes record acceptance items, the actual checks run, and observed results in the native Walkthrough or final reply. The right-hand Overview highlights the native Walkthrough card so you can inspect evidence and diffs immediately.
- **Unfolded step stream & live timers**: Unlocks Antigravity's full step-detail stream and unwraps end-of-turn `Worked for Xm` black-box folding. Active tool rows display orbiting blue indicators and live elapsed timers while expanded reasoning recedes into subtle muted prose.

### 2. Desktop UI & Everyday Controls
- **Refined Light / Dark palette & CJK typography**: Pure-white light mode and warm charcoal dark mode without nested composer chrome. Unifies system typography with `94.5% / 95% / 100%` live CJK optical scaling, orphan prevention, and isolated native-caret handling for IME/dictation.
- **Stratified model picker & live context ring**: Condenses the model menu to 5 primary models (`1–5` shortcuts) with dedicated `Thinking effort` (`Low / Medium / High / Extra`) and `More models` flyouts. Supports `v2.34+` Orchestrator planners with Level-3 effort menus and officially whitelisted `Executor model` selection, while always keeping a `Native menu` row (and `Option`+click escape hatch) so official options like Best-of-N or future additions are never hidden. Adds a live context-usage ring beside the picker with 5-hour / weekly plan quotas and one-click `/compact`, plus `tok/s · TTFT` metrics with cache-hit breakdown on hover.
- **Enhanced right `Overview` dashboard**: Brings together a 4-tile shortcut grid, promoted native Artifacts & Walkthrough cards, workspace environment & live Git status, cached/uncached Context breakdown + `Compact`, 20-segment dual-window quota bars synced to the active model family, live Subagents, and collapsible Connectors/Skills/Rules lists.
- **Long code folding & sticky headers**: Code blocks over 40 lines fold into a clean preview with a one-click expand bar (state remembered across virtualized scrolling) and sticky language/copy headers.
- **Claude-style `Projects` workspace & `Customizations` manager**: Adds a 3-level `Projects` workbench (card grid → project workbench with `@` mentions, image paste/drop, `⌘+Click` URLs, multi-folder switching, two-way root `AGENTS.md` editor, reference files, and scheduled tasks → direct chat navigation), plus category tabs and `+ Add Skill` / `+ New Subagent` wizards on `Customizations`.
- **Unified sidebar `Recents`, full drag-to-cite & in-bubble undo**: Enabled by default via `claudeUxHideSidebarProjects`, unifying project and standalone conversations under compact single-line `Pinned` with pin, inline rename, archive, two-step delete, and project jump (toggle off to restore native grouping). Unlocks direct drag-to-cite from left-sidebar `Recents`, `Pinned` rows (`Option`/`Alt`-drag preserves split-pane), and Project chats/files into any composer. Undo expands an inline editor inside the original user bubble with file-revert preview.
- **English by default & live Settings switches**: Keeps the native English UI by default; open **Settings → UI Enhancements** to toggle every module live—including **Chinese UI Localization** and CJK font scaling—without restarting.

### 3. Antigravity CLI (`agy`) Support
- **Auto-detected or standalone CLI mode**: `install` configures `agy` automatically when detected (`--no-cli` to skip), or use `install --cli-only` on macOS, Linux, or Windows without Desktop or CDP.
- **Zero-dependency terminal status line**: Deploys `~/.gemini/antigravity-cli/agy-claudeflow-statusline.mjs` and wires `statusLine` in `~/.gemini/antigravity-cli/settings.json` to display active model, color-coded context bar, Git branch/dirty marker, workspace name, and agent state with CJK display-width calculation and narrow-terminal adaptation (`--no-cli-statusline` to skip).
- **Safe upgrades & clean rollback**: Preserves user edits to `settings.json` and statusline scripts on `sync-upgrade`, and restores prior configuration on `uninstall`.

### Optional Workspace Verification Hook

Merge [examples/verification-hooks.json](examples/verification-hooks.json) into your project's `.agents/hooks.json`, fill in both absolute paths, set the Node check arguments for your workspace, and change `enabled` to `true` (opt-in; never auto-enabled by the installer). Prefix a task with a unique tag such as `[verify:parser-fix]`: on the first idle model stop, [examples/verification-stop.mjs](examples/verification-stop.mjs) runs the check once (45s cap). On failure it requests one follow-up pass, then permits the next stop. See the [Antigravity Hooks documentation](https://antigravity.google/docs/hooks).

## Local Footprint & Clean Rollback

The installer never modifies the Antigravity application bundle. Every user-level change is tracked in `~/.gemini/antigravity/agy-claudeflow/install-state.json` and cleanly reverted by `uninstall`:

- `~/.gemini/AGENTS.md`: Managed workflow rule block (skip with `--no-agents-rule`).
- `antigravity_state.pbtxt` & `~/.gemini/config/config.json`: Enables detailed step visibility (skip with `--no-step-unlock`).
- `~/.gemini/antigravity/agy-claudeflow/user/`: Standalone CSS, JS, and config driven by the built-in `core/` CDP daemon (3-way JSON merge preserves local edits).
- `~/.gemini/antigravity-cli/agy-claudeflow-statusline.mjs` & `settings.json`: CLI status line when `agy` is detected or `--cli` / `--cli-only` is passed.
- Background service registration: macOS LaunchAgents (`com.antigravity.agy-claudeflow.{daemon,autosync}.plist`), Windows Startup VBS (`Agy-ClaudeFlow-Daemon.vbs`), or Linux user systemd service (`agy-claudeflow-daemon.service`).

## Credits & License

Built with a self-contained, zero-dependency CDP runtime and SQLite telemetry engine. Early architecture and color palette design were inspired by [@Anarcadia/chuanban-antigravity-theme-patch](https://github.com/Anarcadia/chuanban-antigravity-theme-patch) and [@AlexByoung/Claudized-Antigravity](https://github.com/AlexByoung/Claudized-Antigravity).

Released under the [MIT License](LICENSE).
