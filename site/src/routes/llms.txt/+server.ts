import { APP_NAME } from '#lib/nav.js';
import { getSite, siteUrl } from '#lib/server/site.js';
import type { RequestHandler } from './$types';

export const prerender = true;

export const GET: RequestHandler = async () => {
	const site = await getSite();
	const url = siteUrl();
	const lines = [
		`# ${APP_NAME}`,
		'',
		`> ${site.readme.tagline}`,
		'',
		'Add `.md` to any page URL for Markdown. All pages joined: ' + `${url}/llms-full.txt`,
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
