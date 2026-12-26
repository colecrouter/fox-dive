# Intercom Messenger

Research started 2026-12-26 06:56:31 UTC at revision fc173a1dfd0428b7bd09b0d9ad0cc2575983982f. The pre-draft evaluator returned unknown ID. The first synthetic development draft had 4/4 positives and 0/6 false positives.

[Installation guidance](https://developers.intercom.com/installing-intercom/web/installation) shows the manual `widget.intercom.io/widget/` loader and US, EU and Australia API settings. The [npm SDK 0.0.20](https://www.npmjs.com/package/@intercom/messenger-js-sdk/v/0.0.20) uses that default and permits a custom widget URL. The rule accepts a declared script or script-initiated timing entry under that loader prefix. It does not establish successful initialization, delivery, an active conversation or a version.

A local Chromium replay inserted and removed a synthetic loader, intercepted every route with inert stubs and blocked networking. Timing retained the script initiator while an image control recorded `img`. A follow-up replay included settings and a queue stub. The stub existed without vendor code. [Intercom methods](https://developers.intercom.com/installing-intercom/web/methods) documents calls queued before loading. Generic `Intercom` and `intercomSettings` globals, regional API hosts and help links are insufficient evidence. Other controls include altered host, query-only path, preload, sibling path, image initiator and documentation text.

After one case expansion, the fixed set remained 4/4 and 0/6. Added cases had 1/1 and 0/2, totaling 5/5 and 0/8. Follow-up began 2026-12-26 07:13 UTC with that frozen baseline. All 13 fixed cases held, and two added controls stayed negative, totaling 5/5 and 0/10. There were no detector rule iterations, fixed regressions, added failures or secondary findings. Focused fixtures passed 3 positives and 4 controls.

DOM and synthetic runtime configuration were investigated. Actual initialized vendor runtime, sibling products, live SDK, API and telemetry were untested. Bundled or self-hosted code, custom loader URLs and blocked or cleared timing may hide integration. Synthetic development results do not establish independent accuracy.

## Dynamic loader replay

An independent browser replay used the visitor snippet, two API configuration examples and two HTML controls. Only the visitor snippet inserted the loader. Its Probable result survived removal of the tag while the script request remained in Resource Timing. The boot-only example had no API implementation. The timing-only positive and control could not be exercised as HTML. Chromium served inert local responses and never contacted the service.
