# Fox Dive

A Chromium Manifest V3 prototype for on-demand, local JavaScript and page technology detection.

## Install and try it

1. Open `chrome://extensions` and enable **Developer mode**.
2. Select **Load unpacked** and choose this directory's **unpacked** folder. If using fox-dive.zip, extract it first and choose the folder containing manifest.json.
3. On a regular HTTP or HTTPS tab, click **Fox Dive** in the Extensions menu. Keep the popup open during the scan.
4. Expand a finding to see the evidence and contributing scripts. Expand the script count to check coverage and skipped files. After opening a lazy route, click the extension again or use **Rescan**.

The prototype requests only activeTab and scripting. It has no always-on content script, permanent host access, analytics or saved scan history. The popup owns a dedicated worker. Closing the popup ends the scan and discards its state.

## What the labels mean

- **Confirmed match** means a distinctive page signature matched or the fingerprint threshold was met (two distinct base hashes or eight expanded hashes). A single function can contribute to both tiers. Duplicates across files count once in each tier. This evidence cannot prove authorship or execution.
- **Probable** means an indirect clue, structural heuristic or framework implication matched without direct evidence. RxJS, Effect, Zustand and Redux Toolkit use lexical binding checks. Solid has a weaker memo wrapper hint requiring at least eight signals hashes in the same file.
- **Runtime only** identifies @solidjs/signals independently. Direct runtime consumers need no Solid framework import.
- **Review** flags a weak hint such as an isolated Svelte-style class.

Open Graph, Priority Hints and Shopify cart markup appear under **Implementation details** as **Observed**. They do not count toward the stack total. Observations describe markup and do not verify checkout behavior or metadata completeness.

The [technology directory](../packages/technologies/index.mjs) stores optional labels, official websites, descriptions and local icon paths separately from detection. The popup shows supplied links and descriptions. Icons are reserved for future use. No third-party icons are fetched.

The eleven compact bundle targets are Angular, Effect, jQuery, MobX, TanStack Query, Redux Toolkit, RxJS, Solid, Svelte, Vue and Zustand. Both builds also use [page rules](../frameworks/README.md). A separate on-demand check in the page’s own JavaScript environment looks for framework bindings and returns boolean flags. The analyzer does not evaluate downloaded scripts, inspect source maps or infer versions.

## Acquisition and limitations

The isolated script reads executable inline script text and collects script URLs from the main document and script-initiated Resource Timing entries. This can include previously loaded lazy chunks. Entries lost from the timing buffer, other frames, worker code, unrequested routes and generated code may be missed.

External scripts may be **requested again** from their original URLs, including query parameters. Requests prefer cached responses, omit credentials and referrers and reject redirects. The bytes can differ from those the page ran. Cross-origin responses generally need CORS permission. Query strings and fragments are omitted from displayed names. No source or findings are sent to an analysis service.

Limits are 300 entries, 2 Mi UTF-16 code units of inline text, 12 MiB per external response and 32 MiB of total body data. Six fetches can run at once with a six-second per-request and fifteen-second overall acquisition deadline. A worker timeout stops scans after thirty seconds. Restricted tabs and unsupported URLs cannot be analyzed. Bad scripts are skipped individually.

Acquisition includes tab discovery and script reads. The worker initializes the engine concurrently. Total includes worker startup, initialization and messaging, so the displayed parts need not add up to total.

## Rebuild and test

Use Node 24 and zip from the sandbox root. With the prepared native artifacts, run `npm run extension`, then reload the unpacked extension. The input WASM and databases come from the [native experiment](../native/README.md). Follow its setup for a clean rebuild and the full test corpus.

Run `npm run test:extension` to build, run 24 unit tests, compare all 330 previous cases and exercise the actual toolbar popup on loopback pages in isolated Chromium. The test uses Chromium's DevTools extension action command and checks lazy imports, cross-origin responses with and without CORS, inline code, malformed scripts, evidence, hidden query strings and an empty page. Test browser flags are unnecessary for normal use.
