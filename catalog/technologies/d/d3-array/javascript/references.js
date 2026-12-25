// Reference data only. Adapted from readable and minified builds, with isolated function wrappers and formatting.
// See REFERENCES-LICENSE.txt for upstream notices.
/**
 * @package d3-array
 * @version 3.2.5
 * @source https://unpkg.com/d3-array@3.2.5/dist/d3-array.mjs
 * @license ISC
 */
/** @line 14 */
(function bisector(f) {
	let compare1, compare2, delta;
	if (f.length !== 2) {
		compare1 = ascending;
		compare2 = (d, x) => ascending(f(d), x);
		delta = (d, x) => f(d) - x;
	} else {
		compare1 = f === ascending || f === descending ? f : zero;
		compare2 = f;
		delta = f;
	}
	function left(a, x, lo = 0, hi = a.length) {
		if (lo < hi) {
			if (compare1(x, x) !== 0) return hi;
			do {
				const mid = (lo + hi) >>> 1;
				if (compare2(a[mid], x) < 0) lo = mid + 1;
				else hi = mid;
			} while (lo < hi);
		}
		return lo;
	}
	function right(a, x, lo = 0, hi = a.length) {
		if (lo < hi) {
			if (compare1(x, x) !== 0) return hi;
			do {
				const mid = (lo + hi) >>> 1;
				if (compare2(a[mid], x) <= 0) lo = mid + 1;
				else hi = mid;
			} while (lo < hi);
		}
		return lo;
	}
	function center(a, x, lo = 0, hi = a.length) {
		const i = left(a, x, lo, hi - 1);
		return i > lo && delta(a[i - 1], x) > -delta(a[i], x) ? i - 1 : i;
	}
	return { left, center, right };
});
/** @line 14 */
(function G(n) {
	let e, t, r;
	n.length !== 2
		? ((e = a), (t = (u, c) => a(n(u), c)), (r = (u, c) => n(u) - c))
		: ((e = n === a || n === Y ? n : jn), (t = n), (r = n));
	function i(u, c, l = 0, s = u.length) {
		if (l < s) {
			if (e(c, c) !== 0) return s;
			do {
				let h = (l + s) >>> 1;
				t(u[h], c) < 0 ? (l = h + 1) : (s = h);
			} while (l < s);
		}
		return l;
	}
	function f(u, c, l = 0, s = u.length) {
		if (l < s) {
			if (e(c, c) !== 0) return s;
			do {
				let h = (l + s) >>> 1;
				t(u[h], c) <= 0 ? (l = h + 1) : (s = h);
			} while (l < s);
		}
		return l;
	}
	function o(u, c, l = 0, s = u.length) {
		let h = i(u, c, l, s - 1);
		return h > l && r(u[h - 1], c) > -r(u[h], c) ? h - 1 : h;
	}
	return { left: i, center: o, right: f };
});
/** @line 14 */
(function l(t) {
	let r, e, n;
	function l(t, n, o = 0, f = t.length) {
		if (o < f) {
			if (0 !== r(n, n)) return f;
			do {
				let r = (o + f) >>> 1;
				0 > e(t[r], n) ? (o = r + 1) : (f = r);
			} while (o < f);
		}
		return o;
	}
	return (
		2 !== t.length
			? ((r = o), (e = (r, e) => o(t(r), e)), (n = (r, e) => t(r) - e))
			: ((r = t === o || t === f ? t : i), (e = t), (n = t)),
		{
			left: l,
			center: function (t, r, e = 0, o = t.length) {
				let f = l(t, r, e, o - 1);
				return f > e && n(t[f - 1], r) > -n(t[f], r) ? f - 1 : f;
			},
			right: function (t, n, o = 0, f = t.length) {
				if (o < f) {
					if (0 !== r(n, n)) return f;
					do {
						let r = (o + f) >>> 1;
						0 >= e(t[r], n) ? (o = r + 1) : (f = r);
					} while (o < f);
				}
				return o;
			},
		}
	);
});
/** @line 32 */
(function left(a, x, lo = 0, hi = a.length) {
	if (lo < hi) {
		if (compare1(x, x) !== 0) return hi;
		do {
			const mid = (lo + hi) >>> 1;
			if (compare2(a[mid], x) < 0) lo = mid + 1;
			else hi = mid;
		} while (lo < hi);
	}
	return lo;
});
/** @line 32 */
(function i(u, c, l = 0, s = u.length) {
	if (l < s) {
		if (e(c, c) !== 0) return s;
		do {
			let h = (l + s) >>> 1;
			t(u[h], c) < 0 ? (l = h + 1) : (s = h);
		} while (l < s);
	}
	return l;
});
/** @line 32 */
(function l(t, n, o = 0, f = t.length) {
	if (o < f) {
		if (0 !== r(n, n)) return f;
		do {
			let r = (o + f) >>> 1;
			0 > e(t[r], n) ? (o = r + 1) : (f = r);
		} while (o < f);
	}
	return o;
});
/** @line 44 */
(function right(a, x, lo = 0, hi = a.length) {
	if (lo < hi) {
		if (compare1(x, x) !== 0) return hi;
		do {
			const mid = (lo + hi) >>> 1;
			if (compare2(a[mid], x) <= 0) lo = mid + 1;
			else hi = mid;
		} while (lo < hi);
	}
	return lo;
});
/** @line 44 */
(function f(u, c, l = 0, s = u.length) {
	if (l < s) {
		if (e(c, c) !== 0) return s;
		do {
			let h = (l + s) >>> 1;
			t(u[h], c) <= 0 ? (l = h + 1) : (s = h);
		} while (l < s);
	}
	return l;
});
/** @line 44 */
(function (t, n, o = 0, f = t.length) {
	if (o < f) {
		if (0 !== r(n, n)) return f;
		do {
			let r = (o + f) >>> 1;
			0 >= e(t[r], n) ? (o = r + 1) : (f = r);
		} while (o < f);
	}
	return o;
});
/** @line 56 */
(function center(a, x, lo = 0, hi = a.length) {
	const i = left(a, x, lo, hi - 1);
	return i > lo && delta(a[i - 1], x) > -delta(a[i], x) ? i - 1 : i;
});
/** @line 72 */
(function* numbers(values, valueof) {
	if (valueof === void 0) {
		for (let value of values) {
			if (value != null && (value = +value) >= value) {
				yield value;
			}
		}
	} else {
		let index2 = -1;
		for (let value of values) {
			if ((value = valueof(value, ++index2, values)) != null && (value = +value) >= value) {
				yield value;
			}
		}
	}
});
/** @line 72 */
(function* In(n, e) {
	if (e === void 0) for (let t of n) t != null && (t = +t) >= t && (yield t);
	else {
		let t = -1;
		for (let r of n) (r = e(r, ++t, n)) != null && (r = +r) >= r && (yield r);
	}
});
/** @line 94 */
(function blur(values, r) {
	if (!((r = +r) >= 0)) throw new RangeError("invalid r");
	let length2 = values.length;
	if (!((length2 = Math.floor(length2)) >= 0)) throw new RangeError("invalid length");
	if (!length2 || !r) return values;
	const blur3 = blurf(r);
	const temp = values.slice();
	blur3(values, temp, 0, length2, 1);
	blur3(temp, values, 0, length2, 1);
	blur3(values, temp, 0, length2, 1);
	return values;
});
/** @line 94 */
(function Tn(n, e) {
	if (!((e = +e) >= 0)) throw new RangeError("invalid r");
	let t = n.length;
	if (!((t = Math.floor(t)) >= 0)) throw new RangeError("invalid length");
	if (!t || !e) return n;
	let r = H(e),
		i = n.slice();
	return (r(n, i, 0, t, 1), r(i, n, 0, t, 1), r(n, i, 0, t, 1), n);
});
/** @line 94 */
(function d(t, r) {
	if (!((r *= 1) >= 0)) throw RangeError("invalid r");
	let e = t.length;
	if (!((e = Math.floor(e)) >= 0)) throw RangeError("invalid length");
	if (!e || !r) return t;
	let n = M(r),
		o = t.slice();
	return (n(t, o, 0, e, 1), n(o, t, 0, e, 1), n(t, o, 0, e, 1), t);
});
/** @line 111 */
(function Blur2(blur3) {
	return function (data, rx, ry = rx) {
		if (!((rx = +rx) >= 0)) throw new RangeError("invalid rx");
		if (!((ry = +ry) >= 0)) throw new RangeError("invalid ry");
		let { data: values, width, height } = data;
		if (!((width = Math.floor(width)) >= 0)) throw new RangeError("invalid width");
		if (!((height = Math.floor(height !== void 0 ? height : values.length / width)) >= 0))
			throw new RangeError("invalid height");
		if (!width || !height || (!rx && !ry)) return data;
		const blurx = rx && blur3(rx);
		const blury = ry && blur3(ry);
		const temp = values.slice();
		if (blurx && blury) {
			blurh(blurx, temp, values, width, height);
			blurh(blurx, values, temp, width, height);
			blurh(blurx, temp, values, width, height);
			blurv(blury, values, temp, width, height);
			blurv(blury, temp, values, width, height);
			blurv(blury, values, temp, width, height);
		} else if (blurx) {
			blurh(blurx, values, temp, width, height);
			blurh(blurx, temp, values, width, height);
			blurh(blurx, values, temp, width, height);
		} else if (blury) {
			blurv(blury, values, temp, width, height);
			blurv(blury, temp, values, width, height);
			blurv(blury, values, temp, width, height);
		}
		return data;
	};
});
/** @line 111 */
(function nn(n) {
	return function (e, t, r = t) {
		if (!((t = +t) >= 0)) throw new RangeError("invalid rx");
		if (!((r = +r) >= 0)) throw new RangeError("invalid ry");
		let { data: i, width: f, height: o } = e;
		if (!((f = Math.floor(f)) >= 0)) throw new RangeError("invalid width");
		if (!((o = Math.floor(o !== void 0 ? o : i.length / f)) >= 0))
			throw new RangeError("invalid height");
		if (!f || !o || (!t && !r)) return e;
		let u = t && n(t),
			c = r && n(r),
			l = i.slice();
		return (
			u && c
				? (M(u, l, i, f, o),
					M(u, i, l, f, o),
					M(u, l, i, f, o),
					x(c, i, l, f, o),
					x(c, l, i, f, o),
					x(c, i, l, f, o))
				: u
					? (M(u, i, l, f, o), M(u, l, i, f, o), M(u, i, l, f, o))
					: c && (x(c, i, l, f, o), x(c, l, i, f, o), x(c, i, l, f, o)),
			e
		);
	};
});
/** @line 111 */
(function y(t) {
	return function (r, e, n = e) {
		if (!((e *= 1) >= 0)) throw RangeError("invalid rx");
		if (!((n *= 1) >= 0)) throw RangeError("invalid ry");
		let { data: o, width: f, height: l } = r;
		if (!((f = Math.floor(f)) >= 0)) throw RangeError("invalid width");
		if (!((l = Math.floor(void 0 !== l ? l : o.length / f)) >= 0))
			throw RangeError("invalid height");
		if (!f || !l || (!e && !n)) return r;
		let i = e && t(e),
			u = n && t(n),
			a = o.slice();
		return (
			i && u
				? (v(i, a, o, f, l),
					v(i, o, a, f, l),
					v(i, a, o, f, l),
					g(u, o, a, f, l),
					g(u, a, o, f, l),
					g(u, o, a, f, l))
				: i
					? (v(i, o, a, f, l), v(i, a, o, f, l), v(i, o, a, f, l))
					: u && (g(u, o, a, f, l), g(u, a, o, f, l), g(u, o, a, f, l)),
			r
		);
	};
});
/** @line 112 */
(function (data, rx, ry = rx) {
	if (!((rx = +rx) >= 0)) throw new RangeError("invalid rx");
	if (!((ry = +ry) >= 0)) throw new RangeError("invalid ry");
	let { data: values, width, height } = data;
	if (!((width = Math.floor(width)) >= 0)) throw new RangeError("invalid width");
	if (!((height = Math.floor(height !== void 0 ? height : values.length / width)) >= 0))
		throw new RangeError("invalid height");
	if (!width || !height || (!rx && !ry)) return data;
	const blurx = rx && blur3(rx);
	const blury = ry && blur3(ry);
	const temp = values.slice();
	if (blurx && blury) {
		blurh(blurx, temp, values, width, height);
		blurh(blurx, values, temp, width, height);
		blurh(blurx, temp, values, width, height);
		blurv(blury, values, temp, width, height);
		blurv(blury, temp, values, width, height);
		blurv(blury, values, temp, width, height);
	} else if (blurx) {
		blurh(blurx, values, temp, width, height);
		blurh(blurx, temp, values, width, height);
		blurh(blurx, values, temp, width, height);
	} else if (blury) {
		blurv(blury, values, temp, width, height);
		blurv(blury, temp, values, width, height);
		blurv(blury, values, temp, width, height);
	}
	return data;
});
/** @line 112 */
(function (e, t, r = t) {
	if (!((t = +t) >= 0)) throw new RangeError("invalid rx");
	if (!((r = +r) >= 0)) throw new RangeError("invalid ry");
	let { data: i, width: f, height: o } = e;
	if (!((f = Math.floor(f)) >= 0)) throw new RangeError("invalid width");
	if (!((o = Math.floor(o !== void 0 ? o : i.length / f)) >= 0))
		throw new RangeError("invalid height");
	if (!f || !o || (!t && !r)) return e;
	let u = t && n(t),
		c = r && n(r),
		l = i.slice();
	return (
		u && c
			? (M(u, l, i, f, o),
				M(u, i, l, f, o),
				M(u, l, i, f, o),
				x(c, i, l, f, o),
				x(c, l, i, f, o),
				x(c, i, l, f, o))
			: u
				? (M(u, i, l, f, o), M(u, l, i, f, o), M(u, i, l, f, o))
				: c && (x(c, i, l, f, o), x(c, l, i, f, o), x(c, i, l, f, o)),
		e
	);
});
/** @line 112 */
(function (r, e, n = e) {
	if (!((e *= 1) >= 0)) throw RangeError("invalid rx");
	if (!((n *= 1) >= 0)) throw RangeError("invalid ry");
	let { data: o, width: f, height: l } = r;
	if (!((f = Math.floor(f)) >= 0)) throw RangeError("invalid width");
	if (!((l = Math.floor(void 0 !== l ? l : o.length / f)) >= 0)) throw RangeError("invalid height");
	if (!f || !l || (!e && !n)) return r;
	let i = e && t(e),
		u = n && t(n),
		a = o.slice();
	return (
		i && u
			? (v(i, a, o, f, l),
				v(i, o, a, f, l),
				v(i, a, o, f, l),
				g(u, o, a, f, l),
				g(u, a, o, f, l),
				g(u, o, a, f, l))
			: i
				? (v(i, o, a, f, l), v(i, a, o, f, l), v(i, o, a, f, l))
				: u && (g(u, o, a, f, l), g(u, a, o, f, l), g(u, o, a, f, l)),
		r
	);
});
/** @line 142 */
(function blurh(blur3, T, S, w, h) {
	for (let y = 0, n = w * h; y < n;) {
		blur3(T, S, y, (y += w), 1);
	}
});
/** @line 142 */
(function M(n, e, t, r, i) {
	for (let f = 0, o = r * i; f < o;) n(e, t, f, (f += r), 1);
});
/** @line 148 */
(function blurv(blur3, T, S, w, h) {
	for (let x = 0, n = w * h; x < w; ++x) {
		blur3(T, S, x, x + n, w);
	}
});
/** @line 148 */
(function x(n, e, t, r, i) {
	for (let f = 0, o = r * i; f < r; ++f) n(e, t, f, f + o, r);
});
/** @line 154 */
(function blurfImage(radius) {
	const blur3 = blurf(radius);
	return (T, S, start, stop, step) => {
		((start <<= 2), (stop <<= 2), (step <<= 2));
		blur3(T, S, start + 0, stop + 0, step);
		blur3(T, S, start + 1, stop + 1, step);
		blur3(T, S, start + 2, stop + 2, step);
		blur3(T, S, start + 3, stop + 3, step);
	};
});
/** @line 154 */
(function Vn(n) {
	let e = H(n);
	return (t, r, i, f, o) => {
		((i <<= 2),
			(f <<= 2),
			(o <<= 2),
			e(t, r, i + 0, f + 0, o),
			e(t, r, i + 1, f + 1, o),
			e(t, r, i + 2, f + 2, o),
			e(t, r, i + 3, f + 3, o));
	};
});
/** @line 154 */
(function (t) {
	let r = M(t);
	return (t, e, n, o, f) => {
		(r(t, e, (n <<= 2) + 0, (o <<= 2) + 0, (f <<= 2)),
			r(t, e, n + 1, o + 1, f),
			r(t, e, n + 2, o + 2, f),
			r(t, e, n + 3, o + 3, f));
	};
});
/** @line 156 */
(T, S, start, stop, step) => {
	((start <<= 2), (stop <<= 2), (step <<= 2));
	blur3(T, S, start + 0, stop + 0, step);
	blur3(T, S, start + 1, stop + 1, step);
	blur3(T, S, start + 2, stop + 2, step);
	blur3(T, S, start + 3, stop + 3, step);
};
/** @line 156 */
(t, r, i, f, o) => {
	((i <<= 2),
		(f <<= 2),
		(o <<= 2),
		e(t, r, i + 0, f + 0, o),
		e(t, r, i + 1, f + 1, o),
		e(t, r, i + 2, f + 2, o),
		e(t, r, i + 3, f + 3, o));
};
/** @line 156 */
(t, e, n, o, f) => {
	(r(t, e, (n <<= 2) + 0, (o <<= 2) + 0, (f <<= 2)),
		r(t, e, n + 1, o + 1, f),
		r(t, e, n + 2, o + 2, f),
		r(t, e, n + 3, o + 3, f));
};
/** @line 171 */
(function blurf(radius) {
	const radius0 = Math.floor(radius);
	if (radius0 === radius) return bluri(radius);
	const t = radius - radius0;
	const w = 2 * radius + 1;
	return (T, S, start, stop, step) => {
		if (!((stop -= step) >= start)) return;
		let sum2 = radius0 * S[start];
		const s0 = step * radius0;
		const s1 = s0 + step;
		for (let i = start, j = start + s0; i < j; i += step) {
			sum2 += S[Math.min(stop, i)];
		}
		for (let i = start, j = stop; i <= j; i += step) {
			sum2 += S[Math.min(stop, i + s0)];
			T[i] = (sum2 + t * (S[Math.max(start, i - s1)] + S[Math.min(stop, i + s1)])) / w;
			sum2 -= S[Math.max(start, i - s0)];
		}
	};
});
/** @line 171 */
(function H(n) {
	let e = Math.floor(n);
	if (e === n) return zn(n);
	let t = n - e,
		r = 2 * n + 1;
	return (i, f, o, u, c) => {
		if (!((u -= c) >= o)) return;
		let l = e * f[o],
			s = c * e,
			h = s + c;
		for (let d = o, m = o + s; d < m; d += c) l += f[Math.min(u, d)];
		for (let d = o, m = u; d <= m; d += c)
			((l += f[Math.min(u, d + s)]),
				(i[d] = (l + t * (f[Math.max(o, d - h)] + f[Math.min(u, d + h)])) / r),
				(l -= f[Math.max(o, d - s)]));
	};
});
/** @line 171 */
(function M(t) {
	let r = Math.floor(t);
	if (r === t) {
		var e;
		let r;
		return (
			(r = 2 * (e = t) + 1),
			(t, n, o, f, l) => {
				if (!((f -= l) >= o)) return;
				let i = e * n[o],
					u = l * e;
				for (let t = o, r = o + u; t < r; t += l) i += n[Math.min(f, t)];
				for (let e = o, a = f; e <= a; e += l)
					((i += n[Math.min(f, e + u)]), (t[e] = i / r), (i -= n[Math.max(o, e - u)]));
			}
		);
	}
	let n = t - r,
		o = 2 * t + 1;
	return (t, e, f, l, i) => {
		if (!((l -= i) >= f)) return;
		let u = r * e[f],
			a = i * r,
			c = a + i;
		for (let t = f, r = f + a; t < r; t += i) u += e[Math.min(l, t)];
		for (let r = f, s = l; r <= s; r += i)
			((u += e[Math.min(l, r + a)]),
				(t[r] = (u + n * (e[Math.max(f, r - c)] + e[Math.min(l, r + c)])) / o),
				(u -= e[Math.max(f, r - a)]));
	};
});
/** @line 176 */
(T, S, start, stop, step) => {
	if (!((stop -= step) >= start)) return;
	let sum2 = radius0 * S[start];
	const s0 = step * radius0;
	const s1 = s0 + step;
	for (let i = start, j = start + s0; i < j; i += step) {
		sum2 += S[Math.min(stop, i)];
	}
	for (let i = start, j = stop; i <= j; i += step) {
		sum2 += S[Math.min(stop, i + s0)];
		T[i] = (sum2 + t * (S[Math.max(start, i - s1)] + S[Math.min(stop, i + s1)])) / w;
		sum2 -= S[Math.max(start, i - s0)];
	}
};
/** @line 176 */
(i, f, o, u, c) => {
	if (!((u -= c) >= o)) return;
	let l = e * f[o],
		s = c * e,
		h = s + c;
	for (let d = o, m = o + s; d < m; d += c) l += f[Math.min(u, d)];
	for (let d = o, m = u; d <= m; d += c)
		((l += f[Math.min(u, d + s)]),
			(i[d] = (l + t * (f[Math.max(o, d - h)] + f[Math.min(u, d + h)])) / r),
			(l -= f[Math.max(o, d - s)]));
};
/** @line 193 */
(function bluri(radius) {
	const w = 2 * radius + 1;
	return (T, S, start, stop, step) => {
		if (!((stop -= step) >= start)) return;
		let sum2 = radius * S[start];
		const s = step * radius;
		for (let i = start, j = start + s; i < j; i += step) {
			sum2 += S[Math.min(stop, i)];
		}
		for (let i = start, j = stop; i <= j; i += step) {
			sum2 += S[Math.min(stop, i + s)];
			T[i] = sum2 / w;
			sum2 -= S[Math.max(start, i - s)];
		}
	};
});
/** @line 193 */
(function zn(n) {
	let e = 2 * n + 1;
	return (t, r, i, f, o) => {
		if (!((f -= o) >= i)) return;
		let u = n * r[i],
			c = o * n;
		for (let l = i, s = i + c; l < s; l += o) u += r[Math.min(f, l)];
		for (let l = i, s = f; l <= s; l += o)
			((u += r[Math.min(f, l + c)]), (t[l] = u / e), (u -= r[Math.max(i, l - c)]));
	};
});
/** @line 195 */
(T, S, start, stop, step) => {
	if (!((stop -= step) >= start)) return;
	let sum2 = radius * S[start];
	const s = step * radius;
	for (let i = start, j = start + s; i < j; i += step) {
		sum2 += S[Math.min(stop, i)];
	}
	for (let i = start, j = stop; i <= j; i += step) {
		sum2 += S[Math.min(stop, i + s)];
		T[i] = sum2 / w;
		sum2 -= S[Math.max(start, i - s)];
	}
};
/** @line 195 */
(t, r, i, f, o) => {
	if (!((f -= o) >= i)) return;
	let u = n * r[i],
		c = o * n;
	for (let l = i, s = i + c; l < s; l += o) u += r[Math.min(f, l)];
	for (let l = i, s = f; l <= s; l += o)
		((u += r[Math.min(f, l + c)]), (t[l] = u / e), (u -= r[Math.max(i, l - c)]));
};
/** @line 210 */
(function count(values, valueof) {
	let count2 = 0;
	if (valueof === void 0) {
		for (let value of values) {
			if (value != null && (value = +value) >= value) {
				++count2;
			}
		}
	} else {
		let index2 = -1;
		for (let value of values) {
			if ((value = valueof(value, ++index2, values)) != null && (value = +value) >= value) {
				++count2;
			}
		}
	}
	return count2;
});
/** @line 210 */
(function S(n, e) {
	let t = 0;
	if (e === void 0) for (let r of n) r != null && (r = +r) >= r && ++t;
	else {
		let r = -1;
		for (let i of n) (i = e(i, ++r, n)) != null && (i = +i) >= i && ++t;
	}
	return t;
});
/** @line 210 */
(function b(t, r) {
	let e = 0;
	if (void 0 === r) for (let r of t) null != r && (r *= 1) >= r && ++e;
	else {
		let n = -1;
		for (let o of t) null != (o = r(o, ++n, t)) && (o *= 1) >= o && ++e;
	}
	return e;
});
/** @line 245 */
(function cross(...values) {
	const reduce2 = typeof values[values.length - 1] === "function" && reducer(values.pop());
	values = values.map(arrayify);
	const lengths = values.map(length$1);
	const j = values.length - 1;
	const index2 = new Array(j + 1).fill(0);
	const product = [];
	if (j < 0 || lengths.some(empty)) return product;
	while (true) {
		product.push(index2.map((j2, i2) => values[i2][j2]));
		let i = j;
		while (++index2[i] === lengths[i]) {
			if (i === 0) return reduce2 ? product.map(reduce2) : product;
			index2[i--] = 0;
		}
	}
});
/** @line 245 */
(function Un(...n) {
	let e = typeof n[n.length - 1] == "function" && Sn(n.pop());
	n = n.map(Ln);
	let t = n.map(Fn),
		r = n.length - 1,
		i = new Array(r + 1).fill(0),
		f = [];
	if (r < 0 || t.some(Dn)) return f;
	for (;;) {
		f.push(i.map((u, c) => n[c][u]));
		let o = r;
		for (; ++i[o] === t[o];) {
			if (o === 0) return e ? f.map(e) : f;
			i[o--] = 0;
		}
	}
});
/** @line 245 */
(function E(...t) {
	var r;
	let e = "function" == typeof t[t.length - 1] && ((r = t.pop()), (t) => r(...t)),
		n = (t = t.map(x)).map(w),
		o = t.length - 1,
		f = Array(o + 1).fill(0),
		l = [];
	if (o < 0 || n.some(A)) return l;
	for (;;) {
		l.push(f.map((r, e) => t[e][r]));
		let r = o;
		for (; ++f[r] === n[r];) {
			if (0 === r) return e ? l.map(e) : l;
			f[r--] = 0;
		}
	}
});
/** @line 263 */
(function cumsum(values, valueof) {
	var sum2 = 0,
		index2 = 0;
	return Float64Array.from(
		values,
		valueof === void 0
			? (v) => (sum2 += +v || 0)
			: (v) => (sum2 += +valueof(v, index2++, values) || 0),
	);
});
/** @line 263 */
(function S(t, r) {
	var e = 0,
		n = 0;
	return Float64Array.from(
		t,
		void 0 === r ? (t) => (e += +t || 0) : (o) => (e += +r(o, n++, t) || 0),
	);
});
/** @line 270 */
(function variance(values, valueof) {
	let count2 = 0;
	let delta;
	let mean2 = 0;
	let sum2 = 0;
	if (valueof === void 0) {
		for (let value of values) {
			if (value != null && (value = +value) >= value) {
				delta = value - mean2;
				mean2 += delta / ++count2;
				sum2 += delta * (value - mean2);
			}
		}
	} else {
		let index2 = -1;
		for (let value of values) {
			if ((value = valueof(value, ++index2, values)) != null && (value = +value) >= value) {
				delta = value - mean2;
				mean2 += delta / ++count2;
				sum2 += delta * (value - mean2);
			}
		}
	}
	if (count2 > 1) return sum2 / (count2 - 1);
});
/** @line 270 */
(function en(n, e) {
	let t = 0,
		r,
		i = 0,
		f = 0;
	if (e === void 0)
		for (let o of n)
			o != null && (o = +o) >= o && ((r = o - i), (i += r / ++t), (f += r * (o - i)));
	else {
		let o = -1;
		for (let u of n)
			(u = e(u, ++o, n)) != null &&
				(u = +u) >= u &&
				((r = u - i), (i += r / ++t), (f += r * (u - i)));
	}
	if (t > 1) return f / (t - 1);
});
/** @line 270 */
(function T(t, r) {
	let e,
		n = 0,
		o = 0,
		f = 0;
	if (void 0 === r)
		for (let r of t)
			null != r && (r *= 1) >= r && ((e = r - o), (o += e / ++n), (f += e * (r - o)));
	else {
		let l = -1;
		for (let i of t)
			null != (i = r(i, ++l, t)) &&
				(i *= 1) >= i &&
				((e = i - o), (o += e / ++n), (f += e * (i - o)));
	}
	if (n > 1) return f / (n - 1);
});
/** @line 301 */
(function extent(values, valueof) {
	let min2;
	let max2;
	if (valueof === void 0) {
		for (const value of values) {
			if (value != null) {
				if (min2 === void 0) {
					if (value >= value) min2 = max2 = value;
				} else {
					if (min2 > value) min2 = value;
					if (max2 < value) max2 = value;
				}
			}
		}
	} else {
		let index2 = -1;
		for (let value of values) {
			if ((value = valueof(value, ++index2, values)) != null) {
				if (min2 === void 0) {
					if (value >= value) min2 = max2 = value;
				} else {
					if (min2 > value) min2 = value;
					if (max2 < value) max2 = value;
				}
			}
		}
	}
	return [min2, max2];
});
/** @line 301 */
(function V(n, e) {
	let t, r;
	if (e === void 0)
		for (let i of n)
			i != null && (t === void 0 ? i >= i && (t = r = i) : (t > i && (t = i), r < i && (r = i)));
	else {
		let i = -1;
		for (let f of n)
			(f = e(f, ++i, n)) != null &&
				(t === void 0 ? f >= f && (t = r = f) : (t > f && (t = f), r < f && (r = f)));
	}
	return [t, r];
});
/** @line 301 */
(function F(t, r) {
	let e, n;
	if (void 0 === r)
		for (let r of t)
			null != r && (void 0 === e ? r >= r && (e = n = r) : (e > r && (e = r), n < r && (n = r)));
	else {
		let o = -1;
		for (let f of t)
			null != (f = r(f, ++o, t)) &&
				(void 0 === e ? f >= f && (e = n = f) : (e > f && (e = f), n < f && (n = f)));
	}
	return [e, n];
});
/** @line 337 */
({
	method(x) {
		const p = this._partials;
		let i = 0;
		for (let j = 0; j < this._n && j < 32; j++) {
			const y = p[j],
				hi = x + y,
				lo = Math.abs(x) < Math.abs(y) ? x - (hi - y) : y - (hi - x);
			if (lo) p[i++] = lo;
			x = hi;
		}
		p[i] = x;
		this._n = i + 1;
		return this;
	},
});
/** @line 337 */
({
	method(e) {
		let t = this._partials,
			r = 0;
		for (let i = 0; i < this._n && i < 32; i++) {
			let f = t[i],
				o = e + f,
				u = Math.abs(e) < Math.abs(f) ? e - (o - f) : f - (o - e);
			(u && (t[r++] = u), (e = o));
		}
		return ((t[r] = e), (this._n = r + 1), this);
	},
});
/** @line 351 */
({
	method() {
		const p = this._partials;
		let n = this._n,
			x,
			y,
			lo,
			hi = 0;
		if (n > 0) {
			hi = p[--n];
			while (n > 0) {
				x = hi;
				y = p[--n];
				hi = x + y;
				lo = y - (hi - x);
				if (lo) break;
			}
			if (n > 0 && ((lo < 0 && p[n - 1] < 0) || (lo > 0 && p[n - 1] > 0))) {
				y = lo * 2;
				x = hi + y;
				if (y == x - hi) hi = x;
			}
		}
		return hi;
	},
});
/** @line 351 */
({
	method() {
		let e = this._partials,
			t = this._n,
			r,
			i,
			f,
			o = 0;
		if (t > 0) {
			for (o = e[--t]; t > 0 && ((r = o), (i = e[--t]), (o = r + i), (f = i - (o - r)), !f););
			t > 0 &&
				((f < 0 && e[t - 1] < 0) || (f > 0 && e[t - 1] > 0)) &&
				((i = f * 2), (r = o + i), i == r - o && (o = r));
		}
		return o;
	},
});
/** @line 351 */
({
	method() {
		let t = this._partials,
			r = this._n,
			e,
			n,
			o,
			f = 0;
		if (r > 0) {
			for (f = t[--r]; r > 0 && ((f = (e = f) + (n = t[--r])), !(o = n - (f - e))););
			r > 0 &&
				((o < 0 && t[r - 1] < 0) || (o > 0 && t[r - 1] > 0)) &&
				((e = f + (n = 2 * o)), n == e - f && (f = e));
		}
		return f;
	},
});
/** @line 373 */
(function fsum(values, valueof) {
	const adder = new Adder();
	if (valueof === void 0) {
		for (let value of values) {
			if ((value = +value)) {
				adder.add(value);
			}
		}
	} else {
		let index2 = -1;
		for (let value of values) {
			if ((value = +valueof(value, ++index2, values))) {
				adder.add(value);
			}
		}
	}
	return +adder;
});
/** @line 373 */
(function Bn(n, e) {
	let t = new R();
	if (e === void 0) for (let r of n) (r = +r) && t.add(r);
	else {
		let r = -1;
		for (let i of n) (i = +e(i, ++r, n)) && t.add(i);
	}
	return +t;
});
/** @line 373 */
(function j(t, r) {
	let e = new I();
	if (void 0 === r) for (let r of t) (r *= 1) && e.add(r);
	else {
		let n = -1;
		for (let o of t) (o = +r(o, ++n, t)) && e.add(o);
	}
	return +e;
});
/** @line 392 */
(function fcumsum(values, valueof) {
	const adder = new Adder();
	let index2 = -1;
	return Float64Array.from(
		values,
		valueof === void 0
			? (v) => adder.add(+v || 0)
			: (v) => adder.add(+valueof(v, ++index2, values) || 0),
	);
});
/** @line 392 */
(function Cn(n, e) {
	let t = new R(),
		r = -1;
	return Float64Array.from(
		n,
		e === void 0 ? (i) => t.add(+i || 0) : (i) => t.add(+e(i, ++r, n) || 0),
	);
});
/** @line 392 */
(function k(t, r) {
	let e = new I(),
		n = -1;
	return Float64Array.from(
		t,
		void 0 === r ? (t) => e.add(+t || 0) : (o) => e.add(+r(o, ++n, t) || 0),
	);
});
/** @line 402 */
(class extends Object {
	constructor(entries, key = keyof) {
		super();
		Object.defineProperties(this, {
			_intern: { value: /* @__PURE__ */ new Map() },
			_key: { value: key },
		});
		if (entries != null) for (const [key2, value] of entries) this.set(key2, value);
	}
});
/** @line 402 */
(class extends Object {
	constructor(e, t = on) {
		if (
			(super(),
			Object.defineProperties(this, { _intern: { value: new Map() }, _key: { value: t } }),
			e != null)
		)
			for (let [r, i] of e) this.set(r, i);
	}
});
/** @line 402 */
(class extends Object {
	constructor(t, r = U) {
		if (
			(super(),
			Object.defineProperties(this, { _intern: { value: new Map() }, _key: { value: r } }),
			null != t)
		)
			for (let [r, e] of t) this.set(r, e);
	}
});
/** @line 422 */
(class extends Object {
	constructor(values, key = keyof) {
		super();
		Object.defineProperties(this, {
			_intern: { value: /* @__PURE__ */ new Map() },
			_key: { value: key },
		});
		if (values != null) for (const value of values) this.add(value);
	}
});
/** @line 422 */
(class extends Object {
	constructor(e, t = on) {
		if (
			(super(),
			Object.defineProperties(this, { _intern: { value: new Map() }, _key: { value: t } }),
			e != null)
		)
			for (let r of e) this.add(r);
	}
});
/** @line 422 */
(class extends Object {
	constructor(t, r = U) {
		if (
			(super(),
			Object.defineProperties(this, { _intern: { value: new Map() }, _key: { value: r } }),
			null != t)
		)
			for (let r of t) this.add(r);
	}
});
/** @line 443 */
(function intern_set({ _intern, _key }, value) {
	const key = _key(value);
	if (_intern.has(key)) return _intern.get(key);
	_intern.set(key, value);
	return value;
});
/** @line 443 */
(function rn({ _intern: n, _key: e }, t) {
	let r = e(t);
	return n.has(r) ? n.get(r) : (n.set(r, t), t);
});
/** @line 450 */
(function intern_delete({ _intern, _key }, value) {
	const key = _key(value);
	if (_intern.has(key)) {
		value = _intern.get(key);
		_intern.delete(key);
	}
	return value;
});
/** @line 450 */
(function fn({ _intern: n, _key: e }, t) {
	let r = e(t);
	return (n.has(r) && ((t = n.get(r)), n.delete(r)), t);
});
/** @line 475 */
(function flatten$1(groups2, keys) {
	for (let i = 1, n = keys.length; i < n; ++i) {
		groups2 = groups2.flatMap((g) => g.pop().map(([key, value]) => [...g, key, value]));
	}
	return groups2;
});
/** @line 475 */
(function cn(n, e) {
	for (let t = 1, r = e.length; t < r; ++t)
		n = n.flatMap((i) => i.pop().map(([f, o]) => [...i, f, o]));
	return n;
});
/** @line 511 */
(function nest(values, map2, reduce2, keys) {
	return (function regroup(values2, i) {
		if (i >= keys.length) return reduce2(values2);
		const groups2 = new InternMap();
		const keyof2 = keys[i++];
		let index2 = -1;
		for (const value of values2) {
			const key = keyof2(value, ++index2, values2);
			const group2 = groups2.get(key);
			if (group2) group2.push(value);
			else groups2.set(key, [value]);
		}
		for (const [key, values3] of groups2) {
			groups2.set(key, regroup(values3, i));
		}
		return map2(groups2);
	})(values, 0);
});
/** @line 511 */
(function N(n, e, t, r) {
	return (function i(f, o) {
		if (o >= r.length) return t(f);
		let u = new T(),
			c = r[o++],
			l = -1;
		for (let s of f) {
			let h = c(s, ++l, f),
				d = u.get(h);
			d ? d.push(s) : u.set(h, [s]);
		}
		for (let [s, h] of u) u.set(s, i(h, o));
		return e(u);
	})(n, 0);
});
/** @line 512 */
(function regroup(values2, i) {
	if (i >= keys.length) return reduce2(values2);
	const groups2 = new InternMap();
	const keyof2 = keys[i++];
	let index2 = -1;
	for (const value of values2) {
		const key = keyof2(value, ++index2, values2);
		const group2 = groups2.get(key);
		if (group2) group2.push(value);
		else groups2.set(key, [value]);
	}
	for (const [key, values3] of groups2) {
		groups2.set(key, regroup(values3, i));
	}
	return map2(groups2);
});
/** @line 534 */
(function sort(values, ...F) {
	if (typeof values[Symbol.iterator] !== "function") throw new TypeError("values is not iterable");
	values = Array.from(values);
	let [f] = F;
	if ((f && f.length !== 2) || F.length > 1) {
		const index2 = Uint32Array.from(values, (d, i) => i);
		if (F.length > 1) {
			F = F.map((f2) => values.map(f2));
			index2.sort((i, j) => {
				for (const f2 of F) {
					const c = ascendingDefined(f2[i], f2[j]);
					if (c) return c;
				}
			});
		} else {
			f = values.map(f);
			index2.sort((i, j) => ascendingDefined(f[i], f[j]));
		}
		return permute(values, index2);
	}
	return values.sort(compareDefined(f));
});
/** @line 534 */
(function P(n, ...e) {
	if (typeof n[Symbol.iterator] != "function") throw new TypeError("values is not iterable");
	n = Array.from(n);
	let [t] = e;
	if ((t && t.length !== 2) || e.length > 1) {
		let r = Uint32Array.from(n, (i, f) => f);
		return (
			e.length > 1
				? ((e = e.map((i) => n.map(i))),
					r.sort((i, f) => {
						for (let o of e) {
							let u = A(o[i], o[f]);
							if (u) return u;
						}
					}))
				: ((t = n.map(t)), r.sort((i, f) => A(t[i], t[f]))),
			mn(n, r)
		);
	}
	return n.sort(J(t));
});
/** @line 534 */
(function Y(t, ...r) {
	if ("function" != typeof t[Symbol.iterator]) throw TypeError("values is not iterable");
	t = Array.from(t);
	let [e] = r;
	if ((e && 2 !== e.length) || r.length > 1) {
		let n = Uint32Array.from(t, (t, r) => r);
		return (
			r.length > 1
				? ((r = r.map((r) => t.map(r))),
					n.sort((t, e) => {
						for (let n of r) {
							let r = $(n[t], n[e]);
							if (r) return r;
						}
					}))
				: ((e = t.map(e)), n.sort((t, r) => $(e[t], e[r]))),
			X(t, n)
		);
	}
	return t.sort(Z(e));
});
/** @line 557 */
(function compareDefined(compare = ascending) {
	if (compare === ascending) return ascendingDefined;
	if (typeof compare !== "function") throw new TypeError("compare is not a function");
	return (a, b) => {
		const x = compare(a, b);
		if (x || x === 0) return x;
		return (compare(b, b) === 0) - (compare(a, a) === 0);
	};
});
/** @line 557 */
(function J(n = a) {
	if (n === a) return A;
	if (typeof n != "function") throw new TypeError("compare is not a function");
	return (e, t) => {
		let r = n(e, t);
		return r || r === 0 ? r : (n(t, t) === 0) - (n(e, e) === 0);
	};
});
/** @line 557 */
(function Z(t = o) {
	if (t === o) return $;
	if ("function" != typeof t) throw TypeError("compare is not a function");
	return (r, e) => {
		let n = t(r, e);
		return n || 0 === n ? n : (0 === t(e, e)) - (0 === t(r, r));
	};
});
/** @line 560 */
(a, b) => {
	const x = compare(a, b);
	if (x || x === 0) return x;
	return (compare(b, b) === 0) - (compare(a, a) === 0);
};
/** @line 560 */
(e, t) => {
	let r = n(e, t);
	return r || r === 0 ? r : (n(t, t) === 0) - (n(e, e) === 0);
};
/** @line 560 */
(r, e) => {
	let n = t(r, e);
	return n || 0 === n ? n : (0 === t(e, e)) - (0 === t(r, r));
};
/** @line 567 */
(function ascendingDefined(a, b) {
	return (a == null || !(a >= a)) - (b == null || !(b >= b)) || (a < b ? -1 : a > b ? 1 : 0);
});
/** @line 567 */
(function $(t, r) {
	return (null == t || !(t >= t)) - (null == r || !(r >= r)) || (t < r ? -1 : +(t > r));
});
/** @line 571 */
(function groupSort(values, reduce2, key) {
	return (
		reduce2.length !== 2
			? sort(
					rollup(values, reduce2, key),
					([ak, av], [bk, bv]) => ascending(av, bv) || ascending(ak, bk),
				)
			: sort(group(values, key), ([ak, av], [bk, bv]) => reduce2(av, bv) || ascending(ak, bk))
	).map(([key2]) => key2);
});
/** @line 571 */
(function tt(t, r, e) {
	return (
		2 !== r.length
			? Y(H(t, r, e), ([t, r], [e, n]) => o(r, n) || o(t, e))
			: Y(z(t, e), ([t, e], [n, f]) => r(e, f) || o(t, n))
	).map(([t]) => t);
});
/** @line 590 */
(function tickSpec(start, stop, count2) {
	const step = (stop - start) / Math.max(0, count2),
		power = Math.floor(Math.log10(step)),
		error = step / Math.pow(10, power),
		factor = error >= e10 ? 10 : error >= e5 ? 5 : error >= e2 ? 2 : 1;
	let i1, i2, inc;
	if (power < 0) {
		inc = Math.pow(10, -power) / factor;
		i1 = Math.round(start * inc);
		i2 = Math.round(stop * inc);
		if (i1 / inc < start) ++i1;
		if (i2 / inc > stop) --i2;
		inc = -inc;
	} else {
		inc = Math.pow(10, power) * factor;
		i1 = Math.round(start / inc);
		i2 = Math.round(stop / inc);
		if (i1 * inc < start) ++i1;
		if (i2 * inc > stop) --i2;
	}
	if (i2 < i1 && 0.5 <= count2 && count2 < 2) return tickSpec(start, stop, count2 * 2);
	return [i1, i2, inc];
});
/** @line 590 */
(function F(n, e, t) {
	let r = (e - n) / Math.max(0, t),
		i = Math.floor(Math.log10(r)),
		f = r / Math.pow(10, i),
		o = f >= Wn ? 10 : f >= Xn ? 5 : f >= Yn ? 2 : 1,
		u,
		c,
		l;
	return (
		i < 0
			? ((l = Math.pow(10, -i) / o),
				(u = Math.round(n * l)),
				(c = Math.round(e * l)),
				u / l < n && ++u,
				c / l > e && --c,
				(l = -l))
			: ((l = Math.pow(10, i) * o),
				(u = Math.round(n / l)),
				(c = Math.round(e / l)),
				u * l < n && ++u,
				c * l > e && --c),
		c < u && 0.5 <= t && t < 2 ? F(n, e, t * 2) : [u, c, l]
	);
});
/** @line 590 */
(function tf(t, r, e) {
	let n,
		o,
		f,
		l = (r - t) / Math.max(0, e),
		i = Math.floor(Math.log10(l)),
		u = l / Math.pow(10, i),
		a = u >= te ? 10 : u >= tn ? 5 : u >= to ? 2 : 1;
	return (i < 0
		? ((n = Math.round(t * (f = Math.pow(10, -i) / a))),
			(o = Math.round(r * f)),
			n / f < t && ++n,
			o / f > r && --o,
			(f = -f))
		: ((n = Math.round(t / (f = Math.pow(10, i) * a))),
			(o = Math.round(r / f)),
			n * f < t && ++n,
			o * f > r && --o),
	o < n && 0.5 <= e && e < 2)
		? tf(t, r, 2 * e)
		: [n, o, f];
});
/** @line 614 */
(function ticks(start, stop, count2) {
	((stop = +stop), (start = +start), (count2 = +count2));
	if (!(count2 > 0)) return [];
	if (start === stop) return [start];
	const reverse2 = stop < start,
		[i1, i2, inc] = reverse2 ? tickSpec(stop, start, count2) : tickSpec(start, stop, count2);
	if (!(i2 >= i1)) return [];
	const n = i2 - i1 + 1,
		ticks2 = new Array(n);
	if (reverse2) {
		if (inc < 0) for (let i = 0; i < n; ++i) ticks2[i] = (i2 - i) / -inc;
		else for (let i = 0; i < n; ++i) ticks2[i] = (i2 - i) * inc;
	} else {
		if (inc < 0) for (let i = 0; i < n; ++i) ticks2[i] = (i1 + i) / -inc;
		else for (let i = 0; i < n; ++i) ticks2[i] = (i1 + i) * inc;
	}
	return ticks2;
});
/** @line 614 */
(function an(n, e, t) {
	if (((e = +e), (n = +n), (t = +t), !(t > 0))) return [];
	if (n === e) return [n];
	let r = e < n,
		[i, f, o] = r ? F(e, n, t) : F(n, e, t);
	if (!(f >= i)) return [];
	let u = f - i + 1,
		c = new Array(u);
	if (r)
		if (o < 0) for (let l = 0; l < u; ++l) c[l] = (f - l) / -o;
		else for (let l = 0; l < u; ++l) c[l] = (f - l) * o;
	else if (o < 0) for (let l = 0; l < u; ++l) c[l] = (i + l) / -o;
	else for (let l = 0; l < u; ++l) c[l] = (i + l) * o;
	return c;
});
/** @line 614 */
(function tl(t, r, e) {
	if (((r *= 1), (t *= 1), !((e *= 1) > 0))) return [];
	if (t === r) return [t];
	let n = r < t,
		[o, f, l] = n ? tf(r, t, e) : tf(t, r, e);
	if (!(f >= o)) return [];
	let i = f - o + 1,
		u = Array(i);
	if (n)
		if (l < 0) for (let t = 0; t < i; ++t) u[t] = -((f - t) / l);
		else for (let t = 0; t < i; ++t) u[t] = (f - t) * l;
	else if (l < 0) for (let t = 0; t < i; ++t) u[t] = -((o + t) / l);
	else for (let t = 0; t < i; ++t) u[t] = (o + t) * l;
	return u;
});
/** @line 636 */
(function tickStep(start, stop, count2) {
	((stop = +stop), (start = +start), (count2 = +count2));
	const reverse2 = stop < start,
		inc = reverse2 ? tickIncrement(stop, start, count2) : tickIncrement(start, stop, count2);
	return (reverse2 ? -1 : 1) * (inc < 0 ? 1 / -inc : inc);
});
/** @line 636 */
(function tu(t, r, e) {
	((r *= 1), (t *= 1), (e *= 1));
	let n = r < t,
		o = n ? ti(r, t, e) : ti(t, r, e);
	return (n ? -1 : 1) * (o < 0 ? -(1 / o) : o);
});
/** @line 642 */
(function nice(start, stop, count2) {
	let prestep;
	while (true) {
		const step = tickIncrement(start, stop, count2);
		if (step === prestep || step === 0 || !isFinite(step)) {
			return [start, stop];
		} else if (step > 0) {
			const i = Math.ceil(start / step);
			const j = Math.floor(stop / step);
			start = (i - (i * step > start)) * step;
			stop = (j + (j * step < stop)) * step;
		} else if (step < 0) {
			const s = -step;
			const i = Math.ceil(start * s);
			const j = Math.floor(stop * s);
			start = (i - (i / s > start)) / s;
			stop = (j + (j / s < stop)) / s;
		}
		prestep = step;
	}
});
/** @line 642 */
(function wn(n, e, t) {
	let r;
	for (;;) {
		let i = p(n, e, t);
		if (i === r || i === 0 || !isFinite(i)) return [n, e];
		if (i > 0) {
			let f = Math.ceil(n / i),
				o = Math.floor(e / i);
			((n = (f - (f * i > n)) * i), (e = (o + (o * i < e)) * i));
		} else if (i < 0) {
			let f = -i,
				o = Math.ceil(n * f),
				u = Math.floor(e * f);
			((n = (o - (o / f > n)) / f), (e = (u + (u / f < e)) / f));
		}
		r = i;
	}
});
/** @line 642 */
(function ta(t, r, e) {
	let n;
	for (;;) {
		let o = ti(t, r, e);
		if (o === n || 0 === o || !isFinite(o)) return [t, r];
		if (o > 0) {
			let e = Math.ceil(t / o),
				n = Math.floor(r / o);
			((t = (e - (e * o > t)) * o), (r = (n + (n * o < r)) * o));
		} else if (o < 0) {
			let e = -o,
				n = Math.ceil(t * e),
				f = Math.floor(r * e);
			((t = (n - (n / e > t)) / e), (r = (f + (f / e < r)) / e));
		}
		n = o;
	}
});
/** @line 668 */
(function bin() {
	var value = identity,
		domain = extent,
		threshold = thresholdSturges;
	function histogram(data) {
		if (!Array.isArray(data)) data = Array.from(data);
		var i,
			n = data.length,
			x,
			step,
			values = new Array(n);
		for (i = 0; i < n; ++i) {
			values[i] = value(data[i], i, data);
		}
		var xz = domain(values),
			x0 = xz[0],
			x1 = xz[1],
			tz = threshold(values, x0, x1);
		if (!Array.isArray(tz)) {
			const max2 = x1,
				tn = +tz;
			if (domain === extent) [x0, x1] = nice(x0, x1, tn);
			tz = ticks(x0, x1, tn);
			if (tz[0] <= x0) step = tickIncrement(x0, x1, tn);
			if (tz[tz.length - 1] >= x1) {
				if (max2 >= x1 && domain === extent) {
					const step2 = tickIncrement(x0, x1, tn);
					if (isFinite(step2)) {
						if (step2 > 0) {
							x1 = (Math.floor(x1 / step2) + 1) * step2;
						} else if (step2 < 0) {
							x1 = (Math.ceil(x1 * -step2) + 1) / -step2;
						}
					}
				} else {
					tz.pop();
				}
			}
		}
		var m = tz.length,
			a = 0,
			b = m;
		while (tz[a] <= x0) ++a;
		while (tz[b - 1] > x1) --b;
		if (a || b < m) ((tz = tz.slice(a, b)), (m = b - a));
		var bins = new Array(m + 1),
			bin2;
		for (i = 0; i <= m; ++i) {
			bin2 = bins[i] = [];
			bin2.x0 = i > 0 ? tz[i - 1] : x0;
			bin2.x1 = i < m ? tz[i] : x1;
		}
		if (isFinite(step)) {
			if (step > 0) {
				for (i = 0; i < n; ++i) {
					if ((x = values[i]) != null && x0 <= x && x <= x1) {
						bins[Math.min(m, Math.floor((x - x0) / step))].push(data[i]);
					}
				}
			} else if (step < 0) {
				for (i = 0; i < n; ++i) {
					if ((x = values[i]) != null && x0 <= x && x <= x1) {
						const j = Math.floor((x0 - x) * step);
						bins[Math.min(m, j + (tz[j] <= x))].push(data[i]);
					}
				}
			}
		} else {
			for (i = 0; i < n; ++i) {
				if ((x = values[i]) != null && x0 <= x && x <= x1) {
					bins[bisectRight(tz, x, 0, m)].push(data[i]);
				}
			}
		}
		return bins;
	}
	histogram.value = function (_) {
		return arguments.length
			? ((value = typeof _ === "function" ? _ : constant(_)), histogram)
			: value;
	};
	histogram.domain = function (_) {
		return arguments.length
			? ((domain = typeof _ === "function" ? _ : constant([_[0], _[1]])), histogram)
			: domain;
	};
	histogram.thresholds = function (_) {
		return arguments.length
			? ((threshold = typeof _ === "function" ? _ : constant(Array.isArray(_) ? slice.call(_) : _)),
				histogram)
			: threshold;
	};
	return histogram;
});
/** @line 668 */
(function vn() {
	var n = b,
		e = V,
		t = gn;
	function r(i) {
		Array.isArray(i) || (i = Array.from(i));
		var f,
			o = i.length,
			u,
			c,
			l = new Array(o);
		for (f = 0; f < o; ++f) l[f] = n(i[f], f, i);
		var s = e(l),
			h = s[0],
			d = s[1],
			m = t(l, h, d);
		if (!Array.isArray(m)) {
			let k = d,
				O = +m;
			if (
				(e === V && ([h, d] = wn(h, d, O)),
				(m = an(h, d, O)),
				m[0] <= h && (c = p(h, d, O)),
				m[m.length - 1] >= d)
			)
				if (k >= d && e === V) {
					let y = p(h, d, O);
					isFinite(y) &&
						(y > 0
							? (d = (Math.floor(d / y) + 1) * y)
							: y < 0 && (d = (Math.ceil(d * -y) + 1) / -y));
				} else m.pop();
		}
		for (var w = m.length, E = 0, j = w; m[E] <= h;) ++E;
		for (; m[j - 1] > d;) --j;
		(E || j < w) && ((m = m.slice(E, j)), (w = j - E));
		var I = new Array(w + 1),
			_;
		for (f = 0; f <= w; ++f)
			((_ = I[f] = []), (_.x0 = f > 0 ? m[f - 1] : h), (_.x1 = f < w ? m[f] : d));
		if (isFinite(c)) {
			if (c > 0)
				for (f = 0; f < o; ++f)
					(u = l[f]) != null &&
						h <= u &&
						u <= d &&
						I[Math.min(w, Math.floor((u - h) / c))].push(i[f]);
			else if (c < 0) {
				for (f = 0; f < o; ++f)
					if ((u = l[f]) != null && h <= u && u <= d) {
						let k = Math.floor((h - u) * c);
						I[Math.min(w, k + (m[k] <= u))].push(i[f]);
					}
			}
		} else
			for (f = 0; f < o; ++f) (u = l[f]) != null && h <= u && u <= d && I[v(m, u, 0, w)].push(i[f]);
		return I;
	}
	return (
		(r.value = function (i) {
			return arguments.length ? ((n = typeof i == "function" ? i : B(i)), r) : n;
		}),
		(r.domain = function (i) {
			return arguments.length ? ((e = typeof i == "function" ? i : B([i[0], i[1]])), r) : e;
		}),
		(r.thresholds = function (i) {
			return arguments.length
				? ((t = typeof i == "function" ? i : B(Array.isArray(i) ? Qn.call(i) : i)), r)
				: t;
		}),
		r
	);
});
/** @line 668 */
(function ts() {
	var t = L,
		r = F,
		e = tc;
	function n(n) {
		Array.isArray(n) || (n = Array.from(n));
		var o,
			f,
			l,
			i = n.length,
			u = Array(i);
		for (o = 0; o < i; ++o) u[o] = t(n[o], o, n);
		var a = r(u),
			s = a[0],
			h = a[1],
			d = e(u, s, h);
		if (!Array.isArray(d)) {
			let t = h,
				e = +d;
			if (
				(r === F && ([s, h] = ta(s, h, e)),
				(d = tl(s, h, e))[0] <= s && (l = ti(s, h, e)),
				d[d.length - 1] >= h)
			)
				if (t >= h && r === F) {
					let t = ti(s, h, e);
					isFinite(t) &&
						(t > 0
							? (h = (Math.floor(h / t) + 1) * t)
							: t < 0 && (h = -((Math.ceil(-(h * t)) + 1) / t)));
				} else d.pop();
		}
		for (var p = d.length, m = 0, y = p; d[m] <= s;) ++m;
		for (; d[y - 1] > h;) --y;
		(m || y < p) && ((d = d.slice(m, y)), (p = y - m));
		var v,
			g = Array(p + 1);
		for (o = 0; o <= p; ++o)
			(((v = g[o] = []).x0 = o > 0 ? d[o - 1] : s), (v.x1 = o < p ? d[o] : h));
		if (isFinite(l)) {
			if (l > 0)
				for (o = 0; o < i; ++o)
					null != (f = u[o]) &&
						s <= f &&
						f <= h &&
						g[Math.min(p, Math.floor((f - s) / l))].push(n[o]);
			else if (l < 0) {
				for (o = 0; o < i; ++o)
					if (null != (f = u[o]) && s <= f && f <= h) {
						let t = Math.floor((s - f) * l);
						g[Math.min(p, t + (d[t] <= f))].push(n[o]);
					}
			}
		} else
			for (o = 0; o < i; ++o) null != (f = u[o]) && s <= f && f <= h && g[c(d, f, 0, p)].push(n[o]);
		return g;
	}
	return (
		(n.value = function (r) {
			return arguments.length ? ((t = "function" == typeof r ? r : () => r), n) : t;
		}),
		(n.domain = function (t) {
			var e;
			return arguments.length
				? ((r = "function" == typeof t ? t : ((e = [t[0], t[1]]), () => e)), n)
				: r;
		}),
		(n.thresholds = function (t) {
			var r;
			return arguments.length
				? ((e = "function" == typeof t ? t : ((r = Array.isArray(t) ? tr.call(t) : t), () => r)), n)
				: e;
		}),
		n
	);
});
/** @line 673 */
(function histogram(data) {
	if (!Array.isArray(data)) data = Array.from(data);
	var i,
		n = data.length,
		x,
		step,
		values = new Array(n);
	for (i = 0; i < n; ++i) {
		values[i] = value(data[i], i, data);
	}
	var xz = domain(values),
		x0 = xz[0],
		x1 = xz[1],
		tz = threshold(values, x0, x1);
	if (!Array.isArray(tz)) {
		const max2 = x1,
			tn = +tz;
		if (domain === extent) [x0, x1] = nice(x0, x1, tn);
		tz = ticks(x0, x1, tn);
		if (tz[0] <= x0) step = tickIncrement(x0, x1, tn);
		if (tz[tz.length - 1] >= x1) {
			if (max2 >= x1 && domain === extent) {
				const step2 = tickIncrement(x0, x1, tn);
				if (isFinite(step2)) {
					if (step2 > 0) {
						x1 = (Math.floor(x1 / step2) + 1) * step2;
					} else if (step2 < 0) {
						x1 = (Math.ceil(x1 * -step2) + 1) / -step2;
					}
				}
			} else {
				tz.pop();
			}
		}
	}
	var m = tz.length,
		a = 0,
		b = m;
	while (tz[a] <= x0) ++a;
	while (tz[b - 1] > x1) --b;
	if (a || b < m) ((tz = tz.slice(a, b)), (m = b - a));
	var bins = new Array(m + 1),
		bin2;
	for (i = 0; i <= m; ++i) {
		bin2 = bins[i] = [];
		bin2.x0 = i > 0 ? tz[i - 1] : x0;
		bin2.x1 = i < m ? tz[i] : x1;
	}
	if (isFinite(step)) {
		if (step > 0) {
			for (i = 0; i < n; ++i) {
				if ((x = values[i]) != null && x0 <= x && x <= x1) {
					bins[Math.min(m, Math.floor((x - x0) / step))].push(data[i]);
				}
			}
		} else if (step < 0) {
			for (i = 0; i < n; ++i) {
				if ((x = values[i]) != null && x0 <= x && x <= x1) {
					const j = Math.floor((x0 - x) * step);
					bins[Math.min(m, j + (tz[j] <= x))].push(data[i]);
				}
			}
		}
	} else {
		for (i = 0; i < n; ++i) {
			if ((x = values[i]) != null && x0 <= x && x <= x1) {
				bins[bisectRight(tz, x, 0, m)].push(data[i]);
			}
		}
	}
	return bins;
});
/** @line 673 */
(function r(i) {
	Array.isArray(i) || (i = Array.from(i));
	var f,
		o = i.length,
		u,
		c,
		l = new Array(o);
	for (f = 0; f < o; ++f) l[f] = n(i[f], f, i);
	var s = e(l),
		h = s[0],
		d = s[1],
		m = t(l, h, d);
	if (!Array.isArray(m)) {
		let k = d,
			O = +m;
		if (
			(e === V && ([h, d] = wn(h, d, O)),
			(m = an(h, d, O)),
			m[0] <= h && (c = p(h, d, O)),
			m[m.length - 1] >= d)
		)
			if (k >= d && e === V) {
				let y = p(h, d, O);
				isFinite(y) &&
					(y > 0 ? (d = (Math.floor(d / y) + 1) * y) : y < 0 && (d = (Math.ceil(d * -y) + 1) / -y));
			} else m.pop();
	}
	for (var w = m.length, E = 0, j = w; m[E] <= h;) ++E;
	for (; m[j - 1] > d;) --j;
	(E || j < w) && ((m = m.slice(E, j)), (w = j - E));
	var I = new Array(w + 1),
		_;
	for (f = 0; f <= w; ++f)
		((_ = I[f] = []), (_.x0 = f > 0 ? m[f - 1] : h), (_.x1 = f < w ? m[f] : d));
	if (isFinite(c)) {
		if (c > 0)
			for (f = 0; f < o; ++f)
				(u = l[f]) != null &&
					h <= u &&
					u <= d &&
					I[Math.min(w, Math.floor((u - h) / c))].push(i[f]);
		else if (c < 0) {
			for (f = 0; f < o; ++f)
				if ((u = l[f]) != null && h <= u && u <= d) {
					let k = Math.floor((h - u) * c);
					I[Math.min(w, k + (m[k] <= u))].push(i[f]);
				}
		}
	} else
		for (f = 0; f < o; ++f) (u = l[f]) != null && h <= u && u <= d && I[v(m, u, 0, w)].push(i[f]);
	return I;
});
/** @line 673 */
(function n(n) {
	Array.isArray(n) || (n = Array.from(n));
	var o,
		f,
		l,
		i = n.length,
		u = Array(i);
	for (o = 0; o < i; ++o) u[o] = t(n[o], o, n);
	var a = r(u),
		s = a[0],
		h = a[1],
		d = e(u, s, h);
	if (!Array.isArray(d)) {
		let t = h,
			e = +d;
		if (
			(r === F && ([s, h] = ta(s, h, e)),
			(d = tl(s, h, e))[0] <= s && (l = ti(s, h, e)),
			d[d.length - 1] >= h)
		)
			if (t >= h && r === F) {
				let t = ti(s, h, e);
				isFinite(t) &&
					(t > 0
						? (h = (Math.floor(h / t) + 1) * t)
						: t < 0 && (h = -((Math.ceil(-(h * t)) + 1) / t)));
			} else d.pop();
	}
	for (var p = d.length, m = 0, y = p; d[m] <= s;) ++m;
	for (; d[y - 1] > h;) --y;
	(m || y < p) && ((d = d.slice(m, y)), (p = y - m));
	var v,
		g = Array(p + 1);
	for (o = 0; o <= p; ++o) (((v = g[o] = []).x0 = o > 0 ? d[o - 1] : s), (v.x1 = o < p ? d[o] : h));
	if (isFinite(l)) {
		if (l > 0)
			for (o = 0; o < i; ++o)
				null != (f = u[o]) &&
					s <= f &&
					f <= h &&
					g[Math.min(p, Math.floor((f - s) / l))].push(n[o]);
		else if (l < 0) {
			for (o = 0; o < i; ++o)
				if (null != (f = u[o]) && s <= f && f <= h) {
					let t = Math.floor((s - f) * l);
					g[Math.min(p, t + (d[t] <= f))].push(n[o]);
				}
		}
	} else
		for (o = 0; o < i; ++o) null != (f = u[o]) && s <= f && f <= h && g[c(d, f, 0, p)].push(n[o]);
	return g;
});
/** @line 774 */
(function (_) {
	return arguments.length
		? ((domain = typeof _ === "function" ? _ : constant([_[0], _[1]])), histogram)
		: domain;
});
/** @line 774 */
(function (i) {
	return arguments.length ? ((e = typeof i == "function" ? i : B([i[0], i[1]])), r) : e;
});
/** @line 774 */
(function (t) {
	var e;
	return arguments.length
		? ((r = "function" == typeof t ? t : ((e = [t[0], t[1]]), () => e)), n)
		: r;
});
/** @line 778 */
(function (_) {
	return arguments.length
		? ((threshold = typeof _ === "function" ? _ : constant(Array.isArray(_) ? slice.call(_) : _)),
			histogram)
		: threshold;
});
/** @line 778 */
(function (i) {
	return arguments.length
		? ((t = typeof i == "function" ? i : B(Array.isArray(i) ? Qn.call(i) : i)), r)
		: t;
});
/** @line 778 */
(function (t) {
	var r;
	return arguments.length
		? ((e = "function" == typeof t ? t : ((r = Array.isArray(t) ? tr.call(t) : t), () => r)), n)
		: e;
});
/** @line 785 */
(function max(values, valueof) {
	let max2;
	if (valueof === void 0) {
		for (const value of values) {
			if (value != null && (max2 < value || (max2 === void 0 && value >= value))) {
				max2 = value;
			}
		}
	} else {
		let index2 = -1;
		for (let value of values) {
			if (
				(value = valueof(value, ++index2, values)) != null &&
				(max2 < value || (max2 === void 0 && value >= value))
			) {
				max2 = value;
			}
		}
	}
	return max2;
});
/** @line 785 */
(function $(n, e) {
	let t;
	if (e === void 0) for (let r of n) r != null && (t < r || (t === void 0 && r >= r)) && (t = r);
	else {
		let r = -1;
		for (let i of n) (i = e(i, ++r, n)) != null && (t < i || (t === void 0 && i >= i)) && (t = i);
	}
	return t;
});
/** @line 785 */
(function th(t, r) {
	let e;
	if (void 0 === r) for (let r of t) null != r && (e < r || (void 0 === e && r >= r)) && (e = r);
	else {
		let n = -1;
		for (let o of t) null != (o = r(o, ++n, t)) && (e < o || (void 0 === e && o >= o)) && (e = o);
	}
	return e;
});
/** @line 806 */
(function maxIndex(values, valueof) {
	let max2;
	let maxIndex2 = -1;
	let index2 = -1;
	if (valueof === void 0) {
		for (const value of values) {
			++index2;
			if (value != null && (max2 < value || (max2 === void 0 && value >= value))) {
				((max2 = value), (maxIndex2 = index2));
			}
		}
	} else {
		for (let value of values) {
			if (
				(value = valueof(value, ++index2, values)) != null &&
				(max2 < value || (max2 === void 0 && value >= value))
			) {
				((max2 = value), (maxIndex2 = index2));
			}
		}
	}
	return maxIndex2;
});
/** @line 806 */
(function K(n, e) {
	let t,
		r = -1,
		i = -1;
	if (e === void 0)
		for (let f of n) (++i, f != null && (t < f || (t === void 0 && f >= f)) && ((t = f), (r = i)));
	else
		for (let f of n)
			(f = e(f, ++i, n)) != null && (t < f || (t === void 0 && f >= f)) && ((t = f), (r = i));
	return r;
});
/** @line 806 */
(function td(t, r) {
	let e,
		n = -1,
		o = -1;
	if (void 0 === r)
		for (let r of t) (++o, null != r && (e < r || (void 0 === e && r >= r)) && ((e = r), (n = o)));
	else
		for (let f of t)
			null != (f = r(f, ++o, t)) && (e < f || (void 0 === e && f >= f)) && ((e = f), (n = o));
	return n;
});
/** @line 829 */
(function min(values, valueof) {
	let min2;
	if (valueof === void 0) {
		for (const value of values) {
			if (value != null && (min2 > value || (min2 === void 0 && value >= value))) {
				min2 = value;
			}
		}
	} else {
		let index2 = -1;
		for (let value of values) {
			if (
				(value = valueof(value, ++index2, values)) != null &&
				(min2 > value || (min2 === void 0 && value >= value))
			) {
				min2 = value;
			}
		}
	}
	return min2;
});
/** @line 829 */
(function D(n, e) {
	let t;
	if (e === void 0) for (let r of n) r != null && (t > r || (t === void 0 && r >= r)) && (t = r);
	else {
		let r = -1;
		for (let i of n) (i = e(i, ++r, n)) != null && (t > i || (t === void 0 && i >= i)) && (t = i);
	}
	return t;
});
/** @line 829 */
(function tp(t, r) {
	let e;
	if (void 0 === r) for (let r of t) null != r && (e > r || (void 0 === e && r >= r)) && (e = r);
	else {
		let n = -1;
		for (let o of t) null != (o = r(o, ++n, t)) && (e > o || (void 0 === e && o >= o)) && (e = o);
	}
	return e;
});
/** @line 850 */
(function minIndex(values, valueof) {
	let min2;
	let minIndex2 = -1;
	let index2 = -1;
	if (valueof === void 0) {
		for (const value of values) {
			++index2;
			if (value != null && (min2 > value || (min2 === void 0 && value >= value))) {
				((min2 = value), (minIndex2 = index2));
			}
		}
	} else {
		for (let value of values) {
			if (
				(value = valueof(value, ++index2, values)) != null &&
				(min2 > value || (min2 === void 0 && value >= value))
			) {
				((min2 = value), (minIndex2 = index2));
			}
		}
	}
	return minIndex2;
});
/** @line 850 */
(function Q(n, e) {
	let t,
		r = -1,
		i = -1;
	if (e === void 0)
		for (let f of n) (++i, f != null && (t > f || (t === void 0 && f >= f)) && ((t = f), (r = i)));
	else
		for (let f of n)
			(f = e(f, ++i, n)) != null && (t > f || (t === void 0 && f >= f)) && ((t = f), (r = i));
	return r;
});
/** @line 850 */
(function tm(t, r) {
	let e,
		n = -1,
		o = -1;
	if (void 0 === r)
		for (let r of t) (++o, null != r && (e > r || (void 0 === e && r >= r)) && ((e = r), (n = o)));
	else
		for (let f of t)
			null != (f = r(f, ++o, t)) && (e > f || (void 0 === e && f >= f)) && ((e = f), (n = o));
	return n;
});
/** @line 875 */
(function quickselect(array2, k, left = 0, right = Infinity, compare) {
	k = Math.floor(k);
	left = Math.floor(Math.max(0, left));
	right = Math.floor(Math.min(array2.length - 1, right));
	if (!(left <= k && k <= right)) return array2;
	compare = compare === void 0 ? ascendingDefined : compareDefined(compare);
	while (right > left) {
		if (right - left > 600) {
			const n = right - left + 1;
			const m = k - left + 1;
			const z = Math.log(n);
			const s = 0.5 * Math.exp((2 * z) / 3);
			const sd = 0.5 * Math.sqrt((z * s * (n - s)) / n) * (m - n / 2 < 0 ? -1 : 1);
			const newLeft = Math.max(left, Math.floor(k - (m * s) / n + sd));
			const newRight = Math.min(right, Math.floor(k + ((n - m) * s) / n + sd));
			quickselect(array2, k, newLeft, newRight, compare);
		}
		const t = array2[k];
		let i = left;
		let j = right;
		swap(array2, left, k);
		if (compare(array2[right], t) > 0) swap(array2, left, right);
		while (i < j) {
			(swap(array2, i, j), ++i, --j);
			while (compare(array2[i], t) < 0) ++i;
			while (compare(array2[j], t) > 0) --j;
		}
		if (compare(array2[left], t) === 0) swap(array2, left, j);
		else (++j, swap(array2, j, right));
		if (j <= k) left = j + 1;
		if (k <= j) right = j - 1;
	}
	return array2;
});
/** @line 875 */
(function U(n, e, t = 0, r = 1 / 0, i) {
	if (
		((e = Math.floor(e)),
		(t = Math.floor(Math.max(0, t))),
		(r = Math.floor(Math.min(n.length - 1, r))),
		!(t <= e && e <= r))
	)
		return n;
	for (i = i === void 0 ? A : J(i); r > t;) {
		if (r - t > 600) {
			let c = r - t + 1,
				l = e - t + 1,
				s = Math.log(c),
				h = 0.5 * Math.exp((2 * s) / 3),
				d = 0.5 * Math.sqrt((s * h * (c - h)) / c) * (l - c / 2 < 0 ? -1 : 1),
				m = Math.max(t, Math.floor(e - (l * h) / c + d)),
				w = Math.min(r, Math.floor(e + ((c - l) * h) / c + d));
			U(n, e, m, w, i);
		}
		let f = n[e],
			o = t,
			u = r;
		for (q(n, t, e), i(n[r], f) > 0 && q(n, t, r); o < u;) {
			for (q(n, o, u), ++o, --u; i(n[o], f) < 0;) ++o;
			for (; i(n[u], f) > 0;) --u;
		}
		(i(n[t], f) === 0 ? q(n, t, u) : (++u, q(n, u, r)),
			u <= e && (t = u + 1),
			e <= u && (r = u - 1));
	}
	return n;
});
/** @line 875 */
(function ty(t, r, e = 0, n = 1 / 0, o) {
	if (
		((r = Math.floor(r)),
		(e = Math.floor(Math.max(0, e))),
		(n = Math.floor(Math.min(t.length - 1, n))),
		!(e <= r && r <= n))
	)
		return t;
	for (o = void 0 === o ? $ : Z(o); n > e;) {
		if (n - e > 600) {
			let f = n - e + 1,
				l = r - e + 1,
				i = Math.log(f),
				u = 0.5 * Math.exp((2 * i) / 3),
				a = 0.5 * Math.sqrt((i * u * (f - u)) / f) * (l - f / 2 < 0 ? -1 : 1),
				c = Math.max(e, Math.floor(r - (l * u) / f + a)),
				s = Math.min(n, Math.floor(r + ((f - l) * u) / f + a));
			ty(t, r, c, s, o);
		}
		let f = t[r],
			l = e,
			i = n;
		for (tv(t, e, r), o(t[n], f) > 0 && tv(t, e, n); l < i;) {
			for (tv(t, l, i), ++l, --i; 0 > o(t[l], f);) ++l;
			for (; o(t[i], f) > 0;) --i;
		}
		(0 === o(t[e], f) ? tv(t, e, i) : tv(t, ++i, n), i <= r && (e = i + 1), r <= i && (n = i - 1));
	}
	return t;
});
/** @line 925 */
(function greatest(values, compare = ascending) {
	let max2;
	let defined = false;
	if (compare.length === 1) {
		let maxValue;
		for (const element of values) {
			const value = compare(element);
			if (defined ? ascending(value, maxValue) > 0 : ascending(value, value) === 0) {
				max2 = element;
				maxValue = value;
				defined = true;
			}
		}
	} else {
		for (const value of values) {
			if (defined ? compare(value, max2) > 0 : compare(value, value) === 0) {
				max2 = value;
				defined = true;
			}
		}
	}
	return max2;
});
/** @line 925 */
(function yn(n, e = a) {
	let t,
		r = !1;
	if (e.length === 1) {
		let i;
		for (let f of n) {
			let o = e(f);
			(r ? a(o, i) > 0 : a(o, o) === 0) && ((t = f), (i = o), (r = !0));
		}
	} else for (let i of n) (r ? e(i, t) > 0 : e(i, i) === 0) && ((t = i), (r = !0));
	return t;
});
/** @line 925 */
(function tg(t, r = o) {
	let e,
		n = !1;
	if (1 === r.length) {
		let f;
		for (let l of t) {
			let t = r(l);
			(n ? o(t, f) > 0 : 0 === o(t, t)) && ((e = l), (f = t), (n = !0));
		}
	} else for (let o of t) (n ? r(o, e) > 0 : 0 === r(o, o)) && ((e = o), (n = !0));
	return e;
});
/** @line 953 */
(function quantile(values, p, valueof) {
	values = Float64Array.from(numbers(values, valueof));
	if (!(n = values.length) || isNaN((p = +p))) return;
	if (p <= 0 || n < 2) return min(values);
	if (p >= 1) return max(values);
	var n,
		i = (n - 1) * p,
		i0 = Math.floor(i),
		value0 = max(quickselect(values, i0).subarray(0, i0 + 1)),
		value1 = min(values.subarray(i0 + 1));
	return value0 + (value1 - value0) * (i - i0);
});
/** @line 953 */
(function L(n, e, t) {
	if (((n = Float64Array.from(In(n, t))), !(!(r = n.length) || isNaN((e = +e))))) {
		if (e <= 0 || r < 2) return D(n);
		if (e >= 1) return $(n);
		var r,
			i = (r - 1) * e,
			f = Math.floor(i),
			o = $(U(n, f).subarray(0, f + 1)),
			u = D(n.subarray(f + 1));
		return o + (u - o) * (i - f);
	}
});
/** @line 953 */
(function tM(t, r, e) {
	if (!(
		!(n = (t = Float64Array.from(
			(function* (t, r) {
				if (void 0 === r) for (let r of t) null != r && (r *= 1) >= r && (yield r);
				else {
					let e = -1;
					for (let n of t) null != (n = r(n, ++e, t)) && (n *= 1) >= n && (yield n);
				}
			})(t, e),
		)).length) || isNaN((r *= 1))
	)) {
		if (r <= 0 || n < 2) return tp(t);
		if (r >= 1) return th(t);
		var n,
			o = (n - 1) * r,
			f = Math.floor(o),
			l = th(ty(t, f).subarray(0, f + 1));
		return l + (tp(t.subarray(f + 1)) - l) * (o - f);
	}
});
/** @line 966 */
(function quantileSorted(values, p, valueof = number) {
	if (!(n = values.length) || isNaN((p = +p))) return;
	if (p <= 0 || n < 2) return +valueof(values[0], 0, values);
	if (p >= 1) return +valueof(values[n - 1], n - 1, values);
	var n,
		i = (n - 1) * p,
		i0 = Math.floor(i),
		value0 = +valueof(values[i0], i0, values),
		value1 = +valueof(values[i0 + 1], i0 + 1, values);
	return value0 + (value1 - value0) * (i - i0);
});
/** @line 966 */
(function ne(n, e, t = z) {
	if (!(!(r = n.length) || isNaN((e = +e)))) {
		if (e <= 0 || r < 2) return +t(n[0], 0, n);
		if (e >= 1) return +t(n[r - 1], r - 1, n);
		var r,
			i = (r - 1) * e,
			f = Math.floor(i),
			o = +t(n[f], f, n),
			u = +t(n[f + 1], f + 1, n);
		return o + (u - o) * (i - f);
	}
});
/** @line 978 */
(function quantileIndex(values, p, valueof = number) {
	if (isNaN((p = +p))) return;
	numbers2 = Float64Array.from(values, (_, i2) => number(valueof(values[i2], i2, values)));
	if (p <= 0) return minIndex(numbers2);
	if (p >= 1) return maxIndex(numbers2);
	var numbers2,
		index2 = Uint32Array.from(values, (_, i2) => i2),
		j = numbers2.length - 1,
		i = Math.floor(j * p);
	quickselect(index2, i, 0, j, (i2, j2) => ascendingDefined(numbers2[i2], numbers2[j2]));
	i = greatest(index2.subarray(0, i + 1), (i2) => numbers2[i2]);
	return i >= 0 ? i : -1;
});
/** @line 978 */
(function Mn(n, e, t = z) {
	if (!isNaN((e = +e))) {
		if (((r = Float64Array.from(n, (u, c) => z(t(n[c], c, n)))), e <= 0)) return Q(r);
		if (e >= 1) return K(r);
		var r,
			i = Uint32Array.from(n, (u, c) => c),
			f = r.length - 1,
			o = Math.floor(f * e);
		return (
			U(i, o, 0, f, (u, c) => A(r[u], r[c])),
			(o = yn(i.subarray(0, o + 1), (u) => r[u])),
			o >= 0 ? o : -1
		);
	}
});
/** @line 978 */
(function tw(t, r, e = u) {
	if (!isNaN((r *= 1))) {
		if (((n = Float64Array.from(t, (r, n) => u(e(t[n], n, t)))), r <= 0)) return tm(n);
		if (r >= 1) return td(n);
		var n,
			o = Uint32Array.from(t, (t, r) => r),
			f = n.length - 1,
			l = Math.floor(f * r);
		return (
			ty(o, l, 0, f, (t, r) => $(n[t], n[r])),
			(l = tg(o.subarray(0, l + 1), (t) => n[t])) >= 0 ? l : -1
		);
	}
});
/** @line 992 */
(function thresholdFreedmanDiaconis(values, min2, max2) {
	const c = count(values),
		d = quantile(values, 0.75) - quantile(values, 0.25);
	return c && d ? Math.ceil((max2 - min2) / (2 * d * Math.pow(c, -1 / 3))) : 1;
});
/** @line 997 */
(function thresholdScott(values, min2, max2) {
	const c = count(values),
		d = deviation(values);
	return c && d ? Math.ceil(((max2 - min2) * Math.cbrt(c)) / (3.49 * d)) : 1;
});
/** @line 1002 */
(function mean(values, valueof) {
	let count2 = 0;
	let sum2 = 0;
	if (valueof === void 0) {
		for (let value of values) {
			if (value != null && (value = +value) >= value) {
				(++count2, (sum2 += value));
			}
		}
	} else {
		let index2 = -1;
		for (let value of values) {
			if ((value = valueof(value, ++index2, values)) != null && (value = +value) >= value) {
				(++count2, (sum2 += value));
			}
		}
	}
	if (count2) return sum2 / count2;
});
/** @line 1002 */
(function re(n, e) {
	let t = 0,
		r = 0;
	if (e === void 0) for (let i of n) i != null && (i = +i) >= i && (++t, (r += i));
	else {
		let i = -1;
		for (let f of n) (f = e(f, ++i, n)) != null && (f = +f) >= f && (++t, (r += f));
	}
	if (t) return r / t;
});
/** @line 1002 */
(function tE(t, r) {
	let e = 0,
		n = 0;
	if (void 0 === r) for (let r of t) null != r && (r *= 1) >= r && (++e, (n += r));
	else {
		let o = -1;
		for (let f of t) null != (f = r(f, ++o, t)) && (f *= 1) >= f && (++e, (n += f));
	}
	if (e) return n / e;
});
/** @line 1040 */
(function mode(values, valueof) {
	const counts = new InternMap();
	if (valueof === void 0) {
		for (let value of values) {
			if (value != null && value >= value) {
				counts.set(value, (counts.get(value) || 0) + 1);
			}
		}
	} else {
		let index2 = -1;
		for (let value of values) {
			if ((value = valueof(value, ++index2, values)) != null && value >= value) {
				counts.set(value, (counts.get(value) || 0) + 1);
			}
		}
	}
	let modeValue;
	let modeCount = 0;
	for (const [value, count2] of counts) {
		if (count2 > modeCount) {
			modeCount = count2;
			modeValue = value;
		}
	}
	return modeValue;
});
/** @line 1040 */
(function le(n, e) {
	let t = new T();
	if (e === void 0) for (let f of n) f != null && f >= f && t.set(f, (t.get(f) || 0) + 1);
	else {
		let f = -1;
		for (let o of n) (o = e(o, ++f, n)) != null && o >= o && t.set(o, (t.get(o) || 0) + 1);
	}
	let r,
		i = 0;
	for (let [f, o] of t) o > i && ((i = o), (r = f));
	return r;
});
/** @line 1040 */
(function tF(t, r) {
	let e,
		n = new q();
	if (void 0 === r) for (let r of t) null != r && r >= r && n.set(r, (n.get(r) || 0) + 1);
	else {
		let e = -1;
		for (let o of t) null != (o = r(o, ++e, t)) && o >= o && n.set(o, (n.get(o) || 0) + 1);
	}
	let o = 0;
	for (let [t, r] of n) r > o && ((o = r), (e = t));
	return e;
});
/** @line 1067 */
(function pairs(values, pairof = pair) {
	const pairs2 = [];
	let previous;
	let first = false;
	for (const value of values) {
		if (first) pairs2.push(pairof(previous, value));
		previous = value;
		first = true;
	}
	return pairs2;
});
/** @line 1067 */
(function ce(n, e = he) {
	let t = [],
		r,
		i = !1;
	for (let f of n) (i && t.push(e(r, f)), (r = f), (i = !0));
	return t;
});
/** @line 1067 */
(function tI(t, r = tj) {
	let e,
		n = [],
		o = !1;
	for (let f of t) (o && n.push(r(e, f)), (e = f), (o = !0));
	return n;
});
/** @line 1083 */
(function range(start, stop, step) {
	((start = +start),
		(stop = +stop),
		(step = (n = arguments.length) < 2 ? ((stop = start), (start = 0), 1) : n < 3 ? 1 : +step));
	var i = -1,
		n = Math.max(0, Math.ceil((stop - start) / step)) | 0,
		range2 = new Array(n);
	while (++i < n) {
		range2[i] = start + i * step;
	}
	return range2;
});
/** @line 1083 */
(function de(n, e, t) {
	((n = +n), (e = +e), (t = (i = arguments.length) < 2 ? ((e = n), (n = 0), 1) : i < 3 ? 1 : +t));
	for (var r = -1, i = Math.max(0, Math.ceil((e - n) / t)) | 0, f = new Array(i); ++r < i;)
		f[r] = n + r * t;
	return f;
});
/** @line 1083 */
(function tk(t, r, e) {
	((t *= 1), (r *= 1), (e = (o = arguments.length) < 2 ? ((r = t), (t = 0), 1) : o < 3 ? 1 : +e));
	for (var n = -1, o = 0 | Math.max(0, Math.ceil((r - t) / e)), f = Array(o); ++n < o;)
		f[n] = t + n * e;
	return f;
});
/** @line 1097 */
(function rank(values, valueof = ascending) {
	if (typeof values[Symbol.iterator] !== "function") throw new TypeError("values is not iterable");
	let V = Array.from(values);
	const R = new Float64Array(V.length);
	if (valueof.length !== 2) ((V = V.map(valueof)), (valueof = ascending));
	const compareIndex = (i, j) => valueof(V[i], V[j]);
	let k, r;
	values = Uint32Array.from(V, (_, i) => i);
	values.sort(
		valueof === ascending ? (i, j) => ascendingDefined(V[i], V[j]) : compareDefined(compareIndex),
	);
	values.forEach((j, i) => {
		const c = compareIndex(j, k === void 0 ? j : k);
		if (c >= 0) {
			if (k === void 0 || c > 0) ((k = j), (r = i));
			R[j] = r;
		} else {
			R[j] = NaN;
		}
	});
	return R;
});
/** @line 1097 */
(function se(n, e = a) {
	if (typeof n[Symbol.iterator] != "function") throw new TypeError("values is not iterable");
	let t = Array.from(n),
		r = new Float64Array(t.length);
	e.length !== 2 && ((t = t.map(e)), (e = a));
	let i = (u, c) => e(t[u], t[c]),
		f,
		o;
	return (
		(n = Uint32Array.from(t, (u, c) => c)),
		n.sort(e === a ? (u, c) => A(t[u], t[c]) : J(i)),
		n.forEach((u, c) => {
			let l = i(u, f === void 0 ? u : f);
			l >= 0 ? ((f === void 0 || l > 0) && ((f = u), (o = c)), (r[u] = o)) : (r[u] = NaN);
		}),
		r
	);
});
/** @line 1097 */
(function tq(t, r = o) {
	let e, n;
	if ("function" != typeof t[Symbol.iterator]) throw TypeError("values is not iterable");
	let f = Array.from(t),
		l = new Float64Array(f.length);
	2 !== r.length && ((f = f.map(r)), (r = o));
	let i = (t, e) => r(f[t], f[e]);
	return (
		(t = Uint32Array.from(f, (t, r) => r)).sort(r === o ? (t, r) => $(f[t], f[r]) : Z(i)),
		t.forEach((t, r) => {
			let o = i(t, void 0 === e ? t : e);
			o >= 0 ? ((void 0 === e || o > 0) && ((e = t), (n = r)), (l[t] = n)) : (l[t] = 0 / 0);
		}),
		l
	);
});
/** @line 1107 */
(j, i) => {
	const c = compareIndex(j, k === void 0 ? j : k);
	if (c >= 0) {
		if (k === void 0 || c > 0) ((k = j), (r = i));
		R[j] = r;
	} else {
		R[j] = NaN;
	}
};
/** @line 1107 */
(u, c) => {
	let l = i(u, f === void 0 ? u : f);
	l >= 0 ? ((f === void 0 || l > 0) && ((f = u), (o = c)), (r[u] = o)) : (r[u] = NaN);
};
/** @line 1107 */
(t, r) => {
	let o = i(t, void 0 === e ? t : e);
	o >= 0 ? ((void 0 === e || o > 0) && ((e = t), (n = r)), (l[t] = n)) : (l[t] = 0 / 0);
};
/** @line 1119 */
(function least(values, compare = ascending) {
	let min2;
	let defined = false;
	if (compare.length === 1) {
		let minValue;
		for (const element of values) {
			const value = compare(element);
			if (defined ? ascending(value, minValue) < 0 : ascending(value, value) === 0) {
				min2 = element;
				minValue = value;
				defined = true;
			}
		}
	} else {
		for (const value of values) {
			if (defined ? compare(value, min2) < 0 : compare(value, value) === 0) {
				min2 = value;
				defined = true;
			}
		}
	}
	return min2;
});
/** @line 1119 */
(function me(n, e = a) {
	let t,
		r = !1;
	if (e.length === 1) {
		let i;
		for (let f of n) {
			let o = e(f);
			(r ? a(o, i) < 0 : a(o, o) === 0) && ((t = f), (i = o), (r = !0));
		}
	} else for (let i of n) (r ? e(i, t) < 0 : e(i, i) === 0) && ((t = i), (r = !0));
	return t;
});
/** @line 1119 */
(function tO(t, r = o) {
	let e,
		n = !1;
	if (1 === r.length) {
		let f;
		for (let l of t) {
			let t = r(l);
			(n ? 0 > o(t, f) : 0 === o(t, t)) && ((e = l), (f = t), (n = !0));
		}
	} else for (let o of t) (n ? 0 > r(o, e) : 0 === r(o, o)) && ((e = o), (n = !0));
	return e;
});
/** @line 1147 */
(function leastIndex(values, compare = ascending) {
	if (compare.length === 1) return minIndex(values, compare);
	let minValue;
	let min2 = -1;
	let index2 = -1;
	for (const value of values) {
		++index2;
		if (min2 < 0 ? compare(value, value) === 0 : compare(value, minValue) < 0) {
			minValue = value;
			min2 = index2;
		}
	}
	return min2;
});
/** @line 1147 */
(function xn(n, e = a) {
	if (e.length === 1) return Q(n, e);
	let t,
		r = -1,
		i = -1;
	for (let f of n) (++i, (r < 0 ? e(f, f) === 0 : e(f, t) < 0) && ((t = f), (r = i)));
	return r;
});
/** @line 1147 */
(function tR(t, r = o) {
	let e;
	if (1 === r.length) return tm(t, r);
	let n = -1,
		f = -1;
	for (let o of t) (++f, (n < 0 ? 0 === r(o, o) : 0 > r(o, e)) && ((e = o), (n = f)));
	return n;
});
/** @line 1164 */
(function greatestIndex(values, compare = ascending) {
	if (compare.length === 1) return maxIndex(values, compare);
	let maxValue;
	let max2 = -1;
	let index2 = -1;
	for (const value of values) {
		++index2;
		if (max2 < 0 ? compare(value, value) === 0 : compare(value, maxValue) > 0) {
			maxValue = value;
			max2 = index2;
		}
	}
	return max2;
});
/** @line 1164 */
(function ae(n, e = a) {
	if (e.length === 1) return K(n, e);
	let t,
		r = -1,
		i = -1;
	for (let f of n) (++i, (r < 0 ? e(f, f) === 0 : e(f, t) > 0) && ((t = f), (r = i)));
	return r;
});
/** @line 1164 */
(function tN(t, r = o) {
	let e;
	if (1 === r.length) return td(t, r);
	let n = -1,
		f = -1;
	for (let o of t) (++f, (n < 0 ? 0 === r(o, o) : r(o, e) > 0) && ((e = o), (n = f)));
	return n;
});
/** @line 1188 */
(function shuffler(random) {
	return function shuffle2(array2, i0 = 0, i1 = array2.length) {
		let m = i1 - (i0 = +i0);
		while (m) {
			const i = (random() * m--) | 0,
				t = array2[m + i0];
			array2[m + i0] = array2[i + i0];
			array2[i + i0] = t;
		}
		return array2;
	};
});
/** @line 1188 */
(function bn(n) {
	return function (t, r = 0, i = t.length) {
		let f = i - (r = +r);
		for (; f;) {
			let o = (n() * f--) | 0,
				u = t[f + r];
			((t[f + r] = t[o + r]), (t[o + r] = u));
		}
		return t;
	};
});
/** @line 1188 */
(function tL(t) {
	return function (r, e = 0, n = r.length) {
		let o = n - (e *= 1);
		for (; o;) {
			let n = (t() * o--) | 0,
				f = r[o + e];
			((r[o + e] = r[n + e]), (r[n + e] = f));
		}
		return r;
	};
});
/** @line 1189 */
(function shuffle2(array2, i0 = 0, i1 = array2.length) {
	let m = i1 - (i0 = +i0);
	while (m) {
		const i = (random() * m--) | 0,
			t = array2[m + i0];
		array2[m + i0] = array2[i + i0];
		array2[i + i0] = t;
	}
	return array2;
});
/** @line 1189 */
(function (t, r = 0, i = t.length) {
	let f = i - (r = +r);
	for (; f;) {
		let o = (n() * f--) | 0,
			u = t[f + r];
		((t[f + r] = t[o + r]), (t[o + r] = u));
	}
	return t;
});
/** @line 1189 */
(function (r, e = 0, n = r.length) {
	let o = n - (e *= 1);
	for (; o;) {
		let n = (t() * o--) | 0,
			f = r[o + e];
		((r[o + e] = r[n + e]), (r[n + e] = f));
	}
	return r;
});
/** @line 1200 */
(function sum(values, valueof) {
	let sum2 = 0;
	if (valueof === void 0) {
		for (let value of values) {
			if ((value = +value)) {
				sum2 += value;
			}
		}
	} else {
		let index2 = -1;
		for (let value of values) {
			if ((value = +valueof(value, ++index2, values))) {
				sum2 += value;
			}
		}
	}
	return sum2;
});
/** @line 1200 */
(function ye(n, e) {
	let t = 0;
	if (e === void 0) for (let r of n) (r = +r) && (t += r);
	else {
		let r = -1;
		for (let i of n) (i = +e(i, ++r, n)) && (t += i);
	}
	return t;
});
/** @line 1200 */
(function tz(t, r) {
	let e = 0;
	if (void 0 === r) for (let r of t) (r *= 1) && (e += r);
	else {
		let n = -1;
		for (let o of t) (o = +r(o, ++n, t)) && (e += o);
	}
	return e;
});
/** @line 1219 */
(function transpose(matrix) {
	if (!(n = matrix.length)) return [];
	for (var i = -1, m = min(matrix, length), transpose2 = new Array(m); ++i < m;) {
		for (var j = -1, n, row = (transpose2[i] = new Array(n)); ++j < n;) {
			row[j] = matrix[j][i];
		}
	}
	return transpose2;
});
/** @line 1219 */
(function An(n) {
	if (!(f = n.length)) return [];
	for (var e = -1, t = D(n, Me), r = new Array(t); ++e < t;)
		for (var i = -1, f, o = (r[e] = new Array(f)); ++i < f;) o[i] = n[i][e];
	return r;
});
/** @line 1219 */
(function tC(t) {
	if (!(o = t.length)) return [];
	for (var r = -1, e = tp(t, tD), n = Array(e); ++r < e;)
		for (var o, f = -1, l = (n[r] = Array(o)); ++f < o;) l[f] = t[f][r];
	return n;
});
/** @line 1237 */
(function every(values, test) {
	if (typeof test !== "function") throw new TypeError("test is not a function");
	let index2 = -1;
	for (const value of values) {
		if (!test(value, ++index2, values)) {
			return false;
		}
	}
	return true;
});
/** @line 1237 */
(function be(n, e) {
	if (typeof e != "function") throw new TypeError("test is not a function");
	let t = -1;
	for (let r of n) if (!e(r, ++t, n)) return !1;
	return !0;
});
/** @line 1237 */
(function tB(t, r) {
	if ("function" != typeof r) throw TypeError("test is not a function");
	let e = -1;
	for (let n of t) if (!r(n, ++e, t)) return !1;
	return !0;
});
/** @line 1248 */
(function some(values, test) {
	if (typeof test !== "function") throw new TypeError("test is not a function");
	let index2 = -1;
	for (const value of values) {
		if (test(value, ++index2, values)) {
			return true;
		}
	}
	return false;
});
/** @line 1248 */
(function Ae(n, e) {
	if (typeof e != "function") throw new TypeError("test is not a function");
	let t = -1;
	for (let r of n) if (e(r, ++t, n)) return !0;
	return !1;
});
/** @line 1248 */
(function tH(t, r) {
	if ("function" != typeof r) throw TypeError("test is not a function");
	let e = -1;
	for (let n of t) if (r(n, ++e, t)) return !0;
	return !1;
});
/** @line 1259 */
(function filter(values, test) {
	if (typeof test !== "function") throw new TypeError("test is not a function");
	const array2 = [];
	let index2 = -1;
	for (const value of values) {
		if (test(value, ++index2, values)) {
			array2.push(value);
		}
	}
	return array2;
});
/** @line 1259 */
(function pe(n, e) {
	if (typeof e != "function") throw new TypeError("test is not a function");
	let t = [],
		r = -1;
	for (let i of n) e(i, ++r, n) && t.push(i);
	return t;
});
/** @line 1259 */
(function tJ(t, r) {
	if ("function" != typeof r) throw TypeError("test is not a function");
	let e = [],
		n = -1;
	for (let o of t) r(o, ++n, t) && e.push(o);
	return e;
});
/** @line 1271 */
(function map(values, mapper) {
	if (typeof values[Symbol.iterator] !== "function") throw new TypeError("values is not iterable");
	if (typeof mapper !== "function") throw new TypeError("mapper is not a function");
	return Array.from(values, (value, index2) => mapper(value, index2, values));
});
/** @line 1271 */
(function Ne(n, e) {
	if (typeof n[Symbol.iterator] != "function") throw new TypeError("values is not iterable");
	if (typeof e != "function") throw new TypeError("mapper is not a function");
	return Array.from(n, (t, r) => e(t, r, n));
});
/** @line 1271 */
(function tK(t, r) {
	if ("function" != typeof t[Symbol.iterator]) throw TypeError("values is not iterable");
	if ("function" != typeof r) throw TypeError("mapper is not a function");
	return Array.from(t, (e, n) => r(e, n, t));
});
/** @line 1277 */
(function reduce(values, reducer2, value) {
	if (typeof reducer2 !== "function") throw new TypeError("reducer is not a function");
	const iterator = values[Symbol.iterator]();
	let done,
		next,
		index2 = -1;
	if (arguments.length < 3) {
		({ done, value } = iterator.next());
		if (done) return;
		++index2;
	}
	while ((({ done, value: next } = iterator.next()), !done)) {
		value = reducer2(value, next, ++index2, values);
	}
	return value;
});
/** @line 1277 */
(function Ee(n, e, t) {
	if (typeof e != "function") throw new TypeError("reducer is not a function");
	let r = n[Symbol.iterator](),
		i,
		f,
		o = -1;
	if (arguments.length < 3) {
		if ((({ done: i, value: t } = r.next()), i)) return;
		++o;
	}
	for (; ({ done: i, value: f } = r.next()), !i;) t = e(t, f, ++o, n);
	return t;
});
/** @line 1277 */
(function tQ(t, r, e) {
	if ("function" != typeof r) throw TypeError("reducer is not a function");
	let n = t[Symbol.iterator](),
		o,
		f,
		l = -1;
	if (arguments.length < 3) {
		if ((({ done: o, value: e } = n.next()), o)) return;
		++l;
	}
	for (; ({ done: o, value: f } = n.next()), !o;) e = r(e, f, ++l, t);
	return e;
});
/** @line 1297 */
(function difference(values, ...others) {
	values = new InternSet(values);
	for (const other of others) {
		for (const value of other) {
			values.delete(value);
		}
	}
	return values;
});
/** @line 1297 */
(function Ie(n, ...e) {
	n = new g(n);
	for (let t of e) for (let r of t) n.delete(r);
	return n;
});
/** @line 1297 */
(function tW(t, ...r) {
	for (let e of ((t = new O(t)), r)) for (let r of e) t.delete(r);
	return t;
});
/** @line 1307 */
(function disjoint(values, other) {
	const iterator = other[Symbol.iterator](),
		set2 = new InternSet();
	for (const v of values) {
		if (set2.has(v)) return false;
		let value, done;
		while (({ value, done } = iterator.next())) {
			if (done) break;
			if (Object.is(v, value)) return false;
			set2.add(value);
		}
	}
	return true;
});
/** @line 1307 */
(function qe(n, e) {
	let t = e[Symbol.iterator](),
		r = new g();
	for (let i of n) {
		if (r.has(i)) return !1;
		let f, o;
		for (; ({ value: f, done: o } = t.next()) && !o;) {
			if (Object.is(i, f)) return !1;
			r.add(f);
		}
	}
	return !0;
});
/** @line 1307 */
(function tX(t, r) {
	let e = r[Symbol.iterator](),
		n = new O();
	for (let r of t) {
		let t, o;
		if (n.has(r)) return !1;
		for (; ({ value: t, done: o } = e.next()) && !o;) {
			if (Object.is(r, t)) return !1;
			n.add(t);
		}
	}
	return !0;
});
/** @line 1321 */
(function intersection(values, ...others) {
	values = new InternSet(values);
	others = others.map(set);
	out: for (const value of values) {
		for (const other of others) {
			if (!other.has(value)) {
				values.delete(value);
				continue out;
			}
		}
	}
	return values;
});
/** @line 1321 */
(function Re(n, ...e) {
	((n = new g(n)), (e = e.map(Te)));
	n: for (let t of n)
		for (let r of e)
			if (!r.has(t)) {
				n.delete(t);
				continue n;
			}
	return n;
});
/** @line 1339 */
(function superset(values, other) {
	const iterator = values[Symbol.iterator](),
		set2 = /* @__PURE__ */ new Set();
	for (const o of other) {
		const io = intern(o);
		if (set2.has(io)) continue;
		let value, done;
		while (({ value, done } = iterator.next())) {
			if (done) return false;
			const ivalue = intern(value);
			set2.add(ivalue);
			if (Object.is(io, ivalue)) break;
		}
	}
	return true;
});
/** @line 1339 */
(function pn(n, e) {
	let t = n[Symbol.iterator](),
		r = new Set();
	for (let i of e) {
		let f = X(i);
		if (r.has(f)) continue;
		let o, u;
		for (; ({ value: o, done: u } = t.next());) {
			if (u) return !1;
			let c = X(o);
			if ((r.add(c), Object.is(f, c))) break;
		}
	}
	return !0;
});
/** @line 1339 */
(function t$(t, r) {
	let e = t[Symbol.iterator](),
		n = new Set();
	for (let t of r) {
		let r,
			o,
			f = t0(t);
		if (!n.has(f))
			for (; ({ value: r, done: o } = e.next());) {
				if (o) return !1;
				let t = t0(r);
				if ((n.add(t), Object.is(f, t))) break;
			}
	}
	return !0;
});
/** @line 1363 */
(function union(...others) {
	const set2 = new InternSet();
	for (const other of others) {
		for (const o of other) {
			set2.add(o);
		}
	}
	return set2;
});
