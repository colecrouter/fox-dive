# Vite

[Vite's backend integration guide](https://vite.dev/guide/backend-integration.html) documents the module declaration, including a dedicated dev-server origin. Vite also injects the declaration when it serves HTML, honoring the configured base. The selector accepts the bare relative path, an exact ending without query or fragment text, and the root endpoint with a query or fragment. It reports a declaration, including before the module executes.

Paths such as `/assets/index-*.js`, modulepreload links and generic compiler helpers also occur in other toolchains. Applications can also ship chunks built by multiple tools.

TODO: Consider a parsed-URL script timing rule for the reserved development endpoint when the script is no longer present in the DOM.

## Popup icon

[Simple Icons 16.41.0](https://github.com/simple-icons/simple-icons/blob/16.41.0/icons/vite.svg), CC0 1.0. Brand trademarks belong to their respective owners. Path optimized with SVGO.

## Production preload helper

Vite 6.4.6 and 8.4.6 emitted the same cancelable preload error event in split HTML builds with a lazy CSS dependency. The AST rule follows the dispatched event variable back to its constructor. It accepts the boolean and minified boolean forms observed in the four builds and ignores app code that only subscribes to the custom event. [Vite build options](https://vite.dev/config/build-options.html#build-modulepreload) describe how the preload helper is used.

TODO: Static and library builds can omit the error dispatcher. Establish ownership before using the separately copyable modulepreload polyfill as evidence.

## Build comparison

A second experiment used Vite 5.4.21, 6.4.6, 7.3.8 and 8.4.6 with two lazy JavaScript modules. Each split build matched before and after opening the lazy view. No flat build matched. A site's dependency-map helper and preload dispatcher can be in separate assets. The rule requires the dispatcher and does not require the dependency map to be present in the same file.
