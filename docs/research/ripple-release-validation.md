# Ripple 0.3–0.5 import map replay

**Two recoveries, one miss.** The candidate recognized both top-level `imports.ripple` declarations at Probable. Only the [DOM key](../../catalog/technologies/r/ripple/dom.json) `rippleRuntimeMap` fired. Omitting it removed both findings. Neither revision reported a secondary product or activated a control. The declaration establishes presence only.

| Original local application and published entry                                                                                    | Binding   | Baseline | Candidate | Entry SHA-256 prefix |
| --------------------------------------------------------------------------------------------------------------------------------- | --------- | -------- | --------- | -------------------- |
| [Ripple 0.3.78](https://unpkg.com/ripple@0.3.78/src/runtime/index-client.js) mounted a stock count from props                     | Top level | Miss     | Probable  | `8c0703246d8a`       |
| [Ripple 0.4.3](https://cdn.jsdelivr.net/npm/ripple@0.4.3/src/runtime/index-client.js) dynamically imported and mounted tide times | Scoped    | Miss     | Miss      | `a8d9efc45db1`       |
| [Ripple 0.5.6](https://cdn.jsdelivr.net/npm/ripple@0.5.6/src/runtime/index-client.js) mounted an item count on click              | Top level | Miss     | Probable  | `4403693cec7c`       |
| [Material Components 14.0.0](https://cdn.jsdelivr.net/npm/@material/ripple@14.0.0/index.js) initialized unbounded ink             | Top level | Clear    | Clear     | `2f980533602d`       |
| [material-ripple-effects 2.0.1](https://unpkg.com/material-ripple-effects@2.0.1/ripple.js) created a circle on mouseup            | Scoped    | Clear    | Clear     | `63fd74a7bc25`       |

## Independence and decision

All five pages used the bare specifier `ripple`. No raw HTML, trimmed HTML, scoring signature or target URL matched the 2,526 development inputs or 15 [previous cases](ripple-validation.md). The three framework files differ from the [development](../../tools/evaluation/fixtures/development/observations.json) and earlier validation files, including across CDNs. They exercise familiar path patterns on distinct releases.

By delivery route, hits rose from 0/3 to 2/3 with 0/2 control hits. The raw Material entry differs from the earlier local bundle, esm.sh wrapper and jsDelivr `+esm`, but repeats the same package release. Excluding it leaves 0/1 control hits and **inconclusive independent coverage** for the top-level check. The remaining control and missed positive use `scopes["./"]`, which the [collector](../../packages/browser/discover.mts) skips. Test scope resolution separately and freeze a fresh top-level neighbor before certifying the claim.

After seeing the rule, I also bound [ripplet.js 1.1.0](https://unpkg.com/ripplet.js@1.1.0/es/ripplet.js) at the top level. A pointer press created the effect. Both revisions stayed clear. This stress test is outside the frozen counts.

## Reproduction

I built independent examples using the [framework](https://github.com/Ripple-TS/ripple) package’s browser export and mapped its dependencies. All linked entries returned HTTP 200 and matched integrity-checked npm files. Isolated Chromium 161.0.8219.4 served only local copies. Two preliminary reactive collection examples failed with `scope_orphan` and were excluded before freezing. The working apps used ordinary collections. No simulations entered scoring.

I froze labels and provenance on 28 December 2026 at 06:43:57 UTC before inspecting rules or results. Manifest SHA-256 was `362590b52fe401328d4381367d045eb698f1df0136db5d110b1d0475c4868bf0`.

Node 26.15.0 compiled isolated copies of `981d491` and the candidate. The final collector SHA-256 began `6df0b2742835`. Development plans were `d5350ee552b99cd6` and `6a14110047f11acf`. Production plans were `fb933f457193507a` and `13c41d0afac0a6df`. The [page scorer](../../tools/evaluation/score.mts) used only initial HTML. All signatures paired, and inert Chromium and JSDOM 31.3.0 agreed on both plans. Focused development results separately rose from 3/4 to 5/5 positives with control hits of 0/2 and 0/3.
