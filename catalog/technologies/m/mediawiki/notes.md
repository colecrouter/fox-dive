# MediaWiki

This entry covers the wiki application. A site can copy parser output from a MediaWiki article while running a different application. The body class `mediawiki` and the `div#mw-content-text.mw-body-content` wrapper both occur in MediaWiki 1.39.0 and 1.43.0. The selector requires both, including for special pages that use the skin wrapper without ordinary article parser output. Both versions also emit head metadata and initialize ResourceLoader with page config and module state. An early bootstrap probe looked for page-name, namespace and article-ID fields with ResourceLoader names in one inline script. Commented examples could activate it. The final rule omits the probe because it supplied no reliable independent evidence. [1.39 OutputPage](https://github.com/wikimedia/mediawiki/blob/1.39.0/includes/OutputPage.php) · [1.39 Skin](https://github.com/wikimedia/mediawiki/blob/1.39.0/includes/skins/Skin.php) · [1.39 ClientHtml](https://github.com/wikimedia/mediawiki/blob/1.39.0/includes/ResourceLoader/ClientHtml.php) · [1.43 OutputPage](https://github.com/wikimedia/mediawiki/blob/1.43.0/includes/Output/OutputPage.php) · [1.43 Skin](https://github.com/wikimedia/mediawiki/blob/1.43.0/includes/skins/Skin.php) · [1.43 ClientHtml](https://github.com/wikimedia/mediawiki/blob/1.43.0/includes/ResourceLoader/ClientHtml.php)

The Wiki.js v2.5.308 page template mounts its own page component. A synthetic import places a MediaWiki parser fragment inside that template shape. Parser classes, generic wiki routes, and a lone `load.php` script were rejected. Controls also remove the body class, split bootstrap markers across scripts and place them in a nonexecutable script element. The fixtures are original minimal markup and synthetic config. Chromium evaluates the markup and a local reproduction of bootstrap declarations, with no MediaWiki or Wiki.js application running. [Wiki.js 2.5.308 page template](https://github.com/Requarks/wiki/blob/v2.5.308/server/views/page.pug) · [Wiki.js 2.5.308 asset template](https://github.com/Requarks/wiki/blob/v2.5.308/dev/templates/master.pug)

ResourceLoader uses paths configured per wiki and identifies modules in query parameters. The current request rule cannot constrain both an arbitrary install's origin and the startup module query. The timing-only startup case remains unresolved due to unsupported acquisition constraints. A fetch using the same path remains clear. Customized skins can omit the core wrapper. Headless consumers or stripped copies with no bootstrap and no application shell remain outside coverage. [ResourceLoader architecture](https://www.mediawiki.org/wiki/ResourceLoader/Architecture)

## Development checks

Research began 2026-12-26 at 06:32 UTC at revision `fc173a1`. The installed catalog returned an unknown ID. The generator-only freeze scored 1/7 positives and 0/10 false positives. One iteration added the skin and bootstrap checks, recovering five markup or Chromium cases. The fixed set reached 6/7 positives and 0/10 false positives. The first reasons were the generator, skin wrapper or inline bootstrap. No secondary findings appeared. Focused fixtures passed 3 positives and 7 controls.

The 06:49 UTC freeze repeated 6/7 and 0/10. The next iteration added the MonoBook-style ancestor wrapper and downgraded inline bootstrap to supporting because script comments can contain the same text. This deliberately lost three inline-only fixed positives, leaving 3/7 positives and 0/10 false positives. The comparison reported regressions. The [development observations](../../../../tools/evaluation/fixtures/development/observations.json) retain the original inline-only examples with positive labels. One new MonoBook case matched and both new controls stayed clear. The comment control activated the supporting probe alone. The final focused suite contains 3 positives and 9 controls. [Interface IDs and classes](https://www.mediawiki.org/wiki/Manual:Interface/IDs_and_classes) · [Wrapper discussion](https://phabricator.wikimedia.org/T37247)

Removing the unused supporting probe left the classifications unchanged. The rendered replay reproduced the Node 24 freeze under Node 26.15.0. The comparison and focused catalog checks used Node 26.15.0.

## ResourceLoader initialization, 27 December 2026

The rendered freeze at 00:56 UTC on `5f9f724` found 4/8 positives and 0/12 false positives. The previous comment lookalike still rules out script text as standalone evidence. Conversely the split-script control creates valid globals. Require both a single inline script containing the configuration and state markers and live own data properties for a string page name, numeric article ID (including zero) and object module state. The combination supports Probable before startup. It does not establish which script created the globals or whether ResourceLoader completed.

In synthetic Chromium cases the click-driven initialization added RLCONF and RLSTATE after the runtime snapshot. Initial inline assignments ran before the snapshot. Comments activated only the text probe. Split scripts activated only runtime checks. Inert JSON, a wrong type, null state and a throwing accessor all stayed clear. No secondary findings appeared. These cases model the ClientHtml output linked above, without executing a real wiki server or testing how long configuration remains available.

One iteration recovered the rendered initialization, reaching 5/8 fixed positives and 0/12 false positives. Added examples scored 2/2 and 0/6. Two inert HTML cases still lack runtime acquisition. The timing-only startup request remains ambiguous because the path cannot establish ownership or the startup query. Keep all three labels for future evaluation.

## Confidence review, 27 December 2026

At 03:24 UTC the `4990e1b` development freeze matched 7/10 positives and 0/18 controls. One iteration retained every outcome. Confirmed targets changed from 0 to 3. Identifying evidence now includes `mediawikiBootstrap + mediawikiPageName + mediawikiArticleId + mediawikiModuleState`. The [browser audit](../../../../docs/research/confidence-calibration.md#first-review-batch) exercised this evidence. Preserve the existing minimum requirements.

## Split ResourceLoader configuration, 27 December 2026

The second iteration against the same freeze activated three previous browser controls. A split declaration supplies all three typed runtime fields and now confirms presence. The page name plus either the numeric article ID or module state gives Likely. This covers a string article identifier with module state and a numeric identifier without state. The field names are specific to the configuration. Do not infer that startup succeeded.

Retained all three examples as declarations. Removed the redundant same-script text probe. Inert configuration, comments and a getter in place of page data stayed clear. The static collector cannot establish these runtime values. The two static configuration examples and startup timing alone remain unresolved. Current development results are 10/13 positives and 0/15 controls.

## Inline presence, 27 December 2026

ResourceLoader configuration can identify special pages without the skin wrapper. Require RLCONF, the page name field and the article ID field in one script. A zero article ID is valid. Split assignments can still require runtime inspection.

[Development audit](../../../../docs/research/detection-effectiveness.md#inline-declaration-audit-27-december-2026), 18:40 UTC. One iteration took fixed matches from 10/13 to 12/13 with 0/5 control hits. Added cases matched 1/1.

## Declaration replay, 27 December 2026

ResourceLoader configuration and wgPageName together identify MediaWiki without an article ID. Imported parser output alone remains ambiguous.

At 19:19 UTC on `b183301`, froze 13/14 positive matches and 0/5 control hits. One iteration retained those results, matched the added fixture and recovered the [disclosed declaration](../../../../docs/research/independent-validation.md#declaration-regression-results).

## ResourceLoader startup, 27 December 2026

At 19:42 UTC on `54cabe3`, froze 14/15 rendered development positives and 0/5 control hits. Only the simulated removed startup script missed. The prior suffix check required two directories and a JavaScript extension, and could not distinguish modules on the same endpoint.

The [MediaWiki homepage](https://www.mediawiki.org/wiki/MediaWiki) and [English Wikipedia article](https://en.wikipedia.org/wiki/MediaWiki) declared `/w/load.php`. [ArchWiki](https://wiki.archlinux.org/title/Main_page) declared `/load.php`. All three script URLs carried `modules=startup` and `only=scripts`. Match this pair on the same endpoint, independent of language, skin, installation directory and query order. A bare PHP filename, a stylesheet request or a generic startup parameter alone cannot identify the loader.

One iteration recovered the timing-only case as Likely, reaching 15/15 fixed positives and 0/5 control hits. Both added cases matched as Likely without secondary findings. Each of the three isolated publisher script declarations produced only `mediawikiStartup` with production catalogue `f5d47df0c257707f`. These observations are development evidence.

In Chromium 161, serve a local article and stub `/w/load.php?only=scripts&modules=startup` with an empty script. Remove the element after loading and run the collector. Script timing alone retained the signal until clearing the resource buffer. A fetch of that URL and a script requesting the site module instead both stayed clear. A renamed endpoint or missing timing buffer can still hide startup.
