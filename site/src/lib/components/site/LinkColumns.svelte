<script lang="ts">
	import ChevronRightIcon from '@lucide/svelte/icons/chevron-right';

	interface Item {
		label: string;
		url: string | null;
	}
	let { groups, level = 2 }: { groups: { title: string; items: Item[] }[]; level?: 2 | 3 } = $props();
</script>

<div class="grid items-start gap-4 sm:grid-cols-2 lg:grid-cols-[repeat(auto-fit,minmax(12rem,1fr))]">
	{#each groups as g (g.title)}
		<section class="overflow-hidden rounded-lg border bg-card shadow-low">
			<svelte:element this={`h${level}`} class="border-b bg-background px-3 py-2 text-xs font-bold text-muted-foreground">{g.title}</svelte:element>
			<ul class="divide-y divide-row-border text-sm">
				{#each g.items as item (item.label)}
					<li>
						{#if item.url}
							<a href={item.url} class="flex items-center justify-between gap-2 px-3 py-2 text-link transition-colors hover:bg-accent active:bg-press"
								>{item.label}<ChevronRightIcon class="size-4 shrink-0 text-muted-foreground" /></a
							>
						{:else}
							<span class="block px-3 py-2">{item.label}</span>
						{/if}
					</li>
				{/each}
			</ul>
		</section>
	{/each}
</div>
