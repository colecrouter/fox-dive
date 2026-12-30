<script module lang="ts">
	declare const __FOX_FIREFOX__: boolean;
</script>

<script lang="ts">
	import type { createScanSession } from "./scan-session.svelte";
	let { session, sidebar }: { session: ReturnType<typeof createScanSession>; sidebar: boolean } =
		$props();
	const { host, report, reopen, busy, answer } = $derived(session);
	const run = $derived(session.run);
	let hostWidth = $state(0);
	let availableWidth = $state(0);
	let expandedFor = $state<string>();
	const expandedHost = $derived(expandedFor === host);
	const longHost = $derived(availableWidth > 0 && hostWidth > availableWidth);
	// Use two lines for long hosts so a port never crowds out the entire domain.
	const split = $derived(Math.ceil(host.length / 2));
</script>

<div class="toolbar">
	<div id="host" bind:clientWidth={availableWidth}>
		<strong class={{ measuring: longHost }} aria-hidden={longHost} bind:offsetWidth={hostWidth}>
			{host}
		</strong>
		{#if longHost}
			<button
				title={host}
				aria-label={"Full hostname " + host}
				aria-expanded={expandedHost}
				aria-controls="full-host"
				onclick={() => (expandedFor = expandedHost ? undefined : host)}
			>
				<span>{host.slice(0, split)}</span><span class="suffix">
					<bdi dir="ltr">{host.slice(split)}</bdi>
				</span>
			</button>
		{/if}
	</div>
	{#if sidebar}
		<button id="scan-tab" disabled={busy} onclick={() => run()}>
			{report ? "Rescan" : "Scan tab"}
		</button>
	{:else if __FOX_FIREFOX__ && reopen}
		<small role="status">Reopen Fox Dive to scan again</small>
	{:else}
		<button
			id="again"
			disabled={busy}
			onclick={() => run()}
			title="Rescan without reloading"
			aria-label="Rescan"
		>
			<svg
				viewBox="0 0 20 20"
				width="16"
				height="16"
				fill="none"
				stroke="currentColor"
				stroke-width="1.8"
				stroke-linecap="round"
				stroke-linejoin="round"
				aria-hidden="true"
			>
				<path d="M17 8a7 7 0 1 0 0 5M17 3v5h-5" />
			</svg>
		</button>
		<button
			id="deep"
			disabled={busy && !answer}
			onclick={() => (answer ? answer(true) : run(true))}
			aria-describedby="reload-caption"
			title="Checks document response headers. Save your work before reloading."
		>
			{__FOX_FIREFOX__ && answer ? "Allow & reload" : "Deep dive"}
		</button>
		<small id="reload-caption">Reloads current page</small>
	{/if}
</div>

{#if longHost}
	<p id="full-host" hidden={!expandedHost}>
		<bdi>
			{#each host.split(".") as label, i (i)}{#if i}.<wbr />{/if}{label}{/each}
		</bdi>
	</p>
{/if}

<style>
	.toolbar {
		display: grid;
		grid-template-columns: minmax(0, 1fr) auto;
		align-items: center;
		gap: var(--space-2) var(--space-8);
		padding: var(--space-14) var(--space-14) 0;
	}
	.toolbar:has(#deep) {
		grid-template-columns: minmax(0, 1fr) auto auto;
	}
	#reload-caption {
		grid-column: 3;
		text-align: center;
		font-size: var(--text-small);
		color: var(--muted-ink);
	}
	#host {
		min-width: 0;
		position: relative;
		font-size: var(--text-title);
		letter-spacing: -0.3px;
		white-space: nowrap;
		overflow: clip;
	}
	#host strong {
		display: block;
		width: max-content;
	}
	.measuring {
		position: absolute;
		visibility: hidden;
	}
	#host button {
		grid-template-columns: minmax(0, 1fr);
		text-align: left;
		width: 100%;
		padding: 0;
		background: transparent;
		color: inherit;
		font: inherit;
		font-weight: var(--weight-strong);
		font-size: var(--text-row);
		line-height: 16px;
		letter-spacing: inherit;
		border: none;
	}
	#host button:focus-visible {
		outline-offset: -2px;
	}
	#host button:is(:hover, [aria-expanded="true"]) {
		color: var(--primary);
		text-decoration: underline;
	}
	#host button span {
		width: 100%;
		overflow: hidden;
		text-overflow: ellipsis;
	}
	#full-host {
		margin: var(--space-6) var(--space-14) 0;
		padding: var(--space-6) var(--space-8);
		border-radius: var(--corner-control);
		background: var(--panel);
		color: var(--ink);
		user-select: all;
	}
	#again {
		width: 32px;
		padding: 0;
		color: var(--ink);
		background: var(--surface);
		border-color: var(--line);
	}
	#again:hover {
		background: var(--panel);
	}
	#deep:hover {
		background: var(--primary-hover);
	}
	#deep:focus-visible {
		outline-color: var(--on-primary);
		outline-offset: -4px;
	}
</style>
