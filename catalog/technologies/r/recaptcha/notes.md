# reCAPTCHA

reCAPTCHA script on www.google.com or www.recaptcha.net at /recaptcha/api.js. Only the public API loader is covered. A generic Google widget does not qualify.

Evidence checked 2026-12-20 against [source 1](https://developers.google.com/recaptcha/docs/faq). Fixtures are original minimal examples.

[Candidate favicon](https://www.gstatic.com/cgc/supercloud_favicon.ico) from the publisher or parent brand. No artwork included. Review usage rights before distribution.

## Phase 4.5 development, 2026-12-21

Started at 17:13 UTC. Fixed 3/4 positives, 0/6 control matches. Compare the enterprise endpoint on both official hosts. Reject alternate paths and query imitation. https://cloud.google.com/recaptcha/docs

One iteration. Fixed 4/4 positives, 0/6 false positives. Added 2/2 positives, 0/2 false positives. No regressions. The new pattern is covered. Stripping or copying the marker can still cause misses or false attribution. Development cases only.
