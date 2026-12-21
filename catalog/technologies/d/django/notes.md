# Django rendered markup

Started 2026-12-21 22:43 UTC. New ID, frozen with an inert draft. [Reference](https://docs.djangoproject.com/en/6.0/howto/csrf/).

Django 5.2.20 Engine with RequestContext and the csrf_token tag emitted the distinctive hidden field. Compare the [4.2 convention](https://docs.djangoproject.com/en/4.2/ref/csrf/) and a nested admin form. A visible input, a GET form and a generic csrf_token are insufficient.

Local Django middleware emitted csrftoken when a token was requested, omitted it on a plain response and used a configured replacement name. Asset delivery and browser helpers are separate from the server output. No browser global or observed request was required. The rule only tests markup structure. Static copies can preserve it, so the finding is Probable. Plain pages without these helpers remain out of scope.

One iteration on fixed development inputs recovered 3/3 missing-rule cases from 0/3. All matched at Probable. Target controls stayed at 0/5 with no added cases. No secondary matches. No independent validation. See the [separate ambiguous responses](../../../../labs/workflow/infrastructure/frameworks.json) for coverage limits.
