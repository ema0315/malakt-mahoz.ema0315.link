# 完成工單

在任務詳情的“完成工單”中發行，在命令列中使用。應用程式退出時也能使用。

![](images/tickets-open-2x.webp)

![](images/tickets-dialog-2x.webp)

```sh
malakt-mahoz redeem <工單> --message "已釋出"                  # 寫完成報告並完成任務
malakt-mahoz redeem <工單> --message-file report.md
malakt-mahoz ticket <工單>                                    # 不使用工單檢視任務
```

| 項目 | 行為 |
| --- | --- |
| 範圍 | 為自己發行的工單完成整個任務。為其他負責人發行的工單隻完成其本人部分。 |
| 金鑰字串 | 工單字串只在發行時顯示一次。資料庫只儲存 SHA-256 雜湊。 |
| 有效期 | 發行起 400 天。用兩次時返回第一次的完成報告。 |
| 輸入 | 也可用環境變數 `MALAKT_MAHOZ_TICKET` 代替參數。 |
| 輸出 | 一行 JSON。結束代碼成功為 0，失敗為 1，用法錯誤為 2。 |
