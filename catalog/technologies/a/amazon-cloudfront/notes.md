## Phase 5.2 document cache declarations

Started 2026-12-21 22:04 UTC. New ID. Freeze an inert draft against the development examples. [Provider documentation](https://docs.aws.amazon.com/lightsail/latest/userguide/amazon-lightsail-testing-distribution.html). Compare cache hits, misses and forwarded application responses. Reject generic X-Cache values and CloudFront asset URLs. They cannot attribute the document. A distribution does not establish an AWS origin. A proxy can remove, replay or forge any declaration. No live managed deployment or alternative release was available.

One iteration on the expanded development set moved from 0/4 to 4/4 positives with 0/6 control matches. No added inputs after freezing the draft. All initial misses were missing rules. All final target matches were Probable. Secondary results included nginx and Express on the proxy example and Vercel on the layered example. No target control fired. These simulations test matching only. Independent validation remains open.

## Phase 5.7

Started 2026-12-21 23:06 UTC. Frozen baseline matched 4/4 positives and 0/6 controls. [Reference](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/standard-logs-reference.html). Viewer responses may preserve a CloudFront ID behind another proxy. A generic Amazon request ID alone is insufficient. Accept an explicit CloudFront server declaration, not copied error text. Actual failed navigations remain unavailable to the extension. Compare normal, forwarded and absent declarations. Shared proxies can strip or forge headers. No independent deployment validation.

One development pass retained 4/4 positives with 0/6 control activations. Added cases matched 4/4 positives and 0/4 controls. Secondary findings across the set included Caddy, Express, Vercel, nginx.

## Ordinary document timing

Require `cdn-pop`, `cdn-rid` and `cdn-downstream-fbl` together in navigation Server-Timing. [AWS response header policies](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/understanding-response-headers-policies.html) show this group on hits and misses. The policy can be disabled or sampled, and headers can be forwarded or copied. Only names are needed. The finding describes a document delivery declaration without identifying the origin or deriving a cache result. Generic cache metrics, incomplete groups and embedded asset URLs are insufficient.

## Distribution host

[AWS distribution URLs](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/LinkFormat.html) use one label before cloudfront.net. Match the document hostname only. Assets, links and aliases do not qualify through this rule. Origin hosting remains unknown.
