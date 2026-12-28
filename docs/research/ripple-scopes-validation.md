# Independent Ripple replay for scoped and top-level import maps

**Both DOM checks passed on the retained applications.** The reviewed change recovered three scoped bindings and kept two top-level matches. Every finding was Probable. Removing [`rippleRuntimeMap`](../../catalog/technologies/r/ripple/dom.json) removed each finding. No other signal, secondary product, control hit or regression appeared on any frozen page.

| Binding and sample            | Historical hits | Before scopes | Reviewed hits | Control hits on each |
| ----------------------------- | --------------: | ------------: | ------------: | -------------------: |
| Scopes only, all              |             0/4 |           0/4 |           4/4 |                  0/5 |
| Scopes only, after exclusions |             0/3 |           0/3 |           3/3 |                  0/3 |
| Top level, all                |             0/4 |           4/4 |           4/4 |                  0/4 |
| Top level, after exclusions   |             0/2 |           2/2 |           2/2 |                  0/1 |

## Working applications

I bound the bare name `ripple` to the linked file in either `scopes[scope]` or `imports`. Scoped pages had no top-level imports. A local `main.mjs` inside the scope imported the package. I checked tarballs against npm's SHA-512 values and compared each CDN entry byte for byte with the extracted file. Playwright fulfilled every request locally in two fresh Chromium contexts per case. Each click changed visible output through the imported library. Ripple used `mount`, scoped reactive collections and an effect. The older clients also needed explicit component context.

| Retained module                                                                                   | Scope or top level | Click result                 | Entry SHA-256 prefix |
| ------------------------------------------------------------------------------------------------- | ------------------ | ---------------------------- | -------------------- |
| [Ripple 0.3.14](https://cdn.jsdelivr.net/npm/ripple@0.3.14/src/runtime/index-client.js)           | `/studio/`         | Added fennel to a seed list  | `15e33bb3a514`       |
| [Ripple 0.3.58](https://unpkg.com/ripple@0.3.58/src/runtime/index-client.js)                      | `./accounts/`      | Switched from mute to stereo | `e1852b7ce1e4`       |
| [Ripple 0.5.8](https://unpkg.com/ripple@0.5.8/src/runtime/index-client.js)                        | `/apps/`           | Added a film filter          | `3814018ea1ef`       |
| [Ripple 0.3.2](https://unpkg.com/ripple@0.3.2/src/runtime/index-client.js)                        | Top level          | Removed fragile contents     | `cb1ee148d064`       |
| [Ripple 0.3.101](https://cdn.jsdelivr.net/npm/ripple@0.3.101/src/runtime/index-client.js)         | Top level          | Approved a print proof       | `6a498cc4d25b`       |
| [Hyperapp 2.0.22](https://unpkg.com/hyperapp@2.0.22/index.js)                                     | `/outdoor/`        | Changed season               | `975dd5b1b45f`       |
| [Arrow 1.0.0-alpha.10](https://cdn.jsdelivr.net/npm/@arrow-js/core@1.0.0-alpha.10/dist/index.mjs) | `/studio/`         | Changed seats                | `5892ce0adc28`       |
| [RE:DOM 3.29.1](https://unpkg.com/redom@3.29.1/esm/index.js)                                      | `./accounts/`      | Published a draft            | `40d2d573dde7`       |
| [VanJS 1.5.5](https://cdn.jsdelivr.net/npm/vanjs-core@1.5.5/src/van.js)                           | Top level          | Changed destination          | `9196600dba45`       |

## Overlap and limits

I checked 2,181 development HTML inputs, 353 browser templates, 20 frozen inputs from the [first](ripple-validation.md) and [second](ripple-release-validation.md) replays, the disclosed stress test and two failed setups. No exact or trimmed page, scoring signature or bound URL repeated. The 11 Ripple page rows reproduced the author's comparison. Its separate jsDelivr and Svelte findings came from a direct asset and a bundle control.

- I excluded scoped [0.4.2](https://cdn.jsdelivr.net/npm/ripple@0.4.2/src/runtime/index-client.js) because the first replay used that release via esm.sh. Top-level [0.4.4](https://unpkg.com/ripple@0.4.4/src/runtime/index-client.js) and [0.5.3](https://cdn.jsdelivr.net/npm/ripple@0.5.3/src/runtime/index-client.js) reused the exact client bytes of 0.4.3 and 0.5.6 respectively.
- Scoped [ripplet.js 1.1.0](https://cdn.jsdelivr.net/npm/ripplet.js@1.1.0/es/ripplet.js) repeated the stress test. Top-level [Material Ripple 14.0.0](https://unpkg.com/@material/ripple@14.0.0/component.js) reused all nine loaded modules, including `component.js`. I also set aside scoped [lit-html 3.2.0](https://cdn.jsdelivr.net/npm/lit-html@3.2.0/lit-html.js) and top-level [petite-vue 0.4.1](https://unpkg.com/petite-vue@0.4.1/dist/petite-vue.es.js) and [Preact 10.24.2](https://cdn.jsdelivr.net/npm/preact@10.24.2/dist/preact.module.js) because the wider development suite already exercises these libraries.
- The five retained clients have distinct entry bytes and share a mounting pattern. Earlier replays loaded identical bytes for 18 of 52 modules in 0.3.2 and 71 of 82 in 0.5.8, including Ripple internals and shared dependencies such as esm-env, clsx, devalue and TSRX helpers. Only initial HTML and its document URL entered [scoring](../../tools/evaluation/score.mts). Shared code supplied no votes.

These are related examples of two declaration routes. Only 0.3 retained independent top-level positives. No 0.4 positive survived exclusions. The [collector](../../packages/browser/discover.mts) reads declarations without proving that a scope applies, a request occurred or an app ran.

## Replay record

I froze sources, labels, interaction logs and digests before seeing rules or predictions on 28 December 2026 at 06:55:55 UTC. Manifest SHA-256 was `03e534f0cc928a5996f3331ef8ea3ea9adb941c6aac49060abc6362b7a4b4c7c`. The reviewed entry digest was `7e256ee82430a4c906e7201ef4bb76943c00b27b2dbcf58979527db7a6349dbb`.

| Isolated source      | Full plan          | Production plan    | Collector SHA-256 prefix |
| -------------------- | ------------------ | ------------------ | ------------------------ |
| Historical `981d491` | `d5350ee552b99cd6` | `fb933f457193507a` | `4f7cce079351`           |
| Before scopes        | `6a14110047f11acf` | `13c41d0afac0a6df` | `6df0b2742835`           |
| Reviewed             | `54b93403b164d72f` | `729051374fc3618f` | `d29d767d5276`           |

Node 26.15.0 rebuilt each catalog in isolation. All input signatures paired. Inert Chromium 161.0.8219.4 and JSDOM 31.3.0 agreed on signals and decisions for both plans. All five positive and four negative reviewed fixtures passed. Treat these pages as disclosed in future evaluations.

Integration replay with full plan `770f75fcf7307e8b`, production plan `d9152efcf3889b96` and collector `42d7073bffd5` preserved all 17 pages' signals and decisions. Only the report added request counts, Server-Timing counts and contributing channels.
