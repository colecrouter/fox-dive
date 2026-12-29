# PrimeVue

Reviewed the [published package](https://www.npmjs.com/package/primevue) and [project](https://primevue.org/). @primevue/core 5.0.6 `usestyle/index.mjs` assigns the product-specific style ID attribute. See also the sibling mounts in [PrimeReact](../../p/primereact/notes.md). All three suites share button classes and pass-through attributes. Unstyled builds and extracted styles can leave no attributable element.

The dialog check follows primevue 5.0.6 `dialog/index.mjs` and @primevue/core `basecomponent/index.mjs`. Both the accessible label reference and title ID must follow the `pv_id_…_header` convention. Custom IDs and headless templates can bypass this check.

Fixtures are original markup. Copied markup can match without a running application.

[PrimeUI](https://primeui.dev/nextchapter) is the licensing brand for the library family. Shared PrimeUI branding or theme assets alone cannot identify this framework integration.

## Popup icon

Use the outline fallback. [PrimeTek’s General Terms §12](https://primeui.dev/eula/community) reserve rights in logos and icons unless expressly granted. The [Simple Icons 16.41.0 drawing](https://github.com/simple-icons/simple-icons/blob/16.41.0/icons/primevue.svg) carries the pack’s CC0 dedication, but its [disclaimer](https://github.com/simple-icons/simple-icons/blob/16.41.0/DISCLAIMER.md) leaves brand permissions to users. No separate grant for bundling this mark in the popup was identified. The PrimeFaces mark would identify a different component suite.
