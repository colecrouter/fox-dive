# Why three detector expansions left coverage gaps

28 December 2026, reviewed through `981d491`

The [resolution and pilot](detector-audit-resolution.md) cover the changes made after this review. Results below describe the historical process.

**Seven of 33 accepted fullstack entries had no independent positive hit in the published comparisons.** All 33 had a passing evaluation in the coordinator's record. Authors showed that the collector recognized a signal, while evaluators often tested a different delivery mode. The workflow allowed a narrow usage to close a product's review. Once it shipped, the generated backlog dropped its remaining questions.

The [frontend](frontend-detectors.md) and [fullstack](fullstack-validation.md) changes were siblings. Both started at `3316a8d`, which introduced the [batch skill](../../.agents/skills/fox-dive-batch/SKILL.md) and expanded the review instructions. The merge joined `a5ef14c` and `f3e2e3f`. Neither branch started with the other's findings. The earlier [December 26 expansion](catalog-batch.md) predates that skill.

## What the reviews measured

Each fraction counts target and input pairs. The samples differ in selection, acquisition and baseline. Adding them together or interpreting their difference as a field accuracy estimate would be misleading.

| Work | Development positives | Separate review | What remained open |
| --- | --- | --- | --- |
| [December 26, three groups of 20](catalog-batch.md#reading-the-results) | 516/554 added | Primary 147/257 on the first draft, 169/257 on the same cases after fixes. Control hits fell from 5/242 to 2/242. | 10/60 products still had zero primary hits. Guessed storefront paths missed 24/24. More complete captures recovered some of those products. |
| [Frontend, 35 changed IDs](frontend-detectors.md#development-and-independent-results) | Fixed 157 → 198/203, added 30/31 | Page evidence 14 → 63/120, 0/227 controls. The denominator includes three unchanged Lit root cases. | 10/35 changed IDs had zero page hits. Separate bundle and mounted comparisons reached 7/8 and 9/10. Those channels answer different questions. |
| [Fullstack, 33 accepted IDs](fullstack-validation.md#independent-results) | Fixed 46 → 175/177, added 43/45 | Initial 6 → 28/62, 0/25 controls. Supplemental 4 → 28/54, 0/49 controls on 22 IDs. | Seven accepted IDs had no independent hit in either published table. The React Server Components experiment stopped at review. |

New fullstack entries started on scaffolds. Their development gains measure changes on examples the authors knew. On the independent first pass, 27 overlaps were excluded, leaving two IDs without a positive, nine without a control and 13 with positives but zero hits. Five products missed every positive in **both** rounds. These were TanStack Start, RedwoodJS Classic, Expo Router, Hydrogen and Blitz. Rails and ASP.NET missed on the first pass and had no supplemental row. React Router had no remaining assigned control and no supplemental row. An empty denominator provides no evidence either way.

The [three December 27 validation trials](independent-validation.md) illustrate how a successful exercise can miss the next variant. Activated applications scored 16/16, 7/7 and 6/6. Separate declaration samples scored 6/11, 11/20 and 13/20 before tuning. The closing trial still missed an unminified preload, a companion stylesheet import and a script visible only in request timing. Those routes bypassed checks that already worked. The report correctly kept subsequent recoveries separate.

## Where the work lost information

### A browser run can replay the answer

Across the 21 new fullstack entries, **none of the 33 positive browser recipes supplied an application entry or installed package**. Of 49 positives across all 33 accepted entries, five supplied an entry. Two built Quasar. The others used [Vue with staged Nuxt state](../../catalog/technologies/n/nuxt/browser.json), [React with staged Gatsby state](../../catalog/technologies/g/gatsby/browser.json) and [Turbo with supplied Rails markup](../../catalog/technologies/r/rails/browser.json). The [renderer](../../tools/evaluation/render.mts) checks bytes for the named package when bundling. The [observer](../../tools/evaluation/observe.mts) scans only that built script and filters timings to served assets.

These recipes test acquisition. For example, [Blitz](../../catalog/technologies/b/blitz/browser.json) writes the expected hooks on a click. Its [author separately exercised two published reducers](../../catalog/technologies/b/blitz/notes.md). Neither establishes how often a client build leaves those hooks accessible. Likewise the [TanStack Start](../../catalog/technologies/t/tanstack-start/notes.md) wrapper experiment used stubs, while the independent inert pages could never expose its live options. Counting more inert pages would leave that question open. Separate production work did occur, including the [Mochi builds](fullstack-validation.md#review-findings).

### A passing handoff could mean several different things

At `981d491`, the [batch validator](../../tools/catalog/batch.mts) checked distinct author, reviewer and evaluator names, prerequisites and matching revision strings. A synthetic completed record with nonexistent artifact paths produced no further assignments. The [guide](contribution-trial.md#batch-handoffs) assigned evidence verification to the coordinator. The record alone could establish neither who saw which inputs nor why the evidence justified a pass.

The following observations come from retained, untracked coordinator records, review reports, draft copies and helper scripts. They describe those workspaces only. The counts above come from tracked reports and recipes. This review did not open private evaluation inputs or rescore them.

- **Fullstack** — The archived initial records contained 22 evaluation passes and 11 requests to revise. All 11 became passes after supplemental work on unchanged draft digests. Additional cases can resolve a sampling problem. For Expo Router, Hydrogen and Blitz both published rounds still had zero hits. The recording helper (`manage.py`) checked that the draft digest appeared in a report and defaulted to pass unless overridden. The ledger cannot establish that the evaluator endorsed each promotion.
- **Frontend** — The recording helper (`record.py`) checked initial regressions and false positives. It accepted a hit or membership in a supplemental list and checked that the referenced path existed. That check did not interpret the supplemental result. All 35 decisions recorded a pass. The [SproutCore follow-up](../../catalog/technologies/s/sproutcore/notes.md#independent-follow-up) found three additional applications **after** rule inspection. This is useful corroboration. The blind page result remains 0/2.
- **Revision identity** — The frontend reviewer hashed complete draft trees. The decision helper used a different digest excluding notes, research and most technology metadata. The two identifiers cannot be compared directly. Recomputing the reviewer's digest reproduced 31/35 retained draft trees. UI5, Ext JS, Dojo Toolkit and YUI remain unreconciled at that stage. This does not establish a rule change. Fullstack review digests reproduced for all 33 accepted drafts. [Five later rule changes](fullstack-validation.md#final-review-regressions) received regression checks and re-review. The earlier independent scores describe the earlier rules.
- **Staffing** — The fullstack ledger records two declined Sol assignments, a Terra build handoff without a build and a separate baseline-only author handoff. The coordinator reassigned the work. Astra workers completed authoring, review and evaluation in separate assignments. The frontend record names the coordinator as author for 20/35 entries and uses common reviewer and evaluator aliases across the batch. These records show why a role name cannot verify a fresh context. They give no basis to infer leaked inputs or rank models by quality.

### Passing checks did not reopen coverage work

Both branch verification logs ended with 19/19 steps successful. The [verification tasks](../../vite.config.ts) check builds and regressions. The [comparison command](../../tools/evaluation/cli.mts) fails on fixed regressions. It can succeed with [unresolved or new failures](../../tools/evaluation/research.mts), as the frontend AngularJS comparison did. The [scorer](../../tools/evaluation/score.mts) grades one target. Zero assigned control hits can coexist with [false secondary attributions](catalog-validation.md#additional-names-on-the-chart-pages).

At the merge, the [backlog generator](../../tools/catalog/backlog.mts) returned no candidates for supported entries. Of 268 supported IDs, 129 had at least one explicit `untested` or `unavailable` channel in `research.json`. Another 86 had no nonempty record. Eight fullstack notes still said independent evaluation was pending, including [RedwoodJS Classic](../../catalog/technologies/r/redwoodjs/notes.md), despite the completed batch report. A channel may be irrelevant or previously investigated elsewhere. These counts identify work to reconcile.

The local development audit of the merged catalog (`d5350ee552b99cd6`) scored 1,600/1,647 positives and 0/749 strong target control hits. Only 205/281 IDs had scored inputs in that workflow. Of the 76 without cases, 63 were supported. Among 108 JavaScript directories, 85 had no standalone target JavaScript evaluation there. Separate reference and engine suites may exercise those products.

A separate stress test isolated a matching classic script for 32 of 38 entries with inline text checks. Wrapping the body in a block comment retained 32/32 matches, quoting it retained 31/32 and making the script inert retained 0/32. The [collector](../../packages/browser/discover.mts) searched eligible script text for substrings. The [earlier review](catalog-batch.md#decisions-that-cost-matches) had already identified this risk for Squarespace. These selected transformations expose a shared failure mode. They do not measure its frequency on websites.

## What worked

Reviewers challenged ownership. The [frontend review](frontend-detectors.md#existing-families) found that DOM Expressions alone installed the same event handler as Solid. The [fullstack review](fullstack-validation.md#review-findings) rejected a generic streaming detector and found real collisions in Meteor and Inertia. Independent [secondary attribution checks](independent-validation.md#secondary-attribution) traced unexpected Three.js findings to shared Earcut code. Preserving both the first scores and later corrections made these gains visible.

Separate final file manifests matched all 280 changed frontend files and all 253 changed fullstack files at their respective commits. The merge reconciled four shared files covering credits, notices, the backlog and development observations. It preserved the detector files from both branches. The remaining uncertainty concerns which evidence supports each decision.

## Acceptance criteria for the next batch

1. **Scope a claim per distribution.** Name the release, ordinary integration, alternative that hides the easiest signal, expected observable and plausible competing product. Two [UI5 hosts serving the same core](../../catalog/technologies/u/ui5/notes.md) test delivery diversity only. Record which common deployment still needs testing.
2. **Verify assignments by output.** Keep a private mapping from each role to its actual worker, context, model and returned artifacts. Reassign a declined or incomplete task before advancing it. Give the evaluator only the agreed scope and channels before freezing. Keep private inputs outside author access.
3. **Prove the route.** Preserve the original build or capture, checksums, interaction and control. Record which signal fired and why the host or dependency cannot account for it. Label reduced replays separately. If runtime is decisive, compare real initialization and a host-only control. For delivery, compare a declaration with a removed loader and its retained request.
4. **Record evidence before deciding.** Require an explicit evaluator verdict, denominators after exclusions, original and derived results, new failures, regressions and reviewed secondary findings. Treat zero hits, a missing applicable control or an unexercised decisive channel as inconclusive. Obtain the missing comparison or defer the proposed claim. Keep informative abstentions and previously demonstrated narrower coverage. A single hit establishes only that example.
5. **Check the merged files.** Use one documented digest for the reviewed tree and record the compiled plan and scanner assets separately. Reconcile changes, rerun affected fixtures and cross-product checks, then verify the merged build. Preserve the prior score when a fix follows disclosure. Use fresh inputs for a new independent claim.
6. **Keep the gaps assigned.** Record an owner, next experiment and reopening condition for each deferred variant, including supported products. Escalate recurring collector limitations once with a shared reproduction and controls. Carry unresolved rows into the next selection before expanding another group.
