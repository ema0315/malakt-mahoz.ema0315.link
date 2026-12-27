# Artifact

由 bot 或自己製作的單頁。

開啟的頁面用 `Ctrl/⌘ + E` 編輯，用 `Ctrl/⌘ + S` 儲存。

| 類型 | 內容 |
| --- | --- |
| HTML | 單個檔案即完整的頁面。可使用 CSS、JavaScript、localStorage。 |
| Markdown | 支援表格和清單的 GFM。按應用程式主題以淺色或深色顯示。 |
| 組合 | 把其他 Artifact 作為部件排列的頁面 |

在說明和評論中可以用 `malakt-mahoz://artifact/<ID>` 連結 Artifact。

## 儲存

每個最大 4 MB。每次儲存增加一個歷史版本。刪除 Artifact 時版本也一併刪除，按 `Ctrl/⌘ + Z` 恢復。刪除任務時，其 Artifact 也會刪除。

## 頁面隔離

每個頁面在獨立的來源 `artifact://a<ID>/` 中開啟。

| 項目 | 行為 |
| --- | --- |
| 儲存 | 包括 localStorage 在內的儲存按 Artifact 分開。 |
| 已刪除的 Artifact | 儲存保留。復原刪除後用同一儲存開啟。 |
| 外部檔案 | 可以載入 cdnjs.cloudflare.com、cdn.jsdelivr.net、unpkg.com 的指令碼、樣式和字型。圖片請嵌入頁面。 |
| `fetch` | 可以傳送到外部的 `http` 和 `https` API。每個 Artifact 和目標都需要授權。還需要應用程式處於解鎖狀態。 |

## 讀取任務資料

HTML 頁面的 JavaScript 可以讀取應用程式資料。向 `window.malakt.call(name, args)` 傳入以 `list_` 或 `get_` 開頭的[工具](https://github.com/ema0315/malakt-mahoz/blob/main/docs/api.md)名稱，返回結果 JSON 的 Promise。每次開啟時讀取當前資料。

```html
<ul id="list"></ul>
<script type="module">
  const { tasks } = await window.malakt.call("list_tasks", { include_done: true });
  list.innerHTML = tasks.map((t) => `<li>${t.title} ${t.status}</li>`).join("");
</script>
```

| 項目 | 行為 |
| --- | --- |
| 工具 | 可以使用讀取應用程式資料的工具。應用程式內 AI 專用的 Shell、GitHub、Slack 工具不在範圍內。 |
| 鎖定 | 需要應用程式處於解鎖狀態。 |
| 範圍 | Artifact 頁面自身的指令碼 |
