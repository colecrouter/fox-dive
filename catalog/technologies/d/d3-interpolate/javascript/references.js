// Reference data only. Adapted from readable and minified builds, with isolated function wrappers and formatting.
// See REFERENCES-LICENSE.txt for upstream notices.
/**
 * @package d3-interpolate
 * @version 3.0.2
 * @source https://unpkg.com/d3-interpolate@3.0.2/dist/d3-interpolate.mjs
 * @license ISC
 */
/** @line 12 */
(function basis$1(values) {
	var n = values.length - 1;
	return function (t) {
		var i = t <= 0 ? (t = 0) : t >= 1 ? ((t = 1), n - 1) : Math.floor(t * n),
			v1 = values[i],
			v2 = values[i + 1],
			v0 = i > 0 ? values[i - 1] : 2 * v1 - v2,
			v3 = i < n - 1 ? values[i + 2] : 2 * v2 - v1;
		return basis((t - i / n) * n, v0, v1, v2, v3);
	};
});
/** @line 14 */
(function (t) {
	var i = t <= 0 ? (t = 0) : t >= 1 ? ((t = 1), n - 1) : Math.floor(t * n),
		v1 = values[i],
		v2 = values[i + 1],
		v0 = i > 0 ? values[i - 1] : 2 * v1 - v2,
		v3 = i < n - 1 ? values[i + 2] : 2 * v2 - v1;
	return basis((t - i / n) * n, v0, v1, v2, v3);
});
/** @line 24 */
(function basisClosed(values) {
	var n = values.length;
	return function (t) {
		var i = Math.floor(((t %= 1) < 0 ? ++t : t) * n),
			v0 = values[(i + n - 1) % n],
			v1 = values[i % n],
			v2 = values[(i + 1) % n],
			v3 = values[(i + 2) % n];
		return basis((t - i / n) * n, v0, v1, v2, v3);
	};
});
/** @line 26 */
(function (t) {
	var i = Math.floor(((t %= 1) < 0 ? ++t : t) * n),
		v0 = values[(i + n - 1) % n],
		v1 = values[i % n],
		v2 = values[(i + 1) % n],
		v3 = values[(i + 2) % n];
	return basis((t - i / n) * n, v0, v1, v2, v3);
});
/** @line 44 */
(function exponential(a, b, y) {
	return (
		(a = Math.pow(a, y)),
		(b = Math.pow(b, y) - a),
		(y = 1 / y),
		function (t) {
			return Math.pow(a + t * b, y);
		}
	);
});
/** @line 50 */
(function hue$1(a, b) {
	var d = b - a;
	return d
		? linear(a, d > 180 || d < -180 ? d - 360 * Math.round(d / 360) : d)
		: constant(isNaN(a) ? b : a);
});
/** @line 55 */
(function gamma(y) {
	return (y = +y) === 1
		? nogamma
		: function (a, b) {
				return b - a ? exponential(a, b, y) : constant(isNaN(a) ? b : a);
			};
});
/** @line 55 */
(function Nn(e) {
	return (e = +e) == 1
		? g
		: function (n, r) {
				return r - n ? Mn(n, r, e) : F(isNaN(n) ? r : n);
			};
});
/** @line 56 */
(function (t, e) {
	var r, a, i;
	return e - t
		? ((r = t),
			(a = e),
			(r = Math.pow(r, (i = n))),
			(a = Math.pow(a, i) - r),
			(i = 1 / i),
			function (t) {
				return Math.pow(r + t * a, i);
			})
		: ts(isNaN(t) ? e : t);
});
/** @line 66 */
(function rgbGamma(y) {
	var color2 = gamma(y);
	function rgb3(start, end) {
		var r = color2((start = rgb(start)).r, (end = rgb(end)).r),
			g = color2(start.g, end.g),
			b = color2(start.b, end.b),
			opacity = nogamma(start.opacity, end.opacity);
		return function (t) {
			start.r = r(t);
			start.g = g(t);
			start.b = b(t);
			start.opacity = opacity(t);
			return start + "";
		};
	}
	rgb3.gamma = rgbGamma;
	return rgb3;
});
/** @line 66 */
(function e(n) {
	var r = Nn(n);
	function t(i, f) {
		var a = r((i = j(i)).r, (f = j(f)).r),
			l = r(i.g, f.g),
			o = r(i.b, f.b),
			s = g(i.opacity, f.opacity);
		return function (u) {
			return ((i.r = a(u)), (i.g = l(u)), (i.b = o(u)), (i.opacity = s(u)), i + "");
		};
	}
	return ((t.gamma = e), t);
});
/** @line 69 */
(function rgb3(start, end) {
	var r = color2((start = rgb(start)).r, (end = rgb(end)).r),
		g = color2(start.g, end.g),
		b = color2(start.b, end.b),
		opacity = nogamma(start.opacity, end.opacity);
	return function (t) {
		start.r = r(t);
		start.g = g(t);
		start.b = b(t);
		start.opacity = opacity(t);
		return start + "";
	};
});
/** @line 69 */
(function t(i, f) {
	var a = r((i = j(i)).r, (f = j(f)).r),
		l = r(i.g, f.g),
		o = r(i.b, f.b),
		s = g(i.opacity, f.opacity);
	return function (u) {
		return ((i.r = a(u)), (i.g = l(u)), (i.b = o(u)), (i.opacity = s(u)), i + "");
	};
});
/** @line 74 */
(function (t) {
	start.r = r(t);
	start.g = g(t);
	start.b = b(t);
	start.opacity = opacity(t);
	return start + "";
});
/** @line 74 */
(function (u) {
	return ((i.r = a(u)), (i.g = l(u)), (i.b = o(u)), (i.opacity = s(u)), i + "");
});
/** @line 88 */
(function rgbSpline(spline) {
	return function (colors) {
		var n = colors.length,
			r = new Array(n),
			g = new Array(n),
			b = new Array(n),
			i,
			color2;
		for (i = 0; i < n; ++i) {
			color2 = rgb(colors[i]);
			r[i] = color2.r || 0;
			g[i] = color2.g || 0;
			b[i] = color2.b || 0;
		}
		r = spline(r);
		g = spline(g);
		b = spline(b);
		color2.opacity = 1;
		return function (t) {
			color2.r = r(t);
			color2.g = g(t);
			color2.b = b(t);
			return color2 + "";
		};
	};
});
/** @line 88 */
(function Qe(e) {
	return function (n) {
		var r = n.length,
			t = new Array(r),
			i = new Array(r),
			f = new Array(r),
			a,
			l;
		for (a = 0; a < r; ++a)
			((l = j(n[a])), (t[a] = l.r || 0), (i[a] = l.g || 0), (f[a] = l.b || 0));
		return (
			(t = e(t)),
			(i = e(i)),
			(f = e(f)),
			(l.opacity = 1),
			function (o) {
				return ((l.r = t(o)), (l.g = i(o)), (l.b = f(o)), l + "");
			}
		);
	};
});
/** @line 88 */
(function tp(t) {
	return function (e) {
		var n,
			r,
			a = e.length,
			i = Array(a),
			o = Array(a),
			u = Array(a);
		for (n = 0; n < a; ++n)
			((r = q(e[n])), (i[n] = r.r || 0), (o[n] = r.g || 0), (u[n] = r.b || 0));
		return (
			(i = t(i)),
			(o = t(o)),
			(u = t(u)),
			(r.opacity = 1),
			function (t) {
				return ((r.r = i(t)), (r.g = o(t)), (r.b = u(t)), r + "");
			}
		);
	};
});
/** @line 89 */
(function (colors) {
	var n = colors.length,
		r = new Array(n),
		g = new Array(n),
		b = new Array(n),
		i,
		color2;
	for (i = 0; i < n; ++i) {
		color2 = rgb(colors[i]);
		r[i] = color2.r || 0;
		g[i] = color2.g || 0;
		b[i] = color2.b || 0;
	}
	r = spline(r);
	g = spline(g);
	b = spline(b);
	color2.opacity = 1;
	return function (t) {
		color2.r = r(t);
		color2.g = g(t);
		color2.b = b(t);
		return color2 + "";
	};
});
/** @line 89 */
(function (n) {
	var r = n.length,
		t = new Array(r),
		i = new Array(r),
		f = new Array(r),
		a,
		l;
	for (a = 0; a < r; ++a) ((l = j(n[a])), (t[a] = l.r || 0), (i[a] = l.g || 0), (f[a] = l.b || 0));
	return (
		(t = e(t)),
		(i = e(i)),
		(f = e(f)),
		(l.opacity = 1),
		function (o) {
			return ((l.r = t(o)), (l.g = i(o)), (l.b = f(o)), l + "");
		}
	);
});
/** @line 89 */
(function (e) {
	var n,
		r,
		a = e.length,
		i = Array(a),
		o = Array(a),
		u = Array(a);
	for (n = 0; n < a; ++n) ((r = q(e[n])), (i[n] = r.r || 0), (o[n] = r.g || 0), (u[n] = r.b || 0));
	return (
		(i = t(i)),
		(o = t(o)),
		(u = t(u)),
		(r.opacity = 1),
		function (t) {
			return ((r.r = i(t)), (r.g = o(t)), (r.b = u(t)), r + "");
		}
	);
});
/** @line 105 */
(function (t) {
	color2.r = r(t);
	color2.g = g(t);
	color2.b = b(t);
	return color2 + "";
});
/** @line 105 */
(function (o) {
	return ((l.r = t(o)), (l.g = i(o)), (l.b = f(o)), l + "");
});
/** @line 117 */
(function numberArray(a, b) {
	if (!b) b = [];
	var n = a ? Math.min(b.length, a.length) : 0,
		c = b.slice(),
		i;
	return function (t) {
		for (i = 0; i < n; ++i) c[i] = a[i] * (1 - t) + b[i] * t;
		return c;
	};
});
/** @line 117 */
(function pe(e, n) {
	n || (n = []);
	var r = e ? Math.min(n.length, e.length) : 0,
		t = n.slice(),
		i;
	return function (f) {
		for (i = 0; i < r; ++i) t[i] = e[i] * (1 - f) + n[i] * f;
		return t;
	};
});
/** @line 117 */
(function tb(t, e) {
	e || (e = []);
	var n,
		r = t ? Math.min(e.length, t.length) : 0,
		a = e.slice();
	return function (i) {
		for (n = 0; n < r; ++n) a[n] = t[n] * (1 - i) + e[n] * i;
		return a;
	};
});
/** @line 122 */
(function (t) {
	for (i = 0; i < n; ++i) c[i] = a[i] * (1 - t) + b[i] * t;
	return c;
});
/** @line 136 */
(function genericArray(a, b) {
	var nb = b ? b.length : 0,
		na = a ? Math.min(nb, a.length) : 0,
		x = new Array(na),
		c = new Array(nb),
		i;
	for (i = 0; i < na; ++i) x[i] = value(a[i], b[i]);
	for (; i < nb; ++i) c[i] = b[i];
	return function (t) {
		for (i = 0; i < na; ++i) c[i] = x[i](t);
		return c;
	};
});
/** @line 136 */
(function tw(t, e) {
	var n,
		r = e ? e.length : 0,
		a = t ? Math.min(r, t.length) : 0,
		i = Array(a),
		o = Array(r);
	for (n = 0; n < a; ++n) i[n] = tq(t[n], e[n]);
	for (; n < r; ++n) o[n] = e[n];
	return function (t) {
		for (n = 0; n < a; ++n) o[n] = i[n](t);
		return o;
	};
});
/** @line 152 */
(function date(a, b) {
	var d = /* @__PURE__ */ new Date();
	return (
		(a = +a),
		(b = +b),
		function (t) {
			return (d.setTime(a * (1 - t) + b * t), d);
		}
	);
});
/** @line 152 */
(function tm(t, e) {
	var n = new Date();
	return (
		(t *= 1),
		(e *= 1),
		function (r) {
			return (n.setTime(t * (1 - r) + e * r), n);
		}
	);
});
/** @line 159 */
(function number(a, b) {
	return (
		(a = +a),
		(b = +b),
		function (t) {
			return a * (1 - t) + b * t;
		}
	);
});
/** @line 165 */
(function object(a, b) {
	var i = {},
		c = {},
		k;
	if (a === null || typeof a !== "object") a = {};
	if (b === null || typeof b !== "object") b = {};
	for (k in b) {
		if (k in a) {
			i[k] = value(a[k], b[k]);
		} else {
			c[k] = b[k];
		}
	}
	return function (t) {
		for (k in i) c[k] = i[k](t);
		return c;
	};
});
/** @line 165 */
(function Je(e, n) {
	var r = {},
		t = {},
		i;
	((e === null || typeof e != "object") && (e = {}),
		(n === null || typeof n != "object") && (n = {}));
	for (i in n) i in e ? (r[i] = U(e[i], n[i])) : (t[i] = n[i]);
	return function (f) {
		for (i in r) t[i] = r[i](f);
		return t;
	};
});
/** @line 165 */
(function tM(t, e) {
	var n,
		r = {},
		a = {};
	for (n in ((null === t || "object" != typeof t) && (t = {}),
	(null === e || "object" != typeof e) && (e = {}),
	e))
		n in t ? (r[n] = tq(t[n], e[n])) : (a[n] = e[n]);
	return function (t) {
		for (n in r) a[n] = r[n](t);
		return a;
	};
});
/** @line 202 */
(function string(a, b) {
	var bi = (reA.lastIndex = reB.lastIndex = 0),
		am,
		bm,
		bs,
		i = -1,
		s = [],
		q = [];
	((a = a + ""), (b = b + ""));
	while ((am = reA.exec(a)) && (bm = reB.exec(b))) {
		if ((bs = bm.index) > bi) {
			bs = b.slice(bi, bs);
			if (s[i]) s[i] += bs;
			else s[++i] = bs;
		}
		if ((am = am[0]) === (bm = bm[0])) {
			if (s[i]) s[i] += bm;
			else s[++i] = bm;
		} else {
			s[++i] = null;
			q.push({ i, x: number(am, bm) });
		}
		bi = reB.lastIndex;
	}
	if (bi < b.length) {
		bs = b.slice(bi);
		if (s[i]) s[i] += bs;
		else s[++i] = bs;
	}
	return s.length < 2
		? q[0]
			? one(q[0].x)
			: zero(b)
		: ((b = q.length),
			function (t) {
				for (var i2 = 0, o; i2 < b; ++i2) s[(o = q[i2]).i] = o.x(t);
				return s.join("");
			});
});
/** @line 202 */
(function Ue(e, n) {
	var r = (xe.lastIndex = ce.lastIndex = 0),
		t,
		i,
		f,
		a = -1,
		l = [],
		o = [];
	for (e = e + "", n = n + ""; (t = xe.exec(e)) && (i = ce.exec(n));)
		((f = i.index) > r && ((f = n.slice(r, f)), l[a] ? (l[a] += f) : (l[++a] = f)),
			(t = t[0]) === (i = i[0])
				? l[a]
					? (l[a] += i)
					: (l[++a] = i)
				: ((l[++a] = null), o.push({ i: a, x: v(t, i) })),
			(r = ce.lastIndex));
	return (
		r < n.length && ((f = n.slice(r)), l[a] ? (l[a] += f) : (l[++a] = f)),
		l.length < 2
			? o[0]
				? qn(o[0].x)
				: kn(n)
			: ((n = o.length),
				function (s) {
					for (var u = 0, c; u < n; ++u) l[(c = o[u]).i] = c.x(s);
					return l.join("");
				})
	);
});
/** @line 202 */
(function tN(t, e) {
	var n,
		r,
		a,
		i,
		o,
		u = (t$.lastIndex = tk.lastIndex = 0),
		s = -1,
		f = [],
		l = [];
	for (t += "", e += ""; (a = t$.exec(t)) && (i = tk.exec(e));)
		((o = i.index) > u && ((o = e.slice(u, o)), f[s] ? (f[s] += o) : (f[++s] = o)),
			(a = a[0]) === (i = i[0])
				? f[s]
					? (f[s] += i)
					: (f[++s] = i)
				: ((f[++s] = null), l.push({ i: s, x: tv(a, i) })),
			(u = tk.lastIndex));
	return (
		u < e.length && ((o = e.slice(u)), f[s] ? (f[s] += o) : (f[++s] = o)),
		f.length < 2
			? l[0]
				? ((n = l[0].x),
					function (t) {
						return n(t) + "";
					})
				: ((r = e),
					function () {
						return r;
					})
			: ((e = l.length),
				function (t) {
					for (var n, r = 0; r < e; ++r) f[(n = l[r]).i] = n.x(t);
					return f.join("");
				})
	);
});
/** @line 244 */
(function (t) {
	for (var i2 = 0, o; i2 < b; ++i2) s[(o = q[i2]).i] = o.x(t);
	return s.join("");
});
/** @line 244 */
(function (t) {
	for (var n, r = 0; r < e; ++r) f[(n = l[r]).i] = n.x(t);
	return f.join("");
});
/** @line 250 */
(function value(a, b) {
	var t = typeof b,
		c;
	return b == null || t === "boolean"
		? constant(b)
		: (t === "number"
				? number
				: t === "string"
					? (c = color(b))
						? ((b = c), rgb2)
						: string
					: b instanceof color
						? rgb2
						: b instanceof Date
							? date
							: isNumberArray(b)
								? numberArray
								: Array.isArray(b)
									? genericArray
									: (typeof b.valueOf !== "function" && typeof b.toString !== "function") ||
										  isNaN(b)
										? object
										: number)(a, b);
});
/** @line 250 */
(function U(e, n) {
	var r = typeof n,
		t;
	return n == null || r === "boolean"
		? F(n)
		: (r === "number"
				? v
				: r === "string"
					? (t = S(n))
						? ((n = t), he)
						: Ue
					: n instanceof S
						? he
						: n instanceof Date
							? Fe
							: Ze(n)
								? pe
								: Array.isArray(n)
									? We
									: (typeof n.valueOf != "function" && typeof n.toString != "function") || isNaN(n)
										? Je
										: v)(e, n);
});
/** @line 250 */
(function tq(t, e) {
	var n,
		r = typeof e;
	return null == e || "boolean" === r
		? ts(e)
		: ("number" === r
				? tv
				: "string" === r
					? (n = M(e))
						? ((e = n), tc)
						: tN
					: e instanceof M
						? tc
						: e instanceof Date
							? tm
							: tx(e)
								? tb
								: Array.isArray(e)
									? tw
									: ("function" != typeof e.valueOf && "function" != typeof e.toString) || isNaN(e)
										? tM
										: tv)(t, e);
});
/** @line 263 */
(function discrete(range) {
	var n = range.length;
	return function (t) {
		return range[Math.max(0, Math.min(n - 1, Math.floor(t * n)))];
	};
});
/** @line 270 */
(function hue(a, b) {
	var i = hue$1(+a, +b);
	return function (t) {
		var x = i(t);
		return x - 360 * Math.floor(x / 360);
	};
});
/** @line 278 */
(function round(a, b) {
	return (
		(a = +a),
		(b = +b),
		function (t) {
			return Math.round(a * (1 - t) + b * t);
		}
	);
});
/** @line 278 */
(function tA(t, e) {
	return (
		(t *= 1),
		(e *= 1),
		function (n) {
			return Math.round(t * (1 - n) + e * n);
		}
	);
});
/** @line 295 */
(function decompose(a, b, c, d, e, f) {
	var scaleX, scaleY, skewX;
	if ((scaleX = Math.sqrt(a * a + b * b))) ((a /= scaleX), (b /= scaleX));
	if ((skewX = a * c + b * d)) ((c -= a * skewX), (d -= b * skewX));
	if ((scaleY = Math.sqrt(c * c + d * d))) ((c /= scaleY), (d /= scaleY), (skewX /= scaleY));
	if (a * d < b * c) ((a = -a), (b = -b), (skewX = -skewX), (scaleX = -scaleX));
	return {
		translateX: e,
		translateY: f,
		rotate: Math.atan2(b, a) * degrees2,
		skewX: Math.atan(skewX) * degrees2,
		scaleX,
		scaleY,
	};
});
/** @line 295 */
(function en(e, n, r, t, i, f) {
	var a, l, o;
	return (
		(a = Math.sqrt(e * e + n * n)) && ((e /= a), (n /= a)),
		(o = e * r + n * t) && ((r -= e * o), (t -= n * o)),
		(l = Math.sqrt(r * r + t * t)) && ((r /= l), (t /= l), (o /= l)),
		e * t < n * r && ((e = -e), (n = -n), (o = -o), (a = -a)),
		{
			translateX: i,
			translateY: f,
			rotate: Math.atan2(n, e) * Oe,
			skewX: Math.atan(o) * Oe,
			scaleX: a,
			scaleY: l,
		}
	);
});
/** @line 314 */
(function parseCss(value2) {
	const m = new (typeof DOMMatrix === "function" ? DOMMatrix : WebKitCSSMatrix)(value2 + "");
	return m.isIdentity ? identity : decompose(m.a, m.b, m.c, m.d, m.e, m.f);
});
/** @line 314 */
(function En(e) {
	let n = new (typeof DOMMatrix == "function" ? DOMMatrix : WebKitCSSMatrix)(e + "");
	return n.isIdentity ? ge : en(n.a, n.b, n.c, n.d, n.e, n.f);
});
/** @line 314 */
(function (t) {
	let e = new ("function" == typeof DOMMatrix ? DOMMatrix : WebKitCSSMatrix)(t + "");
	return e.isIdentity ? tE : tS(e.a, e.b, e.c, e.d, e.e, e.f);
});
/** @line 319 */
(function parseSvg(value2) {
	if (value2 == null) return identity;
	if (!svgNode) svgNode = document.createElementNS("http://www.w3.org/2000/svg", "g");
	svgNode.setAttribute("transform", value2);
	if (!(value2 = svgNode.transform.baseVal.consolidate())) return identity;
	value2 = value2.matrix;
	return decompose(value2.a, value2.b, value2.c, value2.d, value2.e, value2.f);
});
/** @line 319 */
(function Sn(e) {
	return e == null ||
		(W || (W = document.createElementNS("http://www.w3.org/2000/svg", "g")),
		W.setAttribute("transform", e),
		!(e = W.transform.baseVal.consolidate()))
		? ge
		: ((e = e.matrix), en(e.a, e.b, e.c, e.d, e.e, e.f));
});
/** @line 319 */
(function (e) {
	return null == e
		? tE
		: (t || (t = document.createElementNS("http://www.w3.org/2000/svg", "g")),
			  t.setAttribute("transform", e),
			  (e = t.transform.baseVal.consolidate()))
			? tS((e = e.matrix).a, e.b, e.c, e.d, e.e, e.f)
			: tE;
});
/** @line 328 */
(function interpolateTransform(parse, pxComma, pxParen, degParen) {
	function pop(s) {
		return s.length ? s.pop() + " " : "";
	}
	function translate(xa, ya, xb, yb, s, q) {
		if (xa !== xb || ya !== yb) {
			var i = s.push("translate(", null, pxComma, null, pxParen);
			q.push({ i: i - 4, x: number(xa, xb) }, { i: i - 2, x: number(ya, yb) });
		} else if (xb || yb) {
			s.push("translate(" + xb + pxComma + yb + pxParen);
		}
	}
	function rotate(a, b, s, q) {
		if (a !== b) {
			if (a - b > 180) b += 360;
			else if (b - a > 180) a += 360;
			q.push({ i: s.push(pop(s) + "rotate(", null, degParen) - 2, x: number(a, b) });
		} else if (b) {
			s.push(pop(s) + "rotate(" + b + degParen);
		}
	}
	function skewX(a, b, s, q) {
		if (a !== b) {
			q.push({ i: s.push(pop(s) + "skewX(", null, degParen) - 2, x: number(a, b) });
		} else if (b) {
			s.push(pop(s) + "skewX(" + b + degParen);
		}
	}
	function scale(xa, ya, xb, yb, s, q) {
		if (xa !== xb || ya !== yb) {
			var i = s.push(pop(s) + "scale(", null, ",", null, ")");
			q.push({ i: i - 4, x: number(xa, xb) }, { i: i - 2, x: number(ya, yb) });
		} else if (xb !== 1 || yb !== 1) {
			s.push(pop(s) + "scale(" + xb + "," + yb + ")");
		}
	}
	return function (a, b) {
		var s = [],
			q = [];
		((a = parse(a)), (b = parse(b)));
		translate(a.translateX, a.translateY, b.translateX, b.translateY, s, q);
		rotate(a.rotate, b.rotate, s, q);
		skewX(a.skewX, b.skewX, s, q);
		scale(a.scaleX, a.scaleY, b.scaleX, b.scaleY, s, q);
		a = b = null;
		return function (t) {
			var i = -1,
				n = q.length,
				o;
			while (++i < n) s[(o = q[i]).i] = o.x(t);
			return s.join("");
		};
	};
});
/** @line 328 */
(function nn(e, n, r, t) {
	function i(s) {
		return s.length ? s.pop() + " " : "";
	}
	function f(s, u, c, h, p, b) {
		if (s !== c || u !== h) {
			var d = p.push("translate(", null, n, null, r);
			b.push({ i: d - 4, x: v(s, c) }, { i: d - 2, x: v(u, h) });
		} else (c || h) && p.push("translate(" + c + n + h + r);
	}
	function a(s, u, c, h) {
		s !== u
			? (s - u > 180 ? (u += 360) : u - s > 180 && (s += 360),
				h.push({ i: c.push(i(c) + "rotate(", null, t) - 2, x: v(s, u) }))
			: u && c.push(i(c) + "rotate(" + u + t);
	}
	function l(s, u, c, h) {
		s !== u
			? h.push({ i: c.push(i(c) + "skewX(", null, t) - 2, x: v(s, u) })
			: u && c.push(i(c) + "skewX(" + u + t);
	}
	function o(s, u, c, h, p, b) {
		if (s !== c || u !== h) {
			var d = p.push(i(p) + "scale(", null, ",", null, ")");
			b.push({ i: d - 4, x: v(s, c) }, { i: d - 2, x: v(u, h) });
		} else (c !== 1 || h !== 1) && p.push(i(p) + "scale(" + c + "," + h + ")");
	}
	return function (s, u) {
		var c = [],
			h = [];
		return (
			(s = e(s)),
			(u = e(u)),
			f(s.translateX, s.translateY, u.translateX, u.translateY, c, h),
			a(s.rotate, u.rotate, c, h),
			l(s.skewX, u.skewX, c, h),
			o(s.scaleX, s.scaleY, u.scaleX, u.scaleY, c, h),
			(s = u = null),
			function (p) {
				for (var b = -1, d = h.length, $; ++b < d;) c[($ = h[b]).i] = $.x(p);
				return c.join("");
			}
		);
	};
});
/** @line 328 */
(function tj(t, e, n, r) {
	function a(t) {
		return t.length ? t.pop() + " " : "";
	}
	return function (i, o) {
		var u,
			s,
			f,
			l,
			h = [],
			c = [];
		return (
			(i = t(i)),
			(o = t(o)),
			!(function (t, r, a, i, o, u) {
				if (t !== a || r !== i) {
					var s = o.push("translate(", null, e, null, n);
					u.push({ i: s - 4, x: tv(t, a) }, { i: s - 2, x: tv(r, i) });
				} else (a || i) && o.push("translate(" + a + e + i + n);
			})(i.translateX, i.translateY, o.translateX, o.translateY, h, c),
			(u = i.rotate),
			u !== (s = o.rotate)
				? (u - s > 180 ? (s += 360) : s - u > 180 && (u += 360),
					c.push({ i: h.push(a(h) + "rotate(", null, r) - 2, x: tv(u, s) }))
				: s && h.push(a(h) + "rotate(" + s + r),
			(f = i.skewX),
			f !== (l = o.skewX)
				? c.push({ i: h.push(a(h) + "skewX(", null, r) - 2, x: tv(f, l) })
				: l && h.push(a(h) + "skewX(" + l + r),
			!(function (t, e, n, r, i, o) {
				if (t !== n || e !== r) {
					var u = i.push(a(i) + "scale(", null, ",", null, ")");
					o.push({ i: u - 4, x: tv(t, n) }, { i: u - 2, x: tv(e, r) });
				} else (1 !== n || 1 !== r) && i.push(a(i) + "scale(" + n + "," + r + ")");
			})(i.scaleX, i.scaleY, o.scaleX, o.scaleY, h, c),
			(i = o = null),
			function (t) {
				for (var e, n = -1, r = c.length; ++n < r;) h[(e = c[n]).i] = e.x(t);
				return h.join("");
			}
		);
	};
});
/** @line 328 */
(function (t, e, n, r, i, o) {
	if (t !== n || e !== r) {
		var u = i.push(a(i) + "scale(", null, ",", null, ")");
		o.push({ i: u - 4, x: tv(t, n) }, { i: u - 2, x: tv(e, r) });
	} else (1 !== n || 1 !== r) && i.push(a(i) + "scale(" + n + "," + r + ")");
});
/** @line 334 */
(function translate(xa, ya, xb, yb, s, q) {
	if (xa !== xb || ya !== yb) {
		var i = s.push("translate(", null, pxComma, null, pxParen);
		q.push({ i: i - 4, x: number(xa, xb) }, { i: i - 2, x: number(ya, yb) });
	} else if (xb || yb) {
		s.push("translate(" + xb + pxComma + yb + pxParen);
	}
});
/** @line 343 */
(function rotate(a, b, s, q) {
	if (a !== b) {
		if (a - b > 180) b += 360;
		else if (b - a > 180) a += 360;
		q.push({ i: s.push(pop(s) + "rotate(", null, degParen) - 2, x: number(a, b) });
	} else if (b) {
		s.push(pop(s) + "rotate(" + b + degParen);
	}
});
/** @line 343 */
(function a(s, u, c, h) {
	s !== u
		? (s - u > 180 ? (u += 360) : u - s > 180 && (s += 360),
			h.push({ i: c.push(i(c) + "rotate(", null, t) - 2, x: v(s, u) }))
		: u && c.push(i(c) + "rotate(" + u + t);
});
/** @line 352 */
(function skewX(a, b, s, q) {
	if (a !== b) {
		q.push({ i: s.push(pop(s) + "skewX(", null, degParen) - 2, x: number(a, b) });
	} else if (b) {
		s.push(pop(s) + "skewX(" + b + degParen);
	}
});
/** @line 352 */
(function l(s, u, c, h) {
	s !== u
		? h.push({ i: c.push(i(c) + "skewX(", null, t) - 2, x: v(s, u) })
		: u && c.push(i(c) + "skewX(" + u + t);
});
/** @line 360 */
(function scale(xa, ya, xb, yb, s, q) {
	if (xa !== xb || ya !== yb) {
		var i = s.push(pop(s) + "scale(", null, ",", null, ")");
		q.push({ i: i - 4, x: number(xa, xb) }, { i: i - 2, x: number(ya, yb) });
	} else if (xb !== 1 || yb !== 1) {
		s.push(pop(s) + "scale(" + xb + "," + yb + ")");
	}
});
/** @line 360 */
(function o(s, u, c, h, p, b) {
	if (s !== c || u !== h) {
		var d = p.push(i(p) + "scale(", null, ",", null, ")");
		b.push({ i: d - 4, x: v(s, c) }, { i: d - 2, x: v(u, h) });
	} else (c !== 1 || h !== 1) && p.push(i(p) + "scale(" + c + "," + h + ")");
});
/** @line 369 */
(function (a, b) {
	var s = [],
		q = [];
	((a = parse(a)), (b = parse(b)));
	translate(a.translateX, a.translateY, b.translateX, b.translateY, s, q);
	rotate(a.rotate, b.rotate, s, q);
	skewX(a.skewX, b.skewX, s, q);
	scale(a.scaleX, a.scaleY, b.scaleX, b.scaleY, s, q);
	a = b = null;
	return function (t) {
		var i = -1,
			n = q.length,
			o;
		while (++i < n) s[(o = q[i]).i] = o.x(t);
		return s.join("");
	};
});
/** @line 369 */
(function (s, u) {
	var c = [],
		h = [];
	return (
		(s = e(s)),
		(u = e(u)),
		f(s.translateX, s.translateY, u.translateX, u.translateY, c, h),
		a(s.rotate, u.rotate, c, h),
		l(s.skewX, u.skewX, c, h),
		o(s.scaleX, s.scaleY, u.scaleX, u.scaleY, c, h),
		(s = u = null),
		function (p) {
			for (var b = -1, d = h.length, $; ++b < d;) c[($ = h[b]).i] = $.x(p);
			return c.join("");
		}
	);
});
/** @line 369 */
(function (i, o) {
	var u,
		s,
		f,
		l,
		h = [],
		c = [];
	return (
		(i = t(i)),
		(o = t(o)),
		!(function (t, r, a, i, o, u) {
			if (t !== a || r !== i) {
				var s = o.push("translate(", null, e, null, n);
				u.push({ i: s - 4, x: tv(t, a) }, { i: s - 2, x: tv(r, i) });
			} else (a || i) && o.push("translate(" + a + e + i + n);
		})(i.translateX, i.translateY, o.translateX, o.translateY, h, c),
		(u = i.rotate),
		u !== (s = o.rotate)
			? (u - s > 180 ? (s += 360) : s - u > 180 && (u += 360),
				c.push({ i: h.push(a(h) + "rotate(", null, r) - 2, x: tv(u, s) }))
			: s && h.push(a(h) + "rotate(" + s + r),
		(f = i.skewX),
		f !== (l = o.skewX)
			? c.push({ i: h.push(a(h) + "skewX(", null, r) - 2, x: tv(f, l) })
			: l && h.push(a(h) + "skewX(" + l + r),
		!(function (t, e, n, r, i, o) {
			if (t !== n || e !== r) {
				var u = i.push(a(i) + "scale(", null, ",", null, ")");
				o.push({ i: u - 4, x: tv(t, n) }, { i: u - 2, x: tv(e, r) });
			} else (1 !== n || 1 !== r) && i.push(a(i) + "scale(" + n + "," + r + ")");
		})(i.scaleX, i.scaleY, o.scaleX, o.scaleY, h, c),
		(i = o = null),
		function (t) {
			for (var e, n = -1, r = c.length; ++n < r;) h[(e = c[n]).i] = e.x(t);
			return h.join("");
		}
	);
});
/** @line 378 */
(function (t) {
	var i = -1,
		n = q.length,
		o;
	while (++i < n) s[(o = q[i]).i] = o.x(t);
	return s.join("");
});
/** @line 378 */
(function (p) {
	for (var b = -1, d = h.length, $; ++b < d;) c[($ = h[b]).i] = $.x(p);
	return c.join("");
});
/** @line 378 */
(function (t) {
	for (var e, n = -1, r = c.length; ++n < r;) h[(e = c[n]).i] = e.x(t);
	return h.join("");
});
/** @line 403 */
(function zoomRho(rho, rho2, rho4) {
	function zoom2(p0, p1) {
		var ux0 = p0[0],
			uy0 = p0[1],
			w0 = p0[2],
			ux1 = p1[0],
			uy1 = p1[1],
			w1 = p1[2],
			dx = ux1 - ux0,
			dy = uy1 - uy0,
			d2 = dx * dx + dy * dy,
			i,
			S;
		if (d2 < epsilon2) {
			S = Math.log(w1 / w0) / rho;
			i = function (t) {
				return [ux0 + t * dx, uy0 + t * dy, w0 * Math.exp(rho * t * S)];
			};
		} else {
			var d1 = Math.sqrt(d2),
				b0 = (w1 * w1 - w0 * w0 + rho4 * d2) / (2 * w0 * rho2 * d1),
				b1 = (w1 * w1 - w0 * w0 - rho4 * d2) / (2 * w1 * rho2 * d1),
				r0 = Math.log(Math.sqrt(b0 * b0 + 1) - b0),
				r1 = Math.log(Math.sqrt(b1 * b1 + 1) - b1);
			S = (r1 - r0) / rho;
			i = function (t) {
				var s = t * S,
					coshr0 = cosh(r0),
					u = (w0 / (rho2 * d1)) * (coshr0 * tanh(rho * s + r0) - sinh(r0));
				return [ux0 + u * dx, uy0 + u * dy, (w0 * coshr0) / cosh(rho * s + r0)];
			};
		}
		i.duration = (Math.abs(S) * 1e3 * rho) / Math.SQRT2;
		return i;
	}
	zoom2.rho = function (_) {
		var _1 = Math.max(1e-3, +_),
			_2 = _1 * _1,
			_4 = _2 * _2;
		return zoomRho(_1, _2, _4);
	};
	return zoom2;
});
/** @line 403 */
(function e(n, r, t) {
	function i(f, a) {
		var l = f[0],
			o = f[1],
			s = f[2],
			u = a[0],
			c = a[1],
			h = a[2],
			p = u - l,
			b = c - o,
			d = p * p + b * b,
			$,
			_;
		if (d < Bn)
			((_ = Math.log(h / s) / n),
				($ = function (B) {
					return [l + B * p, o + B * b, s * Math.exp(n * B * _)];
				}));
		else {
			var ee = Math.sqrt(d),
				ne = (h * h - s * s + t * d) / (2 * s * r * ee),
				re = (h * h - s * s - t * d) / (2 * h * r * ee),
				I = Math.log(Math.sqrt(ne * ne + 1) - ne),
				fn = Math.log(Math.sqrt(re * re + 1) - re);
			((_ = (fn - I) / n),
				($ = function (B) {
					var be = B * _,
						we = Te(I),
						me = (s / (r * ee)) * (we * Dn(n * be + I) - zn(I));
					return [l + me * p, o + me * b, (s * we) / Te(n * be + I)];
				}));
		}
		return (($.duration = (Math.abs(_) * 1e3 * n) / Math.SQRT2), $);
	}
	return (
		(i.rho = function (f) {
			var a = Math.max(0.001, +f),
				l = a * a,
				o = l * l;
			return e(a, l, o);
		}),
		i
	);
});
/** @line 407 */
(function zoom2(p0, p1) {
	var ux0 = p0[0],
		uy0 = p0[1],
		w0 = p0[2],
		ux1 = p1[0],
		uy1 = p1[1],
		w1 = p1[2],
		dx = ux1 - ux0,
		dy = uy1 - uy0,
		d2 = dx * dx + dy * dy,
		i,
		S;
	if (d2 < epsilon2) {
		S = Math.log(w1 / w0) / rho;
		i = function (t) {
			return [ux0 + t * dx, uy0 + t * dy, w0 * Math.exp(rho * t * S)];
		};
	} else {
		var d1 = Math.sqrt(d2),
			b0 = (w1 * w1 - w0 * w0 + rho4 * d2) / (2 * w0 * rho2 * d1),
			b1 = (w1 * w1 - w0 * w0 - rho4 * d2) / (2 * w1 * rho2 * d1),
			r0 = Math.log(Math.sqrt(b0 * b0 + 1) - b0),
			r1 = Math.log(Math.sqrt(b1 * b1 + 1) - b1);
		S = (r1 - r0) / rho;
		i = function (t) {
			var s = t * S,
				coshr0 = cosh(r0),
				u = (w0 / (rho2 * d1)) * (coshr0 * tanh(rho * s + r0) - sinh(r0));
			return [ux0 + u * dx, uy0 + u * dy, (w0 * coshr0) / cosh(rho * s + r0)];
		};
	}
	i.duration = (Math.abs(S) * 1e3 * rho) / Math.SQRT2;
	return i;
});
/** @line 407 */
(function i(f, a) {
	var l = f[0],
		o = f[1],
		s = f[2],
		u = a[0],
		c = a[1],
		h = a[2],
		p = u - l,
		b = c - o,
		d = p * p + b * b,
		$,
		_;
	if (d < Bn)
		((_ = Math.log(h / s) / n),
			($ = function (B) {
				return [l + B * p, o + B * b, s * Math.exp(n * B * _)];
			}));
	else {
		var ee = Math.sqrt(d),
			ne = (h * h - s * s + t * d) / (2 * s * r * ee),
			re = (h * h - s * s - t * d) / (2 * h * r * ee),
			I = Math.log(Math.sqrt(ne * ne + 1) - ne),
			fn = Math.log(Math.sqrt(re * re + 1) - re);
		((_ = (fn - I) / n),
			($ = function (B) {
				var be = B * _,
					we = Te(I),
					me = (s / (r * ee)) * (we * Dn(n * be + I) - zn(I));
				return [l + me * p, o + me * b, (s * we) / Te(n * be + I)];
			}));
	}
	return (($.duration = (Math.abs(_) * 1e3 * n) / Math.SQRT2), $);
});
/** @line 407 */
(function a(t, a) {
	var i,
		o,
		u = t[0],
		s = t[1],
		f = t[2],
		l = a[0],
		h = a[1],
		c = a[2],
		p = l - u,
		g = h - s,
		d = p * p + g * g;
	if (d < 1e-12)
		((o = Math.log(c / f) / e),
			(i = function (t) {
				return [u + t * p, s + t * g, f * Math.exp(e * t * o)];
			}));
	else {
		var b = Math.sqrt(d),
			x = (c * c - f * f + r * d) / (2 * f * n * b),
			y = (c * c - f * f - r * d) / (2 * c * n * b),
			w = Math.log(Math.sqrt(x * x + 1) - x);
		((o = (Math.log(Math.sqrt(y * y + 1) - y) - w) / e),
			(i = function (t) {
				var r,
					a,
					i = t * o,
					l = tC(w),
					h =
						(f / (n * b)) *
						(l * (((r = Math.exp(2 * (r = e * i + w))) - 1) / (r + 1)) -
							((a = Math.exp((a = w))) - 1 / a) / 2);
				return [u + h * p, s + h * g, (f * l) / tC(e * i + w)];
			}));
	}
	return ((i.duration = (1e3 * Math.abs(o) * e) / Math.SQRT2), i);
});
/** @line 436 */
(function (t) {
	var s = t * S,
		coshr0 = cosh(r0),
		u = (w0 / (rho2 * d1)) * (coshr0 * tanh(rho * s + r0) - sinh(r0));
	return [ux0 + u * dx, uy0 + u * dy, (w0 * coshr0) / cosh(rho * s + r0)];
});
/** @line 436 */
(function (t) {
	var r,
		a,
		i = t * o,
		l = tC(w),
		h =
			(f / (n * b)) *
			(l * (((r = Math.exp(2 * (r = e * i + w))) - 1) / (r + 1)) -
				((a = Math.exp((a = w))) - 1 / a) / 2);
	return [u + h * p, s + h * g, (f * l) / tC(e * i + w)];
});
/** @line 453 */
(function (_) {
	var _1 = Math.max(1e-3, +_),
		_2 = _1 * _1,
		_4 = _2 * _2;
	return zoomRho(_1, _2, _4);
});
/** @line 461 */
(function hsl2(hue2) {
	return function (start, end) {
		var h = hue2((start = hsl(start)).h, (end = hsl(end)).h),
			s = nogamma(start.s, end.s),
			l = nogamma(start.l, end.l),
			opacity = nogamma(start.opacity, end.opacity);
		return function (t) {
			start.h = h(t);
			start.s = s(t);
			start.l = l(t);
			start.opacity = opacity(t);
			return start + "";
		};
	};
});
/** @line 461 */
(function rn(e) {
	return function (n, r) {
		var t = e((n = V(n)).h, (r = V(r)).h),
			i = g(n.s, r.s),
			f = g(n.l, r.l),
			a = g(n.opacity, r.opacity);
		return function (l) {
			return ((n.h = t(l)), (n.s = i(l)), (n.l = f(l)), (n.opacity = a(l)), n + "");
		};
	};
});
/** @line 462 */
(function (start, end) {
	var h = hue2((start = hsl(start)).h, (end = hsl(end)).h),
		s = nogamma(start.s, end.s),
		l = nogamma(start.l, end.l),
		opacity = nogamma(start.opacity, end.opacity);
	return function (t) {
		start.h = h(t);
		start.s = s(t);
		start.l = l(t);
		start.opacity = opacity(t);
		return start + "";
	};
});
/** @line 462 */
(function (n, r) {
	var t = e((n = V(n)).h, (r = V(r)).h),
		i = g(n.s, r.s),
		f = g(n.l, r.l),
		a = g(n.opacity, r.opacity);
	return function (l) {
		return ((n.h = t(l)), (n.s = i(l)), (n.l = f(l)), (n.opacity = a(l)), n + "");
	};
});
/** @line 467 */
(function (t) {
	start.h = h(t);
	start.s = s(t);
	start.l = l(t);
	start.opacity = opacity(t);
	return start + "";
});
/** @line 467 */
(function (l) {
	return ((n.h = t(l)), (n.s = i(l)), (n.l = f(l)), (n.opacity = a(l)), n + "");
});
/** @line 480 */
(function lab2(start, end) {
	var l = nogamma((start = lab(start)).l, (end = lab(end)).l),
		a = nogamma(start.a, end.a),
		b = nogamma(start.b, end.b),
		opacity = nogamma(start.opacity, end.opacity);
	return function (t) {
		start.l = l(t);
		start.a = a(t);
		start.b = b(t);
		start.opacity = opacity(t);
		return start + "";
	};
});
/** @line 480 */
(function On(e, n) {
	var r = g((e = G(e)).l, (n = G(n)).l),
		t = g(e.a, n.a),
		i = g(e.b, n.b),
		f = g(e.opacity, n.opacity);
	return function (a) {
		return ((e.l = r(a)), (e.a = t(a)), (e.b = i(a)), (e.opacity = f(a)), e + "");
	};
});
/** @line 485 */
(function (t) {
	start.l = l(t);
	start.a = a(t);
	start.b = b(t);
	start.opacity = opacity(t);
	return start + "";
});
/** @line 485 */
(function (a) {
	return ((e.l = r(a)), (e.a = t(a)), (e.b = i(a)), (e.opacity = f(a)), e + "");
});
/** @line 494 */
(function hcl2(hue2) {
	return function (start, end) {
		var h = hue2((start = hcl(start)).h, (end = hcl(end)).h),
			c = nogamma(start.c, end.c),
			l = nogamma(start.l, end.l),
			opacity = nogamma(start.opacity, end.opacity);
		return function (t) {
			start.h = h(t);
			start.c = c(t);
			start.l = l(t);
			start.opacity = opacity(t);
			return start + "";
		};
	};
});
/** @line 494 */
(function tn(e) {
	return function (n, r) {
		var t = e((n = K(n)).h, (r = K(r)).h),
			i = g(n.c, r.c),
			f = g(n.l, r.l),
			a = g(n.opacity, r.opacity);
		return function (l) {
			return ((n.h = t(l)), (n.c = i(l)), (n.l = f(l)), (n.opacity = a(l)), n + "");
		};
	};
});
/** @line 495 */
(function (start, end) {
	var h = hue2((start = hcl(start)).h, (end = hcl(end)).h),
		c = nogamma(start.c, end.c),
		l = nogamma(start.l, end.l),
		opacity = nogamma(start.opacity, end.opacity);
	return function (t) {
		start.h = h(t);
		start.c = c(t);
		start.l = l(t);
		start.opacity = opacity(t);
		return start + "";
	};
});
/** @line 495 */
(function (n, r) {
	var t = e((n = K(n)).h, (r = K(r)).h),
		i = g(n.c, r.c),
		f = g(n.l, r.l),
		a = g(n.opacity, r.opacity);
	return function (l) {
		return ((n.h = t(l)), (n.c = i(l)), (n.l = f(l)), (n.opacity = a(l)), n + "");
	};
});
/** @line 500 */
(function (t) {
	start.h = h(t);
	start.c = c(t);
	start.l = l(t);
	start.opacity = opacity(t);
	return start + "";
});
/** @line 500 */
(function (l) {
	return ((n.h = t(l)), (n.c = i(l)), (n.l = f(l)), (n.opacity = a(l)), n + "");
});
/** @line 513 */
(function cubehelix2(hue2) {
	return (function cubehelixGamma(y) {
		y = +y;
		function cubehelix3(start, end) {
			var h = hue2((start = cubehelix(start)).h, (end = cubehelix(end)).h),
				s = nogamma(start.s, end.s),
				l = nogamma(start.l, end.l),
				opacity = nogamma(start.opacity, end.opacity);
			return function (t) {
				start.h = h(t);
				start.s = s(t);
				start.l = l(Math.pow(t, y));
				start.opacity = opacity(t);
				return start + "";
			};
		}
		cubehelix3.gamma = cubehelixGamma;
		return cubehelix3;
	})(1);
});
/** @line 513 */
(function an(e) {
	return (function n(r) {
		r = +r;
		function t(i, f) {
			var a = e((i = Z(i)).h, (f = Z(f)).h),
				l = g(i.s, f.s),
				o = g(i.l, f.l),
				s = g(i.opacity, f.opacity);
			return function (u) {
				return ((i.h = a(u)), (i.s = l(u)), (i.l = o(Math.pow(u, r))), (i.opacity = s(u)), i + "");
			};
		}
		return ((t.gamma = n), t);
	})(1);
});
/** @line 513 */
(function tQ(t) {
	return (function e(n) {
		function r(e, r) {
			var a = t((e = tr(e)).h, (r = tr(r)).h),
				i = th(e.s, r.s),
				o = th(e.l, r.l),
				u = th(e.opacity, r.opacity);
			return function (t) {
				return ((e.h = a(t)), (e.s = i(t)), (e.l = o(Math.pow(t, n))), (e.opacity = u(t)), e + "");
			};
		}
		return ((n *= 1), (r.gamma = e), r);
	})(1);
});
/** @line 513 */
(function e(n) {
	function r(e, r) {
		var a = t((e = tr(e)).h, (r = tr(r)).h),
			i = th(e.s, r.s),
			o = th(e.l, r.l),
			u = th(e.opacity, r.opacity);
		return function (t) {
			return ((e.h = a(t)), (e.s = i(t)), (e.l = o(Math.pow(t, n))), (e.opacity = u(t)), e + "");
		};
	}
	return ((n *= 1), (r.gamma = e), r);
});
/** @line 514 */
(function cubehelixGamma(y) {
	y = +y;
	function cubehelix3(start, end) {
		var h = hue2((start = cubehelix(start)).h, (end = cubehelix(end)).h),
			s = nogamma(start.s, end.s),
			l = nogamma(start.l, end.l),
			opacity = nogamma(start.opacity, end.opacity);
		return function (t) {
			start.h = h(t);
			start.s = s(t);
			start.l = l(Math.pow(t, y));
			start.opacity = opacity(t);
			return start + "";
		};
	}
	cubehelix3.gamma = cubehelixGamma;
	return cubehelix3;
});
/** @line 514 */
(function n(r) {
	r = +r;
	function t(i, f) {
		var a = e((i = Z(i)).h, (f = Z(f)).h),
			l = g(i.s, f.s),
			o = g(i.l, f.l),
			s = g(i.opacity, f.opacity);
		return function (u) {
			return ((i.h = a(u)), (i.s = l(u)), (i.l = o(Math.pow(u, r))), (i.opacity = s(u)), i + "");
		};
	}
	return ((t.gamma = n), t);
});
/** @line 517 */
(function cubehelix3(start, end) {
	var h = hue2((start = cubehelix(start)).h, (end = cubehelix(end)).h),
		s = nogamma(start.s, end.s),
		l = nogamma(start.l, end.l),
		opacity = nogamma(start.opacity, end.opacity);
	return function (t) {
		start.h = h(t);
		start.s = s(t);
		start.l = l(Math.pow(t, y));
		start.opacity = opacity(t);
		return start + "";
	};
});
/** @line 517 */
(function t(i, f) {
	var a = e((i = Z(i)).h, (f = Z(f)).h),
		l = g(i.s, f.s),
		o = g(i.l, f.l),
		s = g(i.opacity, f.opacity);
	return function (u) {
		return ((i.h = a(u)), (i.s = l(u)), (i.l = o(Math.pow(u, r))), (i.opacity = s(u)), i + "");
	};
});
/** @line 522 */
(function (t) {
	start.h = h(t);
	start.s = s(t);
	start.l = l(Math.pow(t, y));
	start.opacity = opacity(t);
	return start + "";
});
/** @line 522 */
(function (u) {
	return ((i.h = a(u)), (i.s = l(u)), (i.l = o(Math.pow(u, r))), (i.opacity = s(u)), i + "");
});
/** @line 540 */
(function piecewise(interpolate, values) {
	if (values === void 0) ((values = interpolate), (interpolate = value));
	var i = 0,
		n = values.length - 1,
		v = values[0],
		I = new Array(n < 0 ? 0 : n);
	while (i < n) I[i] = interpolate(v, (v = values[++i]));
	return function (t) {
		var i2 = Math.max(0, Math.min(n - 1, Math.floor((t *= n))));
		return I[i2](t - i2);
	};
});
/** @line 540 */
(function Kn(e, n) {
	n === void 0 && ((n = e), (e = U));
	for (var r = 0, t = n.length - 1, i = n[0], f = new Array(t < 0 ? 0 : t); r < t;)
		f[r] = e(i, (i = n[++r]));
	return function (a) {
		var l = Math.max(0, Math.min(t - 1, Math.floor((a *= t))));
		return f[l](a - l);
	};
});
/** @line 544 */
(function (t) {
	var i2 = Math.max(0, Math.min(n - 1, Math.floor((t *= n))));
	return I[i2](t - i2);
});
/** @line 550 */
(function quantize(interpolator, n) {
	var samples = new Array(n);
	for (var i = 0; i < n; ++i) samples[i] = interpolator(i / (n - 1));
	return samples;
});
/** @line 550 */
(function Qn(e, n) {
	for (var r = new Array(n), t = 0; t < n; ++t) r[t] = e(t / (n - 1));
	return r;
});
/** @line 550 */
(function tF(t, e) {
	for (var n = Array(e), r = 0; r < e; ++r) n[r] = t(r / (e - 1));
	return n;
});
