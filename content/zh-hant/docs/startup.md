# 開機啟動

在“設定”›“通用”›“開機啟動”中設定。應用程式註冊到系統的以下位置。

![](images/startup-setting-2x.webp)

| 系統 | 註冊位置 |
| --- | --- |
| Windows | 登錄檔鍵 `HKCU\Software\Microsoft\Windows\CurrentVersion\Run` 的 `Malakt Mahoz` |
| macOS | `~/Library/LaunchAgents/io.github.ema0315.malakt-mahoz.plist`。用 `open -a` 開啟 `.app`。 |
| Linux | `~/.config/autostart/io.github.ema0315.malakt-mahoz.desktop` |

| 項目 | 行為 |
| --- | --- |
| [配置檔案](profiles.md) | 按配置檔案註冊。非預設配置檔案在 Windows 上註冊為 `Malakt Mahoz <ID>`，在 macOS 和 Linux 上註冊為 `io.github.ema0315.malakt-mahoz.<ID>`，帶 `--profile <ID>` 啟動。macOS 上用 `open -n` 以新程序開啟 `.app`。刪除配置檔案時註冊也刪除。 |
| 狀態 | 開關跟隨系統的註冊狀態。在工作管理員中停用後開關也變為關。 |
| 移動應用程式 | 從新位置啟動一次後重新註冊。 |
| macOS | 請先把應用程式移到“應用程式”。 |
