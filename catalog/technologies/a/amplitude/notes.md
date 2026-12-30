# Amplitude

[Vendor installation reference](https://amplitude.com/docs/sdks/analytics/browser/browser-sdk-2/get-started). The rule targets Browser SDK 2 and leaves standalone replay, experimentation and other packages out. The rule establishes browser script presence. It does not establish initialization, event delivery or replay activity.

The [Browser SDK 2 npm release](https://www.npmjs.com/package/@amplitude/analytics-browser/v/2.55.3) ships the exact standalone script files covered by the npm CDN rule. The [data delivery reference](https://amplitude.com/docs/sdks/analytics/browser/browser-sdk-2/data-delivery) documents regional HTTP V2 and batch ingestion. Browser timing for those endpoints can identify an Amplitude Analytics integration even when its loader is bundled. Direct API clients can generate the same observation. Event acceptance and SDK identity cannot be inferred from the timing entry.

TODO: Investigate bundled clients with fully proxied collection using SDK-owned evidence. Generic proxy paths do not establish vendor ownership.

## Popup icon

Uses the extension’s existing outline fallback. Redistribution rights for a suitable product-specific mark have not been established.
