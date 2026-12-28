# Historical secondary findings inventory

The [fullstack application audit](fullstack-validation.md#additional-public-application-audit) recorded **212 non-target findings**, with 180 supported, 28 unresolved and four reproduced development-only collisions. The 28 unresolved findings include 22 visible in production and six development-only Formik findings. The four collisions are additional to those 28. All 32 findings requiring attribution review came from the JavaScript view.

The [follow-up attribution review](secondary-attribution.md) traced the 22 production findings to bundled implementations or library families. It also traced the six development-only Formik matches to shared helpers in other modules. The table preserves the original assessment.

| Historical catalog scope | Supported page | Supported JavaScript | Unresolved JavaScript | Reproduced collisions |
|---|---:|---:|---:|---:|
| Both catalogs | 89 | 91 | 22 | 0 |
| Development only | 0 | 0 | 6 | 4 |
| Total | 89 | 91 | 28 | 4 |

## Provenance and recount

The retained artifact tree under `dist/research/channel-validation/fullstack-981d491` contains the original sealed inputs, `secondary.py`, and `results/{production,development}.json`, `results/secondary.tsv` and `results/collisions.json`. The input manifest SHA-256 is `5da6dfe0dce42fd6d97999bf6e8f30bdd14e5e35b0b7f5bc0602a3ddafe0412f`. This inventory uses case IDs and artifact aliases from that seal.

The original reviewer counted distinct tuples of case, view, finding name, decision scope and confidence. The page and JavaScript views each exclude all assigned names for that view, including assigned controls. Joined, header-only and document-only views contribute no extra rows. The reviewer processes production first and then adds development tuples unseen in production. The ledger contains 202 production tuples and 10 additional development tuples. Repeated routes can share an asset, as BZ1 and BZ2 do, so these are finding counts.

Run from a workspace with the retained artifact tree. The verifier reads the sealed historical bodies and writes its ledger to a temporary directory.

```sh
root=dist/research/channel-validation/fullstack-981d491
scratch=$(mktemp -d)
cp "$root/results/production.json" "$root/results/development.json" "$scratch/"
PYTHONDONTWRITEBYTECODE=1 python3 "$root/secondary.py" "$scratch"
cmp "$root/results/secondary.tsv" "$scratch/secondary.tsv"
awk -F '\t' 'NR > 1 { print $2, $6, $7 }' "$scratch/secondary.tsv" | sort | uniq -c
sha256sum "$scratch/secondary.tsv" "$root/results/collisions.json"
```

The regenerated TSV was byte-identical, with SHA-256 `6255304d73eaaaa2b891e9bc0390994eb277eb921f3c18f101a5d8f846f296cc`. The saved collision report SHA-256 is `460166abc0638e2031c5ccc34e03a916b3a2a5095a3418a41fc0c6257e62262b`.

The [integrated public replay](fullstack-validation.md#integrated-replay) retains the same seal and 44 rows in each build. Comparing each historical result to its matching `dist/research/round-four/integration-public` result reproduced equal IDs, labels, input hashes, assets and signatures, and equal non-target name-to-decision maps in every saved view. Production moved from `fb933f457193507a` to `d9152efcf3889b96`. Development moved from `d5350ee552b99cd6` to `770f75fcf7307e8b`. The replay preserves the historical ownership dispositions and adds no independent samples.

## Unresolved findings

| Cases and retained asset aliases | Count | Ownership question |
|---|---:|---|
| TS1 `js-tan-00` and TS3 `js-tanbts-00` | 3 | Floating UI core and DOM on TS1, DOM on TS3. Positioning code could arrive through Base UI. Map retained modules and compare a Base UI build. |
| TS3 `js-tanbts-00` | 7 | D3 color, format, interpolate, path, scale, shape and time. Charting and Recharts support family presence. Resolve each submodule through a map or retained dependency graph. TS3’s separately supported D3 array finding is outside these seven. |
| EX1 `js-expoup-00` | 8 | D3 array, color, ease, format, interpolate, scale, shape and time. Charting and Victory support family presence. Resolve each emitted module boundary. |
| TS3 `js-tanbts-00` and EX2 `js-exporouter-00` | 2 | Lodash family helper votes. Identify retained Lodash source or reproduce the votes with a competing helper library. |
| RW1 `js-rwnovu-00` | 1 | QueryClient and query keys in an application with several data clients. Identify the exact TanStack owner in the emitted code. |
| EX2 `js-exporouter-00` | 1 | Probable Zustand. Module 817 implements vanilla store behavior. Compare against the published package and a copied or competing implementation. |
| RW2 `js-rwblog-00`, BZ1 and BZ2 `js-blitz-03`, BZ4 `js-blitztwo-03`, EX1 `js-expoup-00`, EXD `js-expo-01` | 6 | Development-only Formik votes 17 and 18. The same pair fires in unrelated helpers. Map the triggering code per asset before attributing Formik. The six case rows represent five asset aliases. |

## Helper reductions for production comparisons

Match on case, parent artifact and unit indexes. The saved report records full content hashes and extraction boundaries. The values below are unit SHA-256 prefixes in extraction order.

| Case and finding | Original asset and reduction | Units and hashes | Development base votes |
|---|---|---|---|
| RR0 Formik | `js-rrdemo-00`, linked `map-rrdemo-00` | Source-map indexes 3 and 14, Babel extends and object-rest helpers. `1fbab4b2ca3a`, `f730d64ad3b4`. | 17, 18 |
| BZ3 Formik | `js-blitzq-05`, linked `map-blitzq-05` | Source-map indexes 31 and 43, Blitz core’s extends and core inputs. `c146db901477`, `1bf13408cd8a`. | 17, 18 |
| EX1 DOMPurify | `js-expoup-00` | Complete Metro modules 236 and 237, iterable-to-array and array-copy helpers. `790bce524ba6`, `699e778a4fc8`. | 11, 6 |
| EX2 DOMPurify | `js-exporouter-00` | Complete Metro modules 235 and 236, iterable-to-array and array-copy helpers. `57be522ca599`, `a4b27c9d3eeb`. | 11, 6 |

Each isolated pair returned confirmed in historical development and no decision in historical production. The full-bundle integrated replay also retained the development-only findings. The isolated pairs are derived from the frozen inputs. A future production attribution claim still needs a genuine emitted positive and an applicable competing application, run through the production JavaScript scanner. The three Formik bundle findings from the [earlier independent rounds](fullstack-validation.md#independent-results) lack a verified case-to-asset mapping to this inventory and retain their own unresolved disposition.

## Scope of nearby evidence

The live [PrestaShop and Riot source investigations](runtime-source-review.md), the [check coverage replays](check-coverage.md) and the [integrated framework runtime comparison](fullstack-validation.md#follow-up-on-the-missing-channels) exercised different inputs or collection paths. PrestaShop reported jQuery UI, Vue, jQuery and Open Graph. Riot reported zero secondaries. The check coverage runs reported CDN declarations and a Next.js asset with its React implication. The framework runtime comparison tallied 23 secondary occurrences across its post-interaction case results, with 17 React, three Next.js, two Shopify and one Priority Hints. The historical unresolved findings need JavaScript package ownership evidence. These adjacent observations supply no such attribution for the sealed assets.

The [audit resolution](detector-audit-resolution.md) keeps production reproduction and a competing application as the promotion criteria. The [workflow review](detector-workflow-review.md) explains why clean assigned controls can coexist with secondary attribution gaps.

## Opt-in replay against the current build

With the production and development scanners already built, set `root` to the retained `fullstack-981d491` directory. Run each mode in a fresh Node process so the engine sees the matching catalog. Keep reports outside the checkout.

```sh
scratch=$(mktemp -d)
node tests/validation/secondary-replay.mts "$root" production > "$scratch/production.json"
node tests/validation/secondary-replay.mts "$root" development > "$scratch/development.json"
```

The runner verifies the manifest, ledger and collision report against the hashes above, then verifies the length and digest of each consumed body and the digests of the eight historical control units. It passes original scripts in manifest order to the local JavaScript scanner, without network access or execution of corpus code. It reads no saved scanner decisions beyond the historical comparison fields. Each report records the catalog version and scanner hashes. The 32 `rows` include historical rationale, current observations, qualification thresholds, file indexes, individual votes and whether scope and confidence (or expected absence) stayed unchanged. Inspect `controls`, `additional` and `probes` separately. A successful process alone establishes no agreement.

The starting production build `d9152efcf3889b96` (catalog binary SHA-256 prefix `119f142296a5`) reproduced 22 findings. Development `770f75fcf7307e8b` (`2b63468b4ea1`) reproduced all 32. Both used WASM `3407118bccb3` and signals `f98a9cddd9f7`. All 32 comparisons agreed in each mode. All four historical control pairs again confirmed only in development. No parse errors occurred.

Rebuilding with the accepted entries in an isolated source tree changed the page plans to production `f72f87d786d3dbac` and development `d7b8a83607ed348d`. The WASM, binary and signal digests were unchanged. A second scan agreed on all 32 rows in each mode, including all four isolated pairs and the five additional helper reductions. The separate [local benchmark](local-benchmark.md) supplies genuine Formik and DOMPurify applications and competing helper examples. Both products are outside the production catalog, so a silent production scanner cannot establish ownership or clear either experimental rule.

### What the reductions establish

I located functions by parsing the sealed scripts with Acorn and scanning function slices individually. The runner records half-open UTF-16 offsets and wraps the slices in parentheses so anonymous functions parse as expressions. These are correlated reductions of the original cases.

- **Formik.** For each of the five distinct assets behind the six unresolved rows, an object-copy helper with an Object.assign fallback and a loose object-rest helper alone reproduce votes 17 and 18, respectively. All five pairs confirm in development and have no production votes. The helpers explain the entire qualifying vote set. Formik ownership and presence elsewhere in each application remain unknown. Keep the six historical labels separate from the four original collisions.
- **Lodash family.** A single debounce implementation in TS3 supplies five of seven base votes (204 through 208). In EX2 one debounce implementation supplies both votes (204 and 206). Each isolated implementation confirms the family in both builds. Nested callbacks can meet the threshold within one function. The evidence cannot distinguish a standalone debounce package, copied code or a larger distribution.
- **Query.** RW1's query-key serializer and nested replacer supply votes 141 and 142. The notification manager's batching and flush callbacks supply 41 and 42. Either enclosing function alone confirms Query in both builds. Adjacent query-key and provider code supports the interpretation, but an exact package boundary remains unknown.
- **Other production rows.** Floating UI core and DOM on TS1 have two and eight base votes, respectively. TS3 DOM has seven. The 15 D3 rows have four to nineteen base votes each, with structural evidence also present for EX1 array and shape. EX2 Zustand remains probable on structure alone with zero fingerprint votes. No linked source maps for these assets in the seal resolve the ownership questions above.

The replay adds no independent positives or competing applications. It leaves all 28 ownership dispositions unresolved and changes no labels, thresholds or rules.
