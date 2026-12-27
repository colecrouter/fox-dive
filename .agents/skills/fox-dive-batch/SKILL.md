---
name: fox-dive-batch
description: Coordinate a delegated Fox Dive detector expansion, release coverage batch or independent validation round. For a single detector edit, use the contributor checklist directly.
---

# Coordinate a Fox Dive batch

Read [AGENTS.md](../../../AGENTS.md) and the [batch guide](../../../docs/research/contribution-trial.md#running-a-delegated-catalog-batch) from the repository root. Use this workflow when delegation is authorized. Respect the user's model choices, scope and stopping point.

## Assign ownership

Keep the coordinator responsible for prioritization, shared engine changes, review decisions and integration. Group related technologies for review. Limit active drafts to what reviewers can inspect. For a validation-only request, freeze the build and assign independent evaluation without opening an authoring round.

| Work | Suggested assignment |
| --- | --- |
| Candidate selection | Separate scouts for adoption evidence and existing coverage gaps. Have a lead reconcile aliases and sampling bias. |
| Bounded research | Fast workers for version and file inventories, publisher URLs, artwork sources and terms. Escalate unclear attribution or licensing. |
| Authoring | An implementation worker per isolated draft. Include the inventory, development scope and approved artwork disposition when available. |
| Review | An experienced reviewer for cross-product collisions, confidence, acquisition limits and missing variants. |
| Independent evaluation | A fresh worker with no author history. Give only the target, scope, versions and evidence channels before the freeze. |

Use distinct authors, reviewers and evaluators. Send each worker its own [assignment](../../../docs/research/contribution-trial.md#batch-handoffs) and relevant instructions. Keep the coordinator record and private examples out of author prompts. An isolated directory inside a shared checkout does not hide a holdout.

## Decide when the work is complete

- Ask the author to return the [coverage inventory](../../../docs/research/contribution-trial.md#coverage-inventory) with the comparison. Ask the reviewer which common variants lack evidence and whether the proposed rule attributes a shared dependency to a parent product.
- Have the evaluator preserve [original and derived inputs](../../../docs/evaluation.md#independent-inputs-and-derived-cases), compare the same cases on both revisions and report secondary findings. Check the scored artifact against the reviewed revision.
- Resolve each open item explicitly. Return a draft for a bounded revision, document a justified gap or escalate a shared limitation once. Keep disclosed failures for regression testing. Start another blind round only when it serves the agreed goal.
- Integrate accepted entries, run the repository checks and report fixed cases, new cases, independent results and remaining risks separately. Follow the repository signing and commit instructions.
