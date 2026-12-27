# bot

使用 bot 需要先设置 AI。

![](images/ai-chat-2x.webp)

## bot 的管理

会话、AI 设置和记住的内容按 bot 分开。

![](images/ai-bot-edit-2x.webp)

### 主 bot

未指定 bot 的处理由主 bot 执行。

未选择主 bot 或主 bot 被删除时，第一个 bot 成为主 bot。

### bot 之间的委托

告诉 bot 交给另一个 bot 时，委托会直接发送，无需确认。

| 项目 | 行为 |
| --- | --- |
| 确认 | 自动执行和“在此聊天中始终允许”沿用原会话的设置。来自例行任务和重复任务的委托，执行命令和代理无需确认。 |
| 停止 | 停止最初的会话，由它派生的委托也全部停止。 |

### 已记住的内容

bot 会把偏好和纠正保存到“已记住的内容”，并随之后的消息一起发送。让 bot 忘掉时即删除。

### 每日问候

可选 6:00 到 22:00 之间的整点。其他时间可以在会话中指定。

| 项目 | 行为 |
| --- | --- |
| 内容 | 今天和明天到期的任务、过期任务、停滞的任务 |
| 只读 | 回复后 bot 才能进行修改。 |
| 错过的时间 | 当天打开应用时执行。如果设置当天的时间已过，则从次日开始。 |

![](images/ai-check-in-2x.webp)

## 服务与模型

服务、模型和思考深度按 bot 保存，也用于每日问候、例行任务、bot 之间的委托和面板中的 bot。列表中没有的模型，输入 ID 后按 Enter。

### 添加的服务

API 服务和 ACP 代理作为[服务](services.md)添加。

### 本地 AI

使用本机或局域网内的 AI 服务器，离线也能运行。

| 项目 | 行为 |
| --- | --- |
| 服务器 | 使用 `/api/chat` 的 Ollama，以及兼容 OpenAI `/v1/chat/completions` 的服务器。包括 LM Studio、llama.cpp 的 `llama-server`、vLLM、LocalAI、Jan、KoboldCpp、text-generation-webui、GPT4All。 |
| 检测 | “服务器”的 URL 为空时，扫描 127.0.0.1 的标准端口，使用最先找到的服务器。Ollama 11434、LM Studio 1234、llama.cpp 8080 和 9931、vLLM 8000、Jan 1337、KoboldCpp 5001、text-generation-webui 5000、GPT4All 4891。找到的服务器列在 URL 下方。 |
| 另一台电脑 | 输入 `http://192.168.1.10:11434` 这样的 URL 后按 Enter。清空 URL 会重新检测。 |
| 密钥 | 可省略。“API 密钥”或 `LOCAL_AI_API_KEY` 以 `Authorization: Bearer` 发送。 |
| 模型 | 未选择时使用第一个模型。 |
| llama.cpp 和 vLLM | 使用工具时，llama.cpp 需要 `--jinja`，vLLM 需要 `--enable-auto-tool-choice`。在 llama.cpp 中使用图片需要 `mmproj`。 |
| 不支持工具的模型 | 可以对话。AI 整理任务、根据评论更新、链接定期检查、重复任务和定时任务需要工具，因此会失败。 |
| 文件 | 图片只发送给支持的模型。PDF 以及发给不支持图片的模型的图片，传递路径。文本文件传递内容。 |
| 上下文 | Ollama 在模型上限内以 8,192 令牌为单位设置 `num_ctx`。其他服务器使用加载时的设置。 |

### API 密钥

密钥保存在系统钥匙串中。macOS 是钥匙串，Windows 是凭据管理器，Linux 是 Secret Service。也可以使用 `ANTHROPIC_API_KEY`、`OPENAI_API_KEY`、`OPENCODE_API_KEY`、`CURSOR_API_KEY`、`LOCAL_AI_API_KEY`。

### ChatGPT

订阅方式使用 Go、Plus、Pro、Business 套餐的用量。API 方式使用 OpenAI 的 API 密钥并按 API 收费。登录回调地址为 `http://127.0.0.1:1455/auth/callback`。退出登录时 OpenAI 侧的令牌也会失效。

## 面板中的 bot

面板快捷键是先按 `Ctrl + B` 再按其他键。用 `Ctrl + X`，macOS 为 `⌘ + X`，关闭当前面板。

| 项目 | 行为 |
| --- | --- |
| 关闭 | 进行中的回复会执行到最后。 |

## 应用操作

应用能做的事都可以在会话中委托。

| 项目 | 行为 |
| --- | --- |
| 确认 | 删除、导入、覆盖导出和开启自动执行之前需要确认。“在此聊天中始终允许”只在该会话内有效。 |
| 密钥 | API 密钥请在设置中输入。写在会话里会发送给服务。 |
| 一起发送的内容 | 当前工作区、显示中的任务、打开的任务、选中项 |

## 链接读取

### GitHub

issue、拉取请求、文件、提交和仓库的 GitHub 链接，用 `gh` 获取后交给 AI。没有 `gh` 时通过 GitHub API 获取公开内容。

### 其他 Git 托管和 Subversion

使用终端中 CLI 的登录状态。

| 服务 | 内容 | 获取方式 |
| --- | --- | --- |
| GitLab。云版和自托管版 | issue、合并请求、仓库、文件、提交 | [`glab`](https://gitlab.com/gitlab-org/cli)。没有时用公开 API |
| bitbucket.org 上的 Bitbucket | issue、拉取请求、仓库、文件、提交 | 使用 `git credential fill` 中 git 凭据的 REST API。没有凭据时只能读公开内容 |
| Bitbucket Data Center | 拉取请求、仓库、文件、提交 | 与 bitbucket.org 相同 |
| Gitea、Forgejo、Codeberg | issue、拉取请求、仓库、文件、提交 | `tea logins list` 中对应主机的 [`tea`](https://gitea.com/gitea/tea) 登录。没有时用公开 API |
| Azure DevOps | 工作项、含线程评论的拉取请求、仓库、文件、提交 | 已执行 `az login` 或 `az devops login` 且装有 azure-devops 扩展的 [`az`](https://learn.microsoft.com/cli/azure/)。扩展请自行安装。 |
| Subversion | `svn cat` 的文件、`svn list` 的文件夹、`svn info`、最近 10 条 `svn log` | 只使用已保存凭据的 `svn --non-interactive` |

| 服务 | 链接形式 |
| --- | --- |
| GitLab | gitlab.com、以 `gitlab.` 开头的主机、含 `/-/` 的路径 |
| Gitea、Forgejo | codeberg.org、gitea.com、`/pulls/1`、`/src/branch/…` |
| Bitbucket Data Center | `/projects/KEY/repos/…` |
| Subversion | `svn://`、`svn+ssh://`、以 `svn.` 开头的主机、以 `/svn/` 开头的路径。也支持 `…@123` 和 `?p=123` 的固定修订号。 |

### Slack

Slack 消息链接 `https://….slack.com/archives/…` 用 [Slack CLI](https://docs.slack.dev/tools/slack-cli/) 的 `api conversations.replies` 获取，包含最多 100 条线程回复。CLI 从 `SLACK_USER_TOKEN` 读取令牌。命令是 `slack-cli`，macOS 和 WSL 上没有时使用 `slack`。macOS 和 Linux 从登录 Shell 读取 PATH 和环境变量。Windows 上没有时使用 WSL 中的 CLI。

### 用浏览器重新读取

开启“用浏览器读取链接”后，CLI 读不到的链接会用[应用内浏览器](terminal.md)的登录状态读取。

| 项目 | 行为 |
| --- | --- |
| Git 托管 | 传递页面文字，最多 20,000 字符。 |
| Slack | 使用浏览器中 Slack 的登录。 |
| 不适用 | 链接定期检查和 PR 时间读取 |

### 用浏览器读取 Slack

开启“用浏览器读取 Slack”后，不使用 CLI，而用[浏览器](#用浏览器重新读取)读取。

### GitHub 账号

启动时从 `gh` 的配置读取账号名并交给 AI。Windows 上也读取 WSL 中的 `gh`。

## 自动处理

### 链接定期检查

默认开启。“定期检查”每 24 小时检查未完成任务中的 issue 和拉取请求链接，把进展摘要评论到任务上。从最近编辑的任务开始，每次最多 50 条。

| 服务 | 获取方式 |
| --- | --- |
| GitHub | `gh` |
| GitLab | `glab`。没有时用公开 API |
| Gitea、Forgejo | 对应主机的 `tea` 登录。没有时用公开 API |
| Bitbucket | 使用 git 凭据的 API |
| Azure DevOps | 工作项和拉取请求用 `az` |

| 项目 | 行为 |
| --- | --- |
| 不适用 | 既无 issue 也无拉取请求的 Bitbucket Data Center 和 Subversion |
| AI 调用 | 仅在有新评论、审阅、提交、关闭或合并时。 |

### AI 整理任务

默认开启。创建任务或添加链接时，“整理新任务”读取链接并改写标题和说明。

从 CalDAV 或其他服务同步的任务不在范围内。

### 根据评论更新进展

默认开启。写下评论 3 秒后，“根据评论更新进展”读取评论，更新进展、状态、截止日期、开始日期和优先级。

## 技能

给 AI 的指示写在[技能](skills.md)里。

## 附件

类型按内容判断。

| 项目 | 行为 |
| --- | --- |
| 图片和 PDF | PNG、JPEG、GIF、WebP、PDF 原样发送。BMP、TIFF、ICO 转为 PNG 或 JPEG。长边超过 2,576 px 或大小超过 3.7 MB 的图片会缩小。 |
| 文本和 Office | UTF-8、UTF-16、Shift_JIS、EUC-JP 的文本，以及 docx、xlsx、pptx、odt、ods、odp，每个文件最多 100,000 字符以文本传递。更长的文件传递路径。 |
| 其他文件 | 传递名称、类型、大小和路径，AI 用 Shell 命令读取。zip 还会传递文件列表。 |
| Cursor CLI | 图片和 PDF 传递路径。 |
| 请求上限 | 图片和 PDF 从最新的开始，每次最多 20 MB、50 个。更早的传递路径。 |
| 保存 | 复制到数据库所在位置的 `ai-files`，删除会话后仍保留。单个文件上限 20 MB。 |

## 后台会话

打开其他会话、切换 bot 或锁定应用时，回复、命令和代理会继续运行到结束。退出应用时全部结束。

## 思考中的消息

按 `Ctrl + Enter`，macOS 为 `⌘ + Enter`，停止当前处理并立即发送。

### 停止消息

发送“停止”这类只要求停止的消息时，停止当前处理，包括正在运行的命令。之前的结果保留在会话中。

### 分派

其他消息由 AI 分派。

| 类型 | 处理方式 |
| --- | --- |
| 插入 | 纠正内容会停止当前处理并立即发送。 |
| 后续 | bot 在工具调用之间读取。带附件或链接时在回复之后发送。 |
| 新委托 | 在并行会话中执行，结果返回原会话。 |
| 模型 | 设置中的“分派用模型”。没有时使用当前模型。 |

### 并行会话

命令和对代理的委托无需确认即执行。删除和导入在原会话中确认。

### 编辑消息

在空输入框中按 `↑` 可编辑已发送的消息。bot 读取编辑后的内容，在会话末尾回答。

### 语音输入

在 macOS 和 Windows 上使用系统语音输入。macOS 请在“系统设置”›“键盘”中启用。

## Shell

| 项目 | 行为 |
| --- | --- |
| AI 的命令 | 执行前需要确认。 |
| `Ctrl + C` | 结束正在运行的命令及其子进程。选中文字时为复制。 |
| 全屏程序 | `vim` 和 `claude` 请在[终端](terminal.md)中运行。 |
| 输出 | 画面最多 4,000 行，AI 最多 20,000 字符。 |

### 命令的执行位置

AI 的命令在当前显示标签页的 Shell 中执行。

| 项目 | 行为 |
| --- | --- |
| “AI 标签页的 Shell” | Windows 默认是 PowerShell 7，没有时用 Windows PowerShell。macOS 和 Linux 是 bash。 |
| Windows 的 PATH | 每次执行命令时重新读取系统和用户的 PATH。 |

### 自动执行

默认关闭。开启期间，执行命令和删除任务无需确认。

## 代理 CLI

仓库中的工作可以交给以下 CLI。委托前需要确认，CLI 以非交互模式运行。想自己继续时使用以下命令。

| 代理 | 恢复命令 |
| --- | --- |
| Claude Code | `claude --resume <ID>` |
| Codex | `codex resume <ID>` |
| Cursor | `agent --resume <ID>` |
| opencode | `opencode -s <ID>` |
| Antigravity | `agy --conversation <ID>` |
| pi | `pi --session <文件>` |

### 并行作业

对象较多的工作按对象拆分，并行交给代理 CLI。整体只确认一次。

| 项目 | 行为 |
| --- | --- |
| 任务 | 每项作业对应一个任务。没有时创建。 |
| 开始 | 不论数量，全部同时开始。 |
| 结果 | 把结果或失败原因评论到任务上。 |
| 指示 | 新委托会附带 bot 的指令和技能。 |
