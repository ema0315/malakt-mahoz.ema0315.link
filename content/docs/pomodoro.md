# Pomodoro

A timer that alternates work and breaks. Right-click the top bar and pick “新しいウィンドウ” › “ポモドーロ” to open it in its own window. On macOS, use “ポモドーロ” in the app menu or “設定” › “一般” › “ウィンドウ”.

![](images/pomodoro-open@2x.webp)

![](images/pomodoro-window@2x.webp)

| Topic | Behavior |
| --- | --- |
| Task | With a task chosen, each finished work step adds to its “作業時間”. The task detail shows the total and count for measured tasks. |
| No task | Measuring without a task works. Switching tasks keeps time on the previous one. |
| Counting | Paused time is skipped. Work under 1 minute is not recorded. |
| Step end | A bell and OS notice like [due notices](notices.md), and the ring glows. Clicking the notice brings the window forward. The next step waits. “休憩を自動で始める” starts only the break after work. |
| Long break | After the set number of work steps |
| Closing | The timer keeps running. A window open at quit reopens at launch. |
| Keys | `Space` starts and pauses. `Esc` closes the task list and settings. |

## Faces

The palette on the right of the top bar picks one of 10 faces, stored in `pomodoro.face`.

![](images/pomodoro-faces@2x.webp)

Ring, jacket, analog, dots, segments, flip, roman, kanji, minimal and tomato. The tomato fills with color for the minutes left and turns green during breaks. The rest match the [timer](timer.md), with the tomato in place of the hourglass. AI and MCP pass `ring`, `jacket`, `analog`, `dots`, `segments`, `flip`, `roman`, `kanji`, `minimal` or `tomato` to `face` of `set_settings` in `pomodoro`.

## Settings

Open with the gear in the window.

| Setting | Default | Range |
| --- | --- | --- |
| 作業 | 25 minutes | 1 to 180 minutes |
| 休憩 | 5 minutes | 1 to 180 minutes |
| 長い休憩 | 15 minutes | 1 to 180 minutes |
| 長い休憩までの回数 | 4 | 1 to 12 |
| 休憩を自動で始める | Off | |
| 作業を始めたときの音楽 | None | None, play, pause |
| 休憩を始めたときの音楽 | None | None, play, pause |

![](images/pomodoro-settings@2x.webp)

## Music

The app plays no music itself. It controls whatever media is playing through the OS.

| OS | API |
| --- | --- |
| Windows | Current SMTC session |
| macOS | Now Playing app |
| Linux | D-Bus MPRIS. The playing player, else the last paused one. |

| Topic | Behavior |
| --- | --- |
| Default | Nothing is sent. Only chosen settings send play or pause when work starts or resumes and when a break starts. |
| Pausing work | With play on work, pausing or stopping work pauses the music too. |
| Now playing | Artwork, title, artist and album at the bottom, read every 2 seconds while the window is open. |
| Buttons | ⏮ ▶ ⏭ for previous, play or pause, next. |
| Artwork | Windows and macOS show the OS image. Linux shows only local `file://` images. Nothing is fetched from the network. |
| macOS 15.4 | Apps outside Apple cannot read the playing song, so none shows. |
| Errors | No controllable media, an OS refusal or an unreadable song shows an error in the window. |

## Data

Timer state and settings live in `pomodoro.timer` and `pomodoro.settings`. The screen, bots and MCP drive the same timer. Each work step goes into the `work_logs` table, exported as `data/work_logs.json`. Work logs are not undo steps. Undoing a task deletion brings its logs back.

## AI and MCP

| Tool | Action |
| --- | --- |
| `get_pomodoro` | Reads step, time left, task, settings and today's total. |
| `pomodoro` | `start` with `task_id`, `pause`, `stop`, `skip`, `set_task`, `set_settings` |
| `list_work_logs` | Reads logs per task or from a date. |
| `open_window` | App AI only. `{"kind": "pomodoro"}` opens the window. |

`work` of `get_task` has the count and total seconds of work on the task.
