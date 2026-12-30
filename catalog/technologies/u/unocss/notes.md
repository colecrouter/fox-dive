# UnoCSS

The [browser runtime documentation](https://unocss.dev/integrations/runtime) and `@unocss/runtime@66.15.0` package identify five browser runtime builds. Package CDN checks use those filenames. Preset modules and the separate reset package are controls because they can be loaded without starting the runtime.

Minified output from `@unocss/preset-wind3@66.15.0` and `@unocss/preset-wind4@66.15.0` declares `--un-ring-*` alongside `--un-border-spacing-*` or `--un-translate-*` in default preflights and in output for the corresponding utility families. The two groups are required for a probable result. The reduced fixtures use original values and cover plain and nested declarations. Tailwind and Windi CSS share utility names and use `--tw-*` for comparable effects. The package and CSS channels each qualify independently.

Small builds without these preflight declarations, custom presets and builds with a different variable namespace can miss. Copied UnoCSS declarations can qualify because the observable artifact is the emitted style. TODO: look for a second independent marker in real deployments using older or customized presets before extending detection.

## Generated output review

In Chromium, both Wind presets qualified with default preflights for `flex p-4` and for a build that also used ring, spacing, shadow, filter and translation utilities. The `flex p-4` output with preflights disabled abstained for both presets. Tailwind CSS 4.3.5, Windi CSS 3.5.6 and Panda CSS 2.8.0 generated controls yielded no UnoCSS finding. The CDN cases may also identify jsDelivr as the asset host.

## Popup icon

Original Fox Dive letter badge under the repository MIT license for the compact popup slot. The [publisher mark](https://github.com/unocss/unocss/blob/fc2ed5bb6019b45565ff5293d4b650522f1b79b4/playground/public/icon.svg) was reviewed and the badge uses independently drawn lettering.
