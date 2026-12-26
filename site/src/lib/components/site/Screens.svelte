<script lang="ts">
	import { cn } from '#lib/utils.js';
	import type { Readme } from '#lib/server/site.js';

	let { shots }: { shots: Readme['shots'] } = $props();
	let index = $state(0);
	const shot = $derived(shots[index]);
	const image = 'absolute inset-0 m-auto max-h-full max-w-full cursor-zoom-in rounded-lg';
</script>

<div class="flex flex-wrap gap-x-5 gap-y-1 text-sm" role="group" aria-label="Screens">
	{#each shots as s, i (s.light)}
		<button
			type="button"
			aria-pressed={i === index}
			onclick={() => (index = i)}
			class={cn(
				'cursor-pointer border-b-2 border-transparent py-1.5 text-muted-foreground transition-colors hover:text-foreground',
				i === index && 'border-foreground text-foreground'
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
