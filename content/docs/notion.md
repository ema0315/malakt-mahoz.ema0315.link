# Notion Sync

In “Settings” › “Integrations and sync”, press “Add integration”, pick “Notion” and set “Method” to “Sync” to sync Notion databases with workspaces both ways. “Import from file” is a one-time [import](import.md).

![](images/notion-form-2x.webp)

## Connect

| Step | Action |
| --- | --- |
| 1 | Create an internal integration in [Notion integrations](https://www.notion.so/profile/integrations) and copy the secret starting with `ntn_`. |
| 2 | Open each database to sync and connect the integration from “接続” in the top right “…” menu. |
| 3 | Enter the secret in “Token” and press “Next” or Enter. The token goes to the OS keychain, never to the database or exports. |
| 4 | Connected databases appear. Check the ones to sync and press “Add”. Each becomes a subworkspace named after the database under a workspace named Notion and the Notion workspace name. |

As with CalDAV, local changes are sent after a short wait and Notion is checked every minute. Reconnecting, pausing and removing work like [CalDAV accounts](caldav.md).

## Fields

One page in the database is one task. Properties are matched by type and name, ignoring case, spaces, `_` and `-`.

| App | Notion property |
| --- | --- |
| Title | Title |
| Status | Status, split into not started, in progress and done by group. A done option with a cancel name is canceled. Without a status, a done checkbox or a status select. |
| Due, start | A date with a due name, or the only other date. A date with a start name is the start. |
| Assignees | People with an assignee name, matched by email |
| Priority | Select with a priority name, options split into high, normal and low by name |
| Labels | Multi-select with a label name |
| Description | Text with a description name |
| Progress | Number with a progress name, 0 to 100% for percent format |
| Parent | Relation to the same database with a parent name |
| URL | Page URL |

| Kind | Property names |
| --- | --- |
| Status | Status, ステータス, 状態, 進捗状況 |
| Done | Done, Completed, Complete, 完了, 済, 済み, Checkbox |
| Due | Due, Due date, Deadline, 期限, 期日, 締め切り, 締切, Date, 日付, 日時 |
| Start | Start, Start date, 開始, 開始日 |
| Assignee | Assignee, Assignees, Assign, Owner, 担当, 担当者 |
| Priority | Priority, 優先度, 重要度 |
| Labels | Tags, Tag, タグ, カテゴリ, カテゴリー, Category, Labels, ラベル |
| Description | Description, 説明, Notes, Note, メモ, 詳細, 内容 |
| Progress | Progress, 進捗, 進捗率, Percent |
| Parent | Parent item, Parent, Parent task, 親, 親タスク, 親アイテム |
| Cancel | Names with 中止, キャンセル, 取り下げ, 却下, cancel or won't |

| Topic | Behavior |
| --- | --- |
| Missing properties | Not sent. The estimate, and the description without its property, stay in the app. Page bodies do not sync. |
| Assignees | Only people with the same email in the Notion workspace. Others stay in the app only. |
| Missing options | A status or priority without a matching option shows an error. |
| Deleting | A task deleted in the app leaves the page and is not imported again. A task moved out of the synced workspace sends the page to the trash. Pages deleted in Notion disappear from the app. |
| Conflicts | Notion wins and you are notified. The app value stays in the history. |
| Rate limit | A 429 response is retried after a wait. |
