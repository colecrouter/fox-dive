# UIkit

Reviewed [publisher site](https://getuikit.com/) and [reference](https://getuikit.com/docs/button) on 2026-12-20. Fixtures are original examples of the relevant markup.

The docs use uk-navbar-container with uk-navbar-left. A bare UK-prefixed class is insufficient.

Icon candidate from the publisher's HTML is [here](https://getuikit.com/images/favicon.png). No asset copied or rights assumed.

Follow-up from [local Chromium cases](https://github.com/colecrouter/fox-dive/blob/95b135d2c3d8fe41080fbb323b7e5ab4eece9ce3/labs/pilot/cases.mjs) using uikit 3.25.33. UIkit alert directive and initialized class on the same element. This pattern contributes probable evidence only.

## Phase 4.6, 2026-12-21

Started 20:09 UTC. Fixed 4/5 positives and 0/6 control matches. UIkit 3.25.33 navbar and data-prefixed sticky directives. Reject sticky alone or an arbitrary navbar. https://getuikit.com/docs/navbar Compare component markup against shared framework behavior. No stylesheet alone establishes a mount.

One iteration. On fixed inputs, 5/5 positives and 0/6 controls matched. On added inputs, 2/2 positives and 0/3 controls matched. No secondary matches. After initialization in browser.json, runtime changes by case were programmatic sticky navbar (0), unrelated navbar (0). The rendered markup distinguishes the controls. No new runtime probe emerged.

## Popup icon

[Font Awesome Free 7.3.1](https://github.com/FortAwesome/Font-Awesome/blob/7.3.1/svgs/brands/uikit.svg), © 2026 Fonticons, Inc. Recolored for the light popup. Path optimized with SVGO. [CC BY 4.0 attribution](../../../../apps/extension/public/ICON-CREDITS.txt) ships with the extension.
