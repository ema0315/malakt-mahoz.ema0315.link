<script lang="ts">
	import { locale } from '#lib/locale.svelte.js';
	import { REPO_URL } from '#lib/nav.js';

	interface Asset { name: string; url: string; size: number; os: 'macos' | 'windows' | 'linux' | null }
	let { latest }: { latest: { tag: string; date: string; url: string; assets: Asset[] } | null } = $props();

	const OS = [
		{ id: 'macos', label: 'macOS' },
		{ id: 'windows', label: 'Windows' },
		{ id: 'linux', label: 'Linux' }
	] as const;
	const mb = (n: number) => `${(n / 1024 / 1024).toFixed(1)} MB`;
</script>

<h2 id="download">{locale.t.download}</h2>
{#if latest}
	<p>
		<a href={latest.url} target="_blank" rel="noopener">{latest.tag}</a> {latest.date}
	</p>
	<div class="table-wrap mt-4">
		<table>
			<tbody>
				{#each OS as os (os.id)}
					{@const files = latest.assets.filter((a) => a.os === os.id)}
					{#each files as f, i (f.url)}
						<tr>
							{#if i === 0}<th scope="row" rowspan={files.length}>{os.label}</th>{/if}
							<td><a href={f.url}>{f.name}</a></td>
							<td class="text-right whitespace-nowrap text-muted-foreground tabular-nums">{mb(f.size)}</td>
						</tr>
					{/each}
				{/each}
			</tbody>
		</table>
	</div>
{:else}
	<p>
		{locale.t.noRelease[0]}<a href={`${REPO_URL}/releases`} target="_blank" rel="noopener">GitHub Releases</a>{locale.t.noRelease[1]}
	</p>
{/if}
