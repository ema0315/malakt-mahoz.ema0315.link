import { clip, find, type Entry } from './search.js';
import { LANGS, isLang, localize, type Lang } from './i18n.js';

export interface Env {
	origin: string;
	lang: () => Lang;
	fetch: (url: string) => Promise<Response>;
}

export interface ModelContext {
	registerTool: (tool: object) => unknown;
}

export interface Scope {
	toolManager?: ModelContext;
	document?: { modelContext?: ModelContext };
	navigator?: { modelContext?: ModelContext };
}

const lang = { type: 'string', enum: [...LANGS], description: 'Language of the documentation. Defaults to the language of the open page.' };

export function tools(env: Env) {
	const indexes = new Map<Lang, Entry[]>();

	async function get(path: string): Promise<Response> {
		const res = await env.fetch(env.origin + path);
		if (!res.ok) throw new Error(`HTTP ${res.status}: ${path}`);
		return res;
	}

	async function index(of: Lang): Promise<Entry[]> {
		let entries = indexes.get(of);
		if (!entries) {
			entries = (await (await get(localize('/search.json', of))).json()) as Entry[];
			indexes.set(of, entries);
		}
		return entries;
	}

	const langFor = (value: unknown): Lang => (typeof value === 'string' && isLang(value) ? value : env.lang());

	async function searchDocs(input: { query?: unknown; lang?: unknown }) {
		const hits = find(await index(langFor(input.lang)), String(input.query ?? ''));
		return {
			results: hits.map(({ entry, snippet }) => ({
				page: entry.page,
				heading: entry.heading,
				url: env.origin + entry.url,
				text: snippet || clip(entry.text, 200)
			}))
		};
	}

	async function readDoc(input: { url?: unknown }) {
		const url = new URL(String(input.url ?? ''), env.origin);
		const path = url.pathname.replace(/\.md$/, '');
		const first = path.split('/')[1];
		const of: Lang = isLang(first) ? first : 'en';
		if (url.origin !== env.origin || !(await index(of)).some((e) => e.url === path)) {
			throw new Error(`Not a documentation page: ${url.href}. Use a url returned by search_docs.`);
		}
		return { url: env.origin + path, markdown: await (await get(`${path}.md`)).text() };
	}

	return [
		tool(
			'search_docs',
			'Search the documentation',
			'Search the Malakt Mahoz documentation by words. Returns matching pages and headings. An empty query lists every page.',
			{ query: { type: 'string', description: 'Words separated by spaces. Every word must match.' }, lang },
			['query'],
			searchDocs
		),
		tool(
			'read_doc',
			'Read a documentation page',
			'Read one Malakt Mahoz documentation page as Markdown.',
			{ url: { type: 'string', description: 'A url returned by search_docs.' } },
			['url'],
			readDoc
		)
	];
}

function tool<I>(name: string, title: string, description: string, properties: object, required: string[], execute: (input: I) => Promise<object>) {
	const natural = {
		title,
		description,
		inputSchema: { type: 'object', properties, required },
		outputSchema: { type: 'object' },
		annotations: { readOnlyHint: true, effectHint: 'none', outputTrustHint: 'trusted' }
	};
	return { name, ...natural, naturalLanguageProperties: natural, execute };
}

export async function register(scope: Scope, env: Env): Promise<void> {
	const context = scope.toolManager ?? scope.document?.modelContext ?? scope.navigator?.modelContext;
	if (!context) return;
	await Promise.all(tools(env).map((t) => context.registerTool(t)));
}
