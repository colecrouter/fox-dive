# Sift

The rule identifies the browser SDK from `cdn.sift.com/s.js` and documented SRI-style `/js/s-<digits>.js` script declarations, script preloads or script timing. This establishes SDK presence or an attempted load. Sift uses the SDK across fraud products, so the result does not name a licensed feature or imply that bot mitigation is active. [Sift integration documentation](https://developers.sift.com/docs/java/apis-overview/)

Controls include generic challenge markup, Turnstile, Cloudflare challenge scripts, unrelated hosts using the same filename, preconnect hints, inert data scripts and non-script timing. The cases contain inert HTML and synthetic timing records.

## Popup icon

The existing fallback is used. Sift publishes a media kit and identifies the logo as a trademark. Redistribution in a third-party extension remains unverified. [Sift Brand Center](https://sift.com/company/brand-center/)
