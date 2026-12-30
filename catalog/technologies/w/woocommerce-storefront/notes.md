# WooCommerce Storefront

The [Storefront theme](https://github.com/woocommerce/storefront/blob/trunk/inc/class-storefront.php) enqueues its parent and icon stylesheets under the `storefront-style` and `storefront-icons` handles. [WordPress core](https://developer.wordpress.org/reference/classes/wp_styles/do_item/) emits the corresponding element IDs. The rule requires both. Child themes can match when they retain both parent declarations. A pathname alone could name a different theme sharing the slug. The declaration does not establish that the WooCommerce plugin is active. Other themes could reuse the same pair of handles.

TODO: Review stylesheet optimization that strips WordPress IDs if an attributable signal remains.

## Popup icon

Uses the built-in outline. The WooCommerce mark identifies the broader product and is subject to [logo-use guidelines](https://woocommerce.com/trademark-guidelines/). No separately cleared Storefront mark was found.
