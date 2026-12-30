# Parcel

Parcel 1.12.5 and Parcel 2.16.4 both generated a browser module registry. In Parcel 1 development and minified production output, and in Parcel 2 development output, the registry sets `isParcelRequire`, supplies a module constructor, and registers modules on the same function. The minified Parcel 2 production output instead assigns a generated `parcelRequire` global and attaches a registration function to the same registry binding. No particular project hash is pinned.

The sample was an HTML page with a classic script for Parcel 1 and a split entry with a lazy stylesheet for Parcel 2. The temporary Parcel 2 install needed a JSON source-map dependency compatibility fix to accept the fixture manifest. [Parcel's scope-hoisting notes](https://github.com/parcel-bundler/parcel/blob/v2/docs/Scopehoisting.md) describe its runtime registry.

TODO: Test unminified scope-hoisted output and native ESM builds that can omit the registry. Shared module resolution and CommonJS helpers provide insufficient attribution.

## Popup icon

The popup uses an original letter badge under the project MIT license. The project's artwork was outside this review's redistribution scope.
