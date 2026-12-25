// Reference data only. Adapted from readable and minified builds, with isolated function wrappers and formatting.
// See REFERENCES-LICENSE.txt for upstream notices.
/**
 * @package @preact/signals
 * @version 2.12.0
 * @source https://unpkg.com/@preact/signals@2.12.0/dist/signals.module.js
 * @license MIT
 */
/** @line 1 */
(function (n3, i4) {
	A3();
	y4 = void 0;
	if ("string" == typeof i4.type) {
		var r4,
			t4 = i4.props;
		for (var o4 in t4)
			if ("children" !== o4) {
				var f4 = t4[o4];
				if (f4 instanceof l3) {
					if (!r4) i4.__np = r4 = {};
					r4[o4] = f4;
					t4[o4] = f4.peek();
				}
			}
	}
	n3(i4);
});
/** @line 1 */
(function (n3, r4) {
	n3(r4);
	if (r4.type !== $) {
		A3();
		var t4,
			o4 = r4.__c;
		if (o4) {
			o4.__$f &= -2;
			if (void 0 === (t4 = o4.__$u))
				o4.__$u = t4 = (function (n4, i4) {
					var r5;
					x3(
						function () {
							r5 = this;
						},
						{ name: i4 },
					);
					r5.c = n4;
					return r5;
				})(
					/* @__PURE__ */ (function (n4) {
						return function () {
							var i4;
							if (b2) null == (i4 = this.y) || i4.call(this);
							n4.__$f |= 1;
							n4.setState({});
						};
					})(o4),
					"function" == typeof r4.type ? r4.type.displayName || r4.type.name : "",
				);
		}
		y4 = o4;
		A3(t4);
	}
});
/** @line 1 */
(function (n3, i4) {
	A3();
	y4 = void 0;
	var r4;
	if ("string" == typeof i4.type && (r4 = i4.__e)) {
		var t4 = i4.__np,
			o4 = i4.props,
			f4 = r4.U;
		if (f4)
			for (var e4 in f4) {
				var u4 = f4[e4];
				if (!(void 0 === u4 || (t4 && e4 in t4))) {
					u4.d();
					f4[e4] = void 0;
				}
			}
		if (t4) {
			if (!f4) {
				f4 = {};
				r4.U = f4;
			}
			for (var a4 in t4) {
				var c4 = f4[a4],
					v4 = t4[a4];
				if (void 0 === c4) {
					c4 = S3(r4, a4, v4, o4);
					f4[a4] = c4;
				} else c4.o(v4, o4);
			}
		}
	}
	n3(i4);
});
/** @line 1 */
(function (n3, i4) {
	if ("string" == typeof i4.type) {
		var r4 = i4.__e;
		if (r4) {
			var t4 = r4.U;
			if (t4) {
				r4.U = void 0;
				for (var o4 in t4) {
					var f4 = t4[o4];
					if (f4) f4.d();
				}
			}
		}
		var e4 = i4.__np;
		if (e4) {
			var u4 = i4.props;
			for (var a4 in e4) u4[a4] = e4[a4];
		}
		i4.__np = void 0;
	} else {
		var c4 = i4.__c;
		if (c4) {
			c4.__$f |= 8;
			var v4 = c4.__$u;
			if (v4) {
				c4.__$u = void 0;
				v4.d();
			}
			var s3 = c4.__$m;
			if (s3) {
				c4.__$m = void 0;
				var l4;
				while ((l4 = s3.pop())) if (l4[Symbol.dispose]) l4[Symbol.dispose]();
			}
		}
	}
	n3(i4);
});
/** @line 1 */
(function (n3) {
	var i4 = function () {
			clearTimeout(r4);
			cancelAnimationFrame(t4);
			n3();
		},
		r4 = setTimeout(i4, 35),
		t4 = requestAnimationFrame(i4);
});
/** @line 1 */
(function (t, e) {
	if ((Y(), (L = void 0), typeof e.type == "string")) {
		var n,
			i = e.props;
		for (var _ in i)
			if (_ !== "children") {
				var o = i[_];
				o instanceof b && (n || (e.__np = n = {}), (n[_] = o), (i[_] = o.peek()));
			}
	}
	t(e);
});
/** @line 1 */
(function (t, e) {
	if ((t(e), e.type !== B)) {
		Y();
		var n,
			i = e.__c;
		(i &&
			((i.__$f &= -2),
			(n = i.__$u) === void 0 &&
				(i.__$u = n =
					(function (_, o) {
						var r;
						return (
							T(
								function () {
									r = this;
								},
								{ name: o },
							),
							(r.c = _),
							r
						);
					})(
						(function (_) {
							return function () {
								var o;
								(jt && ((o = this.y) == null || o.call(this)), (_.__$f |= 1), _.setState({}));
							};
						})(i),
						typeof e.type == "function" ? e.type.displayName || e.type.name : "",
					))),
			(L = i),
			Y(n));
	}
});
/** @line 1 */
(function (t, e) {
	(Y(), (L = void 0));
	var n;
	if (typeof e.type == "string" && (n = e.__e)) {
		var i = e.__np,
			_ = e.props,
			o = n.U;
		if (o)
			for (var r in o) {
				var f = o[r];
				f === void 0 || (i && r in i) || (f.d(), (o[r] = void 0));
			}
		if (i) {
			o || ((o = {}), (n.U = o));
			for (var a in i) {
				var c = o[a],
					s = i[a];
				c === void 0 ? ((c = Ot(n, a, s, _)), (o[a] = c)) : c.o(s, _);
			}
		}
	}
	t(e);
});
/** @line 1 */
(function (t, e) {
	if (typeof e.type == "string") {
		var n = e.__e;
		if (n) {
			var i = n.U;
			if (i) {
				n.U = void 0;
				for (var _ in i) {
					var o = i[_];
					o && o.d();
				}
			}
		}
		var r = e.__np;
		if (r) {
			var f = e.props;
			for (var a in r) f[a] = r[a];
		}
		e.__np = void 0;
	} else {
		var c = e.__c;
		if (c) {
			c.__$f |= 8;
			var s = c.__$u;
			s && ((c.__$u = void 0), s.d());
			var m = c.__$m;
			if (m) {
				c.__$m = void 0;
				for (var p; (p = m.pop());) p[Symbol.dispose] && p[Symbol.dispose]();
			}
		}
	}
	t(e);
});
/** @line 1 */
(function (t) {
	var e = function () {
			(clearTimeout(n), cancelAnimationFrame(i), t());
		},
		n = setTimeout(e, 35),
		i = requestAnimationFrame(e);
});
/** @line 1 */
(function (t, n) {
	if ((tR(), (p = void 0), "string" == typeof n.type)) {
		var e,
			i = n.props;
		for (var r in i)
			if ("children" !== r) {
				var o = i[r];
				o instanceof tS && (e || (n.__np = e = {}), (e[r] = o), (i[r] = o.peek()));
			}
	}
	t(n);
});
/** @line 1 */
(function (t, n) {
	if ((t(n), n.type !== U)) {
		tR();
		var e,
			i,
			r = n.__c;
		(r &&
			((r.__$f &= -2),
			void 0 === (i = r.__$u) &&
				(tC(
					function () {
						e = this;
					},
					{ name: "function" == typeof n.type ? n.type.displayName || n.type.name : "" },
				),
				(e.c = function () {
					var t;
					(tE && (null == (t = this.y) || t.call(this)), (r.__$f |= 1), r.setState({}));
				}),
				(r.__$u = i = e))),
			(p = r),
			tR(i));
	}
});
/** @line 1 */
(function (t, n) {
	if ((tR(), (p = void 0), "string" == typeof n.type && (e = n.__e))) {
		var e,
			i = n.__np,
			r = n.props,
			o = e.U;
		if (o)
			for (var _ in o) {
				var u = o[_];
				void 0 === u || (i && _ in i) || (u.d(), (o[_] = void 0));
			}
		if (i)
			for (var f in (o || ((o = {}), (e.U = o)), i)) {
				var s = o[f],
					c = i[f];
				void 0 === s
					? ((s = (function (t, n, e, i) {
							var r = n in t && void 0 === t.ownerSVGElement,
								o = tk(e);
							return {
								o: function (t, n) {
									((o.value = t), (i = n));
								},
								d: tC(function () {
									this.N = tX;
									var e = o.value.value;
									i[n] !== e &&
										((i[n] = e),
										r
											? (t[n] = e)
											: null != e && (!1 !== e || "-" === n[4])
												? t.setAttribute(n, e)
												: t.removeAttribute(n));
								}),
							};
						})(e, f, c, r)),
						(o[f] = s))
					: s.o(c, r);
			}
	}
	t(n);
});
/** @line 1 */
(function (t, n) {
	if ("string" == typeof n.type) {
		var e = n.__e;
		if (e) {
			var i = e.U;
			if (i)
				for (var r in ((e.U = void 0), i)) {
					var o = i[r];
					o && o.d();
				}
		}
		var _ = n.__np;
		if (_) {
			var u = n.props;
			for (var f in _) u[f] = _[f];
		}
		n.__np = void 0;
	} else {
		var s = n.__c;
		if (s) {
			s.__$f |= 8;
			var c,
				a = s.__$u;
			a && ((s.__$u = void 0), a.d());
			var l = s.__$m;
			if (l) for (s.__$m = void 0; (c = l.pop());) c[Symbol.dispose] && c[Symbol.dispose]();
		}
	}
	t(n);
});
/** @line 1 */
(function (n4) {
	return function () {
		var i4;
		if (b2) null == (i4 = this.y) || i4.call(this);
		n4.__$f |= 1;
		n4.setState({});
	};
});
/** @line 1 */
(function (_) {
	return function () {
		var o;
		(jt && ((o = this.y) == null || o.call(this)), (_.__$f |= 1), _.setState({}));
	};
});
/** @line 1 */
(function () {
	var i4;
	if (b2) null == (i4 = this.y) || i4.call(this);
	n4.__$f |= 1;
	n4.setState({});
});
/** @line 1 */
(function () {
	var o;
	(jt && ((o = this.y) == null || o.call(this)), (_.__$f |= 1), _.setState({}));
});
/** @line 1 */
(function () {
	var t;
	(tE && (null == (t = this.y) || t.call(this)), (r.__$f |= 1), r.setState({}));
});
/** @line 1 */
(function A3(n3) {
	if (_4) {
		var i4 = _4;
		_4 = void 0;
		i4();
	}
	_4 = n3 && n3.S();
});
/** @line 1 */
(function Y(t) {
	if (he) {
		var e = he;
		((he = void 0), e());
	}
	he = t && t.S();
});
/** @line 1 */
(function D2(n3) {
	var i4 = y4,
		r4 = A2(function () {
			var r5 = f3(function () {
				return n3();
			});
			if (i4) (i4.__$m || (i4.__$m = [])).push(r5);
			return r5;
		}, []),
		t4 = _2(false);
	d2(
		function () {
			var n4 = r4[Symbol.dispose];
			if (n4) {
				if (t4.current) {
					t4.current = false;
					n4(r4, 1);
				}
				return function () {
					if (!(i4 && 8 & i4.__$f)) {
						t4.current = true;
						n4(r4, 0);
					}
				};
			}
		},
		[r4],
	);
	return r4;
});
/** @line 1 */
(function Vt(t) {
	var e = L,
		n = j(function () {
			var _ = $(function () {
				return t();
			});
			return (e && (e.__$m || (e.__$m = [])).push(_), _);
		}, []),
		i = Q(!1);
	return (
		Ce(
			function () {
				var _ = n[Symbol.dispose];
				if (_)
					return (
						i.current && ((i.current = !1), _(n, 1)),
						function () {
							(e && 8 & e.__$f) || ((i.current = !0), _(n, 0));
						}
					);
			},
			[n],
		),
		n
	);
});
/** @line 1 */
(function () {
	var r5 = f3(function () {
		return n3();
	});
	if (i4) (i4.__$m || (i4.__$m = [])).push(r5);
	return r5;
});
/** @line 1 */
(function () {
	var n4 = r4[Symbol.dispose];
	if (n4) {
		if (t4.current) {
			t4.current = false;
			n4(r4, 1);
		}
		return function () {
			if (!(i4 && 8 & i4.__$f)) {
				t4.current = true;
				n4(r4, 0);
			}
		};
	}
});
/** @line 1 */
(function () {
	var _ = $(function () {
		return t();
	});
	return (e && (e.__$m || (e.__$m = [])).push(_), _);
});
/** @line 1 */
(function () {
	var _ = n[Symbol.dispose];
	if (_)
		return (
			i.current && ((i.current = !1), _(n, 1)),
			function () {
				(e && 8 & e.__$f) || ((i.current = !0), _(n, 0));
			}
		);
});
/** @line 1 */
(function S3(n3, i4, r4, t4) {
	var o4 = i4 in n3 && void 0 === n3.ownerSVGElement,
		f4 = y3(r4);
	return {
		o: function (n4, i5) {
			f4.value = n4;
			t4 = i5;
		},
		d: x3(function () {
			this.N = C4;
			var r5 = f4.value.value;
			if (t4[i4] !== r5) {
				t4[i4] = r5;
				if (o4) n3[i4] = r5;
				else if (null != r5 && (false !== r5 || "-" === i4[4])) n3.setAttribute(i4, r5);
				else n3.removeAttribute(i4);
			}
		}),
	};
});
/** @line 1 */
(function Ot(t, e, n, i) {
	var _ = e in t && t.ownerSVGElement === void 0,
		o = z(n);
	return {
		o: function (r, f) {
			((o.value = r), (i = f));
		},
		d: T(function () {
			this.N = dt;
			var r = o.value.value;
			i[e] !== r &&
				((i[e] = r),
				_
					? (t[e] = r)
					: r != null && (r !== !1 || e[4] === "-")
						? t.setAttribute(e, r)
						: t.removeAttribute(e));
		}),
	};
});
/** @line 1 */
(function () {
	this.N = C4;
	var r5 = f4.value.value;
	if (t4[i4] !== r5) {
		t4[i4] = r5;
		if (o4) n3[i4] = r5;
		else if (null != r5 && (false !== r5 || "-" === i4[4])) n3.setAttribute(i4, r5);
		else n3.removeAttribute(i4);
	}
});
/** @line 1 */
(function () {
	this.N = dt;
	var r = o.value.value;
	i[e] !== r &&
		((i[e] = r),
		_
			? (t[e] = r)
			: r != null && (r !== !1 || e[4] === "-")
				? t.setAttribute(e, r)
				: t.removeAttribute(e));
});
/** @line 1 */
(function () {
	this.N = tX;
	var e = o.value.value;
	i[n] !== e &&
		((i[n] = e),
		r
			? (t[n] = e)
			: null != e && (!1 !== e || "-" === n[4])
				? t.setAttribute(n, e)
				: t.removeAttribute(n));
});
/** @line 1 */
(function T3(n3, i4) {
	var r4 = _2("function" == typeof n3 ? n3 : void 0);
	if ("function" == typeof n3) r4.current = n3;
	var t4 = A2(function () {
			return "function" == typeof n3 ? y3(false) : void 0;
		}, []),
		o4 = A2(function () {
			return t4
				? T2(function () {
						return t4.value ? r4.current() : new Promise(function () {});
					}, i4)
				: void 0;
		}, []),
		a4 = o4 || n3;
	d2(
		function () {
			if (o4 && t4) {
				t4.value = true;
				return function () {
					t4.value = false;
				};
			}
		},
		[a4],
	);
	if (false !== (null == i4 ? void 0 : i4.throwOnError) && a4.failed.value) {
		var c4 = a4.error.value;
		throw void 0 === c4 ? new Error("Async computed failed without an error") : c4;
	}
	if (void 0 === o4 && null != i4 && i4.suspend && !a4.settled.value && a4.settlement)
		throw a4.settlement;
	return a4;
});
/** @line 1 */
(function Dt(t, e) {
	var n = Q(typeof t == "function" ? t : void 0);
	typeof t == "function" && (n.current = t);
	var i = j(function () {
			return typeof t == "function" ? z(!1) : void 0;
		}, []),
		_ = j(function () {
			return i
				? ve(function () {
						return i.value ? n.current() : new Promise(function () {});
					}, e)
				: void 0;
		}, []),
		o = _ || t;
	if (
		(Ce(
			function () {
				if (_ && i)
					return (
						(i.value = !0),
						function () {
							i.value = !1;
						}
					);
			},
			[o],
		),
		e?.throwOnError !== !1 && o.failed.value)
	) {
		var r = o.error.value;
		throw r === void 0 ? new Error("Async computed failed without an error") : r;
	}
	if (_ === void 0 && e != null && e.suspend && !o.settled.value && o.settlement)
		throw o.settlement;
	return o;
});
/** @line 1 */
(function tV(t, n) {
	var e = tt("function" == typeof t ? t : void 0);
	"function" == typeof t && (e.current = t);
	var i = tn(function () {
			return "function" == typeof t ? tk(!1) : void 0;
		}, []),
		r = tn(function () {
			return i
				? tF(function () {
						return i.value ? e.current() : new Promise(function () {});
					}, n)
				: void 0;
		}, []),
		o = r || t;
	if (
		(Y(
			function () {
				if (r && i)
					return (
						(i.value = !0),
						function () {
							i.value = !1;
						}
					);
			},
			[o],
		),
		!1 !== (null == n ? void 0 : n.throwOnError) && o.failed.value)
	) {
		var _ = o.error.value;
		throw void 0 === _ ? Error("Async computed failed without an error") : _;
	}
	if (void 0 === r && null != n && n.suspend && !o.settled.value && o.settlement)
		throw o.settlement;
	return o;
});
/** @line 1 */
(function q(n3) {
	var i4 = this,
		r4 = n3.data,
		t4 = useSignal(r4);
	t4.name = "ReactiveDom";
	t4.value = r4;
	var e4 = A2(function () {
			var n4 = i4,
				r5 = i4.__v;
			while ((r5 = r5.__))
				if (r5.__c) {
					r5.__c.__$f |= 4;
					break;
				}
			var f4 = p2(function () {
					var n5 = t4.value.value;
					return 0 === n5 ? 0 : true === n5 ? "" : n5 || "";
				}),
				e5 = p2(function () {
					return !Array.isArray(f4.value) && !r(f4.value);
				}),
				u5 = x3(function () {
					this.N = C4;
					if (e5.value) {
						var i5 = f4.value;
						if (n4.__v && n4.__v.__e && 3 === n4.__v.__e.nodeType) n4.__v.__e.data = i5;
					}
				}),
				a5 = i4.__$u.d;
			i4.__$u.d = function () {
				u5();
				a5.call(this);
			};
			return [e5, f4];
		}, []),
		u4 = e4[0],
		a4 = e4[1];
	return u4.value ? a4.peek() : a4.value;
});
/** @line 1 */
(function ht(t) {
	var e = this,
		n = t.data,
		i = pt(n);
	((i.name = "ReactiveDom"), (i.value = n));
	var _ = j(function () {
			for (var f = e, a = e.__v; (a = a.__);)
				if (a.__c) {
					a.__c.__$f |= 4;
					break;
				}
			var c = G(function () {
					var u = i.value.value;
					return u === 0 ? 0 : u === !0 ? "" : u || "";
				}),
				s = G(function () {
					return !Array.isArray(c.value) && !me(c.value);
				}),
				m = T(function () {
					if (((this.N = dt), s.value)) {
						var u = c.value;
						f.__v && f.__v.__e && f.__v.__e.nodeType === 3 && (f.__v.__e.data = u);
					}
				}),
				p = e.__$u.d;
			return (
				(e.__$u.d = function () {
					(m(), p.call(this));
				}),
				[s, c]
			);
		}, []),
		o = _[0],
		r = _[1];
	return o.value ? r.peek() : r.value;
});
/** @line 1 */
(function () {
	var n4 = i4,
		r5 = i4.__v;
	while ((r5 = r5.__))
		if (r5.__c) {
			r5.__c.__$f |= 4;
			break;
		}
	var f4 = p2(function () {
			var n5 = t4.value.value;
			return 0 === n5 ? 0 : true === n5 ? "" : n5 || "";
		}),
		e5 = p2(function () {
			return !Array.isArray(f4.value) && !r(f4.value);
		}),
		u5 = x3(function () {
			this.N = C4;
			if (e5.value) {
				var i5 = f4.value;
				if (n4.__v && n4.__v.__e && 3 === n4.__v.__e.nodeType) n4.__v.__e.data = i5;
			}
		}),
		a5 = i4.__$u.d;
	i4.__$u.d = function () {
		u5();
		a5.call(this);
	};
	return [e5, f4];
});
/** @line 1 */
(function () {
	for (var f = e, a = e.__v; (a = a.__);)
		if (a.__c) {
			a.__c.__$f |= 4;
			break;
		}
	var c = G(function () {
			var u = i.value.value;
			return u === 0 ? 0 : u === !0 ? "" : u || "";
		}),
		s = G(function () {
			return !Array.isArray(c.value) && !me(c.value);
		}),
		m = T(function () {
			if (((this.N = dt), s.value)) {
				var u = c.value;
				f.__v && f.__v.__e && f.__v.__e.nodeType === 3 && (f.__v.__e.data = u);
			}
		}),
		p = e.__$u.d;
	return (
		(e.__$u.d = function () {
			(m(), p.call(this));
		}),
		[s, c]
	);
});
/** @line 1 */
(function () {
	this.N = C4;
	if (e5.value) {
		var i5 = f4.value;
		if (n4.__v && n4.__v.__e && 3 === n4.__v.__e.nodeType) n4.__v.__e.data = i5;
	}
});
/** @line 1 */
(function () {
	if (((this.N = dt), s.value)) {
		var u = c.value;
		f.__v && f.__v.__e && f.__v.__e.nodeType === 3 && (f.__v.__e.data = u);
	}
});
/** @line 1 */
(function () {
	if (((this.N = tX), r.value)) {
		var t = e.value;
		n.__v && n.__v.__e && 3 === n.__v.__e.nodeType && (n.__v.__e.data = t);
	}
});
/** @line 1 */
(function (n3, i4) {
	if (this.__R) return true;
	var r4 = this.__$u,
		t4 = r4 && void 0 !== r4.s;
	for (var o4 in i4) return true;
	if (this.__f || ("boolean" == typeof this.u && true === this.u)) {
		var f4 = 2 & this.__$f;
		if (!(t4 || f4 || 4 & this.__$f)) return true;
		if (1 & this.__$f) return true;
	} else {
		if (!(t4 || 4 & this.__$f)) return true;
		if (3 & this.__$f) return true;
	}
	for (var e4 in n3) if ("__source" !== e4 && n3[e4] !== this.props[e4]) return true;
	for (var u4 in this.props) if (!(u4 in n3)) return true;
	return false;
});
/** @line 1 */
(function (t, e) {
	if (this.__R) return !0;
	var n = this.__$u,
		i = n && n.s !== void 0;
	for (var _ in e) return !0;
	if (this.__f || (typeof this.u == "boolean" && this.u === !0)) {
		var o = 2 & this.__$f;
		if (!(i || o || 4 & this.__$f) || 1 & this.__$f) return !0;
	} else if (!(i || 4 & this.__$f) || 3 & this.__$f) return !0;
	for (var r in t) if (r !== "__source" && t[r] !== this.props[r]) return !0;
	for (var f in this.props) if (!(f in t)) return !0;
	return !1;
});
/** @line 1 */
(function (t, n) {
	if (this.__R) return !0;
	var e = this.__$u,
		i = e && void 0 !== e.s;
	for (var r in n) return !0;
	if (this.__f || ("boolean" == typeof this.u && !0 === this.u)) {
		var o = 2 & this.__$f;
		if (!(i || o || 4 & this.__$f) || 1 & this.__$f) return !0;
	} else if (!(i || 4 & this.__$f) || 3 & this.__$f) return !0;
	for (var _ in t) if ("__source" !== _ && t[_] !== this.props[_]) return !0;
	for (var u in this.props) if (!(u in t)) return !0;
	return !1;
});
/** @line 1 */
(function useComputed(n3, i4) {
	var r4 = _2(n3);
	r4.current = n3;
	y4.__$f |= 4;
	return A2(function () {
		return p2(function () {
			return r4.current();
		}, i4);
	}, []);
});
/** @line 1 */
(function Ht(t, e) {
	var n = Q(t);
	return (
		(n.current = t),
		(L.__$f |= 4),
		j(function () {
			return G(function () {
				return n.current();
			}, e);
		}, [])
	);
});
/** @line 1 */
(function useSignalEffect(n3, i4) {
	var r4 = _2(n3);
	r4.current = n3;
	var t4 = y4;
	y2(function () {
		return x3(function () {
			this.N = R;
			if (!(t4 && 8 & t4.__$f)) return r4.current();
		}, i4);
	}, []);
});
/** @line 1 */
(function It(t, e) {
	var n = Q(t);
	n.current = t;
	var i = L;
	it(function () {
		return T(function () {
			if (((this.N = qt), !(i && 8 & i.__$f))) return n.current();
		}, e);
	}, []);
});
/** @line 1 */
(function () {
	return x3(function () {
		this.N = R;
		if (!(t4 && 8 & t4.__$f)) return r4.current();
	}, i4);
});
/** @line 1 */
(function () {
	return T(function () {
		if (((this.N = qt), !(i && 8 & i.__$f))) return n.current();
	}, e);
});
