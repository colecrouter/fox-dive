import type { WxtBrowser } from "wxt/browser";
import { defineBackground } from "wxt/utils/define-background";
import { installCleanup } from "../browser/firefox/permission-cleanup.mts";

declare const browser: WxtBrowser;

export default defineBackground({
	include: ["firefox"],
	main() {
		installCleanup(browser);
	},
});
