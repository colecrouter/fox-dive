# Production scoring inventory

174 entries, 94 page rules, 239 check assignments, 238 unique keys.

| Predicate | Checks | Weight 1 | Weight 2 | Weight 3 | Direct 3 |
| --- | ---: | ---: | ---: | ---: | ---: |
| Asset substring | 6 | 2 | 2 | 0 | 2 |
| CSS prefix | 4 | 2 | 1 | 1 | 0 |
| DOM attributePrefixes | 2 | 1 | 1 | 0 | 0 |
| DOM cartForm | 2 | 1 | 0 | 1 | 0 |
| DOM classPrefix | 1 | 1 | 0 | 0 | 0 |
| DOM comment | 2 | 0 | 0 | 2 | 0 |
| DOM importMap | 1 | 0 | 0 | 1 | 0 |
| DOM inlineAll | 5 | 0 | 1 | 4 | 0 |
| DOM inlineAny | 2 | 1 | 1 | 0 | 0 |
| DOM or runtime | 1 | 0 | 1 | 0 | 0 |
| DOM postForm | 1 | 0 | 0 | 1 | 0 |
| DOM selector | 110 | 10 | 13 | 46 | 41 |
| Header chain | 1 | 0 | 0 | 1 | 0 |
| Header presence | 6 | 0 | 0 | 6 | 0 |
| Header value | 18 | 0 | 0 | 18 | 0 |
| Package asset | 20 | 0 | 0 | 9 | 11 |
| Request path | 8 | 0 | 0 | 6 | 2 |
| Request prefix | 4 | 0 | 0 | 3 | 1 |
| Resource host | 9 | 1 | 0 | 4 | 4 |
| Resource path | 12 | 0 | 0 | 2 | 10 |
| Resource prefix | 11 | 0 | 0 | 1 | 10 |
| Runtime element | 6 | 0 | 1 | 3 | 2 |
| Runtime global | 6 | 2 | 2 | 1 | 1 |
| Server timing | 1 | 1 | 0 | 0 | 0 |
| Total | 239 | 22 | 23 | 110 | 84 |

Checks in mixed groups: 207
Minimum overrides to preserve current tiers with one default per group: 101

## Subthreshold combinations

Minimal sets reaching three without a single weight-three check. A dash means no such set.

| Technology | Minimal sets |
| --- | --- |
| alpinejs | alpinejsPage0 + alpinejsPage1 |
| angular | angularScope + angularContext |
| angularjs | angularjsPage1 + angularjsPage2 |
| astro | — |
| element-plus | elementplusPage0 + elementplusPage1<br>elementplusPage0 + elementplusInput<br>elementplusPage0 + elementplusSsrButton<br>elementplusPage1 + elementplusInput<br>elementplusPage1 + elementplusSsrButton<br>elementplusInput + elementplusSsrButton |
| gatsby | gatsbyLoader + gatsbyCompilation |
| htmx | htmxPage1 + htmxPage2 |
| judge-me | — |
| katex | katexSwap + katexRender |
| next-js | nextRoot + nextFlight |
| nuxt | nuxtRoot + nuxtAssets |
| react | — |
| sentry-browser | sentryCapture + sentryOnLoad |
| shopify | shopifySection + shopifyCart<br>shopifySection + shopifyCDN<br>shopifySection + shopifyAssets<br>shopifySection + shopifyGlobal<br>shopifySection + shopifyTiming<br>shopifyCart + shopifyCDN + shopifyAssets<br>shopifyCart + shopifyCDN + shopifyTiming<br>shopifyCart + shopifyAssets + shopifyTiming<br>shopifyCart + shopifyGlobal<br>shopifyCDN + shopifyAssets + shopifyTiming<br>shopifyCDN + shopifyGlobal<br>shopifyAssets + shopifyGlobal<br>shopifyGlobal + shopifyTiming |
| solid | hydrationKey + solidBootstrap |
| svelte | — |
| sveltekit | — |
| tailwindcss | tailwindRings + tailwindSpacing<br>tailwindRings + tailwindInset |
| turbo | turboPermanent + turboGlobal |
| vue | — |
| webflow | webflowExportCss + webflowExportJs |
| wordpress | svcWordpress1 + svcWordpress2 |

Minimal sets: 34 across 16 technologies.
Sets using only selectors: 10.
Sets using only CSS prefixes: 2.

## Repetition and overlap

| Input | Keys | Sum | Current level |
| --- | --- | ---: | --- |
| svelte × 1 | scoped | 1 | Review |
| svelte × 100 | scoped | 1 | Review |
| element-plus × 1 | elementplusPage1 | 1 | None |
| element-plus × 100 | elementplusPage1 | 1 | None |
| shopify × 1 | shopifySection | 2 | None |
| shopify × 100 | shopifySection | 2 | None |
| One CSS property × 100 | None | 0 | None |
| Four different CSS properties | tailwindRings | 2 | None |
| GTM tag | svcGoogleTagManager0 | 3 | Confirmed match |
| Same tag and request | svcGoogleTagManager0, gtmRequest | 6 | Confirmed match |
| One nested input | elementplusPage1, elementplusInput | 3 | Probable |
| Cart form alone | shopifyCart | 1 | None |
| One URL matching host and path | shopifyCDN, shopifyAssets | 2 | None |
| Cart and the same URL | shopifyCart, shopifyCDN, shopifyAssets | 3 | Probable |

Controlled parser votes for RxJS: one hash across 100 files gave no match. Two distinct base hashes gave a confirmed match. Both masks included the expanded tier.

## Assignments by technology

D = direct. F = fingerprint. S = structural.

| ID | JS | Check keys and weights |
| --- | --- | --- |
| ace |  | aceMarkup 3D, aceLocalScript 3, aceDistribution 3D |
| affirm |  | affirm 3 |
| ajv | F |  |
| akamai |  | akamaiDeclaration 3, akamaiRequest 3 |
| alpinejs |  | alpinejsPage0 2, alpinejsPage1 1, alpinejsScript 3D, alpinejsWildcardScript 3D, alpinejsWildcardRequest 3D, alpinejsMount 3 |
| amazon-cloudfront |  | cloudfrontCache 3, cloudfrontRequest 3, cloudfrontServer 3 |
| angular | F | angularVersion 3D, angularScope 1, angularContext 2 |
| angularjs |  | angularjsPage0 3D, angularjsPage1 2, angularjsPage2 1, angularjsRendered 3, angularjsRepeat 3 |
| animejs | F |  |
| ant-design |  | antdesignPage0 3, antTextButton 3, antMenuItems 3 |
| apache |  | apacheDeclaration 3, apacheMajor 3 |
| apple-pay |  | svcApplePay0 3D |
| asp-net |  | aspNetState 3, aspNetKestrel 3, aspNetVersionField 3 |
| astro |  | astroMeta 3D, astroIsland 3D, astroScope 2 |
| axios | F |  |
| big-js | F |  |
| bootstrap |  | bootstrapPage0 3D, bootstrapStylesheet 3, bootstrapInputGroup 3, bootstrapDistribution 3D, bootstrapTheme 3 |
| bugsnag-js | F |  |
| caddy |  | caddyDeclaration 3 |
| canvas-confetti | F |  |
| cart-functionality |  | shopifyCart 3 |
| cdnjs |  | cdnjs 3D |
| chakra-ui |  | chakrauiPage0 3 |
| chroma-js | F |  |
| cloudflare |  | cloudflareDeclaration 3, cloudflareCache 3 |
| cloudflare-web-analytics |  | svcCloudflareWebAnalytics0 3D, svcCloudflareWebAnalytics1 3D |
| codemirror |  | codemirrorMarkup 3D, codemirrorClassic 3D, codemirrorLocalScript 3, codemirrorDistribution 3D, codemirrorPackage 3D |
| core-js | F |  |
| culori | F |  |
| d3-array | F |  |
| d3-color | F |  |
| d3-ease | F |  |
| d3-format | F |  |
| d3-interpolate | F |  |
| d3-path | F |  |
| d3-scale | F |  |
| d3-selection | F |  |
| d3-shape | F |  |
| d3-time | F |  |
| date-fns | F |  |
| dayjs | F |  |
| decimal-js | F |  |
| dexie | F |  |
| django |  | djangoForm 3, djangoAdmin 3 |
| docusaurus |  | docusaurusMeta 3D |
| drupal |  | svcDrupal0 3D, drupalSettings 3 |
| effect | F S |  |
| element-plus |  | elementplusPage0 2, elementplusPage1 1, elementplusRendered 3, elementplusInput 2, elementplusSsrButton 2, elementplusDistribution 3 |
| ember |  | emberPage0 3D, emberPage1 3 |
| express |  | expressDeclaration 3 |
| fast-xml-parser | F |  |
| fastly |  | fastlyCacheChain 3 |
| fathom |  | svcFathom0 3D, svcFathom0Timing 3 |
| floating-ui-core | F |  |
| floating-ui-dom | F |  |
| font-awesome |  | fontawesomePage0 3D, fontawesomePage2 3, fontawesomePage1 3D |
| gatsby |  | gatsbyGenerator 3D, gatsbyFocus 3, gatsbyLoader 1, gatsbyCompilation 2 |
| ghost |  | svcGhost0 3D |
| gl-matrix | F |  |
| google-analytics |  | svcGoogleAnalytics1 3D, svcGoogleAnalytics0 3D |
| google-font-api |  | fonts 3D, fontsTiming 3 |
| google-tag-manager |  | gtmInline 3, gtmFrame 3, svcGoogleTagManager0 3D, gtmRequest 3D |
| gsap | F |  |
| hexo |  | hexoGenerator 3D |
| highlight-js | F |  |
| hotjar |  | hotjarInline 3, svcHotjar0 3D, hotjarRequest 3D |
| htm | F |  |
| htmx |  | htmxPage0 3D, htmxPage1 2, htmxPage2 1, htmxScript 3D, htmxMount 3 |
| hugo |  | hugoGenerator 3D |
| idb | F |  |
| iis |  | iisDeclaration 3 |
| immer | F |  |
| jekyll |  | jekyllGenerator 3D, jekyllComment 3 |
| jotai | F |  |
| jquery | F | jqueryBrowserBuild 3, jqueryGlobal 3 |
| jszip | F |  |
| judge-me |  | judgeWidget 2, judge 3 |
| katex |  | katexMarkup 3D, katexHtmlOnly 3, katexMathOnly 3, katexSwap 2, katexRender 1, katexDistribution 3D |
| klaviyo |  | klaviyo 3 |
| klaviyo-reviews |  | svcKlaviyoReviews0 3D |
| ky | F |  |
| laravel |  | laravelLivewire 3 |
| leaflet |  | leafletMarkup 3D, leafletPackagePath 3, leafletImport 3, leafletDistribution 3D |
| lit | F |  |
| lit-element | F |  |
| lit-html | F |  |
| localforage | F |  |
| lodash-es | F |  |
| luxon | F |  |
| mailchimp |  | mailchimpForm 3, svcMailchimp0 3D, mailchimpAlternate 3 |
| mapbox-gl-js |  | mapboxgljsMarkup 3, mapboxgljsRendered 3, mapboxPublisher 3, distributionmapboxgljs 3 |
| maplibre-gl-js |  | maplibregljsMarkup 3D, maplibregljsRendered 3, maplibregljsInit 3, maplibreglDistribution 3 |
| marked | F |  |
| mathjax |  | mathjaxMarkup 3D, distributionmathjax 3 |
| meta-pixel |  | svcMetaPixel0 3D, metaPixelImg 3, metaPixelBeacon 3 |
| microsoft-clarity |  | clarity 3D, clarityTiming 3 |
| mixpanel |  | svcMixpanel0 3D, svcMixpanel0Timing 3 |
| mkdocs |  | mkdocsGenerator 3D, mkdocsComment 3 |
| mobx | F |  |
| moment | F |  |
| monaco-editor |  | monacoeditorMarkup 3D, monacoeditorScript 3, monacoeditorInput 3, monacoeditorInit 3 |
| motion | F |  |
| msgpackr | F |  |
| mui |  | muiPage0 3, muiChip 3 |
| netlify |  | netlifyDeclaration 3, netlifyRequest 3 |
| next-js |  | nextData 3D, nextRoot 1, nextFlight 2, nextAssets 3D, nextPowered 3 |
| nginx |  | nginxDeclaration 3 |
| numeral | F |  |
| nuxt |  | nuxtData 3D, nuxtRoot 1, nuxtAssets 2 |
| open-graph |  | openGraph 3 |
| pako | F |  |
| papaparse | F |  |
| paypal |  | paypal 3D, paypalTiming 3 |
| php |  | phpDeclaration 3 |
| pinia | F |  |
| plausible |  | svcPlausible0 3D |
| preact | F |  |
| preact-signals | F |  |
| preact-signals-core | F |  |
| priority-hints |  | priority 3 |
| prismjs | F |  |
| qs | F |  |
| quasar |  | quasarPage0 3 |
| quill |  | quillMarkup 3D, quillDistribution 3D |
| qwik |  | qwikContainer 3D |
| rails |  | railsCsrf 3 |
| railway |  | railwayDeclaration 3, railwayRequest 3 |
| ramda | F |  |
| react | F | reactLegacy 2, reactBrowserBuild 3, reactMount 3D |
| react-dom | F |  |
| react-hook-form | F |  |
| react-redux | F |  |
| react-router | F |  |
| recaptcha |  | svcRecaptcha0 3D, recaptchaAlternate 3 |
| redux | F |  |
| redux-toolkit | F S |  |
| reselect | F |  |
| rxjs | F S |  |
| sanitize-html | F |  |
| sentry-browser | F | sentryBrowserModule 3, sentryReactModule 3, sentryClient 3D, sentryCapture 1, sentryOnLoad 2 |
| shopify |  | shopifyMeta 3D, shopifySection 2, shopifyCart 1, shopifyCDN 1, shopifyAssets 1, shopifyGlobal 2, shopifyTiming 1 |
| smile |  | smile 3 |
| solid | F S | hydrationKey 1, solidBootstrap 2, solidHandler 3 |
| spring |  | springSecurityMeta 3 |
| statsig |  | svcStatsig0 3D |
| stripe |  | svcStripe0 3D, svcStripe1 3D |
| superjson | F |  |
| svelte | F S | scoped 1 |
| sveltekit |  | generator 3D, preload 1, kitAsset 3D |
| swiper |  | swiperMarkup 3D, swiperElement 3, swiperDistribution 3D |
| swr | F |  |
| tailwind-merge | F |  |
| tailwindcss |  | tailwindcssPage2 3D, tailwindcssPage0 3D, tailwindcssPage1 3D, tailwindRings 2, tailwindSpacing 1, tailwindInset 1 |
| tanstack-query | F |  |
| tanstack-react-query | F |  |
| three | F |  |
| turbo |  | turboPage0 3D, turboPage1 3, turboPermanent 2, turboScript 3D, turboGlobal 1 |
| uikit |  | uikitPage0 3, uikitPage1 3, uikitRendered 3, uikitStickyNav 3 |
| umami |  | svcUmami0 3D, svcUmami0Timing 3 |
| uuid | F |  |
| valibot | F |  |
| vercel |  | vercelDeclaration 3, vercelCache 3, vercelRequest 3 |
| vitepress |  | vitepressMeta 3D |
| vue | F | vueApp 3, vueSSR 2, vueBrowserBuild 3, vueMount 3D |
| vuetify |  | vuetifyPage0 3D, vuetifyPage1 3, vuetifyCard 3 |
| vueuse-core | F |  |
| webflow |  | svcWebflow0 3D, svcWebflow1 3D, webflowExportCss 2, webflowExportJs 1 |
| wix |  | svcWix0 3D, wixThunderboltScript 3, wixThunderboltRequest 3 |
| wordpress |  | svcWordpress0 3D, wordpressThemeStyle 3, svcWordpress1 2, svcWordpress2 1 |
| xstate | F |  |
| yaml | F |  |
| yup | F |  |
| zod | F |  |
| zustand | F S |  |
