# TUI

使用 `malakt` 可以在任意终端中以面板显示任务、bot 和 Shell。数据与应用共用。

![](images/tui-panes.webp)

| 命令 | 行为 |
| --- | --- |
| `malakt` | 打开界面。 |
| `malakt add <标题>` | 添加任务。`--workspace` 指定名称或 ID。 |
| `malakt prefix <按键>` | 像 `malakt prefix ctrl+g` 这样更改前缀键。 |
| `malakt stop` | 结束后台进程。 |
| `malakt update` | 更新到最新版本。请先关闭应用。 |

用 `--profile <ID>` 选择配置文件。

## 快捷键

先按前缀键再按其他键。默认是 `Ctrl + B`。按 `?` 显示列表。按两次前缀键会把该键发给 Shell。

| 按键 | 行为 |
| --- | --- |
| `v` | 向右分割。 |
| `Space` | 选择面板显示的内容。 |
| `s` | 切换菜单显示。 |
| `Ctrl + L` | 锁定。 |
| `q` | 关闭界面。不带前缀键的 `Ctrl + Q` 也可关闭。 |

关闭界面后 bot 和 Shell 继续运行。再次运行 `malakt` 会从上次处继续显示。

![](images/tui-home.webp)

![](images/tui-task.webp)

## 与应用的关系

应用退出期间，重复任务、定时任务、截止日期通知、每日问候和定期检查由 TUI 执行。[例行任务](routine.md)在打开应用时执行。

## WSL

WSL 中的 `malakt` 启动 Windows 的 `malakt.exe`，使用 Windows 应用的数据。
