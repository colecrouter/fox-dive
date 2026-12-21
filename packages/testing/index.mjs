import { discover } from "@fox-dive/browser/discover";
import { plan } from "@fox-dive/technologies/generated";
export function snapshot(window, config = plan) {
	return discover(config, window.document, window.location, {
		getEntriesByType: () => [],
	});
}
