# CodeMirror

Checked 2026-12-20. [Upstream release artifact](https://cdn.jsdelivr.net/npm/@codemirror/view@6.36.5/dist/index.js) identifies the class or element vocabulary. The original selector targets the CodeMirror 6 view.

[Icon candidate](https://codemirror.net/style/logo.svg) from the project site. Review rights before redistribution.

## Development trial

Started 2026-12-20 23:10 UTC with 2/4 positives and 0/4 false positives. One iteration with Chromium reached 4/4 fixed positives and 0/4 fixed false positives. Added 5/5 positives and 0/8 false positives. No regressions, control signals, secondary findings or new failures. These are development cases only.

[Classic CSS](https://cdn.jsdelivr.net/npm/codemirror@5.65.16/lib/codemirror.css) names the scrolling line hierarchy. The [modern view](https://codemirror.net/examples/styling/) uses a distinct content surface. Chromium mounted @codemirror/view 6.44.3 with editing disabled and wrapping enabled. Classic coverage uses markup and distribution paths only. Isolated line classes and commented API calls can represent examples.

Both fixed misses were missing rules. Added the classic hierarchy and exact root-relative classic script paths. Local filenames give Probable because they can be reused, and query strings or arbitrary local prefixes are uncovered. CDN rules also recognize the codemirror package and scoped view entry point. No fixed misses remain.

Package CDN checks restrict jsDelivr and unpkg to listed files. Synthetic timing covers a removed loader and rejects a fetch, a lookalike hostname and an example file. Neither declared URLs nor timing prove successful execution. Evicted requests, renamed bundles without a visible editor and shadow roots can escape detection. See research.json for runtime, stylesheet and bundle limitations.

## Popup icon

[Simple Icons 16.41.0](https://github.com/simple-icons/simple-icons/blob/16.41.0/icons/codemirror.svg), CC0 1.0. Brand trademarks belong to their respective owners. Path optimized with SVGO.
