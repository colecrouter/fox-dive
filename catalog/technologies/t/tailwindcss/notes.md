# Tailwind CSS

Reviewed [publisher site](https://tailwindcss.com/) and [reference](https://tailwindcss.com/docs/installation/play-cdn) on 2026-12-20. Fixtures are original examples of the relevant markup.

Production CSS bundles can lack browser compilation signals. UnoCSS and other tools can reproduce utility classes.

Icon candidate from the publisher's HTML is [here](https://tailwindcss.com/favicons/apple-touch-icon.png?v=4). No asset copied or rights assumed.

## Development review, 2026-12-20 22:37:50 UTC

Started at 3/6 positives and 0/4 false positives. All three misses have ambiguous attribution. Group hover, responsive grids and named peer variants survive copying and utility-compatible engines can interpret similar markup. Keep these as abstentions. Compiled CSS can supply stronger evidence. Compare [3.4.17 defaults](https://github.com/tailwindlabs/tailwindcss/blob/v3.4.17/src/corePlugins.js) and [4.1.0 utilities](https://github.com/tailwindlabs/tailwindcss/blob/v4.1.0/packages/tailwindcss/src/utilities.ts) with [Windi CSS 3.5.6](https://cdn.jsdelivr.net/npm/windicss@3.5.6/lib/index.js). Windi shares ring names, so require corroboration from border spacing or inset rings. Reduced declaration examples exercise readable CSS only. The [2.2.19 build](https://cdn.jsdelivr.net/npm/tailwindcss@2.2.19/dist/tailwind.min.css) also has ring variables and can be missed. Partial builds, inaccessible sheets, custom prefixes and declarations present only in @property registrations can evade the collector.

One iteration reached 5/8 and 0/7 false positives at 22:39:40 UTC. Both gains were authored CSS regressions. No original class-only misses recovered. Further attribution needs evidence of stylesheet origin or compiler output absent from these inputs. Focused fixtures passed with no secondary findings. The declaration checks activate the shared bounded CSS walk.

## Popup icon

[Font Awesome Free 7.3.1](https://github.com/FortAwesome/Font-Awesome/blob/7.3.1/svgs/brands/tailwind-css.svg), © 2026 Fonticons, Inc. Recolored for the light popup. Path optimized with SVGO. [CC BY 4.0 attribution](../../../../apps/extension/public/ICON-CREDITS.txt) ships with the extension.

## Package CDN review, 27 December 2026

Started at 06:35 UTC from `4276ca5`. The frozen development cases retained 5/8 positives and 0/5 control activations. Final coverage including additional cases was 6/9 with the same controls.

Checked @tailwindcss/browser 4.3.5 dist/index.global.js and the package entry declaration. Replaced the broad version prefix. The three class-only misses still lack compiler attribution. The synthetic unpkg compiler request matched after tag removal. Compiled site CSS need not request a browser compiler.

## Ring-free builds

[Axis rotation](https://tailwindcss.com/docs/rotate) and [drop shadows](https://tailwindcss.com/docs/filter-drop-shadow) can survive in a v4 build without ring utilities. A local Tailwind CSS 4.3.5 build with rotations on three axes and a colored drop shadow produced three axis names plus size, alpha and color under the drop-shadow prefix. Windi CSS 3.5.6 also produced all three axes but only a bare `--tw-drop-shadow`. UnoCSS 66.15.0 Wind3 and Wind4 used a different namespace. Require both groups in readable declarations. A single filter or repeated property alone is insufficient. The original GitHub stylesheet miss was a disclosed development example. A copied namespace can still qualify.
