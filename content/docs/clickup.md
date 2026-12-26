# ClickUp Sync

In “Settings” › “Integrations and sync”, press “Add integration”, pick “ClickUp” and set “Method” to “Sync” to sync ClickUp lists with workspaces both ways. “Import from file” is a one-time [import](import.md).

![](images/clickup-form-2x.webp)

## Connect

| Step | Action |
| --- | --- |
| 1 | In ClickUp “設定” › “アプリ”, create a personal API token starting with `pk_` and copy it. |
| 2 | Enter it in “Token” and press “Next” or Enter. The token goes to the OS keychain, never to the database or exports. |
| 3 | Visible lists appear as space / folder / list, prefixed with the workspace name when there are several. Check the ones to sync and press “Add”. Each becomes a subworkspace named after the list under a workspace named ClickUp and your user name. |

As with CalDAV, local changes are sent after a short wait and ClickUp is checked every minute. Reconnecting, pausing and removing work like [CalDAV accounts](caldav.md).

## Fields

One task in the list is one task. Subtasks stay in the same list.

| App | ClickUp |
| --- | --- |
| Title | Task name |
| Description | Description |
| Status | Status. Open type is not started, custom types in progress, Done and Closed types done, or canceled with a cancel name. |
| Priority | Urgent and High are high, Normal normal, Low low. High is sent as High. |
| Start, due | Start and due dates with time |
| Estimate | Time estimate |
| Parent | Parent task |
| Assignees | Any number, matched by email |
| Labels | Tags |
| URL | Task URL |

| Topic | Behavior |
| --- | --- |
| Cancel names | Names with 中止, キャンセル, 取り下げ, 却下, cancel or won't |
| Sending status | Not started is the Open type, in progress a custom status with an in progress name or the first custom one, done the Done type, canceled a cancel name or the Closed type. |
| Assignees | List members only. Others stay in the app only. |
| Progress | Not synced |
| Minutes and tags | Estimates are minutes. A “1 day” estimate stays in app form while the length matches. Tags may turn lowercase in ClickUp and keep app spelling while equal. |
| Subtasks | Only ClickUp can turn a subtask back into a task. Removing the parent in the app reverts to the ClickUp parent. |
| Deleting | A task deleted in the app leaves the ClickUp task and is not imported again. A task moved out of the synced workspace deletes it in ClickUp. Tasks deleted or moved in ClickUp disappear from the app. |
| Conflicts | ClickUp wins and you are notified. The app value stays in the history. |
| Rate limit | A 429 response is retried after a wait. |
