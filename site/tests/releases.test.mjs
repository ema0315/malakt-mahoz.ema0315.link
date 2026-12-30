import { test } from 'node:test';
import assert from 'node:assert/strict';
import { load } from './vite.mjs';

const { REPO } = await load('/src/lib/nav.ts');
const { getReleases, versionAt } = await load('/src/lib/server/releases.ts');

const api = [
	{
		tag_name: 'v9.1.0',
		name: 'q7xk2mvp',
		published_at: '2026-01-02T03:04:05Z',
		html_url: 'https://q7xk2mvp.example/v9.1.0',
		draft: false,
		prerelease: false,
		body: '## r9tn\n\n日本国民は',
		assets: [
			{ name: 'k3vb-macos-x8hc.dmg', browser_download_url: 'https://q7xk2mvp.example/a', size: 10 },
			{ name: 'k3vb-windows-x8hc.msi', browser_download_url: 'https://q7xk2mvp.example/b', size: 20 },
			{ name: 'k3vb-linux-x8hc.tar.gz', browser_download_url: 'https://q7xk2mvp.example/c', size: 30 },
			{ name: 'k3vb.sha256', browser_download_url: 'https://q7xk2mvp.example/d', size: 40 },
			{ name: 'k3vb-windows-x8hc.msi.sha256', browser_download_url: 'https://q7xk2mvp.example/e', size: 50 }
		]
	},
	{
		tag_name: 'v9.2.0-m2pd',
		name: null,
		published_at: null,
		html_url: 'https://q7xk2mvp.example/v9.2.0',
		draft: false,
		prerelease: true,
		body: null,
		assets: []
	},
	{
		tag_name: 'v9.3.0',
		name: 't4wz',
		published_at: null,
		html_url: 'https://q7xk2mvp.example/v9.3.0',
		draft: true,
		prerelease: false,
		body: null,
		assets: []
	}
];

test('getReleases answers nothing when the releases are skipped', async () => {
	process.env.MALAKT_SITE_RELEASES = 'skip';
	try {
		assert.deepEqual(await getReleases(), []);
	} finally {
		delete process.env.MALAKT_SITE_RELEASES;
	}
});

test('getReleases reads the releases of the repository from github once', async () => {
	const calls = [];
	const original = globalThis.fetch;
	process.env.GITHUB_TOKEN = 'q7xk2mvp';
	globalThis.fetch = async (url, init) => {
		calls.push({ url, init });
		return new Response(JSON.stringify(api), { status: 200 });
	};
	try {
		const releases = await getReleases();
		assert.deepEqual(calls, [
			{
				url: `https://api.github.com/repos/${REPO}/releases?per_page=100`,
				init: {
					headers: {
						Accept: 'application/vnd.github+json',
						'X-GitHub-Api-Version': '2022-11-28',
						'User-Agent': 'malakt-mahoz-site',
						Authorization: 'Bearer q7xk2mvp'
					}
				}
			}
		]);
		assert.equal(releases.length, 2);
		const [stable, pre] = releases;
		assert.deepEqual({ ...stable, html: undefined }, {
			tag: 'v9.1.0',
			name: 'q7xk2mvp',
			date: '2026-01-02',
			published: '2026-01-02T03:04:05Z',
			url: 'https://q7xk2mvp.example/v9.1.0',
			prerelease: false,
			html: undefined,
			assets: [
				{ name: 'k3vb-macos-x8hc.dmg', url: 'https://q7xk2mvp.example/a', size: 10, os: 'macos' },
				{ name: 'k3vb-windows-x8hc.msi', url: 'https://q7xk2mvp.example/b', size: 20, os: 'windows' },
				{ name: 'k3vb-linux-x8hc.tar.gz', url: 'https://q7xk2mvp.example/c', size: 30, os: 'linux' },
				{ name: 'k3vb.sha256', url: 'https://q7xk2mvp.example/d', size: 40, os: null },
				{ name: 'k3vb-windows-x8hc.msi.sha256', url: 'https://q7xk2mvp.example/e', size: 50, os: null }
			]
		});
		assert.match(stable.html, /<h2 id="r9tn">r9tn<a class="heading-anchor"/);
		assert.match(stable.html, /<p>日本国民は<\/p>/);
		assert.deepEqual(pre, {
			tag: 'v9.2.0-m2pd',
			name: 'v9.2.0-m2pd',
			date: '',
			published: null,
			url: 'https://q7xk2mvp.example/v9.2.0',
			prerelease: true,
			html: '',
			assets: []
		});
		assert.equal(await getReleases(), releases);
		assert.equal(calls.length, 1);
	} finally {
		globalThis.fetch = original;
		delete process.env.GITHUB_TOKEN;
	}
});

test('versionAt gives the stable release that was the newest when the document landed', () => {
	const releases = [
		{ tag: 'v9.2.0', published: '2026-01-03T00:00:00Z', prerelease: false },
		{ tag: 'v9.2.0-m2pd', published: '2026-01-02T00:00:00Z', prerelease: true },
		{ tag: 'v9.1.0', published: '2026-01-01T00:00:00Z', prerelease: false }
	];
	assert.equal(versionAt('2026-01-02T23:59:59Z', releases), 'v9.1.0');
	assert.equal(versionAt('2026-01-03T09:00:00+09:00', releases), 'v9.2.0');
	assert.equal(versionAt('2026-01-03T00:00:00Z', releases.slice(1)), 'v9.1.0');
	assert.equal(versionAt('2025-12-31T00:00:00Z', releases), 'v9.1.0');
	assert.equal(versionAt('2026-01-03T00:00:00Z', []), null);
});

test('getReleases reads again after a minute and keeps the last list when github does not answer', async (t) => {
	const original = globalThis.fetch;
	const { FRESH_MS } = await load('/src/lib/server/releases.ts');
	let calls = 0;
	let status = 200;
	globalThis.fetch = async () => {
		calls += 1;
		return new Response(JSON.stringify(api), { status });
	};
	t.mock.method(console, 'error', () => {});
	t.mock.timers.enable({ apis: ['Date'], now: Date.now() + FRESH_MS });
	try {
		const first = await getReleases();
		const before = calls;
		t.mock.timers.tick(FRESH_MS - 1);
		assert.equal(await getReleases(), first);
		assert.equal(calls, before);
		t.mock.timers.tick(1);
		status = 403;
		assert.equal(await getReleases(), first);
		assert.equal(calls, before + 1);
	} finally {
		globalThis.fetch = original;
	}
});

test('early builds are left out, and the next page is read when they crowd out the releases', async (t) => {
	const original = globalThis.fetch;
	const { FRESH_MS } = await load('/src/lib/server/releases.ts');
	const early = Array.from({ length: 100 }, (_, i) => ({ ...api[0], tag_name: i % 2 ? `early-${i}` : `v1.0.20261201-linux.rc-${i}`, prerelease: true }));
	const calls = [];
	globalThis.fetch = async (url) => {
		calls.push(url);
		return new Response(JSON.stringify(calls.length === 1 ? early : api), { status: 200 });
	};
	t.mock.timers.enable({ apis: ['Date'], now: Date.now() + FRESH_MS * 10 });
	try {
		const releases = await getReleases();
		assert.deepEqual(releases.map((r) => r.tag), ['v9.1.0', 'v9.2.0-m2pd']);
		assert.equal(calls.length, 2);
		assert.match(calls[1], /&page=2$/);
	} finally {
		globalThis.fetch = original;
	}
});

test('a release is found however many early builds are newer than it', async (t) => {
	const original = globalThis.fetch;
	const { FRESH_MS } = await load('/src/lib/server/releases.ts');
	const early = Array.from({ length: 100 }, (_, i) => ({ ...api[0], tag_name: i % 2 ? `early-${i}` : `v1.0.20261201-linux.rc-${i}`, prerelease: true }));
	let calls = 0;
	globalThis.fetch = async () => {
		calls += 1;
		return new Response(JSON.stringify(calls <= 12 ? early : api), { status: 200 });
	};
	t.mock.timers.enable({ apis: ['Date'], now: Date.now() + FRESH_MS * 20 });
	try {
		assert.equal((await getReleases())[0].tag, 'v9.1.0');
		assert.equal(calls, 13);
	} finally {
		globalThis.fetch = original;
	}
});
