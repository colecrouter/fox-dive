# Contribution trial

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
