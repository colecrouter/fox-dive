# Integration candidates

Start with **Datadog Browser RUM, LaunchDarkly, Algolia, Clerk and Tawk.to**. These answer five questions a developer inspecting a page might ask. What monitors performance? What controls feature releases? What powers search, sign-in and support? The first two extend small existing groups. The other three test the value of more specific filters.

## Scope and priorities

I compared selected categories in [Wappalyzer’s directory](https://www.wappalyzer.com/technologies/) with the 410 Fox Dive records at `fba90d5`, including 8 research and 5 experimental entries. Only 35 records carry the `integration` layer. The links below lead to the source lists. The order reflects developer usefulness, gaps in Fox Dive and how readily a normal scan might distinguish the product. It is a research recommendation, independent of market share.

Keep the existing [layers and function tags](../catalog-lookup-audit.md). A **new** tag below is a proposal for filtering within a layer. Hosted widgets and service clients fit `integration`. Standalone code such as Chart.js belongs under `client`. Revisit a new tag when at least two products would use it.

## First five investigations

Each row starts with one product. Use the other candidates to check attribution before expanding the group. All evidence ideas here need verification against vendor material and real distributions.

| Function and source | Start with | Why it helps | First experiment and control | Follow-ups |
| --- | --- | --- | --- | --- |
| [Monitoring](https://www.wappalyzer.com/technologies/rum) · `monitoring` | Datadog Browser RUM | Extends Sentry and Bugsnag into browser performance monitoring. | Compare a RUM loader and a bundled RUM client with a logs-only build. Exclude shared SDK utilities. | New Relic Browser, Microsoft Application Insights |
| [Feature management](https://www.wappalyzer.com/technologies/feature-management) · `feature-flags` | LaunchDarkly | Gives Statsig a peer and helps explain client-side rollout tooling. | Look for browser SDK code before initialization. Test a generic flag wrapper and a server SDK separately. | Flagsmith, Split |
| [Site search](https://www.wappalyzer.com/technologies/search-engines) · new `search` | Algolia | Helps explain search in documentation and storefronts. | Compare a bundled search client with an autocomplete UI using local data. Identify the client even if the backend is unknown. | Doofinder, Searchanise |
| [Authentication](https://www.wappalyzer.com/technologies/authentication) · new `authentication` | Clerk | Identifies the sign-in component on app pages. | Compare a declared browser SDK with a link to hosted login. Ignore generic OAuth parameters and button text. | Auth0, Google Sign-In |
| [Live chat](https://www.wappalyzer.com/technologies/live-chat) · new `live-chat` | Tawk.to | Makes the support widget discoverable alongside Intercom, currently tagged `ui`. | Check the widget loader before the chat opens. Test a support link and a page with another vendor’s launcher. | Zendesk Web Widget, Tidio |

## Next candidates using existing tags

| Fox Dive tag | Candidates and source | What to look for | What could mislead |
| --- | --- | --- | --- |
| `maps` | [Google Maps](https://www.wappalyzer.com/technologies/maps) | Distinguish an embedded map from the JavaScript API loader in the reason. | Directions links and static screenshots |
| `forms` | [Jotform, Gravity Forms, Ninja Forms, Google Forms](https://www.wappalyzer.com/technologies/form-builders), Microsoft Forms | Hosted form frame or plugin-specific assets paired with form markup | Outbound form links and copied WordPress themes |
| `reviews` | [Trustpilot, Loox, Yotpo Reviews](https://www.wappalyzer.com/technologies/reviews) | Review widget declaration specific to the product | Rating schema, badge images and unrelated Yotpo products |
| `payments` | [Google Pay](https://www.wappalyzer.com/technologies/payment-processors), [Klarna Checkout, Afterpay](https://www.wappalyzer.com/technologies/buy-now-pay-later) | Payment SDK or checkout component with a product-specific declaration | Card logos, installment ads and availability checks such as the [open Apple Pay case](../backlog.md#attribution-reviewer) |
| `analytics` | [Segment, RudderStack](https://www.wappalyzer.com/technologies/customer-data-platform) | Browser event collection SDK or distinctive loader | Shared event queues and downstream analytics tags |
| `fonts` | [Adobe Fonts, Bunny Fonts](https://www.wappalyzer.com/technologies/font-scripts) | Provider-specific font stylesheet or kit declaration | Font family names and preconnect hints |
| `ui` | [Chart.js, Highcharts](https://www.wappalyzer.com/technologies/javascript-graphics) | Package assets and bundled library fingerprints for dashboard developers | Generic canvas, SVG and chart wrappers |

## Additional functions worth testing

| Proposed tag | Candidates and source | User benefit and research boundary |
| --- | --- | --- |
| `consent-management` | [OneTrust, CookieYes, Usercentrics](https://www.wappalyzer.com/technologies/cookie-compliance) | Identify the banner provider. Compare with Cookiebot under `tag-management`. A common consent API cannot establish ownership or compliance. |
| `video-embed` | [YouTube, Vimeo, Wistia](https://www.wappalyzer.com/technologies/video-players) | Identify hosted players from player frames or SDKs. Exclude thumbnails and watch links. Keep local Video.js player code distinct. |
| `feature-flags` (test a separate `experimentation` tag later) | [Optimizely Web Experimentation, VWO](https://www.wappalyzer.com/technologies/a-b-testing) | Distinguish testing clients from feature flags. Require product-specific code before naming a vendor’s experimentation product. |
| `comments` | [Giscus, utterances, Disqus](https://www.wappalyzer.com/technologies/comment-systems) | Explain discussion sections on blogs and documentation sites. Compare widget scripts with plain repository and discussion links. |

## Expansion backlog

Prioritize payments, forms, analytics and charting alongside the starter investigations. [Stripe is already supported](../../catalog/technologies/s/stripe/technology.json). Include it in the payment batch as a coverage review for Elements, embedded Checkout, and current browser loaders. Check plain Stripe links as controls.

The table has **262 distinct research leads** across 28 cohorts. It includes the five investigations above and the other names in the shortlist, plus additional vendor products, browser SDKs and embeds. Wappalyzer’s category pages are discovery sources. Some entries narrow a directory listing to the browser-facing product or extend a group with related leads. Counts measure research scope. [Wappalyzer technology directory](https://www.wappalyzer.com/technologies)

A `+` marks a proposed function tag. Keep the existing layers. Most hosted SDKs and widgets fit `integration`. Local libraries fit `client`, and CMS or storefront extensions should follow the existing layer convention for the role they play. Try the proposed tags first for consent, sign-in, search and chat. Reuse the listed tags for the remaining cohorts where possible. Use the proposed `embeds` tag for third-party content and widgets placed directly on the page. A plain link is insufficient. Use the existing `internationalization` tag for translation services and plugins.

### Investigate first (129)

Start with the five investigations above, then use the rest of this group to build reusable controls for loaders, embeds and bundled clients.

| Cohort | Fox Dive function | Candidates | Evidence to test and negative controls | Directory |
| --- | --- | --- | --- | --- |
| Checkout and installments | `payments` | Google Pay, Shop Pay, Klarna Checkout, Afterpay, Scalapay, Tabby, Sezzle, Zip, Tamara, SeQura, Braintree, Adyen, Square Web Payments, Mollie | Payment component or specific SDK initialization. Check logos, payment availability and promotional banners. | [payment processors](https://www.wappalyzer.com/technologies/payment-processors), [buy now pay later](https://www.wappalyzer.com/technologies/buy-now-pay-later) |
| Charting libraries | `ui` | Chart.js, Highcharts | Check package assets and bundle fingerprints against chart wrappers and generic canvas/SVG output. | [JavaScript graphics](https://www.wappalyzer.com/technologies/javascript-graphics) |
| Monitoring and RUM | `monitoring` | Datadog Browser RUM, New Relic Browser, Microsoft Application Insights, Dynatrace RUM, Akamai mPulse, Elastic APM RUM, Pingdom RUM, SpeedCurve, Raygun, AppDynamics Browser RUM, Amazon CloudWatch RUM, Boomerang | RUM loader, browser agent bundle or product-specific telemetry endpoint. Check logs-only builds and shared tracing code. | [rum](https://www.wappalyzer.com/technologies/rum) |
| Feature flags | `feature-flags` | LaunchDarkly, Flagsmith, Split | Vendor browser client or initialization declaration. Check wrappers and generic flag payloads. | [feature management](https://www.wappalyzer.com/technologies/feature-management) |
| Experimentation | `feature-flags` | Optimizely Web Experimentation, VWO, Zoho PageSense, Kameleoon, AB Tasty, Adobe Target, GrowthBook, Convert Experiences, Dynamic Yield, Monetate | Web testing client or variation bootstrap. Test the same vendor's flag-only SDK. | [a b testing](https://www.wappalyzer.com/technologies/a-b-testing) |
| Consent banners | `+consent-management` | OneTrust, CookieYes, Usercentrics, Cookie Control, Google Funding Choices, Cookie Notice, iubenda, Consentmanager, Complianz, Pandectes, Didomi, Axeptio, Osano, Klaro, Termly | Banner loader or tenant config. Check consent APIs and generic banner markup. | [cookie compliance](https://www.wappalyzer.com/technologies/cookie-compliance) |
| Authentication | `+authentication` | Clerk, Auth0, Google Sign-In, Sign in with Apple, Facebook Login, LinkedIn Sign-In, Okta Sign-In Widget, Keycloak JavaScript adapter, Auth.js | Specific sign-in SDK or widget. Check generic OAuth redirects and provider logos. | [authentication](https://www.wappalyzer.com/technologies/authentication) |
| Site search | `+search` | Algolia, Doofinder, Searchanise, Yext, FiboSearch, Coveo, Site Search 360, Typesense browser client, Pagefind, AddSearch, Bloomreach Discovery, Athos Commerce | Search widget, browser SDK or recognizable generated index. Check local autocomplete and backend-only deployments. | [search engines](https://www.wappalyzer.com/technologies/search-engines) |
| Support chat | `+live-chat` | Tawk.to, Zendesk Web Widget, Tidio, LiveChat, Re:amaze, HubSpot Chat, Crisp, Gorgias, Help Scout Beacon, Chatwoot, Freshchat, Drift, JivoChat, Smartsupp | Widget frame or pre-open loader. Check contact links and unrelated products from the same vendor. | [live chat](https://www.wappalyzer.com/technologies/live-chat) |
| Hosted forms and form plugins | `forms` | Jotform, Gravity Forms, Ninja Forms, Formidable Forms, Web3Forms, Fluent Forms, Netlify Forms, Google Forms, Microsoft Forms, Everest Forms, Basin, Formstack, Fillout, FormAssembly, Form.io | Embed, distinctive form action or plugin assets paired with markup. Check generic forms and unrelated hosting. | [form builders](https://www.wappalyzer.com/technologies/form-builders) |
| Hosted video | `+video-embed` | YouTube embeds, Vimeo embeds, Wistia, Bitmovin Player, Brightcove Player, JW Player, Mux Player, Cloudflare Stream, Kaltura, Dailymotion embeds | Player frame, loader or identifiable packaged player. Check watch links, thumbnails and underlying shared players. | [video players](https://www.wappalyzer.com/technologies/video-players) |
| Analytics and replay | `analytics` | Yandex Metrica, Snowplow Browser Tracker, Amplitude, Heap, FullStory, Contentsquare, Mouseflow, Smartlook, LogRocket, Lucky Orange, Piwik PRO, Adobe Analytics, Google Ads Conversion Tracking | Vendor script, initialized replay module or narrow collection endpoint. Check common queues and product siblings. | [analytics](https://www.wappalyzer.com/technologies/analytics) |

### Build breadth (83)

Use these groups for follow-on batches once detection is reliable across the first wave. They broaden coverage for storefronts, content sites and product teams.

| Cohort | Fox Dive function | Candidates | Evidence to test and negative controls | Directory |
| --- | --- | --- | --- | --- |
| Customer data and tagging | `analytics` / `tag-management` | Segment, RudderStack, Adobe Experience Platform Identity Service, Tealium iQ, mParticle, Treasure Data, Insider, Emarsys, BlueConic, Lytics, Adobe Experience Platform Tags, Matomo Tag Manager, Ensighten, Commanders Act TagCommander | SDK/loader for the specific product. Check Tealium tag loading vs collection, and Adobe products that share infrastructure. | [customer data platform](https://www.wappalyzer.com/technologies/customer-data-platform), [tag managers](https://www.wappalyzer.com/technologies/tag-managers) |
| Surveys and feedback | `forms` | Qualtrics, Tally, Survicate, Getsitecontrol, Wufoo, Userback, Refiner, Formbricks, UserVoice, Qualaroo, Sprig, Wootric | Survey or feedback embed. Check outbound campaign links and any shared generic form library. | [surveys](https://www.wappalyzer.com/technologies/surveys) |
| Localization services and plugins | `internationalization` | Weglot, WPML, Polylang, GTranslate, LangShop, ConveyThis, Linguise, Bablic, langify, Transcy, Smartling, Easyling | Translation service loader or explicit plugin assets. Check language links and standard hreflang markup. | [translation](https://www.wappalyzer.com/technologies/translation) |
| Comments | `+comments` | Giscus, utterances, Disqus, IntenseDebate, Twikoo, wpDiscuz, Vuukle, Commento, Isso | Widget bootstrap or frame. Check outbound issue or discussion links. | [comment systems](https://www.wappalyzer.com/technologies/comment-systems) |
| Storefront reviews | `reviews` | Trustpilot, Loox, Yotpo Reviews, Trustindex, Rich Plugins Reviews, Trusted Shops, Google Customer Reviews, CusRev, Bazaarvoice, PowerReviews, Feefo | Vendor review widget or bundle. Check rating schema and unrelated vendor products. | [reviews](https://www.wappalyzer.com/technologies/reviews) |
| Marketing automation | `marketing` | Brevo, HighLevel, Marketo, MailerLite, OneSignal, Mailchimp for WordPress, ActiveCampaign, Privy, Attentive, Drip | Site-facing popup, push SDK or tracking loader. Scope to the customer-facing product and check bare signup links. | [marketing automation](https://www.wappalyzer.com/technologies/marketing-automation) |
| Maps and location embeds | `maps` | Google Maps, Mapbox.js, MapTiler, Amap, Apple MapKit JS, HERE Maps API for JavaScript, Esri ArcGIS Maps SDK for JavaScript | Real map embed, JS API loader or rendering SDK. Check static images, map links and generic tiles. | [maps](https://www.wappalyzer.com/technologies/maps) |
| Hosted fonts | `fonts` | Adobe Fonts, Bunny Fonts | Kit or provider stylesheet actively declared. Check font names, local copies and preconnect alone. | [font scripts](https://www.wappalyzer.com/technologies/font-scripts) |
| Hosted media assets (content layer) | Existing applicable function | Cloudinary, Imgix, Optimole, Adobe Dynamic Media Classic, Cloudimage, Bynder | Provider-specific transformed asset URL or loader. Attribute delivery observed for the asset and check generic CDN hosts. | [digital asset management](https://www.wappalyzer.com/technologies/digital-asset-management) |

### Selective expansion (50)

Prioritize candidates with clear browser evidence. These groups include narrower use cases, products that are easy to over-attribute and a small queue of adjacent frontend libraries.

| Cohort | Fox Dive function | Candidates | Evidence to test and negative controls | Directory |
| --- | --- | --- | --- | --- |
| Accessibility widgets | `+accessibility` | UserWay, AudioEye, EqualWeb, accessiBe, All in One Accessibility, Monsido | Vendor widget loader or recognizable UI root. Limit claims to widget presence. | [accessibility](https://www.wappalyzer.com/technologies/accessibility) |
| Bot protection | `bot-protection` | Cloudflare Bot Management, Akamai Bot Manager, Sift, DataDome, Wordfence, Sucuri | Distinct challenge component or product-specific first-party evidence. Check generic challenge pages and sibling CDN products. | [security](https://www.wappalyzer.com/technologies/security) |
| Storefront subscriptions and merchandising | `e-commerce` | Rebuy, Seal Subscriptions, Hextom Free Shipping Bar, BOGOS, Instafeed, Avada SEO, Booster Page Speed Optimizer | Product-specific storefront extension or component. Check shared platform assets and inactive app configs. | [shopify apps](https://www.wappalyzer.com/technologies/shopify-apps) |
| WordPress presentation and optimization | `site-builder` / `performance` / `metadata` | Divi, All in One SEO, Site Kit by Google, WP Rocket, LiteSpeed Cache, Autoptimize, WP Fastest Cache, EWWW Image Optimizer | Plugin asset plus rendered marker where practical. Check reused markup, cached output and theme-bundled libraries. | [wordpress plugins](https://www.wappalyzer.com/technologies/wordpress-plugins), [performance](https://www.wappalyzer.com/technologies/performance) |
| Third-party content embeds | `+embeds` | AddToAny, Elfsight, ShareThis, Pinterest widgets, Spotify Embeds, POWR, Issuu, Embedly, SoundCloud embeds, Ko-fi widgets, SnapWidget, Tagembed, Google Calendar embeds, Miro embeds, EmbedSocial, Iframely, Figma embeds | Vendor-specific iframe URL or widget loader. Check share links, logos and screenshots. | [widgets](https://www.wappalyzer.com/technologies/widgets) |
| Scheduling embeds | `+embeds` | Calendly, Cal.com, Acuity Scheduling | Advance only if a narrow embed or loader marker works. Check ordinary booking links. | [appointment scheduling](https://www.wappalyzer.com/technologies/appointment-scheduling) |
| Product onboarding | `ui` | Pendo, Appcues, Userflow | Advance only if the guidance widget has a distinct loader or markup. Check analytics-only builds. | [user onboarding](https://www.wappalyzer.com/technologies/user-onboarding) |

### Attribution and coverage boundaries

- **Existing entries and aliases.** Keep Cookiebot/Cybot, Cloudflare Browser Insights/Cloudflare Web Analytics, Smile/Smile App and Nuvemshop/Tiendanube as existing identities. Treat Brand + Product cases such as HubSpot Chat, Netlify Forms, Matomo Tag Manager and Cloudflare Stream as separate candidates only where evidence can distinguish the component from the existing product. Verify Auth.js/NextAuth.js and Brevo/Sendinblue across the old and new names.
- **Browser-visible scope.** Leave database engines, mail relays and server-only search and auth deployments outside this queue. A hosted product can be viable when a specific browser client or embed is identifiable. Capture the visible declaration and state its scope in the reason.
- **Batch sizing.** The first group offers 129 leads, close to the scale of the last expansion. Use the second group to replace candidates that turn out to have weak evidence or poor browser visibility. Start with representative products and controls, then advance candidates that pass. Browser visibility, product boundaries, fixture quality and licensed icon availability will determine the eventual detector count.

## How to decide whether to ship

Follow the [author workflow](../../CONTRIBUTING.md#catalog-changes) and [research profiles](profiles.md). Start with a vendor example, an uninitialized declaration where applicable, a common production build and the nearest lookalike. For lazy widgets compare scans before and after opening the feature. Check the [main document and available resource evidence](../evidence.md) without relying on frame contents or capturing user identifiers. A loader and its network request can describe the same clue.

Inspect reasons and secondary matches. A detected SDK says nothing about a successful login, a recorded session, an assigned experiment or a completed payment. Defer backend-only products and ambiguous brand matches until a distinctive browser-visible clue is available.
