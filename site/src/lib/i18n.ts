export const LANGS = ['en', 'ja'] as const;
export type Lang = (typeof LANGS)[number];

export function isLang(value: string | undefined): value is Lang {
	return (LANGS as readonly (string | undefined)[]).includes(value);
}

export function langOf(pathname: string): Lang {
	const first = pathname.split('/')[1];
	return isLang(first) ? first : 'en';
}

export const LANG_COOKIE = 'lang';

export function redirectTo(pathname: string, cookie: string | null, country: string | undefined): string | null {
	if (langOf(pathname) !== 'en' || /\.\w+$/.test(pathname)) return null;
	const chosen = cookie?.match(/(?:^|;\s*)lang=([\w-]+)(?:;|$)/)?.[1];
	const lang = isLang(chosen) ? chosen : country === 'JP' ? 'ja' : 'en';
	return lang === 'en' ? null : localize(pathname, lang);
}

export function localize(path: string, lang: Lang): string {
	const from = langOf(path);
	const bare = from === 'en' ? path : path.slice(from.length + 1) || '/';
	if (lang === 'en') return bare;
	return bare === '/' ? `/${lang}` : `/${lang}${bare}`;
}

const en = {
	languageName: 'English',
	language: 'Language',
	skip: 'Skip to content',
	menu: 'Menu',
	site: 'Site',
	search: 'Search',
	searchHint: 'Search pages and headings',
	searchFailed: 'Could not load the search index',
	loading: 'Loading…',
	noHits: (query: string) => `No pages match “${query}”`,
	download: 'Download',
	changelog: 'Changelog',
	noReleases: 'No releases yet.',
	noRelease: ['No release on ', ' yet.'],
	prerelease: 'Prerelease',
	features: 'Features',
	screens: 'Screens',
	overview: 'Overview',
	onThisPage: 'On this page',
	previous: 'Previous',
	next: 'Next',
	updated: 'Updated',
	uncommitted: 'uncommitted',
	asOf: (version: string) => `As of ${version}`,
	suggest: 'Suggest a change',
	viewMarkdown: 'View Markdown',
	copy: 'Copy',
	codeCopyFailed: 'Could not copy',
	copyMarkdown: 'Copy Markdown',
	teachAI: 'Teach AI',
	teachPrompt: (url: string) => `Read ${url} and help me based on it.`,
	teachFailed: 'Could not copy',
	copied: 'Copied',
	copyFailed: 'Could not copy Markdown',
	theme: 'Theme',
	light: 'Light',
	dark: 'Dark',
	image: 'Image',
	close: 'Close',
	fit: 'Fit to window',
	actualSize: 'Actual size',
	docs: 'Docs',
	home: 'Home',
	notFound: 'Page not found',
	pageFailed: 'Could not show the page',
	headingLink: 'Link to this heading',
	installLead: 'One-Line Install',
	installBuild: 'Build from Source',
	installDescription: 'Install with one line, a download from GitHub Releases or a build from source.',
	llmsMarkdown: 'Add `.md` to any page URL for Markdown.',
	llmsFull: 'All pages joined',
	sectionFeatures: 'Features',
	sectionInstall: 'Install',
	sectionBuild: 'Build'
};

export type Messages = typeof en;

const ja: Messages = {
	languageName: '日本語',
	language: '言語',
	skip: '本文へ移動',
	menu: 'メニュー',
	site: 'サイト',
	search: '検索',
	searchHint: 'ページと見出しを検索',
	searchFailed: '検索の索引を読み込めませんでした',
	loading: '読み込み中…',
	noHits: (query: string) => `「${query}」に一致するページはありません`,
	download: 'ダウンロード',
	changelog: '更新履歴',
	noReleases: 'リリースはまだありません。',
	noRelease: ['', 'にリリースはまだありません。'],
	prerelease: 'プレリリース',
	features: '機能',
	screens: '画面',
	overview: '概要',
	onThisPage: '目次',
	previous: '前へ',
	next: '次へ',
	updated: '更新日',
	uncommitted: '未コミット',
	asOf: (version: string) => `${version} 時点`,
	suggest: '変更を提案',
	viewMarkdown: 'Markdown を表示',
	copy: 'コピー',
	codeCopyFailed: 'コピーできませんでした',
	copyMarkdown: 'Markdown をコピー',
	teachAI: 'AI に教える',
	teachPrompt: (url: string) => `${url} を読んで、この内容に沿って手伝ってください。`,
	teachFailed: 'コピーできませんでした',
	copied: 'コピーしました',
	copyFailed: 'Markdown をコピーできませんでした',
	theme: 'テーマ',
	light: 'ライト',
	dark: 'ダーク',
	image: '画像',
	close: '閉じる',
	fit: '画面に合わせる',
	actualSize: '実寸',
	docs: 'ドキュメント',
	home: 'トップ',
	notFound: 'ページが見つかりません',
	pageFailed: 'ページを表示できませんでした',
	headingLink: 'この見出しへのリンク',
	installLead: 'コマンドでインストール',
	installBuild: 'ソースからビルド',
	installDescription: '1 行のコマンド、GitHub Releases からのダウンロード、ソースからのビルドの 3 通り。',
	llmsMarkdown: 'ページの URL の末尾に `.md` を付けると Markdown で読めます。',
	llmsFull: '全ページをまとめたファイル',
	sectionFeatures: '機能',
	sectionInstall: 'インストール',
	sectionBuild: 'ビルド'
};

export const MESSAGES: Record<Lang, Messages> = { en, ja };
