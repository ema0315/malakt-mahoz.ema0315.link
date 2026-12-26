# Scheduled Tasks

Makes a new task each time a set time comes, like a weekly report. A template in the workspace settings decides the task. Earlier tasks stay untouched. To carry one task forward instead, use [repeats](repeat.md).

## Location

Scheduled tasks of a workspace create tasks in it. Those outside any workspace are in “Settings” › “AI” › “Scheduled task” with the place set to “No workspace”.

![](images/schedule-menu-2x.webp)

![](images/schedule-place-2x.webp)

## Template

Empty assignees, due, labels, sync target and description use the workspace defaults. An empty time basis uses the one of the workspace. If the chosen parent is deleted, new tasks have no parent. Attachments may be up to 100 MB per file. Larger files are compressed to zip.

![](images/schedule-form-2x.webp)

## Runs

| Topic | Behavior |
| --- | --- |
| Adding and editing | No task is created at that moment. The next run is the first time still ahead. |
| App closed | Runs only while the app runs, also while locked. Launch makes only the newest missed run. |
| Late runs | A run more than 5 minutes late notifies you with the planned and actual time. |
| Resuming | The next run counts from the moment of resuming. |
| AI instruction | The app AI runs it on the new task and comments the result, like the [repeat instruction](repeat.md#ai-instruction). New tasks skip AI task setup. |
| Workspace deletion | Deletes its scheduled tasks too. |

## Undo

`Ctrl/⌘ + Z` reverts changes to scheduled tasks, not the tasks the app made.
