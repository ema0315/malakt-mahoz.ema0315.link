# アーティファクト

bot か自分で作る 1 枚のページです。

開いているページは `Ctrl/⌘ + E` で編集し、`Ctrl/⌘ + S` で保存します。

| 種類 | 内容 |
| --- | --- |
| HTML | 1 つで完結するページ。CSS、JavaScript、localStorage を使えます。 |
| Markdown | 表とチェックリストに対応した GFM。アプリのテーマに合わせてライトかダークで表示します。 |
| 組み合わせ | ほかのアーティファクトを部品として並べるページ |

説明とコメントでは、`malakt-mahoz://artifact/<ID>` でアーティファクトにリンクできます。

## 保存

1 つ 4 MB までです。保存するたびに履歴のバージョンが 1 つ増えます。アーティファクトを削除するとバージョンも消え、`Ctrl/⌘ + Z` で戻ります。タスクを削除すると、そのアーティファクトも削除されます。

## ページの隔離

ページはそれぞれ別のオリジン `artifact://a<ID>/` で開きます。

| 項目 | 動作 |
| --- | --- |
| ストレージ | localStorage を含むストレージはアーティファクトごとに分かれます。 |
| 削除したアーティファクト | ストレージは残ります。元に戻すと、同じストレージで開きます。 |
| 外部のファイル | cdnjs.cloudflare.com、cdn.jsdelivr.net、unpkg.com のスクリプト、スタイル、フォントを読み込めます。画像はページに埋め込んでください。 |
| `fetch` | 外部の `http` と `https` の API に送れます。アーティファクトと送り先ごとに許可が必要です。アプリのロックの解除も必要です。 |

## タスクのデータの参照

HTML のページの JavaScript から、アプリのデータを参照できます。`window.malakt.call(name, args)` に、`list_` か `get_` で始まる[ツール](https://github.com/ema0315/malakt-mahoz/blob/main/docs/api.md)の名前を渡すと、結果の JSON の Promise を返します。開くたびに現在のデータを読むため、数字は常に最新です。

```html
<ul id="list"></ul>
<script type="module">
  const { tasks } = await window.malakt.call("list_tasks", { include_done: true });
  list.innerHTML = tasks.map((t) => `<li>${t.title} ${t.status}</li>`).join("");
</script>
```

| 項目 | 動作 |
| --- | --- |
| ツール | アプリのデータを参照するツールを使えます。アプリ内 AI 専用のシェル、GitHub、Slack のツールは対象外です。 |
| ロック | アプリのロックの解除が必要です。 |
| 範囲 | アーティファクトのページ自体のスクリプト |
