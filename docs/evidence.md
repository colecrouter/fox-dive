# Browser evidence

The [collector](../packages/browser/discover.mts) reads the main document once per scan. Its page output is a set of boolean signals keyed by the compiled checks. Missing signals can mean either no match or unavailable evidence. The [runtime probe](../packages/browser/runtime.mts) runs separately in the page world and can fail independently.

Each source file contains an array of checks. The same array can live in a source directory as `rules.json`. A signal contributes once even if many elements match. Distinct keys can still describe the same underlying resource, so avoid pairing them as independent clues. See [page scoring](../catalog/README.md#page-scoring).

## DOM

[DOM checks](../catalog/schemas/dom.schema.json) use a CSS selector or one of these probes.

For an external script, select the `script[src]` element itself. The collector skips ineligible external scripts and continues to the next matching node. A selector matching a parent through `:has(script)` cannot check the script’s eligibility. Inline JSON and other data blocks remain available as markup.

| Probe | Meaning |
| --- | --- |
| `attributePrefixes` | At least one attribute name starts with a listed prefix among the first 400 elements |
| `classPrefix` | A whole class token has this prefix and a lowercase ASCII alphanumeric suffix between `min` and `max` characters inclusive. With `digit` true the suffix must contain a digit |
| `cartForm` | A same-origin form action matches a cart or cart-add route with optional locale prefix |
| `noscriptAll` | All literal fragments occur in the same raw fallback text node. Examine up to 32 noscript elements and skip blocks over 8,192 UTF-16 units. Parsed fallback elements use ordinary selectors. |
| `inlineAll`, `inlineAny` | One collected executable inline script contains all or any of the strings, respectively |

An inline check reads eligible source without executing it. It ignores external bodies. A lexical scan skips comments, quoted examples, template text and common regular expressions. Expressions inside templates remain eligible. A name or call must respect identifier boundaries. The collector permits underscore-ended bootstrap prefixes. For `inlineAll`, at least one fragment must occur in code or as an exact quoted object key. Exact bracket lookups and data fragments such as endpoint URLs can corroborate code. Strings containing unrelated API examples do not supply a call.

This is a heuristic. It distinguishes control blocks from common division expressions, but can still mistake a regular expression following a function declaration for division. It cannot establish receiver ownership, reachability or successful execution. Preserve valid declarations before initialization. See the [inline controls](../packages/browser/inline-precision.browser.test.mts) and [catalogue replay](../packages/browser/acquisition-gaps.test.mts).

The 300-item queue limit and aggregate 2,097,152 UTF-16 unit inline limit are unchanged. `coverage.scripts` distinguishes queue overflow from oversized inline bodies. See the [budget experiment](research/script-budget-review.md).

## Stylesheets

A [CSS check](../catalog/schemas/css.schema.json) with customPropertyPrefix counts distinct declared custom property names with a case-sensitive prefix. The default minimum is one.

```json
[
  {
    "key": "exampleTheme",
    "customPropertyPrefix": "--example-ui-",
    "minimum": 8,
    "specificity": "supporting",
    "reason": "Several theme properties share the Example UI namespace."
  }
]
```

The collector checks readable regular and adopted stylesheets, nested groups and same-origin CSS imports. Direct sheets take priority. A declaration in an inactive media query still counts. Repeated overrides of one name count once. The custom-property check ignores values, references in values and inline style attributes.

An open shadow root can supply an independent CSS fingerprint. Count distinct names and selectors separately in each tree. A partial component cannot complete a fingerprint in the document or in another component. Supporting keys and keys used in combinations stay document-only. A shadow import cannot publish a page URL signal. The collector makes no requests and does not extend ordinary DOM, script or runtime collection into components.

Alternatively, a CSS fingerprint supplies `cssPatterns` and an explicit `minimum`. Each pattern contains a literal CSSOM selector, property and value. The same rule must supply all three. For example, the [Element Plus rating fingerprint](../catalog/technologies/e/element-plus/css.json) checks whether `.el-rate__decimal` declares `color: var(--el-rate-fill-color)`. It requires three distinct selectors from five candidates. No element needs to use the class.

Choose 3–32 patterns with different selectors and a minimum of at least three. Simple classes, compound classes and their space-separated descendants are supported. Compare the serialized selector exactly and the property value after trimming. No selector lists, computed styles, arbitrary regexes or substring matches. Rules across readable sheets may contribute. Repetition, source order and additional matches beyond the threshold have no scoring effect. Use identifying when the complete signature identifies the product, including at the minimum number of selectors. Document competing implementations and retain distinctive for shared patterns. Use supporting when corroboration is needed. The collector returns only a boolean for the fingerprint. See the [training and control workflow](https://github.com/colecrouter/fox-dive/blob/95b135d2c3d8fe41080fbb323b7e5ab4eece9ce3/labs/workflow/css/README.md).

The traversal allows depth 32, 256 queued imports per tree, up to 64 open roots and 8,192 visited nodes across the shadow search. Sheets, rules, declarations, indexed pattern comparisons and the search share a 100,000-step budget. `coverage.css` reports unreadable sheets, skipped cross-origin, unsupported or pending imports and truncation, including import URLs longer than 8,192 characters. A cyclic reference to an already inspected parent does not count as a pending sheet. Any of these triggers the partial stylesheet notice. Direct cross-origin sheets can be readable through CORS. Closed roots are inaccessible. A detached document may expose no CSSOM. See the [browser checks](../tests/browser/css-acquisition.test.mts).

## Resource references and requests

`documentSubdomain` matches exactly one DNS label before the specified domain on an HTTP(S) document with a default port. Prefix the domain with `{label}.` to require exactly two labels. Request rules can use `{label}.{label}.` before a fixed domain for the same depth. Only the actual document location counts for document rules. A base URL, iframe, link or asset cannot establish the hosting provider. Static evaluation cases may specify `documentUrl` to set the inert document location without making a request.

[Resource checks](../catalog/schemas/resources.schema.json) distinguish markup references from observed requests. For `script`, `stylesheet` and `resource`, the collector examines script sources, stylesheet links, preloads and module preloads as appropriate. A typed preload declares its `as="script"` or `as="style"` asset. Module preloads default to scripts. These hints alone do not queue a download. Top-level CSSOM `@import` URLs in readable sheets count as stylesheet declarations within the same CSS budget. Resolve relative URLs against the containing stylesheet or document base. Only top-level document sheets contribute import URL signals. The CSS fingerprint traversal can inspect the rules of same-origin imports that the browser has already loaded. A `contains` check looks for a path fragment followed by at least one further character.

Script declarations use the same eligibility checks for host, package and local path rules. Classic scripts can declare a JavaScript MIME type or a legacy language. The collector skips inert data blocks, classic scripts with `nomodule` and legacy event handlers targeting another element. Module scripts ignore `nomodule`. A separate script-initiated request can still qualify. Markup and timing resource rules skip credentials and non-HTTP(S) URLs. Named hosts require the default port. Markup references and script acquisition are limited to 8,192 characters. A longer query in a timing entry can still provide a host and pathname for a request rule.

A supporting path check can opt into `sameOriginImages: true`. For images the path must start with the declared fragment and contain a suffix. The collector inspects src on the first 400 images, resolves relative paths against the document base and compares origins against the page. It skips credentials, non-HTTP URLs and inputs over 8,192 characters. It reports truncation under coverage.images. Scripts and images share the same vote. Images never enter script acquisition. Offline HTML resolves against a synthetic origin, so absolute first-party URLs can be missed.

```json
[
  {
    "key": "exampleBeacon",
    "tag": "request",
    "hosts": ["metrics.example.org"],
    "prefix": "/collect/",
    "initiator": "fetch",
    "specificity": "supporting",
    "reason": "A fetch targeted the Example collection endpoint."
  }
]
```

A request check uses the current Resource Timing buffer. Hosts are exact lower-case hostnames by default. An optional `path` matches the full pathname, while `prefix` matches its beginning. The optional `initiator` accepts one browser initiator type or a nonempty list of alternatives. Each match is exact. The check ignores query strings and fragments and emits only a boolean. Existing script acquisition separately retains script URLs for analysis.

For a script that may disappear after loading, combine `"tag": "script"` and `"initiator": "script"`. For a stylesheet, pair `"tag": "stylesheet"` with `"initiator": "link"`. The markup and timing observations share one key, so seeing both earns one vote. A link timing alone may come from a preload. The [Sentry rules](../catalog/technologies/s/sentry-browser/resources.json) use this for loader and browser SDK scripts.

Request hosts can end their first label with `{digits}`, optionally preceded by lowercase letters or hyphens. For example, `o{digits}.ingest.example.org` accepts `o123.ingest.example.org` and rejects extra subdomains. Numbered hosts reject credentials and nondefault ports. Each segment in a path or prefix can contain one token, including after a literal prefix such as `v{version}`. The remaining text is literal.

| Token | Matches |
| --- | --- |
| `{digits}` | One or more ASCII decimal digits |
| `{version}` | Three dot-separated decimal numbers |
| `{hex24}` | 24 hexadecimal characters |
| `{hex32}` | 32 hexadecimal characters |

Use a full path such as `/api/{digits}/envelope/` to require the trailing slash and reject suffixes. A prefix such as `/{version}/bundle.` accepts any continuation. These tokens cannot span a slash. No arbitrary regular expression is evaluated.

Timing entries can be evicted or cleared. A match establishes neither successful delivery nor active use. No extra network requests or extension permissions are needed for this check. Offline scans and markup previews supply no timing entries. HTTP headers and bodies are outside its scope.

### Namespaced script path endings

Use `scriptSuffixes` when a known script ships under a product-specific directory on first-party or custom domains.

```json
[
  {
    "key": "exampleFrontend",
    "scriptSuffixes": [
      "/wp-content/plugins/example/assets/js/frontend.min.js",
      "/wp-content/plugins/example/assets/js/frontend.js"
    ],
    "specificity": "supporting",
    "reason": "Example frontend script path."
  }
]
```

List up to 16 distinct endings of at most 512 characters each. Each starts with a slash. Without `scriptQuery`, require at least two literal directory segments before a `.js` or `.mjs` filename. Include a product-specific namespace and test nearby products that use the same filename. Generic paths such as `/assets/js/frontend.js` carry little attribution value. Path matching is case-sensitive and starts on a slash boundary. Rule literals exclude tokens, URL escapes, queries and fragments. Endings assigned to different keys cannot overlap. The check stands alone and supports `supporting` and `distinctive` specificity.

The collector matches the parsed pathname of an eligible script declaration or a Resource Timing entry with the `script` initiator. Both channels share one boolean key. Relative declarations resolve against the document base. Any HTTP(S) origin can qualify, including a nondefault port. Credentials and URLs over 8,192 characters are excluded. Unspecified parameters such as cache busters do not affect matching. Preload-only links, images and fetch observations cannot supply this evidence. Offline markup can supply declarations, while removed scripts require a timing entry that remains in the buffer.

For a dynamic endpoint, add `scriptQuery` to the same check. For example, [MediaWiki](../catalog/technologies/m/mediawiki/resources.json) pairs `"/load.php"` with `{"modules": "startup", "only": "scripts"}`. This allows a filename without a directory namespace or JavaScript extension. Use one to four stable public parameters that distinguish the product. Every required name must occur exactly once on the same URL. Names and values are case-sensitive after URL decoding. Order is immaterial. Only a boolean is added to the page signals. The normal script acquisition rules still apply.

This observation identifies a path convention. Mirrors, copied installations and unrelated URLs can reuse that convention. It cannot establish publisher, installed version, successful delivery or execution.

### Fingerprinted script requests

A `contains` check can also recognize removed scripts. Add both `"initiator": "script"` and `timingSuffixes` to opt in. For example, a CDN prefix can change while the [Next.js](../catalog/technologies/n/next-js/resources.json) webpack directory and filename format stay the same.

```json
[
  {
    "key": "exampleAssets",
    "contains": "/_example/static/",
    "initiator": "script",
    "timingSuffixes": ["/_example/static/chunks/runtime-{hex16}.js"],
    "specificity": "distinctive",
    "reason": "An asset declaration or script request uses the Example static path."
  }
]
```

An eligible declaration still uses `contains`. Timing requires a complete, case-sensitive pathname ending. Each of up to eight distinct patterns starts with the declaration fragment, includes at least two directories and a literal filename stem, and ends in `-{hex16}.js`, `-{hash13}.js`, `-{hash8}.js` or `-{component}-{hash8}.js`. Use at most 512 characters per pattern. `{hex16}` accepts 16 lowercase hexadecimal digits. `{hash13}` accepts one digit followed by 12 lowercase ASCII letters, digits, underscores or hyphens. `{hash8}` accepts eight lowercase ASCII letters or digits. For [generated component modules](../catalog/technologies/m/mochi/resources.json), `{component}` requires an ASCII letter followed by up to 63 ASCII letters, digits or underscores, an underscore, then 10–13 lowercase ASCII letters or digits. Test with a real release and other products using the same bundler.

Only absolute HTTP(S) timing URLs of at most 8,192 characters without credentials qualify. Any host and port can match. Queries and fragments cannot supply the path. The declaration and all matching requests set one boolean. This option cannot be combined with `sameOriginImages`. It adds no fetches or permissions.

An observed request can outlive a tag, fail, or disappear from the timing buffer. A `link`, `other` or `fetch` initiator cannot qualify. In Chromium 161 a parser-created module preload reported `other`, while a dynamically appended one could report `script` even without execution. A copied directory and matching filename can reproduce the same evidence. A match describes a reference and cannot establish execution or publisher ownership.

## Runtime

[Runtime checks](../catalog/schemas/runtime.schema.json) read own property descriptors on the window or look for exact names and prefixes on sampled elements. A global can require a data value of a given type. Element checks can require an own document property. The probe avoids calling application getters. The probe inspects the first 2,048 elements, plus common mount points and up to 100 later samples. It keeps the original stride from the first 400 so previously covered later positions remain eligible. On larger documents `coverage.runtime.sampled` warns that unmarked mounts can fall between samples. This flag describes the sampling plan, independently of whether the page-world probe succeeded. A runtime check may share a key with an inline probe in the same declaration, allowing either observation to raise one signal.

Runtime results come from the page world and are untrusted. The popup accepts only true booleans for declared runtime keys. A matching name can be imitated and an absent one can be hidden. Live probes run in the extension and in explicitly rendered development applications.

[Collector tests](../packages/browser/evidence.test.mts) exercise these boundaries with synthetic signals and controls.

## Package CDN evidence

A single resources.json check can cover markup and resource timing. The compiler indexes by host, npm package and asset kind. Each combination has one owner. The same key can fire only once, even for multiple files, hosts or observations.

```json
[
  {
    "key": "exampleCdn",
    "package": "@studio/example",
    "distributions": ["jsdelivr", "unpkg"],
    "assets": ["script", "stylesheet"],
    "files": ["dist/example.min.js", "dist/theme.css"],
    "specificity": "distinctive",
    "reason": "Example distribution asset on a package CDN."
  }
]
```

Use a package rule for jsDelivr npm and unpkg assets. It applies the same exact package and asset checks to markup and Resource Timing. Seeing both produces one signal. A provider finding such as jsDelivr is separate. The URL identifies a declaration or request and cannot prove successful delivery, execution or version authenticity. The package field here does not enroll a library in fingerprint training.

- Match HTTP(S) under `cdn.jsdelivr.net/npm/` or `unpkg.com/`. Keep scopes intact. Versions may be absent, numeric (including partial releases and prereleases), caret-prefixed numeric ranges such as `^6.23.1` (literal or encoded caret), `latest`, or use trailing wildcards such as `3.x`, `3.x.x` and `3.1.x`. Aliases, arbitrary ranges and encoded separators are unsupported.
- A script rule accepts a package entry point such as `https://unpkg.com/vue@3`. A trailing slash denotes a directory. jsDelivr also supports the `/+esm` form on a package or explicit script file. The collector checks the underlying file before accepting a transformed subpath. An unpkg metadata query (`?meta`) is excluded. Other queries and fragments do not identify packages.
- Explicit script paths must end in `.js` or `.mjs` and stylesheet paths in `.css`. The optional `files` list restricts explicit paths including transformed scripts. Without it, even examples with matching extensions can qualify. Use exact filenames for packages with unrelated assets. Stylesheet rules never accept package roots. [MapLibre](../catalog/technologies/m/maplibre-gl-js/resources.json) accepts its distribution stylesheet as Likely evidence of presence. A map need never mount.
- The collector requires an eligible script declaration or script initiator for scripts and a stylesheet reference or link initiator for styles. An observed link may include a preload. An import map probe checks the same script URL against its exact specifier without recording a load. Use `importScripts` to require named, exact versioned runtime paths in the same entry. With those paths, `importScopes` can opt in to bindings under HTTP(S) scopes in addition to global imports. This reports a declaration even when a module in that scope has not loaded. The scan examines at most eight maps of 65,536 code units each and 64 scope keys in total. It reports truncation when those limits are reached.

### Nested runtime checks

A [Sentry rule](../catalog/technologies/s/sentry-browser/runtime.json) shows a versioned registry. With `"global": "SDK"`, a path of `[{"keyFrom":"version"}, "client", "name"]` follows the property named by SDK's own version string, then client and name. Each keyFrom reads from the current object. Paths allow up to twelve steps. Dynamic keys must be nonempty strings up to 128 characters.

Only own data descriptors can be traversed. Accessors, inherited fields and failed descriptor reads do not satisfy a nested path. A plain global presence check still accepts an own accessor without calling it. Optional type tests accept function, object (excluding null), string, number or boolean. Use equals for a strict primitive comparison or startsWith for a literal string prefix. Proxy traps can execute during reflection. The production collector returns only boolean evidence. No arbitrary traversal or function calls are exposed in catalog data.

## What a finding establishes

Distinctive integration markup is evidence that the technology's conventions are present. For example, an htmx request directive or a Turbo frame can identify integration markup on a server-rendered page. Preserve a strong match when the pattern is distinctive. Document concrete lookalikes when found. Generic attributes or shared utilities need corroboration.

Keep the claim tied to its source. Bundled code establishes code presence. A mounted component or registered client supports initialization. A recorded request supports a specific attempted interaction. None of these alone proves successful service delivery. The two historical inactive markup controls remain negative under their original execution labels. Future evaluations should label integration presence and observed activity separately before scoring.

## Taxonomy and signal output

The generated catalog exports `layers` and `functions` alongside `technologies`. These replace the previous category hierarchy. Consumers of `category` or `categories` should use the two arrays independently. Existing IDs stay stable. The former source field `product` is now `componentOf`. Product findings use the root's tags and retain component tags and signals in evidence.

Each technology's `observability.page` maps check keys to the channels that can supply them. The [shared classifier](../tools/catalog/taxonomy.mts) serves both compilation and evaluation. DOM includes inline text probes, resources covers document URLs, timing covers observed requests, serverTiming covers navigation metric names, CSS covers property checks and stylesheet fingerprints and runtime covers live bindings. JavaScript detection mechanisms appear under `observability.javascript`.

Findings list matched keys in `signals`. A signal's channels describe possible collection paths. A single CDN signal can list resources and timing while contributing only once. The development evaluator records the individual paths separately. A finding inferred solely through an implication can have an empty signal list. Its reason identifies the source technology.

## Navigation Server-Timing

[Network checks](../catalog/schemas/network.schema.json) read the [browser-parsed metric names](https://developer.mozilla.org/en-US/docs/Web/API/PerformanceResourceTiming/serverTiming) on the current document navigation. The collector looks at the first 128 entries only when a rule needs them. It reports API availability and truncation under coverage.serverTiming. An empty list can mean missing or stripped instrumentation. A client-side route change can leave the original document timing in place.

The standalone `cfWorker` metric is distinctive evidence of Worker execution. The compiler also recognizes two complete provider signatures as distinctive, `cfCacheStatus` + `cfEdge` + `cfOrigin` for Cloudflare and `cdn-pop` + `cdn-rid` + `cdn-downstream-fbl` for CloudFront. A group contributes one observation. Other timing checks require every listed name (2–16 distinct, case-sensitive names in any order) for a single supporting signal. The [Shopify example](../catalog/technologies/s/shopify/network.json) combines with theme evidence. Avoid overlapping metric groups. Never read descriptions or durations for these checks. Only boolean matches enter scoring. Script, image and fetch responses cannot supply document metrics. No additional request, permission, cookie access or background listener is involved.

This channel exposes a narrow part of one response header. Arbitrary request and response headers are still unavailable. Offline scans have no navigation entry. For development, supply serverTiming as an array of names in evaluation.json or browser.json. Browser recipes deliver a local Server-Timing header and read the resulting navigation entry in Chromium.

## Local source map attribution

The [CLI](../apps/cli/index.mts) accepts explicitly supplied version 3 JSON maps up to 32 MiB per regular file. The [reader](../packages/engine/source-map.mts) examines sources and sourceRoot, including embedded index sections up to eight levels deep. It uses the innermost node_modules directory and preserves npm scopes. Paths without an identifiable dependency boundary are skipped. Aliases, virtual modules and rewritten paths may be missing or misleading. The reader does not decode mappings, validate ownership or associate a map with a particular bundle.

The [shared package lookup](../packages/engine/packages.mts) uses the existing technology.json package field. Production includes only supported entries. No detector needs map configuration. Multiple paths for the same package in one input contribute one observation. The CLI attaches these after scoring, so declarations cannot trigger implications, meet prerequisites or upgrade confidence. Product grouping preserves the component and its sourceMap input number. Script indexes remain separate.

Reading a local JSON file parses the entire object in memory, including any embedded sourcesContent. The matcher ignores that field. No map contents, original paths or unknown package names are included in reports. External sections are rejected. No URL fetching, adjacent-file discovery or inline map decoding takes place.

## Selected response fields

The [Fastly rule](../catalog/technologies/f/fastly/network.json) uses `"responseHeader": {"cacheChain":"fastly"}`. It reads one instance each of X-Served-By, X-Cache and X-Cache-Hits. Each field is limited to 256 characters. The three lists must have the same length (one to four). Each node must have matching three-letter datacenter labels around a numeric ID with an optional four-letter infix, as in `cache-jfk1041-JFK` or `cache-yyz-cytz123456-YYZ`. Each state must be HIT or MISS and each count must be decimal. Only the boolean result leaves the matcher. Repeated fields, mismatched lists and unknown shapes give no evidence.

The [GitHub Pages rule](../catalog/technologies/g/github-pages/network.json) uses the same cache chain and also requires one valid X-GitHub-Request-Id marker and one X-Proxy-Cache field with HIT or MISS. The matcher emits only a boolean.

A network.json rule can use `"navigationProtocol": "h2"` for an exact match on the main navigation’s `nextHopProtocol`. The other supported values are `http/1.0`, `http/1.1` and `h3`. A match is distinctive. Evaluation cases use the same field. Missing observations, advertised alternatives and resource protocols contribute nothing. This observation describes the browser-facing hop and cannot establish the upstream protocol.

A network.json rule may use `"responseHeader": {"name":"x-powered-by","equals":"next.js"}` instead of serverTiming. The value comparison allowlist contains server, via, x-powered-by, x-nextjs-cache, x-sveltekit-page, cf-cache-status, content-encoding, x-vercel-cache, x-cache, x-served-by and x-cache-hits. The last two are reserved for the Fastly cache check. An equals array accepts any of 2–16 distinct, exact lower-case alternatives as one signal. For example, `["hit from cloudfront", "miss from cloudfront"]` rejects a bare HIT. Match a single declaration after trimming and case folding. Repeated fields abstain. A single-value server or x-powered-by rule can opt into `"allowVersion": true` to accept a slash followed by two to four numeric components and an optional parenthesized distribution token. For example, nginx/1.24.0 (Ubuntu) contributes the same boolean as nginx. Other rules retain exact matching. Header rules cannot be direct confirmations. See [acquisition and privacy](network-evidence.md). Evaluation examples use a responseHeaders object with lower-case keys. The CLI accepts a JSON object with case-insensitive keys up to 16 KiB, for example `{"X-Powered-By":"Next.js"}`. It rejects unrelated fields.

A versioned server rule can opt into `"allowModules": true`. Apache accepts up to four additional space-separated products named mod_ssl, OpenSSL or PHP with dotted numeric versions and an optional trailing letter. Only the server gets a vote.

Use `"responseHeader": {"present":"x-vercel-id"}` for a presence-only signal. The separate allowlist contains x-akamai-request-id, x-amz-cf-id, x-aspnet-version, x-envoy-upstream-service-time, x-nf-request-id, x-railway-request-id and x-vercel-id. Require one field of at most 256 characters with a single nonempty token after trimming. Commas, internal whitespace and line breaks invalidate it. Envoy service time requires 1–16 decimal digits and is reduced to a fixed numeric placeholder. The CLI replaces the value with a marker before scoring. The extension emits only the boolean match. These fields cannot participate in value comparisons or supply a version.

## Additional DOM probes

- **comment** checks a whitespace-normalized start and optional later marker. With `paired`, the later marker must equal a subsequent comment. By default only direct children of the document, html, head and body count. Inspect up to 512 child nodes per parent and 1,024 characters per comment.
- **nestedSiblings** opts paired markers into a bounded body search of 4,096 descendants and 512 comments. Both must share a parent in document order. Ignore code, preformatted text, templates and fallbacks. For a bare HTML fragment, a leading comment before the implicit html element can pair with a body child if there is no doctype and the head is empty. The `name:index:key` payload requires a nonempty name, a decimal index and the separator before the optional key. [Fresh](../catalog/technologies/f/fresh/dom.json) uses this form.
- **componentScript** recognizes an inert compiler input with a matching script type and a nonempty HTTP(S) source filename ending in the configured extension. A compiler can opt into `dataSrc` when the source is absent or empty, or `inlineTag` for an inline component opening tag. See [Riot](../catalog/technologies/r/riot/dom.json). These declarations never schedule JavaScript acquisition.
- **importMap** checks a bare package specifier in the top-level imports object of inline import maps. The HTTPS destination must be an absolute or URL-like relative reference and pass the existing CDN package and script checks. Alternatively, `importScripts` names exact versioned unpkg or jsDelivr client paths declared by the same entry. This lets [Ripple](../catalog/technologies/r/ripple/dom.json) exclude a historical package at the same root. With those paths, `importScopes` also checks declarations under HTTP(S) scopes. Invalid object shapes in imports, scopes or integrity disqualify a map. The collector reads up to eight declarations of at most 65,536 characters each and 64 scope keys in total. It does not determine which mapping a module uses, load modules or count a declaration as a script request.
- **postForm** requires an HTTPS POST target on the declared domain or a subdomain, an exact path and a named email input. Credentials and nonstandard ports are excluded. No form values are read or submitted.
