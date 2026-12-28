# Contributing to Fox Dive

Submit original code and catalogue contributions under the project's [MIT license](LICENSE). Keep third-party terms intact and update the [source and release notices](THIRD_PARTY_NOTICES.md) when adding or changing distributed material.

Follow the [build instructions](README.md#build) for workspace setup. If you are changing a technology definition using existing evidence, start with the [catalog checklist](#catalog-changes). Page-only inspection needs Node 26.8 or newer and `vp install --frozen-lockfile` at the root. Only reference extraction and bundle evaluations need the separate training dependencies. For a first contribution, try the [isolated example](#try-a-page-detector).

## Engineering changes

New evidence operators affect the source schema, compiler, collector or parser, and tests. Include an example and a control, document acquisition limits, and check both the extension and offline behavior. Keep expensive work conditional on declared checks. Use `vp run format` for production JS and Rust. A changed catalog Rust module also accepts `rustfmt --edition 2021 path/to/structural.rs`. Include reproduction steps and test results for bug fixes and application changes.

Use the [architecture guide](docs/architecture.md) to locate the affected components. Test a new evidence primitive separately before relying on it in a detector. Run `vp run verify` from the root before submitting. Explain any changes to permissions, runtime cost, privacy or benchmark thresholds separately.

Changes to fingerprint normalization need a comparison between the trainer and the shipping parser. Re-extract the same inputs, inspect changes to ownership and shared code, and explain any gained or lost detections. Repacking existing keys cannot test a parser change.

## Catalog changes

Use the [catalog reference](catalog/README.md) for file formats. Replace `ID` with the technology ID in the commands below.

For an existing entry, the usual loop is to freeze, edit, compare, and check the fixtures. Choose a fresh snapshot path. Include `--bundles` on both runs for JavaScript targets and `--render` in both evaluations for trusted browser cases.

```sh
vp run catalog evaluate ID --freeze /tmp/ID-before.json
# Edit the entry and add a regression case.
vp run catalog evaluate ID --compare /tmp/ID-before.json
vp run catalog inspect ID
vp run verify
```

Use `vp run catalog --help` for page contributions and `vp run fingerprints --help` for reference work. The [first detector walkthrough](#try-a-page-detector) uses an isolated directory. The [batch guide](docs/research/contribution-trial.md#batch-handoffs) covers delegated work separately.

### 1. Define the claim and check the source

- [ ] Read the [research profile](docs/research/profiles.md). Record sources, observed versions, distribution variants, lookalikes and limits in the entry’s `notes.md`. Check which common variants a successful example leaves untested. For a CDN script, consider the unminified file, companion styles and a request that survives element removal. Note what you exercised, what remains uncertain and why you rejected weak signals.
- [ ] Choose [layers and functions](catalog/README.md#layers-functions-and-evidence) that help someone find the technology. Check whether a component can identify the [parent product](catalog/README.md#product-names-and-component-evidence). Keep independently useful matches visible.
- [ ] Identify what you wrote, what you observed and what you copied or generated from third-party material. Apply the [licensing policy](#catalog-licensing-and-attribution) to each part of the contribution.
- [ ] Check the official product URL and [artwork](catalog/README.md#popup-icons). Record the source, terms, changes and packaged credit for included artwork. If using a fallback, note why (no suitable mark, uncertain identity or terms, or pending review). Product icons are optional.

#### Catalog licensing and attribution

**Proprietary products are eligible for detection.** The review depends on what you contribute. Check fixtures, logos and other assets separately from the detector.

- **Independently written rules** can identify technology through observed headers, markup, resource paths, runtime bindings, CSS patterns or JavaScript structure. Cite the observation in `notes.md` and write a minimal original fixture. For example, a Shopify detector can match a distinctive resource path without copying a storefront bundle or a customer’s page.
- **JavaScript reference fingerprints** are generated from package implementations. Identify the package, exact release, upstream source and terms in the [reference files](docs/fingerprints.md#versions-and-ownership) and notes. Explain which build produced the keys. Flag unclear or restrictive terms for review even if only hashes would ship. Include reproducible source observations. A list of hashes alone is insufficient. Keep training bundles and bulk extracts outside the repository. Include individual attributed functions only when their redistribution terms have been reviewed.
- **Copied or adapted material** includes upstream functions, minified code, captured fixtures, icons and datasets. Record the original file URL or path at a pinned revision, the copyright holder, the applicable license or permission and your changes. A rewrite made to reproduce an upstream fingerprint still needs its origin disclosed.

Use this table to decide what to submit. Each row applies to the specific material and version under review.

| Material or terms | Contribution policy | What to include |
| --- | --- | --- |
| Original rule or synthetic fixture | Eligible for normal review, including for commercial software | Evidence source, rationale and examples you wrote |
| [MIT](https://opensource.org/license/mit), BSD or ISC | Eligible with the applicable notices | Exact license variant, copyright and license text, including applicable disclaimers |
| [Apache-2.0](https://www.apache.org/licenses/LICENSE-2.0) | Eligible with attribution and modification records | License text, relevant upstream notices including applicable `NOTICE` contents, and prominent change notices on modified files |
| [GPL](https://opensource.org/license/gpl-3-0), LGPL or MPL | Request review before including upstream material | Exact license and version, affected files, modifications and proposed source and distribution arrangements |
| Commercial, proprietary or custom terms with explicit permission | Request review of the permitted scope | Evidence covering the intended repository and release uses. Share confidential terms privately with maintainers |
| Proprietary without permission, or [missing or unclear license](https://choosealicense.com/no-permission/) | Leave copied material out. Ask for review before proposing derived reference keys | A source link and an independently written detector with original fixtures where possible |

Keep required notices with material retained in the repository. Review each release separately for notices covering what it distributes, including bundled dependencies and artwork. Record both decisions when they differ. A source URL helps attribution but does not establish permission. Discuss exceptions with maintainers before submitting the material.

For a delegated batch, use [verifiable handoffs](docs/research/contribution-trial.md#batch-handoffs). Decide which distributions and evidence channels to evaluate before the author starts. Keep an independent original and close control for every claim. Record exclusions, simulations and derivative inputs separately. A click that assigns the expected global can test acquisition. A live application and comparison dependency are needed to establish the runtime claim.

### 2. Establish a baseline

- [ ] For an existing entry, run `vp run catalog evaluate ID --freeze /tmp/ID-before.json` before editing. Use a fresh path outside the entry. Record the starting revision, time and counts. Include `--render` throughout for existing trusted browser cases. If there are no evaluation cases, record that gap.
- [ ] For a new entry, choose an existing evidence source. Start a [page detector](#try-a-page-detector) or [prepare a reference package](docs/fingerprints.md#starting-a-reference-entry). Record the first evaluation before tuning the rule.
- [ ] For parallel work, use a draft directory named after the ID and run `vp run catalog evaluate ID --draft path/to/ID`. Drafts replace page rules in memory. Rust modules and reference fingerprints require a build.

#### Reproduce a correction report

Start with the [reporter's steps](README.md#report-a-detection-issue). Confirm the expected technology independently and note whether a particular interaction, distribution or reload matters. If the report concerns a version, distinguish the installed package from what the page actually serves. Ask for a public example or minimal reproduction if the evidence is unclear. Keep private site data and third-party scripts out of fixtures.

Freeze the existing cases, then add a minimal positive and any relevant lookalikes. For a false positive, make the reported lookalike the control. Use a rendered case for interactions and a request case for transient resources. Treat a reported failure as a development case. Document the original miss or false activation before changing a rule.

To rehearse a missing match, run the example below through the freeze step. Suppose a user verified Example Widget on a page that loads `https://cdn.example.org/embed/widget.js`. In the temporary draft's `fixtures.json`, append `<script src="https://cdn.example.org/embed/widget.js"></script>` to the positive array. Run the comparison below without changing the resource rule. Expect three of four positives detected and the original control still clear. The new path falls outside `/widget/`. Record that gap and investigate the shared host before broadening the rule. Use a fresh draft for the separate regression exercise below.

#### Try a page detector

Run this example from the repository root in a POSIX shell. It creates a fictional integration in a temporary directory. No browser, Rust build or training install is needed. The first evaluation builds the catalog modules automatically.

```sh
work=$(mktemp -d)
draft="$work/example-widget"
vp run catalog new example-widget "Example Widget" cdn.example.org --prefix /widget/ --draft "$draft"
# In this example the same CDN serves a separate calendar product.
node -e 'const fs = require("node:fs"), path = process.argv[1], data = JSON.parse(fs.readFileSync(path))
data.negative.push(`<script src="https://cdn.example.org/calendar/sdk.js"></script>`)
fs.writeFileSync(path, JSON.stringify(data, null, 2) + "\n")' "$draft/fixtures.json"
vp run catalog evaluate example-widget --draft "$draft" --freeze "$work/before.json"
vp run catalog inspect "$draft"
```

Expect three positive matches and one clear control. The scaffold starts with an empty negative list. This walkthrough adds a sibling product because the host is shared. `catalog inspect` runs the HTML fixtures. `catalog evaluate` also tests a removed script using simulated Resource Timing. To see why a shared CDN needs a constrained path, delete the `prefix` property in the draft's `resources.json` and rerun the comparison. The calendar script should now trigger.

```sh
vp run catalog evaluate example-widget --draft "$draft" --compare "$work/before.json"
vp exec node tools/catalog/cli.mts evaluate example-widget --draft "$draft" --json
```

The comparison should exit with `Regression against saved snapshot`. Restore `"prefix": "/widget/",` before the reason in the resource rule and repeat the comparison. Expect `retained 4`. The JSON report includes the evidence behind each match.

For a real entry, use a fresh directory and ID. Omit `--draft` to write directly under `catalog/technologies/<initial>/<id>/`. Both modes refuse to overwrite existing directories. Use `--prefix` for a literal path such as `/widget/`. Omitting it matches every script on the host. Review whether the host is dedicated, whether passive requests identify the product, and whether the default integration and UI tags fit.

Replace the starter cases with your own examples before freezing the cases you intend to measure. Keep the snapshot outside the entry. Fill in `notes.md`, document channel gaps in `research.json` and leave the status at `research` until reviewed. For a draft, copy only the entry into its [catalog location](catalog/README.md) before running the full checks. Never submit the fictional example.

### 3. Choose and implement evidence

**Detect presence.** A product-specific declaration is evidence even if the integration never starts, is misconfigured or has been disabled. Describe exactly what was observed in the reason. A declared embed does not establish that a form loaded. A runtime binding does not establish that a user interacted with it.

**Reserve catalogue negatives for collisions.** Name the other product or ordinary usage that could produce the same evidence. A reduced example is useful when it represents that real alternative. Mapbox and MapLibre both render anchored map markers. Keep a Mapbox marker as a MapLibre control. Removing an anchor from a MapLibre marker only tests the selector against an incomplete example of its own product. Leave that out.

Use `"negative": []` when no collision is known. Exercise generic URL parsing, inert scripts and runtime accessors in the [shared evidence tests](tests/evidence.test.mts). A missing detector rule is a coverage question. Removing a misleading negative does not justify broadening the rule or relabeling the example as a positive.

| Priority | Evidence | Typical noise risk | Expected incremental work |
| --- | --- | --- | --- |
| 1 | Explicit generator or distinctive host with constrained path | Low | Attribute or URL lookup |
| 2 | Unique DOM attributes or own runtime bindings | Low to moderate | Indexed selector or bounded node sample |
| 3 | Component combinations and namespaced CSS properties | Moderate in shared themes | Selector queries or shared stylesheet traversal |
| 4 | Reference matches and semantic JS relationships | Low when ownership is resolved | Parsing and optional semantic traversal, shared across rules |
| 5 | Generic names and isolated tokens | High | Usually cheap, supporting evidence only |

Prefer the strongest available source for the profile. Generic utilities and shared dependencies can mislead. Multiple views of one asset provide correlated evidence. Behavioral probing and active HTTP interception are outside this workflow. See [focused evaluation](docs/evaluation.md) for measured results and limits.

- [ ] Prefer the cheapest reliable combination. For page rules, supply representative positives in `fixtures.json`. Keep regression cases for known collisions. Use `"negative": []` when there is no meaningful control. Include an alternate release or distribution and explain coverage gaps.
- [ ] Include rendered usage and observed resource cases where relevant. For [runtime differences](docs/evaluation.md#investigating-runtime-evidence), compare initialization with a core-only control, a wrapper and another release. Check whether shared dependencies produce the same signal.
- [ ] For JavaScript, follow the [structural tests](docs/structural.md) or the reference steps below. Catalog Rust modules execute inside the analyzer and require code review.

### 4. Review reference fingerprints when applicable

**Start small and stop when covered.** Choose a few distinctive functions that survive the builds people actually use. Keep the wider extraction inventory available for collision checks. Leave bulk imports out of the shipped selection.

**Pause for review around eight distinct source groups per technology.** This soft limit carries no minimum or CI gate. Stop earlier when a smaller set holds up across different builds. For a larger selection, show which additional cases depend on it or where the smaller set proved fragile. Use the [shortlist and replay workflow](docs/fingerprints.md#shortlist-and-replay) when the choice is unclear. Existing large inventories need no mechanical trimming.

- [ ] Before adding more, name a case the smaller selection misses or a shared helper the new selection lets you replace. Record the before and after result in the existing notes. One example can justify a group of changes. Extra votes on an already detected bundle are insufficient.
- [ ] Review source groups and generated keys separately. Several minified forms of one function still cast one vote. Keep variants that cover different builds. When the same cases pass with fewer groups or variants and controls stay clear, prefer the smaller selection.

- [ ] Record the exact version that supplied each reference. A version describes provenance. Matching a function from jQuery 3.7.1 does not establish that a site runs 3.7.1. Record other releases tested and their outcomes separately.
- [ ] When adding a release, identify the coverage gap it fills. Keep earlier references that provide distinct coverage. Use the [reference workflow](docs/fingerprints.md#versions-and-ownership) for alternate inputs. Preserve each source attribution even when the same key appears in several releases.
- [ ] Review `references.json`, refresh changed dependencies or aliases with `vp run fingerprints lock`, and inspect the lock diff. [Retrain](docs/fingerprints.md#retrain-the-full-index) after input or export changes. Review the full candidate diff for displaced matches, shared runtimes and family attribution.
- [ ] Explain which usage paths the selection covers. Test a different export, a small tree-shaken bundle and a near neighbor where possible. A key missing from the shipped index may already have conflicting owners. A key unseen in one test corpus may still matter to another API.
- [ ] For suspected shared helpers, [declare scoped comparisons](docs/fingerprints.md#compare-shared-code) and run `vp run fingerprints comparisons ID`. Commit the generated comparison lock. Review `inspect ID` overlaps against positive and control bundles before changing selection.
- [ ] [Refresh source observations](docs/fingerprints.md#refresh-observations) after recipe changes. Document module aliases or exclusions. For a new entry, collect observations before pasting any functions.
- [ ] [Author selected functions](docs/fingerprints.md#author-a-reference) in `javascript/references.js`. Run `vp run fingerprints inspect ID --watch` while editing. Check the original, transformed forms, competing owners and resolved group. For [exact build variants](docs/fingerprints.md#existing-build-variants), paste each observed form separately. Preserve attribution for adaptations. Keep unapproved source outside Git with `--file PATH`. Once the source has eligible functions, inspect grouped votes with `vp run fingerprints sources ID`.
- [ ] For removals, [compare detections before and after filtering](docs/validation-priorities.md#fingerprint-removal-replay). Preserve collision observations and explain lost positives and control changes. A low hit count alone does not justify deletion.
- [ ] Promote only reviewed text. Compare against the previous reference directory before running `vp run fingerprints review` to refresh [checksums](tools/fingerprints/review.json). Rebuild before evaluating the changed index.

### 5. Compare and submit

- [ ] Run `vp run catalog inspect ID` or `vp run catalog inspect /tmp/ID` for a draft. Append an HTML path in a separate run to explain page findings. HTML inspection skips the fixture suite and cannot observe live globals, request history or executed scripts.
- [ ] Repeat the [development comparison](docs/evaluation.md#comparing-development-cases) with `--compare /tmp/ID-before.json` in place of `--freeze`. Review misses, controls, secondary hits and new cases separately. Use `vp exec node tools/catalog/cli.mts evaluate ID --json` for individual reasons.
- [ ] Run `vp run verify` once on the integrated repository. This checks formatting, types, catalogue compilation, reference integrity, builds, tests, fixtures and extension smoke tests. For parallel work the coordinator runs it after integration. Report uncovered cases and remaining risks. Keep holdout inputs, labels and thresholds separate from authoring.
- [ ] For detector or collector work, run the [catalog-wide development check](docs/evaluation.md#catalog-wide-development-check) after the build. It uses `evaluate all --render --bundles --check-coverage`. Investigate new misses and stale dispositions. Regenerate `docs/backlog.md` with `vp exec node tools/catalog/backlog.mts > docs/backlog.md` after research or status changes.
- [ ] In delegated work use `vp exec node tools/catalog/cli.mts batch FILE --integrated` to check that the coordinator installed the reviewed files and left deferred work out of production. For collector or batch changes, compare the [collector budget](docs/scan-performance.md#collector-budget) on an idle machine with `vp run benchmark:collector --check`.

## Who verifies what?

| Owner | Observable result |
| --- | --- |
| Contributor | Source links, rationale, behavior on examples, uncovered cases and changes to permissions or cost |
| Local catalog tooling | Source format, relationships, page fixture presence and matches, reference snapshot consistency |
| CI | [Verification workflow](.github/workflows/verify.yml) runs lint, formatting checks, Rust tests, validation, builds, engine tests, browser smoke tests and the development coverage check |
| Independent evaluator | Unseen examples and near neighbors collected without reading the author's rules or fixtures. Record the revision and corpus before scoring |
| Reviewer | Evidence specificity, meaningful example diversity, false positives, attribution, confidence, licensing, privacy and benchmark interpretation |

A passing fixture suite establishes behavior on those inputs only. CI does not certify accuracy, benchmark budgets or independent coverage. [Evaluation](docs/evaluation.md) distinguishes those responsibilities.
