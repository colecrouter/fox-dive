## Product review

2026-12-20 23:51:48 UTC. No focused development rows were available. One presentation pass used the [bundle audit](https://github.com/colecrouter/fox-dive/blob/95b135d2c3d8fe41080fbb323b7e5ab4eece9ce3/labs/workflow/products/README.md). The [JS browser entry](https://github.com/bugsnag/bugsnag-js) in 9.1.0 re-exports @bugsnag/browser. Both entry points produced the same runtime evidence. A Sentry init control stayed separate. Report a probable service integration without inferring active reporting or the exact wrapper. The sample uses the locked releases and does not measure cross-version recall.

## Shared stack utilities

Started 2026-12-24 01:32 UTC at c5c01a7. The focused evaluator had no cases. It scores exact target names and levels, while Bugsnag relies entirely on runtime attribution. Freeze the bundle inputs separately and check both the raw @bugsnag/browser runtime finding and its Probable product mapping. Leave the scoring rules unchanged.

Review the [browser notifier](https://github.com/bugsnag/bugsnag-js) distributed as readable and minified files, the @bugsnag/js wrapper and direct browser imports. Test the [disclosed Airbrake and stacktrace-js cases](../../s/sentry-browser/notes.md#secondary-findings) alongside [stackframe](https://github.com/stacktracejs/stackframe), [error-stack-parser](https://github.com/stacktracejs/error-stack-parser) and [stack-generator](https://github.com/stacktracejs/stack-generator). Parsing an exception, constructing a frame or walking the stack cannot attribute the notifier. A high vote count can come entirely from those dependencies.

All 18 votes on Airbrake 2.1.9 reproduced with error-stack-parser 2.1.4 alone, including six from stackframe 1.3.4. The stacktrace-js 2.0.2 bundle added two groups, both present in stack-generator 2.0.10. Combining these controls accounted for all 20 groups. Neither disclosed application's retained input list contained a Bugsnag module.

One [selection change](javascript/selection.json) removed those groups after ownership resolution. The full source history remains available. The runtime now ships 419 of the previous 512 keys in 147 of 167 groups. Three anonymous groups account for 43 removed keys. One groups 35 variants under the same name and could include unrelated code. Recheck anonymous mappings when updating the SDK. Raising the threshold would leave the underlying attribution error intact.

### Fixed comparison

The regular evaluator returned no cases and wrote no snapshot. For this comparison, freeze SHA-256 digests and labels before filtering, then check the same inputs using the production parser and `inspect` followed by `products`. Count each file once. The raw finding must name @bugsnag/browser and the product must be Bugsnag at Probable. No SDK initialization or event delivery is involved.

- Nine positives matched before and after. These comprised the readable and minified browser distributions of 8.8.1 and 9.1.0, direct and wrapped browser builds of 9.1.0 with minification on and off, and the disclosed 9.1.0 application. The weakest retained 51 votes.
- Eight of ten controls initially matched. Both disclosed false positives and the six standalone utility builds fell to zero votes. The two Sentry init controls stayed clear. Replaying all 22 disclosed Sentry files changed only the Airbrake and stacktrace-js findings.
- For the paired builds use esbuild in browser mode with ESM output and legal comments disabled. Assign the default import to window.reporter for @bugsnag/browser, @bugsnag/js and each standalone utility. Re-export init for @sentry/browser 11.28.0. Use the package versions above. The [packed-index regression](../../../../tests/grouped.test.mts) checks representative utility and notifier keys in both development and production.
- The utility replay retained 210 supported export pairs, 16/18 fixed positives and zero false positives in 18 controls. Both previously missed Zustand cases remained unresolved.

The nine positives cover two SDK releases and several builds of the same implementation. These are regression checks. Independent validation still needs fresh cases, especially older or customized builds.
