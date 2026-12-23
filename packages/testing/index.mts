import { discover } from "@fox-dive/browser/discover";
import { plan } from "@fox-dive/technologies/generated";
/** Collect document evidence from a local DOM fixture with an empty resource timing buffer. */
export function snapshot(
	window: { document: Document; location: Location },
	config: import("../technologies/types.mts").Plan = plan,
) {
	return discover(config, window.document, window.location, {
		getEntriesByType: () => [],
	});
}
