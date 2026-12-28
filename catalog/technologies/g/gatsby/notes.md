# Gatsby

Checked 2026-12-20. [Public deployment](https://www.gatsbyjs.com/) declared `Gatsby 4.24.6` in a generator meta tag. The deployment revision is unknown. Customized themes can remove or replace the declaration. This identifies generated output without inferring an active runtime. The [Gatsby generator plugin documentation](https://www.gatsbyjs.com/plugins/gatsby-plugin-remove-generator/) explains when it is injected.

## Phase 4.6, 2026-12-21

Started 20:09 UTC. Fixed 2/4 positives and 0/4 control matches. Compare generator-free Gatsby output with ordinary focus wrappers, stripped metadata and unrelated script IDs. Require nested roots or both loader and compilation markers. https://github.com/gatsbyjs/gatsby/tree/master/packages/gatsby/cache-dir

One iteration. On fixed inputs, 4/4 positives and 0/4 controls matched. On added inputs, 2/2 positives and 0/2 controls matched. Related or control detections included React.

## Popup icon

[Simple Icons 16.41.0](https://github.com/simple-icons/simple-icons/blob/16.41.0/icons/gatsby.svg), CC0 1.0. Brand trademarks belong to their respective owners. Path optimized with SVGO.

## Browser coverage, 2026-12-28

Started 2026-12-28T00:23:37Z. Development baseline and fixed replay each had 6/6 positives and 0/2 control matches. Added 3/3 positives and 0/4 control matches. Final total was 9/9 positives and 0/6 control matches. No fixed regressions or added failures. One rule iteration.

[Publisher HTML](https://www.gatsbyjs.com/) declared Gatsby 4.24.6 with nested roots and loader. [Gatsby 5.14.6](https://www.npmjs.com/package/gatsby/v/5.14.6) cache-dir/static-entry.js and production-app.js retain the focus wrapper. The production app publishes the loader from loader.js and navigation.js installs the navigation helper. Require both the synchronous page method and navigation function when markup is absent. React DOM hydration with simulated Gatsby bindings matched. A React navigation helper alone activated only supporting evidence. React and React DOM secondary findings agree with the implication or actual hydrated control.

The generator-free static and XHR examples are reductions. Replayed route and app data requests locally with XMLHttpRequest. A similar data store stayed clear. Generic JSON paths lack a stable vendor host. No Gatsby production bundle was executed. Customized wrappers, early scans before navigation setup and static copies stripped of all declarations can be missed. Copied loader stubs could still satisfy both checks.

Original reduced fixtures and rules. Existing icon retained. Development evidence only.
