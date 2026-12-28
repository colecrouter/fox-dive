# Next.js

## Phase 4.5 development, 2026-12-21

Started at 17:13 UTC. Fixed 1/1 positives, 0/1 control matches. Compare the standard X-Powered-By response with disabled and proxy-rewritten variants and similarly named products. Treat a declaration as probable only. Existing data scripts, flight bootstrap and asset paths remain independent. https://nextjs.org/docs/app/api-reference/config/next-config-js/poweredByHeader

One iteration. Fixed 1/1 positives, 0/1 false positives. Added 4/4 positives, 0/5 false positives. No regressions. The bare mount ID activated below threshold on one control. React was the expected secondary implication. The local reload test uses a synthetic document header. No version or active server claim. Development cases only.

## Router coverage, 2026-12-28

Started 00:24 UTC on 3316a8d0. Original 5/5 positives and no controls. With trusted runtime replays frozen before tuning, 5/7 positives and 0/1 false positives.

Built [Next.js 16.5.3](https://www.npmjs.com/package/next/v/16.5.3) with webpack, [static export](https://nextjs.org/docs/app/guides/static-exports) and poweredByHeader disabled. In Chromium a Link from / to /other (App) and /start to /finish (Pages) reached the destination in the same document. Both kept next.version, a generic name also plausible on a pagination helper. Pages retained __NEXT_DATA__.buildId. App had an inline Flight queue without the Pages mount and an own push handler after initialization. React streaming alone does not name that queue. Compare [CDN prefixes](https://nextjs.org/docs/app/api-reference/config/next-config-js/assetPrefix), passive chunk requests, static copies and the optional response declaration. A bare mount, generic chunks and React alone do not establish Next.js.

One rule iteration. The two missing runtime rules recovered both misses. Flight is distinctive alone because App omits the Pages mount. Dropped the redundant mount check and combination. The retained push example still qualifies. Runtime differences on trusted click replays showed the queue and page data objects only in their respective positives. The replays isolate channels and do not run Next.js itself. The separate production builds above supplied the observed shapes.

Fixed 7/7 and 0/1 false positives. Added the standalone queue, prefixed CSS, bare mount and unrelated Flight stream. The first timing-only experiment missed a removed hashed chunk. At that revision, path fragments applied only to declarations and request rules needed known hosts or stable endings. The author retained the miss and included a separate observed script plus timing case. The [removed-script comparison](#removed-scripts-2026-12-28) later recovered the original input. Added 3/3 catalogue positives and 0/2 false positives, or 3/4 including the timing miss. No fixed regressions or control activations. React was implied. The full App export also exposed Priority Hints. Untested variants include older releases and rewritten asset paths. Inline source can contain examples or comments. These observations cannot prove execution or identify a deployed version.

## Popup icon

The [official favicon](https://nextjs.org/favicon.ico) supplied the first 48 px frame, losslessly repackaged as PNG by the coordinator. The profile carries the [publisher notice](https://vercel.com/geist/brands#usage). Vercel, the Vercel design, Next.js and related marks, designs and logos are trademarks or registered trademarks of Vercel, Inc. or its affiliates in the US and other countries.

## Removed scripts, 2026-12-28

Started 05:32:29 UTC at 981d4916. The rendered development freeze found 10/11 positives and 0/4 controls. With an empty document the disclosed CDN chunk had no key. The collector queued its script URL but the declaration check could not read Resource Timing.

Compare the [15.5.19](https://github.com/vercel/next.js/blob/v15.5.19/packages/next/src/build/webpack-config.ts) and [16.5.3](https://github.com/vercel/next.js/blob/v16.5.3/packages/next/src/build/webpack-config.ts) webpack exports. Local routed Chromium loaded Pages on both, and App with an [asset prefix](https://nextjs.org/docs/app/api-reference/config/next-config-js/assetPrefix) on 16.5.3. Removing scripts and links left the Pages webpack request. For App, webpack had initiator `link` and the separate `main-app` entry had initiator `script`. Page data or the Flight queue still identified these initialized applications through runtime. Isolate the request to test removed scripts before a usable runtime exists.

Plain React 19.2.7 with webpack 5.105.4 produced the same webpack filename pattern. Reject the basename on its own and arbitrary scripts in a copied directory. A deliberately mirrored directory **and** a matching webpack filename are indistinguishable by URL. Existing markup checks also accept static paths on declarations, including preload hints. A request alone cannot establish delivery, execution or origin ownership.

A second 16.5.3 export with the default Turbopack bundler emitted a named bootstrap and anonymous chunks. The [base38 alphabet](https://github.com/vercel/next.js/blob/v16.5.3/turbopack/crates/turbo-tasks-hash/src/base38.rs) includes lowercase letters, digits, underscores and hyphens. The observed suffixes began with a digit and were 13 characters long. Require the named bootstrap and this shape. Anonymous chunks and the generic TURBOPACK global do not establish the framework. Both routers and the isolated bootstrap missed on timing alone with the webpack rule.

The first iteration fixed the unsupported timing path and found both new webpack examples. The second added only the named Turbopack bootstrap. Final rendered comparison found 11/11 fixed positives, up from 10/11, and 0/4 fixed control matches. Added 3/3 positives and 0/2 control matches. No fixed regressions or new failures. React remained the secondary implication. The declaration, repeated requests and both bundlers supply a single nextAssets vote.

Separately, Chromium 161 retained a qualifying request after removal in 8/8 local release scenarios. One of nine controls matched, the deliberately mirrored webpack filename and directory described above. A copied directory with custom.js or a hashed custom filename did not match on timing alone. Ordinary preloads had initiator link. Dynamic module preloads can report script even without execution. Rewriting the path, using unnamed chunks or clearing the timing buffer can remove all evidence from this channel. These are development observations.

## Original fullstack review

The [initial independent comparison](../../../../docs/research/fullstack-validation.md#independent-results) recorded 2/3 positives and 0/1 control hits. The [page replay](../../../../docs/research/page-evidence-validation.md#what-the-pages-showed) recovered an App Router timing after script removal. It overlapped development evidence. Anonymous immutable chunks still missed on timing alone.
