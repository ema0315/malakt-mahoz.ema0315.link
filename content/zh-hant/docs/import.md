# 匯入

匯入 Notion、Redmine、Backlog、ClickUp 的匯出檔案，以及 Slack 提醒和 Slack 清單。[Notion](notion.md)、[Redmine](redmine.md)、[Backlog](backlog.md)、[ClickUp](clickup.md)、[Slack 清單](slack.md)也可以同步。

## 行為

清單上方的匯入按鈕按內容判斷格式。選擇本應用程式的匯出 zip 時恢復其資料。

`import_tasks` 工具的 `source` 為 `file`、`slack_reminders`、`slack_list` 之一。

![](images/import-file-2x.webp)

一次匯入可以用 `Ctrl/⌘ + Z` 整體復原。

## 匯入來源

| 服務 | 匯出方式 | 來源 ID | URL |
| --- | --- | --- | --- |
| Notion | 在資料庫的“…”選單的“匯出”中選擇“Markdown & CSV”得到的 zip | 頁面 ID | `https://www.notion.so/<ID>` |
| Redmine | 工單清單的 CSV。包含說明和最新備註。 | 工單編號 | 有伺服器 URL 時為 `…/issues/<編號>` |
| Backlog | 搜尋結果“…”選單的 CSV | 課題鍵 | 有伺服器 URL 時為 `…/view/<鍵>` |
| ClickUp | 清單或表格“…”選單的“Export”。全部欄的 CSV | 任務 ID | `https://app.clickup.com/t/<ID>` |
| Slack 提醒 | 用 Slack CLI 的 `reminders.list` 讀取。 | 提醒 ID | 無 |
| Slack 清單 | 輸入清單 URL，用 `slackLists.items.list` 讀取。 | 條目 ID | 清單 URL 加 `?record_id=<ID>` |

| 項目 | 行為 |
| --- | --- |
| 範圍 | 標題、說明、狀態、優先順序、負責人、開始、截止日期、進度、父級、標籤、URL、評論。跟蹤器、類型和標記成為標籤。 |
| 狀態和優先順序 | 按英語和日語的標準名稱匹配。未知狀態為“未開始”，未知優先順序為“無”。 |
| 負責人 | 與工作區的負責人按名稱匹配，沒有時新增。 |
| 評論 | 記為匹配的負責人的評論。不匹配時在正文開頭寫入名字。 |
| 字元編碼 | UTF-8、UTF-16、CP932 的 Shift_JIS、EUC-JP |
| Notion | `A → B` 範圍成為開始和截止日期。zip 內的 Markdown 頁面成為說明。 |

## 重複與錯誤

匯入的任務保留來源 ID。再次匯入時計為已匯入。刪除的任務可以重新匯入。沒有打包進 zip 的 Notion CSV 按列內容生成 ID，因此修改過的列會成為新任務。來源 ID 也寫入匯出 zip 的 `data/import_origins.json`，在其他裝置上同樣能查重。日期或進度無效、標題為空等無法讀取的列，會全部顯示出來。

## Slack

需要與 [Slack 連結](ai.md)相同設定的 Slack CLI。

提醒需要 `reminders:read`。Slack 清單需要 `lists:read` 以及讀取負責人名稱用的 `users:read`，僅付費套餐可用。
