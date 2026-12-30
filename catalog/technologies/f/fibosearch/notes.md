# FiboSearch

The [Storefront integration](https://fibosearch.com/documentation/storefront-theme/) and [appearance guide](https://fibosearch.com/documentation/customize-search-appearance/) identify the namespaced wrapper and input. The rule requires both on the same widget. Stock WooCommerce search, local autocomplete and isolated classes are controls.

The [published free plugin](https://wordpress.org/plugins/ajax-search-for-woocommerce/) registers `assets/js/search.js` or its minified counterpart in `includes/Scripts.php`. The rule requires the full WordPress plugin suffix so a generic search script or the plugin's admin script cannot match. A declaration can establish presence before widget markup or initialization. Script timing preserves that evidence after a tag is removed. Fetch timing is a control.

TODO: Check the Pro distribution and optimized bundles that rewrite the plugin path.

## Popup icon

Uses the shared search outline. A redistributable standalone widget mark was not verified.
