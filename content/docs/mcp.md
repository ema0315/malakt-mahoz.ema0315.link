# MCP Server

Agents like Claude Code in a terminal can read and write tasks, workspaces, people and comments. The app executable is the MCP server. It talks over standard input and output, with no network or port. “Start” in the settings also opens it on a local [HTTP port](#http) while the app runs.

```sh
malakt-mahoz mcp
```

## Register

Register Claude Code once with this command. Claude in any folder can then use it.

```sh
claude mcp add --scope user malakt-mahoz -- /path/to/malakt-mahoz mcp
```

| Agent | Register |
| --- | --- |
| Claude Code | The command above. Per folder, put the output of `malakt-mahoz mcp config` in `.mcp.json` or pass it with `claude --mcp-config <file>`. |
| Codex CLI | `codex mcp add malakt-mahoz -- /path/to/malakt-mahoz mcp` |
| Cursor | Put the output of `malakt-mahoz mcp config` in `~/.cursor/mcp.json`. |
| Others | Pass the output of `malakt-mahoz mcp config` to tools that read `mcpServers`. Without MCP, use the [commands](#commands). |

### Windows App from WSL

Agents in WSL register the Windows executable directly. The server runs on the Windows side with the same data as the Windows app. Opening the SQLite file under `/mnt/c/...` from WSL is not supported.

```sh
claude mcp add --scope user malakt-mahoz -- "/mnt/c/<folder of malakt-mahoz.exe>/malakt-mahoz.exe" mcp
```

### From the App Terminal

Opening a [terminal](terminal.md) in the app registers Claude Code and Cursor in that shell, WSL included. The plug button right of the terminal tabs registers by hand. Claude Code and Codex get the command in the input line. Cursor is appended to `~/.cursor/mcp.json` at once.

### Server Lifetime

Agents start `malakt-mahoz mcp`. The server runs only while the app runs. Quitting the app ends running servers within a second, and a server started without the app ends at once, so no leftover server blocks updates. After restarting the app, reconnect from the agent: `/mcp` in Claude Code, the MCP list in Cursor settings. Commands like `malakt-mahoz tasks` work without the app.

### Windows Command Output

The Windows app opens no console window. Called from PowerShell or Command Prompt, as in `malakt-mahoz.exe mcp config`, output goes to that terminal after the next prompt, since the shell does not wait. Redirect to write a file: `malakt-mahoz.exe mcp config > mcp.json`.

### Variables from App Shells

| Variable | Content |
| --- | --- |
| `MALAKT_MAHOZ_BIN` | App executable path |
| `MALAKT_MAHOZ_DB` | Database path |
| `MALAKT_MAHOZ_BOT` | Bot ID, only for commands and agent CLIs a bot runs |

Tasks and comments written through MCP or commands with `MALAKT_MAHOZ_BOT` set are credited to that bot, with its name, face and source in the comments.

## Tools

Tools are defined in TypeSpec under `api/*.tsp`. `malakt-mahoz api` prints them as JSON. See [the API definition](https://github.com/ema0315/malakt-mahoz/blob/main/docs/api.md).

| Tool | Action |
| --- | --- |
| `list_workspaces`, `list_people` | Workspaces and people |
| `list_tasks` | Tasks filtered by workspace and text. Text searches title, description, labels, people, URLs, comments, attachment names and artifact titles. `include_done` adds done and canceled. |
| `get_task` | One task with comments, subtasks, attachments and history |
| `create_task`, `update_task`, `move_task`, `delete_task` | Create, edit, move, delete. `assignees` sets people and RACI roles at once. URLs via `urls` to replace, `add_urls`, `remove_urls`. |
| `set_assignee` | Sets one person's role: R responsible, A accountable, C consulted, I informed. Adds a new person. An empty role removes them. |
| `set_assignee_done` | Sets or clears one person's share. All shares done marks the task done. Clearing on a done task returns it to in progress. |
| `link_task`, `reorder_tasks` | Show a task in another workspace or not, set the manual order |
| `add_comment` | Comments as yourself, with replies and review comments. Write only facts later readers need. |
| `update_comment`, `delete_comment` | Edit, pin, resolve, delete |
| `add_attachment`, `delete_attachment` | Attach, remove |
| `issue_ticket`, `revoke_tickets` | Issue and revoke done tickets |
| `create_workspace`, `update_workspace`, `delete_workspace` | Create, rename, move, reorder, delete |
| `get_workspace_settings`, `update_workspace_settings` | Base date, new task defaults, terminal folder |
| `list_ai_skills`, `create_ai_skill`, `update_ai_skill`, `delete_ai_skill` | Global and workspace AI skills. The server tells agents to follow active skills. |
| `list_artifacts`, `get_artifact`, `create_artifact`, `update_artifact`, `delete_artifact` | Artifact pages. `link` in a description or comment becomes a chip that opens the page. |
| `create_person`, `update_person`, `delete_person` | Create, edit name, note and workspaces, delete. `workspace_id` on create adds the person there. |
| `list_categories`, `list_notices`, `mark_notices_read` | Labels, notices, mark read. Labels are per workspace, grouped by top workspace without `workspace_id`. |
| `get_due_alerts`, `set_due_alerts` | Due notice timing, global and per task |
| `get_done_notices`, `set_done_notices` | Notices for done reports by others |
| `set_repeat` | Set, change or clear a [repeat](repeat.md) with its `ai_instruction`. `repeat` of `get_task` has the current one. |
| `list_schedules`, `create_schedule`, `update_schedule`, `delete_schedule` | [Scheduled tasks](schedule.md) per workspace and unassigned. Templates hold every task field and an `ai_instruction`. |
| `list_routines`, `create_routine`, `update_routine`, `run_routine`, `delete_routine` | Bot [routines](routine.md). A bot runs an instruction at set times and notifies. No tasks are made. |
| `add_schedule_attachment`, `delete_schedule_attachment` | Template attachments, copied to each new task |
| `get_time_stats`, `set_time_basis` | Elapsed time stats and the time basis. See [estimates](timing.md). |
| `get_task_preferences`, `set_task_preferences` | Defaults of the task and workspace settings pages |
| `import_tasks` | [Import](import.md) from Notion, Redmine, Backlog, ClickUp and Slack, without duplicates |
| `get_pomodoro`, `pomodoro`, `list_work_logs` | [Pomodoro](pomodoro.md) state, control and work logs |
| `get_timer`, `timer` | [Timer](timer.md) state and control |
| `get_autostart`, `set_autostart` | [Startup](startup.md). Changes the OS entry, so `undo` does not revert it. |
| `get_on_top`, `set_on_top` | Always on top, as in `{"on": true, "window": "pomodoro"}`. Windows: `task`, `pomodoro`, `timer`, `chat`, `shell`. Applied within 2 seconds. Not undone by `undo`. |
| `undo`, `redo` | Undo or redo one change from this server |

| Topic | Behavior |
| --- | --- |
| Plugin tools | Tools of enabled [plugins](plugins.md#plugin-tools) appear as `<plugin id>__<name>`. Read only connections get only plugins without `write`. |
| People | By ID or name. Unknown names are added to the task's workspace, or to all workspaces for a task outside any. |
| Screen | Changes show in the open app within seconds. |
| Undo | Each call is one step, kept in server memory until it ends, with the same limits as the app. App `Ctrl/⌘ + Z` undoes app actions. Server changes undo with `undo`. |

## Access Keys

Give each agent its own key to limit what it can do. Issue keys in “Settings” › “Security” › “Access key” › “Issue access key” and pass them in `MALAKT_MAHOZ_KEY`.

![](images/mcp-access-key-2x.webp)

The list shows name, rights, lock access, hours, last use and state per key. Click a row to edit. Esc or “Access key” returns.

| Per key | Default |
| --- | --- |
| Read and write, or read only with `list_` and `get_` tools | Read and write |
| Access while locked: allowed or blocked | Blocked |

| Topic | Behavior |
| --- | --- |
| Secret | Shown once. The database keeps a hash and the last 4 characters. |
| Copy | The detail copies the key, a Claude Code command and a JSON MCP config. |
| Changes | Checked on every call, so revoked or changed keys apply to running servers at once. |
| Locked access | Allowing it asks for the passkey when the lock is on, so nobody can allow it while you are away. |
| Rotate | “Rotate” replaces only the secret and keeps the rest. The old one stops at once. Cannot be undone. Asks for the passkey for keys with locked access. |
| Revoke | “Revoke”. Cannot be undone. |
| Shortcut | Also from “Settings” › “Access key” in the plug button menu of the app terminal. |

### Period and Hours

The key detail sets when the key works, in local time.

| Field | Values |
| --- | --- |
| Start | Same calendar as task due dates. `12/1`, `12/1 9:00` and `明日` work. A date starts at the beginning of the day. “Remove” returns to issue time. |
| Expiry | Same calendar. A date lasts to the end of the day. “Period” offers 1 hour, today, 7, 30 and 90 days. |
| Hours | Always, daily, weekdays or per weekday, in 30 minute steps. Per weekday has a switch and hours per day, “None” when off. An end before the start crosses midnight, shown as “Next day”. |

Outside them, MCP returns an error with the key name and hours, and commands print the same and exit with code 3. Running servers stop at the next call. Keys unusable now show why in the list and detail.

```sh
claude mcp add --scope user malakt-mahoz -e MALAKT_MAHOZ_KEY=<key> -- /path/to/malakt-mahoz mcp
codex mcp add malakt-mahoz --env MALAKT_MAHOZ_KEY=<key> -- /path/to/malakt-mahoz mcp
MALAKT_MAHOZ_KEY=<key> malakt-mahoz tasks
```

For `mcpServers` configs like Cursor, put `MALAKT_MAHOZ_KEY` in `env`. `malakt-mahoz mcp config` with `MALAKT_MAHOZ_KEY` set prints a config with the key.

## Keyless Connections

Connections without `MALAKT_MAHOZ_KEY` or `Authorization` follow the rules in “Settings” › “Security” › “MCP connections” › “Keyless access”. Add any number with “Add hours for keyless access”.

![](images/mcp-keyless-2x.webp)

| Per rule | When added |
| --- | --- |
| Read and write, or read only | Read and write |
| Access while locked: allowed or blocked | Blocked |
| Start, expiry and hours as in [period and hours](#period-and-hours) | Always |

| Topic | Behavior |
| --- | --- |
| Matching | Any matching rule allows access. Read and write if any match allows it, else read only. |
| No rules | Keyless connections can do nothing. The list shows “None” and that a key is required. |
| Default | One rule, read and write at all times, as before keys existed. Older “読み取りのみ” or “使えない” settings move to matching rules. |
| Outside hours | MCP returns the keyless hours and that a key is needed otherwise. Commands exit with code 3. |

| Goal | Rule |
| --- | --- |
| Keyless on weekday daytime only | One rule with hours weekdays 9:00〜18:00 |
| Keyless reading while locked | Read only, locked access allowed |
| Keyless read and write at night, even locked | Hours daily 22:00〜6:00, locked access allowed |
| Always require a key | Remove every rule with “Remove this rule” |

[Registrations made by the app terminal](#from-the-app-terminal) are keyless. After removing the rules, register those agents again with a key. A key written in `~/.cursor/mcp.json` stays when the app terminal rewrites the entry.

## HTTP

“Start” in “Settings” › “Security” › “MCP connections” › “HTTP connection” also serves MCP Streamable HTTP. “Stop” closes it. “Start automatically at launch” opens it at launch. Off by default.

![](images/mcp-http-2x.webp)

Opening and closing wait for the port in the background. The screen stays responsive with only the button disabled.

```text
http://127.0.0.1:39217/mcp
```

| Topic | Behavior |
| --- | --- |
| Access | Only `127.0.0.1`. Requests with another `Origin` or `Host` are refused. |
| Auto port | Reuses the last port if free, starting at 39217. Otherwise the next free port from 39217, remembered for next time. The URL shows next to “Open”. |
| Fixed port | Opens only on the chosen port, editable by clicking the number. If it is taken, it stays stopped and says why, including another running Malakt Mahoz. A failure at launch shows at the top. |
| State | “Open” with the URL and “Copy URL”, or “Stopped”. |
| Keys | `Authorization: Bearer <key>`. Keyless rules, lock, read only and hours work as with stdio. |
| Quit | The port closes with the app. |
| Protocol | `Mcp-Session-Id` is returned on `initialize`. No server notices, so `GET` returns 405. |

```sh
claude mcp add --scope user --transport http malakt-mahoz http://127.0.0.1:39217/mcp --header "Authorization: Bearer <key>"
```

While HTTP is open, a new key's detail copies this command too. With an auto port the port may change, so register again if it does.

## Lock

With the lock on, access works only while the app is unlocked, except keys with locked access. Locking or quitting the app makes running servers answer “Locked” at once. Unlocking resumes without restarting servers.

While unlocked, the app writes the time to the database every minute, and servers work only with a time within 150 seconds. After a crash, access stops after 150 seconds. Since servers need the running app, only commands like `malakt-mahoz tasks` with a key allowed while locked work while the app is closed.

## Commands

Agents and scripts without MCP call the same tools once per command. Output is one line of JSON. Exit code 0 on success, 1 on failure, 2 on a usage error, 3 when the lock or the key blocks access, including period, hours and read only. Keys and lock work as with MCP.

```sh
malakt-mahoz workspaces
malakt-mahoz people
malakt-mahoz tasks --workspace <ID> --query q7xk2mvp --all
malakt-mahoz task <ID>
malakt-mahoz call create_task '{"title":"r9tn4hce","due":"2026-12-01"}'
malakt-mahoz call add_comment '{"task_id":"<ID>","body":"k3vb8wza"}'
```

Each command ends after one call, so `undo` does not apply.
