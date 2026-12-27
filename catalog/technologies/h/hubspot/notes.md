# HubSpot

The detector attributes HubSpot forms, tracking integrations and CMS generator metadata. A click or submission is outside the claim.

## Publisher evidence

- [HubSpot's legacy forms guide](https://developers.hubspot.com/docs/cms/start-building/features/forms/legacy-forms) documents `/forms/embed/v2.js` and the `hbspt.forms.create` API. The publisher's [default v2 script](https://js.hsforms.net/forms/embed/v2.js) builds a form with an `hsForm_` ID, the `hs-form` class and portal and form IDs. An isolated Chromium page started without `hbspt.forms.create` and exposed it as a function after loading the publisher script. The script had a Resource Timing entry after its element was removed. No form was initialized. Two independent public wrappers, [react-hubspot-form 1.3.7](https://www.npmjs.com/package/react-hubspot-form) and [@aaronhayes/react-use-hubspot-form 2.1.2](https://www.npmjs.com/package/@aaronhayes/react-use-hubspot-form), also attempted `/forms/v2.js` in the original author's blocked-network render.
- HubSpot's WordPress plugin 11.3.85 confirms [regional host construction and both embed routes](https://plugins.svn.wordpress.org/leadin/tags/11.3.85/public/data/class-filters.php), [the numeric tracking loader](https://plugins.svn.wordpress.org/leadin/tags/11.3.85/public/class-assetsmanager.php), and [the form frame and three attributes](https://plugins.svn.wordpress.org/leadin/tags/11.3.85/public/utils/class-shortcoderenderutils.php). The [external forms guide](https://knowledge.hubspot.com/forms/set-up-and-style-your-form-on-an-external-site) explains the developer code option. The [EU1 developer loader](https://js-eu1.hsforms.net/forms/embed/developer/25858380.js) confirms the `hs-form-html` mount selector and reads the region, portal and form IDs. [HubSpot Community's example](https://community.hubspot.com/t/hs-form-event-on-ready-firing-twice/141086) confirms the attribute spelling in emitted markup.
- Default, EU1, NA2, NA3 and AP1 forms hosts served JavaScript for both v2 paths and for both portal-number embed paths using a portal ID published in a community example. The tracking endpoints on the same five host variants returned the EU1 tracking loader directly or via a region redirect. Nondigit portal URLs on each standard forms and tracking route returned 404. This establishes the distribution paths and redirect behavior for that portal. It does not establish which customer pages currently emit each host variant.
- An exact `HubSpot` generator tag was observed in the head of [the HubSpot homepage](https://www.hubspot.com/), [blog](https://blog.hubspot.com/) and [knowledge base](https://knowledge.hubspot.com/forms/set-up-and-style-your-form-on-an-external-site). The developer documentation site has a Mintlify generator. None of the sampled CMS responses supplied `X-Powered-By: HubSpot`. They exposed HubSpot-specific `X-Hs-*` fields outside the engine's selected response fields, so the header rule was dropped.

Fixtures are original. The controlled runtime replay loaded publisher bytes locally and blocked unrelated requests. The WordPress source was inspected without execution.

## Rejected evidence

Inline text for `hbspt.forms.create` fired on executable-script comments and documentation strings. Only the actual runtime function remains. Bare classes, empty identifier attributes, placeholder examples, unsupported regions and generic imports that preserve only an old form ID and class are insufficient. Shared paths, hosted files, links to forms, the user-defined `_hsq` queue and standalone open-source libraries are insufficient. Script initiators distinguish resource timing for loader scripts from fetches and images.

## Development recheck

The author began at revision `fc173a1d` at 06:24 UTC. Their initial result was 1/11 static positives with 0/10 control matches. The recheck began at 06:35 UTC with a fresh rendered freeze of **15/15 positives and 0/13 control matches**. The initial and recheck snapshots are separate. The original rules matched seven of the eight newly disclosed review controls when replayed separately. After rework the fixed set scored **11/15 positives and 0/13 control matches**. Added evidence scored **5/5 positives and 0/8 control matches**. The focused catalog fixtures passed (8 positive, 15 negative). JSON showed cdnjs and jsDelivr on the shared-CDN control. The comparison exits 1 for four fixed misses.

The existing labels and inputs remain in the rendered recipes and [development observations](../../../../tools/evaluation/fixtures/development/observations.json). The focused fixture suite drops duplicate copies of unmatched static positives.

| Frozen positive | Review disposition |
| --- | --- |
| Lazy inline create call, no loader yet | Unsupported static mechanism. A legitimate configuration can remain unobserved until a real loader or runtime function appears. |
| Rendered legacy form snapshot | Incomplete synthetic markup. The publisher renderer also supplies both identifiers, which distinguish generated forms from imported class/ID examples. A stripped real form can still be missed. |
| CMS powered-by header | Suspected invalid label as publisher evidence. The proposed header value was absent from the first-party samples. An older or differently hosted source could support reopening this. |
| Late mounted form frame | Suspected invalid label. The publisher loader defaults the missing region to `na1` but rejects the placeholder form ID `x`. See the replay below. |

## Limits

The selector checks the region and presence of suitable-looking identifier attributes. It cannot validate complete numeric or UUID syntax. Copied embeds, consent-blocked scripts and synthetic runtime shims can still match. Proxied loaders, server-side API integrations, CMS pages with stripped generator metadata, and standalone meetings, chat or CTA usage can go unseen. The review does not establish independent coverage.

## CTA loader follow-up

HubSpot's [HubL CTA tag documentation](https://developers.hubspot.com/docs/cms/reference/hubl/tags/standard-tags) emits a protocol-relative script reference, and an [external embed discussion](https://community.hubspot.com/t/deferring-javascript-in-cta-embed-code/15306) shows the same loader as a deferred HTTPS script. An ordinary GET of [the loader](https://js.hscta.net/cta/current.js) returned HTTP 200 with a JavaScript content type. The distinctive `hubspotCtaLoader` check uses the exact host and pathname and accepts script-initiated timing. Original fixtures cover both markup shapes, late insertion and removal. Wrong host, same-host source map, query-only path, fetch timing, generic CTA widgets and links, and literal `{hubId}` portal placeholders stayed clear. Existing numeric-only portal paths exclude those placeholders.

The rendered draft freeze began at 2026-12-26 07:11:30 UTC on `fc173a1d`. The final rendered `--compare` retained 37 fixed outcomes, with 16/20 positives and 0/21 control matches, four unresolved misses and zero regressions. Added cases scored 4/4 positives and 0/7 control matches. The fixed misses were the inline-only create call (unsupported static mechanism), legacy snapshot and late frame (ambiguous attribution from incomplete markup), and CMS header (suspected invalid label). The direct rendered `--compare --json` confirmed the CTA loader reason with no secondary findings on the added cases. Existing shared CDN controls reported cdnjs and jsDelivr. Focused `vp run catalog <draft>` passed 10 positive and 20 negative fixtures.

The first comparison had one new miss because the renderer aborts external routes and collected no timing after node removal. The second comparison used late insertion for the rendered recipe. A separate isolated Chromium check fulfilled the loader and source-map paths with local stubs, removed both nodes, and verified that only the exact loader triggered from script timing. Publisher code was inspected as delivery evidence only. Current-editor CTA loaders, proxied URLs and live CTA initialization were unavailable in this check. A declaration or timing entry can survive a failed or copied embed, and blocked or evicted requests can leave no timing evidence.

## Mounted forms, 27 December 2026

The 01:45 UTC rendered freeze at `6b202e1` matched 20/24 positives and 0/28 controls. The [default loader](https://js.hsforms.net/forms/embed/25858380.js) and [EU1 loader](https://js-eu1.hsforms.net/forms/embed/25858380.js) had the same SHA-256, `01f2b27ed4542d0ac9f125604a701ea3a44bddb0df83902d3a8db96245a6f8e6`. This corrects the previous region assumption. The loader defaults to na1 and checks UUID syntax before creating the iframe.

In fresh Chromium pages, insert the local loader bytes after a frame container, remove the script element and block external requests. With a UUID and positive portal ID, both an omitted region and explicit EU1 produced an embedded application frame and an iframe timing entry. Replay captured markup and timing independently. The placeholder form ID x and a zero portal ID produced neither. No form contents or submissions were required. The new checks attribute a declaration or request, even when delivery fails. Exact copies may match. Other regional frame hosts remain unverified.

One iteration added the direct child iframe and exact request path on the two observed hosts. The frozen counts held. Added inputs matched 4/4 with 0/7 false positives, including path and host lookalikes and a fetch control. The synthetic late mount still lacks valid configuration. Keep its label pending independent review. The other three misses retain their earlier dispositions. No new runtime binding or JavaScript fingerprint was needed.

## Product presence, 27 December 2026

The 02:58 UTC rendered development freeze at `8e4c103` matched 24/28 and 0/35 (positives and controls). One rule iteration preserved all previous positive matches. Recovered the late form frame. The previous unknown-region control also declares a form and portal on a HubSpot container. Count that declaration even if the loader rejects it. The unsupported loader URL alone stayed clear in a new case. Generic form IDs alone remain ambiguous. With current labels and examples the development result is 26/29 and 0/35. This measures presence only.

## Confidence review, 27 December 2026

At 03:24 UTC the `4990e1b` development freeze matched 26/29 positives and 0/35 controls. One iteration retained every outcome. Confirmed targets changed from 0 to 1. Identifying evidence now includes `hubspotCreate`. The [browser audit](../../../../docs/research/confidence-calibration.md#first-review-batch) exercised this evidence. Preserve the existing minimum requirements.

## Inline presence, 27 December 2026

The qualified forms factory declares HubSpot even inside a deferred function. A call with an options variable also qualifies. Generic form identifiers remain ambiguous.

[Development audit](../../../../docs/research/detection-effectiveness.md#inline-declaration-audit-27-december-2026), 18:40 UTC. One iteration took fixed matches from 26/29 to 27/29 with 0/6 control hits. Added cases matched 1/1.

## Declaration replay, 27 December 2026

The HubSpot _hsq tracking queue can precede the loader. Check for an array command in the same script. Generic analytics verbs alone are ambiguous. Computed aliases may be missed.

At 19:19 UTC on `b183301`, froze 28/30 positive matches and 0/6 control hits. One iteration retained those results, matched the added fixture and recovered the [disclosed declaration](../../../../docs/research/independent-validation.md#declaration-regression-results).

## Presence review, 27 December 2026

The [v2 renderer](https://js.hsforms.net/forms/embed/v2.js) constructs an hsForm_ instance ID and hs-form class. Imported forms may omit both data attributes. Keep the data attribute route and accept a hyphenated instance ID on the form itself. A generic hs-form class or an arbitrary prefix alone is weak. This is a shape check, so hand-authored IDs can match.

The [homepage](https://www.hubspot.com/), [blog](https://blog.hubspot.com/), [academy](https://academy.hubspot.com/), [knowledge base](https://knowledge.hubspot.com/), [German](https://www.hubspot.de/) and [French](https://www.hubspot.fr/) homepages all returned HTTP 200 and X-Hs headers on GET. None returned X-Powered-By. The synthetic HubSpot value remains unverified. No header rule or label change.

At 19:33 UTC on `f225ca6`, froze the rendered development cases at 29/31 positives and 0/6 control hits. One iteration recovered the stripped legacy form as Likely for 30/31 fixed positives, retained all controls and matched the one added instance variation. The synthetic CMS header is the sole remaining miss. The revised selector matched only the expected legacy form across 254 development markup inputs.

## Closing regression review, 27 December 2026

[Legacy form identifiers](https://community.hubspot.com/t/upcoming-form-element-id-attribute-is-being-changed-to-be-more-unique/17264) can survive sanitization with only the ID-specific class. Pair the hyphenated hsForm_ instance ID with an hs-form- class token on the same form. This cannot compare the two UUIDs. A form class alone is weak.

At 22:08 UTC on `46320a7`, froze 31/32 positives and 0/6 control hits. One iteration retained the fixed decisions and matched 1/1 added cases. See the [closing replay](../../../../docs/research/independent-validation.md#closing-regression-results).
