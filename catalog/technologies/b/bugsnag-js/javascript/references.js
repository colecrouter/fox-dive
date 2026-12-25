// Reference data only. Adapted from readable and minified builds, with isolated function wrappers and formatting.
// See REFERENCES-LICENSE.txt for upstream notices.
/**
 * @package @bugsnag/browser
 * @version 9.1.0
 * @source https://unpkg.com/@bugsnag/browser@9.1.0/dist/bugsnag.js
 * @license MIT
 */

// hasNecessaryFields
/** @line 1410 */
(function (error) {
	return (
		(typeof error.name === "string" || typeof error.errorClass === "string") &&
		(typeof error.message === "string" || typeof error.errorMessage === "string")
	);
});
/** @line 1410 */
(function (e) {
	return (
		(typeof e.name == "string" || typeof e.errorClass == "string") &&
		(typeof e.message == "string" || typeof e.errorMessage == "string")
	);
});
/** @line 1410 */
(function (e) {
	return (
		("string" == typeof e.name || "string" == typeof e.errorClass) &&
		("string" == typeof e.message || "string" == typeof e.errorMessage)
	);
});

// getPrefixedConsole
/** @line 2101 */
(function () {
	var logger = {};
	var consoleLog = console.log;
	_$map_26(["debug", "info", "warn", "error"], function (method) {
		var consoleMethod = console[method];
		logger[method] =
			typeof consoleMethod === "function"
				? consoleMethod.bind(console, "[bugsnag]")
				: consoleLog.bind(console, "[bugsnag]");
	});
	return logger;
});
/** @line 2101 */
(function () {
	var e = {},
		r = console.log;
	return (
		R(["debug", "info", "warn", "error"], function (n) {
			var t = console[n];
			e[n] = typeof t == "function" ? t.bind(console, "[bugsnag]") : r.bind(console, "[bugsnag]");
		}),
		e
	);
});
/** @line 2101 */
(function () {
	var e = {},
		t = console.log;
	return (
		S(["debug", "info", "warn", "error"], function (n) {
			var r = console[n];
			e[n] = "function" == typeof r ? r.bind(console, "[bugsnag]") : t.bind(console, "[bugsnag]");
		}),
		e
	);
});

// getPrefixedConsole callback
/** @line 2104 */
(function (method) {
	var consoleMethod = console[method];
	logger[method] =
		typeof consoleMethod === "function"
			? consoleMethod.bind(console, "[bugsnag]")
			: consoleLog.bind(console, "[bugsnag]");
});
/** @line 2104 */
(function (n) {
	var t = console[n];
	e[n] = typeof t == "function" ? t.bind(console, "[bugsnag]") : r.bind(console, "[bugsnag]");
});
/** @line 2104 */
(function (n) {
	var r = console[n];
	e[n] = "function" == typeof r ? r.bind(console, "[bugsnag]") : t.bind(console, "[bugsnag]");
});

// relativeLocation
/** @line 3118 */
(function (url2, win) {
	var a = win.document.createElement("A");
	a.href = url2;
	return "" + a.pathname + a.search + a.hash;
});
/** @line 3118 */
(function (e, r) {
	var n = r.document.createElement("A");
	return ((n.href = e), "" + n.pathname + n.search + n.hash);
});

// stateChangeToMetadata
/** @line 3123 */
(function (win, state, title, url2) {
	var currentPath = relativeLocation(win.location.href, win);
	return {
		title,
		state,
		prevState: getCurrentState(win),
		to: url2 || currentPath,
		from: currentPath,
	};
});

// inline script ready-state handler
/** @line 3254 */
(function () {
	if (doc.readyState === "interactive") {
		html = getHtml();
		DOMContentLoaded = true;
	}
	try {
		prev.apply(this, arguments);
	} catch (e) {}
});
/** @line 3254 */
(function () {
	e.readyState === "interactive" && ((a = u()), (i = !0));
	try {
		s.apply(this, arguments);
	} catch {}
});
/** @line 3254 */
(function () {
	"interactive" === f.readyState && ((n = i()), (a = !0));
	try {
		s.apply(this, arguments);
	} catch (e) {}
});

// getCurrentScript
/** @line 3268 */
(function () {
	var script = doc.currentScript || _lastScript;
	if (!script && !DOMContentLoaded) {
		var scripts = doc.scripts || doc.getElementsByTagName("script");
		script = scripts[scripts.length - 1];
	}
	return script;
});

// getApiUrl
/** @line 3635 */
(function (config, endpoint, version2, win) {
	var isoDate = JSON.parse(JSON.stringify(/* @__PURE__ */ new Date()));
	var url2 = matchPageProtocol(config.endpoints[endpoint], win.location.protocol);
	return (
		url2 +
		"?apiKey=" +
		encodeURIComponent(config.apiKey) +
		"&payloadVersion=" +
		version2 +
		"&sentAt=" +
		encodeURIComponent(isoDate)
	);
});
/** @line 3635 */
(function (e, r, n, t) {
	var a = JSON.parse(JSON.stringify(new Date())),
		o = Pt(e.endpoints[r], t.location.protocol);
	return (
		o +
		"?apiKey=" +
		encodeURIComponent(e.apiKey) +
		"&payloadVersion=" +
		n +
		"&sentAt=" +
		encodeURIComponent(a)
	);
});
/** @line 3635 */
(function (e, t, n, r) {
	var o = JSON.parse(JSON.stringify(new Date()));
	return (
		e$(e.endpoints[t], r.location.protocol) +
		"?apiKey=" +
		encodeURIComponent(e.apiKey) +
		"&payloadVersion=" +
		n +
		"&sentAt=" +
		encodeURIComponent(o)
	);
});
