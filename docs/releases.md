# Preparing a Fox Dive release

Start from the [build prerequisites](../README.md#build) and a clean checkout of the intended release commit. The commands below prepare local artifacts. They do not commit, tag, create a GitHub Release or submit anything to a store.

## Choose a version

Keep the current version when rehearsing a build. To advance a release, run one of `vp run release:bump patch`, `vp run release:bump minor`, `vp run release:bump major` or supply an explicit higher version such as `vp run release:bump 0.2.0`.

The command checks the current versions first, then updates the root, CLI and extension package manifests and their root lockfile records. Internal workspace dependencies, the parser crate and historical evaluation reports have independent versions. Review and commit the changes before tagging. Use three numeric components compatible with npm and [Chrome's version rules](https://developer.chrome.com/docs/extensions/reference/manifest/version). Each component must be at most 65535. Leading zeros, prerelease suffixes and 0.0.0 are rejected.

## Build and check

Run `vp run release` to execute the full verification suite, rebuild with a fresh Cargo target directory and compare both ZIPs, the playground and provenance byte for byte. The second build reuses the checkout and installed packages. The comparison checks reproducibility within the same toolchain and environment. Different compiler versions and platforms can change the output.

After success, `dist/release/` contains the following files. The next successful run replaces this generated directory.

| File | Contents |
| --- | --- |
| `fox-dive-VERSION-full.zip` | Expanded index from `catalog.bin` |
| `fox-dive-VERSION-compact.zip` | Compact index from `compact.bin` |
| `fox-dive-VERSION-playground.html` | Standalone markup playground |
| `fox-dive-VERSION-provenance.json` | Product and catalogue versions, toolchain, lock and asset digests, reference inputs |
| `SHA256SUMS` | SHA-256 digests of those four files |

The CLI remains a workspace tool. The two extension variants share their manifest and version. Choose one variant per store listing. Keep the full ZIP and compact ZIP distinguishable when sharing them for testing.

Run `vp run release:check` against the existing build to recheck archive contents, privacy and license files, versions, database assignments and the complete candidate directory. On Linux, check a downloaded artifact independently with `sha256sum -c SHA256SUMS` from the extracted directory. A checksum file delivered alongside the binaries detects corruption. Use the trusted CI run and source commit to establish origin.

## Check installation and updates

Run `vp run release:browser` after `vp run release`. It first runs `release:check`, then the [browser rehearsal](../tests/release-browser.mts) extracts both versioned ZIPs into temporary directories. Each variant runs as the only extension in a clean Playwright Chromium profile.

The first scan must recognize SvelteKit and Redux Toolkit on a local fixture without reloading it. **Reload & scan** must load the document exactly once more and identify Express from its response header. **Rescan** must drop Express without another navigation.

A second profile starts with a copy labeled 0.0.1 and saves the compact display preference. After Chromium exits, the check replaces the entire extension directory with the untouched candidate, reopens the same profile and checks the extension ID, version, preference and scan flows. This exercises unpacked upgrades. Once a signed predecessor exists, also update it through the store and verify the browser's installation disclosures and retained preferences.

## 0.1.0 rehearsal

Tested on Linux with Chromium 161.0.8219.4 on December 24, 2026. Both variants passed clean installation and unpacked upgrade checks. A separate upgrade from the previous local build with optional header permission, relabeled 0.0.1, also passed for both. The compact build is the target of the [listing](store.md).

| ZIP | Local SHA-256 |
| --- | --- |
| Compact | `936aeb9abb51753d85058b02efd7b99222f22e304d90d1d3715e7bb1680f6456` |
| Full | `cf7c18e4c1b255b46cb1d3d5d3720d29fec64d7de3e1a2019571ad5023e74db1` |

The original runtime request for webRequest returned success without a dialog, yet the reload timed out. With a second extension declaring webRequest at install time, the same test received events. Earlier smoke tests also moved the permission into the required list in a test copy. Both conditions masked the failure on a clean install. The shipped manifest now declares webRequest up front. Host access is still temporary and the popup registers listeners only during an explicit reload.

A separate headed Chromium run used the compact build on a local HTTPS page with an uncached script, query string and test cookie. The original page requests included the cookie and referrer. The three extension reads preserved the query and omitted both cookie and referrer. The popup omitted the query. This checks one controlled origin. Cross-origin hosts and caches may behave differently.

## CI and publication

Branch pushes and pull requests run normal verification. A manual **Verify Fox Dive** run or a pushed `vX.Y.Z` tag runs the release command and the browser rehearsal instead. A tag must match the product version. Both paths also reproduce fingerprint observations. CI uploads the candidate as `fox-dive-candidate-COMMIT` only after all checks succeed, with read-only repository permissions.

Before public distribution, review [attribution](../THIRD_PARTY_NOTICES.md), [privacy disclosures](store-privacy.md) and the outstanding [release checklist](roadmap.md). Record the chosen ZIP's digest and test the exact artifact intended for submission.
