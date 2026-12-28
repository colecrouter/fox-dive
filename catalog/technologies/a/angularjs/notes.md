# AngularJS

Reviewed [publisher site](https://angularjs.org/) and [reference](https://docs.angularjs.org/api/ng/directive/ngApp) on 2026-12-20. Fixtures are original examples of the relevant markup.

The docs page declares ng-app. Angular applications using ng-version do not imply AngularJS.

Icon candidate from the publisher's HTML is [here](https://angularjs.org/favicon.ico). No asset copied or rights assumed.

Follow-up from [local Chromium cases](https://github.com/colecrouter/fox-dive/blob/95b135d2c3d8fe41080fbb323b7e5ab4eece9ce3/labs/pilot/cases.mjs) using angular 1.8.3 with programmatic bootstrap. An AngularJS scope contains a compiled text binding. This pattern contributes probable evidence only.

## Development trial

Compared the [1.5.11 source](https://cdn.jsdelivr.net/npm/angular@1.5.11/angular.js) and local angular 1.8.3. Both include a repeated link with a click handler. Fixtures exercise that pattern, nested data-prefixed models, x-prefixed bootstrap and rendered bindings. A lone ng-model or unrelated sibling input is too weak. Require the model or click on or inside the repeat for this new probable finding. Static copies can match. Programmatic roots with debug information disabled may expose no directives. The repeat combination omits x-prefixed model and click attributes.

2026-12-20 16:38:23–16:39:46 CST, development only. Initial 4/5 positives and 0/6 false positives. One missing rule for repeat with nested model. Shortened an overlong selector before the first scored iteration. Final 8/8 and 0/9 including added fixtures. Angular appeared on two modern Angular controls as expected. Focused fixtures passed. Stopped at development coverage.

## Quiet core delivery and manual bootstrap, 2026-12-26 06:55:41 UTC

Started from `fc173a1dfd0428b7bd09b0d9ad0cc2575983982f`. The frozen set had 8/8 positives and 0/9 false positives. All eight additions initially missed. The exact Google CDN paths and an own-runtime combination reached 8/8 added positives and 0/13 added false positives in one iteration, with all fixed outcomes retained.

The [AngularJS download guide](https://docs.angularjs.org/misc/downloading) describes the Google CDN option. Offline Chromium replay served the [1.5.6 minified core](https://ajax.googleapis.com/ajax/libs/angularjs/1.5.6/angular.min.js), [1.8.2 minified core](https://ajax.googleapis.com/ajax/libs/angularjs/1.8.2/angular.min.js) and [1.8.2 unminified core](https://ajax.googleapis.com/ajax/libs/angularjs/1.8.2/angular.js) under their original URLs with external networking blocked. Each matched the declaration and independently the `script` timing after removal, without an application mount. Google CDN add-ons, preloads, malformed paths and non-script initiators fail the delivery check. The real Vue 3.5.13 control supplied none of the AngularJS runtime evidence.

A separate replay served the 1.8.2 core under a neutral local filename, disabled debug information and called [`angular.bootstrap`](https://docs.angularjs.org/api/ng/function/angular.bootstrap) on a plain root. It matched only through runtime. Both releases exposed an own `angular.version.full` beginning with `1.` and own `bootstrap` and `module` functions immediately after core load. The [rendered recipes](browser.json) reproduce core-only and manual debug-disabled usage with the installed 1.8.3 package. The controls include a Vue mount with a partial `angular` object, a stub with a different major version, and a prototype-inherited imitation. Each own binding alone is too weak. The combination identifies a loaded core API even before initialization of an app. An app-defined imitation can still mimic that API, and stripped globals may leave bundles with no page evidence. CDN references and timing provide no execution guarantee.

Focused fixtures passed (9 positive, 14 control). Modern Angular and Vue findings remained specific to their controls. Two runtime controls triggered two supporting bindings each and never reached a match.

## npm CDN core delivery, 2026-12-26 07:03:01 UTC

The second freeze kept the earlier Google CDN, DOM and runtime work at 16/16 positives with 0/22 false positives. Seven new markup and simulated timing positives missed before the package rule. The two filenames were verified in the [npm 1.5.11 archive](https://registry.npmjs.org/angular/-/angular-1.5.11.tgz) and [npm 1.8.3 archive](https://registry.npmjs.org/angular/-/angular-1.8.3.tgz). Files from [jsDelivr 1.5.11](https://cdn.jsdelivr.net/npm/angular@1.5.11/angular.js), [unpkg 1.5.11](https://unpkg.com/angular@1.5.11/angular.min.js), [jsDelivr 1.8.3](https://cdn.jsdelivr.net/npm/angular@1.8.3/angular.min.js) and [unpkg 1.8.3](https://unpkg.com/angular@1.8.3/angular.js) matched their archives byte for byte.

The allowlist names the exact unscoped `angular` npm package and its two root core files. AngularJS add-ons, modern `@angular/core`, the package's CommonJS entry, unexpected subdirectories, untrusted hosts, preloads, data blocks and non-script initiators are controls. A package path alone does not identify the browser core, and a version in a URL does not authenticate the executed release. Alternate CDNs, transformed URLs and unobserved requests can still escape detection.

One iteration recovered 7/7 added positives with 0/12 added false positives, retaining all 38 fixed cases. Focused fixtures passed (13 positive, 22 control). Offline Chromium replay served the four original files on the release URLs and verified the same key from the declaration and independently from script timing after tag removal. Two real fetch controls, the core and routing add-on, stayed clear. Secondary jsDelivr findings describe CDN delivery and did not activate AngularJS on controls.

## Confidence review, 27 December 2026

At 03:24 UTC the `4990e1b` development freeze matched 23/23 positives and 0/34 controls. One iteration retained every outcome. Confirmed targets changed from 3 to 5. Identifying evidence now includes `angularjsCoreVersion + angularjsCoreBootstrap + angularjsCoreModule`. The [browser audit](../../../../docs/research/confidence-calibration.md#first-review-batch) exercised this evidence. Preserve the existing minimum requirements.

## Frontend review, 27–28 December 2026

[Source](https://angularjs.org/) · Started 23:57:03 UTC on `3316a8d`.

AngularJS 1.8.3 manual bootstrap with debug markers disabled still matched via the global. Deleting window.angular after closure-local bootstrap left no match. This added miss requires bundle evidence. A generic module method is insufficient.

One comparison. Fixed positives went from 23/23 to 23/23. Control hits went from 0/11 to 0/11. Added positives matched in 0/1 cases. No fixed regressions. Browser examples use original application code. Counts exclude boolean fixtures.

## Popup icon

The original two-tone red shield with gray edging identifies [AngularJS](https://angularjs.org/). The current Angular entry uses a different monochrome mark. [Devicon v2.17.0](https://github.com/devicons/devicon/blob/v2.17.0/icons/angularjs/angularjs-original.svg), unchanged, © 2015 konpa under [MIT](https://github.com/devicons/devicon/blob/v2.17.0/LICENSE). Used only to identify the project. Trademark rights remain with their owners. The [packaged credits](../../../../apps/extension/public/ICON-CREDITS.txt) include the notice.
