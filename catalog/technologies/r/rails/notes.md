# Ruby on Rails rendered markup

Started 2026-12-21 22:43 UTC. New ID, frozen with an inert draft. [Reference](https://api.rubyonrails.org/v8.0.1/classes/ActionView/Helpers/CsrfHelper.html).

Rails Action View 6.1.7.3 csrf_meta_tags rendered the paired head declarations with a stub token and the standard parameter name. Compare the Rails 8 helper documentation. Turbo alone is portable, and other frameworks also emit csrf-token. Custom parameter names remain ambiguous.

Application-specific session names offer no fixed attribution. Only the helper was executed, without a full application. Asset delivery and browser helpers are separate from the server output. No browser global or observed request was required. The rule only tests markup structure. Static copies can preserve it, so the finding is Probable. Plain pages without these helpers remain out of scope.

One iteration on fixed development inputs recovered 3/3 missing-rule cases from 0/3. All matched at Probable. Target controls stayed at 0/5 with no added cases. Hotwire Turbo appeared independently on both the Turbo layout and the Turbo-only control. No independent validation. See the [separate ambiguous responses](../../../../tests/infrastructure/frameworks.json) for coverage limits.

## Popup icon

[Source artwork](https://github.com/rails/website/blob/288c1df571cb63ad83fa26cdb82ae9ea573005be/assets/images/favicon.png) from the Rails website. [Referential logo use](https://rubyonrails.org/trademarks). The original favicon identifies Ruby on Rails in the results list. No changes. See the [packaged credits](../../../../apps/extension/public/ICON-CREDITS.txt).

## Browser coverage review

Started 2026-12-28T00:23:33Z. rails 3/3 positives, 0/3 false positives

Reviewed release sources

- https://raw.githubusercontent.com/rails/rails/v7.1.5/actionview/lib/action_view/helpers/form_tag_helper.rb
- https://raw.githubusercontent.com/rails/rails/v7.1.5/actionview/lib/action_view/helpers/form_helper.rb

Compare paired Action View metadata and token-bearing submit helpers with remote UJS forms and Turbo streams. Client controllers, remote flags and disabled buttons are portable.

[Turbo stream actions](https://turbo.hotwired.dev/handbook/streams) and Action View 7.1.5 submit_tag. Browser streams bypass head metadata.

Tokenless remote forms, Turbo alone and custom submit buttons without the metadata remain ambiguous. The extra selector requires the default commit input plus a hidden authenticity field.

Hotwire Turbo is expected on the Turbo frame fixture and the Turbo-only control. Both browser recipes import Turbo 8.0.23 and call renderStreamMessage. Each runtime diff adds window.Turbo and shows 143 changes. The turboGlobal signal alone gave no secondary decision. Only the inserted Action View form activated railsSubmit. Stimulus markup is inert here. No UJS bundle was executed.

One development iteration retained 3/3 fixed positives with 0/3 fixed control activations. Added 2/2 positives and 0/3 control activations. No fixed regressions, recoveries or new failures. Focused fixtures passed.

## Original fullstack review

The [initial independent comparison](../../../../docs/research/fullstack-validation.md#independent-results) recorded 0/2 positives and 0/1 control hits after 1 exclusion. The [follow-up public sample](../../../../docs/research/fullstack-validation.md#additional-public-application-audit) found two CSRF pairs in three pages with 0/4 control hits. The anonymous route without the pair missed.
