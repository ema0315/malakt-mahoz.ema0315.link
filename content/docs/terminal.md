# Terminal

## Shells

![](images/terminal-open-2x.webp)

| OS | Shells |
| --- | --- |
| Windows | WSL distributions, PowerShell, Windows PowerShell, Command Prompt. WSL first, else PowerShell. |
| macOS, Linux | The `$SHELL` login shell and shells in `/etc/shells`. zsh on macOS. |

## From a Task

The terminal button of a task opens a shell in the “Terminal folder” of the workspace, else in the home folder. `MALAKT_TASK_ID`, `MALAKT_TASK_TITLE` and `MALAKT_WORKSPACE` hold the task ID, title and workspace name.

## MCP

Opening a terminal registers the [MCP server](mcp.md) of the app with Claude Code and Cursor in that shell.

| Topic | Behavior |
| --- | --- |
| Claude Code | Same as `claude mcp add --scope user`. Skipped without `claude`. |
| Cursor | Appended to `~/.cursor/mcp.json`. Skipped without `~/.cursor`. |
| Moved app | Registered again at the next terminal. |
| WSL | `~/.malakt-mahoz/bin/malakt-mahoz` is placed and registered. It starts the Windows app under `/mnt/c/...`. When the agent ends, the Windows MCP server is stopped with `taskkill.exe` after 1 second, or at once when interrupted. Windows programs started from WSL outlive it, and leftover servers holding sockets make WSL fail with `Wsl/Service/WSAENOBUFS`. With `~/.local/bin`, a copy named `malakt-mahoz` goes there too. |
| Command | Outside WSL, `malakt-mahoz` calls the app. |

## Fonts

Each character uses the first font in “Monospace fonts” that has it. JetBrainsMono Nerd Font Mono is bundled, so prompt icons of oh-my-posh and Starship show without installing a Nerd Font.

## Keys

In a terminal, keys like `Ctrl + C`, `Esc` and `Ctrl + L` go to the program before app shortcuts. `Shift + Enter` arrives as a newline.

| Key | Action | macOS |
| --- | --- | --- |
| `Ctrl + Shift + T` | New terminal | `⌘ + T` |
| `Ctrl + Shift + W` | Close tab | `⌘ + W` |
| `Ctrl + Tab`, `Ctrl + Shift + Tab` | Next, previous tab | |
| `Ctrl + Alt + 1〜9` | Tab by number, 9 is the last | `⌘ + 1〜9` |
| `F11` | Full screen | `⌃ + ⌘ + F` |

## Browser Tab Keys

Use `⌘` instead of `Ctrl` on macOS.

| Key | Action |
| --- | --- |
| `Ctrl + R`, `F5` | Reload |
| `Alt + ←`, `Alt + →` | Back, forward. `⌘ + [`, `⌘ + ]` on macOS. |
| `Ctrl + L`, `Alt + D`, `F6` | URL field |
| `Ctrl + T` | New tab |
| `Ctrl + W` | Close |
| `Ctrl + Shift + T` | Reopen closed tab |
| `Ctrl + Tab`, `Ctrl + 1〜9` | Switch tabs |
| `Ctrl + F` | Find in page. `Enter`, `F3` next, `Shift + Enter` previous, `Esc` close. |
| `Ctrl + P` | Print or save as PDF |
| `Ctrl + J` | Downloads. `⌥ + ⌘ + L` on macOS. Outside the browser, `Ctrl + J` opens bots. |
| `F11` | Full screen |

`Ctrl + ?`, `Ctrl + /` and `F1` open the key list, `⌘ + ?` on macOS. A terminal sends `Ctrl + /` and `F1` to the program.

## Downloads and PDF

Files go to the download folder of the OS. If the name is taken, the app asks where to save.

| Topic | Behavior |
| --- | --- |
| Print limits | Pages per sheet is not available on macOS. Headers and footers are not available on Linux. |
| Fonts in PDFs | Always embedded. If a font cannot be embedded, the PDF is deleted and the list shows the failure with the font name. |
| Location | “Download location” in “Settings” › “General” › “Data”. With “Ask where to save every time”, canceling leaves the file in the first location. |
| “Dated folders” | `yyyy`, `yy`, `mm` and `dd` are the date, `/` nests folders and `'…'` is literal text. PDFs follow it too. |
| Download list | Entries stay until removed. Removing an entry keeps the file. |

## Copy and Paste

`Ctrl + Shift + C` copies. `Ctrl + Shift + V` and `Shift + Insert` paste. macOS uses `⌘ + C` and `⌘ + V`. On Windows and Linux, `Ctrl + C` copies while text is selected. On Windows, `Ctrl + V` pastes too.

In programs that use the mouse, hold `Shift` to select text.

## Links

`Ctrl` + click opens a link in the default browser, `⌘` on macOS. Only `http://` and `https://` open.

## Scrollback

The wheel and `Shift + PageUp / PageDown` go back up to 5,000 lines. Output stays in memory and is never written to disk.

## Exit

| Event | Result |
| --- | --- |
| Failed exit | Stays open with its output and exit code. |
| Failure right after launch | Restarts after 2, 4 and 8 seconds, up to 3 times. |
| Closing a tab | A running terminal moves to the background and keeps running. “End” in the right-click menu of the tab ends it. |
| Quitting the app | Ends every shell and program inside. |
