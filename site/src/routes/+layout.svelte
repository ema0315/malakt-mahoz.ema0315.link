<script lang="ts">
	import './layout.css';
	import { onNavigate } from '$app/navigation';
	import { ModeWatcher } from 'mode-watcher';
	import { crossfade } from '#lib/transition.js';
	import Header from '#lib/components/site/Header.svelte';
	import Search from '#lib/components/site/Search.svelte';
	import CodeCopy from '#lib/components/site/CodeCopy.svelte';
	import Zoom from '#lib/components/site/Zoom.svelte';
	import type { LayoutProps } from './$types';

	let { data, children }: LayoutProps = $props();

	onNavigate((navigation) => crossfade(navigation, document));
</script>

<svelte:head>
	<link rel="icon" href="/favicon.svg" type="image/svg+xml" />
	<link rel="alternate" type="text/plain" href="/llms.txt" title="llms.txt" />
</svelte:head>

<ModeWatcher />
<a
	href="#main"
	class="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 focus:rounded-md focus:bg-background focus:px-3 focus:py-2 focus:shadow"
	>Skip to content</a
>
<Header tabs={data.tabs} />
<main id="main">
	{@render children()}
</main>
<Search />
<Zoom />
<CodeCopy />
