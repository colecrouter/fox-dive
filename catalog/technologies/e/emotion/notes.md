# Emotion style output

A Probable finding describes a document bearing Emotion sheet markers. A component library can emit them indirectly. A static HTML copy can preserve them. The markers alone cannot identify the importing package, framework, version or runtime state.

## Sources and observations

- [Emotion](https://emotion.sh/docs/introduction) supports multiple ways to generate styles. The [cache](https://emotion.sh/docs/@emotion/cache) can have a custom key. In [@emotion/sheet 1.4.0](https://unpkg.com/@emotion/sheet@1.4.0/src/index.ts) client insertion sets data-emotion and an empty data-s. CSSOM insertion can leave the element without text. Constructing [@emotion/cache 11.14.0](https://unpkg.com/@emotion/cache@11.14.0/src/index.ts) alone produced no sheet in a fresh document.
- With React DOM 19.3.1 in Node production mode, renderToString of a styled span and Global under CacheProvider with key shop produced two style elements. Their data-emotion values started with shop and shop-global respectively, followed by a space and a serialized name. See [@emotion/react 11.14.0](https://unpkg.com/@emotion/react@11.14.0/src/emotion-element.tsx) and [Global](https://unpkg.com/@emotion/react@11.14.0/src/global.tsx). Hydration can also mark server sheets with data-s.
- The [SSR guide](https://emotion.sh/docs/ssr) illustrates the older default key. With [@emotion/core 10.3.1](https://unpkg.com/@emotion/core@10.3.1/src/emotion-element.js) and React DOM 16.14.0, renderToString of an aside styled through jsx emitted a nonempty style with data-emotion-css and an ID. Other version 10 cache keys change the attribute name. Arbitrary suffixes risk matching unrelated attributes. Version 10 client tags without data-s are also outside these checks.
- Rules, fixtures and application recipes are original. The HTML cases model observed shapes with invented names and declarations. No third-party implementation, rendered page or reference keys are included.

## Specificity and limits

A single key without data-s could describe an unrelated mood or an empty placeholder. A client tag with both markers can still be a copied or emptied sheet. The server selectors reject empty elements and empty attribute values. They do not validate ID syntax or parse CSS. Arbitrary multiword data-emotion values on a nonempty style element can collide. Whitespace text can also satisfy the content check. Stripped attributes, extracted CSS and sheets outside the inspected document can evade detection.

Hash-like css- classes, generic declarations, insertion point metadata and Material UI classes are insufficient. A jsDelivr UMD reference and simulated script timing observation show distribution alone. Bundlers can also hide the package path. No package fingerprints were evaluated. The host controls headers and navigation metrics.

## Development record

Started 2026-12-26 06:06:51 UTC at fc173a1dfd0428b7bd09b0d9ad0cc2575983982f. The initial draft did not exist, so there were no prior cases. The first client sheet check was frozen at 06:07:49 UTC with render and runtime differences enabled. It matched 4/7 positives and 0/11 controls. All three misses were missing rules for server styles, covering a custom key with multiple IDs, global output and the legacy default key.

One revision separated single-key client sheets from server lists and added both server forms. The fixed comparison retained 15 outcomes and recovered three, with 7/7 Probable, no control activations, no regressions and no added cases. Focused catalog checks passed four positives and eight negatives. The rendered cohort covered three positives and two controls. One additional control simulated a resource request.

After createRoot mounted a button from @emotion/styled 11.14.1, Global from @emotion/react 11.14.0 or an Alert from @mui/material 9.6.0, each showed the same client sheet evidence. Plain React and an unused cache stayed clear. All five runtime differences reported zero changes with no truncation or skips. The older release was exercised on the server only. Secondary findings were React on the four React mounts, Material UI on Alert and jsDelivr on the resource control.

## Independent checks

A separate evaluator froze five positives and four controls before seeing the draft. Four positives matched and all controls stayed clear. Several used the same marker shapes as development. The new miss was an Emotion 10 server render with a custom cache key, which emitted `data-emotion-station`. This is a missing rule. A broad attribute prefix would also admit unrelated elements and arbitrary suffixes. A page showing escaped markup in documentation stayed clear.

A separate Chromium run with [@emotion/css 11.13.5](https://www.npmjs.com/package/@emotion/css/v/11.13.5) created a standalone instance without React. An ordinary document sheet matched. A sheet inserted into an open shadow root was unavailable in document replay. Its serialized document was identical to the [Goober 2.1.18](https://www.npmjs.com/package/goober/v/2.1.18) shadow control, so the two were scored separately. The control stayed clear. Support covers visible document sheet conventions, including indirect usage through Material UI.

## Icon source

The [official Emotion site](https://emotion.sh/) links to the 32 × 32 PNG favicon. Its bytes matched the file at the [pinned upstream commit](https://github.com/emotion-js/emotion/blob/4003819a2a18e033989085b8842680b6604e712e/site/public/logo-32x32.png). The upstream repository includes an [MIT license](https://github.com/emotion-js/emotion/blob/4003819a2a18e033989085b8842680b6604e712e/LICENSE). The pinned tree had no separate license for the website assets.

Removed the PNG chunks containing EXIF, XMP and modification time, reducing the image from 10,578 to 2,729 bytes. The embedded color profile and compressed image data are byte-for-byte identical. Decoded RGBA pixels matched at the native size and after resampling to 20 and 40 pixels.
