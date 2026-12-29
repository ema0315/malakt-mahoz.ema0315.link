<script lang="ts">
	import { DOTS, SEGMENTS } from '#lib/clock/faces.js';

	let { label, style }: { label: string; style: 'dots' | 'segments' } = $props();

	const SHAPES: Record<string, string> = {
		a: 'M2 0H18L14 4H6Z',
		b: 'M20 2V17L18 19L16 17V6Z',
		c: 'M20 21V36L16 32V21L18 19Z',
		d: 'M6 34H14L18 38H2Z',
		e: 'M0 21L2 19L4 21V32L0 36Z',
		f: 'M0 2L4 6V17L2 19L0 17Z',
		g: 'M3 19L5 17H15L17 19L15 21H5Z'
	};
	const cells = $derived.by(() => {
		let x = 0;
		return [...label].map((c) => {
			const cell = { c, x };
			x += c === ':' ? 10 : 26;
			return cell;
		});
	});
	const width = $derived(cells.reduce((sum, c) => sum + (c.c === ':' ? 10 : 26), -6));
</script>

<svg viewBox="0 0 {width} 38" class="block max-h-24 w-full" aria-hidden="true">
	{#each cells as cell, i (i)}
		<g transform="translate({cell.x} 0)">
			{#if cell.c === ':'}
				<circle cx="2" cy="12" r="2.2" fill="currentColor" />
				<circle cx="2" cy="27" r="2.2" fill="currentColor" />
			{:else if style === 'segments'}
				{#each Object.entries(SHAPES) as [name, d] (name)}
					<path {d} fill="currentColor" opacity={SEGMENTS[cell.c]?.includes(name) ? 1 : 0.1} />
				{/each}
			{:else}
				{#each DOTS[cell.c] ?? [] as line, y (y)}
					{#each line as dot, dx (dx)}
						<circle cx={dx * 4.4 + 1.8} cy={y * 5.6 + 2.2} r="1.9" fill="currentColor" opacity={dot === '1' ? 1 : 0.1} />
					{/each}
				{/each}
			{/if}
		</g>
	{/each}
</svg>
