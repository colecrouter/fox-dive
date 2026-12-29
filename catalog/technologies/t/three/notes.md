# Three.js

## Earcut attribution, 27 December 2026

At 17:28 UTC on `ce7f45b` there were no focused cases. Before editing the selected functions, froze six [bundle examples](evaluation.json) against the original index. All six matched. The [independent map applications](../../../../docs/research/independent-validation.md#secondary-attribution) had already disclosed two false positives. Their assigned labels remain unchanged.

[Three.js 0.187.0](https://unpkg.com/three@0.187.0/build/three.core.js) identifies a copy of Mapbox Earcut 3.0.2 immediately before line 34653. The last copied helper is signedArea at line 35276. Removed all 52 selected variants in those 28 groups, including variants absent from newer Earcut. Kept the Three.js ShapeUtils methods starting at line 35323. Shared triangulation code cannot establish Three.js ownership. No exclusions between products or threshold changes are needed.

One iteration reduced the Three.js reference count from 3,203 to 3,151. The [comparison lock](javascript/comparisons.lock) includes readable, esbuild and SWC builds of Earcut 3.3.0. The inspector showed 13 distinct selected overlaps before removal and none afterward. The [group regression](../../../../tools/fingerprints/grouped.test.mts) also covers the seven distinct keys observed across the MapLibre 1.15.3 and Mapbox 3.37.1 distributions.

- Both map distributions, their two isolated Earcut sources and six standalone builds (Earcut 2.2.4 and 3.2.4, readable and minified with esbuild and SWC) went from Confirmed to zero Three.js votes.
- All 120 builds of 20 public exports across Three.js 0.186.1 and 0.187.0 retained detection. Many share substantial core code. Tested readable esbuild output and two minifications with esbuild and SWC.
- All 24 smaller direct imports retained detection. They cover ShapeUtils, ShapeGeometry, ExtrudeGeometry, Vector3, Color and Shape in readable and minified form for both versions. All 48 pairings with the two map scripts still reported Three.js.

These are static inclusion checks. Code reduced to just the shared triangulator intentionally loses attribution. Application-local scripts can obscure the original URL, and canvas output alone cannot distinguish the renderer.

The rebuilt index retained all six focused examples at Confirmed with no secondary findings. Replaying [the frozen applications and declarations](../../../../tests/validation/fresh.mts) kept all primary decisions and controls unchanged. Only the two spurious Three.js findings disappeared. MapLibre and Mapbox both retained gl-matrix. The original independent sample is now a regression replay.

## Popup icon

[Project artwork](https://github.com/mrdoob/three.js/blob/9f75186752b0f456519e854f49f326e368bfa956/files/icon.svg) from the upstream repository under its [MIT license](https://github.com/mrdoob/three.js/blob/9f75186752b0f456519e854f49f326e368bfa956/LICENSE). Copyright © 2010-2026 three.js authors. Removed the XML declaration. The [packaged credits](../../../../apps/extension/public/ICON-CREDITS.txt) include the full notice.
