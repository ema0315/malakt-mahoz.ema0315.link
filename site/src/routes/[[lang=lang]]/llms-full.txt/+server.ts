import { getSite, siteUrl } from '#lib/server/site.js';
import { langEntries } from '#lib/server/routes.js';
import type { EntryGenerator, RequestHandler } from './$types';

export const prerender = true;

export const entries: EntryGenerator = langEntries;

export const GET: RequestHandler = async ({ params }) => {
	const site = await getSite(params.lang);
	const url = siteUrl();
	const body = site.pages.map((p) => `<!-- ${url}${p.url} -->\n\n${p.markdown.trim()}\n`).join('\n---\n\n');
	return new Response(body, { headers: { 'content-type': 'text/plain; charset=utf-8' } });
};
