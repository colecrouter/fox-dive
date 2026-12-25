// Reference data only. Adapted from readable and minified builds, with isolated function wrappers and formatting.
// See REFERENCES-LICENSE.txt for upstream notices.
/**
 * @package dompurify
 * @version 3.5.1
 * @source https://unpkg.com/dompurify@3.5.1/dist/purify.es.mjs
 * @license (MPL-2.0 OR Apache-2.0)
 */
/** @line 5 */
(function _arrayLikeToArray(r, a) {
	(null == a || a > r.length) && (a = r.length);
	for (var e = 0, n = Array(a); e < a; e++) n[e] = r[e];
	return n;
});
/** @line 5 */
(function fn(i, r) {
	(r == null || r > i.length) && (r = i.length);
	for (var a = 0, c = Array(r); a < r; a++) c[a] = i[a];
	return c;
});
/** @line 10 */
(function _iterableToArrayLimit(r, t) {
	var e =
		null == r ? null : ("undefined" != typeof Symbol && r[Symbol.iterator]) || r["@@iterator"];
	if (
		Array.isArray(r) &&
		(null == e ||
			e === ("undefined" != typeof Symbol && [][Symbol.iterator]) ||
			e === []["@@iterator"])
	)
		return r;
	if (null != e) {
		var l,
			n,
			i,
			a,
			u = [],
			o = true,
			f = false;
		try {
			if (((i = (e = e.call(r)).next), 0 === t)) {
				if (Object(e) !== e) return;
				o = false;
			} else for (; !(o = (l = i.call(e)).done) && (u.push(l.value), u.length !== t); o = true);
		} catch (r2) {
			((f = true), (n = r2));
		} finally {
			try {
				if (!o && null != e.return && ((a = e.return()), Object(a) !== a)) return;
			} finally {
				if (f) throw n;
			}
		}
		return u;
	}
});
/** @line 10 */
(function Mo(i, r) {
	var a = i == null ? null : (typeof Symbol < "u" && i[Symbol.iterator]) || i["@@iterator"];
	if (
		Array.isArray(i) &&
		(a == null || a === (typeof Symbol < "u" && [][Symbol.iterator]) || a === []["@@iterator"])
	)
		return i;
	if (a != null) {
		var c,
			p,
			m,
			_,
			k = [],
			L = !0,
			U = !1;
		try {
			if (((m = (a = a.call(i)).next), r === 0)) {
				if (Object(a) !== a) return;
				L = !1;
			} else for (; !(L = (c = m.call(a)).done) && (k.push(c.value), k.length !== r); L = !0);
		} catch (C) {
			((U = !0), (p = C));
		} finally {
			try {
				if (!L && a.return != null && ((_ = a.return()), Object(_) !== _)) return;
			} finally {
				if (U) throw p;
			}
		}
		return k;
	}
});
/** @line 39 */
(function _unsupportedIterableToArray(r, a) {
	if (r) {
		if ("string" == typeof r) return _arrayLikeToArray(r, a);
		var t = {}.toString.call(r).slice(8, -1);
		return (
			"Object" === t && r.constructor && (t = r.constructor.name),
			"Map" === t || "Set" === t
				? Array.from(r)
				: "Arguments" === t || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t)
					? _arrayLikeToArray(r, a)
					: void 0
		);
	}
});
/** @line 39 */
(function ko(i, r) {
	if (i) {
		if (typeof i == "string") return fn(i, r);
		var a = {}.toString.call(i).slice(8, -1);
		return (
			a === "Object" && i.constructor && (a = i.constructor.name),
			a === "Map" || a === "Set"
				? Array.from(i)
				: a === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(a)
					? fn(i, r)
					: void 0
		);
	}
});
/** @line 46 */
(function AsyncGenerator(e) {
	var t, n;
	function resume(t2, n2) {
		try {
			var r = e[t2](n2),
				o = r.value,
				u = o instanceof _OverloadYield;
			Promise.resolve(u ? o.v : o).then(
				function (n3) {
					if (u) {
						var i = "return" === t2 && o.k ? t2 : "next";
						if (!o.k || n3.done) return resume(i, n3);
						n3 = e[i](n3).value;
					}
					settle(!!r.done, n3);
				},
				function (e2) {
					resume("throw", e2);
				},
			);
		} catch (e2) {
			settle(2, e2);
		}
	}
	function settle(e2, r) {
		(2 === e2
			? t.reject(r)
			: t.resolve({
					value: r,
					done: e2,
				}),
			(t = t.next) ? resume(t.key, t.arg) : (n = null));
	}
	((this._invoke = function (e2, r) {
		return new Promise(function (o, u) {
			var i = {
				key: e2,
				arg: r,
				resolve: o,
				reject: u,
				next: null,
			};
			n ? (n = n.next = i) : ((t = n = i), resume(e2, r));
		});
	}),
		"function" != typeof e.return && (this.return = void 0));
});
/** @line 46 */
(function Yt(i) {
	var r, a;
	function c(m, _) {
		try {
			var k = i[m](_),
				L = k.value,
				U = L instanceof Co;
			Promise.resolve(U ? L.v : L).then(
				function (C) {
					if (U) {
						var tt = m === "return" && L.k ? m : "next";
						if (!L.k || C.done) return c(tt, C);
						C = i[tt](C).value;
					}
					p(!!k.done, C);
				},
				function (C) {
					c("throw", C);
				},
			);
		} catch (C) {
			p(2, C);
		}
	}
	function p(m, _) {
		(m === 2 ? r.reject(_) : r.resolve({ value: _, done: m }),
			(r = r.next) ? c(r.key, r.arg) : (a = null));
	}
	((this._invoke = function (m, _) {
		return new Promise(function (k, L) {
			var U = { key: m, arg: _, resolve: k, reject: L, next: null };
			a ? (a = a.next = U) : ((r = a = U), c(m, _));
		});
	}),
		typeof i.return != "function" && (this.return = void 0));
});
/** @line 48 */
(function resume(t2, n2) {
	try {
		var r = e[t2](n2),
			o = r.value,
			u = o instanceof _OverloadYield;
		Promise.resolve(u ? o.v : o).then(
			function (n3) {
				if (u) {
					var i = "return" === t2 && o.k ? t2 : "next";
					if (!o.k || n3.done) return resume(i, n3);
					n3 = e[i](n3).value;
				}
				settle(!!r.done, n3);
			},
			function (e2) {
				resume("throw", e2);
			},
		);
	} catch (e2) {
		settle(2, e2);
	}
});
/** @line 48 */
(function c(m, _) {
	try {
		var k = i[m](_),
			L = k.value,
			U = L instanceof Co;
		Promise.resolve(U ? L.v : L).then(
			function (C) {
				if (U) {
					var tt = m === "return" && L.k ? m : "next";
					if (!L.k || C.done) return c(tt, C);
					C = i[tt](C).value;
				}
				p(!!k.done, C);
			},
			function (C) {
				c("throw", C);
			},
		);
	} catch (C) {
		p(2, C);
	}
});
/** @line 51 */
(function (n3) {
	if (u) {
		var i = "return" === t2 && o.k ? t2 : "next";
		if (!o.k || n3.done) return resume(i, n3);
		n3 = e[i](n3).value;
	}
	settle(!!r.done, n3);
});
/** @line 51 */
(function (C) {
	if (U) {
		var tt = m === "return" && L.k ? m : "next";
		if (!L.k || C.done) return c(tt, C);
		C = i[tt](C).value;
	}
	p(!!k.done, C);
});
/** @line 65 */
(function settle(e2, r) {
	(2 === e2
		? t.reject(r)
		: t.resolve({
				value: r,
				done: e2,
			}),
		(t = t.next) ? resume(t.key, t.arg) : (n = null));
});
/** @line 65 */
(function p(m, _) {
	(m === 2 ? r.reject(_) : r.resolve({ value: _, done: m }),
		(r = r.next) ? c(r.key, r.arg) : (a = null));
});
/** @line 71 */
(function (e2, r) {
	return new Promise(function (o, u) {
		var i = {
			key: e2,
			arg: r,
			resolve: o,
			reject: u,
			next: null,
		};
		n ? (n = n.next = i) : ((t = n = i), resume(e2, r));
	});
});
/** @line 72 */
(function (o, u) {
	var i = {
		key: e2,
		arg: r,
		resolve: o,
		reject: u,
		next: null,
	};
	n ? (n = n.next = i) : ((t = n = i), resume(e2, r));
});
/** @line 111 */
(function apply2(func, thisArg) {
	for (
		var _len = arguments.length, args = new Array(_len > 2 ? _len - 2 : 0), _key = 2;
		_key < _len;
		_key++
	)
		args[_key - 2] = arguments[_key];
	return func.apply(thisArg, args);
});
/** @line 111 */
(function (t, e) {
	for (var n = arguments.length, r = Array(n > 2 ? n - 2 : 0), o = 2; o < n; o++)
		r[o - 2] = arguments[o];
	return t.apply(e, r);
});
/** @line 115 */
(function construct2(Func) {
	for (
		var _len2 = arguments.length, args = new Array(_len2 > 1 ? _len2 - 1 : 0), _key2 = 1;
		_key2 < _len2;
		_key2++
	)
		args[_key2 - 1] = arguments[_key2];
	return new Func(...args);
});
/** @line 115 */
(function (t) {
	for (var e = arguments.length, n = Array(e > 1 ? e - 1 : 0), r = 1; r < e; r++)
		n[r - 1] = arguments[r];
	return new t(...n);
});
/** @line 157 */
(function unapply(func) {
	return function (thisArg) {
		for (
			var _len3 = arguments.length, args = new Array(_len3 > 1 ? _len3 - 1 : 0), _key3 = 1;
			_key3 < _len3;
			_key3++
		)
			args[_key3 - 1] = arguments[_key3];
		return apply(func, thisArg, args);
	};
});
/** @line 157 */
(function K(t) {
	return function (e) {
		for (var n = arguments.length, r = Array(n > 1 ? n - 1 : 0), o = 1; o < n; o++)
			r[o - 1] = arguments[o];
		return g(t, e, r);
	};
});
/** @line 158 */
(function (thisArg) {
	for (
		var _len3 = arguments.length, args = new Array(_len3 > 1 ? _len3 - 1 : 0), _key3 = 1;
		_key3 < _len3;
		_key3++
	)
		args[_key3 - 1] = arguments[_key3];
	return apply(func, thisArg, args);
});
/** @line 158 */
(function (e) {
	for (var n = arguments.length, r = Array(n > 1 ? n - 1 : 0), o = 1; o < n; o++)
		r[o - 1] = arguments[o];
	return g(t, e, r);
});
/** @line 169 */
(function unconstruct(Func) {
	return function () {
		for (var _len4 = arguments.length, args = new Array(_len4), _key4 = 0; _key4 < _len4; _key4++)
			args[_key4] = arguments[_key4];
		return construct(Func, args);
	};
});
/** @line 169 */
(function X(t) {
	return function () {
		for (var e = arguments.length, n = Array(e), r = 0; r < e; r++) n[r] = arguments[r];
		return b(t, n);
	};
});
/** @line 170 */
(function () {
	for (var _len4 = arguments.length, args = new Array(_len4), _key4 = 0; _key4 < _len4; _key4++)
		args[_key4] = arguments[_key4];
	return construct(Func, args);
});
/** @line 170 */
(function () {
	for (var e = arguments.length, n = Array(e), r = 0; r < e; r++) n[r] = arguments[r];
	return b(t, n);
});
/** @line 183 */
(function addToSet(set, array) {
	let transformCaseFunc =
		arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : stringToLowerCase;
	if (setPrototypeOf) setPrototypeOf(set, null);
	if (!arrayIsArray(array)) return set;
	let l = array.length;
	while (l--) {
		let element = array[l];
		if (typeof element === "string") {
			const lcElement = transformCaseFunc(element);
			if (lcElement !== element) {
				if (!isFrozen(array)) array[l] = lcElement;
				element = lcElement;
			}
		}
		set[element] = true;
	}
	return set;
});
/** @line 183 */
(function d(i, r) {
	let a = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : K;
	if ((pn && pn(i, null), !_t(r))) return i;
	let c = r.length;
	for (; c--;) {
		let p = r[c];
		if (typeof p == "string") {
			let m = a(p);
			m !== p && (zo(r) || (r[c] = m), (p = m));
		}
		i[p] = !0;
	}
	return i;
});
/** @line 183 */
(function V(t, e) {
	let n = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : L;
	if ((c && c(t, null), !_(e))) return t;
	let r = e.length;
	for (; r--;) {
		let o = e[r];
		if ("string" == typeof o) {
			let t = n(o);
			t !== o && (s(e) || (e[r] = t), (o = t));
		}
		t[o] = !0;
	}
	return t;
});
/** @line 207 */
(function cleanArray(array) {
	for (let index = 0; index < array.length; index++)
		if (!objectHasOwnProperty(array, index)) array[index] = null;
	return array;
});
/** @line 217 */
(function clone(object) {
	const newObject = create(null);
	for (const _ref2 of entries(object)) {
		var _ref3 = _slicedToArray(_ref2, 2);
		const property = _ref3[0];
		const value = _ref3[1];
		if (objectHasOwnProperty(object, property)) {
			if (arrayIsArray(value)) newObject[property] = cleanArray(value);
			else if (value && typeof value === "object" && value.constructor === Object)
				newObject[property] = clone(value);
			else newObject[property] = value;
		}
	}
	return newObject;
});
/** @line 217 */
(function $t(i) {
	let r = Q(null);
	for (let c of wn(i)) {
		var a = xo(c, 2);
		let p = a[0],
			m = a[1];
		N(i, p) &&
			(_t(m)
				? (r[p] = Xo(m))
				: m && typeof m == "object" && m.constructor === Object
					? (r[p] = $t(m))
					: (r[p] = m));
	}
	return r;
});
/** @line 217 */
(function Z(t) {
	let e = h(null);
	for (let r of a(t)) {
		var n =
			(function (t) {
				var e = null == t ? null : ("u" > typeof Symbol && t[Symbol.iterator]) || t["@@iterator"];
				if (
					Array.isArray(t) &&
					(null == e || e === ("u" > typeof Symbol && [][Symbol.iterator]) || void 0 === e)
				)
					return t;
				if (null != e) {
					var n,
						r,
						o,
						i,
						l = [],
						a = !0,
						u = !1;
					try {
						((o = (e = e.call(t)).next), !1);
						for (; !(a = (n = o.call(e)).done) && (l.push(n.value), 2 !== l.length); a = !0);
					} catch (t) {
						((u = !0), (r = t));
					} finally {
						try {
							if (!a && null != e.return && ((i = e.return()), Object(i) !== i)) return;
						} finally {
							if (u) throw r;
						}
					}
					return l;
				}
			})(r) ||
			(function (t) {
				if (t) {
					if ("string" == typeof t) return i(t, 2);
					var e = {}.toString.call(t).slice(8, -1);
					return (
						"Object" === e && t.constructor && (e = t.constructor.name),
						"Map" === e || "Set" === e
							? Array.from(t)
							: "Arguments" === e || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(e)
								? i(t, 2)
								: void 0
					);
				}
			})(r) ||
			(function () {
				throw TypeError(
					"Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.",
				);
			})();
		let o = n[0],
			l = n[1];
		W(t, o) &&
			(_(l)
				? (e[o] = (function (t) {
						for (let e = 0; e < t.length; e++) W(t, e) || (t[e] = null);
						return t;
					})(l))
				: l && "object" == typeof l && l.constructor === Object
					? (e[o] = Z(l))
					: (e[o] = l));
	}
	return e;
});
/** @line 237 */
(function cloneSet(set) {
	const newSet = create(null);
	const keys = objectKeys(set);
	let l = keys.length;
	while (l--) newSet[keys[l]] = set[keys[l]];
	return newSet;
});
/** @line 237 */
(function Nt(i) {
	let r = Q(null),
		a = Uo(i),
		c = a.length;
	for (; c--;) r[a[c]] = i[a[c]];
	return r;
});
/** @line 250 */
(function stringifyValue(value) {
	switch (typeof value) {
		case "string":
			return value;
		case "number":
			return numberToString(value);
		case "boolean":
			return booleanToString(value);
		case "bigint":
			return bigintToString ? bigintToString(value) : "0";
		case "symbol":
			return symbolToString ? symbolToString(value) : "Symbol()";
		case "undefined":
			return objectToString(value);
		case "function":
		case "object": {
			if (value === null) return objectToString(value);
			const valueAsRecord = value;
			const valueToString = lookupGetter(valueAsRecord, "toString");
			if (typeof valueToString === "function") {
				const stringified = valueToString(valueAsRecord);
				return typeof stringified === "string" ? stringified : objectToString(stringified);
			}
			return objectToString(value);
		}
		default:
			return objectToString(value);
	}
});
/** @line 250 */
(function Ko(i) {
	switch (typeof i) {
		case "string":
			return i;
		case "number":
			return jo(i);
		case "boolean":
			return Vo(i);
		case "bigint":
			return Tn ? Tn(i) : "0";
		case "symbol":
			return gn ? gn(i) : "Symbol()";
		case "undefined":
			return wt(i);
		case "function":
		case "object": {
			if (i === null) return wt(i);
			let r = i,
				a = P(r, "toString");
			if (typeof a == "function") {
				let c = a(r);
				return typeof c == "string" ? c : wt(c);
			}
			return wt(i);
		}
		default:
			return wt(i);
	}
});
/** @line 279 */
(function lookupGetter(object, prop) {
	while (object !== null) {
		const desc = getOwnPropertyDescriptor(object, prop);
		if (desc) {
			if (desc.get) return unapply(desc.get);
			if (typeof desc.value === "function") return unapply(desc.value);
		}
		object = getPrototypeOf(object);
	}
	function fallbackValue() {
		return null;
	}
	return fallbackValue;
});
/** @line 279 */
(function P(i, r) {
	for (; i !== null;) {
		let c = vn(i, r);
		if (c) {
			if (c.get) return g(c.get);
			if (typeof c.value == "function") return g(c.value);
		}
		i = Nn(i);
	}
	function a() {
		return null;
	}
	return a;
});
/** @line 279 */
(function Q(t, e) {
	for (; null !== t;) {
		let n = p(t, e);
		if (n) {
			if (n.get) return K(n.get);
			if ("function" == typeof n.value) return K(n.value);
		}
		t = f(t);
	}
	return function () {
		return null;
	};
});
/** @line 304 */
(function lookupAccessor(object, prop) {
	while (object !== null) {
		const desc = getOwnPropertyDescriptor(object, prop);
		if (desc) return desc.get ? unapply(desc.get) : null;
		object = getPrototypeOf(object);
	}
	return null;
});
/** @line 304 */
(function qo(i, r) {
	for (; i !== null;) {
		let a = vn(i, r);
		if (a) return a.get ? g(a.get) : null;
		i = Nn(i);
	}
	return null;
});
/** @line 1035 */
(function _createTrustedTypesPolicy2(trustedTypes, purifyHostElement) {
	if (typeof trustedTypes !== "object" || typeof trustedTypes.createPolicy !== "function")
		return null;
	let suffix = null;
	const ATTR_NAME = "data-tt-policy-suffix";
	if (purifyHostElement && purifyHostElement.hasAttribute(ATTR_NAME))
		suffix = purifyHostElement.getAttribute(ATTR_NAME);
	const policyName = "dompurify" + (suffix ? "#" + suffix : "");
	try {
		return trustedTypes.createPolicy(policyName, {
			createHTML(html2) {
				return html2;
			},
			createScriptURL(scriptUrl) {
				return scriptUrl;
			},
		});
	} catch (_) {
		console.warn("TrustedTypes policy " + policyName + " could not be created.");
		return null;
	}
});
/** @line 1035 */
(function (r, a) {
	if (typeof r != "object" || typeof r.createPolicy != "function") return null;
	let c = null,
		p = "data-tt-policy-suffix";
	a && a.hasAttribute(p) && (c = a.getAttribute(p));
	let m = "dompurify" + (c ? "#" + c : "");
	try {
		return r.createPolicy(m, {
			createHTML(_) {
				return _;
			},
			createScriptURL(_) {
				return _;
			},
		});
	} catch {
		return (console.warn("TrustedTypes policy " + m + " could not be created."), null);
	}
});
/** @line 1035 */
(function (t, e) {
	if ("object" != typeof t || "function" != typeof t.createPolicy) return null;
	let n = null,
		r = "data-tt-policy-suffix";
	e && e.hasAttribute(r) && (n = e.getAttribute(r));
	let o = "dompurify" + (n ? "#" + n : "");
	try {
		return t.createPolicy(o, { createHTML: (t) => t, createScriptURL: (t) => t });
	} catch (t) {
		return (console.warn("TrustedTypes policy " + o + " could not be created."), null);
	}
});
/** @line 1077 */
(function _resolveSetOption2(cfg, key, fallback, options) {
	return objectHasOwnProperty(cfg, key) && arrayIsArray(cfg[key])
		? addToSet(options.base ? cloneSet(options.base) : {}, cfg[key], options.transform)
		: fallback;
});
/** @line 1088 */
(function _resolveObjectOption2(cfg, key, fallback) {
	const value = objectHasOwnProperty(cfg, key) ? cfg[key] : void 0;
	return value && typeof value === "object" ? clone(value) : fallback;
});
/** @line 1088 */
(function (r, a, c) {
	let p = N(r, a) ? r[a] : void 0;
	return p && typeof p == "object" ? $t(p) : c;
});
/** @line 1088 */
(function (t, e, n) {
	let r = W(t, e) ? t[e] : void 0;
	return r && "object" == typeof r ? Z(r) : n;
});
/** @line 1092 */
(function createDOMPurify() {
	let window2 = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : getGlobal();
	const DOMPurify = (root) => createDOMPurify(root);
	DOMPurify.version = "3.5.1";
	DOMPurify.removed = [];
	if (
		!window2 ||
		!window2.document ||
		window2.document.nodeType !== NODE_TYPE.document ||
		!window2.Element
	) {
		DOMPurify.isSupported = false;
		return DOMPurify;
	}
	let document = window2.document;
	const originalDocument = document;
	const currentScript = originalDocument.currentScript;
	const HTMLTemplateElement = window2.HTMLTemplateElement,
		Node = window2.Node,
		Element = window2.Element,
		NodeFilter = window2.NodeFilter,
		DOMParser = window2.DOMParser,
		MutationObserver = window2.MutationObserver,
		trustedTypes = window2.trustedTypes;
	const ElementPrototype = Element.prototype;
	const remove = lookupGetter(ElementPrototype, "remove");
	const removeChild = lookupGetter(ElementPrototype, "removeChild");
	const removeAttributeNode = lookupGetter(ElementPrototype, "removeAttributeNode");
	const getNextSibling = lookupGetter(ElementPrototype, "nextSibling");
	const getChildNodes = lookupGetter(ElementPrototype, "childNodes");
	const getParentNode = lookupGetter(ElementPrototype, "parentNode");
	const getShadowRoot = lookupGetter(ElementPrototype, "shadowRoot");
	const getAttributes = lookupGetter(ElementPrototype, "attributes");
	const getNodeType = Node && Node.prototype ? lookupGetter(Node.prototype, "nodeType") : null;
	const getNodeName = Node && Node.prototype ? lookupGetter(Node.prototype, "nodeName") : null;
	const getOwnerDocument =
		Node && Node.prototype ? lookupGetter(Node.prototype, "ownerDocument") : null;
	const _readNodeType = function _readNodeType2(node) {
		return getNodeType ? getNodeType(node) : node.nodeType;
	};
	const _readNodeName = function _readNodeName2(node) {
		return getNodeName ? getNodeName(node) : node.nodeName;
	};
	const getNamespaceURI = lookupAccessor(ElementPrototype, "namespaceURI");
	const _readNamespaceURI = function _readNamespaceURI2(element) {
		return getNamespaceURI ? getNamespaceURI(element) : element.namespaceURI;
	};
	const _readAttributes = function _readAttributes2(node) {
		return _readNodeType(node) === NODE_TYPE.element ? getAttributes(node) : null;
	};
	if (typeof HTMLTemplateElement === "function") {
		const template = document.createElement("template");
		if (template.content && template.content.ownerDocument)
			document = template.content.ownerDocument;
	}
	let trustedTypesPolicy;
	let emptyHTML = "";
	let defaultTrustedTypesPolicy;
	let defaultTrustedTypesPolicyResolved = false;
	let IN_TRUSTED_TYPES_POLICY = 0;
	const _assertNotInTrustedTypesPolicy = function _assertNotInTrustedTypesPolicy2() {
		if (IN_TRUSTED_TYPES_POLICY > 0)
			throw typeErrorCreate(
				'A configured TRUSTED_TYPES_POLICY callback (createHTML or createScriptURL) must not call DOMPurify.sanitize, as that causes infinite recursion. Do not pass a policy whose callbacks wrap DOMPurify as TRUSTED_TYPES_POLICY; see the "DOMPurify and Trusted Types" section of the README.',
			);
	};
	const _createTrustedHTML = function _createTrustedHTML2(html2) {
		_assertNotInTrustedTypesPolicy();
		IN_TRUSTED_TYPES_POLICY++;
		try {
			return trustedTypesPolicy.createHTML(html2);
		} finally {
			IN_TRUSTED_TYPES_POLICY--;
		}
	};
	const _signOutput = function _signOutput2(html2) {
		return trustedTypesPolicy && RETURN_TRUSTED_TYPE ? _createTrustedHTML(html2) : html2;
	};
	const _createTrustedScriptURL = function _createTrustedScriptURL2(scriptUrl) {
		_assertNotInTrustedTypesPolicy();
		IN_TRUSTED_TYPES_POLICY++;
		try {
			return trustedTypesPolicy.createScriptURL(scriptUrl);
		} finally {
			IN_TRUSTED_TYPES_POLICY--;
		}
	};
	const _getDefaultTrustedTypesPolicy = function _getDefaultTrustedTypesPolicy2() {
		if (!defaultTrustedTypesPolicyResolved) {
			defaultTrustedTypesPolicy = _createTrustedTypesPolicy(trustedTypes, currentScript);
			defaultTrustedTypesPolicyResolved = true;
		}
		return defaultTrustedTypesPolicy;
	};
	const _document = document,
		implementation = _document.implementation,
		createNodeIterator = _document.createNodeIterator,
		createDocumentFragment = _document.createDocumentFragment,
		getElementsByTagName = _document.getElementsByTagName;
	const importNode = originalDocument.importNode;
	let hooks = _createHooksMap();
	DOMPurify.isSupported =
		typeof entries === "function" &&
		typeof getParentNode === "function" &&
		implementation &&
		implementation.createHTMLDocument !== void 0;
	const MUSTACHE_EXPR$1 = MUSTACHE_EXPR,
		ERB_EXPR$1 = ERB_EXPR,
		TMPLIT_EXPR$1 = TMPLIT_EXPR,
		DATA_ATTR$1 = DATA_ATTR,
		ARIA_ATTR$1 = ARIA_ATTR,
		IS_SCRIPT_OR_DATA$1 = IS_SCRIPT_OR_DATA,
		ATTR_WHITESPACE$1 = ATTR_WHITESPACE,
		CUSTOM_ELEMENT$1 = CUSTOM_ELEMENT;
	let IS_ALLOWED_URI$1 = IS_ALLOWED_URI;
	let ALLOWED_TAGS = null;
	const DEFAULT_ALLOWED_TAGS = addToSet({}, [
		...html$1,
		...svg$1,
		...svgFilters,
		...mathMl$1,
		...text,
	]);
	let ALLOWED_ATTR = null;
	const DEFAULT_ALLOWED_ATTR = addToSet({}, [...html, ...svg, ...mathMl, ...xml]);
	let CUSTOM_ELEMENT_HANDLING = null;
	let FORBID_TAGS = null;
	let FORBID_ATTR = null;
	const EXTRA_ELEMENT_HANDLING = Object.seal(
		create(null, {
			tagCheck: {
				writable: true,
				configurable: false,
				enumerable: true,
				value: null,
			},
			attributeCheck: {
				writable: true,
				configurable: false,
				enumerable: true,
				value: null,
			},
		}),
	);
	let ALLOW_ARIA_ATTR = true;
	let ALLOW_DATA_ATTR = true;
	let ALLOW_UNKNOWN_PROTOCOLS = false;
	let ALLOW_SELF_CLOSE_IN_ATTR = true;
	let SAFE_FOR_TEMPLATES = false;
	let SAFE_FOR_XML = true;
	let WHOLE_DOCUMENT = false;
	let SET_CONFIG = false;
	let SET_CONFIG_ALLOWED_TAGS = null;
	let SET_CONFIG_ALLOWED_ATTR = null;
	let FORCE_BODY = false;
	let RETURN_DOM = false;
	let RETURN_DOM_FRAGMENT = false;
	let RETURN_TRUSTED_TYPE = false;
	let SANITIZE_DOM = true;
	let SANITIZE_NAMED_PROPS = false;
	const SANITIZE_NAMED_PROPS_PREFIX = "user-content-";
	let KEEP_CONTENT = true;
	let IN_PLACE = false;
	let IN_PLACE_VISITED = null;
	let IN_PLACE_RETURNS = null;
	let USE_PROFILES = false;
	let FORBID_CONTENTS = null;
	const DEFAULT_FORBID_CONTENTS = addToSet({}, [
		"annotation-xml",
		"audio",
		"colgroup",
		"desc",
		"foreignobject",
		"head",
		"iframe",
		"math",
		"mi",
		"mn",
		"mo",
		"ms",
		"mtext",
		"noembed",
		"noframes",
		"noscript",
		"plaintext",
		"script",
		"selectedcontent",
		"style",
		"svg",
		"template",
		"thead",
		"title",
		"video",
		"xmp",
	]);
	let DATA_URI_TAGS = null;
	const DEFAULT_DATA_URI_TAGS = addToSet({}, ["audio", "video", "img", "source", "image", "track"]);
	let URI_SAFE_ATTRIBUTES = null;
	const DEFAULT_URI_SAFE_ATTRIBUTES = addToSet({}, [
		"alt",
		"class",
		"for",
		"id",
		"label",
		"name",
		"pattern",
		"placeholder",
		"role",
		"summary",
		"title",
		"value",
		"style",
		"xmlns",
	]);
	const MATHML_NAMESPACE = "http://www.w3.org/1998/Math/MathML";
	const SVG_NAMESPACE = "http://www.w3.org/2000/svg";
	const HTML_NAMESPACE = "http://www.w3.org/1999/xhtml";
	let NAMESPACE = HTML_NAMESPACE;
	let IS_EMPTY_INPUT = false;
	let ALLOWED_NAMESPACES = null;
	const DEFAULT_ALLOWED_NAMESPACES = addToSet(
		{},
		[MATHML_NAMESPACE, SVG_NAMESPACE, HTML_NAMESPACE],
		stringToString,
	);
	const DEFAULT_MATHML_TEXT_INTEGRATION_POINTS = freeze(
		addToSet({}, ["mi", "mo", "mn", "ms", "mtext"]),
	);
	let MATHML_TEXT_INTEGRATION_POINTS = null;
	const DEFAULT_HTML_INTEGRATION_POINTS = freeze(addToSet({}, ["annotation-xml"]));
	let HTML_INTEGRATION_POINTS = null;
	const DEFAULT_CUSTOM_ELEMENT_HANDLING = freeze(create(null));
	const COMMON_SVG_AND_HTML_ELEMENTS = addToSet({}, ["title", "style", "font", "a", "script"]);
	let PARSER_MEDIA_TYPE = null;
	const SUPPORTED_PARSER_MEDIA_TYPES = ["application/xhtml+xml", "text/html"];
	const DEFAULT_PARSER_MEDIA_TYPE = "text/html";
	let transformCaseFunc = null;
	let CONFIG = null;
	let ACTIVE_CONFIG = null;
	const formElement = document.createElement("form");
	const isRegexOrFunction = function isRegexOrFunction2(testValue) {
		return testValue instanceof RegExp || testValue instanceof Function;
	};
	const _parseConfig = function _parseConfig2() {
		let cfg = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : {};
		if (!cfg || typeof cfg !== "object") cfg = {};
		cfg = clone(cfg);
		PARSER_MEDIA_TYPE =
			SUPPORTED_PARSER_MEDIA_TYPES.indexOf(cfg.PARSER_MEDIA_TYPE) === -1
				? DEFAULT_PARSER_MEDIA_TYPE
				: cfg.PARSER_MEDIA_TYPE;
		transformCaseFunc =
			PARSER_MEDIA_TYPE === "application/xhtml+xml" ? stringToString : stringToLowerCase;
		ALLOWED_TAGS = _resolveSetOption(cfg, "ALLOWED_TAGS", DEFAULT_ALLOWED_TAGS, {
			transform: transformCaseFunc,
		});
		ALLOWED_ATTR = _resolveSetOption(cfg, "ALLOWED_ATTR", DEFAULT_ALLOWED_ATTR, {
			transform: transformCaseFunc,
		});
		ALLOWED_NAMESPACES = _resolveSetOption(cfg, "ALLOWED_NAMESPACES", DEFAULT_ALLOWED_NAMESPACES, {
			transform: stringToString,
		});
		URI_SAFE_ATTRIBUTES = _resolveSetOption(cfg, "ADD_URI_SAFE_ATTR", DEFAULT_URI_SAFE_ATTRIBUTES, {
			transform: transformCaseFunc,
			base: DEFAULT_URI_SAFE_ATTRIBUTES,
		});
		DATA_URI_TAGS = _resolveSetOption(cfg, "ADD_DATA_URI_TAGS", DEFAULT_DATA_URI_TAGS, {
			transform: transformCaseFunc,
			base: DEFAULT_DATA_URI_TAGS,
		});
		FORBID_CONTENTS = _resolveSetOption(cfg, "FORBID_CONTENTS", DEFAULT_FORBID_CONTENTS, {
			transform: transformCaseFunc,
		});
		FORBID_TAGS = _resolveSetOption(cfg, "FORBID_TAGS", create(null), {
			transform: transformCaseFunc,
		});
		FORBID_ATTR = _resolveSetOption(cfg, "FORBID_ATTR", create(null), {
			transform: transformCaseFunc,
		});
		USE_PROFILES = objectHasOwnProperty(cfg, "USE_PROFILES")
			? cfg.USE_PROFILES && typeof cfg.USE_PROFILES === "object"
				? clone(cfg.USE_PROFILES)
				: cfg.USE_PROFILES
			: false;
		ALLOW_ARIA_ATTR = cfg.ALLOW_ARIA_ATTR !== false;
		ALLOW_DATA_ATTR = cfg.ALLOW_DATA_ATTR !== false;
		ALLOW_UNKNOWN_PROTOCOLS = cfg.ALLOW_UNKNOWN_PROTOCOLS || false;
		ALLOW_SELF_CLOSE_IN_ATTR = cfg.ALLOW_SELF_CLOSE_IN_ATTR !== false;
		SAFE_FOR_TEMPLATES = cfg.SAFE_FOR_TEMPLATES || false;
		SAFE_FOR_XML = cfg.SAFE_FOR_XML !== false;
		WHOLE_DOCUMENT = cfg.WHOLE_DOCUMENT || false;
		RETURN_DOM = cfg.RETURN_DOM || false;
		RETURN_DOM_FRAGMENT = cfg.RETURN_DOM_FRAGMENT || false;
		RETURN_TRUSTED_TYPE = cfg.RETURN_TRUSTED_TYPE || false;
		FORCE_BODY = cfg.FORCE_BODY || false;
		SANITIZE_DOM = cfg.SANITIZE_DOM !== false;
		SANITIZE_NAMED_PROPS = cfg.SANITIZE_NAMED_PROPS || false;
		KEEP_CONTENT = cfg.KEEP_CONTENT !== false;
		IN_PLACE = cfg.IN_PLACE || false;
		IS_ALLOWED_URI$1 = isRegex(cfg.ALLOWED_URI_REGEXP) ? cfg.ALLOWED_URI_REGEXP : IS_ALLOWED_URI;
		NAMESPACE = typeof cfg.NAMESPACE === "string" ? cfg.NAMESPACE : HTML_NAMESPACE;
		MATHML_TEXT_INTEGRATION_POINTS = _resolveObjectOption(
			cfg,
			"MATHML_TEXT_INTEGRATION_POINTS",
			DEFAULT_MATHML_TEXT_INTEGRATION_POINTS,
		);
		HTML_INTEGRATION_POINTS = _resolveObjectOption(
			cfg,
			"HTML_INTEGRATION_POINTS",
			DEFAULT_HTML_INTEGRATION_POINTS,
		);
		const customElementHandling = _resolveObjectOption(
			cfg,
			"CUSTOM_ELEMENT_HANDLING",
			DEFAULT_CUSTOM_ELEMENT_HANDLING,
		);
		CUSTOM_ELEMENT_HANDLING = create(null);
		if (
			objectHasOwnProperty(customElementHandling, "tagNameCheck") &&
			isRegexOrFunction(customElementHandling.tagNameCheck)
		)
			CUSTOM_ELEMENT_HANDLING.tagNameCheck = customElementHandling.tagNameCheck;
		if (
			objectHasOwnProperty(customElementHandling, "attributeNameCheck") &&
			isRegexOrFunction(customElementHandling.attributeNameCheck)
		)
			CUSTOM_ELEMENT_HANDLING.attributeNameCheck = customElementHandling.attributeNameCheck;
		if (
			objectHasOwnProperty(customElementHandling, "allowCustomizedBuiltInElements") &&
			typeof customElementHandling.allowCustomizedBuiltInElements === "boolean"
		)
			CUSTOM_ELEMENT_HANDLING.allowCustomizedBuiltInElements =
				customElementHandling.allowCustomizedBuiltInElements;
		seal(CUSTOM_ELEMENT_HANDLING);
		if (SAFE_FOR_TEMPLATES) ALLOW_DATA_ATTR = false;
		if (RETURN_DOM_FRAGMENT) RETURN_DOM = true;
		if (USE_PROFILES) {
			if (
				(objectHasOwnProperty(cfg, "ALLOWED_TAGS") || objectHasOwnProperty(cfg, "ALLOWED_ATTR")) &&
				typeof console !== "undefined" &&
				typeof console.warn === "function"
			)
				console.warn(
					"DOMPurify: USE_PROFILES overrides ALLOWED_TAGS and ALLOWED_ATTR. Do not use these options together.",
				);
			ALLOWED_TAGS = addToSet({}, text);
			ALLOWED_ATTR = create(null);
			if (USE_PROFILES.html === true) {
				addToSet(ALLOWED_TAGS, html$1);
				addToSet(ALLOWED_ATTR, html);
			}
			if (USE_PROFILES.svg === true) {
				addToSet(ALLOWED_TAGS, svg$1);
				addToSet(ALLOWED_ATTR, svg);
				addToSet(ALLOWED_ATTR, xml);
			}
			if (USE_PROFILES.svgFilters === true) {
				addToSet(ALLOWED_TAGS, svgFilters);
				addToSet(ALLOWED_ATTR, svg);
				addToSet(ALLOWED_ATTR, xml);
			}
			if (USE_PROFILES.mathMl === true) {
				addToSet(ALLOWED_TAGS, mathMl$1);
				addToSet(ALLOWED_ATTR, mathMl);
				addToSet(ALLOWED_ATTR, xml);
			}
		}
		EXTRA_ELEMENT_HANDLING.tagCheck = null;
		EXTRA_ELEMENT_HANDLING.attributeCheck = null;
		if (objectHasOwnProperty(cfg, "ADD_TAGS")) {
			if (typeof cfg.ADD_TAGS === "function") EXTRA_ELEMENT_HANDLING.tagCheck = cfg.ADD_TAGS;
			else if (arrayIsArray(cfg.ADD_TAGS)) {
				if (ALLOWED_TAGS === DEFAULT_ALLOWED_TAGS) ALLOWED_TAGS = cloneSet(ALLOWED_TAGS);
				addToSet(ALLOWED_TAGS, cfg.ADD_TAGS, transformCaseFunc);
			}
		}
		if (objectHasOwnProperty(cfg, "ADD_ATTR")) {
			if (typeof cfg.ADD_ATTR === "function") EXTRA_ELEMENT_HANDLING.attributeCheck = cfg.ADD_ATTR;
			else if (arrayIsArray(cfg.ADD_ATTR)) {
				if (ALLOWED_ATTR === DEFAULT_ALLOWED_ATTR) ALLOWED_ATTR = cloneSet(ALLOWED_ATTR);
				addToSet(ALLOWED_ATTR, cfg.ADD_ATTR, transformCaseFunc);
			}
		}
		if (objectHasOwnProperty(cfg, "ADD_FORBID_CONTENTS") && arrayIsArray(cfg.ADD_FORBID_CONTENTS)) {
			if (FORBID_CONTENTS === DEFAULT_FORBID_CONTENTS) FORBID_CONTENTS = cloneSet(FORBID_CONTENTS);
			addToSet(FORBID_CONTENTS, cfg.ADD_FORBID_CONTENTS, transformCaseFunc);
		}
		if (KEEP_CONTENT) ALLOWED_TAGS["#text"] = true;
		if (WHOLE_DOCUMENT) addToSet(ALLOWED_TAGS, ["html", "head", "body"]);
		if (ALLOWED_TAGS.table) {
			ALLOWED_TAGS.tbody = true;
			delete FORBID_TAGS.tbody;
		}
		if (cfg.TRUSTED_TYPES_POLICY) {
			if (typeof cfg.TRUSTED_TYPES_POLICY.createHTML !== "function")
				throw typeErrorCreate(
					'TRUSTED_TYPES_POLICY configuration option must provide a "createHTML" hook.',
				);
			if (typeof cfg.TRUSTED_TYPES_POLICY.createScriptURL !== "function")
				throw typeErrorCreate(
					'TRUSTED_TYPES_POLICY configuration option must provide a "createScriptURL" hook.',
				);
			const previousTrustedTypesPolicy = trustedTypesPolicy;
			trustedTypesPolicy = cfg.TRUSTED_TYPES_POLICY;
			try {
				emptyHTML = _createTrustedHTML("");
			} catch (error) {
				trustedTypesPolicy = previousTrustedTypesPolicy;
				throw error;
			}
		} else if (cfg.TRUSTED_TYPES_POLICY === null) {
			trustedTypesPolicy = void 0;
			emptyHTML = "";
		} else {
			if (trustedTypesPolicy === void 0) trustedTypesPolicy = _getDefaultTrustedTypesPolicy();
			if (trustedTypesPolicy && typeof emptyHTML === "string") emptyHTML = _createTrustedHTML("");
		}
		CONFIG = freeze(cfg);
	};
	const ALL_SVG_TAGS = addToSet({}, [...svg$1, ...svgFilters, ...svgDisallowed]);
	const ALL_MATHML_TAGS = addToSet({}, [...mathMl$1, ...mathMlDisallowed]);
	const _checkSvgNamespace = function _checkSvgNamespace2(tagName, parentNamespace, parentTagName) {
		if (parentNamespace === HTML_NAMESPACE) return tagName === "svg";
		if (parentNamespace === MATHML_NAMESPACE)
			return (
				tagName === "svg" &&
				(parentTagName === "annotation-xml" || MATHML_TEXT_INTEGRATION_POINTS[parentTagName])
			);
		return Boolean(ALL_SVG_TAGS[tagName]);
	};
	const _checkMathMlNamespace = function _checkMathMlNamespace2(
		tagName,
		parentNamespace,
		parentTagName,
	) {
		if (parentNamespace === HTML_NAMESPACE) return tagName === "math";
		if (parentNamespace === SVG_NAMESPACE)
			return tagName === "math" && HTML_INTEGRATION_POINTS[parentTagName];
		return Boolean(ALL_MATHML_TAGS[tagName]);
	};
	const _checkHtmlNamespace = function _checkHtmlNamespace2(
		tagName,
		parentNamespace,
		parentTagName,
	) {
		if (parentNamespace === SVG_NAMESPACE && !HTML_INTEGRATION_POINTS[parentTagName]) return false;
		if (parentNamespace === MATHML_NAMESPACE && !MATHML_TEXT_INTEGRATION_POINTS[parentTagName])
			return false;
		return (
			!ALL_MATHML_TAGS[tagName] && (COMMON_SVG_AND_HTML_ELEMENTS[tagName] || !ALL_SVG_TAGS[tagName])
		);
	};
	const _checkValidNamespace = function _checkValidNamespace2(element) {
		const elementNamespace = _readNamespaceURI(element);
		const tagName = stringToLowerCase(_readNodeName(element));
		const parentNode = getParentNode(element);
		let parentNamespace = NAMESPACE;
		let parentTagName = "template";
		if (parentNode && _readNodeType(parentNode) === NODE_TYPE.element) {
			parentNamespace = _readNamespaceURI(parentNode);
			parentTagName = stringToLowerCase(_readNodeName(parentNode));
		}
		if (!ALLOWED_NAMESPACES[elementNamespace]) return false;
		if (elementNamespace === SVG_NAMESPACE)
			return _checkSvgNamespace(tagName, parentNamespace, parentTagName);
		if (elementNamespace === MATHML_NAMESPACE)
			return _checkMathMlNamespace(tagName, parentNamespace, parentTagName);
		if (elementNamespace === HTML_NAMESPACE)
			return _checkHtmlNamespace(tagName, parentNamespace, parentTagName);
		return PARSER_MEDIA_TYPE === "application/xhtml+xml";
	};
	const _forceRemove = function _forceRemove2(node) {
		arrayPush(DOMPurify.removed, { element: node });
		_unmarkVisited(node);
		try {
			getParentNode(node).removeChild(node);
		} catch (_) {
			remove(node);
			if (!getParentNode(node))
				throw typeErrorCreate(
					"a node selected for removal could not be detached from its tree and cannot be safely returned; refusing to sanitize in place",
				);
		}
	};
	const _stripAttributeNode = function _stripAttributeNode2(element, attribute, name) {
		try {
			removeAttributeNode(element, attribute);
		} catch (_) {
			try {
				element.removeAttribute(name);
			} catch (_2) {}
		}
	};
	const _neutralizeRoot = function _neutralizeRoot2(root) {
		_neutralizeSubtree(root);
		const childNodes = getChildNodes(root);
		if (childNodes)
			arrayForEach(arraySlice(childNodes), (child) => {
				try {
					removeChild(root, child);
				} catch (_) {}
			});
		if (_readNodeType(root) === NODE_TYPE.element) _stripAttributes(root, false);
	};
	const _removeAttribute = function _removeAttribute2(name, element, attr) {
		if (!attr)
			try {
				attr = element.getAttributeNode(name);
			} catch (_) {
				attr = null;
			}
		arrayPush(DOMPurify.removed, {
			attribute: attr || null,
			from: element,
		});
		if (attr) _stripAttributeNode(element, attr, name);
		else
			try {
				element.removeAttribute(name);
			} catch (_) {}
		if (name === "is") {
			if (RETURN_DOM || RETURN_DOM_FRAGMENT)
				try {
					_forceRemove(element);
				} catch (_) {}
			else
				try {
					element.setAttribute(name, "");
				} catch (_) {}
		}
	};
	const _stripAttributes = function _stripAttributes2(element, keepAllowed) {
		const attributes = getAttributes(element);
		if (!attributes) return;
		for (let i = attributes.length - 1; i >= 0; --i) {
			const attribute = attributes[i];
			const name = attribute && attribute.name;
			if (typeof name === "string" && !(keepAllowed && ALLOWED_ATTR[transformCaseFunc(name)]))
				_stripAttributeNode(element, attribute, name);
		}
	};
	const _walkTree = function _walkTree2(root, visit) {
		let intoShadow = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : false;
		const stack = [root];
		while (stack.length > 0) {
			const node = stack.pop();
			if (visit(node) === false) continue;
			if (intoShadow && _readNodeType(node) === NODE_TYPE.element) {
				const shadowRoot = getShadowRoot(node);
				if (_isDocumentFragment(shadowRoot)) stack.push(shadowRoot);
			}
			const childNodes = getChildNodes(node);
			if (childNodes) for (let i = childNodes.length - 1; i >= 0; --i) stack.push(childNodes[i]);
		}
	};
	const _neutralizeSubtree = function _neutralizeSubtree2(root) {
		_walkTree(root, (node) => {
			if (_readNodeType(node) === NODE_TYPE.element) _stripAttributes(node, true);
		});
	};
	const _collectLiveNodes = function _collectLiveNodes2(root) {
		const nodes = [];
		_walkTree(
			root,
			(node) => {
				nodes.push(node);
			},
			true,
		);
		return nodes;
	};
	const _observeMirrorTargets = function _observeMirrorTargets2(before) {
		let observer = null;
		if (!MutationObserver) return observer;
		arrayForEach(before, (node) => {
			if (
				_readNodeType(node) === NODE_TYPE.element &&
				transformCaseFunc(_readNodeName(node)) === "selectedcontent"
			) {
				observer = observer || new MutationObserver(() => void 0);
				observer.observe(node, { childList: true });
			}
		});
		return observer;
	};
	const _neutralizeMirrorCopies = function _neutralizeMirrorCopies2(observer) {
		arrayForEach(observer.takeRecords(), (record) => {
			arrayForEach(record.addedNodes, _neutralizeSubtree);
			arrayForEach(record.removedNodes, _neutralizeSubtree);
		});
		observer.disconnect();
	};
	const _neutralizeEscapedElements = function _neutralizeEscapedElements2(root, before) {
		const reachable = setCreate();
		arrayForEach(_collectLiveNodes(root), (node) => {
			if (_readNodeType(node) === NODE_TYPE.element) setAdd(reachable, node);
		});
		arrayForEach(before, (node) => {
			if (_readNodeType(node) === NODE_TYPE.element && !setHas(reachable, node))
				_stripAttributes(node, true);
		});
	};
	const _neutralizeDiscarded = function _neutralizeDiscarded2(root, before) {
		let rootRemoved = false;
		arrayForEach(DOMPurify.removed, (entry) => {
			if (entry.element) {
				rootRemoved = rootRemoved || entry.element === root;
				_neutralizeSubtree(entry.element);
			}
		});
		_neutralizeEscapedElements(root, before);
		return rootRemoved;
	};
	const _failClosed = function _failClosed2(root, before) {
		_neutralizeRoot(root);
		_neutralizeDiscarded(root, before);
	};
	const MAX_UNVISITED_ROUNDS = 8;
	const _sanitizeUnvisitedNodes = function _sanitizeUnvisitedNodes2(root, before) {
		const visited = IN_PLACE_VISITED;
		let original = null;
		const getOriginal = () => {
			if (!original) {
				original = setCreate();
				arrayForEach(before, (beforeNode) => {
					setAdd(original, beforeNode);
				});
			}
			return original;
		};
		for (let round = 0; ; round++) {
			const live = _collectLiveNodes(root);
			const containers = [root];
			let pending = false;
			arrayForEach(live, (node) => {
				if (_readNodeType(node) === NODE_TYPE.documentFragment) arrayPush(containers, node);
				else if (!pending && !setHas(visited, node)) pending = setHas(getOriginal(), node);
			});
			if (!pending) return;
			if (round >= MAX_UNVISITED_ROUNDS)
				throw typeErrorCreate(
					"the tree kept changing during in-place sanitization; refusing to return it",
				);
			arrayForEach(containers, (container, index) => {
				_sanitizeUnvisitedIn(container, index > 0, root, getOriginal());
			});
		}
	};
	const _sanitizeUnvisitedIn = function _sanitizeUnvisitedIn2(container, inShadow, root, original) {
		const iterator = _createNodeIterator(container);
		let node;
		while ((node = iterator.nextNode())) {
			if (!setHas(original, node) || setHas(IN_PLACE_VISITED, node)) continue;
			if (inShadow) _executeHooks(hooks.uponSanitizeShadowNode, node, null);
			_sanitizeNode(node, root);
		}
	};
	const _markVisited = function _markVisited2(node) {
		if (!IN_PLACE_VISITED) return;
		setAdd(IN_PLACE_VISITED, node);
		const returns = mapGet(IN_PLACE_RETURNS, node);
		if (returns === void 0) return;
		if (returns >= MAX_UNVISITED_ROUNDS)
			throw typeErrorCreate(
				"the tree kept changing during in-place sanitization; refusing to return it",
			);
		mapSet(IN_PLACE_RETURNS, node, returns + 1);
	};
	const _unmarkVisited = function _unmarkVisited2(node) {
		if (!IN_PLACE_VISITED) return;
		setDelete(IN_PLACE_VISITED, node);
		if (mapGet(IN_PLACE_RETURNS, node) === void 0) mapSet(IN_PLACE_RETURNS, node, 0);
	};
	const _isPatchLinkageAttribute = function _isPatchLinkageAttribute2(lcName, lcTag) {
		if (!SAFE_FOR_XML) return false;
		if (lcName === "patchsrc") return true;
		return lcName === "for" && lcTag !== "label" && lcTag !== "output";
	};
	const _neutralizePatchLinkage = function _neutralizePatchLinkage2(root) {
		if (!SAFE_FOR_XML) return;
		_walkTree(root, (node) => {
			const nodeType = _readNodeType(node);
			if (
				nodeType === NODE_TYPE.processingInstruction ||
				(nodeType === NODE_TYPE.comment && regExpTest(COMMENT_MARKUP_PROBE, node.data))
			) {
				try {
					remove(node);
				} catch (_) {}
				return false;
			}
			if (nodeType === NODE_TYPE.element) {
				const element = node;
				const lcTag = transformCaseFunc(_readNodeName(node));
				try {
					if (element.hasAttribute && element.hasAttribute("patchsrc"))
						element.removeAttribute("patchsrc");
					if (
						element.hasAttribute &&
						element.hasAttribute("for") &&
						_isPatchLinkageAttribute("for", lcTag)
					)
						element.removeAttribute("for");
				} catch (_) {}
			}
			return true;
		});
	};
	const _initDocument = function _initDocument2(dirty) {
		let doc = null;
		let leadingWhitespace = null;
		if (FORCE_BODY) dirty = "<remove></remove>" + dirty;
		else {
			const matches = stringMatch(dirty, LEADING_WHITESPACE);
			leadingWhitespace = matches && matches[0];
		}
		if (PARSER_MEDIA_TYPE === "application/xhtml+xml" && NAMESPACE === HTML_NAMESPACE)
			dirty =
				'<html xmlns="http://www.w3.org/1999/xhtml"><head></head><body>' + dirty + "</body></html>";
		const dirtyPayload = trustedTypesPolicy ? _createTrustedHTML(dirty) : dirty;
		if (NAMESPACE === HTML_NAMESPACE)
			try {
				doc = new DOMParser().parseFromString(dirtyPayload, PARSER_MEDIA_TYPE);
			} catch (_) {}
		if (!doc || !doc.documentElement) {
			doc = implementation.createDocument(NAMESPACE, "template", null);
			try {
				doc.documentElement.innerHTML = IS_EMPTY_INPUT ? emptyHTML : dirtyPayload;
			} catch (_) {}
		}
		const body = doc.body || doc.documentElement;
		if (dirty && leadingWhitespace)
			body.insertBefore(document.createTextNode(leadingWhitespace), body.childNodes[0] || null);
		if (NAMESPACE === HTML_NAMESPACE)
			return getElementsByTagName.call(doc, WHOLE_DOCUMENT ? "html" : "body")[0];
		return WHOLE_DOCUMENT ? doc.documentElement : body;
	};
	const _createNodeIterator = function _createNodeIterator2(root) {
		let characterDataOnly = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : false;
		const doc = getOwnerDocument ? getOwnerDocument(root) : root.ownerDocument;
		return createNodeIterator.call(
			doc || root,
			root,
			(characterDataOnly ? 0 : NodeFilter.SHOW_ELEMENT) |
				NodeFilter.SHOW_COMMENT |
				NodeFilter.SHOW_TEXT |
				NodeFilter.SHOW_PROCESSING_INSTRUCTION |
				NodeFilter.SHOW_CDATA_SECTION,
			null,
		);
	};
	const _stripTemplateExpressions = function _stripTemplateExpressions2(value) {
		value = stringReplace(value, MUSTACHE_EXPR$1, " ");
		value = stringReplace(value, ERB_EXPR$1, " ");
		value = stringReplace(value, TMPLIT_EXPR$1, " ");
		return value;
	};
	const _scrubTemplateExpressions2 = function _scrubTemplateExpressions(node) {
		var _node$querySelectorAl;
		_scrubOwnCharacterData(node);
		const templates =
			(_node$querySelectorAl = node.querySelectorAll) === null || _node$querySelectorAl === void 0
				? void 0
				: _node$querySelectorAl.call(node, "template");
		if (templates)
			arrayForEach(templates, (tmpl) => {
				if (_isDocumentFragment(tmpl.content)) _scrubTemplateExpressions2(tmpl.content);
			});
	};
	const TABLE_STRUCTURE = "table,tbody,thead,tfoot,tr,colgroup";
	const TABLE_CONTENT = addToSet({}, [
		"caption",
		"colgroup",
		"col",
		"thead",
		"tbody",
		"tfoot",
		"tr",
		"td",
		"th",
		"style",
		"script",
		"template",
	]);
	const _fosterTableContent = function _fosterTableContent2(root) {
		var _root$querySelectorAl;
		if (PARSER_MEDIA_TYPE === "application/xhtml+xml") return;
		const structures =
			(_root$querySelectorAl = root.querySelectorAll) === null || _root$querySelectorAl === void 0
				? void 0
				: _root$querySelectorAl.call(root, TABLE_STRUCTURE);
		if (!structures || structures.length === 0) return;
		arrayForEach(structures, (structure) => {
			arrayForEach(arraySlice(getChildNodes(structure)), (child) => {
				const nodeType = _readNodeType(child);
				if (
					!(nodeType === NODE_TYPE.text
						? regExpTest(NON_WHITESPACE, child.data)
						: nodeType === NODE_TYPE.element &&
							!TABLE_CONTENT[stringToLowerCase(_readNodeName(child))])
				)
					return;
				let table = structure;
				while (table && stringToLowerCase(_readNodeName(table)) !== "table")
					table = table === root ? null : getParentNode(table);
				const tableParent = table && table !== root ? getParentNode(table) : null;
				if (tableParent)
					try {
						tableParent.insertBefore(child, table);
					} catch (_) {}
			});
		});
	};
	const _scrubOwnCharacterData = function _scrubOwnCharacterData2(node) {
		_fosterTableContent(node);
		node.normalize();
		const walker = _createNodeIterator(node, true);
		let previousText = null;
		let currentNode = walker.nextNode();
		while (currentNode) {
			let data = currentNode.data;
			if (regExpTest(NUL, data)) {
				data = stringReplace(data, NUL, "");
				currentNode.data = data;
			}
			if (regExpTest(TMPL_MARKER, data)) {
				data = _stripTemplateExpressions(data);
				currentNode.data = data;
			}
			if (data && _readNodeType(currentNode) === NODE_TYPE.text) {
				if (previousText) {
					const tail = previousText.data;
					const boundary = tail[tail.length - 1] + data[0];
					if (regExpTest(TMPL_MARKER, boundary))
						previousText.data = _stripTemplateExpressions(tail + data[0]);
				}
				previousText = currentNode;
			}
			currentNode = walker.nextNode();
		}
	};
	const _isClobbered = function _isClobbered2(element) {
		const realTagName = getNodeName ? getNodeName(element) : null;
		if (typeof realTagName !== "string") return false;
		if (transformCaseFunc(realTagName) !== "form") return false;
		return (
			typeof element.nodeName !== "string" ||
			typeof element.textContent !== "string" ||
			typeof element.removeChild !== "function" ||
			element.attributes !== getAttributes(element) ||
			typeof element.removeAttribute !== "function" ||
			typeof element.removeAttributeNode !== "function" ||
			typeof element.getAttributeNode !== "function" ||
			typeof element.setAttribute !== "function" ||
			typeof element.namespaceURI !== "string" ||
			typeof element.insertBefore !== "function" ||
			typeof element.hasChildNodes !== "function" ||
			element.nodeType !== getNodeType(element) ||
			element.childNodes !== getChildNodes(element)
		);
	};
	const _nodeTypeOf = function _nodeTypeOf2(value) {
		if (!getNodeType || typeof value !== "object" || value === null) return null;
		try {
			const nodeType = getNodeType(value);
			return typeof nodeType === "number" ? nodeType : null;
		} catch (_) {
			return null;
		}
	};
	const _isDocumentFragment = function _isDocumentFragment2(value) {
		return _nodeTypeOf(value) === NODE_TYPE.documentFragment;
	};
	const _isNode = function _isNode2(value) {
		return _nodeTypeOf(value) !== null;
	};
	function _executeHooks(hooks2, currentNode, data) {
		if (hooks2.length === 0) return;
		arrayForEach(hooks2, (hook) => {
			hook.call(DOMPurify, currentNode, data, CONFIG);
		});
	}
	const _isMalformedElement = function _isMalformedElement2(currentNode, tagName) {
		const isVoid = Boolean(VOID_ELEMENTS[tagName]);
		const literal = Boolean(LITERAL_TEXT_ELEMENTS[tagName]);
		if (!isVoid && !literal && !ESCAPABLE_TEXT_ELEMENTS[tagName]) return false;
		if (_readNamespaceURI(currentNode) !== HTML_NAMESPACE) return false;
		if (isVoid) return currentNode.hasChildNodes();
		if (_isNode(currentNode.firstElementChild)) return true;
		return (
			literal &&
			typeof currentNode.textContent === "string" &&
			regExpTest(ELEMENT_MARKUP_PROBE, currentNode.textContent)
		);
	};
	const _isUnsafeNode = function _isUnsafeNode2(currentNode, tagName, nodeType, root) {
		if (
			SAFE_FOR_XML &&
			nodeType === NODE_TYPE.element &&
			!(tagName === "body" && getParentNode(currentNode) === root) &&
			currentNode.hasChildNodes() &&
			!_isNode(currentNode.firstElementChild) &&
			regExpTest(ELEMENT_MARKUP_PROBE, currentNode.textContent) &&
			regExpTest(ELEMENT_MARKUP_PROBE, currentNode.innerHTML)
		)
			return true;
		if (SAFE_FOR_XML && nodeType === NODE_TYPE.element && _isMalformedElement(currentNode, tagName))
			return true;
		if (nodeType === NODE_TYPE.processingInstruction) return true;
		if (
			SAFE_FOR_XML &&
			nodeType === NODE_TYPE.comment &&
			regExpTest(COMMENT_UNSAFE, currentNode.data)
		)
			return true;
		return false;
	};
	const _matchesNameCheck = function _matchesNameCheck2(check, name) {
		if (check instanceof RegExp) return regExpTest(check, name);
		if (check instanceof Function) {
			for (
				var _len = arguments.length, args = new Array(_len > 2 ? _len - 2 : 0), _key = 2;
				_key < _len;
				_key++
			)
				args[_key - 2] = arguments[_key];
			return Boolean(check(name, ...args));
		}
		return false;
	};
	const _sanitizeDisallowedNode = function _sanitizeDisallowedNode2(currentNode, tagName, root) {
		if (
			!FORBID_TAGS[tagName] &&
			_isBasicCustomElement(tagName) &&
			_matchesNameCheck(CUSTOM_ELEMENT_HANDLING.tagNameCheck, tagName)
		)
			return false;
		if (KEEP_CONTENT && !FORBID_CONTENTS[tagName] && !FORBID_CONTENTS[stringToLowerCase(tagName)]) {
			const parentNode = getParentNode(currentNode);
			const childNodes = getChildNodes(currentNode);
			if (childNodes && parentNode && currentNode !== root) {
				const childCount = childNodes.length;
				for (let i = childCount - 1; i >= 0; --i)
					parentNode.insertBefore(childNodes[i], getNextSibling(currentNode));
			}
		}
		_forceRemove(currentNode);
		return true;
	};
	const _forkSharedAllowlist = function _forkSharedAllowlist2(
		hookList,
		set,
		defaultSet,
		setConfigSet,
	) {
		if (hookList.length === 0) return set;
		return set === defaultSet || set === setConfigSet ? cloneSet(set) : set;
	};
	const _handleHookDetachedNode = function _handleHookDetachedNode2(currentNode, root) {
		if (currentNode === root || getParentNode(currentNode) !== null) return false;
		if (IN_PLACE) _neutralizeSubtree(currentNode);
		_unmarkVisited(currentNode);
		return true;
	};
	const _sanitizeElements = function _sanitizeElements2(currentNode, root) {
		_markVisited(currentNode);
		_executeHooks(hooks.beforeSanitizeElements, currentNode, null);
		if (_handleHookDetachedNode(currentNode, root)) return true;
		if (_isClobbered(currentNode)) {
			_forceRemove(currentNode);
			return true;
		}
		const tagName = transformCaseFunc(_readNodeName(currentNode));
		const nodeType = _readNodeType(currentNode);
		ALLOWED_TAGS = _forkSharedAllowlist(
			hooks.uponSanitizeElement,
			ALLOWED_TAGS,
			DEFAULT_ALLOWED_TAGS,
			SET_CONFIG_ALLOWED_TAGS,
		);
		_executeHooks(hooks.uponSanitizeElement, currentNode, {
			tagName,
			allowedTags: ALLOWED_TAGS,
		});
		if (_handleHookDetachedNode(currentNode, root)) return true;
		if (_isUnsafeNode(currentNode, tagName, nodeType, root)) {
			_forceRemove(currentNode);
			return true;
		}
		if (
			(FORBID_TAGS[tagName] ||
				(!(
					EXTRA_ELEMENT_HANDLING.tagCheck instanceof Function &&
					EXTRA_ELEMENT_HANDLING.tagCheck(tagName)
				) &&
					!ALLOWED_TAGS[tagName])) &&
			_sanitizeDisallowedNode(currentNode, tagName, root)
		)
			return true;
		if (nodeType === NODE_TYPE.element && !_checkValidNamespace(currentNode)) {
			_forceRemove(currentNode);
			return true;
		}
		if (
			(tagName === "noscript" || tagName === "noembed" || tagName === "noframes") &&
			regExpTest(FALLBACK_TAG_CLOSE, currentNode.innerHTML)
		) {
			_forceRemove(currentNode);
			return true;
		}
		if (SAFE_FOR_TEMPLATES && nodeType === NODE_TYPE.text) {
			const text2 = currentNode.textContent;
			const content = _stripTemplateExpressions(text2);
			if (text2 !== content) {
				arrayPush(DOMPurify.removed, { element: currentNode.cloneNode() });
				currentNode.textContent = content;
			}
		}
		_executeHooks(hooks.afterSanitizeElements, currentNode, null);
		return _handleHookDetachedNode(currentNode, root);
	};
	const _isValidAttribute = function _isValidAttribute2(lcTag, lcName, value) {
		if (FORBID_ATTR[lcName]) return false;
		if (_isPatchLinkageAttribute(lcName, lcTag)) return false;
		if (
			SANITIZE_DOM &&
			(lcName === "id" || lcName === "name") &&
			(value in document || value in formElement)
		)
			return false;
		const nameIsPermitted =
			ALLOWED_ATTR[lcName] ||
			(EXTRA_ELEMENT_HANDLING.attributeCheck instanceof Function &&
				EXTRA_ELEMENT_HANDLING.attributeCheck(lcName, lcTag));
		if (ALLOW_DATA_ATTR && regExpTest(DATA_ATTR$1, lcName)) return true;
		if (ALLOW_ARIA_ATTR && regExpTest(ARIA_ATTR$1, lcName)) return true;
		if (!nameIsPermitted)
			return (
				(_isBasicCustomElement(lcTag) &&
					_matchesNameCheck(CUSTOM_ELEMENT_HANDLING.tagNameCheck, lcTag) &&
					_matchesNameCheck(CUSTOM_ELEMENT_HANDLING.attributeNameCheck, lcName, lcTag)) ||
				(lcName === "is" &&
					CUSTOM_ELEMENT_HANDLING.allowCustomizedBuiltInElements &&
					_matchesNameCheck(CUSTOM_ELEMENT_HANDLING.tagNameCheck, value))
			);
		if (URI_SAFE_ATTRIBUTES[lcName]) return true;
		const compactValue = stringReplace(value, ATTR_WHITESPACE$1, "");
		if (regExpTest(IS_ALLOWED_URI$1, compactValue)) return true;
		if (
			(lcName === "src" || lcName === "xlink:href" || lcName === "href") &&
			lcTag !== "script" &&
			stringIndexOf(value, "data:") === 0 &&
			DATA_URI_TAGS[lcTag]
		)
			return true;
		if (ALLOW_UNKNOWN_PROTOCOLS && !regExpTest(IS_SCRIPT_OR_DATA$1, compactValue)) return true;
		return !value;
	};
	const RESERVED_CUSTOM_ELEMENT_NAMES = addToSet({}, [
		"annotation-xml",
		"color-profile",
		"font-face",
		"font-face-format",
		"font-face-name",
		"font-face-src",
		"font-face-uri",
		"missing-glyph",
	]);
	const _isBasicCustomElement = function _isBasicCustomElement2(tagName) {
		return (
			!RESERVED_CUSTOM_ELEMENT_NAMES[stringToLowerCase(tagName)] &&
			regExpTest(CUSTOM_ELEMENT$1, tagName)
		);
	};
	const _applyTrustedTypesToAttribute = function _applyTrustedTypesToAttribute2(
		lcTag,
		lcName,
		namespaceURI,
		value,
	) {
		if (
			trustedTypesPolicy &&
			typeof trustedTypes === "object" &&
			typeof trustedTypes.getAttributeType === "function" &&
			!namespaceURI
		)
			switch (trustedTypes.getAttributeType(lcTag, lcName)) {
				case "TrustedHTML":
					return _createTrustedHTML(value);
				case "TrustedScriptURL":
					return _createTrustedScriptURL(value);
			}
		return value;
	};
	const _setAttributeValue = function _setAttributeValue2(currentNode, name, namespaceURI, value) {
		try {
			if (namespaceURI) currentNode.setAttributeNS(namespaceURI, name, value);
			else currentNode.setAttribute(name, value);
			if (_isClobbered(currentNode)) {
				_forceRemove(currentNode);
				return false;
			}
			return true;
		} catch (_) {
			_removeAttribute(name, currentNode);
			return false;
		}
	};
	const _isUnsafeAttributeValue = function _isUnsafeAttributeValue2(name, value) {
		if (SAFE_FOR_XML && regExpTest(ATTR_VALUE_BREAKOUT, value)) return true;
		return stringToLowerCase(name) === "attributename" && stringIndexOf(value, "href") !== -1;
	};
	const _sanitizeAttributes = function _sanitizeAttributes2(currentNode, root) {
		_executeHooks(hooks.beforeSanitizeAttributes, currentNode, null);
		if (_handleHookDetachedNode(currentNode, root)) return;
		const attributes = _readAttributes(currentNode);
		if (!attributes || _isClobbered(currentNode)) return;
		ALLOWED_ATTR = _forkSharedAllowlist(
			hooks.uponSanitizeAttribute,
			ALLOWED_ATTR,
			DEFAULT_ALLOWED_ATTR,
			SET_CONFIG_ALLOWED_ATTR,
		);
		const hookEvent = {
			attrName: "",
			attrValue: "",
			keepAttr: true,
			allowedAttributes: ALLOWED_ATTR,
			forceKeepAttr: void 0,
		};
		let l = attributes.length;
		const lcTag = transformCaseFunc(_readNodeName(currentNode));
		while (l--) {
			const attr = attributes[l];
			if (!attr) continue;
			const name = attr.name,
				namespaceURI = attr.namespaceURI,
				attrValue = attr.value;
			const lcName = transformCaseFunc(name);
			const initValue = attrValue;
			let value = name === "value" ? initValue : stringTrim(initValue);
			let recreatedNamedProp = false;
			hookEvent.attrName = lcName;
			hookEvent.attrValue = value;
			hookEvent.keepAttr = true;
			hookEvent.forceKeepAttr = void 0;
			_executeHooks(hooks.uponSanitizeAttribute, currentNode, hookEvent);
			value = hookEvent.attrValue;
			if (
				SANITIZE_NAMED_PROPS &&
				(lcName === "id" || lcName === "name") &&
				stringIndexOf(value, SANITIZE_NAMED_PROPS_PREFIX) !== 0
			) {
				_removeAttribute(name, currentNode, attr);
				value = SANITIZE_NAMED_PROPS_PREFIX + value;
				recreatedNamedProp = true;
			}
			if (_isUnsafeAttributeValue(name, value)) {
				_removeAttribute(name, currentNode, attr);
				continue;
			}
			if (hookEvent.forceKeepAttr) continue;
			if (!hookEvent.keepAttr) {
				_removeAttribute(name, currentNode, attr);
				continue;
			}
			if (!ALLOW_SELF_CLOSE_IN_ATTR && regExpTest(SELF_CLOSING_TAG, value)) {
				_removeAttribute(name, currentNode, attr);
				continue;
			}
			if (SAFE_FOR_TEMPLATES) value = _stripTemplateExpressions(value);
			if (!_isValidAttribute(lcTag, lcName, value)) {
				_removeAttribute(name, currentNode, attr);
				continue;
			}
			value = _applyTrustedTypesToAttribute(lcTag, lcName, namespaceURI, value);
			if (value !== initValue) {
				if (_setAttributeValue(currentNode, name, namespaceURI, value) && recreatedNamedProp)
					arrayPop(DOMPurify.removed);
			}
		}
		_executeHooks(hooks.afterSanitizeAttributes, currentNode, null);
		_handleHookDetachedNode(currentNode, root);
	};
	const _sanitizeNode = function _sanitizeNode2(node, root) {
		_sanitizeElements(node, root);
		_sanitizeAttributes(node, root);
		if (_isDocumentFragment(node.content)) _sanitizeShadowDOM2(node.content);
	};
	const _sanitizeShadowDOM2 = function _sanitizeShadowDOM(fragment) {
		let shadowNode = null;
		const shadowIterator = _createNodeIterator(fragment);
		_executeHooks(hooks.beforeSanitizeShadowDOM, fragment, null);
		while ((shadowNode = shadowIterator.nextNode())) {
			_executeHooks(hooks.uponSanitizeShadowNode, shadowNode, null);
			_sanitizeNode(shadowNode, fragment);
			if (_readNodeType(shadowNode) === NODE_TYPE.element) {
				const innerSr = getShadowRoot(shadowNode);
				if (_isDocumentFragment(innerSr)) {
					_sanitizeAttachedShadowRoots(innerSr);
					_sanitizeShadowDOM2(innerSr);
				}
			}
		}
		if (SAFE_FOR_TEMPLATES) _scrubOwnCharacterData(fragment);
		_executeHooks(hooks.afterSanitizeShadowDOM, fragment, null);
	};
	const _sanitizeAttachedShadowRoots = function _sanitizeAttachedShadowRoots2(root) {
		const stack = [
			{
				node: root,
				shadow: null,
			},
		];
		while (stack.length > 0) {
			const item = stack.pop();
			if (item.shadow) {
				_sanitizeShadowDOM2(item.shadow);
				continue;
			}
			const node = item.node;
			const isElement = _readNodeType(node) === NODE_TYPE.element;
			const childNodes = getChildNodes(node);
			if (childNodes)
				for (let i = childNodes.length - 1; i >= 0; --i)
					stack.push({
						node: childNodes[i],
						shadow: null,
					});
			if (isElement) {
				const rootName = getNodeName ? getNodeName(node) : null;
				if (typeof rootName === "string" && transformCaseFunc(rootName) === "template") {
					const content = node.content;
					if (_isDocumentFragment(content))
						stack.push({
							node: content,
							shadow: null,
						});
				}
			}
			if (isElement) {
				const sr = getShadowRoot(node);
				if (_isDocumentFragment(sr))
					stack.push(
						{
							node: null,
							shadow: sr,
						},
						{
							node: sr,
							shadow: null,
						},
					);
			}
		}
	};
	const _sanitize = function _sanitize2(dirty) {
		let cfg = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {};
		let body = null;
		let importedNode = null;
		let currentNode = null;
		let returnNode = null;
		IS_EMPTY_INPUT = !dirty;
		if (IS_EMPTY_INPUT) dirty = "<!-->";
		if (typeof dirty !== "string" && !_isNode(dirty)) {
			dirty = stringifyValue(dirty);
			if (typeof dirty !== "string") throw typeErrorCreate("dirty is not a string, aborting");
		}
		if (!DOMPurify.isSupported) return dirty;
		if (SET_CONFIG) {
			ALLOWED_TAGS = SET_CONFIG_ALLOWED_TAGS;
			ALLOWED_ATTR = SET_CONFIG_ALLOWED_ATTR;
		} else _parseConfig(cfg);
		ACTIVE_CONFIG = CONFIG;
		DOMPurify.removed = [];
		const inPlace = IN_PLACE && typeof dirty !== "string" && _isNode(dirty);
		let inPlaceNodes = [];
		const outerVisited = IN_PLACE_VISITED;
		const outerReturns = IN_PLACE_RETURNS;
		if (inPlace) {
			_neutralizePatchLinkage(dirty);
			inPlaceNodes = _collectLiveNodes(dirty);
			const nn = _readNodeName(dirty);
			if (typeof nn === "string") {
				const tagName = transformCaseFunc(nn);
				if (!ALLOWED_TAGS[tagName] || FORBID_TAGS[tagName]) {
					_failClosed(dirty, inPlaceNodes);
					throw typeErrorCreate("root node is forbidden and cannot be sanitized in-place");
				}
			}
			if (_isClobbered(dirty)) {
				_failClosed(dirty, inPlaceNodes);
				throw typeErrorCreate("root node is clobbered and cannot be sanitized in-place");
			}
			IN_PLACE_VISITED = setCreate();
			IN_PLACE_RETURNS = mapCreate();
		} else if (_isNode(dirty)) {
			body = _initDocument("<!---->");
			const scratchDocument = body.ownerDocument;
			importedNode = scratchDocument.importNode(dirty, true);
			const isHtmlElement =
				importedNode.nodeType === NODE_TYPE.element &&
				_readNamespaceURI(importedNode) === HTML_NAMESPACE;
			if (isHtmlElement && scratchDocument.body && importedNode.nodeName === "BODY") {
				scratchDocument.documentElement.replaceChild(importedNode, scratchDocument.body);
				body = importedNode;
			} else if (isHtmlElement && importedNode.nodeName === "HTML") {
				scratchDocument.replaceChild(importedNode, scratchDocument.documentElement);
				body = importedNode;
			} else body.appendChild(importedNode);
			_sanitizeAttachedShadowRoots(body);
		} else {
			if (!RETURN_DOM && !SAFE_FOR_TEMPLATES && !WHOLE_DOCUMENT && dirty.indexOf("<") === -1)
				return _signOutput(dirty);
			body = _initDocument(dirty);
			if (!body) return RETURN_DOM ? null : RETURN_TRUSTED_TYPE ? emptyHTML : "";
		}
		if (body && FORCE_BODY) _forceRemove(body.firstChild);
		const walkRoot = inPlace ? dirty : body;
		let mirrorObserver = null;
		try {
			if (inPlace) {
				mirrorObserver = _observeMirrorTargets(inPlaceNodes);
				_sanitizeAttachedShadowRoots(dirty);
			}
			const nodeIterator = _createNodeIterator(walkRoot);
			while ((currentNode = nodeIterator.nextNode())) _sanitizeNode(currentNode, walkRoot);
			if (inPlace) _sanitizeUnvisitedNodes(dirty, inPlaceNodes);
		} catch (error) {
			if (inPlace) _failClosed(dirty, inPlaceNodes);
			throw error;
		} finally {
			if (mirrorObserver) _neutralizeMirrorCopies(mirrorObserver);
			IN_PLACE_VISITED = outerVisited;
			IN_PLACE_RETURNS = outerReturns;
		}
		if (inPlace) {
			if (_neutralizeDiscarded(dirty, inPlaceNodes))
				throw typeErrorCreate(
					"a node selected for removal could not be safely returned; refusing to sanitize in place",
				);
			if (SAFE_FOR_TEMPLATES) _scrubTemplateExpressions2(dirty);
			return dirty;
		}
		if (RETURN_DOM) {
			if (SAFE_FOR_TEMPLATES) _scrubTemplateExpressions2(body);
			if (RETURN_DOM_FRAGMENT) {
				returnNode = createDocumentFragment.call(body.ownerDocument);
				while (body.firstChild) returnNode.appendChild(body.firstChild);
			} else returnNode = body;
			if (ALLOWED_ATTR.shadowroot || ALLOWED_ATTR.shadowrootmode)
				returnNode = importNode.call(originalDocument, returnNode, true);
			return returnNode;
		}
		if (SAFE_FOR_TEMPLATES) _scrubOwnCharacterData(body);
		let serializedHTML = WHOLE_DOCUMENT ? body.outerHTML : body.innerHTML;
		if (
			WHOLE_DOCUMENT &&
			ALLOWED_TAGS["!doctype"] &&
			body.ownerDocument &&
			body.ownerDocument.doctype &&
			body.ownerDocument.doctype.name &&
			regExpTest(DOCTYPE_NAME, body.ownerDocument.doctype.name)
		)
			serializedHTML = "<!DOCTYPE " + body.ownerDocument.doctype.name + ">\n" + serializedHTML;
		return _signOutput(serializedHTML);
	};
	DOMPurify.sanitize = function (dirty) {
		let cfg = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {};
		const outerConfig = ACTIVE_CONFIG;
		const outerTags = ALLOWED_TAGS;
		const outerAttr = ALLOWED_ATTR;
		const outerRemoved = DOMPurify.removed;
		ACTIVE_CONFIG = null;
		try {
			return _sanitize(dirty, cfg);
		} finally {
			ACTIVE_CONFIG = outerConfig;
			if (outerConfig) {
				if (!SET_CONFIG) _parseConfig(outerConfig);
				ALLOWED_TAGS = outerTags;
				ALLOWED_ATTR = outerAttr;
				DOMPurify.removed = outerRemoved;
			}
		}
	};
	DOMPurify.setConfig = function () {
		let cfg = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : {};
		_parseConfig(cfg);
		SET_CONFIG = true;
		SET_CONFIG_ALLOWED_TAGS = ALLOWED_TAGS;
		SET_CONFIG_ALLOWED_ATTR = ALLOWED_ATTR;
	};
	DOMPurify.clearConfig = function () {
		CONFIG = null;
		SET_CONFIG = false;
		SET_CONFIG_ALLOWED_TAGS = null;
		SET_CONFIG_ALLOWED_ATTR = null;
		trustedTypesPolicy = defaultTrustedTypesPolicy;
		emptyHTML = "";
	};
	DOMPurify.isValidAttribute = function (tag, attr, value) {
		if (!CONFIG) _parseConfig({});
		const lcTag = transformCaseFunc(tag);
		const lcName = transformCaseFunc(attr);
		if (
			typeof value === "string" &&
			(_isUnsafeAttributeValue(attr, value) ||
				(!ALLOW_SELF_CLOSE_IN_ATTR && regExpTest(SELF_CLOSING_TAG, value)))
		)
			return false;
		return _isValidAttribute(lcTag, lcName, value);
	};
	DOMPurify.addHook = function (entryPoint, hookFunction) {
		if (typeof hookFunction !== "function") return;
		if (!objectHasOwnProperty(hooks, entryPoint)) return;
		arrayPush(hooks[entryPoint], hookFunction);
	};
	DOMPurify.removeHook = function (entryPoint, hookFunction) {
		if (!objectHasOwnProperty(hooks, entryPoint)) return;
		if (hookFunction !== void 0) {
			const index = arrayLastIndexOf(hooks[entryPoint], hookFunction);
			return index === -1 ? void 0 : arraySplice(hooks[entryPoint], index, 1)[0];
		}
		return arrayPop(hooks[entryPoint]);
	};
	DOMPurify.removeHooks = function (entryPoint) {
		if (!objectHasOwnProperty(hooks, entryPoint)) return;
		hooks[entryPoint] = [];
	};
	DOMPurify.removeAllHooks = function () {
		hooks = _createHooksMap();
	};
	return DOMPurify;
});
/** @line 1092 */
(function Cn() {
	let i = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : gr(),
		r = (s) => Cn(s);
	if (
		((r.version = "3.5.1"),
		(r.removed = []),
		!i || !i.document || i.document.nodeType !== T.document || !i.Element)
	)
		return ((r.isSupported = !1), r);
	let a = i.document,
		c = a,
		p = c.currentScript,
		m = i.HTMLTemplateElement,
		_ = i.Node,
		k = i.Element,
		L = i.NodeFilter,
		U = i.DOMParser,
		C = i.MutationObserver,
		tt = i.trustedTypes,
		W = k.prototype,
		Ie = P(W, "remove"),
		Mn = P(W, "removeChild"),
		Pn = P(W, "removeAttributeNode"),
		xn = P(W, "nextSibling"),
		at = P(W, "childNodes"),
		Y = P(W, "parentNode"),
		Xt = P(W, "shadowRoot"),
		Kt = P(W, "attributes"),
		ht = _ && _.prototype ? P(_.prototype, "nodeType") : null,
		lt = _ && _.prototype ? P(_.prototype, "nodeName") : null,
		Ce = _ && _.prototype ? P(_.prototype, "ownerDocument") : null,
		v = function (t) {
			return ht ? ht(t) : t.nodeType;
		},
		j = function (t) {
			return lt ? lt(t) : t.nodeName;
		},
		Me = qo(W, "namespaceURI"),
		vt = function (t) {
			return Me ? Me(t) : t.namespaceURI;
		},
		kn = function (t) {
			return v(t) === T.element ? Kt(t) : null;
		};
	if (typeof m == "function") {
		let s = a.createElement("template");
		s.content && s.content.ownerDocument && (a = s.content.ownerDocument);
	}
	let M,
		et = "",
		qt,
		Pe = !1,
		Tt = 0,
		xe = function () {
			if (Tt > 0)
				throw B(
					'A configured TRUSTED_TYPES_POLICY callback (createHTML or createScriptURL) must not call DOMPurify.sanitize, as that causes infinite recursion. Do not pass a policy whose callbacks wrap DOMPurify as TRUSTED_TYPES_POLICY; see the "DOMPurify and Trusted Types" section of the README.',
				);
		},
		gt = function (t) {
			(xe(), Tt++);
			try {
				return M.createHTML(t);
			} finally {
				Tt--;
			}
		},
		ke = function (t) {
			return M && oe ? gt(t) : t;
		},
		Un = function (t) {
			(xe(), Tt++);
			try {
				return M.createScriptURL(t);
			} finally {
				Tt--;
			}
		},
		zn = function () {
			return (Pe || ((qt = Er(tt, p)), (Pe = !0)), qt);
		},
		It = a,
		Zt = It.implementation,
		Fn = It.createNodeIterator,
		Hn = It.createDocumentFragment,
		Gn = It.getElementsByTagName,
		Bn = c.importNode,
		b = Dn();
	r.isSupported =
		typeof wn == "function" && typeof Y == "function" && Zt && Zt.createHTMLDocument !== void 0;
	let Wn = tr,
		Yn = er,
		jn = nr,
		Vn = rr,
		$n = ir,
		Xn = sr,
		Kn = ar,
		qn = cr,
		Ue = Rn,
		E = null,
		Jt = d({}, [...En, ...Se, ...be, ...Oe, ...An]),
		A = null,
		Qt = d({}, [...yn, ...Re, ...Sn, ...jt]),
		z = null,
		Et = null,
		ze = null,
		q = Object.seal(
			Q(null, {
				tagCheck: { writable: !0, configurable: !1, enumerable: !0, value: null },
				attributeCheck: { writable: !0, configurable: !1, enumerable: !0, value: null },
			}),
		),
		Fe = !0,
		te = !0,
		He = !1,
		ee = !0,
		V = !1,
		nt = !0,
		ot = !1,
		Ct = !1,
		Mt = null,
		Pt = null,
		ne = !1,
		ct = !1,
		xt = !1,
		oe = !1,
		Ge = !0,
		Be = !1,
		We = "user-content-",
		re = !0,
		ie = !1,
		$ = null,
		rt = null,
		ut = !1,
		it = null,
		Ye = d({}, [
			"annotation-xml",
			"audio",
			"colgroup",
			"desc",
			"foreignobject",
			"head",
			"iframe",
			"math",
			"mi",
			"mn",
			"mo",
			"ms",
			"mtext",
			"noembed",
			"noframes",
			"noscript",
			"plaintext",
			"script",
			"selectedcontent",
			"style",
			"svg",
			"template",
			"thead",
			"title",
			"video",
			"xmp",
		]),
		je = null,
		Ve = d({}, ["audio", "video", "img", "source", "image", "track"]),
		$e = null,
		Xe = d({}, [
			"alt",
			"class",
			"for",
			"id",
			"label",
			"name",
			"pattern",
			"placeholder",
			"role",
			"summary",
			"title",
			"value",
			"style",
			"xmlns",
		]),
		kt = "http://www.w3.org/1998/Math/MathML",
		Ut = "http://www.w3.org/2000/svg",
		x = "http://www.w3.org/1999/xhtml",
		ft = x,
		se = !1,
		Ke = null,
		Zn = d({}, [kt, Ut, x], Ae),
		Jn = R(d({}, ["mi", "mo", "mn", "ms", "mtext"])),
		ae = null,
		Qn = R(d({}, ["annotation-xml"])),
		le = null,
		to = R(Q(null)),
		eo = d({}, ["title", "style", "font", "a", "script"]),
		pt = null,
		no = ["application/xhtml+xml", "text/html"],
		oo = "text/html",
		S = null,
		At = null,
		zt = null,
		ro = a.createElement("form"),
		qe = function (t) {
			return t instanceof RegExp || t instanceof Function;
		},
		Ft = function () {
			let t = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : {};
			((!t || typeof t != "object") && (t = {}),
				(t = $t(t)),
				(pt = no.indexOf(t.PARSER_MEDIA_TYPE) === -1 ? oo : t.PARSER_MEDIA_TYPE),
				(S = pt === "application/xhtml+xml" ? Ae : K),
				(E = J(t, "ALLOWED_TAGS", Jt, { transform: S })),
				(A = J(t, "ALLOWED_ATTR", Qt, { transform: S })),
				(Ke = J(t, "ALLOWED_NAMESPACES", Zn, { transform: Ae })),
				($e = J(t, "ADD_URI_SAFE_ATTR", Xe, { transform: S, base: Xe })),
				(je = J(t, "ADD_DATA_URI_TAGS", Ve, { transform: S, base: Ve })),
				(it = J(t, "FORBID_CONTENTS", Ye, { transform: S })),
				(Et = J(t, "FORBID_TAGS", Q(null), { transform: S })),
				(ze = J(t, "FORBID_ATTR", Q(null), { transform: S })),
				(ut = N(t, "USE_PROFILES")
					? t.USE_PROFILES && typeof t.USE_PROFILES == "object"
						? $t(t.USE_PROFILES)
						: t.USE_PROFILES
					: !1),
				(Fe = t.ALLOW_ARIA_ATTR !== !1),
				(te = t.ALLOW_DATA_ATTR !== !1),
				(He = t.ALLOW_UNKNOWN_PROTOCOLS || !1),
				(ee = t.ALLOW_SELF_CLOSE_IN_ATTR !== !1),
				(V = t.SAFE_FOR_TEMPLATES || !1),
				(nt = t.SAFE_FOR_XML !== !1),
				(ot = t.WHOLE_DOCUMENT || !1),
				(ct = t.RETURN_DOM || !1),
				(xt = t.RETURN_DOM_FRAGMENT || !1),
				(oe = t.RETURN_TRUSTED_TYPE || !1),
				(ne = t.FORCE_BODY || !1),
				(Ge = t.SANITIZE_DOM !== !1),
				(Be = t.SANITIZE_NAMED_PROPS || !1),
				(re = t.KEEP_CONTENT !== !1),
				(ie = t.IN_PLACE || !1),
				(Ue = Zo(t.ALLOWED_URI_REGEXP) ? t.ALLOWED_URI_REGEXP : Rn),
				(ft = typeof t.NAMESPACE == "string" ? t.NAMESPACE : x),
				(ae = De(t, "MATHML_TEXT_INTEGRATION_POINTS", Jn)),
				(le = De(t, "HTML_INTEGRATION_POINTS", Qn)));
			let e = De(t, "CUSTOM_ELEMENT_HANDLING", to);
			if (
				((z = Q(null)),
				N(e, "tagNameCheck") && qe(e.tagNameCheck) && (z.tagNameCheck = e.tagNameCheck),
				N(e, "attributeNameCheck") &&
					qe(e.attributeNameCheck) &&
					(z.attributeNameCheck = e.attributeNameCheck),
				N(e, "allowCustomizedBuiltInElements") &&
					typeof e.allowCustomizedBuiltInElements == "boolean" &&
					(z.allowCustomizedBuiltInElements = e.allowCustomizedBuiltInElements),
				y(z),
				V && (te = !1),
				xt && (ct = !0),
				ut &&
					((N(t, "ALLOWED_TAGS") || N(t, "ALLOWED_ATTR")) &&
						typeof console < "u" &&
						typeof console.warn == "function" &&
						console.warn(
							"DOMPurify: USE_PROFILES overrides ALLOWED_TAGS and ALLOWED_ATTR. Do not use these options together.",
						),
					(E = d({}, An)),
					(A = Q(null)),
					ut.html === !0 && (d(E, En), d(A, yn)),
					ut.svg === !0 && (d(E, Se), d(A, Re), d(A, jt)),
					ut.svgFilters === !0 && (d(E, be), d(A, Re), d(A, jt)),
					ut.mathMl === !0 && (d(E, Oe), d(A, Sn), d(A, jt))),
				(q.tagCheck = null),
				(q.attributeCheck = null),
				N(t, "ADD_TAGS") &&
					(typeof t.ADD_TAGS == "function"
						? (q.tagCheck = t.ADD_TAGS)
						: _t(t.ADD_TAGS) && (E === Jt && (E = Nt(E)), d(E, t.ADD_TAGS, S))),
				N(t, "ADD_ATTR") &&
					(typeof t.ADD_ATTR == "function"
						? (q.attributeCheck = t.ADD_ATTR)
						: _t(t.ADD_ATTR) && (A === Qt && (A = Nt(A)), d(A, t.ADD_ATTR, S))),
				N(t, "ADD_FORBID_CONTENTS") &&
					_t(t.ADD_FORBID_CONTENTS) &&
					(it === Ye && (it = Nt(it)), d(it, t.ADD_FORBID_CONTENTS, S)),
				re && (E["#text"] = !0),
				ot && d(E, ["html", "head", "body"]),
				E.table && ((E.tbody = !0), delete Et.tbody),
				t.TRUSTED_TYPES_POLICY)
			) {
				if (typeof t.TRUSTED_TYPES_POLICY.createHTML != "function")
					throw B('TRUSTED_TYPES_POLICY configuration option must provide a "createHTML" hook.');
				if (typeof t.TRUSTED_TYPES_POLICY.createScriptURL != "function")
					throw B(
						'TRUSTED_TYPES_POLICY configuration option must provide a "createScriptURL" hook.',
					);
				let n = M;
				M = t.TRUSTED_TYPES_POLICY;
				try {
					et = gt("");
				} catch (o) {
					throw ((M = n), o);
				}
			} else
				t.TRUSTED_TYPES_POLICY === null
					? ((M = void 0), (et = ""))
					: (M === void 0 && (M = zn()), M && typeof et == "string" && (et = gt("")));
			At = R(t);
		},
		Ze = d({}, [...Se, ...be, ...Jo]),
		Je = d({}, [...Oe, ...Qo]),
		io = function (t, e, n) {
			return e === x
				? t === "svg"
				: e === kt
					? t === "svg" && (n === "annotation-xml" || ae[n])
					: !!Ze[t];
		},
		so = function (t, e, n) {
			return e === x ? t === "math" : e === Ut ? t === "math" && le[n] : !!Je[t];
		},
		ao = function (t, e, n) {
			return (e === Ut && !le[n]) || (e === kt && !ae[n]) ? !1 : !Je[t] && (eo[t] || !Ze[t]);
		},
		lo = function (t) {
			let e = vt(t),
				n = K(j(t)),
				o = Y(t),
				l = ft,
				u = "template";
			return (
				o && v(o) === T.element && ((l = vt(o)), (u = K(j(o)))),
				Ke[e]
					? e === Ut
						? io(n, l, u)
						: e === kt
							? so(n, l, u)
							: e === x
								? ao(n, l, u)
								: pt === "application/xhtml+xml"
					: !1
			);
		},
		Z = function (t) {
			(Rt(r.removed, { element: t }), nn(t));
			try {
				Y(t).removeChild(t);
			} catch {
				if ((Ie(t), !Y(t)))
					throw B(
						"a node selected for removal could not be detached from its tree and cannot be safely returned; refusing to sanitize in place",
					);
			}
		},
		Qe = function (t, e, n) {
			try {
				Pn(t, e);
			} catch {
				try {
					t.removeAttribute(n);
				} catch {}
			}
		},
		co = function (t) {
			yt(t);
			let e = at(t);
			(e &&
				I(dn(e), (n) => {
					try {
						Mn(t, n);
					} catch {}
				}),
				v(t) === T.element && ce(t, !1));
		},
		mt = function (t, e, n) {
			if (!n)
				try {
					n = e.getAttributeNode(t);
				} catch {
					n = null;
				}
			if ((Rt(r.removed, { attribute: n || null, from: e }), n)) Qe(e, n, t);
			else
				try {
					e.removeAttribute(t);
				} catch {}
			if (t === "is")
				if (ct || xt)
					try {
						Z(e);
					} catch {}
				else
					try {
						e.setAttribute(t, "");
					} catch {}
		},
		ce = function (t, e) {
			let n = Kt(t);
			if (n)
				for (let o = n.length - 1; o >= 0; --o) {
					let l = n[o],
						u = l && l.name;
					typeof u == "string" && !(e && A[S(u)]) && Qe(t, l, u);
				}
		},
		ue = function (t, e) {
			let n = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : !1,
				o = [t];
			for (; o.length > 0;) {
				let l = o.pop();
				if (e(l) === !1) continue;
				if (n && v(l) === T.element) {
					let f = Xt(l);
					dt(f) && o.push(f);
				}
				let u = at(l);
				if (u) for (let f = u.length - 1; f >= 0; --f) o.push(u[f]);
			}
		},
		yt = function (t) {
			ue(t, (e) => {
				v(e) === T.element && ce(e, !0);
			});
		},
		fe = function (t) {
			let e = [];
			return (
				ue(
					t,
					(n) => {
						e.push(n);
					},
					!0,
				),
				e
			);
		},
		uo = function (t) {
			let e = null;
			return (
				C &&
					I(t, (n) => {
						v(n) === T.element &&
							S(j(n)) === "selectedcontent" &&
							((e = e || new C(() => {})), e.observe(n, { childList: !0 }));
					}),
				e
			);
		},
		fo = function (t) {
			(I(t.takeRecords(), (e) => {
				(I(e.addedNodes, yt), I(e.removedNodes, yt));
			}),
				t.disconnect());
		},
		po = function (t, e) {
			let n = ge();
			(I(fe(t), (o) => {
				v(o) === T.element && Ee(n, o);
			}),
				I(e, (o) => {
					v(o) === T.element && !Lt(n, o) && ce(o, !0);
				}));
		},
		tn = function (t, e) {
			let n = !1;
			return (
				I(r.removed, (o) => {
					o.element && ((n = n || o.element === t), yt(o.element));
				}),
				po(t, e),
				n
			);
		},
		pe = function (t, e) {
			(co(t), tn(t, e));
		},
		en = 8,
		mo = function (t, e) {
			let n = $,
				o = null,
				l = () => (
					o ||
						((o = ge()),
						I(e, (u) => {
							Ee(o, u);
						})),
					o
				);
			for (let u = 0; ; u++) {
				let f = fe(t),
					h = [t],
					X = !1;
				if (
					(I(f, (H) => {
						v(H) === T.documentFragment ? Rt(h, H) : !X && !Lt(n, H) && (X = Lt(l(), H));
					}),
					!X)
				)
					return;
				if (u >= en)
					throw B("the tree kept changing during in-place sanitization; refusing to return it");
				I(h, (H, G) => {
					_o(H, G > 0, t, l());
				});
			}
		},
		_o = function (t, e, n, o) {
			let l = Ht(t),
				u;
			for (; (u = l.nextNode());)
				!Lt(o, u) || Lt($, u) || (e && F(b.uponSanitizeShadowNode, u, null), _e(u, n));
		},
		ho = function (t) {
			if (!$) return;
			Ee($, t);
			let e = _n(rt, t);
			if (e !== void 0) {
				if (e >= en)
					throw B("the tree kept changing during in-place sanitization; refusing to return it");
				hn(rt, t, e + 1);
			}
		},
		nn = function (t) {
			$ && (Go($, t), _n(rt, t) === void 0 && hn(rt, t, 0));
		},
		on = function (t, e) {
			return nt ? (t === "patchsrc" ? !0 : t === "for" && e !== "label" && e !== "output") : !1;
		},
		To = function (t) {
			nt &&
				ue(t, (e) => {
					let n = v(e);
					if (n === T.processingInstruction || (n === T.comment && O(ur, e.data))) {
						try {
							Ie(e);
						} catch {}
						return !1;
					}
					if (n === T.element) {
						let o = e,
							l = S(j(e));
						try {
							(o.hasAttribute && o.hasAttribute("patchsrc") && o.removeAttribute("patchsrc"),
								o.hasAttribute &&
									o.hasAttribute("for") &&
									on("for", l) &&
									o.removeAttribute("for"));
						} catch {}
					}
					return !0;
				});
		},
		rn = function (t) {
			let e = null,
				n = null;
			if (ne) t = "<remove></remove>" + t;
			else {
				let u = Wo(t, dr);
				n = u && u[0];
			}
			pt === "application/xhtml+xml" &&
				ft === x &&
				(t =
					'<html xmlns="http://www.w3.org/1999/xhtml"><head></head><body>' + t + "</body></html>");
			let o = M ? gt(t) : t;
			if (ft === x)
				try {
					e = new U().parseFromString(o, pt);
				} catch {}
			if (!e || !e.documentElement) {
				e = Zt.createDocument(ft, "template", null);
				try {
					e.documentElement.innerHTML = se ? et : o;
				} catch {}
			}
			let l = e.body || e.documentElement;
			return (
				t && n && l.insertBefore(a.createTextNode(n), l.childNodes[0] || null),
				ft === x ? Gn.call(e, ot ? "html" : "body")[0] : ot ? e.documentElement : l
			);
		},
		Ht = function (t) {
			let e = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : !1,
				n = Ce ? Ce(t) : t.ownerDocument;
			return Fn.call(
				n || t,
				t,
				(e ? 0 : L.SHOW_ELEMENT) |
					L.SHOW_COMMENT |
					L.SHOW_TEXT |
					L.SHOW_PROCESSING_INSTRUCTION |
					L.SHOW_CDATA_SECTION,
				null,
			);
		},
		Gt = function (t) {
			return ((t = Dt(t, Wn, " ")), (t = Dt(t, Yn, " ")), (t = Dt(t, jn, " ")), t);
		},
		me = function (t) {
			var e;
			de(t);
			let n = (e = t.querySelectorAll) === null || e === void 0 ? void 0 : e.call(t, "template");
			n &&
				I(n, (o) => {
					dt(o.content) && me(o.content);
				});
		},
		go = "table,tbody,thead,tfoot,tr,colgroup",
		Eo = d({}, [
			"caption",
			"colgroup",
			"col",
			"thead",
			"tbody",
			"tfoot",
			"tr",
			"td",
			"th",
			"style",
			"script",
			"template",
		]),
		Ao = function (t) {
			var e;
			if (pt === "application/xhtml+xml") return;
			let n = (e = t.querySelectorAll) === null || e === void 0 ? void 0 : e.call(t, go);
			!n ||
				n.length === 0 ||
				I(n, (o) => {
					I(dn(at(o)), (l) => {
						let u = v(l);
						if (!(u === T.text ? O(or, l.data) : u === T.element && !Eo[K(j(l))])) return;
						let f = o;
						for (; f && K(j(f)) !== "table";) f = f === t ? null : Y(f);
						let h = f && f !== t ? Y(f) : null;
						if (h)
							try {
								h.insertBefore(l, f);
							} catch {}
					});
				});
		},
		de = function (t) {
			(Ao(t), t.normalize());
			let e = Ht(t, !0),
				n = null,
				o = e.nextNode();
			for (; o;) {
				let l = o.data;
				if (
					(O(On, l) && ((l = Dt(l, On, "")), (o.data = l)),
					O(bn, l) && ((l = Gt(l)), (o.data = l)),
					l && v(o) === T.text)
				) {
					if (n) {
						let u = n.data,
							f = u[u.length - 1] + l[0];
						O(bn, f) && (n.data = Gt(u + l[0]));
					}
					n = o;
				}
				o = e.nextNode();
			}
		},
		Bt = function (t) {
			let e = lt ? lt(t) : null;
			return typeof e != "string" || S(e) !== "form"
				? !1
				: typeof t.nodeName != "string" ||
						typeof t.textContent != "string" ||
						typeof t.removeChild != "function" ||
						t.attributes !== Kt(t) ||
						typeof t.removeAttribute != "function" ||
						typeof t.removeAttributeNode != "function" ||
						typeof t.getAttributeNode != "function" ||
						typeof t.setAttribute != "function" ||
						typeof t.namespaceURI != "string" ||
						typeof t.insertBefore != "function" ||
						typeof t.hasChildNodes != "function" ||
						t.nodeType !== ht(t) ||
						t.childNodes !== at(t);
		},
		sn = function (t) {
			if (!ht || typeof t != "object" || t === null) return null;
			try {
				let e = ht(t);
				return typeof e == "number" ? e : null;
			} catch {
				return null;
			}
		},
		dt = function (t) {
			return sn(t) === T.documentFragment;
		},
		St = function (t) {
			return sn(t) !== null;
		};
	function F(s, t, e) {
		s.length !== 0 &&
			I(s, (n) => {
				n.call(r, t, e, At);
			});
	}
	let yo = function (t, e) {
			let n = !!Tr[e],
				o = !!_r[e];
			return (!n && !o && !hr[e]) || vt(t) !== x
				? !1
				: n
					? t.hasChildNodes()
					: St(t.firstElementChild)
						? !0
						: o && typeof t.textContent == "string" && O(Le, t.textContent);
		},
		So = function (t, e, n, o) {
			return !!(
				(nt &&
					n === T.element &&
					!(e === "body" && Y(t) === o) &&
					t.hasChildNodes() &&
					!St(t.firstElementChild) &&
					O(Le, t.textContent) &&
					O(Le, t.innerHTML)) ||
				(nt && n === T.element && yo(t, e)) ||
				n === T.processingInstruction ||
				(nt && n === T.comment && O(fr, t.data))
			);
		},
		Wt = function (t, e) {
			if (t instanceof RegExp) return O(t, e);
			if (t instanceof Function) {
				for (var n = arguments.length, o = new Array(n > 2 ? n - 2 : 0), l = 2; l < n; l++)
					o[l - 2] = arguments[l];
				return !!t(e, ...o);
			}
			return !1;
		},
		bo = function (t, e, n) {
			if (!Et[e] && cn(e) && Wt(z.tagNameCheck, e)) return !1;
			if (re && !it[e] && !it[K(e)]) {
				let o = Y(t),
					l = at(t);
				if (l && o && t !== n) {
					let u = l.length;
					for (let f = u - 1; f >= 0; --f) o.insertBefore(l[f], xn(t));
				}
			}
			return (Z(t), !0);
		},
		an = function (t, e, n, o) {
			return t.length === 0 ? e : e === n || e === o ? Nt(e) : e;
		},
		bt = function (t, e) {
			return t === e || Y(t) !== null ? !1 : (ie && yt(t), nn(t), !0);
		},
		Oo = function (t, e) {
			if ((ho(t), F(b.beforeSanitizeElements, t, null), bt(t, e))) return !0;
			if (Bt(t)) return (Z(t), !0);
			let n = S(j(t)),
				o = v(t);
			if (
				((E = an(b.uponSanitizeElement, E, Jt, Mt)),
				F(b.uponSanitizeElement, t, { tagName: n, allowedTags: E }),
				bt(t, e))
			)
				return !0;
			if (So(t, n, o, e)) return (Z(t), !0);
			if ((Et[n] || (!(q.tagCheck instanceof Function && q.tagCheck(n)) && !E[n])) && bo(t, n, e))
				return !0;
			if (
				(o === T.element && !lo(t)) ||
				((n === "noscript" || n === "noembed" || n === "noframes") && O(pr, t.innerHTML))
			)
				return (Z(t), !0);
			if (V && o === T.text) {
				let l = t.textContent,
					u = Gt(l);
				l !== u && (Rt(r.removed, { element: t.cloneNode() }), (t.textContent = u));
			}
			return (F(b.afterSanitizeElements, t, null), bt(t, e));
		},
		ln = function (t, e, n) {
			if (ze[e] || on(e, t) || (Ge && (e === "id" || e === "name") && (n in a || n in ro)))
				return !1;
			let o = A[e] || (q.attributeCheck instanceof Function && q.attributeCheck(e, t));
			if ((te && O(Vn, e)) || (Fe && O($n, e))) return !0;
			if (!o)
				return (
					(cn(t) && Wt(z.tagNameCheck, t) && Wt(z.attributeNameCheck, e, t)) ||
					(e === "is" && z.allowCustomizedBuiltInElements && Wt(z.tagNameCheck, n))
				);
			if ($e[e]) return !0;
			let l = Dt(n, Kn, "");
			return O(Ue, l) ||
				((e === "src" || e === "xlink:href" || e === "href") &&
					t !== "script" &&
					ye(n, "data:") === 0 &&
					je[t]) ||
				(He && !O(Xn, l))
				? !0
				: !n;
		},
		Ro = d({}, [
			"annotation-xml",
			"color-profile",
			"font-face",
			"font-face-format",
			"font-face-name",
			"font-face-src",
			"font-face-uri",
			"missing-glyph",
		]),
		cn = function (t) {
			return !Ro[K(t)] && O(qn, t);
		},
		Lo = function (t, e, n, o) {
			if (M && typeof tt == "object" && typeof tt.getAttributeType == "function" && !n)
				switch (tt.getAttributeType(t, e)) {
					case "TrustedHTML":
						return gt(o);
					case "TrustedScriptURL":
						return Un(o);
				}
			return o;
		},
		Do = function (t, e, n, o) {
			try {
				return (n ? t.setAttributeNS(n, e, o) : t.setAttribute(e, o), Bt(t) ? (Z(t), !1) : !0);
			} catch {
				return (mt(e, t), !1);
			}
		},
		un = function (t, e) {
			return nt && O(mr, e) ? !0 : K(t) === "attributename" && ye(e, "href") !== -1;
		},
		wo = function (t, e) {
			if ((F(b.beforeSanitizeAttributes, t, null), bt(t, e))) return;
			let n = kn(t);
			if (!n || Bt(t)) return;
			A = an(b.uponSanitizeAttribute, A, Qt, Pt);
			let o = {
					attrName: "",
					attrValue: "",
					keepAttr: !0,
					allowedAttributes: A,
					forceKeepAttr: void 0,
				},
				l = n.length,
				u = S(j(t));
			for (; l--;) {
				let f = n[l];
				if (!f) continue;
				let h = f.name,
					X = f.namespaceURI,
					H = f.value,
					G = S(h),
					st = H,
					D = h === "value" ? st : Yo(st),
					w = !1;
				if (
					((o.attrName = G),
					(o.attrValue = D),
					(o.keepAttr = !0),
					(o.forceKeepAttr = void 0),
					F(b.uponSanitizeAttribute, t, o),
					(D = o.attrValue),
					Be &&
						(G === "id" || G === "name") &&
						ye(D, We) !== 0 &&
						(mt(h, t, f), (D = We + D), (w = !0)),
					un(h, D))
				) {
					mt(h, t, f);
					continue;
				}
				if (!o.forceKeepAttr) {
					if (!o.keepAttr) {
						mt(h, t, f);
						continue;
					}
					if (!ee && O(Ln, D)) {
						mt(h, t, f);
						continue;
					}
					if ((V && (D = Gt(D)), !ln(u, G, D))) {
						mt(h, t, f);
						continue;
					}
					((D = Lo(u, G, X, D)), D !== st && Do(t, h, X, D) && w && mn(r.removed));
				}
			}
			(F(b.afterSanitizeAttributes, t, null), bt(t, e));
		},
		_e = function (t, e) {
			(Oo(t, e), wo(t, e), dt(t.content) && he(t.content));
		},
		he = function (t) {
			let e = null,
				n = Ht(t);
			for (F(b.beforeSanitizeShadowDOM, t, null); (e = n.nextNode());)
				if ((F(b.uponSanitizeShadowNode, e, null), _e(e, t), v(e) === T.element)) {
					let o = Xt(e);
					dt(o) && (Te(o), he(o));
				}
			(V && de(t), F(b.afterSanitizeShadowDOM, t, null));
		},
		Te = function (t) {
			let e = [{ node: t, shadow: null }];
			for (; e.length > 0;) {
				let n = e.pop();
				if (n.shadow) {
					he(n.shadow);
					continue;
				}
				let o = n.node,
					l = v(o) === T.element,
					u = at(o);
				if (u) for (let f = u.length - 1; f >= 0; --f) e.push({ node: u[f], shadow: null });
				if (l) {
					let f = lt ? lt(o) : null;
					if (typeof f == "string" && S(f) === "template") {
						let h = o.content;
						dt(h) && e.push({ node: h, shadow: null });
					}
				}
				if (l) {
					let f = Xt(o);
					dt(f) && e.push({ node: null, shadow: f }, { node: f, shadow: null });
				}
			}
		},
		No = function (t) {
			let e = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {},
				n = null,
				o = null,
				l = null,
				u = null;
			if (
				((se = !t),
				se && (t = "<!-->"),
				typeof t != "string" && !St(t) && ((t = Ko(t)), typeof t != "string"))
			)
				throw B("dirty is not a string, aborting");
			if (!r.isSupported) return t;
			(Ct ? ((E = Mt), (A = Pt)) : Ft(e), (zt = At), (r.removed = []));
			let f = ie && typeof t != "string" && St(t),
				h = [],
				X = $,
				H = rt;
			if (f) {
				(To(t), (h = fe(t)));
				let w = j(t);
				if (typeof w == "string") {
					let Ot = S(w);
					if (!E[Ot] || Et[Ot])
						throw (pe(t, h), B("root node is forbidden and cannot be sanitized in-place"));
				}
				if (Bt(t)) throw (pe(t, h), B("root node is clobbered and cannot be sanitized in-place"));
				(($ = ge()), (rt = Bo()));
			} else if (St(t)) {
				n = rn("<!---->");
				let w = n.ownerDocument;
				o = w.importNode(t, !0);
				let Ot = o.nodeType === T.element && vt(o) === x;
				(Ot && w.body && o.nodeName === "BODY"
					? (w.documentElement.replaceChild(o, w.body), (n = o))
					: Ot && o.nodeName === "HTML"
						? (w.replaceChild(o, w.documentElement), (n = o))
						: n.appendChild(o),
					Te(n));
			} else {
				if (!ct && !V && !ot && t.indexOf("<") === -1) return ke(t);
				if (((n = rn(t)), !n)) return ct ? null : oe ? et : "";
			}
			n && ne && Z(n.firstChild);
			let G = f ? t : n,
				st = null;
			try {
				f && ((st = uo(h)), Te(t));
				let w = Ht(G);
				for (; (l = w.nextNode());) _e(l, G);
				f && mo(t, h);
			} catch (w) {
				throw (f && pe(t, h), w);
			} finally {
				(st && fo(st), ($ = X), (rt = H));
			}
			if (f) {
				if (tn(t, h))
					throw B(
						"a node selected for removal could not be safely returned; refusing to sanitize in place",
					);
				return (V && me(t), t);
			}
			if (ct) {
				if ((V && me(n), xt))
					for (u = Hn.call(n.ownerDocument); n.firstChild;) u.appendChild(n.firstChild);
				else u = n;
				return ((A.shadowroot || A.shadowrootmode) && (u = Bn.call(c, u, !0)), u);
			}
			V && de(n);
			let D = ot ? n.outerHTML : n.innerHTML;
			return (
				ot &&
					E["!doctype"] &&
					n.ownerDocument &&
					n.ownerDocument.doctype &&
					n.ownerDocument.doctype.name &&
					O(lr, n.ownerDocument.doctype.name) &&
					(D =
						"<!DOCTYPE " +
						n.ownerDocument.doctype.name +
						`>
` +
						D),
				ke(D)
			);
		};
	return (
		(r.sanitize = function (s) {
			let t = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {},
				e = zt,
				n = E,
				o = A,
				l = r.removed;
			zt = null;
			try {
				return No(s, t);
			} finally {
				((zt = e), e && (Ct || Ft(e), (E = n), (A = o), (r.removed = l)));
			}
		}),
		(r.setConfig = function () {
			let s = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : {};
			(Ft(s), (Ct = !0), (Mt = E), (Pt = A));
		}),
		(r.clearConfig = function () {
			((At = null), (Ct = !1), (Mt = null), (Pt = null), (M = qt), (et = ""));
		}),
		(r.isValidAttribute = function (s, t, e) {
			At || Ft({});
			let n = S(s),
				o = S(t);
			return typeof e == "string" && (un(t, e) || (!ee && O(Ln, e))) ? !1 : ln(n, o, e);
		}),
		(r.addHook = function (s, t) {
			typeof t == "function" && N(b, s) && Rt(b[s], t);
		}),
		(r.removeHook = function (s, t) {
			if (N(b, s)) {
				if (t !== void 0) {
					let e = Fo(b[s], t);
					return e === -1 ? void 0 : Ho(b[s], e, 1)[0];
				}
				return mn(b[s]);
			}
		}),
		(r.removeHooks = function (s) {
			N(b, s) && (b[s] = []);
		}),
		(r.removeAllHooks = function () {
			b = Dn();
		}),
		r
	);
});
/** @line 1336 */
(function _parseConfig2() {
	let cfg = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : {};
	if (!cfg || typeof cfg !== "object") cfg = {};
	cfg = clone(cfg);
	PARSER_MEDIA_TYPE =
		SUPPORTED_PARSER_MEDIA_TYPES.indexOf(cfg.PARSER_MEDIA_TYPE) === -1
			? DEFAULT_PARSER_MEDIA_TYPE
			: cfg.PARSER_MEDIA_TYPE;
	transformCaseFunc =
		PARSER_MEDIA_TYPE === "application/xhtml+xml" ? stringToString : stringToLowerCase;
	ALLOWED_TAGS = _resolveSetOption(cfg, "ALLOWED_TAGS", DEFAULT_ALLOWED_TAGS, {
		transform: transformCaseFunc,
	});
	ALLOWED_ATTR = _resolveSetOption(cfg, "ALLOWED_ATTR", DEFAULT_ALLOWED_ATTR, {
		transform: transformCaseFunc,
	});
	ALLOWED_NAMESPACES = _resolveSetOption(cfg, "ALLOWED_NAMESPACES", DEFAULT_ALLOWED_NAMESPACES, {
		transform: stringToString,
	});
	URI_SAFE_ATTRIBUTES = _resolveSetOption(cfg, "ADD_URI_SAFE_ATTR", DEFAULT_URI_SAFE_ATTRIBUTES, {
		transform: transformCaseFunc,
		base: DEFAULT_URI_SAFE_ATTRIBUTES,
	});
	DATA_URI_TAGS = _resolveSetOption(cfg, "ADD_DATA_URI_TAGS", DEFAULT_DATA_URI_TAGS, {
		transform: transformCaseFunc,
		base: DEFAULT_DATA_URI_TAGS,
	});
	FORBID_CONTENTS = _resolveSetOption(cfg, "FORBID_CONTENTS", DEFAULT_FORBID_CONTENTS, {
		transform: transformCaseFunc,
	});
	FORBID_TAGS = _resolveSetOption(cfg, "FORBID_TAGS", create(null), {
		transform: transformCaseFunc,
	});
	FORBID_ATTR = _resolveSetOption(cfg, "FORBID_ATTR", create(null), {
		transform: transformCaseFunc,
	});
	USE_PROFILES = objectHasOwnProperty(cfg, "USE_PROFILES")
		? cfg.USE_PROFILES && typeof cfg.USE_PROFILES === "object"
			? clone(cfg.USE_PROFILES)
			: cfg.USE_PROFILES
		: false;
	ALLOW_ARIA_ATTR = cfg.ALLOW_ARIA_ATTR !== false;
	ALLOW_DATA_ATTR = cfg.ALLOW_DATA_ATTR !== false;
	ALLOW_UNKNOWN_PROTOCOLS = cfg.ALLOW_UNKNOWN_PROTOCOLS || false;
	ALLOW_SELF_CLOSE_IN_ATTR = cfg.ALLOW_SELF_CLOSE_IN_ATTR !== false;
	SAFE_FOR_TEMPLATES = cfg.SAFE_FOR_TEMPLATES || false;
	SAFE_FOR_XML = cfg.SAFE_FOR_XML !== false;
	WHOLE_DOCUMENT = cfg.WHOLE_DOCUMENT || false;
	RETURN_DOM = cfg.RETURN_DOM || false;
	RETURN_DOM_FRAGMENT = cfg.RETURN_DOM_FRAGMENT || false;
	RETURN_TRUSTED_TYPE = cfg.RETURN_TRUSTED_TYPE || false;
	FORCE_BODY = cfg.FORCE_BODY || false;
	SANITIZE_DOM = cfg.SANITIZE_DOM !== false;
	SANITIZE_NAMED_PROPS = cfg.SANITIZE_NAMED_PROPS || false;
	KEEP_CONTENT = cfg.KEEP_CONTENT !== false;
	IN_PLACE = cfg.IN_PLACE || false;
	IS_ALLOWED_URI$1 = isRegex(cfg.ALLOWED_URI_REGEXP) ? cfg.ALLOWED_URI_REGEXP : IS_ALLOWED_URI;
	NAMESPACE = typeof cfg.NAMESPACE === "string" ? cfg.NAMESPACE : HTML_NAMESPACE;
	MATHML_TEXT_INTEGRATION_POINTS = _resolveObjectOption(
		cfg,
		"MATHML_TEXT_INTEGRATION_POINTS",
		DEFAULT_MATHML_TEXT_INTEGRATION_POINTS,
	);
	HTML_INTEGRATION_POINTS = _resolveObjectOption(
		cfg,
		"HTML_INTEGRATION_POINTS",
		DEFAULT_HTML_INTEGRATION_POINTS,
	);
	const customElementHandling = _resolveObjectOption(
		cfg,
		"CUSTOM_ELEMENT_HANDLING",
		DEFAULT_CUSTOM_ELEMENT_HANDLING,
	);
	CUSTOM_ELEMENT_HANDLING = create(null);
	if (
		objectHasOwnProperty(customElementHandling, "tagNameCheck") &&
		isRegexOrFunction(customElementHandling.tagNameCheck)
	)
		CUSTOM_ELEMENT_HANDLING.tagNameCheck = customElementHandling.tagNameCheck;
	if (
		objectHasOwnProperty(customElementHandling, "attributeNameCheck") &&
		isRegexOrFunction(customElementHandling.attributeNameCheck)
	)
		CUSTOM_ELEMENT_HANDLING.attributeNameCheck = customElementHandling.attributeNameCheck;
	if (
		objectHasOwnProperty(customElementHandling, "allowCustomizedBuiltInElements") &&
		typeof customElementHandling.allowCustomizedBuiltInElements === "boolean"
	)
		CUSTOM_ELEMENT_HANDLING.allowCustomizedBuiltInElements =
			customElementHandling.allowCustomizedBuiltInElements;
	seal(CUSTOM_ELEMENT_HANDLING);
	if (SAFE_FOR_TEMPLATES) ALLOW_DATA_ATTR = false;
	if (RETURN_DOM_FRAGMENT) RETURN_DOM = true;
	if (USE_PROFILES) {
		if (
			(objectHasOwnProperty(cfg, "ALLOWED_TAGS") || objectHasOwnProperty(cfg, "ALLOWED_ATTR")) &&
			typeof console !== "undefined" &&
			typeof console.warn === "function"
		)
			console.warn(
				"DOMPurify: USE_PROFILES overrides ALLOWED_TAGS and ALLOWED_ATTR. Do not use these options together.",
			);
		ALLOWED_TAGS = addToSet({}, text);
		ALLOWED_ATTR = create(null);
		if (USE_PROFILES.html === true) {
			addToSet(ALLOWED_TAGS, html$1);
			addToSet(ALLOWED_ATTR, html);
		}
		if (USE_PROFILES.svg === true) {
			addToSet(ALLOWED_TAGS, svg$1);
			addToSet(ALLOWED_ATTR, svg);
			addToSet(ALLOWED_ATTR, xml);
		}
		if (USE_PROFILES.svgFilters === true) {
			addToSet(ALLOWED_TAGS, svgFilters);
			addToSet(ALLOWED_ATTR, svg);
			addToSet(ALLOWED_ATTR, xml);
		}
		if (USE_PROFILES.mathMl === true) {
			addToSet(ALLOWED_TAGS, mathMl$1);
			addToSet(ALLOWED_ATTR, mathMl);
			addToSet(ALLOWED_ATTR, xml);
		}
	}
	EXTRA_ELEMENT_HANDLING.tagCheck = null;
	EXTRA_ELEMENT_HANDLING.attributeCheck = null;
	if (objectHasOwnProperty(cfg, "ADD_TAGS")) {
		if (typeof cfg.ADD_TAGS === "function") EXTRA_ELEMENT_HANDLING.tagCheck = cfg.ADD_TAGS;
		else if (arrayIsArray(cfg.ADD_TAGS)) {
			if (ALLOWED_TAGS === DEFAULT_ALLOWED_TAGS) ALLOWED_TAGS = cloneSet(ALLOWED_TAGS);
			addToSet(ALLOWED_TAGS, cfg.ADD_TAGS, transformCaseFunc);
		}
	}
	if (objectHasOwnProperty(cfg, "ADD_ATTR")) {
		if (typeof cfg.ADD_ATTR === "function") EXTRA_ELEMENT_HANDLING.attributeCheck = cfg.ADD_ATTR;
		else if (arrayIsArray(cfg.ADD_ATTR)) {
			if (ALLOWED_ATTR === DEFAULT_ALLOWED_ATTR) ALLOWED_ATTR = cloneSet(ALLOWED_ATTR);
			addToSet(ALLOWED_ATTR, cfg.ADD_ATTR, transformCaseFunc);
		}
	}
	if (objectHasOwnProperty(cfg, "ADD_FORBID_CONTENTS") && arrayIsArray(cfg.ADD_FORBID_CONTENTS)) {
		if (FORBID_CONTENTS === DEFAULT_FORBID_CONTENTS) FORBID_CONTENTS = cloneSet(FORBID_CONTENTS);
		addToSet(FORBID_CONTENTS, cfg.ADD_FORBID_CONTENTS, transformCaseFunc);
	}
	if (KEEP_CONTENT) ALLOWED_TAGS["#text"] = true;
	if (WHOLE_DOCUMENT) addToSet(ALLOWED_TAGS, ["html", "head", "body"]);
	if (ALLOWED_TAGS.table) {
		ALLOWED_TAGS.tbody = true;
		delete FORBID_TAGS.tbody;
	}
	if (cfg.TRUSTED_TYPES_POLICY) {
		if (typeof cfg.TRUSTED_TYPES_POLICY.createHTML !== "function")
			throw typeErrorCreate(
				'TRUSTED_TYPES_POLICY configuration option must provide a "createHTML" hook.',
			);
		if (typeof cfg.TRUSTED_TYPES_POLICY.createScriptURL !== "function")
			throw typeErrorCreate(
				'TRUSTED_TYPES_POLICY configuration option must provide a "createScriptURL" hook.',
			);
		const previousTrustedTypesPolicy = trustedTypesPolicy;
		trustedTypesPolicy = cfg.TRUSTED_TYPES_POLICY;
		try {
			emptyHTML = _createTrustedHTML("");
		} catch (error) {
			trustedTypesPolicy = previousTrustedTypesPolicy;
			throw error;
		}
	} else if (cfg.TRUSTED_TYPES_POLICY === null) {
		trustedTypesPolicy = void 0;
		emptyHTML = "";
	} else {
		if (trustedTypesPolicy === void 0) trustedTypesPolicy = _getDefaultTrustedTypesPolicy();
		if (trustedTypesPolicy && typeof emptyHTML === "string") emptyHTML = _createTrustedHTML("");
	}
	CONFIG = freeze(cfg);
});
/** @line 1336 */
(function () {
	let t = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : {};
	((!t || typeof t != "object") && (t = {}),
		(t = $t(t)),
		(pt = no.indexOf(t.PARSER_MEDIA_TYPE) === -1 ? oo : t.PARSER_MEDIA_TYPE),
		(S = pt === "application/xhtml+xml" ? Ae : K),
		(E = J(t, "ALLOWED_TAGS", Jt, { transform: S })),
		(A = J(t, "ALLOWED_ATTR", Qt, { transform: S })),
		(Ke = J(t, "ALLOWED_NAMESPACES", Zn, { transform: Ae })),
		($e = J(t, "ADD_URI_SAFE_ATTR", Xe, { transform: S, base: Xe })),
		(je = J(t, "ADD_DATA_URI_TAGS", Ve, { transform: S, base: Ve })),
		(it = J(t, "FORBID_CONTENTS", Ye, { transform: S })),
		(Et = J(t, "FORBID_TAGS", Q(null), { transform: S })),
		(ze = J(t, "FORBID_ATTR", Q(null), { transform: S })),
		(ut = N(t, "USE_PROFILES")
			? t.USE_PROFILES && typeof t.USE_PROFILES == "object"
				? $t(t.USE_PROFILES)
				: t.USE_PROFILES
			: !1),
		(Fe = t.ALLOW_ARIA_ATTR !== !1),
		(te = t.ALLOW_DATA_ATTR !== !1),
		(He = t.ALLOW_UNKNOWN_PROTOCOLS || !1),
		(ee = t.ALLOW_SELF_CLOSE_IN_ATTR !== !1),
		(V = t.SAFE_FOR_TEMPLATES || !1),
		(nt = t.SAFE_FOR_XML !== !1),
		(ot = t.WHOLE_DOCUMENT || !1),
		(ct = t.RETURN_DOM || !1),
		(xt = t.RETURN_DOM_FRAGMENT || !1),
		(oe = t.RETURN_TRUSTED_TYPE || !1),
		(ne = t.FORCE_BODY || !1),
		(Ge = t.SANITIZE_DOM !== !1),
		(Be = t.SANITIZE_NAMED_PROPS || !1),
		(re = t.KEEP_CONTENT !== !1),
		(ie = t.IN_PLACE || !1),
		(Ue = Zo(t.ALLOWED_URI_REGEXP) ? t.ALLOWED_URI_REGEXP : Rn),
		(ft = typeof t.NAMESPACE == "string" ? t.NAMESPACE : x),
		(ae = De(t, "MATHML_TEXT_INTEGRATION_POINTS", Jn)),
		(le = De(t, "HTML_INTEGRATION_POINTS", Qn)));
	let e = De(t, "CUSTOM_ELEMENT_HANDLING", to);
	if (
		((z = Q(null)),
		N(e, "tagNameCheck") && qe(e.tagNameCheck) && (z.tagNameCheck = e.tagNameCheck),
		N(e, "attributeNameCheck") &&
			qe(e.attributeNameCheck) &&
			(z.attributeNameCheck = e.attributeNameCheck),
		N(e, "allowCustomizedBuiltInElements") &&
			typeof e.allowCustomizedBuiltInElements == "boolean" &&
			(z.allowCustomizedBuiltInElements = e.allowCustomizedBuiltInElements),
		y(z),
		V && (te = !1),
		xt && (ct = !0),
		ut &&
			((N(t, "ALLOWED_TAGS") || N(t, "ALLOWED_ATTR")) &&
				typeof console < "u" &&
				typeof console.warn == "function" &&
				console.warn(
					"DOMPurify: USE_PROFILES overrides ALLOWED_TAGS and ALLOWED_ATTR. Do not use these options together.",
				),
			(E = d({}, An)),
			(A = Q(null)),
			ut.html === !0 && (d(E, En), d(A, yn)),
			ut.svg === !0 && (d(E, Se), d(A, Re), d(A, jt)),
			ut.svgFilters === !0 && (d(E, be), d(A, Re), d(A, jt)),
			ut.mathMl === !0 && (d(E, Oe), d(A, Sn), d(A, jt))),
		(q.tagCheck = null),
		(q.attributeCheck = null),
		N(t, "ADD_TAGS") &&
			(typeof t.ADD_TAGS == "function"
				? (q.tagCheck = t.ADD_TAGS)
				: _t(t.ADD_TAGS) && (E === Jt && (E = Nt(E)), d(E, t.ADD_TAGS, S))),
		N(t, "ADD_ATTR") &&
			(typeof t.ADD_ATTR == "function"
				? (q.attributeCheck = t.ADD_ATTR)
				: _t(t.ADD_ATTR) && (A === Qt && (A = Nt(A)), d(A, t.ADD_ATTR, S))),
		N(t, "ADD_FORBID_CONTENTS") &&
			_t(t.ADD_FORBID_CONTENTS) &&
			(it === Ye && (it = Nt(it)), d(it, t.ADD_FORBID_CONTENTS, S)),
		re && (E["#text"] = !0),
		ot && d(E, ["html", "head", "body"]),
		E.table && ((E.tbody = !0), delete Et.tbody),
		t.TRUSTED_TYPES_POLICY)
	) {
		if (typeof t.TRUSTED_TYPES_POLICY.createHTML != "function")
			throw B('TRUSTED_TYPES_POLICY configuration option must provide a "createHTML" hook.');
		if (typeof t.TRUSTED_TYPES_POLICY.createScriptURL != "function")
			throw B('TRUSTED_TYPES_POLICY configuration option must provide a "createScriptURL" hook.');
		let n = M;
		M = t.TRUSTED_TYPES_POLICY;
		try {
			et = gt("");
		} catch (o) {
			throw ((M = n), o);
		}
	} else
		t.TRUSTED_TYPES_POLICY === null
			? ((M = void 0), (et = ""))
			: (M === void 0 && (M = zn()), M && typeof et == "string" && (et = gt("")));
	At = R(t);
});
/** @line 1336 */
(function () {
	let t = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
	((t && "object" == typeof t) || (t = {}),
		(t = Z(t)),
		(e2 =
			"application/xhtml+xml" ===
			(e0 = -1 === e1.indexOf(t.PARSER_MEDIA_TYPE) ? "text/html" : t.PARSER_MEDIA_TYPE)
				? I
				: L),
		(ei = tP(t, "ALLOWED_TAGS", el, { transform: e2 })),
		(ea = tP(t, "ALLOWED_ATTR", eu, { transform: e2 })),
		(eq = tP(t, "ALLOWED_NAMESPACES", e$, { transform: I })),
		(eU = tP(t, "ADD_URI_SAFE_ATTR", ej, { transform: e2, base: ej })),
		(ez = tP(t, "ADD_DATA_URI_TAGS", eF, { transform: e2, base: eF })),
		(eM = tP(t, "FORBID_CONTENTS", eP, { transform: e2 })),
		(es = tP(t, "FORBID_TAGS", h(null), { transform: e2 })),
		(ef = tP(t, "FORBID_ATTR", h(null), { transform: e2 })),
		(eI =
			!!W(t, "USE_PROFILES") &&
			(t.USE_PROFILES && "object" == typeof t.USE_PROFILES ? Z(t.USE_PROFILES) : t.USE_PROFILES)),
		(em = !1 !== t.ALLOW_ARIA_ATTR),
		(ed = !1 !== t.ALLOW_DATA_ATTR),
		(eh = t.ALLOW_UNKNOWN_PROTOCOLS || !1),
		(ey = !1 !== t.ALLOW_SELF_CLOSE_IN_ATTR),
		(eg = t.SAFE_FOR_TEMPLATES || !1),
		(eb = !1 !== t.SAFE_FOR_XML),
		(ev = t.WHOLE_DOCUMENT || !1),
		(eE = t.RETURN_DOM || !1),
		(e_ = t.RETURN_DOM_FRAGMENT || !1),
		(ex = t.RETURN_TRUSTED_TYPE || !1),
		(ew = t.FORCE_BODY || !1),
		(eO = !1 !== t.SANITIZE_DOM),
		(ek = t.SANITIZE_NAMED_PROPS || !1),
		(eN = !1 !== t.KEEP_CONTENT),
		(eC = t.IN_PLACE || !1),
		(eo = !(function (t) {
			if (!t) return !1;
			try {
				return (q(t, ""), !0);
			} catch (t) {
				return !1;
			}
		})(t.ALLOWED_URI_REGEXP)
			? tv
			: t.ALLOWED_URI_REGEXP),
		(eY = "string" == typeof t.NAMESPACE ? t.NAMESPACE : eW),
		(eX = tz(t, "MATHML_TEXT_INTEGRATION_POINTS", eK)),
		(eZ = tz(t, "HTML_INTEGRATION_POINTS", eV)));
	let r = tz(t, "CUSTOM_ELEMENT_HANDLING", eJ);
	if (
		((ec = h(null)),
		W(r, "tagNameCheck") && e5(r.tagNameCheck) && (ec.tagNameCheck = r.tagNameCheck),
		W(r, "attributeNameCheck") &&
			e5(r.attributeNameCheck) &&
			(ec.attributeNameCheck = r.attributeNameCheck),
		W(r, "allowCustomizedBuiltInElements") &&
			"boolean" == typeof r.allowCustomizedBuiltInElements &&
			(ec.allowCustomizedBuiltInElements = r.allowCustomizedBuiltInElements),
		d(ec),
		eg && (ed = !1),
		e_ && (eE = !0),
		eI &&
			((W(t, "ALLOWED_TAGS") || W(t, "ALLOWED_ATTR")) &&
				"u" > typeof console &&
				"function" == typeof console.warn &&
				console.warn(
					"DOMPurify: USE_PROFILES overrides ALLOWED_TAGS and ALLOWED_ATTR. Do not use these options together.",
				),
			(ei = V({}, tl)),
			(ea = h(null)),
			!0 === eI.html && (V(ei, tt), V(ea, ta)),
			!0 === eI.svg && (V(ei, te), V(ea, tu), V(ea, ts)),
			!0 === eI.svgFilters && (V(ei, tn), V(ea, tu), V(ea, ts)),
			!0 === eI.mathMl && (V(ei, to), V(ea, tc), V(ea, ts))),
		(ep.tagCheck = null),
		(ep.attributeCheck = null),
		W(t, "ADD_TAGS") &&
			("function" == typeof t.ADD_TAGS
				? (ep.tagCheck = t.ADD_TAGS)
				: _(t.ADD_TAGS) && (ei === el && (ei = J(ei)), V(ei, t.ADD_TAGS, e2))),
		W(t, "ADD_ATTR") &&
			("function" == typeof t.ADD_ATTR
				? (ep.attributeCheck = t.ADD_ATTR)
				: _(t.ADD_ATTR) && (ea === eu && (ea = J(ea)), V(ea, t.ADD_ATTR, e2))),
		W(t, "ADD_FORBID_CONTENTS") &&
			_(t.ADD_FORBID_CONTENTS) &&
			(eM === eP && (eM = J(eM)), V(eM, t.ADD_FORBID_CONTENTS, e2)),
		eN && (ei["#text"] = !0),
		ev && V(ei, ["html", "head", "body"]),
		ei.table && ((ei.tbody = !0), delete es.tbody),
		t.TRUSTED_TYPES_POLICY)
	) {
		if ("function" != typeof t.TRUSTED_TYPES_POLICY.createHTML)
			throw $('TRUSTED_TYPES_POLICY configuration option must provide a "createHTML" hook.');
		if ("function" != typeof t.TRUSTED_TYPES_POLICY.createScriptURL)
			throw $('TRUSTED_TYPES_POLICY configuration option must provide a "createScriptURL" hook.');
		let n = e;
		e = t.TRUSTED_TYPES_POLICY;
		try {
			t0 = t9("");
		} catch (t) {
			throw ((e = n), t);
		}
	} else
		null === t.TRUSTED_TYPES_POLICY
			? ((e = void 0), (t0 = ""))
			: (void 0 === e && (t1 || ((n = tI(X, u)), (t1 = !0)), (e = n)),
				e && "string" == typeof t0 && (t0 = t9("")));
	e3 = m(t);
});
/** @line 1472 */
(function _checkSvgNamespace2(tagName, parentNamespace, parentTagName) {
	if (parentNamespace === HTML_NAMESPACE) return tagName === "svg";
	if (parentNamespace === MATHML_NAMESPACE)
		return (
			tagName === "svg" &&
			(parentTagName === "annotation-xml" || MATHML_TEXT_INTEGRATION_POINTS[parentTagName])
		);
	return Boolean(ALL_SVG_TAGS[tagName]);
});
/** @line 1472 */
(function (t, e, n) {
	return e === x
		? t === "svg"
		: e === kt
			? t === "svg" && (n === "annotation-xml" || ae[n])
			: !!Ze[t];
});
/** @line 1485 */
(function _checkMathMlNamespace2(tagName, parentNamespace, parentTagName) {
	if (parentNamespace === HTML_NAMESPACE) return tagName === "math";
	if (parentNamespace === SVG_NAMESPACE)
		return tagName === "math" && HTML_INTEGRATION_POINTS[parentTagName];
	return Boolean(ALL_MATHML_TAGS[tagName]);
});
/** @line 1485 */
(function (t, e, n) {
	return e === x ? t === "math" : e === Ut ? t === "math" && le[n] : !!Je[t];
});
/** @line 1498 */
(function _checkHtmlNamespace2(tagName, parentNamespace, parentTagName) {
	if (parentNamespace === SVG_NAMESPACE && !HTML_INTEGRATION_POINTS[parentTagName]) return false;
	if (parentNamespace === MATHML_NAMESPACE && !MATHML_TEXT_INTEGRATION_POINTS[parentTagName])
		return false;
	return (
		!ALL_MATHML_TAGS[tagName] && (COMMON_SVG_AND_HTML_ELEMENTS[tagName] || !ALL_SVG_TAGS[tagName])
	);
});
/** @line 1498 */
(function (t, e, n) {
	return (e === Ut && !le[n]) || (e === kt && !ae[n]) ? !1 : !Je[t] && (eo[t] || !Ze[t]);
});
/** @line 1509 */
(function _checkValidNamespace2(element) {
	const elementNamespace = _readNamespaceURI(element);
	const tagName = stringToLowerCase(_readNodeName(element));
	const parentNode = getParentNode(element);
	let parentNamespace = NAMESPACE;
	let parentTagName = "template";
	if (parentNode && _readNodeType(parentNode) === NODE_TYPE.element) {
		parentNamespace = _readNamespaceURI(parentNode);
		parentTagName = stringToLowerCase(_readNodeName(parentNode));
	}
	if (!ALLOWED_NAMESPACES[elementNamespace]) return false;
	if (elementNamespace === SVG_NAMESPACE)
		return _checkSvgNamespace(tagName, parentNamespace, parentTagName);
	if (elementNamespace === MATHML_NAMESPACE)
		return _checkMathMlNamespace(tagName, parentNamespace, parentTagName);
	if (elementNamespace === HTML_NAMESPACE)
		return _checkHtmlNamespace(tagName, parentNamespace, parentTagName);
	return PARSER_MEDIA_TYPE === "application/xhtml+xml";
});
/** @line 1509 */
(function (t) {
	let e = vt(t),
		n = K(j(t)),
		o = Y(t),
		l = ft,
		u = "template";
	return (
		o && v(o) === T.element && ((l = vt(o)), (u = K(j(o)))),
		Ke[e]
			? e === Ut
				? io(n, l, u)
				: e === kt
					? so(n, l, u)
					: e === x
						? ao(n, l, u)
						: pt === "application/xhtml+xml"
			: !1
	);
});
/** @line 1509 */
(function (t) {
	var e, n, r, o, i, l;
	let a = tQ(t),
		u = L(tZ(t)),
		c = tY(t),
		s = eY,
		f = "template";
	return (
		c && 1 === tV(c) && ((s = tQ(c)), (f = L(tZ(c)))),
		!!eq[a] &&
			(a === eB
				? ((e = s),
					(n = f),
					e === eW
						? "svg" === u
						: e === eH
							? "svg" === u && ("annotation-xml" === n || eX[n])
							: !!e7[u])
				: a === eH
					? ((r = s), (o = f), r === eW ? "math" === u : r === eB ? "math" === u && eZ[o] : !!e4[u])
					: a === eW
						? ((i = s),
							(l = f),
							(i !== eB || !!eZ[l]) && (i !== eH || !!eX[l]) && !e4[u] && (eQ[u] || !e7[u]))
						: "application/xhtml+xml" === e0)
	);
});
/** @line 1530 */
(function _forceRemove2(node) {
	arrayPush(DOMPurify.removed, { element: node });
	_unmarkVisited(node);
	try {
		getParentNode(node).removeChild(node);
	} catch (_) {
		remove(node);
		if (!getParentNode(node))
			throw typeErrorCreate(
				"a node selected for removal could not be detached from its tree and cannot be safely returned; refusing to sanitize in place",
			);
	}
});
/** @line 1530 */
(function (t) {
	(Rt(r.removed, { element: t }), nn(t));
	try {
		Y(t).removeChild(t);
	} catch {
		if ((Ie(t), !Y(t)))
			throw B(
				"a node selected for removal could not be detached from its tree and cannot be safely returned; refusing to sanitize in place",
			);
	}
});
/** @line 1530 */
(function (t) {
	(A(o.removed, { element: t }), ng(t));
	try {
		tY(t).removeChild(t);
	} catch (e) {
		if ((tU(t), !tY(t)))
			throw $(
				"a node selected for removal could not be detached from its tree and cannot be safely returned; refusing to sanitize in place",
			);
	}
});
/** @line 1566 */
(function _neutralizeRoot2(root) {
	_neutralizeSubtree(root);
	const childNodes = getChildNodes(root);
	if (childNodes)
		arrayForEach(arraySlice(childNodes), (child) => {
			try {
				removeChild(root, child);
			} catch (_) {}
		});
	if (_readNodeType(root) === NODE_TYPE.element) _stripAttributes(root, false);
});
/** @line 1566 */
(function (t) {
	yt(t);
	let e = at(t);
	(e &&
		I(dn(e), (n) => {
			try {
				Mn(t, n);
			} catch {}
		}),
		v(t) === T.element && ce(t, !1));
});
/** @line 1566 */
(function (t) {
	na(t);
	let e = tW(t);
	(e &&
		v(w(e), (e) => {
			try {
				tj(t, e);
			} catch (t) {}
		}),
		1 === tV(t) && ni(t, !1));
});
/** @line 1585 */
(function _removeAttribute2(name, element, attr) {
	if (!attr)
		try {
			attr = element.getAttributeNode(name);
		} catch (_) {
			attr = null;
		}
	arrayPush(DOMPurify.removed, {
		attribute: attr || null,
		from: element,
	});
	if (attr) _stripAttributeNode(element, attr, name);
	else
		try {
			element.removeAttribute(name);
		} catch (_) {}
	if (name === "is") {
		if (RETURN_DOM || RETURN_DOM_FRAGMENT)
			try {
				_forceRemove(element);
			} catch (_) {}
		else
			try {
				element.setAttribute(name, "");
			} catch (_) {}
	}
});
/** @line 1585 */
(function (t, e, n) {
	if (!n)
		try {
			n = e.getAttributeNode(t);
		} catch {
			n = null;
		}
	if ((Rt(r.removed, { attribute: n || null, from: e }), n)) Qe(e, n, t);
	else
		try {
			e.removeAttribute(t);
		} catch {}
	if (t === "is")
		if (ct || xt)
			try {
				Z(e);
			} catch {}
		else
			try {
				e.setAttribute(t, "");
			} catch {}
});
/** @line 1585 */
(function (t, e, n) {
	if (!n)
		try {
			n = e.getAttributeNode(t);
		} catch (t) {
			n = null;
		}
	if ((A(o.removed, { attribute: n || null, from: e }), n)) nn(e, n, t);
	else
		try {
			e.removeAttribute(t);
		} catch (t) {}
	if ("is" === t)
		if (eE || e_)
			try {
				ne(e);
			} catch (t) {}
		else
			try {
				e.setAttribute(t, "");
			} catch (t) {}
});
/** @line 1615 */
(function _stripAttributes2(element, keepAllowed) {
	const attributes = getAttributes(element);
	if (!attributes) return;
	for (let i = attributes.length - 1; i >= 0; --i) {
		const attribute = attributes[i];
		const name = attribute && attribute.name;
		if (typeof name === "string" && !(keepAllowed && ALLOWED_ATTR[transformCaseFunc(name)]))
			_stripAttributeNode(element, attribute, name);
	}
});
/** @line 1615 */
(function (t, e) {
	let n = Kt(t);
	if (n)
		for (let o = n.length - 1; o >= 0; --o) {
			let l = n[o],
				u = l && l.name;
			typeof u == "string" && !(e && A[S(u)]) && Qe(t, l, u);
		}
});
/** @line 1615 */
(function (t, e) {
	let n = tq(t);
	if (n)
		for (let r = n.length - 1; r >= 0; --r) {
			let o = n[r],
				i = o && o.name;
			"string" != typeof i || (e && ea[e2(i)]) || nn(t, o, i);
		}
});
/** @line 1634 */
(function _walkTree2(root, visit) {
	let intoShadow = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : false;
	const stack = [root];
	while (stack.length > 0) {
		const node = stack.pop();
		if (visit(node) === false) continue;
		if (intoShadow && _readNodeType(node) === NODE_TYPE.element) {
			const shadowRoot = getShadowRoot(node);
			if (_isDocumentFragment(shadowRoot)) stack.push(shadowRoot);
		}
		const childNodes = getChildNodes(node);
		if (childNodes) for (let i = childNodes.length - 1; i >= 0; --i) stack.push(childNodes[i]);
	}
});
/** @line 1634 */
(function (t, e) {
	let n = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : !1,
		o = [t];
	for (; o.length > 0;) {
		let l = o.pop();
		if (e(l) === !1) continue;
		if (n && v(l) === T.element) {
			let f = Xt(l);
			dt(f) && o.push(f);
		}
		let u = at(l);
		if (u) for (let f = u.length - 1; f >= 0; --f) o.push(u[f]);
	}
});
/** @line 1634 */
(function (t, e) {
	let n = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
		r = [t];
	for (; r.length > 0;) {
		let t = r.pop();
		if (!1 === e(t)) continue;
		if (n && 1 === tV(t)) {
			let e = tG(t);
			nD(e) && r.push(e);
		}
		let o = tW(t);
		if (o) for (let t = o.length - 1; t >= 0; --t) r.push(o[t]);
	}
});
/** @line 1681 */
(function _observeMirrorTargets2(before) {
	let observer = null;
	if (!MutationObserver) return observer;
	arrayForEach(before, (node) => {
		if (
			_readNodeType(node) === NODE_TYPE.element &&
			transformCaseFunc(_readNodeName(node)) === "selectedcontent"
		) {
			observer = observer || new MutationObserver(() => void 0);
			observer.observe(node, { childList: true });
		}
	});
	return observer;
});
/** @line 1681 */
(function (t) {
	let e = null;
	return (
		C &&
			I(t, (n) => {
				v(n) === T.element &&
					S(j(n)) === "selectedcontent" &&
					((e = e || new C(() => {})), e.observe(n, { childList: !0 }));
			}),
		e
	);
});
/** @line 1681 */
(function (t) {
	let e = null;
	return (
		G &&
			v(t, (t) => {
				1 === tV(t) &&
					"selectedcontent" === e2(tZ(t)) &&
					(e = e || new G(() => void 0)).observe(t, { childList: !0 });
			}),
		e
	);
});
/** @line 1684 */
(node) => {
	if (
		_readNodeType(node) === NODE_TYPE.element &&
		transformCaseFunc(_readNodeName(node)) === "selectedcontent"
	) {
		observer = observer || new MutationObserver(() => void 0);
		observer.observe(node, { childList: true });
	}
};
/** @line 1684 */
(n) => {
	v(n) === T.element &&
		S(j(n)) === "selectedcontent" &&
		((e = e || new C(() => {})), e.observe(n, { childList: !0 }));
};
/** @line 1684 */
(t) => {
	1 === tV(t) &&
		"selectedcontent" === e2(tZ(t)) &&
		(e = e || new G(() => void 0)).observe(t, { childList: !0 });
};
/** @line 1698 */
(function _neutralizeMirrorCopies2(observer) {
	arrayForEach(observer.takeRecords(), (record) => {
		arrayForEach(record.addedNodes, _neutralizeSubtree);
		arrayForEach(record.removedNodes, _neutralizeSubtree);
	});
	observer.disconnect();
});
/** @line 1698 */
(function (t) {
	(I(t.takeRecords(), (e) => {
		(I(e.addedNodes, yt), I(e.removedNodes, yt));
	}),
		t.disconnect());
});
/** @line 1713 */
(function _neutralizeEscapedElements2(root, before) {
	const reachable = setCreate();
	arrayForEach(_collectLiveNodes(root), (node) => {
		if (_readNodeType(node) === NODE_TYPE.element) setAdd(reachable, node);
	});
	arrayForEach(before, (node) => {
		if (_readNodeType(node) === NODE_TYPE.element && !setHas(reachable, node))
			_stripAttributes(node, true);
	});
});
/** @line 1713 */
(function (t, e) {
	let n = ge();
	(I(fe(t), (o) => {
		v(o) === T.element && Ee(n, o);
	}),
		I(e, (o) => {
			v(o) === T.element && !Lt(n, o) && ce(o, !0);
		}));
});
/** @line 1713 */
(function (t, e) {
	let n = x();
	(v(nu(t), (t) => {
		1 === tV(t) && O(n, t);
	}),
		v(e, (t) => {
			1 !== tV(t) || k(n, t) || ni(t, !0);
		}));
});
/** @line 1730 */
(function _neutralizeDiscarded2(root, before) {
	let rootRemoved = false;
	arrayForEach(DOMPurify.removed, (entry) => {
		if (entry.element) {
			rootRemoved = rootRemoved || entry.element === root;
			_neutralizeSubtree(entry.element);
		}
	});
	_neutralizeEscapedElements(root, before);
	return rootRemoved;
});
/** @line 1730 */
(function (t, e) {
	let n = !1;
	return (
		I(r.removed, (o) => {
			o.element && ((n = n || o.element === t), yt(o.element));
		}),
		po(t, e),
		n
	);
});
/** @line 1763 */
(function _sanitizeUnvisitedNodes2(root, before) {
	const visited = IN_PLACE_VISITED;
	let original = null;
	const getOriginal = () => {
		if (!original) {
			original = setCreate();
			arrayForEach(before, (beforeNode) => {
				setAdd(original, beforeNode);
			});
		}
		return original;
	};
	for (let round = 0; ; round++) {
		const live = _collectLiveNodes(root);
		const containers = [root];
		let pending = false;
		arrayForEach(live, (node) => {
			if (_readNodeType(node) === NODE_TYPE.documentFragment) arrayPush(containers, node);
			else if (!pending && !setHas(visited, node)) pending = setHas(getOriginal(), node);
		});
		if (!pending) return;
		if (round >= MAX_UNVISITED_ROUNDS)
			throw typeErrorCreate(
				"the tree kept changing during in-place sanitization; refusing to return it",
			);
		arrayForEach(containers, (container, index) => {
			_sanitizeUnvisitedIn(container, index > 0, root, getOriginal());
		});
	}
});
/** @line 1763 */
(function (t, e) {
	let n = $,
		o = null,
		l = () => (
			o ||
				((o = ge()),
				I(e, (u) => {
					Ee(o, u);
				})),
			o
		);
	for (let u = 0; ; u++) {
		let f = fe(t),
			h = [t],
			X = !1;
		if (
			(I(f, (H) => {
				v(H) === T.documentFragment ? Rt(h, H) : !X && !Lt(n, H) && (X = Lt(l(), H));
			}),
			!X)
		)
			return;
		if (u >= en)
			throw B("the tree kept changing during in-place sanitization; refusing to return it");
		I(h, (H, G) => {
			_o(H, G > 0, t, l());
		});
	}
});
/** @line 1763 */
(function (t, e) {
	let n = eR,
		r = null,
		o = () => (
			r ||
				((r = x()),
				v(e, (t) => {
					O(r, t);
				})),
			r
		);
	for (let e = 0; ; e++) {
		let r = nu(t),
			i = [t],
			l = !1;
		if (
			(v(r, (t) => {
				11 === tV(t) ? A(i, t) : l || k(n, t) || (l = k(o(), t));
			}),
			!l)
		)
			return;
		if (e >= 8)
			throw $("the tree kept changing during in-place sanitization; refusing to return it");
		v(i, (e, n) => {
			nh(e, n > 0, t, o());
		});
	}
});
/** @line 1766 */
() => {
	if (!original) {
		original = setCreate();
		arrayForEach(before, (beforeNode) => {
			setAdd(original, beforeNode);
		});
	}
	return original;
};
/** @line 1779 */
(node) => {
	if (_readNodeType(node) === NODE_TYPE.documentFragment) arrayPush(containers, node);
	else if (!pending && !setHas(visited, node)) pending = setHas(getOriginal(), node);
};
/** @line 1779 */
(H) => {
	v(H) === T.documentFragment ? Rt(h, H) : !X && !Lt(n, H) && (X = Lt(l(), H));
};
/** @line 1779 */
(t) => {
	11 === tV(t) ? A(i, t) : l || k(n, t) || (l = k(o(), t));
};
/** @line 1798 */
(function _sanitizeUnvisitedIn2(container, inShadow, root, original) {
	const iterator = _createNodeIterator(container);
	let node;
	while ((node = iterator.nextNode())) {
		if (!setHas(original, node) || setHas(IN_PLACE_VISITED, node)) continue;
		if (inShadow) _executeHooks(hooks.uponSanitizeShadowNode, node, null);
		_sanitizeNode(node, root);
	}
});
/** @line 1798 */
(function (t, e, n, o) {
	let l = Ht(t),
		u;
	for (; (u = l.nextNode());)
		!Lt(o, u) || Lt($, u) || (e && F(b.uponSanitizeShadowNode, u, null), _e(u, n));
});
/** @line 1798 */
(function (t, e, n, r) {
	let o,
		i = nS(t);
	for (; (o = i.nextNode());)
		!k(r, o) || k(eR, o) || (e && nC(er.uponSanitizeShadowNode, o, null), nG(o, n));
});
/** @line 1813 */
(function _markVisited2(node) {
	if (!IN_PLACE_VISITED) return;
	setAdd(IN_PLACE_VISITED, node);
	const returns = mapGet(IN_PLACE_RETURNS, node);
	if (returns === void 0) return;
	if (returns >= MAX_UNVISITED_ROUNDS)
		throw typeErrorCreate(
			"the tree kept changing during in-place sanitization; refusing to return it",
		);
	mapSet(IN_PLACE_RETURNS, node, returns + 1);
});
/** @line 1813 */
(function (t) {
	if (!$) return;
	Ee($, t);
	let e = _n(rt, t);
	if (e !== void 0) {
		if (e >= en)
			throw B("the tree kept changing during in-place sanitization; refusing to return it");
		hn(rt, t, e + 1);
	}
});
/** @line 1813 */
(function (t) {
	if (!eR) return;
	O(eR, t);
	let e = C(eL, t);
	if (void 0 !== e) {
		if (e >= 8)
			throw $("the tree kept changing during in-place sanitization; refusing to return it");
		R(eL, t, e + 1);
	}
});
/** @line 1827 */
(function _unmarkVisited2(node) {
	if (!IN_PLACE_VISITED) return;
	setDelete(IN_PLACE_VISITED, node);
	if (mapGet(IN_PLACE_RETURNS, node) === void 0) mapSet(IN_PLACE_RETURNS, node, 0);
});
/** @line 1841 */
(function _isPatchLinkageAttribute2(lcName, lcTag) {
	if (!SAFE_FOR_XML) return false;
	if (lcName === "patchsrc") return true;
	return lcName === "for" && lcTag !== "label" && lcTag !== "output";
});
/** @line 1857 */
(function _neutralizePatchLinkage2(root) {
	if (!SAFE_FOR_XML) return;
	_walkTree(root, (node) => {
		const nodeType = _readNodeType(node);
		if (
			nodeType === NODE_TYPE.processingInstruction ||
			(nodeType === NODE_TYPE.comment && regExpTest(COMMENT_MARKUP_PROBE, node.data))
		) {
			try {
				remove(node);
			} catch (_) {}
			return false;
		}
		if (nodeType === NODE_TYPE.element) {
			const element = node;
			const lcTag = transformCaseFunc(_readNodeName(node));
			try {
				if (element.hasAttribute && element.hasAttribute("patchsrc"))
					element.removeAttribute("patchsrc");
				if (
					element.hasAttribute &&
					element.hasAttribute("for") &&
					_isPatchLinkageAttribute("for", lcTag)
				)
					element.removeAttribute("for");
			} catch (_) {}
		}
		return true;
	});
});
/** @line 1857 */
(function (t) {
	nt &&
		ue(t, (e) => {
			let n = v(e);
			if (n === T.processingInstruction || (n === T.comment && O(ur, e.data))) {
				try {
					Ie(e);
				} catch {}
				return !1;
			}
			if (n === T.element) {
				let o = e,
					l = S(j(e));
				try {
					(o.hasAttribute && o.hasAttribute("patchsrc") && o.removeAttribute("patchsrc"),
						o.hasAttribute && o.hasAttribute("for") && on("for", l) && o.removeAttribute("for"));
				} catch {}
			}
			return !0;
		});
});
/** @line 1857 */
(function (t) {
	eb &&
		nl(t, (t) => {
			let e = tV(t);
			if (7 === e || (8 === e && q(t_, t.data))) {
				try {
					tU(t);
				} catch (t) {}
				return !1;
			}
			if (1 === e) {
				let e = e2(tZ(t));
				try {
					(t.hasAttribute && t.hasAttribute("patchsrc") && t.removeAttribute("patchsrc"),
						t.hasAttribute && t.hasAttribute("for") && nb("for", e) && t.removeAttribute("for"));
				} catch (t) {}
			}
			return !0;
		});
});
/** @line 1859 */
(node) => {
	const nodeType = _readNodeType(node);
	if (
		nodeType === NODE_TYPE.processingInstruction ||
		(nodeType === NODE_TYPE.comment && regExpTest(COMMENT_MARKUP_PROBE, node.data))
	) {
		try {
			remove(node);
		} catch (_) {}
		return false;
	}
	if (nodeType === NODE_TYPE.element) {
		const element = node;
		const lcTag = transformCaseFunc(_readNodeName(node));
		try {
			if (element.hasAttribute && element.hasAttribute("patchsrc"))
				element.removeAttribute("patchsrc");
			if (
				element.hasAttribute &&
				element.hasAttribute("for") &&
				_isPatchLinkageAttribute("for", lcTag)
			)
				element.removeAttribute("for");
		} catch (_) {}
	}
	return true;
};
/** @line 1859 */
(e) => {
	let n = v(e);
	if (n === T.processingInstruction || (n === T.comment && O(ur, e.data))) {
		try {
			Ie(e);
		} catch {}
		return !1;
	}
	if (n === T.element) {
		let o = e,
			l = S(j(e));
		try {
			(o.hasAttribute && o.hasAttribute("patchsrc") && o.removeAttribute("patchsrc"),
				o.hasAttribute && o.hasAttribute("for") && on("for", l) && o.removeAttribute("for"));
		} catch {}
	}
	return !0;
};
/** @line 1859 */
(t) => {
	let e = tV(t);
	if (7 === e || (8 === e && q(t_, t.data))) {
		try {
			tU(t);
		} catch (t) {}
		return !1;
	}
	if (1 === e) {
		let e = e2(tZ(t));
		try {
			(t.hasAttribute && t.hasAttribute("patchsrc") && t.removeAttribute("patchsrc"),
				t.hasAttribute && t.hasAttribute("for") && nb("for", e) && t.removeAttribute("for"));
		} catch (t) {}
	}
	return !0;
};
/** @line 1884 */
(function _initDocument2(dirty) {
	let doc = null;
	let leadingWhitespace = null;
	if (FORCE_BODY) dirty = "<remove></remove>" + dirty;
	else {
		const matches = stringMatch(dirty, LEADING_WHITESPACE);
		leadingWhitespace = matches && matches[0];
	}
	if (PARSER_MEDIA_TYPE === "application/xhtml+xml" && NAMESPACE === HTML_NAMESPACE)
		dirty =
			'<html xmlns="http://www.w3.org/1999/xhtml"><head></head><body>' + dirty + "</body></html>";
	const dirtyPayload = trustedTypesPolicy ? _createTrustedHTML(dirty) : dirty;
	if (NAMESPACE === HTML_NAMESPACE)
		try {
			doc = new DOMParser().parseFromString(dirtyPayload, PARSER_MEDIA_TYPE);
		} catch (_) {}
	if (!doc || !doc.documentElement) {
		doc = implementation.createDocument(NAMESPACE, "template", null);
		try {
			doc.documentElement.innerHTML = IS_EMPTY_INPUT ? emptyHTML : dirtyPayload;
		} catch (_) {}
	}
	const body = doc.body || doc.documentElement;
	if (dirty && leadingWhitespace)
		body.insertBefore(document.createTextNode(leadingWhitespace), body.childNodes[0] || null);
	if (NAMESPACE === HTML_NAMESPACE)
		return getElementsByTagName.call(doc, WHOLE_DOCUMENT ? "html" : "body")[0];
	return WHOLE_DOCUMENT ? doc.documentElement : body;
});
/** @line 1884 */
(function (t) {
	let e = null,
		n = null;
	if (ne) t = "<remove></remove>" + t;
	else {
		let u = Wo(t, dr);
		n = u && u[0];
	}
	pt === "application/xhtml+xml" &&
		ft === x &&
		(t = '<html xmlns="http://www.w3.org/1999/xhtml"><head></head><body>' + t + "</body></html>");
	let o = M ? gt(t) : t;
	if (ft === x)
		try {
			e = new U().parseFromString(o, pt);
		} catch {}
	if (!e || !e.documentElement) {
		e = Zt.createDocument(ft, "template", null);
		try {
			e.documentElement.innerHTML = se ? et : o;
		} catch {}
	}
	let l = e.body || e.documentElement;
	return (
		t && n && l.insertBefore(a.createTextNode(n), l.childNodes[0] || null),
		ft === x ? Gn.call(e, ot ? "html" : "body")[0] : ot ? e.documentElement : l
	);
});
/** @line 1884 */
(function (t) {
	let n = null,
		r = null;
	if (ew) t = "<remove></remove>" + t;
	else {
		let e = M(t, tN);
		r = e && e[0];
	}
	"application/xhtml+xml" === e0 &&
		eY === eW &&
		(t = '<html xmlns="http://www.w3.org/1999/xhtml"><head></head><body>' + t + "</body></html>");
	let o = e ? t9(t) : t;
	if (eY === eW)
		try {
			n = new b().parseFromString(o, e0);
		} catch (t) {}
	if (!n || !n.documentElement) {
		n = t7.createDocument(eY, "template", null);
		try {
			n.documentElement.innerHTML = eG ? t0 : o;
		} catch (t) {}
	}
	let l = n.body || n.documentElement;
	return (t && r && l.insertBefore(i.createTextNode(r), l.childNodes[0] || null), eY === eW)
		? ee.call(n, ev ? "html" : "body")[0]
		: ev
			? n.documentElement
			: l;
});
/** @line 1917 */
(function _createNodeIterator2(root) {
	let characterDataOnly = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : false;
	const doc = getOwnerDocument ? getOwnerDocument(root) : root.ownerDocument;
	return createNodeIterator.call(
		doc || root,
		root,
		(characterDataOnly ? 0 : NodeFilter.SHOW_ELEMENT) |
			NodeFilter.SHOW_COMMENT |
			NodeFilter.SHOW_TEXT |
			NodeFilter.SHOW_PROCESSING_INSTRUCTION |
			NodeFilter.SHOW_CDATA_SECTION,
		null,
	);
});
/** @line 1917 */
(function (t) {
	let e = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : !1,
		n = Ce ? Ce(t) : t.ownerDocument;
	return Fn.call(
		n || t,
		t,
		(e ? 0 : L.SHOW_ELEMENT) |
			L.SHOW_COMMENT |
			L.SHOW_TEXT |
			L.SHOW_PROCESSING_INSTRUCTION |
			L.SHOW_CDATA_SECTION,
		null,
	);
});
/** @line 1917 */
(function (t) {
	let e = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
		n = tX ? tX(t) : t.ownerDocument;
	return t4.call(
		n || t,
		t,
		(e ? 0 : g.SHOW_ELEMENT) |
			g.SHOW_COMMENT |
			g.SHOW_TEXT |
			g.SHOW_PROCESSING_INSTRUCTION |
			g.SHOW_CDATA_SECTION,
		null,
	);
});
/** @line 1930 */
(function _stripTemplateExpressions2(value) {
	value = stringReplace(value, MUSTACHE_EXPR$1, " ");
	value = stringReplace(value, ERB_EXPR$1, " ");
	value = stringReplace(value, TMPLIT_EXPR$1, " ");
	return value;
});
/** @line 1930 */
(function (t) {
	return ((t = Dt(t, Wn, " ")), (t = Dt(t, Yn, " ")), (t = Dt(t, jn, " ")), t);
});
/** @line 1930 */
(function (t) {
	return ((t = P(t, tf, " ")), (t = P(t, tp, " ")), (t = P(t, tm, " ")));
});
/** @line 1945 */
(function _scrubTemplateExpressions(node) {
	var _node$querySelectorAl;
	_scrubOwnCharacterData(node);
	const templates =
		(_node$querySelectorAl = node.querySelectorAll) === null || _node$querySelectorAl === void 0
			? void 0
			: _node$querySelectorAl.call(node, "template");
	if (templates)
		arrayForEach(templates, (tmpl) => {
			if (_isDocumentFragment(tmpl.content)) _scrubTemplateExpressions2(tmpl.content);
		});
});
/** @line 1945 */
(function (t) {
	var e;
	de(t);
	let n = (e = t.querySelectorAll) === null || e === void 0 ? void 0 : e.call(t, "template");
	n &&
		I(n, (o) => {
			dt(o.content) && me(o.content);
		});
});
/** @line 1945 */
(function (t) {
	var e;
	nx(t);
	let n = null == (e = t.querySelectorAll) ? void 0 : e.call(t, "template");
	n &&
		v(n, (t) => {
			nD(t.content) && nw(t.content);
		});
});
/** @line 1976 */
(function _fosterTableContent2(root) {
	var _root$querySelectorAl;
	if (PARSER_MEDIA_TYPE === "application/xhtml+xml") return;
	const structures =
		(_root$querySelectorAl = root.querySelectorAll) === null || _root$querySelectorAl === void 0
			? void 0
			: _root$querySelectorAl.call(root, TABLE_STRUCTURE);
	if (!structures || structures.length === 0) return;
	arrayForEach(structures, (structure) => {
		arrayForEach(arraySlice(getChildNodes(structure)), (child) => {
			const nodeType = _readNodeType(child);
			if (
				!(nodeType === NODE_TYPE.text
					? regExpTest(NON_WHITESPACE, child.data)
					: nodeType === NODE_TYPE.element &&
						!TABLE_CONTENT[stringToLowerCase(_readNodeName(child))])
			)
				return;
			let table = structure;
			while (table && stringToLowerCase(_readNodeName(table)) !== "table")
				table = table === root ? null : getParentNode(table);
			const tableParent = table && table !== root ? getParentNode(table) : null;
			if (tableParent)
				try {
					tableParent.insertBefore(child, table);
				} catch (_) {}
		});
	});
});
/** @line 1976 */
(function (t) {
	var e;
	if (pt === "application/xhtml+xml") return;
	let n = (e = t.querySelectorAll) === null || e === void 0 ? void 0 : e.call(t, go);
	!n ||
		n.length === 0 ||
		I(n, (o) => {
			I(dn(at(o)), (l) => {
				let u = v(l);
				if (!(u === T.text ? O(or, l.data) : u === T.element && !Eo[K(j(l))])) return;
				let f = o;
				for (; f && K(j(f)) !== "table";) f = f === t ? null : Y(f);
				let h = f && f !== t ? Y(f) : null;
				if (h)
					try {
						h.insertBefore(l, f);
					} catch {}
			});
		});
});
/** @line 1976 */
(function (t) {
	var e;
	if ("application/xhtml+xml" === e0) return;
	let n =
		null == (e = t.querySelectorAll) ? void 0 : e.call(t, "table,tbody,thead,tfoot,tr,colgroup");
	n &&
		0 !== n.length &&
		v(n, (e) => {
			v(w(tW(e)), (n) => {
				let r = tV(n);
				if (!(3 === r ? q(th, n.data) : 1 === r && !nE[L(tZ(n))])) return;
				let o = e;
				for (; o && "table" !== L(tZ(o));) o = o === t ? null : tY(o);
				let i = o && o !== t ? tY(o) : null;
				if (i)
					try {
						i.insertBefore(n, o);
					} catch (t) {}
			});
		});
});
/** @line 1981 */
(structure) => {
	arrayForEach(arraySlice(getChildNodes(structure)), (child) => {
		const nodeType = _readNodeType(child);
		if (
			!(nodeType === NODE_TYPE.text
				? regExpTest(NON_WHITESPACE, child.data)
				: nodeType === NODE_TYPE.element && !TABLE_CONTENT[stringToLowerCase(_readNodeName(child))])
		)
			return;
		let table = structure;
		while (table && stringToLowerCase(_readNodeName(table)) !== "table")
			table = table === root ? null : getParentNode(table);
		const tableParent = table && table !== root ? getParentNode(table) : null;
		if (tableParent)
			try {
				tableParent.insertBefore(child, table);
			} catch (_) {}
	});
};
/** @line 1981 */
(o) => {
	I(dn(at(o)), (l) => {
		let u = v(l);
		if (!(u === T.text ? O(or, l.data) : u === T.element && !Eo[K(j(l))])) return;
		let f = o;
		for (; f && K(j(f)) !== "table";) f = f === t ? null : Y(f);
		let h = f && f !== t ? Y(f) : null;
		if (h)
			try {
				h.insertBefore(l, f);
			} catch {}
	});
};
/** @line 1981 */
(e) => {
	v(w(tW(e)), (n) => {
		let r = tV(n);
		if (!(3 === r ? q(th, n.data) : 1 === r && !nE[L(tZ(n))])) return;
		let o = e;
		for (; o && "table" !== L(tZ(o));) o = o === t ? null : tY(o);
		let i = o && o !== t ? tY(o) : null;
		if (i)
			try {
				i.insertBefore(n, o);
			} catch (t) {}
	});
};
/** @line 1982 */
(child) => {
	const nodeType = _readNodeType(child);
	if (
		!(nodeType === NODE_TYPE.text
			? regExpTest(NON_WHITESPACE, child.data)
			: nodeType === NODE_TYPE.element && !TABLE_CONTENT[stringToLowerCase(_readNodeName(child))])
	)
		return;
	let table = structure;
	while (table && stringToLowerCase(_readNodeName(table)) !== "table")
		table = table === root ? null : getParentNode(table);
	const tableParent = table && table !== root ? getParentNode(table) : null;
	if (tableParent)
		try {
			tableParent.insertBefore(child, table);
		} catch (_) {}
};
/** @line 1982 */
(l) => {
	let u = v(l);
	if (!(u === T.text ? O(or, l.data) : u === T.element && !Eo[K(j(l))])) return;
	let f = o;
	for (; f && K(j(f)) !== "table";) f = f === t ? null : Y(f);
	let h = f && f !== t ? Y(f) : null;
	if (h)
		try {
			h.insertBefore(l, f);
		} catch {}
};
/** @line 1982 */
(n) => {
	let r = tV(n);
	if (!(3 === r ? q(th, n.data) : 1 === r && !nE[L(tZ(n))])) return;
	let o = e;
	for (; o && "table" !== L(tZ(o));) o = o === t ? null : tY(o);
	let i = o && o !== t ? tY(o) : null;
	if (i)
		try {
			i.insertBefore(n, o);
		} catch (t) {}
};
/** @line 2001 */
(function _scrubOwnCharacterData2(node) {
	_fosterTableContent(node);
	node.normalize();
	const walker = _createNodeIterator(node, true);
	let previousText = null;
	let currentNode = walker.nextNode();
	while (currentNode) {
		let data = currentNode.data;
		if (regExpTest(NUL, data)) {
			data = stringReplace(data, NUL, "");
			currentNode.data = data;
		}
		if (regExpTest(TMPL_MARKER, data)) {
			data = _stripTemplateExpressions(data);
			currentNode.data = data;
		}
		if (data && _readNodeType(currentNode) === NODE_TYPE.text) {
			if (previousText) {
				const tail = previousText.data;
				const boundary = tail[tail.length - 1] + data[0];
				if (regExpTest(TMPL_MARKER, boundary))
					previousText.data = _stripTemplateExpressions(tail + data[0]);
			}
			previousText = currentNode;
		}
		currentNode = walker.nextNode();
	}
});
/** @line 2001 */
(function (t) {
	(Ao(t), t.normalize());
	let e = Ht(t, !0),
		n = null,
		o = e.nextNode();
	for (; o;) {
		let l = o.data;
		if (
			(O(On, l) && ((l = Dt(l, On, "")), (o.data = l)),
			O(bn, l) && ((l = Gt(l)), (o.data = l)),
			l && v(o) === T.text)
		) {
			if (n) {
				let u = n.data,
					f = u[u.length - 1] + l[0];
				O(bn, f) && (n.data = Gt(u + l[0]));
			}
			n = o;
		}
		o = e.nextNode();
	}
});
/** @line 2001 */
(function (t) {
	(n_(t), t.normalize());
	let e = nS(t, !0),
		n = null,
		r = e.nextNode();
	for (; r;) {
		let t = r.data;
		if (
			(q(ty, t) && ((t = P(t, ty, "")), (r.data = t)),
			q(td, t) && ((t = nA(t)), (r.data = t)),
			t && 3 === tV(r))
		) {
			if (n) {
				let e = n.data;
				q(td, e[e.length - 1] + t[0]) && (n.data = nA(e + t[0]));
			}
			n = r;
		}
		r = e.nextNode();
	}
});
/** @line 2036 */
(function _isClobbered2(element) {
	const realTagName = getNodeName ? getNodeName(element) : null;
	if (typeof realTagName !== "string") return false;
	if (transformCaseFunc(realTagName) !== "form") return false;
	return (
		typeof element.nodeName !== "string" ||
		typeof element.textContent !== "string" ||
		typeof element.removeChild !== "function" ||
		element.attributes !== getAttributes(element) ||
		typeof element.removeAttribute !== "function" ||
		typeof element.removeAttributeNode !== "function" ||
		typeof element.getAttributeNode !== "function" ||
		typeof element.setAttribute !== "function" ||
		typeof element.namespaceURI !== "string" ||
		typeof element.insertBefore !== "function" ||
		typeof element.hasChildNodes !== "function" ||
		element.nodeType !== getNodeType(element) ||
		element.childNodes !== getChildNodes(element)
	);
});
/** @line 2036 */
(function (t) {
	let e = lt ? lt(t) : null;
	return typeof e != "string" || S(e) !== "form"
		? !1
		: typeof t.nodeName != "string" ||
				typeof t.textContent != "string" ||
				typeof t.removeChild != "function" ||
				t.attributes !== Kt(t) ||
				typeof t.removeAttribute != "function" ||
				typeof t.removeAttributeNode != "function" ||
				typeof t.getAttributeNode != "function" ||
				typeof t.setAttribute != "function" ||
				typeof t.namespaceURI != "string" ||
				typeof t.insertBefore != "function" ||
				typeof t.hasChildNodes != "function" ||
				t.nodeType !== ht(t) ||
				t.childNodes !== at(t);
});
/** @line 2036 */
(function (t) {
	let e = tK ? tK(t) : null;
	return (
		"string" == typeof e &&
		"form" === e2(e) &&
		("string" != typeof t.nodeName ||
			"string" != typeof t.textContent ||
			"function" != typeof t.removeChild ||
			t.attributes !== tq(t) ||
			"function" != typeof t.removeAttribute ||
			"function" != typeof t.removeAttributeNode ||
			"function" != typeof t.getAttributeNode ||
			"function" != typeof t.setAttribute ||
			"string" != typeof t.namespaceURI ||
			"function" != typeof t.insertBefore ||
			"function" != typeof t.hasChildNodes ||
			t.nodeType !== t$(t) ||
			t.childNodes !== tW(t))
	);
});
/** @line 2049 */
(function _nodeTypeOf2(value) {
	if (!getNodeType || typeof value !== "object" || value === null) return null;
	try {
		const nodeType = getNodeType(value);
		return typeof nodeType === "number" ? nodeType : null;
	} catch (_) {
		return null;
	}
});
/** @line 2049 */
(function (t) {
	if (!ht || typeof t != "object" || t === null) return null;
	try {
		let e = ht(t);
		return typeof e == "number" ? e : null;
	} catch {
		return null;
	}
});
/** @line 2049 */
(function (t) {
	if (!t$ || "object" != typeof t || null === t) return null;
	try {
		let e = t$(t);
		return "number" == typeof e ? e : null;
	} catch (t) {
		return null;
	}
});
/** @line 2082 */
(function _isMalformedElement2(currentNode, tagName) {
	const isVoid = Boolean(VOID_ELEMENTS[tagName]);
	const literal = Boolean(LITERAL_TEXT_ELEMENTS[tagName]);
	if (!isVoid && !literal && !ESCAPABLE_TEXT_ELEMENTS[tagName]) return false;
	if (_readNamespaceURI(currentNode) !== HTML_NAMESPACE) return false;
	if (isVoid) return currentNode.hasChildNodes();
	if (_isNode(currentNode.firstElementChild)) return true;
	return (
		literal &&
		typeof currentNode.textContent === "string" &&
		regExpTest(ELEMENT_MARKUP_PROBE, currentNode.textContent)
	);
});
/** @line 2082 */
(function (t, e) {
	let n = !!Tr[e],
		o = !!_r[e];
	return (!n && !o && !hr[e]) || vt(t) !== x
		? !1
		: n
			? t.hasChildNodes()
			: St(t.firstElementChild)
				? !0
				: o && typeof t.textContent == "string" && O(Le, t.textContent);
});
/** @line 2082 */
(function (t, e) {
	let n = !!tL[e],
		r = !!tC[e];
	return (
		(!!n || !!r || !!tR[e]) &&
		tQ(t) === eW &&
		(n
			? t.hasChildNodes()
			: !!nN(t.firstElementChild) ||
				(r && "string" == typeof t.textContent && q(tE, t.textContent)))
	);
});
/** @line 2103 */
(function _isUnsafeNode2(currentNode, tagName, nodeType, root) {
	if (
		SAFE_FOR_XML &&
		nodeType === NODE_TYPE.element &&
		!(tagName === "body" && getParentNode(currentNode) === root) &&
		currentNode.hasChildNodes() &&
		!_isNode(currentNode.firstElementChild) &&
		regExpTest(ELEMENT_MARKUP_PROBE, currentNode.textContent) &&
		regExpTest(ELEMENT_MARKUP_PROBE, currentNode.innerHTML)
	)
		return true;
	if (SAFE_FOR_XML && nodeType === NODE_TYPE.element && _isMalformedElement(currentNode, tagName))
		return true;
	if (nodeType === NODE_TYPE.processingInstruction) return true;
	if (
		SAFE_FOR_XML &&
		nodeType === NODE_TYPE.comment &&
		regExpTest(COMMENT_UNSAFE, currentNode.data)
	)
		return true;
	return false;
});
/** @line 2103 */
(function (t, e, n, o) {
	return !!(
		(nt &&
			n === T.element &&
			!(e === "body" && Y(t) === o) &&
			t.hasChildNodes() &&
			!St(t.firstElementChild) &&
			O(Le, t.textContent) &&
			O(Le, t.innerHTML)) ||
		(nt && n === T.element && yo(t, e)) ||
		n === T.processingInstruction ||
		(nt && n === T.comment && O(fr, t.data))
	);
});
/** @line 2122 */
(function _matchesNameCheck2(check, name) {
	if (check instanceof RegExp) return regExpTest(check, name);
	if (check instanceof Function) {
		for (
			var _len = arguments.length, args = new Array(_len > 2 ? _len - 2 : 0), _key = 2;
			_key < _len;
			_key++
		)
			args[_key - 2] = arguments[_key];
		return Boolean(check(name, ...args));
	}
	return false;
});
/** @line 2122 */
(function (t, e) {
	if (t instanceof RegExp) return O(t, e);
	if (t instanceof Function) {
		for (var n = arguments.length, o = new Array(n > 2 ? n - 2 : 0), l = 2; l < n; l++)
			o[l - 2] = arguments[l];
		return !!t(e, ...o);
	}
	return !1;
});
/** @line 2122 */
(function (t, e) {
	if (t instanceof RegExp) return q(t, e);
	if (t instanceof Function) {
		for (var n = arguments.length, r = Array(n > 2 ? n - 2 : 0), o = 2; o < n; o++)
			r[o - 2] = arguments[o];
		return !!t(e, ...r);
	}
	return !1;
});
/** @line 2139 */
(function _sanitizeDisallowedNode2(currentNode, tagName, root) {
	if (
		!FORBID_TAGS[tagName] &&
		_isBasicCustomElement(tagName) &&
		_matchesNameCheck(CUSTOM_ELEMENT_HANDLING.tagNameCheck, tagName)
	)
		return false;
	if (KEEP_CONTENT && !FORBID_CONTENTS[tagName] && !FORBID_CONTENTS[stringToLowerCase(tagName)]) {
		const parentNode = getParentNode(currentNode);
		const childNodes = getChildNodes(currentNode);
		if (childNodes && parentNode && currentNode !== root) {
			const childCount = childNodes.length;
			for (let i = childCount - 1; i >= 0; --i)
				parentNode.insertBefore(childNodes[i], getNextSibling(currentNode));
		}
	}
	_forceRemove(currentNode);
	return true;
});
/** @line 2139 */
(function (t, e, n) {
	if (!Et[e] && cn(e) && Wt(z.tagNameCheck, e)) return !1;
	if (re && !it[e] && !it[K(e)]) {
		let o = Y(t),
			l = at(t);
		if (l && o && t !== n) {
			let u = l.length;
			for (let f = u - 1; f >= 0; --f) o.insertBefore(l[f], xn(t));
		}
	}
	return (Z(t), !0);
});
/** @line 2177 */
(function _handleHookDetachedNode2(currentNode, root) {
	if (currentNode === root || getParentNode(currentNode) !== null) return false;
	if (IN_PLACE) _neutralizeSubtree(currentNode);
	_unmarkVisited(currentNode);
	return true;
});
/** @line 2177 */
(function (t, e) {
	return t === e || Y(t) !== null ? !1 : (ie && yt(t), nn(t), !0);
});
/** @line 2192 */
(function _sanitizeElements2(currentNode, root) {
	_markVisited(currentNode);
	_executeHooks(hooks.beforeSanitizeElements, currentNode, null);
	if (_handleHookDetachedNode(currentNode, root)) return true;
	if (_isClobbered(currentNode)) {
		_forceRemove(currentNode);
		return true;
	}
	const tagName = transformCaseFunc(_readNodeName(currentNode));
	const nodeType = _readNodeType(currentNode);
	ALLOWED_TAGS = _forkSharedAllowlist(
		hooks.uponSanitizeElement,
		ALLOWED_TAGS,
		DEFAULT_ALLOWED_TAGS,
		SET_CONFIG_ALLOWED_TAGS,
	);
	_executeHooks(hooks.uponSanitizeElement, currentNode, {
		tagName,
		allowedTags: ALLOWED_TAGS,
	});
	if (_handleHookDetachedNode(currentNode, root)) return true;
	if (_isUnsafeNode(currentNode, tagName, nodeType, root)) {
		_forceRemove(currentNode);
		return true;
	}
	if (
		(FORBID_TAGS[tagName] ||
			(!(
				EXTRA_ELEMENT_HANDLING.tagCheck instanceof Function &&
				EXTRA_ELEMENT_HANDLING.tagCheck(tagName)
			) &&
				!ALLOWED_TAGS[tagName])) &&
		_sanitizeDisallowedNode(currentNode, tagName, root)
	)
		return true;
	if (nodeType === NODE_TYPE.element && !_checkValidNamespace(currentNode)) {
		_forceRemove(currentNode);
		return true;
	}
	if (
		(tagName === "noscript" || tagName === "noembed" || tagName === "noframes") &&
		regExpTest(FALLBACK_TAG_CLOSE, currentNode.innerHTML)
	) {
		_forceRemove(currentNode);
		return true;
	}
	if (SAFE_FOR_TEMPLATES && nodeType === NODE_TYPE.text) {
		const text2 = currentNode.textContent;
		const content = _stripTemplateExpressions(text2);
		if (text2 !== content) {
			arrayPush(DOMPurify.removed, { element: currentNode.cloneNode() });
			currentNode.textContent = content;
		}
	}
	_executeHooks(hooks.afterSanitizeElements, currentNode, null);
	return _handleHookDetachedNode(currentNode, root);
});
/** @line 2192 */
(function (t, e) {
	if ((ho(t), F(b.beforeSanitizeElements, t, null), bt(t, e))) return !0;
	if (Bt(t)) return (Z(t), !0);
	let n = S(j(t)),
		o = v(t);
	if (
		((E = an(b.uponSanitizeElement, E, Jt, Mt)),
		F(b.uponSanitizeElement, t, { tagName: n, allowedTags: E }),
		bt(t, e))
	)
		return !0;
	if (So(t, n, o, e)) return (Z(t), !0);
	if ((Et[n] || (!(q.tagCheck instanceof Function && q.tagCheck(n)) && !E[n])) && bo(t, n, e))
		return !0;
	if (
		(o === T.element && !lo(t)) ||
		((n === "noscript" || n === "noembed" || n === "noframes") && O(pr, t.innerHTML))
	)
		return (Z(t), !0);
	if (V && o === T.text) {
		let l = t.textContent,
			u = Gt(l);
		l !== u && (Rt(r.removed, { element: t.cloneNode() }), (t.textContent = u));
	}
	return (F(b.afterSanitizeElements, t, null), bt(t, e));
});
/** @line 2192 */
(function (t, e) {
	if ((ny(t), nC(er.beforeSanitizeElements, t, null), nP(t, e))) return !0;
	if (nO(t)) return (ne(t), !0);
	let n = e2(tZ(t)),
		r = tV(t);
	if (
		((ei = nM(er.uponSanitizeElement, ei, el, eS)),
		nC(er.uponSanitizeElement, t, { tagName: n, allowedTags: ei }),
		nP(t, e))
	)
		return !0;
	if (
		(eb &&
			1 === r &&
			("body" !== n || tY(t) !== e) &&
			t.hasChildNodes() &&
			!nN(t.firstElementChild) &&
			q(tE, t.textContent) &&
			q(tE, t.innerHTML)) ||
		(eb && 1 === r && nR(t, n)) ||
		7 === r ||
		(eb && 8 === r && q(tx, t.data))
	)
		return (ne(t), !0);
	if ((es[n] || (!(ep.tagCheck instanceof Function && ep.tagCheck(n)) && !ei[n])) && nI(t, n, e))
		return !0;
	if (
		(1 === r && !nt(t)) ||
		(("noscript" === n || "noembed" === n || "noframes" === n) && q(tO, t.innerHTML))
	)
		return (ne(t), !0);
	if (eg && 3 === r) {
		let e = t.textContent,
			n = nA(e);
		e !== n && (A(o.removed, { element: t.cloneNode() }), (t.textContent = n));
	}
	return (nC(er.afterSanitizeElements, t, null), nP(t, e));
});
/** @line 2240 */
(function _isValidAttribute2(lcTag, lcName, value) {
	if (FORBID_ATTR[lcName]) return false;
	if (_isPatchLinkageAttribute(lcName, lcTag)) return false;
	if (
		SANITIZE_DOM &&
		(lcName === "id" || lcName === "name") &&
		(value in document || value in formElement)
	)
		return false;
	const nameIsPermitted =
		ALLOWED_ATTR[lcName] ||
		(EXTRA_ELEMENT_HANDLING.attributeCheck instanceof Function &&
			EXTRA_ELEMENT_HANDLING.attributeCheck(lcName, lcTag));
	if (ALLOW_DATA_ATTR && regExpTest(DATA_ATTR$1, lcName)) return true;
	if (ALLOW_ARIA_ATTR && regExpTest(ARIA_ATTR$1, lcName)) return true;
	if (!nameIsPermitted)
		return (
			(_isBasicCustomElement(lcTag) &&
				_matchesNameCheck(CUSTOM_ELEMENT_HANDLING.tagNameCheck, lcTag) &&
				_matchesNameCheck(CUSTOM_ELEMENT_HANDLING.attributeNameCheck, lcName, lcTag)) ||
			(lcName === "is" &&
				CUSTOM_ELEMENT_HANDLING.allowCustomizedBuiltInElements &&
				_matchesNameCheck(CUSTOM_ELEMENT_HANDLING.tagNameCheck, value))
		);
	if (URI_SAFE_ATTRIBUTES[lcName]) return true;
	const compactValue = stringReplace(value, ATTR_WHITESPACE$1, "");
	if (regExpTest(IS_ALLOWED_URI$1, compactValue)) return true;
	if (
		(lcName === "src" || lcName === "xlink:href" || lcName === "href") &&
		lcTag !== "script" &&
		stringIndexOf(value, "data:") === 0 &&
		DATA_URI_TAGS[lcTag]
	)
		return true;
	if (ALLOW_UNKNOWN_PROTOCOLS && !regExpTest(IS_SCRIPT_OR_DATA$1, compactValue)) return true;
	return !value;
});
/** @line 2240 */
(function (t, e, n) {
	if (ze[e] || on(e, t) || (Ge && (e === "id" || e === "name") && (n in a || n in ro))) return !1;
	let o = A[e] || (q.attributeCheck instanceof Function && q.attributeCheck(e, t));
	if ((te && O(Vn, e)) || (Fe && O($n, e))) return !0;
	if (!o)
		return (
			(cn(t) && Wt(z.tagNameCheck, t) && Wt(z.attributeNameCheck, e, t)) ||
			(e === "is" && z.allowCustomizedBuiltInElements && Wt(z.tagNameCheck, n))
		);
	if ($e[e]) return !0;
	let l = Dt(n, Kn, "");
	return O(Ue, l) ||
		((e === "src" || e === "xlink:href" || e === "href") &&
			t !== "script" &&
			ye(n, "data:") === 0 &&
			je[t]) ||
		(He && !O(Xn, l))
		? !0
		: !n;
});
/** @line 2240 */
(function (t, e, n) {
	if (ef[e] || nb(e, t) || (eO && ("id" === e || "name" === e) && (n in i || n in e8))) return !1;
	let r = ea[e] || (ep.attributeCheck instanceof Function && ep.attributeCheck(e, t));
	if ((ed && q(tg, e)) || (em && q(tb, e))) return !0;
	if (!r)
		return (
			(nj(t) && nL(ec.tagNameCheck, t) && nL(ec.attributeNameCheck, e, t)) ||
			("is" === e && ec.allowCustomizedBuiltInElements && nL(ec.tagNameCheck, n))
		);
	if (eU[e]) return !0;
	let o = P(n, tS, "");
	return (
		!(
			!q(eo, o) &&
			(("src" !== e && "xlink:href" !== e && "href" !== e) ||
				"script" === t ||
				0 !== z(n, "data:") ||
				!ez[t]) &&
			(!eh || q(tT, o))
		) || !n
	);
});
/** @line 2288 */
(function _applyTrustedTypesToAttribute2(lcTag, lcName, namespaceURI, value) {
	if (
		trustedTypesPolicy &&
		typeof trustedTypes === "object" &&
		typeof trustedTypes.getAttributeType === "function" &&
		!namespaceURI
	)
		switch (trustedTypes.getAttributeType(lcTag, lcName)) {
			case "TrustedHTML":
				return _createTrustedHTML(value);
			case "TrustedScriptURL":
				return _createTrustedScriptURL(value);
		}
	return value;
});
/** @line 2288 */
(function (t, e, n, o) {
	if (M && typeof tt == "object" && typeof tt.getAttributeType == "function" && !n)
		switch (tt.getAttributeType(t, e)) {
			case "TrustedHTML":
				return gt(o);
			case "TrustedScriptURL":
				return Un(o);
		}
	return o;
});
/** @line 2288 */
(function (t, n, r, o) {
	if (e && "object" == typeof X && "function" == typeof X.getAttributeType && !r)
		switch (X.getAttributeType(t, n)) {
			case "TrustedHTML":
				return t9(o);
			case "TrustedScriptURL":
				return t5(o);
		}
	return o;
});
/** @line 2305 */
(function _setAttributeValue2(currentNode, name, namespaceURI, value) {
	try {
		if (namespaceURI) currentNode.setAttributeNS(namespaceURI, name, value);
		else currentNode.setAttribute(name, value);
		if (_isClobbered(currentNode)) {
			_forceRemove(currentNode);
			return false;
		}
		return true;
	} catch (_) {
		_removeAttribute(name, currentNode);
		return false;
	}
});
/** @line 2305 */
(function (t, e, n, o) {
	try {
		return (n ? t.setAttributeNS(n, e, o) : t.setAttribute(e, o), Bt(t) ? (Z(t), !1) : !0);
	} catch {
		return (mt(e, t), !1);
	}
});
/** @line 2305 */
(function (t, e, n, r) {
	try {
		if ((n ? t.setAttributeNS(n, e, r) : t.setAttribute(e, r), nO(t))) return (ne(t), !1);
		return !0;
	} catch (n) {
		return (no(e, t), !1);
	}
});
/** @line 2328 */
(function _isUnsafeAttributeValue2(name, value) {
	if (SAFE_FOR_XML && regExpTest(ATTR_VALUE_BREAKOUT, value)) return true;
	return stringToLowerCase(name) === "attributename" && stringIndexOf(value, "href") !== -1;
});
/** @line 2328 */
(function (t, e) {
	return nt && O(mr, e) ? !0 : K(t) === "attributename" && ye(e, "href") !== -1;
});
/** @line 2328 */
(function (t, e) {
	return !!(eb && q(tD, e)) || ("attributename" === L(t) && -1 !== z(e, "href"));
});
/** @line 2343 */
(function _sanitizeAttributes2(currentNode, root) {
	_executeHooks(hooks.beforeSanitizeAttributes, currentNode, null);
	if (_handleHookDetachedNode(currentNode, root)) return;
	const attributes = _readAttributes(currentNode);
	if (!attributes || _isClobbered(currentNode)) return;
	ALLOWED_ATTR = _forkSharedAllowlist(
		hooks.uponSanitizeAttribute,
		ALLOWED_ATTR,
		DEFAULT_ALLOWED_ATTR,
		SET_CONFIG_ALLOWED_ATTR,
	);
	const hookEvent = {
		attrName: "",
		attrValue: "",
		keepAttr: true,
		allowedAttributes: ALLOWED_ATTR,
		forceKeepAttr: void 0,
	};
	let l = attributes.length;
	const lcTag = transformCaseFunc(_readNodeName(currentNode));
	while (l--) {
		const attr = attributes[l];
		if (!attr) continue;
		const name = attr.name,
			namespaceURI = attr.namespaceURI,
			attrValue = attr.value;
		const lcName = transformCaseFunc(name);
		const initValue = attrValue;
		let value = name === "value" ? initValue : stringTrim(initValue);
		let recreatedNamedProp = false;
		hookEvent.attrName = lcName;
		hookEvent.attrValue = value;
		hookEvent.keepAttr = true;
		hookEvent.forceKeepAttr = void 0;
		_executeHooks(hooks.uponSanitizeAttribute, currentNode, hookEvent);
		value = hookEvent.attrValue;
		if (
			SANITIZE_NAMED_PROPS &&
			(lcName === "id" || lcName === "name") &&
			stringIndexOf(value, SANITIZE_NAMED_PROPS_PREFIX) !== 0
		) {
			_removeAttribute(name, currentNode, attr);
			value = SANITIZE_NAMED_PROPS_PREFIX + value;
			recreatedNamedProp = true;
		}
		if (_isUnsafeAttributeValue(name, value)) {
			_removeAttribute(name, currentNode, attr);
			continue;
		}
		if (hookEvent.forceKeepAttr) continue;
		if (!hookEvent.keepAttr) {
			_removeAttribute(name, currentNode, attr);
			continue;
		}
		if (!ALLOW_SELF_CLOSE_IN_ATTR && regExpTest(SELF_CLOSING_TAG, value)) {
			_removeAttribute(name, currentNode, attr);
			continue;
		}
		if (SAFE_FOR_TEMPLATES) value = _stripTemplateExpressions(value);
		if (!_isValidAttribute(lcTag, lcName, value)) {
			_removeAttribute(name, currentNode, attr);
			continue;
		}
		value = _applyTrustedTypesToAttribute(lcTag, lcName, namespaceURI, value);
		if (value !== initValue) {
			if (_setAttributeValue(currentNode, name, namespaceURI, value) && recreatedNamedProp)
				arrayPop(DOMPurify.removed);
		}
	}
	_executeHooks(hooks.afterSanitizeAttributes, currentNode, null);
	_handleHookDetachedNode(currentNode, root);
});
/** @line 2343 */
(function (t, e) {
	if ((F(b.beforeSanitizeAttributes, t, null), bt(t, e))) return;
	let n = kn(t);
	if (!n || Bt(t)) return;
	A = an(b.uponSanitizeAttribute, A, Qt, Pt);
	let o = {
			attrName: "",
			attrValue: "",
			keepAttr: !0,
			allowedAttributes: A,
			forceKeepAttr: void 0,
		},
		l = n.length,
		u = S(j(t));
	for (; l--;) {
		let f = n[l];
		if (!f) continue;
		let h = f.name,
			X = f.namespaceURI,
			H = f.value,
			G = S(h),
			st = H,
			D = h === "value" ? st : Yo(st),
			w = !1;
		if (
			((o.attrName = G),
			(o.attrValue = D),
			(o.keepAttr = !0),
			(o.forceKeepAttr = void 0),
			F(b.uponSanitizeAttribute, t, o),
			(D = o.attrValue),
			Be &&
				(G === "id" || G === "name") &&
				ye(D, We) !== 0 &&
				(mt(h, t, f), (D = We + D), (w = !0)),
			un(h, D))
		) {
			mt(h, t, f);
			continue;
		}
		if (!o.forceKeepAttr) {
			if (!o.keepAttr) {
				mt(h, t, f);
				continue;
			}
			if (!ee && O(Ln, D)) {
				mt(h, t, f);
				continue;
			}
			if ((V && (D = Gt(D)), !ln(u, G, D))) {
				mt(h, t, f);
				continue;
			}
			((D = Lo(u, G, X, D)), D !== st && Do(t, h, X, D) && w && mn(r.removed));
		}
	}
	(F(b.afterSanitizeAttributes, t, null), bt(t, e));
});
/** @line 2343 */
(function (t, e) {
	if ((nC(er.beforeSanitizeAttributes, t, null), nP(t, e))) return;
	let n = 1 === tV(t) ? tq(t) : null;
	if (!n || nO(t)) return;
	let r = {
			attrName: "",
			attrValue: "",
			keepAttr: !0,
			allowedAttributes: (ea = nM(er.uponSanitizeAttribute, ea, eu, eA)),
			forceKeepAttr: void 0,
		},
		i = n.length,
		l = e2(tZ(t));
	for (; i--;) {
		let e = n[i];
		if (!e) continue;
		let a = e.name,
			u = e.namespaceURI,
			c = e.value,
			s = e2(a),
			f = "value" === a ? c : F(c),
			p = !1;
		if (
			((r.attrName = s),
			(r.attrValue = f),
			(r.keepAttr = !0),
			(r.forceKeepAttr = void 0),
			nC(er.uponSanitizeAttribute, t, r),
			(f = r.attrValue),
			ek && ("id" === s || "name" === s) && 0 !== z(f, eD) && (no(a, t, e), (f = eD + f), (p = !0)),
			nW(a, f))
		) {
			no(a, t, e);
			continue;
		}
		if (!r.forceKeepAttr) {
			if (!r.keepAttr || (!ey && q(tk, f)) || (eg && (f = nA(f)), !nF(l, s, f))) {
				no(a, t, e);
				continue;
			}
			(f = nH(l, s, u, f)) !== c && nB(t, a, u, f) && p && S(o.removed);
		}
	}
	(nC(er.afterSanitizeAttributes, t, null), nP(t, e));
});
/** @line 2420 */
(function _sanitizeShadowDOM(fragment) {
	let shadowNode = null;
	const shadowIterator = _createNodeIterator(fragment);
	_executeHooks(hooks.beforeSanitizeShadowDOM, fragment, null);
	while ((shadowNode = shadowIterator.nextNode())) {
		_executeHooks(hooks.uponSanitizeShadowNode, shadowNode, null);
		_sanitizeNode(shadowNode, fragment);
		if (_readNodeType(shadowNode) === NODE_TYPE.element) {
			const innerSr = getShadowRoot(shadowNode);
			if (_isDocumentFragment(innerSr)) {
				_sanitizeAttachedShadowRoots(innerSr);
				_sanitizeShadowDOM2(innerSr);
			}
		}
	}
	if (SAFE_FOR_TEMPLATES) _scrubOwnCharacterData(fragment);
	_executeHooks(hooks.afterSanitizeShadowDOM, fragment, null);
});
/** @line 2420 */
(function (t) {
	let e = null,
		n = Ht(t);
	for (F(b.beforeSanitizeShadowDOM, t, null); (e = n.nextNode());)
		if ((F(b.uponSanitizeShadowNode, e, null), _e(e, t), v(e) === T.element)) {
			let o = Xt(e);
			dt(o) && (Te(o), he(o));
		}
	(V && de(t), F(b.afterSanitizeShadowDOM, t, null));
});
/** @line 2420 */
(function (t) {
	let e = null,
		n = nS(t);
	for (nC(er.beforeSanitizeShadowDOM, t, null); (e = n.nextNode());)
		if ((nC(er.uponSanitizeShadowNode, e, null), nG(e, t), 1 === tV(e))) {
			let t = tG(e);
			nD(t) && (n$(t), nq(t));
		}
	(eg && nx(t), nC(er.afterSanitizeShadowDOM, t, null));
});
/** @line 2445 */
(function _sanitizeAttachedShadowRoots2(root) {
	const stack = [
		{
			node: root,
			shadow: null,
		},
	];
	while (stack.length > 0) {
		const item = stack.pop();
		if (item.shadow) {
			_sanitizeShadowDOM2(item.shadow);
			continue;
		}
		const node = item.node;
		const isElement = _readNodeType(node) === NODE_TYPE.element;
		const childNodes = getChildNodes(node);
		if (childNodes)
			for (let i = childNodes.length - 1; i >= 0; --i)
				stack.push({
					node: childNodes[i],
					shadow: null,
				});
		if (isElement) {
			const rootName = getNodeName ? getNodeName(node) : null;
			if (typeof rootName === "string" && transformCaseFunc(rootName) === "template") {
				const content = node.content;
				if (_isDocumentFragment(content))
					stack.push({
						node: content,
						shadow: null,
					});
			}
		}
		if (isElement) {
			const sr = getShadowRoot(node);
			if (_isDocumentFragment(sr))
				stack.push(
					{
						node: null,
						shadow: sr,
					},
					{
						node: sr,
						shadow: null,
					},
				);
		}
	}
});
/** @line 2445 */
(function (t) {
	let e = [{ node: t, shadow: null }];
	for (; e.length > 0;) {
		let n = e.pop();
		if (n.shadow) {
			he(n.shadow);
			continue;
		}
		let o = n.node,
			l = v(o) === T.element,
			u = at(o);
		if (u) for (let f = u.length - 1; f >= 0; --f) e.push({ node: u[f], shadow: null });
		if (l) {
			let f = lt ? lt(o) : null;
			if (typeof f == "string" && S(f) === "template") {
				let h = o.content;
				dt(h) && e.push({ node: h, shadow: null });
			}
		}
		if (l) {
			let f = Xt(o);
			dt(f) && e.push({ node: null, shadow: f }, { node: f, shadow: null });
		}
	}
});
/** @line 2445 */
(function (t) {
	let e = [{ node: t, shadow: null }];
	for (; e.length > 0;) {
		let t = e.pop();
		if (t.shadow) {
			nq(t.shadow);
			continue;
		}
		let n = t.node,
			r = 1 === tV(n),
			o = tW(n);
		if (o) for (let t = o.length - 1; t >= 0; --t) e.push({ node: o[t], shadow: null });
		if (r) {
			let t = tK ? tK(n) : null;
			if ("string" == typeof t && "template" === e2(t)) {
				let t = n.content;
				nD(t) && e.push({ node: t, shadow: null });
			}
		}
		if (r) {
			let t = tG(n);
			nD(t) && e.push({ node: null, shadow: t }, { node: t, shadow: null });
		}
	}
});
/** @line 2485 */
(function _sanitize2(dirty) {
	let cfg = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {};
	let body = null;
	let importedNode = null;
	let currentNode = null;
	let returnNode = null;
	IS_EMPTY_INPUT = !dirty;
	if (IS_EMPTY_INPUT) dirty = "<!-->";
	if (typeof dirty !== "string" && !_isNode(dirty)) {
		dirty = stringifyValue(dirty);
		if (typeof dirty !== "string") throw typeErrorCreate("dirty is not a string, aborting");
	}
	if (!DOMPurify.isSupported) return dirty;
	if (SET_CONFIG) {
		ALLOWED_TAGS = SET_CONFIG_ALLOWED_TAGS;
		ALLOWED_ATTR = SET_CONFIG_ALLOWED_ATTR;
	} else _parseConfig(cfg);
	ACTIVE_CONFIG = CONFIG;
	DOMPurify.removed = [];
	const inPlace = IN_PLACE && typeof dirty !== "string" && _isNode(dirty);
	let inPlaceNodes = [];
	const outerVisited = IN_PLACE_VISITED;
	const outerReturns = IN_PLACE_RETURNS;
	if (inPlace) {
		_neutralizePatchLinkage(dirty);
		inPlaceNodes = _collectLiveNodes(dirty);
		const nn = _readNodeName(dirty);
		if (typeof nn === "string") {
			const tagName = transformCaseFunc(nn);
			if (!ALLOWED_TAGS[tagName] || FORBID_TAGS[tagName]) {
				_failClosed(dirty, inPlaceNodes);
				throw typeErrorCreate("root node is forbidden and cannot be sanitized in-place");
			}
		}
		if (_isClobbered(dirty)) {
			_failClosed(dirty, inPlaceNodes);
			throw typeErrorCreate("root node is clobbered and cannot be sanitized in-place");
		}
		IN_PLACE_VISITED = setCreate();
		IN_PLACE_RETURNS = mapCreate();
	} else if (_isNode(dirty)) {
		body = _initDocument("<!---->");
		const scratchDocument = body.ownerDocument;
		importedNode = scratchDocument.importNode(dirty, true);
		const isHtmlElement =
			importedNode.nodeType === NODE_TYPE.element &&
			_readNamespaceURI(importedNode) === HTML_NAMESPACE;
		if (isHtmlElement && scratchDocument.body && importedNode.nodeName === "BODY") {
			scratchDocument.documentElement.replaceChild(importedNode, scratchDocument.body);
			body = importedNode;
		} else if (isHtmlElement && importedNode.nodeName === "HTML") {
			scratchDocument.replaceChild(importedNode, scratchDocument.documentElement);
			body = importedNode;
		} else body.appendChild(importedNode);
		_sanitizeAttachedShadowRoots(body);
	} else {
		if (!RETURN_DOM && !SAFE_FOR_TEMPLATES && !WHOLE_DOCUMENT && dirty.indexOf("<") === -1)
			return _signOutput(dirty);
		body = _initDocument(dirty);
		if (!body) return RETURN_DOM ? null : RETURN_TRUSTED_TYPE ? emptyHTML : "";
	}
	if (body && FORCE_BODY) _forceRemove(body.firstChild);
	const walkRoot = inPlace ? dirty : body;
	let mirrorObserver = null;
	try {
		if (inPlace) {
			mirrorObserver = _observeMirrorTargets(inPlaceNodes);
			_sanitizeAttachedShadowRoots(dirty);
		}
		const nodeIterator = _createNodeIterator(walkRoot);
		while ((currentNode = nodeIterator.nextNode())) _sanitizeNode(currentNode, walkRoot);
		if (inPlace) _sanitizeUnvisitedNodes(dirty, inPlaceNodes);
	} catch (error) {
		if (inPlace) _failClosed(dirty, inPlaceNodes);
		throw error;
	} finally {
		if (mirrorObserver) _neutralizeMirrorCopies(mirrorObserver);
		IN_PLACE_VISITED = outerVisited;
		IN_PLACE_RETURNS = outerReturns;
	}
	if (inPlace) {
		if (_neutralizeDiscarded(dirty, inPlaceNodes))
			throw typeErrorCreate(
				"a node selected for removal could not be safely returned; refusing to sanitize in place",
			);
		if (SAFE_FOR_TEMPLATES) _scrubTemplateExpressions2(dirty);
		return dirty;
	}
	if (RETURN_DOM) {
		if (SAFE_FOR_TEMPLATES) _scrubTemplateExpressions2(body);
		if (RETURN_DOM_FRAGMENT) {
			returnNode = createDocumentFragment.call(body.ownerDocument);
			while (body.firstChild) returnNode.appendChild(body.firstChild);
		} else returnNode = body;
		if (ALLOWED_ATTR.shadowroot || ALLOWED_ATTR.shadowrootmode)
			returnNode = importNode.call(originalDocument, returnNode, true);
		return returnNode;
	}
	if (SAFE_FOR_TEMPLATES) _scrubOwnCharacterData(body);
	let serializedHTML = WHOLE_DOCUMENT ? body.outerHTML : body.innerHTML;
	if (
		WHOLE_DOCUMENT &&
		ALLOWED_TAGS["!doctype"] &&
		body.ownerDocument &&
		body.ownerDocument.doctype &&
		body.ownerDocument.doctype.name &&
		regExpTest(DOCTYPE_NAME, body.ownerDocument.doctype.name)
	)
		serializedHTML = "<!DOCTYPE " + body.ownerDocument.doctype.name + ">\n" + serializedHTML;
	return _signOutput(serializedHTML);
});
/** @line 2485 */
(function (t) {
	let e = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {},
		n = null,
		o = null,
		l = null,
		u = null;
	if (
		((se = !t),
		se && (t = "<!-->"),
		typeof t != "string" && !St(t) && ((t = Ko(t)), typeof t != "string"))
	)
		throw B("dirty is not a string, aborting");
	if (!r.isSupported) return t;
	(Ct ? ((E = Mt), (A = Pt)) : Ft(e), (zt = At), (r.removed = []));
	let f = ie && typeof t != "string" && St(t),
		h = [],
		X = $,
		H = rt;
	if (f) {
		(To(t), (h = fe(t)));
		let w = j(t);
		if (typeof w == "string") {
			let Ot = S(w);
			if (!E[Ot] || Et[Ot])
				throw (pe(t, h), B("root node is forbidden and cannot be sanitized in-place"));
		}
		if (Bt(t)) throw (pe(t, h), B("root node is clobbered and cannot be sanitized in-place"));
		(($ = ge()), (rt = Bo()));
	} else if (St(t)) {
		n = rn("<!---->");
		let w = n.ownerDocument;
		o = w.importNode(t, !0);
		let Ot = o.nodeType === T.element && vt(o) === x;
		(Ot && w.body && o.nodeName === "BODY"
			? (w.documentElement.replaceChild(o, w.body), (n = o))
			: Ot && o.nodeName === "HTML"
				? (w.replaceChild(o, w.documentElement), (n = o))
				: n.appendChild(o),
			Te(n));
	} else {
		if (!ct && !V && !ot && t.indexOf("<") === -1) return ke(t);
		if (((n = rn(t)), !n)) return ct ? null : oe ? et : "";
	}
	n && ne && Z(n.firstChild);
	let G = f ? t : n,
		st = null;
	try {
		f && ((st = uo(h)), Te(t));
		let w = Ht(G);
		for (; (l = w.nextNode());) _e(l, G);
		f && mo(t, h);
	} catch (w) {
		throw (f && pe(t, h), w);
	} finally {
		(st && fo(st), ($ = X), (rt = H));
	}
	if (f) {
		if (tn(t, h))
			throw B(
				"a node selected for removal could not be safely returned; refusing to sanitize in place",
			);
		return (V && me(t), t);
	}
	if (ct) {
		if ((V && me(n), xt))
			for (u = Hn.call(n.ownerDocument); n.firstChild;) u.appendChild(n.firstChild);
		else u = n;
		return ((A.shadowroot || A.shadowrootmode) && (u = Bn.call(c, u, !0)), u);
	}
	V && de(n);
	let D = ot ? n.outerHTML : n.innerHTML;
	return (
		ot &&
			E["!doctype"] &&
			n.ownerDocument &&
			n.ownerDocument.doctype &&
			n.ownerDocument.doctype.name &&
			O(lr, n.ownerDocument.doctype.name) &&
			(D =
				"<!DOCTYPE " +
				n.ownerDocument.doctype.name +
				`>
` +
				D),
		ke(D)
	);
});
/** @line 2485 */
(function (t) {
	let e = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
		n = null,
		r = null,
		i = null,
		a = null;
	if (
		((eG = !t) && (t = "\x3c!--\x3e"),
		"string" != typeof t &&
			!nN(t) &&
			"string" !=
				typeof (t = (function (t) {
					switch (typeof t) {
						case "string":
							return t;
						case "number":
							return U(t);
						case "boolean":
							return j(t);
						case "bigint":
							return H ? H(t) : "0";
						case "symbol":
							return B ? B(t) : "Symbol()";
						case "undefined":
						default:
							return Y(t);
						case "function":
						case "object": {
							if (null === t) return Y(t);
							let e = Q(t, "toString");
							if ("function" == typeof e) {
								let n = e(t);
								return "string" == typeof n ? n : Y(n);
							}
							return Y(t);
						}
					}
				})(t)))
	)
		throw $("dirty is not a string, aborting");
	if (!o.isSupported) return t;
	(eT ? ((ei = eS), (ea = eA)) : e6(e), (e9 = e3), (o.removed = []));
	let u = eC && "string" != typeof t && nN(t),
		c = [],
		s = eR,
		f = eL;
	if (u) {
		(nv(t), (c = nu(t)));
		let e = tZ(t);
		if ("string" == typeof e) {
			let n = e2(e);
			if (!ei[n] || es[n])
				throw (nm(t, c), $("root node is forbidden and cannot be sanitized in-place"));
		}
		if (nO(t)) throw (nm(t, c), $("root node is clobbered and cannot be sanitized in-place"));
		((eR = x()), (eL = N()));
	} else if (nN(t)) {
		let e = (n = nT("\x3c!----\x3e")).ownerDocument,
			o = 1 === (r = e.importNode(t, !0)).nodeType && tQ(r) === eW;
		(o && e.body && "BODY" === r.nodeName
			? (e.documentElement.replaceChild(r, e.body), (n = r))
			: o && "HTML" === r.nodeName
				? (e.replaceChild(r, e.documentElement), (n = r))
				: n.appendChild(r),
			n$(n));
	} else {
		if (!eE && !eg && !ev && -1 === t.indexOf("<")) return t8(t);
		if (!(n = nT(t))) return eE ? null : ex ? t0 : "";
	}
	n && ew && ne(n.firstChild);
	let p = u ? t : n,
		m = null;
	try {
		u && ((m = nc(c)), n$(t));
		let e = nS(p);
		for (; (i = e.nextNode());) nG(i, p);
		u && nd(t, c);
	} catch (e) {
		throw (u && nm(t, c), e);
	} finally {
		(m && ns(m), (eR = s), (eL = f));
	}
	if (u) {
		if (np(t, c))
			throw $(
				"a node selected for removal could not be safely returned; refusing to sanitize in place",
			);
		return (eg && nw(t), t);
	}
	if (eE) {
		if ((eg && nw(n), e_))
			for (a = et.call(n.ownerDocument); n.firstChild;) a.appendChild(n.firstChild);
		else a = n;
		return ((ea.shadowroot || ea.shadowrootmode) && (a = en.call(l, a, !0)), a);
	}
	eg && nx(n);
	let d = ev ? n.outerHTML : n.innerHTML;
	return (
		ev &&
			ei["!doctype"] &&
			n.ownerDocument &&
			n.ownerDocument.doctype &&
			n.ownerDocument.doctype.name &&
			q(tA, n.ownerDocument.doctype.name) &&
			(d = "<!DOCTYPE " + n.ownerDocument.doctype.name + ">\n" + d),
		t8(d)
	);
});
/** @line 2581 */
(function (dirty) {
	let cfg = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {};
	const outerConfig = ACTIVE_CONFIG;
	const outerTags = ALLOWED_TAGS;
	const outerAttr = ALLOWED_ATTR;
	const outerRemoved = DOMPurify.removed;
	ACTIVE_CONFIG = null;
	try {
		return _sanitize(dirty, cfg);
	} finally {
		ACTIVE_CONFIG = outerConfig;
		if (outerConfig) {
			if (!SET_CONFIG) _parseConfig(outerConfig);
			ALLOWED_TAGS = outerTags;
			ALLOWED_ATTR = outerAttr;
			DOMPurify.removed = outerRemoved;
		}
	}
});
/** @line 2581 */
(function (s) {
	let t = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {},
		e = zt,
		n = E,
		o = A,
		l = r.removed;
	zt = null;
	try {
		return No(s, t);
	} finally {
		((zt = e), e && (Ct || Ft(e), (E = n), (A = o), (r.removed = l)));
	}
});
/** @line 2581 */
(function (t) {
	let e = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
		n = e9,
		r = ei,
		i = ea,
		l = o.removed;
	e9 = null;
	try {
		return nK(t, e);
	} finally {
		((e9 = n), n && (eT || e6(n), (ei = r), (ea = i), (o.removed = l)));
	}
});
/** @line 2600 */
(function () {
	let cfg = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : {};
	_parseConfig(cfg);
	SET_CONFIG = true;
	SET_CONFIG_ALLOWED_TAGS = ALLOWED_TAGS;
	SET_CONFIG_ALLOWED_ATTR = ALLOWED_ATTR;
});
/** @line 2600 */
(function () {
	let s = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : {};
	(Ft(s), (Ct = !0), (Mt = E), (Pt = A));
});
/** @line 2600 */
(function () {
	let t = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
	(e6(t), (eT = !0), (eS = ei), (eA = ea));
});
/** @line 2607 */
(function () {
	CONFIG = null;
	SET_CONFIG = false;
	SET_CONFIG_ALLOWED_TAGS = null;
	SET_CONFIG_ALLOWED_ATTR = null;
	trustedTypesPolicy = defaultTrustedTypesPolicy;
	emptyHTML = "";
});
/** @line 2615 */
(function (tag, attr, value) {
	if (!CONFIG) _parseConfig({});
	const lcTag = transformCaseFunc(tag);
	const lcName = transformCaseFunc(attr);
	if (
		typeof value === "string" &&
		(_isUnsafeAttributeValue(attr, value) ||
			(!ALLOW_SELF_CLOSE_IN_ATTR && regExpTest(SELF_CLOSING_TAG, value)))
	)
		return false;
	return _isValidAttribute(lcTag, lcName, value);
});
/** @line 2615 */
(function (s, t, e) {
	At || Ft({});
	let n = S(s),
		o = S(t);
	return typeof e == "string" && (un(t, e) || (!ee && O(Ln, e))) ? !1 : ln(n, o, e);
});
/** @line 2615 */
(function (t, e, n) {
	e3 || e6({});
	let r = e2(t),
		o = e2(e);
	return !("string" == typeof n && (nW(e, n) || (!ey && q(tk, n)))) && nF(r, o, n);
});
/** @line 2627 */
(function (entryPoint, hookFunction) {
	if (!objectHasOwnProperty(hooks, entryPoint)) return;
	if (hookFunction !== void 0) {
		const index = arrayLastIndexOf(hooks[entryPoint], hookFunction);
		return index === -1 ? void 0 : arraySplice(hooks[entryPoint], index, 1)[0];
	}
	return arrayPop(hooks[entryPoint]);
});
/** @line 2627 */
(function (s, t) {
	if (N(b, s)) {
		if (t !== void 0) {
			let e = Fo(b[s], t);
			return e === -1 ? void 0 : Ho(b[s], e, 1)[0];
		}
		return mn(b[s]);
	}
});
/** @line 2627 */
(function (t, e) {
	if (W(er, t)) {
		if (void 0 !== e) {
			let n = T(er[t], e);
			return -1 === n ? void 0 : E(er[t], n, 1)[0];
		}
		return S(er[t]);
	}
});
