import { APP_NAME } from '#lib/nav.js';
import { MESSAGES, localize } from '#lib/i18n.js';
import { getSite, siteUrl } from '#lib/server/site.js';
import { langEntries } from '#lib/server/routes.js';
import type { EntryGenerator, RequestHandler } from './$types';

export const prerender = true;

export const entries: EntryGenerator = langEntries;

export const GET: RequestHandler = async ({ params }) => {
	const site = await getSite(params.lang);
	const url = siteUrl();
	const t = MESSAGES[site.lang];
	const lines = [
		`# ${APP_NAME}`,
		'',
		`> ${site.readme.tagline}`,
		'',
		`${t.llmsMarkdown} ${t.llmsFull}: ${url}${localize('/llms-full.txt', site.lang)}`,
		''
	];
	for (const tab of site.tabs) {
		for (const g of tab.groups) {
			lines.push(`## ${tab.label} / ${g.title}`, '');
			for (const p of g.pages) {
				const full = site.pages.find((x) => x.url === p.url)!;
				lines.push(`- [${p.title}](${url}${p.url}.md)${full.description ? `: ${full.description}` : ''}`);
			}
			lines.push('');
		}
	}
	return new Response(lines.join('\n'), { headers: { 'content-type': 'text/plain; charset=utf-8' } });
};
