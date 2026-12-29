## Product review

2026-12-20 23:51:48 UTC. No focused development rows were available. One presentation pass used the [bundle audit](https://github.com/colecrouter/fox-dive/blob/95b135d2c3d8fe41080fbb323b7e5ab4eece9ce3/labs/workflow/products/README.md). The [JS browser entry](https://github.com/bugsnag/bugsnag-js) in 9.1.0 re-exports @bugsnag/browser. Both entry points produced the same runtime evidence. A Sentry init control stayed separate. Report a probable service integration without inferring active reporting or the exact wrapper. The sample uses the locked releases and does not measure cross-version recall.

## Shared stack utilities

Started 2026-12-24 01:32 UTC at c5c01a7. The focused evaluator had no cases. It scores exact target names and levels, while Bugsnag relies entirely on runtime attribution. Freeze the bundle inputs separately and check both the raw @bugsnag/browser runtime finding and its Probable product mapping. Leave the scoring rules unchanged.

Review the [browser notifier](https://github.com/bugsnag/bugsnag-js) distributed as readable and minified files, the @bugsnag/js wrapper and direct browser imports. Test the [disclosed Airbrake and stacktrace-js cases](../../s/sentry-browser/notes.md#secondary-findings) alongside [stackframe](https://github.com/stacktracejs/stackframe), [error-stack-parser](https://github.com/stacktracejs/error-stack-parser) and [stack-generator](https://github.com/stacktracejs/stack-generator). Parsing an exception, constructing a frame or walking the stack cannot attribute the notifier. A high vote count can come entirely from those dependencies.

All 18 votes on Airbrake 2.1.9 reproduced with error-stack-parser 2.1.4 alone, including six from stackframe 1.3.4. The stacktrace-js 2.0.2 bundle added two groups, both present in stack-generator 2.0.10. Combining these controls accounted for all 20 groups. Neither disclosed application's retained input list contained a Bugsnag module.

An earlier selection change removed those groups after ownership resolution. The full source history remains available. The runtime now ships 419 of the previous 512 keys in 147 of 167 groups. Three anonymous groups account for 43 removed keys. One groups 35 variants under the same name and could include unrelated code. Recheck anonymous mappings when updating the SDK. Raising the threshold would leave the underlying attribution error intact.

### Fixed comparison

The regular evaluator returned no cases and wrote no snapshot. For this comparison, freeze SHA-256 digests and labels before filtering, then check the same inputs using the production parser and `inspect` followed by `products`. Count each file once. The raw finding must name @bugsnag/browser and the product must be Bugsnag at Probable. No SDK initialization or event delivery is involved.

- Nine positives matched before and after. These comprised the readable and minified browser distributions of 8.8.1 and 9.1.0, direct and wrapped browser builds of 9.1.0 with minification on and off, and the disclosed 9.1.0 application. The weakest retained 51 votes.
- Eight of ten controls initially matched. Both disclosed false positives and the six standalone utility builds fell to zero votes. The two Sentry init controls stayed clear. Replaying all 22 disclosed Sentry files changed only the Airbrake and stacktrace-js findings.
- For the paired builds use esbuild in browser mode with ESM output and legal comments disabled. Assign the default import to window.reporter for @bugsnag/browser, @bugsnag/js and each standalone utility. Re-export init for @sentry/browser 11.28.0. Use the package versions above. The [packed-index regression](../../../../tools/fingerprints/grouped.test.mts) checks representative utility and notifier keys in both development and production.
- The utility replay retained 210 supported export pairs, 16/18 fixed positives and zero false positives in 18 controls. Both previously missed Zustand cases remained unresolved.

The nine positives cover two SDK releases and several builds of the same implementation. These are regression checks.

## Independent validation

On 2026-12-24 an independent author prepared 22 scripts without access to the detector or prior samples. We excluded sample 17 before scoring because its SHA-256 matched the minified 9.1.0 distribution used in development. Both indexes detected that repeat. The remaining 21 files were byte-distinct from the checked development and previous blind inputs. Several control packages were already known, so the batch tests new builds as well as new packages.

Predictions were frozen before opening labels. Each script was parsed separately with the same production parser. The runtime finding and Probable Bugsnag product mapping agreed in every case. Positive labels required the browser error notifier itself. An unrelated package under the same npm scope did not qualify.

| Index | Notifier hits | False positives |
| --- | ---: | ---: |
| c5c01a7 | 9/9 | 7/12 |
| 0da6ea2 | 9/9 | 1/12 |

The positives covered @bugsnag/browser 5.1.0, 6.4.3, 7.17.0 and 8.4.0 plus @bugsnag/js 5.2.0, 6.5.2, 7.25.0, 8.10.0 and 9.1.0. Five applications configured custom endpoints. The weakest positive retained 12 votes. The revised index cleared all votes from stacktrace-js, stacktrace-gps, Airbrake, error-stack-parser, Rollbar and stackframe. Both indexes rejected stacktrace-parser, TraceKit, Sentry, browser-performance and Raven individually.

**Remaining collision.** Standalone @bugsnag/safe-json-stringify 6.1.0 contributed five votes to both indexes. The retained inputs contain only the serializer and the application entry. Votes trace to the stringify wrapper, prepareObjForSerialization, its nested visit function, isDescendent and shouldRedact. Raven 3.27.2 separately matched one generic error helper. Combining all controls in one diagnostic scan still triggered Bugsnag with six votes. These are now disclosed cases. Preserve the blind result when testing any correction.

The secondary Preact finding on Sentry 8.50.0 is consistent with the retained feedback bundle's source map, which lists Preact and its hooks.

A clean install with lifecycle scripts disabled and esbuild 0.25.5 reproduced the batch checksums and both sets of predictions. No sample was executed. SHA-256 digests identify the frozen artifacts.

| Artifact | SHA-256 |
| --- | --- |
| SHA256SUMS (samples, labels, recipes and retained input metadata) | `838cb3f2bdae4ad5972dec970cf18630298004117abdbf2a6d4c1db633163a5c` |
| Labels | `cb28cd55c567d7204e2dad0036a9f719a44f2781ded9983b9100be07551dd987` |
| Predictions | `9068104e5af4accfc11e1c0d7300ef081bd2fac2481b4acffb6a0390b7b1f1d4` |

## Hosted delivery and shared helpers

Started 2026-12-24 01:43 UTC. The evaluator had no resource cases at entry.
The [CDN guide](https://docs.bugsnag.com/platforms/javascript/cdn-guide/) and
[version pinning FAQ](https://docs.bugsnag.com/platforms/javascript/faq/)
describe major and pinned SDK paths. Require the exact distribution host and
filename. A filename alone, documentation link or source map is ambiguous.
Check script declarations and timing entries under the same key.

The [hosted services](https://docs.bugsnag.com/security/responsible-disclosure/)
include notify and sessions. The 7.17.0 and 9.1.0 browser builds use XHR to
the root paths. Accept observed XHR, fetch and beacon traffic there. Ignore
query data, other paths and image loads. Timing cannot establish successful
delivery or identify the wrapper. Custom proxies and missing timing entries
can hide traffic. No SDK initialization or live reporting is required.

The frozen development set went from 0/8 to 8/8 positives in one detector
iteration. All eight misses were missing rules. All eleven controls stayed
clear. Each positive produced the expected Probable result without secondary
hits. The browser smoke test intercepts all traffic locally and exercises
a removed script, XHR and fetch. These examples do not measure live recall.

Excluded the five serializer groups and the Raven error helper above.
The packed runtime dropped from 419 keys in 147 groups to 406 in 141.
Replaying the disclosed set retained 9/9 positives plus the overlapping
distribution. False positives fell from 1/12 to 0/12. Combined control
votes fell from six to zero. This is regression evidence after disclosure.
The 9.1.0 wrapper still matched 129 groups while the 5.1.0 distribution
matched only 12. A high count on a complete build does not establish which
groups are dispensable across versions and transformations.

## Independent hosted delivery and serializer validation

On 2026-12-24 at 01:50 UTC the development baseline was 8/8 positives
and 0/11 false positives. An independent author prepared 32 cases without
access to the repository or earlier samples. We froze d628d13 (production
catalogue d3887af2dfde349b) and reproduced predictions before opening
labels. JSDOM supplied markup and synthetic resource timing to discovery.
The production parser read acquired JavaScript without executing it.
A positive required a Bugsnag error monitoring product finding. Performance
monitoring, integrations alone and standalone serializers were controls.

| Sample | Full hits | Compact hits | False positives in either |
| --- | ---: | ---: | ---: |
| All submitted cases | 13/16 | 7/16 | 0/16 |
| After overlap review | 9/12 | 4/12 | 0/16 |
| Acquired JS after review | 5/5 | 0/5 | 0/6 |
| URL evidence after review | 4/7 | 4/7 | 0/10 |

The initial whole-input comparison missed repeats inside neutral page
markup. After scoring we excluded one byte-identical 9.1.0 browser build
and three development observations matching by channel, host and path
after resolving relative URLs and ignoring queries (v9 script tag, notify
XHR and sessions fetch). All four were positives detected by the full
build. Related releases and transport variations remain correlated.

The full index retained the legacy 4.7.3 minified SDK and browser bundles
of @bugsnag/js 6.5.2, 7.25.0, 8.2.0 and 9.1.0. Replaying JS alone against
the pre-exclusion index also found those five but misidentified three
standalone serializer cases. With the current index, readable 5.0.0 and
6.1.0 serializers share one residual find vote. Minified 6.1.0 has zero.
Pooling every control still produced just one Bugsnag vote, below the
two-vote threshold. Sentry was the only secondary product on controls.
The compact index lacked matching JS evidence on all six notifier builds.

All three full-build misses were missing URL rules. They covered
@bugsnag/browser 9.1.0 dist/bugsnag.min.js on jsDelivr and dist/bugsnag.js
on unpkg, plus bugsnag-js 4.7.3 dist/bugsnag.js on unpkg. A separate
post-disclosure check supplied the published files and found all three
with the full index. Actual script acquisition and live endpoint traffic
were outside this trial. Keep these cases as disclosed evidence for any
follow-up. No thresholds, rules or fingerprints changed during validation.

A clean install with lifecycle scripts disabled and esbuild 0.25.9
reproduced the manifest, labels and twelve JS checksums. SHA-256 receipts
for the external trial follow.

| Artifact | SHA-256 |
| --- | --- |
| Input and label checksum list including all scripts | `3dff3d7cd5db4a870e60d1fad963ba4cbb5addb16c2741322c4f24a42575ccf0` |
| Labels | `f6f7337072602e3c4385c9bf7a15b0d1fd5e6b46a5ba30f29bd6aad411d7c25a` |
| Predictions before overlap review | `6b54857ab83ffccad9ab6aee8f53f0b324dbef9fbf4e2f35564e23d060e50fcb` |

## npm CDN delivery

Started 2026-12-24 01:55 UTC with 8/8 development positives and 0/11 false
positives. Inspected the published [@bugsnag/browser 9.1.0](https://www.npmjs.com/package/@bugsnag/browser/v/9.1.0)
and [bugsnag-js 4.7.3](https://www.npmjs.com/package/bugsnag-js/v/4.7.3)
packages retained by the independent trial. Both ship dist/bugsnag.js
and dist/bugsnag.min.js. The legacy browser field points to the former
while its main entry targets Node. Require the browser file on unpkg or
jsDelivr. A package prefix alone could match a different product, a
source map or an internal module. Script declarations and observed script
loads can identify delivery even when the body is unavailable. Neither
establishes initialization. No UI or runtime global is required.

With the additional cases frozen, one rule iteration recovered six missing
URL matches (8/14 to 14/14) and retained 0/19 false positives. All hits
were Probable with the expected reasons and no secondary findings. The
controls include a performance sibling, a plugin, the legacy Node entry,
a source map and a fetch of the correct URL without a script initiator.

Replaying all 32 disclosed cases against production a7b358e5a4bec2f2
changed only the three npm CDN misses in each build. Both recognized
10/10 URL positives. Overall the full build found 16/16 positives and
compact found 10/16, with 0/16 false positives in both. Compact still
missed the six JS-only cases. This replay measures regression coverage
after disclosure. Custom mirrors and rewritten paths still require a
different signal or access to the script body.

## Shared utilities, 2026-12-25

Started at 16:54 UTC on 904baba. The frozen development set had 14/14 positives and 0/19 false positives. These cases exercise hosted scripts and network evidence. Use the separate [bundle validation](../../../../docs/research/comparison-trial.md#independent-validation-of-the-11-removals) for the browser SDK, wrapper and standalone controls. Keep the existing product mapping and threshold. Reject notifier attribution from serialization, stack parsing and CUID helpers because performance monitoring and standalone utilities also ship them.

One promotion iteration removed nine runtime keys. At the same thresholds the frozen development results stayed at 14/14 and 0/19. The only secondary finding was jsDelivr on five cases. Replaying the independent challenge scripts retained 11/12 notifier positives and cleared all five previous false positives in 19 controls. The 3.2.1 miss remains a coverage gap. See the [promotion check](../../../../docs/research/comparison-trial.md#production-promotion).

## Scoped comparison references, 2026-12-25

Started at 17:39 UTC on 9b0114d. Development positives and false positives were 14/14 and 0/19. Compare readable, esbuild-minified and SWC builds of @bugsnag/safe-json-stringify, error-stack-parser, stack-generator, stackframe, raven-js, @bugsnag/cuid. Treat shared utility matches as review evidence only. See the [comparison trial](../../../../docs/research/comparison-trial.md) for distributions and controls.

One iteration mapped @bugsnag/browser to @bugsnag/js. Both now yield Bugsnag at Probable confidence. The production comparison retained 397 keys in 138 groups and reproduced all 72 archived script predictions. Development retained 14/14 positives and 0/19 false positives. Five cases also reported jsDelivr. The legacy 3.2.1 miss remains a coverage gap.

## Browser reference reduction

Started 2026-12-25 at 20:44 UTC on 458fabe. Page baseline 14/14 positives and 0/19 false positives. Replay the disclosed [script trial](../../../../docs/research/shortlist-trial.md), the previous notifier cases and the comparison archive. Check the browser distribution, universal wrapper and React integration against shared core, Node, other monitoring tools and helper packages. Generic filter, reduce and validation functions also occur outside the browser notifier. Keep hosted resource rules unchanged.

The old selection.json enumerated all 138 groups represented by the 397 attributed keys. With exact source variants, the [reference file](javascript/references.js) can select the functions directly. Keep scoped comparisons and the broader observation history for collision checks.

1. Five groups held the development and disclosed trial results, but lost the minified browser 7.20.0 distribution on an additional release check. No selected keys survived that build.
2. Keep the history state conversion, inline script ready-state handler and API URL builder as well. These give 7.20.0 three votes and bring the selection to 19 keys across eight groups. The readable and minified distributions for 5.2.0, 6.4.0, 7.20.0 and 8.1.2 now all match. This is a regression check after tuning.

Two older builds depend on the console callback with its literal Bugsnag prefix. One uses the enclosing function as the second vote, so those two groups are correlated. The legacy 3.2.1 and 3.3.3 builds still have no matching keys. A Node SDK or shared core can indicate Bugsnag at product scope even when the narrower browser label is inappropriate.

Both iterations retained all 33 page outcomes, including five secondary jsDelivr results. The final production pack retained 26/27 development script hits with 0/37 controls. It retained 7/8 disclosed positives and reduced control activations from 2/9 to 0/9 by dropping the shared core and Node matches. All 22 earlier notifier cases and 70 comparison scripts kept their previous browser presence decisions. These are fixed replays, not an independent estimate of accuracy.
