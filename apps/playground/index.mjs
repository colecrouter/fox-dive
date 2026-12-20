import { plan } from "../../packages/technologies/index.mjs";
import { inspect } from "../../packages/engine/index.mjs";
import { discover } from "../../packages/browser/discover.mjs";
function run() {
	const doc = new DOMParser().parseFromString(
		document.querySelector("textarea").value,
		"text/html",
	);
	const base = doc.createElement("base");
	base.href = "https://example.invalid/";
	doc.head.prepend(base);
	const { page } = discover(plan, doc, new URL(base.href), {
		getEntriesByType: () => [],
	});
	document.querySelector("pre").textContent = JSON.stringify(inspect(null, [], page), null, 2);
}
document.querySelector("button").onclick = run;
run();
