import { defineParams } from '@sveltejs/kit/params';

export const params = defineParams({
	lang: (param) => (param === 'ja' ? ('ja' as const) : undefined)
});
