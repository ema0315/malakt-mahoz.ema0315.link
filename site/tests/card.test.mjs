import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { imageSize } from 'image-size';
import { load, site } from './vite.mjs';

const { LANGS, OG_LOCALE } = await load('/src/lib/i18n.ts');

test('every language has a 1200x630 link card under 1 MB and an og:locale', () => {
	for (const lang of LANGS) {
		const file = fs.readFileSync(path.join(site, 'static/og', `${lang}.png`));
		const { width, height, type } = imageSize(file);
		assert.deepEqual([width, height, type], [1200, 630, 'png'], lang);
		assert.ok(file.length < 1_000_000, lang);
		assert.match(OG_LOCALE[lang], /^[a-z]{2}_[A-Z]{2}$/);
	}
});
