import { getSite, readyLangs, siteUrl } from '#lib/server/site.js';
import { langOf } from '#lib/i18n.js';
import type { LayoutServerLoad } from './$types';

export const load: LayoutServerLoad = async ({ url }) => {
	const site = await getSite(langOf(url.pathname));
	return { tabs: site.tabs, origin: siteUrl(), langs: readyLangs(), tagline: site.readme.tagline };
};
