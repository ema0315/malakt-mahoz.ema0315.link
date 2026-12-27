# サービス

サービスの一覧の「サービスを追加」で追加し、API の形を選んで「名前と接続先」を入力します。

## API のサービス

次のいずれかの API に対応するサービスと、LiteLLM のような中継サーバーを使えます。`https://ij8nrifm.example/v1` のようなベース URL を入力します。キーは省略できます。

| 形 | エンドポイント |
| --- | --- |
| OpenAI | `<ベース URL>/chat/completions` |
| Claude | Messages API の `<ベース URL>/messages`。キーは `x-api-key` で送ります。 |
| Gemini | `<ベース URL>/models/<モデル>:generateContent`。キーは `x-goog-api-key` で送ります。ベース URL は `https://ij8nrifm.example/v1beta` の形です。 |

## ACP エージェント

[Agent Client Protocol](https://agentclientprotocol.com) に対応したエージェントの CLI を、bot の AI にできます。Claude Code、Codex、Antigravity、GitHub Copilot、Cursor、Grok Build、OpenCode、goose、Qwen Code、pi は最初から一覧にあります。

ほかのエージェントは API の形を「ACP」にして、ACP で起動するコマンドを入力します。空白を含む引数は引用符で囲みます。

| 項目 | 動作 |
| --- | --- |
| 通信 | 標準入出力の JSON-RPC |
| アカウント | CLI のサインインを使います。 |
| シェル | モデルの設定の「シェル」。なければ「動作」の「ACP のシェル」 |
| WSL | そのディストリビューションのエージェントを起動します。 |
| 許可 | ファイルの読み取り、検索、Web ページの取得 |
| 拒否 | エージェント自身のファイルの書き換えとコマンドの実行 |

## サービスの削除

サービスを削除すると、そのキーも削除されます。

**※この操作を実行すると元に戻せません。**
