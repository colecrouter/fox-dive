# Headless UI

Headless UI ships separate React and Vue implementations. The finding is for rendered Headless UI component markup from either package. The shared ID and state conventions make the framework variant ambiguous from these markers alone. The entry omits the single-package metadata field so that source maps would not suggest one npm package represents both. The detector makes no claim about Tailwind CSS or the consuming product. [Headless UI repository](https://github.com/tailwindlabs/headlessui), [React components](https://headlessui.com/react/listbox), [Vue components](https://headlessui.com/v1/vue/disclosure)

## Observations

| Use | Rendered signature | Close control |
| --- | --- | --- |
| Listbox opened by click on React 2 and Vue 1 | The listbox has an options ID beginning `headlessui-listbox-options-` and an `open` token in `data-headlessui-state`. | Radix Select also emits a listbox role and open state, with a different ID and state attribute. |
| Idle closed Disclosure on Vue 1 | The button has a `headlessui-disclosure-button-` ID and `aria-expanded="false"`. Its namespaced state value is empty and the panel is absent. | Reka Collapsible also has a closed trigger, without the paired namespaced state and button ID. |
| Wrapped checked Switch on React 2 | A caller-supplied ID replaces the generated ID. The switch retains both `aria-checked="true"` and the `checked` state token. | Base UI and plain React switches share the ARIA state. Base UI also emits generic `data-checked`. |
| Portaled Dialog on React 1 with custom dialog ID | The open dialog is nested within a `data-headlessui-portal` wrapper under `#headlessui-portal-root`. | A similarly named portal container or target outside the wrapper does not activate the check. |

Bare state attributes, generated-looking IDs in isolation and generic state tokens such as `data-open` are weak in authored markup. The rules use a namespaced marker with the role, state or structure observed in the actual component. A token selector prevents an `unchecked` value from satisfying the checked Switch rule. [React Listbox](https://headlessui.com/react/listbox), [React Switch](https://headlessui.com/react/switch), [Vue Disclosure](https://headlessui.com/v1/vue/disclosure), [React 1 Dialog](https://headlessui.com/v1/react/dialog)

Trusted examples used React and React DOM 19.3.1 with `@headlessui/react@2.2.10`, Vue 3.5.48 with `@headlessui/vue@1.7.23`, and a separate React and React DOM 18.3.1 install for `@headlessui/react@1.7.19`. Neighboring controls used Base UI React 1.10.0, Radix Select 2.5.2, Reka UI 2.13.0 and framework-only controls. The fixtures and local component examples are original. Package files and generated bundles were not included. [React 2 package](https://www.npmjs.com/package/@headlessui/react/v/2.2.10), [React 1 package](https://www.npmjs.com/package/@headlessui/react/v/1.7.19), [Vue package](https://www.npmjs.com/package/@headlessui/vue/v/1.7.23)

## Development comparison

The trial started on 2026-12-26 at 06:23:08 UTC from `fc173a1dfd0428b7bd09b0d9ad0cc2575983982f`. The initial catalog lookup returned unknown ID. The Listbox-only version froze 1/4 positives with 0/8 false positives. One iteration recovered three missing-rule cases by adding the Disclosure, Switch and Dialog rules. Both added controls passed. Catalog fixtures and the JSON comparison finished with 4/4 positives and 0/10 false positives, with zero control activations and no secondary findings on static markup.

The same real Chromium 161.0.8219.4 inputs went from 2/5 to 5/5 positives and held 0/5 false positives. Each positive was Probable with one Headless UI reason. React and Vue were the only secondary findings. Removing the Listbox app script element left the rendered finding and its first-party `script` timing entry. Fetching the same local bytes as data left a `fetch` timing entry with zero target evidence. No identifying resource or stylesheet was observed.

Own-window descriptors were compared from initial HTML to attached UI, after opening the Listbox when applicable. There were no Headless UI-specific changes. Vue globals and element expandos belonged to the framework and were shared with framework-only controls. React expando families also appeared in other React applications. This gave no runtime rule. Bare React and Vue npm ESM entry points re-export other package files and the tested applications serve them in ordinary first-party bundles.


A closed Listbox without mounted options, an unchecked standalone Switch, custom markup and unrelated components can fall outside these signatures. Copied markup can reproduce the checks. Bundle-only paths would need an ownership study against shared dependencies such as Floating UI. Unseen examples require independent evaluation and integration verification.

## Popup icon

[Simple Icons 16.41.0](https://github.com/simple-icons/simple-icons/blob/16.41.0/icons/headlessui.svg), CC0 1.0. Brand trademarks belong to their respective owners. Path optimized with SVGO.
