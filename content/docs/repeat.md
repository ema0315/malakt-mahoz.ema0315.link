# Repeating Tasks

For tasks on a fixed cycle, like weekly reports.

## Setup

Press “Repeat” in the task detail to open its menu.

![](images/repeat-menu-2x.webp)

| Field | Values |
| --- | --- |
| Repeat | None, daily, weekdays, weekly, monthly on a day, yearly on a date |
| Interval | Every 1 to 99 days, weeks, months or years |
| Weekdays | Any number of days for weekly |
| Time | When the next copy is made. Default 0:00. |

Days count from the start date, else the due date, else today. Repeating tasks show a mark under the title in the list.

## Next Copy

At the set time, the task is copied as the next copy and the repeat moves to it.

| Topic | Behavior |
| --- | --- |
| Copied | Title, description, priority, assignees and roles, labels, URLs, workspaces, due notice settings and up to 10000 subtasks. |
| Reset | Status goes to not started and progress to 0%. Start and due dates shift by the same number of days and keep their time. |
| Previous copy | Stays as is. The next copy is made even if it is not done. |
| History | The creator is recorded as “Repeat”. |
| Adding or editing | Makes no copy. The next copy is the first one whose time is still ahead. |
| Current copy | With an AI instruction, if today is a repeat day and the time is ahead, the AI runs it on the current task without copying. |
| Next run | Shown next to “Repeat”. |

![](images/repeat-next-2x.webp)

Copies are made only while the app runs, also while locked. For time passed while the app was closed, launch makes only the newest copy, so copies never pile up. Deleting the newest copy ends the repeat.

## AI Instruction

A repeating task takes an AI instruction of up to 4000 characters in “AI instructions”.

| Topic | Behavior |
| --- | --- |
| Run | The app AI runs it on each new copy and comments the result there. |
| No API key | Nothing is sent. The failure stays above the chat and in “AI log” of the task, with a retry. |
| Commands | git, gh and agent requests run without confirmation. Delete and import never run. |
| Queue | Waiting and failed instructions are all kept. |

## Undo and Export

Changes to the repeat and its instruction undo with `Ctrl/⌘ + Z`. Copies made by the app are not undone, and undo never makes the same copy twice. Repeats go to `data/repeats.json` in the export zip.

## AI and MCP

Tell a bot when to repeat and what to ask, and it sets the repeat. The tool is `set_repeat`. `repeat` of `get_task` has the repeat and the next run.
