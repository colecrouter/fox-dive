# ProseMirror

Research started 2026-12-26 06:35 UTC. The installed catalog did not have this ID. Its initial `vp run evaluate prosemirror` returned Unknown id, so there are no installed-catalog counts. The finding covers a mounted ProseMirror view, including a view mounted by Tiptap. Read-only views are part of that scope. [ProseMirror guide](https://prosemirror.net/docs/guide/), [view description implementation](https://github.com/ProseMirror/prosemirror-view/blob/master/src/viewdesc.ts), [Tiptap architecture](https://tiptap.dev/docs/editor/core-concepts/prosemirror)

## Local observations

| Usage | Evidence |
| --- | --- |
| Direct view 1.45.0 with initialized schema and state | The generated root has `ProseMirror`, `contenteditable="true"` and own `pmViewDesc` of type object. A rendered paragraph also owns the property. |
| Direct view 1.25.0 attached to an existing node | The existing mount gained `ProseMirror` and an own view-description object, even with an application class and `contenteditable="false"`. |
| Tiptap 3.35.3 with StarterKit and application classes | The generated editor root has the same view binding and `tiptap ProseMirror writing-area`. Exporting HTML from an unmounted Tiptap instance yielded only document markup. |
| ProseMirror state only | Creating a schema and state without constructing a view left the document without the binding. |
| Destroyed direct view with its mount retained | The generated class and editing attribute disappeared. The own property remained, with value `undefined`. |
| Lexical 0.54.0, Quill 2.0.3, CKEditor 5 (49.3.2) | Mounted neighbors generated their own editor markup and no ProseMirror binding. |

The name-only runtime check treated the destroyed direct view as live. The draft combines that check with the generated root selector at Probable. The exact selector avoids generic editable elements, static copies and an HTML attribute spelled `pmViewDesc`. Class names such as `tiptap` would limit coverage to one wrapper. A style or module URL can establish delivery without construction of an editor. The local browser observed the official stylesheet path with initiator `link` after the link element was removed. Both observations were insufficient for a mounted-view finding.

The current runtime collector checks own names on sampled elements and the DOM selector runs separately. A simultaneous copied editor root and stale own binding can satisfy the two checks on different nodes. Named mount points, the first 400 elements and at most 100 later elements are sampled. A small view in a sparsely sampled area can be missed. These are acquisition and attribution limits of the current collector. It cannot require a nonempty data value on the matched root.

The Chromium recipes bundle the pinned npm releases. Requests were intercepted and restricted to fixture assets. The timing control used the published stylesheet path and a real browser request after tag removal.


## Development replay

The binding-only freeze scored 3/3 positive mounts and 1/11 false positives. The single refinement kept all three at Probable and cleared the destroyed retained mount. The fixed set ended at 3/3 positives, 0/11 false positives and zero regressions. The false positive was a rule deficiency caused by matching the stale own property. Secondary findings were Quill on the mounted Quill control and jsDelivr on distribution observations. The focused boolean fixtures passed for both present signals and for each signal alone.

## Collection cost

CKEditor and ProseMirror together add 273 bytes to the compiled collection plan, two DOM selectors and two exact own-name checks to the existing runtime sample. A warmed Chromium 161.0.8219.4 microbenchmark on 104, 2,004 and 10,004 mostly empty elements observed median paired runtime deltas of +0.025, +0.100 and +0.025 ms per call, respectively. Full document-collector timings were noisy and moved in both directions. This measurement does not include extension injection or page acquisition.

## Popup icon

[Simple Icons 16.41.0](https://github.com/simple-icons/simple-icons/blob/16.41.0/icons/prosemirror.svg) adapted the [ProseMirror logo](https://github.com/ProseMirror/prosemirror/blob/e30c5109570a6c05abab853c29920eb614dd8e35/assets/prosemirror_light.svg), MIT, copyright 2015–2017 Marijn Haverbeke and others. The owl matches [the project logo added by its author](https://github.com/ProseMirror/prosemirror/commit/bd7766a7568da1ba04777602a7a97d1cb3793abd). The SVGO importer retained the source path. The packaged credits contain the full [upstream MIT notice](https://github.com/ProseMirror/prosemirror/blob/e30c5109570a6c05abab853c29920eb614dd8e35/LICENSE).

## Confidence review, 27 December 2026

At 03:24 UTC the `4990e1b` development freeze matched 3/3 positives and 0/11 controls. One iteration retained every outcome. Confirmed targets changed from 0 to 3. Identifying evidence now includes `prosemirrorViewDesc + prosemirrorEditorSurface`. The [browser audit](../../../../docs/research/confidence-calibration.md#first-review-batch) exercised this evidence. Preserve the existing minimum requirements.

## Presence after teardown, 27 December 2026

The second iteration against the same freeze activated one previous browser control. The own pmViewDesc property survives on a retained mount with an undefined value. The name yields Likely while the editable surface with the name yields Confirmed. Copied markup and generic editable roots alone remain insufficient.

Retained the original inputs and updated three browser expectations. The unmounted Tiptap bundle includes ProseMirror code. The state-only recipe constructs EditorState without a view. Neither supplies a runtime view binding. Both remain misses without reviewed bundle attribution. Current development results are 4/6 positives and 0/8 controls. Review the separate delivery-only cases with CDN coverage.

## Bundle presence, 27 December 2026, 04:43 UTC

Froze 4/6 positives and 0/4 control activations after control cleanup. The first iteration recovered both Tiptap export and state-only usage. EditorState groups filterTransaction, applyTransaction, applyInner and reconfigure on one class. Plugin callbacks can also define filterTransaction, so an isolated name is insufficient.

The ESM builds of prosemirror-state@1.4.2 and 1.4.4 matched while both CommonJS builds missed. The second iteration recognized those same methods as function values in one instance descriptor array in the lowered class helper call. Both releases matched in both formats before and after esbuild minification. Both iterations scored 6/6 and 0/4. Mounted Quill, Lexical and CKEditor stayed clear for ProseMirror.

This identifies the state component even inside a wrapper. Model-only code, renamed methods, other prototype transformations or absent script bodies can still leave no evidence.

## Package CDN review, 27 December 2026

Started at 06:35 UTC from `4276ca5`. The frozen development cases retained 6/6 positives and 0/4 control activations. Final coverage including additional cases was 9/9 with the same controls.

Checked prosemirror-view 1.45.0 and prosemirror-state 1.4.4. Exact module paths and the view stylesheet identify a component even when no view mounts. Generic editable markup cannot establish this. Restored the removed stylesheet recipe as presence evidence. Chromium retained the link request after tag removal. A jsDelivr ESM declaration and a synthetic unpkg state request also matched at Likely.
