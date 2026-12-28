import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { TABS, type Kind, type NavPage, type NavTab, type TabId } from '#lib/nav.js';
import { LANGS, MESSAGES, REQUIRED_LANGS, localize, type Lang } from '#lib/i18n.js';
import { ROOT, darkImage, headingIds, imageInfo, parse, phoneImage, proseProblems, render, resolveHref, type Heading, type LinkTable, type Section } from './markdown';
import { getReleases, versionAt, type Release } from './releases';

export interface Page extends NavPage {
	kind: Kind;
	source: string;
	description: string;
	intro?: string;
	html: string;
	headings: Heading[];
	sections: Section[];
	updated: string | null;
	version: string | null;
	markdown: string;
}

export interface Site {
	lang: Lang;
	tabs: NavTab[];
	pages: Page[];
	readme: Readme;
}

export interface Readme {
	tagline: string;
	shots: { alt: string; light: string; dark: string | null; width: number; height: number; phone: ReturnType<typeof phoneImage> }[];
	features: { group: string; name: string; text: string; url: string | null }[];
	install: { os: string; command: string }[];
}

export class SiteError extends Error {
	constructor(problems: string[]) {
		super(`ドキュメントサイトを作れませんでした。${new Set(problems).size} 件:\n` + [...new Set(problems)].map((p) => `  - ${p}`).join('\n'));
	}
}

export function sourceOf(rel: string, lang: Lang): string {
	return lang === 'en' ? rel : `${lang}/${rel}`;
}

export function readyLangs(exists: (rel: string) => boolean = (rel) => fs.existsSync(path.join(ROOT, rel))): Lang[] {
	const docs = TABS.flatMap((t) => t.groups.flatMap((g) => g.pages.filter((e) => (e.kind ?? 'doc') === 'doc').map((e) => `docs/${e.slug}.md`)));
	return LANGS.filter((lang) => REQUIRED_LANGS.includes(lang) || ['README.md', ...docs].every((rel) => exists(sourceOf(rel, lang))));
}

function read(rel: string): string {
	return fs.readFileSync(path.join(ROOT, rel), 'utf8');
}

let shallowChecked = false;
function written(rel: string, releases: Release[]): Pick<Page, 'updated' | 'version'> {
	if (!shallowChecked) {
		const shallow = execFileSync('git', ['rev-parse', '--is-shallow-repository'], { cwd: ROOT, encoding: 'utf8' }).trim();
		if (shallow === 'true') {
			throw new SiteError(['git の履歴が浅いので、最終更新の日付を出せません。actions/checkout の fetch-depth: 0 で全部の履歴を取ってからビルドしてください']);
		}
		shallowChecked = true;
	}
	const out = execFileSync('git', ['log', '-1', '--first-parent', '--format=%cI', '--', rel], { cwd: ROOT, encoding: 'utf8' }).trim();
	return out ? { updated: out.slice(0, 10), version: versionAt(out, releases) } : { updated: null, version: null };
}

export function readmeSection(md: string, name: string): string | null {
	const lines = md.split('\n');
	const start = lines.findIndex((l) => l.trim() === `## ${name}`);
	if (start < 0) return null;
	let end = lines.findIndex((l, i) => i > start && /^## /.test(l));
	if (end < 0) end = lines.length;
	return lines.slice(start + 1, end).join('\n').trim();
}

export function rewriteMarkdown(md: string, from: string, table: LinkTable, siteUrl: string): string {
	return md.replace(/(!?)\[([^\]]*)\]\(([^)\s]+)(\s+"[^"]*")?\)/g, (all, bang: string, text: string, href: string, title = '') => {
		const r = resolveHref(href, from, table, 'markdown');
		if ('error' in r) return all;
		const url = r.external || r.url.startsWith('#') ? r.url : siteUrl + r.url;
		return `${bang}[${text}](${url}${title})`;
	});
}

export function parseReadme(md: string, table: LinkTable, problems: string[], lang: Lang = 'en'): Readme {
	const from = sourceOf('README.md', lang);
	const t = MESSAGES[lang];
	const lines = md.split('\n');
	const h1 = lines.findIndex((l) => l.startsWith('# '));
	const tagline = lines.slice(h1 + 1).find((l) => l.trim() && !l.startsWith('[![') && !l.startsWith('!['))?.trim() ?? '';
	if (!tagline) problems.push(`${from}: アプリの説明の一文が見つかりません`);

	const shots: Readme['shots'] = [];
	for (const m of md.matchAll(/<img alt="([^"]+)" src="([^"]+)"/g)) {
		const [, alt, src] = m;
		const light = path.posix.join(path.posix.dirname(from), src);
		const info = imageInfo(light);
		if (!info) {
			const r = resolveHref(src, from, table);
			problems.push(`${from}: ${'error' in r ? r.error : `画像ではありません: ${src}`}`);
			continue;
		}
		const { url, ...size } = info;
		shots.push({ alt, light: url, dark: darkImage(light)?.url ?? null, ...size, phone: phoneImage(light) });
	}

	const features: Readme['features'] = [];
	const section = readmeSection(md, t.sectionFeatures);
	if (!section) problems.push(`${from}: 「## ${t.sectionFeatures}」の節がありません`);
	let group = '';
	let inBody = false;
	for (const line of (section ?? '').split('\n')) {
		if (line.startsWith('### ')) group = line.slice(4).trim();
		if (!line.startsWith('|')) {
			inBody = false;
			continue;
		}
		if (/^\|\s*-{3}/.test(line)) {
			inBody = true;
			continue;
		}
		if (!inBody) continue;
		const [nameCell, textCell] = line.replace(/^\|/, '').replace(/\|$/, '').split('|').map((c) => c.trim());
		if (!nameCell || !textCell) continue;
		let url: string | null = null;
		const link = nameCell.match(/^\[([^\]]*)\]\(([^)]+)\)$/);
		if (link) {
			const r = resolveHref(link[2], from, table);
			if ('error' in r) problems.push(`${from}: ${r.error}`);
			else url = r.url;
		}
		const name = link ? link[1] : nameCell;
		const text = textCell
			.replace(/\[([^\]]*)\]\([^)]*\)/g, '$1')
			.replace(/`([^`]*)`/g, '$1')
			.replace(/\*\*([^*]*)\*\*/g, '$1');
		features.push({ group, name, text, url });
	}
	if (section && features.length === 0) problems.push(`${from}: 「## ${t.sectionFeatures}」の一覧を読めませんでした`);

	const install: Readme['install'] = [];
	const installSection = readmeSection(md, t.sectionInstall) ?? '';
	for (const [lang, os] of [['sh', 'macOS, Linux'], ['powershell', 'Windows']]) {
		const command = installSection.match(new RegExp('```' + lang + '\\n([^\\n]+)\\n```'))?.[1];
		if (command) install.push({ os, command });
		else problems.push(`${from}: 「## ${t.sectionInstall}」に ${lang} のコマンドがありません`);
	}
	return { tagline, shots, features, install };
}

function signature(): string {
	const files = readyLangs().flatMap((lang) => [
		...fs.readdirSync(path.join(ROOT, sourceOf('docs', lang))).map((f) => sourceOf(`docs/${f}`, lang)),
		sourceOf('README.md', lang)
	]);
	return files.map((f) => `${f}:${fs.statSync(path.join(ROOT, f)).mtimeMs}`).join('|');
}

const cache = new Map<Lang, { sig: string; site: Promise<Site> }>();

export function getSite(lang: Lang = 'en'): Promise<Site> {
	const sig = signature();
	const known = cache.get(lang);
	if (known?.sig === sig) return known.site;
	const site = build(lang);
	cache.set(lang, { sig, site });
	site.catch(() => cache.delete(lang));
	return site;
}

export function siteUrl(): string {
	return (process.env.SITE_URL ?? '').replace(/\/$/, '');
}

async function build(lang: Lang): Promise<Site> {
	const t = MESSAGES[lang];
	const docsDir = sourceOf('docs', lang);
	const readmeSource = sourceOf('README.md', lang);
	const problems: string[] = [];
	if (!fs.existsSync(path.join(ROOT, docsDir))) throw new SiteError([`${ROOT} に ${docsDir}/ が見つかりません。site/ の中で実行してください`]);

	const docFiles = fs
		.readdirSync(path.join(ROOT, docsDir))
		.filter((f) => f.endsWith('.md'))
		.map((f) => f.slice(0, -3));
	const seen = new Map<string, string>();
	const entries: { tab: TabId; base: string; group: string; slug: string; label?: string; kind: Kind }[] = [];
	for (const tab of TABS) {
		for (const group of tab.groups) {
			for (const e of group.pages) {
				const kind = e.kind ?? 'doc';
				const key = `${tab.id}/${e.slug}`;
				if (seen.has(e.slug)) problems.push(`nav.ts: 「${e.slug}」が ${seen.get(e.slug)} と ${key} の 2 回あります`);
				seen.set(e.slug, key);
				if (kind === 'doc' && !docFiles.includes(e.slug)) problems.push(`nav.ts: ${docsDir}/${e.slug}.md がありません`);
				entries.push({ tab: tab.id, base: localize(tab.base, lang), group: group.title[lang], slug: e.slug, label: e.label?.[lang], kind });
			}
		}
	}
	for (const f of docFiles) {
		if (!entries.some((e) => e.kind === 'doc' && e.slug === f)) {
			problems.push(`${docsDir}/${f}.md が site/src/lib/nav.ts のサイトの並びにありません`);
		}
	}

	const readmeMd = read(readmeSource);
	problems.push(...proseProblems(parse(readmeMd), readmeSource));
	const table: LinkTable = { pages: new Map(), anchors: new Map() };
	table.pages.set(readmeSource, localize('/', lang));
	for (const e of entries) {
		if (e.kind === 'doc') {
			const rel = `${docsDir}/${e.slug}.md`;
			table.pages.set(rel, `${e.base}/${e.slug}`);
			table.anchors.set(rel, headingIds(read(rel)));
		}
	}

	const url = siteUrl();
	const releases = await getReleases();
	const pages: Page[] = [];
	for (const e of entries) {
		const pageUrl = `${e.base}/${e.slug}`;
		if (e.kind === 'doc') {
			const source = `${docsDir}/${e.slug}.md`;
			const md = read(source);
			const r = await render(md, source, table, problems);
			if (!r.title) problems.push(`${source}: 最初の行に # の題がありません`);
			pages.push({
				tab: e.tab, group: e.group, slug: e.slug, url: pageUrl, kind: e.kind, source,
				title: r.title, label: e.label ?? r.title, description: r.description,
				html: r.html, headings: r.headings, sections: r.sections,
				...written(source, releases), markdown: rewriteMarkdown(md, source, table, url)
			});
		} else {
			const section = readmeSection(readmeMd, t.sectionBuild);
			if (!section) {
				problems.push(`${readmeSource}: 「## ${t.sectionBuild}」の節がありません`);
				continue;
			}
			const oneLiner = readmeSection(readmeMd, t.sectionInstall);
			if (!oneLiner) {
				problems.push(`${readmeSource}: 「## ${t.sectionInstall}」の節がありません`);
				continue;
			}
			const lead = `## ${t.installLead}\n\n${oneLiner}\n`;
			const build = `## ${t.installBuild}\n\n${section}\n`;
			const md = `# ${e.label}\n\n${lead}\n${build}`;
			const l = await render(lead, readmeSource, table, problems);
			const r = await render(build, readmeSource, table, problems);
			pages.push({
				tab: e.tab, group: e.group, slug: e.slug, url: pageUrl, kind: e.kind, source: readmeSource,
				title: e.label ?? t.sectionInstall, label: e.label ?? t.sectionInstall,
				description: t.installDescription,
				intro: l.html,
				html: r.html,
				headings: [...l.headings, { depth: 2, id: 'download', text: t.download }, ...r.headings],
				sections: [...l.sections, ...r.sections.filter((s) => s.id)], ...written(readmeSource, releases),
				markdown: rewriteMarkdown(md, readmeSource, table, url)
			});
		}
	}

	const readme = parseReadme(readmeMd, table, problems, lang);
	if (problems.length) throw new SiteError(problems);

	const tabs: NavTab[] = TABS.map((tab) => ({
		id: tab.id, label: tab.label[lang], base: localize(tab.base, lang), title: tab.title[lang],
		groups: tab.groups.map((g) => ({
			title: g.title[lang],
			pages: pages
				.filter((p) => p.tab === tab.id && p.group === g.title[lang])
				.map(({ tab, group, slug, url, label, title }) => ({ tab, group, slug, url, label, title }))
		}))
	}));
	return { lang, tabs, pages, readme };
}
