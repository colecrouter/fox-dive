# Contributing to Fox Dive

The [build instructions](README.md#build) cover prerequisites. For page rules only, Node 26.8 or newer and `npm ci` at the root suffice. See the [architecture](docs/architecture.md) for ownership and the [catalog reference](catalog/README.md) for file formats.

## Catalog changes

- [ ] Identify the technology, [layers and functions](catalog/README.md#layers-functions-and-evidence) and scope of the claim. Review scaffold defaults for the actual deployment modes. Record public sources, versions, known lookalikes and limitations in the entry's notes.md. Check rights before adding artwork or copied data.
- [ ] Choose an existing evidence source. For a hostname-based starting point, `npm run detector:new -- example-widget "Example Widget" cdn.example.org` creates an entry without overwriting one. Its synthetic examples demonstrate wiring only. A standalone draft directory named after its ID can also be tested outside the repository.
- [ ] Supply at least two distinct usage patterns and a plausible negative control in fixtures.json for page evidence. Include a near neighbor or version variation where relevant. For JavaScript, use the [structural tests](docs/structural.md) or [reference workflow](docs/fingerprints.md). For references, edit `references.json`, regenerate provenance with `npm run fingerprints -- lock` and review the candidate `fingerprints.txt` diff, including affected families and shared runtimes.
- [ ] Run `npm run catalog -- example-widget` or `npm run catalog -- /tmp/example-widget` for a draft. Run the command a second time with a local HTML path appended to explain page findings on that input. This mode skips the fixture suite. Drafts replace the same ID in memory. No live globals, request history or JavaScript evaluation are supplied. Check the reported level and secondary findings.
- [ ] Run `npm run validate` for the installed catalog and `npm run verify` for production integration. Report what was tested, missed, inaccessible or left unevaluated. Preserve the benchmark thresholds and disclose any proposed changes separately.

## Engineering changes

New evidence operators affect the source schema, compiler, collector or parser, and tests. Include an example and a control, document acquisition limits, and check both the extension and offline behavior. Keep expensive work conditional on declared checks. Use `npm run format` for production JS and Rust. A changed catalog Rust module also accepts `rustfmt --edition 2021 path/to/structural.rs`. Include reproduction steps and test results for bug fixes and application changes.

## Who verifies what?

| Owner | Observable result |
| --- | --- |
| Contributor | Source links, rationale, behavior on examples, uncovered cases and changes to permissions or cost |
| Local catalog tooling | Source format, relationships, page fixture presence and matches, reference snapshot consistency |
| CI | [Verification workflow](.github/workflows/verify.yml) runs lint, formatting checks, Rust tests, validation, builds, engine tests and browser smoke tests |
| Independent evaluator | Unseen examples and near neighbors collected without reading the author's rules or fixtures. Record the revision and corpus before scoring |
| Reviewer | Evidence specificity, meaningful example diversity, false positives, attribution, confidence, licensing, privacy and benchmark interpretation |

A passing fixture suite establishes behavior on those inputs only. CI does not certify accuracy, benchmark budgets or independent coverage. [Evaluation](docs/evaluation.md) distinguishes those responsibilities. Catalog Rust modules execute as part of the analyzer and require code review.

## Choosing evidence

These priorities are heuristics. Cost depends on the collector, page size and checks already enabled. The [profiles](docs/research/profiles.md) describe where to start by technology.

| Priority | Evidence | Typical noise risk | Expected incremental work |
| --- | --- | --- | --- |
| 1 | Explicit generator or distinctive host with constrained path | Low | Attribute or URL lookup |
| 2 | Unique DOM attributes or own runtime bindings | Low to moderate | Indexed selector or bounded node sample |
| 3 | Component combinations and namespaced CSS properties | Moderate in shared themes | Selector queries or shared stylesheet traversal |
| 4 | Reference matches and semantic JS relationships | Low when ownership is resolved | Parsing and optional semantic traversal, shared across rules |
| 5 | Generic names and isolated tokens | High | Usually cheap, supporting evidence only |

Prefer the strongest available source for the profile. Generic utilities, copied snippets and unused imports can mislead. Multiple views of one asset provide correlated evidence. Behavioral probing and active HTTP interception are outside this workflow. See [focused evaluation](docs/evaluation.md) for measured results and limits.

For batch work, evaluate an unpublished entry with `npm run evaluate -- ID --draft path/to/ID`. This mode substitutes just the page rules in memory. It cannot compile a draft Rust module or train an unpublished reference library. Include alternative rendered usage and passive requests when relevant. Compare the same input set before and after changes. Adding more easy examples can inflate the overall percentage.

### Comparing a detector change

[Development comparisons](docs/evaluation.md#comparing-development-cases) keep the original positives and controls fixed. Capture them with `--freeze PATH` and use `--compare PATH` on each iteration. Include `--render` throughout for existing trusted browser scenarios. Check the matrix for evidence shared with controls. Reviewers can reproduce the comparison from the starting revision and inspect new failures separately. CI validates recipe formats and exercises the browser harness. Running the full optional application scenarios remains a local research check.

For SDKs and frameworks, [runtime differences](docs/evaluation.md#investigating-runtime-evidence) can expose versioned registries and shared dependencies. Compare initialization with a core-only control, a wrapper and an alternative version. Keep private-field limitations and the exact scope of the product claim in the technology notes.

For [product naming](catalog/README.md#product-names-and-component-evidence), check what a component alone can establish. Compare a core-only bundle, a wrapper and a neighboring product. Preserve evidence for independently useful libraries. The [product audit](labs/workflow/products/README.md) covers grouping and shared code.
