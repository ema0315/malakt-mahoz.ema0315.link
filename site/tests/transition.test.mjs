import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { load, site } from './vite.mjs';

const { crossfade } = await load('/src/lib/transition.ts');

const nav = (from, to, complete = Promise.resolve()) => ({
	from: { url: new URL(from, 'https://q7xk2mvp.example') },
	to: { url: new URL(to, 'https://q7xk2mvp.example') },
	complete
});

test('crossfade starts a view transition that waits for the new page', async () => {
	const order = [];
	let finish;
	const complete = new Promise((r) => (finish = r)).then(() => order.push('complete'));
	let update;
	const doc = { startViewTransition: (u) => ((update = u), {}) };
	const ready = crossfade(nav('/docs/r9tn4hce', '/dev/k3vb8wza', complete), doc);
	const done = update().then(() => order.push('update'));
	await ready;
	order.push('ready');
	finish();
	await done;
	assert.deepEqual(order, ['ready', 'complete', 'update']);
});

test('crossfade leaves a jump inside the same page and a browser without view transitions alone', () => {
	let started = 0;
	const doc = { startViewTransition: () => (started++, {}) };
	assert.equal(crossfade(nav('/docs/r9tn4hce', '/docs/r9tn4hce#x8hc'), doc), undefined);
	assert.equal(crossfade(nav('/docs/r9tn4hce', '/dev/k3vb8wza'), {}), undefined);
	assert.equal(started, 0);
});

test('the layout crossfades pages and keeps the header and the sidebar in place', () => {
	const read = (rel) => fs.readFileSync(path.join(site, rel), 'utf8');
	assert.match(read('src/routes/+layout.svelte'), /onNavigate\(\(navigation\) => crossfade\(navigation, document\)\)/);
	assert.match(read('src/lib/components/site/Header.svelte'), /\[view-transition-name:site-header\]/);
	assert.match(read('src/lib/components/site/DocsShell.svelte'), /\[view-transition-name:site-sidebar\]/);
	const css = read('src/routes/layout.css');
	assert.match(css, /::view-transition-old\(root\)[^}]*site-fade-out/);
	assert.match(css, /::view-transition-new\(root\)[^}]*site-fade-in/);
	assert.match(css, /prefers-reduced-motion: reduce/);
});
