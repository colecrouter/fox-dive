import { strong } from "@fox-dive/engine/decision";
import type { Input, Row } from "./report.mts";
export type Hit = import("../../packages/engine/types.mts").Evidence;
import { responseSignals, selectedHeaders } from "@fox-dive/browser/headers";
import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { JSDOM, VirtualConsole } from "jsdom";
import { discover } from "@fox-dive/browser/discover";
import { mergePage } from "@fox-dive/engine/rules";
import { inspect, type Qualification } from "@fox-dive/engine";

export const digest = (x: unknown) => createHash("sha256").update(JSON.stringify(x)).digest("hex");

/** Identify the observed input independently of its label. Changing a label must not silently create a fresh case. */
export function signature({
	id,
	documentUrl,
	html,
	js,
	requests = [],
	responseHeaders,
	serverTiming,
}: Input) {
	return digest([
		id,
		html?.trim(),
		js,
		requests.map((r) => [r.name, r.initiatorType]),
		...(responseHeaders ? [{ responseHeaders }] : []),
		...(serverTiming ? [serverTiming] : []),
		...(documentUrl ? [{ documentUrl }] : []),
	]);
}

type Scanner = Awaited<ReturnType<typeof import("@fox-dive/parser").engine>>;
type Rules = Parameters<typeof mergePage>[2];

export function analyzeScript(js: string, scan?: Scanner) {
	const files: { code: string; error?: string }[] = [{ code: js }];
	const qualifications: Qualification[] = [];
	const hits = inspect(scan, files, {}, qualifications);
	assert(!files[0].error, files[0].error);
	return { hits, qualifications };
}

// mergePage mutates existing observations. Replays must start with pristine
// script evidence, including secondary findings that affect prerequisites.
export function replay(signals: Record<string, unknown>, rules: Rules, scripts: Hit[] = []) {
	const hits = structuredClone(scripts);
	mergePage(hits, signals, rules);
	return hits;
}

export function omissions(
	name: string,
	signals: Record<string, unknown>,
	rules: Rules,
	scripts: Hit[] = [],
) {
	return Object.keys(signals)
		.filter((key) => signals[key] === true)
		.map((key) => {
			const hits = replay({ ...signals, [key]: false }, rules, scripts);
			const decision = hits.find((h) => h.name === name)?.decision ?? null;
			return { key, decision, matched: strong(decision ?? undefined) };
		});
}

/**
 * Replay one labeled input. A bundle goes through the parser and engine.
 * HTML uses an inert document with only the observations supplied by the case.
 * The timer covers detection and excludes fixture setup and attribution replays.
 */
export function score(
	input: Input,
	compiled: ReturnType<typeof import("../catalog/compile.mts").compile>,
	scan?: Scanner,
) {
	const { id, pattern, expected, source, html, js, serverTiming, requests = [] } = input;
	assert(
		typeof expected === "boolean" &&
			typeof pattern === "string" &&
			pattern.trim() &&
			typeof source === "string" &&
			source.trim(),
		"Missing label, pattern or source",
	);
	assert(
		(typeof html === "string") !== (typeof js === "string"),
		"Supply exactly one of html and js",
	);
	assert(
		Array.isArray(requests) &&
			requests.every((r) => typeof r.name === "string" && typeof r.initiatorType === "string") &&
			(!js || !requests.length),
		"Invalid resource observations",
	);

	const { plan, rules, technologies } = compiled;
	const name = Object.keys(technologies).find((k) => technologies[k].id === id);
	assert(name, "Unknown technology " + id);
	let documentSignals: string[] = [],
		timingSignals: string[] = [];
	let hits: Hit[] = [],
		signals: Record<string, unknown> = {},
		coverage = {},
		ms;

	let qualifications: Qualification[] | undefined;
	if (js !== undefined) {
		const start = performance.now();
		({ hits, qualifications } = analyzeScript(js, scan));
		ms = performance.now() - start;
	} else {
		// The markup cohort never executes or downloads scripts. Timing entries are supplied data.
		const { window } = new JSDOM(html, {
			url: input.documentUrl ?? "https://fixture.invalid/",
			virtualConsole: new VirtualConsole(),
		});
		try {
			const start = performance.now();
			({ page: signals, coverage } = discover(plan, window.document, window.location, {
				getEntriesByType: (type) =>
					type === "resource"
						? requests
						: type === "navigation" && serverTiming
							? [{ serverTiming: serverTiming.map((name) => ({ name })) }]
							: [],
			}));
			if (input.responseHeaders)
				Object.assign(signals, responseSignals(plan, selectedHeaders(input.responseHeaders)));
			mergePage(hits, signals, rules);
			ms = performance.now() - start;

			// Attribute shared CDN keys independently. Synthetic observations must
			// never be counted as evidence collected from the document itself.
			documentSignals = Object.keys(
				requests.length || serverTiming || input.responseHeaders
					? discover(plan, window.document, window.location, { getEntriesByType: () => [] }).page
					: signals,
			);
			if (requests.length)
				timingSignals = Object.keys(
					discover(plan, window.document.implementation.createHTMLDocument(), window.location, {
						getEntriesByType: (type) => (type === "resource" ? requests : []),
					}).page,
				);
		} finally {
			window.close();
		}
	}

	// Environment names one primary input. Keep separate signal lists because
	// the same HTML case can also supply requests, headers and server timings.
	return finding(
		{
			id,
			pattern,
			expected,
			source,
			signature: signature(input),
			qualifications,
			targetName: js !== undefined ? name : undefined,
			without: js === undefined ? omissions(name, signals, rules) : undefined,
			environment:
				js !== undefined
					? "bundle"
					: input.responseHeaders
						? "response headers"
						: serverTiming
							? "server timing"
							: requests.length
								? "resource timing"
								: "markup",
			responseHeaderSignals: (plan.responseHeaders ?? [])
				.filter((c) => signals[c.key])
				.map((c) => c.key),
			serverTimingSignals: (plan.serverTiming ?? [])
				.filter((c) => signals[c.key])
				.map((c) => c.key),
			documentSignals,
			timingSignals,
		},
		name,
		hits,
		signals,
		coverage,
		ms,
	);
}

export function outcome(name: string, hits: Hit[]) {
	const target = hits.find((h) => h.name === name);
	return {
		decision: target?.decision ?? null,
		observations: target?.observations ?? [],
		matched: strong(target?.decision),
		decisions: hits.map((h) => ({ name: h.name, ...h.decision })),
	};
}

/**
 * Compare the target alone against its label. Other technologies may genuinely
 * coexist on a page. Keep those findings for review without scoring them as
 * collisions. An issue is a starting point for investigating the case.
 */
export function finding<T extends { expected: boolean }>(
	input: T,
	name: string,
	hits: Hit[],
	signals: Record<string, unknown>,
	coverage: { css?: { unreadable?: number; truncated?: boolean } },
	ms: number | null,
) {
	const { expected } = input;
	const result = outcome(name, hits);
	const { matched, decision } = result;
	const issue =
		expected === matched
			? null
			: matched
				? "collision"
				: decision
					? "weak evidence"
					: coverage.css?.unreadable || coverage.css?.truncated
						? "partial collection"
						: "unmatched";
	return {
		...input,
		coverage,
		...result,
		issue,
		signals: Object.keys(signals).filter((k) => signals[k]),
		other: hits.filter((h) => h.name !== name).map((h) => h.name),
		ms,
	};
}

/**
 * Recall and false positives include Probable and Confirmed matches.
 * lower95 is the Wilson lower bound for precision among Confirmed matches
 * alone. With no confirmed cases there is no estimate.
 */
export function summary(rows: Pick<Row, "matched" | "expected" | "decision">[]) {
	const positives = rows.filter((x) => x.expected);
	const hits = positives.filter((x) => x.matched).length;
	const confirmed = rows.filter((row) => {
		const d = row.decision;
		return d?.scope === "technology" && d.confidence === "confirmed";
	});
	const n = confirmed.length;
	const wrong = confirmed.filter((x) => !x.expected).length;
	const p = n ? 1 - wrong / n : 0,
		z = 1.96;
	return {
		hits,
		positives: positives.length,
		recall: positives.length ? hits / positives.length : null,
		negatives: rows.length - positives.length,
		falsePositives: rows.filter((x) => !x.expected && x.matched).length,
		confirmed: n,
		wrongConfirmed: wrong,
		lower95: n
			? (p + (z * z) / (2 * n) - z * Math.sqrt((p * (1 - p) + (z * z) / (4 * n)) / n)) /
				(1 + (z * z) / n)
			: null,
	};
}
