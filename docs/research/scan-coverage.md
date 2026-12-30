# Where the scanner can lose evidence

These are development observations from the December 2026 category expansion. Disclosed page captures informed follow-up rules after the category surveys. The regression examples use synthetic inputs, and the results give no independent accuracy estimate.

## Embedded documents

[Tab inspection](../../apps/extension/scan/scan.mts) runs discovery in the main document and binds the runtime probe to that document. The [engine](../../packages/engine/index.mts) combines script evidence across its inputs. Passing scripts from several documents in one call would allow two unrelated pages to complete one fingerprint.

An intercepted Chromium fixture used a Google Analytics tag on the parent, Google Tag Manager and Microsoft UET in a same-origin frame, and LinkedIn Insight Tag plus Cloudflare navigation timing in a cross-origin frame. Running [discovery](../../packages/browser/discover.mts) separately in each frame gave exactly those findings. The parent alone showed Google Analytics. The test driver could inspect both frames. That does not imply that the extension has access to both.

Prefer a product-specific embed declaration visible in the parent when it establishes an integration. If child inspection is introduced, score each accessible document separately, retain its identity through navigation and label embedded findings. Test a split fingerprint across siblings, sandboxed and replaced frames, denied access, and a child whose CDN differs from its parent. Bound the total work across frames and keep frame URLs, form data and document text out of reports.

## Document delivery

[Delivery research](delivery-detection.md) separates ordinary navigation evidence from [opt-in response headers](../evidence.md#selected-response-fields). An ordinary scan can use the current hostname, navigation metric names and distinctive injected markup. An asset response cannot identify the document provider.

The [Chromium smoke test](../../tests/smoke.mts) serves the Cloudflare timing group on an asset and then on a document. Only the document qualifies. It also checks that an Envoy duration stays out of the popup and that a subsequent reload replaces the old header findings. A successful header replay cannot establish what an ordinary scan would have seen.

## Stylesheet coverage

The collector shares 100,000 units across sheets, rules, declarations, selected property checks, imports and shadow-root discovery. It checks direct sheets before queued imports. It can read some linked URLs even when a browser blocks access to the sheet's rules.

In a Chromium fixture, one sheet contained a complete Tailwind rotation and drop-shadow signature. The other contained 55 unrelated custom properties per rule. With 1,000 rules, either order matched. With 2,000 rules, both orders reported truncation and only the signature-first order matched. Discovery issued no new stylesheet requests. The point of truncation depends on each page’s mix of rules and declarations.

Compare a first pass over every direct sheet with the current order under the same total budget. Keep each shadow root independent. Measure both new matches and lost matches in large early sheets. A cross-origin refetch could change the response and would require a separate privacy review.

## Technology versions

The same AOS script URL with selectors `2.3.4`, `2.x` and `latest` produced identical presence signals under intercepted Chromium requests. Only the first URL names an exact version. The [runtime probe](../../packages/browser/runtime.mts) returns boolean matches. The versions used to train a fingerprint describe the reference inputs.

For a future version field, distinguish an exact declared package pin from a runtime value. Keep the observation tied to its source and package, preserve conflicting versions and leave moving selectors unresolved. Test multiple copies, identical bytes across releases, a build ID unrelated to a release, and a declared script that never ran. Presence confidence should remain independent of version availability.

## Collector cost

Three paired runs of the [collector benchmark](../scan-performance.md#collector-budget) used Chromium 161.0.8219.4 with five warm-ups and 31 samples per workload. Each run used a fresh browser process. The original plan `3e48148b41c074e8` and collector came from `adca8d5`. The expanded plan was `e1933e8518b94563`. All paired timing results were within the existing limits. The rows show ranges across runs. None of these synthetic pages produced a finding.

| Workload | Starting median (ms) | Expanded median (ms) | Starting p95 (ms) | Expanded p95 (ms) |
| --- | ---: | ---: | ---: | ---: |
| Small | 3.1–3.4 | 3.1–3.7 | 4.8–6.6 | 5.1–6.1 |
| Medium | 10.2–11.6 | 10.3–12.1 | 13.5–14.0 | 12.9–17.6 |
| Large | 43.4–48.0 | 42.3–44.3 | 52.3–56.4 | 49.0–54.7 |
| Assets | 18.7–19.3 | 18.4–18.7 | 23.3–29.0 | 21.3–24.7 |
| Styled | 19.4–21.3 | 19.9–20.4 | 23.6–27.7 | 24.0–25.4 |

Both plans exceeded the 122,880-byte review limit in every run. The plan grew from 169,853 to 187,217 bytes (+17,364), with 404 to 434 selectors. Host rules added 5,400 bytes, selectors added 4,137 and standalone requests added 2,496. An intermediate build exceeded the medium median limit once. A run during catalog replay also exceeded the small, large and assets median limits. These timing overruns did not recur in the three final pairs.

TODO — Compare a compact representation for repeated host and selector rules against the same discovery fixtures. Grouping standalone request records that differ only by initiator saved 4,177 bytes in a serialization experiment, leaving the plan 60,160 bytes over budget. Check the collected signals and attribution before changing what the extension sends to the page.
