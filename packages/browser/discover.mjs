// Serialized by chrome.scripting. Keep everything inside the function.
export function discover(
	plan,
	document = globalThis.document,
	location = globalThis.location,
	performance = globalThis.performance,
) {
	const scripts = [],
		seen = new Set();
	let overflow = 0,
		inline = 0,
		remaining = 2 * 1024 * 1024;
	function add(item) {
		if (scripts.length >= 300) {
			overflow++;
			return;
		}
		scripts.push(item);
	}
	const page = {};
	function external(raw, declared = false) {
		let u;
		try {
			u = new URL(raw, document.baseURI);
		} catch {
			return;
		}
		u.hash = "";
		if (seen.has(u.href)) return;
		seen.add(u.href);
		if (
			!["https:", "http:"].includes(u.protocol) ||
			u.username ||
			u.password ||
			u.href.length > 8192
		) {
			add({ label: u.protocol + " script", error: "Unsupported URL" });
			return;
		}
		if (declared) packageAsset(u, "script");
		add({ url: u.href, label: u.host + u.pathname.slice(-220) });
	}
	for (const el of document.scripts) {
		const type = el.type.split(";")[0].trim().toLowerCase();
		if (type && type !== "module" && !/^(application|text)\/(x-)?(java|ecma)script$/.test(type))
			continue;
		if (el.noModule) continue;
		if (el.hasAttribute("src")) {
			if (el.getAttribute("src").trim()) external(el.src, true);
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
		Array.from(document.querySelectorAll('link[rel="modulepreload"][href]'), (el) => el.href),
	);
	// Parse only known CDN hosts. Both acquisition paths set the same boolean,
	// so a link and its request cannot add separate votes for one package rule.
	function packageAsset(url, kind) {
		if (!plan.cdns || !Object.hasOwn(plan.cdns, url.host)) return;
		const provider = plan.cdns[url.host];
		if (!provider || url.username || url.password || !url.pathname.startsWith(provider.root))
			return;
		const path = url.pathname.slice(provider.root.length);
		// A scope belongs to the package. A trailing @ introduces a numeric
		// release (including partial releases), never another package or alias.
		const match =
			/^((?:@[a-z0-9][a-z0-9._-]*\/)?[a-z0-9][a-z0-9._-]*)(?:@(?:0|[1-9]\d*)(?:\.(?:0|[1-9]\d*)){0,2}(?:-[a-zA-Z0-9-]+(?:\.[a-zA-Z0-9-]+)*)?)?\/(.+)$/.exec(
				path,
			);
		if (!match || !Object.hasOwn(provider.packages, match[1])) return;
		const check = provider.packages[match[1]][kind],
			file = match[2];
		if (!check || !/^(?:[\w-][\w.-]*\/)*[\w-][\w.-]*$/.test(file)) return;
		if (kind === "script" ? !/\.m?js$/.test(file) : !file.endsWith(".css")) return;
		if (!check.files || check.files.includes(file)) page[check.key] = true;
	}
	// Timing entries describe resources already observed by the browser. Never
	// turn an image, beacon or fetch observation into a script acquisition.
	const requests = new Map();
	for (const check of plan.requests ?? []) {
		for (const host of check.hosts) {
			if (!requests.has(host)) requests.set(host, []);
			requests.get(host).push(check);
		}
	}
	for (const entry of performance.getEntriesByType("resource")) {
		if (entry.initiatorType === "script" || moduleLinks.has(entry.name)) external(entry.name);
		if (!requests.size && !plan.cdns) continue;
		let url;
		try {
			url = new URL(entry.name);
		} catch {
			continue;
		}
		if (!["https:", "http:"].includes(url.protocol)) continue;
		if (entry.initiatorType === "script") packageAsset(url, "script");
		if (entry.initiatorType === "link") packageAsset(url, "stylesheet");
		for (const check of requests.get(url.hostname) ?? []) {
			if (check.initiator && check.initiator !== entry.initiatorType) continue;
			if (check.path && check.path !== url.pathname) continue;
			if (check.prefix && !url.pathname.startsWith(check.prefix)) continue;
			page[check.key] = true;
		}
	}

	const coverage = {};
	// Only the document response can support a claim about the site itself.
	// Descriptions may contain identifiers. Never read or return them.
	if (plan.serverTiming?.length) {
		const metrics = performance.getEntriesByType("navigation")[0]?.serverTiming;
		coverage.serverTiming = { available: !!metrics, truncated: (metrics?.length ?? 0) > 128 };
		if (metrics) {
			const names = new Set();
			for (let i = 0; i < Math.min(metrics.length, 128); i++) names.add(metrics[i].name);
			for (const check of plan.serverTiming)
				if (check.names.every((name) => names.has(name))) page[check.key] = true;
		}
	}
	// Count distinct CSS names so repeated overrides cannot inflate a signature.
	if (plan.css?.length) {
		const css = (coverage.css = { unreadable: 0, truncated: false });
		const names = new Set();
		const checks = plan.css.map((check) => ({ ...check, count: 0 }));
		let budget = 100000;
		function walk(owner, depth) {
			let rules;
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
				const rule = rules[i];
				const style = rule.style;
				for (let j = 0; j < (style?.length ?? 0); j++) {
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
			for (const sheet of sheets) {
				if (--budget < 0) {
					css.truncated = true;
					break;
				}
				walk(sheet, 0);
			}
		}
	}
	for (const [key, selector] of Object.entries(plan.selectors)) {
		if (document.querySelector(selector)) page[key] = true;
	}
	// Each inline conjunction must occur in one script. Combining snippets
	// from unrelated widgets would create evidence absent from either widget.
	const attrs = [];
	for (const { key, probe } of plan.probes ?? []) {
		if (probe.attributePrefixes) attrs.push({ key, prefixes: probe.attributePrefixes });
		if (probe.inlineAll || probe.inlineAny) {
			if (
				scripts.some(
					({ code }) =>
						code &&
						(probe.inlineAll
							? probe.inlineAll.every((token) => code.includes(token))
							: probe.inlineAny.some((token) => code.includes(token))),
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
						suffix.length >= probe.min &&
						suffix.length <= probe.max &&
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
		if (probe.cartForm) {
			for (const form of document.querySelectorAll("form[action]")) {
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
	if (attrs.length) {
		const elements = document.getElementsByTagName("*");
		for (let i = 0; i < Math.min(elements.length, 400); i++)
			for (const attr of elements[i].getAttributeNames())
				for (const { key, prefixes } of attrs)
					if (prefixes.some((prefix) => attr.startsWith(prefix))) page[key] = true;
	}
	for (const el of document.querySelectorAll(
		'script[src],link[rel="stylesheet"][href],link[rel="modulepreload"][href],link[rel="preload"][href]',
	)) {
		let url;
		try {
			url = new URL(el.src || el.href);
		} catch {
			continue;
		}
		if (!["https:", "http:"].includes(url.protocol)) continue;
		if (el.rel === "stylesheet") packageAsset(url, "stylesheet");
		const { hostname: h, pathname: p } = url;
		for (const { key, contains } of plan.paths) {
			const start = p.indexOf(contains);
			if (start !== -1 && p.length > start + contains.length) page[key] = true;
		}
		for (const check of Object.hasOwn(plan.hosts, h) ? plan.hosts[h] : []) {
			if (check.tag === "script" && el.tagName !== "SCRIPT") continue;
			if (check.tag === "stylesheet" && el.rel !== "stylesheet") continue;
			if (check.path && p !== check.path) continue;
			if (check.prefix && !p.startsWith(check.prefix)) continue;
			page[check.key] = true;
		}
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
