# 导出格式

![](images/export-button-2x.webp)

```
manifest.json               格式名称、版本、数量
data/workspaces.json
data/people.json
data/tasks.json
data/comments.json
data/changes.json
data/task_defaults.json     按工作区的新任务默认值
data/attachments.json       附件名称和大小
data/repeats.json           任务重复和给 AI 的指示
data/schedules.json         定时任务模板和下次时刻
data/catch_rules.json       外部通知规则
data/schedule_files.json    模板的附件名。内容保存在 files/
data/routines.json          bot 例行任务。bot、时刻、指示、下次时刻
data/work_logs.json         番茄钟记录的工作
data/artifacts.json         Artifact 的标题和内容
data/import_origins.json    用于查重的导入任务来源
files/<SHA-256>             附件内容。相同内容只保存一份
```

| 规则 | 详情 |
| --- | --- |
| 文件名 | ASCII |
| 文本 | 不带 BOM 的 UTF-8 JSON。字符串为 NFC，换行为 LF。 |
| 读取 | 也接受 BOM、CRLF、NFD，并做规范化。 |
| 导入 | 在一个事务中进行，失败时恢复到导入前的状态。附件只导入哈希和大小一致的文件。 |
| 不包含 | 通知、完成工单、重复任务的 AI 待处理队列、外部通知待处理队列、[CalDAV](caldav.md) 账户和同步记录 |
