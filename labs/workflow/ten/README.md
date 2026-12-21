# Ten additional integrations

Three authors handled editors, visual libraries and progressive enhancement in isolated drafts. The coordinator handled @sentry/browser, merged the drafts and scored them. Two other authors independently wrote [Chromium scenarios](independent/) with no access to the rules or prior failures. They checked readiness using an empty detection plan. No detector changes followed scoring.

## Development

[Fixed comparisons](development.json) went from 33/48 to 45/48 with zero regressions or false positives on 47 controls. Sentry started without evaluation cases, so its fixed rows were supplied before its rule edit. Added cases reached 41/43 with zero collisions on 72 controls. The two misses were Sentry applications tested without access to script contents. Both matched with JS. Fixed misses remain for inline-only Ace and Quill initialization and an import map mentioning Leaflet. These are disclosed inputs.

## Independent replay

| Evidence | Target hits | False positives |
| --- | ---: | ---: |
| [Original page rules](original.json) | 12/24 | 2/14 |
| [Revised page rules](revised.json) | 19/24 | 2/14 |
| [Revised page rules and full JS index](full.json) | 22/24 | 2/14 |

All 38 target labels had matching input signatures across runs. No exact input matched the same target's development set. Ace and CodeMirror serve as reciprocal controls. Similar application patterns and shared packages limit independence. This small sample measures selected scenarios with local scripts available. It cannot establish site-wide prevalence, extension acquisition success or the release precision target.

- Swiper gained one detection. KaTeX, Alpine and htmx gained two each. Two Turbo uses escaped both revised passes. One stream disappeared after rendering and one navigation opt-in lacked sufficient corroboration.
- An inactive htmx link and an unregistered turbo-frame both produced Confirmed findings before and after. The validators labeled library execution, while these rules detect authored markup. Preserve both labels. Distinguish integration markup from execution when presenting results.
- All three [Sentry applications](sentry.json) required JS. Both independent core-only controls stayed clear. Two additional re-export checks verify removal of the browser package and are excluded from the 38 labels. The full index already contained the JS evidence before this trial.
- All three Alpine applications also reported Vue. Alpine 3.17.6 embeds @vue/shared and @vue/reactivity in dist/module.esm.js. The Vue reference configuration claims the whole @vue/ scope. Review shared runtime ownership separately. Quill also reported eventemitter3 and the Lodash family. Secondary results have no ground-truth labels here.

## Reproduction

After [setup](../../../docs/evaluation.md#comparing-development-cases), run from the repository root with reviewed recipes. The original report records the pre-edit catalog. To reproduce it, point FOX_CATALOG at the original catalog snapshot if available. Full replay uses the current build.

```sh
node labs/workflow/ten/replay.mjs
node labs/workflow/ten/replay.mjs --full
node labs/workflow/ten/scripts.mjs labs/workflow/ten/independent/sentry-browser/browser.json
```

Keep this set for regression work. Future tuning needs another independent sample. The expansion decision remains paused.
