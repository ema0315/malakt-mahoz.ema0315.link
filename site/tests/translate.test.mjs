import { test } from 'node:test';
import assert from 'node:assert/strict';
import { load } from './vite.mjs';

const tr = await load('/src/lib/translate.ts');

test('targetLanguage picks the language of the browser and Japanese for an English browser', () => {
	assert.equal(tr.targetLanguage('fr-FR'), 'fr');
	assert.equal(tr.targetLanguage('en-US'), 'ja');
	assert.equal(tr.targetLanguage('ja'), 'ja');
});

test('translatedTo reads the language from the Google Translate cookie', () => {
	assert.equal(tr.translatedTo('q7xk=r9tn; googtrans=/en/ja; x8hc=m2pd'), 'ja');
	assert.equal(tr.translatedTo('googtrans=%2Fen%2Ffr'), 'fr');
	assert.equal(tr.translatedTo('googtrans=/en/en'), null);
	assert.equal(tr.translatedTo('q7xk=r9tn'), null);
});

test('translateCookies sets the cookie for the page and clears it for the host and every parent domain', () => {
	assert.deepEqual(tr.translateCookies('ja', 'q7xk.r9tn.example'), ['googtrans=/en/ja; path=/']);
	const clear = 'googtrans=; path=/; expires=Thu, 01 Jan 1970 00:00:00 GMT';
	assert.deepEqual(tr.translateCookies(null, 'q7xk.r9tn.example'), [
		clear,
		`${clear}; domain=.q7xk.r9tn.example`,
		`${clear}; domain=.r9tn.example`
	]);
	assert.deepEqual(tr.translateCookies(null, 'localhost'), [clear]);
});

test('startTranslator loads the Google Translate element once into the page', () => {
	const added = [];
	const doc = {
		getElementById: (id) => added.find((s) => s.id === id) ?? null,
		createElement: () => ({}),
		head: { append: (s) => added.push(s) }
	};
	const made = [];
	const win = {
		document: doc,
		google: { translate: { TranslateElement: function (options, id) { made.push([options, id]); } } }
	};
	tr.startTranslator(win);
	tr.startTranslator(win);
	assert.equal(added.length, 1);
	assert.equal(added[0].src, 'https://translate.google.com/translate_a/element.js?cb=siteTranslateInit');
	win.siteTranslateInit();
	assert.deepEqual(made, [[{ pageLanguage: 'en', autoDisplay: false }, 'site-translate']]);
});
