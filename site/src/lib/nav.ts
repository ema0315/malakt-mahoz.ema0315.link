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
		label: { en: 'Docs', ja: 'ドキュメント', ko: '문서', 'zh-hans': '文档', 'zh-hant': '文件' },
		base: '/docs',
		title: { en: 'Docs', ja: 'ドキュメント', ko: '문서', 'zh-hans': '文档', 'zh-hant': '文件' },
		groups: [
			{
				title: { en: 'Getting Started', ja: 'はじめに', ko: '시작하기', 'zh-hans': '入门', 'zh-hant': '入門' },
				pages: [
					{ slug: 'install', label: { en: 'Install', ja: 'インストール', ko: '설치', 'zh-hans': '安装', 'zh-hant': '安裝' }, kind: 'install' },
					{ slug: 'tutorial-tasks' },
					{ slug: 'tui' },
					{ slug: 'update' },
					{ slug: 'startup' },
					{ slug: 'profiles' },
					{ slug: 'lock' }
				]
			},
			{
				title: { en: 'Tasks', ja: 'タスク', ko: '작업', 'zh-hans': '任务', 'zh-hant': '任務' },
				pages: [
					{ slug: 'workspaces' },
					{ slug: 'tasks' },
					{ slug: 'comments' },
					{ slug: 'timing' },
					{ slug: 'repeat' },
					{ slug: 'schedule' },
					{ slug: 'notices' },
					{ slug: 'tickets' },
					{ slug: 'pomodoro' }
				]
			},
			{
				title: { en: 'Screen', ja: '画面', ko: '화면', 'zh-hans': '界面', 'zh-hant': '介面' },
				pages: [{ slug: 'list' }, { slug: 'panes' }, { slug: 'customize' }]
			},
			{
				title: { en: 'AI', ja: 'AI', ko: 'AI', 'zh-hans': 'AI', 'zh-hant': 'AI' },
				pages: [
					{ slug: 'ai' },
					{ slug: 'tutorial-bots' },
					{ slug: 'bot-claude-code', label: { en: 'Claude Code', ja: 'Claude Code', ko: 'Claude Code', 'zh-hans': 'Claude Code', 'zh-hant': 'Claude Code' } },
					{ slug: 'bot-codex', label: { en: 'Codex', ja: 'Codex', ko: 'Codex', 'zh-hans': 'Codex', 'zh-hant': 'Codex' } },
					{ slug: 'bot-antigravity', label: { en: 'Antigravity', ja: 'Antigravity', ko: 'Antigravity', 'zh-hans': 'Antigravity', 'zh-hant': 'Antigravity' } },
					{ slug: 'bot-cursor', label: { en: 'Cursor', ja: 'Cursor', ko: 'Cursor', 'zh-hans': 'Cursor', 'zh-hant': 'Cursor' } },
					{ slug: 'bot-grok', label: { en: 'Grok', ja: 'Grok', ko: 'Grok', 'zh-hans': 'Grok', 'zh-hant': 'Grok' } },
					{ slug: 'routine' },
					{ slug: 'artifacts' },
					{ slug: 'terminal' },
					{ slug: 'mcp', label: { en: 'MCP', ja: 'MCP', ko: 'MCP', 'zh-hans': 'MCP', 'zh-hant': 'MCP' } }
				]
			},
			{
				title: { en: 'Sync and Import', ja: '同期と取り込み', ko: '동기화와 가져오기', 'zh-hans': '同步与导入', 'zh-hant': '同步與匯入' },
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
		label: { en: 'Development', ja: '拡張開発', ko: '개발', 'zh-hans': '开发', 'zh-hant': '開發' },
		base: '/dev',
		title: { en: 'Development', ja: '拡張開発', ko: '개발', 'zh-hans': '开发', 'zh-hant': '開發' },
		groups: [
			{
				title: { en: 'Development', ja: '拡張', ko: '개발', 'zh-hans': '开发', 'zh-hant': '開發' },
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
