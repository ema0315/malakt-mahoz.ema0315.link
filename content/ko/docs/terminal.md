# 터미널

## 셸

![](images/terminal-open-2x.webp)

| OS | 셸 |
| --- | --- |
| Windows | WSL 배포판, PowerShell, Windows PowerShell, 명령 프롬프트. WSL을 우선하고 없으면 PowerShell을 사용합니다. |
| macOS, Linux | `$SHELL`의 로그인 셸과 `/etc/shells`에 있는 셸. macOS는 zsh입니다. |

## 작업에서 열기

작업 상세에서 연 터미널은 워크스페이스 설정의 "터미널 폴더"에서 시작합니다. 설정이 없으면 홈에서 시작합니다. `MALAKT_TASK_ID`, `MALAKT_TASK_TITLE`, `MALAKT_WORKSPACE`에 작업의 ID, 제목, 워크스페이스 이름이 들어갑니다.

## MCP

터미널을 열면 그 셸의 Claude Code와 Cursor에 앱의 [MCP 서버](mcp.md)를 등록합니다.

| 항목 | 동작 |
| --- | --- |
| Claude Code | `claude mcp add --scope user`와 같습니다. `claude`가 필요합니다. |
| Cursor | `~/.cursor/mcp.json`에 덧붙입니다. `~/.cursor`가 필요합니다. |
| 앱 이동 | 다음에 터미널을 열 때 다시 등록합니다. |
| WSL | `~/.malakt-mahoz/bin/malakt-mahoz`를 두고 등록합니다. 이것은 `/mnt/c/...`에 있는 Windows 앱을 실행합니다. 에이전트가 끝나면 1초 뒤에 `taskkill.exe`로 Windows의 MCP 서버를 멈춥니다. 중단한 경우에는 바로 멈춥니다. `~/.local/bin`이 있으면 거기에도 `malakt-mahoz`라는 이름의 복사본을 둡니다. |
| 명령 | WSL이 아니면 `malakt-mahoz`로 앱을 호출할 수 있습니다. |

## 글꼴

글자마다 설정의 "고정폭 글꼴" 목록에서 그 글자가 있는 첫 번째 글꼴을 사용합니다. JetBrainsMono Nerd Font Mono를 함께 제공합니다.

## 키

터미널에서는 `Ctrl + C`, `Esc`, `Ctrl + L` 같은 키를 앱 바로가기보다 먼저 프로그램에 보냅니다. `Shift + Enter`는 줄 바꿈으로 전달됩니다.

| 키 | 동작 | macOS |
| --- | --- | --- |
| `Ctrl + Shift + T` | 새 터미널 | `⌘ + T` |
| `Ctrl + Shift + W` | 탭 닫기 | `⌘ + W` |
| `Ctrl + Tab`, `Ctrl + Shift + Tab` | 다음 탭, 이전 탭 | |
| `Ctrl + Alt + 1〜9` | 번호의 탭. 9는 마지막 탭 | `⌘ + 1〜9` |
| `F11` | 전체 화면 | `⌃ + ⌘ + F` |

## 브라우저 탭 키

macOS에서는 `Ctrl` 대신 `⌘`를 사용합니다.

| 키 | 동작 |
| --- | --- |
| `Ctrl + R`, `F5` | 새로 고침 |
| `Alt + ←`, `Alt + →` | 뒤로, 앞으로. macOS는 `⌘ + [`, `⌘ + ]`입니다. |
| `Ctrl + L`, `Alt + D`, `F6` | URL 입력란 |
| `Ctrl + T` | 새 탭 |
| `Ctrl + W` | 닫기 |
| `Ctrl + Shift + T` | 닫은 탭 다시 열기 |
| `Ctrl + Tab`, `Ctrl + 1〜9` | 탭 전환 |
| `Ctrl + F` | 페이지 안 검색. `Enter`와 `F3`으로 다음, `Shift + Enter`로 이전, `Esc`로 닫습니다. |
| `Ctrl + P` | 인쇄, PDF로 저장 |
| `Ctrl + J` | 다운로드. macOS는 `⌥ + ⌘ + L`입니다. 브라우저 밖에서는 `Ctrl + J`로 bot을 엽니다. |
| `F11` | 전체 화면 |

`Ctrl + ?`, `Ctrl + /`, `F1`로 키 목록을 열 수 있습니다. macOS는 `⌘ + ?`입니다. 터미널에서는 `Ctrl + /`와 `F1`을 프로그램에 보냅니다.

## 다운로드와 PDF

다운로드한 파일은 OS의 다운로드 폴더에 들어갑니다. 같은 이름의 파일이 있으면 저장할 위치와 이름을 확인합니다.

| 항목 | 동작 |
| --- | --- |
| 인쇄 설정 | 한 장당 페이지 수는 Windows와 Linux, 머리글과 바닥글은 macOS와 Windows에서 설정할 수 있습니다. |
| PDF 글꼴 | PDF에 포함합니다. 포함할 수 없는 글꼴이 있으면 저장한 PDF를 삭제하고 목록에 실패로 글꼴 이름을 표시합니다. |
| 저장 위치 | "설정" › "일반" › "데이터"의 "다운로드 저장 위치"에서 바꿀 수 있습니다. "저장할 때마다 위치 확인"을 켠 상태에서 확인을 취소한 파일은 처음 위치에 남습니다. |
| "날짜 폴더" | `yyyy`, `yy`, `mm`, `dd`는 날짜, `/`는 중첩, `'…'`는 글자 그대로를 뜻합니다. PDF에도 적용합니다. |
| 다운로드 목록 | 항목을 삭제해도 파일은 남습니다. |

## 복사와 붙여 넣기

`Ctrl + Shift + C`로 복사하고 `Ctrl + Shift + V`나 `Shift + Insert`로 붙여 넣습니다. macOS에서는 `⌘ + C`와 `⌘ + V`를 사용합니다. Windows와 Linux에서는 글자를 선택 중일 때 `Ctrl + C`로도 복사할 수 있습니다. Windows에서는 `Ctrl + V`로도 붙여 넣을 수 있습니다.

마우스를 지원하는 프로그램 안에서 글자를 선택하려면 `Shift`를 누른 채 조작합니다.

## 링크

`Ctrl`을 누른 채 클릭하면 기본 브라우저로 엽니다. macOS에서는 `⌘`를 사용합니다. `http://`와 `https://`를 지원합니다.

## 스크롤백

휠이나 `Shift + PageUp / PageDown`으로 5,000줄 앞까지 돌아갈 수 있습니다. 출력은 메모리에 둡니다.

## 종료

| 상황 | 결과 |
| --- | --- |
| 실패 | 출력과 종료 코드를 표시한 채 남습니다. |
| 시작 직후의 실패 | 2, 4, 8초 뒤에 세 번까지 다시 시작합니다. |
| 탭 닫기 | 동작 중인 터미널은 백그라운드로 옮겨 계속 동작합니다. 탭의 오른쪽 클릭 메뉴 "종료"로 끝냅니다. |
| 앱 종료 | 모든 셸과 그 안의 프로그램을 종료합니다. |
