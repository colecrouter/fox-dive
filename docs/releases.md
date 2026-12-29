# Preparing a Fox Dive release

Start from the [build prerequisites](../README.md#build) and a clean checkout of the intended release commit. The commands below prepare local artifacts. They do not commit, tag, create a GitHub Release or submit anything to a store.

## Choose a version

Keep the current version when rehearsing a build. To advance a release, run one of `vp run release:bump patch`, `vp run release:bump minor`, `vp run release:bump major` or supply an explicit higher version such as `vp run release:bump 0.3.0`.

The command checks the current versions first, then updates the root, CLI and extension package manifests and their root lockfile records. Internal workspace dependencies, the parser crate and historical evaluation reports have independent versions. Review and commit the changes before tagging. Use three numeric components compatible with npm and [Chrome's version rules](https://developer.chrome.com/docs/extensions/reference/manifest/version). Each component must be at most 65535. Leading zeros, prerelease suffixes and 0.0.0 are rejected.

## Build and check

Run `vp run release` to execute the full verification suite, rebuild with a fresh Cargo target directory and compare the extension ZIPs, source archive, playground and provenance byte for byte. The second build reuses the checkout and installed packages. The comparison checks reproducibility within the same toolchain and environment. Different compiler versions and platforms can change the output.

After success, `dist/release/` contains the following files. The next successful run replaces this generated directory.

| File | Contents |
| --- | --- |
| `fox-dive-VERSION.zip` | Expanded index from `catalog.bin` |
| `fox-dive-VERSION-firefox.zip` | Unsigned desktop Firefox extension |
| `fox-dive-VERSION-firefox-source.zip` | Source from the release commit for Mozilla review |
| `fox-dive-VERSION-playground.html` | Standalone markup playground |
| `fox-dive-VERSION-provenance.json` | Product and catalogue versions, toolchain, lock and asset digests, reference inputs |
| `SHA256SUMS` | SHA-256 digests of all five files |

The CLI remains a workspace tool. GitHub and Chrome receive the same extension ZIP. Keep the existing store item so updates reach current users.

Run `vp run release:check` against the existing build to recheck archive contents, privacy and license files, versions, database assignments and the complete candidate directory. On Linux, check a downloaded artifact independently with `sha256sum -c SHA256SUMS` from the extracted directory. A checksum file delivered alongside the binaries detects corruption. Use the trusted CI run and source commit to establish origin.

## Check installation and updates

Run `vp run release:browser` after `vp run release`. It first runs `release:check`, then the [browser rehearsal](../tests/release-browser.mts) extracts the versioned ZIP and runs it as the only extension in a clean Playwright Chromium profile.

The first scan must recognize SvelteKit and Redux Toolkit on a local fixture without reloading it. **Reload & scan** must load the document exactly once more and identify Express from its response header. **Rescan** must drop Express without another navigation.

The rehearsal downloads the 0.1.0 compact ZIP from GitHub and verifies its pinned SHA-256 before extraction. For offline use, set `FOX_PREVIOUS_ZIP` to a local copy of that archive. A second profile starts with this released build and turns **Compact rows** on and back off to save the old preference. After Chromium exits, the check replaces the entire extension directory with the untouched candidate, reopens the same profile and checks the extension ID, version, compact popup layout and scan flows. The old preference must not override the new layout. This exercises unpacked upgrades. Once a signed predecessor exists, also update it through the store and verify the browser's installation disclosures and the popup layout.

## 0.1.0 rehearsal

Tested on Linux with Chromium 161.0.8219.4 on December 24, 2026. Both variants passed clean installation and unpacked upgrade checks. A separate upgrade from the previous local build with optional header permission, relabeled 0.0.1, also passed for both. The compact build is the target of the [listing](store.md).

The following digests identify the initial rehearsal before the embedded Font Awesome notices were restored. Use `dist/release/SHA256SUMS` for the current build.

| ZIP | Local SHA-256 |
| --- | --- |
| Compact | `936aeb9abb51753d85058b02efd7b99222f22e304d90d1d3715e7bb1680f6456` |
| Full | `cf7c18e4c1b255b46cb1d3d5d3720d29fec64d7de3e1a2019571ad5023e74db1` |

The original runtime request for webRequest returned success without a dialog, yet the reload timed out. With a second extension declaring webRequest at install time, the same test received events. Earlier smoke tests also moved the permission into the required list in a test copy. Both conditions masked the failure on a clean install. The shipped manifest now declares webRequest up front. Host access is still temporary and the popup registers listeners only during an explicit reload.

A separate headed Chromium run used the compact build on a local HTTPS page with an uncached script, query string and test cookie. The original page requests included the cookie and referrer. The three extension reads preserved the query and omitted both cookie and referrer. The popup omitted the query. This checks one controlled origin. Cross-origin hosts and caches may behave differently.

## CI and publication

[Verify Fox Dive](../.github/workflows/verify.yml) runs on branch pushes and pull requests. It verifies the workspace, reproduces the pinned fingerprint observations and saves test artifacts. Pushing a tag alone does not trigger publication.

Before distribution, complete the [attribution review](../THIRD_PARTY_NOTICES.md), [privacy disclosures](store-privacy.md) and [listing](store.md). Check that the tagged commit includes the release workflow. Use a new version for each distinct package.

1. Commit the version change, push the branch and check verification.
2. Publish a GitHub Release with a tag matching the product version, such as `v0.2.0`. Saving a draft does nothing. Publishing a prerelease runs the GitHub path only.
3. [Release Fox Dive](../.github/workflows/release.yml) checks out the release commit, reproduces the candidate, runs the browser rehearsal and checks the fingerprint observations. It validates the Firefox ZIP with Mozilla’s linter and hands the candidate artifact to the distribution jobs by artifact ID.

| Job | What happens on a retry |
| --- | --- |
| Attach GitHub release files | Attaches both browser ZIPs, the Firefox source, playground, provenance and checksums. Skips existing files with matching SHA-256 digests. Stops on conflicts. The release must allow asset uploads after publication. |
| Submit ZIP to Chrome Web Store | Checks the store before uploading. Accepts the same version already published or pending review. Stops on a newer version, conflicting submission or unfinished upload. Requests publication upon approval using the existing listing's distribution settings. |
| Submit update to Mozilla Add-ons | Disabled by default. Before retrying after an error, check whether the version already appears in the Developer Hub. |

In the Actions run, [rerun the failed job](https://docs.github.com/en/actions/how-tos/manage-workflow-runs/re-run-workflows-and-jobs) to reuse the verified candidate without repeating a successful destination. If the artifact has expired, rebuild from the release commit and check the digests before retrying. Chrome acceptance for review does not guarantee approval. Check the Developer Dashboard for the final result. Record the submitted digest and verify signed installation and updates.

### Chrome setup

The [Chrome Web Store API](https://developer.chrome.com/docs/webstore/api) requires an existing listing. For a new listing only, create the item and upload the first extension ZIP in the Developer Dashboard. Complete the listing and privacy fields there. If that version has already been submitted, the Chrome job can recognize it on retry.

Enable the Chrome Web Store API in Google Cloud and [link a service account](https://developer.chrome.com/docs/webstore/service-accounts) to the publisher. Configure [GitHub OIDC with Workload Identity Federation](https://github.com/google-github-actions/auth#setup) for that account. Restrict impersonation to this repository's release workflow, its release tags and the `chrome-web-store` environment. Limit who can publish releases and create release tags.

Set these GitHub environment **variables** in `chrome-web-store`. The job obtains a short-lived token with the Chrome Web Store scope. No stored Google key or refresh token is needed.

| Variable | Value |
| --- | --- |
| `GOOGLE_WORKLOAD_IDENTITY_PROVIDER` | Full provider resource name from Google Cloud |
| `GOOGLE_SERVICE_ACCOUNT` | Linked service account email |
| `CHROME_PUBLISHER_ID` | Publisher ID from the Developer Dashboard |
| `CHROME_ITEM_ID` | 32-letter extension ID of the existing listing |

Until this is configured, the Chrome job will fail independently on a stable release. The GitHub assets job can still succeed.

### Firefox setup

The first desktop listing was submitted through the Mozilla Developer Hub. Wait for that version to clear review and verify signed installation before enabling automated updates. The job checks that the Gecko ID in the candidate resolves to a live listing. It sends the extension files and the matching source archive to Mozilla using the [listed submission command](https://extensionworkshop.com/documentation/develop/web-ext-command-reference/#web-ext-sign).

1. Sign in as a publisher for Fox Dive and generate credentials on the [Mozilla Add-ons API credentials page](https://addons.mozilla.org/en-US/developers/addon/api/key/).
2. In GitHub, create the `firefox-add-ons` environment under **Settings → Environments**. Restrict it to release tags and configure required reviewers if available. Add the Mozilla **JWT issuer** as the environment secret `WEB_EXT_API_KEY` and the **JWT secret** as `WEB_EXT_API_SECRET`.
3. Under **Settings → Secrets and variables → Actions → Variables**, create the repository variable `FIREFOX_SUBMISSION_ENABLED` with the value `true` when ready. Leave it unset to skip the job. The next stable GitHub Release triggers the Firefox job, subject to the environment’s protection rules.
4. Check the version in the Mozilla Developer Hub after the run. The job waits for upload validation and submission, while approval happens separately. If a run fails after upload, check the version status before rerunning it.
