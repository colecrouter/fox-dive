# GitHub Pages

Phase 7 closeout started 2026-12-24 02:00 UTC. New entry, no previous detector.
The [default site URLs](https://docs.github.com/en/pages/getting-started-with-github-pages/what-is-github-pages)
and the 14 pinned deployment records support one account label under
github.io. A project path is optional. Custom domains cannot be attributed
this way. Links, asset hosts and GitHub repository references are insufficient.
No product-specific client runtime, stylesheet or markup is required.

One rule recovered 3/3 missing development matches from 0/3 with 0/6
false positives. Chromium also matched all 24 candidate locations,
including the 14 pinned routes, using locally fulfilled blank pages.
This verifies URL handling only. All candidates came from GitHub Pages
by design. The result cannot estimate hosting accuracy on a mixed sample.

## Custom domains in Deep Dive

Investigation started 2027-01-02 04:55 UTC. The frozen development baseline
matched 3/3 default-domain positives and activated 0/2 controls. One rule
iteration preserved those results and matched all three added custom-domain
response profiles, with 0/4 added control activations.

The [daisyUI docs](https://daisyui.com/docs/colors/) deploy via
[GitHub Pages](https://github.com/saadeghi/daisyui/blob/master/.github/workflows/deploy-docs.yml)
and return the Pages cache headers through Cloudflare. Direct responses from
[jekyllrb.com](https://jekyllrb.com/) and
[choosealicense.com](https://choosealicense.com/) showed the same cache fields.
GitHub.com and api.github.com both returned X-GitHub-Request-Id and
X-GitHub-Edge-Region. The raw-file host also used the Fastly cache chain,
so the rule requires X-Proxy-Cache alongside the request marker and chain.
The matcher emits a boolean and keeps request IDs out of results.

Custom domains with headers stripped or rewritten by a proxy may still be
missed. Rescan has no response headers. The added cases replay redacted
responses and do not measure independent accuracy. Rendered markup, runtime
and asset requests do not establish the document's hosting provider.

## Popup icon

[Font Awesome Free 7.3.1](https://github.com/FortAwesome/Font-Awesome/blob/7.3.1/svgs/brands/github.svg), © 2026 Fonticons, Inc. Recolored for the light popup. Path optimized with SVGO. [CC BY 4.0 attribution](../../../../apps/extension/public/ICON-CREDITS.txt) ships with the extension.
