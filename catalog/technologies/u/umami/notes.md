# Umami

Umami script on cloud.umami.is at /script.js. The cloud script is specific. Generic self-hosted script.js paths are ambiguous.

Evidence checked 2026-12-20 against [source 1](https://umami.is/blog/umami-cloud-error-tracking-integrations). Fixtures are original minimal examples.

[Candidate favicon](https://umami.is/favicon.ico) from the publisher or parent brand. No artwork included. Review usage rights before distribution.

## Phase 4.6, 2026-12-21

Started 20:09 UTC. Fixed 2/3 positives and 0/5 control matches. Compare explicit markup and removed loaders across endpoint variants. Test unrelated initiators, lookalike hosts and misleading queries. Generic globals and filenames cannot identify this integration. https://umami.is/docs/tracker-configuration

One iteration. On fixed inputs, 2/3 positives and 0/5 controls matched. On added inputs, 3/3 positives and 0/6 controls matched. No secondary matches. The remaining fixed miss has ambiguous attribution. A self-hosted script name and ID are not unique. An intercepted browser load still matched after element removal. Timing buffer eviction can hide this evidence.

## Popup icon

[Simple Icons 16.41.0](https://github.com/simple-icons/simple-icons/blob/16.41.0/icons/umami.svg), CC0 1.0. Brand trademarks belong to their respective owners. Path optimized with SVGO.

## Custom tracker declarations

The [tracker configuration reference](https://docs.umami.is/docs/tracker-configuration) describes the website ID, host override, and query exclusion. Require all three on one script so ordinary scripts carrying only a website ID remain controls. This identifies an integration declaration before initialization.

TODO: Find runtime or bundle evidence for minimal custom loaders that specify only a website ID.
