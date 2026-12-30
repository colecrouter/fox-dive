# GSAP core

Started 2026-12-25 at 20:44 UTC on 458fabe. The page evaluator has no GSAP cases. Use the [script trial](../../../../docs/research/shortlist-trial.md) as a regression set. Inspect the [pinned npm releases](javascript/references.lock) and [upstream core](https://github.com/greensock/GSAP/blob/3.14.2/src/gsap-core.js). Only the derived keys are approved for distribution here.

Check readable and minified distributions, core-only imports, timelines and scroll integrations. A standalone plugin can ship without the engine. Reject generic array utilities and plugin-only helpers. A global or script filename would miss private bundles.

One iteration kept 11 of 569 production keys across five functions in `gsap-core.js`. The selected groups cover timeline pauses (`addPause`), cancellation (`killTweensOf`), scheduling (`delayedCall`), tween priority (`_sortPropTweensByPriority`) and plugin lookup (`_getPluginPropTween`). Preserve the original key order and the separate ownership observations. The [distribution decision](../../../../THIRD_PARTY_NOTICES.md#fingerprint-inputs) covers derived keys only.

The four development builds retained their hits. Standalone ScrollTrigger no longer triggered on either release, bringing controls from 2/8 to 0/8. The disclosed trial retained 7/10 hits and 0/9 control activations. Legacy TweenLite and TweenMax remain unsupported by this evidence.

Additional npm distributions of 3.1.1, 3.5.1, 3.10.4 and 3.13.0 retained 8/8 readable and minified hits. Controls dropped from 3/9 to 0/9 across four Draggable builds, three ScrollTrigger builds and two Anime.js 3.2.1 builds. The 3.1.1 archive had no ScrollTrigger file. These checks cover script presence only.

## Popup icon

[Simple Icons 16.41.0](https://github.com/simple-icons/simple-icons/blob/16.41.0/icons/gsap.svg), CC0 1.0. Brand trademarks belong to their respective owners. Path optimized with SVGO.

## CDN evidence

The GSAP 3.13.0 npm archive supplies the checked core entry points. A standalone ScrollTrigger or Draggable declaration alone does not establish that the core is present. See the [upstream distribution](https://github.com/greensock/GSAP/blob/3.13.0/package.json). Resource Timing accepts script requests after the declaration is removed. Fixtures test absent initialization, nearby packages, lookalike hosts and wrong asset types. Self-hosted copies and anonymous bundles fall outside this CDN rule.
