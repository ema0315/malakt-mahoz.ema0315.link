# Services

Use “Add service” in the list of services, then choose the API shape and fill in “Name and endpoint”.

## API Services

This connects services and relays like LiteLLM that speak one of these APIs. Enter a base URL like `https://ij8nrifm.example/v1`. The key is optional.

| Shape | Endpoint |
| --- | --- |
| OpenAI | `<base URL>/chat/completions` |
| Claude | Messages API `<base URL>/messages`, key in `x-api-key` |
| Gemini | `<base URL>/models/<model>:generateContent`, key in `x-goog-api-key`, base URL like `https://ij8nrifm.example/v1beta` |

## ACP Agents

An agent CLI that speaks the [Agent Client Protocol](https://agentclientprotocol.com) can answer as a bot. Claude Code, Codex, Antigravity, GitHub Copilot, Cursor, Grok Build, OpenCode, goose, Qwen Code and pi are listed from the start.

For another agent, choose the “ACP” shape and enter the command that starts it in ACP mode. Put quotes around arguments that contain spaces.

| Topic | Behavior |
| --- | --- |
| Protocol | JSON-RPC over standard input and output |
| Account | The sign-in of the CLI is used. |
| Shell | “Shell” in the model settings, else “ACP shell” in “Behavior” |
| WSL | The agent installed in that distribution starts. |
| Allowed | Reading files, search and fetching web pages |
| Refused | File writes and commands by the agent itself |

## Deleting a Service

Deleting a service also deletes its key.

**This action cannot be undone.**
