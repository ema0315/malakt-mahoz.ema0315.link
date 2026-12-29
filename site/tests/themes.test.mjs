import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { load } from './vite.mjs';

const { THEMES, choose } = await load('/src/lib/themes.ts');
const css = readFileSync(new URL('../src/routes/themes.css', import.meta.url), 'utf8');

const picked = (id) => {
	const calls = [];
	choose(id, { setTheme: (v) => calls.push(['theme', v]), setMode: (v) => calls.push(['mode', v]) });
	return calls;
};

test('choosing a theme sets its colors and its light or dark mode', () => {
	assert.deepEqual(picked('sakura'), [['theme', 'sakura'], ['mode', 'light']]);
	assert.deepEqual(picked('midnight'), [['theme', 'midnight'], ['mode', 'dark']]);
});

test('choosing the default theme clears the colors and keeps the mode', () => {
	assert.deepEqual(picked('standard'), [['theme', '']]);
});

test('every theme but the default has light and dark colors with the same variables', () => {
	const names = (selector) => [...css.split(`${selector} {`)[1].split('}')[0].matchAll(/--[\w-]+/g)].map(String);
	const wanted = names(":root[data-theme='sakura']");
	for (const { id } of THEMES.slice(1)) {
		assert.deepEqual(names(`:root[data-theme='${id}']`), wanted, id);
		assert.deepEqual(names(`.dark[data-theme='${id}']`), wanted, id);
	}
});
