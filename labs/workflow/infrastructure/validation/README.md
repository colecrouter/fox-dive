# Phase 5.6 independent validation

## Findings on 21 December 2026

The independent author supplied 108 synthetic cases, three positives and three controls per target. Six normalized duplicates of earlier examples were excluded, split evenly between positives and controls. Of the remaining 51 positives, markup alone identified 4. Adding selected document headers identified 22 (43.1%), all Probable. Neither mode produced a target match on the 51 controls. Chromium agreed on all 102 target outcomes in both modes.

The apparent gain includes familiar inputs. Nine positive examples reused development header combinations with different surrounding data. All nine matched. Excluding those cases leaves **13/42 positives** and **0/51 controls** with headers. This sensitivity check changes the mix of technologies. Neither score estimates prevalence, precision or recall across the web.

**Acquisition matters.** The offline replay accepts supplied fields regardless of HTTP status. The extension requires a successful 2xx reload. For example, the Akamai denial matched from its supplied Server field, but an actual 403 would not be collected. The cases have no structured status codes. These results measure matching given evidence, not successful collection from deployed providers.

### By target

The two detection columns use the same eligible positives. The last column counts target matches on controls with headers. Sample sizes are too small to rank providers.

| Target | Markup | With headers | Controls |
| --- | ---: | ---: | ---: |
| Akamai | 0/3 | 1/3 | 0/3 |
| Amazon CloudFront | 0/3 | 1/3 | 0/3 |
| Apache HTTP Server | 0/2 | 0/2 | 0/2 |
| ASP.NET | 1/3 | 2/3 | 0/2 |
| Caddy | 0/3 | 2/3 | 0/3 |
| Cloudflare | 0/3 | 3/3 | 0/3 |
| Django | 1/3 | 1/3 | 0/3 |
| Express | 0/3 | 1/3 | 0/3 |
| Fastly | 0/3 | 1/3 | 0/3 |
| Microsoft IIS | 0/3 | 2/3 | 0/2 |
| Laravel | 0/3 | 0/3 | 0/3 |
| Netlify | 0/3 | 1/3 | 0/3 |
| nginx | 0/2 | 1/2 | 0/3 |
| PHP | 0/3 | 1/3 | 0/3 |
| Ruby on Rails | 1/3 | 1/3 | 0/3 |
| Railway | 0/2 | 1/2 | 0/3 |
| Spring | 1/3 | 1/3 | 0/3 |
| Vercel | 0/3 | 2/3 | 0/3 |

### Review of 29 misses

Each pattern has one primary explanation. The classifications are post-score judgments. They do not change labels or outcomes.

**Unavailable acquisition (8)**

The candidate clues are outside the selected fields. Several are request identifiers. This classification does not establish that they would be sufficient or justify collecting them.

`akamai-origin-pass`, `amazon-cloudfront-dynamic`, `asp-net-classic`, `fastly-pass`, `netlify-function`, `railway-proxy`, `spring-context`, `vercel-function`.

**Missing rule (6)**

The supplied fields or markup contain an unhandled product-specific variation. Error templates, administrative branding and starter content can be copied. Test those against static copies before trusting them.

`akamai-cached-object`, `amazon-cloudfront-edge-error`, `apache-module`, `django-admin`, `laravel-starter`, `spring-error`.

**Ambiguous attribution (15)**

Generic caches, incomplete lists, other server layers, common application helpers and portable page bodies do not uniquely establish the labelled product. Keep abstention until corroborated.

`apache-proxied`, `caddy-suppressed`, `django-wsgi`, `express-fallback`, `express-static`, `fastly-shield`, `iis-hidden`, `laravel-blade`, `laravel-inertia`, `netlify-forms`, `nginx-error`, `php-cgi`, `php-cms`, `rails-form`, `rails-rack`.

### Secondary findings and priorities

44 examples also identified other technologies. The layered examples included nginx on a CloudFront-labelled response and PHP on an Apache-labelled response. WordPress appeared on both live and exported examples, while PHP remained unreported on both. The export is a useful reason to avoid inferring an active runtime from CMS markup. The corpus labels only the target, so these observations do not count as validated secondary positives.

The next useful experiment is a controlled hosting replay with known deployment truth, recorded response status and paired direct and proxied views. Include successful responses with declarations removed. For rule work, prioritize compound server declarations and distinctive rendered templates with copy controls. Preserve uncertainty about hidden origins and avoid adding permissions based solely on this corpus. New rules would need fresh independent cases.

## Method

The [snapshot](snapshot.json) pins the production module, revision, 18 target IDs and input digest. We froze the production catalogue at d443b4a before a separate agent prepared [labelled cases](blind.json) without access to the repository, detector changes, development cases or predictions. We fixed the labels before running the [replay](replay.mjs). There were no rule, threshold or scoring changes. Treat this corpus as disclosed regression material from now on.

Each case asks whether one named technology is present. A negative means the target is absent. Other products can legitimately appear on the same response. The [report](results.json) preserves secondary findings for inspection. A target counts as detected at Probable or Confirmed match under the [existing evaluator](../../../../tools/evaluation/score.mjs).

- **Overlap** uses the target ID, trimmed document and supplied fields with names and values normalized for case, field order and outer whitespace. The replay checks catalogue HTML fixtures and evaluation examples, earlier infrastructure abstentions, the phase 4.6 blind examples and earlier rows in this corpus. Boolean fixtures contain no document to compare. Similar patterns can remain.
- **Repeated headers** mark targets without DOM checks when the same selected field combination appeared in development for that target, even with different HTML. The report includes a sensitivity check excluding those rows. It cannot establish that the remaining patterns are novel.
- **Markup only** replays inert HTML. **With headers** adds only the response fields accepted by the frozen collector. Unsupported field names appear under `omitted`. They are not supplied to the evaluator. Missing evidence stays in the denominator.
- **Chromium** parses the same HTML in an inert document with requests blocked. The comparison checks target levels against the offline evaluator with and without supplied headers. It does not exercise live provider infrastructure, permission prompts, request timing, application execution or tab reloads. The extension smoke suite covers local reloads separately.

## Reproduction

Run from the repository root at the validation commit with the [build prerequisites](../../../../README.md#build) and Playwright Chromium installed. The production module hash must match. To reproduce later, use the validation commit so the development cases and evaluator also match.

```sh
npm ci
npm run build
dir=labs/workflow/infrastructure/validation
node "$dir/replay.mjs" > /tmp/fox-phase56.json
diff -u "$dir/results.json" /tmp/fox-phase56.json
```
