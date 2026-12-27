# プロファイル

すべてのデータはプロファイルごとに別です。

ほかのプロファイルを開いても bot と実行中の処理は続きます。

削除できるのは、追加したプロファイルのうち、現在のもの以外です。プロファイルを削除すると、そのデータもすべて削除されます。

**※この操作を実行すると元に戻せません。**

## 保存場所

| 項目 | 場所 |
| --- | --- |
| プロファイルの一覧 | OS のデータフォルダーの `malakt-mahoz/profiles.json` |
| 標準のデータ | `malakt-mahoz/data.sqlite3` |
| ほかのプロファイル | `malakt-mahoz/profiles/<ID>/data.sqlite3`。添付ファイルとブラウザのデータも同じ場所に置きます。 |
| API キーとトークン | OS のキーチェーン。標準は `malakt-mahoz`、ほかは `malakt-mahoz.<ID>` です。 |

## コマンドライン

| 項目 | 動作 |
| --- | --- |
| 起動 | `malakt-mahoz --profile <ID>`。`malakt-mahoz --profile <ID> mcp` のように、コマンドにも指定できます。 |
| アプリ内ターミナル | そこで動くエージェントの MCP は、ウィンドウのプロファイルを使います。 |
| MCP の設定 | コピーする登録コマンドと `mcp config` の出力に `MALAKT_MAHOZ_PROFILE` が入ります。 |
| 優先順位 | アプリ内ターミナルから引き継いだ `MALAKT_MAHOZ_DB` より `--profile` を優先します。 |
| データの場所 | `MALAKT_MAHOZ_DATA` で、全プロファイルの親フォルダーを変更できます。 |
