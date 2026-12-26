# CalDAV Sync

Runs only after you add an account in “Settings” › “Integrations and sync” › “Integration” and link a server calendar to a workspace. Nothing connects by default. [Reminders](reminders.md), [imports](import.md) and sync with [Notion](notion.md), [Redmine](redmine.md), [Backlog](backlog.md), [ClickUp](clickup.md) and [Slack lists](slack.md) start from the same “Add integration”.

Any server with CalDAV VTODO tasks works, including Nextcloud, Radicale, Baïkal, Synology Calendar and Fastmail. Google Tasks, Microsoft To Do and the new iCloud reminders expose no CalDAV tasks, so they are not offered.

## Connect

Press “Add integration” and pick a provider. Fastmail has a fixed server, so enter only your email and an app password made in Fastmail. Nextcloud and other CalDAV accounts also take a server. `https://` is optional. The server top like `ij8nrifm.example` or the CalDAV path like `https://ij8nrifm.example/remote.php/dav/` both work. Calendars are found from `/.well-known/caldav`.

![](images/caldav-add-2x.webp)

Enter the user name and password, then press “Next” or Enter. “Description” is the name in the list, `user@server` when empty. Services with two-step sign-in need an app password. The password goes to the OS keychain: Keychain on macOS, Credential Manager on Windows, Secret Service on Linux. It never goes to the database or exports. “Cancel” or Esc adds nothing, even mid-check.

![](images/caldav-form-2x.webp)

Calendars that hold tasks appear, all checked. Uncheck the ones to skip and press “Add”. Each checked calendar becomes a subworkspace named after it under a workspace named after the account.

The checkboxes in “Integrations and sync” link and unlink later.

| Topic | Behavior |
| --- | --- |
| Checking | Links to an unlinked subworkspace of the same name under the account workspace, made if missing. Rechecking returns to the earlier workspace. |
| Menu | The menu right of a linked calendar picks another workspace. “New workspace” makes one under the account workspace. “Don't connect” stops syncing. |
| One to one | One workspace per calendar and one calendar per workspace. |
| Read only | Calendars with a lock icon bring tasks in. Local changes are not sent and revert to the server. |

Linking syncs at once. After that, local changes are sent after a short wait and the server is checked every minute. ↻ “Sync now” also reloads the calendar list.

## Fields

| App | CalDAV VTODO |
| --- | --- |
| Title | SUMMARY |
| Description | DESCRIPTION |
| URL | URL and [URL lines at the end of the description](#url-lines-in-the-description) |
| Status | STATUS. NEEDS-ACTION, IN-PROCESS, COMPLETED, CANCELLED. |
| Priority | PRIORITY |
| Progress | PERCENT-COMPLETE |
| Estimate | ESTIMATED-DURATION. A month is sent as 30 days. |
| Start, due | DTSTART, DUE. Dates as dates, times in UTC. |
| Labels | CATEGORIES |
| Parent | RELATED-TO with RELTYPE=PARENT |
| Assignees and RACI | ATTENDEE. R is REQ-PARTICIPANT, A CHAIR, C OPT-PARTICIPANT, I NON-PARTICIPANT. Per person done is PARTSTAT=COMPLETED. |

| Topic | Behavior |
| --- | --- |
| App only | Comments, attachments, history, repeats, AI logs and the time basis are not sent. |
| Kept fields | Fields the app does not handle, VALARM, RRULE and `X-` fields included, go back as they came. |
| People | Your own account URI is “Me”. Unknown people are added to the workspace. App people are sent as `urn:uuid:` URIs. |
| Names | Unknown people take the server CN. Without one, the email local part, else “Unnamed assignee”, replaced when the server sends a name. IDs inside URIs never become names. Renamed people keep your name. |
| Server names | Names you change in the app are not sent. |
| Roles | Synced tasks hide R, A, C, I roles in the detail and keep the server roles. |
| Several roles | The first of R, A, C, I is sent. The app keeps its roles when the server returns the same one. |

### URL Lines in the Description

Some services append a link to their own task page at the end of the description. URL lines after a blank line at the end are taken out of the text and shown in the task URLs under the title. They go back in place when sent.

Editing the text keeps them. Removing one from the task URLs removes it from the server too. The server URL field gets the first task URL that did not come from the description. Others stay in the app.

## Synced Workspaces and Tasks

Linked workspaces show ↻ after their name in the side menu, with the service, account and calendar on hover. Linked tasks show the same under the status in the detail. Notion, Redmine, Backlog, ClickUp and Slack lists work the same. Synced tasks skip AI task setup. [AI skills](ai.md) apply only when you name the task or workspace.

## Conflicts

Each field is checked for which side changed it since the last sync. A field changed on one side takes that change. A field changed on both sides takes the server value, and the screen says which. Your text stays in the task history.

Assignees are compared one by one. People you added or removed stay so. People added or removed on the server follow the server. Roles or done of the same person changed on both sides take the app value.

| Event | Result |
| --- | --- |
| Deleted on the server | Deleted in the app, or recreated on the server if you changed it. |
| Deleted in the app | Stays on the server and is not imported again, even after relinking. Undo resumes the same task. |
| Moved out of the workspace | Deleted on the server |
| Server changes | Not undo steps |
| Changes during a sync | Never overwritten, sent next time |

## Offline

Tasks work as usual while the server is unreachable. Waiting changes are sent on reconnect. Failures show an error at the top and ☁ on the account row, with the reason on hover.

## Removing

Unchecking a calendar or picking “Don't connect” stops syncing and keeps tasks and workspaces on both sides. The account trash button with “Yes” removes the account and its keychain password and keeps tasks on both sides. Deleting a linked workspace removes only the link.

## Export

The export zip has no accounts, calendar links or sync records, and the database holds no passwords. On another device, add the account again. Checked calendars link to new workspaces. Linking an imported workspace may duplicate server tasks.
