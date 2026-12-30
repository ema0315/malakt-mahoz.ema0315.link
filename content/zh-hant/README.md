# Malakt Mahoz

[![CI](https://github.com/ema0315/malakt-mahoz/actions/workflows/ci.yml/badge.svg?branch=main)](https://github.com/ema0315/malakt-mahoz/actions/workflows/ci.yml)
[![Release](https://img.shields.io/github/v/release/ema0315/malakt-mahoz)](https://github.com/ema0315/malakt-mahoz/releases/latest)
[![License](https://img.shields.io/github/license/ema0315/malakt-mahoz)](https://github.com/ema0315/malakt-mahoz/blob/main/LICENSE)
![Platform](https://img.shields.io/badge/platform-macOS%20%7C%20Windows%20%7C%20Linux-blue)

AI 時代的任務管理工具

<picture><source media="(prefers-color-scheme: dark)" srcset="docs/images/list-dark.webp"><img alt="任務清單" src="docs/images/list-light.webp"></picture>

<table>
<tr><td><img alt="終端版面板" src="docs/images/tui-panes.webp"></td><td><picture><source media="(prefers-color-scheme: dark)" srcset="docs/images/home-dark.webp"><img alt="主頁" src="docs/images/home-light.webp"></picture></td></tr>
<tr><td><img alt="終端版任務" src="docs/images/tui-task.webp"></td><td><picture><source media="(prefers-color-scheme: dark)" srcset="docs/images/detail-dark.webp"><img alt="任務詳情" src="docs/images/detail-light.webp"></picture></td></tr>
<tr><td><picture><source media="(prefers-color-scheme: dark)" srcset="docs/images/date-dark.webp"><img alt="日期輸入" src="docs/images/date-light.webp"></picture></td><td><picture><source media="(prefers-color-scheme: dark)" srcset="docs/images/panes-dark.webp"><img alt="面板" src="docs/images/panes-light.webp"></picture></td></tr>
<tr><td><img alt="終端版主頁" src="docs/images/tui-home.webp"></td><td><picture><source media="(prefers-color-scheme: dark)" srcset="docs/images/stats-dark.webp"><img alt="統計" src="docs/images/stats-light.webp"></picture></td></tr>
<tr><td><picture><source media="(prefers-color-scheme: dark)" srcset="docs/images/ai-dark.webp"><img alt="bot 與終端" src="docs/images/ai-light.webp"></picture></td><td><picture><source media="(prefers-color-scheme: dark)" srcset="docs/images/settings-dark.webp"><img alt="設定" src="docs/images/settings-light.webp"></picture></td></tr>
<tr><td align="center"><picture><source media="(prefers-color-scheme: dark)" srcset="docs/images/pomodoro-dark.webp"><img alt="番茄鐘" src="docs/images/pomodoro-light.webp" width="320"></picture></td></tr>
</table>

## 功能

### 任務

| 功能 | 簡介 |
| --- | --- |
| [工作區](docs/workspaces.md) | 可以巢狀。也可以建立不屬於任何工作區的任務。 |
| [任務](docs/tasks.md) | 狀態、優先順序、URL、開始與截止日期、進度、標籤、子任務、Markdown 說明、變更歷史。日期可以輸入“tomorrow”或“11/27 14:00”。 |
| [預估工時](docs/timing.md) | “1d3h”這樣的預估工時，以及耗時統計。 |
| [負責人](docs/tasks.md#負責人) | 只填名字即可登記。支援 RACI 角色和逐人完成。 |
| [評論](docs/comments.md) | Markdown、固定、提及、完成報告、審閱評論、附件。 |
| [附件](docs/tasks.md#附件) | 單個檔案上限 100 MB。超出的檔案會壓縮為 zip。 |
| [任務預設值](docs/workspaces.md#任務預設值) | 按工作區設定負責人、截止日期、優先順序、標籤和說明範本。 |
| [重複](docs/repeat.md) | 從每天到每年的週期。每次生成下一輪時可執行給 AI 的指示。 |
| [排程任務](docs/schedule.md) | 在指定時間用範本建立新任務。 |
| [完成工單](docs/tickets.md) | 從命令列完成任務。 |

### 介面

| 功能 | 簡介 |
| --- | --- |
| [清單](docs/list.md) | 包含評論和附件的搜尋、篩選、排序、批次修改。 |
| [主頁](docs/list.md#主頁) | 30 天內到期的任務和已過期的任務。 |
| [面板](docs/panes.md) | 分割畫面，將版面配置儲存為預設。 |
| [視窗](docs/panes.md#視窗) | 用 `Ctrl/⌘ + Shift + N` 開啟。任何視窗都可以置頂。 |
| [自訂](docs/customize.md) | 13 種主題、版面配置、密度、背景、字型、顏色。 |
| [通知](docs/notices.md) | 截止日期、完成報告、計時器和番茄鐘結束。 |
| [番茄鐘](docs/pomodoro.md) | 把工作時間記錄到任務上的工作與休息計時器。 |
| [計時器](docs/pomodoro.md#計時器輸入) | 倒數計時和秒錶。 |

### AI

| 功能 | 簡介 |
| --- | --- |
| [bot](docs/ai.md) | 用 `Ctrl/⌘ + J` 開啟。 |
| [例行任務](docs/routine.md) | bot 在指定時間執行指示。 |
| [Artifact](docs/artifacts.md) | bot 製作的 HTML、Markdown 和組合單頁。 |
| [終端](docs/terminal.md) | 在應用程式內的 WSL 或 zsh 中使用代理 CLI。 |
| [MCP 伺服器](docs/mcp.md) | 透過每個代理的金鑰授權檢視和編輯任務。 |
| [外掛](docs/plugins.md) | 只在批准的權限內執行的 WASM 外掛。 |

### 同步

| 功能 | 簡介 |
| --- | --- |
| [CalDAV](docs/caldav.md) | 任務雙向同步。 |
| [Notion](docs/notion.md) | 資料庫雙向同步。 |
| [Redmine](docs/redmine.md) | 工單雙向同步。 |
| [Backlog](docs/backlog.md) | 課題雙向同步。 |
| [ClickUp](docs/clickup.md) | 清單雙向同步。 |
| [Slack 清單](docs/slack.md) | 透過 Slack CLI 雙向同步清單。 |
| [提醒事項](docs/reminders.md) | macOS 提醒事項和 Windows 通知。 |

### 資料

| 功能 | 簡介 |
| --- | --- |
| [配置檔案](docs/profiles.md) | 資料完全分開，可同時使用。 |
| [鎖定](docs/lock.md) | 用系統通行金鑰鎖定，並在無操作時自動鎖定。 |
| [匯出與匯入](docs/export.md) | 全部資料打包為一個 zip。 |
| [匯入](docs/import.md) | 支援 Notion、Redmine、Backlog、ClickUp 和 Slack。 |
| [自動更新](docs/update.md) | 把應用程式替換為 GitHub 上的新版本。 |
| [開機啟動](docs/startup.md) | 登入時啟動。 |

## 安裝

保證執行的版本如下。更早的版本也可能執行。

| 系統 | 版本 |
| --- | --- |
| macOS | 27.3.1 及以上 |
| Windows | Windows 11 26H2 及以上 |
| Linux | Ubuntu 26.04 LTS 及以上 |

在 macOS 和 Linux 上，在終端中執行以下命令。

```sh
curl -fsSL https://malakt-mahoz.ema0315.link/install.sh | sh
```

在 Windows 上，在 PowerShell 中執行以下命令。

```powershell
irm https://malakt-mahoz.ema0315.link/install.ps1 | iex
```

Windows 也可以用[最新釋出](https://github.com/ema0315/malakt-mahoz/releases/latest)中的 msi 安裝。

指令碼從 GitHub Releases 下載最新版本，與同一釋出中的 `SHA256SUMS` 核對後安裝。再次執行即可替換為最新版本。[TUI](docs/tui.md) 用 `malakt` 啟動。

| 系統 | 位置 |
| --- | --- |
| macOS | `/Applications/Malakt Mahoz.app`。無法寫入時為 `~/Applications/Malakt Mahoz.app` |
| Windows | `%LOCALAPPDATA%\Programs\Malakt Mahoz\malakt-mahoz.exe` 和開始選單快捷方式。該資料夾會新增到使用者 PATH。 |
| Linux | `~/.local/bin/malakt-mahoz` 和應用程式選單項 |

## 建置

使用 [mise](https://mise.jdx.dev/)。

```sh
mise install        # 安裝 Rust
mise run dev        # 以開發模式啟動
mise run start      # 啟動釋出版建置
mise run tui        # 啟動 TUI
mise run build      # 建置 target/release/malakt-mahoz
mise run dist       # 建置分發用的 target/dist/malakt-mahoz
```

Ubuntu 需要以下庫。

```sh
sudo apt-get install clang pkg-config libxcb1-dev libxkbcommon-dev libxkbcommon-x11-dev \
  libwayland-dev libvulkan-dev libfontconfig-dev libfreetype-dev libssl-dev libasound2-dev libzstd-dev \
  libwebkit2gtk-4.1-dev libgtk-3-dev
```

資料庫位於系統資料資料夾的 `malakt-mahoz/data.sqlite3`。其他配置檔案位於 `malakt-mahoz/profiles/<ID>/`。可以用 `MALAKT_MAHOZ_DB` 更改位置。
