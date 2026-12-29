# JavaScript internationalization coverage

The catalog claims client code presence, including transitive dependencies. Server rendering, locale links, translated text and locale JSON alone cannot establish which library produced them. See individual entry notes for pinned sources and artwork.

## Development replay

Scanned published JavaScript and esbuild-minified variants with the native structural analyzer. These are development samples, not independent estimates of recall.

- i18next, Lingui Core, Fluent Bundle, ngx-translate and Transloco require their methods on the same class. Older prototype builds can escape detection.
- React i18next defaults and Vue I18n's plugin registry identify the adapters separately. The standalone Intlify core did not match. Transloco identifies the product without inferring which npm namespace supplied it.
- React Intl's standalone module identified the adapter. Its browser bundle also included and identified IntlMessageFormat. The ICU parser alone matched neither. Svelte i18n and Lit Localize each need their own runtime evidence.
- Polyglot.js, Globalize and Tolgee Web use diagnostics with supporting properties. Tolgee core alone did not match. Removing diagnostics or the browser plugin can remove coverage.
- Paraglide JS matched a generated English/French runtime using a custom cookie name and base locale fallback. Wuchale matched its published runtime with development checks disabled by esbuild. TODO test additional generated app builds, especially static locales and template helper elimination.
- Angular Localize matched the runtime translation module, including its bundled build. The initialization-only bundle did not match. TODO check the metadata parser alongside a bound global registration. Fully inlined translations and Lit transform output can lack any attributable runtime.

## Deferred products

- [next-intl 4.17.5](https://unpkg.com/next-intl@4.17.5/dist/esm/production/shared/NextIntlClientProvider.js) delegates to use-intl. The production provider's locale guard loses its diagnostic. TODO compare client-only bundles with standalone use-intl before attributing the Next.js integration.
- [Lingui React 6.13.0](https://unpkg.com/@lingui/react@6.13.0/dist/index.mjs) guards its distinctive hook error behind a development check. TODO test whether context proxy creation plus binding the translator survives across releases. Lingui Core alone cannot establish React usage.
- [typesafe-i18n 5.27.1](https://unpkg.com/typesafe-i18n@5.27.1/dist/i18n.all.js) combines generated wrappers with generic interpolation and plural handling. TODO compare retained parser functions across minimal generated builds and competing interpolators.
