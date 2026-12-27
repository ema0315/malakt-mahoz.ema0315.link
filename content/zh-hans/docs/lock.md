# 锁定

启用锁定后，启动时和锁定后要求系统通行密钥。Windows 使用 Windows Hello，macOS 使用 Touch ID，Linux 使用 fprintd。

在“设置”›“安全”›“锁定”中设置。

![](images/lock-setting-2x.webp)

## 快捷键

按 `Ctrl + Shift + L`，macOS 为 `⇧⌘L`，进行锁定。终端和应用内浏览器中也可使用。在一个窗口解锁后，所有窗口都解锁。

## 锁定期间

| 项目 | 行为 |
| --- | --- |
| 无操作时间 | 按包括 bot 和 Shell 在内的所有窗口的操作计算，睡眠时间也计入。 |
| 通知 | [截止日期通知](notices.md)和完成报告仍会送达系统。 |
| 定期检查 | 链接的[定期检查](ai.md)继续运行，有进展时评论到任务上。 |
