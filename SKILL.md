---
name: agy-claudeflow
description: Deploy Agy-ClaudeFlow's Claude-inspired desktop UI, typography, stratified model selector, live context & plan quota popover, in-bubble undo & edit, unified sidebar Recents, native Settings module switches, unfolded step stream, and milestone-based workflow rules onto Google Antigravity Desktop and agy CLI.
---

# Agy-ClaudeFlow — Agent Auto-Deployment Skill

Only run these steps when the user **explicitly asks to install, update, or uninstall** `Agy-ClaudeFlow`. If the user only shares the URL or asks you to read, review, or evaluate the project, do **not** install anything.

The installer changes user config (`~/.gemini/antigravity/agy-claudeflow/user/` files, `product_skin`, `verboseConversationSteps`, a managed rule block in `~/.gemini/AGENTS.md`) and records every change for rollback. Inform the user before running it.

## Prerequisites
- Google Antigravity Desktop 2.0 (`v2.30+`, verified on Windows 2.36 with loopback debugging), or Antigravity CLI `agy` via `--cli-only`. See the platform table in [README.md](README.md) for desktop startup and reattach details.
- Node.js `>= 22`

## 1-Step Installation (Fresh Install or Update)
1. Clone this repository (or pull the latest `main` if already cloned) and run the installer:
   ```bash
   if [ -d "$HOME/Developer/Agy-ClaudeFlow/.git" ]; then
     git -C "$HOME/Developer/Agy-ClaudeFlow" pull --ff-only
   else
     git clone https://github.com/LXK2138607721/Agy-ClaudeFlow.git "$HOME/Developer/Agy-ClaudeFlow"
   fi
   node "$HOME/Developer/Agy-ClaudeFlow/install.mjs" install
   node "$HOME/Developer/Agy-ClaudeFlow/install.mjs" doctor
   ```
2. What `node install.mjs install` automatically handles:
   - Starts Agy-ClaudeFlow's self-contained, zero-dependency CDP & SQLite metrics daemon (`core/daemon.mjs`), registering a platform background service (macOS LaunchAgent, Windows Startup VBS, or Linux user systemd service);
   - Automatically copies official Anthropic variable fonts from `/Applications/Claude.app/Contents/Resources/fonts` on macOS if `Claude.app` is installed locally;
   - Deploys all 4 user-layer files (`config.json`, `custom.css`, `custom.js`, `i18n.override.json`) into `~/.gemini/antigravity/agy-claudeflow/user/` with `base/` 3-way JSON merge baselines and `install-state.json` rollback manifest;
   - Enables the stratified Model Selector (`1–5` shortcuts, `Thinking effort`, `More models` & Orchestrators, plus `Native menu` escape hatch), radial Context Progress Ring + live 5h/weekly Quota Popover, Claude-style `Projects` workspace (`AGENTS.md`, local context files & scheduled tasks), `Customizations` tabs + `+ Add Skill` / `+ New Subagent` wizards, unified sidebar `Recents`, in-bubble Undo & Edit, and **Settings → UI Enhancements** live switches (including Chinese UI Localization and `94.5% / 95% / 100%` CJK font scale);
   - Unlocks Antigravity's full Developer Step Stream (`project4kMode = 1` / `PRODUCT_SKIN_DEVELOPER` + `verboseConversationSteps = true`) via live CDP and persistent config;
   - Prepends an idempotent `<!-- BEGIN agy-claudeflow -->` rule block to `~/.gemini/AGENTS.md` for language-adaptive milestone updates, accurate native checklists, verification evidence in Walkthroughs, and interactive choices with `ask_question`;
   - Automatically configures the `agy` CLI status line when `agy` is detected (`--no-cli` to skip, or `--cli-only` for CLI-only setup).

## Clean Rollback
```bash
node "$HOME/Developer/Agy-ClaudeFlow/install.mjs" uninstall
```
Stops the background daemon and auto-update watcher, performs live DOM teardown on the running Antigravity window, removes deployed `~/.gemini/antigravity/agy-claudeflow/` files (saving post-install edits to a side folder first), reverts the step-stream settings it changed, and removes the managed rule block from `~/.gemini/AGENTS.md`. Running it twice is a no-op.

Options: `install [--cli | --cli-only | --no-cli | --no-cli-statusline] [--no-auto-update] [--no-step-unlock] [--no-agents-rule] [--overwrite-local]`. Never modifies the Antigravity application bundle.

Run `node install.mjs install-workflow` to install or adopt the optional native workflow plugin via `agy` and migrate a recognized global workflow block. Run `doctor --live` to inspect currently visible desktop modules without modifying the client.
