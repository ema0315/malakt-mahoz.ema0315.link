<script lang="ts">
	import { page } from '$app/state';
	import { APP_NAME } from '#lib/nav.js';
	import { OG_LOCALE } from '#lib/i18n.js';
	import { locale } from '#lib/locale.svelte.js';

	let { title, description, type = 'website' }: { title: string; description?: string; type?: 'website' | 'article' } = $props();
	const origin = $derived<string>(page.data.origin ?? '');
	const url = $derived(origin + page.url.pathname);
	const text = $derived<string>(description || page.data.tagline);
	const image = $derived(`${origin}/og/${locale.lang}.png`);
</script>

<svelte:head>
	<link rel="canonical" href={url} />
	<meta property="og:title" content={title} />
	<meta property="og:description" content={text} />
	<meta property="og:url" content={url} />
	<meta property="og:type" content={type} />
	<meta property="og:site_name" content={APP_NAME} />
	<meta property="og:locale" content={OG_LOCALE[locale.lang]} />
	<meta property="og:image" content={image} />
	<meta property="og:image:width" content="1200" />
	<meta property="og:image:height" content="630" />
	<meta name="twitter:card" content="summary_large_image" />
</svelte:head>
