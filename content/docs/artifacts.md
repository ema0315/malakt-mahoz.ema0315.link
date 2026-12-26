# Artifacts

A single page made by a bot, for content that reads better as a page than as text: tables, charts, diagrams, dashboards and long documents. It opens in a tab of the in-app browser.

## Making and Editing

Ask a bot to chart the progress of a workspace or turn a table into a page. Ask again to change it, and the bot rewrites the same artifact while an open tab updates in place.

You can also make one by hand. Open “Artifacts” in the side menu and pick HTML or Markdown with “＋”. It is made at once with a default title ready to edit. The pencil edits title, kind and content, with syntax colors and line numbers. If a bot or another window changes the same field while you edit, saving stops and tells you. “Reload” loads the current content.

| Kind | Content |
| --- | --- |
| HTML | One self-contained page. CSS, JavaScript and localStorage work. |
| Markdown | GFM with tables and checklists, shown in light or dark to match the OS. |

## Opening

| Place | How |
| --- | --- |
| List | “Artifacts” in the side menu. Click a row to open it. The trash deletes it and `Ctrl/⌘ + Z` brings it back. |
| Bot reply | Click the chip in the reply. |
| Task detail | Artifacts of a task appear as chips under the title next to URLs. × deletes, `Ctrl/⌘ + Z` brings back. |
| Description, comment | `malakt-mahoz://artifact/<ID>` becomes a chip with the current title. |

A chip opens a browser tab, or shows the tab already open for it. Open tabs come back after a restart.

## Storage

The database keeps only the current version, up to 4 MB each. Earlier versions live only in the in-memory `Ctrl/⌘ + Z` record and vanish at quit. Deleting a task deletes its artifacts. Artifacts go to `data/artifacts.json` in the export zip.

## Page Sandbox

Each page opens at its own origin, `artifact://a<ID>/`.

| Topic | Behavior |
| --- | --- |
| Storage | localStorage and other storage are per artifact, unreadable by other artifacts and web pages. |
| Deleted artifact | Its storage stays. Undo reopens it with the same storage. |
| Files | The page comes from the database, so local files cannot be read. |
| Network | Only scripts, styles and fonts from cdnjs.cloudflare.com, cdn.jsdelivr.net and unpkg.com. No `fetch`, outside images or form posts. |
| Links | Web links open in a new tab. The artifact tab stays. |

## Reading Task Data

JavaScript in an HTML page can read app data. `window.malakt.call(name, args)` takes a [tool](https://github.com/ema0315/malakt-mahoz/blob/main/docs/api.md) name starting with `list_` or `get_` and returns a Promise of its JSON result. Each open reads live data, so the numbers stay current.

```html
<ul id="list"></ul>
<script type="module">
  const { tasks } = await window.malakt.call("list_tasks", { include_done: true });
  list.innerHTML = tasks.map((t) => `<li>${t.title} ${t.status}</li>`).join("");
</script>
```

| Topic | Behavior |
| --- | --- |
| Read only | Write tools, local file tools and app AI only tools for shell, GitHub and Slack are refused with a reason. |
| Lock | Nothing can be read while the app is locked. |
| Scope | Artifact pages only. Web pages and an `iframe` inside a page cannot call it. |
| Navigation | A page that moved away after asking gets no answer. |

## AI Tools

`list_artifacts`, `get_artifact`, `create_artifact`, `update_artifact` and `delete_artifact`, also over [MCP](mcp.md). `edits` of `update_artifact` changes part of the content.
