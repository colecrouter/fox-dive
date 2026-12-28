# YUI

Compare the [YUI seed](https://yuilibrary.com/yui/docs/yui/) and legacy combined browser bundle.

- [yui2](https://yui-s.yahooapis.com/2.9.0/build/yahoo-dom-event/yahoo-dom-event.js)
- [yui2alt](https://cdnjs.cloudflare.com/ajax/libs/yui/2.9.0/yahoo-dom-event/yahoo-dom-event.js)
- [yui3](https://yui-s.yahooapis.com/3.18.1/build/yui/yui-min.js)
- [yuilite](https://yui-s.yahooapis.com/3.18.1/build/yui/yui.js)
- [yui3alt](https://cdnjs.cloudflare.com/ajax/libs/yui/3.18.1/yui/yui-min.js)

Chromium loaded local copies as app.js. The 2.9.0 bundle registered yahoo before YAHOO.util.Dom.addClass. The 3.18.1 Yahoo seeds exposed YUI.add and Env.mods and inserted the stamp by the end of a yui-base application. The cdnjs URL labeled 3.18.1 reported 3.5.0 in that same test, so no version is inferred from the path. Reset-only styles, a Yahoo property and unrelated Yahoo assets are insufficient. A query-based combo URL without surviving runtime evidence remains a gap.

Rules and fixtures are original. Browser fixtures reduce the observed page state to isolate the collector. Third-party builds stayed outside the repository.

## Development comparison

Started 2026-12-27 at 23:54 UTC on 3316a8d. There was no existing ID or development set. The draft with resources matched 10/13 fixed positives. One iteration recovered 3 missing-rule cases for 13/13. All 4 controls stayed clear, with no regressions or added cases. The only secondary findings were expected delivery providers (cdnjs). These are development checks, including reduced browser states and simulated requests.

An independent Chromium replay recovered both mounted YUI 2.8.2r1 and 3.15.0. The control stayed clear. The separate page-only sample missed three cases, including timing and older distribution variants.

## Popup icon

[Publisher artwork](https://github.com/yui/yui-assets/blob/719048451dd704b4895ee8749e65a7d207ecc5bb/logos/yui-sails-16x16.png). Original 16 px sails favicon, unchanged. BSD-3-Clause, © 2013 Yahoo! Inc. See the [packaged credit and license](../../../../apps/extension/public/ICON-CREDITS.txt).
