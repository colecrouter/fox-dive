# Firefox desktop assessment

## Phase 9.4 — Desktop compatibility

Keep the Chromium release unchanged. For a first Firefox preview, offer ordinary scans and rescans with the full index. Omit the reload action, its help text and webRequest permission until the site access experience is settled. There is no Firefox distribution artifact or publishing job yet.

Tested December 25, 2026 on Linux in disposable Firefox profiles with the 0.2.0 build following `0544fbe`. Temporary copies used a local popup script to report the visible text and focus the button. Toolbar activation supplied activeTab. The fixture below and a loopback HTTPS server provided all test content. No production permission or store listing changed.

### What changed

- **Firefox 162.0.2** recognized Bootstrap, Svelte, SvelteKit, Popper and Redux Toolkit with the full index. The original install-time webRequest build still reloaded the page and timed out. With no site access, the revised build reports the limitation before navigating. There was one document GET in total.
- **With a loopback grant**, Firefox sometimes reported tab completion before the first webRequest callback. The previous code discarded that update. The [reload listener](../apps/extension/reload.mts) now rechecks tab readiness after validating the matching response when completion arrived early. The revised build made exactly one additional document GET and reported Express. The ordinary scan omitted Express.
- **Firefox 135.0.1** exposed a stylesheet collection without a usable iterator. Indexed access restored the four page and bundle results. Popper needed the runtime probe. When the document ID is unavailable, the popup skips the probe and reports limited coverage. It also handles missing per-frame results without exposing a JavaScript exception. [Document targeting](https://developer.mozilla.org/en-US/docs/Mozilla/Add-ons/WebExtensions/API/scripting/InjectionTarget) starts at Firefox 153 in MDN browser compatibility data 8.1.14. Test the actual minimum version before declaring one.

### Site permission decision

Mozilla documents [host access for webRequest](https://developer.mozilla.org/en-US/docs/Mozilla/Add-ons/WebExtensions/API/webRequest) and [optional host permissions](https://developer.mozilla.org/en-US/docs/Mozilla/Add-ons/WebExtensions/manifest.json/optional_host_permissions). On Firefox 162, activeTab alone exposed no request events in the test. An explicit grant for `http://127.0.0.1/*` exposed the matching main-frame request and response. A host pattern covers multiple ports and paths.

In a separate scratch manifest, declare that exact loopback pattern under `optional_host_permissions`. Call `browser.permissions.request` for the pattern from the reload button click. Accept the Firefox prompt and invoke reload only after success. Express appeared and an explicit `permissions.remove` after completion changed `permissions.contains` from true to false. In a fresh profile, close the popup immediately after approval instead. On reopening, the grant was still present. Popup cleanup cannot guarantee one-scan access. Either provide clearly disclosed, revocable per-site access or design and test cleanup that survives interruption and preserves pre-existing grants. The production extension does not request this grant.

### External script requests

Two loopback TLS servers on different ports shared a hostname. A disposable profile trusted the test CA. The page set a secure cookie and inserted inert script elements so only Fox Dive requested those files. The script server returned identical Redux Toolkit code with an allowed CORS response, without a CORS grant, and behind a redirect. The worker analyzed only the allowed script, reported two skips and never requested the redirect destination. The server received the synthetic query string without the fragment. It received neither the cookie nor a referrer. All three requests included an Origin header containing the profile's `moz-extension://` identifier. Even unreadable responses can expose request metadata to the host.

### Remaining release work

1. Prepare a Firefox-specific manifest and ZIP. Mozilla requires a [Gecko ID for MV3 signing](https://developer.mozilla.org/en-US/docs/Mozilla/Add-ons/WebExtensions/manifest.json/browser_specific_settings). The Chromium directory checked with addons-linter 10.18.0 produced one error for the missing ID and two warnings for the missing data declaration and generated Svelte innerHTML assignment. Review the generated helper and provide reproducible source.
2. Review [Mozilla's built-in consent rules](https://extensionworkshop.com/documentation/develop/firefox-builtin-data-consent/) and update the Chromium-only [policy](../PRIVACY.md) for Firefox. Account for third-party script URLs, queries and the observed Origin header. Local matching alone cannot establish the correct declaration.
3. Validate the chosen desktop minimum, ESR, signed installation and updates, private browsing behavior, permission refusal and revocation. Android is outside this desktop trial.

To repeat ordinary and reload checks, run `vp run build`, copy `dist/extension/` to a temporary directory and use steps 2–4 below. Use a fresh profile for each grant. For the pre-granted case add `"host_permissions": ["http://127.0.0.1/*"]` only to the temporary manifest. Confirm the document count and popup result. The scripted permission prompt and TLS trials above used separate test-only fixtures.

## Historical Phase 8.4 trial

### What worked

Tested on Linux in disposable Firefox profiles with Fox Dive 0.1.0 at `e5c8926`. The extracted `dist/fox-dive.zip` matched `dist/extension-compact/` byte for byte. Its SHA-256 was `5738fa4c11375d328451c6cf9b3920e33d6c1d3894baa829868f9b65547c8e6e`.

| Desktop trial | Observation |
| --- | --- |
| Firefox 162.0.2, unchanged temporary extension | With a test-supplied active tab grant, the popup page reported Bootstrap, Svelte, SvelteKit, Popper and Redux Toolkit. The worker loaded the bundled WebAssembly engine and compact database. |
| Firefox 162.0.2, toolbar action | The same five results appeared after opening the popup. Reload sent a second document GET, then timed out. |
| Same toolbar test with `host_permissions` set to `["http://127.0.0.1/*"]` | Reload finished, reported that document response headers were checked and added Express from the fixture's response header. |
| Firefox 135.0.1, unchanged temporary extension with test-supplied grant | Discovery returned a frame with an error and no result. The popup displayed `o.result is undefined`. A diagnostic copy exposed an iteration error during discovery, before the runtime probe. |

The toolbar tests used scratch copies with a local script to report popup text and focus the reload button. Both retained the original scan code and optional `webRequest` permission. The loopback grant was the only manifest difference between them. No permission prompt was observed in that test profile. Temporary installation does not establish the signed installation or consent experience.

### Reproduce the comparison

1. At `e5c8926`, run `vp run build` and copy `dist/extension-compact/` outside the checkout. Keep the original release artifacts intact.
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
4. Repeat in a fresh profile with the loopback host permission from the Phase 9.4 instructions added to the copy. Check for Express only after the reload. Stop the server and remove the temporary copies.
