# Phase 5.9 independent CSS validation

An independent evaluator selected and labeled [28 npm stylesheets](cases.json) from package file listings without seeing the repository, CSS contents, detector output or prior cases. The evaluator omitted two unavailable candidate releases (Element Plus 2.3.13 and Vant 4.9.11) before submitting the manifest. All 28 files had distinct bytes and differed from the 18 [frozen development inputs](snapshot.json). The [input lock](inputs.json) binds the labels to their files. Keep these disclosed cases as regressions for future changes.

## Blind results

Counts are correct detections for positives and false positives for controls. Each file ran in all three modes on the same blank page, using Chromium 161.0.8219.4 and the [frozen protocol](protocol.md). Every finding was Probable. No wrong target appeared on any positive. A second replay produced byte-identical [results](results.json).

| Stylesheet | Existing checks | Combined | Fingerprints alone |
| --- | ---: | ---: | ---: |
| Bootstrap full | 2/5 | 4/5 | 4/5 |
| Element Plus full | 0/4 | 4/4 | 4/4 |
| Bootstrap partial | 2/5 | 2/5 | 0/5 |
| Element Plus partial | 0/5 | 0/5 | 0/5 |
| Controls | 0/9 | 0/9 | 0/9 |

The six gains were Bootstrap 4.1.2 and 4.6.1 and all four complete Element Plus themes. The eight full matches represent just three distinct sets of matched selector keys. Bootstrap matched four or six selectors and every Element Plus theme matched the same nine. Related releases provide limited independent evidence.

Bootstrap 3.3.6 and all ten partial builds matched zero fingerprint selectors. Existing checks still identified Bootstrap 5.2.2 reboot and 5.3.7 RTL grid. The other subsets were Bootstrap theme, grid and RTL utilities and Element Plus button, base, table, dark variables and message. These are gaps in pattern coverage. Lowering the threshold cannot recover a zero-match case.

## Separate release sweep

The implementer selected a [fixed sample](sample.py) before scoring. Of 417 candidates, Bootstrap 3.4.1 lacked two requested files, three files repeated development bytes and 60 repeated an earlier sample file. Of the 352 retained files, two overlap the blind trial by content (Element Plus message and normalize.css). Keep the two runs separate. No stylesheet was unreadable or truncated in either run.

| Stylesheet | Existing checks | Combined | Fingerprints alone |
| --- | ---: | ---: | ---: |
| Bootstrap full | 2/5 | 3/5 | 3/5 |
| Element Plus full | 0/4 | 4/4 | 4/4 |
| Bootstrap partial | 2/8 | 2/8 | 0/8 |
| Element Plus partial | 0/323 | 4/323 | 4/323 |
| Controls | 0/12 | 0/12 | 0/12 |

Bootstrap 3.4.1 matched zero selectors and 4.0.0 matched three of the required four. The 4.5.0, 5.0.0 and 5.2.0 full builds matched all six. Only 5.2.0 grid and reboot were identified among the subsets, both by existing checks.

Element Plus component gains were confined to switch (2.0.0 and 2.4.0) and rating (2.4.0 and 2.12.0). Deduplication removed the 2.8.0 copies of both components and the 2.12.0 switch as development repeats. The sweep had five distinct nonempty sets of matched selector keys and no wrong-target hits.

Keep the current thresholds. For broader coverage, test additional component fingerprints against close relatives and reserve new cases for independent validation. These results measure recognizable CSS in readable published files. They cannot establish site prevalence, component use or performance with rewritten, customized or inaccessible stylesheets.

## Reproduce

Use the revision in [snapshot.json](snapshot.json) for the production build and engine, with the validation directory present. From the project root with dependencies and Playwright Chromium installed, run the commands below. The original run used Node 26.15.0. Preparation uses npm archives with lifecycle scripts disabled. Replay serves the extracted bytes at a neutral local route and blocks other requests.

```sh
node tools/catalog/build.mjs
d=labs/workflow/css/validation
tmp=$(mktemp -d)
python3 "$d/prepare.py" "$tmp" "$d/cases.json" > "$tmp/inputs.json"
cmp "$tmp/inputs.json" "$d/inputs.json"
node "$d/replay.mjs" "$tmp" > "$tmp/results.json"
cmp "$tmp/results.json" "$d/results.json"

python3 "$d/sample.py" "$tmp" > "$tmp/sample.json"
python3 "$d/prepare.py" "$tmp" "$tmp/sample.json" > "$tmp/sample.lock"
node "$d/replay.mjs" "$tmp" "$tmp/sample.json" "$tmp/sample.lock" > "$tmp/sample.results"
(cd "$tmp" && sha256sum sample.json sample.lock sample.results)
```

Expected SHA-256 digests for the sweep, including the Chromium version in the output. On a different browser version inspect the per-file differences.

```text
8a5bea1657ff3fc1ca0e4400af129af0393475fd8b4f4cda590025bda59d850c  sample.json
bb117852d6017e74fbdf010e3cb6bba37ddc31bc23f671af6e63ec57429b3084  sample.lock
a4a153de3a0037ef7bbfd46076aa96c38a16b7d9563e1c2639909b489b5005d8  sample.results
```
