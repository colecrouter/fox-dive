# Fox Dive

Fox Dive is a browser extension that identifies the frameworks, libraries, and services behind a web page. It can recognize libraries inside bundled JavaScript, even when the only filename you see is `app.js`. Expand a match to see the evidence.

[Install Fox Dive](#install-fox-dive) · [Privacy](PRIVACY.md) · [Contribute](CONTRIBUTING.md)

![Fox Dive showing technologies grouped by category in the toolbar popup and an expanded SvelteKit match in the side panel](docs/images/overview.png)

*The popup and side panel in the source build.*

## Install Fox Dive

| Browser | Where to get it |
| --- | --- |
| Chrome and compatible Chromium browsers | [Chrome Web Store](https://chromewebstore.google.com/detail/aooeabbiijnheebpekhfbnmelhdggddl) |
| Firefox | [Firefox Add-ons](https://addons.mozilla.org/en-US/firefox/addon/fox-dive/) (desktop Firefox 153 or newer) |

### Install manually on Chromium

1. Download and extract a Chromium extension ZIP from [GitHub Releases](https://github.com/colecrouter/fox-dive/releases). If a release offers full and compact ZIPs, choose full for broader library coverage.
2. Open `chrome://extensions`, enable **Developer mode**, and choose **Load unpacked**. Select the folder containing `manifest.json` and keep it in place. For a [source build](#build), select `dist/extension/`.

### Read your first scan

Open a website and choose **Fox Dive** from your browser’s Extensions menu. Keep the popup open during the scan.

- **Inspect a match.** Expand a technology to see why Fox Dive identified it. Confidence labels describe the strength of the identification. A library can be present in a bundle without running.
- **Check a feature that loads on demand.** Open the feature, choose **Rescan**, and check **Scan details** for skipped scripts.
- **Look for server clues.** Save your work before choosing **Deep dive**. It reloads the page to inspect selected response headers. Firefox may ask for site access before reloading.
- **Keep results visible while browsing.** If your build has a **Side panel** button, open it and choose **Scan tab** for a snapshot or **Auto-rescan** to follow same-origin navigation. If Chrome withdraws site access, click Fox Dive in the toolbar to resume. See the [side panel guide](docs/sidebar.md).

Analysis runs on your device, and Fox Dive keeps no scan history. A scan may request HTTPS scripts again from their original hosts, including query strings. See the [privacy policy](PRIVACY.md) and [extension guide](apps/extension/README.md) for permissions and coverage limits.

## Report a detection issue

- [Missing technology](https://github.com/colecrouter/fox-dive/issues/new?template=missing-technology.yml)
- [Incorrect detection](https://github.com/colecrouter/fox-dive/issues/new?template=incorrect-detection.yml)
- [Extension bug](https://github.com/colecrouter/fox-dive/issues/new?template=extension-bug.yml)

Include the Fox Dive version and steps someone else can repeat. Leave private information out of public reports. If your build has reporting links, opening one shares your extension version with GitHub. The incorrect detection link also shares the technology name and confidence.

## Build

Use Node 26.8 or newer, npm, Rust stable with Cargo, rustfmt and Clippy, and the [Vite+ CLI](https://viteplus.dev/guide/). If you use nvm, run `nvm install` in the repository root. From there, run:

```sh
rustup component add rustfmt clippy
rustup target add wasm32-unknown-unknown
vp install --frozen-lockfile
vp run build
```

The build produces the unpacked Chromium extension in `dist/extension/` and its ZIP at `dist/fox-dive.zip`. It also produces the unpacked Firefox extension in `dist/extension-firefox/` and an unsigned ZIP at `dist/fox-dive-firefox.zip`. See the [Firefox development guide](docs/firefox.md#load-a-local-build). The local CLI and HTML playground are also under `dist/`.

Run `vp run dev` for hot updates and load `dist/extension-dev/` in Chromium. See the [extension development guide](apps/extension/README.md#development) and the [workspace tasks](vite.config.ts).

### Verify

```sh
rustup component add rustfmt
vp exec playwright install chromium
vp run verify
```

On a fresh Linux environment, Playwright may need `--with-deps` to install Chromium's system dependencies. See [which checks CI runs](docs/detector-builds.md#push-verification) and the [release checklist](docs/releases.md) for candidate builds, browser rehearsal, and publication.

## Project guides

- [Contributing](CONTRIBUTING.md) covers detector changes and verification. Run `vp run catalog inspect sveltekit` to inspect an existing detector.
- [Architecture](docs/architecture.md) traces a scan from evidence acquisition to findings. Try the local CLI with `vp run scan tests/example.html`.
- [Catalog](catalog/README.md) explains technology entries and scoring. [Evidence](docs/evidence.md) and [fingerprints](docs/fingerprints.md) describe how detectors identify technologies.
- [Product direction](docs/product-direction.md) describes the popup and side panel. The [detector backlog](docs/backlog.md) and [research archive](docs/research/archive.md) cover open detector work and prior experiments.

## License

Fox Dive's original code and catalogue are [MIT licensed](LICENSE), copyright © 2026 Cole Crouter. See [third-party notices and branding](THIRD_PARTY_NOTICES.md) for exclusions, artwork credits, and packaged notices.
