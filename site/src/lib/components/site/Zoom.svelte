<script lang="ts">
	import { Dialog } from 'bits-ui';
	import XIcon from '@lucide/svelte/icons/x';
	import { locale } from '#lib/locale.svelte.js';
	import { fitScale, zoomTarget, type Zoomed } from '#lib/zoom.js';

	let open = $state(false);
	let image = $state<Zoomed | null>(null);
	let actual = $state(false);
	let room = $state({ width: 0, height: 0 });

	const scale = $derived(image ? fitScale(image, room) : 1);
	const fits = $derived(scale >= 1);
	const shown = $derived(
		image ? (actual || fits ? { width: image.width, height: image.height } : { width: image.width * scale, height: image.height * scale }) : null
	);

	function measure() {
		room = { width: window.innerWidth - 64, height: window.innerHeight - 64 };
	}

	function onclick(e: MouseEvent) {
		if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
		const hit = zoomTarget(e.target);
		if (!hit) return;
		e.preventDefault();
		measure();
		image = hit;
		actual = false;
		open = true;
	}

	function onbackdrop(e: MouseEvent) {
		if (e.target === e.currentTarget) open = false;
	}

	function ontoggle(e: MouseEvent) {
		e.stopPropagation();
		if (fits) {
			open = false;
			return;
		}
		actual = !actual;
	}
</script>

<svelte:document {onclick} />
<svelte:window onresize={measure} />

<Dialog.Root bind:open>
	<Dialog.Portal>
		<Dialog.Overlay
			class="fixed inset-0 z-50 bg-black/80 duration-150 data-[state=open]:animate-in data-[state=open]:fade-in-0 data-[state=closed]:animate-out data-[state=closed]:fade-out-0"
		/>
		<Dialog.Content
			class="fixed inset-0 z-50 overflow-auto overscroll-contain outline-none duration-150 data-[state=open]:animate-in data-[state=open]:fade-in-0 data-[state=open]:zoom-in-[0.97] data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=closed]:zoom-out-[0.97]"
			onclick={onbackdrop}
		>
			<Dialog.Title class="sr-only">{image?.alt || locale.t.image}</Dialog.Title>
			{#if image && shown}
				<div class="flex min-h-full min-w-full w-max items-center justify-center p-8" role="presentation" onclick={onbackdrop}>
					<button
						type="button"
						class="block shrink-0 rounded-[var(--radius)] bg-background shadow-2xl outline-none {fits
							? 'cursor-zoom-out'
							: actual
								? 'cursor-zoom-out'
								: 'cursor-zoom-in'}"
						aria-label={fits ? locale.t.close : actual ? locale.t.fit : locale.t.actualSize}
						onclick={ontoggle}
					>
						<img
							src={image.src}
							alt={image.alt}
							width={shown.width}
							height={shown.height}
							class="block rounded-[var(--radius)]"
							style="width: {shown.width}px; height: {shown.height}px"
							draggable="false"
						/>
					</button>
				</div>
			{/if}
			<Dialog.Close
				class="fixed top-3 right-3 z-10 inline-flex size-9 items-center justify-center rounded-full bg-black/60 text-white transition-colors hover:bg-black/80 focus-visible:ring-2 focus-visible:ring-white focus-visible:outline-none"
				aria-label={locale.t.close}
			>
				<XIcon class="size-5" />
			</Dialog.Close>
		</Dialog.Content>
	</Dialog.Portal>
</Dialog.Root>
