# Artifact

由 bot 或自己制作的单页。

打开的页面用 `Ctrl/⌘ + E` 编辑，用 `Ctrl/⌘ + S` 保存。

| 类型 | 内容 |
| --- | --- |
| HTML | 单个文件即完整的页面。可使用 CSS、JavaScript、localStorage。 |
| Markdown | 支持表格和清单的 GFM。按应用主题以浅色或深色显示。 |
| 组合 | 把其他 Artifact 作为部件排列的页面 |

在说明和评论中可以用 `malakt-mahoz://artifact/<ID>` 链接 Artifact。

## 保存

每个最大 4 MB。每次保存增加一个历史版本。删除 Artifact 时版本也一并删除，按 `Ctrl/⌘ + Z` 恢复。删除任务时，其 Artifact 也会删除。

## 页面隔离

每个页面在独立的来源 `artifact://a<ID>/` 中打开。

| 项目 | 行为 |
| --- | --- |
| 存储 | 包括 localStorage 在内的存储按 Artifact 分开。 |
| 已删除的 Artifact | 存储保留。撤销删除后用同一存储打开。 |
| 外部文件 | 可以加载 cdnjs.cloudflare.com、cdn.jsdelivr.net、unpkg.com 的脚本、样式和字体。图片请嵌入页面。 |
| `fetch` | 可以发送到外部的 `http` 和 `https` API。每个 Artifact 和目标都需要授权。还需要应用处于解锁状态。 |

## 读取任务数据

HTML 页面的 JavaScript 可以读取应用数据。向 `window.malakt.call(name, args)` 传入以 `list_` 或 `get_` 开头的[工具](https://github.com/ema0315/malakt-mahoz/blob/main/docs/api.md)名称，返回结果 JSON 的 Promise。每次打开时读取当前数据。

```html
<ul id="list"></ul>
<script type="module">
  const { tasks } = await window.malakt.call("list_tasks", { include_done: true });
  list.innerHTML = tasks.map((t) => `<li>${t.title} ${t.status}</li>`).join("");
</script>
```

| 项目 | 行为 |
| --- | --- |
| 工具 | 可以使用读取应用数据的工具。应用内 AI 专用的 Shell、GitHub、Slack 工具不在范围内。 |
| 锁定 | 需要应用处于解锁状态。 |
| 范围 | Artifact 页面自身的脚本 |
