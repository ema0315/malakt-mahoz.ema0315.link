import { error } from '@sveltejs/kit';
import type { TabId } from '#lib/nav.js';
import { type Lang } from '#lib/i18n.js';
import { getSite, readyLangs } from './content';
import { getReleases } from './releases';

export async function langEntries() {
	return (await readyLangs()).map((lang) => (lang === 'en' ? {} : { lang }));
}

export async function tabEntries(tab: TabId) {
	const site = await getSite();
	const slugs = site.pages.filter((p) => p.tab === tab).map((p) => p.slug);
	return (await readyLangs()).flatMap((lang) => slugs.map((slug) => (lang === 'en' ? { slug } : { lang, slug })));
}

export async function tabIndex(tab: TabId, lang: Lang = 'en') {
	const site = await getSite(lang);
	const t = site.tabs.find((x) => x.id === tab)!;
	return {
		tab: t,
		groups: t.groups.map((g) => ({
			title: g.title,
			pages: g.pages.map((p) => {
				const full = site.pages.find((x) => x.url === p.url)!;
				return { url: p.url, label: p.label, title: p.title, description: full.description };
			})
		}))
	};
}

export async function docPage(tab: TabId, slug: string, lang: Lang = 'en') {
	const site = await getSite(lang);
	const i = site.pages.findIndex((p) => p.tab === tab && p.slug === slug);
	if (i < 0) error(404, 'Page not found');
	const { markdown: _md, sections: _s, ...page } = site.pages[i];
	const near = (j: number) => {
		const p = site.pages[j];
		return p && p.tab === tab ? { url: p.url, label: p.label } : null;
	};
	const releases = page.kind === 'install' ? await getReleases() : null;
	const latest = releases?.find((r) => !r.prerelease) ?? null;
	return { page, prev: near(i - 1), next: near(i + 1), latest };
}

export async function markdownOf(tab: TabId, slug: string, lang: Lang = 'en') {
	const site = await getSite(lang);
	const p = site.pages.find((x) => x.tab === tab && x.slug === slug);
	if (!p) error(404, 'Page not found');
	return new Response(p.markdown, { headers: { 'content-type': 'text/markdown; charset=utf-8' } });
}
