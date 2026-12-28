# Mixpanel

Mixpanel script on cdn.mxpnl.com at /libs/mixpanel-*. Package imports and first-party proxies can hide this URL.

Evidence checked 2026-12-20 against [source 1](https://docs.mixpanel.com/docs/tracking-methods/sdks/javascript). Fixtures are original minimal examples.

[Candidate favicon](https://framerusercontent.com/images/a4xoKYdwVP5A9yUo6k7AYtct5sQ.png) from the publisher or parent brand. No artwork included. Review usage rights before distribution.

## Phase 4.6, 2026-12-21

Started 20:09 UTC. Fixed 2/3 positives and 0/5 control matches. Compare explicit markup and removed loaders across endpoint variants. Test unrelated initiators, lookalike hosts and misleading queries. Generic globals and filenames cannot identify this integration. https://docs.mixpanel.com/docs/tracking-methods/sdks/javascript

One iteration. On fixed inputs, 2/3 positives and 0/5 controls matched. On added inputs, 3/3 positives and 0/6 controls matched. No secondary matches. The remaining fixed miss has ambiguous attribution. A bare import does not show that the SDK loaded. An intercepted browser load still matched after element removal. Timing buffer eviction can hide this evidence.

## Popup icon

[Simple Icons 16.41.0](https://github.com/simple-icons/simple-icons/blob/16.41.0/icons/mixpanel.svg), CC0 1.0. Brand trademarks belong to their respective owners. Path optimized with SVGO.

## Regional browser collection, 2026-12-26

Started at 06:33 UTC from `fc173a1dfd0428b7bd09b0d9ad0cc2575983982f`. The original rules detected 5/6 frozen positives with 0/11 control matches. Five added timing cases reduced from an offline Chromium pilot all missed before the rule change, with 0/9 new control matches. The misses were missing rules for the browser SDK's collection endpoints. The original CDN rules, fixtures and icon attribution retain their prior scope.

`src/loaders/mixpanel-jslib-snippet.js` in the official package selects `/libs/mixpanel-2-latest.min.js` on `cdn.mxpnl.com`. `src/mixpanel-core.js` defaults to `api-js.mixpanel.com`, the `/track/` and `/engage/` routes and XHR. The browser SDK documents setting `api_host` to `api-eu.mixpanel.com` or `api-in.mixpanel.com` for EU and India. The new rules cover exact collection paths with XHR or beacon initiators, and exact browser distribution assets on package CDNs. Reporting APIs, `/import`, the documented server default `api.mixpanel.com`, the separate npm `mixpanel` package and arbitrary proxies are outside the new signals. [Browser SDK and regions](https://docs.mixpanel.com/docs/tracking-methods/sdks/javascript) · [Ingestion API](https://docs.mixpanel.com/reference/ingestion-api) · [mixpanel-browser 2.88.0](https://www.npmjs.com/package/mixpanel-browser/v/2.88.0) · [mixpanel-browser 2.49.0](https://www.npmjs.com/package/mixpanel-browser/v/2.49.0)

Pinned packages were installed with `npm install --ignore-scripts --no-audit --no-fund mixpanel-browser@2.88.0 mixpanel-old@npm:mixpanel-browser@2.49.0` locally. Chromium 161 with blocked outbound IP sockets ran minified builds from both releases. The latest build attempted US and EU event XHR, US profile XHR and India beacon traffic. The older build attempted India event XHR and ran as a CDN asset from disk. Chromium preserved script timing after removal of that element. The current bundled client made no Mixpanel global, while the old CDN client replaced the queue with a live object. Generic queue and global checks would add noise without revealing the module case. A proxy-only active client, an opted-out client and the image initiator at the real data URL all stayed clear. The old broad CDN prefix remains a scope limitation. Requests establish attempted collection or profile updates without observing the service response.

One rule iteration kept the frozen result at 5/6 positives and 0/11 control matches. The six added positives, including npm CDN delivery, all matched with 0/11 added control matches. The frozen bare-import markup remained unresolved due to ambiguous attribution and no observed execution. The focused catalog check passed four positive and eight negative fixtures. The added rows report Probable for the browser package asset or an attempted call to a regional collection or profile endpoint. The jsDelivr control for an unrelated package file correctly found the CDN as a secondary. The Chromium pilot went from 1/6 to 6/6 positive matches with 0/3 control matches and no secondary findings.

Verification used frozen comparisons, JSON reason reports and focused catalog fixtures. The isolated Chromium pilot used Node 26.15.0 with outbound sockets blocked.

## Direct event API, 2026-12-26

The follow-up started at 06:49 UTC with 11/12 fixed positives and 0/22 control matches. Mixpanel documents the exact `/track` route without a trailing slash on the US, EU and India Ingestion API hosts. Its web debugging guide shows the route under Fetch/XHR. The rules recognize direct browser calls and fetch on the existing SDK event route. The controls cover the separate import API, nested paths, documentation lookalikes and image initiators. Direct attempts establish a Mixpanel integration signal. The originating client remains unresolved. [Track Events API](https://docs.mixpanel.com/reference/track-event) · [Regional base URLs](https://docs.mixpanel.com/reference/ingestion-api) · [Browser debugging](https://docs.mixpanel.com/docs/tracking-best-practices/debugging)

The fixed development results held at 11/12 positives and 0/22 matched controls. The bare-import case still has ambiguous attribution. The one rule iteration matched 4/4 added positives with 0/4 added control matches, and the focused catalog check passed four positive and eight negative fixtures. The JSON report attributed direct requests to the Track Events API and retained jsDelivr as a secondary on the unrelated package asset. The expanded Chromium replay matched 9/9 positives and 0/5 controls. Direct US, EU and India fetch attempts reached only the local interception layer and all requests had outbound sockets blocked.

## Initialized browser clients

On 2026-12-26 at 07:03 UTC, development verification began at revision fc173a1dfd0428b7bd09b0d9ad0cc2575983982f. Chromium 161 executed locally mounted Mixpanel Browser 2.49.0 and 2.88.0, testing both mixpanel.globals.js and mixpanel.min.js with the released snippet directed to an unrecognized first-party path. After script removal, both quiet and opted-out initializations had an own true __loaded flag, an own _jsc function and own non-null persistence and people objects. request_batchers was an own object in both globals builds, but the minified builds did not expose that name. No service requests were attempted, and neither markup nor resource timing supplied a matching rule. The eight cases moved from 0/8 to 8/8 Probable with the runtime combination. Two executed but uninitialized releases, the released snippet queue with its attempted script load blocked, inert text, inherited descriptors, a throwing accessor, an otherwise complete shape with __loaded false, the bare flag, and a real PostHog client aliased under mixpanel all abstained for Mixpanel. The sibling still matched its own detector.

Fixed development cases retained 15/16 positive matches and 0/26 false positives across the frozen comparison. These markup and timing cases do not exercise the runtime signal, which is covered by the separate blocked-network replay. A dependency-CDN control still reports jsDelivr. The runtime result supports initialized SDK presence even when capture is opted out. It provides no event evidence. Module-private or renamed clients remain outside this probe, and a page could imitate the descriptor shape.

The PostHog alias supplied the loaded flag, persistence object and People object to the Mixpanel checks. It lacked the own _jsc function, so the result abstained. The existing legacy markup miss remains unresolved. Its evaluation input supplies no runtime acquisition, and its JSON row reports no matching signals or secondary findings.

Both focused catalogs passed four positive and eight negative fixtures apiece.

## Confidence review, 27 December 2026

At 03:25 UTC the `4990e1b` development freeze matched 15/16 positives and 0/26 controls. One iteration retained every outcome. Confirmed targets changed from 4 to 4. Identifying evidence now includes `mixpanelRuntimeLoaded + mixpanelRuntimeJsonpCallback + mixpanelRuntimePersistence + mixpanelRuntimePeople`. The 2.49.0 and 2.88.0 replays above establish the complete shape. The PostHog alias lacks the required callback.

## Inline presence, 27 December 2026

The [browser SDK](https://docs.mixpanel.com/docs/tracking-methods/sdks/javascript) has its own package name. Quoted mixpanel-browser imports work with an alias or lazy import. A generic init call or the separate mixpanel server package would be ambiguous.

[Development audit](../../../../docs/research/detection-effectiveness.md#inline-declaration-audit-27-december-2026), 18:40 UTC. One iteration took fixed matches from 15/16 to 16/16 with 0/8 control hits. Added cases matched 2/2.

## Declaration replay, 27 December 2026

The qualified mixpanel.init call also covers named instances and bootstrap queues. Generic init and track calls are shared by unrelated analytics clients.

At 19:19 UTC on `b183301`, froze 18/18 positive matches and 0/8 control hits. One iteration retained those results, matched the added fixture and recovered the [disclosed declaration](../../../../docs/research/independent-validation.md#declaration-regression-results).

## Chromium development comparison, 28 December 2026

At 05:39 UTC on `981d491`, the freeze matched 19/19 positives and 0/8 controls. All fixed outcomes held. The added cases matched 1/1 positives and 0/1 controls.

A minimal local queue supplies options and a synthetic token to the published mixpanel-browser 2.88.0 globals build. The SDK replaces the queue and its loaded callback verifies that tracking is opted out. The four own properties gave a Confirmed finding without service requests. A real opted-out PostHog 1.467.13 client aliased as `mixpanel` activated the loaded, persistence and people checks. It lacked the JSONP callback and correctly identified PostHog alone. The result establishes initialized client presence. Event collection and private imports remain separate questions.
