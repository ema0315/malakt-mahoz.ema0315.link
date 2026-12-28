# Workspaces

Containers for tasks. They can be nested.

## Structure

| Item | Behavior |
| --- | --- |
| Nesting | A workspace can hold sub workspaces. It can move under any workspace outside its own tree. |
| Unfiled | Tasks can live outside any workspace. |
| Delete | Removes sub workspaces, tasks and the assignees that belong only to it. |

**This action cannot be undone.**

## Task Defaults

Set them under “Base date and defaults” in the workspace settings. They fill tasks added to that workspace.

| Item | Content |
| --- | --- |
| Assignees | Registered assignees |
| Due | A fixed date or days from the base date, plus a time |
| Priority | High, medium or low |
| Labels | Any number |
| Description | Template text |
| Sync | Workspaces that also show the task |

The base date is a date set per workspace. Days range from -3650 to 3650, negative for days before the base date.
