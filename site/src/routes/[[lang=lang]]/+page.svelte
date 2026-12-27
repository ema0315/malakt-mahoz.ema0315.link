<script lang="ts">
	import { APP_NAME, REPO_URL } from '#lib/nav.js';
	import { locale } from '#lib/locale.svelte.js';
	import LinkColumns from '#lib/components/site/LinkColumns.svelte';
	import LinkCard from '#lib/components/site/LinkCard.svelte';
	import Screens from '#lib/components/site/Screens.svelte';
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();
	const groups = $derived(
		[...new Set(data.readme.features.map((f) => f.group))].map((title) => ({
			title,
			items: data.readme.features.filter((f) => f.group === title).map((f) => ({ label: f.name, url: f.url }))
		}))
	);
</script>

<svelte:head>
	<title>{APP_NAME}</title>
	<meta name="description" content={data.readme.tagline} />
</svelte:head>
<LinkCard title={APP_NAME} description={data.readme.tagline} />

<div class="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
	<section class="grid gap-x-12 gap-y-8 pt-10 pb-10 xl:grid-cols-[1fr_auto] xl:items-end lg:pt-14">
		<div>
			<h1 class="text-[2.6rem] leading-none font-bold sm:text-6xl" translate="no">{APP_NAME}</h1>
			<p class="mt-4 text-lg text-muted-foreground">{data.readme.tagline}</p>
		</div>
		<div class="flex min-w-0 flex-col gap-3 text-sm">
			{#each data.readme.install as i (i.os)}
				<div>
					<div class="text-muted-foreground">{i.os}</div>
					<div class="code mt-1">
						<code class="block rounded-lg border bg-card shadow-low py-2.5 pr-12 pl-3 text-[13px] break-words" translate="no">{i.command}</code>
						<button type="button" class="copy" aria-label={locale.t.copy} title={locale.t.copy}></button>
					</div>
				</div>
			{/each}
			<a href={locale.href('/docs/install#download')} class="self-start text-link underline sm:hidden decoration-1 underline-offset-4 hover:text-primary-hover"
				>{locale.t.download}{#if data.latest}{' '}{data.latest.tag}{/if}</a
			>
		</div>
	</section>

	{#if data.readme.shots.length}
		<Screens shots={data.readme.shots} />
	{/if}

	<section class="pt-20 pb-16">
		<h2 class="text-2xl font-bold">{locale.t.features}</h2>
		<div class="mt-6">
			<LinkColumns {groups} level={3} />
		</div>
	</section>

	<footer class="flex flex-wrap gap-x-6 gap-y-2 pb-10 text-sm text-muted-foreground">
		<span>Apache-2.0</span>
		<a class="hover:text-foreground" href={REPO_URL} target="_blank" rel="noopener">GitHub</a>
		<a class="hover:text-foreground" href={locale.href('/llms.txt')}>llms.txt</a>
	</footer>
</div>
