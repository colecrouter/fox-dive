<script module lang="ts">
	import type { WxtBrowser } from "wxt/browser";
	declare const chrome: WxtBrowser;
	declare const __FOX_FIREFOX__: boolean;
	declare const __FOX_SIDEBAR__: boolean;
</script>

<script lang="ts">
	import { onMount } from "svelte";
	import { createScanSession } from "./scan-session.svelte";
	import ScanToolbar from "./ScanToolbar.svelte";
	import ScanDetails from "./ScanDetails.svelte";
	import ResultCategory from "./ResultCategory.svelte";
	import TechnologyRow from "./TechnologyRow.svelte";
	import Glyph from "./Glyph.svelte";
	import { popupSections } from "./results.mts";
	import { openSidebar } from "../browser/side-panel.mts";

	const sidebar = __FOX_SIDEBAR__ && location.search === "?sidebar";

	import type { ResultRow as Row } from "./results.mts";
	let { icons }: { icons: Record<string, string> } = $props();
	const session = createScanSession(sidebar);
	let { auto, captured, status, answer, cleanupWarning, reopen, busy, report, preview } =
		$derived(session);
	const { setAuto } = session;
	let panelError = $state(false);
	let coverage: ReturnType<typeof ScanDetails> | undefined = $state.raw();
	const rows = $derived(report?.rows ?? preview);
	const failed = $derived(!sidebar && !busy && !report);

	const candidates = $derived(report ? report.scripts.length + report.overflow : 0);
	const extensionVersion = chrome.runtime.getManifest().version;

	// Query names match the text field IDs in .github/ISSUE_TEMPLATE.
	// Only send display metadata, never the tab URL or underlying evidence.
	function issueLink(
		template: "missing-technology" | "extension-bug" | "incorrect-detection",
		row?: Row,
	) {
		const fields = new URLSearchParams({
			template: template + ".yml",
			"extension-version": extensionVersion,
		});
		if (row) {
			fields.set("technology", row.name);
			fields.set("confidence", row.confidence);
		}
		return "https://github.com/colecrouter/fox-dive/issues/new?" + fields;
	}

	// Only reveal a newly opened disclosure. Keep the summary in view even
	// when its contents are taller than the panel, without scrolling the toolbar.
	function reveal(event: Event & { currentTarget: HTMLDetailsElement }) {
		const item = event.currentTarget;
		const panel = item.closest<HTMLElement>("#content");
		if (!item.open || !panel) return;
		const heading = item.closest(".category")?.querySelector("h2")?.offsetHeight ?? 0;
		let position = panel.scrollTop;
		function follow() {
			if (!panel || !item.open || !item.isConnected || panel.scrollTop !== position) return;
			const bounds = item.getBoundingClientRect();
			const viewport = panel.getBoundingClientRect();
			const top = bounds.top - viewport.top - heading;
			panel.scrollTop += Math.min(top, Math.max(0, bounds.bottom - viewport.bottom));
			position = panel.scrollTop;
		}
		// Follow the growing content only during this transition. Manual scrolling wins.
		const observer = new ResizeObserver(follow);
		observer.observe(item);
		requestAnimationFrame(async () => {
			const animations = item.getAnimations({ subtree: true });
			await Promise.allSettled(animations.map((a) => a.finished));
			follow();
			observer.disconnect();
		});
	}

	onMount(() => {
		if (sidebar) document.body.classList.add("sidebar");
		return session.start();
	});
</script>

<header>Fox Dive</header>
<main class={{ compact: !sidebar }}>
	<ScanToolbar {session} {sidebar} />
	<div class="summary-line">
		<h1 id="status" role="status" aria-atomic="true" data-busy={busy} class={{ error: failed }}>
			{#if failed}<Glyph
					path="M10 2.5a7.5 7.5 0 1 0 0 15 7.5 7.5 0 1 0 0-15M10 6v5M10 13.8v.1"
				/>{/if}
			{busy && report
				? "Refreshing previous results…"
				: preview.length
					? "Early results · " + status
					: status}
			{#if !busy && report?.missed}
				· <button
					class="skipped-link"
					onclick={() => coverage?.showSkipped()}
					aria-controls="coverage"
					title="Show skipped scripts in Scan details"
				>
					{report.missed}
					{report.missed === 1 ? "script" : "scripts"} skipped
				</button>
			{/if}
		</h1>
		{#if __FOX_SIDEBAR__ && !sidebar}
			<button id="open-panel" onclick={() => openSidebar().catch(() => (panelError = true))}>
				Side panel
			</button>
		{/if}
		{#if __FOX_FIREFOX__ && answer}
			<button onclick={() => answer?.(false)}>Cancel</button>
		{/if}
	</div>
	{#if __FOX_SIDEBAR__ && panelError}<p role="alert">Couldn’t open the side panel.</p>{/if}
	{#if !sidebar}
		<p id="reload-help" hidden>
			Reload &amp; scan reloads this tab and checks its document response headers. Save your work
			first. Ordinary scans skip header access.
		</p>
	{/if}
	{#if __FOX_FIREFOX__ && cleanupWarning}<p class="hint" role="alert">
			Could not confirm cleanup. Check site access in Firefox Add-ons Manager.
		</p>{/if}
	{#if sidebar}
		<label class="auto-rescan">
			<input
				id="auto-rescan"
				type="checkbox"
				checked={auto}
				onchange={(event) => setAuto(event.currentTarget.checked)}
			/>
			<span>
				<strong>Auto-rescan</strong>
				<small>
					{!report && !busy && !auto
						? "Scan now and follow navigation. Scripts may be requested again."
						: "Follows navigation while access is available. Scripts may be requested again."}
				</small>
			</span>
		</label>
	{/if}
	{#if sidebar && report && !busy}
		<p class="snapshot">
			Snapshot at {captured} · {auto ? "Following navigation" : "Rescan after changes"}
		</p>
	{/if}
	{#if report || preview.length}
		<section id="content" aria-label="Scan report">
			{#if !busy && report?.interrupted}
				<p class="hint" role="status">
					Reload scan interrupted. These results exclude response headers. Dismiss any page dialogs
					before trying Reload &amp; scan again.
				</p>
			{/if}
			{#if !busy && report && !rows.length && !report.interrupted && !reopen}
				<div class="guidance">
					<p class="hint">
						{#if report.missed}
							See <strong>Scan details</strong> for skipped files and reasons.
						{:else if !candidates}
							We checked the page markup and found no scripts to analyze.
						{:else}
							Some features load on demand. Open a feature, then use <strong>Rescan</strong> to
							check again without reloading.
						{/if}
					</p>
					{#if !sidebar && !report.headersChecked}
						<p>
							<strong>Reload &amp; scan</strong> also checks response headers. Save your work first.
						</p>
					{/if}
				</div>
			{/if}
			<div id="results" role="region" aria-label="Detected technologies">
				{#each popupSections(rows) as section, index (section.id)}
					<ResultCategory
						id={section.id}
						label={section.label}
						count={section.rows.length}
						compact={!sidebar}
						order={Math.min(index, 4)}
					>
						{#each section.rows as row (row.finding.id)}
							<TechnologyRow
								{row}
								scripts={report?.scripts ?? []}
								src={icons[row.finding.id]}
								correctionUrl={report && !busy ? issueLink("incorrect-detection", row) : undefined}
								compact={!sidebar}
								{reveal}
							/>
						{/each}
					</ResultCategory>
				{/each}
			</div>
			{#if report && !busy}
				{#if report.observations.length}
					<details id="implementation" class="diagnostic" ontoggle={reveal}>
						<summary id="implementationCount">
							<Glyph path="M6 5l-5 5 5 5M14 5l5 5-5 5M12 3 8 17" />
							Implementation details <span class="badge">{report.observations.length}</span>
						</summary>
						<div class="fold" id="observations">
							{#each report.observations as row (row.finding.id)}
								<TechnologyRow
									{row}
									scripts={report.scripts}
									src={icons[row.finding.id]}
									correctionUrl={report && !busy
										? issueLink("incorrect-detection", row)
										: undefined}
									compact={!sidebar}
									{reveal}
								/>
							{/each}
						</div>
					</details>
				{/if}

				<ScanDetails {report} {reveal} bind:this={coverage} />
				<div class="missing-report">
					<a
						id="missing"
						class="correction"
						href={issueLink("missing-technology")}
						target="_blank"
						rel="external noopener noreferrer"
					>
						Report a missing technology on GitHub <Glyph path="M6 14 15 5M6 5h9v9" />
					</a>
					<small class="sharing">Shares Fox Dive version.</small>
				</div>
			{/if}
		</section>
	{:else if sidebar && !busy}
		<p class="hint">Results stay here while you explore this page.</p>
	{:else if !busy && !reopen}
		<p class="hint">Use Rescan on a regular web page to try again without reloading.</p>
	{/if}
</main>
<footer>
	Local scan · May request page scripts ·
	<a href="./PRIVACY.txt" target="_blank" rel="external noopener noreferrer">Privacy</a> ·
	<a
		id="extension-bug"
		href={issueLink("extension-bug")}
		target="_blank"
		rel="external noopener noreferrer"
		title="Opens GitHub with your Fox Dive version"
	>
		Report bug
	</a>
</footer>
