import { test } from 'node:test';
import assert from 'node:assert/strict';
import { load } from './vite.mjs';

const { translateUrl } = await load('/src/lib/translate.ts');

test('translateUrl opens the page in Google Translate in the language of the browser', () => {
	assert.equal(
		translateUrl('https://q7xk2mvp.example/docs/r9tn?k3vb=1#x8hc', 'fr-FR'),
		'https://translate.google.com/translate?sl=en&tl=fr&u=https%3A%2F%2Fq7xk2mvp.example%2Fdocs%2Fr9tn%3Fk3vb%3D1%23x8hc'
	);
});

test('translateUrl picks Japanese when the browser is in English', () => {
	assert.ok(translateUrl('https://q7xk2mvp.example/', 'en-US').includes('&tl=ja&'));
	assert.ok(translateUrl('https://q7xk2mvp.example/', 'ja').includes('&tl=ja&'));
});
