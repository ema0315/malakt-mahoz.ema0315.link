<script lang="ts">
	interface Item {
		label: string;
		url: string | null;
	}
	let { groups, level = 2 }: { groups: { title: string; items: Item[] }[]; level?: 2 | 3 } = $props();
</script>

<div class="grid grid-cols-2 gap-x-6 gap-y-10 sm:grid-cols-3 lg:grid-cols-[repeat(auto-fit,minmax(11rem,1fr))]">
	{#each groups as g (g.title)}
		<section>
			<svelte:element this={`h${level}`} class="font-bold">{g.title}</svelte:element>
			<ul class="mt-2">
				{#each g.items as item (item.label)}
					<li>
						{#if item.url}
							<a
								href={item.url}
								class="block py-1 underline decoration-brand decoration-1 underline-offset-4 hover:text-brand-ink">{item.label}</a
							>
						{:else}
							<span class="block py-1">{item.label}</span>
						{/if}
					</li>
				{/each}
			</ul>
		</section>
	{/each}
</div>
