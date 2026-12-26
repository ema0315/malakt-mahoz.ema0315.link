# Malakt Mahoz

[![CI](https://github.com/ema0315/malakt-mahoz/actions/workflows/ci.yml/badge.svg?branch=main)](https://github.com/ema0315/malakt-mahoz/actions/workflows/ci.yml)
[![Release](https://img.shields.io/github/v/release/ema0315/malakt-mahoz)](https://github.com/ema0315/malakt-mahoz/releases/latest)
[![License](https://img.shields.io/github/license/ema0315/malakt-mahoz)](https://github.com/ema0315/malakt-mahoz/blob/main/LICENSE)
![Platform](https://img.shields.io/badge/platform-macOS%20%7C%20Windows%20%7C%20Linux-blue)

Task management tools for the AI generation

<picture><source media="(prefers-color-scheme: dark)" srcset="docs/images/list-dark.webp"><img alt="Task list" src="docs/images/list-light.webp"></picture>

<table>
<tr><td><picture><source media="(prefers-color-scheme: dark)" srcset="docs/images/home-dark.webp"><img alt="Home" src="docs/images/home-light.webp"></picture></td><td><picture><source media="(prefers-color-scheme: dark)" srcset="docs/images/detail-dark.webp"><img alt="Task detail" src="docs/images/detail-light.webp"></picture></td></tr>
<tr><td><picture><source media="(prefers-color-scheme: dark)" srcset="docs/images/date-dark.webp"><img alt="Dates" src="docs/images/date-light.webp"></picture></td><td><picture><source media="(prefers-color-scheme: dark)" srcset="docs/images/panes-dark.webp"><img alt="Panes" src="docs/images/panes-light.webp"></picture></td></tr>
<tr><td><picture><source media="(prefers-color-scheme: dark)" srcset="docs/images/stats-dark.webp"><img alt="Stats" src="docs/images/stats-light.webp"></picture></td><td><picture><source media="(prefers-color-scheme: dark)" srcset="docs/images/ai-dark.webp"><img alt="Bots and terminal" src="docs/images/ai-light.webp"></picture></td></tr>
<tr><td><picture><source media="(prefers-color-scheme: dark)" srcset="docs/images/browser-dark.webp"><img alt="Browser downloads" src="docs/images/browser-light.webp"></picture></td><td><picture><source media="(prefers-color-scheme: dark)" srcset="docs/images/settings-dark.webp"><img alt="Settings" src="docs/images/settings-light.webp"></picture></td></tr>
<tr><td colspan="2" align="center"><picture><source media="(prefers-color-scheme: dark)" srcset="docs/images/pomodoro-dark.webp"><img alt="Pomodoro" src="docs/images/pomodoro-light.webp" width="320"></picture></td></tr>
</table>

## Features

### Tasks

| Feature | Summary |
| --- | --- |
| Workspaces | Nested. Tasks can also live outside any workspace. |
| Tasks | Status, priority, URLs, start and due, progress, labels, subtasks, Markdown and history. Dates are typed like “Tomorrow” or “11/27 14時”. History tells you, the AI and outside agents apart. |
| [Estimates](docs/timing.md) | Estimates like “1日3時間”, a chosen time basis and stats per task, workspace and overall. |
| Assignees | Names only, with RACI roles and per person done. |
| Comments | Markdown, pins, mentions, done reports, review comments, comment and done, cancel and comment, reopen and comment, attachments. |
| Attachments | 10 MiB per file, 500 per task. |
| Task defaults | Assignees, due, priority, labels and a description template per workspace. |
| [Repeats](docs/repeat.md) | Daily to yearly cycles with an AI instruction per copy. |
| [Scheduled tasks](docs/schedule.md) | A new task from a template at set times. |
| [Done tickets](docs/tickets.md) | Mark tasks done from the command line. |

### Screen

| Feature | Summary |
| --- | --- |
| List | Search into comments and attachments, filters, sorting, bulk edits. |
| Home | Tasks due within 30 days and overdue. |
| Panes | Split the screen and save layouts as presets. |
| Windows | `Ctrl/⌘ + N`. Any window can stay on top. |
| Customize | 13 themes, layout, density, backdrop, fonts and colors. |
| [Notices](docs/notices.md) | Due notices, done reports, timer and pomodoro ends. |
| [Pomodoro](docs/pomodoro.md) | Work and break timer that logs work on tasks and controls OS media. |
| [Timer](docs/timer.md) | Countdown and stopwatch. |

### AI

| Feature | Summary |
| --- | --- |
| [Bots](docs/ai.md) | `Ctrl/⌘ + J`. |
| [Routines](docs/routine.md) | A bot runs an instruction at set times. |
| [Artifacts](docs/artifacts.md) | Single HTML or Markdown pages made by bots. |
| [Terminal](docs/terminal.md) | WSL or zsh in the app for agent CLIs. |
| [Terminal edition](docs/tui.md) | Tasks, bots and shells inside any terminal. |
| [MCP server](docs/mcp.md) | Agents read and write tasks with per agent keys. |
| [Plugins](docs/plugins.md) | WASM plugins with approved rights. |

### Sync

| Feature | Summary |
| --- | --- |
| [CalDAV](docs/caldav.md) | Off by default. Two-way task sync. |
| [Notion](docs/notion.md) | Off by default. Two-way database sync. |
| [Redmine](docs/redmine.md) | Off by default. Two-way issue sync. |
| [Backlog](docs/backlog.md) | Off by default. Two-way issue sync. |
| [ClickUp](docs/clickup.md) | Off by default. Two-way list sync. |
| [Slack lists](docs/slack.md) | Off by default. Two-way list sync via the Slack CLI. |
| [Reminders](docs/reminders.md) | Off by default. macOS Reminders and Windows notices. |

### Data

| Feature | Summary |
| --- | --- |
| [Profiles](docs/profiles.md) | Fully separate data side by side, like Chrome profiles. |
| [Lock](docs/lock.md) | OS passkey lock with idle lock. |
| Export and import | All data in one zip. |
| [Import](docs/import.md) | Notion, Redmine, Backlog, ClickUp and Slack. |
| [Auto update](docs/update.md) | New GitHub releases replace the app. |
| [Startup](docs/startup.md) | Off by default. Launch at login. |

## Supported OS

| OS | Version |
| --- | --- |
| macOS | 27.3.1 or later |
| Windows | Windows 11 26H2 or later |
| Linux | Ubuntu 26.04 LTS or later |

## Install

On macOS and Linux, run this in a terminal.

```sh
curl -fsSL https://malakt-mahoz.ema0315.link/install.sh | sh
```

On Windows, run this in PowerShell.

```powershell
irm https://malakt-mahoz.ema0315.link/install.ps1 | iex
```

The script downloads the latest version from GitHub Releases, checks it against `SHA256SUMS` in the same release and installs it. Running it again replaces the app with the latest version. After that, [Auto Update](docs/update.md) keeps the app current.

| OS | Location |
| --- | --- |
| macOS | `/Applications/Malakt Mahoz.app`, or `~/Applications/Malakt Mahoz.app` when that folder is read-only |
| Windows | `%LOCALAPPDATA%\Programs\Malakt Mahoz\malakt-mahoz.exe` and a Start menu shortcut. The folder is added to the user PATH. |
| Linux | `~/.local/bin/malakt-mahoz` and an app menu entry |

## Build

Uses [mise](https://mise.jdx.dev/).

```sh
mise install        # install Rust
mise run dev        # run for development
mise run start      # run a release build
mise run tui        # run the terminal edition
mise run build      # build target/release/malakt-mahoz
mise run dist       # build target/dist/malakt-mahoz for distribution
```

Ubuntu needs these libraries.

```sh
sudo apt-get install clang pkg-config libxcb1-dev libxkbcommon-dev libxkbcommon-x11-dev \
  libwayland-dev libvulkan-dev libfontconfig-dev libfreetype-dev libssl-dev libasound2-dev libzstd-dev \
  libwebkit2gtk-4.1-dev libgtk-3-dev
```

The database is `malakt-mahoz/data.sqlite3` in the OS data folder. Other profiles live in `malakt-mahoz/profiles/<ID>/`. `MALAKT_MAHOZ_DB` moves it.

## Tests

```sh
mise run test       # unit and scenario tests
mise run lint       # format and clippy
mise run verify     # format, clippy and tests
mise run hooks      # install the pre-commit verify hook
mise run bench      # list, search and export timing with 10,000 tasks
mise run mutants    # mutation tests with cargo-mutants
mise run api        # rebuild the tool list from api/*.tsp
```

## Docs

- [Repeats](docs/repeat.md)
- [Scheduled Tasks](docs/schedule.md)
- [Routines](docs/routine.md)
- [Done Tickets](docs/tickets.md)
- [Bots](docs/ai.md)
- [Artifacts](docs/artifacts.md)
- [Terminal](docs/terminal.md)
- [MCP Server](docs/mcp.md)
- [API](https://github.com/ema0315/malakt-mahoz/blob/main/docs/api.md)
- [Reminders](docs/reminders.md)
- [Startup](docs/startup.md)
- [CalDAV](docs/caldav.md)
- [Notion](docs/notion.md)
- [Redmine](docs/redmine.md)
- [Backlog](docs/backlog.md)
- [ClickUp](docs/clickup.md)
- [Slack Lists](docs/slack.md)
- [Import](docs/import.md)
- [Pomodoro](docs/pomodoro.md)
- [Timer](docs/timer.md)
- [Auto Update](docs/update.md)
- [Export Format](docs/export.md)

## License

Apache-2.0
