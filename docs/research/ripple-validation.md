# Independent Ripple import map replay

**Inconclusive.** The [DOM rule](../../catalog/technologies/r/ripple/dom.json) recovered one working application at Probable. The decisive client file was byte-identical to the one the [development example](../../tools/evaluation/fixtures/development/observations.json) referenced on another CDN. After excluding overlap, neither revision recognized any of the three remaining applications. No control activated the rule. There were no secondary findings or regressions.

| Frozen inputs                            | Baseline hits | Candidate hits | Control hits on each |
| ---------------------------------------- | ------------: | -------------: | -------------------: |
| All working applications                 |           0/4 |            1/4 |                  0/4 |
| All related variations                   |           0/6 |            1/6 |                    — |
| Simulated historical package declaration |             — |              — |                  0/1 |
| Working applications after exclusions    |           0/3 |            0/3 |                  0/4 |
| Related variations after exclusions      |           0/5 |            0/5 |                    — |

The only signal was `rippleRuntimeMap`. Omitting it removed both findings. None of the 15 inputs duplicated any of 2,526 development HTML inputs by bytes, trimmed HTML or scoring signature. Manual review excluded the 0.6.1 jsDelivr client declaration, its isolated copy and a simulation of the [0.1.2 Git utility](https://registry.npmjs.org/ripple/0.1.2) already represented in [controls](../../catalog/technologies/r/ripple/fixtures.json).

## Attribution and limits

Local Chromium mounted components compiled with each [Ripple](https://github.com/Ripple-TS/ripple) release. The two newer releases updated on click. The three misses used vendored 0.2.68 modules, an esm.sh 0.4.2 wrapper and a locally split 0.6.1 build. All lacked an approved versioned CDN path. One working variation used scoped mappings, which the collector also skips. Five other variations isolated declarations in inert HTML.

Three controls initialized [Material Components’ ink effect](https://github.com/material-components/material-components-web/tree/432c815e58d61a257742836f816cf95e271e6ea1/packages/mdc-ripple) 14.0.0 through different delivery routes. A fourth rendered [Material Web’s ripple](https://github.com/material-components/material-web/blob/main/ripple/ripple.ts) 2.4.1. All used the same bare alias as the framework. These related controls illustrate the ambiguity of the name alone.

The browser used only saved package assets and local builds. Separate jsDelivr `+esm` bundles failed to mount together before the freeze and supplied no case. The successful source-module application used verified npm bytes. Only the initial HTML entered scoring. A declaration alone cannot establish execution.

## Replay record

The evaluator froze labels, inputs and provenance on 28 December 2026 at 06:39:02 UTC before inspecting rules, examples or predictions. Manifest SHA-256 was `70ad99d8b809759b0e68f3b83e8d3a73e5d208c7916a8ec3b4903a8861d411fa`.

Node 26.15.0 compiled isolated copies of `981d491` and the candidate. Development plans were `d5350ee552b99cd6` and `6a14110047f11acf`. Production plans were `fb933f457193507a` and `13c41d0afac0a6df`. All input signatures agreed. Inert Chromium 161.0.8219.4 and JSDOM 31.3.0 agreed on every signal and decision. The candidate also passed all three positive and three negative catalog fixtures.

An independent pass still needs a fresh evaluator to freeze a distinct release on a supported CDN path and an applicable control. Treat this replay as disclosed evidence.
