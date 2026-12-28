# petite-vue

[Publisher or release](https://github.com/vuejs/petite-vue) · [Project](https://github.com/vuejs/petite-vue)

The 0.4.1 private ESM mount removes directive evidence and exposes no required global. This rendered miss needs a bundle signature. Treat full Vue and Alpine separately.

Pair v-scope with a Vue lifecycle listener on the same element. A bare scope or v-text can appear in other templates.

Both 0.3.0 and 0.4.1 IIFEs supplied PetiteVue.createApp and reactive before mounting. The ESM path can hide both.

Compared explicit package CDN declarations with simulated script timing after element removal. Private URLs remain outside these checks.

## Development comparison

Started 27 December 2026 at 23:58 UTC on `3316a8d`. The ID was absent. One page-rule iteration. Fixed positives went from 3/4 to 3/4. Control hits went from 0/3 to 0/3. Added positives matched in 1/1 cases. No fixed regressions. Page counts exclude boolean fixtures and separate bundle probes.

Original rules and reduced cases. No vendor source retained.

## Popup icon

The [Vue artwork](https://github.com/vuejs/art) represents the larger framework. The petite-vue repository supplies no distinct licensed mark. The PV badge uses original path lettering under the project MIT license. It is an internal identifier, with no official brand artwork.

## Chromium development comparison, 28 December 2026

At 05:32 UTC on `981d491`, the freeze matched 4/5 positives and 0/3 controls. All fixed outcomes held. The added cases matched 1/1 positives and 0/1 controls.

The host exposes the unmodified UMD export of petite-vue 0.4.1 and binds an output attribute. Its two runtime functions gave a Probable finding. Vue 3.5.48 compiles the same template and identified Vue alone. The first Vue control imported a re-export whose package contributed no bytes, so the retained control uses the full browser build. The frozen private petite-vue case remains unmatched after mounting consumes the initial directive. No public binding or JavaScript match survives.
