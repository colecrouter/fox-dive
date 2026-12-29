import { strong } from "@fox-dive/engine/decision";
import type { Input } from "./report.mts";
export type Hit = import("../../packages/engine/types.mts").Evidence;
import { responseSignals, selectedHeaders } from "@fox-dive/browser/headers";
import assert from "node:assert/strict";
import { JSDOM, VirtualConsole } from "jsdom";
import { discover } from "@fox-dive/browser/discover";
import { mergePage } from "@fox-dive/engine/rules";
import { inspect, type Qualification } from "@fox-dive/engine";

import { digest } from "./summary.mts";
import { channelEvidence } from "./research.mts";
export { digest, summary } from "./summary.mts";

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

// Empty static fixtures have the same inert tree. Keep selectors that match
// the skeleton (html, body, :root, etc.). Never cache a document or its signals.
type Plan = Parameters<typeof discover>[0];
const emptySelectors = {
	live: new WeakMap<Plan["selectors"], Plan["selectors"]>(),
	detached: new WeakMap<Plan["selectors"], Plan["selectors"]>(),
};
function emptyPlan(plan: Plan, doc: Document): Plan {
	const cache = doc.defaultView ? emptySelectors.live : emptySelectors.detached;
	let selectors = cache.get(plan.selectors);
	if (!selectors) {
		selectors = Object.fromEntries(
			Object.entries(plan.selectors).filter(([, selector]) => doc.querySelector(selector)),
		);
		cache.set(plan.selectors, selectors);
	}
	return { ...plan, selectors };
}

// JSDOM caches parsed selectors per document. The whole catalog evicts
// itself on each pass, so query small groups on identical inert copies.
// Only discard definite misses. Discovery checks every candidate again
// against the fresh fixture, including its script eligibility rules.
export class ReplayDocument {
	#copies: JSDOM[] = [];
	candidates(plan: Plan, html: string): Plan {
		const entries = Object.entries(plan.selectors);
		const matches: typeof entries = [];
		const size = 96;
		for (let i = 0; i < entries.length; i += size) {
			const { window } = (this.#copies[i / size] ??= new JSDOM("", {
				url: "https://fixture.invalid/",
				virtualConsole: new VirtualConsole(),
			}));
			const doc = window.document;
			const proto = window.Document.prototype;
			Reflect.apply(proto.open, doc, []);
			proto.write.call(doc, html);
			proto.close.call(doc);
			for (const entry of entries.slice(i, i + size))
				if (proto.querySelector.call(doc, entry[1])) matches.push(entry);
		}
		return { ...plan, selectors: Object.fromEntries(matches) };
	}
	[Symbol.dispose]() {
		for (const copy of this.#copies) copy.window.close();
	}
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
	batch?: ReplayDocument,
	evidence?: import("./markup.mts").MarkupEvidence,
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
	assert(js === undefined || js.trim(), "Empty JavaScript input");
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
	} else if (evidence) {
		const start = performance.now();
		signals = evidence.page;
		coverage = evidence.coverage;
		documentSignals = Object.keys(signals);
		if (input.responseHeaders)
			Object.assign(signals, responseSignals(plan, selectedHeaders(input.responseHeaders)));
		mergePage(hits, signals, rules);
		ms = evidence.ms + performance.now() - start;
	} else {
		// The markup cohort never executes or downloads scripts. Timing entries are supplied data.
		const { window } = new JSDOM(html, {
			url: input.documentUrl ?? "https://fixture.invalid/",
			virtualConsole: new VirtualConsole(),
		});
		try {
			const start = performance.now();
			// Custom URLs can change selector results (for example :target).
			const pagePlan =
				input.documentUrl !== undefined
					? plan
					: html === ""
						? emptyPlan(plan, window.document)
						: (batch?.candidates(plan, html!) ?? plan);
			({ page: signals, coverage } = discover(pagePlan, window.document, window.location, {
				getEntriesByType: (type) =>
					type === "resource"
						? requests
						: type === "navigation" && serverTiming
							? [{ serverTiming: serverTiming.map((name) => ({ name })) }]
							: [],
			}));
			// Headers are merged separately, so capture the unmodified page first.
			if (!requests.length && !serverTiming) documentSignals = Object.keys(signals);
			if (input.responseHeaders)
				Object.assign(signals, responseSignals(plan, selectedHeaders(input.responseHeaders)));
			mergePage(hits, signals, rules);
			ms = performance.now() - start;

			// Attribute shared CDN keys independently. Synthetic observations must
			// never be counted as evidence collected from the document itself.
			if (requests.length || serverTiming)
				documentSignals = Object.keys(
					discover(pagePlan, window.document, window.location, { getEntriesByType: () => [] }).page,
				);
			if (requests.length) {
				const detached = window.document.implementation.createHTMLDocument();
				timingSignals = Object.keys(
					discover(emptyPlan(plan, detached), detached, window.location, {
						getEntriesByType: (type) => (type === "resource" ? requests : []),
					}).page,
				);
			}
		} finally {
			window.close();
		}
	}

	// Environment names one primary input. Keep separate signal lists because
	// the same HTML case can also supply requests, headers and server timings.
	const row = finding(
		{
			id,
			pattern,
			expected,
			source,
			signature: signature(input),
			requestCount: requests.length,
			serverTimingCount: serverTiming?.length ?? 0,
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
	return { ...row, ...channelEvidence(row, technologies[name].observability.page) };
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
	coverage: ReturnType<typeof discover>["coverage"],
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
					: coverage.css?.unreadable || coverage.css?.truncated || coverage.css?.skippedImports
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
