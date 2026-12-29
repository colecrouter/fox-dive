# GOV.UK Frontend

Checked the [published CSS](https://unpkg.com/govuk-frontend@6.6.0/dist/govuk/govuk-frontend.min.css) in Chromium. GOV.UK Frontend rules style several form, skip link or main layout elements. A copied skip link or the older GOV.UK Elements classes alone cannot trigger it. CDN matches require a listed package file. Self-hosted subsets can miss when the selected groups are absent. The rules and inert examples are original. No upstream styles are bundled.

With the compiled catalog in Chromium, every listed CSS file matched this entry. Controls included daisyui, foundation-sites, picocss, primer-css, purecss, uswds, Bootstrap 5.3.9, Bulma 1.0.4, Normalize.css 8.0.1, Spectre.css 0.5.9, Tachyons 4.12.0, Pure 3.1.0 base, Pico 2.1.1 colors and daisyUI 5.8.3 themes. None matched.

## Popup icon

Use the outline fallback. The [GOV.UK crown](https://github.com/alphagov/govuk-frontend/blob/62070ee7343e6b35f3cca7d8bc3524a12fa6219a/dist/assets/images/favicon.svg) represents government identity. The [Open Government Licence exclusions](https://www.nationalarchives.gov.uk/doc/open-government-licence/version/3/) cover standalone public-sector logos and crests. No separate permission for this placement was identified.
