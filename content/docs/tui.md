# Terminal Edition

`malakt` opens tasks, bots and shells in split panes inside any terminal. It uses the same data as the app.

| Command | Action |
| --- | --- |
| `malakt` | Open the screen. |
| `malakt add <title>` | Add a task. `--workspace` takes a name or an ID. |
| `malakt stop` | End the background process. |

`--profile <ID>` picks a profile.

## Keys

Press these after `Ctrl + B`. Pane keys match the app, and `?` lists them.

| Key | Action |
| --- | --- |
| `v` | Split to the right. |
| `Space` | Choose what the pane shows. |
| `s` | Show or hide the menu. |
| `q` | Close the screen. |

Bots and shells keep running after the screen closes. Running `malakt` again shows them where they were.

## With the App Open

Tasks can be edited from both. Messages to bots are sent from the app only. An answer still being written when the app opens joins its chat after the app closes. If the chat went on in the app, the answer becomes another chat.

## WSL

`malakt` in WSL runs the Windows `malakt.exe` with the data of the Windows app.
