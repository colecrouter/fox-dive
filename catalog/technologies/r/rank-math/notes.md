# Rank Math

## Evidence

- The 1.0.250 and 1.0.285 schema presenters label compact and pretty JSON-LD with `rank-math-schema` or `rank-math-schema-pro`. The class identifies the markup across schema payloads and locale settings. [WordPress registry](https://wordpress.org/plugins/seo-by-rank-math/) · [1.0.250 presenter](https://plugins.svn.wordpress.org/seo-by-rank-math/tags/1.0.250/includes/modules/schema/class-jsonld.php) · [1.0.285 presenter](https://plugins.svn.wordpress.org/seo-by-rank-math/tags/1.0.285/includes/modules/schema/class-jsonld.php) · [Output options](https://rankmath.com/kb/how-to-view-the-unminified-schema-markup/)
- The probe requires the English opening comment with a release-verified URL and the exact later closing comment. Version 1.0.0 used a MyThemeShop product URL, 1.0.56 used the short Rank Math URL, and 1.0.250 and 1.0.285 used the current domain. The latter releases also define PRO openers. Both comments are translatable and white labeling can suppress either the pair or its closing comment. [1.0.0 package](https://downloads.wordpress.org/plugin/seo-by-rank-math.1.0.0.zip) · [1.0.56 package](https://downloads.wordpress.org/plugin/seo-by-rank-math.1.0.56.zip) · [1.0.250 head](https://plugins.svn.wordpress.org/seo-by-rank-math/tags/1.0.250/includes/frontend/class-head.php) · [1.0.285 head](https://plugins.svn.wordpress.org/seo-by-rank-math/tags/1.0.285/includes/frontend/class-head.php)
- An offline Chromium replay used WordPress 7.0, PHP 8.1, an English post and the plugin's Skip Registration setting. Versions 1.0.250 and 1.0.285 kept the comment pair when JSON-LD was suppressed. Version 1.0.285 kept classed JSON-LD with white labeling and supported pretty output. Version 1.0.56 emitted its short URL pair and 1.0.0 emitted its MyThemeShop pair with unclassed JSON-LD. Core alone emitted neither marker. No product-specific requests appeared. An inline `rankMath` property observed in 1.0.0 was absent on the modern posts and core control. The PRO variants are source-backed. [Schema settings](https://rankmath.com/kb/removing-schema/)

Both checks are distinctive. Generic JSON-LD fields, Open Graph tags, copied content blocks and an isolated closing comment were rejected as ambiguous. The comment probe ignores nested examples and script text. Its document-level scan still accepts exact pairs copied into top-level comments. Translated pairs, comment removal, white labeling and schema suppression can leave no finding when the class is absent. A finding describes document output, which can persist in a static copy. The draft matched all 9 captures for this plugin and rejected the core and sibling-plugin captures.

## Development checks

Follow-up started at 07:05 UTC on 2026-12-26 at `fc173a1dfd0428b7bd09b0d9ad0cc2575983982f`. The catalog returned an unknown ID before inclusion. The original draft scored 3/3 positives and 0/3 false positives. One iteration retained all six fixed cases and found 5/5 added positives with 0/7 added false positives. Focused evaluation and catalog checks finished at 8/8 positives and 0/10 false positives, with no control activations or misses. The frozen positives changed from Confirmed to Probable. One new synthetic positive also matched Open Graph, as expected from its metadata. The fixture HTML is synthetic.

Run `vp run evaluate rank-math` and `vp run catalog rank-math` after inclusion. For an isolated draft, pass `--draft` with the directory to evaluation, use `--freeze` with a separate snapshot before changes and use `--compare` with that snapshot after changes. Pass the draft directory to catalog inspection.

## Combined catalog check

An empty schema script can survive as a placeholder. Both free and Pro class names now require script content. The selector checks for a child node without validating the JSON.

The December 26, 2026 comparison against the 07:28 UTC freeze retained 8/8 positives with no matches on 10 fixed controls. Both added controls stayed clear.
