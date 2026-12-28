# Catalog expansion on December 26, 2026

The [follow-up validation](catalog-validation.md) reports the independent application checks, publisher sample, attribution issues and collector budgets.

The [two-entry pilot](contribution-history.md#december-26-2026-pilot) was followed by three groups of twenty. The groups added 47 supported technologies and extended 13 existing entries. That brought the supported catalog to 225. Including the pilot, the change covers 48 additions and 14 extensions.

## How the list was chosen

Scouts first proposed adoption evidence and a common usage that could hide a conspicuous signal. Separate leads chose the candidates. Fast workers collected examples, controls, metadata and icon sources. Authors worked in isolated entry directories. Reviewers prepared separate cases, investigated collisions and checked the combined catalog. The [batch procedure](contribution-trial.md#running-a-delegated-catalog-batch) describes the handoffs.

The links below record the adoption evidence for each selection. The groups are in assignment order. They do not estimate a worldwide ranking.

- **20 surveys** cover populations where a classifier could identify a product. Quiet installations can be missed. The HubSpot survey concerns analytics, and the Adobe Commerce category includes Magento. The AngularJS evidence came from an indexed November 29 snapshot because the direct page presented a verification screen.
- **19 downstream examples** show an integration, such as a bundled dependency, CMS editor or documented optional adapter. Their reach and the frequency of any individual version are unknown. For example, the Classic Editor integration shows legacy TinyMCE use.
- **11 WordPress listings** report active installations. A plugin can be installed without rendering on the page being inspected.
- **10 npm counts** cover December 18–24. Build jobs, repeat downloads and transitive dependencies make these a weak proxy for distinct sites.

## The 60 assignments

Each technology links to its sources, version choices, controls and known gaps. For existing entries the scope column describes the additional coverage. Versions identify examples exercised, without promising detection of every release or version reporting in the UI. The last two columns count target matches on the separately authored primary cases after excluding exact development overlaps. An arrow shows the first draft and the final replay of the same cases. A single value means the count held. Once a failure informed an edit it became regression evidence. See [channel checks](#what-the-capture-retained) for examples where an offline zero changed in a browser.

### 1. Components, commerce and widely deployed libraries

| Technology and notes | Scope | Adoption evidence | Positives matched | Controls matched |
| --- | --- | --- | ---: | ---: |
| [Radix Primitives](../../catalog/technologies/r/radix-ui/notes.md) | New | [shadcn Dialog](https://ui.shadcn.com/docs/components/radix/dialog) | 0/4 → 3/4 | 0/3 |
| [Headless UI](../../catalog/technologies/h/headless-ui/notes.md) | New | [npm downloads](https://api.npmjs.org/downloads/point/2026-12-18:2026-12-24/%40headlessui%2Freact) | 4/4 | 0/3 |
| [Mantine](../../catalog/technologies/m/mantine/notes.md) | New | [Dash Mantine Components](https://github.com/snehilvj/dash-mantine-components) | 4/6 → 6/6 | 0/3 |
| [PrimeReact](../../catalog/technologies/p/primereact/notes.md) | New | [npm downloads](https://api.npmjs.org/downloads/point/2026-12-18:2026-12-24/primereact) | 0/6 | 0/3 |
| [AG Grid](../../catalog/technologies/a/ag-grid/notes.md) | New | [Streamlit AG Grid](https://github.com/PablocFonseca/streamlit-aggrid) | 4/4 | 0/3 |
| [WooCommerce](../../catalog/technologies/w/woocommerce/notes.md) | New | [WordPress active installs](https://wordpress.org/plugins/woocommerce/) | 1/4 → 3/4 | 0/7 |
| [Elementor](../../catalog/technologies/e/elementor/notes.md) | New | [WordPress active installs](https://wordpress.org/plugins/elementor/) | 1/3 → 2/3 | 0/6 |
| [Magento](../../catalog/technologies/m/magento/notes.md) | New | [W3Techs usage survey](https://w3techs.com/technologies/details/cm-magento) | 2/4 | 0/6 |
| [Squarespace](../../catalog/technologies/s/squarespace/notes.md) | New | [W3Techs usage survey](https://w3techs.com/technologies/details/cm-squarespace) | 4/4 | 0/4 |
| [HubSpot](../../catalog/technologies/h/hubspot/notes.md) | New | [W3Techs usage survey](https://w3techs.com/technologies/details/ta-hubspot) | 5/5 | 0/6 |
| [Apache ECharts](../../catalog/technologies/e/echarts/notes.md) | New | [Apache Superset charts](https://github.com/apache/superset/tree/master/superset-frontend/plugins/plugin-chart-echarts) | 4/4 | 0/4 |
| [DataTables](../../catalog/technologies/d/datatables/notes.md) | New | [npm downloads](https://api.npmjs.org/downloads/point/2026-12-18:2026-12-24/datatables.net) | 4/4 | 0/3 |
| [Bulma](../../catalog/technologies/b/bulma/notes.md) | New | [npm downloads](https://api.npmjs.org/downloads/point/2026-12-18:2026-12-24/bulma) | 4/4 | 0/4 |
| [Splide](../../catalog/technologies/s/splide/notes.md) | New | [npm downloads](https://api.npmjs.org/downloads/point/2026-12-18:2026-12-24/%40splidejs%2Fsplide) | 4/4 | 0/4 |
| [Select2](../../catalog/technologies/s/select2/notes.md) | New | [Django admin autocomplete](https://docs.djangoproject.com/en/5.2/ref/contrib/admin/) | 4/4 | 0/4 |
| [jQuery](../../catalog/technologies/j/jquery/notes.md) | Full, slim and minified CDN builds | [W3Techs usage survey](https://w3techs.com/technologies/details/js-jquery) | 3/3 | 0/3 |
| [Leaflet](../../catalog/technologies/l/leaflet/notes.md) | cdnjs scripts and CSS, including 0.7.7 and 1.9.4 | [npm downloads](https://api.npmjs.org/downloads/point/2026-12-18:2026-12-24/leaflet) | 3/3 | 1/3 |
| [MathJax](../../catalog/technologies/m/mathjax/notes.md) | 2.7.9 loader and TeX output configurations | [Jupyter Book 1 equations](https://jupyterbook.org/v1/content/math.html) | 1/3 → 2/3 | 0/3 |
| [Swiper](../../catalog/technologies/s/swiper/notes.md) | 3.x, 4.x and 5.x script and CSS layouts | [npm downloads](https://api.npmjs.org/downloads/point/2026-12-18:2026-12-24/swiper) | 0/1 | 0/3 → 1/3 |
| [Alpine.js](../../catalog/technologies/a/alpinejs/notes.md) | 2.8.2 regular and IE11 builds | [Livewire 3 bundle](https://livewire.laravel.com/docs/3.x/alpine) | 3/3 | 0/3 |

### 2. Frameworks, publishers, analytics and embeds

| Technology and notes | Scope | Adoption evidence | Positives matched | Controls matched |
| --- | --- | --- | ---: | ---: |
| [styled-components](../../catalog/technologies/s/styled-components/notes.md) | New | [Next.js CSS-in-JS](https://nextjs.org/docs/app/guides/css-in-js) | 4/5 → 5/5 | 0/3 |
| [Livewire](../../catalog/technologies/l/livewire/notes.md) | New | [Filament 3 panels](https://filamentphp.com/docs/3.x/panels/installation) | 6/6 | 0/5 |
| [Sphinx](../../catalog/technologies/s/sphinx/notes.md) | New | [Linux kernel docs](https://docs.kernel.org/doc-guide/sphinx.html) | 4/4 | 0/4 |
| [PostHog](../../catalog/technologies/p/posthog/notes.md) | New | [W3Techs usage survey](https://w3techs.com/technologies/details/ta-posthog) | 1/2 | 0/3 |
| [hCaptcha](../../catalog/technologies/h/hcaptcha/notes.md) | New | [WordPress active installs](https://wordpress.org/plugins/hcaptcha-for-forms-and-more/) | 2/3 → 3/3 | 0/3 |
| [Framer](../../catalog/technologies/f/framer/notes.md) | New | [W3Techs usage survey](https://w3techs.com/technologies/details/cm-framer) | 3/4 | 0/4 |
| [Vue](../../catalog/technologies/v/vue/notes.md) | Vue 2 and 3 runtime, global and browser modules | [W3Techs usage survey](https://w3techs.com/technologies/details/js-vuejs) | 3/4 | 0/3 |
| [MediaWiki](../../catalog/technologies/m/mediawiki/notes.md) | New | [MediaWiki site directory](https://www.mediawiki.org/wiki/Sites_using_MediaWiki) | 2/4 → 3/4 | 0/4 |
| [PrestaShop](../../catalog/technologies/p/prestashop/notes.md) | New | [W3Techs usage survey](https://w3techs.com/technologies/details/cm-prestashop) | 8/9 | 1/4 → 0/4 |
| [ProseMirror](../../catalog/technologies/p/prosemirror/notes.md) | New | [Tiptap editor](https://tiptap.dev/docs/editor/core-concepts/prosemirror) | 0/5 | 0/3 |
| [Read the Docs](../../catalog/technologies/r/read-the-docs/notes.md) | New | [Read the Docs examples](https://docs.readthedocs.com/platform/stable/examples.html) | 2/4 | 0/4 |
| [CKEditor](../../catalog/technologies/c/ckeditor/notes.md) | New | [Drupal core integration](https://classic.drupal.org/node/3308362) | 0/4 | 0/3 |
| [Mixpanel](../../catalog/technologies/m/mixpanel/notes.md) | Regional ingestion and initialized 2.x clients | [npm downloads](https://api.npmjs.org/downloads/point/2026-12-18:2026-12-24/mixpanel-browser) | 1/2 → 2/2 | 0/3 |
| [TYPO3](../../catalog/technologies/t/typo3/notes.md) | New | [W3Techs usage survey](https://w3techs.com/technologies/details/cm-typo3) | 6/6 | 2/4 → 0/4 |
| [Discourse](../../catalog/technologies/d/discourse/notes.md) | New | [W3Techs usage survey](https://w3techs.com/technologies/details/cm-discourse) | 2/4 | 0/4 |
| [Video.js](../../catalog/technologies/v/video-js/notes.md) | New | [Brightcove Player](https://player.support.brightcove.com/getting-started/overview-brightcove-player.html) | 4/4 | 0/3 |
| [Matomo](../../catalog/technologies/m/matomo/notes.md) | New | [W3Techs usage survey](https://w3techs.com/technologies/details/ta-matomo) | 0/3 | 0/3 |
| [Stripe](../../catalog/technologies/s/stripe/notes.md) | v3 and named loaders from Acacia to Endive | [WooCommerce Stripe integration](https://woocommerce.com/document/stripe/) | 1/1 | 0/3 |
| [Typeform](../../catalog/technologies/t/typeform/notes.md) | New | [Webflow Typeform integration](https://webflow.com/integrations/typeform) | 2/2 | 1/3 → 0/3 |
| [htmx](../../catalog/technologies/h/htmx/notes.md) | 1.9.12 classic and 2.0.4 classic and module builds | [npm downloads](https://api.npmjs.org/downloads/point/2026-12-18:2026-12-24/htmx.org) | 4/5 | 0/4 |

### 3. Regional platforms, plugins and release coverage

| Technology and notes | Scope | Adoption evidence | Positives matched | Controls matched |
| --- | --- | --- | ---: | ---: |
| [Tilda](../../catalog/technologies/t/tilda/notes.md) | New | [W3Techs usage survey](https://w3techs.com/technologies/details/cm-tilda) | 6/8 | 0/7 |
| [Bitrix](../../catalog/technologies/b/bitrix/notes.md) | New | [W3Techs usage survey](https://w3techs.com/technologies/details/cm-bitrix) | 3/8 | 0/7 |
| [Cafe24](../../catalog/technologies/c/cafe24/notes.md) | New | [Store Leads store survey](https://storeleads.app/reports/cafe24) | 0/8 | 0/7 |
| [Tiendanube / Nuvemshop](../../catalog/technologies/t/tiendanube/notes.md) | New | [Store Leads store survey](https://storeleads.app/reports/tiendanube) | 0/8 | 0/7 |
| [BigCommerce](../../catalog/technologies/b/bigcommerce/notes.md) | New | [W3Techs usage survey](https://w3techs.com/technologies/details/cm-bigcommerce) | 0/8 | 0/7 |
| [Contact Form 7](../../catalog/technologies/c/contact-form-7/notes.md) | New | [WordPress active installs](https://wordpress.org/plugins/contact-form-7/) | 1/4 → 2/4 | 0/4 |
| [WPForms](../../catalog/technologies/w/wpforms/notes.md) | New | [WordPress active installs](https://wordpress.org/plugins/wpforms-lite/) | 0/4 | 0/5 |
| [Yoast SEO](../../catalog/technologies/y/yoast-seo/notes.md) | New | [WordPress active installs](https://wordpress.org/plugins/wordpress-seo/) | 2/4 → 4/4 | 0/5 |
| [Rank Math](../../catalog/technologies/r/rank-math/notes.md) | New | [WordPress active installs](https://wordpress.org/plugins/seo-by-rank-math/) | 3/4 | 0/5 |
| [jQuery UI](../../catalog/technologies/j/jquery-ui/notes.md) | New | [WordPress script registry](https://developer.wordpress.org/reference/functions/wp_enqueue_script/) | 0/4 → 3/4 | 0/4 |
| [Slick Carousel](../../catalog/technologies/s/slick-carousel/notes.md) | New | [npm downloads](https://api.npmjs.org/downloads/point/2026-12-18:2026-12-24/slick-carousel) | 3/4 | 0/4 |
| [TinyMCE](../../catalog/technologies/t/tinymce/notes.md) | New | [WordPress Classic Editor](https://wordpress.org/plugins/classic-editor/) | 3/3 | 0/4 |
| [Cloudflare Turnstile](../../catalog/technologies/c/cloudflare-turnstile/notes.md) | New | [WordPress active installs](https://wordpress.org/plugins/simple-cloudflare-turnstile/) | 4/4 | 0/3 |
| [Cookiebot](../../catalog/technologies/c/cookiebot/notes.md) | New | [WordPress active installs](https://wordpress.org/plugins/cookiebot/) | 3/4 | 0/2 |
| [Intercom](../../catalog/technologies/i/intercom/notes.md) | New | [WordPress active installs](https://wordpress.org/plugins/intercom/) | 1/4 | 0/3 |
| [LinkedIn Insight Tag](../../catalog/technologies/l/linkedin-insight-tag/notes.md) | New | [WordPress active installs](https://wordpress.org/plugins/lktags-linkedin-insight-tags/) | 0/3 | 0/3 |
| [Bootstrap](../../catalog/technologies/b/bootstrap/notes.md) | 3.3.7 MaxCDN and 4.5.3 cdnjs core and bundle | [W3Techs usage survey](https://w3techs.com/technologies/details/js-bootstrap) | 4/4 | 0/4 |
| [React](../../catalog/technologies/r/react/notes.md) | cdnjs UMD builds, including 16.14.0 and 18.3.1 | [W3Techs usage survey](https://w3techs.com/technologies/details/js-react) | 3/4 | 0/4 |
| [AngularJS](../../catalog/technologies/a/angularjs/notes.md) | 1.5.6 and 1.8.2 core assets and runtime | [BuiltWith usage survey](https://trends.builtwith.com/javascript/Angular-JS/) | 0/4 → 3/4 | 0/4 |
| [Drupal](../../catalog/technologies/d/drupal/notes.md) | 7.103 behavior and asset inventory, plus modern settings | [W3Techs usage survey](https://w3techs.com/technologies/details/cm-drupal) | 1/5 | 0/5 |

## Reading the results

The development freeze began at 06:25:57 UTC on revision `fc173a1` with the pilot in the working tree. Its catalog digest was `9bc4d1197d82b37b`. The development replay used `676dca5f38335025`. The final link review changed six website fields and left all other compiled data identical. The final development digest is `cebb45ed601ee882` and the supported digest is `54b90435ae9cf7ca`. Development includes all lifecycle states. The independent replay used supported entries. Each denominator counts labeled examples for a target. The same page can serve as a control for several technologies.

| Evidence | Positives matched | Controls matched |
| --- | ---: | ---: |
| Original development cases, before and after | 583/611 | 0/779 |
| Added development cases | 516/554 | 0/830 |
| All development cases | 1,099/1,165 | 0/1,609 |
| Primary review, first draft → fixed replay | 147/257 → 169/257 | 5/242 → 2/242 |
| Additional review of 16 entries, first draft → fixed replay | 36/52 → 40/52 | 0/67 |

- **Preservation.** The 1,390 existing signatures retained their labels, target outcomes and confidence. Seven gained a secondary finding. Bootstrap appeared on a Popper control, Turnstile on a Cloudflare Web Analytics control, styled-components on an Emotion control, hCaptcha on a reCAPTCHA control and Livewire on three Laravel examples. Across development, 316 controls activated at least one signal without reaching a target match.
- **Overlap.** The raw primary scores were 150/265 and 177/265 positives, with 5/243 and 2/243 controls. Eight positive inputs and one control duplicated development examples in at least one pass. Both columns above exclude the same nine signatures. Related examples can still share a template or source. No exact signature overlapped the two review groups. The PHP evaluator saw directory names during setup but did not read the detector files or author results.
- **Release coverage.** For the 13 extensions, the previous catalog matched 19/42 positives and 0/45 controls on the filtered primary set. The combined catalog matched 32/42 and 2/45. Replaying both catalogs with the same collector isolates the declarations. This does not measure the prevalence of any release.
- **Input integrity.** The review checked 236 file digests, including every primary and additional case file. Five rows across Drupal, WPForms, Contact Form 7 and Rank Math supplied relative request strings. Separate replay copies used the fixture origin and corresponding initiator while preserving the paths, labels and markup. The original files remained frozen. The PHP deployments sampled PrestaShop 8 and 9 and TYPO3 12 and 13. Older PrestaShop 1.x and TYPO3 11 and 14 were outside that integration check.
- **Scope.** These are small, deliberately difficult examples, including synthetic reconstructions. No Wappalyzer output sets the expected labels. Neither these results nor the development fixtures establish accuracy on a representative web sample.

## Decisions that cost matches

The [development observations](../../tools/evaluation/fixtures/development/observations.json) retain 32 unresolved static positives for 12 entries with their original labels and input channels. They participate in the [development comparison](../evaluation.md). Published regression cases still have to pass. Baseline and holdout inputs, scoring and thresholds were unchanged.

- The [Squarespace](../../catalog/technologies/s/squarespace/notes.md) comparison against its first draft reports one regression. An inline assignment could also match a comment or a documentation string. The final rule no longer accepts that alone.
- Two [Radix](../../catalog/technologies/r/radix-ui/notes.md) React Scroll Area examples lost matches when an older Vue implementation reproduced the same markup. A separate 20-case Chromium comparison cleared the Vue false positive. Isolated TYPO3 fragments, PrestaShop cart copies and MediaWiki script text also lost matches during author review.
- The two remaining primary control hits are attempted cdnjs script requests for Leaflet 1.9.9 and Swiper 5.4.9. Both URLs returned 404 when checked. The observed timing identifies a product path but cannot establish successful delivery. Both remain counted as Probable control hits. No version exception was added.
- Two new author controls described real integration URLs. The original [Stripe](../../catalog/technologies/s/stripe/notes.md) trial recorded 23/23 positives and 1/13 controls. A query on the v3 path still loads v3. The [Typeform](../../catalog/technologies/t/typeform/notes.md) trial recorded 11/13 and 1/17. A direct form iframe declares an embed. Review retained the raw trial results and used separate regression examples for the actual distinctions. A lone live embed ID remains ambiguous.
- [SelectWoo](../../catalog/technologies/s/select2/notes.md#selectwoo-compatibility) reproduced the Select2 structure in eight mounts. The markup reason names the family. Package attribution requires stronger evidence.

## What the capture retained

These checks reuse disclosed cases or exercise other acquisition channels. They are separate from the independent totals.

- **Components.** Network-blocked Chromium mounted the same 12 UI examples and 16 controls. Ten positives matched, with no control hits. Removing all stylesheet text reduced this to seven. The Mantine badge and two PrimeReact components lost their evidence. The older PrimeReact button and minimal Radix switch remained unresolved either way.
- **Editors.** Nine static reconstructions missed. Real local mounts matched all six rendered CKEditor and ProseMirror cases, including Tiptap. Three load-only or model-only cases and six controls stayed clear.
- **Analytics.** The local Matomo, Mixpanel and PostHog integrations went from three to nine matches on nine fixed positives with all nine controls clear. This included self-hosted and removed-loader cases.
- **Dynamic tags.** Four reviewed LinkedIn and Intercom loader snippets matched only after they ran in isolated Chromium with inert network responses. Their timing entries survived tag removal. Two settings-only Intercom examples and three HTML controls stayed clear. Five timing-only cases had no HTML to replay.
- **WordPress.** Additional reduced captures from six plugin integrations matched 19/19 positives and 0/18 controls. These are included in the additional review group.
- **Storefronts.** Guessed asset paths missed all 24 primary BigCommerce, Cafe24 and Tiendanube positives. Reduced publisher examples improved from 3/12 to 6/12. A separate pass over more complete sanitized documents found 10/12 retests and 2/7 newly selected examples. All 44 control comparisons across 21 acquired pages stayed clear. One redirect left the HTTPS scope and one TLS handshake failed. Custom storefronts and headless setups remain weakly covered. A publisher listing can also outlive a migration.

## Shipping checks

All 62 product links including the pilot returned HTTP 200 after redirects. The [general Yoast plugin listing](https://wordpress.org/plugins/wordpress-seo/) replaced a link that redirected to Premium. Five other entries now link directly to the verified publisher destination. Replaying all 2,774 development cases, 508 primary cases and 119 additional cases after these edits preserved all outcomes and reasons. The last 24 focused comparisons also retained their fixed outcomes.

Of the 60 expansion entries, 21 have product icons. Eleven gained reviewed artwork and ten retained existing artwork. The remaining 39 use the extension fallback where product identity, licensing or permitted modifications were unresolved. The [icon credits](../../apps/extension/public/ICON-CREDITS.txt) ship in both browser archives. The pilot also contributes the Emotion icon.

Among the remaining entries, the [CKEditor terms](https://ckeditor.com/legal/#trademarks), [TYPO3 brand guidelines](https://typo3.com/typo3-cms/the-brand/brand-guidelines) and [MathJax badge instructions](https://docs.mathjax.org/en/stable/misc/badges.html) need product-specific review before including those marks. Parent-company artwork would also mislabel products such as Turnstile and LinkedIn Insight Tag.

The [script path checks](../evidence.md#namespaced-script-path-endings) use a filename index and an exact, namespaced suffix. They accept eligible declarations or script-initiated requests. Parked script tags, unrelated initiators and query-only lookalikes are covered by negative examples.

The supported plan grew from 113 to 214 DOM selectors. In a local Chromium 161 comparison, 23 alternating warm pairs per size used the previous and current collectors with their respective catalogs and 100 synthetic script timings. The median paired increase on a 5,005-element document was 2.2 ms. This isolates evidence collection on one synthetic page shape. It excludes extension startup, parsing and network costs.

`vp run verify` passed all 19 steps. The 1,464 markup fixtures also passed in an isolated Firefox 162 replay. Both archives contained the 93 distinct icons used by 96 records and the expected credits. A built CLI check identified Contact Form 7, jQuery, LinkedIn Insight Tag, Mantine and Stripe together. Its inert and lookalike control returned no findings.
