<script lang="ts">
	import Glyph from "./Glyph.svelte";
	import type { ScanReport } from "../scan/scan.mts";
	let {
		report,
		reveal,
	}: {
		report: ScanReport;
		reveal: (event: Event & { currentTarget: HTMLDetailsElement }) => void;
	} = $props();
	let coverage: HTMLDetailsElement;
	let summary: HTMLElement;
	const candidates = $derived(report.scripts.length + report.overflow);
	export function showSkipped() {
		coverage.open = true;
		summary.focus({ preventScroll: true });
		coverage.scrollIntoView({ block: "start" });
	}
	const bytes = (n: number) =>
		n < 1000 ? n + " B" : n < 1e6 ? (n / 1e3).toFixed(1) + " kB" : (n / 1e6).toFixed(1) + " MB";
</script>

<details id="coverage" bind:this={coverage} class="diagnostic" ontoggle={reveal}>
	<summary bind:this={summary}>
		<Glyph path="M2 10h4l3-7 3 14 3-7h3" />
		Scan details
		<span class="duration">{Math.round(report.total)} ms</span>
	</summary>
	<div class="fold">
		<div class="diagnostics">
			<dl id="metrics">
				{#each Object.entries({ Total: report.total, Acquisition: report.acquisition, Analysis: report.analysis }) as [label, value] (label)}
					<div>
						<dt>{label}</dt>
						<dd><b>{Math.round(value)}</b> ms</dd>
					</div>
				{/each}
			</dl>
			<div class="coverage-line">
				<strong id="count">
					{report.scanned} of {candidates}
					{candidates === 1 ? "script" : "scripts"} analyzed
				</strong>
				<span>{bytes(report.size)}</span>
			</div>
			{#if candidates}
				<div class="meter" aria-hidden="true">
					<div style:width={(report.scanned / candidates) * 100 + "%"}></div>
				</div>
			{/if}
			{#if report.missed}<p class="skipped">{report.missed} skipped</p>{/if}
			<ol id="files">
				{#each report.scripts as script, i (i)}
					<li class="file">
						<span class="badge index">#{i + 1}</span>
						<bdi>{script.label}</bdi>
						<span class={{ error: !!script.error }}>
							{script.error || bytes(script.bytes)}
						</span>
					</li>
				{/each}
			</ol>
			{#if report.overflow}<p>{report.overflow} beyond the 300-script limit.</p>{/if}
			<p id="note">
				{report.rows.length || report.observations.length
					? "A match doesn’t establish active use or an exact version."
					: "No recognizable page or script evidence. Unreadable scripts may hide matches."}
			</p>
		</div>
	</div>
</details>

<style>
	#metrics,
	.file {
		display: flex;
		align-items: center;
		gap: 8px;
	}
	#note,
	.file,
	#metrics {
		font-size: var(--text-body);
		color: var(--muted-ink);
		font-weight: var(--weight-regular);
	}
	.coverage-line {
		display: flex;
		align-items: center;
	}
	#files {
		list-style: none;
		padding: 0;
		margin: 0;
	}
	.file {
		gap: 6px;
		align-items: baseline;
		font-size: var(--text-small);
		overflow-wrap: anywhere;
	}
	.diagnostics {
		padding: 12px 14px;
		font-size: var(--text-body);
		font-variant-numeric: tabular-nums;
	}
	#metrics {
		display: grid;
		grid-template-columns: repeat(3, 1fr);
		gap: 0;
		background: var(--panel);
		border-radius: var(--corner-control);
		margin: 0 0 12px;
		padding: 9px 0;
		text-align: center;
		font-size: var(--text-small);
	}
	#metrics div + div {
		border-left: 1px solid var(--line);
	}
	#metrics dd {
		margin: 0;
		color: var(--muted-ink);
	}
	#metrics b {
		font-size: var(--text-title);
		letter-spacing: -0.4px;
		color: var(--ink);
	}
	.coverage-line {
		justify-content: space-between;
		gap: 6px;
	}
	.coverage-line span,
	.file span:last-child {
		color: var(--muted-ink);
		font-size: var(--text-small);
	}
	.meter {
		height: 5px;
		border-radius: var(--corner-small);
		overflow: hidden;
		background: var(--warning-surface);
		margin: 6px 0 8px;
	}
	.meter div {
		height: 100%;
		background: var(--confirmed-ink);
	}
	.skipped {
		padding: 0;
		color: var(--warning-ink);
		font-weight: var(--weight-strong);
	}
	.file {
		padding: 5px 0;
	}
	.file + .file {
		border-top: 1px solid var(--line);
	}
	.file span:last-child {
		flex: none;
		max-width: 45%;
		margin-left: auto;
		text-align: right;
	}
	.file span.error {
		color: var(--error-ink);
	}
	#note {
		font-size: var(--text-small);
		line-height: 1.5;
		margin-top: 8px;
		padding: 8px 0 0;
		border-top: 1px solid var(--line);
	}
</style>
