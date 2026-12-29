<script lang="ts">
	import { onMount, tick as settled } from 'svelte';
	import { afterNavigate } from '$app/navigation';
	import { locale } from '#lib/locale.svelte.js';
	import { beep, change, clock, connect, nextEnd, tick } from '#lib/clock/store.svelte.js';
	import * as P from '#lib/clock/pomodoro.js';
	import * as T from '#lib/clock/timer.js';
	import { FACES, type Face as FaceName, type Kind } from '#lib/clock/faces.js';
	import { cn } from '#lib/utils.js';
	import { Button } from '#lib/components/ui/button/index.js';
	import { Input } from '#lib/components/ui/input/index.js';
	import PaletteIcon from '@lucide/svelte/icons/palette';
	import SettingsIcon from '@lucide/svelte/icons/settings';
	import XIcon from '@lucide/svelte/icons/x';
	import PlayIcon from '@lucide/svelte/icons/play';
	import PauseIcon from '@lucide/svelte/icons/pause';
	import SquareIcon from '@lucide/svelte/icons/square';
	import SkipIcon from '@lucide/svelte/icons/skip-forward';
	import ResetIcon from '@lucide/svelte/icons/rotate-ccw';
	import PlusIcon from '@lucide/svelte/icons/plus';
	import MinusIcon from '@lucide/svelte/icons/minus';
	import Face from './Face.svelte';

	const PRESETS = [1, 3, 5, 10, 30];

	let view = $state<'clock' | 'faces' | 'settings'>('clock');
	let editing = $state<string | null>(null);
	let panel = $state<HTMLElement>();
	let ready = $state(false);
	let denied = $state(false);

	const t = $derived(locale.t.clock);
	const pomodoro = $derived(clock.kind === 'pomodoro');
	const running = $derived((pomodoro ? clock.pomodoro.since : clock.timer.since) !== null);
	const countdown = $derived(pomodoro || clock.timer.mode === 'countdown');

	function reading(kind: Kind) {
		const phases = { work: t.work, short_break: t.shortBreak, long_break: t.longBreak };
		if (kind === 'pomodoro') {
			const p = clock.pomodoro;
			const ms = P.remainingMs(p, clock.now);
			return {
				ms,
				label: T.clockLabel(ms),
				progress: P.progress(p, clock.now),
				countdown: true,
				rest: p.phase !== 'work',
				status: P.runOf(p) === 'paused' ? `${phases[p.phase]} · ${t.paused}` : phases[p.phase]
			};
		}
		const s = clock.timer;
		const ms = T.shownMs(s, clock.now);
		const down = s.mode === 'countdown';
		const run = T.runOf(s);
		return {
			ms,
			label: T.clockLabel(ms, down ? 'up' : 'down'),
			progress: T.progress(s, clock.now),
			countdown: down,
			rest: false,
			status: run === 'done' ? t.timeUp : run === 'paused' ? t.paused : down ? t.countdown : t.stopwatch
		};
	}

	const shown = $derived(reading(clock.kind));
	const secs = $derived(shown.countdown ? Math.ceil(shown.ms / 1000) : Math.floor(shown.ms / 1000));
	const rounds = $derived(Math.max(1, clock.settings.rounds));
	const lit = $derived(clock.pomodoro.phase === 'long_break' ? rounds : clock.pomodoro.done % rounds);

	function ring(kind: Kind) {
		if (clock.sound) beep();
		if (clock.notify && globalThis.Notification?.permission === 'granted') {
			const phases = { work: t.work, short_break: t.shortBreak, long_break: t.longBreak };
			const body = kind === 'pomodoro' ? phases[clock.pomodoro.phase] : t.timeUp;
			const note = new Notification(kind === 'pomodoro' ? t.pomodoro : t.timer, { body, tag: `clock-${kind}` });
			note.onclick = () => {
				focus();
				change(() => Object.assign(clock, { open: true, kind }));
			};
		}
	}

	function retitle() {
		const base = document.title.replace(/^[\d:]+ · /, '');
		const active = clock.pomodoro.since !== null ? 'pomodoro' : clock.timer.since !== null ? 'timer' : null;
		const title = active ? `${reading(active).label} · ${base}` : base;
		if (title !== document.title) document.title = title;
	}

	function step() {
		tick(ring);
		retitle();
	}

	onMount(() => {
		const disconnect = connect();
		ready = true;
		step();
		const every = setInterval(step, 250);
		document.addEventListener('visibilitychange', step);
		return () => {
			disconnect();
			clearInterval(every);
			document.removeEventListener('visibilitychange', step);
		};
	});

	$effect(() => {
		if (!ready) return;
		const end = nextEnd();
		if (end === null) return;
		const timeout = setTimeout(step, Math.max(0, end - Date.now()) + 20);
		return () => clearTimeout(timeout);
	});

	afterNavigate(() => {
		settled().then(retitle);
	});

	$effect(() => {
		if (clock.open) settled().then(() => panel?.focus({ preventScroll: true }));
		else view = 'clock';
	});

	function toggle() {
		if (clock.sound) beep();
		change((now) => {
			if (pomodoro) clock.pomodoro = running ? P.pause(clock.pomodoro, now) : P.start(clock.pomodoro, now);
			else clock.timer = running ? T.pause(clock.timer, now) : T.start(clock.timer, now);
		});
	}

	function choose(kind: Kind) {
		editing = null;
		change(() => (clock.kind = kind));
	}

	function setting(key: 'work' | 'short_break' | 'long_break' | 'rounds', delta: number) {
		const [min, max] = key === 'rounds' ? P.ROUNDS : P.MINUTES;
		change(() => {
			clock.settings[key] = Math.min(max, Math.max(min, clock.settings[key] + delta));
			clock.pomodoro = P.follow(clock.pomodoro, clock.settings);
		});
	}

	function commit() {
		const length = editing === null ? null : T.parseLength(editing);
		editing = null;
		if (length !== null) change(() => (clock.timer = T.setLength(clock.timer, length)));
	}

	async function notifications(on: boolean) {
		const permission = on ? await globalThis.Notification?.requestPermission() : undefined;
		denied = on && permission !== 'granted';
		change(() => (clock.notify = on && !denied));
	}

	function keys(event: KeyboardEvent) {
		if (event.key === 'Escape') {
			event.preventDefault();
			if (editing !== null) editing = null;
			else if (view !== 'clock') view = 'clock';
			else change(() => (clock.open = false));
		} else if (event.key === ' ' && event.target === panel) {
			event.preventDefault();
			toggle();
		}
	}
</script>

{#snippet face(name: FaceName)}
	<Face face={name} label={shown.label} {secs} progress={shown.progress} countdown={shown.countdown} rest={shown.rest} status={shown.status} />
{/snippet}

{#snippet stepper(label: string, key: 'work' | 'short_break' | 'long_break' | 'rounds', unit: string)}
	<div class="flex items-center justify-between gap-2">
		<span>{label}</span>
		<span class="flex shrink-0 items-center gap-1">
			<Button variant="outline" size="icon-sm" aria-label="{t.stepDown} {label}" onclick={() => setting(key, -1)}><MinusIcon /></Button>
			<span class="w-16 text-center font-mono">{clock.settings[key]} {unit}</span>
			<Button variant="outline" size="icon-sm" aria-label="{t.stepUp} {label}" onclick={() => setting(key, 1)}><PlusIcon /></Button>
		</span>
	</div>
{/snippet}

{#snippet check(label: string, checked: boolean, set: (on: boolean) => void)}
	<label class="flex items-center justify-between gap-2">
		<span>{label}</span>
		<input type="checkbox" class="size-4 accent-primary" {checked} onchange={(e) => set(e.currentTarget.checked)} />
	</label>
{/snippet}

{#if ready && clock.open}
	<!-- svelte-ignore a11y_no_noninteractive_element_interactions -->
	<div
		bind:this={panel}
		role="dialog"
		aria-label={t.title}
		tabindex="-1"
		onkeydown={keys}
		class="clock fixed right-2 bottom-2 z-40 flex max-h-[calc(100dvh-4.5rem)] w-[min(22.5rem,calc(100vw-1rem))] flex-col rounded-xl border bg-card text-card-foreground shadow-high outline-none sm:right-6 sm:bottom-6"
	>
		<div class="flex items-center gap-1 p-3">
			<div class="mr-auto flex gap-0.5 rounded-lg bg-muted p-1 text-sm">
				{#each ['pomodoro', 'timer'] as const as kind (kind)}
					<button
						type="button"
						aria-pressed={clock.kind === kind}
						class={cn('rounded-md px-3 py-1 whitespace-nowrap', clock.kind === kind && 'bg-card shadow-low')}
						onclick={() => choose(kind)}>{t[kind]}</button
					>
				{/each}
			</div>
			<Button variant={view === 'faces' ? 'secondary' : 'ghost'} size="icon-sm" aria-label={t.faces} title={t.faces} aria-pressed={view === 'faces'} onclick={() => (view = view === 'faces' ? 'clock' : 'faces')}><PaletteIcon /></Button>
			<Button variant={view === 'settings' ? 'secondary' : 'ghost'} size="icon-sm" aria-label={t.settings} title={t.settings} aria-pressed={view === 'settings'} onclick={() => (view = view === 'settings' ? 'clock' : 'settings')}><SettingsIcon /></Button>
			<Button variant="ghost" size="icon-sm" aria-label={locale.t.close} title={locale.t.close} onclick={() => change(() => (clock.open = false))}><XIcon /></Button>
		</div>

		<div class="overflow-y-auto px-4 pb-4">
			{#if view === 'faces'}
				<div class="grid grid-cols-3 gap-2">
					{#each FACES[clock.kind] as name (name)}
						<button
							type="button"
							aria-pressed={clock.faces[clock.kind] === name}
							class={cn('flex flex-col items-center gap-1 rounded-lg border p-1 text-xs hover:bg-accent/60', clock.faces[clock.kind] === name && 'border-primary bg-accent')}
							onclick={() => {
								change(() => (clock.faces[clock.kind] = name));
								view = 'clock';
							}}
						>
							<span class="thumb" aria-hidden="true">{@render face(name)}</span>
							{t.face[name]}
						</button>
					{/each}
				</div>
			{:else if view === 'settings'}
				<div class="flex flex-col gap-3 text-sm">
					{#if pomodoro}
						{@render stepper(t.work, 'work', t.minutes)}
						{@render stepper(t.shortBreak, 'short_break', t.minutes)}
						{@render stepper(t.longBreak, 'long_break', t.minutes)}
						{@render stepper(t.roundsLabel, 'rounds', t.roundCount)}
						{@render check(t.autoBreak, clock.settings.auto_break, (on) => change(() => (clock.settings.auto_break = on)))}
					{/if}
					{@render check(t.sound, clock.sound, (on) => {
						change(() => (clock.sound = on));
						if (on) beep();
					})}
					{@render check(t.notification, clock.notify, notifications)}
					{#if denied}<p class="text-destructive" role="alert">{t.notificationDenied}</p>{/if}
				</div>
			{:else}
				{#if !pomodoro}
					<div class="mb-2 flex justify-center gap-1">
						{#each ['countdown', 'stopwatch'] as const as mode (mode)}
							<Button variant={clock.timer.mode === mode ? 'secondary' : 'ghost'} size="sm" aria-pressed={clock.timer.mode === mode} onclick={() => change(() => (clock.timer = T.setMode(clock.timer, mode)))}>{t[mode]}</Button>
						{/each}
					</div>
				{/if}
				{#if editing !== null}
					<form
						class="grid min-h-48 place-items-center"
						onsubmit={(e) => {
							e.preventDefault();
							commit();
						}}
					>
						<Input class="h-16 text-center font-mono text-4xl md:text-4xl" aria-label={t.timeInput} bind:value={editing} onblur={commit} onfocus={(e) => (e.currentTarget as HTMLInputElement).select()} autofocus />
					</form>
				{:else if !pomodoro && countdown && !running}
					<button type="button" class="w-full rounded-lg hover:bg-accent/40" aria-label="{t.timeInput} {shown.label}" onclick={() => (editing = shown.label)}>
						{@render face(clock.faces.timer)}
					</button>
				{:else}
					<div role="timer" aria-label="{shown.status} {shown.label}">{@render face(clock.faces[clock.kind])}</div>
				{/if}
				{#if pomodoro}
					<div class="mt-2 flex justify-center gap-2" aria-label="{lit} / {rounds} {t.roundCount}">
						{#each { length: rounds } as _, i (i)}
							<span class={cn('size-2 rounded-full border', i < lit && 'border-primary bg-primary')}></span>
						{/each}
					</div>
				{/if}
				<div class="mt-4 flex items-center justify-center gap-5">
					{#if pomodoro}
						<Button variant="ghost" size="icon" aria-label={t.stop} title={t.stop} onclick={() => change(() => (clock.pomodoro = P.stop(clock.pomodoro, clock.settings)))}><SquareIcon /></Button>
					{:else}
						<Button variant="ghost" size="icon" aria-label={t.reset} title={t.reset} onclick={() => change(() => (clock.timer = T.reset(clock.timer)))}><ResetIcon /></Button>
					{/if}
					<Button variant="outline" class="size-13 rounded-full" aria-label={running ? t.pause : t.start} title={running ? t.pause : t.start} onclick={toggle}>
						{#if running}<PauseIcon class="size-5" />{:else}<PlayIcon class="size-5" />{/if}
					</Button>
					{#if pomodoro}
						<Button variant="ghost" size="icon" aria-label={t.skip} title={t.skip} onclick={() => change((now) => (clock.pomodoro = P.skip(clock.pomodoro, clock.settings, now)))}><SkipIcon /></Button>
					{:else}
						<Button variant="ghost" size="icon" aria-label={t.addMinute} title={t.addMinute} disabled={!countdown} onclick={() => change(() => (clock.timer = T.add(clock.timer, 60)))}><PlusIcon /></Button>
					{/if}
				</div>
				{#if !pomodoro && countdown}
					<div class="mt-3 flex justify-center gap-1">
						{#each PRESETS as minutes (minutes)}
							<Button variant="outline" size="sm" onclick={() => change(() => (clock.timer = T.setLength(clock.timer, minutes * 60)))}>{minutes} {t.minutes}</Button>
						{/each}
					</div>
				{/if}
			{/if}
			{#if clock.saveFailed}<p class="mt-2 text-sm text-destructive" role="alert">{t.saveFailed}</p>{/if}
		</div>
	</div>
{/if}

<style>
	.thumb {
		display: block;
		width: 6rem;
		height: 5.5rem;
		overflow: hidden;
		pointer-events: none;
	}
	.thumb :global(> div) {
		width: 17rem;
		scale: 0.35;
		transform-origin: top left;
	}
</style>
