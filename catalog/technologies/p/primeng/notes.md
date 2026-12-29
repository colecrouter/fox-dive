# PrimeNG

Reviewed the [published package](https://www.npmjs.com/package/primeng) and [project](https://primeng.dev/). primeng 22.1.6 `fesm2022/primeng-usestyle.mjs` assigns the product-specific style ID attribute. See also the sibling mounts in [PrimeReact](../../p/primereact/notes.md). All three suites share button classes and pass-through attributes. Unstyled builds and extracted styles can leave no attributable element.

The dialog check follows primeng 22.1.6 `fesm2022/primeng-dialog.mjs`. Both the accessible label reference and title ID must follow the `pn_id_…_header` convention. Custom IDs and headless templates can bypass this check.

Fixtures are original markup. Copied markup can match without a running application.

[PrimeUI](https://primeui.dev/nextchapter) is the licensing brand for the library family. Shared PrimeUI branding or theme assets alone cannot identify this framework integration.

## Popup icon

Use the outline fallback. [PrimeTek’s General Terms §12](https://primeui.dev/eula/community) reserve rights in logos and icons unless expressly granted. The [Simple Icons 16.41.0 drawing](https://github.com/simple-icons/simple-icons/blob/16.41.0/icons/primeng.svg) carries the pack’s CC0 dedication, but its [disclaimer](https://github.com/simple-icons/simple-icons/blob/16.41.0/DISCLAIMER.md) leaves brand permissions to users. [Devicon 2.17.0](https://github.com/devicons/devicon/tree/v2.17.0/icons/primeng) also supplies the mark, but [its terms](https://devicon.dev/) defer to the owner’s brand policy. No separate grant for bundling this mark in the popup was identified. The PrimeFaces mark would identify a different component suite.
