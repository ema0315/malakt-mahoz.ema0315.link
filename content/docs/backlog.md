# Backlog Sync

Syncs Backlog projects with workspaces both ways. Connect in “Settings” › “Integrations and sync” › “Add integration”. For a one-time copy, use [import](import.md).

![](images/backlog-form-2x.webp)

## Connect

| Step | Action |
| --- | --- |
| 1 | In Backlog, issue an API key in “Personal Settings” › “API” and copy it. |
| 2 | Enter a space URL like `bbjl7a6u.backlog.jp` or `bbjl7a6u.backlog.com` in “Server” and the key in “API key”. It is stored in the OS keychain. |

Active projects can be synced.

App changes are sent after a short wait. Backlog is checked every minute. Disconnecting works like [CalDAV](caldav.md).

## Fields

One issue is one task.

| App | Backlog |
| --- | --- |
| Title | Summary |
| Description | Description |
| Status | Status. “完了” is done, or canceled with the resolutions “対応しない”, “無効”, “重複”, “再現しない”. The first status is not started. Others are in progress. |
| Priority | High, normal, low |
| Start, due | Start date, due date |
| Estimate | Estimated hours |
| Parent | Parent issue |
| Assignee | Assignee |
| Labels | Categories |
| URL | Issue URL |

| Topic | Behavior |
| --- | --- |
| Sending status | Not started is the first status, in progress “処理中”, done and canceled “完了”. Without “処理中”, the second status. Canceled sets “対応しない”, and canceled back to done sets “対応済み”. |
| New tasks | Created with the first issue type, then the status is set. If that fails, the issue is deleted and the error shown. |
| Assignees | One. Others and non-members stay in the app only. |
| Categories | Missing ones stay as app labels. |
| Progress | App only |
| Dates and hours | Backlog keeps days and hours. A due time or “1 day” estimate stays in app form while the day and length match. |
| No priority | Normal in Backlog, unset in the app |
| Deleting | A task deleted in the app leaves the issue. Issues deleted or moved in Backlog disappear from the app. A task moved out of the synced workspace deletes the issue, which needs delete rights. **This action cannot be undone.** |
| Conflicts | Backlog wins and you are notified. The app value stays in the history. |
