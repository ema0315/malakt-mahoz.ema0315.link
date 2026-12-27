# 프로필

모든 데이터는 프로필마다 따로입니다.

다른 프로필을 열어도 bot과 실행 중인 처리는 계속됩니다.

삭제할 수 있는 것은 추가한 프로필 중 현재 프로필이 아닌 것입니다. 프로필을 삭제하면 그 데이터도 모두 삭제됩니다.

**※이 작업을 실행하면 되돌릴 수 없습니다.**

## 저장 위치

| 항목 | 위치 |
| --- | --- |
| 프로필 목록 | OS 데이터 폴더의 `malakt-mahoz/profiles.json` |
| 기본 데이터 | `malakt-mahoz/data.sqlite3` |
| 다른 프로필 | `malakt-mahoz/profiles/<ID>/data.sqlite3`. 첨부 파일과 브라우저 데이터도 같은 위치에 둡니다. |
| API 키와 토큰 | OS 키체인. 기본은 `malakt-mahoz`, 나머지는 `malakt-mahoz.<ID>`입니다. |

## 명령줄

| 항목 | 동작 |
| --- | --- |
| 실행 | `malakt-mahoz --profile <ID>`. `malakt-mahoz --profile <ID> mcp`처럼 명령에도 지정할 수 있습니다. |
| 앱 내 터미널 | 거기서 동작하는 에이전트의 MCP는 창의 프로필을 사용합니다. |
| MCP 설정 | 복사하는 등록 명령과 `mcp config`의 출력에 `MALAKT_MAHOZ_PROFILE`이 들어갑니다. |
| 우선순위 | 앱 내 터미널에서 물려받은 `MALAKT_MAHOZ_DB`보다 `--profile`을 우선합니다. |
| 데이터 위치 | `MALAKT_MAHOZ_DATA`로 모든 프로필의 상위 폴더를 바꿀 수 있습니다. |
