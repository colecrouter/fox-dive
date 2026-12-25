// Reference data only. Adapted from readable and minified builds, with isolated function wrappers and formatting.
// See REFERENCES-LICENSE.txt for upstream notices.
/**
 * @package decimal.js
 * @version 10.6.0
 * @source https://unpkg.com/decimal.js@10.6.0/decimal.mjs
 * @license MIT
 */
/** @line 221 */
(function (min2, max2) {
	var k,
		x = this,
		Ctor = x.constructor;
	min2 = new Ctor(min2);
	max2 = new Ctor(max2);
	if (!min2.s || !max2.s) return new Ctor(NaN);
	if (min2.gt(max2)) throw Error(invalidArgument + max2);
	k = x.cmp(min2);
	return k < 0 ? min2 : x.cmp(max2) > 0 ? max2 : new Ctor(x);
});
/** @line 221 */
(function (e, i) {
	var n,
		r = this,
		s = r.constructor;
	if (((e = new s(e)), (i = new s(i)), !e.s || !i.s)) return new s(NaN);
	if (e.gt(i)) throw Error(H + i);
	return ((n = r.cmp(e)), n < 0 ? e : r.cmp(i) > 0 ? i : new s(r));
});
/** @line 221 */
(function (n, i) {
	var e = this.constructor;
	if (((n = new e(n)), (i = new e(i)), !n.s || !i.s)) return new e(0 / 0);
	if (n.gt(i)) throw Error(d + i);
	return 0 > this.cmp(n) ? n : this.cmp(i) > 0 ? i : new e(this);
});
/** @line 242 */
(function (y) {
	var i,
		j,
		xdL,
		ydL,
		x = this,
		xd = x.d,
		yd = (y = new x.constructor(y)).d,
		xs = x.s,
		ys = y.s;
	if (!xd || !yd) {
		return !xs || !ys ? NaN : xs !== ys ? xs : xd === yd ? 0 : !xd ^ (xs < 0) ? 1 : -1;
	}
	if (!xd[0] || !yd[0]) return xd[0] ? xs : yd[0] ? -ys : 0;
	if (xs !== ys) return xs;
	if (x.e !== y.e) return (x.e > y.e) ^ (xs < 0) ? 1 : -1;
	xdL = xd.length;
	ydL = yd.length;
	for (i = 0, j = xdL < ydL ? xdL : ydL; i < j; ++i) {
		if (xd[i] !== yd[i]) return (xd[i] > yd[i]) ^ (xs < 0) ? 1 : -1;
	}
	return xdL === ydL ? 0 : (xdL > ydL) ^ (xs < 0) ? 1 : -1;
});
/** @line 242 */
(function (e) {
	var i,
		n,
		r,
		s,
		t = this,
		o = t.d,
		u = (e = new t.constructor(e)).d,
		c = t.s,
		f = e.s;
	if (!o || !u) return !c || !f ? NaN : c !== f ? c : o === u ? 0 : !o ^ (c < 0) ? 1 : -1;
	if (!o[0] || !u[0]) return o[0] ? c : u[0] ? -f : 0;
	if (c !== f) return c;
	if (t.e !== e.e) return (t.e > e.e) ^ (c < 0) ? 1 : -1;
	for (r = o.length, s = u.length, i = 0, n = r < s ? r : s; i < n; ++i)
		if (o[i] !== u[i]) return (o[i] > u[i]) ^ (c < 0) ? 1 : -1;
	return r === s ? 0 : (r > s) ^ (c < 0) ? 1 : -1;
});
/** @line 242 */
(function (n) {
	var i,
		e,
		t,
		r,
		s = this.d,
		o = (n = new this.constructor(n)).d,
		u = this.s,
		c = n.s;
	if (!s || !o) return u && c ? (u !== c ? u : s === o ? 0 : !s ^ (u < 0) ? 1 : -1) : 0 / 0;
	if (!s[0] || !o[0]) return s[0] ? u : o[0] ? -c : 0;
	if (u !== c) return u;
	if (this.e !== n.e) return (this.e > n.e) ^ (u < 0) ? 1 : -1;
	for (t = s.length, i = 0, e = t < (r = o.length) ? t : r; i < e; ++i)
		if (s[i] !== o[i]) return (s[i] > o[i]) ^ (u < 0) ? 1 : -1;
	return t === r ? 0 : (t > r) ^ (u < 0) ? 1 : -1;
});
/** @line 290 */
(function () {
	var pr,
		rm,
		x = this,
		Ctor = x.constructor;
	if (!x.d) return new Ctor(NaN);
	if (!x.d[0]) return new Ctor(1);
	pr = Ctor.precision;
	rm = Ctor.rounding;
	Ctor.precision = pr + Math.max(x.e, x.sd()) + LOG_BASE;
	Ctor.rounding = 1;
	x = cosine(Ctor, toLessThanHalfPi(Ctor, x));
	Ctor.precision = pr;
	Ctor.rounding = rm;
	return finalise(quadrant == 2 || quadrant == 3 ? x.neg() : x, pr, rm, true);
});
/** @line 290 */
(function () {
	var e,
		i,
		n = this,
		r = n.constructor;
	return n.d
		? n.d[0]
			? ((e = r.precision),
				(i = r.rounding),
				(r.precision = e + Math.max(n.e, n.sd()) + w),
				(r.rounding = 1),
				(n = Re(r, Pe(r, n))),
				(r.precision = e),
				(r.rounding = i),
				p(U == 2 || U == 3 ? n.neg() : n, e, i, !0))
			: new r(1)
		: new r(NaN);
});
/** @line 290 */
(function () {
	var n,
		e,
		t = this,
		r = t.constructor;
	return t.d
		? t.d[0]
			? ((n = r.precision),
				(e = r.rounding),
				(r.precision = n + Math.max(t.e, t.sd()) + 7),
				(r.rounding = 1),
				(t = (function (n, i) {
					var e, t, r;
					if (i.isZero()) return i;
					((t = i.d.length) < 32
						? (r = (1 / $(4, (e = Math.ceil(t / 3)))).toString())
						: ((e = 16), (r = "2.3283064365386962890625e-10")),
						(n.precision += e),
						(i = j(n, 1, i.times(r), new n(1))));
					for (var s = e; s--;) {
						var o = i.times(i);
						i = o.times(o).minus(o).times(8).plus(1);
					}
					return ((n.precision -= e), i);
				})(r, W(r, t))),
				(r.precision = n),
				(r.rounding = e),
				Z(2 == i || 3 == i ? t.neg() : t, n, e, !0))
			: new r(1)
		: new r(0 / 0);
});
/** @line 330 */
(function () {
	var e,
		m,
		n,
		r,
		rep,
		s,
		sd,
		t,
		t3,
		t3plusx,
		x = this,
		Ctor = x.constructor;
	if (!x.isFinite() || x.isZero()) return new Ctor(x);
	external = false;
	s = x.s * mathpow(x.s * x, 1 / 3);
	if (!s || Math.abs(s) == 1 / 0) {
		n = digitsToString(x.d);
		e = x.e;
		if ((s = (e - n.length + 1) % 3)) n += s == 1 || s == -2 ? "0" : "00";
		s = mathpow(n, 1 / 3);
		e = mathfloor((e + 1) / 3) - (e % 3 == (e < 0 ? -1 : 2));
		if (s == 1 / 0) {
			n = "5e" + e;
		} else {
			n = s.toExponential();
			n = n.slice(0, n.indexOf("e") + 1) + e;
		}
		r = new Ctor(n);
		r.s = x.s;
	} else {
		r = new Ctor(s.toString());
	}
	sd = (e = Ctor.precision) + 3;
	for (;;) {
		t = r;
		t3 = t.times(t).times(t);
		t3plusx = t3.plus(x);
		r = divide(t3plusx.plus(x).times(t), t3plusx.plus(t3), sd + 2, 1);
		if (digitsToString(t.d).slice(0, sd) === (n = digitsToString(r.d)).slice(0, sd)) {
			n = n.slice(sd - 3, sd + 1);
			if (n == "9999" || (!rep && n == "4999")) {
				if (!rep) {
					finalise(t, e + 1, 0);
					if (t.times(t).times(t).eq(x)) {
						r = t;
						break;
					}
				}
				sd += 4;
				rep = 1;
			} else {
				if (!+n || (!+n.slice(1) && n.charAt(0) == "5")) {
					finalise(r, e + 1, 1);
					m = !r.times(r).times(r).eq(x);
				}
				break;
			}
		}
	}
	external = true;
	return finalise(r, e, Ctor.rounding, m);
});
/** @line 330 */
(function () {
	var e,
		i,
		n,
		r,
		s,
		t,
		o,
		u,
		c,
		f,
		l = this,
		a = l.constructor;
	if (!l.isFinite() || l.isZero()) return new a(l);
	for (
		m = !1,
			t = l.s * C(l.s * l, 1 / 3),
			!t || Math.abs(t) == 1 / 0
				? ((n = S(l.d)),
					(e = l.e),
					(t = (e - n.length + 1) % 3) && (n += t == 1 || t == -2 ? "0" : "00"),
					(t = C(n, 1 / 3)),
					(e = L((e + 1) / 3) - (e % 3 == (e < 0 ? -1 : 2))),
					t == 1 / 0
						? (n = "5e" + e)
						: ((n = t.toExponential()), (n = n.slice(0, n.indexOf("e") + 1) + e)),
					(r = new a(n)),
					(r.s = l.s))
				: (r = new a(t.toString())),
			o = (e = a.precision) + 3;
		;
	)
		if (
			((u = r),
			(c = u.times(u).times(u)),
			(f = c.plus(l)),
			(r = k(f.plus(l).times(u), f.plus(c), o + 2, 1)),
			S(u.d).slice(0, o) === (n = S(r.d)).slice(0, o))
		)
			if (((n = n.slice(o - 3, o + 1)), n == "9999" || (!s && n == "4999"))) {
				if (!s && (p(u, e + 1, 0), u.times(u).times(u).eq(l))) {
					r = u;
					break;
				}
				((o += 4), (s = 1));
			} else {
				(!+n || (!+n.slice(1) && n.charAt(0) == "5")) &&
					(p(r, e + 1, 1), (i = !r.times(r).times(r).eq(l)));
				break;
			}
	return ((m = !0), p(r, e, a.rounding, i));
});
/** @line 330 */
(function () {
	var n,
		i,
		e,
		t,
		r,
		s,
		o,
		u,
		c,
		h,
		l = this.constructor;
	if (!this.isFinite() || this.isZero()) return new l(this);
	for (
		f = !1,
			(s = this.s * m(this.s * this, 1 / 3)) && 1 / 0 != Math.abs(s)
				? (t = new l(s.toString()))
				: ((e = q(this.d)),
					(s = ((n = this.e) - e.length + 1) % 3) && (e += 1 == s || -2 == s ? "0" : "00"),
					(s = m(e, 1 / 3)),
					(n = w((n + 1) / 3) - (n % 3 == (n < 0 ? -1 : 2))),
					((t = new l(
						(e = 1 / 0 == s ? "5e" + n : (e = s.toExponential()).slice(0, e.indexOf("e") + 1) + n),
					)).s = this.s)),
			o = (n = l.precision) + 3;
		;
	)
		if (
			((t = D(
				(h = (c = (u = t).times(u).times(u)).plus(this)).plus(this).times(u),
				h.plus(c),
				o + 2,
				1,
			)),
			q(u.d).slice(0, o) === (e = q(t.d)).slice(0, o))
		) {
			if ("9999" != (e = e.slice(o - 3, o + 1)) && (r || "4999" != e)) {
				(+e && (+e.slice(1) || "5" != e.charAt(0))) ||
					(Z(t, n + 1, 1), (i = !t.times(t).times(t).eq(this)));
				break;
			}
			if (!r && (Z(u, n + 1, 0), u.times(u).times(u).eq(this))) {
				t = u;
				break;
			}
			((o += 4), (r = 1));
		}
	return ((f = !0), Z(t, n, l.rounding, i));
});
/** @line 424 */
(function () {
	var w,
		d = this.d,
		n = NaN;
	if (d) {
		w = d.length - 1;
		n = (w - mathfloor(this.e / LOG_BASE)) * LOG_BASE;
		w = d[w];
		if (w) for (; w % 10 == 0; w /= 10) n--;
		if (n < 0) n = 0;
	}
	return n;
});
/** @line 424 */
(function () {
	var e,
		i = this.d,
		n = NaN;
	if (i) {
		if (((e = i.length - 1), (n = (e - L(this.e / w)) * w), (e = i[e]), e))
			for (; e % 10 == 0; e /= 10) n--;
		n < 0 && (n = 0);
	}
	return n;
});
/** @line 424 */
(function () {
	var n,
		i = this.d,
		e = 0 / 0;
	if (i) {
		if (((e = ((n = i.length - 1) - w(this.e / 7)) * 7), (n = i[n])))
			for (; n % 10 == 0; n /= 10) e--;
		e < 0 && (e = 0);
	}
	return e;
});
/** @line 474 */
(function (y) {
	var x = this,
		Ctor = x.constructor;
	return finalise(divide(x, new Ctor(y), 0, 1, 1), Ctor.precision, Ctor.rounding);
});
/** @line 546 */
(function () {
	var k,
		n,
		pr,
		rm,
		len,
		x = this,
		Ctor = x.constructor,
		one = new Ctor(1);
	if (!x.isFinite()) return new Ctor(x.s ? 1 / 0 : NaN);
	if (x.isZero()) return one;
	pr = Ctor.precision;
	rm = Ctor.rounding;
	Ctor.precision = pr + Math.max(x.e, x.sd()) + 4;
	Ctor.rounding = 1;
	len = x.d.length;
	if (len < 32) {
		k = Math.ceil(len / 3);
		n = (1 / tinyPow(4, k)).toString();
	} else {
		k = 16;
		n = "2.3283064365386962890625e-10";
	}
	x = taylorSeries(Ctor, 1, x.times(n), new Ctor(1), true);
	var cosh2_x,
		i = k,
		d8 = new Ctor(8);
	for (; i--;) {
		cosh2_x = x.times(x);
		x = one.minus(cosh2_x.times(d8.minus(cosh2_x.times(d8))));
	}
	return finalise(x, (Ctor.precision = pr), (Ctor.rounding = rm), true);
});
/** @line 546 */
(function () {
	var e,
		i,
		n,
		r,
		s,
		t = this,
		o = t.constructor,
		u = new o(1);
	if (!t.isFinite()) return new o(t.s ? 1 / 0 : NaN);
	if (t.isZero()) return u;
	((n = o.precision),
		(r = o.rounding),
		(o.precision = n + Math.max(t.e, t.sd()) + 4),
		(o.rounding = 1),
		(s = t.d.length),
		s < 32
			? ((e = Math.ceil(s / 3)), (i = (1 / te(4, e)).toString()))
			: ((e = 16), (i = "2.3283064365386962890625e-10")),
		(t = G(o, 1, t.times(i), new o(1), !0)));
	for (var c, f = e, l = new o(8); f--;)
		((c = t.times(t)), (t = u.minus(c.times(l.minus(c.times(l))))));
	return p(t, (o.precision = n), (o.rounding = r), !0);
});
/** @line 546 */
(function () {
	var n,
		i,
		e,
		t,
		r,
		s = this,
		o = s.constructor,
		u = new o(1);
	if (!s.isFinite()) return new o(s.s ? 1 / 0 : 0 / 0);
	if (s.isZero()) return u;
	((e = o.precision),
		(t = o.rounding),
		(o.precision = e + Math.max(s.e, s.sd()) + 4),
		(o.rounding = 1),
		(r = s.d.length) < 32
			? (i = (1 / $(4, (n = Math.ceil(r / 3)))).toString())
			: ((n = 16), (i = "2.3283064365386962890625e-10")),
		(s = j(o, 1, s.times(i), new o(1), !0)));
	for (var c, h = n, f = new o(8); h--;)
		((c = s.times(s)), (s = u.minus(c.times(f.minus(c.times(f))))));
	return Z(s, (o.precision = e), (o.rounding = t), !0);
});
/** @line 619 */
(function () {
	var k,
		pr,
		rm,
		len,
		x = this,
		Ctor = x.constructor;
	if (!x.isFinite() || x.isZero()) return new Ctor(x);
	pr = Ctor.precision;
	rm = Ctor.rounding;
	Ctor.precision = pr + Math.max(x.e, x.sd()) + 4;
	Ctor.rounding = 1;
	len = x.d.length;
	if (len < 3) {
		x = taylorSeries(Ctor, 2, x, x, true);
	} else {
		k = 1.4 * Math.sqrt(len);
		k = k > 16 ? 16 : k | 0;
		x = x.times(1 / tinyPow(5, k));
		x = taylorSeries(Ctor, 2, x, x, true);
		var sinh2_x,
			d5 = new Ctor(5),
			d16 = new Ctor(16),
			d20 = new Ctor(20);
		for (; k--;) {
			sinh2_x = x.times(x);
			x = x.times(d5.plus(sinh2_x.times(d16.times(sinh2_x).plus(d20))));
		}
	}
	Ctor.precision = pr;
	Ctor.rounding = rm;
	return finalise(x, pr, rm, true);
});
/** @line 619 */
(function () {
	var e,
		i,
		n,
		r,
		s = this,
		t = s.constructor;
	if (!s.isFinite() || s.isZero()) return new t(s);
	if (
		((i = t.precision),
		(n = t.rounding),
		(t.precision = i + Math.max(s.e, s.sd()) + 4),
		(t.rounding = 1),
		(r = s.d.length),
		r < 3)
	)
		s = G(t, 2, s, s, !0);
	else {
		((e = 1.4 * Math.sqrt(r)),
			(e = e > 16 ? 16 : e | 0),
			(s = s.times(1 / te(5, e))),
			(s = G(t, 2, s, s, !0)));
		for (var o, u = new t(5), c = new t(16), f = new t(20); e--;)
			((o = s.times(s)), (s = s.times(u.plus(o.times(c.times(o).plus(f))))));
	}
	return ((t.precision = i), (t.rounding = n), p(s, i, n, !0));
});
/** @line 619 */
(function () {
	var n,
		i,
		e,
		t,
		r = this,
		s = r.constructor;
	if (!r.isFinite() || r.isZero()) return new s(r);
	if (
		((i = s.precision),
		(e = s.rounding),
		(s.precision = i + Math.max(r.e, r.sd()) + 4),
		(s.rounding = 1),
		(t = r.d.length) < 3)
	)
		r = j(s, 2, r, r, !0);
	else {
		((n = (n = 1.4 * Math.sqrt(t)) > 16 ? 16 : 0 | n),
			(r = j(s, 2, (r = r.times(1 / $(5, n))), r, !0)));
		for (var o, u = new s(5), c = new s(16), h = new s(20); n--;)
			((o = r.times(r)), (r = r.times(u.plus(o.times(c.times(o).plus(h))))));
	}
	return ((s.precision = i), (s.rounding = e), Z(r, i, e, !0));
});
/** @line 685 */
(function () {
	var pr,
		rm,
		x = this,
		Ctor = x.constructor;
	if (!x.isFinite()) return new Ctor(x.s);
	if (x.isZero()) return new Ctor(x);
	pr = Ctor.precision;
	rm = Ctor.rounding;
	Ctor.precision = pr + 7;
	Ctor.rounding = 1;
	return divide(x.sinh(), x.cosh(), (Ctor.precision = pr), (Ctor.rounding = rm));
});
/** @line 685 */
(function () {
	var e,
		i,
		n = this,
		r = n.constructor;
	return n.isFinite()
		? n.isZero()
			? new r(n)
			: ((e = r.precision),
				(i = r.rounding),
				(r.precision = e + 7),
				(r.rounding = 1),
				k(n.sinh(), n.cosh(), (r.precision = e), (r.rounding = i)))
		: new r(n.s);
});
/** @line 685 */
(function () {
	var n,
		i,
		e = this.constructor;
	return this.isFinite()
		? this.isZero()
			? new e(this)
			: ((n = e.precision),
				(i = e.rounding),
				(e.precision = n + 7),
				(e.rounding = 1),
				D(this.sinh(), this.cosh(), (e.precision = n), (e.rounding = i)))
		: new e(this.s);
});
/** @line 721 */
(function () {
	var x = this,
		Ctor = x.constructor,
		k = x.abs().cmp(1),
		pr = Ctor.precision,
		rm = Ctor.rounding;
	if (k !== -1) {
		return k === 0 ? (x.isNeg() ? getPi(Ctor, pr, rm) : new Ctor(0)) : new Ctor(NaN);
	}
	if (x.isZero()) return getPi(Ctor, pr + 4, rm).times(0.5);
	Ctor.precision = pr + 6;
	Ctor.rounding = 1;
	x = new Ctor(1).minus(x).div(x.plus(1)).sqrt().atan();
	Ctor.precision = pr;
	Ctor.rounding = rm;
	return x.times(2);
});
/** @line 721 */
(function () {
	var e = this,
		i = e.constructor,
		n = e.abs().cmp(1),
		r = i.precision,
		s = i.rounding;
	return n !== -1
		? n === 0
			? e.isNeg()
				? _(i, r, s)
				: new i(0)
			: new i(NaN)
		: e.isZero()
			? _(i, r + 4, s).times(0.5)
			: ((i.precision = r + 6),
				(i.rounding = 1),
				(e = new i(1).minus(e).div(e.plus(1)).sqrt().atan()),
				(i.precision = r),
				(i.rounding = s),
				e.times(2));
});
/** @line 721 */
(function () {
	var n = this,
		i = n.constructor,
		e = n.abs().cmp(1),
		t = i.precision,
		r = i.rounding;
	return -1 !== e
		? 0 === e
			? n.isNeg()
				? R(i, t, r)
				: new i(0)
			: new i(0 / 0)
		: n.isZero()
			? R(i, t + 4, r).times(0.5)
			: ((i.precision = t + 6),
				(i.rounding = 1),
				(n = new i(1).minus(n).div(n.plus(1)).sqrt().atan()),
				(i.precision = t),
				(i.rounding = r),
				n.times(2));
});
/** @line 772 */
(function () {
	var pr,
		rm,
		x = this,
		Ctor = x.constructor;
	if (x.lte(1)) return new Ctor(x.eq(1) ? 0 : NaN);
	if (!x.isFinite()) return new Ctor(x);
	pr = Ctor.precision;
	rm = Ctor.rounding;
	Ctor.precision = pr + Math.max(Math.abs(x.e), x.sd()) + 4;
	Ctor.rounding = 1;
	external = false;
	x = x.times(x).minus(1).sqrt().plus(x);
	external = true;
	Ctor.precision = pr;
	Ctor.rounding = rm;
	return x.ln();
});
/** @line 772 */
(function () {
	var e,
		i,
		n = this,
		r = n.constructor;
	return n.lte(1)
		? new r(n.eq(1) ? 0 : NaN)
		: n.isFinite()
			? ((e = r.precision),
				(i = r.rounding),
				(r.precision = e + Math.max(Math.abs(n.e), n.sd()) + 4),
				(r.rounding = 1),
				(m = !1),
				(n = n.times(n).minus(1).sqrt().plus(n)),
				(m = !0),
				(r.precision = e),
				(r.rounding = i),
				n.ln())
			: new r(n);
});
/** @line 772 */
(function () {
	var n,
		i,
		e = this,
		t = e.constructor;
	return e.lte(1)
		? new t(e.eq(1) ? 0 : 0 / 0)
		: e.isFinite()
			? ((n = t.precision),
				(i = t.rounding),
				(t.precision = n + Math.max(Math.abs(e.e), e.sd()) + 4),
				(t.rounding = 1),
				(f = !1),
				(e = e.times(e).minus(1).sqrt().plus(e)),
				(f = !0),
				(t.precision = n),
				(t.rounding = i),
				e.ln())
			: new t(e);
});
/** @line 812 */
(function () {
	var pr,
		rm,
		x = this,
		Ctor = x.constructor;
	if (!x.isFinite() || x.isZero()) return new Ctor(x);
	pr = Ctor.precision;
	rm = Ctor.rounding;
	Ctor.precision = pr + 2 * Math.max(Math.abs(x.e), x.sd()) + 6;
	Ctor.rounding = 1;
	external = false;
	x = x.times(x).plus(1).sqrt().plus(x);
	external = true;
	Ctor.precision = pr;
	Ctor.rounding = rm;
	return x.ln();
});
/** @line 812 */
(function () {
	var e,
		i,
		n = this,
		r = n.constructor;
	return !n.isFinite() || n.isZero()
		? new r(n)
		: ((e = r.precision),
			(i = r.rounding),
			(r.precision = e + 2 * Math.max(Math.abs(n.e), n.sd()) + 6),
			(r.rounding = 1),
			(m = !1),
			(n = n.times(n).plus(1).sqrt().plus(n)),
			(m = !0),
			(r.precision = e),
			(r.rounding = i),
			n.ln());
});
/** @line 854 */
(function () {
	var pr,
		rm,
		wpr,
		xsd,
		x = this,
		Ctor = x.constructor;
	if (!x.isFinite()) return new Ctor(NaN);
	if (x.e >= 0) return new Ctor(x.abs().eq(1) ? x.s / 0 : x.isZero() ? x : NaN);
	pr = Ctor.precision;
	rm = Ctor.rounding;
	xsd = x.sd();
	if (Math.max(xsd, pr) < 2 * -x.e - 1) return finalise(new Ctor(x), pr, rm, true);
	Ctor.precision = wpr = xsd - x.e;
	x = divide(x.plus(1), new Ctor(1).minus(x), wpr + pr, 1);
	Ctor.precision = pr + 4;
	Ctor.rounding = 1;
	x = x.ln();
	Ctor.precision = pr;
	Ctor.rounding = rm;
	return x.times(0.5);
});
/** @line 854 */
(function () {
	var e,
		i,
		n,
		r,
		s = this,
		t = s.constructor;
	return s.isFinite()
		? s.e >= 0
			? new t(s.abs().eq(1) ? s.s / 0 : s.isZero() ? s : NaN)
			: ((e = t.precision),
				(i = t.rounding),
				(r = s.sd()),
				Math.max(r, e) < 2 * -s.e - 1
					? p(new t(s), e, i, !0)
					: ((t.precision = n = r - s.e),
						(s = k(s.plus(1), new t(1).minus(s), n + e, 1)),
						(t.precision = e + 4),
						(t.rounding = 1),
						(s = s.ln()),
						(t.precision = e),
						(t.rounding = i),
						s.times(0.5)))
		: new t(NaN);
});
/** @line 854 */
(function () {
	var n,
		i,
		e,
		t,
		r = this,
		s = r.constructor;
	return r.isFinite()
		? r.e >= 0
			? new s(r.abs().eq(1) ? r.s / 0 : r.isZero() ? r : 0 / 0)
			: ((n = s.precision), (i = s.rounding), Math.max((t = r.sd()), n) < -(2 * r.e) - 1)
				? Z(new s(r), n, i, !0)
				: ((s.precision = e = t - r.e),
					(r = D(r.plus(1), new s(1).minus(r), e + n, 1)),
					(s.precision = n + 4),
					(s.rounding = 1),
					(r = r.ln()),
					(s.precision = n),
					(s.rounding = i),
					r.times(0.5))
		: new s(0 / 0);
});
/** @line 905 */
(function () {
	var halfPi,
		k,
		pr,
		rm,
		x = this,
		Ctor = x.constructor;
	if (x.isZero()) return new Ctor(x);
	k = x.abs().cmp(1);
	pr = Ctor.precision;
	rm = Ctor.rounding;
	if (k !== -1) {
		if (k === 0) {
			halfPi = getPi(Ctor, pr + 4, rm).times(0.5);
			halfPi.s = x.s;
			return halfPi;
		}
		return new Ctor(NaN);
	}
	Ctor.precision = pr + 6;
	Ctor.rounding = 1;
	x = x.div(new Ctor(1).minus(x.times(x)).sqrt().plus(1)).atan();
	Ctor.precision = pr;
	Ctor.rounding = rm;
	return x.times(2);
});
/** @line 905 */
(function () {
	var e,
		i,
		n,
		r,
		s = this,
		t = s.constructor;
	return s.isZero()
		? new t(s)
		: ((i = s.abs().cmp(1)),
			(n = t.precision),
			(r = t.rounding),
			i !== -1
				? i === 0
					? ((e = _(t, n + 4, r).times(0.5)), (e.s = s.s), e)
					: new t(NaN)
				: ((t.precision = n + 6),
					(t.rounding = 1),
					(s = s.div(new t(1).minus(s.times(s)).sqrt().plus(1)).atan()),
					(t.precision = n),
					(t.rounding = r),
					s.times(2)));
});
/** @line 905 */
(function () {
	var n,
		i,
		e,
		t,
		r = this,
		s = r.constructor;
	return r.isZero()
		? new s(r)
		: ((i = r.abs().cmp(1)), (e = s.precision), (t = s.rounding), -1 !== i)
			? 0 === i
				? (((n = R(s, e + 4, t).times(0.5)).s = r.s), n)
				: new s(0 / 0)
			: ((s.precision = e + 6),
				(s.rounding = 1),
				(r = r.div(new s(1).minus(r.times(r)).sqrt().plus(1)).atan()),
				(s.precision = e),
				(s.rounding = t),
				r.times(2));
});
/** @line 962 */
(function () {
	var i,
		j,
		k,
		n,
		px,
		t,
		r,
		wpr,
		x2,
		x = this,
		Ctor = x.constructor,
		pr = Ctor.precision,
		rm = Ctor.rounding;
	if (!x.isFinite()) {
		if (!x.s) return new Ctor(NaN);
		if (pr + 4 <= PI_PRECISION) {
			r = getPi(Ctor, pr + 4, rm).times(0.5);
			r.s = x.s;
			return r;
		}
	} else if (x.isZero()) {
		return new Ctor(x);
	} else if (x.abs().eq(1) && pr + 4 <= PI_PRECISION) {
		r = getPi(Ctor, pr + 4, rm).times(0.25);
		r.s = x.s;
		return r;
	}
	Ctor.precision = wpr = pr + 10;
	Ctor.rounding = 1;
	k = Math.min(28, (wpr / LOG_BASE + 2) | 0);
	for (i = k; i; --i) x = x.div(x.times(x).plus(1).sqrt().plus(1));
	external = false;
	j = Math.ceil(wpr / LOG_BASE);
	n = 1;
	x2 = x.times(x);
	r = new Ctor(x);
	px = x;
	for (; i !== -1;) {
		px = px.times(x2);
		t = r.minus(px.div((n += 2)));
		px = px.times(x2);
		r = t.plus(px.div((n += 2)));
		if (r.d[j] !== void 0) for (i = j; r.d[i] === t.d[i] && i--;);
	}
	if (k) r = r.times(2 << (k - 1));
	external = true;
	return finalise(r, (Ctor.precision = pr), (Ctor.rounding = rm), true);
});
/** @line 962 */
(function () {
	var e,
		i,
		n,
		r,
		s,
		t,
		o,
		u,
		c,
		f = this,
		l = f.constructor,
		a = l.precision,
		h = l.rounding;
	if (f.isFinite()) {
		if (f.isZero()) return new l(f);
		if (f.abs().eq(1) && a + 4 <= le) return ((o = _(l, a + 4, h).times(0.25)), (o.s = f.s), o);
	} else {
		if (!f.s) return new l(NaN);
		if (a + 4 <= le) return ((o = _(l, a + 4, h).times(0.5)), (o.s = f.s), o);
	}
	for (l.precision = u = a + 10, l.rounding = 1, n = Math.min(28, (u / w + 2) | 0), e = n; e; --e)
		f = f.div(f.times(f).plus(1).sqrt().plus(1));
	for (m = !1, i = Math.ceil(u / w), r = 1, c = f.times(f), o = new l(f), s = f; e !== -1;)
		if (
			((s = s.times(c)),
			(t = o.minus(s.div((r += 2)))),
			(s = s.times(c)),
			(o = t.plus(s.div((r += 2)))),
			o.d[i] !== void 0)
		)
			for (e = i; o.d[e] === t.d[e] && e--;);
	return (
		n && (o = o.times(2 << (n - 1))), (m = !0), p(o, (l.precision = a), (l.rounding = h), !0)
	);
});
/** @line 962 */
(function () {
	var n,
		i,
		e,
		t,
		r,
		s,
		o,
		u,
		c,
		h = this,
		l = h.constructor,
		d = l.precision,
		a = l.rounding;
	if (h.isFinite()) {
		if (h.isZero()) return new l(h);
		else if (h.abs().eq(1) && d + 4 <= M) return (((o = R(l, d + 4, a).times(0.25)).s = h.s), o);
	} else {
		if (!h.s) return new l(0 / 0);
		if (d + 4 <= M) return (((o = R(l, d + 4, a).times(0.5)).s = h.s), o);
	}
	for (l.precision = u = d + 10, l.rounding = 1, n = e = Math.min(28, (u / 7 + 2) | 0); n; --n)
		h = h.div(h.times(h).plus(1).sqrt().plus(1));
	for (f = !1, i = Math.ceil(u / 7), t = 1, c = h.times(h), o = new l(h), r = h; -1 !== n;)
		if (
			((r = r.times(c)),
			(s = o.minus(r.div((t += 2)))),
			(r = r.times(c)),
			void 0 !== (o = s.plus(r.div((t += 2)))).d[i])
		)
			for (n = i; o.d[n] === s.d[n] && n--;);
	return (
		e && (o = o.times(2 << (e - 1))), (f = !0), Z(o, (l.precision = d), (l.rounding = a), !0)
	);
});
/** @line 1126 */
(function (base) {
	var isBase10,
		d,
		denominator,
		k,
		inf,
		num,
		sd,
		r,
		arg = this,
		Ctor = arg.constructor,
		pr = Ctor.precision,
		rm = Ctor.rounding,
		guard = 5;
	if (base == null) {
		base = new Ctor(10);
		isBase10 = true;
	} else {
		base = new Ctor(base);
		d = base.d;
		if (base.s < 0 || !d || !d[0] || base.eq(1)) return new Ctor(NaN);
		isBase10 = base.eq(10);
	}
	d = arg.d;
	if (arg.s < 0 || !d || !d[0] || arg.eq(1)) {
		return new Ctor(d && !d[0] ? -1 / 0 : arg.s != 1 ? NaN : d ? 0 : 1 / 0);
	}
	if (isBase10) {
		if (d.length > 1) {
			inf = true;
		} else {
			for (k = d[0]; k % 10 === 0;) k /= 10;
			inf = k !== 1;
		}
	}
	external = false;
	sd = pr + guard;
	num = naturalLogarithm(arg, sd);
	denominator = isBase10 ? getLn10(Ctor, sd + 10) : naturalLogarithm(base, sd);
	r = divide(num, denominator, sd, 1);
	if (checkRoundingDigits(r.d, (k = pr), rm)) {
		do {
			sd += 10;
			num = naturalLogarithm(arg, sd);
			denominator = isBase10 ? getLn10(Ctor, sd + 10) : naturalLogarithm(base, sd);
			r = divide(num, denominator, sd, 1);
			if (!inf) {
				if (+digitsToString(r.d).slice(k + 1, k + 15) + 1 == 1e14) {
					r = finalise(r, pr + 1, 0);
				}
				break;
			}
		} while (checkRoundingDigits(r.d, (k += 10), rm));
	}
	external = true;
	return finalise(r, pr, rm);
});
/** @line 1126 */
(function (e) {
	var i,
		n,
		r,
		s,
		t,
		o,
		u,
		c,
		f = this,
		l = f.constructor,
		a = l.precision,
		h = l.rounding,
		g = 5;
	if (e == null) ((e = new l(10)), (i = !0));
	else {
		if (((e = new l(e)), (n = e.d), e.s < 0 || !n || !n[0] || e.eq(1))) return new l(NaN);
		i = e.eq(10);
	}
	if (((n = f.d), f.s < 0 || !n || !n[0] || f.eq(1)))
		return new l(n && !n[0] ? -1 / 0 : f.s != 1 ? NaN : n ? 0 : 1 / 0);
	if (i)
		if (n.length > 1) t = !0;
		else {
			for (s = n[0]; s % 10 === 0;) s /= 10;
			t = s !== 1;
		}
	if (
		((m = !1),
		(u = a + g),
		(o = B(f, u)),
		(r = i ? ie(l, u + 10) : B(e, u)),
		(c = k(o, r, u, 1)),
		J(c.d, (s = a), h))
	)
		do
			if (((u += 10), (o = B(f, u)), (r = i ? ie(l, u + 10) : B(e, u)), (c = k(o, r, u, 1)), !t)) {
				+S(c.d).slice(s + 1, s + 15) + 1 == 1e14 && (c = p(c, a + 1, 0));
				break;
			}
		while (J(c.d, (s += 10), h));
	return ((m = !0), p(c, a, h));
});
/** @line 1126 */
(function (n) {
	var i,
		e,
		t,
		r,
		s,
		o,
		u,
		c = this.constructor,
		h = c.precision,
		l = c.rounding;
	if (null == n) ((n = new c(10)), (i = !0));
	else {
		if (((e = (n = new c(n)).d), n.s < 0 || !e || !e[0] || n.eq(1))) return new c(0 / 0);
		i = n.eq(10);
	}
	if (((e = this.d), this.s < 0 || !e || !e[0] || this.eq(1)))
		return new c(e && !e[0] ? -1 / 0 : 1 != this.s ? 0 / 0 : e ? 0 : 1 / 0);
	if (i)
		if (e.length > 1) r = !0;
		else {
			for (t = e[0]; t % 10 == 0;) t /= 10;
			r = 1 !== t;
		}
	if (
		((f = !1),
		F((u = D((s = H(this, (o = h + 5))), i ? T(c, o + 10) : H(n, o), o, 1)).d, (t = h), l))
	)
		do
			if (((o += 10), (u = D((s = H(this, o)), i ? T(c, o + 10) : H(n, o), o, 1)), !r)) {
				+q(u.d).slice(t + 1, t + 15) + 1 == 1e14 && (u = Z(u, h + 1, 0));
				break;
			}
		while (F(u.d, (t += 10), l));
	return ((f = !0), Z(u, h, l));
});
/** @line 1259 */
(function (y) {
	var d,
		e,
		i,
		j,
		k,
		len,
		pr,
		rm,
		xd,
		xe,
		xLTy,
		yd,
		x = this,
		Ctor = x.constructor;
	y = new Ctor(y);
	if (!x.d || !y.d) {
		if (!x.s || !y.s) y = new Ctor(NaN);
		else if (x.d) y.s = -y.s;
		else y = new Ctor(y.d || x.s !== y.s ? x : NaN);
		return y;
	}
	if (x.s != y.s) {
		y.s = -y.s;
		return x.plus(y);
	}
	xd = x.d;
	yd = y.d;
	pr = Ctor.precision;
	rm = Ctor.rounding;
	if (!xd[0] || !yd[0]) {
		if (yd[0]) y.s = -y.s;
		else if (xd[0]) y = new Ctor(x);
		else return new Ctor(rm === 3 ? -0 : 0);
		return external ? finalise(y, pr, rm) : y;
	}
	e = mathfloor(y.e / LOG_BASE);
	xe = mathfloor(x.e / LOG_BASE);
	xd = xd.slice();
	k = xe - e;
	if (k) {
		xLTy = k < 0;
		if (xLTy) {
			d = xd;
			k = -k;
			len = yd.length;
		} else {
			d = yd;
			e = xe;
			len = xd.length;
		}
		i = Math.max(Math.ceil(pr / LOG_BASE), len) + 2;
		if (k > i) {
			k = i;
			d.length = 1;
		}
		d.reverse();
		for (i = k; i--;) d.push(0);
		d.reverse();
	} else {
		i = xd.length;
		len = yd.length;
		xLTy = i < len;
		if (xLTy) len = i;
		for (i = 0; i < len; i++) {
			if (xd[i] != yd[i]) {
				xLTy = xd[i] < yd[i];
				break;
			}
		}
		k = 0;
	}
	if (xLTy) {
		d = xd;
		xd = yd;
		yd = d;
		y.s = -y.s;
	}
	len = xd.length;
	for (i = yd.length - len; i > 0; --i) xd[len++] = 0;
	for (i = yd.length; i > k;) {
		if (xd[--i] < yd[i]) {
			for (j = i; j && xd[--j] === 0;) xd[j] = BASE - 1;
			--xd[j];
			xd[i] += BASE;
		}
		xd[i] -= yd[i];
	}
	for (; xd[--len] === 0;) xd.pop();
	for (; xd[0] === 0; xd.shift()) --e;
	if (!xd[0]) return new Ctor(rm === 3 ? -0 : 0);
	y.d = xd;
	y.e = getBase10Exponent(xd, e);
	return external ? finalise(y, pr, rm) : y;
});
/** @line 1259 */
(function (e) {
	var i,
		n,
		r,
		s,
		t,
		o,
		u,
		c,
		f,
		l,
		a,
		h,
		g = this,
		v = g.constructor;
	if (((e = new v(e)), !g.d || !e.d))
		return (
			!g.s || !e.s
				? (e = new v(NaN))
				: g.d
					? (e.s = -e.s)
					: (e = new v(e.d || g.s !== e.s ? g : NaN)),
			e
		);
	if (g.s != e.s) return ((e.s = -e.s), g.plus(e));
	if (((f = g.d), (h = e.d), (u = v.precision), (c = v.rounding), !f[0] || !h[0])) {
		if (h[0]) e.s = -e.s;
		else if (f[0]) e = new v(g);
		else return new v(c === 3 ? -0 : 0);
		return m ? p(e, u, c) : e;
	}
	if (((n = L(e.e / w)), (l = L(g.e / w)), (f = f.slice()), (t = l - n), t)) {
		for (
			a = t < 0,
				a ? ((i = f), (t = -t), (o = h.length)) : ((i = h), (n = l), (o = f.length)),
				r = Math.max(Math.ceil(u / w), o) + 2,
				t > r && ((t = r), (i.length = 1)),
				i.reverse(),
				r = t;
			r--;
		)
			i.push(0);
		i.reverse();
	} else {
		for (r = f.length, o = h.length, a = r < o, a && (o = r), r = 0; r < o; r++)
			if (f[r] != h[r]) {
				a = f[r] < h[r];
				break;
			}
		t = 0;
	}
	for (a && ((i = f), (f = h), (h = i), (e.s = -e.s)), o = f.length, r = h.length - o; r > 0; --r)
		f[o++] = 0;
	for (r = h.length; r > t;) {
		if (f[--r] < h[r]) {
			for (s = r; s && f[--s] === 0;) f[s] = T - 1;
			(--f[s], (f[r] += T));
		}
		f[r] -= h[r];
	}
	for (; f[--o] === 0;) f.pop();
	for (; f[0] === 0; f.shift()) --n;
	return f[0] ? ((e.d = f), (e.e = re(f, n)), m ? p(e, u, c) : e) : new v(c === 3 ? -0 : 0);
});
/** @line 1259 */
(function (n) {
	var i,
		e,
		t,
		r,
		s,
		o,
		u,
		c,
		h,
		l,
		d,
		a,
		g = this.constructor;
	if (((n = new g(n)), !this.d || !n.d))
		return (
			this.s && n.s
				? this.d
					? (n.s = -n.s)
					: (n = new g(n.d || this.s !== n.s ? this : 0 / 0))
				: (n = new g(0 / 0)),
			n
		);
	if (this.s != n.s) return ((n.s = -n.s), this.plus(n));
	if (((h = this.d), (a = n.d), (u = g.precision), (c = g.rounding), !h[0] || !a[0])) {
		if (a[0]) n.s = -n.s;
		else {
			if (!h[0]) return new g(3 === c ? -0 : 0);
			n = new g(this);
		}
		return f ? Z(n, u, c) : n;
	}
	if (((e = w(n.e / 7)), (l = w(this.e / 7)), (h = h.slice()), (s = l - e))) {
		for (
			(d = s < 0) ? ((i = h), (s = -s), (o = a.length)) : ((i = a), (e = l), (o = h.length)),
				s > (t = Math.max(Math.ceil(u / 7), o) + 2) && ((s = t), (i.length = 1)),
				i.reverse(),
				t = s;
			t--;
		)
			i.push(0);
		i.reverse();
	} else {
		for ((d = (t = h.length) < (o = a.length)) && (o = t), t = 0; t < o; t++)
			if (h[t] != a[t]) {
				d = h[t] < a[t];
				break;
			}
		s = 0;
	}
	for (d && ((i = h), (h = a), (a = i), (n.s = -n.s)), o = h.length, t = a.length - o; t > 0; --t)
		h[o++] = 0;
	for (t = a.length; t > s;) {
		if (h[--t] < a[t]) {
			for (r = t; r && 0 === h[--r];) h[r] = 1e7 - 1;
			(--h[r], (h[t] += 1e7));
		}
		h[t] -= a[t];
	}
	for (; 0 === h[--o];) h.pop();
	for (; 0 === h[0]; h.shift()) --e;
	return h[0] ? ((n.d = h), (n.e = P(h, e)), f ? Z(n, u, c) : n) : new g(3 === c ? -0 : 0);
});
/** @line 1433 */
(function (y) {
	var q,
		x = this,
		Ctor = x.constructor;
	y = new Ctor(y);
	if (!x.d || !y.s || (y.d && !y.d[0])) return new Ctor(NaN);
	if (!y.d || (x.d && !x.d[0])) {
		return finalise(new Ctor(x), Ctor.precision, Ctor.rounding);
	}
	external = false;
	if (Ctor.modulo == 9) {
		q = divide(x, y.abs(), 0, 3, 1);
		q.s *= y.s;
	} else {
		q = divide(x, y, 0, Ctor.modulo, 1);
	}
	q = q.times(y);
	external = true;
	return x.minus(q);
});
/** @line 1433 */
(function (e) {
	var i,
		n = this,
		r = n.constructor;
	return (
		(e = new r(e)),
		!n.d || !e.s || (e.d && !e.d[0])
			? new r(NaN)
			: !e.d || (n.d && !n.d[0])
				? p(new r(n), r.precision, r.rounding)
				: ((m = !1),
					r.modulo == 9
						? ((i = k(n, e.abs(), 0, 3, 1)), (i.s *= e.s))
						: (i = k(n, e, 0, r.modulo, 1)),
					(i = i.times(e)),
					(m = !0),
					n.minus(i))
	);
});
/** @line 1433 */
(function (n) {
	var i,
		e = this.constructor;
	return ((n = new e(n)), this.d && n.s && (!n.d || n.d[0]))
		? n.d && (!this.d || this.d[0])
			? ((f = !1),
				9 == e.modulo
					? ((i = D(this, n.abs(), 0, 3, 1)), (i.s *= n.s))
					: (i = D(this, n, 0, e.modulo, 1)),
				(i = i.times(n)),
				(f = !0),
				this.minus(i))
			: Z(new e(this), e.precision, e.rounding)
		: new e(0 / 0);
});
/** @line 1523 */
(function (y) {
	var carry,
		d,
		e,
		i,
		k,
		len,
		pr,
		rm,
		xd,
		yd,
		x = this,
		Ctor = x.constructor;
	y = new Ctor(y);
	if (!x.d || !y.d) {
		if (!x.s || !y.s) y = new Ctor(NaN);
		else if (!x.d) y = new Ctor(y.d || x.s === y.s ? x : NaN);
		return y;
	}
	if (x.s != y.s) {
		y.s = -y.s;
		return x.minus(y);
	}
	xd = x.d;
	yd = y.d;
	pr = Ctor.precision;
	rm = Ctor.rounding;
	if (!xd[0] || !yd[0]) {
		if (!yd[0]) y = new Ctor(x);
		return external ? finalise(y, pr, rm) : y;
	}
	k = mathfloor(x.e / LOG_BASE);
	e = mathfloor(y.e / LOG_BASE);
	xd = xd.slice();
	i = k - e;
	if (i) {
		if (i < 0) {
			d = xd;
			i = -i;
			len = yd.length;
		} else {
			d = yd;
			e = k;
			len = xd.length;
		}
		k = Math.ceil(pr / LOG_BASE);
		len = k > len ? k + 1 : len + 1;
		if (i > len) {
			i = len;
			d.length = 1;
		}
		d.reverse();
		for (; i--;) d.push(0);
		d.reverse();
	}
	len = xd.length;
	i = yd.length;
	if (len - i < 0) {
		i = len;
		d = yd;
		yd = xd;
		xd = d;
	}
	for (carry = 0; i;) {
		carry = ((xd[--i] = xd[i] + yd[i] + carry) / BASE) | 0;
		xd[i] %= BASE;
	}
	if (carry) {
		xd.unshift(carry);
		++e;
	}
	for (len = xd.length; xd[--len] == 0;) xd.pop();
	y.d = xd;
	y.e = getBase10Exponent(xd, e);
	return external ? finalise(y, pr, rm) : y;
});
/** @line 1523 */
(function (e) {
	var i,
		n,
		r,
		s,
		t,
		o,
		u,
		c,
		f,
		l,
		a = this,
		h = a.constructor;
	if (((e = new h(e)), !a.d || !e.d))
		return (!a.s || !e.s ? (e = new h(NaN)) : a.d || (e = new h(e.d || a.s === e.s ? a : NaN)), e);
	if (a.s != e.s) return ((e.s = -e.s), a.minus(e));
	if (((f = a.d), (l = e.d), (u = h.precision), (c = h.rounding), !f[0] || !l[0]))
		return (l[0] || (e = new h(a)), m ? p(e, u, c) : e);
	if (((t = L(a.e / w)), (r = L(e.e / w)), (f = f.slice()), (s = t - r), s)) {
		for (
			s < 0 ? ((n = f), (s = -s), (o = l.length)) : ((n = l), (r = t), (o = f.length)),
				t = Math.ceil(u / w),
				o = t > o ? t + 1 : o + 1,
				s > o && ((s = o), (n.length = 1)),
				n.reverse();
			s--;
		)
			n.push(0);
		n.reverse();
	}
	for (o = f.length, s = l.length, o - s < 0 && ((s = o), (n = l), (l = f), (f = n)), i = 0; s;)
		((i = ((f[--s] = f[s] + l[s] + i) / T) | 0), (f[s] %= T));
	for (i && (f.unshift(i), ++r), o = f.length; f[--o] == 0;) f.pop();
	return ((e.d = f), (e.e = re(f, r)), m ? p(e, u, c) : e);
});
/** @line 1523 */
(function (n) {
	var i,
		e,
		t,
		r,
		s,
		o,
		u,
		c,
		h,
		l,
		d = this.constructor;
	if (((n = new d(n)), !this.d || !n.d))
		return (
			this.s && n.s
				? this.d || (n = new d(n.d || this.s === n.s ? this : 0 / 0))
				: (n = new d(0 / 0)),
			n
		);
	if (this.s != n.s) return ((n.s = -n.s), this.minus(n));
	if (((h = this.d), (l = n.d), (u = d.precision), (c = d.rounding), !h[0] || !l[0]))
		return (l[0] || (n = new d(this)), f ? Z(n, u, c) : n);
	if (((s = w(this.e / 7)), (t = w(n.e / 7)), (h = h.slice()), (r = s - t))) {
		for (
			r < 0 ? ((e = h), (r = -r), (o = l.length)) : ((e = l), (t = s), (o = h.length)),
				r > (o = (s = Math.ceil(u / 7)) > o ? s + 1 : o + 1) && ((r = o), (e.length = 1)),
				e.reverse();
			r--;
		)
			e.push(0);
		e.reverse();
	}
	for ((o = h.length) - (r = l.length) < 0 && ((r = o), (e = l), (l = h), (h = e)), i = 0; r;)
		((i = ((h[--r] = h[r] + l[r] + i) / 1e7) | 0), (h[r] %= 1e7));
	for (i && (h.unshift(i), ++t), o = h.length; 0 == h[--o];) h.pop();
	return ((n.d = h), (n.e = P(h, t)), f ? Z(n, u, c) : n);
});
/** @line 1642 */
(function (z) {
	var k,
		x = this;
	if (z !== void 0 && z !== !!z && z !== 1 && z !== 0) throw Error(invalidArgument + z);
	if (x.d) {
		k = getPrecision(x.d);
		if (z && x.e + 1 > k) k = x.e + 1;
	} else {
		k = NaN;
	}
	return k;
});
/** @line 1642 */
(function (e) {
	var i,
		n = this;
	if (e !== void 0 && e !== !!e && e !== 1 && e !== 0) throw Error(H + e);
	return (n.d ? ((i = Me(n.d)), e && n.e + 1 > i && (i = n.e + 1)) : (i = NaN), i);
});
/** @line 1642 */
(function (n) {
	var i;
	if (void 0 !== n && !!n !== n && 1 !== n && 0 !== n) throw Error(d + n);
	return (this.d ? ((i = _(this.d)), n && this.e + 1 > i && (i = this.e + 1)) : (i = 0 / 0), i);
});
/** @line 1687 */
(function () {
	var pr,
		rm,
		x = this,
		Ctor = x.constructor;
	if (!x.isFinite()) return new Ctor(NaN);
	if (x.isZero()) return new Ctor(x);
	pr = Ctor.precision;
	rm = Ctor.rounding;
	Ctor.precision = pr + Math.max(x.e, x.sd()) + LOG_BASE;
	Ctor.rounding = 1;
	x = sine(Ctor, toLessThanHalfPi(Ctor, x));
	Ctor.precision = pr;
	Ctor.rounding = rm;
	return finalise(quadrant > 2 ? x.neg() : x, pr, rm, true);
});
/** @line 1687 */
(function () {
	var e,
		i,
		n = this,
		r = n.constructor;
	return n.isFinite()
		? n.isZero()
			? new r(n)
			: ((e = r.precision),
				(i = r.rounding),
				(r.precision = e + Math.max(n.e, n.sd()) + w),
				(r.rounding = 1),
				(n = Ue(r, Pe(r, n))),
				(r.precision = e),
				(r.rounding = i),
				p(U > 2 ? n.neg() : n, e, i, !0))
		: new r(NaN);
});
/** @line 1687 */
(function () {
	var n,
		e,
		t = this,
		r = t.constructor;
	return t.isFinite()
		? t.isZero()
			? new r(t)
			: ((n = r.precision),
				(e = r.rounding),
				(r.precision = n + Math.max(t.e, t.sd()) + 7),
				(r.rounding = 1),
				(t = (function (n, i) {
					var e,
						t = i.d.length;
					if (t < 3) return i.isZero() ? i : j(n, 2, i, i);
					((e = (e = 1.4 * Math.sqrt(t)) > 16 ? 16 : 0 | e),
						(i = j(n, 2, (i = i.times(1 / $(5, e))), i)));
					for (var r, s = new n(5), o = new n(16), u = new n(20); e--;)
						((r = i.times(i)), (i = i.times(s.plus(r.times(o.times(r).minus(u))))));
					return i;
				})(r, W(r, t))),
				(r.precision = n),
				(r.rounding = e),
				Z(i > 2 ? t.neg() : t, n, e, !0))
		: new r(0 / 0);
});
/** @line 1721 */
(function () {
	var m,
		n,
		sd,
		r,
		rep,
		t,
		x = this,
		d = x.d,
		e = x.e,
		s = x.s,
		Ctor = x.constructor;
	if (s !== 1 || !d || !d[0]) {
		return new Ctor(!s || (s < 0 && (!d || d[0])) ? NaN : d ? x : 1 / 0);
	}
	external = false;
	s = Math.sqrt(+x);
	if (s == 0 || s == 1 / 0) {
		n = digitsToString(d);
		if ((n.length + e) % 2 == 0) n += "0";
		s = Math.sqrt(n);
		e = mathfloor((e + 1) / 2) - (e < 0 || e % 2);
		if (s == 1 / 0) {
			n = "5e" + e;
		} else {
			n = s.toExponential();
			n = n.slice(0, n.indexOf("e") + 1) + e;
		}
		r = new Ctor(n);
	} else {
		r = new Ctor(s.toString());
	}
	sd = (e = Ctor.precision) + 3;
	for (;;) {
		t = r;
		r = t.plus(divide(x, t, sd + 2, 1)).times(0.5);
		if (digitsToString(t.d).slice(0, sd) === (n = digitsToString(r.d)).slice(0, sd)) {
			n = n.slice(sd - 3, sd + 1);
			if (n == "9999" || (!rep && n == "4999")) {
				if (!rep) {
					finalise(t, e + 1, 0);
					if (t.times(t).eq(x)) {
						r = t;
						break;
					}
				}
				sd += 4;
				rep = 1;
			} else {
				if (!+n || (!+n.slice(1) && n.charAt(0) == "5")) {
					finalise(r, e + 1, 1);
					m = !r.times(r).eq(x);
				}
				break;
			}
		}
	}
	external = true;
	return finalise(r, e, Ctor.rounding, m);
});
/** @line 1721 */
(function () {
	var e,
		i,
		n,
		r,
		s,
		t,
		o = this,
		u = o.d,
		c = o.e,
		f = o.s,
		l = o.constructor;
	if (f !== 1 || !u || !u[0]) return new l(!f || (f < 0 && (!u || u[0])) ? NaN : u ? o : 1 / 0);
	for (
		m = !1,
			f = Math.sqrt(+o),
			f == 0 || f == 1 / 0
				? ((i = S(u)),
					(i.length + c) % 2 == 0 && (i += "0"),
					(f = Math.sqrt(i)),
					(c = L((c + 1) / 2) - (c < 0 || c % 2)),
					f == 1 / 0
						? (i = "5e" + c)
						: ((i = f.toExponential()), (i = i.slice(0, i.indexOf("e") + 1) + c)),
					(r = new l(i)))
				: (r = new l(f.toString())),
			n = (c = l.precision) + 3;
		;
	)
		if (
			((t = r),
			(r = t.plus(k(o, t, n + 2, 1)).times(0.5)),
			S(t.d).slice(0, n) === (i = S(r.d)).slice(0, n))
		)
			if (((i = i.slice(n - 3, n + 1)), i == "9999" || (!s && i == "4999"))) {
				if (!s && (p(t, c + 1, 0), t.times(t).eq(o))) {
					r = t;
					break;
				}
				((n += 4), (s = 1));
			} else {
				(!+i || (!+i.slice(1) && i.charAt(0) == "5")) && (p(r, c + 1, 1), (e = !r.times(r).eq(o)));
				break;
			}
	return ((m = !0), p(r, c, l.rounding, e));
});
/** @line 1721 */
(function () {
	var n,
		i,
		e,
		t,
		r,
		s,
		o = this.d,
		u = this.e,
		c = this.s,
		h = this.constructor;
	if (1 !== c || !o || !o[0])
		return new h(!c || (c < 0 && (!o || o[0])) ? 0 / 0 : o ? this : 1 / 0);
	for (
		f = !1,
			0 == (c = Math.sqrt(+this)) || 1 / 0 == c
				? (((i = q(o)).length + u) % 2 == 0 && (i += "0"),
					(c = Math.sqrt(i)),
					(u = w((u + 1) / 2) - (u < 0 || u % 2)),
					(t = new h(
						(i = 1 / 0 == c ? "5e" + u : (i = c.toExponential()).slice(0, i.indexOf("e") + 1) + u),
					)))
				: (t = new h(c.toString())),
			e = (u = h.precision) + 3;
		;
	)
		if (
			((t = (s = t).plus(D(this, s, e + 2, 1)).times(0.5)),
			q(s.d).slice(0, e) === (i = q(t.d)).slice(0, e))
		) {
			if ("9999" != (i = i.slice(e - 3, e + 1)) && (r || "4999" != i)) {
				(+i && (+i.slice(1) || "5" != i.charAt(0))) || (Z(t, u + 1, 1), (n = !t.times(t).eq(this)));
				break;
			}
			if (!r && (Z(s, u + 1, 0), s.times(s).eq(this))) {
				t = s;
				break;
			}
			((e += 4), (r = 1));
		}
	return ((f = !0), Z(t, u, h.rounding, n));
});
/** @line 1823 */
(function () {
	var pr,
		rm,
		x = this,
		Ctor = x.constructor;
	if (!x.isFinite()) return new Ctor(NaN);
	if (x.isZero()) return new Ctor(x);
	pr = Ctor.precision;
	rm = Ctor.rounding;
	Ctor.precision = pr + 10;
	Ctor.rounding = 1;
	x = x.sin();
	x.s = 1;
	x = divide(x, new Ctor(1).minus(x.times(x)).sqrt(), pr + 10, 0);
	Ctor.precision = pr;
	Ctor.rounding = rm;
	return finalise(quadrant == 2 || quadrant == 4 ? x.neg() : x, pr, rm, true);
});
/** @line 1823 */
(function () {
	var e,
		i,
		n = this,
		r = n.constructor;
	return n.isFinite()
		? n.isZero()
			? new r(n)
			: ((e = r.precision),
				(i = r.rounding),
				(r.precision = e + 10),
				(r.rounding = 1),
				(n = n.sin()),
				(n.s = 1),
				(n = k(n, new r(1).minus(n.times(n)).sqrt(), e + 10, 0)),
				(r.precision = e),
				(r.rounding = i),
				p(U == 2 || U == 4 ? n.neg() : n, e, i, !0))
		: new r(NaN);
});
/** @line 1823 */
(function () {
	var n,
		e,
		t = this,
		r = t.constructor;
	return t.isFinite()
		? t.isZero()
			? new r(t)
			: ((n = r.precision),
				(e = r.rounding),
				(r.precision = n + 10),
				(r.rounding = 1),
				((t = t.sin()).s = 1),
				(t = D(t, new r(1).minus(t.times(t)).sqrt(), n + 10, 0)),
				(r.precision = n),
				(r.rounding = e),
				Z(2 == i || 4 == i ? t.neg() : t, n, e, !0))
		: new r(0 / 0);
});
/** @line 1868 */
(function (y) {
	var carry,
		e,
		i,
		k,
		r,
		rL,
		t,
		xdL,
		ydL,
		x = this,
		Ctor = x.constructor,
		xd = x.d,
		yd = (y = new Ctor(y)).d;
	y.s *= x.s;
	if (!xd || !xd[0] || !yd || !yd[0]) {
		return new Ctor(
			!y.s || (xd && !xd[0] && !yd) || (yd && !yd[0] && !xd) ? NaN : !xd || !yd ? y.s / 0 : y.s * 0,
		);
	}
	e = mathfloor(x.e / LOG_BASE) + mathfloor(y.e / LOG_BASE);
	xdL = xd.length;
	ydL = yd.length;
	if (xdL < ydL) {
		r = xd;
		xd = yd;
		yd = r;
		rL = xdL;
		xdL = ydL;
		ydL = rL;
	}
	r = [];
	rL = xdL + ydL;
	for (i = rL; i--;) r.push(0);
	for (i = ydL; --i >= 0;) {
		carry = 0;
		for (k = xdL + i; k > i;) {
			t = r[k] + yd[i] * xd[k - i - 1] + carry;
			r[k--] = (t % BASE) | 0;
			carry = (t / BASE) | 0;
		}
		r[k] = ((r[k] + carry) % BASE) | 0;
	}
	for (; !r[--rL];) r.pop();
	if (carry) ++e;
	else r.shift();
	y.d = r;
	y.e = getBase10Exponent(r, e);
	return external ? finalise(y, Ctor.precision, Ctor.rounding) : y;
});
/** @line 1868 */
(function (e) {
	var i,
		n,
		r,
		s,
		t,
		o,
		u,
		c,
		f,
		l = this,
		a = l.constructor,
		h = l.d,
		g = (e = new a(e)).d;
	if (((e.s *= l.s), !h || !h[0] || !g || !g[0]))
		return new a(
			!e.s || (h && !h[0] && !g) || (g && !g[0] && !h) ? NaN : !h || !g ? e.s / 0 : e.s * 0,
		);
	for (
		n = L(l.e / w) + L(e.e / w),
			c = h.length,
			f = g.length,
			c < f && ((t = h), (h = g), (g = t), (o = c), (c = f), (f = o)),
			t = [],
			o = c + f,
			r = o;
		r--;
	)
		t.push(0);
	for (r = f; --r >= 0;) {
		for (i = 0, s = c + r; s > r;)
			((u = t[s] + g[r] * h[s - r - 1] + i), (t[s--] = (u % T) | 0), (i = (u / T) | 0));
		t[s] = ((t[s] + i) % T) | 0;
	}
	for (; !t[--o];) t.pop();
	return (i ? ++n : t.shift(), (e.d = t), (e.e = re(t, n)), m ? p(e, a.precision, a.rounding) : e);
});
/** @line 1868 */
(function (n) {
	var i,
		e,
		t,
		r,
		s,
		o,
		u,
		c,
		h,
		l = this.constructor,
		d = this.d,
		a = (n = new l(n)).d;
	if (((n.s *= this.s), !d || !d[0] || !a || !a[0]))
		return new l(
			!n.s || (d && !d[0] && !a) || (a && !a[0] && !d) ? 0 / 0 : !d || !a ? n.s / 0 : 0 * n.s,
		);
	for (
		e = w(this.e / 7) + w(n.e / 7),
			(c = d.length) < (h = a.length) && ((s = d), (d = a), (a = s), (o = c), (c = h), (h = o)),
			s = [],
			t = o = c + h;
		t--;
	)
		s.push(0);
	for (t = h; --t >= 0;) {
		for (i = 0, r = c + t; r > t;)
			((u = s[r] + a[t] * d[r - t - 1] + i), (s[r--] = (u % 1e7) | 0), (i = (u / 1e7) | 0));
		s[r] = ((s[r] + i) % 1e7) | 0;
	}
	for (; !s[--o];) s.pop();
	return (i ? ++e : s.shift(), (n.d = s), (n.e = P(s, e)), f ? Z(n, l.precision, l.rounding) : n);
});
/** @line 1960 */
(function (dp, rm) {
	var x = this,
		Ctor = x.constructor;
	x = new Ctor(x);
	if (dp === void 0) return x;
	checkInt32(dp, 0, MAX_DIGITS);
	if (rm === void 0) rm = Ctor.rounding;
	else checkInt32(rm, 0, 8);
	return finalise(x, dp + x.e + 1, rm);
});
/** @line 1960 */
(function (e, i) {
	var n = this,
		r = n.constructor;
	return (
		(n = new r(n)),
		e === void 0
			? n
			: (O(e, 0, V), i === void 0 ? (i = r.rounding) : O(i, 0, 8), p(n, e + n.e + 1, i))
	);
});
/** @line 1960 */
(function (n, i) {
	var e = this,
		t = e.constructor;
	return ((e = new t(e)), void 0 === n)
		? e
		: (O(n, 0, 1e9), void 0 === i ? (i = t.rounding) : O(i, 0, 8), Z(e, n + e.e + 1, i));
});
/** @line 1984 */
(function (dp, rm) {
	var str,
		x = this,
		Ctor = x.constructor;
	if (dp === void 0) {
		str = finiteToString(x, true);
	} else {
		checkInt32(dp, 0, MAX_DIGITS);
		if (rm === void 0) rm = Ctor.rounding;
		else checkInt32(rm, 0, 8);
		x = finalise(new Ctor(x), dp + 1, rm);
		str = finiteToString(x, true, dp + 1);
	}
	return x.isNeg() && !x.isZero() ? "-" + str : str;
});
/** @line 1984 */
(function (e, i) {
	var n,
		r = this,
		s = r.constructor;
	return (
		e === void 0
			? (n = R(r, !0))
			: (O(e, 0, V),
				i === void 0 ? (i = s.rounding) : O(i, 0, 8),
				(r = p(new s(r), e + 1, i)),
				(n = R(r, !0, e + 1))),
		r.isNeg() && !r.isZero() ? "-" + n : n
	);
});
/** @line 1984 */
(function (n, i) {
	var e,
		t = this,
		r = t.constructor;
	return (
		void 0 === n
			? (e = S(t, !0))
			: (O(n, 0, 1e9),
				void 0 === i ? (i = r.rounding) : O(i, 0, 8),
				(e = S((t = Z(new r(t), n + 1, i)), !0, n + 1))),
		t.isNeg() && !t.isZero() ? "-" + e : e
	);
});
/** @line 2021 */
(function (dp, rm) {
	var str,
		y,
		x = this,
		Ctor = x.constructor;
	if (dp === void 0) {
		str = finiteToString(x);
	} else {
		checkInt32(dp, 0, MAX_DIGITS);
		if (rm === void 0) rm = Ctor.rounding;
		else checkInt32(rm, 0, 8);
		y = finalise(new Ctor(x), dp + x.e + 1, rm);
		str = finiteToString(y, false, dp + y.e + 1);
	}
	return x.isNeg() && !x.isZero() ? "-" + str : str;
});
/** @line 2021 */
(function (e, i) {
	var n,
		r,
		s = this,
		t = s.constructor;
	return (
		e === void 0
			? (n = R(s))
			: (O(e, 0, V),
				i === void 0 ? (i = t.rounding) : O(i, 0, 8),
				(r = p(new t(s), e + s.e + 1, i)),
				(n = R(r, !1, e + r.e + 1))),
		s.isNeg() && !s.isZero() ? "-" + n : n
	);
});
/** @line 2021 */
(function (n, i) {
	var e,
		t,
		r = this.constructor;
	return (
		void 0 === n
			? (e = S(this))
			: (O(n, 0, 1e9),
				void 0 === i ? (i = r.rounding) : O(i, 0, 8),
				(e = S((t = Z(new r(this), n + this.e + 1, i)), !1, n + t.e + 1))),
		this.isNeg() && !this.isZero() ? "-" + e : e
	);
});
/** @line 2055 */
(function (maxD) {
	var d,
		d0,
		d1,
		d2,
		e,
		k,
		n,
		n0,
		n1,
		pr,
		q,
		r,
		x = this,
		xd = x.d,
		Ctor = x.constructor;
	if (!xd) return new Ctor(x);
	n1 = d0 = new Ctor(1);
	d1 = n0 = new Ctor(0);
	d = new Ctor(d1);
	e = d.e = getPrecision(xd) - x.e - 1;
	k = e % LOG_BASE;
	d.d[0] = mathpow(10, k < 0 ? LOG_BASE + k : k);
	if (maxD == null) {
		maxD = e > 0 ? d : n1;
	} else {
		n = new Ctor(maxD);
		if (!n.isInt() || n.lt(n1)) throw Error(invalidArgument + n);
		maxD = n.gt(d) ? (e > 0 ? d : n1) : n;
	}
	external = false;
	n = new Ctor(digitsToString(xd));
	pr = Ctor.precision;
	Ctor.precision = e = xd.length * LOG_BASE * 2;
	for (;;) {
		q = divide(n, d, 0, 1, 1);
		d2 = d0.plus(q.times(d1));
		if (d2.cmp(maxD) == 1) break;
		d0 = d1;
		d1 = d2;
		d2 = n1;
		n1 = n0.plus(q.times(d2));
		n0 = d2;
		d2 = d;
		d = n.minus(q.times(d2));
		n = d2;
	}
	d2 = divide(maxD.minus(d0), d1, 0, 1, 1);
	n0 = n0.plus(d2.times(n1));
	d0 = d0.plus(d2.times(d1));
	n0.s = n1.s = x.s;
	r =
		divide(n1, d1, e, 1)
			.minus(x)
			.abs()
			.cmp(divide(n0, d0, e, 1).minus(x).abs()) < 1
			? [n1, d1]
			: [n0, d0];
	Ctor.precision = pr;
	external = true;
	return r;
});
/** @line 2055 */
(function (e) {
	var i,
		n,
		r,
		s,
		t,
		o,
		u,
		c,
		f,
		l,
		a,
		h,
		g = this,
		v = g.d,
		N = g.constructor;
	if (!v) return new N(g);
	if (
		((f = n = new N(1)),
		(r = c = new N(0)),
		(i = new N(r)),
		(t = i.e = Me(v) - g.e - 1),
		(o = t % w),
		(i.d[0] = C(10, o < 0 ? w + o : o)),
		e == null)
	)
		e = t > 0 ? i : f;
	else {
		if (((u = new N(e)), !u.isInt() || u.lt(f))) throw Error(H + u);
		e = u.gt(i) ? (t > 0 ? i : f) : u;
	}
	for (
		m = !1, u = new N(S(v)), l = N.precision, N.precision = t = v.length * w * 2;
		(a = k(u, i, 0, 1, 1)), (s = n.plus(a.times(r))), s.cmp(e) != 1;
	)
		((n = r),
			(r = s),
			(s = f),
			(f = c.plus(a.times(s))),
			(c = s),
			(s = i),
			(i = u.minus(a.times(s))),
			(u = s));
	return (
		(s = k(e.minus(n), r, 0, 1, 1)),
		(c = c.plus(s.times(f))),
		(n = n.plus(s.times(r))),
		(c.s = f.s = g.s),
		(h =
			k(f, r, t, 1)
				.minus(g)
				.abs()
				.cmp(k(c, n, t, 1).minus(g).abs()) < 1
				? [f, r]
				: [c, n]),
		(N.precision = l),
		(m = !0),
		h
	);
});
/** @line 2055 */
(function (n) {
	var i,
		e,
		t,
		r,
		s,
		o,
		u,
		c,
		h,
		l,
		a,
		g,
		p = this.d,
		w = this.constructor;
	if (!p) return new w(this);
	if (
		((h = e = new w(1)),
		(t = c = new w(0)),
		(o = (s = (i = new w(t)).e = _(p) - this.e - 1) % 7),
		(i.d[0] = m(10, o < 0 ? 7 + o : o)),
		null == n)
	)
		n = s > 0 ? i : h;
	else {
		if (!(u = new w(n)).isInt() || u.lt(h)) throw Error(d + u);
		n = u.gt(i) ? (s > 0 ? i : h) : u;
	}
	for (
		f = !1, u = new w(q(p)), l = w.precision, w.precision = s = 7 * p.length * 2;
		(a = D(u, i, 0, 1, 1)), 1 != (r = e.plus(a.times(t))).cmp(n);
	)
		((e = t),
			(t = r),
			(r = h),
			(h = c.plus(a.times(r))),
			(c = r),
			(r = i),
			(i = u.minus(a.times(r))),
			(u = r));
	return (
		(r = D(n.minus(e), t, 0, 1, 1)),
		(c = c.plus(r.times(h))),
		(e = e.plus(r.times(t))),
		(c.s = h.s = this.s),
		(g =
			1 >
			D(h, t, s, 1)
				.minus(this)
				.abs()
				.cmp(D(c, e, s, 1).minus(this).abs())
				? [h, t]
				: [c, e]),
		(w.precision = l),
		(f = !0),
		g
	);
});
/** @line 2147 */
(function (y, rm) {
	var x = this,
		Ctor = x.constructor;
	x = new Ctor(x);
	if (y == null) {
		if (!x.d) return x;
		y = new Ctor(1);
		rm = Ctor.rounding;
	} else {
		y = new Ctor(y);
		if (rm === void 0) {
			rm = Ctor.rounding;
		} else {
			checkInt32(rm, 0, 8);
		}
		if (!x.d) return y.s ? x : y;
		if (!y.d) {
			if (y.s) y.s = x.s;
			return y;
		}
	}
	if (y.d[0]) {
		external = false;
		x = divide(x, y, 0, rm, 1).times(y);
		external = true;
		finalise(x);
	} else {
		y.s = x.s;
		x = y;
	}
	return x;
});
/** @line 2147 */
(function (e, i) {
	var n = this,
		r = n.constructor;
	if (((n = new r(n)), e == null)) {
		if (!n.d) return n;
		((e = new r(1)), (i = r.rounding));
	} else {
		if (((e = new r(e)), i === void 0 ? (i = r.rounding) : O(i, 0, 8), !n.d)) return e.s ? n : e;
		if (!e.d) return (e.s && (e.s = n.s), e);
	}
	return (
		e.d[0] ? ((m = !1), (n = k(n, e, 0, i, 1).times(e)), (m = !0), p(n)) : ((e.s = n.s), (n = e)), n
	);
});
/** @line 2147 */
(function (n, i) {
	var e = this,
		t = e.constructor;
	if (((e = new t(e)), null == n)) {
		if (!e.d) return e;
		((n = new t(1)), (i = t.rounding));
	} else {
		if (((n = new t(n)), void 0 === i ? (i = t.rounding) : O(i, 0, 8), !e.d)) return n.s ? e : n;
		if (!n.d) return (n.s && (n.s = e.s), n);
	}
	return (
		n.d[0] ? ((f = !1), (e = D(e, n, 0, i, 1).times(n)), (f = !0), Z(e)) : ((n.s = e.s), (e = n)), e
	);
});
/** @line 2263 */
(function (y) {
	var e,
		k,
		pr,
		r,
		rm,
		s,
		x = this,
		Ctor = x.constructor,
		yn = +(y = new Ctor(y));
	if (!x.d || !y.d || !x.d[0] || !y.d[0]) return new Ctor(mathpow(+x, yn));
	x = new Ctor(x);
	if (x.eq(1)) return x;
	pr = Ctor.precision;
	rm = Ctor.rounding;
	if (y.eq(1)) return finalise(x, pr, rm);
	e = mathfloor(y.e / LOG_BASE);
	if (e >= y.d.length - 1 && (k = yn < 0 ? -yn : yn) <= MAX_SAFE_INTEGER) {
		r = intPow(Ctor, x, k, pr);
		return y.s < 0 ? new Ctor(1).div(r) : finalise(r, pr, rm);
	}
	s = x.s;
	if (s < 0) {
		if (e < y.d.length - 1) return new Ctor(NaN);
		if ((y.d[e] & 1) == 0) s = 1;
		if (x.e == 0 && x.d[0] == 1 && x.d.length == 1) {
			x.s = s;
			return x;
		}
	}
	k = mathpow(+x, yn);
	e =
		k == 0 || !isFinite(k)
			? mathfloor(yn * (Math.log("0." + digitsToString(x.d)) / Math.LN10 + x.e + 1))
			: new Ctor(k + "").e;
	if (e > Ctor.maxE + 1 || e < Ctor.minE - 1) return new Ctor(e > 0 ? s / 0 : 0);
	external = false;
	Ctor.rounding = x.s = 1;
	k = Math.min(12, (e + "").length);
	r = naturalExponential(y.times(naturalLogarithm(x, pr + k)), pr);
	if (r.d) {
		r = finalise(r, pr + 5, 1);
		if (checkRoundingDigits(r.d, pr, rm)) {
			e = pr + 10;
			r = finalise(naturalExponential(y.times(naturalLogarithm(x, e + k)), e), e + 5, 1);
			if (+digitsToString(r.d).slice(pr + 1, pr + 15) + 1 == 1e14) {
				r = finalise(r, pr + 1, 0);
			}
		}
	}
	r.s = s;
	external = true;
	Ctor.rounding = rm;
	return finalise(r, pr, rm);
});
/** @line 2263 */
(function (e) {
	var i,
		n,
		r,
		s,
		t,
		o,
		u = this,
		c = u.constructor,
		f = +(e = new c(e));
	if (!u.d || !e.d || !u.d[0] || !e.d[0]) return new c(C(+u, f));
	if (((u = new c(u)), u.eq(1))) return u;
	if (((r = c.precision), (t = c.rounding), e.eq(1))) return p(u, r, t);
	if (((i = L(e.e / w)), i >= e.d.length - 1 && (n = f < 0 ? -f : f) <= Te))
		return ((s = qe(c, u, n, r)), e.s < 0 ? new c(1).div(s) : p(s, r, t));
	if (((o = u.s), o < 0)) {
		if (i < e.d.length - 1) return new c(NaN);
		if (((e.d[i] & 1) == 0 && (o = 1), u.e == 0 && u.d[0] == 1 && u.d.length == 1))
			return ((u.s = o), u);
	}
	return (
		(n = C(+u, f)),
		(i =
			n == 0 || !isFinite(n)
				? L(f * (Math.log("0." + S(u.d)) / Math.LN10 + u.e + 1))
				: new c(n + "").e),
		i > c.maxE + 1 || i < c.minE - 1
			? new c(i > 0 ? o / 0 : 0)
			: ((m = !1),
				(c.rounding = u.s = 1),
				(n = Math.min(12, (i + "").length)),
				(s = ae(e.times(B(u, r + n)), r)),
				s.d &&
					((s = p(s, r + 5, 1)),
					J(s.d, r, t) &&
						((i = r + 10),
						(s = p(ae(e.times(B(u, i + n)), i), i + 5, 1)),
						+S(s.d).slice(r + 1, r + 15) + 1 == 1e14 && (s = p(s, r + 1, 0)))),
				(s.s = o),
				(m = !0),
				(c.rounding = t),
				p(s, r, t))
	);
});
/** @line 2263 */
(function (n) {
	var i,
		e,
		t,
		r,
		s,
		o,
		u = this,
		c = u.constructor,
		h = +(n = new c(n));
	if (!u.d || !n.d || !u.d[0] || !n.d[0]) return new c(m(+u, h));
	if ((u = new c(u)).eq(1)) return u;
	if (((t = c.precision), (s = c.rounding), n.eq(1))) return Z(u, t, s);
	if ((i = w(n.e / 7)) >= n.d.length - 1 && (e = h < 0 ? -h : h) <= 0x1fffffffffffff)
		return ((r = U(c, u, e, t)), n.s < 0 ? new c(1).div(r) : Z(r, t, s));
	if ((o = u.s) < 0) {
		if (i < n.d.length - 1) return new c(0 / 0);
		if (((1 & n.d[i]) == 0 && (o = 1), 0 == u.e && 1 == u.d[0] && 1 == u.d.length))
			return ((u.s = o), u);
	}
	return (i =
		0 != (e = m(+u, h)) && isFinite(e)
			? new c(e + "").e
			: w(h * (Math.log("0." + q(u.d)) / Math.LN10 + u.e + 1))) >
		c.maxE + 1 || i < c.minE - 1
		? new c(i > 0 ? o / 0 : 0)
		: ((f = !1),
			(c.rounding = u.s = 1),
			(e = Math.min(12, (i + "").length)),
			(r = C(n.times(H(u, t + e)), t)).d &&
				F((r = Z(r, t + 5, 1)).d, t, s) &&
				((i = t + 10),
				+q((r = Z(C(n.times(H(u, i + e)), i), i + 5, 1)).d).slice(t + 1, t + 15) + 1 == 1e14 &&
					(r = Z(r, t + 1, 0))),
			(r.s = o),
			(f = !0),
			(c.rounding = s),
			Z(r, t, s));
});
/** @line 2374 */
(function (sd, rm) {
	var str,
		x = this,
		Ctor = x.constructor;
	if (sd === void 0) {
		str = finiteToString(x, x.e <= Ctor.toExpNeg || x.e >= Ctor.toExpPos);
	} else {
		checkInt32(sd, 1, MAX_DIGITS);
		if (rm === void 0) rm = Ctor.rounding;
		else checkInt32(rm, 0, 8);
		x = finalise(new Ctor(x), sd, rm);
		str = finiteToString(x, sd <= x.e || x.e <= Ctor.toExpNeg, sd);
	}
	return x.isNeg() && !x.isZero() ? "-" + str : str;
});
/** @line 2374 */
(function (e, i) {
	var n,
		r = this,
		s = r.constructor;
	return (
		e === void 0
			? (n = R(r, r.e <= s.toExpNeg || r.e >= s.toExpPos))
			: (O(e, 1, V),
				i === void 0 ? (i = s.rounding) : O(i, 0, 8),
				(r = p(new s(r), e, i)),
				(n = R(r, e <= r.e || r.e <= s.toExpNeg, e))),
		r.isNeg() && !r.isZero() ? "-" + n : n
	);
});
/** @line 2374 */
(function (n, i) {
	var e,
		t = this,
		r = t.constructor;
	return (
		void 0 === n
			? (e = S(t, t.e <= r.toExpNeg || t.e >= r.toExpPos))
			: (O(n, 1, 1e9),
				void 0 === i ? (i = r.rounding) : O(i, 0, 8),
				(e = S((t = Z(new r(t), n, i)), n <= t.e || t.e <= r.toExpNeg, n))),
		t.isNeg() && !t.isZero() ? "-" + e : e
	);
});
/** @line 2409 */
(function (sd, rm) {
	var x = this,
		Ctor = x.constructor;
	if (sd === void 0) {
		sd = Ctor.precision;
		rm = Ctor.rounding;
	} else {
		checkInt32(sd, 1, MAX_DIGITS);
		if (rm === void 0) rm = Ctor.rounding;
		else checkInt32(rm, 0, 8);
	}
	return finalise(new Ctor(x), sd, rm);
});
/** @line 2409 */
(function (e, i) {
	var n = this,
		r = n.constructor;
	return (
		e === void 0
			? ((e = r.precision), (i = r.rounding))
			: (O(e, 1, V), i === void 0 ? (i = r.rounding) : O(i, 0, 8)),
		p(new r(n), e, i)
	);
});
/** @line 2409 */
(function (n, i) {
	var e = this.constructor;
	return (
		void 0 === n
			? ((n = e.precision), (i = e.rounding))
			: (O(n, 1, 1e9), void 0 === i ? (i = e.rounding) : O(i, 0, 8)),
		Z(new e(this), n, i)
	);
});
/** @line 2434 */
(function () {
	var x = this,
		Ctor = x.constructor,
		str = finiteToString(x, x.e <= Ctor.toExpNeg || x.e >= Ctor.toExpPos);
	return x.isNeg() && !x.isZero() ? "-" + str : str;
});
/** @line 2434 */
(function () {
	var n = this.constructor,
		i = S(this, this.e <= n.toExpNeg || this.e >= n.toExpPos);
	return this.isNeg() && !this.isZero() ? "-" + i : i;
});
/** @line 2457 */
(function () {
	var x = this,
		Ctor = x.constructor,
		str = finiteToString(x, x.e <= Ctor.toExpNeg || x.e >= Ctor.toExpPos);
	return x.isNeg() ? "-" + str : str;
});
/** @line 2457 */
(function () {
	var n = this.constructor,
		i = S(this, this.e <= n.toExpNeg || this.e >= n.toExpPos);
	return this.isNeg() ? "-" + i : i;
});
/** @line 2515 */
(function digitsToString(d) {
	var i,
		k,
		ws,
		indexOfLastWord = d.length - 1,
		str = "",
		w = d[0];
	if (indexOfLastWord > 0) {
		str += w;
		for (i = 1; i < indexOfLastWord; i++) {
			ws = d[i] + "";
			k = LOG_BASE - ws.length;
			if (k) str += getZeroString(k);
			str += ws;
		}
		w = d[i];
		ws = w + "";
		k = LOG_BASE - ws.length;
		if (k) str += getZeroString(k);
	} else if (w === 0) {
		return "0";
	}
	for (; w % 10 === 0;) w /= 10;
	return str + w;
});
/** @line 2515 */
(function S(e) {
	var i,
		n,
		r,
		s = e.length - 1,
		t = "",
		o = e[0];
	if (s > 0) {
		for (t += o, i = 1; i < s; i++)
			((r = e[i] + ""), (n = w - r.length), n && (t += b(n)), (t += r));
		((o = e[i]), (r = o + ""), (n = w - r.length), n && (t += b(n)));
	} else if (o === 0) return "0";
	for (; o % 10 === 0;) o /= 10;
	return t + o;
});
/** @line 2515 */
(function q(n) {
	var i,
		e,
		t,
		r = n.length - 1,
		s = "",
		o = n[0];
	if (r > 0) {
		for (s += o, i = 1; i < r; i++) ((e = 7 - (t = n[i] + "").length) && (s += L(e)), (s += t));
		(e = 7 - (t = (o = n[i]) + "").length) && (s += L(e));
	} else if (0 === o) return "0";
	for (; o % 10 == 0;) o /= 10;
	return s + o;
});
/** @line 2557 */
(function checkRoundingDigits(d, i, rm, repeating) {
	var di, k, r, rd;
	for (k = d[0]; k >= 10; k /= 10) --i;
	if (--i < 0) {
		i += LOG_BASE;
		di = 0;
	} else {
		di = Math.ceil((i + 1) / LOG_BASE);
		i %= LOG_BASE;
	}
	k = mathpow(10, LOG_BASE - i);
	rd = (d[di] % k) | 0;
	if (repeating == null) {
		if (i < 3) {
			if (i == 0) rd = (rd / 100) | 0;
			else if (i == 1) rd = (rd / 10) | 0;
			r = (rm < 4 && rd == 99999) || (rm > 3 && rd == 49999) || rd == 5e4 || rd == 0;
		} else {
			r =
				(((rm < 4 && rd + 1 == k) || (rm > 3 && rd + 1 == k / 2)) &&
					((d[di + 1] / k / 100) | 0) == mathpow(10, i - 2) - 1) ||
				((rd == k / 2 || rd == 0) && ((d[di + 1] / k / 100) | 0) == 0);
		}
	} else {
		if (i < 4) {
			if (i == 0) rd = (rd / 1e3) | 0;
			else if (i == 1) rd = (rd / 100) | 0;
			else if (i == 2) rd = (rd / 10) | 0;
			r = ((repeating || rm < 4) && rd == 9999) || (!repeating && rm > 3 && rd == 4999);
		} else {
			r =
				(((repeating || rm < 4) && rd + 1 == k) || (!repeating && rm > 3 && rd + 1 == k / 2)) &&
				((d[di + 1] / k / 1e3) | 0) == mathpow(10, i - 3) - 1;
		}
	}
	return r;
});
/** @line 2557 */
(function J(e, i, n, r) {
	var s, t, o, u;
	for (t = e[0]; t >= 10; t /= 10) --i;
	return (
		--i < 0 ? ((i += w), (s = 0)) : ((s = Math.ceil((i + 1) / w)), (i %= w)),
		(t = C(10, w - i)),
		(u = (e[s] % t) | 0),
		r == null
			? i < 3
				? (i == 0 ? (u = (u / 100) | 0) : i == 1 && (u = (u / 10) | 0),
					(o = (n < 4 && u == 99999) || (n > 3 && u == 49999) || u == 5e4 || u == 0))
				: (o =
						(((n < 4 && u + 1 == t) || (n > 3 && u + 1 == t / 2)) &&
							((e[s + 1] / t / 100) | 0) == C(10, i - 2) - 1) ||
						((u == t / 2 || u == 0) && ((e[s + 1] / t / 100) | 0) == 0))
			: i < 4
				? (i == 0
						? (u = (u / 1e3) | 0)
						: i == 1
							? (u = (u / 100) | 0)
							: i == 2 && (u = (u / 10) | 0),
					(o = ((r || n < 4) && u == 9999) || (!r && n > 3 && u == 4999)))
				: (o =
						(((r || n < 4) && u + 1 == t) || (!r && n > 3 && u + 1 == t / 2)) &&
						((e[s + 1] / t / 1e3) | 0) == C(10, i - 3) - 1),
		o
	);
});
/** @line 2557 */
(function F(n, i, e, t) {
	var r, s, o, u;
	for (s = n[0]; s >= 10; s /= 10) --i;
	return (
		--i < 0 ? ((i += 7), (r = 0)) : ((r = Math.ceil((i + 1) / 7)), (i %= 7)),
		(s = m(10, 7 - i)),
		(u = (n[r] % s) | 0),
		null == t
			? i < 3
				? (0 == i ? (u = (u / 100) | 0) : 1 == i && (u = (u / 10) | 0),
					(o = (e < 4 && 99999 == u) || (e > 3 && 49999 == u) || 5e4 == u || 0 == u))
				: (o =
						(((e < 4 && u + 1 == s) || (e > 3 && u + 1 == s / 2)) &&
							((n[r + 1] / s / 100) | 0) == m(10, i - 2) - 1) ||
						((u == s / 2 || 0 == u) && ((n[r + 1] / s / 100) | 0) == 0))
			: i < 4
				? (0 == i
						? (u = (u / 1e3) | 0)
						: 1 == i
							? (u = (u / 100) | 0)
							: 2 == i && (u = (u / 10) | 0),
					(o = ((t || e < 4) && 9999 == u) || (!t && e > 3 && 4999 == u)))
				: (o =
						(((t || e < 4) && u + 1 == s) || (!t && e > 3 && u + 1 == s / 2)) &&
						((n[r + 1] / s / 1e3) | 0) == m(10, i - 3) - 1),
		o
	);
});
/** @line 2608 */
(function convertBase(str, baseIn, baseOut) {
	var j,
		arr = [0],
		arrL,
		i = 0,
		strL = str.length;
	for (; i < strL;) {
		for (arrL = arr.length; arrL--;) arr[arrL] *= baseIn;
		arr[0] += NUMERALS.indexOf(str.charAt(i++));
		for (j = 0; j < arr.length; j++) {
			if (arr[j] > baseOut - 1) {
				if (arr[j + 1] === void 0) arr[j + 1] = 0;
				arr[j + 1] += (arr[j] / baseOut) | 0;
				arr[j] %= baseOut;
			}
		}
	}
	return arr.reverse();
});
/** @line 2608 */
(function z(e, i, n) {
	for (var r, s = [0], t, o = 0, u = e.length; o < u;) {
		for (t = s.length; t--;) s[t] *= i;
		for (s[0] += fe.indexOf(e.charAt(o++)), r = 0; r < s.length; r++)
			s[r] > n - 1 &&
				(s[r + 1] === void 0 && (s[r + 1] = 0), (s[r + 1] += (s[r] / n) | 0), (s[r] %= n));
	}
	return s.reverse();
});
/** @line 2608 */
(function A(n, i, e) {
	for (var t, r, s = [0], u = 0, c = n.length; u < c;) {
		for (r = s.length; r--;) s[r] *= i;
		for (s[0] += o.indexOf(n.charAt(u++)), t = 0; t < s.length; t++)
			s[t] > e - 1 &&
				(void 0 === s[t + 1] && (s[t + 1] = 0), (s[t + 1] += (s[t] / e) | 0), (s[t] %= e));
	}
	return s.reverse();
});
/** @line 2636 */
(function cosine(Ctor, x) {
	var k, len, y;
	if (x.isZero()) return x;
	len = x.d.length;
	if (len < 32) {
		k = Math.ceil(len / 3);
		y = (1 / tinyPow(4, k)).toString();
	} else {
		k = 16;
		y = "2.3283064365386962890625e-10";
	}
	Ctor.precision += k;
	x = taylorSeries(Ctor, 1, x.times(y), new Ctor(1));
	for (var i = k; i--;) {
		var cos2x = x.times(x);
		x = cos2x.times(cos2x).minus(cos2x).times(8).plus(1);
	}
	Ctor.precision -= k;
	return x;
});
/** @line 2636 */
(function Re(e, i) {
	var n, r, s;
	if (i.isZero()) return i;
	((r = i.d.length),
		r < 32
			? ((n = Math.ceil(r / 3)), (s = (1 / te(4, n)).toString()))
			: ((n = 16), (s = "2.3283064365386962890625e-10")),
		(e.precision += n),
		(i = G(e, 1, i.times(s), new e(1))));
	for (var t = n; t--;) {
		var o = i.times(i);
		i = o.times(o).minus(o).times(8).plus(1);
	}
	return ((e.precision -= n), i);
});
/** @line 2673 */
(function () {
	function multiplyInteger(x, k, base) {
		var temp,
			carry = 0,
			i = x.length;
		for (x = x.slice(); i--;) {
			temp = x[i] * k + carry;
			x[i] = (temp % base) | 0;
			carry = (temp / base) | 0;
		}
		if (carry) x.unshift(carry);
		return x;
	}
	function compare(a, b, aL, bL) {
		var i, r;
		if (aL != bL) {
			r = aL > bL ? 1 : -1;
		} else {
			for (i = r = 0; i < aL; i++) {
				if (a[i] != b[i]) {
					r = a[i] > b[i] ? 1 : -1;
					break;
				}
			}
		}
		return r;
	}
	function subtract(a, b, aL, base) {
		var i = 0;
		for (; aL--;) {
			a[aL] -= i;
			i = a[aL] < b[aL] ? 1 : 0;
			a[aL] = i * base + a[aL] - b[aL];
		}
		for (; !a[0] && a.length > 1;) a.shift();
	}
	return function (x, y, pr, rm, dp, base) {
		var cmp,
			e,
			i,
			k,
			logBase,
			more,
			prod,
			prodL,
			q,
			qd,
			rem,
			remL,
			rem0,
			sd,
			t,
			xi,
			xL,
			yd0,
			yL,
			yz,
			Ctor = x.constructor,
			sign2 = x.s == y.s ? 1 : -1,
			xd = x.d,
			yd = y.d;
		if (!xd || !xd[0] || !yd || !yd[0]) {
			return new Ctor(
				// Return NaN if either NaN, or both Infinity or 0.
				!x.s || !y.s || (xd ? yd && xd[0] == yd[0] : !yd)
					? NaN
					: // Return ±0 if x is 0 or y is ±Infinity, or return ±Infinity as y is 0.
						(xd && xd[0] == 0) || !yd
						? sign2 * 0
						: sign2 / 0,
			);
		}
		if (base) {
			logBase = 1;
			e = x.e - y.e;
		} else {
			base = BASE;
			logBase = LOG_BASE;
			e = mathfloor(x.e / logBase) - mathfloor(y.e / logBase);
		}
		yL = yd.length;
		xL = xd.length;
		q = new Ctor(sign2);
		qd = q.d = [];
		for (i = 0; yd[i] == (xd[i] || 0); i++);
		if (yd[i] > (xd[i] || 0)) e--;
		if (pr == null) {
			sd = pr = Ctor.precision;
			rm = Ctor.rounding;
		} else if (dp) {
			sd = pr + (x.e - y.e) + 1;
		} else {
			sd = pr;
		}
		if (sd < 0) {
			qd.push(1);
			more = true;
		} else {
			sd = (sd / logBase + 2) | 0;
			i = 0;
			if (yL == 1) {
				k = 0;
				yd = yd[0];
				sd++;
				for (; (i < xL || k) && sd--; i++) {
					t = k * base + (xd[i] || 0);
					qd[i] = (t / yd) | 0;
					k = (t % yd) | 0;
				}
				more = k || i < xL;
			} else {
				k = (base / (yd[0] + 1)) | 0;
				if (k > 1) {
					yd = multiplyInteger(yd, k, base);
					xd = multiplyInteger(xd, k, base);
					yL = yd.length;
					xL = xd.length;
				}
				xi = yL;
				rem = xd.slice(0, yL);
				remL = rem.length;
				for (; remL < yL;) rem[remL++] = 0;
				yz = yd.slice();
				yz.unshift(0);
				yd0 = yd[0];
				if (yd[1] >= base / 2) ++yd0;
				do {
					k = 0;
					cmp = compare(yd, rem, yL, remL);
					if (cmp < 0) {
						rem0 = rem[0];
						if (yL != remL) rem0 = rem0 * base + (rem[1] || 0);
						k = (rem0 / yd0) | 0;
						if (k > 1) {
							if (k >= base) k = base - 1;
							prod = multiplyInteger(yd, k, base);
							prodL = prod.length;
							remL = rem.length;
							cmp = compare(prod, rem, prodL, remL);
							if (cmp == 1) {
								k--;
								subtract(prod, yL < prodL ? yz : yd, prodL, base);
							}
						} else {
							if (k == 0) cmp = k = 1;
							prod = yd.slice();
						}
						prodL = prod.length;
						if (prodL < remL) prod.unshift(0);
						subtract(rem, prod, remL, base);
						if (cmp == -1) {
							remL = rem.length;
							cmp = compare(yd, rem, yL, remL);
							if (cmp < 1) {
								k++;
								subtract(rem, yL < remL ? yz : yd, remL, base);
							}
						}
						remL = rem.length;
					} else if (cmp === 0) {
						k++;
						rem = [0];
					}
					qd[i++] = k;
					if (cmp && rem[0]) {
						rem[remL++] = xd[xi] || 0;
					} else {
						rem = [xd[xi]];
						remL = 1;
					}
				} while ((xi++ < xL || rem[0] !== void 0) && sd--);
				more = rem[0] !== void 0;
			}
			if (!qd[0]) qd.shift();
		}
		if (logBase == 1) {
			q.e = e;
			inexact = more;
		} else {
			for (i = 1, k = qd[0]; k >= 10; k /= 10) i++;
			q.e = i + e * logBase - 1;
			finalise(q, dp ? pr + q.e + 1 : pr, rm, more);
		}
		return q;
	};
});
/** @line 2673 */
(function () {
	function e(r, s, t) {
		var o,
			u = 0,
			c = r.length;
		for (r = r.slice(); c--;) ((o = r[c] * s + u), (r[c] = (o % t) | 0), (u = (o / t) | 0));
		return (u && r.unshift(u), r);
	}
	function i(r, s, t, o) {
		var u, c;
		if (t != o) c = t > o ? 1 : -1;
		else
			for (u = c = 0; u < t; u++)
				if (r[u] != s[u]) {
					c = r[u] > s[u] ? 1 : -1;
					break;
				}
		return c;
	}
	function n(r, s, t, o) {
		for (var u = 0; t--;) ((r[t] -= u), (u = r[t] < s[t] ? 1 : 0), (r[t] = u * o + r[t] - s[t]));
		for (; !r[0] && r.length > 1;) r.shift();
	}
	return function (r, s, t, o, u, c) {
		var f,
			l,
			a,
			h,
			g,
			v,
			N,
			F,
			q,
			I,
			E,
			P,
			K,
			Z,
			se,
			Q,
			X,
			oe,
			D,
			Y,
			j = r.constructor,
			ue = r.s == s.s ? 1 : -1,
			A = r.d,
			M = s.d;
		if (!A || !A[0] || !M || !M[0])
			return new j(
				!r.s || !s.s || (A ? M && A[0] == M[0] : !M)
					? NaN
					: (A && A[0] == 0) || !M
						? ue * 0
						: ue / 0,
			);
		for (
			c ? ((g = 1), (l = r.e - s.e)) : ((c = T), (g = w), (l = L(r.e / g) - L(s.e / g))),
				D = M.length,
				X = A.length,
				q = new j(ue),
				I = q.d = [],
				a = 0;
			M[a] == (A[a] || 0);
			a++
		);
		if (
			(M[a] > (A[a] || 0) && l--,
			t == null
				? ((Z = t = j.precision), (o = j.rounding))
				: u
					? (Z = t + (r.e - s.e) + 1)
					: (Z = t),
			Z < 0)
		)
			(I.push(1), (v = !0));
		else {
			if (((Z = (Z / g + 2) | 0), (a = 0), D == 1)) {
				for (h = 0, M = M[0], Z++; (a < X || h) && Z--; a++)
					((se = h * c + (A[a] || 0)), (I[a] = (se / M) | 0), (h = (se % M) | 0));
				v = h || a < X;
			} else {
				for (
					h = (c / (M[0] + 1)) | 0,
						h > 1 && ((M = e(M, h, c)), (A = e(A, h, c)), (D = M.length), (X = A.length)),
						Q = D,
						E = A.slice(0, D),
						P = E.length;
					P < D;
				)
					E[P++] = 0;
				((Y = M.slice()), Y.unshift(0), (oe = M[0]), M[1] >= c / 2 && ++oe);
				do
					((h = 0),
						(f = i(M, E, D, P)),
						f < 0
							? ((K = E[0]),
								D != P && (K = K * c + (E[1] || 0)),
								(h = (K / oe) | 0),
								h > 1
									? (h >= c && (h = c - 1),
										(N = e(M, h, c)),
										(F = N.length),
										(P = E.length),
										(f = i(N, E, F, P)),
										f == 1 && (h--, n(N, D < F ? Y : M, F, c)))
									: (h == 0 && (f = h = 1), (N = M.slice())),
								(F = N.length),
								F < P && N.unshift(0),
								n(E, N, P, c),
								f == -1 &&
									((P = E.length), (f = i(M, E, D, P)), f < 1 && (h++, n(E, D < P ? Y : M, P, c))),
								(P = E.length))
							: f === 0 && (h++, (E = [0])),
						(I[a++] = h),
						f && E[0] ? (E[P++] = A[Q] || 0) : ((E = [A[Q]]), (P = 1)));
				while ((Q++ < X || E[0] !== void 0) && Z--);
				v = E[0] !== void 0;
			}
			I[0] || I.shift();
		}
		if (g == 1) ((q.e = l), (me = v));
		else {
			for (a = 1, h = I[0]; h >= 10; h /= 10) a++;
			((q.e = a + l * g - 1), p(q, u ? t + q.e + 1 : t, o, v));
		}
		return q;
	};
});
/** @line 2673 */
(function () {
	function i(n, i, e) {
		var t,
			r = 0,
			s = n.length;
		for (n = n.slice(); s--;) ((t = n[s] * i + r), (n[s] = (t % e) | 0), (r = (t / e) | 0));
		return (r && n.unshift(r), n);
	}
	function e(n, i, e, t) {
		var r, s;
		if (e != t) s = e > t ? 1 : -1;
		else
			for (r = s = 0; r < e; r++)
				if (n[r] != i[r]) {
					s = n[r] > i[r] ? 1 : -1;
					break;
				}
		return s;
	}
	function t(n, i, e, t) {
		for (var r = 0; e--;) ((n[e] -= r), (r = +(n[e] < i[e])), (n[e] = r * t + n[e] - i[e]));
		for (; !n[0] && n.length > 1;) n.shift();
	}
	return function (r, s, o, u, c, h) {
		var f,
			l,
			d,
			a,
			g,
			p,
			m,
			v,
			b,
			E,
			x,
			y,
			M,
			N,
			q,
			O,
			F,
			A,
			D,
			S,
			P = r.constructor,
			T = r.s == s.s ? 1 : -1,
			R = r.d,
			_ = s.d;
		if (!R || !R[0] || !_ || !_[0])
			return new P(
				!r.s || !s.s || (R ? _ && R[0] == _[0] : !_)
					? 0 / 0
					: (R && 0 == R[0]) || !_
						? 0 * T
						: T / 0,
			);
		for (
			h ? ((g = 1), (l = r.e - s.e)) : ((h = 1e7), (g = 7), (l = w(r.e / g) - w(s.e / g))),
				D = _.length,
				F = R.length,
				E = (b = new P(T)).d = [],
				d = 0;
			_[d] == (R[d] || 0);
			d++
		);
		if (
			(_[d] > (R[d] || 0) && l--,
			null == o ? ((N = o = P.precision), (u = P.rounding)) : (N = c ? o + (r.e - s.e) + 1 : o),
			N < 0)
		)
			(E.push(1), (p = !0));
		else {
			if (((N = (N / g + 2) | 0), (d = 0), 1 == D)) {
				for (a = 0, _ = _[0], N++; (d < F || a) && N--; d++)
					((q = a * h + (R[d] || 0)), (E[d] = (q / _) | 0), (a = (q % _) | 0));
				p = a || d < F;
			} else {
				for (
					(a = (h / (_[0] + 1)) | 0) > 1 &&
						((_ = i(_, a, h)), (R = i(R, a, h)), (D = _.length), (F = R.length)),
						O = D,
						y = (x = R.slice(0, D)).length;
					y < D;
				)
					x[y++] = 0;
				((S = _.slice()).unshift(0), (A = _[0]), _[1] >= h / 2 && ++A);
				do
					((a = 0),
						(f = e(_, x, D, y)) < 0
							? ((M = x[0]),
								D != y && (M = M * h + (x[1] || 0)),
								(a = (M / A) | 0) > 1
									? (a >= h && (a = h - 1),
										(v = (m = i(_, a, h)).length),
										(y = x.length),
										1 == (f = e(m, x, v, y)) && (a--, t(m, D < v ? S : _, v, h)))
									: (0 == a && (f = a = 1), (m = _.slice())),
								(v = m.length) < y && m.unshift(0),
								t(x, m, y, h),
								-1 == f &&
									((y = x.length), (f = e(_, x, D, y)) < 1 && (a++, t(x, D < y ? S : _, y, h))),
								(y = x.length))
							: 0 === f && (a++, (x = [0])),
						(E[d++] = a),
						f && x[0] ? (x[y++] = R[O] || 0) : ((x = [R[O]]), (y = 1)));
				while ((O++ < F || void 0 !== x[0]) && N--);
				p = void 0 !== x[0];
			}
			E[0] || E.shift();
		}
		if (1 == g) ((b.e = l), (n = p));
		else {
			for (d = 1, a = E[0]; a >= 10; a /= 10) d++;
			((b.e = d + l * g - 1), Z(b, c ? o + b.e + 1 : o, u, p));
		}
		return b;
	};
});
/** @line 2676 */
(function multiplyInteger(x, k, base) {
	var temp,
		carry = 0,
		i = x.length;
	for (x = x.slice(); i--;) {
		temp = x[i] * k + carry;
		x[i] = (temp % base) | 0;
		carry = (temp / base) | 0;
	}
	if (carry) x.unshift(carry);
	return x;
});
/** @line 2676 */
(function e(r, s, t) {
	var o,
		u = 0,
		c = r.length;
	for (r = r.slice(); c--;) ((o = r[c] * s + u), (r[c] = (o % t) | 0), (u = (o / t) | 0));
	return (u && r.unshift(u), r);
});
/** @line 2692 */
(function compare(a, b, aL, bL) {
	var i, r;
	if (aL != bL) {
		r = aL > bL ? 1 : -1;
	} else {
		for (i = r = 0; i < aL; i++) {
			if (a[i] != b[i]) {
				r = a[i] > b[i] ? 1 : -1;
				break;
			}
		}
	}
	return r;
});
/** @line 2692 */
(function i(r, s, t, o) {
	var u, c;
	if (t != o) c = t > o ? 1 : -1;
	else
		for (u = c = 0; u < t; u++)
			if (r[u] != s[u]) {
				c = r[u] > s[u] ? 1 : -1;
				break;
			}
	return c;
});
/** @line 2709 */
(function subtract(a, b, aL, base) {
	var i = 0;
	for (; aL--;) {
		a[aL] -= i;
		i = a[aL] < b[aL] ? 1 : 0;
		a[aL] = i * base + a[aL] - b[aL];
	}
	for (; !a[0] && a.length > 1;) a.shift();
});
/** @line 2709 */
(function n(r, s, t, o) {
	for (var u = 0; t--;) ((r[t] -= u), (u = r[t] < s[t] ? 1 : 0), (r[t] = u * o + r[t] - s[t]));
	for (; !r[0] && r.length > 1;) r.shift();
});
/** @line 2709 */
(function t(n, i, e, t) {
	for (var r = 0; e--;) ((n[e] -= r), (r = +(n[e] < i[e])), (n[e] = r * t + n[e] - i[e]));
	for (; !n[0] && n.length > 1;) n.shift();
});
/** @line 2723 */
(function (x, y, pr, rm, dp, base) {
	var cmp,
		e,
		i,
		k,
		logBase,
		more,
		prod,
		prodL,
		q,
		qd,
		rem,
		remL,
		rem0,
		sd,
		t,
		xi,
		xL,
		yd0,
		yL,
		yz,
		Ctor = x.constructor,
		sign2 = x.s == y.s ? 1 : -1,
		xd = x.d,
		yd = y.d;
	if (!xd || !xd[0] || !yd || !yd[0]) {
		return new Ctor(
			// Return NaN if either NaN, or both Infinity or 0.
			!x.s || !y.s || (xd ? yd && xd[0] == yd[0] : !yd)
				? NaN
				: // Return ±0 if x is 0 or y is ±Infinity, or return ±Infinity as y is 0.
					(xd && xd[0] == 0) || !yd
					? sign2 * 0
					: sign2 / 0,
		);
	}
	if (base) {
		logBase = 1;
		e = x.e - y.e;
	} else {
		base = BASE;
		logBase = LOG_BASE;
		e = mathfloor(x.e / logBase) - mathfloor(y.e / logBase);
	}
	yL = yd.length;
	xL = xd.length;
	q = new Ctor(sign2);
	qd = q.d = [];
	for (i = 0; yd[i] == (xd[i] || 0); i++);
	if (yd[i] > (xd[i] || 0)) e--;
	if (pr == null) {
		sd = pr = Ctor.precision;
		rm = Ctor.rounding;
	} else if (dp) {
		sd = pr + (x.e - y.e) + 1;
	} else {
		sd = pr;
	}
	if (sd < 0) {
		qd.push(1);
		more = true;
	} else {
		sd = (sd / logBase + 2) | 0;
		i = 0;
		if (yL == 1) {
			k = 0;
			yd = yd[0];
			sd++;
			for (; (i < xL || k) && sd--; i++) {
				t = k * base + (xd[i] || 0);
				qd[i] = (t / yd) | 0;
				k = (t % yd) | 0;
			}
			more = k || i < xL;
		} else {
			k = (base / (yd[0] + 1)) | 0;
			if (k > 1) {
				yd = multiplyInteger(yd, k, base);
				xd = multiplyInteger(xd, k, base);
				yL = yd.length;
				xL = xd.length;
			}
			xi = yL;
			rem = xd.slice(0, yL);
			remL = rem.length;
			for (; remL < yL;) rem[remL++] = 0;
			yz = yd.slice();
			yz.unshift(0);
			yd0 = yd[0];
			if (yd[1] >= base / 2) ++yd0;
			do {
				k = 0;
				cmp = compare(yd, rem, yL, remL);
				if (cmp < 0) {
					rem0 = rem[0];
					if (yL != remL) rem0 = rem0 * base + (rem[1] || 0);
					k = (rem0 / yd0) | 0;
					if (k > 1) {
						if (k >= base) k = base - 1;
						prod = multiplyInteger(yd, k, base);
						prodL = prod.length;
						remL = rem.length;
						cmp = compare(prod, rem, prodL, remL);
						if (cmp == 1) {
							k--;
							subtract(prod, yL < prodL ? yz : yd, prodL, base);
						}
					} else {
						if (k == 0) cmp = k = 1;
						prod = yd.slice();
					}
					prodL = prod.length;
					if (prodL < remL) prod.unshift(0);
					subtract(rem, prod, remL, base);
					if (cmp == -1) {
						remL = rem.length;
						cmp = compare(yd, rem, yL, remL);
						if (cmp < 1) {
							k++;
							subtract(rem, yL < remL ? yz : yd, remL, base);
						}
					}
					remL = rem.length;
				} else if (cmp === 0) {
					k++;
					rem = [0];
				}
				qd[i++] = k;
				if (cmp && rem[0]) {
					rem[remL++] = xd[xi] || 0;
				} else {
					rem = [xd[xi]];
					remL = 1;
				}
			} while ((xi++ < xL || rem[0] !== void 0) && sd--);
			more = rem[0] !== void 0;
		}
		if (!qd[0]) qd.shift();
	}
	if (logBase == 1) {
		q.e = e;
		inexact = more;
	} else {
		for (i = 1, k = qd[0]; k >= 10; k /= 10) i++;
		q.e = i + e * logBase - 1;
		finalise(q, dp ? pr + q.e + 1 : pr, rm, more);
	}
	return q;
});
/** @line 2723 */
(function (r, s, t, o, u, c) {
	var f,
		l,
		a,
		h,
		g,
		v,
		N,
		F,
		q,
		I,
		E,
		P,
		K,
		Z,
		se,
		Q,
		X,
		oe,
		D,
		Y,
		j = r.constructor,
		ue = r.s == s.s ? 1 : -1,
		A = r.d,
		M = s.d;
	if (!A || !A[0] || !M || !M[0])
		return new j(
			!r.s || !s.s || (A ? M && A[0] == M[0] : !M) ? NaN : (A && A[0] == 0) || !M ? ue * 0 : ue / 0,
		);
	for (
		c ? ((g = 1), (l = r.e - s.e)) : ((c = T), (g = w), (l = L(r.e / g) - L(s.e / g))),
			D = M.length,
			X = A.length,
			q = new j(ue),
			I = q.d = [],
			a = 0;
		M[a] == (A[a] || 0);
		a++
	);
	if (
		(M[a] > (A[a] || 0) && l--,
		t == null ? ((Z = t = j.precision), (o = j.rounding)) : u ? (Z = t + (r.e - s.e) + 1) : (Z = t),
		Z < 0)
	)
		(I.push(1), (v = !0));
	else {
		if (((Z = (Z / g + 2) | 0), (a = 0), D == 1)) {
			for (h = 0, M = M[0], Z++; (a < X || h) && Z--; a++)
				((se = h * c + (A[a] || 0)), (I[a] = (se / M) | 0), (h = (se % M) | 0));
			v = h || a < X;
		} else {
			for (
				h = (c / (M[0] + 1)) | 0,
					h > 1 && ((M = e(M, h, c)), (A = e(A, h, c)), (D = M.length), (X = A.length)),
					Q = D,
					E = A.slice(0, D),
					P = E.length;
				P < D;
			)
				E[P++] = 0;
			((Y = M.slice()), Y.unshift(0), (oe = M[0]), M[1] >= c / 2 && ++oe);
			do
				((h = 0),
					(f = i(M, E, D, P)),
					f < 0
						? ((K = E[0]),
							D != P && (K = K * c + (E[1] || 0)),
							(h = (K / oe) | 0),
							h > 1
								? (h >= c && (h = c - 1),
									(N = e(M, h, c)),
									(F = N.length),
									(P = E.length),
									(f = i(N, E, F, P)),
									f == 1 && (h--, n(N, D < F ? Y : M, F, c)))
								: (h == 0 && (f = h = 1), (N = M.slice())),
							(F = N.length),
							F < P && N.unshift(0),
							n(E, N, P, c),
							f == -1 &&
								((P = E.length), (f = i(M, E, D, P)), f < 1 && (h++, n(E, D < P ? Y : M, P, c))),
							(P = E.length))
						: f === 0 && (h++, (E = [0])),
					(I[a++] = h),
					f && E[0] ? (E[P++] = A[Q] || 0) : ((E = [A[Q]]), (P = 1)));
			while ((Q++ < X || E[0] !== void 0) && Z--);
			v = E[0] !== void 0;
		}
		I[0] || I.shift();
	}
	if (g == 1) ((q.e = l), (me = v));
	else {
		for (a = 1, h = I[0]; h >= 10; h /= 10) a++;
		((q.e = a + l * g - 1), p(q, u ? t + q.e + 1 : t, o, v));
	}
	return q;
});
/** @line 2723 */
(function (r, s, o, u, c, h) {
	var f,
		l,
		d,
		a,
		g,
		p,
		m,
		v,
		b,
		E,
		x,
		y,
		M,
		N,
		q,
		O,
		F,
		A,
		D,
		S,
		P = r.constructor,
		T = r.s == s.s ? 1 : -1,
		R = r.d,
		_ = s.d;
	if (!R || !R[0] || !_ || !_[0])
		return new P(
			!r.s || !s.s || (R ? _ && R[0] == _[0] : !_) ? 0 / 0 : (R && 0 == R[0]) || !_ ? 0 * T : T / 0,
		);
	for (
		h ? ((g = 1), (l = r.e - s.e)) : ((h = 1e7), (g = 7), (l = w(r.e / g) - w(s.e / g))),
			D = _.length,
			F = R.length,
			E = (b = new P(T)).d = [],
			d = 0;
		_[d] == (R[d] || 0);
		d++
	);
	if (
		(_[d] > (R[d] || 0) && l--,
		null == o ? ((N = o = P.precision), (u = P.rounding)) : (N = c ? o + (r.e - s.e) + 1 : o),
		N < 0)
	)
		(E.push(1), (p = !0));
	else {
		if (((N = (N / g + 2) | 0), (d = 0), 1 == D)) {
			for (a = 0, _ = _[0], N++; (d < F || a) && N--; d++)
				((q = a * h + (R[d] || 0)), (E[d] = (q / _) | 0), (a = (q % _) | 0));
			p = a || d < F;
		} else {
			for (
				(a = (h / (_[0] + 1)) | 0) > 1 &&
					((_ = i(_, a, h)), (R = i(R, a, h)), (D = _.length), (F = R.length)),
					O = D,
					y = (x = R.slice(0, D)).length;
				y < D;
			)
				x[y++] = 0;
			((S = _.slice()).unshift(0), (A = _[0]), _[1] >= h / 2 && ++A);
			do
				((a = 0),
					(f = e(_, x, D, y)) < 0
						? ((M = x[0]),
							D != y && (M = M * h + (x[1] || 0)),
							(a = (M / A) | 0) > 1
								? (a >= h && (a = h - 1),
									(v = (m = i(_, a, h)).length),
									(y = x.length),
									1 == (f = e(m, x, v, y)) && (a--, t(m, D < v ? S : _, v, h)))
								: (0 == a && (f = a = 1), (m = _.slice())),
							(v = m.length) < y && m.unshift(0),
							t(x, m, y, h),
							-1 == f &&
								((y = x.length), (f = e(_, x, D, y)) < 1 && (a++, t(x, D < y ? S : _, y, h))),
							(y = x.length))
						: 0 === f && (a++, (x = [0])),
					(E[d++] = a),
					f && x[0] ? (x[y++] = R[O] || 0) : ((x = [R[O]]), (y = 1)));
			while ((O++ < F || void 0 !== x[0]) && N--);
			p = void 0 !== x[0];
		}
		E[0] || E.shift();
	}
	if (1 == g) ((b.e = l), (n = p));
	else {
		for (d = 1, a = E[0]; a >= 10; a /= 10) d++;
		((b.e = d + l * g - 1), Z(b, c ? o + b.e + 1 : o, u, p));
	}
	return b;
});
/** @line 2941 */
(function finalise(x, sd, rm, isTruncated) {
	var digits,
		i,
		j,
		k,
		rd,
		roundUp,
		w,
		xd,
		xdi,
		Ctor = x.constructor;
	out: if (sd != null) {
		xd = x.d;
		if (!xd) return x;
		for (digits = 1, k = xd[0]; k >= 10; k /= 10) digits++;
		i = sd - digits;
		if (i < 0) {
			i += LOG_BASE;
			j = sd;
			w = xd[(xdi = 0)];
			rd = ((w / mathpow(10, digits - j - 1)) % 10) | 0;
		} else {
			xdi = Math.ceil((i + 1) / LOG_BASE);
			k = xd.length;
			if (xdi >= k) {
				if (isTruncated) {
					for (; k++ <= xdi;) xd.push(0);
					w = rd = 0;
					digits = 1;
					i %= LOG_BASE;
					j = i - LOG_BASE + 1;
				} else {
					break out;
				}
			} else {
				w = k = xd[xdi];
				for (digits = 1; k >= 10; k /= 10) digits++;
				i %= LOG_BASE;
				j = i - LOG_BASE + digits;
				rd = j < 0 ? 0 : ((w / mathpow(10, digits - j - 1)) % 10) | 0;
			}
		}
		isTruncated =
			isTruncated ||
			sd < 0 ||
			xd[xdi + 1] !== void 0 ||
			(j < 0 ? w : w % mathpow(10, digits - j - 1));
		roundUp =
			rm < 4
				? (rd || isTruncated) && (rm == 0 || rm == (x.s < 0 ? 3 : 2))
				: rd > 5 ||
					(rd == 5 &&
						(rm == 4 ||
							isTruncated ||
							(rm == 6 && // Check whether the digit to the left of the rounding digit is odd.
								((i > 0 ? (j > 0 ? w / mathpow(10, digits - j) : 0) : xd[xdi - 1]) % 10) & 1) ||
							rm == (x.s < 0 ? 8 : 7)));
		if (sd < 1 || !xd[0]) {
			xd.length = 0;
			if (roundUp) {
				sd -= x.e + 1;
				xd[0] = mathpow(10, (LOG_BASE - (sd % LOG_BASE)) % LOG_BASE);
				x.e = -sd || 0;
			} else {
				xd[0] = x.e = 0;
			}
			return x;
		}
		if (i == 0) {
			xd.length = xdi;
			k = 1;
			xdi--;
		} else {
			xd.length = xdi + 1;
			k = mathpow(10, LOG_BASE - i);
			xd[xdi] = j > 0 ? (((w / mathpow(10, digits - j)) % mathpow(10, j)) | 0) * k : 0;
		}
		if (roundUp) {
			for (;;) {
				if (xdi == 0) {
					for (i = 1, j = xd[0]; j >= 10; j /= 10) i++;
					j = xd[0] += k;
					for (k = 1; j >= 10; j /= 10) k++;
					if (i != k) {
						x.e++;
						if (xd[0] == BASE) xd[0] = 1;
					}
					break;
				} else {
					xd[xdi] += k;
					if (xd[xdi] != BASE) break;
					xd[xdi--] = 0;
					k = 1;
				}
			}
		}
		for (i = xd.length; xd[--i] === 0;) xd.pop();
	}
	if (external) {
		if (x.e > Ctor.maxE) {
			x.d = null;
			x.e = NaN;
		} else if (x.e < Ctor.minE) {
			x.e = 0;
			x.d = [0];
		}
	}
	return x;
});
/** @line 2941 */
(function p(e, i, n, r) {
	var s,
		t,
		o,
		u,
		c,
		f,
		l,
		a,
		h,
		g = e.constructor;
	e: if (i != null) {
		if (((a = e.d), !a)) return e;
		for (s = 1, u = a[0]; u >= 10; u /= 10) s++;
		if (((t = i - s), t < 0))
			((t += w), (o = i), (l = a[(h = 0)]), (c = ((l / C(10, s - o - 1)) % 10) | 0));
		else if (((h = Math.ceil((t + 1) / w)), (u = a.length), h >= u))
			if (r) {
				for (; u++ <= h;) a.push(0);
				((l = c = 0), (s = 1), (t %= w), (o = t - w + 1));
			} else break e;
		else {
			for (l = u = a[h], s = 1; u >= 10; u /= 10) s++;
			((t %= w), (o = t - w + s), (c = o < 0 ? 0 : ((l / C(10, s - o - 1)) % 10) | 0));
		}
		if (
			((r = r || i < 0 || a[h + 1] !== void 0 || (o < 0 ? l : l % C(10, s - o - 1))),
			(f =
				n < 4
					? (c || r) && (n == 0 || n == (e.s < 0 ? 3 : 2))
					: c > 5 ||
						(c == 5 &&
							(n == 4 ||
								r ||
								(n == 6 && ((t > 0 ? (o > 0 ? l / C(10, s - o) : 0) : a[h - 1]) % 10) & 1) ||
								n == (e.s < 0 ? 8 : 7)))),
			i < 1 || !a[0])
		)
			return (
				(a.length = 0),
				f ? ((i -= e.e + 1), (a[0] = C(10, (w - (i % w)) % w)), (e.e = -i || 0)) : (a[0] = e.e = 0),
				e
			);
		if (
			(t == 0
				? ((a.length = h), (u = 1), h--)
				: ((a.length = h + 1),
					(u = C(10, w - t)),
					(a[h] = o > 0 ? (((l / C(10, s - o)) % C(10, o)) | 0) * u : 0)),
			f)
		)
			for (;;)
				if (h == 0) {
					for (t = 1, o = a[0]; o >= 10; o /= 10) t++;
					for (o = a[0] += u, u = 1; o >= 10; o /= 10) u++;
					t != u && (e.e++, a[0] == T && (a[0] = 1));
					break;
				} else {
					if (((a[h] += u), a[h] != T)) break;
					((a[h--] = 0), (u = 1));
				}
		for (t = a.length; a[--t] === 0;) a.pop();
	}
	return (
		m && (e.e > g.maxE ? ((e.d = null), (e.e = NaN)) : e.e < g.minE && ((e.e = 0), (e.d = [0]))), e
	);
});
/** @line 2941 */
(function Z(n, i, e, t) {
	var r,
		s,
		o,
		u,
		c,
		h,
		l,
		d,
		a,
		g = n.constructor;
	n: if (null != i) {
		if (!(d = n.d)) return n;
		for (r = 1, u = d[0]; u >= 10; u /= 10) r++;
		if ((s = i - r) < 0)
			((s += 7), (o = i), (c = (((l = d[(a = 0)]) / m(10, r - o - 1)) % 10) | 0));
		else if ((a = Math.ceil((s + 1) / 7)) >= (u = d.length))
			if (t) {
				for (; u++ <= a;) d.push(0);
				((l = c = 0), (r = 1), (s %= 7), (o = s - 7 + 1));
			} else break n;
		else {
			for (l = u = d[a], r = 1; u >= 10; u /= 10) r++;
			((s %= 7), (c = (o = s - 7 + r) < 0 ? 0 : ((l / m(10, r - o - 1)) % 10) | 0));
		}
		if (
			((t = t || i < 0 || void 0 !== d[a + 1] || (o < 0 ? l : l % m(10, r - o - 1))),
			(h =
				e < 4
					? (c || t) && (0 == e || e == (n.s < 0 ? 3 : 2))
					: c > 5 ||
						(5 == c &&
							(4 == e ||
								t ||
								(6 == e && ((s > 0 ? (o > 0 ? l / m(10, r - o) : 0) : d[a - 1]) % 10) & 1) ||
								e == (n.s < 0 ? 8 : 7)))),
			i < 1 || !d[0])
		)
			return (
				(d.length = 0),
				h ? ((i -= n.e + 1), (d[0] = m(10, (7 - (i % 7)) % 7)), (n.e = -i || 0)) : (d[0] = n.e = 0),
				n
			);
		if (
			(0 == s
				? ((d.length = a), (u = 1), a--)
				: ((d.length = a + 1),
					(u = m(10, 7 - s)),
					(d[a] = o > 0 ? (((l / m(10, r - o)) % m(10, o)) | 0) * u : 0)),
			h)
		)
			for (;;)
				if (0 == a) {
					for (s = 1, o = d[0]; o >= 10; o /= 10) s++;
					for (o = d[0] += u, u = 1; o >= 10; o /= 10) u++;
					s != u && (n.e++, 1e7 == d[0] && (d[0] = 1));
					break;
				} else {
					if (((d[a] += u), 1e7 != d[a])) break;
					((d[a--] = 0), (u = 1));
				}
		for (s = d.length; 0 === d[--s];) d.pop();
	}
	return (
		f && (n.e > g.maxE ? ((n.d = null), (n.e = 0 / 0)) : n.e < g.minE && ((n.e = 0), (n.d = [0]))),
		n
	);
});
/** @line 3108 */
(function finiteToString(x, isExp, sd) {
	if (!x.isFinite()) return nonFiniteToString(x);
	var k,
		e = x.e,
		str = digitsToString(x.d),
		len = str.length;
	if (isExp) {
		if (sd && (k = sd - len) > 0) {
			str = str.charAt(0) + "." + str.slice(1) + getZeroString(k);
		} else if (len > 1) {
			str = str.charAt(0) + "." + str.slice(1);
		}
		str = str + (x.e < 0 ? "e" : "e+") + x.e;
	} else if (e < 0) {
		str = "0." + getZeroString(-e - 1) + str;
		if (sd && (k = sd - len) > 0) str += getZeroString(k);
	} else if (e >= len) {
		str += getZeroString(e + 1 - len);
		if (sd && (k = sd - e - 1) > 0) str = str + "." + getZeroString(k);
	} else {
		if ((k = e + 1) < len) str = str.slice(0, k) + "." + str.slice(k);
		if (sd && (k = sd - len) > 0) {
			if (e + 1 === len) str += ".";
			str += getZeroString(k);
		}
	}
	return str;
});
/** @line 3108 */
(function R(e, i, n) {
	if (!e.isFinite()) return Se(e);
	var r,
		s = e.e,
		t = S(e.d),
		o = t.length;
	return (
		i
			? (n && (r = n - o) > 0
					? (t = t.charAt(0) + "." + t.slice(1) + b(r))
					: o > 1 && (t = t.charAt(0) + "." + t.slice(1)),
				(t = t + (e.e < 0 ? "e" : "e+") + e.e))
			: s < 0
				? ((t = "0." + b(-s - 1) + t), n && (r = n - o) > 0 && (t += b(r)))
				: s >= o
					? ((t += b(s + 1 - o)), n && (r = n - s - 1) > 0 && (t = t + "." + b(r)))
					: ((r = s + 1) < o && (t = t.slice(0, r) + "." + t.slice(r)),
						n && (r = n - o) > 0 && (s + 1 === o && (t += "."), (t += b(r)))),
		t
	);
});
/** @line 3151 */
(function getLn10(Ctor, sd, pr) {
	if (sd > LN10_PRECISION) {
		external = true;
		if (pr) Ctor.precision = pr;
		throw Error(precisionLimitExceeded);
	}
	return finalise(new Ctor(LN10), sd, 1, true);
});
/** @line 3151 */
(function ie(e, i, n) {
	if (i > _e) throw ((m = !0), n && (e.precision = n), Error(Ne));
	return p(new e(y), i, 1, !0);
});
/** @line 3169 */
(function getPrecision(digits) {
	var w = digits.length - 1,
		len = w * LOG_BASE + 1;
	w = digits[w];
	if (w) {
		for (; w % 10 == 0; w /= 10) len--;
		for (w = digits[0]; w >= 10; w /= 10) len++;
	}
	return len;
});
/** @line 3169 */
(function Me(e) {
	var i = e.length - 1,
		n = i * w + 1;
	if (((i = e[i]), i)) {
		for (; i % 10 == 0; i /= 10) n--;
		for (i = e[0]; i >= 10; i /= 10) n++;
	}
	return n;
});
/** @line 3169 */
(function _(n) {
	var i = n.length - 1,
		e = 7 * i + 1;
	if ((i = n[i])) {
		for (; i % 10 == 0; i /= 10) e--;
		for (i = n[0]; i >= 10; i /= 10) e++;
	}
	return e;
});
/** @line 3203 */
(function intPow(Ctor, x, n, pr) {
	var isTruncated,
		r = new Ctor(1),
		k = Math.ceil(pr / LOG_BASE + 4);
	external = false;
	for (;;) {
		if (n % 2) {
			r = r.times(x);
			if (truncate(r.d, k)) isTruncated = true;
		}
		n = mathfloor(n / 2);
		if (n === 0) {
			n = r.d.length - 1;
			if (isTruncated && r.d[n] === 0) ++r.d[n];
			break;
		}
		x = x.times(x);
		truncate(x.d, k);
	}
	external = true;
	return r;
});
/** @line 3203 */
(function qe(e, i, n, r) {
	var s,
		t = new e(1),
		o = Math.ceil(r / w + 4);
	for (m = !1; ;) {
		if ((n % 2 && ((t = t.times(i)), ge(t.d, o) && (s = !0)), (n = L(n / 2)), n === 0)) {
			((n = t.d.length - 1), s && t.d[n] === 0 && ++t.d[n]);
			break;
		}
		((i = i.times(i)), ge(i.d, o));
	}
	return ((m = !0), t);
});
/** @line 3203 */
(function U(n, i, e, t) {
	var r,
		s = new n(1),
		o = Math.ceil(t / 7 + 4);
	for (f = !1; ;) {
		if ((e % 2 && z((s = s.times(i)).d, o) && (r = !0), 0 === (e = w(e / 2)))) {
			((e = s.d.length - 1), r && 0 === s.d[e] && ++s.d[e]);
			break;
		}
		z((i = i.times(i)).d, o);
	}
	return ((f = !0), s);
});
/** @line 3246 */
(function maxOrMin(Ctor, args, n) {
	var k,
		y,
		x = new Ctor(args[0]),
		i = 0;
	for (; ++i < args.length;) {
		y = new Ctor(args[i]);
		if (!y.s) {
			x = y;
			break;
		}
		k = x.cmp(y);
		if (k === n || (k === 0 && x.s === n)) {
			x = y;
		}
	}
	return x;
});
/** @line 3246 */
(function Ce(e, i, n) {
	for (var r, s, t = new e(i[0]), o = 0; ++o < i.length;) {
		if (((s = new e(i[o])), !s.s)) {
			t = s;
			break;
		}
		((r = t.cmp(s)), (r === n || (r === 0 && t.s === n)) && (t = s));
	}
	return t;
});
/** @line 3246 */
(function I(n, i, e) {
	for (var t, r, s = new n(i[0]), o = 0; ++o < i.length;) {
		if (!(r = new n(i[o])).s) {
			s = r;
			break;
		}
		((t = s.cmp(r)) === e || (0 === t && s.s === e)) && (s = r);
	}
	return s;
});
/** @line 3302 */
(function naturalExponential(x, sd) {
	var denominator,
		guard,
		j,
		pow2,
		sum2,
		t,
		wpr,
		rep = 0,
		i = 0,
		k = 0,
		Ctor = x.constructor,
		rm = Ctor.rounding,
		pr = Ctor.precision;
	if (!x.d || !x.d[0] || x.e > 17) {
		return new Ctor(x.d ? (!x.d[0] ? 1 : x.s < 0 ? 0 : 1 / 0) : x.s ? (x.s < 0 ? 0 : x) : 0 / 0);
	}
	if (sd == null) {
		external = false;
		wpr = pr;
	} else {
		wpr = sd;
	}
	t = new Ctor(0.03125);
	while (x.e > -2) {
		x = x.times(t);
		k += 5;
	}
	guard = ((Math.log(mathpow(2, k)) / Math.LN10) * 2 + 5) | 0;
	wpr += guard;
	denominator = pow2 = sum2 = new Ctor(1);
	Ctor.precision = wpr;
	for (;;) {
		pow2 = finalise(pow2.times(x), wpr, 1);
		denominator = denominator.times(++i);
		t = sum2.plus(divide(pow2, denominator, wpr, 1));
		if (digitsToString(t.d).slice(0, wpr) === digitsToString(sum2.d).slice(0, wpr)) {
			j = k;
			while (j--) sum2 = finalise(sum2.times(sum2), wpr, 1);
			if (sd == null) {
				if (rep < 3 && checkRoundingDigits(sum2.d, wpr - guard, rm, rep)) {
					Ctor.precision = wpr += 10;
					denominator = pow2 = t = new Ctor(1);
					i = 0;
					rep++;
				} else {
					return finalise(sum2, (Ctor.precision = pr), rm, (external = true));
				}
			} else {
				Ctor.precision = pr;
				return sum2;
			}
		}
		sum2 = t;
	}
});
/** @line 3302 */
(function ae(e, i) {
	var n,
		r,
		s,
		t,
		o,
		u,
		c,
		f = 0,
		l = 0,
		a = 0,
		h = e.constructor,
		g = h.rounding,
		v = h.precision;
	if (!e.d || !e.d[0] || e.e > 17)
		return new h(e.d ? (e.d[0] ? (e.s < 0 ? 0 : 1 / 0) : 1) : e.s ? (e.s < 0 ? 0 : e) : NaN);
	for (i == null ? ((m = !1), (c = v)) : (c = i), u = new h(0.03125); e.e > -2;)
		((e = e.times(u)), (a += 5));
	for (
		r = ((Math.log(C(2, a)) / Math.LN10) * 2 + 5) | 0,
			c += r,
			n = t = o = new h(1),
			h.precision = c;
		;
	) {
		if (
			((t = p(t.times(e), c, 1)),
			(n = n.times(++l)),
			(u = o.plus(k(t, n, c, 1))),
			S(u.d).slice(0, c) === S(o.d).slice(0, c))
		) {
			for (s = a; s--;) o = p(o.times(o), c, 1);
			if (i == null)
				if (f < 3 && J(o.d, c - r, g, f))
					((h.precision = c += 10), (n = t = u = new h(1)), (l = 0), f++);
				else return p(o, (h.precision = v), g, (m = !0));
			else return ((h.precision = v), o);
		}
		o = u;
	}
});
/** @line 3302 */
(function C(n, i) {
	var e,
		t,
		r,
		s,
		o,
		u,
		c,
		h = 0,
		l = 0,
		d = 0,
		a = n.constructor,
		g = a.rounding,
		p = a.precision;
	if (!n.d || !n.d[0] || n.e > 17)
		return new a(n.d ? (!n.d[0] ? 1 : n.s < 0 ? 0 : 1 / 0) : n.s ? (n.s < 0 ? 0 : n) : 0 / 0);
	for (null == i ? ((f = !1), (c = p)) : (c = i), u = new a(0.03125); n.e > -2;)
		((n = n.times(u)), (d += 5));
	for (
		c += t = ((Math.log(m(2, d)) / Math.LN10) * 2 + 5) | 0, e = s = o = new a(1), a.precision = c;
		;
	) {
		if (
			((s = Z(s.times(n), c, 1)),
			(e = e.times(++l)),
			q((u = o.plus(D(s, e, c, 1))).d).slice(0, c) === q(o.d).slice(0, c))
		) {
			for (r = d; r--;) o = Z(o.times(o), c, 1);
			if (null != i) return ((a.precision = p), o);
			if (!(h < 3 && F(o.d, c - t, g, h))) return Z(o, (a.precision = p), g, (f = !0));
			((a.precision = c += 10), (e = s = u = new a(1)), (l = 0), h++);
		}
		o = u;
	}
});
/** @line 3393 */
(function naturalLogarithm(y, sd) {
	var c,
		c0,
		denominator,
		e,
		numerator,
		rep,
		sum2,
		t,
		wpr,
		x1,
		x2,
		n = 1,
		guard = 10,
		x = y,
		xd = x.d,
		Ctor = x.constructor,
		rm = Ctor.rounding,
		pr = Ctor.precision;
	if (x.s < 0 || !xd || !xd[0] || (!x.e && xd[0] == 1 && xd.length == 1)) {
		return new Ctor(xd && !xd[0] ? -1 / 0 : x.s != 1 ? NaN : xd ? 0 : x);
	}
	if (sd == null) {
		external = false;
		wpr = pr;
	} else {
		wpr = sd;
	}
	Ctor.precision = wpr += guard;
	c = digitsToString(xd);
	c0 = c.charAt(0);
	if (Math.abs((e = x.e)) < 15e14) {
		while ((c0 < 7 && c0 != 1) || (c0 == 1 && c.charAt(1) > 3)) {
			x = x.times(y);
			c = digitsToString(x.d);
			c0 = c.charAt(0);
			n++;
		}
		e = x.e;
		if (c0 > 1) {
			x = new Ctor("0." + c);
			e++;
		} else {
			x = new Ctor(c0 + "." + c.slice(1));
		}
	} else {
		t = getLn10(Ctor, wpr + 2, pr).times(e + "");
		x = naturalLogarithm(new Ctor(c0 + "." + c.slice(1)), wpr - guard).plus(t);
		Ctor.precision = pr;
		return sd == null ? finalise(x, pr, rm, (external = true)) : x;
	}
	x1 = x;
	sum2 = numerator = x = divide(x.minus(1), x.plus(1), wpr, 1);
	x2 = finalise(x.times(x), wpr, 1);
	denominator = 3;
	for (;;) {
		numerator = finalise(numerator.times(x2), wpr, 1);
		t = sum2.plus(divide(numerator, new Ctor(denominator), wpr, 1));
		if (digitsToString(t.d).slice(0, wpr) === digitsToString(sum2.d).slice(0, wpr)) {
			sum2 = sum2.times(2);
			if (e !== 0) sum2 = sum2.plus(getLn10(Ctor, wpr + 2, pr).times(e + ""));
			sum2 = divide(sum2, new Ctor(n), wpr, 1);
			if (sd == null) {
				if (checkRoundingDigits(sum2.d, wpr - guard, rm, rep)) {
					Ctor.precision = wpr += guard;
					t = numerator = x = divide(x1.minus(1), x1.plus(1), wpr, 1);
					x2 = finalise(x.times(x), wpr, 1);
					denominator = rep = 1;
				} else {
					return finalise(sum2, (Ctor.precision = pr), rm, (external = true));
				}
			} else {
				Ctor.precision = pr;
				return sum2;
			}
		}
		sum2 = t;
		denominator += 2;
	}
});
/** @line 3393 */
(function B(e, i) {
	var n,
		r,
		s,
		t,
		o,
		u,
		c,
		f,
		l,
		a,
		h,
		g = 1,
		v = 10,
		N = e,
		F = N.d,
		q = N.constructor,
		I = q.rounding,
		E = q.precision;
	if (N.s < 0 || !F || !F[0] || (!N.e && F[0] == 1 && F.length == 1))
		return new q(F && !F[0] ? -1 / 0 : N.s != 1 ? NaN : F ? 0 : N);
	if (
		(i == null ? ((m = !1), (l = E)) : (l = i),
		(q.precision = l += v),
		(n = S(F)),
		(r = n.charAt(0)),
		Math.abs((t = N.e)) < 15e14)
	) {
		for (; (r < 7 && r != 1) || (r == 1 && n.charAt(1) > 3);)
			((N = N.times(e)), (n = S(N.d)), (r = n.charAt(0)), g++);
		((t = N.e), r > 1 ? ((N = new q("0." + n)), t++) : (N = new q(r + "." + n.slice(1))));
	} else
		return (
			(f = ie(q, l + 2, E).times(t + "")),
			(N = B(new q(r + "." + n.slice(1)), l - v).plus(f)),
			(q.precision = E),
			i == null ? p(N, E, I, (m = !0)) : N
		);
	for (a = N, c = o = N = k(N.minus(1), N.plus(1), l, 1), h = p(N.times(N), l, 1), s = 3; ;) {
		if (
			((o = p(o.times(h), l, 1)),
			(f = c.plus(k(o, new q(s), l, 1))),
			S(f.d).slice(0, l) === S(c.d).slice(0, l))
		)
			if (
				((c = c.times(2)),
				t !== 0 && (c = c.plus(ie(q, l + 2, E).times(t + ""))),
				(c = k(c, new q(g), l, 1)),
				i == null)
			)
				if (J(c.d, l - v, I, u))
					((q.precision = l += v),
						(f = o = N = k(a.minus(1), a.plus(1), l, 1)),
						(h = p(N.times(N), l, 1)),
						(s = u = 1));
				else return p(c, (q.precision = E), I, (m = !0));
			else return ((q.precision = E), c);
		((c = f), (s += 2));
	}
});
/** @line 3393 */
(function H(n, i) {
	var e,
		t,
		r,
		s,
		o,
		u,
		c,
		h,
		l,
		d,
		a,
		g = 1,
		p = n,
		w = p.d,
		m = p.constructor,
		v = m.rounding,
		b = m.precision;
	if (p.s < 0 || !w || !w[0] || (!p.e && 1 == w[0] && 1 == w.length))
		return new m(w && !w[0] ? -1 / 0 : 1 != p.s ? 0 / 0 : w ? 0 : p);
	if (
		(null == i ? ((f = !1), (l = b)) : (l = i),
		(m.precision = l += 10),
		(t = (e = q(w)).charAt(0)),
		!(15e14 > Math.abs((s = p.e))))
	)
		return (
			(h = T(m, l + 2, b).times(s + "")),
			(p = H(new m(t + "." + e.slice(1)), l - 10).plus(h)),
			(m.precision = b),
			null == i ? Z(p, b, v, (f = !0)) : p
		);
	for (; (t < 7 && 1 != t) || (1 == t && e.charAt(1) > 3);)
		((t = (e = q((p = p.times(n)).d)).charAt(0)), g++);
	for (
		s = p.e,
			t > 1 ? ((p = new m("0." + e)), s++) : (p = new m(t + "." + e.slice(1))),
			d = p,
			c = o = p = D(p.minus(1), p.plus(1), l, 1),
			a = Z(p.times(p), l, 1),
			r = 3;
		;
	) {
		if (
			((o = Z(o.times(a), l, 1)),
			q((h = c.plus(D(o, new m(r), l, 1))).d).slice(0, l) === q(c.d).slice(0, l))
		) {
			if (
				((c = c.times(2)),
				0 !== s && (c = c.plus(T(m, l + 2, b).times(s + ""))),
				(c = D(c, new m(g), l, 1)),
				null != i)
			)
				return ((m.precision = b), c);
			if (!F(c.d, l - 10, v, u)) return Z(c, (m.precision = b), v, (f = !0));
			((m.precision = l += 10),
				(h = o = p = D(d.minus(1), d.plus(1), l, 1)),
				(a = Z(p.times(p), l, 1)),
				(r = u = 1));
		}
		((c = h), (r += 2));
	}
});
/** @line 3518 */
(function parseDecimal(x, str) {
	var e, i, len;
	if ((e = str.indexOf(".")) > -1) str = str.replace(".", "");
	if ((i = str.search(/e/i)) > 0) {
		if (e < 0) e = i;
		e += +str.slice(i + 1);
		str = str.substring(0, i);
	} else if (e < 0) {
		e = str.length;
	}
	for (i = 0; str.charCodeAt(i) === 48; i++);
	for (len = str.length; str.charCodeAt(len - 1) === 48; --len);
	str = str.slice(i, len);
	if (str) {
		len -= i;
		x.e = e = e - i - 1;
		x.d = [];
		i = (e + 1) % LOG_BASE;
		if (e < 0) i += LOG_BASE;
		if (i < len) {
			if (i) x.d.push(+str.slice(0, i));
			for (len -= LOG_BASE; i < len;) x.d.push(+str.slice(i, (i += LOG_BASE)));
			str = str.slice(i);
			i = LOG_BASE - str.length;
		} else {
			i -= len;
		}
		for (; i--;) str += "0";
		x.d.push(+str);
		if (external) {
			if (x.e > x.constructor.maxE) {
				x.d = null;
				x.e = NaN;
			} else if (x.e < x.constructor.minE) {
				x.e = 0;
				x.d = [0];
			}
		}
	} else {
		x.e = 0;
		x.d = [0];
	}
	return x;
});
/** @line 3518 */
(function x(e, i) {
	var n, r, s;
	for (
		(n = i.indexOf(".")) > -1 && (i = i.replace(".", "")),
			(r = i.search(/e/i)) > 0
				? (n < 0 && (n = r), (n += +i.slice(r + 1)), (i = i.substring(0, r)))
				: n < 0 && (n = i.length),
			r = 0;
		i.charCodeAt(r) === 48;
		r++
	);
	for (s = i.length; i.charCodeAt(s - 1) === 48; --s);
	if (((i = i.slice(r, s)), i)) {
		if (
			((s -= r), (e.e = n = n - r - 1), (e.d = []), (r = (n + 1) % w), n < 0 && (r += w), r < s)
		) {
			for (r && e.d.push(+i.slice(0, r)), s -= w; r < s;) e.d.push(+i.slice(r, (r += w)));
			((i = i.slice(r)), (r = w - i.length));
		} else r -= s;
		for (; r--;) i += "0";
		(e.d.push(+i),
			m &&
				(e.e > e.constructor.maxE
					? ((e.d = null), (e.e = NaN))
					: e.e < e.constructor.minE && ((e.e = 0), (e.d = [0]))));
	} else ((e.e = 0), (e.d = [0]));
	return e;
});
/** @line 3518 */
(function V(n, i) {
	var e, t, r;
	for (
		(e = i.indexOf(".")) > -1 && (i = i.replace(".", "")),
			(t = i.search(/e/i)) > 0
				? (e < 0 && (e = t), (e += +i.slice(t + 1)), (i = i.substring(0, t)))
				: e < 0 && (e = i.length),
			t = 0;
		48 === i.charCodeAt(t);
		t++
	);
	for (r = i.length; 48 === i.charCodeAt(r - 1); --r);
	if ((i = i.slice(t, r))) {
		if (
			((r -= t), (n.e = e = e - t - 1), (n.d = []), (t = (e + 1) % 7), e < 0 && (t += 7), t < r)
		) {
			for (t && n.d.push(+i.slice(0, t)), r -= 7; t < r;) n.d.push(+i.slice(t, (t += 7)));
			t = 7 - (i = i.slice(t)).length;
		} else t -= r;
		for (; t--;) i += "0";
		(n.d.push(+i),
			f &&
				(n.e > n.constructor.maxE
					? ((n.d = null), (n.e = 0 / 0))
					: n.e < n.constructor.minE && ((n.e = 0), (n.d = [0]))));
	} else ((n.e = 0), (n.d = [0]));
	return n;
});
/** @line 3601 */
(function parseOther(x, str) {
	var base, Ctor, divisor, i, isFloat, len, p, xd, xe;
	if (str.indexOf("_") > -1) {
		str = str.replace(/(\d)_(?=\d)/g, "$1");
		if (isDecimal.test(str)) return parseDecimal(x, str);
	} else if (str === "Infinity" || str === "NaN") {
		if (!+str) x.s = NaN;
		x.e = NaN;
		x.d = null;
		return x;
	}
	if (isHex.test(str)) {
		base = 16;
		str = str.toLowerCase();
	} else if (isBinary.test(str)) {
		base = 2;
	} else if (isOctal.test(str)) {
		base = 8;
	} else {
		throw Error(invalidArgument + str);
	}
	i = str.search(/p/i);
	if (i > 0) {
		p = +str.slice(i + 1);
		str = str.substring(2, i);
	} else {
		str = str.slice(2);
	}
	i = str.indexOf(".");
	isFloat = i >= 0;
	Ctor = x.constructor;
	if (isFloat) {
		str = str.replace(".", "");
		len = str.length;
		i = len - i;
		divisor = intPow(Ctor, new Ctor(base), i, i * 2);
	}
	xd = convertBase(str, base, BASE);
	xe = xd.length - 1;
	for (i = xe; xd[i] === 0; --i) xd.pop();
	if (i < 0) return new Ctor(x.s * 0);
	x.e = getBase10Exponent(xd, xe);
	x.d = xd;
	external = false;
	if (isFloat) x = divide(x, divisor, len * 4);
	if (p) x = x.times(Math.abs(p) < 54 ? mathpow(2, p) : Decimal.pow(2, p));
	external = true;
	return x;
});
/** @line 3601 */
(function Ze(e, i) {
	var n, r, s, t, o, u, c, f, l;
	if (i.indexOf("_") > -1) {
		if (((i = i.replace(/(\d)_(?=\d)/g, "$1")), ke.test(i))) return x(e, i);
	} else if (i === "Infinity" || i === "NaN")
		return (+i || (e.s = NaN), (e.e = NaN), (e.d = null), e);
	if (Ie.test(i)) ((n = 16), (i = i.toLowerCase()));
	else if (Oe.test(i)) n = 2;
	else if (De.test(i)) n = 8;
	else throw Error(H + i);
	for (
		t = i.search(/p/i),
			t > 0 ? ((c = +i.slice(t + 1)), (i = i.substring(2, t))) : (i = i.slice(2)),
			t = i.indexOf("."),
			o = t >= 0,
			r = e.constructor,
			o && ((i = i.replace(".", "")), (u = i.length), (t = u - t), (s = qe(r, new r(n), t, t * 2))),
			f = z(i, n, T),
			l = f.length - 1,
			t = l;
		f[t] === 0;
		--t
	)
		f.pop();
	return t < 0
		? new r(e.s * 0)
		: ((e.e = re(f, l)),
			(e.d = f),
			(m = !1),
			o && (e = k(e, s, u * 4)),
			c && (e = e.times(Math.abs(c) < 54 ? C(2, c) : W.pow(2, c))),
			(m = !0),
			e);
});
/** @line 3681 */
(function sine(Ctor, x) {
	var k,
		len = x.d.length;
	if (len < 3) {
		return x.isZero() ? x : taylorSeries(Ctor, 2, x, x);
	}
	k = 1.4 * Math.sqrt(len);
	k = k > 16 ? 16 : k | 0;
	x = x.times(1 / tinyPow(5, k));
	x = taylorSeries(Ctor, 2, x, x);
	var sin2_x,
		d5 = new Ctor(5),
		d16 = new Ctor(16),
		d20 = new Ctor(20);
	for (; k--;) {
		sin2_x = x.times(x);
		x = x.times(d5.plus(sin2_x.times(d16.times(sin2_x).minus(d20))));
	}
	return x;
});
/** @line 3681 */
(function Ue(e, i) {
	var n,
		r = i.d.length;
	if (r < 3) return i.isZero() ? i : G(e, 2, i, i);
	((n = 1.4 * Math.sqrt(r)),
		(n = n > 16 ? 16 : n | 0),
		(i = i.times(1 / te(5, n))),
		(i = G(e, 2, i, i)));
	for (var s, t = new e(5), o = new e(16), u = new e(20); n--;)
		((s = i.times(i)), (i = i.times(t.plus(s.times(o.times(s).minus(u))))));
	return i;
});
/** @line 3715 */
(function taylorSeries(Ctor, n, x, y, isHyperbolic) {
	var j,
		t,
		u,
		x2,
		i = 1,
		pr = Ctor.precision,
		k = Math.ceil(pr / LOG_BASE);
	external = false;
	x2 = x.times(x);
	u = new Ctor(y);
	for (;;) {
		t = divide(u.times(x2), new Ctor(n++ * n++), pr, 1);
		u = isHyperbolic ? y.plus(t) : y.minus(t);
		y = divide(t.times(x2), new Ctor(n++ * n++), pr, 1);
		t = u.plus(y);
		if (t.d[k] !== void 0) {
			for (j = k; t.d[j] === u.d[j] && j--;);
			if (j == -1) break;
		}
		j = u;
		u = y;
		y = t;
		t = j;
		i++;
	}
	external = true;
	t.d.length = k + 1;
	return t;
});
/** @line 3715 */
(function G(e, i, n, r, s) {
	var t,
		o,
		u,
		c,
		f = 1,
		l = e.precision,
		a = Math.ceil(l / w);
	for (m = !1, c = n.times(n), u = new e(r); ;) {
		if (
			((o = k(u.times(c), new e(i++ * i++), l, 1)),
			(u = s ? r.plus(o) : r.minus(o)),
			(r = k(o.times(c), new e(i++ * i++), l, 1)),
			(o = u.plus(r)),
			o.d[a] !== void 0)
		) {
			for (t = a; o.d[t] === u.d[t] && t--;);
			if (t == -1) break;
		}
		((t = u), (u = r), (r = o), (o = t), f++);
	}
	return ((m = !0), (o.d.length = a + 1), o);
});
/** @line 3715 */
(function j(n, i, e, t, r) {
	var s,
		o,
		u,
		c,
		h = n.precision,
		l = Math.ceil(h / 7);
	for (f = !1, c = e.times(e), u = new n(t); ;) {
		if (
			((o = D(u.times(c), new n(i++ * i++), h, 1)),
			(u = r ? t.plus(o) : t.minus(o)),
			(t = D(o.times(c), new n(i++ * i++), h, 1)),
			void 0 !== (o = u.plus(t)).d[l])
		) {
			for (s = l; o.d[s] === u.d[s] && s--;);
			if (-1 == s) break;
		}
		((s = u), (u = t), (t = o), (o = s));
	}
	return ((f = !0), (o.d.length = l + 1), o);
});
/** @line 3759 */
(function toLessThanHalfPi(Ctor, x) {
	var t,
		isNeg = x.s < 0,
		pi = getPi(Ctor, Ctor.precision, 1),
		halfPi = pi.times(0.5);
	x = x.abs();
	if (x.lte(halfPi)) {
		quadrant = isNeg ? 4 : 1;
		return x;
	}
	t = x.divToInt(pi);
	if (t.isZero()) {
		quadrant = isNeg ? 3 : 2;
	} else {
		x = x.minus(t.times(pi));
		if (x.lte(halfPi)) {
			quadrant = isOdd(t) ? (isNeg ? 2 : 3) : isNeg ? 4 : 1;
			return x;
		}
		quadrant = isOdd(t) ? (isNeg ? 1 : 4) : isNeg ? 3 : 2;
	}
	return x.minus(pi).abs();
});
/** @line 3759 */
(function Pe(e, i) {
	var n,
		r = i.s < 0,
		s = _(e, e.precision, 1),
		t = s.times(0.5);
	if (((i = i.abs()), i.lte(t))) return ((U = r ? 4 : 1), i);
	if (((n = i.divToInt(s)), n.isZero())) U = r ? 3 : 2;
	else {
		if (((i = i.minus(n.times(s))), i.lte(t))) return ((U = pe(n) ? (r ? 2 : 3) : r ? 4 : 1), i);
		U = pe(n) ? (r ? 1 : 4) : r ? 3 : 2;
	}
	return i.minus(s).abs();
});
/** @line 3759 */
(function W(n, e) {
	var t,
		r = e.s < 0,
		s = R(n, n.precision, 1),
		o = s.times(0.5);
	if ((e = e.abs()).lte(o)) return ((i = r ? 4 : 1), e);
	if ((t = e.divToInt(s)).isZero()) i = r ? 3 : 2;
	else {
		if ((e = e.minus(t.times(s))).lte(o)) return ((i = k(t) ? (r ? 2 : 3) : r ? 4 : 1), e);
		i = k(t) ? (r ? 1 : 4) : r ? 3 : 2;
	}
	return e.minus(s).abs();
});
/** @line 3797 */
(function toStringBinary(x, baseOut, sd, rm) {
	var base,
		e,
		i,
		k,
		len,
		roundUp,
		str,
		xd,
		y,
		Ctor = x.constructor,
		isExp = sd !== void 0;
	if (isExp) {
		checkInt32(sd, 1, MAX_DIGITS);
		if (rm === void 0) rm = Ctor.rounding;
		else checkInt32(rm, 0, 8);
	} else {
		sd = Ctor.precision;
		rm = Ctor.rounding;
	}
	if (!x.isFinite()) {
		str = nonFiniteToString(x);
	} else {
		str = finiteToString(x);
		i = str.indexOf(".");
		if (isExp) {
			base = 2;
			if (baseOut == 16) {
				sd = sd * 4 - 3;
			} else if (baseOut == 8) {
				sd = sd * 3 - 2;
			}
		} else {
			base = baseOut;
		}
		if (i >= 0) {
			str = str.replace(".", "");
			y = new Ctor(1);
			y.e = str.length - i;
			y.d = convertBase(finiteToString(y), 10, base);
			y.e = y.d.length;
		}
		xd = convertBase(str, 10, base);
		e = len = xd.length;
		for (; xd[--len] == 0;) xd.pop();
		if (!xd[0]) {
			str = isExp ? "0p+0" : "0";
		} else {
			if (i < 0) {
				e--;
			} else {
				x = new Ctor(x);
				x.d = xd;
				x.e = e;
				x = divide(x, y, sd, rm, 0, base);
				xd = x.d;
				e = x.e;
				roundUp = inexact;
			}
			i = xd[sd];
			k = base / 2;
			roundUp = roundUp || xd[sd + 1] !== void 0;
			roundUp =
				rm < 4
					? (i !== void 0 || roundUp) && (rm === 0 || rm === (x.s < 0 ? 3 : 2))
					: i > k ||
						(i === k &&
							(rm === 4 || roundUp || (rm === 6 && xd[sd - 1] & 1) || rm === (x.s < 0 ? 8 : 7)));
			xd.length = sd;
			if (roundUp) {
				for (; ++xd[--sd] > base - 1;) {
					xd[sd] = 0;
					if (!sd) {
						++e;
						xd.unshift(1);
					}
				}
			}
			for (len = xd.length; !xd[len - 1]; --len);
			for (i = 0, str = ""; i < len; i++) str += NUMERALS.charAt(xd[i]);
			if (isExp) {
				if (len > 1) {
					if (baseOut == 16 || baseOut == 8) {
						i = baseOut == 16 ? 4 : 3;
						for (--len; len % i; len++) str += "0";
						xd = convertBase(str, base, baseOut);
						for (len = xd.length; !xd[len - 1]; --len);
						for (i = 1, str = "1."; i < len; i++) str += NUMERALS.charAt(xd[i]);
					} else {
						str = str.charAt(0) + "." + str.slice(1);
					}
				}
				str = str + (e < 0 ? "p" : "p+") + e;
			} else if (e < 0) {
				for (; ++e;) str = "0" + str;
				str = "0." + str;
			} else {
				if (++e > len) for (e -= len; e--;) str += "0";
				else if (e < len) str = str.slice(0, e) + "." + str.slice(e);
			}
		}
		str = (baseOut == 16 ? "0x" : baseOut == 2 ? "0b" : baseOut == 8 ? "0o" : "") + str;
	}
	return x.s < 0 ? "-" + str : str;
});
/** @line 3797 */
(function he(e, i, n, r) {
	var s,
		t,
		o,
		u,
		c,
		f,
		l,
		a,
		h,
		g = e.constructor,
		v = n !== void 0;
	if (
		(v
			? (O(n, 1, V), r === void 0 ? (r = g.rounding) : O(r, 0, 8))
			: ((n = g.precision), (r = g.rounding)),
		!e.isFinite())
	)
		l = Se(e);
	else {
		for (
			l = R(e),
				o = l.indexOf("."),
				v ? ((s = 2), i == 16 ? (n = n * 4 - 3) : i == 8 && (n = n * 3 - 2)) : (s = i),
				o >= 0 &&
					((l = l.replace(".", "")),
					(h = new g(1)),
					(h.e = l.length - o),
					(h.d = z(R(h), 10, s)),
					(h.e = h.d.length)),
				a = z(l, 10, s),
				t = c = a.length;
			a[--c] == 0;
		)
			a.pop();
		if (!a[0]) l = v ? "0p+0" : "0";
		else {
			if (
				(o < 0
					? t--
					: ((e = new g(e)),
						(e.d = a),
						(e.e = t),
						(e = k(e, h, n, r, 0, s)),
						(a = e.d),
						(t = e.e),
						(f = me)),
				(o = a[n]),
				(u = s / 2),
				(f = f || a[n + 1] !== void 0),
				(f =
					r < 4
						? (o !== void 0 || f) && (r === 0 || r === (e.s < 0 ? 3 : 2))
						: o > u ||
							(o === u && (r === 4 || f || (r === 6 && a[n - 1] & 1) || r === (e.s < 0 ? 8 : 7)))),
				(a.length = n),
				f)
			)
				for (; ++a[--n] > s - 1;) ((a[n] = 0), n || (++t, a.unshift(1)));
			for (c = a.length; !a[c - 1]; --c);
			for (o = 0, l = ""; o < c; o++) l += fe.charAt(a[o]);
			if (v) {
				if (c > 1)
					if (i == 16 || i == 8) {
						for (o = i == 16 ? 4 : 3, --c; c % o; c++) l += "0";
						for (a = z(l, s, i), c = a.length; !a[c - 1]; --c);
						for (o = 1, l = "1."; o < c; o++) l += fe.charAt(a[o]);
					} else l = l.charAt(0) + "." + l.slice(1);
				l = l + (t < 0 ? "p" : "p+") + t;
			} else if (t < 0) {
				for (; ++t;) l = "0" + l;
				l = "0." + l;
			} else if (++t > c) for (t -= c; t--;) l += "0";
			else t < c && (l = l.slice(0, t) + "." + l.slice(t));
		}
		l = (i == 16 ? "0x" : i == 2 ? "0b" : i == 8 ? "0o" : "") + l;
	}
	return e.s < 0 ? "-" + l : l;
});
/** @line 3797 */
(function J(i, e, t, r) {
	var s,
		u,
		c,
		h,
		f,
		l,
		d,
		a,
		g,
		p = i.constructor,
		w = void 0 !== t;
	if (
		(w
			? (O(t, 1, 1e9), void 0 === r ? (r = p.rounding) : O(r, 0, 8))
			: ((t = p.precision), (r = p.rounding)),
		i.isFinite())
	) {
		for (
			c = (d = S(i)).indexOf("."),
				w ? ((s = 2), 16 == e ? (t = 4 * t - 3) : 8 == e && (t = 3 * t - 2)) : (s = e),
				c >= 0 &&
					((d = d.replace(".", "")),
					((g = new p(1)).e = d.length - c),
					(g.d = A(S(g), 10, s)),
					(g.e = g.d.length)),
				u = f = (a = A(d, 10, s)).length;
			0 == a[--f];
		)
			a.pop();
		if (a[0]) {
			if (
				(c < 0
					? u--
					: (((i = new p(i)).d = a),
						(i.e = u),
						(a = (i = D(i, g, t, r, 0, s)).d),
						(u = i.e),
						(l = n)),
				(c = a[t]),
				(h = s / 2),
				(l = l || void 0 !== a[t + 1]),
				(l =
					r < 4
						? (void 0 !== c || l) && (0 === r || r === (i.s < 0 ? 3 : 2))
						: c > h ||
							(c === h && (4 === r || l || (6 === r && 1 & a[t - 1]) || r === (i.s < 0 ? 8 : 7)))),
				(a.length = t),
				l)
			)
				for (; ++a[--t] > s - 1;) ((a[t] = 0), t || (++u, a.unshift(1)));
			for (f = a.length; !a[f - 1]; --f);
			for (c = 0, d = ""; c < f; c++) d += o.charAt(a[c]);
			if (w) {
				if (f > 1)
					if (16 == e || 8 == e) {
						for (c = 16 == e ? 4 : 3, --f; f % c; f++) d += "0";
						for (f = (a = A(d, s, e)).length; !a[f - 1]; --f);
						for (c = 1, d = "1."; c < f; c++) d += o.charAt(a[c]);
					} else d = d.charAt(0) + "." + d.slice(1);
				d = d + (u < 0 ? "p" : "p+") + u;
			} else if (u < 0) {
				for (; ++u;) d = "0" + d;
				d = "0." + d;
			} else if (++u > f) for (u -= f; u--;) d += "0";
			else u < f && (d = d.slice(0, u) + "." + d.slice(u));
		} else d = w ? "0p+0" : "0";
		d = (16 == e ? "0x" : 2 == e ? "0b" : 8 == e ? "0o" : "") + d;
	} else d = B(i);
	return i.s < 0 ? "-" + d : d;
});
/** @line 4106 */
(function atan2(y, x) {
	y = new this(y);
	x = new this(x);
	var r,
		pr = this.precision,
		rm = this.rounding,
		wpr = pr + 4;
	if (!y.s || !x.s) {
		r = new this(NaN);
	} else if (!y.d && !x.d) {
		r = getPi(this, wpr, 1).times(x.s > 0 ? 0.25 : 0.75);
		r.s = y.s;
	} else if (!x.d || y.isZero()) {
		r = x.s < 0 ? getPi(this, pr, rm) : new this(0);
		r.s = y.s;
	} else if (!y.d || x.isZero()) {
		r = getPi(this, wpr, 1).times(0.5);
		r.s = y.s;
	} else if (x.s < 0) {
		this.precision = wpr;
		this.rounding = 1;
		r = this.atan(divide(y, x, wpr, 1));
		x = getPi(this, wpr, 1);
		this.precision = pr;
		this.rounding = rm;
		r = y.s < 0 ? r.minus(x) : r.plus(x);
	} else {
		r = this.atan(divide(y, x, wpr, 1));
	}
	return r;
});
/** @line 4106 */
(function Je(e, i) {
	((e = new this(e)), (i = new this(i)));
	var n,
		r = this.precision,
		s = this.rounding,
		t = r + 4;
	return (
		!e.s || !i.s
			? (n = new this(NaN))
			: !e.d && !i.d
				? ((n = _(this, t, 1).times(i.s > 0 ? 0.25 : 0.75)), (n.s = e.s))
				: !i.d || e.isZero()
					? ((n = i.s < 0 ? _(this, r, s) : new this(0)), (n.s = e.s))
					: !e.d || i.isZero()
						? ((n = _(this, t, 1).times(0.5)), (n.s = e.s))
						: i.s < 0
							? ((this.precision = t),
								(this.rounding = 1),
								(n = this.atan(k(e, i, t, 1))),
								(i = _(this, t, 1)),
								(this.precision = r),
								(this.rounding = s),
								(n = e.s < 0 ? n.minus(i) : n.plus(i)))
							: (n = this.atan(k(e, i, t, 1))),
		n
	);
});
/** @line 4106 */
(function nt(n, i) {
	((n = new this(n)), (i = new this(i)));
	var e,
		t = this.precision,
		r = this.rounding,
		s = t + 4;
	return (
		n.s && i.s
			? n.d || i.d
				? !i.d || n.isZero()
					? ((e = i.s < 0 ? R(this, t, r) : new this(0)).s = n.s)
					: !n.d || i.isZero()
						? ((e = R(this, s, 1).times(0.5)).s = n.s)
						: i.s < 0
							? ((this.precision = s),
								(this.rounding = 1),
								(e = this.atan(D(n, i, s, 1))),
								(i = R(this, s, 1)),
								(this.precision = t),
								(this.rounding = r),
								(e = n.s < 0 ? e.minus(i) : e.plus(i)))
							: (e = this.atan(D(n, i, s, 1)))
				: ((e = R(this, s, 1).times(i.s > 0 ? 0.25 : 0.75)).s = n.s)
			: (e = new this(0 / 0)),
		e
	);
});
/** @line 4204 */
(function config(obj) {
	if (!obj || typeof obj !== "object") throw Error(decimalError + "Object expected");
	var i,
		p,
		v,
		useDefaults = obj.defaults === true,
		ps = [
			"precision",
			1,
			MAX_DIGITS,
			"rounding",
			0,
			8,
			"toExpNeg",
			-EXP_LIMIT,
			0,
			"toExpPos",
			0,
			EXP_LIMIT,
			"maxE",
			0,
			EXP_LIMIT,
			"minE",
			-EXP_LIMIT,
			0,
			"modulo",
			0,
			9,
		];
	for (i = 0; i < ps.length; i += 3) {
		if (((p = ps[i]), useDefaults)) this[p] = DEFAULTS[p];
		if ((v = obj[p]) !== void 0) {
			if (mathfloor(v) === v && v >= ps[i + 1] && v <= ps[i + 2]) this[p] = v;
			else throw Error(invalidArgument + p + ": " + v);
		}
	}
	if (((p = "crypto"), useDefaults)) this[p] = DEFAULTS[p];
	if ((v = obj[p]) !== void 0) {
		if (v === true || v === false || v === 0 || v === 1) {
			if (v) {
				if (
					typeof crypto != "undefined" &&
					crypto &&
					(crypto.getRandomValues || crypto.randomBytes)
				) {
					this[p] = true;
				} else {
					throw Error(cryptoUnavailable);
				}
			} else {
				this[p] = false;
			}
		} else {
			throw Error(invalidArgument + p + ": " + v);
		}
	}
	return this;
});
/** @line 4204 */
(function je(e) {
	if (!e || typeof e != "object") throw Error(ne + "Object expected");
	var i,
		n,
		r,
		s = e.defaults === !0,
		t = [
			"precision",
			1,
			V,
			"rounding",
			0,
			8,
			"toExpNeg",
			-$,
			0,
			"toExpPos",
			0,
			$,
			"maxE",
			0,
			$,
			"minE",
			-$,
			0,
			"modulo",
			0,
			9,
		];
	for (i = 0; i < t.length; i += 3)
		if (((n = t[i]), s && (this[n] = ce[n]), (r = e[n]) !== void 0))
			if (L(r) === r && r >= t[i + 1] && r <= t[i + 2]) this[n] = r;
			else throw Error(H + n + ": " + r);
	if (((n = "crypto"), s && (this[n] = ce[n]), (r = e[n]) !== void 0))
		if (r === !0 || r === !1 || r === 0 || r === 1)
			if (r)
				if (typeof crypto < "u" && crypto && (crypto.getRandomValues || crypto.randomBytes))
					this[n] = !0;
				else throw Error(ve);
			else this[n] = !1;
		else throw Error(H + n + ": " + r);
	return this;
});
/** @line 4204 */
(function nu(n) {
	if (!n || "object" != typeof n) throw Error(l + "Object expected");
	var i,
		e,
		t,
		r = !0 === n.defaults,
		s = [
			"precision",
			1,
			1e9,
			"rounding",
			0,
			8,
			"toExpNeg",
			-9e15,
			0,
			"toExpPos",
			0,
			9e15,
			"maxE",
			0,
			9e15,
			"minE",
			-9e15,
			0,
			"modulo",
			0,
			9,
		];
	for (i = 0; i < s.length; i += 3)
		if (((e = s[i]), r && (this[e] = h[e]), void 0 !== (t = n[e])))
			if (w(t) === t && t >= s[i + 1] && t <= s[i + 2]) this[e] = t;
			else throw Error(d + e + ": " + t);
	if (((e = "crypto"), r && (this[e] = h[e]), void 0 !== (t = n[e])))
		if (!0 === t || !1 === t || 0 === t || 1 === t)
			if (t)
				if ("u" > typeof crypto && crypto && (crypto.getRandomValues || crypto.randomBytes))
					this[e] = !0;
				else throw Error(g);
			else this[e] = !1;
		else throw Error(d + e + ": " + t);
	return this;
});
/** @line 4277 */
(function clone(obj) {
	var i, p, ps;
	function Decimal2(v) {
		var e,
			i2,
			t,
			x = this;
		if (!(x instanceof Decimal2)) return new Decimal2(v);
		x.constructor = Decimal2;
		if (isDecimalInstance(v)) {
			x.s = v.s;
			if (external) {
				if (!v.d || v.e > Decimal2.maxE) {
					x.e = NaN;
					x.d = null;
				} else if (v.e < Decimal2.minE) {
					x.e = 0;
					x.d = [0];
				} else {
					x.e = v.e;
					x.d = v.d.slice();
				}
			} else {
				x.e = v.e;
				x.d = v.d ? v.d.slice() : v.d;
			}
			return;
		}
		t = typeof v;
		if (t === "number") {
			if (v === 0) {
				x.s = 1 / v < 0 ? -1 : 1;
				x.e = 0;
				x.d = [0];
				return;
			}
			if (v < 0) {
				v = -v;
				x.s = -1;
			} else {
				x.s = 1;
			}
			if (v === ~~v && v < 1e7) {
				for (e = 0, i2 = v; i2 >= 10; i2 /= 10) e++;
				if (external) {
					if (e > Decimal2.maxE) {
						x.e = NaN;
						x.d = null;
					} else if (e < Decimal2.minE) {
						x.e = 0;
						x.d = [0];
					} else {
						x.e = e;
						x.d = [v];
					}
				} else {
					x.e = e;
					x.d = [v];
				}
				return;
			}
			if (v * 0 !== 0) {
				if (!v) x.s = NaN;
				x.e = NaN;
				x.d = null;
				return;
			}
			return parseDecimal(x, v.toString());
		}
		if (t === "string") {
			if ((i2 = v.charCodeAt(0)) === 45) {
				v = v.slice(1);
				x.s = -1;
			} else {
				if (i2 === 43) v = v.slice(1);
				x.s = 1;
			}
			return isDecimal.test(v) ? parseDecimal(x, v) : parseOther(x, v);
		}
		if (t === "bigint") {
			if (v < 0) {
				v = -v;
				x.s = -1;
			} else {
				x.s = 1;
			}
			return parseDecimal(x, v.toString());
		}
		throw Error(invalidArgument + v);
	}
	Decimal2.prototype = P;
	Decimal2.ROUND_UP = 0;
	Decimal2.ROUND_DOWN = 1;
	Decimal2.ROUND_CEIL = 2;
	Decimal2.ROUND_FLOOR = 3;
	Decimal2.ROUND_HALF_UP = 4;
	Decimal2.ROUND_HALF_DOWN = 5;
	Decimal2.ROUND_HALF_EVEN = 6;
	Decimal2.ROUND_HALF_CEIL = 7;
	Decimal2.ROUND_HALF_FLOOR = 8;
	Decimal2.EUCLID = 9;
	Decimal2.config = Decimal2.set = config;
	Decimal2.clone = clone;
	Decimal2.isDecimal = isDecimalInstance;
	Decimal2.abs = abs;
	Decimal2.acos = acos;
	Decimal2.acosh = acosh;
	Decimal2.add = add;
	Decimal2.asin = asin;
	Decimal2.asinh = asinh;
	Decimal2.atan = atan;
	Decimal2.atanh = atanh;
	Decimal2.atan2 = atan2;
	Decimal2.cbrt = cbrt;
	Decimal2.ceil = ceil;
	Decimal2.clamp = clamp;
	Decimal2.cos = cos;
	Decimal2.cosh = cosh;
	Decimal2.div = div;
	Decimal2.exp = exp;
	Decimal2.floor = floor;
	Decimal2.hypot = hypot;
	Decimal2.ln = ln;
	Decimal2.log = log;
	Decimal2.log10 = log10;
	Decimal2.log2 = log2;
	Decimal2.max = max;
	Decimal2.min = min;
	Decimal2.mod = mod;
	Decimal2.mul = mul;
	Decimal2.pow = pow;
	Decimal2.random = random;
	Decimal2.round = round;
	Decimal2.sign = sign;
	Decimal2.sin = sin;
	Decimal2.sinh = sinh;
	Decimal2.sqrt = sqrt;
	Decimal2.sub = sub;
	Decimal2.sum = sum;
	Decimal2.tan = tan;
	Decimal2.tanh = tanh;
	Decimal2.trunc = trunc;
	if (obj === void 0) obj = {};
	if (obj) {
		if (obj.defaults !== true) {
			ps = ["precision", "rounding", "toExpNeg", "toExpPos", "maxE", "minE", "modulo", "crypto"];
			for (i = 0; i < ps.length;) if (!obj.hasOwnProperty((p = ps[i++]))) obj[p] = this[p];
		}
	}
	Decimal2.config(obj);
	return Decimal2;
});
/** @line 4277 */
(function Ae(e) {
	var i, n, r;
	function s(t) {
		var o,
			u,
			c,
			f = this;
		if (!(f instanceof s)) return new s(t);
		if (((f.constructor = s), we(t))) {
			((f.s = t.s),
				m
					? !t.d || t.e > s.maxE
						? ((f.e = NaN), (f.d = null))
						: t.e < s.minE
							? ((f.e = 0), (f.d = [0]))
							: ((f.e = t.e), (f.d = t.d.slice()))
					: ((f.e = t.e), (f.d = t.d ? t.d.slice() : t.d)));
			return;
		}
		if (((c = typeof t), c === "number")) {
			if (t === 0) {
				((f.s = 1 / t < 0 ? -1 : 1), (f.e = 0), (f.d = [0]));
				return;
			}
			if ((t < 0 ? ((t = -t), (f.s = -1)) : (f.s = 1), t === ~~t && t < 1e7)) {
				for (o = 0, u = t; u >= 10; u /= 10) o++;
				m
					? o > s.maxE
						? ((f.e = NaN), (f.d = null))
						: o < s.minE
							? ((f.e = 0), (f.d = [0]))
							: ((f.e = o), (f.d = [t]))
					: ((f.e = o), (f.d = [t]));
				return;
			}
			if (t * 0 !== 0) {
				(t || (f.s = NaN), (f.e = NaN), (f.d = null));
				return;
			}
			return x(f, t.toString());
		}
		if (c === "string")
			return (
				(u = t.charCodeAt(0)) === 45
					? ((t = t.slice(1)), (f.s = -1))
					: (u === 43 && (t = t.slice(1)), (f.s = 1)),
				ke.test(t) ? x(f, t) : Ze(f, t)
			);
		if (c === "bigint") return (t < 0 ? ((t = -t), (f.s = -1)) : (f.s = 1), x(f, t.toString()));
		throw Error(H + t);
	}
	if (
		((s.prototype = d),
		(s.ROUND_UP = 0),
		(s.ROUND_DOWN = 1),
		(s.ROUND_CEIL = 2),
		(s.ROUND_FLOOR = 3),
		(s.ROUND_HALF_UP = 4),
		(s.ROUND_HALF_DOWN = 5),
		(s.ROUND_HALF_EVEN = 6),
		(s.ROUND_HALF_CEIL = 7),
		(s.ROUND_HALF_FLOOR = 8),
		(s.EUCLID = 9),
		(s.config = s.set = je),
		(s.clone = Ae),
		(s.isDecimal = we),
		(s.abs = be),
		(s.acos = Be),
		(s.acosh = He),
		(s.add = Ve),
		(s.asin = $e),
		(s.asinh = Ge),
		(s.atan = We),
		(s.atanh = Xe),
		(s.atan2 = Je),
		(s.cbrt = Ke),
		(s.ceil = Qe),
		(s.clamp = Ye),
		(s.cos = ze),
		(s.cosh = xe),
		(s.div = ye),
		(s.exp = ei),
		(s.floor = ii),
		(s.hypot = ni),
		(s.ln = ri),
		(s.log = ti),
		(s.log10 = oi),
		(s.log2 = si),
		(s.max = ui),
		(s.min = fi),
		(s.mod = ci),
		(s.mul = li),
		(s.pow = ai),
		(s.random = hi),
		(s.round = di),
		(s.sign = pi),
		(s.sin = gi),
		(s.sinh = wi),
		(s.sqrt = mi),
		(s.sub = Ni),
		(s.sum = vi),
		(s.tan = Ei),
		(s.tanh = ki),
		(s.trunc = Mi),
		e === void 0 && (e = {}),
		e && e.defaults !== !0)
	)
		for (
			r = ["precision", "rounding", "toExpNeg", "toExpPos", "maxE", "minE", "modulo", "crypto"],
				i = 0;
			i < r.length;
		)
			e.hasOwnProperty((n = r[i++])) || (e[n] = this[n]);
	return (s.config(e), s);
});
/** @line 4287 */
(function Decimal2(v) {
	var e,
		i2,
		t,
		x = this;
	if (!(x instanceof Decimal2)) return new Decimal2(v);
	x.constructor = Decimal2;
	if (isDecimalInstance(v)) {
		x.s = v.s;
		if (external) {
			if (!v.d || v.e > Decimal2.maxE) {
				x.e = NaN;
				x.d = null;
			} else if (v.e < Decimal2.minE) {
				x.e = 0;
				x.d = [0];
			} else {
				x.e = v.e;
				x.d = v.d.slice();
			}
		} else {
			x.e = v.e;
			x.d = v.d ? v.d.slice() : v.d;
		}
		return;
	}
	t = typeof v;
	if (t === "number") {
		if (v === 0) {
			x.s = 1 / v < 0 ? -1 : 1;
			x.e = 0;
			x.d = [0];
			return;
		}
		if (v < 0) {
			v = -v;
			x.s = -1;
		} else {
			x.s = 1;
		}
		if (v === ~~v && v < 1e7) {
			for (e = 0, i2 = v; i2 >= 10; i2 /= 10) e++;
			if (external) {
				if (e > Decimal2.maxE) {
					x.e = NaN;
					x.d = null;
				} else if (e < Decimal2.minE) {
					x.e = 0;
					x.d = [0];
				} else {
					x.e = e;
					x.d = [v];
				}
			} else {
				x.e = e;
				x.d = [v];
			}
			return;
		}
		if (v * 0 !== 0) {
			if (!v) x.s = NaN;
			x.e = NaN;
			x.d = null;
			return;
		}
		return parseDecimal(x, v.toString());
	}
	if (t === "string") {
		if ((i2 = v.charCodeAt(0)) === 45) {
			v = v.slice(1);
			x.s = -1;
		} else {
			if (i2 === 43) v = v.slice(1);
			x.s = 1;
		}
		return isDecimal.test(v) ? parseDecimal(x, v) : parseOther(x, v);
	}
	if (t === "bigint") {
		if (v < 0) {
			v = -v;
			x.s = -1;
		} else {
			x.s = 1;
		}
		return parseDecimal(x, v.toString());
	}
	throw Error(invalidArgument + v);
});
/** @line 4287 */
(function s(t) {
	var o,
		u,
		c,
		f = this;
	if (!(f instanceof s)) return new s(t);
	if (((f.constructor = s), we(t))) {
		((f.s = t.s),
			m
				? !t.d || t.e > s.maxE
					? ((f.e = NaN), (f.d = null))
					: t.e < s.minE
						? ((f.e = 0), (f.d = [0]))
						: ((f.e = t.e), (f.d = t.d.slice()))
				: ((f.e = t.e), (f.d = t.d ? t.d.slice() : t.d)));
		return;
	}
	if (((c = typeof t), c === "number")) {
		if (t === 0) {
			((f.s = 1 / t < 0 ? -1 : 1), (f.e = 0), (f.d = [0]));
			return;
		}
		if ((t < 0 ? ((t = -t), (f.s = -1)) : (f.s = 1), t === ~~t && t < 1e7)) {
			for (o = 0, u = t; u >= 10; u /= 10) o++;
			m
				? o > s.maxE
					? ((f.e = NaN), (f.d = null))
					: o < s.minE
						? ((f.e = 0), (f.d = [0]))
						: ((f.e = o), (f.d = [t]))
				: ((f.e = o), (f.d = [t]));
			return;
		}
		if (t * 0 !== 0) {
			(t || (f.s = NaN), (f.e = NaN), (f.d = null));
			return;
		}
		return x(f, t.toString());
	}
	if (c === "string")
		return (
			(u = t.charCodeAt(0)) === 45
				? ((t = t.slice(1)), (f.s = -1))
				: (u === 43 && (t = t.slice(1)), (f.s = 1)),
			ke.test(t) ? x(f, t) : Ze(f, t)
		);
	if (c === "bigint") return (t < 0 ? ((t = -t), (f.s = -1)) : (f.s = 1), x(f, t.toString()));
	throw Error(H + t);
});
/** @line 4287 */
(function s(n) {
	var i, e, t;
	if (!(this instanceof s)) return new s(n);
	if (((this.constructor = s), ng(n))) {
		((this.s = n.s),
			f
				? !n.d || n.e > s.maxE
					? ((this.e = 0 / 0), (this.d = null))
					: n.e < s.minE
						? ((this.e = 0), (this.d = [0]))
						: ((this.e = n.e), (this.d = n.d.slice()))
				: ((this.e = n.e), (this.d = n.d ? n.d.slice() : n.d)));
		return;
	}
	if ("number" == (t = typeof n)) {
		if (0 === n) {
			((this.s = 1 / n < 0 ? -1 : 1), (this.e = 0), (this.d = [0]));
			return;
		}
		if ((n < 0 ? ((n = -n), (this.s = -1)) : (this.s = 1), n === ~~n && n < 1e7)) {
			for (i = 0, e = n; e >= 10; e /= 10) i++;
			f
				? i > s.maxE
					? ((this.e = 0 / 0), (this.d = null))
					: i < s.minE
						? ((this.e = 0), (this.d = [0]))
						: ((this.e = i), (this.d = [n]))
				: ((this.e = i), (this.d = [n]));
			return;
		}
		if (0 * n != 0) {
			(n || (this.s = 0 / 0), (this.e = 0 / 0), (this.d = null));
			return;
		}
		return V(this, n.toString());
	}
	if ("string" === t)
		return (
			45 === (e = n.charCodeAt(0))
				? ((n = n.slice(1)), (this.s = -1))
				: (43 === e && (n = n.slice(1)), (this.s = 1)),
			x.test(n)
				? V(this, n)
				: (function (n, i) {
						var e, t, r, s, o, u, c, h, l;
						if (i.indexOf("_") > -1) {
							if (((i = i.replace(/(\d)_(?=\d)/g, "$1")), x.test(i))) return V(n, i);
						} else if ("Infinity" === i || "NaN" === i)
							return (+i || (n.s = 0 / 0), (n.e = 0 / 0), (n.d = null), n);
						if (b.test(i)) ((e = 16), (i = i.toLowerCase()));
						else if (v.test(i)) e = 2;
						else if (E.test(i)) e = 8;
						else throw Error(d + i);
						for (
							(s = i.search(/p/i)) > 0
								? ((c = +i.slice(s + 1)), (i = i.substring(2, s)))
								: (i = i.slice(2)),
								o = (s = i.indexOf(".")) >= 0,
								t = n.constructor,
								o &&
									((s = (u = (i = i.replace(".", "")).length) - s), (r = U(t, new t(e), s, 2 * s))),
								s = l = (h = A(i, e, 1e7)).length - 1;
							0 === h[s];
							--s
						)
							h.pop();
						return s < 0
							? new t(0 * n.s)
							: ((n.e = P(h, l)),
								(n.d = h),
								(f = !1),
								o && (n = D(n, r, 4 * u)),
								c && (n = n.times(54 > Math.abs(c) ? m(2, c) : n_.pow(2, c))),
								(f = !0),
								n);
					})(this, n)
		);
	if ("bigint" === t)
		return (n < 0 ? ((n = -n), (this.s = -1)) : (this.s = 1), V(this, n.toString()));
	throw Error(d + n);
});
/** @line 4516 */
(function hypot() {
	var i,
		n,
		t = new this(0);
	external = false;
	for (i = 0; i < arguments.length;) {
		n = new this(arguments[i++]);
		if (!n.d) {
			if (n.s) {
				external = true;
				return new this(1 / 0);
			}
			t = n;
		} else if (t.d) {
			t = t.plus(n.times(n));
		}
	}
	external = true;
	return t.sqrt();
});
/** @line 4516 */
(function ni() {
	var e,
		i,
		n = new this(0);
	for (m = !1, e = 0; e < arguments.length;)
		if (((i = new this(arguments[e++])), i.d)) n.d && (n = n.plus(i.times(i)));
		else {
			if (i.s) return ((m = !0), new this(1 / 0));
			n = i;
		}
	return ((m = !0), n.sqrt());
});
/** @line 4516 */
(function na() {
	var n,
		i,
		e = new this(0);
	for (n = 0, f = !1; n < arguments.length;)
		if (((i = new this(arguments[n++])), i.d)) e.d && (e = e.plus(i.times(i)));
		else {
			if (i.s) return ((f = !0), new this(1 / 0));
			e = i;
		}
	return ((f = !0), e.sqrt());
});
/** @line 4671 */
(function random(sd) {
	var d,
		e,
		k,
		n,
		i = 0,
		r = new this(1),
		rd = [];
	if (sd === void 0) sd = this.precision;
	else checkInt32(sd, 1, MAX_DIGITS);
	k = Math.ceil(sd / LOG_BASE);
	if (!this.crypto) {
		for (; i < k;) rd[i++] = (Math.random() * 1e7) | 0;
	} else if (crypto.getRandomValues) {
		d = crypto.getRandomValues(new Uint32Array(k));
		for (; i < k;) {
			n = d[i];
			if (n >= 429e7) {
				d[i] = crypto.getRandomValues(new Uint32Array(1))[0];
			} else {
				rd[i++] = n % 1e7;
			}
		}
	} else if (crypto.randomBytes) {
		d = crypto.randomBytes((k *= 4));
		for (; i < k;) {
			n = d[i] + (d[i + 1] << 8) + (d[i + 2] << 16) + ((d[i + 3] & 127) << 24);
			if (n >= 214e7) {
				crypto.randomBytes(4).copy(d, i);
			} else {
				rd.push(n % 1e7);
				i += 4;
			}
		}
		i = k / 4;
	} else {
		throw Error(cryptoUnavailable);
	}
	k = rd[--i];
	sd %= LOG_BASE;
	if (k && sd) {
		n = mathpow(10, LOG_BASE - sd);
		rd[i] = ((k / n) | 0) * n;
	}
	for (; rd[i] === 0; i--) rd.pop();
	if (i < 0) {
		e = 0;
		rd = [0];
	} else {
		e = -1;
		for (; rd[0] === 0; e -= LOG_BASE) rd.shift();
		for (k = 1, n = rd[0]; n >= 10; n /= 10) k++;
		if (k < LOG_BASE) e -= LOG_BASE - k;
	}
	r.e = e;
	r.d = rd;
	return r;
});
/** @line 4671 */
(function hi(e) {
	var i,
		n,
		r,
		s,
		t = 0,
		o = new this(1),
		u = [];
	if ((e === void 0 ? (e = this.precision) : O(e, 1, V), (r = Math.ceil(e / w)), this.crypto))
		if (crypto.getRandomValues)
			for (i = crypto.getRandomValues(new Uint32Array(r)); t < r;)
				((s = i[t]),
					s >= 429e7 ? (i[t] = crypto.getRandomValues(new Uint32Array(1))[0]) : (u[t++] = s % 1e7));
		else if (crypto.randomBytes) {
			for (i = crypto.randomBytes((r *= 4)); t < r;)
				((s = i[t] + (i[t + 1] << 8) + (i[t + 2] << 16) + ((i[t + 3] & 127) << 24)),
					s >= 214e7 ? crypto.randomBytes(4).copy(i, t) : (u.push(s % 1e7), (t += 4)));
			t = r / 4;
		} else throw Error(ve);
	else for (; t < r;) u[t++] = (Math.random() * 1e7) | 0;
	for (
		r = u[--t], e %= w, r && e && ((s = C(10, w - e)), (u[t] = ((r / s) | 0) * s));
		u[t] === 0;
		t--
	)
		u.pop();
	if (t < 0) ((n = 0), (u = [0]));
	else {
		for (n = -1; u[0] === 0; n -= w) u.shift();
		for (r = 1, s = u[0]; s >= 10; s /= 10) r++;
		r < w && (n -= w - r);
	}
	return ((o.e = n), (o.d = u), o);
});
/** @line 4671 */
(function nN(n) {
	var i,
		e,
		t,
		r,
		s = 0,
		o = new this(1),
		u = [];
	if ((void 0 === n ? (n = this.precision) : O(n, 1, 1e9), (t = Math.ceil(n / 7)), this.crypto))
		if (crypto.getRandomValues)
			for (i = crypto.getRandomValues(new Uint32Array(t)); s < t;)
				(r = i[s]) >= 429e7
					? (i[s] = crypto.getRandomValues(new Uint32Array(1))[0])
					: (u[s++] = r % 1e7);
		else if (crypto.randomBytes) {
			for (i = crypto.randomBytes((t *= 4)); s < t;)
				(r = i[s] + (i[s + 1] << 8) + (i[s + 2] << 16) + ((127 & i[s + 3]) << 24)) >= 214e7
					? crypto.randomBytes(4).copy(i, s)
					: (u.push(r % 1e7), (s += 4));
			s = t / 4;
		} else throw Error(g);
	else for (; s < t;) u[s++] = (1e7 * Math.random()) | 0;
	for (
		t = u[--s], n %= 7, t && n && ((r = m(10, 7 - n)), (u[s] = ((t / r) | 0) * r));
		0 === u[s];
		s--
	)
		u.pop();
	if (s < 0) ((e = 0), (u = [0]));
	else {
		for (e = -1; 0 === u[0]; e -= 7) u.shift();
		for (t = 1, r = u[0]; r >= 10; r /= 10) t++;
		t < 7 && (e -= 7 - t);
	}
	return ((o.e = e), (o.d = u), o);
});
/** @line 4792 */
(function sign(x) {
	x = new this(x);
	return x.d ? (x.d[0] ? x.s : 0 * x.s) : x.s || NaN;
});
/** @line 4792 */
(function pi(e) {
	return ((e = new this(e)), e.d ? (e.d[0] ? e.s : 0 * e.s) : e.s || NaN);
});
/** @line 4792 */
(function nO(n) {
	return (n = new this(n)).d ? (n.d[0] ? n.s : 0 * n.s) : n.s || 0 / 0;
});
/** @line 4856 */
(function sum() {
	var i = 0,
		args = arguments,
		x = new this(args[i]);
	external = false;
	for (; x.s && ++i < args.length;) x = x.plus(args[i]);
	external = true;
	return finalise(x, this.precision, this.rounding);
});
/** @line 4856 */
(function vi() {
	var e = 0,
		i = arguments,
		n = new this(i[e]);
	for (m = !1; n.s && ++e < i.length;) n = n.plus(i[e]);
	return ((m = !0), p(n, this.precision, this.rounding));
});
/** @line 4856 */
(function nS() {
	var n = 0,
		i = arguments,
		e = new this(i[0]);
	for (f = !1; e.s && ++n < i.length;) e = e.plus(i[n]);
	return ((f = !0), Z(e, this.precision, this.rounding));
});
