# Turbopack

Built the same small App Router page and lazy module with [Turbopack](https://nextjs.org/docs/app/api-reference/turbopack) and webpack in Next.js 15.5.9 and 16.4.6. Both production Turbopack builds registered chunks on a global queue, with a conditional current script, a numeric module ID and a factory. The registration must be the sole statement in a chunk. Both queue references must use globalThis, and the conditional must reference document.currentScript. This leaves no local declarations that could shadow either name and avoids building a semantic model for each chunk. Concatenation and wrappers can hide an otherwise valid registration. The webpack controls retained the framework and used a different registration format.

The evidence belongs to the loaded module. A third-party bundle can have its own toolchain. Neither Next.js itself, the spelling of a chunk URL nor a reference to a feature flag identifies this bundler. A Turbopack match does not imply the framework or a particular version.

TODO — Compare development chunks, earlier string module IDs and alternate runtime targets before relaxing the browser registration shape.

## Popup icon

Original T illustration under the project MIT license. The publisher's mark is outside this artwork review.
