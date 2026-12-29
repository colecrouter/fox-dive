# SvelteKit

## Phase 4.6, 2026-12-21

Started 20:09 UTC. Fixed 1/1 positives and 0/1 control matches. Compare module preload, generator and stylesheet output. A preload directive without a distinctive asset is weak. https://svelte.dev/docs/kit/configuration

One iteration. On fixed inputs, 1/1 positives and 0/1 controls matched. On added inputs, 2/2 positives and 0/2 controls matched. Related or control detections included Svelte.

## Popup icon

[Font Awesome Free 7.3.1](https://github.com/FortAwesome/Font-Awesome/blob/7.3.1/svgs/brands/svelte.svg), © 2026 Fonticons, Inc. Recolored for the light popup. Path optimized with SVGO. [CC BY 4.0 attribution](../../../../apps/extension/public/ICON-CREDITS.txt) ships with the extension.

## Browser coverage, 2026-12-28

Started 2026-12-28T00:23:27Z. Development baseline and fixed replay each had 3/3 positives and 0/0 control matches. Added 3/3 positives and 0/4 control matches. Final total was 6/6 positives and 0/4 control matches. No fixed regressions or added failures. One rule iteration.

Built [Kit 2.37.0](https://www.npmjs.com/package/@sveltejs/kit/v/2.37.0) with adapter-static 3.0.9, Svelte 5.38.7 and appDir mosaic. No preload-data attribute was needed. After hydration in Chromium, removed all link elements and clicked Next. The same document rendered the second article, fetched a new node with initiator script and retained the inline __sveltekit_ prefix plus /immutable/entry/start. The start preload itself used initiator other. [Svelte's homepage](https://svelte.dev/) also had both inline fragments. A separate development build of Kit 3.7.0 and adapter-static 4.0.2 with custom-assets corroborated this shape and a new node request on About.

The scored cases reduce these observations to original examples. A separately compiled plain Svelte component added __svelte and a scoped class without the Kit global. Svelte secondary findings follow the Kit implication or the standalone control. No Kit control activated. Sapper markup is simulated. Avoid inferring Kit from a generic immutable folder or hash. Inline-only bundling, a removed bootstrap, SSR without client code and custom chunk naming can escape detection. Arbitrary-host timing alone cannot restore those markers.

Original reduced fixtures and rules. Existing icon retained. Development evidence only.

## Document response

Steam Vault supplied X-SvelteKit-Page: true on the HTML response. Require the standalone true value. A static export or proxy can omit this field, and a server can imitate it.
