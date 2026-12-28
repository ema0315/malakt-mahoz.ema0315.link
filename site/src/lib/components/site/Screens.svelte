<script lang="ts">
	import ChevronLeft from '@lucide/svelte/icons/chevron-left';
	import ChevronRight from '@lucide/svelte/icons/chevron-right';
	import { locale } from '#lib/locale.svelte.js';
	import { cn } from '#lib/utils.js';
	import type { Readme } from '#lib/server/site.js';

	let { shots }: { shots: Readme['shots'] } = $props();
	let index = $state(0);
	let track: HTMLDivElement;
	const frame = 'cursor-zoom-in rounded-lg border shadow-low';
	const phoneFrame = 'cursor-zoom-in rounded-[18px] border-[5px] border-[#222] shadow-low sm:rounded-[26px]';
	const arrow =
		'absolute top-[calc(50%-1.25rem)] z-10 grid size-10 -translate-y-1/2 cursor-pointer place-items-center rounded-full border bg-card shadow-low hover:bg-secondary';

	const go = (i: number) => track.scrollTo({ left: ((i + shots.length) % shots.length) * track.clientWidth });
	const follow = () => (index = Math.round(track.scrollLeft / track.clientWidth));
</script>

<div class="relative mx-auto max-w-[62.5rem]" role="group" aria-label={locale.t.screens}>
	<!-- svelte-ignore a11y_no_noninteractive_tabindex -->
	<div
		bind:this={track}
		onscroll={follow}
		tabindex="0"
		class="flex snap-x snap-mandatory overflow-x-auto scroll-smooth [scrollbar-width:none] motion-reduce:scroll-auto"
	>
		{#each shots as s, i (s.light)}
			<div class="relative w-full shrink-0 snap-center px-1 pt-1 pb-10 sm:pb-14" inert={i !== index}>
				<div class={cn('relative aspect-video', s.phone && 'w-[88%]')}>
					{#each [[s.light, s.dark && 'only-light'], [s.dark, 'only-dark']] as [src, theme] (theme)}
						{#if src}
							<img
								{src}
								alt=""
								data-zoom={s.alt}
								width={s.width}
								height={s.height}
								loading={i ? 'lazy' : 'eager'}
								class={cn('absolute inset-0 m-auto max-h-full max-w-full', frame, theme)}
							/>
						{/if}
					{/each}
				</div>
				{#if s.phone}
					<div class="absolute right-1 bottom-2 h-[72%] sm:h-[75%]">
						{#each [[s.phone.light, s.phone.dark && 'only-light'], [s.phone.dark, 'only-dark']] as [src, theme] (theme)}
							{#if src}
								<img {src} alt="" data-zoom={s.alt} width={s.phone.width} height={s.phone.height} loading={i ? 'lazy' : 'eager'} class={cn('h-full w-auto', phoneFrame, theme)} />
							{/if}
						{/each}
					</div>
				{/if}
			</div>
		{/each}
	</div>
	<button type="button" class={cn(arrow, '-left-2 xl:-left-14')} aria-label={locale.t.previous} title={locale.t.previous} onclick={() => go(index - 1)}>
		<ChevronLeft class="size-5" />
	</button>
	<button type="button" class={cn(arrow, '-right-2 xl:-right-14')} aria-label={locale.t.next} title={locale.t.next} onclick={() => go(index + 1)}>
		<ChevronRight class="size-5" />
	</button>
	<div class="flex flex-wrap justify-center">
		{#each shots as s, i (s.light)}
			<button type="button" class="group cursor-pointer p-1" aria-label={s.alt} title={s.alt} aria-current={i === index} onclick={() => go(i)}>
				<span class={cn('block h-2 rounded-full transition-all', i === index ? 'w-5 bg-primary' : 'w-2 bg-border group-hover:bg-muted-foreground')}></span>
			</button>
		{/each}
	</div>
</div>
