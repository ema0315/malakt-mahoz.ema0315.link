import { test } from 'node:test';
import assert from 'node:assert/strict';
import { load } from './vite.mjs';

const { copyText } = await load('/src/lib/copy.ts');
const { render } = await load('/src/lib/server/markdown.ts');

const button = (textContent) => ({ closest: () => ({ querySelector: () => (textContent === null ? null : { textContent }) }) });
const target = (textContent) => ({ closest: (selector) => (selector === 'button.copy' ? button(textContent) : null) });

test('copyText gives the code beside the pressed button without the last line break', () => {
	assert.equal(copyText(target('q7xk | sh\n')), 'q7xk | sh');
	assert.equal(copyText(target('q7xk\nr9tn\n')), 'q7xk\nr9tn');
});

test('copyText leaves presses outside a copy button alone', () => {
	assert.equal(copyText({ closest: () => null }), null);
	assert.equal(copyText(null), null);
});

test('every code block has one copy button and inline code has none', async () => {
	const r = await render('# q7xk\n\n`k3vb`\n\n```sh\nr9tn\n```\n\n- m2pd\n\n  ```sh\n  x8hc\n  ```\n', 'README.md', { pages: new Map(), anchors: new Map() }, []);
	assert.equal(r.html.match(/<div class="code"><pre/g).length, 2);
	assert.equal(r.html.match(/<\/pre><button type="button" class="copy" aria-label="Copy" title="Copy"><\/button><\/div>/g).length, 2);
});
