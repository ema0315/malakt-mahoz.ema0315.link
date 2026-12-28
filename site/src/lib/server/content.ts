import { error } from '@sveltejs/kit';
import { type Lang } from '#lib/i18n.js';
import { baked } from './baked';
import type { Site } from './site';

export async function getSite(lang: Lang = 'en'): Promise<Site> {
	if (import.meta.env.DEV) return (await import('./site')).getSite(lang);
	const site = baked?.sites[lang];
	if (!site) error(404, 'Page not found');
	return site;
}

export async function readyLangs(): Promise<Lang[]> {
	if (import.meta.env.DEV) return (await import('./site')).readyLangs();
	return baked?.langs ?? [];
}

export async function siteUrl(): Promise<string> {
	if (import.meta.env.DEV) return (await import('./site')).siteUrl();
	return baked?.origin ?? '';
}
