# Fox Dive roadmap

Fox Dive is an extension-first, on-demand technology lookup tool. The CLI and playground support development and evaluation. The [product direction](product-direction.md) describes the popup and the [detector backlog](backlog.md) tracks individual technologies.

See the [integration candidates](research/integration-candidates.md) for proposed additions and the first attribution checks for each group.

## Completed milestones

| Phase                      | Delivered                                                                                                                                                                                                                                    |
| -------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 1–3                        | Local detection engine, bundled JavaScript fingerprints and evaluation workflow                                                                                                                                                              |
| 4                          | Catalogue expansion, lifecycle rules and independent validation                                                                                                                                                                              |
| 5                          | Network, hosting, server, optional response header and stylesheet evidence                                                                                                                                                                   |
| 6.1–6.3                    | Lookup taxonomy, confidence wording and popup                                                                                                                                                                                                |
| 6.4–6.5                    | Vite+, strict TypeScript tooling and Effect-based evaluation                                                                                                                                                                                 |
| 6.6–6.8                    | Svelte popup, category sections, original artwork and WXT packaging                                                                                                                                                                          |
| Fingerprint infrastructure | [Source attribution and grouped voting](fingerprints.md) across the full catalogue, with [independent validation](https://github.com/colecrouter/fox-dive/blob/95b135d2c3d8fe41080fbb323b7e5ab4eece9ce3/labs/fingerprint-inventory/audit.md) |

## 6.9 — Popup completion (complete)

- Expand bundled icons, retain category fallbacks and measure package growth.
- Review progress, partial coverage, empty results and recovery from failures.
- Persist display preferences locally without recording visits or results.
- Check keyboard access, focus visibility, accessible names and reduced motion.
- Keep site access temporary. Explain the install-time webRequest permission and the effects of an optional reload.

The extension retains the same permission contract. [Popup checks](../tests/smoke.mts) cover ordinary scans, optional reloads, recovery, layout, keyboard interaction and preferences. The initial 6.9 builds added 8,240 bytes per ZIP over aa9d3c5. The current 22 bundled icons cover 25 technologies and total 26,076 bytes including the embedded Font Awesome notices. Other entries use category fallbacks.

The automated checks do not establish complete accessibility or test Chrome Web Store installation.

## Engineering maintenance after 6.9

The workspace tools, shared packages, extension, scan CLI and tests use strict TypeScript. The playground remains JavaScript. The CLI uses Effect platform services. Editor and CI validation share [catalogue schemas](../catalog/README.md#editor-validation). Fingerprint packs are generated from reviewed inputs and checked against [digests](../tools/fingerprints/review.json).

## 7 — Real-world validation (complete)

1. **7.1 complete.** The [public deployment pilot](deployments.md) records 24 candidates, 14 pinned routes and 30 explicit route and technology labels across development and blind splits.
2. **7.2 complete.** The [paired popup comparison](comparison.md) found missing ES module inputs and timing-sensitive results. Keep the original blind comparison separate from the two diagnostic repeats.
3. **7.3 complete.** [Scan measurements](scan-performance.md) cover two passes over 14 routes and 102 controlled infrastructure cases. Reload recovered 26 target positives in the controlled set. Track popup interruptions and missing replay resources separately from detector misses.
4. **7.4 complete.** The [ranked follow-ups and fingerprint replay](validation-priorities.md) prioritize JSZip attribution and interrupted reloads. Broad pruning lost coverage. The initial audit left the shipping index and collision history unchanged.

The [JSZip follow-up](../catalog/technologies/j/jszip/notes.md) restricts votes to reviewed functions and retains collision history. [Popup recovery](network-evidence.md) explains interrupted reloads on reopening and keeps retries explicit. The final catalogue pass covered [GitHub Pages](../catalog/technologies/g/github-pages/notes.md), [jsDelivr](../catalog/technologies/j/jsdelivr/notes.md), [core-js](../catalog/technologies/c/core-js/notes.md) and [Popper](../catalog/technologies/p/popper/notes.md). These are development checks. The original blind results remain unchanged.

Further detector work belongs in the catalogue backlog. The [GSAP](../catalog/technologies/g/gsap/notes.md) and [Bugsnag](../catalog/technologies/b/bugsnag-js/notes.md#browser-reference-reduction) reductions kept 30 of 966 production keys. Private Popper bundles and older core-js registries remain open. Phase 9.1 retired the compact index. None blocks Phase 8.

## 8 — Release preparation (local candidate verified)

1. **8.1 — Licensing and attribution.** [MIT license](../LICENSE) selected. [Source credits and packaged notices](../THIRD_PARTY_NOTICES.md) implemented. [GSAP fingerprint review](../THIRD_PARTY_NOTICES.md#fingerprint-inputs) complete for public distribution of the derived hashes.
2. **8.2 — Privacy and permissions.** [Packaged policy](../PRIVACY.md) and [store disclosures](store-privacy.md) prepared. Verify the public policy URL, publisher contact and store installation disclosure before submission.
3. **8.3 — Release automation.** [Versioning and candidate builds](releases.md) synchronize product versions, compare two builds byte for byte and generate checksums. Branch pushes run verification. Publishing a GitHub Release builds one candidate for independent GitHub asset and Chrome submission jobs. Prereleases skip Chrome.
4. **8.4 — Firefox assessment.** [Desktop trials](firefox.md) confirmed ordinary scans on Firefox 162. Header reloads timed out without host access. Keep the first release Chromium-only.
5. **8.5 — Store materials.** [Listing copy and artwork generator](store.md) prepared for the compact build. The [first-scan guide](../README.md#try-the-chromium-extension) covers installation, results and optional reloads.
6. **8.6 — Release candidate.** [0.1.0 rehearsal](releases.md#010-rehearsal) covered clean Chromium installation, unpacked upgrades and ordinary, reload and follow-up scans for both archives. Signed store distribution remains untested.

## 9 — Product maturity

**9.1 — Distribution strategy (complete).** The [release comparison](research/distribution.md) led to one full index for 0.2.0. [Solid 1.x compatibility](../catalog/technologies/s/solid/notes.md#solid-1x-compatibility) is restored in the full index. The [localForage review](../catalog/technologies/l/localforage/notes.md#core-attribution-phase-91) cleared all three partial imports. The [release rehearsal](releases.md#check-installation-and-updates) passed a clean install and an unpacked upgrade from the released 0.1.0 compact ZIP. A signed store upgrade remains untested.

**9.2 — Scan experience (complete).** [Early page matches](scan-performance.md#phase-92--first-visible-match) appear during slow acquisition. Rescans label previous results and keep matching rows open. Interrupted reload hints survive incomplete recovery scans. The final report still evaluates the full evidence set.

**9.3 — Contributor experience (complete).** The [contributor rehearsal](research/contribution-history.md#phase-93--contributor-rehearsal) covers isolated page drafts, passive requests, shared-host controls and a reference authoring replay. The [walkthrough](../CONTRIBUTING.md#try-a-page-detector) includes a deliberate regression and recovery. New reference entries start with attributed JavaScript.

**9.4 — Firefox compatibility (local preview).** The [desktop build](firefox.md) supports ordinary scans and temporary access for reloads. Chromium remains the release target pending Firefox consent review, minimum-version testing and signed distribution.

## 10 — Extension experience

Keep the popup useful for a quick lookup. Treat the sidebar as a place to keep results visible while exploring a site. Continue detector work in the [catalogue backlog](backlog.md).

1. **10.1 — Product and UX audit (complete).** The [popup audit](popup-audit.md) covers lookup, inspection, rescan, recovery and long lists. Prioritize long hostnames, expanded results, scan guidance and icon coverage.
2. **10.2 — Visual polish and technology icons (complete).** The [follow-up audit](popup-audit.md#phase-102-results) covers hostname expansion, tags, links, evidence, scan guidance, keyboard navigation and icon costs. Continue adding reviewed links and artwork with catalogue maintenance.
3. **10.3 — Sidebar experience (complete).** The [Chromium side panel](sidebar.md) is part of the regular extension. It keeps a snapshot visible during page interaction and can follow same-origin navigation when you opt in. Firefox retains its popup.
4. **10.4 — Feedback and corrections (complete).** The popup and side panel offer [GitHub issue forms](../README.md#report-a-detection-issue) for missing technologies, incorrect detections (including version discrepancies) and extension bugs. The [contributor rehearsal](../CONTRIBUTING.md#reproduce-a-correction-report) turns a missing match into a failing development case. No automatic telemetry.
5. **10.5 — Public project presentation (complete).** The [first-scan guide](../README.md#try-the-chromium-extension) distinguishes the published 0.1.0 ZIP from the development build. The [artwork generator](store.md#generate-the-artwork) captures both extension surfaces. Signed-out checks confirmed the public download, policy, contributor guide and issue tracker. GitHub asks visitors to sign in for all three issue forms.

### Release work in parallel

- **Chromium.** Confirm the outcome of the 0.1.0 store submission, prepare the single-index 0.2.0 release and verify a signed install and upgrade. Follow the [release checklist](releases.md).
- **Firefox.** Keep the [local preview](firefox.md) available during Phase 10. Review Mozilla consent, minimum version and ESR coverage, signing and updates before distribution. Track [abandoned permission prompts](https://github.com/colecrouter/fox-dive/issues/1) separately.

## Research and deferred decisions

- Investigate the [six independent misses](https://github.com/colecrouter/fox-dive/blob/95b135d2c3d8fe41080fbb323b7e5ab4eece9ce3/labs/fingerprint-inventory/four/README.md), stylesheet coverage after pruning and managed hosting attribution. Keep them separate from the release checklist.
- Revisit automated catalogue license review after the contribution policy has seen practical use.
- Defer dark mode, surfaces beyond the extension, commercial hosting and telemetry until there is evidence of demand. No remote reporting is planned for ordinary scans.
