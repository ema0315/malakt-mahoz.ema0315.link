<script lang="ts">
	import { locale } from '#lib/locale.svelte.js';
	import { Button } from '#lib/components/ui/button/index.js';
	import CopyIcon from '@lucide/svelte/icons/copy';
	import CheckIcon from '@lucide/svelte/icons/check';

	let { url }: { url: string } = $props();
	let status = $state<'idle' | 'done' | 'failed'>('idle');
	let reason = $state('');
	let timer: ReturnType<typeof setTimeout> | undefined;

	async function copy() {
		clearTimeout(timer);
		try {
			const res = await fetch(`${url}.md`);
			if (!res.ok) throw new Error(`HTTP ${res.status}`);
			await navigator.clipboard.writeText(await res.text());
			status = 'done';
			timer = setTimeout(() => (status = 'idle'), 1600);
		} catch (e) {
			status = 'failed';
			reason = (e as Error).message;
		}
	}
</script>

<div class="flex flex-wrap items-center gap-2">
	<Button variant="ghost" size="sm" class="-ml-2.5 text-muted-foreground sm:ml-0" onclick={copy}>
		{#if status === 'done'}<CheckIcon />{locale.t.copied}{:else}<CopyIcon />{locale.t.copyMarkdown}{/if}
	</Button>
	{#if status === 'failed'}
		<span class="text-xs text-destructive" role="alert">{locale.t.copyFailed}: {reason}</span>
	{/if}
</div>
