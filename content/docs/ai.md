# Bots

Bots run only with an API key or a local AI. Without a key, nothing is sent anywhere.

## AI Prompt at Launch

Without an API key for the chosen service, launch shows the “Your own bot” dialog. Click a row to pick a service, and “Open bots” opens the chat on the right. “Set API key” in the chat goes to settings. Picking local AI finds a local server and uses its first model. “Don't show again” hides it for good via `ai.promo.hidden`. While locked, it waits for unlock.

![](images/ai-chat-2x.webp)

## Bots

Make any number of bots. Each has a name, instructions, an icon and a color. Instructions are up to 8,000 characters the bot always follows, like tone and role. The bot name in the top bar opens the bot menu. Chats are per bot. Switching bots opens that bot's newest chat, or a new one.

| Topic | Behavior |
| --- | --- |
| Adding | “Add bot” adds “New bot” with the name ready to edit. |
| Editing | “Edit bot” or “Settings” › “AI” › “bot”. Icons come from the workspace icon set, or your own image via “Add image”, cropped round. The last bot cannot be deleted. If the AI changes an open bot, untouched fields update and nothing is overwritten with stale content. |
| Icon motion | The icon bobs only while thinking or running a command. |
| Tool lines | Tools the AI used fold into one line that opens to the full content, commands included. A timer appears after 1 second next to the line, “Thinking” and “Running command”. |
| By chat | Ask in chat to add, change or delete bots. Tools: `list_ai_bots`, `create_ai_bot`, `update_ai_bot`, `delete_ai_bot`, `set_bot_icon`. Changes undo with `Ctrl/⌘ + Z` and export to `data/ai_bots.json`. |

![](images/ai-bot-edit-2x.webp)

### Main Bot

One bot is the main bot. Work without a chosen bot runs as the main bot, with its name, instructions, memories and AI. That covers AI task setup, updates from comments, check-ins, AI instructions of repeats and schedules, chats without a bot and routines added without one. Its icon shows above the input while it works.

The main bot icon carries a filled star wherever bot names appear: side menu rows, the chat bot button, the chat list, the bot menu and pane bots. Choose it with “Main” in the “…” or right-click menu of a bot, or the star in “Settings” › “AI” › “bot”. In chat, `main` of `update_ai_bot`. Without a choice, the first bot is main, also after the main bot is deleted. The choice lives in `ai.bot.main`.

### Character in Every Chat

Name, instructions and memories go into every chat the bot runs: chats with you, parallel chats, check-ins, routines, requests from other bots and automatic work of the main bot. Requests to agent CLIs end with the bot instructions and your skills. See [parallel work](#parallel-work).

### Bot to Bot Requests

Ask the current bot to ask another one, and it sends the request with `ask_bot`, without a confirmation. Several requests in one reply run at once.

| Topic | Behavior |
| --- | --- |
| Run | The other bot runs it in its own parallel chat with its instructions and memories, and the reply returns to the asking bot. |
| View | The reply shows in the asking chat. While running, the “Parallel” line above the input shows the name, current step and time. Either opens the bot to bot window. |
| Follow up | Requests carry the sender's name. You can continue from the input there, and results reach the original chat. |
| History | The chat stays in the other bot's list, and the asking bot can continue it. |
| Confirmations | Commands, agent requests, deletes and imports ask in the original chat with the asked bot's name. Auto run and “Always allow in this chat” follow the original chat. Requests from routines and repeats run commands and agents without asking and never delete or import. |
| Chains | Asked bots can ask others. Stopping the first stops them all. |

### Splitting Work

Big work over many targets, like checking issues in three repositories, is split by the bot into chats of the same bot with `ask_bot` without `bot_id`, run at once. The bot decides whether to split and answers when all replies are in. Split chats can be viewed in their own window.

### Memories

Bots save your preferences and corrections with `remember_for_bot`, up to 4,000 characters per bot. Past that, saving fails with an error. Memories are added to the end of each message. Remove one with × in “Memories”, or ask the bot to forget it, which uses `forget_for_bot`. Instructions sit in the system prompt and memories at the message end, so saving never changes the system prompt.

### Daily Check-in

Pick a time in “Daily check-in” of a bot, hourly from 6:00 to 22:00, or any time via `check_in` of `update_ai_bot` in chat.

| Topic | Behavior |
| --- | --- |
| Content | The bot reads tasks due today and tomorrow, overdue and stalled ones, and writes up to 3 sentences in its own voice, shown in the bell and OS notices from the bot. |
| Read only | Only `list_` and `get_` tools. Suggestions come as offers. Clicking the notice opens the chat, and replying runs them there. |
| Once a day | Missed times run when the app opens that day. A time already past on the day it is set starts the next day. The last day lives in `ai.bot.check_in.<bot ID>`. |
| Record | Runs as a parallel chat kept in the list. Failures notify too. |

![](images/ai-check-in-2x.webp)

## Services and Models

Claude via the Anthropic API, ChatGPT via the OpenAI API, OpenCode, OpenCode Go, Cursor via its `agent` CLI, local AI and OpenAI compatible services. Pick model and effort in “Settings” › “AI” › “Model” or the chat “Settings”. Effort is remembered per model.

### AI per Bot

Service, model and effort are kept per bot. Picking under the input sets them for the current bot, and switching bots switches the AI, so one bot can use Claude and another DeepSeek.

| Topic | Behavior |
| --- | --- |
| Other bots | Open the bot in “Settings” › “AI” › “bot” and pick in “AI”. A bot never set keeps the AI from before. |
| Everywhere | Check-ins, routines, bot requests and pane bots use the bot's AI. |
| Routines | “AI” in a routine row picks its own AI. “Bot's AI” returns to the bot's. Stored in `ai.bot.ai` and `ai.routine.ai`. |

### OpenAI Compatible Services

Services with the OpenAI API shape at another URL. Gemini, OpenRouter, xAI, DeepSeek, Groq and Mistral are listed, and entering a key lists models with `GET <base URL>/models`.

Add others, or a local relay like LiteLLM, with “Add service” and a base URL like `https://ij8nrifm.example/v1` in “Name and endpoint”. Keys are optional for added services. Pick the API shape under “Name and endpoint”.

| Shape | Endpoint |
| --- | --- |
| OpenAI | `<base URL>/chat/completions` |
| Claude | Messages API `<base URL>/messages`, key in `x-api-key` |
| Gemini | `<base URL>/models/<model>:generateContent`, key in `x-goog-api-key`, base URL like `https://ij8nrifm.example/v1beta`, no effort |

Added services live in `ai.custom`. The trash removes the service with its key and model choice.

### Service and Model Picker

The service and model buttons under the input and “Service” in settings open a list with search on top. Services filter by name and URL, and search finds models across services. Picking a model sets the service too. Type a model ID and press Enter for models not listed. ↑↓ and Enter pick, Esc closes the list.

### Local AI

Uses an AI server on your machine or network, offline included.

| Topic | Behavior |
| --- | --- |
| Servers | Ollama with `/api/chat`, and servers with the OpenAI `/v1/chat/completions`: LM Studio, llama.cpp `llama-server`, vLLM, LocalAI, Jan, KoboldCpp, text-generation-webui, GPT4All. |
| Discovery | With an empty “Server” URL, default ports on 127.0.0.1 are probed and the first hit is used: Ollama 11434, LM Studio 1234, llama.cpp 8080 and 9931, vLLM 8000, Jan 1337, KoboldCpp 5001, text-generation-webui 5000, GPT4All 4891. Found servers list under the URL. |
| Remote | Enter a URL like `http://192.168.1.10:11434` and press Enter, with or without `/v1`. Empty URL probes again. |
| Kind | Detected by response: Ollama `/api/version`, LM Studio `/api/v1/models`, others `/v1/models`. |
| Keys | Optional. “API key” or `LOCAL_AI_API_KEY` is sent as `Authorization: Bearer`. |
| Models | From `/api/tags`, `/api/v1/models` or `/v1/models`, read on each open. The first model when none is chosen. Embedding models are hidden. |
| Abilities | Ollama `/api/show` and LM Studio report tools and images, shown as a wrench and a picture by the name, with details on hover. |
| Fallback | Servers that do not report get tools and images first, and drop them on refusal, remembered per model until restart. Refusals recognized: Ollama “does not support tools”, llama.cpp `--jinja` and `mmproj`, vLLM `--enable-auto-tool-choice`. |
| No tools | Chat without tools. The chat says once that the model cannot use tools, and the AI explains steps instead. AI task setup, updates from comments, check-ins, repeats and schedules need tools, so they fail without sending. |
| Files | Images only to models that read images. PDFs and images for other models are passed as paths. Text files are passed as text. |
| Effort | Only levels the server reports, Ollama `thinking` of `/api/show`, LM Studio `reasoning`. Sent as `think` to Ollama and `reasoning_effort` to others. |
| Context | Ollama's default context is shorter than the tools and cuts silently, so `num_ctx` is set in steps of 8,192 tokens, within the model limit. Other servers keep their load settings. |
| Cache | Local servers reuse prefixes themselves, so no cache hints are sent. Replies appear when complete. |

### Prompt Cache

Claude and OpenCode Messages API requests all carry `cache_control` breaks: chats, parallel chats, AI task setup, updates from comments, check-ins, repeats and schedules. Breaks sit after the tools, after the system prompt and after the last message.

| Topic | Behavior |
| --- | --- |
| Lifetime | Claude keeps all three for 1 hour. Tools and system prompt are shared across chats, and chat parts still hit after a few minutes away. OpenCode keeps the default 5 minutes. |
| Stable prefix | Date and screen state go at the message end, not into the system prompt. |
| Saved chats | Claude replies are saved as returned, thinking blocks included, so reopened and continued chats send the same prefix. |
| Checking | Prompt cache usage in Claude Console, or `mise run cache-check` with `ANTHROPIC_API_KEY`, which calls the real API twice and confirms the second read hits. |
| Others | ChatGPT and OpenCode Chat Completions cache prefixes on the service side. |

### API Keys

Keys live in the OS keychain: Keychain on macOS, Credential Manager on Windows, Secret Service on Linux. Never in the database or exports. `ANTHROPIC_API_KEY`, `OPENAI_API_KEY`, `OPENCODE_API_KEY`, `CURSOR_API_KEY` and `LOCAL_AI_API_KEY` work too.

### ChatGPT Account

ChatGPT also works by signing in with a ChatGPT account on a Go, Plus, Pro or Business plan, in place of a key. Set the service to ChatGPT in “Settings” › “AI” › “Model” and press “Continue with ChatGPT” under “ChatGPT account” to open the OpenAI sign-in in the browser. It uses the open source app flow of [Sign in with ChatGPT](https://developers.openai.com/siwc/token-sharing-open-source), PKCE with the callback `http://127.0.0.1:1455/auth/callback`, without client secrets or partner keys.

| Topic | Behavior |
| --- | --- |
| Registration | The first sign-in registers the app. The issued client_id and device ID are reused. |
| Storage | Credential Manager holds at most 2560 bytes per entry, so the keychain holds only client_id, device ID, email and refresh token. The 1 hour access token lives in memory and is refreshed before expiry, saving the new refresh token. A dead refresh token asks you to sign in again. |
| Keys | Signed in, API keys are unused and hidden. Signing out revokes the refresh token at ChatGPT, removes local tokens and returns to keys. |
| Calls | Responses API at `https://api.openai.com/v1/responses` with `store: false` and `stream: true`, tools grouped under the `malakt` namespace. Models come from `https://api.openai.com/v1/models`. At the plan limit, the [usage page](https://chatgpt.com/settings/usage) is offered. |

## Bots in Panes

“Open in pane” in the “…” or right-click menu of a bot opens its chat right of the current pane. The bot button in a split pane bar places a bot there. “New window” in the bar moves the pane with its chat into a window without stopping a reply.

### Pane Menu and Content

Right-click a pane bar for split right, split down, duplicate, change content, zoom, move to a window, close, always on top and the key list, each with its key after `Ctrl + B`. `Ctrl + X` closes the current pane, `⌘ + X` on macOS.

“Change content…” and new split panes show a name field with home, all tasks, unassigned, workspaces, bots and terminal. Type, pick with Tab or arrows and press Enter. Esc cancels.

The terminal is separate from bots. In a pane it brings the shell tabs: bot commands, terminals and browser. There is one terminal, so it moves to the chosen pane from wherever it was.

### Tabs

| Topic | Behavior |
| --- | --- |
| Stacking | Panes stack as tabs with icon, name and ×, like a browser. |
| Adding | ＋ right of the tabs, “Add tab” in the menu, `Ctrl + B` then `t`, or `c` with tmux keys. Switch by click or `Ctrl + B` then `n` and `p`. × closes. |
| Dragging | Drop on a tab of the same pane to reorder, on another pane to move there, also across task and bot windows. The target window shows the tab name and pane frame. Dropping outside every window opens a new window. |
| Narrow panes | Tab names come first. Bar buttons show as space allows, the rest in the right-click menu. Then other tabs shrink to icons with names on hover. ∨ by the current tab picks content. |
| Restore | Each tab keeps its content, and tabs and terminal panes come back after a restart. |

### Panes in Bot Windows

`Ctrl + B` keys split a bot window too, and new panes start with the current pane's bot. Closing the window's chat pane hands a remaining pane's chat to the window chat. Window layouts are remembered after closing and come back with the same chats and terminals after reopening or restarting. Panes without a started chat begin a new one.

### Pane Chats

| Topic | Behavior |
| --- | --- |
| Many at once | Any number of bots side by side, each pane with its own chat. Chats stay in the bot's list and reopen from the history button. |
| Closing | A reply in progress runs to the end. |
| AI | Pane chats use the bot's AI. Picking under a pane input sets the bot's AI. Add services in the right chat or settings. |
| Exclusive | A chat open in a pane cannot open in the right chat. |
| Navigation | Picking a place in the side menu turns the pane back into the task screen. A restart restores pane chats. |

## App Control

Anything the app does can be asked in chat.

| Area | Scope |
| --- | --- |
| Data | Tasks, comments, attachments, done tickets, workspace names, icons and settings, people |
| Screen | Place, open task, list filters and sort, table columns, side menu, detail, chat, shell, panes, dialogs, new windows, terminal |
| Customize | Themes, layout, light and dark, backdrop, opacity, blur, cards, floating panels, density, due format, hover, fonts, colors |
| Other | AI settings, lock with idle time and locked notices, reminders, auto update, export and import, undo and redo |

| Topic | Behavior |
| --- | --- |
| Undo | Each tool call undoes with `Ctrl/⌘ + Z`. |
| Confirmations | Delete, import, overwriting export and turning on auto run ask first: “Allow”, “Always allow in this chat”, “Deny”. Always allow skips the same kind of action for the rest of that chat. A new chat asks again. |
| Keys | Enter API keys in settings, not in chat. |
| Screen state | The AI gets the current workspace, listed tasks, open task and selection. |

## Reading Links

### GitHub

GitHub links to issues, pull requests, files, commits and repositories are fetched with `gh` and passed to the AI. Without `gh`, public content comes from the GitHub API.

### Other Git Hosts and Subversion

Links are fetched the same way. The AI fetches on its own with `repo_fetch`. CLI sign-ins from your terminal are reused. The app stores no passwords or tokens.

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

Off by default. Turned on in “Settings” › “AI”, links that `gh`, other host CLIs or the Slack CLI could not read are read with the sign-ins of the [in-app browser](terminal.md).

| Topic | Behavior |
| --- | --- |
| Pages | Opened without a tab and closed after reading. |
| Git hosts | GitHub and other hosts except `svn://` give up to 20,000 characters of page text. |
| Slack | Calls `conversations.replies` from inside the page with the browser's Slack sign-in, in the same shape as the CLI. Sign-in data never leaves the page. |
| Failure | Both reasons go to the AI. |
| Not used | Check-ins and PR time reads |

### Slack via Browser

Off by default. Turned on in “Settings” › “AI”, Slack links skip the CLI and use the browser sign-in from the start, read as in the [browser fallback](#browser-fallback). Ask in chat to stop using the Slack CLI and the AI turns on `slack_browser` of `set_ai_settings`.

### GitHub Account

The `gh` account is read at launch and given to the AI, with no input. Only the `gh` config is read. `gh api user` is called only when the config has no name and a key exists. Windows also reads `gh` in WSL. The chat “Settings” shows the account with a reload button.

## Automatic Work

### Check-ins on Links

On by default, idle without a key. Issue and pull request links in open tasks are checked every 24 hours, up to 50 per round from recently edited tasks.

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
| Interval | 1 to 24 hours in settings, counted from the last check across restarts. |
| AI call | Only on new comments, reviews, code comments, commits, closes or merges. The AI writes a summary comment on the task. No progress, no call. |
| You | On GitHub, your actions are recognized by the `gh` account and passed as “自分”. |
| Lock | Runs while locked. The AI instruction is editable. |
| Limits | Never deletes tasks or runs commands. Only the newest time and state per link are kept. |

### Repeat and Schedule Instructions

An “AI instructions” on a [repeating task](repeat.md) runs on each new copy and comments the result there. Without a key nothing is sent, and the failure stays with a retry. Runs while locked. Commands and agent requests run without asking. Delete and import never run. Instructions of [scheduled tasks](schedule.md) run the same way on the new task.

### AI Task Setup

On by default, idle without a key. Making a task or adding a new GitHub, other host, Subversion or Slack link makes the AI read the links and tidy title and description.

Tasks synced from CalDAV and other services are skipped, so skills like making yourself every assignee never touch server tasks. A spinner shows on the task row and the AI button while it works. It never deletes tasks or runs commands. Turn it off in settings.

### Progress from Comments

On by default, idle without a key. Writing or editing a comment makes the AI read it after 3 seconds and update progress, status, due, start and priority, never title or description. The button by “Progress” in the detail reverts AI changes. Progress shows as a bar and number in the list. Turn it off in settings.

### Visibility

Task setup and comment updates stay out of the chat and show above the input while running. They start at once, even during a reply or other runs. Failures stay red until dismissed, with a retry. Results stay in “AI log” of the task and “AI run history” in the menu.

## Skills

Named instructions and steps the AI follows. Make any number.

| Topic | Behavior |
| --- | --- |
| Editing | “＋” in “Settings” › “AI” › “Skills” adds “New skill” with the name ready to edit. Click a row to write “When to use” and the text. Clicking elsewhere saves. Esc discards a draft. |
| Scope | A switch turns a skill on or off. The AI reads and follows the text when the work fits the description. |
| Undo, export | Skill changes undo with `Ctrl/⌘ + Z` and are exported. |
| By chat | Ask the AI to do something from now on and it makes a skill. Tools: `list_ai_skills`, `create_ai_skill`, `update_ai_skill`, `delete_ai_skill`. |
| Migration | Older “いつも AI に伝えること” and workspace “AI に伝えること” become the first skills. |

### Global and Workspace

The button on top picks “All workspaces” or one workspace. Workspace skills apply to the workspace and its subworkspaces. Chats use the open workspace's skills, automatic work the task's workspace. Open them also from “Skills” in the workspace menu or settings.

The AI gets `created_by`, whether you or a sync made the task, and `synced_with` for tasks and workspaces. Skills apply to synced tasks and workspaces only when you name them. Global skills sit in the system prompt, workspace skills at the message end.

### Where Tasks Go

Unless a workspace or “No workspace” is open, a task asked for without a workspace follows the global skill “タスクの入れ先”. Without a matching skill, the AI picks from workspace names and up to 8 `recent_tasks` of `list_workspaces`, then adds the choice to that skill. Only without a fit does the task stay outside workspaces.

A time without AM or PM, like 11時, means PM when today's AM time has passed and the PM time has not, so 11時 becomes 23:00. “朝” and “午前” stay AM.

## Artifacts

Ask for tables, charts, diagrams, dashboards or long documents and the AI makes an [artifact](artifacts.md) page.

## Attachments

Add files with “＋” left of the input, by dropping onto the chat or by pasting copied images and files from Explorer or Finder. Types are detected by content, not extension.

| Topic | Behavior |
| --- | --- |
| Viewer | Images show inline. Click for a large view: wheel, `+` and `-` or buttons zoom, drag pans, double click or `0` toggles actual size and fit. Esc, outside click or × closes. Task attachment images open the same way. |
| Images and PDF | PNG, JPEG, GIF, WebP and PDF go as is. BMP, TIFF and ICO become PNG or JPEG. Images over 2,576 px on the long side or 3.7 MB are shrunk. |
| Text and Office | UTF-8, UTF-16, Shift_JIS and EUC-JP text, docx, xlsx, pptx, odt, ods and odp are passed as text, up to 100,000 characters per file. Longer files pass their path. |
| Other files | Audio, video, HEIC, old Office, archives and the rest pass name, type, size and path, so the AI can read them with shell commands. Zip files also pass their file list. The path always goes to the AI. |
| Per service | Claude gets image, PDF and document blocks, ChatGPT and OpenCode image and file inputs. The Cursor CLI takes no images or PDFs, so it gets paths. |
| Request limit | Images and PDFs up to 20 MB and 50 items per request, newest first. Older ones pass their path. |
| Opening | Sent files show in the chat and open in another app on click. |
| Storage | One copy per content in `ai-files` next to the database, images shrunk. Files over 20 MB are not copied, and their original path goes to the AI. Copies stay after a chat is deleted. Files removed outside the app show their name and the reason. |

## Chat List

Chats stay until you delete them and reopen from the clock button above the chat.

| Topic | Behavior |
| --- | --- |
| Narrow chat | The clock button slides the list in from the left. Picking a chat, clicking outside, Esc or the button closes it. |
| Wide chat | At 720 or wider, the list sits left of the chat and hides when narrow. The clock button hides and shows it, remembered across launches. |
| Top | Search, “＋” for a new bot, and bots with icon and name to switch. The main bot has a filled star. |
| Rows | Bot icon, title and the first line of the last message. Search filters by title and last message. |
| Task chats | The AI button in the task detail opens a chat about the task. |

## Background Chats

Replies, commands and agents keep running to the end when you start a new chat, open another chat, switch bots or lock the app.

| Topic | Behavior |
| --- | --- |
| Display | Running chats spin in the list and show live progress when opened. |
| Confirmations | Wait until you open the chat and answer. Results are saved to the chat. |
| Stopping | Only the stop button or “ストップ”, the AI deciding to stop, deleting the chat or quitting the app. Quitting kills every running command and agent. |

## Messages While Thinking

You can send while waiting for a reply.

### Stop Messages

Messages that only ask to stop, like “ストップ”, “止めて” or “待って”, stop the current work with running commands and show “Canceled” with the time. The stopped request, links read and tool results so far stay in the chat and reach the bot with the next message, along with the stop.

### Routing

Other messages are routed by the AI.

| Kind | Handling |
| --- | --- |
| Interrupt | A message that halts the current work, like a correction, stops it and is sent at once. |
| Continuation | Inserted between tool calls and read in the next reply. Messages with attachments or links, and messages sent during a reply without tools, are sent after the reply. |
| New request | Runs in a parallel chat. The “Parallel” line above the input shows the step and time. |
| Model | “Routing model” in settings, else the current model. |

### Parallel Chats

| Topic | Behavior |
| --- | --- |
| Result | The last reply or failure reason and the time appear in the original chat and reach the bot with the next message. A link that failed midway does not fail a finished reply. Results arriving while another chat is open are appended. |
| Window | The “Parallel” line or result line opens a window: parallel chats with progress and time on the left, the chosen exchange with tool lines and agent chips on the right. Continue from its input. Instructions sent while running are inserted between tool calls. Follow-up results also reach the original chat. |
| List | Parallel chats stay in the chat list. |
| Rights | Commands and agent requests run without asking. Delete and import ask in the original chat. |

### Fixing the Route

The button on the “Follow-up” line moves a message to a parallel chat, and the button on a running “Parallel” line moves it back into the current chat, stopping the parallel chat. Messages that fix the last route, like asking for a separate thread or a continuation, are not sent to the AI and move that message instead.

## Screen

| Item | Look |
| --- | --- |
| Top bar | Bot face and name in the middle, chat list on the left, new chat and menu on the right. |
| Messages | Yours in colored bubbles on the right, bot replies in rounded cards. |
| Thinking | Bot icon and “Thinking” at message size. |
| Streaming | Claude shape services and ChatGPT accounts stream into the reply card with “Writing”. Stopped or failed replies keep the text so far, and the bot reads it next time. |
| Timestamps | Before the first message, after 30 minutes of silence and at date changes, like “Today 9:05” or “Yesterday 23:18”. |
| Input | One round field with “＋” for files on the left and mic and send on the right. Placeholder: ask the bot by name. Service, model and effort below. |
| Chips | Tasks and workspaces sent along show as chips above the message and open on click, except in a detached chat window. |

### Editing Messages

The pencil on your message, “Edit” in the right-click menu or ↑ in an empty input edits a sent message in place. Enter or a click elsewhere saves, Shift+Enter adds a line, Esc discards.

Edited messages get a mark, and the bot reads them again and answers at the end of the chat. Edits during thinking reach the bot between tool calls, or after the reply when they contain links. Edits followed by a stop reach the bot with the next message.

### Reactions

The face button on a message adds one of 217 emoji reactions, listed under the message. Click one to remove it.

| Topic | Behavior |
| --- | --- |
| On bot replies | Sent to the bot after 2 seconds, waiting while you keep toggling. Reactions during a reply go with the next message. |
| Bot answers | Only to reactions that read as missing or wrong, like 👎 🤔 ❓. Joy, thanks and OK get no text. |
| Bot reactions | The bot answers thanks and greetings with `react_to_message` alone. |
| Storage | Saved with the chat. |

### Choices

When the bot asks which option to take, `ask_choice` shows 2 to 4 buttons under the reply.

| Topic | Behavior |
| --- | --- |
| Clicking | Sends the option as your message and checks the button. Disabled after your next message and during replies. |
| Waiting | The reply ends with the choices and waits. |
| Order | Choices come after tool results and reply text. A reply that tries choices alongside other tools or without text is refused, and the bot writes the text first. |
| Storage | Saved with the chat. |

### Voice Input

The mic button starts OS dictation into the input. macOS uses Dictation, turned on in System Settings › Keyboard. Windows uses the same toolbar as Win + H. Linux shows no button.

## Shell

The terminal next to the chat.

| Topic | Behavior |
| --- | --- |
| AI commands | Ask before running. You can type commands too, with `cd` and ↑↓ history. |
| Output | Colors as printed, long lines wrapped. |
| Keys | Drag to select, copy with `Ctrl + C` or `Ctrl + Shift + C`, `⌘ + C` on macOS. Without a selection, `Ctrl + C` kills the running command with its children. `Ctrl + L` clears. |
| Full screen programs | Run `vim` or `claude` in a [terminal](terminal.md) from “＋”. |
| Detach | Chat and shell detach into windows and dock back. |
| Memory | Output stays in memory, never on disk. Up to 4,000 lines shown and 20,000 characters to the AI. |

### Where Commands Run

AI commands run in the shell of the tab in view: a [terminal](terminal.md) tab like WSL Ubuntu, or the shell named on the “AI” tab.

| Topic | Behavior |
| --- | --- |
| AI tab shell | “Settings” › “AI” › “Behavior” › “Shell for AI tabs”. Default on Windows: PowerShell 7, else Windows PowerShell. bash on macOS and Linux. |
| Visibility | The shell is told to the AI with each message and shown in confirmations. Output goes to the “AI” tab. |
| Windows PATH | System and user PATH are read again for each command, so tools installed after launch are found. |

### Auto Run

Off by default. On in settings, commands and task deletes run without asking, with “Auto-run” above the chat. Check-ins are not affected.

## Agent CLIs

Ask Claude Code `claude`, Antigravity `agy`, pi, Codex `codex`, Cursor `agent` and opencode for repository work like reviews and fixes, after a confirmation.

| Topic | Behavior |
| --- | --- |
| Mode | Non-interactive modes like `claude -p` and `codex exec`. The chat ID is kept. |
| View | The agent reply is quoted in the chat. Its header opens only the bot and agent exchange. “Close chat” returns. |
| Continue | The last reply carries a chip like “Continue with Claude Code” that opens a [terminal](terminal.md) in the same shell and folder with the interactive session. Right-click copies the command. |
| Task work | Results go to the task comments with the same chip, kept through export and import. |

| Agent | Resume command |
| --- | --- |
| Claude Code | `claude --resume <ID>` |
| Codex | `codex resume <ID>` |
| Cursor | `agent --resume <ID>` |
| opencode | `opencode -s <ID>` |
| Antigravity | `agy --conversation <ID>` |
| pi | `pi --session <file>` |

### Parallel Work

Work over many targets, like reviewing every open pull request, is split per target and sent to agent CLIs in parallel, after one confirmation for all.

| Topic | Behavior |
| --- | --- |
| Tasks | One task per job, reusing existing tasks or making one named after the job, as subtasks when splitting a task. |
| Start | All jobs start at once, whatever the count. |
| Progress | Each job shows waiting, running, done or failed with its time. Names open the task. |
| Chips | “Continue with Claude Code” is added to the task comment and chat as soon as the agent starts, so stopped jobs can resume. IDs chosen by the CLI appear once printed. |
| Results | Finished jobs comment their results on the task. Failures show the reason in chat and comments. |
| Answers | The AI answers each result as it arrives while the rest keep running, replies to new messages meanwhile, and sums up at the end. |
| Stopping | Kills all running agents. |
| Character | Agents never read the bot's system prompt, so new requests end with the bot instructions and the global and workspace skills of the chat. Follow-ups skip them, since they are already in the session. The request shown in chat leaves them out. |
