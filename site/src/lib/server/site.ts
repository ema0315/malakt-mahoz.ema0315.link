import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { TABS, type Kind, type NavPage, type NavTab, type TabId } from '#lib/nav.js';
import { ROOT, headingIds, imageDims, parse, proseProblems, render, resolveHref, type Heading, type LinkTable, type Section } from './markdown';

export interface Page extends NavPage {
	kind: Kind;
	source: string;
	description: string;
	intro?: string;
	html: string;
	headings: Heading[];
	sections: Section[];
	updated: string | null;
	markdown: string;
}

export interface Site {
	tabs: NavTab[];
	pages: Page[];
	readme: Readme;
}

export interface Readme {
	tagline: string;
	shots: { alt: string; light: string; dark: string | null; width: number; height: number }[];
	features: { group: string; name: string; text: string; url: string | null }[];
	install: { os: string; command: string }[];
}

export class SiteError extends Error {
	constructor(problems: string[]) {
		super(`ドキュメントサイトを作れませんでした。${new Set(problems).size} 件:\n` + [...new Set(problems)].map((p) => `  - ${p}`).join('\n'));
	}
}

function read(rel: string): string {
	return fs.readFileSync(path.join(ROOT, rel), 'utf8');
}

let shallowChecked = false;
function lastUpdated(rel: string): string | null {
	if (!shallowChecked) {
		const shallow = execFileSync('git', ['rev-parse', '--is-shallow-repository'], { cwd: ROOT, encoding: 'utf8' }).trim();
		if (shallow === 'true') {
			throw new SiteError(['git の履歴が浅いので、最終更新の日付を出せません。actions/checkout の fetch-depth: 0 で全部の履歴を取ってからビルドしてください']);
		}
		shallowChecked = true;
	}
	const out = execFileSync('git', ['log', '-1', '--format=%cs', '--', rel], { cwd: ROOT, encoding: 'utf8' }).trim();
	return out || null;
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

export function parseReadme(md: string, table: LinkTable, problems: string[]): Readme {
	const lines = md.split('\n');
	const h1 = lines.findIndex((l) => l.startsWith('# '));
	const tagline = lines.slice(h1 + 1).find((l) => l.trim() && !l.startsWith('[![') && !l.startsWith('!['))?.trim() ?? '';
	if (!tagline) problems.push('README.md: アプリの説明の一文が見つかりません');

	const shots: Readme['shots'] = [];
	for (const m of md.matchAll(/<img alt="([^"]+)" src="([^"]+)"/g)) {
		const [, alt, src] = m;
		const light = path.posix.normalize(src);
		const r = resolveHref(light, 'README.md', table);
		if ('error' in r) {
			problems.push(`README.md: ${r.error}`);
			continue;
		}
		const abs = path.join(ROOT, light);
		const darkRel = light.replace(/-light(\.\w+)$/, '-dark$1');
		const dark = darkRel !== light && fs.existsSync(path.join(ROOT, darkRel)) ? `/images/${path.posix.basename(darkRel)}` : null;
		const size = imageDims(abs);
		shots.push({ alt, light: r.url, dark, ...size });
	}

	const features: Readme['features'] = [];
	const section = readmeSection(md, 'Features');
	if (!section) problems.push('README.md: 「## Features」の節がありません');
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
			const r = resolveHref(link[2], 'README.md', table);
			if ('error' in r) problems.push(`README.md: ${r.error}`);
			else url = r.url;
		}
		const name = link ? link[1] : nameCell;
		const text = textCell
			.replace(/\[([^\]]*)\]\([^)]*\)/g, '$1')
			.replace(/`([^`]*)`/g, '$1')
			.replace(/\*\*([^*]*)\*\*/g, '$1');
		features.push({ group, name, text, url });
	}
	if (section && features.length === 0) problems.push('README.md: 「## Features」の一覧を読めませんでした');

	const install: Readme['install'] = [];
	const installSection = readmeSection(md, 'Install') ?? '';
	for (const [lang, os] of [['sh', 'macOS, Linux'], ['powershell', 'Windows']]) {
		const command = installSection.match(new RegExp('```' + lang + '\\n([^\\n]+)\\n```'))?.[1];
		if (command) install.push({ os, command });
		else problems.push(`README.md: 「## Install」に ${lang} のコマンドがありません`);
	}
	return { tagline, shots, features, install };
}

function signature(): string {
	const files = [
		...fs.readdirSync(path.join(ROOT, 'docs')).map((f) => `docs/${f}`),
		'README.md'
	];
	return files.map((f) => `${f}:${fs.statSync(path.join(ROOT, f)).mtimeMs}`).join('|');
}

let cache: { sig: string; site: Promise<Site> } | null = null;

export function getSite(): Promise<Site> {
	const sig = signature();
	if (!cache || cache.sig !== sig) {
		cache = { sig, site: build() };
		cache.site.catch(() => {
			cache = null;
		});
	}
	return cache.site;
}

export function siteUrl(): string {
	return (process.env.SITE_URL ?? '').replace(/\/$/, '');
}

async function build(): Promise<Site> {
	const problems: string[] = [];
	if (!fs.existsSync(path.join(ROOT, 'docs'))) throw new SiteError([`${ROOT} に docs/ が見つかりません。site/ の中で実行してください`]);

	const docFiles = fs
		.readdirSync(path.join(ROOT, 'docs'))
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
				if (kind === 'doc' && !docFiles.includes(e.slug)) problems.push(`nav.ts: docs/${e.slug}.md がありません`);
				entries.push({ tab: tab.id, base: tab.base, group: group.title, slug: e.slug, label: e.label, kind });
			}
		}
	}
	for (const f of docFiles) {
		if (!entries.some((e) => e.kind === 'doc' && e.slug === f)) {
			problems.push(`docs/${f}.md が site/src/lib/nav.ts のサイトの並びにありません`);
		}
	}

	const readmeMd = read('README.md');
	problems.push(...proseProblems(parse(readmeMd), 'README.md'));
	const table: LinkTable = { pages: new Map(), anchors: new Map() };
	table.pages.set('README.md', '/');
	for (const e of entries) {
		if (e.kind === 'doc') {
			const rel = `docs/${e.slug}.md`;
			table.pages.set(rel, `${e.base}/${e.slug}`);
			table.anchors.set(rel, headingIds(read(rel)));
		}
	}

	const url = siteUrl();
	const pages: Page[] = [];
	for (const e of entries) {
		const pageUrl = `${e.base}/${e.slug}`;
		if (e.kind === 'doc') {
			const source = `docs/${e.slug}.md`;
			const md = read(source);
			const r = await render(md, source, table, problems);
			if (!r.title) problems.push(`${source}: 最初の行に # の題がありません`);
			pages.push({
				tab: e.tab, group: e.group, slug: e.slug, url: pageUrl, kind: e.kind, source,
				title: r.title, label: e.label ?? r.title, description: r.description,
				html: r.html, headings: r.headings, sections: r.sections,
				updated: lastUpdated(source), markdown: rewriteMarkdown(md, source, table, url)
			});
		} else {
			const section = readmeSection(readmeMd, 'Build');
			if (!section) {
				problems.push('README.md: 「## Build」の節がありません');
				continue;
			}
			const oneLiner = readmeSection(readmeMd, 'Install');
			if (!oneLiner) {
				problems.push('README.md: 「## Install」の節がありません');
				continue;
			}
			const lead = `## One-Line Install\n\n${oneLiner}\n`;
			const build = `## Build from Source\n\n${section}\n`;
			const md = `# ${e.label}\n\n${lead}\n${build}`;
			const l = await render(lead, 'README.md', table, problems);
			const r = await render(build, 'README.md', table, problems);
			pages.push({
				tab: e.tab, group: e.group, slug: e.slug, url: pageUrl, kind: e.kind, source: 'README.md',
				title: e.label ?? 'Install', label: e.label ?? 'Install',
				description: 'Install with one line, a download from GitHub Releases or a build from source.',
				intro: l.html,
				html: r.html,
				headings: [...l.headings, { depth: 2, id: 'download', text: 'Download' }, ...r.headings],
				sections: [...l.sections, ...r.sections.filter((s) => s.id)], updated: lastUpdated('README.md'),
				markdown: rewriteMarkdown(md, 'README.md', table, url)
			});
		}
	}

	const readme = parseReadme(readmeMd, table, problems);
	if (problems.length) throw new SiteError(problems);

	const tabs: NavTab[] = TABS.map((t) => ({
		id: t.id, label: t.label, base: t.base, title: t.title,
		groups: t.groups.map((g) => ({
			title: g.title,
			pages: pages
				.filter((p) => p.tab === t.id && p.group === g.title)
				.map(({ tab, group, slug, url, label, title }) => ({ tab, group, slug, url, label, title }))
		}))
	}));
	return { tabs, pages, readme };
}
