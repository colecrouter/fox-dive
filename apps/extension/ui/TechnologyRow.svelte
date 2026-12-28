<script lang="ts">
	import ConfidenceBadge from "./ConfidenceBadge.svelte";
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
		{row.name}
		<div class="confidence"><ConfidenceBadge confidence={row.confidence} /></div>
	</summary>
	<div class="fold">
		<article class="profile" aria-label={row.name}>
			{#if row.finding.functions.length || row.info?.website}
				<div class="identity">
					{#if row.finding.functions.length}
						<ul class="tags" aria-label="Functions">
							{#each row.finding.functions as tag (tag)}
								<li class="badge">{tagLabel(tag)}</li>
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
					<span class="badge index">#{index + 1}</span><bdi>{scripts[index].label}</bdi>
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
	.confidence {
		margin-left: auto;
		flex: none;
	}
	.source {
		font-size: var(--text-body);
		color: var(--muted-ink);
		font-weight: var(--weight-regular);
	}
	.profile {
		padding: 0 var(--space-14) var(--space-10) calc(var(--space-14) + var(--icon) + var(--space-8));
		color: var(--ink);
		font-size: var(--text-body);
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
		gap: var(--space-6);
		flex-wrap: wrap;
	}
	.tags,
	.evidence ul {
		list-style: none;
		padding: 0;
		margin: 0;
	}
	.tags {
		gap: var(--space-4);
		flex-wrap: wrap;
	}
	.profile a {
		font-size: var(--text-small);
		font-weight: var(--weight-strong);
		text-decoration: none;
		margin-left: auto;
		gap: var(--space-2);
		min-height: 24px;
	}
	.profile a:hover {
		text-decoration: underline;
	}
	.description {
		padding: var(--space-4) 0 0;
		color: var(--ink);
	}
	.evidence {
		margin-top: var(--space-8);
		border-top: 1px solid var(--line);
		padding-top: var(--space-8);
	}
	.evidence:first-child {
		margin: 0;
		border: 0;
		padding: 0;
	}
	.profile h3 {
		gap: var(--space-6);
		font-size: var(--text-small);
		letter-spacing: 0.01em;
		margin: 0 0 var(--space-4);
		color: var(--neutral-ink);
	}
	.evidence li {
		padding-left: calc(var(--glyph) + var(--space-6));
		position: relative;
	}
	.evidence li + li {
		margin-top: var(--space-4);
	}
	.evidence li:not(:only-child)::before {
		content: "";
		position: absolute;
		left: 6px;
		top: 7px;
		width: 4px;
		height: 4px;
		border-radius: 50%;
		background: var(--muted-ink);
	}
	.source {
		gap: var(--space-6);
		align-items: baseline;
		font-size: var(--text-small);
		overflow-wrap: anywhere;
	}
	.source {
		margin: var(--space-6) 0 0 calc(var(--glyph) + var(--space-6));
	}
	.technology[open] {
		position: relative;
		background: color-mix(in srgb, var(--neutral-surface) 28%, var(--surface));
	}
	.technology[open]::after {
		content: "";
		position: absolute;
		inset: 0 auto 0 0;
		width: 3px;
		background: var(--accent);
		pointer-events: none;
	}
	.technology[open] summary {
		color: var(--neutral-ink);
	}
	.compact .profile {
		padding-bottom: var(--space-10);
	}
	.technology.compact summary {
		min-height: 30px;
		padding-block: var(--space-4);
	}
	.technology a:focus-visible {
		outline-offset: 2px;
	}
</style>
