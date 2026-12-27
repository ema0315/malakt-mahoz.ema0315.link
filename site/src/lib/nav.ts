import type { Lang } from './i18n.js';

export const REPO = 'ema0315/malakt-mahoz';
export const REPO_URL = `https://github.com/${REPO}`;
export const APP_NAME = 'Malakt Mahoz';

export const suggestUrl = (title: string, url: string): string =>
	`${REPO_URL}/discussions/new?${new URLSearchParams({ category: 'ideas', title: `${title}: `, body: `${url}\n\n` })}`;

export type Kind = 'doc' | 'install';
export type Text = Record<Lang, string>;

export interface Entry {
	slug: string;
	label?: Text;
	kind?: Kind;
}

export interface Group {
	title: Text;
	pages: Entry[];
}

export type TabId = 'docs' | 'dev';

export interface Tab {
	id: TabId;
	label: Text;
	base: string;
	title: Text;
	groups: Group[];
}

export const TABS: Tab[] = [
	{
		id: 'docs',
		label: { en: 'Docs', ja: 'ドキュメント' },
		base: '/docs',
		title: { en: 'Docs', ja: 'ドキュメント' },
		groups: [
			{
				title: { en: 'Getting Started', ja: 'はじめに' },
				pages: [
					{ slug: 'install', label: { en: 'Install', ja: 'インストール' }, kind: 'install' },
					{ slug: 'tui' },
					{ slug: 'update' },
					{ slug: 'startup' },
					{ slug: 'profiles' },
					{ slug: 'lock' }
				]
			},
			{
				title: { en: 'Tasks', ja: 'タスク' },
				pages: [
					{ slug: 'timing' },
					{ slug: 'repeat' },
					{ slug: 'schedule' },
					{ slug: 'notices' },
					{ slug: 'tickets' },
					{ slug: 'pomodoro' }
				]
			},
			{
				title: { en: 'AI', ja: 'AI' },
				pages: [
					{ slug: 'ai' },
					{ slug: 'routine' },
					{ slug: 'artifacts' },
					{ slug: 'terminal' },
					{ slug: 'mcp', label: { en: 'MCP', ja: 'MCP' } }
				]
			},
			{
				title: { en: 'Sync and Import', ja: '同期と取り込み' },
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
		label: { en: 'Development', ja: '拡張開発' },
		base: '/dev',
		title: { en: 'Development', ja: '拡張開発' },
		groups: [
			{
				title: { en: 'Development', ja: '拡張' },
				pages: [{ slug: 'plugins' }, { slug: 'skills' }, { slug: 'services' }]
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
