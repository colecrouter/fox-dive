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

Keep a coordinator-only JSON record under `dist/research/` or in an external workspace. Use one entry per technology. The selection lead can import `readBacklog()` from `tools/catalog/backlog.mts` for status counts and coverage candidates, then add independently researched products and supported-release gaps as needed.

```json
{
  "version": 1,
  "entries": [{
    "id": "example-widget",
    "product": "Example Widget",
    "scope": "Browser widget v3, hosted and self-hosted loaders",
    "kind": "new",
    "author": "author-a",
    "artworkOwner": "artwork-b",
    "reviewer": "reviewer-c",
    "evaluator": "evaluator-d",
    "coordinator": "coordinator-e"
  }]
}
```

Save that example as `dist/research/batch.json` and run this from the repository root. Send only the matching assignment to each worker.

```sh
vp exec node --input-type=module - dist/research/batch.json <<'EOF'
import { readFileSync } from "node:fs";
import { nextAssignments } from "./tools/catalog/batch.mts";
const batch = JSON.parse(readFileSync(process.argv[2], "utf8"));
console.log(JSON.stringify(nextAssignments(batch), null, 2));
EOF
```

Record each result on its entry and rerun the same invocation. Use `coverage` for an existing product. Artifact references are nonempty strings such as paths in the coordinator's workspace. The [batch validator](../../tools/catalog/batch.mts) checks routing, ownership and revision order. The coordinator checks the referenced evidence. Keep the inventory in `draft.comparison` and [input provenance](../evaluation.md#independent-inputs-and-derived-cases) in the private `holdout.manifest`. Extra record fields fail validation.

| Assignment | What to record |
| --- | --- |
| `freeze-holdout` | `holdout` with `manifest` and `baselineRevision`. The evaluator freezes independent inputs, labels, provenance and input digests before seeing draft material. Keep the manifest private to the evaluator and coordinator. |
| `resolve-artwork` | `artwork` with `disposition` (`retain`, `include` or `omit`) and `evidence`. Record publisher source and reuse terms for included artwork, or the reason for retaining or omitting it. Give the author the approved disposition for the draft. |
| `author` | `draft` with `directory`, `revision`, `developmentFreeze`, `comparison` and `fixtures`. Use an isolated directory ending in the technology ID. Use a commit or immutable artifact digest as the revision. |
| `review` | `review` with the draft `revision`, `outcome` (`pass` or `revise`) and `report`. Reconcile each inventory row with the observed signal or documented gap. Check links, artwork and focused fixtures. |
| `evaluate` | `evaluation` with the draft `revision`, `outcome` (`pass` or `revise`) and `report`. Score the unchanged inputs against the baseline and reviewed draft. Reconcile duplicates with development cases before scoring. Report secondary findings, control activations and any static versus rendered differences. |
| `decide` | `decision` with `outcome` (`ship`, `research` or `decline`) and `reason`. For another round, archive the record and clear the draft, review and evaluation. Replace the holdout if its results informed revisions. Preserve the original development freeze and retain disclosed misses as regressions. |

For existing entries, copy the entry to `DRAFT` and run `vp run catalog evaluate ID --split development --draft DRAFT --freeze PATH` before editing. For a new page entry, start with `vp run catalog new ID "Product name" scripts.example.org --draft DRAFT`. Replace the synthetic fixtures with the initial development cases before freezing the scaffold result with the same command. Record that starting point in the notes. After edits, rerun with `--compare PATH` in place of `--freeze PATH`. Include `--render` on both runs when comparing existing trusted browser cases. Use `vp run catalog inspect DRAFT` for focused fixtures and `vp run fingerprints inspect ID` for reference entries. See the [evaluation guide](../evaluation.md) for reports and browser setup.

Independent scoring is a separate run. Use the evaluator's frozen input set in a private disposable workspace and score the same inputs on both revisions. When using the repository's holdout runner, install the reviewed draft only in the evaluation copy, rebuild its assets and invoke `vp run catalog evaluate ID --split holdout --json`. The evaluator controls the holdout inputs and verifies which cases the runner actually scored.

The coordinator verifies the referenced artifacts, reviewer independence and the scoring decisions. The validator checks the record and its prerequisites. Once the coordinator integrates accepted entries, regenerate the backlog and run `vp run verify`.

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
