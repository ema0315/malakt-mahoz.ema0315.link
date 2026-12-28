import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { createServer } from 'vite';

const site = path.resolve(import.meta.dirname, '..');
const out = path.join(site, 'src/lib/server/generated.json');
process.chdir(site);
fs.rmSync(out, { force: true });
fs.copyFileSync(path.join(site, '../_headers'), path.join(site, '_headers'));

const cacheDir = fs.mkdtempSync(path.join(os.tmpdir(), 'vite-content-'));
const server = await createServer({
	root: site,
	configFile: path.join(site, 'vite.config.ts'),
	cacheDir,
	server: { middlewareMode: true, hmr: false, ws: false },
	appType: 'custom'
});
try {
	const { getSite, readyLangs, siteUrl } = await server.ssrLoadModule('/src/lib/server/site.ts');
	const { getReleases } = await server.ssrLoadModule('/src/lib/server/releases.ts');
	const langs = readyLangs();
	const sites = {};
	for (const lang of langs) sites[lang] = await getSite(lang);
	fs.writeFileSync(out, JSON.stringify({ origin: siteUrl(), langs, sites, releases: await getReleases() }));
	console.log(`content → ${path.relative(site, out)}: ${langs.join(' ')}`);
} finally {
	await server.close();
	fs.rmSync(cacheDir, { recursive: true, force: true });
}
