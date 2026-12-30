# PayPal

## Phase 4.6, 2026-12-21

Started 20:09 UTC. Fixed 1/1 positives and 0/1 control matches. Compare explicit markup and removed loaders across endpoint variants. Test unrelated initiators, lookalike hosts and misleading queries. Generic globals and filenames cannot identify this integration. https://developer.paypal.com/sdk/js/configuration/

One iteration. On fixed inputs, 1/1 positives and 0/1 controls matched. On added inputs, 3/3 positives and 0/6 controls matched. No secondary matches. An intercepted browser load still matched after element removal. Timing buffer eviction can hide this evidence.

## Popup icon

[Font Awesome Free 7.3.1](https://github.com/FortAwesome/Font-Awesome/blob/7.3.1/svgs/brands/paypal.svg), © 2026 Fonticons, Inc. Recolored for the light popup. Path optimized with SVGO. [CC BY 4.0 attribution](../../../../apps/extension/public/ICON-CREDITS.txt) ships with the extension.

## Shopify configuration

A disclosed Shopify document declares v4 PayPal metadata with a shop ID and a production environment. Require the named metadata element, nonempty shop ID, explicit true flag and production setting together. This can survive without PayPal SDK loading and does not establish that payments are enabled. The ID and other attribute values stay in the document. Standalone marks and disabled declarations do not qualify.
