# Redmine Sync

In “Settings” › “Integrations and sync”, press “Add integration”, pick “Redmine” and set “Method” to “Sync” to sync Redmine projects with workspaces both ways. “Import from file” is a one-time [import](import.md).

![](images/redmine-form-2x.webp)

## Connect

| Step | Action |
| --- | --- |
| 1 | A Redmine admin turns on the REST web service in “管理” › “設定” › “API”. |
| 2 | In “個人設定”, show and copy the API access key. |
| 3 | Enter the Redmine URL in “Server” and the key in “API key”, then press “Next” or Enter. The URL looks like `redmine.ij8nrifm.example` or `https://ij8nrifm.example/redmine`. The key goes to the OS keychain, never to the database or exports. |
| 4 | Visible projects appear, subprojects as parent » child. Check the ones to sync and press “Add”. Each becomes a subworkspace named after the project under the account workspace. Closed projects are read only. |

As with CalDAV, local changes are sent after a short wait and Redmine is checked every minute. Reconnecting, pausing and removing work like [CalDAV accounts](caldav.md).

## Fields

One issue is one task. Subproject issues go to the subproject.

| App | Redmine |
| --- | --- |
| Title | Subject |
| Description | Description |
| Status | Status. Closed statuses are done, or canceled with a cancel name. Among open ones, the first is not started and the rest in progress. |
| Priority | Priority. The default “通常” is normal, above it high, below it low. High is sent as one above the default. |
| Start, due | Start date, due date |
| Progress | Done ratio |
| Estimate | Estimated hours |
| Parent | Parent issue |
| Assignee | Assignee |
| URL | Issue URL |

| Topic | Behavior |
| --- | --- |
| Cancel names | Names with 中止, キャンセル, 取り下げ, 却下, cancel or won't |
| Sending status | Not started is the first status, in progress “進行中” or the second, done a closed status without a cancel name, canceled a cancel name. A status the workflow refuses shows the Redmine error. |
| Assignees | One. Others and non-members stay in the app only. |
| Tag labels | Not synced |
| Dates and hours | Redmine keeps days and hours. A due time or “1 day” estimate stays in app form while the day and length match. |
| No priority | The default in Redmine, unset in the app |
| Deleting | A task deleted in the app leaves the issue and is not imported again. A task moved out of the synced workspace deletes the issue, which needs the delete issue right. Issues deleted or moved in Redmine disappear from the app. |
| Conflicts | Redmine wins and you are notified. The app value stays in the history. |
