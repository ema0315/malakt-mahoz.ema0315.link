# Startup

Set it in “Settings” › “General” › “Startup”. The app registers itself with the OS at these places.

![](images/startup-setting-2x.webp)

| OS | Entry |
| --- | --- |
| Windows | `Malakt Mahoz` under the registry key `HKCU\Software\Microsoft\Windows\CurrentVersion\Run` |
| macOS | `~/Library/LaunchAgents/io.github.ema0315.malakt-mahoz.plist`, which opens the `.app` with `open -a` |
| Linux | `~/.config/autostart/io.github.ema0315.malakt-mahoz.desktop` |

| Topic | Behavior |
| --- | --- |
| [Profiles](profiles.md) | One entry per profile. Other profiles use `Malakt Mahoz <ID>` on Windows and `io.github.ema0315.malakt-mahoz.<ID>` on macOS and Linux, and launch with `--profile <ID>`. On macOS the `.app` opens as a new process with `open -n`. Deleting a profile removes its entry. |
| Rights | No admin rights. The entry is for your user only. |
| State | The switch follows the OS entry. Disabling the app in Task Manager turns the switch off too. |
| Moved app | Launch once from the new place to register it again. |
| macOS Downloads | An app running from the download folder cannot register. Move it to “Applications” first. |
| MCP | Only the app starts at login. Agents still start [`malakt-mahoz mcp`](mcp.md), and it ends with the app. |
