<script lang="ts">
	import { goto } from '$app/navigation';
	import { page } from '$app/state';
	import { locale } from '#lib/locale.svelte.js';
	import { HTML_LANG, LANG_COOKIE, MESSAGES, REQUIRED_LANGS, isLang, localize, type Lang } from '#lib/i18n.js';
	import * as DropdownMenu from '#lib/components/ui/dropdown-menu/index.js';
	import { Button } from '#lib/components/ui/button/index.js';
	import LanguagesIcon from '@lucide/svelte/icons/languages';

	const langs = $derived((page.data.langs ?? REQUIRED_LANGS) as Lang[]);

	function choose(lang: string) {
		if (!isLang(lang)) return;
		document.cookie = `${LANG_COOKIE}=${lang}; path=/; max-age=31536000; samesite=lax`;
		goto(localize(page.url.pathname, lang));
	}
</script>

<DropdownMenu.Root>
	<DropdownMenu.Trigger>
		{#snippet child({ props })}
			<Button {...props} variant="ghost" size="icon" aria-label={locale.t.language} title={locale.t.language}>
				<LanguagesIcon />
			</Button>
		{/snippet}
	</DropdownMenu.Trigger>
	<DropdownMenu.Content align="end">
		<DropdownMenu.RadioGroup value={locale.lang} onValueChange={choose}>
			{#each langs as lang (lang)}
				<DropdownMenu.RadioItem value={lang} lang={HTML_LANG[lang]} translate="no" closeOnSelect>{MESSAGES[lang].languageName}</DropdownMenu.RadioItem>
			{/each}
		</DropdownMenu.RadioGroup>
	</DropdownMenu.Content>
</DropdownMenu.Root>
