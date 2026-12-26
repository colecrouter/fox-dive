# Chrome Web Store listing

Draft for the Chromium build. Nothing here submits or publishes an extension.

## Dashboard fields

- **Name** — Fox Dive
- **Summary** — Identify technologies on the active page locally. Scans inspect page content and may request HTTPS scripts again.
- **Category** — Developer Tools
- **Language** — English
- **Homepage** — https://github.com/colecrouter/fox-dive
- **Support** — https://github.com/colecrouter/fox-dive/issues
- **Privacy policy** — https://github.com/colecrouter/fox-dive/blob/main/PRIVACY.md

The name and summary come from the [manifest](../apps/extension/wxt.config.ts). Verify all three URLs while signed out after the repository becomes public. Confirm the publisher contact and [privacy disclosures](store-privacy.md) before submission.

## Detailed description

Identify the technologies behind the page you choose. Opening Fox Dive inspects the active tab's main document, scripts, styles and resource activity on your device. It may request HTTPS scripts again from their original hosts, including URL query strings. Fox Dive keeps no scan history. Optional report links open GitHub with the extension version and, for incorrect matches, the selected technology name and confidence. Optional Reload & scan reloads the page to check selected document response headers. Save your work first.

Curious whether a site uses SvelteKit or a particular JavaScript library? Open Fox Dive from the Extensions menu. Browse results by category, with libraries at the end. Fox Dive can recognize some libraries inside bundled JavaScript even when the script filename gives nothing away.

Each result shows a confidence label. Expand a result to see what matched. A match can come from code shipped with the page even if the page never runs it. Open Scan details to see which scripts Fox Dive could read.

If a feature loads only after you open it, try it and then rescan. To keep results visible while exploring a page, choose Side panel and then Scan tab for a snapshot or Auto-rescan to scan now and follow navigation. These scans can request scripts again. Click Fox Dive in the toolbar to resume after a change of site or subdomain. After switching tabs, choose Scan tab. Fox Dive declares webRequest at installation and listens for document headers only when you choose Reload & scan.

## Generate the artwork

After [workspace setup](../README.md#build), run the following from the repository root. Skip the browser install if the matching Playwright Chromium is already present.

```sh
vp exec playwright install chromium
vp run build
vp run store
```

The [generator](../tools/store.mts) writes the following files to `dist/store/`, outside the extension archive. Keep the source artwork and generator in Git. Regenerate the PNGs from the candidate build and retain the reviewed images with the submission.

| Filename | Pixels | Use |
| --- | --- | --- |
| `icon128.png` | 128 × 128 | Existing packaged icon |
| `01-results.png` | 1280 × 800 | First screenshot, ordinary scan |
| `02-evidence.png` | 1280 × 800 | Expanded SvelteKit match |
| `03-libraries.png` | 1280 × 800 | Redux Toolkit match and contributing script |
| `small.png` | 440 × 280 | Small promotional tile |
| `marquee.png` | 1400 × 560 | Marquee promotional tile |

Playwright intercepts the demo page locally in a temporary Chromium profile. The screenshots show the actual toolbar popup with synthetic page signals, including the inline example from the smoke test. Generation stops if any result in the demo uses a placeholder or has a broken icon. The last two screenshots use compact rows to fit the expanded results. They illustrate the interface and do not measure accuracy. The promotional tiles reuse the [fox illustration](../apps/extension/hero.svg).

Check the [store image guidance](https://developer.chrome.com/docs/webstore/images) and [listing fields](https://developer.chrome.com/docs/webstore/cws-dashboard-listing) before upload. Review the three screenshots in order at full and half size. Check for clipping, missing icons, stale button names and unexpected page information. If the expanded build is selected, recapture its popup before submission.
