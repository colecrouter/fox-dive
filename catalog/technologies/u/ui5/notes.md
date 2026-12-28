# UI5

Detect the common framework. The [bootstrap guide](https://ui5.sap.com/sdk/#/topic/91f1f4536f4d1014b6dd926db0e91070) describes the script configuration. Compare [UI5 Web Components](https://github.com/UI5/webcomponents), which can be used separately.

- [ui5](https://ui5.sap.com/resources/sap-ui-core.js)
- [openui5](https://sdk.openui5.org/resources/sap-ui-core.js)

Both public endpoints returned the same core build. With a renamed local file in a fresh Chromium document, the three loader functions appeared before base URL discovery failed. With the original filename the core reported 1.154.1 before blocked follow-up modules stopped initialization. This establishes presence only. The component case covers a declaration without the core URL. Bare theme classes and custom tags are insufficient. A fully mounted application with all resources local remains untested.

Rules and fixtures are original. Browser fixtures reduce the observed page state to isolate the collector. Third-party builds stayed outside the repository.

## Development comparison

Started 2026-12-27 at 23:54 UTC on 3316a8d. There was no existing ID or development set. The draft with resources matched 6/11 fixed positives. One iteration recovered 5 missing-rule cases for 11/11. All 3 controls stayed clear, with no regressions or added cases. The only secondary findings were expected delivery providers (jsDelivr). These are development checks, including reduced browser states and simulated requests.

## Popup icon

The [SAP logo](https://www.sap.com/about/legal/trademark.html) needs permission. Edition artwork would misidentify the shared family. The UI5 badge uses original path lettering under the project MIT license. It is an internal identifier, with no official brand artwork.
