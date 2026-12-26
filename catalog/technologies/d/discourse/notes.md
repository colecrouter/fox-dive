# Discourse

This entry covers the forum application and documents served by its embed application. It keeps the third-party host of an embedded discussion clear. Discourse 3.3.0 and 3.5.0 emit explicit generator metadata and place preloaded data in a namespaced nested asset container before Ember initializes. The crawler route instead emits a crawler body, main outlet and specially marked topic post. The embedded document initially declares referer metadata followed by a marked `embed-application` entrypoint. The embed does not include the forum generator. [3.3 application layout](https://github.com/discourse/discourse/blob/v3.3.0/app/views/layouts/application.html.erb) · [3.5 application layout](https://github.com/discourse/discourse/blob/v3.5.0/app/views/layouts/application.html.erb) · [3.5 generator](https://github.com/discourse/discourse/blob/v3.5.0/app/views/layouts/_head.html.erb) · [3.5 crawler layout](https://github.com/discourse/discourse/blob/v3.5.0/app/views/layouts/crawler.html.erb) · [3.5 crawler topic template](https://github.com/discourse/discourse/blob/v3.5.0/app/views/topics/show.html.erb) · [3.5 embed layout](https://github.com/discourse/discourse/blob/v3.5.0/app/views/layouts/embed.html.erb) · [3.5 entrypoint helper](https://github.com/discourse/discourse/blob/v3.5.0/app/helpers/application_helper.rb)

An Ember view, a generic main outlet, a standalone preloaded-data attribute or a host page with an embed are insufficient. Fixtures use original markup, placeholder asset names and synthetic data. The Chromium cases compare local Discourse shell and Ember-style markup without executing the upstream applications. [Embedding comments on another website](https://meta.discourse.org/t/embed-discourse-comments-on-another-website-via-javascript/31963)

Discourse asset URLs can point to the site's configured origin or CDN and their build names vary. The simulated timing-only startup case remains unresolved because a narrowly scoped passive rule for the variable host and asset path is unsupported. A fetch using that path stays clear. Crawler index routes without generator metadata and without a topic post, heavily customized layouts, and frames hidden from a main-document scan remain coverage gaps.

## Development checks

Research began 2026-12-26 at 06:32 UTC at revision `fc173a1`. The installed catalog returned an unknown ID. The generator-only freeze scored 1/9 positives and 0/10 false positives. One iteration recovered seven markup or Chromium cases, reaching 8/9 positives and 0/10 false positives. The first reasons were the generator, nested preloaded data, crawler topic or marked embed with referer metadata. The Ember metadata control also reported Ember.js. Focused fixtures passed 4 positives and 7 controls.

The 06:49 UTC freeze repeated 8/9 and 0/10. One iteration added a legacy shell check pairing nonempty preloaded data with a relative fingerprinted `start-discourse-` script preload. Both appear in a historical capture. The development fixture uses original markup. Either signal alone is supporting only. An arbitrary `/javascripts/embed.js` is insufficient. CDN and subpath startup variants remain untested, and copied full shells remain ambiguous. The fixed set held, the added shell matched and all three new controls stayed below finding level. Three controls activated one supporting key. Focused fixtures passed 5 positives and 10 controls. [Legacy shell capture](https://stemaway-discourse.s3.dualstack.us-east-2.amazonaws.com/original/2X/3/3bd7c411dad728486b7c00be8489e73d905d967d.pdf#page=41)

The rendered baseline replay reproduced the Node 24 freeze under Node 26.15.0. The comparison and focused catalog checks used Node 26.15.0.

## Popup icon

[Font Awesome Free 7.3.1](https://github.com/FortAwesome/Font-Awesome/blob/7.3.1/svgs/brands/discourse.svg), copyright 2026 Fonticons, Inc., [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). The monochrome speech bubble and D match the symbol in the [Discourse brand kit](https://www.discourse.org/brand). The Discourse logo is a trademark of Civilized Discourse Construction Kit, Inc. The path was optimized with SVGO and its existing black appearance was set explicitly for the light popup. Attribution comment preserved.

## Combined catalog check

Embedding metadata alongside a parked embed application script stays clear.

The December 26, 2026 comparison against the 07:28 UTC freeze retained 9/10 positives with no matches on 13 fixed controls. The added control stayed clear.
