import { test } from 'node:test';
import assert from 'node:assert/strict';
import { load } from './vite.mjs';

const { default: worker } = await load('/../worker.ts');

const visit = async (path, country, built) => {
	const env = { ASSETS: { fetch: async (request) => new Response(new URL(request.url).pathname, { status: built.includes(new URL(request.url).pathname) ? 200 : 404 }) } };
	const request = new Request(`https://q7xk2mvp.example${path}`);
	Object.defineProperty(request, 'cf', { value: { country } });
	return worker.fetch(request, env);
};

test('the worker sends a visitor to the page in their language', async () => {
	const res = await visit('/docs/ai?k3vb=1', 'KR', ['/docs/ai', '/ko/docs/ai']);
	assert.equal(res.status, 302);
	assert.equal(res.headers.get('location'), '/ko/docs/ai?k3vb=1');
});

test('the worker keeps the english page while the language is not built', async () => {
	const res = await visit('/docs/ai', 'KR', ['/docs/ai']);
	assert.equal(res.status, 200);
	assert.equal(await res.text(), '/docs/ai');
});
