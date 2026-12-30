# Fastly delivery

Started 2026-12-21 22:10 UTC. New ID. The evaluator requires a detection source, so freeze a research draft with an inert placeholder. [Source](https://www.fastly.com/documentation/guides/full-site-delivery/caching/checking-cache/).

Compare single-node and shielded responses. Require the documented [node structure](https://www.fastly.com/documentation/reference/http/http-headers/X-Served-By/) plus aligned cache states and hit counts. Varnish, a generic HIT or a cache hostname alone is ambiguous. Custom headers, other node conventions and chains longer than four can be missed.

The claim is limited to a document delivery declaration. Forwarded or forged fields can mislead. No direct hosted deployment, independent inputs or alternate managed release tested. Resource timing, client markup and runtime globals do not establish the document path.

One iteration on fixed development inputs recovered all three missing-rule cases from 0/3 to 3/3 at Probable. Target controls stayed at 0/6 and there were no added cases. Express appeared on the application example. The competing cache control identified Amazon CloudFront.

## Phase 5.7

Started 2026-12-21 23:06 UTC. Frozen baseline matched 3/3 positives and 0/6 controls. [Fastly response fields](https://www.fastly.com/documentation/reference/http/http-headers/X-Served-By/) support the existing cache checks. No publisher guarantee found for X-Fastly-Request-ID as a standard delivery field. Keep this outside the allowlist. A shared request ID or Varnish banner is insufficient.

One development pass retained 3/3 positives with 0/6 control activations. The added control stayed clear. Secondary findings across the set included Amazon CloudFront, Express.

## Popup icon

[Simple Icons 16.41.0](https://github.com/simple-icons/simple-icons/blob/16.41.0/icons/fastly.svg), CC0 1.0. Brand trademarks belong to their respective owners. Path optimized with SVGO.

## Facility-qualified cache nodes

The [delivery node identifier](https://www.fastly.com/documentation/reference/http/http-headers/X-Served-By/) can include a hyphen and four letters between the location and the numeric suffix. Public documents at www.fastly.com and docs.rs exhibited mixed old and new node formats. Keep the matching location codes and aligned cache state and hit counters. Unknown node shapes and mismatched list lengths still abstain.
