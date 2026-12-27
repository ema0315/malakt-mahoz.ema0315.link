import { redirectTo } from './site/src/lib/i18n.ts';

interface Env {
	ASSETS: { fetch(request: Request): Promise<Response> };
}

export default {
	async fetch(request: Request & { cf?: { country?: string } }, env: Env): Promise<Response> {
		const url = new URL(request.url);
		const to = redirectTo(url.pathname, request.headers.get('cookie'), request.cf?.country);
		if (!to || (await env.ASSETS.fetch(new Request(new URL(to, url)))).status === 404) return env.ASSETS.fetch(request);
		return new Response(null, { status: 302, headers: { location: to + url.search, 'cache-control': 'private, no-store' } });
	}
};
