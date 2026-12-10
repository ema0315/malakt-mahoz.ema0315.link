# malakt-mahoz.ema0315.link

Malakt Mahoz のドキュメントサイトです。

- `content/`: サイトの文書（`README.md` がトップ、`docs/*.md` が各ページ、`docs/images` が画像）
- `site/`: SvelteKit + shadcn-svelte のサイト。`mise run site` で手元で開き、`mise run site-build` で `site/build` に書き出す
- `.github/workflows/deploy.yml`: main への push と、アプリの GitHub Releases の変化（5 分ごとに見る）で、Cloudflare Workers に出す

## デプロイ後チェックと Cloudflare Access

公開サイトは Cloudflare Access で保護されています。Deploy docs site ワークフローのデプロイ後チェックは、Access の Service Auth 用トークンで `curl` します。

1. Zero Trust ダッシュボードで **Access** → **Service Auth** → **Create service token** でトークンを作成する
2. **Access** → **Applications** で `malakt-mahoz.ema0315.link` のアプリに **Service Auth** ポリシーを追加し、そのトークンを許可する
3. このリポジトリの GitHub Actions secrets に `CF_ACCESS_CLIENT_ID` と `CF_ACCESS_CLIENT_SECRET` を登録する

未設定のままではデプロイ後チェックのステップが失敗します。Wrangler 用の `CF_ID` と `CF_TOKEN` とは別の秘密情報です。
