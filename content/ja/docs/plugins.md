# プラグイン

プラグインを使うと、タスクとワークスペースの右クリックメニューのコマンド、プラグインの設定、タスクの詳細の項目、タスク一覧の列、アプリ内 AI と MCP のツールを追加できます。プラグインは [Extism](https://extism.org/) で動く [WebAssembly](https://webassembly.org/) です。MCP やアプリ内 AI と同じ[ツール](https://github.com/ema0315/malakt-mahoz/blob/main/docs/api.md)でアプリを操作します。

![](images/plugins-task-menu-2x.webp)

## 置き場所

プラグイン 1 つにつき、`plugin.toml` と WASM ファイルを入れたフォルダーを 1 つ、プラグイン用のフォルダーの直下に置きます。

| フォルダー | 設定 |
| --- | --- |
| 標準の `~/.malakt-mahoz/plugins` | 「設定」›「プラグイン」でオフにできます。データベースのフォルダーとは別の場所です。 |
| 設定で追加したフォルダー | 「設定」›「プラグイン」の「フォルダーを追加」。数の制限はありません。 |
| `MALAKT_MAHOZ_PLUGINS` | OS のパスの区切り文字で複数のフォルダーを指定します。macOS と Linux は `:`、Windows は `;` です。 |

フォルダーは表の順に読み込みます。同じ ID のプラグインが複数ある場合は、最初に見つかったものを使います。

```
~/.malakt-mahoz/plugins/
  task-markdown/
    plugin.toml
    plugin.wasm
```

![](images/plugins-settings-2x.webp)

## 有効化

見つかったプラグインは、最初は無効です。「設定」›「プラグイン」のスイッチを押すと、要求する権限、コマンドの場所、詳細の項目、一覧の列、AI と MCP のツールを表示します。「有効にする」を押すと有効になります。ロックを使っている場合は、パスキーも求めます。

![](images/plugins-approve-2x.webp)

有効にしたときに、`plugin.toml` と WASM のハッシュを記録します。その後ファイルが変わると「変更あり」と表示し、もう一度有効にするまで無効になります。

## URL からの追加

「設定」›「プラグイン」の「URL から追加」に URL を入力し、「取得」を押すと、入手元、バージョン、権限を並べた警告を表示します。「追加する」を押すとファイルを保存します。追加した直後は無効です。保存後はオフラインでも動きます。

| 入手元 | URL | バージョン |
| --- | --- | --- |
| gist | gist のページか raw の URL | 40 文字のリビジョン |
| GitHub | リポジトリ、フォルダー、ファイル、タグのページの URL | タグ、コミット、ブランチ |
| ほかのサイト | 1 ファイルのプラグインの URL | ファイルの SHA-256 |

バージョンを空にすると最新を取得します。指定すると、更新のときも同じバージョンを取得します。別のバージョンに変えるには、同じ URL と新しいバージョンでもう一度追加します。

更新は、一覧の更新ボタンを押したときだけ実行します。中身が変わっていると警告をもう一度表示し、増えた権限に「追加」と付けます。取得に失敗すると、今のバージョンをそのまま使います。

使える URL は https だけです。転送先も同じ条件で確認します。上限は 1 ファイル 32 MB、合計 48 MB です。保存後にファイルが書き換えられると「変更あり」と表示し、更新で取得し直すまで有効にできません。

## 1 ファイルのプラグイン

`plugin.toml` に中身も書くと、gist の 1 ファイルだけで公開できます。gist でのファイル名は自由です。`.toml` のファイルが複数ある gist では `plugin.toml` を使います。

| 中身 | 書き方 |
| --- | --- |
| WASM | `wasm_base64 = "<base64>"` |
| 背景と通知音 | `[[styles]]` と `[[sounds]]` の `file` と `data = "<base64>"` |
| 訳 | `[[languages]]` の `table` |

```toml
id = "q7xk2mvp"
name = "t4hz9w"
version = "1.0.0"
api = 1
permissions = ["read"]
wasm_base64 = "AGFzbQEAAAA…"

[[commands]]
id = "k3vn8rtc"
title = "h3nd8wzr"
on = "task"
```

## plugin.toml

```toml
id = "task-markdown"          # 小文字の英字、数字、- で 64 文字まで。承認はこの ID に対して行う
name = "Markdown でコピー"     # 1〜60 文字
version = "1.0.0"
api = 1                       # API のバージョン。現在は 1
description = "タスクとサブタスクを Markdown のチェックリストとしてコピー"
permissions = ["read"]        # read、write
wasm = "plugin.wasm"          # plugin.toml と同じフォルダーのファイル。省略すると plugin.wasm

[[commands]]
id = "copy"                   # 小文字の英字、数字、-
title = "Markdown でコピー"    # メニューの表示名
on = "task"                   # task か workspace の右クリックメニュー

[[settings]]                  # プラグインの設定のつまみのボタンで編集する項目
id = "due"                    # 小文字の英字、数字、-
title = "期限を含める"
type = "toggle"               # toggle、1000 文字までの text、options から選ぶ select
default = true                # 省略するとオフ、空、または先頭の選択肢

[[settings]]
id = "bar"
title = "進捗の記号"
type = "select"
options = ["■□", "●○"]

[[fields]]                    # タスクの詳細の、説明の下の項目
id = "progress"
title = "サブタスクの進捗"

[[columns]]                   # タスクの表の右側に追加する列
id = "subtasks"
title = "サブタスク"

[[tools]]                     # アプリ内 AI と MCP のツール
name = "checklist"            # 小文字の英字、数字、_。<プラグイン ID>__<名前> と表示
description = "タスクとサブタスクを Markdown のチェックリストにする"
[tools.input]                 # type = "object" の引数の JSON Schema。省略すると引数なし
type = "object"
required = ["task_id"]
[tools.input.properties.task_id]
type = "string"
```

不明なキーがあるプラグインは読み込みません。「設定」›「プラグイン」に、ファイル名と該当の項目を表示します。

| 権限 | ツール |
| --- | --- |
| `read` | 名前が `list_` か `get_` で始まるツール |
| `write` | 作成、編集、削除と、残りのツール |

端末のファイルを読む `add_attachment` と `add_schedule_attachment`、アプリ内 AI 専用のシェル、GitHub、Slack のツールは、プラグインから呼び出せません。プラグインはファイルにもネットワークにもアクセスできません。WASI はフォルダーもネットワークも与えずにリンクするため、使えるのは時計と乱数だけです。HTTP の関数はリンクしません。

## 表示言語

言語のプラグインに必要なのは、翻訳ファイルだけです。次のコマンドで作成します。

```sh
malakt-mahoz language fr Français ~/.malakt-mahoz/plugins
```

作成された `language-fr` フォルダーに `plugin.toml` と `words.tsv` が入ります。同じ名前のフォルダーがある場合は上書きしません。テキストエディターか表計算アプリで `words.tsv` の 3 列目に訳を入力します。

| 列 | 内容 |
| --- | --- |
| 1 | 元の文。変更しません。 |
| 2 | 英語 |
| 3 | 訳。空の行は英語で表示します。 |

`{name}` のような波括弧の名前は、訳にも残します。`{n|task|tasks}` は、数が 1 のときに前の語、それ以外のときに後の語を表示します。ファイルはタブ区切りの UTF-8 で保存します。

```toml
[[languages]]
id = "fr"                     # fr や pt-br のような小文字の言語コード
title = "Français"            # 言語の一覧に表示する名前
file = "words.tsv"
```

1 つのファイルで公開するときは、`file` を `table` に替え、3 連の引用符の間に `words.tsv` の行を貼り付けます。

```toml
[[languages]]
id = "fr"
title = "Français"
table = '''
<words.tsv の行>
'''
```

訳は文字としてだけ表示します。次のどれかを含むファイルは読み込まず、行番号と理由を表示します。

- 制御文字
- エスケープシーケンス
- 見えない文字
- 文字の向きを変える文字
- 追加したリンク
- 追加した HTML の記号
- 波括弧の名前の変更
- 長すぎる訳
- 4 MB を超えるファイル
- シンボリックリンク

確認の文とボタン、削除・権限・ロック・サインインの文は英語のまま表示します。AI と MCP に渡す文も英語のままです。

## 設定

`[[settings]]` のあるプラグインには、「設定」›「プラグイン」の行につまみのボタンが付きます。押すと、スイッチ、入力欄、メニューのある設定画面が開きます。入力欄は Enter を押すか、フォーカスを外すと保存します。変更した項目だけを保存するため、その間に AI が行った変更も残ります。値は `plugins.values.<id>` に保存します。

どの関数の入力にも `settings` が入り、項目の ID と値が対応します。保存していない項目には `default` が入ります。

## 関数の仕様

WASM は、使う関数をエクスポートします。入力と出力は JSON です。出力に不明なキーがあるとエラーになります。

| 関数 | 呼び出し | 入力 | 出力 |
| --- | --- | --- | --- |
| `command` | 右クリックのコマンドを押したとき | `on = "task"` では `{"command": "<コマンド ID>", "task_id": "…", "settings": {…}}`、`on = "workspace"` では `workspace_id` | `{"notice": "画面に表示する文", "copy": "クリップボードに入れる文"}`。どちらも省略でき、空の出力も使えます。 |
| `field` | 詳細を開いたとき、データが変わったとき | `{"field": "<項目 ID>", "task_id": "…", "settings": {…}}` | `{"markdown": "項目に表示する Markdown"}`。`null` か空の場合は項目を表示しません。 |
| `column` | 一覧を表示したとき、一覧かデータが変わったとき | 表示中のタスクについて `{"column": "<列 ID>", "task_ids": ["…"], "settings": {…}}` | `{"values": {"<タスク ID>": "200 文字までのセルの文"}}`。含まれないタスクのセルは空になります。 |
| `tool` | AI か MCP がツールを呼び出したとき | `{"tool": "<ツール名>", "args": {…}, "settings": {…}}` | ツールの結果として返す文。通常は JSON です。空の場合は `{}` として扱います。 |

項目と列は描画のたびに作り直すため、`write` があっても参照のツールだけを呼び出せます。列は表の幅に収まる範囲で表示します。見出しにカーソルを合わせると、プラグイン名を表示します。列の処理に失敗すると見出しが赤くなり、理由を画面のエラーに表示します。

アプリの操作には、名前空間 `extism:host/user` のホスト関数 `call_tool` を使います。入力は `{"name": "get_task", "args": {"id": "…"}}`、応答は `{"ok": <ツールの結果>}` か `{"error": "<文>"}` です。

`malakt-mahoz api` はツールの名前と引数を出力します。編集の呼び出しは、それぞれ `Ctrl/⌘ + Z` の 1 操作になり、変更履歴にプラグイン名が残ります。

1 回の呼び出しで使えるのは 5 秒と 64 MiB までです。`call_tool` を待つ時間は 5 秒に含みません。コマンドが失敗すると、プラグイン、コマンド、理由を画面に表示します。項目が失敗すると、その項目に理由を表示します。

## ビルド

Extism の PDK がある言語で作れます。サンプルは Rust の [examples/plugins/task-markdown](https://github.com/ema0315/malakt-mahoz/tree/main/examples/plugins/task-markdown) です。

```sh
mise run plugin-example     # サンプルをビルドし、plugin.wasm を作り直す
```

| 言語 | PDK | ビルド |
| --- | --- | --- |
| Rust | [extism-pdk](https://github.com/extism/rust-pdk) | `cargo build --target wasm32-unknown-unknown` |
| Go | [go-pdk](https://github.com/extism/go-pdk) | [TinyGo](https://tinygo.org/) の `tinygo build -target wasip1 -buildmode=c-shared`。Go 1.24 以降では `GOOS=wasip1 go build -buildmode=c-shared` でもビルドできますが、ファイルは大きくなります。 |
| JavaScript | [js-pdk](https://github.com/extism/js-pdk) | `extism-js` |
| その他 | Zig、C、AssemblyScript、.NET、Haskell | 各 PDK の手順 |

## アプリのサイズ

Extism と Wasmtime により、実行ファイルは約 15 MB 大きくなります。コンパイルしたプラグインはディスクにキャッシュしません。

## AI からの操作

アプリ内 AI は `list_plugins`、`run_plugin_command`、`set_plugin_enabled`、`plugin_folder`、`set_plugin_default_folder`、`set_plugin_setting` を使います。有効にするときは承認の画面を表示し、ユーザーが「有効にする」を押したときだけ有効になります。

## プラグインのツール

有効なプラグインの `[[tools]]` は、アプリ内 AI と MCP の `tools/list` に `<プラグイン ID>__<名前>` として並びます。説明の先頭にはプラグイン名が入ります。呼び出すと `tool` 関数を実行し、その出力が結果になります。プラグインから呼び出すツールは、プラグインの権限に従います。

毎日の声かけのような参照だけの実行と、読み取り専用の MCP 接続では、`write` のないプラグインのツールだけを使えます。無効なプラグインと、有効にした後で変更されたプラグインのツールは一覧に出ません。呼び出すと、その理由を返します。
