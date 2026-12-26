# Repeating Tasks

For tasks on a fixed cycle, like weekly reports.

## Dates

![](images/repeat-menu-2x.webp)

Dates count from the start date, else the due date, else today.

## Next Copy

At the set time, the task is copied as the next copy and the repeat moves to it.

| Topic | Behavior |
| --- | --- |
| Copied | Title, description, priority, assignees and roles, labels, URLs, workspace, other workspaces it shows in, due notification settings and subtasks |
| Reset | Status goes to not started and progress to 0%. Start and due dates shift by the same number of days and keep their time. |
| Previous copy | Stays as is. The next copy is made even if it is not done. |
| Adding or editing | Makes no copy. The next copy is the first one whose time is still ahead. |
| Current copy | With an AI instruction, if today is a repeat day and the time is ahead, the AI runs it on the current task without copying. |

![](images/repeat-next-2x.webp)

Copies are made only while the app runs, also while locked. For time passed while the app was closed, launch makes only the newest copy, so copies never pile up. Deleting the newest copy ends the repeat.

## AI Instruction

With an “AI instruction”, the app AI runs it on each new copy and comments the result there.

| Topic | Behavior |
| --- | --- |
| While locked | Runs as usual. |
| No API key | Nothing is sent. The failure stays and can be retried. |
| Commands | git, gh and agent requests run without confirmation. Delete and import never run. |

## Undo

`Ctrl/⌘ + Z` reverts changes to repeats and instructions, not the copies the app made.
