# スタートアップ

「設定」›「一般」›「スタートアップ」の「ログインしたときに起動」をオンにすると、ログイン時にアプリが起動します。標準はオフです。

![](images/startup-setting-2x.webp)

| OS | 登録先 |
| --- | --- |
| Windows | レジストリキー `HKCU\Software\Microsoft\Windows\CurrentVersion\Run` の `Malakt Mahoz` |
| macOS | `~/Library/LaunchAgents/io.github.ema0315.malakt-mahoz.plist`。`open -a` で `.app` を開きます。 |
| Linux | `~/.config/autostart/io.github.ema0315.malakt-mahoz.desktop` |

| 項目 | 動作 |
| --- | --- |
| [プロファイル](profiles.md) | プロファイルごとに登録します。標準以外のプロファイルは、Windows では `Malakt Mahoz <ID>`、macOS と Linux では `io.github.ema0315.malakt-mahoz.<ID>` として登録し、`--profile <ID>` を付けて起動します。macOS では `open -n` で `.app` を新しいプロセスとして開きます。プロファイルを削除すると、登録も削除されます。 |
| 権限 | 管理者の権限は不要です。自分のユーザーだけに登録します。 |
| 状態 | スイッチは OS の登録の状態をそのまま表示します。タスクマネージャーのスタートアップアプリで無効にすると、スイッチもオフになります。アプリでオンにすると、再び有効になります。 |
| 場所 | 登録先は実行中のアプリです。macOS では `.app` です。自動アップデートは同じ場所でアプリを置き換えるため、登録はそのまま使えます。 |
| アプリの移動 | 新しい場所から 1 回起動すると、登録し直します。 |
| macOS のダウンロード | ダウンロードフォルダーから起動したアプリは登録できません。先に「アプリケーション」へ移動してください。 |
| MCP | ログイン時に起動するのはアプリだけです。[`malakt-mahoz mcp`](mcp.md) はエージェントが起動し、アプリと一緒に終了します。 |

## AI と MCP

bot にスタートアップの登録を頼むと、`set_app_options` の `autostart` を使います。MCP では `get_autostart` で参照し、`set_autostart` と `{"enabled": true}` で切り替えます。コマンド `malakt-mahoz call set_autostart '{"enabled":true}'` も同じ動作です。
