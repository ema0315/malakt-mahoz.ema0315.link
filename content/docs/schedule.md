# Scheduled Tasks

Makes a new task each time a set time comes, like a weekly report. A template in the workspace settings decides the task. Earlier tasks stay untouched. To carry one task forward instead, use [repeats](repeat.md).

## Location

A workspace schedule lives in “Scheduled tasks” of the workspace right-click menu or the workspace settings, and makes tasks in that workspace.

![](images/schedule-menu-2x.webp)

Schedules for tasks outside any workspace live in “Settings” › “AI” › “Scheduled tasks” with the place set to “No workspace”.

“＋” opens “New scheduled task” with the title ready to type. Click a row to edit in place. Esc discards a draft. Switch “Enabled” to “Stopped” to pause.

![](images/schedule-place-2x.webp)

## Template

A template holds every task field, copied as is into each new task.

![](images/schedule-form-2x.webp)

| Field | Detail |
| --- | --- |
| Title | Up to 200 characters |
| When | Daily, weekdays, weekly, monthly or yearly, with interval, weekdays and time. Default: weekly on the day added, 9:00. |
| URL | Any number of links. Enter or leaving the field adds one. |
| Status, priority, progress | Progress is 0, 25, 50, 75 or 100%. |
| Estimate, time basis | Type an estimate like “1日3時間” and press Enter. Without a [time basis](timing.md), the workspace basis applies. |
| Assignees | With R, A, C or I roles. Empty means the workspace default. |
| Start, due | Same day, next day, 2 days, 3 days, 1 week or 2 weeks after, with a time. Empty due means the workspace default. |
| Notices | How early to notify when there is a due date |
| Labels, sync targets, description | Empty means the workspace default. “Reset to workspace setting” resets them. |
| Parent | An open task of the workspace. A deleted parent means no parent. |
| Subtasks | Listed titles become subtasks. |
| Attachments | Up to 50 files of 10MB each, attached to each new task. |
| AI instruction | Up to 4000 characters. Shift+Enter for a new line, Enter to save. |

The creator is recorded as “Scheduled task” in the history.

## Runs

| Topic | Behavior |
| --- | --- |
| Adding or editing | Makes no task. The next run is the first one still ahead, shown next to “When”. |
| App closed | Runs only while the app runs, also while locked. Launch makes only the newest missed run. |
| Late runs | A run more than 5 minutes late notifies with the name, the run time and the actual time. Missed runs list the first 5 and a count. Click opens the task. |
| Resuming | The next run counts from the moment of resuming. |
| AI instruction | The app AI runs it on the new task and comments the result, like the [repeat instruction](repeat.md#ai-instruction). New tasks skip AI task setup. |
| Limits | 50 schedules per place. Deleting a workspace removes its schedules. |

## Undo and Export

Schedule changes undo with `Ctrl/⌘ + Z`. Tasks made by the app are not undone, and undo never makes the same run twice. Schedules go to `data/schedules.json` in the export zip, attachments to `data/schedule_files.json` and `files/`.

## AI and MCP

Tell a bot the workspace, the time, the fields and the instruction, and it makes or edits the schedule. Tools: `list_schedules`, `create_schedule`, `update_schedule`, `delete_schedule`, `add_schedule_attachment`, `delete_schedule_attachment`.
