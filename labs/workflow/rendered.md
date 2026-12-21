# Rendered development trial

Catalog `3bd7a84bc05001a8` stayed fixed. We froze the existing development inputs before adding local Chromium scenarios. A second freeze including the applications reproduced all 99 classifications on replay. No new validation labels or thresholds were used.

| Target | Fixed hits | Fixed false positives | Added hits | Added false positives |
| --- | ---: | ---: | ---: | ---: |
| [Bootstrap](../../catalog/technologies/b/bootstrap/notes.md) | 14/14 | 0/15 | 3/4 | 0/1 |
| [Element Plus](../../catalog/technologies/e/element-plus/notes.md) | 12/12 | 0/16 | 2/4 | 0/1 |
| [MapLibre GL JS](../../catalog/technologies/m/maplibre-gl-js/notes.md) | 10/10 | 0/18 | 2/3 | 0/1 |

The seven new hits include two removed CDN stylesheets and one local theme. Component-only cases yielded four hits in eight attempts. The two default markers share a pattern across releases. Eight Element Plus controls activated some DOM evidence without reaching a target finding. The controls are too few to establish precision.

Start with the [comparison commands](../../docs/evaluation.md#comparing-development-cases) for each ID and a unique snapshot path. Inspect the Chromium rows with `--json`. The next focused experiment can test marker structure and Element Plus component relationships against sibling controls. Generic button state remains ambiguous. Keep these examples as development evidence. Expansion remains paused pending independent evaluation.
