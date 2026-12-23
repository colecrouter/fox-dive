# Phase 4.5 evidence review

The standard scan still runs on demand. The [collector reference](evidence.md) describes the limits on comments, forms, import maps, same-origin images, resource requests and navigation timing. The CLI also accepts [local source maps](evidence.md#local-source-map-attribution).

## Document headers

The original navigation has usually finished by the time someone opens the popup. Chrome's [webRequest events](https://developer.chrome.com/docs/extensions/reference/api/webRequest) require permission and host access. [activeTab](https://developer.chrome.com/docs/extensions/develop/concepts/activeTab) supplies temporary access to the current origin. A new listener cannot replay an earlier response.

- **Rescan** reads the current page without a reload or a webRequest listener.
- **Reload & scan** requests optional webRequest access and reloads the selected tab. Save unsaved work first. Keep the popup open. Permission may persist, but the listeners exist only during this operation. The popup checks one main-frame GET for the same URL, ignoring the fragment. It waits for a successful response and tab completion, then removes the listeners. Failures, redirects, timeout or closing the popup can prevent a result. A reload can use the cache or return different content.
- **Offline** accepts a small JSON object of selected fields with `vp run scan --headers response.json page.html`. Supply only fields belonging to that document. The CLI cannot verify provenance. No network access is needed.

A page alert can close the popup during reload. After dismissing it, reopen Fox Dive for an ordinary scan. A one-time hint identifies the interrupted scan and explains how to retry. No automatic second reload occurs. Header evidence from the interrupted operation is discarded.

During an explicit reload the popup writes one local marker containing the tab ID and a two-minute expiry. Normal success and handled failures clear it. If the popup disappears, the marker is consumed on reopening the same tab, overwritten by another reload or discarded as expired on the next ordinary scan. It can remain on disk unused until then. It contains no URL, headers or results. Private tabs and blocked storage skip the hint. Scanning still works.

Only catalogued fields can match. The prototype uses an exact X-Powered-By declaration for Next.js. Proxy settings can remove or forge this clue. The extension receives the headers Chrome exposes for that response and reduces them to boolean matches in the popup. It does not store or forward raw headers. Cookie names, authentication, request header collection, persistent host permissions and background monitoring remain outside this release. Revisit request fields with a specific attribution case. A request can identify the caller instead of the host.

## Development results

The eight-entry comparison used frozen development inputs with rendered Leaflet scenarios. Earlier positives went from 21/31 to 28/31 with 0/44 control matches. Added cases reached 19/19 with 0/27 control matches. These cases were used during development and do not estimate independent accuracy.

| Entry | New evidence | Remaining limitation |
| --- | --- | --- |
| Drupal | Settings JSON declaration | Can survive static copying |
| Jekyll | Paired SEO plugin comments | Plugin markers may be removed |
| MkDocs | Build footer comment | Generic search scripts remain ambiguous |
| Leaflet | Import map and matching CDN destination | A declaration does not prove execution |
| Mailchimp | Hosted POST form and validation script | Does not prove successful signup |
| Meta Pixel | Observed image and beacon paths | Static dynamic-loader text and inert fallback markup do not establish delivery |
| Next.js | Document response declaration | Can be disabled or rewritten |
| reCAPTCHA | Enterprise script on either recognized host | Other distribution paths need separate validation |

Chromium smoke tests use local responses, including intercepted image and beacon requests. Both extension packages run with default permissions. A temporary test copy models already granted webRequest access and verifies that the next ordinary scan drops the header result. The native permission prompt itself is not automated.

## Phase 5 pilot — document delivery and application layers

A document can carry both a delivery declaration and an application declaration. For example, save the following as response.json and run `vp run scan --headers response.json` after building.

```json
{ "Server": "Vercel", "X-Powered-By": "Express" }
```

Both findings are Probable. Replacing Server with Cloudflare changes only the delivery finding. The client cannot recover a hidden origin from a proxy declaration. Suppressing or rewriting a header can remove a match, and arbitrary software can emit these declarations.

| Entry | Evidence | Scope |
| --- | --- | --- |
| [Cloudflare](../catalog/technologies/c/cloudflare/notes.md) | Server equals cloudflare | Edge delivery. No inference about Pages, Workers or origin hosting |
| [Vercel](../catalog/technologies/v/vercel/notes.md) | Server equals vercel | Platform delivery. No Next.js implication |
| [nginx](../catalog/technologies/n/nginx/notes.md) | Server names nginx, optionally with a numeric release | Web server or proxy. The version is discarded |
| [Express](../catalog/technologies/e/express/notes.md) | X-Powered-By equals express | Framework declaration. Can pass through a proxy |

Development replay on 21 December 2026 matched 14/14 positives with 0/21 target control matches across four entries. These counts include related synthetic variations and shared controls. They do not measure independent accuracy. Local Express 4 and 5 and Ubuntu nginx responses informed the cases. Cloudflare and Vercel were simulated. The CLI tests exercise layered inputs. The Chromium smoke test models a Vercel and Next.js response with optional permission already granted and checks that a subsequent ordinary scan drops both findings.

The pilot needed no new header names or permissions. Request headers mostly describe the client and cookies can come from a different application on the same domain. Defer both until controlled examples show a reliable distinction unavailable from the document response. A useful next test is a proxy that removes Server while forwarding an application declaration.

## Phase 5.2 — forwarded cache declarations

The opt-in document scan and offline CLI now accept three additional fields. A cache miss or bypass can still identify a provider. Each detector compares a single header against a finite set of exact alternatives after trimming and case folding. Duplicate or combined values abstain. The report contains the matched signal and reason. It omits raw values, request identifiers and route order.

| Field | Accepted evidence | Attribution |
| --- | --- | --- |
| [CF-Cache-Status](https://developers.cloudflare.com/cache/concepts/cache-responses/) | HIT, MISS, EXPIRED, STALE, BYPASS, REVALIDATED, UPDATING, DYNAMIC | Cloudflare delivery |
| [X-Vercel-Cache](https://vercel.com/docs/headers/response-headers) | HIT, MISS, STALE, PRERENDER, REVALIDATED, BYPASS | Vercel delivery |
| [X-Cache](https://docs.aws.amazon.com/lightsail/latest/userguide/amazon-lightsail-testing-distribution.html) | Hit from cloudfront, Miss from cloudfront | Amazon CloudFront delivery |

For example, a response with these fields yields Cloudflare and Vercel at Probable. The two Cloudflare signals appear under one finding. Either provider could be forwarding a cached response. The fields alone cannot establish who hosts the origin.

```json
{ "Server": "Cloudflare", "CF-Cache-Status": "DYNAMIC", "X-Vercel-Cache": "PRERENDER" }
```

### Local proxy experiment

A loopback HTTP server simulated a Vercel document by emitting Server Vercel and X-Vercel-Cache PRERENDER. Ubuntu nginx 1.24.0 proxied the same body through three locations. The following changes apply to the proxy location, with only the selected response fields passed to the CLI.

| Proxy behavior | Visible declarations | Findings |
| --- | --- | --- |
| Default | nginx and PRERENDER | nginx and Vercel |
| `proxy_hide_header X-Vercel-Cache` | nginx | nginx |
| Also `proxy_pass_header Server` | Vercel | Vercel |

Even the visible Server field can come from an upstream. A proxy that forwards it can disappear completely from this evidence. No cookie or request access was added.

### Development replay

The original Cloudflare and Vercel cases retained 6/6 positives with 0/10 target control matches. On an expanded set frozen before writing the rules, including a new CloudFront draft, coverage went from 7/28 to 28/28 with 0/26 target control matches. Counts include related synthetic variations and the same layered document scored for two targets. The proxy experiment checks forwarding behavior separately. Live provider coverage and independent accuracy remain unverified.

## Phase 5.3 — additional delivery providers

The four entries below use the same optional document reload and offline JSON input. Each reports Probable. None identifies an origin location, a compute provider behind a proxy or the order of intermediaries.

| Entry | Document evidence | Limitation |
| --- | --- | --- |
| [Fastly](../catalog/technologies/f/fastly/notes.md) | Matching lists of cache nodes, states and counts | Nonstandard node names, stripped fields or long chains can be missed |
| [Akamai](../catalog/technologies/a/akamai/notes.md) | Server equals AkamaiGHost | An origin banner can pass through instead |
| [Netlify](../catalog/technologies/n/netlify/notes.md) | Server equals Netlify | An embedded Netlify asset is insufficient |
| [Railway](../catalog/technologies/r/railway/notes.md) | Server equals railway-edge | The edge can answer without reaching an application |

[Fastly shielding](https://www.fastly.com/documentation/guides/full-site-delivery/caching/checking-cache/) can add entries to all three lists. The [matcher](evidence.md) accepts a single node or an aligned list. A generic cache hit, a Varnish server declaration or a lone node name cannot trigger the rule. The following simulated input exercises two nodes. Node names and counts are discarded after matching.

```json
{
  "X-Served-By": "cache-jfk1041-JFK, cache-ord1720-ORD",
  "X-Cache": "HIT, HIT",
  "X-Cache-Hits": "1, 7"
}
```

Development replay on 21 December 2026 matched 12/12 positives with 0/21 target control matches. The cases are controlled variations, including cross-provider and partial declarations. The Akamai and Railway references include error responses. Only successful document reloads qualify in the extension. Replaying the declarations on a local successful response checks collector behavior but cannot establish how often real deployments expose them. Managed deployments and independent accuracy remain untested.

## Phase 5.4 — server software and application frameworks

The same optional document scan now recognizes five further products. All findings are Probable. Numeric release suffixes can participate in matching without entering the report. No cookie or request-header collection was added.

| Entry | Evidence | Development positives | Target control matches |
| --- | --- | --- | --- |
| [Apache HTTP Server](../catalog/technologies/a/apache/notes.md) | Apache declaration, including major-only Apache/2 | 4/4 | 0/5 |
| [Caddy](../catalog/technologies/c/caddy/notes.md) | Exact Caddy server declaration | 3/4 | 0/4 |
| [Microsoft IIS](../catalog/technologies/i/iis/notes.md) | Microsoft-IIS server declaration | 3/3 | 0/5 |
| [PHP](../catalog/technologies/p/php/notes.md) | PHP declaration in X-Powered-By | 3/4 | 0/5 |
| [ASP.NET](../catalog/technologies/a/asp-net/notes.md) | Kestrel server declaration or paired classic Web Forms fields | 4/5 | 0/7 |

The ordinary scan can identify Web Forms without a reload. It looks for hidden `__VIEWSTATE` and either `__EVENTVALIDATION` or `__VIEWSTATEGENERATOR` in the same POST form. Values are never needed. A static copy can preserve these markers. IIS can send [an ASP.NET custom header](https://learn.microsoft.com/en-us/iis/configuration/system.webserver/httpprotocol/customheaders/) on static content, so the header alone produces no framework finding.

Loopback tests on 21 December 2026 used Ubuntu Apache 2.4.58, Caddy 2.6.2, PHP 8.1.31 and an ASP.NET Core application built with the .NET 10 SDK. The three misses were plain pages with Server removed in Caddy, expose_php disabled in PHP or AddServerHeader disabled in Kestrel. The totals include these three known positives. The [suppression cases](../tests/infrastructure/suppressed.json) retain their original labels in a [separate test](../tests/infrastructure.test.mts) that checks abstention. The catalogue examples cover the 17 detectable positives and 26 controls. IIS and classic Web Forms used controlled examples. These figures describe development replay only.

### Cookie decision

On a fresh local request, PHP session startup set the default PHPSESSID name even with expose_php disabled. A plain page and a renamed session omitted it. A Node control reproduced the same name without PHP. The experiment checked name presence outside Fox Dive. It gives one potential recovery and a plausible false attribution. Leave collection deferred until an independent signal can corroborate a session name and justify the added access.

## Phase 5.5 — server framework markup

These four Probable findings work in ordinary scans, the markup playground and local HTML input. They need no reload, network access or new permissions. They describe visible rendering conventions. Static copies may preserve those conventions after a deployment changes.

| Entry | Required evidence | Known gap |
| --- | --- | --- |
| [Laravel](../catalog/technologies/l/laravel/notes.md) | Livewire component ID and hydration attributes on one element | Plain Blade forms |
| [Django](../catalog/technologies/d/django/notes.md) | Hidden csrfmiddlewaretoken input within a POST form | Pages without that form |
| [Ruby on Rails](../catalog/technologies/r/rails/notes.md) | Paired CSRF token and authenticity_token parameter metadata | Custom parameter names |
| [Spring](../catalog/technologies/s/spring/notes.md) | Spring Security token metadata paired with its conventional header declaration | Custom headers and applications without the helper |

Local helper runs used Laravel 10.50.5 with Livewire 3.8.15, Django 5.2.20, Rails Action View 6.1.7.3 and Spring Security taglibs 6.5.5. The selectors check field names, structure and public configuration constants. They do not read token values or parse component state. Turbo alone is insufficient for Rails. Spring Security output cannot distinguish Spring Boot from other Spring applications.

On 21 December 2026, fixed development examples matched 12/12 positives and 0/20 target controls. The [additional replay](../tests/infrastructure/frameworks.json) preserves four known positives with ambiguous markup. Including those gives 12/16 positives. The [abstention tests](../tests/infrastructure.test.mts) keep the ambiguous cases below threshold. These are controlled examples, not independent accuracy measurements.

### Cookie decision

A Django request that called get_token could set csrftoken even when the response contained no form. A plain request omitted the cookie, and changing the configured name replaced it. That single possible recovery does not establish reliable attribution. [Laravel middleware](https://laravel.com/php/docs/10.x/csrf) and [Spring Security's cookie repository](https://docs.spring.io/spring-security/reference/api/java/org/springframework/security/web/csrf/CookieCsrfTokenRepository.html) both use XSRF-TOKEN. The Rails session name depends on application configuration. Keep cookie names and request headers outside the collector pending independent evidence of additional value.

## Phase 5.6 — independent validation

The [blind validation report](https://github.com/colecrouter/fox-dive/blob/95b135d2c3d8fe41080fbb323b7e5ab4eece9ce3/labs/workflow/infrastructure/validation/README.md) covers all 18 Phase 5 technologies. On independently authored synthetic examples, 22/51 positives matched with selected headers and 4/51 matched from markup alone. Neither mode triggered a target match on 51 controls. Nine of the 22 hits reused development header combinations. The report separates those cases and documents all 29 misses. These are offline and inert Chromium replays. Live reload coverage remains unmeasured.

## Phase 5.7 — targeted improvements

Nine of 14 proposals yielded rules. Six [presence checks](evidence.md#selected-response-fields) cover Akamai, CloudFront, classic ASP.NET, Netlify, Railway and Vercel. They require the existing opt-in document reload or selected local fields. A forwarded marker may identify a provider in the delivery chain. It cannot establish origin ownership.

Three other changes recognize an explicit CloudFront Server declaration, a versioned Apache banner with selected modules, and a Django admin stylesheet paired with login or navigation structure. A title and stylesheet alone still abstain. The CloudFront error example works with local input. The extension still skips failed HTTP responses.

Five proposals remain deferred. Akamai's composite X-Cache diagnostic needs more ordinary response samples. Fastly request IDs and Spring's application context need stronger evidence of attribution. Laravel welcome links and Spring's default error text are portable enough to mislead on copied pages.

WordPress uses PHP. A static export can preserve WordPress markup after deployment to a static host. The catalogue describes that relationship without creating a separate Probable PHP finding from WordPress alone. Existing PHP form evidence can still refer to a linked endpoint.

Across 13 development entries the fixed cases retained 53/53 positives and 0/77 target control activations. Added examples matched 26/26 positives and 0/29 controls. The [regression replay](../tests/infrastructure/regression.mts) holds the original 102 scored cases fixed. Run `node tests/infrastructure/regression.mts` after building. The revised catalogue matched 30/51 positives with 0/51 control activations. Offline and inert Chromium levels agreed. All eight recoveries were Probable. These examples informed development, so the original blind estimate remains separate.

## Phase 5.8 — sourcing deployment examples

A metadata pilot on 2026-12-21 sampled eight repositories with Python Random(57) from the 90 linked homepages in the first 100 public, non-archived portfolio-topic repositories with over 30 stars, sorted by stars. This deliberately narrow pool tests the linking method. It overrepresents static sites.

We compared the newest listed [deployment](https://docs.github.com/en/rest/deployments/deployments) and its latest [status](https://docs.github.com/en/rest/deployments/statuses) with the homepage. Three successful GitHub Pages records matched the homepage host. Two records were previews, two successful deployments used different hosts and one repository had no record. No deployed sites were visited.

For a validation set, sample across stacks and keep unsuccessful joins in the denominator. Select a successful production deployment, check the full path and any documented alias, and pin its commit and build configuration. Verify that the relevant code ships on the chosen route. Record delivery provider, origin and build dependencies separately. A package in a manifest or a shared Pages hostname cannot establish a live runtime. Use controlled deployments for reload tests and compare markup-only results with the same route after reload. Keep unresolved labels out of scored controls.

### Controlled deployment results

The [live extension trial](https://github.com/colecrouter/fox-dive/blob/95b135d2c3d8fe41080fbb323b7e5ab4eece9ce3/labs/workflow/infrastructure/live/README.md) exercised seven technologies on local HTTP servers. Two pinned GitHub Pages documents supplied inert content. On 22 successful routes the ordinary scan matched 2/24 expected technology and route pairs. The opt-in reload matched 17/24. Six remaining misses had suppressed declarations and one was a plain Django view. The separate 404 correctly reported unavailable headers. No rescan retained stale header evidence. Managed provider coverage and the prevalence of suppressed headers on public sites remain unknown.
