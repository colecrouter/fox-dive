# Extension regression lab

See [the extension guide](../../apps/extension/README.md) for installation.

From the production root run `npm run build`, then reload the unpacked extension. The [native experiment](../native/README.md) documents the research corpus prerequisites.

From the prepared labs directory run `npm run test:extension` to build, compare all 330 previous cases and exercise the actual toolbar popup on loopback pages in isolated Chromium. The test uses Chromium's DevTools extension action command and checks lazy imports, cross-origin responses with and without CORS, inline code, malformed scripts, evidence, hidden query strings and an empty page. Test browser flags are unnecessary for normal use.
