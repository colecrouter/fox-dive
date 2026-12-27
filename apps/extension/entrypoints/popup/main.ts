import { mount } from "svelte";
import Popup from "../../Popup.svelte";

// WXT injects the packaged icon paths at build time.
declare const __TECHNOLOGY_ICONS__: Record<string, string>;

mount(Popup, { target: document.body, props: { icons: __TECHNOLOGY_ICONS__ } });
