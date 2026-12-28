# Detector handoff commands

Use these commands from the repository root after the coordinator releases an assignment under the [batch protocol](research/contribution-trial.md#batch-handoffs). Only run trusted local applications. Both commands enable rendering and bundle evaluation. Keep private evaluation inputs out of the author workspace.

## Author

See [local build reuse](detector-builds.md) for repeat iterations. Optional installs check existing files by default. For a page-only change that needs a packaged extension, run `vp run catalog:build` followed by `vp exec node tools/build.mts --reuse-scanner`. Use a fresh build for independent verification.

Start with an isolated copy of the original entry or a new scaffold. Choose a fresh work directory for each assignment. This example uses Hydrogen.

```sh
work=$(mktemp -d)
draft="$work/hydrogen"
cp -R catalog/technologies/h/hydrogen "$draft"
vp exec node tools/catalog/cli.mts prepare "$draft" "$work"
# Edit only the draft. Rebuild changed scanner sources in the isolated build checkout.
vp exec node tools/catalog/cli.mts submit "$draft" "$work"
```

The directory name must match the technology ID. Preparation checks for required local assets and installs, runs the actual evaluation and rejects skipped cases. It never installs packages. A successful run publishes `baseline/before.json` and `baseline/report.json`. Preserve them throughout revisions. Compare the returned revision with the coordinator's original digest before editing.

Submission replays the same views, runs page fixtures and validates the comparison. Each successful revision gets a `review-<digest>` directory. Its `review.json` summarizes fixed and added cases, changed decisions, failures, secondary hits, missing positives and collisions. Use the returned `draft` object in the private batch record. The full comparison and fixture receipt are beside the summary. A failed command publishes no new packet. The same revision cannot overwrite a packet.

## Coordinator and reviewer

The packet is author evidence. A reviewer still supplies a separate verdict, checks the closest working competitor and explains signal ownership. Keep the private manifest and evaluator report separate. A page fixture count cannot replace a rendered comparison or independent scoring.

The private manifest accepts an optional `applicationId` per case. Use a consistent identifier for the same independently sourced application across interactions. Use the same `mechanism` for equivalent detection paths. After exclusions, `positiveDiversity` counts distinct declared applications and mechanisms among original positives per claim, including misses. Zero means no eligible identifiers were recorded. Unknown provenance never earns a new application count. `clearedCollisions` counts controls that matched only before the change. Inspect the original group separately from derived cases.

### Experimental corrections

For an existing experimental entry, a coordinator may record a decision like this after technical review and independent evaluation.

```json
{
  "outcome": "experimental",
  "baselineRoot": "/absolute/path/to/unchanged/build-checkout",
  "reason": "Bundled cases passed. Published browser builds need another independent release."
}
```

Use a separate unchanged checkout containing the original entry. Build both checkouts from the reviewed sources before running the integrated batch check. Keep unrelated production changes in a separate batch. The check compares the original digest, experimental statuses, installed revision, production technology module, WASM and both scanner data files. It compares files on disk and does not itself rebuild them. Confirm provenance and freshness as part of review.

An inconclusive evaluation stays inconclusive. A revision request, collision or regression blocks this outcome. Promotion still requires the ordinary shipping checks. Historical decisions and original scores remain unchanged.
