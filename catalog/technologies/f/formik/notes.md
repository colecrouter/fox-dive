# Formik

Started 2026-12-28T22:17:42Z on revision `bd26afa` (experimental entry digest `4f215eb7dc95a04c28788f7a4e9997a37e8ea29d1cdd3fe143b5c99848cb62e5`). Baseline development freeze had 3 cases (2/2 positives, 0/1 false positives, 0 skipped). Scope covers Formik JavaScript reference attribution in bundled applications and published browser builds while remaining `experimental` so production artifacts stay unchanged.

## Value and sources

- Product: [Formik](https://formik.org/) (`formik`, Apache-2.0, npm `2.4.9` current / `2.3.3` older in `javascript/references.lock`).
- Primary public source: `https://unpkg.com/formik@2.4.9/dist/formik.esm.js` and published npm archives (`formik@2.0.8`, `2.1.5`, `2.2.9`, `2.3.3`, `2.4.0`, `2.4.6`, `2.4.9`).
- Public attribution record: [secondary-attribution.md](../../../../docs/research/secondary-attribution.md) documented six development-only Formik false positives (`RW2`, `BZ1`, `BZ2`, `BZ4`, `EX1`, `EXD`) and two original helper collisions (`RR0`, `BZ3`), all qualifying on base votes 17 and 18 (`_extends` and `_objectWithoutPropertiesLoose`).

## Variants, channels, lookalikes and rejected signals

- **Variants tested**:
  1. **Bundled applications**: `useFormik`, `<Formik>`/`<Form>`/`<Field>`, `useField`, `withFormik`, `FieldArray`, `FastField`, `ErrorMessage`, `connect`, across esbuild (ESM/IIFE/CJS, dev and minified), SWC minified, and Vite 8 / Rolldown (dev and oxc-minified) across Formik 2.2.9–2.4.9.
  2. **Published browser builds**: Unmodified npm dist files (`formik.esm.js`, `formik.cjs.development.js`, `formik.cjs.production.min.js`, plus `formik.umd.development.js` and `formik.umd.production.min.js` on 2.0.8–2.1.5) across 7 releases (25 files total).
- **Channels**: JavaScript AST function fingerprints only. DOM, CSS, runtime, timing, Server-Timing, and response headers are not applicable because Formik renders caller-supplied markup/styles and keeps state inside React Context closures.
- **Lookalikes and shared-code controls**:
  - Babel runtime 7.12.5 helpers (`_extends`, `_objectWithoutPropertiesLoose`), which previously confirmed Formik in development mode and matched `dayjs`, `gsap`, `luxon`, and `mixpanel-browser` across a 74,387-file scan of installed `node_modules`.
  - Documented `deepmerge` `combineMerge` (`arrayMerge` + `arrayMerge.merge`) and React Hooks FAQ `useEventCallback` (`useEventCallback` + inner closure), each of which previously formed a two-group Formik collision on its own.
  - Generic DOM/path/object/array/event/HOC helpers (`getActiveElement`, `getIn`, `setIn`, `setNestedObjectValues`, `prepareDataForValidation`, `getValueForCheckbox`, `move`, `swap`, `copyArrayLike`, `createAlterationHandler`, `preventDefault`/`stopPropagation`, `connect.C`, `withFormik` default non-function prop copier).
  - Competing form and validation libraries (`react-hook-form`, `yup`, `zod`) and Formik's own runtime dependencies (`lodash-es`, `deepmerge`, `react`).
- **Rejected signals**:
  - Removed 91 reference keys across 22 generic/shared helper groups and 12 generic inner callbacks/variants (`@line` 11, 35, 126, 143, 186, 232, 398 readable/esbuild, 406, 407, 436, 486, 487, 522, 564, 788, 959, 980, 1031, 1155, 1163, 1185, 1187, 1213, 1256, 1262, 1432, 1519, 1541, 1548, 1566, 1583, 1750, 1773, 1874).
  - Kept the SWC variant of `@line` 398 because SWC inlines the full `formikReducer` switch with all 14 Formik action strings (`SET_VALUES`, `SET_FORMIK_STATE`, `RESET_FORM`, `SUBMIT_ATTEMPT`, etc.).
- **Cheapest distinguishing test**: Compile a minimal React app importing `@babel/runtime@7.12.5` `_extends` + `_objectWithoutPropertiesLoose` (or `deepmerge` `combineMerge` + React `useEventCallback`) alongside a minimal `useFormik` React form; confirm 0 Formik votes on the helper controls and >=2 Formik-specific base votes on `useFormik` and on unmodified `formik.cjs.production.min.js`.

## Iterations and gap register

- **Iteration 1**: Narrowed `javascript/references.js` from 234 keys in 53 groups to 143 keys in 31 Formik-specific groups. Added 13 development cases in `evaluation.json` (7 positives across bundled APIs and published ESM/CJS builds, 6 controls covering Babel helpers, generic helper utilities, React Hook Form, lodash-es, and Yup).
- **Pre-submit matrix**: 25/25 published builds (2.0.8–2.4.9, 4–13 groups), 28/28 esbuild/SWC API bundles (7–23 groups), 14/14 Vite/Rolldown dev/min API bundles (2–6 groups), 0/4 adversarial controls (0 groups), and 0 hits on the Babel 7.12.5 differential.
- **Risks & next experiments**:
  1. In unminified Vite/Rolldown builds importing only a leaf API (`useField`, `FieldArray`, `FastField`, `ErrorMessage`) without `useFormik`, only 2 Formik-specific groups (`FieldArrayInner.insert` and `FieldArrayInner.unshift`) fire because Rollup/Rolldown preserves `React.useContext` rather than esbuild's `(0, import_react.useContext)` wrapper. Next experiment if independent validation reveals a Rollup/Vite/Webpack leaf-API miss: collect observations on an additional non-CJS-wrapped ESM build or published `formik.cjs.production.min.js` entry via `references.json` `current`.
  2. Formik v1.x (class-based `<Formik>` prior to hooks) is out of scope for this v2.x coverage pass; test separately if v1 coverage is requested.
  3. Promotion from `experimental` to `supported` still needs a promotion decision and popup artwork disposition.

## Disposition

This selection replaced the earlier experimental candidate at `6564064`, which stays on its research branch. It is the smaller change, and a fresh independent holdout passed both claims: 4/4 bundled and 4/4 published positives, 0/12 controls, after one overlap exclusion. The baseline matched one of those published controls. Production output is unchanged.

TODO: standalone leaf imports such as `useField` can fall to 0–1 votes under Rollup or Vite. Next, collect one non-CommonJS-wrapped leaf build and add a Formik-specific reference for it.
