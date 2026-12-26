# WPForms

Development started 2026-12-26 at 06:55 UTC on `fc173a1`. The ID was absent from the catalog. The script-only draft detected 3/4 positives with 0/7 control matches. Adding the generated form selector recovered the rendered form. The four fixed positives and one added markup fixture passed. All ten controls stayed unmatched.

WPForms Lite 2.0.6 ships `assets/js/frontend/wpforms.min.js`. Lite 1.8.2.2 ships both forms of `assets/js/wpforms{,.min}.js`. The 2.0.6 tagged frontend can construct a debug URL, but the publisher archive contains only the minified modern core file. Both releases generate a `.wpforms-form` with the `wpforms-form-` ID prefix, `data-formid` and hidden `wpforms[id]`. The selector uses those form-level fields because container styling is configurable. A wrapper, generic email field, arbitrary matching basename, and inline script comment are insufficient. Contact Form 7 markup and its core loader are sibling controls.

- [Lite 2.0.6 release archive](https://downloads.wordpress.org/plugin/wpforms-lite.2.0.6.zip)
- [Lite 1.8.2.2 release archive](https://downloads.wordpress.org/plugin/wpforms-lite.1.8.2.2.zip)

Offline Chromium renders original source-shaped markup and observes the `script` initiator after delayed local interception and element removal for each verified release path. The intercept serves a no-op stub. The catalog timing fixture models that observation. These cases exercise common renderer fields independent of theme CSS. The Modern and Classic themes were reviewed in source, without a WordPress install rendering both themes. No form was submitted.

A Lite asset observation identifies the path convention. Pro-only paths were unavailable for independent verification and were omitted. Bundled or renamed scripts, a filtered form and supplemental assets alone can leave the page unmatched. Saved markup can retain the form pattern. From the repository root, run `vp run evaluate wpforms --draft PATH --render` and `vp run catalog PATH`.

## Hidden input recheck, 2026-12-26

Started at 07:04 UTC on `fc173a1`. Two source-shaped stripped forms reproduced missing DOM coverage, for 5/7 positives and 0/14 control matches. Lite 1.8.2.2 and 2.0.6 emit `wpforms-` container IDs, `wpforms-form-` form IDs, `data-formid` and namespaced input names under the Classic field container. Modern inherits the field container from Classic. Full styling and AJAX classes can vary. Confirmation markup depends on form state and is insufficient on its own. The fallback uses the wrapper, form metadata and generated field namespace. Sibling markup, branding, and near-complete forms with a generic input name or field container stayed clear.

One rule iteration retained all 15 frozen outcomes and matched all three added positives, including a dynamic Chromium fixture, with no matches on four added controls. The new examples are original markup derived from the release renderers. The fallback misses forms that remove the generated field namespace or renderer wrapper. CSS selectors check the ID prefix shapes and data attribute presence without comparing their numeric values. Static copies can match. No WordPress instance was required for the replay.
