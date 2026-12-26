# Artifacts

Pages made by bots or by you.

`Ctrl/⌘ + E` edits an open page and `Ctrl/⌘ + S` saves.

| Kind | Content |
| --- | --- |
| HTML | One self-contained page. CSS, JavaScript and localStorage work. |
| Markdown | GFM with tables and checklists, in the light or dark theme of the app |
| Composed | A page that arranges other artifacts as parts |

`malakt-mahoz://artifact/<ID>` in a description or comment links to an artifact.

## Storage

Each artifact holds up to 4 MB. Every save adds a version to the history. Deleting the artifact deletes its versions, and `Ctrl/⌘ + Z` restores them. Deleting a task also deletes its artifacts.

## Page Sandbox

Each page opens at its own origin, `artifact://a<ID>/`.

| Topic | Behavior |
| --- | --- |
| Storage | localStorage and other storage are per artifact. |
| Deleted artifact | Its storage stays. Undo reopens it with the same storage. |
| External files | Scripts, styles and fonts load from cdnjs.cloudflare.com, cdn.jsdelivr.net and unpkg.com. Embed images in the page. |
| `fetch` | Reaches external `http` and `https` APIs after you allow each destination per artifact. The app must be unlocked. |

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
| Tools | Tools that read app data. The app AI only tools for shell, GitHub and Slack are excluded. |
| Lock | The app must be unlocked. |
| Scope | Scripts of the artifact page itself |
