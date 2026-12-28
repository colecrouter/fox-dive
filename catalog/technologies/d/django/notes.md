# Django rendered markup

Started 2026-12-21 22:43 UTC. New ID, frozen with an inert draft. [Reference](https://docs.djangoproject.com/en/6.0/howto/csrf/).

Django 5.2.20 Engine with RequestContext and the csrf_token tag emitted the distinctive hidden field. Compare the [4.2 convention](https://docs.djangoproject.com/en/4.2/ref/csrf/) and a nested admin form. A visible input, a GET form and a generic csrf_token are insufficient.

Local Django middleware emitted csrftoken when a token was requested, omitted it on a plain response and used a configured replacement name. Asset delivery and browser helpers are separate from the server output. No browser global or observed request was required. The rule only tests markup structure. Static copies can preserve it, so the finding is Probable. Plain pages without these helpers remain out of scope.

One iteration on fixed development inputs recovered 3/3 missing-rule cases from 0/3. All matched at Probable. Target controls stayed at 0/5 with no added cases. No secondary matches. No independent validation. See the [separate ambiguous responses](../../../../tests/infrastructure/frameworks.json) for coverage limits.

## Phase 5.7

Started 2026-12-21 23:06 UTC. Frozen baseline matched 3/3 positives and 0/5 controls. Compare [admin base templates](https://github.com/django/django/blob/stable/5.2.x/django/contrib/admin/templates/admin/base.html) with themed dashboards. Require conventional static assets together with a login form or navigation markers. Reject a title or a stylesheet alone.

One development pass retained 3/3 positives with 0/5 control activations. Added cases matched 3/3 positives and 0/3 controls. No secondary findings. The disclosed title and stylesheet fragment still lacks corroborating structure (ambiguous attribution).

## Popup icon

[Simple Icons 16.41.0](https://github.com/simple-icons/simple-icons/blob/16.41.0/icons/django.svg), CC0 1.0. Brand trademarks belong to their respective owners. Path optimized with SVGO.

## Browser coverage review

Started 2026-12-28T00:23:37Z. django 6/6 positives, 0/0 false positives

Reviewed release sources

- https://raw.githubusercontent.com/django/django/5.2/django/contrib/admin/templates/admin/base.html
- https://raw.githubusercontent.com/django/django/5.2/django/contrib/admin/templates/admin/nav_sidebar.html
- https://raw.githubusercontent.com/django/django/5.2/django/contrib/staticfiles/storage.py

Compare CSRF forms and stock admin layouts with manifest-hashed CSS or custom themes. Sidebar controls can survive a theme replacement. A copied field name or one asset path has weaker attribution.

[CSRF configuration](https://docs.djangoproject.com/en/5.2/howto/csrf/) and the 5.2 admin source. The browser case preserves the stock sidebar without a stylesheet.

A custom theme can preserve the sidebar while renaming CSS. Replacing both loses this evidence. A copied hidden POST field remains indistinguishable. Cookie-only APIs expose neither form nor navigation.

No secondary findings. A separate static copy of the complete hidden field inside a POST form activated djangoForm at Probable. This is an attribution collision if server ownership is the label. A field copied into a search form stayed clear. Keep the existing field rule under review.

One development iteration retained 6/6 fixed positives with 0/0 fixed control activations. Added 2/2 positives and 0/4 control activations. No fixed regressions, recoveries or new failures. Focused fixtures passed.

## Original fullstack review

The [initial independent comparison](../../../../docs/research/fullstack-validation.md#independent-results) recorded 0/1 positives and no eligible controls after 2 exclusions. The separate supplemental comparison recorded 2/3 positives and 0/2 control hits.
