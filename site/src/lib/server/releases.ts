import { REPO } from '#lib/nav.js';
import { MESSAGES } from '#lib/i18n.js';
import { renderNotes } from './notes';
import { baked } from './baked';

export interface Asset {
	name: string;
	url: string;
	size: number;
	os: 'macos' | 'windows' | 'linux' | null;
}

export interface Release {
	tag: string;
	name: string;
	date: string;
	published: string | null;
	url: string;
	prerelease: boolean;
	html: string;
	assets: Asset[];
}

interface ApiRelease {
	tag_name: string;
	name: string | null;
	published_at: string | null;
	html_url: string;
	draft: boolean;
	prerelease: boolean;
	body: string | null;
	assets: { name: string; browser_download_url: string; size: number }[];
}

export const FRESH_MS = 60_000;
const EARLY = /^early-|\.rc-\d+$/;
const ENOUGH = 30;
const PAGES = 10;

let last: { at: number; releases: Release[] } | null = null;
let pending: Promise<Release[]> | null = null;

export function getReleases(): Promise<Release[]> {
	if (process.env.MALAKT_SITE_RELEASES === 'skip') return Promise.resolve([]);
	if (last && Date.now() - last.at < FRESH_MS) return Promise.resolve(last.releases);
	pending ??= load()
		.then((releases) => {
			last = { at: Date.now(), releases };
			return releases;
		})
		.catch((e: unknown) => {
			const known = last?.releases ?? baked?.releases;
			if (!known) throw e;
			console.error((e as Error).message);
			return known;
		})
		.finally(() => {
			pending = null;
		});
	return pending;
}

export function versionAt(landed: string, releases: Pick<Release, 'tag' | 'published' | 'prerelease'>[]): string | null {
	const stable = releases
		.flatMap((r) => (r.published && !r.prerelease ? [{ tag: r.tag, at: Date.parse(r.published) }] : []))
		.sort((a, b) => a.at - b.at);
	const out = stable.findLast((r) => r.at <= Date.parse(landed)) ?? stable[0];
	return out?.tag ?? null;
}

function osOf(name: string): Asset['os'] {
	if (name.endsWith('.sha256')) return null;
	if (/-macos-/.test(name)) return 'macos';
	if (/-windows-/.test(name)) return 'windows';
	if (/-linux-/.test(name)) return 'linux';
	return null;
}

async function readPage(page: number, headers: Record<string, string>): Promise<ApiRelease[]> {
	const api = `https://api.github.com/repos/${REPO}/releases?per_page=100${page > 1 ? `&page=${page}` : ''}`;
	let res: Response;
	try {
		res = await fetch(api, { headers });
	} catch (e) {
		throw new Error(`GitHub Releases の ${api} を読めませんでした: ${(e as Error).message}`);
	}
	if (!res.ok) throw new Error(`GitHub Releases の ${api} を読めませんでした: HTTP ${res.status}`);
	return (await res.json()) as ApiRelease[];
}

async function load(): Promise<Release[]> {
	const headers: Record<string, string> = {
		Accept: 'application/vnd.github+json',
		'X-GitHub-Api-Version': '2022-11-28',
		'User-Agent': 'malakt-mahoz-site'
	};
	if (process.env.GITHUB_TOKEN) headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
	const list: ApiRelease[] = [];
	for (let page = 1; ; page++) {
		const read = await readPage(page, headers);
		list.push(...read.filter((r) => !EARLY.test(r.tag_name)));
		const stable = list.some((r) => !r.draft && !r.prerelease);
		if (read.length < 100 || (stable && (list.length >= ENOUGH || page >= PAGES))) break;
	}
	const out: Release[] = [];
	for (const r of list) {
		if (r.draft) continue;
		out.push({
			tag: r.tag_name,
			name: r.name || r.tag_name,
			date: (r.published_at ?? '').slice(0, 10),
			published: r.published_at,
			url: r.html_url,
			prerelease: r.prerelease,
			html: r.body ? await renderNotes(r.body, MESSAGES.en) : '',
			assets: r.assets.map((a) => ({ name: a.name, url: a.browser_download_url, size: a.size, os: osOf(a.name) }))
		});
	}
	return out;
}
