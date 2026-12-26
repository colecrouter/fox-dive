# Mailchimp

Mailchimp script on chimpstatic.com at /mcjs-connected/js/users/*. A standalone newsletter link does not establish the connected-site script.

Evidence checked 2026-12-20 against [source 1](https://mailchimp.com/developer/marketing/api/connected-sites/create). Fixtures are original minimal examples.

[Candidate favicon](https://mailchimp.com/cdn/product/plums/3a3e92cfc284c7bc.ico) from the publisher or parent brand. No artwork included. Review usage rights before distribution.

## Phase 4.5 development, 2026-12-21

Started at 17:13 UTC. Fixed 1/3 positives, 0/5 control matches. Compare validation scripts on shared S3 with publisher assets and hosted subscription forms. A generic subscribe path and email field are insufficient. https://mailchimp.com/help/add-a-signup-form-to-your-website/

Two iterations. Fixed 3/3 positives, 0/5 false positives. Added 3/3 positives, 0/5 false positives. No regressions. First iteration recovered the shared S3 validation script. The remaining hosted form needed a URL-aware check. The second iteration constrained method, HTTPS domain, path and email field. A form is evidence of integration only. Development cases only.

## Popup icon

[Font Awesome Free 7.3.1](https://github.com/FortAwesome/Font-Awesome/blob/7.3.1/svgs/brands/mailchimp.svg), © 2026 Fonticons, Inc. Recolored for the light popup. Path optimized with SVGO. [CC BY 4.0 attribution](../../../../apps/extension/public/ICON-CREDITS.txt) ships with the extension.
