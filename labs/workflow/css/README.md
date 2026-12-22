# Phase 5.9 — CSS fingerprints

The [collector](../../../packages/browser/discover.mjs) matches exact selector, property and value triples from readable CSS rules. A stylesheet can identify a theme even on an empty page. No active component, package ownership or exact version is inferred. Detection needs no new permission, stylesheet request or third-party service.

## Selecting patterns

[Candidate extraction](candidates.mjs) parses local distributions with Chromium using a detached stylesheet. It intersects triples across positive inputs, then subtracts those present in any control. Review what remains. Prefer component-specific structures across several selectors. Reject common layout helpers, standalone class names and renamed variants that merely repeat one convention. Keep one declaration per distinct selector. Only the reviewed subset goes into the catalogue.

The [replay](replay.mjs) verifies every shipped triple survives the intersection and subtraction. The control panel includes Element UI, Quasar, UIkit, Vuetify and the other pilot technology. Bootstrap 5.3.9 and 4.6.2 shared 1,406 eligible triples. Controls removed 252. Element Plus 2.14.10 and 2.9.7 shared 6,899 and controls removed 3,286. The catalogue retains just 15 patterns across three fingerprints.

| Fingerprint | Threshold | Alternate release result |
| --- | --- | --- |
| Bootstrap components | 4 of 6 | Full and minified 4.6.2 activate the fingerprint. Grid and reboot do not. |
| Element Plus switch | 3 of 4 | Full 2.9.7 and switch CSS activate the fingerprint. |
| Element Plus rating | 3 of 5 | Full 2.9.7 and rating CSS activate the fingerprint. Button-only CSS activates neither. |

The alternate releases contributed to pattern selection. These are development checks. Partial builds are real package distributions whose missing signatures illustrate coverage limits. They are excluded from negative control counts.

## Browser comparison

The frozen sets retained 14/16 Element Plus and 17/18 Bootstrap positives with no target matches on 17 and 16 respective controls. Of the added rendered cases, the two styled components and full Element Plus theme moved from 0/3 to 3/3. The two Bootstrap v5 examples remained 2/2 through existing variable checks. Each target had five additional control stylesheets with no target findings. No theme was added to previously frozen cases. See the [Element Plus](../../../catalog/technologies/e/element-plus/notes.md) and [Bootstrap](../../../catalog/technologies/b/bootstrap/notes.md) notes.

The matcher cannot inspect blocked or removed sheets. Selector rewriting, custom themes, partial distributions and CSSOM serialization differences can prevent matches. Rules can also appear in inactive media queries or copied CSS. The current scope excludes imports and shadow roots. Tailwind's generated utility output needs a separate study across project configurations.

## Reproduce

Use the root build, Chromium for Playwright and the existing pilot dependencies. Keep alternate distributions outside the project. The replay blocks browser network access.

```sh
npm run build
npm ci --prefix labs/pilot
alternate="$(mktemp -d)"
npm install --prefix "$alternate" --ignore-scripts --legacy-peer-deps bootstrap@4.6.2 element-plus@2.9.7
node labs/workflow/css/replay.mjs "$alternate/node_modules"
npm run evaluate -- element-plus --render
npm run evaluate -- bootstrap --render
```

To inspect candidates from another set of trusted local releases, run `node labs/workflow/css/candidates.mjs first.css second.css --controls similar.css other.css`. Candidate counts describe exact serialized declaration triples. The runtime threshold counts distinct selectors.

## Independent validation

The [blind trial and release sweep](validation/README.md) compare existing checks, combined detection and fingerprints alone on the same stylesheets. The blind trial gained six full distributions and no partial builds.
