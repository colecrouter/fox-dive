# SproutCore

[Publisher or release](https://showcase.sproutcore.com/) · [Project](https://sproutcore.com/)

Replayed the Showcase HTML and its javascript-packed.js build 52ab3b8d0583a9ab0b3aa4d35cc91895def7e648 with external requests blocked. The script alone failed without browser setup from the page. Only one surviving application was verified.

The rendered main pane combines sc-view, sc-pane and sc-main inside the sc-theme body. An isolated sc-view or an Ember view is ambiguous.

SproutCore 1.11.0 supplied SC.RootResponder and SC.Pane functions. A generic SC object such as a media SDK is insufficient. Other releases may expose different keys.

No reusable loader path verified. A renamed app bundle gives no reliable product attribution from timing.

## Development comparison

Started 27 December 2026 at 23:58 UTC on `3316a8d`. The ID was absent. One page-rule iteration. Fixed positives went from 1/1 to 1/1. Control hits went from 0/2 to 0/2. No cases were added after the freeze. No fixed regressions. Page counts exclude boolean fixtures and separate bundle probes.

Original rules and reduced cases. No vendor source retained.

## Independent follow-up

The first page sample missed both examples. After inspecting the rules, a separate evaluator froze and replayed three other applications. [Circsim](https://rjg.github.io/circsim/) 1.6.0 supplied runtime evidence. [SCTable](https://jslewis.github.io/sctable-demo/index.html) 1.7.0 and [RSS Reader](https://tim-evans.github.io/RSS-Reader/) 1.8.1 supplied both runtime and DOM evidence. Two controls stayed clear. Showcase was excluded as a duplicate. These follow-ups establish additional release coverage outside the blind sample.

## Popup icon

[Publisher artwork](https://github.com/sproutcore/sproutcore/blob/39709de8bf155ec4edf8e5a47746de82b3617636/frameworks/foundation/resources/images/favicon.ico). Original 16 px favicon converted to PNG without metadata. MIT, © 2008–2011 Apple Inc. and 2006–2011 Strobe Inc. and contributors. See the [packaged credit and license](../../../../apps/extension/public/ICON-CREDITS.txt).

## Isolated browser comparison, 28 December 2026

At 05:40 UTC on `981d491`, the freeze matched 1/1 positive and 0/2 controls. All fixed outcomes held. An isolated Chromium replay added 1/1 matches and 0/1 control matches. The [1.11.0 framework source](https://github.com/sproutcore/sproutcore/tree/416cf98c0ba9d6beca0e6b43f1dbdaf72380269c) supplied its own jQuery 1.11.1, bootstrap, runtime and core foundation. A local development build ordered the source by `sc_require` dependencies, expanded `sc_super()` calls and mounted an SC.MainPane on readiness. The pane rendered without the themed body selector. RootResponder and Pane together gave a Probable runtime finding. The global diff truncated, but both exact probes succeeded. The same jQuery alone identified only jQuery.

This was a separate source assembly. The published sproutcore npm package contains build tools and the framework archive has no ready browser entry for the renderer. No generated framework code is retained in the catalog.
