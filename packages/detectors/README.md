# Author a detector

Run these commands from the workspace root using a unique lowercase identifier, display name and exact script host. Substitute your own values.

```sh
npm run detector:new -- example-widget "Example Widget" cdn.example.org
npm run validate
npm run build
```

The scaffolder creates a directory without overwriting an existing one. Edit its detector.json and fixtures.json. The example uses a hypothetical domain. Review all evidence before distributing a build. See [SvelteKit](sveltekit/detector.json), [PayPal](paypal/detector.json), [Solid](solid/detector.json) and [cart markup](cart-functionality/detector.json).

## Contract

Keep id equal to the directory name. Keep it stable across releases. The name is the display and merge key, so use the exact existing JS label when adding evidence to an existing package. Categories group technologies. Use kind and category set to implementation for observations. Optional website, description and icon record presentation metadata. Use an HTTPS official link and a local PNG or SVG file. Icons are reserved for later UI work.

Each check needs a unique key, a reason that explains what was observed, a weight from 1 to 3, and one source.

- selector uses a CSS selector against the main document. Prefer specific attributes. Keep selectors simple because each runs on every scan.
- hosts matches exact lower-case hostnames, with tag set to script, stylesheet or resource. Optional path or prefix restricts the URL pathname. Query strings never match.
- contains checks a literal segment starting with a slash in a linked resource pathname, followed by at least one character.
- builtin references a collector flag using its existing key. New runtime probes need engineering review, the browser implementation, the compiler allowlist and the popup allowlist. A routine detector contains data only.

The compiler rejects duplicate names, IDs, repeated signatures, unknown relationships, malformed selectors and cycles. It cannot determine semantic overlap or the cost of all selectors. Generated code in packages/technologies/generated.mjs is rebuilt from the declarations. The version identifies the compiled page catalog. Binary and WASM digests are tracked separately.

## Evidence

A direct check of weight 3 earns Confirmed match. Use it for a distinctive signature. Indirect evidence totaling at least 3 gives Probable. Each key contributes once. An optional review threshold of 1 or 2 exposes weak evidence. Implementation observations use Observed. The engine preserves stronger existing code evidence and its file references.

Use arrays of detector IDs for implies, requires and excludes. Implications add probable parent evidence. Requirements wait for confirmed or probable findings. Exclusions skip a candidate when a conflicting result is already strong, in descending score then name order. They never erase bundle matches. Avoid exclusions between frameworks that can host one another. Family and runtime evidence remain separate.

## Review checklist

- Include positive and negative fixture arrays. Use minimal HTML or a boolean object for runtime facts. Test a plausible collision such as a similar hostname, bare attribute, unrelated widget or query-string mention.
- Record the source URL, repository revision if available, observed signal and limits in a sibling notes file for new research. Use original fixtures and document licenses for assets. The [public page samples](../../frameworks/README.md) illustrate evidence collection.
- Run validation and inspect the reasons. Build and reload the unpacked extension when exercising browser bindings. Use the playground for quick markup checks.
- New bundled-library references use the [existing fingerprint pipeline](../../catalog/README.md). Verify ownership and test a separate release before promoting hashes. Leave ambiguous matches at family or runtime level.
