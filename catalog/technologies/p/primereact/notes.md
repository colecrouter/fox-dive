# PrimeReact

Research started 2026-12-26 06:28:30 UTC at fc173a1dfd0428b7bd09b0d9ad0cc2575983982f. No existing entry or cases: `vp run evaluate primereact` reported unknown ID. [Publisher](https://primereact.org/), [package](https://www.npmjs.com/package/primereact), [PrimeVue](https://primevue.org/), [PrimeNG](https://primeng.org/). Fixtures are independently written minimal reconstructions, not copied package code.

The initial exact `primereact/resources/primereact.min.css` package CDN rule froze at 4/4 positives and 0/5 false positives. The named file exists in installed 10.9.7 and 9.6.5 packages. First reason is the stylesheet, including a simulated removed link. A wrong fetch initiator and unrelated host were clear. No live external request was captured. Timing eviction, custom bundled styles, other versions or missing CDN references can prevent this evidence. Copied or unused CSS can still match. Alternate packages, script tags, query mentions and wrong boundaries are controls. Markup and timing for the same asset are one vote, not independent evidence.

Local Chromium mounted React 18.3.1 with PrimeReact 10.9.7 Button and InputText. PrimeVue 4.3.6 / Vue 3.5.17 mounted equivalent controls, and bare React was a runtime control. The applications used pinned packages and a local renderer. Network was blocked outside localhost. PrimeReact and PrimeVue both emitted `p-button`, `p-inputtext`, `data-pc-name` and `data-pc-section`. PrimeNG 19.1.4's installed `fesm2022/primeng-button.mjs` also declares `p-button p-component`, `p-button-label`, `data-pc-name="button"` and section label. Thus those tempting markers were rejected. Distinguishing one sibling by framework co-occurrence or `p-c` alone would be unsafe. PrimeNG was inspected in package source, not mounted. No target-specific global emerged against the bare React control. A wrapper was not tested. Its initialization could expose or hide runtime evidence.

An isolated 9.6.5 package mounted its button under React 18.3.1 and produced the same PrimeReact convention. No new rule iteration was justified. Both reconstructed local PrimeReact rendered cases are misses classified as ambiguous attribution. The equivalent PrimeVue control and other added controls remain clear. The initial detector abstained for ordinary bundled and locally styled applications until more specific evidence was established. Independent evaluation remains necessary.

Final development comparison: 4/6 positives and 0/9 controls. Frozen cases remained 4/4 and 0/5, added cases 0/2 and 0/4. Both misses are the rendered ambiguous attribution cases. No target signal or reason fired. The jsDelivr fixture has an expected secondary jsDelivr finding.

## Release recheck

Started 2026-12-26 06:40:07 UTC at fc173a1dfd0428b7bd09b0d9ad0cc2575983982f. The saved recheck cases started at 4/6 positives and 0/9 false positives. One iteration added three live DOM signals and expanded the exact npm CDN paths.

Local Chromium loaded the pinned packages with service workers disabled and network requests limited to the local development server. PrimeReact 10.9.7 emitted `data-primereact-style-id` in a Button and InputText mount, an Accordion and Dropdown mount, and the same Accordion and Dropdown mount configured as unstyled. PrimeReact 9.6.5 emitted no corresponding styles, but its Accordion tab and portaled Dialog exposed generated `pr_id_` identifiers in their roots and ARIA links. The ID checks require the corresponding component structure. In the closest controls, styled PrimeVue 4.3.6 and PrimeNG 19.1.4 emitted their own style attributes and `pv_id_` and `pn_id_` respectively. PrimeVue 3.53.1 and PrimeNG 17.18.15 package sources use those same sibling prefixes. Bare React was also clear.

The CDN rule accepts the minified and unminified core CSS plus the 56 theme paths present in 9.6.5 or 10.9.7. A separate exact rule covers the two browser IIFE files in both releases. The sibling packages share theme names, several Lara theme variables and component selectors, so local theme names and CSS fragments alone were rejected. Both frozen markup-only Button cases still lack distinct evidence and remain ambiguous. An earlier release with only those components, application-supplied IDs, removed style elements or bundled code with no attributable markup can still evade detection.

Recheck comparison: 10/12 positives, 0/18 false positives. The recheck snapshot retained 4/6 and 0/9 with both original abstentions. New cases passed at 6/6 and 0/9. The first author snapshot retained 4/4 and 0/5. Focused catalog passed 8 positive and 13 negative fixtures. JSON showed only expected secondary jsDelivr findings in static cases. The actual collector identified all four local PrimeReact mounts. PrimeVue, PrimeNG and bare React produced no target hits. Independent evaluation is still required.

The focused Chromium fixture harness also passed all markup fixtures. In a route fulfilled locally from the installed package, Chromium recorded a stylesheet with initiator `link` even after its element was removed. The PrimeReact 9.6.5 Saga theme activated `primereactStyles` and the expected jsDelivr secondary signal. The run used the published CDN URL and blocked network egress.

## Combined catalog check

Empty style tags can remain after extraction. With stylesheet contents intact, Chromium matched the React 18.3.1 button and text input from 10.9.7. Removing style text lost both matches. The 8.7.3 outlined button did not match either way. Four controls stayed clear. Both stripped snapshots remain recorded as misses.

The December 26, 2026 comparison against the 07:28 UTC freeze retained 10/12 positives with no matches on 18 fixed controls. The added control stayed clear.
