# CKEditor

Research started 2026-12-26 06:35 UTC. The installed catalog did not have this ID. Its initial `vp run evaluate ckeditor` returned Unknown id, so there are no installed-catalog counts. This draft identifies mounted CKEditor 5 editable roots and covers an earlier CKEditor 5 package layout. [Editor types](https://ckeditor.com/docs/ckeditor5/latest/getting-started/setup/editor-types.html), [editable DOM binding](https://ckeditor.com/docs/ckeditor5/latest/framework/how-tos.html), [predefined build migration](https://ckeditor.com/docs/ckeditor5/latest/updating/nim-migration/predefined-builds.html)

## Local observations

- The 49.3.2 standalone npm browser module mounted Classic with an integrated toolbar, Inline on a semantic section and Decoupled on an editable article with a separate toolbar. All exposed `ckeditorInstance` on the editable root. Read-only Inline retained the object and changed `contenteditable` to `false`.
- Prebuilt Classic 41.4.2 exposed the same root evidence without the current `ck-editor__editable_root` modifier. Current and prebuilt 41.4.2 Inline removed the property on teardown. A retained Decoupled 49.3.2 root kept its classes and a null own property but lost the editing attribute.
- SDK-only imports, published `ck-content`, copied chrome and mounted Tiptap, Lexical and Quill stayed clear. Chromium observed a genuine stylesheet request with initiator `link` after tag removal on a publication-only page. SDK and stylesheet URLs establish delivery. [CDN layout](https://cdn.ckeditor.com/) · [Editor lifecycle](https://ckeditor.com/docs/ckeditor5/latest/getting-started/setup/editor-lifecycle.html)
- CKEditor 4.22.1 Classic used chrome and an iframe. Inline used `cke_editable_inline` and retained a generic expando after destruction, even as the instance registry emptied and chrome disappeared. The version global persists without a mount and registry keys are application-defined. Legacy detection needs a different mechanism.

The Probable rule pairs the sampled own property with `.ck.ck-editor__editable[contenteditable]`. Requiring Classic chrome would miss Inline and Decoupled. Independent sampling can miss an unsampled root or pair copied chrome with a stale binding elsewhere. A same-node nonempty value check needs new acquisition. Custom headless and unusual editing surfaces may be missed.

## Development replay

The binding-only freeze and refined rule both scored 4/4 fixed positives and 0/12 false positives. After Quill bundle bytes changed during dependency setup, the initial comparison rejected the input. The saved baseline rule was replayed against the locked Quill bytes on the original labeled cases. The refinement cleared both added teardown controls. The retained Decoupled control would have activated binding alone. Raw author totals reached 4/4 at Probable and 0/14 false positives, with zero regressions. Quill and jsDelivr were secondary findings. Focused boolean fixtures passed for both signals together and each alone.

Repository CKEditor browser recipes retain the 49.3.2 cases. Prebuilt Classic and Inline 41.4.2 remain genuine separate local observations. The raw totals include the prebuilt Classic positive and prebuilt Inline teardown control.

## Collection cost

CKEditor and ProseMirror together add 273 bytes to the compiled collection plan, two DOM selectors and two exact own-name checks to the current runtime sample. A warmed Chromium 161.0.8219.4 microbenchmark on 104, 2,004 and 10,004 mostly empty elements observed median paired runtime deltas of +0.025, +0.100 and +0.025 ms per call, respectively. Full document-collector timings were noisy and moved in both directions. The measurement covered in-page collection.

## Confidence review, 27 December 2026

At 03:24 UTC the `4990e1b` development freeze matched 3/3 positives and 0/13 controls. One iteration retained every outcome. Confirmed targets changed from 0 to 3. Identifying evidence now includes `ckeditorEditableInstance + ckeditorEditableSurface`. The [browser audit](../../../../docs/research/confidence-calibration.md#first-review-batch) exercised this evidence. Preserve the existing minimum requirements.

## Presence after teardown, 27 December 2026

The second iteration against the same freeze activated one previous browser control. The retained Decoupled node still owns ckeditorInstance after teardown. Its name alone now yields Likely. The editable surface with the binding yields Confirmed. Static chrome alone stays clear. The name check never reads the value.

Retained the original inputs and updated three browser expectations. The constructor-only and destroyed Inline bundles both contain CKEditor code but leave no sampled binding. These are missing bundle coverage, not negative controls. Current development results are 4/6 positives and 0/10 controls. Review the separate delivery-only cases with CDN coverage.

## Bundle presence, 27 December 2026, 04:43 UTC

Froze 4/6 positives and 0/4 control activations after control cleanup. One iteration recovered both the unused constructor and destroyed Inline cases. All six ckeditor5@49.3.2 bundles in the browser recipes retain the Editor class with enableReadOnlyMode, disableReadOnlyMode, initPlugins, getData and setData together. Generic data accessors or isolated method names could belong to other editors. The same shape matched the browser ESM and UMD files in the published ckeditor5@44.3.0 package.

Final replay gave 6/6 and 0/4. Mounted Quill, Lexical and Tiptap stayed clear for CKEditor. Bundle evidence alone yields Likely and says nothing about a live editor. Older releases without read-only locks, property mangling or class lowering may remove this evidence. Delivery without the script body remains a separate gap.

## Package CDN review, 27 December 2026

Started at 06:35 UTC from `4276ca5`. The frozen development cases retained 6/6 positives and 0/4 control activations. Final coverage including additional cases was 8/8 with the same controls.

The ckeditor5 49.3.2 browser and module distributions expose exact SDK and editor stylesheet paths. Generic published content and content-only styles are insufficient. Restored the removed stylesheet recipe as presence evidence. Chromium retained the link request after tag removal. The unpkg browser module declaration and timing each yield Likely without a live editor.

## Publisher and stylesheet declarations, 27 December 2026

Started 17:35 UTC at `e0252b9`. One iteration retained 8/8 fixed positives and 0/4 control matches. With added examples the result was 13/13 and 0/4. The disclosed [CDN examples](../../../../tests/validation/fresh/cdn.json) served as regressions.

Exact versioned cdn.ckeditor.com paths identify the CKEditor 5 module, UMD bundle, Classic build and editor stylesheet. Generic ck-content markup remains insufficient. Synthetic timing entries for the removed Classic script, UMD script and stylesheet matched on the same keys as declarations. Checked 36.0.0 and 44.3.0 paths alongside the disclosed 49.3.2 declarations. This does not cover every legacy editor layout. A URL alone yields Likely and cannot establish a successful load or initialization.
