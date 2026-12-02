export const TRANSLATE_COOKIE = 'googtrans';
export const TRANSLATE_SCRIPT = 'https://translate.google.com/translate_a/element.js?cb=siteTranslateInit';
export const TRANSLATE_ELEMENT = 'site-translate';

export function targetLanguage(language: string): string {
	const base = language.split('-')[0].toLowerCase();
	return !base || base === 'en' ? 'ja' : base;
}

export function translatedTo(cookie: string): string | null {
	for (const part of cookie.split(';')) {
		const [name, value = ''] = part.trim().split('=');
		if (name !== TRANSLATE_COOKIE) continue;
		const to = decodeURIComponent(value).split('/')[2];
		return to && to !== 'en' ? to : null;
	}
	return null;
}

export function translateCookies(target: string | null, host: string): string[] {
	const value = target ? `/en/${target}` : '';
	const expires = target ? '' : '; expires=Thu, 01 Jan 1970 00:00:00 GMT';
	return [`${TRANSLATE_COOKIE}=${value}; path=/${expires}`, `${TRANSLATE_COOKIE}=${value}; path=/; domain=.${host}${expires}`];
}

type Translator = { translate: { TranslateElement: new (options: object, id: string) => unknown } };
type TranslateWindow = Window & { siteTranslateInit?: () => void; google?: Translator };

export function startTranslator(win: TranslateWindow) {
	const doc = win.document;
	if (doc.getElementById('site-translate-script')) return;
	win.siteTranslateInit = () => {
		new win.google!.translate.TranslateElement({ pageLanguage: 'en', autoDisplay: false }, TRANSLATE_ELEMENT);
	};
	const script = doc.createElement('script');
	script.id = 'site-translate-script';
	script.src = TRANSLATE_SCRIPT;
	doc.head.append(script);
}
