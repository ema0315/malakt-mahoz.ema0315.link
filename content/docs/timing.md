# Estimates and Elapsed Time

Each task takes an estimate. Finished tasks show the elapsed time from start to finish. Elapsed time is not the work time measured by the [pomodoro](pomodoro.md).

## Estimate

Press “Estimate” in the task detail to open the field.

![](images/timing-estimate-2x.webp)

| Action | Result |
| --- | --- |
| Type and Enter | Forms like “1日3時間”, “90分”, “1.5h”, “2週間”, “1か月”, “1:30”. Months, weeks, days, hours and minutes combine. A week is 7 days. A bare number is hours. |
| Chips | 15 minutes to 1 month, applied at once |
| − ＋ per unit | Months, days and hours by 1, minutes by 15 |
| Clear | Removes the estimate and closes |

Unreadable input shows “Can't interpret this” and is not saved. Esc discards a draft. Sorting and the over estimate filter count a month as 30 days and a day as 24 hours.

## Time Basis

Where counting starts and ends depends on the work.

| Start | Meaning |
| --- | --- |
| When created | Default. When the task was made. |
| When assigned | When the first assignee was added |
| When moved to In progress | When set to “In progress”. Going back to “Not started” restarts it. |
| Start date | The start date, 0:00 without a time |
| When the PR was opened | When the linked GitHub PR was opened |

| End | Meaning |
| --- | --- |
| When marked as done | When the task was marked done |
| When my part was done | Default. When your share was done, else when the task was done. |
| First PR review | First approval, change request or comment review by someone other than the author |
| When the PR was merged | When the linked PR was merged |

![](images/timing-basis-2x.webp)

| Topic | Behavior |
| --- | --- |
| Override | The global default, then workspace, then task. Global: the stats screen or “Settings” › “Tasks” › “Statistics”. Workspace: its settings. Task: the basis button of “Time spent”. A workspace without its own basis uses its parent's. |
| Missing start | Falls back to in progress, then assigned, then made. Hover shows which. |
| Open tasks | Keep counting while the start exists. |
| Canceled tasks | Not counted |
| Missing PR end | Counts to the done time. A PR end that comes later ends the count even before done. |

### GitHub PR Times

| Topic | Behavior |
| --- | --- |
| Linked PR | The first `https://github.com/<owner>/<repo>/pull/<number>` link in URLs, then title, then description. |
| Reading | Only tasks with a PR basis are read with `gh pr view`, using the `gh auth login` account, so private repositories work. Unread and unmerged PRs are read again on basis change, data change and every hour. Done tasks are read for 7 days after done. |
| Display | PR opened, first review and merge times appear under “Time spent”. “Reload PR times” reads them now. |
| Errors | A PR that cannot be read shows its link and the reason. A relinked PR is not used until read again. |
| History | In progress and assigned times are stored on the task. Older tasks fill them from the history. |

## List and Detail

“Time spent” in the detail shows the elapsed time and the gap to the estimate, like “+30 min” or “−1 h”. Hover shows the counted span and basis. With an estimate, a bar shows progress against it, green within and red past it.

![](images/timing-time-2x.webp)

The list has “Estimate” and “Time spent” columns, hidden at first. Right-click a column header to show them. Elapsed time past the estimate is red. Both sort, and filters cover with estimate, without estimate and over estimate.

## Stats

Open with the stats button in the top bar. With a workspace open, stats cover it and its subworkspaces. Otherwise they cover everything.

| Item | Detail |
| --- | --- |
| Period | 1 week, 1 month, 3 months, 1 year or all, counting tasks finished in it. The opening period is set in “Settings” › “Tasks” › “Statistics”, 1 month at first. |
| Done | Count, mean, median and total elapsed time |
| Estimates | Share within estimate, total elapsed against total estimate |
| Open | Count, remaining estimate, count over estimate |
| Breakdown | Per assignee and per workspace. Top level workspaces for global stats, subworkspaces for a workspace. |

### Charts

With finished tasks in the period, three bar charts appear. Each bar stacks within estimate, over estimate and no estimate. Hover shows counts.

| Chart | Axis |
| --- | --- |
| Finished over time | Days for 1 week and 1 month, weeks for 3 months, months for 1 year and all, years past 2 years. Weeks follow “Week boundary”: rolling 7 days, Monday or Sunday. |
| Elapsed time | Up to 1 hour, 4 hours, 1 day, 3 days, 1 week, 1 month, over 1 month |
| Against estimate | Elapsed ÷ estimate: up to 50, 80, 100, 125, 150, 200%, over 200% |

## Related Features

| Feature | Link |
| --- | --- |
| Schedules and repeats | Templates hold the estimate and basis. |
| App AI and [MCP](mcp.md) | `estimate` and `time_basis` of `create_task` and `update_task`, `time` of `get_task`, `get_time_stats`, `set_time_basis`. `estimate` takes “1日3時間” or ISO 8601 like `P1DT3H`. |
| [CalDAV](caldav.md) | Estimates sync as ESTIMATED-DURATION with a month as 30 days. The basis does not sync. |
| History | Estimate and basis changes are recorded. |
| Export | Estimates as ISO 8601 durations like `P1M2DT3H30M`, the basis like `in_process>completed`. The global default stays on the device. |
