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
| ストレージ | localStorage を含むストレージはアーティファクトごとに分かれ、ほかのアーティファクトや Web ページからは読めません。 |
| 削除したアーティファクト | ストレージは残ります。元に戻すと、同じストレージで開きます。 |
| ファイル | ページはデータベースから読み込むため、端末のファイルは読めません。 |
| 外部のファイル | cdnjs.cloudflare.com、cdn.jsdelivr.net、unpkg.com のスクリプト、スタイル、フォントだけを読み込めます。外部の画像とフォームの送信は使えません。 |
| `fetch` | 外部の `http` と `https` の API に送れます。アーティファクトと送り先ごとに許可が必要です。CORS の制限はなく、リダイレクトには従いません。ロック中は送りません。 |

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
| 参照だけ | 編集のツール、端末のファイルを使うツール、アプリ内 AI 専用のシェル、GitHub、Slack のツールは、理由を付けて拒否します。 |
| ロック | アプリのロック中は何も参照できません。 |
| 範囲 | アーティファクトのページだけです。Web ページと、ページ内の `iframe` からは呼び出せません。 |
