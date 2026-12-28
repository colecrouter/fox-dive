# Where a positive runtime check came from

28 December 2026 · Development plan `770f75fcf7307e8b`

**A browser can faithfully report the state a test has supplied.** We traced the browser examples behind all 67 entries with an active runtime check. Two tests even built real applications whose dependencies belonged to a different product than the runtime claim. The application under test matters as much as the browser.

The initial review identified six products with no corroborating runtime record. We ran [three frameworks](#what-changed-when-we-ran-the-applications), [two local installations](#what-initialization-can-remove) and [two publisher declarations](#what-a-publisher-declaration-can-prove) to test those gaps. All six products supplied the expected keys at some stage. **On PrestaShop the live application then made both values inaccessible.** The combined result still identified the product.

## Regular development cases

The [catalog replay](../evaluation.md#catalog-wide-development-check) ran 354 browser cases. The 118 positive cases below fired at least one of the assigned target’s runtime keys. They include supporting evidence. A key can fire without establishing the target.

| Origin of the activation | Positive cases | What the run establishes |
| --- | ---: | --- |
| Only unbundled examples for that target | 64 | 33 entries exercised runtime checks through markup, setup or interaction without an application bundle in those rows. The review below traces separate evidence. |
| Unbundled variant for a target with another built example | 2 | Bootstrap's legacy plugin constructors and the Sentry loader API need their own evidence. A different build identifies each product elsewhere. |
| A real host with manually supplied framework state | 2 | [Gatsby](../../catalog/technologies/g/gatsby/browser.json) sets a loader and navigation function next to React hydration. [Nuxt](../../catalog/technologies/n/nuxt/browser.json) sets configuration after a Vue mount. React and Vue are present. The tests themselves supply the framework answer. |
| Host explicitly exposes real product exports | 10 | Backbone, Bootstrap, Inferno, Intercooler, jQuery, Knockout, Mithril, petite-vue, Riot and Stimulus. These exercise actual exports under a chosen public name. A private import may have no equivalent property. |
| Other examples with package code | 40 | Includes a second Knockout case using only a private binding. Check the release, host and initialization on each row before claiming active use. |

A host can expose a dependency without constructing the target's answer. The [jQuery UI](../../catalog/technologies/j/jquery-ui/browser.json) and [Slick](../../catalog/technologies/s/slick-carousel/browser.json) examples expose jQuery. Actual plugin code creates the widget and plugin properties. [Mixpanel](../../catalog/technologies/m/mixpanel/browser.json) begins with a queue, then imports the client and waits for its opted-out callback. Conversely, importing [Svelte’s disclosure module](../../catalog/technologies/s/svelte/browser.json) exercises its registry even without mounting a component. [Solid's handler](../../catalog/technologies/s/solid/browser.json) fires a runtime key that its dependency can also produce. The activation did not contribute to a strong Solid finding.

These rows explain why the [CI flags](../../tools/evaluation/coverage.mts) identify candidates for review. A bundle count alone cannot establish ownership. Three additional runtime targets lack any activation in this regular run. See [the separately exercised builds](runtime-coverage.md#reproduction-and-acquisition) for Elementor, Matomo and SproutCore.

## Which runtime claims have independent support?

We checked all 33 entries whose regular runtime activations were unbundled. The 64 positive cases exercised **72 distinct pairs of a target and a runtime key**. We then looked outside those cases.

- **Seven pairs** also appeared in the [17 disclosed application traces](fullstack-validation.md#trusted-chromium-comparisons). Five belonged to four assigned targets. Two concerned other products present on the same pages.
- **41 further pairs** correspond to properties described in author reports. Those reports range from a mounted application to a script loaded with a stub. They do not verify the precise collector result for each recipe.
- **24 pairs** lack enough detail to identify the runtime property in an actual deployment or build. This includes three UI5 probes where a report gave a count without identifying the functions.

The independent comparison covered only five primary frameworks. These counts describe the retained evidence. They cannot measure detector accuracy. An unobserved key may work elsewhere. Conversely, a working property on one release cannot validate a different distribution. The tables group each entry once by the strongest evidence available for any of its keys. The links lead to the author’s notes. The final column gives a specific assignment for a new evaluator.

### Properties in application traces

We checked all 17 files against their recorded digests and followed the named keys into the product finding in both catalog modes, at mount and after interaction. These were rechecks of the [integrated replay](fullstack-validation.md#integrated-replay). Keep the original evaluations separate from any fresh comparisons.

| Entry | What the application supplied | Next comparison |
| --- | --- | --- |
| [Blitz](../../catalog/technologies/b/blitz/notes.md) | Both RPC configurations registered `blitzRequestHook` and `blitzCleanup`. The RPC-only example also registered cleanup. | Find a real request-only configuration. Compare with Next.js plus React Query before and after a call. |
| [Expo Router](../../catalog/technologies/e/expo-router/notes.md) | A static export supplied `expoRouterHydrate`. The initial HTML also carried it. The single-page build missed. | Trace the loader during invalidation and prefetch on an RSC route against Expo with React Navigation. |
| [RedwoodJS](../../catalog/technologies/r/redwoodjs/notes.md) | Both Classic applications supplied `webTitle`. A controlled evaluation of the cache template is the only support here for `prerenderCache`. | Run prerendering with empty and populated data. Compare with ordinary Apollo state. |
| [TanStack Start](../../catalog/technologies/t/tanstack-start/notes.md) | The streaming React build supplied `options` after hydration. Standalone Router lacked it. | Compare a configured data-only navigation with standalone Router SSR serving the same route. |
| [Next.js](../../catalog/technologies/n/next-js/notes.md) | Secondary finding. `nextBuildId` appeared on three Pages applications in the Blitz comparison. The Flight evidence comes from a separate author build. | Trace Pages and App Router navigation beside ordinary React streaming. Preserve the unedited document. |
| [Shopify](../../catalog/technologies/s/shopify/notes.md) | Secondary finding. `shopifyGlobal` contributed alongside CDN evidence on two Hydrogen analytics examples. Neither exercised a Dawn theme. | Check a Dawn section and its namespace against an embedded Buy Button and copied section markup. |

### Applications and components reported by authors

| Entry | What was exercised | Next comparison |
| --- | --- | --- |
| [Elm](../../catalog/technologies/e/elm/notes.md) | A compiled Main program rendered. Terser retained the global entry point and esbuild hid it. | Check both wrappers before initialization and after rendering, alongside a native component. |
| [Ext JS](../../catalog/technologies/e/ext-js/notes.md) | Three builds exposed the registry and factory. Two rendered panels. Sencha Touch also exposed the factory. | Mount a Modern panel and a Sencha Touch component. Check the registry separately. |
| [Polymer](../../catalog/technologies/p/polymer/notes.md) | An upgraded element exposed both properties. Native and Lit elements lacked them. | Put the two properties on unrelated nodes to test whether the collector combines them. |
| [React Router](../../catalog/technologies/r/react-router/notes.md) | Framework applications retained context and manifest through navigation on two release lines. Library examples shared the version. | Compare client and server routing with discovery enabled against BrowserRouter and a data router. |
| [Stencil](../../catalog/technologies/s/stencil/notes.md) | An Ionic component acquired a hook after upgrade in two distributions. Calcite, native and Lit examples lacked it. | Record the runtime view alone for both component families and controls. |
| [WooCommerce](../../catalog/technologies/w/woocommerce/notes.md) | A [WordPress experiment](runtime-coverage.md#interpretation) found the Ajax property on two releases. The regular case prints the declaration. | Pin the storefront data and check whether the property survives loader removal, alongside WordPress and Elementor alone. |
| [YUI](../../catalog/technologies/y/yui/notes.md) | The v3 seed exposed the add function and module registry. Other reports leave the version and both legacy probes uncertain. | Trace both release families with the script URL hidden. Separate the seed and DOM stamp and include a Yahoo namespace alone. |

### Released scripts and partial startup

| Entry | What the experiment established | Next comparison |
| --- | --- | --- |
| [Apache Wicket](../../catalog/technologies/a/apache-wicket/notes.md) | Two Ajax releases created the call constructor without a server callback. | Trace a working callback alongside jQuery alone. |
| [Bitrix](../../catalog/technologies/b/bitrix/notes.md) | Two cores exposed the session helper with a message stub. The cached path was simulated. | Compare a combined asset from an installed site with a BX shim and an embedded widget. |
| [core-js](../../catalog/technologies/c/core-js/notes.md) | Two global releases exposed the flag. Pure and library builds stayed clear. | Check mixed global and pure builds in both orders against pure alone. |
| [Dojo Toolkit](../../catalog/technologies/d/dojo-toolkit/notes.md) | Both releases exposed three probes. A renamed loader failed during startup. | Configure the renamed loader, mount an asynchronous Dijit widget and compare RequireJS. |
| [Drupal](../../catalog/technologies/d/drupal/notes.md) | Core supplied the behavior API. The test supplied the legacy asset inventory. | Collect Drupal 7 with aggregation on and off alongside Backdrop with its compatibility alias. |
| [HubSpot](../../catalog/technologies/h/hubspot/notes.md) | The publisher script exposed the v2 form factory. A separate loader produced an iframe. | Mount a valid form with the factory and compare an imported form and a shim. |
| [Jakarta Faces](../../catalog/technologies/j/jakarta-faces/notes.md) | Mojarra and MyFaces scripts exposed the request and state pairs on otherwise blank pages. | Compare live views before and after an Ajax postback with a generic request helper. |
| [Livewire](../../catalog/technologies/l/livewire/notes.md) | Released clients exposed the element and API properties. The setup supplied hydration data. Configuration and legacy token probes remain uncertain. | Trace Laravel with both standard and bundled loaders and a page with an unrelated token. |
| [Meteor](../../catalog/technologies/m/meteor/notes.md) | Two client releases generated the flags after receiving a configuration from the test. | Capture configuration and flags from Blaze and React builds beside an unrelated Meteor namespace. |
| [Popper](../../catalog/technologies/p/popper/notes.md) | Full, lite and legacy public builds exposed the expected exports. Private copies lacked them. | Position a real popover in each build and compare Bootstrap’s bundled copy. |
| [RedwoodSDK](../../catalog/technologies/r/redwoodsdk/notes.md) | The emitter and constructor produced a context object in isolation. | Trace assembled and streamed responses in a working Worker and compare Classic and a plain Worker. |
| [UI5](../../catalog/technologies/u/ui5/notes.md) | Both hosts supplied the same core. Startup failed after three unnamed functions appeared. | Supply the missing modules. Record define, require and configuration separately on a working component and Web Components alone. |
| [Vaadin Flow](../../catalog/technologies/v/vaadin-flow/notes.md) | A template with substituted values and a module initializer exposed both functions. | Compare a server-backed view with a component alone and with client routing. |
| [Waku](../../catalog/technologies/w/waku/notes.md) | The client and router wrote import and prefetch properties. The hydration flag lacks a direct trace. | Separate all three writes in working server and client builds, including the error fallback. |

### Runtime evidence missing at first review

These six entries lacked corroboration at the initial review. Publisher markup, API definitions and a staged transition can support other claims. The following sections record the application and declaration checks we ran for these six.

| Entry | What was missing | Next comparison |
| --- | --- | --- |
| [MediaWiki](../../catalog/technologies/m/mediawiki/notes.md) | The test assigned page name, article ID and module state. | Capture an article and special page across ResourceLoader startup. Compare an imported fragment in another wiki. |
| [PrestaShop](../../catalog/technologies/p/prestashop/notes.md) | The application report omitted the live object and token probes. | Check the typed base URL and token on a running shop against thirty bees and copied cart markup. |
| [Qwik City](../../catalog/technologies/q/qwik-city/notes.md) | A click replay supplied the SPA flag. | Record a production navigation and repeat with plain Qwik. |
| [Remix](../../catalog/technologies/r/remix/notes.md) | Existing comparisons did not isolate live context, manifest and route properties. | Trace Remix 1 and 2 after navigation alongside React Router framework mode. |
| [Squarespace](../../catalog/technologies/s/squarespace/notes.md) | The isolated test loaded a resource. The context examples came from reductions. | Record typed context during startup on different templates, a portable plugin and a copied empty object. |
| [Vike](../../catalog/technologies/v/vike/notes.md) | The recipe supplied the post-render value after a click. | Capture `fullyRenderedUrl` on a real client transition alongside server routing and plain Vite SSR. |

## What changed when we ran the applications?

We assigned the three framework gaps above to fresh evaluators. Each built working applications and close controls and froze the inputs before reading predictions or detector definitions. We checked the three manifest digests, eligibility of original applications and controls for every claim, and the phase results against the runtime keys in the development report. The evaluators used separate contexts in a shared checkout. The four Qwik City applications, eight Vike applications and four Remix applications used local production builds with browser egress blocked. No test set an expected global.

**The same product name can conceal a lost signal.** The table shows the runtime view in isolation and the combined page result on the same applications. Each row represents two releases. The control column counts findings for the assigned target after navigation. Separate full and production runs agreed. These compare phases and modes of the current build, with no historical or field accuracy claim.

| Application and control | Runtime at mount | Runtime after navigation | Combined after navigation | Control hits in either view |
| --- | ---: | ---: | ---: | ---: |
| Qwik City and plain Qwik | 0/2 | 2/2 | 2/2 | 0/2 |
| Vike client routing and plain Vite SSR | 2/2 | 2/2 | 2/2 | 0/2 |
| Vike server routing and plain Vite SSR | 0/2 | 0/2 | 2/2 | 0/2 |
| Remix and React Router | 2/2 | 2/2 | 2/2 | 0/2 |

- **Qwik City 1.9.1 and 1.20.5.** Render a server route, increment a counter, follow a Link with a route loader and return. Compare plain Qwik with the same counter and History API transition. Both kept the document and state. The route and link already identified City. The [regular fixture](../../catalog/technologies/q/qwik-city/browser.json) assigns a boolean on click. In the applications the first working counter click left `citySpa` absent. The flag appeared after navigation and persisted on return. Both builds prefetched route data before navigation. A request alone would have put the transition too early.
- **Vike 0.4.228 and 0.5.1.** Serve two interactive pages in each routing mode. Match the document change or retained navigation in a plain Vite 7.3.1 application. The [fixture](../../catalog/technologies/v/vike/browser.json) supplies `fullyRenderedUrl`. In the real applications only client routing set it. Client navigation updated it even when the initial JSON still described the first page. All four Vike applications had identifying JSON. Removing the JSON after navigation in a derived experiment retained both client hits and lost both server hits. Internal router flags appeared even before the page was interactive, and their paths differed across releases. They merit separate evaluation for presence only.
- **Remix 1.19.3 Classic and 2.17.2 Vite.** Compare a stateful route change and data request with React Router DOM 6.30.1 data routing and React Router 7.9.6 framework mode. Complete server HTML identified both examples. At the first inline script only context was available. After hydration the document alone missed both. Runtime supplied all three keys, `context`, `manifest` and `routes`. Context and either companion reached Probable. The route registry gained the destination during real navigation. The [test recipes](../../catalog/technologies/r/remix/browser.json) directly construct subsets of this state.

**What failed during evaluation.** The first React Router 7 control served a document that failed hydration. The evaluator caught this before freezing and repaired the streaming setup. A Qwik control had a missing bundle graph response despite working interaction and no page exception. The evaluator preserved the first run and served the existing locked JSON in a separate follow-up. All 20 application and stage combinations retained the same decisions and signals in both modes. Check HTTP errors, blocked requests, console and page exceptions separately. A visible page or a successful click can hide a broken control.

These assignments corroborated five additional pairs. At this point in the review, 12 of the original 72 pairs had an exact application trace, 41 others corresponded to author descriptions and 19 lacked a verified mapping. The two secondary findings in the original review remain secondary. The trials left the 33-entry CI list and its inputs unchanged.

| Private record | Manifest SHA-256 prefix | First result SHA-256 prefix |
| --- | --- | --- |
| Qwik City | `7e7ae458a4ff01d8` | `e1870b197fad4d61` |
| Vike | `5792a97110400e62` | `3a3675aa485c36b3` |
| Remix | `7680287a9767a4e8` | `3026b1b8878cc165` |

No input signature repeated in the three manifests or matched a regular development signature. Application signatures and browser recipe signatures use different representations. The evaluators also compared actual release and route behavior with the supplied-state recipes. Treat the two releases of a framework, phase changes, both catalog modes and all follow-up runs as correlated. The comparison covers page evidence, with no JavaScript bundle attribution.

## What initialization can remove

Two evaluators independently froze their applications and controls before inspecting definitions and recipes. They replayed the page collector in Chromium 161 against the full and production catalogs. Fresh installations reproduced both studies. All counts below refer to cases on one configuration per product. Related pages, repeats and phases share the same underlying code. These studies used no bundle scanning or document response headers.

| Installation | Runtime once initialized | Runtime after interaction | Page without runtime after interaction | Combined page after interaction | Original control hits after interaction |
| --- | ---: | ---: | ---: | ---: | ---: |
| MediaWiki 1.43.15, Vector 2022 | 2/2 | 2/2 | 2/2 | 2/2 | 0/1 |
| PrestaShop 8.2.5, Classic with blockwishlist 3.0.2 | 0/2 | 0/2 | 2/2 | 2/2 | 0/1 |

**MediaWiki supplied its answer before ResourceLoader ran.** The evaluator held the startup script on a local article and Special:Version. Both already supplied `mediawikiPageName`, `mediawikiArticleId` and `mediawikiModuleState`. The document reached Probable and runtime reached Confirmed while the loader was still undefined. An ordinary replay verified module readiness, a table toggle and navigation. Timing reached Probable after the scripts arrived. A separate DokuWiki 2025-05-14b installation stayed clear. Switching the same article to MonoBook retained the finding. A reader displaying the exported fragment with the same jQuery stayed clear. These last two cases are derived.

The [seven MediaWiki recipes](../../catalog/technologies/m/mediawiki/browser.json) ran without requests. Each of the two local passes served 14 successful scripts, with no HTTP errors, blocked or failed requests, console errors or page exceptions. A synthetic click can model a delayed declaration. It cannot prove that startup completed.

**The [PrestaShop examples](../../catalog/technologies/p/prestashop/browser.json) kept the fields that a live component changed.** The evaluator opened a working quick view on the storefront and added an item through the product page’s Ajax cart. An independently implemented jQuery cart and a derived card with the same theme CSS stayed clear. No related storefront fork was available. Both live pages stayed at Probable through document and timing evidence. The cart and storefront scripts still explained why.

At document start the frozen run had no runtime signals. **A follow-up diagnostic on just the two positive pages** recorded keys during startup. It measured property transitions without scoring those intermediate states or replaying controls. On both pages the same `prestashop` object persisted after the inline declaration. The URL configuration and storefront token started as own data properties. Both identifying keys still fired immediately after the core script loaded. By the wishlist vendor script’s load event, Vue had made the relevant fields getters and setters. Fox Dive [skips accessors](../../packages/browser/runtime.mts). A diagnostic pass blocked only the wishlist product bundle in addition to the normal network restrictions. Both keys remained observable. Restoring the bundle lost both again. This interruption isolates a dependency in this release and is excluded from the original outcomes. Keep the accessor safeguard. Compare a shop configured without the module and an actual fork before proposing a substitute rule.

The product page attempted six external requests for SVGs at a malformed host. The blocked requests produced six console errors. There were no HTTP errors or page exceptions. The storefront exhibited the same transition without those requests. During installer discovery the help command attempted a default database connection and was denied. The verified repeat used a disposable database, a private socket and no external database access. An installer warning during cache warmup did not prevent the interaction checks.

| Private record | Manifest SHA-256 prefix | First result SHA-256 prefix | Diagnostic |
| --- | --- | --- | --- |
| MediaWiki | `ef8b8a73fc952b64` | `6bf41a5ca907ea9e` | Summary of paused and normal startup, `16c47fd871346888`, followed by a separate reinstall |
| PrestaShop | `ea5ad9034b96aae9` | `2654d16ad846fbbe` | Load, block and restore the wishlist bundle, `12aed61d45c82525` |

## What a publisher declaration can prove

The [Brine](https://brine-demo.squarespace.com/) and [Bailard](https://bailard-fluid-demo.squarespace.com/) publisher demos returned template versions 7 and 7.1. From each HTML response we took the exact `script[data-name="static-context"]` element. We verified that its body consisted of the namespace initialization and a JSON assignment. We ran only that reviewed element on a local page with external traffic blocked. This is a **capture reduction** after rule inspection. It cannot fill the independent application requirement.

Both declarations supplied the `squarespaceContext` runtime key, with a website ID present. The document alone gave Probable and runtime alone gave Confirmed. Removing the script element lost both document hits and kept both runtime hits. Four related controls stayed clear in both phases. Two made the declarations inert. Two ran Brine’s announcement bar reader by itself and alongside an unrelated `Static` namespace. A reference to the property did not create it. Both catalog modes agreed, with no secondary findings, failed requests or console or page errors. A second run reproduced the same result file.

The two element SHA-256 prefixes were `6ba6e0b986507ced` and `471315111d58dca1`. The manifest prefix was `d1dad50e2c133454` and the result prefix was `770515a5b7d5e7bf`. This verifies one more target and key pair at declaration time. Whether the property survives full site initialization is still open. The [development recipe](../../catalog/technologies/s/squarespace/browser.json) that assigns an empty object also passes. Neither a valid site ID nor a working site is required to recognize the declaration.

## What remains unverified

Across the same **72 target and key pairs**, 17 have application traces, including the two PrestaShop keys observed only during startup and the two original secondary findings. One more has the Squarespace declaration replay. Another 41 have author descriptions of the property. **13 still lack an exact mapping**. The ledger below keeps partial gaps on entries where another property was already established.

| Target | Runtime keys still to trace |
| --- | --- |
| Drupal | `drupalLegacyCoreInventory` |
| Expo Router | `expoRouterLoader`, `expoRouterPrefetch` |
| Livewire | `livewireConfig`, `livewireLegacyToken` |
| Meteor | `meteorConfig` |
| UI5 | `ui5Define`, `ui5Require`, `ui5Config` |
| Waku | `hydrate` |
| YUI | `yuiVersion`, `yuiLegacy`, `yuiRegister` |

These 13 keys did activate in regular tests. Their real-world source is the open question. The [separate audit of unexercised checks](check-coverage.md) starts from the opposite observation, where the regular examples did not activate a particular key or source at all.

## When two sources repeat the same key

We delayed the client modules on the same four Remix and React Router applications. This was a derived experiment. Both Remix documents already supplied `context` and `routes`. Runtime repeated only `context`. Our first report gave credit to both sources for a finding the document could establish alone. The corrected [source calculation](../../tools/evaluation/research.mts) credits the DOM and records the partial runtime evidence separately. Once the modules loaded, the document lost that pair and runtime identified both releases on its own. Both controls stayed clear.

We replayed the four applications on the final tooling. All 24 comparisons across the three phases and two catalog modes retained their original views and runtime keys. The eight delayed comparisons retained the same isolated and combined decisions. Omitting runtime gave the same result as the document alone during the delay. The SHA-256 prefixes of the two replays were `74b8751c6ec8ea39` and `c544e3d7adef7e6e`. These checks verify attribution and add no independent examples.

Across the 118 regular positive cases with a runtime activation, **114 identified the target from runtime alone**. In 104 of those, the remaining page sources missed. In ten they independently identified the same product. Shopify, Slick Carousel and Turbo each needed a combination of document and runtime evidence. The Solid runtime signal failed to identify the target even in combination with the rest of the page. Its JavaScript bundle supplied the finding.

The number of entries with a runtime activation rose from 51 to 67 of 70. The number with a positive hit from runtime in isolation rose from 48 to 63. These counts reflect which examples we exercised. They include staged examples. For [independent review](contribution-trial.md#batch-handoffs), require working applications and compare the result with and without runtime on both builds.

## Recheck the selection

Generate `dist/development-coverage.json` with the [catalog-wide check](../evaluation.md#catalog-wide-development-check). The key intersection matters because a neighboring product can activate a runtime signal on the same page.

```sh
node --input-type=module <<'JS'
import {readFileSync} from "node:fs"
const result = JSON.parse(readFileSync("dist/development-coverage.json"))
const only = new Set(result.coverage.gaps.runtimeWithoutBundle)
for (const row of result.rows) {
  if (!row.expected || !row.runtimeSignals) continue
  const keys = row.runtimeSignals.filter(k => result.matrix[row.id].runtime.keys.includes(k))
  if (!keys.length) continue
  console.log(row.id, row.pattern, keys, row.builtPackage ?? "no bundle", only.has(row.id))
}
JS
```

Read each matching `browser.json` recipe. Compare the code assigning a property, the entry that supplied the bytes and the application that produced the final state. Run the closest dependency alone. Keep controls and before/after observations for the exact key and variant, including a release that bypasses an already successful route.
