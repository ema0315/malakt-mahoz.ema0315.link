# 시작 프로그램

"설정" › "일반" › "시작 프로그램"에서 설정합니다. 앱은 OS의 다음 위치에 등록합니다.

![](images/startup-setting-2x.webp)

| OS | 등록 위치 |
| --- | --- |
| Windows | 레지스트리 키 `HKCU\Software\Microsoft\Windows\CurrentVersion\Run`의 `Malakt Mahoz` |
| macOS | `~/Library/LaunchAgents/io.github.ema0315.malakt-mahoz.plist`. `open -a`로 `.app`을 엽니다. |
| Linux | `~/.config/autostart/io.github.ema0315.malakt-mahoz.desktop` |

| 항목 | 동작 |
| --- | --- |
| [프로필](profiles.md) | 프로필마다 등록합니다. 기본이 아닌 프로필은 Windows에서는 `Malakt Mahoz <ID>`, macOS와 Linux에서는 `io.github.ema0315.malakt-mahoz.<ID>`로 등록하고 `--profile <ID>`를 붙여 실행합니다. macOS에서는 `open -n`으로 `.app`을 새 프로세스로 엽니다. 프로필을 삭제하면 등록도 삭제됩니다. |
| 상태 | 스위치는 OS의 등록 상태를 따릅니다. 작업 관리자에서 사용 안 함으로 하면 스위치도 꺼집니다. |
| 앱 이동 | 새 위치에서 한 번 실행하면 다시 등록합니다. |
| macOS | 먼저 앱을 "응용 프로그램"으로 옮겨 주세요. |
