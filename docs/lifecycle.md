# Detector lifecycle and December 2026 review

Each entry has an editorial status in technology.json. A supported detector ships with its existing confidence levels. Research preserves a candidate whose usefulness or evidence still needs work. Experimental preserves a working detector with unresolved validation concerns. Retired records a superseded or rejected approach. The last three require a statusReason explaining the decision. The [backlog](backlog.md) includes those entries and also lists supported entries with explicit untested or unavailable channels or a missing research record. Regenerate it with `vp exec node tools/catalog/backlog.mts > docs/backlog.md`. A missing record calls for an inventory. It does not establish an ineffective detector. The generated list also opens with the measured misses and next experiments from the development gap register. Consult the [independent findings](research/detector-audit-resolution.md#open-questions) for deployment-specific gaps that the development set cannot reveal. The [development check](evaluation.md#catalog-wide-development-check) reports measured misses and unused checks separately. See [the workflow review](research/detector-workflow-review.md) for the gaps in independent evidence.

## Review decisions

I reviewed the 169 entries against their function, evidence channels, development examples where available, [reference builds](https://github.com/colecrouter/fox-dive/blob/95b135d2c3d8fe41080fbb323b7e5ab4eece9ce3/labs/workflow/quality/results.md) and [application attribution flags](https://github.com/colecrouter/fox-dive/blob/95b135d2c3d8fe41080fbb323b7e5ab4eece9ce3/labs/workflow/quality/applications.json). The [entry inventory](lifecycle-inventory.md) records the inputs and decisions. These are provisional editorial judgments. No new independent accuracy assessment took place.

- Retain useful page, service, document and framework observations at their current scope. A script reference can be inert. Some early entries have just one positive example. Prioritize those for broader controls before expanding claims.
- Keep product components when they explain a useful finding. Keep Floating UI Core as the group root despite its limited standalone coverage. Keep Valibot and Fast XML Parser for the builds they can identify. Keep Lodash at family scope. Sparse matches alone do not show incorrect attribution.
- Move all eight packages implicated by the ten archived application flags out of production pending review. Missing source-map attribution alone cannot establish an error. Joi and markdown-it deserve particular attention because votes traced to unrelated code in Swagger. The other six have weaker evidence of a problem. Three of the eight are small event utilities with a separate editorial concern.
- Defer class helpers, an equality helper and Nano ID until their standalone value is clearer. Redux Thunk cannot reach threshold in the reviewed index. The remaining Redux components still group together. No detector was retired.
- Keep Marked for bundle evidence. Both [Marked](../catalog/technologies/m/marked/notes.md) and [markdown-it](../catalog/technologies/m/markdown-it/notes.md) remain candidates for SSR investigation. Six default examples rendered identically. Avoid attributing generic markup or assuming that shipping a parser establishes use.

## Fixed development comparison

Started 2026-12-21 13:26 UTC on d19543c. One metadata and packaging iteration. For each of the 79 entries with fixture, evaluation or browser inputs, run `vp exec node tools/evaluation/index.mts ID --freeze PATH --json` before editing and substitute `--compare PATH` afterwards. Include `--render` for the 13 trusted browser entries on both runs. Keep separate paths outside the catalog. The other 90 entries rely on existing reference research. Boolean fixture maps run in validation separately.

The original and final development catalogs compiled to 8009c743faadccde. Both scored 299/345 strong positives and 0/415 strong control matches across 612 markup, 71 timing, 47 Chromium and 30 bundle cases. No changed classifications, reasons or secondary findings, no added cases and no regressions. Individual checks activated on controls for Alpine, AngularJS, Element Plus, htmx, KaTeX, Sentry, Tailwind, Turbo and WordPress. They stayed below threshold. Secondary findings include expected integrations and bundled dependencies such as mitt. They are outside the target control count.

These counts describe the full development catalog. The 156 supported entries include 87 reference packages. Separate minified browser builds of Joi and markdown-it matched only in development. Marked matched in both development and the production CLI. The packaging tests check the production index and application versions.

### Triage of the 46 positives outside the strong count

- Three implementation examples (Cart Functionality, Open Graph and Priority Hints) reported Observed. Their strong-match labels need separate adjudication. The Svelte scoped class reported Review because attribution is ambiguous.
- Missing rules include Ant Design button and menu, Drupal settings, Gatsby wrappers and loader, Mailchimp form and validation script, Mapbox CDN, MathJax CDN, Meta Pixel image, MUI chip, reCAPTCHA alternate host, UIkit navbar, Vuetify card, Webflow exported assets and Wix Thunderbolt. These candidates still need controls.
- Unsupported mechanisms include Jekyll and MkDocs comments and Leaflet import maps. Static acquisition misses the dynamically inserted Meta Pixel script. The rendered Sentry breadcrumb factory exposes no initialized client. Its paired bundle matches.
- Programmatic Bootstrap, Element Plus switch and rating, and MapLibre custom marker need additional acquisition or distinctive rules. Existing browser scenarios omit bundle scoring. The remaining misses are ambiguous from available evidence alone. These include inline calls or imports (Ace, Apple Pay capability checks, Fathom, Hotjar, Mapbox, Mixpanel, Quill and Statsig), Ghost Portal on another site, Hexo and Hugo credits, local MathJax and MkDocs assets, Tailwind-compatible classes and a custom Umami host. No labels, thresholds or scoring rules changed.

## Next research

Phase 4.5 added [opt-in response header checks](network-evidence.md), timing and document evidence. Cookie names and request headers are deferred pending concrete attribution cases. Product design remains a later discussion.

The [Phase 4.6 optimization review](https://github.com/colecrouter/fox-dive/blob/95b135d2c3d8fe41080fbb323b7e5ab4eece9ce3/labs/workflow/optimization/README.md) updates the development counts, documents independent cases and traces ambiguous experimental matches. The [supported inventory](https://github.com/colecrouter/fox-dive/blob/95b135d2c3d8fe41080fbb323b7e5ab4eece9ce3/labs/workflow/optimization/inventory.md) records follow-up priorities.

## Catalogue license review

Revisit automated catalogue license review after contributors have used the current policy in practice.
