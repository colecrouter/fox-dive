import type { Qualification } from "./decision.mts";

export type Observation =
	| ({ type: "fingerprint"; reference?: string; runtime: boolean } & Pick<
			Qualification,
			"base" | "expanded" | "qualified"
	  >)
	| { type: "structural"; reason: string }
	| { type: "page"; key: string; specificity: string; reason: string }
	| { type: "combination"; allOf: string[]; specificity: string }
	| { type: "implied"; by: string; target: string }
	| { type: "declaration"; channel: string; input: number; package: string }
	| { type: "component"; name: string }
	| { type: "shared"; scope: "runtime" | "family" };

export function explain(observations: Observation[]) {
	const reasons: string[] = [];
	for (const o of observations) {
		switch (o.type) {
			case "fingerprint":
				if (o.reference) reasons.push("Reference package: " + o.reference + ".");
				if (o.base.matched)
					reasons.push(
						o.base.matched +
							" distinct " +
							(o.runtime ? "runtime" : "base") +
							" fingerprints (threshold " +
							o.base.required +
							").",
					);
				if (o.expanded?.matched)
					reasons.push(
						o.expanded.matched +
							" expanded fingerprints (threshold " +
							o.expanded.required +
							", may overlap base).",
					);
				break;
			case "structural":
			case "page":
				reasons.push(o.reason);
				break;
			case "combination":
				break; // Constituent checks already supply the display text.
			case "implied":
				reasons.push(o.by + " implies " + o.target + ".");
				break;
			case "component":
				reasons.push("Component: " + o.name + ".");
				break;
			case "declaration":
				reasons.push(
					o.channel +
						" input " +
						o.input +
						" references " +
						o.package +
						". This does not establish execution.",
				);
				break;
			case "shared":
				reasons.push(
					o.scope === "runtime"
						? "This identifies an underlying dependency. Multiple packages can ship it."
						: "Related distributions share this code. The exact package is unresolved.",
				);
				break;
		}
	}
	return reasons;
}
