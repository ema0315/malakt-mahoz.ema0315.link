# Profiles

All data is separate for each profile.

Bots and running work continue when you open another profile.

You can delete added profiles other than the current one. Deleting a profile deletes all its data.

**This action cannot be undone.**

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
