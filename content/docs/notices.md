# Notices

Due tasks appear in the bell and as OS notifications. Only open tasks assigned to you or to nobody count.

## Due Timing

Choose in “Settings” › “Notifications”. Any number of choices. No choice means no notice.

| Setting | Values | Default |
| --- | --- | --- |
| Due dates with a time | At due, 5, 10, 15, 30 minutes, 1, 2 hours, 1, 2 days, 1 week before | At due |
| Due dates without a time | Same day, 1 day, 2 days, 1 week before | Same day |
| Alert time for due dates without a time | 0:00, 6:00, 7:00, 8:00, 9:00, 10:00, 12:00, 18:00 | 9:00 |

![](images/notices-due-2x.webp)

| Topic | Behavior |
| --- | --- |
| Per task | Pick in “Notifications” of the task detail. “Use default” returns to the default. Due with time and date only are kept apart. |
| Text | Follows the time left: “due in 5 min”, “due tomorrow at 18:00”, “due today”. |
| App closed | On launch, only the newest missed notice appears. Past due dates are skipped. |
| Due change | Notices follow the new due date. |
| [Reminders](reminders.md) | Their alerts come at the same time. |
| [Lock](lock.md) | OS notices still appear. |
| AI and MCP | `get_due_alerts` and `set_due_alerts`. |
| Export | Per task settings are exported. The global default is not. |

## Timer and Pomodoro

A [timer](timer.md) reaching 0 and a [pomodoro](pomodoro.md) step ending on time each make one notice.

| Topic | Behavior |
| --- | --- |
| Text | Timer: “Timer finished” with the length. Pomodoro: “Work finished” with the next step. |
| Click | Brings the timer or pomodoro window to the front. |
| AI and MCP | Timers started by bots or MCP notify too. One that ended while the app was closed appears at the next launch. |
| No notice | Steps skipped with “Next phase” and reset timers. |

## Done by Others

When someone reports done with a [done ticket](tickets.md), a notice appears. Choose which in “Settings” › “Notifications”.

| Setting | Values | Default |
| --- | --- | --- |
| Notify of completion | On, off | On |
| When to notify | Each person's share, or the whole task | Each share |
| Role of the person who completed it | One or more of R, A, C, I | All |
| Assignees to notify about | Each on or off | All |
| Workspaces to notify about | Each on or off. Off also hides subworkspaces. | All |

![](images/notices-done-2x.webp)

With it off, report comments and done states still arrive. Mentions in a report notify as mentions. AI and MCP use `get_done_notices` and `set_done_notices`. These global settings are not exported.
