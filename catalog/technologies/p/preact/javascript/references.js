// Reference data only. Adapted from readable and minified builds, with isolated function wrappers and formatting.
// See REFERENCES-LICENSE.txt for upstream notices.
/**
 * @package preact
 * @version 10.26.4
 * @source https://unpkg.com/preact@10.26.4/dist/preact.module.js
 * @license MIT
 */
/** @line 1 */
(function $() {
	for (var n2, t2, u2, r2, o2, f2, c2, s2 = 1; i.length;)
		(i.length > s2 && i.sort(e),
			(n2 = i.shift()),
			(s2 = i.length),
			n2.__d &&
				((u2 = void 0),
				(o2 = (r2 = (t2 = n2).__v).__e),
				(f2 = []),
				(c2 = []),
				t2.__P &&
					(((u2 = w({}, r2)).__v = r2.__v + 1),
					l.vnode && l.vnode(u2),
					O(
						t2.__P,
						u2,
						r2,
						t2.__n,
						t2.__P.namespaceURI,
						32 & r2.__u ? [o2] : null,
						f2,
						null == o2 ? S(r2) : o2,
						!!(32 & r2.__u),
						c2,
					),
					(u2.__v = r2.__v),
					(u2.__.__k[u2.__i] = u2),
					z(f2, u2, c2),
					u2.__e != o2 && C(u2))));
	$.__r = 0;
});
/** @line 1 */
(function I() {
	for (var _, e, n, o, l, t, u, s = 1; x.length;)
		(x.length > s && x.sort(_e),
			(_ = x.shift()),
			(s = x.length),
			_.__d &&
				((n = void 0),
				(l = (o = (e = _).__v).__e),
				(t = []),
				(u = []),
				e.__P &&
					(((n = k({}, o)).__v = o.__v + 1),
					d.vnode && d.vnode(n),
					z(
						e.__P,
						n,
						o,
						e.__n,
						e.__P.namespaceURI,
						32 & o.__u ? [l] : null,
						t,
						l ?? C(o),
						!!(32 & o.__u),
						u,
					),
					(n.__v = o.__v),
					(n.__.__k[n.__i] = n),
					ce(t, n, u),
					n.__e != l && le(n))));
	I.__r = 0;
});
/** @line 1 */
(function D() {
	for (var e, t, _, o, r, i, s = 1; l.length;)
		(l.length > s && l.sort(u),
			(e = l.shift()),
			(s = l.length),
			e.__d &&
				((t = void 0),
				(o = (_ = e.__v).__e),
				(r = []),
				(i = []),
				e.__P &&
					(((t = k({}, _)).__v = _.__v + 1),
					n.vnode && n.vnode(t),
					A(
						e.__P,
						t,
						_,
						e.__n,
						e.__P.namespaceURI,
						32 & _.__u ? [o] : null,
						r,
						null == o ? T(_) : o,
						!!(32 & _.__u),
						i,
					),
					(t.__v = _.__v),
					(t.__.__k[t.__i] = t),
					N(r, t, i),
					t.__e != o &&
						(function e(n) {
							var t, _;
							if (null != (n = n.__) && null != n.__c) {
								for (n.__e = n.__c.base = null, t = 0; t < n.__k.length; t++)
									if (null != (_ = n.__k[t]) && null != _.__e) {
										n.__e = n.__c.base = _.__e;
										break;
									}
								return e(n);
							}
						})(t))));
	D.__r = 0;
});
/** @line 1 */
(function A(n2, l2, t2) {
	var u2, i2;
	if ("function" == typeof n2.type) {
		for (u2 = n2.__k, i2 = 0; u2 && i2 < u2.length; i2++)
			u2[i2] && ((u2[i2].__ = n2), (l2 = A(u2[i2], l2, t2)));
		return l2;
	}
	n2.__e != l2 &&
		(l2 && n2.type && !t2.contains(l2) && (l2 = S(n2)),
		t2.insertBefore(n2.__e, l2 || null),
		(l2 = n2.__e));
	do {
		l2 = l2 && l2.nextSibling;
	} while (null != l2 && 8 == l2.nodeType);
	return l2;
});
/** @line 1 */
(function ie(_, e, n) {
	var o, l;
	if (typeof _.type == "function") {
		for (o = _.__k, l = 0; o && l < o.length; l++) o[l] && ((o[l].__ = _), (e = ie(o[l], e, n)));
		return e;
	}
	_.__e != e &&
		(e && _.type && !n.contains(e) && (e = C(_)), n.insertBefore(_.__e, e || null), (e = _.__e));
	do e = e && e.nextSibling;
	while (e != null && e.nodeType == 8);
	return e;
});
/** @line 1 */
(function fe(_, e, n) {
	var o, l;
	if (
		(d.unmount && d.unmount(_),
		(o = _.ref) && ((o.current && o.current !== _.__e) || q(o, null, e)),
		(o = _.__c) != null)
	) {
		if (o.componentWillUnmount)
			try {
				o.componentWillUnmount();
			} catch (t) {
				d.__e(t, e);
			}
		o.base = o.__P = null;
	}
	if ((o = _.__k))
		for (l = 0; l < o.length; l++) o[l] && fe(o[l], e, n || typeof _.type != "function");
	(n || V(_.__e), (_.__c = _.__ = _.__e = void 0));
});
/** @line 1 */
(function le(_) {
	var e, n;
	if ((_ = _.__) != null && _.__c != null) {
		for (_.__e = _.__c.base = null, e = 0; e < _.__k.length; e++)
			if ((n = _.__k[e]) != null && n.__e != null) {
				_.__e = _.__c.base = n.__e;
				break;
			}
		return le(_);
	}
});
/** @line 1 */
(function E(t2, u2, i2) {
	var r2, o2, e2, f2;
	(u2 == document && (u2 = document.documentElement),
		l.__ && l.__(t2, u2),
		(o2 = (r2 = "function" == typeof i2) ? null : (i2 && i2.__k) || u2.__k),
		(e2 = []),
		(f2 = []),
		O(
			u2,
			(t2 = ((!r2 && i2) || u2).__k = _(k, null, [t2])),
			o2 || p,
			p,
			u2.namespaceURI,
			!r2 && i2 ? [i2] : o2 ? null : u2.firstChild ? n.call(u2.childNodes) : null,
			e2,
			!r2 && i2 ? i2 : o2 ? o2.__e : u2.firstChild,
			r2,
			f2,
		),
		z(e2, t2, f2));
});
/** @line 1 */
(function ae(_, e, n) {
	var o, l, t, u;
	(e == document && (e = document.documentElement),
		d.__ && d.__(_, e),
		(l = (o = typeof n == "function") ? null : (n && n.__k) || e.__k),
		(t = []),
		(u = []),
		z(
			e,
			(_ = ((!o && n) || e).__k = oe(A, null, [_])),
			l || D,
			D,
			e.namespaceURI,
			!o && n ? [n] : l ? null : e.firstChild ? L.call(e.childNodes) : null,
			t,
			!o && n ? n : l ? l.__e : e.firstChild,
			o,
			u,
		),
		ce(t, _, u));
});
/** @line 1 */
(function F(n2) {
	return function (t2) {
		if (this.l) {
			var u2 = this.l[t2.type + n2];
			if (null == t2.u) t2.u = c++;
			else if (t2.u < u2.t) return;
			return u2(l.event ? l.event(t2) : t2);
		}
	};
});
/** @line 1 */
(function X(_) {
	return function (e) {
		if (this.l) {
			var n = this.l[e.type + _];
			if (e.u == null) e.u = O++;
			else if (e.u < n.t) return;
			return n(d.event ? d.event(e) : e);
		}
	};
});
/** @line 1 */
(function (t2) {
	if (this.l) {
		var u2 = this.l[t2.type + n2];
		if (null == t2.u) t2.u = c++;
		else if (t2.u < u2.t) return;
		return u2(l.event ? l.event(t2) : t2);
	}
});
/** @line 1 */
(function (e) {
	if (this.l) {
		var n = this.l[e.type + _];
		if (e.u == null) e.u = O++;
		else if (e.u < n.t) return;
		return n(d.event ? d.event(e) : e);
	}
});
/** @line 1 */
(function H(n2, l2) {
	return (
		(l2 = l2 || []),
		null == n2 ||
			"boolean" == typeof n2 ||
			(d(n2)
				? n2.some(function (n3) {
						H(n3, l2);
					})
				: l2.push(n2)),
		l2
	);
});
/** @line 1 */
(function se(_, e) {
	return (
		(e = e || []),
		_ == null ||
			typeof _ == "boolean" ||
			(W(_)
				? _.some(function (n) {
						se(n, e);
					})
				: e.push(_)),
		e
	);
});
/** @line 1 */
(function I(n2, l2, t2, u2, i2, r2, o2, e2, f2, c2, s2) {
	var a2,
		h2,
		y2,
		d2,
		w2,
		g2,
		_2 = (u2 && u2.__k) || v,
		m2 = l2.length;
	for (f2 = P(t2, l2, _2, f2, m2), a2 = 0; a2 < m2; a2++)
		null != (y2 = t2.__k[a2]) &&
			((h2 = -1 === y2.__i ? p : _2[y2.__i] || p),
			(y2.__i = a2),
			(g2 = O(n2, y2, h2, i2, r2, o2, e2, f2, c2, s2)),
			(d2 = y2.__e),
			y2.ref &&
				h2.ref != y2.ref &&
				(h2.ref && q(h2.ref, null, y2), s2.push(y2.ref, y2.__c || d2, y2)),
			null == w2 && null != d2 && (w2 = d2),
			4 & y2.__u || h2.__k === y2.__k
				? (f2 = A(y2, f2, n2))
				: "function" == typeof y2.type && void 0 !== g2
					? (f2 = g2)
					: d2 && (f2 = d2.nextSibling),
			(y2.__u &= -7));
	return ((t2.__e = w2), f2);
});
/** @line 1 */
(function ue(_, e, n, o, l, t, u, s, p, i, f) {
	var r,
		v,
		c,
		m,
		g,
		y,
		a = (o && o.__k) || re,
		h = e.length;
	for (p = ge(n, e, a, p, h), r = 0; r < h; r++)
		(c = n.__k[r]) != null &&
			((v = c.__i === -1 ? D : a[c.__i] || D),
			(c.__i = r),
			(y = z(_, c, v, l, t, u, s, p, i, f)),
			(m = c.__e),
			c.ref && v.ref != c.ref && (v.ref && q(v.ref, null, c), f.push(c.ref, c.__c || m, c)),
			g == null && m != null && (g = m),
			4 & c.__u || v.__k === c.__k
				? (p = ie(c, p, _))
				: typeof c.type == "function" && y !== void 0
					? (p = y)
					: m && (p = m.nextSibling),
			(c.__u &= -7));
	return ((n.__e = g), p);
});
/** @line 1 */
(function M(e, t, _, l, o, r, u, i, s, c, f) {
	var p,
		a,
		h,
		d,
		v,
		g,
		k = (l && l.__k) || m,
		x = t.length;
	for (
		s = (function (e, t, _, l, o) {
			var r,
				u,
				i,
				s,
				c,
				f = _.length,
				p = f,
				a = 0;
			for (e.__k = Array(o), r = 0; r < o; r++)
				null != (u = t[r]) && "boolean" != typeof u && "function" != typeof u
					? ((s = r + a),
						((u = e.__k[r] =
							"string" == typeof u ||
							"number" == typeof u ||
							"bigint" == typeof u ||
							u.constructor == String
								? C(null, u, null, null, null)
								: b(u)
									? C(S, { children: u }, null, null, null)
									: void 0 === u.constructor && u.__b > 0
										? C(u.type, u.props, u.key, u.ref ? u.ref : null, u.__v)
										: u).__ = e),
						(u.__b = e.__b + 1),
						(i = null),
						-1 !==
							(c = u.__i =
								(function (e, n, t, _) {
									var l,
										o,
										r = e.key,
										u = e.type,
										i = n[t];
									if (
										(null === i && null == e.key) ||
										(i && r == i.key && u === i.type && 0 == (2 & i.__u))
									)
										return t;
									if (_ > +(null != i && 0 == (2 & i.__u)))
										for (l = t - 1, o = t + 1; l >= 0 || o < n.length;) {
											if (l >= 0) {
												if ((i = n[l]) && 0 == (2 & i.__u) && r == i.key && u === i.type) return l;
												l--;
											}
											if (o < n.length) {
												if ((i = n[o]) && 0 == (2 & i.__u) && r == i.key && u === i.type) return o;
												o++;
											}
										}
									return -1;
								})(u, _, s, p)) && (p--, (i = _[c]) && (i.__u |= 2)),
						null == i || null === i.__v
							? (-1 == c && (o > f ? a-- : o < f && a++),
								"function" != typeof u.type && (u.__u |= 4))
							: c != s && (c == s - 1 ? a-- : c == s + 1 ? a++ : (c > s ? a-- : a++, (u.__u |= 4))))
					: (e.__k[r] = null);
			if (p)
				for (r = 0; r < f; r++)
					null != (i = _[r]) &&
						0 == (2 & i.__u) &&
						(i.__e == l && (l = T(i)),
						(function e(t, _, l) {
							var o, r;
							if (
								(n.unmount && n.unmount(t),
								(o = t.ref) && ((o.current && o.current !== t.__e) || R(o, null, _)),
								null != (o = t.__c))
							) {
								if (o.componentWillUnmount)
									try {
										o.componentWillUnmount();
									} catch (e) {
										n.__e(e, _);
									}
								o.base = o.__P = null;
							}
							if ((o = t.__k))
								for (r = 0; r < o.length; r++) o[r] && e(o[r], _, l || "function" != typeof t.type);
							(l || w(t.__e), (t.__c = t.__ = t.__e = void 0));
						})(i, i));
			return l;
		})(_, t, k, s, x),
			p = 0;
		p < x;
		p++
	)
		null != (h = _.__k[p]) &&
			((a = -1 === h.__i ? y : k[h.__i] || y),
			(h.__i = p),
			(g = A(e, h, a, o, r, u, i, s, c, f)),
			(d = h.__e),
			h.ref && a.ref != h.ref && (a.ref && R(a.ref, null, h), f.push(h.ref, h.__c || d, h)),
			null == v && null != d && (v = d),
			4 & h.__u || a.__k === h.__k
				? (s = (function e(n, t, _) {
						var l, o;
						if ("function" == typeof n.type) {
							for (l = n.__k, o = 0; l && o < l.length; o++)
								l[o] && ((l[o].__ = n), (t = e(l[o], t, _)));
							return t;
						}
						n.__e != t &&
							(t && n.type && !_.contains(t) && (t = T(n)),
							_.insertBefore(n.__e, t || null),
							(t = n.__e));
						do t = t && t.nextSibling;
						while (null != t && 8 == t.nodeType);
						return t;
					})(h, s, e))
				: "function" == typeof h.type && void 0 !== g
					? (s = g)
					: d && (s = d.nextSibling),
			(h.__u &= -7));
	return ((_.__e = v), s);
});
/** @line 1 */
(function J(l2, t2, u2) {
	var i2,
		r2,
		o2,
		e2,
		f2 = w({}, l2.props);
	for (o2 in (l2.type && l2.type.defaultProps && (e2 = l2.type.defaultProps), t2))
		"key" == o2
			? (i2 = t2[o2])
			: "ref" == o2
				? (r2 = t2[o2])
				: (f2[o2] = void 0 === t2[o2] && void 0 !== e2 ? e2[o2] : t2[o2]);
	return (
		arguments.length > 2 && (f2.children = arguments.length > 3 ? n.call(arguments, 2) : u2),
		m(l2.type, f2, i2 || l2.key, r2 || l2.ref, null)
	);
});
/** @line 1 */
(function xe(_, e, n) {
	var o,
		l,
		t,
		u,
		s = k({}, _.props);
	for (t in (_.type && _.type.defaultProps && (u = _.type.defaultProps), e))
		t == "key"
			? (o = e[t])
			: t == "ref"
				? (l = e[t])
				: (s[t] = e[t] === void 0 && u !== void 0 ? u[t] : e[t]);
	return (
		arguments.length > 2 && (s.children = arguments.length > 3 ? L.call(arguments, 2) : n),
		E(_.type, s, o || _.key, l || _.ref, null)
	);
});
/** @line 1 */
(function K(n2) {
	function l2(n3) {
		var t2, u2;
		return (
			this.getChildContext ||
				((t2 = /* @__PURE__ */ new Set()),
				((u2 = {})[l2.__c] = this),
				(this.getChildContext = function () {
					return u2;
				}),
				(this.componentWillUnmount = function () {
					t2 = null;
				}),
				(this.shouldComponentUpdate = function (n4) {
					this.props.value !== n4.value &&
						t2.forEach(function (n5) {
							((n5.__e = true), M(n5));
						});
				}),
				(this.sub = function (n4) {
					t2.add(n4);
					var l3 = n4.componentWillUnmount;
					n4.componentWillUnmount = function () {
						(t2 && t2.delete(n4), l3 && l3.call(n4));
					};
				})),
			n3.children
		);
	}
	return (
		(l2.__c = "__cC" + h++),
		(l2.__ = n2),
		(l2.Provider =
			l2.__l =
			(l2.Consumer = function (n3, l3) {
				return n3.children(l3);
			}).contextType =
				l2),
		l2
	);
});
/** @line 1 */
(function Ce(_) {
	function e(n) {
		var o, l;
		return (
			this.getChildContext ||
				((o = new Set()),
				((l = {})[e.__c] = this),
				(this.getChildContext = function () {
					return l;
				}),
				(this.componentWillUnmount = function () {
					o = null;
				}),
				(this.shouldComponentUpdate = function (t) {
					this.props.value !== t.value &&
						o.forEach(function (u) {
							((u.__e = !0), B(u));
						});
				}),
				(this.sub = function (t) {
					o.add(t);
					var u = t.componentWillUnmount;
					t.componentWillUnmount = function () {
						(o && o.delete(t), u && u.call(t));
					};
				})),
			n.children
		);
	}
	return (
		(e.__c = "__cC" + te++),
		(e.__ = _),
		(e.Provider =
			e.__l =
			(e.Consumer = function (n, o) {
				return n.children(o);
			}).contextType =
				e),
		e
	);
});
/** @line 1 */
(function l2(n3) {
	var t2, u2;
	return (
		this.getChildContext ||
			((t2 = /* @__PURE__ */ new Set()),
			((u2 = {})[l2.__c] = this),
			(this.getChildContext = function () {
				return u2;
			}),
			(this.componentWillUnmount = function () {
				t2 = null;
			}),
			(this.shouldComponentUpdate = function (n4) {
				this.props.value !== n4.value &&
					t2.forEach(function (n5) {
						((n5.__e = true), M(n5));
					});
			}),
			(this.sub = function (n4) {
				t2.add(n4);
				var l3 = n4.componentWillUnmount;
				n4.componentWillUnmount = function () {
					(t2 && t2.delete(n4), l3 && l3.call(n4));
				};
			})),
		n3.children
	);
});
/** @line 1 */
(function e(n) {
	var o, l;
	return (
		this.getChildContext ||
			((o = new Set()),
			((l = {})[e.__c] = this),
			(this.getChildContext = function () {
				return l;
			}),
			(this.componentWillUnmount = function () {
				o = null;
			}),
			(this.shouldComponentUpdate = function (t) {
				this.props.value !== t.value &&
					o.forEach(function (u) {
						((u.__e = !0), B(u));
					});
			}),
			(this.sub = function (t) {
				o.add(t);
				var u = t.componentWillUnmount;
				t.componentWillUnmount = function () {
					(o && o.delete(t), u && u.call(t));
				};
			})),
		n.children
	);
});
/** @line 1 */
(function (n4) {
	this.props.value !== n4.value &&
		t2.forEach(function (n5) {
			((n5.__e = true), M(n5));
		});
});
/** @line 1 */
(function (t) {
	this.props.value !== t.value &&
		o.forEach(function (u) {
			((u.__e = !0), B(u));
		});
});
/** @line 1 */
(function (n4) {
	t2.add(n4);
	var l3 = n4.componentWillUnmount;
	n4.componentWillUnmount = function () {
		(t2 && t2.delete(n4), l3 && l3.call(n4));
	};
});
/** @line 1 */
(function L(n2, l2, t2, u2) {
	var i2,
		r2,
		o2 = n2.key,
		e2 = n2.type,
		f2 = l2[t2];
	if (
		(null === f2 && null == n2.key) ||
		(f2 && o2 == f2.key && e2 === f2.type && 0 == (2 & f2.__u))
	)
		return t2;
	if (u2 > (null != f2 && 0 == (2 & f2.__u) ? 1 : 0))
		for (i2 = t2 - 1, r2 = t2 + 1; i2 >= 0 || r2 < l2.length;) {
			if (i2 >= 0) {
				if ((f2 = l2[i2]) && 0 == (2 & f2.__u) && o2 == f2.key && e2 === f2.type) return i2;
				i2--;
			}
			if (r2 < l2.length) {
				if ((f2 = l2[r2]) && 0 == (2 & f2.__u) && o2 == f2.key && e2 === f2.type) return r2;
				r2++;
			}
		}
	return -1;
});
/** @line 1 */
(function be(_, e, n, o) {
	var l,
		t,
		u = _.key,
		s = _.type,
		p = e[n];
	if ((p === null && _.key == null) || (p && u == p.key && s === p.type && (2 & p.__u) == 0))
		return n;
	if (o > (p != null && (2 & p.__u) == 0 ? 1 : 0))
		for (l = n - 1, t = n + 1; l >= 0 || t < e.length;) {
			if (l >= 0) {
				if ((p = e[l]) && (2 & p.__u) == 0 && u == p.key && s === p.type) return l;
				l--;
			}
			if (t < e.length) {
				if ((p = e[t]) && (2 & p.__u) == 0 && u == p.key && s === p.type) return t;
				t++;
			}
		}
	return -1;
});
/** @line 1 */
(function M(n2) {
	((!n2.__d && (n2.__d = true) && i.push(n2) && !$.__r++) || r !== l.debounceRendering) &&
		((r = l.debounceRendering) || o)($);
});
/** @line 1 */
(function B(_) {
	((!_.__d && (_.__d = !0) && x.push(_) && !I.__r++) || K !== d.debounceRendering) &&
		((K = d.debounceRendering) || ee)(I);
});
/** @line 1 */
(function pe(_) {
	return typeof _ != "object" || _ == null ? _ : W(_) ? _.map(pe) : k({}, _);
});
/** @line 1 */
(function O(n2, t2, u2, i2, r2, o2, e2, f2, c2, s2) {
	var a2,
		h2,
		p2,
		v2,
		y2,
		_2,
		m2,
		b2,
		S2,
		C2,
		M2,
		$2,
		P2,
		A2,
		H2,
		L2,
		T2,
		j2 = t2.type;
	if (void 0 !== t2.constructor) return null;
	(128 & u2.__u && ((c2 = !!(32 & u2.__u)), (o2 = [(f2 = t2.__e = u2.__e)])),
		(a2 = l.__b) && a2(t2));
	n: if ("function" == typeof j2)
		try {
			if (
				((b2 = t2.props),
				(S2 = "prototype" in j2 && j2.prototype.render),
				(C2 = (a2 = j2.contextType) && i2[a2.__c]),
				(M2 = a2 ? (C2 ? C2.props.value : a2.__) : i2),
				u2.__c
					? (m2 = (h2 = t2.__c = u2.__c).__ = h2.__E)
					: (S2
							? (t2.__c = h2 = new j2(b2, M2))
							: ((t2.__c = h2 = new x(b2, M2)), (h2.constructor = j2), (h2.render = D)),
						C2 && C2.sub(h2),
						(h2.props = b2),
						h2.state || (h2.state = {}),
						(h2.context = M2),
						(h2.__n = i2),
						(p2 = h2.__d = true),
						(h2.__h = []),
						(h2._sb = [])),
				S2 && null == h2.__s && (h2.__s = h2.state),
				S2 &&
					null != j2.getDerivedStateFromProps &&
					(h2.__s == h2.state && (h2.__s = w({}, h2.__s)),
					w(h2.__s, j2.getDerivedStateFromProps(b2, h2.__s))),
				(v2 = h2.props),
				(y2 = h2.state),
				(h2.__v = t2),
				p2)
			)
				(S2 &&
					null == j2.getDerivedStateFromProps &&
					null != h2.componentWillMount &&
					h2.componentWillMount(),
					S2 && null != h2.componentDidMount && h2.__h.push(h2.componentDidMount));
			else {
				if (
					(S2 &&
						null == j2.getDerivedStateFromProps &&
						b2 !== v2 &&
						null != h2.componentWillReceiveProps &&
						h2.componentWillReceiveProps(b2, M2),
					!h2.__e &&
						((null != h2.shouldComponentUpdate &&
							false === h2.shouldComponentUpdate(b2, h2.__s, M2)) ||
							t2.__v == u2.__v))
				) {
					for (
						t2.__v != u2.__v && ((h2.props = b2), (h2.state = h2.__s), (h2.__d = false)),
							t2.__e = u2.__e,
							t2.__k = u2.__k,
							t2.__k.some(function (n3) {
								n3 && (n3.__ = t2);
							}),
							$2 = 0;
						$2 < h2._sb.length;
						$2++
					)
						h2.__h.push(h2._sb[$2]);
					((h2._sb = []), h2.__h.length && e2.push(h2));
					break n;
				}
				(null != h2.componentWillUpdate && h2.componentWillUpdate(b2, h2.__s, M2),
					S2 &&
						null != h2.componentDidUpdate &&
						h2.__h.push(function () {
							h2.componentDidUpdate(v2, y2, _2);
						}));
			}
			if (
				((h2.context = M2),
				(h2.props = b2),
				(h2.__P = n2),
				(h2.__e = false),
				(P2 = l.__r),
				(A2 = 0),
				S2)
			) {
				for (
					h2.state = h2.__s,
						h2.__d = false,
						P2 && P2(t2),
						a2 = h2.render(h2.props, h2.state, h2.context),
						H2 = 0;
					H2 < h2._sb.length;
					H2++
				)
					h2.__h.push(h2._sb[H2]);
				h2._sb = [];
			} else
				do {
					((h2.__d = false),
						P2 && P2(t2),
						(a2 = h2.render(h2.props, h2.state, h2.context)),
						(h2.state = h2.__s));
				} while (h2.__d && ++A2 < 25);
			((h2.state = h2.__s),
				null != h2.getChildContext && (i2 = w(w({}, i2), h2.getChildContext())),
				S2 &&
					!p2 &&
					null != h2.getSnapshotBeforeUpdate &&
					(_2 = h2.getSnapshotBeforeUpdate(v2, y2)),
				(L2 = a2),
				null != a2 && a2.type === k && null == a2.key && (L2 = N(a2.props.children)),
				(f2 = I(n2, d(L2) ? L2 : [L2], t2, u2, i2, r2, o2, e2, f2, c2, s2)),
				(h2.base = t2.__e),
				(t2.__u &= -161),
				h2.__h.length && e2.push(h2),
				m2 && (h2.__E = h2.__ = null));
		} catch (n3) {
			if (((t2.__v = null), c2 || null != o2))
				if (n3.then) {
					for (t2.__u |= c2 ? 160 : 128; f2 && 8 == f2.nodeType && f2.nextSibling;)
						f2 = f2.nextSibling;
					((o2[o2.indexOf(f2)] = null), (t2.__e = f2));
				} else for (T2 = o2.length; T2--;) g(o2[T2]);
			else ((t2.__e = u2.__e), (t2.__k = u2.__k));
			l.__e(n3, t2, u2);
		}
	else
		null == o2 && t2.__v == u2.__v
			? ((t2.__k = u2.__k), (t2.__e = u2.__e))
			: (f2 = t2.__e = V(u2.__e, t2, u2, i2, r2, o2, e2, c2, s2));
	return ((a2 = l.diffed) && a2(t2), 128 & t2.__u ? void 0 : f2);
});
/** @line 1 */
(function z(_, e, n, o, l, t, u, s, p, i) {
	var f,
		r,
		v,
		c,
		m,
		g,
		y,
		a,
		h,
		P,
		w,
		F,
		S,
		J,
		N,
		T,
		R,
		b = e.type;
	if (e.constructor !== void 0) return null;
	(128 & n.__u && ((p = !!(32 & n.__u)), (t = [(s = e.__e = n.__e)])), (f = d.__b) && f(e));
	e: if (typeof b == "function")
		try {
			if (
				((a = e.props),
				(h = "prototype" in b && b.prototype.render),
				(P = (f = b.contextType) && o[f.__c]),
				(w = f ? (P ? P.props.value : f.__) : o),
				n.__c
					? (y = (r = e.__c = n.__c).__ = r.__E)
					: (h
							? (e.__c = r = new b(a, w))
							: ((e.__c = r = new M(a, w)), (r.constructor = b), (r.render = we)),
						P && P.sub(r),
						(r.props = a),
						r.state || (r.state = {}),
						(r.context = w),
						(r.__n = o),
						(v = r.__d = !0),
						(r.__h = []),
						(r._sb = [])),
				h && r.__s == null && (r.__s = r.state),
				h &&
					b.getDerivedStateFromProps != null &&
					(r.__s == r.state && (r.__s = k({}, r.__s)),
					k(r.__s, b.getDerivedStateFromProps(a, r.__s))),
				(c = r.props),
				(m = r.state),
				(r.__v = e),
				v)
			)
				(h &&
					b.getDerivedStateFromProps == null &&
					r.componentWillMount != null &&
					r.componentWillMount(),
					h && r.componentDidMount != null && r.__h.push(r.componentDidMount));
			else {
				if (
					(h &&
						b.getDerivedStateFromProps == null &&
						a !== c &&
						r.componentWillReceiveProps != null &&
						r.componentWillReceiveProps(a, w),
					!r.__e &&
						((r.shouldComponentUpdate != null && r.shouldComponentUpdate(a, r.__s, w) === !1) ||
							e.__v == n.__v))
				) {
					for (
						e.__v != n.__v && ((r.props = a), (r.state = r.__s), (r.__d = !1)),
							e.__e = n.__e,
							e.__k = n.__k,
							e.__k.some(function (U) {
								U && (U.__ = e);
							}),
							F = 0;
						F < r._sb.length;
						F++
					)
						r.__h.push(r._sb[F]);
					((r._sb = []), r.__h.length && u.push(r));
					break e;
				}
				(r.componentWillUpdate != null && r.componentWillUpdate(a, r.__s, w),
					h &&
						r.componentDidUpdate != null &&
						r.__h.push(function () {
							r.componentDidUpdate(c, m, g);
						}));
			}
			if (((r.context = w), (r.props = a), (r.__P = _), (r.__e = !1), (S = d.__r), (J = 0), h)) {
				for (
					r.state = r.__s, r.__d = !1, S && S(e), f = r.render(r.props, r.state, r.context), N = 0;
					N < r._sb.length;
					N++
				)
					r.__h.push(r._sb[N]);
				r._sb = [];
			} else
				do
					((r.__d = !1), S && S(e), (f = r.render(r.props, r.state, r.context)), (r.state = r.__s));
				while (r.__d && ++J < 25);
			((r.state = r.__s),
				r.getChildContext != null && (o = k(k({}, o), r.getChildContext())),
				h && !v && r.getSnapshotBeforeUpdate != null && (g = r.getSnapshotBeforeUpdate(c, m)),
				(T = f),
				f != null && f.type === A && f.key == null && (T = pe(f.props.children)),
				(s = ue(_, W(T) ? T : [T], e, n, o, l, t, u, s, p, i)),
				(r.base = e.__e),
				(e.__u &= -161),
				r.__h.length && u.push(r),
				y && (r.__E = r.__ = null));
		} catch (U) {
			if (((e.__v = null), p || t != null))
				if (U.then) {
					for (e.__u |= p ? 160 : 128; s && s.nodeType == 8 && s.nextSibling;) s = s.nextSibling;
					((t[t.indexOf(s)] = null), (e.__e = s));
				} else for (R = t.length; R--;) V(t[R]);
			else ((e.__e = n.__e), (e.__k = n.__k));
			d.__e(U, e, n);
		}
	else
		t == null && e.__v == n.__v
			? ((e.__k = n.__k), (e.__e = n.__e))
			: (s = e.__e = ke(n.__e, e, n, o, l, t, u, p, i));
	return ((f = d.diffed) && f(e), 128 & e.__u ? void 0 : s);
});
/** @line 1 */
(function A(t, _, l, o, r, u, i, s, c, f) {
	var p,
		a,
		h,
		d,
		v,
		m,
		g,
		x,
		C,
		P,
		E,
		D,
		W,
		F,
		A,
		N,
		R,
		I = _.type;
	if (void 0 !== _.constructor) return null;
	(128 & l.__u && ((c = !!(32 & l.__u)), (u = [(s = _.__e = l.__e)])), (p = n.__b) && p(_));
	e: if ("function" == typeof I)
		try {
			if (
				((x = _.props),
				(C = "prototype" in I && I.prototype.render),
				(P = (p = I.contextType) && o[p.__c]),
				(E = p ? (P ? P.props.value : p.__) : o),
				l.__c
					? (g = (a = _.__c = l.__c).__ = a.__E)
					: (C
							? (_.__c = a = new I(x, E))
							: ((_.__c = a = new U(x, E)), (a.constructor = I), (a.render = H)),
						P && P.sub(a),
						(a.props = x),
						a.state || (a.state = {}),
						(a.context = E),
						(a.__n = o),
						(h = a.__d = !0),
						(a.__h = []),
						(a._sb = [])),
				C && null == a.__s && (a.__s = a.state),
				C &&
					null != I.getDerivedStateFromProps &&
					(a.__s == a.state && (a.__s = k({}, a.__s)),
					k(a.__s, I.getDerivedStateFromProps(x, a.__s))),
				(d = a.props),
				(v = a.state),
				(a.__v = _),
				h)
			)
				(C &&
					null == I.getDerivedStateFromProps &&
					null != a.componentWillMount &&
					a.componentWillMount(),
					C && null != a.componentDidMount && a.__h.push(a.componentDidMount));
			else {
				if (
					(C &&
						null == I.getDerivedStateFromProps &&
						x !== d &&
						null != a.componentWillReceiveProps &&
						a.componentWillReceiveProps(x, E),
					!a.__e &&
						((null != a.shouldComponentUpdate && !1 === a.shouldComponentUpdate(x, a.__s, E)) ||
							_.__v == l.__v))
				) {
					for (
						_.__v != l.__v && ((a.props = x), (a.state = a.__s), (a.__d = !1)),
							_.__e = l.__e,
							_.__k = l.__k,
							_.__k.some(function (e) {
								e && (e.__ = _);
							}),
							D = 0;
						D < a._sb.length;
						D++
					)
						a.__h.push(a._sb[D]);
					((a._sb = []), a.__h.length && i.push(a));
					break e;
				}
				(null != a.componentWillUpdate && a.componentWillUpdate(x, a.__s, E),
					C &&
						null != a.componentDidUpdate &&
						a.__h.push(function () {
							a.componentDidUpdate(d, v, m);
						}));
			}
			if (((a.context = E), (a.props = x), (a.__P = t), (a.__e = !1), (W = n.__r), (F = 0), C)) {
				for (
					a.state = a.__s, a.__d = !1, W && W(_), p = a.render(a.props, a.state, a.context), A = 0;
					A < a._sb.length;
					A++
				)
					a.__h.push(a._sb[A]);
				a._sb = [];
			} else
				do
					((a.__d = !1), W && W(_), (p = a.render(a.props, a.state, a.context)), (a.state = a.__s));
				while (a.__d && ++F < 25);
			((a.state = a.__s),
				null != a.getChildContext && (o = k(k({}, o), a.getChildContext())),
				C && !h && null != a.getSnapshotBeforeUpdate && (m = a.getSnapshotBeforeUpdate(d, v)),
				(N = p),
				null != p &&
					p.type === S &&
					null == p.key &&
					(N = (function e(n) {
						return "object" != typeof n || null == n ? n : b(n) ? n.map(e) : k({}, n);
					})(p.props.children)),
				(s = M(t, b(N) ? N : [N], _, l, o, r, u, i, s, c, f)),
				(a.base = _.__e),
				(_.__u &= -161),
				a.__h.length && i.push(a),
				g && (a.__E = a.__ = null));
		} catch (e) {
			if (((_.__v = null), c || null != u))
				if (e.then) {
					for (_.__u |= c ? 160 : 128; s && 8 == s.nodeType && s.nextSibling;) s = s.nextSibling;
					((u[u.indexOf(s)] = null), (_.__e = s));
				} else for (R = u.length; R--;) w(u[R]);
			else ((_.__e = l.__e), (_.__k = l.__k));
			n.__e(e, _, l);
		}
	else
		null == u && _.__v == l.__v
			? ((_.__k = l.__k), (_.__e = l.__e))
			: (s = _.__e =
					(function (t, _, l, o, r, u, i, s, c) {
						var f,
							p,
							a,
							h,
							d,
							v,
							m,
							g = l.props,
							k = _.props,
							x = _.type;
						if (
							("svg" == x
								? (r = "http://www.w3.org/2000/svg")
								: "math" == x
									? (r = "http://www.w3.org/1998/Math/MathML")
									: r || (r = "http://www.w3.org/1999/xhtml"),
							null != u)
						) {
							for (f = 0; f < u.length; f++)
								if (
									(d = u[f]) &&
									"setAttribute" in d == !!x &&
									(x ? d.localName == x : 3 == d.nodeType)
								) {
									((t = d), (u[f] = null));
									break;
								}
						}
						if (null == t) {
							if (null == x) return document.createTextNode(k);
							((t = document.createElementNS(r, x, k.is && k)),
								s && (n.__m && n.__m(_, u), (s = !1)),
								(u = null));
						}
						if (null === x) g === k || (s && t.data === k) || (t.data = k);
						else {
							if (((u = u && e.call(t.childNodes)), (g = l.props || y), !s && null != u))
								for (g = {}, f = 0; f < t.attributes.length; f++)
									g[(d = t.attributes[f]).name] = d.value;
							for (f in g)
								if (((d = g[f]), "children" == f));
								else if ("dangerouslySetInnerHTML" == f) a = d;
								else if (!(f in k)) {
									if (
										("value" == f && "defaultValue" in k) ||
										("checked" == f && "defaultChecked" in k)
									)
										continue;
									L(t, f, null, d, r);
								}
							for (f in k)
								((d = k[f]),
									"children" == f
										? (h = d)
										: "dangerouslySetInnerHTML" == f
											? (p = d)
											: "value" == f
												? (v = d)
												: "checked" == f
													? (m = d)
													: (s && "function" != typeof d) || g[f] === d || L(t, f, d, g[f], r));
							if (p)
								(s ||
									(a && (p.__html === a.__html || p.__html === t.innerHTML)) ||
									(t.innerHTML = p.__html),
									(_.__k = []));
							else if (
								(a && (t.innerHTML = ""),
								M(
									"template" === _.type ? t.content : t,
									b(h) ? h : [h],
									_,
									l,
									o,
									"foreignObject" == x ? "http://www.w3.org/1999/xhtml" : r,
									u,
									i,
									u ? u[0] : l.__k && T(l, 0),
									s,
									c,
								),
								null != u)
							)
								for (f = u.length; f--;) w(u[f]);
							s ||
								((f = "value"),
								"progress" == x && null == v
									? t.removeAttribute("value")
									: void 0 === v ||
										(v === t[f] && ("progress" != x || v) && ("option" != x || v === g[f])) ||
										L(t, f, v, g[f], r),
								(f = "checked"),
								void 0 !== m && m !== t[f] && L(t, f, m, g[f], r));
						}
						return t;
					})(l.__e, _, l, o, r, u, i, c, f));
	return ((p = n.diffed) && p(_), 128 & _.__u ? void 0 : s);
});
/** @line 1 */
(function P(n2, l2, t2, u2, i2) {
	var r2,
		o2,
		e2,
		f2,
		c2,
		s2 = t2.length,
		a2 = s2,
		h2 = 0;
	for (n2.__k = new Array(i2), r2 = 0; r2 < i2; r2++)
		null != (o2 = l2[r2]) && "boolean" != typeof o2 && "function" != typeof o2
			? ((f2 = r2 + h2),
				((o2 = n2.__k[r2] =
					"string" == typeof o2 ||
					"number" == typeof o2 ||
					"bigint" == typeof o2 ||
					o2.constructor == String
						? m(null, o2, null, null, null)
						: d(o2)
							? m(k, { children: o2 }, null, null, null)
							: void 0 === o2.constructor && o2.__b > 0
								? m(o2.type, o2.props, o2.key, o2.ref ? o2.ref : null, o2.__v)
								: o2).__ = n2),
				(o2.__b = n2.__b + 1),
				(e2 = null),
				-1 !== (c2 = o2.__i = L(o2, t2, f2, a2)) && (a2--, (e2 = t2[c2]) && (e2.__u |= 2)),
				null == e2 || null === e2.__v
					? (-1 == c2 && (i2 > s2 ? h2-- : i2 < s2 && h2++),
						"function" != typeof o2.type && (o2.__u |= 4))
					: c2 != f2 &&
						(c2 == f2 - 1 ? h2-- : c2 == f2 + 1 ? h2++ : (c2 > f2 ? h2-- : h2++, (o2.__u |= 4))))
			: (n2.__k[r2] = null);
	if (a2)
		for (r2 = 0; r2 < s2; r2++)
			null != (e2 = t2[r2]) && 0 == (2 & e2.__u) && (e2.__e == u2 && (u2 = S(e2)), B(e2, e2));
	return u2;
});
/** @line 1 */
(function ge(_, e, n, o, l) {
	var t,
		u,
		s,
		p,
		i,
		f = n.length,
		r = f,
		v = 0;
	for (_.__k = new Array(l), t = 0; t < l; t++)
		(u = e[t]) != null && typeof u != "boolean" && typeof u != "function"
			? ((p = t + v),
				((u = _.__k[t] =
					typeof u == "string" ||
					typeof u == "number" ||
					typeof u == "bigint" ||
					u.constructor == String
						? E(null, u, null, null, null)
						: W(u)
							? E(A, { children: u }, null, null, null)
							: u.constructor === void 0 && u.__b > 0
								? E(u.type, u.props, u.key, u.ref ? u.ref : null, u.__v)
								: u).__ = _),
				(u.__b = _.__b + 1),
				(s = null),
				(i = u.__i = be(u, n, p, r)) !== -1 && (r--, (s = n[i]) && (s.__u |= 2)),
				s == null || s.__v === null
					? (i == -1 && (l > f ? v-- : l < f && v++), typeof u.type != "function" && (u.__u |= 4))
					: i != p && (i == p - 1 ? v-- : i == p + 1 ? v++ : (i > p ? v-- : v++, (u.__u |= 4))))
			: (_.__k[t] = null);
	if (r)
		for (t = 0; t < f; t++)
			(s = n[t]) != null && (2 & s.__u) == 0 && (s.__e == o && (o = C(s)), fe(s, s));
	return o;
});
/** @line 1 */
(function V(t2, u2, i2, r2, o2, e2, f2, c2, s2) {
	var a2,
		h2,
		v2,
		y2,
		w2,
		_2,
		m2,
		b2 = i2.props,
		k2 = u2.props,
		x2 = u2.type;
	if (
		("svg" == x2
			? (o2 = "http://www.w3.org/2000/svg")
			: "math" == x2
				? (o2 = "http://www.w3.org/1998/Math/MathML")
				: o2 || (o2 = "http://www.w3.org/1999/xhtml"),
		null != e2)
	) {
		for (a2 = 0; a2 < e2.length; a2++)
			if (
				(w2 = e2[a2]) &&
				"setAttribute" in w2 == !!x2 &&
				(x2 ? w2.localName == x2 : 3 == w2.nodeType)
			) {
				((t2 = w2), (e2[a2] = null));
				break;
			}
	}
	if (null == t2) {
		if (null == x2) return document.createTextNode(k2);
		((t2 = document.createElementNS(o2, x2, k2.is && k2)),
			c2 && (l.__m && l.__m(u2, e2), (c2 = false)),
			(e2 = null));
	}
	if (null === x2) b2 === k2 || (c2 && t2.data === k2) || (t2.data = k2);
	else {
		if (((e2 = e2 && n.call(t2.childNodes)), (b2 = i2.props || p), !c2 && null != e2))
			for (b2 = {}, a2 = 0; a2 < t2.attributes.length; a2++)
				b2[(w2 = t2.attributes[a2]).name] = w2.value;
		for (a2 in b2)
			if (((w2 = b2[a2]), "children" == a2));
			else if ("dangerouslySetInnerHTML" == a2) v2 = w2;
			else if (!(a2 in k2)) {
				if (("value" == a2 && "defaultValue" in k2) || ("checked" == a2 && "defaultChecked" in k2))
					continue;
				j(t2, a2, null, w2, o2);
			}
		for (a2 in k2)
			((w2 = k2[a2]),
				"children" == a2
					? (y2 = w2)
					: "dangerouslySetInnerHTML" == a2
						? (h2 = w2)
						: "value" == a2
							? (_2 = w2)
							: "checked" == a2
								? (m2 = w2)
								: (c2 && "function" != typeof w2) || b2[a2] === w2 || j(t2, a2, w2, b2[a2], o2));
		if (h2)
			(c2 ||
				(v2 && (h2.__html === v2.__html || h2.__html === t2.innerHTML)) ||
				(t2.innerHTML = h2.__html),
				(u2.__k = []));
		else if (
			(v2 && (t2.innerHTML = ""),
			I(
				"template" === u2.type ? t2.content : t2,
				d(y2) ? y2 : [y2],
				u2,
				i2,
				r2,
				"foreignObject" == x2 ? "http://www.w3.org/1999/xhtml" : o2,
				e2,
				f2,
				e2 ? e2[0] : i2.__k && S(i2, 0),
				c2,
				s2,
			),
			null != e2)
		)
			for (a2 = e2.length; a2--;) g(e2[a2]);
		c2 ||
			((a2 = "value"),
			"progress" == x2 && null == _2
				? t2.removeAttribute("value")
				: void 0 !== _2 &&
					(_2 !== t2[a2] || ("progress" == x2 && !_2) || ("option" == x2 && _2 !== b2[a2])) &&
					j(t2, a2, _2, b2[a2], o2),
			(a2 = "checked"),
			void 0 !== m2 && m2 !== t2[a2] && j(t2, a2, m2, b2[a2], o2));
	}
	return t2;
});
/** @line 1 */
(function ke(_, e, n, o, l, t, u, s, p) {
	var i,
		f,
		r,
		v,
		c,
		m,
		g,
		y = n.props,
		a = e.props,
		h = e.type;
	if (
		(h == "svg"
			? (l = "http://www.w3.org/2000/svg")
			: h == "math"
				? (l = "http://www.w3.org/1998/Math/MathML")
				: l || (l = "http://www.w3.org/1999/xhtml"),
		t != null)
	) {
		for (i = 0; i < t.length; i++)
			if ((c = t[i]) && "setAttribute" in c == !!h && (h ? c.localName == h : c.nodeType == 3)) {
				((_ = c), (t[i] = null));
				break;
			}
	}
	if (_ == null) {
		if (h == null) return document.createTextNode(a);
		((_ = document.createElementNS(l, h, a.is && a)),
			s && (d.__m && d.__m(e, t), (s = !1)),
			(t = null));
	}
	if (h === null) y === a || (s && _.data === a) || (_.data = a);
	else {
		if (((t = t && L.call(_.childNodes)), (y = n.props || D), !s && t != null))
			for (y = {}, i = 0; i < _.attributes.length; i++) y[(c = _.attributes[i]).name] = c.value;
		for (i in y)
			if (((c = y[i]), i != "children")) {
				if (i == "dangerouslySetInnerHTML") r = c;
				else if (!(i in a)) {
					if ((i == "value" && "defaultValue" in a) || (i == "checked" && "defaultChecked" in a))
						continue;
					H(_, i, null, c, l);
				}
			}
		for (i in a)
			((c = a[i]),
				i == "children"
					? (v = c)
					: i == "dangerouslySetInnerHTML"
						? (f = c)
						: i == "value"
							? (m = c)
							: i == "checked"
								? (g = c)
								: (s && typeof c != "function") || y[i] === c || H(_, i, c, y[i], l));
		if (f)
			(s || (r && (f.__html === r.__html || f.__html === _.innerHTML)) || (_.innerHTML = f.__html),
				(e.__k = []));
		else if (
			(r && (_.innerHTML = ""),
			ue(
				e.type === "template" ? _.content : _,
				W(v) ? v : [v],
				e,
				n,
				o,
				h == "foreignObject" ? "http://www.w3.org/1999/xhtml" : l,
				t,
				u,
				t ? t[0] : n.__k && C(n, 0),
				s,
				p,
			),
			t != null)
		)
			for (i = t.length; i--;) V(t[i]);
		s ||
			((i = "value"),
			h == "progress" && m == null
				? _.removeAttribute("value")
				: m !== void 0 &&
					(m !== _[i] || (h == "progress" && !m) || (h == "option" && m !== y[i])) &&
					H(_, i, m, y[i], l),
			(i = "checked"),
			g !== void 0 && g !== _[i] && H(_, i, g, y[i], l));
	}
	return _;
});
/** @line 1 */
(function j(n2, l2, t2, u2, i2) {
	var r2;
	n: if ("style" == l2)
		if ("string" == typeof t2) n2.style.cssText = t2;
		else {
			if (("string" == typeof u2 && (n2.style.cssText = u2 = ""), u2))
				for (l2 in u2) (t2 && l2 in t2) || T(n2.style, l2, "");
			if (t2) for (l2 in t2) (u2 && t2[l2] === u2[l2]) || T(n2.style, l2, t2[l2]);
		}
	else if ("o" == l2[0] && "n" == l2[1])
		((r2 = l2 != (l2 = l2.replace(f, "$1"))),
			(l2 =
				l2.toLowerCase() in n2 || "onFocusOut" == l2 || "onFocusIn" == l2
					? l2.toLowerCase().slice(2)
					: l2.slice(2)),
			n2.l || (n2.l = {}),
			(n2.l[l2 + r2] = t2),
			t2
				? u2
					? (t2.t = u2.t)
					: ((t2.t = c), n2.addEventListener(l2, r2 ? a : s, r2))
				: n2.removeEventListener(l2, r2 ? a : s, r2));
	else {
		if ("http://www.w3.org/2000/svg" == i2)
			l2 = l2.replace(/xlink(H|:h)/, "h").replace(/sName$/, "s");
		else if (
			"width" != l2 &&
			"height" != l2 &&
			"href" != l2 &&
			"list" != l2 &&
			"form" != l2 &&
			"tabIndex" != l2 &&
			"download" != l2 &&
			"rowSpan" != l2 &&
			"colSpan" != l2 &&
			"role" != l2 &&
			"popover" != l2 &&
			l2 in n2
		)
			try {
				n2[l2] = null == t2 ? "" : t2;
				break n;
			} catch (n3) {}
		"function" == typeof t2 ||
			(null == t2 || (false === t2 && "-" != l2[4])
				? n2.removeAttribute(l2)
				: n2.setAttribute(l2, "popover" == l2 && 1 == t2 ? "" : t2));
	}
});
/** @line 1 */
(function H(_, e, n, o, l) {
	var t;
	e: if (e == "style")
		if (typeof n == "string") _.style.cssText = n;
		else {
			if ((typeof o == "string" && (_.style.cssText = o = ""), o))
				for (e in o) (n && e in n) || Q(_.style, e, "");
			if (n) for (e in n) (o && n[e] === o[e]) || Q(_.style, e, n[e]);
		}
	else if (e[0] == "o" && e[1] == "n")
		((t = e != (e = e.replace(ne, "$1"))),
			(e =
				e.toLowerCase() in _ || e == "onFocusOut" || e == "onFocusIn"
					? e.toLowerCase().slice(2)
					: e.slice(2)),
			_.l || (_.l = {}),
			(_.l[e + t] = n),
			n
				? o
					? (n.t = o.t)
					: ((n.t = O), _.addEventListener(e, t ? j : $, t))
				: _.removeEventListener(e, t ? j : $, t));
	else {
		if (l == "http://www.w3.org/2000/svg") e = e.replace(/xlink(H|:h)/, "h").replace(/sName$/, "s");
		else if (
			e != "width" &&
			e != "height" &&
			e != "href" &&
			e != "list" &&
			e != "form" &&
			e != "tabIndex" &&
			e != "download" &&
			e != "rowSpan" &&
			e != "colSpan" &&
			e != "role" &&
			e != "popover" &&
			e in _
		)
			try {
				_[e] = n ?? "";
				break e;
			} catch {}
		typeof n == "function" ||
			(n == null || (n === !1 && e[4] != "-")
				? _.removeAttribute(e)
				: _.setAttribute(e, e == "popover" && n == 1 ? "" : n));
	}
});
/** @line 1 */
(function L(e, n, t, _, l) {
	var o;
	e: if ("style" == n)
		if ("string" == typeof t) e.style.cssText = t;
		else {
			if (("string" == typeof _ && (e.style.cssText = _ = ""), _))
				for (n in _) (t && n in t) || W(e.style, n, "");
			if (t) for (n in t) (_ && t[n] === _[n]) || W(e.style, n, t[n]);
		}
	else if ("o" == n[0] && "n" == n[1])
		((o = n != (n = n.replace(i, "$1"))),
			(n =
				n.toLowerCase() in e || "onFocusOut" == n || "onFocusIn" == n
					? n.toLowerCase().slice(2)
					: n.slice(2)),
			e.l || (e.l = {}),
			(e.l[n + o] = t),
			t
				? _
					? (t.t = _.t)
					: ((t.t = s), e.addEventListener(n, o ? f : c, o))
				: e.removeEventListener(n, o ? f : c, o));
	else {
		if ("http://www.w3.org/2000/svg" == l) n = n.replace(/xlink(H|:h)/, "h").replace(/sName$/, "s");
		else if (
			"width" != n &&
			"height" != n &&
			"href" != n &&
			"list" != n &&
			"form" != n &&
			"tabIndex" != n &&
			"download" != n &&
			"rowSpan" != n &&
			"colSpan" != n &&
			"role" != n &&
			"popover" != n &&
			n in e
		)
			try {
				e[n] = null == t ? "" : t;
				break e;
			} catch (e) {}
		"function" == typeof t ||
			(null == t || (!1 === t && "-" != n[4])
				? e.removeAttribute(n)
				: e.setAttribute(n, "popover" == n && 1 == t ? "" : t));
	}
});
/** @line 1 */
(function (n2, l2) {
	var t2;
	((t2 = null != this.__s && this.__s !== this.state ? this.__s : (this.__s = w({}, this.state))),
		"function" == typeof n2 && (n2 = n2(w({}, t2), this.props)),
		n2 && w(t2, n2),
		null != n2 && this.__v && (l2 && this._sb.push(l2), M(this)));
});
/** @line 1 */
(function (_, e) {
	var n;
	((n = this.__s != null && this.__s !== this.state ? this.__s : (this.__s = k({}, this.state))),
		typeof _ == "function" && (_ = _(k({}, n), this.props)),
		_ && k(n, _),
		_ != null && this.__v && (e && this._sb.push(e), B(this)));
});
/**
 * @package preact
 * @version 11.3.0
 * @source https://unpkg.com/preact@11.3.0/dist/preact.mjs
 * @license MIT
 */
/** @line 1 */
(function A(n2, t2, r2, i2) {
	var f2,
		u2 = n2.key,
		o2 = n2.type,
		e2 = t2[r2],
		l2 = e2 && !(2 & e2.__u);
	if ((null === e2 && null == u2) || (l2 && u2 == e2.key && o2 == e2.type)) return r2;
	if (i2 > (l2 ? 1 : 0)) {
		for (f2 = r2 - 1; f2 >= 0; f2--)
			if ((e2 = t2[f2]) && !(2 & e2.__u) && u2 == e2.key && o2 == e2.type) return f2;
		for (f2 = r2 + 1; f2 < t2.length; f2++)
			if ((e2 = t2[f2]) && !(2 & e2.__u) && u2 == e2.key && o2 == e2.type) return f2;
	}
	return -1;
});
/** @line 1 */
(function we(_, e, n, u) {
	var i,
		t = _.key,
		r = _.type,
		l = e[n],
		c = l && !(2 & l.__u);
	if ((l === null && t == null) || (c && t == l.key && r == l.type)) return n;
	if (u > (c ? 1 : 0)) {
		for (i = n - 1; i >= 0; i--)
			if ((l = e[i]) && !(2 & l.__u) && t == l.key && r == l.type) return i;
		for (i = n + 1; i < e.length; i++)
			if ((l = e[i]) && !(2 & l.__u) && t == l.key && r == l.type) return i;
	}
	return -1;
});
/** @line 1 */
(function B(t2, r2, i2) {
	for (var f2 = 0; f2 < i2.length;) E(i2[f2++], i2[f2++], i2[f2++]);
	(n.__c && n.__c(r2, t2),
		t2.some(function (r3) {
			try {
				((t2 = r3.__h),
					(r3.__h = []),
					t2.some(function (n2) {
						n2.call(r3);
					}));
			} catch (t3) {
				n.__e(t3, r3.__v);
			}
		}));
});
/** @line 1 */
(function C(t2) {
	((8 & t2.__g || ((t2.__g |= 8), i.push(t2), u++)) && f == n.debounceRendering) ||
		((f = n.debounceRendering) || queueMicrotask)(j);
});
/** @line 1 */
(function D(t2, r2, i2, f2, u2, o2, e2, l2, c2, a2) {
	var s2,
		h2,
		y2,
		w2,
		_2,
		k2,
		b2,
		m2,
		M2 = i2.props || p,
		$2 = r2.props,
		x2 = r2.type;
	if (
		("svg" == x2
			? (u2 = "http://www.w3.org/2000/svg")
			: "math" == x2
				? (u2 = "http://www.w3.org/1998/Math/MathML")
				: u2 || (u2 = "http://www.w3.org/1999/xhtml"),
		o2)
	) {
		for (s2 = 0; s2 < o2.length; s2++)
			if ((_2 = o2[s2]) && (x2 ? _2.localName == x2 : 3 == _2.nodeType)) {
				((t2 = _2), (o2[s2] = null));
				break;
			}
	}
	if (!t2) {
		if (((m2 = a2.ownerDocument || document), !x2)) return m2.createTextNode($2);
		((t2 = m2.createElementNS(u2, x2, $2.is ? $2 : a2)),
			l2 && (n.__m && n.__m(r2, o2), (l2 = false)),
			(o2 = null));
	}
	if (x2) {
		if (
			((a2 = ("template" == x2 && t2.content) || t2),
			(o2 = "textarea" == x2 && null != $2.defaultValue ? null : o2 && d.call(a2.childNodes)),
			!l2 && o2)
		)
			for (M2 = {}, s2 = 0; s2 < t2.attributes.length; s2++)
				M2[(_2 = t2.attributes[s2]).name] = _2.value;
		for (s2 in M2)
			((_2 = M2[s2]),
				"dangerouslySetInnerHTML" == s2
					? (y2 = _2)
					: "children" == s2 ||
						s2 in $2 ||
						("value" == s2 && "defaultValue" in $2) ||
						("checked" == s2 && "defaultChecked" in $2) ||
						P(t2, s2, null, _2, u2));
		for (s2 in $2)
			((_2 = $2[s2]),
				"children" == s2
					? (w2 = _2)
					: "dangerouslySetInnerHTML" == s2
						? (h2 = _2)
						: "value" == s2
							? (k2 = _2)
							: "checked" == s2
								? (b2 = _2)
								: (l2 && "function" != typeof _2) || M2[s2] === _2 || P(t2, s2, _2, M2[s2], u2));
		(h2
			? (l2 ||
					(y2 && (h2.__html == y2.__html || h2.__html == t2.innerHTML)) ||
					(t2.innerHTML = h2.__html),
				(r2.__k = []))
			: (y2 && (t2.textContent = ""),
				("foreignObject" == x2 || ("http://www.w3.org/1998/Math/MathML" == u2 && v.test(x2))) &&
					(u2 = "http://www.w3.org/1999/xhtml"),
				L(a2, w2, r2, i2, f2, u2, o2, e2, o2 ? o2[0] : i2.__k && S(i2, 0), l2, c2),
				o2 && o2.some(g)),
			(l2 && "textarea" != x2) ||
				((s2 = "value"),
				"progress" == x2 && null == k2
					? t2.removeAttribute(s2)
					: null == k2 || (k2 === t2[s2] && ("progress" != x2 || k2)) || P(t2, s2, k2, M2[s2], u2),
				(s2 = "checked"),
				null != b2 && b2 != t2[s2] && P(t2, s2, b2, M2[s2], u2)));
	} else M2 === $2 || (l2 && t2.data == $2) || (t2.data = $2);
	return t2;
});
/** @line 1 */
(function Ce(_, e, n, u, i, t, r, l, c, m) {
	var s,
		v,
		d,
		o,
		p,
		k,
		a,
		g,
		f = n.props || I,
		b = e.props,
		y = e.type;
	if (
		(y == "svg"
			? (i = "http://www.w3.org/2000/svg")
			: y == "math"
				? (i = "http://www.w3.org/1998/Math/MathML")
				: i || (i = "http://www.w3.org/1999/xhtml"),
		t)
	) {
		for (s = 0; s < t.length; s++)
			if ((p = t[s]) && (y ? p.localName == y : p.nodeType == 3)) {
				((_ = p), (t[s] = null));
				break;
			}
	}
	if (!_) {
		if (((g = m.ownerDocument || document), !y)) return g.createTextNode(b);
		((_ = g.createElementNS(i, y, b.is ? b : m)),
			l && (h.__m && h.__m(e, t), (l = !1)),
			(t = null));
	}
	if (y) {
		if (
			((m = (y == "template" && _.content) || _),
			(t = y == "textarea" && b.defaultValue != null ? null : t && j.call(m.childNodes)),
			!l && t)
		)
			for (f = {}, s = 0; s < _.attributes.length; s++) f[(p = _.attributes[s]).name] = p.value;
		for (s in f)
			((p = f[s]),
				s == "dangerouslySetInnerHTML"
					? (d = p)
					: s == "children" ||
						s in b ||
						(s == "value" && "defaultValue" in b) ||
						(s == "checked" && "defaultChecked" in b) ||
						L(_, s, null, p, i));
		for (s in b)
			((p = b[s]),
				s == "children"
					? (o = p)
					: s == "dangerouslySetInnerHTML"
						? (v = p)
						: s == "value"
							? (k = p)
							: s == "checked"
								? (a = p)
								: (l && typeof p != "function") || f[s] === p || L(_, s, p, f[s], i));
		(v
			? (l || (d && (v.__html == d.__html || v.__html == _.innerHTML)) || (_.innerHTML = v.__html),
				(e.__k = []))
			: (d && (_.textContent = ""),
				(y == "foreignObject" || (i == "http://www.w3.org/1998/Math/MathML" && ye.test(y))) &&
					(i = "http://www.w3.org/1999/xhtml"),
				se(m, o, e, n, u, i, t, r, t ? t[0] : n.__k && D(n, 0), l, c),
				t && t.some(U)),
			(l && y != "textarea") ||
				((s = "value"),
				y == "progress" && k == null
					? _.removeAttribute(s)
					: k == null || (k === _[s] && (y != "progress" || k)) || L(_, s, k, f[s], i),
				(s = "checked"),
				a != null && a != _[s] && L(_, s, a, f[s], i)));
	} else f === b || (l && _.data == b) || (_.data = b);
	return _;
});
/** @line 1 */
(function E(t2, r2, i2, f2) {
	try {
		"function" == typeof t2
			? r2
				? (r2.__x = t2(r2) || 1)
				: f2 &&
					(f2 = f2.__c || f2.__e) &&
					(r2 = f2.__x) &&
					((f2.__x = null), "function" == typeof r2 ? r2() : t2(null))
			: (t2.current = r2);
	} catch (t3) {
		n.__e(t3, i2);
	}
});
/** @line 1 */
(function K(_, e, n, u) {
	try {
		typeof _ == "function"
			? e
				? (e.__x = _(e) || 1)
				: u &&
					(u = u.__c || u.__e) &&
					(e = u.__x) &&
					((u.__x = null), typeof e == "function" ? e() : _(null))
			: (_.current = e);
	} catch (i) {
		h.__e(i, n);
	}
});
/** @line 1 */
(function F(t2, r2, i2) {
	var f2, u2, o2, e2;
	if (
		(n.unmount && n.unmount(t2),
		!(f2 = t2.ref) || (f2.current && f2.current != t2.__e) || E(f2, null, r2, t2),
		(f2 = t2.__c))
	) {
		if (f2.componentWillUnmount)
			try {
				f2.componentWillUnmount();
			} catch (t3) {
				n.__e(t3, r2);
			}
		f2.__P = f2.__n = null;
	}
	if ((f2 = t2.__k))
		for (e2 = 0; e2 < f2.length; e2++)
			f2[e2] && F(f2[e2], r2, "function" != typeof t2.type || (i2 && !t2.props.__P));
	(i2 ||
		((f2 = t2.__c) &&
			(f2 = f2.__z) &&
			(u2 = V(f2, (o2 = []))) &&
			(f2 == t2.__e && o2.some(g), g(u2), g(f2)),
		g(t2.__e)),
		(t2.__e = t2.__c = t2.__ = null));
});
/** @line 1 */
(function Q(_, e, n) {
	var u, i, t, r;
	if (
		(h.unmount && h.unmount(_),
		!(u = _.ref) || (u.current && u.current != _.__e) || K(u, null, e, _),
		(u = _.__c))
	) {
		if (u.componentWillUnmount)
			try {
				u.componentWillUnmount();
			} catch (l) {
				h.__e(l, e);
			}
		u.__P = u.__n = null;
	}
	if ((u = _.__k))
		for (r = 0; r < u.length; r++)
			u[r] && Q(u[r], e, typeof _.type != "function" || (n && !_.props.__P));
	(n ||
		((u = _.__c) && (u = u.__z) && (i = R(u, (t = []))) && (u == _.__e && t.some(U), U(i), U(u)),
		U(_.__e)),
		(_.__e = _.__c = _.__ = null));
});
/** @line 1 */
(function j(_, t, n) {
	var o, r, i, l;
	if (
		(e.unmount && e.unmount(_),
		(o = _.ref) && (!o.current || o.current == _.__e) && I(o, null, t, _),
		(o = _.__c))
	) {
		if (o.componentWillUnmount)
			try {
				o.componentWillUnmount();
			} catch (_) {
				e.__e(_, t);
			}
		o.__P = o.__n = null;
	}
	if ((o = _.__k))
		for (l = 0; l < o.length; l++)
			o[l] && j(o[l], t, "function" != typeof _.type || (n && !_.props.__P));
	(n ||
		((o = _.__c) && (o = o.__z) && (r = A(o, (i = []))) && (o == _.__e && i.some(x), x(r), x(o)),
		x(_.__e)),
		(_.__e = _.__c = _.__ = null));
});
/** @line 1 */
(function H(n2, t2, r2, i2, f2) {
	var u2,
		o2,
		e2,
		l2,
		c2,
		a2,
		s2,
		p2,
		y2,
		v2 = r2.length,
		d2 = v2,
		_2 = 0,
		g2 = 0,
		k2 = (n2.__k = Array(f2));
	for (u2 = 0; u2 < f2; u2++)
		null != (o2 = t2[u2]) && "boolean" != typeof o2 && "function" != typeof o2
			? ("object" != typeof o2 || o2.constructor === String
					? (o2 = k2[u2] = m(null, o2))
					: w(o2)
						? (o2 = k2[u2] = m($, { children: o2 }))
						: o2.constructor === h && o2.__b
							? (o2 = k2[u2] = m(o2.type, o2.props, o2.key, o2.ref, o2.__v))
							: (k2[u2] = o2),
				(l2 = u2 + _2),
				(o2.__ = n2),
				(o2.__b = n2.__b + 1),
				(e2 = null),
				~(c2 = o2.__i = A(o2, r2, l2, d2)) && (d2--, (e2 = r2[c2]) && (e2.__u |= 2)),
				e2 && e2.__v
					? ((o2.__u |= 16),
						c2 == l2 - 1
							? _2--
							: c2 == l2 + 1
								? _2++
								: c2 != l2 && (c2 > l2 ? _2-- : _2++, (g2 = 1)))
					: (~c2 || (f2 > v2 ? _2-- : f2 < v2 && _2++),
						"function" != typeof o2.type && (o2.__u |= 4)))
			: (k2[u2] = null);
	if (g2) {
		for (a2 = [], s2 = [], u2 = 0; u2 < f2; u2++)
			if ((o2 = k2[u2]) && 16 & o2.__u) {
				for (_2 = 0, p2 = a2.length; _2 < p2;)
					a2[(y2 = (_2 + p2) >> 1)] < o2.__i ? (_2 = y2 + 1) : (p2 = y2);
				((a2[_2] = o2.__i), (s2[u2] = _2 + 1));
			}
		for (_2 = a2.length; u2--;) s2[u2] && (s2[u2] == _2 ? _2-- : (k2[u2].__u |= 4));
	}
	if (d2)
		for (u2 = 0; u2 < v2; u2++)
			!(e2 = r2[u2]) || 2 & e2.__u || (e2.__e == i2 && (i2 = S(e2)), F(e2, e2));
	return i2;
});
/** @line 1 */
(function be(_, e, n, u, i) {
	var t,
		r,
		l,
		c,
		m,
		s,
		v,
		d,
		o,
		p = n.length,
		k = p,
		a = 0,
		g = 0,
		f = (_.__k = Array(i));
	for (t = 0; t < i; t++)
		(r = e[t]) != null && typeof r != "boolean" && typeof r != "function"
			? (typeof r != "object" || r.constructor === String
					? (r = f[t] = W(null, r))
					: G(r)
						? (r = f[t] = W(E, { children: r }))
						: r.constructor === $ && r.__b
							? (r = f[t] = W(r.type, r.props, r.key, r.ref, r.__v))
							: (f[t] = r),
				(c = t + a),
				(r.__ = _),
				(r.__b = _.__b + 1),
				(l = null),
				~(m = r.__i = we(r, n, c, k)) && (k--, (l = n[m]) && (l.__u |= 2)),
				l && l.__v
					? ((r.__u |= 16),
						m == c - 1 ? a-- : m == c + 1 ? a++ : m != c && (m > c ? a-- : a++, (g = 1)))
					: (~m || (i > p ? a-- : i < p && a++), typeof r.type != "function" && (r.__u |= 4)))
			: (f[t] = null);
	if (g) {
		for (s = [], v = [], t = 0; t < i; t++)
			if ((r = f[t]) && 16 & r.__u) {
				for (a = 0, d = s.length; a < d;) s[(o = (a + d) >> 1)] < r.__i ? (a = o + 1) : (d = o);
				((s[a] = r.__i), (v[t] = a + 1));
			}
		for (a = s.length; t--;) v[t] && (v[t] == a ? a-- : (f[t].__u |= 4));
	}
	if (k) for (t = 0; t < p; t++) !(l = n[t]) || 2 & l.__u || (l.__e == u && (u = D(l)), Q(l, l));
	return u;
});
/** @line 1 */
(function I(n2, t2, r2, i2) {
	var f2, u2, o2, e2, l2;
	if ("function" == typeof n2.type) {
		if (n2.props.__P) return t2;
		if ((f2 = n2.__k))
			for (u2 = 0; u2 < f2.length; u2++)
				(o2 = f2[u2]) && ((o2.__ = n2), (t2 = I(o2, t2, r2, false)));
		return t2;
	}
	for (
		t2 && !t2.parentNode && (t2 = S(n2)) && !t2.parentNode && (t2 = null), e2 = n2.__e, l2 = t2;
		l2 && 8 == l2.nodeType;
	)
		l2 = l2.nextSibling;
	for (
		e2 != l2 &&
			(!i2 && r2.moveBefore && e2.parentNode
				? r2.moveBefore(e2, t2)
				: r2.insertBefore(e2, t2 || null)),
			t2 = e2;
		(t2 = t2 && t2.nextSibling) && 8 == t2.nodeType && !t2.data.startsWith("$s");
	);
	return t2;
});
/** @line 1 */
(function ce(_, e, n, u) {
	var i, t, r, l, c;
	if (typeof _.type == "function") {
		if (_.props.__P) return e;
		if ((i = _.__k))
			for (t = 0; t < i.length; t++) (r = i[t]) && ((r.__ = _), (e = ce(r, e, n, !1)));
		return e;
	}
	for (
		e && !e.parentNode && (e = D(_)) && !e.parentNode && (e = null), l = _.__e, c = e;
		c && c.nodeType == 8;
	)
		c = c.nextSibling;
	for (
		l != c &&
			(!u && n.moveBefore && l.parentNode ? n.moveBefore(l, e) : n.insertBefore(l, e || null)),
			e = l;
		(e = e && e.nextSibling) && e.nodeType == 8 && !e.data.startsWith("$s");
	);
	return e;
});
/** @line 1 */
(function J(t2, r2) {
	var i2, f2, u2, o2;
	(n.__ && n.__(t2, r2),
		9 == r2.nodeType && (r2 = r2.documentElement),
		(f2 = (i2 = t2 && 32 & t2.__u) ? null : r2.__k),
		(r2.__k = m($, { children: [t2] })),
		(u2 = []),
		(o2 = []),
		N(
			r2,
			r2.__k,
			f2 || p,
			p,
			r2.namespaceURI,
			f2 ? null : r2.firstChild ? d.call(r2.childNodes) : null,
			u2,
			f2 ? f2.__e : r2.firstChild,
			i2,
			o2,
		),
		B(u2, r2.__k, o2),
		(r2.__k.props.children = null));
});
/** @line 1 */
(function he(_, e) {
	var n, u, i, t;
	(h.__ && h.__(_, e),
		e.nodeType == 9 && (e = e.documentElement),
		(u = (n = _ && 32 & _.__u) ? null : e.__k),
		(e.__k = W(E, { children: [_] })),
		(i = []),
		(t = []),
		J(
			e,
			e.__k,
			u || I,
			I,
			e.namespaceURI,
			u ? null : e.firstChild ? j.call(e.childNodes) : null,
			i,
			u ? u.__e : e.firstChild,
			n,
			t,
		),
		ae(i, e.__k, t),
		(e.__k.props.children = null));
});
/** @line 1 */
(function L(n2, t2, r2, i2, f2, u2, o2, e2, l2, c2, a2) {
	var s2,
		h2,
		v2,
		d2,
		_2,
		g2,
		k2,
		b2 = i2.__k || y;
	for (w(t2) || (t2 = [t2]), l2 = H(r2, t2, b2, l2, (g2 = t2.length)), s2 = 0; s2 < g2; s2++)
		null != (v2 = r2.__k[s2]) &&
			((h2 = (~v2.__i && b2[v2.__i]) || p),
			(v2.__i = s2),
			(k2 = N(n2, v2, h2, f2, u2, o2, e2, l2, c2, a2)),
			(d2 = v2.__e),
			(h2.ref != v2.ref || 8 & h2.__u) &&
				(h2.ref && E(h2.ref, null, v2, h2), v2.ref && a2.push(v2.ref, v2.__c || d2, v2)),
			(_2 = _2 || d2),
			!(4 & v2.__u) || (v2.__v && l2 && l2 == h2.__e && "function" == typeof v2.type)
				? "function" == typeof v2.type && void 0 !== k2
					? (l2 = k2)
					: d2 && (l2 = d2.nextSibling)
				: (l2 = I(v2, l2, n2, !h2.__v)),
			h2.__ && (h2.__ = h2.__e = null),
			(v2.__u &= -21));
	return ((r2.__e = _2), l2);
});
/** @line 1 */
(function se(_, e, n, u, i, t, r, l, c, m, s) {
	var v,
		d,
		o,
		p,
		k,
		a,
		g,
		f = u.__k || H;
	for (G(e) || (e = [e]), c = be(n, e, f, c, (a = e.length)), v = 0; v < a; v++)
		(o = n.__k[v]) != null &&
			((d = (~o.__i && f[o.__i]) || I),
			(o.__i = v),
			(g = J(_, o, d, i, t, r, l, c, m, s)),
			(p = o.__e),
			(d.ref != o.ref || 8 & d.__u) &&
				(d.ref && K(d.ref, null, o, d), o.ref && s.push(o.ref, o.__c || p, o)),
			(k = k || p),
			!(4 & o.__u) || (o.__v && c && c == d.__e && typeof o.type == "function")
				? typeof o.type == "function" && g !== void 0
					? (c = g)
					: p && (c = p.nextSibling)
				: (c = ce(o, c, _, !d.__v)),
			d.__ && (d.__ = d.__e = null),
			(o.__u &= -21));
	return ((n.__e = k), c);
});
/** @line 1 */
(function N(e, _, t, n, o, r, i, l, u, c, f) {
	var s,
		p,
		a,
		h,
		d,
		m,
		b,
		w = n.__k || g;
	for (
		k(_) || (_ = [_]),
			u = (function (e, _, t, n, o) {
				var r,
					i,
					l,
					u,
					c,
					f,
					s,
					p,
					a,
					h = t.length,
					d = h,
					v = 0,
					g = 0,
					m = (e.__k = Array(o));
				for (r = 0; r < o; r++)
					null != (i = _[r]) && "boolean" != typeof i && "function" != typeof i
						? ("object" != typeof i || i.constructor === String
								? (i = m[r] = P(null, i))
								: k(i)
									? (i = m[r] = P(U, { children: i }))
									: i.constructor === y && i.__b
										? (i = m[r] = P(i.type, i.props, i.key, i.ref, i.__v))
										: (m[r] = i),
							(u = r + v),
							(i.__ = e),
							(i.__b = e.__b + 1),
							(l = null),
							~(c = i.__i =
								(function (e, _, t, n) {
									var o,
										r = e.key,
										i = e.type,
										l = _[t],
										u = l && !(2 & l.__u);
									if ((null === l && null == r) || (u && r == l.key && i == l.type)) return t;
									if (n > +!!u) {
										for (o = t - 1; o >= 0; o--)
											if ((l = _[o]) && !(2 & l.__u) && r == l.key && i == l.type) return o;
										for (o = t + 1; o < _.length; o++)
											if ((l = _[o]) && !(2 & l.__u) && r == l.key && i == l.type) return o;
									}
									return -1;
								})(i, t, u, d)) && (d--, (l = t[c]) && (l.__u |= 2)),
							l && l.__v
								? ((i.__u |= 16),
									c == u - 1 ? v-- : c == u + 1 ? v++ : c != u && (c > u ? v-- : v++, (g = 1)))
								: (~c || (o > h ? v-- : o < h && v++), "function" != typeof i.type && (i.__u |= 4)))
						: (m[r] = null);
				if (g) {
					for (f = [], s = [], r = 0; r < o; r++)
						if ((i = m[r]) && 16 & i.__u) {
							for (v = 0, p = f.length; v < p;)
								f[(a = (v + p) >> 1)] < i.__i ? (v = a + 1) : (p = a);
							((f[v] = i.__i), (s[r] = v + 1));
						}
					for (v = f.length; r--;) s[r] && (s[r] == v ? v-- : (m[r].__u |= 4));
				}
				if (d)
					for (r = 0; r < h; r++) (l = t[r]) && !(2 & l.__u) && (l.__e == n && (n = W(l)), j(l, l));
				return n;
			})(t, _, w, u, (m = _.length)),
			s = 0;
		s < m;
		s++
	)
		null != (a = t.__k[s]) &&
			((p = (~a.__i && w[a.__i]) || v),
			(a.__i = s),
			(b = R(e, a, p, o, r, i, l, u, c, f)),
			(h = a.__e),
			(p.ref != a.ref || 8 & p.__u) &&
				(p.ref && I(p.ref, null, a, p), a.ref && f.push(a.ref, a.__c || h, a)),
			(d = d || h),
			!(4 & a.__u) || (a.__v && u && u == p.__e && "function" == typeof a.type)
				? "function" == typeof a.type && void 0 !== b
					? (u = b)
					: h && (u = h.nextSibling)
				: (u = (function e(_, t, n, o) {
						var r, i, l, u, c;
						if ("function" == typeof _.type) {
							if (_.props.__P) return t;
							if ((r = _.__k))
								for (i = 0; i < r.length; i++) (l = r[i]) && ((l.__ = _), (t = e(l, t, n, !1)));
							return t;
						}
						for (
							t && !t.parentNode && (t = W(_)) && !t.parentNode && (t = null), u = _.__e, c = t;
							c && 8 == c.nodeType;
						)
							c = c.nextSibling;
						for (
							u != c &&
								(!o && n.moveBefore && u.parentNode
									? n.moveBefore(u, t)
									: n.insertBefore(u, t || null)),
								t = u;
							(t = t && t.nextSibling) && 8 == t.nodeType && !t.data.startsWith("$s");
						);
						return t;
					})(a, u, e, !p.__v)),
			p.__ && (p.__ = p.__e = null),
			(a.__u &= -21));
	return ((t.__e = d), u);
});
/** @line 1 */
(function N(t2, r2, i2, f2, u2, o2, e2, l2, c2, a2) {
	var s2,
		p2,
		v2,
		w2,
		d2,
		k2,
		b2,
		m2,
		M2,
		C2,
		j2,
		H2,
		I2,
		q2,
		A2,
		O2,
		P2,
		T2,
		N2 = r2.type;
	if (r2.constructor !== h) return null;
	(128 & i2.__u &&
		((c2 = 32 & i2.__u), (s2 = i2.__c.__z)) &&
		((r2.__u |= c2),
		(p2 = o2 = []),
		8 == s2.nodeType ? (l2 = V(s2, o2)) : o2.push(s2),
		(l2 = o2[0] || l2)),
		(s2 = n.__b) && s2(r2));
	n: if ("function" == typeof N2) {
		v2 = e2.length;
		try {
			if (
				((m2 = r2.props),
				(M2 = (s2 = N2.prototype) && s2.render),
				(C2 = (s2 = N2.contextType) && f2[s2.__c]),
				(j2 = s2 ? (C2 ? C2.props.value : s2.__) : f2),
				(w2 = i2.__c)
					? ((r2.__c = w2), 2 & w2.__g && (w2.__g |= 1))
					: (M2
							? (r2.__c = w2 = new N2(m2, j2))
							: ((r2.__c = w2 = new x(m2, j2)), (w2.constructor = N2), (w2.render = G)),
						C2 && C2.sub(w2),
						w2.state || (w2.state = {}),
						(w2.__n = f2),
						(w2.__g |= 8),
						(w2.__h = []),
						(w2.__k = [])),
				M2 &&
					(w2.__s || (w2.__s = w2.state),
					N2.getDerivedStateFromProps &&
						(w2.__s == w2.state && (w2.__s = _({}, w2.__s)),
						_(w2.__s, N2.getDerivedStateFromProps(m2, w2.__s)))),
				(d2 = w2.props),
				(k2 = w2.state),
				(w2.__v = r2),
				i2.__c)
			) {
				if (
					(m2 !== d2 &&
						M2 &&
						!N2.getDerivedStateFromProps &&
						w2.componentWillReceiveProps &&
						w2.componentWillReceiveProps(m2, j2),
					(r2.__v == i2.__v && !(8 & w2.__g)) ||
						(!(4 & w2.__g) &&
							w2.shouldComponentUpdate &&
							false === w2.shouldComponentUpdate(m2, w2.__s, j2)))
				) {
					(r2.__v != i2.__v && ((w2.props = m2), (w2.state = w2.__s), (w2.__g &= -9)),
						(r2.__e = i2.__e),
						(r2.__k = i2.__k),
						r2.__k.some(function (n2) {
							n2 && (n2.__ = r2);
						}),
						y.push.apply(w2.__h, w2.__k),
						(w2.__k = []),
						w2.__h.length && e2.push(w2),
						(l2 = S(i2)));
					break n;
				}
				(w2.componentWillUpdate && w2.componentWillUpdate(m2, w2.__s, j2),
					M2 &&
						w2.componentDidUpdate &&
						w2.__h.push(function () {
							w2.componentDidUpdate(d2, k2, b2);
						}));
			} else
				(M2 && !N2.getDerivedStateFromProps && w2.componentWillMount && w2.componentWillMount(),
					M2 && w2.componentDidMount && w2.__h.push(w2.componentDidMount));
			((w2.context = j2),
				(w2.props = m2),
				(w2.__P = t2),
				(w2.__g &= -5),
				(H2 = n.__r),
				(I2 = M2 ? 1 : 25));
			do {
				((w2.__g &= -9), H2 && H2(r2), (s2 = w2.render(w2.props, (w2.state = w2.__s), w2.context)));
			} while (8 & w2.__g && --I2);
			(M2 && (y.push.apply(w2.__h, w2.__k), (w2.__k = [])),
				(w2.state = w2.__s),
				w2.getChildContext && (f2 = _({}, f2, w2.getChildContext())),
				M2 && i2.__c && w2.getSnapshotBeforeUpdate && (b2 = w2.getSnapshotBeforeUpdate(d2, k2)),
				(q2 = s2 && s2.type === $ && null == s2.key ? s2.props.children : s2),
				m2.__P &&
					((s2 = l2),
					(u2 = (t2 = m2.__P).namespaceURI),
					(c2 = o2 = null),
					i2.props &&
						i2.props.__P != t2 &&
						(i2.__k.some(function (n2) {
							n2 && F(n2, n2);
						}),
						(i2.__k = null)),
					(l2 = i2.__k && S(i2, 0))),
				(l2 = L(t2, q2, r2, i2, f2, u2, o2, e2, l2, c2, a2)),
				m2.__P && ((r2.__e = null), (l2 = s2)),
				(r2.__u &= -161),
				p2 && p2.some(g),
				w2.__h.length && e2.push(w2),
				1 & w2.__g && (w2.__g &= -4));
		} catch (t3) {
			if (((e2.length = v2), (r2.__v = null), c2 || o2))
				if (t3 && t3.then) {
					if (((r2.__u |= 128 | c2), o2)) {
						for (
							~(P2 = o2.indexOf(l2 || void 0)) || (P2 = o2.length);
							(T2 = o2[P2 - 1]) && 8 == T2.nodeType;
						)
							P2--;
						for (; P2 < o2.length; P2++)
							if ((T2 = o2[P2]))
								if (((o2[P2] = null), A2)) {
									if (T2 == O2) break;
								} else {
									if (8 != T2.nodeType) break;
									T2.data.startsWith("$s") && (O2 = V((A2 = T2)));
								}
					}
					if (!A2) {
						for (; l2 && 8 == l2.nodeType && l2.nextSibling;) l2 = l2.nextSibling;
						A2 = l2;
					}
					((s2 = V((A2 = r2.__c.__z || (r2.__c.__z = A2))))
						? ((r2.__e = A2), (l2 = s2))
						: (r2.__e = l2),
						(l2 = l2 && l2.nextSibling));
				} else o2 && o2.some(g);
			else r2.__e = i2.__e;
			(r2.__k || (r2.__k = i2.__k || []),
				r2.__k.some(function (n2) {
					n2 && (n2.__ = r2);
				}),
				(t3 && t3.then) || z(r2),
				(s2 = i2.__c) && s2.__v != r2 && ((r2.__c = s2).__v = r2),
				n.__e(t3, r2, i2));
		}
	} else l2 = r2.__e = D(i2.__e, r2, i2, f2, u2, o2, e2, c2, a2, t2);
	return ((s2 = n.diffed) && s2(r2), l2);
});
/** @line 1 */
(function J(_, e, n, u, i, t, r, l, c, m) {
	var s,
		v,
		d,
		o,
		p,
		k,
		a,
		g,
		f,
		b,
		y,
		B,
		Y,
		Z,
		T,
		ee,
		C,
		M,
		x = e.type;
	if (e.constructor !== $) return null;
	(128 & n.__u &&
		((c = 32 & n.__u), (s = n.__c.__z)) &&
		((e.__u |= c), (v = t = []), s.nodeType == 8 ? (l = R(s, t)) : t.push(s), (l = t[0] || l)),
		(s = h.__b) && s(e));
	e: if (typeof x == "function") {
		d = r.length;
		try {
			if (
				((g = e.props),
				(f = (s = x.prototype) && s.render),
				(b = (s = x.contextType) && u[s.__c]),
				(y = s ? (b ? b.props.value : s.__) : u),
				(o = n.__c)
					? ((e.__c = o), 2 & o.__g && (o.__g |= 1))
					: (f
							? (e.__c = o = new x(g, y))
							: ((e.__c = o = new N(g, y)), (o.constructor = x), (o.render = Se)),
						b && b.sub(o),
						o.state || (o.state = {}),
						(o.__n = u),
						(o.__g |= 8),
						(o.__h = []),
						(o.__k = [])),
				f &&
					(o.__s || (o.__s = o.state),
					x.getDerivedStateFromProps &&
						(o.__s == o.state && (o.__s = P({}, o.__s)),
						P(o.__s, x.getDerivedStateFromProps(g, o.__s)))),
				(p = o.props),
				(k = o.state),
				(o.__v = e),
				n.__c)
			) {
				if (
					(g !== p &&
						f &&
						!x.getDerivedStateFromProps &&
						o.componentWillReceiveProps &&
						o.componentWillReceiveProps(g, y),
					(e.__v == n.__v && !(8 & o.__g)) ||
						(!(4 & o.__g) &&
							o.shouldComponentUpdate &&
							o.shouldComponentUpdate(g, o.__s, y) === !1))
				) {
					(e.__v != n.__v && ((o.props = g), (o.state = o.__s), (o.__g &= -9)),
						(e.__e = n.__e),
						(e.__k = n.__k),
						e.__k.some(function (w) {
							w && (w.__ = e);
						}),
						H.push.apply(o.__h, o.__k),
						(o.__k = []),
						o.__h.length && r.push(o),
						(l = D(n)));
					break e;
				}
				(o.componentWillUpdate && o.componentWillUpdate(g, o.__s, y),
					f &&
						o.componentDidUpdate &&
						o.__h.push(function () {
							o.componentDidUpdate(p, k, a);
						}));
			} else
				(f && !x.getDerivedStateFromProps && o.componentWillMount && o.componentWillMount(),
					f && o.componentDidMount && o.__h.push(o.componentDidMount));
			((o.context = y), (o.props = g), (o.__P = _), (o.__g &= -5), (B = h.__r), (Y = f ? 1 : 25));
			do ((o.__g &= -9), B && B(e), (s = o.render(o.props, (o.state = o.__s), o.context)));
			while (8 & o.__g && --Y);
			(f && (H.push.apply(o.__h, o.__k), (o.__k = [])),
				(o.state = o.__s),
				o.getChildContext && (u = P({}, u, o.getChildContext())),
				f && n.__c && o.getSnapshotBeforeUpdate && (a = o.getSnapshotBeforeUpdate(p, k)),
				(Z = s && s.type === E && s.key == null ? s.props.children : s),
				g.__P &&
					((s = l),
					(i = (_ = g.__P).namespaceURI),
					(c = t = null),
					n.props &&
						n.props.__P != _ &&
						(n.__k.some(function (w) {
							w && Q(w, w);
						}),
						(n.__k = null)),
					(l = n.__k && D(n, 0))),
				(l = se(_, Z, e, n, u, i, t, r, l, c, m)),
				g.__P && ((e.__e = null), (l = s)),
				(e.__u &= -161),
				v && v.some(U),
				o.__h.length && r.push(o),
				1 & o.__g && (o.__g &= -4));
		} catch (w) {
			if (((r.length = d), (e.__v = null), c || t))
				if (w && w.then) {
					if (((e.__u |= 128 | c), t)) {
						for (
							~(C = t.indexOf(l || void 0)) || (C = t.length);
							(M = t[C - 1]) && M.nodeType == 8;
						)
							C--;
						for (; C < t.length; C++)
							if ((M = t[C]))
								if (((t[C] = null), T)) {
									if (M == ee) break;
								} else {
									if (M.nodeType != 8) break;
									M.data.startsWith("$s") && (ee = R((T = M)));
								}
					}
					if (!T) {
						for (; l && l.nodeType == 8 && l.nextSibling;) l = l.nextSibling;
						T = l;
					}
					((s = R((T = e.__c.__z || (e.__c.__z = T)))) ? ((e.__e = T), (l = s)) : (e.__e = l),
						(l = l && l.nextSibling));
				} else t && t.some(U);
			else e.__e = n.__e;
			(e.__k || (e.__k = n.__k || []),
				e.__k.some(function (_e) {
					_e && (_e.__ = e);
				}),
				(w && w.then) || fe(e),
				(s = n.__c) && s.__v != e && ((e.__c = s).__v = e),
				h.__e(w, e, n));
		}
	} else l = e.__e = Ce(n.__e, e, n, u, i, t, r, c, m, _);
	return ((s = h.diffed) && s(e), l);
});
/** @line 1 */
(function R(_, t, n, o, r, i, l, u, c, f) {
	var s,
		p,
		a,
		h,
		d,
		k,
		S,
		C,
		P,
		T,
		D,
		E,
		$,
		R,
		F,
		I,
		H,
		z,
		O = t.type;
	if (t.constructor !== y) return null;
	(128 & n.__u &&
		((c = 32 & n.__u), (s = n.__c.__z)) &&
		((t.__u |= c), (p = i = []), 8 == s.nodeType ? (u = A(s, i)) : i.push(s), (u = i[0] || u)),
		(s = e.__b) && s(t));
	e: if ("function" == typeof O) {
		a = l.length;
		try {
			if (
				((C = t.props),
				(P = (s = O.prototype) && s.render),
				(T = (s = O.contextType) && o[s.__c]),
				(D = s ? (T ? T.props.value : s.__) : o),
				(h = n.__c)
					? ((t.__c = h), 2 & h.__g && (h.__g |= 1))
					: (P
							? (t.__c = h = new O(C, D))
							: ((t.__c = h = new M(C, D)), (h.constructor = O), (h.render = B)),
						T && T.sub(h),
						h.state || (h.state = {}),
						(h.__n = o),
						(h.__g |= 8),
						(h.__h = []),
						(h.__k = [])),
				P &&
					(h.__s || (h.__s = h.state),
					O.getDerivedStateFromProps &&
						(h.__s == h.state && (h.__s = w({}, h.__s)),
						w(h.__s, O.getDerivedStateFromProps(C, h.__s)))),
				(d = h.props),
				(k = h.state),
				(h.__v = t),
				n.__c)
			) {
				if (
					(C !== d &&
						P &&
						!O.getDerivedStateFromProps &&
						h.componentWillReceiveProps &&
						h.componentWillReceiveProps(C, D),
					(t.__v == n.__v && !(8 & h.__g)) ||
						(!(4 & h.__g) &&
							h.shouldComponentUpdate &&
							!1 === h.shouldComponentUpdate(C, h.__s, D)))
				) {
					(t.__v != n.__v && ((h.props = C), (h.state = h.__s), (h.__g &= -9)),
						(t.__e = n.__e),
						(t.__k = n.__k),
						t.__k.some(function (e) {
							e && (e.__ = t);
						}),
						g.push.apply(h.__h, h.__k),
						(h.__k = []),
						h.__h.length && l.push(h),
						(u = W(n)));
					break e;
				}
				(h.componentWillUpdate && h.componentWillUpdate(C, h.__s, D),
					P &&
						h.componentDidUpdate &&
						h.__h.push(function () {
							h.componentDidUpdate(d, k, S);
						}));
			} else
				(P && !O.getDerivedStateFromProps && h.componentWillMount && h.componentWillMount(),
					P && h.componentDidMount && h.__h.push(h.componentDidMount));
			((h.context = D), (h.props = C), (h.__P = _), (h.__g &= -5), (E = e.__r), ($ = P ? 1 : 25));
			do ((h.__g &= -9), E && E(t), (s = h.render(h.props, (h.state = h.__s), h.context)));
			while (8 & h.__g && --$);
			(P && (g.push.apply(h.__h, h.__k), (h.__k = [])),
				(h.state = h.__s),
				h.getChildContext && (o = w({}, o, h.getChildContext())),
				P && n.__c && h.getSnapshotBeforeUpdate && (S = h.getSnapshotBeforeUpdate(d, k)),
				(R = s && s.type === U && null == s.key ? s.props.children : s),
				C.__P &&
					((s = u),
					(r = (_ = C.__P).namespaceURI),
					(c = i = null),
					n.props &&
						n.props.__P != _ &&
						(n.__k.some(function (e) {
							e && j(e, e);
						}),
						(n.__k = null)),
					(u = n.__k && W(n, 0))),
				(u = N(_, R, t, n, o, r, i, l, u, c, f)),
				C.__P && ((t.__e = null), (u = s)),
				(t.__u &= -161),
				p && p.some(x),
				h.__h.length && l.push(h),
				1 & h.__g && (h.__g &= -4));
		} catch (_) {
			if (((l.length = a), (t.__v = null), c || i))
				if (_ && _.then) {
					if (((t.__u |= 128 | c), i)) {
						for (
							~(H = i.indexOf(u || void 0)) || (H = i.length);
							(z = i[H - 1]) && 8 == z.nodeType;
						)
							H--;
						for (; H < i.length; H++)
							if ((z = i[H]))
								if (((i[H] = null), F)) {
									if (z == I) break;
								} else {
									if (8 != z.nodeType) break;
									z.data.startsWith("$s") && (I = A((F = z)));
								}
					}
					if (!F) {
						for (; u && 8 == u.nodeType && u.nextSibling;) u = u.nextSibling;
						F = u;
					}
					((s = A((F = t.__c.__z || (t.__c.__z = F)))) ? ((t.__e = F), (u = s)) : (t.__e = u),
						(u = u && u.nextSibling));
				} else i && i.some(x);
			else t.__e = n.__e;
			(t.__k || (t.__k = n.__k || []),
				t.__k.some(function (e) {
					e && (e.__ = t);
				}),
				(_ && _.then) ||
					(function e(_) {
						_ && (_.__c && (_.__c.__g |= 4), _.__k && _.__k.some(e));
					})(t),
				(s = n.__c) && s.__v != t && ((t.__c = s).__v = t),
				e.__e(_, t, n));
		}
	} else
		u = t.__e = (function (_, t, n, o, r, i, l, u, c, f) {
			var s,
				p,
				a,
				h,
				d,
				y,
				g,
				k,
				w = n.props || v,
				S = t.props,
				C = t.type;
			if (
				("svg" == C
					? (r = "http://www.w3.org/2000/svg")
					: "math" == C
						? (r = "http://www.w3.org/1998/Math/MathML")
						: r || (r = "http://www.w3.org/1999/xhtml"),
				i)
			) {
				for (s = 0; s < i.length; s++)
					if ((d = i[s]) && (C ? d.localName == C : 3 == d.nodeType)) {
						((_ = d), (i[s] = null));
						break;
					}
			}
			if (!_) {
				if (((k = f.ownerDocument || document), !C)) return k.createTextNode(S);
				((_ = k.createElementNS(r, C, S.is ? S : f)),
					u && (e.__m && e.__m(t, i), (u = !1)),
					(i = null));
			}
			if (C) {
				if (
					((f = ("template" == C && _.content) || _),
					(i = "textarea" == C && null != S.defaultValue ? null : i && b.call(f.childNodes)),
					!u && i)
				)
					for (w = {}, s = 0; s < _.attributes.length; s++) w[(d = _.attributes[s]).name] = d.value;
				for (s in w)
					((d = w[s]),
						"dangerouslySetInnerHTML" == s
							? (a = d)
							: "children" == s ||
								s in S ||
								("value" == s && "defaultValue" in S) ||
								("checked" == s && "defaultChecked" in S) ||
								L(_, s, null, d, r));
				for (s in S)
					((d = S[s]),
						"children" == s
							? (h = d)
							: "dangerouslySetInnerHTML" == s
								? (p = d)
								: "value" == s
									? (y = d)
									: "checked" == s
										? (g = d)
										: (u && "function" != typeof d) || w[s] === d || L(_, s, d, w[s], r));
				(p
					? (u ||
							(a && (p.__html == a.__html || p.__html == _.innerHTML)) ||
							(_.innerHTML = p.__html),
						(t.__k = []))
					: (a && (_.textContent = ""),
						("foreignObject" == C || ("http://www.w3.org/1998/Math/MathML" == r && m.test(C))) &&
							(r = "http://www.w3.org/1999/xhtml"),
						N(f, h, t, n, o, r, i, l, i ? i[0] : n.__k && W(n, 0), u, c),
						i && i.some(x)),
					(u && "textarea" != C) ||
						((s = "value"),
						"progress" == C && null == y
							? _.removeAttribute(s)
							: null == y || (y === _[s] && ("progress" != C || y)) || L(_, s, y, w[s], r),
						(s = "checked"),
						null != g && g != _[s] && L(_, s, g, w[s], r)));
			} else w === S || (u && _.data == S) || (_.data = S);
			return _;
		})(n.__e, t, n, o, r, i, l, c, f, _);
	return ((s = e.diffed) && s(t), u);
});
/** @line 1 */
(function O(n2, t2, r2) {
	(null == r2 && (r2 = ""), "-" == t2[0] ? n2.setProperty(t2, r2) : (n2[t2] = r2));
});
/** @line 1 */
(function ne(_, e, n) {
	(n == null && (n = ""), e[0] == "-" ? _.setProperty(e, n) : (_[e] = n));
});
/** @line 1 */
(function P(n2, t2, r2, i2, f2) {
	var u2, o2;
	if ("style" == t2)
		if ("string" == typeof r2) n2.style.cssText = r2;
		else {
			if (("string" == typeof i2 && (n2.style.cssText = i2 = ""), i2))
				for (t2 in i2) (r2 && t2 in r2) || O(n2.style, t2);
			if (r2) for (t2 in r2) (i2 && r2[t2] === i2[t2]) || O(n2.style, t2, r2[t2]);
		}
	else if ("o" == t2[0] && "n" == t2[1])
		("function" != typeof r2 && (r2 = null),
			((n2.__e || (n2.__e = {}))[t2] = r2),
			(r2 && "function" == typeof i2) ||
				((o2 = a[t2] || (a[t2] = T(t2))),
				((n2.__a || (n2.__a = {}))[t2] = c),
				(u2 = t2 != (t2 = t2.replace(l, "$1"))),
				(t2 = t2.slice(2))[0] < "a" && (t2 = t2.toLowerCase()),
				r2 ? n2.addEventListener(t2, o2, u2) : n2.removeEventListener(t2, o2, u2)));
	else {
		if ("http://www.w3.org/2000/svg" == f2)
			t2 = t2.replace(/xlink(H|:h)/, "h").replace(/sName$/, "s");
		else if (
			"width" != t2 &&
			"height" != t2 &&
			"href" != t2 &&
			"list" != t2 &&
			"form" != t2 &&
			"tabIndex" != t2 &&
			"download" != t2 &&
			"rowSpan" != t2 &&
			"colSpan" != t2 &&
			"role" != t2 &&
			"popover" != t2 &&
			t2 in n2
		)
			try {
				return void (n2[t2] = null == r2 ? "" : r2);
			} catch (n3) {}
		if ("function" == typeof r2) return;
		null == r2 || (false === r2 && "-" != t2[4])
			? n2.removeAttribute(t2)
			: n2.setAttribute(t2, "popover" == t2 && 1 == r2 ? "" : r2);
	}
});
/** @line 1 */
(function L(_, e, n, u, i) {
	var t, r;
	if (e == "style")
		if (typeof n == "string") _.style.cssText = n;
		else {
			if ((typeof u == "string" && (_.style.cssText = u = ""), u))
				for (e in u) (n && e in n) || ne(_.style, e);
			if (n) for (e in n) (u && n[e] === u[e]) || ne(_.style, e, n[e]);
		}
	else if (e[0] == "o" && e[1] == "n")
		(typeof n != "function" && (n = null),
			((_.__e || (_.__e = {}))[e] = n),
			(n && typeof u == "function") ||
				((r = O[e] || (O[e] = xe(e))),
				((_.__a || (_.__a = {}))[e] = V),
				(t = e != (e = e.replace(ie, "$1"))),
				(e = e.slice(2))[0] < "a" && (e = e.toLowerCase()),
				n ? _.addEventListener(e, r, t) : _.removeEventListener(e, r, t)));
	else {
		if (i == "http://www.w3.org/2000/svg") e = e.replace(/xlink(H|:h)/, "h").replace(/sName$/, "s");
		else if (
			e != "width" &&
			e != "height" &&
			e != "href" &&
			e != "list" &&
			e != "form" &&
			e != "tabIndex" &&
			e != "download" &&
			e != "rowSpan" &&
			e != "colSpan" &&
			e != "role" &&
			e != "popover" &&
			e in _
		)
			try {
				return void (_[e] = n ?? "");
			} catch {}
		if (typeof n == "function") return;
		n == null || (n === !1 && e[4] != "-")
			? _.removeAttribute(e)
			: _.setAttribute(e, e == "popover" && n == 1 ? "" : n);
	}
});
/** @line 1 */
(function L(_, t, n, o, r) {
	var i, s, p;
	if ("style" == t)
		if ("string" == typeof n) _.style.cssText = n;
		else {
			if (("string" == typeof o && (_.style.cssText = o = ""), o))
				for (t in o) (n && t in n) || $(_.style, t);
			if (n) for (t in n) (o && n[t] === o[t]) || $(_.style, t, n[t]);
		}
	else if ("o" == t[0] && "n" == t[1]) {
		("function" != typeof n && (n = null),
			((_.__e || (_.__e = {}))[t] = n),
			(n && "function" == typeof o) ||
				((s =
					f[t] ||
					(f[t] =
						((p = t),
						function (_) {
							var t = this.__e;
							if (t) {
								if (((t = t[p]), null == _[l])) _[l] = c++;
								else if (_[l] < this.__a[p]) return;
								return t(e.event ? e.event(_) : _);
							}
						}))),
				((_.__a || (_.__a = {}))[t] = c),
				(i = t != (t = t.replace(u, "$1"))),
				(t = t.slice(2))[0] < "a" && (t = t.toLowerCase()),
				n ? _.addEventListener(t, s, i) : _.removeEventListener(t, s, i)));
	} else {
		if ("http://www.w3.org/2000/svg" == r) t = t.replace(/xlink(H|:h)/, "h").replace(/sName$/, "s");
		else if (
			"width" != t &&
			"height" != t &&
			"href" != t &&
			"list" != t &&
			"form" != t &&
			"tabIndex" != t &&
			"download" != t &&
			"rowSpan" != t &&
			"colSpan" != t &&
			"role" != t &&
			"popover" != t &&
			t in _
		)
			try {
				return void (_[t] = null == n ? "" : n);
			} catch (e) {}
		if ("function" == typeof n) return;
		null == n || (!1 === n && "-" != t[4])
			? _.removeAttribute(t)
			: _.setAttribute(t, "popover" == t && 1 == n ? "" : n);
	}
});
/** @line 1 */
(function Q(n2) {
	function t2(n3) {
		var r2, i2;
		return (
			this.getChildContext ||
				((r2 = /* @__PURE__ */ new Set()),
				((i2 = {})[t2.__c] = this),
				(this.getChildContext = function () {
					return i2;
				}),
				(this.shouldComponentUpdate = function (n4) {
					this.props.value != n4.value &&
						r2.forEach(function (n5) {
							((n5.__g |= 4), C(n5));
						});
				}),
				(this.sub = function (n4) {
					r2.add(n4);
					var t3 = n4.componentWillUnmount;
					n4.componentWillUnmount = function () {
						(r2.delete(n4), t3 && t3.call(n4));
					};
				})),
			n3.children
		);
	}
	return (
		(t2.__c = "__cC" + s++),
		(t2.__ = n2),
		(t2.Provider = (t2.Consumer = function (n3, t3) {
			return n3.children(t3);
		}).contextType =
			t2),
		t2
	);
});
/** @line 1 */
(function t2(n3) {
	var r2, i2;
	return (
		this.getChildContext ||
			((r2 = /* @__PURE__ */ new Set()),
			((i2 = {})[t2.__c] = this),
			(this.getChildContext = function () {
				return i2;
			}),
			(this.shouldComponentUpdate = function (n4) {
				this.props.value != n4.value &&
					r2.forEach(function (n5) {
						((n5.__g |= 4), C(n5));
					});
			}),
			(this.sub = function (n4) {
				r2.add(n4);
				var t3 = n4.componentWillUnmount;
				n4.componentWillUnmount = function () {
					(r2.delete(n4), t3 && t3.call(n4));
				};
			})),
		n3.children
	);
});
/** @line 1 */
(function (n4) {
	this.props.value != n4.value &&
		r2.forEach(function (n5) {
			((n5.__g |= 4), C(n5));
		});
});
/** @line 1 */
(function (n4) {
	r2.add(n4);
	var t3 = n4.componentWillUnmount;
	n4.componentWillUnmount = function () {
		(r2.delete(n4), t3 && t3.call(n4));
	};
});
/** @line 1 */
(function S(n2, t2) {
	if (null != t2) {
		for (var r2; t2 < n2.__k.length; t2++) if ((r2 = n2.__k[t2]) && r2.__e) return r2.__e;
		if ("function" != typeof n2.type || n2.props.__P) return null;
	}
	return n2.__ && S(n2.__, n2.__i + 1);
});
/** @line 1 */
(function D(_, e) {
	if (e != null) {
		for (var n; e < _.__k.length; e++) if ((n = _.__k[e]) && n.__e) return n.__e;
		if (typeof _.type != "function" || _.props.__P) return null;
	}
	return _.__ && D(_.__, _.__i + 1);
});
/** @line 1 */
(function T(t2) {
	return function (r2) {
		var i2 = this.__e;
		if (i2) {
			if (((i2 = i2[t2]), null == r2[e])) r2[e] = c++;
			else if (r2[e] < this.__a[t2]) return;
			return i2(n.event ? n.event(r2) : r2);
		}
	};
});
/** @line 1 */
(function xe(_) {
	return function (e) {
		var n = this.__e;
		if (n) {
			if (((n = n[_]), e[A] == null)) e[A] = V++;
			else if (e[A] < this.__a[_]) return;
			return n(h.event ? h.event(e) : e);
		}
	};
});
/** @line 1 */
(function (r2) {
	var i2 = this.__e;
	if (i2) {
		if (((i2 = i2[t2]), null == r2[e])) r2[e] = c++;
		else if (r2[e] < this.__a[t2]) return;
		return i2(n.event ? n.event(r2) : r2);
	}
});
/** @line 1 */
(function (e) {
	var n = this.__e;
	if (n) {
		if (((n = n[_]), e[A] == null)) e[A] = V++;
		else if (e[A] < this.__a[_]) return;
		return n(h.event ? h.event(e) : e);
	}
});
/** @line 1 */
(function V(n2, t2) {
	if (n2 && 8 == n2.nodeType && n2.data.startsWith("$s"))
		for (var r2 = 1; (n2 = n2.nextSibling);) {
			if (8 == n2.nodeType) {
				if (n2.data.startsWith("$s")) r2++;
				else if (n2.data.startsWith("/$s") && !--r2) return n2;
			}
			t2 && t2.push(n2);
		}
});
/** @line 1 */
(function R(_, e) {
	if (_ && _.nodeType == 8 && _.data.startsWith("$s"))
		for (var n = 1; (_ = _.nextSibling);) {
			if (_.nodeType == 8) {
				if (_.data.startsWith("$s")) n++;
				else if (_.data.startsWith("/$s") && !--n) return _;
			}
			e && e.push(_);
		}
});
/** @line 1 */
(function (n2, t2, r2, i2) {
	for (var f2, o2, e2; (t2 = t2.__);)
		if ((f2 = t2.__c) && (t2 = f2.__v) && !(1 & f2.__g)) {
			f2.__g |= 4;
			try {
				if (
					((e2 = (o2 = f2.constructor) && o2.getDerivedStateFromError) &&
						f2.setState(o2.getDerivedStateFromError(n2)),
					f2.componentDidCatch && (f2.componentDidCatch(n2, i2 || {}), (e2 = 1)),
					e2 && 8 & f2.__g)
				)
					return void (f2.__g |= 2);
			} catch (t3) {
				n2 = t3;
			}
		}
	throw ((u = 0), n2);
});
/** @line 1 */
(function b(n2, t2, r2) {
	var i2,
		f2,
		u2,
		o2 = _({}, n2.props),
		e2 = arguments.length;
	for (u2 in t2)
		"key" == u2
			? (i2 = t2[u2])
			: "ref" == u2 && "function" != typeof n2.type
				? (f2 = t2[u2])
				: (o2[u2] = t2[u2]);
	return (
		e2 > 2 && (o2.children = e2 > 3 ? d.call(arguments, 2) : r2),
		m(n2.type, o2, void 0 !== i2 ? i2 : n2.key, void 0 !== f2 ? f2 : n2.ref, null)
	);
});
/** @line 1 */
(function me(_, e, n) {
	var u,
		i,
		t,
		r = P({}, _.props),
		l = arguments.length;
	for (t in e)
		t == "key"
			? (u = e[t])
			: t == "ref" && typeof _.type != "function"
				? (i = e[t])
				: (r[t] = e[t]);
	return (
		l > 2 && (r.children = l > 3 ? j.call(arguments, 2) : n),
		W(_.type, r, u !== void 0 ? u : _.key, i !== void 0 ? i : _.ref, null)
	);
});
/** @line 1 */
(function j() {
	try {
		for (var t2, r2, e2, l2, c2, a2, s2, p2 = 1; i.length;)
			if (
				(n.__k && n.__k(),
				i.length > p2 && i.sort(o),
				(t2 = i.shift()),
				(p2 = i.length),
				t2 &&
					8 & t2.__g &&
					(c2 = t2.__P) &&
					((l2 = (r2 = t2.__v).__e),
					(a2 = []),
					(s2 = []),
					((e2 = _({ constructor: h }, r2)).__v = r2.__v + 1),
					n.vnode && n.vnode(e2),
					N(
						c2,
						e2,
						r2,
						t2.__n,
						c2.namespaceURI,
						32 & r2.__u ? [l2] : null,
						a2,
						l2 || S(r2),
						32 & r2.__u,
						s2,
					),
					(e2.__v = r2.__v),
					(e2.__.__k[e2.__i] = e2),
					B(a2, e2, s2),
					(r2.__ = r2.__e = null),
					e2.__e != l2))
			)
				for (; (e2 = e2.__) && e2.__c && !e2.props.__P;)
					((e2.__e = null),
						e2.__k.some(function (n2) {
							return n2 && (e2.__e = n2.__e);
						}));
	} finally {
		(u = i.length) && (f || queueMicrotask)(j);
	}
});
/** @line 1 */
(function ve(_, e, n) {
	var u,
		i,
		t,
		r = {},
		l = arguments.length;
	for (t in e)
		t == "key" ? (u = e[t]) : t == "ref" && typeof _ != "function" ? (i = e[t]) : (r[t] = e[t]);
	return (l > 2 && (r.children = l > 3 ? j.call(arguments, 2) : n), W(_, r, u, i, null));
});
/** @line 1 */
(function m(r2, i2, f2, u2, o2) {
	var e2 = {
		type: r2,
		props: i2,
		key: f2,
		ref: u2,
		__k: null,
		__: null,
		__b: 0,
		__e: null,
		__c: null,
		constructor: h,
		__v: o2 || ++t,
		__i: -1,
		__u: 0,
	};
	return (!o2 && n.vnode && n.vnode(e2), e2);
});
/** @line 1 */
(function q(n2, t2) {
	return (
		(t2 = t2 || []),
		null != n2 &&
			"boolean" != typeof n2 &&
			(w(n2)
				? n2.some(function (n3) {
						q(n3, t2);
					})
				: t2.push(n2)),
		t2
	);
});
/** @line 1 */
(function pe(_, e) {
	return (
		(e = e || []),
		_ != null &&
			typeof _ != "boolean" &&
			(G(_)
				? _.some(function (n) {
						pe(n, e);
					})
				: e.push(_)),
		e
	);
});
/** @line 1 */
(function (n2, t2) {
	var r2 = this.__s;
	((r2 && r2 != this.state) || (r2 = this.__s = _({}, this.state)),
		"function" == typeof n2 && (n2 = n2(_({}, r2), this.props)),
		n2 && (_(r2, n2), this.__v && (t2 && this.__k.push(t2), C(this))));
});
/** @line 1 */
(function (_, e) {
	var n = this.__s;
	((n && n != this.state) || (n = this.__s = P({}, this.state)),
		typeof _ == "function" && (_ = _(P({}, n), this.props)),
		_ && (P(n, _), this.__v && (e && this.__k.push(e), q(this))));
});
