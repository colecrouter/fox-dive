# Firebase Authentication

The [web SDK inventory](https://firebase.google.com/docs/web/learn-more) lists the compat authentication script separately from Firebase core and other products. [CDN setup](https://firebase.google.com/docs/web/alt-setup) also documents the modular file. The timing case for the modular file models an import without a script tag. Firebase Hosting can coexist independently, and Firebase Auth can use federated providers without their SDKs being present on the page.

An intercepted Chromium test with an inert module body verified that an inline module import is collected with a script initiator and yields the SDK finding.

TODO: Examine npm-bundled imports for distinct evidence.

Fixtures use original synthetic markup and timing.

## Popup icon

Uses the shared placeholder. [Firebase brand guidelines](https://firebase.google.com/brand-guidelines) specify a 24 px minimum for the logo and restrict standalone product icons to contexts with clear Firebase branding. The popup slot is 20 px.
