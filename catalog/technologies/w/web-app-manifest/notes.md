# Web App Manifest

The [manifest link relationship](https://www.w3.org/TR/appmanifest/#linking) identifies the declaration regardless of filename. Whitespace-only href values can match. No fetch, URL validation, installability or service worker claim.

## Popup icon

Use the fallback. Neither Simple Icons nor Font Awesome supplies a manifest-specific mark. The [specification’s icons member](https://www.w3.org/TR/appmanifest/#icons-member) describes artwork for individual applications. I found no dedicated manifest mark. A generic document would also fit other metadata, and the PWA logo could suggest installability from a link alone.
