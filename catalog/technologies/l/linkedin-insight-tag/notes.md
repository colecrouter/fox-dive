# LinkedIn Insight Tag

Research started 2026-12-26 06:56:31 UTC at revision fc173a1dfd0428b7bd09b0d9ad0cc2575983982f. The pre-draft evaluator returned unknown ID. The first synthetic development draft had 4/4 positives and 0/6 false positives.

The [publisher tag-manager template](https://github.com/linkedin/linkedin-gtm-community-template/blob/main/template.tpl) and [manual installation material](https://business.linkedin.com/content/dam/lem/business/en/advertise/ads/targeting/linkedIn-matched-audiences-final.pdf) identify the unversioned `snap.licdn.com/li.lms-analytics/insight.min.js` path. The rule accepts a declared script or script-initiated timing entry at that path. Declarations and attempted requests do not establish execution or event delivery.

Local Chromium replay dynamically inserted and removed the loader while all routes returned inert stubs and external traffic was blocked. Timing retained a `script` initiator and an image control recorded `img`. No vendor tag or events ran. Controls cover altered hosts, sibling paths, query-only mentions, preload, image initiators, social SDK and inert `noscript` fallback. Generic globals and LinkedIn links are insufficient.

Publisher material describes `px.ads.linkedin.com/collect/` and older material describes `dc.ads.linkedin.com/collect/`. No collect rule was adopted. [Conversion documentation](https://learn.microsoft.com/en-us/linkedin/marketing/integrations/ads-reporting/conversion-tracking?view=li-lms-2026-04) permits direct custom JavaScript calls to the endpoint, and [deduplication guidance](https://learn.microsoft.com/en-us/linkedin/marketing/conversions/deduplication?view=li-lms-2026-03) distinguishes an image pixel from Insight Tag. A standalone conversion image is a control.

After one case expansion, fixed cases remained 4/4 and 0/6. Added cases had 1/1 and 0/2, totaling 5/5 and 0/8. Follow-up began 2026-12-26 07:13 UTC with that frozen baseline. All 13 fixed cases held and one added control stayed negative, totaling 5/5 and 0/9. There were no detector rule iterations, fixed regressions, added failures or secondary findings. Focused fixtures passed 3 positives and 4 controls.

DOM and synthetic runtime configuration were investigated. Initialized vendor runtime and publisher script behavior were untested. Blocked timing, custom bundles and alternate delivery may evade detection. Independent accuracy remains unestablished.

## Dynamic loader replay

Three independent HTML integrations, including the localized example without the fallback pixel, did not match as static text. All three inserted the documented loader in network-isolated Chromium. Each remained Probable after tag removal while the script request was visible in Resource Timing. The HTML control stayed clear. One positive and two controls supplied timing only. They were excluded from the HTML replay. Inert local responses did not initialize the vendor SDK.
