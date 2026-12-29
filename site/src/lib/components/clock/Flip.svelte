<script lang="ts">
	let { label }: { label: string } = $props();
</script>

<div class="flex items-center justify-center gap-1 font-mono text-5xl" translate="no">
	{#each [...label] as c, i (label.length - i)}
		{#if c === ':'}
			<span class="px-0.5">:</span>
		{:else}
			<span class="relative grid h-18 w-11 place-items-center overflow-hidden rounded-md bg-foreground text-background">
				{#key c}
					<span class="flip">{c}</span>
				{/key}
				<span class="absolute inset-x-0 top-1/2 h-px bg-background/60"></span>
			</span>
		{/if}
	{/each}
</div>

<style>
	.flip {
		transform-origin: center;
		animation: flip 0.42s ease-out;
	}
	@keyframes flip {
		from {
			transform: perspective(12rem) rotateX(90deg);
		}
	}
	@media (prefers-reduced-motion: reduce) {
		.flip {
			animation: none;
		}
	}
</style>
