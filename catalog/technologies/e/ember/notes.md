# Ember.js

Reviewed [publisher site](https://emberjs.com/) and [reference](https://guides.emberjs.com/release/configuring-ember/) on 2026-12-20. Fixtures are original examples of the relevant markup.

Ember’s homepage includes generated IDs on ember-view links. Builds without these links or embedded configuration can be missed.

Icon candidate from the publisher's HTML is [here](https://emberjs.com/favicons/apple-touch-icon.png). No asset copied or rights assumed.

## Popup icon

[Font Awesome Free 7.3.1](https://github.com/FortAwesome/Font-Awesome/blob/7.3.1/svgs/brands/ember.svg), © 2026 Fonticons, Inc. Recolored for the light popup. Path optimized with SVGO. [CC BY 4.0 attribution](../../../../apps/extension/public/ICON-CREDITS.txt) ships with the extension.

## Frontend review, 27–28 December 2026

[Source](https://emberjs.com/) · Started 23:55:36 UTC on `3316a8d`.

Booting ember-source 7.5.0 Application.create with empty modules and visiting / in Chromium produced an ember-application root with neither CLI metadata nor generated view IDs. A Glimmer Component subclass with the same Ember support modules left no root marker. A copied dispatcher class can mimic this probable signal.

One comparison. Fixed positives went from 4/4 to 4/4. Control hits went from 0/2 to 0/2. Added cases yielded 1/1 positives and 0/1 control hits. No fixed regressions. Browser examples use original application code. Counts exclude boolean fixtures.
