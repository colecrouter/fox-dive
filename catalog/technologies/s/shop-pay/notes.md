# Shop Pay

Shopify documents a Shop Pay-specific payment request SDK and a dedicated accelerated checkout element. The SDK also covers non-Shopify storefronts. Bare Shopify assets, adjacent wallet buttons, and the Shop Pay Installments promotion are controls. [Payment request SDK](https://shopify.dev/docs/api/commerce-components/pay/javascript-sdk) · [Accelerated checkout markup](https://shopify.dev/docs/storefronts/themes/pricing-payments/accelerated-checkout)

Fixtures use original minimal markup and synthetic Resource Timing.

## Popup icon

Use the shared outline. The [Shop Pay design guidelines](https://shopify.dev/docs/api/commerce-components/pay/design-guidelines) cover checkout UI. [Shopify’s trademark terms](https://www.shopify.com/legal/trademarks) provide no verified grant for this placement.

## Shopify configuration

The disclosed Shopify example assigned the escaped shop.app/pay endpoint and redirect state on the ShopifyPay object. Require both code references and the quoted endpoint, with escaped or literal slashes, in the same inline script. This supports [Shop Pay](https://help.shopify.com/en/manual/payments/shop-pay) configuration only. Do not infer eligibility, a visible button or a completed payment. Generic Shopify settings and payment marks are controls.
