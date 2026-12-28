# Symfony UX Live Components

[2.4.0 subscriber](https://github.com/symfony/ux-live-component/blob/v2.4.0/src/EventListener/AddLiveAttributesSubscriber.php) emits the live controller with URL and JSON data. [2.8.0](https://github.com/symfony/ux-live-component/blob/v2.8.0/src/Util/LiveAttributesCollection.php) and [3.0.0](https://github.com/symfony/ux-live-component/blob/v3.0.0/src/Util/LiveAttributesCollection.php) emit name and dehydrated props. Require the live controller token and corresponding attributes together on one element. These declarations can survive without initialization. A custom Stimulus controller reproducing the entire convention remains ambiguous. A name, URL, data-model or Stimulus alone is too common. Compare Symfony UX Autocomplete, a plain feed controller, clipboard behavior and Laravel Livewire.

[3.9.1 package](https://registry.npmjs.org/@symfony/ux-live-component/-/ux-live-component-3.9.1.tgz) exposes [controller](https://cdn.jsdelivr.net/npm/@symfony/ux-live-component@3.9.1/dist/live_controller.js) and [stylesheet](https://unpkg.com/@symfony/ux-live-component@3.9.1/dist/live.min.css). Exercise both CDN declarations and simulated removed resources. Local hashed builds may hide ownership.

Chromium snapshots before and after registering live via Stimulus 3.2.2 on fresh roots confirmed connection with a plain controller, the 2.4.0 distribution and 3.9.1. No distinct global appeared. Only 3.9.1 added __component, a generic element property unsuitable alone. The rendered fixture inserts a multi-controller root without loading a package.

[3.9.1 server output builder](https://github.com/symfony/ux-live-component/blob/v3.9.1/src/Util/LiveAttributesCollection.php) retains the name and props pair. Attribute presence does not validate JSON. The optional asset allowlist schema rejects the underscore in live_controller.js. The exact package rule therefore accepts JS and CSS throughout that package, including any future companion files. It cannot establish component initialization.

Started 2026-12-28 00:24:43 UTC at 3316a8d0fec99ea6aba97b0a06641df29c77e2a5. New ID, no prior cases. Development freeze with unchanged starter rule found 0/7 and activated 0/6 controls. One scored revision after correcting the allowlist schema error recovered 7/7 at Probable with 0/6 control activations. Livewire and jsDelivr appeared independently. No added cases or regressions. Original synthetic examples and rules. No third-party code or artwork included. Icon omitted pending approval.

## Original fullstack review

The [initial independent comparison](../../../../docs/research/fullstack-validation.md#independent-results) recorded 2/2 positives and no eligible controls after 1 exclusion. The separate supplemental comparison recorded 2/2 positives and 0/2 control hits after 2 exclusions.
