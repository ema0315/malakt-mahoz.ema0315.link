<script lang="ts">
	import { APP_NAME, SITE_REPO_URL } from '#lib/nav.js';
	import { locale } from '#lib/locale.svelte.js';
	import ChevronLeftIcon from '@lucide/svelte/icons/chevron-left';
	import ChevronRightIcon from '@lucide/svelte/icons/chevron-right';
	import CopyMarkdown from './CopyMarkdown.svelte';
	import Toc from './Toc.svelte';
	import Downloads from './Downloads.svelte';

	let { data }: { data: any } = $props();
	const page = $derived(data.page);
	const sourceUrl = $derived(`${SITE_REPO_URL}/edit/main/content/${page.source}`);
</script>

<svelte:head>
	<title>{page.title} | {APP_NAME}</title>
	{#if page.description}<meta name="description" content={page.description} />{/if}
	<link rel="alternate" type="text/markdown" href={`${page.url}.md`} />
</svelte:head>

<div class="grid gap-10 xl:grid-cols-[minmax(0,1fr)_14rem]">
	<article class="min-w-0 max-w-3xl">
		<div class="flex flex-wrap items-center justify-between gap-x-4 gap-y-2">
			<h1 class="text-3xl leading-tight font-bold text-balance sm:text-4xl">{page.title}</h1>
			<CopyMarkdown url={page.url} />
		</div>

		<div class="doc mt-8">
			{#if page.kind === 'install'}
				{@html page.intro}
				<Downloads latest={data.latest} />
			{/if}
			{@html page.html}
		</div>

		<footer class="mt-16 flex flex-col gap-8">
			<div class="flex justify-between gap-6">
				{#if data.prev}
					<a href={data.prev.url} class="group flex flex-col gap-0.5">
						<span class="flex items-center gap-1 text-xs text-muted-foreground"><ChevronLeftIcon class="size-3.5" />{locale.t.previous}</span>
						<span class="underline-offset-4 group-hover:underline">{data.prev.label}</span>
					</a>
				{:else}<span></span>{/if}
				{#if data.next}
					<a href={data.next.url} class="group flex flex-col items-end gap-0.5 text-right">
						<span class="flex items-center gap-1 text-xs text-muted-foreground">{locale.t.next}<ChevronRightIcon class="size-3.5" /></span>
						<span class="underline-offset-4 group-hover:underline">{data.next.label}</span>
					</a>
				{/if}
			</div>
			<div class="flex flex-wrap gap-x-4 gap-y-1 text-xs text-muted-foreground">
				<span>{locale.t.updated} {page.updated ?? locale.t.uncommitted}</span>
				{#if page.version}<span>{locale.t.asOf(page.version)}</span>{/if}
				<a class="underline underline-offset-2 hover:text-foreground" href={sourceUrl} target="_blank" rel="noopener">
					{locale.t.edit}
				</a>
				<a class="underline underline-offset-2 hover:text-foreground" href={`${page.url}.md`} target="_blank" rel="noopener">
					{locale.t.viewMarkdown}
				</a>
			</div>
		</footer>
	</article>

	<aside class="hidden xl:block">
		<div class="sticky top-24 max-h-[calc(100dvh-7rem)] overflow-y-auto">
			<Toc headings={page.headings} />
		</div>
	</aside>
</div>
