## Chart attribution review

December 26, 2026, 16:56:37 UTC. The initial evaluator had no rows. Before changing the index, we froze 7/7 positives and 0/3 control matches. These [development cases](evaluation.json) cover the mat4, mat2d, vec2, vec3 and quat namespaces and small vec2 imports from [gl-matrix 3.4.4](https://www.npmjs.com/package/gl-matrix/v/3.4.4). The controls use Three.js, D3 Shape and D3 Interpolate. Secondary names agreed with the imported libraries and their dependencies.

### Shared code removed

1. The [local charts](../../../../tests/validation/ui.mts) contain zrender 5.6.1 and 4.3.2. Eight and eleven votes respectively came from matrix and vector helpers. Remove both reviewed forms of mat2d copy and identity, plus vec2 add, subtract, multiply, divide, min, max, scaleAndAdd, transformMat2d and clone. The older renderer contributed clone. Rebuilding against the [current scoped comparisons](javascript/comparisons.lock) alone would miss that overlap. The first pass retained all ten frozen cases.
2. Two minified [PixiJS 8.6.6](https://www.npmjs.com/package/pixi.js/v/8.6.6) builds reached threshold via computeAdjugate and multiplyMatrix3x3 in the perspective mesh utility. The public mesh subpath alone omitted them. Full PixiJS 8.24.0 builds reproduced both. Remove all four mat3 adjoint and multiply variants. The vec3 dot key also occurs in d3-geo 3.1.1 and 3.1.2 as cartesianDot. Remove its single vote because evidence accumulates across files. The two passes reduced 526 keys in 253 groups to 499 in 239. The original observations remain available for collision review.

### Coverage and abstentions

The final comparison retained all seven original positives and three controls. Of four added positives, the full mat3 import and the normal-matrix example matched. The latter now has two votes. Copy with identity and adjoint with multiply each have zero. Both are genuine imports labeled positive. These two misses are ambiguous attribution, giving **9/11 positives and 0/3 control hits**. The second snapshot, made after the zrender change with all four additions, reported one regression from 10/11 to 9/11 for the PixiJS pair. Restoring either shared pair would also confirm an unrelated renderer.

We replayed [3.3.0](https://www.npmjs.com/package/gl-matrix/v/3.3.0) and 3.4.4 as readable, esbuild-minified and SWC-minified bundles. The following stress sample deliberately concentrates on those helpers. Each import was retained on a global object to prevent dead-code elimination.

| Imports per release | Original hits | Final hits |
| --- | ---: | ---: |
| vec2 with add/subtract, min/max, multiply/divide or clone/transformMat2d | 24/24 | 16/24 |
| vec2 with scaleAndAdd/scale/dot or transformMat4/rotate/angle | 10/12 | 10/12 |
| mat2d copy/identity or mat3 adjoint/multiply | 12/12 | 0/12 |
| vec3 dot/cross | 6/6 | 4/6 |
| mat3, vec3, normalFromMat4/multiply/invert or normalize/scaleAndAdd/dot | 24/24 | 24/24 |

Twenty lost cases had only shared votes. Two SWC dot/cross cases retained one vote. The earlier two SWC arithmetic misses already lacked a second vote. These builds are correlated. An exploratory run where SWC removed the requested exports was discarded and repeated with retained bindings.

The [independent replays](../../../../docs/research/catalog-validation.md#package-attribution-follow-up) retained 12/12 gl-matrix positives, including combinations with chart code. A further seven graphics applications using 2.8.1 and 3.4.3 all matched, with 0/5 controls. Older modules and small imports may still lack distinctive code. A Chromium runtime comparison found glMatrix on loading the script distribution, before vec2.add. Calling bundled vec2.add and the equivalent zrender helper changed no globals. A canvas or a chart cannot identify the source of its arithmetic.
