# Monaco Editor

Checked 2026-12-20. [Upstream release artifact](https://cdn.jsdelivr.net/npm/monaco-editor@0.52.2/min/vs/editor/editor.main.css) identifies the class or element vocabulary. Embedded VS Code surfaces can also render this editor. The signal cannot distinguish host products.

The editor checks inspect main-document markup and package CDN requests. It cannot establish a JS bundle import, active execution or a version.

No icon was verified.

## Development trial

Checked the [0.52.2 AMD loader](https://cdn.jsdelivr.net/npm/monaco-editor@0.52.2/min/vs/loader.js) and local monaco-editor 0.58.0 distribution and editor view sources. Fixtures cover editor.main.js, guarded textarea and inline editor creation alongside the existing viewport. A generic loader.js or inputarea can belong to other software. Require the versioned package CDN prefix and specific loader or editor path, or the editor and guard ancestors for textarea evidence. The [playground](https://microsoft.github.io/monaco-editor/playground.html) illustrates the API.

New findings are probable. Inline creation requires a DOM lookup in the same script. Comments or strings can match and the loader can be present without an editor. Aliases, query suffixes, private bundles and global-only installs may escape detection.

2026-12-20 16:38:23–16:39:46 CST, development only. Initial 1/4 positives and 0/4 false positives. Three missing rules for guarded input, CDN loader and inline setup. After a shared selector compile error was resolved, one scored iteration reached 7/7 and 0/8 including added fixtures. No secondary hits. Focused fixtures passed. Stopped at development coverage.

## Package CDN review, 27 December 2026

Started at 06:35 UTC from `4276ca5`. The frozen development cases retained 7/7 positives and 0/3 control activations. Final coverage including additional cases was 8/8 with the same controls.

Replaced the raw selector with exact monaco-editor package paths for the min and dev loaders and editor entries. Other AMD packages also ship loader.js. A synthetic 0.52.2 loader timing with a cache query matched without markup. A generic local AMD path cannot identify the package.

## Inline presence, 27 December 2026

A direct element reference bypasses document.getElementById. The qualified editor factory remains visible. An element lookup alone says nothing about Monaco.

[Development audit](../../../../docs/research/detection-effectiveness.md#inline-declaration-audit-27-december-2026), 18:40 UTC. One iteration took fixed matches from 8/8 to 8/8 with 0/3 control hits. Added cases matched 1/1.
