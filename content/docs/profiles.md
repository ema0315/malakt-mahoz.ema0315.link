# Profiles

Profiles split all data, like Chrome profiles. Each profile has its own tasks, workspaces, bots, chats, settings, look, API keys and browser sign-ins. Only the profile list is shared.

Press the person icon on the right of the top bar to open the profile list.

| Action | Behavior |
| --- | --- |
| Click a row | Opens that profile in a new window and process. Bots and runs of the current profile keep going. An open profile comes to the front. |
| “Add profile” | A name field appears in place. Enter adds and opens the profile. Esc cancels. |
| Row buttons | Rename, change icon and color, delete. Delete needs “Yes” and removes all data of the profile. The default and the current profile cannot be deleted. |
| Default profile | Has no name at first. You can name it. |

## Icon

The icon and color of a profile appear as a dot at the bottom right of the app icon.

| OS | Where |
| --- | --- |
| Windows | Taskbar and Alt+Tab. Each profile gets its own taskbar button. |
| macOS | Dock |
| Linux X11 | Window icon |

## Storage

| Item | Location |
| --- | --- |
| Profile list | `malakt-mahoz/profiles.json` in the OS data folder |
| Default data | `malakt-mahoz/data.sqlite3` |
| Other profiles | `malakt-mahoz/profiles/<ID>/data.sqlite3` with attachments and browser data next to it |
| API keys and tokens | OS keychain. `malakt-mahoz` for the default, `malakt-mahoz.<ID>` for others. |

## Command Line

| Topic | Behavior |
| --- | --- |
| Launch | `malakt-mahoz --profile <ID>`. Commands take it too, as in `malakt-mahoz --profile <ID> mcp`. |
| In-app terminal | Agents there use the profile of the window for MCP. |
| MCP config | The copied register command and `mcp config` include `MALAKT_MAHOZ_PROFILE`. |
| Priority | `--profile` wins over `MALAKT_MAHOZ_DB` inherited from the in-app terminal. |
| Data root | `MALAKT_MAHOZ_DATA` moves the parent folder of all profiles. |

[Startup](startup.md) is registered per profile. All profiles share one auto update download, since they share one executable.
