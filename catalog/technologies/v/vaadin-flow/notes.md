# Vaadin Flow

The Java UI bridge can coexist with React views. A Vaadin component, theme, connection indicator, generic build directory or old Vaadin.clients registry cannot establish Flow. Even the TypeScript router can create Vaadin.Flow.clients before a server view starts. Look for the subsequent application bootstrap API or the specific client engine declaration. Presence does not establish an active route, session or backend.

Maven Central artifacts
- [Flow server 2.9.0](https://repo.maven.apache.org/maven2/com/vaadin/flow-server/2.9.0/flow-server-2.9.0-sources.jar) and [24.4.0](https://repo.maven.apache.org/maven2/com/vaadin/flow-server/24.4.0/flow-server-24.4.0-sources.jar) include BootstrapHandler.js with initApplication and registerWidgetset. BootstrapHandler.java and ApplicationConstants construct VAADIN/static/client paths including the nocache fallback.
- [Flow client 24.4.0](https://repo.maven.apache.org/maven2/com/vaadin/flow-client/24.4.0/flow-client-24.4.0.jar) ships META-INF/frontend/Flow.js, FlowBootstrap.js and FlowClient.js. Flow creates the TypeScript stub before importing the bootstrap for a server view. ApplicationConnection in the [sources](https://repo.maven.apache.org/maven2/com/vaadin/flow-client/24.4.0/flow-client-24.4.0-sources.jar) updates the registry. Both this binary and [2.9.0](https://repo.maven.apache.org/maven2/com/vaadin/flow-client/2.9.0/flow-client-2.9.0.jar) contain hashed client-*.cache.js assets.

Check inline legacy bootstrap, static engine declarations, retained requests and a module bootstrap without identifying URLs. Ignore standalone components, Hilla-style client shells, generic GWT scripts and pre-Flow widgetsets.

## Development comparison

Started Mon Dec 28 00:24:32 UTC 2026 at 3316a8d0fec99ea6aba97b0a06641df29c77e2a5. Initial evaluation returned unknown ID with zero existing cases. The compiler requires a source, so the seeded freeze used only html:not(html), an inert selector. All 5 initial misses were missing rules. One scored iteration recovered 5/5 fixed positives from 0/5. All six controls remained clear. No regressions, added cases, new failures or secondary findings. All matches were probable.

The inline bootstrap, two distinct released engine filenames, one simulated nocache script request and one click-driven runtime case all matched. The first DOM schema check rejected a misplaced inlineAll field. Moving it under probe fixed validation before scoring. No control activated a signal. Pre-Flow widgetsets, generic GWT, standalone tags and a client shell stayed clear. The router stub exposed clients.TypeScript without either bootstrap function.

In separate network-blocked Chromium pages, a local probe substituted synthetic server values into the 2.9.0 bootstrap template and invoked the 24.4.0 FlowBootstrap module initializer with productionMode enabled. Both exposed initApplication and registerWidgetset and registered shop. Bundling [@vaadin/button 24.4.0](https://www.npmjs.com/package/@vaadin/button/v/24.4.0) with esbuild and mounting it produced a shadow root and Vaadin.registrations without Vaadin.Flow. Catalog inputs are original synthetic replays. No Java container, full production build, real Hilla route transition or server exchange was exercised. The nocache fallback is source-backed and absent from the two production jars. Removed hashed engines, renamed bundles without live bootstrap access and early router-only views can be missed. Inline comments or archived bootstrap copies can retain markers.

The development comparison includes rendered cases and simulated timing. Runtime differences compare click-driven initialization with controls. No live server traffic was captured. The original development recipes simulated initialization. Artwork omitted.

## Original fullstack review

The [initial independent comparison](../../../../docs/research/fullstack-validation.md#independent-results) recorded 0/2 positives and no eligible controls after 1 exclusion. The separate supplemental comparison recorded 1/2 positives and 0/3 control hits.
