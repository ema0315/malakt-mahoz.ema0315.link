# Malakt Mahoz

[![CI](https://github.com/ema0315/malakt-mahoz/actions/workflows/ci.yml/badge.svg?branch=main)](https://github.com/ema0315/malakt-mahoz/actions/workflows/ci.yml)
[![Release](https://img.shields.io/github/v/release/ema0315/malakt-mahoz)](https://github.com/ema0315/malakt-mahoz/releases/latest)
[![License](https://img.shields.io/github/license/ema0315/malakt-mahoz)](https://github.com/ema0315/malakt-mahoz/blob/main/LICENSE)
![Platform](https://img.shields.io/badge/platform-macOS%20%7C%20Windows%20%7C%20Linux-blue)

AI 시대의 작업 관리 도구

<picture><source media="(prefers-color-scheme: dark)" srcset="docs/images/list-dark.webp"><img alt="작업 목록" src="docs/images/list-light.webp"></picture>

<table>
<tr><td><img alt="터미널 패널" src="docs/images/tui-panes.webp"></td><td><picture><source media="(prefers-color-scheme: dark)" srcset="docs/images/home-dark.webp"><img alt="홈" src="docs/images/home-light.webp"></picture></td></tr>
<tr><td><img alt="터미널 작업" src="docs/images/tui-task.webp"></td><td><picture><source media="(prefers-color-scheme: dark)" srcset="docs/images/detail-dark.webp"><img alt="작업 상세" src="docs/images/detail-light.webp"></picture></td></tr>
<tr><td><picture><source media="(prefers-color-scheme: dark)" srcset="docs/images/date-dark.webp"><img alt="날짜 입력" src="docs/images/date-light.webp"></picture></td><td><picture><source media="(prefers-color-scheme: dark)" srcset="docs/images/panes-dark.webp"><img alt="패널" src="docs/images/panes-light.webp"></picture></td></tr>
<tr><td><img alt="터미널 홈" src="docs/images/tui-home.webp"></td><td><picture><source media="(prefers-color-scheme: dark)" srcset="docs/images/stats-dark.webp"><img alt="통계" src="docs/images/stats-light.webp"></picture></td></tr>
<tr><td><picture><source media="(prefers-color-scheme: dark)" srcset="docs/images/ai-dark.webp"><img alt="bot과 터미널" src="docs/images/ai-light.webp"></picture></td><td><picture><source media="(prefers-color-scheme: dark)" srcset="docs/images/settings-dark.webp"><img alt="설정" src="docs/images/settings-light.webp"></picture></td></tr>
<tr><td align="center"><picture><source media="(prefers-color-scheme: dark)" srcset="docs/images/pomodoro-dark.webp"><img alt="뽀모도로" src="docs/images/pomodoro-light.webp" width="320"></picture></td></tr>
</table>

## 기능

### 작업

| 기능 | 개요 |
| --- | --- |
| [워크스페이스](docs/workspaces.md) | 중첩할 수 있습니다. 워크스페이스에 넣지 않는 작업도 만들 수 있습니다. |
| [작업](docs/tasks.md) | 상태, 우선순위, URL, 시작과 기한, 진행률, 라벨, 하위 작업, Markdown 설명, 변경 기록. 날짜는 "내일"이나 "11/27 14시"처럼 입력할 수 있습니다. |
| [예상 공수](docs/timing.md) | "하루 3시간" 같은 예상 공수와 소요 시간 통계. |
| [담당자](docs/tasks.md#담당자) | 이름만으로 등록할 수 있습니다. RACI 역할과 한 사람씩 완료하는 방식을 지원합니다. |
| [댓글](docs/comments.md) | Markdown, 고정, 멘션, 완료 보고, 리뷰 댓글, 첨부. |
| [첨부 파일](docs/tasks.md#첨부-파일) | 파일 하나당 100 MB까지. 넘는 파일은 zip으로 압축합니다. |
| [작업 기본값](docs/workspaces.md#작업-기본값) | 담당자, 기한, 우선순위, 라벨, 설명 템플릿을 워크스페이스마다 설정합니다. |
| [반복](docs/repeat.md) | 매일부터 매년까지의 주기. 다음 회차마다 AI 지시를 실행할 수 있습니다. |
| [예약 작업](docs/schedule.md) | 정해진 시각에 템플릿으로 새 작업을 만듭니다. |
| [완료 티켓](docs/tickets.md) | 명령줄에서 작업을 완료로 표시합니다. |

### 화면

| 기능 | 개요 |
| --- | --- |
| [목록](docs/list.md) | 댓글과 첨부까지 대상인 검색, 필터, 정렬, 일괄 변경. |
| [홈](docs/list.md#홈) | 기한이 30일 이내인 작업과 기한이 지난 작업. |
| [패널](docs/panes.md) | 화면을 분할하고 배치를 프리셋으로 저장합니다. |
| [창](docs/panes.md#창) | `Ctrl/⌘ + Shift + N`으로 엽니다. 어느 창이든 항상 맨 앞에 표시할 수 있습니다. |
| [사용자 지정](docs/customize.md) | 13가지 테마, 레이아웃, 밀도, 배경, 글꼴, 색. |
| [알림](docs/notices.md) | 기한, 완료 보고, 타이머와 뽀모도로의 종료. |
| [뽀모도로](docs/pomodoro.md) | 작업 시간을 작업에 기록하는 작업·휴식 타이머. |
| [타이머](docs/pomodoro.md#타이머-입력) | 카운트다운과 스톱워치. |

### AI

| 기능 | 개요 |
| --- | --- |
| [bot](docs/ai.md) | `Ctrl/⌘ + J`로 엽니다. |
| [루틴](docs/routine.md) | 정해진 시각에 bot이 지시를 실행합니다. |
| [아티팩트](docs/artifacts.md) | bot이 만드는 HTML, Markdown, 조합 형식의 한 장짜리 페이지. |
| [터미널](docs/terminal.md) | 앱 안의 WSL이나 zsh에서 에이전트 CLI를 사용할 수 있습니다. |
| [MCP 서버](docs/mcp.md) | 에이전트마다 발급한 키로 작업 조회와 편집을 허용합니다. |
| [플러그인](docs/plugins.md) | 승인한 권한으로만 동작하는 WASM 플러그인. |

### 동기화

| 기능 | 개요 |
| --- | --- |
| [CalDAV](docs/caldav.md) | 작업의 양방향 동기화. |
| [Notion](docs/notion.md) | 데이터베이스의 양방향 동기화. |
| [Redmine](docs/redmine.md) | 일감의 양방향 동기화. |
| [Backlog](docs/backlog.md) | 과제의 양방향 동기화. |
| [ClickUp](docs/clickup.md) | 목록의 양방향 동기화. |
| [Slack 목록](docs/slack.md) | Slack CLI를 사용하는 목록의 양방향 동기화. |
| [미리 알림](docs/reminders.md) | macOS의 미리 알림과 Windows의 알림. |

### 데이터

| 기능 | 개요 |
| --- | --- |
| [프로필](docs/profiles.md) | 데이터를 완전히 분리해 동시에 사용할 수 있습니다. |
| [잠금](docs/lock.md) | OS 패스키를 이용한 잠금과 조작이 없을 때의 자동 잠금. |
| [내보내기와 가져오기](docs/export.md) | 모든 데이터를 zip 하나로 묶습니다. |
| [다른 도구에서 가져오기](docs/import.md) | Notion, Redmine, Backlog, ClickUp, Slack을 지원합니다. |
| [자동 업데이트](docs/update.md) | GitHub의 새 릴리스로 앱을 교체합니다. |
| [시작 프로그램](docs/startup.md) | 로그인할 때 실행합니다. |

## 설치

동작을 보장하는 버전은 다음과 같습니다. 이전 버전에서도 동작할 수 있습니다.

| OS | 버전 |
| --- | --- |
| macOS | 27.3.1 이상 |
| Windows | Windows 11 26H2 이상 |
| Linux | Ubuntu 26.04 LTS 이상 |

macOS와 Linux에서는 터미널에서 다음 명령을 실행합니다.

```sh
curl -fsSL https://malakt-mahoz.ema0315.link/install.sh | sh
```

Windows에서는 PowerShell에서 다음 명령을 실행합니다.

```powershell
irm https://malakt-mahoz.ema0315.link/install.ps1 | iex
```

Windows에서는 [최신 릴리스](https://github.com/ema0315/malakt-mahoz/releases/latest)의 msi로도 설치할 수 있습니다.

스크립트는 GitHub Releases에서 최신 버전을 다운로드하고, 같은 릴리스의 `SHA256SUMS`와 대조한 뒤 설치합니다. 다시 실행하면 최신 버전으로 교체됩니다. [TUI](docs/tui.md)는 `malakt`로 실행합니다.

| OS | 위치 |
| --- | --- |
| macOS | `/Applications/Malakt Mahoz.app`. 쓸 수 없으면 `~/Applications/Malakt Mahoz.app` |
| Windows | `%LOCALAPPDATA%\Programs\Malakt Mahoz\malakt-mahoz.exe`와 시작 메뉴 바로가기. 폴더는 사용자 PATH에 추가됩니다. |
| Linux | `~/.local/bin/malakt-mahoz`와 앱 메뉴 항목 |

## 빌드

[mise](https://mise.jdx.dev/)를 사용합니다.

```sh
mise install        # Rust 설치
mise run dev        # 개발용으로 실행
mise run start      # 릴리스 빌드 실행
mise run tui        # TUI 실행
mise run build      # target/release/malakt-mahoz 빌드
mise run dist       # 배포용 target/dist/malakt-mahoz 빌드
```

Ubuntu에서는 다음 라이브러리가 필요합니다.

```sh
sudo apt-get install clang pkg-config libxcb1-dev libxkbcommon-dev libxkbcommon-x11-dev \
  libwayland-dev libvulkan-dev libfontconfig-dev libfreetype-dev libssl-dev libasound2-dev libzstd-dev \
  libwebkit2gtk-4.1-dev libgtk-3-dev
```

데이터베이스는 OS 데이터 폴더의 `malakt-mahoz/data.sqlite3`입니다. 다른 프로필은 `malakt-mahoz/profiles/<ID>/`에 있습니다. `MALAKT_MAHOZ_DB`로 위치를 바꿀 수 있습니다.
