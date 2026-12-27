# 完成工单

在任务详情的“完成工单”中发行，在命令行中使用。应用退出时也能使用。

![](images/tickets-open-2x.webp)

![](images/tickets-dialog-2x.webp)

```sh
malakt-mahoz redeem <工单> --message "已发布"                  # 写完成报告并完成任务
malakt-mahoz redeem <工单> --message-file report.md
malakt-mahoz ticket <工单>                                    # 不使用工单查看任务
```

| 项目 | 行为 |
| --- | --- |
| 范围 | 为自己发行的工单完成整个任务。为其他负责人发行的工单只完成其本人部分。 |
| 密钥字符串 | 工单字符串只在发行时显示一次。数据库只保存 SHA-256 哈希。 |
| 有效期 | 发行起 400 天。用两次时返回第一次的完成报告。 |
| 输入 | 也可用环境变量 `MALAKT_MAHOZ_TICKET` 代替参数。 |
| 输出 | 一行 JSON。退出码成功为 0，失败为 1，用法错误为 2。 |
