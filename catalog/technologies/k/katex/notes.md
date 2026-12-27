# KaTeX

Checked 2026-12-20. [Upstream release artifact](https://cdn.jsdelivr.net/npm/katex@0.16.22/dist/katex.min.css) identifies the class or element vocabulary. Output can be prerendered on a server.

Markup and resource checks cannot establish a JS bundle import, active execution or a version.

No icon was verified.

## Development trial

Started 2026-12-20 23:10 UTC with 2/4 positives and 0/4 false positives. Inspected [version 0.19.1](https://cdn.jsdelivr.net/npm/katex@0.19.1/) in tools/evaluation/rendered. Compared local bundled rendering, exact jsDelivr and unpkg distribution paths, and passive requests after link removal. A CDN reference establishes asset evidence only. Timing entries can be evicted. Tested lookalike packages, unrelated hosts and query-only paths.

The disclosed misses indicate missing rules for CDN script delivery and local swap CSS with inline rendering. [Output modes](https://katex.org/docs/options) include single-format markup. Require internal structure because a wrapper alone can be a placeholder. Native MathML or an inline code example alone is ambiguous.

The first pass reached 4/4 fixed positives and 6/6 added positives. The second pass restricted swap CSS to root-relative links to avoid CDN overlap and added a misleading host control. Final false positives were 0/4 fixed and 0/9 added. Two comments activated the renderer probe and one uncorroborated stylesheet activated the filename check. Neither signal suffices alone. A copied script comment alongside matching local CSS could produce a probable finding. No fixed regressions, added failures or secondary findings. The browser tests used local Chromium with intercepted CDN paths. These development cases require independent evaluation.

## Inline presence, 27 December 2026

Both renderer calls name KaTeX without a stylesheet link. The old combination is redundant. A local swap filename alone remains supporting evidence.

[Development audit](../../../../docs/research/detection-effectiveness.md#inline-declaration-audit-27-december-2026), 18:40 UTC. One iteration took fixed matches from 10/10 to 10/10 with 0/4 control hits. Added cases matched 2/2.

## Declaration replay, 27 December 2026

The cdnjs KaTeX stylesheet can be declared by a CSS import. Require its exact versioned path. CSSOM cannot expose imports inside unreadable sheets. Generic math typography is ambiguous.

At 19:19 UTC on `b183301`, froze 12/12 positive matches and 0/4 control hits. One iteration retained those results, matched the added fixture and recovered the [disclosed declaration](../../../../docs/research/independent-validation.md#declaration-regression-results).

## Closing regression review, 27 December 2026

Verified [KaTeX on cdnjs](https://cdnjs.cloudflare.com/ajax/libs/KaTeX/0.16.11/katex.min.js) for 0.16.11 and 0.16.21. Classic, minified and module scripts and both regular CSS variants returned the expected content types. Both swap CSS variants returned 404 on this provider. A generic CDN host cannot identify the renderer.

At 22:08 UTC on `46320a7`, froze 13/13 positives and 0/4 control hits. One iteration retained the fixed decisions and matched 4/4 added cases. See the [closing replay](../../../../docs/research/independent-validation.md#closing-regression-results).
