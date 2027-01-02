# Fox Dive

A Manifest V3 extension for on-demand, local JavaScript and page technology detection.

Install Fox Dive on desktop Firefox 153 or newer from [Firefox Add-ons](https://addons.mozilla.org/en-US/firefox/addon/fox-dive/). For development, see [Load a local build](../../docs/firefox.md#load-a-local-build). Firefox may ask for site access on **Deep dive**. Fox Dive releases access it requested after inspecting the page. If Firefox also clears activeTab, reopen the popup to scan again.

For the [Chromium side panel](../../docs/sidebar.md), choose **Side panel** beside the result count in the popup, then **Scan tab** for a snapshot or **Auto-rescan** to scan immediately and follow navigation. After an origin change, click Fox Dive in the toolbar to resume. This choice lasts only for the current panel session. Firefox keeps the popup only.

## Install and try it in Chromium

1. Open `chrome://extensions` and enable **Developer mode**.
2. Select **Load unpacked** and choose the root **dist/extension** folder. If using an extension ZIP, extract it first and choose the folder containing manifest.json.
3. On a regular HTTP or HTTPS tab, click **Fox Dive** in the Extensions menu. Keep the popup open during the scan.
4. Expand a finding to see the evidence and contributing scripts. Expand **Scan details** to check timings, coverage and skipped files. Select the skipped-script count to jump directly to **Scan details**. If a feature loads after an interaction, open it and use **Rescan** to check the current page without reloading.

Long hostnames show both ends of the address. Click the shortened hostname or focus it and press Space to reveal the full host and port. The page path is omitted.

**Early results** show page matches while the worker waits for scripts or engine startup. These can change as code evidence arrives. The final report replaces the preview and includes skipped files and timings. Scans that finish acquisition and startup within 300 ms skip the preview.

**Rescan** keeps the previous list labeled while checking the same document. Matching rows stay expanded. A reload clears the list immediately. Each scan collects evidence again, and only the final report includes scan details.

Ordinary scans use activeTab and scripting. The extension declares webRequest at install time. Only **Deep dive** listens for selected document response headers. Save work first because this reloads the tab. Keep the popup open. See [network evidence](../../docs/network-evidence.md). It has no always-on content script, permanent host access, analytics or saved scan history. The popup owns a dedicated worker. Closing the popup ends its scan and discards its report.

If a page dialog closes the popup during a reload, dismiss it and reopen Fox Dive. The new scan runs without response headers. A [short-lived retry hint](../../docs/network-evidence.md) uses the tab ID and expiry in local storage. Only another explicit click can reload the page again.

The popup uses compact rows. The side panel gives results more room. Both respect the system’s reduced-motion preference through CSS. **Report bug** in the footer opens GitHub with the extension version.

Results share one scrolling area with a heading and count for each populated category. Technologies appear alphabetically under their first catalogue layer, with libraries in a final section of their own. Each detected package retains its own confidence. For example, Redux Toolkit can appear without Redux. Shared code appears under its recognizable name, such as Lodash. When a confirmed package already has that name, the popup shows its row once. The engine retains both findings for diagnostics.

## Development

Run `vp run typecheck` from the workspace root to generate the catalogue and WXT declarations and check both projects. The extension uses TypeScript’s bundler resolver because WXT’s browser types import a directory. The workspace’s NodeNext resolver cannot resolve that declaration. The [browser type checks](browser-types.test.mts) catch a silent fallback to `any`. WXT prepares the default Chromium entrypoints, and the extension TypeScript project also checks the Firefox background script.

After [workspace setup](../../README.md#build), run `vp run dev` from the repository root. It prepares the catalogue, the production fingerprint index and WASM, then starts WXT. In a Chromium development profile, disable any other Fox Dive copy and load `dist/extension-dev` unpacked. Keep WXT running. Open the popup on a regular site to see Svelte and CSS edits immediately. Restart the command after changing generated catalogue inputs or Rust code.

The development manifest adds tabs, localhost access and a background worker for reloads. Distribute only the release ZIP produced by `vp run build`. Its manifest is checked against the [release contract](../../tests/extension-manifest.json).

WXT uses the workspace Vite+ installation. The root linkedom override selects htmlparser2 11 for the patched domutils dependency. Recheck the override on WXT upgrades.

## What the labels mean

- **Confirmed** means an identifying page signature matched or the fingerprint threshold was met (normally two distinct base votes or eight expanded hashes). Variants of the same reviewed function count as one base vote across files. This evidence cannot prove authorship or execution. For example, [shared chart helpers](../../docs/research/catalog-validation.md#additional-names-on-the-chart-pages) once caused two libraries to be reported on pages that used neither.
- **Likely** means an indirect clue, structural heuristic or framework implication matched without direct evidence. RxJS, Effect, Zustand and Redux Toolkit use lexical binding checks. Solid has a weaker memo wrapper hint requiring at least eight signals hashes in the same file.
- **Possible** means an explicitly accepted combination of supporting clues. Repeating a class or seeing a script twice never increases confidence.

Confidence applies to the displayed identity. A resource path can identify a package even if the browser received an error. The skipped scripts list describes a separate attempt by the extension to read the file. For example, eight distinct base fingerprints can confirm @solidjs/signals without identifying Solid. A confirmed Lodash match can come from several related distributions. The engine preserves match strength separately from its runtime and family labels.

An isolated weak hint such as a Svelte-style class stays out of the popup. The engine retains Review for diagnostic use. Confidence describes identification, without implying active use or a calibrated probability.

Open Graph, Priority Hints and Shopify cart markup appear under **Implementation details** as **Observed**. They do not count toward the stack total. Observations describe markup and do not verify checkout behavior or metadata completeness.

The [catalog](../../catalog/README.md) stores optional labels, official websites, descriptions and local icon paths separately from detection. Expand a result to see its function tags, official link and description where available. Tags describe what the technology is for. The evidence below explains the match, with script numbers that correspond to the file list in **Scan details**. The popup uses bundled technology icons and category outlines for missing or unreadable artwork. [Font Awesome and Simple Icons credits](public/ICON-CREDITS.txt) ship in the extension ZIP. No third-party icons are fetched.

The extension uses the same production JavaScript index as the CLI alongside [page rules](../../catalog/README.md). A separate on-demand check in the page’s own JavaScript environment looks for framework bindings and returns boolean flags. The analyzer does not evaluate downloaded scripts, inspect source maps or infer versions.

## Acquisition and limitations

The isolated script reads executable inline script text and collects script URLs from the main document and script-initiated Resource Timing entries. This can include previously loaded lazy chunks. Entries lost from the timing buffer, other frames, worker code, unrequested routes and generated code may be missed.

**Partial stylesheet coverage** means a sheet was unreadable, a CSS limit was reached or an import could not be followed. The scan can read accessible imports and open shadow styles, including adopted sheets. Closed shadow trees stay outside the scan. **Runtime checks sampled** means the scan tested a selection of elements on a large document. A missed mount can still supply page or script evidence.

HTTP script URLs still contribute page evidence, but the worker skips their bodies. External HTTPS scripts may be **requested again** from their original URLs, including query parameters. Requests prefer cached responses, omit credentials and referrers and reject redirects. The bytes can differ from those the page ran. Cross-origin responses generally need CORS permission. Query strings and fragments are omitted from displayed names. No source or findings are sent to an analysis service.

Limits are 300 entries, 2 Mi UTF-16 code units of inline text, 12 MiB per external response and 32 MiB of total body data. Six fetches can run at once with a six-second per-request and fifteen-second overall acquisition deadline. A worker timeout stops scans after thirty seconds. Restricted tabs and unsupported URLs cannot be analyzed. Bad scripts are skipped individually.

### Reading scan timings

- **Acquisition** includes tab discovery, page probes and script reads. On **Deep dive** it also includes time waiting for navigation.
- **Analysis** measures the engine call after the worker has both the scripts and the initialized parser.
- **Total** measures elapsed time from the start of the scan until the popup receives the report. It includes worker startup and messaging. Engine initialization overlaps script downloads, so acquisition and analysis may add up to less than the total.

When comparing scans, record whether the popup was already open and whether the scan included navigation. A rescan can reuse the worker and initialized engine.

## Rebuild and test

Run `vp run verify` from the [repository root](../../README.md). The [archived browser lab](https://github.com/colecrouter/fox-dive/blob/95b135d2c3d8fe41080fbb323b7e5ab4eece9ce3/labs/extension/README.md) covered lazy imports, malformed scripts and cross-origin acquisition.
