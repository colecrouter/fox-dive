# Hotjar

Hotjar script on static.hotjar.com at /c/hotjar-*. The loader in dist/index.esm.js at revision 447d6e571c33c023acbcf6b8c7f12c90c051cf0a adds a script dynamically. Initial HTML alone can miss it.

Evidence checked 2026-12-20 against [source 1](https://registry.npmjs.org/@hotjar/browser/-/browser-1.0.9.tgz). Fixtures are original minimal examples.

[Candidate favicon](https://www.hotjar.com/favicons/favicon-32x32.png) from the publisher or parent brand. No artwork included. Review usage rights before distribution.

## Development review, 2026-12-20

Started 16:37:53 CST with 1/3 positives and 0/5 false positives. Compared the generated inline loaders in the linked package and [@hotjar/browser 1.0.7](https://registry.npmjs.org/@hotjar/browser/-/browser-1.0.7.tgz). Both combine the static loader prefix with site and version settings. Tested a reduced debug-capable loader, a declared script and a simulated script request after removal. Settings alone could precede consent. Inline matches are probable because comments or dormant code may contain every token. The URL prefix cannot validate numeric IDs. Timing can expire or describe unsuccessful loads and can duplicate the script observation.

Iteration 1 covered 4/5 positives with 0/8 false positives. The inline loader was a missing rule. The remaining legacy event-only call has ambiguous attribution. A local function can accept exactly the same arguments, as the added control demonstrates. Stopped because inline substring checks cannot resolve that binding. No secondary findings. No live execution tested.

Focused fixtures passed by 16:39:10 CST during the shared three-entry run (77 seconds elapsed). Counts include development regressions and author cases only.

## Popup icon

[Font Awesome Free 7.3.1](https://github.com/FortAwesome/Font-Awesome/blob/7.3.1/svgs/brands/hotjar.svg), © 2026 Fonticons, Inc. Recolored for the light popup. Path optimized with SVGO. [CC BY 4.0 attribution](../../../../apps/extension/public/ICON-CREDITS.txt) ships with the extension.
