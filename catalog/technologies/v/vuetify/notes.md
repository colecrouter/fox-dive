# Vuetify

Reviewed [publisher site](https://vuetifyjs.com/) and [reference](https://vuetifyjs.com/en/components/buttons/) on 2026-12-20. Fixtures are original examples of the relevant markup.

VApp source places the wrapper within the application root. The documentation initially serves a shell, so a rendered DOM may be required.

Icon candidate from the publisher's HTML is [here](https://vuetifyjs.com/favicon.ico). No asset copied or rights assumed.

Additional [source](https://github.com/vuetifyjs/vuetify/blob/master/packages/vuetify/src/components/VApp/VApp.tsx).

## Phase 4.6, 2026-12-21

Started 20:09 UTC. Fixed 3/4 positives and 0/4 control matches. Vuetify 4.4.1 and the v3 card layout. A bare v-card can belong to another Vue toolkit. Compare plain Vue. https://vuetifyjs.com/en/components/cards/ Compare component markup against shared framework behavior. No stylesheet alone establishes a mount.

One iteration. On fixed inputs, 4/4 positives and 0/4 controls matched. On added inputs, 2/2 positives and 0/3 controls matched. Related or control detections included Vue. After initialization in browser.json, runtime changes by case were standalone title card (10), plain Vue card (10). Vue accounts for the shared changes. Use card markup.

## Popup icon

[Simple Icons 16.41.0](https://github.com/simple-icons/simple-icons/blob/16.41.0/icons/vuetify.svg), CC0 1.0. Brand trademarks belong to their respective owners. Path optimized with SVGO.

## Hosted distributions

Checked the [Vuetify 4.4.1 distribution](https://www.npmjs.com/package/vuetify/v/4.4.1) in the rendered workspace. Like Element Plus, Vuetify can appear before components mount. Match package paths on jsDelivr and unpkg. A local filename alongside Vue alone is ambiguous.

On December 29, 2026, one pass from bd26afa retained 6 positives and 3 clear controls. Two declarations and two simulated timing entries matched. The added Vue control stayed clear. Secondary findings included Vue and jsDelivr.

TODO: Investigate a distinctive theme signature for self-hosted styles if common deployments need it.
