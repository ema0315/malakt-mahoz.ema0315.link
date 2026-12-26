# Bot Routines

At set times, a bot runs an instruction for a workspace. Routines create no tasks. Use [scheduled tasks](schedule.md) for a new task each time, [repeats](repeat.md) to continue one task.

## Location

The bot reads the tasks of the workspace the routine belongs to. Routines outside any workspace are in “Settings” › “AI” › “Routine” with the place set to “No workspace”.

![](images/routine-workspace-2x.webp)

![](images/routine-editor-2x.webp)

## Runs

| Topic | Behavior |
| --- | --- |
| First run | Starts today if today's time is still ahead. |
| Run now | Works while stopped too and keeps the next run. |
| Commands | git, gh and agent requests run without confirmation. Delete and import never run. |
| App closed | Runs only while the app runs, also while locked. Launch runs only the newest missed run. |
| Late runs | A run more than 5 minutes late notifies you with the planned and actual time. |
| Deletion | Deleting the workspace or the bot deletes its routines. |
