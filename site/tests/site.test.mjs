import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { imageSize } from 'image-size';
import { load, site as siteDir } from './vite.mjs';

process.env.MALAKT_SITE_RELEASES = 'skip';
delete process.env.SITE_URL;

const root = path.resolve(siteDir, '..', 'content');
const read = (rel) => fs.readFileSync(path.join(root, rel), 'utf8');
const lib = await load('/src/lib/server/site.ts');
const routes = await load('/src/lib/server/routes.ts');
const { TABS, REPO, REPO_URL, APP_NAME, suggestUrl } = await load('/src/lib/nav.ts');
const { headingIds, phoneImage } = await load('/src/lib/server/markdown.ts');
const { MESSAGES, localize } = await load('/src/lib/i18n.ts');
const LANGS = lib.readyLangs();
const site = await lib.getSite();
const sites = Object.fromEntries(await Promise.all(LANGS.map(async (lang) => [lang, await lib.getSite(lang)])));

const images = fs.readdirSync(path.join(root, 'docs/images'));
const pair = images.find((f) => /-light\.\w+$/.test(f) && images.includes(f.replace('-light', '-dark')));
const single = images.find((f) => !/-(light|dark)\.\w+$/.test(f));

const table = () => ({
	pages: new Map([
		['README.md', '/'],
		['docs/q7xk2mvp.md', '/docs/q7xk2mvp']
	]),
	anchors: new Map([['docs/q7xk2mvp.md', new Set(['k3vb8wza'])]])
});

const entriesOf = (lang) =>
	TABS.flatMap((t) =>
		t.groups.flatMap((g) =>
			g.pages.map((e) => ({ tab: t.id, base: localize(t.base, lang), group: g.title[lang], slug: e.slug, label: e.label?.[lang], kind: e.kind ?? 'doc' }))
		)
	);
const entries = entriesOf('en');
const fullTable = (lang = 'en') => {
	const t = { pages: new Map([[lib.sourceOf('README.md', lang), localize('/', lang)]]), anchors: new Map() };
	for (const e of entriesOf(lang).filter((e) => e.kind === 'doc')) {
		const source = lib.sourceOf(`docs/${e.slug}.md`, lang);
		t.pages.set(source, `${e.base}/${e.slug}`);
		t.anchors.set(source, headingIds(read(source)));
	}
	return t;
};
const outline = (source) => {
	const md = read(source).replace(/```.*?```/gs, '\n```\n');
	return {
		headings: [...md.matchAll(/^(#+) /gm)].map((m) => m[1].length),
		images: [...md.matchAll(/!\[\]\((\S+?)\)/g)].map((m) => m[1]),
		rows: md.match(/^\|/gm)?.length ?? 0,
		code: md.match(/^```$/gm)?.length ?? 0,
		links: [...md.matchAll(/\]\((\w+\.md)/g)].map((m) => m[1]).sort()
	};
};

const place = (site, url, shown = site) => {
	if (!url) return url;
	const [path, hash] = url.split('#');
	if (!hash) return path;
	const own = site === shown ? path : localize(path, site.lang);
	return `${path}#${site.pages.find((p) => p.url === own).headings.findIndex((h) => h.id === hash)}`;
};

test('every translated document has the same headings, images, tables, code and links as the english one', () => {
	for (const lang of LANGS.filter((l) => l !== 'en')) {
		for (const e of entries.filter((e) => e.kind === 'doc')) {
			assert.deepEqual(outline(`${lang}/docs/${e.slug}.md`), outline(`docs/${e.slug}.md`), `${lang} ${e.slug}`);
		}
		assert.deepEqual(
			sites[lang].readme.features.map((f) => place(sites[lang], f.url)),
			sites.en.readme.features.map((f) => place(sites.en, f.url && localize(f.url, lang), sites[lang]))
		);
		assert.deepEqual(sites[lang].readme.install, sites.en.readme.install);
		assert.equal(sites[lang].readme.shots.length, sites.en.readme.shots.length);
	}
});

test('a language is shown only when its top page and every document exist', () => {
	const all = () => true;
	assert.deepEqual(lib.readyLangs(all), ['en', 'ja', 'ko', 'zh-hans', 'zh-hant']);
	assert.deepEqual(lib.readyLangs((rel) => rel !== 'ko/README.md'), ['en', 'ja', 'zh-hans', 'zh-hant']);
	assert.deepEqual(lib.readyLangs((rel) => rel !== `zh-hans/docs/${entries.find((e) => e.kind === 'doc').slug}.md`), ['en', 'ja', 'ko', 'zh-hant']);
	assert.deepEqual(lib.readyLangs(() => false), ['en', 'ja']);
});

test('the repository of the site is the one on github', () => {
	assert.equal(REPO_URL, `https://github.com/${REPO}`);
	assert.equal(APP_NAME, 'Malakt Mahoz');
});

test('suggestUrl opens a new idea in the discussions of the app with the title and url of the page', () => {
	const url = new URL(suggestUrl('q7xk & r9tn', 'https://k3vb.example/ja/docs/m2pd'));
	assert.equal(url.origin + url.pathname, `${REPO_URL}/discussions/new`);
	assert.deepEqual(Object.fromEntries(url.searchParams), {
		category: 'ideas',
		title: 'q7xk & r9tn: ',
		body: 'https://k3vb.example/ja/docs/m2pd\n\n'
	});
});

test('readmeSection gives the text under a level two heading up to the next one', () => {
	const md = '# q7xk\n\n## r9tn\n\n日本国民は\n\n### k3vb\n\nx8hc\n\n## m2pd\n\nt4wz\n';
	assert.equal(lib.readmeSection(md, 'r9tn'), '日本国民は\n\n### k3vb\n\nx8hc');
	assert.equal(lib.readmeSection(md, 'm2pd'), 't4wz');
});

test('rewriteMarkdown turns links into absolute markdown urls of the site', () => {
	const md = [
		'[a](docs/q7xk2mvp.md#k3vb8wza "r9tn")',
		'[b](https://q7xk2mvp.example/)',
		'[c](#k3vb8wza)',
		`![d](docs/images/${single})`
	].join('\n');
	assert.equal(
		lib.rewriteMarkdown(md, 'README.md', table(), 'https://q7xk2mvp.example'),
		[
			'[a](https://q7xk2mvp.example/docs/q7xk2mvp.md#k3vb8wza "r9tn")',
			'[b](https://q7xk2mvp.example/)',
			'[c](#k3vb8wza)',
			`![d](https://q7xk2mvp.example/images/${single})`
		].join('\n')
	);
});

test('parseReadme reads the tagline, the screenshots and the features', () => {
	const md = [
		'# q7xk2mvp',
		'',
		'[![r9tn](https://q7xk2mvp.example/r9tn.svg)](https://q7xk2mvp.example/)',
		'![k3vb](https://q7xk2mvp.example/k3vb.svg)',
		'',
		'日本国民は ',
		'',
		`<img alt="x8hc" src="docs/images/${pair}">`,
		`<img alt="m2pd" src="docs/images/${single}">`,
		'',
		'## Features',
		'',
		'### w5hd',
		'',
		'| Feature | Summary |',
		'| --- | --- |',
		'| [t4wz](docs/q7xk2mvp.md) | 正当に選挙された |',
		'| v6qr | `g7ls` と **国会** と [代表者](https://q7xk2mvp.example/) |',
		'',
		'## Install',
		'',
		'```sh',
		'q7xk | sh',
		'```',
		'',
		'```powershell',
		'r9tn | iex',
		'```',
		'',
		'## k3vb',
		'',
		'- **x8hc**: m2pd'
	].join('\n');
	const problems = [];
	const readme = lib.parseReadme(md, table(), problems);
	assert.deepEqual(problems, []);
	assert.equal(readme.tagline, '日本国民は');
	const size = (f) => {
		const { width, height } = imageSize(fs.readFileSync(path.join(root, 'docs/images', f)));
		const scale = /-2x\.\w+$/.test(f) ? 2 : 1;
		return { width: Math.round(width / scale), height: Math.round(height / scale) };
	};
	assert.deepEqual(readme.shots, [
		{ alt: 'x8hc', light: `/images/${pair}`, dark: `/images/${pair.replace('-light', '-dark')}`, ...size(pair), phone: phoneImage(`docs/images/${pair}`) },
		{ alt: 'm2pd', light: `/images/${single}`, dark: null, ...size(single), phone: phoneImage(`docs/images/${single}`) }
	]);
	assert.deepEqual(readme.features, [
		{ group: 'w5hd', name: 't4wz', text: '正当に選挙された', url: '/docs/q7xk2mvp' },
		{ group: 'w5hd', name: 'v6qr', text: 'g7ls と 国会 と 代表者', url: null }
	]);
	assert.deepEqual(readme.install, [
		{ os: 'macOS, Linux', command: 'q7xk | sh' },
		{ os: 'Windows', command: 'r9tn | iex' }
	]);
});

test('phoneImage finds the phone screen shot beside a screen shot of the same language', () => {
	const phone = phoneImage('ja/docs/images/home-light.webp');
	assert.equal(phone.light, '/images/ja/phone-home-light.webp');
	assert.equal(phone.dark, '/images/ja/phone-home-dark.webp');
	assert.equal(phoneImage('docs/images/browser-light.webp'), null);
	assert.equal(phoneImage('docs/images/home-light.webp').light, '/images/phone-home-light.webp');
});

test('siteUrl comes from SITE_URL without the trailing slash', () => {
	assert.equal(lib.siteUrl(), '');
	process.env.SITE_URL = 'https://q7xk2mvp.example/r9tn/';
	try {
		assert.equal(lib.siteUrl(), 'https://q7xk2mvp.example/r9tn');
	} finally {
		delete process.env.SITE_URL;
	}
});

test('getSite returns the same site while the documents are unchanged', async () => {
	assert.equal(await lib.getSite(), site);
	assert.equal(lib.getSite(), lib.getSite());
});

test('the site has one page per entry of the navigation in its order in every language', () => {
	for (const lang of LANGS) {
		assert.deepEqual(
			sites[lang].pages.map((p) => [p.tab, p.group, p.slug, p.url, p.kind]),
			entriesOf(lang).map((e) => [e.tab, e.group, e.slug, `${e.base}/${e.slug}`, e.kind])
		);
	}
});

test('the tabs of the site follow the navigation and list their pages', () => {
	assert.deepEqual(
		site.tabs.map((t) => [t.id, t.label, t.base, t.title, t.groups.map((g) => g.title)]),
		TABS.map((t) => [t.id, t.label.en, t.base, t.title.en, t.groups.map((g) => g.title.en)])
	);
	for (const tab of site.tabs) {
		for (const g of tab.groups) {
			assert.deepEqual(
				g.pages,
				site.pages
					.filter((p) => p.tab === tab.id && p.group === g.title)
					.map(({ tab, group, slug, url, label, title }) => ({ tab, group, slug, url, label, title }))
			);
		}
	}
});

test('a document page is rendered from its file in docs', () => {
	const e = entries.find((e) => e.kind === 'doc');
	const page = site.pages.find((p) => p.slug === e.slug);
	const md = read(`docs/${e.slug}.md`);
	assert.equal(page.source, `docs/${e.slug}.md`);
	assert.equal(page.title, md.split('\n')[0].replace(/^# /, ''));
	assert.equal(page.label, e.label ?? page.title);
	assert.equal(page.updated, execFileSync('git', ['log', '-1', '--first-parent', '--format=%cs', '--', page.source], { cwd: root, encoding: 'utf8' }).trim());
	assert.equal(page.markdown, lib.rewriteMarkdown(md, page.source, fullTable(), ''));
	assert.ok(page.html.length > 0);
	assert.equal(page.sections[0].heading, page.title);
});

test('every document page has its title as label unless the navigation names it', () => {
	for (const lang of LANGS) {
		for (const e of entriesOf(lang).filter((e) => e.kind === 'doc')) {
			const page = sites[lang].pages.find((p) => p.slug === e.slug);
			assert.equal(page.label, e.label ?? page.title);
			assert.match(page.updated, /^\d{4}-\d{2}-\d{2}$/);
		}
	}
});

test('the install page is made from the install and build sections of the readme', () => {
	const e = entries.find((e) => e.kind === 'install');
	const page = site.pages.find((p) => p.slug === e.slug);
	const readme = read('README.md');
	assert.equal(page.source, 'README.md');
	assert.equal(page.title, e.label);
	assert.equal(page.description, 'Install with one line, a download from GitHub Releases or a build from source.');
	assert.deepEqual(page.headings[0], { depth: 2, id: 'one-line-install', text: 'One-Line Install' });
	assert.deepEqual(page.headings[1], { depth: 2, id: 'download', text: 'Download' });
	assert.deepEqual(page.headings[2], { depth: 2, id: 'build-from-source', text: 'Build from Source' });
	const intro = page.intro.replace(/<[^>]+>/g, '');
	assert.match(intro, /curl -fsSL \S+\/install\.sh \| sh/);
	assert.match(intro, /irm \S+\/install\.ps1 \| iex/);
	assert.equal(
		page.markdown,
		lib.rewriteMarkdown(
			`# ${e.label}\n\n## One-Line Install\n\n${lib.readmeSection(readme, 'Install')}\n\n## Build from Source\n\n${lib.readmeSection(readme, 'Build')}\n`,
			'README.md',
			fullTable(),
			''
		)
	);
});

test('the japanese install page is made from the japanese readme', () => {
	const page = sites.ja.pages.find((p) => p.kind === 'install');
	assert.equal(page.source, 'ja/README.md');
	assert.equal(page.url, '/ja/docs/install');
	assert.deepEqual(
		page.headings.slice(0, 3).map((h) => h.text),
		[MESSAGES.ja.installLead, MESSAGES.ja.download, MESSAGES.ja.installBuild]
	);
	assert.equal(page.headings[1].id, 'download');
});

test('the extend tab has the plugins, skills and services pages and the plugins page links to the api definitions in the app repository', () => {
	assert.deepEqual(
		site.pages.filter((p) => p.tab === 'dev').map((p) => p.url),
		['/dev/plugins', '/dev/skills', '/dev/services']
	);
	const plugins = site.pages.find((p) => p.slug === 'plugins');
	assert.ok(plugins.html.includes(`href="${REPO_URL}/blob/main/docs/api.md"`));
});

test('the readme part of the site has the tagline, screenshots and features', () => {
	const problems = [];
	assert.deepEqual(site.readme, lib.parseReadme(read('README.md'), fullTable(), problems));
	assert.deepEqual(problems, []);
	assert.ok(site.readme.tagline.length > 0);
	assert.ok(site.readme.shots.length > 0);
	assert.ok(site.readme.features.length > 0);
});

test('tabEntries lists the slugs of a tab', async () => {
	assert.deepEqual(
		await routes.tabEntries('dev'),
		LANGS.flatMap((lang) => entries.filter((e) => e.tab === 'dev').map((e) => (lang === 'en' ? { slug: e.slug } : { lang, slug: e.slug })))
	);
});

test('tabIndex lists the groups of a tab with the description of each page', async () => {
	const index = await routes.tabIndex('docs');
	assert.deepEqual(index.tab, site.tabs[0]);
	assert.deepEqual(
		index.groups,
		site.tabs[0].groups.map((g) => ({
			title: g.title,
			pages: g.pages.map((p) => {
				const full = site.pages.find((x) => x.url === p.url);
				return { url: p.url, label: p.label, title: p.title, description: full.description };
			})
		}))
	);
});

test('docPage gives the page with the previous and next page of the same tab', async () => {
	const docs = site.pages.filter((p) => p.tab === 'docs');
	const first = await routes.docPage('docs', docs[0].slug);
	assert.equal(first.prev, null);
	assert.deepEqual(first.next, { url: docs[1].url, label: docs[1].label });
	assert.equal(first.latest, null);
	assert.equal('markdown' in first.page, false);
	assert.equal('sections' in first.page, false);
	assert.equal(first.page.html, docs[0].html);
	const last = await routes.docPage('docs', docs.at(-1).slug);
	assert.deepEqual(last.prev, { url: docs.at(-2).url, label: docs.at(-2).label });
	assert.equal(last.next, null);
});

test('markdownOf answers the markdown of the page', async () => {
	const page = site.pages.find((p) => p.tab === 'dev');
	const res = await routes.markdownOf('dev', page.slug);
	assert.equal(res.headers.get('content-type'), 'text/markdown; charset=utf-8');
	assert.equal(await res.text(), page.markdown);
});

test('the layout renders every page on request without a trailing slash and loads the tabs', async () => {
	const layout = await load('/src/routes/+layout.ts');
	assert.equal(layout.prerender, undefined);
	assert.equal(layout.trailingSlash, 'never');
	const server = await load('/src/routes/+layout.server.ts');
	for (const lang of LANGS) {
		const url = new URL(`https://q7xk2mvp.example${localize('/docs', lang)}`);
		assert.deepEqual(await server.load({ url }), { tabs: sites[lang].tabs, origin: '', langs: LANGS, tagline: sites[lang].readme.tagline });
	}
});

test('the top page loads the readme and the latest release', async () => {
	const top = await load('/src/routes/[[lang=lang]]/+page.server.ts');
	for (const lang of LANGS) assert.deepEqual(await top.load({ params: { lang } }), { readme: sites[lang].readme, latest: null });
});

test('the changelog loads the releases', async () => {
	const changelog = await load('/src/routes/[[lang=lang]]/changelog/+page.server.ts');
	assert.deepEqual(await changelog.load(), { releases: [] });
});

for (const tab of ['docs', 'dev']) {
	test(`the ${tab} routes load the index, the pages and their markdown`, async () => {
		const index = await load(`/src/routes/[[lang=lang]]/${tab}/+page.server.ts`);
		for (const lang of LANGS) assert.deepEqual(await index.load({ params: { lang } }), await routes.tabIndex(tab, lang));
		const page = await load(`/src/routes/[[lang=lang]]/${tab}/[slug]/+page.server.ts`);
		const slugs = await page.entries();
		assert.deepEqual(slugs, await routes.tabEntries(tab));
		assert.deepEqual(await page.load({ params: slugs[0] }), await routes.docPage(tab, slugs[0].slug));
		const md = await load(`/src/routes/[[lang=lang]]/${tab}/[slug].md/+server.ts`);
		assert.equal(md.prerender, undefined);
		assert.deepEqual(await md.entries(), slugs);
		const res = await md.GET({ params: slugs[0] });
		assert.equal(await res.text(), site.pages.find((p) => p.tab === tab && p.slug === slugs[0].slug).markdown);
		const ja = slugs.find((s) => s.lang === 'ja');
		assert.equal(await (await md.GET({ params: ja })).text(), sites.ja.pages.find((p) => p.tab === tab && p.slug === ja.slug).markdown);
	});
}

test('llms.txt lists every page with a link to its markdown and its description', async () => {
	const route = await load('/src/routes/[[lang=lang]]/llms.txt/+server.ts');
	assert.equal(route.prerender, undefined);
	const res = await route.GET({ params: {} });
	assert.equal(res.headers.get('content-type'), 'text/plain; charset=utf-8');
	const text = await res.text();
	const lines = text.split('\n');
	assert.equal(lines[0], '# Malakt Mahoz');
	assert.equal(lines[2], `> ${site.readme.tagline}`);
	assert.ok(text.includes('All pages joined: /llms-full.txt'));
	for (const tab of site.tabs) {
		for (const g of tab.groups) {
			assert.ok(lines.includes(`## ${tab.label} / ${g.title}`));
			for (const p of g.pages) {
				const full = site.pages.find((x) => x.url === p.url);
				assert.ok(lines.includes(`- [${p.title}](${p.url}.md)${full.description ? `: ${full.description}` : ''}`));
			}
		}
	}
});

test('llms-full.txt joins the markdown of every page', async () => {
	const route = await load('/src/routes/[[lang=lang]]/llms-full.txt/+server.ts');
	assert.equal(route.prerender, undefined);
	const res = await route.GET({ params: {} });
	assert.equal(res.headers.get('content-type'), 'text/plain; charset=utf-8');
	assert.equal(await res.text(), site.pages.map((p) => `<!-- ${p.url} -->\n\n${p.markdown.trim()}\n`).join('\n---\n\n'));
});

test('search.json has one entry per section of every page', async () => {
	const route = await load('/src/routes/[[lang=lang]]/search.json/+server.ts');
	assert.equal(route.prerender, undefined);
	const index = await (await route.GET({ params: {} })).json();
	assert.deepEqual(
		index,
		site.pages.flatMap((p) =>
			p.sections.map((s) => ({
				url: s.id ? `${p.url}#${s.id}` : p.url,
				page: p.label,
				group: p.group,
				heading: s.id ? s.heading : '',
				text: s.text
			}))
		)
	);
});

test('sync-images copies content/docs/images to static/images', () => {
	const out = execFileSync(process.execPath, ['scripts/sync-images.mjs'], { cwd: siteDir, encoding: 'utf8' });
	assert.ok(out.startsWith(`content/docs/images → static/images（${images.length} 個）\n`));
	assert.deepEqual(fs.readdirSync(path.join(siteDir, 'static/images')).filter((f) => !['ja', 'ko', 'zh-hans', 'zh-hant'].includes(f)).sort(), [...images].sort());
});
