# 匯出格式

![](images/export-button-2x.webp)

```
manifest.json               格式名稱、版本、數量
data/workspaces.json
data/people.json
data/tasks.json
data/comments.json
data/changes.json
data/task_defaults.json     按工作區的新任務預設值
data/attachments.json       附件名稱和大小
data/repeats.json           任務重複和給 AI 的指示
data/schedules.json         排程任務範本和下次時刻
data/catch_rules.json       外部通知規則
data/schedule_files.json    範本的附件名。內容儲存在 files/
data/routines.json          bot 例行任務。bot、時刻、指示、下次時刻
data/work_logs.json         番茄鐘記錄的工作
data/artifacts.json         Artifact 的標題和內容
data/import_origins.json    用於查重的匯入任務來源
files/<SHA-256>             附件內容。相同內容只儲存一份
```

| 規則 | 詳情 |
| --- | --- |
| 檔名 | ASCII |
| 文字 | 不帶 BOM 的 UTF-8 JSON。字串為 NFC，換行為 LF。 |
| 讀取 | 也接受 BOM、CRLF、NFD，並做規範化。 |
| 匯入 | 在一個事務中進行，失敗時恢復到匯入前的狀態。附件只匯入雜湊和大小一致的檔案。 |
| 不包含 | 通知、完成工單、重複任務的 AI 待處理佇列、外部通知待處理佇列、[CalDAV](caldav.md) 帳戶和同步記錄 |
