# Contact Form 7

Development started 2026-12-26 at 06:55 UTC on `fc173a1`. The ID was absent from the catalog. The script-only draft detected 3/4 positives with 0/7 control matches. Adding the generated form selector recovered the rendered form. The four fixed positives and one added markup fixture passed. All ten controls stayed unmatched.

The published controllers enqueue `includes/js/index.js` in 6.2.6 and `includes/js/scripts.js` in 5.3.2. Both releases render a `.wpcf7` wrapper, direct `form.wpcf7-form` and hidden `_wpcf7` input. The rule covers a namespaced script path or this scoped form markup. Generic form classes, a bare asset basename, script comments and the Flamingo 2.5 admin asset alone carry insufficient evidence. A WPForms form is a sibling control.

- [6.2.6 release archive](https://downloads.wordpress.org/plugin/contact-form-7.6.2.6.zip)
- [5.3.2 release archive](https://downloads.wordpress.org/plugin/contact-form-7.5.3.2.zip)
- [Flamingo 2.5 release archive](https://downloads.wordpress.org/plugin/flamingo.2.5.zip)
- [Selective script loading](https://contactform7.com/loading-javascript-and-stylesheet-only-when-it-is-necessary/)

The rendered recipe inserts original, source-shaped form markup with a synthetic ID. In offline Chromium replay, delay insertion of either verified asset URL, fulfill it with a no-op script, then remove the element on load. Resource Timing retains a script entry despite the absent declaration. The catalog timing fixture models that observation. No submission or live WordPress runtime was exercised.

Script observations indicate the loader path. Custom plugin-directory names or fully rebundled assets can hide it. When selective loading and customized markup both remove the covered markers, the page remains unmatched. A static copy can retain the form pattern. From the repository root, run `vp run evaluate contact-form-7 --draft PATH --render` and `vp run catalog PATH`.

## Hidden input recheck, 2026-12-26

Started at 07:04 UTC on `fc173a1`. Two source-shaped stripped forms reproduced missing DOM coverage, for 5/7 positives and 0/14 control matches. Both 5.3.2 and 6.2.6 emit an ID on the `.wpcf7` wrapper, a POST action with that unit fragment, form status data and a direct response output element. The actual form ID is optional, the modern wrapper's `data-wpcf7-id` is absent in 5.3.2 and generated field wrappers differ between releases. The fallback uses the shared structure and leaves the original hidden field rule in place. Labels alone, sibling markup and near-complete forms missing either the action fragment or response element stayed clear.

One rule iteration retained all 15 frozen outcomes and matched all three added positives, including a dynamic Chromium fixture, with no matches on four added controls. The new examples are original markup derived from the release renderers. Customized output can remove the action or response marker. CSS selectors check the ID and action prefix shapes independently, so copied markup can still match. No WordPress instance was required for the replay.
