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

## supported (634)

### Recorded gaps (160)

Follow the entry link for the reason and the distribution that still needs investigation.

| Entry | Untested | Unavailable |
| --- | --- | --- |
| [ace](../catalog/technologies/a/ace/) | css, javascript | — |
| [ag-grid](../catalog/technologies/a/ag-grid/) | javascript | — |
| [akamai](../catalog/technologies/a/akamai/) | serverTiming | — |
| [alpinejs](../catalog/technologies/a/alpinejs/) | javascript | — |
| [analog](../catalog/technologies/a/analog/) | javascript | serverTiming, responseHeaders |
| [ant-design](../catalog/technologies/a/ant-design/) | timing, css | — |
| [aos](../catalog/technologies/a/aos/) | javascript | — |
| [apache](../catalog/technologies/a/apache/) | serverTiming, dom | — |
| [apache-wicket](../catalog/technologies/a/apache-wicket/) | javascript, css | responseHeaders, serverTiming |
| [asp-net](../catalog/technologies/a/asp-net/) | serverTiming, javascript, css | — |
| [astro](../catalog/technologies/a/astro/) | javascript, css | — |
| [aurelia](../catalog/technologies/a/aurelia/) | javascript | — |
| [auth0-browser](../catalog/technologies/a/auth0-browser/) | javascript | — |
| [backbone](../catalog/technologies/b/backbone/) | javascript | — |
| [bigcommerce](../catalog/technologies/b/bigcommerce/) | css, javascript, serverTiming, responseHeaders | runtime |
| [bitrix](../catalog/technologies/b/bitrix/) | css, javascript, serverTiming, responseHeaders | — |
| [blitz](../catalog/technologies/b/blitz/) | css | serverTiming |
| [bugsnag-js](../catalog/technologies/b/bugsnag-js/) | runtime | — |
| [caddy](../catalog/technologies/c/caddy/) | serverTiming, dom | — |
| [cafe24](../catalog/technologies/c/cafe24/) | css, javascript, serverTiming, responseHeaders | timing, runtime |
| [checkout-com](../catalog/technologies/c/checkout-com/) | javascript | — |
| [clerk](../catalog/technologies/c/clerk/) | javascript | — |
| [cloudflare-turnstile](../catalog/technologies/c/cloudflare-turnstile/) | css | runtime, javascript, serverTiming, responseHeaders |
| [codemirror](../catalog/technologies/c/codemirror/) | css, javascript | — |
| [contact-form-7](../catalog/technologies/c/contact-form-7/) | runtime, javascript, css, responseHeaders, serverTiming | — |
| [contentsquare](../catalog/technologies/c/contentsquare/) | timing | — |
| [cookiebot](../catalog/technologies/c/cookiebot/) | css | runtime, javascript, serverTiming, responseHeaders |
| [d3-array](../catalog/technologies/d/d3-array/) | resources, timing | — |
| [d3-shape](../catalog/technologies/d/d3-shape/) | resources, timing | — |
| [datadome](../catalog/technologies/d/datadome/) | — | javascript |
| [datatables](../catalog/technologies/d/datatables/) | javascript | — |
| [descope](../catalog/technologies/d/descope/) | javascript | — |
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
| [farm](../catalog/technologies/f/farm/) | javascript | — |
| [fastly](../catalog/technologies/f/fastly/) | serverTiming | — |
| [firebase-auth](../catalog/technologies/f/firebase-auth/) | javascript | — |
| [font-awesome](../catalog/technologies/f/font-awesome/) | javascript | css |
| [framer](../catalog/technologies/f/framer/) | css, javascript, serverTiming, responseHeaders | runtime |
| [fresh](../catalog/technologies/f/fresh/) | css, javascript, serverTiming, responseHeaders | timing |
| [gatsby](../catalog/technologies/g/gatsby/) | css | — |
| [gl-matrix](../catalog/technologies/g/gl-matrix/) | resources, timing | — |
| [google-adsense](../catalog/technologies/g/google-adsense/) | dom | — |
| [google-identity-services](../catalog/technologies/g/google-identity-services/) | dom | — |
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
| [lenis](../catalog/technologies/l/lenis/) | javascript | — |
| [linkedin-insight-tag](../catalog/technologies/l/linkedin-insight-tag/) | javascript | — |
| [lit-element](../catalog/technologies/l/lit-element/) | resources | — |
| [livewire](../catalog/technologies/l/livewire/) | javascript, serverTiming, responseHeaders | — |
| [localforage](../catalog/technologies/l/localforage/) | runtime, resources, timing | — |
| [lottie-web](../catalog/technologies/l/lottie-web/) | javascript | — |
| [lytics](../catalog/technologies/l/lytics/) | timing | — |
| [magento](../catalog/technologies/m/magento/) | css, javascript | serverTiming, responseHeaders |
| [mantine](../catalog/technologies/m/mantine/) | javascript | — |
| [marked](../catalog/technologies/m/marked/) | runtime | — |
| [marko](../catalog/technologies/m/marko/) | javascript | — |
| [mathjax](../catalog/technologies/m/mathjax/) | — | javascript |
| [matomo-tag-manager](../catalog/technologies/m/matomo-tag-manager/) | timing | — |
| [mediawiki](../catalog/technologies/m/mediawiki/) | css, javascript, serverTiming, responseHeaders | — |
| [meta-pixel](../catalog/technologies/m/meta-pixel/) | runtime | — |
| [meteor](../catalog/technologies/m/meteor/) | css, javascript, serverTiming, responseHeaders | timing |
| [mithril](../catalog/technologies/m/mithril/) | javascript | — |
| [moast](../catalog/technologies/m/moast/) | timing | — |
| [mochi](../catalog/technologies/m/mochi/) | javascript | css |
| [mouseflow](../catalog/technologies/m/mouseflow/) | timing | — |
| [msal-browser](../catalog/technologies/m/msal-browser/) | javascript | — |
| [mui](../catalog/technologies/m/mui/) | timing, css | — |
| [netlify](../catalog/technologies/n/netlify/) | serverTiming | — |
| [next-js](../catalog/technologies/n/next-js/) | css, serverTiming, javascript | — |
| [nginx](../catalog/technologies/n/nginx/) | serverTiming | — |
| [nuxt](../catalog/technologies/n/nuxt/) | css | — |
| [paddle-checkout](../catalog/technologies/p/paddle-checkout/) | runtime | — |
| [phoenix-liveview](../catalog/technologies/p/phoenix-liveview/) | css, javascript, serverTiming, responseHeaders | — |
| [php](../catalog/technologies/p/php/) | serverTiming, dom | — |
| [piwik-pro-tag-manager](../catalog/technologies/p/piwik-pro-tag-manager/) | timing | — |
| [polymer](../catalog/technologies/p/polymer/) | javascript | — |
| [prestashop](../catalog/technologies/p/prestashop/) | css, javascript, serverTiming | responseHeaders |
| [primereact](../catalog/technologies/p/primereact/) | javascript | — |
| [pushowl](../catalog/technologies/p/pushowl/) | resources | — |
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
| [rive](../catalog/technologies/r/rive/) | javascript | — |
| [sap-emarsys-web-extend](../catalog/technologies/s/sap-emarsys-web-extend/) | timing | — |
| [scrollreveal](../catalog/technologies/s/scrollreveal/) | javascript | — |
| [segment](../catalog/technologies/s/segment/) | timing | — |
| [select2](../catalog/technologies/s/select2/) | — | javascript |
| [shopify](../catalog/technologies/s/shopify/) | runtime, timing | — |
| [sift](../catalog/technologies/s/sift/) | — | javascript |
| [slick-carousel](../catalog/technologies/s/slick-carousel/) | javascript | — |
| [snowpack](../catalog/technologies/s/snowpack/) | javascript | — |
| [snowplow-browser-tracker](../catalog/technologies/s/snowplow-browser-tracker/) | javascript | — |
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
| [tealium-iq](../catalog/technologies/t/tealium-iq/) | timing | — |
| [tiendanube](../catalog/technologies/t/tiendanube/) | css, javascript, serverTiming, responseHeaders | runtime |
| [tilda](../catalog/technologies/t/tilda/) | css, runtime, javascript, serverTiming, responseHeaders | — |
| [tinymce](../catalog/technologies/t/tinymce/) | css, javascript | — |
| [treasure-data](../catalog/technologies/t/treasure-data/) | timing | — |
| [turbo](../catalog/technologies/t/turbo/) | javascript | — |
| [typeform](../catalog/technologies/t/typeform/) | css, javascript | serverTiming, responseHeaders |
| [typo3](../catalog/technologies/t/typo3/) | runtime, javascript, serverTiming, responseHeaders | timing |
| [ui5](../catalog/technologies/u/ui5/) | javascript | — |
| [uikit](../catalog/technologies/u/uikit/) | timing, css | — |
| [vaadin-flow](../catalog/technologies/v/vaadin-flow/) | javascript | serverTiming, responseHeaders |
| [vercel](../catalog/technologies/v/vercel/) | serverTiming | — |
| [video-js](../catalog/technologies/v/video-js/) | javascript, serverTiming, responseHeaders | — |
| [vike](../catalog/technologies/v/vike/) | javascript, css | responseHeaders, serverTiming |
| [vite](../catalog/technologies/v/vite/) | timing | — |
| [vuetify](../catalog/technologies/v/vuetify/) | css | — |
| [waku](../catalog/technologies/w/waku/) | javascript, css, serverTiming, responseHeaders | — |
| [webflow](../catalog/technologies/w/webflow/) | timing | — |
| [woocommerce](../catalog/technologies/w/woocommerce/) | css, javascript, serverTiming, responseHeaders | — |
| [wpforms](../catalog/technologies/w/wpforms/) | runtime, javascript, css, responseHeaders, serverTiming | — |
| [yui](../catalog/technologies/y/yui/) | javascript | — |

### No research record (361)

Check existing tests, notes and independent reports before assigning new research.

- **A** [ab-tasty-web](../catalog/technologies/a/ab-tasty-web/), [accessibe](../catalog/technologies/a/accessibe/), [activecampaign](../catalog/technologies/a/activecampaign/), [addsearch](../catalog/technologies/a/addsearch/), [addtoany](../catalog/technologies/a/addtoany/), [adobe-fonts](../catalog/technologies/a/adobe-fonts/), [adyen](../catalog/technologies/a/adyen/), [affirm](../catalog/technologies/a/affirm/), [afterpay](../catalog/technologies/a/afterpay/), [ajv](../catalog/technologies/a/ajv/), [akamai-mpulse](../catalog/technologies/a/akamai-mpulse/), [akita](../catalog/technologies/a/akita/), [algolia](../catalog/technologies/a/algolia/), [all-in-one-accessibility](../catalog/technologies/a/all-in-one-accessibility/), [all-in-one-seo](../catalog/technologies/a/all-in-one-seo/), [amap](../catalog/technologies/a/amap/), [amazon-cloudwatch-rum](../catalog/technologies/a/amazon-cloudwatch-rum/), [angular-localize](../catalog/technologies/a/angular-localize/), [angular-material](../catalog/technologies/a/angular-material/), [angular-router](../catalog/technologies/a/angular-router/), [animejs](../catalog/technologies/a/animejs/), [antora](../catalog/technologies/a/antora/), [apollo-client](../catalog/technologies/a/apollo-client/), [appdynamics-browser-rum](../catalog/technologies/a/appdynamics-browser-rum/), [apple-mapkit-js](../catalog/technologies/a/apple-mapkit-js/), [apple-pay](../catalog/technologies/a/apple-pay/), [arcgis-maps-sdk-js](../catalog/technologies/a/arcgis-maps-sdk-js/), [arktype](../catalog/technologies/a/arktype/), [athos-commerce](../catalog/technologies/a/athos-commerce/), [attentive](../catalog/technologies/a/attentive/), [autoptimize](../catalog/technologies/a/autoptimize/), [avada-seo](../catalog/technologies/a/avada-seo/), [axeptio](../catalog/technologies/a/axeptio/), [axios](../catalog/technologies/a/axios/)
- **B** [bazaarvoice](../catalog/technologies/b/bazaarvoice/), [big-js](../catalog/technologies/b/big-js/), [bits-ui](../catalog/technologies/b/bits-ui/), [blogger](../catalog/technologies/b/blogger/), [bloomreach-discovery](../catalog/technologies/b/bloomreach-discovery/), [bogos](../catalog/technologies/b/bogos/), [boomerang](../catalog/technologies/b/boomerang/), [booster-page-speed-optimizer](../catalog/technologies/b/booster-page-speed-optimizer/), [braintree](../catalog/technologies/b/braintree/), [brevo](../catalog/technologies/b/brevo/), [brightcove-player](../catalog/technologies/b/brightcove-player/), [bunny-fonts](../catalog/technologies/b/bunny-fonts/)
- **C** [cal-com](../catalog/technologies/c/cal-com/), [calendly](../catalog/technologies/c/calendly/), [canvas-confetti](../catalog/technologies/c/canvas-confetti/), [cart-functionality](../catalog/technologies/c/cart-functionality/), [cdnjs](../catalog/technologies/c/cdnjs/), [chakra-ui](../catalog/technologies/c/chakra-ui/), [chatwoot](../catalog/technologies/c/chatwoot/), [chroma-js](../catalog/technologies/c/chroma-js/), [cloudflare-pages](../catalog/technologies/c/cloudflare-pages/), [cloudflare-stream](../catalog/technologies/c/cloudflare-stream/), [cloudflare-web-analytics](../catalog/technologies/c/cloudflare-web-analytics/), [cloudflare-workers](../catalog/technologies/c/cloudflare-workers/), [cloudinary](../catalog/technologies/c/cloudinary/), [complianz](../catalog/technologies/c/complianz/), [concrete-cms](../catalog/technologies/c/concrete-cms/), [conform-to-react](../catalog/technologies/c/conform-to-react/), [conform-to-zod](../catalog/technologies/c/conform-to-zod/), [consentmanager](../catalog/technologies/c/consentmanager/), [contao](../catalog/technologies/c/contao/), [cookie-control](../catalog/technologies/c/cookie-control/), [cookie-notice](../catalog/technologies/c/cookie-notice/), [cookieyes](../catalog/technologies/c/cookieyes/), [coveo](../catalog/technologies/c/coveo/), [crisp](../catalog/technologies/c/crisp/), [culori](../catalog/technologies/c/culori/), [cusrev](../catalog/technologies/c/cusrev/)
- **D** [d3-color](../catalog/technologies/d/d3-color/), [d3-ease](../catalog/technologies/d/d3-ease/), [d3-format](../catalog/technologies/d/d3-format/), [d3-interpolate](../catalog/technologies/d/d3-interpolate/), [d3-path](../catalog/technologies/d/d3-path/), [d3-scale](../catalog/technologies/d/d3-scale/), [d3-selection](../catalog/technologies/d/d3-selection/), [d3-time](../catalog/technologies/d/d3-time/), [dailymotion-embed](../catalog/technologies/d/dailymotion-embed/), [daisyui](../catalog/technologies/d/daisyui/), [datadog-browser-rum](../catalog/technologies/d/datadog-browser-rum/), [date-fns](../catalog/technologies/d/date-fns/), [dayjs](../catalog/technologies/d/dayjs/), [dexie](../catalog/technologies/d/dexie/), [didomi](../catalog/technologies/d/didomi/), [disqus](../catalog/technologies/d/disqus/), [docusaurus](../catalog/technologies/d/docusaurus/), [doofinder](../catalog/technologies/d/doofinder/), [drift](../catalog/technologies/d/drift/), [drip](../catalog/technologies/d/drip/), [duda](../catalog/technologies/d/duda/), [dynatrace-rum](../catalog/technologies/d/dynatrace-rum/)
- **E** [effect](../catalog/technologies/e/effect/), [effector](../catalog/technologies/e/effector/), [elastic-apm-rum](../catalog/technologies/e/elastic-apm-rum/), [elfsight](../catalog/technologies/e/elfsight/), [equalweb](../catalog/technologies/e/equalweb/)
- **F** [fast-xml-parser](../catalog/technologies/f/fast-xml-parser/), [fastest-validator](../catalog/technologies/f/fastest-validator/), [feefo](../catalog/technologies/f/feefo/), [fern](../catalog/technologies/f/fern/), [fibosearch](../catalog/technologies/f/fibosearch/), [figma-embed](../catalog/technologies/f/figma-embed/), [final-form](../catalog/technologies/f/final-form/), [firebase-hosting](../catalog/technologies/f/firebase-hosting/), [flagsmith](../catalog/technologies/f/flagsmith/), [floating-ui-core](../catalog/technologies/f/floating-ui-core/), [floating-ui-dom](../catalog/technologies/f/floating-ui-dom/), [fluent-bundle](../catalog/technologies/f/fluent-bundle/), [fly-io](../catalog/technologies/f/fly-io/), [formbricks](../catalog/technologies/f/formbricks/), [formkit-vue](../catalog/technologies/f/formkit-vue/), [foundation-sites](../catalog/technologies/f/foundation-sites/), [freshchat](../catalog/technologies/f/freshchat/)
- **G** [ghost](../catalog/technologies/g/ghost/), [giscus](../catalog/technologies/g/giscus/), [gitbook](../catalog/technologies/g/gitbook/), [globalize](../catalog/technologies/g/globalize/), [google-analytics](../catalog/technologies/g/google-analytics/), [google-calendar-embed](../catalog/technologies/g/google-calendar-embed/), [google-customer-reviews](../catalog/technologies/g/google-customer-reviews/), [google-forms](../catalog/technologies/g/google-forms/), [google-funding-choices](../catalog/technologies/g/google-funding-choices/), [google-maps](../catalog/technologies/g/google-maps/), [google-pay](../catalog/technologies/g/google-pay/), [google-sites](../catalog/technologies/g/google-sites/), [gorgias-chat](../catalog/technologies/g/gorgias-chat/), [govuk-frontend](../catalog/technologies/g/govuk-frontend/), [graphql-request](../catalog/technologies/g/graphql-request/), [gravity-forms](../catalog/technologies/g/gravity-forms/), [gsap](../catalog/technologies/g/gsap/), [gtranslate](../catalog/technologies/g/gtranslate/)
- **H** [help-scout-beacon](../catalog/technologies/h/help-scout-beacon/), [here-maps-js](../catalog/technologies/h/here-maps-js/), [heroku](../catalog/technologies/h/heroku/), [hexo](../catalog/technologies/h/hexo/), [hextom-free-shipping-bar](../catalog/technologies/h/hextom-free-shipping-bar/), [highlevel-forms](../catalog/technologies/h/highlevel-forms/), [highlight-js](../catalog/technologies/h/highlight-js/), [honkit](../catalog/technologies/h/honkit/), [hookform-resolvers](../catalog/technologies/h/hookform-resolvers/), [hotjar](../catalog/technologies/h/hotjar/), [htm](../catalog/technologies/h/htm/), [hubspot-chat](../catalog/technologies/h/hubspot-chat/), [hugo](../catalog/technologies/h/hugo/)
- **I** [i18next](../catalog/technologies/i/i18next/), [idb](../catalog/technologies/i/idb/), [immer](../catalog/technologies/i/immer/), [instafeed](../catalog/technologies/i/instafeed/), [intl-messageformat](../catalog/technologies/i/intl-messageformat/), [io-ts](../catalog/technologies/i/io-ts/), [ionic](../catalog/technologies/i/ionic/), [iubenda](../catalog/technologies/i/iubenda/)
- **J** [jivochat](../catalog/technologies/j/jivochat/), [joomla](../catalog/technologies/j/joomla/), [jotai](../catalog/technologies/j/jotai/), [jotform](../catalog/technologies/j/jotform/), [jquery-validation](../catalog/technologies/j/jquery-validation/), [json-ld](../catalog/technologies/j/json-ld/), [jw-player](../catalog/technologies/j/jw-player/)
- **K** [klarna-checkout](../catalog/technologies/k/klarna-checkout/), [klaro](../catalog/technologies/k/klaro/), [klaviyo](../catalog/technologies/k/klaviyo/), [klaviyo-reviews](../catalog/technologies/k/klaviyo-reviews/), [ky](../catalog/technologies/k/ky/)
- **L** [launchdarkly](../catalog/technologies/l/launchdarkly/), [legend-state](../catalog/technologies/l/legend-state/), [lingui-core](../catalog/technologies/l/lingui-core/), [lit](../catalog/technologies/l/lit/), [lit-localize](../catalog/technologies/l/lit-localize/), [livechat](../catalog/technologies/l/livechat/), [lodash-es](../catalog/technologies/l/lodash-es/), [loox](../catalog/technologies/l/loox/), [luxon](../catalog/technologies/l/luxon/)
- **M** [mailchimp-for-wordpress](../catalog/technologies/m/mailchimp-for-wordpress/), [mailerlite](../catalog/technologies/m/mailerlite/), [mapbox-js](../catalog/technologies/m/mapbox-js/), [maptiler-sdk-js](../catalog/technologies/m/maptiler-sdk-js/), [marketo-munchkin](../catalog/technologies/m/marketo-munchkin/), [mdbook](../catalog/technologies/m/mdbook/), [microsoft-application-insights](../catalog/technologies/m/microsoft-application-insights/), [microsoft-forms](../catalog/technologies/m/microsoft-forms/), [mintlify](../catalog/technologies/m/mintlify/), [miro-embed](../catalog/technologies/m/miro-embed/), [mkdocs-material](../catalog/technologies/m/mkdocs-material/), [mobx](../catalog/technologies/m/mobx/), [mobx-state-tree](../catalog/technologies/m/mobx-state-tree/), [modular-forms-solid](../catalog/technologies/m/modular-forms-solid/), [mollie](../catalog/technologies/m/mollie/), [moment](../catalog/technologies/m/moment/), [monsido-pageassist](../catalog/technologies/m/monsido-pageassist/), [motion](../catalog/technologies/m/motion/), [msgpackr](../catalog/technologies/m/msgpackr/), [mux-player](../catalog/technologies/m/mux-player/)
- **N** [nanostores](../catalog/technologies/n/nanostores/), [navigo](../catalog/technologies/n/navigo/), [new-relic-browser](../catalog/technologies/n/new-relic-browser/), [ngrx-data](../catalog/technologies/n/ngrx-data/), [ngrx-signals](../catalog/technologies/n/ngrx-signals/), [ngrx-store](../catalog/technologies/n/ngrx-store/), [ngx-translate](../catalog/technologies/n/ngx-translate/), [ngxs-store](../catalog/technologies/n/ngxs-store/), [ninja-forms](../catalog/technologies/n/ninja-forms/), [node-polyglot](../catalog/technologies/n/node-polyglot/), [numeral](../catalog/technologies/n/numeral/)
- **O** [odoo](../catalog/technologies/o/odoo/), [ofetch](../catalog/technologies/o/ofetch/), [onesignal](../catalog/technologies/o/onesignal/), [onetrust](../catalog/technologies/o/onetrust/), [open-graph](../catalog/technologies/o/open-graph/), [optimizely-web](../catalog/technologies/o/optimizely-web/), [osano](../catalog/technologies/o/osano/)
- **P** [page-js](../catalog/technologies/p/page-js/), [pagefind](../catalog/technologies/p/pagefind/), [pako](../catalog/technologies/p/pako/), [pandectes](../catalog/technologies/p/pandectes/), [papaparse](../catalog/technologies/p/papaparse/), [paraglide-js](../catalog/technologies/p/paraglide-js/), [parsleyjs](../catalog/technologies/p/parsleyjs/), [picocss](../catalog/technologies/p/picocss/), [pingdom-rum](../catalog/technologies/p/pingdom-rum/), [pinia](../catalog/technologies/p/pinia/), [pinia-colada](../catalog/technologies/p/pinia-colada/), [plausible](../catalog/technologies/p/plausible/), [powerreviews](../catalog/technologies/p/powerreviews/), [preact-router](../catalog/technologies/p/preact-router/), [preact-signals](../catalog/technologies/p/preact-signals/), [preact-signals-core](../catalog/technologies/p/preact-signals-core/), [primeng](../catalog/technologies/p/primeng/), [primer-css](../catalog/technologies/p/primer-css/), [primevue](../catalog/technologies/p/primevue/), [priority-hints](../catalog/technologies/p/priority-hints/), [prismjs](../catalog/technologies/p/prismjs/), [privy](../catalog/technologies/p/privy/), [publii](../catalog/technologies/p/publii/), [purecss](../catalog/technologies/p/purecss/)
- **Q** [qs](../catalog/technologies/q/qs/), [quarto](../catalog/technologies/q/quarto/)
- **R** [ramda](../catalog/technologies/r/ramda/), [raygun](../catalog/technologies/r/raygun/), [react-final-form](../catalog/technologies/r/react-final-form/), [react-hook-form](../catalog/technologies/r/react-hook-form/), [react-i18next](../catalog/technologies/r/react-i18next/), [react-intl](../catalog/technologies/r/react-intl/), [react-redux](../catalog/technologies/r/react-redux/), [readme](../catalog/technologies/r/readme/), [reamaze](../catalog/technologies/r/reamaze/), [rebuy](../catalog/technologies/r/rebuy/), [recoil](../catalog/technologies/r/recoil/), [redux](../catalog/technologies/r/redux/), [redux-persist](../catalog/technologies/r/redux-persist/), [redux-saga](../catalog/technologies/r/redux-saga/), [redux-toolkit](../catalog/technologies/r/redux-toolkit/), [reka-ui](../catalog/technologies/r/reka-ui/), [relay-runtime](../catalog/technologies/r/relay-runtime/), [rematch](../catalog/technologies/r/rematch/), [render](../catalog/technologies/r/render/), [reselect](../catalog/technologies/r/reselect/), [rich-showcase-google-reviews](../catalog/technologies/r/rich-showcase-google-reviews/), [router5](../catalog/technologies/r/router5/), [rtk-query](../catalog/technologies/r/rtk-query/), [runtypes](../catalog/technologies/r/runtypes/), [rxjs](../catalog/technologies/r/rxjs/)
- **S** [sanitize-html](../catalog/technologies/s/sanitize-html/), [scalapay](../catalog/technologies/s/scalapay/), [seal-subscriptions](../catalog/technologies/s/seal-subscriptions/), [searchanise](../catalog/technologies/s/searchanise/), [sequra](../catalog/technologies/s/sequra/), [sezzle](../catalog/technologies/s/sezzle/), [sharethis](../catalog/technologies/s/sharethis/), [shoelace](../catalog/technologies/s/shoelace/), [shop-pay](../catalog/technologies/s/shop-pay/), [site-kit-by-google](../catalog/technologies/s/site-kit-by-google/), [site-search-360](../catalog/technologies/s/site-search-360/), [smartsupp](../catalog/technologies/s/smartsupp/), [smile](../catalog/technologies/s/smile/), [solid-router](../catalog/technologies/s/solid-router/), [soundcloud-embed](../catalog/technologies/s/soundcloud-embed/), [speedcurve](../catalog/technologies/s/speedcurve/), [spip](../catalog/technologies/s/spip/), [split](../catalog/technologies/s/split/), [spotify-embed](../catalog/technologies/s/spotify-embed/), [square-web-payments](../catalog/technologies/s/square-web-payments/), [starlight](../catalog/technologies/s/starlight/), [superjson](../catalog/technologies/s/superjson/), [superstruct](../catalog/technologies/s/superstruct/), [svelte-i18n](../catalog/technologies/s/svelte-i18n/), [svelte-spa-router](../catalog/technologies/s/svelte-spa-router/), [sveltekit-superforms](../catalog/technologies/s/sveltekit-superforms/), [swr](../catalog/technologies/s/swr/)
- **T** [tabby](../catalog/technologies/t/tabby/), [tailwind-merge](../catalog/technologies/t/tailwind-merge/), [tally](../catalog/technologies/t/tally/), [tamara](../catalog/technologies/t/tamara/), [tanstack-form](../catalog/technologies/t/tanstack-form/), [tanstack-query](../catalog/technologies/t/tanstack-query/), [tanstack-react-query](../catalog/technologies/t/tanstack-react-query/), [tanstack-router](../catalog/technologies/t/tanstack-router/), [tanstack-store](../catalog/technologies/t/tanstack-store/), [tanstack-svelte-query](../catalog/technologies/t/tanstack-svelte-query/), [tanstack-vue-query](../catalog/technologies/t/tanstack-vue-query/), [tanstack-zod-form-adapter](../catalog/technologies/t/tanstack-zod-form-adapter/), [tawk-to](../catalog/technologies/t/tawk-to/), [termly](../catalog/technologies/t/termly/), [tidio](../catalog/technologies/t/tidio/), [tolgee-web](../catalog/technologies/t/tolgee-web/), [transloco](../catalog/technologies/t/transloco/), [trpc-client](../catalog/technologies/t/trpc-client/), [trusted-shops](../catalog/technologies/t/trusted-shops/), [trustindex](../catalog/technologies/t/trustindex/), [trustpilot](../catalog/technologies/t/trustpilot/), [twitter-cards](../catalog/technologies/t/twitter-cards/), [typebox](../catalog/technologies/t/typebox/), [typesense-browser](../catalog/technologies/t/typesense-browser/)
- **U** [ui-router-angularjs](../catalog/technologies/u/ui-router-angularjs/), [urql-core](../catalog/technologies/u/urql-core/), [userback](../catalog/technologies/u/userback/), [usercentrics](../catalog/technologies/u/usercentrics/), [userflow](../catalog/technologies/u/userflow/), [userway](../catalog/technologies/u/userway/), [uswds](../catalog/technologies/u/uswds/), [utterances](../catalog/technologies/u/utterances/), [uuid](../catalog/technologies/u/uuid/)
- **V** [vaadin-router](../catalog/technologies/v/vaadin-router/), [valibot](../catalog/technologies/v/valibot/), [valtio](../catalog/technologies/v/valtio/), [vee-validate](../catalog/technologies/v/vee-validate/), [vee-validate-zod](../catalog/technologies/v/vee-validate-zod/), [vest](../catalog/technologies/v/vest/), [vimeo-embed](../catalog/technologies/v/vimeo-embed/), [vitepress](../catalog/technologies/v/vitepress/), [vue-i18n](../catalog/technologies/v/vue-i18n/), [vue-router](../catalog/technologies/v/vue-router/), [vuelidate](../catalog/technologies/v/vuelidate/), [vuepress](../catalog/technologies/v/vuepress/), [vueuse-core](../catalog/technologies/v/vueuse-core/), [vuex](../catalog/technologies/v/vuex/), [vwo](../catalog/technologies/v/vwo/)
- **W** [web-app-manifest](../catalog/technologies/w/web-app-manifest/), [web-awesome](../catalog/technologies/w/web-awesome/), [web3forms](../catalog/technologies/w/web3forms/), [weglot](../catalog/technologies/w/weglot/), [wistia](../catalog/technologies/w/wistia/), [wordpress](../catalog/technologies/w/wordpress/), [wouter](../catalog/technologies/w/wouter/), [wp-fastest-cache](../catalog/technologies/w/wp-fastest-cache/), [wpdiscuz](../catalog/technologies/w/wpdiscuz/), [wpml](../catalog/technologies/w/wpml/), [wuchale](../catalog/technologies/w/wuchale/)
- **X** [xstate](../catalog/technologies/x/xstate/)
- **Y** [yaml](../catalog/technologies/y/yaml/), [yext-search](../catalog/technologies/y/yext-search/), [yotpo-reviews](../catalog/technologies/y/yotpo-reviews/), [youtube-embed](../catalog/technologies/y/youtube-embed/), [yup](../catalog/technologies/y/yup/)
- **Z** [zendesk-web-widget](../catalog/technologies/z/zendesk-web-widget/), [zensical](../catalog/technologies/z/zensical/), [zip-payments](../catalog/technologies/z/zip-payments/), [zod](../catalog/technologies/z/zod/)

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

## Cross-catalogue follow-ups

- Investigate the [six independent misses](https://github.com/colecrouter/fox-dive/blob/95b135d2c3d8fe41080fbb323b7e5ab4eece9ce3/labs/fingerprint-inventory/four/README.md), stylesheet coverage after pruning, and managed hosting attribution.
- Revisit automated catalogue license review after contributors have used the current policy in practice.

## retired (0)
