# 終端

## Shell

![](images/terminal-open-2x.webp)

| 系統 | Shell |
| --- | --- |
| Windows | WSL 發行版、PowerShell、Windows PowerShell、命令提示符。優先 WSL，沒有時用 PowerShell。 |
| macOS、Linux | `$SHELL` 的登入 Shell 和 `/etc/shells` 中的 Shell。macOS 是 zsh。 |

## 從任務開啟

從任務詳情開啟的終端在工作區設定的“終端資料夾”中啟動。沒有設定時在家目錄啟動。`MALAKT_TASK_ID`、`MALAKT_TASK_TITLE`、`MALAKT_WORKSPACE` 中是任務 ID、標題和工作區名。

## MCP

開啟終端時，向該 Shell 的 Claude Code 和 Cursor 註冊應用程式的 [MCP 伺服器](mcp.md)。

| 項目 | 行為 |
| --- | --- |
| Claude Code | 與 `claude mcp add --scope user` 相同。需要 `claude`。 |
| Cursor | 追加到 `~/.cursor/mcp.json`。需要 `~/.cursor`。 |
| 移動應用程式 | 下次開啟終端時重新註冊。 |
| WSL | 放置 `~/.malakt-mahoz/bin/malakt-mahoz` 並註冊。它啟動 `/mnt/c/...` 中的 Windows 應用程式。代理退出 1 秒後用 `taskkill.exe` 停止 Windows 的 MCP 伺服器。中斷時立即停止。有 `~/.local/bin` 時也在那裡放一個名為 `malakt-mahoz` 的副本。 |
| 命令 | WSL 以外可用 `malakt-mahoz` 呼叫應用程式。 |

## 字型

逐字使用設定中“等寬字型”清單裡第一個包含該字元的字型。內建 JetBrainsMono Nerd Font Mono。

## 快捷鍵

在終端中，`Ctrl + C`、`Esc`、`Ctrl + L` 這類按鍵先發給程式，再輪到應用程式快捷鍵。`Shift + Enter` 作為換行送達。

| 按鍵 | 行為 | macOS |
| --- | --- | --- |
| `Ctrl + Shift + T` | 新終端 | `⌘ + T` |
| `Ctrl + Shift + W` | 關閉分頁 | `⌘ + W` |
| `Ctrl + Tab`、`Ctrl + Shift + Tab` | 下一個、上一個分頁 | |
| `Ctrl + Alt + 1〜9` | 對應編號的分頁。9 為最後一個 | `⌘ + 1〜9` |
| `F11` | 全螢幕 | `⌃ + ⌘ + F` |

## 瀏覽器分頁快捷鍵

macOS 上用 `⌘` 代替 `Ctrl`。

| 按鍵 | 行為 |
| --- | --- |
| `Ctrl + R`、`F5` | 重新載入 |
| `Alt + ←`、`Alt + →` | 後退、前進。macOS 為 `⌘ + [`、`⌘ + ]`。 |
| `Ctrl + L`、`Alt + D`、`F6` | URL 欄 |
| `Ctrl + T` | 新分頁 |
| `Ctrl + W` | 關閉 |
| `Ctrl + Shift + T` | 重新開啟關閉的分頁 |
| `Ctrl + Tab`、`Ctrl + 1〜9` | 切換分頁 |
| `Ctrl + F` | 頁內查詢。`Enter` 和 `F3` 下一個，`Shift + Enter` 上一個，`Esc` 關閉。 |
| `Ctrl + P` | 列印、儲存為 PDF |
| `Ctrl + J` | 下載。macOS 為 `⌥ + ⌘ + L`。瀏覽器以外用 `Ctrl + J` 開啟 bot。 |
| `F11` | 全螢幕 |

用 `Ctrl + ?`、`Ctrl + /`、`F1` 開啟快捷鍵清單。macOS 為 `⌘ + ?`。終端中 `Ctrl + /` 和 `F1` 發給程式。

## 下載與 PDF

下載的檔案進入系統下載資料夾。有同名檔案時確認儲存位置和名稱。

| 項目 | 行為 |
| --- | --- |
| 列印設定 | 每張頁數可在 Windows 和 Linux 上設定，頁首頁尾可在 macOS 和 Windows 上設定。 |
| PDF 字型 | 嵌入 PDF。有無法嵌入的字型時刪除已儲存的 PDF，並在清單中以失敗顯示字型名。 |
| 儲存位置 | 在“設定”›“通用”›“資料”的“下載儲存位置”中更改。開啟“每次詢問儲存位置”後，取消確認的檔案留在原處。 |
| “日期資料夾” | `yyyy`、`yy`、`mm`、`dd` 是日期，`/` 表示巢狀，`'…'` 表示文字本身。也適用於 PDF。 |
| 下載清單 | 刪除條目後檔案保留。 |

## 複製與貼上

`Ctrl + Shift + C` 複製，`Ctrl + Shift + V` 或 `Shift + Insert` 貼上。macOS 用 `⌘ + C` 和 `⌘ + V`。Windows 和 Linux 上選中文字時 `Ctrl + C` 也能複製。Windows 上 `Ctrl + V` 也能貼上。

在支援滑鼠的程式中選擇文字時，按住 `Shift` 操作。

## 連結

按住 `Ctrl` 點選用預設瀏覽器開啟。macOS 用 `⌘`。支援 `http://` 和 `https://`。

## 捲動回看

用滾輪或 `Shift + PageUp / PageDown` 可回看 5,000 行。輸出儲存在記憶體中。

## 結束

| 事件 | 結果 |
| --- | --- |
| 失敗 | 保留顯示輸出和結束代碼。 |
| 啟動後立即失敗 | 在 2、4、8 秒後重新啟動，最多 3 次。 |
| 關閉分頁 | 執行中的終端移到後台繼續執行。用分頁右鍵選單的“退出”結束。 |
| 退出應用程式 | 結束所有 Shell 及其中的程式。 |
