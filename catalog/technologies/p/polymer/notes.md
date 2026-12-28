# Polymer

The [1.11.3 distribution](https://github.com/Polymer/polymer/blob/v1.11.3/polymer.html) uses HTML imports and template extensions. The [3.5.2 module](https://cdn.jsdelivr.net/npm/@polymer/polymer@3.5.2/polymer-element.js) can render a private custom element without either cue.

In Chromium I registered a PolymerElement subclass with a template in a minified esbuild bundle. The upgraded element owned both property effects markers. An equivalent Lit 3.3.3 subclass and a native custom element exposed neither. The reduced browser case isolates those names. The sampler can find the two keys on different nodes. Requiring both avoids relying on a generic __data field. Polyfills and a ShadowRoot alone say nothing about the renderer.

Original rules and reduced fixtures. Third-party builds stayed outside the repository.

## Development comparison

Started 2026-12-27 at 23:54 UTC on 3316a8d. There was no existing ID or development set. The draft with initial page evidence matched 5/8 fixed positives. One iteration recovered 3 missing-rule cases for 8/8. All 4 controls stayed clear, with no regressions or added cases. The only secondary finding was the expected jsDelivr provider. These are development checks, including reduced browser states.

## Popup icon

[Simple Icons 16.41.0](https://github.com/simple-icons/simple-icons/blob/16.41.0/icons/polymerproject.svg), CC0 1.0. Brand trademarks belong to their respective owners. Path optimized with SVGO.
