# Phase 4.5 evidence review

The standard scan still runs on demand. The [collector reference](evidence.md) describes the limits on comments, forms, import maps, same-origin images, resource requests and navigation timing. The CLI also accepts [local source maps](evidence.md#local-source-map-attribution).

## Document headers

The original navigation has usually finished by the time someone opens the popup. Chrome's [webRequest events](https://developer.chrome.com/docs/extensions/reference/api/webRequest) require permission and host access. [activeTab](https://developer.chrome.com/docs/extensions/develop/concepts/activeTab) supplies temporary access to the current origin. A new listener cannot replay an earlier response.

- **Rescan** reads the current page without a reload or a webRequest listener.
- **Reload & scan** requests optional webRequest access and reloads the selected tab. Save unsaved work first. Keep the popup open. Permission may persist, but the listeners exist only during this operation. The popup checks one main-frame GET for the same URL, ignoring the fragment. It waits for a successful response and tab completion, then removes the listeners. Failures, redirects, timeout or closing the popup can prevent a result. A reload can use the cache or return different content.
- **Offline** accepts a small JSON object of selected fields with `npm run scan -- --headers response.json page.html`. Supply only fields belonging to that document. The CLI cannot verify provenance. No network access is needed.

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

A document can carry both a delivery declaration and an application declaration. For example, save the following as response.json and run `npm run scan -- --headers response.json` after building.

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
