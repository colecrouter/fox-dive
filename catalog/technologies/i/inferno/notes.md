# Inferno

[Publisher or release](https://github.com/infernojs/inferno) · [Project](https://www.infernojs.org/)

Tested 8.2.3 readable and 10.0.1 minified browser distributions. The private 10.0.1 renderer remains unmatched. Compatibility builds can expose React names, which cannot establish either renderer.

A container ID or ordinary rendered article is ambiguous. React and Preact render the same markup.

Both UMD builds expose Inferno.createComponentVNode and render. Private render and inferno-compat produced only a short $V binding on their roots. Reject that alone.

Compared explicit package CDN declarations with simulated script timing after element removal. Private URLs remain outside these checks.

## Development comparison

Started 27 December 2026 at 23:58 UTC on `3316a8d`. The ID was absent. One page-rule iteration. Fixed positives went from 3/4 to 3/4. Control hits went from 0/2 to 0/2. No cases were added after the freeze. No fixed regressions. Page counts exclude boolean fixtures and separate bundle probes.

Original rules and reduced cases. No vendor source retained.

## Popup icon

[Publisher artwork](https://github.com/infernojs/inferno/blob/a7d867aba335e056f88b7fa1f31c3a6939c7c2d1/docs/animations-global-demo/inferno-logo.svg). Preserved paths and colors. Removed fixed dimensions and inlined fills where needed. MIT, © 2015–2022 Dominic Gannaway. See the [packaged credit and license](../../../../apps/extension/public/ICON-CREDITS.txt).

## Chromium development comparison, 28 December 2026

At 05:31 UTC on `981d491`, the freeze matched 3/4 positives and 0/2 controls. All fixed outcomes held. The added cases matched 1/1 positives and 0/1 controls.

The host exposes the unmodified CommonJS export of Inferno 10.0.1 and renders an article. The two runtime methods together gave a Probable finding. A Preact 11.3.0 render of the same article identified Preact alone. A prior direct ESM namespace wrapper missed because esbuild generated accessors. Copying the namespace into a plain object also worked, but the retained CommonJS case avoids rewriting the descriptors. The frozen private renderer still lacks both an observable binding and a JavaScript match.
