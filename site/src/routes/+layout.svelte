<script lang="ts">
	import './layout.css';
	import { onMount } from 'svelte';
	import { onNavigate } from '$app/navigation';
	import { page } from '$app/state';
	import { TABS } from '#lib/nav.js';
	import { HTML_LANG, REQUIRED_LANGS, localize } from '#lib/i18n.js';
	import { locale } from '#lib/locale.svelte.js';
	import { ModeWatcher } from 'mode-watcher';
	import { crossfade } from '#lib/transition.js';
	import { register, type Scope } from '#lib/webmcp.js';
	import Header from '#lib/components/site/Header.svelte';
	import Search from '#lib/components/site/Search.svelte';
	import CodeCopy from '#lib/components/site/CodeCopy.svelte';
	import Zoom from '#lib/components/site/Zoom.svelte';
	import ClockPanel from '#lib/components/clock/ClockPanel.svelte';
	import type { LayoutProps } from './$types';

	let { data, children }: LayoutProps = $props();
	const origin = $derived(data?.origin ?? '');
	const langs = $derived(data?.langs ?? REQUIRED_LANGS);
	const tabs = $derived(
		data?.tabs ?? TABS.map((t) => ({ id: t.id, label: t.label[locale.lang], base: locale.href(t.base), title: t.title[locale.lang], groups: [] }))
	);

	$effect(() => {
		document.documentElement.lang = HTML_LANG[locale.lang];
	});

	onMount(() => {
		register(window as unknown as Scope, { origin: location.origin, lang: () => locale.lang, fetch: (url) => fetch(url) }).catch(console.error);
	});

	onNavigate((navigation) => crossfade(navigation, document));
</script>

<svelte:head>
	<link rel="icon" href="/favicon.svg" type="image/svg+xml" />
	<link rel="alternate" type="text/plain" href={locale.href('/llms.txt')} title="llms.txt" />
	{#each langs as lang (lang)}
		<link rel="alternate" hreflang={HTML_LANG[lang]} href={origin + localize(page.url.pathname, lang)} />
	{/each}
	<link rel="alternate" hreflang="x-default" href={origin + localize(page.url.pathname, 'en')} />
</svelte:head>

<ModeWatcher />
<a
	href="#main"
	class="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 focus:rounded-md focus:bg-background focus:px-3 focus:py-2 focus:shadow"
	>{locale.t.skip}</a
>
<Header {tabs} />
<main id="main">
	{@render children()}
</main>
<Search />
<Zoom />
<CodeCopy />
<ClockPanel />
