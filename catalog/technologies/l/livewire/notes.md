# Livewire

Started 2026-12-26 06:32 UTC at catalog revision fc173a1. New ID, so there were no earlier cases. Sources are tagged [livewire/livewire](https://github.com/livewire/livewire) checkouts: 1.3.5, 2.12.8, 3.0.0, 3.8.9 and 4.4.13. All fixtures are original.

## Observations

- 3.x and 4.x put `wire:snapshot`, `wire:effects` and `wire:id` on component roots. The browser build reads them and leaves them in place.
- 1.x and 2.x put `wire:initial-data` and `wire:id`. The 2.x browser build removes `wire:initial-data` on boot, so a live page keeps only `wire:id` and the element's `__livewire` property.
- Script tags carry `data-csrf` with `data-uri` (3.0) or `data-update-uri` (3.8, 4.4). 4.4 serves from a per-install `/livewire-<8 hex>/` prefix.
- Boot globals: `window.livewire_token` (1.x, 2.x) and `window.livewireScriptConfig` (3.x, 4.x bundled setups).

## Rejected evidence

`wire:click`, `wire:model` and a bare `wire:id` describe directives that hand-written or copied markup can use. `window.Livewire` alone is only a name. The `<!-- Livewire Styles -->` comment adds little over the script tag, and 2.x emits it only in debug mode. Alpine is bundled or shared and says nothing about Livewire. No Laravel relationship is declared. The existing `laravel` entry reads the same hydration attributes on its own, so both findings appear together.

## Results

Baseline (only `[wire:id][wire:snapshot]`): 2/9 positives, 0/7 controls. Iteration 1 added the other checks: 9/9, 0/7. Iteration 2 added timing, boundary and synthetic runtime cases with no rule change: 12/13 with `--render`, 0/10 controls. All 9 fixed positives retained or recovered. New: 3/4 positives, 0/3 controls. Catalog fixtures: 9 positive and 8 negative pass. The miss is a loader left only in Resource Timing. At this stage the request rules needed a fixed host.

A local Chromium 161 replay with external networking blocked inlined the upstream `dist/livewire.js` of 2.12.8, 3.0.0, 3.8.9 and 4.4.13 over hand-written hydration payloads. All four reported Probable and `__livewire` was observed in all four. 2.12.8 was found by the element binding alone (secondary hit: core-js). A page with `wire:` attributes and no library stayed clear. The replay ran genuine browser builds over synthetic markup.

## Gaps

- No Laravel application was run here. Server output comes from source. The Laravel catalog notes document an earlier Livewire 3.8.15 render.
- 1.3.5 and 4.x CSP builds were not exercised in a browser.
- A custom asset URL or proxy that renames the script, on a page with no component, is missed offline.
- A static copy of hydrated markup still reports Probable.

## Precision review

Frozen at 2026-12-26 06:48 UTC at revision `fc173a1`, with Chromium enabled. The published paths from [Livewire 2.12.8](https://github.com/livewire/livewire/blob/v2.12.8/src/LivewireManager.php) now match exact JavaScript endings in markup and script timing. A separate markup check covers the default root route. Hydration pairs, configured script tags and the own component binding remain useful across release lines.

The fixed development cases fell from 12/13 to 9/13 positives with 0/10 false positives. The added cases detected 2/2 positives and activated 0/5 controls. Inline-only v2 bootstrap and bundled ESM markup regressed when text scanning was dropped because comments can contain the same snippets. The legacy token-only browser case regressed when that global was dropped. The rendered fixture with a descriptive config URI still matches. These cases represent unsupported mechanisms for the narrowed rules. The default-route timing miss remains an unsupported mechanism because its one-directory path cannot use script suffixes.

All 8 positive and 10 negative catalog fixtures passed. Laravel was the only secondary hit in the evaluation.

## Popup icon

Standalone colored ghost from the [Livewire project logo](https://github.com/livewire/livewire/blob/46705cf7725d3c19b2154653a868d128d4e0fa43/art/logo.svg), MIT, copyright Caleb Porzio. Kept the five distinct original mark paths and their colors, omitted the wordmark and inactive wordmark CSS, and fitted the viewBox to the mark. The [upstream MIT notice](https://github.com/livewire/livewire/blob/46705cf7725d3c19b2154653a868d128d4e0fa43/LICENSE.md) is included in the packaged credits.

## Combined catalog check

Both a script parked as plain text and an inert JSON declaration with update attributes stay clear. URL evidence from an actual script request is evaluated separately.

The December 26, 2026 comparison against the 07:28 UTC freeze retained 11/15 positives with no matches on 15 fixed controls. Both added controls stayed clear.

## Runtime without mounted components, 27 December 2026

The 02:12 UTC rendered freeze at `5923cc2` matched 11/15 positives and 0/17 controls. In fresh Chromium contexts with networking blocked, replay the four tagged builds from the earlier pilot after removing the hydration attributes. The element binding disappears. Version 2.12.8 still exposes an instance with own connection and components objects and an onLoadCallback function. Versions 3.0.0, 3.8.9 and 4.4.13 expose dispatchTo and getByName functions. The runtime collector and rule merger matched all four builds and stayed clear on the no-library page. The 2.x example also reported core-js.

One iteration retained the fixed outcomes and added 2/2 positives and 0/3 control matches. Click-driven recipes expose the startup changes. A partial registry, inherited lookup and getter stay clear. The legacy string token occurs in both a positive and a control. Never infer the framework from that value. The two inert script cases and the default-route timing limitation remain as documented above.

## Product presence, 27 December 2026

The 02:58 UTC rendered development freeze at `8e4c103` matched 13/17 and 0/20 (positives and controls). One rule iteration preserved all previous positive matches. Recovered the legacy token global. One browser control also sets an own livewire_token string. Count both as declarations even without a configured URI. The rule checks the type without collecting the value. A generic token field would be ambiguous. With current labels and examples the development result is 15/18 and 0/19. This measures presence only.

## Confidence review, 27 December 2026

At 03:24 UTC the `4990e1b` development freeze matched 15/18 positives and 0/19 controls. One iteration retained every outcome. Confirmed targets changed from 0 to 6. Identifying evidence now includes `livewireElement`, `livewireConfig`, `livewireLegacyToken`, `livewireDispatchTo + livewireGetByName`, `livewireConnection + livewireComponents + livewireOnLoad`. The [browser audit](../../../../docs/research/confidence-calibration.md#first-review-batch) exercised this evidence. Preserve the existing minimum requirements.

## Inline presence, 27 December 2026

The v2 bootstrap constructs Livewire. Newer script configuration can precede any mounted component. The object assignment survives compact formatting. Generic CSRF fields alone carry no identity.

[Development audit](../../../../docs/research/detection-effectiveness.md#inline-declaration-audit-27-december-2026), 18:40 UTC. One iteration took fixed matches from 15/18 to 17/18 with 0/3 control hits. Added cases matched 2/2.
