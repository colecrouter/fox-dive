# AOS

## CDN evidence

AOS 2.3.4 ships a browser script and stylesheet. Either can be declared before initialization. A copied data-aos attribute supplies no independent package evidence. See the [upstream distribution](https://unpkg.com/aos@2.3.4/dist/). Resource Timing accepts script requests after the declaration is removed. Fixtures test absent initialization, nearby packages, lookalike hosts and wrong asset types. Self-hosted copies and anonymous bundles fall outside this CDN rule.

TODO: Check a self-hosted distribution for script fingerprints before adding coverage beyond package URLs.

## Popup icon

Original Fox Dive feature glyph under the project MIT license. The published product artwork was left out because redistribution terms for this placement were unverified. See the [packaged credits](../../../../apps/extension/public/ICON-CREDITS.txt).

## Rendered markup

[AOS](https://github.com/michalsnik/aos/tree/v2.3.4) uses body-level duration and easing attributes and marks prepared elements with `aos-init` by default. Require the class and per-element animation attribute on the same descendant. A bare authoring attribute, a utility class or body defaults alone give no result. Custom class names may hide AOS, and static markup copies can retain the signal.
