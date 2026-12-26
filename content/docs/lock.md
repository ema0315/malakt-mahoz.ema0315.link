# Lock

With the lock on, the app asks for the OS passkey at launch and after locking. Windows uses Windows Hello, macOS uses Touch ID and Linux uses fprintd. No secret is stored.

Set it in “Settings” › “Security” › “Lock”.

![](images/lock-setting-2x.webp)

## Shortcut

`Ctrl + Shift + L` locks the app, `⇧⌘L` on macOS. It also works in terminals and the in-app browser. Unlocking one window unlocks all windows.

## While Locked

| Topic | Behavior |
| --- | --- |
| Idle time | Counted from input in any app window, bot and shell windows included. Sleep counts as idle. |
| Notifications | [Due notifications](notices.md) and completion reports still reach the OS, without comment text. |
| Check-ins | [Check-ins](ai.md) keep running and comment on tasks with progress. |
