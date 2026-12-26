# Estimates and Elapsed Time

Each task takes an estimate. Finished tasks show the elapsed time from start to finish. Elapsed time is not the work time measured by the [pomodoro](pomodoro.md).

## Estimate

Forms like “1日3時間”, “90分”, “1.5h”, “2週間”, “1か月” and “1:30” work, and months, weeks, days, hours and minutes combine. One week is 7 days. A plain number means hours.

![](images/timing-estimate-2x.webp)

Sorting and the over-estimate filter count one month as 30 days and one day as 24 hours.

## Time Basis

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
| Priority | The task's basis comes first, then its workspace, the parent workspaces and the global default. |
| No start time | Falls back to in progress, first assignee, then created. |
| Open tasks | Keep counting while the start exists. |
| Canceled tasks | Not counted |
| Missing PR end | Counts to the done time. A PR end that comes later ends the count even before done. |

### GitHub PR Times

| Topic | Behavior |
| --- | --- |
| Linked PR | The first `https://github.com/<owner>/<repo>/pull/<number>` link in URLs, then title, then description. |
| Reading | Only tasks with a PR basis are read with `gh pr view`, using the `gh auth login` account, so private repositories work. Unread and unmerged PRs are read again on basis change, data change and every hour. Done tasks are read for 7 days after done. |
| History | In progress and assigned times are stored on the task. Older tasks fill them from the history. |

## Data Format

The `estimate` of the [MCP](mcp.md) tools takes text like “1日3時間” or ISO 8601 like `P1DT3H`.

Exports hold estimates as ISO 8601 durations like `P1M2DT3H30M` and the basis like `in_process>completed`. The global default is not exported.
