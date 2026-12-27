# 外掛

外掛可以為任務和工作區的右鍵選單新增命令，還可以新增外掛設定、任務詳情項目、任務清單的欄，以及應用程式內 AI 和 MCP 的工具。外掛是在 [Extism](https://extism.org/) 上執行的 [WebAssembly](https://webassembly.org/)。用與 MCP 和應用程式內 AI 相同的[工具](https://github.com/ema0315/malakt-mahoz/blob/main/docs/api.md)操作應用程式。

![](images/plugins-task-menu-2x.webp)

## 放置位置

每個外掛是一個包含 `plugin.toml` 和 WASM 檔案的資料夾，直接放在外掛資料夾下。

| 資料夾 | 設定 |
| --- | --- |
| 預設的 `~/.malakt-mahoz/plugins` | 可在“設定”›“外掛”中關閉。 |
| 在設定中新增的資料夾 | “設定”›“外掛”的“新增資料夾” |
| `MALAKT_MAHOZ_PLUGINS` | 用系統路徑分隔符指定多個資料夾。macOS 和 Linux 為 `:`，Windows 為 `;`。 |

資料夾按表中順序載入。同一 ID 的外掛有多個時使用最先找到的。

```
~/.malakt-mahoz/plugins/
  task-markdown/
    plugin.toml
    plugin.wasm
```

![](images/plugins-settings-2x.webp)

## 啟用

找到的外掛起初是停用的。在“設定”›“外掛”中啟用。

![](images/plugins-approve-2x.webp)

之後 `plugin.toml` 或 WASM 發生變化時顯示“有變更”，再次啟用之前處於停用狀態。

## 從 URL 新增

用“設定”›“外掛”›“從 URL 新增”新增。剛新增時是停用的。儲存後離線也能執行。

| 來源 | URL | 版本 |
| --- | --- | --- |
| gist | gist 頁面或 raw 的 URL | 40 個字元的修訂號 |
| GitHub | 儲存庫、資料夾、檔案、標籤頁面的 URL | 標籤、提交、分支 |
| 其他網站 | 單檔案外掛的 URL | 檔案的 SHA-256 |

版本留空時取得最新版。指定後更新時也取得同一版本。要換版本時，用相同 URL 和新版本再新增一次。

更新在按下清單的更新按鈕時執行。

URL 和跳轉目標須為 https。單個檔案上限 32 MB，合計 48 MB。儲存後檔案被改寫會顯示“有變更”，需要透過更新重新取得才能啟用。

## 單檔案外掛

在 `plugin.toml` 中寫入內容，用 gist 的一個檔案即可釋出。gist 中的檔名隨意。有多個 `.toml` 檔案的 gist 使用 `plugin.toml`。

| 內容 | 寫法 |
| --- | --- |
| WASM | `wasm_base64 = "<base64>"` |
| 背景和通知音 | `[[styles]]` 和 `[[sounds]]` 的 `file` 與 `data = "<base64>"` |
| 翻譯 | `[[languages]]` 的 `table` |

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
id = "task-markdown"          # 小寫英文字母、數字、-，最多 64 個字元。批准針對此 ID
name = "複製為 Markdown"       # 1〜60 個字元
version = "1.0.0"
api = 1                       # API 版本。目前為 1
description = "把任務和子任務複製為 Markdown 清單"
permissions = ["read"]        # read、write
wasm = "plugin.wasm"          # 與 plugin.toml 同資料夾的檔案。省略時為 plugin.wasm

[[commands]]
id = "copy"                   # 小寫英文字母、數字、-
title = "複製為 Markdown"      # 選單顯示名
on = "task"                   # task 或 workspace 的右鍵選單

[[settings]]                  # 用外掛設定旋鈕按鈕編輯的項目
id = "due"                    # 小寫英文字母、數字、-
title = "包含截止日期"
type = "toggle"               # toggle、最多 1000 字元的 text、從 options 選擇的 select
default = true                # 省略時為關、空或第一個選項

[[settings]]
id = "bar"
title = "進度符號"
type = "select"
options = ["■□", "●○"]

[[fields]]                    # 任務詳情中說明下方的項目
id = "progress"
title = "子任務進度"

[[columns]]                   # 新增到任務表右側的欄
id = "subtasks"
title = "子任務"

[[tools]]                     # 應用程式內 AI 和 MCP 的工具
name = "checklist"            # 小寫英文字母、數字、_。顯示為 <外掛 ID>__<名稱>
description = "把任務和子任務做成 Markdown 清單"
[tools.input]                 # type = "object" 的參數 JSON Schema。省略時無參數
type = "object"
required = ["task_id"]
[tools.input.properties.task_id]
type = "string"
```

只能使用以上的鍵。出現未知鍵時，“設定”›“外掛”顯示檔名和相應項目。

| 權限 | 工具 |
| --- | --- |
| `read` | 名稱以 `list_` 或 `get_` 開頭的工具 |
| `write` | 建立、編輯、刪除和其餘工具 |

外掛可以使用權限內的工具、時鐘和隨機數。讀取本機檔案的 `add_attachment` 和 `add_schedule_attachment`，以及應用程式內 AI 專用的 Shell、GitHub、Slack 工具不在範圍內。

## 顯示語言

語言外掛只需要翻譯檔案。用以下命令生成。

```sh
malakt-mahoz language fr Français ~/.malakt-mahoz/plugins
```

生成的 `language-fr` 資料夾中有 `plugin.toml` 和 `words.tsv`。用文字編輯器或表格應用程式在 `words.tsv` 的第 3 欄填寫譯文。

| 欄 | 內容 |
| --- | --- |
| 1 | 原文 |
| 2 | 英語 |
| 3 | 譯文。空列顯示英語。 |

`{name}` 這樣的花括號名稱在譯文中保留。`{n|task|tasks}` 在數量為 1 時顯示前一個詞，否則顯示後一個詞。檔案以製表符分隔的 UTF-8 儲存。

```toml
[[languages]]
id = "fr"                     # fr 或 pt-br 這樣的小寫語言程式碼
title = "Français"            # 語言清單中顯示的名稱
file = "words.tsv"
```

用單個檔案釋出時，把 `file` 換成 `table`，在三引號之間貼上 `words.tsv` 的內容。

```toml
[[languages]]
id = "fr"
title = "Français"
table = '''
<words.tsv 的內容>
'''
```

譯文按文字顯示。含有以下任一內容的檔案，會把行號和原因顯示為錯誤。

- 控制字元
- 轉義序列
- 不可見字元
- 改變文字方向的字元
- 新增的連結
- 新增的 HTML 符號
- 花括號名稱改動
- 過長的譯文
- 超過 4 MB 的檔案
- 符號連結

確認文字和按鈕，以及刪除、權限、鎖定和登入的文字仍以英語顯示。傳給 AI 和 MCP 的文字也保持英語。

## 設定

在 `plugin.toml` 中寫 `[[settings]]` 會生成外掛設定畫面。值儲存在 `plugins.values.<id>` 中。

每個函式的輸入都包含 `settings`，對應項目 ID 和值。未儲存的項目使用 `default`。

## 函式規格

WASM 匯出要使用的函式。輸入輸出為 JSON。輸出中有未知鍵時報錯。

| 函式 | 呼叫時機 | 輸入 | 輸出 |
| --- | --- | --- | --- |
| `command` | 點選右鍵命令時 | `on = "task"` 時為 `{"command": "<命令 ID>", "task_id": "…", "settings": {…}}`，`on = "workspace"` 時為 `workspace_id` | `{"notice": "畫面顯示的文字", "copy": "放入剪貼簿的文字"}`。兩者都可省略，也可以輸出空內容。 |
| `field` | 開啟詳情時、資料變化時 | `{"field": "<項目 ID>", "task_id": "…", "settings": {…}}` | `{"markdown": "項目中顯示的 Markdown"}`。`null` 或空時隱藏項目。 |
| `column` | 顯示清單時、清單或資料變化時 | 針對顯示中的任務 `{"column": "<欄 ID>", "task_ids": ["…"], "settings": {…}}` | `{"values": {"<任務 ID>": "最多 200 字元的儲存格文字"}}`。未包含任務的儲存格為空。 |
| `tool` | AI 或 MCP 呼叫工具時 | `{"tool": "<工具名>", "args": {…}, "settings": {…}}` | 作為工具結果返回的文字。通常是 JSON。空時按 `{}` 處理。 |

項目和欄每次繪製時重新生成，因此即使有 `write` 也只能呼叫讀取類工具。

操作應用程式使用名稱空間 `extism:host/user` 的宿主函式 `call_tool`。輸入為 `{"name": "get_task", "args": {"id": "…"}}`，回應為 `{"ok": <工具結果>}` 或 `{"error": "<文字>"}`。

`malakt-mahoz api` 輸出工具名和參數。每次編輯呼叫是 `Ctrl/⌘ + Z` 的一個操作，變更歷史中保留外掛名。

一次呼叫最多使用 5 秒和 64 MiB。等待 `call_tool` 的時間不計入 5 秒。

## 建置

有 Extism PDK 的語言都可以編寫。示例是 Rust 的 [examples/plugins/task-markdown](https://github.com/ema0315/malakt-mahoz/tree/main/examples/plugins/task-markdown)。

```sh
mise run plugin-example     # 建置示例並重新生成 plugin.wasm
```

| 語言 | PDK | 建置 |
| --- | --- | --- |
| Rust | [extism-pdk](https://github.com/extism/rust-pdk) | `cargo build --target wasm32-unknown-unknown` |
| Go | [go-pdk](https://github.com/extism/go-pdk) | [TinyGo](https://tinygo.org/) 的 `tinygo build -target wasip1 -buildmode=c-shared`。Go 1.24 及以上也可用 `GOOS=wasip1 go build -buildmode=c-shared` 建置，但檔案更大。 |
| JavaScript | [js-pdk](https://github.com/extism/js-pdk) | `extism-js` |
| 其他 | Zig、C、AssemblyScript、.NET、Haskell | 各 PDK 的步驟 |

## 外掛的工具

啟用外掛的 `[[tools]]` 在應用程式內 AI 和 MCP 的 `tools/list` 中以 `<外掛 ID>__<名稱>` 列出。說明開頭帶外掛名。呼叫時執行 `tool` 函式，其輸出即結果。外掛呼叫的工具遵循外掛的權限。

每日問候這類唯讀執行和唯讀 MCP 連線，只能使用沒有 `write` 的外掛工具。
