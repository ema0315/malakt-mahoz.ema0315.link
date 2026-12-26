<script lang="ts">
	import { copyText } from '#lib/copy.js';

	const timers = new WeakMap<Element, ReturnType<typeof setTimeout>>();
	let message = $state('');

	async function onclick(e: MouseEvent) {
		const text = copyText(e.target);
		if (text === null) return;
		const button = (e.target as Element).closest<HTMLElement>('button.copy')!;
		clearTimeout(timers.get(button));
		try {
			await navigator.clipboard.writeText(text);
			button.dataset.state = 'done';
			message = 'Copied';
		} catch (error) {
			button.dataset.state = 'failed';
			message = `Could not copy: ${(error as Error).message}`;
		}
		timers.set(
			button,
			setTimeout(() => {
				delete button.dataset.state;
				message = '';
			}, 1600)
		);
	}
</script>

<svelte:document {onclick} />
<div class="sr-only" role="status">{message}</div>
