# Mochi

On 2026-12-28 [the publisher](https://mochi.fast/) served mochi-hydratable-island elements and a HydratableIsland module. Its release and build mode are unknown. Compared the [0.9.1 package](https://registry.npmjs.org/mochi-framework/-/mochi-framework-0.9.1.tgz) with independent production routes using Bun 1.3.14, development false and Svelte 5.63.0.

- An eager counter and a visible counter retained component-name and component-url on mochi-hydratable-island after clicking. A deferred server island retained component-name and signed-props after the fragment arrived. The custom elements survive a changed asset prefix in reduced markup.
- The default loader and generated _hydrate- module names under /_mochi/client/ distinguish declarations before initialization. The latter was dynamically imported in Chromium. The modulepreload fixture models a declaration. Removing scripts and links left both script timings and the island. Path fragment checks see declarations only. Arbitrary-host timing with variable filenames needs collector support.
- A bare heading produced no scripts, requests or Mochi bindings. Its inline stylesheet names the island elements, outside the class-only fingerprint grammar. Abstain on this server-only variant. Source directives compile away. CSS directories alone, Svelte comments and generic island loaders are weak evidence.
- Plain Svelte and SvelteKit 3.7.0 mounted the same counter without Mochi globals. Eager and visible initialization added __mochi_log_state__, __mochi_visibility_pool__ and __mochi_loaded_css__. Deferred rendering added only the last of these. No extra runtime check was needed on those pages.

Browser recipes replay reduced settled markup. Live captures and removal experiments were separate. Copied HTML can retain these signatures. Presence does not establish interaction or a live Bun backend. Earlier releases remain unverified.

Development started 2026-12-28 00:23:42 UTC at 3316a8d0fec99ea6aba97b0a06641df29c77e2a5. New entry, initially zero cases. Frozen with an inert selector because empty sources cannot compile. One iteration recovered all 6 missing-rule positives from 0/6. Four controls stayed clear. No added cases or regressions.

## Removed scripts, 2026-12-28

Started 05:32:43 UTC at 981d4916. The rendered development freeze found 6/6 positives and 0/4 controls. The earlier removal case depended on the surviving custom element. Neither of its shortened example filenames exercised a complete release hash.

Compared precompiled [0.8.2](https://registry.npmjs.org/mochi-framework/-/mochi-framework-0.8.2.tgz) eager and [0.9.1](https://registry.npmjs.org/mochi-framework/-/mochi-framework-0.9.1.tgz) visible counters with the same component mounted by plain Svelte 5.63.0. Both Mochi releases used Bun 1.3.14. In the packages, `src/compiler/ComponentRegistry.ts` generates the island loader and per-component entry points. The identity includes a base-36 path hash. Removing the scripts, links and island after a successful click left script requests for both modules. Preloading the loader changed its Chromium initiator to `other` while the component import remained `script`.

The component file must include the generated identity as well as the final build hash. Reject generic chunks, a plain Svelte loader outside the namespace and hand-named hydration helpers. No extra runtime probes are needed. The application does not establish which server or framework version is deployed.

One iteration added timing to each existing resource key. The rendered comparison retained 6/6 fixed positives and 0/4 fixed control matches. Added 2/2 positives and 0/2 control matches. No regressions or new failures. SvelteKit and Svelte still appeared on their respective controls. The isolated release replay found 5/5 removed-script positives and 0/4 controls on timing alone, up from 0/5 and 0/4. Cases share emitted files and are development diagnostics.

Chromium 161 reported a parser-created module preload as other. Dynamically appending the same preload produced a script timing without executing the module, indistinguishable here from an import after removal. Both declarations and requests describe references. A copied complete filename, rewritten paths, a different component naming convention or a cleared timing buffer can mislead this channel.

## Original fullstack review

The [initial independent comparison](../../../../docs/research/fullstack-validation.md#independent-results) recorded 0/1 positives and 0/2 control hits after 1 exclusion. The separate supplemental comparison recorded 1/1 positives and 0/2 control hits after 1 exclusion. The [page replay](../../../../docs/research/page-evidence-validation.md#what-the-pages-showed) recovered a removed island loader. It overlapped development evidence. The admin demo debug module still missed.
