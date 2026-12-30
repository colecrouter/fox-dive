# Clerk

The [JavaScript quickstart](https://clerk.com/docs/js-frontend/getting-started/quickstart) shows a browser script on the application's Frontend API origin. The declaration pairs the versioned Clerk package path and browser filename with a publishable key attribute. The selector uses the attribute prefix only and ignores URLs with query strings or fragments. For shared package CDNs, the standalone and legacy browser files were checked in [@clerk/clerk-js 6.50.6](https://www.npmjs.com/package/@clerk/clerk-js/v/6.50.6). These signals can appear before initialization.

The [@clerk/ui 1.48.0 package](https://www.npmjs.com/package/@clerk/ui/v/1.48.0) supplies the rendered sign-in signal. `components/SignIn/index.js` names the flow, `components/SignIn/SignInStart.js` names the start screen, and `customizables/Flow.js` and `customizables/classGeneration.js` turn these into the root and screen classes. Require the screen marker inside the sign-in root. The fixtures are original synthetic examples.

A hosted sign-in link, logo, OAuth redirect or unrelated Clerk package chunk is insufficient evidence of a browser SDK or widget. TODO Test SDKs bundled into first-party scripts that do not render Clerk UI. Compare any candidate fingerprints against related Clerk packages before using them.

## Popup icon

Use the extension's default icon. The [Clerk website terms](https://clerk.com/legal/website-terms) reserve the logo, and [Simple Icons](https://github.com/simple-icons/simple-icons/blob/16.41.0/DISCLAIMER.md) does not establish separate permission for the brand mark. No third-party artwork ships for this entry.
