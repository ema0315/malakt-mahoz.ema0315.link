import { test } from 'node:test';
import assert from 'node:assert/strict';
import { load } from './vite.mjs';

const { gateway, withCachePolicy } = await load('/../gateway.ts');

const visit = async (path, country, built, headers = {}) => {
	const asked = [];
	const pages = {
		fetch: async (request) => {
			asked.push(request);
			const { pathname } = new URL(request.url);
			return new Response(pathname, { status: built.includes(pathname) ? 200 : 404 });
		}
	};
	const request = new Request(`https://q7xk2mvp.example${path}`, { headers });
	Object.defineProperty(request, 'cf', { value: { country } });
	return { res: await gateway(request, pages), asked };
};

test('the gateway sends a visitor to the page in their language without caching the redirect', async () => {
	const { res } = await visit('/docs/ai?k3vb=1', 'KR', ['/docs/ai', '/ko/docs/ai']);
	assert.equal(res.status, 302);
	assert.equal(res.headers.get('location'), '/ko/docs/ai?k3vb=1');
	assert.equal(res.headers.get('cache-control'), 'private, no-store');
});

test('the gateway keeps the english page while the language is not built', async () => {
	const { res } = await visit('/docs/ai', 'KR', ['/docs/ai']);
	assert.equal(res.status, 200);
	assert.equal(await res.text(), '/docs/ai');
});

test('the cached pages never see who is asking', async () => {
	const { asked } = await visit('/docs/ai', 'US', ['/docs/ai'], { cookie: 'lang=en', authorization: 'q7xk2mvp' });
	assert.deepEqual(asked.map((r) => [r.headers.get('cookie'), r.headers.get('authorization')]), [[null, null]]);
});

const curl = { 'user-agent': 'curl/8.5.0' };

test('curl gets llms.txt for a page without markdown', async () => {
	for (const path of ['/', '/docs', '/dev', '/changelog']) {
		const { res } = await visit(path, 'US', ['/llms.txt'], curl);
		assert.equal(await res.text(), '/llms.txt');
	}
});

test('curl gets the markdown of a document', async () => {
	const { res } = await visit('/docs/ai', 'US', ['/docs/ai.md'], curl);
	assert.equal(await res.text(), '/docs/ai.md');
});

test('curl gets a markdown address as it is', async () => {
	for (const path of ['/docs/ai.md', '/ja/dev/plugins.md']) {
		const { res } = await visit(path, 'JP', [path, '/llms.txt', '/ja/llms.txt', `/ja${path}`], curl);
		assert.equal(await res.text(), path);
	}
});

test('curl gets the text in its language without a redirect', async () => {
	const built = ['/llms.txt', '/ja/llms.txt', '/ja/docs/ai.md'];
	assert.equal(await (await visit('/', 'JP', built, curl)).res.text(), '/ja/llms.txt');
	assert.equal(await (await visit('/docs/ai', 'JP', built, curl)).res.text(), '/ja/docs/ai.md');
	assert.equal(await (await visit('/ja', 'US', built, curl)).res.text(), '/ja/llms.txt');
	assert.equal(await (await visit('/', 'KR', built, curl)).res.text(), '/llms.txt');
});

test('curl gets the install scripts as they are', async () => {
	const { res } = await visit('/install.sh', 'JP', ['/install.sh', '/llms.txt'], curl);
	assert.equal(await res.text(), '/install.sh');
});

test('a page is kept at the edge while the browser asks every time', () => {
	const res = withCachePolicy(new Request('https://q7xk2mvp.example/'), new Response('k3vb'));
	assert.equal(res.headers.get('cache-control'), 'no-cache');
	assert.equal(res.headers.get('cloudflare-cdn-cache-control'), 'max-age=300, stale-while-revalidate=31560000');
});

test('an error is kept nowhere', () => {
	for (const status of [404, 500]) {
		const res = withCachePolicy(new Request('https://q7xk2mvp.example/'), new Response('k3vb', { status }));
		assert.equal(res.headers.get('cache-control'), 'no-store');
		assert.equal(res.headers.get('cloudflare-cdn-cache-control'), null);
	}
});
