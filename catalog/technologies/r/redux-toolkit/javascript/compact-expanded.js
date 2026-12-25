// Reference data only. Adapted from isolated build functions. See REFERENCES-LICENSE.txt.
/**
 * @package @reduxjs/toolkit
 * @version 2.16.0
 * @source https://unpkg.com/@reduxjs/toolkit@2.16.0/dist/redux-toolkit.modern.mjs
 * @license MIT
 */
/** @line 345 */
() =>
	function (t) {
		let {
				thunk: n = !0,
				immutableCheck: r = !0,
				serializableCheck: i = !0,
				actionCreatorCheck: o = !0,
			} = t ?? {},
			s = new it();
		return (n && (Nr(n) ? s.push(Bt) : s.push(Kt(n.extraArgument))), s);
	};
/** @line 508 */
(e, t) => (
	t.pending && (r[e.pending.type] = t.pending),
	t.rejected && (r[e.rejected.type] = t.rejected),
	t.fulfilled && (r[e.fulfilled.type] = t.fulfilled),
	t.settled && n.push({ matcher: e.settled, reducer: t.settled }),
	i
);
/** @line 882 */
(y) => {
	let w = s[y],
		E = { reducerName: y, type: Vr(i, y), createNotation: typeof r.reducers == "function" };
	Ur(w) ? Br(E, w, l, t) : Lr(E, w, l);
};
/** @line 968 */
(function i(o, ...s) {
	let a = t(o);
	return (typeof a > "u" && r && (a = n()), e(a, ...s));
});
/**
 * @package @reduxjs/toolkit
 * @version 2.5.0
 * @source https://unpkg.com/@reduxjs/toolkit@2.5.0/dist/redux-toolkit.modern.mjs
 * @license MIT
 */
/** @line 670 */
(e, r) => {
	if (r)
		if (j(e)) {
			let n = r(e, t);
			return void 0 === n ? e : n;
		} else {
			if (S(e)) return ea(e, (e) => r(e, t));
			let n = r(e, t);
			if (void 0 === n) {
				if (null === e) return e;
				throw Error("A case reducer on a non-draftable value must not return undefined");
			}
			return n;
		}
	return e;
};
/**
 * @package @reduxjs/toolkit
 * @version 1.9.7
 * @source https://unpkg.com/@reduxjs/toolkit@1.9.7/dist/redux-toolkit.esm.js
 * @license MIT
 */
/** @line 149 */
(function _(e, t) {
	function r() {
		for (var n = [], a = 0; a < arguments.length; a++) n[a] = arguments[a];
		if (t) {
			var o = t.apply(void 0, n);
			if (!o) throw new Error("prepareAction did not return an object");
			return x(
				x({ type: e, payload: o.payload }, "meta" in o && { meta: o.meta }),
				"error" in o && { error: o.error },
			);
		}
		return { type: e, payload: n[0] };
	}
	return (
		(r.toString = function () {
			return "" + e;
		}),
		(r.type = e),
		(r.match = function (n) {
			return n.type === e;
		}),
		r
	);
});
/**
 * @package @reduxjs/toolkit
 * @version 2.16.0
 * @source https://unpkg.com/@reduxjs/toolkit@2.16.0/dist/redux-toolkit.modern.mjs
 * @license MIT
 */
/** @line 882 */
(r) => {
	let i = o[r],
		l = { reducerName: r, type: `${n}/${r}`, createNotation: "function" == typeof e.reducers };
	"asyncThunk" === i._reducerDefinitionType
		? (function ({ type: e, reducerName: t }, r, n, i) {
				if (!i) throw Error(rl(18));
				let {
						payloadCreator: o,
						fulfilled: l,
						pending: a,
						rejected: u,
						settled: c,
						options: s,
					} = r,
					f = i(e, o, s);
				(n.exposeAction(t, f),
					l && n.addCase(f.fulfilled, l),
					a && n.addCase(f.pending, a),
					u && n.addCase(f.rejected, u),
					c && n.addMatcher(f.settled, c),
					n.exposeCaseReducer(t, {
						fulfilled: l || tj,
						pending: a || tj,
						rejected: u || tj,
						settled: c || tj,
					}));
			})(l, i, f, t)
		: (function ({ type: e, reducerName: t, createNotation: r }, n, i) {
				let o, l;
				if ("reducer" in n) {
					if (r && "reducerWithPrepare" !== n._reducerDefinitionType) throw Error(rl(17));
					((o = n.reducer), (l = n.prepare));
				} else o = n;
				i.addCase(e, o)
					.exposeCaseReducer(t, o)
					.exposeAction(t, l ? eJ(e, l) : eJ(e));
			})(l, i, f);
};
/** @line 497 */
({
	method(o, s) {
		let a = typeof o == "string" ? o : o.type;
		if (!a) throw new Error(D(28));
		if (a in t) throw new Error(D(29));
		return ((t[a] = s), i);
	},
});
/**
 * @package @reduxjs/toolkit
 * @version 2.5.0
 * @source https://unpkg.com/@reduxjs/toolkit@2.5.0/dist/redux-toolkit.modern.mjs
 * @license MIT
 */
/** @line 1101 */
() => {
	let M = {};
	for (let [G, X] of Object.entries(n.selectors ?? {})) M[G] = Yr(X, v, g, b);
	return M;
};
/**
 * @package @reduxjs/toolkit
 * @version 2.16.0
 * @source https://unpkg.com/@reduxjs/toolkit@2.16.0/dist/redux-toolkit.modern.mjs
 * @license MIT
 */
/** @line 859 */
({
	method(e, t) {
		let r = "string" == typeof e ? e : e.type;
		if (!r) throw Error(rl(12));
		if (r in u) throw Error(rl(13));
		return ((u[r] = t), f);
	},
});
/** @line 787 */
(v) => {
	if (v instanceof nt) throw v;
	return v instanceof Gt ? i(v.payload, _, c, v.meta) : i(v, _, c);
};
/**
 * @package @reduxjs/toolkit
 * @version 1.9.7
 * @source https://unpkg.com/@reduxjs/toolkit@1.9.7/dist/redux-toolkit.esm.js
 * @license MIT
 */
/** @line 715 */
(function d(y, p) {
	y === void 0 && (y = l());
	var v = q(
		[o[p.type]],
		i
			.filter(function (f) {
				var s = f.matcher;
				return s(p);
			})
			.map(function (f) {
				var s = f.reducer;
				return s;
			}),
	);
	return (
		v.filter(function (f) {
			return !!f;
		}).length === 0 && (v = [c]),
		v.reduce(function (f, s) {
			if (s)
				if (k(f)) {
					var g = f,
						m = s(g, p);
					return m === void 0 ? f : m;
				} else {
					if (T(f))
						return F(f, function (h) {
							return s(h, p);
						});
					var m = s(f, p);
					if (m === void 0) {
						if (f === null) return f;
						throw Error("A case reducer on a non-draftable value must not return undefined");
					}
					return m;
				}
			return f;
		}, y)
	);
});
/**
 * @package @reduxjs/toolkit
 * @version 2.16.0
 * @source https://unpkg.com/@reduxjs/toolkit@2.16.0/dist/redux-toolkit.modern.mjs
 * @license MIT
 */
/** @line 578 */
(function a(e = r(), t) {
	let u,
		c = n[t.type];
	for (let { matcher: e, reducer: r } of i) e(t) && r && (u ??= []).push(r);
	if (!c && !u) return o ? l(e, o, t) : e;
	if ((c && (e = l(e, c, t)), u)) for (let r of u) e = l(e, r, t);
	return e;
});
/**
 * @package @reduxjs/toolkit
 * @version 1.9.7
 * @source https://unpkg.com/@reduxjs/toolkit@1.9.7/dist/redux-toolkit.esm.js
 * @license MIT
 */
/** @line 130 */
(function Ee(e) {
	if (typeof e != "object" || e === null) return !1;
	var t = Object.getPrototypeOf(e);
	if (t === null) return !0;
	for (var r = t; Object.getPrototypeOf(r) !== null;) r = Object.getPrototypeOf(r);
	return t === r;
});
/**
 * @package @reduxjs/toolkit
 * @version 2.16.0
 * @source https://unpkg.com/@reduxjs/toolkit@2.16.0/dist/redux-toolkit.modern.mjs
 * @license MIT
 */
/** @line 1650 */
(e) => {
	let { type: t, predicate: r, effect: n } = tZ(e);
	return {
		id: td(),
		effect: n,
		type: t,
		predicate: r,
		pending: new Set(),
		unsubscribe: () => {
			throw Error(rl(22));
		},
	};
};
/** @line 901 */
(e) => {
	for (let t in i) e.addCase(t, i[t]);
	for (let t of s) e.addMatcher(t.matcher, t.reducer);
	for (let t of r) e.addMatcher(t.matcher, t.reducer);
	n && e.addDefaultCase(n);
};
/** @line 345 */
(function (t) {
	let {
			thunk: n = !0,
			immutableCheck: r = !0,
			serializableCheck: i = !0,
			actionCreatorCheck: o = !0,
		} = t ?? {},
		s = new it();
	return (n && (Nr(n) ? s.push(Bt) : s.push(Kt(n.extraArgument))), s);
});
(function ({ type: e, reducerName: t, createNotation: r }, n, i) {
	let o, l;
	if ("reducer" in n) {
		if (r && "reducerWithPrepare" !== n._reducerDefinitionType) throw Error(rl(17));
		((o = n.reducer), (l = n.prepare));
	} else o = n;
	i.addCase(e, o)
		.exposeCaseReducer(t, o)
		.exposeAction(t, l ? eJ(e, l) : eJ(e));
});
/** @line 384 */
(e) => {
	let t,
		r,
		n = !1,
		l = () => {
			n || ((n = !0), o?.(t), clearTimeout(r), e());
		};
	((t = i(l)), (r = setTimeout(l, 100)));
};
/** @line 562 */
(function l(e, t, r) {
	if (R(e)) {
		let n = t(e, r);
		return void 0 === n ? e : n;
	}
	if (C(e)) return ez(e, (e) => t(e, r));
	{
		let n = t(e, r);
		if (void 0 === n) {
			if (null === e) return e;
			throw Error(rl(9));
		}
		return n;
	}
});
/**
 * @package @reduxjs/toolkit
 * @version 1.9.7
 * @source https://unpkg.com/@reduxjs/toolkit@1.9.7/dist/redux-toolkit.esm.js
 * @license MIT
 */
/** @line 130 */
(function tz(t) {
	if ("object" != typeof t || null === t) return !1;
	var e = Object.getPrototypeOf(t);
	if (null === e) return !0;
	for (var n = e; null !== Object.getPrototypeOf(n);) n = Object.getPrototypeOf(n);
	return e === n;
});
/** @line 253 */
(function () {
	for (var r = [], n = 0; n < arguments.length; n++) r[n] = arguments[n];
	return r.length === 1 && Array.isArray(r[0])
		? new (t.bind.apply(t, q([void 0], r[0].concat(this))))()
		: new (t.bind.apply(t, q([void 0], r.concat(this))))();
});
/** @line 150 */
(function r() {
	for (var n = [], a = 0; a < arguments.length; a++) n[a] = arguments[a];
	if (t) {
		var o = t.apply(void 0, n);
		if (!o) throw new Error("prepareAction did not return an object");
		return x(
			x({ type: e, payload: o.payload }, "meta" in o && { meta: o.meta }),
			"error" in o && { error: o.error },
		);
	}
	return { type: e, payload: n[0] };
});
/** @line 782 */
(function (d) {
	var y = n[d],
		p = en(t, d),
		v,
		f;
	("reducer" in y ? ((v = y.reducer), (f = y.prepare)) : (v = y),
		(o[d] = v),
		(i[p] = v),
		(c[d] = f ? _(p, f) : _(p)));
});
/** @line 696 */
(function Xt(e, t, r, n) {
	r === void 0 && (r = []);
	var a = typeof t == "function" ? Bt(t) : [t, r, n],
		o = a[0],
		i = a[1],
		c = a[2],
		l;
	if (Zr(e))
		l = function () {
			return Xe(e());
		};
	else {
		var u = Xe(e);
		l = function () {
			return u;
		};
	}
	function d(y, p) {
		y === void 0 && (y = l());
		var v = q(
			[o[p.type]],
			i
				.filter(function (f) {
					var s = f.matcher;
					return s(p);
				})
				.map(function (f) {
					var s = f.reducer;
					return s;
				}),
		);
		return (
			v.filter(function (f) {
				return !!f;
			}).length === 0 && (v = [c]),
			v.reduce(function (f, s) {
				if (s)
					if (k(f)) {
						var g = f,
							m = s(g, p);
						return m === void 0 ? f : m;
					} else {
						if (T(f))
							return F(f, function (h) {
								return s(h, p);
							});
						var m = s(f, p);
						if (m === void 0) {
							if (f === null) return f;
							throw Error("A case reducer on a non-draftable value must not return undefined");
						}
						return m;
					}
				return f;
			}, y)
		);
	}
	return ((d.getInitialState = l), d);
});
/** @line 782 */
(function (t) {
	var e,
		r,
		i = o[t],
		f = n + "/" + t;
	("reducer" in i ? ((e = i.reducer), (r = i.prepare)) : (e = i),
		(u[t] = e),
		(c[f] = e),
		(a[t] = r ? tq(f, r) : tq(f)));
});
/**
 * @package @reduxjs/toolkit
 * @version 2.16.0
 * @source https://unpkg.com/@reduxjs/toolkit@2.16.0/dist/redux-toolkit.modern.mjs
 * @license MIT
 */
/** @line 407 */
() => {
	((c = !1), u && ((u = !1), (n ??= Array.from(s.values())).forEach((e) => e())));
};
(function () {
	function e(e, t) {
		return { _reducerDefinitionType: "asyncThunk", payloadCreator: e, ...t };
	}
	return (
		(e.withTypes = () => e),
		{
			reducer: (e) =>
				Object.assign({ [e.name]: (...t) => e(...t) }[e.name], {
					_reducerDefinitionType: "reducer",
				}),
			preparedReducer: (e, t) => ({
				_reducerDefinitionType: "reducerWithPrepare",
				prepare: e,
				reducer: t,
			}),
			asyncThunk: e,
		}
	);
});
/**
 * @package @reduxjs/toolkit
 * @version 1.9.7
 * @source https://unpkg.com/@reduxjs/toolkit@1.9.7/dist/redux-toolkit.esm.js
 * @license MIT
 */
/** @line 729 */
(function (f, s) {
	if (s)
		if (k(f)) {
			var g = f,
				m = s(g, p);
			return m === void 0 ? f : m;
		} else {
			if (T(f))
				return F(f, function (h) {
					return s(h, p);
				});
			var m = s(f, p);
			if (m === void 0) {
				if (f === null) return f;
				throw Error("A case reducer on a non-draftable value must not return undefined");
			}
			return m;
		}
	return f;
});
/**
 * @package @reduxjs/toolkit
 * @version 2.16.0
 * @source https://unpkg.com/@reduxjs/toolkit@2.16.0/dist/redux-toolkit.modern.mjs
 * @license MIT
 */
(function ({ type: e, reducerName: t }, r, n, i) {
	if (!i) throw Error(rl(18));
	let { payloadCreator: o, fulfilled: l, pending: a, rejected: u, settled: c, options: s } = r,
		f = i(e, o, s);
	(n.exposeAction(t, f),
		l && n.addCase(f.fulfilled, l),
		a && n.addCase(f.pending, a),
		u && n.addCase(f.rejected, u),
		c && n.addMatcher(f.settled, c),
		n.exposeCaseReducer(t, {
			fulfilled: l || tj,
			pending: a || tj,
			rejected: u || tj,
			settled: c || tj,
		}));
});
({
	method(...t) {
		return 1 === t.length && Array.isArray(t[0])
			? new e(...t[0].concat(this))
			: new e(...t.concat(this));
	},
});
/** @line 497 */
({
	method(e, t) {
		let n = "string" == typeof e ? e : e.type;
		if (!n) throw Error(rl(28));
		if (n in r) throw Error(rl(29));
		return ((r[n] = t), i);
	},
});
/** @line 34 */
(function r(...n) {
	if (t) {
		let r = t(...n);
		if (!r) throw Error(rl(0));
		return {
			type: e,
			payload: r.payload,
			...("meta" in r && { meta: r.meta }),
			...("error" in r && { error: r.error }),
		};
	}
	return { type: e, payload: n[0] };
});
/**
 * @package @reduxjs/toolkit
 * @version 1.9.7
 * @source https://unpkg.com/@reduxjs/toolkit@1.9.7/dist/redux-toolkit.esm.js
 * @license MIT
 */
/** @line 228 */
(function (e) {
	It(t, e);
	function t() {
		for (var r = [], n = 0; n < arguments.length; n++) r[n] = arguments[n];
		var a = e.apply(this, r) || this;
		return (Object.setPrototypeOf(a, t.prototype), a);
	}
	return (
		Object.defineProperty(t, Symbol.species, {
			get: function () {
				return t;
			},
			enumerable: !1,
			configurable: !0,
		}),
		(t.prototype.concat = function () {
			for (var r = [], n = 0; n < arguments.length; n++) r[n] = arguments[n];
			return e.prototype.concat.apply(this, r);
		}),
		(t.prototype.prepend = function () {
			for (var r = [], n = 0; n < arguments.length; n++) r[n] = arguments[n];
			return r.length === 1 && Array.isArray(r[0])
				? new (t.bind.apply(t, q([void 0], r[0].concat(this))))()
				: new (t.bind.apply(t, q([void 0], r.concat(this))))();
		}),
		t
	);
});
/**
 * @package @reduxjs/toolkit
 * @version 2.5.0
 * @source https://unpkg.com/@reduxjs/toolkit@2.5.0/dist/redux-toolkit.modern.mjs
 * @license MIT
 */
/** @line 488 */
({
	method(e) {
		let t = n.subscribe(() => i && e());
		return (
			u.add(e),
			() => {
				(t(), u.delete(e));
			}
		);
	},
});
