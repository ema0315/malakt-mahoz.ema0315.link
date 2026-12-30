import * as P from './pomodoro.js';
import * as T from './timer.js';
import { isFace, type Face, type Kind } from './faces.js';

const KEY = 'clock';
const FRESH_MS = 90_000;

interface Saved {
	open: boolean;
	kind: Kind;
	settings: P.Settings;
	pomodoro: P.Pomodoro;
	timer: T.Timer;
	faces: Record<Kind, Face>;
	sound: boolean;
	notify: boolean;
}

const initial = (): Saved => ({
	open: false,
	kind: 'pomodoro',
	settings: { ...P.DEFAULTS },
	pomodoro: P.create(P.DEFAULTS),
	timer: T.create(),
	faces: { pomodoro: 'ring', timer: 'ring' },
	sound: false,
	notify: false
});

export function restore(text: string | null): Saved {
	const base = initial();
	let raw: Partial<Saved> = {};
	try {
		raw = JSON.parse(text ?? '{}') ?? {};
	} catch {
		return base;
	}
	const settings = { ...base.settings, ...raw.settings };
	return {
		...base,
		...raw,
		settings,
		pomodoro: { ...P.create(settings), ...raw.pomodoro },
		timer: { ...base.timer, ...raw.timer },
		faces: {
			pomodoro: isFace('pomodoro', raw.faces?.pomodoro) ? raw.faces.pomodoro : 'ring',
			timer: isFace('timer', raw.faces?.timer) ? raw.faces.timer : 'ring'
		}
	};
}

export const clock = $state({ ...initial(), now: 0, saveFailed: false });

let audio: AudioContext | undefined;

export function beep(): void {
	audio ??= new AudioContext();
	void audio.resume();
	for (const [i, pitch] of [880, 880, 1175].entries()) {
		const at = audio.currentTime + i * 0.25;
		const tone = audio.createOscillator();
		const gain = audio.createGain();
		tone.frequency.value = pitch;
		gain.gain.setValueAtTime(0.2, at);
		gain.gain.exponentialRampToValueAtTime(0.001, at + 0.22);
		tone.connect(gain).connect(audio.destination);
		tone.start(at);
		tone.stop(at + 0.23);
	}
}

export function save(): void {
	const { now, saveFailed, ...saved } = $state.snapshot(clock);
	try {
		localStorage.setItem(KEY, JSON.stringify(saved));
		clock.saveFailed = false;
	} catch {
		clock.saveFailed = true;
	}
}

export function change(edit: (now: number) => void): void {
	const now = Date.now();
	clock.now = now;
	edit(now);
	save();
}

export function tick(ring: (kind: Kind) => void): void {
	const now = Date.now();
	clock.now = now;
	const before = $state.snapshot(clock);
	const timerEnd = before.timer.since === null ? null : before.timer.since + before.timer.length * 1000 - before.timer.elapsed;
	const pomodoro = P.advance(before.pomodoro, before.settings, now);
	const timer = T.advance(before.timer, now);
	if (pomodoro === before.pomodoro && timer === before.timer) return;
	clock.pomodoro = pomodoro;
	clock.timer = timer;
	save();
	if (pomodoro.ended > before.pomodoro.ended && now - pomodoro.ended_at < FRESH_MS) ring('pomodoro');
	if (timer.ended > before.timer.ended && now - timerEnd! < FRESH_MS) ring('timer');
}

export function nextEnd(): number | null {
	const t = clock.timer;
	const ends = [P.endsAt(clock.pomodoro), t.mode === 'countdown' && t.since !== null ? t.since + t.length * 1000 - t.elapsed : null];
	const found = ends.filter((end) => end !== null);
	return found.length ? Math.min(...found) : null;
}

export function connect(): () => void {
	const load = () => {
		let stored: string | null = null;
		try {
			stored = localStorage.getItem(KEY);
		} catch {
			clock.saveFailed = true;
		}
		Object.assign(clock, restore(stored), { now: Date.now() });
	};
	load();
	const other = (event: StorageEvent) => {
		if (event.key !== KEY) return;
		const open = clock.open;
		load();
		clock.open = open;
	};
	addEventListener('storage', other);
	return () => removeEventListener('storage', other);
}
