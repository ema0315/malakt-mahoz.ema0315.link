# MCP 服务器

Claude Code 这样的代理可以查看和编辑任务、工作区、负责人和评论。用 `malakt-mahoz mcp` 启动应用的可执行文件即成为服务器。通过标准输入输出或本机内的 [HTTP](#http) 通信。

## 注册

用以下命令在 Claude Code 中注册一次，任何文件夹中的 Claude 都能使用。

```sh
claude mcp add --scope user malakt-mahoz -- /path/to/malakt-mahoz mcp
```

| 代理 | 注册 |
| --- | --- |
| Claude Code | 上面的命令。要按文件夹设置时，把 `malakt-mahoz mcp config` 的输出放进 `.mcp.json`，或用 `claude --mcp-config <文件>` 传入。 |
| Codex CLI | `codex mcp add malakt-mahoz -- /path/to/malakt-mahoz mcp` |
| Cursor | 把 `malakt-mahoz mcp config` 的输出放进 `~/.cursor/mcp.json`。 |
| 其他 | 读取 `mcpServers` 的工具，传入 `malakt-mahoz mcp config` 的输出。不支持 MCP 时使用[命令](#命令)。 |

### 在 WSL 中使用 Windows 应用

WSL 中的代理直接注册 Windows 的可执行文件。服务器在 Windows 侧运行，与 Windows 应用使用同一份数据。

```sh
claude mcp add --scope user malakt-mahoz -- "/mnt/c/<malakt-mahoz.exe 所在文件夹>/malakt-mahoz.exe" mcp
```

### 从应用的终端注册

在应用中打开[终端](terminal.md)时，会向该 Shell 的 Claude Code 和 Cursor 注册。Codex 用终端标签页右侧的插头按钮注册。

### 服务器的运行期间

服务器在应用运行期间工作。重启应用后请在代理侧重新连接。Claude Code 用 `/mcp`，Cursor 用设置中的 MCP 列表。`malakt-mahoz tasks` 这样的命令在应用退出后也能使用。

### Windows 上的命令输出

PowerShell 和命令提示符会在下一个提示符之后显示输出。要保存到文件，请像 `malakt-mahoz.exe mcp config > mcp.json` 这样重定向。

### 应用 Shell 的环境变量

| 变量 | 内容 |
| --- | --- |
| `MALAKT_MAHOZ_BIN` | 应用可执行文件路径 |
| `MALAKT_MAHOZ_DB` | 数据库路径 |
| `MALAKT_MAHOZ_BOT` | bot ID。只在 bot 执行的命令和代理 CLI 中设置。 |

带 `MALAKT_MAHOZ_BOT` 写入的任务和评论记为该 bot 所写。

## 工具

工具用 `api/*.tsp` 中的 TypeSpec 定义。`malakt-mahoz api` 可以输出 JSON。详情见 [API 定义](https://github.com/ema0315/malakt-mahoz/blob/main/docs/api.md)。

| 工具 | 行为 |
| --- | --- |
| `list_workspaces`、`list_people` | 工作区和负责人 |
| `list_tasks` | 按工作区和字符串筛选任务。字符串从标题、说明、标签、负责人、URL、评论、附件名、Artifact 标题中搜索。用 `include_done` 包含完成和中止的任务。 |
| `get_task` | 一个任务及其评论、子任务、附件、变更历史 |
| `create_task`、`update_task`、`move_task`、`delete_task` | 创建、编辑、移动、删除。用 `assignees` 一并设置负责人和 RACI 角色。URL 用 `urls` 替换、`add_urls` 添加、`remove_urls` 删除。 |
| `set_assignee` | 设置一人的角色。R 是执行负责人，A 是最终负责人，C 是咨询对象，I 是知会对象。不存在的人会添加。角色为空则取消负责。 |
| `set_assignee_done` | 设置或撤销一人部分的完成。所有人部分完成后任务也完成。在已完成任务上撤销时回到进行中。 |
| `link_task`、`reorder_tasks` | 切换在其他工作区中的显示、设置手动排序 |
| `add_comment` | 以自己的身份评论。支持回复和审阅评论。 |
| `update_comment`、`delete_comment` | 编辑、固定、解决、删除 |
| `add_attachment`、`delete_attachment` | 添加、删除附件 |
| `issue_ticket`、`revoke_tickets` | 发行、撤销完成工单 |
| `create_workspace`、`update_workspace`、`delete_workspace` | 创建、改名、移动、排序、删除 |
| `get_workspace_settings`、`update_workspace_settings` | 基准日、新任务默认值、终端文件夹 |
| `list_ai_skills`、`create_ai_skill`、`update_ai_skill`、`delete_ai_skill` | 全局和工作区的 AI 技能。服务器会告知代理遵循启用的技能。 |
| `list_artifacts`、`get_artifact`、`create_artifact`、`update_artifact`、`delete_artifact` | Artifact 页面。把 `link` 放进说明或评论会变成打开页面的标记。 |
| `create_person`、`update_person`、`delete_person` | 创建，编辑名称、备注和工作区，删除。创建时指定 `workspace_id` 会添加到该工作区。 |
| `list_categories`、`list_notices`、`mark_notices_read` | 标签、通知、标记已读。标签按工作区划分。没有 `workspace_id` 时按顶层工作区汇总。 |
| `get_due_alerts`、`set_due_alerts` | 截止日期通知时间。全局和按任务 |
| `get_done_notices`、`set_done_notices` | 他人完成报告的通知 |
| `set_repeat` | 设置、修改、取消[重复](repeat.md)和 `ai_instruction`。当前设置在 `get_task` 的 `repeat` 中。 |
| `list_schedules`、`create_schedule`、`update_schedule`、`delete_schedule` | 按工作区和无所属的[定时任务](schedule.md)。模板包含任务的所有项目和 `ai_instruction`。 |
| `list_routines`、`create_routine`、`update_routine`、`run_routine`、`delete_routine` | bot 的[例行任务](routine.md)。bot 在指定时间执行指示并通知。 |
| `add_schedule_attachment`、`delete_schedule_attachment` | 模板附件。复制到每个新任务。 |
| `get_time_stats`、`set_time_basis` | 耗时统计和基准。详见[预估工时](timing.md)。 |
| `get_task_preferences`、`set_task_preferences` | 任务和工作区设置页的默认值 |
| `import_tasks` | 从 Notion、Redmine、Backlog、ClickUp、Slack 无重复地[导入](import.md) |
| `get_pomodoro`、`pomodoro`、`list_work_logs` | [番茄钟](pomodoro.md)状态、操作、工作记录 |
| `get_timer`、`timer` | [计时器](pomodoro.md)状态和操作 |
| `get_autostart`、`set_autostart` | [开机启动](startup.md) |
| `get_on_top`、`set_on_top` | 窗口置顶。如 `{"on": true, "window": "pomodoro"}`。窗口为 `task`、`pomodoro`、`timer`、`chat`、`shell`。2 秒内生效。 |
| `undo`、`redo` | 撤销、重做本服务器的一次更改 |

| 项目 | 行为 |
| --- | --- |
| 插件工具 | 启用的[插件](plugins.md#插件的工具)工具以 `<插件 ID>__<名称>` 列出。只读连接只能使用没有 `write` 的插件。 |
| 负责人 | 用 ID 或名称指定。未登记的名称添加到任务所在工作区。不属于工作区的任务，作为全部工作区的负责人添加。 |
| 画面 | 数秒内反映到打开的应用中。 |
| 撤销 | 一次调用是一个操作。记录保存在内存中直到服务器结束，上限与应用相同。应用的 `Ctrl/⌘ + Z` 撤销应用中的操作，`undo` 撤销服务器的更改。 |

## 访问密钥

为每个代理发行密钥可以限制其权限。在“设置”›“安全”›“访问密钥”中发行，用 `MALAKT_MAHOZ_KEY` 传入。

![](images/mcp-access-key-2x.webp)

| 每个密钥的设置 | 默认 |
| --- | --- |
| 读写，或只能使用 `list_` 和 `get_` 工具的只读 | 读写 |
| 锁定期间使用 | 禁止 |

| 项目 | 行为 |
| --- | --- |
| 密钥字符串 | 只显示一次。数据库保存哈希和末尾 4 个字符。 |
| 变更 | 每次调用时检查，失效和更改立即反映到运行中的服务器。 |
| 锁定期间使用 | 使用锁定时，授权时要求通行密钥。 |
| “轮换” | 只替换密钥字符串。旧密钥立即失效。 |
| “使失效” | 使密钥失效。**此操作无法撤销。** |

### 有效期和时间段

按设备本地时间判断。

| 项目 | 值 |
| --- | --- |
| 开始 | 只填日期时从当天开始。 |
| 截止 | 只填日期时到当天结束。 |
| 使用时间 | 以 30 分钟为单位。结束早于开始时跨日。 |

在范围之外，MCP 返回错误，命令以退出码 3 结束。运行中的服务器从下一次调用起无法使用。

```sh
claude mcp add --scope user malakt-mahoz -e MALAKT_MAHOZ_KEY=<密钥> -- /path/to/malakt-mahoz mcp
codex mcp add malakt-mahoz --env MALAKT_MAHOZ_KEY=<密钥> -- /path/to/malakt-mahoz mcp
MALAKT_MAHOZ_KEY=<密钥> malakt-mahoz tasks
```

Cursor 这类 `mcpServers` 设置中，把 `MALAKT_MAHOZ_KEY` 放进 `env`。设置 `MALAKT_MAHOZ_KEY` 后运行 `malakt-mahoz mcp config`，会输出包含密钥的设置。

## 无密钥连接

没有密钥的连接遵循“设置”›“安全”›“MCP 连接”›“无密钥连接”的规则。至少需要一条规则。

![](images/mcp-keyless-2x.webp)

| 项目 | 行为 |
| --- | --- |
| 默认 | 有一条始终可读写的规则。 |
| 添加的规则 | 解锁期间可读写。 |
| 多条规则 | 符合任意一条即可使用。其中有允许编辑的规则时可以编辑。 |

[从应用的终端注册](#从应用的终端注册)不带密钥。删除规则后请带密钥重新注册。

## HTTP

在“设置”›“安全”›“MCP 连接”›“HTTP 连接”中启动后，可以用 MCP 的 Streamable HTTP 连接。退出应用时端口关闭。

![](images/mcp-http-2x.webp)

```text
http://127.0.0.1:39217/mcp
```

| 项目 | 行为 |
| --- | --- |
| 连接来源 | `127.0.0.1` |
| 自动端口 | 从 39217 开始，沿用上次的端口。被占用时使用下一个空闲端口并记住。编号变化时请重新注册。 |
| 固定端口 | 只在所选端口打开。被占用时保持停止。 |
| 密钥 | `Authorization: Bearer <密钥>` |
| 协议 | `initialize` 返回 `Mcp-Session-Id`。 |

```sh
claude mcp add --scope user --transport http malakt-mahoz http://127.0.0.1:39217/mcp --header "Authorization: Bearer <密钥>"
```

## 锁定

使用锁定时，除允许锁定期间使用的密钥外，只能在解锁期间使用。

应用异常退出时，150 秒后无法使用。应用退出期间，只有带允许锁定期间使用的密钥的命令可以使用。

## 命令

不支持 MCP 的代理和脚本，可以每条命令调用一个相同的工具。输出是一行 JSON。退出码成功为 0，失败为 1，用法错误为 2，因有效期、时间段、只读在内的锁定或密钥被拒绝为 3。密钥和锁定的处理与 MCP 相同。

```sh
malakt-mahoz workspaces
malakt-mahoz people
malakt-mahoz tasks --workspace <ID> --query q7xk2mvp --all
malakt-mahoz task <ID>
malakt-mahoz call create_task '{"title":"r9tn4hce","due":"2026-12-01"}'
malakt-mahoz call add_comment '{"task_id":"<ID>","body":"k3vb8wza"}'
```
