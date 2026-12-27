# 终端

## Shell

![](images/terminal-open-2x.webp)

| 系统 | Shell |
| --- | --- |
| Windows | WSL 发行版、PowerShell、Windows PowerShell、命令提示符。优先 WSL，没有时用 PowerShell。 |
| macOS、Linux | `$SHELL` 的登录 Shell 和 `/etc/shells` 中的 Shell。macOS 是 zsh。 |

## 从任务打开

从任务详情打开的终端在工作区设置的“终端文件夹”中启动。没有设置时在主文件夹启动。`MALAKT_TASK_ID`、`MALAKT_TASK_TITLE`、`MALAKT_WORKSPACE` 中是任务 ID、标题和工作区名。

## MCP

打开终端时，向该 Shell 的 Claude Code 和 Cursor 注册应用的 [MCP 服务器](mcp.md)。

| 项目 | 行为 |
| --- | --- |
| Claude Code | 与 `claude mcp add --scope user` 相同。需要 `claude`。 |
| Cursor | 追加到 `~/.cursor/mcp.json`。需要 `~/.cursor`。 |
| 移动应用 | 下次打开终端时重新注册。 |
| WSL | 放置 `~/.malakt-mahoz/bin/malakt-mahoz` 并注册。它启动 `/mnt/c/...` 中的 Windows 应用。代理退出 1 秒后用 `taskkill.exe` 停止 Windows 的 MCP 服务器。中断时立即停止。有 `~/.local/bin` 时也在那里放一个名为 `malakt-mahoz` 的副本。 |
| 命令 | WSL 以外可用 `malakt-mahoz` 调用应用。 |

## 字体

逐字使用设置中“等宽字体”列表里第一个包含该字符的字体。内置 JetBrainsMono Nerd Font Mono。

## 快捷键

在终端中，`Ctrl + C`、`Esc`、`Ctrl + L` 这类按键先发给程序，再轮到应用快捷键。`Shift + Enter` 作为换行送达。

| 按键 | 行为 | macOS |
| --- | --- | --- |
| `Ctrl + Shift + T` | 新终端 | `⌘ + T` |
| `Ctrl + Shift + W` | 关闭标签页 | `⌘ + W` |
| `Ctrl + Tab`、`Ctrl + Shift + Tab` | 下一个、上一个标签页 | |
| `Ctrl + Alt + 1〜9` | 对应编号的标签页。9 为最后一个 | `⌘ + 1〜9` |
| `F11` | 全屏 | `⌃ + ⌘ + F` |

## 浏览器标签页快捷键

macOS 上用 `⌘` 代替 `Ctrl`。

| 按键 | 行为 |
| --- | --- |
| `Ctrl + R`、`F5` | 重新加载 |
| `Alt + ←`、`Alt + →` | 后退、前进。macOS 为 `⌘ + [`、`⌘ + ]`。 |
| `Ctrl + L`、`Alt + D`、`F6` | URL 栏 |
| `Ctrl + T` | 新标签页 |
| `Ctrl + W` | 关闭 |
| `Ctrl + Shift + T` | 重新打开关闭的标签页 |
| `Ctrl + Tab`、`Ctrl + 1〜9` | 切换标签页 |
| `Ctrl + F` | 页内查找。`Enter` 和 `F3` 下一个，`Shift + Enter` 上一个，`Esc` 关闭。 |
| `Ctrl + P` | 打印、保存为 PDF |
| `Ctrl + J` | 下载。macOS 为 `⌥ + ⌘ + L`。浏览器以外用 `Ctrl + J` 打开 bot。 |
| `F11` | 全屏 |

用 `Ctrl + ?`、`Ctrl + /`、`F1` 打开快捷键列表。macOS 为 `⌘ + ?`。终端中 `Ctrl + /` 和 `F1` 发给程序。

## 下载与 PDF

下载的文件进入系统下载文件夹。有同名文件时确认保存位置和名称。

| 项目 | 行为 |
| --- | --- |
| 打印设置 | 每张页数可在 Windows 和 Linux 上设置，页眉页脚可在 macOS 和 Windows 上设置。 |
| PDF 字体 | 嵌入 PDF。有无法嵌入的字体时删除已保存的 PDF，并在列表中以失败显示字体名。 |
| 保存位置 | 在“设置”›“通用”›“数据”的“下载保存位置”中更改。开启“每次询问保存位置”后，取消确认的文件留在原处。 |
| “日期文件夹” | `yyyy`、`yy`、`mm`、`dd` 是日期，`/` 表示嵌套，`'…'` 表示文字本身。也适用于 PDF。 |
| 下载列表 | 删除条目后文件保留。 |

## 复制与粘贴

`Ctrl + Shift + C` 复制，`Ctrl + Shift + V` 或 `Shift + Insert` 粘贴。macOS 用 `⌘ + C` 和 `⌘ + V`。Windows 和 Linux 上选中文字时 `Ctrl + C` 也能复制。Windows 上 `Ctrl + V` 也能粘贴。

在支持鼠标的程序中选择文字时，按住 `Shift` 操作。

## 链接

按住 `Ctrl` 点击用默认浏览器打开。macOS 用 `⌘`。支持 `http://` 和 `https://`。

## 回滚

用滚轮或 `Shift + PageUp / PageDown` 可回看 5,000 行。输出保存在内存中。

## 结束

| 事件 | 结果 |
| --- | --- |
| 失败 | 保留显示输出和退出码。 |
| 启动后立即失败 | 在 2、4、8 秒后重启，最多 3 次。 |
| 关闭标签页 | 运行中的终端移到后台继续运行。用标签页右键菜单的“退出”结束。 |
| 退出应用 | 结束所有 Shell 及其中的程序。 |
