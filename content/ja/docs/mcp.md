# MCP サーバー

Claude Code のようなエージェントから、タスク、ワークスペース、担当者、コメントを参照、編集できます。アプリの実行ファイルを `malakt-mahoz mcp` で起動するとサーバーになります。標準入出力か、端末内の [HTTP](#http) で通信します。

## 登録

次のコマンドで Claude Code に 1 回登録すると、どのフォルダーの Claude からも使えます。

```sh
claude mcp add --scope user malakt-mahoz -- /path/to/malakt-mahoz mcp
```

| エージェント | 登録 |
| --- | --- |
| Claude Code | 上のコマンド。フォルダーごとに設定するには、`malakt-mahoz mcp config` の出力を `.mcp.json` に入れるか、`claude --mcp-config <ファイル>` で渡します。 |
| Codex CLI | `codex mcp add malakt-mahoz -- /path/to/malakt-mahoz mcp` |
| Cursor | `malakt-mahoz mcp config` の出力を `~/.cursor/mcp.json` に入れます。 |
| その他 | `mcpServers` を読み取るツールには、`malakt-mahoz mcp config` の出力を渡します。MCP に対応しない場合は[コマンド](#コマンド)を使います。 |

### WSL から Windows のアプリを使う

WSL のエージェントには、Windows の実行ファイルを直接登録します。サーバーは Windows 側で動き、Windows のアプリと同じデータを使います。WSL から `/mnt/c/...` の SQLite ファイルを直接開く使い方には対応しません。

```sh
claude mcp add --scope user malakt-mahoz -- "/mnt/c/<malakt-mahoz.exe のフォルダー>/malakt-mahoz.exe" mcp
```

### アプリのターミナルからの登録

アプリで[ターミナル](terminal.md)を開くと、そのシェルの Claude Code と Cursor に登録します。Codex は、ターミナルのタブの右のプラグのボタンで登録します。

### サーバーの動作期間

サーバーはアプリの起動中だけ動きます。アプリを再起動した後は、エージェントから接続し直してください。Claude Code では `/mcp`、Cursor では設定の MCP の一覧を使います。`malakt-mahoz tasks` のようなコマンドは、アプリが起動していなくても使えます。

### Windows でのコマンドの出力

PowerShell とコマンドプロンプトはアプリの終了を待たないため、次のプロンプトの後に出力が表示されます。ファイルに保存するには `malakt-mahoz.exe mcp config > mcp.json` のようにリダイレクトします。

### アプリのシェルの環境変数

| 変数 | 内容 |
| --- | --- |
| `MALAKT_MAHOZ_BIN` | アプリの実行ファイルのパス |
| `MALAKT_MAHOZ_DB` | データベースのパス |
| `MALAKT_MAHOZ_BOT` | bot の ID。bot が実行するコマンドとエージェントの CLI だけに入ります。 |

`MALAKT_MAHOZ_BOT` がある状態で書いたタスクとコメントは、その bot が書いたものになります。

## ツール

ツールは `api/*.tsp` の TypeSpec で定義しています。`malakt-mahoz api` で JSON を出力できます。詳しくは [API の定義](https://github.com/ema0315/malakt-mahoz/blob/main/docs/api.md)をご覧ください。

| ツール | 動作 |
| --- | --- |
| `list_workspaces`、`list_people` | ワークスペースと担当者 |
| `list_tasks` | ワークスペースと文字列で絞り込んだタスク。文字列はタイトル、説明、ラベル、担当者、URL、コメント、添付ファイル名、アーティファクトのタイトルから検索します。`include_done` で完了と中止も含めます。 |
| `get_task` | 1 件のタスクと、そのコメント、サブタスク、添付ファイル、変更履歴 |
| `create_task`、`update_task`、`move_task`、`delete_task` | 作成、編集、移動、削除。`assignees` で担当者と RACI の役割をまとめて設定します。URL は `urls` で置き換え、`add_urls` で追加、`remove_urls` で削除します。 |
| `set_assignee` | 1 人の役割を設定します。R は実行責任者、A は説明責任者、C は相談先、I は報告先です。いない人は追加します。役割を空にすると担当から外します。 |
| `set_assignee_done` | 1 人の分の完了を設定、解除します。全員の分が完了すると、タスクも完了になります。完了したタスクで解除すると、進行中に戻ります。 |
| `link_task`、`reorder_tasks` | 別のワークスペースへの表示の切り替え、手動の並び順の設定 |
| `add_comment` | 自分としてコメントします。返信とレビューコメントにも対応します。あとで読む人に必要な事実だけを書いてください。 |
| `update_comment`、`delete_comment` | 編集、ピン留め、解決、削除 |
| `add_attachment`、`delete_attachment` | 添付、削除 |
| `issue_ticket`、`revoke_tickets` | 完了チケットの発行、失効 |
| `create_workspace`、`update_workspace`、`delete_workspace` | 作成、名前の変更、移動、並べ替え、削除 |
| `get_workspace_settings`、`update_workspace_settings` | 基準日、新しいタスクの既定値、ターミナルのフォルダー |
| `list_ai_skills`、`create_ai_skill`、`update_ai_skill`、`delete_ai_skill` | 全体とワークスペースの AI のスキル。サーバーは、有効なスキルに従うようエージェントに伝えます。 |
| `list_artifacts`、`get_artifact`、`create_artifact`、`update_artifact`、`delete_artifact` | アーティファクトのページ。`link` を説明やコメントに入れると、ページを開くチップになります。 |
| `create_person`、`update_person`、`delete_person` | 作成、名前とメモとワークスペースの編集、削除。作成時に `workspace_id` を指定すると、そのワークスペースに追加します。 |
| `list_categories`、`list_notices`、`mark_notices_read` | ラベル、通知、既読にする操作。ラベルはワークスペースごとです。`workspace_id` がない場合は、最上位のワークスペースごとにまとめます。 |
| `get_due_alerts`、`set_due_alerts` | 期限の通知のタイミング。全体とタスクごと |
| `get_done_notices`、`set_done_notices` | ほかの人の完了報告の通知 |
| `set_repeat` | [繰り返し](repeat.md)と `ai_instruction` の設定、変更、解除。現在の設定は `get_task` の `repeat` にあります。 |
| `list_schedules`、`create_schedule`、`update_schedule`、`delete_schedule` | ワークスペースごとと未所属の[定時タスク](schedule.md)。テンプレートには、タスクのすべての項目と `ai_instruction` が入ります。 |
| `list_routines`、`create_routine`、`update_routine`、`run_routine`、`delete_routine` | bot の[ルーティン](routine.md)。決まった時刻に bot が指示を実行し、通知します。タスクは作りません。 |
| `add_schedule_attachment`、`delete_schedule_attachment` | テンプレートの添付ファイル。新しいタスクごとにコピーします。 |
| `get_time_stats`、`set_time_basis` | 所要時間の統計と基準。詳しくは[予想工数](timing.md)をご覧ください。 |
| `get_task_preferences`、`set_task_preferences` | タスクとワークスペースの設定ページの既定値 |
| `import_tasks` | Notion、Redmine、Backlog、ClickUp、Slack からの、重複のない[取り込み](import.md) |
| `get_pomodoro`、`pomodoro`、`list_work_logs` | [ポモドーロ](pomodoro.md)の状態、操作、作業の記録 |
| `get_timer`、`timer` | [タイマー](pomodoro.md)の状態と操作 |
| `get_autostart`、`set_autostart` | [スタートアップ](startup.md)。OS の登録を変更するため、`undo` では戻りません。 |
| `get_on_top`、`set_on_top` | 常に最前面に表示。`{"on": true, "window": "pomodoro"}` のように指定します。ウィンドウは `task`、`pomodoro`、`timer`、`chat`、`shell` です。2 秒以内に反映します。`undo` では戻りません。 |
| `undo`、`redo` | このサーバーでの変更を 1 つ元に戻す、やり直す |

| 項目 | 動作 |
| --- | --- |
| プラグインのツール | 有効な[プラグイン](plugins.md#プラグインのツール)のツールは `<プラグイン ID>__<名前>` として並びます。読み取り専用の接続では、`write` のないプラグインだけを使えます。 |
| 担当者 | ID か名前で指定します。登録のない名前はタスクのワークスペースに追加します。ワークスペースに属さないタスクでは、全ワークスペースの担当者として追加します。 |
| 画面 | 開いているアプリに数秒以内に反映します。 |
| 元に戻す操作 | 1 回の呼び出しが 1 操作です。記録はサーバーが終わるまでメモリに置き、上限はアプリと同じです。アプリの `Ctrl/⌘ + Z` はアプリでの操作、`undo` はサーバーでの変更を元に戻します。 |

## アクセスキー

エージェントごとにキーを発行すると、できることを制限できます。「設定」›「セキュリティ」›「アクセスキー」で発行し、`MALAKT_MAHOZ_KEY` で渡します。

![](images/mcp-access-key-2x.webp)

| キーごとの設定 | 標準 |
| --- | --- |
| 参照と編集、または `list_` と `get_` のツールだけを使える読み取り専用 | 参照と編集 |
| ロック中の利用 | 禁止 |

| 項目 | 動作 |
| --- | --- |
| 秘密の文字列 | 1 回だけ表示します。データベースにはハッシュと末尾の 4 文字を保存します。 |
| 変更 | 呼び出しのたびに確認するため、失効や変更は動いているサーバーにもすぐに反映します。 |
| ロック中の利用 | ロックを使っている場合は、許可するときにパスキーを求めます。 |
| 「ローテート」 | 秘密の文字列だけを置き換えます。古いキーはすぐに使えなくなり、元に戻せません。 |
| 「失効させる」 | 元に戻せません。 |

### 期間と時間帯

端末の現地時刻で判定します。

| 項目 | 値 |
| --- | --- |
| 開始 | 日付だけの場合は、その日の始まりからです。 |
| 期限 | 日付だけの場合は、その日の終わりまでです。 |
| 利用時間 | 30 分単位です。終了が開始より前の場合は日付をまたぎます。 |

範囲の外では、MCP はエラーを返し、コマンドは終了コード 3 で終わります。動いているサーバーは、次の呼び出しから使えなくなります。

```sh
claude mcp add --scope user malakt-mahoz -e MALAKT_MAHOZ_KEY=<キー> -- /path/to/malakt-mahoz mcp
codex mcp add malakt-mahoz --env MALAKT_MAHOZ_KEY=<キー> -- /path/to/malakt-mahoz mcp
MALAKT_MAHOZ_KEY=<キー> malakt-mahoz tasks
```

Cursor のような `mcpServers` の設定では、`env` に `MALAKT_MAHOZ_KEY` を入れます。`MALAKT_MAHOZ_KEY` を設定して `malakt-mahoz mcp config` を実行すると、キーを含む設定を出力します。

## キーなしの接続

キーのない接続は、「設定」›「セキュリティ」›「MCP の接続」›「キーなしの接続」の決まりに従います。決まりが 1 つもなければ、何もできません。

![](images/mcp-keyless-2x.webp)

| 項目 | 動作 |
| --- | --- |
| 標準 | 常に参照と編集ができる決まりが 1 つあります。 |
| 追加した決まり | 常に参照と編集ができ、ロック中は使えません。 |
| 複数の決まり | 1 つでも当てはまれば使えます。その中に編集を許可するものがあれば編集できます。 |

[アプリのターミナルからの登録](#アプリのターミナルからの登録)はキーなしです。決まりを削除した後は、キーを付けて登録し直してください。

## HTTP

「設定」›「セキュリティ」›「MCP の接続」›「HTTP 接続」で起動すると、MCP の Streamable HTTP で接続できます。アプリを終了するとポートも閉じます。

![](images/mcp-http-2x.webp)

```text
http://127.0.0.1:39217/mcp
```

| 項目 | 動作 |
| --- | --- |
| 接続元 | `127.0.0.1` だけです。`Origin` か `Host` が異なるリクエストは拒否します。 |
| 自動のポート | 39217 から始め、前回のポートを再び使います。使用中の場合は次の空きポートを使い、記憶します。番号が変わった場合は登録し直してください。 |
| 固定のポート | 選んだポートだけで開きます。使用中の場合は停止したままです。 |
| キー | `Authorization: Bearer <キー>` |
| プロトコル | `initialize` で `Mcp-Session-Id` を返します。サーバーからの通知はないため、`GET` には 405 を返します。 |

```sh
claude mcp add --scope user --transport http malakt-mahoz http://127.0.0.1:39217/mcp --header "Authorization: Bearer <キー>"
```

## ロック

ロックを使っている場合は、ロック中の利用を許可したキーを除き、ロックを解除している間だけ使えます。解除すると、サーバーを再起動しなくても再び使えます。

アプリが異常終了した場合は、150 秒後に使えなくなります。アプリの終了中に使えるのは、ロック中の利用を許可したキーを付けたコマンドだけです。

## コマンド

MCP に対応しないエージェントやスクリプトでは、コマンド 1 回につき 1 つ、同じツールを呼び出せます。出力は 1 行の JSON です。終了コードは、成功が 0、失敗が 1、使い方の誤りが 2、期間、時間帯、読み取り専用を含むロックかキーによる拒否が 3 です。キーとロックの扱いは MCP と同じです。

```sh
malakt-mahoz workspaces
malakt-mahoz people
malakt-mahoz tasks --workspace <ID> --query q7xk2mvp --all
malakt-mahoz task <ID>
malakt-mahoz call create_task '{"title":"r9tn4hce","due":"2026-12-01"}'
malakt-mahoz call add_comment '{"task_id":"<ID>","body":"k3vb8wza"}'
```

コマンドは 1 回の呼び出しで終わるため、`undo` は使えません。
