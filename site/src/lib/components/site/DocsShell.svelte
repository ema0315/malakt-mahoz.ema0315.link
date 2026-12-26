<script lang="ts">
	import type { Snippet } from 'svelte';
	import type { NavTab } from '#lib/nav.js';
	import Sidebar from './Sidebar.svelte';

	let { tab, children }: { tab: NavTab; children: Snippet } = $props();
</script>

<div class="flex w-full">
	<aside class="sticky top-14 hidden h-[calc(100dvh-3.5rem)] w-64 shrink-0 overflow-y-auto border-r bg-sidebar px-3 py-4 lg:block">
		<Sidebar {tab} />
	</aside>
	<div class="min-w-0 flex-1 px-4 py-8 sm:px-6 lg:px-10">
		<div class="mx-auto max-w-[68rem]">
			{@render children()}
		</div>
	</div>
</div>
