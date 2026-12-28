## Popup icon

[Simple Icons 16.41.0](https://github.com/simple-icons/simple-icons/blob/16.41.0/icons/reactrouter.svg), CC0 1.0. Brand trademarks belong to their respective owners. Path optimized with SVGO.

## Framework coverage, 2026-12-28

Started 00:24 UTC on 3316a8d0. No original development cases. Frozen with unchanged rules and new examples at 0/4 positives and 0/3 false positives.

Compared [routing modes](https://reactrouter.com/start/modes) in production Vite builds of [7.18.8](https://www.npmjs.com/package/react-router/v/7.18.8) and [8.5.5](https://www.npmjs.com/package/react-router/v/8.5.5) with matching @react-router/dev. SPA builds import a separate manifest. SSR prerenders assign it inline. Both declare a stream context and route modules. In Chromium after a Link navigation to /other, SPA builds retained context, manifest and modules. BrowserRouter and createBrowserRouter with RouterProvider exposed only the version among these router globals in both releases. Reject version as framework evidence. Library usage can still qualify independently through existing JavaScript checks. Remix uses its own context namespace. Vite asset names, generic React output and manifest requests alone cannot attribute a framework.

One rule iteration recovered four missing page checks across two markup and two runtime examples. Fixed 4/4 positives and 0/3 false positives. Added 1/1 manifest declaration and 0/1 false positives on a generic timing control. No regressions, control activations or secondary findings. The trusted click replays add context or manifest globals independently and compare with Remix bindings using runtime differences. They isolate observed object shapes without loading production bundles.

Both SPA and SSR prerender output matched in each release. SSR lazy discovery required serving /__manifest from the production request handler to complete navigation. With that endpoint, both versions navigated in the same document and retained the framework globals. No inference from generic manifest paths. Context and manifest checks share their respective inline and runtime signals. Treat each as probable presence. Static copies and code samples can retain declarations. Custom bootstraps, RSC-specific output and bundles with no visible framework declarations or runtime remain unverified. Kept the library presentation and JavaScript references intact. The framework tag describes the additional coverage.

## Original fullstack review

The [initial independent comparison](../../../../docs/research/fullstack-validation.md#independent-results) recorded 1/2 positives and no eligible controls after 2 exclusions. The [follow-up public sample](../../../../docs/research/fullstack-validation.md#additional-public-application-audit) found the context and route modules on 4/4 framework pages with 0/6 control hits. Bundled React Router itself also appeared in controls using library mode. Package recognition cannot establish framework mode.
