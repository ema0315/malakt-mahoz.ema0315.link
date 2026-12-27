# 服务

在服务列表的“添加服务”中添加，选择 API 形式后输入“名称和连接地址”。

## API 服务

可以使用兼容以下任一 API 的服务，以及 LiteLLM 这样的中转服务器。输入 `https://ij8nrifm.example/v1` 这样的基础 URL。密钥可省略。

| 形式 | 端点 |
| --- | --- |
| OpenAI | `<基础 URL>/chat/completions` |
| Claude | Messages API 的 `<基础 URL>/messages`。密钥以 `x-api-key` 发送。 |
| Gemini | `<基础 URL>/models/<模型>:generateContent`。密钥以 `x-goog-api-key` 发送。基础 URL 形如 `https://ij8nrifm.example/v1beta`。 |

## ACP 代理

支持 [Agent Client Protocol](https://agentclientprotocol.com) 的代理 CLI 可以作为 bot 的 AI。Claude Code、Codex、Antigravity、GitHub Copilot、Cursor、Grok Build、OpenCode、goose、Qwen Code、pi 一开始就在列表中。

其他代理把 API 形式设为“ACP”，输入以 ACP 启动的命令。含空格的参数用引号括起。

| 项目 | 行为 |
| --- | --- |
| 通信 | 标准输入输出的 JSON-RPC |
| 账户 | 使用 CLI 的登录。 |
| Shell | 模型设置中的“Shell”。没有时用“行为”的“ACP Shell” |
| WSL | 启动该发行版中的代理。 |
| 允许 | 读取文件、搜索、获取网页 |
| 拒绝 | 代理自身改写文件和执行命令 |

## 删除服务

删除服务时其密钥也删除。

**此操作无法撤销。**
