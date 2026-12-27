# Ace

Checked 2026-12-20. [Upstream release artifact](https://cdn.jsdelivr.net/npm/ace-builds@1.39.0/src/ace.js) identifies the class or element vocabulary. Checks the attached renderer hierarchy. A source block styled as an Ace preview is insufficient.

Popup icon fallback. The 16 px favicon blurs at 20 px. Its cloud silhouette loses the lettering that distinguishes Ace from Cloud9. [Source](https://github.com/ajaxorg/ace/blob/2e1b35190636654b14b089383e031ff3f065369b/doc/site/images/favicon.ico).

## Development trial

Started 2026-12-20 23:10 UTC with 2/4 positives and 0/4 false positives. One iteration with Chromium reached 3/4 fixed positives and 0/4 fixed false positives. Added 4/4 positives and 0/8 false positives. No regressions, control signals, secondary findings or new failures. These are development cases only.

The [ace-builds package](https://www.npmjs.com/package/ace-builds) ships four src variants with ace.js. Chromium mounted 1.45.2 from the minified no-conflict build with a hidden gutter and read-only content. Ace Admin navigation and static highlighted lines do not establish editor use. A missing rule for root-relative ace-builds scripts accounted for one fixed miss. Exact distribution paths now give Probable because a site can reuse those filenames. Paths with query strings or arbitrary local prefixes still fall outside this selector.

The remaining legacy-positive-2 is ambiguous attribution. Inline ace.edit text also occurs in comments and an unrelated object can implement edit. Reliable recovery needs binding-aware analysis or an observed mount.

Package CDN checks restrict jsDelivr and unpkg to listed files. Synthetic timing covers a removed loader and rejects a fetch, a lookalike hostname and an example file. Neither declared URLs nor timing prove successful execution. Evicted requests, renamed bundles without a visible editor and shadow roots can escape detection. See research.json for runtime, stylesheet and bundle limitations.

## Inline presence, 27 December 2026

Tested the factory with an element ID and a container variable. An unqualified edit method is generic. Literal matching can also find ace.edit at the end of a longer property path.

[Development audit](../../../../docs/research/detection-effectiveness.md#inline-declaration-audit-27-december-2026), 18:40 UTC. One iteration took fixed matches from 7/8 to 8/8 with 0/3 control hits. Added cases matched 1/1.

## Declaration replay, 27 December 2026

The cdnjs distribution uses ace rather than the npm name ace-builds. A typed script preload declares the editor. A shared CDN host and separate mode files cannot establish the core script.

At 19:19 UTC on `b183301`, froze 9/9 positive matches and 0/3 control hits. One iteration retained those results, matched the added fixture and recovered the [disclosed declaration](../../../../docs/research/independent-validation.md#declaration-regression-results).

## Closing regression review, 27 December 2026

Verified [Ace on cdnjs](https://cdnjs.cloudflare.com/ajax/libs/ace/1.44.0/ace.js) for 1.36.2 and 1.44.0. Both ace.js and ace.min.js returned JavaScript. Match exact core paths including typed preloads. A CDN host, theme or mode alone cannot identify the editor.

At 22:08 UTC on `46320a7`, froze 10/10 positives and 0/3 control hits. One iteration retained the fixed decisions and matched 1/1 added cases. See the [closing replay](../../../../docs/research/independent-validation.md#closing-regression-results).
