# malakt-mahoz.ema0315.link

Malakt Mahoz のドキュメントサイトです。

- `content/`: サイトの文書（`README.md` がトップ、`docs/*.md` が各ページ、`docs/images` が画像）。`content/<コード>/` は各言語版
- `site/`: SvelteKit + shadcn-svelte のサイト。`mise run site` で手元で開き、`mise run site-build` で `site/build` に書き出す
- `.github/workflows/deploy.yml`: main に入った変更と、アプリの GitHub Releases の変化（5 分ごとに見る）で、Cloudflare Workers に出す
- `scripts/stack.sh`: プルリクエストをスタックに入れる。手順は [AGENTS.md](AGENTS.md)
