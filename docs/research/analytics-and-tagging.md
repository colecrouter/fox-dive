# Analytics, replay and tagging loader coverage

The catalog entries cite vendor installation material. Fixtures use original markup and synthetic account, site and source identifiers. Static paths that opt into Resource Timing reuse the declaration signal. The literal DOM selectors for variable paths cover queryless declarations. These are browser presence checks.

Adobe Experience Platform Tags covers Adobe-hosted Launch environment scripts. Matomo Tag Manager covers Matomo Cloud CDN container scripts. Tealium iQ covers the Universal Tag. Their controls exercise Adobe Visitor API assets, the Matomo analytics tracker and Tealium collection and per-tag URLs. A site can use both a tag manager and a separately observed analytics client.

## Follow-up evidence

| Candidate | Next check |
| --- | --- |
| Piwik PRO | Distinguish a container that only manages tags from one that ships the analytics client. |
| Adobe Analytics and Adobe Experience Platform Identity Service | Look for product-specific AppMeasurement and Visitor API evidence. The shared Adobe CDN and Platform Web SDK are insufficient. |
| Google Ads Conversion Tracking | Find a conversion-specific declaration. The shared Google tag and Ads account configuration do not establish conversion tracking. |
| mParticle | Match the complete documented script path with a variable API key and optional query without accepting neighboring CDN resources. |
| BlueConic | Verify the CDN loader against other files on the same host. A generic first-party script filename is insufficient. |
| Ensighten | Compare the documented bootstrap with Ensighten privacy deployments before attributing a tag-management product. |
| Insider and Commanders Act TagCommander | Verify current product-specific loader paths against sibling services and shared infrastructure. |
