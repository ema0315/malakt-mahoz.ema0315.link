import { langOf, localize, redirectTo } from './site/src/lib/i18n.ts';

export const EDGE_CACHE = 'max-age=300, stale-while-revalidate=31560000';

const LOCALIZED = /^\/(?:changelog|docs(?:\/[^.]*)?|dev(?:\/[^.]*)?)?$/;

const DOCUMENT = /^\/(?:docs|dev)\/[^/.]+$/;
const CURL = /^curl\//;

interface Pages {
	fetch(request: Request): Promise<Response>;
}

export function withCachePolicy(request: Request, response: Response): Response {
	const out = new Response(response.body, response);
	const cacheable = (request.method === 'GET' || request.method === 'HEAD') && response.status === 200;
	out.headers.set('cache-control', cacheable ? 'no-cache' : 'no-store');
	if (cacheable) out.headers.set('cloudflare-cdn-cache-control', EDGE_CACHE);
	else out.headers.delete('cloudflare-cdn-cache-control');
	return out;
}

function anonymous(request: Request): Request {
	const out = new Request(request);
	out.headers.delete('cookie');
	out.headers.delete('authorization');
	return out;
}

function textOf(path: string): string {
	return DOCUMENT.test(localize(path, 'en')) ? `${path}.md` : localize('/llms.txt', langOf(path));
}

function asksForText(request: Request, pathname: string): boolean {
	const reads = request.method === 'GET' || request.method === 'HEAD';
	return reads && CURL.test(request.headers.get('user-agent') ?? '') && LOCALIZED.test(localize(pathname, 'en'));
}

export async function gateway(request: Request & { cf?: { country?: string } }, pages: Pages): Promise<Response> {
	const url = new URL(request.url);
	if (asksForText(request, url.pathname)) {
		const chosen = redirectTo(url.pathname, request.headers.get('cookie'), request.cf?.country);
		for (const path of chosen ? [chosen, url.pathname] : [url.pathname]) {
			const text = await pages.fetch(anonymous(new Request(new URL(textOf(path), url), request)));
			if (text.status !== 404) return text;
		}
	}
	const to = LOCALIZED.test(url.pathname) ? redirectTo(url.pathname, request.headers.get('cookie'), request.cf?.country) : null;
	if (to && (await pages.fetch(new Request(new URL(to, url), { method: 'HEAD' }))).status !== 404) {
		return new Response(null, { status: 302, headers: { location: to + url.search, 'cache-control': 'private, no-store' } });
	}
	return pages.fetch(anonymous(request));
}
