# Bot Routines

At set times, a bot runs an instruction for a workspace. Use [scheduled tasks](schedule.md) for a new task each time, [repeats](repeat.md) to continue one task.

## Location

The bot reads the tasks of the workspace the routine belongs to. Routines outside any workspace are in “Settings” › “AI” › “Routine” with the place set to “No workspace”.

![](images/routine-workspace-2x.webp)

![](images/routine-editor-2x.webp)

## Runs

| Topic | Behavior |
| --- | --- |
| First run | Starts today if today's time is still ahead. |
| Run now | Works while stopped too. |
| Commands | git, gh and agent requests run without confirmation. |
| App closed | Runs only while the app runs, also while locked. Launch runs only the newest missed run. |
| Late runs | A run more than 5 minutes late notifies you with the planned and actual time. |
| Deletion | Deleting the workspace or the bot deletes its routines. **This action cannot be undone.** |
