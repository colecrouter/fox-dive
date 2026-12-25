# How many reference functions earn their place?

Use **about eight distinct source functions** as a prompt to review the selection. Count build variants together. Stop earlier if the evidence holds up. Keep extra functions when they protect distinct cases or make the result less sensitive to arbitrary choices. Two packages cannot establish a catalogue-wide optimum.

## Blind replay

At 292a51c on 2026-12-25 (20:36 UTC), the ordinary Bugsnag evaluation matched 14/14 positives and triggered 0/19 controls. GSAP had no page cases. This [shortlist experiment](../fingerprints.md#shortlist-and-replay) tested only JavaScript votes for GSAP core and the Bugsnag browser notifier. A finding still required two distinct functions. Product identification, network signals and active use were outside the test.

Development used readable and minified GSAP 3.14.2 and 3.15.1 with eight standalone plugin controls, plus 27 positive and 37 negative Bugsnag builds from earlier work. An independent evaluator prepared 42 scripts without seeing the selection method or predictions. We froze the proposals and scored both detectors before opening labels. Three scripts repeated development bytes, one repeated an earlier disclosed Bugsnag case and two plugin-only GSAP cases had ambiguous labels. We scored the remaining 36 against their designated target. The final CLI reproduced all frozen vote counts.

Each goal is the desired votes per development positive. Groups count distinct source functions across the selection. Keys include build variants.

| Target  | Goal | Groups | Keys | Positive hits | Control hits |
| ------- | ---: | -----: | ---: | ------------: | -----------: |
| GSAP    | Full |    213 |  569 |          7/10 |          0/9 |
| GSAP    |    2 |      2 |    2 |          3/10 |          0/9 |
| GSAP    |    4 |      4 |    4 |          7/10 |          0/9 |
| GSAP    |    8 |      8 |    8 |          7/10 |          0/9 |
| GSAP    |   16 |     16 |   16 |          7/10 |          0/9 |
| Bugsnag | Full |    138 |  397 |           7/8 |          2/9 |
| Bugsnag |    2 |      3 |    5 |           7/8 |          1/9 |
| Bugsnag |    4 |      6 |   10 |           7/8 |          1/9 |
| Bugsnag |    8 |     11 |   19 |           7/8 |          1/9 |
| Bugsnag |   16 |     22 |   39 |           7/8 |          2/9 |

Legacy TweenLite and TweenMax builds fell short even with the full selection. The smallest GSAP proposal lost four more hits, including core-only builds. The full Bugsnag selection missed legacy bugsnag-js 3.3.3. Every frozen proposal matched @bugsnag/node, which identifies the product but cannot establish a browser notifier. At goal 16, @bugsnag/core also triggered the detector again.

## How much did tie-breaking matter?

After disclosure, we varied only the final key ordering across 100 runs, sorting by SHA-256 of the decimal run number (0–99), a colon and the key. GSAP retained all seven baseline hits in 0, 33, 95 and 100 runs at goals 2, 4, 8 and 16 respectively. No controls triggered. Bugsnag retained seven hits throughout. At goal 2, eleven runs cleared both controls and the rest triggered one. Goals 4 and 8 consistently triggered one, and 16 triggered both. These runs reuse the same examples and measure sensitivity to ties only.

Review what each function does before adopting a proposal. A generic helper can win a tie. Check the actual rebuilt source selection against fresh examples before shipping any reduction. These disclosed cases now serve as regressions. No production keys changed.

## Local evidence

The local archive at `~/.local/share/fox-dive/shortlist-292a51c` includes the labelled inputs and frozen predictions. Third-party samples stay outside Git. SHA-256 digests identify the original reports.

- GSAP proposal `b49de8325714ddb234622f87481a46d56edcc393e1df2d82371fe28584774de2`
- Bugsnag proposal `85ba728962fb721656fdff9c2a8d6cab735dcd0121ad2f12bc39543f924b0823`
- Predictions `8854e3ef80db9af1bc83e0868a9430d3774140908c52d99f2e149ebff3892a99`
- Labels `390900f337dc39220353a46cfdd88bf95e507aa6e8acc7e40308ea1049d3d341`
