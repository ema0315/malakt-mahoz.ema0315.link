import { getSite, readyLangs, siteUrl } from '#lib/server/content.js';
import { langOf } from '#lib/i18n.js';
import type { LayoutServerLoad } from './$types';

export const load: LayoutServerLoad = async ({ url }) => {
	const site = await getSite(langOf(url.pathname));
	return { tabs: site.tabs, origin: await siteUrl(), langs: await readyLangs(), tagline: site.readme.tagline };
};
