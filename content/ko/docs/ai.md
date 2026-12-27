# bot

bot을 사용하려면 AI 설정이 필요합니다.

![](images/ai-chat-2x.webp)

## bot 관리

대화, AI 설정, 기억한 것은 bot마다 분리됩니다.

![](images/ai-bot-edit-2x.webp)

### 메인 bot

bot을 지정하지 않은 처리는 메인 bot이 실행합니다.

메인을 선택하지 않았거나 메인 bot을 삭제하면 첫 번째 bot이 메인이 됩니다.

### bot 간 요청

다른 bot에게 부탁하라고 말하면 확인 없이 요청을 보냅니다.

| 항목 | 동작 |
| --- | --- |
| 확인 | 자동 실행과 "이 채팅에서는 항상 허용"은 원래 대화의 설정을 따릅니다. 루틴과 반복에서 온 요청은 명령과 에이전트를 확인 없이 실행합니다. |
| 정지 | 첫 대화를 정지하면 거기서 이어진 요청도 모두 멈춥니다. |

### 기억한 것

bot은 취향과 정정을 "기억한 것"에 저장하고 이후 메시지에 붙여 보냅니다. bot에게 잊어 달라고 하면 삭제합니다.

### 매일 말 걸기

선택지는 6:00부터 22:00까지 1시간 간격입니다. 다른 시각은 대화에서 부탁하면 설정할 수 있습니다.

| 항목 | 동작 |
| --- | --- |
| 내용 | 오늘과 내일이 기한인 작업, 기한이 지난 작업, 멈춰 있는 작업 |
| 조회만 | 답장하면 bot이 변경할 수 있게 됩니다. |
| 지난 시각 | 그날 앱을 열었을 때 실행합니다. 설정한 날의 시각이 이미 지났으면 다음 날부터 시작합니다. |

![](images/ai-check-in-2x.webp)

## 서비스와 모델

서비스, 모델, 생각 깊이는 bot마다 저장합니다. 매일 말 걸기, 루틴, bot 간 요청, 패널의 bot에도 사용합니다. 목록에 없는 모델은 ID를 입력하고 Enter를 누릅니다.

### 추가 서비스

API 서비스와 ACP 에이전트는 [서비스](services.md)로 추가합니다.

### 로컬 AI

내 PC나 네트워크 안의 AI 서버를 사용합니다. 오프라인에서도 동작합니다.

| 항목 | 동작 |
| --- | --- |
| 서버 | `/api/chat`을 사용하는 Ollama와 OpenAI의 `/v1/chat/completions`를 지원하는 서버. LM Studio, llama.cpp의 `llama-server`, vLLM, LocalAI, Jan, KoboldCpp, text-generation-webui, GPT4All입니다. |
| 감지 | "서버" URL이 비어 있으면 127.0.0.1의 기본 포트를 확인해 처음 찾은 것을 사용합니다. Ollama 11434, LM Studio 1234, llama.cpp 8080과 9931, vLLM 8000, Jan 1337, KoboldCpp 5001, text-generation-webui 5000, GPT4All 4891입니다. 찾은 서버는 URL 아래에 표시됩니다. |
| 다른 PC | `http://192.168.1.10:11434` 같은 URL을 입력하고 Enter를 누릅니다. URL을 비우면 다시 감지합니다. |
| 키 | 생략할 수 있습니다. "API 키"나 `LOCAL_AI_API_KEY`를 `Authorization: Bearer`로 보냅니다. |
| 모델 | 선택하지 않으면 첫 번째 모델을 사용합니다. |
| llama.cpp와 vLLM | 도구를 사용하려면 llama.cpp는 `--jinja`, vLLM은 `--enable-auto-tool-choice`가 필요합니다. llama.cpp에서 이미지를 사용하려면 `mmproj`가 필요합니다. |
| 도구를 지원하지 않는 모델 | 대화는 할 수 있습니다. AI 작업 정리, 댓글을 통한 업데이트, 링크 정기 확인, 반복, 예약 작업은 도구가 필요해 실패합니다. |
| 파일 | 이미지는 지원하는 모델에만 보냅니다. PDF와, 이미지를 지원하지 않는 모델에 보내는 이미지는 경로를 전달합니다. 텍스트 파일은 내용을 전달합니다. |
| 컨텍스트 | Ollama에서는 모델 상한 범위에서 `num_ctx`를 8,192 토큰 단위로 설정합니다. 다른 서버에서는 불러올 때의 설정을 사용합니다. |

### API 키

키는 OS 키체인에 저장합니다. macOS는 키체인, Windows는 자격 증명 관리자, Linux는 Secret Service입니다. `ANTHROPIC_API_KEY`, `OPENAI_API_KEY`, `OPENCODE_API_KEY`, `CURSOR_API_KEY`, `LOCAL_AI_API_KEY`도 사용할 수 있습니다.

### ChatGPT

구독에서는 Go, Plus, Pro, Business 요금제의 사용량을 사용합니다. API에서는 OpenAI의 API 키를 사용하며 API 요금이 부과됩니다. 로그인 리디렉션 주소는 `http://127.0.0.1:1455/auth/callback`입니다. 로그아웃하면 OpenAI 쪽 토큰도 만료됩니다.

## 패널의 bot

패널 키는 `Ctrl + B`에 이어서 누릅니다. `Ctrl + X`, macOS에서는 `⌘ + X`로 현재 패널을 닫습니다.

| 항목 | 동작 |
| --- | --- |
| 닫기 | 진행 중인 답변은 끝까지 실행합니다. |

## 앱 조작

앱에서 할 수 있는 일은 모두 대화로 부탁할 수 있습니다.

| 항목 | 동작 |
| --- | --- |
| 확인 | 삭제, 가져오기, 덮어쓰는 내보내기, 자동 실행을 켜는 조작 전에 확인합니다. "이 채팅에서는 항상 허용"은 해당 대화 동안만 유효합니다. |
| 키 | API 키는 설정에서 입력하세요. 대화에 쓰면 서비스로 전송됩니다. |
| 함께 보내는 내용 | 현재 워크스페이스, 표시 중인 작업, 열려 있는 작업, 선택 중인 항목 |

## 링크 읽기

### GitHub

issue, 풀 리퀘스트, 파일, 커밋, 리포지토리의 GitHub 링크는 `gh`로 가져와 AI에 전달합니다. `gh`가 없으면 공개된 내용을 GitHub API로 가져옵니다.

### 다른 Git 호스팅과 Subversion

터미널에서 CLI로 로그인한 정보를 사용합니다.

| 서비스 | 내용 | 가져오는 데 사용하는 것 |
| --- | --- | --- |
| GitLab. 클라우드와 자체 관리형 | issue, 머지 리퀘스트, 리포지토리, 파일, 커밋 | [`glab`](https://gitlab.com/gitlab-org/cli). 없으면 공개 API |
| bitbucket.org의 Bitbucket | issue, 풀 리퀘스트, 리포지토리, 파일, 커밋 | `git credential fill`의 git 자격 증명을 쓰는 REST API. 없으면 공개된 부분만 |
| Bitbucket Data Center | 풀 리퀘스트, 리포지토리, 파일, 커밋 | bitbucket.org와 같음 |
| Gitea, Forgejo, Codeberg | issue, 풀 리퀘스트, 리포지토리, 파일, 커밋 | `tea logins list`에 있는 해당 호스트의 [`tea`](https://gitea.com/gitea/tea) 로그인. 없으면 공개 API |
| Azure DevOps | 작업 항목, 스레드 댓글을 포함한 풀 리퀘스트, 리포지토리, 파일, 커밋 | `az login`이나 `az devops login`을 한, azure-devops 확장이 있는 [`az`](https://learn.microsoft.com/cli/azure/). 확장은 직접 설치하세요. |
| Subversion | `svn cat`의 파일, `svn list`의 폴더, `svn info`, 최근 10건의 `svn log` | 저장된 자격 증명만 쓰는 `svn --non-interactive` |

| 서비스 | 링크 형식 |
| --- | --- |
| GitLab | gitlab.com, `gitlab.`로 시작하는 호스트, `/-/`를 포함한 경로 |
| Gitea, Forgejo | codeberg.org, gitea.com, `/pulls/1`, `/src/branch/…` |
| Bitbucket Data Center | `/projects/KEY/repos/…` |
| Subversion | `svn://`, `svn+ssh://`, `svn.`로 시작하는 호스트, `/svn/`으로 시작하는 경로. `…@123`과 `?p=123`의 peg 리비전도 사용할 수 있습니다. |

### Slack

Slack 메시지 링크 `https://….slack.com/archives/…`는 [Slack CLI](https://docs.slack.dev/tools/slack-cli/)의 `api conversations.replies`로 스레드 답글을 100건까지 포함해 가져옵니다. CLI는 `SLACK_USER_TOKEN`에서 토큰을 읽습니다. 명령은 `slack-cli`이며, macOS와 WSL에서는 없으면 `slack`을 사용합니다. macOS와 Linux에서는 로그인 셸에서 PATH와 환경 변수를 읽습니다. Windows에서는 없으면 WSL의 CLI를 사용합니다.

### 브라우저로 다시 읽기

"브라우저로 링크 가져오기"를 켜면 CLI로 읽지 못한 링크를 [앱 내 브라우저](terminal.md)의 로그인으로 읽습니다.

| 항목 | 동작 |
| --- | --- |
| Git 호스팅 | 페이지의 글자를 20,000자까지 전달합니다. |
| Slack | 브라우저의 Slack 로그인을 사용합니다. |
| 대상 외 | 링크 정기 확인과 PR 시각 읽기 |

### 브라우저로 Slack 읽기

"브라우저로 Slack 읽기"를 켜면 CLI를 사용하지 않고 [브라우저](#브라우저로-다시-읽기)로 읽습니다.

### GitHub 계정

실행할 때 `gh` 설정에서 계정 이름을 읽어 AI에 전달합니다. Windows에서는 WSL의 `gh`도 읽습니다.

## 자동 처리

### 링크 정기 확인

기본값은 켜짐입니다. "정기 확인"은 미완료 작업에 있는 issue와 풀 리퀘스트 링크를 24시간마다 확인하고, 진전 요약을 작업에 댓글로 남깁니다. 최근에 편집한 작업부터 한 번에 50건까지입니다.

| 서비스 | 가져오는 데 사용하는 것 |
| --- | --- |
| GitHub | `gh` |
| GitLab | `glab`. 없으면 공개 API |
| Gitea, Forgejo | 해당 호스트의 `tea` 로그인. 없으면 공개 API |
| Bitbucket | git 자격 증명을 쓰는 API |
| Azure DevOps | 작업 항목과 풀 리퀘스트용 `az` |

| 항목 | 동작 |
| --- | --- |
| 대상 외 | issue도 풀 리퀘스트도 다루지 않는 Bitbucket Data Center와 Subversion |
| AI 호출 | 새 댓글, 리뷰, 커밋, 닫기, 병합이 있을 때만 합니다. |

### AI 작업 정리

기본값은 켜짐입니다. 작업을 만들거나 링크를 추가하면 "새 작업 정리"가 링크를 읽고 제목과 설명을 다시 씁니다.

CalDAV나 다른 서비스에서 동기화한 작업은 대상이 아닙니다.

### 댓글에 따른 진행률 업데이트

기본값은 켜짐입니다. 댓글을 쓰면 3초 뒤에 "댓글로 진행률 업데이트"가 댓글을 읽고 진행률, 상태, 기한, 시작, 우선순위를 업데이트합니다.

## 스킬

AI 지시는 [스킬](skills.md)에 씁니다.

## 첨부 파일

종류는 내용으로 판별합니다.

| 항목 | 동작 |
| --- | --- |
| 이미지와 PDF | PNG, JPEG, GIF, WebP, PDF는 그대로 보냅니다. BMP, TIFF, ICO는 PNG나 JPEG로 변환합니다. 긴 변이 2,576 px를 넘거나 크기가 3.7 MB를 넘는 이미지는 축소합니다. |
| 텍스트와 Office | UTF-8, UTF-16, Shift_JIS, EUC-JP 텍스트와 docx, xlsx, pptx, odt, ods, odp는 파일당 100,000자까지 텍스트로 전달합니다. 더 긴 파일은 경로를 전달합니다. |
| 그 밖의 파일 | 이름, 종류, 크기, 경로를 전달하고 AI가 셸 명령으로 읽습니다. zip은 파일 목록도 전달합니다. |
| Cursor CLI | 이미지와 PDF는 경로를 전달합니다. |
| 요청 상한 | 이미지와 PDF는 새것부터 한 번에 20 MB, 50건까지입니다. 그보다 오래된 것은 경로를 전달합니다. |
| 저장 | 데이터베이스와 같은 위치의 `ai-files`에 복사하며 대화를 삭제해도 남습니다. 상한은 파일당 20 MB입니다. |

## 백그라운드 대화

다른 대화 열기, bot 전환, 앱 잠금을 해도 답변, 명령, 에이전트는 끝까지 동작합니다. 앱을 종료하면 모두 종료됩니다.

## 생각 중의 메시지

`Ctrl + Enter`, macOS에서는 `⌘ + Enter`로 지금 처리를 멈추고 바로 보냅니다.

### 정지 메시지

"멈춰"처럼 정지만 부탁하는 메시지를 보내면 실행 중인 명령을 포함해 현재 처리를 멈춥니다. 그때까지의 결과는 대화에 남습니다.

### 분배

다른 메시지는 AI가 분배합니다.

| 종류 | 처리 |
| --- | --- |
| 끼어들기 | 정정은 현재 처리를 멈추고 바로 보냅니다. |
| 이어지는 말 | 도구 호출 사이에 bot이 읽습니다. 첨부 파일이나 링크가 있으면 답변 뒤에 보냅니다. |
| 새 요청 | 병렬 대화에서 실행하고 결과는 원래 대화로 돌아옵니다. |
| 모델 | 설정의 "분배 모델". 없으면 현재 모델을 사용합니다. |

### 병렬 대화

명령과 에이전트 요청은 확인 없이 실행합니다. 삭제와 가져오기는 원래 대화에서 확인합니다.

### 메시지 편집

빈 입력란에서 `↑`를 누르면 보낸 메시지를 편집할 수 있습니다. bot은 편집한 글을 읽고 대화 끝에 답합니다.

### 음성 입력

macOS와 Windows에서 OS의 음성 입력을 사용합니다. macOS에서는 "시스템 설정" › "키보드"에서 켜 주세요.

## 셸

| 항목 | 동작 |
| --- | --- |
| AI의 명령 | 실행 전에 확인합니다. |
| `Ctrl + C` | 실행 중인 명령을 자식 프로세스까지 종료합니다. 글자를 선택 중일 때는 복사합니다. |
| 전체 화면 프로그램 | `vim`이나 `claude`는 [터미널](terminal.md)에서 실행합니다. |
| 출력 | 화면에는 4,000줄, AI에는 20,000자까지입니다. |

### 명령을 실행하는 위치

AI의 명령은 표시 중인 탭의 셸에서 실행합니다.

| 항목 | 동작 |
| --- | --- |
| "AI 탭의 셸" | Windows 기본값은 PowerShell 7이며 없으면 Windows PowerShell입니다. macOS와 Linux는 bash입니다. |
| Windows의 PATH | 명령마다 시스템과 사용자의 PATH를 다시 읽습니다. |

### 자동 실행

기본값은 꺼짐입니다. 켜져 있는 동안에는 명령과 작업 삭제를 확인 없이 실행합니다.

## 에이전트 CLI

리포지토리에서 하는 작업을 다음 CLI에 맡길 수 있습니다. 맡기기 전에 확인하며 CLI는 비대화 모드로 동작합니다. 직접 이어서 하려면 다음 명령을 사용합니다.

| 에이전트 | 재개 명령 |
| --- | --- |
| Claude Code | `claude --resume <ID>` |
| Codex | `codex resume <ID>` |
| Cursor | `agent --resume <ID>` |
| opencode | `opencode -s <ID>` |
| Antigravity | `agy --conversation <ID>` |
| pi | `pi --session <파일>` |

### 병렬 작업

대상이 많은 일은 대상별로 나누어 에이전트 CLI에 병렬로 맡깁니다. 확인은 전체에 한 번입니다.

| 항목 | 동작 |
| --- | --- |
| 작업 | 일 하나에 작업 하나를 사용합니다. 없으면 만듭니다. |
| 시작 | 건수와 상관없이 모두 동시에 시작합니다. |
| 결과 | 결과나 실패 이유를 작업에 댓글로 남깁니다. |
| 지시 | 새 요청에는 bot의 지침과 스킬을 붙입니다. |
