// Reference data only. Adapted from readable and minified builds, with isolated function wrappers and formatting.
// See REFERENCES-LICENSE.txt for upstream notices.
/**
 * @package d3-color
 * @version 3.1.1
 * @source https://unpkg.com/d3-color@3.1.1/dist/d3-color.mjs
 * @license ISC
 */
/** @line 7 */
(function extend(parent, definition) {
	var prototype = Object.create(parent.prototype);
	for (var key in definition) prototype[key] = definition[key];
	return prototype;
});
/** @line 211 */
(function color(format) {
	var m, l;
	format = (format + "").trim().toLowerCase();
	return (m = reHex.exec(format))
		? ((l = m[1].length),
			(m = parseInt(m[1], 16)),
			l === 6
				? rgbn(m)
				: l === 3
					? new Rgb(
							((m >> 8) & 15) | ((m >> 4) & 240),
							((m >> 4) & 15) | (m & 240),
							((m & 15) << 4) | (m & 15),
							1,
						)
					: l === 8
						? rgba((m >> 24) & 255, (m >> 16) & 255, (m >> 8) & 255, (m & 255) / 255)
						: l === 4
							? rgba(
									((m >> 12) & 15) | ((m >> 8) & 240),
									((m >> 8) & 15) | ((m >> 4) & 240),
									((m >> 4) & 15) | (m & 240),
									(((m & 15) << 4) | (m & 15)) / 255,
								)
							: null)
		: (m = reRgbInteger.exec(format))
			? new Rgb(m[1], m[2], m[3], 1)
			: (m = reRgbPercent.exec(format))
				? new Rgb((m[1] * 255) / 100, (m[2] * 255) / 100, (m[3] * 255) / 100, 1)
				: (m = reRgbaInteger.exec(format))
					? rgba(m[1], m[2], m[3], m[4])
					: (m = reRgbaPercent.exec(format))
						? rgba((m[1] * 255) / 100, (m[2] * 255) / 100, (m[3] * 255) / 100, m[4])
						: (m = reHslPercent.exec(format))
							? hsla(m[1], m[2] / 100, m[3] / 100, 1)
							: (m = reHslaPercent.exec(format))
								? hsla(m[1], m[2] / 100, m[3] / 100, m[4])
								: named.hasOwnProperty(format)
									? rgbn(named[format])
									: format === "transparent"
										? new Rgb(NaN, NaN, NaN, 0)
										: null;
});
/** @line 211 */
(function C(e) {
	var t, r;
	return (
		(e = (e + "").trim().toLowerCase()),
		(t = pe.exec(e))
			? ((r = t[1].length),
				(t = parseInt(t[1], 16)),
				r === 6
					? X(t)
					: r === 3
						? new a(
								((t >> 8) & 15) | ((t >> 4) & 240),
								((t >> 4) & 15) | (t & 240),
								((t & 15) << 4) | (t & 15),
								1,
							)
						: r === 8
							? R((t >> 24) & 255, (t >> 16) & 255, (t >> 8) & 255, (t & 255) / 255)
							: r === 4
								? R(
										((t >> 12) & 15) | ((t >> 8) & 240),
										((t >> 8) & 15) | ((t >> 4) & 240),
										((t >> 4) & 15) | (t & 240),
										(((t & 15) << 4) | (t & 15)) / 255,
									)
								: null)
			: (t = we.exec(e))
				? new a(t[1], t[2], t[3], 1)
				: (t = ye.exec(e))
					? new a((t[1] * 255) / 100, (t[2] * 255) / 100, (t[3] * 255) / 100, 1)
					: (t = me.exec(e))
						? R(t[1], t[2], t[3], t[4])
						: (t = $e.exec(e))
							? R((t[1] * 255) / 100, (t[2] * 255) / 100, (t[3] * 255) / 100, t[4])
							: (t = Ne.exec(e))
								? F(t[1], t[2] / 100, t[3] / 100, 1)
								: (t = ve.exec(e))
									? F(t[1], t[2] / 100, t[3] / 100, t[4])
									: L.hasOwnProperty(e)
										? X(L[e])
										: e === "transparent"
											? new a(NaN, NaN, NaN, 0)
											: null
	);
});
/** @line 211 */
(function $(t) {
	var e, r;
	return (
		(t = (t + "").trim().toLowerCase()),
		(e = u.exec(t))
			? ((r = e[1].length),
				(e = parseInt(e[1], 16)),
				6 === r
					? k(e)
					: 3 === r
						? new q(
								((e >> 8) & 15) | ((e >> 4) & 240),
								((e >> 4) & 15) | (240 & e),
								((15 & e) << 4) | (15 & e),
								1,
							)
						: 8 === r
							? v((e >> 24) & 255, (e >> 16) & 255, (e >> 8) & 255, (255 & e) / 255)
							: 4 === r
								? v(
										((e >> 12) & 15) | ((e >> 8) & 240),
										((e >> 8) & 15) | ((e >> 4) & 240),
										((e >> 4) & 15) | (240 & e),
										(((15 & e) << 4) | (15 & e)) / 255,
									)
								: null)
			: (e = c.exec(t))
				? new q(e[1], e[2], e[3], 1)
				: (e = d.exec(t))
					? new q((255 * e[1]) / 100, (255 * e[2]) / 100, (255 * e[3]) / 100, 1)
					: (e = g.exec(t))
						? v(e[1], e[2], e[3], e[4])
						: (e = b.exec(t))
							? v((255 * e[1]) / 100, (255 * e[2]) / 100, (255 * e[3]) / 100, e[4])
							: (e = x.exec(t))
								? P(e[1], e[2] / 100, e[3] / 100, 1)
								: (e = p.exec(t))
									? P(e[1], e[2] / 100, e[3] / 100, e[4])
									: y.hasOwnProperty(t)
										? k(y[t])
										: "transparent" === t
											? new q(0 / 0, 0 / 0, 0 / 0, 0)
											: null
	);
});
/** @line 239 */
(function rgbConvert(o) {
	if (!(o instanceof Color)) o = color(o);
	if (!o) return new Rgb();
	o = o.rgb();
	return new Rgb(o.r, o.g, o.b, o.opacity);
});
/** @line 239 */
(function D(e) {
	return (
		e instanceof g || (e = C(e)), e ? ((e = e.rgb()), new a(e.r, e.g, e.b, e.opacity)) : new a()
	);
});
/** @line 239 */
(function M(t) {
	return (t instanceof s || (t = $(t)), t) ? new q((t = t.rgb()).r, t.g, t.b, t.opacity) : new q();
});
/** @line 250 */
(function Rgb(r, g, b, opacity) {
	this.r = +r;
	this.g = +g;
	this.b = +b;
	this.opacity = +opacity;
});
/** @line 258 */
({
	method(t) {
		return (
			(t = null == t ? h : Math.pow(h, t)), new q(this.r * t, this.g * t, this.b * t, this.opacity)
		);
	},
});
/** @line 272 */
({method() {
      return -0.5 <= this.r && this.r < 255.5 && (-0.5 <= this.g && this.g < 255.5) && (-0.5 <= this.b && this.b < 255.5) && (0 <= this.opacity && this.opacity <= 1);
    }});
/** @line 272 */
({
	method() {
		return (
			-0.5 <= this.r &&
			this.r < 255.5 &&
			-0.5 <= this.g &&
			this.g < 255.5 &&
			-0.5 <= this.b &&
			this.b < 255.5 &&
			0 <= this.opacity &&
			this.opacity <= 1
		);
	},
});
/** @line 289 */
(function rgb_formatHex8() {
	return `#${hex(this.r)}${hex(this.g)}${hex(this.b)}${hex((isNaN(this.opacity) ? 1 : this.opacity) * 255)}`;
});
/** @line 293 */
(function rgb_formatRgb() {
	const a = clampa(this.opacity);
	return `${a === 1 ? "rgb(" : "rgba("}${clampi(this.r)}, ${clampi(this.g)}, ${clampi(this.b)}${a === 1 ? ")" : `, ${a})`}`;
});
/** @line 293 */
(function R() {
	let t = E(this.opacity);
	return `${1 === t ? "rgb(" : "rgba("}${j(this.r)}, ${j(this.g)}, ${j(this.b)}${1 === t ? ")" : `, ${t})`}`;
});
/** @line 311 */
(function hsla(h, s, l, a) {
	if (a <= 0) h = s = l = NaN;
	else if (l <= 0 || l >= 1) h = s = NaN;
	else if (s <= 0) h = NaN;
	return new Hsl(h, s, l, a);
});
/** @line 311 */
(function F(e, t, r, n) {
	return (
		n <= 0 ? (e = t = r = NaN) : r <= 0 || r >= 1 ? (e = t = NaN) : t <= 0 && (e = NaN),
		new h(e, t, r, n)
	);
});
/** @line 311 */
(function P(t, e, r, i) {
	return (
		i <= 0 ? (t = e = r = 0 / 0) : r <= 0 || r >= 1 ? (t = e = 0 / 0) : e <= 0 && (t = 0 / 0),
		new z(t, e, r, i)
	);
});
/** @line 318 */
(function hslConvert(o) {
	if (o instanceof Hsl) return new Hsl(o.h, o.s, o.l, o.opacity);
	if (!(o instanceof Color)) o = color(o);
	if (!o) return new Hsl();
	if (o instanceof Hsl) return o;
	o = o.rgb();
	var r = o.r / 255,
		g = o.g / 255,
		b = o.b / 255,
		min = Math.min(r, g, b),
		max = Math.max(r, g, b),
		h = NaN,
		s = max - min,
		l = (max + min) / 2;
	if (s) {
		if (r === max) h = (g - b) / s + (g < b) * 6;
		else if (g === max) h = (b - r) / s + 2;
		else h = (r - g) / s + 4;
		s /= l < 0.5 ? max + min : 2 - max - min;
		h *= 60;
	} else {
		s = l > 0 && l < 1 ? 0 : h;
	}
	return new Hsl(h, s, l, o.opacity);
});
/** @line 318 */
(function W(e) {
	if (e instanceof h) return new h(e.h, e.s, e.l, e.opacity);
	if ((e instanceof g || (e = C(e)), !e)) return new h();
	if (e instanceof h) return e;
	e = e.rgb();
	var t = e.r / 255,
		r = e.g / 255,
		n = e.b / 255,
		i = Math.min(t, r, n),
		f = Math.max(t, r, n),
		s = NaN,
		x = f - i,
		b = (f + i) / 2;
	return (
		x
			? (t === f
					? (s = (r - n) / x + (r < n) * 6)
					: r === f
						? (s = (n - t) / x + 2)
						: (s = (t - r) / x + 4),
				(x /= b < 0.5 ? f + i : 2 - f - i),
				(s *= 60))
			: (x = b > 0 && b < 1 ? 0 : s),
		new h(s, x, b, e.opacity)
	);
});
/** @line 318 */
(function I(t) {
	if (t instanceof z) return new z(t.h, t.s, t.l, t.opacity);
	if ((t instanceof s || (t = $(t)), !t)) return new z();
	if (t instanceof z) return t;
	var e = (t = t.rgb()).r / 255,
		r = t.g / 255,
		i = t.b / 255,
		n = Math.min(e, r, i),
		a = Math.max(e, r, i),
		h = 0 / 0,
		f = a - n,
		o = (a + n) / 2;
	return (
		f
			? ((h = e === a ? (r - i) / f + (r < i) * 6 : r === a ? (i - e) / f + 2 : (e - r) / f + 4),
				(f /= o < 0.5 ? a + n : 2 - a - n),
				(h *= 60))
			: (f = o > 0 && o < 1 ? 0 : h),
		new z(h, f, o, t.opacity)
	);
});
/** @line 356 */
({
	method(t) {
		return ((t = null == t ? h : Math.pow(h, t)), new z(this.h, this.s, this.l * t, this.opacity));
	},
});
/** @line 364 */
({
	method() {
		var h = (this.h % 360) + (this.h < 0) * 360,
			s = isNaN(h) || isNaN(this.s) ? 0 : this.s,
			l = this.l,
			m2 = l + (l < 0.5 ? l : 1 - l) * s,
			m1 = 2 * l - m2;
		return new Rgb(
			hsl2rgb(h >= 240 ? h - 240 : h + 120, m1, m2),
			hsl2rgb(h, m1, m2),
			hsl2rgb(h < 120 ? h + 240 : h - 120, m1, m2),
			this.opacity,
		);
	},
});
/** @line 380 */
({method() {
      return (0 <= this.s && this.s <= 1 || isNaN(this.s)) && (0 <= this.l && this.l <= 1) && (0 <= this.opacity && this.opacity <= 1);
    }});
/** @line 380 */
({
	method() {
		return (
			((0 <= this.s && this.s <= 1) || isNaN(this.s)) &&
			0 <= this.l &&
			this.l <= 1 &&
			0 <= this.opacity &&
			this.opacity <= 1
		);
	},
});
/** @line 385 */
({
	method() {
		const a = clampa(this.opacity);
		return `${a === 1 ? "hsl(" : "hsla("}${clamph(this.h)}, ${clampt(this.s) * 100}%, ${clampt(this.l) * 100}%${a === 1 ? ")" : `, ${a})`}`;
	},
});
/** @line 385 */
({
	method() {
		let t = E(this.opacity);
		return `${1 === t ? "hsl(" : "hsla("}${C(this.h)}, ${100 * L(this.s)}%, ${100 * L(this.l)}%${1 === t ? ")" : `, ${t})`}`;
	},
});
/** @line 401 */
(function hsl2rgb(h, m1, m2) {
	return (
		(h < 60
			? m1 + ((m2 - m1) * h) / 60
			: h < 180
				? m2
				: h < 240
					? m1 + ((m2 - m1) * (240 - h)) / 60
					: m1) * 255
	);
});
/** @line 421 */
(function labConvert(o) {
	if (o instanceof Lab) return new Lab(o.l, o.a, o.b, o.opacity);
	if (o instanceof Hcl) return hcl2lab(o);
	if (!(o instanceof Rgb)) o = rgbConvert(o);
	var r = rgb2lrgb(o.r),
		g = rgb2lrgb(o.g),
		b = rgb2lrgb(o.b),
		y = xyz2lab((0.2225045 * r + 0.7168786 * g + 0.0606169 * b) / Yn),
		x,
		z;
	if (r === g && g === b) x = z = y;
	else {
		x = xyz2lab((0.4360747 * r + 0.3850649 * g + 0.1430804 * b) / Xn);
		z = xyz2lab((0.0139322 * r + 0.0971045 * g + 0.7141733 * b) / Zn);
	}
	return new Lab(116 * y - 16, 500 * (x - y), 200 * (y - z), o.opacity);
});
/** @line 421 */
(function he(e) {
	if (e instanceof l) return new l(e.l, e.a, e.b, e.opacity);
	if (e instanceof c) return ue(e);
	e instanceof a || (e = D(e));
	var t = B(e.r),
		r = B(e.g),
		n = B(e.b),
		i = I((0.2225045 * t + 0.7168786 * r + 0.0606169 * n) / ie),
		f,
		s;
	return (
		t === r && r === n
			? (f = s = i)
			: ((f = I((0.4360747 * t + 0.3850649 * r + 0.1430804 * n) / ne)),
				(s = I((0.0139322 * t + 0.0971045 * r + 0.7141733 * n) / ae))),
		new l(116 * i - 16, 500 * (f - i), 200 * (i - s), e.opacity)
	);
});
/** @line 421 */
(function K(t) {
	if (t instanceof V) return new V(t.l, t.a, t.b, t.opacity);
	if (t instanceof tr) return ti(t);
	t instanceof q || (t = M(t));
	var e,
		r,
		i = Z(t.r),
		n = Z(t.g),
		a = Z(t.b),
		s = W((0.2225045 * i + 0.7168786 * n + 0.0606169 * a) / 1);
	return (
		i === n && n === a
			? (e = r = s)
			: ((e = W((0.4360747 * i + 0.3850649 * n + 0.1430804 * a) / 0.96422)),
				(r = W((0.0139322 * i + 0.0971045 * n + 0.7141733 * a) / 0.82521))),
		new V(116 * s - 16, 500 * (e - s), 200 * (s - r), t.opacity)
	);
});
/** @line 444 */
(function Lab(l, a, b, opacity) {
	this.l = +l;
	this.a = +a;
	this.b = +b;
	this.opacity = +opacity;
});
/** @line 458 */
({
	method() {
		var y = (this.l + 16) / 116,
			x = isNaN(this.a) ? y : y + this.a / 500,
			z = isNaN(this.b) ? y : y - this.b / 200;
		x = Xn * lab2xyz(x);
		y = Yn * lab2xyz(y);
		z = Zn * lab2xyz(z);
		return new Rgb(
			lrgb2rgb(3.1338561 * x - 1.6168667 * y - 0.4906146 * z),
			lrgb2rgb(-0.9787684 * x + 1.9161415 * y + 0.033454 * z),
			lrgb2rgb(0.0719453 * x - 0.2289914 * y + 1.4052427 * z),
			this.opacity,
		);
	},
});
/** @line 458 */
({
	method() {
		var e = (this.l + 16) / 116,
			t = isNaN(this.a) ? e : e + this.a / 500,
			r = isNaN(this.b) ? e : e - this.b / 200;
		return (
			(t = ne * z(t)),
			(e = ie * z(e)),
			(r = ae * z(r)),
			new a(
				j(3.1338561 * t - 1.6168667 * e - 0.4906146 * r),
				j(-0.9787684 * t + 1.9161415 * e + 0.033454 * r),
				j(0.0719453 * t - 0.2289914 * e + 1.4052427 * r),
				this.opacity,
			)
		);
	},
});
/** @line 490 */
(function hclConvert(o) {
	if (o instanceof Hcl) return new Hcl(o.h, o.c, o.l, o.opacity);
	if (!(o instanceof Lab)) o = labConvert(o);
	if (o.a === 0 && o.b === 0) return new Hcl(NaN, 0 < o.l && o.l < 100 ? 0 : NaN, o.l, o.opacity);
	var h = Math.atan2(o.b, o.a) * degrees;
	return new Hcl(h < 0 ? h + 360 : h, Math.sqrt(o.a * o.a + o.b * o.b), o.l, o.opacity);
});
/** @line 490 */
(function xe(e) {
	if (e instanceof c) return new c(e.h, e.c, e.l, e.opacity);
	if ((e instanceof l || (e = he(e)), e.a === 0 && e.b === 0))
		return new c(NaN, 0 < e.l && e.l < 100 ? 0 : NaN, e.l, e.opacity);
	var t = Math.atan2(e.b, e.a) * re;
	return new c(t < 0 ? t + 360 : t, Math.sqrt(e.a * e.a + e.b * e.b), e.l, e.opacity);
});
/** @line 490 */
(function _(t) {
	if (t instanceof tr) return new tr(t.h, t.c, t.l, t.opacity);
	if ((t instanceof V || (t = K(t)), 0 === t.a && 0 === t.b))
		return new tr(0 / 0, 0 < t.l && t.l < 100 ? 0 : 0 / 0, t.l, t.opacity);
	var e = Math.atan2(t.b, t.a) * B;
	return new tr(e < 0 ? e + 360 : e, Math.sqrt(t.a * t.a + t.b * t.b), t.l, t.opacity);
});
/** @line 506 */
(function Hcl(h, c, l, opacity) {
	this.h = +h;
	this.c = +c;
	this.l = +l;
	this.opacity = +opacity;
});
/** @line 513 */
(function hcl2lab(o) {
	if (isNaN(o.h)) return new Lab(o.l, 0, 0, o.opacity);
	var h = o.h * radians;
	return new Lab(o.l, Math.cos(h) * o.c, Math.sin(h) * o.c, o.opacity);
});
/** @line 540 */
(function cubehelixConvert(o) {
	if (o instanceof Cubehelix) return new Cubehelix(o.h, o.s, o.l, o.opacity);
	if (!(o instanceof Rgb)) o = rgbConvert(o);
	var r = o.r / 255,
		g = o.g / 255,
		b = o.b / 255,
		l = (BC_DA * b + ED * r - EB * g) / (BC_DA + ED - EB),
		bl = b - l,
		k = (E * (g - l) - C * bl) / D,
		s = Math.sqrt(k * k + bl * bl) / (E * l * (1 - l)),
		h = s ? Math.atan2(k, bl) * degrees - 120 : NaN;
	return new Cubehelix(h < 0 ? h + 360 : h, s, l, o.opacity);
});
/** @line 540 */
(function Ce(e) {
	if (e instanceof p) return new p(e.h, e.s, e.l, e.opacity);
	e instanceof a || (e = D(e));
	var t = e.r / 255,
		r = e.g / 255,
		n = e.b / 255,
		i = (U * n + J * t - Q * r) / (U + J - Q),
		f = n - i,
		s = (M * (r - i) - S * f) / P,
		x = Math.sqrt(s * s + f * f) / (M * i * (1 - i)),
		b = x ? Math.atan2(s, f) * re - 120 : NaN;
	return new p(b < 0 ? b + 360 : b, x, i, e.opacity);
});
/** @line 554 */
(function ta(t, e, r, i) {
	return 1 == arguments.length
		? (function (t) {
				if (t instanceof ts) return new ts(t.h, t.s, t.l, t.opacity);
				t instanceof q || (t = M(t));
				var e = t.r / 255,
					r = t.g / 255,
					i = t.b / 255,
					n = (tn * i + -1.7884503806 * e - 3.5172982438 * r) / (tn + -1.7884503806 - 3.5172982438),
					a = i - n,
					s = -((1.97294 * (r - n) - -0.29227 * a) / 0.90649),
					h = Math.sqrt(s * s + a * a) / (1.97294 * n * (1 - n)),
					f = h ? Math.atan2(s, a) * B - 120 : 0 / 0;
				return new ts(f < 0 ? f + 360 : f, h, n, t.opacity);
			})(t)
		: new ts(t, e, r, null == i ? 1 : i);
});
/** @line 574 */
({
	method() {
		var h = isNaN(this.h) ? 0 : (this.h + 120) * radians,
			l = +this.l,
			a = isNaN(this.s) ? 0 : this.s * l * (1 - l),
			cosh = Math.cos(h),
			sinh = Math.sin(h);
		return new Rgb(
			255 * (l + a * (A * cosh + B * sinh)),
			255 * (l + a * (C * cosh + D * sinh)),
			255 * (l + a * (E * cosh)),
			this.opacity,
		);
	},
});
