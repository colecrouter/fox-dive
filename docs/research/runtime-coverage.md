# Runtime development comparisons

Started 28 December 2026 at 05:31 UTC on 981d491. Existing cases were frozen per ID in isolated directories before the first change. Inferno and petite-vue had trusted browser inputs in their freezes. Follow-through began at 05:39 UTC. All 19 runs used the development split. These are correlated author observations. No detector, engine, validation threshold or independent input was edited for this work. These comparisons use the original runtime checks. The [Riot follow-up](../../catalog/technologies/r/riot/notes.md#acquisition-follow-up-on-28-december-2026) separately recovers the original src miss.

## Results

All 148/152 previous positive matches and 0/80 false positives held. All 21 added positive cases matched and 0/19 added controls produced false positives. The 16 regular entries contributed 17/17 and 0/16, including one localized WooCommerce declaration. The other three experiments contributed 4/4 and 0/3 in isolation. Each target activated at least one runtime key. The focused fixture counts below include boolean cases, while the evaluation totals exclude them.

| ID | Frozen hits | Fixed control hits | Added hits | Added control hits | Focused fixtures +/− | Delivery |
|---|---|---|---|---|---|---|
| aurelia | 7/7 | 0/3 | 1/1 | 0/1 | 6/3 | Locked install |
| backbone | 5/5 | 0/3 | 1/1 | 0/1 | 4/3 | Locked install |
| elementor | 9/9 | 0/2 | 1/1 | 0/1 | 6/1 | Isolated |
| inferno | 3/4 | 0/2 | 1/1 | 0/1 | 3/2 | Locked install |
| intercooler | 9/9 | 0/3 | 1/1 | 0/1 | 8/3 | Locked install |
| jquery | 15/15 | 0/5 | 1/1 | 0/1 | 11/4 | Locked install |
| jquery-ui | 13/13 | 0/7 | 1/1 | 0/1 | 11/6 | Locked install |
| knockout | 5/5 | 0/3 | 2/2 | 0/1 | 4/3 | Locked install |
| matomo | 6/6 | 0/8 | 2/2 | 0/1 | 5/3 | Isolated |
| mithril | 5/5 | 0/3 | 1/1 | 0/1 | 4/3 | Locked install |
| mixpanel | 19/19 | 0/8 | 1/1 | 0/1 | 7/1 | Locked install |
| petite-vue | 4/5 | 0/3 | 1/1 | 0/1 | 4/3 | Locked install |
| posthog | 13/13 | 0/6 | 1/1 | 0/1 | 4/3 | Locked install |
| riot | 6/7 | 0/3 | 1/1 | 0/1 | 5/3 | Locked install |
| slick-carousel | 5/5 | 0/3 | 1/1 | 0/1 | 4/3 | Locked install |
| sproutcore | 1/1 | 0/2 | 1/1 | 0/1 | 2/2 | Isolated |
| stimulus | 7/7 | 0/3 | 1/1 | 0/1 | 6/3 | Locked install |
| tinymce | 7/7 | 0/7 | 1/1 | 0/1 | 6/7 | Locked install |
| woocommerce | 9/10 | 0/6 | 1/1 | 0/1 | 6/5 | Declaration |

## Interpretation

The [runtime source review](runtime-source-review.md) traces the full selection beyond these 19 assignments. It separates applications, exposed exports, script-only tests and properties supplied by the test itself. It gives a next comparison for every entry whose runtime checks fired only without a bundle.

- The regular renderer has 16 entries with 35 scenarios, including the two existing private-renderer misses. The recipes expose unmodified exports explicitly where browser globals would otherwise be private. The host wrappers establish descriptor compatibility under this distribution. They do not establish that arbitrary module imports expose these globals.
- The four fixed misses in these draft comparisons were private Inferno and petite-vue after mounting (no surviving page or JavaScript evidence), WooCommerce custom Store API timing (ambiguous attribution), and Riot’s src-only external declaration under the original DOM selector (unsupported acquisition). No fixed regression or new failure occurred.
- PostHog’s Mixpanel alias control activated the shared loaded flag. Mixpanel’s PostHog alias control activated loaded, persistence and people. Neither complete combination fired. The existing Slick shared-markup control still activates one supporting DOM check. The other product remained visible on each alias control.
- jQuery and Underscore alone did not identify Backbone. jQuery-only controls did not identify jQuery UI, Intercooler, Slick, Elementor or SproutCore. The jQuery, Vue, Preact, Quill and analytics sibling findings have matching imported dependencies. Quill imports eventemitter3 and lodash-es. TinyMCE embeds DOMPurify 3.2.4. Elementor embeds core-js. Existing CDN and framework secondary findings correspond to declared services and sibling fixtures. The entry notes record initialization, observations and controls.
- Global diffs were truncated for TinyMCE and SproutCore. The exact own-property probes succeeded. Knockout private binding and Aurelia rely on element evidence. The WooCommerce inline settings are present before the initial diff snapshot. They represent a reproduced declaration only. None of the localhost cases contacted a service.

## Reproduction and acquisition

For each ID, run `vp exec node tools/catalog/cli.mts evaluate ID --render --json` and inspect the initial, page and JavaScript views. Use `--runtime-diff` to inspect changes during initialization. Include `--bundles` for separate development bundle cases. To compare the earlier counts, freeze development inputs at the recorded revision with the original recipes before adding new ones. The integrated replay includes other changes.

Earlier attempts are kept separately, including an Inferno ESM namespace accessor miss, a jQuery UI IIFE build rejection of top-level await and a Vue package re-export removed by tree shaking. The retained cases use direct CommonJS or UMD exports, synchronous jQuery UI loading and Vue’s complete browser build respectively. A plain npm install initially hit the existing Vue peer conflict. The project install flags include --legacy-peer-deps and --ignore-scripts. No existing locked dependency version changed.

The three isolated cases are excluded from the installed browser.json recipes. See the individual [Matomo](../../catalog/technologies/m/matomo/notes.md), [Elementor](../../catalog/technologies/e/elementor/notes.md) and [SproutCore](../../catalog/technologies/s/sproutcore/notes.md) notes for the isolated setups. Each used a temporary package alias with no shared manifest or lock change. The source-specific setup follows.

- Matomo 6.0.1 came from the tagged publisher archive. Its package manifest uses version 1.0.0 and declares Node 24, while this run used Node 26. The lock-only experiment added 24 packages. The 67 KiB tracker file identified its API with a configured tracker and with none. No page-view request was made.
- Elementor 4.4.4 used the two publisher frontend scripts after SHA-256 verification against the official WordPress.org checksum list. Local settings enabled the real components:init event. The npm handlers component is separate and cannot replace the plugin frontend.
- SproutCore REL-1.11.0 came from GitHub commit 416cf98c0ba9d6beca0e6b43f1dbdaf72380269c. The local assembly ordered 103 files from bootstrap, runtime and core foundation and expanded sc_super(). Its MainPane had no sc-theme body. A jQuery 1.11.1-only control used the exact copy distributed in the archive. The registry package provides build tools.

## Clean-install check

The regular renderer completed a separate npm ci with --offline --ignore-scripts --legacy-peer-deps --no-audit --no-fund, with 619 installed packages. The manifest and lock matched the originals byte for byte, with 12 added direct pins and 47 added lock records relative to HEAD. No existing package record changed. A fresh Chromium smoke replay of all 35 regular cases completed with zero page errors or non-fixture requests. The 7 isolated scenarios also completed with zero page errors or non-fixture requests. Temporary installs, package aliases, downloaded archives and assembled vendor files were removed after the checks.

The normal browser comparison for jQuery reported skippedBundles because additional JavaScript cases were introduced concurrently. A separate --bundles --render comparison covered the full and slim 4.1.0 builds and a Cash DOM control. These contributed 2/2 matches and 0/1 false positives beyond the browser comparison, giving jQuery 18/18 and 0/7 overall. These extra JavaScript examples are excluded from the browser additions above.
