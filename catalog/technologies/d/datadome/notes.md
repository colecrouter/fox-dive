# DataDome Bot Protect

The rule identifies the documented JavaScript tag at `js.datadome.co/tags.js` and its pinned `/vX.Y.Z/tags.js` counterpart from declarations, script preloads or script timing. This establishes browser tag presence or an attempted load. [Publisher integration guide](https://docs.datadome.co/docs/javascript-tag)

Controls include generic challenge markup, Turnstile, Cloudflare challenge scripts, unrelated hosts using the same filename, preconnect hints, inert data scripts and non-script timing. The cases contain inert HTML and synthetic timing records.

TODO: First-party deployments can serve the tag from their own domain. Revisit with a verified, product-specific marker from a benign authorized fixture. A first-party filename alone is too broad.

## Popup icon

The existing fallback is used. The brand kit provides marks for press, agencies and partners. Redistribution in a third-party extension remains unverified. [DataDome brand kit](https://datadome.co/brand/)
