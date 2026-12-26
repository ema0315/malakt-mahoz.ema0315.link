type Found = { querySelector(selector: string): { textContent: string | null } | null };
type Target = { closest?(selector: string): (Found & { closest(selector: string): Found | null }) | null };

export function copyText(target: unknown): string | null {
	const button = (target as Target | null)?.closest?.('button.copy');
	const text = button?.closest('.code')?.querySelector('code')?.textContent;
	return text ? text.replace(/\n+$/, '') : null;
}
