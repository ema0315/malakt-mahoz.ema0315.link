# TUI

`malakt` opens tasks, bots and shells in panes inside any terminal, with the same data as the app.

![](images/tui-panes.webp)

| Command | Action |
| --- | --- |
| `malakt` | Open the screen. |
| `malakt add <title>` | Add a task. `--workspace` takes a name or an ID. |
| `malakt prefix <key>` | Changes the prefix key, as in `malakt prefix ctrl+g`. |
| `malakt stop` | Ends the background process. |
| `malakt update` | Updates to the latest version. Close the app first. |

`--profile <ID>` picks a profile.

## Keys

Press these after the prefix key, `Ctrl + B` by default. `?` lists all keys. Pressing the prefix key twice sends it to the shell.

| Key | Action |
| --- | --- |
| `v` | Split to the right. |
| `Space` | Choose what the pane shows. |
| `s` | Show or hide the menu. |
| `Ctrl + L` | Locks. |
| `q` | Closes the screen. `Ctrl + Q` works without the prefix key. |

Bots and shells keep running after the screen closes. Running `malakt` again shows them where they were.

![](images/tui-home.webp)

![](images/tui-task.webp)

## With the App

While the app is closed, the TUI runs repeats, scheduled tasks, due notifications, daily check-ins and regular checks. [Routines](routine.md) start when the app opens.

## WSL

`malakt` in WSL runs the Windows `malakt.exe` with the data of the Windows app.
