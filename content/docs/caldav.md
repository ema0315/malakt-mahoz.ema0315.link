# CalDAV Sync

Connect servers in “Settings” › “Integrations and sync”.

Any server with CalDAV VTODO tasks works, including Nextcloud, Radicale, Baïkal, Synology Calendar and Fastmail. Google Tasks, Microsoft To Do and the new iCloud reminders expose no CalDAV tasks, so they are not offered.

## Connect

Enter a server top like `ij8nrifm.example` or a CalDAV path like `https://ij8nrifm.example/remote.php/dav/`. Calendars are found through `/.well-known/caldav`. Fastmail needs only the email address and an app password. Services with two-step verification need an app password.

![](images/caldav-add-2x.webp)

The password stays in the OS keychain: Keychain on macOS, Credential Manager on Windows, Secret Service on Linux.

![](images/caldav-form-2x.webp)

| Topic | Behavior |
| --- | --- |
| Reconnecting | Checking a calendar again returns it to its previous workspace. |
| One to one | One workspace per calendar and one calendar per workspace. |
| Read only | Calendars with a lock icon bring tasks in. Local changes are not sent and revert to the server. |

App changes are sent after a short wait. The server is checked every minute.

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

## Synced Tasks

Synced tasks are not tidied up by the AI. [AI skills](ai.md) apply only when they name the task or workspace.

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

Tasks work as usual without a connection. Waiting changes are sent after reconnecting.

## Removing

Disconnecting keeps the tasks and workspaces on both sides. Deleting an account also deletes its password from the keychain. Deleting a connected workspace only removes the connection.

## Export

The export zip has no accounts, calendar links or sync records, and the database holds no passwords. On another device, add the account again. Checked calendars link to new workspaces. Linking an imported workspace may duplicate server tasks.
