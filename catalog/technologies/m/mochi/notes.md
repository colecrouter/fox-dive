# Mochi

On 2026-12-28 [the publisher](https://mochi.fast/) served mochi-hydratable-island elements and a HydratableIsland module. Its release and build mode are unknown. Compared the [0.9.1 package](https://registry.npmjs.org/mochi-framework/-/mochi-framework-0.9.1.tgz) with independent production routes using Bun 1.3.14, development false and Svelte 5.63.0.

- An eager counter and a visible counter retained component-name and component-url on mochi-hydratable-island after clicking. A deferred server island retained component-name and signed-props after the fragment arrived. The custom elements survive a changed asset prefix in reduced markup.
- The default loader and generated _hydrate- module names under /_mochi/client/ distinguish declarations before initialization. The latter was dynamically imported in Chromium. The modulepreload fixture models a declaration. Removing scripts and links left both script timings and the island. Path fragment checks see declarations only. Arbitrary-host timing with variable filenames needs collector support.
- A bare heading produced no scripts, requests or Mochi bindings. Its inline stylesheet names the island elements, outside the class-only fingerprint grammar. Abstain on this server-only variant. Source directives compile away. CSS directories alone, Svelte comments and generic island loaders are weak evidence.
- Plain Svelte and SvelteKit 3.7.0 mounted the same counter without Mochi globals. Eager and visible initialization added __mochi_log_state__, __mochi_visibility_pool__ and __mochi_loaded_css__. Deferred rendering added only the last of these. No extra runtime check was needed on those pages.

Browser recipes replay reduced settled markup. Live captures and removal experiments were separate. Copied HTML can retain these signatures. Presence does not establish interaction or a live Bun backend. Earlier releases remain unverified.

Development started 2026-12-28 00:23:42 UTC at 3316a8d0fec99ea6aba97b0a06641df29c77e2a5. New entry, initially zero cases. Frozen with an inert selector because empty sources cannot compile. One iteration recovered all 6 missing-rule positives from 0/6. Four controls stayed clear. No added cases or regressions. Independent review pending.
