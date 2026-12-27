# 아티팩트

bot이나 내가 만드는 한 장짜리 페이지입니다.

열려 있는 페이지는 `Ctrl/⌘ + E`로 편집하고 `Ctrl/⌘ + S`로 저장합니다.

| 종류 | 내용 |
| --- | --- |
| HTML | 하나로 완결되는 페이지. CSS, JavaScript, localStorage를 사용할 수 있습니다. |
| Markdown | 표와 체크리스트를 지원하는 GFM. 앱 테마에 맞춰 밝게나 어둡게 표시합니다. |
| 조합 | 다른 아티팩트를 부품으로 배치하는 페이지 |

설명과 댓글에서는 `malakt-mahoz://artifact/<ID>`로 아티팩트에 링크할 수 있습니다.

## 저장

하나당 4 MB까지입니다. 저장할 때마다 기록의 버전이 하나 늘어납니다. 아티팩트를 삭제하면 버전도 사라지며 `Ctrl/⌘ + Z`로 되돌립니다. 작업을 삭제하면 그 아티팩트도 삭제됩니다.

## 페이지 격리

페이지는 각각 다른 오리진 `artifact://a<ID>/`에서 열립니다.

| 항목 | 동작 |
| --- | --- |
| 저장소 | localStorage를 포함한 저장소는 아티팩트마다 분리됩니다. |
| 삭제한 아티팩트 | 저장소는 남습니다. 되돌리면 같은 저장소로 열립니다. |
| 외부 파일 | cdnjs.cloudflare.com, cdn.jsdelivr.net, unpkg.com의 스크립트, 스타일, 글꼴을 불러올 수 있습니다. 이미지는 페이지에 포함해 주세요. |
| `fetch` | 외부의 `http`와 `https` API로 보낼 수 있습니다. 아티팩트와 대상마다 허용이 필요합니다. 앱 잠금 해제도 필요합니다. |

## 작업 데이터 조회

HTML 페이지의 JavaScript에서 앱 데이터를 조회할 수 있습니다. `window.malakt.call(name, args)`에 `list_`나 `get_`으로 시작하는 [도구](https://github.com/ema0315/malakt-mahoz/blob/main/docs/api.md) 이름을 넘기면 결과 JSON의 Promise를 반환합니다. 열 때마다 현재 데이터를 읽습니다.

```html
<ul id="list"></ul>
<script type="module">
  const { tasks } = await window.malakt.call("list_tasks", { include_done: true });
  list.innerHTML = tasks.map((t) => `<li>${t.title} ${t.status}</li>`).join("");
</script>
```

| 항목 | 동작 |
| --- | --- |
| 도구 | 앱 데이터를 조회하는 도구를 사용할 수 있습니다. 앱 내 AI 전용 셸, GitHub, Slack 도구는 대상이 아닙니다. |
| 잠금 | 앱 잠금 해제가 필요합니다. |
| 범위 | 아티팩트 페이지 자체의 스크립트 |
