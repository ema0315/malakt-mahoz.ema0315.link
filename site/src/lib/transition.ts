import type { OnNavigate } from '$app/navigation';

type Starter = { startViewTransition?: (update: () => Promise<void>) => unknown };

export function crossfade(navigation: OnNavigate, doc: Starter): Promise<void> | undefined {
	if (!doc.startViewTransition) return;
	if (navigation.from?.url.pathname === navigation.to?.url.pathname) return;
	return new Promise((resolve) => {
		doc.startViewTransition!(async () => {
			resolve();
			await navigation.complete;
		});
	});
}
