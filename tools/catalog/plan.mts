import assert from "node:assert/strict";
import { JSDOM } from "jsdom";
import type { Check, Entry, Plan } from "@fox-dive/technologies";
import { presenceFields, responseFields } from "@fox-dive/browser/headers";

export const specificities = ["supporting", "distinctive", "identifying"];
const checkFields = new Set([
	"key",
	"specificity",
	"reason",
	"selector",
	"hosts",
	"documentSubdomain",
	"probe",
	"runtime",
	"responseHeader",
	"navigationProtocol",
	"serverTiming",
	"sameOriginImages",
	"contains",
	"timingSuffixes",
	"scriptSuffixes",
	"scriptQuery",
	"tag",
	"path",
	"prefix",
	"customPropertyPrefix",
	"cssPatterns",
	"minimum",
	"initiator",
	"package",
	"distributions",
	"assets",
	"files",
]);

/**
 * Index checks by how the browser encounters evidence. For example, a script
 * URL can look up just its host's checks instead of scanning every detector.
 * The plan contains data only so it can cross the extension's injection boundary.
 */
export function acquisitionPlan(entries: Entry[]): Plan {
	const plan: Plan = { selectors: {}, hosts: Object.create(null), paths: [] };
	const bindings = new Map<string, string>();
	const signatures = new Map<string, string>();
	const { window } = new JSDOM();

	try {
		for (const { id, checks, combinations } of entries) {
			const local = new Set<string>();
			for (const check of checks) {
				validateCheck(id, check, local);

				// A shared probe can feed several rules. Register the collection work
				// once, and reject any second meaning for the same page key.
				const { key, probe, runtime } = check;
				if (probe?.importScopes)
					assert(probe.importScripts, id + " scoped imports require reviewed script paths");
				if (probe?.importScripts) {
					// A bare import may point to an unrelated historical package.
					// Restrict these maps to the entry's reviewed versioned client files.
					assert(
						probe.importMap &&
							probe.importScripts.length &&
							probe.importScripts.every((k) => {
								const script = checks.find((c) => c.key === k);
								if (!script?.hosts?.length || script.tag !== "script" || !script.path) return false;
								const path = script.path;
								return script.hosts.every((host) => {
									const root =
										host === "unpkg.com" ? "/" : host === "cdn.jsdelivr.net" ? "/npm/" : null;
									if (!root) return false;
									const prefix = root + probe.importMap + "@{version}/";
									return (
										path.startsWith(prefix) && /^[^{}]+\.m?js$/.test(path.slice(prefix.length))
									);
								});
							}),
						id + " import map requires exact versioned script paths from this entry",
					);
				}
				if (probe?.comment?.payload)
					assert(
						probe.comment.nestedSiblings && probe.comment.payload === "name:index:key",
						id + " invalid sibling payload",
					);
				if (probe?.comment?.nestedSiblings)
					assert(probe.comment.paired && probe.comment.end, id + " nested comments require a pair");

				const binding = JSON.stringify({ probe, runtime });
				if (bindings.has(key)) {
					assert(probe && bindings.get(key) === binding, id + " duplicate signal " + key);
					continue;
				}
				bindings.set(key, binding);

				if (probe) (plan.probes ??= []).push({ key, probe });
				if (runtime) (plan.runtime ??= []).push({ key, runtime });
				if (probe || runtime) continue;

				indexCheck(plan, signatures, window.document, id, check);
				// Page booleans have no root identity. A widget may supply an independent
				// fingerprint, but must never complete a combination from another root.
				if (
					(check.customPropertyPrefix || check.cssPatterns) &&
					check.specificity !== "supporting" &&
					!combinations?.some(({ allOf }) => allOf.includes(key))
				)
					(plan.shadowCSS ??= []).push(key);
			}
		}
		// A structured clone cannot preserve sharing after the catalog has been
		// serialized as JSON. Send identical CDN allowlists only once. A package
		// unique to one provider must remain local to that provider.
		const providers = Object.values(plan.cdns ?? {});
		if (providers.length > 1) {
			for (const [name, assets] of Object.entries(providers[0].packages)) {
				if (!providers.every((p) => JSON.stringify(p.packages[name]) === JSON.stringify(assets)))
					continue;
				(plan.sharedPackages ??= Object.create(null))[name] = assets;
				for (const provider of providers) delete provider.packages[name];
			}
		}
		return plan;
	} finally {
		window.close();
	}
}

/** Probe and runtime together can describe two ways to observe the same signal. */
function validateCheck(id: string, check: Check, local: Set<string>) {
	const { key, specificity } = check;

	assert(
		Object.keys(check).every((k) => checkFields.has(k)),
		id + " unknown check field",
	);
	assert(
		typeof key === "string" &&
			/^[a-z][a-zA-Z0-9]*$/.test(key) &&
			!(key in Object.prototype) &&
			!local.has(key),
		id + " invalid key",
	);
	local.add(key);

	assert(typeof check.reason === "string" && check.reason.trim(), id + " invalid reason");
	assert(
		check.responseHeader || check.navigationProtocol || check.serverTiming
			? specificity === undefined
			: specificities.includes(specificity!),
		id + " invalid specificity",
	);
	if (Object.hasOwn(check, "scriptSuffixes")) {
		assert(
			Object.keys(check).every((k) =>
				["key", "specificity", "reason", "scriptSuffixes", "scriptQuery"].includes(k),
			),
			id + " script suffixes require a standalone check",
		);
		assert(specificity !== "identifying", id + " invalid script suffix specificity");
		if (Object.hasOwn(check, "scriptQuery")) {
			const query = check.scriptQuery;
			assert(
				query && typeof query === "object" && !Array.isArray(query),
				id + " invalid script query",
			);
			const pairs = Object.entries(query);
			assert(
				pairs.length >= 1 &&
					pairs.length <= 4 &&
					pairs.every(
						([name, value]) =>
							/^[A-Za-z][A-Za-z0-9._-]{0,63}$/.test(name) &&
							typeof value === "string" &&
							/^[A-Za-z0-9._-]{1,128}$/.test(value),
					),
				id + " invalid script query",
			);
		}
		assert(Array.isArray(check.scriptSuffixes), id + " invalid script suffix list");
		return;
	}

	assert(!Object.hasOwn(check, "scriptQuery"), id + " script query requires suffixes");
	if (Object.hasOwn(check, "timingSuffixes")) {
		assert(
			check.contains &&
				check.initiator === "script" &&
				Array.isArray(check.timingSuffixes) &&
				!Object.hasOwn(check, "sameOriginImages"),
			id + " timing suffixes require a script-initiated path check",
		);
	}
	assert(
		[
			check.package,
			check.selector,
			check.hosts,
			check.documentSubdomain,
			check.contains,
			check.probe || check.runtime,
			check.customPropertyPrefix,
			check.cssPatterns,
			check.responseHeader,
			check.navigationProtocol,
			check.serverTiming,
		].filter(Boolean).length === 1,
		id + " expected one source",
	);

	assert(
		check.sameOriginImages === undefined ||
			(check.sameOriginImages === true && check.contains && specificity === "supporting"),
		id + " images require a weak path check",
	);
	assert(
		check.hosts || (!check.tag && !check.path && !check.prefix),
		id + " host filter without hosts",
	);
	assert(
		!check.initiator ||
			check.timingSuffixes ||
			check.tag === "request" ||
			(check.tag === "script" && check.initiator === "script") ||
			(check.tag === "stylesheet" && check.initiator === "link"),
		id + " invalid timing initiator",
	);
	assert(
		check.minimum === undefined || check.customPropertyPrefix || check.cssPatterns,
		id + " minimum needs CSS",
	);
}

/** Different keys must not give two detectors credit for an identical observation. */
function claim(signatures: Map<string, string>, id: string, parts: unknown[], message?: string) {
	const signature = JSON.stringify(parts);
	const previous = signatures.get(signature);
	assert(previous === undefined, id + " " + (message ?? "duplicates " + previous));
	signatures.set(signature, id);
}

// The development and production plans repeat most selectors. Parse each once.
const parsedSelectors = new Set<string>();

function indexCheck(
	plan: Plan,
	signatures: Map<string, string>,
	document: Document,
	id: string,
	check: Check,
) {
	const { key, package: pkg, responseHeader, serverTiming, cssPatterns } = check;
	assert(
		pkg || !(check.assets || check.distributions || check.files),
		id + " package options require package",
	);

	if (check.documentSubdomain) {
		const domain = check.documentSubdomain;
		assert(
			/^(?:[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?\.)+[a-z]+$/.test(
				domain.replace(/^\{label\}\./, ""),
			),
			id + " invalid document domain",
		);
		claim(signatures, id, ["documentSubdomain", domain]);
		(plan.documentSubdomains ??= Object.create(null))[domain] = key;
		return;
	}
	if (responseHeader) return indexHeader(plan, signatures, id, key, responseHeader);
	if (check.navigationProtocol !== undefined) {
		const protocol = check.navigationProtocol;
		assert(
			["http/1.0", "http/1.1", "h2", "h3"].includes(protocol),
			id + " invalid navigation protocol",
		);
		claim(signatures, id, ["navigationProtocol", protocol], "duplicate navigation protocol");
		(plan.navigationProtocols ??= []).push({ key, protocol });
		return;
	}
	if (serverTiming) return indexTiming(plan, signatures, id, key, serverTiming);
	if (check.scriptSuffixes)
		return indexScriptSuffixes(plan, id, key, check.scriptSuffixes, check.scriptQuery);
	if (pkg) return indexPackage(plan, id, check, pkg);
	if (cssPatterns) return indexPatterns(plan, signatures, id, check, cssPatterns);

	const {
		minimum,
		customPropertyPrefix,
		selector,
		contains,
		sameOriginImages,
		hosts,
		tag,
		path,
		prefix,
		initiator,
	} = check;

	if (customPropertyPrefix) {
		assert(
			/^--[a-zA-Z0-9_-]+$/.test(customPropertyPrefix) &&
				(minimum === undefined || (Number.isInteger(minimum) && minimum > 0)),
		);
		(plan.css ??= []).push({ key, customPropertyPrefix, minimum: minimum ?? 1 });
	}

	if (selector) {
		assert(typeof selector === "string" && selector.length <= 256);
		// Parse once on an empty document. A syntax error should fail the build
		// before a broken selector can interrupt collection on every page.
		if (!parsedSelectors.has(selector)) {
			try {
				document.querySelector(selector);
			} catch (cause) {
				throw new Error(`${id} invalid selector for ${key}: ${selector}`, { cause });
			}
			parsedSelectors.add(selector);
		}
		plan.selectors[key] = selector;
	}

	if (contains) {
		assert(typeof contains === "string" && contains.startsWith("/") && contains.length > 1);
		plan.paths.push({ key, contains });
		if (check.timingSuffixes) indexTimingSuffixes(plan, id, key, contains, check.timingSuffixes);
		if (sameOriginImages) (plan.imagePaths ??= []).push({ key, prefix: contains });
	}

	if (hosts) {
		assert(!Array.isArray(initiator) || initiator.length > 0, id + " empty initiators");
		assert(
			Array.isArray(hosts) &&
				hosts.length &&
				["script", "stylesheet", "resource", "request"].includes(tag!),
		);
		assert(
			!(path && prefix) && (!path || path.startsWith("/")) && (!prefix || prefix.startsWith("/")),
		);
		// Only fixed tokens are allowed. Each path segment may contain one token that
		// consumes a single value, leaving the rest of the path literal.
		for (const segment of (path ?? prefix ?? "").split("/")) {
			assert(
				/^[^{}]*(?:\{(?:digits|version|hex24|hex32)\}[^{}]*)?$/.test(segment),
				id + " invalid path token",
			);
		}
		for (const host of hosts) {
			const numbered = tag === "request" && /^[a-z-]*\{digits\}\./.test(host);
			const paired = tag === "request" && host.startsWith("{label}.{label}.");
			const literal = paired
				? host.slice("{label}.{label}.".length)
				: numbered
					? host.replace("{digits}", "0")
					: host;
			assert(/^[a-z0-9.-]+\.[a-z]+$/.test(literal), id + " invalid host");
			if (tag !== "request") {
				assert(!Array.isArray(initiator));
				(plan.hosts[host] ??= []).push({ key, tag, path, prefix, initiator });
				claim(signatures, id, [host, tag, path, prefix]);
			}
		}

		// A declaration still claims its timing signature, but only standalone
		// requests need a second host list in the serialized plan.
		if (tag === "request" || initiator) {
			for (const kind of Array.isArray(initiator) ? initiator : [initiator]) {
				assert(
					kind === undefined || (typeof kind === "string" && kind.length),
					id + " invalid initiator",
				);
				for (const host of hosts) claim(signatures, id, [host, "request", path, prefix, kind]);
				if (tag === "request")
					(plan.requests ??= []).push({ key, hosts, path, prefix, initiator: kind });
			}
		}
		return;
	}

	claim(signatures, id, [
		selector ?? contains ?? customPropertyPrefix,
		tag,
		path,
		prefix,
		contains ? undefined : initiator,
		minimum,
	]);
}

/** A timing opt-in can only narrow an existing resource path. Keep the
 * browser plan literal and never compile catalogue text into a regex. */
function indexTimingSuffixes(
	plan: Plan,
	id: string,
	key: string,
	contains: string,
	suffixes: string[],
) {
	assert(
		suffixes.length > 0 && suffixes.length <= 8 && new Set(suffixes).size === suffixes.length,
		id + " invalid timing suffix list",
	);
	for (const suffix of suffixes) {
		assert(
			typeof suffix === "string" &&
				suffix.length <= 512 &&
				/^(?:\/[A-Za-z0-9_-][A-Za-z0-9._-]*){2,}\/[A-Za-z_][A-Za-z0-9_-]*-(?:\{hex16\}|\{hash13\}|(?:\{component\}-)?\{hash8\})\.js$/.test(
					suffix,
				),
			id + " invalid timing suffix",
		);
		const prefix = suffix.slice(0, suffix.indexOf("{"));
		assert(prefix.startsWith(contains), id + " timing suffix outside declared path");
		const format = suffix.slice(prefix.length + 1, suffix.indexOf("}"));
		assert(
			format === "hex16" || format === "hash13" || format === "hash8" || format === "component",
		);
		const checks = (plan.timingSuffixes ??= []);
		assert(
			!checks.some(
				(c) => c.key !== key && (c.prefix.endsWith(prefix) || prefix.endsWith(c.prefix)),
			),
			id + " overlapping timing suffix",
		);
		checks.push({ key, prefix, format });
	}
}

function indexScriptSuffixes(
	plan: Plan,
	id: string,
	key: string,
	suffixes: string[],
	scriptQuery?: Check["scriptQuery"],
) {
	const query = scriptQuery && Object.entries(scriptQuery);
	const pattern = query
		? /^(?:\/[A-Za-z0-9_-][A-Za-z0-9._-]*)+$/
		: /^(?:\/[A-Za-z0-9_-][A-Za-z0-9._-]*){2,}\/[A-Za-z0-9_-][A-Za-z0-9._-]*\.m?js$/;
	assert(
		suffixes.length > 0 && suffixes.length <= 16 && new Set(suffixes).size === suffixes.length,
		id + " invalid script suffix list",
	);
	const index: NonNullable<Plan["scriptSuffixes"]> = (plan.scriptSuffixes ??= Object.create(null));
	for (const suffix of suffixes) {
		assert(
			typeof suffix === "string" && suffix.length <= 512 && pattern.test(suffix),
			id + " invalid script suffix",
		);
		const candidates = (index[suffix.slice(suffix.lastIndexOf("/") + 1)] ??= []);
		// Each suffix begins with a slash, so an overlap must align on a segment boundary.
		const owner = candidates.find(
			(candidate) =>
				candidate.key !== key &&
				(suffix.endsWith(candidate.suffix) || candidate.suffix.endsWith(suffix)),
		);
		assert(!owner, id + " overlapping script suffix with " + owner?.key);
		candidates.push({ key, suffix, query });
	}
}

/** A list of allowed header values is one signal. Reserve each value individually
 * so overlapping lists cannot silently attribute the same response twice. */
function indexHeader(
	plan: Plan,
	signatures: Map<string, string>,
	id: string,
	key: string,
	responseHeader: NonNullable<Check["responseHeader"]>,
) {
	if ("present" in responseHeader) {
		const { present } = responseHeader;
		assert(
			presenceFields.includes(present) && Object.keys(responseHeader).length === 1,
			id + " invalid presence check",
		);
		claim(signatures, id, ["present", present], "duplicate presence check");
		(plan.responseHeaders ??= []).push({ key, present });
		return;
	}

	if ("cacheChain" in responseHeader) {
		const { cacheChain } = responseHeader;
		assert(
			(cacheChain === "fastly" || cacheChain === "github-pages") &&
				Object.keys(responseHeader).length === 1,
			id + " invalid cache chain",
		);
		claim(signatures, id, ["cacheChain", cacheChain], "duplicate cache chain");
		(plan.responseHeaders ??= []).push({ key, cacheChain });
		return;
	}

	const { name, equals, allowVersion, allowModules } = responseHeader;
	if (allowModules !== undefined)
		assert(allowModules === true && name === "server" && allowVersion, id + " invalid module list");
	if (allowVersion !== undefined)
		assert(
			allowVersion === true &&
				(name === "server" || name === "x-powered-by") &&
				typeof equals === "string" &&
				/^[a-z0-9_-]+$/.test(equals),
			id + " invalid versioned product declaration",
		);

	const values = Array.isArray(equals) ? equals : [equals];
	assert(
		responseFields.includes(name) &&
			(!Array.isArray(equals) || (values.length >= 2 && values.length <= 16)),
		id + " invalid response header",
	);
	for (const value of values) {
		assert(
			typeof value === "string" &&
				value.length <= 64 &&
				/^[a-z0-9](?:[a-z0-9./_-]| [a-z0-9])*$/.test(value),
			id + " invalid response header value",
		);
		claim(signatures, id, ["responseHeader", name, value], "duplicate response header");
	}
	(plan.responseHeaders ??= []).push({
		key,
		name,
		equals,
		...(allowVersion && { allowVersion }),
		...(allowModules && { allowModules }),
	});
}

function indexTiming(
	plan: Plan,
	signatures: Map<string, string>,
	id: string,
	key: string,
	serverTiming: string[],
) {
	assert(
		Array.isArray(serverTiming) &&
			(serverTiming.length >= 2 || serverTiming[0] === "cfWorker") &&
			serverTiming.length <= 16 &&
			new Set(serverTiming).size === serverTiming.length &&
			serverTiming.every((name) => typeof name === "string" && /^[A-Za-z0-9_.-]{1,64}$/.test(name)),
		id + " invalid Server-Timing group",
	);

	// Timing metrics can arrive in any order. Compare groups as sets.
	const names = [...serverTiming].sort();
	claim(signatures, id, ["serverTiming", names], "duplicate Server-Timing group");
	(plan.serverTiming ??= []).push({ key, names });
}

/** The collector resolves CDN URLs by host, package name, then asset kind.
 * An optional file list restricts matches within that package. */
function indexPackage(plan: Plan, id: string, check: Check, pkg: string) {
	const { key, distributions, assets, files } = check;
	assert(/^(@[a-z0-9][a-z0-9._-]*\/)?[a-z0-9][a-z0-9._-]*$/.test(pkg), id + " invalid package");
	assert(
		Array.isArray(distributions) && distributions.length && Array.isArray(assets) && assets.length,
		id + " missing CDN options",
	);

	if (files) {
		assert(
			Array.isArray(files) &&
				files.length &&
				files.every((file) => assets.includes(file.endsWith(".css") ? "stylesheet" : "script")),
			id + " file outside enabled CDN asset kinds",
		);
		for (const asset of assets)
			assert(
				files.some((file) =>
					asset === "stylesheet" ? file.endsWith(".css") : /\.m?js$/.test(file),
				),
				id + " CDN asset has no matching files",
			);
	}

	const providers: Record<string, string[]> = {
		jsdelivr: ["cdn.jsdelivr.net", "/npm/"],
		unpkg: ["unpkg.com", "/"],
	};
	const cdns: NonNullable<Plan["cdns"]> = (plan.cdns ??= Object.create(null));
	for (const dist of distributions) {
		assert(Object.hasOwn(providers, dist), id + " unknown CDN");
		const [host, root] = providers[dist];
		const provider = (cdns[host] ??= { root, packages: Object.create(null) });
		const record: Record<string, { key: string; files?: string[] }> = (provider.packages[pkg] ??=
			{});

		for (const asset of assets) {
			assert(
				["script", "stylesheet"].includes(asset) && !record[asset],
				id + " invalid or duplicate CDN asset",
			);
			record[asset] = { key, files };
		}
	}
}

/** Index declarations by selector so each rule in a stylesheet needs one lookup.
 * Each selector counts once toward the minimum, even across multiple sheets. */
function indexPatterns(
	plan: Plan,
	signatures: Map<string, string>,
	id: string,
	check: Check,
	cssPatterns: NonNullable<Check["cssPatterns"]>,
) {
	const { key, minimum } = check;
	assert(
		Array.isArray(cssPatterns) &&
			cssPatterns.length <= 32 &&
			Number.isInteger(minimum) &&
			minimum! >= 3 &&
			minimum! <= cssPatterns.length,
		id + " invalid CSS fingerprint",
	);

	const selectors = new Set<string>();
	for (const pattern of cssPatterns) {
		const { selector, property, value } = pattern;
		assert(
			Object.keys(pattern).length === 3 &&
				typeof selector === "string" &&
				selector.length <= 128 &&
				/^\.[a-zA-Z_][a-zA-Z0-9_-]*(?: ?\.[a-zA-Z_][a-zA-Z0-9_-]*)*$/.test(selector) &&
				!selectors.has(selector) &&
				typeof property === "string" &&
				property.length <= 64 &&
				/^[a-z][a-z0-9-]*$/.test(property) &&
				typeof value === "string" &&
				value.length <= 128 &&
				value.trim() &&
				value.trim() === value,
			id + " invalid CSS pattern",
		);
		selectors.add(selector);
		claim(signatures, id, ["css", selector, property, value], "duplicate CSS pattern");

		const index: NonNullable<Plan["cssPatterns"]> = (plan.cssPatterns ??= {});
		(index[selector] ??= []).push({ key, property, value, minimum: minimum! });
	}
}
