# 导入

导入 Notion、Redmine、Backlog、ClickUp 的导出文件，以及 Slack 提醒和 Slack 列表。[Notion](notion.md)、[Redmine](redmine.md)、[Backlog](backlog.md)、[ClickUp](clickup.md)、[Slack 列表](slack.md)也可以同步。

## 行为

列表上方的导入按钮按内容判断格式。选择本应用的导出 zip 时恢复其数据。

`import_tasks` 工具的 `source` 为 `file`、`slack_reminders`、`slack_list` 之一。

![](images/import-file-2x.webp)

一次导入可以用 `Ctrl/⌘ + Z` 整体撤销。

## 导入来源

| 服务 | 导出方式 | 来源 ID | URL |
| --- | --- | --- | --- |
| Notion | 在数据库的“…”菜单的“导出”中选择“Markdown & CSV”得到的 zip | 页面 ID | `https://www.notion.so/<ID>` |
| Redmine | 工单列表的 CSV。包含说明和最新备注。 | 工单编号 | 有服务器 URL 时为 `…/issues/<编号>` |
| Backlog | 搜索结果“…”菜单的 CSV | 课题键 | 有服务器 URL 时为 `…/view/<键>` |
| ClickUp | 列表或表格“…”菜单的“Export”。全部列的 CSV | 任务 ID | `https://app.clickup.com/t/<ID>` |
| Slack 提醒 | 用 Slack CLI 的 `reminders.list` 读取。 | 提醒 ID | 无 |
| Slack 列表 | 输入列表 URL，用 `slackLists.items.list` 读取。 | 条目 ID | 列表 URL 加 `?record_id=<ID>` |

| 项目 | 行为 |
| --- | --- |
| 范围 | 标题、说明、状态、优先级、负责人、开始、截止日期、进展、父级、标签、URL、评论。跟踪器、类型和标记成为标签。 |
| 状态和优先级 | 按英语和日语的标准名称匹配。未知状态为“未开始”，未知优先级为“无”。 |
| 负责人 | 与工作区的负责人按名称匹配，没有时添加。 |
| 评论 | 记为匹配的负责人的评论。不匹配时在正文开头写入名字。 |
| 字符编码 | UTF-8、UTF-16、CP932 的 Shift_JIS、EUC-JP |
| Notion | `A → B` 范围成为开始和截止日期。zip 内的 Markdown 页面成为说明。 |

## 重复与错误

导入的任务保留来源 ID。再次导入时计为已导入。删除的任务可以重新导入。没有打包进 zip 的 Notion CSV 按行内容生成 ID，因此修改过的行会成为新任务。来源 ID 也写入导出 zip 的 `data/import_origins.json`，在其他设备上同样能查重。日期或进展无效、标题为空等无法读取的行，会全部显示出来。

## Slack

需要与 [Slack 链接](ai.md)相同设置的 Slack CLI。

提醒需要 `reminders:read`。Slack 列表需要 `lists:read` 以及读取负责人名称用的 `users:read`，仅付费套餐可用。
