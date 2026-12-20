import assert from "node:assert/strict";
import { JSDOM } from "jsdom";
const builtins = new Set(
	"angularContext angularScope astroScope shopifyCart jqueryGlobal nextFlight reactMount shopifyGlobal solidBootstrap solidDelegation solidHandler scoped vueMount".split(
		" ",
	),
);
const relations = ["requires", "implies", "excludes"];
const checkFields =
	"key weight direct reason selector hosts builtin contains tag path prefix".split(" ");
const fields = "id name category description website icon kind review checks"
	.split(" ")
	.concat(relations);
export function compile(entries) {
	const byId = new Map(),
		names = new Set(),
		keys = new Set(),
		signatures = new Map();
	const plan = { selectors: {}, hosts: Object.create(null), paths: [] };
	const technologies = Object.create(null);
	const dom = new JSDOM();
	try {
		for (const d of entries) {
			const { id, name, category, website, icon, description, checks } = d;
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
			assert(
				typeof category === "string" && /^[a-z][a-z-]*$/.test(category) && category,
				id + " invalid category",
			);
			assert(!website || new URL(website).protocol === "https:", id + " invalid website");
			assert(!icon || /^[a-z0-9-]+\.(svg|png)$/.test(icon), id + " invalid icon");
			assert(!description || typeof description === "string");
			assert(d.kind === undefined || d.kind === "implementation");
			assert(d.review === undefined || [1, 2].includes(d.review));
			byId.set(id, d);
			names.add(name.toLowerCase());
			technologies[name] = { id, category, website, description, icon };
			assert(Array.isArray(checks) && checks.length, id + " missing checks");
			const local = new Set();
			for (const c of checks) {
				const { key, weight, selector, hosts, contains, builtin, tag, path, prefix } = c;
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
				assert(
					[1, 2, 3].includes(weight) && typeof c.reason === "string" && c.reason.trim(),
					id + " invalid weight or reason",
				);
				assert(
					c.direct === undefined || (c.direct === true && weight === 3),
					id + " direct checks require weight 3",
				);
				assert(
					[selector, hosts, contains, builtin].filter(Boolean).length === 1,
					id + " expected one source",
				);
				assert(hosts || (!tag && !path && !prefix), id + " host filter without hosts");
				if (builtin) {
					assert(key === builtin && builtins.has(key), id + " unknown builtin");
					continue;
				}
				assert(!keys.has(key) && !builtins.has(key), id + " duplicate signal " + key);
				keys.add(key);
				if (selector) {
					assert(typeof selector === "string" && selector.length <= 256);
					dom.window.document.querySelector(selector);
					plan.selectors[key] = selector;
				}
				if (contains) {
					assert(typeof contains === "string" && contains.startsWith("/") && contains.length > 1);
					plan.paths.push({ key, contains });
				}
				if (hosts) {
					assert(
						Array.isArray(hosts) &&
							hosts.length &&
							["script", "stylesheet", "resource"].includes(tag),
					);
					assert(
						!(path && prefix) &&
							(!path || path.startsWith("/")) &&
							(!prefix || prefix.startsWith("/")),
					);
					for (const h of hosts) {
						assert(/^[a-z0-9.-]+\.[a-z]+$/.test(h));
						(plan.hosts[h] ??= []).push({ key, tag, path, prefix });
					}
				}
				for (const value of hosts ?? [selector ?? contains]) {
					const sig = JSON.stringify([value, tag, path, prefix]);
					assert(!signatures.has(sig), id + " duplicates " + signatures.get(sig));
					signatures.set(sig, id);
				}
			}
		}
		const rules = entries.map((d) => {
			const { name, checks, kind, review } = d;
			const r = { name, kind, review, signals: {}, direct: [], reasons: {} };
			for (const c of checks) {
				r.signals[c.key] = c.weight;
				r.reasons[c.key] = c.reason;
				if (c.direct) r.direct.push(c.key);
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
		function visit(id) {
			if (done.has(id)) return;
			assert(!active.has(id), "relationship cycle " + id);
			active.add(id);
			const d = byId.get(id);
			for (const dep of [...(d.requires ?? []), ...(d.implies ?? [])]) visit(dep);
			active.delete(id);
			done.add(id);
		}
		for (const id of byId.keys()) visit(id);
		return { plan, rules, technologies };
	} finally {
		dom.window.close();
	}
}
