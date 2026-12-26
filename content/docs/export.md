# Export Format

![](images/export-button-2x.webp)

The zip has the same content on every OS.

```
manifest.json               format name, version and counts
data/workspaces.json
data/people.json
data/tasks.json
data/comments.json
data/changes.json
data/task_defaults.json     defaults for new tasks per workspace
data/attachments.json       attachment names and sizes
data/repeats.json           repeats and AI instructions of tasks
data/schedules.json         scheduled task templates and next run
data/catch_rules.json       rules of external notifications
data/schedule_files.json    attachment names of templates, content in files/
data/routines.json          bot routines: bot, time, instruction and next run
data/work_logs.json         work measured by the pomodoro
data/artifacts.json         titles and content of artifacts
data/import_origins.json    sources of imported tasks for duplicate checks
files/<SHA-256>             attachment content, one copy per content
```

| Rule | Detail |
| --- | --- |
| File names | ASCII only. Titles and names never become file names, which avoids encoding, reserved name and separator issues. |
| Text | UTF-8 JSON without BOM, strings in NFC, line ends LF. |
| Reading | BOM, CRLF and NFD are accepted and normalized. NFD is the split form from macOS file names. |
| Import | One transaction. A failure changes nothing. Attachments are imported only when hash and size match. |
| Not exported | Notifications, completion tickets, waiting AI instructions of repeats, waiting external notifications, [CalDAV](caldav.md) accounts and sync records |
