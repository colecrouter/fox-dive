import assert from "node:assert/strict";
import type { Entry, Rule, Technology } from "../../packages/technologies/types.mts";
import { acquisitionPlan, specificities } from "./plan.mts";
import { layers, functions, channelsFor } from "./taxonomy.mts";

const relations = ["requires", "implies", "excludes"] as const;
const fields = new Set([
	"id",
	"name",
	"status",
	"statusReason",
	"layers",
	"functions",
	"library",
	"javascript",
	"integratesWith",
	"package",
	"label",
	"componentOf",
	"productRuntimes",
	"fingerprintLevel",
	"structuralReason",
	"description",
	"website",
	"icon",
	"kind",
	"review",
	"combinations",
	"checks",
	...relations,
]);

/**
 * Turn the caller's selection of detector entries into the runtime catalogue.
 *
 * For example, a DOM check becomes a selector in the acquisition plan. When
 * discover() finds it, it sets page[key] to true. mergePage() uses that same
 * key in a scoring rule to look up the strength and explanation. The UI uses
 * the resulting technology name to look up its metadata.
 *
 * Build and evaluation share this path. Keep iteration order stable because
 * the build hashes the serialized result to identify a catalogue revision.
 */
export function compile(entries: Entry[]) {
	const { byId, technologies } = indexTechnologies(entries);
	const plan = acquisitionPlan(entries);

	// References can point forward or to technologies with only bundle evidence.
	validateRelationships(byId);
	const rules = entries
		.filter((entry) => entry.checks.length)
		.map((entry) => scoringRule(entry, byId));

	return {
		plan,
		rules,
		technologies,
		layers,
		functions: [...new Set(entries.flatMap((entry) => entry.functions))].sort(),
	};
}

/** Declarations refer to stable IDs. Page and bundle findings share a name-based lookup. */
function indexTechnologies(entries: Entry[]) {
	const byId = new Map<string, Entry>();
	const names = new Set<string>();
	const technologies: Record<string, Technology> = Object.create(null);

	for (const entry of entries) {
		const { id, name, website, icon, description, checks } = entry;
		assert(
			Object.keys(entry).every((k) => fields.has(k)),
			id + " unknown field",
		);
		assert(
			typeof id === "string" && /^[a-z][a-z0-9-]*$/.test(id) && !byId.has(id),
			id + " invalid or duplicate id",
		);
		assert(
			typeof name === "string" &&
				!(name in Object.prototype) &&
				name.trim() &&
				!names.has(name.toLowerCase()),
			id + " duplicate or empty name",
		);
		assert(entry.library === undefined || entry.library === true, id + " invalid library marker");

		for (const [key, allowed] of [
			["layers", layers],
			["functions", functions],
		] as const) {
			const values = entry[key];
			assert(
				Array.isArray(values) &&
					values.length &&
					new Set(values).size === values.length &&
					values.every((value) => allowed.includes(value)),
				id + " invalid " + key,
			);
		}

		assert(!website || new URL(website).protocol === "https:", id + " invalid website");
		assert(!icon || /^[a-z0-9-]+\.(svg|png)$/.test(icon), id + " invalid icon");
		assert(!description || typeof description === "string");
		assert(entry.kind === undefined || entry.kind === "implementation");
		assert(entry.review === undefined || entry.review === true);

		assert(
			Array.isArray(checks) && (checks.length || entry.package || entry.structuralReason),
			id + " missing checks",
		);
		assert(checks.length || entry.combinations === undefined, id + " combinations require checks");

		byId.set(id, entry);
		names.add(name.toLowerCase());
		technologies[name] = {
			id,
			layers: entry.layers,
			functions: entry.functions,
			...(entry.library && { library: true }),
			relationships: Object.fromEntries(
				([...relations, "integratesWith", "componentOf"] as const)
					.filter((k) => entry[k])
					.map((k) => [k, [entry[k]!].flat()]),
			),
			observability: {
				page: Object.fromEntries(checks.map((c) => [c.key, channelsFor(c)])),
				javascript: entry.javascript ?? [],
			},
			website,
			description,
			icon,
			label: entry.label,
			productRuntimes: entry.productRuntimes,
			fingerprintLevel: entry.fingerprintLevel,
			package: entry.package,
			structuralReason: entry.structuralReason,
		};
	}
	return { byId, technologies };
}

function validateRelationships(byId: ReadonlyMap<string, Entry>) {
	const owners = new Set<string>();
	for (const entry of byId.values()) {
		for (const relation of [...relations, "integratesWith"] as const)
			for (const target of entry[relation] ?? [])
				assert(
					byId.has(target) && target !== entry.id,
					entry.id + " invalid " + relation + " " + target,
				);

		if (entry.componentOf) {
			const root = byId.get(entry.componentOf);
			assert(
				root && !root.componentOf && !entry.productRuntimes && root.kind === entry.kind,
				entry.id + " invalid product root",
			);
		}

		// A product runtime must resolve to one owner when interpreting bundle hits.
		for (const runtime of Object.keys(entry.productRuntimes ?? {})) {
			assert(!owners.has(runtime), "duplicate product runtime " + runtime);
			owners.add(runtime);
		}
	}

	// Only positive dependencies participate in inference. Mutual exclusions
	// and integrations can legitimately point in both directions.
	const done = new Set<string>();
	const active = new Set<string>();

	function visit(id: string) {
		if (done.has(id)) return;
		assert(!active.has(id), "relationship cycle " + id);

		active.add(id);
		const entry = byId.get(id)!;
		for (const dep of [...(entry.requires ?? []), ...(entry.implies ?? [])]) visit(dep);

		active.delete(id);
		done.add(id);
	}

	for (const id of byId.keys()) visit(id);
}

// Only reviewed provider signatures can stand alone. Score each group once,
// even if several of its metrics describe the same hop.
const deliveryTimings = new Map([
	["cloudflare", "cfCacheStatus,cfEdge,cfOrigin"],
	["amazon-cloudfront", "cdn-downstream-fbl,cdn-pop,cdn-rid"],
]);

/** A rule interprets collected booleans without needing selectors or URLs. */
function scoringRule(entry: Entry, byId: ReadonlyMap<string, Entry>): Rule {
	const { name, checks, kind, review } = entry;
	const rule: Rule = { name, kind, review, signals: {}, reasons: {} };

	// Transport evidence has a fixed strength across the catalogue. Authors
	// choose specificity for other sources when they declare the check.
	for (const check of checks) {
		if (check.serverTiming) {
			const names = check.serverTiming.toSorted().join(",");
			rule.signals[check.key] =
				names === "cfWorker" || names === deliveryTimings.get(entry.id)
					? "distinctive"
					: "supporting";
		} else {
			rule.signals[check.key] =
				check.responseHeader || check.navigationProtocol ? "distinctive" : check.specificity!;
		}
		rule.reasons[check.key] = check.reason;
	}

	// Only a stronger group can promote an existing match. Reordering the
	// same keys cannot create a second independent group.
	if (entry.combinations !== undefined) {
		assert(
			Array.isArray(entry.combinations) && entry.combinations.length,
			entry.id + " invalid combinations",
		);

		const seen = new Set<string>();
		for (const combo of entry.combinations) {
			const { allOf, specificity } = combo;
			assert(
				Object.keys(combo).length === 2 &&
					specificities.includes(specificity!) &&
					Array.isArray(allOf) &&
					allOf.length >= 2 &&
					new Set(allOf).size === allOf.length &&
					allOf.every(
						(key) =>
							typeof key === "string" &&
							(rule.signals[key] === "supporting" ||
								(specificity === "identifying" && rule.signals[key] === "distinctive")),
					),
				entry.id + " invalid combination",
			);

			const signature = [...allOf].sort().join(",");
			assert(!seen.has(signature), entry.id + " duplicate combination");
			seen.add(signature);
		}
		rule.combinations = entry.combinations;
	}

	// Only relationships used during scoring need conversion from IDs to names.
	for (const relation of relations) {
		const targets = entry[relation];
		if (!targets) continue;
		assert(Array.isArray(targets));
		rule[relation] = targets.map((id) => byId.get(id)!.name);
	}

	return rule;
}
