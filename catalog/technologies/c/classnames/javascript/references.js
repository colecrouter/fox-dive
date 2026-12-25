// Reference data only. Adapted from readable and minified builds, with isolated function wrappers and formatting.
// See REFERENCES-LICENSE.txt for upstream notices.
/**
 * @package classnames
 * @version 2.5.1
 * @source https://unpkg.com/classnames@2.5.1/index.js
 * @license MIT
 */
/** @line 8 */
(function () {
	"use strict";
	var hasOwn = {}.hasOwnProperty;
	function classNames() {
		var classes = "";
		for (var i = 0; i < arguments.length; i++) {
			var arg = arguments[i];
			if (arg) {
				classes = appendClass(classes, parseValue(arg));
			}
		}
		return classes;
	}
	function parseValue(arg) {
		if (typeof arg === "string" || typeof arg === "number") {
			return arg;
		}
		if (typeof arg !== "object") {
			return "";
		}
		if (Array.isArray(arg)) {
			return classNames.apply(null, arg);
		}
		if (
			arg.toString !== Object.prototype.toString &&
			!arg.toString.toString().includes("[native code]")
		) {
			return arg.toString();
		}
		var classes = "";
		for (var key in arg) {
			if (hasOwn.call(arg, key) && arg[key]) {
				classes = appendClass(classes, key);
			}
		}
		return classes;
	}
	function appendClass(value, newClass) {
		if (!newClass) {
			return value;
		}
		if (value) {
			return value + " " + newClass;
		}
		return value + newClass;
	}
	if (typeof module !== "undefined" && module.exports) {
		classNames.default = classNames;
		module.exports = classNames;
	} else if (typeof define === "function" && typeof define.amd === "object" && define.amd) {
		define("classnames", [], function () {
			return classNames;
		});
	} else {
		window.classNames = classNames;
	}
});
/** @line 8 */
(function () {
	"use strict";
	var n = {}.hasOwnProperty;
	function e() {
		for (var t = "", r = 0; r < arguments.length; r++) {
			var o = arguments[r];
			o && (t = f(t, i(o)));
		}
		return t;
	}
	function i(t) {
		if (typeof t == "string" || typeof t == "number") return t;
		if (typeof t != "object") return "";
		if (Array.isArray(t)) return e.apply(null, t);
		if (
			t.toString !== Object.prototype.toString &&
			!t.toString.toString().includes("[native code]")
		)
			return t.toString();
		var r = "";
		for (var o in t) n.call(t, o) && t[o] && (r = f(r, o));
		return r;
	}
	function f(t, r) {
		return r ? (t ? t + " " + r : t + r) : t;
	}
	typeof s < "u" && s.exports
		? ((e.default = e), (s.exports = e))
		: typeof define == "function" && typeof define.amd == "object" && define.amd
			? define("classnames", [], function () {
					return e;
				})
			: (window.classNames = e);
});
/** @line 8 */
(function (t) {
	if ("string" == typeof t || "number" == typeof t) return t;
	if ("object" != typeof t) return "";
	if (Array.isArray(t)) return r.apply(null, t);
	if (t.toString !== Object.prototype.toString && !t.toString.toString().includes("[native code]"))
		return t.toString();
	var o = "";
	for (var i in t) e.call(t, i) && t[i] && (o = n(o, i));
	return o;
});
/** @line 13 */
(function classNames() {
	var classes = "";
	for (var i = 0; i < arguments.length; i++) {
		var arg = arguments[i];
		if (arg) {
			classes = appendClass(classes, parseValue(arg));
		}
	}
	return classes;
});
/** @line 13 */
(function e() {
	for (var t = "", r = 0; r < arguments.length; r++) {
		var o = arguments[r];
		o && (t = f(t, i(o)));
	}
	return t;
});
/** @line 13 */
(function r() {
	for (var t = "", o = 0; o < arguments.length; o++) {
		var i = arguments[o];
		i &&
			(t = n(
				t,
				(function (t) {
					if ("string" == typeof t || "number" == typeof t) return t;
					if ("object" != typeof t) return "";
					if (Array.isArray(t)) return r.apply(null, t);
					if (
						t.toString !== Object.prototype.toString &&
						!t.toString.toString().includes("[native code]")
					)
						return t.toString();
					var o = "";
					for (var i in t) e.call(t, i) && t[i] && (o = n(o, i));
					return o;
				})(i),
			));
	}
	return t;
});
/** @line 26 */
(function parseValue(arg) {
	if (typeof arg === "string" || typeof arg === "number") {
		return arg;
	}
	if (typeof arg !== "object") {
		return "";
	}
	if (Array.isArray(arg)) {
		return classNames.apply(null, arg);
	}
	if (
		arg.toString !== Object.prototype.toString &&
		!arg.toString.toString().includes("[native code]")
	) {
		return arg.toString();
	}
	var classes = "";
	for (var key in arg) {
		if (hasOwn.call(arg, key) && arg[key]) {
			classes = appendClass(classes, key);
		}
	}
	return classes;
});
/** @line 26 */
(function i(t) {
	if (typeof t == "string" || typeof t == "number") return t;
	if (typeof t != "object") return "";
	if (Array.isArray(t)) return e.apply(null, t);
	if (t.toString !== Object.prototype.toString && !t.toString.toString().includes("[native code]"))
		return t.toString();
	var r = "";
	for (var o in t) n.call(t, o) && t[o] && (r = f(r, o));
	return r;
});
