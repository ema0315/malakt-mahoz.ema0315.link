<script lang="ts">
	import { page } from '$app/state';
	import type { NavTab } from '#lib/nav.js';
	import { locale } from '#lib/locale.svelte.js';
	import { cn } from '#lib/utils.js';

	let { tab, onnavigate }: { tab: NavTab; onnavigate?: () => void } = $props();
	const here = $derived(page.url.pathname);
</script>

<nav aria-label={tab.label} class="flex flex-col gap-5 text-sm">
	<div>
		<a
			href={tab.base}
			onclick={onnavigate}
			aria-current={here === tab.base ? 'page' : undefined}
			class={cn(
				'block rounded-md px-3 py-2 transition-colors',
				here === tab.base ? 'bg-accent text-accent-foreground' : 'hover:bg-accent/60'
			)}>{locale.t.overview}</a
		>
	</div>
	{#each tab.groups as g (g.title)}
		<div class="flex flex-col gap-1">
			<div class="px-3 pb-1 text-xs text-muted-foreground">{g.title}</div>
			<ul class="flex flex-col gap-px">
				{#each g.pages as p (p.url)}
					{@const active = here === p.url}
					<li>
						<a
							href={p.url}
							onclick={onnavigate}
							aria-current={active ? 'page' : undefined}
							class={cn(
								'block rounded-md px-3 py-2 leading-snug transition-colors',
								active ? 'bg-accent text-accent-foreground' : 'hover:bg-accent/60'
							)}>{p.label}</a
						>
					</li>
				{/each}
			</ul>
		</div>
	{/each}
</nav>
