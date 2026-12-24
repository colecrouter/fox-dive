# Firefox desktop assessment

This trial predates the Chromium move to install-time webRequest in Phase 8.6. Use the revision below to reproduce it. Retest the new manifest before drawing conclusions about current Firefox behavior.

Keep the first release Chromium-only. Firefox 162 can run the ordinary scan from the same compact bundle. A Firefox preview could reuse that bundle and hide **Reload & scan** and its permission settings. Shipping the current controls would let users reload a page and wait 20 seconds for a result that never arrives.

## What worked

Tested on Linux in disposable Firefox profiles with Fox Dive 0.1.0 at `e5c8926`. The extracted `dist/fox-dive.zip` matched `dist/extension-compact/` byte for byte. Its SHA-256 was `5738fa4c11375d328451c6cf9b3920e33d6c1d3894baa829868f9b65547c8e6e`.

| Desktop trial | Observation |
| --- | --- |
| Firefox 162.0.2, unchanged temporary extension | With a test-supplied active tab grant, the popup page reported Bootstrap, Svelte, SvelteKit, Popper and Redux Toolkit. The worker loaded the bundled WebAssembly engine and compact database. |
| Firefox 162.0.2, toolbar action | The same five results appeared after opening the popup. Reload sent a second document GET, then timed out. |
| Same toolbar test with `host_permissions` set to `["http://127.0.0.1/*"]` | Reload finished, reported that document response headers were checked and added Express from the fixture's response header. |
| Firefox 135.0.1, unchanged temporary extension with test-supplied grant | Discovery returned a frame with an error and no result. The popup displayed `o.result is undefined`. A diagnostic copy exposed an iteration error during discovery, before the runtime probe. |

The toolbar tests used scratch copies with a local script to report popup text and focus the reload button. Both retained the original scan code and optional `webRequest` permission. The loopback grant was the only manifest difference between them. No permission prompt was observed in that test profile. Temporary installation does not establish the signed installation or consent experience.

## Reproduce the comparison

1. Run `vp run build` and copy `dist/extension-compact/` outside the checkout. Keep the original release artifacts intact.
2. Start this local fixture with Node. The deliberately synthetic page exercises multiple paths through the scanner. Its names are regression expectations, not evidence of real package usage.

   ```sh
   node --input-type=module <<'JS'
   import { createServer } from "node:http";
   createServer((req, res) => {
     console.log(req.method, req.url);
     res.writeHead(200, { "Content-Type": "text/html", "X-Powered-By": "Express" });
     res.end(`<section data-bs-toggle="modal" class="shopify-section"></section><meta name="generator" content="SvelteKit"><script>window.Popper={createPopper(){}};function slice(name,actions,caseReducers){let r;return {name,actions,caseReducers,reducer:function(s,a){return r(s,a)},getInitialState:function(){return r.getInitialState()}}}</script>`);
   }).listen(8765, "127.0.0.1");
   JS
   ```

3. In a fresh Firefox profile, open `about:debugging#/runtime/this-firefox`, choose **Load Temporary Add-on** and select the copy's `manifest.json`. Visit `http://127.0.0.1:8765/`, open Fox Dive from the toolbar and record the results. Choose **Reload & scan** and watch for the second GET to `/`. Ignore favicon requests.
4. Repeat in a fresh profile with the loopback host permission above added to the copy. Check for Express only after the reload. Stop the server and remove the temporary copies.

## Before supporting Firefox

- **Header access.** Firefox [webRequest](https://developer.mozilla.org/en-US/docs/Mozilla/Add-ons/WebExtensions/API/webRequest) requires host access for observed requests. The loopback experiment isolates the effect of that access. If reload is needed, test an optional grant for the current site, denial and revocation before enabling it. Avoid persistent all-site access. Also test navigation races and popup closure.
- **Version floor.** Start with the tested 162 build. Handle missing discovery results explicitly before testing older versions. Separately, [document targeting](https://developer.mozilla.org/en-US/docs/Mozilla/Add-ons/WebExtensions/API/scripting/InjectionTarget) requires Firefox 153 or later according to MDN browser compatibility data 8.1.14. Keep the document binding to prevent mixing evidence across navigations. Skip the runtime probe if binding is unavailable.
- **Packaging.** Running `addons-linter` 10.18.0 on the unchanged directory reported one error (missing MV3 add-on ID) and two warnings (missing data collection declaration and an innerHTML assignment in Svelte's template helper). Prepare a separate Firefox manifest with a stable [Gecko ID and minimum version](https://developer.mozilla.org/en-US/docs/Mozilla/Add-ons/WebExtensions/manifest.json/browser_specific_settings). Review the generated helper and supply reproducible source for review. Keep the Firefox artifact separate from the Chromium ZIPs.
- **Privacy.** Review [Mozilla's data consent requirements](https://extensionworkshop.com/documentation/develop/firefox-builtin-data-consent/) against the [actual script requests](../PRIVACY.md) before choosing a declaration. Test HTTPS script retrieval, cookies, redirects and cross-origin restrictions with controlled servers. This trial used inline JavaScript only.

The full database, Firefox ESR, Android, signed installs, updates and private browsing remain unverified. No Firefox package is published or included in the release workflow.
