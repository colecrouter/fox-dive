// Reference data only. Adapted from readable and minified builds, with isolated function wrappers and formatting.
// See REFERENCES-LICENSE.txt for upstream notices.
/**
 * @package big.js
 * @version 7.0.1
 * @source https://unpkg.com/big.js@7.0.1/big.mjs
 * @license MIT
 */
/** @line 77 */
(function _Big_() {
	function Big2(n) {
		var x = this;
		if (!(x instanceof Big2)) {
			return n === UNDEFINED && arguments.length === 0 ? _Big_() : new Big2(n);
		}
		if (n instanceof Big2) {
			x.s = n.s;
			x.e = n.e;
			x.c = n.c.slice();
		} else {
			if (typeof n !== "string") {
				if (Big2.strict === true && typeof n !== "bigint") {
					throw TypeError(INVALID + "value");
				}
				n = n === 0 && 1 / n < 0 ? "-0" : String(n);
			}
			parse(x, n);
		}
		x.constructor = Big2;
	}
	Big2.prototype = P;
	Big2.DP = DP;
	Big2.RM = RM;
	Big2.NE = NE;
	Big2.PE = PE;
	Big2.strict = STRICT;
	Big2.roundDown = 0;
	Big2.roundHalfUp = 1;
	Big2.roundHalfEven = 2;
	Big2.roundUp = 3;
	return Big2;
});
/** @line 77 */
(function k() {
	function r(e) {
		var t = this;
		if (!(t instanceof r)) return e === w && arguments.length === 0 ? k() : new r(e);
		if (e instanceof r) ((t.s = e.s), (t.e = e.e), (t.c = e.c.slice()));
		else {
			if (typeof e != "string") {
				if (r.strict === !0 && typeof e != "bigint") throw TypeError(b + "value");
				e = e === 0 && 1 / e < 0 ? "-0" : String(e);
			}
			J(t, e);
		}
		t.constructor = r;
	}
	return (
		(r.prototype = h),
		(r.DP = U),
		(r.RM = V),
		(r.NE = L),
		(r.PE = z),
		(r.strict = C),
		(r.roundDown = 0),
		(r.roundHalfUp = 1),
		(r.roundHalfEven = 2),
		(r.roundUp = 3),
		r
	);
});
/** @line 85 */
(function Big2(n) {
	var x = this;
	if (!(x instanceof Big2)) {
		return n === UNDEFINED && arguments.length === 0 ? _Big_() : new Big2(n);
	}
	if (n instanceof Big2) {
		x.s = n.s;
		x.e = n.e;
		x.c = n.c.slice();
	} else {
		if (typeof n !== "string") {
			if (Big2.strict === true && typeof n !== "bigint") {
				throw TypeError(INVALID + "value");
			}
			n = n === 0 && 1 / n < 0 ? "-0" : String(n);
		}
		parse(x, n);
	}
	x.constructor = Big2;
});
/** @line 85 */
(function r(e) {
	var t = this;
	if (!(t instanceof r)) return e === w && arguments.length === 0 ? k() : new r(e);
	if (e instanceof r) ((t.s = e.s), (t.e = e.e), (t.c = e.c.slice()));
	else {
		if (typeof e != "string") {
			if (r.strict === !0 && typeof e != "bigint") throw TypeError(b + "value");
			e = e === 0 && 1 / e < 0 ? "-0" : String(e);
		}
		J(t, e);
	}
	t.constructor = r;
});
/** @line 85 */
(function r(e) {
	if (!(this instanceof r)) return void 0 === e && 0 == arguments.length ? t() : new r(e);
	if (e instanceof r) ((this.s = e.s), (this.e = e.e), (this.c = e.c.slice()));
	else {
		if ("string" != typeof e) {
			if (!0 === r.strict && "bigint" != typeof e) throw TypeError(s + "value");
			e = 0 === e && 1 / e < 0 ? "-0" : String(e);
		}
		!(function (t, r) {
			var e, i, n;
			if (!u.test(r)) throw Error(s + "number");
			for (
				t.s = "-" == r.charAt(0) ? ((r = r.slice(1)), -1) : 1,
					(e = r.indexOf(".")) > -1 && (r = r.replace(".", "")),
					(i = r.search(/e/i)) > 0
						? (e < 0 && (e = i), (e += +r.slice(i + 1)), (r = r.substring(0, i)))
						: e < 0 && (e = r.length),
					n = r.length,
					i = 0;
				i < n && "0" == r.charAt(i);
			)
				++i;
			if (i == n) t.c = [(t.e = 0)];
			else {
				for (; n > 0 && "0" == r.charAt(--n););
				for (t.e = e - i - 1, t.c = [], e = 0; i <= n;) t.c[e++] = +r.charAt(i++);
			}
		})(this, e);
	}
	this.constructor = r;
});
/** @line 138 */
(function parse(x, n) {
	var e, i, nl;
	if (!NUMERIC.test(n)) {
		throw Error(INVALID + "number");
	}
	x.s = n.charAt(0) == "-" ? ((n = n.slice(1)), -1) : 1;
	if ((e = n.indexOf(".")) > -1) n = n.replace(".", "");
	if ((i = n.search(/e/i)) > 0) {
		if (e < 0) e = i;
		e += +n.slice(i + 1);
		n = n.substring(0, i);
	} else if (e < 0) {
		e = n.length;
	}
	nl = n.length;
	for (i = 0; i < nl && n.charAt(i) == "0";) ++i;
	if (i == nl) {
		x.c = [(x.e = 0)];
	} else {
		for (; nl > 0 && n.charAt(--nl) == "0";);
		x.e = e - i - 1;
		x.c = [];
		for (e = 0; i <= nl;) x.c[e++] = +n.charAt(i++);
	}
	return x;
});
/** @line 138 */
(function J(r, e) {
	var t, n, i;
	if (!H.test(e)) throw Error(b + "number");
	for (
		r.s = e.charAt(0) == "-" ? ((e = e.slice(1)), -1) : 1,
			(t = e.indexOf(".")) > -1 && (e = e.replace(".", "")),
			(n = e.search(/e/i)) > 0
				? (t < 0 && (t = n), (t += +e.slice(n + 1)), (e = e.substring(0, n)))
				: t < 0 && (t = e.length),
			i = e.length,
			n = 0;
		n < i && e.charAt(n) == "0";
	)
		++n;
	if (n == i) r.c = [(r.e = 0)];
	else {
		for (; i > 0 && e.charAt(--i) == "0";);
		for (r.e = t - n - 1, r.c = [], t = 0; n <= i;) r.c[t++] = +e.charAt(n++);
	}
	return r;
});
/** @line 196 */
(function round(x, sd, rm, more) {
	var xc = x.c;
	if (rm === UNDEFINED) rm = x.constructor.RM;
	if (rm !== 0 && rm !== 1 && rm !== 2 && rm !== 3) {
		throw Error(INVALID_RM);
	}
	if (sd < 1) {
		more =
			(rm === 3 && (more || !!xc[0])) ||
			(sd === 0 &&
				((rm === 1 && xc[0] >= 5) ||
					(rm === 2 && (xc[0] > 5 || (xc[0] === 5 && (more || xc[1] !== UNDEFINED))))));
		xc.length = 1;
		if (more) {
			x.e = x.e - sd + 1;
			xc[0] = 1;
		} else {
			xc[0] = x.e = 0;
		}
	} else if (sd < xc.length) {
		more =
			(rm === 1 && xc[sd] >= 5) ||
			(rm === 2 &&
				(xc[sd] > 5 || (xc[sd] === 5 && (more || xc[sd + 1] !== UNDEFINED || xc[sd - 1] & 1)))) ||
			(rm === 3 && (more || !!xc[0]));
		xc.length = sd;
		if (more) {
			for (; ++xc[--sd] > 9;) {
				xc[sd] = 0;
				if (sd === 0) {
					++x.e;
					xc.unshift(1);
					break;
				}
			}
		}
		for (sd = xc.length; !xc[--sd];) xc.pop();
	}
	return x;
});
/** @line 196 */
(function x(r, e, t, n) {
	var i = r.c;
	if ((t === w && (t = r.constructor.RM), t !== 0 && t !== 1 && t !== 2 && t !== 3)) throw Error(F);
	if (e < 1)
		((n =
			(t === 3 && (n || !!i[0])) ||
			(e === 0 &&
				((t === 1 && i[0] >= 5) || (t === 2 && (i[0] > 5 || (i[0] === 5 && (n || i[1] !== w))))))),
			(i.length = 1),
			n ? ((r.e = r.e - e + 1), (i[0] = 1)) : (i[0] = r.e = 0));
	else if (e < i.length) {
		if (
			((n =
				(t === 1 && i[e] >= 5) ||
				(t === 2 && (i[e] > 5 || (i[e] === 5 && (n || i[e + 1] !== w || i[e - 1] & 1)))) ||
				(t === 3 && (n || !!i[0]))),
			(i.length = e),
			n)
		) {
			for (; ++i[--e] > 9;)
				if (((i[e] = 0), e === 0)) {
					(++r.e, i.unshift(1));
					break;
				}
		}
		for (e = i.length; !i[--e];) i.pop();
	}
	return r;
});
/** @line 196 */
(function l(t, r, e, i) {
	var n = t.c;
	if ((void 0 === e && (e = t.constructor.RM), 0 !== e && 1 !== e && 2 !== e && 3 !== e))
		throw Error(c);
	if (r < 1)
		((i =
			(3 === e && (i || !!n[0])) ||
			(0 === r &&
				((1 === e && n[0] >= 5) ||
					(2 === e && (n[0] > 5 || (5 === n[0] && (i || void 0 !== n[1]))))))),
			(n.length = 1),
			i ? ((t.e = t.e - r + 1), (n[0] = 1)) : (n[0] = t.e = 0));
	else if (r < n.length) {
		if (
			((i =
				(1 === e && n[r] >= 5) ||
				(2 === e && (n[r] > 5 || (5 === n[r] && (i || void 0 !== n[r + 1] || 1 & n[r - 1])))) ||
				(3 === e && (i || !!n[0]))),
			(n.length = r),
			i)
		) {
			for (; ++n[--r] > 9;)
				if (((n[r] = 0), 0 === r)) {
					(++t.e, n.unshift(1));
					break;
				}
		}
		for (r = n.length; !n[--r];) n.pop();
	}
	return t;
});
/** @line 261 */
(function stringify(x, doExponential, isNonzero) {
	var e = x.e,
		s = x.c.join(""),
		n = s.length;
	if (doExponential) {
		s = s.charAt(0) + (n > 1 ? "." + s.slice(1) : "") + (e < 0 ? "e" : "e+") + e;
	} else if (e < 0) {
		for (; ++e;) s = "0" + s;
		s = "0." + s;
	} else if (e > 0) {
		if (++e > n) {
			for (e -= n; e--;) s += "0";
		} else if (e < n) {
			s = s.slice(0, e) + "." + s.slice(e);
		}
	} else if (n > 1) {
		s = s.charAt(0) + "." + s.slice(1);
	}
	return x.s < 0 && isNonzero ? "-" + s : s;
});
/** @line 261 */
(function D(r, e, t) {
	var n = r.e,
		i = r.c.join(""),
		f = i.length;
	if (e) i = i.charAt(0) + (f > 1 ? "." + i.slice(1) : "") + (n < 0 ? "e" : "e+") + n;
	else if (n < 0) {
		for (; ++n;) i = "0" + i;
		i = "0." + i;
	} else if (n > 0)
		if (++n > f) for (n -= f; n--;) i += "0";
		else n < f && (i = i.slice(0, n) + "." + i.slice(n));
	else f > 1 && (i = i.charAt(0) + "." + i.slice(1));
	return r.s < 0 && t ? "-" + i : i;
});
/** @line 306 */
(function (y) {
	var isneg,
		x = this,
		xc = x.c,
		yc = (y = new x.constructor(y)).c,
		i = x.s,
		j = y.s,
		k = x.e,
		l = y.e;
	if (!xc[0] || !yc[0]) return !xc[0] ? (!yc[0] ? 0 : -j) : i;
	if (i != j) return i;
	isneg = i < 0;
	if (k != l) return (k > l) ^ isneg ? 1 : -1;
	j = (k = xc.length) < (l = yc.length) ? k : l;
	for (i = -1; ++i < j;) {
		if (xc[i] != yc[i]) return (xc[i] > yc[i]) ^ isneg ? 1 : -1;
	}
	return k == l ? 0 : (k > l) ^ isneg ? 1 : -1;
});
/** @line 306 */
(function (r) {
	var e,
		t = this,
		n = t.c,
		i = (r = new t.constructor(r)).c,
		f = t.s,
		u = r.s,
		o = t.e,
		c = r.e;
	if (!n[0] || !i[0]) return n[0] ? f : i[0] ? -u : 0;
	if (f != u) return f;
	if (((e = f < 0), o != c)) return (o > c) ^ e ? 1 : -1;
	for (u = (o = n.length) < (c = i.length) ? o : c, f = -1; ++f < u;)
		if (n[f] != i[f]) return (n[f] > i[f]) ^ e ? 1 : -1;
	return o == c ? 0 : (o > c) ^ e ? 1 : -1;
});
/** @line 306 */
(function (t) {
	var r,
		e = this.c,
		i = (t = new this.constructor(t)).c,
		n = this.s,
		s = t.s,
		o = this.e,
		c = t.e;
	if (!e[0] || !i[0]) return e[0] ? n : i[0] ? -s : 0;
	if (n != s) return n;
	if (((r = n < 0), o != c)) return (o > c) ^ r ? 1 : -1;
	for (s = (o = e.length) < (c = i.length) ? o : c, n = -1; ++n < s;)
		if (e[n] != i[n]) return (e[n] > i[n]) ^ r ? 1 : -1;
	return o == c ? 0 : (o > c) ^ r ? 1 : -1;
});
/** @line 343 */
(function (y) {
	var x = this,
		Big2 = x.constructor,
		a = x.c,
		b = (y = new Big2(y)).c,
		k = x.s == y.s ? 1 : -1,
		dp = Big2.DP;
	if (dp !== ~~dp || dp < 0 || dp > MAX_DP) {
		throw Error(INVALID_DP);
	}
	if (!b[0]) {
		throw Error(DIV_BY_ZERO);
	}
	if (!a[0]) {
		y.s = k;
		y.c = [(y.e = 0)];
		return y;
	}
	var bl,
		bt,
		n,
		cmp,
		ri,
		bz = b.slice(),
		ai = (bl = b.length),
		al = a.length,
		r = a.slice(0, bl),
		rl = r.length,
		q = y,
		qc = (q.c = []),
		qi = 0,
		p = dp + (q.e = x.e - y.e) + 1;
	q.s = k;
	k = p < 0 ? 0 : p;
	bz.unshift(0);
	for (; rl++ < bl;) r.push(0);
	do {
		for (n = 0; n < 10; n++) {
			if (bl != (rl = r.length)) {
				cmp = bl > rl ? 1 : -1;
			} else {
				for (ri = -1, cmp = 0; ++ri < bl;) {
					if (b[ri] != r[ri]) {
						cmp = b[ri] > r[ri] ? 1 : -1;
						break;
					}
				}
			}
			if (cmp < 0) {
				for (bt = rl == bl ? b : bz; rl;) {
					if (r[--rl] < bt[rl]) {
						ri = rl;
						for (; ri && !r[--ri];) r[ri] = 9;
						--r[ri];
						r[rl] += 10;
					}
					r[rl] -= bt[rl];
				}
				for (; !r[0];) r.shift();
			} else {
				break;
			}
		}
		qc[qi++] = cmp ? n : ++n;
		if (r[0] && cmp) r[rl] = a[ai] || 0;
		else r = [a[ai]];
	} while ((ai++ < al || r[0] !== UNDEFINED) && k--);
	if (!qc[0] && qi != 1) {
		qc.shift();
		q.e--;
		p--;
	}
	if (qi > p) round(q, p, Big2.RM, r[0] !== UNDEFINED);
	return q;
});
/** @line 343 */
(function (r) {
	var e = this,
		t = e.constructor,
		n = e.c,
		i = (r = new t(r)).c,
		f = e.s == r.s ? 1 : -1,
		u = t.DP;
	if (u !== ~~u || u < 0 || u > p) throw Error(A);
	if (!i[0]) throw Error(q);
	if (!n[0]) return ((r.s = f), (r.c = [(r.e = 0)]), r);
	var o,
		c,
		s,
		v,
		l,
		E = i.slice(),
		B = (o = i.length),
		S = n.length,
		a = n.slice(0, o),
		g = a.length,
		P = r,
		R = (P.c = []),
		m = 0,
		N = u + (P.e = e.e - r.e) + 1;
	for (P.s = f, f = N < 0 ? 0 : N, E.unshift(0); g++ < o;) a.push(0);
	do {
		for (s = 0; s < 10; s++) {
			if (o != (g = a.length)) v = o > g ? 1 : -1;
			else
				for (l = -1, v = 0; ++l < o;)
					if (i[l] != a[l]) {
						v = i[l] > a[l] ? 1 : -1;
						break;
					}
			if (v < 0) {
				for (c = g == o ? i : E; g;) {
					if (a[--g] < c[g]) {
						for (l = g; l && !a[--l];) a[l] = 9;
						(--a[l], (a[g] += 10));
					}
					a[g] -= c[g];
				}
				for (; !a[0];) a.shift();
			} else break;
		}
		((R[m++] = v ? s : ++s), a[0] && v ? (a[g] = n[B] || 0) : (a = [n[B]]));
	} while ((B++ < S || a[0] !== w) && f--);
	return (!R[0] && m != 1 && (R.shift(), P.e--, N--), m > N && x(P, N, t.RM, a[0] !== w), P);
});
/** @line 343 */
(function (t) {
	var r = this.constructor,
		e = this.c,
		i = (t = new r(t)).c,
		n = this.s == t.s ? 1 : -1,
		s = r.DP;
	if (s !== ~~s || s < 0 || s > 1e6) throw Error(o);
	if (!i[0]) throw Error(h);
	if (!e[0]) return ((t.s = n), (t.c = [(t.e = 0)]), t);
	var c,
		f,
		u,
		a,
		v,
		g = i.slice(),
		p = (c = i.length),
		w = e.length,
		d = e.slice(0, c),
		m = d.length,
		E = t,
		b = (E.c = []),
		P = 0,
		y = s + (E.e = this.e - t.e) + 1;
	for (E.s = n, n = y < 0 ? 0 : y, g.unshift(0); m++ < c;) d.push(0);
	do {
		for (u = 0; u < 10; u++) {
			if (c != (m = d.length)) a = c > m ? 1 : -1;
			else
				for (v = -1, a = 0; ++v < c;)
					if (i[v] != d[v]) {
						a = i[v] > d[v] ? 1 : -1;
						break;
					}
			if (a < 0) {
				for (f = m == c ? i : g; m;) {
					if (d[--m] < f[m]) {
						for (v = m; v && !d[--v];) d[v] = 9;
						(--d[v], (d[m] += 10));
					}
					d[m] -= f[m];
				}
				for (; !d[0];) d.shift();
			} else break;
		}
		((b[P++] = a ? u : ++u), d[0] && a ? (d[m] = e[p] || 0) : (d = [e[p]]));
	} while ((p++ < w || void 0 !== d[0]) && n--);
	return (!b[0] && 1 != P && (b.shift(), E.e--, y--), P > y && l(E, y, r.RM, void 0 !== d[0]), E);
});
/** @line 496 */
(function (y) {
	var i,
		j,
		t,
		xlty,
		x = this,
		Big2 = x.constructor,
		a = x.s,
		b = (y = new Big2(y)).s;
	if (a != b) {
		y.s = -b;
		return x.plus(y);
	}
	var xc = x.c.slice(),
		xe = x.e,
		yc = y.c,
		ye = y.e;
	if (!xc[0] || !yc[0]) {
		if (yc[0]) {
			y.s = -b;
		} else if (xc[0]) {
			y = new Big2(x);
		} else {
			y.s = 1;
		}
		return y;
	}
	if ((a = xe - ye)) {
		if ((xlty = a < 0)) {
			a = -a;
			t = xc;
		} else {
			ye = xe;
			t = yc;
		}
		t.reverse();
		for (b = a; b--;) t.push(0);
		t.reverse();
	} else {
		j = ((xlty = xc.length < yc.length) ? xc : yc).length;
		for (a = b = 0; b < j; b++) {
			if (xc[b] != yc[b]) {
				xlty = xc[b] < yc[b];
				break;
			}
		}
	}
	if (xlty) {
		t = xc;
		xc = yc;
		yc = t;
		y.s = -y.s;
	}
	if ((b = (j = yc.length) - (i = xc.length)) > 0) for (; b--;) xc[i++] = 0;
	for (b = i; j > a;) {
		if (xc[--j] < yc[j]) {
			for (i = j; i && !xc[--i];) xc[i] = 9;
			--xc[i];
			xc[j] += 10;
		}
		xc[j] -= yc[j];
	}
	for (; xc[--b] === 0;) xc.pop();
	for (; xc[0] === 0;) {
		xc.shift();
		--ye;
	}
	if (!xc[0]) {
		y.s = 1;
		xc = [(ye = 0)];
	}
	y.c = xc;
	y.e = ye;
	return y;
});
/** @line 496 */
(function (r) {
	var e,
		t,
		n,
		i,
		f = this,
		u = f.constructor,
		o = f.s,
		c = (r = new u(r)).s;
	if (o != c) return ((r.s = -c), f.plus(r));
	var s = f.c.slice(),
		v = f.e,
		l = r.c,
		E = r.e;
	if (!s[0] || !l[0]) return (l[0] ? (r.s = -c) : s[0] ? (r = new u(f)) : (r.s = 1), r);
	if ((o = v - E)) {
		for ((i = o < 0) ? ((o = -o), (n = s)) : ((E = v), (n = l)), n.reverse(), c = o; c--;)
			n.push(0);
		n.reverse();
	} else
		for (t = ((i = s.length < l.length) ? s : l).length, o = c = 0; c < t; c++)
			if (s[c] != l[c]) {
				i = s[c] < l[c];
				break;
			}
	if ((i && ((n = s), (s = l), (l = n), (r.s = -r.s)), (c = (t = l.length) - (e = s.length)) > 0))
		for (; c--;) s[e++] = 0;
	for (c = e; t > o;) {
		if (s[--t] < l[t]) {
			for (e = t; e && !s[--e];) s[e] = 9;
			(--s[e], (s[t] += 10));
		}
		s[t] -= l[t];
	}
	for (; s[--c] === 0;) s.pop();
	for (; s[0] === 0;) (s.shift(), --E);
	return (s[0] || ((r.s = 1), (s = [(E = 0)])), (r.c = s), (r.e = E), r);
});
/** @line 496 */
(function (t) {
	var r,
		e,
		i,
		n,
		s = this.constructor,
		o = this.s,
		c = (t = new s(t)).s;
	if (o != c) return ((t.s = -c), this.plus(t));
	var h = this.c.slice(),
		f = this.e,
		u = t.c,
		l = t.e;
	if (!h[0] || !u[0]) return (u[0] ? (t.s = -c) : h[0] ? (t = new s(this)) : (t.s = 1), t);
	if ((o = f - l)) {
		for ((n = o < 0) ? ((o = -o), (i = h)) : ((l = f), (i = u)), i.reverse(), c = o; c--;)
			i.push(0);
		i.reverse();
	} else
		for (e = ((n = h.length < u.length) ? h : u).length, o = c = 0; c < e; c++)
			if (h[c] != u[c]) {
				n = h[c] < u[c];
				break;
			}
	if ((n && ((i = h), (h = u), (u = i), (t.s = -t.s)), (c = (e = u.length) - (r = h.length)) > 0))
		for (; c--;) h[r++] = 0;
	for (c = r; e > o;) {
		if (h[--e] < u[e]) {
			for (r = e; r && !h[--r];) h[r] = 9;
			(--h[r], (h[e] += 10));
		}
		h[e] -= u[e];
	}
	for (; 0 === h[--c];) h.pop();
	for (; 0 === h[0];) (h.shift(), --l);
	return (h[0] || ((t.s = 1), (h = [(l = 0)])), (t.c = h), (t.e = l), t);
});
/** @line 606 */
(function (y) {
	var ygtx,
		x = this,
		Big2 = x.constructor,
		a = x.s,
		b = (y = new Big2(y)).s;
	if (!y.c[0]) {
		throw Error(DIV_BY_ZERO);
	}
	x.s = y.s = 1;
	ygtx = y.cmp(x) == 1;
	x.s = a;
	y.s = b;
	if (ygtx) return new Big2(x);
	a = Big2.DP;
	b = Big2.RM;
	Big2.DP = Big2.RM = 0;
	x = x.div(y);
	Big2.DP = a;
	Big2.RM = b;
	return this.minus(x.times(y));
});
/** @line 606 */
(function (r) {
	var e,
		t = this,
		n = t.constructor,
		i = t.s,
		f = (r = new n(r)).s;
	if (!r.c[0]) throw Error(q);
	return (
		(t.s = r.s = 1),
		(e = r.cmp(t) == 1),
		(t.s = i),
		(r.s = f),
		e
			? new n(t)
			: ((i = n.DP),
				(f = n.RM),
				(n.DP = n.RM = 0),
				(t = t.div(r)),
				(n.DP = i),
				(n.RM = f),
				this.minus(t.times(r)))
	);
});
/** @line 606 */
(function (t) {
	var r,
		e = this,
		i = e.constructor,
		n = e.s,
		s = (t = new i(t)).s;
	if (!t.c[0]) throw Error(h);
	return ((e.s = t.s = 1), (r = 1 == t.cmp(e)), (e.s = n), (t.s = s), r)
		? new i(e)
		: ((n = i.DP),
			(s = i.RM),
			(i.DP = i.RM = 0),
			(e = e.div(t)),
			(i.DP = n),
			(i.RM = s),
			this.minus(e.times(t)));
});
/** @line 648 */
(function (y) {
	var e,
		k,
		t,
		x = this,
		Big2 = x.constructor;
	y = new Big2(y);
	if (x.s != y.s) {
		y.s = -y.s;
		return x.minus(y);
	}
	var xe = x.e,
		xc = x.c,
		ye = y.e,
		yc = y.c;
	if (!xc[0] || !yc[0]) {
		if (!yc[0]) {
			if (xc[0]) {
				y = new Big2(x);
			} else {
				y.s = x.s;
			}
		}
		return y;
	}
	xc = xc.slice();
	if ((e = xe - ye)) {
		if (e > 0) {
			ye = xe;
			t = yc;
		} else {
			e = -e;
			t = xc;
		}
		t.reverse();
		for (; e--;) t.push(0);
		t.reverse();
	}
	if (xc.length - yc.length < 0) {
		t = yc;
		yc = xc;
		xc = t;
	}
	e = yc.length;
	for (k = 0; e; xc[e] %= 10) k = ((xc[--e] = xc[e] + yc[e] + k) / 10) | 0;
	if (k) {
		xc.unshift(k);
		++ye;
	}
	for (e = xc.length; xc[--e] === 0;) xc.pop();
	y.c = xc;
	y.e = ye;
	return y;
});
/** @line 648 */
(function (r) {
	var e,
		t,
		n,
		i = this,
		f = i.constructor;
	if (((r = new f(r)), i.s != r.s)) return ((r.s = -r.s), i.minus(r));
	var u = i.e,
		o = i.c,
		c = r.e,
		s = r.c;
	if (!o[0] || !s[0]) return (s[0] || (o[0] ? (r = new f(i)) : (r.s = i.s)), r);
	if (((o = o.slice()), (e = u - c))) {
		for (e > 0 ? ((c = u), (n = s)) : ((e = -e), (n = o)), n.reverse(); e--;) n.push(0);
		n.reverse();
	}
	for (o.length - s.length < 0 && ((n = s), (s = o), (o = n)), e = s.length, t = 0; e; o[e] %= 10)
		t = ((o[--e] = o[e] + s[e] + t) / 10) | 0;
	for (t && (o.unshift(t), ++c), e = o.length; o[--e] === 0;) o.pop();
	return ((r.c = o), (r.e = c), r);
});
/** @line 648 */
(function (t) {
	var r,
		e,
		i,
		n = this.constructor;
	if (((t = new n(t)), this.s != t.s)) return ((t.s = -t.s), this.minus(t));
	var s = this.e,
		o = this.c,
		c = t.e,
		h = t.c;
	if (!o[0] || !h[0]) return (h[0] || (o[0] ? (t = new n(this)) : (t.s = this.s)), t);
	if (((o = o.slice()), (r = s - c))) {
		for (r > 0 ? ((c = s), (i = h)) : ((r = -r), (i = o)), i.reverse(); r--;) i.push(0);
		i.reverse();
	}
	for (o.length - h.length < 0 && ((i = h), (h = o), (o = i)), r = h.length, e = 0; r; o[r] %= 10)
		e = ((o[--r] = o[r] + h[r] + e) / 10) | 0;
	for (e && (o.unshift(e), ++c), r = o.length; 0 === o[--r];) o.pop();
	return ((t.c = o), (t.e = c), t);
});
/** @line 732 */
(function (n) {
	var x = this,
		one = new x.constructor("1"),
		y = one,
		isneg = n < 0;
	if (n !== ~~n || n < -MAX_POWER || n > MAX_POWER) {
		throw Error(INVALID + "exponent");
	}
	if (isneg) n = -n;
	for (;;) {
		if (n & 1) y = y.times(x);
		n >>= 1;
		if (!n) break;
		x = x.times(x);
	}
	return isneg ? one.div(y) : y;
});
/** @line 732 */
(function (r) {
	var e = this,
		t = new e.constructor("1"),
		n = t,
		i = r < 0;
	if (r !== ~~r || r < -j || r > j) throw Error(b + "exponent");
	for (i && (r = -r); r & 1 && (n = n.times(e)), (r >>= 1), !!r;) e = e.times(e);
	return i ? t.div(n) : n;
});
/** @line 732 */
(function (t) {
	var r = this,
		e = new r.constructor("1"),
		i = e,
		n = t < 0;
	if (t !== ~~t || t < -1e6 || t > 1e6) throw Error(s + "exponent");
	for (n && (t = -t); 1 & t && (i = i.times(r)), (t >>= 1);) r = r.times(r);
	return n ? e.div(i) : i;
});
/** @line 762 */
(function (sd, rm) {
	if (sd !== ~~sd || sd < 1 || sd > MAX_DP) {
		throw Error(INVALID + "precision");
	}
	return round(new this.constructor(this), sd, rm);
});
/** @line 762 */
(function (r, e) {
	if (r !== ~~r || r < 1 || r > p) throw Error(b + "precision");
	return x(new this.constructor(this), r, e);
});
/** @line 762 */
(function (t, r) {
	if (t !== ~~t || t < 1 || t > 1e6) throw Error(s + "precision");
	return l(new this.constructor(this), t, r);
});
/** @line 779 */
(function (dp, rm) {
	if (dp === UNDEFINED) dp = 0;
	else if (dp !== ~~dp || dp < -MAX_DP || dp > MAX_DP) {
		throw Error(INVALID_DP);
	}
	return round(new this.constructor(this), dp + this.e + 1, rm);
});
/** @line 779 */
(function (r, e) {
	if (r === w) r = 0;
	else if (r !== ~~r || r < -p || r > p) throw Error(A);
	return x(new this.constructor(this), r + this.e + 1, e);
});
/** @line 779 */
(function (t, r) {
	if (void 0 === t) t = 0;
	else if (t !== ~~t || t < -1e6 || t > 1e6) throw Error(o);
	return l(new this.constructor(this), t + this.e + 1, r);
});
/** @line 792 */
(function () {
	var r,
		c,
		t,
		x = this,
		Big2 = x.constructor,
		s = x.s,
		e = x.e,
		half = new Big2("0.5");
	if (!x.c[0]) return new Big2(x);
	if (s < 0) {
		throw Error(NAME + "No square root");
	}
	s = Math.sqrt(+stringify(x, true, true));
	if (s === 0 || s === 1 / 0) {
		c = x.c.join("");
		if (!((c.length + e) & 1)) c += "0";
		s = Math.sqrt(c);
		e = (((e + 1) / 2) | 0) - (e < 0 || e & 1);
		r = new Big2((s == 1 / 0 ? "5e" : (s = s.toExponential()).slice(0, s.indexOf("e") + 1)) + e);
	} else {
		r = new Big2(s + "");
	}
	e = r.e + (Big2.DP += 4);
	do {
		t = r;
		r = half.times(t.plus(x.div(t)));
	} while (t.c.slice(0, e).join("") !== r.c.slice(0, e).join(""));
	return round(r, (Big2.DP -= 4) + r.e + 1, Big2.RM);
});
/** @line 792 */
(function () {
	var r,
		e,
		t,
		n = this,
		i = n.constructor,
		f = n.s,
		u = n.e,
		o = new i("0.5");
	if (!n.c[0]) return new i(n);
	if (f < 0) throw Error(M + "No square root");
	((f = Math.sqrt(+D(n, !0, !0))),
		f === 0 || f === 1 / 0
			? ((e = n.c.join("")),
				(e.length + u) & 1 || (e += "0"),
				(f = Math.sqrt(e)),
				(u = (((u + 1) / 2) | 0) - (u < 0 || u & 1)),
				(r = new i((f == 1 / 0 ? "5e" : (f = f.toExponential()).slice(0, f.indexOf("e") + 1)) + u)))
			: (r = new i(f + "")),
		(u = r.e + (i.DP += 4)));
	do ((t = r), (r = o.times(t.plus(n.div(t)))));
	while (t.c.slice(0, u).join("") !== r.c.slice(0, u).join(""));
	return x(r, (i.DP -= 4) + r.e + 1, i.RM);
});
/** @line 792 */
(function () {
	var t,
		r,
		e,
		i = this.constructor,
		s = this.s,
		o = this.e,
		c = new i("0.5");
	if (!this.c[0]) return new i(this);
	if (s < 0) throw Error(n + "No square root");
	(0 === (s = Math.sqrt(+a(this, !0, !0))) || 1 / 0 === s
		? (((r = this.c.join("")).length + o) & 1 || (r += "0"),
			(o = (((o + 1) / 2) | 0) - (o < 0 || 1 & o)),
			(t = new i(
				(1 / 0 == (s = Math.sqrt(r))
					? "5e"
					: (s = s.toExponential()).slice(0, s.indexOf("e") + 1)) + o,
			)))
		: (t = new i(s + "")),
		(o = t.e + (i.DP += 4)));
	do ((e = t), (t = c.times(e.plus(this.div(e)))));
	while (e.c.slice(0, o).join("") !== t.c.slice(0, o).join(""));
	return l(t, (i.DP -= 4) + t.e + 1, i.RM);
});
/** @line 838 */
(function (y) {
	var c,
		x = this,
		Big2 = x.constructor,
		xc = x.c,
		yc = (y = new Big2(y)).c,
		a = xc.length,
		b = yc.length,
		i = x.e,
		j = y.e;
	y.s = x.s == y.s ? 1 : -1;
	if (!xc[0] || !yc[0]) {
		y.c = [(y.e = 0)];
		return y;
	}
	y.e = i + j;
	if (a < b) {
		c = xc;
		xc = yc;
		yc = c;
		j = a;
		a = b;
		b = j;
	}
	for (c = new Array((j = a + b)); j--;) c[j] = 0;
	for (i = b; i--;) {
		b = 0;
		for (j = a + i; j > i;) {
			b = c[j] + yc[i] * xc[j - i - 1] + b;
			c[j--] = b % 10;
			b = (b / 10) | 0;
		}
		c[j] = b;
	}
	if (b) ++y.e;
	else c.shift();
	for (i = c.length; !c[--i];) c.pop();
	y.c = c;
	return y;
});
/** @line 838 */
(function (r) {
	var e,
		t = this,
		n = t.constructor,
		i = t.c,
		f = (r = new n(r)).c,
		u = i.length,
		o = f.length,
		c = t.e,
		s = r.e;
	if (((r.s = t.s == r.s ? 1 : -1), !i[0] || !f[0])) return ((r.c = [(r.e = 0)]), r);
	for (
		r.e = c + s,
			u < o && ((e = i), (i = f), (f = e), (s = u), (u = o), (o = s)),
			e = new Array((s = u + o));
		s--;
	)
		e[s] = 0;
	for (c = o; c--;) {
		for (o = 0, s = u + c; s > c;)
			((o = e[s] + f[c] * i[s - c - 1] + o), (e[s--] = o % 10), (o = (o / 10) | 0));
		e[s] = o;
	}
	for (o ? ++r.e : e.shift(), c = e.length; !e[--c];) e.pop();
	return ((r.c = e), r);
});
/** @line 838 */
(function (t) {
	var r,
		e = this.constructor,
		i = this.c,
		n = (t = new e(t)).c,
		s = i.length,
		o = n.length,
		c = this.e,
		h = t.e;
	if (((t.s = this.s == t.s ? 1 : -1), !i[0] || !n[0])) return ((t.c = [(t.e = 0)]), t);
	for (
		t.e = c + h,
			s < o && ((r = i), (i = n), (n = r), (h = s), (s = o), (o = h)),
			r = Array((h = s + o));
		h--;
	)
		r[h] = 0;
	for (c = o; c--;) {
		for (o = 0, h = s + c; h > c;)
			((o = r[h] + n[c] * i[h - c - 1] + o), (r[h--] = o % 10), (o = (o / 10) | 0));
		r[h] = o;
	}
	for (o ? ++t.e : r.shift(), c = r.length; !r[--c];) r.pop();
	return ((t.c = r), t);
});
/** @line 913 */
(function (dp, rm) {
	var x = this,
		n = x.c[0];
	if (dp !== UNDEFINED) {
		if (dp !== ~~dp || dp < 0 || dp > MAX_DP) {
			throw Error(INVALID_DP);
		}
		x = round(new x.constructor(x), ++dp, rm);
		for (; x.c.length < dp;) x.c.push(0);
	}
	return stringify(x, true, !!n);
});
/** @line 913 */
(function (r, e) {
	var t = this,
		n = t.c[0];
	if (r !== w) {
		if (r !== ~~r || r < 0 || r > p) throw Error(A);
		for (t = x(new t.constructor(t), ++r, e); t.c.length < r;) t.c.push(0);
	}
	return D(t, !0, !!n);
});
/** @line 913 */
(function (t, r) {
	var e = this,
		i = e.c[0];
	if (void 0 !== t) {
		if (t !== ~~t || t < 0 || t > 1e6) throw Error(o);
		for (e = l(new e.constructor(e), ++t, r); e.c.length < t;) e.c.push(0);
	}
	return a(e, !0, !!i);
});
/** @line 939 */
(function (dp, rm) {
	var x = this,
		n = x.c[0];
	if (dp !== UNDEFINED) {
		if (dp !== ~~dp || dp < 0 || dp > MAX_DP) {
			throw Error(INVALID_DP);
		}
		x = round(new x.constructor(x), dp + x.e + 1, rm);
		for (dp = dp + x.e + 1; x.c.length < dp;) x.c.push(0);
	}
	return stringify(x, false, !!n);
});
/** @line 939 */
(function (r, e) {
	var t = this,
		n = t.c[0];
	if (r !== w) {
		if (r !== ~~r || r < 0 || r > p) throw Error(A);
		for (t = x(new t.constructor(t), r + t.e + 1, e), r = r + t.e + 1; t.c.length < r;) t.c.push(0);
	}
	return D(t, !1, !!n);
});
/** @line 939 */
(function (t, r) {
	var e = this,
		i = e.c[0];
	if (void 0 !== t) {
		if (t !== ~~t || t < 0 || t > 1e6) throw Error(o);
		for (e = l(new e.constructor(e), t + e.e + 1, r), t = t + e.e + 1; e.c.length < t;) e.c.push(0);
	}
	return a(e, !1, !!i);
});
/** @line 963 */
(function () {
	var x = this,
		Big2 = x.constructor;
	return stringify(x, x.e <= Big2.NE || x.e >= Big2.PE, !!x.c[0]);
});
/** @line 963 */
(function () {
	var t = this.constructor;
	return a(this, this.e <= t.NE || this.e >= t.PE, !!this.c[0]);
});
/** @line 977 */
(function () {
	var n = +stringify(this, true, true);
	if (this.constructor.strict === true && !this.eq(n.toString())) {
		throw Error(NAME + "Imprecise conversion");
	}
	return n;
});
/** @line 977 */
(function () {
	var r = +D(this, !0, !0);
	if (this.constructor.strict === !0 && !this.eq(r.toString()))
		throw Error(M + "Imprecise conversion");
	return r;
});
/** @line 977 */
(function () {
	var t = +a(this, !0, !0);
	if (!0 === this.constructor.strict && !this.eq(t.toString()))
		throw Error(n + "Imprecise conversion");
	return t;
});
/** @line 995 */
(function (sd, rm) {
	var x = this,
		Big2 = x.constructor,
		n = x.c[0];
	if (sd !== UNDEFINED) {
		if (sd !== ~~sd || sd < 1 || sd > MAX_DP) {
			throw Error(INVALID + "precision");
		}
		x = round(new Big2(x), sd, rm);
		for (; x.c.length < sd;) x.c.push(0);
	}
	return stringify(x, sd <= x.e || x.e <= Big2.NE || x.e >= Big2.PE, !!n);
});
/** @line 995 */
(function (r, e) {
	var t = this,
		n = t.constructor,
		i = t.c[0];
	if (r !== w) {
		if (r !== ~~r || r < 1 || r > p) throw Error(b + "precision");
		for (t = x(new n(t), r, e); t.c.length < r;) t.c.push(0);
	}
	return D(t, r <= t.e || t.e <= n.NE || t.e >= n.PE, !!i);
});
/** @line 995 */
(function (t, r) {
	var e = this,
		i = e.constructor,
		n = e.c[0];
	if (void 0 !== t) {
		if (t !== ~~t || t < 1 || t > 1e6) throw Error(s + "precision");
		for (e = l(new i(e), t, r); e.c.length < t;) e.c.push(0);
	}
	return a(e, t <= e.e || e.e <= i.NE || e.e >= i.PE, !!n);
});
/** @line 1018 */
(function () {
	var x = this,
		Big2 = x.constructor;
	if (Big2.strict === true) {
		throw Error(NAME + "valueOf disallowed");
	}
	return stringify(x, x.e <= Big2.NE || x.e >= Big2.PE, true);
});
/** @line 1018 */
(function () {
	var r = this,
		e = r.constructor;
	if (e.strict === !0) throw Error(M + "valueOf disallowed");
	return D(r, r.e <= e.NE || r.e >= e.PE, !0);
});
/** @line 1018 */
(function () {
	var t = this.constructor;
	if (!0 === t.strict) throw Error(n + "valueOf disallowed");
	return a(this, this.e <= t.NE || this.e >= t.PE, !0);
});
