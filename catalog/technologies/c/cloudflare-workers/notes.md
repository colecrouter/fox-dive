# Cloudflare Workers

[Deployment addresses](https://developers.cloudflare.com/workers/configuration/routing/workers-dev/) have a Worker and an account label. Only the document URL establishes delivery. Fetch and XHR timing establish an attempted endpoint request, even if the request failed. Neither establishes Static Assets usage. Shared proxy headers and Pages addresses are insufficient.

The [public WebAppAnalyzer rule](https://github.com/enthec/webappanalyzer/blob/main/src/technologies/c.json) suggests the runtime declaration and XHR channel. The declaration is self-reported. No upstream rule code was copied. Custom domains without declarations may be missed.

## Popup icon

Keep the outline pending permission under [Cloudflare’s trademark guidelines](https://www.cloudflare.com/trademark/).

## Document response

The [cfWorker metric](https://developers.cloudflare.com/changelog/post/2026-02-18-cfworker-server-timing/) reports execution on the navigation. It can reflect middleware. It cannot locate the origin or establish Static Assets usage. A static response can lack this metric. Generic edge and cache metrics are insufficient.
