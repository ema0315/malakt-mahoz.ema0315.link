import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';
import { pathToFileURL } from 'node:url';

const { chromium } = createRequire(import.meta.url)('playwright');
const root = path.resolve(import.meta.dirname, '..');
const at = (...parts) => path.join(root, ...parts);
const data = (file, type) => `data:${type};base64,${fs.readFileSync(file).toString('base64')}`;
const fonts = ['400', '700']
	.map((w) => fs.readFileSync(at('site/node_modules/@fontsource/line-seed-jp', `${w}.css`), 'utf8')
		.replace(/url\(\.\/files\//g, `url(${pathToFileURL(at('site/node_modules/@fontsource/line-seed-jp/files'))}/`))
	.join('\n');
const families = {
	en: "'LINE Seed JP'",
	ja: "'LINE Seed JP'",
	ko: "'Noto Sans CJK KR'",
	'zh-hans': "'Noto Sans CJK SC'",
	'zh-hant': "'Noto Sans CJK TC'"
};

fs.mkdirSync(at('site/static/og'), { recursive: true });
const work = fs.mkdtempSync('/tmp/card-');
const browser = await chromium.launch({ args: ['--allow-file-access-from-files'] });
const page = await browser.newPage({ viewport: { width: 1200, height: 630 } });
for (const [lang, family] of Object.entries(families)) {
	const dir = lang === 'en' ? 'content' : `content/${lang}`;
	const readme = fs.readFileSync(at(dir, 'README.md'), 'utf8').split('\n');
	const tagline = readme.slice(1).find((l) => l.trim() && !l.startsWith('[![') && !l.startsWith('![')).trim();
	const own = at(dir, 'docs/images/list-light.webp');
	const shot = fs.existsSync(own) ? own : at('content/docs/images/list-light.webp');
	const html = `<!doctype html><html lang="${lang}"><meta charset="utf-8"><style>${fonts}
html,body{margin:0;width:1200px;height:630px;overflow:hidden;background:#17223b;color:#f4eee1;font-family:${family}}
header{position:absolute;left:64px;top:52px;display:flex;align-items:center;gap:28px}
header span{position:relative;width:120px;height:120px}
header img{width:120px;height:120px}
header i{position:absolute;inset:7.5px;border:3px solid #f4eee155;border-radius:24px}
h1{margin:0;font-size:82px;font-weight:700;font-family:'LINE Seed JP'}
p{position:absolute;left:68px;top:188px;margin:0;font-size:46px;font-weight:700;color:#ff8a3d;white-space:nowrap}
.shot{position:absolute;left:180px;top:286px;width:956px;border-radius:16px;box-shadow:0 24px 60px #0008}
</style><header><span><img src="${data(at('site/static/favicon.svg'), 'image/svg+xml')}" alt=""><i></i></span><h1>Malakt Mahoz</h1></header><p>${tagline}</p><img class="shot" src="${data(shot, 'image/webp')}" alt=""></html>`;
	const file = path.join(work, `${lang}.html`);
	fs.writeFileSync(file, html);
	await page.goto(pathToFileURL(file).href, { waitUntil: 'networkidle' });
	await page.evaluate(() => document.fonts.ready);
	await page.screenshot({ path: at('site/static/og', `${lang}.png`) });
}
await browser.close();
fs.rmSync(work, { recursive: true, force: true });
