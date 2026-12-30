export type Phase = 'work' | 'short_break' | 'long_break';

export interface Settings {
	work: number;
	short_break: number;
	long_break: number;
	rounds: number;
	auto_break: boolean;
}

export interface Pomodoro {
	phase: Phase;
	done: number;
	length: number;
	since: number | null;
	elapsed: number;
	ended: number;
	ended_at: number;
	last_ended: Phase | null;
}

export type Run = 'ready' | 'running' | 'paused';

export const DEFAULTS: Settings = { work: 25, short_break: 5, long_break: 15, rounds: 4, auto_break: false };
export const MINUTES = [1, 180] as const;
export const ROUNDS = [1, 12] as const;
const MAX_STEPS = 3;

const seconds = (settings: Settings, phase: Phase) => (phase === 'work' ? settings.work : settings[phase]) * 60;

const reset = (t: Pomodoro, settings: Settings): Pomodoro => ({ ...t, length: seconds(settings, t.phase), since: null, elapsed: 0 });

export const create = (settings: Settings): Pomodoro =>
	reset({ phase: 'work', done: 0, length: 0, since: null, elapsed: 0, ended: 0, ended_at: 0, last_ended: null }, settings);

export const runOf = (t: Pomodoro): Run => (t.since !== null ? 'running' : t.elapsed > 0 ? 'paused' : 'ready');

export const elapsedMs = (t: Pomodoro, now: number) =>
	Math.min(t.elapsed + (t.since === null ? 0 : Math.max(0, now - t.since)), t.length * 1000);

export const remainingMs = (t: Pomodoro, now: number) => Math.max(0, t.length * 1000 - elapsedMs(t, now));

export const progress = (t: Pomodoro, now: number) => (t.length <= 0 ? 0 : elapsedMs(t, now) / (t.length * 1000));

export const endsAt = (t: Pomodoro) => (t.since === null ? null : t.since + Math.max(0, t.length * 1000 - t.elapsed));

export const start = (t: Pomodoro, now: number): Pomodoro => (t.since === null ? { ...t, since: now } : t);

export const pause = (t: Pomodoro, now: number): Pomodoro =>
	t.since === null ? t : { ...t, since: null, elapsed: elapsedMs(t, now) };

export const stop = (t: Pomodoro, settings: Settings): Pomodoro => reset({ ...t, phase: 'work', done: 0 }, settings);

function finish(t: Pomodoro, settings: Settings, at: number, timed: boolean): Pomodoro {
	const ended = t.phase;
	const done = ended === 'work' ? t.done + 1 : ended === 'long_break' ? 0 : t.done;
	const phase: Phase = ended !== 'work' ? 'work' : done % Math.max(1, settings.rounds) === 0 ? 'long_break' : 'short_break';
	const next = reset({ ...t, phase, done }, settings);
	if (timed) {
		next.ended += 1;
		next.ended_at = at;
		next.last_ended = ended;
	}
	if (phase !== 'work' && settings.auto_break) next.since = at;
	return next;
}

export const skip = (t: Pomodoro, settings: Settings, now: number): Pomodoro => finish(pause(t, now), settings, now, false);

export function advance(t: Pomodoro, settings: Settings, now: number): Pomodoro {
	for (let i = 0; i < MAX_STEPS; i++) {
		const end = endsAt(t);
		if (end === null || now < end) break;
		t = finish(t, settings, end, true);
	}
	return t;
}

export const follow = (t: Pomodoro, settings: Settings): Pomodoro =>
	runOf(t) === 'ready' ? { ...t, length: seconds(settings, t.phase) } : t;
