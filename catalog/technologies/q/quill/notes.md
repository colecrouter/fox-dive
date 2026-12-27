# Quill

Checked 2026-12-20. [Upstream release artifact](https://cdn.jsdelivr.net/npm/quill@2.0.3/dist/quill.core.css) identifies the class or element vocabulary. Read-only Quill instances may set contenteditable to false. Static HTML exports without the attribute are skipped.

Popup icon fallback. Check redistribution of the Quill editor favicon. Neither pinned pack contains a Quill editor mark. [Review source](https://quilljs.com/assets/images/favicon.ico).

## Development trial

Started 2026-12-20 23:10 UTC with 2/4 positives and 0/4 false positives. One iteration with Chromium reached 3/4 fixed positives and 0/4 fixed false positives. Added 4/4 positives and 0/8 false positives. No regressions, control signals, secondary findings or new failures. These are development cases only.

The [quickstart](https://quilljs.com/docs/quickstart) pairs the script with Snow CSS. Chromium mounted the read-only Bubble variant of 2.0.3, and a separate Snow stylesheet fixture covers 1.3.7. The CDN rule covers full and core scripts plus the core and theme styles. A theme alone establishes a Quill asset reference even if used only to display exported prose. An isolated ql-editor class remains insufficient.

A missing CDN rule accounted for the script miss. The remaining legacy-positive-2 is ambiguous attribution. Text matching new Quill also catches comments and cannot resolve a local constructor. Reliable recovery needs binding-aware analysis or an observed mount.

Package CDN checks restrict jsDelivr and unpkg to listed files. Synthetic timing covers a removed loader and rejects a fetch, a lookalike hostname and an example file. Neither declared URLs nor timing prove successful execution. Evicted requests, renamed bundles without a visible editor and shadow roots can escape detection. See research.json for runtime, stylesheet and bundle limitations.
