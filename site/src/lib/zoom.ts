export interface Zoomed {
	src: string;
	alt: string;
	width: number;
	height: number;
}

type Img = {
	tagName: string;
	currentSrc?: string;
	getAttribute(name: string): string | null;
	naturalWidth?: number;
	naturalHeight?: number;
	closest(selector: string): unknown;
};

export function zoomTarget(target: unknown): Zoomed | null {
	const el = target as Img | null;
	if (!el || el.tagName !== 'IMG' || !el.closest('.doc, [data-zoom]') || el.closest('a')) return null;
	const src = el.currentSrc || el.getAttribute('src');
	if (!src) return null;
	return {
		src,
		alt: el.getAttribute('alt') || el.getAttribute('data-zoom') || '',
		width: Number(el.getAttribute('width')) || el.naturalWidth || 0,
		height: Number(el.getAttribute('height')) || el.naturalHeight || 0
	};
}

export function fitScale(image: { width: number; height: number }, room: { width: number; height: number }): number {
	if (!image.width || !image.height) return 1;
	return Math.min(1, room.width / image.width, room.height / image.height);
}
