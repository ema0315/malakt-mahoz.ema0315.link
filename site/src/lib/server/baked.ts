import type { Lang } from '#lib/i18n.js';
import type { Site } from './site';
import type { Release } from './releases';

export interface Baked {
	origin: string;
	langs: Lang[];
	sites: Partial<Record<Lang, Site>>;
	releases: Release[];
}

const files = import.meta.glob<Baked>('./generated.json', { eager: true, import: 'default' });

export const baked: Baked | null = import.meta.env.DEV ? null : (files['./generated.json'] ?? null);
