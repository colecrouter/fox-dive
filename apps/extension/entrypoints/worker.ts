import { defineUnlistedScript } from "wxt/utils/define-unlisted-script";
import { analyze } from "../scan/worker.mts";

export default defineUnlistedScript(() => {
	self.onmessage = analyze;
});
