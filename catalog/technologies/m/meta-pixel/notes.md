# Meta Pixel

Meta Pixel script on connect.facebook.net at /en_US/fbevents.js. Observed in dist/fb-pixel.js of the independent React wrapper at fb4deb12558be23197bddfc89e3eefedd647f82a. The Facebook SDK and other locales are outside this check.

Evidence checked 2026-12-20 against [source 1](https://registry.npmjs.org/react-facebook-pixel/-/react-facebook-pixel-1.0.4.tgz). Fixtures are original minimal examples.

[Candidate favicon](https://static.xx.fbcdn.net/rsrc.php/y5/r/m4nf26cLQxS.ico) from the publisher or parent brand. No artwork included. Review usage rights before distribution.

## Phase 4.5 development, 2026-12-21

Started at 17:13 UTC. Fixed 1/3 positives, 0/6 control matches. Compare observed image and beacon initiators with SDK scripts and inactive noscript text. Require the exact tracking host and path. Never read pixel query values. A loader string can be inert. https://developers.facebook.com/docs/meta-pixel/

One iteration. Fixed 1/3 positives, 0/6 false positives. Added 3/3 positives, 0/4 false positives. No regressions. Two static cases remain unmatched. The dynamic loader needs unavailable acquisition in inert HTML. Noscript fallback text is ambiguous evidence of delivery. The Chromium test intercepts real image and beacon requests locally. No event or tracking success is inferred. Development cases only.

## Popup icon

[Font Awesome Free 7.3.1](https://github.com/FortAwesome/Font-Awesome/blob/7.3.1/svgs/brands/meta.svg), © 2026 Fonticons, Inc. Recolored for the light popup. Path optimized with SVGO. [CC BY 4.0 attribution](../../../../apps/extension/public/ICON-CREDITS.txt) ships with the extension.

## Inline presence, 27 December 2026

A script can construct the loader before inserting it. Require the Facebook host, events filename and queue call together. The locale can vary. The ordinary Facebook SDK remains a control.

[Development audit](../../../../docs/research/detection-effectiveness.md#inline-declaration-audit-27-december-2026), 18:40 UTC. One iteration took fixed matches from 4/6 to 5/6 with 0/3 control hits. Added cases matched 1/1.

## Declaration replay, 27 December 2026

The fbq queue and a call together cover a consent stub without a loader. The loader and call remain an alternative. A Facebook SDK script alone does not identify Pixel.

At 19:19 UTC on `b183301`, froze 6/7 positive matches and 0/3 control hits. One iteration retained those results, matched the added fixture and recovered the [disclosed declaration](../../../../docs/research/independent-validation.md#declaration-regression-results).

## Presence review, 27 December 2026

The [development example](../../../../tools/evaluation/fixtures/development/services.json) declares the tracking image without calling fbq. An HTML parser with scripting disabled can expose an img, while Chromium with scripting enabled exposes raw fallback text. Check the Facebook /tr endpoint in both representations. A bare Facebook host or an unrelated noscript block cannot identify Pixel. Neither declaration establishes a request or a successful event.

At 19:33 UTC on `f225ca6`, froze the development cases at 7/8 positives and 0/3 control hits. One iteration recovered the parsed image as Likely for 8/8 fixed positives and retained all controls. The added protocol-relative image and Chromium fallback both matched as Likely. Only the expected Pixel example matched the new checks across 254 development markup inputs. The raw fallback probe compares literal fragments within one bounded block. It can miss rewritten or oversized fallbacks and cannot distinguish markup inside comments.

## Closing regression review, 27 December 2026

[Meta Pixel](https://developers.facebook.com/docs/meta-pixel/get-started/) can initialize a queue using an alias. A global fbq binding plus a command in the same script survives that rewrite. Generic queue operations alone are ambiguous. The exact en_US loader also identifies the product through script timing after removal. Other locales and rewritten paths may be missed.

At 22:08 UTC on `46320a7`, froze 10/10 positives and 0/3 control hits. One iteration retained the fixed decisions and matched 2/2 added cases. See the [closing replay](../../../../docs/research/independent-validation.md#closing-regression-results).
