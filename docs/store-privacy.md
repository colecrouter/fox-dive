# Chrome Web Store privacy review

The 0.1.0 compact build was submitted for review. The current Chromium build adds the sidePanel permission. Confirm these dashboard answers against the final package before each submission.

## Single purpose and prominent listing copy

> Identify the technologies behind the page you choose. Opening Fox Dive inspects the active tab's main document, scripts, styles and resource activity on your device. It may request HTTPS scripts again from their original hosts, including URL query strings. Fox Dive keeps no scan history. Optional report links open GitHub with the extension version and, for incorrect matches, the selected technology name and confidence. Optional Reload & scan reloads the page to check selected document response headers. Save your work first.

Keep this explanation near the start of the listing. The popup links to a packaged copy of the [privacy policy](../PRIVACY.md) and its settings explain the optional reload. Avoid claims that the extension is offline or makes no requests. Chrome's [User Data FAQ](https://developer.chrome.com/docs/webstore/program-policies/user-data-faq) covers disclosure even for local processing.

## Permission justifications

| Dashboard field | Proposed explanation |
| --- | --- |
| `activeTab` | When the user opens the popup, temporarily access the selected tab's URL and origin to identify its technologies. No persistent host access is requested. |
| `scripting` | Run packaged checks in the main frame on request. The isolated collector reads markup, script sources, CSS and timing information. A second check in the same document's main world tests known runtime properties and returns boolean flags. |
| `webRequest` (install time) | Only Reload & scan listens for the selected tab's main document request. Check the response of a successful same-URL GET for server, framework and cache signals unavailable from markup. Listeners stop on completion, failure, timeout or popup closure. Ordinary scans never register these listeners. In clean Chromium profiles a runtime grant could succeed without delivering the requested events. |
| `sidePanel` | Let the user keep a technology report visible while interacting with a page. The panel uses temporary access. Users can opt into ordinary scans on navigation and refresh. Changing origins pauses scans until the user restores access via the toolbar. Switching tabs clears results and requires a new scan. Closing the panel ends the opt-in. |
| Host permissions | None declared. The HTTP and HTTPS patterns in the reload listener filter events within granted access. They do not grant access to all sites. |

The [manifest](../apps/extension/wxt.config.ts) declares no background service worker, persistent content scripts, storage, history, cookies or tabs permission. [Temporary tab access](https://developer.chrome.com/docs/extensions/develop/concepts/activeTab) permits the tab operations used here. The [reload observer](../apps/extension/reload.mts) uses the [webRequest API](https://developer.chrome.com/docs/extensions/reference/api/webRequest) without blocking or changing requests.

## Data usage and remote code

- **Web history** covers the selected page address and resource URLs. Fox Dive has no browsing history database access. Script hosts can see repeat requests and their query strings.
- **Website content** covers document structure, attributes, readable CSS, scripts, runtime signals and the optional response checks. Page data may incidentally contain sensitive information. Fox Dive does not seek authentication information, form values, personal communications, precise location or user interaction histories.
- **Remote code — No.** The [worker](../apps/extension/worker.mts) parses downloaded JavaScript as text. Only packaged code executes as extension logic. The parser, catalogue, icons and fingerprint database ship in the ZIP. The CSP allows WebAssembly compilation for the packaged parser. The extension does not interpret remote commands, follow script redirects or download rule updates. See [Manifest V3 requirements](https://developer.chrome.com/docs/webstore/program-policies/mv3-requirements).
- **Use and transfers.** No sale, profiling, credit decisions, advertising, remote analytics or developer access to scans. Repeat script requests go to the page's script hosts, with credentials and referrers omitted. Reloading uses normal browser navigation. Publisher links open on request. Report links share the form name and Fox Dive version with GitHub on opening. Incorrect match links also include the technology name and confidence. Users enter reproduction details directly on GitHub. The [policy](../PRIVACY.md) distinguishes local preferences and the interruption hint from browser-managed caching.

Disclose Web history and Website content in the [Privacy practices tab](https://developer.chrome.com/docs/webstore/cws-dashboard-privacy). Recheck the live definitions and certifications before signing. The publisher must confirm that all data uses and transfers meet the [Limited Use policy](https://developer.chrome.com/docs/webstore/program-policies/limited-use).

## Before submission

1. After the repository becomes public, verify that [the policy URL](https://github.com/colecrouter/fox-dive/blob/main/PRIVACY.md) and the project homepage link work signed out. Use a stable public HTTPS copy if the repository stays private. Keep the Limited Use statement visible. Confirm the listing has a working developer contact.
2. Run `vp run verify`. [Archive checks](../tests/archives.test.mts) pin the release manifest and compare the packaged policy with the published source. [Request checks](../tests/privacy.test.mts) exercise HTTPS-only acquisition and inspect worker replies. [Toolbar tests](../tests/smoke.mts) check the local link and exercise the unmodified build. Run `vp run release:browser` against the candidate ZIP.
3. On a clean Chrome profile, review the store installation disclosure. Confirm the initial scan does not reload the tab. Open Side panel and enable Auto-rescan before the first scan. Navigate within the origin, then to a subdomain. Verify that scanning pauses until the toolbar restores access. Switch tabs and confirm the report clears without unchecking Auto-rescan or scanning the new tab. Choose Reload & scan, verify one successful reload and check that Rescan drops header-only results. Inspect network traffic on a controlled page. Confirm only expected script requests, navigation and user-selected links leave the browser.
4. Compare the final listing, dashboard answers and policy to the chosen ZIP. Revisit this review before adding new permissions, destinations, retained data or telemetry.
