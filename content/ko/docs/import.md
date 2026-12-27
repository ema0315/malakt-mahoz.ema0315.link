# 가져오기

Notion, Redmine, Backlog, ClickUp의 내보내기 파일과 Slack의 리마인더, Slack 목록을 가져옵니다. [Notion](notion.md), [Redmine](redmine.md), [Backlog](backlog.md), [ClickUp](clickup.md), [Slack 목록](slack.md)은 동기화도 할 수 있습니다.

## 동작

목록 위의 가져오기 버튼은 형식을 내용으로 판별합니다. 이 앱에서 내보낸 zip을 선택하면 그 데이터를 복원합니다.

`import_tasks` 도구의 `source`는 `file`, `slack_reminders`, `slack_list` 중 하나입니다.

![](images/import-file-2x.webp)

한 번의 가져오기는 `Ctrl/⌘ + Z`로 한꺼번에 되돌릴 수 있습니다.

## 가져올 곳

| 서비스 | 내보내기 | 원본 ID | URL |
| --- | --- | --- | --- |
| Notion | 데이터베이스의 "…" 메뉴 "내보내기"에서 "Markdown & CSV"를 선택한 zip | 페이지 ID | `https://www.notion.so/<ID>` |
| Redmine | 일감 목록 CSV. 설명과 최신 노트를 포함합니다. | 일감 번호 | 서버 URL이 있으면 `…/issues/<번호>` |
| Backlog | 검색 결과의 "…" 메뉴 CSV | 과제 키 | 서버 URL이 있으면 `…/view/<키>` |
| ClickUp | 목록이나 표의 "…" 메뉴 "Export". 전체 열의 CSV | 작업 ID | `https://app.clickup.com/t/<ID>` |
| Slack 리마인더 | Slack CLI의 `reminders.list`로 읽습니다. | 리마인더 ID | 없음 |
| Slack 목록 | 목록 URL을 입력하고 `slackLists.items.list`로 읽습니다. | 항목 ID | 목록 URL에 `?record_id=<ID>`를 붙인 것 |

| 항목 | 동작 |
| --- | --- |
| 대상 | 제목, 설명, 상태, 우선순위, 담당자, 시작, 기한, 진행률, 상위, 라벨, URL, 댓글. 트래커, 종류, 태그는 라벨이 됩니다. |
| 상태와 우선순위 | 영어와 일본어의 표준 이름으로 대조합니다. 알 수 없는 상태는 "시작 전", 알 수 없는 우선순위는 "없음"이 됩니다. |
| 담당자 | 워크스페이스의 담당자와 이름으로 대조하며 없으면 추가합니다. |
| 댓글 | 일치하는 담당자의 댓글이 됩니다. 일치하지 않으면 본문 앞에 이름을 넣습니다. |
| 문자 인코딩 | UTF-8, UTF-16, CP932의 Shift_JIS, EUC-JP |
| Notion | `A → B` 범위는 시작과 기한이 됩니다. zip 안의 Markdown 페이지는 설명이 됩니다. |

## 중복과 오류

가져온 작업은 원본 ID를 보존합니다. 다시 가져오면 이미 가져온 것으로 셉니다. 삭제한 작업은 다시 가져올 수 있습니다. zip에 들어 있지 않은 Notion CSV에서는 행의 내용으로 ID를 만들기 때문에 바꾼 행은 새 작업이 됩니다. 원본 ID는 내보내기 zip의 `data/import_origins.json`에도 들어가므로 다른 기기에서도 중복을 감지할 수 있습니다. 날짜나 진행률이 잘못됐거나 제목이 비어 있는 것처럼 읽을 수 없는 행이 있으면 해당 행을 모두 표시합니다.

## Slack

[Slack 링크](ai.md)와 같은 설정의 Slack CLI가 필요합니다.

리마인더에는 `reminders:read`가 필요합니다. Slack 목록에는 `lists:read`와, 담당자 이름을 위한 `users:read`가 필요하며 유료 요금제에서만 사용할 수 있습니다.
