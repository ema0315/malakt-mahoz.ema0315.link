import { REPO } from '#lib/nav.js';
import { render, type LinkTable } from './markdown';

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

let cache: Promise<Release[]> | null = null;

export function getReleases(): Promise<Release[]> {
	if (process.env.MALAKT_SITE_RELEASES === 'skip') return Promise.resolve([]);
	if (!cache) {
		cache = load();
		cache.catch(() => {
			cache = null;
		});
	}
	return cache;
}

export function versionAt(landed: string, releases: Pick<Release, 'tag' | 'published' | 'prerelease'>[]): string | null {
	const stable = releases
		.flatMap((r) => (r.published && !r.prerelease ? [{ tag: r.tag, at: Date.parse(r.published) }] : []))
		.sort((a, b) => a.at - b.at);
	const out = stable.findLast((r) => r.at <= Date.parse(landed)) ?? stable[0];
	return out?.tag ?? null;
}

function osOf(name: string): Asset['os'] {
	if (/-macos-/.test(name)) return 'macos';
	if (/-windows-/.test(name)) return 'windows';
	if (/-linux-/.test(name)) return 'linux';
	return null;
}

async function load(): Promise<Release[]> {
	const headers: Record<string, string> = {
		Accept: 'application/vnd.github+json',
		'X-GitHub-Api-Version': '2022-11-28',
		'User-Agent': 'malakt-mahoz-site'
	};
	if (process.env.GITHUB_TOKEN) headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
	const api = `https://api.github.com/repos/${REPO}/releases?per_page=100`;
	let res: Response;
	try {
		res = await fetch(api, { headers });
	} catch (e) {
		throw new Error(`GitHub Releases の ${api} を読めませんでした: ${(e as Error).message}`);
	}
	if (!res.ok) throw new Error(`GitHub Releases の ${api} を読めませんでした: HTTP ${res.status}`);
	const list = (await res.json()) as ApiRelease[];
	const table: LinkTable = { pages: new Map(), anchors: new Map() };
	const out: Release[] = [];
	const problems: string[] = [];
	for (const r of list) {
		if (r.draft) continue;
		const body = r.body ? await render(r.body, 'RELEASE.md', table, problems, { prose: false }) : null;
		out.push({
			tag: r.tag_name,
			name: r.name || r.tag_name,
			date: (r.published_at ?? '').slice(0, 10),
			published: r.published_at,
			url: r.html_url,
			prerelease: r.prerelease,
			html: body?.html ?? '',
			assets: r.assets.map((a) => ({ name: a.name, url: a.browser_download_url, size: a.size, os: osOf(a.name) }))
		});
	}
	if (problems.length) throw new Error(`リリースの本文を読めませんでした:\n${problems.join('\n')}`);
	return out;
}
