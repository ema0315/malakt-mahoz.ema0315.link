# Pomodoro and Timer

Open them from “New window” in the right-click menu of the top bar. Closing the window keeps them running, and `Space` starts and pauses.

![](images/pomodoro-open-2x.webp)

![](images/pomodoro-window-2x.webp)

## Work Logs

| Topic | Behavior |
| --- | --- |
| Switching tasks | Time so far stays with the previous task. |
| Counting | Paused time is skipped. Work under 1 minute is not recorded. |
| Undo | Work logs are outside undo. Undoing a task deletion restores its logs. |

## Music

The app plays no music itself. It controls whatever media is playing through the OS.

| OS | API |
| --- | --- |
| Windows | Current SMTC session |
| macOS | Now Playing app |
| Linux | D-Bus MPRIS. The playing player, else the last paused one. |

| Topic | Behavior |
| --- | --- |
| Pausing work | With play on work, pausing or stopping work pauses the music too. |
| Covers | On Linux, only local `file://` images are shown. Nothing is fetched from the network. |
| macOS 15.4 | Apps outside Apple cannot read the playing song, so none shows. |

## Timer Input

`5` is 5 minutes, `1:30` is 1 minute 30 seconds and `1:00:00` is 1 hour. `1時間30分` and `90秒` work too. The range is 1 second to 99:59:59.
