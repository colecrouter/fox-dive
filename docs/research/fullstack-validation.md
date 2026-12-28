# Fullstack framework validation

On 28 December 2026, the batch covered 14 missing products, eight experiments and 12 existing entries at `3316a8d`. The review accepted 21 additions and 12 updates. Findings describe product presence, including declarations that never initialize and components embedded in another application. They cannot determine the primary application or name a live server from a static copy.

## Development results

Independent evaluators froze examples before seeing the proposed rules. Authors worked separately, freezing development inputs before changing existing rules or replacing inactive scaffolds. Reviewers checked each proposed revision before the independent comparison. The [evaluation guide](../evaluation.md) describes scoring, input signatures and the difference between original deployments and controlled replays.

On the accepted entries, fixed hits increased from 46 to 175 across 177 positives. All 132 fixed controls stayed clear. Added inputs yielded 43/45 positives and zero matches on 47 controls. No fixed case regressed. The initial counts for new entries measure a scaffold. The control columns below count examples, including controls that can activate supporting evidence below the reporting threshold.

Fresh missed nested island comments. The custom Inertia script roots remain ambiguous with pagination, including beside Vue SSR markup. Next.js missed a removed CDN chunk in a timing-only replay. The [development observations](../../tools/evaluation/fixtures/development/observations.json) retain the two custom roots and the removed chunk. The Fresh browser recipe preserves the nested comment case.

| Product | Fixed hits before → after | Added hits | Fixed controls | Added controls | Coverage decision |
|---|---|---|---|---|---|
| [Remix](../../catalog/technologies/r/remix/notes.md) | 0 → 7/7 | 1/1 | 7 | 0 | Accept paired legacy bootstraps and Remix 3 declarations. Marker-free routes remain invisible. |
| [TanStack Start](../../catalog/technologies/t/tanstack-start/notes.md) | 0 → 4/4 | — | 7 | 0 | Require a hydration boundary or client options. Router-only startup and inert SSR can lack both. |
| [RedwoodSDK](../../catalog/technologies/r/redwoodsdk/notes.md) | 0 → 4/4 | — | 7 | 0 | A document context declaration identifies SDK presence. Generic React streaming cannot. |
| [RedwoodJS Classic](../../catalog/technologies/r/redwoodjs/notes.md) | 0 → 5/5 | — | 6 | 0 | Accept the verified Classic prerender and client globals. A generic GraphQL client or static shell cannot identify Classic. |
| [Waku](../../catalog/technologies/w/waku/notes.md) | 0 → 8/8 | — | 6 | 0 | Accept Waku client and hydration globals. Disabled prefetch, renamed code and script removal can hide them. |
| [Vike](../../catalog/technologies/v/vike/notes.md) | 0 → 4/4 | 1/1 | 6 | 0 | Modern and predecessor JSON contexts identify Vike. HTML-only pages can omit both. |
| [Mochi](../../catalog/technologies/m/mochi/notes.md) | 0 → 6/6 | — | 4 | 0 | Local production islands and hydration paths distinguish Mochi from SvelteKit. Server-only CSS and removed-loader timing alone remain gaps. |
| [Analog](../../catalog/technologies/a/analog/notes.md) | 0 → 7/7 | — | 4 | 0 | The Angular server contexts identify Analog. Plain Angular hydration stays separate. |
| [Fresh](../../catalog/technologies/f/fresh/notes.md) | 0 → 8/9 | 3/3 | 4 | 0 | Accept specific state, boot and island declarations. Nested comments alone remain outside the collector’s reach. |
| [Meteor](../../catalog/technologies/m/meteor/notes.md) | 0 → 6/6 | — | 4 | 3 | Accept the parsed configuration path, runtime configuration and paired client flags. Nested query URLs stayed clear. |
| [Inertia.js](../../catalog/technologies/i/inertia-js/notes.md) | 0 → 8/9 | 1/2 | 6 | 3 | Accept protocol payloads, default app roots and managed head declarations. Custom script roots remain ambiguous with pagination. |
| [Phoenix LiveView](../../catalog/technologies/p/phoenix-liveview/notes.md) | 0 → 7/7 | 1/1 | 6 | 0 | Root attributes identify LiveView without reading session values or inferring a connection. |
| [Jakarta Faces](../../catalog/technologies/j/jakarta-faces/notes.md) | 0 → 9/9 | — | 6 | 0 | Accept the state protocol and namespaced resources, without identifying a particular implementation. A removed component asset may escape timing coverage. |
| [Vaadin Flow](../../catalog/technologies/v/vaadin-flow/notes.md) | 0 → 5/5 | — | 6 | 0 | Accept the specific bootstrap and client API. A linked module or Vaadin elements alone cannot identify a live view. |
| [SolidStart](../../catalog/technologies/s/solidstart/notes.md) | 0 → 4/4 | — | 5 | 0 | Accept the islands declaration or paired path and hydration evidence. Shared server-function URLs alone stay clear. |
| [Qwik City](../../catalog/technologies/q/qwik-city/notes.md) | 0 → 4/4 | — | 4 | 1 | Accept route and client navigation declarations. Qwik-only pages do not establish City. |
| [Expo Router](../../catalog/technologies/e/expo-router/notes.md) | 0 → 5/5 | 2/2 | 4 | 0 | Accept web loader and hydration declarations. Generic Expo paths cannot distinguish routing. |
| [Shopify Hydrogen](../../catalog/technologies/h/hydrogen/notes.md) | 0 → 3/3 | — | 6 | 1 | The optional Perf Kit application declaration names Hydrogen. Analytics-free and legacy output may be invisible. |
| [Blitz](../../catalog/technologies/b/blitz/notes.md) | 0 → 1/1 | 1/1 | 4 | 1 | Accept the toolkit runtime hooks. Legacy and inactive builds can be indistinguishable from Next.js. |
| [Apache Wicket](../../catalog/technologies/a/apache-wicket/notes.md) | 0 → 11/11 | — | 5 | 0 | Accept Ajax and generated form evidence. Removed legacy and hashed scripts can escape timing checks. |
| [Symfony UX Live Components](../../catalog/technologies/s/symfony-ux-live-component/notes.md) | 0 → 7/7 | — | 6 | 0 | Accept the live controller and serialized attributes or a specific distribution. Stimulus alone stays clear. |
| React Server Components | — | — | — | — | Flight row fragments collide with unrelated payloads. Two draft fixtures were invalid and the technology scorer cannot grade implementation findings. Keep product-specific reasons only. |
| [Next.js](../../catalog/technologies/n/next-js/notes.md) | 5 → 7/7 | 3/4 | 1 | 2 | Accept Pages and App Router evidence and credited publisher icon. Removed hashed assets alone can be missed. |
| [React Router](../../catalog/technologies/r/react-router/notes.md) | 0 → 4/4 | 1/1 | 3 | 1 | Keep library detection and name framework evidence only when its bootstrap appears. Import maps remain a gap. |
| [Nuxt](../../catalog/technologies/n/nuxt/notes.md) | 3 → 3/3 | 5/5 | 0 | 3 | Accept versioned payload coverage. Custom or stripped routes can abstain. |
| [SvelteKit](../../catalog/technologies/s/sveltekit/notes.md) | 3 → 3/3 | 3/3 | 0 | 4 | Accept bootstrap evidence for custom asset paths. A Svelte-only page does not establish Kit. |
| [Astro](../../catalog/technologies/a/astro/notes.md) | 3 → 3/3 | 4/4 | 0 | 3 | Accept island coverage. Pages without a generator or framework markers can be indistinguishable. |
| [Quasar](../../catalog/technologies/q/quasar/notes.md) | 4 → 4/4 | 5/5 | 2 | 4 | Accept card markup as component evidence. Do not infer a CLI build or server rendering. |
| [Gatsby](../../catalog/technologies/g/gatsby/notes.md) | 6 → 6/6 | 3/3 | 2 | 4 | Retain scoped generator-free coverage. Standalone page-data timing remains inconclusive. |
| [Laravel](../../catalog/technologies/l/laravel/notes.md) | 3 → 3/3 | 1/1 | 3 | 4 | The Livewire declaration is correlated evidence. Blade and Inertia alone cannot identify Laravel. |
| [Rails](../../catalog/technologies/r/rails/notes.md) | 3 → 3/3 | 2/2 | 3 | 3 | Accept the paired form helper evidence. Standalone Turbo and portable UJS markup remain ambiguous. |
| [Django](../../catalog/technologies/d/django/notes.md) | 6 → 6/6 | 2/2 | 0 | 4 | Accept the admin sidebar combination. Copied CSRF fields can reproduce the existing form finding. |
| [ASP.NET](../../catalog/technologies/a/asp-net/notes.md) | 7 → 7/7 | 2/2 | 1 | 3 | Accept paired antiforgery and validation markup. Plain Razor output and partial controls may lack evidence. |
| [Spring](../../catalog/technologies/s/spring/notes.md) | 3 → 3/3 | 2/2 | 4 | 3 | Accept the cookie repository metadata combination. A copied default pair can reproduce the existing integration finding. |

## Review findings

- A loader query containing the Meteor configuration URL initially triggered the detector. Parsed pathname evidence cleared both hashed query controls. Inertia now checks the default script and root pair after an unrelated pagination script beside server-rendered markup triggered the initial rule.
- The Mochi author built a hydrated counter and a server-only page. A separate evaluator built a production route using a custom prefix. The hydrated island survived the prefix change. Server-only styling and timing after complete element removal remain insufficient.
- The Next.js App and Pages Router builds retained different runtime evidence after navigation. React Router framework mode exposed declarations absent in the library controls. Shared React and Vue findings remain separate.
- The React Server Components experiment produced six implementation observations. A multiline schedule could match the same row test, and two proposed examples contained invalid JavaScript. The technology scorer does not count implementation observations as strong hits. The batch leaves those probes out and preserves the scorer.
- Copied Django form and Spring metadata declarations can reproduce existing findings. The helper markup cannot establish server ownership. The Laravel and Livewire observations share evidence.

## Final review regressions

After both independent rounds, review reproduced five false positives beyond the development counts above. The final revision requires a Flight queue push call or initialization in Next.js inline code, stream creation for the React Router stream probe, and initializer syntax for Meteor and Remix. Optional property reads and comparisons with undefined no longer qualify. Inertia head evidence excludes scripts because a slider can read a data-inertia option from its own script element. A JSON pagination script using the exact default app identifier and root can still look like an Inertia payload.

The five added regression controls stayed clear. A rendered development comparison starting at 00:58 UTC on 28 December retained 38 hits across 41 positives and zero false positives across the 30 previous controls for these entries. They are separate from the original development and independent samples. The independent counts below apply to the earlier revisions, before these checks were narrowed.

## Independent results

Counts are grouped by round. The supplemental cases came from new evaluators who froze their examples before opening the reviewed drafts. Do not add rounds as if their sources were independent. The initial round retains insufficient samples, including entries without any distinct controls or positive cases.

### Initial

| Target | Baseline | Reviewed | Controls before → after | Excluded | Regressions |
|---|---|---|---|---|---|
| Remix | 0/2 | 2/2 | 0 → 0/1 | 0 | 0 |
| TanStack Start | 0/2 | 0/2 | 0 → 0/1 | 0 | 0 |
| RedwoodSDK | 0/1 | 1/1 | 0 → 0/1 | 1 | 0 |
| RedwoodJS Classic | 0/1 | 0/1 | 0 → 0/1 | 1 | 0 |
| Waku | — | — | 0 → 0/1 | 2 | 0 |
| Vike | 0/2 | 1/2 | 0 → 0/1 | 1 | 0 |
| Mochi | 0/1 | 0/1 | 0 → 0/2 | 1 | 0 |
| Analog | 0/2 | 1/2 | 0 → 0/1 | 0 | 0 |
| Fresh | 0/1 | 1/1 | 0 → 0/1 | 1 | 0 |
| Meteor | 0/3 | 2/3 | 0 → 0/1 | 0 | 0 |
| Inertia.js | 0/2 | 2/2 | 0 → 0/1 | 0 | 0 |
| Phoenix LiveView | 0/2 | 2/2 | 0 → 0/1 | 0 | 0 |
| Jakarta Faces | 0/1 | 0/1 | — | 2 | 0 |
| Vaadin Flow | 0/2 | 0/2 | — | 1 | 0 |
| SolidStart | 0/2 | 0/2 | — | 1 | 0 |
| Qwik City | 0/2 | 1/2 | 0 → 0/1 | 0 | 0 |
| Expo Router | 0/2 | 0/2 | — | 1 | 0 |
| Shopify Hydrogen | 0/3 | 0/3 | 0 → 0/1 | 0 | 0 |
| Blitz | 0/2 | 0/2 | 0 → 0/1 | 0 | 0 |
| Apache Wicket | 0/3 | 2/3 | 0 → 0/1 | 0 | 0 |
| Symfony UX Live Components | 0/2 | 2/2 | — | 1 | 0 |
| Next.js | 1/3 | 2/3 | 0 → 0/1 | 0 | 0 |
| React Router | 0/2 | 1/2 | — | 2 | 0 |
| Nuxt | 1/3 | 2/3 | 0 → 0/1 | 0 | 0 |
| SvelteKit | 0/2 | 1/2 | 0 → 0/1 | 0 | 0 |
| Astro | 1/3 | 1/3 | 0 → 0/1 | 1 | 0 |
| Quasar | 2/3 | 3/3 | 0 → 0/1 | 0 | 0 |
| Gatsby | 1/1 | 1/1 | 0 → 0/1 | 1 | 0 |
| Laravel | 0/3 | 0/3 | — | 2 | 0 |
| Rails | 0/2 | 0/2 | 0 → 0/1 | 1 | 0 |
| Django | 0/1 | 0/1 | — | 2 | 0 |
| ASP.NET | 0/1 | 0/1 | 0 → 0/1 | 2 | 0 |
| Spring | — | — | — | 3 | 0 |

Total positive hits changed from 6 to 28 across 62 positives. Control hits changed from 0 to 0 across 25 controls. Excluded 27 overlapping examples. No regressions were recorded.

### Supplemental

| Target | Baseline | Reviewed | Controls before → after | Excluded | Regressions |
|---|---|---|---|---|---|
| Remix | 0/2 | 2/2 | 0 → 0/2 | 0 | 0 |
| TanStack Start | 0/2 | 0/2 | 0 → 0/2 | 0 | 0 |
| RedwoodSDK | 0/1 | 1/1 | 0 → 0/3 | 1 | 0 |
| RedwoodJS Classic | 0/2 | 0/2 | 0 → 0/2 | 0 | 0 |
| Waku | 0/1 | 1/1 | 0 → 0/2 | 1 | 0 |
| Vike | 0/2 | 1/2 | 0 → 0/2 | 0 | 0 |
| Mochi | 0/1 | 1/1 | 0 → 0/2 | 1 | 0 |
| Analog | 0/2 | 2/2 | 0 → 0/2 | 0 | 0 |
| Meteor | 0/4 | 3/4 | 0 → 0/1 | 0 | 0 |
| Inertia.js | 0/4 | 2/4 | 0 → 0/2 | 0 | 0 |
| Jakarta Faces | 0/3 | 3/3 | 0 → 0/3 | 0 | 0 |
| Vaadin Flow | 0/2 | 1/2 | 0 → 0/3 | 0 | 0 |
| SolidStart | 0/3 | 1/3 | 0 → 0/2 | 0 | 0 |
| Qwik City | 0/2 | 1/2 | 0 → 0/2 | 1 | 0 |
| Expo Router | 0/3 | 0/3 | 0 → 0/3 | 0 | 0 |
| Shopify Hydrogen | 0/2 | 0/2 | 0 → 0/3 | 0 | 0 |
| Blitz | 0/4 | 0/4 | 0 → 0/2 | 0 | 0 |
| Apache Wicket | 0/3 | 3/3 | 0 → 0/3 | 0 | 0 |
| Symfony UX Live Components | 0/2 | 2/2 | 0 → 0/2 | 2 | 0 |
| Laravel | 1/3 | 1/3 | 0 → 0/2 | 0 | 0 |
| Django | 2/3 | 2/3 | 0 → 0/2 | 0 | 0 |
| Spring | 1/3 | 1/3 | 0 → 0/2 | 0 | 0 |

Total positive hits changed from 4 to 28 across 54 positives. Control hits changed from 0 to 0 across 49 controls. Excluded 6 overlapping examples. No regressions were recorded.

The first round excludes React Server Components because it failed review. The supplemental round used fresh evaluators to address duplicate exclusions and delivery gaps on selected products. It preserves the first round separately. Related examples and small control sets limit interpretation. The counts measure these frozen inputs only. Inert pages could not independently exercise the TanStack Start and RedwoodJS Classic client globals. Neither independent run establishes broad runtime coverage.

Expo Router, Hydrogen and Blitz did not match any independent positive in either round. Their development evidence covers the web hydration and loader declarations, the optional Perf Kit integration and registered Blitz middleware hooks respectively. A client bundle or an analytics-free storefront can omit those observations. The original Expo reduction used a direct assignment where a release helper serialized the loader data. Its score remains unchanged.

Three separate bundles in the Meteor, Blitz and Expo Router samples triggered Formik on both revisions. The evaluator found the same two base votes without expanded matches. Ownership remains unresolved. This is a candidate for separate fingerprint review and falls outside the prespecified controls.

## Cross-product replay

A separate replay of static HTML fixtures and entry evaluation examples covered 1,440 rows at baseline and 1,688 after integration. All 17 additional secondary findings among the reviewed products were the competing technologies represented by negative examples. For example, the Wicket control declared Jakarta Faces state, and the Mochi control referenced SvelteKit assets. Two Livewire examples repeat the same LiveView markup. These rows are development checks and are excluded from the independent counts.

## Follow-up on the missing channels

**All five products missed in both rounds matched at least one trusted local application.** The merged rules at `981d491` detected 1/11 local positives in HTML and 7/11 after initialization. An Expo single-page export and three Hydrogen configurations still missed. These 28 December 2026 observations are now disclosed.

### Additional public application audit

Before inspecting the rules, the evaluator froze 34 public documents from 30 deployments and their labels. Each row counts target–document pairs scored on inert HTML and selected response fields. No captured script ran in a browser.

| Target | Page hits | Controls hit | Evidence or limit |
|---|---|---|---|
| TanStack Start | 0/3 | 0/2 | Shared Router bootstrap. No deployed Router-only SSR control. |
| RedwoodJS Classic | 0/2 | 0/2 | Neither shell declared the prerender cache. |
| Blitz | 0/4 | 0/2 | Legacy data and response declarations. Live hooks unavailable. |
| Expo Router | 0/2 | 0/2 | Metro reached ExpoRoot. Expo core also read the hydration flag. |
| Shopify Hydrogen | 0/4 | 0/4 | Both product pages had cart forms. No initial Perf Kit match. |
| Rails | 2/3 | 0/4 | Two CSRF pairs. The anonymous RubyGems route omitted the pair. |
| ASP.NET | 2/3 | 0/6 | Two Web Forms state pairs, one also with a version field. MVC and Kestrel remain unverified. |
| React Router framework mode | 4/4 | 0/6 | Context and route modules on all four. Library and data-router controls stayed clear. |

HTML accounted for **8/25** hits. No control fired a target key (**0/28**). Grouping repeated store and Blitz routes by deployment, accepting any hit per target, gives **7/21** and **0/25**. Overlap with earlier samples is unknown. Inactive rules provide little precision evidence.

External scripts matched 4/22 positives and 3/28 controls, all through React Router package recognition. Only 38/171 queued references were sampled. All four hits depended on including module preloads. A separate inline replay rejected 46 classic scripts beginning with HTML comments. Of 212 secondary findings, review supported 180, left 28 unresolved and reproduced four development-only collisions involving Formik and DOMPurify.

### Trusted Chromium comparisons

The public misses were known. New applications used published packages and original code, independently of author fixtures. Each group’s labels, sources, locks, assets and interactions were hashed before scoring. Fresh Chromium pages loaded only local responses. The live score combined the [page collector](../../packages/browser/discover.mts) and [runtime checks](../../packages/browser/runtime.mts), excluding bundle fingerprints. Each original decision held after a quantity change or checkout navigation.

| Original local applications | Initial → live | Control hits | Decisive comparison |
|---|---|---|---|
| TanStack Start 1.170.3 | 0 → 1/1 | 0/1 | Only Start exposed `__TSS_START_OPTIONS__.serializationAdapters` after hydration. Both the Vite build and standalone Router 1.172.1 SSR exposed `__TSR_ROUTER__` and inline `$_TSR`. |
| RedwoodJS Classic 8.9.0 | 0 → 2/2 | 0/1 | The published web entry with a GraphQL Cell and a custom provider mount both exposed `__REDWOOD__APP_TITLE`. Apollo 3.13.9 alone used the same response and `#redwood-app` without it. |
| Blitz 3.0.2 | 0 → 2/2 | 0/1 | Next.js 15.5.19 Pages exports using `setupBlitzClient` and `withBlitz` registered request and cleanup hooks with RPC alone and with Auth. Next plus React Query 5.51.1 exposed neither. No RPC ran. |
| Expo Router 58.1.2 | 1 → 1/2 | 0/1 | Expo SDK 58.1.5 Metro static output declared hydration. Single-page output navigated successfully without a match. Expo core using `registerRootComponent` stayed clear. |
| Shopify Hydrogen 2025.1.1 and 2026.4.4 | 0 → 1/4 | 0/2 | The older analytics provider inserted Perf Kit despite blocked external requests. The newer provider waited for privacy readiness. Both analytics-free `CartForm` builds missed. The corresponding Hydrogen React providers with ordinary cart forms stayed clear. |

No control fired a target key. Secondary findings reflected React mounts, Next.js bootstraps, Shopify integrations and priority hints on module preloads. Generic app roots and cart forms activated supporting keys only. The [runtime walk](../evaluation.md#investigating-runtime-evidence) truncated on the Apollo 3.13.9 query apps. The direct title check still ran.

### Separate diagnostics and next checks

The historical rules detected 2/5 additional variants in HTML and 5/5 after interaction. All seven extra controls stayed clear. These targeted comparisons reuse earlier applications and remain outside the original counts.

- A Start boundary matched in HTML. Hovering hydrated it, removing the strategy attribute and leaving the options check. Two excluded attempts had an unbound route variable in a split chunk, then a click that hydrated without incrementing. Passing a prop and waiting after hover resolved both.
- Classic matched with the 8.9.0 Vite helper’s default title and on the 6.3.1 entry. Apollo 3.8.4 alone stayed clear. These esbuild tests used published entries and application aliases. A full Redwood CLI build remains untested.
- An Expo static route consuming loader data activated both loader and hydration checks. An Expo app using React Navigation 7.5.5, native stack and a pressable reproduced `REACT_NAVIGATION_DEVTOOLS`, `__react_navigation__elements_contexts` and `__reactResponderSystemActive`. These shared globals cannot identify Expo Router.
- A simulated `visitorConsentCollected` event let the 2026 provider insert the SPA Perf Kit script. No external privacy or analytics code ran.
- Both Hydrogen versions emitted a hidden `cartFormInput` with `LinesAdd` and a Shopify product variant ID. Three other POST `/cart` forms using Theme Cart 4.1.1, Hydrogen React 2026.4.6 and Storefront API Client 2.0.1 lacked that field. A deliberately same-named field encoding Storefront cart input lacked the action. A deliberately compatible React Router action reproduced the identical hidden input without Hydrogen installed. All five completed against local API responses. The full shape establishes protocol compatibility only.
- Hydrogen 2026.4.4 and standalone `@shopify/remix-oxygen` 3.0.0 both returned `powered-by: Shopify, Hydrogen`. Only Hydrogen emitted `_sfapi_proxy`. Bare React Router emitted neither. The field lies outside the [response allowlist](../network-evidence.md) and the metric alone lacks corroboration.

Production `fb933f457193507a` and development `d5350ee552b99cd6` agreed on the assigned decisions. Replaying all 29 completed cases on Node 26.15.0 and Chromium 161.0.8219.4 reproduced the page signals and decisions. An earlier replay repeated one identical navigation icon request. The digests cover the public audit manifest and sorted lists of local manifest checksums. Correlated builds cannot estimate field accuracy.

| Record | SHA-256 |
|---|---|
| Public audit | `5da6dfe0dce42fd6d97999bf6e8f30bdd14e5e35b0b7f5bc0602a3ddafe0412f` |
| Original local groups | `feed2a0ab1a1fb6f7bb17db2a2b881a1e447afaa3d4b345ba5b37ab5358a47b9` |
| Additional controls, variants, setup failures and handler diagnostics | `4b01084702ac824463c97d2acfebdbf6b757d84e450dc645e1e97b18c581b2f9` |

### Integrated replay

The public application audit was replayed after the results informed the Blitz investigation. The full catalog `770f75fcf7307e8b` and production `d9152efcf3889b96` both reproduced the same two page recoveries. BZ1 sent the Blitz response header and BZ3 contained the dedicated JSON declaration. BZ2 and BZ4 still missed. The [separate application trial](blitz-declaration-validation.md) tested those two signals with newly frozen releases.

On these **disclosed** inputs the page result changed from 8/25 to 10/25 with 0/28 control hits. The same 34 documents were scored using the original sources, labels and selected fields. Their sampled external code still gave three React Router hits on controls for framework mode. With that code included, combined findings changed from 8/25 to 10/25 and retained 3/28 control hits. The package was present on those controls. These results cannot establish framework mode from the package alone. Across all 44 public and local cases neither catalog changed any other target decision, secondary decision or script rejection.

The integrated collector also revisited the eleven original local applications and six controls using the sealed files. Both plans retained 1/11 initial hits, 7/11 after mounting and 7/11 after interaction, with 0/6 control hits. All 17 loads completed. Both Blitz apps and their stock Next.js control now also exposed `nextAssets` through timing. Their documents already identified Next.js. This supplied a second acquisition route without changing any combined decision or secondary finding. The output manifest starts with SHA-256 `7ec6f64ead6826c3`.
