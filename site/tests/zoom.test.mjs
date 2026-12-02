import { test } from 'node:test';
import assert from 'node:assert/strict';
import { load } from './vite.mjs';

const { zoomTarget, fitScale } = await load('/src/lib/zoom.ts');

const img = (attrs, { doc = true, link = false, tag = 'IMG', natural = [0, 0], current = '' } = {}) => ({
	tagName: tag,
	currentSrc: current,
	naturalWidth: natural[0],
	naturalHeight: natural[1],
	getAttribute: (n) => attrs[n] ?? null,
	closest: (s) => (s === '.doc, [data-zoom]' ? doc : s === 'a' ? link : false) || null
});

test('zoomTarget opens a document image at the size the page gives it', () => {
	assert.deepEqual(zoomTarget(img({ src: '/images/q7xk2mvp.webp', alt: 'k3vb8wza', width: '850', height: '254' })), {
		src: '/images/q7xk2mvp.webp',
		alt: 'k3vb8wza',
		width: 850,
		height: 254
	});
});

test('zoomTarget uses the shown source and the natural size when the page gives none', () => {
	assert.deepEqual(zoomTarget(img({ src: '/images/q7xk2mvp-light.webp' }, { natural: [1920, 1080], current: 'https://q7xk2mvp.example/images/q7xk2mvp-dark.webp' })), {
		src: 'https://q7xk2mvp.example/images/q7xk2mvp-dark.webp',
		alt: '',
		width: 1920,
		height: 1080
	});
});

test('zoomTarget names a screen shot by its data-zoom text', () => {
	assert.equal(zoomTarget(img({ src: '/images/q7xk2mvp-light.webp', alt: '', 'data-zoom': 'k3vb8wza' })).alt, 'k3vb8wza');
});

test('zoomTarget leaves images outside documents and screen shots, linked images and other elements alone', () => {
	assert.equal(zoomTarget(img({ src: '/q7xk2mvp.svg' }, { doc: false })), null);
	assert.equal(zoomTarget(img({ src: '/q7xk2mvp.webp' }, { link: true })), null);
	assert.equal(zoomTarget(img({}, { tag: 'P' })), null);
	assert.equal(zoomTarget(null), null);
});

test('fitScale shrinks a large image into the window and keeps a small one at its size', () => {
	assert.equal(fitScale({ width: 1920, height: 1080 }, { width: 960, height: 1000 }), 0.5);
	assert.equal(fitScale({ width: 1920, height: 1080 }, { width: 1920, height: 540 }), 0.5);
	assert.equal(fitScale({ width: 850, height: 254 }, { width: 1200, height: 800 }), 1);
});
