// Reference data only. Adapted from readable and minified builds, with isolated function wrappers and formatting.
// See REFERENCES-LICENSE.txt for upstream notices.
/**
 * @package d3-path
 * @version 3.1.1
 * @source https://unpkg.com/d3-path@3.1.1/dist/d3-path.mjs
 * @license ISC
 */
/** @line 7 */
(function append(strings) {
	this._ += strings[0];
	for (let i = 1, n = strings.length; i < n; ++i) {
		this._ += arguments[i] + strings[i];
	}
});
/** @line 7 */
(function w(e) {
	this._ += e[0];
	for (let t = 1, h = e.length; t < h; ++t) this._ += arguments[t] + e[t];
});
/** @line 14 */
(function appendRound(digits) {
	let d = Math.floor(digits);
	if (!(d >= 0)) throw new Error(`invalid digits: ${digits}`);
	if (d > 15) return append;
	const k = 10 ** d;
	return function (strings) {
		this._ += strings[0];
		for (let i = 1, n = strings.length; i < n; ++i) {
			this._ += Math.round(arguments[i] * k) / k + strings[i];
		}
	};
});
/** @line 14 */
(function g(e) {
	let t = Math.floor(e);
	if (!(t >= 0)) throw new Error(`invalid digits: ${e}`);
	if (t > 15) return w;
	let h = 10 ** t;
	return function (i) {
		this._ += i[0];
		for (let s = 1, n = i.length; s < n; ++s) this._ += Math.round(arguments[s] * h) / h + i[s];
	};
});
/** @line 19 */
(function (strings) {
	this._ += strings[0];
	for (let i = 1, n = strings.length; i < n; ++i) {
		this._ += Math.round(arguments[i] * k) / k + strings[i];
	}
});
/** @line 19 */
(function (i) {
	this._ += i[0];
	for (let s = 1, n = i.length; s < n; ++s) this._ += Math.round(arguments[s] * h) / h + i[s];
});
/** @line 31 */
(function equalRound(digits) {
	const d = Math.floor(digits);
	if (!(d <= 15)) return equal;
	const k = 10 ** d;
	const r = function (value) {
		return Math.round(value * k);
	};
	return function (x0, y0, x1, y1) {
		return r(x0) === r(x1) && r(y0) === r(y1);
	};
});
/** @line 44 */
({
	method(digits) {
		this._x0 =
			this._y0 = // start of current subpath
			this._x1 =
			this._y1 =
				null;
		this._ = "";
		this._append = digits == null ? append : appendRound(digits);
		this._equal = digits == null ? equal : equalRound(digits);
	},
});
/** @line 44 */
({
	method(t) {
		((this._x0 = this._y0 = this._x1 = this._y1 = null),
			(this._ = ""),
			(this._append = t == null ? w : g(t)),
			(this._equal = t == null ? E : z(t)));
	},
});
/** @line 51 */
({
	method(x, y) {
		this._append`M${(this._x0 = this._x1 = +x)},${(this._y0 = this._y1 = +y)}`;
	},
});
/** @line 54 */
({
	method() {
		if (this._x1 !== null) {
			((this._x1 = this._x0), (this._y1 = this._y0));
			this._append`Z`;
		}
	},
});
/** @line 63 */
({
	method(x1, y1, x, y) {
		this._append`Q${+x1},${+y1},${(this._x1 = +x)},${(this._y1 = +y)}`;
	},
});
/** @line 66 */
({
	method(x1, y1, x2, y2, x, y) {
		this._append`C${+x1},${+y1},${+x2},${+y2},${(this._x1 = +x)},${(this._y1 = +y)}`;
	},
});
/** @line 69 */
({
	method(x1, y1, x2, y2, r) {
		((x1 = +x1), (y1 = +y1), (x2 = +x2), (y2 = +y2), (r = +r));
		if (r < 0) throw new Error(`negative radius: ${r}`);
		let x0 = this._x1,
			y0 = this._y1,
			x21 = x2 - x1,
			y21 = y2 - y1,
			x01 = x0 - x1,
			y01 = y0 - y1,
			l01_2 = x01 * x01 + y01 * y01;
		if (this._x1 === null) {
			this._append`M${(this._x1 = x1)},${(this._y1 = y1)}`;
		} else if (!(l01_2 > epsilon));
		else if (!(Math.abs(y01 * x21 - y21 * x01) > epsilon) || !r) {
			this._append`L${(this._x1 = x1)},${(this._y1 = y1)}`;
		} else {
			let x20 = x2 - x0,
				y20 = y2 - y0,
				l21_2 = x21 * x21 + y21 * y21,
				l20_2 = x20 * x20 + y20 * y20,
				l21 = Math.sqrt(l21_2),
				l01 = Math.sqrt(l01_2),
				l = r * Math.tan((pi - Math.acos((l21_2 + l01_2 - l20_2) / (2 * l21 * l01))) / 2),
				t01 = l / l01,
				t21 = l / l21;
			if (Math.abs(t01 - 1) > epsilon) {
				this._append`L${x1 + t01 * x01},${y1 + t01 * y01}`;
			}
			this._append`A${r},${r},0,0,${+(y01 * x20 > x01 * y20)},${(this._x1 = x1 + t21 * x21)},${(this._y1 = y1 + t21 * y21)}`;
		}
	},
});
/** @line 69 */
({
	method(t, h, i, s, n) {
		if (((t = +t), (h = +h), (i = +i), (s = +s), (n = +n), n < 0))
			throw new Error(`negative radius: ${n}`);
		let a = this._x1,
			l = this._y1,
			u = i - t,
			o = s - h,
			$ = a - t,
			p = l - h,
			_ = $ * $ + p * p;
		if (this._x1 === null) this._append`M${(this._x1 = t)},${(this._y1 = h)}`;
		else if (_ > r)
			if (!(Math.abs(p * u - o * $) > r) || !n) this._append`L${(this._x1 = t)},${(this._y1 = h)}`;
			else {
				let f = i - a,
					d = s - l,
					M = u * u + o * o,
					C = f * f + d * d,
					b = Math.sqrt(M),
					m = Math.sqrt(_),
					T = n * Math.tan((x - Math.acos((M + _ - C) / (2 * b * m))) / 2),
					y = T / m,
					A = T / b;
				(Math.abs(y - 1) > r && this._append`L${t + y * $},${h + y * p}`,
					this._append`A${n},${n},0,0,${+(p * f > $ * d)},${(this._x1 = t + A * u)},${(this._y1 = h + A * o)}`);
			}
	},
});
/** @line 118 */
({
	method(x, y, r, a0, a1, ccw) {
		((x = +x), (y = +y), (r = +r), (ccw = !!ccw));
		if (r < 0) throw new Error(`negative radius: ${r}`);
		let dx = r * Math.cos(a0),
			dy = r * Math.sin(a0),
			x0 = x + dx,
			y0 = y + dy,
			cw = 1 ^ ccw,
			da = ccw ? a0 - a1 : a1 - a0;
		if (this._x1 === null) {
			this._append`M${x0},${y0}`;
		} else if (Math.abs(this._x1 - x0) > epsilon || Math.abs(this._y1 - y0) > epsilon) {
			this._append`L${x0},${y0}`;
		}
		if (!r) return;
		if (da < 0) da = (da % tau) + tau;
		if (da > tauEpsilon) {
			this._append`A${r},${r},0,1,${cw},${x - dx},${y - dy}A${r},${r},0,1,${cw},${(this._x1 = x0)},${(this._y1 = y0)}`;
		} else if (da > epsilon) {
			const x1 = x + r * Math.cos(a1);
			const y1 = y + r * Math.sin(a1);
			if (da >= pi && this._equal(x0, y0, x1, y1)) {
				da /= 2;
				let a00 = a0 + da;
				this._append`A${r},${r},0,${+(da >= pi)},${cw},${x + r * Math.cos(a00)},${y + r * Math.sin(a00)}`;
			}
			this._append`A${r},${r},0,${+(da >= pi)},${cw},${(this._x1 = x1)},${(this._y1 = y1)}`;
		}
	},
});
/** @line 118 */
({
	method(t, h, i, s, n, a) {
		if (((t = +t), (h = +h), (i = +i), (a = !!a), i < 0)) throw new Error(`negative radius: ${i}`);
		let l = i * Math.cos(s),
			u = i * Math.sin(s),
			o = t + l,
			$ = h + u,
			p = 1 ^ a,
			_ = a ? s - n : n - s;
		if (
			(this._x1 === null
				? this._append`M${o},${$}`
				: (Math.abs(this._x1 - o) > r || Math.abs(this._y1 - $) > r) && this._append`L${o},${$}`,
			!!i)
		) {
			if ((_ < 0 && (_ = (_ % q) + q), _ > Z))
				this._append`A${i},${i},0,1,${p},${t - l},${h - u}A${i},${i},0,1,${p},${(this._x1 = o)},${(this._y1 = $)}`;
			else if (_ > r) {
				let f = t + i * Math.cos(n),
					d = h + i * Math.sin(n);
				if (_ >= x && this._equal(o, $, f, d)) {
					_ /= 2;
					let M = s + _;
					this._append`A${i},${i},0,${+(_ >= x)},${p},${t + i * Math.cos(M)},${h + i * Math.sin(M)}`;
				}
				this._append`A${i},${i},0,${+(_ >= x)},${p},${(this._x1 = f)},${(this._y1 = d)}`;
			}
		}
	},
});
/** @line 165 */
({
	method(x, y, w, h) {
		this._append`M${(this._x0 = this._x1 = +x)},${(this._y0 = this._y1 = +y)}h${(w = +w)}v${+h}h${-w}Z`;
	},
});
/** @line 165 */
({
	method(t, i, h, s) {
		this._append`M${(this._x0 = this._x1 = +t)},${(this._y0 = this._y1 = +i)}h${(h *= 1)}v${+s}h${-h}Z`;
	},
});
