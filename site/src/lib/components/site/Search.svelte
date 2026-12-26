<script lang="ts">
	import { untrack } from 'svelte';
	import { goto } from '$app/navigation';
	import { Command, Dialog } from 'bits-ui';
	import FileTextIcon from '@lucide/svelte/icons/file-text';
	import HashIcon from '@lucide/svelte/icons/hash';
	import SearchIcon from '@lucide/svelte/icons/search';
	import CornerDownLeftIcon from '@lucide/svelte/icons/corner-down-left';
	import { locale } from '#lib/locale.svelte.js';
	import { search } from '#lib/search.svelte.js';
	import { clip, find, group, marks, terms, type Entry, type Mark } from '#lib/search.js';

	let query = $state('');
	let selected = $state('');
	let index = $state<Entry[] | null>(null);
	let loaded = '';
	let failed = $state<string | null>(null);

	async function load(url: string) {
		if (loaded === url && (index || failed)) return;
		loaded = url;
		index = null;
		failed = null;
		try {
			const res = await fetch(url);
			if (!res.ok) throw new Error(`HTTP ${res.status}`);
			const entries: Entry[] = await res.json();
			if (loaded === url) index = entries;
		} catch (e) {
			if (loaded === url) failed = `${locale.t.searchFailed}: ${(e as Error).message}`;
		}
	}

	$effect(() => {
		const url = locale.href('/search.json');
		if (search.open) untrack(() => load(url));
	});

	const words = $derived(terms(query));
	const hits = $derived(index ? find(index, query) : []);
	const groups = $derived(group(hits));

	$effect(() => {
		selected = hits[0]?.entry.url ?? '';
	});

	function onkeydown(e: KeyboardEvent) {
		if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
			e.preventDefault();
			search.open = !search.open;
		}
	}

	function open(url: string) {
		search.open = false;
		query = '';
		goto(url);
	}
</script>

<svelte:window {onkeydown} />

{#snippet lit(parts: Mark[])}
	{#each parts as p, i (i)}{#if p.hit}<mark class="rounded-[3px] bg-accent text-accent-foreground">{p.text}</mark>{:else}{p.text}{/if}{/each}
{/snippet}

<Dialog.Root bind:open={search.open}>
	<Dialog.Portal>
		<Dialog.Overlay
			class="fixed inset-0 z-50 bg-overlay duration-150 data-[state=open]:animate-in data-[state=open]:fade-in-0 data-[state=closed]:animate-out data-[state=closed]:fade-out-0"
		/>
		<Dialog.Content
			class="fixed top-[12vh] left-1/2 z-50 w-[calc(100%-2rem)] max-w-[640px] -translate-x-1/2 overflow-hidden rounded-xl border bg-popover text-popover-foreground shadow-high outline-none duration-150 data-[state=open]:animate-in data-[state=open]:fade-in-0 data-[state=open]:zoom-in-[0.97] data-[state=open]:slide-in-from-top-2 data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=closed]:zoom-out-[0.97]"
		>
			<Dialog.Title class="sr-only">{locale.t.search}</Dialog.Title>
			<Dialog.Description class="sr-only">{locale.t.searchHint}</Dialog.Description>
			<Command.Root shouldFilter={false} loop bind:value={selected} class="flex flex-col">
				<div class="flex h-12 items-center gap-3 border-b px-4">
					<SearchIcon class="size-4 shrink-0 text-muted-foreground" />
					<Command.Input
						bind:value={query}
						placeholder={locale.t.searchHint}
						class="h-full min-w-0 flex-1 bg-transparent text-[15px] outline-none placeholder:text-muted-foreground"
					/>
					<kbd class="hidden h-5 items-center rounded border bg-muted px-1.5 font-sans text-[11px] text-muted-foreground sm:inline-flex">Esc</kbd>
				</div>
				<Command.List class="max-h-[min(60vh,440px)] scroll-py-8 overflow-y-auto overscroll-contain">
					<Command.Viewport class="px-2 pb-2">
						{#if failed}
							<div class="px-3 py-10 text-center text-sm text-destructive">{failed}</div>
						{:else if !index}
							<Command.Loading class="px-3 py-10 text-center text-sm text-muted-foreground">{locale.t.loading}</Command.Loading>
						{:else if hits.length === 0}
							<div class="px-3 py-10 text-center text-sm text-muted-foreground">{locale.t.noHits(query.trim())}</div>
						{:else}
							{#each groups as g (g.title)}
								<Command.Group value={g.title}>
									<Command.GroupHeading class="sticky top-0 z-10 bg-popover px-2 pt-3 pb-1 text-[11px] text-muted-foreground">
										{g.title}
									</Command.GroupHeading>
									<Command.GroupItems>
										{#each g.hits as h (h.entry.url)}
											<Command.Item
												value={h.entry.url}
												onSelect={() => open(h.entry.url)}
												class="group/item relative flex min-h-9 cursor-pointer items-center gap-2.5 rounded-md px-2 py-1.5 text-sm transition-colors duration-75 select-none data-selected:bg-accent"
											>
												<span class="shrink-0 text-muted-foreground">
													{#if h.entry.heading}<HashIcon class="size-4" />{:else}<FileTextIcon class="size-4" />{/if}
												</span>
												<span class="flex min-w-0 flex-1 flex-col">
													<span class="flex min-w-0 items-baseline gap-2">
														<span class="truncate">
															{@render lit(marks(h.entry.heading || h.entry.page, words))}
														</span>
														{#if h.entry.heading}
															<span class="shrink-0 truncate text-xs text-muted-foreground">{h.entry.page}</span>
														{/if}
													</span>
													{#if h.snippet}
														<span class="truncate text-xs leading-5 text-muted-foreground">{@render lit(marks(clip(h.snippet, 120), words))}</span>
													{/if}
												</span>
												<CornerDownLeftIcon class="size-3.5 shrink-0 text-muted-foreground opacity-0 transition-opacity group-data-selected/item:opacity-100" />
											</Command.Item>
										{/each}
									</Command.GroupItems>
								</Command.Group>
							{/each}
						{/if}
					</Command.Viewport>
				</Command.List>
			</Command.Root>
		</Dialog.Content>
	</Dialog.Portal>
</Dialog.Root>
