# Firefox desktop assessment

## Phase 9.4 — Desktop compatibility

Run `vp run build`, open `about:debugging#/runtime/this-firefox`, select **Load Temporary Add-on** and choose `dist/extension-firefox/manifest.json`. The build also writes an unsigned `dist/fox-dive-firefox.zip`. The release workflow attaches the Firefox ZIP and matching source to GitHub Releases. [Mozilla submission](releases.md#firefox-setup) is disabled by default.

### Site access in the preview

Ordinary scans use activeTab. **Reload & scan** checks for existing access first. If needed, **Allow & reload** calls [permissions.request](https://developer.mozilla.org/en-US/docs/Mozilla/Add-ons/WebExtensions/API/permissions/request) directly in the click handler. Waiting for a tab lookup inside that handler lost Firefox's user activation in the desktop trial. Refusal stops before navigation. A grant covers the current scheme and hostname across ports, paths and tabs. Reloads are disabled in private windows.

The Firefox-only background script manages permission cleanup. Only the popup observes network events. A port reserves a site while requesting access and capturing the document. A second popup attempting to borrow that temporary grant must wait and retry. The background records the exact pattern before offering the prompt. The popup sends a message every 15 seconds to keep the Firefox event page alive. The two-minute cleanup deadline starts when access is granted. It releases temporary access on completion, failure or disconnect. If a native prompt outlives the popup, a permission event catches late approval. Firefox does not tell the closed popup about refusal. Until a grant arrives or Firefox restarts, another reload of that site is blocked and granting the exact same pattern manually can trigger cleanup. Broader grants are left intact. A one-minute alarm checks expiry and retries cleanup. Startup recovers abandoned records. Existing access is left alone. See [privacy and retention](../PRIVACY.md).

In disposable Firefox 162.0.2 profiles the loopback page below showed five technologies before reload and six including Express after approval. Removing the grant before script injection prevented inspection. Both probes now finish before revocation, and external script fetching starts afterwards. Refusal made no second document request. A pre-granted site needed no prompt and retained its grant. Revocation also cleared activeTab, so the popup keeps the report and directs users to reopen for another scan. Closing the popup at approval and restarting the extension with a seeded grant and record both ended with no grant or record.

To reproduce the pre-granted case, copy `dist/extension-firefox/` outside the workspace and add `"host_permissions": ["http://127.0.0.1/*"]` to the copy’s manifest. Load it in a separate profile. Confirm **Reload & scan** proceeds without a prompt and inspect `await browser.permissions.getAll()` and `await browser.storage.local.get(null)` in the extension debugger afterwards.

The preview passed addons-linter with zero errors and one warning. The flagged `innerHTML` assignment is Svelte’s generated template creation helper. The popup uses compiled markup and text interpolation, with no raw HTML directive for scanned values.

### Initial compatibility trials

Tested December 25, 2026 on Linux in disposable Firefox profiles with the 0.2.0 build following `0544fbe`. Temporary copies used a local popup script to report the visible text and focus the button. Toolbar activation supplied activeTab. The fixture below and a loopback HTTPS server provided all test content. No production permission or store listing changed.

### What changed

- **Firefox 162.0.2** recognized Bootstrap, Svelte, SvelteKit, Popper and Redux Toolkit with the full index. The original install-time webRequest build still reloaded the page and timed out. With no site access, the revised build reports the limitation before navigating. There was one document GET in total.
- **With a loopback grant**, Firefox sometimes reported tab completion before the first webRequest callback. The previous code discarded that update. The [reload listener](../apps/extension/reload.mts) now rechecks tab readiness after validating the matching response when completion arrived early. The revised build made exactly one additional document GET and reported Express. The ordinary scan omitted Express.
- **Firefox 135.0.1** exposed a stylesheet collection without a usable iterator. Indexed access restored the four page and bundle results. Popper needed the runtime probe. When the document ID is unavailable, the popup skips the probe and reports limited coverage. It also handles missing per-frame results without exposing a JavaScript exception. [Document targeting](https://developer.mozilla.org/en-US/docs/Mozilla/Add-ons/WebExtensions/API/scripting/InjectionTarget) starts at Firefox 153 in MDN browser compatibility data 8.1.14. Test the actual minimum version before declaring one.

### Original permission experiment

Mozilla documents [host access for webRequest](https://developer.mozilla.org/en-US/docs/Mozilla/Add-ons/WebExtensions/API/webRequest) and [optional host permissions](https://developer.mozilla.org/en-US/docs/Mozilla/Add-ons/WebExtensions/manifest.json/optional_host_permissions). On Firefox 162, activeTab alone exposed no request events in the test. An explicit grant for `http://127.0.0.1/*` exposed the matching main-frame request and response. A host pattern covers multiple ports and paths.

In a separate scratch manifest, declare that exact loopback pattern under `optional_host_permissions`. Call `browser.permissions.request` for the pattern from the reload button click. Accept the Firefox prompt and invoke reload only after success. Express appeared and an explicit `permissions.remove` after completion changed `permissions.contains` from true to false. In a fresh profile, close the popup immediately after approval instead. On reopening, the grant was still present. This failure motivated the Firefox background script.

### External script requests

Two loopback TLS servers on different ports shared a hostname. A disposable profile trusted the test CA. The page set a secure cookie and inserted inert script elements so only Fox Dive requested those files. The script server returned identical Redux Toolkit code with an allowed CORS response, without a CORS grant, and behind a redirect. The worker analyzed only the allowed script, reported two skips and never requested the redirect destination. The server received the synthetic query string without the fragment. It received neither the cookie nor a referrer. All three requests included an Origin header containing the profile's `moz-extension://` identifier. Even unreadable responses can expose request metadata to the host.

## First Mozilla Add-ons release

Use the [listed submission flow](https://extensionworkshop.com/documentation/publish/submitting-an-add-on/) for desktop Firefox. The Firefox build packages the toolbar popup and full fingerprint index. Describe those features in the listing and use screenshots from the Firefox popup.

1. Keep the Gecko ID in [the manifest config](../apps/extension/wxt.config.ts) stable once the first version is submitted. Check Firefox 153 (the declared minimum), current desktop Firefox and any ESR version supported by that minimum. Test ordinary scans and the reload flow in fresh profiles using the fixture below. Cover approval, refusal, existing access, popup interruption and private windows.
2. Review the [privacy policy](../PRIVACY.md) against [Mozilla’s consent rules](https://extensionworkshop.com/documentation/develop/firefox-builtin-data-consent/). The manifest declares required browsing activity because refetching a script can send its URL, including the query string, to the original host. Review the actual install prompt and the Firefox Origin header behavior before submission.
3. From the exact release commit, follow the [build instructions](../README.md#build). Upload `dist/fox-dive-firefox.zip` and provide a source ZIP from the same commit, for example `git archive --format=zip --output=dist/fox-dive-firefox-source.zip HEAD`. The root README documents the build commands. Include the exact toolchain versions used and the loopback test steps in the reviewer notes. [Mozilla source submission requirements](https://extensionworkshop.com/documentation/publish/source-code-submission/)
4. After Mozilla approves the release, verify the signed install, the permission prompt and the live listing. Add the listing URL to the root README’s install links. Reuse the same listing for updates and verify the first signed upgrade when a second version is available.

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
