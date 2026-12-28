# TUI

`malakt`를 사용하면 어느 터미널에서든 작업, bot, 셸을 패널에 표시할 수 있습니다. 데이터는 앱과 공유합니다.

![](images/tui-panes.webp)

| 명령 | 동작 |
| --- | --- |
| `malakt` | 화면을 엽니다. |
| `malakt add <제목>` | 작업을 추가합니다. `--workspace`에는 이름이나 ID를 지정합니다. |
| `malakt prefix <키>` | `malakt prefix ctrl+g`처럼 접두 키를 바꿉니다. |
| `malakt stop` | 백그라운드 프로세스를 종료합니다. |
| `malakt update` | 최신 버전으로 업데이트합니다. 먼저 앱을 닫습니다. |

`--profile <ID>`로 프로필을 고를 수 있습니다.

## 키

접두 키에 이어서 누릅니다. 기본값은 `Ctrl + B`입니다. `?`로 목록을 표시합니다. 접두 키를 두 번 누르면 그 키를 셸에 보냅니다.

| 키 | 동작 |
| --- | --- |
| `v` | 오른쪽으로 분할합니다. |
| `Space` | 패널에 표시할 내용을 고릅니다. |
| `s` | 메뉴 표시를 전환합니다. |
| `Ctrl + L` | 잠급니다. |
| `q` | 화면을 닫습니다. 접두 키 없이 `Ctrl + Q`로도 닫습니다. |

화면을 닫아도 bot과 셸은 계속 동작합니다. 다시 `malakt`를 실행하면 이어서 표시합니다.

![](images/tui-home.webp)

![](images/tui-task.webp)

## 앱과의 관계

앱이 종료된 동안에는 반복, 예약 작업, 기한 알림, 매일 말 걸기, 정기 확인을 TUI가 실행합니다. [루틴](routine.md)은 앱을 열었을 때 실행합니다.

## WSL

WSL의 `malakt`는 Windows의 `malakt.exe`를 실행해 Windows 앱의 데이터를 사용합니다.
