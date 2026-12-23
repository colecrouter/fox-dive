import { defineUnlistedScript } from "wxt/utils/define-unlisted-script";
import { analyze } from "../worker.mjs";

export default defineUnlistedScript(() => {
	self.onmessage = analyze;
});
