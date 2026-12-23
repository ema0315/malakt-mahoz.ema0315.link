export const REPO = 'ema0315/malakt-mahoz';
export const REPO_URL = `https://github.com/${REPO}`;
export const SITE_REPO_URL = 'https://github.com/ema0315/malakt-mahoz.ema0315.link';
export const APP_NAME = 'Malakt Mahoz';

export type Kind = 'doc' | 'install';

export interface Entry {
	slug: string;
	label?: string;
	kind?: Kind;
}

export interface Group {
	title: string;
	pages: Entry[];
}

export type TabId = 'docs' | 'dev';

export interface Tab {
	id: TabId;
	label: string;
	base: string;
	title: string;
	groups: Group[];
}

export const TABS: Tab[] = [
	{
		id: 'docs',
		label: 'Docs',
		base: '/docs',
		title: 'Docs',
		groups: [
			{
				title: 'Getting Started',
				pages: [
					{ slug: 'install', label: 'Install', kind: 'install' },
					{ slug: 'update' },
					{ slug: 'startup' },
					{ slug: 'profiles' },
					{ slug: 'lock' }
				]
			},
			{
				title: 'Tasks',
				pages: [
					{ slug: 'timing' },
					{ slug: 'repeat' },
					{ slug: 'schedule' },
					{ slug: 'notices' },
					{ slug: 'tickets' },
					{ slug: 'pomodoro' },
					{ slug: 'timer' }
				]
			},
			{
				title: 'AI',
				pages: [
					{ slug: 'ai' },
					{ slug: 'routine' },
					{ slug: 'artifacts' },
					{ slug: 'terminal' },
					{ slug: 'tui' },
					{ slug: 'mcp', label: 'MCP' }
				]
			},
			{
				title: 'Sync and Import',
				pages: [
					{ slug: 'caldav' },
					{ slug: 'notion' },
					{ slug: 'redmine' },
					{ slug: 'backlog' },
					{ slug: 'clickup' },
					{ slug: 'slack' },
					{ slug: 'reminders' },
					{ slug: 'import' },
					{ slug: 'export' }
				]
			}
		]
	},
	{
		id: 'dev',
		label: 'Developers',
		base: '/dev',
		title: 'Developers',
		groups: [
			{
				title: 'Extend',
				pages: [{ slug: 'plugins' }]
			}
		]
	}
];

export interface NavPage {
	tab: TabId;
	group: string;
	slug: string;
	url: string;
	label: string;
	title: string;
}

export interface NavTab {
	id: TabId;
	label: string;
	base: string;
	title: string;
	groups: { title: string; pages: NavPage[] }[];
}
