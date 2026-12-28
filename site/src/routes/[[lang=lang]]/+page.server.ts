import { getSite } from '#lib/server/content.js';
import { getReleases } from '#lib/server/releases.js';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ params }) => {
	const site = await getSite(params.lang);
	const latest = (await getReleases()).find((r) => !r.prerelease) ?? null;
	return { readme: site.readme, latest: latest && { tag: latest.tag, date: latest.date } };
};
