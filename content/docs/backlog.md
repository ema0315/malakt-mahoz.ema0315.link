# Backlog Sync

In “Settings” › “Integrations and sync”, press “Add integration”, pick “Backlog” and set “Method” to “Sync” to sync Backlog projects with workspaces both ways. “Import from file” is a one-time [import](import.md).

![](images/backlog-form-2x.webp)

## Connect

| Step | Action |
| --- | --- |
| 1 | In Backlog, issue an API key in “個人設定” › “API” and copy it. |
| 2 | Enter the space URL in “Server” and the key in “API key”, then press “Next” or Enter. The space URL looks like `bbjl7a6u.backlog.jp` or `bbjl7a6u.backlog.com`. The key goes to the OS keychain, never to the database or exports. |
| 3 | Your projects appear, archived ones left out. Check the ones to sync and press “Add”. Each becomes a subworkspace named after the project under the account workspace. |

As with CalDAV, local changes are sent after a short wait and Backlog is checked every minute. Reconnecting, pausing and removing work like [CalDAV accounts](caldav.md).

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
| Progress | Not synced |
| Dates and hours | Backlog keeps days and hours. A due time or “1 day” estimate stays in app form while the day and length match. |
| No priority | Normal in Backlog, unset in the app |
| Deleting | A task deleted in the app leaves the issue and is not imported again. A task moved out of the synced workspace deletes the issue, which needs delete rights. Issues deleted or moved in Backlog disappear from the app. |
| Conflicts | Backlog wins and you are notified. The app value stays in the history. |
