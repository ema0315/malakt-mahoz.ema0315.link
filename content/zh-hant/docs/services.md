# 服務

在服務清單的“新增服務”中新增，選擇 API 形式後輸入“名稱和連線位址”。

## API 服務

可以使用相容以下任一 API 的服務，以及 LiteLLM 這樣的中轉伺服器。輸入 `https://ij8nrifm.example/v1` 這樣的基礎 URL。金鑰可省略。

| 形式 | 端點 |
| --- | --- |
| OpenAI | `<基礎 URL>/chat/completions` |
| Claude | Messages API 的 `<基礎 URL>/messages`。金鑰以 `x-api-key` 傳送。 |
| Gemini | `<基礎 URL>/models/<模型>:generateContent`。金鑰以 `x-goog-api-key` 傳送。基礎 URL 形如 `https://ij8nrifm.example/v1beta`。 |

## ACP 代理

支援 [Agent Client Protocol](https://agentclientprotocol.com) 的代理 CLI 可以作為 bot 的 AI。Claude Code、Codex、Antigravity、GitHub Copilot、Cursor、Grok Build、OpenCode、goose、Qwen Code、pi 一開始就在清單中。

其他代理把 API 形式設為“ACP”，輸入以 ACP 啟動的命令。含空格的參數用引號括起。

| 項目 | 行為 |
| --- | --- |
| 通訊 | 標準輸入輸出的 JSON-RPC |
| 帳戶 | 使用 CLI 的登入。 |
| Shell | 模型設定中的“Shell”。沒有時用“行為”的“ACP Shell” |
| WSL | 啟動該發行版中的代理。 |
| 允許 | 讀取檔案、搜尋、取得網頁 |
| 拒絕 | 代理自身改寫檔案和執行命令 |

## 刪除服務

刪除服務時其金鑰也刪除。

**此操作無法復原。**
