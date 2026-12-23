import type { Entry, Plan, Rule, Technology } from "../../packages/technologies/types.mts";
import { presenceFields, responseFields } from "@fox-dive/browser/headers";
import { layers, functions, channelsFor } from "./taxonomy.mts";
import assert from "node:assert/strict";
import { JSDOM } from "jsdom";
const specificities = ["supporting", "distinctive", "identifying"];
const relations = ["requires", "implies", "excludes"] as const;
const checkFields =
	"key specificity reason selector hosts probe runtime responseHeader serverTiming sameOriginImages contains tag path prefix customPropertyPrefix cssPatterns minimum initiator package distributions assets files".split(
		" ",
	);
const fields =
	"id name status statusReason layers functions library javascript integratesWith package label componentOf productRuntimes structuralReason description website icon kind review combinations checks"
		.split(" ")
		.concat(relations);
/** Validate cross-entry constraints and build the acquisition plan and scoring rules in the same pass. The caller selects the lifecycle subset before compilation. */
export function compile(entries: Entry[]) {
	const byId = new Map(),
		names = new Set(),
		keys = new Map(),
		signatures = new Map();
	const plan: Plan = { selectors: {}, hosts: Object.create(null), paths: [] };
	const technologies: Record<string, Technology> = Object.create(null);
	const dom = new JSDOM();
	try {
		for (const d of entries) {
			const { id, name, website, icon, description, checks } = d;
			assert(
				Object.keys(d).every((k) => fields.includes(k)),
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
			assert(d.library === undefined || d.library === true, id + " invalid library marker");
			for (const [key, allowed] of [
				["layers", layers],
				["functions", functions],
			] as const) {
				const values = d[key];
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
			assert(d.kind === undefined || d.kind === "implementation");
			assert(d.review === undefined || d.review === true);
			byId.set(id, d);
			names.add(name.toLowerCase());
			technologies[name] = {
				id,
				layers: d.layers,
				functions: d.functions,
				...(d.library && { library: true }),
				relationships: Object.fromEntries(
					([...relations, "integratesWith", "componentOf"] as const)
						.filter((k) => d[k])
						.map((k) => [k, [d[k]!].flat()]),
				),
				observability: {
					page: Object.fromEntries(checks.map((c) => [c.key, channelsFor(c)])),
					javascript: d.javascript ?? [],
				},
				website,
				description,
				icon,
				label: d.label,

				productRuntimes: d.productRuntimes,
				package: d.package,
				structuralReason: d.structuralReason,
			};
			assert(
				Array.isArray(checks) && (checks.length || d.package || d.structuralReason),
				id + " missing checks",
			);
			assert(checks.length || d.combinations === undefined, id + " combinations require checks");
			const local = new Set();
			for (const c of checks) {
				const {
					package: pkg,
					distributions,
					assets,
					files,
					key,
					specificity,
					selector,
					hosts,
					contains,
					sameOriginImages,
					probe,
					runtime,
					responseHeader,
					serverTiming,
					customPropertyPrefix,
					cssPatterns,
					minimum,
					initiator,
					tag,
					path,
					prefix,
				} = c;
				assert(
					Object.keys(c).every((k) => checkFields.includes(k)),
					id + " unknown check field",
				);
				assert(
					typeof key === "string" &&
						/^[a-z][a-zA-Z0-9]*$/.test(key) &&
						key &&
						!(key in Object.prototype) &&
						!local.has(key),
					id + " invalid key",
				);
				local.add(key);
				assert(typeof c.reason === "string" && c.reason.trim(), id + " invalid reason");
				assert(
					responseHeader || serverTiming
						? specificity === undefined
						: specificities.includes(specificity!),
					id + " invalid specificity",
				);
				assert(
					[
						pkg,
						selector,
						hosts,
						contains,
						probe || runtime,
						customPropertyPrefix,
						cssPatterns,
						responseHeader,
						serverTiming,
					].filter(Boolean).length === 1,
					id + " expected one source",
				);
				assert(
					sameOriginImages === undefined ||
						(sameOriginImages === true && contains && specificity === "supporting"),
					id + " images require a weak path check",
				);
				assert(hosts || (!tag && !path && !prefix), id + " host filter without hosts");
				assert(!initiator || tag === "request", id + " initiator needs request");
				assert(
					minimum === undefined || customPropertyPrefix || cssPatterns,
					id + " minimum needs CSS",
				);
				// Shared probes can contribute to different findings, never twice to one.
				const binding = JSON.stringify({ probe, runtime });
				if (keys.has(key)) {
					assert(probe && keys.get(key) === binding, id + " duplicate signal " + key);
					continue;
				}
				keys.set(key, binding);
				if (probe) (plan.probes ??= []).push({ key, probe });
				if (runtime) (plan.runtime ??= []).push({ key, runtime });
				if (probe || runtime) continue;
				assert(pkg || !(assets || distributions || files), id + " package options require package");
				if (responseHeader) {
					if ("present" in responseHeader) {
						const { present } = responseHeader;
						assert(
							presenceFields.includes(present) && Object.keys(responseHeader).length === 1,
							id + " invalid presence check",
						);
						const sig = JSON.stringify(["present", present]);
						assert(!signatures.has(sig), id + " duplicate presence check");
						signatures.set(sig, id);
						(plan.responseHeaders ??= []).push({ key, present });
						continue;
					}
					if ("cacheChain" in responseHeader) {
						const { cacheChain } = responseHeader;
						assert(
							cacheChain === "fastly" && Object.keys(responseHeader).length === 1,
							id + " invalid cache chain",
						);
						const sig = JSON.stringify(["cacheChain", cacheChain]);
						assert(!signatures.has(sig), id + " duplicate cache chain");
						signatures.set(sig, id);
						(plan.responseHeaders ??= []).push({ key, cacheChain });
						continue;
					}
					const { name, equals, allowVersion, allowModules } = responseHeader;
					if (allowModules !== undefined)
						assert(
							allowModules === true && name === "server" && allowVersion,
							id + " invalid module list",
						);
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
						const sig = JSON.stringify(["responseHeader", name, value]);
						assert(!signatures.has(sig), id + " duplicate response header");
						signatures.set(sig, id);
					}
					(plan.responseHeaders ??= []).push({
						key,
						name,
						equals,
						...(allowVersion && { allowVersion }),
						...(allowModules && { allowModules }),
					});
					continue;
				}
				if (serverTiming) {
					assert(
						Array.isArray(serverTiming) &&
							serverTiming.length >= 2 &&
							serverTiming.length <= 16 &&
							new Set(serverTiming).size === serverTiming.length &&
							serverTiming.every(
								(name) => typeof name === "string" && /^[A-Za-z0-9_.-]{1,64}$/.test(name),
							),
						id + " invalid Server-Timing group",
					);
					const names = [...serverTiming].sort();
					const sig = JSON.stringify(["serverTiming", names]);
					assert(!signatures.has(sig), id + " duplicate Server-Timing group");
					signatures.set(sig, id);
					(plan.serverTiming ??= []).push({ key, names });
					continue;
				}
				if (pkg) {
					assert(
						/^(@[a-z0-9][a-z0-9._-]*\/)?[a-z0-9][a-z0-9._-]*$/.test(pkg),
						id + " invalid package",
					);
					assert(
						Array.isArray(distributions) &&
							distributions.length &&
							Array.isArray(assets) &&
							assets.length,
						id + " missing CDN options",
					);
					if (files) {
						assert(
							Array.isArray(files) &&
								files.length &&
								files.every((file) =>
									assets.includes(file.endsWith(".css") ? "stylesheet" : "script"),
								),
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
						const record: Record<string, { key: string; files?: string[] }> = (provider.packages[
							pkg
						] ??= {});
						for (let i = 0; i < assets.length; i++) {
							const asset: string = assets[i];
							assert(
								["script", "stylesheet"].includes(asset) && !record[asset],
								id + " invalid or duplicate CDN asset",
							);
							record[asset] = { key, files };
						}
					}
					continue;
				}
				if (cssPatterns) {
					assert(
						Array.isArray(cssPatterns) &&
							cssPatterns.length <= 32 &&
							Number.isInteger(minimum) &&
							minimum! >= 3 &&
							minimum! <= cssPatterns.length &&
							specificity !== "identifying",
						id + " invalid CSS fingerprint",
					);
					const selectors = new Set();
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
						const sig = JSON.stringify(["css", selector, property, value]);
						assert(!signatures.has(sig), id + " duplicate CSS pattern");
						signatures.set(sig, id);
						const index: NonNullable<Plan["cssPatterns"]> = (plan.cssPatterns ??= {});
						(index[selector] ??= []).push({ key, property, value, minimum: minimum! });
					}
					continue;
				}
				if (customPropertyPrefix) {
					assert(
						/^--[a-zA-Z0-9_-]+$/.test(customPropertyPrefix) &&
							(minimum === undefined || (Number.isInteger(minimum) && minimum > 0)),
					);
					(plan.css ??= []).push({ key, customPropertyPrefix, minimum: minimum ?? 1 });
				}
				if (selector) {
					assert(typeof selector === "string" && selector.length <= 256);
					dom.window.document.querySelector(selector);
					plan.selectors[key] = selector;
				}
				if (contains) {
					assert(typeof contains === "string" && contains.startsWith("/") && contains.length > 1);
					plan.paths.push({ key, contains });
					if (sameOriginImages) (plan.imagePaths ??= []).push({ key, prefix: contains });
				}
				if (hosts) {
					assert(
						Array.isArray(hosts) &&
							hosts.length &&
							["script", "stylesheet", "resource", "request"].includes(tag!),
					);
					assert(
						!(path && prefix) &&
							(!path || path.startsWith("/")) &&
							(!prefix || prefix.startsWith("/")),
					);
					for (const h of hosts) {
						assert(/^[a-z0-9.-]+\.[a-z]+$/.test(h));
						if (tag !== "request") (plan.hosts[h] ??= []).push({ key, tag, path, prefix });
					}
				}
				if (tag === "request")
					(plan.requests ??= []).push({ key, hosts: hosts!, path, prefix, initiator });
				for (const value of hosts ?? [selector ?? contains ?? customPropertyPrefix]) {
					const sig = JSON.stringify([value, tag, path, prefix, initiator, minimum]);
					assert(!signatures.has(sig), id + " duplicates " + signatures.get(sig));
					signatures.set(sig, id);
				}
			}
		}
		const owners = new Set();
		for (const d of entries) {
			for (const k of [...relations, "integratesWith"] as const)
				for (const target of d[k] ?? [])
					assert(byId.has(target) && target !== d.id, d.id + " invalid " + k + " " + target);
			if (d.componentOf) {
				const root = byId.get(d.componentOf);
				assert(
					root && !root.componentOf && !d.productRuntimes && root.kind === d.kind,
					d.id + " invalid product root",
				);
			}
			for (const runtime of Object.keys(d.productRuntimes ?? {})) {
				assert(!owners.has(runtime), "duplicate product runtime " + runtime);
				owners.add(runtime);
			}
		}
		const rules = entries
			.filter((d) => d.checks.length)
			.map((d) => {
				const { name, checks, kind, review } = d;
				const r: Rule = { name, kind, review, signals: {}, reasons: {} };
				for (const c of checks) {
					r.signals[c.key] = c.responseHeader
						? "distinctive"
						: c.serverTiming
							? "supporting"
							: c.specificity!;
					r.reasons[c.key] = c.reason;
				}
				if (d.combinations !== undefined) {
					assert(
						Array.isArray(d.combinations) && d.combinations.length,
						d.id + " invalid combinations",
					);
					const seen = new Set();
					for (const combo of d.combinations) {
						const { allOf, specificity } = combo;
						assert(
							Object.keys(combo).length === 2 &&
								specificities.includes(specificity!) &&
								Array.isArray(allOf) &&
								allOf.length >= 2 &&
								new Set(allOf).size === allOf.length &&
								allOf.every((k) => typeof k === "string" && r.signals[k] === "supporting"),
							d.id + " invalid combination",
						);
						const signature = [...allOf].sort().join(",");
						assert(!seen.has(signature), d.id + " duplicate combination");
						seen.add(signature);
					}
					r.combinations = d.combinations;
				}
				for (const k of relations)
					if (d[k]) {
						assert(Array.isArray(d[k]));
						r[k] = d[k].map((id) => {
							assert(byId.has(id) && id !== d.id, d.id + " invalid " + k + " " + id);
							return byId.get(id).name;
						});
					}
				return r;
			});
		const done = new Set(),
			active = new Set();
		function visit(id: string) {
			if (done.has(id)) return;
			assert(!active.has(id), "relationship cycle " + id);
			active.add(id);
			const d = byId.get(id);
			for (const dep of [...(d.requires ?? []), ...(d.implies ?? [])]) visit(dep);
			active.delete(id);
			done.add(id);
		}
		for (const id of byId.keys()) visit(id);
		return {
			plan,
			rules,
			technologies,
			layers,
			functions: [...new Set(entries.flatMap((d) => d.functions))].sort(),
		};
	} finally {
		dom.window.close();
	}
}
