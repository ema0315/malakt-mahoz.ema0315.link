<script lang="ts">
	import { locale } from '#lib/locale.svelte.js';
	import { Button } from '#lib/components/ui/button/index.js';
	import CopyIcon from '@lucide/svelte/icons/copy';
	import CheckIcon from '@lucide/svelte/icons/check';
	import BotIcon from '@lucide/svelte/icons/bot';

	let { url }: { url: string } = $props();
	let done = $state<'markdown' | 'teach' | null>(null);
	let failed = $state<'markdown' | 'teach' | null>(null);
	let reason = $state('');
	let timer: ReturnType<typeof setTimeout> | undefined;

	async function copy(kind: 'markdown' | 'teach', text: () => Promise<string>) {
		clearTimeout(timer);
		done = failed = null;
		try {
			await navigator.clipboard.writeText(await text());
			done = kind;
			timer = setTimeout(() => (done = null), 1600);
		} catch (e) {
			failed = kind;
			reason = (e as Error).message;
		}
	}

	async function markdown() {
		const res = await fetch(`${url}.md`);
		if (!res.ok) throw new Error(`HTTP ${res.status}`);
		return res.text();
	}

	const prompt = async () => locale.t.teachPrompt(new URL(`${url}.md`, location.href).href);
</script>

<div class="flex flex-wrap items-center gap-2">
	<Button variant="ghost" size="sm" class="-ml-2.5 text-muted-foreground sm:ml-0" onclick={() => copy('markdown', markdown)}>
		{#if done === 'markdown'}<CheckIcon />{locale.t.copied}{:else}<CopyIcon />{locale.t.copyMarkdown}{/if}
	</Button>
	<Button variant="ghost" size="sm" class="text-muted-foreground" onclick={() => copy('teach', prompt)}>
		{#if done === 'teach'}<CheckIcon />{locale.t.copied}{:else}<BotIcon />{locale.t.teachAI}{/if}
	</Button>
	{#if failed}
		<span class="text-xs text-destructive" role="alert">{failed === 'teach' ? locale.t.teachFailed : locale.t.copyFailed}: {reason}</span>
	{/if}
</div>
