# CDN, reverse proxy and cache delivery

Fox Dive can already read the top-level document's navigation Server-Timing names during an ordinary scan. The focused changes use provider-specific groups for Cloudflare and CloudFront. Cloudflare can also be identified by a distinctive injected JavaScript Detections bootstrap. A default CloudFront distribution hostname is visible without timing. The opt-in document reload or offline header input can reveal an Envoy banner or upstream service time. A relayed declaration can describe an upstream hop. It gives no reliable origin identity or route order. A CDN URL in markup or resource timing describes an asset, which may travel through a different provider.

| Provider | Evidence reviewed and decision |
| --- | --- |
| Cloudflare | The documented `cfEdge`, `cfOrigin` and `cfCacheStatus` convention supports ordinary document detection when all three are visible. Defer partial groups and copied optimization markup. The [managed endpoint](https://developers.cloudflare.com/fundamentals/reference/cdn-cgi-endpoint/) can serve a separate resource. |
| Amazon CloudFront | The [response headers policy](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/understanding-response-headers-policies.html) exposes a specific viewer metric group on hits and misses when enabled. Distribution asset URLs remain outside the document detector. |
| Akamai | The [documented timing examples](https://techdocs.akamai.com/edgeworkers/docs/redirect-pages-based-on-location) include generic cache and edge timings alongside `ak_p` on staging debug responses. Defer until a distinctive group is verified on ordinary successful navigations. |
| Fastly | Retain the [aligned cache chain](https://www.fastly.com/documentation/guides/full-site-delivery/caching/checking-cache/). The header check now accepts facility-qualified nodes as well as legacy numeric IDs. The [Fastly timing integration](https://docs.yottaa.com/v1/docs/collecting-custom-cdn-metrics-in-yottaa) requires custom VCL. Defer pending verification of the names on successful document navigations and across hits and misses. |
| Google Cloud CDN | [Caching behavior](https://docs.cloud.google.com/cdn/docs/caching) and generic cache headers are insufficient to distinguish Cloud CDN from its lookalikes. Defer until a provider-specific document marker is verified. |
| Azure Front Door | [X-Azure-Ref](https://learn.microsoft.com/en-us/azure/frontdoor/refstring) is a documented document response marker. Generic TCP cache states have lookalikes. |
| Bunny CDN | The [Server banner](https://bunny.net/docs/cdn/troubleshooting/run-traceroute) includes a variable point-of-presence code and server ID. Exact-value matching would cover only enumerated nodes. |
| Envoy Proxy | The [connection manager's default banner](https://www.envoyproxy.io/docs/envoy/latest/api-v3/extensions/filters/network/http_connection_manager/v3/http_connection_manager.proto) fits the exact document Server matcher. A forwarded upstream service-time field can remain visible when the banner is rewritten. |
| Varnish and nginx | nginx already has banner coverage. Varnish accepts the [explicit Via declaration](https://www.varnish-software.com/developers/tutorials/logging-cache-hits-misses-varnish/) or a Varnish server banner. A CDN can forward a Varnish declaration. |

## Collector gaps

- The browser cannot replay arbitrary response fields for an already loaded navigation. Without delivery-specific timing, ordinary scans rely on the injected Cloudflare bootstrap or default CloudFront hostname. The explicit reload path requires a successful main-frame response.
- Azure Front Door's X-Azure-Ref and Cloudflare's [CF-Ray](https://developers.cloudflare.com/fundamentals/reference/http-headers/#cf-ray) fall outside the selected response fields. A future change should test presence-only matching and keep identifier values out of reports.
- The current Server matcher cannot express the variable Bunny CDN banner. A bounded, provider-specific matcher would need normal successful response samples and competing banner controls.
- Delivery timing is optional. The compiler accepts each reviewed three-name group as one distinctive observation and leaves unrelated timing groups at supporting strength.
