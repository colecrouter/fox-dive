# Contribution trial

Two independent contributors with clean contexts received fictional behavior descriptions. They used repository documentation and existing examples without reading the engine implementation. Neither entry ships in the catalog. This tests discoverability and integration. The data is synthetic and provides no real-world accuracy estimate.

- [Fox Trial Widget](fox-trial-widget/) combines a script directory, a DOM attribute and distinct CSS properties. Three positives and four controls passed. The author identified an ambiguity in the draft command. The documentation now separates fixture and HTML modes and fixture mode shows confidence and secondary findings.
- [Fox Demo](fox-demo/) combines an exact diagnostic literal and a property. The author registered the detector through file discovery and ran Cargo tests with a positive and two controls. An independent integration check added both drafts to a disposable production copy. Verification passed. The built CLI reported Fox Demo as Probable for the positive and no findings for the control.

Run the page draft from the repository root with `npm run catalog -- labs/contribution/fox-trial-widget`. For the structural trial use a disposable copy with both folders under catalog/technologies/f, run npm ci and npm run verify, then supply local JavaScript files to the CLI. The positive contains `api.demoReaction("FoxDemoDiagnostic")`. The control contains `api.demoReaction("Other")`.

A contributor starting a new reference library from scratch has yet to be independently evaluated. Existing reference training and asset reproduction are tested separately.
