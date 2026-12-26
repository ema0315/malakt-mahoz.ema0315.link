# Terminal

A shell inside the app. Full-screen programs like `claude` of Claude Code and `vim` run as is. Terminals sit as tabs next to the bot shell.

## Opening

“＋” above the shell opens one. Pick a shell with “∨” next to it and later “＋” presses open the same shell. Any number can be open.

![](images/terminal-open-2x.webp)

| OS | Shells |
| --- | --- |
| Windows | WSL distributions, PowerShell, Windows PowerShell, Command Prompt. WSL first, else PowerShell. |
| macOS, Linux | The `$SHELL` login shell and shells in `/etc/shells`. zsh on macOS. |

## From a Task

The terminal button in the task detail opens a terminal named after the task. It starts in “Terminal folder” of the workspace settings, where `~` is home, else in home. `MALAKT_TASK_ID`, `MALAKT_TASK_TITLE` and `MALAKT_WORKSPACE` hold the task ID, title and workspace name.

## MCP

Opening a terminal registers the app [MCP server](mcp.md) for Claude Code and Cursor in that shell, so `claude` or `agent` read and write tasks right away.

| Topic | Behavior |
| --- | --- |
| Claude Code | Same as `claude mcp add --scope user`. Skipped without `claude`. |
| Cursor | Appended to `~/.cursor/mcp.json`. Skipped without `~/.cursor`. |
| Moved app | Registered again at the next terminal. |
| WSL | `~/.malakt-mahoz/bin/malakt-mahoz` is placed and registered. It starts the Windows app under `/mnt/c/...`. When the agent ends, the Windows MCP server is stopped with `taskkill.exe` after 1 second, or at once when interrupted. Windows programs started from WSL outlive it, and leftover servers holding sockets make WSL fail with `Wsl/Service/WSAENOBUFS`. With `~/.local/bin`, a copy named `malakt-mahoz` goes there too. |
| Manual | The plug button right of the tabs. Claude Code and Codex get the register command in the input line, run with Enter. Cursor registers at once. |
| Variables | Every terminal gets `MALAKT_MAHOZ_BIN` and `MALAKT_MAHOZ_DB`. Outside WSL, `malakt-mahoz` calls the app. |

## Dropping Files

Dropped files and images put their path in the input line, quoted when it has spaces, as `/mnt/c/...` in WSL. Agents read image paths as images.

## Display

256 colors and TrueColor, bold, italic, underline, strikethrough, wide characters and the alternate screen. Box and block characters fill the cell, so frames join. Resizing sends columns and rows to the program.

Each character uses the first font that has it in “Settings” › “Appearance” › “Colors and fonts” › “Monospace font”. The default is the system monospace font and the bundled JetBrainsMono Nerd Font Mono. Nerd Font icons of oh-my-posh and Starship prompts come from the second, so they show without installing a Nerd Font, as in Windows Terminal. Powerline triangles and half circles fill the cell and meet the next color without gaps.

## Keys

In a terminal, keys like `Ctrl + C`, `Esc` and `Ctrl + L` reach the program before app shortcuts. `Shift + Enter` arrives as a new line. Tabs and full screen use Windows Terminal keys.

| Key | Action | macOS |
| --- | --- | --- |
| `Ctrl + Shift + T` | New terminal | `⌘ + T` |
| `Ctrl + Shift + W` | Close tab | `⌘ + W` |
| `Ctrl + Tab`, `Ctrl + Shift + Tab` | Next, previous tab | |
| `Ctrl + Alt + 1〜9` | Tab by number, 9 is the last | `⌘ + 1〜9` |
| `F11` | Full screen | `⌃ + ⌘ + F` |

## Browser Tab Keys

Chrome and Edge keys work in the page and in the URL field. macOS uses `⌘` for `Ctrl`.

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

Switching tabs moves key focus into the page. `Ctrl + ?` opens the key list in any window, as do `Ctrl + /` and `F1`, `⌘ + ?` on macOS. Keys of the current place come first, with a filter on top. In a terminal, `Ctrl + /` and `F1` go to the program. In a page, `Ctrl + ?` and `Ctrl + /` open the list only when the page does not use them.

## Downloads and PDF

Downloads go to the OS download folder. A download icon right of the URL field shows the unseen count and progress. Click it or press `Ctrl + J`, `⌥⌘L` on macOS, for a list under the icon, as in Chrome. An item or its folder button reveals the file in Explorer or Finder. Dragging an item onto another app or a folder copies the file there on Windows and macOS. Right-click offers “Open”, “Copy link” and “Remove from list”.

`Ctrl + P`, print buttons in the page and “Print” in the Windows page menu all open the same print dialog. “Save as PDF” saves a PDF named after the page title to the download folder, numbered on name clashes, and lists it under downloads. The preview shows pages built with the current settings, rebuilt on change, above in narrow panes and left in wide ones. It uses the same build as saving, so pages whose fonts cannot be embedded show up there. “Printer” opens the OS print dialog.

Settings follow Chrome's order, with paper size, pages per sheet, margins, scale and options under “More settings”. They are remembered at each PDF save.

| Setting | Values |
| --- | --- |
| Pages | All, odd, even, or a range like `1-5, 8, 11-` |
| Layout | Portrait, landscape |
| Paper | A3, A4, A5, B4, B5, Letter, Legal, Tabloid |
| Pages per sheet | 1, 2, 4, 6, 9, 16. Not on macOS. |
| Margins | Default 10 mm, none, minimum 4 mm, custom per side in mm |
| Scale | Default, custom 10 to 200% |
| Options | Header and footer, background graphics. No header and footer on Linux. |

| Topic | Behavior |
| --- | --- |
| Missing settings | The OS browser engine on macOS and Linux lacks them. |
| Fonts | Always embedded. A saved PDF with an unembedded font is removed and the font names appear as a failure in the list. |
| Folder | “Download location” in “Settings” › “General” › “Data”, also from the gear of the list. “Ask where to save every time” asks after each download and moves the file. Cancel removes it. |
| Date folders | “Dated folders” saves into a date folder. `yyyy`, `yy`, `mm`, `dd` are dates, `/` nests folders, `'…'` is literal. PDFs follow it too. |
| List | Kept until removed. Removing an entry keeps the file. |
| Popups | Windows opened by middle-clicking a link share reload, back, forward, find, print and full screen keys. `Ctrl + W`, `⌘ + W` on macOS, closes them. |

## Copy and Paste

Drag to select. `Ctrl + Shift + C` copies, `Ctrl + Shift + V` or `Shift + Insert` pastes. Double click selects a word, triple click a line. macOS uses `⌘ + C` and `⌘ + V`. On Windows and Linux, `Ctrl + C` copies while text is selected, and Windows also pastes with `Ctrl + V`.

## Mouse

Programs that take the mouse get clicks, drags and the wheel. Hold `Shift` to select text in the app instead.

## Links

`https://` URLs and OSC 8 links open in the default browser with `Ctrl` + click, `⌘` + click on macOS. Holding `Ctrl` over a link underlines it and shows a pointer. Wrapped URLs count as one link. Only `http://` and `https://` open.

## Scrollback

The wheel or `Shift + PageUp / PageDown` scrolls back up to 5,000 lines. Typing returns to the live output.

## Japanese Input

IME composition shows at the cursor and reaches the program on commit.

## Expand and Detach

Buttons above the shell expand it over the chat or detach it into its own window, without stopping it. A detached window takes the name of the current tab.

![](images/terminal-tools-2x.webp)

## Exit

| Event | Result |
| --- | --- |
| `exit` with success | The terminal closes. |
| Failure | It stays with the output and the exit code. |
| Restart | Enter, “Restart” by the exit code or in the tab menu restarts the same shell in the same tab, folder and variables. The tab menu also restarts a running shell. |
| Early failure | A shell that fails before any input, like a WSL launch error, restarts after 2, 4 and 8 seconds, then waits for “Restart”. |
| Closing a tab | “×” or middle click ends the shell. Browser tabs close the same way. |
| Quitting the app | Ends every shell and program inside. |

## Disk

Output stays in memory and is never written to disk.
