# Timer

A plain countdown and stopwatch. Right-click the top bar and pick “New window” › “Timer” to open it in its own window. On macOS, use “Timer” in the app menu or “Settings” › “General” › “Window”.

![](images/timer-open-2x.webp)

![](images/timer-window-2x.webp)

| Topic | Behavior |
| --- | --- |
| Mode | ⌛ on the right of the top bar for countdown, ⏱ for stopwatch. Switching resets. |
| Length | Click the time while stopped to edit it. `Enter` or a click elsewhere applies, `Esc` cancels. Presets: 1, 3, 5, 10 and 30 minutes. |
| Format | `5` is 5 minutes, `1:30` is 1 minute 30 seconds, `1:00:00` is 1 hour. `1時間30分` and `90秒` work too. 1 second to 99:59:59. |
| Buttons | ▶ starts and pauses, ↺ resets, ＋ adds 1 minute to a countdown without stopping it. |
| End | At 0, a bell and OS [notice](notices.md) appear and the ring glows. Clicking the notice brings the window forward. |
| Stopwatch | The ring turns once a minute. |
| Closing | The timer keeps running. A window open at quit reopens at launch. |
| Keys | `Space` starts and pauses. `Esc` closes editing and errors. |

## Faces

The palette on the right of the top bar picks one of 10 faces, remembered across launches.

![](images/timer-faces-2x.webp)

| Face | Look |
| --- | --- |
| Ring | Default. Ring and digits of the time left. |
| Jacket | Artwork of the playing song fills the window with the time in a glass circle. The rim shows progress. A note without a song. |
| Analog | Dial and hands. The long hand reaches 12 at 0 and turns once in 60 minutes. The sector to 12 is the minutes left, the thin hand the seconds. Dots show remaining hours. |
| Dots | Lit dot digits on a black panel |
| Segments | Seven segment digits on a black panel |
| Flip | Black flip cards that turn on change |
| Roman | Dial with I to XII, hands like analog |
| Kanji | Vertical Mincho text like “四分” “五十九秒”, with a vermilion progress line |
| Minimal | Big digits only. Color rises from the bottom. |
| Hourglass | Top sand is time left, bottom sand is progress. |

Faces scale with the window, and every face edits the time on click while stopped. Only the jacket face reads the playing song, every 2 seconds, on the same OS support as the [pomodoro](pomodoro.md).

## Data

State lives in `timer.state` and the face in `timer.face`. The screen, bots and MCP drive the same timer. Timer actions are not undo steps.

## AI and MCP

| Tool | Action |
| --- | --- |
| `get_timer` | Reads mode `countdown` or `stopwatch`, state `ready`, `running`, `paused` or `done`, length and shown time. |
| `timer` | `start` with `seconds` or `text`, `pause`, `reset`, `set` for length and mode, `add` for a countdown. `face` takes `ring`, `jacket`, `analog`, `dots`, `segments`, `flip`, `roman`, `kanji`, `minimal` or `hourglass`. A `set` with only `face` keeps the time. |
| `open_window` | App AI only. `{"kind": "timer"}` opens the window. |
