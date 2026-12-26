# Slack List Sync

Syncs Slack lists with workspaces both ways. Connect in “Settings” › “Integrations and sync” › “Add integration”. For a one-time copy, use [import](import.md).

![](images/slack-form-2x.webp)

## Connect

Requires the Slack CLI, set up as for [Slack links](ai.md).

The token needs `lists:read`, `lists:write` and `users:read`, plus `users:read.email` to match assignees by email. Slack lists exist only on paid plans.

| Step | Action |
| --- | --- |
| 1 | Open the list in Slack and copy its `https://….slack.com/lists/…` URL with “Copy link”. |
| 2 | Enter the URL in “List”. Separate several URLs with spaces. |

Slack has no API that returns all lists, so later lists are also added by URL.

App changes are sent after a short wait. Slack is checked every minute. Disconnecting works like [CalDAV](caldav.md).

## Fields

One item is one task. Columns are matched by type and by words in the name, ignoring case.

| Kind | Words |
| --- | --- |
| Description | description, note, 説明, メモ, 詳細, 内容 |
| Status | status, 状態, ステータス, 進捗 |
| Priority | priority, 優先 |
| Start | start, 開始 |
| Labels | tag, タグ, カテゴリ, category, label, ラベル |

| App | Slack list |
| --- | --- |
| Title | Leftmost name column |
| Description | Text column with a description name, else the first text column |
| Status | Done check of the ToDo column and a select with a status name. Checked is done, or canceled with a cancel option. Unchecked reads the option, with in progress names as in progress. |
| Priority | Select with a priority name. High and 高 high, Medium and 中 normal, Low and 低 low. |
| Start | Date column with a start name |
| Due | Due of the ToDo column, or a date column that is not the start |
| Assignees | Assignee of the ToDo column or a people column, matched by email when readable |
| Labels | Select with a label name |
| URL | List URL with `?record_id=<ID>` |

| Topic | Behavior |
| --- | --- |
| Sending status | Done and canceled check the item and pick the matching option. Without in progress or cancel options, not started and done options are used and the app keeps its status. |
| Dates | Days only. A due time stays in the app while the day matches. |
| Assignees | Slack users only. Others stay in the app only. |
| Labels | Missing options stay as app labels. Add options in Slack. |
| Not synced | Fields without a column, progress, estimate and parent |
| Deleting | A task deleted in the app leaves the item and is not imported again. A task moved out of the synced workspace deletes the item. Items deleted in Slack disappear from the app. |
| Conflicts | Slack wins and you are notified. The app value stays in the history. |
