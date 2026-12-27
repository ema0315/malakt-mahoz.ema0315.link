# 플러그인

플러그인을 사용하면 작업과 워크스페이스의 오른쪽 클릭 메뉴 명령, 플러그인 설정, 작업 상세의 항목, 작업 목록의 열, 앱 내 AI와 MCP의 도구를 추가할 수 있습니다. 플러그인은 [Extism](https://extism.org/)에서 동작하는 [WebAssembly](https://webassembly.org/)입니다. MCP나 앱 내 AI와 같은 [도구](https://github.com/ema0315/malakt-mahoz/blob/main/docs/api.md)로 앱을 조작합니다.

![](images/plugins-task-menu-2x.webp)

## 두는 곳

플러그인 하나마다 `plugin.toml`과 WASM 파일을 넣은 폴더 하나를 플러그인용 폴더 바로 아래에 둡니다.

| 폴더 | 설정 |
| --- | --- |
| 기본 `~/.malakt-mahoz/plugins` | "설정" › "플러그인"에서 끌 수 있습니다. |
| 설정에서 추가한 폴더 | "설정" › "플러그인"의 "폴더 추가" |
| `MALAKT_MAHOZ_PLUGINS` | OS의 경로 구분 문자로 여러 폴더를 지정합니다. macOS와 Linux는 `:`, Windows는 `;`입니다. |

폴더는 표의 순서로 불러옵니다. 같은 ID의 플러그인이 여러 개면 처음 찾은 것을 사용합니다.

```
~/.malakt-mahoz/plugins/
  task-markdown/
    plugin.toml
    plugin.wasm
```

![](images/plugins-settings-2x.webp)

## 사용 설정

찾은 플러그인은 처음에는 꺼져 있습니다. "설정" › "플러그인"에서 켭니다.

![](images/plugins-approve-2x.webp)

그 뒤 `plugin.toml`이나 WASM이 바뀌면 "변경됨"으로 표시하며 다시 켤 때까지 꺼집니다.

## URL에서 추가

"설정" › "플러그인" › "URL에서 추가"로 추가합니다. 추가한 직후에는 꺼져 있습니다. 저장한 뒤에는 오프라인에서도 동작합니다.

| 출처 | URL | 버전 |
| --- | --- | --- |
| gist | gist 페이지나 raw URL | 40자 리비전 |
| GitHub | 리포지토리, 폴더, 파일, 태그 페이지의 URL | 태그, 커밋, 브랜치 |
| 다른 사이트 | 파일 하나짜리 플러그인의 URL | 파일의 SHA-256 |

버전을 비우면 최신을 가져옵니다. 지정하면 업데이트할 때도 같은 버전을 가져옵니다. 다른 버전으로 바꾸려면 같은 URL과 새 버전으로 다시 추가합니다.

업데이트는 목록의 업데이트 버튼을 눌렀을 때 실행합니다.

URL과 리디렉션 대상은 https를 사용해 주세요. 상한은 파일 하나 32 MB, 합계 48 MB입니다. 저장한 뒤에 파일이 바뀌면 "변경됨"으로 표시하며, 켜려면 업데이트로 다시 가져와야 합니다.

## 파일 하나짜리 플러그인

`plugin.toml`에 내용까지 쓰면 gist 파일 하나만으로 공개할 수 있습니다. gist의 파일 이름은 자유입니다. `.toml` 파일이 여러 개인 gist에서는 `plugin.toml`을 사용합니다.

| 내용 | 쓰는 방법 |
| --- | --- |
| WASM | `wasm_base64 = "<base64>"` |
| 배경과 알림음 | `[[styles]]`와 `[[sounds]]`의 `file`과 `data = "<base64>"` |
| 번역 | `[[languages]]`의 `table` |

```toml
id = "q7xk2mvp"
name = "t4hz9w"
version = "1.0.0"
api = 1
permissions = ["read"]
wasm_base64 = "AGFzbQEAAAA…"

[[commands]]
id = "k3vn8rtc"
title = "h3nd8wzr"
on = "task"
```

## plugin.toml

```toml
id = "task-markdown"          # 소문자 영문, 숫자, -로 64자까지. 승인은 이 ID를 대상으로 한다
name = "Markdown으로 복사"     # 1~60자
version = "1.0.0"
api = 1                       # API 버전. 현재는 1
description = "작업과 하위 작업을 Markdown 체크리스트로 복사"
permissions = ["read"]        # read, write
wasm = "plugin.wasm"          # plugin.toml과 같은 폴더의 파일. 생략하면 plugin.wasm

[[commands]]
id = "copy"                   # 소문자 영문, 숫자, -
title = "Markdown으로 복사"    # 메뉴에 표시하는 이름
on = "task"                   # task나 workspace의 오른쪽 클릭 메뉴

[[settings]]                  # 플러그인 설정의 손잡이 버튼으로 편집하는 항목
id = "due"                    # 소문자 영문, 숫자, -
title = "기한 포함"
type = "toggle"               # toggle, 1000자까지의 text, options에서 고르는 select
default = true                # 생략하면 꺼짐, 빈 값 또는 첫 번째 선택지

[[settings]]
id = "bar"
title = "진행률 기호"
type = "select"
options = ["■□", "●○"]

[[fields]]                    # 작업 상세의 설명 아래 항목
id = "progress"
title = "하위 작업 진행률"

[[columns]]                   # 작업 표 오른쪽에 추가하는 열
id = "subtasks"
title = "하위 작업"

[[tools]]                     # 앱 내 AI와 MCP의 도구
name = "checklist"            # 소문자 영문, 숫자, _. <플러그인 ID>__<이름>으로 표시
description = "작업과 하위 작업을 Markdown 체크리스트로 만든다"
[tools.input]                 # type = "object"인 인수의 JSON Schema. 생략하면 인수 없음
type = "object"
required = ["task_id"]
[tools.input.properties.task_id]
type = "string"
```

키는 위의 것만 사용합니다. 알 수 없는 키가 있으면 "설정" › "플러그인"에 파일 이름과 해당 항목을 표시합니다.

| 권한 | 도구 |
| --- | --- |
| `read` | 이름이 `list_`나 `get_`으로 시작하는 도구 |
| `write` | 만들기, 편집, 삭제와 나머지 도구 |

플러그인은 권한이 있는 도구, 시계, 난수를 사용할 수 있습니다. 기기의 파일을 읽는 `add_attachment`와 `add_schedule_attachment`, 앱 내 AI 전용 셸, GitHub, Slack 도구는 대상이 아닙니다.

## 표시 언어

언어 플러그인에 필요한 것은 번역 파일뿐입니다. 다음 명령으로 만듭니다.

```sh
malakt-mahoz language fr Français ~/.malakt-mahoz/plugins
```

만들어진 `language-fr` 폴더에 `plugin.toml`과 `words.tsv`가 들어갑니다. 텍스트 편집기나 스프레드시트 앱에서 `words.tsv`의 세 번째 열에 번역을 입력합니다.

| 열 | 내용 |
| --- | --- |
| 1 | 원문 |
| 2 | 영어 |
| 3 | 번역. 빈 행은 영어로 표시합니다. |

`{name}` 같은 중괄호 이름은 번역에도 남깁니다. `{n|task|tasks}`는 수가 1일 때 앞의 말, 그 밖에는 뒤의 말을 표시합니다. 파일은 탭으로 구분한 UTF-8로 저장합니다.

```toml
[[languages]]
id = "fr"                     # fr이나 pt-br 같은 소문자 언어 코드
title = "Français"            # 언어 목록에 표시하는 이름
file = "words.tsv"
```

파일 하나로 공개할 때는 `file`을 `table`로 바꾸고 따옴표 세 개 사이에 `words.tsv`의 행을 붙여 넣습니다.

```toml
[[languages]]
id = "fr"
title = "Français"
table = '''
<words.tsv의 행>
'''
```

번역은 글자로 표시합니다. 다음 중 하나가 들어 있는 파일은 행 번호와 이유를 오류로 표시합니다.

- 제어 문자
- 이스케이프 시퀀스
- 보이지 않는 문자
- 글 방향을 바꾸는 문자
- 추가한 링크
- 추가한 HTML 기호
- 바뀐 중괄호 이름
- 너무 긴 번역
- 4 MB를 넘는 파일
- 심볼릭 링크

확인 문구와 버튼, 삭제·권한·잠금·로그인 문구는 영어 그대로 표시합니다. AI와 MCP에 전달하는 문장도 영어 그대로입니다.

## 설정

`plugin.toml`에 `[[settings]]`를 쓰면 플러그인 설정 화면이 생깁니다. 값은 `plugins.values.<id>`에 저장합니다.

모든 함수의 입력에는 `settings`가 들어가며 항목의 ID와 값이 대응합니다. 저장하지 않은 항목에는 `default`가 들어갑니다.

## 함수 사양

WASM은 사용하는 함수를 내보냅니다. 입력과 출력은 JSON입니다. 출력에 알 수 없는 키가 있으면 오류가 됩니다.

| 함수 | 호출 시점 | 입력 | 출력 |
| --- | --- | --- | --- |
| `command` | 오른쪽 클릭 명령을 눌렀을 때 | `on = "task"`에서는 `{"command": "<명령 ID>", "task_id": "…", "settings": {…}}`, `on = "workspace"`에서는 `workspace_id` | `{"notice": "화면에 표시할 글", "copy": "클립보드에 넣을 글"}`. 둘 다 생략할 수 있으며 빈 출력도 됩니다. |
| `field` | 상세를 열었을 때, 데이터가 바뀌었을 때 | `{"field": "<항목 ID>", "task_id": "…", "settings": {…}}` | `{"markdown": "항목에 표시할 Markdown"}`. `null`이나 빈 값이면 항목을 숨깁니다. |
| `column` | 목록을 표시했을 때, 목록이나 데이터가 바뀌었을 때 | 표시 중인 작업에 대해 `{"column": "<열 ID>", "task_ids": ["…"], "settings": {…}}` | `{"values": {"<작업 ID>": "200자까지의 셀 글"}}`. 포함되지 않은 작업의 셀은 비게 됩니다. |
| `tool` | AI나 MCP가 도구를 호출했을 때 | `{"tool": "<도구 이름>", "args": {…}, "settings": {…}}` | 도구 결과로 돌려줄 글. 보통은 JSON입니다. 비어 있으면 `{}`로 처리합니다. |

항목과 열은 그릴 때마다 다시 만들기 때문에 `write`가 있어도 조회 도구만 호출할 수 있습니다.

앱 조작에는 네임스페이스 `extism:host/user`의 호스트 함수 `call_tool`을 사용합니다. 입력은 `{"name": "get_task", "args": {"id": "…"}}`, 응답은 `{"ok": <도구 결과>}`나 `{"error": "<글>"}`입니다.

`malakt-mahoz api`는 도구의 이름과 인수를 출력합니다. 편집 호출은 각각 `Ctrl/⌘ + Z`의 조작 하나가 되며 변경 기록에 플러그인 이름이 남습니다.

호출 한 번에 쓸 수 있는 것은 5초와 64 MiB까지입니다. `call_tool`을 기다리는 시간은 5초에 넣지 않습니다.

## 빌드

Extism PDK가 있는 언어로 만들 수 있습니다. 예제는 Rust로 만든 [examples/plugins/task-markdown](https://github.com/ema0315/malakt-mahoz/tree/main/examples/plugins/task-markdown)입니다.

```sh
mise run plugin-example     # 예제를 빌드해 plugin.wasm을 다시 만든다
```

| 언어 | PDK | 빌드 |
| --- | --- | --- |
| Rust | [extism-pdk](https://github.com/extism/rust-pdk) | `cargo build --target wasm32-unknown-unknown` |
| Go | [go-pdk](https://github.com/extism/go-pdk) | [TinyGo](https://tinygo.org/)의 `tinygo build -target wasip1 -buildmode=c-shared`. Go 1.24 이상에서는 `GOOS=wasip1 go build -buildmode=c-shared`로도 빌드할 수 있지만 파일이 커집니다. |
| JavaScript | [js-pdk](https://github.com/extism/js-pdk) | `extism-js` |
| 기타 | Zig, C, AssemblyScript, .NET, Haskell | 각 PDK의 절차 |

## 플러그인 도구

사용 중인 플러그인의 `[[tools]]`는 앱 내 AI와 MCP의 `tools/list`에 `<플러그인 ID>__<이름>`으로 표시됩니다. 설명 앞에는 플러그인 이름이 들어갑니다. 호출하면 `tool` 함수를 실행하고 그 출력이 결과가 됩니다. 플러그인에서 호출하는 도구는 플러그인의 권한을 따릅니다.

매일 말 걸기 같은 조회 전용 실행과 읽기 전용 MCP 연결에서는 `write`가 없는 플러그인의 도구만 사용할 수 있습니다.
