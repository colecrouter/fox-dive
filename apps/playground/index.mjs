import { plan } from "@fox-dive/technologies";
import { inspect, products } from "@fox-dive/engine";
import { discover } from "@fox-dive/browser/discover";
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
	document.querySelector("pre").textContent = JSON.stringify(
		products(inspect(null, [], page)),
		null,
		2,
	);
}
document.querySelector("button").onclick = run;
run();
