# Contribution trial

## Running a delegated catalog batch

The [Fox Dive batch skill](../../.agents/skills/fox-dive-batch/SKILL.md) summarizes worker selection and coordination.

The [December 26 expansion](catalog-batch.md) used three groups of twenty assignments after the pilot. Each group included both missing products and uncovered releases. Split large groups by technology family so that one reviewer can examine the lookalikes, shared dependencies and alternative versions together. Keep a single owner for shared collector changes and for the final catalog.

1. **Selection lead.** Give separate scouts responsibility for adoption and for gaps in existing coverage. Ask them to record adoption evidence before looking for detection signals. Prefer direct use across unrelated applications. Identify the sampling limits of package counts, surveys and technology crawls. A ranking based on recognizable sites favors conspicuous integrations. Find a common usage that hides an obvious signal. Where a genuine lookalike exists, record how to reproduce the collision risk. The lead checks sources, reconciles aliases and chooses the candidates.
2. **Independent evaluator.** Give a fresh reviewer just the product, scope and target versions. Have them freeze labeled examples and their provenance outside the catalog before seeing draft rules, author fixtures or predictions. Include an alternative distribution or integration and a real close substitute where one exists. Record the revision and input digests. Exclude duplicates when reconciling the two sets.
3. **Authors.** Assign one isolated draft per entry. Use faster workers for source inventories, metadata, artwork provenance and fixture preparation. Give uncertain attribution and version differences to an experienced author. Follow the [catalog checklist](../../CONTRIBUTING.md#catalog-changes). Return the draft, frozen comparison, reasons for misses and the focused fixture result. Flag any shared dependency or engine change for the coordinator.
4. **Reviewer.** Reconcile the inventory with the exact draft revision. Check specificity, cost, product scope, artwork terms and official links. Return a report with a disposition for every gap.
5. **Coordinator.** After review passes, have the evaluator score the reviewed revision against the frozen baseline. Once a failure informs a revision, keep it as regression evidence and use fresh cases for another independent assessment. Decide whether to ship, retain for research or decline each entry. Integrate accepted files, regenerate the backlog and run `vp run verify`.

Track fixed recoveries, regressions, new misses, control activations, independent outcomes and review rounds per entry. Compare the same input signatures on both sides and retain the initial results even after a disputed label is reviewed. Run a live local comparison when a reduced capture strips a channel such as stylesheet contents, mounted editor classes or script timing.

Scale by adding independent groups as review capacity grows. Carry forward a single list of assigned IDs, frozen inputs and unresolved decisions. If multiple entries stall on the same evidence source, isolate that limitation for engineering review before assigning more of that kind.

### Selecting a category

Start with the question a user is trying to answer. In a framework survey, identifying Blazor or Flutter Web can explain more about an application than identifying a common utility. Give that explanatory value and the reliability of the proposed evidence priority. Use adoption to help order work within the category. Do not stop at a fixed number of popular products.

- Survey mainstream frameworks, emerging or experimental projects, established alternatives and legacy stacks. Check related runtimes and adapters separately. Include existing detectors with a missing distribution or a weak review.
- Return the uncovered integrations, the strongest distinguishing evidence and the closest competing implementation. Record a reason for deferring a candidate. A valuable product can remain an open research question when only shared code survives.
- Split assignments around meaningful comparisons. An evaluator can check a framework, a neighboring router and a shared rendering library together. Keep a result for each product and channel. Check the [open cases by role](../backlog.md#open-development-cases) before adding another batch.
- Keep selection priority separate from detector confidence. A finding should describe what the page exposes, including an embedded component or a distinctive declaration. The evidence shown to the user explains why it appeared. There is no requirement to identify which framework owns the entire page.

### Coverage inventory

Before implementation, have the author or a research worker list the common distributions in scope, the evidence each can expose and a source for each claim. Start with the [research profiles](profiles.md). Check actual release files and redirects. A package listing alone says little about which files reach a browser.

During review, require a case or a reason for every row. A row is **covered** when a case exercises the intended signal, **deferred** when a known opportunity needs later work, **ambiguous** when attribution is unreliable, or **unavailable** when the evidence could not be obtained. Give deferred rows a next step and unavailable rows the acquisition limit. These are review terms. Keep them in the comparison report and use the existing channel statuses in `research.json`.

An example inventory for a Quill review follows. The rows illustrate the evidence a reviewer should ask for.

| Distribution and source | Evidence to isolate | Review outcome |
| --- | --- | --- |
| [Publisher CDN](../../catalog/technologies/q/quill/resources.json) | Snow stylesheet imported without an editor script | Covered by the [CSS import fixture](../../catalog/technologies/q/quill/fixtures.json) |
| [Bundled editor](../../tests/validation/fresh/closing-apps.json) | Mounted editor after formatting a block quote | Covered by the rendered Quill recipe. The page match leaves bundle-only detection unproven. |
| Renamed local theme | Filename alone | Ambiguous because another site can reuse the name |

Check the signal that fired, even on a passing case. If an unrelated loader or a generator tag explains the result, request an isolated variation. Compare static and rendered evidence when mounting, fallback parsing or script removal could change the outcome. Keep the list proportional to the agreed versions and integrations.

### Batch handoffs

Start a **version 2** record in a private workspace. Earlier handoffs contain revision strings and verdicts without the underlying proof. Archive those results as history. Never fill in missing fields by defaulting an old record to a pass. See [why the workflow changed](detector-workflow-review.md).

One coordinator owns the record. Each entry has a distinct author, reviewer, evaluator and coordinator. The coordinator records who actually performed each task, including its working context, model, returned files and any reassignment. An isolated directory prevents conflicting edits. Use a separate context and restricted input store for independent examples. Send each worker only their assignment.

```json
{
  "version": 2,
  "entries": [{
    "id": "example-widget",
    "product": "Example Widget",
    "scope": "Browser widget v3 on the hosted loader",
    "claims": [{"variant": "Hosted v3", "channel": "resources"}],
    "kind": "new",
    "author": "author-a",
    "artworkOwner": "artwork-b",
    "reviewer": "reviewer-c",
    "evaluator": "evaluator-d",
    "coordinator": "coordinator-e"
  }]
}
```

Save the example as `dist/research/batch.json` and run the [catalog CLI](../../tools/catalog/cli.mts) from the repository root. A worker may use an absolute artifact path. Resolve relative paths from this checkout.

```sh
vp exec node tools/catalog/cli.mts batch dist/research/batch.json
```

For an existing entry set `kind` to `coverage` and put the **original entry digest** in `original` before authoring. Use the same digest command for a directory or file. Directory identity includes artwork, notes, research and technology metadata. Keep all receipts outside the directory.

```sh
vp exec node tools/catalog/cli.mts digest catalog/technologies/n/next-js
```

Define one claim for each version or distribution and channel you plan to assert. An alternative with a different activation path needs its own claim. Valid channels are `dom`, `css`, `resources`, `timing`, `responseHeaders`, `serverTiming`, `runtime` and `javascript`. A package fingerprint cannot establish a framework mode. An application simulated by assigning its expected global cannot establish a runtime claim. If a claimed channel is too broad, preserve the original decision and freeze a separate, narrower assignment.

A runtime claim normally requires a hit from runtime alone. To allow a combination, name a second channel up front, for example `{"variant":"Dawn section","channel":"runtime","runtimePartner":"dom"}`. The optional partner can be `dom`, `css`, `resources`, `timing` or `serverTiming`. Include it in the matching `claims` arrays in the assignment, manifest and review. Keep just `variant` and `channel` for the claim identity in each case and in `claimEvidence`.

**The partner permits a fallback.** A runtime-only hit still qualifies. Otherwise the page must identify the target, both runtime and the assigned partner must contribute to the finding, and the page without runtime must miss. For that combination the development control must exercise the partner too. To investigate a particular pairing, state that aim in the scope and have the reviewer check the pair directly. A pass alone does not guarantee that it ran.

#### Check diversity before authoring

Use the [seven-product trial](seven-product-trial.md) as a warning about repeated evidence. For new assignments where several independent paths exist within a claim, set `diversity` to `"positive"`, `"control"` or `"both"` on that claim in the assignment, manifest and review. For example, a declaration might appear directly in HTML or through a loader, and two competing applications might share different parts of the declaration. Give different distributions or channels separate claims. If only one mechanism applies, explain the limit in the coordinator ledger. Older v2 records without this field keep their original requirements.

For each requested role the evaluator supplies a private `mechanism` string per case. Reuse one name for equivalent inputs. Changing the host, store ID, whitespace or serializer around the same declaration does not create a second path. Put a reason in `knownOverlap` on cases equivalent to existing development or disclosed inputs. Retain their signatures and explicitly exclude them in the replay. The validator requires two distinct named mechanisms per requested role on eligible originals before authoring. It ignores case and whitespace differences in names. An unnamed case cannot add diversity. The evaluator and coordinator must inspect the underlying evidence because the validator cannot determine whether different names describe the same behavior.

The [second trial](second-detector-trial.md#what-changed-before-authoring) ran on the earlier validator. Ten of twelve independent positives were excluded. Before releasing an assignment, privately compare the observable outputs against prior trials and the current development set. Count distinct eligible outputs per role and claim. For example, multiple rendering APIs that emit the same literal form field count once. A loader fetching test dependencies alone cannot establish framework boot. Record the counts and reasons for exclusions. Names alone cannot establish these facts.

When the command reports a missing distinct positive or control, send the evaluator back to look for a different path. If none exists, document why and narrow or defer the proposal. Keep the original assignment and result. After authoring, exclude any newly discovered overlap and report surviving mechanisms. The initial diversity check protects against losing an entire sample to exclusions. The final independent minimum remains one original hit and one applicable control per claim. State exactly which behavior survived, especially if no independent case exercised the changed rule.

#### Freeze and resolve artwork

The [seven-product trial](seven-product-trial.md) lost five denominators to semantic overlap. Where possible, freeze multiple independently sourced positives and close controls per claim. Prefer different applications or publisher examples. A renamed store, nonce, query parameter or wrapper can still leave the same declaration. Record when only one example exists. Keep the inputs private and reconcile the actual development overlap after review. Separate evidence for the new behavior from unchanged hits in the same release.

The evaluator first freezes the examples, their provenance and labels without seeing author outputs, plans or predictions. The private manifest must have exactly these fields.

| Field | Contents |
| --- | --- |
| `id`, `evaluator`, `scope`, `claims` | Identical to the assignment |
| `baselineRevision` | Immutable historical build or source being compared |
| `cases` | A nonempty array of uniquely identified inputs |

Each case may include the private `mechanism` and `knownOverlap` fields described above. Each case has `signature` (64 lowercase SHA-256 digits), `expected` (boolean), `variant` and `channel` from a claim, `source` (reproducible attribution), `origin` and `kind`. Origins are `application`, `capture`, `distribution` or `simulation`. Use `kind: "original"` or `kind: "derived"`. A derived case also needs `parent`, the signature of an original in this manifest. Preserve the transformation and input hashes privately. Use the [same input identity](../../tools/evaluation/score.mts) as the developer run for comparable inputs. Reconcile equivalent content with different encoding, delivery, hosts or interactions manually. Exclude overlaps explicitly in the final replay.

The coordinator records `holdout` with `manifest` (a file path), `digest` (the output of `catalog digest FILE`) and `baselineRevision`. The artwork owner supplies `artwork` with a `disposition` of `include`, `retain` or `omit` and an `evidence` string covering source, terms and credit or the reason for retaining or omitting artwork. Finish artwork before sealing the draft. Rerun `catalog batch FILE` at every step. If a claim lacks an eligible original positive or control, the command returns `freeze-holdout` to the evaluator with a `missing` list. For runtime both must be applications. Fill the missing cases and record a new digest before authoring, or narrow or defer the assignment. A draft submitted with an incomplete freeze is rejected, even when supplied directly in the record. An early decline without a draft remains possible. The author assignment excludes independent data. The evaluator checks eligibility again after excluding overlaps.

#### Author and inspect

Copy the original entry to an isolated directory whose basename is its ID. For a new page detector, run `vp run catalog new ID "Product name" scripts.example.org --draft DRAFT` and replace the scaffold examples before freezing. Record the baseline revision, start time and counts in the entry notes. Use the same [development inputs and optional installs](../evaluation.md#catalog-wide-development-check) on both sides. Add `--render` where the entry has trusted browser recipes and `--bundles` for JavaScript. Make the first freeze on the **exact original directory**, before editing notes, examples or artwork. The snapshot's `draftDigest` must match `original` for a coverage assignment. The handoff rejects nonempty or absent `skippedBrowser` or `skippedBundles` lists on either run. Keep the initial freeze and retain every previous case.

```sh
vp run catalog evaluate "$id" --draft "$draft" --freeze "$work/before.json"
# Edit only the draft. Include the matching flags on both evaluations.
vp exec node tools/catalog/cli.mts evaluate "$id" --draft "$draft" --compare "$work/before.json" --json > "$work/comparison.json"
vp exec node tools/catalog/cli.mts inspect "$draft" --json > "$work/fixtures.json"
vp exec node tools/catalog/cli.mts digest "$draft"
vp exec node tools/catalog/cli.mts digest "$work/comparison.json"
```

Wait for the author to return the completed comparison and fixture receipts. Redirection creates an empty file before the command writes its result. When adding the first browser recipe, use `--render` on both snapshot runs. With no existing browser file the snapshot reports the unrendered ID and saves the available inputs. Standalone rendering and runtime investigations still require recipes.

Set `draft` to the `directory`, its `revision` digest, and the three paths `developmentFreeze`, `comparison` and `fixtures`. `inspect --json` checks the entire page fixture suite and records counts and the compiled plan. A JavaScript-only entry has zero page fixtures. Copy the approved JavaScript sources to the corresponding entry in the isolated build checkout and rebuild there before any replay. The [scanner receipt](../../tools/catalog/artifacts.mts) checks both installed inputs and actual outputs. Use `vp run fingerprints inspect ID` for reference work. End the author turn only when the comparison, inventory and focused tests are available.

For JavaScript, compare the candidate’s plan and `assets` with the evaluator’s build before opening the private cases. Reproduce the same source tree, locks, toolchain and catalog mode. If digests differ, compare `engine.wasm`, `catalog.bin` and `signals.json` separately. The [build path experiment](detector-audit-resolution.md#reproducing-a-javascript-handoff) shows how identical sources once produced different scanner bytes. Resolve the discrepancy or use the verified candidate assets with the same reviewed sources. Retain both original receipts and never rewrite a digest to make a pass.

#### Review and independently replay

In `controls`, compare the closest working application with the fixture results. Include its build, initialization check, observed findings and any supplemental collisions on both revisions. In `limitations`, identify missing comparisons and unresolved ownership. Request revision for a collision affecting the claim even when the focused tests pass. Preserve disclosed failures as regression evidence. In the [Expo comparison](second-detector-trial.md#why-the-earlier-rejections-still-matter), a compatible plain Expo application reproduced the confirmed Router finding. The [attribution investigation](secondary-attribution.md) also found a compatible store reproducing the Zustand reason without its implementation.

The reviewer checks version coverage, nearest controls, signal ownership, secondary names, licensing, corrections and limits against the actual bytes. The coordinator sets `review` to `revision`, `outcome` (`pass` or `revise`) and `report` (a JSON file path). The [report schemas](../../tools/catalog/handoff.mts) reject unknown fields.

| Review report fields | Contents |
| --- | --- |
| `id`, `reviewer`, `scope`, `claims`, `revision`, `outcome` | Match the current assignment and review |
| `comparisonDigest` | Digest of the full comparison JSON file |
| `variants`, `controls`, `limitations` | Three concrete, nonempty explanations |
| `claimEvidence` | For a pass supply one `{variant, channel, positive, control}` per claim. Use actual development input signatures. For a revision request this can be an empty array. |
| `gaps` | Array with one `{signature, reason, next}` for each missed development positive, or an empty array |

A reviewer must open the selected rows. Inspect the [individual checks and sources](check-coverage.md) for the named variant. Confirm that a newer API, a different release or a second acquisition route did not supply the only hit. Confirm the example exercises the **specified distribution** and the control exercises the nearest alternative. A positive signature must show how the named channel contributed to the target hit. A supporting signal needs a satisfied strong combination. A different decisive signal on the same page cannot supply this proof. For example, Shopify checkout metadata can identify a site even when a shared CDN URL would be insufficient. Require a real request in a timing control and a supplied metric for server timing. Two variants on the same channel need separate positive signatures. For example, three Perf Kit hits cannot justify a CartForm claim even though both use DOM evidence. The validator can check signatures, outcomes and channels. It cannot establish that a reviewer has chosen the right merchant integration or version.

After review passes, the evaluator scores the exact frozen inputs on both builds in isolation. Use the same engine mode and plan as the reviewed comparison and verify any separate production replay. Record `evaluation` with `revision`, `outcome` (`pass`, `revise` or `inconclusive`) and `report` (a JSON file path).

| Evaluator report fields | Contents |
| --- | --- |
| `id`, `evaluator`, `revision`, `outcome` | Match the current assignment and evaluation |
| `manifestDigest`, `plan` | Frozen manifest digest and 16-digit development plan version from the actual replay |
| `assets` | Scanner asset digest, required for JavaScript claims |
| `secondaryReview` | Explanation of other findings and any unresolved attribution |
| `results` | Exactly one record per frozen signature, including exclusions |

Each scored result contains `signature`, booleans `before` and `after` for the target finding on the two builds, an array `observed` of channels that contributed to the target finding on the reviewed build, and a `reason`. For a positive with `before: true` also include `beforeObserved`, the corresponding array for the previous build. Losing the claimed contribution counts as a regression even if a second mechanism keeps reporting the product. Add a `next` experiment for every missed or unexercised positive. An excluded result has only `signature` and an `excluded` reason. A target detected through an unrelated channel cannot satisfy a claim. Count an actual application for runtime. Preserve the initialization step, a control with the same dependency and an isolated view of the decisive signal.

For runtime, replay the [same page sources](../evaluation.md#explaining-a-rendered-result) separately on both builds. Leave JavaScript bundle evidence out of these views.

| Scored runtime result | Additional fields |
| --- | --- |
| Every case, including controls | Set `runtimeOnly` and `withoutRuntime` to the boolean outcomes of `views.runtime` and `views.withoutRuntime`. |
| A positive with `before: true` | Report `beforeRuntimeOnly` and `beforeWithoutRuntime` as well as `beforeObserved`. Losing either previously successful view blocks approval, even when the product still appears. |

If another source now supplies a complete combination and one source repeats only part of it, put the partial source in the optional `redundant` array. Keep it out of `observed`. This requires a hit and a separate contributor. Redundant runtime requires a hit without runtime. This distinction prevents a false regression when a second source becomes sufficient. A repeated key cannot establish a claim. See the [Remix comparison](runtime-source-review.md#when-two-sources-repeat-the-same-key).

Check HTTP errors, blocked requests, console errors and page exceptions separately for the application and its control. Verify the expected route, document change or retained state after the interaction. Preserve the first result and record repairs as follow-ups. A working counter in a Qwik control hid a missing bundle graph response. When initialization can replace state, record the field type and whether it is an own data property before startup, after startup and after interaction. Do not invoke a getter or export property values. The [PrestaShop replay](runtime-source-review.md#what-initialization-can-remove) shows how a combined match can conceal that transition.

#### Decide and verify integration

The coordinator receives the measured counts before deciding. Check the evidence behind the numbers. The validator can detect stale or missing artifacts, repeated role identifiers, regressions, control hits and unsupported passes. It cannot prove that a worker was independent, a source was labeled correctly or a case actually executed an application. Confirm those from the recorded work and rerun a disputed case. A passing outcome requires an original positive hit and original control for **every claimed variant and channel** after exclusions. Check each variant and channel in `originalByClaim` first. Read `tested`, `hits`, `recovered`, `channelRecovered`, `missed`, `controls`, `collisions`, `regressions` and `excluded` within each group. `recovered` counts new target hits on previously missed pages. `channelRecovered` includes those and new contributions on pages already detected through another channel. Both require a hit on the assigned channel. For runtime compare the same isolation or partner requirement on both revisions. An unchanged hit can support a presence claim but cannot prove a recovery. `original` is the only group that can establish a claim. `derived` records related examples, `simulation` records artificial originals and `unverifiedRuntime` records runtime originals without a built application. A control hit or regression in any group blocks a pass. An inconclusive result remains visible even if a different route succeeded.

Record `decision` with an `outcome` of `ship`, `research` or `decline` and a `reason`. Include the next owner, experiment and condition for reopening a gap. A declined change to an existing entry must leave its original tree intact. A new research entry must stay out of production. Only supported entries with passing review and evaluation can ship. For another iteration archive the first record and its reports, retain the development freeze, clear stale handoffs and assign new independent cases if earlier results informed a change.

After integration run the following checks. The first command rechecks the private evidence and compares each installed directory with the reviewed revision or preserved original. Run the [full development check](../evaluation.md#catalog-wide-development-check) after verification. Record the merged plan and scanner IDs and reconcile cross-product differences. A successful check alone cannot resolve coverage gaps.

```sh
vp exec node tools/catalog/cli.mts batch dist/research/batch.json --integrated > dist/research/decisions.json
vp exec node tools/catalog/backlog.mts > docs/backlog.md
vp run verify
```

Archive the receipt before starting another round. It includes the installed and reviewed revisions, evidence digests, verdicts and counts. It keeps claim names. Keep those names free of private details. The receipt omits the inputs, report paths and explanations. Keep the actual reviewer reports, evaluator data and rationale in the controlled workspace. The [December 28 pilot](detector-audit-resolution.md#live-handoff-trial) shows how a passing header and a missed page declaration produced an inconclusive assignment.

### December 26, 2026 pilot

The selection lead reviewed two scouting assignments and chose [Emotion](../../catalog/technologies/e/emotion/notes.md) and [Font Awesome](../../catalog/technologies/f/font-awesome/notes.md). The adoption leads were [Material UI’s default styling engine](https://mui.com/material-ui/integrations/styled-components/) and weekly npm downloads for [Emotion React](https://api.npmjs.org/downloads/point/2026-12-18:2026-12-24/%40emotion%2Freact), [Font Awesome Free](https://api.npmjs.org/downloads/point/2026-12-18:2026-12-24/%40fortawesome%2Ffontawesome-free) and [the older package](https://api.npmjs.org/downloads/point/2026-12-18:2026-12-24/font-awesome). CI and transitive installs contribute to those counts. Both candidates had pinned local dependencies, which favored ease of reproduction. Their prevalence across distinct sites remains unknown.

Each author made one rule revision. The coordinator accepted both at Probable for the new evidence. The independent evaluator reproduced a legacy custom-key miss and a document capture limit for shadow roots. All four independent Font Awesome examples already matched through icon markup. Removing the icons exposed four recoveries from package URLs alone. For future batches, ask the evaluator to include examples where the existing evidence is absent and compare the previous detector on those same inputs.

## Initial contributor trial

Two independent contributors with clean contexts received fictional behavior descriptions. They used repository documentation and existing examples without reading the engine implementation. Neither entry ships in the catalog. This tests discoverability and integration. The data is synthetic and provides no real-world accuracy estimate.

- [Fox Trial Widget](https://github.com/colecrouter/fox-dive/tree/9f458bc23179ce0c6b6cfd4eeecdec02ceb57b91/labs/contribution/fox-trial-widget/) combines a script directory, a DOM attribute and distinct CSS properties. Three positives and four controls passed. The author identified an ambiguity in the draft command. The documentation now separates fixture and HTML modes and fixture mode shows confidence and secondary findings.
- [Fox Demo](https://github.com/colecrouter/fox-dive/tree/9f458bc23179ce0c6b6cfd4eeecdec02ceb57b91/labs/contribution/fox-demo/) combines an exact diagnostic literal and a property. The author registered the detector through file discovery and ran Cargo tests with a positive and two controls. An independent integration check added both drafts to a disposable production copy. Verification passed. The built CLI reported Fox Demo as Probable for the positive and no findings for the control.

The [original trial files](https://github.com/colecrouter/fox-dive/tree/9f458bc23179ce0c6b6cfd4eeecdec02ceb57b91/labs/contribution) are archived with the tool versions used for the experiment. Current contributors should follow the [catalog checklist](../../CONTRIBUTING.md#catalog-changes).

A contributor starting a new reference library from scratch has yet to be independently evaluated. Existing reference training and asset reproduction are tested separately.

## Phase 9.3 — Contributor rehearsal

On December 25, 2026 at 21:59 UTC, a maintainer rehearsal started from `82a6f1c`. The original host-only starter passed one positive and one control. A separate frozen development set tested two declared loader variants, a removed script, an unrelated script on the same host, a lookalike hostname and a misleading query. The original rule found two of three positives and triggered two of three controls. Both false positives came from accepting any script on the shared host. The missed script needed the existing passive timing channel.

One iteration constrained the pathname to `/widget/` and enabled the script initiator on the same key. All three positives matched and all three controls stayed clear. The updated [walkthrough](../../CONTRIBUTING.md#try-a-page-detector) has its own synthetic cases, including an image request control. Removing the prefix caused a regression and restoring it retained all seven outcomes. These checks exercise the workflow only. No fictional technology ships.

A separate source copy reused installed workspace dependencies without generated catalog modules. Evaluation previously failed to import `catalog.mjs` in that state. The task now prepares those modules and the page draft passes without building WASM or installing training dependencies.

The reference rehearsal recreated the Redux Thunk recipe in a disposable copy and reused its existing release lock inputs, licensed example and observations. The generated attribution header plus the existing function produced one eligible source group. Both transformed forms fell below the extraction threshold. This checks the authoring handoff. Extracting an unseen package and independent contributor testing remain separate follow-ups.
