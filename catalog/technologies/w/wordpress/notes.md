# WordPress

The generator meta tag names WordPress. Linked resource in the WordPress core directory. Linked resource in the WordPress content directory. Observed on the public page. Stripped metadata can hide the generator. Exported pages can retain these markers after moving hosts.

Evidence checked 2026-12-20 against [source 1](https://wordpress.org). Fixtures are original minimal examples.

[Candidate favicon](https://s.w.org/favicon.ico?2) from the publisher or parent brand. No artwork included. Review usage rights before distribution.

## Development review, 2026-12-20

Started 16:37:53 CST with 3/4 positives and 0/5 false positives. The lone miss was a missing rule for a theme stylesheet without a generator. The [Theme Handbook](https://developer.wordpress.org/themes/core-concepts/main-stylesheet/) documents the theme directory and style.css, and [WP_Styles](https://developer.wordpress.org/reference/classes/wp_styles/do_item/) emits handle-based IDs. A root-relative theme stylesheet with the handle suffix independently supports probable attribution. A generic wp-content asset alone could be an embedded widget. The existing content path adds no independent corroboration for that link.

Iteration 1 covered 6/6 positives with 0/8 false positives and no secondary findings. Stopped at development coverage. Cases include generators from 6.5 and 6.7.2, a bare generator, core plus content assets, and versioned and unversioned theme stylesheets. The theme selector deliberately anchors the directory to avoid query-only references. Absolute or relocated theme URLs, stripped handles and headless sites can still be missed. Static exports may preserve the entire link. No live backend verified.

Focused fixtures passed by 16:39:10 CST during the shared three-entry run (77 seconds elapsed). Counts include development regressions and author cases only.

## Phase 5.7

Started 2026-12-21 23:06 UTC. Frozen baseline matched 6/6 positives and 0/8 controls. WordPress uses PHP at the publishing layer. A static export may preserve WordPress markers with no PHP server. Mention the language in the description and keep runtime inference separate.

One development pass retained 6/6 positives with 0/8 control activations. No secondary findings.

## Popup icon

[Font Awesome Free 7.3.1](https://github.com/FortAwesome/Font-Awesome/blob/7.3.1/svgs/brands/wordpress-simple.svg), © 2026 Fonticons, Inc. The path is unchanged. The fill is recolored for the light popup. [CC BY 4.0 attribution](../../../../apps/extension/public/ICON-CREDITS.txt) ships with the extension.
