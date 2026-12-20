import { discover } from "../browser/discover.mjs";
import { plan } from "../technologies/generated.mjs";
export function snapshot(window, config = plan) {
	return discover(config, window.document, window.location, {
		getEntriesByType: () => [],
	});
}
