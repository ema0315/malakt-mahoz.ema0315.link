# MCP 伺服器

Claude Code 這樣的代理可以檢視和編輯任務、工作區、負責人和評論。用 `malakt-mahoz mcp` 啟動應用程式的執行檔即成為伺服器。透過標準輸入輸出或本機內的 [HTTP](#http) 通訊。

## 註冊

用以下命令在 Claude Code 中註冊一次，任何資料夾中的 Claude 都能使用。

```sh
claude mcp add --scope user malakt-mahoz -- /path/to/malakt-mahoz mcp
```

| 代理 | 註冊 |
| --- | --- |
| Claude Code | 上面的命令。要按資料夾設定時，把 `malakt-mahoz mcp config` 的輸出放進 `.mcp.json`，或用 `claude --mcp-config <檔案>` 傳入。 |
| Codex CLI | `codex mcp add malakt-mahoz -- /path/to/malakt-mahoz mcp` |
| Cursor | 把 `malakt-mahoz mcp config` 的輸出放進 `~/.cursor/mcp.json`。 |
| 其他 | 讀取 `mcpServers` 的工具，傳入 `malakt-mahoz mcp config` 的輸出。不支援 MCP 時使用[命令](#命令)。 |

### 在 WSL 中使用 Windows 應用程式

WSL 中的代理直接註冊 Windows 的執行檔。伺服器在 Windows 側執行，與 Windows 應用程式使用同一份資料。

```sh
claude mcp add --scope user malakt-mahoz -- "/mnt/c/<malakt-mahoz.exe 所在資料夾>/malakt-mahoz.exe" mcp
```

### 從應用程式的終端註冊

在應用程式中開啟[終端](terminal.md)時，會向該 Shell 的 Claude Code 和 Cursor 註冊。Codex 用終端分頁右側的插頭按鈕註冊。

### 伺服器的執行期間

伺服器在應用程式執行期間工作。重新啟動應用程式後請在代理側重新連線。Claude Code 用 `/mcp`，Cursor 用設定中的 MCP 清單。`malakt-mahoz tasks` 這樣的命令在應用程式退出後也能使用。

### Windows 上的命令輸出

PowerShell 和命令提示符會在下一個提示符之後顯示輸出。要儲存到檔案，請像 `malakt-mahoz.exe mcp config > mcp.json` 這樣重新導向。

### 應用程式 Shell 的環境變數

| 變數 | 內容 |
| --- | --- |
| `MALAKT_MAHOZ_BIN` | 應用程式執行檔路徑 |
| `MALAKT_MAHOZ_DB` | 資料庫路徑 |
| `MALAKT_MAHOZ_BOT` | bot ID。只在 bot 執行的命令和代理 CLI 中設定。 |

帶 `MALAKT_MAHOZ_BOT` 寫入的任務和評論記為該 bot 所寫。

## 工具

工具用 `api/*.tsp` 中的 TypeSpec 定義。`malakt-mahoz api` 可以輸出 JSON。詳情見 [API 定義](https://github.com/ema0315/malakt-mahoz/blob/main/docs/api.md)。

| 工具 | 行為 |
| --- | --- |
| `list_workspaces`、`list_people` | 工作區和負責人 |
| `list_tasks` | 按工作區和字串篩選任務。字串從標題、說明、標籤、負責人、URL、評論、附件名、Artifact 標題中搜索。用 `include_done` 包含完成和中止的任務。 |
| `get_task` | 一個任務及其評論、子任務、附件、變更歷史 |
| `create_task`、`update_task`、`move_task`、`delete_task` | 建立、編輯、移動、刪除。用 `assignees` 一併設定負責人和 RACI 角色。URL 用 `urls` 替換、`add_urls` 新增、`remove_urls` 刪除。 |
| `set_assignee` | 設定一人的角色。R 是執行負責人，A 是最終負責人，C 是諮詢對象，I 是知會對象。不存在的人會新增。角色為空則取消負責。 |
| `set_assignee_done` | 設定或復原一人部分的完成。所有人部分完成後任務也完成。在已完成任務上復原時回到進行中。 |
| `link_task`、`reorder_tasks` | 切換在其他工作區中的顯示、設定手動排序 |
| `add_comment` | 以自己的身份評論。支援回覆和審閱評論。 |
| `update_comment`、`delete_comment` | 編輯、固定、解決、刪除 |
| `add_attachment`、`delete_attachment` | 新增、刪除附件 |
| `issue_ticket`、`revoke_tickets` | 發行、復原完成工單 |
| `create_workspace`、`update_workspace`、`delete_workspace` | 建立、改名、移動、排序、刪除 |
| `get_workspace_settings`、`update_workspace_settings` | 基準日、新任務預設值、終端資料夾 |
| `list_ai_skills`、`create_ai_skill`、`update_ai_skill`、`delete_ai_skill` | 全域和工作區的 AI 技能。伺服器會告知代理遵循啟用的技能。 |
| `list_artifacts`、`get_artifact`、`create_artifact`、`update_artifact`、`delete_artifact` | Artifact 頁面。把 `link` 放進說明或評論會變成開啟頁面的標記。 |
| `create_person`、`update_person`、`delete_person` | 建立，編輯名稱、備註和工作區，刪除。建立時指定 `workspace_id` 會新增到該工作區。 |
| `list_categories`、`list_notices`、`mark_notices_read` | 標籤、通知、標記已讀。標籤按工作區劃分。沒有 `workspace_id` 時按頂層工作區彙總。 |
| `get_due_alerts`、`set_due_alerts` | 截止日期通知時間。全域和按任務 |
| `get_done_notices`、`set_done_notices` | 他人完成報告的通知 |
| `set_repeat` | 設定、修改、取消[重複](repeat.md)和 `ai_instruction`。當前設定在 `get_task` 的 `repeat` 中。 |
| `list_schedules`、`create_schedule`、`update_schedule`、`delete_schedule` | 按工作區和無所屬的[排程任務](schedule.md)。範本包含任務的所有項目和 `ai_instruction`。 |
| `list_routines`、`create_routine`、`update_routine`、`run_routine`、`delete_routine` | bot 的[例行任務](routine.md)。bot 在指定時間執行指示並通知。 |
| `add_schedule_attachment`、`delete_schedule_attachment` | 範本附件。複製到每個新任務。 |
| `get_time_stats`、`set_time_basis` | 耗時統計和基準。詳見[預估工時](timing.md)。 |
| `get_task_preferences`、`set_task_preferences` | 任務和工作區設定頁的預設值 |
| `import_tasks` | 從 Notion、Redmine、Backlog、ClickUp、Slack 無重複地[匯入](import.md) |
| `get_pomodoro`、`pomodoro`、`list_work_logs` | [番茄鐘](pomodoro.md)狀態、操作、工作記錄 |
| `get_timer`、`timer` | [計時器](pomodoro.md)狀態和操作 |
| `get_autostart`、`set_autostart` | [開機啟動](startup.md) |
| `get_on_top`、`set_on_top` | 視窗置頂。如 `{"on": true, "window": "pomodoro"}`。視窗為 `task`、`pomodoro`、`timer`、`chat`、`shell`。2 秒內生效。 |
| `undo`、`redo` | 復原、重做本伺服器的一次更改 |

| 項目 | 行為 |
| --- | --- |
| 外掛工具 | 啟用的[外掛](plugins.md#外掛的工具)工具以 `<外掛 ID>__<名稱>` 列出。唯讀連線只能使用沒有 `write` 的外掛。 |
| 負責人 | 用 ID 或名稱指定。未登記的名稱新增到任務所在工作區。不屬於工作區的任務，作為全部工作區的負責人新增。 |
| 畫面 | 數秒內反映到開啟的應用程式中。 |
| 復原 | 一次呼叫是一個操作。記錄儲存在記憶體中直到伺服器結束，上限與應用程式相同。應用程式的 `Ctrl/⌘ + Z` 復原應用程式中的操作，`undo` 復原伺服器的更改。 |

## 存取金鑰

為每個代理發行金鑰可以限制其權限。在“設定”›“安全”›“存取金鑰”中發行，用 `MALAKT_MAHOZ_KEY` 傳入。

![](images/mcp-access-key-2x.webp)

| 每個金鑰的設定 | 預設 |
| --- | --- |
| 讀寫，或只能使用 `list_` 和 `get_` 工具的唯讀 | 讀寫 |
| 鎖定期間使用 | 禁止 |

| 項目 | 行為 |
| --- | --- |
| 金鑰字串 | 只顯示一次。資料庫儲存雜湊和末尾 4 個字元。 |
| 變更 | 每次呼叫時檢查，失效和更改立即反映到執行中的伺服器。 |
| 鎖定期間使用 | 使用鎖定時，授權時要求通行金鑰。 |
| “輪換” | 只替換金鑰字串。舊金鑰立即失效。 |
| “使失效” | 使金鑰失效。**此操作無法復原。** |

### 有效期和時間段

按裝置本機時間判斷。

| 項目 | 值 |
| --- | --- |
| 開始 | 只填日期時從當天開始。 |
| 截止 | 只填日期時到當天結束。 |
| 使用時間 | 以 30 分鐘為單位。結束早於開始時跨日。 |

在範圍之外，MCP 返回錯誤，命令以結束代碼 3 結束。執行中的伺服器從下一次呼叫起無法使用。

```sh
claude mcp add --scope user malakt-mahoz -e MALAKT_MAHOZ_KEY=<金鑰> -- /path/to/malakt-mahoz mcp
codex mcp add malakt-mahoz --env MALAKT_MAHOZ_KEY=<金鑰> -- /path/to/malakt-mahoz mcp
MALAKT_MAHOZ_KEY=<金鑰> malakt-mahoz tasks
```

Cursor 這類 `mcpServers` 設定中，把 `MALAKT_MAHOZ_KEY` 放進 `env`。設定 `MALAKT_MAHOZ_KEY` 後執行 `malakt-mahoz mcp config`，會輸出包含金鑰的設定。

## 無金鑰連線

沒有金鑰的連線遵循“設定”›“安全”›“MCP 連線”›“無金鑰連線”的規則。至少需要一條規則。

![](images/mcp-keyless-2x.webp)

| 項目 | 行為 |
| --- | --- |
| 預設 | 有一條始終可讀寫的規則。 |
| 新增的規則 | 解鎖期間可讀寫。 |
| 多條規則 | 符合任意一條即可使用。其中有允許編輯的規則時可以編輯。 |

[從應用程式的終端註冊](#從應用程式的終端註冊)不帶金鑰。刪除規則後請帶金鑰重新註冊。

## HTTP

在“設定”›“安全”›“MCP 連線”›“HTTP 連線”中啟動後，可以用 MCP 的 Streamable HTTP 連線。退出應用程式時埠關閉。

![](images/mcp-http-2x.webp)

```text
http://127.0.0.1:39217/mcp
```

| 項目 | 行為 |
| --- | --- |
| 連線來源 | `127.0.0.1` |
| 自動埠 | 從 39217 開始，沿用上次的埠。被佔用時使用下一個空閒埠並記住。編號變化時請重新註冊。 |
| 固定埠 | 只在所選埠開啟。被佔用時保持停止。 |
| 金鑰 | `Authorization: Bearer <金鑰>` |
| 協議 | `initialize` 返回 `Mcp-Session-Id`。 |

```sh
claude mcp add --scope user --transport http malakt-mahoz http://127.0.0.1:39217/mcp --header "Authorization: Bearer <金鑰>"
```

## 鎖定

使用鎖定時，除允許鎖定期間使用的金鑰外，只能在解鎖期間使用。

應用程式異常退出時，150 秒後無法使用。應用程式退出期間，只有帶允許鎖定期間使用的金鑰的命令可以使用。

## 命令

不支援 MCP 的代理和指令碼，可以每條命令呼叫一個相同的工具。輸出是一行 JSON。結束代碼成功為 0，失敗為 1，用法錯誤為 2，因有效期、時間段、唯讀在內的鎖定或金鑰被拒絕為 3。金鑰和鎖定的處理與 MCP 相同。

```sh
malakt-mahoz workspaces
malakt-mahoz people
malakt-mahoz tasks --workspace <ID> --query q7xk2mvp --all
malakt-mahoz task <ID>
malakt-mahoz call create_task '{"title":"r9tn4hce","due":"2026-12-01"}'
malakt-mahoz call add_comment '{"task_id":"<ID>","body":"k3vb8wza"}'
```
