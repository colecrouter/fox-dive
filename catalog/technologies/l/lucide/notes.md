# Lucide

The [vanilla guide](https://v0.lucide.dev/guide/packages/lucide) documents the CDN script and the `data-lucide` placeholder. The published `lucide@1.96.0` UMD build keeps that attribute when replacing a placeholder and applies the base and named icon classes. The [React guide](https://lucide.dev/guide/react/) documents the inline SVG output and the `lucide-react@1.96.0` renderer applies the same class convention. The SVG check identifies the icon family across these integrations.

Feather shares some drawings and has its own class namespace. An Iconify collection name can reference Lucide drawings independently. The namespaced markers can survive copied markup and do not establish that a renderer initialized.

TODO: Consider narrowly scoped package fingerprints for rendered variants that strip or replace the namespace.

## Popup icon

Original outlined cube illustration by Fox Dive, under the repository MIT license. It represents Lucide's outlined icon style.

## Renderer controls

React components from `lucide-react` 0.468.0 and 1.97.0 retained the declared SVG class pair for both a single icon and a collection. The separate `react-icons/lu` wrapper rendered SVGs without these classes. Plain SVGs, Feather, Heroicons, Tabler Icons and Font Awesome abstained.
