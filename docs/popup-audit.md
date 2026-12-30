# Phase 10.1 — Popup and scan experience

**Keep the current popup.** All five technologies in the store example fit with their confidence labels and Scan details. The first improvements should help people identify the site, read a result near the bottom and decide what to do after an incomplete scan. Keep the illustration, category order, separate package entries and plain-language confidence labels.

This is an inspection of Fox Dive 0.2.0 at `ce86031` on Linux, December 26, 2026. It measures the interface and records design judgments. We did not run a user study or measure detector accuracy. No scan behavior changed.

## Phase 10.2 results

The findings below describe the original popup. The Phase 10.2 follow-up used the same local fixture and packaged Chromium popup on Linux. These are layout checks and catalogue counts. No user study or accuracy trial was conducted.

- **Site identity.** Short hosts stay on one line. A host wider than the available space uses two lines within the toolbar. Click it or press Space to reveal a selectable full host and port. The [toolbar test](../tests/smoke.mts) uses two local fixtures ending in `demo.example:8443` and `test.example:8443` behind the same long prefix. Both kept the popup 396 px wide.
- **Results.** Expanded articles show function tags, available links and descriptions, match reasons and numbered references to Scan details. Technology, implementation and scan disclosures share a transition. The scroll area follows a newly opened disclosure while leaving the toolbar in place.
- **Guidance.** A zero count includes pages with implementation observations only. Empty results explain missing scripts, suggest rescanning after opening a feature, or point to skipped files. The reload hint explains response headers and saving work. The skipped-script count opens Scan details and moves focus to its summary, including when other detections succeeded.
- **Interaction checks.** In Chromium 161, open the first and last result by mouse and Space, at both densities, with Settings open and closed. Repeat with reduced motion. In all 32 combinations the summary kept focus, its center remained unobscured and the expanded content fit in the report. With 24 cloned library rows added, six rows fit at default density and nine in compact at the top of the list. Tabbing through the compact list reached all 29 results and Scan details. Forcing a broken Bootstrap image produced the frontend outline without moving the row.
- **Artwork.** Of 177 production entries, branded icons rose from 25 to 84 and websites from 94 to 163. Among 98 libraries the counts rose from 6 to 30 and 28 to 96 respectively. jQuery and Google Analytics now have logos. Google Font API, cdnjs and JSZip still use outlines. Remaining artwork and links are ongoing catalogue work.

The icon pass increased distinct files from 22 to 81 and raw artwork from 26,076 to 88,936 bytes. At the same popup revision, the Chromium ZIP grew by 45,854 bytes before optimization. SVGO saved 5,529 bytes after credit updates, leaving a net increase of 40,325 bytes. The [importer](../catalog/README.md) preserves attribution comments and records changes in the [packaged credits](../apps/extension/public/ICON-CREDITS.txt). The average stays below 1.5 KiB and every icon is below 5 KiB.

## Original 10.1 findings

### 1. Keep the site identifiable

The toolbar gives the host 178 CSS pixels in the test environment. `demo.example` needed 121. `preview-1234567890.checkout.staging.demo.example` needed 445 and displayed as `preview-123456789…`. Two deployments with that prefix can look identical. The full text exists in the DOM but the [host element](../apps/extension/Popup.svelte) offers no way to reveal it visually.

Try preserving both ends of long hosts and making the full hostname available on pointer and keyboard interaction. Keep short hosts on one line. Test two hosts that differ only near the end and include a nonstandard port. Both must be distinguishable without widening the popup.

### 2. Make expanded results readable in place

With default rows, expanding Redux Toolkit in the fifth position grew the popup from 554 to its 590 px cap. The results viewport ended at y=554, the official link ended at y=566 and the disclosure ended at y=579. The list stayed at scroll position zero. The link is reachable by scrolling, but the last visible text gives little indication that more follows.

When a person opens a row, scroll the results area only as far as necessary to reveal its contents. Keep the summary visible below the sticky heading if the disclosure is taller than the available space. Preserve focus and respect reduced motion. Avoid moving the list when previews settle or results refresh in the background. Check the first and last row with Settings open and closed, using both keyboard and pointer.

### 3. Explain the next action where it matters

The refresh icon has a Rescan label and tooltip. **Reload & scan** has the more prominent text label, but the explanation about headers and unsaved work lives in Settings and a tooltip. A user looking for a library loaded by a recent interaction should try Rescan first. Reload can reset that interaction.

Try a short contextual hint on empty or incomplete results. Keep the cost of reload and its benefit clear before navigation. Avoid a permanent instructions panel. The [controlled header trial](scan-performance.md#what-reload-adds) supports keeping reload available. It does not estimate how often reload helps on ordinary websites.

| Fixture | Current result | Direction |
| --- | --- | --- |
| Static paragraph | No scripts found | Lead with the lookup outcome. Markup was inspected too. |
| Inline `void 0` | No matches | Keep the suggestion to try a feature and rescan. |
| Open Graph metadata only | No stack matches, Implementation details (1) | Use consistent technology wording and keep observations separate. |
| One unavailable script | No readable scripts · 1 skipped | Keep the reference to Scan details and name what was skipped. |
| Bootstrap markup and the same unavailable script | 1 technology · 1 skipped | Keep Bootstrap visible. Try “1 script skipped” to distinguish files from technologies. |

The current hint mentions Scan details in text. Test whether making that reference actionable helps. Keep evidence, file names and timing out of collapsed technology rows. For [detection feedback](../README.md#report-a-detection-issue), distinguish a missing match from an incorrect one and let users review what they share. No automatic report submission.

### 4. Prioritize recognizable icons

The [store fixture](../tools/store.mts) deliberately requires artwork for all five results. The production catalogue supplies icons for 25 of 177 entries, including 6 of 98 libraries. The other 152 use category outlines. The 22 distinct files total 26,076 bytes before ZIP compression. Catalogue counts say nothing about how often visitors see an icon.

For a starting shortlist, count each name once per route in the first cold pass of the [archived 14-route replay](../tools/evaluation/deployments/benchmark/pages.json). Google Font API appeared on five routes, jQuery on four, Google Analytics and cdnjs on three each, and JSZip on two. All five currently use fallbacks. Review these first for recognizable artwork, attribution and legibility at 20 px. Keep a fallback if the available mark is misleading or unsuitable. This small historical sample guides ordering only.

Compare the same mixed list before and after adding artwork. Record distinct files, covered IDs, asset bytes and the compressed ZIP delta. Keep artwork local and retain source credits. Include a fallback in the design review even when all the store examples have logos.

## What worked and how to repeat the audit

1. Run `vp run build` and `vp exec node tests/smoke.mts` after [workspace setup](../README.md#build). The [toolbar smoke test](../tests/smoke.mts) passed, including the optional header scan, interrupted reload recovery, early results, skipped scripts, rescan, keyboard Settings and reduced motion. The stalled-script run showed an early page match after 339 ms. This is one observation, not a timing target.
2. Use the [store generator’s local fixture](../tools/store.mts) and [toolbar helper](../tests/toolbar.mts) with a fresh profile. The audit used Chromium 161.0.8219.4 with the packaged extension, including a headed run on a 1600 × 1000 virtual desktop. Repeat with the long hostname above. Wait for animations to settle. Measure the body, host and `#content` rectangles and each technology summary. Count a row only if both edges fit inside the scroll area.
3. At 396 px wide, the default five-row layout used 554 px of height and compact used 514. Settings reduced the number of fully visible rows from five to four at default density. Expanding Svelte and rescanning the same document preserved the disclosure. Expand Redux Toolkit separately from a fresh collapsed list to reproduce the link issue.
4. For layout stress only, append 24 clones of the first library disclosure to the last category, following the smoke test. The 29-row list showed six complete rows by default and eight in compact mode with no horizontal overflow. Starting at Settings, Tab reached all 29 summaries and Scan details without a sticky heading covering the focused row’s center. The clones do not represent extra detections. Use a fresh popup for the next checks.
5. For the status cases above, replace the demo document contents, remove the fixture’s Popper global and rescan between cases. Use `<meta property="og:title" content="Trail">` for the observation and an inert script element pointing at `http://example.invalid/a.js` for the unavailable input. Add `<section data-bs-toggle="modal"></section>` for the partial match. No external site is needed.
6. For Firefox, this audit uses the [existing Firefox 162 trials](firefox.md) and the current recovery UI. A denied prompt preserves the report. After a temporary grant is revoked, the popup may require reopening. Keep [issue #1](https://github.com/colecrouter/fox-dive/issues/1) separate from visual polish.

## Sidebar decision for 10.3

The strongest reason to try a sidebar is continuity. Opening a lazy feature usually dismisses the popup, so the person loses the original list before checking what changed. Test opening a feature, explicitly rescanning, then switching tabs and navigating. Compare the effort with reopening the popup. Keep each result tied to its original tab and document, clearly mark stale results, and clear them when necessary. Preserve on-demand scanning. A longer list alone does not justify another surface.
