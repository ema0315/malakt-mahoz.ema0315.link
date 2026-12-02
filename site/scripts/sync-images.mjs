import fs from 'node:fs';
import path from 'node:path';

const from = path.resolve(import.meta.dirname, '../../content/docs/images');
const to = path.resolve(import.meta.dirname, '../static/images');
if (!fs.existsSync(from)) {
	console.error(`content/docs/images が見つかりません: ${from}`);
	process.exit(1);
}
fs.rmSync(to, { recursive: true, force: true });
fs.cpSync(from, to, { recursive: true });
console.log(`content/docs/images → static/images（${fs.readdirSync(to).length} 個）`);
