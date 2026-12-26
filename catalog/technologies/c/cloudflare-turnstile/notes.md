# Cloudflare Turnstile

Started 2026-12-26 06:56:22 UTC at revision fc173a1dfd0428b7bd09b0d9ad0cc2575983982f. Evaluation before drafting returned unknown ID. The initial frozen development set had 4/4 positives and 0/6 false positives. Fixtures and rules are synthetic, with no publisher code or customer data distributed.

[Cloudflare client-side rendering documentation](https://developers.cloudflare.com/turnstile/get-started/client-side-rendering/) covers implicit and explicit rendering and the China endpoint. The rule accepts a script declaration or script-initiated timing entry for `/turnstile/v0/api.js` on `challenges.cloudflare.com` or `challenges.cloudflare-cn.com`. No other major version was inferred. The signal establishes loader presence or attempted acquisition, without establishing execution, service delivery or a completed challenge.

Fixed cases include plain, async, deferred/query and removed declarations. Controls include wrong paths, query-only mentions, changed hosts, preload, generic sitekeys and fetch initiators. Added cases cover alternate configurations, hCaptcha, reCAPTCHA, the Cloudflare challenge platform, fake sitekeys and lookalike hosts. A bare `cf-turnstile` sitekey is easily copied and was rejected.

One fixture-only iteration changed no rule. All 10 frozen cases held. Added cases yielded 3/3 positives and 0/6 false positives, for 7/7 and 0/12 overall. Focused catalog HTML fixtures passed 5 positives and 10 negatives. The reCAPTCHA control correctly produced a secondary reCAPTCHA finding. There were no misses, control activations or regressions in these development cases.

A local Chromium replay intercepted every request with an empty inert stub and retained script timing after element removal. It contacted no service and exercised no challenge. DOM, resources and timing were investigated. No initialized client or shared-dependency comparison was available. CSS, real runtime, service responses, bundled or rewritten loaders and customer distributions were untested. Independent accuracy remains unestablished.
