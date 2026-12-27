# MCP 서버

Claude Code 같은 에이전트에서 작업, 워크스페이스, 담당자, 댓글을 조회하고 편집할 수 있습니다. 앱 실행 파일을 `malakt-mahoz mcp`로 실행하면 서버가 됩니다. 표준 입출력이나 기기 안의 [HTTP](#http)로 통신합니다.

## 등록

다음 명령으로 Claude Code에 한 번 등록하면 어느 폴더의 Claude에서도 사용할 수 있습니다.

```sh
claude mcp add --scope user malakt-mahoz -- /path/to/malakt-mahoz mcp
```

| 에이전트 | 등록 |
| --- | --- |
| Claude Code | 위의 명령. 폴더별로 설정하려면 `malakt-mahoz mcp config`의 출력을 `.mcp.json`에 넣거나 `claude --mcp-config <파일>`로 넘깁니다. |
| Codex CLI | `codex mcp add malakt-mahoz -- /path/to/malakt-mahoz mcp` |
| Cursor | `malakt-mahoz mcp config`의 출력을 `~/.cursor/mcp.json`에 넣습니다. |
| 기타 | `mcpServers`를 읽는 도구에는 `malakt-mahoz mcp config`의 출력을 넘깁니다. MCP를 지원하지 않으면 [명령](#명령)을 사용합니다. |

### WSL에서 Windows 앱 사용

WSL의 에이전트에는 Windows 실행 파일을 직접 등록합니다. 서버는 Windows 쪽에서 동작하며 Windows 앱과 같은 데이터를 사용합니다.

```sh
claude mcp add --scope user malakt-mahoz -- "/mnt/c/<malakt-mahoz.exe의 폴더>/malakt-mahoz.exe" mcp
```

### 앱 터미널에서 등록

앱에서 [터미널](terminal.md)을 열면 그 셸의 Claude Code와 Cursor에 등록합니다. Codex는 터미널 탭 오른쪽의 플러그 버튼으로 등록합니다.

### 서버 동작 기간

서버는 앱이 실행 중일 때 동작합니다. 앱을 다시 시작한 뒤에는 에이전트에서 다시 연결해 주세요. Claude Code에서는 `/mcp`, Cursor에서는 설정의 MCP 목록을 사용합니다. `malakt-mahoz tasks` 같은 명령은 앱이 종료된 동안에도 사용할 수 있습니다.

### Windows의 명령 출력

PowerShell과 명령 프롬프트에서는 다음 프롬프트 뒤에 출력이 표시됩니다. 파일에 저장하려면 `malakt-mahoz.exe mcp config > mcp.json`처럼 리디렉션합니다.

### 앱 셸의 환경 변수

| 변수 | 내용 |
| --- | --- |
| `MALAKT_MAHOZ_BIN` | 앱 실행 파일 경로 |
| `MALAKT_MAHOZ_DB` | 데이터베이스 경로 |
| `MALAKT_MAHOZ_BOT` | bot의 ID. bot이 실행하는 명령과 에이전트 CLI에만 들어갑니다. |

`MALAKT_MAHOZ_BOT`이 있는 상태에서 쓴 작업과 댓글은 그 bot이 쓴 것이 됩니다.

## 도구

도구는 `api/*.tsp`의 TypeSpec으로 정의합니다. `malakt-mahoz api`로 JSON을 출력할 수 있습니다. 자세한 내용은 [API 정의](https://github.com/ema0315/malakt-mahoz/blob/main/docs/api.md)를 참고하세요.

| 도구 | 동작 |
| --- | --- |
| `list_workspaces`, `list_people` | 워크스페이스와 담당자 |
| `list_tasks` | 워크스페이스와 문자열로 거른 작업. 문자열은 제목, 설명, 라벨, 담당자, URL, 댓글, 첨부 파일 이름, 아티팩트 제목에서 검색합니다. `include_done`으로 완료와 중단도 포함합니다. |
| `get_task` | 작업 하나와 그 댓글, 하위 작업, 첨부 파일, 변경 기록 |
| `create_task`, `update_task`, `move_task`, `delete_task` | 만들기, 편집, 이동, 삭제. `assignees`로 담당자와 RACI 역할을 한꺼번에 설정합니다. URL은 `urls`로 교체하고 `add_urls`로 추가, `remove_urls`로 삭제합니다. |
| `set_assignee` | 한 사람의 역할을 설정합니다. R은 실행 책임자, A는 최종 책임자, C는 협의 대상, I는 보고 대상입니다. 없는 사람은 추가합니다. 역할을 비우면 담당에서 뺍니다. |
| `set_assignee_done` | 한 사람 몫의 완료를 설정하거나 해제합니다. 모두의 몫이 끝나면 작업도 완료가 됩니다. 완료한 작업에서 해제하면 진행 중으로 돌아갑니다. |
| `link_task`, `reorder_tasks` | 다른 워크스페이스에 표시하기 전환, 수동 정렬 순서 설정 |
| `add_comment` | 내 이름으로 댓글을 답니다. 답글과 리뷰 댓글도 지원합니다. |
| `update_comment`, `delete_comment` | 편집, 고정, 해결, 삭제 |
| `add_attachment`, `delete_attachment` | 첨부, 삭제 |
| `issue_ticket`, `revoke_tickets` | 완료 티켓 발급, 폐기 |
| `create_workspace`, `update_workspace`, `delete_workspace` | 만들기, 이름 변경, 이동, 정렬, 삭제 |
| `get_workspace_settings`, `update_workspace_settings` | 기준일, 새 작업의 기본값, 터미널 폴더 |
| `list_ai_skills`, `create_ai_skill`, `update_ai_skill`, `delete_ai_skill` | 전체와 워크스페이스의 AI 스킬. 서버는 사용 중인 스킬을 따르도록 에이전트에 전달합니다. |
| `list_artifacts`, `get_artifact`, `create_artifact`, `update_artifact`, `delete_artifact` | 아티팩트 페이지. `link`를 설명이나 댓글에 넣으면 페이지를 여는 칩이 됩니다. |
| `create_person`, `update_person`, `delete_person` | 만들기, 이름·메모·워크스페이스 편집, 삭제. 만들 때 `workspace_id`를 지정하면 그 워크스페이스에 추가합니다. |
| `list_categories`, `list_notices`, `mark_notices_read` | 라벨, 알림, 읽음 처리. 라벨은 워크스페이스별입니다. `workspace_id`가 없으면 최상위 워크스페이스별로 묶습니다. |
| `get_due_alerts`, `set_due_alerts` | 기한 알림 시점. 전체와 작업별 |
| `get_done_notices`, `set_done_notices` | 다른 사람의 완료 보고 알림 |
| `set_repeat` | [반복](repeat.md)과 `ai_instruction`의 설정, 변경, 해제. 현재 설정은 `get_task`의 `repeat`에 있습니다. |
| `list_schedules`, `create_schedule`, `update_schedule`, `delete_schedule` | 워크스페이스별, 그리고 워크스페이스 없는 [예약 작업](schedule.md). 템플릿에는 작업의 모든 항목과 `ai_instruction`이 들어갑니다. |
| `list_routines`, `create_routine`, `update_routine`, `run_routine`, `delete_routine` | bot의 [루틴](routine.md). 정해진 시각에 bot이 지시를 실행하고 알립니다. |
| `add_schedule_attachment`, `delete_schedule_attachment` | 템플릿의 첨부 파일. 새 작업마다 복사합니다. |
| `get_time_stats`, `set_time_basis` | 소요 시간 통계와 기준. 자세한 내용은 [예상 공수](timing.md)를 참고하세요. |
| `get_task_preferences`, `set_task_preferences` | 작업과 워크스페이스 설정 페이지의 기본값 |
| `import_tasks` | Notion, Redmine, Backlog, ClickUp, Slack에서 중복 없이 [가져오기](import.md) |
| `get_pomodoro`, `pomodoro`, `list_work_logs` | [뽀모도로](pomodoro.md)의 상태, 조작, 작업 기록 |
| `get_timer`, `timer` | [타이머](pomodoro.md)의 상태와 조작 |
| `get_autostart`, `set_autostart` | [시작 프로그램](startup.md) |
| `get_on_top`, `set_on_top` | 항상 맨 앞에 표시. `{"on": true, "window": "pomodoro"}`처럼 지정합니다. 창은 `task`, `pomodoro`, `timer`, `chat`, `shell`입니다. 2초 안에 반영합니다. |
| `undo`, `redo` | 이 서버에서 한 변경을 하나 되돌리거나 다시 실행 |

| 항목 | 동작 |
| --- | --- |
| 플러그인 도구 | 사용 중인 [플러그인](plugins.md#플러그인-도구)의 도구는 `<플러그인 ID>__<이름>`으로 표시됩니다. 읽기 전용 연결에서는 `write`가 없는 플러그인만 사용할 수 있습니다. |
| 담당자 | ID나 이름으로 지정합니다. 등록되지 않은 이름은 작업의 워크스페이스에 추가합니다. 워크스페이스에 속하지 않은 작업에서는 모든 워크스페이스의 담당자로 추가합니다. |
| 화면 | 열려 있는 앱에 몇 초 안에 반영합니다. |
| 되돌리기 | 호출 한 번이 조작 하나입니다. 기록은 서버가 끝날 때까지 메모리에 두며 상한은 앱과 같습니다. 앱의 `Ctrl/⌘ + Z`는 앱에서 한 조작을, `undo`는 서버에서 한 변경을 되돌립니다. |

## 액세스 키

에이전트마다 키를 발급하면 할 수 있는 일을 제한할 수 있습니다. "설정" › "보안" › "액세스 키"에서 발급하고 `MALAKT_MAHOZ_KEY`로 넘깁니다.

![](images/mcp-access-key-2x.webp)

| 키별 설정 | 기본값 |
| --- | --- |
| 조회와 편집, 또는 `list_`와 `get_` 도구만 쓸 수 있는 읽기 전용 | 조회와 편집 |
| 잠금 중 사용 | 금지 |

| 항목 | 동작 |
| --- | --- |
| 비밀 문자열 | 한 번만 표시합니다. 데이터베이스에는 해시와 끝 4자를 저장합니다. |
| 변경 | 호출할 때마다 확인하므로 만료나 변경은 동작 중인 서버에도 바로 반영됩니다. |
| 잠금 중 사용 | 잠금을 사용 중이면 허용할 때 패스키를 요구합니다. |
| "로테이션" | 비밀 문자열만 교체합니다. 이전 키는 바로 무효가 됩니다. |
| "만료시키기" | 키를 무효로 만듭니다. **※이 작업을 실행하면 되돌릴 수 없습니다.** |

### 기간과 시간대

기기의 현지 시각으로 판정합니다.

| 항목 | 값 |
| --- | --- |
| 시작 | 날짜만 있으면 그날 처음부터입니다. |
| 기한 | 날짜만 있으면 그날 끝까지입니다. |
| 이용 시간 | 30분 단위입니다. 종료가 시작보다 이르면 날짜를 넘깁니다. |

범위 밖에서는 MCP가 오류를 반환하고 명령은 종료 코드 3으로 끝납니다. 동작 중인 서버는 다음 호출부터 사용할 수 없게 됩니다.

```sh
claude mcp add --scope user malakt-mahoz -e MALAKT_MAHOZ_KEY=<키> -- /path/to/malakt-mahoz mcp
codex mcp add malakt-mahoz --env MALAKT_MAHOZ_KEY=<키> -- /path/to/malakt-mahoz mcp
MALAKT_MAHOZ_KEY=<키> malakt-mahoz tasks
```

Cursor 같은 `mcpServers` 설정에서는 `env`에 `MALAKT_MAHOZ_KEY`를 넣습니다. `MALAKT_MAHOZ_KEY`를 설정하고 `malakt-mahoz mcp config`를 실행하면 키가 포함된 설정을 출력합니다.

## 키 없는 연결

키가 없는 연결은 "설정" › "보안" › "MCP 연결" › "키 없는 연결"의 규칙을 따릅니다. 규칙이 하나 이상 필요합니다.

![](images/mcp-keyless-2x.webp)

| 항목 | 동작 |
| --- | --- |
| 기본값 | 항상 조회와 편집을 할 수 있는 규칙이 하나 있습니다. |
| 추가한 규칙 | 잠금이 해제된 동안 조회와 편집을 할 수 있습니다. |
| 여러 규칙 | 하나라도 해당하면 사용할 수 있습니다. 그중 편집을 허용하는 것이 있으면 편집할 수 있습니다. |

[앱 터미널에서 등록](#앱-터미널에서-등록)은 키 없이 합니다. 규칙을 삭제한 뒤에는 키를 붙여 다시 등록해 주세요.

## HTTP

"설정" › "보안" › "MCP 연결" › "HTTP 연결"에서 시작하면 MCP의 Streamable HTTP로 연결할 수 있습니다. 앱을 종료하면 포트도 닫힙니다.

![](images/mcp-http-2x.webp)

```text
http://127.0.0.1:39217/mcp
```

| 항목 | 동작 |
| --- | --- |
| 접속 원본 | `127.0.0.1` |
| 자동 포트 | 39217부터 시작해 지난번 포트를 다시 사용합니다. 사용 중이면 다음 빈 포트를 쓰고 기억합니다. 번호가 바뀌면 다시 등록해 주세요. |
| 고정 포트 | 선택한 포트로만 엽니다. 사용 중이면 정지한 상태로 있습니다. |
| 키 | `Authorization: Bearer <키>` |
| 프로토콜 | `initialize`에서 `Mcp-Session-Id`를 반환합니다. |

```sh
claude mcp add --scope user --transport http malakt-mahoz http://127.0.0.1:39217/mcp --header "Authorization: Bearer <키>"
```

## 잠금

잠금을 사용 중이면, 잠금 중 사용을 허용한 키를 빼고는 잠금이 해제된 동안에만 사용할 수 있습니다.

앱이 비정상 종료한 경우에는 150초 뒤에 사용할 수 없게 됩니다. 앱이 종료된 동안 쓸 수 있는 것은 잠금 중 사용을 허용한 키를 붙인 명령뿐입니다.

## 명령

MCP를 지원하지 않는 에이전트나 스크립트에서는 명령 한 번에 하나씩 같은 도구를 호출할 수 있습니다. 출력은 한 줄 JSON입니다. 종료 코드는 성공이 0, 실패가 1, 사용법 오류가 2, 기간·시간대·읽기 전용을 포함한 잠금이나 키에 의한 거부가 3입니다. 키와 잠금의 처리는 MCP와 같습니다.

```sh
malakt-mahoz workspaces
malakt-mahoz people
malakt-mahoz tasks --workspace <ID> --query q7xk2mvp --all
malakt-mahoz task <ID>
malakt-mahoz call create_task '{"title":"r9tn4hce","due":"2026-12-01"}'
malakt-mahoz call add_comment '{"task_id":"<ID>","body":"k3vb8wza"}'
```
