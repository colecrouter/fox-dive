# Laravel rendered markup

Started 2026-12-21 22:43 UTC. New ID, frozen with an inert draft. [Reference](https://livewire.laravel.com/docs/3.x/hydration).

Local Laravel 10.50.5 with Livewire 3.8.15 mounted a sample component and produced three attributes on its root. Compare [Livewire 2.12.8](https://github.com/livewire/livewire/blob/v2.12.8/src/Response.php) initial data. A Blade csrf_field alone, a component ID or wire directive is insufficient. This covers Livewire output within Laravel, not general Blade rendering.

The session name can be customized. A generic XSRF-TOKEN alone is ambiguous. Asset delivery and browser helpers are separate from the server output. No browser global or observed request was required. The rule only tests markup structure. Static copies can preserve it, so the finding is Probable. Plain pages without these helpers remain out of scope.

One iteration on fixed development inputs recovered 3/3 missing-rule cases from 0/3. All matched at Probable. Target controls stayed at 0/5 with no added cases. No secondary matches. No independent validation. See the [separate ambiguous responses](../../../../labs/workflow/infrastructure/frameworks.json) for coverage limits.

## Phase 5.7

Started 2026-12-21 23:06 UTC. Frozen baseline matched 3/3 positives and 0/5 controls. [Welcome templates](https://github.com/laravel/laravel/blob/12.x/resources/views/welcome.blade.php) change between releases. Documentation and training links in a resource directory can copy the same structure. Test a copied link set and keep it below threshold.

One development pass retained 3/3 positives with 0/5 control activations. The added control stayed clear. No secondary findings.

## Popup icon

[Font Awesome Free 7.3.1](https://github.com/FortAwesome/Font-Awesome/blob/7.3.1/svgs/brands/laravel.svg), © 2026 Fonticons, Inc. The path is unchanged. The fill is recolored for the light popup. [CC BY 4.0 attribution](../../../../apps/extension/public/ICON-CREDITS.txt) ships with the extension.
