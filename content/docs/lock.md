# Lock

With the lock on, the app asks for the OS passkey at launch and after locking. Windows uses Windows Hello, macOS uses Touch ID and Linux uses fprintd. No secret is stored.

The settings are in “設定” › “セキュリティ” › “ロック”.

![](images/lock-setting@2x.webp)

| Setting | Values |
| --- | --- |
| ロック | “なし” or “パスキー”. Changing it asks for the passkey. |
| 自動でロック | Locks after this long without key or mouse input. Never, 1, 5, 10, 15 or 30 minutes, 1 or 2 hours. Default: never. |
| ロック中の通知 | What OS notices show while locked. Default “タイトルを出す”, or “タイトルを出さない”. |

## Locking Now

Use “今すぐロック” in the lock settings, “ロックする” in the right-click menu of the top bar, or `Ctrl + Shift + L`. On macOS the key is `⇧⌘L`. The key also works in the terminal and the in-app browser. Clearing the terminal is `Ctrl + L`. With the lock off, “ロックする” opens the lock settings.

## While Locked

| Topic | Behavior |
| --- | --- |
| Idle time | Counted from keys and mouse in every window of the app, bot and shell windows included. Sleep time counts as idle. |
| Notices | [Due notices](notices.md) and done reports still reach the OS. Comment text is hidden. With “タイトルを出さない”, only “新しい通知があります” appears. |
| Clicking a notice | Asks for the passkey, then opens the task. |
| Check-ins | [Check-ins](ai.md) keep running and comment on tasks with progress. |
| AI | Bots change these settings with `set_options` of the `lock` tool. |
