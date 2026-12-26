# エクスポートの形式

![](images/export-button-2x.webp)

zip の内容はどの OS でも同じです。

```
manifest.json               形式の名前、バージョン、件数
data/workspaces.json
data/people.json
data/tasks.json
data/comments.json
data/changes.json
data/task_defaults.json     ワークスペースごとの新しいタスクの既定値
data/attachments.json       添付ファイルの名前とサイズ
data/repeats.json           タスクの繰り返しと AI への指示
data/schedules.json         定時タスクのテンプレートと次回の時刻
data/schedule_files.json    テンプレートの添付ファイル名。内容は files/ に保存
data/routines.json          bot のルーティン。bot、時刻、指示、次回の時刻
data/work_logs.json         ポモドーロで計測した作業
data/artifacts.json         アーティファクトのタイトルと内容
data/import_origins.json    重複を確認するための、取り込んだタスクの取り込み元
files/<SHA-256>             添付ファイルの内容。同じ内容は 1 つだけ保存
```

| 規則 | 詳細 |
| --- | --- |
| ファイル名 | ASCII だけです。文字コード、予約名、区切り文字の問題を避けるため、タイトルや名前をファイル名に使いません。 |
| テキスト | BOM なしの UTF-8 の JSON。文字列は NFC、改行は LF です。 |
| 読み込み | BOM、CRLF、NFD も受け付け、正規化します。NFD は macOS のファイル名で使われる、文字を分解した形です。 |
| インポート | 1 つのトランザクションで行い、失敗した場合は何も変更しません。添付ファイルは、ハッシュとサイズが一致したものだけを取り込みます。 |
| 古いエクスポート | 添付ファイルや既定値に対応する前のエクスポートも取り込めます。 |
| 対象外 | 通知、完了チケット、繰り返しの AI の待ち行列、[CalDAV](caldav.md) のアカウントと同期の記録は端末に残ります。 |
