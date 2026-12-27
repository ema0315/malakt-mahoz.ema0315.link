<script lang="ts">
	import { APP_NAME, type NavPage } from '#lib/nav.js';
	import LinkColumns from './LinkColumns.svelte';

	let { data }: { data: any } = $props();
	const groups = $derived(
		data.groups.map((g: { title: string; pages: NavPage[] }) => ({
			title: g.title,
			items: g.pages.map((p) => ({ label: p.label, url: p.url }))
		}))
	);
	import LinkCard from '#lib/components/site/LinkCard.svelte';
</script>

<svelte:head>
	<title>{data.tab.title} | {APP_NAME}</title>
</svelte:head>
<LinkCard title={data.tab.title} />

<h1 class="text-3xl font-bold sm:text-4xl">{data.tab.title}</h1>
<div class="mt-8">
	<LinkColumns {groups} />
</div>
