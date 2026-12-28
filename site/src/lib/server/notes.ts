import { unified } from 'unified';
import remarkParse from 'remark-parse';
import remarkGfm from 'remark-gfm';
import remarkRehype from 'remark-rehype';
import rehypeSlug from 'rehype-slug';
import rehypeAutolinkHeadings from 'rehype-autolink-headings';
import rehypeStringify from 'rehype-stringify';
import { visit } from 'unist-util-visit';
import type { Root as HRoot, Element } from 'hast';
import { rehypeCopy, rehypeNoTranslate } from './plugins';

function rehypeExternal() {
	return (tree: HRoot) => {
		visit(tree, 'element', (node: Element) => {
			if (node.tagName === 'a' && /^[a-z][a-z0-9+.-]*:/i.test(String(node.properties.href ?? ''))) {
				node.properties.target = '_blank';
				node.properties.rel = ['noopener', 'noreferrer'];
			}
		});
	};
}

export async function renderNotes(md: string, words: { headingLink: string; copy: string }): Promise<string> {
	const html = await unified()
		.use(remarkParse)
		.use(remarkGfm)
		.use(remarkRehype)
		.use(rehypeSlug)
		.use(rehypeExternal)
		.use(rehypeAutolinkHeadings, {
			behavior: 'append',
			test: ['h2', 'h3', 'h4'],
			properties: { className: ['heading-anchor'], ariaLabel: words.headingLink },
			content: { type: 'text', value: '#' }
		})
		.use(rehypeNoTranslate)
		.use(rehypeCopy, words.copy)
		.use(rehypeStringify)
		.process(md);
	return String(html);
}
