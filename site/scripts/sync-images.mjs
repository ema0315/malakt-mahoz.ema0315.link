import fs from 'node:fs';
import path from 'node:path';
import { LANGS } from '../src/lib/i18n.ts';

const from = path.resolve(import.meta.dirname, '../../content/docs/images');
const to = path.resolve(import.meta.dirname, '../static/images');
if (!fs.existsSync(from)) {
	console.error(`content/docs/images が見つかりません: ${from}`);
	process.exit(1);
}
fs.rmSync(to, { recursive: true, force: true });
fs.cpSync(from, to, { recursive: true });
console.log(`content/docs/images → static/images（${fs.readdirSync(to).length} 個）`);
for (const lang of LANGS.filter((l) => l !== 'en')) {
	const own = path.resolve(import.meta.dirname, `../../content/${lang}/docs/images`);
	if (!fs.existsSync(own)) continue;
	fs.cpSync(own, path.join(to, lang), { recursive: true });
	console.log(`content/${lang}/docs/images → static/images/${lang}（${fs.readdirSync(own).length} 個）`);
}
