# Plugins

Plugins add right-click commands on tasks and workspaces, plugin settings, task detail fields, task list columns, and tools for the app AI and MCP. A plugin is [WebAssembly](https://webassembly.org/) running on [Extism](https://extism.org/). Plugins drive the app with the same [tools](https://github.com/ema0315/malakt-mahoz/blob/main/docs/api.md) as MCP and the app AI.

![](images/plugins-task-menu-2x.webp)

## Location

Each plugin is a folder holding `plugin.toml` and a WASM file, placed directly inside a plugin folder.

| Folder | Control |
| --- | --- |
| Default `~/.malakt-mahoz/plugins` | Can be turned off in “Settings” › “Plugins”. Separate from the database folder. |
| Folders added in settings | “Add folder” in “Settings” › “Plugins”, any number |
| `MALAKT_MAHOZ_PLUGINS` | Several folders split by the OS path separator, `:` on macOS and Linux, `;` on Windows |

Folders are read in table order. For plugins with the same ID, the first one found wins.

```
~/.malakt-mahoz/plugins/
  task-markdown/
    plugin.toml
    plugin.wasm
```

![](images/plugins-settings-2x.webp)

## Enabling

Found plugins start disabled. The switch in “Settings” › “Plugins” shows the requested rights, command places, detail fields, list columns and AI and MCP tools. “Enable” enables the plugin. With the lock on, the passkey is asked too.

![](images/plugins-approve-2x.webp)

Enabling records hashes of `plugin.toml` and the WASM. If a file changes later, the plugin shows “Changed” and stays off until enabled again.

## URL installation

“Add from URL” in “Settings” › “Plugins” takes a URL. “Fetch” fetches the plugin. A warning lists the source, the version and the permissions. “Add” saves the files. A new plugin starts disabled. Once saved, it works offline.

| Source | URL | Version |
| --- | --- | --- |
| gist | The gist page or a raw URL | A 40-character revision |
| GitHub | A repository, folder, file or tag page | A tag, commit or branch |
| Other sites | A single-file plugin | The SHA-256 of the file |

Leave the version empty to fetch the latest. With a version set, updates fetch that same version. To move to another version, add the same URL again with the new version.

Updates run only when you press the update button in the list. If the contents changed, the warning appears again and new permissions are marked “New”. If fetching fails, the current version stays in use.

Only https URLs work, and redirects must meet the same conditions. The limit is 32 MB per file and 48 MB in total. If a saved file is modified, the plugin shows “Changed” and can't be enabled until you update it.

## Single-file plugins

Put the contents in `plugin.toml` as well to publish a plugin as one file in a gist. The file can have any name there. If a gist has several `.toml` files, `plugin.toml` is used.

| Contents | Key |
| --- | --- |
| WASM | `wasm_base64 = "<base64>"` |
| Backgrounds and sounds | `file` and `data = "<base64>"` in `[[styles]]` and `[[sounds]]` |
| Translations | `table` in `[[languages]]` |

```toml
id = "q7xk2mvp"
name = "t4hz9w"
version = "1.0.0"
api = 1
permissions = ["read"]
wasm_base64 = "AGFzbQEAAAA…"

[[commands]]
id = "k3vn8rtc"
title = "h3nd8wzr"
on = "task"
```

## plugin.toml

```toml
id = "task-markdown"          # up to 64 lowercase letters, digits and -. Approval is tied to it.
name = "Copy as Markdown"     # 1 to 60 characters
version = "1.0.0"
api = 1                       # API version, currently 1
description = "Copy a task and its subtasks as a Markdown checklist"
permissions = ["read"]        # read, write
wasm = "plugin.wasm"          # file in the plugin.toml folder, plugin.wasm when omitted

[[commands]]
id = "copy"                   # lowercase letters, digits and -
title = "Copy as Markdown"    # menu label
on = "task"                   # task or workspace right-click menu

[[settings]]                  # items edited with the knob in plugin settings
id = "due"                    # lowercase letters, digits and -
title = "Include due date"
type = "toggle"               # toggle, text up to 1000 characters, or select from options
default = true                # off, empty or the first option when omitted

[[settings]]
id = "bar"
title = "Progress mark"
type = "select"
options = ["■□", "●○"]

[[fields]]                    # field under the description in the task detail
id = "progress"
title = "Subtask progress"

[[columns]]                   # column added to the right of the task table
id = "subtasks"
title = "Subtasks"

[[tools]]                     # tool for the app AI and MCP
name = "checklist"            # lowercase letters, digits and _. Shown as <plugin id>__<name>.
description = "Turn a task and its subtasks into a Markdown checklist"
[tools.input]                 # JSON Schema of a type = "object" argument, none when omitted
type = "object"
required = ["task_id"]
[tools.input.properties.task_id]
type = "string"
```

Unknown keys stop the plugin from loading. “Settings” › “Plugins” names the file and the bad entry.

| Right | Tools |
| --- | --- |
| `read` | Names starting with `list_` and `get_` |
| `write` | Create, edit, delete and the rest |

Plugins cannot call `add_attachment` and `add_schedule_attachment`, which read local files, or the app AI only tools for shell, GitHub and Slack. Plugins have no file or network access. WASI is linked with no folders and no network, so only the clock and random numbers work. No HTTP functions are linked.

## Display Languages

A language plugin holds only a translation file. This command creates it.

```sh
malakt-mahoz language fr Français ~/.malakt-mahoz/plugins
```

The new folder `language-fr` holds `plugin.toml` and `words.tsv`. An existing folder is never overwritten. Fill in the third column of `words.tsv` in a text editor or a spreadsheet.

| Column | Content |
| --- | --- |
| 1 | Source text, kept as it is |
| 2 | English |
| 3 | Your translation. Empty rows show English. |

Keep names in braces like `{name}`. `{n|task|tasks}` picks the first word for 1 and the second for other numbers. Save the file as UTF-8 with tabs.

```toml
[[languages]]
id = "fr"                     # lowercase language code such as fr or pt-br
title = "Français"            # name in the language list
file = "words.tsv"
```

To publish a single file, replace `file` with `table` and paste the rows of `words.tsv` between the triple quotes.

```toml
[[languages]]
id = "fr"
title = "Français"
table = '''
<rows of words.tsv>
'''
```

Translations are shown as plain text. A file with any of these is rejected with the line number and the reason.

- Control characters
- Escape sequences
- Hidden characters
- Direction marks
- Added links
- Added HTML symbols
- Changed brace names
- Overlong text
- Files over 4 MB
- Symbolic links

Confirmations, their buttons and texts about deletion, permissions, locks and sign-in stay in English. So does text sent to the AI and MCP.

## Settings

Plugins with `[[settings]]` get a knob button on their row in “Settings” › “Plugins”. It opens a settings screen with switches, text fields and menus. Text saves on Enter or when focus leaves. Only changed items are saved, so changes the AI makes meanwhile are kept. Values live in `plugins.values.<id>`.

Every function input carries `settings`, mapping item IDs to values, with `default` for unsaved items.

## Function Contract

The WASM exports the functions it uses. Input and output are JSON. Unknown output keys are an error.

| Function | Called | Input | Output |
| --- | --- | --- | --- |
| `command` | Right-click command pressed | `{"command": "<command id>", "task_id": "…", "settings": {…}}` for `on = "task"`, `workspace_id` for `on = "workspace"` | `{"notice": "text shown on screen", "copy": "text for the clipboard"}`. Both optional, empty output allowed. |
| `field` | Detail opened or data changed | `{"field": "<field id>", "task_id": "…", "settings": {…}}` | `{"markdown": "Markdown for the field"}`. `null` or empty hides the field. |
| `column` | List shown, list or data changed | `{"column": "<column id>", "task_ids": ["…"], "settings": {…}}` for visible tasks | `{"values": {"<task id>": "cell text up to 200 characters"}}`. Missing tasks get empty cells. |
| `tool` | The AI or MCP called the tool | `{"tool": "<tool name>", "args": {…}, "settings": {…}}` | Text returned as the tool result, usually JSON. Empty means `{}`. |

Fields and columns rebuild on every draw, so they call only read tools even with `write`. Columns show as the table width allows. Hovering a header shows the plugin name. A failed column turns its header red with the reason in the screen errors.

The app is driven through the host function `call_tool` in namespace `extism:host/user`. Input is `{"name": "get_task", "args": {"id": "…"}}`. The answer is `{"ok": <tool result>}` or `{"error": "<text>"}`.

`malakt-mahoz api` prints tool names and arguments. Each write call is one `Ctrl/⌘ + Z` step, and the history records the plugin name.

One call may take 5 seconds and 64 MiB. Waiting for `call_tool` does not count toward the 5 seconds. A failed command shows the plugin, command and reason on screen. A failed field shows the reason in the field.

## Building

Any language with an Extism PDK works. The sample is Rust in [examples/plugins/task-markdown](https://github.com/ema0315/malakt-mahoz/tree/main/examples/plugins/task-markdown).

```sh
mise run plugin-example     # build the sample and rebuild plugin.wasm
```

| Language | PDK | Build |
| --- | --- | --- |
| Rust | [extism-pdk](https://github.com/extism/rust-pdk) | `cargo build --target wasm32-unknown-unknown` |
| Go | [go-pdk](https://github.com/extism/go-pdk) | `tinygo build -target wasip1 -buildmode=c-shared` with [TinyGo](https://tinygo.org/). Go 1.24 and later also build with `GOOS=wasip1 go build -buildmode=c-shared`, with larger files. |
| JavaScript | [js-pdk](https://github.com/extism/js-pdk) | `extism-js` |
| Others | Zig, C, AssemblyScript, .NET, Haskell | Steps of each PDK |

## App Size

Extism with Wasmtime adds about 15 MB to the executable. Compiled plugins are not cached on disk.

## AI Control

The app AI uses `list_plugins`, `run_plugin_command`, `set_plugin_enabled`, `plugin_folder`, `set_plugin_default_folder` and `set_plugin_setting`. Enabling shows the approval screen, and only your “Enable” enables a plugin.

## Plugin Tools

`[[tools]]` of enabled plugins appear in the app AI and in MCP `tools/list` as `<plugin id>__<name>`. Descriptions start with a note naming the plugin. A call runs the `tool` function, and its output is the result. Tools called from the plugin follow its rights.

Read only runs like daily check-ins and read only MCP connections get only tools of plugins without `write`. Disabled plugins and plugins changed after enabling show no tools and say so when called.
