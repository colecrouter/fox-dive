import type { Plan } from "../technologies/types.mts";

export type Script = { label: string; url?: string; code?: string; error?: string };

type Coverage = {
	css?: { unreadable: number; truncated: boolean };
	serverTiming?: { available: boolean; truncated: boolean };
	comments?: { truncated: boolean };
	importMaps?: { truncated: boolean };
	noscript?: { truncated: boolean };
	images?: { truncated: boolean };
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
	for (const el of document.scripts) {
		if (!executable(el)) continue;
		const src = el.getAttribute("src");
		if (src !== null) {
			const url = src.trim() ? parseURL(el.src, document.baseURI) : undefined;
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
		if (code.length > remaining) add({ label, error: "Inline size limit" });
		else {
			remaining -= code.length;
			add({ label, code });
		}
	}

	const moduleLinks = new Set(
		Array.from(
			document.querySelectorAll<HTMLLinkElement>('link[rel="modulepreload"][href]'),
			(el) => el.href,
		),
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
		if (!match || !Object.hasOwn(provider.packages, match[1])) return;
		const [, name, version, file] = match;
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
		const check = provider.packages[name][kind];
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
	const requests = new Map<string, NonNullable<Plan["requests"]>>();
	let numberedHosts = false;
	for (const check of plan.requests ?? []) {
		for (const host of check.hosts) {
			numberedHosts ||= host.includes("{digits}");
			if (!requests.has(host)) requests.set(host, []);
			requests.get(host)!.push(check);
		}
	}
	for (const entry of performance.getEntriesByType("resource") as PerformanceResourceTiming[]) {
		const { name, initiatorType } = entry;
		const isScript = initiatorType === "script";
		const acquire = isScript || moduleLinks.has(name);
		const observe = requests.size || plan.cdns || (isScript && plan.scriptSuffixes);
		if (!acquire && !observe) continue;
		const url = parseURL(name);
		if (acquire) {
			const source = url ?? parseURL(name, document.baseURI);
			if (source) external(source);
		}
		if (!observe || !url || !eligible(url)) continue;
		if (isScript && plan.scriptSuffixes && /^https?:\/\/[^/\\?#\s]/i.test(name))
			scriptSuffix(url, name);
		if (plan.cdns && isScript) packageAsset(url, "script");
		if (plan.cdns && initiatorType === "link") packageAsset(url, "stylesheet");
		if (!requests.size || url.port) continue;
		// Normalize only a numeric suffix on the first label. The remaining
		// hostname must match exactly, including every regional label.
		if (url.hostname.includes("{")) continue;
		const hosts = [url.hostname];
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

	// Only the document response can support a claim about the site itself.
	// Descriptions may contain identifiers. Never read or return them.
	if (plan.serverTiming?.length) {
		const metrics = (
			performance.getEntriesByType("navigation")[0] as PerformanceNavigationTiming | undefined
		)?.serverTiming;
		coverage.serverTiming = { available: !!metrics, truncated: (metrics?.length ?? 0) > 128 };
		if (metrics) {
			const names = new Set();
			for (let i = 0; i < Math.min(metrics.length, 128); i++) names.add(metrics[i].name);
			for (const check of plan.serverTiming)
				if (check.names.every((name) => names.has(name))) page[check.key] = true;
		}
	}

	// Count distinct CSS names so repeated overrides cannot inflate a signature.
	const scanCSS = plan.css?.length || plan.cssPatterns;
	const importsCSS =
		plan.cdns ||
		Object.values(plan.hosts).some((checks) => checks.some((c) => c.tag === "stylesheet"));
	if (scanCSS || importsCSS) {
		const css: NonNullable<Coverage["css"]> = (coverage.css = { unreadable: 0, truncated: false });
		const names = new Set();
		const matched = new Map();
		const checks = (plan.css ?? []).map((check) => ({ ...check, count: 0 }));
		let budget = 100000;

		function walk(owner: { cssRules?: CSSRuleList; href?: string | null }, depth: number) {
			let rules: CSSRuleList | undefined;
			try {
				rules = owner.cssRules;
			} catch {
				// Cross-origin stylesheets may be applied but inaccessible.
				css.unreadable++;
				return;
			}
			if (!rules?.length) return;
			if (depth > 32) {
				css.truncated = true;
				return;
			}
			for (let i = 0; i < rules.length; i++) {
				if (--budget < 0) {
					css.truncated = true;
					return;
				}
				const rule = rules[i] as CSSStyleRule;
				// CSSOM resolves strings and escapes. Inspect the declaration only,
				// without following the imported sheet or reading its contents.
				if (depth === 0 && importsCSS && rule.type === 3) {
					const href = (rules[i] as CSSImportRule).href;
					const url = href && href.length <= 8192 && parseURL(href, owner.href || document.baseURI);
					if (url && eligible(url) && url.href.length <= 8192) reference(url, "stylesheet");
					continue;
				}
				if (!scanCSS) continue;
				const style = rule.style;
				// Each selector contributes once per fingerprint, across all sheets.
				// Read only the indexed declaration, never full CSS text or computed styles.
				if (style && plan.cssPatterns) {
					const selector = rule.selectorText;
					if (selector && selector.length <= 128 && Object.hasOwn(plan.cssPatterns, selector)) {
						for (const { key, property, value, minimum } of plan.cssPatterns[selector]) {
							if (--budget < 0) {
								css.truncated = true;
								return;
							}
							if (page[key] || matched.get(key)?.has(selector)) continue;
							if (style.getPropertyValue(property).trim() !== value) continue;
							if (!matched.has(key)) matched.set(key, new Set());
							const seen = matched.get(key);
							seen.add(selector);
							if (seen.size >= minimum) page[key] = true;
						}
					}
				}
				for (let j = 0; checks.length && j < (style?.length ?? 0); j++) {
					if (--budget < 0) {
						css.truncated = true;
						return;
					}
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
				walk(rule, depth + 1);
			}
		}
		for (const sheets of [document.styleSheets, document.adoptedStyleSheets ?? []]) {
			// Firefox can expose an array-like stylesheet list without an iterator
			// in the extension world. Avoid copying the list before applying the budget.
			for (let index = 0; index < sheets.length; index++) {
				if (--budget < 0) {
					css.truncated = true;
					break;
				}
				walk(sheets[index], 0);
			}
		}
	}

	// DOM checks look for rendered elements. The pass above inspects rules
	// supplied by readable stylesheets, even when no element uses them.
	function accepts(element: Element) {
		return (
			element.localName !== "script" || !element.hasAttribute("src") || declarations.has(element)
		);
	}
	for (const [key, selector] of Object.entries(plan.selectors)) {
		const first = document.querySelector(selector);
		if (!first) continue;
		if (accepts(first)) page[key] = true;
		else {
			// An inactive copy can precede the actual loader.
			for (const match of document.querySelectorAll(selector)) {
				if (accepts(match)) {
					page[key] = true;
					break;
				}
			}
		}
	}

	// Only actual comments directly under document, html, head or body.
	const comments: Comment[] = [];
	if (plan.probes?.some((c) => c.probe.comment)) {
		const parents = [document, document.documentElement, document.head, document.body];
		for (const parent of parents) {
			if (!parent) continue;
			const children = parent.childNodes;
			if (children.length > 512) coverage.comments = { truncated: true };
			for (let i = 0; i < Math.min(512, children.length); i++) {
				const node = children[i] as Comment;
				if (node.nodeType === 8 && node.length <= 1024) comments.push(node);
			}
		}
	}
	comments.sort((a, b) => (a.compareDocumentPosition(b) & 4 ? -1 : 1));
	const commentText = comments.map((node) => node.data.trim().replace(/\s+/g, " "));

	const imports: Record<string, string>[] = [];
	if (plan.probes?.some((c) => c.probe.importMap)) {
		const maps = document.querySelectorAll('script[type="importmap" i]:not([src])');
		if (maps.length > 8) coverage.importMaps = { truncated: true };
		for (let i = 0; i < Math.min(8, maps.length); i++) {
			const raw = maps[i].textContent;
			if (raw.length > 65536) {
				coverage.importMaps = { truncated: true };
				continue;
			}
			try {
				const entries = JSON.parse(raw)?.imports;
				if (entries && typeof entries === "object" && !Array.isArray(entries))
					imports.push(entries);
			} catch {
				/* Ignore malformed declarations. */
			}
		}
	}
	// With scripting enabled the fallback is raw text. Never parse it as HTML.
	const fallbacks: string[] = [];
	if (plan.probes?.some((c) => c.probe.noscriptAll)) {
		const blocks = document.getElementsByTagName("noscript");
		if (blocks.length > 32) coverage.noscript = { truncated: true };
		for (let i = 0; i < Math.min(blocks.length, 32); i++) {
			const text = blocks[i].firstChild;
			if (text?.nodeType !== 3 || text.nextSibling) continue;
			if ((text as Text).length > 8192) coverage.noscript = { truncated: true };
			else fallbacks.push((text as Text).data);
		}
	}
	const attrs = [];

	for (const { key, probe } of plan.probes ?? []) {
		if (probe.comment) {
			const { start, end, paired } = probe.comment;
			if (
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
			for (const entries of imports) {
				const spec = probe.importMap;
				if (!Object.hasOwn(entries, spec) || typeof entries[spec] !== "string") continue;
				let url;
				try {
					url = new URL(entries[spec], document.baseURI);
				} catch {
					continue;
				}
				if (url.protocol === "https:" && packageAsset(url, "script", spec)) page[key] = true;
			}
		}
		if (probe.attributePrefixes) attrs.push({ key, prefixes: probe.attributePrefixes });
		const tokens = probe.noscriptAll;
		if (tokens && fallbacks.some((text) => tokens.every((token) => text.includes(token))))
			page[key] = true;
		// Each inline conjunction must occur in one script. Combining snippets
		// from unrelated widgets would create evidence absent from either widget.
		if (probe.inlineAll || probe.inlineAny) {
			if (
				scripts.some(
					({ code }) =>
						code &&
						(probe.inlineAll
							? probe.inlineAll.every((token) => code.includes(token))
							: probe.inlineAny!.some((token) => code.includes(token))),
				)
			)
				page[key] = true;
		}
		if (probe.classPrefix && /^[a-zA-Z0-9_-]+$/.test(probe.classPrefix)) {
			const candidates = document.querySelectorAll('[class*="' + probe.classPrefix + '"]');
			for (const el of candidates) {
				for (const token of el.classList) {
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
			for (const form of document.querySelectorAll<HTMLFormElement>(
				'form[action][method="post" i]',
			)) {
				let target;
				try {
					target = new URL(form.getAttribute("action")!, document.baseURI);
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
				if (form.querySelector('input[type="email" i][name="' + field + '"]')) {
					page[key] = true;
					break;
				}
			}
		}
		if (probe.cartForm) {
			for (const form of document.querySelectorAll<HTMLFormElement>("form[action]")) {
				let target;
				try {
					target = new URL(form.action);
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

	// Share one bounded element walk across all prefix checks.
	if (attrs.length) {
		const elements = document.getElementsByTagName("*");
		for (let i = 0; i < Math.min(elements.length, 400); i++)
			for (const attr of elements[i].getAttributeNames())
				for (const { key, prefixes } of attrs)
					if (prefixes.some((prefix) => attr.startsWith(prefix))) page[key] = true;
	}

	for (const el of document.querySelectorAll<HTMLLinkElement>(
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
		const images = document.images;
		coverage.images = { truncated: images.length > 400 };
		for (let i = 0; i < Math.min(400, images.length); i++) {
			const src = images[i].getAttribute("src");
			if (!src?.trim() || src.length > 8192) continue;
			let url;
			try {
				url = new URL(src, document.baseURI);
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
