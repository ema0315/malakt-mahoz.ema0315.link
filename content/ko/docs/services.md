# 서비스

서비스 목록의 "서비스 추가"로 추가하며 API 형식을 고르고 "이름과 연결 대상"을 입력합니다.

## API 서비스

다음 중 한 API를 지원하는 서비스와 LiteLLM 같은 중계 서버를 사용할 수 있습니다. `https://ij8nrifm.example/v1` 같은 기본 URL을 입력합니다. 키는 생략할 수 있습니다.

| 형식 | 엔드포인트 |
| --- | --- |
| OpenAI | `<기본 URL>/chat/completions` |
| Claude | Messages API의 `<기본 URL>/messages`. 키는 `x-api-key`로 보냅니다. |
| Gemini | `<기본 URL>/models/<모델>:generateContent`. 키는 `x-goog-api-key`로 보냅니다. 기본 URL은 `https://ij8nrifm.example/v1beta` 형식입니다. |

## ACP 에이전트

[Agent Client Protocol](https://agentclientprotocol.com)을 지원하는 에이전트 CLI를 bot의 AI로 쓸 수 있습니다. Claude Code, Codex, Antigravity, GitHub Copilot, Cursor, Grok Build, OpenCode, goose, Qwen Code, pi는 처음부터 목록에 있습니다.

다른 에이전트는 API 형식을 "ACP"로 하고 ACP로 실행하는 명령을 입력합니다. 공백이 있는 인수는 따옴표로 묶습니다.

| 항목 | 동작 |
| --- | --- |
| 통신 | 표준 입출력의 JSON-RPC |
| 계정 | CLI의 로그인을 사용합니다. |
| 셸 | 모델 설정의 "셸". 없으면 "동작"의 "ACP 셸" |
| WSL | 그 배포판의 에이전트를 실행합니다. |
| 허용 | 파일 읽기, 검색, 웹 페이지 가져오기 |
| 거부 | 에이전트 자체의 파일 수정과 명령 실행 |

## 서비스 삭제

서비스를 삭제하면 그 키도 삭제됩니다.

**※이 작업을 실행하면 되돌릴 수 없습니다.**
