# Twelve-technology contribution trial

Expansion remains paused. The trial used the existing nine page entries and three reference libraries in [cohort.json](cohort.json). Three authors worked on independent page batches. The coordinator handled bundled libraries. Two other agents independently authored the baseline and holdout page cases. A separate author supplied three disjoint sets of minified JS recipes. The bundle sets share the same toolchain, package releases and author.

## Frozen results

The [initial measurements](before.json) used the catalog before edits. The [replay and holdout](results.json) used the [frozen revision](freeze.json). Each split contains 3 positive and 3 negative cases per technology. These are deliberately varied examples, not a prevalence sample. Scores count Confirmed and Probable as positive. Only the named target is labeled. Secondary findings are recorded separately.

| Input | Initial | Revised | Target false positives after |
| --- | ---: | ---: | ---: |
| Same baseline | 13/36 | 17/36 | 0/36 |
| Fresh holdout | — | 16/36 | 0/36 |
| Earlier 50-entry pilot, now development data | 59/121 | 73/121 | 0/99 |

The four baseline gains were one Element Plus pattern, two Tag Manager cases and Zustand devtools. No correct baseline outcome regressed. There were no exact cross-split holdout duplicates. The holdout had 13 confirmed and 3 probable hits. The illustrative Wilson lower bound of 77.2% for confirmed precision falls short of 99%. Recall fell short of 90%. No changes were made to the first trial rules after holdout scoring.

The old pilot's warmed paired benchmark passed the 10% budget on this machine, about 717 ms per side summed across examples. All 23 rendered targets matched, four controls were clean and no previous findings disappeared from the 48 cached pages. The separate compact index regression suite passed 330 scans. The full index gained 108 Zustand keys and 1,296 bytes. Checking 810 cached function sets found no new two-key threshold crossings. All bundle results in this trial use the full index.

## Remaining holdout misses

- Bootstrap, Element Plus and MapLibre missed eight cases across older distributions, untested components and timing-only asset references. Monaco missed a diff view. Narrow resource selectors and component signatures do not cover those variants.
- Three Tailwind class combinations lack distinctive stylesheet evidence. Utility-compatible engines can produce similar classes.
- Two AngularJS cases need broader compiled repeat and form evidence. A single ng-model is weak.
- A first-party Tag Manager proxy and a Hotjar module request lack the specific hosts or paths expected by the rules. A generic event call remains ambiguous.
- Three WordPress cases expose alternative block markup, REST discovery or comment assets. A captured fragment alone does not establish a live backend.
- Zustand useShallow retained package code without enough selected keys. RxJS and Effect each covered all three fresh exports. No precision thresholds were relaxed.

On the fresh split, minified JS scored 8/9, markup alone 4/11 and markup accompanied by simulated timing entries 4/16. Timing entries varied with the test cases, so these figures cannot estimate the causal benefit of network collection. DOM cases are adapted samples passed through jsdom. They do not reproduce live page execution or network acquisition.

## Author experience

The service batch took 77 seconds, the UI batch 110 seconds and the remaining page batch about 103 seconds including notes. Authors reported one scored iteration per entry except Bootstrap with two. Timing is self-reported wall time for overlapping batches, not a billing estimate. One coordinator intervention followed an overlong selector that blocked shared compilation. No new engine primitive was needed. A passing development set often reflected coverage of newly authored examples. Tailwind's two additional development hits were both new examples. The follow-up uses isolated drafts and explicit evidence-source variation.

## Replay

From the production root run npm ci, npm run build and the [optional training installs](../../docs/fingerprints.md#retrain-the-full-index). The old pilot requires [its own dependencies](../pilot/README.md). Only use trusted recipes.

```sh
npm run evaluate -- trial
npm run --silent evaluate -- zustand --json
node labs/workflow/compare.mjs
```

The comparison intentionally exits 1 while coverage, recall, precision evidence or baseline regressions fail. Timing, rendered cases, old pilot checks and release review remain separate. Case isolation depends on reviewer discipline. Published splits now serve as regressions. Future trials need fresh unseen cases.

## Repeat with isolated drafts

A fresh author followed the revised profile for Bootstrap, Element Plus and MapLibre GL JS. The author wrote separate [drafts](drafts/) and spent 75 seconds on one iteration each. A different evaluator prepared [24 new examples](repeat.json). One MapLibre control duplicated an earlier input and was excluded. All 12 positives and 11 other controls were scored against both catalogs. Run `node labs/workflow/repeat.mjs` to reproduce the [comparison](repeat-results.json).

Detection rose from 4/12 to 9/12, with zero target false positives on the 11 controls. Four recovered cases used passive timing and one used navigation markup. Bootstrap covered 4/4, Element Plus 2/4 and MapLibre 3/4. A button, a full browser distribution and a stylesheet remained undetected. These variants were sampled deliberately. The experiment cannot distinguish guidance effects from author or sample differences.

The three drafts remain outside the shipped catalog. Their repeated CDN prefix rules can match a malformed version or unrelated file within the package. Script references and timing events for one load can also repeat the same evidence. Before promotion, test a shared package-path matcher with versioned and unversioned paths, initiator constraints and misleading file, query and host controls. Count a single underlying resource once. Keep further trials separate from these disclosed examples.

## CDN follow-up and author interviews

The first UI and component authors described starting with the disclosed misses, reducing publisher markup and stopping once existing examples passed or remaining evidence was ambiguous. They read the timing documentation but never supplied timing inputs. The integration author did test timing for disappearing analytics loaders. WordPress needed a stylesheet handle that a timing URL could not supply.

The repeat author inherited 23 passing positive cases. The revised profile prompted a new component, alternate distributions, removed-loader cases and adversarial URLs before changing rules. The expanded suite revealed 13 misses. All passed after one iteration. None of the authors independently captured live requests for those trials. The original baseline evaluator included timing for 4/27 positive page cases, the first holdout evaluator for 16/27 and the repeat evaluator for 6/12. All three described hand-adapted examples. This prevents a simple comparison of aggregate recall across rounds.

[Paired replay](cdn-results.json) holds the 12 positives and 11 controls fixed. Running the original rules yielded 4 hits. Running the draft without request rules yielded 5. Restoring those request rules yielded 9. The extra markup hit was MapLibre navigation. This isolates the effect of the rules on this sample. It cannot isolate the effect of the written guidance on human or agent decisions.

The production CDN primitive alone also reached 9, recovering an unversioned Element Plus distribution instead of the navigation widget. No configuration triggered the target on any control. These examples are disclosed regression data. The original drafts remain separate. The pre-cdn folder preserves the three earlier definitions for compare.mjs and repeat.mjs. The independent Chromium smoke test now intercepts an Element Plus script request locally, removes its DOM element and checks real Resource Timing acquisition.

The [ten-integration follow-up](ten/README.md) compares page evidence with full JavaScript analysis on independently authored Chromium applications.
