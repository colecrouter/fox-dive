# Quill

Checked 2026-12-20. [Upstream release artifact](https://cdn.jsdelivr.net/npm/quill@2.0.3/dist/quill.core.css) identifies the class or element vocabulary. Read-only Quill instances may set contenteditable to false. Static HTML exports without the attribute are skipped.

## Development trial

Started 2026-12-20 23:10 UTC with 2/4 positives and 0/4 false positives. One iteration with Chromium reached 3/4 fixed positives and 0/4 fixed false positives. Added 4/4 positives and 0/8 false positives. No regressions, control signals, secondary findings or new failures. These are development cases only.

The [quickstart](https://quilljs.com/docs/quickstart) pairs the script with Snow CSS. Chromium mounted the read-only Bubble variant of 2.0.3, and a separate Snow stylesheet fixture covers 1.3.7. The CDN rule covers full and core scripts plus the core and theme styles. A theme alone establishes a Quill asset reference even if used only to display exported prose. An isolated ql-editor class remains insufficient.

A missing CDN rule accounted for the script miss. The remaining legacy-positive-2 is ambiguous attribution. Text matching new Quill also catches comments and cannot resolve a local constructor. Reliable recovery needs binding-aware analysis or an observed mount.

Package CDN checks restrict jsDelivr and unpkg to listed files. Synthetic timing covers a removed loader and rejects a fetch, a lookalike hostname and an example file. Neither declared URLs nor timing prove successful execution. Evicted requests, renamed bundles without a visible editor and shadow roots can escape detection. See research.json for runtime, stylesheet and bundle limitations.

## Popup icon

[Project artwork](https://github.com/slab/quill/blob/539cbffd0a13b18e9c65eb84dd35e6596e403158/packages/quill/src/assets/favicon.png) from the upstream repository under its [BSD-3-Clause license](https://github.com/slab/quill/blob/539cbffd0a13b18e9c65eb84dd35e6596e403158/LICENSE). Copyright (c) 2017-2024, Slab · Copyright (c) 2014, Jason Chen · Copyright (c) 2013, salesforce.com. Original PNG unchanged. The [packaged credits](../../../../apps/extension/public/ICON-CREDITS.txt) include the full notice.

## Inline presence, 27 December 2026

The constructor survives switching from a selector and theme to a container reference. Neither the theme name nor an editable element identifies Quill on its own.

[Development audit](../../../../docs/research/detection-effectiveness.md#inline-declaration-audit-27-december-2026), 18:40 UTC. One iteration took fixed matches from 7/8 to 8/8 with 0/4 control hits. Added cases matched 1/1.

## Declaration replay, 27 December 2026

The publisher serves Quill 1.3.7 separately from npm CDNs. Match the versioned minified editor path. A generic quill filename on an arbitrary host is insufficient.

At 19:19 UTC on `b183301`, froze 9/9 positive matches and 0/4 control hits. One iteration retained those results, matched the added fixture and recovered the [disclosed declaration](../../../../docs/research/independent-validation.md#declaration-regression-results).

## Closing regression review, 27 December 2026

Verified the [Quill publisher CDN](https://cdn.quilljs.com/1.3.6/quill.snow.css) for 1.3.6 and 1.3.7. The full, minified and core scripts and core, Snow and Bubble styles redirect to jsDelivr. Match the declared publisher URL as well as package paths. Theme filenames on unrelated hosts are ambiguous. A stylesheet does not establish editor activation.

At 22:08 UTC on `46320a7`, froze 10/10 positives and 0/4 control hits. One iteration retained the fixed decisions and matched 6/6 added cases. See the [closing replay](../../../../docs/research/independent-validation.md#closing-regression-results).
