<script lang="ts">
	import Glyph from "./Glyph.svelte";
	import TechnologyIcon from "./TechnologyIcon.svelte";
	import { tagLabel, type ResultRow } from "./results.mts";
	import type { ScanReport } from "../scan/scan.mts";

	let {
		row,
		scripts,
		src,
		correctionUrl,
		compact,
		reveal,
	}: {
		row: ResultRow;
		scripts: ScanReport["scripts"];
		src?: string;
		correctionUrl?: string;
		compact: boolean;
		reveal: (event: Event & { currentTarget: HTMLDetailsElement }) => void;
	} = $props();
</script>

<details class={["technology", { compact }]} ontoggle={reveal}>
	<summary>
		<TechnologyIcon {row} {src} />
		{row.name}<span class={"tag " + row.confidence.toLowerCase()}>{row.confidence}</span>
	</summary>
	<div class="fold">
		<article class="profile" aria-label={row.name}>
			{#if row.finding.functions.length || row.info?.website}
				<div class="identity">
					{#if row.finding.functions.length}
						<ul class="tags" aria-label="Functions">
							{#each row.finding.functions as tag (tag)}
								<li>{tagLabel(tag)}</li>
							{/each}
						</ul>
					{/if}
					{#if row.info?.website}
						<a
							href={row.info.website}
							target="_blank"
							rel="external noopener noreferrer"
							aria-label={row.name + " official site"}
						>
							Official site <Glyph path="M6 14 15 5M6 5h9v9" />
						</a>
					{/if}
				</div>
			{/if}
			{#if row.info?.description}<p class="description">{row.info.description}</p>{/if}
			{#if row.why.length}
				<div class="evidence">
					<h3>
						<Glyph path="M9 2a7 7 0 1 0 0 14A7 7 0 1 0 9 2M14 14l4 4M6 9l2 2 4-4" />Why it matched
					</h3>
					<ul>
						{#each row.why as reason, i (i)}
							<li>{reason}</li>
						{/each}
					</ul>
					{#if row.finding.signals.some(({ channels }) => channels.includes("resources") || channels.includes("timing"))}
						<p class="description">
							A reference or request can match even if the file failed to load.
						</p>
					{/if}
				</div>
			{/if}
			{#each row.finding.files as index (index)}
				<div class="source">
					<span class="index">#{index + 1}</span><bdi>{scripts[index].label}</bdi>
				</div>
			{/each}
			{#if correctionUrl}
				<a
					class="correction"
					href={correctionUrl}
					target="_blank"
					rel="external noopener noreferrer"
				>
					Report incorrect match on GitHub <Glyph path="M6 14 15 5M6 5h9v9" />
				</a>
				<small class="sharing">Shares name, confidence and Fox Dive version.</small>
			{/if}
		</article>
	</div>
</details>

<style>
	.source {
		font-size: 12px;
		color: var(--muted-ink);
		font-weight: 400;
	}
	.tag {
		margin-left: auto;
		flex: none;
		border-radius: 6px;
		font:
			600 11px/20px system-ui,
			sans-serif;
		padding: 0 7px;
		background: var(--confirmed-surface);
		color: var(--confirmed-ink);
	}
	.likely {
		background: var(--likely-surface);
		color: var(--likely-ink);
	}
	.possible {
		background: var(--warning-surface);
		color: var(--warning-ink);
	}
	.observed {
		background: var(--neutral-surface);
		color: var(--neutral-ink);
	}
	.profile {
		padding: 0 14px 12px 42px;
		color: var(--ink);
		font-size: 12px;
		overflow-wrap: anywhere;
	}
	.identity,
	.tags,
	.profile a,
	.profile h3,
	.source {
		display: flex;
		align-items: center;
	}
	.identity {
		gap: 6px;
		flex-wrap: wrap;
	}
	.tags,
	.evidence ul {
		list-style: none;
		padding: 0;
		margin: 0;
	}
	.tags {
		gap: 4px;
		flex-wrap: wrap;
	}
	.tags li {
		color: var(--category-ink, var(--neutral-ink));
		background: var(--category-surface, var(--neutral-surface));
		border-radius: 5px;
		padding: 2px 7px;
		font:
			600 11px/16px system-ui,
			sans-serif;
	}
	.profile a {
		font-size: 11px;
		font-weight: 650;
		text-decoration: none;
		margin-left: auto;
		gap: 2px;
		min-height: 24px;
	}
	.profile a:hover {
		text-decoration: underline;
	}
	.description {
		padding: 4px 0 0;
		color: var(--ink);
	}
	.evidence {
		margin-top: 8px;
		border-top: 1px solid var(--line);
		padding-top: 8px;
	}
	.evidence:first-child {
		margin: 0;
		border: 0;
		padding: 0;
	}
	.profile h3 {
		gap: 5px;
		font-size: 11px;
		letter-spacing: 0.01em;
		margin: 0 0 3px;
		color: var(--action);
	}
	.evidence li {
		padding-left: 21px;
		position: relative;
	}
	.evidence li + li {
		margin-top: 4px;
	}
	.evidence li:not(:only-child)::before {
		content: "";
		position: absolute;
		left: 6px;
		top: 7px;
		width: 4px;
		height: 4px;
		border-radius: 50%;
		background: var(--action);
	}
	.source {
		gap: 6px;
		align-items: baseline;
		font-size: 11px;
		overflow-wrap: anywhere;
	}
	.source {
		margin: 6px 0 0 21px;
	}
	.technology[open] {
		position: relative;
		background: color-mix(
			in srgb,
			var(--category-surface, var(--neutral-surface)) 28%,
			var(--surface)
		);
	}
	.technology[open]::after {
		content: "";
		position: absolute;
		inset: 0 auto 0 0;
		width: 3px;
		background: var(--category-ink, var(--neutral-ink));
		pointer-events: none;
	}
	.technology[open] summary {
		color: var(--category-ink, var(--neutral-ink));
	}
	.compact .profile {
		padding-bottom: 10px;
	}
	.technology.compact summary {
		min-height: 30px;
		padding-block: 4px;
	}
	.technology a:focus-visible {
		outline-offset: 2px;
	}
</style>
