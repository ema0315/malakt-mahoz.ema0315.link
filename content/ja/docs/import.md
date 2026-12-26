# 取り込み

Notion、Redmine、Backlog、ClickUp のエクスポートと、Slack のリマインダー、Slack リストを取り込みます。[Notion](notion.md)、[Redmine](redmine.md)、[Backlog](backlog.md)、[ClickUp](clickup.md)、[Slack リスト](slack.md)は同期もできます。

## 動作

一覧の上のインポートのボタンでは、形式を内容から判別します。このアプリのエクスポートの zip を選ぶと、そのデータを復元します。

`import_tasks` ツールの `source` は、`file`、`slack_reminders`、`slack_list` のいずれかです。

![](images/import-file-2x.webp)

1 回の取り込みは、`Ctrl/⌘ + Z` でまとめて元に戻せます。

## 取り込み元

| サービス | エクスポート | 取り込み元の ID | URL |
| --- | --- | --- | --- |
| Notion | データベースの「…」メニューの「エクスポート」で「Markdown & CSV」を選んだ zip | ページ ID | `https://www.notion.so/<ID>` |
| Redmine | チケット一覧の CSV。説明と最新の注記を含めます。 | チケット番号 | サーバーの URL があれば `…/issues/<番号>` |
| Backlog | 検索結果の「…」メニューの CSV | 課題キー | サーバーの URL があれば `…/view/<キー>` |
| ClickUp | リストかテーブルの「…」メニューの「Export」。全列の CSV | タスク ID | `https://app.clickup.com/t/<ID>` |
| Slack のリマインダー | Slack CLI の `reminders.list` で読み取ります。 | リマインダー ID | なし |
| Slack リスト | リストの URL を入力し、`slackLists.items.list` で読み取ります。 | 項目 ID | リストの URL に `?record_id=<ID>` を付けたもの |

| 項目 | 動作 |
| --- | --- |
| 対象 | タイトル、説明、状態、優先度、担当者、開始、期限、進捗、親、ラベル、URL、コメント。トラッカー、種別、タグはラベルになります。 |
| 状態と優先度 | 英語と日本語の標準の名前で照合します。不明な状態は「未着手」、不明な優先度は「なし」になります。 |
| 担当者 | ワークスペースの担当者と名前で照合し、いなければ追加します。 |
| コメント | 一致する担当者のコメントになります。一致しない場合は、本文の先頭に名前を入れます。 |
| 文字コード | UTF-8、UTF-16、CP932 の Shift_JIS、EUC-JP |
| Notion | `A → B` の範囲は開始と期限になります。zip 内の Markdown のページは説明になります。 |

## 重複とエラー

取り込んだタスクは取り込み元の ID を保持します。もう一度取り込んでもコピーは増えず、取り込み済みとして数えます。削除したタスクは再び取り込めます。zip に入っていない Notion の CSV では、行の内容から ID を作るため、変更した行は新しいタスクになります。取り込み元の ID はエクスポートの zip の `data/import_origins.json` にも入るため、別の端末でも重複を検出できます。日付や進捗が不正、タイトルが空といった理由で読めない行が 1 つでもあると、何も取り込まず、該当する行をすべて表示します。

## Slack

[Slack のリンク](ai.md)と同じ設定の Slack CLI が必要です。

リマインダーには `reminders:read` が必要です。Slack リストには `lists:read` と、担当者名のための `users:read` が必要で、有料プランでだけ使えます。「後で読む」と保存済みの項目は Slack の To-do に移り、公開された API がないため取り込めません。
