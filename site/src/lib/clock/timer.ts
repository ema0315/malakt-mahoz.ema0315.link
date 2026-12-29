export type Mode = 'countdown' | 'stopwatch';

export interface Timer {
	mode: Mode;
	length: number;
	since: number | null;
	elapsed: number;
	done: boolean;
	ended: number;
}

export type Run = 'ready' | 'running' | 'paused' | 'done';

export const MIN_SECS = 1;
export const MAX_SECS = 100 * 3600 - 1;
export const DEFAULT_SECS = 5 * 60;
const STOPWATCH_MAX_MS = (MAX_SECS + 1) * 1000 - 1;

export const create = (): Timer => ({ mode: 'countdown', length: DEFAULT_SECS, since: null, elapsed: 0, done: false, ended: 0 });

export const runOf = (t: Timer): Run => (t.since !== null ? 'running' : t.done ? 'done' : t.elapsed > 0 ? 'paused' : 'ready');

const cap = (t: Timer) => (t.mode === 'countdown' ? t.length * 1000 : STOPWATCH_MAX_MS);

export const elapsedMs = (t: Timer, now: number) =>
	Math.min(t.elapsed + (t.since === null ? 0 : Math.max(0, now - t.since)), cap(t));

export const shownMs = (t: Timer, now: number) =>
	t.mode === 'countdown' ? Math.max(0, t.length * 1000 - elapsedMs(t, now)) : elapsedMs(t, now);

export const progress = (t: Timer, now: number) =>
	t.mode === 'stopwatch' ? (elapsedMs(t, now) % 60_000) / 60_000 : t.length > 0 ? elapsedMs(t, now) / (t.length * 1000) : 0;

export function advance(t: Timer, now: number): Timer {
	if (t.since === null || now < t.since + Math.max(0, cap(t) - t.elapsed)) return t;
	const next = { ...t, since: null, elapsed: cap(t) };
	if (t.mode === 'countdown') {
		next.done = true;
		next.ended += 1;
	}
	return next;
}

export const reset = (t: Timer): Timer => ({ ...t, since: null, elapsed: 0, done: false });

export function start(t: Timer, now: number): Timer {
	const from = t.done || (t.mode === 'stopwatch' && t.elapsed >= cap(t)) ? reset(t) : t;
	return from.since === null ? { ...from, since: now } : from;
}

export const pause = (t: Timer, now: number): Timer => (t.since === null ? t : { ...t, since: null, elapsed: elapsedMs(t, now) });

export const setLength = (t: Timer, secs: number): Timer =>
	secs >= MIN_SECS && secs <= MAX_SECS ? reset({ ...t, length: secs }) : t;

export function add(t: Timer, secs: number): Timer {
	if (t.mode !== 'countdown' || secs <= 0) return t;
	const next = { ...t, length: Math.min(t.length + secs, MAX_SECS) };
	if (t.done) {
		next.done = false;
		next.elapsed = t.length * 1000;
	}
	return next;
}

export const setMode = (t: Timer, mode: Mode): Timer => (t.mode === mode ? t : reset({ ...t, mode }));

export function parseLength(input: string): number | null {
	const text = input
		.replace(/[０-９：]/g, (c) => String.fromCharCode(c.charCodeAt(0) - 0xfee0))
		.replace(/\s/g, '');
	if (text.includes(':')) {
		const parts = text.split(':');
		if (!parts.every((p) => /^\d+$/.test(p))) return null;
		const v = parts.map(Number);
		if (v.length === 2 && v[1] < 60) return v[0] * 60 + v[1];
		if (v.length === 3 && v[1] < 60 && v[2] < 60) return v[0] * 3600 + v[1] * 60 + v[2];
		return null;
	}
	if (/^\d+$/.test(text)) return Number(text) * 60;
	if (!/^(\d+(時間|分|秒))+$/.test(text)) return null;
	const unit = { 時間: 3600, 分: 60, 秒: 1 };
	return [...text.matchAll(/(\d+)(時間|分|秒)/g)].reduce((sum, m) => sum + Number(m[1]) * unit[m[2] as keyof typeof unit], 0);
}

const pad = (n: number) => String(n).padStart(2, '0');

export function clockLabel(ms: number, round: 'up' | 'down' = 'up'): string {
	const total = Math.floor((Math.max(0, ms) + (round === 'up' ? 999 : 0)) / 1000);
	const [h, m, s] = [Math.floor(total / 3600), Math.floor(total / 60) % 60, total % 60];
	return h > 0 ? `${h}:${pad(m)}:${pad(s)}` : `${pad(m)}:${pad(s)}`;
}
