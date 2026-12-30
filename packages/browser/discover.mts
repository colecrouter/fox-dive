import type { Plan } from "../technologies/types.mts";

export type Script = { label: string; url?: string; code?: string; error?: string };

type Coverage = {
	css?: { unreadable: number; truncated: boolean; skippedImports?: number };
	serverTiming?: { available: boolean; truncated: boolean };
	comments?: { truncated: boolean };
	importMaps?: { truncated: boolean };
	noscript?: { truncated: boolean };
	images?: { truncated: boolean };
	scripts?: { overflow: number; oversizedInline: number };
	attributes?: { truncated: boolean };
	runtime?: { sampled: boolean };
};

/** Collect main-frame evidence without executing scripts. This function is serialized for injection, so all helpers must remain inside it. Tests may supply a synthetic timing buffer. */
export function discover(
	plan: Plan,
	document = globalThis.document,
	location: Pick<Location, "origin" | "host"> = globalThis.location,
	performance: { getEntriesByType: (type: string) => unknown[] } = globalThis.performance,
) {
	const scripts: Script[] = [],
		seen = new Set();
	let overflow = 0,
		oversizedInline = 0,
		inline = 0,
		remaining = 2 * 1024 * 1024;

	function add(item: Script) {
		if (scripts.length >= 300) {
			overflow++;
			return;
		}
		scripts.push(item);
	}

	const page: Record<string, boolean> = {};
	// Named forms and their controls can shadow DOM methods, even for
	// legitimate fields such as "action". Use the scanned document's realm.
	const doc = Object.getPrototypeOf(document) as Document;
	const baseURI = Reflect.get(doc, "baseURI", document) as string;
	const element = Object.getPrototypeOf(
		doc.querySelector.call(document, "html") ?? doc.createElement.call(document, "div"),
	) as Element;
	const elementsByTag = doc.getElementsByTagName.bind(document);
	const htmlNamespace = "http://www.w3.org/1999/xhtml";
	const all = doc.querySelectorAll.bind(document);
	const firstMatch = doc.querySelector.bind(document);

	function twoLabelHost(host: string) {
		const [first, second, ...suffix] = host.split(".");
		const label = /^[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?$/;
		if (suffix.length >= 2 && label.test(first) && label.test(second)) return suffix.join(".");
	}

	// Only a live document has a location. A detached timing replay, a base
	// element or an asset on the provider's domain cannot establish hosting.
	const site = document.location;
	if (
		plan.documentSubdomains &&
		site &&
		!site.port &&
		(site.protocol === "https:" || site.protocol === "http:")
	) {
		const host = site.hostname;
		const dot = host.indexOf(".");
		const domain = host.slice(dot + 1);
		if (
			dot > 0 &&
			/^[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?$/.test(host.slice(0, dot)) &&
			Object.hasOwn(plan.documentSubdomains, domain)
		)
			page[plan.documentSubdomains[domain]] = true;
		const suffix = twoLabelHost(host);
		if (suffix) {
			const key = plan.documentSubdomains["{label}." + suffix];
			if (key) page[key] = true;
		}
	}

	function parseURL(raw: string, base?: string) {
		try {
			return new URL(raw, base);
		} catch {
			return undefined;
		}
	}

	function eligible(url: URL) {
		return (
			(url.protocol === "https:" || url.protocol === "http:") && !url.username && !url.password
		);
	}

	// The same script can appear in markup and resource timing. Deduplicate
	// by URL without the fragment and omit query parameters from display labels.
	function external(u: URL) {
		const full = u.href;
		const fragment = full.indexOf("#");
		const href = fragment === -1 ? full : full.slice(0, fragment);
		if (seen.has(href)) return;
		seen.add(href);
		if (!eligible(u) || href.length > 8192) {
			add({ label: u.protocol + " script", error: "Unsupported URL" });
			return;
		}
		add({ url: href, label: u.host + u.pathname.slice(-220) });
	}

	function scriptSuffix(url: URL, raw: string) {
		const index = plan.scriptSuffixes!;
		const { pathname } = url;
		const basename = pathname.slice(pathname.lastIndexOf("/") + 1);
		if (!Object.hasOwn(index, basename)) return;
		// URL parsing silently rewrites backslashes and drops embedded line breaks.
		// Only the part preceding a query or fragment can change the path.
		if (raw.length > 8192 || /[\\\t\r\n]/.test(raw.trim().split(/[?#]/, 1)[0])) return;
		for (const { key, suffix, query } of index[basename]) {
			if (!pathname.endsWith(suffix)) continue;
			if (
				query &&
				!query.every(([name, value]) => {
					const values = url.searchParams.getAll(name);
					return values.length === 1 && values[0] === value;
				})
			)
				continue;
			page[key] = true;
		}
	}

	// A script declaration goes through the same checks for every resource rule.
	// This keeps inert data blocks out of host checks without scanning scripts twice.
	function reference(url: URL, kind: "script" | "stylesheet" | "preload") {
		if (kind !== "preload") packageAsset(url, kind);
		for (const { key, contains } of plan.paths) {
			const start = url.pathname.indexOf(contains);
			if (start !== -1 && url.pathname.length > start + contains.length) page[key] = true;
		}
		if (!Object.hasOwn(plan.hosts, url.host)) return;
		for (const check of plan.hosts[url.host]) {
			if (check.tag !== "resource" && check.tag !== kind) continue;
			if (matchesPath(url.pathname, check)) page[check.key] = true;
		}
	}

	// Legacy language values are interpreted as text/* only when type is absent.
	// Module scripts ignore both nomodule and the classic event-handler attributes.
	const javascript =
		/^(?:(?:application|text)\/(?:x-)?(?:java|ecma)script|text\/(?:javascript1\.[0-5]|jscript|livescript))$/i;
	function executable(el: HTMLScriptElement) {
		const type = el.getAttribute("type");
		if (type?.toLowerCase() === "module") return true;
		if (el.hasAttribute("nomodule")) return false;
		if (type && !javascript.test(type.trim())) return false;
		if (type === null) {
			const language = el.getAttribute("language");
			if (language && !javascript.test("text/" + language)) return false;
		}
		const target = el.getAttribute("for");
		const event = el.getAttribute("event");
		return (
			target === null ||
			event === null ||
			(target.trim().toLowerCase() === "window" && /^onload(?:\(\))?$/i.test(event.trim()))
		);
	}

	// Selectors can inspect attributes on declared scripts. Remember the eligible
	// nodes so a parked loader cannot qualify through a second collection path.
	const declarations = new WeakSet<Element>();
	const components = (plan.probes ?? []).filter(({ probe }) => probe.componentScript);
	for (const el of elementsByTag("script")) {
		// Foreign elements named script do not implement HTMLScriptElement.
		// An SVG script's absent .src would otherwise resolve to /undefined.
		if (el.namespaceURI !== htmlNamespace) continue;
		const src = el.getAttribute("src");
		if (!executable(el)) {
			// A compiler can consume a typed component declaration. Never give it
			// to the script queue, CDN checks or executable-script selectors.
			if (!components.length) continue;
			const declaredType = el.getAttribute("type")?.toLowerCase();
			for (const { key, probe } of components) {
				const { type, extension, dataSrc, inlineTag } = probe.componentScript!;
				if (declaredType !== type) continue;
				const raw = src || (dataSrc && el.getAttribute("data-src"));
				if (!raw) {
					if (
						inlineTag &&
						src === null &&
						/^\s*<[a-z][\w-]*(?:\s|>)/i.test(el.textContent.slice(0, 1024))
					)
						page[key] = true;
					continue;
				}
				if (!raw.trim() || raw.length > 8192 || /[\\\t\r\n]/.test(raw)) continue;
				const url = parseURL(raw, baseURI);
				if (
					url &&
					eligible(url) &&
					url.href.length <= 8192 &&
					url.pathname.endsWith(extension) &&
					!url.pathname.endsWith("/" + extension)
				)
					page[key] = true;
			}
			continue;
		}
		if (src !== null) {
			const url = src.trim() ? parseURL(el.src, baseURI) : undefined;
			if (url) {
				if (eligible(url) && url.href.length <= 8192) {
					declarations.add(el);
					if (plan.scriptSuffixes) scriptSuffix(url, src);
					reference(url, "script");
				}
				external(url);
			}
			continue;
		}
		const code = el.textContent;
		if (!code.trim()) continue;
		const label = "Inline script " + ++inline;
		if (code.length > remaining) {
			oversizedInline++;
			add({ label, error: "Inline size limit" });
		} else {
			remaining -= code.length;
			add({ label, code });
		}
	}

	const moduleLinks = new Set(
		Array.from(all<HTMLLinkElement>('link[rel="modulepreload"][href]'), (el) => el.href),
	);

	// Parse only known CDN hosts. Both acquisition paths set the same boolean,
	// so a link and its request cannot add separate votes for one package rule.
	function packageAsset(url: URL, kind: string, specifier?: string) {
		if (!plan.cdns || !Object.hasOwn(plan.cdns, url.host)) return;
		const provider = plan.cdns[url.host];
		if (!provider || url.username || url.password || !url.pathname.startsWith(provider.root))
			return;
		const path = url.pathname.slice(provider.root.length);
		// Keep scoped names intact. Only a script can use the default entry
		// point. A trailing slash is a directory, not an entry point.
		const match =
			/^((?:@[a-z0-9][a-z0-9._-]*\/)?[a-z0-9][a-z0-9._-]*)(?:@([^/]+))?(?:\/(.+))?$/.exec(path);
		if (!match) return;
		const [, name, version, file] = match;
		const packages =
			plan.sharedPackages && Object.hasOwn(plan.sharedPackages, name)
				? plan.sharedPackages
				: provider.packages;
		if (!Object.hasOwn(packages, name)) return;
		if (
			version &&
			version !== "latest" &&
			!/^(?:\^|%5[eE])?(?:0|[1-9]\d*)(?:\.(?:0|[1-9]\d*)){0,2}(?:-[a-zA-Z0-9-]+(?:\.[a-zA-Z0-9-]+)*)?$/.test(
				version,
			) &&
			!/^(?:0|[1-9]\d*)\.(?:x(?:\.x)?|(?:0|[1-9]\d*)\.x)$/.test(version)
		)
			return;
		if (specifier && name !== specifier) return;
		const check = packages[name][kind];
		if (!check || (url.host === "unpkg.com" && url.searchParams.has("meta"))) return;

		const esm = kind === "script" && url.host === "cdn.jsdelivr.net";
		if (file === undefined || (esm && file === "+esm")) {
			if (kind !== "script") return;
		} else {
			// A transformed subpath must still name an allowed script.
			const asset = esm && file.endsWith("/+esm") ? file.slice(0, -5) : file;
			if (!/^(?:[\w-][\w.-]*\/)*[\w-][\w.+-]*$/.test(asset)) return;
			if (kind === "script" ? !/\.m?js$/.test(asset) : !asset.endsWith(".css")) return;
			if (check.files && !check.files.includes(asset)) return;
		}
		if (specifier) return true;
		page[check.key] = true;
	}

	// Match only the parsed pathname. Preserve the fast literal path for
	// existing rules and never interpret catalogue strings as regular expressions.
	function matchesPath(pathname: string, check: { path?: string; prefix?: string }) {
		const pattern = check.path ?? check.prefix;
		if (!pattern) return true;
		if (!pattern.includes("{"))
			return check.path ? pathname === pattern : pathname.startsWith(pattern);

		let rest = pathname;
		for (const segment of pattern.split("/").slice(1)) {
			if (!rest.startsWith("/")) return false;
			rest = rest.slice(1);
			let literal = segment;
			// A token may follow a literal prefix such as the v in v7.1.0.
			const start = segment.indexOf("{");
			if (start !== -1) {
				if (!rest.startsWith(segment.slice(0, start))) return false;
				rest = rest.slice(start);
				const end = segment.indexOf("}") + 1;
				const token = segment.slice(start, end);
				const value =
					token === "{digits}"
						? /^\d+/.exec(rest)
						: token === "{version}"
							? /^\d+\.\d+\.\d+/.exec(rest)
							: token === "{hex24}"
								? /^[a-f0-9]{24}/i.exec(rest)
								: token === "{hex32}"
									? /^[a-f0-9]{32}/i.exec(rest)
									: null;
				if (!value) return false;
				rest = rest.slice(value[0].length);
				literal = segment.slice(end);
			}
			if (!rest.startsWith(literal)) return false;
			rest = rest.slice(literal.length);
		}
		return check.prefix !== undefined || !rest;
	}

	// Timing entries describe resources already observed by the browser. Never
	// turn an image, beacon or fetch observation into a script acquisition.
	function timedScript(url: URL, raw: string) {
		const { pathname } = url;
		// Check the dash before an 8-, 13- or 16-character hash first. Even on long
		// URLs a 512-character pattern plus its expanded component fits in 600.
		if (
			raw.length > 8192 ||
			!pathname.endsWith(".js") ||
			(pathname.at(-12) !== "-" && pathname.at(-17) !== "-" && pathname.at(-20) !== "-")
		)
			return;
		const ending = pathname.slice(-600, -3);
		// Only explicitly listed namespaced filenames qualify. A declaration's
		// broader path fragment alone says nothing about a removed script.
		for (const { key, prefix, format } of plan.timingSuffixes!) {
			if (page[key]) continue;
			const start = ending.lastIndexOf(prefix);
			if (start < 0) continue;
			const tail = ending.slice(start + prefix.length);
			const matches =
				(format === "hex16" && /^[a-f0-9]{16}$/.test(tail)) ||
				(format === "hash13" && /^[0-9][a-z0-9_-]{12}$/.test(tail)) ||
				(format === "hash8" && /^[a-z0-9]{8}$/.test(tail)) ||
				(format === "component" &&
					/^[A-Za-z][A-Za-z0-9_]{0,63}_[a-z0-9]{10,13}-[a-z0-9]{8}$/.test(tail));
			if (matches && url.href.length <= 8192 && !/[\\\t\r\n]/.test(raw.split(/[?#]/, 1)[0]))
				page[key] = true;
		}
	}
	const requests = new Map<string, Plan["hosts"][string]>();
	let numberedHosts = false;
	let twoLabelRequests = false;
	for (const check of plan.requests ?? []) {
		for (const host of check.hosts) {
			twoLabelRequests ||= host.startsWith("{label}.{label}.");
			numberedHosts ||= host.includes("{digits}");
			if (!requests.has(host)) requests.set(host, []);
			requests.get(host)!.push(check);
		}
	}
	// Only explicit timing opt-ins join the request index. Leave the
	// declarations untouched so an older plan can still supply both lists.
	for (const [host, checks] of Object.entries(plan.hosts)) {
		const timed = checks.filter((check) => check.initiator);
		if (timed.length) requests.set(host, requests.get(host)?.concat(timed) ?? timed);
	}
	for (const entry of performance.getEntriesByType("resource") as PerformanceResourceTiming[]) {
		const { name, initiatorType } = entry;
		const isScript = initiatorType === "script";
		const acquire = isScript || moduleLinks.has(name);
		const suffixes = isScript && (plan.scriptSuffixes || plan.timingSuffixes);
		const observe = requests.size || plan.cdns || suffixes;
		if (!acquire && !observe) continue;
		const url = parseURL(name);
		if (acquire) {
			const source = url ?? parseURL(name, baseURI);
			if (source) external(source);
		}
		if (!observe || !url || !eligible(url)) continue;
		if (suffixes && /^https?:\/\/[^/\\?#\s]/i.test(name)) {
			if (plan.scriptSuffixes) scriptSuffix(url, name);
			if (plan.timingSuffixes) timedScript(url, name);
		}
		if (plan.cdns && isScript) packageAsset(url, "script");
		if (plan.cdns && initiatorType === "link") packageAsset(url, "stylesheet");
		if (!requests.size || url.port) continue;
		// Normalize only the configured leading labels. The remaining
		// hostname must match exactly, including every regional label.
		if (url.hostname.includes("{")) continue;
		const hosts = [url.hostname];
		if (twoLabelRequests) {
			const suffix = twoLabelHost(url.hostname);
			if (suffix) hosts.push("{label}.{label}." + suffix);
		}
		if (numberedHosts) {
			const numbered = url.hostname.replace(/^([a-z-]*)\d+\./, "$1{digits}.");
			if (numbered !== url.hostname) hosts.push(numbered);
		}
		for (const host of hosts) {
			for (const check of requests.get(host) ?? []) {
				if (check.initiator && check.initiator !== initiatorType) continue;
				if (matchesPath(url.pathname, check)) page[check.key] = true;
			}
		}
	}

	const coverage: Coverage = {};
	if (overflow || oversizedInline) coverage.scripts = { overflow, oversizedInline };

	// Only the document response can support a claim about the site itself.
	// Descriptions may contain identifiers. Never read or return them.
	const navigation =
		plan.navigationProtocols?.length || plan.serverTiming?.length
			? (performance.getEntriesByType("navigation")[0] as PerformanceNavigationTiming | undefined)
			: undefined;
	if (navigation?.nextHopProtocol)
		for (const check of plan.navigationProtocols ?? [])
			if (navigation.nextHopProtocol === check.protocol) page[check.key] = true;
	if (plan.serverTiming?.length) {
		const metrics = navigation?.serverTiming;
		coverage.serverTiming = { available: !!metrics, truncated: (metrics?.length ?? 0) > 128 };
		if (metrics) {
			const names = new Set();
			for (let i = 0; i < Math.min(metrics.length, 128); i++) names.add(metrics[i].name);
			for (const check of plan.serverTiming)
				if (check.names.every((name) => names.has(name))) page[check.key] = true;
		}
	}

	// A named form can mask the document method in a local HTML scan.
	function walkTree(root: Node) {
		return doc.createTreeWalker.call(document, root);
	}

	// Count distinct CSS names so repeated overrides cannot inflate a signature.
	const scanCSS = plan.css?.length || (plan.cssPatterns && Object.keys(plan.cssPatterns).length);
	const importsCSS =
		plan.cdns ||
		Object.values(plan.hosts).some((checks) => checks.some((c) => c.tag === "stylesheet"));
	if (scanCSS || importsCSS) {
		const css: NonNullable<Coverage["css"]> = (coverage.css = { unreadable: 0, truncated: false });
		const shadowKeys = new Set(plan.shadowCSS);
		const standalone = new WeakSet<CSSStyleSheet>();
		let budget = 100000;

		function spend() {
			if (--budget >= 0) return true;
			css.truncated = true;
			return false;
		}

		// Inaccessible CSSOM objects must not hide the next sheet or host.
		function read<T, K extends keyof T>(owner: T, key: K) {
			try {
				if (owner === document) return Reflect.get(doc, key, document) as T[K];
				return owner[key];
			} catch {
				css.unreadable++;
			}
		}

		// A fingerprint may span regular, adopted and imported sheets in one tree.
		// Never pool partial declarations from unrelated components.
		function scope(shadow: boolean) {
			return {
				shadow,
				names: new Set<string>(),
				matched: new Map<string, Set<string>>(),
				checks: (plan.css ?? [])
					.filter(({ key }) => !shadow || shadowKeys.has(key))
					.map((check) => ({ ...check, count: 0 })),
				imports: [] as { rule: CSSImportRule; href: string; depth: number }[],
				importers: new Set<string>(),
			};
		}

		function walk(
			owner: { cssRules?: CSSRuleList; href?: string | null },
			depth: number,
			state: ReturnType<typeof scope>,
		) {
			const rules = read(owner, "cssRules");
			const length = rules && read(rules, "length");
			if (!rules || !length) return;
			if (depth > 32) {
				css.truncated = true;
				return;
			}
			const { names, matched, checks, imports, shadow } = state;
			for (let i = 0; i < length; i++) {
				if (!spend()) return;
				const rule = read(rules, i);
				if (!rule) continue;
				if (rule.type === 3) {
					const imported = rule as CSSImportRule;
					const href = read(imported, "href");
					const base = read(owner, "href");
					const url = href && href.length <= 8192 && parseURL(href, base === null ? baseURI : base);
					if ((href && href.length > 8192) || (url && url.href.length > 8192)) {
						css.truncated = true;
						continue;
					}
					if (!url || !eligible(url)) {
						if (scanCSS && href !== undefined) css.skippedImports = (css.skippedImports ?? 0) + 1;
						continue;
					}
					// Preserve the original URL evidence and finish the direct sheets
					// before an imported sheet can consume the remaining budget.
					if (!shadow && depth === 0 && importsCSS) reference(url, "stylesheet");
					if (scanCSS && url.origin !== site?.origin)
						css.skippedImports = (css.skippedImports ?? 0) + 1;
					else if (scanCSS) {
						if (depth >= 32 || imports.length >= 256) css.truncated = true;
						else {
							if (base) state.importers.add(base);
							imports.push({ rule: imported, href: url.href, depth: depth + 1 });
						}
					}
					continue;
				}
				if (!scanCSS) continue;
				const styleRule = rule as CSSStyleRule;
				const style = styleRule.style;
				// Each selector contributes once per fingerprint in this root.
				// Read only the indexed declaration, never full CSS text or computed styles.
				if (style && plan.cssPatterns) {
					const selector = styleRule.selectorText;
					if (selector && selector.length <= 128 && Object.hasOwn(plan.cssPatterns, selector)) {
						for (const { key, property, value, minimum } of plan.cssPatterns[selector]) {
							if (!spend()) return;
							if (shadow && !shadowKeys.has(key)) continue;
							if (page[key] || matched.get(key)?.has(selector)) continue;
							if (style.getPropertyValue(property).trim() !== value) continue;
							if (!matched.has(key)) matched.set(key, new Set());
							const seen = matched.get(key)!;
							seen.add(selector);
							if (seen.size >= minimum) page[key] = true;
						}
					}
				}
				for (let j = 0; checks.length && j < (style?.length ?? 0); j++) {
					if (!spend()) return;
					const name = style[j];
					if (!name?.startsWith("--") || names.has(name)) continue;
					names.add(name);
					for (const check of checks) {
						if (
							name.startsWith(check.customPropertyPrefix) &&
							++check.count >= (check.minimum ?? 1)
						)
							page[check.key] = true;
					}
				}
				walk(styleRule, depth + 1, state);
			}
		}

		function scan(root: Document | ShadowRoot) {
			const state = scope(root !== document);
			const visited = new Set<CSSStyleSheet>();
			function visit(sheet: CSSStyleSheet, depth: number) {
				if (visited.has(sheet)) return;
				visited.add(sheet);
				walk(sheet, depth, state);
			}
			// Firefox can expose an array-like stylesheet list without an iterator
			// in the extension world. Avoid copying the list before applying the budget.
			for (const key of ["styleSheets", "adoptedStyleSheets"] as const) {
				const sheets = read(root, key);
				if (!sheets) continue;
				const length = read(sheets, "length") ?? 0;
				for (let i = 0; i < length; i++) {
					if (!spend()) return;
					const sheet = read(sheets, i);
					if (!sheet) continue;
					// Reusing a widget's only sheet cannot add evidence. Revisit it
					// when another sheet in the same root could complete the fingerprint.
					if (key === "adoptedStyleSheets" && length === 1 && !visited.size) {
						if (standalone.has(sheet)) continue;
						standalone.add(sheet);
					}
					visit(sheet, 0);
				}
			}
			// This queue also receives nested imports. Read only the CSSOM object
			// the browser already has, never fetch the URL.
			for (const { rule, href: requested, depth } of state.imports) {
				if (!spend()) return;
				const sheet = read(rule, "styleSheet");
				// A pending child and a cycle can both yield null. Do not flag a
				// previously visited importer, or double-count a thrown CSSOM read.
				if (sheet === null && !state.importers.has(requested))
					css.skippedImports = (css.skippedImports ?? 0) + 1;
				if (!sheet) continue;
				const href = read(sheet, "href");
				const url = href && href.length <= 8192 && parseURL(href);
				if (url && eligible(url) && url.href.length <= 8192 && url.origin === site?.origin)
					visit(sheet, depth);
				else if (href !== undefined) css.skippedImports = (css.skippedImports ?? 0) + 1;
			}
		}

		scan(document);
		if (scanCSS && shadowKeys.size && budget >= 0) {
			// A live collection's length can force a full traversal. Count every
			// node, including text and comments, across all open trees.
			const roots: (Document | ShadowRoot)[] = [document];
			let nodes = 8192;
			trees: for (const root of roots) {
				const walker = walkTree(root);
				for (let node = walker.nextNode(); node; node = walker.nextNode()) {
					if (--nodes < 0 || !spend()) {
						css.truncated = true;
						break trees;
					}
					if (node.nodeType !== 1) continue;
					const shadow = read(node as Element, "shadowRoot");
					if (shadow?.mode !== "open") continue;
					if (roots.length > 64) {
						css.truncated = true;
						break trees;
					}
					roots.push(shadow);
					scan(shadow);
				}
			}
		}
	}

	// DOM checks look for rendered elements. The pass above inspects rules
	// supplied by readable stylesheets, even when no element uses them.
	function accepts(element: Element) {
		return (
			element.localName !== "script" ||
			(element.namespaceURI === htmlNamespace &&
				(!element.hasAttribute("src") || declarations.has(element)))
		);
	}
	for (const [key, selector] of Object.entries(plan.selectors)) {
		const first = firstMatch(selector);
		if (!first) continue;
		if (accepts(first)) page[key] = true;
		else {
			// An inactive copy can precede the actual loader.
			for (const match of all(selector)) {
				if (accepts(match)) {
					page[key] = true;
					break;
				}
			}
		}
	}

	// Only actual comments directly under document, html, head or body.
	const comments: Comment[] = [];
	// Named forms can also mask document properties with an element or collection.
	// Invoke the document prototype's getters with the scanned document as receiver.
	const roots = plan.probes?.some((c) => c.probe.comment)
		? {
				html: Reflect.get(doc, "documentElement", document),
				head: Reflect.get(doc, "head", document),
				body: Reflect.get(doc, "body", document),
			}
		: undefined;
	if (roots) {
		for (const parent of [document, roots.html, roots.head, roots.body]) {
			if (!parent) continue;
			const children =
				parent === document ? Reflect.get(doc, "childNodes", document) : parent.childNodes;
			if (children.length > 512) coverage.comments = { truncated: true };
			for (let i = 0; i < Math.min(512, children.length); i++) {
				const node = children[i] as Comment;
				if (node.nodeType === 8 && node.length <= 1024) comments.push(node);
			}
		}
	}
	comments.sort((a, b) => (a.compareDocumentPosition(b) & 4 ? -1 : 1));
	const commentText = comments.map((node) => node.data.trim().replace(/\s+/g, " "));
	// Only opted-in sibling pairs can search beyond the original shallow
	// sample. Charge every descendant, including text, to the search budget.
	const siblingComments = new Map<Node, string[]>();
	const pairs = (plan.probes ?? []).flatMap(({ probe }) =>
		probe.comment?.nestedSiblings ? [probe.comment] : [],
	);
	if (roots && pairs.length) {
		const candidates = new Set(comments);
		if (roots.body) {
			const walker = walkTree(roots.body);
			let nodes = 4096,
				remainingComments = 512;
			for (let node = walker.nextNode(); node; node = walker.nextNode()) {
				if (--nodes < 0 || (node.nodeType === 8 && --remainingComments < 0)) {
					coverage.comments = { truncated: true };
					break;
				}
				if (node.nodeType === 8 && (node as Comment).length <= 1024)
					candidates.add(node as Comment);
			}
		}
		for (const node of candidates) {
			const text = node.data.trim().replace(/\s+/g, " ");
			if (!pairs.some(({ start, end }) => text.startsWith(start) || text === end)) continue;
			// Parsing a bare fragment as a document puts its leading comment
			// before the implicit html/head/body. Preserve that single boundary
			// without allowing explicit head/body or unrelated container pairs.
			const leading =
				node === Reflect.get(doc, "firstChild", document) &&
				!Reflect.get(doc, "doctype", document) &&
				node.nextSibling === roots.html &&
				!roots.head?.firstChild;
			const parent = leading ? roots.body : node.parentNode;
			if (
				!parent ||
				(node.parentElement &&
					element.closest.call(node.parentElement, "pre,code,noscript,textarea,template"))
			)
				continue;
			if (!siblingComments.has(parent)) siblingComments.set(parent, []);
			siblingComments.get(parent)!.push(text);
		}
	}

	const imports: Record<string, string>[] = [];
	const scopedImports: Record<string, string>[] = [];
	if (plan.probes?.some((c) => c.probe.importMap)) {
		const inspectScopes = plan.probes.some((c) => c.probe.importScopes);
		let scopeBudget = 64;
		const maps = all('script[type="importmap" i]:not([src])');
		if (maps.length > 8) coverage.importMaps = { truncated: true };
		for (let i = 0; i < Math.min(8, maps.length); i++) {
			if (maps[i].namespaceURI !== htmlNamespace) continue;
			const raw = maps[i].textContent;
			if (raw.length > 65536) {
				coverage.importMaps = { truncated: true };
				continue;
			}
			try {
				const map = JSON.parse(raw);
				const record = (item: unknown) =>
					item !== null && typeof item === "object" && !Array.isArray(item);
				if (!record(map)) continue;
				if (
					["imports", "integrity", "scopes"].some((k) => Object.hasOwn(map, k) && !record(map[k]))
				)
					continue;
				if (map.scopes && !Object.values(map.scopes).every(record)) continue;
				if (map.imports) imports.push(map.imports);
				if (!inspectScopes || !map.scopes) continue;
				// Scopes are declarations relative to the document base. They can
				// legitimately be the only mapping. Never infer a load or active scope.
				for (const key of Object.keys(map.scopes)) {
					if (--scopeBudget < 0) {
						coverage.importMaps = { truncated: true };
						break;
					}
					if (key.length > 8192 || /[\\\t\r\n]/.test(key)) continue;
					const scope = parseURL(key, baseURI);
					if (scope && eligible(scope) && scope.href.length <= 8192)
						scopedImports.push(map.scopes[key]);
				}
			} catch {
				/* Ignore malformed declarations. */
			}
		}
	}
	// With scripting enabled the fallback is raw text. Never parse it as HTML.
	const fallbacks: string[] = [];
	if (plan.probes?.some((c) => c.probe.noscriptAll)) {
		const blocks = elementsByTag("noscript");
		if (blocks.length > 32) coverage.noscript = { truncated: true };
		for (let i = 0; i < Math.min(blocks.length, 32); i++) {
			const text = blocks[i].firstChild;
			if (text?.nodeType !== 3 || text.nextSibling) continue;
			if ((text as Text).length > 8192) coverage.noscript = { truncated: true };
			else fallbacks.push((text as Text).data);
		}
	}
	// Scripts are returned unchanged for the bundle scanner. Classify matching
	// scripts once, skipping ordinary code between delimiters.
	const contexts = new Map<string, Uint8Array>();
	function identifierPart(code: string, pos: number) {
		if (pos < 0 || pos >= code.length) return false;
		const unit = code.charCodeAt(pos);
		if (unit < 128) return /[\w$]/.test(code[pos]);
		if (unit >= 0xdc00 && unit < 0xe000) pos--;
		return /^[\u200c\u200d\p{ID_Continue}]/u.test(code.slice(pos, pos + 2));
	}
	function neighbor(code: string, mask: Uint8Array, pos: number, step: number, sameLine = false) {
		while (pos >= 0 && pos < code.length && (mask[pos] === 1 || /\s/.test(code[pos]))) {
			if (sameLine && /[\n\r\u2028\u2029]/.test(code[pos])) return -1;
			pos += step;
		}
		return pos;
	}
	// Inspect only a keyword-sized suffix, excluding identifiers and member
	// names such as obj.if or obj.return. Comments can separate tokens.
	function keyword(code: string, mask: Uint8Array, end: number, pattern: RegExp) {
		if (end < 0) return false;
		const word = pattern.exec(code.slice(Math.max(0, end - 9), end + 1));
		if (!word) return false;
		const left = end - word[0].length;
		return !identifierPart(code, left) && code[neighbor(code, mask, left, -1)] !== ".";
	}
	function endsExpression(code: string, mask: Uint8Array, pos: number) {
		if (pos < 0) return false;
		const c = code[pos];
		if (mask[pos] === 2) return c !== "{"; // Start of a template interpolation.
		if (mask[pos] === 3 || c === ")" || c === "]" || c === "}") return true;
		if ((c === "+" || c === "-") && code[pos - 1] === c) return code[pos - 2] !== c;
		return (
			identifierPart(code, pos) &&
			!keyword(
				code,
				mask,
				pos,
				/(?:return|throw|case|typeof|delete|void|yield|await|in|new|instanceof|else|do)$/,
			)
		);
	}
	function inlineContexts(source: string) {
		const cached = contexts.get(source);
		if (cached) return cached;
		// 0 code, 1 comment, 2 string or template text, 3 regular expression.
		const mask = new Uint8Array(source.length);
		contexts.set(source, mask);
		const interpolations: number[] = [];
		const controls: number[] = [];
		const forHeaders: number[] = [];
		const statementBlocks: number[] = [];
		let depth = 0,
			parentheses = 0,
			afterControl = -1;

		const markers = source.includes("/")
			? /["'`/(){}]|<(?=!--)|-(?=->)|^#(?=!)/g
			: /["'`{}]|<(?=!--)|-(?=->)|^#(?=!)/g;
		const newline = /[\n\r\u2028\u2029]/g;
		while (markers.test(source)) {
			let i = markers.lastIndex;
			const start = i - 1;
			const c = source[start];
			// A legacy closing comment can start a line. n-->0 is a comparison.
			if (c === "-" && neighbor(source, mask, start - 1, -1, true) >= 0) continue;
			if ((c === "/" && source[i] === "/") || c === "<" || c === "-" || c === "#") {
				newline.lastIndex = i;
				i = newline.test(source) ? newline.lastIndex : source.length;
				mask.fill(1, start, i);
				markers.lastIndex = i;
				continue;
			}
			if (c === "/" && source[i] === "*") {
				const end = source.indexOf("*/", i + 1);
				i = end === -1 ? source.length : end + 2;
				mask.fill(1, start, i);
				markers.lastIndex = i;
				continue;
			}
			// Control statements can have a regex as their body. Calls and
			// grouping parentheses instead leave a value, as do postfix updates.
			if (c === "(") {
				parentheses++;
				const prev = neighbor(source, mask, start - 1, -1);
				if (keyword(source, mask, prev, /for(?:\s+await)?$/)) {
					forHeaders.push(parentheses);
					controls.push(parentheses);
				} else if (keyword(source, mask, prev, /(?:if|while|with|catch)$/))
					controls.push(parentheses);
			}
			if (c === ")") {
				if (forHeaders.at(-1) === parentheses) forHeaders.pop();
				if (controls.at(-1) === parentheses) {
					controls.pop();
					afterControl = start;
				}
				parentheses--;
			}
			if (c === "/") {
				const prev = neighbor(source, mask, start - 1, -1);
				// Only a for-of separator introduces an expression. Elsewhere
				// "of" is an ordinary identifier that can be a dividend.
				const forOf =
					forHeaders.at(-1) === parentheses &&
					keyword(source, mask, prev, /of$/) &&
					endsExpression(source, mask, neighbor(source, mask, prev - 2, -1));
				if (!forOf && prev !== afterControl && endsExpression(source, mask, prev)) continue;
				let inClass = false;
				while (i < source.length) {
					const ch = source[i++];
					if (ch === "\\") i++;
					else if (ch === "[") inClass = true;
					else if (ch === "]") inClass = false;
					else if ((ch === "/" && !inClass) || /[\n\r\u2028\u2029]/.test(ch)) break;
				}
				mask.fill(3, start, i);
				markers.lastIndex = i;
				continue;
			}
			const resume = c === "}" && interpolations.at(-1) === depth;
			if (resume) interpolations.pop();
			if (resume || c === '"' || c === "'" || c === "`") {
				const quote = resume ? "`" : c;
				while (i < source.length) {
					const ch = source[i++];
					if (ch === "\\") i++;
					else if (ch === quote) break;
					else if (quote === "`" && ch === "$" && source[i] === "{") {
						i++;
						interpolations.push(depth);
						break;
					}
				}
				mask.fill(2, start, i);
				markers.lastIndex = i;
				continue;
			}
			if (c === "{") {
				depth++;
				const prev = neighbor(source, mask, start - 1, -1);
				if (prev === afterControl || keyword(source, mask, prev, /(?:try|catch|else|finally|do)$/))
					statementBlocks.push(depth);
			}
			if (c === "}") {
				if (statementBlocks.at(-1) === depth) {
					statementBlocks.pop();
					afterControl = start;
				}
				depth--;
			}
		}
		return mask;
	}

	function inlineMatch(code: string, tokens: string[], all: boolean) {
		if (all ? !tokens.every((t) => code.includes(t)) : !tokens.some((t) => code.includes(t)))
			return false;
		const mask = inlineContexts(code);
		let anchor = false;
		for (const token of tokens) {
			if (!token) return false;
			const name = /^[\w$.]+$/.test(token);
			const sourceOnly = name || /^[\w$.]+[ (=]/.test(token);
			let found = false;
			for (let pos = code.indexOf(token); pos !== -1; pos = code.indexOf(token, pos + 1)) {
				if (mask[pos] === 1 || mask[pos] === 3) continue;
				const end = pos + token.length;
				if (mask[pos] === 0) {
					// A call on workspace is not a call on ace. A trailing underscore
					// is also used as a prefix for generated bootstrap names.
					if (/^[\w$]/.test(token) && identifierPart(code, pos - 1)) continue;
					if (/[a-zA-Z0-9$]$/.test(token) && identifierPart(code, end)) continue;
					if (!all) return true;
					anchor = found = true;
					break;
				}
				if (!all) continue;
				// URLs and data fragments can corroborate code. A name or call in a
				// tutorial string cannot. Accept exact quoted object keys and lookups.
				if (!sourceOnly) found = true;
				if (!name || !/["']/.test(code[pos - 1]) || code[end] !== code[pos - 1]) continue;
				const left = neighbor(code, mask, pos - 2, -1);
				const right = neighbor(code, mask, end + 1, 1);
				if (mask[left] !== 0 || mask[right] !== 0) continue;
				if ((code[left] === "{" || code[left] === ",") && code[right] === ":") {
					anchor = found = true;
					break;
				}
				if (code[left] === "[" && code[right] === "]") {
					const target = neighbor(code, mask, left - 1, -1);
					if (endsExpression(code, mask, target)) found = true;
				}
			}
			if (all && !found) return false;
		}
		return anchor;
	}

	const attrs = [];

	for (const { key, probe } of plan.probes ?? []) {
		if (probe.comment) {
			const { start, end, paired, nestedSiblings, payload } = probe.comment;
			if (nestedSiblings) {
				for (const group of siblingComments.values()) {
					const open = group.findIndex(
						(text) =>
							text.startsWith(start) &&
							text.length > start.length &&
							(!payload || /^[^:\s]+:\d+:/.test(text.slice(start.length))),
					);
					if (open >= 0 && end && group.includes(end, open + 1)) {
						page[key] = true;
						break;
					}
				}
			} else if (
				commentText.some(
					(text, i) =>
						text.startsWith(start) &&
						(!end ||
							(paired ? commentText.indexOf(end, i + 1) !== -1 : text.includes(end, start.length))),
				)
			)
				page[key] = true;
		}
		if (probe.importMap) {
			for (const entries of probe.importScopes ? imports.concat(scopedImports) : imports) {
				const spec = probe.importMap;
				if (!Object.hasOwn(entries, spec) || typeof entries[spec] !== "string") continue;
				const raw = entries[spec];
				// Import-map targets resolve only URL-like module specifiers. A
				// bare name never inherits a package CDN from the document base.
				if (!/^(?:\.{0,2}\/|https:)/i.test(raw)) continue;
				if (raw.length > 8192 || /[\\\t\r\n]/.test(raw)) continue;
				const url = parseURL(raw, baseURI);
				if (!url || url.href.length > 8192 || url.protocol !== "https:" || !eligible(url)) continue;
				if (probe.importScripts) {
					if (url.searchParams.has("meta") || !Object.hasOwn(plan.hosts, url.host)) continue;
					if (
						plan.hosts[url.host].some(
							(c) => probe.importScripts!.includes(c.key) && matchesPath(url.pathname, c),
						)
					)
						page[key] = true;
				} else if (packageAsset(url, "script", spec)) page[key] = true;
			}
		}
		if (probe.attributePrefixes) attrs.push({ key, prefixes: probe.attributePrefixes });
		const tokens = probe.noscriptAll;
		if (tokens && fallbacks.some((text) => tokens.every((token) => text.includes(token))))
			page[key] = true;
		// Each inline conjunction must occur in one script. Combining snippets
		// from unrelated widgets would create evidence absent from either widget.
		const fragments = probe.inlineAll ?? probe.inlineAny;
		if (
			fragments?.length &&
			scripts.some(({ code }) => code && inlineMatch(code, fragments, !!probe.inlineAll))
		)
			page[key] = true;
		if (probe.classPrefix && /^[a-zA-Z0-9_-]+$/.test(probe.classPrefix)) {
			const candidates = all('[class*="' + probe.classPrefix + '"]');
			for (const el of candidates) {
				for (const token of (element.getAttribute.call(el, "class") ?? "").split(/[\t\n\f\r ]+/)) {
					if (!token.startsWith(probe.classPrefix)) continue;
					const suffix = token.slice(probe.classPrefix.length);
					if (
						suffix.length >= probe.min! &&
						suffix.length <= probe.max! &&
						/^[a-z0-9]+$/.test(suffix) &&
						(!probe.digit || /\d/.test(suffix))
					) {
						page[key] = true;
						break;
					}
				}
				if (page[key]) break;
			}
		}
		if (probe.postForm) {
			const { domain, path, field } = probe.postForm;
			for (const form of all<HTMLFormElement>('form[action][method="post" i]')) {
				let target;
				try {
					target = new URL(element.getAttribute.call(form, "action")!, baseURI);
				} catch {
					continue;
				}
				if (
					target.protocol !== "https:" ||
					target.username ||
					target.password ||
					target.port ||
					!(target.hostname === domain || target.hostname.endsWith("." + domain)) ||
					target.pathname !== path
				)
					continue;
				if (element.querySelector.call(form, 'input[type="email" i][name="' + field + '"]')) {
					page[key] = true;
					break;
				}
			}
		}
		if (probe.cartForm) {
			for (const form of all<HTMLFormElement>("form[action]")) {
				let target;
				try {
					target = new URL(element.getAttribute.call(form, "action")!, baseURI);
				} catch {
					continue;
				}
				if (
					target.origin === location.origin &&
					/^\/(?:[a-z]{2}(?:-[a-z]{2})?\/)?cart(?:\/add(?:\.js)?)?\/?$/i.test(target.pathname)
				) {
					page[key] = true;
					break;
				}
			}
		}
	}

	// Only the isolated document contributes diagnostics. The main-world
	// runtime probe still returns planned booleans only.
	if (
		plan.runtime?.some((c) => c.runtime.element || c.runtime.elementPrefixes) &&
		elementsByTag("*").length > 2048
	)
		coverage.runtime = { sampled: true };

	// Share one bounded element walk across all prefix checks.
	if (attrs.length) {
		const elements = elementsByTag("*");
		if (elements.length > 400) coverage.attributes = { truncated: true };
		for (let i = 0; i < Math.min(elements.length, 400); i++)
			for (const attr of element.getAttributeNames.call(elements[i]))
				for (const { key, prefixes } of attrs)
					if (prefixes.some((prefix) => attr.startsWith(prefix))) page[key] = true;
	}

	for (const el of all<HTMLLinkElement>(
		'link[rel="stylesheet"][href],link[rel="modulepreload"][href],link[rel="preload"][href]',
	)) {
		if (!el.getAttribute("href")?.trim()) continue;
		const url = parseURL(el.href);
		if (!url || !eligible(url) || url.href.length > 8192) continue;
		// A typed hint declares an asset but never schedules script acquisition.
		const rel = el.rel.toLowerCase();
		const as = el.getAttribute("as")?.toLowerCase();
		if (rel === "stylesheet" || (rel === "preload" && as === "style")) reference(url, "stylesheet");
		else if (as === "script" || (rel === "modulepreload" && !as)) reference(url, "script");
		else reference(url, "preload");
	}

	// Reuse the asset key. Images never enter script acquisition or host checks.
	if (plan.imagePaths?.length) {
		const images = elementsByTag("img");
		coverage.images = { truncated: images.length > 400 };
		for (let i = 0; i < Math.min(400, images.length); i++) {
			const src = images[i].getAttribute("src");
			if (!src?.trim() || src.length > 8192) continue;
			let url;
			try {
				url = new URL(src, baseURI);
			} catch {
				continue;
			}
			if (
				!["https:", "http:"].includes(url.protocol) ||
				url.origin !== location.origin ||
				url.username ||
				url.password
			)
				continue;
			for (const { key, prefix } of plan.imagePaths)
				if (url.pathname.startsWith(prefix) && url.pathname.length > prefix.length)
					page[key] = true;
		}
	}

	return { scripts, overflow, host: location.host, page, coverage };
}
