# Elm

The [Elm interop guide](https://guide.elm-lang.org/interop/) shows initialization. I used [compiler 0.19.1](https://github.com/elm/compiler/tree/0.19.1) with elm/core 1.0.5 and elm/html 1.0.0. Main rendered a div, optimized Panel rendered text, and optimized Worker used Platform.worker. Each exported a module with init. Worker is a positive for the language runtime without evidence of a rendered interface.

Inspect the conditional that merges into an existing Elm namespace or assigns the same exports to that namespace. Terser and esbuild change bracket access to dot access and can inline the merge function. The check does not depend on a module name or debug strings. Generic init methods and an elm mount ID are ambiguous. The Main global and inline initialization offer page evidence when script bodies cannot be read. Other module names depend on accessible compiled code.

The isolated native parser matched all eight builds. These included the three original compiler outputs, Terser 5.51.4 compression and mangling of each, and esbuild 0.28.2 minified bundles of Main and Panel. Lit, Polymer and native custom-element bundles stayed clear. In Chromium, Main and Panel rendered text and Worker left the document unchanged. Terser retained the corresponding global exports. The esbuild wrappers hid them, isolating the value of the structural rule.

Original rules and reduced fixtures. Third-party builds stayed outside the repository.

## Development comparison

Started 2026-12-27 at 23:54 UTC on 3316a8d. There was no existing ID or development set. The draft with initial page evidence matched 2/3 fixed positives. One iteration recovered one missing-rule case for 3/3. All 3 controls stayed clear, with no regressions or added cases. There were no secondary findings. These are development checks, including reduced browser states.

## Popup icon

[Simple Icons 16.41.0](https://github.com/simple-icons/simple-icons/blob/16.41.0/icons/elm.svg), CC0 1.0. Brand trademarks belong to their respective owners. Path optimized with SVGO.
