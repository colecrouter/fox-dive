# Product attribution review

The 169-entry review covered existing page detections and 100 reference packages. It evaluated displayed names, ownership and overlapping findings. It did not independently validate every detector. Most package-only entries had no development cases in the focused evaluator. The [18 bundle cases](cases.json) exercise selected decisions using minified local builds.

| Evidence | Public result | Boundary |
| --- | --- | --- |
| @bugsnag/js or @bugsnag/browser | Bugsnag | The JS browser entry re-exports the notifier. Runtime evidence supports Probable. Delivery and account status remain unknown. |
| framer-motion and motion-dom | Motion | motion-utils alone stays Runtime only. |
| Floating UI core and DOM | Floating UI | Preserve the platform adapter in evidence. |
| Signals core and Preact adapter | Preact Signals | Core alone does not imply the renderer. |
| TanStack Query core and React adapter | TanStack Query | React stays separate when independently detected. |
| @vueuse/core | VueUse | The sampled bundle also retained Vue runtime-core. |
| Sentry browser | Sentry | Kept as a neighboring control for Bugsnag. |

This historical pass kept D3 and the Redux integrations separate. The [follow-up audit](../quality/README.md) groups them while preserving component evidence. React DOM and React Router retain distinct roles.

The full Vue retrain removed 256 keys with no additions or changes to other groups. The compact index stayed byte-identical. On replay of the [previous applications](../ten/README.md), all three Alpine cases lost the spurious Vue hit and the actual Vue control retained it. Target results stayed at 22/24 with two inactive markup collisions in 14 controls. This is regression evidence. The activity question remains open.

## Replay

After the [training dependencies](../../../docs/fingerprints.md#retrain-the-full-index) and [pilot setup](../../../docs/evaluation.md#comparing-development-cases), run from the project root.

```sh
npm run build
node labs/workflow/products/audit.mjs
node labs/workflow/products/audit.mjs dist/assets/compact.bin
node labs/workflow/ten/replay.mjs --full
```

The default run checks named inclusions, exclusions and duplicate products. An explicit index path prints diagnostic output without assuming full coverage. The compact build has a deliberately smaller package set.
