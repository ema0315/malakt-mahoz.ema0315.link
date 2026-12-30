# Malakt Mahoz

[![CI](https://github.com/ema0315/malakt-mahoz/actions/workflows/ci.yml/badge.svg?branch=main)](https://github.com/ema0315/malakt-mahoz/actions/workflows/ci.yml)
[![Release](https://img.shields.io/github/v/release/ema0315/malakt-mahoz)](https://github.com/ema0315/malakt-mahoz/releases/latest)
[![License](https://img.shields.io/github/license/ema0315/malakt-mahoz)](https://github.com/ema0315/malakt-mahoz/blob/main/LICENSE)
![Platform](https://img.shields.io/badge/platform-macOS%20%7C%20Windows%20%7C%20Linux-blue)

AI 时代的任务管理工具

<picture><source media="(prefers-color-scheme: dark)" srcset="docs/images/list-dark.webp"><img alt="任务列表" src="docs/images/list-light.webp"></picture>

<table>
<tr><td><img alt="终端版面板" src="docs/images/tui-panes.webp"></td><td><picture><source media="(prefers-color-scheme: dark)" srcset="docs/images/home-dark.webp"><img alt="主页" src="docs/images/home-light.webp"></picture></td></tr>
<tr><td><img alt="终端版任务" src="docs/images/tui-task.webp"></td><td><picture><source media="(prefers-color-scheme: dark)" srcset="docs/images/detail-dark.webp"><img alt="任务详情" src="docs/images/detail-light.webp"></picture></td></tr>
<tr><td><picture><source media="(prefers-color-scheme: dark)" srcset="docs/images/date-dark.webp"><img alt="日期输入" src="docs/images/date-light.webp"></picture></td><td><picture><source media="(prefers-color-scheme: dark)" srcset="docs/images/panes-dark.webp"><img alt="面板" src="docs/images/panes-light.webp"></picture></td></tr>
<tr><td><img alt="终端版主页" src="docs/images/tui-home.webp"></td><td><picture><source media="(prefers-color-scheme: dark)" srcset="docs/images/stats-dark.webp"><img alt="统计" src="docs/images/stats-light.webp"></picture></td></tr>
<tr><td><picture><source media="(prefers-color-scheme: dark)" srcset="docs/images/ai-dark.webp"><img alt="bot 与终端" src="docs/images/ai-light.webp"></picture></td><td><picture><source media="(prefers-color-scheme: dark)" srcset="docs/images/settings-dark.webp"><img alt="设置" src="docs/images/settings-light.webp"></picture></td></tr>
<tr><td align="center"><picture><source media="(prefers-color-scheme: dark)" srcset="docs/images/pomodoro-dark.webp"><img alt="番茄钟" src="docs/images/pomodoro-light.webp" width="320"></picture></td></tr>
</table>

## 功能

### 任务

| 功能 | 简介 |
| --- | --- |
| [工作区](docs/workspaces.md) | 可以嵌套。也可以创建不属于任何工作区的任务。 |
| [任务](docs/tasks.md) | 状态、优先级、URL、开始与截止日期、进展、标签、子任务、Markdown 说明、变更历史。日期可以输入“tomorrow”或“11/27 14:00”。 |
| [预估工时](docs/timing.md) | “1d3h”这样的预估工时，以及耗时统计。 |
| [负责人](docs/tasks.md#负责人) | 只填名字即可登记。支持 RACI 角色和逐人完成。 |
| [评论](docs/comments.md) | Markdown、固定、提及、完成报告、审阅评论、附件。 |
| [附件](docs/tasks.md#附件) | 单个文件上限 100 MB。超出的文件会压缩为 zip。 |
| [任务默认值](docs/workspaces.md#任务默认值) | 按工作区设置负责人、截止日期、优先级、标签和说明模板。 |
| [重复](docs/repeat.md) | 从每天到每年的周期。每次生成下一轮时可执行给 AI 的指示。 |
| [定时任务](docs/schedule.md) | 在指定时间用模板创建新任务。 |
| [完成工单](docs/tickets.md) | 从命令行完成任务。 |

### 界面

| 功能 | 简介 |
| --- | --- |
| [列表](docs/list.md) | 包含评论和附件的搜索、筛选、排序、批量修改。 |
| [主页](docs/list.md#主页) | 30 天内到期的任务和已过期的任务。 |
| [面板](docs/panes.md) | 分割画面，将布局保存为预设。 |
| [窗口](docs/panes.md#窗口) | 用 `Ctrl/⌘ + Shift + N` 打开。任何窗口都可以置顶。 |
| [自定义](docs/customize.md) | 13 种主题、布局、密度、背景、字体、颜色。 |
| [通知](docs/notices.md) | 截止日期、完成报告、计时器和番茄钟结束。 |
| [番茄钟](docs/pomodoro.md) | 把工作时间记录到任务上的工作与休息计时器。 |
| [计时器](docs/pomodoro.md#计时器输入) | 倒计时和秒表。 |

### AI

| 功能 | 简介 |
| --- | --- |
| [bot](docs/ai.md) | 用 `Ctrl/⌘ + J` 打开。 |
| [例行任务](docs/routine.md) | bot 在指定时间执行指示。 |
| [Artifact](docs/artifacts.md) | bot 制作的 HTML、Markdown 和组合单页。 |
| [终端](docs/terminal.md) | 在应用内的 WSL 或 zsh 中使用代理 CLI。 |
| [MCP 服务器](docs/mcp.md) | 通过每个代理的密钥授权查看和编辑任务。 |
| [插件](docs/plugins.md) | 只在批准的权限内运行的 WASM 插件。 |

### 同步

| 功能 | 简介 |
| --- | --- |
| [CalDAV](docs/caldav.md) | 任务双向同步。 |
| [Notion](docs/notion.md) | 数据库双向同步。 |
| [Redmine](docs/redmine.md) | 工单双向同步。 |
| [Backlog](docs/backlog.md) | 课题双向同步。 |
| [ClickUp](docs/clickup.md) | 列表双向同步。 |
| [Slack 列表](docs/slack.md) | 通过 Slack CLI 双向同步列表。 |
| [提醒事项](docs/reminders.md) | macOS 提醒事项和 Windows 通知。 |

### 数据

| 功能 | 简介 |
| --- | --- |
| [配置文件](docs/profiles.md) | 数据完全分开，可同时使用。 |
| [锁定](docs/lock.md) | 用系统通行密钥锁定，并在无操作时自动锁定。 |
| [导出与导入](docs/export.md) | 全部数据打包为一个 zip。 |
| [导入](docs/import.md) | 支持 Notion、Redmine、Backlog、ClickUp 和 Slack。 |
| [自动更新](docs/update.md) | 把应用替换为 GitHub 上的新版本。 |
| [开机启动](docs/startup.md) | 登录时启动。 |

## 安装

保证运行的版本如下。更早的版本也可能运行。

| 系统 | 版本 |
| --- | --- |
| macOS | 27.3.1 及以上 |
| Windows | Windows 11 26H2 及以上 |
| Linux | Ubuntu 26.04 LTS 及以上 |

在 macOS 和 Linux 上，在终端中执行以下命令。

```sh
curl -fsSL https://malakt-mahoz.ema0315.link/install.sh | sh
```

在 Windows 上，在 PowerShell 中执行以下命令。

```powershell
irm https://malakt-mahoz.ema0315.link/install.ps1 | iex
```

Windows 也可以用[最新发布](https://github.com/ema0315/malakt-mahoz/releases/latest)中的 msi 安装。

脚本从 GitHub Releases 下载最新版本，与同一发布中的 `SHA256SUMS` 核对后安装。再次执行即可替换为最新版本。[TUI](docs/tui.md) 用 `malakt` 启动。

| 系统 | 位置 |
| --- | --- |
| macOS | `/Applications/Malakt Mahoz.app`。无法写入时为 `~/Applications/Malakt Mahoz.app` |
| Windows | `%LOCALAPPDATA%\Programs\Malakt Mahoz\malakt-mahoz.exe` 和开始菜单快捷方式。该文件夹会添加到用户 PATH。 |
| Linux | `~/.local/bin/malakt-mahoz` 和应用菜单项 |

## 构建

使用 [mise](https://mise.jdx.dev/)。

```sh
mise install        # 安装 Rust
mise run dev        # 以开发模式启动
mise run start      # 启动发布版构建
mise run tui        # 启动 TUI
mise run build      # 构建 target/release/malakt-mahoz
mise run dist       # 构建分发用的 target/dist/malakt-mahoz
```

Ubuntu 需要以下库。

```sh
sudo apt-get install clang pkg-config libxcb1-dev libxkbcommon-dev libxkbcommon-x11-dev \
  libwayland-dev libvulkan-dev libfontconfig-dev libfreetype-dev libssl-dev libasound2-dev libzstd-dev \
  libwebkit2gtk-4.1-dev libgtk-3-dev
```

数据库位于系统数据文件夹的 `malakt-mahoz/data.sqlite3`。其他配置文件位于 `malakt-mahoz/profiles/<ID>/`。可以用 `MALAKT_MAHOZ_DB` 更改位置。
