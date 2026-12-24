<script lang="ts">
	import { onMount } from "svelte";
	import { technologyIcon } from "./icons.mts";
	import { popupSections } from "./results.mts";
	import { scan, headerAccess } from "./scan.mts";

	type Report = Awaited<ReturnType<typeof scan>>;
	type Row = Report["rows"][number];
	let { icons }: { icons: Record<string, string> } = $props();
	let host = $state("Current tab");
	let status = $state("Reading this tab…");
	let busy = $state(true);
	let report = $state.raw<Report>();

	let settings = $state(false);
	let granted = $state(false);
	let permissionMessage = $state("");
	let saveError = $state(false);
	type Preference = "compact" | "reduceMotion";

	function readPreference(key: Preference) {
		try {
			return localStorage.getItem(key) === "true";
		} catch {
			return false;
		}
	}
	let compact = $state(readPreference("compact"));
	let reduceMotion = $state(readPreference("reduceMotion"));

	function save(key: Preference, enabled: boolean) {
		try {
			localStorage.setItem(key, String(enabled));
		} catch {
			saveError = true;
		}
	}

	async function checkAccess(remove = false) {
		try {
			granted = await headerAccess(remove);
			permissionMessage = remove
				? granted
					? "Access is still enabled."
					: "Header access removed."
				: "";
		} catch {
			permissionMessage = "Manage header access in the browser’s extension settings.";
		}
	}

	function icon(summary: HTMLElement, row: Row) {
		summary.prepend(technologyIcon(row, icons[row.finding.id]));
	}
	const ms = (n: number) => Math.round(n) + " ms";
	const bytes = (n: number) =>
		n < 1000 ? n + " B" : n < 1e6 ? (n / 1e3).toFixed(1) + " kB" : (n / 1e6).toFixed(1) + " MB";

	async function run(deep = false) {
		busy = true;
		report = undefined;
		host = "Current tab";
		status = "Reading this tab…";
		try {
			report = await scan(
				deep,
				(value: string) => (host = value),
				(value: string) => (status = value),
			);
			status = report.title;
		} catch (error) {
			status = error instanceof Error ? error.message : String(error);
		} finally {
			busy = false;
			if (settings) void checkAccess();
		}
	}
	onMount(() => {
		void run();
	});
</script>

{#snippet technology(row: Row, scripts: Report["scripts"])}
	<details class="technology">
		<summary {@attach (node) => icon(node, row)}>
			{row.name}<span class={"tag " + row.confidence.toLowerCase()}>{row.confidence}</span>
		</summary>
		{#each row.finding.why as reason, i (i)}
			<p>{reason}</p>
		{/each}
		{#each row.finding.files as index (index)}
			<div class="source">#{index + 1} {scripts[index].label}</div>
		{/each}
		{#if row.info?.website}
			<p>
				{row.info.description ?? ""}
				<a href={row.info.website} target="_blank" rel="external noopener noreferrer">
					Official site ↗
				</a>
			</p>
		{/if}
	</details>
{/snippet}

<header>Fox Dive</header>
<main class={{ compact, still: reduceMotion }}>
	<div class="toolbar">
		<strong id="host" dir="auto">{host}</strong>
		<button id="again" disabled={busy} onclick={() => run()} title="Rescan" aria-label="Rescan">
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
			disabled={busy}
			onclick={() => run(true)}
			aria-describedby="reload-help"
			title="Save your work first. Reload this tab to check document response headers."
		>
			Reload &amp; scan
		</button>
	</div>

	<div class="summary-line">
		<h1
			id="status"
			role="status"
			aria-atomic="true"
			data-busy={busy}
			class={{ error: !busy && !report }}
		>
			{status}
		</h1>
		<button
			id="settings"
			aria-expanded={settings}
			aria-controls="preferences"
			onclick={() => {
				settings = !settings;
				if (settings) void checkAccess();
			}}
		>
			Settings
		</button>
	</div>
	<section id="preferences" hidden={!settings} aria-label="Settings">
		<div class="options">
			<label>
				<input
					id="compact"
					type="checkbox"
					bind:checked={compact}
					onchange={(event) => save("compact", event.currentTarget.checked)}
				/>Compact rows
			</label>
			<label>
				<input
					id="motion"
					type="checkbox"
					bind:checked={reduceMotion}
					onchange={(event) => save("reduceMotion", event.currentTarget.checked)}
				/>Reduce motion
			</label>
		</div>
		{#if saveError}<p role="alert">Changes only apply until you close this popup.</p>{/if}
		<p id="reload-help">
			Reload &amp; scan reloads this tab and checks its document response headers. Save your work
			first. Ordinary scans skip header access.
		</p>
		{#if granted}
			<button id="revoke" disabled={busy} onclick={() => checkAccess(true)}>
				Remove header access
			</button>
		{/if}
		<p role="status">{permissionMessage}</p>
	</section>
	{#if report}
		<section id="content" aria-label="Scan report">
			{#if report.interrupted}
				<p class="hint" role="status">
					Reload scan interrupted. These results exclude response headers. Dismiss any page dialogs
					before trying Reload &amp; scan again.
				</p>
			{/if}
			{#if !report.rows.length}
				<p class="hint">
					{report.missed
						? "Some scripts were unavailable. Open Scan details to see what was skipped."
						: "Try opening another part of the site, then rescan once it loads."}
				</p>
			{/if}
			<div id="results" role="region" aria-label="Detected technologies">
				{#each popupSections(report.rows) as section, index (section.id)}
					<section
						class="category"
						aria-labelledby={"heading-" + section.id}
						style:--order={Math.min(index, 4)}
					>
						<h2 id={"heading-" + section.id}>{section.label}<span>{section.rows.length}</span></h2>
						{#each section.rows as row (row.finding.id)}
							{@render technology(row, report.scripts)}
						{/each}
					</section>
				{/each}
			</div>
			{#if report.observations.length}
				<details id="implementation">
					<summary id="implementationCount">
						Implementation details ({report.observations.length})
					</summary>
					<div id="observations">
						{#each report.observations as row (row.finding.id)}
							{@render technology(row, report.scripts)}
						{/each}
					</div>
				</details>
			{/if}
			<details id="coverage">
				<summary>Scan details</summary>
				<div id="metrics">
					<div>Total<b>{ms(report.total)}</b></div>
					<div>Acquisition<b>{ms(report.acquisition)}</b></div>
					<div>Analysis<b>{ms(report.analysis)}</b></div>
				</div>
				<div id="note">
					{report.missed ? report.missed + " skipped. " : ""}{report.rows.length ||
					report.observations.length
						? "Page and code matches don’t establish active use or an exact version."
						: "No recognizable page or script evidence. Unreadable scripts may hide matches."}
				</div>
				<strong id="count">
					{report.scanned} of {report.scripts.length + report.overflow} scripts analyzed · {bytes(
						report.size,
					)}
				</strong>
				<div id="files">
					{#each report.scripts as script, i (i)}
						<div class="file">
							<span>#{i + 1} {script.label}</span>
							<span class={{ error: !!script.error }}>{script.error || bytes(script.bytes)}</span>
						</div>
					{/each}
					{#if report.overflow}<p>{report.overflow} beyond the 300-script limit.</p>{/if}
				</div>
			</details>
		</section>
	{:else if !busy}
		<p class="hint">Use Rescan on a regular web page to try again without reloading.</p>
	{/if}
</main>
<footer>
	Local scan · May request page scripts ·
	<a href="./PRIVACY.txt" target="_blank" rel="external noopener noreferrer">Privacy</a>
</footer>
