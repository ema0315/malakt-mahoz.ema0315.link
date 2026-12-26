# Reminders

Off until you turn it on. No server is involved.

| OS | Setup |
| --- | --- |
| macOS | In “Settings” › “Integrations and sync”, press “Add integration” and pick “Reminders”. To stop, press the trash button on its row and confirm with “Yes”. |
| Windows | Turn on “Scheduled due date notifications” in “Settings” › “Notifications”. |

## macOS

Open tasks go to the Reminders app with one list per workspace. A nested workspace list is named parent / child. Tasks outside any workspace go to the “Malakt Mahoz” list. Due date, priority and description come along, and alerts follow the time chosen in [“Notifications”](notices.md). macOS asks for access on first use.

## Windows

Windows has no built-in reminders app, so the app schedules Windows notifications at the time chosen in “Notifications”. They appear even while the app is closed. The notification title is the workspace name.

## Sync Rules

| Event | Result |
| --- | --- |
| Task change | The reminder updates at once. |
| Done or undone | Syncs both ways. A change in Reminders reaches the task within a minute. |
| Title or due date edited in Reminders | Not synced back. |
| Task canceled or deleted | Its reminder is removed. |
| Reminder deleted in Reminders | The task stays. An open task gets its reminder again. |
| Sync turned off | Reminders and lists made by the app are removed. On Windows the scheduled notifications are removed. Tasks stay. |

The app touches only reminders and lists it created. A list holding your own reminders is never removed. The export zip has no reminder settings or records.
