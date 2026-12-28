# Blitz declaration validation

On 28 December 2026 the reviewed detector passed two narrow checks. Each had a working Blitz application and a stock Next.js control after exclusions. Every new Blitz finding was Probable. No control activated a Blitz check, and neither catalog mode regressed.

| Declaration                        | All positives, baseline → reviewed | Control hits | Retained positives, baseline → reviewed | Retained control hits |
| ---------------------------------- | ---------------------------------: | -----------: | --------------------------------------: | --------------------: |
| 0.34–0.35 inline application state |                          0/4 → 4/4 |          0/2 |                               0/3 → 3/3 |                   0/1 |
| 0.45 HTML response header          |                          0/2 → 2/2 |          0/2 |                               0/1 → 1/1 |                   0/1 |

## What the applications delivered

Before seeing the draft, the evaluator built ten local production apps from integrity-checked npm releases with install scripts disabled. Chromium filtered a directory and followed a link to a server-rendered district page. Each build contributed one frozen document from that flow. The apps shared test code, so these counts measure release coverage. They cannot estimate accuracy on public sites.

- **DOM.** Blitz 0.34.0, 0.34.3 and 0.35.0 used the matching Next fork and [BlitzScript](https://unpkg.com/@blitzjs/core@0.34.0/document/dist/blitzjs-core-document.esm.js). The captures included initial HTML and a hydrated static page. Removing the inline `__BLITZ_DATA__` JSON script cleared the finding even with Next data present. Stock Next.js 10.1.3 rendered a custom document with JSON-LD and Next data. This comparison supplied no headers.
- **Response.** [Blitz 0.45.0](https://unpkg.com/@blitzjs/next@11.1.0-0.45.0/dist/server/send-payload.js) sent `Blitz.js` in `X-Powered-By`. The header alone triggered the finding. The body alone did not. Stock Next.js 11.1.4 sent `Next.js`. All ten apps also showed Next.js and implied React, consistent with their dependencies.

No input, normalized document or build matched development or prior captures, including the publisher deployment. The stricter count also set aside previously examined releases for each channel. These were Blitz 0.35.2 and Next.js 10.2.3 for the DOM, and Blitz 0.45.5 and Next.js 11.1.0 for headers.

## Scope and reproducibility

The [earlier broad evaluation](detector-audit-resolution.md#blitz-declarations) remains inconclusive. Its 0.45.5 header hit could not resolve the 0.43.0 DOM miss. That app serialized SuperJSON within Next data. The [known gap](../../tools/evaluation/fixtures/development/gaps.json) remains open pending comparison with other Next serializers and stripped Blitz builds. Static copies can preserve state, and proxies can remove or forward headers. Neither declaration establishes a precise version or active use.

The evaluator retained the source, locks, browser traces, response bytes and hashes privately. Blitz 0.34 and Next.js 10 used Node 16.20.2 for legacy PostCSS compatibility. Other builds used Node 26.15.0.

Baseline `981d49168cfd` used development plan `d5350ee552b99cd6` and production plan `fb933f457193507a`. Reviewed entry `3d22584c9590` used `52f0f1dc911686b3` and `2ba5acb761303340`, respectively. Both modes agreed on all ten captures.

## Post-integration replay

The integrated collector replayed the same ten frozen captures under full plan `770f75fcf7307e8b` and production plan `d9152efcf3889b96`. Neither plan changed any result. Observed keys, contributing channels, confidence and secondary findings matched the sealed records. The original exclusions and verdict stand.
