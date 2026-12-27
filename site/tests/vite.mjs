import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { after } from 'node:test';
import { fileURLToPath } from 'node:url';
import { createServer } from 'vite';

export const site = fileURLToPath(new URL('..', import.meta.url));

let server = null;
const cacheDir = fs.mkdtempSync(path.join(os.tmpdir(), 'vite-test-'));

export async function load(path) {
	server ??= await createServer({
		root: site,
		configFile: `${site}vite.config.ts`,
		cacheDir,
		server: { middlewareMode: true, hmr: false, ws: false },
		appType: 'custom',
		logLevel: 'silent'
	});
	return server.ssrLoadModule(path);
}

after(async () => {
	await server?.close();
	fs.rmSync(cacheDir, { recursive: true, force: true });
});
