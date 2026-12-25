// Reference data only. Adapted from readable and minified builds, with isolated function wrappers and formatting.
// See REFERENCES-LICENSE.txt for upstream notices.
/**
 * @package chroma-js
 * @version 3.3.0
 * @source https://unpkg.com/chroma-js@3.3.0/src/Color.js
 * @license (BSD-3-Clause AND Apache-2.0)
 */
/** @line 5 */
({
	method(...args) {
		const me = this;
		if (
			type_default(args[0]) === "object" &&
			args[0].constructor &&
			args[0].constructor === this.constructor
		) {
			return args[0];
		}
		let mode = last_default(args);
		let autodetect = false;
		if (!mode) {
			autodetect = true;
			if (!input_default.sorted) {
				input_default.autodetect = input_default.autodetect.sort((a, b) => b.p - a.p);
				input_default.sorted = true;
			}
			for (let chk of input_default.autodetect) {
				mode = chk.test(...args);
				if (mode) break;
			}
		}
		if (input_default.format[mode]) {
			const rgb3 = input_default.format[mode].apply(null, autodetect ? args : args.slice(0, -1));
			me._rgb = clip_rgb_default(rgb3);
		} else {
			throw new Error("unknown format: " + args);
		}
		if (me._rgb.length === 3) me._rgb.push(1);
	},
});
/** @line 5 */
({
	method(...r) {
		let e = this;
		if (h(r[0]) === "object" && r[0].constructor && r[0].constructor === this.constructor)
			return r[0];
		let o = Z(r),
			n = !1;
		if (!o) {
			((n = !0),
				g.sorted || ((g.autodetect = g.autodetect.sort((c, f) => f.p - c.p)), (g.sorted = !0)));
			for (let c of g.autodetect) if (((o = c.test(...r)), o)) break;
		}
		if (g.format[o]) {
			let c = g.format[o].apply(null, n ? r : r.slice(0, -1));
			e._rgb = ct(c);
		} else throw new Error("unknown format: " + r);
		e._rgb.length === 3 && e._rgb.push(1);
	},
});
/**
 * @package chroma-js
 * @version 3.3.0
 * @source https://unpkg.com/chroma-js@3.3.0/src/generator/average.js
 * @license (BSD-3-Clause AND Apache-2.0)
 */
/** @line 6 */
(colors, mode = "lrgb", weights = null) => {
	const l = colors.length;
	if (!weights) weights = Array.from(new Array(l)).map(() => 1);
	const k =
		l /
		weights.reduce(function (a, b) {
			return a + b;
		});
	weights.forEach((w, i) => {
		weights[i] *= k;
	});
	colors = colors.map((c) => new Color_default(c));
	if (mode === "lrgb") {
		return _average_lrgb(colors, weights);
	}
	const first = colors.shift();
	const xyz = first.get(mode);
	const cnt = [];
	let dx = 0;
	let dy = 0;
	for (let i = 0; i < xyz.length; i++) {
		cnt.push(isNaN(xyz[i]) ? 0 : weights[0]);
		if (mode.charAt(i) === "h") {
			if (!isNaN(xyz[i])) {
				const A = (xyz[i] / 180) * PI2;
				dx += cos3(A) * weights[0];
				dy += sin2(A) * weights[0];
			}
			xyz[i] = 0;
		} else {
			xyz[i] = (xyz[i] || 0) * weights[0];
		}
	}
	let alpha = first.alpha() * weights[0];
	colors.forEach((c, ci) => {
		const xyz2 = c.get(mode);
		alpha += c.alpha() * weights[ci + 1];
		for (let i = 0; i < xyz.length; i++) {
			if (!isNaN(xyz2[i])) {
				cnt[i] += weights[ci + 1];
				if (mode.charAt(i) === "h") {
					const A = (xyz2[i] / 180) * PI2;
					dx += cos3(A) * weights[ci + 1];
					dy += sin2(A) * weights[ci + 1];
				} else {
					xyz[i] += xyz2[i] * weights[ci + 1];
				}
			}
		}
	});
	for (let i = 0; i < xyz.length; i++) {
		if (mode.charAt(i) === "h") {
			let A = (atan22(dy / cnt[i], dx / cnt[i]) / PI2) * 180;
			while (A < 0) A += 360;
			while (A >= 360) A -= 360;
			xyz[i] = A;
		} else {
			xyz[i] = xyz[i] / cnt[i];
		}
	}
	alpha /= l;
	return new Color_default(xyz, mode).alpha(alpha > 0.99999 ? 1 : alpha, true);
};
/** @line 6 */
(t, r = "lrgb", e = null) => {
	let o = t.length;
	e || (e = Array.from(new Array(o)).map(() => 1));
	let n =
		o /
		e.reduce(function (d, u) {
			return d + u;
		});
	if (
		(e.forEach((d, u) => {
			e[u] *= n;
		}),
		(t = t.map((d) => new a(d))),
		r === "lrgb")
	)
		return Io(t, e);
	let c = t.shift(),
		f = c.get(r),
		i = [],
		l = 0,
		s = 0;
	for (let d = 0; d < f.length; d++)
		if ((i.push(isNaN(f[d]) ? 0 : e[0]), r.charAt(d) === "h")) {
			if (!isNaN(f[d])) {
				let u = (f[d] / 180) * or;
				((l += Dr(u) * e[0]), (s += Kr(u) * e[0]));
			}
			f[d] = 0;
		} else f[d] = (f[d] || 0) * e[0];
	let p = c.alpha() * e[0];
	t.forEach((d, u) => {
		let k = d.get(r);
		p += d.alpha() * e[u + 1];
		for (let A = 0; A < f.length; A++)
			if (!isNaN(k[A]))
				if (((i[A] += e[u + 1]), r.charAt(A) === "h")) {
					let R = (k[A] / 180) * or;
					((l += Dr(R) * e[u + 1]), (s += Kr(R) * e[u + 1]));
				} else f[A] += k[A] * e[u + 1];
	});
	for (let d = 0; d < f.length; d++)
		if (r.charAt(d) === "h") {
			let u = (Zo(s / i[d], l / i[d]) / or) * 180;
			for (; u < 0;) u += 360;
			for (; u >= 360;) u -= 360;
			f[d] = u;
		} else f[d] = f[d] / i[d];
	return ((p /= o), new a(f, r).alpha(p > 0.99999 ? 1 : p, !0));
};
/** @line 6 */
(e, t = "lrgb", r = null) => {
	let a = e.length;
	r || (r = Array.from(Array(a)).map(() => 1));
	let n =
		a /
		r.reduce(function (e, t) {
			return e + t;
		});
	if (
		(r.forEach((e, t) => {
			r[t] *= n;
		}),
		(e = e.map((e) => new _(e))),
		"lrgb" === t)
	)
		return eC(e, r);
	let l = e.shift(),
		f = l.get(t),
		o = [],
		c = 0,
		i = 0;
	for (let e = 0; e < f.length; e++)
		if ((o.push(isNaN(f[e]) ? 0 : r[0]), "h" === t.charAt(e))) {
			if (!isNaN(f[e])) {
				let t = (f[e] / 180) * e$;
				((c += eO(t) * r[0]), (i += eP(t) * r[0]));
			}
			f[e] = 0;
		} else f[e] = (f[e] || 0) * r[0];
	let s = l.alpha() * r[0];
	e.forEach((e, a) => {
		let n = e.get(t);
		s += e.alpha() * r[a + 1];
		for (let e = 0; e < f.length; e++)
			if (!isNaN(n[e]))
				if (((o[e] += r[a + 1]), "h" === t.charAt(e))) {
					let t = (n[e] / 180) * e$;
					((c += eO(t) * r[a + 1]), (i += eP(t) * r[a + 1]));
				} else f[e] += n[e] * r[a + 1];
	});
	for (let e = 0; e < f.length; e++)
		if ("h" === t.charAt(e)) {
			let t = (eR(i / o[e], c / o[e]) / e$) * 180;
			for (; t < 0;) t += 360;
			for (; t >= 360;) t -= 360;
			f[e] = t;
		} else f[e] = f[e] / o[e];
	return ((s /= a), new _(f, t).alpha(s > 0.99999 ? 1 : s, !0));
};
/** @line 44 */
(c, ci) => {
	const xyz2 = c.get(mode);
	alpha += c.alpha() * weights[ci + 1];
	for (let i = 0; i < xyz.length; i++) {
		if (!isNaN(xyz2[i])) {
			cnt[i] += weights[ci + 1];
			if (mode.charAt(i) === "h") {
				const A = (xyz2[i] / 180) * PI2;
				dx += cos3(A) * weights[ci + 1];
				dy += sin2(A) * weights[ci + 1];
			} else {
				xyz[i] += xyz2[i] * weights[ci + 1];
			}
		}
	}
};
/** @line 44 */
(d, u) => {
	let k = d.get(r);
	p += d.alpha() * e[u + 1];
	for (let A = 0; A < f.length; A++)
		if (!isNaN(k[A]))
			if (((i[A] += e[u + 1]), r.charAt(A) === "h")) {
				let R = (k[A] / 180) * or;
				((l += Dr(R) * e[u + 1]), (s += Kr(R) * e[u + 1]));
			} else f[A] += k[A] * e[u + 1];
};
/** @line 44 */
(e, a) => {
	let n = e.get(t);
	s += e.alpha() * r[a + 1];
	for (let e = 0; e < f.length; e++)
		if (!isNaN(n[e]))
			if (((o[e] += r[a + 1]), "h" === t.charAt(e))) {
				let t = (n[e] / 180) * e$;
				((c += eO(t) * r[a + 1]), (i += eP(t) * r[a + 1]));
			} else f[e] += n[e] * r[a + 1];
};
/** @line 75 */
(colors, weights) => {
	const l = colors.length;
	const xyz = [0, 0, 0, 0];
	for (let i = 0; i < colors.length; i++) {
		const col = colors[i];
		const f = weights[i] / l;
		const rgb3 = col._rgb;
		xyz[0] += pow3(rgb3[0], 2) * f;
		xyz[1] += pow3(rgb3[1], 2) * f;
		xyz[2] += pow3(rgb3[2], 2) * f;
		xyz[3] += rgb3[3] * f;
	}
	xyz[0] = sqrt4(xyz[0]);
	xyz[1] = sqrt4(xyz[1]);
	xyz[2] = sqrt4(xyz[2]);
	if (xyz[3] > 0.9999999) xyz[3] = 1;
	return new Color_default(clip_rgb_default(xyz));
};
/** @line 75 */
(t, r) => {
	let e = t.length,
		o = [0, 0, 0, 0];
	for (let n = 0; n < t.length; n++) {
		let c = t[n],
			f = r[n] / e,
			i = c._rgb;
		((o[0] += rr(i[0], 2) * f),
			(o[1] += rr(i[1], 2) * f),
			(o[2] += rr(i[2], 2) * f),
			(o[3] += i[3] * f));
	}
	return (
		(o[0] = er(o[0])),
		(o[1] = er(o[1])),
		(o[2] = er(o[2])),
		o[3] > 0.9999999 && (o[3] = 1),
		new a(ct(o))
	);
};
/**
 * @package chroma-js
 * @version 3.3.0
 * @source https://unpkg.com/chroma-js@3.3.0/src/generator/bezier.js
 * @license (BSD-3-Clause AND Apache-2.0)
 */
/** @line 11 */
(function (n) {
	let row = [1, 1];
	for (let i = 1; i < n; i++) {
		let newrow = [1];
		for (let j = 1; j <= row.length; j++) {
			newrow[j] = (row[j] || 0) + row[j - 1];
		}
		row = newrow;
	}
	return row;
});
/** @line 11 */
(function (t) {
	let r = [1, 1];
	for (let e = 1; e < t; e++) {
		let o = [1];
		for (let n = 1; n <= r.length; n++) o[n] = (r[n] || 0) + r[n - 1];
		r = o;
	}
	return r;
});
/** @line 23 */
(function (colors) {
	let I, lab0, lab1, lab22;
	colors = colors.map((c) => new Color_default(c));
	if (colors.length === 2) {
		[lab0, lab1] = colors.map((c) => c.lab());
		I = function (t) {
			const lab3 = [0, 1, 2].map((i) => lab0[i] + t * (lab1[i] - lab0[i]));
			return new Color_default(lab3, "lab");
		};
	} else if (colors.length === 3) {
		[lab0, lab1, lab22] = colors.map((c) => c.lab());
		I = function (t) {
			const lab3 = [0, 1, 2].map(
				(i) => (1 - t) * (1 - t) * lab0[i] + 2 * (1 - t) * t * lab1[i] + t * t * lab22[i],
			);
			return new Color_default(lab3, "lab");
		};
	} else if (colors.length === 4) {
		let lab3;
		[lab0, lab1, lab22, lab3] = colors.map((c) => c.lab());
		I = function (t) {
			const lab4 = [0, 1, 2].map(
				(i) =>
					(1 - t) * (1 - t) * (1 - t) * lab0[i] +
					3 * (1 - t) * (1 - t) * t * lab1[i] +
					3 * (1 - t) * t * t * lab22[i] +
					t * t * t * lab3[i],
			);
			return new Color_default(lab4, "lab");
		};
	} else if (colors.length >= 5) {
		let labs, row, n;
		labs = colors.map((c) => c.lab());
		n = colors.length - 1;
		row = binom_row(n);
		I = function (t) {
			const u = 1 - t;
			const lab3 = [0, 1, 2].map((i) =>
				labs.reduce((sum, el, j) => sum + row[j] * u ** (n - j) * t ** j * el[i], 0),
			);
			return new Color_default(lab3, "lab");
		};
	} else {
		throw new RangeError("No point in running bezier with only one color.");
	}
	return I;
});
/** @line 23 */
(function (t) {
	let r, e, o, n;
	if (((t = t.map((c) => new a(c))), t.length === 2))
		(([e, o] = t.map((c) => c.lab())),
			(r = function (c) {
				let f = [0, 1, 2].map((i) => e[i] + c * (o[i] - e[i]));
				return new a(f, "lab");
			}));
	else if (t.length === 3)
		(([e, o, n] = t.map((c) => c.lab())),
			(r = function (c) {
				let f = [0, 1, 2].map(
					(i) => (1 - c) * (1 - c) * e[i] + 2 * (1 - c) * c * o[i] + c * c * n[i],
				);
				return new a(f, "lab");
			}));
	else if (t.length === 4) {
		let c;
		(([e, o, n, c] = t.map((f) => f.lab())),
			(r = function (f) {
				let i = [0, 1, 2].map(
					(l) =>
						(1 - f) * (1 - f) * (1 - f) * e[l] +
						3 * (1 - f) * (1 - f) * f * o[l] +
						3 * (1 - f) * f * f * n[l] +
						f * f * f * c[l],
				);
				return new a(i, "lab");
			}));
	} else if (t.length >= 5) {
		let c, f, i;
		((c = t.map((l) => l.lab())),
			(i = t.length - 1),
			(f = Do(i)),
			(r = function (l) {
				let s = 1 - l,
					p = [0, 1, 2].map((d) =>
						c.reduce((u, k, A) => u + f[A] * s ** (i - A) * l ** A * k[d], 0),
					);
				return new a(p, "lab");
			}));
	} else throw new RangeError("No point in running bezier with only one color.");
	return r;
});
/** @line 23 */
(function (e) {
	let t, r, a, n;
	if (2 === (e = e.map((e) => new _(e))).length)
		(([r, a] = e.map((e) => e.lab())),
			(t = function (e) {
				return new _(
					[0, 1, 2].map((t) => r[t] + e * (a[t] - r[t])),
					"lab",
				);
			}));
	else if (3 === e.length)
		(([r, a, n] = e.map((e) => e.lab())),
			(t = function (e) {
				return new _(
					[0, 1, 2].map((t) => (1 - e) * (1 - e) * r[t] + 2 * (1 - e) * e * a[t] + e * e * n[t]),
					"lab",
				);
			}));
	else if (4 === e.length) {
		let l;
		(([r, a, n, l] = e.map((e) => e.lab())),
			(t = function (e) {
				return new _(
					[0, 1, 2].map(
						(t) =>
							(1 - e) * (1 - e) * (1 - e) * r[t] +
							3 * (1 - e) * (1 - e) * e * a[t] +
							3 * (1 - e) * e * e * n[t] +
							e * e * e * l[t],
					),
					"lab",
				);
			}));
	} else if (e.length >= 5) {
		let r, a, n;
		((r = e.map((e) => e.lab())),
			(a = eq((n = e.length - 1))),
			(t = function (e) {
				let t = 1 - e;
				return new _(
					[0, 1, 2].map((l) => r.reduce((r, f, o) => r + a[o] * t ** (n - o) * e ** o * f[l], 0)),
					"lab",
				);
			}));
	} else throw RangeError("No point in running bezier with only one color.");
	return t;
});
/** @line 29 */
(function (t) {
	const lab3 = [0, 1, 2].map((i) => lab0[i] + t * (lab1[i] - lab0[i]));
	return new Color_default(lab3, "lab");
});
/** @line 29 */
(function (e) {
	return new _(
		[0, 1, 2].map((t) => r[t] + e * (a[t] - r[t])),
		"lab",
	);
});
/** @line 36 */
(function (t) {
	const lab3 = [0, 1, 2].map(
		(i) => (1 - t) * (1 - t) * lab0[i] + 2 * (1 - t) * t * lab1[i] + t * t * lab22[i],
	);
	return new Color_default(lab3, "lab");
});
/** @line 36 */
(function (e) {
	return new _(
		[0, 1, 2].map((t) => (1 - e) * (1 - e) * r[t] + 2 * (1 - e) * e * a[t] + e * e * n[t]),
		"lab",
	);
});
/** @line 38 */
(i) => (1 - t) * (1 - t) * lab0[i] + 2 * (1 - t) * t * lab1[i] + t * t * lab22[i];
/** @line 49 */
(function (t) {
	const lab4 = [0, 1, 2].map(
		(i) =>
			(1 - t) * (1 - t) * (1 - t) * lab0[i] +
			3 * (1 - t) * (1 - t) * t * lab1[i] +
			3 * (1 - t) * t * t * lab22[i] +
			t * t * t * lab3[i],
	);
	return new Color_default(lab4, "lab");
});
/** @line 49 */
(function (e) {
	return new _(
		[0, 1, 2].map(
			(t) =>
				(1 - e) * (1 - e) * (1 - e) * r[t] +
				3 * (1 - e) * (1 - e) * e * a[t] +
				3 * (1 - e) * e * e * n[t] +
				e * e * e * l[t],
		),
		"lab",
	);
});
/** @line 51 */
(i) =>
	(1 - t) * (1 - t) * (1 - t) * lab0[i] +
	3 * (1 - t) * (1 - t) * t * lab1[i] +
	3 * (1 - t) * t * t * lab22[i] +
	t * t * t * lab3[i];
/** @line 65 */
(function (t) {
	const u = 1 - t;
	const lab3 = [0, 1, 2].map((i) =>
		labs.reduce((sum, el, j) => sum + row[j] * u ** (n - j) * t ** j * el[i], 0),
	);
	return new Color_default(lab3, "lab");
});
/** @line 65 */
(function (l) {
	let s = 1 - l,
		p = [0, 1, 2].map((d) => c.reduce((u, k, A) => u + f[A] * s ** (i - A) * l ** A * k[d], 0));
	return new a(p, "lab");
});
/** @line 65 */
(function (e) {
	let t = 1 - e;
	return new _(
		[0, 1, 2].map((l) => r.reduce((r, f, o) => r + a[o] * t ** (n - o) * e ** o * f[l], 0)),
		"lab",
	);
});
/** @line 67 */
(i) => labs.reduce((sum, el, j) => sum + row[j] * u ** (n - j) * t ** j * el[i], 0);
/**
 * @package chroma-js
 * @version 3.3.0
 * @source https://unpkg.com/chroma-js@3.3.0/src/generator/blend.js
 * @license (BSD-3-Clause AND Apache-2.0)
 */
/** @line 17 */
(f) => (bottom, top) => {
	const c0 = chroma_default(top).rgba();
	const c1 = chroma_default(bottom).rgba();
	c0[3] = limit_default(c0[3], 0, 1);
	c1[3] = limit_default(c1[3], 0, 1);
	const alpha = c0[3] + c1[3] * (1 - c0[3]);
	if (alpha === 0) return chroma_default.rgb(0, 0, 0, 0);
	if (c0[3] === 0) return chroma_default.rgb(c1);
	if (c1[3] === 0) return chroma_default.rgb(c0);
	const out = f(c0, c1);
	if (c0[3] === 1 && c1[3] === 1) return chroma_default.rgb(out);
	for (let i = 0; i < 3; i++) {
		out[i] =
			(c0[3] * (1 - c1[3]) * c0[i] +
				c0[3] * c1[3] * limit_default(out[i], 0, 255) +
				(1 - c0[3]) * c1[3] * c1[i]) /
			alpha;
	}
	return chroma_default.rgb(...out, alpha);
};
/** @line 17 */
(t) => (r, e) => {
	let o = x(e).rgba(),
		n = x(r).rgba();
	((o[3] = G(o[3], 0, 1)), (n[3] = G(n[3], 0, 1)));
	let c = o[3] + n[3] * (1 - o[3]);
	if (c === 0) return x.rgb(0, 0, 0, 0);
	if (o[3] === 0) return x.rgb(n);
	if (n[3] === 0) return x.rgb(o);
	let f = t(o, n);
	if (o[3] === 1 && n[3] === 1) return x.rgb(f);
	for (let i = 0; i < 3; i++)
		f[i] =
			(o[3] * (1 - n[3]) * o[i] + o[3] * n[3] * G(f[i], 0, 255) + (1 - o[3]) * n[3] * n[i]) / c;
	return x.rgb(...f, c);
};
/** @line 17 */
(bottom, top) => {
	const c0 = chroma_default(top).rgba();
	const c1 = chroma_default(bottom).rgba();
	c0[3] = limit_default(c0[3], 0, 1);
	c1[3] = limit_default(c1[3], 0, 1);
	const alpha = c0[3] + c1[3] * (1 - c0[3]);
	if (alpha === 0) return chroma_default.rgb(0, 0, 0, 0);
	if (c0[3] === 0) return chroma_default.rgb(c1);
	if (c1[3] === 0) return chroma_default.rgb(c0);
	const out = f(c0, c1);
	if (c0[3] === 1 && c1[3] === 1) return chroma_default.rgb(out);
	for (let i = 0; i < 3; i++) {
		out[i] =
			(c0[3] * (1 - c1[3]) * c0[i] +
				c0[3] * c1[3] * limit_default(out[i], 0, 255) +
				(1 - c0[3]) * c1[3] * c1[i]) /
			alpha;
	}
	return chroma_default.rgb(...out, alpha);
};
/** @line 17 */
(r, e) => {
	let o = x(e).rgba(),
		n = x(r).rgba();
	((o[3] = G(o[3], 0, 1)), (n[3] = G(n[3], 0, 1)));
	let c = o[3] + n[3] * (1 - o[3]);
	if (c === 0) return x.rgb(0, 0, 0, 0);
	if (o[3] === 0) return x.rgb(n);
	if (n[3] === 0) return x.rgb(o);
	let f = t(o, n);
	if (o[3] === 1 && n[3] === 1) return x.rgb(f);
	for (let i = 0; i < 3; i++)
		f[i] =
			(o[3] * (1 - n[3]) * o[i] + o[3] * n[3] * G(f[i], 0, 255) + (1 - o[3]) * n[3] * n[i]) / c;
	return x.rgb(...f, c);
};
/** @line 41 */
(f) => (c0, c1) => {
	const out = [];
	out[0] = f(c0[0], c1[0]);
	out[1] = f(c0[1], c1[1]);
	out[2] = f(c0[2], c1[2]);
	return out;
};
/** @line 41 */
(t) => (r, e) => {
	let o = [];
	return ((o[0] = t(r[0], e[0])), (o[1] = t(r[1], e[1])), (o[2] = t(r[2], e[2])), o);
};
/** @line 41 */
(c0, c1) => {
	const out = [];
	out[0] = f(c0[0], c1[0]);
	out[1] = f(c0[1], c1[1]);
	out[2] = f(c0[2], c1[2]);
	return out;
};
/** @line 41 */
(r, e) => {
	let o = [];
	return ((o[0] = t(r[0], e[0])), (o[1] = t(r[1], e[1])), (o[2] = t(r[2], e[2])), o);
};
/** @line 54 */
(a, b) => (b < 128 ? (2 * a * b) / 255 : 255 * (1 - 2 * (1 - a / 255) * (1 - b / 255)));
/** @line 58 */
(a, b) => {
	if (a === 255) return 255;
	a = (255 * (b / 255)) / (1 - a / 255);
	return a > 255 ? 255 : a;
};
/** @line 58 */
(t, r) => (t === 255 ? 255 : ((t = (255 * (r / 255)) / (1 - t / 255)), t > 255 ? 255 : t));
/**
 * @package chroma-js
 * @version 3.3.0
 * @source https://unpkg.com/chroma-js@3.3.0/src/generator/cubehelix.js
 * @license (BSD-3-Clause AND Apache-2.0)
 */
/** @line 8 */
(function lr(t = 300, r = -1.5, e = 1, o = 1, n = [0, 1]) {
	let c = 0,
		f;
	h(n) === "array" ? (f = n[1] - n[0]) : ((f = 0), (n = [n, n]));
	let i = function (l) {
		let s = W * ((t + 120) / 360 + r * l),
			p = en(n[0] + f * l, o),
			u = ((c !== 0 ? e[0] + l * c : e) * p * (1 - p)) / 2,
			k = nn(s),
			A = on(s),
			R = p + u * (-0.14861 * k + 1.78277 * A),
			_ = p + u * (-0.29227 * k - 0.90649 * A),
			y = p + u * (1.97294 * k);
		return x(ct([R * 255, _ * 255, y * 255, 1]));
	};
	return (
		(i.start = function (l) {
			return l == null ? t : ((t = l), i);
		}),
		(i.rotations = function (l) {
			return l == null ? r : ((r = l), i);
		}),
		(i.gamma = function (l) {
			return l == null ? o : ((o = l), i);
		}),
		(i.hue = function (l) {
			return l == null
				? e
				: ((e = l), h(e) === "array" ? ((c = e[1] - e[0]), c === 0 && (e = e[1])) : (c = 0), i);
		}),
		(i.lightness = function (l) {
			return l == null
				? n
				: (h(l) === "array" ? ((n = l), (f = l[1] - l[0])) : ((n = [l, l]), (f = 0)), i);
		}),
		(i.scale = () => x.scale(i)),
		i.hue(e),
		i
	);
});
/** @line 23 */
(function (fract) {
	const a = TWOPI * ((start + 120) / 360 + rotations * fract);
	const l = pow5(lightness[0] + dl * fract, gamma);
	const h = dh !== 0 ? hue[0] + fract * dh : hue;
	const amp = (h * l * (1 - l)) / 2;
	const cos_a = cos4(a);
	const sin_a = sin3(a);
	const r = l + amp * (-0.14861 * cos_a + 1.78277 * sin_a);
	const g = l + amp * (-0.29227 * cos_a - 0.90649 * sin_a);
	const b = l + amp * (1.97294 * cos_a);
	return chroma_default(clip_rgb_default([r * 255, g * 255, b * 255, 1]));
});
/** @line 23 */
(function (l) {
	let s = W * ((t + 120) / 360 + r * l),
		p = en(n[0] + f * l, o),
		u = ((c !== 0 ? e[0] + l * c : e) * p * (1 - p)) / 2,
		k = nn(s),
		A = on(s),
		R = p + u * (-0.14861 * k + 1.78277 * A),
		_ = p + u * (-0.29227 * k - 0.90649 * A),
		y = p + u * (1.97294 * k);
	return x(ct([R * 255, _ * 255, y * 255, 1]));
});
/** @line 56 */
(function (h) {
	if (h == null) {
		return hue;
	}
	hue = h;
	if (type_default(hue) === "array") {
		dh = hue[1] - hue[0];
		if (dh === 0) {
			hue = hue[1];
		}
	} else {
		dh = 0;
	}
	return f;
});
/** @line 56 */
(function (l) {
	return l == null
		? e
		: ((e = l), h(e) === "array" ? ((c = e[1] - e[0]), c === 0 && (e = e[1])) : (c = 0), i);
});
/** @line 56 */
(function (e) {
	return null == e
		? r
		: ("array" === i((r = e)) ? 0 == (l = r[1] - r[0]) && (r = r[1]) : (l = 0), c);
});
/** @line 71 */
(function (h) {
	if (h == null) {
		return lightness;
	}
	if (type_default(h) === "array") {
		lightness = h;
		dl = h[1] - h[0];
	} else {
		lightness = [h, h];
		dl = 0;
	}
	return f;
});
/** @line 71 */
(function (l) {
	return l == null
		? n
		: (h(l) === "array" ? ((n = l), (f = l[1] - l[0])) : ((n = [l, l]), (f = 0)), i);
});
/** @line 71 */
(function (e) {
	return null == e
		? n
		: ("array" === i(e) ? ((n = e), (f = e[1] - e[0])) : ((n = [e, e]), (f = 0)), c);
});
/**
 * @package chroma-js
 * @version 3.3.0
 * @source https://unpkg.com/chroma-js@3.3.0/src/generator/mix.js
 * @license (BSD-3-Clause AND Apache-2.0)
 */
/** @line 5 */
(col1, col2, f = 0.5, ...rest) => {
	let mode = rest[0] || "lrgb";
	if (!interpolator_default[mode] && !rest.length) {
		mode = Object.keys(interpolator_default)[0];
	}
	if (!interpolator_default[mode]) {
		throw new Error(`interpolation mode ${mode} is not defined`);
	}
	if (type_default(col1) !== "object") col1 = new Color_default(col1);
	if (type_default(col2) !== "object") col2 = new Color_default(col2);
	return interpolator_default[mode](col1, col2, f).alpha(
		col1.alpha() + f * (col2.alpha() - col1.alpha()),
	);
};
/** @line 5 */
(t, r, e = 0.5, ...o) => {
	let n = o[0] || "lrgb";
	if ((!v[n] && !o.length && (n = Object.keys(v)[0]), !v[n]))
		throw new Error(`interpolation mode ${n} is not defined`);
	return (
		h(t) !== "object" && (t = new a(t)),
		h(r) !== "object" && (r = new a(r)),
		v[n](t, r, e).alpha(t.alpha() + e * (r.alpha() - t.alpha()))
	);
};
/** @line 5 */
(e, t, r = 0.5, ...a) => {
	let n = a[0] || "lrgb";
	if ((I[n] || a.length || (n = Object.keys(I)[0]), !I[n]))
		throw Error(`interpolation mode ${n} is not defined`);
	return (
		"object" !== i(e) && (e = new _(e)),
		"object" !== i(t) && (t = new _(t)),
		I[n](e, t, r).alpha(e.alpha() + r * (t.alpha() - e.alpha()))
	);
};
/**
 * @package chroma-js
 * @version 3.3.0
 * @source https://unpkg.com/chroma-js@3.3.0/src/generator/random.js
 * @license (BSD-3-Clause AND Apache-2.0)
 */
/** @line 10 */
(rng = random) => {
	let code = "#";
	for (let i = 0; i < 6; i++) {
		code += digits.charAt(floor3(rng() * 16));
	}
	return new Color_default(code, "hex");
};
/** @line 10 */
(t = ln) => {
	let r = "#";
	for (let e = 0; e < 6; e++) r += fn.charAt(cn(t() * 16));
	return new a(r, "hex");
};
/** @line 10 */
(e = eJ) => {
	let t = "#";
	for (let r = 0; r < 6; r++) t += "0123456789abcdef".charAt(eH(16 * e()));
	return new _(t, "hex");
};
/**
 * @package chroma-js
 * @version 3.3.0
 * @source https://unpkg.com/chroma-js@3.3.0/src/generator/scale.js
 * @license (BSD-3-Clause AND Apache-2.0)
 */
/** @line 9 */
(function et(t) {
	let r = "rgb",
		e = x("#ccc"),
		o = 0,
		n = [0, 1],
		c = [0, 1],
		f = [],
		i = [0, 0],
		l = !1,
		s = null,
		p = [],
		d = !1,
		u = 0,
		k = 1,
		A = !1,
		R = {},
		_ = !0,
		y = 1,
		S = function (m) {
			if (
				((m = m || ["#fff", "#000"]),
				m &&
					h(m) === "string" &&
					x.brewer &&
					x.brewer[m.toLowerCase()] &&
					(m = x.brewer[m.toLowerCase()]),
				h(m) === "array")
			) {
				(m.length === 1 && (m = [m[0], m[0]]), (m = m.slice(0)));
				for (let w = 0; w < m.length; w++) m[w] = x(m[w]);
				f.length = 0;
				for (let w = 0; w < m.length; w++) f.push(w / (m.length - 1));
			}
			return (U(), (p = m));
		},
		z = function (m) {
			if (l != null) {
				let w = l.length - 1,
					M = 0;
				for (; M < w && m >= l[M];) M++;
				return M - 1;
			}
			return 0;
		},
		j = (m) => m,
		T = (m) => m,
		X = function (m, w) {
			let M, C;
			if ((w == null && (w = !1), isNaN(m) || m === null)) return e;
			(w
				? (C = m)
				: l && l.length > 2
					? (C = z(m) / (l.length - 2))
					: k !== u
						? (C = (m - u) / (k - u))
						: (C = 1),
				(C = T(C)),
				w || (C = j(C)),
				y !== 1 && (C = Wo(G(C, 0, 1), y)),
				(C = i[0] + C * (1 - i[0] - i[1])),
				(C = G(C, 0, 1)));
			let L = Math.floor(C * 1e4);
			if (_ && R[L]) M = R[L];
			else {
				if (h(p) === "array")
					for (let N = 0; N < f.length; N++) {
						let $ = f[N];
						if (C <= $) {
							M = p[N];
							break;
						}
						if (C >= $ && N === f.length - 1) {
							M = p[N];
							break;
						}
						if (C > $ && C < f[N + 1]) {
							((C = (C - $) / (f[N + 1] - $)), (M = x.interpolate(p[N], p[N + 1], C, r)));
							break;
						}
					}
				else h(p) === "function" && (M = p(C));
				_ && (R[L] = M);
			}
			return M;
		};
	var U = () => (R = {});
	S(t);
	let E = function (m) {
		let w = x(X(m));
		return d && w[d] ? w[d]() : w;
	};
	return (
		(E.classes = function (m) {
			if (m != null) {
				if (h(m) === "array") ((s = null), (l = m), (n = [m[0], m[m.length - 1]]));
				else {
					s = m;
					let w = x.analyze(n);
					m === 0 ? (l = [w.min, w.max]) : (l = x.limits(w, "e", m));
				}
				return E;
			}
			return l;
		}),
		(E.domain = function (m) {
			if (!arguments.length) return c;
			((c = m.slice(0)), (u = m[0]), (k = m[m.length - 1]), (f = []));
			let w = p.length;
			if (m.length === w && u !== k) for (let M of Array.from(m)) f.push((M - u) / (k - u));
			else {
				for (let M = 0; M < w; M++) f.push(M / (w - 1));
				if (m.length > 2) {
					let M = m.map((L, N) => N / (m.length - 1)),
						C = m.map((L) => (L - u) / (k - u));
					C.every((L, N) => M[N] === L) ||
						(T = (L) => {
							if (L <= 0 || L >= 1) return L;
							let N = 0;
							for (; L >= C[N + 1];) N++;
							let $ = (L - C[N]) / (C[N + 1] - C[N]);
							return M[N] + $ * (M[N + 1] - M[N]);
						});
				}
			}
			return ((n = [u, k]), s !== null && E.classes(s), E);
		}),
		(E.mode = function (m) {
			return arguments.length ? ((r = m), U(), E) : r;
		}),
		(E.range = function (m, w) {
			return (S(m, w), E);
		}),
		(E.out = function (m) {
			return ((d = m), E);
		}),
		(E.spread = function (m) {
			return arguments.length ? ((o = m), E) : o;
		}),
		(E.correctLightness = function (m) {
			return (
				m == null && (m = !0),
				(A = m),
				U(),
				A
					? (j = function (w) {
							let M = X(0, !0).lab()[0],
								C = X(1, !0).lab()[0],
								L = M > C,
								N = X(w, !0).lab()[0],
								$ = M + (C - M) * w,
								ft = N - $,
								xt = 0,
								kt = 1,
								Dt = 20;
							for (; Math.abs(ft) > 0.01 && Dt-- > 0;)
								(function () {
									return (
										L && (ft *= -1),
										ft < 0 ? ((xt = w), (w += (kt - w) * 0.5)) : ((kt = w), (w += (xt - w) * 0.5)),
										(N = X(w, !0).lab()[0]),
										(ft = N - $)
									);
								})();
							return w;
						})
					: (j = (w) => w),
				E
			);
		}),
		(E.padding = function (m) {
			return m != null ? (h(m) === "number" && (m = [m, m]), (i = m), E) : i;
		}),
		(E.colors = function (m, w) {
			arguments.length < 2 && (w = "hex");
			let M = [];
			if (arguments.length === 0) M = p.slice(0);
			else if (m === 1) M = [E(0.5)];
			else if (m > 1) {
				let C = n[0],
					L = n[1] - C;
				M = qo(0, m, !1).map((N) => E(C + (N / (m - 1)) * L));
			} else {
				t = [];
				let C = [];
				if (l && l.length > 2)
					for (let L = 1, N = l.length, $ = 1 <= N; $ ? L < N : L > N; $ ? L++ : L--)
						C.push((l[L - 1] + l[L]) * 0.5);
				else C = n;
				M = C.map((L) => E(L));
			}
			return (x[w] && (M = M.map((C) => C[w]())), M);
		}),
		(E.cache = function (m) {
			return m != null ? ((_ = m), E) : _;
		}),
		(E.gamma = function (m) {
			return m != null ? ((y = m), E) : y;
		}),
		(E.nodata = function (m) {
			return m != null ? ((e = x(m)), E) : e;
		}),
		E
	);
});
/** @line 32 */
(function (colors2) {
	colors2 = colors2 || ["#fff", "#000"];
	if (
		colors2 &&
		type_default(colors2) === "string" &&
		chroma_default.brewer &&
		chroma_default.brewer[colors2.toLowerCase()]
	) {
		colors2 = chroma_default.brewer[colors2.toLowerCase()];
	}
	if (type_default(colors2) === "array") {
		if (colors2.length === 1) {
			colors2 = [colors2[0], colors2[0]];
		}
		colors2 = colors2.slice(0);
		for (let c = 0; c < colors2.length; c++) {
			colors2[c] = chroma_default(colors2[c]);
		}
		_pos.length = 0;
		for (let c = 0; c < colors2.length; c++) {
			_pos.push(c / (colors2.length - 1));
		}
	}
	resetCache();
	return (_colors = colors2);
});
/** @line 32 */
(function (m) {
	if (
		((m = m || ["#fff", "#000"]),
		m &&
			h(m) === "string" &&
			x.brewer &&
			x.brewer[m.toLowerCase()] &&
			(m = x.brewer[m.toLowerCase()]),
		h(m) === "array")
	) {
		(m.length === 1 && (m = [m[0], m[0]]), (m = m.slice(0)));
		for (let w = 0; w < m.length; w++) m[w] = x(m[w]);
		f.length = 0;
		for (let w = 0; w < m.length; w++) f.push(w / (m.length - 1));
	}
	return (U(), (p = m));
});
/** @line 63 */
(function (value) {
	if (_classes != null) {
		const n = _classes.length - 1;
		let i = 0;
		while (i < n && value >= _classes[i]) {
			i++;
		}
		return i - 1;
	}
	return 0;
});
/** @line 63 */
(function (m) {
	if (l != null) {
		let w = l.length - 1,
			M = 0;
		for (; M < w && m >= l[M];) M++;
		return M - 1;
	}
	return 0;
});
/** @line 63 */
(function (e) {
	if (null != s) {
		let t = s.length - 1,
			r = 0;
		for (; r < t && e >= s[r];) r++;
		return r - 1;
	}
	return 0;
});
/** @line 90 */
(function (val, bypassMap) {
	let col, t;
	if (bypassMap == null) {
		bypassMap = false;
	}
	if (isNaN(val) || val === null) {
		return _nacol;
	}
	if (!bypassMap) {
		if (_classes && _classes.length > 2) {
			const c = getClass(val);
			t = c / (_classes.length - 2);
		} else if (_max !== _min) {
			t = (val - _min) / (_max - _min);
		} else {
			t = 1;
		}
	} else {
		t = val;
	}
	t = tMapDomain(t);
	if (!bypassMap) {
		t = tMapLightness(t);
	}
	if (_gamma !== 1) {
		t = pow4(limit_default(t, 0, 1), _gamma);
	}
	t = _padding[0] + t * (1 - _padding[0] - _padding[1]);
	t = limit_default(t, 0, 1);
	const k = Math.floor(t * 1e4);
	if (_useCache && _colorCache[k]) {
		col = _colorCache[k];
	} else {
		if (type_default(_colors) === "array") {
			for (let i = 0; i < _pos.length; i++) {
				const p = _pos[i];
				if (t <= p) {
					col = _colors[i];
					break;
				}
				if (t >= p && i === _pos.length - 1) {
					col = _colors[i];
					break;
				}
				if (t > p && t < _pos[i + 1]) {
					t = (t - p) / (_pos[i + 1] - p);
					col = chroma_default.interpolate(_colors[i], _colors[i + 1], t, _mode);
					break;
				}
			}
		} else if (type_default(_colors) === "function") {
			col = _colors(t);
		}
		if (_useCache) {
			_colorCache[k] = col;
		}
	}
	return col;
});
/** @line 90 */
(function (m, w) {
	let M, C;
	if ((w == null && (w = !1), isNaN(m) || m === null)) return e;
	(w
		? (C = m)
		: l && l.length > 2
			? (C = z(m) / (l.length - 2))
			: k !== u
				? (C = (m - u) / (k - u))
				: (C = 1),
		(C = T(C)),
		w || (C = j(C)),
		y !== 1 && (C = Wo(G(C, 0, 1), y)),
		(C = i[0] + C * (1 - i[0] - i[1])),
		(C = G(C, 0, 1)));
	let L = Math.floor(C * 1e4);
	if (_ && R[L]) M = R[L];
	else {
		if (h(p) === "array")
			for (let N = 0; N < f.length; N++) {
				let $ = f[N];
				if (C <= $) {
					M = p[N];
					break;
				}
				if (C >= $ && N === f.length - 1) {
					M = p[N];
					break;
				}
				if (C > $ && C < f[N + 1]) {
					((C = (C - $) / (f[N + 1] - $)), (M = x.interpolate(p[N], p[N + 1], C, r)));
					break;
				}
			}
		else h(p) === "function" && (M = p(C));
		_ && (R[L] = M);
	}
	return M;
});
/** @line 174 */
(function (v) {
	const c = chroma_default(getColor(v));
	if (_out && c[_out]) {
		return c[_out]();
	} else {
		return c;
	}
});
/** @line 183 */
(function (classes) {
	if (classes != null) {
		if (type_default(classes) === "array") {
			_classCount = null;
			_classes = classes;
			_positions = [classes[0], classes[classes.length - 1]];
		} else {
			_classCount = classes;
			const d = chroma_default.analyze(_positions);
			if (classes === 0) {
				_classes = [d.min, d.max];
			} else {
				_classes = chroma_default.limits(d, "e", classes);
			}
		}
		return f;
	}
	return _classes;
});
/** @line 183 */
(function (m) {
	if (m != null) {
		if (h(m) === "array") ((s = null), (l = m), (n = [m[0], m[m.length - 1]]));
		else {
			s = m;
			let w = x.analyze(n);
			m === 0 ? (l = [w.min, w.max]) : (l = x.limits(w, "e", m));
		}
		return E;
	}
	return l;
});
/** @line 203 */
(function (domain) {
	if (!arguments.length) {
		return _domain;
	}
	_domain = domain.slice(0);
	_min = domain[0];
	_max = domain[domain.length - 1];
	_pos = [];
	const k = _colors.length;
	if (domain.length === k && _min !== _max) {
		for (let d of Array.from(domain)) {
			_pos.push((d - _min) / (_max - _min));
		}
	} else {
		for (let c = 0; c < k; c++) {
			_pos.push(c / (k - 1));
		}
		if (domain.length > 2) {
			const tOut = domain.map((d, i) => i / (domain.length - 1));
			const tBreaks = domain.map((d) => (d - _min) / (_max - _min));
			if (!tBreaks.every((val, i) => tOut[i] === val)) {
				tMapDomain = (t) => {
					if (t <= 0 || t >= 1) return t;
					let i = 0;
					while (t >= tBreaks[i + 1]) i++;
					const f2 = (t - tBreaks[i]) / (tBreaks[i + 1] - tBreaks[i]);
					const out = tOut[i] + f2 * (tOut[i + 1] - tOut[i]);
					return out;
				};
			}
		}
	}
	_positions = [_min, _max];
	if (_classCount !== null) {
		f.classes(_classCount);
	}
	return f;
});
/** @line 203 */
(function (m) {
	if (!arguments.length) return c;
	((c = m.slice(0)), (u = m[0]), (k = m[m.length - 1]), (f = []));
	let w = p.length;
	if (m.length === w && u !== k) for (let M of Array.from(m)) f.push((M - u) / (k - u));
	else {
		for (let M = 0; M < w; M++) f.push(M / (w - 1));
		if (m.length > 2) {
			let M = m.map((L, N) => N / (m.length - 1)),
				C = m.map((L) => (L - u) / (k - u));
			C.every((L, N) => M[N] === L) ||
				(T = (L) => {
					if (L <= 0 || L >= 1) return L;
					let N = 0;
					for (; L >= C[N + 1];) N++;
					let $ = (L - C[N]) / (C[N + 1] - C[N]);
					return M[N] + $ * (M[N + 1] - M[N]);
				});
		}
	}
	return ((n = [u, k]), s !== null && E.classes(s), E);
});
/** @line 203 */
(function (e) {
	if (!arguments.length) return l;
	((l = e.slice(0)), (d = e[0]), (g = e[e.length - 1]), (o = []));
	let t = h.length;
	if (e.length === t && d !== g) for (let t of Array.from(e)) o.push((t - d) / (g - d));
	else {
		for (let e = 0; e < t; e++) o.push(e / (t - 1));
		if (e.length > 2) {
			let t = e.map((t, r) => r / (e.length - 1)),
				r = e.map((e) => (e - d) / (g - d));
			r.every((e, r) => t[r] === e) ||
				(_ = (e) => {
					if (e <= 0 || e >= 1) return e;
					let a = 0;
					for (; e >= r[a + 1];) a++;
					let n = (e - r[a]) / (r[a + 1] - r[a]);
					return t[a] + n * (t[a + 1] - t[a]);
				});
		}
	}
	return ((n = [d, g]), null !== u && A.classes(u), A);
});
/** @line 228 */
(t) => {
	if (t <= 0 || t >= 1) return t;
	let i = 0;
	while (t >= tBreaks[i + 1]) i++;
	const f2 = (t - tBreaks[i]) / (tBreaks[i + 1] - tBreaks[i]);
	const out = tOut[i] + f2 * (tOut[i + 1] - tOut[i]);
	return out;
};
/** @line 228 */
(L) => {
	if (L <= 0 || L >= 1) return L;
	let N = 0;
	for (; L >= C[N + 1];) N++;
	let $ = (L - C[N]) / (C[N + 1] - C[N]);
	return M[N] + $ * (M[N + 1] - M[N]);
};
/** @line 274 */
(function (v) {
	if (v == null) {
		v = true;
	}
	_correctLightness = v;
	resetCache();
	if (_correctLightness) {
		tMapLightness = function (t) {
			const L0 = getColor(0, true).lab()[0];
			const L1 = getColor(1, true).lab()[0];
			const pol = L0 > L1;
			let L_actual = getColor(t, true).lab()[0];
			const L_ideal = L0 + (L1 - L0) * t;
			let L_diff = L_actual - L_ideal;
			let t0 = 0;
			let t1 = 1;
			let max_iter = 20;
			while (Math.abs(L_diff) > 0.01 && max_iter-- > 0) {
				(function () {
					if (pol) {
						L_diff *= -1;
					}
					if (L_diff < 0) {
						t0 = t;
						t += (t1 - t) * 0.5;
					} else {
						t1 = t;
						t += (t0 - t) * 0.5;
					}
					L_actual = getColor(t, true).lab()[0];
					return (L_diff = L_actual - L_ideal);
				})();
			}
			return t;
		};
	} else {
		tMapLightness = (t) => t;
	}
	return f;
});
/** @line 274 */
(function (m) {
	return (
		m == null && (m = !0),
		(A = m),
		U(),
		A
			? (j = function (w) {
					let M = X(0, !0).lab()[0],
						C = X(1, !0).lab()[0],
						L = M > C,
						N = X(w, !0).lab()[0],
						$ = M + (C - M) * w,
						ft = N - $,
						xt = 0,
						kt = 1,
						Dt = 20;
					for (; Math.abs(ft) > 0.01 && Dt-- > 0;)
						(function () {
							return (
								L && (ft *= -1),
								ft < 0 ? ((xt = w), (w += (kt - w) * 0.5)) : ((kt = w), (w += (xt - w) * 0.5)),
								(N = X(w, !0).lab()[0]),
								(ft = N - $)
							);
						})();
					return w;
				})
			: (j = (w) => w),
		E
	);
});
/** @line 274 */
(function (e) {
	return (
		null == e && (e = !0),
		(m = e),
		N(),
		(M = m
			? function (e) {
					let t = j(0, !0).lab()[0],
						r = j(1, !0).lab()[0],
						a = t > r,
						n = j(e, !0).lab()[0],
						l = t + (r - t) * e,
						f = n - l,
						o = 0,
						c = 1,
						i = 20;
					for (; Math.abs(f) > 0.01 && i-- > 0;)
						(a && (f *= -1),
							f < 0 ? ((o = e), (e += (c - e) * 0.5)) : ((c = e), (e += (o - e) * 0.5)),
							(f = (n = j(e, !0).lab()[0]) - l));
					return e;
				}
			: (e) => e),
		A
	);
});
/** @line 281 */
(function (t) {
	const L0 = getColor(0, true).lab()[0];
	const L1 = getColor(1, true).lab()[0];
	const pol = L0 > L1;
	let L_actual = getColor(t, true).lab()[0];
	const L_ideal = L0 + (L1 - L0) * t;
	let L_diff = L_actual - L_ideal;
	let t0 = 0;
	let t1 = 1;
	let max_iter = 20;
	while (Math.abs(L_diff) > 0.01 && max_iter-- > 0) {
		(function () {
			if (pol) {
				L_diff *= -1;
			}
			if (L_diff < 0) {
				t0 = t;
				t += (t1 - t) * 0.5;
			} else {
				t1 = t;
				t += (t0 - t) * 0.5;
			}
			L_actual = getColor(t, true).lab()[0];
			return (L_diff = L_actual - L_ideal);
		})();
	}
	return t;
});
/** @line 281 */
(function (w) {
	let M = X(0, !0).lab()[0],
		C = X(1, !0).lab()[0],
		L = M > C,
		N = X(w, !0).lab()[0],
		$ = M + (C - M) * w,
		ft = N - $,
		xt = 0,
		kt = 1,
		Dt = 20;
	for (; Math.abs(ft) > 0.01 && Dt-- > 0;)
		(function () {
			return (
				L && (ft *= -1),
				ft < 0 ? ((xt = w), (w += (kt - w) * 0.5)) : ((kt = w), (w += (xt - w) * 0.5)),
				(N = X(w, !0).lab()[0]),
				(ft = N - $)
			);
		})();
	return w;
});
/** @line 281 */
(function (e) {
	let t = j(0, !0).lab()[0],
		r = j(1, !0).lab()[0],
		a = t > r,
		n = j(e, !0).lab()[0],
		l = t + (r - t) * e,
		f = n - l,
		o = 0,
		c = 1,
		i = 20;
	for (; Math.abs(f) > 0.01 && i-- > 0;)
		(a && (f *= -1),
			f < 0 ? ((o = e), (e += (c - e) * 0.5)) : ((c = e), (e += (o - e) * 0.5)),
			(f = (n = j(e, !0).lab()[0]) - l));
	return e;
});
/** @line 292 */
(function () {
	if (pol) {
		L_diff *= -1;
	}
	if (L_diff < 0) {
		t0 = t;
		t += (t1 - t) * 0.5;
	} else {
		t1 = t;
		t += (t0 - t) * 0.5;
	}
	L_actual = getColor(t, true).lab()[0];
	return (L_diff = L_actual - L_ideal);
});
/** @line 292 */
(function () {
	return (
		L && (ft *= -1),
		ft < 0 ? ((xt = w), (w += (kt - w) * 0.5)) : ((kt = w), (w += (xt - w) * 0.5)),
		(N = X(w, !0).lab()[0]),
		(ft = N - $)
	);
});
/** @line 315 */
(function (p) {
	if (p != null) {
		if (type_default(p) === "number") {
			p = [p, p];
		}
		_padding = p;
		return f;
	} else {
		return _padding;
	}
});
/** @line 327 */
(function (numColors, out) {
	if (arguments.length < 2) {
		out = "hex";
	}
	let result = [];
	if (arguments.length === 0) {
		result = _colors.slice(0);
	} else if (numColors === 1) {
		result = [f(0.5)];
	} else if (numColors > 1) {
		const dm = _positions[0];
		const dd = _positions[1] - dm;
		result = __range__(0, numColors, false).map((i) => f(dm + (i / (numColors - 1)) * dd));
	} else {
		colors = [];
		let samples = [];
		if (_classes && _classes.length > 2) {
			for (
				let i = 1, end = _classes.length, asc = 1 <= end;
				asc ? i < end : i > end;
				asc ? i++ : i--
			) {
				samples.push((_classes[i - 1] + _classes[i]) * 0.5);
			}
		} else {
			samples = _positions;
		}
		result = samples.map((v) => f(v));
	}
	if (chroma_default[out]) {
		result = result.map((c) => c[out]());
	}
	return result;
});
/** @line 327 */
(function (m, w) {
	arguments.length < 2 && (w = "hex");
	let M = [];
	if (arguments.length === 0) M = p.slice(0);
	else if (m === 1) M = [E(0.5)];
	else if (m > 1) {
		let C = n[0],
			L = n[1] - C;
		M = qo(0, m, !1).map((N) => E(C + (N / (m - 1)) * L));
	} else {
		t = [];
		let C = [];
		if (l && l.length > 2)
			for (let L = 1, N = l.length, $ = 1 <= N; $ ? L < N : L > N; $ ? L++ : L--)
				C.push((l[L - 1] + l[L]) * 0.5);
		else C = n;
		M = C.map((L) => E(L));
	}
	return (x[w] && (M = M.map((C) => C[w]())), M);
});
/** @line 398 */
(function __range__(left, right, inclusive) {
	let range = [];
	let ascending = left < right;
	let end = !inclusive ? right : ascending ? right + 1 : right - 1;
	for (let i = left; ascending ? i < end : i > end; ascending ? i++ : i--) {
		range.push(i);
	}
	return range;
});
/** @line 398 */
(function qo(t, r, e) {
	let o = [],
		n = t < r,
		c = e ? (n ? r + 1 : r - 1) : r;
	for (let f = t; n ? f < c : f > c; n ? f++ : f--) o.push(f);
	return o;
});
/** @line 398 */
(function (e, t) {
	let r = [],
		a = 0 < e,
		n = t ? (a ? e + 1 : e - 1) : e;
	for (let e = 0; a ? e < n : e > n; a ? e++ : e--) r.push(e);
	return r;
});
/**
 * @package chroma-js
 * @version 3.3.0
 * @source https://unpkg.com/chroma-js@3.3.0/src/interpolator/_hsx.js
 * @license (BSD-3-Clause AND Apache-2.0)
 */
/** @line 3 */
(col1, col2, f, m) => {
	let xyz0, xyz1;
	if (m === "hsl") {
		xyz0 = col1.hsl();
		xyz1 = col2.hsl();
	} else if (m === "hsv") {
		xyz0 = col1.hsv();
		xyz1 = col2.hsv();
	} else if (m === "hcg") {
		xyz0 = col1.hcg();
		xyz1 = col2.hcg();
	} else if (m === "hsi") {
		xyz0 = col1.hsi();
		xyz1 = col2.hsi();
	} else if (m === "lch" || m === "hcl") {
		m = "hcl";
		xyz0 = col1.hcl();
		xyz1 = col2.hcl();
	} else if (m === "oklch") {
		xyz0 = col1.oklch().reverse();
		xyz1 = col2.oklch().reverse();
	}
	let hue0, hue1, sat0, sat1, lbv0, lbv1;
	if (m.substr(0, 1) === "h" || m === "oklch") {
		[hue0, sat0, lbv0] = xyz0;
		[hue1, sat1, lbv1] = xyz1;
	}
	let sat, hue, lbv, dh;
	if (!isNaN(hue0) && !isNaN(hue1)) {
		if (hue1 > hue0 && hue1 - hue0 > 180) {
			dh = hue1 - (hue0 + 360);
		} else if (hue1 < hue0 && hue0 - hue1 > 180) {
			dh = hue1 + 360 - hue0;
		} else {
			dh = hue1 - hue0;
		}
		hue = hue0 + f * dh;
	} else if (!isNaN(hue0)) {
		hue = hue0;
		if (f < 1 && (lbv1 == 1 || lbv1 == 0) && m != "hsv") sat = sat0;
	} else if (!isNaN(hue1)) {
		hue = hue1;
		if (f > 0 && (lbv0 == 1 || lbv0 == 0) && m != "hsv") sat = sat1;
	} else {
		hue = Number.NaN;
	}
	if (sat === void 0) sat = sat0 + f * (sat1 - sat0);
	lbv = lbv0 + f * (lbv1 - lbv0);
	return m === "oklch"
		? new Color_default([lbv, sat, hue], m)
		: new Color_default([hue, sat, lbv], m);
};
/** @line 3 */
(t, r, e, o) => {
	let n, c;
	o === "hsl"
		? ((n = t.hsl()), (c = r.hsl()))
		: o === "hsv"
			? ((n = t.hsv()), (c = r.hsv()))
			: o === "hcg"
				? ((n = t.hcg()), (c = r.hcg()))
				: o === "hsi"
					? ((n = t.hsi()), (c = r.hsi()))
					: o === "lch" || o === "hcl"
						? ((o = "hcl"), (n = t.hcl()), (c = r.hcl()))
						: o === "oklch" && ((n = t.oklch().reverse()), (c = r.oklch().reverse()));
	let f, i, l, s, p, d;
	(o.substr(0, 1) === "h" || o === "oklch") && (([f, l, p] = n), ([i, s, d] = c));
	let u, k, A, R;
	return (
		!isNaN(f) && !isNaN(i)
			? (i > f && i - f > 180
					? (R = i - (f + 360))
					: i < f && f - i > 180
						? (R = i + 360 - f)
						: (R = i - f),
				(k = f + e * R))
			: isNaN(f)
				? isNaN(i)
					? (k = Number.NaN)
					: ((k = i), e > 0 && (p == 1 || p == 0) && o != "hsv" && (u = s))
				: ((k = f), e < 1 && (d == 1 || d == 0) && o != "hsv" && (u = l)),
		u === void 0 && (u = l + e * (s - l)),
		(A = p + e * (d - p)),
		o === "oklch" ? new a([A, u, k], o) : new a([k, u, A], o)
	);
};
/** @line 3 */
(e, t, r, a) => {
	let n, l, f, o, c, i, s, u, h, b, d, g;
	return (
		"hsl" === a
			? ((n = e.hsl()), (l = t.hsl()))
			: "hsv" === a
				? ((n = e.hsv()), (l = t.hsv()))
				: "hcg" === a
					? ((n = e.hcg()), (l = t.hcg()))
					: "hsi" === a
						? ((n = e.hsi()), (l = t.hsi()))
						: "lch" === a || "hcl" === a
							? ((a = "hcl"), (n = e.hcl()), (l = t.hcl()))
							: "oklch" === a && ((n = e.oklch().reverse()), (l = t.oklch().reverse())),
		("h" === a.substr(0, 1) || "oklch" === a) && (([f, c, s] = n), ([o, i, u] = l)),
		isNaN(f) || isNaN(o)
			? isNaN(f)
				? isNaN(o)
					? (b = 0 / 0)
					: ((b = o), r > 0 && (1 == s || 0 == s) && "hsv" != a && (h = i))
				: ((b = f), r < 1 && (1 == u || 0 == u) && "hsv" != a && (h = c))
			: ((g = o > f && o - f > 180 ? o - (f + 360) : o < f && f - o > 180 ? o + 360 - f : o - f),
				(b = f + r * g)),
		void 0 === h && (h = c + r * (i - c)),
		(d = s + r * (u - s)),
		"oklch" === a ? new _([d, h, b], a) : new _([b, h, d], a)
	);
};
/**
 * @package chroma-js
 * @version 3.3.0
 * @source https://unpkg.com/chroma-js@3.3.0/src/interpolator/lab.js
 * @license (BSD-3-Clause AND Apache-2.0)
 */
/** @line 5 */
(col1, col2, f) => {
	const xyz0 = col1.lab();
	const xyz1 = col2.lab();
	return new Color_default(
		xyz0[0] + f * (xyz1[0] - xyz0[0]),
		xyz0[1] + f * (xyz1[1] - xyz0[1]),
		xyz0[2] + f * (xyz1[2] - xyz0[2]),
		"lab",
	);
};
/** @line 5 */
(t, r, e) => {
	let o = t.lab(),
		n = r.lab();
	return new a(o[0] + e * (n[0] - o[0]), o[1] + e * (n[1] - o[1]), o[2] + e * (n[2] - o[2]), "lab");
};
/**
 * @package chroma-js
 * @version 3.3.0
 * @source https://unpkg.com/chroma-js@3.3.0/src/interpolator/lrgb.js
 * @license (BSD-3-Clause AND Apache-2.0)
 */
/** @line 5 */
(col1, col2, f) => {
	const [x1, y1, z1] = col1._rgb;
	const [x2, y2, z2] = col2._rgb;
	return new Color_default(
		sqrt2(pow2(x1, 2) * (1 - f) + pow2(x2, 2) * f),
		sqrt2(pow2(y1, 2) * (1 - f) + pow2(y2, 2) * f),
		sqrt2(pow2(z1, 2) * (1 - f) + pow2(z2, 2) * f),
		"rgb",
	);
};
/** @line 5 */
(t, r, e) => {
	let [o, n, c] = t._rgb,
		[f, i, l] = r._rgb;
	return new a(
		tr(pt(o, 2) * (1 - e) + pt(f, 2) * e),
		tr(pt(n, 2) * (1 - e) + pt(i, 2) * e),
		tr(pt(c, 2) * (1 - e) + pt(l, 2) * e),
		"rgb",
	);
};
/**
 * @package chroma-js
 * @version 3.3.0
 * @source https://unpkg.com/chroma-js@3.3.0/src/interpolator/num.js
 * @license (BSD-3-Clause AND Apache-2.0)
 */
/** @line 6 */
(col1, col2, f) => {
	const c1 = col1.num();
	const c2 = col2.num();
	return new Color_default(c1 + f * (c2 - c1), "num");
};
/**
 * @package chroma-js
 * @version 3.3.0
 * @source https://unpkg.com/chroma-js@3.3.0/src/interpolator/oklab.js
 * @license (BSD-3-Clause AND Apache-2.0)
 */
/** @line 5 */
(col1, col2, f) => {
	const xyz0 = col1.oklab();
	const xyz1 = col2.oklab();
	return new Color_default(
		xyz0[0] + f * (xyz1[0] - xyz0[0]),
		xyz0[1] + f * (xyz1[1] - xyz0[1]),
		xyz0[2] + f * (xyz1[2] - xyz0[2]),
		"oklab",
	);
};
/** @line 5 */
(t, r, e) => {
	let o = t.oklab(),
		n = r.oklab();
	return new a(
		o[0] + e * (n[0] - o[0]),
		o[1] + e * (n[1] - o[1]),
		o[2] + e * (n[2] - o[2]),
		"oklab",
	);
};
/**
 * @package chroma-js
 * @version 3.3.0
 * @source https://unpkg.com/chroma-js@3.3.0/src/interpolator/rgb.js
 * @license (BSD-3-Clause AND Apache-2.0)
 */
/** @line 4 */
(col1, col2, f) => {
	const xyz0 = col1._rgb;
	const xyz1 = col2._rgb;
	return new Color_default(
		xyz0[0] + f * (xyz1[0] - xyz0[0]),
		xyz0[1] + f * (xyz1[1] - xyz0[1]),
		xyz0[2] + f * (xyz1[2] - xyz0[2]),
		"rgb",
	);
};
/** @line 4 */
(t, r, e) => {
	let o = t._rgb,
		n = r._rgb;
	return new a(o[0] + e * (n[0] - o[0]), o[1] + e * (n[1] - o[1]), o[2] + e * (n[2] - o[2]), "rgb");
};
/**
 * @package chroma-js
 * @version 3.3.0
 * @source https://unpkg.com/chroma-js@3.3.0/src/io/cmyk/cmyk2rgb.js
 * @license (BSD-3-Clause AND Apache-2.0)
 */
/** @line 3 */
(...args) => {
	args = unpack_default(args, "cmyk");
	const [c, m, y, k] = args;
	const alpha = args.length > 4 ? args[4] : 1;
	if (k === 1) return [0, 0, 0, alpha];
	return [
		c >= 1 ? 0 : 255 * (1 - c) * (1 - k),
		// r
		m >= 1 ? 0 : 255 * (1 - m) * (1 - k),
		// g
		y >= 1 ? 0 : 255 * (1 - y) * (1 - k),
		// b
		alpha,
	];
};
/** @line 3 */
(...t) => {
	t = b(t, "cmyk");
	let [r, e, o, n] = t,
		c = t.length > 4 ? t[4] : 1;
	return n === 1
		? [0, 0, 0, c]
		: [
				r >= 1 ? 0 : 255 * (1 - r) * (1 - n),
				e >= 1 ? 0 : 255 * (1 - e) * (1 - n),
				o >= 1 ? 0 : 255 * (1 - o) * (1 - n),
				c,
			];
};
/** @line 3 */
(...e) => {
	let [t, r, a, n] = (e = s(e, "cmyk")),
		l = e.length > 4 ? e[4] : 1;
	return 1 === n
		? [0, 0, 0, l]
		: [
				t >= 1 ? 0 : 255 * (1 - t) * (1 - n),
				r >= 1 ? 0 : 255 * (1 - r) * (1 - n),
				a >= 1 ? 0 : 255 * (1 - a) * (1 - n),
				l,
			];
};
/**
 * @package chroma-js
 * @version 3.3.0
 * @source https://unpkg.com/chroma-js@3.3.0/src/io/cmyk/rgb2cmyk.js
 * @license (BSD-3-Clause AND Apache-2.0)
 */
/** @line 4 */
(...args) => {
	let [r, g, b] = unpack_default(args, "rgb");
	r = r / 255;
	g = g / 255;
	b = b / 255;
	const k = 1 - max5(r, max5(g, b));
	const f = k < 1 ? 1 / (1 - k) : 0;
	const c = (1 - r - k) * f;
	const m = (1 - g - k) * f;
	const y = (1 - b - k) * f;
	return [c, m, y, k];
};
/** @line 4 */
(...t) => {
	let [r, e, o] = b(t, "rgb");
	((r = r / 255), (e = e / 255), (o = o / 255));
	let n = 1 - le(r, le(e, o)),
		c = n < 1 ? 1 / (1 - n) : 0,
		f = (1 - r - n) * c,
		i = (1 - e - n) * c,
		l = (1 - o - n) * c;
	return [f, i, l, n];
};
/** @line 4 */
(...e) => {
	let [t, r, a] = s(e, "rgb"),
		n = 1 - tp((t /= 255), tp((r /= 255), (a /= 255))),
		l = n < 1 ? 1 / (1 - n) : 0;
	return [(1 - t - n) * l, (1 - r - n) * l, (1 - a - n) * l, n];
};
/**
 * @package chroma-js
 * @version 3.3.0
 * @source https://unpkg.com/chroma-js@3.3.0/src/io/css/css2rgb.js
 * @license (BSD-3-Clause AND Apache-2.0)
 */
/** @line 86 */
(pct, min6 = 0, max6 = 100, signed = false) => {
	if (typeof pct === "string" && pct.endsWith("%")) {
		pct = parseFloat(pct.substring(0, pct.length - 1)) / 100;
		if (signed) {
			pct = min6 + (pct + 1) * 0.5 * (max6 - min6);
		} else {
			pct = min6 + pct * (max6 - min6);
		}
	}
	return +pct;
};
/** @line 86 */
(t, r = 0, e = 100, o = !1) => (
	typeof t == "string" &&
		t.endsWith("%") &&
		((t = parseFloat(t.substring(0, t.length - 1)) / 100),
		o ? (t = r + (t + 1) * 0.5 * (e - r)) : (t = r + t * (e - r))),
	+t
);
/** @line 86 */
(e, t = 0, r = 100, a = !1) => (
	"string" == typeof e &&
		e.endsWith("%") &&
		((e = parseFloat(e.substring(0, e.length - 1)) / 100),
		(e = a ? t + (e + 1) * 0.5 * (r - t) : t + e * (r - t))),
	+e
);
/** @line 103 */
(css2) => {
	css2 = css2.toLowerCase().trim();
	if (css2 === "transparent") {
		return [0, 0, 0, 0];
	}
	let m;
	if (input_default.format.named) {
		try {
			return input_default.format.named(css2);
		} catch (e) {}
	}
	if ((m = css2.match(RE_RGB)) || (m = css2.match(RE_RGB_LEGACY))) {
		let rgb3 = m.slice(1, 4);
		for (let i = 0; i < 3; i++) {
			rgb3[i] = +percentToAbsolute(noneToValue(rgb3[i], 0), 0, 255);
		}
		rgb3 = roundRGB(rgb3);
		const alpha = m[4] !== void 0 ? +percentToAbsolute(m[4], 0, 1) : 1;
		rgb3[3] = alpha;
		return rgb3;
	}
	if ((m = css2.match(RE_RGBA_LEGACY))) {
		let rgb3 = m.slice(1, 4);
		for (let i = 0; i < 3; i++) {
			rgb3[i] = +percentToAbsolute(noneToValue(rgb3[i], 0), 0, 255);
		}
		rgb3 = roundRGB(rgb3);
		rgb3[3] = +percentToAbsolute(noneToValue(m[4], 0), 0, 1);
		return rgb3;
	}
	if ((m = css2.match(RE_HSL)) || (m = css2.match(RE_HSL_LEGACY))) {
		const hsl3 = m.slice(1, 4);
		hsl3[0] = +noneToValue(hsl3[0].replace("deg", ""), 0);
		hsl3[1] = +percentToAbsolute(noneToValue(hsl3[1], 0), 0, 100) * 0.01;
		hsl3[2] = +percentToAbsolute(noneToValue(hsl3[2], 0), 0, 100) * 0.01;
		const rgb3 = roundRGB(hsl2rgb_default(hsl3));
		const alpha = m[4] !== void 0 ? +percentToAbsolute(m[4], 0, 1) : 1;
		rgb3[3] = alpha;
		return rgb3;
	}
	if ((m = css2.match(RE_HSLA_LEGACY))) {
		const hsl3 = m.slice(1, 4);
		hsl3[1] *= 0.01;
		hsl3[2] *= 0.01;
		const rgb3 = hsl2rgb_default(hsl3);
		for (let i = 0; i < 3; i++) {
			rgb3[i] = round5(rgb3[i]);
		}
		rgb3[3] = +m[4];
		return rgb3;
	}
	if ((m = css2.match(RE_LAB))) {
		const lab3 = m.slice(1, 4);
		lab3[0] = percentToAbsolute(noneToValue(lab3[0], 0), 0, 100);
		lab3[1] = percentToAbsolute(noneToValue(lab3[1], 0), -125, 125, true);
		lab3[2] = percentToAbsolute(noneToValue(lab3[2], 0), -125, 125, true);
		const wp = getLabWhitePoint();
		setLabWhitePoint("d50");
		const rgb3 = roundRGB(lab2rgb_default(lab3));
		setLabWhitePoint(wp);
		const alpha = m[4] !== void 0 ? +percentToAbsolute(m[4], 0, 1) : 1;
		rgb3[3] = alpha;
		return rgb3;
	}
	if ((m = css2.match(RE_LCH))) {
		const lch3 = m.slice(1, 4);
		lch3[0] = percentToAbsolute(noneToValue(lch3[0], 0), 0, 100);
		lch3[1] = percentToAbsolute(noneToValue(lch3[1], 0), 0, 150, false);
		lch3[2] = +noneToValue(lch3[2].replace("deg", ""), 0);
		const wp = getLabWhitePoint();
		setLabWhitePoint("d50");
		const rgb3 = roundRGB(lch2rgb_default(lch3));
		setLabWhitePoint(wp);
		const alpha = m[4] !== void 0 ? +percentToAbsolute(m[4], 0, 1) : 1;
		rgb3[3] = alpha;
		return rgb3;
	}
	if ((m = css2.match(RE_OKLAB))) {
		const oklab3 = m.slice(1, 4);
		oklab3[0] = percentToAbsolute(noneToValue(oklab3[0], 0), 0, 1);
		oklab3[1] = percentToAbsolute(noneToValue(oklab3[1], 0), -0.4, 0.4, true);
		oklab3[2] = percentToAbsolute(noneToValue(oklab3[2], 0), -0.4, 0.4, true);
		const rgb3 = roundRGB(oklab2rgb_default(oklab3));
		const alpha = m[4] !== void 0 ? +percentToAbsolute(m[4], 0, 1) : 1;
		rgb3[3] = alpha;
		return rgb3;
	}
	if ((m = css2.match(RE_OKLCH))) {
		const oklch3 = m.slice(1, 4);
		oklch3[0] = percentToAbsolute(noneToValue(oklch3[0], 0), 0, 1);
		oklch3[1] = percentToAbsolute(noneToValue(oklch3[1], 0), 0, 0.4, false);
		oklch3[2] = +noneToValue(oklch3[2].replace("deg", ""), 0);
		const rgb3 = roundRGB(oklch2rgb_default(oklch3));
		const alpha = m[4] !== void 0 ? +percentToAbsolute(m[4], 0, 1) : 1;
		rgb3[3] = alpha;
		return rgb3;
	}
};
/** @line 103 */
(t) => {
	if (((t = t.toLowerCase().trim()), t === "transparent")) return [0, 0, 0, 0];
	let r;
	if (g.format.named)
		try {
			return g.format.named(t);
		} catch {}
	if ((r = t.match(ge)) || (r = t.match(xe))) {
		let e = r.slice(1, 4);
		for (let n = 0; n < 3; n++) e[n] = +P(B(e[n], 0), 0, 255);
		e = lt(e);
		let o = r[4] !== void 0 ? +P(r[4], 0, 1) : 1;
		return ((e[3] = o), e);
	}
	if ((r = t.match(ke))) {
		let e = r.slice(1, 4);
		for (let o = 0; o < 3; o++) e[o] = +P(B(e[o], 0), 0, 255);
		return ((e = lt(e)), (e[3] = +P(B(r[4], 0), 0, 1)), e);
	}
	if ((r = t.match(ye)) || (r = t.match(we))) {
		let e = r.slice(1, 4);
		((e[0] = +B(e[0].replace("deg", ""), 0)),
			(e[1] = +P(B(e[1], 0), 0, 100) * 0.01),
			(e[2] = +P(B(e[2], 0), 0, 100) * 0.01));
		let o = lt(Ct(e)),
			n = r[4] !== void 0 ? +P(r[4], 0, 1) : 1;
		return ((o[3] = n), o);
	}
	if ((r = t.match(_e))) {
		let e = r.slice(1, 4);
		((e[1] *= 0.01), (e[2] *= 0.01));
		let o = Ct(e);
		for (let n = 0; n < 3; n++) o[n] = Ne(o[n]);
		return ((o[3] = +r[4]), o);
	}
	if ((r = t.match(Ce))) {
		let e = r.slice(1, 4);
		((e[0] = P(B(e[0], 0), 0, 100)),
			(e[1] = P(B(e[1], 0), -125, 125, !0)),
			(e[2] = P(B(e[2], 0), -125, 125, !0)));
		let o = Q();
		I("d50");
		let n = lt(at(e));
		I(o);
		let c = r[4] !== void 0 ? +P(r[4], 0, 1) : 1;
		return ((n[3] = c), n);
	}
	if ((r = t.match(Me))) {
		let e = r.slice(1, 4);
		((e[0] = P(B(e[0], 0), 0, 100)),
			(e[1] = P(B(e[1], 0), 0, 150, !1)),
			(e[2] = +B(e[2].replace("deg", ""), 0)));
		let o = Q();
		I("d50");
		let n = lt(mt(e));
		I(o);
		let c = r[4] !== void 0 ? +P(r[4], 0, 1) : 1;
		return ((n[3] = c), n);
	}
	if ((r = t.match(Ae))) {
		let e = r.slice(1, 4);
		((e[0] = P(B(e[0], 0), 0, 1)),
			(e[1] = P(B(e[1], 0), -0.4, 0.4, !0)),
			(e[2] = P(B(e[2], 0), -0.4, 0.4, !0)));
		let o = lt(bt(e)),
			n = r[4] !== void 0 ? +P(r[4], 0, 1) : 1;
		return ((o[3] = n), o);
	}
	if ((r = t.match(Le))) {
		let e = r.slice(1, 4);
		((e[0] = P(B(e[0], 0), 0, 1)),
			(e[1] = P(B(e[1], 0), 0, 0.4, !1)),
			(e[2] = +B(e[2].replace("deg", ""), 0)));
		let o = lt(Tt(e)),
			n = r[4] !== void 0 ? +P(r[4], 0, 1) : 1;
		return ((o[3] = n), o);
	}
};
/** @line 103 */
(e) => {
	let t;
	if ("transparent" === (e = e.toLowerCase().trim())) return [0, 0, 0, 0];
	if (M.format.named)
		try {
			return M.format.named(e);
		} catch (e) {}
	if ((t = e.match(tO)) || (t = e.match(tP))) {
		let e = t.slice(1, 4);
		for (let t = 0; t < 3; t++) e[t] = +tW(tz(e[t], 0), 0, 255);
		e = tZ(e);
		let r = void 0 !== t[4] ? +tW(t[4], 0, 1) : 1;
		return ((e[3] = r), e);
	}
	if ((t = e.match(tR))) {
		let e = t.slice(1, 4);
		for (let t = 0; t < 3; t++) e[t] = +tW(tz(e[t], 0), 0, 255);
		return (((e = tZ(e))[3] = +tW(tz(t[4], 0), 0, 1)), e);
	}
	if ((t = e.match(tL)) || (t = e.match(tC))) {
		let e = t.slice(1, 4);
		((e[0] = +tz(e[0].replace("deg", ""), 0)),
			(e[1] = 0.01 * tW(tz(e[1], 0), 0, 100)),
			(e[2] = 0.01 * tW(tz(e[2], 0), 0, 100)));
		let r = tZ(em(e)),
			a = void 0 !== t[4] ? +tW(t[4], 0, 1) : 1;
		return ((r[3] = a), r);
	}
	if ((t = e.match(tB))) {
		let e = t.slice(1, 4);
		((e[1] *= 0.01), (e[2] *= 0.01));
		let r = em(e);
		for (let e = 0; e < 3; e++) r[e] = tS(r[e]);
		return ((r[3] = +t[4]), r);
	}
	if ((t = e.match(tG))) {
		let e = t.slice(1, 4);
		((e[0] = tW(tz(e[0], 0), 0, 100)),
			(e[1] = tW(tz(e[1], 0), -125, 125, !0)),
			(e[2] = tW(tz(e[2], 0), -125, 125, !0)));
		let r = C();
		L("d50");
		let a = tZ(q(e));
		L(r);
		let n = void 0 !== t[4] ? +tW(t[4], 0, 1) : 1;
		return ((a[3] = n), a);
	}
	if ((t = e.match(tq))) {
		let e = t.slice(1, 4);
		((e[0] = tW(tz(e[0], 0), 0, 100)),
			(e[1] = tW(tz(e[1], 0), 0, 150, !1)),
			(e[2] = +tz(e[2].replace("deg", ""), 0)));
		let r = C();
		L("d50");
		let a = tZ(T(e));
		L(r);
		let n = void 0 !== t[4] ? +tW(t[4], 0, 1) : 1;
		return ((a[3] = n), a);
	}
	if ((t = e.match(tY))) {
		let e = t.slice(1, 4);
		((e[0] = tW(tz(e[0], 0), 0, 1)),
			(e[1] = tW(tz(e[1], 0), -0.4, 0.4, !0)),
			(e[2] = tW(tz(e[2], 0), -0.4, 0.4, !0)));
		let r = tZ(ex(e)),
			a = void 0 !== t[4] ? +tW(t[4], 0, 1) : 1;
		return ((r[3] = a), r);
	}
	if ((t = e.match(tX))) {
		let e = t.slice(1, 4);
		((e[0] = tW(tz(e[0], 0), 0, 1)),
			(e[1] = tW(tz(e[1], 0), 0, 0.4, !1)),
			(e[2] = +tz(e[2].replace("deg", ""), 0)));
		let r = tZ(tv(e)),
			a = void 0 !== t[4] ? +tW(t[4], 0, 1) : 1;
		return ((r[3] = a), r);
	}
};
/** @line 222 */
(s) => {
	return (
		// modern
		RE_RGB.test(s) ||
		RE_HSL.test(s) ||
		RE_LAB.test(s) ||
		RE_LCH.test(s) ||
		RE_OKLAB.test(s) ||
		RE_OKLCH.test(s) || // legacy
		RE_RGB_LEGACY.test(s) ||
		RE_RGBA_LEGACY.test(s) ||
		RE_HSL_LEGACY.test(s) ||
		RE_HSLA_LEGACY.test(s) ||
		s === "transparent"
	);
};
/** @line 222 */
(t) =>
	ge.test(t) ||
	ye.test(t) ||
	Ce.test(t) ||
	Me.test(t) ||
	Ae.test(t) ||
	Le.test(t) ||
	xe.test(t) ||
	ke.test(t) ||
	we.test(t) ||
	_e.test(t) ||
	t === "transparent";
/** @line 222 */
(e) =>
	tO.test(e) ||
	tL.test(e) ||
	tG.test(e) ||
	tq.test(e) ||
	tY.test(e) ||
	tX.test(e) ||
	tP.test(e) ||
	tR.test(e) ||
	tC.test(e) ||
	tB.test(e) ||
	"transparent" === e;
/**
 * @package chroma-js
 * @version 3.3.0
 * @source https://unpkg.com/chroma-js@3.3.0/src/io/css/hsl2css.js
 * @license (BSD-3-Clause AND Apache-2.0)
 */
/** @line 11 */
(...args) => {
	const hsla = unpack_default(args, "hsla");
	let mode = last_default(args) || "lsa";
	hsla[0] = rnd2(hsla[0] || 0) + "deg";
	hsla[1] = rnd2(hsla[1] * 100) + "%";
	hsla[2] = rnd2(hsla[2] * 100) + "%";
	if (mode === "hsla" || (hsla.length > 3 && hsla[3] < 1)) {
		hsla[3] = "/ " + (hsla.length > 3 ? hsla[3] : 1);
		mode = "hsla";
	} else {
		hsla.length = 3;
	}
	return `${mode.substr(0, 3)}(${hsla.join(" ")})`;
};
/** @line 11 */
(...t) => {
	let r = b(t, "hsla"),
		e = Z(t) || "lsa";
	return (
		(r[0] = Y(r[0] || 0) + "deg"),
		(r[1] = Y(r[1] * 100) + "%"),
		(r[2] = Y(r[2] * 100) + "%"),
		e === "hsla" || (r.length > 3 && r[3] < 1)
			? ((r[3] = "/ " + (r.length > 3 ? r[3] : 1)), (e = "hsla"))
			: (r.length = 3),
		`${e.substr(0, 3)}(${r.join(" ")})`
	);
};
/** @line 11 */
(...e) => {
	let t = s(e, "hsla"),
		r = u(e) || "lsa";
	return (
		(t[0] = g(t[0] || 0) + "deg"),
		(t[1] = g(100 * t[1]) + "%"),
		(t[2] = g(100 * t[2]) + "%"),
		"hsla" === r || (t.length > 3 && t[3] < 1)
			? ((t[3] = "/ " + (t.length > 3 ? t[3] : 1)), (r = "hsla"))
			: (t.length = 3),
		`${r.substr(0, 3)}(${t.join(" ")})`
	);
};
/**
 * @package chroma-js
 * @version 3.3.0
 * @source https://unpkg.com/chroma-js@3.3.0/src/io/css/lab2css.js
 * @license (BSD-3-Clause AND Apache-2.0)
 */
/** @line 10 */
(...args) => {
	const laba = unpack_default(args, "lab");
	let mode = last_default(args) || "lab";
	laba[0] = rnd2(laba[0]) + "%";
	laba[1] = rnd2(laba[1]);
	laba[2] = rnd2(laba[2]);
	if (mode === "laba" || (laba.length > 3 && laba[3] < 1)) {
		laba[3] = "/ " + (laba.length > 3 ? laba[3] : 1);
	} else {
		laba.length = 3;
	}
	return `lab(${laba.join(" ")})`;
};
/** @line 10 */
(...t) => {
	let r = b(t, "lab"),
		e = Z(t) || "lab";
	return (
		(r[0] = Y(r[0]) + "%"),
		(r[1] = Y(r[1])),
		(r[2] = Y(r[2])),
		e === "laba" || (r.length > 3 && r[3] < 1)
			? (r[3] = "/ " + (r.length > 3 ? r[3] : 1))
			: (r.length = 3),
		`lab(${r.join(" ")})`
	);
};
/** @line 10 */
(...e) => {
	let t = s(e, "lab"),
		r = u(e) || "lab";
	return (
		(t[0] = g(t[0]) + "%"),
		(t[1] = g(t[1])),
		(t[2] = g(t[2])),
		"laba" === r || (t.length > 3 && t[3] < 1)
			? (t[3] = "/ " + (t.length > 3 ? t[3] : 1))
			: (t.length = 3),
		`lab(${t.join(" ")})`
	);
};
/**
 * @package chroma-js
 * @version 3.3.0
 * @source https://unpkg.com/chroma-js@3.3.0/src/io/css/lch2css.js
 * @license (BSD-3-Clause AND Apache-2.0)
 */
/** @line 10 */
(...args) => {
	const lcha = unpack_default(args, "lch");
	let mode = last_default(args) || "lab";
	lcha[0] = rnd2(lcha[0]) + "%";
	lcha[1] = rnd2(lcha[1]);
	lcha[2] = isNaN(lcha[2]) ? "none" : rnd2(lcha[2]) + "deg";
	if (mode === "lcha" || (lcha.length > 3 && lcha[3] < 1)) {
		lcha[3] = "/ " + (lcha.length > 3 ? lcha[3] : 1);
	} else {
		lcha.length = 3;
	}
	return `lch(${lcha.join(" ")})`;
};
/** @line 10 */
(...t) => {
	let r = b(t, "lch"),
		e = Z(t) || "lab";
	return (
		(r[0] = Y(r[0]) + "%"),
		(r[1] = Y(r[1])),
		(r[2] = isNaN(r[2]) ? "none" : Y(r[2]) + "deg"),
		e === "lcha" || (r.length > 3 && r[3] < 1)
			? (r[3] = "/ " + (r.length > 3 ? r[3] : 1))
			: (r.length = 3),
		`lch(${r.join(" ")})`
	);
};
/** @line 10 */
(...e) => {
	let t = s(e, "lch"),
		r = u(e) || "lab";
	return (
		(t[0] = g(t[0]) + "%"),
		(t[1] = g(t[1])),
		(t[2] = isNaN(t[2]) ? "none" : g(t[2]) + "deg"),
		"lcha" === r || (t.length > 3 && t[3] < 1)
			? (t[3] = "/ " + (t.length > 3 ? t[3] : 1))
			: (t.length = 3),
		`lch(${t.join(" ")})`
	);
};
/**
 * @package chroma-js
 * @version 3.3.0
 * @source https://unpkg.com/chroma-js@3.3.0/src/io/css/oklab2css.js
 * @license (BSD-3-Clause AND Apache-2.0)
 */
/** @line 3 */
(...args) => {
	const laba = unpack_default(args, "lab");
	laba[0] = rnd2(laba[0] * 100) + "%";
	laba[1] = rnd3(laba[1]);
	laba[2] = rnd3(laba[2]);
	if (laba.length > 3 && laba[3] < 1) {
		laba[3] = "/ " + (laba.length > 3 ? laba[3] : 1);
	} else {
		laba.length = 3;
	}
	return `oklab(${laba.join(" ")})`;
};
/** @line 3 */
(...t) => {
	let r = b(t, "lab");
	return (
		(r[0] = Y(r[0] * 100) + "%"),
		(r[1] = yt(r[1])),
		(r[2] = yt(r[2])),
		r.length > 3 && r[3] < 1 ? (r[3] = "/ " + (r.length > 3 ? r[3] : 1)) : (r.length = 3),
		`oklab(${r.join(" ")})`
	);
};
/** @line 3 */
(...e) => {
	let t = s(e, "lab");
	return (
		(t[0] = g(100 * t[0]) + "%"),
		(t[1] = m(t[1])),
		(t[2] = m(t[2])),
		t.length > 3 && t[3] < 1 ? (t[3] = "/ " + (t.length > 3 ? t[3] : 1)) : (t.length = 3),
		`oklab(${t.join(" ")})`
	);
};
/**
 * @package chroma-js
 * @version 3.3.0
 * @source https://unpkg.com/chroma-js@3.3.0/src/io/css/oklch2css.js
 * @license (BSD-3-Clause AND Apache-2.0)
 */
/** @line 3 */
(...args) => {
	const lcha = unpack_default(args, "lch");
	lcha[0] = rnd2(lcha[0] * 100) + "%";
	lcha[1] = rnd3(lcha[1]);
	lcha[2] = isNaN(lcha[2]) ? "none" : rnd2(lcha[2]) + "deg";
	if (lcha.length > 3 && lcha[3] < 1) {
		lcha[3] = "/ " + (lcha.length > 3 ? lcha[3] : 1);
	} else {
		lcha.length = 3;
	}
	return `oklch(${lcha.join(" ")})`;
};
/** @line 3 */
(...t) => {
	let r = b(t, "lch");
	return (
		(r[0] = Y(r[0] * 100) + "%"),
		(r[1] = yt(r[1])),
		(r[2] = isNaN(r[2]) ? "none" : Y(r[2]) + "deg"),
		r.length > 3 && r[3] < 1 ? (r[3] = "/ " + (r.length > 3 ? r[3] : 1)) : (r.length = 3),
		`oklch(${r.join(" ")})`
	);
};
/** @line 3 */
(...e) => {
	let t = s(e, "lch");
	return (
		(t[0] = g(100 * t[0]) + "%"),
		(t[1] = m(t[1])),
		(t[2] = isNaN(t[2]) ? "none" : g(t[2]) + "deg"),
		t.length > 3 && t[3] < 1 ? (t[3] = "/ " + (t.length > 3 ? t[3] : 1)) : (t.length = 3),
		`oklch(${t.join(" ")})`
	);
};
/**
 * @package chroma-js
 * @version 3.3.0
 * @source https://unpkg.com/chroma-js@3.3.0/src/io/css/rgb2css.js
 * @license (BSD-3-Clause AND Apache-2.0)
 */
/** @line 23 */
(...args) => {
	const rgba = unpack_default(args, "rgba");
	let mode = last_default(args) || "rgb";
	if (mode.substr(0, 3) === "hsl") {
		return hsl2css_default(rgb2hsl_default(rgba), mode);
	}
	if (mode.substr(0, 3) === "lab") {
		const prevWhitePoint = getLabWhitePoint();
		setLabWhitePoint("d50");
		const cssColor = lab2css_default(rgb2lab_default(rgba), mode);
		setLabWhitePoint(prevWhitePoint);
		return cssColor;
	}
	if (mode.substr(0, 3) === "lch") {
		const prevWhitePoint = getLabWhitePoint();
		setLabWhitePoint("d50");
		const cssColor = lch2css_default(rgb2lch_default(rgba), mode);
		setLabWhitePoint(prevWhitePoint);
		return cssColor;
	}
	if (mode.substr(0, 5) === "oklab") {
		return oklab2css_default(rgb2oklab_default(rgba));
	}
	if (mode.substr(0, 5) === "oklch") {
		return oklch2css_default(rgb2oklch_default(rgba));
	}
	rgba[0] = round4(rgba[0]);
	rgba[1] = round4(rgba[1]);
	rgba[2] = round4(rgba[2]);
	if (mode === "rgba" || (rgba.length > 3 && rgba[3] < 1)) {
		rgba[3] = "/ " + (rgba.length > 3 ? rgba[3] : 1);
		mode = "rgba";
	}
	return `${mode.substr(0, 3)}(${rgba.slice(0, mode === "rgb" ? 3 : 4).join(" ")})`;
};
/** @line 23 */
(...t) => {
	let r = b(t, "rgba"),
		e = Z(t) || "rgb";
	if (e.substr(0, 3) === "hsl") return me(St(r), e);
	if (e.substr(0, 3) === "lab") {
		let o = Q();
		I("d50");
		let n = pe(st(r), e);
		return (I(o), n);
	}
	if (e.substr(0, 3) === "lch") {
		let o = Q();
		I("d50");
		let n = ue(_t(r), e);
		return (I(o), n);
	}
	return e.substr(0, 5) === "oklab"
		? be(dt(r))
		: e.substr(0, 5) === "oklch"
			? de($t(r))
			: ((r[0] = xr(r[0])),
				(r[1] = xr(r[1])),
				(r[2] = xr(r[2])),
				(e === "rgba" || (r.length > 3 && r[3] < 1)) &&
					((r[3] = "/ " + (r.length > 3 ? r[3] : 1)), (e = "rgba")),
				`${e.substr(0, 3)}(${r.slice(0, e === "rgb" ? 3 : 4).join(" ")})`);
};
/**
 * @package chroma-js
 * @version 3.3.0
 * @source https://unpkg.com/chroma-js@3.3.0/src/io/gl/index.js
 * @license (BSD-3-Clause AND Apache-2.0)
 */
/** @line 6 */
(...args) => {
	const rgb3 = unpack_default(args, "rgba");
	rgb3[0] *= 255;
	rgb3[1] *= 255;
	rgb3[2] *= 255;
	return rgb3;
};
/** @line 6 */
(...t) => {
	let r = b(t, "rgba");
	return ((r[0] *= 255), (r[1] *= 255), (r[2] *= 255), r);
};
/** @line 17 */
(function () {
	const rgb3 = this._rgb;
	return [rgb3[0] / 255, rgb3[1] / 255, rgb3[2] / 255, rgb3[3]];
});
/**
 * @package chroma-js
 * @version 3.3.0
 * @source https://unpkg.com/chroma-js@3.3.0/src/io/hcg/hcg2rgb.js
 * @license (BSD-3-Clause AND Apache-2.0)
 */
/** @line 12 */
(...args) => {
	args = unpack_default(args, "hcg");
	let [h, c, _g] = args;
	let r, g, b;
	_g = _g * 255;
	const _c = c * 255;
	if (c === 0) {
		r = g = b = _g;
	} else {
		if (h === 360) h = 0;
		if (h > 360) h -= 360;
		if (h < 0) h += 360;
		h /= 60;
		const i = floor(h);
		const f = h - i;
		const p = _g * (1 - c);
		const q = p + _c * (1 - f);
		const t = p + _c * f;
		const v = p + _c;
		switch (i) {
			case 0:
				[r, g, b] = [v, t, p];
				break;
			case 1:
				[r, g, b] = [q, v, p];
				break;
			case 2:
				[r, g, b] = [p, v, t];
				break;
			case 3:
				[r, g, b] = [p, q, v];
				break;
			case 4:
				[r, g, b] = [t, p, v];
				break;
			case 5:
				[r, g, b] = [v, p, q];
				break;
		}
	}
	return [r, g, b, args.length > 3 ? args[3] : 1];
};
/** @line 12 */
(...t) => {
	t = b(t, "hcg");
	let [r, e, o] = t,
		n,
		c,
		f;
	o = o * 255;
	let i = e * 255;
	if (e === 0) n = c = f = o;
	else {
		(r === 360 && (r = 0), r > 360 && (r -= 360), r < 0 && (r += 360), (r /= 60));
		let l = go(r),
			s = r - l,
			p = o * (1 - e),
			d = p + i * (1 - s),
			u = p + i * s,
			k = p + i;
		switch (l) {
			case 0:
				[n, c, f] = [k, u, p];
				break;
			case 1:
				[n, c, f] = [d, k, p];
				break;
			case 2:
				[n, c, f] = [p, k, u];
				break;
			case 3:
				[n, c, f] = [p, d, k];
				break;
			case 4:
				[n, c, f] = [u, p, k];
				break;
			case 5:
				[n, c, f] = [k, p, d];
				break;
		}
	}
	return [n, c, f, t.length > 3 ? t[3] : 1];
};
/** @line 12 */
(...e) => {
	let t,
		r,
		a,
		[n, l, f] = (e = s(e, "hcg"));
	f *= 255;
	let o = 255 * l;
	if (0 === l) t = r = a = f;
	else {
		(360 === n && (n = 0), n > 360 && (n -= 360), n < 0 && (n += 360));
		let e = ei((n /= 60)),
			c = n - e,
			i = f * (1 - l),
			s = i + o * (1 - c),
			u = i + o * c,
			h = i + o;
		switch (e) {
			case 0:
				[t, r, a] = [h, u, i];
				break;
			case 1:
				[t, r, a] = [s, h, i];
				break;
			case 2:
				[t, r, a] = [i, h, u];
				break;
			case 3:
				[t, r, a] = [i, s, h];
				break;
			case 4:
				[t, r, a] = [u, i, h];
				break;
			case 5:
				[t, r, a] = [h, i, s];
		}
	}
	return [t, r, a, e.length > 3 ? e[3] : 1];
};
/**
 * @package chroma-js
 * @version 3.3.0
 * @source https://unpkg.com/chroma-js@3.3.0/src/io/hcg/rgb2hcg.js
 * @license (BSD-3-Clause AND Apache-2.0)
 */
/** @line 3 */
(...args) => {
	const [r, g, b] = unpack_default(args, "rgb").map((x) => x / 255);
	const minRgb = min2(r, g, b);
	const maxRgb = max2(r, g, b);
	const delta = maxRgb - minRgb;
	const c = delta;
	const _g = delta < 1 ? minRgb / (1 - delta) : 0;
	let h;
	if (delta === 0) {
		h = Number.NaN;
	} else {
		if (r === maxRgb) h = (g - b) / delta;
		if (g === maxRgb) h = 2 + (b - r) / delta;
		if (b === maxRgb) h = 4 + (r - g) / delta;
		h *= 60;
		if (h < 0) h += 360;
	}
	return [h, c, _g];
};
/** @line 3 */
(...t) => {
	let [r, e, o] = b(t, "rgb").map((p) => p / 255),
		n = At(r, e, o),
		c = Lt(r, e, o),
		f = c - n,
		i = f,
		l = f < 1 ? n / (1 - f) : 0,
		s;
	return (
		f === 0
			? (s = Number.NaN)
			: (r === c && (s = (e - o) / f),
				e === c && (s = 2 + (o - r) / f),
				o === c && (s = 4 + (r - e) / f),
				(s *= 60),
				s < 0 && (s += 360)),
		[s, i, l]
	);
};
/** @line 3 */
(...e) => {
	let t,
		[r, a, n] = s(e, "rgb").map((e) => e / 255),
		l = b(r, a, n),
		f = d(r, a, n),
		o = f - l;
	return (
		0 === o
			? (t = 0 / 0)
			: (r === f && (t = (a - n) / o),
				a === f && (t = 2 + (n - r) / o),
				n === f && (t = 4 + (r - a) / o),
				(t *= 60) < 0 && (t += 360)),
		[t, o, o < 1 ? l / (1 - o) : 0]
	);
};
/**
 * @package chroma-js
 * @version 3.3.0
 * @source https://unpkg.com/chroma-js@3.3.0/src/io/hex/hex2rgb.js
 * @license (BSD-3-Clause AND Apache-2.0)
 */
/** @line 4 */
(hex2) => {
	if (hex2.match(RE_HEX)) {
		if (hex2.length === 4 || hex2.length === 7) {
			hex2 = hex2.substr(1);
		}
		if (hex2.length === 3) {
			hex2 = hex2.split("");
			hex2 = hex2[0] + hex2[0] + hex2[1] + hex2[1] + hex2[2] + hex2[2];
		}
		const u = parseInt(hex2, 16);
		const r = u >> 16;
		const g = (u >> 8) & 255;
		const b = u & 255;
		return [r, g, b, 1];
	}
	if (hex2.match(RE_HEXA)) {
		if (hex2.length === 5 || hex2.length === 9) {
			hex2 = hex2.substr(1);
		}
		if (hex2.length === 4) {
			hex2 = hex2.split("");
			hex2 = hex2[0] + hex2[0] + hex2[1] + hex2[1] + hex2[2] + hex2[2] + hex2[3] + hex2[3];
		}
		const u = parseInt(hex2, 16);
		const r = (u >> 24) & 255;
		const g = (u >> 16) & 255;
		const b = (u >> 8) & 255;
		const a = (u & 255) / 255;
		return [r, g, b, a];
	}
	throw new Error(`unknown hex color: ${hex2}`);
};
/** @line 4 */
(t) => {
	if (t.match(Xe)) {
		((t.length === 4 || t.length === 7) && (t = t.substr(1)),
			t.length === 3 && ((t = t.split("")), (t = t[0] + t[0] + t[1] + t[1] + t[2] + t[2])));
		let r = parseInt(t, 16),
			e = r >> 16,
			o = (r >> 8) & 255,
			n = r & 255;
		return [e, o, n, 1];
	}
	if (t.match(Ze)) {
		((t.length === 5 || t.length === 9) && (t = t.substr(1)),
			t.length === 4 &&
				((t = t.split("")), (t = t[0] + t[0] + t[1] + t[1] + t[2] + t[2] + t[3] + t[3])));
		let r = parseInt(t, 16),
			e = (r >> 24) & 255,
			o = (r >> 16) & 255,
			n = (r >> 8) & 255,
			c = (r & 255) / 255;
		return [e, o, n, c];
	}
	throw new Error(`unknown hex color: ${t}`);
};
/** @line 4 */
(e) => {
	if (e.match(N)) {
		((4 === e.length || 7 === e.length) && (e = e.substr(1)),
			3 === e.length && (e = (e = e.split(""))[0] + e[0] + e[1] + e[1] + e[2] + e[2]));
		let t = parseInt(e, 16);
		return [t >> 16, (t >> 8) & 255, 255 & t, 1];
	}
	if (e.match(A)) {
		((5 === e.length || 9 === e.length) && (e = e.substr(1)),
			4 === e.length &&
				(e = (e = e.split(""))[0] + e[0] + e[1] + e[1] + e[2] + e[2] + e[3] + e[3]));
		let t = parseInt(e, 16);
		return [(t >> 24) & 255, (t >> 16) & 255, (t >> 8) & 255, (255 & t) / 255];
	}
	throw Error(`unknown hex color: ${e}`);
};
/**
 * @package chroma-js
 * @version 3.3.0
 * @source https://unpkg.com/chroma-js@3.3.0/src/io/hex/index.js
 * @license (BSD-3-Clause AND Apache-2.0)
 */
/** @line 18 */
(h, ...rest) => {
	if (
		!rest.length &&
		type_default(h) === "string" &&
		[3, 4, 5, 6, 7, 8, 9].indexOf(h.length) >= 0
	) {
		return "hex";
	}
};
/** @line 18 */
(t, ...r) => {
	if (!r.length && h(t) === "string" && [3, 4, 5, 6, 7, 8, 9].indexOf(t.length) >= 0) return "hex";
};
/** @line 18 */
(e, ...t) => {
	if (!t.length && "string" === i(e) && [3, 4, 5, 6, 7, 8, 9].indexOf(e.length) >= 0) return "hex";
};
/**
 * @package chroma-js
 * @version 3.3.0
 * @source https://unpkg.com/chroma-js@3.3.0/src/io/hex/rgb2hex.js
 * @license (BSD-3-Clause AND Apache-2.0)
 */
/** @line 4 */
(...args) => {
	let [r, g, b, a] = unpack_default(args, "rgba");
	let mode = last_default(args) || "auto";
	if (a === void 0) a = 1;
	if (mode === "auto") {
		mode = a < 1 ? "rgba" : "rgb";
	}
	r = round(r);
	g = round(g);
	b = round(b);
	const u = (r << 16) | (g << 8) | b;
	let str = "000000" + u.toString(16);
	str = str.substr(str.length - 6);
	let hxa = "0" + round(a * 255).toString(16);
	hxa = hxa.substr(hxa.length - 2);
	switch (mode.toLowerCase()) {
		case "rgba":
			return `#${str}${hxa}`;
		case "argb":
			return `#${hxa}${str}`;
		default:
			return `#${str}`;
	}
};
/** @line 4 */
(...t) => {
	let [r, e, o, n] = b(t, "rgba"),
		c = Z(t) || "auto";
	(n === void 0 && (n = 1),
		c === "auto" && (c = n < 1 ? "rgba" : "rgb"),
		(r = vt(r)),
		(e = vt(e)),
		(o = vt(o)));
	let i = "000000" + ((r << 16) | (e << 8) | o).toString(16);
	i = i.substr(i.length - 6);
	let l = "0" + vt(n * 255).toString(16);
	switch (((l = l.substr(l.length - 2)), c.toLowerCase())) {
		case "rgba":
			return `#${i}${l}`;
		case "argb":
			return `#${l}${i}`;
		default:
			return `#${i}`;
	}
};
/** @line 4 */
(...e) => {
	let [t, r, a, n] = s(e, "rgba"),
		l = u(e) || "auto";
	(void 0 === n && (n = 1), "auto" === l && (l = n < 1 ? "rgba" : "rgb"), (t = $(t)));
	let f = "000000" + ((t << 16) | ((r = $(r)) << 8) | (a = $(a))).toString(16);
	f = f.substr(f.length - 6);
	let o = "0" + $(255 * n).toString(16);
	switch (((o = o.substr(o.length - 2)), l.toLowerCase())) {
		case "rgba":
			return `#${f}${o}`;
		case "argb":
			return `#${o}${f}`;
		default:
			return `#${f}`;
	}
};
/**
 * @package chroma-js
 * @version 3.3.0
 * @source https://unpkg.com/chroma-js@3.3.0/src/io/hsi/hsi2rgb.js
 * @license (BSD-3-Clause AND Apache-2.0)
 */
/** @line 9 */
(...args) => {
	args = unpack_default(args, "hsi");
	let [h, s, i] = args;
	let r, g, b;
	if (isNaN(h)) h = 0;
	if (isNaN(s)) s = 0;
	if (h > 360) h -= 360;
	if (h < 0) h += 360;
	h /= 360;
	if (h < 1 / 3) {
		b = (1 - s) / 3;
		r = (1 + (s * cos2(TWOPI * h)) / cos2(PITHIRD - TWOPI * h)) / 3;
		g = 1 - (b + r);
	} else if (h < 2 / 3) {
		h -= 1 / 3;
		r = (1 - s) / 3;
		g = (1 + (s * cos2(TWOPI * h)) / cos2(PITHIRD - TWOPI * h)) / 3;
		b = 1 - (r + g);
	} else {
		h -= 2 / 3;
		g = (1 - s) / 3;
		b = (1 + (s * cos2(TWOPI * h)) / cos2(PITHIRD - TWOPI * h)) / 3;
		r = 1 - (g + b);
	}
	r = limit_default(i * r * 3);
	g = limit_default(i * g * 3);
	b = limit_default(i * b * 3);
	return [r * 255, g * 255, b * 255, args.length > 3 ? args[3] : 1];
};
/** @line 9 */
(...t) => {
	t = b(t, "hsi");
	let [r, e, o] = t,
		n,
		c,
		f;
	return (
		isNaN(r) && (r = 0),
		isNaN(e) && (e = 0),
		r > 360 && (r -= 360),
		r < 0 && (r += 360),
		(r /= 360),
		r < 1 / 3
			? ((f = (1 - e) / 3), (n = (1 + (e * ut(W * r)) / ut(Nt - W * r)) / 3), (c = 1 - (f + n)))
			: r < 2 / 3
				? ((r -= 1 / 3),
					(n = (1 - e) / 3),
					(c = (1 + (e * ut(W * r)) / ut(Nt - W * r)) / 3),
					(f = 1 - (n + c)))
				: ((r -= 2 / 3),
					(c = (1 - e) / 3),
					(f = (1 + (e * ut(W * r)) / ut(Nt - W * r)) / 3),
					(n = 1 - (c + f))),
		(n = G(o * n * 3)),
		(c = G(o * c * 3)),
		(f = G(o * f * 3)),
		[n * 255, c * 255, f * 255, t.length > 3 ? t[3] : 1]
	);
};
/** @line 9 */
(...e) => {
	let t,
		r,
		a,
		[n, l, o] = (e = s(e, "hsi"));
	return (
		isNaN(n) && (n = 0),
		isNaN(l) && (l = 0),
		n > 360 && (n -= 360),
		n < 0 && (n += 360),
		(n /= 360) < 1 / 3
			? (r = 1 - ((a = (1 - l) / 3) + (t = (1 + (l * eu(p * n)) / eu(w - p * n)) / 3)))
			: n < 2 / 3
				? ((n -= 1 / 3),
					(a = 1 - ((t = (1 - l) / 3) + (r = (1 + (l * eu(p * n)) / eu(w - p * n)) / 3))))
				: ((n -= 2 / 3),
					(t = 1 - ((r = (1 - l) / 3) + (a = (1 + (l * eu(p * n)) / eu(w - p * n)) / 3)))),
		(t = f(o * t * 3)),
		[255 * t, 255 * (r = f(o * r * 3)), 255 * (a = f(o * a * 3)), e.length > 3 ? e[3] : 1]
	);
};
/**
 * @package chroma-js
 * @version 3.3.0
 * @source https://unpkg.com/chroma-js@3.3.0/src/io/hsi/rgb2hsi.js
 * @license (BSD-3-Clause AND Apache-2.0)
 */
/** @line 4 */
(...args) => {
	let [r, g, b] = unpack_default(args, "rgb");
	r /= 255;
	g /= 255;
	b /= 255;
	let h;
	const min_ = min3(r, g, b);
	const i = (r + g + b) / 3;
	const s = i > 0 ? 1 - min_ / i : 0;
	if (s === 0) {
		h = NaN;
	} else {
		h = (r - g + (r - b)) / 2;
		h /= sqrt3((r - g) * (r - g) + (r - b) * (g - b));
		h = acos(h);
		if (b > g) {
			h = TWOPI - h;
		}
		h /= TWOPI;
	}
	return [h * 360, s, i];
};
/** @line 4 */
(...t) => {
	let [r, e, o] = b(t, "rgb");
	((r /= 255), (e /= 255), (o /= 255));
	let n,
		c = _o(r, e, o),
		f = (r + e + o) / 3,
		i = f > 0 ? 1 - c / f : 0;
	return (
		i === 0
			? (n = NaN)
			: ((n = (r - e + (r - o)) / 2),
				(n /= Co((r - e) * (r - e) + (r - o) * (e - o))),
				(n = Mo(n)),
				o > e && (n = W - n),
				(n /= W)),
		[n * 360, i, f]
	);
};
/** @line 4 */
(...e) => {
	let t,
		[r, a, n] = s(e, "rgb"),
		l = eh((r /= 255), (a /= 255), (n /= 255)),
		f = (r + a + n) / 3,
		o = f > 0 ? 1 - l / f : 0;
	return (
		0 === o
			? (t = 0 / 0)
			: ((t = ed((t = (r - a + (r - n)) / 2 / eb((r - a) * (r - a) + (r - n) * (a - n))))),
				n > a && (t = p - t),
				(t /= p)),
		[360 * t, o, f]
	);
};
/**
 * @package chroma-js
 * @version 3.3.0
 * @source https://unpkg.com/chroma-js@3.3.0/src/io/hsl/hsl2rgb.js
 * @license (BSD-3-Clause AND Apache-2.0)
 */
/** @line 3 */
(...args) => {
	args = unpack_default(args, "hsla");
	const [h, s, l] = args;
	let r, g, b;
	if (s === 0) {
		r = g = b = l * 255;
	} else {
		const t3 = [0, 0, 0];
		const c = [0, 0, 0];
		const t2 = l < 0.5 ? l * (1 + s) : l + s - l * s;
		const t1 = 2 * l - t2;
		const h_ = h / 360;
		t3[0] = h_ + 1 / 3;
		t3[1] = h_;
		t3[2] = h_ - 1 / 3;
		for (let i = 0; i < 3; i++) {
			if (t3[i] < 0) t3[i] += 1;
			if (t3[i] > 1) t3[i] -= 1;
			if (6 * t3[i] < 1) c[i] = t1 + (t2 - t1) * 6 * t3[i];
			else if (2 * t3[i] < 1) c[i] = t2;
			else if (3 * t3[i] < 2) c[i] = t1 + (t2 - t1) * (2 / 3 - t3[i]) * 6;
			else c[i] = t1;
		}
		[r, g, b] = [c[0] * 255, c[1] * 255, c[2] * 255];
	}
	if (args.length > 3) {
		return [r, g, b, args[3]];
	}
	return [r, g, b, 1];
};
/** @line 3 */
(...t) => {
	t = b(t, "hsla");
	let [r, e, o] = t,
		n,
		c,
		f;
	if (e === 0) n = c = f = o * 255;
	else {
		let i = [0, 0, 0],
			l = [0, 0, 0],
			s = o < 0.5 ? o * (1 + e) : o + e - o * e,
			p = 2 * o - s,
			d = r / 360;
		((i[0] = d + 1 / 3), (i[1] = d), (i[2] = d - 1 / 3));
		for (let u = 0; u < 3; u++)
			(i[u] < 0 && (i[u] += 1),
				i[u] > 1 && (i[u] -= 1),
				6 * i[u] < 1
					? (l[u] = p + (s - p) * 6 * i[u])
					: 2 * i[u] < 1
						? (l[u] = s)
						: 3 * i[u] < 2
							? (l[u] = p + (s - p) * (2 / 3 - i[u]) * 6)
							: (l[u] = p));
		[n, c, f] = [l[0] * 255, l[1] * 255, l[2] * 255];
	}
	return t.length > 3 ? [n, c, f, t[3]] : [n, c, f, 1];
};
/** @line 3 */
(...e) => {
	let t,
		r,
		a,
		[n, l, f] = (e = s(e, "hsla"));
	if (0 === l) t = r = a = 255 * f;
	else {
		let e = [0, 0, 0],
			o = [0, 0, 0],
			c = f < 0.5 ? f * (1 + l) : f + l - f * l,
			i = 2 * f - c,
			s = n / 360;
		((e[0] = s + 1 / 3), (e[1] = s), (e[2] = s - 1 / 3));
		for (let t = 0; t < 3; t++)
			(e[t] < 0 && (e[t] += 1),
				e[t] > 1 && (e[t] -= 1),
				6 * e[t] < 1
					? (o[t] = i + (c - i) * 6 * e[t])
					: 2 * e[t] < 1
						? (o[t] = c)
						: 3 * e[t] < 2
							? (o[t] = i + (c - i) * (2 / 3 - e[t]) * 6)
							: (o[t] = i));
		[t, r, a] = [255 * o[0], 255 * o[1], 255 * o[2]];
	}
	return e.length > 3 ? [t, r, a, e[3]] : [t, r, a, 1];
};
/**
 * @package chroma-js
 * @version 3.3.0
 * @source https://unpkg.com/chroma-js@3.3.0/src/io/hsl/rgb2hsl.js
 * @license (BSD-3-Clause AND Apache-2.0)
 */
/** @line 11 */
(...args) => {
	args = unpack_default(args, "rgba");
	let [r, g, b] = args;
	r /= 255;
	g /= 255;
	b /= 255;
	const minRgb = min2(r, g, b);
	const maxRgb = max2(r, g, b);
	const l = (maxRgb + minRgb) / 2;
	let s, h;
	if (maxRgb === minRgb) {
		s = 0;
		h = Number.NaN;
	} else {
		s = l < 0.5 ? (maxRgb - minRgb) / (maxRgb + minRgb) : (maxRgb - minRgb) / (2 - maxRgb - minRgb);
	}
	if (r == maxRgb) h = (g - b) / (maxRgb - minRgb);
	else if (g == maxRgb) h = 2 + (b - r) / (maxRgb - minRgb);
	else if (b == maxRgb) h = 4 + (r - g) / (maxRgb - minRgb);
	h *= 60;
	if (h < 0) h += 360;
	if (args.length > 3 && args[3] !== void 0) return [h, s, l, args[3]];
	return [h, s, l];
};
/** @line 11 */
(...t) => {
	t = b(t, "rgba");
	let [r, e, o] = t;
	((r /= 255), (e /= 255), (o /= 255));
	let n = At(r, e, o),
		c = Lt(r, e, o),
		f = (c + n) / 2,
		i,
		l;
	return (
		c === n
			? ((i = 0), (l = Number.NaN))
			: (i = f < 0.5 ? (c - n) / (c + n) : (c - n) / (2 - c - n)),
		r == c
			? (l = (e - o) / (c - n))
			: e == c
				? (l = 2 + (o - r) / (c - n))
				: o == c && (l = 4 + (r - e) / (c - n)),
		(l *= 60),
		l < 0 && (l += 360),
		t.length > 3 && t[3] !== void 0 ? [l, i, f, t[3]] : [l, i, f]
	);
};
/** @line 11 */
(...e) => {
	let t,
		r,
		[a, n, l] = (e = s(e, "rgba")),
		f = b((a /= 255), (n /= 255), (l /= 255)),
		o = d(a, n, l),
		c = (o + f) / 2;
	return (o === f
		? ((t = 0), (r = 0 / 0))
		: (t = c < 0.5 ? (o - f) / (o + f) : (o - f) / (2 - o - f)),
	a == o
		? (r = (n - l) / (o - f))
		: n == o
			? (r = 2 + (l - a) / (o - f))
			: l == o && (r = 4 + (a - n) / (o - f)),
	(r *= 60) < 0 && (r += 360),
	e.length > 3 && void 0 !== e[3])
		? [r, t, c, e[3]]
		: [r, t, c];
};
/**
 * @package chroma-js
 * @version 3.3.0
 * @source https://unpkg.com/chroma-js@3.3.0/src/io/hsv/hsv2rgb.js
 * @license (BSD-3-Clause AND Apache-2.0)
 */
/** @line 4 */
(...args) => {
	args = unpack_default(args, "hsv");
	let [h, s, v] = args;
	let r, g, b;
	v *= 255;
	if (s === 0) {
		r = g = b = v;
	} else {
		if (h === 360) h = 0;
		if (h > 360) h -= 360;
		if (h < 0) h += 360;
		h /= 60;
		const i = floor2(h);
		const f = h - i;
		const p = v * (1 - s);
		const q = v * (1 - s * f);
		const t = v * (1 - s * (1 - f));
		switch (i) {
			case 0:
				[r, g, b] = [v, t, p];
				break;
			case 1:
				[r, g, b] = [q, v, p];
				break;
			case 2:
				[r, g, b] = [p, v, t];
				break;
			case 3:
				[r, g, b] = [p, q, v];
				break;
			case 4:
				[r, g, b] = [t, p, v];
				break;
			case 5:
				[r, g, b] = [v, p, q];
				break;
		}
	}
	return [r, g, b, args.length > 3 ? args[3] : 1];
};
/** @line 4 */
(...t) => {
	t = b(t, "hsv");
	let [r, e, o] = t,
		n,
		c,
		f;
	if (((o *= 255), e === 0)) n = c = f = o;
	else {
		(r === 360 && (r = 0), r > 360 && (r -= 360), r < 0 && (r += 360), (r /= 60));
		let i = vo(r),
			l = r - i,
			s = o * (1 - e),
			p = o * (1 - e * l),
			d = o * (1 - e * (1 - l));
		switch (i) {
			case 0:
				[n, c, f] = [o, d, s];
				break;
			case 1:
				[n, c, f] = [p, o, s];
				break;
			case 2:
				[n, c, f] = [s, o, d];
				break;
			case 3:
				[n, c, f] = [s, p, o];
				break;
			case 4:
				[n, c, f] = [d, s, o];
				break;
			case 5:
				[n, c, f] = [o, s, p];
				break;
		}
	}
	return [n, c, f, t.length > 3 ? t[3] : 1];
};
/** @line 4 */
(...e) => {
	let t,
		r,
		a,
		[n, l, f] = (e = s(e, "hsv"));
	if (((f *= 255), 0 === l)) t = r = a = f;
	else {
		(360 === n && (n = 0), n > 360 && (n -= 360), n < 0 && (n += 360));
		let e = ey((n /= 60)),
			o = n - e,
			c = f * (1 - l),
			i = f * (1 - l * o),
			s = f * (1 - l * (1 - o));
		switch (e) {
			case 0:
				[t, r, a] = [f, s, c];
				break;
			case 1:
				[t, r, a] = [i, f, c];
				break;
			case 2:
				[t, r, a] = [c, f, s];
				break;
			case 3:
				[t, r, a] = [c, i, f];
				break;
			case 4:
				[t, r, a] = [s, c, f];
				break;
			case 5:
				[t, r, a] = [f, c, i];
		}
	}
	return [t, r, a, e.length > 3 ? e[3] : 1];
};
/**
 * @package chroma-js
 * @version 3.3.0
 * @source https://unpkg.com/chroma-js@3.3.0/src/io/hsv/rgb2hsv.js
 * @license (BSD-3-Clause AND Apache-2.0)
 */
/** @line 10 */
(...args) => {
	args = unpack_default(args, "rgb");
	let [r, g, b] = args;
	const min_ = min4(r, g, b);
	const max_ = max3(r, g, b);
	const delta = max_ - min_;
	let h, s, v;
	v = max_ / 255;
	if (max_ === 0) {
		h = Number.NaN;
		s = 0;
	} else {
		s = delta / max_;
		if (r === max_) h = (g - b) / delta;
		if (g === max_) h = 2 + (b - r) / delta;
		if (b === max_) h = 4 + (r - g) / delta;
		h *= 60;
		if (h < 0) h += 360;
	}
	return [h, s, v];
};
/** @line 10 */
(...t) => {
	t = b(t, "rgb");
	let [r, e, o] = t,
		n = jo(r, e, o),
		c = Oo(r, e, o),
		f = c - n,
		i,
		l,
		s;
	return (
		(s = c / 255),
		c === 0
			? ((i = Number.NaN), (l = 0))
			: ((l = f / c),
				r === c && (i = (e - o) / f),
				e === c && (i = 2 + (o - r) / f),
				o === c && (i = 4 + (r - e) / f),
				(i *= 60),
				i < 0 && (i += 360)),
		[i, l, s]
	);
};
/** @line 10 */
(...e) => {
	let t,
		r,
		[a, n, l] = (e = s(e, "rgb")),
		f = ek(a, n, l),
		o = ev(a, n, l),
		c = o - f;
	return (
		0 === o
			? ((t = 0 / 0), (r = 0))
			: ((r = c / o),
				a === o && (t = (n - l) / c),
				n === o && (t = 2 + (l - a) / c),
				l === o && (t = 4 + (a - n) / c),
				(t *= 60) < 0 && (t += 360)),
		[t, r, o / 255]
	);
};
/**
 * @package chroma-js
 * @version 3.3.0
 * @source https://unpkg.com/chroma-js@3.3.0/src/io/lab/lab-constants.js
 * @license (BSD-3-Clause AND Apache-2.0)
 */
/** @line 108 */
(function setLabWhitePoint(name) {
	const ill = ILLUMINANTS.get(String(name).toLowerCase());
	if (!ill) {
		throw new Error("unknown Lab illuminant " + name);
	}
	labConstants.labWhitePoint = name;
	labConstants.Xn = ill[0];
	labConstants.Zn = ill[1];
});
/** @line 108 */
(function I(t) {
	let r = qe.get(String(t).toLowerCase());
	if (!r) throw new Error("unknown Lab illuminant " + t);
	((wt.labWhitePoint = t), (wt.Xn = r[0]), (wt.Zn = r[1]));
});
/** @line 108 */
(function L(e) {
	let t = R.get(String(e).toLowerCase());
	if (!t) throw Error("unknown Lab illuminant " + e);
	((P.labWhitePoint = e), (P.Xn = t[0]), (P.Zn = t[1]));
});
/**
 * @package chroma-js
 * @version 3.3.0
 * @source https://unpkg.com/chroma-js@3.3.0/src/io/lab/lab2rgb.js
 * @license (BSD-3-Clause AND Apache-2.0)
 */
/** @line 9 */
(...args) => {
	args = unpack_default(args, "lab");
	const [L, a, b] = args;
	const [x, y, z] = lab2xyz(L, a, b);
	const [r, g, b_] = xyz2rgb(x, y, z);
	return [r, g, b_, args.length > 3 ? args[3] : 1];
};
/** @line 9 */
(...t) => {
	t = b(t, "lab");
	let [r, e, o] = t,
		[n, c, f] = Ke(r, e, o),
		[i, l, s] = Vt(n, c, f);
	return [i, l, s, t.length > 3 ? t[3] : 1];
};
/** @line 17 */
(L, a, b) => {
	const { kE, kK, kKE, Xn, Yn, Zn } = lab_constants_default;
	const fy = (L + 16) / 116;
	const fx = 2e-3 * a + fy;
	const fz = fy - 5e-3 * b;
	const fx3 = fx * fx * fx;
	const fz3 = fz * fz * fz;
	const xr = fx3 > kE ? fx3 : (116 * fx - 16) / kK;
	const yr = L > kKE ? Math.pow((L + 16) / 116, 3) : L / kK;
	const zr = fz3 > kE ? fz3 : (116 * fz - 16) / kK;
	const x = xr * Xn;
	const y = yr * Yn;
	const z = zr * Zn;
	return [x, y, z];
};
/** @line 17 */
(t, r, e) => {
	let { kE: o, kK: n, kKE: c, Xn: f, Yn: i, Zn: l } = V,
		s = (t + 16) / 116,
		p = 0.002 * r + s,
		d = s - 0.005 * e,
		u = p * p * p,
		k = d * d * d,
		A = u > o ? u : (116 * p - 16) / n,
		R = t > c ? Math.pow((t + 16) / 116, 3) : t / n,
		_ = k > o ? k : (116 * d - 16) / n,
		y = A * f,
		S = R * i,
		z = _ * l;
	return [y, S, z];
};
/** @line 38 */
(linear) => {
	const sign = Math.sign(linear);
	linear = Math.abs(linear);
	return (linear <= 31308e-7 ? linear * 12.92 : 1.055 * Math.pow(linear, 1 / 2.4) - 0.055) * sign;
};
/** @line 38 */
(t) => {
	let r = Math.sign(t);
	return (
		(t = Math.abs(t)), (t <= 0.0031308 ? t * 12.92 : 1.055 * Math.pow(t, 1 / 2.4) - 0.055) * r
	);
};
/** @line 38 */
(e) => {
	let t = Math.sign(e);
	return ((e = Math.abs(e)) <= 0.0031308 ? 12.92 * e : 1.055 * Math.pow(e, 1 / 2.4) - 0.055) * t;
};
/** @line 49 */
(x, y, z) => {
	const { MtxAdaptMa, MtxAdaptMaI, MtxXYZ2RGB, RefWhiteRGB, Xn, Yn, Zn } = lab_constants_default;
	const As = Xn * MtxAdaptMa.m00 + Yn * MtxAdaptMa.m10 + Zn * MtxAdaptMa.m20;
	const Bs = Xn * MtxAdaptMa.m01 + Yn * MtxAdaptMa.m11 + Zn * MtxAdaptMa.m21;
	const Cs = Xn * MtxAdaptMa.m02 + Yn * MtxAdaptMa.m12 + Zn * MtxAdaptMa.m22;
	const Ad =
		RefWhiteRGB.X * MtxAdaptMa.m00 +
		RefWhiteRGB.Y * MtxAdaptMa.m10 +
		RefWhiteRGB.Z * MtxAdaptMa.m20;
	const Bd =
		RefWhiteRGB.X * MtxAdaptMa.m01 +
		RefWhiteRGB.Y * MtxAdaptMa.m11 +
		RefWhiteRGB.Z * MtxAdaptMa.m21;
	const Cd =
		RefWhiteRGB.X * MtxAdaptMa.m02 +
		RefWhiteRGB.Y * MtxAdaptMa.m12 +
		RefWhiteRGB.Z * MtxAdaptMa.m22;
	const X1 = (x * MtxAdaptMa.m00 + y * MtxAdaptMa.m10 + z * MtxAdaptMa.m20) * (Ad / As);
	const Y1 = (x * MtxAdaptMa.m01 + y * MtxAdaptMa.m11 + z * MtxAdaptMa.m21) * (Bd / Bs);
	const Z1 = (x * MtxAdaptMa.m02 + y * MtxAdaptMa.m12 + z * MtxAdaptMa.m22) * (Cd / Cs);
	const X2 = X1 * MtxAdaptMaI.m00 + Y1 * MtxAdaptMaI.m10 + Z1 * MtxAdaptMaI.m20;
	const Y2 = X1 * MtxAdaptMaI.m01 + Y1 * MtxAdaptMaI.m11 + Z1 * MtxAdaptMaI.m21;
	const Z2 = X1 * MtxAdaptMaI.m02 + Y1 * MtxAdaptMaI.m12 + Z1 * MtxAdaptMaI.m22;
	const r = compand(X2 * MtxXYZ2RGB.m00 + Y2 * MtxXYZ2RGB.m10 + Z2 * MtxXYZ2RGB.m20);
	const g = compand(X2 * MtxXYZ2RGB.m01 + Y2 * MtxXYZ2RGB.m11 + Z2 * MtxXYZ2RGB.m21);
	const b = compand(X2 * MtxXYZ2RGB.m02 + Y2 * MtxXYZ2RGB.m12 + Z2 * MtxXYZ2RGB.m22);
	return [r * 255, g * 255, b * 255];
};
/** @line 49 */
(t, r, e) => {
	let { MtxAdaptMa: o, MtxAdaptMaI: n, MtxXYZ2RGB: c, RefWhiteRGB: f, Xn: i, Yn: l, Zn: s } = V,
		p = i * o.m00 + l * o.m10 + s * o.m20,
		d = i * o.m01 + l * o.m11 + s * o.m21,
		u = i * o.m02 + l * o.m12 + s * o.m22,
		k = f.X * o.m00 + f.Y * o.m10 + f.Z * o.m20,
		A = f.X * o.m01 + f.Y * o.m11 + f.Z * o.m21,
		R = f.X * o.m02 + f.Y * o.m12 + f.Z * o.m22,
		_ = (t * o.m00 + r * o.m10 + e * o.m20) * (k / p),
		y = (t * o.m01 + r * o.m11 + e * o.m21) * (A / d),
		S = (t * o.m02 + r * o.m12 + e * o.m22) * (R / u),
		z = _ * n.m00 + y * n.m10 + S * n.m20,
		j = _ * n.m01 + y * n.m11 + S * n.m21,
		T = _ * n.m02 + y * n.m12 + S * n.m22,
		X = Ft(z * c.m00 + j * c.m10 + T * c.m20),
		U = Ft(z * c.m01 + j * c.m11 + T * c.m21),
		E = Ft(z * c.m02 + j * c.m12 + T * c.m22);
	return [X * 255, U * 255, E * 255];
};
/**
 * @package chroma-js
 * @version 3.3.0
 * @source https://unpkg.com/chroma-js@3.3.0/src/io/lab/rgb2lab.js
 * @license (BSD-3-Clause AND Apache-2.0)
 */
/** @line 11 */
(function xyz2lab(x, y, z) {
	const { Xn, Yn, Zn, kE, kK } = lab_constants_default;
	const xr = x / Xn;
	const yr = y / Yn;
	const zr = z / Zn;
	const fx = xr > kE ? Math.pow(xr, 1 / 3) : (kK * xr + 16) / 116;
	const fy = yr > kE ? Math.pow(yr, 1 / 3) : (kK * yr + 16) / 116;
	const fz = zr > kE ? Math.pow(zr, 1 / 3) : (kK * zr + 16) / 116;
	return [116 * fy - 16, 500 * (fx - fy), 200 * (fy - fz)];
});
/** @line 11 */
(function Fe(t, r, e) {
	let { Xn: o, Yn: n, Zn: c, kE: f, kK: i } = V,
		l = t / o,
		s = r / n,
		p = e / c,
		d = l > f ? Math.pow(l, 1 / 3) : (i * l + 16) / 116,
		u = s > f ? Math.pow(s, 1 / 3) : (i * s + 16) / 116,
		k = p > f ? Math.pow(p, 1 / 3) : (i * p + 16) / 116;
	return [116 * u - 16, 500 * (d - u), 200 * (u - k)];
});
/** @line 24 */
(function gammaAdjustSRGB(companded) {
	const sign = Math.sign(companded);
	companded = Math.abs(companded);
	const linear =
		companded <= 0.04045 ? companded / 12.92 : Math.pow((companded + 0.055) / 1.055, 2.4);
	return linear * sign;
});
/** @line 24 */
(function Ut(t) {
	let r = Math.sign(t);
	return ((t = Math.abs(t)), (t <= 0.04045 ? t / 12.92 : Math.pow((t + 0.055) / 1.055, 2.4)) * r);
});
/** @line 24 */
(function Y(e) {
	let t = Math.sign(e);
	return ((e = Math.abs(e)) <= 0.04045 ? e / 12.92 : Math.pow((e + 0.055) / 1.055, 2.4)) * t;
});
/** @line 34 */
(r, g, b) => {
	r = gammaAdjustSRGB(r / 255);
	g = gammaAdjustSRGB(g / 255);
	b = gammaAdjustSRGB(b / 255);
	const { MtxRGB2XYZ, MtxAdaptMa, MtxAdaptMaI, Xn, Yn, Zn, As, Bs, Cs } = lab_constants_default;
	let x = r * MtxRGB2XYZ.m00 + g * MtxRGB2XYZ.m10 + b * MtxRGB2XYZ.m20;
	let y = r * MtxRGB2XYZ.m01 + g * MtxRGB2XYZ.m11 + b * MtxRGB2XYZ.m21;
	let z = r * MtxRGB2XYZ.m02 + g * MtxRGB2XYZ.m12 + b * MtxRGB2XYZ.m22;
	const Ad = Xn * MtxAdaptMa.m00 + Yn * MtxAdaptMa.m10 + Zn * MtxAdaptMa.m20;
	const Bd = Xn * MtxAdaptMa.m01 + Yn * MtxAdaptMa.m11 + Zn * MtxAdaptMa.m21;
	const Cd = Xn * MtxAdaptMa.m02 + Yn * MtxAdaptMa.m12 + Zn * MtxAdaptMa.m22;
	let X = x * MtxAdaptMa.m00 + y * MtxAdaptMa.m10 + z * MtxAdaptMa.m20;
	let Y = x * MtxAdaptMa.m01 + y * MtxAdaptMa.m11 + z * MtxAdaptMa.m21;
	let Z = x * MtxAdaptMa.m02 + y * MtxAdaptMa.m12 + z * MtxAdaptMa.m22;
	X *= Ad / As;
	Y *= Bd / Bs;
	Z *= Cd / Cs;
	x = X * MtxAdaptMaI.m00 + Y * MtxAdaptMaI.m10 + Z * MtxAdaptMaI.m20;
	y = X * MtxAdaptMaI.m01 + Y * MtxAdaptMaI.m11 + Z * MtxAdaptMaI.m21;
	z = X * MtxAdaptMaI.m02 + Y * MtxAdaptMaI.m12 + Z * MtxAdaptMaI.m22;
	return [x, y, z];
};
/** @line 34 */
(t, r, e) => {
	((t = Ut(t / 255)), (r = Ut(r / 255)), (e = Ut(e / 255)));
	let {
			MtxRGB2XYZ: o,
			MtxAdaptMa: n,
			MtxAdaptMaI: c,
			Xn: f,
			Yn: i,
			Zn: l,
			As: s,
			Bs: p,
			Cs: d,
		} = V,
		u = t * o.m00 + r * o.m10 + e * o.m20,
		k = t * o.m01 + r * o.m11 + e * o.m21,
		A = t * o.m02 + r * o.m12 + e * o.m22,
		R = f * n.m00 + i * n.m10 + l * n.m20,
		_ = f * n.m01 + i * n.m11 + l * n.m21,
		y = f * n.m02 + i * n.m12 + l * n.m22,
		S = u * n.m00 + k * n.m10 + A * n.m20,
		z = u * n.m01 + k * n.m11 + A * n.m21,
		j = u * n.m02 + k * n.m12 + A * n.m22;
	return (
		(S *= R / s),
		(z *= _ / p),
		(j *= y / d),
		(u = S * c.m00 + z * c.m10 + j * c.m20),
		(k = S * c.m01 + z * c.m11 + j * c.m21),
		(A = S * c.m02 + z * c.m12 + j * c.m22),
		[u, k, A]
	);
};
/**
 * @package chroma-js
 * @version 3.3.0
 * @source https://unpkg.com/chroma-js@3.3.0/src/io/lch/index.js
 * @license (BSD-3-Clause AND Apache-2.0)
 */
/** @line 23 */
(m) =>
	input_default.autodetect.push({
		p: 2,
		test: (...args) => {
			args = unpack_default(args, m);
			if (type_default(args) === "array" && args.length === 3) {
				return m;
			}
		},
	});
/** @line 23 */
(t) =>
	g.autodetect.push({
		p: 2,
		test: (...r) => {
			if (((r = b(r, t)), h(r) === "array" && r.length === 3)) return t;
		},
	});
/** @line 23 */
(e) =>
	M.autodetect.push({
		p: 2,
		test: (...t) => {
			if ("array" === i((t = s(t, e))) && 3 === t.length) return e;
		},
	});
/**
 * @package chroma-js
 * @version 3.3.0
 * @source https://unpkg.com/chroma-js@3.3.0/src/io/lch/lab2lch.js
 * @license (BSD-3-Clause AND Apache-2.0)
 */
/** @line 4 */
(...args) => {
	const [l, a, b] = unpack_default(args, "lab");
	const c = sqrt(a * a + b * b);
	let h = (atan2(b, a) * RAD2DEG + 360) % 360;
	if (round2(c * 1e4) === 0) h = Number.NaN;
	return [l, c, h];
};
/** @line 4 */
(...t) => {
	let [r, e, o] = b(t, "lab"),
		n = fo(e * e + o * o),
		c = (co(o, e) * Mr + 360) % 360;
	return (io(n * 1e4) === 0 && (c = Number.NaN), [r, n, c]);
};
/** @line 4 */
(...e) => {
	let [t, r, a] = s(e, "lab"),
		n = H(r * r + a * a),
		l = (J(a, r) * k + 360) % 360;
	return (0 === Q(1e4 * n) && (l = 0 / 0), [t, n, l]);
};
/**
 * @package chroma-js
 * @version 3.3.0
 * @source https://unpkg.com/chroma-js@3.3.0/src/io/lch/lch2lab.js
 * @license (BSD-3-Clause AND Apache-2.0)
 */
/** @line 4 */
(...args) => {
	let [l, c, h] = unpack_default(args, "lch");
	if (isNaN(h)) h = 0;
	h = h * DEG2RAD;
	return [l, cos(h) * c, sin(h) * c];
};
/** @line 4 */
(...t) => {
	let [r, e, o] = b(t, "lch");
	return (isNaN(o) && (o = 0), (o = o * Cr), [r, ro(o) * e, to(o) * e]);
};
/** @line 4 */
(...e) => {
	let [t, r, a] = s(e, "lch");
	return (isNaN(a) && (a = 0), [t, V((a *= y)) * r, U(a) * r]);
};
/**
 * @package chroma-js
 * @version 3.3.0
 * @source https://unpkg.com/chroma-js@3.3.0/src/io/lch/lch2rgb.js
 * @license (BSD-3-Clause AND Apache-2.0)
 */
/** @line 5 */
(...args) => {
	args = unpack_default(args, "lch");
	const [l, c, h] = args;
	const [L, a, b_] = lch2lab_default(l, c, h);
	const [r, g, b] = lab2rgb_default(L, a, b_);
	return [r, g, b, args.length > 3 ? args[3] : 1];
};
/** @line 5 */
(...t) => {
	t = b(t, "lch");
	let [r, e, o] = t,
		[n, c, f] = jt(r, e, o),
		[i, l, s] = at(n, c, f);
	return [i, l, s, t.length > 3 ? t[3] : 1];
};
/** @line 5 */
(...e) => {
	let [t, r, a] = (e = s(e, "lch")),
		[n, l, f] = D(t, r, a),
		[o, c, i] = q(n, l, f);
	return [o, c, i, e.length > 3 ? e[3] : 1];
};
/**
 * @package chroma-js
 * @version 3.3.0
 * @source https://unpkg.com/chroma-js@3.3.0/src/io/named/index.js
 * @license (BSD-3-Clause AND Apache-2.0)
 */
/** @line 9 */
(function () {
	const hex2 = rgb2hex_default(this._rgb, "rgb");
	for (let n of Object.keys(w3cx11_default)) {
		if (w3cx11_default[n] === hex2) return n.toLowerCase();
	}
	return hex2;
});
/** @line 9 */
(function () {
	let t = Pt(this._rgb, "rgb");
	for (let r of Object.keys(J)) if (J[r] === t) return r.toLowerCase();
	return t;
});
/**
 * @package chroma-js
 * @version 3.3.0
 * @source https://unpkg.com/chroma-js@3.3.0/src/io/num/index.js
 * @license (BSD-3-Clause AND Apache-2.0)
 */
/** @line 20 */
(...args) => {
	if (
		args.length === 1 &&
		type_default(args[0]) === "number" &&
		args[0] >= 0 &&
		args[0] <= 16777215
	) {
		return "num";
	}
};
/** @line 20 */
(...t) => {
	if (t.length === 1 && h(t[0]) === "number" && t[0] >= 0 && t[0] <= 16777215) return "num";
};
/** @line 20 */
(...e) => {
	if (1 === e.length && "number" === i(e[0]) && e[0] >= 0 && e[0] <= 0xffffff) return "num";
};
/**
 * @package chroma-js
 * @version 3.3.0
 * @source https://unpkg.com/chroma-js@3.3.0/src/io/num/num2rgb.js
 * @license (BSD-3-Clause AND Apache-2.0)
 */
/** @line 3 */
(num3) => {
	if (type_default(num3) == "number" && num3 >= 0 && num3 <= 16777215) {
		const r = num3 >> 16;
		const g = (num3 >> 8) & 255;
		const b = num3 & 255;
		return [r, g, b, 1];
	}
	throw new Error("unknown num color: " + num3);
};
/** @line 3 */
(t) => {
	if (h(t) == "number" && t >= 0 && t <= 16777215) {
		let r = t >> 16,
			e = (t >> 8) & 255,
			o = t & 255;
		return [r, e, o, 1];
	}
	throw new Error("unknown num color: " + t);
};
/** @line 3 */
(e) => {
	if ("number" == i(e) && e >= 0 && e <= 0xffffff) return [e >> 16, (e >> 8) & 255, 255 & e, 1];
	throw Error("unknown num color: " + e);
};
/**
 * @package chroma-js
 * @version 3.3.0
 * @source https://unpkg.com/chroma-js@3.3.0/src/io/oklab/oklab2rgb.js
 * @license (BSD-3-Clause AND Apache-2.0)
 */
/** @line 5 */
(...args) => {
	args = unpack_default(args, "lab");
	const [L, a, b, ...rest] = args;
	const [X, Y, Z] = OKLab_to_XYZ([L, a, b]);
	const [r, g, b_] = xyz2rgb(X, Y, Z);
	return [r, g, b_, ...(rest.length > 0 && rest[0] < 1 ? [rest[0]] : [])];
};
/** @line 5 */
(...t) => {
	t = b(t, "lab");
	let [r, e, o, ...n] = t,
		[c, f, i] = Go([r, e, o]),
		[l, s, p] = Vt(c, f, i);
	return [l, s, p, ...(n.length > 0 && n[0] < 1 ? [n[0]] : [])];
};
/** @line 5 */
(...e) => {
	var t;
	let [r, a, n, ...l] = (e = s(e, "lab")),
		[f, o, c] =
			((t = e_(
				[
					[1, 0.3963377773761749, 0.2158037573099136],
					[1, -0.1055613458156586, -0.0638541728258133],
					[1, -0.0894841775298119, -1.2914855480194092],
				],
				[r, a, n],
			)),
			e_(
				[
					[1.2268798758459243, -0.5578149944602171, 0.2813910456659647],
					[-0.0405757452148008, 1.112286803280317, -0.0717110580655164],
					[-0.0763729366746601, -0.4214933324022432, 1.5869240198367816],
				],
				t.map((e) => e ** 3),
			)),
		[i, u, h] = G(f, o, c);
	return [i, u, h, ...(l.length > 0 && l[0] < 1 ? [l[0]] : [])];
};
/** @line 14 */
(function OKLab_to_XYZ(OKLab) {
	var LMStoXYZ = [
		[1.2268798758459243, -0.5578149944602171, 0.2813910456659647],
		[-0.0405757452148008, 1.112286803280317, -0.0717110580655164],
		[-0.0763729366746601, -0.4214933324022432, 1.5869240198367816],
	];
	var OKLabtoLMS = [
		[1, 0.3963377773761749, 0.2158037573099136],
		[1, -0.1055613458156586, -0.0638541728258133],
		[1, -0.0894841775298119, -1.2914855480194092],
	];
	var LMSnl = multiplyMatrices(OKLabtoLMS, OKLab);
	return multiplyMatrices(
		LMStoXYZ,
		LMSnl.map((c) => c ** 3),
	);
});
/** @line 14 */
(function Go(t) {
	var r = [
			[1.2268798758459243, -0.5578149944602171, 0.2813910456659647],
			[-0.0405757452148008, 1.112286803280317, -0.0717110580655164],
			[-0.0763729366746601, -0.4214933324022432, 1.5869240198367816],
		],
		e = [
			[1, 0.3963377773761749, 0.2158037573099136],
			[1, -0.1055613458156586, -0.0638541728258133],
			[1, -0.0894841775298119, -1.2914855480194092],
		],
		o = it(e, t);
	return it(
		r,
		o.map((n) => n ** 3),
	);
});
/**
 * @package chroma-js
 * @version 3.3.0
 * @source https://unpkg.com/chroma-js@3.3.0/src/io/oklab/rgb2oklab.js
 * @license (BSD-3-Clause AND Apache-2.0)
 */
/** @line 5 */
(...args) => {
	const [r, g, b, ...rest] = unpack_default(args, "rgb");
	const xyz = rgb2xyz(r, g, b);
	const oklab3 = XYZ_to_OKLab(xyz);
	return [...oklab3, ...(rest.length > 0 && rest[0] < 1 ? [rest[0]] : [])];
};
/** @line 5 */
(...t) => {
	let [r, e, o, ...n] = b(t, "rgb"),
		c = Jt(r, e, o);
	return [...$o(c), ...(n.length > 0 && n[0] < 1 ? [n[0]] : [])];
};
/** @line 5 */
(...e) => {
	let t,
		[r, a, n, ...l] = s(e, "rgb");
	return [
		...((t = e_(
			[
				[0.819022437996703, 0.3619062600528904, -0.1288737815209879],
				[0.0329836539323885, 0.9292868615863434, 0.0361446663506424],
				[0.0481771893596242, 0.2642395317527308, 0.6335478284694309],
			],
			X(r, a, n),
		)),
		e_(
			[
				[0.210454268309314, 0.7936177747023054, -0.0040720430116193],
				[1.9779985324311684, -2.42859224204858, 0.450593709617411],
				[0.0259040424655478, 0.7827717124575296, -0.8086757549230774],
			],
			t.map((e) => Math.cbrt(e)),
		)),
		...(l.length > 0 && l[0] < 1 ? [l[0]] : []),
	];
};
/** @line 13 */
(function XYZ_to_OKLab(XYZ) {
	const XYZtoLMS = [
		[0.819022437996703, 0.3619062600528904, -0.1288737815209879],
		[0.0329836539323885, 0.9292868615863434, 0.0361446663506424],
		[0.0481771893596242, 0.2642395317527308, 0.6335478284694309],
	];
	const LMStoOKLab = [
		[0.210454268309314, 0.7936177747023054, -0.0040720430116193],
		[1.9779985324311684, -2.42859224204858, 0.450593709617411],
		[0.0259040424655478, 0.7827717124575296, -0.8086757549230774],
	];
	const LMS = multiplyMatrices(XYZtoLMS, XYZ);
	return multiplyMatrices(
		LMStoOKLab,
		LMS.map((c) => Math.cbrt(c)),
	);
});
/** @line 13 */
(function $o(t) {
	let r = [
			[0.819022437996703, 0.3619062600528904, -0.1288737815209879],
			[0.0329836539323885, 0.9292868615863434, 0.0361446663506424],
			[0.0481771893596242, 0.2642395317527308, 0.6335478284694309],
		],
		e = [
			[0.210454268309314, 0.7936177747023054, -0.0040720430116193],
			[1.9779985324311684, -2.42859224204858, 0.450593709617411],
			[0.0259040424655478, 0.7827717124575296, -0.8086757549230774],
		],
		o = it(r, t);
	return it(
		e,
		o.map((n) => Math.cbrt(n)),
	);
});
/**
 * @package chroma-js
 * @version 3.3.0
 * @source https://unpkg.com/chroma-js@3.3.0/src/io/oklch/oklch2rgb.js
 * @license (BSD-3-Clause AND Apache-2.0)
 */
/** @line 5 */
(...args) => {
	args = unpack_default(args, "lch");
	const [l, c, h, ...rest] = args;
	const [L, a, b_] = lch2lab_default(l, c, h);
	const [r, g, b] = oklab2rgb_default(L, a, b_);
	return [r, g, b, ...(rest.length > 0 && rest[0] < 1 ? [rest[0]] : [])];
};
/** @line 5 */
(...t) => {
	t = b(t, "lch");
	let [r, e, o, ...n] = t,
		[c, f, i] = jt(r, e, o),
		[l, s, p] = bt(c, f, i);
	return [l, s, p, ...(n.length > 0 && n[0] < 1 ? [n[0]] : [])];
};
/** @line 5 */
(...e) => {
	let [t, r, a, ...n] = (e = s(e, "lch")),
		[l, f, o] = D(t, r, a),
		[c, i, u] = ex(l, f, o);
	return [c, i, u, ...(n.length > 0 && n[0] < 1 ? [n[0]] : [])];
};
/**
 * @package chroma-js
 * @version 3.3.0
 * @source https://unpkg.com/chroma-js@3.3.0/src/io/rgb/index.js
 * @license (BSD-3-Clause AND Apache-2.0)
 */
/** @line 12 */
(function (rnd = true) {
	return this._rgb.slice(0, 4).map((v, i) => {
		return i < 3 ? (rnd === false ? v : round3(v)) : v;
	});
});
/** @line 12 */
(function (t = !0) {
	return this._rgb.slice(0, 4).map((r, e) => (e < 3 ? (t === !1 ? r : Hr(r)) : r));
});
/** @line 12 */
(function (e = !0) {
	return this._rgb.slice(0, 4).map((t, r) => (r < 3 ? (!1 === e ? t : eS(t)) : t));
});
/** @line 24 */
(...args) => {
	const rgba = unpack_default(args, "rgba");
	if (!rgba.slice(0, 3).every(isValidChannel)) {
		throw new Error("invalid rgb color");
	}
	if (rgba[3] !== void 0 && !isValidChannel(rgba[3])) {
		throw new Error("invalid rgb color");
	}
	if (rgba[3] === void 0) rgba[3] = 1;
	return rgba;
};
/** @line 24 */
(...t) => {
	let r = b(t, "rgba");
	if (!r.slice(0, 3).every(cr)) throw new Error("invalid rgb color");
	if (r[3] !== void 0 && !cr(r[3])) throw new Error("invalid rgb color");
	return (r[3] === void 0 && (r[3] = 1), r);
};
/** @line 24 */
(...e) => {
	let t = s(e, "rgba");
	if (!t.slice(0, 3).every(eW) || (void 0 !== t[3] && !eW(t[3]))) throw Error("invalid rgb color");
	return (void 0 === t[3] && (t[3] = 1), t);
};
/** @line 38 */
(...args) => {
	args = unpack_default(args, "rgba");
	if (
		type_default(args) === "array" &&
		args.slice(0, 3).every(isValidChannel) &&
		(args.length === 3 ||
			(args.length === 4 && type_default(args[3]) == "number" && args[3] >= 0 && args[3] <= 1))
	) {
		return "rgb";
	}
};
/** @line 38 */
(...t) => {
	if (
		((t = b(t, "rgba")),
		h(t) === "array" &&
			t.slice(0, 3).every(cr) &&
			(t.length === 3 || (t.length === 4 && h(t[3]) == "number" && t[3] >= 0 && t[3] <= 1)))
	)
		return "rgb";
};
/** @line 38 */
(...e) => {
	if (
		"array" === i((e = s(e, "rgba"))) &&
		e.slice(0, 3).every(eW) &&
		(3 === e.length || (4 === e.length && "number" == i(e[3]) && e[3] >= 0 && e[3] <= 1))
	)
		return "rgb";
};
/**
 * @package chroma-js
 * @version 3.3.0
 * @source https://unpkg.com/chroma-js@3.3.0/src/io/temp/rgb2temperature.js
 * @license (BSD-3-Clause AND Apache-2.0)
 */
/** @line 10 */
(...args) => {
	const rgb3 = unpack_default(args, "rgb");
	const r = rgb3[0],
		b = rgb3[2];
	let minTemp = 1e3;
	let maxTemp = 4e4;
	const eps = 0.4;
	let temp2;
	while (maxTemp - minTemp > eps) {
		temp2 = (maxTemp + minTemp) * 0.5;
		const rgb4 = temperature2rgb_default(temp2);
		if (rgb4[2] / rgb4[0] >= b / r) {
			maxTemp = temp2;
		} else {
			minTemp = temp2;
		}
	}
	return round6(temp2);
};
/** @line 10 */
(...t) => {
	let r = b(t, "rgb"),
		e = r[0],
		o = r[2],
		n = 1e3,
		c = 4e4,
		f = 0.4,
		i;
	for (; c - n > f;) {
		i = (c + n) * 0.5;
		let l = Wt(i);
		l[2] / l[0] >= o / e ? (c = i) : (n = i);
	}
	return Rn(i);
};
/** @line 10 */
(...e) => {
	let t,
		r = s(e, "rgb"),
		a = r[0],
		n = r[2],
		l = 1e3,
		f = 4e4;
	for (; f - l > 0.4;) {
		let e = tD((t = (f + l) * 0.5));
		e[2] / e[0] >= n / a ? (f = t) : (l = t);
	}
	return tT(t);
};
/**
 * @package chroma-js
 * @version 3.3.0
 * @source https://unpkg.com/chroma-js@3.3.0/src/io/temp/temperature2rgb.js
 * @license (BSD-3-Clause AND Apache-2.0)
 */
/** @line 8 */
(kelvin) => {
	const temp2 = kelvin / 100;
	let r, g, b;
	if (temp2 < 66) {
		r = 255;
		g =
			temp2 < 6
				? 0
				: -155.25485562709179 -
					0.44596950469579133 * (g = temp2 - 2) +
					104.49216199393888 * log2(g);
		b =
			temp2 < 20
				? 0
				: -254.76935184120902 +
					0.8274096064007395 * (b = temp2 - 10) +
					115.67994401066147 * log2(b);
	} else {
		r = 351.97690566805693 + 0.114206453784165 * (r = temp2 - 55) - 40.25366309332127 * log2(r);
		g = 325.4494125711974 + 0.07943456536662342 * (g = temp2 - 50) - 28.0852963507957 * log2(g);
		b = 255;
	}
	return [r, g, b, 1];
};
/** @line 8 */
(t) => {
	let r = t / 100,
		e,
		o,
		n;
	return (
		r < 66
			? ((e = 255),
				(o =
					r < 6
						? 0
						: -155.25485562709179 - 0.44596950469579133 * (o = r - 2) + 104.49216199393888 * It(o)),
				(n =
					r < 20
						? 0
						: -254.76935184120902 + 0.8274096064007395 * (n = r - 10) + 115.67994401066147 * It(n)))
			: ((e = 351.97690566805693 + 0.114206453784165 * (e = r - 55) - 40.25366309332127 * It(e)),
				(o = 325.4494125711974 + 0.07943456536662342 * (o = r - 50) - 28.0852963507957 * It(o)),
				(n = 255)),
		[e, o, n, 1]
	);
};
/** @line 8 */
(e) => {
	let t,
		r,
		a,
		n = e / 100;
	return (
		n < 66
			? ((t = 255),
				(r =
					n < 6
						? 0
						: -155.25485562709179 - 0.44596950469579133 * (r = n - 2) + 104.49216199393888 * tV(r)),
				(a =
					n < 20
						? 0
						: -254.76935184120902 + 0.8274096064007395 * (a = n - 10) + 115.67994401066147 * tV(a)))
			: ((t = 351.97690566805693 + 0.114206453784165 * (t = n - 55) - 40.25366309332127 * tV(t)),
				(r = 325.4494125711974 + 0.07943456536662342 * (r = n - 50) - 28.0852963507957 * tV(r)),
				(a = 255)),
		[t, r, a, 1]
	);
};
/**
 * @package chroma-js
 * @version 3.3.0
 * @source https://unpkg.com/chroma-js@3.3.0/src/ops/alpha.js
 * @license (BSD-3-Clause AND Apache-2.0)
 */
/** @line 4 */
(function (a, mutate = false) {
	if (a !== void 0 && type_default(a) === "number") {
		if (mutate) {
			this._rgb[3] = a;
			return this;
		}
		return new Color_default([this._rgb[0], this._rgb[1], this._rgb[2], a], "rgb");
	}
	return this._rgb[3];
});
/** @line 4 */
(function (t, r = !1) {
	return t !== void 0 && h(t) === "number"
		? r
			? ((this._rgb[3] = t), this)
			: new a([this._rgb[0], this._rgb[1], this._rgb[2], t], "rgb")
		: this._rgb[3];
});
/** @line 4 */
(function (e, t = !1) {
	return void 0 !== e && "number" === i(e)
		? t
			? ((this._rgb[3] = e), this)
			: new _([this._rgb[0], this._rgb[1], this._rgb[2], e], "rgb")
		: this._rgb[3];
});
/**
 * @package chroma-js
 * @version 3.3.0
 * @source https://unpkg.com/chroma-js@3.3.0/src/ops/darken.js
 * @license (BSD-3-Clause AND Apache-2.0)
 */
/** @line 5 */
(function (amount = 1) {
	const me = this;
	const lab3 = me.lab();
	lab3[0] -= lab_constants_default.Kn * amount;
	return new Color_default(lab3, "lab").alpha(me.alpha(), true);
});
/** @line 5 */
(function (t = 1) {
	let r = this,
		e = r.lab();
	return ((e[0] -= V.Kn * t), new a(e, "lab").alpha(r.alpha(), !0));
});
/**
 * @package chroma-js
 * @version 3.3.0
 * @source https://unpkg.com/chroma-js@3.3.0/src/ops/get.js
 * @license (BSD-3-Clause AND Apache-2.0)
 */
/** @line 3 */
(function (mc) {
	const [mode, channel] = mc.split(".");
	const src = this[mode]();
	if (channel) {
		const i = mode.indexOf(channel) - (mode.substr(0, 2) === "ok" ? 2 : 0);
		if (i > -1) return src[i];
		throw new Error(`unknown channel ${channel} in mode ${mode}`);
	} else {
		return src;
	}
});
/** @line 3 */
(function (t) {
	let [r, e] = t.split("."),
		o = this[r]();
	if (e) {
		let n = r.indexOf(e) - (r.substr(0, 2) === "ok" ? 2 : 0);
		if (n > -1) return o[n];
		throw new Error(`unknown channel ${e} in mode ${r}`);
	} else return o;
});
/** @line 3 */
(function (e) {
	let [t, r] = e.split("."),
		a = this[t]();
	if (!r) return a;
	{
		let e = t.indexOf(r) - 2 * ("ok" === t.substr(0, 2));
		if (e > -1) return a[e];
		throw Error(`unknown channel ${r} in mode ${t}`);
	}
});
/**
 * @package chroma-js
 * @version 3.3.0
 * @source https://unpkg.com/chroma-js@3.3.0/src/ops/luminance.js
 * @license (BSD-3-Clause AND Apache-2.0)
 */
/** @line 8 */
(function (lum2, mode = "rgb") {
	if (lum2 !== void 0 && type_default(lum2) === "number") {
		if (lum2 === 0) {
			return new Color_default([0, 0, 0, this._rgb[3]], "rgb");
		}
		if (lum2 === 1) {
			return new Color_default([255, 255, 255, this._rgb[3]], "rgb");
		}
		let cur_lum = this.luminance();
		let max_iter = MAX_ITER;
		const test = (low, high) => {
			const mid = low.interpolate(high, 0.5, mode);
			const lm = mid.luminance();
			if (Math.abs(lum2 - lm) < EPS || !max_iter--) {
				return mid;
			}
			return lm > lum2 ? test(low, mid) : test(mid, high);
		};
		const rgb3 = (
			cur_lum > lum2
				? test(new Color_default([0, 0, 0]), this)
				: test(this, new Color_default([255, 255, 255]))
		).rgb();
		return new Color_default([...rgb3, this._rgb[3]]);
	}
	return rgb2luminance(...this._rgb.slice(0, 3));
});
/** @line 8 */
(function (t, r = "rgb") {
	if (t !== void 0 && h(t) === "number") {
		if (t === 0) return new a([0, 0, 0, this._rgb[3]], "rgb");
		if (t === 1) return new a([255, 255, 255, this._rgb[3]], "rgb");
		let e = this.luminance(),
			o = Je,
			n = (f, i) => {
				let l = f.interpolate(i, 0.5, r),
					s = l.luminance();
				return Math.abs(t - s) < Ue || !o-- ? l : s > t ? n(f, l) : n(l, i);
			},
			c = (e > t ? n(new a([0, 0, 0]), this) : n(this, new a([255, 255, 255]))).rgb();
		return new a([...c, this._rgb[3]]);
	}
	return Qe(...this._rgb.slice(0, 3));
});
/** @line 8 */
(function (e, t = "rgb") {
	if (void 0 !== e && "number" === i(e)) {
		if (0 === e) return new _([0, 0, 0, this._rgb[3]], "rgb");
		if (1 === e) return new _([255, 255, 255, this._rgb[3]], "rgb");
		let r = this.luminance(),
			a = 20,
			n = (r, l) => {
				let f = r.interpolate(l, 0.5, t),
					o = f.luminance();
				return !(1e-7 > Math.abs(e - o)) && a-- ? (o > e ? n(r, f) : n(f, l)) : f;
			},
			l = (r > e ? n(new _([0, 0, 0]), this) : n(this, new _([255, 255, 255]))).rgb();
		return new _([...l, this._rgb[3]]);
	}
	return z(...this._rgb.slice(0, 3));
});
/** @line 22 */
(low, high) => {
	const mid = low.interpolate(high, 0.5, mode);
	const lm = mid.luminance();
	if (Math.abs(lum2 - lm) < EPS || !max_iter--) {
		return mid;
	}
	return lm > lum2 ? test(low, mid) : test(mid, high);
};
/** @line 22 */
(f, i) => {
	let l = f.interpolate(i, 0.5, r),
		s = l.luminance();
	return Math.abs(t - s) < Ue || !o-- ? l : s > t ? n(f, l) : n(l, i);
};
/** @line 22 */
(r, l) => {
	let f = r.interpolate(l, 0.5, t),
		o = f.luminance();
	return !(1e-7 > Math.abs(e - o)) && a-- ? (o > e ? n(r, f) : n(f, l)) : f;
};
/** @line 42 */
(r, g, b) => {
	r = luminance_x(r);
	g = luminance_x(g);
	b = luminance_x(b);
	return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};
/** @line 42 */
(t, r, e) => ((t = Qt(t)), (r = Qt(r)), (e = Qt(e)), 0.2126 * t + 0.7152 * r + 0.0722 * e);
/** @line 42 */
(e, t, r) => ((e = F(e)), 0.2126 * e + 0.7152 * (t = F(t)) + 0.0722 * (r = F(r)));
/**
 * @package chroma-js
 * @version 3.3.0
 * @source https://unpkg.com/chroma-js@3.3.0/src/ops/premultiply.js
 * @license (BSD-3-Clause AND Apache-2.0)
 */
/** @line 3 */
(function (mutate = false) {
	const rgb3 = this._rgb;
	const a = rgb3[3];
	if (mutate) {
		this._rgb = [rgb3[0] * a, rgb3[1] * a, rgb3[2] * a, a];
		return this;
	} else {
		return new Color_default([rgb3[0] * a, rgb3[1] * a, rgb3[2] * a, a], "rgb");
	}
});
/** @line 3 */
(function (t = !1) {
	let r = this._rgb,
		e = r[3];
	return t
		? ((this._rgb = [r[0] * e, r[1] * e, r[2] * e, e]), this)
		: new a([r[0] * e, r[1] * e, r[2] * e, e], "rgb");
});
/**
 * @package chroma-js
 * @version 3.3.0
 * @source https://unpkg.com/chroma-js@3.3.0/src/ops/saturate.js
 * @license (BSD-3-Clause AND Apache-2.0)
 */
/** @line 5 */
(function (amount = 1) {
	const me = this;
	const lch3 = me.lch();
	lch3[1] += lab_constants_default.Kn * amount;
	if (lch3[1] < 0) lch3[1] = 0;
	return new Color_default(lch3, "lch").alpha(me.alpha(), true);
});
/** @line 5 */
(function (t = 1) {
	let r = this,
		e = r.lch();
	return ((e[1] += V.Kn * t), e[1] < 0 && (e[1] = 0), new a(e, "lch").alpha(r.alpha(), !0));
});
/**
 * @package chroma-js
 * @version 3.3.0
 * @source https://unpkg.com/chroma-js@3.3.0/src/ops/set.js
 * @license (BSD-3-Clause AND Apache-2.0)
 */
/** @line 4 */
(function (mc, value, mutate = false) {
	const [mode, channel] = mc.split(".");
	const src = this[mode]();
	if (channel) {
		const i = mode.indexOf(channel) - (mode.substr(0, 2) === "ok" ? 2 : 0);
		if (i > -1) {
			if (type_default(value) == "string") {
				switch (value.charAt(0)) {
					case "+":
						src[i] += +value;
						break;
					case "-":
						src[i] += +value;
						break;
					case "*":
						src[i] *= +value.substr(1);
						break;
					case "/":
						src[i] /= +value.substr(1);
						break;
					default:
						src[i] = +value;
				}
			} else if (type_default(value) === "number") {
				src[i] = value;
			} else {
				throw new Error(`unsupported value for Color.set`);
			}
			const out = new Color_default(src, mode).alpha(this.alpha(), true);
			if (mutate) {
				this._rgb = out._rgb;
				return this;
			}
			return out;
		}
		throw new Error(`unknown channel ${channel} in mode ${mode}`);
	} else {
		return src;
	}
});
/** @line 4 */
(function (t, r, e = !1) {
	let [o, n] = t.split("."),
		c = this[o]();
	if (n) {
		let f = o.indexOf(n) - (o.substr(0, 2) === "ok" ? 2 : 0);
		if (f > -1) {
			if (h(r) == "string")
				switch (r.charAt(0)) {
					case "+":
						c[f] += +r;
						break;
					case "-":
						c[f] += +r;
						break;
					case "*":
						c[f] *= +r.substr(1);
						break;
					case "/":
						c[f] /= +r.substr(1);
						break;
					default:
						c[f] = +r;
				}
			else if (h(r) === "number") c[f] = r;
			else throw new Error("unsupported value for Color.set");
			let i = new a(c, o).alpha(this.alpha(), !0);
			return e ? ((this._rgb = i._rgb), this) : i;
		}
		throw new Error(`unknown channel ${n} in mode ${o}`);
	} else return c;
});
/** @line 4 */
(function (e, t, r = !1) {
	let [a, n] = e.split("."),
		l = this[a]();
	if (!n) return l;
	{
		let e = a.indexOf(n) - 2 * ("ok" === a.substr(0, 2));
		if (e > -1) {
			if ("string" == i(t))
				switch (t.charAt(0)) {
					case "+":
					case "-":
						l[e] += +t;
						break;
					case "*":
						l[e] *= t.substr(1);
						break;
					case "/":
						l[e] /= t.substr(1);
						break;
					default:
						l[e] = +t;
				}
			else if ("number" === i(t)) l[e] = t;
			else throw Error("unsupported value for Color.set");
			let n = new _(l, a).alpha(this.alpha(), !0);
			return r ? ((this._rgb = n._rgb), this) : n;
		}
		throw Error(`unknown channel ${n} in mode ${a}`);
	}
});
/**
 * @package chroma-js
 * @version 3.3.0
 * @source https://unpkg.com/chroma-js@3.3.0/src/utils/analyze.js
 * @license (BSD-3-Clause AND Apache-2.0)
 */
/** @line 5 */
(function analyze(data, key = null) {
	const r = {
		min: Number.MAX_VALUE,
		max: Number.MAX_VALUE * -1,
		sum: 0,
		values: [],
		count: 0,
	};
	if (type_default(data) === "object") {
		data = Object.values(data);
	}
	data.forEach((val) => {
		if (key && type_default(val) === "object") val = val[key];
		if (val !== void 0 && val !== null && !isNaN(val)) {
			r.values.push(val);
			r.sum += val;
			if (val < r.min) r.min = val;
			if (val > r.max) r.max = val;
			r.count += 1;
		}
	});
	r.domain = [r.min, r.max];
	r.limits = (mode, num3) => limits(r, mode, num3);
	return r;
});
/** @line 5 */
(function zt(t, r = null) {
	let e = { min: Number.MAX_VALUE, max: Number.MAX_VALUE * -1, sum: 0, values: [], count: 0 };
	return (
		h(t) === "object" && (t = Object.values(t)),
		t.forEach((o) => {
			(r && h(o) === "object" && (o = o[r]),
				o != null &&
					!isNaN(o) &&
					(e.values.push(o),
					(e.sum += o),
					o < e.min && (e.min = o),
					o > e.max && (e.max = o),
					(e.count += 1)));
		}),
		(e.domain = [e.min, e.max]),
		(e.limits = (o, n) => Bt(e, o, n)),
		e
	);
});
/** @line 5 */
(function e3(e, t = null) {
	let r = { min: Number.MAX_VALUE, max: -1 * Number.MAX_VALUE, sum: 0, values: [], count: 0 };
	return (
		"object" === i(e) && (e = Object.values(e)),
		e.forEach((e) => {
			(t && "object" === i(e) && (e = e[t]),
				null == e ||
					isNaN(e) ||
					(r.values.push(e),
					(r.sum += e),
					e < r.min && (r.min = e),
					e > r.max && (r.max = e),
					(r.count += 1)));
		}),
		(r.domain = [r.min, r.max]),
		(r.limits = (e, t) => e6(r, e, t)),
		r
	);
});
/** @line 16 */
(val) => {
	if (key && type_default(val) === "object") val = val[key];
	if (val !== void 0 && val !== null && !isNaN(val)) {
		r.values.push(val);
		r.sum += val;
		if (val < r.min) r.min = val;
		if (val > r.max) r.max = val;
		r.count += 1;
	}
};
/** @line 16 */
(o) => {
	(r && h(o) === "object" && (o = o[r]),
		o != null &&
			!isNaN(o) &&
			(e.values.push(o),
			(e.sum += o),
			o < e.min && (e.min = o),
			o > e.max && (e.max = o),
			(e.count += 1)));
};
/** @line 16 */
(e) => {
	(t && "object" === i(e) && (e = e[t]),
		null == e ||
			isNaN(e) ||
			(r.values.push(e),
			(r.sum += e),
			e < r.min && (r.min = e),
			e > r.max && (r.max = e),
			(r.count += 1)));
};
/** @line 34 */
(function limits(data, mode = "equal", num3 = 7) {
	if (type_default(data) == "array") {
		data = analyze(data);
	}
	const { min: min6, max: max6 } = data;
	const values = data.values.sort((a, b) => a - b);
	if (num3 === 1) {
		return [min6, max6];
	}
	const limits2 = [];
	if (mode.substr(0, 1) === "c") {
		limits2.push(min6);
		limits2.push(max6);
	}
	if (mode.substr(0, 1) === "e") {
		limits2.push(min6);
		for (let i = 1; i < num3; i++) {
			limits2.push(min6 + (i / num3) * (max6 - min6));
		}
		limits2.push(max6);
	} else if (mode.substr(0, 1) === "l") {
		if (min6 <= 0) {
			throw new Error("Logarithmic scales are only possible for values > 0");
		}
		const min_log = Math.LOG10E * log(min6);
		const max_log = Math.LOG10E * log(max6);
		limits2.push(min6);
		for (let i = 1; i < num3; i++) {
			limits2.push(pow6(10, min_log + (i / num3) * (max_log - min_log)));
		}
		limits2.push(max6);
	} else if (mode.substr(0, 1) === "q") {
		limits2.push(min6);
		for (let i = 1; i < num3; i++) {
			const p = ((values.length - 1) * i) / num3;
			const pb = floor4(p);
			if (pb === p) {
				limits2.push(values[pb]);
			} else {
				const pr = p - pb;
				limits2.push(values[pb] * (1 - pr) + values[pb + 1] * pr);
			}
		}
		limits2.push(max6);
	} else if (mode.substr(0, 1) === "k") {
		let cluster;
		const n = values.length;
		const assignments = new Array(n);
		const clusterSizes = new Array(num3);
		let repeat = true;
		let nb_iters = 0;
		let centroids = null;
		centroids = [];
		centroids.push(min6);
		for (let i = 1; i < num3; i++) {
			centroids.push(min6 + (i / num3) * (max6 - min6));
		}
		centroids.push(max6);
		while (repeat) {
			for (let j = 0; j < num3; j++) {
				clusterSizes[j] = 0;
			}
			for (let i = 0; i < n; i++) {
				const value = values[i];
				let mindist = Number.MAX_VALUE;
				let best;
				for (let j = 0; j < num3; j++) {
					const dist = abs(centroids[j] - value);
					if (dist < mindist) {
						mindist = dist;
						best = j;
					}
				}
				clusterSizes[best]++;
				assignments[i] = best;
			}
			const newCentroids = new Array(num3);
			for (let j = 0; j < num3; j++) {
				newCentroids[j] = null;
			}
			for (let i = 0; i < n; i++) {
				cluster = assignments[i];
				if (newCentroids[cluster] === null) {
					newCentroids[cluster] = values[i];
				} else {
					newCentroids[cluster] += values[i];
				}
			}
			for (let j = 0; j < num3; j++) {
				newCentroids[j] *= 1 / clusterSizes[j];
			}
			repeat = false;
			for (let j = 0; j < num3; j++) {
				if (newCentroids[j] !== centroids[j]) {
					repeat = true;
					break;
				}
			}
			centroids = newCentroids;
			nb_iters++;
			if (nb_iters > 200) {
				repeat = false;
			}
		}
		const kClusters = {};
		for (let j = 0; j < num3; j++) {
			kClusters[j] = [];
		}
		for (let i = 0; i < n; i++) {
			cluster = assignments[i];
			kClusters[cluster].push(values[i]);
		}
		let tmpKMeansBreaks = [];
		for (let j = 0; j < num3; j++) {
			tmpKMeansBreaks.push(kClusters[j][0]);
			tmpKMeansBreaks.push(kClusters[j][kClusters[j].length - 1]);
		}
		tmpKMeansBreaks = tmpKMeansBreaks.sort((a, b) => a - b);
		limits2.push(tmpKMeansBreaks[0]);
		for (let i = 1; i < tmpKMeansBreaks.length; i += 2) {
			const v = tmpKMeansBreaks[i];
			if (!isNaN(v) && limits2.indexOf(v) === -1) {
				limits2.push(v);
			}
		}
	}
	return limits2;
});
/** @line 34 */
(function Bt(t, r = "equal", e = 7) {
	h(t) == "array" && (t = zt(t));
	let { min: o, max: n } = t,
		c = t.values.sort((i, l) => i - l);
	if (e === 1) return [o, n];
	let f = [];
	if ((r.substr(0, 1) === "c" && (f.push(o), f.push(n)), r.substr(0, 1) === "e")) {
		f.push(o);
		for (let i = 1; i < e; i++) f.push(o + (i / e) * (n - o));
		f.push(n);
	} else if (r.substr(0, 1) === "l") {
		if (o <= 0) throw new Error("Logarithmic scales are only possible for values > 0");
		let i = Math.LOG10E * Vr(o),
			l = Math.LOG10E * Vr(n);
		f.push(o);
		for (let s = 1; s < e; s++) f.push(an(10, i + (s / e) * (l - i)));
		f.push(n);
	} else if (r.substr(0, 1) === "q") {
		f.push(o);
		for (let i = 1; i < e; i++) {
			let l = ((c.length - 1) * i) / e,
				s = sn(l);
			if (s === l) f.push(c[s]);
			else {
				let p = l - s;
				f.push(c[s] * (1 - p) + c[s + 1] * p);
			}
		}
		f.push(n);
	} else if (r.substr(0, 1) === "k") {
		let i,
			l = c.length,
			s = new Array(l),
			p = new Array(e),
			d = !0,
			u = 0,
			k = null;
		((k = []), k.push(o));
		for (let _ = 1; _ < e; _++) k.push(o + (_ / e) * (n - o));
		for (k.push(n); d;) {
			for (let y = 0; y < e; y++) p[y] = 0;
			for (let y = 0; y < l; y++) {
				let S = c[y],
					z = Number.MAX_VALUE,
					j;
				for (let T = 0; T < e; T++) {
					let X = mn(k[T] - S);
					X < z && ((z = X), (j = T));
				}
				(p[j]++, (s[y] = j));
			}
			let _ = new Array(e);
			for (let y = 0; y < e; y++) _[y] = null;
			for (let y = 0; y < l; y++) ((i = s[y]), _[i] === null ? (_[i] = c[y]) : (_[i] += c[y]));
			for (let y = 0; y < e; y++) _[y] *= 1 / p[y];
			d = !1;
			for (let y = 0; y < e; y++)
				if (_[y] !== k[y]) {
					d = !0;
					break;
				}
			((k = _), u++, u > 200 && (d = !1));
		}
		let A = {};
		for (let _ = 0; _ < e; _++) A[_] = [];
		for (let _ = 0; _ < l; _++) ((i = s[_]), A[i].push(c[_]));
		let R = [];
		for (let _ = 0; _ < e; _++) (R.push(A[_][0]), R.push(A[_][A[_].length - 1]));
		((R = R.sort((_, y) => _ - y)), f.push(R[0]));
		for (let _ = 1; _ < R.length; _ += 2) {
			let y = R[_];
			!isNaN(y) && f.indexOf(y) === -1 && f.push(y);
		}
	}
	return f;
});
/** @line 34 */
(function e6(e, t = "equal", r = 7) {
	"array" == i(e) && (e = e3(e));
	let { min: a, max: n } = e,
		l = e.values.sort((e, t) => e - t);
	if (1 === r) return [a, n];
	let f = [];
	if (("c" === t.substr(0, 1) && (f.push(a), f.push(n)), "e" === t.substr(0, 1))) {
		f.push(a);
		for (let e = 1; e < r; e++) f.push(a + (e / r) * (n - a));
		f.push(n);
	} else if ("l" === t.substr(0, 1)) {
		if (a <= 0) throw Error("Logarithmic scales are only possible for values > 0");
		let e = Math.LOG10E * e0(a),
			t = Math.LOG10E * e0(n);
		f.push(a);
		for (let a = 1; a < r; a++) f.push(e1(10, e + (a / r) * (t - e)));
		f.push(n);
	} else if ("q" === t.substr(0, 1)) {
		f.push(a);
		for (let e = 1; e < r; e++) {
			let t = ((l.length - 1) * e) / r,
				a = e2(t);
			if (a === t) f.push(l[a]);
			else {
				let e = t - a;
				f.push(l[a] * (1 - e) + l[a + 1] * e);
			}
		}
		f.push(n);
	} else if ("k" === t.substr(0, 1)) {
		let e,
			t = l.length,
			o = Array(t),
			c = Array(r),
			i = !0,
			s = 0,
			u = null;
		(u = []).push(a);
		for (let e = 1; e < r; e++) u.push(a + (e / r) * (n - a));
		for (u.push(n); i;) {
			for (let e = 0; e < r; e++) c[e] = 0;
			for (let e = 0; e < t; e++) {
				let t,
					a = l[e],
					n = Number.MAX_VALUE;
				for (let e = 0; e < r; e++) {
					let r = e5(u[e] - a);
					r < n && ((n = r), (t = e));
				}
				(c[t]++, (o[e] = t));
			}
			let a = Array(r);
			for (let e = 0; e < r; e++) a[e] = null;
			for (let r = 0; r < t; r++) null === a[(e = o[r])] ? (a[e] = l[r]) : (a[e] += l[r]);
			for (let e = 0; e < r; e++) a[e] *= 1 / c[e];
			i = !1;
			for (let e = 0; e < r; e++)
				if (a[e] !== u[e]) {
					i = !0;
					break;
				}
			((u = a), ++s > 200 && (i = !1));
		}
		let h = {};
		for (let e = 0; e < r; e++) h[e] = [];
		for (let r = 0; r < t; r++) h[(e = o[r])].push(l[r]);
		let b = [];
		for (let e = 0; e < r; e++) (b.push(h[e][0]), b.push(h[e][h[e].length - 1]));
		((b = b.sort((e, t) => e - t)), f.push(b[0]));
		for (let e = 1; e < b.length; e += 2) {
			let t = b[e];
			isNaN(t) || -1 !== f.indexOf(t) || f.push(t);
		}
	}
	return f;
});
/**
 * @package chroma-js
 * @version 3.3.0
 * @source https://unpkg.com/chroma-js@3.3.0/src/utils/clip_rgb.js
 * @license (BSD-3-Clause AND Apache-2.0)
 */
/** @line 3 */
(rgb3) => {
	rgb3._clipped = false;
	rgb3._unclipped = rgb3.slice(0);
	for (let i = 0; i <= 3; i++) {
		if (i < 3) {
			if (rgb3[i] < 0 || rgb3[i] > 255) rgb3._clipped = true;
			rgb3[i] = limit_default(rgb3[i], 0, 255);
		} else if (i === 3 && rgb3.length > 3) {
			rgb3[i] = limit_default(rgb3[i], 0, 1);
		}
	}
	return rgb3;
};
/** @line 3 */
(t) => {
	((t._clipped = !1), (t._unclipped = t.slice(0)));
	for (let r = 0; r <= 3; r++)
		r < 3
			? ((t[r] < 0 || t[r] > 255) && (t._clipped = !0), (t[r] = G(t[r], 0, 255)))
			: r === 3 && t.length > 3 && (t[r] = G(t[r], 0, 1));
	return t;
};
/** @line 3 */
(e) => {
	((e._clipped = !1), (e._unclipped = e.slice(0)));
	for (let t = 0; t <= 3; t++)
		t < 3
			? ((e[t] < 0 || e[t] > 255) && (e._clipped = !0), (e[t] = f(e[t], 0, 255)))
			: 3 === t && e.length > 3 && (e[t] = f(e[t], 0, 1));
	return e;
};
/**
 * @package chroma-js
 * @version 3.3.0
 * @source https://unpkg.com/chroma-js@3.3.0/src/utils/contrast.js
 * @license (BSD-3-Clause AND Apache-2.0)
 */
/** @line 4 */
(a, b) => {
	a = new Color_default(a);
	b = new Color_default(b);
	const l1 = a.luminance();
	const l2 = b.luminance();
	return l1 > l2 ? (l1 + 0.05) / (l2 + 0.05) : (l2 + 0.05) / (l1 + 0.05);
};
/** @line 4 */
(t, r) => {
	((t = new a(t)), (r = new a(r)));
	let e = t.luminance(),
		o = r.luminance();
	return e > o ? (e + 0.05) / (o + 0.05) : (o + 0.05) / (e + 0.05);
};
/**
 * @package chroma-js
 * @version 3.3.0
 * @source https://unpkg.com/chroma-js@3.3.0/src/utils/contrastAPCA.js
 * @license (BSD-3-Clause AND Apache-2.0)
 */
/** @line 26 */
(text, bg) => {
	text = new Color_default(text);
	bg = new Color_default(bg);
	if (text.alpha() < 1) {
		text = mix_default(bg, text, text.alpha(), "rgb");
	}
	const l_text = lum(...text.rgb());
	const l_bg = lum(...bg.rgb());
	const Y_text = l_text >= B_threshold ? l_text : l_text + Math.pow(B_threshold - l_text, B_exp);
	const Y_bg = l_bg >= B_threshold ? l_bg : l_bg + Math.pow(B_threshold - l_bg, B_exp);
	const S_norm = Math.pow(Y_bg, 0.56) - Math.pow(Y_text, 0.57);
	const S_rev = Math.pow(Y_bg, 0.65) - Math.pow(Y_text, 0.62);
	const C = Math.abs(Y_bg - Y_text) < P_in ? 0 : Y_text < Y_bg ? S_norm * R_scale : S_rev * R_scale;
	const S_apc = Math.abs(C) < P_out ? 0 : C > 0 ? C - W_offset : C + W_offset;
	return S_apc * 100;
};
/** @line 26 */
(t, r) => {
	((t = new a(t)), (r = new a(r)), t.alpha() < 1 && (t = K(r, t, t.alpha(), "rgb")));
	let e = te(...t.rgb()),
		o = te(...r.rgb()),
		n = e >= Gt ? e : e + Math.pow(Gt - e, Qr),
		c = o >= Gt ? o : o + Math.pow(Gt - o, Qr),
		f = Math.pow(c, 0.56) - Math.pow(n, 0.57),
		i = Math.pow(c, 0.65) - Math.pow(n, 0.62),
		l = Math.abs(c - n) < pn ? 0 : n < c ? f * Jr : i * Jr;
	return (Math.abs(l) < un ? 0 : l > 0 ? l - Ur : l + Ur) * 100;
};
/** @line 26 */
(e, t) => {
	((e = new _(e)), (t = new _(t)), 1 > e.alpha() && (e = K(t, e, e.alpha(), "rgb")));
	let r = e9(...e.rgb()),
		a = e9(...t.rgb()),
		n = r >= 0.022 ? r : r + Math.pow(0.022 - r, 1.414),
		l = a >= 0.022 ? a : a + Math.pow(0.022 - a, 1.414),
		f = Math.pow(l, 0.56) - Math.pow(n, 0.57),
		o = Math.pow(l, 0.65) - Math.pow(n, 0.62),
		c = 5e-4 > Math.abs(l - n) ? 0 : n < l ? 1.14 * f : 1.14 * o;
	return 100 * (0.1 > Math.abs(c) ? 0 : c > 0 ? c - 0.027 : c + 0.027);
};
/** @line 62 */
(function lum(r, g, b) {
	return (
		0.2126729 * Math.pow(r / 255, 2.4) +
		0.7151522 * Math.pow(g / 255, 2.4) +
		0.072175 * Math.pow(b / 255, 2.4)
	);
});
/**
 * @package chroma-js
 * @version 3.3.0
 * @source https://unpkg.com/chroma-js@3.3.0/src/utils/delta-e.js
 * @license (BSD-3-Clause AND Apache-2.0)
 */
/** @line 4 */
(function pr(t, r, e = 1, o = 1, n = 1) {
	var c = function (Kt) {
			return (360 * Kt) / (2 * ne);
		},
		f = function (Kt) {
			return (2 * ne * Kt) / 360;
		};
	((t = new a(t)), (r = new a(r)));
	let [i, l, s] = Array.from(t.lab()),
		[p, d, u] = Array.from(r.lab()),
		k = (i + p) / 2,
		A = tt(O(l, 2) + O(s, 2)),
		R = tt(O(d, 2) + O(u, 2)),
		_ = (A + R) / 2,
		y = 0.5 * (1 - tt(O(_, 7) / (O(_, 7) + O(25, 7)))),
		S = l * (1 + y),
		z = d * (1 + y),
		j = tt(O(S, 2) + O(s, 2)),
		T = tt(O(z, 2) + O(u, 2)),
		X = (j + T) / 2,
		U = c(re(s, S)),
		E = c(re(u, z)),
		m = U >= 0 ? U : U + 360,
		w = E >= 0 ? E : E + 360,
		M = ee(m - w) > 180 ? (m + w + 360) / 2 : (m + w) / 2,
		C =
			1 -
			0.17 * Yt(f(M - 30)) +
			0.24 * Yt(f(2 * M)) +
			0.32 * Yt(f(3 * M + 6)) -
			0.2 * Yt(f(4 * M - 63)),
		L = w - m;
	((L = ee(L) <= 180 ? L : w <= m ? L + 360 : L - 360), (L = 2 * tt(j * T) * oe(f(L) / 2)));
	let N = p - i,
		$ = T - j,
		ft = 1 + (0.015 * O(k - 50, 2)) / tt(20 + O(k - 50, 2)),
		xt = 1 + 0.045 * X,
		kt = 1 + 0.015 * X * C,
		Dt = 30 * hn(-O((M - 275) / 25, 2)),
		Se = -(2 * tt(O(X, 7) / (O(X, 7) + O(25, 7)))) * oe(2 * f(Dt)),
		ze = tt(
			O(N / (e * ft), 2) +
				O($ / (o * xt), 2) +
				O(L / (n * kt), 2) +
				Se * ($ / (o * xt)) * (L / (n * kt)),
		);
	return dn(0, bn(100, ze));
});
/** @line 4 */
(function ti(e, t, r = 1, a = 1, n = 1) {
	var l = function (e) {
			return (360 * e) / (2 * tc);
		},
		f = function (e) {
			return (2 * tc * e) / 360;
		};
	((e = new _(e)), (t = new _(t)));
	let [o, c, i] = Array.from(e.lab()),
		[s, u, h] = Array.from(t.lab()),
		b = (o + s) / 2,
		d = (e7(te(c, 2) + te(i, 2)) + e7(te(u, 2) + te(h, 2))) / 2,
		g = 0.5 * (1 - e7(te(d, 7) / (te(d, 7) + te(25, 7)))),
		m = c * (1 + g),
		p = u * (1 + g),
		w = e7(te(m, 2) + te(i, 2)),
		y = e7(te(p, 2) + te(h, 2)),
		k = (w + y) / 2,
		v = l(ta(i, m)),
		M = l(ta(h, p)),
		x = v >= 0 ? v : v + 360,
		j = M >= 0 ? M : M + 360,
		N = tn(x - j) > 180 ? (x + j + 360) / 2 : (x + j) / 2,
		A =
			1 -
			0.17 * tl(f(N - 30)) +
			0.24 * tl(f(2 * N)) +
			0.32 * tl(f(3 * N + 6)) -
			0.2 * tl(f(4 * N - 63)),
		E = j - x;
	((E = 180 >= tn(E) ? E : j <= x ? E + 360 : E - 360), (E = 2 * e7(w * y) * tf(f(E) / 2)));
	let $ = y - w,
		O = 1 + (0.015 * te(b - 50, 2)) / e7(20 + te(b - 50, 2)),
		P = 1 + 0.045 * k,
		R = 1 + 0.015 * k * A,
		L = 30 * to(-te((N - 275) / 25, 2)),
		C = -(2 * e7(te(k, 7) / (te(k, 7) + te(25, 7)))) * tf(2 * f(L));
	return tr(
		0,
		tt(
			100,
			e7(
				te((s - o) / (r * O), 2) +
					te($ / (a * P), 2) +
					te(E / (n * R), 2) +
					($ / (a * P)) * C * (E / (n * R)),
			),
		),
	);
});
/**
 * @package chroma-js
 * @version 3.3.0
 * @source https://unpkg.com/chroma-js@3.3.0/src/utils/distance.js
 * @license (BSD-3-Clause AND Apache-2.0)
 */
/** @line 4 */
(function ur(t, r, e = "lab") {
	((t = new a(t)), (r = new a(r)));
	let o = t.get(e),
		n = r.get(e),
		c = 0;
	for (let f in o) {
		let i = (o[f] || 0) - (n[f] || 0);
		c += i * i;
	}
	return Math.sqrt(c);
});
/**
 * @package chroma-js
 * @version 3.3.0
 * @source https://unpkg.com/chroma-js@3.3.0/src/utils/last.js
 * @license (BSD-3-Clause AND Apache-2.0)
 */
/** @line 3 */
(args) => {
	if (args.length < 2) return null;
	const l = args.length - 1;
	if (type_default(args[l]) == "string") return args[l].toLowerCase();
	return null;
};
/** @line 3 */
(t) => {
	if (t.length < 2) return null;
	let r = t.length - 1;
	return h(t[r]) == "string" ? t[r].toLowerCase() : null;
};
/** @line 3 */
(e) => {
	if (e.length < 2) return null;
	let t = e.length - 1;
	return "string" == i(e[t]) ? e[t].toLowerCase() : null;
};
/**
 * @package chroma-js
 * @version 3.3.0
 * @source https://unpkg.com/chroma-js@3.3.0/src/utils/multiply-matrices.js
 * @license (BSD-3-Clause AND Apache-2.0)
 */
/** @line 2 */
(function it(t, r) {
	let e = t.length;
	(Array.isArray(t[0]) || (t = [t]), Array.isArray(r[0]) || (r = r.map((f) => [f])));
	let o = r[0].length,
		n = r[0].map((f, i) => r.map((l) => l[i])),
		c = t.map((f) =>
			n.map((i) =>
				Array.isArray(f)
					? f.reduce((l, s, p) => l + s * (i[p] || 0), 0)
					: i.reduce((l, s) => l + s * f, 0),
			),
		);
	return (e === 1 && (c = c[0]), o === 1 ? c.map((f) => f[0]) : c);
});
/** @line 2 */
(function e_(e, t) {
	let r = e.length;
	(Array.isArray(e[0]) || (e = [e]), Array.isArray(t[0]) || (t = t.map((e) => [e])));
	let a = t[0].length,
		n = t[0].map((e, r) => t.map((e) => e[r])),
		l = e.map((e) =>
			n.map((t) =>
				Array.isArray(e)
					? e.reduce((e, r, a) => e + r * (t[a] || 0), 0)
					: t.reduce((t, r) => t + r * e, 0),
			),
		);
	return (1 === r && (l = l[0]), 1 === a) ? l.map((e) => e[0]) : l;
});
/** @line 17 */
(row) =>
	B_cols.map((col) => {
		if (!Array.isArray(row)) {
			return col.reduce((a, c) => a + c * row, 0);
		}
		return row.reduce((a, c, i) => a + c * (col[i] || 0), 0);
	});
/** @line 17 */
(f) =>
	n.map((i) =>
		Array.isArray(f)
			? f.reduce((l, s, p) => l + s * (i[p] || 0), 0)
			: i.reduce((l, s) => l + s * f, 0),
	);
/** @line 18 */
(col) => {
	if (!Array.isArray(row)) {
		return col.reduce((a, c) => a + c * row, 0);
	}
	return row.reduce((a, c, i) => a + c * (col[i] || 0), 0);
};
/** @line 18 */
(i) =>
	Array.isArray(f)
		? f.reduce((l, s, p) => l + s * (i[p] || 0), 0)
		: i.reduce((l, s) => l + s * f, 0);
/**
 * @package chroma-js
 * @version 3.3.0
 * @source https://unpkg.com/chroma-js@3.3.0/src/utils/unpack.js
 * @license (BSD-3-Clause AND Apache-2.0)
 */
/** @line 3 */
(args, keyOrder = null) => {
	if (args.length >= 3) return Array.prototype.slice.call(args);
	if (type_default(args[0]) == "object" && keyOrder) {
		return keyOrder
			.split("")
			.filter((k) => args[0][k] !== void 0)
			.map((k) => args[0][k]);
	}
	return args[0].slice(0);
};
/** @line 3 */
(t, r = null) =>
	t.length >= 3
		? Array.prototype.slice.call(t)
		: h(t[0]) == "object" && r
			? r
					.split("")
					.filter((e) => t[0][e] !== void 0)
					.map((e) => t[0][e])
			: t[0].slice(0);
/** @line 3 */
(e, t = null) =>
	e.length >= 3
		? Array.prototype.slice.call(e)
		: "object" == i(e[0]) && t
			? t
					.split("")
					.filter((t) => void 0 !== e[0][t])
					.map((t) => e[0][t])
			: e[0].slice(0);
