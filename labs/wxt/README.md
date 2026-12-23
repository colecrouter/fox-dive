# WXT popup trial

Use Node 26 and Vite+ with the normal [workspace prerequisites](../../README.md). From the repository root, prepare the production catalogue, scanner and worker once, then start the development server.

```sh
vp run build
cd labs/wxt
vp install --frozen-lockfile
vp run dev
```

In a Chromium development profile, disable the release copy and load `labs/wxt/.output/extension-dev` unpacked. Keep the server running. Open the toolbar popup on a regular web page. Edit [Popup.svelte](../../apps/extension/Popup.svelte) or [popup.css](../../apps/extension/popup.css) to see changes in the open popup. The runner is disabled so WXT won't open another browser. Development adds tabs, localhost access, a background worker and a local script origin. Never distribute the development directory.

WXT compiles the shared popup, generates the manifest and packages both database sizes. The trial reuses the existing worker bundle, scanner, databases and extension icons. After changing those or the generated catalogue, rerun the root build and restart the server. The small HTML entry is local to the trial.

## Compare with the release

Stop the server and run `vp run verify` in this directory. It builds both ZIPs under `.output`, compares their contents to the unpacked builds, checks production manifest equality and scanner asset parity, prints sizes and runs the existing Chromium toolbar tests against both outputs and a granted-permission copy. The root release build stays independent.

The local lockfile isolates WXT and its Vite dependencies. The lab overrides linkedom's htmlparser2 dependency to major 11 to use the patched domutils 4 line. Remove the override once the upstream dependency resolves a patched version. Recheck both development reloads and production packaging when updating it.
