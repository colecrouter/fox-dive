import { mount } from "svelte";
import App from "../../ui/App.svelte";

// WXT injects the packaged icon paths at build time.
declare const __TECHNOLOGY_ICONS__: Record<string, string>;

mount(App, { target: document.body, props: { icons: __TECHNOLOGY_ICONS__ } });
