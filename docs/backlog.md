# Detector research backlog

Generated with `vp exec node tools/catalog/backlog.mts`. See [review criteria](lifecycle.md).

Start with the [independent findings](research/detector-audit-resolution.md#open-questions) and measured misses below. A supported entry can still need work on a specific distribution. The catalog coordinator reconciles the remaining research records before assigning new work.

## Open development cases

The [development replay](evaluation.md#catalog-wide-development-check) checks these [dispositions](../tools/evaluation/fixtures/development/gaps.json) against the current catalog. Each heading suggests who should run the next experiment. For independent audits, record the actual worker in the [batch handoff](research/contribution-trial.md#batch-handoffs). A channel can remain inactive even when every combined decision passes.

### Attribution reviewer

| Entry | Misses | Inactive channels | Diagnosis | Next experiment |
| --- | ---: | --- | --- | --- |
| [apple-pay](../catalog/technologies/a/apple-pay/) | 1 | — | Ambiguous attribution. A browser capability check may run without merchant integration. | Compare availability-only branches against actual payment declarations. |
| [fathom](../catalog/technologies/f/fathom/) | 1 | — | Ambiguous attribution from an inline handler alone. | Compare active analytics and local callback stubs. |
| [ghost](../catalog/technologies/g/ghost/) | 1 | — | Missing rule candidate. A separately embedded Portal is possible. | Test an actual embedded Portal on an unrelated CMS, keeping the claim at component scope. |
| [hotjar](../catalog/technologies/h/hotjar/) | 1 | — | Ambiguous attribution from a single event call alone. | Compare live SDK initialization with event shims. |
| [hubspot](../catalog/technologies/h/hubspot/) | 1 | — | Unverified label. The simulated X-Powered-By value has no confirmed source response. | Obtain an authentic selected response or send the label for independent adjudication. |
| [mathjax](../catalog/technologies/m/mathjax/) | 1 | — | Ambiguous attribution from a local filename alone. | Retain a loader configuration and compare unrelated local script names. |
| [prestashop](../catalog/technologies/p/prestashop/) | 3 | — | Ambiguous attribution. Theme classes and cart actions can survive in forks. | Compare the same fragments with storefront configuration and thirty bees controls. |
| [squarespace](../catalog/technologies/s/squarespace/) | 1 | — | Ambiguous attribution. A comment can survive a site migration. | Test copied themes and a second independent declaration. |
| [tailwindcss](../catalog/technologies/t/tailwindcss/) | 3 | — | Ambiguous attribution from ordinary utility classes alone. | Compare the generated stylesheet with hand-written utility controls. |
| [typo3](../catalog/technologies/t/typo3/) | 6 | — | Ambiguous attribution. Individual extension, image, form and theme fragments need corroboration. | Compare independent theme combinations and copied assets. |
| [umami](../catalog/technologies/u/umami/) | 1 | — | Ambiguous attribution from a self-hosted path alone. | Compare deployed tracker settings with ordinary script attributes. |

### Browser evaluator

| Entry | Misses | Inactive channels | Diagnosis | Next experiment |
| --- | ---: | --- | --- | --- |
| [angularjs](../catalog/technologies/a/angularjs/) | 1 | — | Unavailable acquisition. The mounted private build leaves no decisive public state. | Compare retained renderer code across releases with host-only and hidden-global controls. |
| [elementor](../catalog/technologies/e/elementor/) | 0 | runtime | Unavailable acquisition in the regular renderer. A separate publisher replay activated the runtime. | Reproduce WordPress frontend files in an isolated install per docs/research/runtime-coverage.md. |
| [inferno](../catalog/technologies/i/inferno/) | 1 | — | Unavailable acquisition. The mounted private build leaves no decisive public state. | Compare retained renderer code across releases with host-only and hidden-global controls. |
| [matomo](../catalog/technologies/m/matomo/) | 0 | runtime | Unavailable acquisition in the regular renderer. A separate publisher replay activated the runtime. | Reproduce the tagged tracker distribution in an isolated install per docs/research/runtime-coverage.md. |
| [petite-vue](../catalog/technologies/p/petite-vue/) | 1 | — | Unavailable acquisition. The mounted private build leaves no decisive public state. | Compare retained renderer code across releases with host-only and hidden-global controls. |
| [sproutcore](../catalog/technologies/s/sproutcore/) | 0 | runtime | Unavailable acquisition in the regular renderer. A separate publisher replay activated the runtime. | Reproduce publisher source assembly in an isolated install per docs/research/runtime-coverage.md. |

### Collector reviewer

| Entry | Misses | Inactive channels | Diagnosis | Next experiment |
| --- | ---: | --- | --- | --- |
| [discourse](../catalog/technologies/d/discourse/) | 1 | — | Unsupported mechanism. A variable-host, fingerprinted filename is the only request. | Verify release-specific names against other Ember builds before extending timing formats. |
| [framer](../catalog/technologies/f/framer/) | 1 | — | Unavailable acquisition. A site-specific URL lacks the module declaration in timing. | Pair production module removal with ordinary static files from Framer hosting. |
| [livewire](../catalog/technologies/l/livewire/) | 1 | — | Ambiguous attribution. An arbitrary host can serve a script at the same shallow path. | Compare removed assets and lookalikes using independent request or document evidence. |
| [typo3](../catalog/technologies/t/typo3/) | 1 | — | Unsupported mechanism. The removed script has only a supporting path. | Require independent corroboration before extending timing dispatch. |
| [woocommerce](../catalog/technologies/w/woocommerce/) | 1 | — | Ambiguous attribution. A page may call a Store API on an unrelated host. | Compare custom storefront clients and embedded widgets using the same endpoint. |

### Framework researcher

| Entry | Misses | Inactive channels | Diagnosis | Next experiment |
| --- | ---: | --- | --- | --- |
| [blitz](../catalog/technologies/b/blitz/) | 1 | — | Ambiguous attribution. The 0.43.0 state was serialized inside Next.js data. Separate Blitz configuration and response declarations can both be absent. | Compare the SuperJSON wrapper with other Next.js serializers and stripped fork builds before proposing ownership. |
| [effect-ui](../catalog/technologies/e/effect-ui/) | 1 | — | Removed code. The unmounted component lacks the renderer signature. | Compare the same application before and after mounting on two versions. |
| [hexo](../catalog/technologies/h/hexo/) | 1 | — | Ambiguous attribution from a footer credit alone. | Check copied themes against generated output. |
| [hugo](../catalog/technologies/h/hugo/) | 1 | — | Ambiguous attribution from a footer credit alone. | Check copied themes against generated output. |
| [hydrogen](../catalog/technologies/h/hydrogen/) | 2 | — | Ambiguous attribution. A working React Router action accepts the same CartForm payload. Hydrogen React can also supply the analytics fields. | Compare retained client code from the 2025 and 2026 packages with compatible actions and Hydrogen React alone. |
| [inertia-js](../catalog/technologies/i/inertia-js/) | 2 | — | Ambiguous attribution. Custom JSON roots resemble pagination data. | Compare activated adapters and unrelated pagination with identical root identifiers. |
| [mkdocs](../catalog/technologies/m/mkdocs/) | 1 | — | Ambiguous attribution from a search fragment alone. | Check copied documentation themes against a built search index. |
| [react](../catalog/technologies/r/react/) | 1 | — | Ambiguous attribution from a server-rendered data-reactroot attribute alone. | Compare legacy hydration against copied static markup. |
| [svelte](../catalog/technologies/s/svelte/) | 1 | — | Ambiguous attribution. An isolated scoped class reaches review only. | Test renamed builds and copied component markup before requiring less corroboration. |

### Package reviewer

| Entry | Misses | Inactive channels | Diagnosis | Next experiment |
| --- | ---: | --- | --- | --- |
| [classnames](../catalog/technologies/c/classnames/) | 2 | — | Missing rule for bound and deduplicating helpers. | Verify more versions against copied helpers, neighboring packages and plugin-only builds before adding references. |
| [clsx](../catalog/technologies/c/clsx/) | 1 | — | Missing rule for a string-only implementation. | Verify more versions against copied helpers, neighboring packages and plugin-only builds before adding references. |
| [d3-ease](../catalog/technologies/d/d3-ease/) | 1 | — | Ambiguous attribution. The retained linear implementation is numeric coercion. | Compare additional easing functions against native arithmetic controls. |
| [fast-deep-equal](../catalog/technologies/f/fast-deep-equal/) | 1 | — | Missing rule for an ES6 React entry. | Verify more versions against copied helpers, neighboring packages and plugin-only builds before adding references. |
| [fast-xml-parser](../catalog/technologies/f/fast-xml-parser/) | 1 | — | Ambiguous attribution. The entry re-exports a separate builder implementation. | Compare the builder alone against the parser and builder together. |
| [gl-matrix](../catalog/technologies/g/gl-matrix/) | 2 | — | Ambiguous attribution. The small helpers also ship in zrender or PixiJS. | Compare builds retaining an independent matrix function against both neighbors. |
| [gsap](../catalog/technologies/g/gsap/) | 1 | — | Missing rule for the standalone ScrollTrigger plugin. | Verify more versions against copied helpers, neighboring packages and plugin-only builds before adding references. |
| [jotai](../catalog/technologies/j/jotai/) | 1 | — | Ambiguous attribution. One direct source group survives in this build. | Test for a second independent source group with shared-dependency controls. |
| [ky](../catalog/technologies/k/ky/) | 1 | — | Ambiguous attribution. One direct source group survives in this build. | Test for a second independent source group with shared-dependency controls. |
| [lit](../catalog/technologies/l/lit/) | 2 | javascript | Ambiguous attribution. Lit and LitElement ship identical compatibility files. | Keep component, product and facade evidence separate. Test alternate non-compatibility entries. |
| [lodash-es](../catalog/technologies/l/lodash-es/) | 2 | javascript | Ambiguous attribution. The product family is observable across several packages. | Compare authored distributions and identical standalone helpers at family scope. |
| [mitt](../catalog/technologies/m/mitt/) | 1 | — | Missing rule for an older event bus. | Verify more versions against copied helpers, neighboring packages and plugin-only builds before adding references. |
| [motion](../catalog/technologies/m/motion/) | 1 | javascript | Ambiguous attribution of a thin adapter. Motion runtimes can arrive via framer-motion. | Retain the grouped result and compare standalone adapters. |
| [motion](../catalog/technologies/m/motion/) | 1 | — | Missing rule candidate. The Three.js adapter retains its own implementation. | Compare Three.js alone, motion-dom and alternative adapter builds before adding a signature. |
| [nanoid](../catalog/technologies/n/nanoid/) | 1 | — | Missing rule for a non-secure entry. | Verify more versions against copied helpers, neighboring packages and plugin-only builds before adding references. |
| [primereact](../catalog/technologies/p/primereact/) | 2 | — | Ambiguous attribution. A rendered button can share markup with other Prime products. | Isolate package-retaining component builds against PrimeVue and PrimeNG. |
| [radix-ui](../catalog/technologies/r/radix-ui/) | 2 | — | Ambiguous attribution. A viewport and wrapper alone can be copied or reimplemented. | Compare rendered controls against retained Scroll Area code from two releases. |
| [redux-thunk](../catalog/technologies/r/redux-thunk/) | 2 | javascript | Ambiguous attribution. The research-only middleware supplies insufficient independent evidence. | Keep below threshold until distinguishable from other small middleware. |
| [tanstack-react-query](../catalog/technologies/t/tanstack-react-query/) | 1 | — | Ambiguous attribution. One direct source group survives in this build. | Test for a second independent source group with shared-dependency controls. |

## supported (397)

### Recorded gaps (131)

Follow the entry link for the reason and the distribution that still needs investigation.

| Entry | Untested | Unavailable |
| --- | --- | --- |
| [ace](../catalog/technologies/a/ace/) | css, javascript | — |
| [ag-grid](../catalog/technologies/a/ag-grid/) | javascript | — |
| [akamai](../catalog/technologies/a/akamai/) | serverTiming | — |
| [alpinejs](../catalog/technologies/a/alpinejs/) | javascript | — |
| [amazon-cloudfront](../catalog/technologies/a/amazon-cloudfront/) | serverTiming | — |
| [analog](../catalog/technologies/a/analog/) | javascript | serverTiming, responseHeaders |
| [ant-design](../catalog/technologies/a/ant-design/) | timing, css | — |
| [apache](../catalog/technologies/a/apache/) | serverTiming, dom | — |
| [apache-wicket](../catalog/technologies/a/apache-wicket/) | javascript, css | responseHeaders, serverTiming |
| [asp-net](../catalog/technologies/a/asp-net/) | serverTiming, javascript, css | — |
| [astro](../catalog/technologies/a/astro/) | javascript, css | — |
| [aurelia](../catalog/technologies/a/aurelia/) | javascript | — |
| [backbone](../catalog/technologies/b/backbone/) | javascript | — |
| [bigcommerce](../catalog/technologies/b/bigcommerce/) | css, javascript, serverTiming, responseHeaders | runtime |
| [bitrix](../catalog/technologies/b/bitrix/) | css, javascript, serverTiming, responseHeaders | — |
| [blitz](../catalog/technologies/b/blitz/) | css | serverTiming |
| [bugsnag-js](../catalog/technologies/b/bugsnag-js/) | runtime | — |
| [caddy](../catalog/technologies/c/caddy/) | serverTiming, dom | — |
| [cafe24](../catalog/technologies/c/cafe24/) | css, javascript, serverTiming, responseHeaders | timing, runtime |
| [cloudflare](../catalog/technologies/c/cloudflare/) | serverTiming | — |
| [cloudflare-turnstile](../catalog/technologies/c/cloudflare-turnstile/) | css | runtime, javascript, serverTiming, responseHeaders |
| [codemirror](../catalog/technologies/c/codemirror/) | css, javascript | — |
| [contact-form-7](../catalog/technologies/c/contact-form-7/) | runtime, javascript, css, responseHeaders, serverTiming | — |
| [cookiebot](../catalog/technologies/c/cookiebot/) | css | runtime, javascript, serverTiming, responseHeaders |
| [d3-array](../catalog/technologies/d/d3-array/) | resources, timing | — |
| [d3-shape](../catalog/technologies/d/d3-shape/) | resources, timing | — |
| [datatables](../catalog/technologies/d/datatables/) | javascript | — |
| [discourse](../catalog/technologies/d/discourse/) | css, javascript, serverTiming, responseHeaders | runtime |
| [django](../catalog/technologies/d/django/) | responseHeaders, resources, javascript, css, serverTiming | — |
| [dojo-toolkit](../catalog/technologies/d/dojo-toolkit/) | javascript | — |
| [drupal](../catalog/technologies/d/drupal/) | javascript, css, responseHeaders, serverTiming | — |
| [echarts](../catalog/technologies/e/echarts/) | javascript | — |
| [effect-ui](../catalog/technologies/e/effect-ui/) | resources, timing | — |
| [elementor](../catalog/technologies/e/elementor/) | css, javascript, serverTiming, responseHeaders | — |
| [emotion](../catalog/technologies/e/emotion/) | javascript | — |
| [expo-router](../catalog/technologies/e/expo-router/) | css | responseHeaders, serverTiming |
| [express](../catalog/technologies/e/express/) | serverTiming | — |
| [ext-js](../catalog/technologies/e/ext-js/) | javascript | — |
| [fastly](../catalog/technologies/f/fastly/) | serverTiming | — |
| [font-awesome](../catalog/technologies/f/font-awesome/) | javascript | css |
| [framer](../catalog/technologies/f/framer/) | css, javascript, serverTiming, responseHeaders | runtime |
| [fresh](../catalog/technologies/f/fresh/) | css, javascript, serverTiming, responseHeaders | timing |
| [gatsby](../catalog/technologies/g/gatsby/) | css | — |
| [gl-matrix](../catalog/technologies/g/gl-matrix/) | resources, timing | — |
| [hcaptcha](../catalog/technologies/h/hcaptcha/) | css, runtime, javascript | serverTiming, responseHeaders |
| [headless-ui](../catalog/technologies/h/headless-ui/) | javascript | — |
| [htmx](../catalog/technologies/h/htmx/) | javascript | — |
| [hubspot](../catalog/technologies/h/hubspot/) | css, serverTiming, javascript | — |
| [hydrogen](../catalog/technologies/h/hydrogen/) | css | responseHeaders, serverTiming |
| [iis](../catalog/technologies/i/iis/) | serverTiming, dom | — |
| [inertia-js](../catalog/technologies/i/inertia-js/) | css, javascript, serverTiming, responseHeaders | — |
| [intercom](../catalog/technologies/i/intercom/) | javascript | — |
| [intercooler](../catalog/technologies/i/intercooler/) | javascript | — |
| [jakarta-faces](../catalog/technologies/j/jakarta-faces/) | javascript | serverTiming, responseHeaders |
| [jquery](../catalog/technologies/j/jquery/) | javascript | — |
| [jquery-ui](../catalog/technologies/j/jquery-ui/) | javascript | — |
| [jszip](../catalog/technologies/j/jszip/) | resources, timing, runtime | — |
| [judge-me](../catalog/technologies/j/judge-me/) | runtime, timing | — |
| [katex](../catalog/technologies/k/katex/) | — | javascript |
| [knockout](../catalog/technologies/k/knockout/) | javascript | — |
| [laravel](../catalog/technologies/l/laravel/) | responseHeaders, resources, javascript, css, serverTiming | — |
| [leaflet](../catalog/technologies/l/leaflet/) | — | javascript |
| [linkedin-insight-tag](../catalog/technologies/l/linkedin-insight-tag/) | javascript | — |
| [lit-element](../catalog/technologies/l/lit-element/) | resources | — |
| [livewire](../catalog/technologies/l/livewire/) | javascript, serverTiming, responseHeaders | — |
| [localforage](../catalog/technologies/l/localforage/) | runtime, resources, timing | — |
| [magento](../catalog/technologies/m/magento/) | css, javascript | serverTiming, responseHeaders |
| [mantine](../catalog/technologies/m/mantine/) | javascript | — |
| [marked](../catalog/technologies/m/marked/) | runtime | — |
| [marko](../catalog/technologies/m/marko/) | javascript | — |
| [mathjax](../catalog/technologies/m/mathjax/) | — | javascript |
| [mediawiki](../catalog/technologies/m/mediawiki/) | css, javascript, serverTiming, responseHeaders | — |
| [meta-pixel](../catalog/technologies/m/meta-pixel/) | runtime | — |
| [meteor](../catalog/technologies/m/meteor/) | css, javascript, serverTiming, responseHeaders | timing |
| [mithril](../catalog/technologies/m/mithril/) | javascript | — |
| [mochi](../catalog/technologies/m/mochi/) | javascript | css |
| [mui](../catalog/technologies/m/mui/) | timing, css | — |
| [netlify](../catalog/technologies/n/netlify/) | serverTiming | — |
| [next-js](../catalog/technologies/n/next-js/) | css, serverTiming, javascript | — |
| [nginx](../catalog/technologies/n/nginx/) | serverTiming | — |
| [nuxt](../catalog/technologies/n/nuxt/) | css | — |
| [phoenix-liveview](../catalog/technologies/p/phoenix-liveview/) | css, javascript, serverTiming, responseHeaders | — |
| [php](../catalog/technologies/p/php/) | serverTiming, dom | — |
| [polymer](../catalog/technologies/p/polymer/) | javascript | — |
| [prestashop](../catalog/technologies/p/prestashop/) | css, javascript, serverTiming | responseHeaders |
| [primereact](../catalog/technologies/p/primereact/) | javascript | — |
| [quasar](../catalog/technologies/q/quasar/) | css | — |
| [quill](../catalog/technologies/q/quill/) | css, javascript | — |
| [qwik-city](../catalog/technologies/q/qwik-city/) | css | responseHeaders, serverTiming |
| [radix-ui](../catalog/technologies/r/radix-ui/) | javascript | — |
| [rails](../catalog/technologies/r/rails/) | responseHeaders, resources, javascript, css, serverTiming | — |
| [railway](../catalog/technologies/r/railway/) | serverTiming | — |
| [react-router](../catalog/technologies/r/react-router/) | javascript, css, responseHeaders, serverTiming | — |
| [redwoodjs](../catalog/technologies/r/redwoodjs/) | javascript, css, serverTiming, responseHeaders | — |
| [redwoodsdk](../catalog/technologies/r/redwoodsdk/) | javascript, css, serverTiming, responseHeaders | — |
| [remix](../catalog/technologies/r/remix/) | javascript, css | responseHeaders, serverTiming |
| [riot](../catalog/technologies/r/riot/) | javascript | — |
| [select2](../catalog/technologies/s/select2/) | — | javascript |
| [shopify](../catalog/technologies/s/shopify/) | runtime, timing | — |
| [slick-carousel](../catalog/technologies/s/slick-carousel/) | javascript | — |
| [solid](../catalog/technologies/s/solid/) | timing | — |
| [solidstart](../catalog/technologies/s/solidstart/) | css | responseHeaders, serverTiming |
| [splide](../catalog/technologies/s/splide/) | — | javascript |
| [spring](../catalog/technologies/s/spring/) | responseHeaders, resources, javascript, css, serverTiming | — |
| [sproutcore](../catalog/technologies/s/sproutcore/) | resources, timing | — |
| [squarespace](../catalog/technologies/s/squarespace/) | css, serverTiming, javascript | — |
| [stimulus](../catalog/technologies/s/stimulus/) | javascript | — |
| [stripe](../catalog/technologies/s/stripe/) | css, runtime, javascript | serverTiming, responseHeaders |
| [styled-components](../catalog/technologies/s/styled-components/) | javascript, serverTiming, responseHeaders | — |
| [sveltekit](../catalog/technologies/s/sveltekit/) | javascript, css | — |
| [swiper](../catalog/technologies/s/swiper/) | — | javascript |
| [symfony-ux-live-component](../catalog/technologies/s/symfony-ux-live-component/) | javascript, css | responseHeaders, serverTiming |
| [tanstack-start](../catalog/technologies/t/tanstack-start/) | javascript, css | responseHeaders, serverTiming |
| [tiendanube](../catalog/technologies/t/tiendanube/) | css, javascript, serverTiming, responseHeaders | runtime |
| [tilda](../catalog/technologies/t/tilda/) | css, runtime, javascript, serverTiming, responseHeaders | — |
| [tinymce](../catalog/technologies/t/tinymce/) | css, javascript | — |
| [turbo](../catalog/technologies/t/turbo/) | javascript | — |
| [typeform](../catalog/technologies/t/typeform/) | css, javascript | serverTiming, responseHeaders |
| [typo3](../catalog/technologies/t/typo3/) | runtime, javascript, serverTiming, responseHeaders | timing |
| [ui5](../catalog/technologies/u/ui5/) | javascript | — |
| [uikit](../catalog/technologies/u/uikit/) | timing, css | — |
| [vaadin-flow](../catalog/technologies/v/vaadin-flow/) | javascript | serverTiming, responseHeaders |
| [vercel](../catalog/technologies/v/vercel/) | serverTiming | — |
| [video-js](../catalog/technologies/v/video-js/) | javascript, serverTiming, responseHeaders | — |
| [vike](../catalog/technologies/v/vike/) | javascript, css | responseHeaders, serverTiming |
| [vuetify](../catalog/technologies/v/vuetify/) | css | — |
| [waku](../catalog/technologies/w/waku/) | javascript, css, serverTiming, responseHeaders | — |
| [webflow](../catalog/technologies/w/webflow/) | timing | — |
| [woocommerce](../catalog/technologies/w/woocommerce/) | css, javascript, serverTiming, responseHeaders | — |
| [wpforms](../catalog/technologies/w/wpforms/) | runtime, javascript, css, responseHeaders, serverTiming | — |
| [yui](../catalog/technologies/y/yui/) | javascript | — |

### No research record (206)

Check existing tests, notes and independent reports before assigning new research.

- **A** [affirm](../catalog/technologies/a/affirm/), [ajv](../catalog/technologies/a/ajv/), [akita](../catalog/technologies/a/akita/), [angular-localize](../catalog/technologies/a/angular-localize/), [angular-material](../catalog/technologies/a/angular-material/), [angular-router](../catalog/technologies/a/angular-router/), [animejs](../catalog/technologies/a/animejs/), [antora](../catalog/technologies/a/antora/), [apollo-client](../catalog/technologies/a/apollo-client/), [apple-pay](../catalog/technologies/a/apple-pay/), [arktype](../catalog/technologies/a/arktype/), [axios](../catalog/technologies/a/axios/)
- **B** [big-js](../catalog/technologies/b/big-js/), [bits-ui](../catalog/technologies/b/bits-ui/), [blogger](../catalog/technologies/b/blogger/)
- **C** [canvas-confetti](../catalog/technologies/c/canvas-confetti/), [cart-functionality](../catalog/technologies/c/cart-functionality/), [cdnjs](../catalog/technologies/c/cdnjs/), [chakra-ui](../catalog/technologies/c/chakra-ui/), [chroma-js](../catalog/technologies/c/chroma-js/), [cloudflare-pages](../catalog/technologies/c/cloudflare-pages/), [cloudflare-web-analytics](../catalog/technologies/c/cloudflare-web-analytics/), [cloudflare-workers](../catalog/technologies/c/cloudflare-workers/), [concrete-cms](../catalog/technologies/c/concrete-cms/), [conform-to-react](../catalog/technologies/c/conform-to-react/), [conform-to-zod](../catalog/technologies/c/conform-to-zod/), [contao](../catalog/technologies/c/contao/), [culori](../catalog/technologies/c/culori/)
- **D** [d3-color](../catalog/technologies/d/d3-color/), [d3-ease](../catalog/technologies/d/d3-ease/), [d3-format](../catalog/technologies/d/d3-format/), [d3-interpolate](../catalog/technologies/d/d3-interpolate/), [d3-path](../catalog/technologies/d/d3-path/), [d3-scale](../catalog/technologies/d/d3-scale/), [d3-selection](../catalog/technologies/d/d3-selection/), [d3-time](../catalog/technologies/d/d3-time/), [daisyui](../catalog/technologies/d/daisyui/), [date-fns](../catalog/technologies/d/date-fns/), [dayjs](../catalog/technologies/d/dayjs/), [dexie](../catalog/technologies/d/dexie/), [docusaurus](../catalog/technologies/d/docusaurus/), [duda](../catalog/technologies/d/duda/)
- **E** [effect](../catalog/technologies/e/effect/), [effector](../catalog/technologies/e/effector/)
- **F** [fast-xml-parser](../catalog/technologies/f/fast-xml-parser/), [fastest-validator](../catalog/technologies/f/fastest-validator/), [fern](../catalog/technologies/f/fern/), [final-form](../catalog/technologies/f/final-form/), [firebase-hosting](../catalog/technologies/f/firebase-hosting/), [floating-ui-core](../catalog/technologies/f/floating-ui-core/), [floating-ui-dom](../catalog/technologies/f/floating-ui-dom/), [fluent-bundle](../catalog/technologies/f/fluent-bundle/), [fly-io](../catalog/technologies/f/fly-io/), [formkit-vue](../catalog/technologies/f/formkit-vue/), [foundation-sites](../catalog/technologies/f/foundation-sites/)
- **G** [ghost](../catalog/technologies/g/ghost/), [gitbook](../catalog/technologies/g/gitbook/), [globalize](../catalog/technologies/g/globalize/), [google-analytics](../catalog/technologies/g/google-analytics/), [google-sites](../catalog/technologies/g/google-sites/), [govuk-frontend](../catalog/technologies/g/govuk-frontend/), [graphql-request](../catalog/technologies/g/graphql-request/), [gsap](../catalog/technologies/g/gsap/)
- **H** [heroku](../catalog/technologies/h/heroku/), [hexo](../catalog/technologies/h/hexo/), [highlight-js](../catalog/technologies/h/highlight-js/), [honkit](../catalog/technologies/h/honkit/), [hookform-resolvers](../catalog/technologies/h/hookform-resolvers/), [hotjar](../catalog/technologies/h/hotjar/), [htm](../catalog/technologies/h/htm/), [hugo](../catalog/technologies/h/hugo/)
- **I** [i18next](../catalog/technologies/i/i18next/), [idb](../catalog/technologies/i/idb/), [immer](../catalog/technologies/i/immer/), [intl-messageformat](../catalog/technologies/i/intl-messageformat/), [io-ts](../catalog/technologies/i/io-ts/), [ionic](../catalog/technologies/i/ionic/)
- **J** [joomla](../catalog/technologies/j/joomla/), [jotai](../catalog/technologies/j/jotai/), [jquery-validation](../catalog/technologies/j/jquery-validation/), [json-ld](../catalog/technologies/j/json-ld/)
- **K** [klaviyo](../catalog/technologies/k/klaviyo/), [klaviyo-reviews](../catalog/technologies/k/klaviyo-reviews/), [ky](../catalog/technologies/k/ky/)
- **L** [legend-state](../catalog/technologies/l/legend-state/), [lingui-core](../catalog/technologies/l/lingui-core/), [lit](../catalog/technologies/l/lit/), [lit-localize](../catalog/technologies/l/lit-localize/), [lodash-es](../catalog/technologies/l/lodash-es/), [luxon](../catalog/technologies/l/luxon/)
- **M** [mdbook](../catalog/technologies/m/mdbook/), [mintlify](../catalog/technologies/m/mintlify/), [mkdocs-material](../catalog/technologies/m/mkdocs-material/), [mobx](../catalog/technologies/m/mobx/), [mobx-state-tree](../catalog/technologies/m/mobx-state-tree/), [modular-forms-solid](../catalog/technologies/m/modular-forms-solid/), [moment](../catalog/technologies/m/moment/), [motion](../catalog/technologies/m/motion/), [msgpackr](../catalog/technologies/m/msgpackr/)
- **N** [nanostores](../catalog/technologies/n/nanostores/), [navigo](../catalog/technologies/n/navigo/), [ngrx-data](../catalog/technologies/n/ngrx-data/), [ngrx-signals](../catalog/technologies/n/ngrx-signals/), [ngrx-store](../catalog/technologies/n/ngrx-store/), [ngx-translate](../catalog/technologies/n/ngx-translate/), [ngxs-store](../catalog/technologies/n/ngxs-store/), [node-polyglot](../catalog/technologies/n/node-polyglot/), [numeral](../catalog/technologies/n/numeral/)
- **O** [odoo](../catalog/technologies/o/odoo/), [ofetch](../catalog/technologies/o/ofetch/), [open-graph](../catalog/technologies/o/open-graph/)
- **P** [page-js](../catalog/technologies/p/page-js/), [pako](../catalog/technologies/p/pako/), [papaparse](../catalog/technologies/p/papaparse/), [paraglide-js](../catalog/technologies/p/paraglide-js/), [parsleyjs](../catalog/technologies/p/parsleyjs/), [picocss](../catalog/technologies/p/picocss/), [pinia](../catalog/technologies/p/pinia/), [pinia-colada](../catalog/technologies/p/pinia-colada/), [plausible](../catalog/technologies/p/plausible/), [preact-router](../catalog/technologies/p/preact-router/), [preact-signals](../catalog/technologies/p/preact-signals/), [preact-signals-core](../catalog/technologies/p/preact-signals-core/), [primeng](../catalog/technologies/p/primeng/), [primer-css](../catalog/technologies/p/primer-css/), [primevue](../catalog/technologies/p/primevue/), [priority-hints](../catalog/technologies/p/priority-hints/), [prismjs](../catalog/technologies/p/prismjs/), [publii](../catalog/technologies/p/publii/), [purecss](../catalog/technologies/p/purecss/)
- **Q** [qs](../catalog/technologies/q/qs/), [quarto](../catalog/technologies/q/quarto/)
- **R** [ramda](../catalog/technologies/r/ramda/), [react-final-form](../catalog/technologies/r/react-final-form/), [react-hook-form](../catalog/technologies/r/react-hook-form/), [react-i18next](../catalog/technologies/r/react-i18next/), [react-intl](../catalog/technologies/r/react-intl/), [react-redux](../catalog/technologies/r/react-redux/), [readme](../catalog/technologies/r/readme/), [recoil](../catalog/technologies/r/recoil/), [redux](../catalog/technologies/r/redux/), [redux-persist](../catalog/technologies/r/redux-persist/), [redux-saga](../catalog/technologies/r/redux-saga/), [redux-toolkit](../catalog/technologies/r/redux-toolkit/), [reka-ui](../catalog/technologies/r/reka-ui/), [relay-runtime](../catalog/technologies/r/relay-runtime/), [rematch](../catalog/technologies/r/rematch/), [render](../catalog/technologies/r/render/), [reselect](../catalog/technologies/r/reselect/), [router5](../catalog/technologies/r/router5/), [rtk-query](../catalog/technologies/r/rtk-query/), [runtypes](../catalog/technologies/r/runtypes/), [rxjs](../catalog/technologies/r/rxjs/)
- **S** [sanitize-html](../catalog/technologies/s/sanitize-html/), [shoelace](../catalog/technologies/s/shoelace/), [smile](../catalog/technologies/s/smile/), [solid-router](../catalog/technologies/s/solid-router/), [spip](../catalog/technologies/s/spip/), [starlight](../catalog/technologies/s/starlight/), [superjson](../catalog/technologies/s/superjson/), [superstruct](../catalog/technologies/s/superstruct/), [svelte-i18n](../catalog/technologies/s/svelte-i18n/), [svelte-spa-router](../catalog/technologies/s/svelte-spa-router/), [sveltekit-superforms](../catalog/technologies/s/sveltekit-superforms/), [swr](../catalog/technologies/s/swr/)
- **T** [tailwind-merge](../catalog/technologies/t/tailwind-merge/), [tanstack-form](../catalog/technologies/t/tanstack-form/), [tanstack-query](../catalog/technologies/t/tanstack-query/), [tanstack-react-query](../catalog/technologies/t/tanstack-react-query/), [tanstack-router](../catalog/technologies/t/tanstack-router/), [tanstack-store](../catalog/technologies/t/tanstack-store/), [tanstack-svelte-query](../catalog/technologies/t/tanstack-svelte-query/), [tanstack-vue-query](../catalog/technologies/t/tanstack-vue-query/), [tanstack-zod-form-adapter](../catalog/technologies/t/tanstack-zod-form-adapter/), [tolgee-web](../catalog/technologies/t/tolgee-web/), [transloco](../catalog/technologies/t/transloco/), [trpc-client](../catalog/technologies/t/trpc-client/), [twitter-cards](../catalog/technologies/t/twitter-cards/), [typebox](../catalog/technologies/t/typebox/)
- **U** [ui-router-angularjs](../catalog/technologies/u/ui-router-angularjs/), [urql-core](../catalog/technologies/u/urql-core/), [uswds](../catalog/technologies/u/uswds/), [uuid](../catalog/technologies/u/uuid/)
- **V** [vaadin-router](../catalog/technologies/v/vaadin-router/), [valibot](../catalog/technologies/v/valibot/), [valtio](../catalog/technologies/v/valtio/), [vee-validate](../catalog/technologies/v/vee-validate/), [vee-validate-zod](../catalog/technologies/v/vee-validate-zod/), [vest](../catalog/technologies/v/vest/), [vitepress](../catalog/technologies/v/vitepress/), [vue-i18n](../catalog/technologies/v/vue-i18n/), [vue-router](../catalog/technologies/v/vue-router/), [vuelidate](../catalog/technologies/v/vuelidate/), [vuepress](../catalog/technologies/v/vuepress/), [vueuse-core](../catalog/technologies/v/vueuse-core/), [vuex](../catalog/technologies/v/vuex/)
- **W** [web-app-manifest](../catalog/technologies/w/web-app-manifest/), [web-awesome](../catalog/technologies/w/web-awesome/), [wordpress](../catalog/technologies/w/wordpress/), [wouter](../catalog/technologies/w/wouter/), [wuchale](../catalog/technologies/w/wuchale/)
- **X** [xstate](../catalog/technologies/x/xstate/)
- **Y** [yaml](../catalog/technologies/y/yaml/), [yup](../catalog/technologies/y/yup/)
- **Z** [zensical](../catalog/technologies/z/zensical/), [zod](../catalog/technologies/z/zod/)

## experimental (5)

### [dompurify](../catalog/technologies/d/dompurify/)

Evidence — fingerprint. Trace slash-admin votes and compare sanitizer lookalikes. Package evidence cannot establish sanitized output.

- No research record.

### [fflate](../catalog/technologies/f/fflate/)

Evidence — fingerprint. Check rrweb Player attribution against independent compression implementations and bundled copies.

- No research record.

### [formik](../catalog/technologies/f/formik/)

Evidence — fingerprint. Bundled applications and published browser builds passed one independent holdout. Small leaf-only imports can fall below the threshold.

- resources — CDN script URLs for formik.umd.production.min.js exist on older 2.0–2.1 releases, but bundled applications rename assets and Formik 2.2+ dropped UMD distributions from npm dist.

### [joi](../catalog/technologies/j/joi/)

Evidence — fingerprint. Trace Swagger UI and Editor votes against unrelated code and repeat with independent applications.

- No research record.

### [markdown-it](../catalog/technologies/m/markdown-it/)

Evidence — fingerprint. Resolve suspected Swagger attribution errors. Compare server-rendered plugin output against Marked and hand-authored HTML.

- runtime — Compare browser builds with bundled imports and globals supplied by unrelated code. Server-only rendering exposes no client binding.

## research (8)

### [classnames](../catalog/technologies/c/classnames/)

Evidence — fingerprint. A class name helper is often transitive. Demonstrate value beyond dependency inventory and compare with clsx.

- No research record.

### [clsx](../catalog/technologies/c/clsx/)

Evidence — fingerprint. A class name helper is often transitive. Compare minimal builds with classnames and document a useful standalone claim.

- No research record.

### [eventemitter3](../catalog/technologies/e/eventemitter3/)

Evidence — fingerprint. Resolve slash-admin attribution and assess whether a shared emitter warrants a standalone finding.

- No research record.

### [events](../catalog/technologies/e/events/)

Evidence — fingerprint. Resolve Swagger Editor attribution and distinguish a bundled Node compatibility shim from application use.

- No research record.

### [fast-deep-equal](../catalog/technologies/f/fast-deep-equal/)

Evidence — fingerprint. A bundled equality helper says little about the stack. Establish a useful product claim and distinguish copied implementations.

- No research record.

### [mitt](../catalog/technologies/m/mitt/)

Evidence — fingerprint. Resolve rrweb Player attribution and distinguish embedded event helpers from a deliberate product choice.

- No research record.

### [nanoid](../catalog/technologies/n/nanoid/)

Evidence — fingerprint. Only 2/12 builds matched. Compare minimal exports and copied ID generators before surfacing this utility.

- No research record.

### [redux-thunk](../catalog/technologies/r/redux-thunk/)

Evidence — fingerprint. Only one accepted key, below the two-key threshold. Find independent evidence across standalone builds and Redux lookalikes.

- No research record.

## retired (0)
