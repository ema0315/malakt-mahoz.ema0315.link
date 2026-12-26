# スタートアップ

「設定」›「一般」›「スタートアップ」で設定します。アプリは OS の次の場所に登録します。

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
| 状態 | スイッチは OS の登録の状態に従います。タスクマネージャーで無効にすると、スイッチもオフになります。 |
| アプリの移動 | 新しい場所から 1 回起動すると、登録し直します。 |
| macOS のダウンロード | ダウンロードフォルダーから起動したアプリは登録できません。先に「アプリケーション」へ移動してください。 |
| MCP | ログイン時に起動するのはアプリだけです。[`malakt-mahoz mcp`](mcp.md) はエージェントが起動し、アプリと一緒に終了します。 |
