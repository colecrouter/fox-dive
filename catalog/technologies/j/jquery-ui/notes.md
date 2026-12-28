# jQuery UI

Development started at 06:56 UTC on 2026-12-26 at `fc173a1`. The checkout had no entry. The frozen WordPress-core rule matched 2/5 positives and 0/8 controls. One iteration recovered all three fixed misses from missing rules and retained all control results. The added cases matched 3/3 positives and 0/4 controls. The final static and timing replay matched 8/8 positives and 0/12 controls.

WordPress 7.0 ships split jQuery UI 1.13.3, while the live developer manifest lists the same split path for 1.14.2. The draft covers the WordPress core script's exact minified and debug endings, including when installed under a subdirectory or when a CDN preserves the namespace. It also covers the publisher's 1.14.2 and Google's legacy 1.12.1 full browser assets at their versioned paths. A URL or timing record describes a distribution convention. It cannot establish that the library executed or a widget mounted.

- [WordPress script manifest](https://developer.wordpress.org/reference/functions/wp_default_scripts/)
- [WordPress 7.0 split core](https://github.com/WordPress/WordPress/blob/7.0/wp-includes/js/jquery/ui/core.js)
- [WordPress 7.0 split datepicker](https://github.com/WordPress/WordPress/blob/7.0/wp-includes/js/jquery/ui/datepicker.js)
- [jQuery UI release downloads](https://jqueryui.com/download/)
- [Google Hosted Libraries](https://developers.google.com/speed/libraries#jquery-ui)
- [Datepicker methods](https://api.jqueryui.com/datepicker/#method-show)
- [Dialog methods](https://api.jqueryui.com/dialog/)

In Chromium 161, local fulfillment of the original files matched 9/9 positives and 0/6 controls with external network access blocked. The removed WordPress and Google scripts left `script` Resource Timing entries. Fetching the same Google file as data stayed clear. Opening a 1.12.1 datepicker and initializing a 1.14.2 dialog under renamed files, then calling `jQuery.noConflict(true)`, produced independent markup matches. The live widget factory plus `jQuery.ui.version` detected the full renamed 1.14.2 build without mounting a widget. jQuery 3.7.1 with Migrate 3.5.2 or Touch Punch 0.2.3, theme CSS alone, an empty styled picker, and a version-only stub did not match. Bare `ui-*` classes and theme asset paths are shared or can persist without executable widgets.

The entry has original reduced markup, scoring fixtures, and synthetic timing inputs. The replay used pinned third-party files locally, separate from the fixtures. To reproduce, load the cited scripts over jQuery 3.7.1 on a local page, initialize a datepicker with `.datepicker().datepicker('show')` or a dialog with `.dialog()`, and inspect the resulting markup and own runtime descriptors. Remove a loaded script and check `performance.getEntriesByType('resource')`. Run `vp run evaluate jquery-ui --draft PATH` and `vp run catalog PATH` from the repository root.

Saved widget markup can retain the signal. A closed picker without a recognizable runtime or script path and a private modular build without the sampled widgets can remain unmatched.

## npm browser distribution follow-up

Independent review reported missing `jquery-ui-dist` CDN paths. The completed draft was frozen at 8/8 positives and 0/12 controls. Five added development cases exposed the missing rule. One resource-only iteration preserved those fixed results and matched all five added cases with 0/4 added control matches. The resulting focused evaluation matched 13/13 positives and 0/16 controls. The disclosed misses are development cases.

Both top-level browser filenames, `jquery-ui.js` and `jquery-ui.min.js`, matched the 1.12.1 and 1.13.3 npm tarballs byte for byte on both CDNs. Offline Chromium replay matched all five added asset scenarios and 0/3 controls. After calling `jQuery.noConflict(true)`, the browser files matched through declarations or a retained script timing entry. The genuine vendored `external/jquery/jquery.js` in the same npm package, separate Touch Punch package, and a data fetch for the real browser script stayed clear.

- [jQuery UI distribution 1.13.3 archive](https://registry.npmjs.org/jquery-ui-dist/-/jquery-ui-dist-1.13.3.tgz)
- [jQuery UI distribution 1.12.1 archive](https://registry.npmjs.org/jquery-ui-dist/-/jquery-ui-dist-1.12.1.tgz)
- [jsDelivr 1.13.3 browser script](https://cdn.jsdelivr.net/npm/jquery-ui-dist@1.13.3/jquery-ui.min.js)
- [unpkg 1.12.1 browser script](https://unpkg.com/jquery-ui-dist@1.12.1/jquery-ui.js)

## Confidence review, 27 December 2026

At 03:25 UTC the `4990e1b` development freeze matched 13/13 positives and 0/16 controls. One iteration retained every outcome. Confirmed targets changed from 0 to 0. Identifying evidence now includes `jqueryUiVersion + jqueryUiWidgetFactory`. Chromium with jQuery UI 1.13.3 over jQuery 3.7.1 exposed both widget factory and UI version. jQuery alone exposed neither.

## Chromium development comparison, 28 December 2026

At 05:36 UTC on `981d491`, the freeze matched 13/13 positives and 0/7 controls. All fixed outcomes held. The added cases matched 1/1 positives and 0/1 controls.

The host exposes jQuery 3.7.1 before loading jQuery UI 1.14.1 version, widget and progressbar modules in order. The widget reaches 40 percent without a datepicker or dialog. Only this page had both the version string and factory, giving a Confirmed finding. jQuery alone updates a native progress bar to the same value. Both pages independently identified jQuery. A first draft using top-level await could not build in the renderer’s IIFE format. The retained case loads the modules synchronously.
