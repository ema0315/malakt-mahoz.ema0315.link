# bot

使用 bot 需要先設定 AI。

![](images/ai-chat-2x.webp)

## bot 的管理

對話、AI 設定和記住的內容按 bot 分開。

![](images/ai-bot-edit-2x.webp)

### 主 bot

未指定 bot 的處理由主 bot 執行。

未選擇主 bot 或主 bot 被刪除時，第一個 bot 成為主 bot。

### bot 之間的委託

告訴 bot 交給另一個 bot 時，委託會直接傳送，無需確認。

| 項目 | 行為 |
| --- | --- |
| 確認 | 自動執行和“在此聊天中始終允許”沿用原對話的設定。來自例行任務和重複任務的委託，執行命令和代理無需確認。 |
| 停止 | 停止最初的對話，由它派生的委託也全部停止。 |

### 已記住的內容

bot 會把偏好和糾正儲存到“已記住的內容”，並隨之後的訊息一起傳送。讓 bot 忘掉時即刪除。

### 每日問候

可選 6:00 到 22:00 之間的整點。其他時間可以在對話中指定。

| 項目 | 行為 |
| --- | --- |
| 內容 | 今天和明天到期的任務、過期任務、停滯的任務 |
| 唯讀 | 回覆後 bot 才能進行修改。 |
| 錯過的時間 | 當天開啟應用程式時執行。如果設定當天的時間已過，則從次日開始。 |

![](images/ai-check-in-2x.webp)

## 服務與模型

服務、模型和思考深度按 bot 儲存，也用於每日問候、例行任務、bot 之間的委託和面板中的 bot。清單中沒有的模型，輸入 ID 後按 Enter。

### 新增的服務

API 服務和 ACP 代理作為[服務](services.md)新增。

### 本機 AI

使用本機或區域網路內的 AI 伺服器，離線也能執行。

| 項目 | 行為 |
| --- | --- |
| 伺服器 | 使用 `/api/chat` 的 Ollama，以及相容 OpenAI `/v1/chat/completions` 的伺服器。包括 LM Studio、llama.cpp 的 `llama-server`、vLLM、LocalAI、Jan、KoboldCpp、text-generation-webui、GPT4All。 |
| 檢測 | “伺服器”的 URL 為空時，掃描 127.0.0.1 的標準埠，使用最先找到的伺服器。Ollama 11434、LM Studio 1234、llama.cpp 8080 和 9931、vLLM 8000、Jan 1337、KoboldCpp 5001、text-generation-webui 5000、GPT4All 4891。找到的伺服器列在 URL 下方。 |
| 另一台電腦 | 輸入 `http://192.168.1.10:11434` 這樣的 URL 後按 Enter。清空 URL 會重新檢測。 |
| 金鑰 | 可省略。“API 金鑰”或 `LOCAL_AI_API_KEY` 以 `Authorization: Bearer` 傳送。 |
| 模型 | 未選擇時使用第一個模型。 |
| llama.cpp 和 vLLM | 使用工具時，llama.cpp 需要 `--jinja`，vLLM 需要 `--enable-auto-tool-choice`。在 llama.cpp 中使用圖片需要 `mmproj`。 |
| 不支援工具的模型 | 可以對話。AI 整理任務、根據評論更新、連結定期檢查、重複任務和排程任務需要工具，因此會失敗。 |
| 檔案 | 圖片只發送給支援的模型。PDF 以及發給不支援圖片的模型的圖片，傳遞路徑。文字檔案傳遞內容。 |
| 上下文 | Ollama 在模型上限內以 8,192 token 為單位設定 `num_ctx`。其他伺服器使用載入時的設定。 |

### API 金鑰

金鑰儲存在系統鑰匙圈中。macOS 是鑰匙圈，Windows 是認證管理員，Linux 是 Secret Service。也可以使用 `ANTHROPIC_API_KEY`、`OPENAI_API_KEY`、`OPENCODE_API_KEY`、`CURSOR_API_KEY`、`LOCAL_AI_API_KEY`。

### ChatGPT

訂閱方式使用 Go、Plus、Pro、Business 套餐的用量。API 方式使用 OpenAI 的 API 金鑰並按 API 收費。登入回呼位址為 `http://127.0.0.1:1455/auth/callback`。退出登入時 OpenAI 側的權杖也會失效。

## 面板中的 bot

面板快捷鍵是先按 `Ctrl + B` 再按其他鍵。用 `Ctrl + X`，macOS 為 `⌘ + X`，關閉當前面板。

| 項目 | 行為 |
| --- | --- |
| 關閉 | 進行中的回覆會執行到最後。 |

## 應用程式操作

應用程式能做的事都可以在對話中委託。

| 項目 | 行為 |
| --- | --- |
| 確認 | 刪除、匯入、覆蓋匯出和開啟自動執行之前需要確認。“在此聊天中始終允許”只在該對話內有效。 |
| 金鑰 | API 金鑰請在設定中輸入。寫在對話裡會發送給服務。 |
| 一起傳送的內容 | 當前工作區、顯示中的任務、開啟的任務、選中項 |

## 連結讀取

### GitHub

issue、Pull Request、檔案、提交和儲存庫的 GitHub 連結，用 `gh` 取得後交給 AI。沒有 `gh` 時透過 GitHub API 取得公開內容。

### 其他 Git 託管和 Subversion

使用終端中 CLI 的登入狀態。

| 服務 | 內容 | 取得方式 |
| --- | --- | --- |
| GitLab。雲版和自託管版 | issue、Merge Request、儲存庫、檔案、提交 | [`glab`](https://gitlab.com/gitlab-org/cli)。沒有時用公開 API |
| bitbucket.org 上的 Bitbucket | issue、Pull Request、儲存庫、檔案、提交 | 使用 `git credential fill` 中 git 憑證的 REST API。沒有憑證時只能讀公開內容 |
| Bitbucket Data Center | Pull Request、儲存庫、檔案、提交 | 與 bitbucket.org 相同 |
| Gitea、Forgejo、Codeberg | issue、Pull Request、儲存庫、檔案、提交 | `tea logins list` 中對應主機的 [`tea`](https://gitea.com/gitea/tea) 登入。沒有時用公開 API |
| Azure DevOps | 工作項、含討論串留言的Pull Request、儲存庫、檔案、提交 | 已執行 `az login` 或 `az devops login` 且裝有 azure-devops 擴充功能的 [`az`](https://learn.microsoft.com/cli/azure/)。擴充功能請自行安裝。 |
| Subversion | `svn cat` 的檔案、`svn list` 的資料夾、`svn info`、最近 10 條 `svn log` | 只使用已儲存憑證的 `svn --non-interactive` |

| 服務 | 連結形式 |
| --- | --- |
| GitLab | gitlab.com、以 `gitlab.` 開頭的主機、含 `/-/` 的路徑 |
| Gitea、Forgejo | codeberg.org、gitea.com、`/pulls/1`、`/src/branch/…` |
| Bitbucket Data Center | `/projects/KEY/repos/…` |
| Subversion | `svn://`、`svn+ssh://`、以 `svn.` 開頭的主機、以 `/svn/` 開頭的路徑。也支援 `…@123` 和 `?p=123` 的固定修訂號。 |

### Slack

Slack 訊息連結 `https://….slack.com/archives/…` 用 [Slack CLI](https://docs.slack.dev/tools/slack-cli/) 的 `api conversations.replies` 取得，包含最多 100 條討論串回覆。CLI 從 `SLACK_USER_TOKEN` 讀取權杖。命令是 `slack-cli`，macOS 和 WSL 上沒有時使用 `slack`。macOS 和 Linux 從登入 Shell 讀取 PATH 和環境變數。Windows 上沒有時使用 WSL 中的 CLI。

### 用瀏覽器重新讀取

開啟“用瀏覽器讀取連結”後，CLI 讀不到的連結會用[應用程式內瀏覽器](terminal.md)的登入狀態讀取。

| 項目 | 行為 |
| --- | --- |
| Git 託管 | 傳遞頁面文字，最多 20,000 字元。 |
| Slack | 使用瀏覽器中 Slack 的登入。 |
| 不適用 | 連結定期檢查和 PR 時間讀取 |

### 用瀏覽器讀取 Slack

開啟“用瀏覽器讀取 Slack”後，不使用 CLI，而用[瀏覽器](#用瀏覽器重新讀取)讀取。

### GitHub 帳號

啟動時從 `gh` 的設定讀取帳號名並交給 AI。Windows 上也讀取 WSL 中的 `gh`。

## 自動處理

### 連結定期檢查

預設開啟。“定期檢查”每 24 小時檢查未完成任務中的 issue 和Pull Request 連結，把進度摘要評論到任務上。從最近編輯的任務開始，每次最多 50 條。

| 服務 | 取得方式 |
| --- | --- |
| GitHub | `gh` |
| GitLab | `glab`。沒有時用公開 API |
| Gitea、Forgejo | 對應主機的 `tea` 登入。沒有時用公開 API |
| Bitbucket | 使用 git 憑證的 API |
| Azure DevOps | 工作項和Pull Request 用 `az` |

| 項目 | 行為 |
| --- | --- |
| 不適用 | 既無 issue 也無Pull Request的 Bitbucket Data Center 和 Subversion |
| AI 呼叫 | 僅在有新評論、審閱、提交、關閉或合併時。 |

### AI 整理任務

預設開啟。建立任務或新增連結時，“整理新任務”讀取連結並改寫標題和說明。

從 CalDAV 或其他服務同步的任務不在範圍內。

### 根據評論更新進度

預設開啟。寫下評論 3 秒後，“根據評論更新進度”讀取評論，更新進度、狀態、截止日期、開始日期和優先順序。

## 技能

給 AI 的指示寫在[技能](skills.md)裡。

## 附件

類型按內容判斷。

| 項目 | 行為 |
| --- | --- |
| 圖片和 PDF | PNG、JPEG、GIF、WebP、PDF 原樣傳送。BMP、TIFF、ICO 轉為 PNG 或 JPEG。長邊超過 2,576 px 或大小超過 3.7 MB 的圖片會縮小。 |
| 文字和 Office | UTF-8、UTF-16、Shift_JIS、EUC-JP 的文字，以及 docx、xlsx、pptx、odt、ods、odp，每個檔案最多 100,000 字元以文字傳遞。更長的檔案傳遞路徑。 |
| 其他檔案 | 傳遞名稱、類型、大小和路徑，AI 用 Shell 命令讀取。zip 還會傳遞檔案清單。 |
| Cursor CLI | 圖片和 PDF 傳遞路徑。 |
| 請求上限 | 圖片和 PDF 從最新的開始，每次最多 20 MB、50 個。更早的傳遞路徑。 |
| 儲存 | 複製到資料庫所在位置的 `ai-files`，刪除對話後仍保留。單個檔案上限 20 MB。 |

## 後台對話

開啟其他對話、切換 bot 或鎖定應用程式時，回覆、命令和代理會繼續執行到結束。退出應用程式時全部結束。

## 思考中的訊息

按 `Ctrl + Enter`，macOS 為 `⌘ + Enter`，停止當前處理並立即傳送。

### 停止訊息

傳送“停止”這類只要求停止的訊息時，停止當前處理，包括正在執行的命令。之前的結果保留在對話中。

### 分派

其他訊息由 AI 分派。

| 類型 | 處理方式 |
| --- | --- |
| 插入 | 糾正內容會停止當前處理並立即傳送。 |
| 後續 | bot 在工具呼叫之間讀取。帶附件或連結時在回覆之後傳送。 |
| 新委託 | 在並行對話中執行，結果返回原對話。 |
| 模型 | 設定中的“分派用模型”。沒有時使用當前模型。 |

### 並行對話

命令和對代理的委託無需確認即執行。刪除和匯入在原對話中確認。

### 編輯訊息

在空輸入框中按 `↑` 可編輯已傳送的訊息。bot 讀取編輯後的內容，在對話末尾回答。

### 語音輸入

在 macOS 和 Windows 上使用系統語音輸入。macOS 請在“系統設定”›“鍵盤”中啟用。

## Shell

| 項目 | 行為 |
| --- | --- |
| AI 的命令 | 執行前需要確認。 |
| `Ctrl + C` | 結束正在執行的命令及其子程序。選中文字時為複製。 |
| 全螢幕程式 | `vim` 和 `claude` 請在[終端](terminal.md)中執行。 |
| 輸出 | 畫面最多 4,000 行，AI 最多 20,000 字元。 |

### 命令的執行位置

AI 的命令在當前顯示分頁的 Shell 中執行。

| 項目 | 行為 |
| --- | --- |
| “AI 分頁的 Shell” | Windows 預設是 PowerShell 7，沒有時用 Windows PowerShell。macOS 和 Linux 是 bash。 |
| Windows 的 PATH | 每次執行命令時重新讀取系統和使用者的 PATH。 |

### 自動執行

預設關閉。開啟期間，執行命令和刪除任務無需確認。

## 代理 CLI

儲存庫中的工作可以交給以下 CLI。委託前需要確認，CLI 以非互動模式執行。想自己繼續時使用以下命令。

| 代理 | 恢復命令 |
| --- | --- |
| Claude Code | `claude --resume <ID>` |
| Codex | `codex resume <ID>` |
| Cursor | `agent --resume <ID>` |
| opencode | `opencode -s <ID>` |
| Antigravity | `agy --conversation <ID>` |
| pi | `pi --session <檔案>` |

### 並行作業

對象較多的工作按對象拆分，並行交給代理 CLI。整體只確認一次。

| 項目 | 行為 |
| --- | --- |
| 任務 | 每項作業對應一個任務。沒有時建立。 |
| 開始 | 不論數量，全部同時開始。 |
| 結果 | 把結果或失敗原因評論到任務上。 |
| 指示 | 新委託會附帶 bot 的指令和技能。 |
