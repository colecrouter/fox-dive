# Judge.me

Started on 28 December 2026 at 05:58 UTC on `981d491`. The fixed declaration matched 1/1 positives. The Klaviyo Reviews control stayed clear, 0/1.

The publisher describes [platform-independent widgets](https://judge.me/help/en/articles/8394958-platform-independent-widgets) and [Liquid declarations](https://judge.me/help/en/articles/12058208-liquid-code-for-judge-me-widgets). A badge or review block can be declared before a loader is present. Compare these with a different review provider using the same product identifier. A generic star rating, data-id or copied wrapper class cannot establish the provider. No inference about Shopify hosting follows from the markup. The markup test is a reduced declaration, with no live service or activation.

## Development comparison

With the original selector the badge activated one supporting key but produced no finding. A single iteration constrained the same key to the paired provider and product widget classes with a nonempty data-id attribute. The original 1/1 and 0/1 held. The new badge and legacy review block both matched, with no hit on the replacement-widget control (0/1). The replacement example deliberately retains the original wrapper. Focused inspection passed 2 positives and 1 control. Klaviyo and Klaviyo Reviews on the other rating service are expected. The previous supporting class alone could not produce a finding. Saved complete widget markup can still produce a declaration after a service is disabled.

## Independent follow-up on 28 December 2026

The [replay](../../../../docs/research/judge-me-validation.md) excluded a near-duplicate declaration. Hits rose from 3/18 to 5/18 with 0/7 control hits. The two recoveries are related variations of one WooCommerce integration. Both original hosted pages still missed. Whitespace-only IDs and unresolved Liquid substitutions are excluded. A declaration supports presence even when activation cannot be observed.
