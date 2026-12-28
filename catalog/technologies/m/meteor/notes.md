# Meteor

The WebApp browser templates for [2.16](https://github.com/meteor/meteor/blob/release/METEOR%402.16/packages/boilerplate-generator/template-web.browser.js) and [3.3.2](https://github.com/meteor/meteor/blob/release/METEOR%403.3.2/packages/boilerplate-generator/template-web.browser.js) declare inline config or an external meteor_runtime_config.js with a hash. Both [2.16](https://github.com/meteor/meteor/blob/release/METEOR%402.16/packages/webapp/webapp_server.js) and [3.3.2](https://github.com/meteor/meteor/blob/release/METEOR%403.3.2/packages/webapp/webapp_server.js) serve the latter. Browser startup reads the config and creates Meteor with client, server and Cordova flags in [2.16](https://github.com/meteor/meteor/blob/release/METEOR%402.16/packages/meteor/client_environment.js) and [3.3.2](https://github.com/meteor/meteor/blob/release/METEOR%403.3.2/packages/meteor/client_environment.js).

The bootstrap precedes UI choice. Blaze or React alone, a namespace called Meteor, a generic config and a SockJS endpoint cannot establish this product. No UI framework, backend or connection inference. A removed script can leave either config or client flags. A renamed external file before execution may leave neither.

## Development

Started 2026-12-28 00:23:59 UTC at 3316a8d0fec99ea6aba97b0a06641df29c77e2a5. Initial evaluation returned unknown ID. Froze original development cases with Chromium against the untouched scripts.example.org scaffold. All initial misses were missing rules. First pass recovered 6/6 with 0/4 false positives. The second pass narrowed external script matching and cleared one added query control. No fixed regressions, added failures or target control activations.

No secondary findings. No complete Blaze or React project was built. Their common WebApp template was checked independently of either renderer.

Chromium replay of both client_environment.js files with a minimal production config produced true, false, false for Meteor.isClient, isServer and isCordova. Blank controls had none. Separate click recipes isolate the config object and the three flags from an unrelated Meteor namespace. Unavailable for timing alone. The unscoped filename is too short for a suffix and the generated hash cannot be compared to a constant.

Rules and reduced examples are original. Browser recipes simulate visible states locally. They do not run full framework applications. No upstream implementation or artwork included. Use the fallback pending mark review. Probable presence only.

## Review revision

Replaced the raw selector with a parsed pathname check after review. Two hashed URLs embedded in unrelated loader queries now stay clear. The reserved filename stem could also identify copied configuration assets.
The revised comparison retained 6/6 recoveries with 0/4 fixed and 0/3 added false positives. Focused inspection passed ten fixtures.

## Original fullstack review

The [initial independent comparison](../../../../docs/research/fullstack-validation.md#independent-results) recorded 2/3 positives and 0/1 control hits. The separate supplemental comparison recorded 3/4 positives and 0/1 control hits.
