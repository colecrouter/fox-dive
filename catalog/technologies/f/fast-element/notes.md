# FAST Element

[Publisher or release](https://unpkg.com/@microsoft/fast-element@3.1.4/dist/fast-element.js) · [Project](https://www.fast.design/)

Private bundled definitions of different tags in 1.14.0 and 3.1.4 retain the controller on constructed instances. The latter waits for asynchronous definition. A JS-only fingerprint was unnecessary for these mounts.

A fast-button tag can precede upgrade or be an ordinary custom element. A sibling package declaration cannot establish which renderer is present.

FASTElement.define followed by construction in Chromium installed an own $fastController on both tags. A Lit element lacked it. The FAST global was absent in the 3.x build. Sampling can miss distant elements.

Compared explicit package CDN declarations with simulated script timing after element removal. Private URLs remain outside these checks.

## Development comparison

Started 27 December 2026 at 23:58 UTC on `3316a8d`. The ID was absent. One page-rule iteration. Fixed positives went from 3/4 to 4/4. Control hits went from 0/3 to 0/3. No cases were added after the freeze. No fixed regressions. Page counts exclude boolean fixtures and separate bundle probes.

Original rules and reduced cases. No vendor source retained.

## Popup icon

The [Microsoft guidelines](https://www.microsoft.com/en-us/legal/intellectualproperty/trademarks) restrict product icons. FAST Element is distinct from the overall design system. The FE badge uses original path lettering under the project MIT license. It is an internal identifier, with no official brand artwork.
