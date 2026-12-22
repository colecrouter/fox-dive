import { mount } from "svelte";
import Popup from "./Popup.svelte";

mount(Popup, { target: document.body, props: { icons: __TECHNOLOGY_ICONS__ } });
