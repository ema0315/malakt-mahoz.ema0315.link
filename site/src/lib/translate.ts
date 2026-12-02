export function translateUrl(href: string, language: string): string {
	const base = language.split('-')[0].toLowerCase();
	const target = !base || base === 'en' ? 'ja' : base;
	return `https://translate.google.com/translate?sl=en&tl=${target}&u=${encodeURIComponent(href)}`;
}
