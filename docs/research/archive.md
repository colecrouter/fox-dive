# Research archive

[Revision 95b135d](https://github.com/colecrouter/fox-dive/tree/95b135d2c3d8fe41080fbb323b7e5ab4eece9ce3/labs) contains the original experiments, reports, lockfiles and replay instructions. For a historical replay use that revision in a separate checkout. The historical scripts depend on one another and some require external inputs. Their measurements describe the builds and samples tested at the time.

## Findings retained in Fox Dive

- Bundlers remove unused exports, change function bodies and split applications into chunks. The [evaluation workflow](../evaluation.md) compares multiple usage patterns and controls. A missed function can have been removed from the delivered code.
- Shared dependencies can make a package appear to own another library's code. The [fingerprint workflow](../fingerprints.md) traces functions back to source modules, checks competing owners and counts related variants together. The compressed observations retain collision evidence even when the matching key is excluded from production.
- Browser acquisition can limit detection before scoring begins. [Network evidence](../network-evidence.md) records the limitations of passive observations and reloads. [Toolbar tests](../../tests/smoke.mjs) exercise the shipped builds. The old 330-case replay depends on generated historical bundles and remains in the archive.
- The [lifecycle review](../lifecycle.md) and [evaluation guide](../evaluation.md) distinguish independent validation from regression coverage. Replaying disclosed cases cannot establish performance on new sites.

## Active inputs

- [Evaluation fixtures](../../tools/evaluation/fixtures/) include disclosed development examples, the original trial cohort, frozen page inputs and bundle recipes. Keep baseline and holdout labels separate from detector development.
- [Infrastructure cases](../../tests/infrastructure/) include framework controls, suppressed cases and the independent trial inputs and results. After building, run `node tests/infrastructure/regression.mjs` to compare the current catalogue with the earlier results.
- [Optional installs](../../README.md) supply third-party inputs for rendered cases and fingerprint extraction. The ordinary build uses the reviewed catalogue directly.

For future experiments, retain the findings, move repeatable checks into tests or tooling and keep generated bundles and package installations out of Git.
