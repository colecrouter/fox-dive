# Phase 5.8 — controlled live deployments

On 21 December 2026 we exercised the built Fox Dive toolbar against local HTTP services. The detector revision was `9f28241832cb1dbaf46b29b8ffa2d8f0b4a3cb29`. The production catalogue SHA-256 was `7e2c70825ae4336e5a00d425be6c5d0c8b7ea6803c3765fa443d779e3be552c8`. No detector or scoring thresholds changed. These cases were prepared with knowledge of the catalogue. The [independent synthetic trial](../validation/README.md) remains separate.

## What the reload adds

The [recorded results](results.json) cover 22 successful routes with 24 expected technology and route pairs. Each proxy route counts both nginx and its upstream. A plain Node server supplies a control. The 23rd route returns 404 and is excluded from both scores.

| Technology | Expected | Ordinary | Reload | Why some routes stayed silent |
| --- | ---: | ---: | ---: | --- |
| nginx | 5 | 0 | 5 | Both static pages and all three proxy routes exposed nginx |
| Express | 6 | 0 | 3 | Two apps disabled X-Powered-By and nginx stripped it on one more route |
| PHP | 3 | 0 | 2 | One server disabled expose_php |
| Apache | 3 | 0 | 3 | Prod, OS and Major server tokens all worked |
| Caddy | 2 | 0 | 1 | One configuration removed Server |
| ASP.NET | 2 | 0 | 1 | One Kestrel configuration disabled AddServerHeader |
| Django | 3 | 2 | 2 | The plain view had no framework-specific markup |
| **Total** | **24** | **2** | **17** | |

Every hit was Probable. Neither mode produced an unexpected Phase 5 finding across 372 absent technology and route pairs (22 × 18 minus 24). Many pairs share the same stack. Eleven technologies had no positive deployments, including all managed delivery providers. These counts measure the chosen configurations and cannot estimate population recall or precision.

The Django login used the actual admin template. The probe checked the admin-specific reason so the CSRF field alone could not pass that test. An ordinary rescan after each reload reproduced the original results with no extra navigation. The failed reload showed the unavailable-header message. The test pre-grants webRequest on a temporary extension copy using the smoke suite's approach. Permission prompts, remote TLS termination and production traffic remain outside this experiment.

## GitHub sample

Of [eight sampled repositories](../../../../docs/network-evidence.md#phase-58--sourcing-deployment-examples), three had successful Pages deployments whose reported URLs matched the entire homepage, including the path. The remaining five had previews, other hosts or missing deployment records.

- [vCard deployment](https://api.github.com/repos/codewithsadee/vcard-personal-portfolio/deployments/2616307557) supplied [static HTML](https://github.com/codewithsadee/vcard-personal-portfolio/blob/927f09a6ef894a24cc8aef7a2e51f8e93ac306f7/index.html).
- [React portfolio deployment](https://api.github.com/repos/yujisatojr/react-portfolio-template/deployments/1561987202) supplied an [application shell](https://github.com/yujisatojr/react-portfolio-template/blob/bd125a985aa9188cdaa6262744d61131e063d671/index.html).
- [PaperMod deployment](https://api.github.com/repos/adityatelange/hugo-PaperMod/deployments/8705463127) pointed to a [theme source tree](https://github.com/adityatelange/hugo-PaperMod/tree/2ede2cdb9cdbfffdf2419a40d238bc80dd87c227) without a root HTML artifact. We excluded it from the local sample.

[Page preparation](pages.mjs) checks file digests and removes active content and resource references. We served both documents on our own nginx instance. The public deployments were never visited. Their live infrastructure, client runtimes and exact deployed bytes remain unverified. A successful deployment record ties a source revision to a deployment event. The local server configuration supplies the infrastructure labels.

## Reproduce on Linux

Use a non-root account with the root project dependencies, Chromium for Playwright, Node 26.15.0, Python 3.12, nginx 1.24.0, PHP CLI 8.1.31, Apache 2.4.58 with its event and authorization modules, Caddy 2.6.2 and .NET SDK 10.0.404 (ASP.NET Core 10.0.15). Put the server executables on PATH. Set APACHE_MODULES if the module directory differs from /usr/lib/apache2/modules.

From the repository root, use an empty temporary directory for dependencies and the two public HTML inputs.

```sh
set -eu
npm run build
export PAGES="$(mktemp -d)"
export NODE_PATH="$PAGES/node_modules"
export PYTHONPATH="$PAGES/python"
npm install --prefix "$PAGES" --ignore-scripts express4@npm:express@4.22.3 express5@npm:express@5.3.0
python3 -m pip install --target "$PYTHONPATH" django==5.2.20
curl -fsS https://raw.githubusercontent.com/codewithsadee/vcard-personal-portfolio/927f09a6ef894a24cc8aef7a2e51f8e93ac306f7/index.html -o "$PAGES/codewithsadee.html"
curl -fsS https://raw.githubusercontent.com/yujisatojr/react-portfolio-template/bd125a985aa9188cdaa6262744d61131e063d671/index.html -o "$PAGES/yujisatojr.html"
python3 labs/workflow/infrastructure/live/run.py > "$PAGES/results.json"
diff -u labs/workflow/infrastructure/live/results.json "$PAGES/results.json"
```

The launcher creates disposable configuration and binds services to loopback on ephemeral ports. It shuts them down on exit. The probe checks navigation counts, response status, completed header acquisition and rescan consistency. Review differences in Chromium versions separately from changed findings. The input directory remains available for inspection.
