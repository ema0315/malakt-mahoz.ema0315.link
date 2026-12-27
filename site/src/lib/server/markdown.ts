import fs from 'node:fs';
import path from 'node:path';
import { unified } from 'unified';
import remarkParse from 'remark-parse';
import remarkGfm from 'remark-gfm';
import remarkRehype from 'remark-rehype';
import rehypeSlug from 'rehype-slug';
import rehypeAutolinkHeadings from 'rehype-autolink-headings';
import rehypeShiki from '@shikijs/rehype';
import rehypeStringify from 'rehype-stringify';
import GithubSlugger from 'github-slugger';
import { visit, SKIP } from 'unist-util-visit';
import { toString as mdToString } from 'mdast-util-to-string';
import { toString as hastToString } from 'hast-util-to-string';
import { imageSize } from 'image-size';
import { LANGS, MESSAGES, langOf } from '#lib/i18n.js';
import type { Root as MdRoot, Heading as MdHeading, Paragraph, Text, Image, Html } from 'mdast';
import type { Root as HRoot, Element, ElementContent } from 'hast';

export const ROOT = path.resolve(process.cwd(), '..', 'content');

const LANG_DIR = `(?:(?:${LANGS.filter((l) => l !== 'en').join('|')})/)?`;
const DOC_PATH = new RegExp(`^${LANG_DIR}docs/[^/]+\\.md$`);
const IMAGE_PATH = new RegExp(`^(${LANG_DIR})docs/images/(.+)$`);

export interface Heading {
	depth: 2 | 3;
	id: string;
	text: string;
}

export interface Section {
	id: string;
	heading: string;
	text: string;
}

export interface Rendered {
	title: string;
	description: string;
	html: string;
	headings: Heading[];
	sections: Section[];
}

export interface LinkTable {
	pages: Map<string, string>;
	anchors: Map<string, Set<string>>;
}

export function parse(md: string): MdRoot {
	return unified().use(remarkParse).use(remarkGfm).parse(md) as MdRoot;
}

export function headingIds(md: string): Set<string> {
	const slugger = new GithubSlugger();
	const ids = new Set<string>();
	visit(parse(md), 'heading', (node: MdHeading) => {
		ids.add(slugger.slug(mdToString(node)));
	});
	return ids;
}

function decode(s: string): string {
	try {
		return decodeURIComponent(s);
	} catch {
		return s;
	}
}

export type Target = 'html' | 'markdown';

export function resolveHref(
	href: string,
	from: string,
	table: LinkTable,
	target: Target = 'html'
): { url: string; external: boolean } | { error: string } {
	if (/^[a-z][a-z0-9+.-]*:/i.test(href)) return { url: href, external: true };
	const hashAt = href.indexOf('#');
	const pathPart = hashAt < 0 ? href : href.slice(0, hashAt);
	const hash = hashAt < 0 ? '' : decode(href.slice(hashAt + 1));
	const repoPath = pathPart
		? path.posix.normalize(path.posix.join(path.posix.dirname(from), decode(pathPart)))
		: from;
	if (repoPath.startsWith('..')) return { error: `リポジトリの外を指しています: ${href}` };

	const page = table.pages.get(repoPath);
	if (page !== undefined) {
		if (hash) {
			const ids = table.anchors.get(repoPath);
			if (ids && !ids.has(hash)) return { error: `見出しがありません: ${href}` };
		}
		const url = target === 'markdown' && !repoPath.endsWith('README.md') ? `${page}.md` : page;
		return { url: pathPart ? url + (hash ? `#${hash}` : '') : `#${hash}`, external: false };
	}
	const image = imageFile(repoPath);
	if (image) return { url: image.url, external: false };
	const abs = path.join(ROOT, repoPath);
	if (!fs.existsSync(abs)) return { error: `ファイルがありません: ${href}` };
	if (DOC_PATH.test(repoPath)) return { error: `サイトの並び（nav.ts）にない文書です: ${href}` };
	return { error: `content/ の文書と画像のほかを指しています。https:// の URL で書いてください: ${href}` };
}

export function imageFile(repoPath: string): { url: string; abs: string } | null {
	const m = repoPath.match(IMAGE_PATH);
	if (!m) return null;
	for (const lang of m[1] ? [m[1], ''] : ['']) {
		const abs = path.join(ROOT, `${lang}docs/images/${m[2]}`);
		if (fs.existsSync(abs)) return { url: `/images/${lang}${m[2]}`, abs };
	}
	return null;
}

export function darkImage(repoPath: string): ReturnType<typeof imageInfo> {
	const dark = repoPath.replace(/-light(\.\w+)$/, '-dark$1');
	const info = dark === repoPath ? null : imageInfo(dark);
	return info && path.posix.dirname(info.url) === path.posix.dirname(imageInfo(repoPath)?.url ?? '') ? info : null;
}

export function imageInfo(repoPath: string): { url: string; width: number; height: number } | null {
	const image = imageFile(repoPath);
	return image && { url: image.url, ...imageDims(image.abs) };
}

export function imageDims(abs: string): { width: number; height: number } {
	const { width, height } = imageSize(fs.readFileSync(abs));
	const scale = /-2x\.\w+$/.test(abs) ? 2 : 1;
	return { width: Math.round((width ?? 0) / scale), height: Math.round((height ?? 0) / scale) };
}

function img(src: string, alt: string, size: { width: number; height: number }, className?: string): Element {
	return {
		type: 'element',
		tagName: 'img',
		properties: {
			src,
			alt,
			width: size.width,
			height: size.height,
			loading: 'lazy',
			decoding: 'async',
			...(className ? { className: [className] } : {})
		},
		children: []
	};
}

export function rehypeNoTranslate() {
	return (tree: HRoot) => {
		visit(tree, 'element', (node: Element) => {
			if (node.tagName === 'pre' || node.tagName === 'code') node.properties = { ...node.properties, translate: 'no' };
		});
	};
}

export const IRREVERSIBLE = [
	'※この操作を実行すると元に戻せません。',
	'This action cannot be undone.',
	'※이 작업을 실행하면 되돌릴 수 없습니다.',
	'此操作无法撤销。',
	'此操作無法復原。'
];

export function rehypeIrreversible() {
	return (tree: HRoot) => {
		visit(tree, 'element', (node: Element) => {
			if (node.tagName === 'strong' && IRREVERSIBLE.includes(hastToString(node))) node.properties = { ...node.properties, className: ['irreversible'] };
		});
	};
}

export function rehypeCopy(label: string) {
	return (tree: HRoot) => {
		visit(tree, 'element', (node: Element, index, parent) => {
			if (node.tagName !== 'pre' || !parent || index === undefined) return;
			parent.children[index] = {
				type: 'element',
				tagName: 'div',
				properties: { className: ['code'] },
				children: [
					node,
					{ type: 'element', tagName: 'button', properties: { type: 'button', className: ['copy'], ariaLabel: label, title: label }, children: [] }
				]
			};
			return SKIP;
		});
	};
}

function rehypeSite(opts: { from: string; table: LinkTable; errors: string[]; out: { headings: Heading[]; sections: Section[] }; title: string }) {
	return (tree: HRoot) => {
		visit(tree, 'element', (node: Element, index, parent) => {
			if (node.tagName === 'a' && typeof node.properties.href === 'string') {
				const r = resolveHref(node.properties.href, opts.from, opts.table);
				if ('error' in r) {
					opts.errors.push(`${opts.from}: ${r.error}`);
					return;
				}
				node.properties.href = r.url;
				if (r.external) {
					node.properties.target = '_blank';
					node.properties.rel = ['noopener', 'noreferrer'];
				}
			}
			if (node.tagName === 'img' && typeof node.properties.src === 'string' && parent && index !== undefined) {
				const src = node.properties.src;
				const alt = String(node.properties.alt ?? '');
				if (/^https?:/.test(src)) return;
				const repoPath = path.posix.normalize(path.posix.join(path.posix.dirname(opts.from), decode(src)));
				const info = imageInfo(repoPath);
				if (!info) {
					opts.errors.push(`${opts.from}: 画像がありません: ${src}`);
					return;
				}
				const darkInfo = darkImage(repoPath);
				const replacement: Element = darkInfo
					? {
							type: 'element',
							tagName: 'span',
							properties: { className: ['img-pair'] },
							children: [img(info.url, alt, info, 'only-light'), img(darkInfo.url, alt, darkInfo, 'only-dark')]
						}
					: img(info.url, alt, info);
				parent.children[index] = replacement as ElementContent;
				return SKIP;
			}
		});

		visit(tree, 'element', (node: Element, index, parent) => {
			if (node.tagName === 'table' && parent && index !== undefined) {
				parent.children[index] = {
					type: 'element',
					tagName: 'div',
					properties: { className: ['table-wrap'] },
					children: [node]
				};
				return SKIP;
			}
		});

		const h1 = tree.children.findIndex((n) => n.type === 'element' && n.tagName === 'h1');
		if (h1 >= 0) tree.children.splice(h1, 1);

		let current: Section = { id: '', heading: opts.title, text: '' };
		const sections: Section[] = [current];
		for (const node of tree.children) {
			if (node.type === 'element' && (node.tagName === 'h2' || node.tagName === 'h3')) {
				const id = String(node.properties.id ?? '');
				const text = hastToString(node).trim();
				opts.out.headings.push({ depth: node.tagName === 'h2' ? 2 : 3, id, text });
				current = { id, heading: text, text: '' };
				sections.push(current);
			} else if (node.type === 'element') {
				const t = hastToString(node).replace(/\s+/g, ' ').trim();
				if (t) current.text += (current.text ? ' ' : '') + t;
			}
		}
		opts.out.sections.push(...sections);
	};
}

const NADO = '\u306a\u3069';
const PROSE_RULES: [pattern: RegExp, message: string][] = [
	[/[\uff08\uff09()]/, '括弧があります。括弧の中身は、括弧なしの文に書き直してください'],
	[new RegExp(NADO), `「${NADO}」があります。集合を表す名前に言い換えてください`],
	[/\betc\b/i, '「etc.」があります。集合を表す名前に言い換えてください']
];

export const LIST_ITEM_LIMIT = 20;

function htmlProse(html: string): string {
	const alts = [...html.matchAll(/\balt="([^"]*)"/g)].map((m) => m[1]);
	return [...alts, html.replace(/<[^>]*>/g, ' ')].join(' ').trim();
}

export function proseProblems(tree: MdRoot, from: string): string[] {
	const problems: string[] = [];
	visit(tree, 'listItem', (node) => {
		const text = mdToString(node).replace(/\s+/g, ' ').trim();
		if (Array.from(text).length > LIST_ITEM_LIMIT) {
			const line = node.position?.start.line ?? 0;
			problems.push(`${from}:${line}: 箇条書きの 1 項目が ${LIST_ITEM_LIMIT} 文字を超えています。名詞にするか、表か文に書き直してください: ${clip(text, 60)}`);
		}
	});
	visit(tree, (node) => {
		const text =
			node.type === 'text'
				? (node as Text).value
				: node.type === 'image'
					? ((node as Image).alt ?? '')
					: node.type === 'html'
						? htmlProse((node as Html).value)
						: null;
		if (!text) return;
		for (const [pattern, message] of PROSE_RULES) {
			if (pattern.test(text)) {
				const line = node.position?.start.line ?? 0;
				problems.push(`${from}:${line}: ${message}: ${clip(text.replace(/\s+/g, ' ').trim(), 60)}`);
			}
		}
	});
	return problems;
}

export function clip(s: string, n: number): string {
	const chars = Array.from(s);
	return chars.length > n ? chars.slice(0, n).join('') + '…' : s;
}

export async function render(md: string, from: string, table: LinkTable, errors: string[], opts: { prose?: boolean } = {}): Promise<Rendered> {
	const t = MESSAGES[langOf(`/${from}`)];
	const tree = parse(md);
	if (opts.prose ?? true) errors.push(...proseProblems(tree, from));
	let title = '';
	let description = '';
	const h1 = tree.children.find((n): n is MdHeading => n.type === 'heading' && n.depth === 1);
	if (h1) title = mdToString(h1);
	const firstPara = tree.children.find((n): n is Paragraph => n.type === 'paragraph');
	if (firstPara) description = clip(mdToString(firstPara).replace(/\s+/g, ' ').trim(), 120);

	const out = { headings: [] as Heading[], sections: [] as Section[] };
	const processor = unified()
		.use(remarkRehype)
		.use(rehypeSlug)
		.use(rehypeSite, { from, table, errors, out, title })
		.use(rehypeAutolinkHeadings, {
			behavior: 'append',
			test: ['h2', 'h3', 'h4'],
			properties: { className: ['heading-anchor'], ariaLabel: t.headingLink },
			content: { type: 'text', value: '#' }
		})
		.use(rehypeShiki, {
			themes: { light: 'github-light', dark: 'github-dark' },
			defaultColor: false,
			langs: ['sh', 'bash', 'toml', 'html', 'json', 'rust', 'typescript', 'javascript', 'yaml'],
			fallbackLanguage: 'text',
			defaultLanguage: 'text'
		})
		.use(rehypeNoTranslate)
		.use(rehypeIrreversible)
		.use(rehypeCopy, t.copy)
		.use(rehypeStringify);
	const hast = (await processor.run(tree as never)) as HRoot;
	const html = processor.stringify(hast as never);
	return { title, description, html: String(html), headings: out.headings, sections: out.sections };
}
