<script lang="ts">
	import { APP_NAME, REPO_URL } from '#lib/nav.js';
	import { locale } from '#lib/locale.svelte.js';
	import { Button } from '#lib/components/ui/button/index.js';
	import { Badge } from '#lib/components/ui/badge/index.js';
	import LinkCard from '#lib/components/site/LinkCard.svelte';
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();
</script>

<svelte:head>
	<title>{locale.t.changelog} | {APP_NAME}</title>
</svelte:head>
<LinkCard title={locale.t.changelog} />

<div class="mx-auto max-w-3xl px-4 py-10 sm:px-6">
	<div class="flex flex-wrap items-center justify-between gap-x-4 gap-y-2">
		<h1 class="text-3xl font-bold sm:text-4xl">{locale.t.changelog}</h1>
		<Button href={`${REPO_URL}/releases`} variant="outline" size="sm" target="_blank" rel="noopener">GitHub Releases</Button>
	</div>

	{#if data.releases.length === 0}
		<p class="mt-10 text-muted-foreground">{locale.t.noReleases}</p>
	{:else}
		<div class="mt-10 flex flex-col gap-12">
			{#each data.releases as r (r.tag)}
				<section class="flex flex-col gap-3">
					<div class="flex flex-wrap items-baseline gap-3">
						<h2 id={r.tag} class="text-2xl font-bold"><a class="underline-offset-4 hover:underline" href={r.url} target="_blank" rel="noopener">{r.name}</a></h2>
						<span class="text-sm text-muted-foreground tabular-nums">{r.date}</span>
						{#if r.prerelease}<Badge variant="secondary">{locale.t.prerelease}</Badge>{/if}
					</div>
					<div class="doc">{@html r.html}</div>
				</section>
			{/each}
		</div>
	{/if}
</div>
