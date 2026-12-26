# hCaptcha

The publisher documents a checkbox container, invisible submit buttons, and explicit-render scripts with callback and language parameters. The selector uses both the hCaptcha class and the sitekey attribute. A generic sitekey matches reCAPTCHA and other widgets, and the class alone can occur in incomplete markup. The current loader is `js.hcaptcha.com/1/api.js`. The publisher's Vue 2 wrapper also uses the apex `hcaptcha.com/1/api.js` URL. [Developer guide](https://docs.hcaptcha.com/) · [Configuration](https://docs.hcaptcha.com/configuration) · [Invisible hCaptcha](https://docs.hcaptcha.com/invisible) · [Vue 2 wrapper](https://github.com/hCaptcha/vue-hcaptcha/blob/master/packages/vue2/src/hcaptcha.vue)

The exact host and pathname check accepts a script declaration or script-initiated Resource Timing. Query variants share one check. Original examples cover a checkbox and invisible container, and the additions exercise an invisible submit button, the explicit loader declaration and the alternate host. Controls include reCAPTCHA, a suffix lookalike, an unrelated pathname with the loader in the query, the verification API and an image request.

Chromium 161 produced script timing for both hosts after dynamically inserted elements were removed. The browser received inert local responses with external requests blocked. The browser recipe also checks invisible button markup with a generic sitekey control. These cases establish declaration, markup and timing coverage. Challenge rendering, successful verification, custom hosted SDKs and bundled code without observable URLs are outside the tested coverage.

At revision `fc173a1dfd0428b7bd09b0d9ad0cc2575983982f` on 2026-12-26 UTC, the 06:54 freeze recorded 5/5 positives and 0/5 false positives. After one rule iteration all 10 frozen outcomes held. With the added browser cases, positives were 11/11 and false positives 0/9. Original rules replayed on that expanded set scored 8/11 and 0/9. The three recovered cases were two SDK declarations and apex-host timing, all missing-rule cases. Fixtures and browser markup are original.

## Combined catalog check

An empty site key on a form button is insufficient. A nonempty site key still identifies a declared integration and cannot establish challenge completion.

The December 26, 2026 comparison against the 07:28 UTC freeze retained 11/11 positives with no matches on 9 fixed controls. The added control stayed clear.
