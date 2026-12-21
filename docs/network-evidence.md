# Phase 4.5 evidence plan

Start with capabilities that explain known misses and keep the current on-demand scan. The first implementation reads [navigation metric names and optional same-origin image paths](evidence.md). It requires no new permissions.

## Before another catalog pass

Use the [December review](lifecycle.md) to select a few examples for each proposed capability. Test them with controls, then update affected entries together. Keep one vote for one artifact across acquisition paths.

| Candidate | First cases | Limit |
| --- | --- | --- |
| Existing DOM selectors | Drupal settings script, alternate reCAPTCHA host, Mailchimp forms | Check exact attributes and URL boundaries first. These may need no new collector. |
| Bounded HTML comment checks | MkDocs build footer, Jekyll SEO tag | Match actual comment nodes in the expected location. A plugin signature may only identify the plugin. |
| Import map entries | Leaflet CDN mapping | Match package specifier and parsed destination together. Report a declaration only. No execution or fetching. |
| Image and beacon request paths | Meta Pixel fallback | Separate observed delivery attempts from inert noscript text. Never inspect pixel query values. |
| Document response headers | Hosting, CDN and server framework clues | Keep main-frame and third-party evidence separate. A proxy can strip or replace values. |

## General headers

Prototype the matcher against local response fixtures before adding a browser permission. Accept only declared fields, keep values local to matching and emit boolean keys. Start with response fields. A client request header can describe the caller instead of the server. Leave cookies, authorization fields and arbitrary raw header logging out of this prototype.

Chrome's [webRequest events](https://developer.chrome.com/docs/extensions/reference/api/webRequest) need permission and access to the relevant hosts. [activeTab](https://developer.chrome.com/docs/extensions/develop/concepts/activeTab) grants temporary access after invocation. A listener installed on click cannot replay the completed navigation. Compare a separately requested reload scan with offline import of selected fields. Avoid silent reloads or treating a second fetch as the original page response. Keep ordinary scans available without ongoing host access.
