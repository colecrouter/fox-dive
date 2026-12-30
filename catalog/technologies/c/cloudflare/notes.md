# Cloudflare document declaration

Started 2026-12-21 21:47 UTC. The ID was absent. Freeze the development inputs in a research draft without a working rule. [Publisher reference](https://developers.cloudflare.com/fundamentals/reference/http-headers/) and [sample response](https://developers.cloudflare.com/pages/configuration/debugging-pages/).

Compare the server declaration on standalone and layered documents with similar tokens, combined values and misleading markup. A shared CDN asset, Cloudflare Web Analytics or a Pages hostname cannot identify the document proxy. No claim about Pages, Workers or origin hosting. Treat a match as probable. A rewritten or stripped declaration can conceal the product, and a forged one can produce a false attribution. Asset requests and client runtime state cannot establish which layer supplied the document.

The evaluator required a detection source, so the frozen baseline used an inert placeholder. It matched 0/3 positives and 0/5 controls. One iteration. Final fixed replay matched 3/3 positives at Probable and 0/5 controls. No added cases. Simulated edge-only, Express and Next.js deployments. A layered declaration does not locate the origin. Alternate managed deployments and hidden banners remain unverified.

Secondary findings were consistent with the supplied layers. Express or Next.js with implied React appeared alongside the server declaration. The unrelated delivery control identified Cloudflare Web Analytics and Next.js with React without attributing the document to Cloudflare. Boolean fixtures check separate and combined votes. No independent accuracy estimate.

## Phase 5.2 document cache declarations

Started 2026-12-21 22:04 UTC. Initial fixed replay matched 3/3 positives and 0/5 controls. [Provider documentation](https://developers.cloudflare.com/cache/concepts/cache-responses/). Compare cache hits with bypass, expiration and dynamic responses. A Ray ID is unnecessary. Analytics tags alone still do not qualify. A proxy can remove, replay or forge any declaration. No live managed deployment or alternative release was available.

One iteration on the expanded development set moved from 4/13 to 13/13 positives with 0/10 control matches. The original 3/3 positives and 0/5 control matches held. Added inputs produced 10/10 positives and 0/5 control matches. The added layered case already matched Server before this change. All initial misses were missing rules. All final target matches were Probable. Secondary results included nginx and Express on the proxy example and Vercel on the layered example. No target control fired. These simulations test matching only. Independent validation remains open.

## Popup icon

[Font Awesome Free 7.3.1](https://github.com/FortAwesome/Font-Awesome/blob/7.3.1/svgs/brands/cloudflare.svg), © 2026 Fonticons, Inc. Recolored for the light popup. Path optimized with SVGO. [CC BY 4.0 attribution](../../../../apps/extension/public/ICON-CREDITS.txt) ships with the extension.

## Ordinary document timing

Require `cfEdge`, `cfOrigin` and `cfCacheStatus` together in the navigation's Server-Timing metric names. [Yottaa's Cloudflare configuration](https://docs.yottaa.com/v1/docs/collecting-custom-cdn-metrics-in-yottaa) documents the trio. The scan sees metric names, so the finding describes a Cloudflare delivery declaration without determining the cache outcome or origin. Optional or suppressed metrics limit coverage. Forwarding or copying all three can also reproduce the signature. Analytics script URLs and Worker timing alone do not satisfy this rule.

## JavaScript Detections declaration

[Cloudflare](https://developers.cloudflare.com/cloudflare-challenges/challenge-types/javascript-detections/) documents injecting a script into HTML. The generated bootstrap seen on two disclosed documents sets the challenge parameters and points at the JSD loader inside an iframe. Require the code and both markers in the same inline script. The collector returns a boolean, never challenge parameter values. A copied response can retain this declaration. It does not establish current origin hosting, successful validation or a particular cache outcome. Exclude generic challenge paths, standalone Turnstile integrations and analytics beacons.
