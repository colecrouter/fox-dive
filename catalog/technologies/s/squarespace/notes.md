# Squarespace

The detector attributes a page to the Squarespace website platform. Squarespace-owned scheduling embeds and hotlinked media do not establish where the page was built.

## Publisher evidence

- The publisher's [base template source](https://github.com/Squarespace/base-template/blob/master/site.region) delegates the system head to the platform. Its [published demo](https://base-template.squarespace.com/), the [Bedford demo](https://bedford-demo.squarespace.com/) and the [Paloma Fluid demo](https://paloma-fluid-demo.squarespace.com/) supplied the opening attribution comment and the closing header comment, the same common and performance script families, and an exact `Server: Squarespace` response. The emitted context exposes an own `Static.SQUARESPACE_CONTEXT.website.id` string. The context's template version was 7 on Base and Bedford and 7.1 on Paloma.
- The resource rule uses the exact `assets.squarespace.com` host and the published `common-` and `performance-` stems under `/universal/scripts-compressed/`. Both declared scripts and script-initiated timing entries can qualify. The performance script from Paloma was loaded from captured publisher bytes in isolated Chromium. Its timing entry survived removal of the script node.
- Inline assignment text was dropped. A JavaScript comment and a documentation string both triggered the prior probe. The publisher demos initialize `SQUARESPACE_ROLLUPS` with an empty object before registering chunks. The old isolated assignment shape had no first-party example. The opening label alone also fired on a head comment explaining the marker.
- Images, arbitrary scripts on static and media hosts, `sqs-block` or `sqs-layout` copied by migrations, portable plugins reading the global and Acuity embeds remain insufficient. Component assets on `definitions.sqspcdn.com` were observed but omitted because the core markers already covered the sampled templates.

Publisher pages were sampled with ordinary GETs and inspected as source. Fixtures are minimal and original. The isolated resource replay blocked unrelated requests.

## Development recheck

The author started at revision `fc173a1d` at 06:24 UTC. Their initial result was 1/6 static positives with 0/11 control matches. The recheck began at 06:35 UTC with a fresh rendered freeze of **7/7 positives and 0/13 control matches**. The initial and recheck snapshots are separate. After one rule iteration the fixed set scored **3/7 positives and 0/13 control matches**. Added evidence scored **3/3 positives and 0/4 controls**. The original rules falsely activated on all four review controls when replayed separately. Focused catalog fixtures passed (2 positive, 11 negative). JSON showed WordPress on migrated markup and Cloudflare on the proxy case.

The comparison exits 1 for four fixed misses. Existing labels and inputs remain in the rendered recipes and [development observations](../../../../tools/evaluation/fixtures/development/observations.json). The focused fixture suite omits duplicate copies of the three unmatched static positives.

| Frozen positive | Review disposition |
| --- | --- |
| Platform context bootstrap | Unsupported static mechanism. Publisher bootstrap is real, but literal text can occur in comments and the synthetic object lacks the observed website field. |
| Rollups bootstrap only | Suspected invalid positive. The old assignment differs from all three first-party demos and has no other platform evidence. |
| Head comment with stripped scripts | Ambiguous attribution. The lone comment could survive a transformation, but it exactly overlaps with documentation and the sources have a closing comment. |
| Context object without literal assignment | Suspected invalid positive. The empty stub lacks the identifier of an initialized Squarespace website. |

## Limits

The collector checks top-level comments by a prefix and paired closing comment. A page copying the full pair can activate it. A declared asset can be hotlinked or fail to load, and the current URL matcher can express stable filename prefixes but has no token for the observed 16-character release hashes. A parked or placeholder page can expose the exact server header. Proxies can remove the header, and a static export or heavily stripped page can lack all retained markers. The review did not establish independent accuracy or characterize other release lines.

## Website component script follow-up

The [Bedford partners page](https://bedford-demo.squarespace.com/partners-bedford) declares the form visitor script, the [Bedford homepage](https://bedford-demo.squarespace.com/) declares the newsletter visitor script, and [Paloma Fluid](https://paloma-fluid-demo.squarespace.com/) declares imageFluid subchunks. The two demos exercise 7.0 and 7.1 layouts. The distinctive `squarespaceWebsiteComponents` check requires the exact `definitions.sqspcdn.com` host and the `/website-component-definition/static-assets/website.components.` pathname prefix for an eligible script declaration or script-provenanced timing. The stable family prefix accommodates component names, revisions and subchunks. Original controls covered a lookalike host, sibling and singular namespaces on the same CDN, a query-only path, a stylesheet with copied block markup, and fetch timing.

The rendered draft freeze began at 2026-12-26 07:11:30 UTC on `fc173a1d`. The final rendered `--compare` retained 23 fixed outcomes, with 6/10 positives and 0/17 control matches, four unresolved misses and zero regressions. Added cases scored 5/5 positives and 0/7 control matches. The fixed misses were the inline platform context (unsupported static mechanism), rollups assignment and empty rendered context (suspected invalid labels), and lone head comment (ambiguous attribution). The direct rendered `--compare --json` confirmed the component script reason with no secondary findings on the added cases. Existing control cases reported WordPress and Cloudflare. Focused `vp run catalog <draft>` passed 5 positive and 16 negative fixtures.

The first comparison had one new miss because the renderer aborts external routes and collected no timing after node removal. The second comparison used late insertion for the rendered recipe. A separate isolated Chromium check fulfilled the newsletter script and the sibling editor namespace with local stubs, removed both nodes, and verified that only the website namespace triggered from script timing. Full component initialization and timing on live customer deployments were outside this check. A third party could reuse a component script or request a nonexistent path under the matched namespace. Stylesheet-only, proxied and stripped deployments lack this script evidence.

## Static context with site CSS, 27 December 2026

The 02:12 UTC rendered freeze at `5923cc2` matched 11/15 positives and 0/24 controls. Extracted just the head static-context script and site stylesheet from the Base, Bedford and Paloma Fluid publisher demos linked above. In inert replay, each pair qualified. Each of the six individual fragments stayed clear. Base and Bedford used the sitecss directory, Paloma Fluid used versioned-site-css. No publisher script execution was needed.

One iteration retained the fixed results and added 3/3 positives with 0/6 control matches. A late head insertion qualified without other findings. A copied stylesheet, wrong host, sibling path and inert JSON lookalike stayed clear. Copying both elements could still identify a static export. The empty context stub and three isolated static fragments remain insufficient for attribution.

## Product presence, 27 December 2026

The 02:58 UTC rendered development freeze at `8e4c103` matched 14/18 and 0/30 (positives and controls). One rule iteration preserved all previous positive matches. Recovered the computed empty context object. Added the literal empty object as a second spelling. Neither requires a website ID. A string, comment or conditional reference alone does not establish an object. Static acquisition may miss the declaration. With current labels and examples the development result is 16/19 and 0/30. This measures presence only.

## Confidence review, 27 December 2026

At 03:25 UTC the `4990e1b` development freeze matched 16/19 positives and 0/30 controls. One iteration retained every outcome. Confirmed targets changed from 0 to 3. Identifying evidence now includes `squarespaceContext`. The [browser audit](../../../../docs/research/confidence-calibration.md#first-review-batch) exercised this evidence. Preserve the existing minimum requirements.

## Inline presence, 27 December 2026

Site context assignments and rollups initializers survive without a publisher stylesheet. An empty assigned object qualifies. The portable plugin that only reads context stays clear.

[Development audit](../../../../docs/research/detection-effectiveness.md#inline-declaration-audit-27-december-2026), 18:40 UTC. One iteration took fixed matches from 16/19 to 18/19 with 0/9 control hits. Added cases matched 2/2.
