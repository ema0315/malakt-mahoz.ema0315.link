<script lang="ts">
	import { locale } from '#lib/locale.svelte.js';
	import { cn } from '#lib/utils.js';
	import type { Readme } from '#lib/server/site.js';

	let { shots }: { shots: Readme['shots'] } = $props();
	let index = $state(0);
	const shot = $derived(shots[index]);
	const image = 'absolute inset-0 m-auto max-h-full max-w-full cursor-zoom-in rounded-lg border shadow-low';
</script>

<div class="flex flex-wrap gap-1 text-sm" role="group" aria-label={locale.t.screens}>
	{#each shots as s, i (s.light)}
		<button
			type="button"
			aria-pressed={i === index}
			onclick={() => (index = i)}
			class={cn(
				'relative cursor-pointer rounded-md px-3 py-2 transition-colors',
				i === index
					? 'bg-accent after:absolute after:inset-x-1.5 after:bottom-0 after:h-[2.5px] after:rounded-full after:bg-primary'
					: 'text-muted-foreground hover:bg-secondary'
			)}>{s.alt}</button
		>
	{/each}
</div>
<div class="relative mt-4 aspect-video">
	{#key shot.light}
		<img src={shot.light} alt="" data-zoom={shot.alt} width={shot.width} height={shot.height} class={cn(image, shot.dark && 'only-light')} />
		{#if shot.dark}
			<img src={shot.dark} alt="" data-zoom={shot.alt} width={shot.width} height={shot.height} loading="lazy" class={cn(image, 'only-dark')} />
		{/if}
	{/key}
</div>
