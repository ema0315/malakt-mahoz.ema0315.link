# Malakt Mahoz

[![CI](https://github.com/ema0315/malakt-mahoz/actions/workflows/ci.yml/badge.svg?branch=main)](https://github.com/ema0315/malakt-mahoz/actions/workflows/ci.yml)
[![Release](https://img.shields.io/github/v/release/ema0315/malakt-mahoz)](https://github.com/ema0315/malakt-mahoz/releases/latest)
[![License](https://img.shields.io/github/license/ema0315/malakt-mahoz)](https://github.com/ema0315/malakt-mahoz/blob/main/LICENSE)
![Platform](https://img.shields.io/badge/platform-macOS%20%7C%20Windows%20%7C%20Linux-blue)

AI時代のタスク管理ツール

<picture><source media="(prefers-color-scheme: dark)" srcset="docs/images/list-dark.webp"><img alt="タスクの一覧" src="docs/images/list-light.webp"></picture>

<table>
<tr><td><img alt="ターミナル版のペイン" src="docs/images/tui-panes.webp"></td><td><picture><source media="(prefers-color-scheme: dark)" srcset="docs/images/home-dark.webp"><img alt="ホーム" src="docs/images/home-light.webp"></picture></td></tr>
<tr><td><img alt="ターミナル版のタスク" src="docs/images/tui-task.webp"></td><td><picture><source media="(prefers-color-scheme: dark)" srcset="docs/images/detail-dark.webp"><img alt="タスクの詳細" src="docs/images/detail-light.webp"></picture></td></tr>
<tr><td><picture><source media="(prefers-color-scheme: dark)" srcset="docs/images/date-dark.webp"><img alt="日付の入力" src="docs/images/date-light.webp"></picture></td><td><picture><source media="(prefers-color-scheme: dark)" srcset="docs/images/panes-dark.webp"><img alt="ペイン" src="docs/images/panes-light.webp"></picture></td></tr>
<tr><td><img alt="ターミナル版のホーム" src="docs/images/tui-home.webp"></td><td><picture><source media="(prefers-color-scheme: dark)" srcset="docs/images/stats-dark.webp"><img alt="統計" src="docs/images/stats-light.webp"></picture></td></tr>
<tr><td><picture><source media="(prefers-color-scheme: dark)" srcset="docs/images/ai-dark.webp"><img alt="bot とターミナル" src="docs/images/ai-light.webp"></picture></td><td><picture><source media="(prefers-color-scheme: dark)" srcset="docs/images/settings-dark.webp"><img alt="設定" src="docs/images/settings-light.webp"></picture></td></tr>
<tr><td align="center"><picture><source media="(prefers-color-scheme: dark)" srcset="docs/images/pomodoro-dark.webp"><img alt="ポモドーロ" src="docs/images/pomodoro-light.webp" width="320"></picture></td></tr>
</table>

## 機能

### タスク

| 機能 | 概要 |
| --- | --- |
| [ワークスペース](docs/workspaces.md) | 入れ子にできます。ワークスペースに入れないタスクも作れます。 |
| [タスク](docs/tasks.md) | 状態、優先度、URL、開始と期限、進捗、ラベル、サブタスク、Markdown の説明、変更履歴。日付は「明日」や「11/27 14時」のように入力できます。 |
| [予想工数](docs/timing.md) | 「1日3時間」のような予想工数と、所要時間の統計。 |
| [担当者](docs/tasks.md#担当者) | 名前だけで登録できます。RACI の役割と、1 人ずつの完了に対応します。 |
| [コメント](docs/comments.md) | Markdown、ピン留め、メンション、完了報告、レビューコメント、添付。 |
| [添付ファイル](docs/tasks.md#添付ファイル) | 1 ファイル 100 MB まで。超えるファイルは zip に圧縮します。 |
| [タスクの既定値](docs/workspaces.md#タスクの既定値) | 担当者、期限、優先度、ラベル、説明のテンプレートをワークスペースごとに設定します。 |
| [繰り返し](docs/repeat.md) | 毎日から毎年までの周期。次の回ごとに AI への指示を実行できます。 |
| [定時タスク](docs/schedule.md) | 決まった時刻にテンプレートから新しいタスクを作ります。 |
| [完了チケット](docs/tickets.md) | コマンドラインからタスクを完了にします。 |

### 画面

| 機能 | 概要 |
| --- | --- |
| [一覧](docs/list.md) | コメントと添付も対象の検索、絞り込み、並べ替え、一括変更。 |
| [ホーム](docs/list.md#ホーム) | 期限が 30 日以内のタスクと、期限が過ぎたタスク。 |
| [ペイン](docs/panes.md) | 画面を分割し、配置をプリセットとして保存します。 |
| [ウィンドウ](docs/panes.md#ウィンドウ) | `Ctrl/⌘ + Shift + N` で開きます。どのウィンドウも常に最前面に表示できます。 |
| [カスタマイズ](docs/customize.md) | 13 種類のテーマ、レイアウト、密度、背景、フォント、色。 |
| [通知](docs/notices.md) | 期限、完了報告、タイマーとポモドーロの終了。 |
| [ポモドーロ](docs/pomodoro.md) | 作業時間をタスクに記録する、作業と休憩のタイマー。 |
| [タイマー](docs/pomodoro.md#タイマーの入力) | カウントダウンとストップウォッチ。 |

### AI

| 機能 | 概要 |
| --- | --- |
| [bot](docs/ai.md) | `Ctrl/⌘ + J` で開きます。 |
| [ルーティン](docs/routine.md) | 決まった時刻に bot が指示を実行します。 |
| [アーティファクト](docs/artifacts.md) | bot が作る HTML、Markdown、組み合わせの 1 枚のページ。 |
| [ターミナル](docs/terminal.md) | アプリ内の WSL や zsh で、エージェントの CLI を使えます。 |
| [MCP サーバー](docs/mcp.md) | エージェントごとのキーで、タスクの参照と編集を許可します。 |
| [プラグイン](docs/plugins.md) | 承認した権限だけで動く WASM プラグイン。 |

### 同期

| 機能 | 概要 |
| --- | --- |
| [CalDAV](docs/caldav.md) | タスクの双方向同期。 |
| [Notion](docs/notion.md) | データベースの双方向同期。 |
| [Redmine](docs/redmine.md) | チケットの双方向同期。 |
| [Backlog](docs/backlog.md) | 課題の双方向同期。 |
| [ClickUp](docs/clickup.md) | リストの双方向同期。 |
| [Slack リスト](docs/slack.md) | Slack CLI を使ったリストの双方向同期。 |
| [リマインダー](docs/reminders.md) | macOS のリマインダーと Windows の通知。 |

### データ

| 機能 | 概要 |
| --- | --- |
| [プロファイル](docs/profiles.md) | データを完全に分けて同時に使えます。 |
| [ロック](docs/lock.md) | OS のパスキーによるロックと、操作がないときの自動ロック。 |
| [エクスポートとインポート](docs/export.md) | 全データを 1 つの zip にまとめます。 |
| [取り込み](docs/import.md) | Notion、Redmine、Backlog、ClickUp、Slack に対応します。 |
| [自動アップデート](docs/update.md) | GitHub の新しいリリースにアプリを置き換えます。 |
| [スタートアップ](docs/startup.md) | ログイン時に起動します。 |

## インストール

動作を保証するのは次のバージョンです。古い OS でも動くことがあります。

| OS | バージョン |
| --- | --- |
| macOS | 27.3.1 以降 |
| Windows | Windows 11 26H2 以降 |
| Linux | Ubuntu 26.04 LTS 以降 |

macOS と Linux では、ターミナルで次のコマンドを実行します。

```sh
curl -fsSL https://malakt-mahoz.ema0315.link/install.sh | sh
```

Windows では、PowerShell で次のコマンドを実行します。

```powershell
irm https://malakt-mahoz.ema0315.link/install.ps1 | iex
```

Windows では、[最新のリリース](https://github.com/ema0315/malakt-mahoz/releases/latest)の msi からもインストールできます。

スクリプトは GitHub Releases から最新バージョンをダウンロードし、同じリリースの `SHA256SUMS` と照合してからインストールします。もう一度実行すると、最新バージョンに置き換わります。[TUI](docs/tui.md) は `malakt` で起動します。

| OS | 場所 |
| --- | --- |
| macOS | `/Applications/Malakt Mahoz.app`。書き込めない場合は `~/Applications/Malakt Mahoz.app` |
| Windows | `%LOCALAPPDATA%\Programs\Malakt Mahoz\malakt-mahoz.exe` とスタートメニューのショートカット。フォルダーはユーザーの PATH に追加されます。 |
| Linux | `~/.local/bin/malakt-mahoz` とアプリメニューの項目 |

## ビルド

[mise](https://mise.jdx.dev/) を使います。

```sh
mise install        # Rust をインストール
mise run dev        # 開発用に起動
mise run start      # リリースビルドを起動
mise run tui        # TUI を起動
mise run build      # target/release/malakt-mahoz をビルド
mise run dist       # 配布用の target/dist/malakt-mahoz をビルド
```

Ubuntu では次のライブラリが必要です。

```sh
sudo apt-get install clang pkg-config libxcb1-dev libxkbcommon-dev libxkbcommon-x11-dev \
  libwayland-dev libvulkan-dev libfontconfig-dev libfreetype-dev libssl-dev libasound2-dev libzstd-dev \
  libwebkit2gtk-4.1-dev libgtk-3-dev
```

データベースは OS のデータフォルダーの `malakt-mahoz/data.sqlite3` です。ほかのプロファイルは `malakt-mahoz/profiles/<ID>/` にあります。`MALAKT_MAHOZ_DB` で場所を変更できます。
