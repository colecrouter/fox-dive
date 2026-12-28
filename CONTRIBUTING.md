# Contributing to Fox Dive

Submit original code and catalogue contributions under the project's [MIT license](LICENSE). Keep third-party terms intact and update the [source and release notices](THIRD_PARTY_NOTICES.md) when adding or changing distributed material.

## Engineering changes

Follow [setup](README.md#build) and [architecture](docs/architecture.md). Test new primitives separately across schema, compiler, collection and scoring. Compare trainer and scanner on normalization changes.

## Catalog changes

### Short author path

Use Node 26.8+ and `vp install --frozen-lockfile`. Pick a [profile](docs/research/profiles.md) and [entry files](catalog/README.md). For trusted delegated drafts follow [handoffs](docs/detector-handoffs.md).

```sh
vp exec node tools/catalog/cli.mts prepare "$draft" "$work"
# Edit the draft and add a regression case. Rebuild changed scanner inputs.
vp exec node tools/catalog/cli.mts submit "$draft" "$work"
```

### 1. Define the claim and check the source

Name the product, distribution, channel and closest competitor. Verify the official URL and [icon](catalog/README.md#popup-icons).

#### Catalog licensing and attribution

Original rules and synthetic fixtures can detect proprietary products. Check copied code, derived fingerprints, fixtures and artwork separately for repository and release use. Record sources and retain required notices. A URL alone gives no permission.

| Material or terms | Contribution policy | What to include |
| --- | --- | --- |
| Original rule or synthetic fixture | Eligible for normal review, including for commercial software | Evidence source, rationale and examples you wrote |
| [MIT](https://opensource.org/license/mit), BSD or ISC | Eligible with the applicable notices | Exact license variant, copyright and license text, including applicable disclaimers |
| [Apache-2.0](https://www.apache.org/licenses/LICENSE-2.0) | Eligible with attribution and modification records | License text, relevant upstream notices including applicable `NOTICE` contents, and prominent change notices on modified files |
| [GPL](https://opensource.org/license/gpl-3-0), LGPL or MPL | Request review before including upstream material | Exact license and version, affected files, modifications and proposed source and distribution arrangements |
| Commercial, proprietary or custom terms with explicit permission | Request review of the permitted scope | Evidence covering the intended repository and release uses. Share confidential terms privately with maintainers |
| Proprietary without permission, or [missing or unclear license](https://choosealicense.com/no-permission/) | Leave copied material out. Ask for review before proposing derived reference keys | A source link and an independently written detector with original fixtures where possible |

### 2. Establish a baseline

Freeze the untouched entry outside its directory. Use matching [evaluation flags](docs/evaluation.md#comparing-development-cases) throughout.

#### Reproduce a correction report

Reproduce the [reported steps](README.md#report-a-detection-issue). After freezing, add a minimal failing case and the closest plausible control.

#### Try a page detector

```sh
work=$(mktemp -d)
draft="$work/example-widget"
vp run catalog new example-widget "Example Widget" cdn.example.org --prefix /widget/ --draft "$draft"
# In this example the same CDN serves a separate calendar product.
node -e 'const fs = require("node:fs"), path = process.argv[1], data = JSON.parse(fs.readFileSync(path))
data.negative.push(`<script src="https://cdn.example.org/calendar/sdk.js"></script>`)
fs.writeFileSync(path, JSON.stringify(data, null, 2) + "\n")' "$draft/fixtures.json"
vp run catalog evaluate example-widget --draft "$draft" --freeze "$work/before.json"
vp run catalog inspect "$draft"
```

### 3. Choose and implement evidence

Keep product-specific declarations. Reserve negatives for genuine collisions. Use `"negative": []` if none apply. Test generic parser boundaries centrally. Check another activation path that bypasses the first signal.

### 4. Review reference fingerprints when applicable

Follow [reference authoring](docs/fingerprints.md#author-a-reference). Pause around eight source groups. Justify more with a missed use or shared code risk. Review generated keys separately.

### 5. Compare and submit

Run `vp run catalog inspect ID` or inspect the draft path. Compare against the freeze, separating fixed regressions, recoveries, unresolved cases, control hits and new cases. Report limitations.

## Who verifies what?

Authors own focused checks. Reviewers verify attribution and evaluators independently replay unseen cases. Solo contributors or [batch coordinators](docs/research/contribution-trial.md#decide-and-verify-integration) run `vp run verify` once after integration and the [catalog replay](docs/evaluation.md#catalog-wide-development-check) for detector or collector changes.
