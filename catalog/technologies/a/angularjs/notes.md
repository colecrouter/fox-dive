# AngularJS

Reviewed [publisher site](https://angularjs.org/) and [reference](https://docs.angularjs.org/api/ng/directive/ngApp) on 2026-12-20. Fixtures are original examples of the relevant markup.

The docs page declares ng-app. Angular applications using ng-version do not imply AngularJS.

Icon candidate from the publisher's HTML is [here](https://angularjs.org/favicon.ico). No asset copied or rights assumed.

Follow-up from [local Chromium cases](https://github.com/colecrouter/fox-dive/blob/95b135d2c3d8fe41080fbb323b7e5ab4eece9ce3/labs/pilot/cases.mjs) using angular 1.8.3 with programmatic bootstrap. An AngularJS scope contains a compiled text binding. This pattern contributes probable evidence only.

## Development trial

Compared the [1.5.11 source](https://cdn.jsdelivr.net/npm/angular@1.5.11/angular.js) and local angular 1.8.3. Both include a repeated link with a click handler. Fixtures exercise that pattern, nested data-prefixed models, x-prefixed bootstrap and rendered bindings. A lone ng-model or unrelated sibling input is too weak. Require the model or click on or inside the repeat for this new probable finding. Static copies can match. Programmatic roots with debug information disabled may expose no directives. The repeat combination omits x-prefixed model and click attributes.

2026-12-20 16:38:23–16:39:46 CST, development only. Initial 4/5 positives and 0/6 false positives. One missing rule for repeat with nested model. Shortened an overlong selector before the first scored iteration. Final 8/8 and 0/9 including added fixtures. Angular appeared on two modern Angular controls as expected. Focused fixtures passed. Stopped at development coverage.
