# Bot Routines

A bot runs an instruction in a workspace each time a set time comes, like a weekly summary on Monday at 15:00 or a due check every morning at 9:00. Routines make no tasks. To make a task each time, use [scheduled tasks](schedule.md). To carry one task forward, use [repeats](repeat.md).

## Location

A workspace routine lives in “Routines” of the workspace right-click menu or the workspace settings. The bot reads tasks of that workspace.

Routines outside any workspace live in “Settings” › “AI” › “Routines” with the place set to “No workspace”.

![](images/routine-workspace-2x.webp)

“＋” opens “New routine” with the name ready to type. Click a row to edit in place. Esc discards a draft. “Enabled / Stopped” pauses it.

![](images/routine-editor-2x.webp)

## Fields

| Field | Detail |
| --- | --- |
| Name | Up to 100 characters |
| Bot | The bot that runs it, the current bot when added. Its instructions and memories apply. |
| When | Daily, weekdays, weekly, monthly or yearly, with interval, weekdays and time. Default: weekly on the day added, 9:00. |
| Instruction | Up to 4000 characters. Shift+Enter for a new line, Enter to save. Include where to write results. |

## Runs

| Topic | Behavior |
| --- | --- |
| First run | Today if today's time is ahead. The next run shows next to “When”. |
| Run now | ▶ runs once without moving the next run, even when paused. |
| Result | A background chat, then a notice. Clicking it opens the chat to continue. |
| Context | The workspace task list and its AI skills. |
| Commands | git, gh and agent requests run without confirmation. Delete and import never run. |
| Failure | A missing key or network error notifies with the reason. ▶ retries. |
| App closed | Runs only while the app runs, also while locked. Launch runs only the newest missed run. |
| Late runs | A run more than 5 minutes late notifies with the name, run time and start time. Missed runs list the first 5 and a count. |
| Empty | Routines without an instruction do not run. |
| Limits | 50 per place. Deleting a workspace or bot removes its routines. |

## Undo and Export

Routine changes undo with `Ctrl/⌘ + Z`, and undo never runs the same run twice. Routines go to `data/routines.json` in the export zip.

## AI and MCP

Tell a bot the workspace, the time and the task, and it makes the routine. Tools: `list_routines`, `create_routine`, `update_routine`, `run_routine` to run now, and `delete_routine`.
