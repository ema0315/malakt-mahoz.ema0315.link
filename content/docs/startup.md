# Startup

Turn on “Open at login” in “Settings” › “General” › “Startup” to launch the app at login. Off by default.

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
| State | The switch shows the OS entry as is. Disabling it in the Task Manager startup apps turns the switch off. Turning it on in the app enables it again. |
| Location | The entry points at the running app, the `.app` on macOS. Auto update replaces the app in place, so the entry keeps working. |
| Moved app | Launch once from the new place to register it again. |
| macOS Downloads | An app running from the download folder cannot register. Move it to “Applications” first. |
| MCP | Only the app starts at login. Agents still start [`malakt-mahoz mcp`](mcp.md), and it ends with the app. |

## AI and MCP

Ask a bot to register startup and it uses `autostart` of `set_app_options`. Over MCP, read with `get_autostart` and switch with `set_autostart` and `{"enabled": true}`. The command `malakt-mahoz call set_autostart '{"enabled":true}'` does the same.
