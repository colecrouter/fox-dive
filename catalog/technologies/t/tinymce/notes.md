# TinyMCE

Development started at 06:56 UTC on 2026-12-26 at `fc173a1`. The checkout had no entry. The frozen jsDelivr rule matched 2/5 positives and 0/8 controls. One iteration recovered the three fixed misses from missing WordPress and editor markup rules. The added cases matched 2/2 positives and 0/5 controls. The final static and timing replay matched 7/7 positives and 0/13 controls.

The draft recognizes the exact npm browser files on jsDelivr and unpkg and the minified TinyMCE script under WordPress' core namespace. The served TinyMCE version in WordPress 7.0 was 4.9.11. Exact resources identify a path convention without requiring editor initialization. The edit-surface rules require the generated shell and iframe classes for 8.9.0 and the older shell, edit area and frame ID ending for 4.9.11. The runtime rule requires own `tinymce.init` and `tinymce.Editor` functions. These APIs exist before any editor mounts, including when inline chrome remains hidden.

- [TinyMCE setup documentation](https://www.tiny.cloud/docs/tinymce/latest/basic-setup/)
- [Inline editor documentation](https://www.tiny.cloud/docs/tinymce/latest/inline-editor-options/)
- [TinyMCE 8.9.0 package](https://www.npmjs.com/package/tinymce/v/8.9.0)
- [TinyMCE 4.9.11 package](https://www.npmjs.com/package/tinymce/v/4.9.11)
- [WordPress 7.0 TinyMCE browser file](https://github.com/WordPress/WordPress/blob/7.0/wp-includes/js/tinymce/tinymce.min.js)

Offline Chromium 161 matched 8/8 positives and 0/4 controls with external networking blocked. Real local fulfillment preserved the script initiator after removal of the 8.9.0 jsDelivr loader and WordPress 4.9.11 loader. Loading the 8.9.0 file as data stayed clear. Mounting a renamed build in iframe mode and dropping the primary global isolated each markup route. Inline 8.9.0 matched before and after focus through the API pair. Inline 4.9.11 supplied the same pair. A real CKEditor 4.22.1 iframe, Quill 2.0.3, exported TinyMCE-style content with an `init` shim, and static checks for plain textareas and auxiliary plugins remained clear. Unscoped content classes and skin CSS can be carried independently of the editor.

The entry keeps original reduced markup, scoring fixtures, and synthetic timing inputs. To reproduce the real replay, run each pinned package on a local page using `tinymce.init({ selector: '#draft' })` and the supplied package theme, selecting either a textarea or an element with `inline: true`. For 8.9.0 choose the distribution's GPL configuration for local testing. Inspect the renderer after initialization and Resource Timing after script removal. Run `vp run evaluate tinymce --draft PATH` and `vp run catalog PATH` from the repository root.

Only npm and the verified WordPress script path are covered for asset-only evidence. Tiny Cloud and unverified legacy paths are outside the allowlist. A renamed build with private runtime and only inline editing can remain undetected. Saved editor chrome can retain the markup signal.

## Confidence review, 27 December 2026

At 03:25 UTC the `4990e1b` development freeze matched 7/7 positives and 0/13 controls. One iteration retained every outcome. Confirmed targets changed from 0 to 0. Identifying evidence now includes `tinyMceInit + tinyMceEditorConstructor`. Chromium with TinyMCE 8.9.0 exposed both init and Editor. Retain the pair so a single callback is insufficient.

## Chromium development comparison, 28 December 2026

At 05:37 UTC on `981d491`, the freeze matched 7/7 positives and 0/7 controls. All fixed outcomes held. The added cases matched 1/1 positives and 0/1 controls.

The local TinyMCE 7.9.1 distribution initializes an inline editor with its bundled DOM model, Silver theme and icons. After initialization the editor sets a paragraph without an iframe. The two own API functions gave a Confirmed finding. TinyMCE embeds DOMPurify 3.2.4, explaining its secondary finding. The Quill 2.0.3 control identified Quill and its eventemitter3 and Lodash dependencies. Generic editable markup could belong to either editor. The global diff hit its traversal limit, while both exact runtime probes succeeded.
