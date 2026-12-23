import assert from "node:assert/strict";
import { join } from "node:path";
import { inspect } from "@fox-dive/engine";
import { rules, technologies } from "@fox-dive/technologies/generated";
import { checked, entryDir } from "./source.mts";

type Signals = Record<string, boolean>;
type Examples = Record<"positive" | "negative", (string | Signals)[]>;
type Fixture<T = string | Signals> = {
	id: string;
	name: string;
	example: T;
	expected: boolean;
	label: string;
};

/** Require both positive and negative examples for every detector with a page rule.
 * The fixture schema checks each side before we split HTML from boolean examples. */
export function detectorFixtures() {
	const markup: Fixture<string>[] = [];
	const signals: Fixture<Signals>[] = [];

	for (const { name } of rules) {
		const { id } = technologies[name];
		const file = join(entryDir(id), "fixtures.json");
		const examples = checked("fixtures", file) as Examples;

		for (const side of ["positive", "negative"] as const) {
			for (const [index, example] of examples[side].entries()) {
				const label = `${id} ${side} #${index + 1}`;
				const target = { id, name, label, expected: side === "positive" };
				if (typeof example === "string") markup.push({ ...target, example });
				else signals.push({ ...target, example });
			}
		}
	}
	return { markup, signals };
}

/** Other technologies may legitimately match the same example. Score only the target. */
export function assertDetection({ id, name, example, expected }: Fixture, signals: Signals) {
	const hits = inspect(null, [], signals);
	assert.equal(
		hits.some((f) => f.id === id && f.name === name),
		expected,
		JSON.stringify({ id, example, hits }),
	);
}
