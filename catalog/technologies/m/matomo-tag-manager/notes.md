# Matomo Tag Manager

The [vendor installation reference](https://matomo.org/faq/how-to-install/set-up-a-tracker-proxy-on-your-domain-using-matomo-tag-manager/) documents the container script separately from the Matomo Analytics tracker. The declaration rule recognizes containers on the Matomo Cloud CDN.

The [upstream generated embed fixture](https://github.com/matomo-org/tag-manager/blob/2c7c06d6be63f94ae827db5fcdadbbda155c255b/tests/System/expected/test_live_with_content__TagManager.getContainerEmbedCode.xml) shows a startup timestamp key, a startup event and a container URL in the same script that creates the script element. Those markers identify the default inline embed on both cloud and self-hosted installations. The startup event is matched in its generated single-quoted form. A queue stub, a bare self-hosted filename and a Matomo Analytics tracker are insufficient evidence.

TODO: Verify a product-specific runtime signal for self-hosted script tags, bundled containers and rewritten bootstraps.

## Popup icon

Uses the extension’s existing outline fallback. Redistribution rights for a suitable product-specific mark have not been established.
