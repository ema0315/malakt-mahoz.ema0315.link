# 配置文件

所有数据按配置文件分开。

打开其他配置文件时，bot 和正在运行的处理继续进行。

只能删除添加的配置文件中当前以外的。删除配置文件时其数据全部删除。

**此操作无法撤销。**

## 保存位置

| 项目 | 位置 |
| --- | --- |
| 配置文件列表 | 系统数据文件夹的 `malakt-mahoz/profiles.json` |
| 默认数据 | `malakt-mahoz/data.sqlite3` |
| 其他配置文件 | `malakt-mahoz/profiles/<ID>/data.sqlite3`。附件和浏览器数据也在同一位置。 |
| API 密钥和令牌 | 系统钥匙串。默认为 `malakt-mahoz`，其他为 `malakt-mahoz.<ID>`。 |

## 命令行

| 项目 | 行为 |
| --- | --- |
| 启动 | `malakt-mahoz --profile <ID>`。也可像 `malakt-mahoz --profile <ID> mcp` 这样用于命令。 |
| 应用内终端 | 在其中运行的代理的 MCP 使用该窗口的配置文件。 |
| MCP 设置 | 复制的注册命令和 `mcp config` 输出中包含 `MALAKT_MAHOZ_PROFILE`。 |
| 优先顺序 | `--profile` 优先于从应用内终端继承的 `MALAKT_MAHOZ_DB`。 |
| 数据位置 | 用 `MALAKT_MAHOZ_DATA` 可更改所有配置文件的父文件夹。 |
