import { test } from 'node:test';
import assert from 'node:assert/strict';
import { load } from './vite.mjs';

const { langOf, localize, redirectTo, LANGS, MESSAGES } = await load('/src/lib/i18n.ts');

test('langOf reads the language from the first part of the path', () => {
	for (const path of ['/ja', '/ja/', '/ja/docs/ai']) assert.equal(langOf(path), 'ja');
	for (const path of ['/', '/docs/ai', '/jam2pd']) assert.equal(langOf(path), 'en');
});

test('localize moves a path to the other language and back', () => {
	for (const [en, ja] of [
		['/', '/ja'],
		['/docs/ai#k3vb', '/ja/docs/ai#k3vb']
	]) {
		for (const path of [en, ja]) {
			assert.equal(localize(path, 'en'), en);
			assert.equal(localize(path, 'ja'), ja);
		}
	}
});

test('visitors in japan are sent to japanese and others stay in english', () => {
	assert.equal(redirectTo('/', null, 'JP'), '/ja');
	assert.equal(redirectTo('/docs/ai', null, 'JP'), '/ja/docs/ai');
	assert.equal(redirectTo('/docs/ai', null, 'US'), null);
	assert.equal(redirectTo('/docs/ai', null, undefined), null);
});

test('visitors in korea and the chinese speaking regions are sent to their language', () => {
	for (const [country, to] of [
		['KR', '/ko'],
		['CN', '/zh-hans'],
		['SG', '/zh-hans'],
		['TW', '/zh-hant'],
		['HK', '/zh-hant'],
		['MO', '/zh-hant']
	]) {
		assert.equal(redirectTo('/', null, country), to);
	}
	assert.equal(redirectTo('/docs/ai', 'lang=zh-hant', 'JP'), '/zh-hant/docs/ai');
});

test('the chosen language wins over the country', () => {
	assert.equal(redirectTo('/docs/ai', 'lang=en', 'JP'), null);
	assert.equal(redirectTo('/docs/ai', 'q7xk=r9tn; lang=ja', 'US'), '/ja/docs/ai');
	assert.equal(redirectTo('/docs/ai', 'xlang=en', 'JP'), '/ja/docs/ai');
});

test('a japanese address is shown as it is', () => {
	assert.equal(redirectTo('/ja/docs/ai', 'lang=en', 'US'), null);
});

test('files and page data are given as they are', () => {
	for (const path of ['/docs/ai.md', '/docs/ai/__data.json']) assert.equal(redirectTo(path, 'lang=ja', 'JP'), null);
});

test('the language menu shows each language in its own name', () => {
	assert.deepEqual(
		LANGS.map((lang) => MESSAGES[lang].languageName),
		['English', '日本語', '한국어', '简体中文', '繁體中文']
	);
});

test('every language has every message', () => {
	for (const lang of LANGS) assert.deepEqual(Object.keys(MESSAGES[lang]), Object.keys(MESSAGES.en));
});

test('the text to teach an AI names the page and asks in that language', () => {
	const url = 'https://q7xk2mvp.example/docs/r9tn.md';
	assert.equal(MESSAGES.en.teachPrompt(url), `Read ${url} and help me based on it.`);
	assert.equal(MESSAGES.ja.teachPrompt(url), `${url} を読んで、この内容に沿って手伝ってください。`);
});
