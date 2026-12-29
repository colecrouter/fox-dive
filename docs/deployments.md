# Public deployment pilot

Phase 7.1 froze a small route-level benchmark on 2026-12-23 UTC, before running either detector. The question is whether the initial document supplies a technology to the browser. A positive says nothing about execution, user interaction, other routes or the server behind a static export.

## What survived selection

Of 24 candidate repositories, 14 had a successful deployment at the linked route with HTML identical to the pinned revision. Four routes differed, one deployment failed, one repository had no Pages deployment, two lacked a status and two served HTML we could not match to a checked-in artifact. The [sample](../tools/evaluation/deployments/sample.json) retains every attempt, including failed joins. A failed join is never a negative label.

| Split | Drawn | Matched HTML | Routes with labels | Positive pairs | Negative pairs |
| --- | ---: | ---: | ---: | ---: | ---: |
| Development | 12 | 7 | 5 | 6 | 6 |
| Blind | 12 | 7 | 7 | 6 | 12 |

The denominators are route and technology pairs. Two development pages remain entirely unscored. For instance, a book about React loads Docsify from a CDN. Its subject alone cannot tell us which runtime ships. Keep both pages in the acquisition report.

## Reproduce the draw

1. For each topic in the [frozen pool](../tools/evaluation/deployments/pool.json), we requested page one of GitHub repository search with `topic:TOPIC language:JavaScript archived:false fork:false stars:>=10`, sorted by stars descending, 100 results per topic. We retained homepage strings containing `.github.io` case-insensitively. The 125 topic memberships preserve the sampling frame even as search rankings change.
2. The [draw](../tools/evaluation/deployments/cohort.mts) sorts each topic by the hexadecimal SHA-256 of UTF-8 `fox71:` followed by the case-sensitive repository name. The first two positions are development and the next two are blind. The numeric suffix on each case is its position. No replacements were drawn.
3. We requested the first deployment from `/repos/{repo}/deployments?environment=github-pages&per_page=1` and its first status. The recorded deployment and status IDs identify those records even after a later release. We required success and an exact environment URL match after upgrading HTTP to HTTPS and normalizing the trailing slash. We did not infer aliases or fall back to an older successful release.
4. We fetched the linked route without redirects and compared its bytes to `index.html`, then `docs/index.html`, at the deployment commit. The recorded source path identifies the matching published artifact. A generated branch may have a different commit from the original application source. We make no claim about the build toolchain or dependencies that never reached the route.

This sample favors popular JavaScript projects that publish static artifacts on GitHub Pages. Two topics explicitly select framework communities. It cannot estimate web-wide accuracy, backend coverage or the value of optional header access.

## Labeling and reuse

Development labels come from [manual artifact review](../tools/evaluation/deployments/development.json). A separate reviewer labeled the reserved routes without access to detector code or predictions. Both reviews used inert documents and script contents. No site code was executed. Script references must occur in the parsed document. A commented-out tag caught during validation was removed before freezing. External CDN assets are tracked separately and cannot support a positive alone.

Each judgment lists explicit boolean labels, a rationale and the script evidence checked. A missing ID means unknown. A control requires affirmative review of the initial route for that specific technology. Other findings remain unscored. Keep targets outside a detector's catalogue visible as coverage gaps. The asset list is evidence for the judgment, not a complete network trace. Lazy chunks, transitive imports and runtime injection may require a separate review.

Run these commands from the repository root.

```sh
vp test run tools/evaluation/deployments.test.mts
node tests/recheck-deployments.mts development
node tests/recheck-deployments.mts blind
```

The first command runs offline in the normal suite. It checks the draw, splits, case membership and [frozen digests](../tools/evaluation/deployments/freeze.json) of the parsed JSON serialized with `JSON.stringify`. The last two commands make public HTTPS requests. The [live check](../tests/recheck-deployments.mts) compares the stored digests against the current HTML, referenced scripts and pinned GitHub files. For external scripts it checks only the live bytes. It prints case IDs and failures without printing labels. It cannot guarantee that unrecorded resources are unchanged.

For Phase 7.2, give prediction runners only the routes in the sample. Keep the blind judgments out of detector development. They are separate files under version control and visible to anyone with checkout access. Record both tools' versions and freeze their predictions before joining labels. Recheck the evidence around each run. Report drift and unavailable routes separately, and withhold those results from scoring. Preserve this snapshot and use a new cohort for replacements or fresh validation after tuning.
