// Reference data only. Adapted from readable and minified builds, with isolated function wrappers and formatting.
// See REFERENCES-LICENSE.txt for upstream notices.
/**
 * @package react
 * @version 17.0.2
 * @source https://unpkg.com/react@17.0.2/cjs/react.production.min.js
 * @license MIT
 */
/** @line 12 */
(function (a, b) {
	if ("object" !== typeof a && "function" !== typeof a && null != a) throw Error(z(85));
	this.updater.enqueueSetState(this, a, b, "setState");
});
/** @line 12 */
(function (e, r) {
	if (typeof e != "object" && typeof e != "function" && e != null) throw Error(d(85));
	this.updater.enqueueSetState(this, e, r, "setState");
});
/** @line 12 */
(function (e, t) {
	if ("object" != typeof e && "function" != typeof e && null != e) throw Error(p(85));
	this.updater.enqueueSetState(this, e, t, "setState");
});
/** @line 16 */
(function O(a, b, c, e, d) {
	var k = typeof a;
	if ("undefined" === k || "boolean" === k) a = null;
	var h = false;
	if (null === a) h = true;
	else
		switch (k) {
			case "string":
			case "number":
				h = true;
				break;
			case "object":
				switch (a.$$typeof) {
					case n:
					case p:
						h = true;
				}
		}
	if (h)
		return (
			(h = a),
			(d = d(h)),
			(a = "" === e ? "." + N(h, 0) : e),
			Array.isArray(d)
				? ((c = ""),
					null != a && (c = a.replace(M, "$&/") + "/"),
					O(d, b, c, "", function (a2) {
						return a2;
					}))
				: null != d &&
					(L(d) &&
						(d = K(
							d,
							c +
								(!d.key || (h && h.key === d.key) ? "" : ("" + d.key).replace(M, "$&/") + "/") +
								a,
						)),
					b.push(d)),
			1
		);
	h = 0;
	e = "" === e ? "." : e + ":";
	if (Array.isArray(a))
		for (var g = 0; g < a.length; g++) {
			k = a[g];
			var f = e + N(k, g);
			h += O(k, b, c, f, d);
		}
	else if (((f = y(a)), "function" === typeof f))
		for (a = f.call(a), g = 0; !(k = a.next()).done;)
			((k = k.value), (f = e + N(k, g++)), (h += O(k, b, c, f, d)));
	else if ("object" === k)
		throw (
			(b = "" + a),
			Error(
				z(31, "[object Object]" === b ? "object with keys {" + Object.keys(a).join(", ") + "}" : b),
			)
		);
	return h;
});
/** @line 16 */
(function m(e, r, t, o, n) {
	var i = typeof e;
	(i === "undefined" || i === "boolean") && (e = null);
	var c = !1;
	if (e === null) c = !0;
	else
		switch (i) {
			case "string":
			case "number":
				c = !0;
				break;
			case "object":
				switch (e.$$typeof) {
					case y:
					case x:
						c = !0;
				}
		}
	if (c)
		return (
			(c = e),
			(n = n(c)),
			(e = o === "" ? "." + g(c, 0) : o),
			Array.isArray(n)
				? ((t = ""),
					e != null && (t = e.replace(b, "$&/") + "/"),
					m(n, r, t, "", function (a) {
						return a;
					}))
				: n != null &&
					(k(n) &&
						(n = ue(
							n,
							t +
								(!n.key || (c && c.key === n.key) ? "" : ("" + n.key).replace(b, "$&/") + "/") +
								e,
						)),
					r.push(n)),
			1
		);
	if (((c = 0), (o = o === "" ? "." : o + ":"), Array.isArray(e)))
		for (var f = 0; f < e.length; f++) {
			i = e[f];
			var s = o + g(i, f);
			c += m(i, r, t, s, n);
		}
	else if (((s = oe(e)), typeof s == "function"))
		for (e = s.call(e), f = 0; !(i = e.next()).done;)
			((i = i.value), (s = o + g(i, f++)), (c += m(i, r, t, s, n)));
	else if (i === "object")
		throw (
			(r = "" + e),
			Error(
				d(31, r === "[object Object]" ? "object with keys {" + Object.keys(e).join(", ") + "}" : r),
			)
		);
	return c;
});
/** @line 17 */
(function $(e, t, r) {
	if (null == e) return e;
	var u = [],
		c = 0;
	return (
		!(function e(t, r, u, c, a) {
			var i,
				f,
				s,
				y = typeof t;
			("undefined" === y || "boolean" === y) && (t = null);
			var d = !1;
			if (null === t) d = !0;
			else
				switch (y) {
					case "string":
					case "number":
						d = !0;
						break;
					case "object":
						switch (t.$$typeof) {
							case n:
							case o:
								d = !0;
						}
				}
			if (d)
				return (
					(a = a((d = t))),
					(t = "" === c ? "." + k(d, 0) : c),
					Array.isArray(a)
						? ((u = ""),
							null != t && (u = t.replace(S, "$&/") + "/"),
							e(a, r, u, "", function (e) {
								return e;
							}))
						: null != a &&
							(w(a) &&
								((i = a),
								(f =
									u +
									(!a.key || (d && d.key === a.key) ? "" : ("" + a.key).replace(S, "$&/") + "/") +
									t),
								(a = {
									$$typeof: n,
									type: i.type,
									key: f,
									ref: i.ref,
									props: i.props,
									_owner: i._owner,
								})),
							r.push(a)),
					1
				);
			if (((d = 0), (c = "" === c ? "." : c + ":"), Array.isArray(t)))
				for (var h = 0; h < t.length; h++) {
					var v = c + k((y = t[h]), h);
					d += e(y, r, u, v, a);
				}
			else if (
				"function" ==
				typeof (v =
					null === (s = t) || "object" != typeof s
						? null
						: "function" == typeof (s = (l && s[l]) || s["@@iterator"])
							? s
							: null)
			)
				for (t = v.call(t), h = 0; !(y = t.next()).done;)
					((v = c + k((y = y.value), h++)), (d += e(y, r, u, v, a)));
			else if ("object" === y)
				throw Error(
					p(
						31,
						"[object Object]" == (r = "" + t)
							? "object with keys {" + Object.keys(t).join(", ") + "}"
							: r,
					),
				);
			return d;
		})(e, u, "", "", function (e) {
			return t.call(r, e, c++);
		}),
		u
	);
});
/** @line 18 */
(function Q(a) {
	if (-1 === a._status) {
		var b = a._result;
		b = b();
		a._status = 0;
		a._result = b;
		b.then(
			function (b2) {
				0 === a._status && ((b2 = b2.default), (a._status = 1), (a._result = b2));
			},
			function (b2) {
				0 === a._status && ((a._status = 2), (a._result = b2));
			},
		);
	}
	if (1 === a._status) return a._result;
	throw a._result;
});
/** @line 18 */
(function fe(e) {
	if (e._status === -1) {
		var r = e._result;
		((r = r()),
			(e._status = 0),
			(e._result = r),
			r.then(
				function (t) {
					e._status === 0 && ((t = t.default), (e._status = 1), (e._result = t));
				},
				function (t) {
					e._status === 0 && ((e._status = 2), (e._result = t));
				},
			));
	}
	if (e._status === 1) return e._result;
	throw e._result;
});
/** @line 18 */
(function C(e) {
	if (-1 === e._status) {
		var t = e._result;
		((t = t()),
			(e._status = 0),
			(e._result = t),
			t.then(
				function (t) {
					0 === e._status && ((t = t.default), (e._status = 1), (e._result = t));
				},
				function (t) {
					0 === e._status && ((e._status = 2), (e._result = t));
				},
			));
	}
	if (1 === e._status) return e._result;
	throw e._result;
});
/** @line 20 */
(function (a, b, c) {
	if (null === a || void 0 === a) throw Error(z(267, a));
	var e = l({}, a.props),
		d = a.key,
		k = a.ref,
		h = a._owner;
	if (null != b) {
		void 0 !== b.ref && ((k = b.ref), (h = G.current));
		void 0 !== b.key && (d = "" + b.key);
		if (a.type && a.type.defaultProps) var g = a.type.defaultProps;
		for (f in b)
			H.call(b, f) &&
				!I.hasOwnProperty(f) &&
				(e[f] = void 0 === b[f] && void 0 !== g ? g[f] : b[f]);
	}
	var f = arguments.length - 2;
	if (1 === f) e.children = c;
	else if (1 < f) {
		g = Array(f);
		for (var m = 0; m < f; m++) g[m] = arguments[m + 2];
		e.children = g;
	}
	return {
		$$typeof: n,
		type: a.type,
		key: d,
		ref: k,
		props: e,
		_owner: h,
	};
});
/** @line 20 */
(function (e, r, t) {
	if (e == null) throw Error(d(267, e));
	var o = j({}, e.props),
		n = e.key,
		i = e.ref,
		c = e._owner;
	if (r != null) {
		if (
			(r.ref !== void 0 && ((i = r.ref), (c = E.current)),
			r.key !== void 0 && (n = "" + r.key),
			e.type && e.type.defaultProps)
		)
			var f = e.type.defaultProps;
		for (s in r)
			L.call(r, s) &&
				!T.hasOwnProperty(s) &&
				(o[s] = r[s] === void 0 && f !== void 0 ? f[s] : r[s]);
	}
	var s = arguments.length - 2;
	if (s === 1) o.children = t;
	else if (1 < s) {
		f = Array(s);
		for (var a = 0; a < s; a++) f[a] = arguments[a + 2];
		o.children = f;
	}
	return { $$typeof: y, type: e.type, key: n, ref: i, props: o, _owner: c };
});
/** @line 20 */
(function (e, t, o) {
	if (null == e) throw Error(p(267, e));
	var u = r({}, e.props),
		c = e.key,
		a = e.ref,
		i = e._owner;
	if (null != t) {
		if (
			(void 0 !== t.ref && ((a = t.ref), (i = _.current)),
			void 0 !== t.key && (c = "" + t.key),
			e.type && e.type.defaultProps)
		)
			var f = e.type.defaultProps;
		for (s in t)
			j.call(t, s) &&
				!g.hasOwnProperty(s) &&
				(u[s] = void 0 === t[s] && void 0 !== f ? f[s] : t[s]);
	}
	var s = arguments.length - 2;
	if (1 === s) u.children = o;
	else if (1 < s) {
		f = Array(s);
		for (var l = 0; l < s; l++) f[l] = arguments[l + 2];
		u.children = f;
	}
	return { $$typeof: n, type: e.type, key: c, ref: a, props: u, _owner: i };
});
/** @line 21 */
(function (a, b) {
	void 0 === b && (b = null);
	a = {
		$$typeof: r,
		_calculateChangedBits: b,
		_currentValue: a,
		_currentValue2: a,
		_threadCount: 0,
		Provider: null,
		Consumer: null,
	};
	a.Provider = { $$typeof: q, _context: a };
	return (a.Consumer = a);
});
/** @line 21 */
(function (e, r) {
	return (
		r === void 0 && (r = null),
		(e = {
			$$typeof: A,
			_calculateChangedBits: r,
			_currentValue: e,
			_currentValue2: e,
			_threadCount: 0,
			Provider: null,
			Consumer: null,
		}),
		(e.Provider = { $$typeof: q, _context: e }),
		(e.Consumer = e)
	);
});
/** @line 21 */
(function (e, t) {
	return (
		void 0 === t && (t = null),
		((e = {
			$$typeof: c,
			_calculateChangedBits: t,
			_currentValue: e,
			_currentValue2: e,
			_threadCount: 0,
			Provider: null,
			Consumer: null,
		}).Provider = { $$typeof: u, _context: e }),
		(e.Consumer = e)
	);
});
/**
 * @package react
 * @version 18.3.1
 * @source https://unpkg.com/react@18.3.1/cjs/react.production.min.js
 * @license MIT
 */
/** @line 12 */
(function (a, b) {
	if ("object" !== typeof a && "function" !== typeof a && null != a)
		throw Error(
			"setState(...): takes an object of state variables to update or a function which returns an object of state variables.",
		);
	this.updater.enqueueSetState(this, a, b, "setState");
});
/** @line 12 */
(function (e, t) {
	if (typeof e != "object" && typeof e != "function" && e != null)
		throw Error(
			"setState(...): takes an object of state variables to update or a function which returns an object of state variables.",
		);
	this.updater.enqueueSetState(this, e, t, "setState");
});
/** @line 12 */
(function (e, t) {
	if ("object" != typeof e && "function" != typeof e && null != e)
		throw Error(
			"setState(...): takes an object of state variables to update or a function which returns an object of state variables.",
		);
	this.updater.enqueueSetState(this, e, t, "setState");
});
/** @line 16 */
(function R(a, b, e, d, c) {
	var k = typeof a;
	if ("undefined" === k || "boolean" === k) a = null;
	var h = false;
	if (null === a) h = true;
	else
		switch (k) {
			case "string":
			case "number":
				h = true;
				break;
			case "object":
				switch (a.$$typeof) {
					case l:
					case n:
						h = true;
				}
		}
	if (h)
		return (
			(h = a),
			(c = c(h)),
			(a = "" === d ? "." + Q(h, 0) : d),
			I(c)
				? ((e = ""),
					null != a && (e = a.replace(P, "$&/") + "/"),
					R(c, b, e, "", function (a2) {
						return a2;
					}))
				: null != c &&
					(O(c) &&
						(c = N(
							c,
							e +
								(!c.key || (h && h.key === c.key) ? "" : ("" + c.key).replace(P, "$&/") + "/") +
								a,
						)),
					b.push(c)),
			1
		);
	h = 0;
	d = "" === d ? "." : d + ":";
	if (I(a))
		for (var g = 0; g < a.length; g++) {
			k = a[g];
			var f = d + Q(k, g);
			h += R(k, b, e, f, c);
		}
	else if (((f = A(a)), "function" === typeof f))
		for (a = f.call(a), g = 0; !(k = a.next()).done;)
			((k = k.value), (f = d + Q(k, g++)), (h += R(k, b, e, f, c)));
	else if ("object" === k)
		throw (
			(b = String(a)),
			Error(
				"Objects are not valid as a React child (found: " +
					("[object Object]" === b ? "object with keys {" + Object.keys(a).join(", ") + "}" : b) +
					"). If you meant to render a collection of children, use an array instead.",
			)
		);
	return h;
});
/** @line 16 */
(function h(e, t, r, u, o) {
	var c = typeof e;
	(c === "undefined" || c === "boolean") && (e = null);
	var f = !1;
	if (e === null) f = !0;
	else
		switch (c) {
			case "string":
			case "number":
				f = !0;
				break;
			case "object":
				switch (e.$$typeof) {
					case y:
					case H:
						f = !0;
				}
		}
	if (f)
		return (
			(f = e),
			(o = o(f)),
			(e = u === "" ? "." + m(f, 0) : u),
			b(o)
				? ((r = ""),
					e != null && (r = e.replace(C, "$&/") + "/"),
					h(o, t, r, "", function (a) {
						return a;
					}))
				: o != null &&
					(k(o) &&
						(o = re(
							o,
							r +
								(!o.key || (f && f.key === o.key) ? "" : ("" + o.key).replace(C, "$&/") + "/") +
								e,
						)),
					t.push(o)),
			1
		);
	if (((f = 0), (u = u === "" ? "." : u + ":"), b(e)))
		for (var s = 0; s < e.length; s++) {
			c = e[s];
			var i = u + m(c, s);
			f += h(c, t, r, i, o);
		}
	else if (((i = te(e)), typeof i == "function"))
		for (e = i.call(e), s = 0; !(c = e.next()).done;)
			((c = c.value), (i = u + m(c, s++)), (f += h(c, t, r, i, o)));
	else if (c === "object")
		throw (
			(t = String(e)),
			Error(
				"Objects are not valid as a React child (found: " +
					(t === "[object Object]" ? "object with keys {" + Object.keys(e).join(", ") + "}" : t) +
					"). If you meant to render a collection of children, use an array instead.",
			)
		);
	return f;
});
/** @line 18 */
(function k(e, n, o) {
	if (null == e) return e;
	var u = [],
		c = 0;
	return (
		!(function e(n, o, u, c, a) {
			var i,
				f,
				l,
				s = typeof n;
			("undefined" === s || "boolean" === s) && (n = null);
			var y = !1;
			if (null === n) y = !0;
			else
				switch (s) {
					case "string":
					case "number":
						y = !0;
						break;
					case "object":
						switch (n.$$typeof) {
							case t:
							case r:
								y = !0;
						}
				}
			if (y)
				return (
					(a = a((y = n))),
					(n = "" === c ? "." + g(y, 0) : c),
					S(a)
						? ((u = ""),
							null != n && (u = n.replace(R, "$&/") + "/"),
							e(a, o, u, "", function (e) {
								return e;
							}))
						: null != a &&
							($(a) &&
								((i = a),
								(f =
									u +
									(!a.key || (y && y.key === a.key) ? "" : ("" + a.key).replace(R, "$&/") + "/") +
									n),
								(a = {
									$$typeof: t,
									type: i.type,
									key: f,
									ref: i.ref,
									props: i.props,
									_owner: i._owner,
								})),
							o.push(a)),
					1
				);
			if (((y = 0), (c = "" === c ? "." : c + ":"), S(n)))
				for (var d = 0; d < n.length; d++) {
					var _ = c + g((s = n[d]), d);
					y += e(s, o, u, _, a);
				}
			else if (
				"function" ==
				typeof (_ =
					null === (l = n) || "object" != typeof l
						? null
						: "function" == typeof (l = (p && l[p]) || l["@@iterator"])
							? l
							: null)
			)
				for (n = _.call(n), d = 0; !(s = n.next()).done;)
					((_ = c + g((s = s.value), d++)), (y += e(s, o, u, _, a)));
			else if ("object" === s)
				throw Error(
					"Objects are not valid as a React child (found: " +
						("[object Object]" === (o = String(n))
							? "object with keys {" + Object.keys(n).join(", ") + "}"
							: o) +
						"). If you meant to render a collection of children, use an array instead.",
				);
			return y;
		})(e, u, "", "", function (e) {
			return n.call(o, e, c++);
		}),
		u
	);
});
/** @line 18 */
(function T(a) {
	if (-1 === a._status) {
		var b = a._result;
		b = b();
		b.then(
			function (b2) {
				if (0 === a._status || -1 === a._status) ((a._status = 1), (a._result = b2));
			},
			function (b2) {
				if (0 === a._status || -1 === a._status) ((a._status = 2), (a._result = b2));
			},
		);
		-1 === a._status && ((a._status = 0), (a._result = b));
	}
	if (1 === a._status) return a._result.default;
	throw a._result;
});
/** @line 18 */
(function oe(e) {
	if (e._status === -1) {
		var t = e._result;
		((t = t()),
			t.then(
				function (r) {
					(e._status === 0 || e._status === -1) && ((e._status = 1), (e._result = r));
				},
				function (r) {
					(e._status === 0 || e._status === -1) && ((e._status = 2), (e._result = r));
				},
			),
			e._status === -1 && ((e._status = 0), (e._result = t)));
	}
	if (e._status === 1) return e._result.default;
	throw e._result;
});
/** @line 18 */
(function C(e) {
	if (-1 === e._status) {
		var t = e._result;
		((t = t()).then(
			function (t) {
				(0 === e._status || -1 === e._status) && ((e._status = 1), (e._result = t));
			},
			function (t) {
				(0 === e._status || -1 === e._status) && ((e._status = 2), (e._result = t));
			},
		),
			-1 === e._status && ((e._status = 0), (e._result = t)));
	}
	if (1 === e._status) return e._result.default;
	throw e._result;
});
/** @line 22 */
(function (a, b, e) {
	if (null === a || void 0 === a)
		throw Error(
			"React.cloneElement(...): The argument must be a React element, but you passed " + a + ".",
		);
	var d = C({}, a.props),
		c = a.key,
		k = a.ref,
		h = a._owner;
	if (null != b) {
		void 0 !== b.ref && ((k = b.ref), (h = K.current));
		void 0 !== b.key && (c = "" + b.key);
		if (a.type && a.type.defaultProps) var g = a.type.defaultProps;
		for (f in b)
			J.call(b, f) &&
				!L.hasOwnProperty(f) &&
				(d[f] = void 0 === b[f] && void 0 !== g ? g[f] : b[f]);
	}
	var f = arguments.length - 2;
	if (1 === f) d.children = e;
	else if (1 < f) {
		g = Array(f);
		for (var m = 0; m < f; m++) g[m] = arguments[m + 2];
		d.children = g;
	}
	return { $$typeof: l, type: a.type, key: c, ref: k, props: d, _owner: h };
});
/** @line 22 */
(function (e, t, r) {
	if (e == null)
		throw Error(
			"React.cloneElement(...): The argument must be a React element, but you passed " + e + ".",
		);
	var u = x({}, e.props),
		o = e.key,
		c = e.ref,
		f = e._owner;
	if (t != null) {
		if (
			(t.ref !== void 0 && ((c = t.ref), (f = E.current)),
			t.key !== void 0 && (o = "" + t.key),
			e.type && e.type.defaultProps)
		)
			var s = e.type.defaultProps;
		for (i in t)
			P.call(t, i) &&
				!I.hasOwnProperty(i) &&
				(u[i] = t[i] === void 0 && s !== void 0 ? s[i] : t[i]);
	}
	var i = arguments.length - 2;
	if (i === 1) u.children = r;
	else if (1 < i) {
		s = Array(i);
		for (var a = 0; a < i; a++) s[a] = arguments[a + 2];
		u.children = s;
	}
	return { $$typeof: y, type: e.type, key: o, ref: c, props: u, _owner: f };
});
/** @line 22 */
(function (e, r, n) {
	if (null == e)
		throw Error(
			"React.cloneElement(...): The argument must be a React element, but you passed " + e + ".",
		);
	var o = d({}, e.props),
		u = e.key,
		c = e.ref,
		a = e._owner;
	if (null != r) {
		if (
			(void 0 !== r.ref && ((c = r.ref), (a = w.current)),
			void 0 !== r.key && (u = "" + r.key),
			e.type && e.type.defaultProps)
		)
			var i = e.type.defaultProps;
		for (f in r)
			j.call(r, f) &&
				!E.hasOwnProperty(f) &&
				(o[f] = void 0 === r[f] && void 0 !== i ? i[f] : r[f]);
	}
	var f = arguments.length - 2;
	if (1 === f) o.children = n;
	else if (1 < f) {
		i = Array(f);
		for (var l = 0; l < f; l++) i[l] = arguments[l + 2];
		o.children = i;
	}
	return { $$typeof: t, type: e.type, key: u, ref: c, props: o, _owner: a };
});
/** @line 23 */
(function (a) {
	a = {
		$$typeof: u,
		_currentValue: a,
		_currentValue2: a,
		_threadCount: 0,
		Provider: null,
		Consumer: null,
		_defaultValue: null,
		_globalName: null,
	};
	a.Provider = { $$typeof: t, _context: a };
	return (a.Consumer = a);
});
/** @line 23 */
(function (e) {
	return (
		(e = {
			$$typeof: Q,
			_currentValue: e,
			_currentValue2: e,
			_threadCount: 0,
			Provider: null,
			Consumer: null,
			_defaultValue: null,
			_globalName: null,
		}),
		(e.Provider = { $$typeof: K, _context: e }),
		(e.Consumer = e)
	);
});
/** @line 23 */
(function (e) {
	return (
		((e = {
			$$typeof: a,
			_currentValue: e,
			_currentValue2: e,
			_threadCount: 0,
			Provider: null,
			Consumer: null,
			_defaultValue: null,
			_globalName: null,
		}).Provider = { $$typeof: c, _context: e }),
		(e.Consumer = e)
	);
});
/**
 * @package react
 * @version 19.3.1
 * @source https://unpkg.com/react@19.3.1/cjs/react.production.js
 * @license MIT
 */
/** @line 50 */
(function (partialState, callback) {
	if (
		"object" !== typeof partialState &&
		"function" !== typeof partialState &&
		null != partialState
	)
		throw Error(
			"takes an object of state variables to update or a function which returns an object of state variables.",
		);
	this.updater.enqueueSetState(this, partialState, callback, "setState");
});
/** @line 50 */
(function (t, e) {
	if (typeof t != "object" && typeof t != "function" && t != null)
		throw Error(
			"takes an object of state variables to update or a function which returns an object of state variables.",
		);
	this.updater.enqueueSetState(this, t, e, "setState");
});
/** @line 50 */
(function (e, t) {
	if ("object" != typeof e && "function" != typeof e && null != e)
		throw Error(
			"takes an object of state variables to update or a function which returns an object of state variables.",
		);
	this.updater.enqueueSetState(this, e, t, "setState");
});
/** @line 80 */
(function ReactElement(type, key, props) {
	var refProp = props.ref;
	return {
		$$typeof: REACT_ELEMENT_TYPE,
		type,
		key,
		ref: void 0 !== refProp ? refProp : null,
		props,
	};
});
/** @line 80 */
(function m(t, e, n) {
	var r = n.ref;
	return { $$typeof: v, type: t, key: e, ref: r !== void 0 ? r : null, props: n };
});
/** @line 115 */
(function resolveThenable(thenable) {
	switch (thenable.status) {
		case "fulfilled":
			return thenable.value;
		case "rejected":
			throw thenable.reason;
		default:
			switch (
				("string" === typeof thenable.status
					? thenable.then(noop, noop)
					: ((thenable.status = "pending"),
						thenable.then(
							function (fulfilledValue) {
								"pending" === thenable.status &&
									((thenable.status = "fulfilled"), (thenable.value = fulfilledValue));
							},
							function (error) {
								"pending" === thenable.status &&
									((thenable.status = "rejected"), (thenable.reason = error));
							},
						)),
				thenable.status)
			) {
				case "fulfilled":
					return thenable.value;
				case "rejected":
					throw thenable.reason;
			}
	}
	throw thenable;
});
/** @line 115 */
(function st(t) {
	switch (t.status) {
		case "fulfilled":
			return t.value;
		case "rejected":
			throw t.reason;
		default:
			switch (
				(typeof t.status == "string"
					? t.then(y, y)
					: ((t.status = "pending"),
						t.then(
							function (e) {
								t.status === "pending" && ((t.status = "fulfilled"), (t.value = e));
							},
							function (e) {
								t.status === "pending" && ((t.status = "rejected"), (t.reason = e));
							},
						)),
				t.status)
			) {
				case "fulfilled":
					return t.value;
				case "rejected":
					throw t.reason;
			}
	}
	throw t;
});
/** @line 147 */
(function mapIntoArray(children, array, escapedPrefix, nameSoFar, callback) {
	var type = typeof children;
	if ("undefined" === type || "boolean" === type) children = null;
	var invokeCallback = false;
	if (null === children) invokeCallback = true;
	else
		switch (type) {
			case "bigint":
			case "string":
			case "number":
				invokeCallback = true;
				break;
			case "object":
				switch (children.$$typeof) {
					case REACT_ELEMENT_TYPE:
					case REACT_PORTAL_TYPE:
						invokeCallback = true;
						break;
					case REACT_LAZY_TYPE:
						return (
							(invokeCallback = children._init),
							mapIntoArray(
								invokeCallback(children._payload),
								array,
								escapedPrefix,
								nameSoFar,
								callback,
							)
						);
				}
		}
	if (invokeCallback)
		return (
			(callback = callback(children)),
			(invokeCallback = "" === nameSoFar ? "." + getElementKey(children, 0) : nameSoFar),
			isArrayImpl(callback)
				? ((escapedPrefix = ""),
					null != invokeCallback &&
						(escapedPrefix = invokeCallback.replace(userProvidedKeyEscapeRegex, "$&/") + "/"),
					mapIntoArray(callback, array, escapedPrefix, "", function (c) {
						return c;
					}))
				: null != callback &&
					(isValidElement(callback) &&
						(callback = cloneAndReplaceKey(
							callback,
							escapedPrefix +
								(null == callback.key || (children && children.key === callback.key)
									? ""
									: ("" + callback.key).replace(userProvidedKeyEscapeRegex, "$&/") + "/") +
								invokeCallback,
						)),
					array.push(callback)),
			1
		);
	invokeCallback = 0;
	var nextNamePrefix = "" === nameSoFar ? "." : nameSoFar + ":";
	if (isArrayImpl(children))
		for (var i = 0; i < children.length; i++)
			((nameSoFar = children[i]),
				(type = nextNamePrefix + getElementKey(nameSoFar, i)),
				(invokeCallback += mapIntoArray(nameSoFar, array, escapedPrefix, type, callback)));
	else if (((i = getIteratorFn(children)), "function" === typeof i))
		for (children = i.call(children), i = 0; !(nameSoFar = children.next()).done;)
			((nameSoFar = nameSoFar.value),
				(type = nextNamePrefix + getElementKey(nameSoFar, i++)),
				(invokeCallback += mapIntoArray(nameSoFar, array, escapedPrefix, type, callback)));
	else if ("object" === type) {
		if ("function" === typeof children.then)
			return mapIntoArray(resolveThenable(children), array, escapedPrefix, nameSoFar, callback);
		array = String(children);
		throw Error(
			"Objects are not valid as a React child (found: " +
				("[object Object]" === array
					? "object with keys {" + Object.keys(children).join(", ") + "}"
					: array) +
				"). If you meant to render a collection of children, use an array instead.",
		);
	}
	return invokeCallback;
});
/** @line 147 */
(function l(t, e, n, r, o) {
	var s = typeof t;
	(s === "undefined" || s === "boolean") && (t = null);
	var f = !1;
	if (t === null) f = !0;
	else
		switch (s) {
			case "bigint":
			case "string":
			case "number":
				f = !0;
				break;
			case "object":
				switch (t.$$typeof) {
					case v:
					case W:
						f = !0;
						break;
					case P:
						return ((f = t._init), l(f(t._payload), e, n, r, o));
				}
		}
	if (f)
		return (
			(o = o(t)),
			(f = r === "" ? "." + E(t, 0) : r),
			w(o)
				? ((n = ""),
					f != null && (n = f.replace(g, "$&/") + "/"),
					l(o, e, n, "", function (k) {
						return k;
					}))
				: o != null &&
					(C(o) &&
						(o = ut(
							o,
							n +
								(o.key == null || (t && t.key === o.key)
									? ""
									: ("" + o.key).replace(g, "$&/") + "/") +
								f,
						)),
					e.push(o)),
			1
		);
	f = 0;
	var p = r === "" ? "." : r + ":";
	if (w(t))
		for (var c = 0; c < t.length; c++) ((r = t[c]), (s = p + E(r, c)), (f += l(r, e, n, s, o)));
	else if (((c = rt(t)), typeof c == "function"))
		for (t = c.call(t), c = 0; !(r = t.next()).done;)
			((r = r.value), (s = p + E(r, c++)), (f += l(r, e, n, s, o)));
	else if (s === "object") {
		if (typeof t.then == "function") return l(st(t), e, n, r, o);
		throw (
			(e = String(t)),
			Error(
				"Objects are not valid as a React child (found: " +
					(e === "[object Object]" ? "object with keys {" + Object.keys(t).join(", ") + "}" : e) +
					"). If you meant to render a collection of children, use an array instead.",
			)
		);
	}
	return f;
});
/** @line 256 */
(function T(e, r, o) {
	if (null == e) return e;
	var u = [],
		s = 0;
	return (
		!(function e(r, o, u, s, i) {
			var c,
				a,
				l,
				p = typeof r;
			("undefined" === p || "boolean" === p) && (r = null);
			var y = !1;
			if (null === r) y = !0;
			else
				switch (p) {
					case "bigint":
					case "string":
					case "number":
						y = !0;
						break;
					case "object":
						switch (r.$$typeof) {
							case t:
							case n:
								y = !0;
								break;
							case f:
								return e((y = r._init)(r._payload), o, u, s, i);
						}
				}
			if (y)
				return (
					(i = i(r)),
					(y = "" === s ? "." + C(r, 0) : s),
					j(i)
						? ((u = ""),
							null != y && (u = y.replace(k, "$&/") + "/"),
							e(i, o, u, "", function (e) {
								return e;
							}))
						: null != i &&
							(R(i) &&
								((c = i),
								(a =
									u +
									(null == i.key || (r && r.key === i.key)
										? ""
										: ("" + i.key).replace(k, "$&/") + "/") +
									y),
								(i = O(c.type, a, c.props))),
							o.push(i)),
					1
				);
			y = 0;
			var h = "" === s ? "." : s + ":";
			if (j(r))
				for (var b = 0; b < r.length; b++) ((p = h + C((s = r[b]), b)), (y += e(s, o, u, p, i)));
			else if (
				"function" ==
				typeof (b =
					null === (l = r) || "object" != typeof l
						? null
						: "function" == typeof (l = (d && l[d]) || l["@@iterator"])
							? l
							: null)
			)
				for (r = b.call(r), b = 0; !(s = r.next()).done;)
					((p = h + C((s = s.value), b++)), (y += e(s, o, u, p, i)));
			else if ("object" === p) {
				if ("function" == typeof r.then)
					return e(
						(function (e) {
							switch (e.status) {
								case "fulfilled":
									return e.value;
								case "rejected":
									throw e.reason;
								default:
									switch (
										("string" == typeof e.status
											? e.then(w, w)
											: ((e.status = "pending"),
												e.then(
													function (t) {
														"pending" === e.status && ((e.status = "fulfilled"), (e.value = t));
													},
													function (t) {
														"pending" === e.status && ((e.status = "rejected"), (e.reason = t));
													},
												)),
										e.status)
									) {
										case "fulfilled":
											return e.value;
										case "rejected":
											throw e.reason;
									}
							}
							throw e;
						})(r),
						o,
						u,
						s,
						i,
					);
				throw Error(
					"Objects are not valid as a React child (found: " +
						("[object Object]" === (o = String(r))
							? "object with keys {" + Object.keys(r).join(", ") + "}"
							: o) +
						"). If you meant to render a collection of children, use an array instead.",
				);
			}
			return y;
		})(e, u, "", "", function (e) {
			return r.call(o, e, s++);
		}),
		u
	);
});
/** @line 265 */
(function lazyInitializer(payload) {
	if (-1 === payload._status) {
		var ctor = payload._result,
			thenable = ctor();
		thenable.then(
			function (moduleObject) {
				if (0 === payload._status || -1 === payload._status)
					((payload._status = 1),
						(payload._result = moduleObject),
						void 0 === thenable.status &&
							((thenable.status = "fulfilled"), (thenable.value = moduleObject)));
			},
			function (error) {
				if (0 === payload._status || -1 === payload._status)
					((payload._status = 2),
						(payload._result = error),
						void 0 === thenable.status &&
							((thenable.status = "rejected"), (thenable.reason = error)));
			},
		);
		-1 === payload._status && ((payload._status = 0), (payload._result = thenable));
	}
	if (1 === payload._status) return payload._result.default;
	throw payload._result;
});
/** @line 265 */
(function it(t) {
	if (t._status === -1) {
		var e = t._result,
			n = e();
		(n.then(
			function (r) {
				(t._status === 0 || t._status === -1) &&
					((t._status = 1),
					(t._result = r),
					n.status === void 0 && ((n.status = "fulfilled"), (n.value = r)));
			},
			function (r) {
				(t._status === 0 || t._status === -1) &&
					((t._status = 2),
					(t._result = r),
					n.status === void 0 && ((n.status = "rejected"), (n.reason = r)));
			},
		),
			t._status === -1 && ((t._status = 0), (t._result = n)));
	}
	if (t._status === 1) return t._result.default;
	throw t._result;
});
/** @line 265 */
(function $(e) {
	if (-1 === e._status) {
		var t = (0, e._result)();
		(t.then(
			function (n) {
				(0 === e._status || -1 === e._status) &&
					((e._status = 1),
					(e._result = n),
					void 0 === t.status && ((t.status = "fulfilled"), (t.value = n)));
			},
			function (n) {
				(0 === e._status || -1 === e._status) &&
					((e._status = 2),
					(e._result = n),
					void 0 === t.status && ((t.status = "rejected"), (t.reason = n)));
			},
		),
			-1 === e._status && ((e._status = 0), (e._result = t)));
	}
	if (1 === e._status) return e._result.default;
	throw e._result;
});
/** @line 270 */
(function (moduleObject) {
	if (0 === payload._status || -1 === payload._status)
		((payload._status = 1),
			(payload._result = moduleObject),
			void 0 === thenable.status &&
				((thenable.status = "fulfilled"), (thenable.value = moduleObject)));
});
/** @line 270 */
(function (r) {
	(t._status === 0 || t._status === -1) &&
		((t._status = 1),
		(t._result = r),
		n.status === void 0 && ((n.status = "fulfilled"), (n.value = r)));
});
/** @line 270 */
(function (n) {
	(0 === e._status || -1 === e._status) &&
		((e._status = 1),
		(e._result = n),
		void 0 === t.status && ((t.status = "fulfilled"), (t.value = n)));
});
/** @line 278 */
(function (error) {
	if (0 === payload._status || -1 === payload._status)
		((payload._status = 2),
			(payload._result = error),
			void 0 === thenable.status && ((thenable.status = "rejected"), (thenable.reason = error)));
});
/** @line 278 */
(function (r) {
	(t._status === 0 || t._status === -1) &&
		((t._status = 2),
		(t._result = r),
		n.status === void 0 && ((n.status = "rejected"), (n.reason = r)));
});
/** @line 278 */
(function (n) {
	(0 === e._status || -1 === e._status) &&
		((e._status = 2),
		(e._result = n),
		void 0 === t.status && ((t.status = "rejected"), (t.reason = n)));
});
/** @line 295 */
(function (error) {
	if ("object" === typeof window && "function" === typeof window.ErrorEvent) {
		var event = new window.ErrorEvent("error", {
			bubbles: true,
			cancelable: true,
			message:
				"object" === typeof error && null !== error && "string" === typeof error.message
					? String(error.message)
					: String(error),
			error,
		});
		if (!window.dispatchEvent(event)) return;
	} else if ("object" === typeof process && "function" === typeof process.emit) {
		process.emit("uncaughtException", error);
		return;
	}
	console.error(error);
});
/** @line 295 */
(function (t) {
	if (typeof window == "object" && typeof window.ErrorEvent == "function") {
		var e = new window.ErrorEvent("error", {
			bubbles: !0,
			cancelable: !0,
			message:
				typeof t == "object" && t !== null && typeof t.message == "string"
					? String(t.message)
					: String(t),
			error: t,
		});
		if (!window.dispatchEvent(e)) return;
	} else if (typeof process == "object" && typeof process.emit == "function") {
		process.emit("uncaughtException", t);
		return;
	}
	console.error(t);
});
/** @line 295 */
(function (e) {
	if ("object" == typeof window && "function" == typeof window.ErrorEvent) {
		var t = new window.ErrorEvent("error", {
			bubbles: !0,
			cancelable: !0,
			message:
				"object" == typeof e && null !== e && "string" == typeof e.message
					? String(e.message)
					: String(e),
			error: e,
		});
		if (!window.dispatchEvent(t)) return;
	} else if ("object" == typeof process && "function" == typeof process.emit)
		return void process.emit("uncaughtException", e);
	console.error(e);
});
/** @line 321 */
(function startTransition(scope) {
	var prevTransition = ReactSharedInternals.T,
		currentTransition = {};
	currentTransition.types = null !== prevTransition ? prevTransition.types : null;
	ReactSharedInternals.T = currentTransition;
	try {
		var returnValue = scope(),
			onStartTransitionFinish = ReactSharedInternals.S;
		null !== onStartTransitionFinish && onStartTransitionFinish(currentTransition, returnValue);
		"object" === typeof returnValue &&
			null !== returnValue &&
			"function" === typeof returnValue.then &&
			returnValue.then(noop, reportGlobalError);
	} catch (error) {
		reportGlobalError(error);
	} finally {
		(null !== prevTransition &&
			null !== currentTransition.types &&
			(prevTransition.types = currentTransition.types),
			(ReactSharedInternals.T = prevTransition));
	}
});
/** @line 321 */
(function I(t) {
	var e = i.T,
		n = {};
	((n.types = e !== null ? e.types : null), (i.T = n));
	try {
		var r = t(),
			o = i.S;
		(o !== null && o(n, r),
			typeof r == "object" && r !== null && typeof r.then == "function" && r.then(y, O));
	} catch (s) {
		O(s);
	} finally {
		(e !== null && n.types !== null && (e.types = n.types), (i.T = e));
	}
});
/** @line 321 */
(function P(e) {
	var t = g.T,
		n = {};
	((n.types = null !== t ? t.types : null), (g.T = n));
	try {
		var r = e(),
			o = g.S;
		(null !== o && o(n, r),
			"object" == typeof r && null !== r && "function" == typeof r.then && r.then(w, x));
	} catch (e) {
		x(e);
	} finally {
		(null !== t && null !== n.types && (t.types = n.types), (g.T = t));
	}
});
/** @line 345 */
(function addTransitionType(type) {
	var transition = ReactSharedInternals.T;
	if (null !== transition) {
		var transitionTypes = transition.types;
		null === transitionTypes
			? (transition.types = [type])
			: -1 === transitionTypes.indexOf(type) && transitionTypes.push(type);
	} else startTransition(addTransitionType.bind(null, type));
});
/** @line 345 */
(function Y(t) {
	var e = i.T;
	if (e !== null) {
		var n = e.types;
		n === null ? (e.types = [t]) : n.indexOf(t) === -1 && n.push(t);
	} else I(Y.bind(null, t));
});
/** @line 413 */
(function (element, config, children) {
	if (null === element || void 0 === element)
		throw Error("The argument must be a React element, but you passed " + element + ".");
	var props = assign({}, element.props),
		key = element.key;
	if (null != config)
		for (propName in (void 0 !== config.key && (key = "" + config.key), config))
			!hasOwnProperty.call(config, propName) ||
				"key" === propName ||
				"__self" === propName ||
				"__source" === propName ||
				("ref" === propName && void 0 === config.ref) ||
				(props[propName] = config[propName]);
	var propName = arguments.length - 2;
	if (1 === propName) props.children = children;
	else if (1 < propName) {
		for (var childArray = Array(propName), i = 0; i < propName; i++)
			childArray[i] = arguments[i + 2];
		props.children = childArray;
	}
	return ReactElement(element.type, key, props);
});
/** @line 413 */
(function (t, e, n) {
	if (t == null) throw Error("The argument must be a React element, but you passed " + t + ".");
	var r = H({}, t.props),
		o = t.key;
	if (e != null)
		for (s in (e.key !== void 0 && (o = "" + e.key), e))
			!$.call(e, s) ||
				s === "key" ||
				s === "__self" ||
				s === "__source" ||
				(s === "ref" && e.ref === void 0) ||
				(r[s] = e[s]);
	var s = arguments.length - 2;
	if (s === 1) r.children = n;
	else if (1 < s) {
		for (var f = Array(s), p = 0; p < s; p++) f[p] = arguments[p + 2];
		r.children = f;
	}
	return m(t.type, o, r);
});
/** @line 413 */
(function (e, t, n) {
	if (null == e) throw Error("The argument must be a React element, but you passed " + e + ".");
	var r = b({}, e.props),
		o = e.key;
	if (null != t)
		for (u in (void 0 !== t.key && (o = "" + t.key), t))
			H.call(t, u) &&
				"key" !== u &&
				"__self" !== u &&
				"__source" !== u &&
				("ref" !== u || void 0 !== t.ref) &&
				(r[u] = t[u]);
	var u = arguments.length - 2;
	if (1 === u) r.children = n;
	else if (1 < u) {
		for (var s = Array(u), i = 0; i < u; i++) s[i] = arguments[i + 2];
		r.children = s;
	}
	return O(e.type, o, r);
});
/** @line 437 */
(function (defaultValue) {
	defaultValue = {
		$$typeof: REACT_CONTEXT_TYPE,
		_currentValue: defaultValue,
		_currentValue2: defaultValue,
		_threadCount: 0,
		Provider: null,
		Consumer: null,
	};
	defaultValue.Provider = defaultValue;
	defaultValue.Consumer = {
		$$typeof: REACT_CONSUMER_TYPE,
		_context: defaultValue,
	};
	return defaultValue;
});
/** @line 437 */
(function (t) {
	return (
		(t = {
			$$typeof: J,
			_currentValue: t,
			_currentValue2: t,
			_threadCount: 0,
			Provider: null,
			Consumer: null,
		}),
		(t.Provider = t),
		(t.Consumer = { $$typeof: Z, _context: t }),
		t
	);
});
/** @line 437 */
(function (e) {
	return (
		((e = {
			$$typeof: i,
			_currentValue: e,
			_currentValue2: e,
			_threadCount: 0,
			Provider: null,
			Consumer: null,
		}).Provider = e),
		(e.Consumer = { $$typeof: s, _context: e }),
		e
	);
});
/** @line 453 */
(function (type, config, children) {
	var propName,
		props = {},
		key = null;
	if (null != config)
		for (propName in (void 0 !== config.key && (key = "" + config.key), config))
			hasOwnProperty.call(config, propName) &&
				"key" !== propName &&
				"__self" !== propName &&
				"__source" !== propName &&
				(props[propName] = config[propName]);
	var childrenLength = arguments.length - 2;
	if (1 === childrenLength) props.children = children;
	else if (1 < childrenLength) {
		for (var childArray = Array(childrenLength), i = 0; i < childrenLength; i++)
			childArray[i] = arguments[i + 2];
		props.children = childArray;
	}
	if (type && type.defaultProps)
		for (propName in ((childrenLength = type.defaultProps), childrenLength))
			void 0 === props[propName] && (props[propName] = childrenLength[propName]);
	return ReactElement(type, key, props);
});
/** @line 453 */
(function (t, e, n) {
	var r,
		o = {},
		s = null;
	if (e != null)
		for (r in (e.key !== void 0 && (s = "" + e.key), e))
			$.call(e, r) && r !== "key" && r !== "__self" && r !== "__source" && (o[r] = e[r]);
	var f = arguments.length - 2;
	if (f === 1) o.children = n;
	else if (1 < f) {
		for (var p = Array(f), c = 0; c < f; c++) p[c] = arguments[c + 2];
		o.children = p;
	}
	if (t && t.defaultProps) for (r in ((f = t.defaultProps), f)) o[r] === void 0 && (o[r] = f[r]);
	return m(t, s, o);
});
/** @line 453 */
(function (e, t, n) {
	var r,
		o = {},
		u = null;
	if (null != t)
		for (r in (void 0 !== t.key && (u = "" + t.key), t))
			H.call(t, r) && "key" !== r && "__self" !== r && "__source" !== r && (o[r] = t[r]);
	var s = arguments.length - 2;
	if (1 === s) o.children = n;
	else if (1 < s) {
		for (var i = Array(s), c = 0; c < s; c++) i[c] = arguments[c + 2];
		o.children = i;
	}
	if (e && e.defaultProps) for (r in (s = e.defaultProps)) void 0 === o[r] && (o[r] = s[r]);
	return O(e, u, o);
});
