# Phase 6.2 — Catalogue lookup audit

Applied to the [catalogue](../catalog/README.md) and extension. The baseline is `c99d32d`. Detection rules and scoring are unchanged.

**Where would someone look for this technology?** Use layers for the broad answer and a few reusable tags for more specific searches. A tag describes the technology. It says nothing about how a particular page used it.

Of 187 entries, 105 changed layers and 39 changed tags. The changes overlap on 30 entries, leaving 114 affected and 73 unchanged. The review includes 5 experimental and 8 research entries without promoting them.

## Migration checks

The development comparison started on 22 December 2026 at 17:35 UTC. The frozen trial and repeat run both matched 81/85 positives with 0/107 control activations. All 192 cases retained the same levels, reasons and secondary hits. Compiled collection plans and scoring rules were identical in development and production. The four existing misses remain outside this metadata and visibility change.

All 187 assignments were checked against the table. Production has 174 distinct display names. The popup smoke case checks that a Redux Toolkit finding appears after SvelteKit without an extra Redux row.

## Lookup decisions

- React, Vue and Svelte belong under client, with UI and rendering. Nuxt, Next.js and SvelteKit belong under server, with framework. A React match alone says nothing about server rendering.
- Shopify belongs under content and e-commerce. WordPress belongs under content and CMS. Hosting a product does not make it a hosting service in the picker.
- Keep markdown-it and Prism under client and rendering. Give each its distinctive tag too. Improving detection of rendered HTML later requires no reclassification. Markdown-it remains experimental.
- Retain all eight layer names. Of 105 previously multi-layer entries, the two remaining exceptions are Astro (server framework and static site generator) and Axios (a familiar HTTP client in both browser and server projects). These are judgment calls. Tailwind CSS moves from build to client for people looking for styling. Google Fonts belongs with integrations.
- Keep layers and tags non-exclusive. Future search should match by display name, package name or ID, including punctuation variants like Prism.js. A match on multiple terms still produces one row.

## Popup ordering

The original audit table lists main results and libraries separately. The popup now groups the main results by their first catalogue layer and shows libraries in a final section. Each section lists its matches alphabetically. Additional layers and function tags remain available for lookup. The three document observations stay under implementation details.

The 174 supported entries split into 74 main results, 97 libraries and 3 document observations. These are possible identities across the entire catalogue. Counts in a scan should reflect unique matched identities. The 13 non-production entries would all sort with libraries. In particular, a client framework such as React goes first while React DOM, jQuery, Prism and Redux Toolkit sort with libraries. A package name, layer or evidence method alone is insufficient to decide ordering.

## Grouping review

The [current grouping function](../packages/engine/products.mts) rolls components into their parent and takes the strongest level. It retains individual evidence. **Show each independently identified entry with its own confidence.** Merge repeat evidence for the same identity only. Do not generate an extra parent row from a component. Explicit implication rules are a separate decision.

| Current parent | Entries folded into it | Popup display |
| --- | --- | --- |
| Redux | React Redux, Redux Toolkit, Redux Thunk | Separate rows. Thunk stays in research. Redux needs its own finding. |
| D3 modules | Nine modules listed below | Use each exact module name. The parent ID d3-array also names a real package. Show d3-array only with its own match. |
| Lit | lit-element, lit-html | Keep each package discoverable. A template match alone cannot establish the Lit wrapper. |
| Floating UI | @floating-ui/dom | Distinguish the DOM adapter from @floating-ui/core. |
| Preact Signals | @preact/signals | Distinguish the Preact adapter from @preact/signals-core. |
| TanStack Query | @tanstack/react-query | Distinguish the React adapter from @tanstack/query-core. |

There are 17 component edges, 16 in production. Separating them recovers 16 individually addressable identities across the production catalogue. Keep relationship data for reference. The [worker](../apps/extension/worker.mts) returns individual findings to the [popup](../apps/extension/results.mts). The [CLI](../apps/cli/index.mts) and [playground](../apps/playground/index.mjs) retain the product summary. Preserve the [earlier product benchmark](https://github.com/colecrouter/fox-dive/blob/95b135d2c3d8fe41080fbb323b7e5ab4eece9ce3/labs/workflow/quality/README.md) separately from package counts.

At the time of this audit Bugsnag mapped @bugsnag/browser and Motion mapped motion-dom, framer-motion and motion-utils. [Bugsnag now uses a single record](research/comparison-trial.md#production-comparisons-and-bugsnag-consolidation). These lack separate catalogue identities. Preserve the observed names and levels without creating package detections from a parent match. Review runtime confidence separately. Descriptions remain optional.

## Function vocabulary

The [schema](../catalog/schemas/technology.schema.json) and compiler share one list of lowercase slugs. Prefer a term someone would search for. Add a term only if a distinct lookup is missing. The following 57 tags are used in the catalogue, plus bundler reserved for the Vite example. Vite has no current entry.

analytics, animation, bot-protection, bundler, cdn, cms, color, components, compression, data-fetching, date-time, documentation, dom, e-commerce, editor, events, feature-flags, fonts, formatting, forms, framework, graphics, hosting, http, icons, identifiers, loyalty, maps, markdown, marketing, math, metadata, monitoring, parsing, payments, performance, polyfills, positioning, reactivity, rendering, reviews, routing, runtime, sanitization, serialization, site-builder, ssg, state-management, storage, styling, syntax-highlighting, tag-management, templating, ui, utilities, validation, visualization, web-server

Compared with the original 64 tags, rename commerce to e-commerce. Drop SSR and hydration as routine framework subcategories. Fold error tracking into monitoring, experimentation into feature flags and caching into data fetching for the entries reviewed. Open Graph keeps metadata and Effect keeps reactivity. These choices can be revisited if a new entry warrants a distinct search term.

## Entry review

IDs are stable lookup keys. E marks experimental entries and R marks research entries. Arrows show baseline → applied values. A single value or list means no change. The last column shows the existing parent for each separated entry.

| ID | Layers | Function tags | Order | Current parent |
| --- | --- | --- | --- | --- |
| ace | client | editor | library |  |
| affirm | integration | payments | main |  |
| ajv | client, server → client | validation | library |  |
| akamai | network | cdn | main |  |
| alpinejs | client | framework, ui | main |  |
| amazon-cloudfront | network | cdn | main |  |
| angular | client, server → client | framework, ui, rendering, ssr → ui, rendering | main |  |
| angularjs | client | framework, ui | main |  |
| animejs | client | animation | library |  |
| ant-design | client | ui, components | library |  |
| apache | server | web-server | main |  |
| apple-pay | integration | payments | main |  |
| asp-net | server | framework | main |  |
| astro | client, server, build → server, build | framework, rendering, ssg, ssr, hydration → framework, ssg | main |  |
| axios | client, server | http | library |  |
| big-js | client, server → client | math | library |  |
| bootstrap | client | ui, components, styling → ui, components | main |  |
| bugsnag-js | client, integration → integration | monitoring, error-tracking → monitoring | main |  |
| caddy | server | web-server | main |  |
| canvas-confetti | client | animation | library |  |
| cart-functionality | document | commerce → e-commerce | detail |  |
| cdnjs | network | cdn | main |  |
| chakra-ui | client | ui, components | library |  |
| chroma-js | client, server → client | color | library |  |
| classnames R | client, server → client | styling | library |  |
| cloudflare | network | cdn | main |  |
| cloudflare-web-analytics | integration | analytics | main |  |
| clsx R | client, server → client | styling | library |  |
| codemirror | client | editor | library |  |
| core-js | client, server → client | polyfills | library |  |
| culori | client, server → client | color | library |  |
| d3-array | client, server → client | visualization | library |  |
| d3-color | client, server → client | visualization | library | d3-array |
| d3-ease | client, server → client | visualization | library | d3-array |
| d3-format | client, server → client | visualization | library | d3-array |
| d3-interpolate | client, server → client | visualization | library | d3-array |
| d3-path | client, server → client | visualization | library | d3-array |
| d3-scale | client, server → client | visualization | library | d3-array |
| d3-selection | client, server → client | visualization | library | d3-array |
| d3-shape | client, server → client | visualization | library | d3-array |
| d3-time | client, server → client | visualization | library | d3-array |
| date-fns | client, server → client | date-time | library |  |
| dayjs | client, server → client | date-time | library |  |
| decimal-js | client, server → client | math | library |  |
| dexie | client | storage | library |  |
| django | server | framework | main |  |
| docusaurus | build, client → build | ssg, documentation | main |  |
| dompurify E | client, server → client | sanitization | library |  |
| drupal | content, server → content | cms | main |  |
| effect | client, server → client | concurrency, reactivity → reactivity | library |  |
| element-plus | client | ui, components | library |  |
| ember | client, server → client | framework, ui, rendering, ssr → ui, rendering | main |  |
| eventemitter3 R | client, server → client | events | library |  |
| events R | client, server → client | events | library |  |
| express | server | framework | main |  |
| fast-deep-equal R | client, server → client | utilities | library |  |
| fast-xml-parser | client, server, build → client | parsing, serialization → parsing | library |  |
| fastly | network | cdn | main |  |
| fathom | integration | analytics | main |  |
| fflate E | client, server → client | compression | library |  |
| floating-ui-core | client | ui, positioning | library |  |
| floating-ui-dom | client | ui, positioning | library | floating-ui-core |
| font-awesome | client | icons | library |  |
| formik E | client | forms | library |  |
| gatsby | client, server, build → build | framework, rendering, ssg, ssr, hydration → framework, ssg | main |  |
| ghost | content, server → content | cms | main |  |
| gl-matrix | client, server → client | math | library |  |
| google-analytics | integration | analytics | main |  |
| google-font-api | network, integration → integration | fonts | main |  |
| google-tag-manager | integration | tag-management | main |  |
| gsap | client | animation | library |  |
| hexo | build | ssg | main |  |
| highlight-js | client, server, build → client | rendering, syntax-highlighting | library |  |
| hotjar | integration | analytics | main |  |
| htm | client, server → client | templating | library |  |
| htmx | client | framework, ui | main |  |
| hugo | build | ssg | main |  |
| idb | client | storage | library |  |
| iis | server | web-server | main |  |
| immer | client, server → client | state-management | library |  |
| jekyll | build | ssg | main |  |
| joi E | client, server → server | validation | library |  |
| jotai | client, server → client | state-management | library |  |
| jquery | client | dom, utilities → dom | library |  |
| jszip | client, server → client | compression | library |  |
| judge-me | integration | reviews | main |  |
| katex | client, server, build → client | rendering, math | library |  |
| klaviyo | integration | marketing | main |  |
| klaviyo-reviews | integration | reviews | main |  |
| ky | client, server → client | http | library |  |
| laravel | server | framework | main |  |
| leaflet | client | maps, visualization → maps | library |  |
| lit | client, server → client | ui, rendering, components → ui, components | library |  |
| lit-element | client, server → client | ui, rendering, components → ui, components | library | lit |
| lit-html | client, server → client | ui, rendering, components → templating, rendering | library | lit |
| localforage | client | storage | library |  |
| lodash-es | client, server → client | utilities | library |  |
| luxon | client, server → client | date-time | library |  |
| mailchimp | integration | marketing | main |  |
| mapbox-gl-js | client | maps, visualization → maps | library |  |
| maplibre-gl-js | client | maps, visualization → maps | library |  |
| markdown-it E | client, server, build → client | markdown, rendering | library |  |
| marked | client, server, build → client | markdown, rendering | library |  |
| mathjax | client, server, build → client | rendering, math | library |  |
| meta-pixel | integration | marketing | main |  |
| microsoft-clarity | integration | analytics | main |  |
| mitt R | client, server → client | events | library |  |
| mixpanel | integration | analytics | main |  |
| mkdocs | build | ssg, documentation | main |  |
| mobx | client, server → client | state-management | library |  |
| moment | client, server → client | date-time | library |  |
| monaco-editor | client | editor | library |  |
| motion | client | animation | library |  |
| msgpackr | client, server → client | serialization | library |  |
| mui | client | ui, components | library |  |
| nanoid R | client, server → client | identifiers | library |  |
| netlify | infrastructure | hosting | main |  |
| next-js | client, server, build → server | framework, rendering, ssg, ssr, hydration → framework | main |  |
| nginx | server | web-server | main |  |
| numeral | client, server → client | formatting | library |  |
| nuxt | client, server, build → server | framework, rendering, ssg, ssr, hydration → framework | main |  |
| open-graph | document | metadata, social-sharing → metadata | detail |  |
| pako | client, server → client | compression | library |  |
| papaparse | client, server, build → client | parsing, serialization → parsing | library |  |
| paypal | integration | payments | main |  |
| php | server | runtime | main |  |
| pinia | client, server → client | state-management | library |  |
| plausible | integration | analytics | main |  |
| preact | client, server → client | framework, ui, rendering, ssr → ui, rendering | main |  |
| preact-signals | client, server → client | reactivity | library | preact-signals-core |
| preact-signals-core | client, server → client | reactivity | library |  |
| priority-hints | document | performance | detail |  |
| prismjs | client, server, build → client | rendering, syntax-highlighting | library |  |
| qs | client, server → client | serialization | library |  |
| quasar | client | ui, components | library |  |
| quill | client | editor | library |  |
| qwik | client, server → client | framework, rendering, ssr, hydration → ui, rendering | main |  |
| rails | server | framework | main |  |
| railway | infrastructure | hosting | main |  |
| ramda | client, server → client | utilities | library |  |
| react | client, server → client | framework, ui, rendering, ssr → ui, rendering | main |  |
| react-dom | client, server → client | rendering, hydration → rendering | library |  |
| react-hook-form | client | forms | library |  |
| react-redux | client, server → client | state-management | library | redux |
| react-router | client, server → client | routing | library |  |
| recaptcha | integration | bot-protection | main |  |
| redux | client, server → client | state-management | library |  |
| redux-thunk R | client, server → client | state-management | library | redux |
| redux-toolkit | client, server → client | state-management | library | redux |
| reselect | client, server → client | state-management | library |  |
| rxjs | client, server → client | reactivity | library |  |
| sanitize-html | client, server → client | sanitization | library |  |
| sentry-browser | client, integration → integration | monitoring, error-tracking → monitoring | main |  |
| shopify | content, infrastructure → content | commerce, hosting → e-commerce | main |  |
| smile | integration | loyalty | main |  |
| solid | client, server → client | framework, ui, rendering, ssr → ui, rendering | main |  |
| spring | server | framework | main |  |
| statsig | integration | feature-flags, experimentation → feature-flags | main |  |
| stripe | integration | payments | main |  |
| superjson | client, server → client | serialization | library |  |
| svelte | client, server, build → client | framework, ui, rendering, ssr → ui, rendering | main |  |
| sveltekit | client, server, build → server | framework, rendering, ssg, ssr, hydration → framework | main |  |
| swiper | client | ui, components | library |  |
| swr | client, server → client | data-fetching, caching → data-fetching | library |  |
| tailwind-merge | client, server → client | styling | library |  |
| tailwindcss | build → client | styling | main |  |
| tanstack-query | client, server → client | data-fetching, caching → data-fetching | library |  |
| tanstack-react-query | client, server → client | data-fetching, caching → data-fetching | library | tanstack-query |
| three | client | graphics, visualization → graphics | library |  |
| turbo | client | framework, ui | main |  |
| uikit | client | ui, components | library |  |
| umami | integration | analytics | main |  |
| uuid | client, server → client | identifiers | library |  |
| valibot | client, server → client | validation | library |  |
| vercel | infrastructure | hosting | main |  |
| vitepress | build, client → build | ssg, documentation | main |  |
| vue | client, server → client | framework, ui, rendering, ssr → ui, rendering | main |  |
| vuetify | client | ui, components | library |  |
| vueuse-core | client, server → client | utilities, reactivity → utilities | library |  |
| webflow | content, infrastructure → content | cms, hosting, site-builder → site-builder, cms | main |  |
| wix | content, infrastructure → content | cms, hosting, site-builder → site-builder, cms | main |  |
| wordpress | content, server → content | cms | main |  |
| xstate | client, server → client | state-management | library |  |
| yaml | client, server, build → client | parsing, serialization → parsing | library |  |
| yup | client, server → client | validation | library |  |
| zod | client, server → client | validation | library |  |
| zustand | client, server → client | state-management | library |  |
