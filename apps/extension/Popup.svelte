<script module lang="ts">
	import type { WxtBrowser } from "wxt/browser";
	declare const chrome: WxtBrowser;
	declare const __FOX_FIREFOX__: boolean;
	declare const __FOX_SIDEBAR__: boolean;
</script>

<script lang="ts">
	import type { Browser } from "wxt/browser";
	import { onMount, untrack } from "svelte";
	import { technologyIcon } from "./icons.mts";
	import { popupSections, tagLabel } from "./results.mts";
	import { ReloadRefused } from "./firefox.mts";
	import { scan } from "./scan.mts";
	import { accessHint, openSidebar, panelTarget } from "./sidebar.mts";

	const sidebar = __FOX_SIDEBAR__ && location.search === "?sidebar";

	type Report = Awaited<ReturnType<typeof scan>>;
	type Row = Report["rows"][number];
	let { icons }: { icons: Record<string, string> } = $props();
	let host = $state("Current tab");
	let hostWidth = $state(0);
	let availableWidth = $state(0);
	let expandedHost = $state(false);
	const longHost = $derived(availableWidth > 0 && hostWidth > availableWidth);
	// Use two lines for long hosts so a port never crowds out the entire domain.
	const split = $derived(Math.ceil(host.length / 2));
	let coverage = $state.raw<HTMLDetailsElement>();
	let watch: AbortController | undefined;
	let request: AbortController | undefined;
	let auto = $state(false);
	let automatic = $state(false);
	let panelError = $state(false);
	let captured = $state("");
	let status = $state(sidebar ? "Scan when you’re ready." : "Reading this tab…");
	let answer = $state.raw<(allow: boolean) => void>();
	let cleanupWarning = $state(false);
	let reopen = $state(false);
	let busy = $state(!sidebar);
	let report = $state.raw<Report>();
	let preview = $state.raw<Row[]>([]);
	const rows = $derived(report?.rows ?? preview);

	const candidates = $derived(report ? report.scripts.length + report.overflow : 0);
	let settings = $state(false);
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

	function showSkipped() {
		if (!coverage) return;
		coverage.open = true;
		coverage.querySelector("summary")?.focus({ preventScroll: true });
		// An already open disclosure won't fire another toggle event.
		coverage.scrollIntoView({ block: "start" });
	}

	function icon(summary: HTMLElement, row: Row) {
		// Keyed rows retain their icon and disclosure state as evidence changes.
		summary.prepend(technologyIcon(row, icons[row.finding.id]));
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

	const bytes = (n: number) =>
		n < 1000 ? n + " B" : n < 1e6 ? (n / 1e3).toFixed(1) + " kB" : (n / 1e6).toFixed(1) + " MB";

	// The checkbox is a panel preference. Ending a page's scan must not
	// undo it, even when Chrome withdraws access on an origin change.
	function clearPanel(state: "idle" | "waiting" | "access" = "idle") {
		const waiting = state === "waiting";
		request?.abort();
		if (state === "idle") watch?.abort();
		if (!waiting) host = "Current tab";
		report = undefined;
		preview = [];
		expandedHost = false;
		automatic = waiting;
		busy = waiting;
		status =
			state === "access"
				? accessHint
				: waiting
					? "Waiting for the page to settle…"
					: "Page changed. Scan this tab for fresh results.";
	}

	function setAuto(enabled: boolean) {
		auto = enabled;
		if (enabled && !report && !busy) void run(false, undefined, true);
		if (!enabled && (automatic || (!report && !busy))) clearPanel();
	}

	async function run(deep = false, tab?: Browser.tabs.Tab, autoStart = false) {
		if (sidebar) {
			request?.abort();
			request = new AbortController();
			automatic = autoStart || !!tab;
		}
		const signal = request?.signal;
		busy = true;
		const previous = __FOX_FIREFOX__ && deep ? report : undefined;
		if (deep || !report?.rows.length) report = undefined;
		preview = [];
		status = "Reading this tab…";
		try {
			if (__FOX_SIDEBAR__ && signal && !tab) {
				watch?.abort();
				watch = new AbortController();
				tab = await panelTarget(watch.signal, {
					enabled: () => auto,
					clear: () => clearPanel(),
					wait: () => clearPanel("waiting"),
					pause: () => clearPanel("access"),
					rescan: (next) => void run(false, next),
				});
			}
			const target = signal && tab ? { signal, tab } : undefined;
			const next = await scan(
				deep,
				{
					reopen: () => (reopen = true),
					warn: (failed) => (cleanupWarning = failed),
					confirm: (callback) => (answer = callback),
					host: (value) => {
						if (host !== value) expandedHost = false;
						host = value;
					},
					status: (value) => (status = value),
					document: (id) => {
						if (!id || report?.documentId !== id) report = undefined;
					},
					preview: (value) => {
						if (!report) preview = value;
					},
				},
				target,
			);
			if (signal?.aborted) return;
			if (sidebar) captured = new Date().toLocaleTimeString();
			report = next;
			status = report.title;
		} catch (error) {
			if (signal?.aborted) return;
			// Keep listening after denied access so the hint clears on tab change.
			report = __FOX_FIREFOX__ && error instanceof ReloadRefused ? previous : undefined;
			status = error instanceof Error ? error.message : String(error);
		} finally {
			if (!signal?.aborted) {
				preview = [];
				busy = false;
				automatic = false;
			}
		}
	}
	onMount(() => {
		if (sidebar) {
			document.body.classList.add("sidebar");
			const hide = () => {
				if (document.hidden) clearPanel();
			};
			document.addEventListener("visibilitychange", hide);
			return () => {
				document.removeEventListener("visibilitychange", hide);
				watch?.abort();
				request?.abort();
			};
		}
		void run();
	});
</script>

{#snippet glyph(path: string)}
	<svg
		class="glyph"
		width="16"
		height="16"
		viewBox="0 0 20 20"
		fill="none"
		stroke="currentColor"
		stroke-width="1.6"
		stroke-linecap="round"
		stroke-linejoin="round"
		aria-hidden="true"
	>
		<path d={path} />
	</svg>
{/snippet}

{#snippet technology(row: Row, scripts: Report["scripts"])}
	<details class="technology" ontoggle={reveal}>
		<summary {@attach (node) => untrack(() => icon(node, row))}>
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
								Official site {@render glyph("M6 14 15 5M6 5h9v9")}
							</a>
						{/if}
					</div>
				{/if}
				{#if row.info?.description}<p class="description">{row.info.description}</p>{/if}
				{#if row.finding.why.length}
					<div class="evidence">
						<h3>
							{@render glyph("M9 2a7 7 0 1 0 0 14A7 7 0 1 0 9 2M14 14l4 4M6 9l2 2 4-4")}Why it
							matched
						</h3>
						<ul>
							{#each row.finding.why as reason, i (i)}
								<li>{reason}</li>
							{/each}
						</ul>
					</div>
				{/if}
				{#each row.finding.files as index (index)}
					<div class="source">
						<span class="index">#{index + 1}</span><bdi>{scripts[index].label}</bdi>
					</div>
				{/each}
				{#if report && !busy}
					<a
						class="correction"
						href={issueLink("incorrect-detection", row)}
						target="_blank"
						rel="external noopener noreferrer"
					>
						Report incorrect match on GitHub {@render glyph("M6 14 15 5M6 5h9v9")}
					</a>
					<small class="sharing">Shares name, confidence and Fox Dive version.</small>
				{/if}
			</article>
		</div>
	</details>
{/snippet}

<header>Fox Dive</header>
<main class={{ compact, still: reduceMotion }}>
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
					onclick={() => (expandedHost = !expandedHost)}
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
				aria-describedby="reload-help"
				title="Save your work first. Reload this tab to check document response headers."
			>
				{__FOX_FIREFOX__ && answer ? "Allow & reload" : "Reload & scan"}
			</button>
		{/if}
	</div>

	{#if longHost}
		<p id="full-host" hidden={!expandedHost}>
			<bdi>
				{#each host.split(".") as label, i (i)}{#if i}.<wbr />{/if}{label}{/each}
			</bdi>
		</p>
	{/if}
	<div class="summary-line">
		<h1
			id="status"
			role="status"
			aria-atomic="true"
			data-busy={busy}
			class={{ error: !sidebar && !busy && !report }}
		>
			{busy && report
				? "Refreshing previous results…"
				: preview.length
					? "Early results · " + status
					: status}
			{#if !busy && report?.missed}
				· <button
					class="skipped-link"
					onclick={showSkipped}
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
		{:else}
			<button
				id="settings"
				aria-expanded={settings}
				aria-controls="preferences"
				onclick={() => {
					settings = !settings;
				}}
			>
				Settings
			</button>
		{/if}
	</div>
	{#if __FOX_SIDEBAR__ && panelError}<p role="alert">Couldn’t open the side panel.</p>{/if}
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
		<a
			id="extension-bug"
			class="correction"
			href={issueLink("extension-bug")}
			target="_blank"
			rel="external noopener noreferrer"
		>
			Report an extension bug on GitHub {@render glyph("M6 14 15 5M6 5h9v9")}
		</a>
		<small class="sharing">Shares Fox Dive version.</small>
		{#if saveError}<p role="alert">Changes only apply until you close this popup.</p>{/if}
		{#if !sidebar}<p id="reload-help">
				Reload &amp; scan reloads this tab and checks its document response headers. Save your work
				first. Ordinary scans skip header access.
			</p>{/if}
	</section>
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
					<section
						class="category"
						aria-labelledby={"heading-" + section.id}
						style:--order={Math.min(index, 4)}
					>
						<h2 id={"heading-" + section.id}>{section.label}<span>{section.rows.length}</span></h2>
						{#each section.rows as row (row.finding.id)}
							{@render technology(row, report?.scripts ?? [])}
						{/each}
					</section>
				{/each}
			</div>
			{#if report && !busy}
				{#if report.observations.length}
					<details id="implementation" class="diagnostic" ontoggle={reveal}>
						<summary id="implementationCount">
							{@render glyph("M6 5l-5 5 5 5M14 5l5 5-5 5M12 3 8 17")}
							Implementation details <span class="badge">{report.observations.length}</span>
						</summary>
						<div class="fold" id="observations">
							{#each report.observations as row (row.finding.id)}
								{@render technology(row, report.scripts)}
							{/each}
						</div>
					</details>
				{/if}

				<details id="coverage" bind:this={coverage} class="diagnostic" ontoggle={reveal}>
					<summary>
						{@render glyph("M2 10h4l3-7 3 14 3-7h3")}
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
										<span class="index">#{i + 1}</span>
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
				<div class="missing-report">
					<a
						id="missing"
						class="correction"
						href={issueLink("missing-technology")}
						target="_blank"
						rel="external noopener noreferrer"
					>
						Report a missing technology on GitHub {@render glyph("M6 14 15 5M6 5h9v9")}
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
	<a href="./PRIVACY.txt" target="_blank" rel="external noopener noreferrer">Privacy</a>
</footer>
