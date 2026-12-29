<script lang="ts">
	import { setMode, setTheme, theme, userPrefersMode } from 'mode-watcher';
	import { THEMES, choose } from '#lib/themes.js';
	import { locale } from '#lib/locale.svelte.js';
	import * as DropdownMenu from '#lib/components/ui/dropdown-menu/index.js';
	import { Button } from '#lib/components/ui/button/index.js';
	import SunIcon from '@lucide/svelte/icons/sun';
	import MoonIcon from '@lucide/svelte/icons/moon';

	const choices = $derived([
		{ value: 'light', label: locale.t.light },
		{ value: 'dark', label: locale.t.dark },
		{ value: 'system', label: 'OS' }
	] as const);
</script>

<DropdownMenu.Root>
	<DropdownMenu.Trigger>
		{#snippet child({ props })}
			<Button {...props} variant="ghost" size="icon" aria-label={locale.t.theme}>
				<SunIcon class="dark:hidden" />
				<MoonIcon class="hidden dark:block" />
			</Button>
		{/snippet}
	</DropdownMenu.Trigger>
	<DropdownMenu.Content align="end" class="w-48">
		<DropdownMenu.RadioGroup value={userPrefersMode.current} onValueChange={(v) => setMode(v as 'light' | 'dark' | 'system')}>
			{#each choices as c (c.value)}
				<DropdownMenu.RadioItem value={c.value} closeOnSelect>{c.label}</DropdownMenu.RadioItem>
			{/each}
		</DropdownMenu.RadioGroup>
		<DropdownMenu.Separator />
		<DropdownMenu.RadioGroup value={theme.current || 'standard'} onValueChange={(v) => choose(v, { setTheme, setMode })}>
			{#each THEMES as t (t.id)}
				<DropdownMenu.RadioItem value={t.id} closeOnSelect>
					<span
						class="size-4 shrink-0 rounded-full border"
						style:background="linear-gradient(90deg, {t.accent} 50%, {t.page} 50%)"
						aria-hidden="true"
					></span>
					{locale.t.themes[t.id]}
				</DropdownMenu.RadioItem>
			{/each}
		</DropdownMenu.RadioGroup>
	</DropdownMenu.Content>
</DropdownMenu.Root>
