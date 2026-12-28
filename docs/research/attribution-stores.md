# Query, Zustand and Lodash secondary attribution

This follow-up covers four unresolved JavaScript findings in the [sealed inventory](secondary-inventory.md). The original score and the four separate helper collisions retain their original dispositions. The classifications below concern code served in the sealed script, with no inference about runtime initialization or user activity.

| Case and historical decision | Attribution | Evidence from the original |
|---|---|---|
| RW1, Query, confirmed | Bundled TanStack Query through Novu | The pinned Novu quickstart lock resolves Notification Center 0.19.0, React Query 4.35.3 and Query Core 4.35.3. The sealed query-key serializer and notification batcher each normalize identically to the corresponding published Query Core function. The sealed app also retains the Novu provider’s distinctive query defaults and fetch strategy. |
| TS3, Lodash family, confirmed | Bundled Lodash debounce subpath through visx | The pinned Better T Stack lock resolves `@visx/responsive@4.0.1-alpha.0` and `lodash@4.18.1`. The published visx hook imports `lodash/debounce`. The same parent-size hook in the sealed asset invokes an adjacent CommonJS debounce module whose coercion, clock and object checks are separate imported modules. The hook’s option names and leading resize behavior establish the consumer. This evidence concerns the retained subpath. |
| EX2, Lodash family, confirmed | Bundled standalone Lodash debounce through usehooks-ts | Metro factory 2395 retains the usehooks-ts dark-mode key and named hooks and imports factory 2396. That dependency is a self-contained debounce module with the standalone release’s numeric coercion, clock, leading and trailing options, max-wait behavior, cancel and flush. The published usehooks-ts 3.1.1 manifest declares `lodash.debounce^4.0.8`. Those releases supply reproducible comparison inputs. The exact deployed usehooks-ts version remains unverified. |
| EX2, Zustand, probable | Bundled Zustand 4.x implementation through reforest | Metro module 813 has Tamagui Group’s export surface and imports 814. Module 814 has reforest’s tree and prerender functions and imports 816, which imports vanilla module 817. Both complete Zustand factories normalize identically to the production-mode CommonJS exports in **both 4.5.2 and 4.5.7**. The matching React adapter and dependency graph provide attribution beyond the vanilla structure. The exact patch version remains unresolved. |

RW1’s multiple clients include Apollo. That does not explain the two exact Query Core implementation matches or the original application lock. The deployed asset is the sealed `index-ad2f49ab.js`. The comparison pins source revision `490f57f287613398a9afed8f7ae792baf22847e9` and the published [Novu notification-center 0.19.0](https://registry.npmjs.org/@novu/notification-center/-/notification-center-0.19.0.tgz) provider. Its production defaults disable refetch on mount and window focus. Its initial fetching strategy enables unseen count and organization, with notifications and preferences deferred. The two matched Query Core bodies are at half-open UTF-16 ranges 753945–754054 and 758310–758659. [Original Novu lock](https://raw.githubusercontent.com/novuhq/redwoodjs-quickstart/490f57f287613398a9afed8f7ae792baf22847e9/yarn.lock), [Query Core 4.35.3](https://registry.npmjs.org/@tanstack/query-core/-/query-core-4.35.3.tgz).

TS3’s deployed script is the sealed `index-Csq0iE4e.js`. The pinned app source revision is `5b654e4af574e08af823e1be55064123f9bf35f1`. Its lock also includes es-toolkit through Recharts. That edge does not account for the parent resize hook’s import or the candidate es-toolkit build’s outcome. A single nested debounce function accounts for five of seven base votes. These votes do not establish five independent pieces of package evidence. [Original Better T Stack lock](https://raw.githubusercontent.com/AmanVarshney01/create-better-t-stack/5b654e4af574e08af823e1be55064123f9bf35f1/bun.lock), [visx responsive release](https://registry.npmjs.org/@visx/responsive/-/responsive-4.0.1-alpha.0.tgz), [Lodash 4.18.1](https://registry.npmjs.org/lodash/-/lodash-4.18.1.tgz).

The original EX2 script includes web manifest data in Metro module 500. It declares the name `expo-router-example`, slug `hr-app`, app version `1.0.0`, SDK `51.0.0` and the Metro static web configuration. Searching for the app name, deployment URL and EAS project ID did not yield a verified public source repository or deploy lock. The retained Metro edges identify the dependency paths even with that deployment evidence missing. The published candidates also explain why an exact patch number should not be displayed. [Sealed deployment URL](https://expo-router.vercel.app/_expo/static/js/web/entry-3875cd8ca1fc6381b7845daba2032eed.js), [usehooks-ts 3.1.1](https://registry.npmjs.org/usehooks-ts/-/usehooks-ts-3.1.1.tgz), [standalone debounce 4.0.8](https://registry.npmjs.org/lodash.debounce/-/lodash.debounce-4.0.8.tgz), [reforest 0.13.0](https://registry.npmjs.org/reforest/-/reforest-0.13.0.tgz), [Zustand 4.5.2](https://registry.npmjs.org/zustand/-/zustand-4.5.2.tgz), [Zustand 4.5.7](https://registry.npmjs.org/zustand/-/zustand-4.5.7.tgz).

## Differential builds

Twelve standalone applications were bundled and minified with esbuild. The replay records actual input files with retained bytes and each target’s reasons. Production and development gave matching target decisions on all twelve builds.

| Positive and alternative builds | Expected ownership control | Observed scanner behavior |
|---|---|---|
| visx resize hook, Lodash subpath, standalone debounce, usehooks-ts | es-toolkit 1.52.0 compatibility debounce | All four positives confirm Lodash family. es-toolkit clears. The same family label spans distinct distributions. |
| Apollo and Query in one application | Same Apollo application without Query | Combined app confirms Query. Apollo alone clears. |
| Zustand 4.5.2 vanilla entry, reforest importing Zustand, Zustand 5.0.10 vanilla entry | Redux 5.0.1 and an original compatible three-method store with no package inputs | Both v4 builds and the original compatible store get the same probable structural finding. The v5 build confirms. Redux clears. |

The historical Query reason is “Reference package: @tanstack/query-core.” and four base fingerprints against a threshold of two. Historical Lodash reasons cite seven fingerprints for TS3 and two for EX2, both against a threshold of two, and explicitly say the exact package is unresolved. Historical EX2 Zustand reports “State reads, writes and listener notifications share lexical bindings.” with zero fingerprints. The new compatible-store control yields that same reason with no package inputs. The scanner’s production reasons therefore support a Zustand-shaped API, while the two source-matched modules and importing package establish the stronger historical code attribution.

For future review, group Lodash votes by implementation before assessing independent corroboration or narrowing a family label. Preserve Query Core’s shared dependency scope when the consumer is a widget and the page combines multiple data clients. Treat the Zustand structural reason as compatibility evidence until there is separate release-specific corroboration. The compatible-store false attribution is a disclosed regression control. Use a separately acquired competing store and genuine historical positive before promoting a detector correction.

The observations above describe the original scanner. The corrected scanner must retain EX2 and leave the compatible local store clear in both modes. The replay now asserts that distinction.

## Reproduction

The [isolated replay](../../tests/validation/attribution-stores/replay.mjs) verifies the sealed manifest and historical bodies, two application lock digests, dependency edges and canonical source comparisons. It never executes the original scripts. It prints full digests for the consumed scanner artifacts, relevant Metro factories, and generated builds. The npm lock records registry integrity for the exact package comparisons and alternatives. The last optional argument exports just the newly assembled JavaScript bundles for separately running an extension scan. Historical evidence and output files stay outside the checkout.

```sh
export PATH="$HOME/.nvm/versions/node/v26.15.0/bin:$PATH"
t=tests/validation/attribution-stores
root=/path/to/retained/fullstack-981d491
scratch=$(mktemp -d)
npm ci --prefix "$t" --ignore-scripts --no-audit --no-fund
curl -fsSL https://raw.githubusercontent.com/novuhq/redwoodjs-quickstart/490f57f287613398a9afed8f7ae792baf22847e9/yarn.lock -o "$scratch/novu-yarn.lock"
curl -fsSL https://raw.githubusercontent.com/AmanVarshney01/create-better-t-stack/5b654e4af574e08af823e1be55064123f9bf35f1/bun.lock -o "$scratch/bts-bun.lock"
# Use a local production and development build, or supply a read-only
# matching dist directory as the fourth argument.
node "$t/replay.mjs" "$root" production "$scratch" > "$scratch/production.json"
node "$t/replay.mjs" "$root" development "$scratch" > "$scratch/development.json"
```

The Node 26.15.0 replay passed all four historical assertions and all twelve differential assertions in each mode. The npm lock installed cleanly. The isolated runner passed formatting and lint checks. Production plan `f72f87d786d3dbac` produced JSON SHA-256 `0492e52b3a9b017af8580ad6fdec4164be8125b2e31c1897543579decea096d0`. Development plan `d7b8a83607ed348d` produced `834cfa47f7fbee83f3c428292f7f3448eb02e0d8d9eadae89094478dd9ad5960`.

GPT-6.2-sol handled original-source and release provenance, differential authoring and execution for these four rows from 16:40 to 16:51 UTC on 28 December 2026, about 11 minutes of wall time. GPG verified `90643e4`. The first local scan lacked the generated catalogue binary. A read-only retained build provided the initial comparison while the local build completed. Looking for a separate Tamagui use-tree package returned no release. Parsing the original Metro importer identified reforest and recovered the correct dependency edge. Direct normalization of the Lodash releases encountered different optimizer rewrites and did not supply equality proof. Its attribution rests on the original consuming module boundaries and the published dependency paths.
