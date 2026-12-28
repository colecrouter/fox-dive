---
name: fox-dive-batch
description: Coordinate a delegated Fox Dive detector expansion, release coverage batch or independent validation round. For a single detector edit, use the contributor checklist directly.
---

# Coordinate a Fox Dive batch

Read [AGENTS.md](../../../AGENTS.md) and the [batch guide](../../../docs/research/contribution-trial.md#running-a-delegated-catalog-batch) from the repository root. Use this workflow when delegation is authorized. Respect the user's model choices, scope and stopping point.

## Assign ownership

Start with the [measured cases by role](../../../docs/backlog.md#open-development-cases) and the [independent findings](../../../docs/research/detector-audit-resolution.md#open-questions). Keep the coordinator responsible for prioritization, shared engine changes, review decisions and integration. Group related technologies for review. Limit active drafts to what reviewers can inspect. For a validation-only request, freeze the build and assign independent evaluation without opening an authoring round.

| Work | Suggested assignment |
| --- | --- |
| Candidate selection | Survey [the whole category](../../../docs/research/contribution-trial.md#selecting-a-category). Include emerging, established alternative and legacy products alongside mainstream ones. Have separate scouts cover adoption and evidence gaps. |
| Bounded research | Fast workers for version and file inventories, publisher URLs, artwork sources and terms. Escalate unclear attribution or licensing. |
| Authoring | An implementation worker per isolated draft. Include the inventory, development scope and approved artwork disposition when available. |
| Review | An experienced reviewer for cross-product collisions, confidence, acquisition limits and missing variants. |
| Independent evaluation | A fresh worker with no author history. Give only the target, scope, versions and evidence channels before the freeze. |

Separate the author, reviewer, evaluator and coordinator. Start a private [version 2 record](../../../docs/research/contribution-trial.md#batch-handoffs) with one claim per distribution and observable channel. Run `vp exec node tools/catalog/cli.mts batch FILE` after each handoff. Keep a ledger of the actual worker, context, model and output. A declined assignment or a baseline without a draft needs reassignment. Give faster workers bounded inventories, control preparation or release checks with a concrete deliverable and a check the reviewer can repeat. Keep final attribution and technical review with experienced workers. Send each worker its own [assignment](../../../docs/research/contribution-trial.md#batch-handoffs) and relevant instructions. Keep the coordinator record and private examples out of author prompts. An isolated directory inside a shared checkout does not hide a holdout.

## Before releasing a draft

- For moderate work prefer GPT-6.2 Sol when available. Give faster workers bounded source inventories, release comparisons and control preparation with repeatable checks. Preserve role independence across retries.
- Follow the [diversity check](../../../docs/research/contribution-trial.md#check-diversity-before-authoring). Set the claim’s `diversity` for each role with multiple applicable mechanisms. Record why a single route is unavoidable otherwise. Have the evaluator compare against existing evidence privately, mark `knownOverlap` and check surviving alternatives before the author starts. Inspect mechanism labels against actual behavior. Keep holdout details out of author assignments.
- Before authoring, record per claim how many distinct observable outputs survive overlap checks for each role. Compare the actual declaration, request or code the scanner sees. Several APIs producing the same output count once. Confirm a positive exercises the claimed product rather than only loading a dependency. Return an unsupported assignment to research before commissioning a draft.
- Wait for the worker’s completed return before importing files. Validate the contents and digest. For each attempt log the original claim, actual worker and model, start and return times, rejection reason, reassignment, coordinator corrections, intervention time if measured, and final disposition. Record missing telemetry explicitly.
- Report how many previously rejected claims were independently resolved out of all reopened claims. Count each original claim once. Break out narrower successes, unchanged behavior, inconclusive results and new misses. A narrower pass leaves the original gap open. Compare independent recoveries with disclosed development gains separately.

## Decide when the work is complete

- Ask the author to return the [coverage inventory](../../../docs/research/contribution-trial.md#coverage-inventory) with the comparison. Check the [specific keys and sources](../../../docs/research/check-coverage.md) behind each channel count. Ask the reviewer to map each claim to an exact development hit and an applicable control in `claimEvidence`. Have them explain which common variants still lack evidence and whether the proposed rule attributes a shared dependency to a parent product.
- Require the reviewer to inspect the closest working application control alongside focused fixtures. Record supplemental failures in the review, including pre-existing collisions. Stop a pass on the affected claim pending adjudication, even when the fixture suite is green.
- Have the evaluator preserve [original and derived inputs](../../../docs/evaluation.md#independent-inputs-and-derived-cases), compare the same cases on both revisions and report secondary findings. Check the scored artifact against the reviewed revision.
- Open the reports. A filename, a successful command or a coordinator's default verdict cannot supply a pass. Check the measured denominators after exclusions for **each** claimed distribution and channel. Require a hit on an original and a distinct applicable control. Look for a contributing signal, including a satisfied strong combination. Verify actual requests or navigation metrics before accepting timing controls. Verify that runtime evidence came from an initialized application. A global assigned by a test is a simulation. A host library in a built bundle cannot prove the target ran.
- For runtime, verify both applications reached the intended state. Check failed requests, HTTP errors, console errors and page exceptions separately. Compare runtime alone and the page without runtime on both builds. Track [changes during initialization](../../../docs/research/runtime-source-review.md#what-initialization-can-remove) without invoking getters. A named `runtimePartner` also permits a necessary joint contribution. Check the pair manually if the scope requires it. A [repeated partial signal](../../../docs/research/runtime-source-review.md#when-two-sources-repeat-the-same-key) cannot establish a claim.
- Resolve each open item explicitly. Return a draft for a bounded revision, document a justified gap or escalate a shared limitation once. Keep disclosed failures for regression testing. Start another blind round only when it serves the agreed goal.
- Integrate only accepted entries, run `catalog batch FILE --integrated`, regenerate the backlog, run `vp run verify` and the [complete development replay](../../../docs/evaluation.md#catalog-wide-development-check) and report fixed cases, new cases, independent results and remaining risks separately. Follow the repository signing and commit instructions.
