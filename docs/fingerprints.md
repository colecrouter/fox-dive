# JavaScript reference fingerprints

A reference fingerprint records a normalized function body seen in a package build. At scan time the WASM parser produces the same kind of key for the supplied script. The lookup index associates keys with package, family and runtime names. A structural detector instead follows syntax or relationships in the scanned source. Both can contribute findings for one technology.

Apply the [selection checklist](../CONTRIBUTING.md#4-review-reference-fingerprints-when-applicable) before adding fingerprints. Stop once the selected functions cover the intended cases and controls stay clear.

Before pruning, [replay candidate removals](validation-priorities.md#repeat-the-audit) against fixed builds and controls. The optional audit measures how package detections change when a group or variant disappears.

## Shortlist and replay

Use this optional experiment when a primary package has more eligible fingerprints than needed. The command reads the current local selection, including draft source added to the entry. It writes JSON to stdout and leaves the catalogue, thresholds, review receipt and ownership observations alone. Family and runtime records need separate evaluation.

1. Prepare two disjoint sets of inert JS files. Include several uses and plausible controls in development. Reserve different versions, build tools or entry points for independent review. A standalone helper and a sibling package make useful controls. Decide whether the claim is product or package presence before labelling.
2. For each set, create a JSON manifest with a `samples` array in the scoring format below. Use the primary npm package as `record`, paths relative to the workspace root or absolute paths, and SHA-256 of the unmodified bytes. Keep third-party samples and reports outside Git.
3. Freeze the initial report. Have an independent reviewer run the second command without changing that report. The replay rejects repeated development inputs and changes to the vote inventory. Check separately for earlier disclosures, equivalent builds and training duplicates.

```json
{
	"samples": [
		{
			"record": "gsap",
			"pattern": "timeline",
			"expected": true,
			"file": "/tmp/timeline.js",
			"sha256": "<digest>"
		},
		{
			"record": "gsap",
			"pattern": "other engine",
			"expected": false,
			"file": "/tmp/control.js",
			"sha256": "<digest>"
		}
	]
}
```

```sh
vp exec node tools/fingerprints/index.mts shortlist gsap /tmp/dev.json > /tmp/selection.json
vp exec node tools/fingerprints/index.mts shortlist gsap /tmp/fresh.json --replay /tmp/selection.json > /tmp/replay.json
```

The trial sets aside exact keys seen in development controls or scoped comparisons. This conservative filter applies only to the proposal. It adds the key that gives the most examples another distinct source vote, prioritizing the least covered cases. Ties favor another variant of an existing function, then a named function, then key order. The saved steps aim for 2, 4, 8 and 16 votes per positive where available. These are coverage goals. Each step can use a different total number of groups across cases.

Read each row's `full` and `retained` counts against the unchanged two-vote threshold. A drop from two to one loses the finding. Check every loss, existing miss and control hit. Look for extra margin on fragile builds and for functions that identify the product itself. The first passing set can depend on an arbitrary tie. See the [blind trial](research/shortlist-trial.md).

Use `functions` and `fingerprints explain KEY` to find the upstream bodies. Select the corresponding attributed source or functions, rebuild and replay the actual pack before promotion. One source can generate additional keys. Never paste the proposed hashes into the catalogue. Once opened, the replay cases become regression cases for future changes.

## Author a reference

For a package with [current observations](#refresh-observations), run this from the repository root after building the project. The normal workspace install is enough. The watcher waits for the file if it is missing.

```sh
vp run fingerprints inspect ID --watch
```

Save functions in `catalog/technologies/<initial>/<ID>/javascript/references.js`. To experiment outside Git, pass `--file /path/to/draft.js`. Omit `--watch` with `--file` for a one-shot check. The inspector reads the inventory once, so restart it after changing locks, observations or selection rules.

This illustrative block shows the syntax. A real submission needs an observed upstream function and [permission to include the source](../CONTRIBUTING.md).

```js
/**
 * @package example
 * @version 1.2.3
 * @source https://example.org/example/v1.2.3/src/records.js
 * @license MIT
 */

// Include a short explanation when adapting an upstream function.
/** @line 42 */
function activeRecords(records) {
  return records.filter(record => record.active).map(record => record.id)
}
```

- One header applies to following functions until the next header. Start another block when the original file, release or license changes. Use the real package name even for an npm alias. The version identifies the reference release. It makes no claim about the version running on a site. The optional line is a human locator.
- Paste a function declaration, a parenthesized function expression or a single variable initialized with a function or arrow. For a method that uses `super`, keep it inside a single-method object expression as in [LitElement](../catalog/technologies/l/lit-element/javascript/references.js). Use unique top-level names. The tool parses the file without executing it. Nested functions contribute no separate keys unless submitted separately.
- Save to compare original, esbuild and SWC forms. Each row shows the key when available, other catalogue matches, observed owners and the selection result. Watch mode also prints removed and added keys after edits. An identical normalized body can survive a rename. A changed key needs its own upstream observation.
- If adapting a function, retain attribution and describe the change. Check the reported source group against the intended original. A match checks structural equivalence against recorded evidence. Reviewers still check the link, applicable terms, attribution and coverage. Never rewrite a shared helper solely to manufacture a unique key.
- Each pasted function must have at least one eligible or already approved form at the stated release. All accepted forms must resolve to one source group. Unseen, weak, conflicting or excluded forms stay out. Multiple keys for the same group count once. Use `vp run fingerprints sources ID` to check the result.
- Review the diff against the previous pack, refresh the receipt with `vp run fingerprints review` for changed assets and run `vp run verify`. The build repeats the checks from source. No manual variant labels, hash edits or generated packs are needed.

Keep upstream notices in `REFERENCES-LICENSE.txt` next to the source. See [clsx](../catalog/technologies/c/clsx/javascript/references.js) for two attributed releases. The compiler follows training order when packing keys, so rearranging references does not change the reviewed bytes.

### Existing build variants

For new entries the inspector tries the pasted function and two isolated minifications. For migrated bundles with `"sourceVariants": "exact"` in [references.json](../catalog/technologies/m/mitt/javascript/references.json), paste the actual build variants you intend to retain in the same `references.js` file. Use the same inspection command. Each outer body must produce its own observed key. Minifying in isolation can otherwise change a function's attribution. Include each distinct body once. Variants mapped to one upstream function still cast one vote. A version in the header identifies the input that supplied the body.

The exact reader accepts a constructor in an anonymous class extending Object, or one expression in a static block with bare private field declarations. These wrappers preserve the syntax required by `super()` and private names. They never run. Only the constructor or single contained function contributes a key. Direct owners, runtime dependencies and sibling distributions still go through the same ownership and selection checks.

Review and verification always compile from source. Other commands can reuse the reviewed ungrouped pack in `dist/reference` when its digest matches the receipt and the source, recipe, observations and compiler inputs still match. The local stamps are disposable. A clean checkout needs no generated files.

## Where the knowledge lives

| File | Maintainer | Role |
| --- | --- | --- |
| [references.json](../catalog/technologies/r/rxjs/javascript/references.json) | Contributor | Names the package and exports used for collision checks. The [schema](../catalog/schemas/references.schema.json) also supports aliases, subpaths and family or runtime ownership. |
| [references.lock](../catalog/technologies/r/rxjs/javascript/references.lock) | Generated by `vp run fingerprints lock` | Records direct npm inputs, versions, locations, integrity and license metadata. |
| `references.js` | Contributor | Attributed functions compiled into eligible package, runtime or family keys. |
| `fingerprints.txt` | Training output | Candidate keys for comparison. Only GSAP retains legacy hashes in the catalogue. Lit has an empty scaffold. |
| [Observations](../tools/fingerprints/observations/) | Generated by `vp run fingerprints collect` | Compressed, per-entry source paths, function names, offsets, ownership evidence and rejected observations. Shared inputs are stamped once. |
| [selection.json](../catalog/technologies/r/redux/javascript/selection.json) | Contributor, optional | Restricts eligible modules, excludes functions or links equivalent paths across releases. |

The current RxJS configuration uses exact build variants.

```json
{ "package": "rxjs", "exports": ["of"], "sourceVariants": "exact" }
```

Each export is exercised in a separate bundle for collision checks. Adding `"from"` or `"Observable"` tests more usage patterns. The trainer extracts candidate functions from broader package builds, so the export list does not limit detection to those APIs.

- [Solid](../catalog/technologies/s/solid/javascript/) supplies the separate ordered `signals.js`. Each function is compiled exactly as supplied. These historical seeds have their own receipt checks and do not participate in full-index ownership selection.
- [Snapshot settings](../tools/fingerprints/snapshot.json) retain the original binary ordering and list shared background examples. New entries are discovered by filename and appended automatically. The order arrays exist only for byte compatibility.
- The [review file](../tools/fingerprints/review.json) records the SHA-256 digests of the ungrouped catalogue, signals and input provenance. The [runtime package](../packages/fingerprints/) contains only the reader and its manifest. The full production and development builds compile grouped records offline from reviewed keys and observations. Their inventory covers direct reference inputs. It does not guarantee licensing or attribute every individual fingerprint to an exact release.

## Inspect and reproduce

Run from the project root with Node 26.8 or newer after the normal root install. Use fresh output directories. An existing output directory is rejected to protect reviewed assets.

```sh
vp run fingerprints inspect rxjs
vp run fingerprints sources redux
vp run fingerprints explain 52946eccc7e01e0ef02d12fc
vp run fingerprints explain 2c4a65346430944b3b16b9ab
vp run fingerprints verify
vp run fingerprints generate dist/repacked
vp run fingerprints diff dist/repacked
```

`inspect` reports manifest data and group sizes and digests. `explain` looks up the supplied key across indexes. `generate` packs the reviewed catalog data offline. `verify` checks package identity and lock values for training dependencies and checks the three generated files against their reviewed digests before writing them to the ignored `dist/reference/` directory. Historical replays use these ungrouped bytes. The extension uses `dist/assets/` and evaluation uses `dist/development/`. `diff` compares the working catalog to another directory, printing changed file digests and per-record addition and removal counts. Its direction is working catalog to comparison directory. Differences are informational. Verification returns a failure status on drift.

## Versions and ownership

Keep one technology ID across releases. In `references.json`, use `current` for additional entry points from the current installation and `references` for extra paths or version aliases in the inputs installation. For example, [React](../catalog/technologies/r/react/javascript/references.json) uses the `react17` alias alongside `react`. The [lock](../catalog/technologies/r/react/javascript/references.lock) resolves each input to a release. A version listed under `hundred/older` is an evaluation input and does not automatically contribute fingerprints.

For an update, compare a usage pattern that previously failed with one that already worked. Look for changes across the entire candidate set. The trainer combines keys for one package across releases. The lock records direct inputs at the entry level, so document specific release observations in `notes.md` when attribution matters. See the [reference review checklist](../CONTRIBUTING.md#4-review-reference-fingerprints-when-applicable).

An empty `explain` result cannot establish uniqueness beyond the collected corpus. For example, the Angular and Svelte inventories contain `52946eccc7e01e0ef02d12fc`. Neither selected it. The command reports mapped occurrences, including rejected candidates.

## Compare shared code

Declare specific npm entry points in the technology's `javascript/references.json` when a dependency, competitor or distribution shares code with the target. For example, [localForage](../catalog/technologies/l/localforage/javascript/references.json) checks `"comparisons": ["immediate", "lie", "jszip/dist/jszip.js"]`. The readable JSZip file exposes shared loader code that its default entry missed. Choose the smallest set of controls that exercises the suspected collision.

After building the engine and running `vp run optional install fingerprints`, use the following commands.

```sh
vp run fingerprints comparisons localforage
vp run fingerprints inspect localforage
vp run fingerprints explain 2c3c15e1986320327e726850
```

The first command resolves unversioned package names in a temporary npm installation with lifecycle scripts disabled. It bundles only the listed imports. Their dependencies can contribute code to those bundles but receive no independent catalogue entry. The collector hashes readable, esbuild-minified and SWC-minified variants, records the npm graph and keys in `javascript/comparisons.lock`, and removes the temporary directory. Commit the generated lock. Refreshes reuse locked versions. To deliberately resample current versions, remove that technology's comparison lock and review the regenerated diff. Remove the lock when deleting the last comparison.

A comparison-only edit needs no training or observation refresh. Verification checks the lock against its recipe and collector offline. CI's `collect --check` also rebuilds the comparisons and checks for exact drift. Run `vp run fingerprints comparisons --check` for just that step.

The inspector's `overlaps` includes historical observations, even rejected keys. Look at the target variant and source, the matching comparison builds and the selected vote groups. An empty `selected` list means the key contributes no vote. While authoring, `inspect ID --file PATH --watch` flags comparison matches directly beside each draft variant. A warning leaves eligibility unchanged. Review the actual shared function and replay the control before changing selection. An overlap in a bundled dependency says nothing by itself about which product imported it. Comparison data stays outside the extension and the global ownership index.

For two distributions of the same product, consider explicit `ownerPackages` instead. [Bugsnag](../catalog/technologies/b/bugsnag-js/javascript/references.json) attributes browser SDK sources to the wrapper's record, preserving browser module paths. Both entry points yield the same finding. Its `fingerprintLevel` limits a bundle match to Probable before page evidence is applied.

## Select modules and functions

Use `vp run fingerprints sources ID` to see the eligible source names and variant counts. Without a selection file all eligible reviewed functions participate. The optional file lives alongside `references.json`. For example, this would restrict a selection to the indicated module and omit one function.

```json
{
  "include": ["redux/dist/redux.mjs"],
  "exclude": {
    "redux/dist/redux.mjs#compose": "Example exclusion pending review of a similar helper"
  }
}
```

For a distribution with embedded dependencies, `include` can also list exact qualified functions such as `pkg/dist.js#reader`. See [JSZip](../catalog/technologies/j/jszip/javascript/selection.json). Names apply after alias resolution. Each selected function includes all its reviewed variants. A module and a function from that same module cannot both be included. Explicitly including and excluding the same function also fails. Preserve the full observation history and replay old releases before narrowing a selection.

Use `aliases` only for reviewed module moves between releases. A mapping from a previous module path to its current path unifies matching function names before include and exclude filters. See the Redux file above. Unknown paths, unused exclusions, empty reasons and chained aliases fail validation. Excluding a function retains the original observation for future collision review. This does not automatically exclude other functions that call or inline it.

The compiler checks the complete ownership index, including experimental references, background packages, sibling distributions and tree-shaken export controls. It rejects missing observations or ownership conflicts. All full records use grouped votes. Unresolved keys stay in the research inventory. The separate signals index retains its original format.

The [attribution audit](https://github.com/colecrouter/fox-dive/blob/95b135d2c3d8fe41080fbb323b7e5ab4eece9ce3/labs/fingerprint-inventory/audit.md) led to three optional selection fields. Each requires reviewed source names and fails if unused. None overrides ownership or admits an arbitrary key.

- `recover` lists functions for which another build of the same file maps the exact same key to one function. Only a missing enclosing span is recoverable. See [clsx](../catalog/technologies/c/clsx/javascript/selection.json).
- `shared` accepts one list of equivalent functions or several disjoint lists. Each list needs at least two functions from one module. An ambiguous key must map to every member of exactly one list. Partial matches, mixtures of lists and unused lists fail review. All variants of a member count under its list's first name, even individually attributed variants. [D3 Shape](../catalog/technologies/d/d3-shape/javascript/selection.json) groups the context setters separately from the radius and coordinate setters.
- `commonjs` names the sole function exported by a strict CommonJS module. The tracer checks the original assignment and the generated wrapper assignment. [Fast-deep-equal](../catalog/technologies/f/fast-deep-equal/javascript/selection.json) has just two groups, the implementation and its export wrapper. This is a compound packaging signal. The two parts are correlated and the normal reader can combine them across files. Keep this experimental and check derivative packages.

### How a generated key gets a source name

The [tracer](../tools/fingerprints/training/trace.mts) compares keys from the runtime parser with functions located by the training extractor. The runtime establishes which keys can match during a scan. The extractor supplies source positions. A key found by only one side stays in the observations with a reason such as `runtime only` or `extractor only`.

For each generated function the tracer examines source map points within its span. If the minifier points into an intermediate bundle, it follows the parent map back to the original modules. Points from multiple files make ownership ambiguous. Within one file, an inlined helper can move some points outside the enclosing source function. When both ends of the generated function map exactly to the boundaries of a source function, the tracer prefers that function and flags any disagreement with the enclosing span.

## Refresh observations

The [shared input list](../tools/fingerprints/observations.mts) hashes entire files. Even a comment in the tracer changes the shared digest. Keep explanatory edits here when the extraction code is unchanged. A stale shared digest requires a full collection. Updating the digest alone would leave the cached observations unverified.

Normal builds require no reference installations. For extraction, use the training setup below and a previously built engine. Run `vp run fingerprints collect ID` for a change confined to one reference recipe. Run `vp run fingerprints collect` after shared dependency locks or extractor inputs change. This rebuilds all observations. Commit the changed compressed files and shared receipt along with the reviewed inputs. A selection-only edit needs no recollection. CI runs `vp run fingerprints collect --check` in a temporary output directory and compares the decompressed results. This catches modified inventories even when input stamps appear current.

## Starting a reference entry

1. Run `vp run build` before changing the catalog. This preserves the working WASM and reference baseline while the new entry is incomplete. Check for an existing technology or package first. Add references to that entry if it already exists.
2. For a new dependency, substitute the actual npm name and version in `npm install --prefix tools/fingerprints/training/current --save-exact --ignore-scripts --legacy-peer-deps package@version`. Prepare the [optional training dependencies](#retrain-the-full-index).
3. Run `vp run fingerprints new id package export "Display name"` for a new technology. Multiple named exports use a comma-separated argument such as `of,from,Observable`. The command creates research metadata, a recipe, a lock and an attribution header in `javascript/references.js`. The header records the pinned package, version, tarball and available license label. Verify these fields, link the actual source file when available and [preserve required notices](../CONTRIBUTING.md#catalog-licensing-and-attribution).
4. [Refresh observations](#refresh-observations) before using the inspector. A changed shared dependency lock requires `vp run fingerprints collect`. For a recipe alone use `vp run fingerprints collect ID`.
5. Run `vp run fingerprints inspect ID --watch` and [paste eligible functions](#author-a-reference). A header alone produces “Paste an attributed function” until you save a body. Keep the watcher running. Once the source passes inspection, check `vp run fingerprints sources ID` and review the grouped votes against development cases. Never copy the trainer's hash output into a new entry.

After editing a dependency or alias, run `vp run fingerprints lock` and review changed locks. The command works offline from the current, older and inputs npm lockfiles in [training](../tools/fingerprints/training/). It updates only changed references.lock files. The older tree records historical evaluation versions and requires no installation. The npm lockfiles pin transitive dependencies. The per-entry locks identify relevant direct inputs. Changes to exports alone require retraining even if the locks stay identical. Verification checks snapshots against the reviewed text and locks, without re-running training.

While a candidate differs from the snapshot, the regular build intentionally fails validation. Keep the last successful `dist/reference/` or run `vp run fingerprints generate /tmp/fox-before` on the base revision before editing. Reuse the previously built WASM to train. Inspect the text and run `vp run fingerprints diff dist/reference` (or supply the saved directory) to see changes against the previous bytes. After approval run `vp run fingerprints review` to update the three digests and regenerate the local baseline. Commit the text, changed observations, locks and review file together. Run `vp run verify` before submission. Never commit generated packs.

## Retrain the full index

The optional trainer has isolated tool, reference and comparison dependency trees. The production build supplies its WASM parser. Skip the build line below if the candidate already differs from the snapshot. No lab caches are needed.

```sh
vp run build
vp run optional install fingerprints
vp run fingerprints collect
vp run fingerprints train dist/candidate
vp run fingerprints diff dist/candidate
vp run fingerprints sources rxjs
```

`train` writes one candidate text file per technology and three packed outputs. Solid signals are repacked from reviewed seeds. Their historical selection has no independent training recipe here. Older package versions in the inventory were evaluation inputs and play no role in training. The historical input labels `hundred/current` and `catalog/inputs` correspond to the current and inputs lockfiles under [training](../tools/fingerprints/training/).

Each reference is bundled with esbuild in two configurations. SWC minifies the unminified build as a third example. Acorn supplies source positions for mapping function ownership through both stages. The extractor walks function bodies in postorder, recording node types, operators, literal values and noncomputed member names. It retains bodies with at least 24 tokens and takes the first 12 bytes of SHA-256 over serialized tokens. The WASM extractor computes keys for background and training controls. A candidate must have a unique owner, survive background subtraction and agree with the package membership of every training bundle in which it appears. Sibling and runtime pools can attribute shared code more broadly.

A contribution that changes reference releases affects the shared ownership calculation. The full candidate diff therefore matters even for one package. New entries need a locked dependency in the current tree, matching `package` fields in metadata and references, an exports list, a generated lock and an initial `fingerprints.txt` containing a single section heading such as `[rxjs]`. Extra subpaths and aliases belong in the corresponding input tree. Use candidate files to investigate coverage and collisions. [Author selected functions](#author-a-reference) and regenerate assets in a new directory. Only the reviewed files belong in the production snapshot. Recheck independent usage examples and collision controls before promotion.

## Packed format and limits

Each record starts with a NUL-terminated UTF-8 name. Three consecutive tiers follow in both, base, expanded order. Every tier starts with a little-endian unsigned 32-bit header. The low 30 bits count 12-byte keys. The top two bits specify the group ID width in bytes. Zero preserves the previous layout. Only base tiers may use one or two bytes. Group IDs follow the entire key array in key order, little endian, and are local to the record. Up to 256 groups use one byte. Larger sets use two bytes up to 65,536 groups. The parser and engine count each group once across chunks and files while retaining the matched raw key for diagnostics. The [runtime reader](../packages/fingerprints/index.mts) indexes the first four bytes and compares all twelve before emitting votes. A both-tier key counts once toward each threshold. The full catalog currently uses base keys.

Source maps can attribute inlined dependencies incorrectly. Similar implementations can share code. Successful regeneration proves reproducibility for those inputs, without establishing package authorship, execution, recall on other releases or general precision.

## Framework ownership

[Vue](../catalog/technologies/v/vue/javascript/references.json) uses ownerPackages for exact packages whose mapped code can count as Vue. This includes the renderer, runtime core and compilers. The shared and reactivity modules can ship independently. A broad ownerScopes rule would also claim those utilities. The [product audit](https://github.com/colecrouter/fox-dive/blob/95b135d2c3d8fe41080fbb323b7e5ab4eece9ce3/labs/workflow/products/README.md) exercises both sides of that boundary. Product grouping runs after matching and does not affect training.

For threshold, module diversity and overlap experiments, see the [scoring and attribution audit](research/scoring-audit.md).
