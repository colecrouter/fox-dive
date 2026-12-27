# Ruby on Rails rendered markup

Started 2026-12-21 22:43 UTC. New ID, frozen with an inert draft. [Reference](https://api.rubyonrails.org/v8.0.1/classes/ActionView/Helpers/CsrfHelper.html).

Rails Action View 6.1.7.3 csrf_meta_tags rendered the paired head declarations with a stub token and the standard parameter name. Compare the Rails 8 helper documentation. Turbo alone is portable, and other frameworks also emit csrf-token. Custom parameter names remain ambiguous.

Application-specific session names offer no fixed attribution. Only the helper was executed, without a full application. Asset delivery and browser helpers are separate from the server output. No browser global or observed request was required. The rule only tests markup structure. Static copies can preserve it, so the finding is Probable. Plain pages without these helpers remain out of scope.

One iteration on fixed development inputs recovered 3/3 missing-rule cases from 0/3. All matched at Probable. Target controls stayed at 0/5 with no added cases. Hotwire Turbo appeared independently on both the Turbo layout and the Turbo-only control. No independent validation. See the [separate ambiguous responses](../../../../tests/infrastructure/frameworks.json) for coverage limits.

## Popup icon

[Source artwork](https://github.com/rails/website/blob/288c1df571cb63ad83fa26cdb82ae9ea573005be/assets/images/favicon.png) from the Rails website. [Referential logo use](https://rubyonrails.org/trademarks). The original favicon identifies Ruby on Rails in the results list. No changes. See the [packaged credits](../../../../apps/extension/public/ICON-CREDITS.txt).
