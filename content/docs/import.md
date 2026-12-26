# Import

Imports exports of Notion, Redmine, Backlog and ClickUp, plus Slack reminders and Slack lists. [Notion](notion.md), [Redmine](redmine.md), [Backlog](backlog.md), [ClickUp](clickup.md) and [Slack lists](slack.md) can also sync.

## Behavior

The import button above the list detects the format from the content. Choosing an export zip of this app restores its data.

In the `import_tasks` tool, `source` is `file`, `slack_reminders` or `slack_list`.

![](images/import-file-2x.webp)

`Ctrl/⌘ + Z` undoes one import as a whole.

## Sources

| Service | Export | Source ID | URL |
| --- | --- | --- | --- |
| Notion | “Export” in the database “…” menu, “Markdown & CSV”, zip as is | Page ID | `https://www.notion.so/<ID>` |
| Redmine | CSV from the issue list with description and last notes | Issue number | `…/issues/<number>` with a server URL |
| Backlog | CSV from the “…” menu of search results | Issue key | `…/view/<key>` with a server URL |
| ClickUp | “Export” in the list or table “…” menu, CSV with all columns | Task ID | `https://app.clickup.com/t/<ID>` |
| Slack reminders | Read with `reminders.list` of the Slack CLI | Reminder ID | None |
| Slack list | Enter the list URL, read with `slackLists.items.list` | Item ID | List URL with `?record_id=<ID>` |

| Topic | Behavior |
| --- | --- |
| Fields | Title, description, status, priority, assignees, start, due, progress, parent, labels, URLs and comments. Trackers, types and tags become labels. |
| Status and priority | Matched by the standard English and Japanese names. Unknown status is “Not started”, unknown priority “None”. |
| Assignees | Matched by name in the workspace, else added there. |
| Comments | Credited to a matching assignee, else the name leads the text. |
| Encodings | UTF-8, UTF-16, CP932 Shift_JIS, EUC-JP |
| Notion | A range `A → B` becomes start and due. Markdown pages in the zip become descriptions. |

## Duplicates and Errors

Imported tasks keep their source ID, so importing again counts them as done instead of making copies. Deleted tasks can be imported again. A bare Notion CSV without the zip gets IDs from row content, so changed rows import as new ones. Source IDs also go to `data/import_origins.json` of the export zip, so duplicates are caught on another device. If any row cannot be read, such as a bad date or progress or an empty title, nothing is imported and every bad row is listed.

## Slack

Requires the Slack CLI, set up as for [Slack links](ai.md).

Reminders need `reminders:read`. Slack lists need `lists:read` and `users:read` for assignee names, and exist only on paid plans. “後で読む” and saved items moved to Slack To-do, which has no public API, so they cannot be imported.
