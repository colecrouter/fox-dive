# Astro

## Phase 4.6, 2026-12-21

Started 20:08 UTC. Fixed 1/1 positives and 0/1 control matches. Compare islands with static generated pages and generator-free shells. A generic custom element or scoped attribute alone is ambiguous. https://docs.astro.build/en/concepts/islands/

One iteration. On fixed inputs, 1/1 positives and 0/1 controls matched. On added inputs, 2/2 positives and 0/2 controls matched. No secondary matches.

## Popup icon

[Simple Icons 16.41.0](https://github.com/simple-icons/simple-icons/blob/16.41.0/icons/astro.svg), CC0 1.0. Brand trademarks belong to their respective owners. Path optimized with SVGO.

## Browser coverage, 2026-12-28

Started 2026-12-28T00:23:30Z. Development baseline and fixed replay each had 3/3 positives and 0/0 control matches. Added 4/4 positives and 0/3 control matches. Final total was 7/7 positives and 0/3 control matches. No fixed regressions or added failures. One rule iteration.

The [publisher homepage](https://astro.build/) declared Astro v7.5.2 with scoped attributes and an /_astro/ stylesheet. A generator-free static reduction needs both scope and asset. A theme path alone activated only supporting evidence. Client island metadata remains independently detectable. [Astro 5.13.5](https://www.npmjs.com/package/astro/v/5.13.5) and [@astrojs/runtime 0.1.4](https://www.npmjs.com/package/@astrojs/runtime/v/0.1.4) used by the 7.5.2 distribution emit the paired attributes in server/render/server-islands.js and remove the module on successful replacement. Check the remaining helper for both its name and Astro boundary text.

The local fetch and module removal were simulated. The browser fixture replays the resulting helper state, already present before runtime diff. A generic island ID did not match. No secondary findings. Full server execution and alternate CSP transforms remain untested. Comments could copy both strings. The generic replacement function alone is weak. A markerless static document or an island with all scripts removed remains ambiguous.

Original reduced fixtures and rules. Existing icon retained. Development evidence only.
