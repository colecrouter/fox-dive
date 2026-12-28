# Remix

Remix 1.19.3 and 2.17.5 @remix-run/react dist/components.js writes separate context and route scripts. dist/browser.js consumes manifest and routes. Remix 3.5.0 uses @remix-run/component 1.5.0. src/runtime/run.ts reads frame targets and optional source URLs, src/server/stream.ts emits rmx-data. React Router 7.9.1 uses __reactRouterContext and __reactRouterRouteModules instead. Turbo frames, ordinary React roots and TanStack Router cannot establish Remix. Generic build assets and shared routing dependencies are ambiguous.

## Coverage inventory

The context assignment needs either a route-module or a manifest assignment, including separate scripts. Frame links and forms can omit the source override. Managed import maps and JSON data identify component output independently. After a click the context and either companion object survive without inline bootstraps. React Router framework and data-router controls expose different globals.

- Covered Remix 1 context with route modules and Remix 2 partial manifest with context. Each pair also has a rendered object-only replay. The added managed import map bypasses frame navigation and the JSON data script.
- Covered Remix 3 links, target-only forms and serialized frame data. src/server/stream.ts emits no data script when all three maps are empty. A frame-free document without managed scripts remains unavailable. A future test could pair the short rmx:f: stream comments if the shared comment probe supports shorter prefixes.
- Ambiguous React, React Router, TanStack Router and Turbo navigation remain clear. Hotwire Turbo is the expected secondary finding on its own frame. Copied inline text can supply both names, while unusual assignment spacing may require runtime access. Component evidence can come from standalone use of Remix components.

Shared hashed application chunks are ambiguous. A simulated Vite request stayed clear. No distinctive passive request was established. Independent rules and original reduced fixtures only. Chromium click recipes simulate observable state changes and do not mount a complete application. Presence cannot establish active use, release or server identity. Artwork omitted per batch instructions.

## Development

Started Mon Dec 28 00:23:49 UTC 2026 at `3316a8d0fec99ea6aba97b0a06641df29c77e2a5`. The new ID was unknown with zero existing cases. Empty sources fail compilation, so the seeded freeze used only the supporting `context` check. The 7 missing detections were missing rules or scoring combinations. One iteration recovered 7/7 fixed positives from 0/7. False positives stayed 0/7. Added 1 positives with 1 matches and zero added failures. No control activation for this target and no fixed regression. Focused inspection passed 6 positives and 4 negatives. Stop at development coverage.

## Sources

- [component-1.5.0.tgz](https://registry.npmjs.org/@remix-run/component/-/component-1.5.0.tgz)
- [react-router-7.9.1.tgz](https://registry.npmjs.org/react-router/-/react-router-7.9.1.tgz)
- [react-1.19.3.tgz](https://registry.npmjs.org/@remix-run/react/-/react-1.19.3.tgz)
- [react-2.17.5.tgz](https://registry.npmjs.org/@remix-run/react/-/react-2.17.5.tgz)
- [Remix 3 component dependency](https://registry.npmjs.org/remix/3.5.0)
- [Product site](https://remix.run/)

## Original fullstack review

The [initial independent comparison](../../../../docs/research/fullstack-validation.md#independent-results) recorded 2/2 positives and 0/1 control hits. The separate supplemental comparison recorded 2/2 positives and 0/2 control hits.
