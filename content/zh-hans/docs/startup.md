# 开机启动

在“设置”›“通用”›“开机启动”中设置。应用注册到系统的以下位置。

![](images/startup-setting-2x.webp)

| 系统 | 注册位置 |
| --- | --- |
| Windows | 注册表键 `HKCU\Software\Microsoft\Windows\CurrentVersion\Run` 的 `Malakt Mahoz` |
| macOS | `~/Library/LaunchAgents/io.github.ema0315.malakt-mahoz.plist`。用 `open -a` 打开 `.app`。 |
| Linux | `~/.config/autostart/io.github.ema0315.malakt-mahoz.desktop` |

| 项目 | 行为 |
| --- | --- |
| [配置文件](profiles.md) | 按配置文件注册。非默认配置文件在 Windows 上注册为 `Malakt Mahoz <ID>`，在 macOS 和 Linux 上注册为 `io.github.ema0315.malakt-mahoz.<ID>`，带 `--profile <ID>` 启动。macOS 上用 `open -n` 以新进程打开 `.app`。删除配置文件时注册也删除。 |
| 状态 | 开关跟随系统的注册状态。在任务管理器中停用后开关也变为关。 |
| 移动应用 | 从新位置启动一次后重新注册。 |
| macOS | 请先把应用移到“应用程序”。 |
