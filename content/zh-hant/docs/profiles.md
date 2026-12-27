# 配置檔案

所有資料按配置檔案分開。

開啟其他配置檔案時，bot 和正在執行的處理繼續進行。

只能刪除新增的設定檔案中當前以外的。刪除配置檔案時其資料全部刪除。

**此操作無法復原。**

## 儲存位置

| 項目 | 位置 |
| --- | --- |
| 配置檔案清單 | 系統資料資料夾的 `malakt-mahoz/profiles.json` |
| 預設資料 | `malakt-mahoz/data.sqlite3` |
| 其他配置檔案 | `malakt-mahoz/profiles/<ID>/data.sqlite3`。附件和瀏覽器資料也在同一位置。 |
| API 金鑰和權杖 | 系統鑰匙圈。預設為 `malakt-mahoz`，其他為 `malakt-mahoz.<ID>`。 |

## 命令列

| 項目 | 行為 |
| --- | --- |
| 啟動 | `malakt-mahoz --profile <ID>`。也可像 `malakt-mahoz --profile <ID> mcp` 這樣用於命令。 |
| 應用程式內終端 | 在其中執行的代理的 MCP 使用該視窗的設定檔案。 |
| MCP 設定 | 複製的註冊命令和 `mcp config` 輸出中包含 `MALAKT_MAHOZ_PROFILE`。 |
| 優先順序 | `--profile` 優先於從應用程式內終端繼承的 `MALAKT_MAHOZ_DB`。 |
| 資料位置 | 用 `MALAKT_MAHOZ_DATA` 可更改所有配置檔案的父資料夾。 |
