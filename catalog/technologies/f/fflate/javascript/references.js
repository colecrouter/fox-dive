// Reference data only. Adapted from readable and minified builds, with isolated function wrappers and formatting.
// See REFERENCES-LICENSE.txt for upstream notices.
/**
 * @package fflate
 * @version 0.8.4
 * @source https://unpkg.com/fflate@0.8.4/esm/browser.js
 * @license MIT
 */
/** @line 11 */
(function (c, id, msg, cb) {
	var w = new Worker(
		ch2[id] ||
			(ch2[id] = URL.createObjectURL(
				new Blob(
					[
						c +
							';addEventListener("error",function(e){e=e.error;postMessage({$e$:[e.message,e.code,e.stack]})})',
					],
					{ type: "text/javascript" },
				),
			)),
	);
	w.onmessage = function (e) {
		var d = e.data,
			ed = d.$e$;
		if (ed) {
			var err2 = new Error(ed[0]);
			err2["code"] = ed[1];
			err2.stack = ed[2];
			cb(err2, null);
		} else cb(null, d);
	};
	w.postMessage(msg);
	return w;
});
/** @line 11 */
(function (t, r, n, e) {
	var i = new Worker(
		Dt[r] ||
			(Dt[r] = URL.createObjectURL(
				new Blob(
					[
						t +
							';addEventListener("error",function(e){e=e.error;postMessage({$e$:[e.message,e.code,e.stack]})})',
					],
					{ type: "text/javascript" },
				),
			)),
	);
	return (
		(i.onmessage = function (a) {
			var o = a.data,
				f = o.$e$;
			if (f) {
				var l = new Error(f[0]);
				((l.code = f[1]), (l.stack = f[2]), e(l, null));
			} else e(null, o);
		}),
		i.postMessage(n),
		i
	);
});
/** @line 11 */
(function (t, n, r, i) {
	var e = new Worker(
		s[n] ||
			(s[n] = URL.createObjectURL(
				new Blob(
					[
						t +
							';addEventListener("error",function(e){e=e.error;postMessage({$e$:[e.message,e.code,e.stack]})})',
					],
					{ type: "text/javascript" },
				),
			)),
	);
	return (
		(e.onmessage = function (t) {
			var n = t.data,
				r = n.$e$;
			if (r) {
				var e = Error(r[0]);
				((e.code = r[1]), (e.stack = r[2]), i(e, null));
			} else i(null, n);
		}),
		e.postMessage(r),
		e
	);
});
/** @line 15 */
(function (e) {
	var d = e.data,
		ed = d.$e$;
	if (ed) {
		var err2 = new Error(ed[0]);
		err2["code"] = ed[1];
		err2.stack = ed[2];
		cb(err2, null);
	} else cb(null, d);
});
/** @line 15 */
(function (a) {
	var o = a.data,
		f = o.$e$;
	if (f) {
		var l = new Error(f[0]);
		((l.code = f[1]), (l.stack = f[2]), e(l, null));
	} else e(null, o);
});
/** @line 15 */
(function (t) {
	var n = t.data,
		r = n.$e$;
	if (r) {
		var e = Error(r[0]);
		((e.code = r[1]), (e.stack = r[2]), i(e, null));
	} else i(null, n);
});
/** @line 39 */
(function (eb, start) {
	var b = new u16(31);
	for (var i2 = 0; i2 < 31; ++i2) {
		b[i2] = start += 1 << eb[i2 - 1];
	}
	var r = new i32(b[30]);
	for (var i2 = 1; i2 < 30; ++i2) {
		for (var j = b[i2]; j < b[i2 + 1]; ++j) {
			r[j] = ((j - b[i2]) << 5) | i2;
		}
	}
	return { b, r };
});
/** @line 39 */
(function (t, r) {
	for (var n = new d(31), e = 0; e < 31; ++e) n[e] = r += 1 << t[e - 1];
	for (var i = new qr(n[30]), e = 1; e < 30; ++e)
		for (var a = n[e]; a < n[e + 1]; ++a) i[a] = ((a - n[e]) << 5) | e;
	return { b: n, r: i };
});
/** @line 69 */
(function (cd, mb, r) {
	var s = cd.length;
	var i2 = 0;
	var l = new u16(mb);
	for (; i2 < s; ++i2) {
		if (cd[i2]) ++l[cd[i2] - 1];
	}
	var le = new u16(mb);
	for (i2 = 1; i2 < mb; ++i2) {
		le[i2] = (le[i2 - 1] + l[i2 - 1]) << 1;
	}
	var co;
	if (r) {
		co = new u16(1 << mb);
		var rvb = 15 - mb;
		for (i2 = 0; i2 < s; ++i2) {
			if (cd[i2]) {
				var sv = (i2 << 4) | cd[i2];
				var r_1 = mb - cd[i2];
				var v = le[cd[i2] - 1]++ << r_1;
				for (var m = v | ((1 << r_1) - 1); v <= m; ++v) {
					co[rev[v] >> rvb] = sv;
				}
			}
		}
	} else {
		co = new u16(s);
		for (i2 = 0; i2 < s; ++i2) {
			if (cd[i2]) {
				co[i2] = rev[le[cd[i2] - 1]++] >> (15 - cd[i2]);
			}
		}
	}
	return co;
});
/** @line 69 */
(function (t, r, n) {
	for (var e = t.length, i = 0, a = new d(r); i < e; ++i) t[i] && ++a[t[i] - 1];
	var o = new d(r);
	for (i = 1; i < r; ++i) o[i] = (o[i - 1] + a[i - 1]) << 1;
	var f;
	if (n) {
		f = new d(1 << r);
		var l = 15 - r;
		for (i = 0; i < e; ++i)
			if (t[i])
				for (
					var s = (i << 4) | t[i], h = r - t[i], u = o[t[i] - 1]++ << h, v = u | ((1 << h) - 1);
					u <= v;
					++u
				)
					f[Zr[u] >> l] = s;
	} else for (f = new d(e), i = 0; i < e; ++i) t[i] && (f[i] = Zr[o[t[i] - 1]++] >> (15 - t[i]));
	return f;
});
/** @line 69 */
(function (t, n, r) {
	for (var i, e = t.length, o = 0, s = new u(n); o < e; ++o) t[o] && ++s[t[o] - 1];
	var a = new u(n);
	for (o = 1; o < n; ++o) a[o] = (a[o - 1] + s[o - 1]) << 1;
	if (r) {
		i = new u(1 << n);
		var f = 15 - n;
		for (o = 0; o < e; ++o)
			if (t[o])
				for (
					var h = (o << 4) | t[o], c = n - t[o], l = a[t[o] - 1]++ << c, p = l | ((1 << c) - 1);
					l <= p;
					++l
				)
					i[z[l] >> f] = h;
	} else for (i = new u(e), o = 0; o < e; ++o) t[o] && (i[o] = z[a[t[o] - 1]++] >> (15 - t[o]));
	return i;
});
/** @line 137 */
(function (a) {
	var m = a[0];
	for (var i2 = 1; i2 < a.length; ++i2) {
		if (a[i2] > m) m = a[i2];
	}
	return m;
});
/** @line 137 */
(function (t) {
	for (var r = t[0], n = 1; n < t.length; ++n) t[n] > r && (r = t[n]);
	return r;
});
/** @line 146 */
(function (d, p, m) {
	var o = (p / 8) | 0;
	return ((d[o] | (d[o + 1] << 8)) >> (p & 7)) & m;
});
/** @line 146 */
(function (t, n, r) {
	var i = (n / 8) | 0;
	return ((t[i] | (t[i + 1] << 8)) >> (7 & n)) & r;
});
/** @line 151 */
(function (d, p) {
	var o = (p / 8) | 0;
	return (d[o] | (d[o + 1] << 8) | (d[o + 2] << 16)) >> (p & 7);
});
/** @line 151 */
(function (t, n) {
	var r = (n / 8) | 0;
	return (t[r] | (t[r + 1] << 8) | (t[r + 2] << 16)) >> (7 & n);
});
/** @line 159 */
(function (v, s, e) {
	if (s == null || s < 0) s = 0;
	if (e == null || e > v.length) e = v.length;
	return new u8(v.subarray(s, e));
});
/** @line 159 */
(function (t, r, n) {
	return (
		(r == null || r < 0) && (r = 0),
		(n == null || n > t.length) && (n = t.length),
		new M(t.subarray(r, n))
	);
});
/** @line 159 */
(function (t, n, r) {
	return (
		(null == n || n < 0) && (n = 0),
		(null == r || r > t.length) && (r = t.length),
		new f(t.subarray(n, r))
	);
});
/** @line 207 */
(function (ind, msg, nt) {
	var e = new Error(msg || ec[ind]);
	e.code = ind;
	if (Error.captureStackTrace) Error.captureStackTrace(e, err);
	if (!nt) throw e;
	return e;
});
/** @line 207 */
(function (t, r, n) {
	var e = new Error(r || Gt[t]);
	if (((e.code = t), Error.captureStackTrace && Error.captureStackTrace(e, c), !n)) throw e;
	return e;
});
/** @line 207 */
(function (t, n, r) {
	var i = Error(n || j[t]);
	if (((i.code = t), Error.captureStackTrace && Error.captureStackTrace(i, Z), !r)) throw i;
	return i;
});
/** @line 217 */
(function (dat, st, buf, dict) {
	var sl = dat.length,
		dl = dict ? dict.length : 0,
		tbts = sl * 8;
	var noBuf = !buf,
		fst = st.i;
	var resize = noBuf || fst != 2;
	var final = st.f || 0,
		pos = st.p || 0,
		bt = st.b || 0,
		lm = st.l,
		dm = st.d,
		lbt = st.m,
		dbt = st.n;
	if (!sl || (final && !lm)) return noBuf ? new u8(0) : buf.subarray(0, st.b || 0);
	if (noBuf) buf = new u8(sl * 3);
	var cbuf = function (l2) {
		var bl = buf.length;
		if (l2 > bl) {
			var nbuf = new u8(Math.max(bl * 2, l2));
			nbuf.set(buf);
			buf = nbuf;
		}
	};
	do {
		if (!lm) {
			final = bits(dat, pos, 1);
			var type = bits(dat, pos + 1, 3);
			pos += 3;
			if (!type) {
				var s = shft(pos) + 4,
					l = dat[s - 4] | (dat[s - 3] << 8),
					t = s + l;
				if (t > sl) {
					if (fst) err(0);
					break;
				}
				if (resize) cbuf(bt + l);
				buf.set(dat.subarray(s, Math.min(t, s + buf.length - bt)), bt);
				((st.b = bt += l), (st.p = pos = t * 8), (st.f = final));
				continue;
			} else if (type == 1) ((lm = flrm), (dm = fdrm), (lbt = 9), (dbt = 5));
			else if (type == 2) {
				var hLit = bits(dat, pos, 31) + 257,
					hcLen = bits(dat, pos + 10, 15) + 4;
				var tl = hLit + bits(dat, pos + 5, 31) + 1;
				pos += 14;
				var ldt = new u8(tl);
				var clt = new u8(19);
				for (var i2 = 0; i2 < hcLen; ++i2) {
					clt[clim[i2]] = bits(dat, pos + i2 * 3, 7);
				}
				pos += hcLen * 3;
				var clb = max(clt),
					clbmsk = (1 << clb) - 1;
				var clm = hMap(clt, clb, 1);
				for (var i2 = 0; i2 < tl;) {
					var r = clm[bits(dat, pos, clbmsk)];
					pos += r & 15;
					var s = r >> 4;
					if (s < 16) {
						ldt[i2++] = s;
					} else {
						var c = 0,
							n = 0;
						if (s == 16) ((n = 3 + bits(dat, pos, 3)), (pos += 2), (c = ldt[i2 - 1]));
						else if (s == 17) ((n = 3 + bits(dat, pos, 7)), (pos += 3));
						else if (s == 18) ((n = 11 + bits(dat, pos, 127)), (pos += 7));
						while (n--) ldt[i2++] = c;
					}
				}
				var lt = ldt.subarray(0, hLit),
					dt = ldt.subarray(hLit);
				lbt = max(lt);
				dbt = max(dt);
				lm = hMap(lt, lbt, 1);
				dm = hMap(dt, dbt, 1);
			} else err(1);
			if (pos > tbts) {
				if (fst) err(0);
				break;
			}
		}
		if (resize) cbuf(bt + 131072);
		var lms = (1 << lbt) - 1,
			dms = (1 << dbt) - 1;
		var lpos = pos;
		for (; ; lpos = pos) {
			var c = lm[bits16(dat, pos) & lms],
				sym = c >> 4;
			pos += c & 15;
			if (pos > tbts) {
				if (fst) err(0);
				break;
			}
			if (!c) err(2);
			if (sym < 256) buf[bt++] = sym;
			else if (sym == 256) {
				((lpos = pos), (lm = null));
				break;
			} else {
				var add = sym - 254;
				if (sym > 264) {
					var i2 = sym - 257,
						b = fleb[i2];
					add = bits(dat, pos, (1 << b) - 1) + fl[i2];
					pos += b;
				}
				var d = dm[bits16(dat, pos) & dms],
					dsym = d >> 4;
				if (!d) err(3);
				pos += d & 15;
				var dt = fd[dsym];
				if (dsym > 3) {
					var b = fdeb[dsym];
					((dt += bits16(dat, pos) & ((1 << b) - 1)), (pos += b));
				}
				if (pos > tbts) {
					if (fst) err(0);
					break;
				}
				if (resize) cbuf(bt + 131072);
				var end = bt + add;
				if (bt < dt) {
					var shift = dl - dt,
						dend = Math.min(dt, end);
					if (shift + bt < 0) err(3);
					for (; bt < dend; ++bt) buf[bt] = dict[shift + bt];
				}
				for (; bt < end; ++bt) buf[bt] = buf[bt - dt];
			}
		}
		((st.l = lm), (st.p = lpos), (st.b = bt), (st.f = final));
		if (lm) ((final = 1), (st.m = lbt), (st.d = dm), (st.n = dbt));
	} while (!final && (resize || bt < buf.length));
	return bt != buf.length && noBuf ? slc(buf, 0, bt) : buf.subarray(0, bt);
});
/** @line 217 */
(function (t, r, n, e) {
	var i = t.length,
		a = e ? e.length : 0,
		o = i * 8,
		f = !n,
		l = r.i,
		s = f || l != 2,
		h = r.f || 0,
		u = r.p || 0,
		v = r.b || 0,
		U = r.l,
		y = r.d,
		z = r.m,
		A = r.n;
	if (!i || (h && !U)) return f ? new M(0) : n.subarray(0, r.b || 0);
	f && (n = new M(i * 3));
	var g = function (Ir) {
		var Br = n.length;
		if (Ir > Br) {
			var Hr = new M(Math.max(Br * 2, Ir));
			(Hr.set(n), (n = Hr));
		}
	};
	do {
		if (!U) {
			h = K(t, u, 1);
			var x = K(t, u + 1, 3);
			if (((u += 3), x))
				if (x == 1) ((U = Ot), (y = Et), (z = 9), (A = 5));
				else if (x == 2) {
					var Z = K(t, u, 31) + 257,
						F = K(t, u + 10, 15) + 4,
						w = Z + K(t, u + 5, 31) + 1;
					u += 14;
					for (var q = new M(w), m = new M(19), I = 0; I < F; ++I) m[Or[I]] = K(t, u + I * 3, 7);
					u += F * 3;
					for (var $ = Rr(m), N = (1 << $) - 1, T = Q(m, $, 1), I = 0; I < w;) {
						var E = T[K(t, u, N)];
						u += E & 15;
						var S = E >> 4;
						if (S < 16) q[I++] = S;
						else {
							var G = 0,
								C = 0;
							for (
								S == 16
									? ((C = 3 + K(t, u, 3)), (u += 2), (G = q[I - 1]))
									: S == 17
										? ((C = 3 + K(t, u, 7)), (u += 3))
										: S == 18 && ((C = 11 + K(t, u, 127)), (u += 7));
								C--;
							)
								q[I++] = G;
						}
					}
					var j = q.subarray(0, Z),
						L = q.subarray(Z);
					((z = Rr(j)), (A = Rr(L)), (U = Q(j, z, 1)), (y = Q(L, A, 1)));
				} else c(1);
			else {
				var S = Ar(u) + 4,
					D = t[S - 4] | (t[S - 3] << 8),
					p = S + D;
				if (p > i) {
					l && c(0);
					break;
				}
				(s && g(v + D),
					n.set(t.subarray(S, Math.min(p, S + n.length - v)), v),
					(r.b = v += D),
					(r.p = u = p * 8),
					(r.f = h));
				continue;
			}
			if (u > o) {
				l && c(0);
				break;
			}
		}
		s && g(v + 131072);
		for (var nr = (1 << z) - 1, R = (1 << A) - 1, b = u; ; b = u) {
			var G = U[Vr(t, u) & nr],
				V = G >> 4;
			if (((u += G & 15), u > o)) {
				l && c(0);
				break;
			}
			if ((G || c(2), V < 256)) n[v++] = V;
			else if (V == 256) {
				((b = u), (U = null));
				break;
			} else {
				var W = V - 254;
				if (V > 264) {
					var I = V - 257,
						P = xr[I];
					((W = K(t, u, (1 << P) - 1) + lt[I]), (u += P));
				}
				var _ = y[Vr(t, u) & R],
					vr = _ >> 4;
				(_ || c(3), (u += _ & 15));
				var L = It[vr];
				if (vr > 3) {
					var P = zr[vr];
					((L += Vr(t, u) & ((1 << P) - 1)), (u += P));
				}
				if (u > o) {
					l && c(0);
					break;
				}
				s && g(v + 131072);
				var cr = v + W;
				if (v < L) {
					var Lr = a - L,
						Pr = Math.min(L, cr);
					for (Lr + v < 0 && c(3); v < Pr; ++v) n[v] = e[Lr + v];
				}
				for (; v < cr; ++v) n[v] = n[v - L];
			}
		}
		((r.l = U), (r.p = b), (r.b = v), (r.f = h), U && ((h = 1), (r.m = z), (r.d = y), (r.n = A)));
	} while (!h && (s || v < n.length));
	return v != n.length && f ? k(n, 0, v) : n.subarray(0, v);
});
/** @line 217 */
(function (t, n, r, i) {
	var e = t.length,
		o = i ? i.length : 0,
		s = 8 * e,
		a = !r,
		u = n.i,
		h = a || 2 != u,
		v = n.f || 0,
		d = n.p || 0,
		y = n.b || 0,
		m = n.l,
		w = n.d,
		z = n.m,
		k = n.n;
	if (!e || (v && !m)) return a ? new f(0) : r.subarray(0, n.b || 0);
	a && (r = new f(3 * e));
	var M = function (t) {
		var n = r.length;
		if (t > n) {
			var i = new f(Math.max(2 * n, t));
			(i.set(r), (r = i));
		}
	};
	do {
		if (!m) {
			v = I(t, d, 1);
			var S = I(t, d + 1, 3);
			if (((d += 3), S))
				if (1 == S) ((m = A), (w = C), (z = 9), (k = 5));
				else if (2 == S) {
					var D = I(t, d, 31) + 257,
						E = I(t, d + 10, 15) + 4,
						j = D + I(t, d + 5, 31) + 1;
					d += 14;
					for (var $ = new f(j), q = new f(19), G = 0; G < E; ++G) q[p[G]] = I(t, d + 3 * G, 7);
					d += 3 * E;
					for (var L = T(q), B = (1 << L) - 1, H = x(q, L, 1), G = 0; G < j;) {
						var P = H[I(t, d, B)];
						d += 15 & P;
						var N = P >> 4;
						if (N < 16) $[G++] = N;
						else {
							var R = 0,
								V = 0;
							for (
								16 == N
									? ((V = 3 + I(t, d, 3)), (d += 2), (R = $[G - 1]))
									: 17 == N
										? ((V = 3 + I(t, d, 7)), (d += 3))
										: 18 == N && ((V = 11 + I(t, d, 127)), (d += 7));
								V--;
							)
								$[G++] = R;
						}
					}
					var W = $.subarray(0, D),
						Y = $.subarray(D);
					((z = T(W)), (k = T(Y)), (m = x(W, z, 1)), (w = x(Y, k, 1)));
				} else Z(1);
			else {
				var N = O(d) + 4,
					J = t[N - 4] | (t[N - 3] << 8),
					K = N + J;
				if (K > e) {
					u && Z(0);
					break;
				}
				(h && M(y + J),
					r.set(t.subarray(N, Math.min(K, N + r.length - y)), y),
					(n.b = y += J),
					(n.p = d = 8 * K),
					(n.f = v));
				continue;
			}
			if (d > s) {
				u && Z(0);
				break;
			}
		}
		h && M(y + 131072);
		for (var Q = (1 << z) - 1, X = (1 << k) - 1, _ = d; ; _ = d) {
			var R = m[U(t, d) & Q],
				tt = R >> 4;
			if ((d += 15 & R) > s) {
				u && Z(0);
				break;
			}
			if ((R || Z(2), tt < 256)) r[y++] = tt;
			else if (256 == tt) {
				((_ = d), (m = null));
				break;
			} else {
				var tn = tt - 254;
				if (tt > 264) {
					var G = tt - 257,
						tr = c[G];
					((tn = I(t, d, (1 << tr) - 1) + g[G]), (d += tr));
				}
				var ti = w[U(t, d) & X],
					te = ti >> 4;
				(ti || Z(3), (d += 15 & ti));
				var Y = b[te];
				if (te > 3) {
					var tr = l[te];
					((Y += U(t, d) & ((1 << tr) - 1)), (d += tr));
				}
				if (d > s) {
					u && Z(0);
					break;
				}
				h && M(y + 131072);
				var to = y + tn;
				if (y < Y) {
					var ts = o - Y,
						ta = Math.min(Y, to);
					for (ts + y < 0 && Z(3); y < ta; ++y) r[y] = i[ts + y];
				}
				for (; y < to; ++y) r[y] = r[y - Y];
			}
		}
		((n.l = m), (n.p = _), (n.b = y), (n.f = v), m && ((v = 1), (n.m = z), (n.d = w), (n.n = k)));
	} while (!v && (h || y < r.length));
	return y != r.length && a ? F(r, 0, y) : r.subarray(0, y);
});
/** @line 233 */
(function (l2) {
	var bl = buf.length;
	if (l2 > bl) {
		var nbuf = new u8(Math.max(bl * 2, l2));
		nbuf.set(buf);
		buf = nbuf;
	}
});
/** @line 233 */
(function (Ir) {
	var Br = n.length;
	if (Ir > Br) {
		var Hr = new M(Math.max(Br * 2, Ir));
		(Hr.set(n), (n = Hr));
	}
});
/** @line 233 */
(function (t) {
	var n = r.length;
	if (t > n) {
		var i = new f(Math.max(2 * n, t));
		(i.set(r), (r = i));
	}
});
/** @line 396 */
(function (d, p, v) {
	v <<= p & 7;
	var o = (p / 8) | 0;
	d[o] |= v;
	d[o + 1] |= v >> 8;
});
/** @line 396 */
(function (t, r, n) {
	n <<= r & 7;
	var e = (r / 8) | 0;
	((t[e] |= n), (t[e + 1] |= n >> 8));
});
/** @line 396 */
(function (t, n, r) {
	r <<= 7 & n;
	var i = (n / 8) | 0;
	((t[i] |= r), (t[i + 1] |= r >> 8));
});
/** @line 403 */
(function (d, p, v) {
	v <<= p & 7;
	var o = (p / 8) | 0;
	d[o] |= v;
	d[o + 1] |= v >> 8;
	d[o + 2] |= v >> 16;
});
/** @line 403 */
(function (t, r, n) {
	n <<= r & 7;
	var e = (r / 8) | 0;
	((t[e] |= n), (t[e + 1] |= n >> 8), (t[e + 2] |= n >> 16));
});
/** @line 403 */
(function (t, n, r) {
	r <<= 7 & n;
	var i = (n / 8) | 0;
	((t[i] |= r), (t[i + 1] |= r >> 8), (t[i + 2] |= r >> 16));
});
/** @line 411 */
(function (d, mb) {
	var t = [];
	for (var i2 = 0; i2 < d.length; ++i2) {
		if (d[i2]) t.push({ s: i2, f: d[i2] });
	}
	var s = t.length;
	var t2 = t.slice();
	if (s <= 1) {
		var c = s && t[0].s;
		var v = new u8(c + 1);
		v[c] = 1;
		return { t: v, l: 1 };
	}
	t.sort(function (a, b) {
		return a.f - b.f;
	});
	t.push({ s: -1, f: 25001 });
	var l = t[0],
		r = t[1],
		i0 = 0,
		i1 = 1,
		i22 = 2;
	t[0] = { s: -1, f: l.f + r.f, l, r };
	while (i1 != s - 1) {
		l = t[t[i0].f < t[i22].f ? i0++ : i22++];
		r = t[i0 != i1 && t[i0].f < t[i22].f ? i0++ : i22++];
		t[i1++] = { s: -1, f: l.f + r.f, l, r };
	}
	var maxSym = t2[0].s;
	for (var i2 = 1; i2 < s; ++i2) {
		if (t2[i2].s > maxSym) maxSym = t2[i2].s;
	}
	var tr = new u16(maxSym + 1);
	var mbt = ln(t[i1 - 1], tr, 0);
	if (mbt > mb) {
		var i2 = 0,
			dt = 0;
		var lft = mbt - mb,
			cst = 1 << lft;
		t2.sort(function (a, b) {
			return tr[b.s] - tr[a.s] || a.f - b.f;
		});
		for (; i2 < s; ++i2) {
			var i2_1 = t2[i2].s;
			if (tr[i2_1] > mb) {
				dt += cst - (1 << (mbt - tr[i2_1]));
				tr[i2_1] = mb;
			} else break;
		}
		dt >>= lft;
		while (dt > 0) {
			var i2_2 = t2[i2].s;
			if (tr[i2_2] < mb) dt -= 1 << (mb - tr[i2_2]++ - 1);
			else ++i2;
		}
		for (; i2 >= 0 && dt; --i2) {
			var i2_3 = t2[i2].s;
			if (tr[i2_3] == mb) {
				--tr[i2_3];
				++dt;
			}
		}
		mbt = mb;
	}
	return { t: new u8(tr), l: mbt };
});
/** @line 411 */
(function (t, r) {
	for (var n = [], e = 0; e < t.length; ++e) t[e] && n.push({ s: e, f: t[e] });
	var i = n.length,
		a = n.slice();
	if (i <= 1) {
		var o = i && n[0].s,
			f = new M(o + 1);
		return ((f[o] = 1), { t: f, l: 1 });
	}
	(n.sort(function (Z, F) {
		return Z.f - F.f;
	}),
		n.push({ s: -1, f: 25001 }));
	var l = n[0],
		s = n[1],
		h = 0,
		u = 1,
		v = 2;
	for (n[0] = { s: -1, f: l.f + s.f, l, r: s }; u != i - 1;)
		((l = n[n[h].f < n[v].f ? h++ : v++]),
			(s = n[h != u && n[h].f < n[v].f ? h++ : v++]),
			(n[u++] = { s: -1, f: l.f + s.f, l, r: s }));
	for (var U = a[0].s, e = 1; e < i; ++e) a[e].s > U && (U = a[e].s);
	var y = new d(U + 1),
		z = dr(n[u - 1], y, 0);
	if (z > r) {
		var e = 0,
			A = 0,
			g = z - r,
			x = 1 << g;
		for (
			a.sort(function (F, w) {
				return y[w.s] - y[F.s] || F.f - w.f;
			});
			e < i;
			++e
		) {
			var S = a[e].s;
			if (y[S] > r) ((A += x - (1 << (z - y[S]))), (y[S] = r));
			else break;
		}
		for (A >>= g; A > 0;) {
			var D = a[e].s;
			y[D] < r ? (A -= 1 << (r - y[D]++ - 1)) : ++e;
		}
		for (; e >= 0 && A; --e) {
			var p = a[e].s;
			y[p] == r && (--y[p], ++A);
		}
		z = r;
	}
	return { t: new M(y), l: z };
});
/** @line 488 */
(function (n, l, d) {
	return n.s == -1 ? Math.max(ln(n.l, l, d + 1), ln(n.r, l, d + 1)) : (l[n.s] = d);
});
/** @line 488 */
(function (t, n, r) {
	return -1 == t.s ? Math.max(B(t.l, n, r + 1), B(t.r, n, r + 1)) : (n[t.s] = r);
});
/** @line 494 */
(function (c) {
	var s = c.length;
	while (s && !c[--s]);
	var cl = new u16(++s);
	var cli = 0,
		cln = c[0],
		cls = 1;
	var w = function (v) {
		cl[cli++] = v;
	};
	for (var i2 = 1; i2 <= s; ++i2) {
		if (c[i2] == cln && i2 != s) ++cls;
		else {
			if (!cln && cls > 2) {
				for (; cls > 138; cls -= 138) w(32754);
				if (cls > 2) {
					w(cls > 10 ? ((cls - 11) << 5) | 28690 : ((cls - 3) << 5) | 12305);
					cls = 0;
				}
			} else if (cls > 3) {
				(w(cln), --cls);
				for (; cls > 6; cls -= 6) w(8304);
				if (cls > 2) (w(((cls - 3) << 5) | 8208), (cls = 0));
			}
			while (cls--) w(cln);
			cls = 1;
			cln = c[i2];
		}
	}
	return { c: cl.subarray(0, cli), n: s };
});
/** @line 494 */
(function (t) {
	for (var r = t.length; r && !t[--r];);
	for (
		var n = new d(++r),
			e = 0,
			i = t[0],
			a = 1,
			o = function (l) {
				n[e++] = l;
			},
			f = 1;
		f <= r;
		++f
	)
		if (t[f] == i && f != r) ++a;
		else {
			if (!i && a > 2) {
				for (; a > 138; a -= 138) o(32754);
				a > 2 && (o(a > 10 ? ((a - 11) << 5) | 28690 : ((a - 3) << 5) | 12305), (a = 0));
			} else if (a > 3) {
				for (o(i), --a; a > 6; a -= 6) o(8304);
				a > 2 && (o(((a - 3) << 5) | 8208), (a = 0));
			}
			for (; a--;) o(i);
			((a = 1), (i = t[f]));
		}
	return { c: n.subarray(0, e), n: r };
});
/** @line 531 */
(function (cf, cl) {
	var l = 0;
	for (var i2 = 0; i2 < cl.length; ++i2) l += cf[i2] * cl[i2];
	return l;
});
/** @line 531 */
(function (t, r) {
	for (var n = 0, e = 0; e < r.length; ++e) n += t[e] * r[e];
	return n;
});
/** @line 539 */
(function (out, pos, dat) {
	var s = dat.length;
	var o = shft(pos + 2);
	out[o] = s;
	out[o + 1] = s >> 8;
	out[o + 2] = out[o] ^ 255;
	out[o + 3] = out[o + 1] ^ 255;
	for (var i2 = 0; i2 < s; ++i2) out[o + i2 + 4] = dat[i2];
	return (o + 4 + s) * 8;
});
/** @line 539 */
(function (t, r, n) {
	var e = n.length,
		i = Ar(r + 2);
	((t[i] = e), (t[i + 1] = e >> 8), (t[i + 2] = t[i] ^ 255), (t[i + 3] = t[i + 1] ^ 255));
	for (var a = 0; a < e; ++a) t[i + a + 4] = n[a];
	return (i + 4 + e) * 8;
});
/** @line 539 */
(function (t, n, r) {
	var i = r.length,
		e = O(n + 2);
	((t[e] = i), (t[e + 1] = i >> 8), (t[e + 2] = 255 ^ t[e]), (t[e + 3] = 255 ^ t[e + 1]));
	for (var o = 0; o < i; ++o) t[e + o + 4] = r[o];
	return (e + 4 + i) * 8;
});
/** @line 553 */
(function (dat, out, final, syms, lf, df, eb, li, bs, bl, p) {
	wbits(out, p++, final);
	++lf[256];
	var _a2 = hTree(lf, 15),
		dlt = _a2.t,
		mlb = _a2.l;
	var _b2 = hTree(df, 15),
		ddt = _b2.t,
		mdb = _b2.l;
	var _c = lc(dlt),
		lclt = _c.c,
		nlc = _c.n;
	var _d = lc(ddt),
		lcdt = _d.c,
		ndc = _d.n;
	var lcfreq = new u16(19);
	for (var i2 = 0; i2 < lclt.length; ++i2) ++lcfreq[lclt[i2] & 31];
	for (var i2 = 0; i2 < lcdt.length; ++i2) ++lcfreq[lcdt[i2] & 31];
	var _e = hTree(lcfreq, 7),
		lct = _e.t,
		mlcb = _e.l;
	var nlcc = 19;
	for (; nlcc > 4 && !lct[clim[nlcc - 1]]; --nlcc);
	var flen = (bl + 5) << 3;
	var ftlen = clen(lf, flt) + clen(df, fdt) + eb;
	var dtlen =
		clen(lf, dlt) +
		clen(df, ddt) +
		eb +
		14 +
		3 * nlcc +
		clen(lcfreq, lct) +
		2 * lcfreq[16] +
		3 * lcfreq[17] +
		7 * lcfreq[18];
	if (bs >= 0 && flen <= ftlen && flen <= dtlen) return wfblk(out, p, dat.subarray(bs, bs + bl));
	var lm, ll, dm, dl;
	(wbits(out, p, 1 + (dtlen < ftlen)), (p += 2));
	if (dtlen < ftlen) {
		((lm = hMap(dlt, mlb, 0)), (ll = dlt), (dm = hMap(ddt, mdb, 0)), (dl = ddt));
		var llm = hMap(lct, mlcb, 0);
		wbits(out, p, nlc - 257);
		wbits(out, p + 5, ndc - 1);
		wbits(out, p + 10, nlcc - 4);
		p += 14;
		for (var i2 = 0; i2 < nlcc; ++i2) wbits(out, p + 3 * i2, lct[clim[i2]]);
		p += 3 * nlcc;
		var lcts = [lclt, lcdt];
		for (var it = 0; it < 2; ++it) {
			var clct = lcts[it];
			for (var i2 = 0; i2 < clct.length; ++i2) {
				var len = clct[i2] & 31;
				(wbits(out, p, llm[len]), (p += lct[len]));
				if (len > 15) (wbits(out, p, (clct[i2] >> 5) & 127), (p += clct[i2] >> 12));
			}
		}
	} else {
		((lm = flm), (ll = flt), (dm = fdm), (dl = fdt));
	}
	for (var i2 = 0; i2 < li; ++i2) {
		var sym = syms[i2];
		if (sym > 255) {
			var len = (sym >> 18) & 31;
			(wbits16(out, p, lm[len + 257]), (p += ll[len + 257]));
			if (len > 7) (wbits(out, p, (sym >> 23) & 31), (p += fleb[len]));
			var dst = sym & 31;
			(wbits16(out, p, dm[dst]), (p += dl[dst]));
			if (dst > 3) (wbits16(out, p, (sym >> 5) & 8191), (p += fdeb[dst]));
		} else {
			(wbits16(out, p, lm[sym]), (p += ll[sym]));
		}
	}
	wbits16(out, p, lm[256]);
	return p + ll[256];
});
/** @line 553 */
(function (t, r, n, e, i, a, o, f, l, s, h) {
	(rr(r, h++, n), ++i[256]);
	for (
		var u = Wr(i, 15),
			v = u.t,
			U = u.l,
			y = Wr(a, 15),
			z = y.t,
			A = y.l,
			g = nt(v),
			x = g.c,
			S = g.n,
			D = nt(z),
			p = D.c,
			Z = D.n,
			F = new d(19),
			w = 0;
		w < x.length;
		++w
	)
		++F[x[w] & 31];
	for (var w = 0; w < p.length; ++w) ++F[p[w] & 31];
	for (var q = Wr(F, 7), m = q.t, I = q.l, $ = 19; $ > 4 && !m[Or[$ - 1]]; --$);
	var N = (s + 5) << 3,
		T = gr(i, ar) + gr(a, yr) + o,
		E = gr(i, v) + gr(a, z) + o + 14 + 3 * $ + gr(F, m) + 2 * F[16] + 3 * F[17] + 7 * F[18];
	if (l >= 0 && N <= T && N <= E) return kr(r, h, t.subarray(l, l + s));
	var G, C, j, L;
	if ((rr(r, h, 1 + (E < T)), (h += 2), E < T)) {
		((G = Q(v, U, 0)), (C = v), (j = Q(z, A, 0)), (L = z));
		var nr = Q(m, I, 0);
		(rr(r, h, S - 257), rr(r, h + 5, Z - 1), rr(r, h + 10, $ - 4), (h += 14));
		for (var w = 0; w < $; ++w) rr(r, h + 3 * w, m[Or[w]]);
		h += 3 * $;
		for (var R = [x, p], b = 0; b < 2; ++b)
			for (var V = R[b], w = 0; w < V.length; ++w) {
				var W = V[w] & 31;
				(rr(r, h, nr[W]), (h += m[W]), W > 15 && (rr(r, h, (V[w] >> 5) & 127), (h += V[w] >> 12)));
			}
	} else ((G = Bt), (C = ar), (j = Zt), (L = yr));
	for (var w = 0; w < f; ++w) {
		var P = e[w];
		if (P > 255) {
			var W = (P >> 18) & 31;
			(pr(r, h, G[W + 257]), (h += C[W + 257]), W > 7 && (rr(r, h, (P >> 23) & 31), (h += xr[W])));
			var _ = P & 31;
			(pr(r, h, j[_]), (h += L[_]), _ > 3 && (pr(r, h, (P >> 5) & 8191), (h += zr[_])));
		} else (pr(r, h, G[P]), (h += C[P]));
	}
	return (pr(r, h, G[256]), h + C[256]);
});
/** @line 553 */
(function (t, n, r, i, e, o, s, a, f, h, v) {
	(q(n, v++, r), ++e[256]);
	for (
		var d,
			g,
			y,
			m,
			b = L(e, 15),
			w = b.t,
			z = b.l,
			A = L(o, 15),
			C = A.t,
			T = A.l,
			I = H(w),
			U = I.c,
			O = I.n,
			F = H(C),
			E = F.c,
			j = F.n,
			Z = new u(19),
			$ = 0;
		$ < U.length;
		++$
	)
		++Z[31 & U[$]];
	for (var $ = 0; $ < E.length; ++$) ++Z[31 & E[$]];
	for (var B = L(Z, 7), R = B.t, V = B.l, W = 19; W > 4 && !R[p[W - 1]]; --W);
	var Y = (h + 5) << 3,
		J = P(e, k) + P(o, M) + s,
		K = P(e, w) + P(o, C) + s + 14 + 3 * W + P(Z, R) + 2 * Z[16] + 3 * Z[17] + 7 * Z[18];
	if (f >= 0 && Y <= J && Y <= K) return N(n, v, t.subarray(f, f + h));
	if ((q(n, v, 1 + (K < J)), (v += 2), K < J)) {
		((d = x(w, z, 0)), (g = w), (y = x(C, T, 0)), (m = C));
		var Q = x(R, V, 0);
		(q(n, v, O - 257), q(n, v + 5, j - 1), q(n, v + 10, W - 4), (v += 14));
		for (var $ = 0; $ < W; ++$) q(n, v + 3 * $, R[p[$]]);
		v += 3 * W;
		for (var X = [U, E], _ = 0; _ < 2; ++_)
			for (var tt = X[_], $ = 0; $ < tt.length; ++$) {
				var tn = 31 & tt[$];
				(q(n, v, Q[tn]),
					(v += R[tn]),
					tn > 15 && (q(n, v, (tt[$] >> 5) & 127), (v += tt[$] >> 12)));
			}
	} else ((d = S), (g = k), (y = D), (m = M));
	for (var $ = 0; $ < a; ++$) {
		var tr = i[$];
		if (tr > 255) {
			var tn = (tr >> 18) & 31;
			(G(n, v, d[tn + 257]),
				(v += g[tn + 257]),
				tn > 7 && (q(n, v, (tr >> 23) & 31), (v += c[tn])));
			var ti = 31 & tr;
			(G(n, v, y[ti]), (v += m[ti]), ti > 3 && (G(n, v, (tr >> 5) & 8191), (v += l[ti])));
		} else (G(n, v, d[tr]), (v += g[tr]));
	}
	return (G(n, v, d[256]), v + g[256]);
});
/** @line 624 */
(function (dat, lvl, plvl, pre, post, st) {
	var s = st.z == null ? dat.length : st.z;
	var o = new u8(pre + s + 5 * (1 + Math.ceil(s / 7e3)) + post);
	var w = o.subarray(pre, o.length - post);
	var lst = st.l;
	var pos = (st.r || 0) & 7,
		wi = st.w || 0;
	if (lvl) {
		if (pos) w[0] = st.r >> 3;
		var opt = deo[lvl - 1];
		var n = opt >> 13,
			c = opt & 8191;
		var msk_1 = (1 << plvl) - 1;
		var prev = st.p || new u16(32768),
			head = st.h || new u16(msk_1 + 1);
		var bs1_1 = Math.ceil(plvl / 3),
			bs2_1 = 2 * bs1_1;
		var hsh = function (i3) {
			return (dat[i3] ^ (dat[i3 + 1] << bs1_1) ^ (dat[i3 + 2] << bs2_1)) & msk_1;
		};
		var syms = new i32(25e3);
		var lf = new u16(288),
			df = new u16(32);
		var lc_1 = 0,
			eb = 0,
			i2 = st.i || 0,
			li = 0,
			bs = wi;
		for (; i2 + 2 < s; ++i2) {
			var hv = hsh(i2);
			var imod = i2 & 32767,
				pimod = head[hv];
			prev[imod] = pimod;
			head[hv] = imod;
			if (wi <= i2) {
				var rem = s - i2;
				if ((lc_1 > 7e3 || li > 24576) && (rem > 423 || !lst)) {
					pos = wblk(dat, w, 0, syms, lf, df, eb, li, bs, i2 - bs, pos);
					((li = lc_1 = eb = 0), (bs = i2));
					for (var j = 0; j < 286; ++j) lf[j] = 0;
					for (var j = 0; j < 30; ++j) df[j] = 0;
				}
				var l = 2,
					d = 0,
					ch_1 = c,
					dif = (imod - pimod) & 32767;
				if (rem > 2 && hv == hsh(i2 - dif)) {
					var maxn = Math.min(n, rem) - 1;
					var maxd = Math.min(32767, i2);
					var ml = Math.min(258, rem);
					while (dif <= maxd && --ch_1 && imod != pimod) {
						if (dat[i2 + l] == dat[i2 + l - dif]) {
							var nl = 0;
							for (; nl < ml && dat[i2 + nl] == dat[i2 + nl - dif]; ++nl);
							if (nl > l) {
								((l = nl), (d = dif));
								if (nl > maxn) break;
								var mmd = Math.min(dif, nl - 2);
								var md = 0;
								for (var j = 0; j < mmd; ++j) {
									var ti = (i2 - dif + j) & 32767;
									var pti = prev[ti];
									var cd = (ti - pti) & 32767;
									if (cd > md) ((md = cd), (pimod = ti));
								}
							}
						}
						((imod = pimod), (pimod = prev[imod]));
						dif += (imod - pimod) & 32767;
					}
				}
				if (d) {
					syms[li++] = 268435456 | (revfl[l] << 18) | revfd[d];
					var lin = revfl[l] & 31,
						din = revfd[d] & 31;
					eb += fleb[lin] + fdeb[din];
					++lf[257 + lin];
					++df[din];
					wi = i2 + l;
					++lc_1;
				} else {
					syms[li++] = dat[i2];
					++lf[dat[i2]];
				}
			}
		}
		for (i2 = Math.max(i2, wi); i2 < s; ++i2) {
			syms[li++] = dat[i2];
			++lf[dat[i2]];
		}
		pos = wblk(dat, w, lst, syms, lf, df, eb, li, bs, i2 - bs, pos);
		if (!lst) {
			st.r = (pos & 7) | (w[(pos / 8) | 0] << 3);
			pos -= 7;
			((st.h = head), (st.p = prev), (st.i = i2));
		}
	} else {
		var z = Math.max(s, wi + lst);
		for (var i2 = wi; i2 < z; i2 += 65535) {
			var e = i2 + 65535;
			if (e >= s) {
				w[(pos / 8) | 0] = lst;
				e = s;
			}
			pos = wfblk(w, pos + 1, dat.subarray(i2, e));
		}
		st.i = s;
	}
	return slc(o, 0, pre + shft(pos) + post);
});
/** @line 624 */
(function (t, r, n, e, i, a) {
	var o = a.z == null ? t.length : a.z,
		f = new M(e + o + 5 * (1 + Math.ceil(o / 7e3)) + i),
		l = f.subarray(e, f.length - i),
		s = a.l,
		h = (a.r || 0) & 7,
		u = a.w || 0;
	if (r) {
		h && (l[0] = a.r >> 3);
		for (
			var v = qt[r - 1],
				U = v >> 13,
				y = v & 8191,
				z = (1 << n) - 1,
				A = a.p || new d(32768),
				g = a.h || new d(z + 1),
				x = Math.ceil(n / 3),
				S = 2 * x,
				D = function (rt) {
					return (t[rt] ^ (t[rt + 1] << x) ^ (t[rt + 2] << S)) & z;
				},
				p = new qr(25e3),
				Z = new d(288),
				F = new d(32),
				w = 0,
				q = 0,
				m = a.i || 0,
				I = 0,
				$ = u;
			m + 2 < o;
			++m
		) {
			var N = D(m),
				T = m & 32767,
				E = g[N];
			if (((A[T] = E), (g[N] = T), u <= m)) {
				var G = o - m;
				if ((w > 7e3 || I > 24576) && (G > 423 || !s)) {
					((h = et(t, l, 0, p, Z, F, q, I, $, m - $, h)), (I = w = q = 0), ($ = m));
					for (var C = 0; C < 286; ++C) Z[C] = 0;
					for (var C = 0; C < 30; ++C) F[C] = 0;
				}
				var j = 2,
					L = 0,
					nr = y,
					R = (T - E) & 32767;
				if (G > 2 && N == D(m - R))
					for (
						var b = Math.min(U, G) - 1, V = Math.min(32767, m), W = Math.min(258, G);
						R <= V && --nr && T != E;
					) {
						if (t[m + j] == t[m + j - R]) {
							for (var P = 0; P < W && t[m + P] == t[m + P - R]; ++P);
							if (P > j) {
								if (((j = P), (L = R), P > b)) break;
								for (var _ = Math.min(R, P - 2), vr = 0, C = 0; C < _; ++C) {
									var cr = (m - R + C) & 32767,
										Lr = A[cr],
										Pr = (cr - Lr) & 32767;
									Pr > vr && ((vr = Pr), (E = cr));
								}
							}
						}
						((T = E), (E = A[T]), (R += (T - E) & 32767));
					}
				if (L) {
					p[I++] = 268435456 | (Yr[j] << 18) | tt[L];
					var Ir = Yr[j] & 31,
						Br = tt[L] & 31;
					((q += xr[Ir] + zr[Br]), ++Z[257 + Ir], ++F[Br], (u = m + j), ++w);
				} else ((p[I++] = t[m]), ++Z[t[m]]);
			}
		}
		for (m = Math.max(m, u); m < o; ++m) ((p[I++] = t[m]), ++Z[t[m]]);
		((h = et(t, l, s, p, Z, F, q, I, $, m - $, h)),
			s || ((a.r = (h & 7) | (l[(h / 8) | 0] << 3)), (h -= 7), (a.h = g), (a.p = A), (a.i = m)));
	} else {
		for (var Hr = Math.max(o, u + s), m = u; m < Hr; m += 65535) {
			var _r = m + 65535;
			(_r >= o && ((l[(h / 8) | 0] = s), (_r = o)), (h = kr(l, h + 1, t.subarray(m, _r))));
		}
		a.i = o;
	}
	return k(f, 0, e + Ar(h) + i);
});
/** @line 624 */
(function (t, n, r, i, e, o) {
	var s = null == o.z ? t.length : o.z,
		a = new f(i + s + 5 * (1 + Math.ceil(s / 7e3)) + e),
		p = a.subarray(i, a.length - e),
		v = o.l,
		d = 7 & (o.r || 0),
		g = o.w || 0;
	if (n) {
		d && (p[0] = o.r >> 3);
		for (
			var m = V[n - 1],
				b = m >> 13,
				z = 8191 & m,
				x = (1 << r) - 1,
				k = o.p || new u(32768),
				M = o.h || new u(x + 1),
				S = Math.ceil(r / 3),
				A = 2 * S,
				D = function (n) {
					return (t[n] ^ (t[n + 1] << S) ^ (t[n + 2] << A)) & x;
				},
				C = new h(25e3),
				T = new u(288),
				I = new u(32),
				U = 0,
				E = 0,
				j = o.i || 0,
				Z = 0,
				$ = g;
			j + 2 < s;
			++j
		) {
			var q = D(j),
				G = 32767 & j,
				L = M[q];
			if (((k[G] = L), (M[q] = G), g <= j)) {
				var B = s - j;
				if ((U > 7e3 || Z > 24576) && (B > 423 || !v)) {
					((d = R(t, p, 0, C, T, I, E, Z, $, j - $, d)), (Z = U = E = 0), ($ = j));
					for (var H = 0; H < 286; ++H) T[H] = 0;
					for (var H = 0; H < 30; ++H) I[H] = 0;
				}
				var P = 2,
					W = 0,
					Y = z,
					J = (G - L) & 32767;
				if (B > 2 && q == D(j - J))
					for (
						var K = Math.min(b, B) - 1, Q = Math.min(32767, j), X = Math.min(258, B);
						J <= Q && --Y && G != L;
					) {
						if (t[j + P] == t[j + P - J]) {
							for (var _ = 0; _ < X && t[j + _] == t[j + _ - J]; ++_);
							if (_ > P) {
								if (((P = _), (W = J), _ > K)) break;
								for (var tt = Math.min(J, _ - 2), tn = 0, H = 0; H < tt; ++H) {
									var tr = (j - J + H) & 32767,
										ti = k[tr],
										te = (tr - ti) & 32767;
									te > tn && ((tn = te), (L = tr));
								}
							}
						}
						((L = k[(G = L)]), (J += (G - L) & 32767));
					}
				if (W) {
					C[Z++] = 0x10000000 | (y[P] << 18) | w[W];
					var to = 31 & y[P],
						ts = 31 & w[W];
					((E += c[to] + l[ts]), ++T[257 + to], ++I[ts], (g = j + P), ++U);
				} else ((C[Z++] = t[j]), ++T[t[j]]);
			}
		}
		for (j = Math.max(j, g); j < s; ++j) ((C[Z++] = t[j]), ++T[t[j]]);
		((d = R(t, p, v, C, T, I, E, Z, $, j - $, d)),
			v || ((o.r = (7 & d) | (p[(d / 8) | 0] << 3)), (d -= 7), (o.h = M), (o.p = k), (o.i = j)));
	} else {
		for (var ta = Math.max(s, g + v), j = g; j < ta; j += 65535) {
			var tf = j + 65535;
			(tf >= s && ((p[(d / 8) | 0] = v), (tf = s)), (d = N(p, d + 1, t.subarray(j, tf))));
		}
		o.i = s;
	}
	return F(a, 0, i + O(d) + e);
});
/** @line 753 */
(function () {
	var t = new Int32Array(256);
	for (var i2 = 0; i2 < 256; ++i2) {
		var c = i2,
			k = 9;
		while (--k) c = (c & 1 && -306674912) ^ (c >>> 1);
		t[i2] = c;
	}
	return t;
});
/** @line 753 */
(function () {
	for (var t = new Int32Array(256), r = 0; r < 256; ++r) {
		for (var n = r, e = 9; --e;) n = (n & 1 && -306674912) ^ (n >>> 1);
		t[r] = n;
	}
	return t;
});
/** @line 753 */
(function () {
	for (var t = new Int32Array(256), n = 0; n < 256; ++n) {
		for (var r = n, i = 9; --i;) r = (1 & r && -0x12477ce0) ^ (r >>> 1);
		t[n] = r;
	}
	return t;
});
/** @line 764 */
(function () {
	var c = -1;
	return {
		p: function (d) {
			var cr = c;
			for (var i2 = 0; i2 < d.length; ++i2) cr = crct[(cr & 255) ^ d[i2]] ^ (cr >>> 8);
			c = cr;
		},
		d: function () {
			return ~c;
		},
	};
});
/** @line 764 */
(function () {
	var t = -1;
	return {
		p: function (r) {
			for (var n = t, e = 0; e < r.length; ++e) n = jt[(n & 255) ^ r[e]] ^ (n >>> 8);
			t = n;
		},
		d: function () {
			return ~t;
		},
	};
});
/** @line 764 */
(function () {
	var t = -1;
	return {
		p: function (n) {
			for (var r = t, i = 0; i < n.length; ++i) r = J[(255 & r) ^ n[i]] ^ (r >>> 8);
			t = r;
		},
		d: function () {
			return ~t;
		},
	};
});
/** @line 767 */
(function (d) {
	var cr = c;
	for (var i2 = 0; i2 < d.length; ++i2) cr = crct[(cr & 255) ^ d[i2]] ^ (cr >>> 8);
	c = cr;
});
/** @line 767 */
(function (r) {
	for (var n = t, e = 0; e < r.length; ++e) n = jt[(n & 255) ^ r[e]] ^ (n >>> 8);
	t = n;
});
/** @line 767 */
(function (n) {
	for (var r = t, i = 0; i < n.length; ++i) r = J[(255 & r) ^ n[i]] ^ (r >>> 8);
	t = r;
});
/** @line 778 */
(function () {
	var a = 1,
		b = 0;
	return {
		p: function (d) {
			var n = a,
				m = b;
			var l = d.length | 0;
			for (var i2 = 0; i2 != l;) {
				var e = Math.min(i2 + 2655, l);
				for (; i2 < e; ++i2) m += n += d[i2];
				((n = (n & 65535) + 15 * (n >> 16)), (m = (m & 65535) + 15 * (m >> 16)));
			}
			((a = n), (b = m));
		},
		d: function () {
			((a %= 65521), (b %= 65521));
			return ((a & 255) << 24) | ((a & 65280) << 8) | ((b & 255) << 8) | (b >> 8);
		},
	};
});
/** @line 778 */
(function () {
	var t = 1,
		r = 0;
	return {
		p: function (n) {
			for (var e = t, i = r, a = n.length | 0, o = 0; o != a;) {
				for (var f = Math.min(o + 2655, a); o < f; ++o) i += e += n[o];
				((e = (e & 65535) + 15 * (e >> 16)), (i = (i & 65535) + 15 * (i >> 16)));
			}
			((t = e), (r = i));
		},
		d: function () {
			return (
				(t %= 65521),
				(r %= 65521),
				((t & 255) << 24) | ((t & 65280) << 8) | ((r & 255) << 8) | (r >> 8)
			);
		},
	};
});
/** @line 778 */
(function () {
	var t = 1,
		n = 0;
	return {
		p: function (r) {
			for (var i = t, e = n, o = 0 | r.length, s = 0; s != o;) {
				for (var a = Math.min(s + 2655, o); s < a; ++s) e += i += r[s];
				((i = (65535 & i) + 15 * (i >> 16)), (e = (65535 & e) + 15 * (e >> 16)));
			}
			((t = i), (n = e));
		},
		d: function () {
			return (
				(t %= 65521),
				(n %= 65521),
				((255 & t) << 24) | ((65280 & t) << 8) | ((255 & n) << 8) | (n >> 8)
			);
		},
	};
});
/** @line 781 */
(function (d) {
	var n = a,
		m = b;
	var l = d.length | 0;
	for (var i2 = 0; i2 != l;) {
		var e = Math.min(i2 + 2655, l);
		for (; i2 < e; ++i2) m += n += d[i2];
		((n = (n & 65535) + 15 * (n >> 16)), (m = (m & 65535) + 15 * (m >> 16)));
	}
	((a = n), (b = m));
});
/** @line 781 */
(function (n) {
	for (var e = t, i = r, a = n.length | 0, o = 0; o != a;) {
		for (var f = Math.min(o + 2655, a); o < f; ++o) i += e += n[o];
		((e = (e & 65535) + 15 * (e >> 16)), (i = (i & 65535) + 15 * (i >> 16)));
	}
	((t = e), (r = i));
});
/** @line 781 */
(function (r) {
	for (var i = t, e = n, o = 0 | r.length, s = 0; s != o;) {
		for (var a = Math.min(s + 2655, o); s < a; ++s) e += i += r[s];
		((i = (65535 & i) + 15 * (i >> 16)), (e = (65535 & e) + 15 * (e >> 16)));
	}
	((t = i), (n = e));
});
/** @line 793 */
(function () {
	((a %= 65521), (b %= 65521));
	return ((a & 255) << 24) | ((a & 65280) << 8) | ((b & 255) << 8) | (b >> 8);
});
/** @line 793 */
(function () {
	return (
		(t %= 65521), (r %= 65521), ((t & 255) << 24) | ((t & 65280) << 8) | ((r & 255) << 8) | (r >> 8)
	);
});
/** @line 793 */
(function () {
	return (
		(t %= 65521), (n %= 65521), ((255 & t) << 24) | ((65280 & t) << 8) | ((255 & n) << 8) | (n >> 8)
	);
});
/** @line 801 */
(function (dat, opt, pre, post, st) {
	if (!st) {
		st = { l: 1 };
		if (opt.dictionary) {
			var dict = opt.dictionary.subarray(-32768);
			var newDat = new u8(dict.length + dat.length);
			newDat.set(dict);
			newDat.set(dat, dict.length);
			dat = newDat;
			st.w = dict.length;
		}
	}
	return dflt(
		dat,
		opt.level == null ? 6 : opt.level,
		opt.mem == null
			? st.l
				? Math.ceil(Math.max(8, Math.min(13, Math.log(dat.length))) * 1.5)
				: 20
			: 12 + opt.mem,
		pre,
		post,
		st,
	);
});
/** @line 801 */
(function (t, r, n, e, i) {
	if (!i && ((i = { l: 1 }), r.dictionary)) {
		var a = r.dictionary.subarray(-32768),
			o = new M(a.length + t.length);
		(o.set(a), o.set(t, a.length), (t = o), (i.w = a.length));
	}
	return $t(
		t,
		r.level == null ? 6 : r.level,
		r.mem == null
			? i.l
				? Math.ceil(Math.max(8, Math.min(13, Math.log(t.length))) * 1.5)
				: 20
			: 12 + r.mem,
		n,
		e,
		i,
	);
});
/** @line 801 */
(function (t, n, r, i, e) {
	if (!e && ((e = { l: 1 }), n.dictionary)) {
		var o = n.dictionary.subarray(-32768),
			s = new f(o.length + t.length);
		(s.set(o), s.set(t, o.length), (t = s), (e.w = o.length));
	}
	return Y(
		t,
		null == n.level ? 6 : n.level,
		null == n.mem
			? e.l
				? Math.ceil(1.5 * Math.max(8, Math.min(13, Math.log(t.length))))
				: 20
			: 12 + n.mem,
		r,
		i,
		e,
	);
});
/** @line 816 */
(function (a, b) {
	var o = {};
	for (var k in a) o[k] = a[k];
	for (var k in b) o[k] = b[k];
	return o;
});
/** @line 831 */
(function (fn, fnStr, td2) {
	var dt = fn();
	var st = fn.toString();
	var ks = st
		.slice(st.indexOf("[") + 1, st.lastIndexOf("]"))
		.replace(/\s+/g, "")
		.split(",");
	for (var i2 = 0; i2 < dt.length; ++i2) {
		var v = dt[i2],
			k = ks[i2];
		if (typeof v == "function") {
			fnStr += ";" + k + "=";
			var st_1 = v.toString();
			if (v.prototype) {
				if (st_1.indexOf("[native code]") != -1) {
					var spInd = st_1.indexOf(" ", 8) + 1;
					fnStr += st_1.slice(spInd, st_1.indexOf("(", spInd));
				} else {
					fnStr += st_1;
					for (var t in v.prototype)
						fnStr += ";" + k + ".prototype." + t + "=" + v.prototype[t].toString();
				}
			} else fnStr += st_1;
		} else td2[k] = v;
	}
	return fnStr;
});
/** @line 831 */
(function (t, r, n) {
	for (
		var e = t(),
			i = t.toString(),
			a = i
				.slice(i.indexOf("[") + 1, i.lastIndexOf("]"))
				.replace(/\s+/g, "")
				.split(","),
			o = 0;
		o < e.length;
		++o
	) {
		var f = e[o],
			l = a[o];
		if (typeof f == "function") {
			r += ";" + l + "=";
			var s = f.toString();
			if (f.prototype)
				if (s.indexOf("[native code]") != -1) {
					var h = s.indexOf(" ", 8) + 1;
					r += s.slice(h, s.indexOf("(", h));
				} else {
					r += s;
					for (var u in f.prototype)
						r += ";" + l + ".prototype." + u + "=" + f.prototype[u].toString();
				}
			else r += s;
		} else n[l] = f;
	}
	return r;
});
/** @line 831 */
(function (t, n, r) {
	for (
		var i = t(),
			e = t.toString(),
			o = e
				.slice(e.indexOf("[") + 1, e.lastIndexOf("]"))
				.replace(/\s+/g, "")
				.split(","),
			s = 0;
		s < i.length;
		++s
	) {
		var a = i[s],
			f = o[s];
		if ("function" == typeof a) {
			n += ";" + f + "=";
			var u = a.toString();
			if (a.prototype)
				if (-1 != u.indexOf("[native code]")) {
					var h = u.indexOf(" ", 8) + 1;
					n += u.slice(h, u.indexOf("(", h));
				} else
					for (var c in ((n += u), a.prototype))
						n += ";" + f + ".prototype." + c + "=" + a.prototype[c].toString();
			else n += u;
		} else r[f] = a;
	}
	return n;
});
/** @line 862 */
(function (fns, init, exec, id, cb) {
	if (!ch[id]) {
		var fnStr = "",
			td_1 = {};
		for (var i2 = 0; i2 < fns.length; ++i2) fnStr = wcln(fns[i2], fnStr, td_1);
		ch[id] = { c: fnStr, e: td_1 };
	}
	var td2 = mrg({}, ch[id].e);
	return wk(
		ch[id].c +
			";$x$=" +
			exec.toString() +
			";onmessage=function(e){for(var k in e.data)self[k]=e.data[k];" +
			init +
			"}",
		id,
		td2,
		cb,
	);
});
/** @line 862 */
(function (t, r, n, e, i) {
	if (!Nr[e]) {
		for (var a = "", o = {}, f = 0; f < t.length; ++f) a = un(t[f], a, o);
		Nr[e] = { c: a, e: o };
	}
	var l = Sr({}, Nr[e].e);
	return sn(
		Nr[e].c +
			";$x$=" +
			n.toString() +
			";onmessage=function(e){for(var k in e.data)self[k]=e.data[k];" +
			r +
			"}",
		e,
		l,
		i,
	);
});
/** @line 873 */
(function () {
	return [
		u8,
		u16,
		i32,
		fleb,
		fdeb,
		clim,
		fl,
		fd,
		flrm,
		fdrm,
		rev,
		ec,
		hMap,
		max,
		bits,
		bits16,
		shft,
		slc,
		err,
		inflt,
		inflateSync,
		pbf,
		gopt,
	];
});
/** @line 874 */
(function () {
	return [
		u8,
		u16,
		i32,
		fleb,
		fdeb,
		clim,
		revfl,
		revfd,
		flm,
		flt,
		fdm,
		fdt,
		rev,
		deo,
		et,
		hMap,
		wbits,
		wbits16,
		hTree,
		ln,
		lc,
		clen,
		wfblk,
		wblk,
		shft,
		slc,
		dflt,
		dopt,
		deflateSync,
		pbf,
	];
});
/** @line 891 */
(function (dat, opts, fns, exec, id, cb) {
	var w = wrkr(fns, "onmessage=$x$", exec, id, function (err2, dat2) {
		w.terminate();
		cb(err2, dat2);
	});
	w.postMessage([dat, opts], opts.consume ? [dat.buffer] : []);
	return function () {
		w.terminate();
	};
});
/** @line 891 */
(function (t, r, n, e, i, a) {
	var o = Lt(n, "onmessage=$x$", e, i, function (f, l) {
		(o.terminate(), a(f, l));
	});
	return (
		o.postMessage([t, r], r.consume ? [t.buffer] : []),
		function () {
			o.terminate();
		}
	);
});
/** @line 900 */
(function (fns, strm, opts, mkstrm, id, flush, ext) {
	var t = 0;
	var w = wrkr(
		fns,
		// unfortunately necessary to avoid minifier mangling $x$
		"var s;onmessage=function(e){var m=e.data;Array.isArray(m)?m[0]?(s.push(m[0],m[1]),postMessage([m[0].length])):s.flush(m[1]):(s=$x$(m)).ondata=function(d,f){postMessage([d,f],[d.buffer])}}",
		mkstrm,
		id,
		function (e, dat) {
			if (!strm.ondata) err(5);
			if (e) (w.terminate(), strm.ondata(e, null, null));
			else if (!Array.isArray(dat)) ext(dat);
			else if (dat.length == 1) {
				strm.queuedSize -= dat[0];
				if (strm.ondrain) strm.ondrain(dat[0]);
				if (t == 3 && !strm.queuedSize) w.terminate();
			} else {
				if (dat[1]) t |= 2;
				strm.ondata(e, dat[0], dat[1]);
			}
		},
	);
	w.postMessage(opts);
	strm.queuedSize = 0;
	strm.push = function (d, f) {
		if (!strm.ondata) err(5);
		if (t) strm.ondata(err(4, 0, 1), null, null);
		strm.queuedSize += d.length;
		if (f) t |= 1;
		w.postMessage(
			[d, f],
			Object.prototype.toString.call(d.buffer) == "[object ArrayBuffer]" ? [d.buffer] : [],
		);
	};
	strm.terminate = function () {
		w.terminate();
	};
	if (flush) {
		strm.flush = function (sync) {
			w.postMessage([0, sync]);
		};
	}
});
/** @line 900 */
(function (t, r, n, e, i, a, o) {
	var f = 0,
		l = Lt(
			t,
			"var s;onmessage=function(e){var m=e.data;Array.isArray(m)?m[0]?(s.push(m[0],m[1]),postMessage([m[0].length])):s.flush(m[1]):(s=$x$(m)).ondata=function(d,f){postMessage([d,f],[d.buffer])}}",
			e,
			i,
			function (s, h) {
				(r.ondata || c(5),
					s
						? (l.terminate(), r.ondata(s, null, null))
						: Array.isArray(h)
							? h.length == 1
								? ((r.queuedSize -= h[0]),
									r.ondrain && r.ondrain(h[0]),
									f == 3 && !r.queuedSize && l.terminate())
								: (h[1] && (f |= 2), r.ondata(s, h[0], h[1]))
							: o(h));
			},
		);
	(l.postMessage(n),
		(r.queuedSize = 0),
		(r.push = function (s, h) {
			(r.ondata || c(5),
				f && r.ondata(c(4, 0, 1), null, null),
				(r.queuedSize += s.length),
				h && (f |= 1),
				l.postMessage(
					[s, h],
					Object.prototype.toString.call(s.buffer) == "[object ArrayBuffer]" ? [s.buffer] : [],
				));
		}),
		(r.terminate = function () {
			l.terminate();
		}),
		a &&
			(r.flush = function (s) {
				l.postMessage([0, s]);
			}));
});
/** @line 900 */
(function (t, n, r, i, e, o, s) {
	var a = 0,
		f = tr(
			t,
			"var s;onmessage=function(e){var m=e.data;Array.isArray(m)?m[0]?(s.push(m[0],m[1]),postMessage([m[0].length])):s.flush(m[1]):(s=$x$(m)).ondata=function(d,f){postMessage([d,f],[d.buffer])}}",
			i,
			e,
			function (t, r) {
				(n.ondata || Z(5),
					t
						? (f.terminate(), n.ondata(t, null, null))
						: Array.isArray(r)
							? 1 == r.length
								? ((n.queuedSize -= r[0]),
									n.ondrain && n.ondrain(r[0]),
									3 != a || n.queuedSize || f.terminate())
								: (r[1] && (a |= 2), n.ondata(t, r[0], r[1]))
							: s(r));
			},
		);
	(f.postMessage(r),
		(n.queuedSize = 0),
		(n.push = function (t, r) {
			(n.ondata || Z(5),
				a && n.ondata(Z(4, 0, 1), null, null),
				(n.queuedSize += t.length),
				r && (a |= 1),
				f.postMessage(
					[t, r],
					"[object ArrayBuffer]" == Object.prototype.toString.call(t.buffer) ? [t.buffer] : [],
				));
		}),
		(n.terminate = function () {
			f.terminate();
		}),
		o &&
			(n.flush = function (t) {
				f.postMessage([0, t]);
			}));
});
/** @line 904 */
(function (e, dat) {
	if (!strm.ondata) err(5);
	if (e) (w.terminate(), strm.ondata(e, null, null));
	else if (!Array.isArray(dat)) ext(dat);
	else if (dat.length == 1) {
		strm.queuedSize -= dat[0];
		if (strm.ondrain) strm.ondrain(dat[0]);
		if (t == 3 && !strm.queuedSize) w.terminate();
	} else {
		if (dat[1]) t |= 2;
		strm.ondata(e, dat[0], dat[1]);
	}
});
/** @line 904 */
(function (s, h) {
	(r.ondata || c(5),
		s
			? (l.terminate(), r.ondata(s, null, null))
			: Array.isArray(h)
				? h.length == 1
					? ((r.queuedSize -= h[0]),
						r.ondrain && r.ondrain(h[0]),
						f == 3 && !r.queuedSize && l.terminate())
					: (h[1] && (f |= 2), r.ondata(s, h[0], h[1]))
				: o(h));
});
/** @line 904 */
(function (t, r) {
	(n.ondata || Z(5),
		t
			? (f.terminate(), n.ondata(t, null, null))
			: Array.isArray(r)
				? 1 == r.length
					? ((n.queuedSize -= r[0]),
						n.ondrain && n.ondrain(r[0]),
						3 != a || n.queuedSize || f.terminate())
					: (r[1] && (a |= 2), n.ondata(t, r[0], r[1]))
				: s(r));
});
/** @line 926 */
(function (d, f) {
	if (!strm.ondata) err(5);
	if (t) strm.ondata(err(4, 0, 1), null, null);
	strm.queuedSize += d.length;
	if (f) t |= 1;
	w.postMessage(
		[d, f],
		Object.prototype.toString.call(d.buffer) == "[object ArrayBuffer]" ? [d.buffer] : [],
	);
});
/** @line 926 */
(function (s, h) {
	(r.ondata || c(5),
		f && r.ondata(c(4, 0, 1), null, null),
		(r.queuedSize += s.length),
		h && (f |= 1),
		l.postMessage(
			[s, h],
			Object.prototype.toString.call(s.buffer) == "[object ArrayBuffer]" ? [s.buffer] : [],
		));
});
/** @line 926 */
(function (t, r) {
	(n.ondata || Z(5),
		a && n.ondata(Z(4, 0, 1), null, null),
		(n.queuedSize += t.length),
		r && (a |= 1),
		f.postMessage(
			[t, r],
			"[object ArrayBuffer]" == Object.prototype.toString.call(t.buffer) ? [t.buffer] : [],
		));
});
/** @line 944 */
(function (d, b) {
	return (d[b] | (d[b + 1] << 8) | (d[b + 2] << 16) | (d[b + 3] << 24)) >>> 0;
});
/** @line 958 */
(function (c, o) {
	var fn = o.filename;
	((c[0] = 31),
		(c[1] = 139),
		(c[2] = 8),
		(c[8] = o.level < 2 ? 4 : o.level == 9 ? 2 : 0),
		(c[9] = 3));
	if (o.mtime != 0) wbytes(c, 4, Math.floor(new Date(o.mtime || Date.now()) / 1e3));
	if (fn) {
		c[3] = 8;
		for (var i2 = 0; i2 <= fn.length; ++i2) c[i2 + 10] = fn.charCodeAt(i2);
	}
});
/** @line 958 */
(function (t, r) {
	var n = r.filename;
	if (
		((t[0] = 31),
		(t[1] = 139),
		(t[2] = 8),
		(t[8] = r.level < 2 ? 4 : r.level == 9 ? 2 : 0),
		(t[9] = 3),
		r.mtime != 0 && B(t, 4, Math.floor(new Date(r.mtime || Date.now()) / 1e3)),
		n)
	) {
		t[3] = 8;
		for (var e = 0; e <= n.length; ++e) t[e + 10] = n.charCodeAt(e);
	}
});
/** @line 958 */
(function (t, n) {
	var r = n.filename;
	if (
		((t[0] = 31),
		(t[1] = 139),
		(t[2] = 8),
		(t[8] = n.level < 2 ? 4 : 2 * (9 == n.level)),
		(t[9] = 3),
		0 != n.mtime && tg(t, 4, Math.floor(new Date(n.mtime || Date.now()) / 1e3)),
		r)
	) {
		t[3] = 8;
		for (var i = 0; i <= r.length; ++i) t[i + 10] = r.charCodeAt(i);
	}
});
/** @line 971 */
(function (d) {
	if (d[0] != 31 || d[1] != 139 || d[2] != 8) err(6, "invalid gzip data");
	var flg = d[3];
	var st = 10;
	if (flg & 4) st += (d[10] | (d[11] << 8)) + 2;
	for (var zs = ((flg >> 3) & 1) + ((flg >> 4) & 1); zs > 0; zs -= !d[st++]);
	return st + (flg & 2);
});
/** @line 971 */
(function (t) {
	(t[0] != 31 || t[1] != 139 || t[2] != 8) && c(6, "invalid gzip data");
	var r = t[3],
		n = 10;
	r & 4 && (n += (t[10] | (t[11] << 8)) + 2);
	for (var e = ((r >> 3) & 1) + ((r >> 4) & 1); e > 0; e -= !t[n++]);
	return n + (r & 2);
});
/** @line 971 */
(function (t) {
	(31 != t[0] || 139 != t[1] || 8 != t[2]) && Z(6, "invalid gzip data");
	var n = t[3],
		r = 10;
	4 & n && (r += (t[10] | (t[11] << 8)) + 2);
	for (var i = ((n >> 3) & 1) + ((n >> 4) & 1); i > 0; i -= !t[r++]);
	return r + (2 & n);
});
/** @line 983 */
(function (d) {
	var l = d.length;
	return (d[l - 4] | (d[l - 3] << 8) | (d[l - 2] << 16) | (d[l - 1] << 24)) >>> 0;
});
/** @line 990 */
(function (c, o) {
	var lv = o.level,
		fl2 = lv == 0 ? 0 : lv < 6 ? 1 : lv == 9 ? 3 : 2;
	((c[0] = 120), (c[1] = (fl2 << 6) | (o.dictionary && 32)));
	c[1] |= 31 - (((c[0] << 8) | c[1]) % 31);
	if (o.dictionary) {
		var h = adler();
		h.p(o.dictionary);
		wbytes(c, 2, h.d());
	}
});
/** @line 990 */
(function (t, r) {
	var n = r.level,
		e = n == 0 ? 0 : n < 6 ? 1 : n == 9 ? 3 : 2;
	if (
		((t[0] = 120),
		(t[1] = (e << 6) | (r.dictionary && 32)),
		(t[1] |= 31 - (((t[0] << 8) | t[1]) % 31)),
		r.dictionary)
	) {
		var i = br();
		(i.p(r.dictionary), B(t, 2, i.d()));
	}
});
/** @line 990 */
(function (t, n) {
	var r = n.level;
	if (
		((t[0] = 120),
		(t[1] = ((0 == r ? 0 : r < 6 ? 1 : 9 == r ? 3 : 2) << 6) | (n.dictionary && 32)),
		(t[1] |= 31 - (((t[0] << 8) | t[1]) % 31)),
		n.dictionary)
	) {
		var i = Q();
		(i.p(n.dictionary), tg(t, 2, i.d()));
	}
});
/** @line 1001 */
(function (d, dict) {
	if ((d[0] & 15) != 8 || d[0] >> 4 > 7 || ((d[0] << 8) | d[1]) % 31) err(6, "invalid zlib data");
	if (((d[1] >> 5) & 1) == +!dict)
		err(6, "invalid zlib data: " + (d[1] & 32 ? "need" : "unexpected") + " dictionary");
	return ((d[1] >> 3) & 4) + 2;
});
/** @line 1001 */
(function (t, r) {
	return (
		((t[0] & 15) != 8 || t[0] >> 4 > 7 || ((t[0] << 8) | t[1]) % 31) && c(6, "invalid zlib data"),
		((t[1] >> 5) & 1) == +!r &&
			c(6, "invalid zlib data: " + (t[1] & 32 ? "need" : "unexpected") + " dictionary"),
		((t[1] >> 3) & 4) + 2
	);
});
/** @line 1001 */
(function (t, n) {
	return (
		((15 & t[0]) != 8 || t[0] >> 4 > 7 || ((t[0] << 8) | t[1]) % 31) && Z(6, "invalid zlib data"),
		((t[1] >> 5) & 1) == +!n &&
			Z(6, "invalid zlib data: " + (32 & t[1] ? "need" : "unexpected") + " dictionary"),
		((t[1] >> 3) & 4) + 2
	);
});
/** @line 1017 */
(function () {
	function Deflate2(opts, cb) {
		if (typeof opts == "function") ((cb = opts), (opts = {}));
		this.ondata = cb;
		this.o = opts || {};
		this.s = { l: 0, z: 0 };
		this.b = new u8(98304);
		if (this.o.dictionary) {
			var dict = this.o.dictionary.subarray(-32768);
			this.b.set(dict);
			this.s.z = this.s.w = dict.length;
		}
	}
	Deflate2.prototype.p = function (c, f) {
		this.ondata(dopt(c, this.o, 0, 0, this.s), f);
	};
	Deflate2.prototype.push = function (chunk, final) {
		if (!this.ondata) err(5);
		if (this.s.l) err(4);
		var endLen = chunk.length + this.s.z;
		if (endLen > this.b.length) {
			if (endLen > 2 * this.b.length - 32768) {
				var newBuf = new u8(endLen & -32768);
				newBuf.set(this.b.subarray(0, this.s.z));
				this.b = newBuf;
			}
			var split = this.b.length - this.s.z;
			this.b.set(chunk.subarray(0, split), this.s.z);
			this.s.z = this.b.length;
			this.p(this.b, false);
			this.b.set(this.b.subarray(-32768));
			this.b.set(chunk.subarray(split), 32768);
			this.s.z = chunk.length - split + 32768;
			((this.s.i = 32766), (this.s.w = 32768));
		} else {
			this.b.set(chunk, this.s.z);
			this.s.z += chunk.length;
		}
		this.s.l = final & 1;
		if (this.s.z > this.s.w + 8191 || final) {
			this.p(this.b, final || false);
			((this.s.w = this.s.i), (this.s.i -= 2));
		}
		if (final) {
			this.s = this.o = { l: 1 };
			this.b = et;
		}
	};
	Deflate2.prototype.flush = function (sync) {
		if (!this.ondata) err(5);
		if (this.s.l) err(4);
		this.p(this.b, false);
		((this.s.w = this.s.i), (this.s.i -= 2));
		if (sync) {
			var c = new u8(6);
			c[0] = this.s.r >> 3;
			var ep = wfblk(c, (this.s.r & 7) + 1, et);
			this.s.r = 0;
			this.ondata(c.subarray(0, ep >> 3), false);
		}
	};
	return Deflate2;
});
/** @line 1017 */
(function () {
	function t(r, n) {
		if (
			(typeof r == "function" && ((n = r), (r = {})),
			(this.ondata = n),
			(this.o = r || {}),
			(this.s = { l: 0, z: 0 }),
			(this.b = new M(98304)),
			this.o.dictionary)
		) {
			var e = this.o.dictionary.subarray(-32768);
			(this.b.set(e), (this.s.z = this.s.w = e.length));
		}
	}
	return (
		(t.prototype.p = function (r, n) {
			this.ondata(ur(r, this.o, 0, 0, this.s), n);
		}),
		(t.prototype.push = function (r, n) {
			(this.ondata || c(5), this.s.l && c(4));
			var e = r.length + this.s.z;
			if (e > this.b.length) {
				if (e > 2 * this.b.length - 32768) {
					var i = new M(e & -32768);
					(i.set(this.b.subarray(0, this.s.z)), (this.b = i));
				}
				var a = this.b.length - this.s.z;
				(this.b.set(r.subarray(0, a), this.s.z),
					(this.s.z = this.b.length),
					this.p(this.b, !1),
					this.b.set(this.b.subarray(-32768)),
					this.b.set(r.subarray(a), 32768),
					(this.s.z = r.length - a + 32768),
					(this.s.i = 32766),
					(this.s.w = 32768));
			} else (this.b.set(r, this.s.z), (this.s.z += r.length));
			((this.s.l = n & 1),
				(this.s.z > this.s.w + 8191 || n) &&
					(this.p(this.b, n || !1), (this.s.w = this.s.i), (this.s.i -= 2)),
				n && ((this.s = this.o = { l: 1 }), (this.b = ir)));
		}),
		(t.prototype.flush = function (r) {
			if (
				(this.ondata || c(5),
				this.s.l && c(4),
				this.p(this.b, !1),
				(this.s.w = this.s.i),
				(this.s.i -= 2),
				r)
			) {
				var n = new M(6);
				n[0] = this.s.r >> 3;
				var e = kr(n, (this.s.r & 7) + 1, ir);
				((this.s.r = 0), this.ondata(n.subarray(0, e >> 3), !1));
			}
		}),
		t
	);
});
/** @line 1017 */
(function () {
	function t(t, n) {
		if (
			("function" == typeof t && ((n = t), (t = {})),
			(this.ondata = n),
			(this.o = t || {}),
			(this.s = { l: 0, z: 0 }),
			(this.b = new f(98304)),
			this.o.dictionary)
		) {
			var r = this.o.dictionary.subarray(-32768);
			(this.b.set(r), (this.s.z = this.s.w = r.length));
		}
	}
	return (
		(t.prototype.p = function (t, n) {
			this.ondata(X(t, this.o, 0, 0, this.s), n);
		}),
		(t.prototype.push = function (t, n) {
			(this.ondata || Z(5), this.s.l && Z(4));
			var r = t.length + this.s.z;
			if (r > this.b.length) {
				if (r > 2 * this.b.length - 32768) {
					var i = new f(-32768 & r);
					(i.set(this.b.subarray(0, this.s.z)), (this.b = i));
				}
				var e = this.b.length - this.s.z;
				(this.b.set(t.subarray(0, e), this.s.z),
					(this.s.z = this.b.length),
					this.p(this.b, !1),
					this.b.set(this.b.subarray(-32768)),
					this.b.set(t.subarray(e), 32768),
					(this.s.z = t.length - e + 32768),
					(this.s.i = 32766),
					(this.s.w = 32768));
			} else (this.b.set(t, this.s.z), (this.s.z += t.length));
			((this.s.l = 1 & n),
				(this.s.z > this.s.w + 8191 || n) &&
					(this.p(this.b, n || !1), (this.s.w = this.s.i), (this.s.i -= 2)),
				n && ((this.s = this.o = { l: 1 }), (this.b = W)));
		}),
		(t.prototype.flush = function (t) {
			if (
				(this.ondata || Z(5),
				this.s.l && Z(4),
				this.p(this.b, !1),
				(this.s.w = this.s.i),
				(this.s.i -= 2),
				t)
			) {
				var n = new f(6);
				n[0] = this.s.r >> 3;
				var r = N(n, (7 & this.s.r) + 1, W);
				((this.s.r = 0), this.ondata(n.subarray(0, r >> 3), !1));
			}
		}),
		t
	);
});
/** @line 1018 */
(function Deflate2(opts, cb) {
	if (typeof opts == "function") ((cb = opts), (opts = {}));
	this.ondata = cb;
	this.o = opts || {};
	this.s = { l: 0, z: 0 };
	this.b = new u8(98304);
	if (this.o.dictionary) {
		var dict = this.o.dictionary.subarray(-32768);
		this.b.set(dict);
		this.s.z = this.s.w = dict.length;
	}
});
/** @line 1018 */
(function t(r, n) {
	if (
		(typeof r == "function" && ((n = r), (r = {})),
		(this.ondata = n),
		(this.o = r || {}),
		(this.s = { l: 0, z: 0 }),
		(this.b = new M(98304)),
		this.o.dictionary)
	) {
		var e = this.o.dictionary.subarray(-32768);
		(this.b.set(e), (this.s.z = this.s.w = e.length));
	}
});
/** @line 1018 */
(function t(t, n) {
	if (
		("function" == typeof t && ((n = t), (t = {})),
		(this.ondata = n),
		(this.o = t || {}),
		(this.s = { l: 0, z: 0 }),
		(this.b = new f(98304)),
		this.o.dictionary)
	) {
		var r = this.o.dictionary.subarray(-32768);
		(this.b.set(r), (this.s.z = this.s.w = r.length));
	}
});
/** @line 1041 */
(function (chunk, final) {
	if (!this.ondata) err(5);
	if (this.s.l) err(4);
	var endLen = chunk.length + this.s.z;
	if (endLen > this.b.length) {
		if (endLen > 2 * this.b.length - 32768) {
			var newBuf = new u8(endLen & -32768);
			newBuf.set(this.b.subarray(0, this.s.z));
			this.b = newBuf;
		}
		var split = this.b.length - this.s.z;
		this.b.set(chunk.subarray(0, split), this.s.z);
		this.s.z = this.b.length;
		this.p(this.b, false);
		this.b.set(this.b.subarray(-32768));
		this.b.set(chunk.subarray(split), 32768);
		this.s.z = chunk.length - split + 32768;
		((this.s.i = 32766), (this.s.w = 32768));
	} else {
		this.b.set(chunk, this.s.z);
		this.s.z += chunk.length;
	}
	this.s.l = final & 1;
	if (this.s.z > this.s.w + 8191 || final) {
		this.p(this.b, final || false);
		((this.s.w = this.s.i), (this.s.i -= 2));
	}
	if (final) {
		this.s = this.o = { l: 1 };
		this.b = et;
	}
});
/** @line 1041 */
(function (r, n) {
	(this.ondata || c(5), this.s.l && c(4));
	var e = r.length + this.s.z;
	if (e > this.b.length) {
		if (e > 2 * this.b.length - 32768) {
			var i = new M(e & -32768);
			(i.set(this.b.subarray(0, this.s.z)), (this.b = i));
		}
		var a = this.b.length - this.s.z;
		(this.b.set(r.subarray(0, a), this.s.z),
			(this.s.z = this.b.length),
			this.p(this.b, !1),
			this.b.set(this.b.subarray(-32768)),
			this.b.set(r.subarray(a), 32768),
			(this.s.z = r.length - a + 32768),
			(this.s.i = 32766),
			(this.s.w = 32768));
	} else (this.b.set(r, this.s.z), (this.s.z += r.length));
	((this.s.l = n & 1),
		(this.s.z > this.s.w + 8191 || n) &&
			(this.p(this.b, n || !1), (this.s.w = this.s.i), (this.s.i -= 2)),
		n && ((this.s = this.o = { l: 1 }), (this.b = ir)));
});
/** @line 1041 */
(function (t, n) {
	(this.ondata || Z(5), this.s.l && Z(4));
	var r = t.length + this.s.z;
	if (r > this.b.length) {
		if (r > 2 * this.b.length - 32768) {
			var i = new f(-32768 & r);
			(i.set(this.b.subarray(0, this.s.z)), (this.b = i));
		}
		var e = this.b.length - this.s.z;
		(this.b.set(t.subarray(0, e), this.s.z),
			(this.s.z = this.b.length),
			this.p(this.b, !1),
			this.b.set(this.b.subarray(-32768)),
			this.b.set(t.subarray(e), 32768),
			(this.s.z = t.length - e + 32768),
			(this.s.i = 32766),
			(this.s.w = 32768));
	} else (this.b.set(t, this.s.z), (this.s.z += t.length));
	((this.s.l = 1 & n),
		(this.s.z > this.s.w + 8191 || n) &&
			(this.p(this.b, n || !1), (this.s.w = this.s.i), (this.s.i -= 2)),
		n && ((this.s = this.o = { l: 1 }), (this.b = W)));
});
/** @line 1085 */
(function (sync) {
	if (!this.ondata) err(5);
	if (this.s.l) err(4);
	this.p(this.b, false);
	((this.s.w = this.s.i), (this.s.i -= 2));
	if (sync) {
		var c = new u8(6);
		c[0] = this.s.r >> 3;
		var ep = wfblk(c, (this.s.r & 7) + 1, et);
		this.s.r = 0;
		this.ondata(c.subarray(0, ep >> 3), false);
	}
});
/** @line 1085 */
(function (r) {
	if (
		(this.ondata || c(5),
		this.s.l && c(4),
		this.p(this.b, !1),
		(this.s.w = this.s.i),
		(this.s.i -= 2),
		r)
	) {
		var n = new M(6);
		n[0] = this.s.r >> 3;
		var e = kr(n, (this.s.r & 7) + 1, ir);
		((this.s.r = 0), this.ondata(n.subarray(0, e >> 3), !1));
	}
});
/** @line 1085 */
(function (t) {
	if (
		(this.ondata || Z(5),
		this.s.l && Z(4),
		this.p(this.b, !1),
		(this.s.w = this.s.i),
		(this.s.i -= 2),
		t)
	) {
		var n = new f(6);
		n[0] = this.s.r >> 3;
		var r = N(n, (7 & this.s.r) + 1, W);
		((this.s.r = 0), this.ondata(n.subarray(0, r >> 3), !1));
	}
});
/** @line 1109 */
(function () {
	function AsyncDeflate2(opts, cb) {
		astrmify(
			[
				bDflt,
				function () {
					return [Deflate];
				},
			],
			this,
			StrmOpt.call(this, opts, cb),
			function (o) {
				return new Deflate(o);
			},
			6,
			1,
		);
	}
	return AsyncDeflate2;
});
/** @line 1110 */
(function AsyncDeflate2(opts, cb) {
	astrmify(
		[
			bDflt,
			function () {
				return [Deflate];
			},
		],
		this,
		StrmOpt.call(this, opts, cb),
		function (o) {
			return new Deflate(o);
		},
		6,
		1,
	);
});
/** @line 1119 */
(function deflate(data, opts, cb) {
	if (!cb) ((cb = opts), (opts = {}));
	if (typeof cb != "function") err(7);
	return cbify(
		data,
		opts,
		[bDflt],
		function (ev) {
			return pbf(deflateSync(ev.data[0], ev.data[1]));
		},
		0,
		cb,
	);
});
/** @line 1119 */
(function Yt(t, r, n) {
	return (
		n || ((n = r), (r = {})),
		typeof n != "function" && c(7),
		Cr(
			t,
			r,
			[Ur],
			function (e) {
				return fr(jr(e.data[0], e.data[1]));
			},
			0,
			n,
		)
	);
});
/** @line 1119 */
(function tD(t, n, r) {
	return (
		r || ((r = n), (n = {})),
		"function" != typeof r && Z(7),
		tc(
			t,
			n,
			[te],
			function (t) {
				return tu(tC(t.data[0], t.data[1]));
			},
			0,
			r,
		)
	);
});
/** @line 1140 */
(function () {
	function Inflate2(opts, cb) {
		if (typeof opts == "function") ((cb = opts), (opts = {}));
		this.ondata = cb;
		var dict = opts && opts.dictionary && opts.dictionary.subarray(-32768);
		this.s = { i: 0, b: dict ? dict.length : 0 };
		this.o = new u8(32768);
		this.p = new u8(0);
		if (dict) this.o.set(dict);
	}
	Inflate2.prototype.e = function (c) {
		if (!this.ondata) err(5);
		if (this.d) err(4);
		if (!this.p.length) this.p = c;
		else if (c.length) {
			var n = new u8(this.p.length + c.length);
			(n.set(this.p), n.set(c, this.p.length), (this.p = n));
		}
	};
	Inflate2.prototype.c = function (final) {
		this.s.i = +(this.d = final || false);
		var bts = this.s.b;
		var dt = inflt(this.p, this.s, this.o);
		this.ondata(slc(dt, bts, this.s.b), this.d);
		this.o = new u8(dt.buffer, dt.byteOffset);
		if (this.s.b > 262144) {
			var w = this.o.subarray(this.s.b - 32768, this.s.b);
			if (this.o.length > 1048575) this.o = new u8(524288);
			(this.o.set(w), (this.s.b = 32768));
		}
		((this.p = slc(this.p, (this.s.p / 8) | 0)), (this.s.p &= 7));
	};
	Inflate2.prototype.push = function (chunk, final) {
		(this.e(chunk), this.c(final));
	};
	return Inflate2;
});
/** @line 1140 */
(function () {
	function t(r, n) {
		(typeof r == "function" && ((n = r), (r = {})), (this.ondata = n));
		var e = r && r.dictionary && r.dictionary.subarray(-32768);
		((this.s = { i: 0, b: e ? e.length : 0 }),
			(this.o = new M(32768)),
			(this.p = new M(0)),
			e && this.o.set(e));
	}
	return (
		(t.prototype.e = function (r) {
			if ((this.ondata || c(5), this.d && c(4), !this.p.length)) this.p = r;
			else if (r.length) {
				var n = new M(this.p.length + r.length);
				(n.set(this.p), n.set(r, this.p.length), (this.p = n));
			}
		}),
		(t.prototype.c = function (r) {
			this.s.i = +(this.d = r || !1);
			var n = this.s.b,
				e = $r(this.p, this.s, this.o);
			if (
				(this.ondata(k(e, n, this.s.b), this.d),
				(this.o = new M(e.buffer, e.byteOffset)),
				this.s.b > 262144)
			) {
				var i = this.o.subarray(this.s.b - 32768, this.s.b);
				(this.o.length > 1048575 && (this.o = new M(524288)), this.o.set(i), (this.s.b = 32768));
			}
			((this.p = k(this.p, (this.s.p / 8) | 0)), (this.s.p &= 7));
		}),
		(t.prototype.push = function (r, n) {
			(this.e(r), this.c(n));
		}),
		t
	);
});
/** @line 1140 */
(function () {
	function t(t, n) {
		("function" == typeof t && ((n = t), (t = {})), (this.ondata = n));
		var r = t && t.dictionary && t.dictionary.subarray(-32768);
		((this.s = { i: 0, b: r ? r.length : 0 }),
			(this.o = new f(32768)),
			(this.p = new f(0)),
			r && this.o.set(r));
	}
	return (
		(t.prototype.e = function (t) {
			if ((this.ondata || Z(5), this.d && Z(4), this.p.length)) {
				if (t.length) {
					var n = new f(this.p.length + t.length);
					(n.set(this.p), n.set(t, this.p.length), (this.p = n));
				}
			} else this.p = t;
		}),
		(t.prototype.c = function (t) {
			this.s.i = +(this.d = t || !1);
			var n = this.s.b,
				r = $(this.p, this.s, this.o);
			if (
				(this.ondata(F(r, n, this.s.b), this.d),
				(this.o = new f(r.buffer, r.byteOffset)),
				this.s.b > 262144)
			) {
				var i = this.o.subarray(this.s.b - 32768, this.s.b);
				(this.o.length > 1048575 && (this.o = new f(524288)), this.o.set(i), (this.s.b = 32768));
			}
			((this.p = F(this.p, (this.s.p / 8) | 0)), (this.s.p &= 7));
		}),
		(t.prototype.push = function (t, n) {
			(this.e(t), this.c(n));
		}),
		t
	);
});
/** @line 1141 */
(function Inflate2(opts, cb) {
	if (typeof opts == "function") ((cb = opts), (opts = {}));
	this.ondata = cb;
	var dict = opts && opts.dictionary && opts.dictionary.subarray(-32768);
	this.s = { i: 0, b: dict ? dict.length : 0 };
	this.o = new u8(32768);
	this.p = new u8(0);
	if (dict) this.o.set(dict);
});
/** @line 1141 */
(function t(r, n) {
	(typeof r == "function" && ((n = r), (r = {})), (this.ondata = n));
	var e = r && r.dictionary && r.dictionary.subarray(-32768);
	((this.s = { i: 0, b: e ? e.length : 0 }),
		(this.o = new M(32768)),
		(this.p = new M(0)),
		e && this.o.set(e));
});
/** @line 1141 */
(function t(t, n) {
	("function" == typeof t && ((n = t), (t = {})), (this.ondata = n));
	var r = t && t.dictionary && t.dictionary.subarray(-32768);
	((this.s = { i: 0, b: r ? r.length : 0 }),
		(this.o = new f(32768)),
		(this.p = new f(0)),
		r && this.o.set(r));
});
/** @line 1153 */
(function (c) {
	if (!this.ondata) err(5);
	if (this.d) err(4);
	if (!this.p.length) this.p = c;
	else if (c.length) {
		var n = new u8(this.p.length + c.length);
		(n.set(this.p), n.set(c, this.p.length), (this.p = n));
	}
});
/** @line 1153 */
(function (r) {
	if ((this.ondata || c(5), this.d && c(4), !this.p.length)) this.p = r;
	else if (r.length) {
		var n = new M(this.p.length + r.length);
		(n.set(this.p), n.set(r, this.p.length), (this.p = n));
	}
});
/** @line 1153 */
(function (t) {
	if ((this.ondata || Z(5), this.d && Z(4), this.p.length)) {
		if (t.length) {
			var n = new f(this.p.length + t.length);
			(n.set(this.p), n.set(t, this.p.length), (this.p = n));
		}
	} else this.p = t;
});
/** @line 1165 */
(function (final) {
	this.s.i = +(this.d = final || false);
	var bts = this.s.b;
	var dt = inflt(this.p, this.s, this.o);
	this.ondata(slc(dt, bts, this.s.b), this.d);
	this.o = new u8(dt.buffer, dt.byteOffset);
	if (this.s.b > 262144) {
		var w = this.o.subarray(this.s.b - 32768, this.s.b);
		if (this.o.length > 1048575) this.o = new u8(524288);
		(this.o.set(w), (this.s.b = 32768));
	}
	((this.p = slc(this.p, (this.s.p / 8) | 0)), (this.s.p &= 7));
});
/** @line 1165 */
(function (r) {
	this.s.i = +(this.d = r || !1);
	var n = this.s.b,
		e = $r(this.p, this.s, this.o);
	if (
		(this.ondata(k(e, n, this.s.b), this.d),
		(this.o = new M(e.buffer, e.byteOffset)),
		this.s.b > 262144)
	) {
		var i = this.o.subarray(this.s.b - 32768, this.s.b);
		(this.o.length > 1048575 && (this.o = new M(524288)), this.o.set(i), (this.s.b = 32768));
	}
	((this.p = k(this.p, (this.s.p / 8) | 0)), (this.s.p &= 7));
});
/** @line 1194 */
(function () {
	function AsyncInflate2(opts, cb) {
		astrmify(
			[
				bInflt,
				function () {
					return [Inflate];
				},
			],
			this,
			StrmOpt.call(this, opts, cb),
			function (o) {
				return new Inflate(o);
			},
			7,
			0,
		);
	}
	return AsyncInflate2;
});
/** @line 1195 */
(function AsyncInflate2(opts, cb) {
	astrmify(
		[
			bInflt,
			function () {
				return [Inflate];
			},
		],
		this,
		StrmOpt.call(this, opts, cb),
		function (o) {
			return new Inflate(o);
		},
		7,
		0,
	);
});
/** @line 1204 */
(function inflate(data, opts, cb) {
	if (!cb) ((cb = opts), (opts = {}));
	if (typeof cb != "function") err(7);
	return cbify(
		data,
		opts,
		[bInflt],
		function (ev) {
			return pbf(inflateSync(ev.data[0], gopt(ev.data[1])));
		},
		1,
		cb,
	);
});
/** @line 1204 */
(function xt(t, r, n) {
	return (
		n || ((n = r), (r = {})),
		typeof n != "function" && c(7),
		Cr(
			t,
			r,
			[Dr],
			function (e) {
				return fr(Tr(e.data[0], vt(e.data[1])));
			},
			1,
			n,
		)
	);
});
/** @line 1204 */
(function tU(t, n, r) {
	return (
		r || ((r = n), (n = {})),
		"function" != typeof r && Z(7),
		tc(
			t,
			n,
			[ti],
			function (t) {
				return tu(tO(t.data[0], th(t.data[1])));
			},
			1,
			r,
		)
	);
});
/** @line 1220 */
(function () {
	function Gzip2(opts, cb) {
		this.c = crc();
		this.l = 0;
		this.v = 1;
		Deflate.call(this, opts, cb);
	}
	Gzip2.prototype.push = function (chunk, final) {
		this.c.p(chunk);
		this.l += chunk.length;
		Deflate.prototype.push.call(this, chunk, final);
	};
	Gzip2.prototype.p = function (c, f) {
		var raw = dopt(c, this.o, this.v && gzhl(this.o), f && 8, this.s);
		if (this.v) (gzh(raw, this.o), (this.v = 0));
		if (f) (wbytes(raw, raw.length - 8, this.c.d()), wbytes(raw, raw.length - 4, this.l));
		this.ondata(raw, f);
	};
	Gzip2.prototype.flush = function (sync) {
		Deflate.prototype.flush.call(this, sync);
	};
	return Gzip2;
});
/** @line 1220 */
(function () {
	function t(r, n) {
		((this.c = Mr()), (this.l = 0), (this.v = 1), X.call(this, r, n));
	}
	return (
		(t.prototype.push = function (r, n) {
			(this.c.p(r), (this.l += r.length), X.prototype.push.call(this, r, n));
		}),
		(t.prototype.p = function (r, n) {
			var e = ur(r, this.o, this.v && gt(this.o), n && 8, this.s);
			(this.v && (ct(e, this.o), (this.v = 0)),
				n && (B(e, e.length - 8, this.c.d()), B(e, e.length - 4, this.l)),
				this.ondata(e, n));
		}),
		(t.prototype.flush = function (r) {
			X.prototype.flush.call(this, r);
		}),
		t
	);
});
/** @line 1221 */
(function Gzip2(opts, cb) {
	this.c = crc();
	this.l = 0;
	this.v = 1;
	Deflate.call(this, opts, cb);
});
/** @line 1237 */
(function (c, f) {
	var raw = dopt(c, this.o, this.v && gzhl(this.o), f && 8, this.s);
	if (this.v) (gzh(raw, this.o), (this.v = 0));
	if (f) (wbytes(raw, raw.length - 8, this.c.d()), wbytes(raw, raw.length - 4, this.l));
	this.ondata(raw, f);
});
/** @line 1237 */
(function (r, n) {
	var e = ur(r, this.o, this.v && gt(this.o), n && 8, this.s);
	(this.v && (ct(e, this.o), (this.v = 0)),
		n && (B(e, e.length - 8, this.c.d()), B(e, e.length - 4, this.l)),
		this.ondata(e, n));
});
/** @line 1261 */
(function () {
	function AsyncGzip2(opts, cb) {
		astrmify(
			[
				bDflt,
				gze,
				function () {
					return [Deflate, Gzip];
				},
			],
			this,
			StrmOpt.call(this, opts, cb),
			function (o) {
				return new Gzip(o);
			},
			8,
			1,
		);
	}
	return AsyncGzip2;
});
/** @line 1262 */
(function AsyncGzip2(opts, cb) {
	astrmify(
		[
			bDflt,
			gze,
			function () {
				return [Deflate, Gzip];
			},
		],
		this,
		StrmOpt.call(this, opts, cb),
		function (o) {
			return new Gzip(o);
		},
		8,
		1,
	);
});
/** @line 1272 */
(function gzip(data, opts, cb) {
	if (!cb) ((cb = opts), (opts = {}));
	if (typeof cb != "function") err(7);
	return cbify(
		data,
		opts,
		[
			bDflt,
			gze,
			function () {
				return [gzipSync];
			},
		],
		function (ev) {
			return pbf(gzipSync(ev.data[0], ev.data[1]));
		},
		2,
		cb,
	);
});
/** @line 1272 */
(function vn(t, r, n) {
	return (
		n || ((n = r), (r = {})),
		typeof n != "function" && c(7),
		Cr(
			t,
			r,
			[
				Ur,
				Pt,
				function () {
					return [at];
				},
			],
			function (e) {
				return fr(at(e.data[0], e.data[1]));
			},
			2,
			n,
		)
	);
});
/** @line 1272 */
(function tj(t, n, r) {
	return (
		r || ((r = n), (n = {})),
		"function" != typeof r && Z(7),
		tc(
			t,
			n,
			[
				te,
				to,
				function () {
					return [tZ];
				},
			],
			function (t) {
				return tu(tZ(t.data[0], t.data[1]));
			},
			2,
			r,
		)
	);
});
/** @line 1289 */
(function gzipSync(data, opts) {
	if (!opts) opts = {};
	var c = crc(),
		l = data.length;
	c.p(data);
	var d = dopt(data, opts, gzhl(opts), 8),
		s = d.length;
	return (gzh(d, opts), wbytes(d, s - 8, c.d()), wbytes(d, s - 4, l), d);
});
/** @line 1289 */
(function at(t, r) {
	r || (r = {});
	var n = Mr(),
		e = t.length;
	n.p(t);
	var i = ur(t, r, gt(r), 8),
		a = i.length;
	return (ct(i, r), B(i, a - 8, n.d()), B(i, a - 4, e), i);
});
/** @line 1300 */
(function () {
	function Gunzip2(opts, cb) {
		this.v = 1;
		this.r = 0;
		Inflate.call(this, opts, cb);
	}
	Gunzip2.prototype.push = function (chunk, final) {
		for (;;) {
			Inflate.prototype.e.call(this, chunk);
			this.r += chunk.length;
			if (this.v) {
				var p = this.p.subarray(this.v - 1);
				var s = p.length > 3 ? gzs(p) : 4;
				if (s > p.length) {
					if (!final) return;
				} else if (this.v > 1 && this.onmember) {
					this.onmember(this.r - p.length);
				}
				((this.p = p.subarray(s)), (this.v = 0));
			}
			Inflate.prototype.c.call(this, 0);
			if (!this.s.f || this.s.l) break;
			this.v = shft(this.s.p) + 9;
			this.s = { i: 0 };
			this.o = new u8(0);
			chunk = new u8(0);
		}
		if (final) {
			Inflate.prototype.c.call(this, final);
		}
	};
	return Gunzip2;
});
/** @line 1300 */
(function () {
	function t(r, n) {
		((this.v = 1), (this.r = 0), J.call(this, r, n));
	}
	return (
		(t.prototype.push = function (r, n) {
			for (;;) {
				if ((J.prototype.e.call(this, r), (this.r += r.length), this.v)) {
					var e = this.p.subarray(this.v - 1),
						i = e.length > 3 ? pt(e) : 4;
					if (i > e.length) {
						if (!n) return;
					} else this.v > 1 && this.onmember && this.onmember(this.r - e.length);
					((this.p = e.subarray(i)), (this.v = 0));
				}
				if ((J.prototype.c.call(this, 0), !this.s.f || this.s.l)) break;
				((this.v = Ar(this.s.p) + 9), (this.s = { i: 0 }), (this.o = new M(0)), (r = new M(0)));
			}
			n && J.prototype.c.call(this, n);
		}),
		t
	);
});
/** @line 1311 */
(function (chunk, final) {
	for (;;) {
		Inflate.prototype.e.call(this, chunk);
		this.r += chunk.length;
		if (this.v) {
			var p = this.p.subarray(this.v - 1);
			var s = p.length > 3 ? gzs(p) : 4;
			if (s > p.length) {
				if (!final) return;
			} else if (this.v > 1 && this.onmember) {
				this.onmember(this.r - p.length);
			}
			((this.p = p.subarray(s)), (this.v = 0));
		}
		Inflate.prototype.c.call(this, 0);
		if (!this.s.f || this.s.l) break;
		this.v = shft(this.s.p) + 9;
		this.s = { i: 0 };
		this.o = new u8(0);
		chunk = new u8(0);
	}
	if (final) {
		Inflate.prototype.c.call(this, final);
	}
});
/** @line 1311 */
(function (r, n) {
	for (;;) {
		if ((J.prototype.e.call(this, r), (this.r += r.length), this.v)) {
			var e = this.p.subarray(this.v - 1),
				i = e.length > 3 ? pt(e) : 4;
			if (i > e.length) {
				if (!n) return;
			} else this.v > 1 && this.onmember && this.onmember(this.r - e.length);
			((this.p = e.subarray(i)), (this.v = 0));
		}
		if ((J.prototype.c.call(this, 0), !this.s.f || this.s.l)) break;
		((this.v = Ar(this.s.p) + 9), (this.s = { i: 0 }), (this.o = new M(0)), (r = new M(0)));
	}
	n && J.prototype.c.call(this, n);
});
/** @line 1348 */
(function () {
	function AsyncGunzip2(opts, cb) {
		var _this = this;
		astrmify(
			[
				bInflt,
				guze,
				function () {
					return [Inflate, Gunzip];
				},
			],
			this,
			StrmOpt.call(this, opts, cb),
			function (o) {
				var strm = new Gunzip(o);
				strm.onmember = function (offset) {
					return postMessage(offset);
				};
				return strm;
			},
			9,
			0,
			function (offset) {
				return _this.onmember && _this.onmember(offset);
			},
		);
	}
	return AsyncGunzip2;
});
/** @line 1348 */
(function () {
	function t(r, n) {
		var e = this;
		Fr(
			[
				Dr,
				Ht,
				function () {
					return [J, Jr];
				},
			],
			this,
			lr.call(this, r, n),
			function (i) {
				var a = new Jr(i);
				return (
					(a.onmember = function (o) {
						return postMessage(o);
					}),
					a
				);
			},
			9,
			0,
			function (i) {
				return e.onmember && e.onmember(i);
			},
		);
	}
	return t;
});
/** @line 1349 */
(function AsyncGunzip2(opts, cb) {
	var _this = this;
	astrmify(
		[
			bInflt,
			guze,
			function () {
				return [Inflate, Gunzip];
			},
		],
		this,
		StrmOpt.call(this, opts, cb),
		function (o) {
			var strm = new Gunzip(o);
			strm.onmember = function (offset) {
				return postMessage(offset);
			};
			return strm;
		},
		9,
		0,
		function (offset) {
			return _this.onmember && _this.onmember(offset);
		},
	);
});
/** @line 1349 */
(function t(r, n) {
	var e = this;
	Fr(
		[
			Dr,
			Ht,
			function () {
				return [J, Jr];
			},
		],
		this,
		lr.call(this, r, n),
		function (i) {
			var a = new Jr(i);
			return (
				(a.onmember = function (o) {
					return postMessage(o);
				}),
				a
			);
		},
		9,
		0,
		function (i) {
			return e.onmember && e.onmember(i);
		},
	);
});
/** @line 1364 */
(function gunzip(data, opts, cb) {
	if (!cb) ((cb = opts), (opts = {}));
	if (typeof cb != "function") err(7);
	return cbify(
		data,
		opts,
		[
			bInflt,
			guze,
			function () {
				return [gunzipSync];
			},
		],
		function (ev) {
			return pbf(gunzipSync(ev.data[0], ev.data[1]));
		},
		3,
		cb,
	);
});
/** @line 1364 */
(function Jt(t, r, n) {
	return (
		n || ((n = r), (r = {})),
		typeof n != "function" && c(7),
		Cr(
			t,
			r,
			[
				Dr,
				Ht,
				function () {
					return [Kr];
				},
			],
			function (e) {
				return fr(Kr(e.data[0], e.data[1]));
			},
			3,
			n,
		)
	);
});
/** @line 1364 */
(function tG(t, n, r) {
	return (
		r || ((r = n), (n = {})),
		"function" != typeof r && Z(7),
		tc(
			t,
			n,
			[
				ti,
				ts,
				function () {
					return [tL];
				},
			],
			function (t) {
				return tu(tL(t.data[0], t.data[1]));
			},
			3,
			r,
		)
	);
});
/** @line 1375 */
(function gunzipSync(data, opts) {
	var st = gzs(data),
		sc = data.length - st - 8,
		su = gzl(data);
	if (sc < 0 || su > sc * 1032) err(6, "invalid gzip data");
	return inflt(
		data.subarray(st, -8),
		{ i: 2 },
		(opts && opts.out) || new u8(su),
		opts && opts.dictionary,
	);
});
/** @line 1375 */
(function Kr(t, r) {
	var n = pt(t),
		e = t.length - n - 8,
		i = Vt(t);
	return (
		(e < 0 || i > e * 1032) && c(6, "invalid gzip data"),
		$r(t.subarray(n, -8), { i: 2 }, (r && r.out) || new M(i), r && r.dictionary)
	);
});
/** @line 1375 */
(function tL(t, n) {
	var r = tb(t),
		i = t.length - r - 8,
		e = tw(t);
	return (
		(i < 0 || e > 1032 * i) && Z(6, "invalid gzip data"),
		$(t.subarray(r, -8), { i: 2 }, (n && n.out) || new f(e), n && n.dictionary)
	);
});
/** @line 1384 */
(function () {
	function Zlib2(opts, cb) {
		this.c = adler();
		this.v = 1;
		Deflate.call(this, opts, cb);
	}
	Zlib2.prototype.push = function (chunk, final) {
		this.c.p(chunk);
		Deflate.prototype.push.call(this, chunk, final);
	};
	Zlib2.prototype.p = function (c, f) {
		var raw = dopt(c, this.o, this.v && (this.o.dictionary ? 6 : 2), f && 4, this.s);
		if (this.v) (zlh(raw, this.o), (this.v = 0));
		if (f) wbytes(raw, raw.length - 4, this.c.d());
		this.ondata(raw, f);
	};
	Zlib2.prototype.flush = function (sync) {
		Deflate.prototype.flush.call(this, sync);
	};
	return Zlib2;
});
/** @line 1384 */
(function () {
	function t(r, n) {
		((this.c = br()), (this.v = 1), X.call(this, r, n));
	}
	return (
		(t.prototype.push = function (r, n) {
			(this.c.p(r), X.prototype.push.call(this, r, n));
		}),
		(t.prototype.p = function (r, n) {
			var e = ur(r, this.o, this.v && (this.o.dictionary ? 6 : 2), n && 4, this.s);
			(this.v && (yt(e, this.o), (this.v = 0)),
				n && B(e, e.length - 4, this.c.d()),
				this.ondata(e, n));
		}),
		(t.prototype.flush = function (r) {
			X.prototype.flush.call(this, r);
		}),
		t
	);
});
/** @line 1399 */
(function (c, f) {
	var raw = dopt(c, this.o, this.v && (this.o.dictionary ? 6 : 2), f && 4, this.s);
	if (this.v) (zlh(raw, this.o), (this.v = 0));
	if (f) wbytes(raw, raw.length - 4, this.c.d());
	this.ondata(raw, f);
});
/** @line 1399 */
(function (r, n) {
	var e = ur(r, this.o, this.v && (this.o.dictionary ? 6 : 2), n && 4, this.s);
	(this.v && (yt(e, this.o), (this.v = 0)), n && B(e, e.length - 4, this.c.d()), this.ondata(e, n));
});
/** @line 1423 */
(function () {
	function AsyncZlib2(opts, cb) {
		astrmify(
			[
				bDflt,
				zle,
				function () {
					return [Deflate, Zlib];
				},
			],
			this,
			StrmOpt.call(this, opts, cb),
			function (o) {
				return new Zlib(o);
			},
			10,
			1,
		);
	}
	return AsyncZlib2;
});
/** @line 1424 */
(function AsyncZlib2(opts, cb) {
	astrmify(
		[
			bDflt,
			zle,
			function () {
				return [Deflate, Zlib];
			},
		],
		this,
		StrmOpt.call(this, opts, cb),
		function (o) {
			return new Zlib(o);
		},
		10,
		1,
	);
});
/** @line 1434 */
(function zlib(data, opts, cb) {
	if (!cb) ((cb = opts), (opts = {}));
	if (typeof cb != "function") err(7);
	return cbify(
		data,
		opts,
		[
			bDflt,
			zle,
			function () {
				return [zlibSync];
			},
		],
		function (ev) {
			return pbf(zlibSync(ev.data[0], ev.data[1]));
		},
		4,
		cb,
	);
});
/** @line 1434 */
(function pn(t, r, n) {
	return (
		n || ((n = r), (r = {})),
		typeof n != "function" && c(7),
		Cr(
			t,
			r,
			[
				Ur,
				Nt,
				function () {
					return [ft];
				},
			],
			function (e) {
				return fr(ft(e.data[0], e.data[1]));
			},
			4,
			n,
		)
	);
});
/** @line 1434 */
(function tP(t, n, r) {
	return (
		r || ((r = n), (n = {})),
		"function" != typeof r && Z(7),
		tc(
			t,
			n,
			[
				te,
				ta,
				function () {
					return [tN];
				},
			],
			function (t) {
				return tu(tN(t.data[0], t.data[1]));
			},
			4,
			r,
		)
	);
});
/** @line 1451 */
(function zlibSync(data, opts) {
	if (!opts) opts = {};
	var a = adler();
	a.p(data);
	var d = dopt(data, opts, opts.dictionary ? 6 : 2, 4);
	return (zlh(d, opts), wbytes(d, d.length - 4, a.d()), d);
});
/** @line 1451 */
(function ft(t, r) {
	r || (r = {});
	var n = br();
	n.p(t);
	var e = ur(t, r, r.dictionary ? 6 : 2, 4);
	return (yt(e, r), B(e, e.length - 4, n.d()), e);
});
/** @line 1462 */
(function () {
	function Unzlib2(opts, cb) {
		Inflate.call(this, opts, cb);
		this.v = opts && opts.dictionary ? 2 : 1;
	}
	Unzlib2.prototype.push = function (chunk, final) {
		Inflate.prototype.e.call(this, chunk);
		if (this.v) {
			if (this.p.length < 6 && !final) return;
			((this.p = this.p.subarray(zls(this.p, this.v - 1))), (this.v = 0));
		}
		if (final) {
			if (this.p.length < 4) err(6, "invalid zlib data");
			this.p = this.p.subarray(0, -4);
		}
		Inflate.prototype.c.call(this, final);
	};
	return Unzlib2;
});
/** @line 1462 */
(function () {
	function t(r, n) {
		(J.call(this, r, n), (this.v = r && r.dictionary ? 2 : 1));
	}
	return (
		(t.prototype.push = function (r, n) {
			if ((J.prototype.e.call(this, r), this.v)) {
				if (this.p.length < 6 && !n) return;
				((this.p = this.p.subarray(wt(this.p, this.v - 1))), (this.v = 0));
			}
			(n && (this.p.length < 4 && c(6, "invalid zlib data"), (this.p = this.p.subarray(0, -4))),
				J.prototype.c.call(this, n));
		}),
		t
	);
});
/** @line 1472 */
(function (chunk, final) {
	Inflate.prototype.e.call(this, chunk);
	if (this.v) {
		if (this.p.length < 6 && !final) return;
		((this.p = this.p.subarray(zls(this.p, this.v - 1))), (this.v = 0));
	}
	if (final) {
		if (this.p.length < 4) err(6, "invalid zlib data");
		this.p = this.p.subarray(0, -4);
	}
	Inflate.prototype.c.call(this, final);
});
/** @line 1472 */
(function (r, n) {
	if ((J.prototype.e.call(this, r), this.v)) {
		if (this.p.length < 6 && !n) return;
		((this.p = this.p.subarray(wt(this.p, this.v - 1))), (this.v = 0));
	}
	(n && (this.p.length < 4 && c(6, "invalid zlib data"), (this.p = this.p.subarray(0, -4))),
		J.prototype.c.call(this, n));
});
/** @line 1494 */
(function () {
	function AsyncUnzlib2(opts, cb) {
		astrmify(
			[
				bInflt,
				zule,
				function () {
					return [Inflate, Unzlib];
				},
			],
			this,
			StrmOpt.call(this, opts, cb),
			function (o) {
				return new Unzlib(o);
			},
			11,
			0,
		);
	}
	return AsyncUnzlib2;
});
/** @line 1495 */
(function AsyncUnzlib2(opts, cb) {
	astrmify(
		[
			bInflt,
			zule,
			function () {
				return [Inflate, Unzlib];
			},
		],
		this,
		StrmOpt.call(this, opts, cb),
		function (o) {
			return new Unzlib(o);
		},
		11,
		0,
	);
});
/** @line 1505 */
(function unzlib(data, opts, cb) {
	if (!cb) ((cb = opts), (opts = {}));
	if (typeof cb != "function") err(7);
	return cbify(
		data,
		opts,
		[
			bInflt,
			zule,
			function () {
				return [unzlibSync];
			},
		],
		function (ev) {
			return pbf(unzlibSync(ev.data[0], gopt(ev.data[1])));
		},
		5,
		cb,
	);
});
/** @line 1505 */
(function Qt(t, r, n) {
	return (
		n || ((n = r), (r = {})),
		typeof n != "function" && c(7),
		Cr(
			t,
			r,
			[
				Dr,
				Rt,
				function () {
					return [Xr];
				},
			],
			function (e) {
				return fr(Xr(e.data[0], vt(e.data[1])));
			},
			5,
			n,
		)
	);
});
/** @line 1505 */
(function tW(t, n, r) {
	return (
		r || ((r = n), (n = {})),
		"function" != typeof r && Z(7),
		tc(
			t,
			n,
			[
				ti,
				tf,
				function () {
					return [tY];
				},
			],
			function (t) {
				return tu(tY(t.data[0], th(t.data[1])));
			},
			5,
			r,
		)
	);
});
/** @line 1516 */
(function unzlibSync(data, opts) {
	return inflt(
		data.subarray(zls(data, opts && opts.dictionary), -4),
		{ i: 2 },
		opts && opts.out,
		opts && opts.dictionary,
	);
});
/** @line 1525 */
(function () {
	function Decompress2(opts, cb) {
		this.o = StrmOpt.call(this, opts, cb) || {};
		this.G = Gunzip;
		this.I = Inflate;
		this.Z = Unzlib;
	}
	Decompress2.prototype.i = function () {
		var _this = this;
		this.s.ondata = function (dat, final) {
			_this.ondata(dat, final);
		};
	};
	Decompress2.prototype.push = function (chunk, final) {
		if (!this.ondata) err(5);
		if (!this.s) {
			if (this.p && this.p.length) {
				var n = new u8(this.p.length + chunk.length);
				(n.set(this.p), n.set(chunk, this.p.length));
				this.p = n;
			} else this.p = chunk;
			if (this.p.length > 2 || final) {
				this.s =
					this.p[0] == 31 && this.p[1] == 139 && this.p[2] == 8
						? new this.G(this.o)
						: (this.p[0] & 15) != 8 || this.p[0] >> 4 > 7 || ((this.p[0] << 8) | this.p[1]) % 31
							? new this.I(this.o)
							: new this.Z(this.o);
				this.i();
				this.s.push(this.p, final);
				this.p = null;
			}
		} else this.s.push(chunk, final);
	};
	return Decompress2;
});
/** @line 1525 */
(function () {
	function t(r, n) {
		((this.o = lr.call(this, r, n) || {}), (this.G = Jr), (this.I = J), (this.Z = Qr));
	}
	return (
		(t.prototype.i = function () {
			var r = this;
			this.s.ondata = function (n, e) {
				r.ondata(n, e);
			};
		}),
		(t.prototype.push = function (r, n) {
			if ((this.ondata || c(5), this.s)) this.s.push(r, n);
			else {
				if (this.p && this.p.length) {
					var e = new M(this.p.length + r.length);
					(e.set(this.p), e.set(r, this.p.length), (this.p = e));
				} else this.p = r;
				(this.p.length > 2 || n) &&
					((this.s =
						this.p[0] == 31 && this.p[1] == 139 && this.p[2] == 8
							? new this.G(this.o)
							: (this.p[0] & 15) != 8 || this.p[0] >> 4 > 7 || ((this.p[0] << 8) | this.p[1]) % 31
								? new this.I(this.o)
								: new this.Z(this.o)),
					this.i(),
					this.s.push(this.p, n),
					(this.p = null));
			}
		}),
		t
	);
});
/** @line 1525 */
(function () {
	function t(t, n) {
		((this.o = tM.call(this, t, n) || {}), (this.G = t$), (this.I = tT), (this.Z = tR));
	}
	return (
		(t.prototype.i = function () {
			var t = this;
			this.s.ondata = function (n, r) {
				t.ondata(n, r);
			};
		}),
		(t.prototype.push = function (t, n) {
			if ((this.ondata || Z(5), this.s)) this.s.push(t, n);
			else {
				if (this.p && this.p.length) {
					var r = new f(this.p.length + t.length);
					(r.set(this.p), r.set(t, this.p.length), (this.p = r));
				} else this.p = t;
				(this.p.length > 2 || n) &&
					((this.s =
						31 == this.p[0] && 139 == this.p[1] && 8 == this.p[2]
							? new this.G(this.o)
							: (15 & this.p[0]) != 8 || this.p[0] >> 4 > 7 || ((this.p[0] << 8) | this.p[1]) % 31
								? new this.I(this.o)
								: new this.Z(this.o)),
					this.i(),
					this.s.push(this.p, n),
					(this.p = null));
			}
		}),
		t
	);
});
/** @line 1526 */
(function Decompress2(opts, cb) {
	this.o = StrmOpt.call(this, opts, cb) || {};
	this.G = Gunzip;
	this.I = Inflate;
	this.Z = Unzlib;
});
/** @line 1526 */
(function t(r, n) {
	((this.o = lr.call(this, r, n) || {}), (this.G = Jr), (this.I = J), (this.Z = Qr));
});
/** @line 1545 */
(function (chunk, final) {
	if (!this.ondata) err(5);
	if (!this.s) {
		if (this.p && this.p.length) {
			var n = new u8(this.p.length + chunk.length);
			(n.set(this.p), n.set(chunk, this.p.length));
			this.p = n;
		} else this.p = chunk;
		if (this.p.length > 2 || final) {
			this.s =
				this.p[0] == 31 && this.p[1] == 139 && this.p[2] == 8
					? new this.G(this.o)
					: (this.p[0] & 15) != 8 || this.p[0] >> 4 > 7 || ((this.p[0] << 8) | this.p[1]) % 31
						? new this.I(this.o)
						: new this.Z(this.o);
			this.i();
			this.s.push(this.p, final);
			this.p = null;
		}
	} else this.s.push(chunk, final);
});
/** @line 1545 */
(function (r, n) {
	if ((this.ondata || c(5), this.s)) this.s.push(r, n);
	else {
		if (this.p && this.p.length) {
			var e = new M(this.p.length + r.length);
			(e.set(this.p), e.set(r, this.p.length), (this.p = e));
		} else this.p = r;
		(this.p.length > 2 || n) &&
			((this.s =
				this.p[0] == 31 && this.p[1] == 139 && this.p[2] == 8
					? new this.G(this.o)
					: (this.p[0] & 15) != 8 || this.p[0] >> 4 > 7 || ((this.p[0] << 8) | this.p[1]) % 31
						? new this.I(this.o)
						: new this.Z(this.o)),
			this.i(),
			this.s.push(this.p, n),
			(this.p = null));
	}
});
/** @line 1545 */
(function (t, n) {
	if ((this.ondata || Z(5), this.s)) this.s.push(t, n);
	else {
		if (this.p && this.p.length) {
			var r = new f(this.p.length + t.length);
			(r.set(this.p), r.set(t, this.p.length), (this.p = r));
		} else this.p = t;
		(this.p.length > 2 || n) &&
			((this.s =
				31 == this.p[0] && 139 == this.p[1] && 8 == this.p[2]
					? new this.G(this.o)
					: (15 & this.p[0]) != 8 || this.p[0] >> 4 > 7 || ((this.p[0] << 8) | this.p[1]) % 31
						? new this.I(this.o)
						: new this.Z(this.o)),
			this.i(),
			this.s.push(this.p, n),
			(this.p = null));
	}
});
/** @line 1576 */
(function () {
	function AsyncDecompress2(opts, cb) {
		Decompress.call(this, opts, cb);
		this.queuedSize = 0;
		this.G = AsyncGunzip;
		this.I = AsyncInflate;
		this.Z = AsyncUnzlib;
	}
	AsyncDecompress2.prototype.i = function () {
		var _this = this;
		this.s.ondata = function (err2, dat, final) {
			_this.ondata(err2, dat, final);
		};
		this.s.ondrain = function (size) {
			_this.queuedSize -= size;
			if (_this.ondrain) _this.ondrain(size);
		};
	};
	AsyncDecompress2.prototype.push = function (chunk, final) {
		this.queuedSize += chunk.length;
		Decompress.prototype.push.call(this, chunk, final);
	};
	return AsyncDecompress2;
});
/** @line 1576 */
(function () {
	function t(r, n) {
		(st.call(this, r, n), (this.queuedSize = 0), (this.G = dt), (this.I = mt), (this.Z = Kt));
	}
	return (
		(t.prototype.i = function () {
			var r = this;
			((this.s.ondata = function (n, e, i) {
				r.ondata(n, e, i);
			}),
				(this.s.ondrain = function (n) {
					((r.queuedSize -= n), r.ondrain && r.ondrain(n));
				}));
		}),
		(t.prototype.push = function (r, n) {
			((this.queuedSize += r.length), st.prototype.push.call(this, r, n));
		}),
		t
	);
});
/** @line 1577 */
(function AsyncDecompress2(opts, cb) {
	Decompress.call(this, opts, cb);
	this.queuedSize = 0;
	this.G = AsyncGunzip;
	this.I = AsyncInflate;
	this.Z = AsyncUnzlib;
});
/** @line 1577 */
(function t(r, n) {
	(st.call(this, r, n), (this.queuedSize = 0), (this.G = dt), (this.I = mt), (this.Z = Kt));
});
/** @line 1584 */
(function () {
	var _this = this;
	this.s.ondata = function (err2, dat, final) {
		_this.ondata(err2, dat, final);
	};
	this.s.ondrain = function (size) {
		_this.queuedSize -= size;
		if (_this.ondrain) _this.ondrain(size);
	};
});
/** @line 1584 */
(function () {
	var r = this;
	((this.s.ondata = function (n, e, i) {
		r.ondata(n, e, i);
	}),
		(this.s.ondrain = function (n) {
			((r.queuedSize -= n), r.ondrain && r.ondrain(n));
		}));
});
/** @line 1607 */
(function decompress(data, opts, cb) {
	if (!cb) ((cb = opts), (opts = {}));
	if (typeof cb != "function") err(7);
	return data[0] == 31 && data[1] == 139 && data[2] == 8
		? gunzip(data, opts, cb)
		: (data[0] & 15) != 8 || data[0] >> 4 > 7 || ((data[0] << 8) | data[1]) % 31
			? inflate(data, opts, cb)
			: unzlib(data, opts, cb);
});
/** @line 1607 */
(function yn(t, r, n) {
	return (
		n || ((n = r), (r = {})),
		typeof n != "function" && c(7),
		t[0] == 31 && t[1] == 139 && t[2] == 8
			? Jt(t, r, n)
			: (t[0] & 15) != 8 || t[0] >> 4 > 7 || ((t[0] << 8) | t[1]) % 31
				? xt(t, r, n)
				: Qt(t, r, n)
	);
});
/** @line 1607 */
(function tQ(t, n, r) {
	return (
		r || ((r = n), (n = {})),
		"function" != typeof r && Z(7),
		31 == t[0] && 139 == t[1] && 8 == t[2]
			? tG(t, n, r)
			: (15 & t[0]) != 8 || t[0] >> 4 > 7 || ((t[0] << 8) | t[1]) % 31
				? tU(t, n, r)
				: tW(t, n, r)
	);
});
/** @line 1624 */
(function decompressSync(data, opts) {
	return data[0] == 31 && data[1] == 139 && data[2] == 8
		? gunzipSync(data, opts)
		: (data[0] & 15) != 8 || data[0] >> 4 > 7 || ((data[0] << 8) | data[1]) % 31
			? inflateSync(data, opts)
			: unzlibSync(data, opts);
});
/** @line 1624 */
(function tX(t, n) {
	return 31 == t[0] && 139 == t[1] && 8 == t[2]
		? tL(t, n)
		: (15 & t[0]) != 8 || t[0] >> 4 > 7 || ((t[0] << 8) | t[1]) % 31
			? tO(t, n)
			: tY(t, n);
});
/** @line 1632 */
(function (d, p, t, o) {
	for (var k in d) {
		var val = d[k],
			n = p + k,
			op = o;
		if (Array.isArray(val)) ((op = mrg(o, val[1])), (val = val[0]));
		if (ArrayBuffer.isView(val)) t[n] = [val, op];
		else {
			t[(n += "/")] = [new u8(0), op];
			fltn(val, n, t, o);
		}
	}
});
/** @line 1632 */
(function (t, r, n, e) {
	for (var i in t) {
		var a = t[i],
			o = r + i,
			f = e;
		(Array.isArray(a) && ((f = Sr(e, a[1])), (a = a[0])),
			ArrayBuffer.isView(a) ? (n[o] = [a, f]) : ((n[(o += "/")] = [new M(0), f]), zt(a, o, n, e)));
	}
});
/** @line 1657 */
(function (d) {
	for (var r = "", i2 = 0; ;) {
		var c = d[i2++];
		var eb = (c > 127) + (c > 223) + (c > 239);
		if (i2 + eb > d.length) return { s: r, r: slc(d, i2 - 1) };
		if (!eb) r += String.fromCharCode(c);
		else if (eb == 3) {
			((c =
				(((c & 15) << 18) | ((d[i2++] & 63) << 12) | ((d[i2++] & 63) << 6) | (d[i2++] & 63)) -
				65536),
				(r += String.fromCharCode(55296 | (c >> 10), 56320 | (c & 1023))));
		} else if (eb & 1) r += String.fromCharCode(((c & 31) << 6) | (d[i2++] & 63));
		else r += String.fromCharCode(((c & 15) << 12) | ((d[i2++] & 63) << 6) | (d[i2++] & 63));
	}
});
/** @line 1657 */
(function (t) {
	for (var r = "", n = 0; ;) {
		var e = t[n++],
			i = (e > 127) + (e > 223) + (e > 239);
		if (n + i > t.length) return { s: r, r: k(t, n - 1) };
		i
			? i == 3
				? ((e =
						(((e & 15) << 18) | ((t[n++] & 63) << 12) | ((t[n++] & 63) << 6) | (t[n++] & 63)) -
						65536),
					(r += String.fromCharCode(55296 | (e >> 10), 56320 | (e & 1023))))
				: i & 1
					? (r += String.fromCharCode(((e & 31) << 6) | (t[n++] & 63)))
					: (r += String.fromCharCode(((e & 15) << 12) | ((t[n++] & 63) << 6) | (t[n++] & 63)))
			: (r += String.fromCharCode(e));
	}
});
/** @line 1657 */
(function (t) {
	for (var n = "", r = 0; ;) {
		var i = t[r++],
			e = (i > 127) + (i > 223) + (i > 239);
		if (r + e > t.length) return { s: n, r: F(t, r - 1) };
		e
			? 3 == e
				? (n += String.fromCharCode(
						55296 |
							((i =
								(((15 & i) << 18) | ((63 & t[r++]) << 12) | ((63 & t[r++]) << 6) | (63 & t[r++])) -
								65536) >>
								10),
						56320 | (1023 & i),
					))
				: 1 & e
					? (n += String.fromCharCode(((31 & i) << 6) | (63 & t[r++])))
					: (n += String.fromCharCode(((15 & i) << 12) | ((63 & t[r++]) << 6) | (63 & t[r++])))
			: (n += String.fromCharCode(i));
	}
});
/** @line 1678 */
(function () {
	function DecodeUTF82(cb) {
		this.ondata = cb;
		if (tds) this.t = new TextDecoder();
		else this.p = et;
	}
	DecodeUTF82.prototype.push = function (chunk, final) {
		if (!this.ondata) err(5);
		final = !!final;
		if (this.t) {
			this.ondata(this.t.decode(chunk, { stream: true }), final);
			if (final) {
				if (this.t.decode().length) err(8);
				this.t = null;
			}
			return;
		}
		if (!this.p) err(4);
		var dat = new u8(this.p.length + chunk.length);
		dat.set(this.p);
		dat.set(chunk, this.p.length);
		var _a2 = dutf8(dat),
			s = _a2.s,
			r = _a2.r;
		if (final) {
			if (r.length) err(8);
			this.p = null;
		} else this.p = r;
		this.ondata(s, final);
	};
	return DecodeUTF82;
});
/** @line 1678 */
(function () {
	function t(r) {
		((this.ondata = r), Xt ? (this.t = new TextDecoder()) : (this.p = ir));
	}
	return (
		(t.prototype.push = function (r, n) {
			if ((this.ondata || c(5), (n = !!n), this.t)) {
				(this.ondata(this.t.decode(r, { stream: !0 }), n),
					n && (this.t.decode().length && c(8), (this.t = null)));
				return;
			}
			this.p || c(4);
			var e = new M(this.p.length + r.length);
			(e.set(this.p), e.set(r, this.p.length));
			var i = kt(e),
				a = i.s,
				o = i.r;
			(n ? (o.length && c(8), (this.p = null)) : (this.p = o), this.ondata(a, n));
		}),
		t
	);
});
/** @line 1695 */
(function (chunk, final) {
	if (!this.ondata) err(5);
	final = !!final;
	if (this.t) {
		this.ondata(this.t.decode(chunk, { stream: true }), final);
		if (final) {
			if (this.t.decode().length) err(8);
			this.t = null;
		}
		return;
	}
	if (!this.p) err(4);
	var dat = new u8(this.p.length + chunk.length);
	dat.set(this.p);
	dat.set(chunk, this.p.length);
	var _a2 = dutf8(dat),
		s = _a2.s,
		r = _a2.r;
	if (final) {
		if (r.length) err(8);
		this.p = null;
	} else this.p = r;
	this.ondata(s, final);
});
/** @line 1695 */
(function (r, n) {
	if ((this.ondata || c(5), (n = !!n), this.t)) {
		(this.ondata(this.t.decode(r, { stream: !0 }), n),
			n && (this.t.decode().length && c(8), (this.t = null)));
		return;
	}
	this.p || c(4);
	var e = new M(this.p.length + r.length);
	(e.set(this.p), e.set(r, this.p.length));
	var i = kt(e),
		a = i.s,
		o = i.r;
	(n ? (o.length && c(8), (this.p = null)) : (this.p = o), this.ondata(a, n));
});
/** @line 1729 */
(function () {
	function EncodeUTF82(cb) {
		this.ondata = cb;
		this.p = "";
	}
	EncodeUTF82.prototype.push = function (chunk, final) {
		if (!this.ondata) err(5);
		if (this.d) err(4);
		chunk = this.p + chunk;
		if (chunk && !final) {
			var end = chunk.length - ((chunk.charCodeAt(chunk.length - 1) & 64512) == 55296);
			this.p = chunk.slice(end);
			chunk = chunk.slice(0, end);
		}
		this.ondata(strToU8(chunk), (this.d = final || false));
	};
	return EncodeUTF82;
});
/** @line 1729 */
(function () {
	function t(r) {
		((this.ondata = r), (this.p = ""));
	}
	return (
		(t.prototype.push = function (r, n) {
			if ((this.ondata || c(5), this.d && c(4), (r = this.p + r), r && !n)) {
				var e = r.length - ((r.charCodeAt(r.length - 1) & 64512) == 55296);
				((this.p = r.slice(e)), (r = r.slice(0, e)));
			}
			this.ondata(or(r), (this.d = n || !1));
		}),
		t
	);
});
/** @line 1729 */
(function () {
	function t(t) {
		((this.ondata = t), (this.p = ""));
	}
	return (
		(t.prototype.push = function (t, n) {
			if ((this.ondata || Z(5), this.d && Z(4), (t = this.p + t) && !n)) {
				var r = t.length - ((64512 & t.charCodeAt(t.length - 1)) == 55296);
				((this.p = t.slice(r)), (t = t.slice(0, r)));
			}
			this.ondata(t6(t), (this.d = n || !1));
		}),
		t
	);
});
/** @line 1743 */
(function (chunk, final) {
	if (!this.ondata) err(5);
	if (this.d) err(4);
	chunk = this.p + chunk;
	if (chunk && !final) {
		var end = chunk.length - ((chunk.charCodeAt(chunk.length - 1) & 64512) == 55296);
		this.p = chunk.slice(end);
		chunk = chunk.slice(0, end);
	}
	this.ondata(strToU8(chunk), (this.d = final || false));
});
/** @line 1743 */
(function (r, n) {
	if ((this.ondata || c(5), this.d && c(4), (r = this.p + r), r && !n)) {
		var e = r.length - ((r.charCodeAt(r.length - 1) & 64512) == 55296);
		((this.p = r.slice(e)), (r = r.slice(0, e)));
	}
	this.ondata(or(r), (this.d = n || !1));
});
/** @line 1743 */
(function (t, n) {
	if ((this.ondata || Z(5), this.d && Z(4), (t = this.p + t) && !n)) {
		var r = t.length - ((64512 & t.charCodeAt(t.length - 1)) == 55296);
		((this.p = t.slice(r)), (t = t.slice(0, r)));
	}
	this.ondata(t6(t), (this.d = n || !1));
});
/** @line 1766 */
(function strToU8(str, latin1) {
	if (latin1) {
		var ar_1 = new u8(str.length);
		for (var i2 = 0; i2 < str.length; ++i2) ar_1[i2] = str.charCodeAt(i2);
		return ar_1;
	}
	if (te) return te.encode(str);
	var l = str.length;
	var ar = new u8(str.length + (str.length >> 1));
	var ai = 0;
	var w = function (v) {
		ar[ai++] = v;
	};
	for (var i2 = 0; i2 < l; ++i2) {
		if (ai + 5 > ar.length) {
			var n = new u8(ai + 8 + ((l - i2) << 1));
			n.set(ar);
			ar = n;
		}
		var c = str.charCodeAt(i2);
		if (c < 128 || latin1) w(c);
		else if (c < 2048) (w(192 | (c >> 6)), w(128 | (c & 63)));
		else if (c > 55295 && c < 57344)
			((c = (65536 + ((c & 1023) << 10)) | (str.charCodeAt(++i2) & 1023)),
				w(240 | (c >> 18)),
				w(128 | ((c >> 12) & 63)),
				w(128 | ((c >> 6) & 63)),
				w(128 | (c & 63)));
		else (w(224 | (c >> 12)), w(128 | ((c >> 6) & 63)), w(128 | (c & 63)));
	}
	return slc(ar, 0, ai);
});
/** @line 1766 */
(function or(t, r) {
	if (r) {
		for (var n = new M(t.length), e = 0; e < t.length; ++e) n[e] = t.charCodeAt(e);
		return n;
	}
	if (Ut) return Ut.encode(t);
	for (
		var i = t.length,
			a = new M(t.length + (t.length >> 1)),
			o = 0,
			f = function (h) {
				a[o++] = h;
			},
			e = 0;
		e < i;
		++e
	) {
		if (o + 5 > a.length) {
			var l = new M(o + 8 + ((i - e) << 1));
			(l.set(a), (a = l));
		}
		var s = t.charCodeAt(e);
		s < 128 || r
			? f(s)
			: s < 2048
				? (f(192 | (s >> 6)), f(128 | (s & 63)))
				: s > 55295 && s < 57344
					? ((s = (65536 + ((s & 1023) << 10)) | (t.charCodeAt(++e) & 1023)),
						f(240 | (s >> 18)),
						f(128 | ((s >> 12) & 63)),
						f(128 | ((s >> 6) & 63)),
						f(128 | (s & 63)))
					: (f(224 | (s >> 12)), f(128 | ((s >> 6) & 63)), f(128 | (s & 63)));
	}
	return k(a, 0, o);
});
/** @line 1766 */
(function t6(t, n) {
	if (n) {
		for (var r = new f(t.length), i = 0; i < t.length; ++i) r[i] = t.charCodeAt(i);
		return r;
	}
	if (t1) return t1.encode(t);
	for (
		var e = t.length,
			o = new f(t.length + (t.length >> 1)),
			s = 0,
			a = function (t) {
				o[s++] = t;
			},
			i = 0;
		i < e;
		++i
	) {
		if (s + 5 > o.length) {
			var u = new f(s + 8 + ((e - i) << 1));
			(u.set(o), (o = u));
		}
		var h = t.charCodeAt(i);
		h < 128 || n
			? a(h)
			: (h < 2048
					? a(192 | (h >> 6))
					: (h > 55295 && h < 57344
							? (a(240 | ((h = (65536 + ((1023 & h) << 10)) | (1023 & t.charCodeAt(++i))) >> 18)),
								a(128 | ((h >> 12) & 63)))
							: a(224 | (h >> 12)),
						a(128 | ((h >> 6) & 63))),
				a(128 | (63 & h)));
	}
	return F(o, 0, s);
});
/** @line 1805 */
(function strFromU8(dat, latin1) {
	if (latin1) {
		var r = "";
		for (var i2 = 0; i2 < dat.length; i2 += 16384)
			r += String.fromCharCode.apply(null, dat.subarray(i2, i2 + 16384));
		return r;
	} else if (td) {
		return td.decode(dat);
	} else {
		var _a2 = dutf8(dat),
			s = _a2.s,
			r = _a2.r;
		if (r.length) err(8);
		return s;
	}
});
/** @line 1805 */
(function ut(t, r) {
	if (r) {
		for (var n = "", e = 0; e < t.length; e += 16384)
			n += String.fromCharCode.apply(null, t.subarray(e, e + 16384));
		return n;
	} else {
		if (ht) return ht.decode(t);
		var i = kt(t),
			a = i.s,
			n = i.r;
		return (n.length && c(8), a);
	}
});
/** @line 1805 */
(function t4(t, n) {
	if (n) {
		for (var r = "", i = 0; i < t.length; i += 16384)
			r += String.fromCharCode.apply(null, t.subarray(i, i + 16384));
		return r;
	}
	if (t0) return t0.decode(t);
	var e = t5(t),
		o = e.s,
		r = e.r;
	return (r.length && Z(8), o);
});
/** @line 1830 */
(function (e) {
	return new Date(
		(e >> 25) + 1980,
		((e >> 21) & 15) - 1,
		(e >> 16) & 31,
		(e >> 11) & 31,
		(e >> 5) & 63,
		(e & 31) << 1,
	);
});
/** @line 1830 */
(function (t) {
	return new Date(
		(t >> 25) + 1980,
		((t >> 21) & 15) - 1,
		(t >> 16) & 31,
		(t >> 11) & 31,
		(t >> 5) & 63,
		(31 & t) << 1,
	);
});
/** @line 1832 */
(function (d, b, c) {
	var fnl = b2(d, b + 28),
		efl = b2(d, b + 30),
		fn = dzs(d.subarray(b + 46, b + 46 + fnl), b2(d, b + 8) & 2048, c),
		es = b + 46 + fnl;
	var _a2 = z64hs(d, es, efl, b4(d, b + 20), b4(d, b + 24), b4(d, b + 42)),
		sc = _a2[0],
		su = _a2[1],
		off = _a2[2];
	return [
		b2(d, b + 10),
		rzd(b4(d, b + 12)),
		sc,
		su,
		fn,
		es + efl + b2(d, b + 32),
		b4(d, b + 38),
		off,
	];
});
/** @line 1832 */
(function (t, r, n) {
	var e = Y(t, r + 28),
		i = Y(t, r + 30),
		a = rn(t.subarray(r + 46, r + 46 + e), Y(t, r + 8) & 2048, n),
		o = r + 46 + e,
		f = en(t, o, i, H(t, r + 20), H(t, r + 24), H(t, r + 42)),
		l = f[0],
		s = f[1],
		h = f[2];
	return [Y(t, r + 10), tn(H(t, r + 12)), l, s, a, o + i + Y(t, r + 32), H(t, r + 38), h];
});
/** @line 1832 */
(function (t, n, r) {
	var i = tp(t, n + 28),
		e = tp(t, n + 30),
		o = nt(t.subarray(n + 46, n + 46 + i), 2048 & tp(t, n + 8), r),
		s = n + 46 + i,
		a = ni(t, s, e, tv(t, n + 20), tv(t, n + 24), tv(t, n + 42)),
		f = a[0],
		u = a[1],
		h = a[2];
	return [tp(t, n + 10), nn(tv(t, n + 12)), f, u, o, s + e + tp(t, n + 32), tv(t, n + 38), h];
});
/** @line 1838 */
(function (d, b, l, sc, su, off) {
	var nsc = sc == 4294967295,
		nsu = su == 4294967295,
		noff = off == 4294967295,
		e = b + l;
	var nf = nsc + nsu + noff;
	if (nf) {
		for (; b + 4 < e; b += 4 + b2(d, b + 2)) {
			if (b2(d, b) == 1) {
				return [
					nsc ? b8(d, b + 4 + 8 * nsu) : sc,
					nsu ? b8(d, b + 4) : su,
					noff ? b8(d, b + 4 + 8 * (nsu + nsc)) : off,
					1,
				];
			}
		}
	}
	return [sc, su, off, 0];
});
/** @line 1838 */
(function (t, r, n, e, i, a) {
	var o = e == 4294967295,
		f = i == 4294967295,
		l = a == 4294967295,
		s = r + n,
		h = o + f + l;
	if (h) {
		for (; r + 4 < s; r += 4 + Y(t, r + 2))
			if (Y(t, r) == 1)
				return [
					o ? sr(t, r + 4 + 8 * f) : e,
					f ? sr(t, r + 4) : i,
					l ? sr(t, r + 4 + 8 * (f + o)) : a,
					1,
				];
	}
	return [e, i, a, 0];
});
/** @line 1838 */
(function (t, n, r, i, e, o) {
	var s = 0xffffffff == i,
		a = 0xffffffff == e,
		f = 0xffffffff == o,
		u = n + r;
	if (s + a + f) {
		for (; n + 4 < u; n += 4 + tp(t, n + 2))
			if (1 == tp(t, n))
				return [
					s ? td(t, n + 4 + 8 * a) : i,
					a ? td(t, n + 4) : e,
					f ? td(t, n + 4 + 8 * (a + s)) : o,
					1,
				];
	}
	return [i, e, o, 0];
});
/** @line 1856 */
(function (ex) {
	var le = 0;
	if (ex) {
		for (var k in ex) {
			var l = ex[k].length;
			le += l + 4;
		}
	}
	if (le > 65535) err(9);
	return le;
});
/** @line 1856 */
(function (t) {
	var r = 0;
	if (t)
		for (var n in t) {
			var e = t[n].length;
			r += e + 4;
		}
	return (r > 65535 && c(9), r);
});
/** @line 1856 */
(function (t) {
	var n = 0;
	if (t) for (var r in t) n += t[r].length + 4;
	return (n > 65535 && Z(9), n);
});
/** @line 1871 */
(function (d, b, f, fn, u, c, ce, co) {
	var fl2 = fn.length,
		col = co && co.length;
	var ex = f.extra,
		su = f.size;
	if (ex && ex[1]) err(9);
	(wbytes(d, b, ce >= 0 ? 33639248 : 67324752), (b += 4));
	if (ce >= 0) ((d[b++] = 20), (d[b++] = f.os));
	((d[b] = 20), (b += 2));
	((d[b++] = (f.flag << 1) | (c < 0 && 8)), (d[b++] = u && 8));
	((d[b++] = f.compression), (d[b++] = f.compression >> 8));
	var dt = new Date(f.mtime == null ? Date.now() : f.mtime),
		y = dt.getFullYear() - 1980;
	if (y < 0 || y > 119) err(10);
	(wbytes(
		d,
		b,
		(y << 25) |
			((dt.getMonth() + 1) << 21) |
			(dt.getDate() << 16) |
			(dt.getHours() << 11) |
			(dt.getMinutes() << 5) |
			(dt.getSeconds() >> 1),
	),
		(b += 4));
	if (c >= 0) {
		var z64s = z64es(su, c, ce);
		if (z64s) {
			var z64e = new u8(z64s - 4);
			ex = mrg(ex || {}, { 1: z64e });
			wbytes8(z64e, 0, su);
			wbytes8(z64e, 8, c);
			if (ce >= 0) {
				wbytes8(z64e, 16, ce);
				ce = 4294967295;
			}
			su = c = 4294967295;
		}
		wbytes(d, b, f.crc);
		wbytes(d, b + 4, c);
		wbytes(d, b + 8, su);
	}
	wbytes(d, b + 12, fl2);
	(wbytes(d, b + 14, exfl(ex)), (b += 16));
	if (ce >= 0) {
		wbytes(d, b, col);
		wbytes(d, b + 6, f.attrs);
		(wbytes(d, b + 10, ce), (b += 14));
	}
	d.set(fn, b);
	b += fl2;
	for (var k in ex) {
		var exf = ex[k],
			l = exf.length;
		wbytes(d, b, +k);
		wbytes(d, b + 2, l);
		(d.set(exf, b + 4), (b += 4 + l));
	}
	if (col) (d.set(co, b), (b += col));
	return b;
});
/** @line 1871 */
(function (t, r, n, e, i, a, o, f) {
	var l = e.length,
		s = f && f.length,
		h = n.extra,
		u = n.size;
	(h && h[1] && c(9),
		B(t, r, o >= 0 ? 33639248 : 67324752),
		(r += 4),
		o >= 0 && ((t[r++] = 20), (t[r++] = n.os)),
		(t[r] = 20),
		(r += 2),
		(t[r++] = (n.flag << 1) | (a < 0 && 8)),
		(t[r++] = i && 8),
		(t[r++] = n.compression),
		(t[r++] = n.compression >> 8));
	var v = new Date(n.mtime == null ? Date.now() : n.mtime),
		U = v.getFullYear() - 1980;
	if (
		((U < 0 || U > 119) && c(10),
		B(
			t,
			r,
			(U << 25) |
				((v.getMonth() + 1) << 21) |
				(v.getDate() << 16) |
				(v.getHours() << 11) |
				(v.getMinutes() << 5) |
				(v.getSeconds() >> 1),
		),
		(r += 4),
		a >= 0)
	) {
		var y = wr(u, a, o);
		if (y) {
			var z = new M(y - 4);
			((h = Sr(h || {}, { 1: z })),
				tr(z, 0, u),
				tr(z, 8, a),
				o >= 0 && (tr(z, 16, o), (o = 4294967295)),
				(u = a = 4294967295));
		}
		(B(t, r, n.crc), B(t, r + 4, a), B(t, r + 8, u));
	}
	(B(t, r + 12, l),
		B(t, r + 14, Er(h)),
		(r += 16),
		o >= 0 && (B(t, r, s), B(t, r + 6, n.attrs), B(t, r + 10, o), (r += 14)),
		t.set(e, r),
		(r += l));
	for (var A in h) {
		var g = h[A],
			x = g.length;
		(B(t, r, +A), B(t, r + 2, x), t.set(g, r + 4), (r += 4 + x));
	}
	return (s && (t.set(f, r), (r += s)), r);
});
/** @line 1871 */
(function (t, n, r, i, e, o, s, a) {
	var u = i.length,
		h = a && a.length,
		c = r.extra,
		l = r.size;
	(c && c[1] && Z(9),
		tg(t, n, s >= 0 ? 0x2014b50 : 0x4034b50),
		(n += 4),
		s >= 0 && ((t[n++] = 20), (t[n++] = r.os)),
		(t[n] = 20),
		(n += 2),
		(t[n++] = (r.flag << 1) | (o < 0 && 8)),
		(t[n++] = e && 8),
		(t[n++] = r.compression),
		(t[n++] = r.compression >> 8));
	var p = new Date(null == r.mtime ? Date.now() : r.mtime),
		v = p.getFullYear() - 1980;
	if (
		((v < 0 || v > 119) && Z(10),
		tg(
			t,
			n,
			(v << 25) |
				((p.getMonth() + 1) << 21) |
				(p.getDate() << 16) |
				(p.getHours() << 11) |
				(p.getMinutes() << 5) |
				(p.getSeconds() >> 1),
		),
		(n += 4),
		o >= 0)
	) {
		var d = no(l, o, s);
		if (d) {
			var g = new f(d - 4);
			((c = _(c || {}, { 1: g })),
				ty(g, 0, l),
				ty(g, 8, o),
				s >= 0 && (ty(g, 16, s), (s = 0xffffffff)),
				(l = o = 0xffffffff));
		}
		(tg(t, n, r.crc), tg(t, n + 4, o), tg(t, n + 8, l));
	}
	for (var y in (tg(t, n + 12, u),
	tg(t, n + 14, ne(c)),
	(n += 16),
	s >= 0 && (tg(t, n, h), tg(t, n + 6, r.attrs), tg(t, n + 10, s), (n += 14)),
	t.set(i, n),
	(n += u),
	c)) {
		var m = c[y],
			b = m.length;
		(tg(t, n, +y), tg(t, n + 2, b), t.set(m, n + 4), (n += 4 + b));
	}
	return (h && (t.set(a, n), (n += h)), n);
});
/** @line 1926 */
(function (o, b, p, c, d, e) {
	if (c > 65535 || e > 4294967295) {
		wbytes(o, b, 101075792);
		o[b + 4] = 44;
		o[b + 12] = o[b + 14] = 45;
		wbytes8(o, b + 24, c);
		wbytes8(o, b + 32, c);
		wbytes8(o, b + 40, d);
		wbytes8(o, b + 48, e);
		wbytes(o, b + 56, 117853008);
		wbytes8(o, b + 64, b + p);
		o[b + 72] = 1;
		((c = 65535), (d = e = 4294967295), (b += 76));
	}
	wbytes(o, b, 101010256);
	wbytes(o, b + 8, c);
	wbytes(o, b + 10, c);
	wbytes(o, b + 12, d);
	wbytes(o, b + 16, e);
});
/** @line 1926 */
(function (t, r, n, e, i, a) {
	((e > 65535 || a > 4294967295) &&
		(B(t, r, 101075792),
		(t[r + 4] = 44),
		(t[r + 12] = t[r + 14] = 45),
		tr(t, r + 24, e),
		tr(t, r + 32, e),
		tr(t, r + 40, i),
		tr(t, r + 48, a),
		B(t, r + 56, 117853008),
		tr(t, r + 64, r + n),
		(t[r + 72] = 1),
		(e = 65535),
		(i = a = 4294967295),
		(r += 76)),
		B(t, r, 101010256),
		B(t, r + 8, e),
		B(t, r + 10, e),
		B(t, r + 12, i),
		B(t, r + 16, a));
});
/** @line 1950 */
(function () {
	function ZipPassThrough2(filename) {
		this.filename = filename;
		this.c = crc();
		this.size = 0;
		this.compression = 0;
	}
	ZipPassThrough2.prototype.process = function (chunk, final) {
		this.ondata(null, chunk, final);
	};
	ZipPassThrough2.prototype.push = function (chunk, final) {
		if (!this.ondata) err(5);
		this.c.p(chunk);
		this.size += chunk.length;
		if (final) this.crc = this.c.d();
		this.process(chunk, final || false);
	};
	return ZipPassThrough2;
});
/** @line 1950 */
(function () {
	function t(r) {
		((this.filename = r), (this.c = Mr()), (this.size = 0), (this.compression = 0));
	}
	return (
		(t.prototype.process = function (r, n) {
			this.ondata(null, r, n);
		}),
		(t.prototype.push = function (r, n) {
			(this.ondata || c(5),
				this.c.p(r),
				(this.size += r.length),
				n && (this.crc = this.c.d()),
				this.process(r, n || !1));
		}),
		t
	);
});
/** @line 1979 */
(function (chunk, final) {
	if (!this.ondata) err(5);
	this.c.p(chunk);
	this.size += chunk.length;
	if (final) this.crc = this.c.d();
	this.process(chunk, final || false);
});
/** @line 1979 */
(function (r, n) {
	(this.ondata || c(5),
		this.c.p(r),
		(this.size += r.length),
		n && (this.crc = this.c.d()),
		this.process(r, n || !1));
});
/** @line 1998 */
(function () {
	function ZipDeflate2(filename, opts) {
		var _this = this;
		if (!opts) opts = {};
		ZipPassThrough.call(this, filename);
		this.d = new Deflate(opts, function (dat, final) {
			_this.ondata(null, dat, final);
		});
		this.compression = 8;
		this.flag = dbf(opts.level);
	}
	ZipDeflate2.prototype.process = function (chunk, final) {
		try {
			this.d.push(chunk, final);
		} catch (e) {
			this.ondata(e, null, null);
		}
	};
	ZipDeflate2.prototype.push = function (chunk, final) {
		ZipPassThrough.prototype.push.call(this, chunk, final);
	};
	return ZipDeflate2;
});
/** @line 1998 */
(function () {
	function t(r, n) {
		var e = this;
		(n || (n = {}),
			Gr.call(this, r),
			(this.d = new X(n, function (i, a) {
				e.ondata(null, i, a);
			})),
			(this.compression = 8),
			(this.flag = bt(n.level)));
	}
	return (
		(t.prototype.process = function (r, n) {
			try {
				this.d.push(r, n);
			} catch (e) {
				this.ondata(e, null, null);
			}
		}),
		(t.prototype.push = function (r, n) {
			Gr.prototype.push.call(this, r, n);
		}),
		t
	);
});
/** @line 2004 */
(function ZipDeflate2(filename, opts) {
	var _this = this;
	if (!opts) opts = {};
	ZipPassThrough.call(this, filename);
	this.d = new Deflate(opts, function (dat, final) {
		_this.ondata(null, dat, final);
	});
	this.compression = 8;
	this.flag = dbf(opts.level);
});
/** @line 2004 */
(function t(r, n) {
	var e = this;
	(n || (n = {}),
		Gr.call(this, r),
		(this.d = new X(n, function (i, a) {
			e.ondata(null, i, a);
		})),
		(this.compression = 8),
		(this.flag = bt(n.level)));
});
/** @line 2037 */
(function () {
	function AsyncZipDeflate2(filename, opts) {
		var _this = this;
		if (!opts) opts = {};
		ZipPassThrough.call(this, filename);
		this.d = new AsyncDeflate(opts, function (err2, dat, final) {
			_this.ondata(err2, dat, final);
		});
		this.compression = 8;
		this.flag = dbf(opts.level);
		this.terminate = this.d.terminate;
	}
	AsyncZipDeflate2.prototype.process = function (chunk, final) {
		this.d.push(chunk, final);
	};
	AsyncZipDeflate2.prototype.push = function (chunk, final) {
		ZipPassThrough.prototype.push.call(this, chunk, final);
	};
	return AsyncZipDeflate2;
});
/** @line 2037 */
(function () {
	function t(r, n) {
		var e = this;
		(n || (n = {}),
			Gr.call(this, r),
			(this.d = new Wt(n, function (i, a, o) {
				e.ondata(i, a, o);
			})),
			(this.compression = 8),
			(this.flag = bt(n.level)),
			(this.terminate = this.d.terminate));
	}
	return (
		(t.prototype.process = function (r, n) {
			this.d.push(r, n);
		}),
		(t.prototype.push = function (r, n) {
			Gr.prototype.push.call(this, r, n);
		}),
		t
	);
});
/** @line 2043 */
(function AsyncZipDeflate2(filename, opts) {
	var _this = this;
	if (!opts) opts = {};
	ZipPassThrough.call(this, filename);
	this.d = new AsyncDeflate(opts, function (err2, dat, final) {
		_this.ondata(err2, dat, final);
	});
	this.compression = 8;
	this.flag = dbf(opts.level);
	this.terminate = this.d.terminate;
});
/** @line 2043 */
(function t(r, n) {
	var e = this;
	(n || (n = {}),
		Gr.call(this, r),
		(this.d = new Wt(n, function (i, a, o) {
			e.ondata(i, a, o);
		})),
		(this.compression = 8),
		(this.flag = bt(n.level)),
		(this.terminate = this.d.terminate));
});
/** @line 2073 */
(function () {
	function Zip2(cb) {
		this.ondata = cb;
		this.u = [];
		this.d = 1;
	}
	Zip2.prototype.add = function (file) {
		var _this = this;
		if (!this.ondata) err(5);
		try {
			if (this.d & 2) err(4 + (this.d & 1) * 8);
			var f = strToU8(file.filename),
				fl_1 = f.length;
			var com = file.comment,
				o = com && strToU8(com),
				ol = o ? o.length : 0;
			var u = fl_1 != file.filename.length || (o && com.length != ol);
			var hl_1 = fl_1 + exfl(file.extra) + 30;
			if (fl_1 > 65535) err(11);
			if (ol > 65535) err(15);
			var header = new u8(hl_1);
			wzh(header, 0, file, f, u, -1, -1);
			var chks_1 = [header];
			var pAll_1 = function () {
				for (var _i = 0, chks_2 = chks_1; _i < chks_2.length; _i++) {
					var chk = chks_2[_i];
					_this.ondata(null, chk, false);
				}
				chks_1 = [];
			};
			var tr_1 = this.d;
			this.d = 0;
			var ind_1 = this.u.length;
			var uf_1 = mrg(file, {
				f,
				u,
				o,
				t: function () {
					if (file.terminate) file.terminate();
				},
				r: function () {
					pAll_1();
					if (tr_1) {
						var nxt = _this.u[ind_1 + 1];
						if (nxt) mt(nxt.r);
						else _this.d = 1;
					}
					tr_1 = 1;
				},
			});
			var cl_1 = 0;
			file.ondata = function (err2, dat, final) {
				if (err2) {
					_this.ondata(err2, dat, final);
					_this.terminate();
				} else {
					cl_1 += dat.length;
					chks_1.push(dat);
					if (final) {
						var z64 = Math.max(cl_1, file.size) > 4294967295;
						var dd = new u8(z64 ? 24 : 16);
						wbytes(dd, 0, 134695760);
						wbytes(dd, 4, file.crc);
						wbytes8(dd, 8, cl_1);
						wbytes8(dd, z64 ? 16 : 12, file.size);
						chks_1.push(dd);
						((uf_1.c = cl_1),
							(uf_1.b = hl_1 + cl_1 + dd.length),
							(uf_1.crc = file.crc),
							(uf_1.size = file.size));
						if (tr_1) uf_1.r();
						tr_1 = 1;
					} else if (tr_1) pAll_1();
				}
			};
			this.u.push(uf_1);
		} catch (e) {
			this.ondata(e, null, null);
		}
	};
	Zip2.prototype.end = function () {
		var _this = this;
		if (this.d & 2) {
			this.ondata(err(4 + (this.d & 1) * 8, 0, 1), null, null);
			return;
		}
		if (this.d) this.e();
		else
			this.u.push({
				r: function () {
					if (!(_this.d & 1)) return;
					_this.u.splice(-1, 1);
					_this.e();
				},
				t: function () {},
			});
		this.d = 3;
	};
	Zip2.prototype.e = function () {
		var bt = 0,
			l = 0,
			tl = 0,
			p = 0;
		for (var _i = 0, _a2 = this.u; _i < _a2.length; _i++) {
			var f = _a2[_i];
			((tl += 46 + f.f.length + exfl(f.extra) + z64es(f.size, f.c, p) + (f.o ? f.o.length : 0)),
				(p += f.b));
		}
		var out = new u8(tl + zfl(this.u.length, p));
		for (var _b2 = 0, _c = this.u; _b2 < _c.length; _b2++) {
			var f = _c[_b2];
			((bt = wzh(out, bt, f, f.f, f.u, f.c, l, f.o)), (l += f.b));
		}
		wzf(out, bt, p, this.u.length, tl, l);
		this.ondata(null, out, true);
		this.d = 2;
	};
	Zip2.prototype.terminate = function () {
		for (var _i = 0, _a2 = this.u; _i < _a2.length; _i++) {
			var f = _a2[_i];
			f.t();
		}
		this.d = 2;
	};
	return Zip2;
});
/** @line 2073 */
(function () {
	function t(r) {
		((this.ondata = r), (this.u = []), (this.d = 1));
	}
	return (
		(t.prototype.add = function (r) {
			var n = this;
			this.ondata || c(5);
			try {
				this.d & 2 && c(4 + (this.d & 1) * 8);
				var e = or(r.filename),
					i = e.length,
					a = r.comment,
					o = a && or(a),
					f = o ? o.length : 0,
					l = i != r.filename.length || (o && a.length != f),
					s = i + Er(r.extra) + 30;
				(i > 65535 && c(11), f > 65535 && c(15));
				var h = new M(s);
				mr(h, 0, r, e, l, -1, -1);
				var u = [h],
					v = function () {
						for (var g = 0, x = u; g < x.length; g++) {
							var S = x[g];
							n.ondata(null, S, !1);
						}
						u = [];
					},
					U = this.d;
				this.d = 0;
				var y = this.u.length,
					z = Sr(r, {
						f: e,
						u: l,
						o,
						t: function () {
							r.terminate && r.terminate();
						},
						r: function () {
							if ((v(), U)) {
								var g = n.u[y + 1];
								g ? hr(g.r) : (n.d = 1);
							}
							U = 1;
						},
					}),
					A = 0;
				((r.ondata = function (g, x, S) {
					if (g) (n.ondata(g, x, S), n.terminate());
					else if (((A += x.length), u.push(x), S)) {
						var D = Math.max(A, r.size) > 4294967295,
							p = new M(D ? 24 : 16);
						(B(p, 0, 134695760),
							B(p, 4, r.crc),
							tr(p, 8, A),
							tr(p, D ? 16 : 12, r.size),
							u.push(p),
							(z.c = A),
							(z.b = s + A + p.length),
							(z.crc = r.crc),
							(z.size = r.size),
							U && z.r(),
							(U = 1));
					} else U && v();
				}),
					this.u.push(z));
			} catch (g) {
				this.ondata(g, null, null);
			}
		}),
		(t.prototype.end = function () {
			var r = this;
			if (this.d & 2) {
				this.ondata(c(4 + (this.d & 1) * 8, 0, 1), null, null);
				return;
			}
			(this.d
				? this.e()
				: this.u.push({
						r: function () {
							r.d & 1 && (r.u.splice(-1, 1), r.e());
						},
						t: function () {},
					}),
				(this.d = 3));
		}),
		(t.prototype.e = function () {
			for (var r = 0, n = 0, e = 0, i = 0, a = 0, o = this.u; a < o.length; a++) {
				var f = o[a];
				((e += 46 + f.f.length + Er(f.extra) + wr(f.size, f.c, i) + (f.o ? f.o.length : 0)),
					(i += f.b));
			}
			for (var l = new M(e + At(this.u.length, i)), s = 0, h = this.u; s < h.length; s++) {
				var f = h[s];
				((r = mr(l, r, f, f.f, f.u, f.c, n, f.o)), (n += f.b));
			}
			(Mt(l, r, i, this.u.length, e, n), this.ondata(null, l, !0), (this.d = 2));
		}),
		(t.prototype.terminate = function () {
			for (var r = 0, n = this.u; r < n.length; r++) {
				var e = n[r];
				e.t();
			}
			this.d = 2;
		}),
		t
	);
});
/** @line 2073 */
(function () {
	function t(t) {
		((this.ondata = t), (this.u = []), (this.d = 1));
	}
	return (
		(t.prototype.add = function (t) {
			var n = this;
			this.ondata || Z(5);
			try {
				2 & this.d && Z(4 + (1 & this.d) * 8);
				var r = t6(t.filename),
					i = r.length,
					e = t.comment,
					o = e && t6(e),
					s = o ? o.length : 0,
					a = i != t.filename.length || (o && e.length != s),
					u = i + ne(t.extra) + 30;
				(i > 65535 && Z(11), s > 65535 && Z(15));
				var h = new f(u);
				ns(h, 0, t, r, a, -1, -1);
				var c = [h],
					l = function () {
						for (var t = 0, r = c; t < r.length; t++) {
							var i = r[t];
							n.ondata(null, i, !1);
						}
						c = [];
					},
					p = this.d;
				this.d = 0;
				var v = this.u.length,
					d = _(t, {
						f: r,
						u: a,
						o,
						t: function () {
							t.terminate && t.terminate();
						},
						r: function () {
							if ((l(), p)) {
								var t = n.u[v + 1];
								t ? nb(t.r) : (n.d = 1);
							}
							p = 1;
						},
					}),
					g = 0;
				((t.ondata = function (r, i, e) {
					if (r) (n.ondata(r, i, e), n.terminate());
					else if (((g += i.length), c.push(i), e)) {
						var o = Math.max(g, t.size) > 0xffffffff,
							s = new f(o ? 24 : 16);
						(tg(s, 0, 0x8074b50),
							tg(s, 4, t.crc),
							ty(s, 8, g),
							ty(s, o ? 16 : 12, t.size),
							c.push(s),
							(d.c = g),
							(d.b = u + g + s.length),
							(d.crc = t.crc),
							(d.size = t.size),
							p && d.r(),
							(p = 1));
					} else p && l();
				}),
					this.u.push(d));
			} catch (t) {
				this.ondata(t, null, null);
			}
		}),
		(t.prototype.end = function () {
			var t = this;
			2 & this.d
				? this.ondata(Z(4 + (1 & this.d) * 8, 0, 1), null, null)
				: (this.d
						? this.e()
						: this.u.push({
								r: function () {
									1 & t.d && (t.u.splice(-1, 1), t.e());
								},
								t: function () {},
							}),
					(this.d = 3));
		}),
		(t.prototype.e = function () {
			for (var t = 0, n = 0, r = 0, i = 0, e = 0, o = this.u; e < o.length; e++) {
				var s = o[e];
				((r += 46 + s.f.length + ne(s.extra) + no(s.size, s.c, i) + (s.o ? s.o.length : 0)),
					(i += s.b));
			}
			for (var a = new f(r + na(this.u.length, i)), u = 0, h = this.u; u < h.length; u++) {
				var s = h[u];
				((t = ns(a, t, s, s.f, s.u, s.c, n, s.o)), (n += s.b));
			}
			(nf(a, t, i, this.u.length, r, n), this.ondata(null, a, !0), (this.d = 2));
		}),
		(t.prototype.terminate = function () {
			for (var t = 0, n = this.u; t < n.length; t++) n[t].t();
			this.d = 2;
		}),
		t
	);
});
/** @line 2088 */
(function (file) {
	var _this = this;
	if (!this.ondata) err(5);
	try {
		if (this.d & 2) err(4 + (this.d & 1) * 8);
		var f = strToU8(file.filename),
			fl_1 = f.length;
		var com = file.comment,
			o = com && strToU8(com),
			ol = o ? o.length : 0;
		var u = fl_1 != file.filename.length || (o && com.length != ol);
		var hl_1 = fl_1 + exfl(file.extra) + 30;
		if (fl_1 > 65535) err(11);
		if (ol > 65535) err(15);
		var header = new u8(hl_1);
		wzh(header, 0, file, f, u, -1, -1);
		var chks_1 = [header];
		var pAll_1 = function () {
			for (var _i = 0, chks_2 = chks_1; _i < chks_2.length; _i++) {
				var chk = chks_2[_i];
				_this.ondata(null, chk, false);
			}
			chks_1 = [];
		};
		var tr_1 = this.d;
		this.d = 0;
		var ind_1 = this.u.length;
		var uf_1 = mrg(file, {
			f,
			u,
			o,
			t: function () {
				if (file.terminate) file.terminate();
			},
			r: function () {
				pAll_1();
				if (tr_1) {
					var nxt = _this.u[ind_1 + 1];
					if (nxt) mt(nxt.r);
					else _this.d = 1;
				}
				tr_1 = 1;
			},
		});
		var cl_1 = 0;
		file.ondata = function (err2, dat, final) {
			if (err2) {
				_this.ondata(err2, dat, final);
				_this.terminate();
			} else {
				cl_1 += dat.length;
				chks_1.push(dat);
				if (final) {
					var z64 = Math.max(cl_1, file.size) > 4294967295;
					var dd = new u8(z64 ? 24 : 16);
					wbytes(dd, 0, 134695760);
					wbytes(dd, 4, file.crc);
					wbytes8(dd, 8, cl_1);
					wbytes8(dd, z64 ? 16 : 12, file.size);
					chks_1.push(dd);
					((uf_1.c = cl_1),
						(uf_1.b = hl_1 + cl_1 + dd.length),
						(uf_1.crc = file.crc),
						(uf_1.size = file.size));
					if (tr_1) uf_1.r();
					tr_1 = 1;
				} else if (tr_1) pAll_1();
			}
		};
		this.u.push(uf_1);
	} catch (e) {
		this.ondata(e, null, null);
	}
});
/** @line 2088 */
(function (r) {
	var n = this;
	this.ondata || c(5);
	try {
		this.d & 2 && c(4 + (this.d & 1) * 8);
		var e = or(r.filename),
			i = e.length,
			a = r.comment,
			o = a && or(a),
			f = o ? o.length : 0,
			l = i != r.filename.length || (o && a.length != f),
			s = i + Er(r.extra) + 30;
		(i > 65535 && c(11), f > 65535 && c(15));
		var h = new M(s);
		mr(h, 0, r, e, l, -1, -1);
		var u = [h],
			v = function () {
				for (var g = 0, x = u; g < x.length; g++) {
					var S = x[g];
					n.ondata(null, S, !1);
				}
				u = [];
			},
			U = this.d;
		this.d = 0;
		var y = this.u.length,
			z = Sr(r, {
				f: e,
				u: l,
				o,
				t: function () {
					r.terminate && r.terminate();
				},
				r: function () {
					if ((v(), U)) {
						var g = n.u[y + 1];
						g ? hr(g.r) : (n.d = 1);
					}
					U = 1;
				},
			}),
			A = 0;
		((r.ondata = function (g, x, S) {
			if (g) (n.ondata(g, x, S), n.terminate());
			else if (((A += x.length), u.push(x), S)) {
				var D = Math.max(A, r.size) > 4294967295,
					p = new M(D ? 24 : 16);
				(B(p, 0, 134695760),
					B(p, 4, r.crc),
					tr(p, 8, A),
					tr(p, D ? 16 : 12, r.size),
					u.push(p),
					(z.c = A),
					(z.b = s + A + p.length),
					(z.crc = r.crc),
					(z.size = r.size),
					U && z.r(),
					(U = 1));
			} else U && v();
		}),
			this.u.push(z));
	} catch (g) {
		this.ondata(g, null, null);
	}
});
/** @line 2088 */
(function (t) {
	var n = this;
	this.ondata || Z(5);
	try {
		2 & this.d && Z(4 + (1 & this.d) * 8);
		var r = t6(t.filename),
			i = r.length,
			e = t.comment,
			o = e && t6(e),
			s = o ? o.length : 0,
			a = i != t.filename.length || (o && e.length != s),
			u = i + ne(t.extra) + 30;
		(i > 65535 && Z(11), s > 65535 && Z(15));
		var h = new f(u);
		ns(h, 0, t, r, a, -1, -1);
		var c = [h],
			l = function () {
				for (var t = 0, r = c; t < r.length; t++) {
					var i = r[t];
					n.ondata(null, i, !1);
				}
				c = [];
			},
			p = this.d;
		this.d = 0;
		var v = this.u.length,
			d = _(t, {
				f: r,
				u: a,
				o,
				t: function () {
					t.terminate && t.terminate();
				},
				r: function () {
					if ((l(), p)) {
						var t = n.u[v + 1];
						t ? nb(t.r) : (n.d = 1);
					}
					p = 1;
				},
			}),
			g = 0;
		((t.ondata = function (r, i, e) {
			if (r) (n.ondata(r, i, e), n.terminate());
			else if (((g += i.length), c.push(i), e)) {
				var o = Math.max(g, t.size) > 0xffffffff,
					s = new f(o ? 24 : 16);
				(tg(s, 0, 0x8074b50),
					tg(s, 4, t.crc),
					ty(s, 8, g),
					ty(s, o ? 16 : 12, t.size),
					c.push(s),
					(d.c = g),
					(d.b = u + g + s.length),
					(d.crc = t.crc),
					(d.size = t.size),
					p && d.r(),
					(p = 1));
			} else p && l();
		}),
			this.u.push(d));
	} catch (t) {
		this.ondata(t, null, null);
	}
});
/** @line 2107 */
(function () {
	for (var _i = 0, chks_2 = chks_1; _i < chks_2.length; _i++) {
		var chk = chks_2[_i];
		_this.ondata(null, chk, false);
	}
	chks_1 = [];
});
/** @line 2107 */
(function () {
	for (var g = 0, x = u; g < x.length; g++) {
		var S = x[g];
		n.ondata(null, S, !1);
	}
	u = [];
});
/** @line 2125 */
(function () {
	pAll_1();
	if (tr_1) {
		var nxt = _this.u[ind_1 + 1];
		if (nxt) mt(nxt.r);
		else _this.d = 1;
	}
	tr_1 = 1;
});
/** @line 2125 */
(function () {
	if ((v(), U)) {
		var g = n.u[y + 1];
		g ? hr(g.r) : (n.d = 1);
	}
	U = 1;
});
/** @line 2138 */
(function (err2, dat, final) {
	if (err2) {
		_this.ondata(err2, dat, final);
		_this.terminate();
	} else {
		cl_1 += dat.length;
		chks_1.push(dat);
		if (final) {
			var z64 = Math.max(cl_1, file.size) > 4294967295;
			var dd = new u8(z64 ? 24 : 16);
			wbytes(dd, 0, 134695760);
			wbytes(dd, 4, file.crc);
			wbytes8(dd, 8, cl_1);
			wbytes8(dd, z64 ? 16 : 12, file.size);
			chks_1.push(dd);
			((uf_1.c = cl_1),
				(uf_1.b = hl_1 + cl_1 + dd.length),
				(uf_1.crc = file.crc),
				(uf_1.size = file.size));
			if (tr_1) uf_1.r();
			tr_1 = 1;
		} else if (tr_1) pAll_1();
	}
});
/** @line 2138 */
(function (g, x, S) {
	if (g) (n.ondata(g, x, S), n.terminate());
	else if (((A += x.length), u.push(x), S)) {
		var D = Math.max(A, r.size) > 4294967295,
			p = new M(D ? 24 : 16);
		(B(p, 0, 134695760),
			B(p, 4, r.crc),
			tr(p, 8, A),
			tr(p, D ? 16 : 12, r.size),
			u.push(p),
			(z.c = A),
			(z.b = s + A + p.length),
			(z.crc = r.crc),
			(z.size = r.size),
			U && z.r(),
			(U = 1));
	} else U && v();
});
/** @line 2174 */
(function () {
	var _this = this;
	if (this.d & 2) {
		this.ondata(err(4 + (this.d & 1) * 8, 0, 1), null, null);
		return;
	}
	if (this.d) this.e();
	else
		this.u.push({
			r: function () {
				if (!(_this.d & 1)) return;
				_this.u.splice(-1, 1);
				_this.e();
			},
			t: function () {},
		});
	this.d = 3;
});
/** @line 2174 */
(function () {
	var r = this;
	if (this.d & 2) {
		this.ondata(c(4 + (this.d & 1) * 8, 0, 1), null, null);
		return;
	}
	(this.d
		? this.e()
		: this.u.push({
				r: function () {
					r.d & 1 && (r.u.splice(-1, 1), r.e());
				},
				t: function () {},
			}),
		(this.d = 3));
});
/** @line 2174 */
(function () {
	var t = this;
	2 & this.d
		? this.ondata(Z(4 + (1 & this.d) * 8, 0, 1), null, null)
		: (this.d
				? this.e()
				: this.u.push({
						r: function () {
							1 & t.d && (t.u.splice(-1, 1), t.e());
						},
						t: function () {},
					}),
			(this.d = 3));
});
/** @line 2194 */
(function () {
	var bt = 0,
		l = 0,
		tl = 0,
		p = 0;
	for (var _i = 0, _a2 = this.u; _i < _a2.length; _i++) {
		var f = _a2[_i];
		((tl += 46 + f.f.length + exfl(f.extra) + z64es(f.size, f.c, p) + (f.o ? f.o.length : 0)),
			(p += f.b));
	}
	var out = new u8(tl + zfl(this.u.length, p));
	for (var _b2 = 0, _c = this.u; _b2 < _c.length; _b2++) {
		var f = _c[_b2];
		((bt = wzh(out, bt, f, f.f, f.u, f.c, l, f.o)), (l += f.b));
	}
	wzf(out, bt, p, this.u.length, tl, l);
	this.ondata(null, out, true);
	this.d = 2;
});
/** @line 2194 */
(function () {
	for (var r = 0, n = 0, e = 0, i = 0, a = 0, o = this.u; a < o.length; a++) {
		var f = o[a];
		((e += 46 + f.f.length + Er(f.extra) + wr(f.size, f.c, i) + (f.o ? f.o.length : 0)),
			(i += f.b));
	}
	for (var l = new M(e + At(this.u.length, i)), s = 0, h = this.u; s < h.length; s++) {
		var f = h[s];
		((r = mr(l, r, f, f.f, f.u, f.c, n, f.o)), (n += f.b));
	}
	(Mt(l, r, i, this.u.length, e, n), this.ondata(null, l, !0), (this.d = 2));
});
/** @line 2213 */
(function () {
	for (var _i = 0, _a2 = this.u; _i < _a2.length; _i++) {
		var f = _a2[_i];
		f.t();
	}
	this.d = 2;
});
/** @line 2213 */
(function () {
	for (var t = 0, n = this.u; t < n.length; t++) n[t].t();
	this.d = 2;
});
/** @line 2223 */
(function zip(data, opts, cb) {
	if (!cb) ((cb = opts), (opts = {}));
	if (typeof cb != "function") err(7);
	var r = /* @__PURE__ */ Object.create(null);
	fltn(data, "", r, opts);
	var k = Object.keys(r);
	var lft = k.length,
		o = 0,
		tot = 0;
	var slft = lft,
		files = new Array(lft);
	var term = [];
	var tAll = function () {
		for (var i3 = 0; i3 < term.length; ++i3) term[i3]();
	};
	var cbd = function (a, b) {
		mt(function () {
			cb(a, b);
		});
	};
	mt(function () {
		cbd = cb;
	});
	var cbf = function () {
		var out = new u8(tot + zfl(slft, o)),
			oe = o,
			cdl = tot - o;
		for (var i3 = 0; i3 < slft; ++i3) {
			var f = files[i3];
			try {
				out.set(f.c, wzh(out, f.o, f, f.f, f.u, f.c.length, -1));
				o = wzh(out, o, f, f.f, f.u, f.c.length, f.o, f.m);
			} catch (e) {
				return cbd(e, null);
			}
		}
		wzf(out, o, 0, files.length, cdl, oe);
		cbd(null, out);
	};
	if (!lft) cbf();
	var _loop_1 = function (i3) {
		var fn = k[i3];
		var _a2 = r[fn],
			file = _a2[0],
			p = _a2[1];
		var c = crc(),
			size = file.length;
		c.p(file);
		var f = strToU8(fn),
			s = f.length;
		var com = p.comment,
			m = com && strToU8(com),
			ms = m ? m.length : 0;
		var exl;
		var compression = p.level == 0 ? 0 : 8;
		var cbl = function (e, d) {
			if (e) {
				i3 = slft;
				tAll();
				cbd(e, null);
			} else {
				var l = d.length;
				files[i3] = mrg(p, {
					size,
					crc: c.d(),
					c: d,
					f,
					m,
					u: s != fn.length || (m && com.length != ms),
					o,
					compression,
				});
				var linc = 30 + s + exl + z64es(size, l, -1) + l;
				tot += linc + 46 + s + exl + z64es(size, l, o) + ms;
				o += linc;
				if (!--lft) cbf();
			}
		};
		try {
			exl = exfl(p.extra);
			if (s > 65535) err(11);
			if (ms > 65535) err(15);
			if (!compression) cbl(null, file);
			else if (size < 16e4)
				mt(function () {
					try {
						cbl(null, deflateSync(file, p));
					} catch (e) {
						cbl(e, null);
					}
				});
			else term.push(deflate(file, p, cbl));
		} catch (e) {
			cbl(e, null);
		}
		out_i_1 = i3;
	};
	var out_i_1;
	for (var i2 = 0; i2 < slft; ++i2) {
		_loop_1(i2);
		i2 = out_i_1;
	}
	return tAll;
});
/** @line 2223 */
(function Sn(t, r, n) {
	(n || ((n = r), (r = {})), typeof n != "function" && c(7));
	var e = Object.create(null);
	zt(t, "", e, r);
	var i = Object.keys(e),
		a = i.length,
		o = 0,
		f = 0,
		l = a,
		s = new Array(a),
		h = [],
		u = function () {
			for (var g = 0; g < h.length; ++g) h[g]();
		},
		v = function (g, x) {
			hr(function () {
				n(g, x);
			});
		};
	hr(function () {
		v = n;
	});
	var U = function () {
		for (var g = new M(f + At(l, o)), x = o, S = f - o, D = 0; D < l; ++D) {
			var p = s[D];
			try {
				(g.set(p.c, mr(g, p.o, p, p.f, p.u, p.c.length, -1)),
					(o = mr(g, o, p, p.f, p.u, p.c.length, p.o, p.m)));
			} catch (Z) {
				return v(Z, null);
			}
		}
		(Mt(g, o, 0, s.length, S, x), v(null, g));
	};
	a || U();
	for (
		var y = function (g) {
				var x = i[g],
					S = e[x],
					D = S[0],
					p = S[1],
					Z = Mr(),
					F = D.length;
				Z.p(D);
				var w = or(x),
					q = w.length,
					m = p.comment,
					I = m && or(m),
					$ = I ? I.length : 0,
					N,
					T = p.level == 0 ? 0 : 8,
					E = function (G, C) {
						if (G) ((g = l), u(), v(G, null));
						else {
							var j = C.length;
							s[g] = Sr(p, {
								size: F,
								crc: Z.d(),
								c: C,
								f: w,
								m: I,
								u: q != x.length || (I && m.length != $),
								o,
								compression: T,
							});
							var L = 30 + q + N + wr(F, j, -1) + j;
							((f += L + 46 + q + N + wr(F, j, o) + $), (o += L), --a || U());
						}
					};
				try {
					((N = Er(p.extra)),
						q > 65535 && c(11),
						$ > 65535 && c(15),
						T
							? F < 16e4
								? hr(function () {
										try {
											E(null, jr(D, p));
										} catch (G) {
											E(G, null);
										}
									})
								: h.push(Yt(D, p, E))
							: E(null, D));
				} catch (G) {
					E(G, null);
				}
				z = g;
			},
			z,
			A = 0;
		A < l;
		++A
	)
		(y(A), (A = z));
	return u;
});
/** @line 2223 */
(function np(t, n, r) {
	(r || ((r = n), (n = {})), "function" != typeof r && Z(7));
	var i,
		e = Object.create(null);
	t_(t, "", e, n);
	var o = Object.keys(e),
		s = o.length,
		a = 0,
		u = 0,
		h = s,
		c = Array(s),
		l = [],
		p = function () {
			for (var t = 0; t < l.length; ++t) l[t]();
		},
		v = function (t, n) {
			nb(function () {
				r(t, n);
			});
		};
	nb(function () {
		v = r;
	});
	var d = function () {
		for (var t = new f(u + na(h, a)), n = a, r = u - a, i = 0; i < h; ++i) {
			var e = c[i];
			try {
				(t.set(e.c, ns(t, e.o, e, e.f, e.u, e.c.length, -1)),
					(a = ns(t, a, e, e.f, e.u, e.c.length, e.o, e.m)));
			} catch (t) {
				return v(t, null);
			}
		}
		(nf(t, a, 0, c.length, r, n), v(null, t));
	};
	s || d();
	for (var g = 0; g < h; ++g)
		(!(function (t) {
			var n,
				r = o[t],
				f = e[r],
				g = f[0],
				y = f[1],
				m = K(),
				b = g.length;
			m.p(g);
			var w = t6(r),
				z = w.length,
				x = y.comment,
				k = x && t6(x),
				M = k ? k.length : 0,
				S = 8 * (0 != y.level),
				A = function (i, e) {
					if (i) ((t = h), p(), v(i, null));
					else {
						var o = e.length;
						c[t] = _(y, {
							size: b,
							crc: m.d(),
							c: e,
							f: w,
							m: k,
							u: z != r.length || (k && x.length != M),
							o: a,
							compression: S,
						});
						var f = 30 + z + n + no(b, o, -1) + o;
						((u += f + 46 + z + n + no(b, o, a) + M), (a += f), --s || d());
					}
				};
			try {
				((n = ne(y.extra)),
					z > 65535 && Z(11),
					M > 65535 && Z(15),
					S
						? b < 16e4
							? nb(function () {
									try {
										A(null, tC(g, y));
									} catch (t) {
										A(t, null);
									}
								})
							: l.push(tD(g, y, A))
						: A(null, g));
			} catch (t) {
				A(t, null);
			}
			i = t;
		})(g),
			(g = i));
	return p;
});
/** @line 2223 */
(function (t) {
	var n,
		r = o[t],
		f = e[r],
		g = f[0],
		y = f[1],
		m = K(),
		b = g.length;
	m.p(g);
	var w = t6(r),
		z = w.length,
		x = y.comment,
		k = x && t6(x),
		M = k ? k.length : 0,
		S = 8 * (0 != y.level),
		A = function (i, e) {
			if (i) ((t = h), p(), v(i, null));
			else {
				var o = e.length;
				c[t] = _(y, {
					size: b,
					crc: m.d(),
					c: e,
					f: w,
					m: k,
					u: z != r.length || (k && x.length != M),
					o: a,
					compression: S,
				});
				var f = 30 + z + n + no(b, o, -1) + o;
				((u += f + 46 + z + n + no(b, o, a) + M), (a += f), --s || d());
			}
		};
	try {
		((n = ne(y.extra)),
			z > 65535 && Z(11),
			M > 65535 && Z(15),
			S
				? b < 16e4
					? nb(function () {
							try {
								A(null, tC(g, y));
							} catch (t) {
								A(t, null);
							}
						})
					: l.push(tD(g, y, A))
				: A(null, g));
	} catch (t) {
		A(t, null);
	}
	i = t;
});
/** @line 2242 */
(function () {
	var out = new u8(tot + zfl(slft, o)),
		oe = o,
		cdl = tot - o;
	for (var i3 = 0; i3 < slft; ++i3) {
		var f = files[i3];
		try {
			out.set(f.c, wzh(out, f.o, f, f.f, f.u, f.c.length, -1));
			o = wzh(out, o, f, f.f, f.u, f.c.length, f.o, f.m);
		} catch (e) {
			return cbd(e, null);
		}
	}
	wzf(out, o, 0, files.length, cdl, oe);
	cbd(null, out);
});
/** @line 2242 */
(function () {
	for (var g = new M(f + At(l, o)), x = o, S = f - o, D = 0; D < l; ++D) {
		var p = s[D];
		try {
			(g.set(p.c, mr(g, p.o, p, p.f, p.u, p.c.length, -1)),
				(o = mr(g, o, p, p.f, p.u, p.c.length, p.o, p.m)));
		} catch (Z) {
			return v(Z, null);
		}
	}
	(Mt(g, o, 0, s.length, S, x), v(null, g));
});
/** @line 2259 */
(function (i3) {
	var fn = k[i3];
	var _a2 = r[fn],
		file = _a2[0],
		p = _a2[1];
	var c = crc(),
		size = file.length;
	c.p(file);
	var f = strToU8(fn),
		s = f.length;
	var com = p.comment,
		m = com && strToU8(com),
		ms = m ? m.length : 0;
	var exl;
	var compression = p.level == 0 ? 0 : 8;
	var cbl = function (e, d) {
		if (e) {
			i3 = slft;
			tAll();
			cbd(e, null);
		} else {
			var l = d.length;
			files[i3] = mrg(p, {
				size,
				crc: c.d(),
				c: d,
				f,
				m,
				u: s != fn.length || (m && com.length != ms),
				o,
				compression,
			});
			var linc = 30 + s + exl + z64es(size, l, -1) + l;
			tot += linc + 46 + s + exl + z64es(size, l, o) + ms;
			o += linc;
			if (!--lft) cbf();
		}
	};
	try {
		exl = exfl(p.extra);
		if (s > 65535) err(11);
		if (ms > 65535) err(15);
		if (!compression) cbl(null, file);
		else if (size < 16e4)
			mt(function () {
				try {
					cbl(null, deflateSync(file, p));
				} catch (e) {
					cbl(e, null);
				}
			});
		else term.push(deflate(file, p, cbl));
	} catch (e) {
		cbl(e, null);
	}
	out_i_1 = i3;
});
/** @line 2259 */
(function (g) {
	var x = i[g],
		S = e[x],
		D = S[0],
		p = S[1],
		Z = Mr(),
		F = D.length;
	Z.p(D);
	var w = or(x),
		q = w.length,
		m = p.comment,
		I = m && or(m),
		$ = I ? I.length : 0,
		N,
		T = p.level == 0 ? 0 : 8,
		E = function (G, C) {
			if (G) ((g = l), u(), v(G, null));
			else {
				var j = C.length;
				s[g] = Sr(p, {
					size: F,
					crc: Z.d(),
					c: C,
					f: w,
					m: I,
					u: q != x.length || (I && m.length != $),
					o,
					compression: T,
				});
				var L = 30 + q + N + wr(F, j, -1) + j;
				((f += L + 46 + q + N + wr(F, j, o) + $), (o += L), --a || U());
			}
		};
	try {
		((N = Er(p.extra)),
			q > 65535 && c(11),
			$ > 65535 && c(15),
			T
				? F < 16e4
					? hr(function () {
							try {
								E(null, jr(D, p));
							} catch (G) {
								E(G, null);
							}
						})
					: h.push(Yt(D, p, E))
				: E(null, D));
	} catch (G) {
		E(G, null);
	}
	z = g;
});
/** @line 2268 */
(function (e, d) {
	if (e) {
		i3 = slft;
		tAll();
		cbd(e, null);
	} else {
		var l = d.length;
		files[i3] = mrg(p, {
			size,
			crc: c.d(),
			c: d,
			f,
			m,
			u: s != fn.length || (m && com.length != ms),
			o,
			compression,
		});
		var linc = 30 + s + exl + z64es(size, l, -1) + l;
		tot += linc + 46 + s + exl + z64es(size, l, o) + ms;
		o += linc;
		if (!--lft) cbf();
	}
});
/** @line 2268 */
(function (G, C) {
	if (G) ((g = l), u(), v(G, null));
	else {
		var j = C.length;
		s[g] = Sr(p, {
			size: F,
			crc: Z.d(),
			c: C,
			f: w,
			m: I,
			u: q != x.length || (I && m.length != $),
			o,
			compression: T,
		});
		var L = 30 + q + N + wr(F, j, -1) + j;
		((f += L + 46 + q + N + wr(F, j, o) + $), (o += L), --a || U());
	}
});
/** @line 2333 */
(function zipSync(data, opts) {
	if (!opts) opts = {};
	var r = /* @__PURE__ */ Object.create(null);
	var files = [];
	fltn(data, "", r, opts);
	var o = 0;
	var tot = 0;
	for (var fn in r) {
		var _a2 = r[fn],
			file = _a2[0],
			p = _a2[1];
		var compression = p.level == 0 ? 0 : 8;
		var f = strToU8(fn),
			s = f.length;
		var com = p.comment,
			m = com && strToU8(com),
			ms = m ? m.length : 0;
		var exl = exfl(p.extra);
		if (s > 65535) err(11);
		if (ms > 65535) err(15);
		var d = compression ? deflateSync(file, p) : file,
			l = d.length;
		var c = crc();
		c.p(file);
		files.push(
			mrg(p, {
				size: file.length,
				crc: c.d(),
				c: d,
				f,
				m,
				u: s != fn.length || (m && com.length != ms),
				o,
				compression,
			}),
		);
		var linc = 30 + s + exl + z64es(file.length, l, -1) + l;
		tot += linc + 46 + s + exl + z64es(file.length, l, o) + ms;
		o += linc;
	}
	var out = new u8(tot + zfl(files.length, o)),
		oe = o,
		cdl = tot - o;
	for (var i2 = 0; i2 < files.length; ++i2) {
		var f = files[i2];
		out.set(f.c, wzh(out, f.o, f, f.f, f.u, f.c.length, -1));
		o = wzh(out, o, f, f.f, f.u, f.c.length, f.o, f.m);
	}
	wzf(out, o, 0, files.length, cdl, oe);
	return out;
});
/** @line 2333 */
(function Dn(t, r) {
	r || (r = {});
	var n = Object.create(null),
		e = [];
	zt(t, "", n, r);
	var i = 0,
		a = 0;
	for (var o in n) {
		var f = n[o],
			l = f[0],
			s = f[1],
			h = s.level == 0 ? 0 : 8,
			u = or(o),
			v = u.length,
			U = s.comment,
			y = U && or(U),
			z = y ? y.length : 0,
			A = Er(s.extra);
		(v > 65535 && c(11), z > 65535 && c(15));
		var g = h ? jr(l, s) : l,
			x = g.length,
			S = Mr();
		(S.p(l),
			e.push(
				Sr(s, {
					size: l.length,
					crc: S.d(),
					c: g,
					f: u,
					m: y,
					u: v != o.length || (y && U.length != z),
					o: i,
					compression: h,
				}),
			));
		var D = 30 + v + A + wr(l.length, x, -1) + x;
		((a += D + 46 + v + A + wr(l.length, x, i) + z), (i += D));
	}
	for (var p = new M(a + At(e.length, i)), Z = i, F = a - i, w = 0; w < e.length; ++w) {
		var u = e[w];
		(p.set(u.c, mr(p, u.o, u, u.f, u.u, u.c.length, -1)),
			(i = mr(p, i, u, u.f, u.u, u.c.length, u.o, u.m)));
	}
	return (Mt(p, i, 0, e.length, F, Z), p);
});
/** @line 2333 */
(function nv(t, n) {
	n || (n = {});
	var r = Object.create(null),
		i = [];
	t_(t, "", r, n);
	var e = 0,
		o = 0;
	for (var s in r) {
		var a = r[s],
			u = a[0],
			h = a[1],
			c = 8 * (0 != h.level),
			l = t6(s),
			p = l.length,
			v = h.comment,
			d = v && t6(v),
			g = d ? d.length : 0,
			y = ne(h.extra);
		(p > 65535 && Z(11), g > 65535 && Z(15));
		var m = c ? tC(u, h) : u,
			b = m.length,
			w = K();
		(w.p(u),
			i.push(
				_(h, {
					size: u.length,
					crc: w.d(),
					c: m,
					f: l,
					m: d,
					u: p != s.length || (d && v.length != g),
					o: e,
					compression: c,
				}),
			));
		var z = 30 + p + y + no(u.length, b, -1) + b;
		((o += z + 46 + p + y + no(u.length, b, e) + g), (e += z));
	}
	for (var x = new f(o + na(i.length, e)), k = e, M = o - e, S = 0; S < i.length; ++S) {
		var l = i[S];
		(x.set(l.c, ns(x, l.o, l, l.f, l.u, l.c.length, -1)),
			(e = ns(x, e, l, l.f, l.u, l.c.length, l.o, l.m)));
	}
	return (nf(x, e, 0, i.length, M, k), x);
});
/** @line 2380 */
(function () {
	function UnzipPassThrough2() {}
	UnzipPassThrough2.prototype.push = function (chunk, final) {
		this.ondata(null, chunk, final);
	};
	UnzipPassThrough2.compression = 0;
	return UnzipPassThrough2;
});
/** @line 2380 */
(function () {
	function t() {}
	return (
		(t.prototype.push = function (r, n) {
			this.ondata(null, r, n);
		}),
		(t.compression = 0),
		t
	);
});
/** @line 2395 */
(function () {
	function UnzipInflate2() {
		var _this = this;
		this.i = new Inflate(function (dat, final) {
			_this.ondata(null, dat, final);
		});
	}
	UnzipInflate2.prototype.push = function (chunk, final) {
		try {
			this.i.push(chunk, final);
		} catch (e) {
			this.ondata(e, null, null);
		}
	};
	UnzipInflate2.compression = 8;
	return UnzipInflate2;
});
/** @line 2395 */
(function () {
	function t() {
		var r = this;
		this.i = new J(function (n, e) {
			r.ondata(null, n, e);
		});
	}
	return (
		(t.prototype.push = function (r, n) {
			try {
				this.i.push(r, n);
			} catch (e) {
				this.ondata(e, null, null);
			}
		}),
		(t.compression = 8),
		t
	);
});
/** @line 2420 */
(function () {
	function AsyncUnzipInflate2(_, sz) {
		var _this = this;
		if (sz < 32e4) {
			this.i = new Inflate(function (dat, final) {
				_this.ondata(null, dat, final);
			});
		} else {
			this.i = new AsyncInflate(function (err2, dat, final) {
				_this.ondata(err2, dat, final);
			});
			this.terminate = this.i.terminate;
		}
	}
	AsyncUnzipInflate2.prototype.push = function (chunk, final) {
		if (this.i.terminate) chunk = slc(chunk, 0);
		try {
			this.i.push(chunk, final);
		} catch (e) {
			this.ondata(e, null, null);
		}
	};
	AsyncUnzipInflate2.compression = 8;
	return AsyncUnzipInflate2;
});
/** @line 2420 */
(function () {
	function t(r, n) {
		var e = this;
		n < 32e4
			? (this.i = new J(function (i, a) {
					e.ondata(null, i, a);
				}))
			: ((this.i = new mt(function (i, a, o) {
					e.ondata(i, a, o);
				})),
				(this.terminate = this.i.terminate));
	}
	return (
		(t.prototype.push = function (r, n) {
			this.i.terminate && (r = k(r, 0));
			try {
				this.i.push(r, n);
			} catch (e) {
				this.ondata(e, null, null);
			}
		}),
		(t.compression = 8),
		t
	);
});
/** @line 2424 */
(function AsyncUnzipInflate2(_, sz) {
	var _this = this;
	if (sz < 32e4) {
		this.i = new Inflate(function (dat, final) {
			_this.ondata(null, dat, final);
		});
	} else {
		this.i = new AsyncInflate(function (err2, dat, final) {
			_this.ondata(err2, dat, final);
		});
		this.terminate = this.i.terminate;
	}
});
/** @line 2424 */
(function t(r, n) {
	var e = this;
	n < 32e4
		? (this.i = new J(function (i, a) {
				e.ondata(null, i, a);
			}))
		: ((this.i = new mt(function (i, a, o) {
				e.ondata(i, a, o);
			})),
			(this.terminate = this.i.terminate));
});
/** @line 2438 */
(function (chunk, final) {
	if (this.i.terminate) chunk = slc(chunk, 0);
	try {
		this.i.push(chunk, final);
	} catch (e) {
		this.ondata(e, null, null);
	}
});
/** @line 2438 */
(function (r, n) {
	this.i.terminate && (r = k(r, 0));
	try {
		this.i.push(r, n);
	} catch (e) {
		this.ondata(e, null, null);
	}
});
/** @line 2467 */
(function () {
	function Unzip2(cb) {
		this.onfile = cb;
		this.k = [[]];
		this.o = {
			0: UnzipPassThrough,
		};
		this.c = 0;
		this.p = et;
	}
	Unzip2.prototype.push = function (chunk, final) {
		var _this = this;
		if (!this.onfile) err(5);
		if (!this.p) err(4);
		for (;;) {
			if (this.c > 0) {
				var len = Math.min(this.c, chunk.length);
				var toAdd = chunk.subarray(0, len);
				this.c -= len;
				if (this.d) this.d.push(toAdd, !this.c);
				else this.k[0].push(toAdd);
				chunk = chunk.subarray(len);
				if (!chunk.length) break;
			} else {
				var f = 0,
					i2 = 0,
					is = void 0,
					buf = void 0;
				if (!this.p.length) buf = chunk;
				else if (!chunk.length) buf = this.p;
				else {
					buf = new u8(this.p.length + chunk.length);
					(buf.set(this.p), buf.set(chunk, this.p.length));
				}
				var l = buf.length,
					oc = this.c,
					add = oc && this.d;
				var _loop_2 = function () {
					var sig = b4(buf, i2);
					if (sig == 67324752) {
						((f = 1), (is = i2));
						this_1.d = null;
						this_1.c = 0;
						var bf = b2(buf, i2 + 6),
							cmp_1 = b2(buf, i2 + 8),
							u = bf & 2048,
							dd = bf & 8,
							fnl = b2(buf, i2 + 26),
							es = b2(buf, i2 + 28);
						if (l > i2 + 30 + fnl + es) {
							var chks_3 = [];
							this_1.k[1] = this_1.k[0];
							this_1.k[0] = chks_3;
							f = 2;
							var mtm = rzd(b4(buf, i2 + 10)),
								lsc = b4(buf, i2 + 18),
								lsu = b4(buf, i2 + 22);
							var fn_1 = dzs(buf.subarray(i2 + 30, (i2 += 30 + fnl)), u, this_1.filenameDecoder);
							var _a2 = z64hs(buf, i2, es, lsc, lsu, 0),
								sc_1 = _a2[0],
								su_1 = _a2[1],
								z64 = _a2[3];
							if (dd) sc_1 = -1 - z64;
							i2 += es;
							this_1.c = sc_1;
							var d_1;
							var file_1 = {
								name: fn_1,
								compression: cmp_1,
								mtime: mtm,
								start: function () {
									if (!file_1.ondata) err(5);
									if (!sc_1) file_1.ondata(null, et, true);
									else {
										var ctr = _this.o[cmp_1];
										if (!ctr)
											file_1.ondata(err(14, "unknown compression type " + cmp_1, 1), null, null);
										d_1 = sc_1 < 0 ? new ctr(fn_1) : new ctr(fn_1, sc_1, su_1);
										d_1.ondata = function (err2, dat3, final2) {
											file_1.ondata(err2, dat3, final2);
										};
										for (var _i = 0, chks_4 = chks_3; _i < chks_4.length; _i++) {
											var dat2 = chks_4[_i];
											d_1.push(dat2, false);
										}
										if (_this.k[0] == chks_3 && _this.c) _this.d = d_1;
										else d_1.push(et, true);
									}
								},
								terminate: function () {
									if (d_1 && d_1.terminate) d_1.terminate();
								},
							};
							if (sc_1 >= 0) ((file_1.size = sc_1), (file_1.originalSize = su_1));
							this_1.onfile(file_1);
						}
						return "break";
					} else if (oc) {
						if (sig == 134695760) {
							((is = i2 += 12 + (oc == -2 && 8)), (f = 3), (this_1.c = 0));
							return "break";
						} else if (sig == 33639248) {
							((is = i2), (f = 3), (this_1.c = 0));
							return "break";
						}
					}
				};
				var this_1 = this;
				for (; i2 < l - 4; ++i2) {
					var state_1 = _loop_2();
					if (state_1 === "break") break;
				}
				this.p = et;
				if (oc < 0) {
					var dat = f
						? buf.subarray(0, is - 12 - (oc == -2 && 8) - (b4(buf, is - 16) == 134695760 && 4))
						: buf.subarray(0, i2);
					if (add) add.push(dat, !!f);
					else this.k[+(f == 2)].push(dat);
				}
				chunk = buf.subarray(i2);
				if (f < 2) {
					this.p = chunk;
					break;
				}
			}
		}
		if (final) {
			if (this.c) err(13);
			this.p = null;
		}
	};
	Unzip2.prototype.register = function (decoder) {
		this.o[decoder.compression] = decoder;
	};
	return Unzip2;
});
/** @line 2467 */
(function () {
	function t(r) {
		((this.onfile = r), (this.k = [[]]), (this.o = { 0: an }), (this.c = 0), (this.p = ir));
	}
	return (
		(t.prototype.push = function (r, n) {
			var e = this;
			for (this.onfile || c(5), this.p || c(4); ;)
				if (this.c > 0) {
					var i = Math.min(this.c, r.length),
						a = r.subarray(0, i);
					if (
						((this.c -= i),
						this.d ? this.d.push(a, !this.c) : this.k[0].push(a),
						(r = r.subarray(i)),
						!r.length)
					)
						break;
				} else {
					var o = 0,
						f = 0,
						l = void 0,
						s = void 0;
					this.p.length
						? r.length
							? ((s = new M(this.p.length + r.length)), s.set(this.p), s.set(r, this.p.length))
							: (s = this.p)
						: (s = r);
					for (
						var h = s.length,
							u = this.c,
							v = u && this.d,
							U = function () {
								var g = H(s, f);
								if (g == 67324752) {
									((o = 1), (l = f), (y.d = null), (y.c = 0));
									var x = Y(s, f + 6),
										S = Y(s, f + 8),
										D = x & 2048,
										p = x & 8,
										Z = Y(s, f + 26),
										F = Y(s, f + 28);
									if (h > f + 30 + Z + F) {
										var w = [];
										((y.k[1] = y.k[0]), (y.k[0] = w), (o = 2));
										var q = tn(H(s, f + 10)),
											m = H(s, f + 18),
											I = H(s, f + 22),
											$ = rn(s.subarray(f + 30, (f += 30 + Z)), D, y.filenameDecoder),
											N = en(s, f, F, m, I, 0),
											T = N[0],
											E = N[1],
											G = N[3];
										(p && (T = -1 - G), (f += F), (y.c = T));
										var C,
											j = {
												name: $,
												compression: S,
												mtime: q,
												start: function () {
													if ((j.ondata || c(5), !T)) j.ondata(null, ir, !0);
													else {
														var L = e.o[S];
														(L || j.ondata(c(14, "unknown compression type " + S, 1), null, null),
															(C = T < 0 ? new L($) : new L($, T, E)),
															(C.ondata = function (V, W, P) {
																j.ondata(V, W, P);
															}));
														for (var nr = 0, R = w; nr < R.length; nr++) {
															var b = R[nr];
															C.push(b, !1);
														}
														e.k[0] == w && e.c ? (e.d = C) : C.push(ir, !0);
													}
												},
												terminate: function () {
													C && C.terminate && C.terminate();
												},
											};
										(T >= 0 && ((j.size = T), (j.originalSize = E)), y.onfile(j));
									}
									return "break";
								} else if (u) {
									if (g == 134695760)
										return ((l = f += 12 + (u == -2 && 8)), (o = 3), (y.c = 0), "break");
									if (g == 33639248) return ((l = f), (o = 3), (y.c = 0), "break");
								}
							},
							y = this;
						f < h - 4;
						++f
					) {
						var z = U();
						if (z === "break") break;
					}
					if (((this.p = ir), u < 0)) {
						var A = o
							? s.subarray(0, l - 12 - (u == -2 && 8) - (H(s, l - 16) == 134695760 && 4))
							: s.subarray(0, f);
						v ? v.push(A, !!o) : this.k[+(o == 2)].push(A);
					}
					if (((r = s.subarray(f)), o < 2)) {
						this.p = r;
						break;
					}
				}
			n && (this.c && c(13), (this.p = null));
		}),
		(t.prototype.register = function (r) {
			this.o[r.compression] = r;
		}),
		t
	);
});
/** @line 2467 */
(function () {
	function t(t) {
		((this.onfile = t), (this.k = [[]]), (this.o = { 0: nd }), (this.c = 0), (this.p = W));
	}
	return (
		(t.prototype.push = function (t, n) {
			var r = this;
			for (this.onfile || Z(5), this.p || Z(4); ;)
				if (this.c > 0) {
					var i = Math.min(this.c, t.length),
						e = t.subarray(0, i);
					if (
						((this.c -= i),
						this.d ? this.d.push(e, !this.c) : this.k[0].push(e),
						!(t = t.subarray(i)).length)
					)
						break;
				} else {
					var o = 0,
						s = 0,
						a = void 0,
						u = void 0;
					this.p.length
						? t.length
							? ((u = new f(this.p.length + t.length)).set(this.p), u.set(t, this.p.length))
							: (u = this.p)
						: (u = t);
					for (
						var h = u.length, c = this.c, l = c && this.d, p = this;
						s < h - 4 &&
						"break" !==
							(function () {
								var t = tv(u, s);
								if (0x4034b50 == t) {
									((o = 1), (a = s), (p.d = null), (p.c = 0));
									var n = tp(u, s + 6),
										i = tp(u, s + 8),
										e = 2048 & n,
										f = 8 & n,
										l = tp(u, s + 26),
										v = tp(u, s + 28);
									if (h > s + 30 + l + v) {
										var d,
											g = [];
										((p.k[1] = p.k[0]), (p.k[0] = g), (o = 2));
										var y = nn(tv(u, s + 10)),
											m = tv(u, s + 18),
											b = tv(u, s + 22),
											w = nt(u.subarray(s + 30, (s += 30 + l)), e, p.filenameDecoder),
											z = ni(u, s, v, m, b, 0),
											x = z[0],
											k = z[1],
											M = z[3];
										(f && (x = -1 - M), (s += v), (p.c = x));
										var S = {
											name: w,
											compression: i,
											mtime: y,
											start: function () {
												if ((S.ondata || Z(5), x)) {
													var t = r.o[i];
													(t || S.ondata(Z(14, "unknown compression type " + i, 1), null, null),
														((d = x < 0 ? new t(w) : new t(w, x, k)).ondata = function (t, n, r) {
															S.ondata(t, n, r);
														}));
													for (var n = 0; n < g.length; n++) {
														var e = g[n];
														d.push(e, !1);
													}
													r.k[0] == g && r.c ? (r.d = d) : d.push(W, !0);
												} else S.ondata(null, W, !0);
											},
											terminate: function () {
												d && d.terminate && d.terminate();
											},
										};
										(x >= 0 && ((S.size = x), (S.originalSize = k)), p.onfile(S));
									}
									return "break";
								}
								if (c) {
									if (0x8074b50 == t)
										return ((a = s += 12 + (-2 == c && 8)), (o = 3), (p.c = 0), "break");
									else if (0x2014b50 == t) return ((a = s), (o = 3), (p.c = 0), "break");
								}
							})();
						++s
					);
					if (((this.p = W), c < 0)) {
						var v = o
							? u.subarray(0, a - 12 - (-2 == c && 8) - (0x8074b50 == tv(u, a - 16) && 4))
							: u.subarray(0, s);
						l ? l.push(v, !!o) : this.k[+(2 == o)].push(v);
					}
					if (((t = u.subarray(s)), o < 2)) {
						this.p = t;
						break;
					}
				}
			n && (this.c && Z(13), (this.p = null));
		}),
		(t.prototype.register = function (t) {
			this.o[t.compression] = t;
		}),
		t
	);
});
/** @line 2472 */
(function Unzip2(cb) {
	this.onfile = cb;
	this.k = [[]];
	this.o = {
		0: UnzipPassThrough,
	};
	this.c = 0;
	this.p = et;
});
/** @line 2472 */
(function t(r) {
	((this.onfile = r), (this.k = [[]]), (this.o = { 0: an }), (this.c = 0), (this.p = ir));
});
/** @line 2486 */
(function (chunk, final) {
	var _this = this;
	if (!this.onfile) err(5);
	if (!this.p) err(4);
	for (;;) {
		if (this.c > 0) {
			var len = Math.min(this.c, chunk.length);
			var toAdd = chunk.subarray(0, len);
			this.c -= len;
			if (this.d) this.d.push(toAdd, !this.c);
			else this.k[0].push(toAdd);
			chunk = chunk.subarray(len);
			if (!chunk.length) break;
		} else {
			var f = 0,
				i2 = 0,
				is = void 0,
				buf = void 0;
			if (!this.p.length) buf = chunk;
			else if (!chunk.length) buf = this.p;
			else {
				buf = new u8(this.p.length + chunk.length);
				(buf.set(this.p), buf.set(chunk, this.p.length));
			}
			var l = buf.length,
				oc = this.c,
				add = oc && this.d;
			var _loop_2 = function () {
				var sig = b4(buf, i2);
				if (sig == 67324752) {
					((f = 1), (is = i2));
					this_1.d = null;
					this_1.c = 0;
					var bf = b2(buf, i2 + 6),
						cmp_1 = b2(buf, i2 + 8),
						u = bf & 2048,
						dd = bf & 8,
						fnl = b2(buf, i2 + 26),
						es = b2(buf, i2 + 28);
					if (l > i2 + 30 + fnl + es) {
						var chks_3 = [];
						this_1.k[1] = this_1.k[0];
						this_1.k[0] = chks_3;
						f = 2;
						var mtm = rzd(b4(buf, i2 + 10)),
							lsc = b4(buf, i2 + 18),
							lsu = b4(buf, i2 + 22);
						var fn_1 = dzs(buf.subarray(i2 + 30, (i2 += 30 + fnl)), u, this_1.filenameDecoder);
						var _a2 = z64hs(buf, i2, es, lsc, lsu, 0),
							sc_1 = _a2[0],
							su_1 = _a2[1],
							z64 = _a2[3];
						if (dd) sc_1 = -1 - z64;
						i2 += es;
						this_1.c = sc_1;
						var d_1;
						var file_1 = {
							name: fn_1,
							compression: cmp_1,
							mtime: mtm,
							start: function () {
								if (!file_1.ondata) err(5);
								if (!sc_1) file_1.ondata(null, et, true);
								else {
									var ctr = _this.o[cmp_1];
									if (!ctr)
										file_1.ondata(err(14, "unknown compression type " + cmp_1, 1), null, null);
									d_1 = sc_1 < 0 ? new ctr(fn_1) : new ctr(fn_1, sc_1, su_1);
									d_1.ondata = function (err2, dat3, final2) {
										file_1.ondata(err2, dat3, final2);
									};
									for (var _i = 0, chks_4 = chks_3; _i < chks_4.length; _i++) {
										var dat2 = chks_4[_i];
										d_1.push(dat2, false);
									}
									if (_this.k[0] == chks_3 && _this.c) _this.d = d_1;
									else d_1.push(et, true);
								}
							},
							terminate: function () {
								if (d_1 && d_1.terminate) d_1.terminate();
							},
						};
						if (sc_1 >= 0) ((file_1.size = sc_1), (file_1.originalSize = su_1));
						this_1.onfile(file_1);
					}
					return "break";
				} else if (oc) {
					if (sig == 134695760) {
						((is = i2 += 12 + (oc == -2 && 8)), (f = 3), (this_1.c = 0));
						return "break";
					} else if (sig == 33639248) {
						((is = i2), (f = 3), (this_1.c = 0));
						return "break";
					}
				}
			};
			var this_1 = this;
			for (; i2 < l - 4; ++i2) {
				var state_1 = _loop_2();
				if (state_1 === "break") break;
			}
			this.p = et;
			if (oc < 0) {
				var dat = f
					? buf.subarray(0, is - 12 - (oc == -2 && 8) - (b4(buf, is - 16) == 134695760 && 4))
					: buf.subarray(0, i2);
				if (add) add.push(dat, !!f);
				else this.k[+(f == 2)].push(dat);
			}
			chunk = buf.subarray(i2);
			if (f < 2) {
				this.p = chunk;
				break;
			}
		}
	}
	if (final) {
		if (this.c) err(13);
		this.p = null;
	}
});
/** @line 2486 */
(function (r, n) {
	var e = this;
	for (this.onfile || c(5), this.p || c(4); ;)
		if (this.c > 0) {
			var i = Math.min(this.c, r.length),
				a = r.subarray(0, i);
			if (
				((this.c -= i),
				this.d ? this.d.push(a, !this.c) : this.k[0].push(a),
				(r = r.subarray(i)),
				!r.length)
			)
				break;
		} else {
			var o = 0,
				f = 0,
				l = void 0,
				s = void 0;
			this.p.length
				? r.length
					? ((s = new M(this.p.length + r.length)), s.set(this.p), s.set(r, this.p.length))
					: (s = this.p)
				: (s = r);
			for (
				var h = s.length,
					u = this.c,
					v = u && this.d,
					U = function () {
						var g = H(s, f);
						if (g == 67324752) {
							((o = 1), (l = f), (y.d = null), (y.c = 0));
							var x = Y(s, f + 6),
								S = Y(s, f + 8),
								D = x & 2048,
								p = x & 8,
								Z = Y(s, f + 26),
								F = Y(s, f + 28);
							if (h > f + 30 + Z + F) {
								var w = [];
								((y.k[1] = y.k[0]), (y.k[0] = w), (o = 2));
								var q = tn(H(s, f + 10)),
									m = H(s, f + 18),
									I = H(s, f + 22),
									$ = rn(s.subarray(f + 30, (f += 30 + Z)), D, y.filenameDecoder),
									N = en(s, f, F, m, I, 0),
									T = N[0],
									E = N[1],
									G = N[3];
								(p && (T = -1 - G), (f += F), (y.c = T));
								var C,
									j = {
										name: $,
										compression: S,
										mtime: q,
										start: function () {
											if ((j.ondata || c(5), !T)) j.ondata(null, ir, !0);
											else {
												var L = e.o[S];
												(L || j.ondata(c(14, "unknown compression type " + S, 1), null, null),
													(C = T < 0 ? new L($) : new L($, T, E)),
													(C.ondata = function (V, W, P) {
														j.ondata(V, W, P);
													}));
												for (var nr = 0, R = w; nr < R.length; nr++) {
													var b = R[nr];
													C.push(b, !1);
												}
												e.k[0] == w && e.c ? (e.d = C) : C.push(ir, !0);
											}
										},
										terminate: function () {
											C && C.terminate && C.terminate();
										},
									};
								(T >= 0 && ((j.size = T), (j.originalSize = E)), y.onfile(j));
							}
							return "break";
						} else if (u) {
							if (g == 134695760)
								return ((l = f += 12 + (u == -2 && 8)), (o = 3), (y.c = 0), "break");
							if (g == 33639248) return ((l = f), (o = 3), (y.c = 0), "break");
						}
					},
					y = this;
				f < h - 4;
				++f
			) {
				var z = U();
				if (z === "break") break;
			}
			if (((this.p = ir), u < 0)) {
				var A = o
					? s.subarray(0, l - 12 - (u == -2 && 8) - (H(s, l - 16) == 134695760 && 4))
					: s.subarray(0, f);
				v ? v.push(A, !!o) : this.k[+(o == 2)].push(A);
			}
			if (((r = s.subarray(f)), o < 2)) {
				this.p = r;
				break;
			}
		}
	n && (this.c && c(13), (this.p = null));
});
/** @line 2486 */
(function (t, n) {
	var r = this;
	for (this.onfile || Z(5), this.p || Z(4); ;)
		if (this.c > 0) {
			var i = Math.min(this.c, t.length),
				e = t.subarray(0, i);
			if (
				((this.c -= i),
				this.d ? this.d.push(e, !this.c) : this.k[0].push(e),
				!(t = t.subarray(i)).length)
			)
				break;
		} else {
			var o = 0,
				s = 0,
				a = void 0,
				u = void 0;
			this.p.length
				? t.length
					? ((u = new f(this.p.length + t.length)).set(this.p), u.set(t, this.p.length))
					: (u = this.p)
				: (u = t);
			for (
				var h = u.length, c = this.c, l = c && this.d, p = this;
				s < h - 4 &&
				"break" !==
					(function () {
						var t = tv(u, s);
						if (0x4034b50 == t) {
							((o = 1), (a = s), (p.d = null), (p.c = 0));
							var n = tp(u, s + 6),
								i = tp(u, s + 8),
								e = 2048 & n,
								f = 8 & n,
								l = tp(u, s + 26),
								v = tp(u, s + 28);
							if (h > s + 30 + l + v) {
								var d,
									g = [];
								((p.k[1] = p.k[0]), (p.k[0] = g), (o = 2));
								var y = nn(tv(u, s + 10)),
									m = tv(u, s + 18),
									b = tv(u, s + 22),
									w = nt(u.subarray(s + 30, (s += 30 + l)), e, p.filenameDecoder),
									z = ni(u, s, v, m, b, 0),
									x = z[0],
									k = z[1],
									M = z[3];
								(f && (x = -1 - M), (s += v), (p.c = x));
								var S = {
									name: w,
									compression: i,
									mtime: y,
									start: function () {
										if ((S.ondata || Z(5), x)) {
											var t = r.o[i];
											(t || S.ondata(Z(14, "unknown compression type " + i, 1), null, null),
												((d = x < 0 ? new t(w) : new t(w, x, k)).ondata = function (t, n, r) {
													S.ondata(t, n, r);
												}));
											for (var n = 0; n < g.length; n++) {
												var e = g[n];
												d.push(e, !1);
											}
											r.k[0] == g && r.c ? (r.d = d) : d.push(W, !0);
										} else S.ondata(null, W, !0);
									},
									terminate: function () {
										d && d.terminate && d.terminate();
									},
								};
								(x >= 0 && ((S.size = x), (S.originalSize = k)), p.onfile(S));
							}
							return "break";
						}
						if (c) {
							if (0x8074b50 == t)
								return ((a = s += 12 + (-2 == c && 8)), (o = 3), (p.c = 0), "break");
							else if (0x2014b50 == t) return ((a = s), (o = 3), (p.c = 0), "break");
						}
					})();
				++s
			);
			if (((this.p = W), c < 0)) {
				var v = o
					? u.subarray(0, a - 12 - (-2 == c && 8) - (0x8074b50 == tv(u, a - 16) && 4))
					: u.subarray(0, s);
				l ? l.push(v, !!o) : this.k[+(2 == o)].push(v);
			}
			if (((t = u.subarray(s)), o < 2)) {
				this.p = t;
				break;
			}
		}
	n && (this.c && Z(13), (this.p = null));
});
/** @line 2486 */
(function () {
	var t = tv(u, s);
	if (0x4034b50 == t) {
		((o = 1), (a = s), (p.d = null), (p.c = 0));
		var n = tp(u, s + 6),
			i = tp(u, s + 8),
			e = 2048 & n,
			f = 8 & n,
			l = tp(u, s + 26),
			v = tp(u, s + 28);
		if (h > s + 30 + l + v) {
			var d,
				g = [];
			((p.k[1] = p.k[0]), (p.k[0] = g), (o = 2));
			var y = nn(tv(u, s + 10)),
				m = tv(u, s + 18),
				b = tv(u, s + 22),
				w = nt(u.subarray(s + 30, (s += 30 + l)), e, p.filenameDecoder),
				z = ni(u, s, v, m, b, 0),
				x = z[0],
				k = z[1],
				M = z[3];
			(f && (x = -1 - M), (s += v), (p.c = x));
			var S = {
				name: w,
				compression: i,
				mtime: y,
				start: function () {
					if ((S.ondata || Z(5), x)) {
						var t = r.o[i];
						(t || S.ondata(Z(14, "unknown compression type " + i, 1), null, null),
							((d = x < 0 ? new t(w) : new t(w, x, k)).ondata = function (t, n, r) {
								S.ondata(t, n, r);
							}));
						for (var n = 0; n < g.length; n++) {
							var e = g[n];
							d.push(e, !1);
						}
						r.k[0] == g && r.c ? (r.d = d) : d.push(W, !0);
					} else S.ondata(null, W, !0);
				},
				terminate: function () {
					d && d.terminate && d.terminate();
				},
			};
			(x >= 0 && ((S.size = x), (S.originalSize = k)), p.onfile(S));
		}
		return "break";
	}
	if (c) {
		if (0x8074b50 == t) return ((a = s += 12 + (-2 == c && 8)), (o = 3), (p.c = 0), "break");
		else if (0x2014b50 == t) return ((a = s), (o = 3), (p.c = 0), "break");
	}
});
/** @line 2516 */
(function () {
	var sig = b4(buf, i2);
	if (sig == 67324752) {
		((f = 1), (is = i2));
		this_1.d = null;
		this_1.c = 0;
		var bf = b2(buf, i2 + 6),
			cmp_1 = b2(buf, i2 + 8),
			u = bf & 2048,
			dd = bf & 8,
			fnl = b2(buf, i2 + 26),
			es = b2(buf, i2 + 28);
		if (l > i2 + 30 + fnl + es) {
			var chks_3 = [];
			this_1.k[1] = this_1.k[0];
			this_1.k[0] = chks_3;
			f = 2;
			var mtm = rzd(b4(buf, i2 + 10)),
				lsc = b4(buf, i2 + 18),
				lsu = b4(buf, i2 + 22);
			var fn_1 = dzs(buf.subarray(i2 + 30, (i2 += 30 + fnl)), u, this_1.filenameDecoder);
			var _a2 = z64hs(buf, i2, es, lsc, lsu, 0),
				sc_1 = _a2[0],
				su_1 = _a2[1],
				z64 = _a2[3];
			if (dd) sc_1 = -1 - z64;
			i2 += es;
			this_1.c = sc_1;
			var d_1;
			var file_1 = {
				name: fn_1,
				compression: cmp_1,
				mtime: mtm,
				start: function () {
					if (!file_1.ondata) err(5);
					if (!sc_1) file_1.ondata(null, et, true);
					else {
						var ctr = _this.o[cmp_1];
						if (!ctr) file_1.ondata(err(14, "unknown compression type " + cmp_1, 1), null, null);
						d_1 = sc_1 < 0 ? new ctr(fn_1) : new ctr(fn_1, sc_1, su_1);
						d_1.ondata = function (err2, dat3, final2) {
							file_1.ondata(err2, dat3, final2);
						};
						for (var _i = 0, chks_4 = chks_3; _i < chks_4.length; _i++) {
							var dat2 = chks_4[_i];
							d_1.push(dat2, false);
						}
						if (_this.k[0] == chks_3 && _this.c) _this.d = d_1;
						else d_1.push(et, true);
					}
				},
				terminate: function () {
					if (d_1 && d_1.terminate) d_1.terminate();
				},
			};
			if (sc_1 >= 0) ((file_1.size = sc_1), (file_1.originalSize = su_1));
			this_1.onfile(file_1);
		}
		return "break";
	} else if (oc) {
		if (sig == 134695760) {
			((is = i2 += 12 + (oc == -2 && 8)), (f = 3), (this_1.c = 0));
			return "break";
		} else if (sig == 33639248) {
			((is = i2), (f = 3), (this_1.c = 0));
			return "break";
		}
	}
});
/** @line 2516 */
(function () {
	var g = H(s, f);
	if (g == 67324752) {
		((o = 1), (l = f), (y.d = null), (y.c = 0));
		var x = Y(s, f + 6),
			S = Y(s, f + 8),
			D = x & 2048,
			p = x & 8,
			Z = Y(s, f + 26),
			F = Y(s, f + 28);
		if (h > f + 30 + Z + F) {
			var w = [];
			((y.k[1] = y.k[0]), (y.k[0] = w), (o = 2));
			var q = tn(H(s, f + 10)),
				m = H(s, f + 18),
				I = H(s, f + 22),
				$ = rn(s.subarray(f + 30, (f += 30 + Z)), D, y.filenameDecoder),
				N = en(s, f, F, m, I, 0),
				T = N[0],
				E = N[1],
				G = N[3];
			(p && (T = -1 - G), (f += F), (y.c = T));
			var C,
				j = {
					name: $,
					compression: S,
					mtime: q,
					start: function () {
						if ((j.ondata || c(5), !T)) j.ondata(null, ir, !0);
						else {
							var L = e.o[S];
							(L || j.ondata(c(14, "unknown compression type " + S, 1), null, null),
								(C = T < 0 ? new L($) : new L($, T, E)),
								(C.ondata = function (V, W, P) {
									j.ondata(V, W, P);
								}));
							for (var nr = 0, R = w; nr < R.length; nr++) {
								var b = R[nr];
								C.push(b, !1);
							}
							e.k[0] == w && e.c ? (e.d = C) : C.push(ir, !0);
						}
					},
					terminate: function () {
						C && C.terminate && C.terminate();
					},
				};
			(T >= 0 && ((j.size = T), (j.originalSize = E)), y.onfile(j));
		}
		return "break";
	} else if (u) {
		if (g == 134695760) return ((l = f += 12 + (u == -2 && 8)), (o = 3), (y.c = 0), "break");
		if (g == 33639248) return ((l = f), (o = 3), (y.c = 0), "break");
	}
});
/** @line 2540 */
(function () {
	if (!file_1.ondata) err(5);
	if (!sc_1) file_1.ondata(null, et, true);
	else {
		var ctr = _this.o[cmp_1];
		if (!ctr) file_1.ondata(err(14, "unknown compression type " + cmp_1, 1), null, null);
		d_1 = sc_1 < 0 ? new ctr(fn_1) : new ctr(fn_1, sc_1, su_1);
		d_1.ondata = function (err2, dat3, final2) {
			file_1.ondata(err2, dat3, final2);
		};
		for (var _i = 0, chks_4 = chks_3; _i < chks_4.length; _i++) {
			var dat2 = chks_4[_i];
			d_1.push(dat2, false);
		}
		if (_this.k[0] == chks_3 && _this.c) _this.d = d_1;
		else d_1.push(et, true);
	}
});
/** @line 2540 */
(function () {
	if ((j.ondata || c(5), !T)) j.ondata(null, ir, !0);
	else {
		var L = e.o[S];
		(L || j.ondata(c(14, "unknown compression type " + S, 1), null, null),
			(C = T < 0 ? new L($) : new L($, T, E)),
			(C.ondata = function (V, W, P) {
				j.ondata(V, W, P);
			}));
		for (var nr = 0, R = w; nr < R.length; nr++) {
			var b = R[nr];
			C.push(b, !1);
		}
		e.k[0] == w && e.c ? (e.d = C) : C.push(ir, !0);
	}
});
/** @line 2540 */
(function () {
	if ((S.ondata || Z(5), x)) {
		var t = r.o[i];
		(t || S.ondata(Z(14, "unknown compression type " + i, 1), null, null),
			((d = x < 0 ? new t(w) : new t(w, x, k)).ondata = function (t, n, r) {
				S.ondata(t, n, r);
			}));
		for (var n = 0; n < g.length; n++) {
			var e = g[n];
			d.push(e, !1);
		}
		r.k[0] == g && r.c ? (r.d = d) : d.push(W, !0);
	} else S.ondata(null, W, !0);
});
/** @line 2622 */
(function unzip(data, opts, cb) {
    if (!cb)
      cb = opts, opts = {};
    if (typeof cb != "function")
      err(7);
    var term = [];
    var tAll = function() {
      for (var i3 = 0; i3 < term.length; ++i3)
        term[i3]();
    };
    var files = /* @__PURE__ */ Object.create(null);
    var cbd = function(a, b) {
      mt(function() {
        cb(a, b);
      });
    };
    mt(function() {
      cbd = cb;
    });
    var l = data.length;
    var e = l - 22;
    for (; b4(data, e) != 101010256; --e) {
      if (e < 0 || l - e > 65558) {
        cbd(err(13, 0, 1), null);
        return tAll;
      }
    }
    ;
    var lft = b2(data, e + 8);
    var o = b4(data, e + 16);
    if (b4(data, e - 20) == 117853008) {
      var ze = b8(data, e - 12);
      if (b4(data, ze) == 101075792) {
        lft = b4(data, ze + 32);
        o = b8(data, ze + 48);
      }
    }
    if (lft) {
      var slft_1 = lft;
      var fltr = opts && opts.filter;
      var fnd = opts && opts.filenameDecoder;
      var _loop_3 = function(i3) {
        var fn;
        var cbl = function(e2, d) {
          if (e2) {
            i3 = slft_1;
            tAll();
            cbd(e2, null);
          } else {
            if (d)
              files[fn] = d;
            if (!--lft)
              cbd(null, files);
          }
        };
        try {
          var _a2 = zh(data, o, fnd), c = _a2[0], mtm = _a2[1], sc_2 = _a2[2], su_2 = _a2[3], tfn = _a2[4], no = _a2[5], ea = _a2[6], off = _a2[7], b_1 = slzh(data, off);
          fn = tfn;
          o = no;
          if (o > l || b_1 + sc_2 > l || c == 8 && su_2 > sc_2 * 1032)
            err(13);
          if (!fltr || fltr({
            name: fn,
            compression: c,
            mtime: mtm,
            attrs: ea,
            size: sc_2,
            originalSize: su_2
          })) {
            if (!c)
              cbl(null, slc(data, b_1, b_1 + sc_2));
            else if (c == 8) {
              if (su_2 < 524288 || sc_2 > 0.8 * su_2)
                mt(function() {
                  try {
                    cbl(null, inflateSync(data.subarray(b_1, b_1 + sc_2), { out: new u8(su_2) }));
                  } catch (e2) {
                    cbl(e2, null);
                  }
                });
              else
                term.push(inflate(slc(data, b_1, b_1 + sc_2), { size: su_2, consume: true }, cbl));
            } else
              err(14, "unknown compression type " + c);
          } else
            cbl(null, null);
        } catch (e2) {
          cbl(e2, null);
        }
        out_i_2 = i3;
      };
      var out_i_2;
      for (var i2 = 0; i2 < slft_1; ++i2) {
        _loop_3(i2);
        i2 = out_i_2;
      }
    } else
      cbd(null, files);
    return tAll;
  });
/** @line 2622 */
(function Tn(t, r, n) {
	(n || ((n = r), (r = {})), typeof n != "function" && c(7));
	var e = [],
		i = function () {
			for (var x = 0; x < e.length; ++x) e[x]();
		},
		a = Object.create(null),
		o = function (x, S) {
			hr(function () {
				n(x, S);
			});
		};
	hr(function () {
		o = n;
	});
	for (var f = t.length, l = f - 22; H(t, l) != 101010256; --l)
		if (l < 0 || f - l > 65558) return (o(c(13, 0, 1), null), i);
	var s = Y(t, l + 8),
		h = H(t, l + 16);
	if (H(t, l - 20) == 117853008) {
		var u = sr(t, l - 12);
		H(t, u) == 101075792 && ((s = H(t, u + 32)), (h = sr(t, u + 48)));
	}
	if (s)
		for (
			var v = s,
				U = r && r.filter,
				y = r && r.filenameDecoder,
				z = function (x) {
					var S,
						D = function (E, G) {
							E ? ((x = v), i(), o(E, null)) : (G && (a[S] = G), --s || o(null, a));
						};
					try {
						var p = nn(t, h, y),
							Z = p[0],
							F = p[1],
							w = p[2],
							q = p[3],
							m = p[4],
							I = p[5],
							$ = p[6],
							N = p[7],
							T = _t(t, N);
						((S = m),
							(h = I),
							(h > f || T + w > f || (Z == 8 && q > w * 1032)) && c(13),
							!U || U({ name: S, compression: Z, mtime: F, attrs: $, size: w, originalSize: q })
								? Z
									? Z == 8
										? q < 524288 || w > 0.8 * q
											? hr(function () {
													try {
														D(null, Tr(t.subarray(T, T + w), { out: new M(q) }));
													} catch (E) {
														D(E, null);
													}
												})
											: e.push(xt(k(t, T, T + w), { size: q, consume: !0 }, D))
										: c(14, "unknown compression type " + Z)
									: D(null, k(t, T, T + w))
								: D(null, null));
					} catch (E) {
						D(E, null);
					}
					A = x;
				},
				A,
				g = 0;
			g < v;
			++g
		)
			(z(g), (g = A));
	else o(null, a);
	return i;
});
/** @line 2622 */
(function nw(t, n, r) {
	(r || ((r = n), (n = {})), "function" != typeof r && Z(7));
	var i = [],
		e = function () {
			for (var t = 0; t < i.length; ++t) i[t]();
		},
		o = Object.create(null),
		s = function (t, n) {
			nb(function () {
				r(t, n);
			});
		};
	nb(function () {
		s = r;
	});
	for (var a = t.length, u = a - 22; 0x6054b50 != tv(t, u); --u)
		if (u < 0 || a - u > 65558) return (s(Z(13, 0, 1), null), e);
	var h = tp(t, u + 8),
		c = tv(t, u + 16);
	if (0x7064b50 == tv(t, u - 20)) {
		var l = td(t, u - 12);
		0x6064b50 == tv(t, l) && ((h = tv(t, l + 32)), (c = td(t, l + 48)));
	}
	if (h)
		for (var p, v = h, d = n && n.filter, g = n && n.filenameDecoder, y = 0; y < v; ++y)
			(!(function (n) {
				var r,
					u = function (t, i) {
						t ? ((n = v), e(), s(t, null)) : (i && (o[r] = i), --h || s(null, o));
					};
				try {
					var l = nr(t, c, g),
						y = l[0],
						m = l[1],
						b = l[2],
						w = l[3],
						z = l[4],
						x = l[5],
						k = l[6],
						M = l[7],
						S = t9(t, M);
					((r = z),
						((c = x) > a || S + b > a || (8 == y && w > 1032 * b)) && Z(13),
						!d || d({ name: r, compression: y, mtime: m, attrs: k, size: b, originalSize: w })
							? y
								? 8 == y
									? w < 524288 || b > 0.8 * w
										? nb(function () {
												try {
													u(null, tO(t.subarray(S, S + b), { out: new f(w) }));
												} catch (t) {
													u(t, null);
												}
											})
										: i.push(tU(F(t, S, S + b), { size: w, consume: !0 }, u))
									: Z(14, "unknown compression type " + y)
								: u(null, F(t, S, S + b))
							: u(null, null));
				} catch (t) {
					u(t, null);
				}
				p = n;
			})(y),
				(y = p));
	else s(null, o);
	return e;
});
/** @line 2622 */
(function (n) {
	var r,
		u = function (t, i) {
			t ? ((n = v), e(), s(t, null)) : (i && (o[r] = i), --h || s(null, o));
		};
	try {
		var l = nr(t, c, g),
			y = l[0],
			m = l[1],
			b = l[2],
			w = l[3],
			z = l[4],
			x = l[5],
			k = l[6],
			M = l[7],
			S = t9(t, M);
		((r = z),
			((c = x) > a || S + b > a || (8 == y && w > 1032 * b)) && Z(13),
			!d || d({ name: r, compression: y, mtime: m, attrs: k, size: b, originalSize: w })
				? y
					? 8 == y
						? w < 524288 || b > 0.8 * w
							? nb(function () {
									try {
										u(null, tO(t.subarray(S, S + b), { out: new f(w) }));
									} catch (t) {
										u(t, null);
									}
								})
							: i.push(tU(F(t, S, S + b), { size: w, consume: !0 }, u))
						: Z(14, "unknown compression type " + y)
					: u(null, F(t, S, S + b))
				: u(null, null));
	} catch (t) {
		u(t, null);
	}
	p = n;
});
/** @line 2659 */
(function (i3) {
	var fn;
	var cbl = function (e2, d) {
		if (e2) {
			i3 = slft_1;
			tAll();
			cbd(e2, null);
		} else {
			if (d) files[fn] = d;
			if (!--lft) cbd(null, files);
		}
	};
	try {
		var _a2 = zh(data, o, fnd),
			c = _a2[0],
			mtm = _a2[1],
			sc_2 = _a2[2],
			su_2 = _a2[3],
			tfn = _a2[4],
			no = _a2[5],
			ea = _a2[6],
			off = _a2[7],
			b_1 = slzh(data, off);
		fn = tfn;
		o = no;
		if (o > l || b_1 + sc_2 > l || (c == 8 && su_2 > sc_2 * 1032)) err(13);
		if (
			!fltr ||
			fltr({
				name: fn,
				compression: c,
				mtime: mtm,
				attrs: ea,
				size: sc_2,
				originalSize: su_2,
			})
		) {
			if (!c) cbl(null, slc(data, b_1, b_1 + sc_2));
			else if (c == 8) {
				if (su_2 < 524288 || sc_2 > 0.8 * su_2)
					mt(function () {
						try {
							cbl(null, inflateSync(data.subarray(b_1, b_1 + sc_2), { out: new u8(su_2) }));
						} catch (e2) {
							cbl(e2, null);
						}
					});
				else term.push(inflate(slc(data, b_1, b_1 + sc_2), { size: su_2, consume: true }, cbl));
			} else err(14, "unknown compression type " + c);
		} else cbl(null, null);
	} catch (e2) {
		cbl(e2, null);
	}
	out_i_2 = i3;
});
/** @line 2659 */
(function (x) {
	var S,
		D = function (E, G) {
			E ? ((x = v), i(), o(E, null)) : (G && (a[S] = G), --s || o(null, a));
		};
	try {
		var p = nn(t, h, y),
			Z = p[0],
			F = p[1],
			w = p[2],
			q = p[3],
			m = p[4],
			I = p[5],
			$ = p[6],
			N = p[7],
			T = _t(t, N);
		((S = m),
			(h = I),
			(h > f || T + w > f || (Z == 8 && q > w * 1032)) && c(13),
			!U || U({ name: S, compression: Z, mtime: F, attrs: $, size: w, originalSize: q })
				? Z
					? Z == 8
						? q < 524288 || w > 0.8 * q
							? hr(function () {
									try {
										D(null, Tr(t.subarray(T, T + w), { out: new M(q) }));
									} catch (E) {
										D(E, null);
									}
								})
							: e.push(xt(k(t, T, T + w), { size: q, consume: !0 }, D))
						: c(14, "unknown compression type " + Z)
					: D(null, k(t, T, T + w))
				: D(null, null));
	} catch (E) {
		D(E, null);
	}
	A = x;
});
/** @line 2661 */
(function (e2, d) {
	if (e2) {
		i3 = slft_1;
		tAll();
		cbd(e2, null);
	} else {
		if (d) files[fn] = d;
		if (!--lft) cbd(null, files);
	}
});
/** @line 2661 */
(function (E, G) {
	E ? ((x = v), i(), o(E, null)) : (G && (a[S] = G), --s || o(null, a));
});
/** @line 2693 */
(function () {
	try {
		cbl(null, inflateSync(data.subarray(b_1, b_1 + sc_2), { out: new u8(su_2) }));
	} catch (e2) {
		cbl(e2, null);
	}
});
/** @line 2732 */
(function unzipSync(data, opts) {
    var files = /* @__PURE__ */ Object.create(null);
    var l = data.length;
    var e = l - 22;
    for (; b4(data, e) != 101010256; --e) {
      if (e < 0 || l - e > 65558)
        err(13);
    }
    ;
    var c = b2(data, e + 8);
    var o = b4(data, e + 16);
    if (b4(data, e - 20) == 117853008) {
      var ze = b8(data, e - 12);
      if (b4(data, ze) == 101075792) {
        c = b4(data, ze + 32);
        o = b8(data, ze + 48);
      }
    }
    if (!c)
      return files;
    var fltr = opts && opts.filter;
    var fnd = opts && opts.filenameDecoder;
    for (var i2 = 0; i2 < c; ++i2) {
      var _a2 = zh(data, o, fnd), c_1 = _a2[0], mtm = _a2[1], sc = _a2[2], su = _a2[3], fn = _a2[4], no = _a2[5], ea = _a2[6], off = _a2[7], b = slzh(data, off);
      o = no;
      if (o > l || b + sc > l || c_1 == 8 && su > sc * 1032)
        err(13);
      if (!fltr || fltr({
        name: fn,
        compression: c_1,
        mtime: mtm,
        attrs: ea,
        size: sc,
        originalSize: su
      })) {
        if (!c_1)
          files[fn] = slc(data, b, b + sc);
        else if (c_1 == 8)
          files[fn] = inflateSync(data.subarray(b, b + sc), { out: new u8(su) });
        else
          err(14, "unknown compression type " + c_1);
      }
    }
    return files;
  });
/** @line 2732 */
(function In(t, r) {
	for (var n = Object.create(null), e = t.length, i = e - 22; H(t, i) != 101010256; --i)
		(i < 0 || e - i > 65558) && c(13);
	var a = Y(t, i + 8),
		o = H(t, i + 16);
	if (H(t, i - 20) == 117853008) {
		var f = sr(t, i - 12);
		H(t, f) == 101075792 && ((a = H(t, f + 32)), (o = sr(t, f + 48)));
	}
	if (!a) return n;
	for (var l = r && r.filter, s = r && r.filenameDecoder, h = 0; h < a; ++h) {
		var u = nn(t, o, s),
			v = u[0],
			U = u[1],
			y = u[2],
			z = u[3],
			A = u[4],
			g = u[5],
			x = u[6],
			S = u[7],
			D = _t(t, S);
		((o = g),
			(o > e || D + y > e || (v == 8 && z > y * 1032)) && c(13),
			(!l || l({ name: A, compression: v, mtime: U, attrs: x, size: y, originalSize: z })) &&
				(v
					? v == 8
						? (n[A] = Tr(t.subarray(D, D + y), { out: new M(z) }))
						: c(14, "unknown compression type " + v)
					: (n[A] = k(t, D, D + y))));
	}
	return n;
});
/** @line 2732 */
(function nz(t, n) {
	for (var r = Object.create(null), i = t.length, e = i - 22; 0x6054b50 != tv(t, e); --e)
		(e < 0 || i - e > 65558) && Z(13);
	var o = tp(t, e + 8),
		s = tv(t, e + 16);
	if (0x7064b50 == tv(t, e - 20)) {
		var a = td(t, e - 12);
		0x6064b50 == tv(t, a) && ((o = tv(t, a + 32)), (s = td(t, a + 48)));
	}
	if (!o) return r;
	for (var u = n && n.filter, h = n && n.filenameDecoder, c = 0; c < o; ++c) {
		var l = nr(t, s, h),
			p = l[0],
			v = l[1],
			d = l[2],
			g = l[3],
			y = l[4],
			m = l[5],
			b = l[6],
			w = t9(t, l[7]);
		(((s = m) > i || w + d > i || (8 == p && g > 1032 * d)) && Z(13),
			(!u || u({ name: y, compression: p, mtime: v, attrs: b, size: d, originalSize: g })) &&
				(p
					? 8 == p
						? (r[y] = tO(t.subarray(w, w + d), { out: new f(g) }))
						: Z(14, "unknown compression type " + p)
					: (r[y] = F(t, w, w + d))));
	}
	return r;
});
