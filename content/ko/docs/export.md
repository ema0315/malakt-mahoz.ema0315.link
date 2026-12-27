# 내보내기 형식

![](images/export-button-2x.webp)

```
manifest.json               형식 이름, 버전, 건수
data/workspaces.json
data/people.json
data/tasks.json
data/comments.json
data/changes.json
data/task_defaults.json     워크스페이스별 새 작업의 기본값
data/attachments.json       첨부 파일의 이름과 크기
data/repeats.json           작업의 반복과 AI 지시
data/schedules.json         예약 작업의 템플릿과 다음 시각
data/catch_rules.json       외부 알림 규칙
data/schedule_files.json    템플릿의 첨부 파일 이름. 내용은 files/에 저장
data/routines.json          bot의 루틴. bot, 시각, 지시, 다음 시각
data/work_logs.json         뽀모도로로 잰 작업
data/artifacts.json         아티팩트의 제목과 내용
data/import_origins.json    중복 확인용, 가져온 작업의 출처
files/<SHA-256>             첨부 파일의 내용. 같은 내용은 하나만 저장
```

| 규칙 | 상세 |
| --- | --- |
| 파일 이름 | ASCII |
| 텍스트 | BOM 없는 UTF-8 JSON. 문자열은 NFC, 줄 바꿈은 LF입니다. |
| 읽기 | BOM, CRLF, NFD도 받아들여 정규화합니다. |
| 가져오기 | 트랜잭션 하나로 실행하며, 실패하면 가져오기 전 상태로 돌아갑니다. 첨부 파일은 해시와 크기가 일치하는 것만 가져옵니다. |
| 대상 외 | 알림, 완료 티켓, 반복의 AI 대기열, 외부 알림 대기열, [CalDAV](caldav.md) 계정과 동기화 기록 |
