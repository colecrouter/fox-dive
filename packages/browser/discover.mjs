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
	function external(raw) {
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
		add({ url: u.href, label: u.host + u.pathname.slice(-220) });
	}
	for (const el of document.scripts) {
		const type = el.type.split(";")[0].trim().toLowerCase();
		if (type && type !== "module" && !/^(application|text)\/(x-)?(java|ecma)script$/.test(type))
			continue;
		if (el.noModule) continue;
		if (el.hasAttribute("src")) {
			if (el.getAttribute("src").trim()) external(el.src);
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
	for (const entry of performance.getEntriesByType("resource")) {
		if (entry.initiatorType === "script" || moduleLinks.has(entry.name)) external(entry.name);
	}
	const page = {
		scoped: Array.from(document.querySelectorAll('[class*="svelte-"]')).some((el) =>
			Array.from(el.classList).some((c) => /^svelte-[a-z0-9]{5,10}$/.test(c) && /\d/.test(c)),
		),
	};
	for (const [key, selector] of Object.entries(plan.selectors)) {
		if (document.querySelector(selector)) page[key] = true;
	}
	for (const form of document.querySelectorAll("form[action]")) {
		try {
			const target = new URL(form.action);
			if (
				target.origin === location.origin &&
				/^\/(?:[a-z]{2}(?:-[a-z]{2})?\/)?cart(?:\/add(?:\.js)?)?\/?$/i.test(target.pathname)
			)
				page.shopifyCart = true;
		} catch {
			continue;
		}
	}
	const elements = document.getElementsByTagName("*");
	for (let i = 0; i < Math.min(elements.length, 400); i++)
		for (const key of elements[i].getAttributeNames()) {
			if (key.startsWith("data-astro-cid-")) page.astroScope = true;
			if (/^_ng(host|content)-/.test(key)) page.angularScope = true;
		}
	for (const item of scripts)
		if (item.code) {
			if (
				item.code.includes("self.__next_f.push") ||
				item.code.includes("self.__next_f=self.__next_f||[]")
			)
				page.nextFlight = true;
			if (item.code.includes("_$HY") && item.code.includes("completed")) page.solidBootstrap = true;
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
	return { scripts, overflow, host: location.host, page };
}
