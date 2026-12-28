import { visit, SKIP } from 'unist-util-visit';
import type { Root as HRoot, Element } from 'hast';

export function rehypeNoTranslate() {
	return (tree: HRoot) => {
		visit(tree, 'element', (node: Element) => {
			if (node.tagName === 'pre' || node.tagName === 'code') node.properties = { ...node.properties, translate: 'no' };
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
