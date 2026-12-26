<script lang="ts">
	import { page } from '$app/state';
	import { locale } from '#lib/locale.svelte.js';
	import { Button } from '#lib/components/ui/button/index.js';
</script>

<svelte:head>
	<title>{page.status} | Malakt Mahoz</title>
</svelte:head>

<div class="mx-auto flex max-w-xl flex-col items-start gap-4 px-4 py-24">
	<h1 class="text-3xl font-bold">{page.status === 404 ? locale.t.notFound : locale.t.pageFailed}</h1>
	<p class="text-muted-foreground">{page.url.pathname}: {page.error?.message}</p>
	<div class="flex gap-2">
		<Button href={locale.href('/docs')}>{locale.t.docs}</Button>
		<Button href={locale.href('/')} variant="outline">{locale.t.home}</Button>
	</div>
</div>
