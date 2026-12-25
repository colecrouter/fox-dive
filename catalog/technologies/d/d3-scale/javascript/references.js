// Reference data only. Adapted from readable and minified builds, with isolated function wrappers and formatting.
// See REFERENCES-LICENSE.txt for upstream notices.
/**
 * @package d3-scale
 * @version 4.0.3
 * @source https://unpkg.com/d3-scale@4.0.3/dist/d3-scale.mjs
 * @license ISC
 */
/** @line 8 */
(function initRange(domain, range2) {
	switch (arguments.length) {
		case 0:
			break;
		case 1:
			this.range(domain);
			break;
		default:
			this.range(range2).domain(domain);
			break;
	}
	return this;
});
/** @line 8 */
(function eG(n, t) {
	switch (arguments.length) {
		case 0:
			break;
		case 1:
			this.range(n);
			break;
		default:
			this.range(t).domain(n);
	}
	return this;
});
/** @line 17 */
(function initInterpolator(domain, interpolator) {
	switch (arguments.length) {
		case 0:
			break;
		case 1: {
			if (typeof domain === "function") this.interpolator(domain);
			else this.range(domain);
			break;
		}
		default: {
			this.domain(domain);
			if (typeof interpolator === "function") this.interpolator(interpolator);
			else this.range(interpolator);
			break;
		}
	}
	return this;
});
/** @line 17 */
(function rn(n, t) {
	switch (arguments.length) {
		case 0:
			break;
		case 1: {
			typeof n == "function" ? this.interpolator(n) : this.range(n);
			break;
		}
		default: {
			(this.domain(n), typeof t == "function" ? this.interpolator(t) : this.range(t));
			break;
		}
	}
	return this;
});
/** @line 17 */
(function e_(n, t) {
	switch (arguments.length) {
		case 0:
			break;
		case 1:
			"function" == typeof n ? this.interpolator(n) : this.range(n);
			break;
		default:
			(this.domain(n), "function" == typeof t ? this.interpolator(t) : this.range(t));
	}
	return this;
});
/** @line 37 */
(function ordinal() {
	var index = new InternMap(),
		domain = [],
		range2 = [],
		unknown = implicit;
	function scale(d) {
		let i = index.get(d);
		if (i === void 0) {
			if (unknown !== implicit) return unknown;
			index.set(d, (i = domain.push(d) - 1));
		}
		return range2[i % range2.length];
	}
	scale.domain = function (_) {
		if (!arguments.length) return domain.slice();
		((domain = []), (index = new InternMap()));
		for (const value2 of _) {
			if (index.has(value2)) continue;
			index.set(value2, domain.push(value2) - 1);
		}
		return scale;
	};
	scale.range = function (_) {
		return arguments.length ? ((range2 = Array.from(_)), scale) : range2.slice();
	};
	scale.unknown = function (_) {
		return arguments.length ? ((unknown = _), scale) : unknown;
	};
	scale.copy = function () {
		return ordinal(domain, range2).unknown(unknown);
	};
	initRange.apply(scale, arguments);
	return scale;
});
/** @line 37 */
(function ne() {
	var n = new On(),
		t = [],
		e = [],
		r = Jt;
	function i(o) {
		let u = n.get(o);
		if (u === void 0) {
			if (r !== Jt) return r;
			n.set(o, (u = t.push(o) - 1));
		}
		return e[u % e.length];
	}
	return (
		(i.domain = function (o) {
			if (!arguments.length) return t.slice();
			((t = []), (n = new On()));
			for (let u of o) n.has(u) || n.set(u, t.push(u) - 1);
			return i;
		}),
		(i.range = function (o) {
			return arguments.length ? ((e = Array.from(o)), i) : e.slice();
		}),
		(i.unknown = function (o) {
			return arguments.length ? ((r = o), i) : r;
		}),
		(i.copy = function () {
			return ne(t, e).unknown(r);
		}),
		E.apply(i, arguments),
		i
	);
});
/** @line 37 */
(function e0() {
	var n = new k(),
		t = [],
		e = [],
		r = eK;
	function i(i) {
		let a = n.get(i);
		if (void 0 === a) {
			if (r !== eK) return r;
			n.set(i, (a = t.push(i) - 1));
		}
		return e[a % e.length];
	}
	return (
		(i.domain = function (e) {
			if (!arguments.length) return t.slice();
			for (let r of ((t = []), (n = new k()), e)) n.has(r) || n.set(r, t.push(r) - 1);
			return i;
		}),
		(i.range = function (n) {
			return arguments.length ? ((e = Array.from(n)), i) : e.slice();
		}),
		(i.unknown = function (n) {
			return arguments.length ? ((r = n), i) : r;
		}),
		(i.copy = function () {
			return e0(t, e).unknown(r);
		}),
		eG.apply(i, arguments),
		i
	);
});
/** @line 43 */
(function scale(d) {
	let i = index.get(d);
	if (i === void 0) {
		if (unknown !== implicit) return unknown;
		index.set(d, (i = domain.push(d) - 1));
	}
	return range2[i % range2.length];
});
/** @line 43 */
(function i(i) {
	let a = n.get(i);
	if (void 0 === a) {
		if (r !== eK) return r;
		n.set(i, (a = t.push(i) - 1));
	}
	return e[a % e.length];
});
/** @line 52 */
(function (_) {
	if (!arguments.length) return domain.slice();
	((domain = []), (index = new InternMap()));
	for (const value2 of _) {
		if (index.has(value2)) continue;
		index.set(value2, domain.push(value2) - 1);
	}
	return scale;
});
/** @line 52 */
(function (o) {
	if (!arguments.length) return t.slice();
	((t = []), (n = new On()));
	for (let u of o) n.has(u) || n.set(u, t.push(u) - 1);
	return i;
});
/** @line 52 */
(function (e) {
	if (!arguments.length) return t.slice();
	for (let r of ((t = []), (n = new k()), e)) n.has(r) || n.set(r, t.push(r) - 1);
	return i;
});
/** @line 79 */
(function band() {
	var scale = ordinal().unknown(void 0),
		domain = scale.domain,
		ordinalRange = scale.range,
		r0 = 0,
		r1 = 1,
		step,
		bandwidth,
		round2 = false,
		paddingInner = 0,
		paddingOuter = 0,
		align = 0.5;
	delete scale.unknown;
	function rescale() {
		var n = domain().length,
			reverse = r1 < r0,
			start = reverse ? r1 : r0,
			stop = reverse ? r0 : r1;
		step = (stop - start) / Math.max(1, n - paddingInner + paddingOuter * 2);
		if (round2) step = Math.floor(step);
		start += (stop - start - step * (n - paddingInner)) * align;
		bandwidth = step * (1 - paddingInner);
		if (round2) ((start = Math.round(start)), (bandwidth = Math.round(bandwidth)));
		var values = range(n).map(function (i) {
			return start + step * i;
		});
		return ordinalRange(reverse ? values.reverse() : values);
	}
	scale.domain = function (_) {
		return arguments.length ? (domain(_), rescale()) : domain();
	};
	scale.range = function (_) {
		return arguments.length ? (([r0, r1] = _), (r0 = +r0), (r1 = +r1), rescale()) : [r0, r1];
	};
	scale.rangeRound = function (_) {
		return (([r0, r1] = _), (r0 = +r0), (r1 = +r1), (round2 = true), rescale());
	};
	scale.bandwidth = function () {
		return bandwidth;
	};
	scale.step = function () {
		return step;
	};
	scale.round = function (_) {
		return arguments.length ? ((round2 = !!_), rescale()) : round2;
	};
	scale.padding = function (_) {
		return arguments.length
			? ((paddingInner = Math.min(1, (paddingOuter = +_))), rescale())
			: paddingInner;
	};
	scale.paddingInner = function (_) {
		return arguments.length ? ((paddingInner = Math.min(1, _)), rescale()) : paddingInner;
	};
	scale.paddingOuter = function (_) {
		return arguments.length ? ((paddingOuter = +_), rescale()) : paddingOuter;
	};
	scale.align = function (_) {
		return arguments.length ? ((align = Math.max(0, Math.min(1, _))), rescale()) : align;
	};
	scale.copy = function () {
		return band(domain(), [r0, r1])
			.round(round2)
			.paddingInner(paddingInner)
			.paddingOuter(paddingOuter)
			.align(align);
	};
	return initRange.apply(rescale(), arguments);
});
/** @line 79 */
(function te() {
	var n = ne().unknown(void 0),
		t = n.domain,
		e = n.range,
		r = 0,
		i = 1,
		o,
		u,
		a = !1,
		c = 0,
		f = 0,
		h = 0.5;
	delete n.unknown;
	function l() {
		var s = t().length,
			m = i < r,
			M = m ? i : r,
			d = m ? r : i;
		((o = (d - M) / Math.max(1, s - c + f * 2)),
			a && (o = Math.floor(o)),
			(M += (d - M - o * (s - c)) * h),
			(u = o * (1 - c)),
			a && ((M = Math.round(M)), (u = Math.round(u))));
		var T = Te(s).map(function (N) {
			return M + o * N;
		});
		return e(m ? T.reverse() : T);
	}
	return (
		(n.domain = function (s) {
			return arguments.length ? (t(s), l()) : t();
		}),
		(n.range = function (s) {
			return arguments.length ? (([r, i] = s), (r = +r), (i = +i), l()) : [r, i];
		}),
		(n.rangeRound = function (s) {
			return (([r, i] = s), (r = +r), (i = +i), (a = !0), l());
		}),
		(n.bandwidth = function () {
			return u;
		}),
		(n.step = function () {
			return o;
		}),
		(n.round = function (s) {
			return arguments.length ? ((a = !!s), l()) : a;
		}),
		(n.padding = function (s) {
			return arguments.length ? ((c = Math.min(1, (f = +s))), l()) : c;
		}),
		(n.paddingInner = function (s) {
			return arguments.length ? ((c = Math.min(1, s)), l()) : c;
		}),
		(n.paddingOuter = function (s) {
			return arguments.length ? ((f = +s), l()) : f;
		}),
		(n.align = function (s) {
			return arguments.length ? ((h = Math.max(0, Math.min(1, s))), l()) : h;
		}),
		(n.copy = function () {
			return te(t(), [r, i]).round(a).paddingInner(c).paddingOuter(f).align(h);
		}),
		E.apply(l(), arguments)
	);
});
/** @line 94 */
(function rescale() {
	var n = domain().length,
		reverse = r1 < r0,
		start = reverse ? r1 : r0,
		stop = reverse ? r0 : r1;
	step = (stop - start) / Math.max(1, n - paddingInner + paddingOuter * 2);
	if (round2) step = Math.floor(step);
	start += (stop - start - step * (n - paddingInner)) * align;
	bandwidth = step * (1 - paddingInner);
	if (round2) ((start = Math.round(start)), (bandwidth = Math.round(bandwidth)));
	var values = range(n).map(function (i) {
		return start + step * i;
	});
	return ordinalRange(reverse ? values.reverse() : values);
});
/** @line 94 */
(function l() {
	var s = t().length,
		m = i < r,
		M = m ? i : r,
		d = m ? r : i;
	((o = (d - M) / Math.max(1, s - c + f * 2)),
		a && (o = Math.floor(o)),
		(M += (d - M - o * (s - c)) * h),
		(u = o * (1 - c)),
		a && ((M = Math.round(M)), (u = Math.round(u))));
	var T = Te(s).map(function (N) {
		return M + o * N;
	});
	return e(m ? T.reverse() : T);
});
/** @line 159 */
(function pointish(scale) {
	var copy2 = scale.copy;
	scale.padding = scale.paddingOuter;
	delete scale.paddingInner;
	delete scale.paddingOuter;
	scale.copy = function () {
		return pointish(copy2());
	};
	return scale;
});
/** @line 173 */
(function e2() {
	return (function n(t) {
		var e = t.copy;
		return (
			(t.padding = t.paddingOuter),
			delete t.paddingInner,
			delete t.paddingOuter,
			(t.copy = function () {
				return n(e());
			}),
			t
		);
	})(e1.apply(null, arguments).paddingInner(1));
});
/** @line 193 */
(function normalize(a, b) {
	return (b -= a = +a)
		? function (x) {
				return (x - a) / b;
			}
		: constants(isNaN(b) ? NaN : 0.5);
});
/** @line 193 */
(function e4(n, t) {
	var e;
	return (t -= n *= 1)
		? function (e) {
				return (e - n) / t;
			}
		: ((e = isNaN(t) ? 0 / 0 : 0.5),
			function () {
				return e;
			});
});
/** @line 199 */
(function clamper(a, b) {
	var t;
	if (a > b) ((t = a), (a = b), (b = t));
	return function (x) {
		return Math.max(a, Math.min(b, x));
	};
});
/** @line 199 */
(function Fu(n, t) {
	var e;
	return (
		n > t && ((e = n), (n = t), (t = e)),
		function (r) {
			return Math.max(n, Math.min(t, r));
		}
	);
});
/** @line 207 */
(function bimap(domain, range2, interpolate) {
	var d0 = domain[0],
		d1 = domain[1],
		r0 = range2[0],
		r1 = range2[1];
	if (d1 < d0) ((d0 = normalize(d1, d0)), (r0 = interpolate(r1, r0)));
	else ((d0 = normalize(d0, d1)), (r0 = interpolate(r0, r1)));
	return function (x) {
		return r0(d0(x));
	};
});
/** @line 207 */
(function Yu(n, t, e) {
	var r = n[0],
		i = n[1],
		o = t[0],
		u = t[1];
	return (
		i < r ? ((r = Kt(i, r)), (o = e(u, o))) : ((r = Kt(r, i)), (o = e(o, u))),
		function (a) {
			return o(r(a));
		}
	);
});
/** @line 214 */
(function polymap(domain, range2, interpolate) {
	var j = Math.min(domain.length, range2.length) - 1,
		d = new Array(j),
		r = new Array(j),
		i = -1;
	if (domain[j] < domain[0]) {
		domain = domain.slice().reverse();
		range2 = range2.slice().reverse();
	}
	while (++i < j) {
		d[i] = normalize(domain[i], domain[i + 1]);
		r[i] = interpolate(range2[i], range2[i + 1]);
	}
	return function (x) {
		var i2 = bisectRight(domain, x, 1, j) - 1;
		return r[i2](d[i2](x));
	};
});
/** @line 214 */
(function qu(n, t, e) {
	var r = Math.min(n.length, t.length) - 1,
		i = new Array(r),
		o = new Array(r),
		u = -1;
	for (n[r] < n[0] && ((n = n.slice().reverse()), (t = t.slice().reverse())); ++u < r;)
		((i[u] = Kt(n[u], n[u + 1])), (o[u] = e(t[u], t[u + 1])));
	return function (a) {
		var c = Cn(n, a, 1, r) - 1;
		return o[c](i[c](a));
	};
});
/** @line 214 */
(function e9(n, t, e) {
	var r = Math.min(n.length, t.length) - 1,
		i = Array(r),
		a = Array(r),
		u = -1;
	for (n[r] < n[0] && ((n = n.slice().reverse()), (t = t.slice().reverse())); ++u < r;)
		((i[u] = e4(n[u], n[u + 1])), (a[u] = e(t[u], t[u + 1])));
	return function (t) {
		var e = M(n, t, 1, r) - 1;
		return a[e](i[e](t));
	};
});
/** @line 237 */
(function copy$1(source, target) {
	return target
		.domain(source.domain())
		.range(source.range())
		.interpolate(source.interpolate())
		.clamp(source.clamp())
		.unknown(source.unknown());
});
/** @line 246 */
(function transformer$2() {
	var domain = unit,
		range2 = unit,
		interpolate$1 = value,
		transform,
		untransform,
		unknown,
		clamp = identity$1,
		piecewise2,
		output,
		input;
	function rescale() {
		var n = Math.min(domain.length, range2.length);
		if (clamp !== identity$1) clamp = clamper(domain[0], domain[n - 1]);
		piecewise2 = n > 2 ? polymap : bimap;
		output = input = null;
		return scale;
	}
	function scale(x) {
		return x == null || isNaN((x = +x))
			? unknown
			: (output || (output = piecewise2(domain.map(transform), range2, interpolate$1)))(
					transform(clamp(x)),
				);
	}
	scale.invert = function (y) {
		return clamp(
			untransform((input || (input = piecewise2(range2, domain.map(transform), number2)))(y)),
		);
	};
	scale.domain = function (_) {
		return arguments.length ? ((domain = Array.from(_, number$1)), rescale()) : domain.slice();
	};
	scale.range = function (_) {
		return arguments.length ? ((range2 = Array.from(_)), rescale()) : range2.slice();
	};
	scale.rangeRound = function (_) {
		return ((range2 = Array.from(_)), (interpolate$1 = round), rescale());
	};
	scale.clamp = function (_) {
		return arguments.length ? ((clamp = _ ? true : identity$1), rescale()) : clamp !== identity$1;
	};
	scale.interpolate = function (_) {
		return arguments.length ? ((interpolate$1 = _), rescale()) : interpolate$1;
	};
	scale.unknown = function (_) {
		return arguments.length ? ((unknown = _), scale) : unknown;
	};
	return function (t, u) {
		((transform = t), (untransform = u));
		return rescale();
	};
});
/** @line 246 */
(function Dt() {
	var n = Ir,
		t = Ir,
		e = dn,
		r,
		i,
		o,
		u = Y,
		a,
		c,
		f;
	function h() {
		var s = Math.min(n.length, t.length);
		return (u !== Y && (u = Fu(n[0], n[s - 1])), (a = s > 2 ? qu : Yu), (c = f = null), l);
	}
	function l(s) {
		return s == null || isNaN((s = +s)) ? o : (c || (c = a(n.map(r), t, e)))(r(u(s)));
	}
	return (
		(l.invert = function (s) {
			return u(i((f || (f = a(t, n.map(r), z)))(s)));
		}),
		(l.domain = function (s) {
			return arguments.length ? ((n = Array.from(s, Ct)), h()) : n.slice();
		}),
		(l.range = function (s) {
			return arguments.length ? ((t = Array.from(s)), h()) : t.slice();
		}),
		(l.rangeRound = function (s) {
			return ((t = Array.from(s)), (e = mt), h());
		}),
		(l.clamp = function (s) {
			return arguments.length ? ((u = s ? !0 : Y), h()) : u !== Y;
		}),
		(l.interpolate = function (s) {
			return arguments.length ? ((e = s), h()) : e;
		}),
		(l.unknown = function (s) {
			return arguments.length ? ((o = s), l) : o;
		}),
		function (s, m) {
			return ((r = s), (i = m), h());
		}
	);
});
/** @line 246 */
(function rn() {
	var n,
		t,
		e,
		r,
		i,
		a,
		u = e3,
		o = e3,
		l = nQ,
		c = e6;
	function f() {
		var n,
			t,
			e,
			l = Math.min(u.length, o.length);
		return (
			c !== e6 &&
				((n = u[0]),
				(t = u[l - 1]),
				n > t && ((e = n), (n = t), (t = e)),
				(c = function (e) {
					return Math.max(n, Math.min(t, e));
				})),
			(r = l > 2 ? e9 : e8),
			(i = a = null),
			s
		);
	}
	function s(t) {
		return null == t || isNaN((t *= 1)) ? e : (i || (i = r(u.map(n), o, l)))(n(c(t)));
	}
	return (
		(s.invert = function (e) {
			return c(t((a || (a = r(o, u.map(n), nZ)))(e)));
		}),
		(s.domain = function (n) {
			return arguments.length ? ((u = Array.from(n, e5)), f()) : u.slice();
		}),
		(s.range = function (n) {
			return arguments.length ? ((o = Array.from(n)), f()) : o.slice();
		}),
		(s.rangeRound = function (n) {
			return ((o = Array.from(n)), (l = nW), f());
		}),
		(s.clamp = function (n) {
			return arguments.length ? ((c = !!n || e6), f()) : c !== e6;
		}),
		(s.interpolate = function (n) {
			return arguments.length ? ((l = n), f()) : l;
		}),
		(s.unknown = function (n) {
			return arguments.length ? ((e = n), s) : e;
		}),
		function (e, r) {
			return ((n = e), (t = r), f());
		}
	);
});
/** @line 258 */
(function rescale() {
	var n = Math.min(domain.length, range2.length);
	if (clamp !== identity$1) clamp = clamper(domain[0], domain[n - 1]);
	piecewise2 = n > 2 ? polymap : bimap;
	output = input = null;
	return scale;
});
/** @line 258 */
(function h() {
	var s = Math.min(n.length, t.length);
	return (u !== Y && (u = Fu(n[0], n[s - 1])), (a = s > 2 ? qu : Yu), (c = f = null), l);
});
/** @line 258 */
(function f() {
	var n,
		t,
		e,
		l = Math.min(u.length, o.length);
	return (
		c !== e6 &&
			((n = u[0]),
			(t = u[l - 1]),
			n > t && ((e = n), (n = t), (t = e)),
			(c = function (e) {
				return Math.max(n, Math.min(t, e));
			})),
		(r = l > 2 ? e9 : e8),
		(i = a = null),
		s
	);
});
/** @line 266 */
(function scale(x) {
	return x == null || isNaN((x = +x))
		? unknown
		: (output || (output = piecewise2(domain.map(transform), range2, interpolate$1)))(
				transform(clamp(x)),
			);
});
/** @line 266 */
(function s(t) {
	return null == t || isNaN((t *= 1)) ? e : (i || (i = r(u.map(n), o, l)))(n(c(t)));
});
/** @line 308 */
(function tickFormat(start, stop, count, specifier) {
	var step = tickStep(start, stop, count),
		precision;
	specifier = formatSpecifier(specifier == null ? ",f" : specifier);
	switch (specifier.type) {
		case "s": {
			var value2 = Math.max(Math.abs(start), Math.abs(stop));
			if (specifier.precision == null && !isNaN((precision = precisionPrefix(step, value2))))
				specifier.precision = precision;
			return formatPrefix(specifier, value2);
		}
		case "":
		case "e":
		case "g":
		case "p":
		case "r": {
			if (
				specifier.precision == null &&
				!isNaN((precision = precisionRound(step, Math.max(Math.abs(start), Math.abs(stop)))))
			)
				specifier.precision = precision - (specifier.type === "e");
			break;
		}
		case "f":
		case "%": {
			if (specifier.precision == null && !isNaN((precision = precisionFixed(step))))
				specifier.precision = precision - (specifier.type === "%") * 2;
			break;
		}
	}
	return format(specifier);
});
/** @line 308 */
(function _r(n, t, e, r) {
	var i = En(n, t, e),
		o;
	switch (((r = $n(r ?? ",f")), r.type)) {
		case "s": {
			var u = Math.max(Math.abs(n), Math.abs(t));
			return (r.precision == null && !isNaN((o = sr(i, u))) && (r.precision = o), zt(r, u));
		}
		case "":
		case "e":
		case "g":
		case "p":
		case "r": {
			r.precision == null &&
				!isNaN((o = hr(i, Math.max(Math.abs(n), Math.abs(t))))) &&
				(r.precision = o - (r.type === "e"));
			break;
		}
		case "f":
		case "%": {
			r.precision == null && !isNaN((o = lr(i))) && (r.precision = o - (r.type === "%") * 2);
			break;
		}
	}
	return Mt(r);
});
/** @line 335 */
(function linearish(scale) {
	var domain = scale.domain;
	scale.ticks = function (count) {
		var d = domain();
		return ticks(d[0], d[d.length - 1], count == null ? 10 : count);
	};
	scale.tickFormat = function (count, specifier) {
		var d = domain();
		return tickFormat(d[0], d[d.length - 1], count == null ? 10 : count, specifier);
	};
	scale.nice = function (count) {
		if (count == null) count = 10;
		var d = domain();
		var i0 = 0;
		var i1 = d.length - 1;
		var start = d[i0];
		var stop = d[i1];
		var prestep;
		var step;
		var maxIter = 10;
		if (stop < start) {
			((step = start), (start = stop), (stop = step));
			((step = i0), (i0 = i1), (i1 = step));
		}
		while (maxIter-- > 0) {
			step = tickIncrement(start, stop, count);
			if (step === prestep) {
				d[i0] = start;
				d[i1] = stop;
				return domain(d);
			} else if (step > 0) {
				start = Math.floor(start / step) * step;
				stop = Math.ceil(stop / step) * step;
			} else if (step < 0) {
				start = Math.ceil(start * step) / step;
				stop = Math.floor(stop * step) / step;
			} else {
				break;
			}
			prestep = step;
		}
		return scale;
	};
	return scale;
});
/** @line 335 */
(function an(n) {
	var t = n.domain;
	return (
		(n.ticks = function (e) {
			var r = t();
			return rt(r[0], r[r.length - 1], e ?? 10);
		}),
		(n.tickFormat = function (e, r) {
			var i = t();
			return _r(i[0], i[i.length - 1], e ?? 10, r);
		}),
		(n.nice = function (e) {
			e == null && (e = 10);
			var r = t(),
				i = 0,
				o = r.length - 1,
				u = r[i],
				a = r[o],
				c,
				f,
				h = 10;
			for (a < u && ((f = u), (u = a), (a = f), (f = i), (i = o), (o = f)); h-- > 0;) {
				if (((f = tt(u, a, e)), f === c)) return ((r[i] = u), (r[o] = a), t(r));
				if (f > 0) ((u = Math.floor(u / f) * f), (a = Math.ceil(a / f) * f));
				else if (f < 0) ((u = Math.ceil(u * f) / f), (a = Math.floor(a * f) / f));
				else break;
				c = f;
			}
			return n;
		}),
		n
	);
});
/** @line 335 */
(function rr(n) {
	var t = n.domain;
	return (
		(n.ticks = function (n) {
			var e = t();
			return F(e[0], e[e.length - 1], null == n ? 10 : n);
		}),
		(n.tickFormat = function (n, e) {
			var r = t();
			return re(r[0], r[r.length - 1], null == n ? 10 : n, e);
		}),
		(n.nice = function (e) {
			null == e && (e = 10);
			var r,
				i,
				a = t(),
				u = 0,
				o = a.length - 1,
				l = a[u],
				c = a[o],
				f = 10;
			for (c < l && ((i = l), (l = c), (c = i), (i = u), (u = o), (o = i)); f-- > 0;) {
				if ((i = Y(l, c, e)) === r) return ((a[u] = l), (a[o] = c), t(a));
				if (i > 0) ((l = Math.floor(l / i) * i), (c = Math.ceil(c / i) * i));
				else if (i < 0) ((l = Math.ceil(l * i) / i), (c = Math.floor(c * i) / i));
				else break;
				r = i;
			}
			return n;
		}),
		n
	);
});
/** @line 343 */
(function (count, specifier) {
	var d = domain();
	return tickFormat(d[0], d[d.length - 1], count == null ? 10 : count, specifier);
});
/** @line 343 */
(function (n, e) {
	var r = t();
	return re(r[0], r[r.length - 1], null == n ? 10 : n, e);
});
/** @line 348 */
(function (count) {
	if (count == null) count = 10;
	var d = domain();
	var i0 = 0;
	var i1 = d.length - 1;
	var start = d[i0];
	var stop = d[i1];
	var prestep;
	var step;
	var maxIter = 10;
	if (stop < start) {
		((step = start), (start = stop), (stop = step));
		((step = i0), (i0 = i1), (i1 = step));
	}
	while (maxIter-- > 0) {
		step = tickIncrement(start, stop, count);
		if (step === prestep) {
			d[i0] = start;
			d[i1] = stop;
			return domain(d);
		} else if (step > 0) {
			start = Math.floor(start / step) * step;
			stop = Math.ceil(stop / step) * step;
		} else if (step < 0) {
			start = Math.ceil(start * step) / step;
			stop = Math.floor(stop * step) / step;
		} else {
			break;
		}
		prestep = step;
	}
	return scale;
});
/** @line 348 */
(function (e) {
	e == null && (e = 10);
	var r = t(),
		i = 0,
		o = r.length - 1,
		u = r[i],
		a = r[o],
		c,
		f,
		h = 10;
	for (a < u && ((f = u), (u = a), (a = f), (f = i), (i = o), (o = f)); h-- > 0;) {
		if (((f = tt(u, a, e)), f === c)) return ((r[i] = u), (r[o] = a), t(r));
		if (f > 0) ((u = Math.floor(u / f) * f), (a = Math.ceil(a / f) * f));
		else if (f < 0) ((u = Math.ceil(u * f) / f), (a = Math.floor(a * f) / f));
		else break;
		c = f;
	}
	return n;
});
/** @line 348 */
(function (e) {
	null == e && (e = 10);
	var r,
		i,
		a = t(),
		u = 0,
		o = a.length - 1,
		l = a[u],
		c = a[o],
		f = 10;
	for (c < l && ((i = l), (l = c), (c = i), (i = u), (u = o), (o = i)); f-- > 0;) {
		if ((i = Y(l, c, e)) === r) return ((a[u] = l), (a[o] = c), t(a));
		if (i > 0) ((l = Math.floor(l / i) * i), (c = Math.ceil(c / i) * i));
		else if (i < 0) ((l = Math.ceil(l * i) / i), (c = Math.floor(c * i) / i));
		else break;
		r = i;
	}
	return n;
});
/** @line 389 */
(function linear2() {
	var scale = continuous();
	scale.copy = function () {
		return copy$1(scale, linear2());
	};
	initRange.apply(scale, arguments);
	return linearish(scale);
});
/** @line 389 */
(function Xr() {
	var n = ee();
	return (
		(n.copy = function () {
			return Gn(n, Xr());
		}),
		E.apply(n, arguments),
		an(n)
	);
});
/** @line 401 */
(function identity3(domain) {
	var unknown;
	function scale(x) {
		return x == null || isNaN((x = +x)) ? unknown : x;
	}
	scale.invert = scale;
	scale.domain = scale.range = function (_) {
		return arguments.length ? ((domain = Array.from(_, number$1)), scale) : domain.slice();
	};
	scale.unknown = function (_) {
		return arguments.length ? ((unknown = _), scale) : unknown;
	};
	scale.copy = function () {
		return identity3(domain).unknown(unknown);
	};
	domain = arguments.length ? Array.from(domain, number$1) : [0, 1];
	return linearish(scale);
});
/** @line 401 */
(function Zr(n) {
	var t;
	function e(r) {
		return r == null || isNaN((r = +r)) ? t : r;
	}
	return (
		(e.invert = e),
		(e.domain = e.range =
			function (r) {
				return arguments.length ? ((n = Array.from(r, Ct)), e) : n.slice();
			}),
		(e.unknown = function (r) {
			return arguments.length ? ((t = r), e) : t;
		}),
		(e.copy = function () {
			return Zr(n).unknown(t);
		}),
		(n = arguments.length ? Array.from(n, Ct) : [0, 1]),
		an(e)
	);
});
/** @line 401 */
(function n(t) {
	var e;
	function r(n) {
		return null == n || isNaN((n *= 1)) ? e : n;
	}
	return (
		(r.invert = r),
		(r.domain = r.range =
			function (n) {
				return arguments.length ? ((t = Array.from(n, e5)), r) : t.slice();
			}),
		(r.unknown = function (n) {
			return arguments.length ? ((e = n), r) : e;
		}),
		(r.copy = function () {
			return n(t).unknown(e);
		}),
		(t = arguments.length ? Array.from(t, e5) : [0, 1]),
		rr(r)
	);
});
/** @line 427 */
(function nice(domain, interval) {
	domain = domain.slice();
	var i0 = 0,
		i1 = domain.length - 1,
		x0 = domain[i0],
		x1 = domain[i1],
		t;
	if (x1 < x0) {
		((t = i0), (i0 = i1), (i1 = t));
		((t = x0), (x0 = x1), (x1 = t));
	}
	domain[i0] = interval.floor(x0);
	domain[i1] = interval.ceil(x1);
	return domain;
});
/** @line 427 */
(function Br(n, t) {
	n = n.slice();
	var e = 0,
		r = n.length - 1,
		i = n[e],
		o = n[r],
		u;
	return (
		o < i && ((u = e), (e = r), (r = u), (u = i), (i = o), (o = u)),
		(n[e] = t.floor(i)),
		(n[r] = t.ceil(o)),
		n
	);
});
/** @line 427 */
(function ri(n, t) {
	n = n.slice();
	var e,
		r = 0,
		i = n.length - 1,
		a = n[r],
		u = n[i];
	return (
		u < a && ((e = r), (r = i), (i = e), (e = a), (a = u), (u = e)),
		(n[r] = t.floor(a)),
		(n[i] = t.ceil(u)),
		n
	);
});
/** @line 472 */
(function logp(base) {
	return base === Math.E
		? Math.log
		: (base === 10 && Math.log10) ||
				(base === 2 && Math.log2) ||
				((base = Math.log(base)), (x) => Math.log(x) / base);
});
/** @line 483 */
(function loggish(transform) {
	const scale = transform(transformLog, transformExp);
	const domain = scale.domain;
	let base = 10;
	let logs;
	let pows;
	function rescale() {
		((logs = logp(base)), (pows = powp(base)));
		if (domain()[0] < 0) {
			((logs = reflect(logs)), (pows = reflect(pows)));
			transform(transformLogn, transformExpn);
		} else {
			transform(transformLog, transformExp);
		}
		return scale;
	}
	scale.base = function (_) {
		return arguments.length ? ((base = +_), rescale()) : base;
	};
	scale.domain = function (_) {
		return arguments.length ? (domain(_), rescale()) : domain();
	};
	scale.ticks = (count) => {
		const d = domain();
		let u = d[0];
		let v = d[d.length - 1];
		const r = v < u;
		if (r) [u, v] = [v, u];
		let i = logs(u);
		let j = logs(v);
		let k;
		let t;
		const n = count == null ? 10 : +count;
		let z = [];
		if (!(base % 1) && j - i < n) {
			((i = Math.floor(i)), (j = Math.ceil(j)));
			if (u > 0)
				for (; i <= j; ++i) {
					for (k = 1; k < base; ++k) {
						t = i < 0 ? k / pows(-i) : k * pows(i);
						if (t < u) continue;
						if (t > v) break;
						z.push(t);
					}
				}
			else
				for (; i <= j; ++i) {
					for (k = base - 1; k >= 1; --k) {
						t = i > 0 ? k / pows(-i) : k * pows(i);
						if (t < u) continue;
						if (t > v) break;
						z.push(t);
					}
				}
			if (z.length * 2 < n) z = ticks(u, v, n);
		} else {
			z = ticks(i, j, Math.min(j - i, n)).map(pows);
		}
		return r ? z.reverse() : z;
	};
	scale.tickFormat = (count, specifier) => {
		if (count == null) count = 10;
		if (specifier == null) specifier = base === 10 ? "s" : ",";
		if (typeof specifier !== "function") {
			if (!(base % 1) && (specifier = formatSpecifier(specifier)).precision == null)
				specifier.trim = true;
			specifier = format(specifier);
		}
		if (count === Infinity) return specifier;
		const k = Math.max(1, (base * count) / scale.ticks().length);
		return (d) => {
			let i = d / pows(Math.round(logs(d)));
			if (i * base < base - 0.5) i *= base;
			return i <= k ? specifier(d) : "";
		};
	};
	scale.nice = () => {
		return domain(
			nice(domain(), {
				floor: (x) => pows(Math.floor(logs(x))),
				ceil: (x) => pows(Math.ceil(logs(x))),
			}),
		);
	};
	return scale;
});
/** @line 483 */
(function re(n) {
	let t = n(Lr, Rr),
		e = t.domain,
		r = 10,
		i,
		o;
	function u() {
		return (
			(i = Ru(r)), (o = Lu(r)), e()[0] < 0 ? ((i = Wr(i)), (o = Wr(o)), n($u, Hu)) : n(Lr, Rr), t
		);
	}
	return (
		(t.base = function (a) {
			return arguments.length ? ((r = +a), u()) : r;
		}),
		(t.domain = function (a) {
			return arguments.length ? (e(a), u()) : e();
		}),
		(t.ticks = (a) => {
			let c = e(),
				f = c[0],
				h = c[c.length - 1],
				l = h < f;
			l && ([f, h] = [h, f]);
			let s = i(f),
				m = i(h),
				M,
				d,
				T = a == null ? 10 : +a,
				N = [];
			if (!(r % 1) && m - s < T) {
				if (((s = Math.floor(s)), (m = Math.ceil(m)), f > 0)) {
					for (; s <= m; ++s)
						for (M = 1; M < r; ++M)
							if (((d = s < 0 ? M / o(-s) : M * o(s)), !(d < f))) {
								if (d > h) break;
								N.push(d);
							}
				} else
					for (; s <= m; ++s)
						for (M = r - 1; M >= 1; --M)
							if (((d = s > 0 ? M / o(-s) : M * o(s)), !(d < f))) {
								if (d > h) break;
								N.push(d);
							}
				N.length * 2 < T && (N = rt(f, h, T));
			} else N = rt(s, m, Math.min(m - s, T)).map(o);
			return l ? N.reverse() : N;
		}),
		(t.tickFormat = (a, c) => {
			if (
				(a == null && (a = 10),
				c == null && (c = r === 10 ? "s" : ","),
				typeof c != "function" &&
					(!(r % 1) && (c = $n(c)).precision == null && (c.trim = !0), (c = Mt(c))),
				a === 1 / 0)
			)
				return c;
			let f = Math.max(1, (r * a) / t.ticks().length);
			return (h) => {
				let l = h / o(Math.round(i(h)));
				return (l * r < r - 0.5 && (l *= r), l <= f ? c(h) : "");
			};
		}),
		(t.nice = () =>
			e(Br(e(), { floor: (a) => o(Math.floor(i(a))), ceil: (a) => o(Math.ceil(i(a))) }))),
		t
	);
});
/** @line 483 */
(function rs(n) {
	let t,
		e,
		i = n(ra, ru),
		a = i.domain,
		u = 10;
	function o() {
		var r, o;
		return (
			(t =
				(r = u) === Math.E
					? Math.log
					: (10 === r && Math.log10) ||
						(2 === r && Math.log2) ||
						((r = Math.log(r)), (n) => Math.log(n) / r)),
			(e = 10 === (o = u) ? rc : o === Math.E ? Math.exp : (n) => Math.pow(o, n)),
			a()[0] < 0 ? ((t = rf(t)), (e = rf(e)), n(ro, rl)) : n(ra, ru),
			i
		);
	}
	return (
		(i.base = function (n) {
			return arguments.length ? ((u = +n), o()) : u;
		}),
		(i.domain = function (n) {
			return arguments.length ? (a(n), o()) : a();
		}),
		(i.ticks = (n) => {
			let r,
				i,
				o = a(),
				l = o[0],
				c = o[o.length - 1],
				f = c < l;
			f && ([l, c] = [c, l]);
			let s = t(l),
				h = t(c),
				g = null == n ? 10 : +n,
				p = [];
			if (!(u % 1) && h - s < g) {
				if (((s = Math.floor(s)), (h = Math.ceil(h)), l > 0)) {
					for (; s <= h; ++s)
						for (r = 1; r < u; ++r)
							if (!((i = s < 0 ? r / e(-s) : r * e(s)) < l)) {
								if (i > c) break;
								p.push(i);
							}
				} else
					for (; s <= h; ++s)
						for (r = u - 1; r >= 1; --r)
							if (!((i = s > 0 ? r / e(-s) : r * e(s)) < l)) {
								if (i > c) break;
								p.push(i);
							}
				2 * p.length < g && (p = F(l, c, g));
			} else p = F(s, h, Math.min(h - s, g)).map(e);
			return f ? p.reverse() : p;
		}),
		(i.tickFormat = (n, a) => {
			if (
				(null == n && (n = 10),
				null == a && (a = 10 === u ? "s" : ","),
				"function" != typeof a &&
					(u % 1 || null != (a = n4(a)).precision || (a.trim = !0), (a = r(a))),
				1 / 0 === n)
			)
				return a;
			let o = Math.max(1, (u * n) / i.ticks().length);
			return (n) => {
				let r = n / e(Math.round(t(n)));
				return (r * u < u - 0.5 && (r *= u), r <= o ? a(n) : "");
			};
		}),
		(i.nice = () =>
			a(ri(a(), { floor: (n) => e(Math.floor(t(n))), ceil: (n) => e(Math.ceil(t(n))) }))),
		i
	);
});
/** @line 490 */
(function rescale() {
	((logs = logp(base)), (pows = powp(base)));
	if (domain()[0] < 0) {
		((logs = reflect(logs)), (pows = reflect(pows)));
		transform(transformLogn, transformExpn);
	} else {
		transform(transformLog, transformExp);
	}
	return scale;
});
/** @line 490 */
(function u() {
	return (
		(i = Ru(r)), (o = Lu(r)), e()[0] < 0 ? ((i = Wr(i)), (o = Wr(o)), n($u, Hu)) : n(Lr, Rr), t
	);
});
/** @line 490 */
(function o() {
	var r, o;
	return (
		(t =
			(r = u) === Math.E
				? Math.log
				: (10 === r && Math.log10) ||
					(2 === r && Math.log2) ||
					((r = Math.log(r)), (n) => Math.log(n) / r)),
		(e = 10 === (o = u) ? rc : o === Math.E ? Math.exp : (n) => Math.pow(o, n)),
		a()[0] < 0 ? ((t = rf(t)), (e = rf(e)), n(ro, rl)) : n(ra, ru),
		i
	);
});
/** @line 509 */
(count) => {
	const d = domain();
	let u = d[0];
	let v = d[d.length - 1];
	const r = v < u;
	if (r) [u, v] = [v, u];
	let i = logs(u);
	let j = logs(v);
	let k;
	let t;
	const n = count == null ? 10 : +count;
	let z = [];
	if (!(base % 1) && j - i < n) {
		((i = Math.floor(i)), (j = Math.ceil(j)));
		if (u > 0)
			for (; i <= j; ++i) {
				for (k = 1; k < base; ++k) {
					t = i < 0 ? k / pows(-i) : k * pows(i);
					if (t < u) continue;
					if (t > v) break;
					z.push(t);
				}
			}
		else
			for (; i <= j; ++i) {
				for (k = base - 1; k >= 1; --k) {
					t = i > 0 ? k / pows(-i) : k * pows(i);
					if (t < u) continue;
					if (t > v) break;
					z.push(t);
				}
			}
		if (z.length * 2 < n) z = ticks(u, v, n);
	} else {
		z = ticks(i, j, Math.min(j - i, n)).map(pows);
	}
	return r ? z.reverse() : z;
};
/** @line 509 */
(a) => {
	let c = e(),
		f = c[0],
		h = c[c.length - 1],
		l = h < f;
	l && ([f, h] = [h, f]);
	let s = i(f),
		m = i(h),
		M,
		d,
		T = a == null ? 10 : +a,
		N = [];
	if (!(r % 1) && m - s < T) {
		if (((s = Math.floor(s)), (m = Math.ceil(m)), f > 0)) {
			for (; s <= m; ++s)
				for (M = 1; M < r; ++M)
					if (((d = s < 0 ? M / o(-s) : M * o(s)), !(d < f))) {
						if (d > h) break;
						N.push(d);
					}
		} else
			for (; s <= m; ++s)
				for (M = r - 1; M >= 1; --M)
					if (((d = s > 0 ? M / o(-s) : M * o(s)), !(d < f))) {
						if (d > h) break;
						N.push(d);
					}
		N.length * 2 < T && (N = rt(f, h, T));
	} else N = rt(s, m, Math.min(m - s, T)).map(o);
	return l ? N.reverse() : N;
};
/** @line 509 */
(n) => {
	let r,
		i,
		o = a(),
		l = o[0],
		c = o[o.length - 1],
		f = c < l;
	f && ([l, c] = [c, l]);
	let s = t(l),
		h = t(c),
		g = null == n ? 10 : +n,
		p = [];
	if (!(u % 1) && h - s < g) {
		if (((s = Math.floor(s)), (h = Math.ceil(h)), l > 0)) {
			for (; s <= h; ++s)
				for (r = 1; r < u; ++r)
					if (!((i = s < 0 ? r / e(-s) : r * e(s)) < l)) {
						if (i > c) break;
						p.push(i);
					}
		} else
			for (; s <= h; ++s)
				for (r = u - 1; r >= 1; --r)
					if (!((i = s > 0 ? r / e(-s) : r * e(s)) < l)) {
						if (i > c) break;
						p.push(i);
					}
		2 * p.length < g && (p = F(l, c, g));
	} else p = F(s, h, Math.min(h - s, g)).map(e);
	return f ? p.reverse() : p;
};
/** @line 548 */
(count, specifier) => {
	if (count == null) count = 10;
	if (specifier == null) specifier = base === 10 ? "s" : ",";
	if (typeof specifier !== "function") {
		if (!(base % 1) && (specifier = formatSpecifier(specifier)).precision == null)
			specifier.trim = true;
		specifier = format(specifier);
	}
	if (count === Infinity) return specifier;
	const k = Math.max(1, (base * count) / scale.ticks().length);
	return (d) => {
		let i = d / pows(Math.round(logs(d)));
		if (i * base < base - 0.5) i *= base;
		return i <= k ? specifier(d) : "";
	};
};
/** @line 548 */
(a, c) => {
	if (
		(a == null && (a = 10),
		c == null && (c = r === 10 ? "s" : ","),
		typeof c != "function" &&
			(!(r % 1) && (c = $n(c)).precision == null && (c.trim = !0), (c = Mt(c))),
		a === 1 / 0)
	)
		return c;
	let f = Math.max(1, (r * a) / t.ticks().length);
	return (h) => {
		let l = h / o(Math.round(i(h)));
		return (l * r < r - 0.5 && (l *= r), l <= f ? c(h) : "");
	};
};
/** @line 548 */
(n, a) => {
	if (
		(null == n && (n = 10),
		null == a && (a = 10 === u ? "s" : ","),
		"function" != typeof a && (u % 1 || null != (a = n4(a)).precision || (a.trim = !0), (a = r(a))),
		1 / 0 === n)
	)
		return a;
	let o = Math.max(1, (u * n) / i.ticks().length);
	return (n) => {
		let r = n / e(Math.round(t(n)));
		return (r * u < u - 0.5 && (r *= u), r <= o ? a(n) : "");
	};
};
/** @line 557 */
(d) => {
	let i = d / pows(Math.round(logs(d)));
	if (i * base < base - 0.5) i *= base;
	return i <= k ? specifier(d) : "";
};
/** @line 557 */
(h) => {
	let l = h / o(Math.round(i(h)));
	return (l * r < r - 0.5 && (l *= r), l <= f ? c(h) : "");
};
/** @line 564 */
() => {
	return domain(
		nice(domain(), {
			floor: (x) => pows(Math.floor(logs(x))),
			ceil: (x) => pows(Math.ceil(logs(x))),
		}),
	);
};
/** @line 564 */
() => e(Br(e(), { floor: (a) => o(Math.floor(i(a))), ceil: (a) => o(Math.ceil(i(a))) }));
/** @line 574 */
(function log() {
	const scale = loggish(transformer$2()).domain([1, 10]);
	scale.copy = () => copy$1(scale, log()).base(scale.base());
	initRange.apply(scale, arguments);
	return scale;
});
/** @line 574 */
(function Vr() {
	let n = re(Dt()).domain([1, 10]);
	return ((n.copy = () => Gn(n, Vr()).base(n.base())), E.apply(n, arguments), n);
});
/** @line 593 */
(function symlogish(transform) {
	var c = 1,
		scale = transform(transformSymlog(c), transformSymexp(c));
	scale.constant = function (_) {
		return arguments.length ? transform(transformSymlog((c = +_)), transformSymexp(c)) : c;
	};
	return linearish(scale);
});
/** @line 593 */
(function ie(n) {
	var t = 1,
		e = n(Or(t), Er(t));
	return (
		(e.constant = function (r) {
			return arguments.length ? n(Or((t = +r)), Er(t)) : t;
		}),
		an(e)
	);
});
/** @line 593 */
(function rp(n) {
	var t = 1,
		e = n(rh(1), rg(t));
	return (
		(e.constant = function (e) {
			return arguments.length ? n(rh((t = +e)), rg(t)) : t;
		}),
		rr(e)
	);
});
/** @line 627 */
(function powish(transform) {
	var scale = transform(identity$1, identity$1),
		exponent2 = 1;
	function rescale() {
		return exponent2 === 1
			? transform(identity$1, identity$1)
			: exponent2 === 0.5
				? transform(transformSqrt, transformSquare)
				: transform(transformPow(exponent2), transformPow(1 / exponent2));
	}
	scale.exponent = function (_) {
		return arguments.length ? ((exponent2 = +_), rescale()) : exponent2;
	};
	return linearish(scale);
});
/** @line 627 */
(function oe(n) {
	var t = n(Y, Y),
		e = 1;
	function r() {
		return e === 1 ? n(Y, Y) : e === 0.5 ? n(Wu, Ou) : n(Pr(e), Pr(1 / e));
	}
	return (
		(t.exponent = function (i) {
			return arguments.length ? ((e = +i), r()) : e;
		}),
		an(t)
	);
});
/** @line 627 */
(function rv(n) {
	var t = n(e6, e6),
		e = 1;
	return (
		(t.exponent = function (t) {
			return arguments.length
				? 1 == (e = +t)
					? n(e6, e6)
					: 0.5 === e
						? n(rm, ry)
						: n(rd(e), rd(1 / e))
				: e;
		}),
		rr(t)
	);
});
/** @line 631 */
(function rescale() {
	return exponent2 === 1
		? transform(identity$1, identity$1)
		: exponent2 === 0.5
			? transform(transformSqrt, transformSquare)
			: transform(transformPow(exponent2), transformPow(1 / exponent2));
});
/** @line 637 */
(function (t) {
	return arguments.length
		? 1 == (e = +t)
			? n(e6, e6)
			: 0.5 === e
				? n(rm, ry)
				: n(rd(e), rd(1 / e))
		: e;
});
/** @line 644 */
(function pow() {
	var scale = powish(transformer$2());
	scale.copy = function () {
		return copy$1(scale, pow()).exponent(scale.exponent());
	};
	initRange.apply(scale, arguments);
	return scale;
});
/** @line 644 */
(function ue() {
	var n = oe(Dt());
	return (
		(n.copy = function () {
			return Gn(n, ue()).exponent(n.exponent());
		}),
		E.apply(n, arguments),
		n
	);
});
/** @line 668 */
(function radial() {
	var squared = continuous(),
		range2 = [0, 1],
		round2 = false,
		unknown;
	function scale(x) {
		var y = unsquare(squared(x));
		return isNaN(y) ? unknown : round2 ? Math.round(y) : y;
	}
	scale.invert = function (y) {
		return squared.invert(square(y));
	};
	scale.domain = function (_) {
		return arguments.length ? (squared.domain(_), scale) : squared.domain();
	};
	scale.range = function (_) {
		return arguments.length
			? (squared.range((range2 = Array.from(_, number$1)).map(square)), scale)
			: range2.slice();
	};
	scale.rangeRound = function (_) {
		return scale.range(_).round(true);
	};
	scale.round = function (_) {
		return arguments.length ? ((round2 = !!_), scale) : round2;
	};
	scale.clamp = function (_) {
		return arguments.length ? (squared.clamp(_), scale) : squared.clamp();
	};
	scale.unknown = function (_) {
		return arguments.length ? ((unknown = _), scale) : unknown;
	};
	scale.copy = function () {
		return radial(squared.domain(), range2).round(round2).clamp(squared.clamp()).unknown(unknown);
	};
	initRange.apply(scale, arguments);
	return linearish(scale);
});
/** @line 668 */
(function Gr() {
	var n = ee(),
		t = [0, 1],
		e = !1,
		r;
	function i(o) {
		var u = Pu(n(o));
		return isNaN(u) ? r : e ? Math.round(u) : u;
	}
	return (
		(i.invert = function (o) {
			return n.invert(jr(o));
		}),
		(i.domain = function (o) {
			return arguments.length ? (n.domain(o), i) : n.domain();
		}),
		(i.range = function (o) {
			return arguments.length ? (n.range((t = Array.from(o, Ct)).map(jr)), i) : t.slice();
		}),
		(i.rangeRound = function (o) {
			return i.range(o).round(!0);
		}),
		(i.round = function (o) {
			return arguments.length ? ((e = !!o), i) : e;
		}),
		(i.clamp = function (o) {
			return arguments.length ? (n.clamp(o), i) : n.clamp();
		}),
		(i.unknown = function (o) {
			return arguments.length ? ((r = o), i) : r;
		}),
		(i.copy = function () {
			return Gr(n.domain(), t).round(e).clamp(n.clamp()).unknown(r);
		}),
		E.apply(i, arguments),
		an(i)
	);
});
/** @line 668 */
(function n() {
	var t,
		e = rt(),
		r = [0, 1],
		i = !1;
	function a(n) {
		var r,
			a = Math.sign((r = e(n))) * Math.sqrt(Math.abs(r));
		return isNaN(a) ? t : i ? Math.round(a) : a;
	}
	return (
		(a.invert = function (n) {
			return e.invert(rw(n));
		}),
		(a.domain = function (n) {
			return arguments.length ? (e.domain(n), a) : e.domain();
		}),
		(a.range = function (n) {
			return arguments.length ? (e.range((r = Array.from(n, e5)).map(rw)), a) : r.slice();
		}),
		(a.rangeRound = function (n) {
			return a.range(n).round(!0);
		}),
		(a.round = function (n) {
			return arguments.length ? ((i = !!n), a) : i;
		}),
		(a.clamp = function (n) {
			return arguments.length ? (e.clamp(n), a) : e.clamp();
		}),
		(a.unknown = function (n) {
			return arguments.length ? ((t = n), a) : t;
		}),
		(a.copy = function () {
			return n(e.domain(), r).round(i).clamp(e.clamp()).unknown(t);
		}),
		eG.apply(a, arguments),
		rr(a)
	);
});
/** @line 674 */
(function a(n) {
	var r,
		a = Math.sign((r = e(n))) * Math.sqrt(Math.abs(r));
	return isNaN(a) ? t : i ? Math.round(a) : a;
});
/** @line 719 */
(function quantile2() {
	var domain = [],
		range2 = [],
		thresholds = [],
		unknown;
	function rescale() {
		var i = 0,
			n = Math.max(1, range2.length);
		thresholds = new Array(n - 1);
		while (++i < n) thresholds[i - 1] = quantileSorted(domain, i / n);
		return scale;
	}
	function scale(x) {
		return x == null || isNaN((x = +x)) ? unknown : range2[bisectRight(thresholds, x)];
	}
	scale.invertExtent = function (y) {
		var i = range2.indexOf(y);
		return i < 0
			? [NaN, NaN]
			: [
					i > 0 ? thresholds[i - 1] : domain[0],
					i < thresholds.length ? thresholds[i] : domain[domain.length - 1],
				];
	};
	scale.domain = function (_) {
		if (!arguments.length) return domain.slice();
		domain = [];
		for (let d of _) if (d != null && !isNaN((d = +d))) domain.push(d);
		domain.sort(ascending);
		return rescale();
	};
	scale.range = function (_) {
		return arguments.length ? ((range2 = Array.from(_)), rescale()) : range2.slice();
	};
	scale.unknown = function (_) {
		return arguments.length ? ((unknown = _), scale) : unknown;
	};
	scale.quantiles = function () {
		return thresholds.slice();
	};
	scale.copy = function () {
		return quantile2().domain(domain).range(range2).unknown(unknown);
	};
	return initRange.apply(scale, arguments);
});
/** @line 719 */
(function Jr() {
	var n = [],
		t = [],
		e = [],
		r;
	function i() {
		var u = 0,
			a = Math.max(1, t.length);
		for (e = new Array(a - 1); ++u < a;) e[u - 1] = ve(n, u / a);
		return o;
	}
	function o(u) {
		return u == null || isNaN((u = +u)) ? r : t[Cn(e, u)];
	}
	return (
		(o.invertExtent = function (u) {
			var a = t.indexOf(u);
			return a < 0 ? [NaN, NaN] : [a > 0 ? e[a - 1] : n[0], a < e.length ? e[a] : n[n.length - 1]];
		}),
		(o.domain = function (u) {
			if (!arguments.length) return n.slice();
			n = [];
			for (let a of u) a != null && !isNaN((a = +a)) && n.push(a);
			return (n.sort(G), i());
		}),
		(o.range = function (u) {
			return arguments.length ? ((t = Array.from(u)), i()) : t.slice();
		}),
		(o.unknown = function (u) {
			return arguments.length ? ((r = u), o) : r;
		}),
		(o.quantiles = function () {
			return e.slice();
		}),
		(o.copy = function () {
			return Jr().domain(n).range(t).unknown(r);
		}),
		E.apply(o, arguments)
	);
});
/** @line 725 */
(function rescale() {
	var i = 0,
		n = Math.max(1, range2.length);
	thresholds = new Array(n - 1);
	while (++i < n) thresholds[i - 1] = quantileSorted(domain, i / n);
	return scale;
});
/** @line 725 */
(function i() {
	var u = 0,
		a = Math.max(1, t.length);
	for (e = new Array(a - 1); ++u < a;) e[u - 1] = ve(n, u / a);
	return o;
});
/** @line 736 */
(function (y) {
	var i = range2.indexOf(y);
	return i < 0
		? [NaN, NaN]
		: [
				i > 0 ? thresholds[i - 1] : domain[0],
				i < thresholds.length ? thresholds[i] : domain[domain.length - 1],
			];
});
/** @line 736 */
(function (n) {
	var t = r.indexOf(n);
	return t < 0 ? [0 / 0, 0 / 0] : [t > 0 ? i[t - 1] : e[0], t < i.length ? i[t] : e[e.length - 1]];
});
/** @line 744 */
(function (_) {
	if (!arguments.length) return domain.slice();
	domain = [];
	for (let d of _) if (d != null && !isNaN((d = +d))) domain.push(d);
	domain.sort(ascending);
	return rescale();
});
/** @line 744 */
(function (u) {
	if (!arguments.length) return n.slice();
	n = [];
	for (let a of u) a != null && !isNaN((a = +a)) && n.push(a);
	return (n.sort(G), i());
});
/** @line 744 */
(function (n) {
	if (!arguments.length) return e.slice();
	for (let t of ((e = []), n)) null == t || isNaN((t *= 1)) || e.push(t);
	return (e.sort(g), a());
});
/** @line 774 */
(function quantize() {
	var x0 = 0,
		x1 = 1,
		n = 1,
		domain = [0.5],
		range2 = [0, 1],
		unknown;
	function scale(x) {
		return x != null && x <= x ? range2[bisectRight(domain, x, 0, n)] : unknown;
	}
	function rescale() {
		var i = -1;
		domain = new Array(n);
		while (++i < n) domain[i] = ((i + 1) * x1 - (i - n) * x0) / (n + 1);
		return scale;
	}
	scale.domain = function (_) {
		return arguments.length ? (([x0, x1] = _), (x0 = +x0), (x1 = +x1), rescale()) : [x0, x1];
	};
	scale.range = function (_) {
		return arguments.length
			? ((n = (range2 = Array.from(_)).length - 1), rescale())
			: range2.slice();
	};
	scale.invertExtent = function (y) {
		var i = range2.indexOf(y);
		return i < 0
			? [NaN, NaN]
			: i < 1
				? [x0, domain[0]]
				: i >= n
					? [domain[n - 1], x1]
					: [domain[i - 1], domain[i]];
	};
	scale.unknown = function (_) {
		return arguments.length ? ((unknown = _), scale) : scale;
	};
	scale.thresholds = function () {
		return domain.slice();
	};
	scale.copy = function () {
		return quantize().domain([x0, x1]).range(range2).unknown(unknown);
	};
	return initRange.apply(linearish(scale), arguments);
});
/** @line 774 */
(function Kr() {
	var n = 0,
		t = 1,
		e = 1,
		r = [0.5],
		i = [0, 1],
		o;
	function u(c) {
		return c != null && c <= c ? i[Cn(r, c, 0, e)] : o;
	}
	function a() {
		var c = -1;
		for (r = new Array(e); ++c < e;) r[c] = ((c + 1) * t - (c - e) * n) / (e + 1);
		return u;
	}
	return (
		(u.domain = function (c) {
			return arguments.length ? (([n, t] = c), (n = +n), (t = +t), a()) : [n, t];
		}),
		(u.range = function (c) {
			return arguments.length ? ((e = (i = Array.from(c)).length - 1), a()) : i.slice();
		}),
		(u.invertExtent = function (c) {
			var f = i.indexOf(c);
			return f < 0 ? [NaN, NaN] : f < 1 ? [n, r[0]] : f >= e ? [r[e - 1], t] : [r[f - 1], r[f]];
		}),
		(u.unknown = function (c) {
			return (arguments.length && (o = c), u);
		}),
		(u.thresholds = function () {
			return r.slice();
		}),
		(u.copy = function () {
			return Kr().domain([n, t]).range(i).unknown(o);
		}),
		E.apply(an(u), arguments)
	);
});
/** @line 774 */
(function n() {
	var t,
		e = 0,
		r = 1,
		i = 1,
		a = [0.5],
		u = [0, 1];
	function o(n) {
		return null != n && n <= n ? u[M(a, n, 0, i)] : t;
	}
	function l() {
		var n = -1;
		for (a = Array(i); ++n < i;) a[n] = ((n + 1) * r - (n - i) * e) / (i + 1);
		return o;
	}
	return (
		(o.domain = function (n) {
			return arguments.length ? (([e, r] = n), (e *= 1), (r *= 1), l()) : [e, r];
		}),
		(o.range = function (n) {
			return arguments.length ? ((i = (u = Array.from(n)).length - 1), l()) : u.slice();
		}),
		(o.invertExtent = function (n) {
			var t = u.indexOf(n);
			return t < 0 ? [0 / 0, 0 / 0] : t < 1 ? [e, a[0]] : t >= i ? [a[i - 1], r] : [a[t - 1], a[t]];
		}),
		(o.unknown = function (n) {
			return (arguments.length && (t = n), o);
		}),
		(o.thresholds = function () {
			return a.slice();
		}),
		(o.copy = function () {
			return n().domain([e, r]).range(u).unknown(t);
		}),
		eG.apply(rr(o), arguments)
	);
});
/** @line 786 */
(function rescale() {
	var i = -1;
	domain = new Array(n);
	while (++i < n) domain[i] = ((i + 1) * x1 - (i - n) * x0) / (n + 1);
	return scale;
});
/** @line 786 */
(function a() {
	var c = -1;
	for (r = new Array(e); ++c < e;) r[c] = ((c + 1) * t - (c - e) * n) / (e + 1);
	return u;
});
/** @line 786 */
(function l() {
	var n = -1;
	for (a = Array(i); ++n < i;) a[n] = ((n + 1) * r - (n - i) * e) / (i + 1);
	return o;
});
/** @line 801 */
(function (y) {
	var i = range2.indexOf(y);
	return i < 0
		? [NaN, NaN]
		: i < 1
			? [x0, domain[0]]
			: i >= n
				? [domain[n - 1], x1]
				: [domain[i - 1], domain[i]];
});
/** @line 801 */
(function (n) {
	var t = u.indexOf(n);
	return t < 0 ? [0 / 0, 0 / 0] : t < 1 ? [e, a[0]] : t >= i ? [a[i - 1], r] : [a[t - 1], a[t]];
});
/** @line 827 */
(function threshold() {
	var domain = [0.5],
		range2 = [0, 1],
		unknown,
		n = 1;
	function scale(x) {
		return x != null && x <= x ? range2[bisectRight(domain, x, 0, n)] : unknown;
	}
	scale.domain = function (_) {
		return arguments.length
			? ((domain = Array.from(_)), (n = Math.min(domain.length, range2.length - 1)), scale)
			: domain.slice();
	};
	scale.range = function (_) {
		return arguments.length
			? ((range2 = Array.from(_)), (n = Math.min(domain.length, range2.length - 1)), scale)
			: range2.slice();
	};
	scale.invertExtent = function (y) {
		var i = range2.indexOf(y);
		return [domain[i - 1], domain[i]];
	};
	scale.unknown = function (_) {
		return arguments.length ? ((unknown = _), scale) : unknown;
	};
	scale.copy = function () {
		return threshold().domain(domain).range(range2).unknown(unknown);
	};
	return initRange.apply(scale, arguments);
});
/** @line 827 */
(function ni() {
	var n = [0.5],
		t = [0, 1],
		e,
		r = 1;
	function i(o) {
		return o != null && o <= o ? t[Cn(n, o, 0, r)] : e;
	}
	return (
		(i.domain = function (o) {
			return arguments.length
				? ((n = Array.from(o)), (r = Math.min(n.length, t.length - 1)), i)
				: n.slice();
		}),
		(i.range = function (o) {
			return arguments.length
				? ((t = Array.from(o)), (r = Math.min(n.length, t.length - 1)), i)
				: t.slice();
		}),
		(i.invertExtent = function (o) {
			var u = t.indexOf(o);
			return [n[u - 1], n[u]];
		}),
		(i.unknown = function (o) {
			return arguments.length ? ((e = o), i) : e;
		}),
		(i.copy = function () {
			return ni().domain(n).range(t).unknown(e);
		}),
		E.apply(i, arguments)
	);
});
/** @line 827 */
(function n() {
	var t,
		e = [0.5],
		r = [0, 1],
		i = 1;
	function a(n) {
		return null != n && n <= n ? r[M(e, n, 0, i)] : t;
	}
	return (
		(a.domain = function (n) {
			return arguments.length
				? ((i = Math.min((e = Array.from(n)).length, r.length - 1)), a)
				: e.slice();
		}),
		(a.range = function (n) {
			return arguments.length
				? ((r = Array.from(n)), (i = Math.min(e.length, r.length - 1)), a)
				: r.slice();
		}),
		(a.invertExtent = function (n) {
			var t = r.indexOf(n);
			return [e[t - 1], e[t]];
		}),
		(a.unknown = function (n) {
			return arguments.length ? ((t = n), a) : t;
		}),
		(a.copy = function () {
			return n().domain(e).range(r).unknown(t);
		}),
		eG.apply(a, arguments)
	);
});
/** @line 837 */
(function (n) {
	return arguments.length
		? ((i = Math.min((e = Array.from(n)).length, r.length - 1)), a)
		: e.slice();
});
/** @line 872 */
(function calendar(ticks2, tickInterval, year, month, week, day, hour, minute, second2, format2) {
	var scale = continuous(),
		invert = scale.invert,
		domain = scale.domain;
	var formatMillisecond = format2(".%L"),
		formatSecond = format2(":%S"),
		formatMinute = format2("%I:%M"),
		formatHour = format2("%I %p"),
		formatDay = format2("%a %d"),
		formatWeek = format2("%b %d"),
		formatMonth = format2("%B"),
		formatYear2 = format2("%Y");
	function tickFormat2(date3) {
		return (
			second2(date3) < date3
				? formatMillisecond
				: minute(date3) < date3
					? formatSecond
					: hour(date3) < date3
						? formatMinute
						: day(date3) < date3
							? formatHour
							: month(date3) < date3
								? week(date3) < date3
									? formatDay
									: formatWeek
								: year(date3) < date3
									? formatMonth
									: formatYear2
		)(date3);
	}
	scale.invert = function (y) {
		return new Date(Math.round(invert(y)));
	};
	scale.domain = function (_) {
		return arguments.length ? domain(Array.from(_, number3)) : domain().map(date2);
	};
	scale.ticks = function (interval) {
		var d = domain();
		return ticks2(d[0], d[d.length - 1], interval == null ? 10 : interval);
	};
	scale.tickFormat = function (count, specifier) {
		return specifier == null ? tickFormat2 : format2(specifier);
	};
	scale.nice = function (interval) {
		var d = domain();
		if (!interval || typeof interval.range !== "function")
			interval = tickInterval(d[0], d[d.length - 1], interval == null ? 10 : interval);
		return interval ? domain(nice(d, interval)) : scale;
	};
	scale.copy = function () {
		return copy$1(
			scale,
			calendar(ticks2, tickInterval, year, month, week, day, hour, minute, second2, format2),
		);
	};
	return scale;
});
/** @line 872 */
(function ae(n, t, e, r, i, o, u, a, c, f) {
	var h = ee(),
		l = h.invert,
		s = h.domain,
		m = f(".%L"),
		M = f(":%S"),
		d = f("%I:%M"),
		T = f("%I %p"),
		N = f("%a %d"),
		q = f("%b %d"),
		D = f("%B"),
		C = f("%Y");
	function W(y) {
		return (
			c(y) < y
				? m
				: a(y) < y
					? M
					: u(y) < y
						? d
						: o(y) < y
							? T
							: r(y) < y
								? i(y) < y
									? N
									: q
								: e(y) < y
									? D
									: C
		)(y);
	}
	return (
		(h.invert = function (y) {
			return new Date(Math.round(l(y)));
		}),
		(h.domain = function (y) {
			return arguments.length ? s(Array.from(y, zu)) : s().map(ju);
		}),
		(h.ticks = function (y) {
			var S = s();
			return n(S[0], S[S.length - 1], y ?? 10);
		}),
		(h.tickFormat = function (y, S) {
			return S == null ? W : f(S);
		}),
		(h.nice = function (y) {
			var S = s();
			return (
				(!y || typeof y.range != "function") && (y = t(S[0], S[S.length - 1], y ?? 10)),
				y ? s(Br(S, y)) : h
			);
		}),
		(h.copy = function () {
			return Gn(h, ae(n, t, e, r, i, o, u, a, c, f));
		}),
		h
	);
});
/** @line 872 */
(function rk(n, t, e, r, i, a, u, o, l, c) {
	var f = rt(),
		s = f.invert,
		h = f.domain,
		g = c(".%L"),
		p = c(":%S"),
		d = c("%I:%M"),
		m = c("%I %p"),
		y = c("%a %d"),
		v = c("%b %d"),
		M = c("%B"),
		x = c("%Y");
	function w(n) {
		return (
			l(n) < n
				? g
				: o(n) < n
					? p
					: u(n) < n
						? d
						: a(n) < n
							? m
							: r(n) < n
								? i(n) < n
									? y
									: v
								: e(n) < n
									? M
									: x
		)(n);
	}
	return (
		(f.invert = function (n) {
			return new Date(Math.round(s(n)));
		}),
		(f.domain = function (n) {
			return arguments.length ? h(Array.from(n, rT)) : h().map(rb);
		}),
		(f.ticks = function (t) {
			var e = h();
			return n(e[0], e[e.length - 1], null == t ? 10 : t);
		}),
		(f.tickFormat = function (n, t) {
			return null == t ? w : c(t);
		}),
		(f.nice = function (n) {
			var e = h();
			return (
				(n && "function" == typeof n.range) || (n = t(e[0], e[e.length - 1], null == n ? 10 : n)),
				n ? h(ri(e, n)) : f
			);
		}),
		(f.copy = function () {
			return e7(f, rk(n, t, e, r, i, a, u, o, l, c));
		}),
		f
	);
});
/** @line 886 */
(function tickFormat2(date3) {
	return (
		second2(date3) < date3
			? formatMillisecond
			: minute(date3) < date3
				? formatSecond
				: hour(date3) < date3
					? formatMinute
					: day(date3) < date3
						? formatHour
						: month(date3) < date3
							? week(date3) < date3
								? formatDay
								: formatWeek
							: year(date3) < date3
								? formatMonth
								: formatYear2
	)(date3);
});
/** @line 913 */
(function (interval) {
	var d = domain();
	if (!interval || typeof interval.range !== "function")
		interval = tickInterval(d[0], d[d.length - 1], interval == null ? 10 : interval);
	return interval ? domain(nice(d, interval)) : scale;
});
/** @line 913 */
(function (y) {
	var S = s();
	return (
		(!y || typeof y.range != "function") && (y = t(S[0], S[S.length - 1], y ?? 10)),
		y ? s(Br(S, y)) : h
	);
});
/** @line 913 */
(function (n) {
	var e = h();
	return (
		(n && "function" == typeof n.range) || (n = t(e[0], e[e.length - 1], null == n ? 10 : n)),
		n ? h(ri(e, n)) : f
	);
});
/** @line 926 */
(function time() {
	return initRange.apply(
		calendar(
			timeTicks,
			timeTickInterval,
			timeYear,
			timeMonth,
			timeSunday,
			timeDay,
			timeHour,
			timeMinute,
			second,
			timeFormat,
		).domain([new Date(2e3, 0, 1), new Date(2e3, 0, 2)]),
		arguments,
	);
});
/** @line 930 */
(function utcTime() {
	return initRange.apply(
		calendar(
			utcTicks,
			utcTickInterval,
			utcYear,
			utcMonth,
			utcSunday,
			utcDay,
			utcHour,
			utcMinute,
			second,
			utcFormat,
		).domain([Date.UTC(2e3, 0, 1), Date.UTC(2e3, 0, 2)]),
		arguments,
	);
});
/** @line 934 */
(function transformer$1() {
	var x0 = 0,
		x1 = 1,
		t03,
		t13,
		k10,
		transform,
		interpolator = identity$1,
		clamp = false,
		unknown;
	function scale(x) {
		return x == null || isNaN((x = +x))
			? unknown
			: interpolator(
					k10 === 0
						? 0.5
						: ((x = (transform(x) - t03) * k10), clamp ? Math.max(0, Math.min(1, x)) : x),
				);
	}
	scale.domain = function (_) {
		return arguments.length
			? (([x0, x1] = _),
				(t03 = transform((x0 = +x0))),
				(t13 = transform((x1 = +x1))),
				(k10 = t03 === t13 ? 0 : 1 / (t13 - t03)),
				scale)
			: [x0, x1];
	};
	scale.clamp = function (_) {
		return arguments.length ? ((clamp = !!_), scale) : clamp;
	};
	scale.interpolator = function (_) {
		return arguments.length ? ((interpolator = _), scale) : interpolator;
	};
	function range2(interpolate) {
		return function (_) {
			var r0, r1;
			return arguments.length
				? (([r0, r1] = _), (interpolator = interpolate(r0, r1)), scale)
				: [interpolator(0), interpolator(1)];
		};
	}
	scale.range = range2(value);
	scale.rangeRound = range2(round);
	scale.unknown = function (_) {
		return arguments.length ? ((unknown = _), scale) : unknown;
	};
	return function (t) {
		((transform = t), (t03 = t(x0)), (t13 = t(x1)), (k10 = t03 === t13 ? 0 : 1 / (t13 - t03)));
		return scale;
	};
});
/** @line 934 */
(function Ut() {
	var n = 0,
		t = 1,
		e,
		r,
		i,
		o,
		u = Y,
		a = !1,
		c;
	function f(l) {
		return l == null || isNaN((l = +l))
			? c
			: u(i === 0 ? 0.5 : ((l = (o(l) - e) * i), a ? Math.max(0, Math.min(1, l)) : l));
	}
	((f.domain = function (l) {
		return arguments.length
			? (([n, t] = l), (e = o((n = +n))), (r = o((t = +t))), (i = e === r ? 0 : 1 / (r - e)), f)
			: [n, t];
	}),
		(f.clamp = function (l) {
			return arguments.length ? ((a = !!l), f) : a;
		}),
		(f.interpolator = function (l) {
			return arguments.length ? ((u = l), f) : u;
		}));
	function h(l) {
		return function (s) {
			var m, M;
			return arguments.length ? (([m, M] = s), (u = l(m, M)), f) : [u(0), u(1)];
		};
	}
	return (
		(f.range = h(dn)),
		(f.rangeRound = h(mt)),
		(f.unknown = function (l) {
			return arguments.length ? ((c = l), f) : c;
		}),
		function (l) {
			return ((o = l), (e = l(n)), (r = l(t)), (i = e === r ? 0 : 1 / (r - e)), f);
		}
	);
});
/** @line 934 */
(function rU() {
	var n,
		t,
		e,
		r,
		i,
		a = 0,
		u = 1,
		o = e6,
		l = !1;
	function c(t) {
		return null == t || isNaN((t *= 1))
			? i
			: o(0 === e ? 0.5 : ((t = (r(t) - n) * e), l ? Math.max(0, Math.min(1, t)) : t));
	}
	function f(n) {
		return function (t) {
			var e, r;
			return arguments.length ? (([e, r] = t), (o = n(e, r)), c) : [o(0), o(1)];
		};
	}
	return (
		(c.domain = function (i) {
			return arguments.length
				? (([a, u] = i), (n = r((a *= 1))), (t = r((u *= 1))), (e = n === t ? 0 : 1 / (t - n)), c)
				: [a, u];
		}),
		(c.clamp = function (n) {
			return arguments.length ? ((l = !!n), c) : l;
		}),
		(c.interpolator = function (n) {
			return arguments.length ? ((o = n), c) : o;
		}),
		(c.range = f(nQ)),
		(c.rangeRound = f(nW)),
		(c.unknown = function (n) {
			return arguments.length ? ((i = n), c) : i;
		}),
		function (i) {
			return ((r = i), (n = i(a)), (t = i(u)), (e = n === t ? 0 : 1 / (t - n)), c);
		}
	);
});
/** @line 945 */
(function scale(x) {
	return x == null || isNaN((x = +x))
		? unknown
		: interpolator(
				k10 === 0
					? 0.5
					: ((x = (transform(x) - t03) * k10), clamp ? Math.max(0, Math.min(1, x)) : x),
			);
});
/** @line 945 */
(function c(t) {
	return null == t || isNaN((t *= 1))
		? i
		: o(0 === e ? 0.5 : ((t = (r(t) - n) * e), l ? Math.max(0, Math.min(1, t)) : t));
});
/** @line 949 */
(function (_) {
	return arguments.length
		? (([x0, x1] = _),
			(t03 = transform((x0 = +x0))),
			(t13 = transform((x1 = +x1))),
			(k10 = t03 === t13 ? 0 : 1 / (t13 - t03)),
			scale)
		: [x0, x1];
});
/** @line 949 */
(function (i) {
	return arguments.length
		? (([a, u] = i), (n = r((a *= 1))), (t = r((u *= 1))), (e = n === t ? 0 : 1 / (t - n)), c)
		: [a, u];
});
/** @line 961 */
(function range2(interpolate) {
	return function (_) {
		var r0, r1;
		return arguments.length
			? (([r0, r1] = _), (interpolator = interpolate(r0, r1)), scale)
			: [interpolator(0), interpolator(1)];
	};
});
/** @line 962 */
(function (_) {
	var r0, r1;
	return arguments.length
		? (([r0, r1] = _), (interpolator = interpolate(r0, r1)), scale)
		: [interpolator(0), interpolator(1)];
});
/** @line 976 */
(function (t) {
	((transform = t), (t03 = t(x0)), (t13 = t(x1)), (k10 = t03 === t13 ? 0 : 1 / (t13 - t03)));
	return scale;
});
/** @line 976 */
(function (l) {
	return ((o = l), (e = l(n)), (r = l(t)), (i = e === r ? 0 : 1 / (r - e)), f);
});
/** @line 1000 */
(function sequentialLog() {
	var scale = loggish(transformer$1()).domain([1, 10]);
	scale.copy = function () {
		return copy(scale, sequentialLog()).base(scale.base());
	};
	return initInterpolator.apply(scale, arguments);
});
/** @line 1000 */
(function ei() {
	var n = re(Ut()).domain([1, 10]);
	return (
		(n.copy = function () {
			return fn(n, ei()).base(n.base());
		}),
		rn.apply(n, arguments)
	);
});
/** @line 1034 */
(function sequentialQuantile() {
	var domain = [],
		interpolator = identity$1;
	function scale(x) {
		if (x != null && !isNaN((x = +x)))
			return interpolator((bisectRight(domain, x, 1) - 1) / (domain.length - 1));
	}
	scale.domain = function (_) {
		if (!arguments.length) return domain.slice();
		domain = [];
		for (let d of _) if (d != null && !isNaN((d = +d))) domain.push(d);
		domain.sort(ascending);
		return scale;
	};
	scale.interpolator = function (_) {
		return arguments.length ? ((interpolator = _), scale) : interpolator;
	};
	scale.range = function () {
		return domain.map((d, i) => interpolator(i / (domain.length - 1)));
	};
	scale.quantiles = function (n) {
		return Array.from({ length: n + 1 }, (_, i) => quantile(domain, i / n));
	};
	scale.copy = function () {
		return sequentialQuantile(interpolator).domain(domain);
	};
	return initInterpolator.apply(scale, arguments);
});
/** @line 1034 */
(function ii() {
	var n = [],
		t = Y;
	function e(r) {
		if (r != null && !isNaN((r = +r))) return t((Cn(n, r, 1) - 1) / (n.length - 1));
	}
	return (
		(e.domain = function (r) {
			if (!arguments.length) return n.slice();
			n = [];
			for (let i of r) i != null && !isNaN((i = +i)) && n.push(i);
			return (n.sort(G), e);
		}),
		(e.interpolator = function (r) {
			return arguments.length ? ((t = r), e) : t;
		}),
		(e.range = function () {
			return n.map((r, i) => t(i / (n.length - 1)));
		}),
		(e.quantiles = function (r) {
			return Array.from({ length: r + 1 }, (i, o) => be(n, o / r));
		}),
		(e.copy = function () {
			return ii(t).domain(n);
		}),
		rn.apply(e, arguments)
	);
});
/** @line 1038 */
(function scale(x) {
	if (x != null && !isNaN((x = +x)))
		return interpolator((bisectRight(domain, x, 1) - 1) / (domain.length - 1));
});
/** @line 1038 */
(function r(n) {
	if (null != n && !isNaN((n *= 1))) return e((M(t, n, 1) - 1) / (t.length - 1));
});
/** @line 1042 */
(function (_) {
	if (!arguments.length) return domain.slice();
	domain = [];
	for (let d of _) if (d != null && !isNaN((d = +d))) domain.push(d);
	domain.sort(ascending);
	return scale;
});
/** @line 1042 */
(function (r) {
	if (!arguments.length) return n.slice();
	n = [];
	for (let i of r) i != null && !isNaN((i = +i)) && n.push(i);
	return (n.sort(G), e);
});
/** @line 1042 */
(function (n) {
	if (!arguments.length) return t.slice();
	for (let e of ((t = []), n)) null == e || isNaN((e *= 1)) || t.push(e);
	return (t.sort(g), r);
});
/** @line 1069 */
(function transformer() {
	var x0 = 0,
		x1 = 0.5,
		x2 = 1,
		s = 1,
		t03,
		t13,
		t22,
		k10,
		k21,
		interpolator = identity$1,
		transform,
		clamp = false,
		unknown;
	function scale(x) {
		return x == null || isNaN((x = +x))
			? unknown
			: ((x = 0.5 + ((x = +transform(x)) - t13) * (s * x < s * t13 ? k10 : k21)),
				interpolator(clamp ? Math.max(0, Math.min(1, x)) : x));
	}
	scale.domain = function (_) {
		return arguments.length
			? (([x0, x1, x2] = _),
				(t03 = transform((x0 = +x0))),
				(t13 = transform((x1 = +x1))),
				(t22 = transform((x2 = +x2))),
				(k10 = t03 === t13 ? 0 : 0.5 / (t13 - t03)),
				(k21 = t13 === t22 ? 0 : 0.5 / (t22 - t13)),
				(s = t13 < t03 ? -1 : 1),
				scale)
			: [x0, x1, x2];
	};
	scale.clamp = function (_) {
		return arguments.length ? ((clamp = !!_), scale) : clamp;
	};
	scale.interpolator = function (_) {
		return arguments.length ? ((interpolator = _), scale) : interpolator;
	};
	function range2(interpolate) {
		return function (_) {
			var r0, r1, r2;
			return arguments.length
				? (([r0, r1, r2] = _), (interpolator = piecewise(interpolate, [r0, r1, r2])), scale)
				: [interpolator(0), interpolator(0.5), interpolator(1)];
		};
	}
	scale.range = range2(value);
	scale.rangeRound = range2(round);
	scale.unknown = function (_) {
		return arguments.length ? ((unknown = _), scale) : unknown;
	};
	return function (t) {
		((transform = t),
			(t03 = t(x0)),
			(t13 = t(x1)),
			(t22 = t(x2)),
			(k10 = t03 === t13 ? 0 : 0.5 / (t13 - t03)),
			(k21 = t13 === t22 ? 0 : 0.5 / (t22 - t13)),
			(s = t13 < t03 ? -1 : 1));
		return scale;
	};
});
/** @line 1069 */
(function At() {
	var n = 0,
		t = 0.5,
		e = 1,
		r = 1,
		i,
		o,
		u,
		a,
		c,
		f = Y,
		h,
		l = !1,
		s;
	function m(d) {
		return d == null || isNaN((d = +d))
			? s
			: ((d = 0.5 + ((d = +h(d)) - o) * (r * d < r * o ? a : c)),
				f(l ? Math.max(0, Math.min(1, d)) : d));
	}
	((m.domain = function (d) {
		return arguments.length
			? (([n, t, e] = d),
				(i = h((n = +n))),
				(o = h((t = +t))),
				(u = h((e = +e))),
				(a = i === o ? 0 : 0.5 / (o - i)),
				(c = o === u ? 0 : 0.5 / (u - o)),
				(r = o < i ? -1 : 1),
				m)
			: [n, t, e];
	}),
		(m.clamp = function (d) {
			return arguments.length ? ((l = !!d), m) : l;
		}),
		(m.interpolator = function (d) {
			return arguments.length ? ((f = d), m) : f;
		}));
	function M(d) {
		return function (T) {
			var N, q, D;
			return arguments.length ? (([N, q, D] = T), (f = ir(d, [N, q, D])), m) : [f(0), f(0.5), f(1)];
		};
	}
	return (
		(m.range = M(dn)),
		(m.rangeRound = M(mt)),
		(m.unknown = function (d) {
			return arguments.length ? ((s = d), m) : s;
		}),
		function (d) {
			return (
				(h = d),
				(i = d(n)),
				(o = d(t)),
				(u = d(e)),
				(a = i === o ? 0 : 0.5 / (o - i)),
				(c = o === u ? 0 : 0.5 / (u - o)),
				(r = o < i ? -1 : 1),
				m
			);
		}
	);
});
/** @line 1084 */
(function scale(x) {
	return x == null || isNaN((x = +x))
		? unknown
		: ((x = 0.5 + ((x = +transform(x)) - t13) * (s * x < s * t13 ? k10 : k21)),
			interpolator(clamp ? Math.max(0, Math.min(1, x)) : x));
});
/** @line 1084 */
(function g(n) {
	return null == n || isNaN((n *= 1))
		? u
		: ((n = 0.5 + ((n = +a(n)) - t) * (f * n < f * t ? r : i)),
			s(h ? Math.max(0, Math.min(1, n)) : n));
});
/** @line 1088 */
(function (_) {
	return arguments.length
		? (([x0, x1, x2] = _),
			(t03 = transform((x0 = +x0))),
			(t13 = transform((x1 = +x1))),
			(t22 = transform((x2 = +x2))),
			(k10 = t03 === t13 ? 0 : 0.5 / (t13 - t03)),
			(k21 = t13 === t22 ? 0 : 0.5 / (t22 - t13)),
			(s = t13 < t03 ? -1 : 1),
			scale)
		: [x0, x1, x2];
});
/** @line 1088 */
(function (u) {
	return arguments.length
		? (([o, l, c] = u),
			(n = a((o *= 1))),
			(t = a((l *= 1))),
			(e = a((c *= 1))),
			(r = n === t ? 0 : 0.5 / (t - n)),
			(i = t === e ? 0 : 0.5 / (e - t)),
			(f = t < n ? -1 : 1),
			g)
		: [o, l, c];
});
/** @line 1100 */
(function range2(interpolate) {
	return function (_) {
		var r0, r1, r2;
		return arguments.length
			? (([r0, r1, r2] = _), (interpolator = piecewise(interpolate, [r0, r1, r2])), scale)
			: [interpolator(0), interpolator(0.5), interpolator(1)];
	};
});
/** @line 1101 */
(function (_) {
	var r0, r1, r2;
	return arguments.length
		? (([r0, r1, r2] = _), (interpolator = piecewise(interpolate, [r0, r1, r2])), scale)
		: [interpolator(0), interpolator(0.5), interpolator(1)];
});
/** @line 1115 */
(function (t) {
	((transform = t),
		(t03 = t(x0)),
		(t13 = t(x1)),
		(t22 = t(x2)),
		(k10 = t03 === t13 ? 0 : 0.5 / (t13 - t03)),
		(k21 = t13 === t22 ? 0 : 0.5 / (t22 - t13)),
		(s = t13 < t03 ? -1 : 1));
	return scale;
});
/** @line 1115 */
(function (d) {
	return (
		(h = d),
		(i = d(n)),
		(o = d(t)),
		(u = d(e)),
		(a = i === o ? 0 : 0.5 / (o - i)),
		(c = o === u ? 0 : 0.5 / (u - o)),
		(r = o < i ? -1 : 1),
		m
	);
});
/** @line 1131 */
(function divergingLog() {
	var scale = loggish(transformer()).domain([0.1, 1, 10]);
	scale.copy = function () {
		return copy(scale, divergingLog()).base(scale.base());
	};
	return initInterpolator.apply(scale, arguments);
});
/** @line 1131 */
(function ui() {
	var n = re(At()).domain([0.1, 1, 10]);
	return (
		(n.copy = function () {
			return fn(n, ui()).base(n.base());
		}),
		rn.apply(n, arguments)
	);
});
