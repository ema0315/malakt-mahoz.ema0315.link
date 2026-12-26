# Bots

Bots need a connected AI service or a local AI. Without one, nothing is sent.

![](images/ai-chat-2x.webp)

## Bots

Chats, AI settings and memories are separate per bot. The last bot cannot be deleted.

![](images/ai-bot-edit-2x.webp)

### Main Bot

Work without a chosen bot runs as the main bot: task tidying, updates from comments, regular checks, AI instructions of repeats and scheduled tasks, chats without a bot and routines added without one.

Without a choice, or after the main bot is deleted, the first bot is the main one.

### Bot to Bot Requests

Tell a bot to ask another bot. It sends the request without a confirmation.

| Topic | Behavior |
| --- | --- |
| Confirmations | Auto-run and “Always allow in this chat” follow the original chat. Requests from routines and repeats run commands and agents without asking and never delete or import. |
| Stopping | Stopping the first chat stops every request that followed from it. |

### Memories

Bots save your preferences and corrections and send them with every later message. Ask the bot to forget one to delete it.

### Daily Check-in

The menu offers hourly times from 6:00 to 22:00. Ask in chat for any other time.

| Topic | Behavior |
| --- | --- |
| Content | Tasks due today or tomorrow, overdue tasks and stalled tasks |
| Read only | The bot changes nothing until you reply. |
| Missed time | Runs when the app opens later that day. If the time has passed on the day you set it, it starts the next day. |

![](images/ai-check-in-2x.webp)

## Services and Models

The service, model and thinking depth are saved per bot. Daily check-ins, routines, requests between bots and bots in panes use them too. For a model missing from the list, type its ID and press Enter.

### OpenAI Compatible Services

“Add service” connects services and relays like LiteLLM that speak one of these APIs. Enter a base URL like `https://ij8nrifm.example/v1`. The key is optional.

| Shape | Endpoint |
| --- | --- |
| OpenAI | `<base URL>/chat/completions` |
| Claude | Messages API `<base URL>/messages`, key in `x-api-key` |
| Gemini | `<base URL>/models/<model>:generateContent`, key in `x-goog-api-key`, base URL like `https://ij8nrifm.example/v1beta`, no effort |

Deleting a service also deletes its key.

### Local AI

Uses an AI server on this computer or your network. It works offline.

| Topic | Behavior |
| --- | --- |
| Servers | Ollama with `/api/chat`, and servers with the OpenAI `/v1/chat/completions`: LM Studio, llama.cpp `llama-server`, vLLM, LocalAI, Jan, KoboldCpp, text-generation-webui, GPT4All. |
| Discovery | With an empty “Server” URL, default ports on 127.0.0.1 are probed and the first hit is used: Ollama 11434, LM Studio 1234, llama.cpp 8080 and 9931, vLLM 8000, Jan 1337, KoboldCpp 5001, text-generation-webui 5000, GPT4All 4891. Found servers list under the URL. |
| Remote | Enter a URL like `http://192.168.1.10:11434` and press Enter, with or without `/v1`. Empty URL probes again. |
| Keys | Optional. “API key” or `LOCAL_AI_API_KEY` is sent as `Authorization: Bearer`. |
| Models | Without a choice, the first model is used. Embedding models are hidden. |
| llama.cpp and vLLM | Tools need `--jinja` on llama.cpp and `--enable-auto-tool-choice` on vLLM. Images on llama.cpp need `mmproj`. |
| Models without tools | Chat works. Task tidying, updates from comments, regular checks, repeats and scheduled tasks need tools and fail. |
| Files | Images only to models that read images. PDFs and images for other models are passed as paths. Text files are passed as text. |
| Context | On Ollama, the app sets `num_ctx` in steps of 8,192 tokens up to the model limit. Other servers use the value set when the model was loaded. |

### API Keys

Keys live in the OS keychain: Keychain on macOS, Credential Manager on Windows, Secret Service on Linux. Never in the database or exports. `ANTHROPIC_API_KEY`, `OPENAI_API_KEY`, `OPENCODE_API_KEY`, `CURSOR_API_KEY` and `LOCAL_AI_API_KEY` work too.

### ChatGPT

A subscription uses the limits of your Go, Plus, Pro or Business plan. The API uses an OpenAI API key and is billed separately. The sign-in returns to `http://127.0.0.1:1455/auth/callback`. Signing out also revokes the token at OpenAI.

## Bots in Panes

Pane keys follow `Ctrl + B`. `Ctrl + X` closes the current pane, `⌘ + X` on macOS.

| Topic | Behavior |
| --- | --- |
| Closing | A reply in progress runs to its end. |
| Same chat | A chat open in a pane cannot be opened in the chat on the right. |

## App Control

Everything the app does can be asked for in chat.

| Topic | Behavior |
| --- | --- |
| Confirmations | Deletes, imports, overwriting exports and turning on auto-run ask first. “Always allow in this chat” ends with that chat. |
| Keys | Enter API keys in the settings, not in chat. |
| Sent with messages | The current workspace, visible tasks, the open task and the selection |

## Reading Links

### GitHub

GitHub links to issues, pull requests, files, commits and repositories are fetched with `gh` and passed to the AI. Without `gh`, public content comes from the GitHub API.

### Other Git Hosts and Subversion

The app reuses the CLI sign-ins from your terminal and stores no passwords or tokens.

| Service | Content | Tool |
| --- | --- | --- |
| GitLab, hosted and self-managed | Issues, merge requests, repositories, files, commits | [`glab`](https://gitlab.com/gitlab-org/cli), else public API |
| Bitbucket on bitbucket.org | Issues, pull requests, repositories, files, commits | REST API with git credentials from `git credential fill`, else public only |
| Bitbucket Data Center | Pull requests, repositories, files, commits | Same as bitbucket.org |
| Gitea, Forgejo, Codeberg | Issues, pull requests, repositories, files, commits | [`tea`](https://gitea.com/gitea/tea) login for the host from `tea logins list`, else public API |
| Azure DevOps | Work items, pull requests with thread comments, repositories, files, commits | [`az`](https://learn.microsoft.com/cli/azure/) with the azure-devops extension after `az login` or `az devops login`. The extension is not installed for you. |
| Subversion | Files via `svn cat`, folders via `svn list`, `svn info`, last 10 `svn log` | `svn --non-interactive` with stored credentials only |

| Service | Link shapes |
| --- | --- |
| GitLab | gitlab.com, hosts starting with `gitlab.`, or paths with `/-/` |
| Gitea, Forgejo | codeberg.org, gitea.com, `/pulls/1`, `/src/branch/…` |
| Bitbucket Data Center | `/projects/KEY/repos/…` |
| Subversion | `svn://`, `svn+ssh://`, hosts starting with `svn.`, paths starting with `/svn/`. Peg revisions `…@123` and `?p=123` work. |

### Slack

Links to Slack messages `https://….slack.com/archives/…` are fetched with `api conversations.replies` of the [Slack CLI](https://docs.slack.dev/tools/slack-cli/), with up to 100 thread replies. The CLI reads the token from `SLACK_USER_TOKEN`. The app never stores it. The command is `slack-cli`, falling back to `slack` on macOS and in WSL. macOS and Linux read PATH and variables from the login shell. Windows falls back to the WSL copy.

### Browser Fallback

With “Read links with the browser” on, links that the CLIs could not read are read with the sign-ins of the [in-app browser](terminal.md).

| Topic | Behavior |
| --- | --- |
| Git hosts | Up to 20,000 characters of page text. `svn://` is not supported. |
| Slack | Uses the Slack sign-in of the browser. Sign-in data never leaves the page. |
| Not used | Check-ins and PR time reads |

### Slack via Browser

With “Read Slack with the browser” on, Slack links always use the [browser](#browser-fallback) instead of the CLI.

### GitHub Account

At launch, the app reads the account name from the `gh` config and gives it to the AI. Windows also reads `gh` in WSL.

## Automatic Work

### Check-ins on Links

On by default. “Regular checks” looks at issue and pull request links of open tasks every 24 hours, up to 50 per run, starting with recently edited tasks. The AI comments a summary on the task.

| Service | Read with |
| --- | --- |
| GitHub | `gh` |
| GitLab | `glab`, else public API |
| Gitea, Forgejo | `tea` login for the host, else public API |
| Bitbucket | API with git credentials |
| Azure DevOps | `az` for work items and pull requests |

| Topic | Behavior |
| --- | --- |
| Skipped | Bitbucket Data Center and Subversion have no issues or pull requests. |
| AI use | Only when there is a new comment, review, commit, close or merge |
| Limits | Never deletes tasks or runs commands. |

### AI Task Setup

On by default. When you create a task or add a link, “Tidy up new tasks” reads the link and rewrites the title and description.

Tasks synced from CalDAV and other services are left alone.

### Progress from Comments

On by default. “Update progress from comments” reads a comment 3 seconds after you write it and updates progress, status, due, start and priority.

## Skills

The AI gets the name and description of each active skill, and reads the full text for work that matches the description.

### Global and Workspace

Skills of a workspace also apply to its subworkspaces. Chats use the open workspace, automatic work uses the workspace of the task.

For synced tasks and workspaces, skills apply only when they name them.

### Where Tasks Go

A task requested without a workspace, while none is open, follows the global skill “タスクの入れ先”. If nothing there fits, the AI picks a workspace and adds the choice to the skill.

A time like “11時” without morning or evening means the evening when the morning time has passed today and the evening time has not.

## Attachments

File types are detected from the content, not the extension.

| Topic | Behavior |
| --- | --- |
| Images and PDF | PNG, JPEG, GIF, WebP and PDF go as is. BMP, TIFF and ICO become PNG or JPEG. Images over 2,576 px on the long side or 3.7 MB are shrunk. |
| Text and Office | UTF-8, UTF-16, Shift_JIS and EUC-JP text, docx, xlsx, pptx, odt, ods and odp are passed as text, up to 100,000 characters per file. Longer files pass their path. |
| Other files | The AI gets the name, type, size and path, and reads the file with shell commands. For a zip, it also gets the file list. |
| Cursor CLI | Images and PDFs are passed as paths. |
| Request limit | Images and PDFs up to 20 MB and 50 items per request, newest first. Older ones pass their path. |
| Storage | Copies go to `ai-files` next to the database and stay after the chat is deleted. Files over 20 MB are not copied. |

## Background Chats

Replies, commands and agents run on when you open another chat, switch bots or lock the app. Quitting the app ends all of them.

## Messages While Thinking

`Ctrl + Enter`, `⌘ + Enter` on macOS, stops the current work and sends your message at once.

### Stop Messages

A message that only asks to stop, like “stop”, ends the current work and running commands. The results so far stay in the chat.

### Routing

Other messages are routed by the AI.

| Kind | Handling |
| --- | --- |
| Interrupt | A correction stops the current work and is sent at once. |
| Follow-up | The bot reads it between tool calls. With attachments or links, it is sent after the reply. |
| New request | Runs in a parallel chat, and the result comes back to the original chat. |
| Model | “Routing model” in the settings, else the current model |

### Parallel Chats

Commands and agent requests run without asking. Deletes and imports ask in the original chat.

### Editing Messages

`↑` in an empty input edits a message you sent. The bot reads the new text and answers at the end of the chat.

### Voice Input

The input uses the dictation of the OS. On macOS, turn it on in “System Settings” › “Keyboard”. Linux is not supported.

## Shell

| Topic | Behavior |
| --- | --- |
| Commands by the AI | Ask before running. |
| `Ctrl + C` | Ends the running command with its child processes. Copies while text is selected. |
| Full-screen programs | Run `vim` and `claude` in a [terminal](terminal.md). |
| Output | Up to 4,000 lines on screen and 20,000 characters to the AI. Never written to disk. |

### Where Commands Run

Commands by the AI run in the shell of the visible tab.

| Topic | Behavior |
| --- | --- |
| “Shell for AI tabs” | The default is PowerShell 7 on Windows, else Windows PowerShell. On macOS and Linux it is bash. |
| Windows PATH | System and user PATH are read again for each command, so tools installed after launch are found. |

### Auto Run

Off by default. While on, commands and task deletions run without confirmation. Regular checks still run no commands.

## Agent CLIs

Bots can hand repository work to the CLIs below after a confirmation. The CLIs run in non-interactive mode. To continue such a chat yourself, use these commands.

| Agent | Resume command |
| --- | --- |
| Claude Code | `claude --resume <ID>` |
| Codex | `codex resume <ID>` |
| Cursor | `agent --resume <ID>` |
| opencode | `opencode -s <ID>` |
| Antigravity | `agy --conversation <ID>` |
| pi | `pi --session <file>` |

### Parallel Work

Work over many targets is split by target and handed to agent CLIs in parallel, after one confirmation for all.

| Topic | Behavior |
| --- | --- |
| Tasks | One task per piece of work. Missing tasks are created. |
| Start | All jobs start at once, whatever the count. |
| Results | Each result or failure is commented on its task. |
| Instructions | A new request carries the bot instructions and skills. |
