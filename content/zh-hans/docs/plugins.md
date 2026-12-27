# 插件

插件可以为任务和工作区的右键菜单添加命令，还可以添加插件设置、任务详情项目、任务列表的列，以及应用内 AI 和 MCP 的工具。插件是在 [Extism](https://extism.org/) 上运行的 [WebAssembly](https://webassembly.org/)。用与 MCP 和应用内 AI 相同的[工具](https://github.com/ema0315/malakt-mahoz/blob/main/docs/api.md)操作应用。

![](images/plugins-task-menu-2x.webp)

## 放置位置

每个插件是一个包含 `plugin.toml` 和 WASM 文件的文件夹，直接放在插件文件夹下。

| 文件夹 | 设置 |
| --- | --- |
| 默认的 `~/.malakt-mahoz/plugins` | 可在“设置”›“插件”中关闭。 |
| 在设置中添加的文件夹 | “设置”›“插件”的“添加文件夹” |
| `MALAKT_MAHOZ_PLUGINS` | 用系统路径分隔符指定多个文件夹。macOS 和 Linux 为 `:`，Windows 为 `;`。 |

文件夹按表中顺序加载。同一 ID 的插件有多个时使用最先找到的。

```
~/.malakt-mahoz/plugins/
  task-markdown/
    plugin.toml
    plugin.wasm
```

![](images/plugins-settings-2x.webp)

## 启用

找到的插件起初是停用的。在“设置”›“插件”中启用。

![](images/plugins-approve-2x.webp)

之后 `plugin.toml` 或 WASM 发生变化时显示“有变更”，再次启用之前处于停用状态。

## 从 URL 添加

用“设置”›“插件”›“从 URL 添加”添加。刚添加时是停用的。保存后离线也能运行。

| 来源 | URL | 版本 |
| --- | --- | --- |
| gist | gist 页面或 raw 的 URL | 40 个字符的修订号 |
| GitHub | 仓库、文件夹、文件、标签页面的 URL | 标签、提交、分支 |
| 其他网站 | 单文件插件的 URL | 文件的 SHA-256 |

版本留空时获取最新版。指定后更新时也获取同一版本。要换版本时，用相同 URL 和新版本再添加一次。

更新在按下列表的更新按钮时执行。

URL 和跳转目标须为 https。单个文件上限 32 MB，合计 48 MB。保存后文件被改写会显示“有变更”，需要通过更新重新获取才能启用。

## 单文件插件

在 `plugin.toml` 中写入内容，用 gist 的一个文件即可发布。gist 中的文件名随意。有多个 `.toml` 文件的 gist 使用 `plugin.toml`。

| 内容 | 写法 |
| --- | --- |
| WASM | `wasm_base64 = "<base64>"` |
| 背景和通知音 | `[[styles]]` 和 `[[sounds]]` 的 `file` 与 `data = "<base64>"` |
| 翻译 | `[[languages]]` 的 `table` |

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
id = "task-markdown"          # 小写英文字母、数字、-，最多 64 个字符。批准针对此 ID
name = "复制为 Markdown"       # 1〜60 个字符
version = "1.0.0"
api = 1                       # API 版本。目前为 1
description = "把任务和子任务复制为 Markdown 清单"
permissions = ["read"]        # read、write
wasm = "plugin.wasm"          # 与 plugin.toml 同文件夹的文件。省略时为 plugin.wasm

[[commands]]
id = "copy"                   # 小写英文字母、数字、-
title = "复制为 Markdown"      # 菜单显示名
on = "task"                   # task 或 workspace 的右键菜单

[[settings]]                  # 用插件设置旋钮按钮编辑的项目
id = "due"                    # 小写英文字母、数字、-
title = "包含截止日期"
type = "toggle"               # toggle、最多 1000 字符的 text、从 options 选择的 select
default = true                # 省略时为关、空或第一个选项

[[settings]]
id = "bar"
title = "进展符号"
type = "select"
options = ["■□", "●○"]

[[fields]]                    # 任务详情中说明下方的项目
id = "progress"
title = "子任务进展"

[[columns]]                   # 添加到任务表右侧的列
id = "subtasks"
title = "子任务"

[[tools]]                     # 应用内 AI 和 MCP 的工具
name = "checklist"            # 小写英文字母、数字、_。显示为 <插件 ID>__<名称>
description = "把任务和子任务做成 Markdown 清单"
[tools.input]                 # type = "object" 的参数 JSON Schema。省略时无参数
type = "object"
required = ["task_id"]
[tools.input.properties.task_id]
type = "string"
```

只能使用以上的键。出现未知键时，“设置”›“插件”显示文件名和相应项目。

| 权限 | 工具 |
| --- | --- |
| `read` | 名称以 `list_` 或 `get_` 开头的工具 |
| `write` | 创建、编辑、删除和其余工具 |

插件可以使用权限内的工具、时钟和随机数。读取本机文件的 `add_attachment` 和 `add_schedule_attachment`，以及应用内 AI 专用的 Shell、GitHub、Slack 工具不在范围内。

## 显示语言

语言插件只需要翻译文件。用以下命令生成。

```sh
malakt-mahoz language fr Français ~/.malakt-mahoz/plugins
```

生成的 `language-fr` 文件夹中有 `plugin.toml` 和 `words.tsv`。用文本编辑器或表格应用在 `words.tsv` 的第 3 列填写译文。

| 列 | 内容 |
| --- | --- |
| 1 | 原文 |
| 2 | 英语 |
| 3 | 译文。空行显示英语。 |

`{name}` 这样的花括号名称在译文中保留。`{n|task|tasks}` 在数量为 1 时显示前一个词，否则显示后一个词。文件以制表符分隔的 UTF-8 保存。

```toml
[[languages]]
id = "fr"                     # fr 或 pt-br 这样的小写语言代码
title = "Français"            # 语言列表中显示的名称
file = "words.tsv"
```

用单个文件发布时，把 `file` 换成 `table`，在三引号之间粘贴 `words.tsv` 的行。

```toml
[[languages]]
id = "fr"
title = "Français"
table = '''
<words.tsv 的行>
'''
```

译文按文字显示。含有以下任一内容的文件，会把行号和原因显示为错误。

- 控制字符
- 转义序列
- 不可见字符
- 改变文字方向的字符
- 新增的链接
- 新增的 HTML 符号
- 花括号名称改动
- 过长的译文
- 超过 4 MB 的文件
- 符号链接

确认文字和按钮，以及删除、权限、锁定和登录的文字仍以英语显示。传给 AI 和 MCP 的文字也保持英语。

## 设置

在 `plugin.toml` 中写 `[[settings]]` 会生成插件设置画面。值保存在 `plugins.values.<id>` 中。

每个函数的输入都包含 `settings`，对应项目 ID 和值。未保存的项目使用 `default`。

## 函数规格

WASM 导出要使用的函数。输入输出为 JSON。输出中有未知键时报错。

| 函数 | 调用时机 | 输入 | 输出 |
| --- | --- | --- | --- |
| `command` | 点击右键命令时 | `on = "task"` 时为 `{"command": "<命令 ID>", "task_id": "…", "settings": {…}}`，`on = "workspace"` 时为 `workspace_id` | `{"notice": "画面显示的文字", "copy": "放入剪贴板的文字"}`。两者都可省略，也可以输出空内容。 |
| `field` | 打开详情时、数据变化时 | `{"field": "<项目 ID>", "task_id": "…", "settings": {…}}` | `{"markdown": "项目中显示的 Markdown"}`。`null` 或空时隐藏项目。 |
| `column` | 显示列表时、列表或数据变化时 | 针对显示中的任务 `{"column": "<列 ID>", "task_ids": ["…"], "settings": {…}}` | `{"values": {"<任务 ID>": "最多 200 字符的单元格文字"}}`。未包含任务的单元格为空。 |
| `tool` | AI 或 MCP 调用工具时 | `{"tool": "<工具名>", "args": {…}, "settings": {…}}` | 作为工具结果返回的文字。通常是 JSON。空时按 `{}` 处理。 |

项目和列每次绘制时重新生成，因此即使有 `write` 也只能调用读取类工具。

操作应用使用命名空间 `extism:host/user` 的宿主函数 `call_tool`。输入为 `{"name": "get_task", "args": {"id": "…"}}`，响应为 `{"ok": <工具结果>}` 或 `{"error": "<文字>"}`。

`malakt-mahoz api` 输出工具名和参数。每次编辑调用是 `Ctrl/⌘ + Z` 的一个操作，变更历史中保留插件名。

一次调用最多使用 5 秒和 64 MiB。等待 `call_tool` 的时间不计入 5 秒。

## 构建

有 Extism PDK 的语言都可以编写。示例是 Rust 的 [examples/plugins/task-markdown](https://github.com/ema0315/malakt-mahoz/tree/main/examples/plugins/task-markdown)。

```sh
mise run plugin-example     # 构建示例并重新生成 plugin.wasm
```

| 语言 | PDK | 构建 |
| --- | --- | --- |
| Rust | [extism-pdk](https://github.com/extism/rust-pdk) | `cargo build --target wasm32-unknown-unknown` |
| Go | [go-pdk](https://github.com/extism/go-pdk) | [TinyGo](https://tinygo.org/) 的 `tinygo build -target wasip1 -buildmode=c-shared`。Go 1.24 及以上也可用 `GOOS=wasip1 go build -buildmode=c-shared` 构建，但文件更大。 |
| JavaScript | [js-pdk](https://github.com/extism/js-pdk) | `extism-js` |
| 其他 | Zig、C、AssemblyScript、.NET、Haskell | 各 PDK 的步骤 |

## 插件的工具

启用插件的 `[[tools]]` 在应用内 AI 和 MCP 的 `tools/list` 中以 `<插件 ID>__<名称>` 列出。说明开头带插件名。调用时执行 `tool` 函数，其输出即结果。插件调用的工具遵循插件的权限。

每日问候这类只读执行和只读 MCP 连接，只能使用没有 `write` 的插件工具。
