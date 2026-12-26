import { page } from '$app/state';
import { MESSAGES, langOf, localize, type Lang, type Messages } from './i18n.js';

export const locale = {
	get lang(): Lang {
		return langOf(page.url.pathname);
	},
	get t(): Messages {
		return MESSAGES[this.lang];
	},
	href(path: string): string {
		return localize(path, this.lang);
	}
};
