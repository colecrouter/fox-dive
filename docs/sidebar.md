# Chromium side panel

Keep a snapshot visible while interacting with the page. The panel shares the popup’s categories, confidence labels and expanded evidence, with more space per row. It starts with an explicit scan and can follow navigation if you enable it.

## Try it

1. [Build Fox Dive](../README.md#build) and load `dist/extension` in `chrome://extensions`. If this folder is already loaded, click **Reload** on the extension card.
2. Open a web page and click Fox Dive in the toolbar. Choose **Side panel** beside the result count, then **Scan tab** for a snapshot or **Auto-rescan** to scan now and follow navigation. Both can request page scripts again.
3. Expand a technology, then interact with the page without navigating. The timestamp identifies the snapshot. Select **Rescan** to refresh it. Matching disclosures stay open on the same document. **Reload & scan** remains in the popup.
4. Navigate to a different subdomain with **Auto-rescan** on. The panel clears the report and pauses. Click Fox Dive in the toolbar to resume. Restricted pages still cannot be inspected.
5. Switch tabs. The report clears and Auto-rescan stays checked. Choose **Scan tab** to follow the new tab. If the panel asks for access, click Fox Dive in the toolbar.

## Access and lifecycle

The [Chromium configuration](../apps/extension/wxt.config.ts) declares [sidePanel](https://developer.chrome.com/docs/extensions/reference/api/sidePanel). It keeps [activeTab](https://developer.chrome.com/docs/extensions/develop/concepts/activeTab) and requests neither permanent site access nor the tabs permission. There is no background scanner or saved result history. The Firefox build omits the panel entry and permission.

The [panel session](../apps/extension/sidebar.mts) watches one tab in the panel’s window at a time. Switching tabs, moving or closing the tab, or hiding the panel stops watching that tab. Auto-rescan defaults to off and lasts only for the open panel. It never invokes Reload & scan.

Changing origins pauses automatic scans. When the popup opens, it sends only a tab ID. The panel checks that the watched tab is active in its window and that Chrome exposes its URL before resuming.

Within that origin, page loads, refreshes, history changes and hash routes beginning with `#/` or `#!/` clear stale results immediately. With Auto-rescan on, the panel waits for the tab to finish loading and for 450 ms without another navigation. It then checks the active tab ID, window, URL and origin again. A newer navigation cancels the old timer or scan. Turning off Auto-rescan cancels an automatic scan in progress. The final report must still match the main document ID and route.

Ordinary anchors such as `#section` do not trigger scans. A site using bare hashes as routes needs a manual rescan. Use **Rescan** for late-loading features and content changes without a URL change. The worker uses the browser’s HTTP cache and reuses its initialized engine. Each scan evaluates the scripts it acquires and the current page evidence together.

## Trial results

Run `vp run test:sidebar` to build and exercise the real panel using [local fixtures](../tests/sidebar.mts). After a build, `vp run --ignore-depends-on test:sidebar` repeats just the test. Chromium 161 on Linux was used for this trial.

- Opening a modal added Bootstrap evidence. The prior list remained visible until Rescan, then Bootstrap appeared alongside the previously expanded result.
- With Auto-rescan off, a history URL change and a reload cleared the report. With it on, three rapid route changes produced one scan, a reload and a hash route each triggered a scan, and a plain anchor produced none. Navigating during a stalled script request cleared early results, and a new scan completed on the new document.
- A second tab had no scan access until toolbar invocation. Returning to a previously granted tab allowed another explicit scan. Closing the active tab cleared its results. Auto-rescan started the first panel scan without a prior manual scan. On a subdomain, it stayed checked and waited for a fresh toolbar grant before resuming.

A future handoff from the popup would need to bind the report to the same window, tab and document without persisting it. Minimum Chromium version, multiple windows and private browsing still need separate validation.

## Script reuse experiment

The HTTP cache can save downloads. The worker still parses acquired JavaScript on each scan. A local Node 26.15 experiment used the production WASM engine and catalogue, the installed Acorn and Svelte compiler bundles (1,157,426 bytes together), and one small changing script. After one warm-up, the median of 12 passes was 146 ms for ordinary inspection and 6.5 ms for a trial that keyed each script’s parser output and votes by SHA-256 of its content. The trial included hashing and reapplying the evidence to the current page. It excluded discovery, network requests and the UI.

A second replay alternated the Redux Toolkit fixture from the [smoke test](../tests/smoke.mts) with an empty signal and reversed script order. Both paths returned identical findings, including updated file indices and disappearance of the match.

This high-reuse case is a reason to measure real navigation traces. No analysis cache ships in the panel. A follow-up should measure hit rates, memory use and end-to-end latency, bound retention to the panel session and test changed content at the same URL.
