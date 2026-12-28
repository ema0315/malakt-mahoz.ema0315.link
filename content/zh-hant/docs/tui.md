# TUI

使用 `malakt` 可以在任意終端中以面板顯示任務、bot 和 Shell。資料與應用程式共用。

![](images/tui-panes.webp)

| 命令 | 行為 |
| --- | --- |
| `malakt` | 開啟介面。 |
| `malakt add <標題>` | 新增任務。`--workspace` 指定名稱或 ID。 |
| `malakt prefix <按鍵>` | 像 `malakt prefix ctrl+g` 這樣更改字首鍵。 |
| `malakt stop` | 結束後台程序。 |
| `malakt update` | 更新到最新版本。請先關閉應用程式。 |

用 `--profile <ID>` 選擇配置檔案。

## 快捷鍵

先按字首鍵再按其他鍵。預設是 `Ctrl + B`。按 `?` 顯示清單。按兩次字首鍵會把該鍵發給 Shell。

| 按鍵 | 行為 |
| --- | --- |
| `v` | 向右分割。 |
| `Space` | 選擇面板顯示的內容。 |
| `s` | 切換選單顯示。 |
| `Ctrl + L` | 鎖定。 |
| `q` | 關閉介面。不帶字首鍵的 `Ctrl + Q` 也可關閉。 |

關閉介面後 bot 和 Shell 繼續執行。再次執行 `malakt` 會從上次處繼續顯示。

![](images/tui-home.webp)

![](images/tui-task.webp)

## 與應用程式的關係

應用程式退出期間，重複任務、排程任務、截止日期通知、每日問候和定期檢查由 TUI 執行。[例行任務](routine.md)在開啟應用程式時執行。

## WSL

WSL 中的 `malakt` 啟動 Windows 的 `malakt.exe`，使用 Windows 應用程式的資料。
