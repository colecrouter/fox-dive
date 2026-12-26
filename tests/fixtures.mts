import { type Decision, technology } from "@fox-dive/engine/decision";
import type { Finding } from "../packages/engine/types.mts";
import type { inspect } from "@fox-dive/engine";

export type Scanner = NonNullable<Parameters<typeof inspect>[0]>;
export const emptyScan: ReturnType<Scanner> = {
	hits: [],
	shapes: [],
	svelteEffects: false,
	memoHint: false,
	solidReview: false,
	signalCount: 0,
	signals: false,
	parseMs: 0,
	ms: 0,
};

/** Build a complete finding so popup tests only specify the evidence they exercise. */
export function hit(
	id: string,
	name: string,
	decision: Decision = technology("confirmed"),
	file = 0,
): Finding {
	return {
		id,
		name,
		decision,
		files: [file],
		observations: [{ type: "structural", reason: "example" }],
		layers: [],
		functions: [],
		relationships: {},
		signals: [],
		catalogVersion: "test",
	};
}
