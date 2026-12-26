# Cookiebot

Started 2026-12-26 06:56:22 UTC at revision fc173a1dfd0428b7bd09b0d9ad0cc2575983982f. Evaluation before drafting returned unknown ID. The initial frozen development set had 4/4 positives and 0/6 false positives. Fixtures and rules are synthetic, with no publisher code or customer data distributed.

[Conditional loading guidance](https://support.cookiebot.com/hc/en-us/articles/12045291224988-Conditionally-loading-Cookiebot) and the [developer documentation](https://www.cookiebot.com/us/developer/) describe the unversioned loader, manual and automatic blocking, conditional insertion, queries and attributes. The rule recognizes a script declaration or script-initiated timing entry for `consent.cookiebot.com/uc.js`. These observations identify the loader and do not establish execution, delivery or a consent decision. Consent declaration-only installations remain uncovered.

The fixed cases include plain, async, deferred/query and removed declarations. Controls include wrong paths, query-only mentions, changed hosts, preload, generic sitekeys and fetch initiators. Added cases cover alternative configuration, OneTrust, Usercentrics Web CMP, Complianz, fake IDs, a copied dialog and a product link. A dialog ID or `data-cbid` alone is easily copied and was rejected.

One fixture-only iteration changed no rule. All 10 frozen cases held. Added cases yielded 3/3 positives and 0/7 false positives, for 7/7 and 0/13 overall. Focused catalog HTML fixtures passed 5 positives and 11 negatives. There were no misses, control activations or regressions in these development cases.

A local Chromium replay intercepted every request with an empty inert stub and retained script timing after element removal. It contacted no service and exercised no consent flow. DOM, resources and timing were investigated. No initialized client or shared-dependency comparison was available. CSS, real runtime, service responses, bundled or rewritten loaders and customer distributions were untested. Independent accuracy remains unestablished.
