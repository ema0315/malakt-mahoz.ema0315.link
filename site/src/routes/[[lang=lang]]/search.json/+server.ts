import { json } from '@sveltejs/kit';
import { getSite } from '#lib/server/site.js';
import { langEntries } from '#lib/server/routes.js';
import type { EntryGenerator, RequestHandler } from './$types';

export const prerender = true;

export const entries: EntryGenerator = langEntries;

export const GET: RequestHandler = async ({ params }) => {
	const site = await getSite(params.lang);
	return json(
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
};
