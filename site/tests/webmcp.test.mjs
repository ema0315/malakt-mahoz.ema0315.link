import { test } from 'node:test';
import assert from 'node:assert/strict';
import { load } from './vite.mjs';

const { register, tools } = await load('/src/lib/webmcp.ts');

const origin = 'https://q7xk2mvp.example';
const files = {
	'/search.json': [
		{ url: '/docs/r9tn', page: 'r9tn', group: 'k3vb', heading: '', text: 'x8hc5ljn' },
		{ url: '/docs/r9tn#m2pd', page: 'r9tn', group: 'k3vb', heading: 'm2pd', text: 't4wz' }
	],
	'/ja/search.json': [{ url: '/ja/docs/r9tn', page: '吾輩は猫である', group: 'k3vb', heading: '', text: '名前はまだ無い。' }],
	'/docs/r9tn.md': '# r9tn',
	'/ja/docs/r9tn.md': '# 吾輩は猫である'
};

function setup(lang = 'en') {
	const fetched = [];
	const fetch = async (url) => {
		const path = url.slice(origin.length);
		fetched.push(path);
		const body = files[path];
		return new Response(typeof body === 'string' ? body : JSON.stringify(body), { status: body === undefined ? 404 : 200 });
	};
	const env = { origin, lang: () => lang, fetch };
	const [searchDocs, readDoc] = tools(env);
	return { env, searchDocs, readDoc, fetched };
}

test('search_docs returns matching sections with absolute urls and fetches the index once', async () => {
	const { searchDocs, fetched } = setup();
	assert.deepEqual(await searchDocs.execute({ query: 't4wz' }), {
		results: [{ page: 'r9tn', heading: 'm2pd', url: `${origin}/docs/r9tn#m2pd`, text: 't4wz' }]
	});
	await searchDocs.execute({ query: 'x8hc' });
	assert.deepEqual(fetched, ['/search.json']);
});

test('search_docs uses the language of the open page unless one is given', async () => {
	const { searchDocs } = setup('ja');
	assert.equal((await searchDocs.execute({ query: '猫' })).results[0].url, `${origin}/ja/docs/r9tn`);
	assert.equal((await searchDocs.execute({ query: 'r9tn', lang: 'en' })).results[0].url, `${origin}/docs/r9tn`);
});

test('read_doc returns the markdown of the page of a search result', async () => {
	const { readDoc } = setup();
	assert.deepEqual(await readDoc.execute({ url: `${origin}/docs/r9tn#m2pd` }), { url: `${origin}/docs/r9tn`, markdown: '# r9tn' });
	assert.deepEqual(await readDoc.execute({ url: '/ja/docs/r9tn.md' }), { url: `${origin}/ja/docs/r9tn`, markdown: '# 吾輩は猫である' });
});

test('read_doc refuses a url that is not a documentation page', async () => {
	const { readDoc } = setup();
	await assert.rejects(readDoc.execute({ url: 'https://k3vb8wza.example/docs/r9tn' }), /Not a documentation page/);
	await assert.rejects(readDoc.execute({ url: '/docs/x8hc' }), /Not a documentation page/);
});

test('register gives both tools to the model context the browser has', async () => {
	const { env } = setup();
	for (const wrap of [
		(c) => ({ toolManager: c }),
		(c) => ({ document: { modelContext: c } }),
		(c) => ({ navigator: { modelContext: c } })
	]) {
		const given = [];
		await register(wrap({ registerTool: (t) => given.push(t) }), env);
		assert.deepEqual(given.map((t) => t.name), ['search_docs', 'read_doc']);
		assert.equal(given[0].description, given[0].naturalLanguageProperties.description);
	}
	await register({ document: {} }, env);
});
