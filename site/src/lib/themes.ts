export const THEMES = [
	{ id: 'standard', mode: null, accent: '#86600f', page: '#f4f3f4' },
	{ id: 'sakura', mode: 'light', accent: '#c2477a', page: '#fdf1f5' },
	{ id: 'paper', mode: 'light', accent: '#7a4a1e', page: '#f6f0e2' },
	{ id: 'midnight', mode: 'dark', accent: '#6aa7ff', page: '#0d1424' },
	{ id: 'note', mode: 'dark', accent: '#8f7bf0', page: '#1e1e1e' },
	{ id: 'editor', mode: 'dark', accent: '#2f8fe0', page: '#1f1f1f' },
	{ id: 'editor-light', mode: 'light', accent: '#005fb8', page: '#f8f8f8' },
] as const;

export type Theme = (typeof THEMES)[number];

type Setters = { setTheme: (theme: string) => void; setMode: (mode: 'light' | 'dark') => void };

export function choose(id: string, { setTheme, setMode }: Setters) {
	const theme = THEMES.find((t) => t.id === id);
	if (!theme) return;
	setTheme(theme.id === 'standard' ? '' : theme.id);
	if (theme.mode) setMode(theme.mode);
}
