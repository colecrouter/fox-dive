# cdnjs

The resource check looks for an asset on the exact host used by the
[cdnjs library directory](https://cdnjs.com/). A declaration can identify
the CDN even if delivery fails. A hostname with extra labels after
`cdnjs.cloudflare.com` is a different host. A CDN reference by itself says
nothing about the particular library, its version or execution.

## Request wording review

Validation began December 26, 2026 at 16:01:58 UTC. One edit to the reason
preserved 1/1 fixed positive and 0/1 control matches. Both focused fixtures
passed. The evaluation returned no secondary findings. This limited set
covers a declaration and a lookalike, without an independent timing rule.
The [delivery check](../../../../docs/research/catalog-validation.md) exercises
versioned paths separately for Leaflet and Swiper.

## Popup icon

[Source artwork](https://github.com/cdnjs/static-website/blob/7c0211a7f6060feaddf857970bb33eb231ad4967/static/favicon.png). Copyright (c) 2020 cdnjs. [MIT](https://github.com/cdnjs/static-website/blob/7c0211a7f6060feaddf857970bb33eb231ad4967/LICENSE). Rendered the project favicon as a 40 px PNG. See the [packaged credits](../../../../apps/extension/public/ICON-CREDITS.txt).
