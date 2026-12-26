# Pomodoro and Timer

Open them from “New window” in the right-click menu of the top bar. Closing the window keeps them running, and `Space` starts and pauses.

![](images/pomodoro-open-2x.webp)

![](images/pomodoro-window-2x.webp)

## Work Logs

| Topic | Behavior |
| --- | --- |
| Switching tasks | Time so far stays with the previous task. |
| Counting | Work of 1 minute or longer is recorded, excluding paused time. |

## Music

The app controls whatever media is playing through the OS.

| OS | API |
| --- | --- |
| Windows | Current SMTC session |
| macOS | Now Playing app |
| Linux | D-Bus MPRIS. The playing player, else the last paused one. |

| Topic | Behavior |
| --- | --- |
| Pausing work | With play on work, pausing or stopping work pauses the music too. |
| Covers | On Linux, local `file://` images are shown. |
| Playing song | Shown on Windows and Linux |

## Timer Input

`5` is 5 minutes, `1:30` is 1 minute 30 seconds and `1:00:00` is 1 hour. `1時間30分` and `90秒` work too. The range is 1 second to 99:59:59.
