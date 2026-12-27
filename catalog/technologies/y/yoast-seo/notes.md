# Yoast SEO

## Evidence

- The 29.1 and 14.0 packages label the JSON-LD script `yoast-schema-graph`. Version 11.0 introduced the connected graph and used the same class alongside an additional class. [WordPress registry](https://wordpress.org/plugins/wordpress-seo/) · [29.1 presenter](https://plugins.svn.wordpress.org/wordpress-seo/tags/29.1/src/presenters/schema-presenter.php) · [14.0 package](https://downloads.wordpress.org/plugin/wordpress-seo.14.0.zip) · [11.0 package](https://downloads.wordpress.org/plugin/wordpress-seo.11.0.zip)
- The 1.4.15 and 2.0 sources use the older Yoast WordPress SEO name in both comments. The 10.0, 14.0 and 29.1 releases use the shorter name. The 2.0 and 10.0 packages also define the corresponding Premium names. Version and URL text changed between releases, so the probe checks the edition-specific opening and subsequent matching closing comment. [1.4.15 frontend](https://github.com/Yoast/wordpress-seo/blob/1.4.15/frontend/class-frontend.php) · [2.0 package](https://downloads.wordpress.org/plugin/wordpress-seo.2.0.zip) · [10.0 package](https://downloads.wordpress.org/plugin/wordpress-seo.10.0.zip) · [29.1 opening presenter](https://plugins.svn.wordpress.org/wordpress-seo/tags/29.1/src/presenters/debug/marker-open-presenter.php) · [29.1 closing presenter](https://plugins.svn.wordpress.org/wordpress-seo/tags/29.1/src/presenters/debug/marker-close-presenter.php)
- In an offline Chromium replay of WordPress 7.0 with PHP 8.1, Yoast 29.1 produced both markers by default, only the comments with `wpseo_json_ld_output` returning false, and only the classed graph with `wpseo_debug_markers` returning false. Yoast 10.0 produced the pair with unclassed JSON-LD and 2.0 produced the legacy pair without JSON-LD. A core-only English post had neither marker. No Yoast-specific request or window property appeared in these pages. The old Premium shapes and 1.4.15 draw on release source. The 14.0 browser replay returned an error for a missing indexable table, so that version is also source-backed. [Schema filter](https://developer.yoast.com/features/schema/api/#to-disable-schema-entirely-on-the-frontend)

Both checks are distinctive. Generic JSON-LD, Open Graph metadata and broad plugin paths have other producers or can persist independently of this output. The comment probe ignores text embedded in scripts or nested examples. It scans direct comment children of the document, html, head and body in document order, so an exact pair copied at one of those levels can still match. Optimizers and filters that remove both signals leave no finding. The evidence describes document output and cannot establish current plugin execution or version. The draft matched all 5 captures for this plugin and rejected the core and sibling-plugin captures.

## Development checks

Follow-up started at 07:05 UTC on 2026-12-26 at `fc173a1dfd0428b7bd09b0d9ad0cc2575983982f`. The catalog returned an unknown ID before inclusion. The original draft scored 3/3 positives and 0/3 false positives. The paired-comment iteration retained all six fixed cases, and adding the 1.4.15 source pattern brought the added cases to 6/6 positives and 0/7 false positives. Focused evaluation and catalog checks finished at 9/9 positives and 0/10 false positives. There were no control activations, misses or secondary findings. The three original positives changed from Confirmed to Probable. The fixture HTML is synthetic.

Run `vp run evaluate yoast-seo` and `vp run catalog yoast-seo` after inclusion. For an isolated draft, pass `--draft` with the directory to evaluation, use `--freeze` with a separate snapshot before changes and use `--compare` with that snapshot after changes. Pass the draft directory to catalog inspection.

## Combined catalog check

A schema script with no content is too weak. The selector checks for a child node and does not validate the linked data.

The December 26, 2026 comparison against the 07:28 UTC freeze retained 9/9 positives with no matches on 10 fixed controls. The added control stayed clear.

## Popup icon

[Source artwork](https://yoast.com/app/uploads/2026/11/yoast_logos.zip) from Yoast. [Referential icon use](https://yoast.com/about-us/brand-resource-center/). Rendered yoast_logos/Products/free/free_icon.png at 40 px with proportions and colors preserved. See the [packaged credits](../../../../apps/extension/public/ICON-CREDITS.txt).
