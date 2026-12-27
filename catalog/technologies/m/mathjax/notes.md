# MathJax

Checked 2026-12-20. [Upstream release artifact](https://cdn.jsdelivr.net/npm/mathjax-full@3.2.2/js/output/chtml.js) identifies the class or element vocabulary. Also checks the [SVG renderer](https://cdn.jsdelivr.net/npm/mathjax-full@3.2.2/js/output/svg.js). MathJax 2 output is outside this rule. Server-rendered output can match.

This check inspects main-document markup. It cannot establish a JS bundle import, active execution or a version.

Popup icon fallback. The supplied badge requires a link to the project home page. The popup icon opens no such link. [Source](https://docs.mathjax.org/en/stable/misc/badges.html).

## Phase 4.6, 2026-12-21

Started 20:09 UTC. Fixed 3/5 positives and 0/4 control matches. Compare v4 root and v3 es5 distributors with KaTeX and unowned local filenames. https://docs.mathjax.org/en/latest/web/start.html Existing component structures support rendered installations.

One iteration. On fixed inputs, 4/5 positives and 0/4 controls matched. On added inputs, 3/3 positives and 0/4 controls matched. No secondary matches. The remaining fixed miss has ambiguous attribution. An unowned ES5 filename can be copied. An intercepted browser load still matched after element removal. Timing buffer eviction can hide this evidence.

## v2 renderer and loader trial, 2026-12-26

Started 06:24:34 UTC at `fc173a1dfd0428b7bd09b0d9ad0cc2575983982f`. The frozen development set matched 7/8 fixed positives and 0/8 fixed controls. With the six new positives and ten new controls, the old detector found 0/6 and 0/10 respectively. The six added misses were missing rules. The existing miss was a generic local v3 `/static/es5/tex-chtml.js` reference with ambiguous attribution.

Installed `mathjax@2.7.9` with `npm install --prefix ./packages --ignore-scripts --no-audit --no-fund --save-exact mathjax@2.7.9` in scratch. Chromium 161.0.8219.4 loaded the package from loopback. The harness waited for the documented CommonHTML, HTML-CSS and SVG configurations and a completed `MathJax.Hub.Queue`, verified each jax's renderer and removed the loader. Each result had the generated `MathJax-Element-…-Frame` ID and a distinct renderer child. The initialized cases gained `MathJax.Hub.Queue`. The configuration-only control already owned a `MathJax` object. Raw math text, a preview placeholder and unrelated SVG are too weak. No external requests were needed. [Output formats](https://docs.mathjax.org/en/v2.7/output.html), [Combined configurations](https://docs.mathjax.org/en/v2.7/config-files.html)

Downloaded the 2.7.9 `MathJax.js` loaders from cdnjs, jsDelivr and unpkg. All three matched the npm file byte-for-byte. Replaying the actual cdnjs bytes in Chromium left a `script` timing entry after loader removal. Fetching the same URL left a `fetch` entry. [v2 loader documentation](https://docs.mathjax.org/en/v2.7/configuration.html), [npm release](https://www.npmjs.com/package/mathjax/v/2.7.9), [cdnjs release](https://cdnjs.com/libraries/mathjax/2.7.9)

One iteration added three frame checks, the exact legacy npm asset and one combined cdnjs reference and timing check. The draft uses hand-authored markup fixtures and replays the two observed initiators. The live render cases each gave the corresponding frame as the first reason. The removed loader gave its exact cdnjs reason from timing alone. All four live positives went from unseen to Probable. All four live controls stayed clear with no secondary hits. In static inputs the generic cdnjs and jsDelivr findings also appeared on same-host references, including wrong-path and wrong-package controls.

The fixed cases retained 7/8 positives and 0/8 control matches. The draft matched 6/6 added positives and 0/10 added controls, with zero control activations, regressions and added failures. The focused catalogue inspection passed. The v3 local-path miss remains ambiguous. Authored or copied complete output can match, while stripped renderer frames or opaque JS before typesetting may go unseen. Only the three verified legacy output renderers and `MathJax.js` delivery were in scope for this trial.


## Release review, 2026-12-26

Frozen at 06:34:58 UTC from `fc173a1` with 13/14 positives and 0/18 control matches. The existing local v3 filename miss retained its original attribution limit and label.

Local Chromium replayed v2 `text/x-mathjax-config` and `math/tex` input with no loader or renderer. It also replayed a configuration object with a preview and display TeX. Both documents had no target or secondary finding. These inputs indicate MathJax-oriented authoring, with ambiguous attribution to a loaded instance or generated output when the loader, live runtime and frames are absent. A raw input or config rule would also activate on these inert controls. [MathJax v2 loader and inline configuration](https://docs.mathjax.org/en/v2.7/configuration.html)

Added a control fixture for the config and TeX pair. All 32 development cases frozen at review start retained their levels. The final result was 13/14 positives and 0/19 control matches. The disclosed markup miss remains a development diagnostic.

## MathJax cdnjs v2 loader and configurations

Started 2026-12-26 07:17:20 UTC at `fc173a1`. Added exact versioned script paths for `MathJax.min.js` and `config/TeX-AMS_HTML.js`, `config/TeX-AMS_CHTML.js` and `config/TeX-AMS_SVG.js`. Verified the published files in 2.7.9 and the HTML configuration in 2.6.1. Rules describe the referenced or requested MathJax asset at Probable. An exact configuration identifies a distribution asset even when the loader is local. It cannot establish typesetting or initialization. The broader configuration tree and `latest.js` alias are outside the added paths. [MathJax 2.7.9 on cdnjs](https://cdnjs.com/libraries/mathjax/2.7.9), [MathJax 2.6.1 HTML configuration](https://cdnjs.cloudflare.com/ajax/libs/mathjax/2.6.1/config/TeX-AMS_HTML.js)

Chromium 161.0.8219.4 replayed the published 2.6.1 HTML and 2.7.9 SVG configuration bytes offline. Markup and script timing after removal each reported Probable in isolation. A replayed 404 retained the same URL and initiator as successful delivery. A fetch-only request, the wrong directory, a backup suffix and a filename carried in a query stayed clear in the browser or development cases. Timing eviction can hide a removed script.

The comparison retained 13/14 positives and 0/19 false positives. The local `/static/es5/tex-chtml.js` filename in `legacy-positive-2` still lacks a trustworthy distribution path. Added cases scored 6/6 positives and 0/5 false positives, with no new Confirmed matches. Focused fixtures passed 13 positive and 17 negative.
