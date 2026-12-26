<script lang="ts">
	import { onMount } from 'svelte';
	import { locale } from '#lib/locale.svelte.js';
	import { cn } from '#lib/utils.js';

	let { headings }: { headings: { depth: number; id: string; text: string }[] } = $props();
	let active = $state('');

	onMount(() => {
		const els = headings.map((h) => document.getElementById(h.id)).filter((e): e is HTMLElement => !!e);
		if (els.length === 0) return;
		const visible = new Set<string>();
		const io = new IntersectionObserver(
			(list) => {
				for (const e of list) {
					if (e.isIntersecting) visible.add(e.target.id);
					else visible.delete(e.target.id);
				}
				const first = els.find((el) => visible.has(el.id));
				if (first) active = first.id;
			},
			{ rootMargin: '-64px 0px -65% 0px' }
		);
		els.forEach((el) => io.observe(el));
		return () => io.disconnect();
	});
</script>

{#if headings.length}
	<nav aria-label={locale.t.onThisPage} class="text-sm">
		<div class="mb-3 text-xs text-muted-foreground">{locale.t.onThisPage}</div>
		<ul class="flex flex-col gap-1.5">
			{#each headings as h (h.id)}
				<li>
					<a
						href={`#${h.id}`}
						class={cn(
							'block py-0.5 leading-snug text-muted-foreground transition-colors hover:text-foreground',
							h.depth === 3 && 'pl-3',
							active === h.id && 'text-foreground'
						)}>{h.text}</a
					>
				</li>
			{/each}
		</ul>
	</nav>
{/if}
