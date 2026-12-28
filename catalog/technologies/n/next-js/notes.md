# Next.js

## Phase 4.5 development, 2026-12-21

Started at 17:13 UTC. Fixed 1/1 positives, 0/1 control matches. Compare the standard X-Powered-By response with disabled and proxy-rewritten variants and similarly named products. Treat a declaration as probable only. Existing data scripts, flight bootstrap and asset paths remain independent. https://nextjs.org/docs/app/api-reference/config/next-config-js/poweredByHeader

One iteration. Fixed 1/1 positives, 0/1 false positives. Added 4/4 positives, 0/5 false positives. No regressions. The bare mount ID activated below threshold on one control. React was the expected secondary implication. The local reload test uses a synthetic document header. No version or active server claim. Development cases only.

## Router coverage, 2026-12-28

Started 00:24 UTC on 3316a8d0. Original 5/5 positives and no controls. With trusted runtime replays frozen before tuning, 5/7 positives and 0/1 false positives.

Built [Next.js 16.5.3](https://www.npmjs.com/package/next/v/16.5.3) with webpack, [static export](https://nextjs.org/docs/app/guides/static-exports) and poweredByHeader disabled. In Chromium a Link from / to /other (App) and /start to /finish (Pages) reached the destination in the same document. Both kept next.version, a generic name also plausible on a pagination helper. Pages retained __NEXT_DATA__.buildId. App had an inline Flight queue without the Pages mount and an own push handler after initialization. React streaming alone does not name that queue. Compare [CDN prefixes](https://nextjs.org/docs/app/api-reference/config/next-config-js/assetPrefix), passive chunk requests, static copies and the optional response declaration. A bare mount, generic chunks and React alone do not establish Next.js.

One rule iteration. The two missing runtime rules recovered both misses. Flight is distinctive alone because App omits the Pages mount. Dropped the redundant mount check and combination. The retained push example still qualifies. Runtime differences on trusted click replays showed the queue and page data objects only in their respective positives. The replays isolate channels and do not run Next.js itself. The separate production builds above supplied the observed shapes.

Fixed 7/7 and 0/1 false positives. Added the standalone queue, prefixed CSS, bare mount and unrelated Flight stream. The first timing-only experiment missed a removed hashed chunk. This is an unsupported mechanism. Path fragments apply only to declarations and request rules need known hosts or stable endings. Kept the failing input in the author report and included a separate observed script plus timing case in the passing catalogue. Added 3/3 catalogue positives and 0/2 false positives, or 3/4 including the timing miss. No fixed regressions or control activations. React was implied. The full App export also exposed Priority Hints. Untested variants include older releases and rewritten asset paths. Inline source can contain examples or comments. These observations cannot prove execution or identify a deployed version.

## Popup icon

The [official favicon](https://nextjs.org/favicon.ico) supplied the first 48 px frame, losslessly repackaged as PNG by the coordinator. The profile carries the [publisher notice](https://vercel.com/geist/brands#usage). Vercel, the Vercel design, Next.js and related marks, designs and logos are trademarks or registered trademarks of Vercel, Inc. or its affiliates in the US and other countries.
