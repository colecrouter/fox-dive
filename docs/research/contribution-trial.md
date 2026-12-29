# Contribution trial

## Running a delegated catalog batch

For controlled trials use the [audit checklist](../../.agents/skills/fox-dive-audit/SKILL.md). Ordinary [category expansion](../../.agents/skills/fox-dive-batch/SKILL.md) skips this protocol. See [earlier trials](contribution-history.md) for historical results.

### Selecting a category

Survey mainstream, emerging, established alternative and legacy technologies without quotas. Compare stack relevance, reliability, gaps and adoption. Keep priority separate from match confidence.

### Coverage inventory

List distributions, activation paths, channels, sources and closest controls. For each row demonstrate the claimed signal or explain the gap. A loader hit alone cannot prove framework boot.

### Batch handoffs

Keep a private v2 record. Assign distinct author, reviewer, evaluator and coordinator. Retain author and reviewer for revisions. Give a fresh evaluator only the public scope, claims and baseline needed to source independent cases. Record who delivered each artifact.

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

Save the record as `dist/research/batch.json` in the private workspace. Run this after each update and follow the returned assignment.

```sh
vp exec node tools/catalog/cli.mts batch dist/research/batch.json
```

For an existing entry set `kind` to `coverage` and put the **original entry digest** in `original` before authoring. Use the same digest command for a directory or file. Directory identity includes artwork, notes, research and technology metadata. Keep all receipts outside the directory.

```sh
vp exec node tools/catalog/cli.mts digest catalog/technologies/n/next-js
```

Freeze each distribution and channel separately. Channels are `dom`, `css`, `resources`, `timing`, `responseHeaders`, `serverTiming`, `runtime` and `javascript`. A fingerprint alone cannot establish framework mode.

A runtime claim normally requires a hit from runtime alone. To allow a combination, name a second channel up front, for example `{"variant":"Dawn section","channel":"runtime","runtimePartner":"dom"}`. The optional partner can be `dom`, `css`, `resources`, `timing` or `serverTiming`. Include it in the matching `claims` arrays in the assignment, manifest and review. Keep just `variant` and `channel` for the claim identity in each case and in `claimEvidence`.

A runtime-only hit qualifies. Otherwise require a page hit with both contributors, a miss without runtime and a development control exercising the partner. Inspect the combination directly if the pairing matters.

#### Check diversity before authoring

Separate independent applications (`applicationId`), observable mechanisms (`mechanism`) and delivery. Equivalent outputs count once even across APIs. When several mechanisms apply set claim `diversity` to `positive`, `control` or `both` in assignment, manifest and review. Require two distinct named mechanisms on eligible originals per requested role. Explain single-path limits.

Mark equivalent development or disclosed cases with a `knownOverlap` reason and exclude them explicitly. Check actual outputs and recheck eligibility after exclusions. Resolve missing originals before authoring or defer. Preserve the original decision when narrowing scope.

#### Freeze and resolve artwork

The evaluator freezes private inputs, labels and provenance before seeing predictions.

| Field | Contents |
| --- | --- |
| `id`, `evaluator`, `scope`, `claims` | Identical to the assignment |
| `baselineRevision` | Immutable historical build or source being compared |
| `cases` | A nonempty array of uniquely identified inputs |

Each case may include the private `applicationId`, `mechanism` and `knownOverlap` fields described above. Each case has `signature` (64 lowercase SHA-256 digits), `expected` (boolean), `variant` and `channel` from a claim, `source` (reproducible attribution), `origin` and `kind`. Origins are `application`, `capture`, `distribution` or `simulation`. Use `kind: "original"` or `kind: "derived"`. A derived case also needs `parent`, the signature of an original in this manifest. Preserve the transformation and input hashes privately. Use the [same input identity](../../tools/evaluation/score.mts) as the developer run for comparable inputs. Reconcile equivalent content with different encoding, delivery, hosts or interactions manually. Exclude overlaps explicitly in the final replay.

Record `holdout` with manifest path `manifest`, file `digest` and `baselineRevision`. Resolve each `freeze-holdout` missing item and refresh the digest. Require an original positive and control per claim. Both must be real applications for runtime.

Before sealing, record `artwork` with `disposition` (`include`, `retain`, `omit`) and `evidence` covering source, terms and credit or justification.

#### Author and inspect

Use [prepare and submit](../detector-handoffs.md) on an isolated draft. Freeze before changing notes. Retain the snapshot across revisions. Keep reports outside the entry. Send the reviewer a concise delta with exact row paths after submission.

Set `draft` to the `directory`, its `revision` digest, and the three paths `developmentFreeze`, `comparison` and `fixtures`. Copy approved JavaScript sources to the corresponding entry in the isolated build checkout and rebuild there before any replay. The [scanner receipt](../../tools/catalog/artifacts.mts) checks both installed inputs and actual outputs. Use `vp run fingerprints inspect ID` for reference work. End the author turn only when the comparison, inventory and focused tests are available.

#### Review and independently replay

The reviewer starts from the concise comparison delta (changed findings, control activations, regressions and row paths) and checks version coverage, nearest controls, signal ownership, secondary names, licensing, corrections and limits against the actual bytes and on-disk JSON rows. The coordinator sets `review` to `revision`, `outcome` (`pass` or `revise`) and `report` (a JSON file path). The [report schemas](../../tools/catalog/handoff.mts) reject unknown fields.

| Review report fields | Contents |
| --- | --- |
| `id`, `reviewer`, `scope`, `claims`, `revision`, `outcome` | Match the current assignment and review |
| `comparisonDigest` | Digest of the full comparison JSON file |
| `variants`, `controls`, `limitations` | Three concrete, nonempty explanations |
| `claimEvidence` | For a pass supply one `{variant, channel, positive, control}` per claim. Use actual development input signatures. For a revision request this can be an empty array. |
| `gaps` | Array with one `{signature, reason, next}` for each missed development positive, or an empty array |

Open the selected rows. Verify the closest control actually ran, inspect other findings and check the attributed source. A simulator assigning the expected signal cannot establish runtime evidence.

After review passes, the evaluator scores the exact frozen inputs on both builds in isolation. Use the same engine mode and plan as the reviewed comparison and verify any separate production replay. Record `evaluation` with `revision`, `outcome` (`pass`, `revise` or `inconclusive`) and `report` (a JSON file path).

| Evaluator report fields | Contents |
| --- | --- |
| `id`, `evaluator`, `revision`, `outcome` | Match the current assignment and evaluation |
| `manifestDigest`, `plan` | Frozen manifest digest and 16-digit development plan version from the actual replay |
| `assets` | Scanner asset digest, required for JavaScript claims |
| `secondaryReview` | Explanation of other findings and any unresolved attribution |
| `results` | Exactly one record per frozen signature, including exclusions |

Each scored result contains `signature`, booleans `before` and `after` for the target finding on the two builds, an array `observed` of channels that contributed to the target finding on the reviewed build, and a `reason`. For a positive with `before: true` also include `beforeObserved`, the corresponding array for the previous build. Losing the claimed contribution counts as a regression even if a second mechanism keeps reporting the product. Add a `next` experiment for every missed or unexercised positive. An excluded result has only `signature` and an `excluded` reason. A target detected through an unrelated channel cannot satisfy a claim. Count an actual application for runtime. Preserve the initialization step, a control with the same dependency and an isolated view of the decisive signal.

| Scored runtime result | Additional fields |
| --- | --- |
| Every case, including controls | Set `runtimeOnly` and `withoutRuntime` to the boolean outcomes of `views.runtime` and `views.withoutRuntime`. |
| A positive with `before: true` | Report `beforeRuntimeOnly` and `beforeWithoutRuntime` as well as `beforeObserved`. Losing either previously successful view blocks approval, even when the product still appears. |

Check network errors, console exceptions and readiness before trusting a negative.

#### Decide and verify integration

Check `originalByClaim` after exclusions. Require an original positive hit on the assigned channel and an eligible original control for every claim. Derived cases, simulations and unverified runtime cannot qualify. Any control collision or regression blocks approval. Distinguish retention from new page hits (`recovered`) and new contributions including already detected pages (`channelRecovered`). Trace gains to the changed rule. Rerun disputed cases.

Record `decision` with an `outcome` of `ship`, `research`, `decline` or [`experimental`](../detector-handoffs.md#experimental-corrections) and a `reason`. The last option requires a separate `baselineRoot` and preserves the independent verdict. Check `positiveDiversity` for eligible application and mechanism counts, and `clearedCollisions` for controls that previously matched. Include the next owner, experiment and condition for reopening a gap. A declined change to an existing entry must leave its original tree intact. A new research entry must stay out of production. Only supported entries with passing review and evaluation can ship. For another iteration archive the first record and its reports, retain the development freeze, clear stale handoffs and assign new independent cases if earlier results informed a change.

Run integrated checks and the [catalog-wide replay](../evaluation.md#catalog-wide-development-check).

```sh
vp exec node tools/catalog/cli.mts batch dist/research/batch.json --integrated > dist/research/decisions.json
vp exec node tools/catalog/backlog.mts > docs/backlog.md
vp run verify
```

Archive the receipt, private reports and rationale separately. Keep claim names free of private details.
