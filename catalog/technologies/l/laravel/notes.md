# Laravel rendered markup

Started 2026-12-21 22:43 UTC. New ID, frozen with an inert draft. [Reference](https://livewire.laravel.com/docs/3.x/hydration).

Local Laravel 10.50.5 with Livewire 3.8.15 mounted a sample component and produced three attributes on its root. Compare [Livewire 2.12.8](https://github.com/livewire/livewire/blob/v2.12.8/src/Response.php) initial data. A Blade csrf_field alone, a component ID or wire directive is insufficient. This covers Livewire output within Laravel, not general Blade rendering.

The session name can be customized. A generic XSRF-TOKEN alone is ambiguous. Asset delivery and browser helpers are separate from the server output. No browser global or observed request was required. The rule only tests markup structure. Static copies can preserve it, so the finding is Probable. Plain pages without these helpers remain out of scope.

One iteration on fixed development inputs recovered 3/3 missing-rule cases from 0/3. All matched at Probable. Target controls stayed at 0/5 with no added cases. No secondary matches. No independent validation. See the [separate ambiguous responses](../../../../labs/workflow/infrastructure/frameworks.json) for coverage limits.
