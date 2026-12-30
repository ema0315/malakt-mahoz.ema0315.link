<script lang="ts">
	import { hands, kanji, roman, type Face } from '#lib/clock/faces.js';
	import Glyphs from './Glyphs.svelte';
	import Flip from './Flip.svelte';

	let {
		face,
		label,
		secs,
		progress,
		countdown,
		rest = false,
		status = ''
	}: { face: Face; label: string; secs: number; progress: number; countdown: boolean; rest?: boolean; status?: string } = $props();

	const color = $derived(rest ? 'var(--ring)' : 'var(--primary)');
	const left = $derived(1 - Math.min(1, Math.max(0, progress)));
	const point = (turn: number, r: number) => `${100 + r * Math.sin(turn * 2 * Math.PI)} ${100 - r * Math.cos(turn * 2 * Math.PI)}`;
	const hand = $derived(hands(secs, countdown));
	const sector = $derived(
		hand[0] <= 0 ? '' : `M100 100L100 12A88 88 0 ${hand[0] > 0.5 ? 1 : 0} 1 ${point(hand[0], 88)}Z`
	);
	const parts = $derived([Math.floor(secs / 3600), Math.floor(secs / 60) % 60, secs % 60]);
</script>

<div class="flex w-full flex-col items-center gap-2">
	{#if face === 'ring'}
		<div class="relative grid size-60 place-items-center">
			<svg viewBox="0 0 200 200" class="absolute inset-0 -rotate-90" aria-hidden="true">
				<circle cx="100" cy="100" r="94" fill="none" stroke="var(--muted)" stroke-width="8" />
				<circle cx="100" cy="100" r="94" fill="none" stroke={color} stroke-width="8" pathLength="1" stroke-dasharray="{progress} 1" opacity={progress > 0 ? 1 : 0} />
			</svg>
			<div class="text-center">
				<div class="text-sm text-muted-foreground">{status}</div>
				<div class="font-mono text-5xl" translate="no">{label}</div>
			</div>
		</div>
	{:else if face === 'analog' || face === 'roman'}
		<svg viewBox="0 0 200 200" class="size-52" aria-hidden="true">
			<circle cx="100" cy="100" r="96" fill="var(--card)" stroke="var(--foreground)" stroke-width="3" />
			{#if face === 'analog' && countdown}<path d={sector} fill="var(--accent)" />{/if}
			{#each { length: 12 } as _, i (i)}
				{#if face === 'roman'}
					<text x={point(i / 12, 76).split(' ')[0]} y={point(i / 12, 76).split(' ')[1]} text-anchor="middle" dominant-baseline="central" font-size="14" font-family="serif" fill="var(--foreground)">{roman(i || 12)}</text>
				{:else}
					<path d="M{point(i / 12, 80)}L{point(i / 12, 90)}" stroke="var(--foreground)" stroke-width="3" />
				{/if}
			{/each}
			<path d="M100 100L{point(hand[0], 58)}" stroke="var(--foreground)" stroke-width="5" stroke-linecap="round" />
			<path d="M100 100L{point(hand[1], 70)}" stroke={color} stroke-width="2" stroke-linecap="round" />
			<circle cx="100" cy="100" r="5" fill="var(--foreground)" />
			{#each { length: Math.min(6, parts[0]) } as _, i (i)}
				<circle cx={100 + (i - (Math.min(6, parts[0]) - 1) / 2) * 9} cy="128" r="3" fill={color} />
			{/each}
		</svg>
		<div class="font-mono text-3xl" translate="no">{label}</div>
		<div class="text-sm text-muted-foreground">{status}</div>
	{:else if face === 'dots' || face === 'segments'}
		<div class="panel flex min-h-48 w-full flex-col justify-center gap-3 rounded-xl p-4" style:color="color-mix(in oklab, {color} 55%, var(--clock-lamp))">
			<div class="h-5 text-center text-xs">{status}</div>
			<Glyphs {label} style={face} />
			<span class="sr-only">{label}</span>
			<div class="h-1 rounded bg-current/15"><div class="h-full rounded bg-current" style:width="{progress * 100}%"></div></div>
		</div>
	{:else if face === 'flip'}
		<div class="flex min-h-48 flex-col items-center justify-center gap-3">
			<div class="text-sm text-muted-foreground">{status}</div>
			<Flip {label} />
			<div class="h-1 w-32 rounded bg-muted"><div class="h-full rounded" style:background={color} style:width="{progress * 100}%"></div></div>
		</div>
	{:else if face === 'kanji'}
		<div class="kanji flex min-h-52 items-start justify-center gap-4" aria-hidden="true">
			<span class="flex flex-col items-center text-xl leading-tight text-muted-foreground">{#each `${kanji(parts[2])}秒` as c, i (i)}<span>{c}</span>{/each}</span>
			<span class="h-40 w-0.5 bg-destructive/25"><span class="block w-full bg-destructive" style:height="{progress * 100}%"></span></span>
			<span class={['flex flex-col items-center leading-tight', parts[0] ? 'text-xl' : 'text-3xl']}>{#each `${parts[0] ? `${kanji(parts[0])}時間` : ''}${kanji(parts[1])}分` as c, i (i)}<span>{c}</span>{/each}</span>
		</div>
		<span class="sr-only">{label}</span>
		<div class="text-sm text-muted-foreground">{status}</div>
	{:else if face === 'minimal'}
		<div class="relative grid min-h-48 w-full place-items-center overflow-hidden rounded-xl">
			<div class="absolute inset-x-0 bottom-0 bg-accent" style:height="{progress * 100}%"></div>
			<div class="relative text-center">
				<div class="text-sm text-muted-foreground">{status}</div>
				<div class={['font-mono', label.length > 5 ? 'text-6xl' : 'text-7xl']} translate="no">{label}</div>
			</div>
		</div>
	{:else if face === 'tomato'}
		<svg viewBox="0 0 200 190" class="h-48" aria-hidden="true">
			<ellipse cx="100" cy="108" rx="84" ry="74" fill={rest ? 'var(--clock-leaf-rest)' : 'var(--clock-tomato)'} opacity="0.2" />
			<clipPath id="tomato-left"><rect x="0" y={182 - 148 * left} width="200" height="190" /></clipPath>
			<ellipse cx="100" cy="108" rx="84" ry="74" fill={rest ? 'var(--clock-leaf-rest)' : 'var(--clock-tomato)'} clip-path="url(#tomato-left)" />
			<ellipse cx="66" cy="80" rx="17" ry="8" fill="#fff" opacity="0.25" />
			<path d="M100 40L103 18" stroke="var(--clock-stem)" stroke-width="6" stroke-linecap="round" />
			<path d="M100 36L70 26L86 42L66 52L100 45L134 52L114 42L130 26Z" fill="var(--clock-stem)" />
		</svg>
		<div class="font-mono text-3xl" translate="no">{label}</div>
		<div class="text-sm text-muted-foreground">{status}</div>
	{:else}
		<svg viewBox="0 0 120 180" class="h-48" aria-hidden="true">
			<clipPath id="glass-top"><path d="M20 14H100C100 55 64 70 64 90H56C56 70 20 55 20 14Z" /></clipPath>
			<clipPath id="glass-bottom"><path d="M56 90H64C64 110 100 125 100 166H20C20 125 56 110 56 90Z" /></clipPath>
			<rect x="0" y={90 - 72 * left} width="120" height={72 * left} fill="var(--primary)" clip-path="url(#glass-top)" />
			<rect x="0" y={166 - 70 * (1 - left)} width="120" height={70 * (1 - left)} fill="var(--primary)" clip-path="url(#glass-bottom)" />
			<path d="M20 14H100C100 55 64 70 64 90C64 110 100 125 100 166H20C20 125 56 110 56 90C56 70 20 55 20 14ZM12 14H108M12 166H108" fill="none" stroke="var(--foreground)" stroke-width="3" stroke-linejoin="round" />
		</svg>
		<div class="font-mono text-3xl" translate="no">{label}</div>
		<div class="text-sm text-muted-foreground">{status}</div>
	{/if}
</div>

<style>
	.panel {
		background: var(--clock-panel);
	}
	.kanji {
		font-family: 'Hiragino Mincho ProN', 'Yu Mincho', 'Noto Serif CJK JP', 'Noto Serif JP', serif;
	}
</style>
