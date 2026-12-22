# Phase 6.2 — Scoring migration

Run `node labs/workflow/scoring/audit.mjs` from the root after building to inspect the current assignments and replay the controlled examples. The [original inventory](inventory.md) records the pre-migration catalogue at `70de88c`. Its original audit script is available at `292f604`.

The [new rules](../../../catalog/README.md#page-scoring) use 43 supporting, 112 distinctive and 84 identifying check assignments. There are 27 explicit combinations across 16 entries. The nested Element Plus input and SSR button each establish one distinctive pattern. Shopify host and path keys cannot corroborate each other. The two combinations requiring cart, navigation timing and an asset clue yield Possible. Scoring uses the strongest qualifying result once.

The development comparison began at 18:16 UTC on 22 December 2026. The frozen trial retained 81/85 positives and 0/107 controls, including the same four existing misses. Shopify retained 7/7 and 0/10. Element Plus retained 12/12 and 0/16. Levels and secondary findings stayed unchanged. These are overlapping development samples. Rendered Shopify cases matched 1/1 with 0/2 controls. Rendered Element Plus matched 2/4 with 0/1 control. ElSwitch and ElRate remain unresolved.

An exhaustive per-entry comparison of each production page rule's boolean subsets against the previous engine covered 1,070 inputs. Seven changed. Two isolated Element Plus structure keys now work alone, although their actual selectors also match the generic class. Shopify dropped two host-plus-path cases and reduced three others to Possible. Cart Functionality requires a strong Shopify match, so it no longer appears in those weak cases. The input combinations include synthetic states, not 1,070 independent pages.

## Original audit findings

The sections below describe the previous scoring model and the motivation for this change. The examples use inert documents, synthetic timing and controlled parser votes. They measure behavior, not real-world accuracy.

## Repetition

- The [collector](../../../packages/browser/discover.mjs) emits a boolean per page key. A Svelte class occurring once or 100 times gives Review. Repeating a Shopify section or an Element Plus button 100 times still gives no finding.
- For CSS, the collector deduplicates property names before checking minimums. Repeating one ring property 100 times failed the Tailwind check. Four distinct matching names produced a single signal worth two points. More names cannot raise its weight.
- The [engine](../../../packages/engine/index.mjs) accumulates sets of distinct fingerprint hashes per entry across files. One hash repeated across 100 synthetic files failed. Two distinct base hashes met the ordinary threshold. A hash can belong to both base and expanded sets. Those thresholds are alternatives. Never add their counts together. Structural checks already collapse repeated matches. Keep the existing special runtime and wrapper requirements separate.
- 87 entries have fingerprint sources, including six with structural checks. Seven of the 87 also have page rules. The other 87 entries have page rules alone. A general bonus for matching both JavaScript analysis and page checks would therefore apply to very few entries.

## Where the same fact can count twice

The [page scorer](../../../packages/engine/rules.mjs) sums distinct keys. A key identifies a rule, so different keys can still describe the same underlying fact.

| Controlled example | Current result | Interpretation |
| --- | --- | --- |
| One Google Tag Manager script observed in the DOM and resource timing | Sum rises from three to six. Both results are Confirmed match. | The duplicate changes the internal sum. A new confidence system should avoid rewarding it. |
| One Element Plus input with its wrapper | A generic class contributes one and the nested selector contributes two. Together they yield Probable. | The narrower predicate already requires the class. Evaluate the full pattern as a unit. |
| One synthetic URL on cdn.shopify.com with a /cdn/shop/ path | Host and path contribute one each. Adding a same-origin cart form reaches Probable. | The URL may be distinctive, but these are two properties of one asset. This tests the matcher, without claiming that URL is a typical deployment. |

The inventory enumerates 34 minimal two- or three-key combinations across 16 technologies that reach three without a weight-three key. Ten sets use selectors alone and two use CSS prefixes alone. These sets describe arithmetic possibilities. They do not establish independence, simultaneous reachability or false positives. For example, an Alpine scope and directive can complement each other even on one element. A blanket one-vote-per-channel limit would lose that information.

Five technologies have a lone weak check that cannot independently reach three or form a weak combination. They are Astro, Judge.me, React, SvelteKit and Vue. Such checks can still supply evidence alongside another match. Svelte explicitly allows Review at one. Seven implication edges can add probable findings. Never feed an inferred finding back as corroboration for its source.

## How far can the engine infer specificity?

The 94 page rules have 239 check assignments with 238 unique keys. Shopify and Cart Functionality share a cart probe. Its meaning differs for recognizing a vendor and observing a form. Keep observation scope separate from confidence.

The inventory groups checks by operator, splitting host matches by path constraint and acquisition, headers by comparison type, and probes by shape. Each assignment has one current tier (1, 2, 3 or direct 3). **207 of 239 assignments belong to groups using multiple tiers.** Even choosing the most frequent tier in each group would require 101 overrides to reproduce today's assignments. This is a compatibility calculation for this grouping, not an accuracy measure or a universal lower bound.

- All 25 header checks are ordinary weight three. A shared default reproduces their current policy. The compiler already prohibits direct header confirmation.
- The 110 DOM selectors span all four tiers. A selector matching a vendor declaration and one matching a shared styling class have the same operator. Selector length, nesting and frequency are poor substitutes for specificity.
- Package assets split between 11 direct and nine ordinary weight-three checks. The six runtime globals cover all four tiers. Neither source guarantees a unique identity.
- The [channel list](../../../tools/catalog/taxonomy.mjs) describes possible collection paths. An asset rule may be satisfied through markup or timing. Solid's bootstrap key accepts either a DOM probe or a runtime global. Counting listed channels would award evidence that may never have been collected.

## Design rationale

1. **Recognize once.** Keep explicit minimums inside each predicate. Ignore further repetitions, extra files and extra occurrences once satisfied. Avoid a generic quantity multiplier.
2. **Classify specificity.** Use shared defaults for uniform primitives. For ambiguous predicates, require one controlled literal describing whether the match is supporting, distinctive or identifying. Supporting clues require a named combination. A distinctive clue can stand alone. Reserve identifying for a signature that singles out the target. Authors supply no numeric points.
3. **Handle overlap explicitly.** For the same technology keep the strongest match for equivalent observations. Encode genuinely complementary patterns as explicit combinations, including ones within a single channel. First review the 34 sets and compare their effects on fixed fixtures. For ambiguous URL overlaps the collector would need local attribution to distinguish one resource from two. Do not retain raw URLs merely to score them.
4. **Assign wording globally.** A candidate mapping is Possible for an accepted supporting combination, Likely for a distinctive match, and Highly likely for an identifying signature. Keep weak standalone hints out of the default list. Family, runtime and implementation scope describe what was identified. Preserve those boundaries regardless of confidence. Decide how to handle implications and existing Review cases before migration.

This proposal changes the meaning of some existing thresholds. Test it alongside the existing scorer before adopting it. Compare fixed outcomes, examine gains and losses, and reserve fresh cases for validation. No per-detector historical reliability input is required.
