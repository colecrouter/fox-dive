// Reference data only. Adapted from readable and minified builds, with isolated function wrappers and formatting.
// See REFERENCES-LICENSE.txt for upstream notices.
/**
 * @package culori
 * @version 4.0.2
 * @source https://unpkg.com/culori@4.0.2/src/_prepare.js
 * @license MIT
 */
/** @line 3 */
(color, mode) =>
	color === void 0
		? void 0
		: typeof color !== "object"
			? parse_default(color)
			: color.mode !== void 0
				? color
				: mode
					? { ...color, mode }
					: void 0;
/** @line 3 */
(e, t) =>
	e === void 0
		? void 0
		: typeof e != "object"
			? Jt(e)
			: e.mode !== void 0
				? e
				: t
					? { ...e, mode: t }
					: void 0;
/** @line 3 */
(e, a) =>
	void 0 === e
		? void 0
		: "object" != typeof e
			? B(e)
			: void 0 !== e.mode
				? e
				: a
					? { ...e, mode: a }
					: void 0;
/**
 * @package culori
 * @version 4.0.2
 * @source https://unpkg.com/culori@4.0.2/src/a98/convertA98ToXyz65.js
 * @license MIT
 */
/** @line 12 */
(a982) => {
	let r2 = linearize(a982.r);
	let g = linearize(a982.g);
	let b = linearize(a982.b);
	let res = {
		mode: "xyz65",
		x: 0.5766690429101305 * r2 + 0.1855582379065463 * g + 0.1882286462349947 * b,
		y: 0.297344975250536 * r2 + 0.6273635662554661 * g + 0.0752914584939979 * b,
		z: 0.0270313613864123 * r2 + 0.0706888525358272 * g + 0.9913375368376386 * b,
	};
	if (a982.alpha !== void 0) {
		res.alpha = a982.alpha;
	}
	return res;
};
/** @line 12 */
(e) => {
	let t = Er(e.r),
		r = Er(e.g),
		o = Er(e.b),
		n = {
			mode: "xyz65",
			x: 0.5766690429101305 * t + 0.1855582379065463 * r + 0.1882286462349947 * o,
			y: 0.297344975250536 * t + 0.6273635662554661 * r + 0.0752914584939979 * o,
			z: 0.0270313613864123 * t + 0.0706888525358272 * r + 0.9913375368376386 * o,
		};
	return (e.alpha !== void 0 && (n.alpha = e.alpha), n);
};
/** @line 12 */
(e) => {
	let a = el(e.r),
		t = el(e.g),
		r = el(e.b),
		o = {
			mode: "xyz65",
			x: 0.5766690429101305 * a + 0.1855582379065463 * t + 0.1882286462349947 * r,
			y: 0.297344975250536 * a + 0.6273635662554661 * t + 0.0752914584939979 * r,
			z: 0.0270313613864123 * a + 0.0706888525358272 * t + 0.9913375368376386 * r,
		};
	return (void 0 !== e.alpha && (o.alpha = e.alpha), o);
};
/**
 * @package culori
 * @version 4.0.2
 * @source https://unpkg.com/culori@4.0.2/src/a98/convertXyz65ToA98.js
 * @license MIT
 */
/** @line 11 */
({ x, y, z, alpha }) => {
	if (x === void 0) x = 0;
	if (y === void 0) y = 0;
	if (z === void 0) z = 0;
	let res = {
		mode: "a98",
		r: gamma(x * 2.0415879038107465 - y * 0.5650069742788597 - 0.3447313507783297 * z),
		g: gamma(x * -0.9692436362808798 + y * 1.8759675015077206 + 0.0415550574071756 * z),
		b: gamma(x * 0.0134442806320312 - y * 0.1183623922310184 + 1.0151749943912058 * z),
	};
	if (alpha !== void 0) {
		res.alpha = alpha;
	}
	return res;
};
/** @line 11 */
({ x: e, y: t, z: r, alpha: o }) => {
	(e === void 0 && (e = 0), t === void 0 && (t = 0), r === void 0 && (r = 0));
	let n = {
		mode: "a98",
		r: Jr(e * 2.0415879038107465 - t * 0.5650069742788597 - 0.3447313507783297 * r),
		g: Jr(e * -0.9692436362808798 + t * 1.8759675015077206 + 0.0415550574071756 * r),
		b: Jr(e * 0.0134442806320312 - t * 0.1183623922310184 + 1.0151749943912058 * r),
	};
	return (o !== void 0 && (n.alpha = o), n);
};
/** @line 11 */
({ x: e, y: a, z: t, alpha: r }) => {
	(void 0 === e && (e = 0), void 0 === a && (a = 0), void 0 === t && (t = 0));
	let o = {
		mode: "a98",
		r: en(2.0415879038107465 * e - 0.5650069742788597 * a - 0.3447313507783297 * t),
		g: en(-0.9692436362808798 * e + 1.8759675015077206 * a + 0.0415550574071756 * t),
		b: en(0.0134442806320312 * e - 0.1183623922310184 * a + 1.0151749943912058 * t),
	};
	return (void 0 !== r && (o.alpha = r), o);
};
/**
 * @package culori
 * @version 4.0.2
 * @source https://unpkg.com/culori@4.0.2/src/average.js
 * @license MIT
 */
/** @line 4 */
(val) => {
	let sum = val.reduce(
		(sum2, val2) => {
			if (val2 !== void 0) {
				let rad = (val2 * Math.PI) / 180;
				sum2.sin += Math.sin(rad);
				sum2.cos += Math.cos(rad);
			}
			return sum2;
		},
		{ sin: 0, cos: 0 },
	);
	let angle = (Math.atan2(sum.sin, sum.cos) * 180) / Math.PI;
	return angle < 0 ? 360 + angle : angle;
};
/** @line 4 */
(e) => {
	let t = e.reduce(
			(o, n) => {
				if (n !== void 0) {
					let a = (n * Math.PI) / 180;
					((o.sin += Math.sin(a)), (o.cos += Math.cos(a)));
				}
				return o;
			},
			{ sin: 0, cos: 0 },
		),
		r = (Math.atan2(t.sin, t.cos) * 180) / Math.PI;
	return r < 0 ? 360 + r : r;
};
/** @line 4 */
(e) => {
	let a = e.reduce(
			(e, a) => {
				if (void 0 !== a) {
					let t = (a * Math.PI) / 180;
					((e.sin += Math.sin(t)), (e.cos += Math.cos(t)));
				}
				return e;
			},
			{ sin: 0, cos: 0 },
		),
		t = (180 * Math.atan2(a.sin, a.cos)) / Math.PI;
	return t < 0 ? 360 + t : t;
};
/** @line 7 */
(sum2, val2) => {
	if (val2 !== void 0) {
		let rad = (val2 * Math.PI) / 180;
		sum2.sin += Math.sin(rad);
		sum2.cos += Math.cos(rad);
	}
	return sum2;
};
/** @line 7 */
(o, n) => {
	if (n !== void 0) {
		let a = (n * Math.PI) / 180;
		((o.sin += Math.sin(a)), (o.cos += Math.cos(a)));
	}
	return o;
};
/** @line 7 */
(e, a) => {
	if (void 0 !== a) {
		let t = (a * Math.PI) / 180;
		((e.sin += Math.sin(t)), (e.cos += Math.cos(t)));
	}
	return e;
};
/** @line 21 */
(val) => {
	let a = val.filter((v) => v !== void 0);
	return a.length ? a.reduce((sum, v) => sum + v, 0) / a.length : void 0;
};
/** @line 21 */
(e) => {
	let a = e.filter((e) => void 0 !== e);
	return a.length ? a.reduce((e, a) => e + a, 0) / a.length : void 0;
};
/** @line 28 */
(function average(colors, mode = "rgb", overrides) {
	let def = getMode(mode);
	let cc = colors.map(converter_default(mode));
	return def.channels.reduce(
		(res, ch) => {
			let arr = cc.map((c2) => c2[ch]).filter((val) => val !== void 0);
			if (arr.length) {
				let fn5;
				if (isfn(overrides)) {
					fn5 = overrides;
				} else if (overrides && isfn(overrides[ch])) {
					fn5 = overrides[ch];
				} else if (def.average && isfn(def.average[ch])) {
					fn5 = def.average[ch];
				} else {
					fn5 = averageNumber;
				}
				res[ch] = fn5(arr, ch);
			}
			return res;
		},
		{ mode },
	);
});
/** @line 28 */
(function Mn(e, t = "rgb", r) {
	let o = R(t),
		n = e.map(v(t));
	return o.channels.reduce(
		(a, f) => {
			let i = n.map((l) => l[f]).filter((l) => l !== void 0);
			if (i.length) {
				let l;
				(Br(r)
					? (l = r)
					: r && Br(r[f])
						? (l = r[f])
						: o.average && Br(o.average[f])
							? (l = o.average[f])
							: (l = Zr),
					(a[f] = l(i, f)));
			}
			return a;
		},
		{ mode: t },
	);
});
/** @line 28 */
(function eN(e, a = "rgb", t) {
	let r = q(a),
		o = e.map(z(a));
	return r.channels.reduce(
		(e, a) => {
			let l = o.map((e) => e[a]).filter((e) => void 0 !== e);
			if (l.length) {
				let o;
				((o = eY(t) ? t : t && eY(t[a]) ? t[a] : r.average && eY(r.average[a]) ? r.average[a] : eE),
					(e[a] = o(l, a)));
			}
			return e;
		},
		{ mode: a },
	);
});
/** @line 32 */
(res, ch) => {
	let arr = cc.map((c2) => c2[ch]).filter((val) => val !== void 0);
	if (arr.length) {
		let fn5;
		if (isfn(overrides)) {
			fn5 = overrides;
		} else if (overrides && isfn(overrides[ch])) {
			fn5 = overrides[ch];
		} else if (def.average && isfn(def.average[ch])) {
			fn5 = def.average[ch];
		} else {
			fn5 = averageNumber;
		}
		res[ch] = fn5(arr, ch);
	}
	return res;
};
/** @line 32 */
(a, f) => {
	let i = n.map((l) => l[f]).filter((l) => l !== void 0);
	if (i.length) {
		let l;
		(Br(r)
			? (l = r)
			: r && Br(r[f])
				? (l = r[f])
				: o.average && Br(o.average[f])
					? (l = o.average[f])
					: (l = Zr),
			(a[f] = l(i, f)));
	}
	return a;
};
/** @line 32 */
(e, a) => {
	let l = o.map((e) => e[a]).filter((e) => void 0 !== e);
	if (l.length) {
		let o;
		((o = eY(t) ? t : t && eY(t[a]) ? t[a] : r.average && eY(r.average[a]) ? r.average[a] : eE),
			(e[a] = o(l, a)));
	}
	return e;
};
/**
 * @package culori
 * @version 4.0.2
 * @source https://unpkg.com/culori@4.0.2/src/blend.js
 * @license MIT
 */
/** @line 26 */
(b, s) =>
	s < 0.5
		? b - (1 - 2 * s) * b * (1 - b)
		: b + (2 * s - 1) * ((b < 0.25 ? ((16 * b - 12) * b + 4) * b : Math.sqrt(b)) - b);
/** @line 37 */
(colors, type = "normal", mode = "rgb") => {
	let fn5 = typeof type === "function" ? type : BLENDS[type];
	let conv = converter_default(mode);
	let channels = getMode(mode).channels;
	let converted = colors.map((c2) => {
		let cc = conv(c2);
		if (cc.alpha === void 0) {
			cc.alpha = 1;
		}
		return cc;
	});
	return converted.reduce((b, s) => {
		if (b === void 0) return s;
		let alpha = s.alpha + b.alpha * (1 - s.alpha);
		return channels.reduce(
			(res, ch) => {
				if (ch !== "alpha") {
					if (alpha === 0) {
						res[ch] = 0;
					} else {
						res[ch] =
							s.alpha * (1 - b.alpha) * s[ch] +
							s.alpha * b.alpha * fn5(b[ch], s[ch]) +
							(1 - s.alpha) * b.alpha * b[ch];
						res[ch] = Math.max(0, Math.min(1, res[ch] / alpha));
					}
				}
				return res;
			},
			{ mode, alpha },
		);
	});
};
/** @line 37 */
(e, t = "normal", r = "rgb") => {
	let o = typeof t == "function" ? t : Zf[t],
		n = v(r),
		a = R(r).channels;
	return e
		.map((i) => {
			let l = n(i);
			return (l.alpha === void 0 && (l.alpha = 1), l);
		})
		.reduce((i, l) => {
			if (i === void 0) return l;
			let m = l.alpha + i.alpha * (1 - l.alpha);
			return a.reduce(
				(u, s) => (
					s !== "alpha" &&
						(m === 0
							? (u[s] = 0)
							: ((u[s] =
									l.alpha * (1 - i.alpha) * l[s] +
									l.alpha * i.alpha * o(i[s], l[s]) +
									(1 - l.alpha) * i.alpha * i[s]),
								(u[s] = Math.max(0, Math.min(1, u[s] / m))))),
					u
				),
				{ mode: r, alpha: m },
			);
		});
};
/** @line 37 */
(e, a = "normal", t = "rgb") => {
	let r = "function" == typeof a ? a : t9[a],
		o = z(t),
		l = q(t).channels;
	return e
		.map((e) => {
			let a = o(e);
			return (void 0 === a.alpha && (a.alpha = 1), a);
		})
		.reduce((e, a) => {
			if (void 0 === e) return a;
			let o = a.alpha + e.alpha * (1 - a.alpha);
			return l.reduce(
				(t, l) => (
					"alpha" !== l &&
						(0 === o
							? (t[l] = 0)
							: ((t[l] =
									a.alpha * (1 - e.alpha) * a[l] +
									a.alpha * e.alpha * r(e[l], a[l]) +
									(1 - a.alpha) * e.alpha * e[l]),
								(t[l] = Math.max(0, Math.min(1, t[l] / o))))),
					t
				),
				{ mode: t, alpha: o },
			);
		});
};
/** @line 55 */
(b, s) => {
	if (b === void 0) return s;
	let alpha = s.alpha + b.alpha * (1 - s.alpha);
	return channels.reduce(
		(res, ch) => {
			if (ch !== "alpha") {
				if (alpha === 0) {
					res[ch] = 0;
				} else {
					res[ch] =
						s.alpha * (1 - b.alpha) * s[ch] +
						s.alpha * b.alpha * fn5(b[ch], s[ch]) +
						(1 - s.alpha) * b.alpha * b[ch];
					res[ch] = Math.max(0, Math.min(1, res[ch] / alpha));
				}
			}
			return res;
		},
		{ mode, alpha },
	);
};
/** @line 55 */
(i, l) => {
	if (i === void 0) return l;
	let m = l.alpha + i.alpha * (1 - l.alpha);
	return a.reduce(
		(u, s) => (
			s !== "alpha" &&
				(m === 0
					? (u[s] = 0)
					: ((u[s] =
							l.alpha * (1 - i.alpha) * l[s] +
							l.alpha * i.alpha * o(i[s], l[s]) +
							(1 - l.alpha) * i.alpha * i[s]),
						(u[s] = Math.max(0, Math.min(1, u[s] / m))))),
			u
		),
		{ mode: r, alpha: m },
	);
};
/** @line 55 */
(e, a) => {
	if (void 0 === e) return a;
	let o = a.alpha + e.alpha * (1 - a.alpha);
	return l.reduce(
		(t, l) => (
			"alpha" !== l &&
				(0 === o
					? (t[l] = 0)
					: ((t[l] =
							a.alpha * (1 - e.alpha) * a[l] +
							a.alpha * e.alpha * r(e[l], a[l]) +
							(1 - a.alpha) * e.alpha * e[l]),
						(t[l] = Math.max(0, Math.min(1, t[l] / o))))),
			t
		),
		{ mode: t, alpha: o },
	);
};
/** @line 60 */
(res, ch) => {
	if (ch !== "alpha") {
		if (alpha === 0) {
			res[ch] = 0;
		} else {
			res[ch] =
				s.alpha * (1 - b.alpha) * s[ch] +
				s.alpha * b.alpha * fn5(b[ch], s[ch]) +
				(1 - s.alpha) * b.alpha * b[ch];
			res[ch] = Math.max(0, Math.min(1, res[ch] / alpha));
		}
	}
	return res;
};
/** @line 60 */
(u, s) => (
	s !== "alpha" &&
		(m === 0
			? (u[s] = 0)
			: ((u[s] =
					l.alpha * (1 - i.alpha) * l[s] +
					l.alpha * i.alpha * o(i[s], l[s]) +
					(1 - l.alpha) * i.alpha * i[s]),
				(u[s] = Math.max(0, Math.min(1, u[s] / m))))),
	u
);
/** @line 60 */
(t, l) => (
	"alpha" !== l &&
		(0 === o
			? (t[l] = 0)
			: ((t[l] =
					a.alpha * (1 - e.alpha) * a[l] +
					a.alpha * e.alpha * r(e[l], a[l]) +
					(1 - a.alpha) * e.alpha * e[l]),
				(t[l] = Math.max(0, Math.min(1, t[l] / o))))),
	t
);
/**
 * @package culori
 * @version 4.0.2
 * @source https://unpkg.com/culori@4.0.2/src/clamp.js
 * @license MIT
 */
/** @line 7 */
(c2) => {
	const res = {
		mode: c2.mode,
		r: Math.max(0, Math.min(c2.r !== void 0 ? c2.r : 0, 1)),
		g: Math.max(0, Math.min(c2.g !== void 0 ? c2.g : 0, 1)),
		b: Math.max(0, Math.min(c2.b !== void 0 ? c2.b : 0, 1)),
	};
	if (c2.alpha !== void 0) {
		res.alpha = c2.alpha;
	}
	return res;
};
/** @line 7 */
(e) => {
	let t = {
		mode: e.mode,
		r: Math.max(0, Math.min(e.r !== void 0 ? e.r : 0, 1)),
		g: Math.max(0, Math.min(e.g !== void 0 ? e.g : 0, 1)),
		b: Math.max(0, Math.min(e.b !== void 0 ? e.b : 0, 1)),
	};
	return (e.alpha !== void 0 && (t.alpha = e.alpha), t);
};
/** @line 7 */
(e) => {
	let a = {
		mode: e.mode,
		r: Math.max(0, Math.min(void 0 !== e.r ? e.r : 0, 1)),
		g: Math.max(0, Math.min(void 0 !== e.g ? e.g : 0, 1)),
		b: Math.max(0, Math.min(void 0 !== e.b ? e.b : 0, 1)),
	};
	return (void 0 !== e.alpha && (a.alpha = e.alpha), a);
};
/** @line 22 */
(c2) => {
	return (
		c2 !== void 0 &&
		(c2.r === void 0 || (c2.r >= 0 && c2.r <= 1)) &&
		(c2.g === void 0 || (c2.g >= 0 && c2.g <= 1)) &&
		(c2.b === void 0 || (c2.b >= 0 && c2.b <= 1))
	);
};
/** @line 22 */
(e) =>
	e !== void 0 &&
	(e.r === void 0 || (e.r >= 0 && e.r <= 1)) &&
	(e.g === void 0 || (e.g >= 0 && e.g <= 1)) &&
	(e.b === void 0 || (e.b >= 0 && e.b <= 1));
/** @line 22 */
(e) =>
	void 0 !== e &&
	(void 0 === e.r || (e.r >= 0 && e.r <= 1)) &&
	(void 0 === e.g || (e.g >= 0 && e.g <= 1)) &&
	(void 0 === e.b || (e.b >= 0 && e.b <= 1));
/** @line 43 */
(function inGamut(mode = "rgb") {
	const { gamut } = getMode(mode);
	if (!gamut) {
		return (color) => true;
	}
	const conv = converter_default(typeof gamut === "string" ? gamut : mode);
	return (color) => inrange_rgb(conv(color));
});
/** @line 43 */
(function Ct(e = "rgb") {
	let { gamut: t } = R(e);
	if (!t) return (o) => !0;
	let r = v(typeof t == "string" ? t : e);
	return (o) => Vn(r(o));
});
/** @line 43 */
(function rH(e = "rgb") {
	let { gamut: a } = q(e);
	if (!a) return (e) => !0;
	let t = z("string" == typeof a ? a : e);
	return (e) => rL(t(e));
});
/** @line 59 */
(function clampRgb(color) {
	color = prepare_default(color);
	if (color === void 0 || displayable(color)) return color;
	let conv = converter_default(color.mode);
	return conv(to_displayable_srgb(color));
});
/** @line 59 */
(function e0(e) {
	return ((e = P(e)), e === void 0 || Sr(e) ? e : v(e.mode)(Qn(e)));
});
/** @line 59 */
(function rj(e) {
	return void 0 === (e = x(e)) || rX(e) ? e : z(e.mode)(rR(e));
});
/** @line 82 */
(function clampGamut(mode = "rgb") {
	const { gamut } = getMode(mode);
	if (!gamut) {
		return (color) => prepare_default(color);
	}
	const destMode = typeof gamut === "string" ? gamut : mode;
	const destConv = converter_default(destMode);
	const inDestGamut = inGamut(destMode);
	return (color) => {
		const original = prepare_default(color);
		if (!original) {
			return void 0;
		}
		const converted = destConv(original);
		if (inDestGamut(converted)) {
			return original;
		}
		const clamped = fixup_rgb(converted);
		if (original.mode === clamped.mode) {
			return clamped;
		}
		return converter_default(original.mode)(clamped);
	};
});
/** @line 82 */
(function Pr(e = "rgb") {
	let { gamut: t } = R(e);
	if (!t) return (a) => P(a);
	let r = typeof t == "string" ? t : e,
		o = v(r),
		n = Ct(r);
	return (a) => {
		let f = P(a);
		if (!f) return;
		let i = o(f);
		if (n(i)) return f;
		let l = Kn(i);
		return f.mode === l.mode ? l : v(f.mode)(l);
	};
});
/** @line 82 */
(function rO(e = "rgb") {
	let { gamut: a } = q(e);
	if (!a) return (e) => x(e);
	let t = "string" == typeof a ? a : e,
		r = z(t),
		o = rH(t);
	return (e) => {
		let a = x(e);
		if (!a) return;
		let t = r(a);
		if (o(t)) return a;
		let l = rq(t);
		return a.mode === l.mode ? l : z(a.mode)(l);
	};
});
/** @line 90 */
(color) => {
	const original = prepare_default(color);
	if (!original) {
		return void 0;
	}
	const converted = destConv(original);
	if (inDestGamut(converted)) {
		return original;
	}
	const clamped = fixup_rgb(converted);
	if (original.mode === clamped.mode) {
		return clamped;
	}
	return converter_default(original.mode)(clamped);
};
/** @line 90 */
(a) => {
	let f = P(a);
	if (!f) return;
	let i = o(f);
	if (n(i)) return f;
	let l = Kn(i);
	return f.mode === l.mode ? l : v(f.mode)(l);
};
/** @line 117 */
(function clampChroma(color, mode = "lch", rgbGamut = "rgb") {
	color = prepare_default(color);
	let inDestinationGamut = rgbGamut === "rgb" ? displayable : inGamut(rgbGamut);
	let clipToGamut = rgbGamut === "rgb" ? to_displayable_srgb : clampGamut(rgbGamut);
	if (color === void 0 || inDestinationGamut(color)) return color;
	let conv = converter_default(color.mode);
	color = converter_default(mode)(color);
	let clamped = { ...color, c: 0 };
	if (!inDestinationGamut(clamped)) {
		return conv(clipToGamut(clamped));
	}
	let start = 0;
	let end = color.c !== void 0 ? color.c : 0;
	let range = getMode(mode).ranges.c;
	let resolution = (range[1] - range[0]) / Math.pow(2, 13);
	let _last_good_c = clamped.c;
	while (end - start > resolution) {
		clamped.c = start + (end - start) * 0.5;
		if (inDestinationGamut(clamped)) {
			_last_good_c = clamped.c;
			start = clamped.c;
		} else {
			end = clamped.c;
		}
	}
	return conv(inDestinationGamut(clamped) ? clamped : { ...clamped, c: _last_good_c });
});
/** @line 117 */
(function t0(e, t = "lch", r = "rgb") {
	e = P(e);
	let o = r === "rgb" ? Sr : Ct(r),
		n = r === "rgb" ? Qn : Pr(r);
	if (e === void 0 || o(e)) return e;
	let a = v(e.mode);
	e = v(t)(e);
	let f = { ...e, c: 0 };
	if (!o(f)) return a(n(f));
	let i = 0,
		l = e.c !== void 0 ? e.c : 0,
		m = R(t).ranges.c,
		u = (m[1] - m[0]) / Math.pow(2, 13),
		s = f.c;
	for (; l - i > u;) ((f.c = i + (l - i) * 0.5), o(f) ? ((s = f.c), (i = f.c)) : (l = f.c));
	return a(o(f) ? f : { ...f, c: s });
});
/** @line 117 */
(function rC(e, a = "lch", t = "rgb") {
	e = x(e);
	let r = "rgb" === t ? rX : rH(t),
		o = "rgb" === t ? rR : rO(t);
	if (void 0 === e || r(e)) return e;
	let l = z(e.mode),
		i = { ...(e = z(a)(e)), c: 0 };
	if (!r(i)) return l(o(i));
	let n = 0,
		h = void 0 !== e.c ? e.c : 0,
		d = q(a).ranges.c,
		u = (d[1] - d[0]) / 8192,
		p = i.c;
	for (; h - n > u;) ((i.c = n + (h - n) * 0.5), r(i) ? ((p = i.c), (n = i.c)) : (h = i.c));
	return l(r(i) ? i : { ...i, c: p });
});
/** @line 190 */
(function toGamut(dest = "rgb", mode = "oklch", delta = differenceEuclidean("oklch"), jnd = 0.02) {
	const destConv = converter_default(dest);
	const destMode = getMode(dest);
	if (!destMode.gamut) {
		return (color) => destConv(color);
	}
	const inDestinationGamut = inGamut(dest);
	const clipToGamut = clampGamut(dest);
	const ucs = converter_default(mode);
	const { ranges } = getMode(mode);
	if (!ranges.l || !ranges.c) {
		throw new Error("LCH-like space expected");
	}
	return (color) => {
		color = prepare_default(color);
		if (color === void 0) {
			return void 0;
		}
		const candidate = { ...ucs(color) };
		if (candidate.l === void 0) candidate.l = 0;
		if (candidate.c === void 0) candidate.c = 0;
		if (candidate.l >= ranges.l[1]) {
			const res = { ...destMode.white, mode: dest };
			if (color.alpha !== void 0) {
				res.alpha = color.alpha;
			}
			return res;
		}
		if (candidate.l <= ranges.l[0]) {
			const res = { ...destMode.black, mode: dest };
			if (color.alpha !== void 0) {
				res.alpha = color.alpha;
			}
			return res;
		}
		if (inDestinationGamut(candidate)) {
			return destConv(candidate);
		}
		let start = 0;
		let end = candidate.c;
		let epsilon = (ranges.c[1] - ranges.c[0]) / 4e3;
		let clipped = clipToGamut(candidate);
		while (end - start > epsilon) {
			candidate.c = (start + end) * 0.5;
			clipped = clipToGamut(candidate);
			if (inDestinationGamut(candidate) || (delta && jnd > 0 && delta(candidate, clipped) <= jnd)) {
				start = candidate.c;
			} else {
				end = candidate.c;
			}
		}
		return destConv(inDestinationGamut(candidate) ? candidate : clipped);
	};
});
/** @line 190 */
(function r0(e = "rgb", t = "oklch", r = fe("oklch"), o = 0.02) {
	let n = v(e),
		a = R(e);
	if (!a.gamut) return (u) => n(u);
	let f = Ct(e),
		i = Pr(e),
		l = v(t),
		{ ranges: m } = R(t);
	if (!m.l || !m.c) throw new Error("LCH-like space expected");
	return (u) => {
		if (((u = P(u)), u === void 0)) return;
		let s = { ...l(u) };
		if ((s.l === void 0 && (s.l = 0), s.c === void 0 && (s.c = 0), s.l >= m.l[1])) {
			let g = { ...a.white, mode: e };
			return (u.alpha !== void 0 && (g.alpha = u.alpha), g);
		}
		if (s.l <= m.l[0]) {
			let g = { ...a.black, mode: e };
			return (u.alpha !== void 0 && (g.alpha = u.alpha), g);
		}
		if (f(s)) return n(s);
		let h = 0,
			c = s.c,
			b = (m.c[1] - m.c[0]) / 4e3,
			M = i(s);
		for (; c - h > b;)
			((s.c = (h + c) * 0.5),
				(M = i(s)),
				f(s) || (r && o > 0 && r(s, M) <= o) ? (h = s.c) : (c = s.c));
		return n(f(s) ? s : M);
	};
});
/** @line 190 */
(function rS(e = "rgb", a = "oklch", t = eR("oklch"), r = 0.02) {
	let o = z(e),
		l = q(e);
	if (!l.gamut) return (e) => o(e);
	let i = rH(e),
		n = rO(e),
		h = z(a),
		{ ranges: d } = q(a);
	if (!d.l || !d.c) throw Error("LCH-like space expected");
	return (a) => {
		if (void 0 === (a = x(a))) return;
		let u = { ...h(a) };
		if ((void 0 === u.l && (u.l = 0), void 0 === u.c && (u.c = 0), u.l >= d.l[1])) {
			let t = { ...l.white, mode: e };
			return (void 0 !== a.alpha && (t.alpha = a.alpha), t);
		}
		if (u.l <= d.l[0]) {
			let t = { ...l.black, mode: e };
			return (void 0 !== a.alpha && (t.alpha = a.alpha), t);
		}
		if (i(u)) return o(u);
		let p = 0,
			s = u.c,
			b = (d.c[1] - d.c[0]) / 4e3,
			f = n(u);
		for (; s - p > b;)
			((u.c = (p + s) * 0.5),
				(f = n(u)),
				i(u) || (t && r > 0 && t(u, f) <= r) ? (p = u.c) : (s = u.c));
		return o(i(u) ? u : f);
	};
});
/** @line 213 */
(color) => {
	color = prepare_default(color);
	if (color === void 0) {
		return void 0;
	}
	const candidate = { ...ucs(color) };
	if (candidate.l === void 0) candidate.l = 0;
	if (candidate.c === void 0) candidate.c = 0;
	if (candidate.l >= ranges.l[1]) {
		const res = { ...destMode.white, mode: dest };
		if (color.alpha !== void 0) {
			res.alpha = color.alpha;
		}
		return res;
	}
	if (candidate.l <= ranges.l[0]) {
		const res = { ...destMode.black, mode: dest };
		if (color.alpha !== void 0) {
			res.alpha = color.alpha;
		}
		return res;
	}
	if (inDestinationGamut(candidate)) {
		return destConv(candidate);
	}
	let start = 0;
	let end = candidate.c;
	let epsilon = (ranges.c[1] - ranges.c[0]) / 4e3;
	let clipped = clipToGamut(candidate);
	while (end - start > epsilon) {
		candidate.c = (start + end) * 0.5;
		clipped = clipToGamut(candidate);
		if (inDestinationGamut(candidate) || (delta && jnd > 0 && delta(candidate, clipped) <= jnd)) {
			start = candidate.c;
		} else {
			end = candidate.c;
		}
	}
	return destConv(inDestinationGamut(candidate) ? candidate : clipped);
};
/** @line 213 */
(u) => {
	if (((u = P(u)), u === void 0)) return;
	let s = { ...l(u) };
	if ((s.l === void 0 && (s.l = 0), s.c === void 0 && (s.c = 0), s.l >= m.l[1])) {
		let g = { ...a.white, mode: e };
		return (u.alpha !== void 0 && (g.alpha = u.alpha), g);
	}
	if (s.l <= m.l[0]) {
		let g = { ...a.black, mode: e };
		return (u.alpha !== void 0 && (g.alpha = u.alpha), g);
	}
	if (f(s)) return n(s);
	let h = 0,
		c = s.c,
		b = (m.c[1] - m.c[0]) / 4e3,
		M = i(s);
	for (; c - h > b;)
		((s.c = (h + c) * 0.5),
			(M = i(s)),
			f(s) || (r && o > 0 && r(s, M) <= o) ? (h = s.c) : (c = s.c));
	return n(f(s) ? s : M);
};
/** @line 213 */
(a) => {
	if (void 0 === (a = x(a))) return;
	let u = { ...h(a) };
	if ((void 0 === u.l && (u.l = 0), void 0 === u.c && (u.c = 0), u.l >= d.l[1])) {
		let t = { ...l.white, mode: e };
		return (void 0 !== a.alpha && (t.alpha = a.alpha), t);
	}
	if (u.l <= d.l[0]) {
		let t = { ...l.black, mode: e };
		return (void 0 !== a.alpha && (t.alpha = a.alpha), t);
	}
	if (i(u)) return o(u);
	let p = 0,
		s = u.c,
		b = (d.c[1] - d.c[0]) / 4e3,
		f = n(u);
	for (; s - p > b;)
		((u.c = (p + s) * 0.5),
			(f = n(u)),
			i(u) || (t && r > 0 && t(u, f) <= r) ? (p = u.c) : (s = u.c));
	return o(i(u) ? u : f);
};
/**
 * @package culori
 * @version 4.0.2
 * @source https://unpkg.com/culori@4.0.2/src/converter.js
 * @license MIT
 */
/** @line 5 */
(target_mode = "rgb") =>
	(color) =>
		(color = prepare_default(color, target_mode)) !== void 0
			? // if the color's mode corresponds to our target mode
				color.mode === target_mode
				? // then just return the color
					color
				: // otherwise check to see if we have a dedicated
					// converter for the target mode
					converters[color.mode][target_mode]
					? // and return its result...
						converters[color.mode][target_mode](color)
					: // ...otherwise pass through RGB as an intermediary step.
						// if the target mode is RGB...
						target_mode === "rgb"
						? // just return the RGB
							converters[color.mode].rgb(color)
						: // otherwise convert color.mode -> RGB -> target_mode
							converters.rgb[target_mode](converters[color.mode].rgb(color))
			: void 0;
/** @line 5 */
(e = "rgb") =>
	(a) =>
		void 0 !== (a = x(a, e))
			? a.mode === e
				? a
				: k[a.mode][e]
					? k[a.mode][e](a)
					: "rgb" === e
						? k[a.mode].rgb(a)
						: k.rgb[e](k[a.mode].rgb(a))
			: void 0;
/** @line 6 */
(color) =>
	(color = prepare_default(color, target_mode)) !== void 0
		? // if the color's mode corresponds to our target mode
			color.mode === target_mode
			? // then just return the color
				color
			: // otherwise check to see if we have a dedicated
				// converter for the target mode
				converters[color.mode][target_mode]
				? // and return its result...
					converters[color.mode][target_mode](color)
				: // ...otherwise pass through RGB as an intermediary step.
					// if the target mode is RGB...
					target_mode === "rgb"
					? // just return the RGB
						converters[color.mode].rgb(color)
					: // otherwise convert color.mode -> RGB -> target_mode
						converters.rgb[target_mode](converters[color.mode].rgb(color))
		: void 0;
/** @line 6 */
(a) =>
	void 0 !== (a = x(a, e))
		? a.mode === e
			? a
			: k[a.mode][e]
				? k[a.mode][e](a)
				: "rgb" === e
					? k[a.mode].rgb(a)
					: k.rgb[e](k[a.mode].rgb(a))
		: void 0;
/**
 * @package culori
 * @version 4.0.2
 * @source https://unpkg.com/culori@4.0.2/src/cubehelix/convertCubehelixToRgb.js
 * @license MIT
 */
/** @line 3 */
({ h, s, l, alpha }) => {
	let res = { mode: "rgb" };
	h = (h === void 0 ? 0 : h + 120) * degToRad;
	if (l === void 0) l = 0;
	let amp = s === void 0 ? 0 : s * l * (1 - l);
	let cosh = Math.cos(h);
	let sinh = Math.sin(h);
	res.r = l + amp * (M[0] * cosh + M[1] * sinh);
	res.g = l + amp * (M[2] * cosh + M[3] * sinh);
	res.b = l + amp * (M[4] * cosh + M[5] * sinh);
	if (alpha !== void 0) res.alpha = alpha;
	return res;
};
/** @line 3 */
({ h: e, s: t, l: r, alpha: o }) => {
	let n = { mode: "rgb" };
	((e = (e === void 0 ? 0 : e + 120) * fn), r === void 0 && (r = 0));
	let a = t === void 0 ? 0 : t * r * (1 - r),
		f = Math.cos(e),
		i = Math.sin(e);
	return (
		(n.r = r + a * (H[0] * f + H[1] * i)),
		(n.g = r + a * (H[2] * f + H[3] * i)),
		(n.b = r + a * (H[4] * f + H[5] * i)),
		o !== void 0 && (n.alpha = o),
		n
	);
};
/**
 * @package culori
 * @version 4.0.2
 * @source https://unpkg.com/culori@4.0.2/src/cubehelix/convertRgbToCubehelix.js
 * @license MIT
 */
/** @line 20 */
({ r: r2, g, b, alpha }) => {
	if (r2 === void 0) r2 = 0;
	if (g === void 0) g = 0;
	if (b === void 0) b = 0;
	let l = (BCAD * b + r2 * DE - g * BE) / (BCAD + DE - BE);
	let x = b - l;
	let y = (M[4] * (g - l) - M[2] * x) / M[3];
	let res = {
		mode: "cubehelix",
		l,
		s: l === 0 || l === 1 ? void 0 : Math.sqrt(x * x + y * y) / (M[4] * l * (1 - l)),
	};
	if (res.s) res.h = Math.atan2(y, x) * radToDeg - 120;
	if (alpha !== void 0) res.alpha = alpha;
	return res;
};
/** @line 20 */
({ r: e, g: t, b: r, alpha: o }) => {
	(e === void 0 && (e = 0), t === void 0 && (t = 0), r === void 0 && (r = 0));
	let n = (un * r + e * pn - t * dn) / (un + pn - dn),
		a = r - n,
		f = (H[4] * (t - n) - H[2] * a) / H[3],
		i = {
			mode: "cubehelix",
			l: n,
			s: n === 0 || n === 1 ? void 0 : Math.sqrt(a * a + f * f) / (H[4] * n * (1 - n)),
		};
	return (i.s && (i.h = Math.atan2(f, a) * ln - 120), o !== void 0 && (i.alpha = o), i);
};
/**
 * @package culori
 * @version 4.0.2
 * @source https://unpkg.com/culori@4.0.2/src/deficiency.js
 * @license MIT
 */
/** @line 157 */
(lut, t) => {
	let tt = Math.max(0, Math.min(1, t));
	let i = Math.round(tt / 0.1);
	let w = Math.round(tt % 0.1);
	let arr = lut[i];
	if (w > 0 && i < lut.length - 1) {
		let arr_2 = lut[i + 1];
		arr = arr.map((v, idx) => lerp(arr[idx], arr_2[idx], w));
	}
	return (color) => {
		let c2 = prepare_default(color);
		if (c2 === void 0) {
			return void 0;
		}
		let { r: r2, g, b } = rgb3(c2);
		let ret = {
			mode: "rgb",
			r: arr[0] * r2 + arr[1] * g + arr[2] * b,
			g: arr[3] * r2 + arr[4] * g + arr[5] * b,
			b: arr[6] * r2 + arr[7] * g + arr[8] * b,
		};
		if (c2.alpha !== void 0) {
			ret.alpha = c2.alpha;
		}
		return converter_default(c2.mode)(ret);
	};
};
/** @line 157 */
(e, t) => {
	let r = Math.max(0, Math.min(1, t)),
		o = Math.round(r / 0.1),
		n = Math.round(r % 0.1),
		a = e[o];
	if (n > 0 && o < e.length - 1) {
		let f = e[o + 1];
		a = a.map((i, l) => V(a[l], f[l], n));
	}
	return (f) => {
		let i = P(f);
		if (i === void 0) return;
		let { r: l, g: m, b: u } = li(i),
			s = {
				mode: "rgb",
				r: a[0] * l + a[1] * m + a[2] * u,
				g: a[3] * l + a[4] * m + a[5] * u,
				b: a[6] * l + a[7] * m + a[8] * u,
			};
		return (i.alpha !== void 0 && (s.alpha = i.alpha), v(i.mode)(s));
	};
};
/** @line 157 */
(e, a) => {
	let t = Math.max(0, Math.min(1, a)),
		r = Math.round(t / 0.1),
		o = Math.round(t % 0.1),
		l = e[r];
	if (o > 0 && r < e.length - 1) {
		let a = e[r + 1];
		l = l.map((e, t) => Q(l[t], a[t], o));
	}
	return (e) => {
		let a = x(e);
		if (void 0 === a) return;
		let { r: t, g: r, b: o } = rB(a),
			i = {
				mode: "rgb",
				r: l[0] * t + l[1] * r + l[2] * o,
				g: l[3] * t + l[4] * r + l[5] * o,
				b: l[6] * t + l[7] * r + l[8] * o,
			};
		return (void 0 !== a.alpha && (i.alpha = a.alpha), z(a.mode)(i));
	};
};
/** @line 166 */
(color) => {
	let c2 = prepare_default(color);
	if (c2 === void 0) {
		return void 0;
	}
	let { r: r2, g, b } = rgb3(c2);
	let ret = {
		mode: "rgb",
		r: arr[0] * r2 + arr[1] * g + arr[2] * b,
		g: arr[3] * r2 + arr[4] * g + arr[5] * b,
		b: arr[6] * r2 + arr[7] * g + arr[8] * b,
	};
	if (c2.alpha !== void 0) {
		ret.alpha = c2.alpha;
	}
	return converter_default(c2.mode)(ret);
};
/** @line 166 */
(f) => {
	let i = P(f);
	if (i === void 0) return;
	let { r: l, g: m, b: u } = li(i),
		s = {
			mode: "rgb",
			r: a[0] * l + a[1] * m + a[2] * u,
			g: a[3] * l + a[4] * m + a[5] * u,
			b: a[6] * l + a[7] * m + a[8] * u,
		};
	return (i.alpha !== void 0 && (s.alpha = i.alpha), v(i.mode)(s));
};
/** @line 166 */
(e) => {
	let a = x(e);
	if (void 0 === a) return;
	let { r: t, g: r, b: o } = rB(a),
		i = {
			mode: "rgb",
			r: l[0] * t + l[1] * r + l[2] * o,
			g: l[3] * t + l[4] * r + l[5] * o,
			b: l[6] * t + l[7] * r + l[8] * o,
		};
	return (void 0 !== a.alpha && (i.alpha = a.alpha), z(a.mode)(i));
};
/**
 * @package culori
 * @version 4.0.2
 * @source https://unpkg.com/culori@4.0.2/src/difference.js
 * @license MIT
 */
/** @line 5 */
(std, smp) => {
	if (std.h === void 0 || smp.h === void 0 || !std.s || !smp.s) {
		return 0;
	}
	let std_h = normalizeHue_default(std.h);
	let smp_h = normalizeHue_default(smp.h);
	let dH = Math.sin((((smp_h - std_h + 360) / 2) * Math.PI) / 180);
	return 2 * Math.sqrt(std.s * smp.s) * dH;
};
/** @line 5 */
(e, t) => {
	if (e.h === void 0 || t.h === void 0 || !e.s || !t.s) return 0;
	let r = k(e.h),
		o = k(t.h),
		n = Math.sin((((o - r + 360) / 2) * Math.PI) / 180);
	return 2 * Math.sqrt(e.s * t.s) * n;
};
/** @line 5 */
(e, a) => {
	if (void 0 === e.h || void 0 === a.h || !e.s || !a.s) return 0;
	let t = ec(e.h),
		r = Math.sin((((ec(a.h) - t + 360) / 2) * Math.PI) / 180);
	return 2 * Math.sqrt(e.s * a.s) * r;
};
/** @line 15 */
(std, smp) => {
	if (std.h === void 0 || smp.h === void 0) {
		return 0;
	}
	let std_h = normalizeHue_default(std.h);
	let smp_h = normalizeHue_default(smp.h);
	if (Math.abs(smp_h - std_h) > 180) {
		return std_h - (smp_h - 360 * Math.sign(smp_h - std_h));
	}
	return smp_h - std_h;
};
/** @line 15 */
(e, t) => {
	if (e.h === void 0 || t.h === void 0) return 0;
	let r = k(e.h),
		o = k(t.h);
	return Math.abs(o - r) > 180 ? r - (o - 360 * Math.sign(o - r)) : o - r;
};
/** @line 15 */
(e, a) => {
	if (void 0 === e.h || void 0 === a.h) return 0;
	let t = ec(e.h),
		r = ec(a.h);
	return Math.abs(r - t) > 180 ? t - (r - 360 * Math.sign(r - t)) : r - t;
};
/** @line 28 */
(std, smp) => {
	if (std.h === void 0 || smp.h === void 0 || !std.c || !smp.c) {
		return 0;
	}
	let std_h = normalizeHue_default(std.h);
	let smp_h = normalizeHue_default(smp.h);
	let dH = Math.sin((((smp_h - std_h + 360) / 2) * Math.PI) / 180);
	return 2 * Math.sqrt(std.c * smp.c) * dH;
};
/** @line 28 */
(e, t) => {
	if (e.h === void 0 || t.h === void 0 || !e.c || !t.c) return 0;
	let r = k(e.h),
		o = k(t.h),
		n = Math.sin((((o - r + 360) / 2) * Math.PI) / 180);
	return 2 * Math.sqrt(e.c * t.c) * n;
};
/** @line 28 */
(e, a) => {
	if (void 0 === e.h || void 0 === a.h || !e.c || !a.c) return 0;
	let t = ec(e.h),
		r = Math.sin((((ec(a.h) - t + 360) / 2) * Math.PI) / 180);
	return 2 * Math.sqrt(e.c * a.c) * r;
};
/** @line 38 */
(mode = "rgb", weights = [1, 1, 1, 0]) => {
	let def = getMode(mode);
	let channels = def.channels;
	let diffs = def.difference;
	let conv = converter_default(mode);
	return (std, smp) => {
		let ConvStd = conv(std);
		let ConvSmp = conv(smp);
		return Math.sqrt(
			channels.reduce((sum, k4, idx) => {
				let delta = diffs[k4] ? diffs[k4](ConvStd, ConvSmp) : ConvStd[k4] - ConvSmp[k4];
				return sum + (weights[idx] || 0) * Math.pow(isNaN(delta) ? 0 : delta, 2);
			}, 0),
		);
	};
};
/** @line 38 */
(e = "rgb", t = [1, 1, 1, 0]) => {
	let r = R(e),
		o = r.channels,
		n = r.difference,
		a = v(e);
	return (f, i) => {
		let l = a(f),
			m = a(i);
		return Math.sqrt(
			o.reduce((u, s, h) => {
				let c = n[s] ? n[s](l, m) : l[s] - m[s];
				return u + (t[h] || 0) * Math.pow(isNaN(c) ? 0 : c, 2);
			}, 0),
		);
	};
};
/** @line 43 */
(std, smp) => {
	let ConvStd = conv(std);
	let ConvSmp = conv(smp);
	return Math.sqrt(
		channels.reduce((sum, k4, idx) => {
			let delta = diffs[k4] ? diffs[k4](ConvStd, ConvSmp) : ConvStd[k4] - ConvSmp[k4];
			return sum + (weights[idx] || 0) * Math.pow(isNaN(delta) ? 0 : delta, 2);
		}, 0),
	);
};
/** @line 43 */
(f, i) => {
	let l = a(f),
		m = a(i);
	return Math.sqrt(
		o.reduce((u, s, h) => {
			let c = n[s] ? n[s](l, m) : l[s] - m[s];
			return u + (t[h] || 0) * Math.pow(isNaN(c) ? 0 : c, 2);
		}, 0),
	);
};
/** @line 47 */
(sum, k4, idx) => {
	let delta = diffs[k4] ? diffs[k4](ConvStd, ConvSmp) : ConvStd[k4] - ConvSmp[k4];
	return sum + (weights[idx] || 0) * Math.pow(isNaN(delta) ? 0 : delta, 2);
};
/** @line 62 */
(kL = 1, K1 = 0.045, K2 = 0.015) => {
	let lab2 = converter_default("lab65");
	return (std, smp) => {
		let LabStd = lab2(std);
		let LabSmp = lab2(smp);
		let lStd = LabStd.l;
		let aStd = LabStd.a;
		let bStd = LabStd.b;
		let cStd = Math.sqrt(aStd * aStd + bStd * bStd);
		let lSmp = LabSmp.l;
		let aSmp = LabSmp.a;
		let bSmp = LabSmp.b;
		let cSmp = Math.sqrt(aSmp * aSmp + bSmp * bSmp);
		let dL2 = Math.pow(lStd - lSmp, 2);
		let dC2 = Math.pow(cStd - cSmp, 2);
		let dH2 = Math.pow(aStd - aSmp, 2) + Math.pow(bStd - bSmp, 2) - dC2;
		return Math.sqrt(
			dL2 / Math.pow(kL, 2) + dC2 / Math.pow(1 + K1 * cStd, 2) + dH2 / Math.pow(1 + K2 * cStd, 2),
		);
	};
};
/** @line 62 */
(e = 1, t = 0.045, r = 0.015) => {
	let o = v("lab65");
	return (n, a) => {
		let f = o(n),
			i = o(a),
			l = f.l,
			m = f.a,
			u = f.b,
			s = Math.sqrt(m * m + u * u),
			h = i.l,
			c = i.a,
			b = i.b,
			M = Math.sqrt(c * c + b * b),
			g = Math.pow(l - h, 2),
			z = Math.pow(s - M, 2),
			L = Math.pow(m - c, 2) + Math.pow(u - b, 2) - z;
		return Math.sqrt(g / Math.pow(e, 2) + z / Math.pow(1 + t * s, 2) + L / Math.pow(1 + r * s, 2));
	};
};
/** @line 62 */
(e = 1, a = 0.045, t = 0.015) => {
	let r = z("lab65");
	return (o, l) => {
		let i = r(o),
			n = r(l),
			h = i.l,
			d = i.a,
			u = i.b,
			p = Math.sqrt(d * d + u * u),
			s = n.l,
			b = n.a,
			f = n.b,
			v = Math.pow(p - Math.sqrt(b * b + f * f), 2),
			c = Math.pow(d - b, 2) + Math.pow(u - f, 2) - v;
		return Math.sqrt(
			Math.pow(h - s, 2) / Math.pow(e, 2) + v / Math.pow(1 + a * p, 2) + c / Math.pow(1 + t * p, 2),
		);
	};
};
/** @line 65 */
(std, smp) => {
	let LabStd = lab2(std);
	let LabSmp = lab2(smp);
	let lStd = LabStd.l;
	let aStd = LabStd.a;
	let bStd = LabStd.b;
	let cStd = Math.sqrt(aStd * aStd + bStd * bStd);
	let lSmp = LabSmp.l;
	let aSmp = LabSmp.a;
	let bSmp = LabSmp.b;
	let cSmp = Math.sqrt(aSmp * aSmp + bSmp * bSmp);
	let dL2 = Math.pow(lStd - lSmp, 2);
	let dC2 = Math.pow(cStd - cSmp, 2);
	let dH2 = Math.pow(aStd - aSmp, 2) + Math.pow(bStd - bSmp, 2) - dC2;
	return Math.sqrt(
		dL2 / Math.pow(kL, 2) + dC2 / Math.pow(1 + K1 * cStd, 2) + dH2 / Math.pow(1 + K2 * cStd, 2),
	);
};
/** @line 65 */
(n, a) => {
	let f = o(n),
		i = o(a),
		l = f.l,
		m = f.a,
		u = f.b,
		s = Math.sqrt(m * m + u * u),
		h = i.l,
		c = i.a,
		b = i.b,
		M = Math.sqrt(c * c + b * b),
		g = Math.pow(l - h, 2),
		z = Math.pow(s - M, 2),
		L = Math.pow(m - c, 2) + Math.pow(u - b, 2) - z;
	return Math.sqrt(g / Math.pow(e, 2) + z / Math.pow(1 + t * s, 2) + L / Math.pow(1 + r * s, 2));
};
/** @line 65 */
(o, l) => {
	let i = r(o),
		n = r(l),
		h = i.l,
		d = i.a,
		u = i.b,
		p = Math.sqrt(d * d + u * u),
		s = n.l,
		b = n.a,
		f = n.b,
		v = Math.pow(p - Math.sqrt(b * b + f * f), 2),
		c = Math.pow(d - b, 2) + Math.pow(u - f, 2) - v;
	return Math.sqrt(
		Math.pow(h - s, 2) / Math.pow(e, 2) + v / Math.pow(1 + a * p, 2) + c / Math.pow(1 + t * p, 2),
	);
};
/** @line 99 */
(Kl = 1, Kc = 1, Kh = 1) => {
	let lab2 = converter_default("lab65");
	return (std, smp) => {
		let LabStd = lab2(std);
		let LabSmp = lab2(smp);
		let lStd = LabStd.l;
		let aStd = LabStd.a;
		let bStd = LabStd.b;
		let cStd = Math.sqrt(aStd * aStd + bStd * bStd);
		let lSmp = LabSmp.l;
		let aSmp = LabSmp.a;
		let bSmp = LabSmp.b;
		let cSmp = Math.sqrt(aSmp * aSmp + bSmp * bSmp);
		let cAvg = (cStd + cSmp) / 2;
		let G = 0.5 * (1 - Math.sqrt(Math.pow(cAvg, 7) / (Math.pow(cAvg, 7) + Math.pow(25, 7))));
		let apStd = aStd * (1 + G);
		let apSmp = aSmp * (1 + G);
		let cpStd = Math.sqrt(apStd * apStd + bStd * bStd);
		let cpSmp = Math.sqrt(apSmp * apSmp + bSmp * bSmp);
		let hpStd = Math.abs(apStd) + Math.abs(bStd) === 0 ? 0 : Math.atan2(bStd, apStd);
		hpStd += (hpStd < 0) * 2 * Math.PI;
		let hpSmp = Math.abs(apSmp) + Math.abs(bSmp) === 0 ? 0 : Math.atan2(bSmp, apSmp);
		hpSmp += (hpSmp < 0) * 2 * Math.PI;
		let dL = lSmp - lStd;
		let dC = cpSmp - cpStd;
		let dhp = cpStd * cpSmp === 0 ? 0 : hpSmp - hpStd;
		dhp -= (dhp > Math.PI) * 2 * Math.PI;
		dhp += (dhp < -Math.PI) * 2 * Math.PI;
		let dH = 2 * Math.sqrt(cpStd * cpSmp) * Math.sin(dhp / 2);
		let Lp = (lStd + lSmp) / 2;
		let Cp = (cpStd + cpSmp) / 2;
		let hp;
		if (cpStd * cpSmp === 0) {
			hp = hpStd + hpSmp;
		} else {
			hp = (hpStd + hpSmp) / 2;
			hp -= (Math.abs(hpStd - hpSmp) > Math.PI) * Math.PI;
			hp += (hp < 0) * 2 * Math.PI;
		}
		let Lpm50 = Math.pow(Lp - 50, 2);
		let T =
			1 -
			0.17 * Math.cos(hp - Math.PI / 6) +
			0.24 * Math.cos(2 * hp) +
			0.32 * Math.cos(3 * hp + Math.PI / 30) -
			0.2 * Math.cos(4 * hp - (63 * Math.PI) / 180);
		let Sl = 1 + (0.015 * Lpm50) / Math.sqrt(20 + Lpm50);
		let Sc = 1 + 0.045 * Cp;
		let Sh = 1 + 0.015 * Cp * T;
		let deltaTheta =
			((30 * Math.PI) / 180) * Math.exp(-1 * Math.pow(((180 / Math.PI) * hp - 275) / 25, 2));
		let Rc = 2 * Math.sqrt(Math.pow(Cp, 7) / (Math.pow(Cp, 7) + Math.pow(25, 7)));
		let Rt = -1 * Math.sin(2 * deltaTheta) * Rc;
		return Math.sqrt(
			Math.pow(dL / (Kl * Sl), 2) +
				Math.pow(dC / (Kc * Sc), 2) +
				Math.pow(dH / (Kh * Sh), 2) +
				(((Rt * dC) / (Kc * Sc)) * dH) / (Kh * Sh),
		);
	};
};
/** @line 99 */
(e = 1, t = 1, r = 1) => {
	let o = v("lab65");
	return (n, a) => {
		let f = o(n),
			i = o(a),
			l = f.l,
			m = f.a,
			u = f.b,
			s = Math.sqrt(m * m + u * u),
			h = i.l,
			c = i.a,
			b = i.b,
			M = Math.sqrt(c * c + b * b),
			g = (s + M) / 2,
			z = 0.5 * (1 - Math.sqrt(Math.pow(g, 7) / (Math.pow(g, 7) + Math.pow(25, 7)))),
			L = m * (1 + z),
			S = c * (1 + z),
			C = Math.sqrt(L * L + u * u),
			$ = Math.sqrt(S * S + b * b),
			O = Math.abs(L) + Math.abs(u) === 0 ? 0 : Math.atan2(u, L);
		O += (O < 0) * 2 * Math.PI;
		let E = Math.abs(S) + Math.abs(b) === 0 ? 0 : Math.atan2(b, S);
		E += (E < 0) * 2 * Math.PI;
		let he = h - l,
			le = $ - C,
			Z = C * $ === 0 ? 0 : E - O;
		((Z -= (Z > Math.PI) * 2 * Math.PI), (Z += (Z < -Math.PI) * 2 * Math.PI));
		let Q = 2 * Math.sqrt(C * $) * Math.sin(Z / 2),
			be = (l + h) / 2,
			xe = (C + $) / 2,
			J;
		C * $ === 0
			? (J = O + E)
			: ((J = (O + E) / 2),
				(J -= (Math.abs(O - E) > Math.PI) * Math.PI),
				(J += (J < 0) * 2 * Math.PI));
		let $t = Math.pow(be - 50, 2),
			Nt =
				1 -
				0.17 * Math.cos(J - Math.PI / 6) +
				0.24 * Math.cos(2 * J) +
				0.32 * Math.cos(3 * J + Math.PI / 30) -
				0.2 * Math.cos(4 * J - (63 * Math.PI) / 180),
			et = 1 + (0.015 * $t) / Math.sqrt(20 + $t),
			tt = 1 + 0.045 * xe,
			Pe = 1 + 0.015 * xe * Nt,
			Nr = ((30 * Math.PI) / 180) * Math.exp(-1 * Math.pow(((180 / Math.PI) * J - 275) / 25, 2)),
			It = 2 * Math.sqrt(Math.pow(xe, 7) / (Math.pow(xe, 7) + Math.pow(25, 7))),
			rt = -1 * Math.sin(2 * Nr) * It;
		return Math.sqrt(
			Math.pow(he / (e * et), 2) +
				Math.pow(le / (t * tt), 2) +
				Math.pow(Q / (r * Pe), 2) +
				(((rt * le) / (t * tt)) * Q) / (r * Pe),
		);
	};
};
/** @line 99 */
(e = 1, a = 1, t = 1) => {
	let r = z("lab65");
	return (o, l) => {
		let i,
			n = r(o),
			h = r(l),
			d = n.l,
			u = n.a,
			p = n.b,
			s = Math.sqrt(u * u + p * p),
			b = h.l,
			f = h.a,
			v = h.b,
			c = (s + Math.sqrt(f * f + v * v)) / 2,
			g = 0.5 * (1 - Math.sqrt(Math.pow(c, 7) / (Math.pow(c, 7) + 0x16bcc41e9))),
			M = u * (1 + g),
			m = f * (1 + g),
			y = Math.sqrt(M * M + p * p),
			x = Math.sqrt(m * m + v * v),
			z = Math.abs(M) + Math.abs(p) === 0 ? 0 : Math.atan2(p, M);
		z += (z < 0) * 2 * Math.PI;
		let k = Math.abs(m) + Math.abs(v) === 0 ? 0 : Math.atan2(v, m);
		k += (k < 0) * 2 * Math.PI;
		let w = x - y,
			$ = y * x == 0 ? 0 : k - z;
		$ -= ($ > Math.PI) * 2 * Math.PI;
		let T = 2 * Math.sqrt(y * x) * Math.sin(($ += ($ < -Math.PI) * 2 * Math.PI) / 2),
			P = (y + x) / 2;
		y * x == 0
			? (i = z + k)
			: ((i = (z + k) / 2 - (Math.abs(z - k) > Math.PI) * Math.PI), (i += (i < 0) * 2 * Math.PI));
		let I = Math.pow((d + b) / 2 - 50, 2),
			q = 1 + 0.045 * P,
			R =
				1 +
				0.015 *
					P *
					(1 -
						0.17 * Math.cos(i - Math.PI / 6) +
						0.24 * Math.cos(2 * i) +
						0.32 * Math.cos(3 * i + Math.PI / 30) -
						0.2 * Math.cos(4 * i - (63 * Math.PI) / 180));
		return Math.sqrt(
			Math.pow((b - d) / (e * (1 + (0.015 * I) / Math.sqrt(20 + I))), 2) +
				Math.pow(w / (a * q), 2) +
				Math.pow(T / (t * R), 2) +
				(((-1 *
					Math.sin(
						2 *
							(((30 * Math.PI) / 180) *
								Math.exp(-1 * Math.pow(((180 / Math.PI) * i - 275) / 25, 2))),
					) *
					(2 * Math.sqrt(Math.pow(P, 7) / (Math.pow(P, 7) + 0x16bcc41e9))) *
					w) /
					(a * q)) *
					T) /
					(t * R),
		);
	};
};
/** @line 101 */
(std, smp) => {
	let LabStd = lab2(std);
	let LabSmp = lab2(smp);
	let lStd = LabStd.l;
	let aStd = LabStd.a;
	let bStd = LabStd.b;
	let cStd = Math.sqrt(aStd * aStd + bStd * bStd);
	let lSmp = LabSmp.l;
	let aSmp = LabSmp.a;
	let bSmp = LabSmp.b;
	let cSmp = Math.sqrt(aSmp * aSmp + bSmp * bSmp);
	let cAvg = (cStd + cSmp) / 2;
	let G = 0.5 * (1 - Math.sqrt(Math.pow(cAvg, 7) / (Math.pow(cAvg, 7) + Math.pow(25, 7))));
	let apStd = aStd * (1 + G);
	let apSmp = aSmp * (1 + G);
	let cpStd = Math.sqrt(apStd * apStd + bStd * bStd);
	let cpSmp = Math.sqrt(apSmp * apSmp + bSmp * bSmp);
	let hpStd = Math.abs(apStd) + Math.abs(bStd) === 0 ? 0 : Math.atan2(bStd, apStd);
	hpStd += (hpStd < 0) * 2 * Math.PI;
	let hpSmp = Math.abs(apSmp) + Math.abs(bSmp) === 0 ? 0 : Math.atan2(bSmp, apSmp);
	hpSmp += (hpSmp < 0) * 2 * Math.PI;
	let dL = lSmp - lStd;
	let dC = cpSmp - cpStd;
	let dhp = cpStd * cpSmp === 0 ? 0 : hpSmp - hpStd;
	dhp -= (dhp > Math.PI) * 2 * Math.PI;
	dhp += (dhp < -Math.PI) * 2 * Math.PI;
	let dH = 2 * Math.sqrt(cpStd * cpSmp) * Math.sin(dhp / 2);
	let Lp = (lStd + lSmp) / 2;
	let Cp = (cpStd + cpSmp) / 2;
	let hp;
	if (cpStd * cpSmp === 0) {
		hp = hpStd + hpSmp;
	} else {
		hp = (hpStd + hpSmp) / 2;
		hp -= (Math.abs(hpStd - hpSmp) > Math.PI) * Math.PI;
		hp += (hp < 0) * 2 * Math.PI;
	}
	let Lpm50 = Math.pow(Lp - 50, 2);
	let T =
		1 -
		0.17 * Math.cos(hp - Math.PI / 6) +
		0.24 * Math.cos(2 * hp) +
		0.32 * Math.cos(3 * hp + Math.PI / 30) -
		0.2 * Math.cos(4 * hp - (63 * Math.PI) / 180);
	let Sl = 1 + (0.015 * Lpm50) / Math.sqrt(20 + Lpm50);
	let Sc = 1 + 0.045 * Cp;
	let Sh = 1 + 0.015 * Cp * T;
	let deltaTheta =
		((30 * Math.PI) / 180) * Math.exp(-1 * Math.pow(((180 / Math.PI) * hp - 275) / 25, 2));
	let Rc = 2 * Math.sqrt(Math.pow(Cp, 7) / (Math.pow(Cp, 7) + Math.pow(25, 7)));
	let Rt = -1 * Math.sin(2 * deltaTheta) * Rc;
	return Math.sqrt(
		Math.pow(dL / (Kl * Sl), 2) +
			Math.pow(dC / (Kc * Sc), 2) +
			Math.pow(dH / (Kh * Sh), 2) +
			(((Rt * dC) / (Kc * Sc)) * dH) / (Kh * Sh),
	);
};
/** @line 101 */
(n, a) => {
	let f = o(n),
		i = o(a),
		l = f.l,
		m = f.a,
		u = f.b,
		s = Math.sqrt(m * m + u * u),
		h = i.l,
		c = i.a,
		b = i.b,
		M = Math.sqrt(c * c + b * b),
		g = (s + M) / 2,
		z = 0.5 * (1 - Math.sqrt(Math.pow(g, 7) / (Math.pow(g, 7) + Math.pow(25, 7)))),
		L = m * (1 + z),
		S = c * (1 + z),
		C = Math.sqrt(L * L + u * u),
		$ = Math.sqrt(S * S + b * b),
		O = Math.abs(L) + Math.abs(u) === 0 ? 0 : Math.atan2(u, L);
	O += (O < 0) * 2 * Math.PI;
	let E = Math.abs(S) + Math.abs(b) === 0 ? 0 : Math.atan2(b, S);
	E += (E < 0) * 2 * Math.PI;
	let he = h - l,
		le = $ - C,
		Z = C * $ === 0 ? 0 : E - O;
	((Z -= (Z > Math.PI) * 2 * Math.PI), (Z += (Z < -Math.PI) * 2 * Math.PI));
	let Q = 2 * Math.sqrt(C * $) * Math.sin(Z / 2),
		be = (l + h) / 2,
		xe = (C + $) / 2,
		J;
	C * $ === 0
		? (J = O + E)
		: ((J = (O + E) / 2),
			(J -= (Math.abs(O - E) > Math.PI) * Math.PI),
			(J += (J < 0) * 2 * Math.PI));
	let $t = Math.pow(be - 50, 2),
		Nt =
			1 -
			0.17 * Math.cos(J - Math.PI / 6) +
			0.24 * Math.cos(2 * J) +
			0.32 * Math.cos(3 * J + Math.PI / 30) -
			0.2 * Math.cos(4 * J - (63 * Math.PI) / 180),
		et = 1 + (0.015 * $t) / Math.sqrt(20 + $t),
		tt = 1 + 0.045 * xe,
		Pe = 1 + 0.015 * xe * Nt,
		Nr = ((30 * Math.PI) / 180) * Math.exp(-1 * Math.pow(((180 / Math.PI) * J - 275) / 25, 2)),
		It = 2 * Math.sqrt(Math.pow(xe, 7) / (Math.pow(xe, 7) + Math.pow(25, 7))),
		rt = -1 * Math.sin(2 * Nr) * It;
	return Math.sqrt(
		Math.pow(he / (e * et), 2) +
			Math.pow(le / (t * tt), 2) +
			Math.pow(Q / (r * Pe), 2) +
			(((rt * le) / (t * tt)) * Q) / (r * Pe),
	);
};
/** @line 101 */
(o, l) => {
	let i,
		n = r(o),
		h = r(l),
		d = n.l,
		u = n.a,
		p = n.b,
		s = Math.sqrt(u * u + p * p),
		b = h.l,
		f = h.a,
		v = h.b,
		c = (s + Math.sqrt(f * f + v * v)) / 2,
		g = 0.5 * (1 - Math.sqrt(Math.pow(c, 7) / (Math.pow(c, 7) + 0x16bcc41e9))),
		M = u * (1 + g),
		m = f * (1 + g),
		y = Math.sqrt(M * M + p * p),
		x = Math.sqrt(m * m + v * v),
		z = Math.abs(M) + Math.abs(p) === 0 ? 0 : Math.atan2(p, M);
	z += (z < 0) * 2 * Math.PI;
	let k = Math.abs(m) + Math.abs(v) === 0 ? 0 : Math.atan2(v, m);
	k += (k < 0) * 2 * Math.PI;
	let w = x - y,
		$ = y * x == 0 ? 0 : k - z;
	$ -= ($ > Math.PI) * 2 * Math.PI;
	let T = 2 * Math.sqrt(y * x) * Math.sin(($ += ($ < -Math.PI) * 2 * Math.PI) / 2),
		P = (y + x) / 2;
	y * x == 0
		? (i = z + k)
		: ((i = (z + k) / 2 - (Math.abs(z - k) > Math.PI) * Math.PI), (i += (i < 0) * 2 * Math.PI));
	let I = Math.pow((d + b) / 2 - 50, 2),
		q = 1 + 0.045 * P,
		R =
			1 +
			0.015 *
				P *
				(1 -
					0.17 * Math.cos(i - Math.PI / 6) +
					0.24 * Math.cos(2 * i) +
					0.32 * Math.cos(3 * i + Math.PI / 30) -
					0.2 * Math.cos(4 * i - (63 * Math.PI) / 180));
	return Math.sqrt(
		Math.pow((b - d) / (e * (1 + (0.015 * I) / Math.sqrt(20 + I))), 2) +
			Math.pow(w / (a * q), 2) +
			Math.pow(T / (t * R), 2) +
			(((-1 *
				Math.sin(
					2 *
						(((30 * Math.PI) / 180) * Math.exp(-1 * Math.pow(((180 / Math.PI) * i - 275) / 25, 2))),
				) *
				(2 * Math.sqrt(Math.pow(P, 7) / (Math.pow(P, 7) + 0x16bcc41e9))) *
				w) /
				(a * q)) *
				T) /
				(t * R),
	);
};
/** @line 200 */
(l = 1, c2 = 1) => {
	let lab2 = converter_default("lab65");
	return (std, smp) => {
		let LabStd = lab2(std);
		let lStd = LabStd.l;
		let aStd = LabStd.a;
		let bStd = LabStd.b;
		let cStd = Math.sqrt(aStd * aStd + bStd * bStd);
		let hStd = Math.atan2(bStd, aStd);
		hStd = hStd + 2 * Math.PI * (hStd < 0);
		let LabSmp = lab2(smp);
		let lSmp = LabSmp.l;
		let aSmp = LabSmp.a;
		let bSmp = LabSmp.b;
		let cSmp = Math.sqrt(aSmp * aSmp + bSmp * bSmp);
		let dL2 = Math.pow(lStd - lSmp, 2);
		let dC2 = Math.pow(cStd - cSmp, 2);
		let dH2 = Math.pow(aStd - aSmp, 2) + Math.pow(bStd - bSmp, 2) - dC2;
		let F = Math.sqrt(Math.pow(cStd, 4) / (Math.pow(cStd, 4) + 1900));
		let T =
			hStd >= (164 / 180) * Math.PI && hStd <= (345 / 180) * Math.PI
				? 0.56 + Math.abs(0.2 * Math.cos(hStd + (168 / 180) * Math.PI))
				: 0.36 + Math.abs(0.4 * Math.cos(hStd + (35 / 180) * Math.PI));
		let Sl = lStd < 16 ? 0.511 : (0.040975 * lStd) / (1 + 0.01765 * lStd);
		let Sc = (0.0638 * cStd) / (1 + 0.0131 * cStd) + 0.638;
		let Sh = Sc * (F * T + 1 - F);
		return Math.sqrt(
			dL2 / Math.pow(l * Sl, 2) + dC2 / Math.pow(c2 * Sc, 2) + dH2 / Math.pow(Sh, 2),
		);
	};
};
/** @line 200 */
(e = 1, t = 1) => {
	let r = v("lab65");
	return (o, n) => {
		let a = r(o),
			f = a.l,
			i = a.a,
			l = a.b,
			m = Math.sqrt(i * i + l * l),
			u = Math.atan2(l, i);
		u = u + 2 * Math.PI * (u < 0);
		let s = r(n),
			h = s.l,
			c = s.a,
			b = s.b,
			M = Math.sqrt(c * c + b * b),
			g = Math.pow(f - h, 2),
			z = Math.pow(m - M, 2),
			L = Math.pow(i - c, 2) + Math.pow(l - b, 2) - z,
			S = Math.sqrt(Math.pow(m, 4) / (Math.pow(m, 4) + 1900)),
			C =
				u >= (164 / 180) * Math.PI && u <= (345 / 180) * Math.PI
					? 0.56 + Math.abs(0.2 * Math.cos(u + (168 / 180) * Math.PI))
					: 0.36 + Math.abs(0.4 * Math.cos(u + (35 / 180) * Math.PI)),
			$ = f < 16 ? 0.511 : (0.040975 * f) / (1 + 0.01765 * f),
			O = (0.0638 * m) / (1 + 0.0131 * m) + 0.638,
			E = O * (S * C + 1 - S);
		return Math.sqrt(g / Math.pow(e * $, 2) + z / Math.pow(t * O, 2) + L / Math.pow(E, 2));
	};
};
/** @line 200 */
(e = 1, a = 1) => {
	let t = z("lab65");
	return (r, o) => {
		let l = t(r),
			i = l.l,
			n = l.a,
			h = l.b,
			d = Math.sqrt(n * n + h * h),
			u = Math.atan2(h, n);
		u += 2 * Math.PI * (u < 0);
		let p = t(o),
			s = p.l,
			b = p.a,
			f = p.b,
			v = Math.pow(d - Math.sqrt(b * b + f * f), 2),
			c = Math.pow(n - b, 2) + Math.pow(h - f, 2) - v,
			g = Math.sqrt(Math.pow(d, 4) / (Math.pow(d, 4) + 1900)),
			M = (0.0638 * d) / (1 + 0.0131 * d) + 0.638;
		return Math.sqrt(
			Math.pow(i - s, 2) / Math.pow(e * (i < 16 ? 0.511 : (0.040975 * i) / (1 + 0.01765 * i)), 2) +
				v / Math.pow(a * M, 2) +
				c /
					Math.pow(
						M *
							(g *
								(u >= (164 / 180) * Math.PI && u <= (345 / 180) * Math.PI
									? 0.56 + Math.abs(0.2 * Math.cos(u + (168 / 180) * Math.PI))
									: 0.36 + Math.abs(0.4 * Math.cos(u + (35 / 180) * Math.PI))) +
								1 -
								g),
						2,
					),
		);
	};
};
/** @line 208 */
(std, smp) => {
	let LabStd = lab2(std);
	let lStd = LabStd.l;
	let aStd = LabStd.a;
	let bStd = LabStd.b;
	let cStd = Math.sqrt(aStd * aStd + bStd * bStd);
	let hStd = Math.atan2(bStd, aStd);
	hStd = hStd + 2 * Math.PI * (hStd < 0);
	let LabSmp = lab2(smp);
	let lSmp = LabSmp.l;
	let aSmp = LabSmp.a;
	let bSmp = LabSmp.b;
	let cSmp = Math.sqrt(aSmp * aSmp + bSmp * bSmp);
	let dL2 = Math.pow(lStd - lSmp, 2);
	let dC2 = Math.pow(cStd - cSmp, 2);
	let dH2 = Math.pow(aStd - aSmp, 2) + Math.pow(bStd - bSmp, 2) - dC2;
	let F = Math.sqrt(Math.pow(cStd, 4) / (Math.pow(cStd, 4) + 1900));
	let T =
		hStd >= (164 / 180) * Math.PI && hStd <= (345 / 180) * Math.PI
			? 0.56 + Math.abs(0.2 * Math.cos(hStd + (168 / 180) * Math.PI))
			: 0.36 + Math.abs(0.4 * Math.cos(hStd + (35 / 180) * Math.PI));
	let Sl = lStd < 16 ? 0.511 : (0.040975 * lStd) / (1 + 0.01765 * lStd);
	let Sc = (0.0638 * cStd) / (1 + 0.0131 * cStd) + 0.638;
	let Sh = Sc * (F * T + 1 - F);
	return Math.sqrt(dL2 / Math.pow(l * Sl, 2) + dC2 / Math.pow(c2 * Sc, 2) + dH2 / Math.pow(Sh, 2));
};
/** @line 208 */
(o, n) => {
	let a = r(o),
		f = a.l,
		i = a.a,
		l = a.b,
		m = Math.sqrt(i * i + l * l),
		u = Math.atan2(l, i);
	u = u + 2 * Math.PI * (u < 0);
	let s = r(n),
		h = s.l,
		c = s.a,
		b = s.b,
		M = Math.sqrt(c * c + b * b),
		g = Math.pow(f - h, 2),
		z = Math.pow(m - M, 2),
		L = Math.pow(i - c, 2) + Math.pow(l - b, 2) - z,
		S = Math.sqrt(Math.pow(m, 4) / (Math.pow(m, 4) + 1900)),
		C =
			u >= (164 / 180) * Math.PI && u <= (345 / 180) * Math.PI
				? 0.56 + Math.abs(0.2 * Math.cos(u + (168 / 180) * Math.PI))
				: 0.36 + Math.abs(0.4 * Math.cos(u + (35 / 180) * Math.PI)),
		$ = f < 16 ? 0.511 : (0.040975 * f) / (1 + 0.01765 * f),
		O = (0.0638 * m) / (1 + 0.0131 * m) + 0.638,
		E = O * (S * C + 1 - S);
	return Math.sqrt(g / Math.pow(e * $, 2) + z / Math.pow(t * O, 2) + L / Math.pow(E, 2));
};
/** @line 208 */
(r, o) => {
	let l = t(r),
		i = l.l,
		n = l.a,
		h = l.b,
		d = Math.sqrt(n * n + h * h),
		u = Math.atan2(h, n);
	u += 2 * Math.PI * (u < 0);
	let p = t(o),
		s = p.l,
		b = p.a,
		f = p.b,
		v = Math.pow(d - Math.sqrt(b * b + f * f), 2),
		c = Math.pow(n - b, 2) + Math.pow(h - f, 2) - v,
		g = Math.sqrt(Math.pow(d, 4) / (Math.pow(d, 4) + 1900)),
		M = (0.0638 * d) / (1 + 0.0131 * d) + 0.638;
	return Math.sqrt(
		Math.pow(i - s, 2) / Math.pow(e * (i < 16 ? 0.511 : (0.040975 * i) / (1 + 0.01765 * i)), 2) +
			v / Math.pow(a * M, 2) +
			c /
				Math.pow(
					M *
						(g *
							(u >= (164 / 180) * Math.PI && u <= (345 / 180) * Math.PI
								? 0.56 + Math.abs(0.2 * Math.cos(u + (168 / 180) * Math.PI))
								: 0.36 + Math.abs(0.4 * Math.cos(u + (35 / 180) * Math.PI))) +
							1 -
							g),
					2,
				),
	);
};
/** @line 269 */
() => {
	let lab2 = converter_default("lab65");
	return (std, smp) => {
		let LabStd = lab2(std);
		let LabSmp = lab2(smp);
		let dL = LabStd.l - LabSmp.l;
		let dA = LabStd.a - LabSmp.a;
		let dB = LabStd.b - LabSmp.b;
		return Math.abs(dL) + Math.sqrt(dA * dA + dB * dB);
	};
};
/** @line 269 */
() => {
	let e = v("lab65");
	return (t, r) => {
		let o = e(t),
			n = e(r),
			a = o.l - n.l,
			f = o.a - n.a,
			i = o.b - n.b;
		return Math.abs(a) + Math.sqrt(f * f + i * i);
	};
};
/** @line 271 */
(std, smp) => {
	let LabStd = lab2(std);
	let LabSmp = lab2(smp);
	let dL = LabStd.l - LabSmp.l;
	let dA = LabStd.a - LabSmp.a;
	let dB = LabStd.b - LabSmp.b;
	return Math.abs(dL) + Math.sqrt(dA * dA + dB * dB);
};
/** @line 271 */
(t, r) => {
	let o = e(t),
		n = e(r),
		a = o.l - n.l,
		f = o.a - n.a,
		i = o.b - n.b;
	return Math.abs(a) + Math.sqrt(f * f + i * i);
};
/**
 * @package culori
 * @version 4.0.2
 * @source https://unpkg.com/culori@4.0.2/src/dlch/convertDlchToLab65.js
 * @license MIT
 */
/** @line 8 */
({ l, c: c2, h, alpha }) => {
	if (l === void 0) l = 0;
	if (c2 === void 0) c2 = 0;
	if (h === void 0) h = 0;
	let res = {
		mode: "lab65",
		l: (Math.exp((l * kE) / factor) - 1) / 39e-4,
	};
	let G = (Math.exp(0.0435 * c2 * kCH * kE) - 1) / 0.075;
	let e4 = G * Math.cos((h / 180) * Math.PI - θ);
	let f3 = G * Math.sin((h / 180) * Math.PI - θ);
	res.a = e4 * cosθ - (f3 / 0.83) * sinθ;
	res.b = e4 * sinθ + (f3 / 0.83) * cosθ;
	if (alpha !== void 0) res.alpha = alpha;
	return res;
};
/** @line 8 */
({ l: e, c: t, h: r, alpha: o }) => {
	(e === void 0 && (e = 0), t === void 0 && (t = 0), r === void 0 && (r = 0));
	let n = { mode: "lab65", l: (Math.exp((e * 1) / or) - 1) / 0.0039 },
		a = (Math.exp(0.0435 * t * 1 * 1) - 1) / 0.075,
		f = a * Math.cos((r / 180) * Math.PI - ve),
		i = a * Math.sin((r / 180) * Math.PI - ve);
	return (
		(n.a = f * Ne - (i / 0.83) * Ie),
		(n.b = f * Ie + (i / 0.83) * Ne),
		o !== void 0 && (n.alpha = o),
		n
	);
};
/** @line 8 */
({ l: e, c: a, h: t, alpha: r }) => {
	(void 0 === e && (e = 0), void 0 === a && (a = 0), void 0 === t && (t = 0));
	let o = { mode: "lab65", l: (Math.exp(e / e3) - 1) / 0.0039 },
		l = (Math.exp(0.0435 * a * 1) - 1) / 0.075,
		i = l * Math.cos((t / 180) * Math.PI - e1),
		n = l * Math.sin((t / 180) * Math.PI - e1);
	return (
		(o.a = i * e2 - (n / 0.83) * e5),
		(o.b = i * e5 + (n / 0.83) * e2),
		void 0 !== r && (o.alpha = r),
		o
	);
};
/**
 * @package culori
 * @version 4.0.2
 * @source https://unpkg.com/culori@4.0.2/src/dlch/convertLab65ToDlch.js
 * @license MIT
 */
/** @line 9 */
({ l, a, b, alpha }) => {
	if (l === void 0) l = 0;
	if (a === void 0) a = 0;
	if (b === void 0) b = 0;
	let e4 = a * cosθ + b * sinθ;
	let f3 = 0.83 * (b * cosθ - a * sinθ);
	let G = Math.sqrt(e4 * e4 + f3 * f3);
	let res = {
		mode: "dlch",
		l: (factor / kE) * Math.log(1 + 39e-4 * l),
		c: Math.log(1 + 0.075 * G) / (0.0435 * kCH * kE),
	};
	if (res.c) {
		res.h = normalizeHue_default(((Math.atan2(f3, e4) + θ) / Math.PI) * 180);
	}
	if (alpha !== void 0) res.alpha = alpha;
	return res;
};
/** @line 9 */
({ l: e, a: t, b: r, alpha: o }) => {
	(e === void 0 && (e = 0), t === void 0 && (t = 0), r === void 0 && (r = 0));
	let n = t * Ne + r * Ie,
		a = 0.83 * (r * Ne - t * Ie),
		f = Math.sqrt(n * n + a * a),
		i = {
			mode: "dlch",
			l: (or / 1) * Math.log(1 + 0.0039 * e),
			c: Math.log(1 + 0.075 * f) / (0.0435 * 1 * 1),
		};
	return (
		i.c && (i.h = k(((Math.atan2(a, n) + ve) / Math.PI) * 180)), o !== void 0 && (i.alpha = o), i
	);
};
/**
 * @package culori
 * @version 4.0.2
 * @source https://unpkg.com/culori@4.0.2/src/easing/midpoint.js
 * @license MIT
 */
/** @line 2 */
(H = 0.5) =>
	(t) =>
		H <= 0 ? 1 : H >= 1 ? 0 : Math.pow(t, Math.log(0.5) / Math.log(H));
/**
 * @package culori
 * @version 4.0.2
 * @source https://unpkg.com/culori@4.0.2/src/filter.js
 * @license MIT
 */
/** @line 11 */
(amount) => {
	let a = 1 - clamp2(amount);
	return [
		0.393 + 0.607 * a,
		0.769 - 0.769 * a,
		0.189 - 0.189 * a,
		0,
		0.349 - 0.349 * a,
		0.686 + 0.314 * a,
		0.168 - 0.168 * a,
		0,
		0.272 - 0.272 * a,
		0.534 - 0.534 * a,
		0.131 + 0.869 * a,
		0,
		0,
		0,
		0,
		1,
	];
};
/** @line 33 */
(sat) => {
	let s = minzero(sat);
	return [
		0.213 + 0.787 * s,
		0.715 - 0.715 * s,
		0.072 - 0.072 * s,
		0,
		0.213 - 0.213 * s,
		0.715 + 0.285 * s,
		0.072 - 0.072 * s,
		0,
		0.213 - 0.213 * s,
		0.715 - 0.715 * s,
		0.072 + 0.928 * s,
		0,
		0,
		0,
		0,
		1,
	];
};
/** @line 55 */
(amount) => {
	let a = 1 - clamp2(amount);
	return [
		0.2126 + 0.7874 * a,
		0.7152 - 0.7152 * a,
		0.0722 - 0.0722 * a,
		0,
		0.2126 - 0.2126 * a,
		0.7152 + 0.2848 * a,
		0.0722 - 0.0722 * a,
		0,
		0.2126 - 0.2126 * a,
		0.7152 - 0.7152 * a,
		0.0722 + 0.9278 * a,
		0,
		0,
		0,
		0,
		1,
	];
};
/** @line 77 */
(degrees) => {
	let rad = (Math.PI * degrees) / 180;
	let c2 = Math.cos(rad);
	let s = Math.sin(rad);
	return [
		0.213 + c2 * 0.787 - s * 0.213,
		0.715 - c2 * 0.715 - s * 0.715,
		0.072 - c2 * 0.072 + s * 0.928,
		0,
		0.213 - c2 * 0.213 + s * 0.143,
		0.715 + c2 * 0.285 + s * 0.14,
		0.072 - c2 * 0.072 - s * 0.283,
		0,
		0.213 - c2 * 0.213 - s * 0.787,
		0.715 - c2 * 0.715 + s * 0.715,
		0.072 + c2 * 0.928 + s * 0.072,
		0,
		0,
		0,
		0,
		1,
	];
};
/** @line 77 */
(e) => {
	let t = (Math.PI * e) / 180,
		r = Math.cos(t),
		o = Math.sin(t);
	return [
		0.213 + r * 0.787 - o * 0.213,
		0.715 - r * 0.715 - o * 0.715,
		0.072 - r * 0.072 + o * 0.928,
		0,
		0.213 - r * 0.213 + o * 0.143,
		0.715 + r * 0.285 + o * 0.14,
		0.072 - r * 0.072 - o * 0.283,
		0,
		0.213 - r * 0.213 - o * 0.787,
		0.715 - r * 0.715 + o * 0.715,
		0.072 + r * 0.928 + o * 0.072,
		0,
		0,
		0,
		0,
		1,
	];
};
/** @line 101 */
(values, mode, preserve_mode = false) => {
	let conv = converter_default(mode);
	let channels = getMode(mode).channels;
	return (color) => {
		let c2 = conv(color);
		if (!c2) {
			return void 0;
		}
		let res = { mode };
		let ch;
		let count = channels.length;
		for (let i = 0; i < values.length; i++) {
			ch = channels[Math.floor(i / count)];
			if (c2[ch] === void 0) {
				continue;
			}
			res[ch] = (res[ch] || 0) + values[i] * (c2[channels[i % count]] || 0);
		}
		if (!preserve_mode) {
			return res;
		}
		let prep = prepare_default(color);
		return prep && res.mode !== prep.mode ? converter_default(prep.mode)(res) : res;
	};
};
/** @line 101 */
(e, t, r = !1) => {
	let o = v(t),
		n = R(t).channels;
	return (a) => {
		let f = o(a);
		if (!f) return;
		let i = { mode: t },
			l,
			m = n.length;
		for (let s = 0; s < e.length; s++)
			((l = n[Math.floor(s / m)]),
				f[l] !== void 0 && (i[l] = (i[l] || 0) + e[s] * (f[n[s % m]] || 0)));
		if (!r) return i;
		let u = P(a);
		return u && i.mode !== u.mode ? v(u.mode)(i) : i;
	};
};
/** @line 101 */
(e, a, t = !1) => {
	let r = z(a),
		o = q(a).channels;
	return (l) => {
		let i,
			n = r(l);
		if (!n) return;
		let h = { mode: a },
			d = o.length;
		for (let a = 0; a < e.length; a++)
			void 0 !== n[(i = o[Math.floor(a / d)])] && (h[i] = (h[i] || 0) + e[a] * (n[o[a % d]] || 0));
		if (!t) return h;
		let u = x(l);
		return u && h.mode !== u.mode ? z(u.mode)(h) : h;
	};
};
/** @line 104 */
(color) => {
	let c2 = conv(color);
	if (!c2) {
		return void 0;
	}
	let res = { mode };
	let ch;
	let count = channels.length;
	for (let i = 0; i < values.length; i++) {
		ch = channels[Math.floor(i / count)];
		if (c2[ch] === void 0) {
			continue;
		}
		res[ch] = (res[ch] || 0) + values[i] * (c2[channels[i % count]] || 0);
	}
	if (!preserve_mode) {
		return res;
	}
	let prep = prepare_default(color);
	return prep && res.mode !== prep.mode ? converter_default(prep.mode)(res) : res;
};
/** @line 104 */
(a) => {
	let f = o(a);
	if (!f) return;
	let i = { mode: t },
		l,
		m = n.length;
	for (let s = 0; s < e.length; s++)
		((l = n[Math.floor(s / m)]),
			f[l] !== void 0 && (i[l] = (i[l] || 0) + e[s] * (f[n[s % m]] || 0)));
	if (!r) return i;
	let u = P(a);
	return u && i.mode !== u.mode ? v(u.mode)(i) : i;
};
/** @line 104 */
(l) => {
	let i,
		n = r(l);
	if (!n) return;
	let h = { mode: a },
		d = o.length;
	for (let a = 0; a < e.length; a++)
		void 0 !== n[(i = o[Math.floor(a / d)])] && (h[i] = (h[i] || 0) + e[a] * (n[o[a % d]] || 0));
	if (!t) return h;
	let u = x(l);
	return u && h.mode !== u.mode ? z(u.mode)(h) : h;
};
/** @line 143 */
(amt = 1, mode = "rgb") => {
	let a = clamp2(amt);
	return mapper((v, ch) => (ch === "alpha" ? v : lerp2(a, 1 - a, v)), mode, true);
};
/** @line 143 */
(e = 1, t = "rgb") => {
	let r = Bo(e);
	return ce((o, n) => (n === "alpha" ? o : oi(r, 1 - r, o)), t, !0);
};
/** @line 143 */
(e = 1, a = "rgb") => {
	let t = rE(e);
	return t8(
		(e, a) => {
			let r;
			return "alpha" === a
				? e
				: ((r = 1 - t), void 0 === t || void 0 === r ? void 0 : t + e * (r - t));
		},
		a,
		!0,
	);
};
/**
 * @package culori
 * @version 4.0.2
 * @source https://unpkg.com/culori@4.0.2/src/fixup/alpha.js
 * @license MIT
 */
/** @line 1 */
(arr) => {
	let some_defined = false;
	let res = arr.map((v) => {
		if (v !== void 0) {
			some_defined = true;
			return v;
		}
		return 1;
	});
	return some_defined ? res : arr;
};
/** @line 1 */
(e) => {
	let t = !1,
		r = e.map((o) => (o !== void 0 ? ((t = !0), o) : 1));
	return t ? r : e;
};
/** @line 1 */
(e) => {
	let a = !1,
		t = e.map((e) => (void 0 !== e ? ((a = !0), e) : 1));
	return a ? t : e;
};
/**
 * @package culori
 * @version 4.0.2
 * @source https://unpkg.com/culori@4.0.2/src/fixup/hue.js
 * @license MIT
 */
/** @line 3 */
(hues, fn5) => {
	return hues
		.map((hue3, idx, arr) => {
			if (hue3 === void 0) {
				return hue3;
			}
			let normalized = normalizeHue_default(hue3);
			if (idx === 0 || hues[idx - 1] === void 0) {
				return normalized;
			}
			return fn5(normalized - normalizeHue_default(arr[idx - 1]));
		})
		.reduce((acc, curr) => {
			if (!acc.length || curr === void 0 || acc[acc.length - 1] === void 0) {
				acc.push(curr);
				return acc;
			}
			acc.push(curr + acc[acc.length - 1]);
			return acc;
		}, []);
};
/** @line 3 */
(e, t) =>
	e
		.map((r, o, n) => {
			if (r === void 0) return r;
			let a = k(r);
			return o === 0 || e[o - 1] === void 0 ? a : t(a - k(n[o - 1]));
		})
		.reduce(
			(r, o) =>
				!r.length || o === void 0 || r[r.length - 1] === void 0
					? (r.push(o), r)
					: (r.push(o + r[r.length - 1]), r),
			[],
		);
/** @line 3 */
(e, a) =>
	e
		.map((t, r, o) => {
			if (void 0 === t) return t;
			let l = ec(t);
			return 0 === r || void 0 === e[r - 1] ? l : a(l - ec(o[r - 1]));
		})
		.reduce(
			(e, a) => (
				e.length && void 0 !== a && void 0 !== e[e.length - 1]
					? e.push(a + e[e.length - 1])
					: e.push(a),
				e
			),
			[],
		);
/** @line 5 */
(hue3, idx, arr) => {
	if (hue3 === void 0) {
		return hue3;
	}
	let normalized = normalizeHue_default(hue3);
	if (idx === 0 || hues[idx - 1] === void 0) {
		return normalized;
	}
	return fn5(normalized - normalizeHue_default(arr[idx - 1]));
};
/** @line 5 */
(r, o, n) => {
	if (r === void 0) return r;
	let a = k(r);
	return o === 0 || e[o - 1] === void 0 ? a : t(a - k(n[o - 1]));
};
/** @line 5 */
(t, r, o) => {
	if (void 0 === t) return t;
	let l = ec(t);
	return 0 === r || void 0 === e[r - 1] ? l : a(l - ec(o[r - 1]));
};
/** @line 15 */
(acc, curr) => {
	if (!acc.length || curr === void 0 || acc[acc.length - 1] === void 0) {
		acc.push(curr);
		return acc;
	}
	acc.push(curr + acc[acc.length - 1]);
	return acc;
};
/** @line 15 */
(r, o) =>
	!r.length || o === void 0 || r[r.length - 1] === void 0
		? (r.push(o), r)
		: (r.push(o + r[r.length - 1]), r);
/** @line 15 */
(e, a) => (
	e.length && void 0 !== a && void 0 !== e[e.length - 1] ? e.push(a + e[e.length - 1]) : e.push(a),
	e
);
/** @line 31 */
(arr) => hue2(arr, (d) => (Math.abs(d) >= 180 || d === 0 ? d : d - 360 * Math.sign(d)));
/** @line 31 */
(e) => eg(e, (e) => (Math.abs(e) >= 180 || 0 === e ? e : e - 360 * Math.sign(e)));
/**
 * @package culori
 * @version 4.0.2
 * @source https://unpkg.com/culori@4.0.2/src/formatter.js
 * @license MIT
 */
/** @line 14 */
(color) => {
	if (color === void 0) {
		return void 0;
	}
	let r2 = fixup(color.r);
	let g = fixup(color.g);
	let b = fixup(color.b);
	return "#" + ((1 << 24) | (r2 << 16) | (g << 8) | b).toString(16).slice(1);
};
/** @line 14 */
(e) => {
	if (e === void 0) return;
	let t = Xe(e.r),
		r = Xe(e.g),
		o = Xe(e.b);
	return "#" + ((1 << 24) | (t << 16) | (r << 8) | o).toString(16).slice(1);
};
/** @line 14 */
(e) => {
	if (void 0 !== e)
		return "#" + (0x1000000 | (tB(e.r) << 16) | (tB(e.g) << 8) | tB(e.b)).toString(16).slice(1);
};
/** @line 26 */
(color) => {
	if (color === void 0) {
		return void 0;
	}
	let a = fixup(color.alpha !== void 0 ? color.alpha : 1);
	return serializeHex(color) + ((1 << 8) | a).toString(16).slice(1);
};
/** @line 26 */
(e) => {
	if (e === void 0) return;
	let t = Xe(e.alpha !== void 0 ? e.alpha : 1);
	return Tr(e) + (256 | t).toString(16).slice(1);
};
/** @line 26 */
(e) => {
	if (void 0 === e) return;
	let a = tB(void 0 !== e.alpha ? e.alpha : 1);
	return tQ(e) + (256 | a).toString(16).slice(1);
};
/** @line 35 */
(color) => {
	if (color === void 0) {
		return void 0;
	}
	let r2 = fixup(color.r);
	let g = fixup(color.g);
	let b = fixup(color.b);
	if (color.alpha === void 0 || color.alpha === 1) {
		return `rgb(${r2}, ${g}, ${b})`;
	} else {
		return `rgba(${r2}, ${g}, ${b}, ${twoDecimals(clamp(color.alpha))})`;
	}
};
/** @line 35 */
(e) => {
	if (e === void 0) return;
	let t = Xe(e.r),
		r = Xe(e.g),
		o = Xe(e.b);
	return e.alpha === void 0 || e.alpha === 1
		? `rgb(${t}, ${r}, ${o})`
		: `rgba(${t}, ${r}, ${o}, ${Xt(St(e.alpha))})`;
};
/** @line 35 */
(e) => {
	if (void 0 === e) return;
	let a = tB(e.r),
		t = tB(e.g),
		r = tB(e.b);
	return void 0 === e.alpha || 1 === e.alpha
		? `rgb(${a}, ${t}, ${r})`
		: `rgba(${a}, ${t}, ${r}, ${tG(tF(e.alpha))})`;
};
/** @line 53 */
(color) => {
	if (color === void 0) {
		return void 0;
	}
	const h = twoDecimals(color.h || 0);
	const s = twoDecimals(clamp(color.s) * 100) + "%";
	const l = twoDecimals(clamp(color.l) * 100) + "%";
	if (color.alpha === void 0 || color.alpha === 1) {
		return `hsl(${h}, ${s}, ${l})`;
	} else {
		return `hsla(${h}, ${s}, ${l}, ${twoDecimals(clamp(color.alpha))})`;
	}
};
/** @line 53 */
(e) => {
	if (e === void 0) return;
	let t = Xt(e.h || 0),
		r = Xt(St(e.s) * 100) + "%",
		o = Xt(St(e.l) * 100) + "%";
	return e.alpha === void 0 || e.alpha === 1
		? `hsl(${t}, ${r}, ${o})`
		: `hsla(${t}, ${r}, ${o}, ${Xt(St(e.alpha))})`;
};
/** @line 53 */
(e) => {
	if (void 0 === e) return;
	let a = tG(e.h || 0),
		t = tG(100 * tF(e.s)) + "%",
		r = tG(100 * tF(e.l)) + "%";
	return void 0 === e.alpha || 1 === e.alpha
		? `hsl(${a}, ${t}, ${r})`
		: `hsla(${a}, ${t}, ${r}, ${tG(tF(e.alpha))})`;
};
/** @line 71 */
(c2) => {
	const color = prepare_default(c2);
	if (!color) {
		return void 0;
	}
	const def = getMode(color.mode);
	if (!def.serialize || typeof def.serialize === "string") {
		let res = `color(${def.serialize || `--${color.mode}`} `;
		def.channels.forEach((ch, i) => {
			if (ch !== "alpha") {
				res += (i ? " " : "") + (color[ch] !== void 0 ? color[ch] : "none");
			}
		});
		if (color.alpha !== void 0 && color.alpha < 1) {
			res += ` / ${color.alpha}`;
		}
		return res + ")";
	}
	if (typeof def.serialize === "function") {
		return def.serialize(color);
	}
	return void 0;
};
/** @line 71 */
(e) => {
	let t = P(e);
	if (!t) return;
	let r = R(t.mode);
	if (!r.serialize || typeof r.serialize == "string") {
		let o = `color(${r.serialize || `--${t.mode}`} `;
		return (
			r.channels.forEach((n, a) => {
				n !== "alpha" && (o += (a ? " " : "") + (t[n] !== void 0 ? t[n] : "none"));
			}),
			t.alpha !== void 0 && t.alpha < 1 && (o += ` / ${t.alpha}`),
			o + ")"
		);
	}
	if (typeof r.serialize == "function") return r.serialize(t);
};
/** @line 71 */
(e) => {
	let a = x(e);
	if (!a) return;
	let t = q(a.mode);
	if (!t.serialize || "string" == typeof t.serialize) {
		let e = `color(${t.serialize || `--${a.mode}`} `;
		return (
			t.channels.forEach((t, r) => {
				"alpha" !== t && (e += (r ? " " : "") + (void 0 !== a[t] ? a[t] : "none"));
			}),
			void 0 !== a.alpha && a.alpha < 1 && (e += ` / ${a.alpha}`),
			e + ")"
		);
	}
	if ("function" == typeof t.serialize) return t.serialize(a);
};
/** @line 79 */
(ch, i) => {
	if (ch !== "alpha") {
		res += (i ? " " : "") + (color[ch] !== void 0 ? color[ch] : "none");
	}
};
/** @line 79 */
(n, a) => {
	n !== "alpha" && (o += (a ? " " : "") + (t[n] !== void 0 ? t[n] : "none"));
};
/** @line 79 */
(t, r) => {
	"alpha" !== t && (e += (r ? " " : "") + (void 0 !== a[t] ? a[t] : "none"));
};
/**
 * @package culori
 * @version 4.0.2
 * @source https://unpkg.com/culori@4.0.2/src/hdr/transfer.js
 * @license MIT
 */
/** @line 19 */
(function transferPqDecode(v) {
	if (v < 0) return 0;
	const c2 = Math.pow(v, 1 / M2);
	return 1e4 * Math.pow(Math.max(0, c2 - C1) / (C2 - C3 * c2), 1 / M1);
});
/** @line 19 */
(function ag(e) {
	if (e < 0) return 0;
	let a = Math.pow(e, 1 / 78.84375);
	return (
		1e4 * Math.pow(Math.max(0, a - 0.8359375) / (18.8515625 - 18.6875 * a), 1 / 0.1593017578125)
	);
});
/** @line 26 */
(function aM(e) {
	if (e < 0) return 0;
	let a = Math.pow(e / 1e4, 0.1593017578125);
	return Math.pow((0.8359375 + 18.8515625 * a) / (1 + 18.6875 * a), 78.84375);
});
/**
 * @package culori
 * @version 4.0.2
 * @source https://unpkg.com/culori@4.0.2/src/hsi/convertHsiToRgb.js
 * @license MIT
 */
/** @line 5 */
(function lt({ h: e, s: t, i: r, alpha: o }) {
	((e = k(e !== void 0 ? e : 0)), t === void 0 && (t = 0), r === void 0 && (r = 0));
	let n = Math.abs(((e / 60) % 2) - 1),
		a;
	switch (Math.floor(e / 60)) {
		case 0:
			a = {
				r: r * (1 + t * (3 / (2 - n) - 1)),
				g: r * (1 + t * ((3 * (1 - n)) / (2 - n) - 1)),
				b: r * (1 - t),
			};
			break;
		case 1:
			a = {
				r: r * (1 + t * ((3 * (1 - n)) / (2 - n) - 1)),
				g: r * (1 + t * (3 / (2 - n) - 1)),
				b: r * (1 - t),
			};
			break;
		case 2:
			a = {
				r: r * (1 - t),
				g: r * (1 + t * (3 / (2 - n) - 1)),
				b: r * (1 + t * ((3 * (1 - n)) / (2 - n) - 1)),
			};
			break;
		case 3:
			a = {
				r: r * (1 - t),
				g: r * (1 + t * ((3 * (1 - n)) / (2 - n) - 1)),
				b: r * (1 + t * (3 / (2 - n) - 1)),
			};
			break;
		case 4:
			a = {
				r: r * (1 + t * ((3 * (1 - n)) / (2 - n) - 1)),
				g: r * (1 - t),
				b: r * (1 + t * (3 / (2 - n) - 1)),
			};
			break;
		case 5:
			a = {
				r: r * (1 + t * (3 / (2 - n) - 1)),
				g: r * (1 - t),
				b: r * (1 + t * ((3 * (1 - n)) / (2 - n) - 1)),
			};
			break;
		default:
			a = { r: r * (1 - t), g: r * (1 - t), b: r * (1 - t) };
	}
	return ((a.mode = "rgb"), o !== void 0 && (a.alpha = o), a);
});
/** @line 5 */
(function aa({ h: e, s: a, i: t, alpha: r }) {
	let o;
	((e = ec(void 0 !== e ? e : 0)), void 0 === a && (a = 0), void 0 === t && (t = 0));
	let l = Math.abs(((e / 60) % 2) - 1);
	switch (Math.floor(e / 60)) {
		case 0:
			o = {
				r: t * (1 + a * (3 / (2 - l) - 1)),
				g: t * (1 + a * ((3 * (1 - l)) / (2 - l) - 1)),
				b: t * (1 - a),
			};
			break;
		case 1:
			o = {
				r: t * (1 + a * ((3 * (1 - l)) / (2 - l) - 1)),
				g: t * (1 + a * (3 / (2 - l) - 1)),
				b: t * (1 - a),
			};
			break;
		case 2:
			o = {
				r: t * (1 - a),
				g: t * (1 + a * (3 / (2 - l) - 1)),
				b: t * (1 + a * ((3 * (1 - l)) / (2 - l) - 1)),
			};
			break;
		case 3:
			o = {
				r: t * (1 - a),
				g: t * (1 + a * ((3 * (1 - l)) / (2 - l) - 1)),
				b: t * (1 + a * (3 / (2 - l) - 1)),
			};
			break;
		case 4:
			o = {
				r: t * (1 + a * ((3 * (1 - l)) / (2 - l) - 1)),
				g: t * (1 - a),
				b: t * (1 + a * (3 / (2 - l) - 1)),
			};
			break;
		case 5:
			o = {
				r: t * (1 + a * (3 / (2 - l) - 1)),
				g: t * (1 - a),
				b: t * (1 + a * ((3 * (1 - l)) / (2 - l) - 1)),
			};
			break;
		default:
			o = { r: t * (1 - a), g: t * (1 - a), b: t * (1 - a) };
	}
	return ((o.mode = "rgb"), void 0 !== r && (o.alpha = r), o);
});
/**
 * @package culori
 * @version 4.0.2
 * @source https://unpkg.com/culori@4.0.2/src/hsi/convertRgbToHsi.js
 * @license MIT
 */
/** @line 3 */
(function pt({ r: e, g: t, b: r, alpha: o }) {
	(e === void 0 && (e = 0), t === void 0 && (t = 0), r === void 0 && (r = 0));
	let n = Math.max(e, t, r),
		a = Math.min(e, t, r),
		f = { mode: "hsi", s: e + t + r === 0 ? 0 : 1 - (3 * a) / (e + t + r), i: (e + t + r) / 3 };
	return (
		n - a !== 0 &&
			(f.h =
				(n === e
					? (t - r) / (n - a) + (t < r) * 6
					: n === t
						? (r - e) / (n - a) + 2
						: (e - t) / (n - a) + 4) * 60),
		o !== void 0 && (f.alpha = o),
		f
	);
});
/** @line 3 */
(function at({ r: e, g: a, b: t, alpha: r }) {
	(void 0 === e && (e = 0), void 0 === a && (a = 0), void 0 === t && (t = 0));
	let o = Math.max(e, a, t),
		l = Math.min(e, a, t),
		i = { mode: "hsi", s: e + a + t === 0 ? 0 : 1 - (3 * l) / (e + a + t), i: (e + a + t) / 3 };
	return (
		o - l != 0 &&
			(i.h =
				(o === e
					? (a - t) / (o - l) + (a < t) * 6
					: o === a
						? (t - e) / (o - l) + 2
						: (e - a) / (o - l) + 4) * 60),
		void 0 !== r && (i.alpha = r),
		i
	);
});
/**
 * @package culori
 * @version 4.0.2
 * @source https://unpkg.com/culori@4.0.2/src/hsl/convertHslToRgb.js
 * @license MIT
 */
/** @line 4 */
(function dt({ h: e, s: t, l: r, alpha: o }) {
	((e = k(e !== void 0 ? e : 0)), t === void 0 && (t = 0), r === void 0 && (r = 0));
	let n = r + t * (r < 0.5 ? r : 1 - r),
		a = n - (n - r) * 2 * Math.abs(((e / 60) % 2) - 1),
		f;
	switch (Math.floor(e / 60)) {
		case 0:
			f = { r: n, g: a, b: 2 * r - n };
			break;
		case 1:
			f = { r: a, g: n, b: 2 * r - n };
			break;
		case 2:
			f = { r: 2 * r - n, g: n, b: a };
			break;
		case 3:
			f = { r: 2 * r - n, g: a, b: n };
			break;
		case 4:
			f = { r: a, g: 2 * r - n, b: n };
			break;
		case 5:
			f = { r: n, g: 2 * r - n, b: a };
			break;
		default:
			f = { r: 2 * r - n, g: 2 * r - n, b: 2 * r - n };
	}
	return ((f.mode = "rgb"), o !== void 0 && (f.alpha = o), f);
});
/** @line 4 */
(function ao({ h: e, s: a, l: t, alpha: r }) {
	let o;
	((e = ec(void 0 !== e ? e : 0)), void 0 === a && (a = 0), void 0 === t && (t = 0));
	let l = t + a * (t < 0.5 ? t : 1 - t),
		i = l - (l - t) * 2 * Math.abs(((e / 60) % 2) - 1);
	switch (Math.floor(e / 60)) {
		case 0:
			o = { r: l, g: i, b: 2 * t - l };
			break;
		case 1:
			o = { r: i, g: l, b: 2 * t - l };
			break;
		case 2:
			o = { r: 2 * t - l, g: l, b: i };
			break;
		case 3:
			o = { r: 2 * t - l, g: i, b: l };
			break;
		case 4:
			o = { r: i, g: 2 * t - l, b: l };
			break;
		case 5:
			o = { r: l, g: 2 * t - l, b: i };
			break;
		default:
			o = { r: 2 * t - l, g: 2 * t - l, b: 2 * t - l };
	}
	return ((o.mode = "rgb"), void 0 !== r && (o.alpha = r), o);
});
/**
 * @package culori
 * @version 4.0.2
 * @source https://unpkg.com/culori@4.0.2/src/hsl/convertRgbToHsl.js
 * @license MIT
 */
/** @line 3 */
(function ut({ r: e, g: t, b: r, alpha: o }) {
	(e === void 0 && (e = 0), t === void 0 && (t = 0), r === void 0 && (r = 0));
	let n = Math.max(e, t, r),
		a = Math.min(e, t, r),
		f = { mode: "hsl", s: n === a ? 0 : (n - a) / (1 - Math.abs(n + a - 1)), l: 0.5 * (n + a) };
	return (
		n - a !== 0 &&
			(f.h =
				(n === e
					? (t - r) / (n - a) + (t < r) * 6
					: n === t
						? (r - e) / (n - a) + 2
						: (e - t) / (n - a) + 4) * 60),
		o !== void 0 && (f.alpha = o),
		f
	);
});
/** @line 3 */
(function al({ r: e, g: a, b: t, alpha: r }) {
	(void 0 === e && (e = 0), void 0 === a && (a = 0), void 0 === t && (t = 0));
	let o = Math.max(e, a, t),
		l = Math.min(e, a, t),
		i = { mode: "hsl", s: o === l ? 0 : (o - l) / (1 - Math.abs(o + l - 1)), l: 0.5 * (o + l) };
	return (
		o - l != 0 &&
			(i.h =
				(o === e
					? (a - t) / (o - l) + (a < t) * 6
					: o === a
						? (t - e) / (o - l) + 2
						: (e - a) / (o - l) + 4) * 60),
		void 0 !== r && (i.alpha = r),
		i
	);
});
/**
 * @package culori
 * @version 4.0.2
 * @source https://unpkg.com/culori@4.0.2/src/hsl/definition.js
 * @license MIT
 */
/** @line 31 */
(c2) =>
	`hsl(${c2.h !== void 0 ? c2.h : "none"} ${c2.s !== void 0 ? c2.s * 100 + "%" : "none"} ${c2.l !== void 0 ? c2.l * 100 + "%" : "none"}${c2.alpha < 1 ? ` / ${c2.alpha}` : ""})`;
/** @line 31 */
(e) =>
	`hsl(${void 0 !== e.h ? e.h : "none"} ${void 0 !== e.s ? 100 * e.s + "%" : "none"} ${void 0 !== e.l ? 100 * e.l + "%" : "none"}${e.alpha < 1 ? ` / ${e.alpha}` : ""})`;
/**
 * @package culori
 * @version 4.0.2
 * @source https://unpkg.com/culori@4.0.2/src/hsl/parseHsl.js
 * @license MIT
 */
/** @line 3 */
(function parseHsl(color, parsed) {
	if (!parsed || (parsed[0] !== "hsl" && parsed[0] !== "hsla")) {
		return void 0;
	}
	const res = { mode: "hsl" };
	const [, h, s, l, alpha] = parsed;
	if (h.type !== Tok.None) {
		if (h.type === Tok.Percentage) {
			return void 0;
		}
		res.h = h.value;
	}
	if (s.type !== Tok.None) {
		if (s.type === Tok.Hue) {
			return void 0;
		}
		res.s = s.value / 100;
	}
	if (l.type !== Tok.None) {
		if (l.type === Tok.Hue) {
			return void 0;
		}
		res.l = l.value / 100;
	}
	if (alpha.type !== Tok.None) {
		res.alpha = Math.min(
			1,
			Math.max(0, alpha.type === Tok.Number ? alpha.value : alpha.value / 100),
		);
	}
	return res;
});
/** @line 3 */
(function ba(e, t) {
	if (!t || (t[0] !== "hsl" && t[0] !== "hsla")) return;
	let r = { mode: "hsl" },
		[, o, n, a, f] = t;
	if (o.type !== d.None) {
		if (o.type === d.Percentage) return;
		r.h = o.value;
	}
	if (n.type !== d.None) {
		if (n.type === d.Hue) return;
		r.s = n.value / 100;
	}
	if (a.type !== d.None) {
		if (a.type === d.Hue) return;
		r.l = a.value / 100;
	}
	return (
		f.type !== d.None &&
			(r.alpha = Math.min(1, Math.max(0, f.type === d.Number ? f.value : f.value / 100))),
		r
	);
});
/**
 * @package culori
 * @version 4.0.2
 * @source https://unpkg.com/culori@4.0.2/src/hsl/parseHslLegacy.js
 * @license MIT
 */
/** @line 12 */
(color) => {
	let match = color.match(hsl_old);
	if (!match) return;
	let res = { mode: "hsl" };
	if (match[3] !== void 0) {
		res.h = +match[3];
	} else if (match[1] !== void 0 && match[2] !== void 0) {
		res.h = hue_default(match[1], match[2]);
	}
	if (match[4] !== void 0) {
		res.s = Math.min(Math.max(0, match[4] / 100), 1);
	}
	if (match[5] !== void 0) {
		res.l = Math.min(Math.max(0, match[5] / 100), 1);
	}
	if (match[6] !== void 0) {
		res.alpha = Math.max(0, Math.min(1, match[6] / 100));
	} else if (match[7] !== void 0) {
		res.alpha = Math.max(0, Math.min(1, +match[7]));
	}
	return res;
};
/** @line 12 */
(e) => {
	let t = e.match(ca);
	if (!t) return;
	let r = { mode: "hsl" };
	return (
		t[3] !== void 0 ? (r.h = +t[3]) : t[1] !== void 0 && t[2] !== void 0 && (r.h = Tn(t[1], t[2])),
		t[4] !== void 0 && (r.s = Math.min(Math.max(0, t[4] / 100), 1)),
		t[5] !== void 0 && (r.l = Math.min(Math.max(0, t[5] / 100), 1)),
		t[6] !== void 0
			? (r.alpha = Math.max(0, Math.min(1, t[6] / 100)))
			: t[7] !== void 0 && (r.alpha = Math.max(0, Math.min(1, +t[7]))),
		r
	);
};
/**
 * @package culori
 * @version 4.0.2
 * @source https://unpkg.com/culori@4.0.2/src/hsv/convertHsvToRgb.js
 * @license MIT
 */
/** @line 5 */
(function ze({ h: e, s: t, v: r, alpha: o }) {
	((e = k(e !== void 0 ? e : 0)), t === void 0 && (t = 0), r === void 0 && (r = 0));
	let n = Math.abs(((e / 60) % 2) - 1),
		a;
	switch (Math.floor(e / 60)) {
		case 0:
			a = { r, g: r * (1 - t * n), b: r * (1 - t) };
			break;
		case 1:
			a = { r: r * (1 - t * n), g: r, b: r * (1 - t) };
			break;
		case 2:
			a = { r: r * (1 - t), g: r, b: r * (1 - t * n) };
			break;
		case 3:
			a = { r: r * (1 - t), g: r * (1 - t * n), b: r };
			break;
		case 4:
			a = { r: r * (1 - t * n), g: r * (1 - t), b: r };
			break;
		case 5:
			a = { r, g: r * (1 - t), b: r * (1 - t * n) };
			break;
		default:
			a = { r: r * (1 - t), g: r * (1 - t), b: r * (1 - t) };
	}
	return ((a.mode = "rgb"), o !== void 0 && (a.alpha = o), a);
});
/** @line 5 */
(function au({ h: e, s: a, v: t, alpha: r }) {
	let o;
	((e = ec(void 0 !== e ? e : 0)), void 0 === a && (a = 0), void 0 === t && (t = 0));
	let l = Math.abs(((e / 60) % 2) - 1);
	switch (Math.floor(e / 60)) {
		case 0:
			o = { r: t, g: t * (1 - a * l), b: t * (1 - a) };
			break;
		case 1:
			o = { r: t * (1 - a * l), g: t, b: t * (1 - a) };
			break;
		case 2:
			o = { r: t * (1 - a), g: t, b: t * (1 - a * l) };
			break;
		case 3:
			o = { r: t * (1 - a), g: t * (1 - a * l), b: t };
			break;
		case 4:
			o = { r: t * (1 - a * l), g: t * (1 - a), b: t };
			break;
		case 5:
			o = { r: t, g: t * (1 - a), b: t * (1 - a * l) };
			break;
		default:
			o = { r: t * (1 - a), g: t * (1 - a), b: t * (1 - a) };
	}
	return ((o.mode = "rgb"), void 0 !== r && (o.alpha = r), o);
});
/**
 * @package culori
 * @version 4.0.2
 * @source https://unpkg.com/culori@4.0.2/src/hsv/convertRgbToHsv.js
 * @license MIT
 */
/** @line 3 */
(function ke({ r: e, g: t, b: r, alpha: o }) {
	(e === void 0 && (e = 0), t === void 0 && (t = 0), r === void 0 && (r = 0));
	let n = Math.max(e, t, r),
		a = Math.min(e, t, r),
		f = { mode: "hsv", s: n === 0 ? 0 : 1 - a / n, v: n };
	return (
		n - a !== 0 &&
			(f.h =
				(n === e
					? (t - r) / (n - a) + (t < r) * 6
					: n === t
						? (r - e) / (n - a) + 2
						: (e - t) / (n - a) + 4) * 60),
		o !== void 0 && (f.alpha = o),
		f
	);
});
/** @line 3 */
(function ap({ r: e, g: a, b: t, alpha: r }) {
	(void 0 === e && (e = 0), void 0 === a && (a = 0), void 0 === t && (t = 0));
	let o = Math.max(e, a, t),
		l = Math.min(e, a, t),
		i = { mode: "hsv", s: 0 === o ? 0 : 1 - l / o, v: o };
	return (
		o - l != 0 &&
			(i.h =
				(o === e
					? (a - t) / (o - l) + (a < t) * 6
					: o === a
						? (t - e) / (o - l) + 2
						: (e - a) / (o - l) + 4) * 60),
		void 0 !== r && (i.alpha = r),
		i
	);
});
/**
 * @package culori
 * @version 4.0.2
 * @source https://unpkg.com/culori@4.0.2/src/hwb/convertHwbToRgb.js
 * @license MIT
 */
/** @line 13 */
(function ct({ h: e, w: t, b: r, alpha: o }) {
	if ((t === void 0 && (t = 0), r === void 0 && (r = 0), t + r > 1)) {
		let n = t + r;
		((t /= n), (r /= n));
	}
	return ze({ h: e, s: r === 1 ? 1 : 1 - t / (1 - r), v: 1 - r, alpha: o });
});
/** @line 13 */
(function ab({ h: e, w: a, b: t, alpha: r }) {
	if ((void 0 === a && (a = 0), void 0 === t && (t = 0), a + t > 1)) {
		let e = a + t;
		((a /= e), (t /= e));
	}
	return au({ h: e, s: 1 === t ? 1 : 1 - a / (1 - t), v: 1 - t, alpha: r });
});
/**
 * @package culori
 * @version 4.0.2
 * @source https://unpkg.com/culori@4.0.2/src/hwb/convertRgbToHwb.js
 * @license MIT
 */
/** @line 13 */
(function ht(e) {
	let t = ke(e);
	if (t === void 0) return;
	let r = t.s !== void 0 ? t.s : 0,
		o = t.v !== void 0 ? t.v : 0,
		n = { mode: "hwb", w: (1 - r) * o, b: 1 - o };
	return (t.h !== void 0 && (n.h = t.h), t.alpha !== void 0 && (n.alpha = t.alpha), n);
});
/** @line 13 */
(function af(e) {
	let a = ap(e);
	if (void 0 === a) return;
	let t = void 0 !== a.s ? a.s : 0,
		r = void 0 !== a.v ? a.v : 0,
		o = { mode: "hwb", w: (1 - t) * r, b: 1 - r };
	return (void 0 !== a.h && (o.h = a.h), void 0 !== a.alpha && (o.alpha = a.alpha), o);
});
/**
 * @package culori
 * @version 4.0.2
 * @source https://unpkg.com/culori@4.0.2/src/hwb/definition.js
 * @license MIT
 */
/** @line 30 */
(c2) =>
	`hwb(${c2.h !== void 0 ? c2.h : "none"} ${c2.w !== void 0 ? c2.w * 100 + "%" : "none"} ${c2.b !== void 0 ? c2.b * 100 + "%" : "none"}${c2.alpha < 1 ? ` / ${c2.alpha}` : ""})`;
/** @line 30 */
(e) =>
	`hwb(${void 0 !== e.h ? e.h : "none"} ${void 0 !== e.w ? 100 * e.w + "%" : "none"} ${void 0 !== e.b ? 100 * e.b + "%" : "none"}${e.alpha < 1 ? ` / ${e.alpha}` : ""})`;
/**
 * @package culori
 * @version 4.0.2
 * @source https://unpkg.com/culori@4.0.2/src/hwb/parseHwb.js
 * @license MIT
 */
/** @line 3 */
(function ParseHwb(color, parsed) {
	if (!parsed || parsed[0] !== "hwb") {
		return void 0;
	}
	const res = { mode: "hwb" };
	const [, h, w, b, alpha] = parsed;
	if (h.type !== Tok.None) {
		if (h.type === Tok.Percentage) {
			return void 0;
		}
		res.h = h.value;
	}
	if (w.type !== Tok.None) {
		if (w.type === Tok.Hue) {
			return void 0;
		}
		res.w = w.value / 100;
	}
	if (b.type !== Tok.None) {
		if (b.type === Tok.Hue) {
			return void 0;
		}
		res.b = b.value / 100;
	}
	if (alpha.type !== Tok.None) {
		res.alpha = Math.min(
			1,
			Math.max(0, alpha.type === Tok.Number ? alpha.value : alpha.value / 100),
		);
	}
	return res;
});
/** @line 3 */
(function Ma(e, t) {
	if (!t || t[0] !== "hwb") return;
	let r = { mode: "hwb" },
		[, o, n, a, f] = t;
	if (o.type !== d.None) {
		if (o.type === d.Percentage) return;
		r.h = o.value;
	}
	if (n.type !== d.None) {
		if (n.type === d.Hue) return;
		r.w = n.value / 100;
	}
	if (a.type !== d.None) {
		if (a.type === d.Hue) return;
		r.b = a.value / 100;
	}
	return (
		f.type !== d.None &&
			(r.alpha = Math.min(1, Math.max(0, f.type === d.Number ? f.value : f.value / 100))),
		r
	);
});
/**
 * @package culori
 * @version 4.0.2
 * @source https://unpkg.com/culori@4.0.2/src/interpolate/interpolate.js
 * @license MIT
 */
/** @line 11 */
(colors, mode = "rgb", overrides, premap) => {
	let def = getMode(mode);
	let conv = converter_default(mode);
	let conv_colors = [];
	let positions = [];
	let fns = {};
	colors.forEach((val) => {
		if (Array.isArray(val)) {
			conv_colors.push(conv(val[0]));
			positions.push(val[1]);
		} else if (isnum(val) || isfn2(val)) {
			fns[positions.length] = val;
		} else {
			conv_colors.push(conv(val));
			positions.push(void 0);
		}
	});
	normalizePositions_default(positions);
	let fixed = def.channels.reduce((res, ch) => {
		let ffn;
		if (isobj(overrides) && isobj(overrides[ch]) && overrides[ch].fixup) {
			ffn = overrides[ch].fixup;
		} else if (isobj(def.interpolate[ch]) && def.interpolate[ch].fixup) {
			ffn = def.interpolate[ch].fixup;
		} else {
			ffn = (v) => v;
		}
		res[ch] = ffn(conv_colors.map((color) => color[ch]));
		return res;
	}, {});
	if (premap) {
		let ccolors = conv_colors.map((color, idx) => {
			return def.channels.reduce(
				(c2, ch) => {
					c2[ch] = fixed[ch][idx];
					return c2;
				},
				{ mode },
			);
		});
		fixed = def.channels.reduce((res, ch) => {
			res[ch] = ccolors.map((c2) => {
				let v = premap(c2[ch], ch, c2, mode);
				return isNaN(v) ? void 0 : v;
			});
			return res;
		}, {});
	}
	let interpolators = def.channels.reduce((res, ch) => {
		let ifn;
		if (isfn2(overrides)) {
			ifn = overrides;
		} else if (isobj(overrides) && isfn2(overrides[ch])) {
			ifn = overrides[ch];
		} else if (isobj(overrides) && isobj(overrides[ch]) && overrides[ch].use) {
			ifn = overrides[ch].use;
		} else if (isfn2(def.interpolate[ch])) {
			ifn = def.interpolate[ch];
		} else if (isobj(def.interpolate[ch])) {
			ifn = def.interpolate[ch].use;
		}
		res[ch] = ifn(fixed[ch]);
		return res;
	}, {});
	let n = conv_colors.length - 1;
	return (t) => {
		t = Math.min(Math.max(0, t), 1);
		if (t <= positions[0]) {
			return conv_colors[0];
		}
		if (t > positions[n]) {
			return conv_colors[n];
		}
		let idx = 0;
		while (positions[idx] < t) idx++;
		let start = positions[idx - 1];
		let delta = positions[idx] - start;
		let P = (t - start) / delta;
		let fn5 = fns[idx] || fns[0];
		if (fn5 !== void 0) {
			if (isnum(fn5)) {
				fn5 = midpoint_default((fn5 - start) / delta);
			}
			P = fn5(P);
		}
		let t0 = (idx - 1 + P) / n;
		return def.channels.reduce(
			(res, channel) => {
				let val = interpolators[channel](t0);
				if (val !== void 0) {
					res[channel] = val;
				}
				return res;
			},
			{ mode },
		);
	};
};
/** @line 11 */
(e, t = "rgb", r, o) => {
	let n = R(t),
		a = v(t),
		f = [],
		i = [],
		l = {};
	(e.forEach((h) => {
		Array.isArray(h)
			? (f.push(a(h[0])), i.push(h[1]))
			: An(h) || Rr(h)
				? (l[i.length] = h)
				: (f.push(a(h)), i.push(void 0));
	}),
		On(i));
	let m = n.channels.reduce((h, c) => {
		let b;
		return (
			Se(r) && Se(r[c]) && r[c].fixup
				? (b = r[c].fixup)
				: Se(n.interpolate[c]) && n.interpolate[c].fixup
					? (b = n.interpolate[c].fixup)
					: (b = (M) => M),
			(h[c] = b(f.map((M) => M[c]))),
			h
		);
	}, {});
	if (o) {
		let h = f.map((c, b) => n.channels.reduce((M, g) => ((M[g] = m[g][b]), M), { mode: t }));
		m = n.channels.reduce(
			(c, b) => (
				(c[b] = h.map((M) => {
					let g = o(M[b], b, M, t);
					return isNaN(g) ? void 0 : g;
				})),
				c
			),
			{},
		);
	}
	let u = n.channels.reduce((h, c) => {
			let b;
			return (
				Rr(r)
					? (b = r)
					: Se(r) && Rr(r[c])
						? (b = r[c])
						: Se(r) && Se(r[c]) && r[c].use
							? (b = r[c].use)
							: Rr(n.interpolate[c])
								? (b = n.interpolate[c])
								: Se(n.interpolate[c]) && (b = n.interpolate[c].use),
				(h[c] = b(m[c])),
				h
			);
		}, {}),
		s = f.length - 1;
	return (h) => {
		if (((h = Math.min(Math.max(0, h), 1)), h <= i[0])) return f[0];
		if (h > i[s]) return f[s];
		let c = 0;
		for (; i[c] < h;) c++;
		let b = i[c - 1],
			M = i[c] - b,
			g = (h - b) / M,
			z = l[c] || l[0];
		z !== void 0 && (An(z) && (z = Lr((z - b) / M)), (g = z(g)));
		let L = (c - 1 + g) / s;
		return n.channels.reduce(
			(S, C) => {
				let $ = u[C](L);
				return ($ !== void 0 && (S[C] = $), S);
			},
			{ mode: t },
		);
	};
};
/** @line 19 */
(val) => {
	if (Array.isArray(val)) {
		conv_colors.push(conv(val[0]));
		positions.push(val[1]);
	} else if (isnum(val) || isfn2(val)) {
		fns[positions.length] = val;
	} else {
		conv_colors.push(conv(val));
		positions.push(void 0);
	}
};
/** @line 19 */
(h) => {
	Array.isArray(h)
		? (f.push(a(h[0])), i.push(h[1]))
		: An(h) || Rr(h)
			? (l[i.length] = h)
			: (f.push(a(h)), i.push(void 0));
};
/** @line 36 */
(res, ch) => {
	let ffn;
	if (isobj(overrides) && isobj(overrides[ch]) && overrides[ch].fixup) {
		ffn = overrides[ch].fixup;
	} else if (isobj(def.interpolate[ch]) && def.interpolate[ch].fixup) {
		ffn = def.interpolate[ch].fixup;
	} else {
		ffn = (v) => v;
	}
	res[ch] = ffn(conv_colors.map((color) => color[ch]));
	return res;
};
/** @line 36 */
(h, c) => {
	let b;
	return (
		Se(r) && Se(r[c]) && r[c].fixup
			? (b = r[c].fixup)
			: Se(n.interpolate[c]) && n.interpolate[c].fixup
				? (b = n.interpolate[c].fixup)
				: (b = (M) => M),
		(h[c] = b(f.map((M) => M[c]))),
		h
	);
};
/** @line 36 */
(e, a) => {
	let r;
	return (
		(r =
			ri(t) && ri(t[a]) && t[a].fixup
				? t[a].fixup
				: ri(o.interpolate[a]) && o.interpolate[a].fixup
					? o.interpolate[a].fixup
					: (e) => e),
		(e[a] = r(i.map((e) => e[a]))),
		e
	);
};
/** @line 50 */
(color, idx) => {
	return def.channels.reduce(
		(c2, ch) => {
			c2[ch] = fixed[ch][idx];
			return c2;
		},
		{ mode },
	);
};
/** @line 59 */
(res, ch) => {
	res[ch] = ccolors.map((c2) => {
		let v = premap(c2[ch], ch, c2, mode);
		return isNaN(v) ? void 0 : v;
	});
	return res;
};
/** @line 59 */
(c, b) => (
	(c[b] = h.map((M) => {
		let g = o(M[b], b, M, t);
		return isNaN(g) ? void 0 : g;
	})),
	c
);
/** @line 68 */
(res, ch) => {
	let ifn;
	if (isfn2(overrides)) {
		ifn = overrides;
	} else if (isobj(overrides) && isfn2(overrides[ch])) {
		ifn = overrides[ch];
	} else if (isobj(overrides) && isobj(overrides[ch]) && overrides[ch].use) {
		ifn = overrides[ch].use;
	} else if (isfn2(def.interpolate[ch])) {
		ifn = def.interpolate[ch];
	} else if (isobj(def.interpolate[ch])) {
		ifn = def.interpolate[ch].use;
	}
	res[ch] = ifn(fixed[ch]);
	return res;
};
/** @line 68 */
(h, c) => {
	let b;
	return (
		Rr(r)
			? (b = r)
			: Se(r) && Rr(r[c])
				? (b = r[c])
				: Se(r) && Se(r[c]) && r[c].use
					? (b = r[c].use)
					: Rr(n.interpolate[c])
						? (b = n.interpolate[c])
						: Se(n.interpolate[c]) && (b = n.interpolate[c].use),
		(h[c] = b(m[c])),
		h
	);
};
/** @line 92 */
(t) => {
	t = Math.min(Math.max(0, t), 1);
	if (t <= positions[0]) {
		return conv_colors[0];
	}
	if (t > positions[n]) {
		return conv_colors[n];
	}
	let idx = 0;
	while (positions[idx] < t) idx++;
	let start = positions[idx - 1];
	let delta = positions[idx] - start;
	let P = (t - start) / delta;
	let fn5 = fns[idx] || fns[0];
	if (fn5 !== void 0) {
		if (isnum(fn5)) {
			fn5 = midpoint_default((fn5 - start) / delta);
		}
		P = fn5(P);
	}
	let t0 = (idx - 1 + P) / n;
	return def.channels.reduce(
		(res, channel) => {
			let val = interpolators[channel](t0);
			if (val !== void 0) {
				res[channel] = val;
			}
			return res;
		},
		{ mode },
	);
};
/** @line 92 */
(h) => {
	if (((h = Math.min(Math.max(0, h), 1)), h <= i[0])) return f[0];
	if (h > i[s]) return f[s];
	let c = 0;
	for (; i[c] < h;) c++;
	let b = i[c - 1],
		M = i[c] - b,
		g = (h - b) / M,
		z = l[c] || l[0];
	z !== void 0 && (An(z) && (z = Lr((z - b) / M)), (g = z(g)));
	let L = (c - 1 + g) / s;
	return n.channels.reduce(
		(S, C) => {
			let $ = u[C](L);
			return ($ !== void 0 && (S[C] = $), S);
		},
		{ mode: t },
	);
};
/** @line 92 */
(e) => {
	if ((e = Math.min(Math.max(0, e), 1)) <= n[0]) return i[0];
	if (e > n[p]) return i[p];
	let t = 0;
	for (; n[t] < e;) t++;
	let r = n[t - 1],
		l = n[t] - r,
		d = (e - r) / l,
		s = h[t] || h[0];
	void 0 !== s && (rn(s) && (s = ro((s - r) / l)), (d = s(d)));
	let b = (t - 1 + d) / p;
	return o.channels.reduce(
		(e, a) => {
			let t = u[a](b);
			return (void 0 !== t && (e[a] = t), e);
		},
		{ mode: a },
	);
};
/** @line 143 */
(premap, postmap) =>
	(colors, mode = "rgb", overrides) => {
		let post = postmap ? mapper(postmap, mode) : void 0;
		let it = interpolate_fn(colors, mode, overrides, premap);
		return post ? (t) => post(it(t)) : it;
	};
/** @line 143 */
(e, t) =>
	(r, o = "rgb", n) => {
		let a = t ? ce(t, o) : void 0,
			f = qn(r, o, n, e);
		return a ? (i) => a(f(i)) : f;
	};
/** @line 144 */
(colors, mode = "rgb", overrides) => {
	let post = postmap ? mapper(postmap, mode) : void 0;
	let it = interpolate_fn(colors, mode, overrides, premap);
	return post ? (t) => post(it(t)) : it;
};
/** @line 144 */
(r, o = "rgb", n) => {
	let a = t ? ce(t, o) : void 0,
		f = qn(r, o, n, e);
	return a ? (i) => a(f(i)) : f;
};
/**
 * @package culori
 * @version 4.0.2
 * @source https://unpkg.com/culori@4.0.2/src/interpolate/piecewise.js
 * @license MIT
 */
/** @line 1 */
(arr) => {
	let classes = [];
	for (let i = 0; i < arr.length - 1; i++) {
		let a = arr[i];
		let b = arr[i + 1];
		if (a === void 0 && b === void 0) {
			classes.push(void 0);
		} else if (a !== void 0 && b !== void 0) {
			classes.push([a, b]);
		} else {
			classes.push(a !== void 0 ? [a, a] : [b, b]);
		}
	}
	return classes;
};
/** @line 1 */
(e) => {
	let t = [];
	for (let r = 0; r < e.length - 1; r++) {
		let o = e[r],
			n = e[r + 1];
		o === void 0 && n === void 0
			? t.push(void 0)
			: o !== void 0 && n !== void 0
				? t.push([o, n])
				: t.push(o !== void 0 ? [o, o] : [n, n]);
	}
	return t;
};
/** @line 1 */
(e) => {
	let a = [];
	for (let t = 0; t < e.length - 1; t++) {
		let r = e[t],
			o = e[t + 1];
		void 0 === r && void 0 === o
			? a.push(void 0)
			: void 0 !== r && void 0 !== o
				? a.push([r, o])
				: a.push(void 0 !== r ? [r, r] : [o, o]);
	}
	return a;
};
/** @line 17 */
(interpolator2) => (arr) => {
	let classes = get_classes(arr);
	return (t) => {
		let cls = t * classes.length;
		let idx = t >= 1 ? classes.length - 1 : Math.max(Math.floor(cls), 0);
		let pair = classes[idx];
		return pair === void 0 ? void 0 : interpolator2(pair[0], pair[1], cls - idx);
	};
};
/** @line 17 */
(e) => (t) => {
	let r = j0(t);
	return (o) => {
		let n = o * r.length,
			a = o >= 1 ? r.length - 1 : Math.max(Math.floor(n), 0),
			f = r[a];
		return f === void 0 ? void 0 : e(f[0], f[1], n - a);
	};
};
/** @line 17 */
(e) => (a) => {
	let t = ((e) => {
		let a = [];
		for (let t = 0; t < e.length - 1; t++) {
			let r = e[t],
				o = e[t + 1];
			void 0 === r && void 0 === o
				? a.push(void 0)
				: void 0 !== r && void 0 !== o
					? a.push([r, o])
					: a.push(void 0 !== r ? [r, r] : [o, o]);
		}
		return a;
	})(a);
	return (a) => {
		let r = a * t.length,
			o = a >= 1 ? t.length - 1 : Math.max(Math.floor(r), 0),
			l = t[o];
		return void 0 === l ? void 0 : e(l[0], l[1], r - o);
	};
};
/** @line 17 */
(arr) => {
	let classes = get_classes(arr);
	return (t) => {
		let cls = t * classes.length;
		let idx = t >= 1 ? classes.length - 1 : Math.max(Math.floor(cls), 0);
		let pair = classes[idx];
		return pair === void 0 ? void 0 : interpolator2(pair[0], pair[1], cls - idx);
	};
};
/** @line 17 */
(t) => {
	let r = j0(t);
	return (o) => {
		let n = o * r.length,
			a = o >= 1 ? r.length - 1 : Math.max(Math.floor(n), 0),
			f = r[a];
		return f === void 0 ? void 0 : e(f[0], f[1], n - a);
	};
};
/** @line 17 */
(a) => {
	let t = ((e) => {
		let a = [];
		for (let t = 0; t < e.length - 1; t++) {
			let r = e[t],
				o = e[t + 1];
			void 0 === r && void 0 === o
				? a.push(void 0)
				: void 0 !== r && void 0 !== o
					? a.push([r, o])
					: a.push(void 0 !== r ? [r, r] : [o, o]);
		}
		return a;
	})(a);
	return (a) => {
		let r = a * t.length,
			o = a >= 1 ? t.length - 1 : Math.max(Math.floor(r), 0),
			l = t[o];
		return void 0 === l ? void 0 : e(l[0], l[1], r - o);
	};
};
/** @line 19 */
(t) => {
	let cls = t * classes.length;
	let idx = t >= 1 ? classes.length - 1 : Math.max(Math.floor(cls), 0);
	let pair = classes[idx];
	return pair === void 0 ? void 0 : interpolator2(pair[0], pair[1], cls - idx);
};
/** @line 19 */
(o) => {
	let n = o * r.length,
		a = o >= 1 ? r.length - 1 : Math.max(Math.floor(n), 0),
		f = r[a];
	return f === void 0 ? void 0 : e(f[0], f[1], n - a);
};
/** @line 19 */
(a) => {
	let r = a * t.length,
		o = a >= 1 ? t.length - 1 : Math.max(Math.floor(r), 0),
		l = t[o];
	return void 0 === l ? void 0 : e(l[0], l[1], r - o);
};
/**
 * @package culori
 * @version 4.0.2
 * @source https://unpkg.com/culori@4.0.2/src/interpolate/splineBasis.js
 * @license MIT
 */
/** @line 24 */
(Vim2, Vim1, Vi, Vip1, t) => {
	let t2 = t * t;
	let t3 = t2 * t;
	return (
		((1 - 3 * t + 3 * t2 - t3) * Vim2 +
			(4 - 6 * t2 + 3 * t3) * Vim1 +
			(1 + 3 * t + 3 * t2 - 3 * t3) * Vi +
			t3 * Vip1) /
		6
	);
};
/** @line 36 */
(arr) => (t) => {
	let classes = arr.length - 1;
	let i = t >= 1 ? classes - 1 : Math.max(0, Math.floor(t * classes));
	return bspline(
		i > 0 ? arr[i - 1] : 2 * arr[i] - arr[i + 1],
		arr[i],
		arr[i + 1],
		i < classes - 1 ? arr[i + 2] : 2 * arr[i + 1] - arr[i],
		(t - i / classes) * classes,
	);
};
/** @line 36 */
(e) => (t) => {
	let r = e.length - 1,
		o = t >= 1 ? r - 1 : Math.max(0, Math.floor(t * r));
	return Jn(
		o > 0 ? e[o - 1] : 2 * e[o] - e[o + 1],
		e[o],
		e[o + 1],
		o < r - 1 ? e[o + 2] : 2 * e[o + 1] - e[o],
		(t - o / r) * r,
	);
};
/** @line 36 */
(t) => {
	let classes = arr.length - 1;
	let i = t >= 1 ? classes - 1 : Math.max(0, Math.floor(t * classes));
	return bspline(
		i > 0 ? arr[i - 1] : 2 * arr[i] - arr[i + 1],
		arr[i],
		arr[i + 1],
		i < classes - 1 ? arr[i + 2] : 2 * arr[i + 1] - arr[i],
		(t - i / classes) * classes,
	);
};
/** @line 36 */
(t) => {
	let r = e.length - 1,
		o = t >= 1 ? r - 1 : Math.max(0, Math.floor(t * r));
	return Jn(
		o > 0 ? e[o - 1] : 2 * e[o] - e[o + 1],
		e[o],
		e[o + 1],
		o < r - 1 ? e[o + 2] : 2 * e[o + 1] - e[o],
		(t - o / r) * r,
	);
};
/** @line 48 */
(arr) => (t) => {
	const classes = arr.length - 1;
	const i = Math.floor(t * classes);
	return bspline(
		arr[mod(i - 1, arr.length)],
		arr[mod(i, arr.length)],
		arr[mod(i + 1, arr.length)],
		arr[mod(i + 2, arr.length)],
		(t - i / classes) * classes,
	);
};
/** @line 48 */
(e) => (t) => {
	let r = e.length - 1,
		o = Math.floor(t * r);
	return Jn(
		e[wr(o - 1, e.length)],
		e[wr(o, e.length)],
		e[wr(o + 1, e.length)],
		e[wr(o + 2, e.length)],
		(t - o / r) * r,
	);
};
/** @line 48 */
(e) => (a) => {
	let t,
		r,
		o,
		l,
		i = e.length - 1,
		n = Math.floor(a * i);
	return rs(
		e[(n - 1 + (t = e.length)) % t],
		e[(n + (r = e.length)) % r],
		e[(n + 1 + (o = e.length)) % o],
		e[(n + 2 + (l = e.length)) % l],
		(a - n / i) * i,
	);
};
/** @line 48 */
(t) => {
	const classes = arr.length - 1;
	const i = Math.floor(t * classes);
	return bspline(
		arr[mod(i - 1, arr.length)],
		arr[mod(i, arr.length)],
		arr[mod(i + 1, arr.length)],
		arr[mod(i + 2, arr.length)],
		(t - i / classes) * classes,
	);
};
/** @line 48 */
(t) => {
	let r = e.length - 1,
		o = Math.floor(t * r);
	return Jn(
		e[wr(o - 1, e.length)],
		e[wr(o, e.length)],
		e[wr(o + 1, e.length)],
		e[wr(o + 2, e.length)],
		(t - o / r) * r,
	);
};
/** @line 48 */
(a) => {
	let t,
		r,
		o,
		l,
		i = e.length - 1,
		n = Math.floor(a * i);
	return rs(
		e[(n - 1 + (t = e.length)) % t],
		e[(n + (r = e.length)) % r],
		e[(n + 1 + (o = e.length)) % o],
		e[(n + 2 + (l = e.length)) % l],
		(a - n / i) * i,
	);
};
/**
 * @package culori
 * @version 4.0.2
 * @source https://unpkg.com/culori@4.0.2/src/interpolate/splineMonotone.js
 * @license MIT
 */
/** @line 23 */
(arr) => {
	let n = arr.length - 1;
	let s = [];
	let p4 = [];
	let yp = [];
	for (let i = 0; i < n; i++) {
		s.push((arr[i + 1] - arr[i]) * n);
		p4.push(i > 0 ? 0.5 * (arr[i + 1] - arr[i - 1]) * n : void 0);
		yp.push(
			i > 0
				? (sgn(s[i - 1]) + sgn(s[i])) * min(abs2(s[i - 1]), abs2(s[i]), 0.5 * abs2(p4[i]))
				: void 0,
		);
	}
	return [s, p4, yp];
};
/** @line 23 */
(e) => {
	let t = e.length - 1,
		r = [],
		o = [],
		n = [];
	for (let a = 0; a < t; a++)
		(r.push((e[a + 1] - e[a]) * t),
			o.push(a > 0 ? 0.5 * (e[a + 1] - e[a - 1]) * t : void 0),
			n.push(a > 0 ? (Ve(r[a - 1]) + Ve(r[a])) * Jo(B(r[a - 1]), B(r[a]), 0.5 * B(o[a])) : void 0));
	return [r, o, n];
};
/** @line 41 */
(arr, yp, s) => {
	let n = arr.length - 1;
	let n2 = n * n;
	return (t) => {
		let i;
		if (t >= 1) {
			i = n - 1;
		} else {
			i = Math.max(0, Math.floor(t * n));
		}
		let t1 = t - i / n;
		let t2 = t1 * t1;
		let t3 = t2 * t1;
		return (
			(yp[i] + yp[i + 1] - 2 * s[i]) * n2 * t3 +
			(3 * s[i] - 2 * yp[i] - yp[i + 1]) * n * t2 +
			yp[i] * t1 +
			arr[i]
		);
	};
};
/** @line 41 */
(e, t, r) => {
	let o = e.length - 1,
		n = o * o;
	return (a) => {
		let f;
		a >= 1 ? (f = o - 1) : (f = Math.max(0, Math.floor(a * o)));
		let i = a - f / o,
			l = i * i,
			m = l * i;
		return (
			(t[f] + t[f + 1] - 2 * r[f]) * n * m +
			(3 * r[f] - 2 * t[f] - t[f + 1]) * o * l +
			t[f] * i +
			e[f]
		);
	};
};
/** @line 41 */
(e, a, t) => {
	let r = e.length - 1,
		o = r * r;
	return (l) => {
		let i;
		i = l >= 1 ? r - 1 : Math.max(0, Math.floor(l * r));
		let n = l - i / r,
			h = n * n;
		return (
			(a[i] + a[i + 1] - 2 * t[i]) * o * (h * n) +
			(3 * t[i] - 2 * a[i] - a[i + 1]) * r * h +
			a[i] * n +
			e[i]
		);
	};
};
/** @line 44 */
(t) => {
	let i;
	if (t >= 1) {
		i = n - 1;
	} else {
		i = Math.max(0, Math.floor(t * n));
	}
	let t1 = t - i / n;
	let t2 = t1 * t1;
	let t3 = t2 * t1;
	return (
		(yp[i] + yp[i + 1] - 2 * s[i]) * n2 * t3 +
		(3 * s[i] - 2 * yp[i] - yp[i + 1]) * n * t2 +
		yp[i] * t1 +
		arr[i]
	);
};
/** @line 44 */
(a) => {
	let f;
	a >= 1 ? (f = o - 1) : (f = Math.max(0, Math.floor(a * o)));
	let i = a - f / o,
		l = i * i,
		m = l * i;
	return (
		(t[f] + t[f + 1] - 2 * r[f]) * n * m +
		(3 * r[f] - 2 * t[f] - t[f + 1]) * o * l +
		t[f] * i +
		e[f]
	);
};
/** @line 44 */
(l) => {
	let i;
	i = l >= 1 ? r - 1 : Math.max(0, Math.floor(l * r));
	let n = l - i / r,
		h = n * n;
	return (
		(a[i] + a[i + 1] - 2 * t[i]) * o * (h * n) +
		(3 * t[i] - 2 * a[i] - a[i + 1]) * r * h +
		a[i] * n +
		e[i]
	);
};
/** @line 67 */
(arr) => {
	if (arr.length < 3) {
		return interpolatorLinear(arr);
	}
	let n = arr.length - 1;
	let [s, , yp] = mono(arr);
	yp[0] = s[0];
	yp[n] = s[n - 1];
	return interpolator(arr, yp, s);
};
/** @line 67 */
(e) => {
	if (e.length < 3) return p(e);
	let t = e.length - 1,
		[r, , o] = jo(e);
	return ((o[0] = r[0]), (o[t] = r[t - 1]), Yo(e, o, r));
};
/** @line 87 */
(arr) => {
	if (arr.length < 3) {
		return interpolatorLinear(arr);
	}
	let n = arr.length - 1;
	let [s, p4, yp] = mono(arr);
	p4[0] = (arr[1] * 2 - arr[0] * 1.5 - arr[2] * 0.5) * n;
	p4[n] = (arr[n] * 1.5 - arr[n - 1] * 2 + arr[n - 2] * 0.5) * n;
	yp[0] = p4[0] * s[0] <= 0 ? 0 : abs2(p4[0]) > 2 * abs2(s[0]) ? 2 * s[0] : p4[0];
	yp[n] = p4[n] * s[n - 1] <= 0 ? 0 : abs2(p4[n]) > 2 * abs2(s[n - 1]) ? 2 * s[n - 1] : p4[n];
	return interpolator(arr, yp, s);
};
/** @line 87 */
(e) => {
	if (e.length < 3) return p(e);
	let t = e.length - 1,
		[r, o, n] = jo(e);
	return (
		(o[0] = (e[1] * 2 - e[0] * 1.5 - e[2] * 0.5) * t),
		(o[t] = (e[t] * 1.5 - e[t - 1] * 2 + e[t - 2] * 0.5) * t),
		(n[0] = o[0] * r[0] <= 0 ? 0 : B(o[0]) > 2 * B(r[0]) ? 2 * r[0] : o[0]),
		(n[t] = o[t] * r[t - 1] <= 0 ? 0 : B(o[t]) > 2 * B(r[t - 1]) ? 2 * r[t - 1] : o[t]),
		Yo(e, n, r)
	);
};
/** @line 87 */
(e) => {
	if (e.length < 3) return et(e);
	let a = e.length - 1,
		[t, r, o] = rx(e);
	return (
		(r[0] = (2 * e[1] - 1.5 * e[0] - 0.5 * e[2]) * a),
		(r[a] = (1.5 * e[a] - 2 * e[a - 1] + 0.5 * e[a - 2]) * a),
		(o[0] = r[0] * t[0] <= 0 ? 0 : ry(r[0]) > 2 * ry(t[0]) ? 2 * t[0] : r[0]),
		(o[a] = r[a] * t[a - 1] <= 0 ? 0 : ry(r[a]) > 2 * ry(t[a - 1]) ? 2 * t[a - 1] : r[a]),
		rz(e, o, t)
	);
};
/** @line 114 */
(arr) => {
	let n = arr.length - 1;
	let [s, p4, yp] = mono(arr);
	p4[0] = 0.5 * (arr[1] - arr[n]) * n;
	p4[n] = 0.5 * (arr[0] - arr[n - 1]) * n;
	let s_m1 = (arr[0] - arr[n]) * n;
	let s_n = s_m1;
	yp[0] = (sgn(s_m1) + sgn(s[0])) * min(abs2(s_m1), abs2(s[0]), 0.5 * abs2(p4[0]));
	yp[n] = (sgn(s[n - 1]) + sgn(s_n)) * min(abs2(s[n - 1]), abs2(s_n), 0.5 * abs2(p4[n]));
	return interpolator(arr, yp, s);
};
/** @line 114 */
(e) => {
	let t = e.length - 1,
		[r, o, n] = jo(e);
	((o[0] = 0.5 * (e[1] - e[t]) * t), (o[t] = 0.5 * (e[0] - e[t - 1]) * t));
	let a = (e[0] - e[t]) * t,
		f = a;
	return (
		(n[0] = (Ve(a) + Ve(r[0])) * Jo(B(a), B(r[0]), 0.5 * B(o[0]))),
		(n[t] = (Ve(r[t - 1]) + Ve(f)) * Jo(B(r[t - 1]), B(f), 0.5 * B(o[t]))),
		Yo(e, n, r)
	);
};
/** @line 114 */
(e) => {
	let a = e.length - 1,
		[t, r, o] = rx(e);
	((r[0] = 0.5 * (e[1] - e[a]) * a), (r[a] = 0.5 * (e[0] - e[a - 1]) * a));
	let l = (e[0] - e[a]) * a;
	return (
		(o[0] = (rM(l) + rM(t[0])) * rm(ry(l), ry(t[0]), 0.5 * ry(r[0]))),
		(o[a] = (rM(t[a - 1]) + rM(l)) * rm(ry(t[a - 1]), ry(l), 0.5 * ry(r[a]))),
		rz(e, o, t)
	);
};
/**
 * @package culori
 * @version 4.0.2
 * @source https://unpkg.com/culori@4.0.2/src/interpolate/splineNatural.js
 * @license MIT
 */
/** @line 6 */
(v) => {
	let i;
	let n = v.length - 1;
	let c2 = new Array(n);
	let _v = new Array(n);
	let sol = new Array(n);
	c2[1] = 1 / 4;
	_v[1] = (6 * v[1] - v[0]) / 4;
	for (i = 2; i < n; ++i) {
		c2[i] = 1 / (4 - c2[i - 1]);
		_v[i] = (6 * v[i] - (i == n - 1 ? v[n] : 0) - _v[i - 1]) * c2[i];
	}
	sol[0] = v[0];
	sol[n] = v[n];
	if (n - 1 > 0) {
		sol[n - 1] = _v[n - 1];
	}
	for (i = n - 2; i > 0; --i) {
		sol[i] = _v[i] - c2[i] * sol[i + 1];
	}
	return sol;
};
/** @line 6 */
(e) => {
	let t,
		r = e.length - 1,
		o = new Array(r),
		n = new Array(r),
		a = new Array(r);
	for (o[1] = 1 / 4, n[1] = (6 * e[1] - e[0]) / 4, t = 2; t < r; ++t)
		((o[t] = 1 / (4 - o[t - 1])), (n[t] = (6 * e[t] - (t == r - 1 ? e[r] : 0) - n[t - 1]) * o[t]));
	for (a[0] = e[0], a[r] = e[r], r - 1 > 0 && (a[r - 1] = n[r - 1]), t = r - 2; t > 0; --t)
		a[t] = n[t] - o[t] * a[t + 1];
	return a;
};
/** @line 6 */
(e) => {
	let a,
		t = e.length - 1,
		r = Array(t),
		o = Array(t),
		l = Array(t);
	for (r[1] = 0.25, o[1] = (6 * e[1] - e[0]) / 4, a = 2; a < t; ++a)
		((r[a] = 1 / (4 - r[a - 1])), (o[a] = (6 * e[a] - (a == t - 1 ? e[t] : 0) - o[a - 1]) * r[a]));
	for (l[0] = e[0], l[t] = e[t], t - 1 > 0 && (l[t - 1] = o[t - 1]), a = t - 2; a > 0; --a)
		l[a] = o[a] - r[a] * l[a + 1];
	return l;
};
/**
 * @package culori
 * @version 4.0.2
 * @source https://unpkg.com/culori@4.0.2/src/itp/convertItpToXyz65.js
 * @license MIT
 */
/** @line 6 */
({ i, t, p: p4, alpha }) => {
	if (i === void 0) i = 0;
	if (t === void 0) t = 0;
	if (p4 === void 0) p4 = 0;
	const l = transferPqDecode(i + 0.008609037037932761 * t + 0.11102962500302593 * p4);
	const m = transferPqDecode(i - 0.00860903703793275 * t - 0.11102962500302599 * p4);
	const s = transferPqDecode(i + 0.5600313357106791 * t - 0.32062717498731885 * p4);
	const res = {
		mode: "xyz65",
		x: toRel(2.070152218389422 * l - 1.3263473389671556 * m + 0.2066510476294051 * s),
		y: toRel(0.3647385209748074 * l + 0.680566024947227 * m - 0.0453045459220346 * s),
		z: toRel(-0.049747207535812 * l - 0.0492609666966138 * m + 1.1880659249923042 * s),
	};
	if (alpha !== void 0) {
		res.alpha = alpha;
	}
	return res;
};
/** @line 6 */
({ i: e, t, p: r, alpha: o }) => {
	(e === void 0 && (e = 0), t === void 0 && (t = 0), r === void 0 && (r = 0));
	let n = ir(e + 0.008609037037932761 * t + 0.11102962500302593 * r),
		a = ir(e - 0.00860903703793275 * t - 0.11102962500302599 * r),
		f = ir(e + 0.5600313357106791 * t - 0.32062717498731885 * r),
		i = {
			mode: "xyz65",
			x: ro(2.070152218389422 * n - 1.3263473389671556 * a + 0.2066510476294051 * f),
			y: ro(0.3647385209748074 * n + 0.680566024947227 * a - 0.0453045459220346 * f),
			z: ro(-0.049747207535812 * n - 0.0492609666966138 * a + 1.1880659249923042 * f),
		};
	return (o !== void 0 && (i.alpha = o), i);
};
/** @line 6 */
({ i: e, t: a, p: t, alpha: r }) => {
	(void 0 === e && (e = 0), void 0 === a && (a = 0), void 0 === t && (t = 0));
	let o = ag(e + 0.008609037037932761 * a + 0.11102962500302593 * t),
		l = ag(e - 0.00860903703793275 * a - 0.11102962500302599 * t),
		i = ag(e + 0.5600313357106791 * a - 0.32062717498731885 * t),
		n = {
			mode: "xyz65",
			x: am(2.070152218389422 * o - 1.3263473389671556 * l + 0.2066510476294051 * i),
			y: am(0.3647385209748074 * o + 0.680566024947227 * l - 0.0453045459220346 * i),
			z: am(-0.049747207535812 * o - 0.0492609666966138 * l + 1.1880659249923042 * i),
		};
	return (void 0 !== r && (n.alpha = r), n);
};
/**
 * @package culori
 * @version 4.0.2
 * @source https://unpkg.com/culori@4.0.2/src/itp/convertXyz65ToItp.js
 * @license MIT
 */
/** @line 6 */
({ x, y, z, alpha }) => {
	const absX = toAbs(x);
	const absY = toAbs(y);
	const absZ = toAbs(z);
	const l = transferPqEncode(
		0.3592832590121217 * absX + 0.6976051147779502 * absY - 0.0358915932320289 * absZ,
	);
	const m = transferPqEncode(
		-0.1920808463704995 * absX + 1.1004767970374323 * absY + 0.0753748658519118 * absZ,
	);
	const s = transferPqEncode(
		0.0070797844607477 * absX + 0.0748396662186366 * absY + 0.8433265453898765 * absZ,
	);
	const i = 0.5 * l + 0.5 * m;
	const t = 1.61376953125 * l - 3.323486328125 * m + 1.709716796875 * s;
	const p4 = 4.378173828125 * l - 4.24560546875 * m - 0.132568359375 * s;
	const res = { mode: "itp", i, t, p: p4 };
	if (alpha !== void 0) {
		res.alpha = alpha;
	}
	return res;
};
/** @line 6 */
({ x: e, y: t, z: r, alpha: o }) => {
	let n = oo(e),
		a = oo(t),
		f = oo(r),
		i = lr(0.3592832590121217 * n + 0.6976051147779502 * a - 0.0358915932320289 * f),
		l = lr(-0.1920808463704995 * n + 1.1004767970374323 * a + 0.0753748658519118 * f),
		m = lr(0.0070797844607477 * n + 0.0748396662186366 * a + 0.8433265453898765 * f),
		u = 0.5 * i + 0.5 * l,
		s = 1.61376953125 * i - 3.323486328125 * l + 1.709716796875 * m,
		h = 4.378173828125 * i - 4.24560546875 * l - 0.132568359375 * m,
		c = { mode: "itp", i: u, t: s, p: h };
	return (o !== void 0 && (c.alpha = o), c);
};
/** @line 6 */
({ x: e, y: a, z: t, alpha: r }) => {
	let o = ax(e),
		l = ax(a),
		i = ax(t),
		n = aM(0.3592832590121217 * o + 0.6976051147779502 * l - 0.0358915932320289 * i),
		h = aM(-0.1920808463704995 * o + 1.1004767970374323 * l + 0.0753748658519118 * i),
		d = aM(0.0070797844607477 * o + 0.0748396662186366 * l + 0.8433265453898765 * i),
		u = {
			mode: "itp",
			i: 0.5 * n + 0.5 * h,
			t: 1.61376953125 * n - 3.323486328125 * h + 1.709716796875 * d,
			p: 4.378173828125 * n - 4.24560546875 * h - 0.132568359375 * d,
		};
	return (void 0 !== r && (u.alpha = r), u);
};
/**
 * @package culori
 * @version 4.0.2
 * @source https://unpkg.com/culori@4.0.2/src/jab/convertJabToXyz65.js
 * @license MIT
 */
/** @line 8 */
(v) => {
	if (v < 0) return 0;
	let vp = Math.pow(v, 1 / p2);
	return 1e4 * Math.pow((C1 - vp) / (C3 * vp - C2), 1 / M1);
};
/** @line 16 */
({ j, a, b, alpha }) => {
	if (j === void 0) j = 0;
	if (a === void 0) a = 0;
	if (b === void 0) b = 0;
	let i = (j + d02) / (0.44 + 0.56 * (j + d02));
	let l = jabPqDecode(i + 0.13860504 * a + 0.058047316 * b);
	let m = jabPqDecode(i - 0.13860504 * a - 0.058047316 * b);
	let s = jabPqDecode(i - 0.096019242 * a - 0.8118919 * b);
	let res = {
		mode: "xyz65",
		x: rel(1.661373024652174 * l - 0.914523081304348 * m + 0.23136208173913045 * s),
		y: rel(-0.3250758611844533 * l + 1.571847026732543 * m - 0.21825383453227928 * s),
		z: rel(-0.090982811 * l - 0.31272829 * m + 1.5227666 * s),
	};
	if (alpha !== void 0) {
		res.alpha = alpha;
	}
	return res;
};
/** @line 16 */
({ j: e, a: t, b: r, alpha: o }) => {
	(e === void 0 && (e = 0), t === void 0 && (t = 0), r === void 0 && (r = 0));
	let n = (e + kn) / (0.44 + 0.56 * (e + kn)),
		a = io(n + 0.13860504 * t + 0.058047316 * r),
		f = io(n - 0.13860504 * t - 0.058047316 * r),
		i = io(n - 0.096019242 * t - 0.8118919 * r),
		l = {
			mode: "xyz65",
			x: lo(1.661373024652174 * a - 0.914523081304348 * f + 0.23136208173913045 * i),
			y: lo(-0.3250758611844533 * a + 1.571847026732543 * f - 0.21825383453227928 * i),
			z: lo(-0.090982811 * a - 0.31272829 * f + 1.5227666 * i),
		};
	return (o !== void 0 && (l.alpha = o), l);
};
/** @line 16 */
({ j: e, a, b: t, alpha: r }) => {
	(void 0 === e && (e = 0), void 0 === a && (a = 0), void 0 === t && (t = 0));
	let o = (e + 16295499532821565e-27) / (0.44 + 0.56 * (e + 16295499532821565e-27)),
		l = aP(o + 0.13860504 * a + 0.058047316 * t),
		i = aP(o - 0.13860504 * a - 0.058047316 * t),
		n = aP(o - 0.096019242 * a - 0.8118919 * t),
		h = {
			mode: "xyz65",
			x: (1.661373024652174 * l - 0.914523081304348 * i + 0.23136208173913045 * n) / 203,
			y: (-0.3250758611844533 * l + 1.571847026732543 * i - 0.21825383453227928 * n) / 203,
			z: (-0.090982811 * l - 0.31272829 * i + 1.5227666 * n) / 203,
		};
	return (void 0 !== r && (h.alpha = r), h);
};
/**
 * @package culori
 * @version 4.0.2
 * @source https://unpkg.com/culori@4.0.2/src/jab/convertXyz65ToJab.js
 * @license MIT
 */
/** @line 17 */
({ x, y, z, alpha }) => {
	x = abs(x);
	y = abs(y);
	z = abs(z);
	let xp = 1.15 * x - 0.15 * z;
	let yp = 0.66 * y + 0.34 * x;
	let l = jabPqEncode(0.41478972 * xp + 0.579999 * yp + 0.014648 * z);
	let m = jabPqEncode(-0.20151 * xp + 1.120649 * yp + 0.0531008 * z);
	let s = jabPqEncode(-0.0166008 * xp + 0.2648 * yp + 0.6684799 * z);
	let i = (l + m) / 2;
	let res = {
		mode: "jab",
		j: (0.44 * i) / (1 - 0.56 * i) - d0,
		a: 3.524 * l - 4.066708 * m + 0.542708 * s,
		b: 0.199076 * l + 1.096799 * m - 1.295875 * s,
	};
	if (alpha !== void 0) {
		res.alpha = alpha;
	}
	return res;
};
/** @line 17 */
({ x: e, y: t, z: r, alpha: o }) => {
	((e = fo(e)), (t = fo(t)), (r = fo(r)));
	let n = 1.15 * e - 0.15 * r,
		a = 0.66 * t + 0.34 * e,
		f = ao(0.41478972 * n + 0.579999 * a + 0.014648 * r),
		i = ao(-0.20151 * n + 1.120649 * a + 0.0531008 * r),
		l = ao(-0.0166008 * n + 0.2648 * a + 0.6684799 * r),
		m = (f + i) / 2,
		u = {
			mode: "jab",
			j: (0.44 * m) / (1 - 0.56 * m) - Ra,
			a: 3.524 * f - 4.066708 * i + 0.542708 * l,
			b: 0.199076 * f + 1.096799 * i - 1.295875 * l,
		};
	return (o !== void 0 && (u.alpha = o), u);
};
/** @line 17 */
({ x: e, y: a, z: t, alpha: r }) => {
	((e = a$(e)), (a = a$(a)));
	let o = 1.15 * e - 0.15 * (t = a$(t)),
		l = 0.66 * a + 0.34 * e,
		i = aw(0.41478972 * o + 0.579999 * l + 0.014648 * t),
		n = aw(-0.20151 * o + 1.120649 * l + 0.0531008 * t),
		h = aw(-0.0166008 * o + 0.2648 * l + 0.6684799 * t),
		d = (i + n) / 2,
		u = {
			mode: "jab",
			j: (0.44 * d) / (1 - 0.56 * d) - 16295499532821565e-27,
			a: 3.524 * i - 4.066708 * n + 0.542708 * h,
			b: 0.199076 * i + 1.096799 * n - 1.295875 * h,
		};
	return (void 0 !== r && (u.alpha = r), u);
};
/**
 * @package culori
 * @version 4.0.2
 * @source https://unpkg.com/culori@4.0.2/src/jch/convertJabToJch.js
 * @license MIT
 */
/** @line 3 */
({ j, a, b, alpha }) => {
	if (a === void 0) a = 0;
	if (b === void 0) b = 0;
	let c2 = Math.sqrt(a * a + b * b);
	let res = {
		mode: "jch",
		j,
		c: c2,
	};
	if (c2) {
		res.h = normalizeHue_default((Math.atan2(b, a) * 180) / Math.PI);
	}
	if (alpha !== void 0) {
		res.alpha = alpha;
	}
	return res;
};
/** @line 3 */
({ j: e, a: t, b: r, alpha: o }) => {
	(t === void 0 && (t = 0), r === void 0 && (r = 0));
	let n = Math.sqrt(t * t + r * r),
		a = { mode: "jch", j: e, c: n };
	return (n && (a.h = k((Math.atan2(r, t) * 180) / Math.PI)), o !== void 0 && (a.alpha = o), a);
};
/** @line 3 */
({ j: e, a, b: t, alpha: r }) => {
	(void 0 === a && (a = 0), void 0 === t && (t = 0));
	let o = Math.sqrt(a * a + t * t),
		l = { mode: "jch", j: e, c: o };
	return (o && (l.h = ec((180 * Math.atan2(t, a)) / Math.PI)), void 0 !== r && (l.alpha = r), l);
};
/**
 * @package culori
 * @version 4.0.2
 * @source https://unpkg.com/culori@4.0.2/src/jch/convertJchToJab.js
 * @license MIT
 */
/** @line 1 */
({ j, c: c2, h, alpha }) => {
	if (h === void 0) h = 0;
	let res = {
		mode: "jab",
		j,
		a: c2 ? c2 * Math.cos((h / 180) * Math.PI) : 0,
		b: c2 ? c2 * Math.sin((h / 180) * Math.PI) : 0,
	};
	if (alpha !== void 0) res.alpha = alpha;
	return res;
};
/** @line 1 */
({ j: e, c: t, h: r, alpha: o }) => {
	r === void 0 && (r = 0);
	let n = {
		mode: "jab",
		j: e,
		a: t ? t * Math.cos((r / 180) * Math.PI) : 0,
		b: t ? t * Math.sin((r / 180) * Math.PI) : 0,
	};
	return (o !== void 0 && (n.alpha = o), n);
};
/** @line 1 */
({ j: e, c: a, h: t, alpha: r }) => {
	void 0 === t && (t = 0);
	let o = {
		mode: "jab",
		j: e,
		a: a ? a * Math.cos((t / 180) * Math.PI) : 0,
		b: a ? a * Math.sin((t / 180) * Math.PI) : 0,
	};
	return (void 0 !== r && (o.alpha = r), o);
};
/**
 * @package culori
 * @version 4.0.2
 * @source https://unpkg.com/culori@4.0.2/src/lab/convertLabToXyz50.js
 * @license MIT
 */
/** @line 6 */
({ l, a, b, alpha }) => {
	if (l === void 0) l = 0;
	if (a === void 0) a = 0;
	if (b === void 0) b = 0;
	let fy = (l + 16) / 116;
	let fx = a / 500 + fy;
	let fz = fy - b / 200;
	let res = {
		mode: "xyz50",
		x: fn4(fx) * D50.X,
		y: fn4(fy) * D50.Y,
		z: fn4(fz) * D50.Z,
	};
	if (alpha !== void 0) {
		res.alpha = alpha;
	}
	return res;
};
/** @line 6 */
({ l: e, a: t, b: r, alpha: o }) => {
	(e === void 0 && (e = 0), t === void 0 && (t = 0), r === void 0 && (r = 0));
	let n = (e + 16) / 116,
		a = t / 500 + n,
		f = n - r / 200,
		i = { mode: "xyz50", x: mo(a) * w.X, y: mo(n) * w.Y, z: mo(f) * w.Z };
	return (o !== void 0 && (i.alpha = o), i);
};
/** @line 6 */
({ l: e, a, b: t, alpha: r }) => {
	(void 0 === e && (e = 0), void 0 === a && (a = 0), void 0 === t && (t = 0));
	let o = (e + 16) / 116,
		l = a / 500 + o,
		i = o - t / 200,
		n = { mode: "xyz50", x: aS(l) * eF.X, y: aS(o) * eF.Y, z: aS(i) * eF.Z };
	return (void 0 !== r && (n.alpha = r), n);
};
/**
 * @package culori
 * @version 4.0.2
 * @source https://unpkg.com/culori@4.0.2/src/lab/convertXyz50ToLab.js
 * @license MIT
 */
/** @line 6 */
({ x, y, z, alpha }) => {
	if (x === void 0) x = 0;
	if (y === void 0) y = 0;
	if (z === void 0) z = 0;
	let f0 = f2(x / D50.X);
	let f1 = f2(y / D50.Y);
	let f22 = f2(z / D50.Z);
	let res = {
		mode: "lab",
		l: 116 * f1 - 16,
		a: 500 * (f0 - f1),
		b: 200 * (f1 - f22),
	};
	if (alpha !== void 0) {
		res.alpha = alpha;
	}
	return res;
};
/** @line 6 */
({ x: e, y: t, z: r, alpha: o }) => {
	(e === void 0 && (e = 0), t === void 0 && (t = 0), r === void 0 && (r = 0));
	let n = so(e / w.X),
		a = so(t / w.Y),
		f = so(r / w.Z),
		i = { mode: "lab", l: 116 * a - 16, a: 500 * (n - a), b: 200 * (a - f) };
	return (o !== void 0 && (i.alpha = o), i);
};
/** @line 6 */
({ x: e, y: a, z: t, alpha: r }) => {
	(void 0 === e && (e = 0), void 0 === a && (a = 0), void 0 === t && (t = 0));
	let o = aZ(e / eF.X),
		l = aZ(a / eF.Y),
		i = { mode: "lab", l: 116 * l - 16, a: 500 * (o - l), b: 200 * (l - aZ(t / eF.Z)) };
	return (void 0 !== r && (i.alpha = r), i);
};
/**
 * @package culori
 * @version 4.0.2
 * @source https://unpkg.com/culori@4.0.2/src/lab/parseLab.js
 * @license MIT
 */
/** @line 3 */
(function parseLab(color, parsed) {
	if (!parsed || parsed[0] !== "lab") {
		return void 0;
	}
	const res = { mode: "lab" };
	const [, l, a, b, alpha] = parsed;
	if (l.type === Tok.Hue || a.type === Tok.Hue || b.type === Tok.Hue) {
		return void 0;
	}
	if (l.type !== Tok.None) {
		res.l = Math.min(Math.max(0, l.value), 100);
	}
	if (a.type !== Tok.None) {
		res.a = a.type === Tok.Number ? a.value : (a.value * 125) / 100;
	}
	if (b.type !== Tok.None) {
		res.b = b.type === Tok.Number ? b.value : (b.value * 125) / 100;
	}
	if (alpha.type !== Tok.None) {
		res.alpha = Math.min(
			1,
			Math.max(0, alpha.type === Tok.Number ? alpha.value : alpha.value / 100),
		);
	}
	return res;
});
/** @line 3 */
(function Ja(e, t) {
	if (!t || t[0] !== "lab") return;
	let r = { mode: "lab" },
		[, o, n, a, f] = t;
	if (!(o.type === d.Hue || n.type === d.Hue || a.type === d.Hue))
		return (
			o.type !== d.None && (r.l = Math.min(Math.max(0, o.value), 100)),
			n.type !== d.None && (r.a = n.type === d.Number ? n.value : (n.value * 125) / 100),
			a.type !== d.None && (r.b = a.type === d.Number ? a.value : (a.value * 125) / 100),
			f.type !== d.None &&
				(r.alpha = Math.min(1, Math.max(0, f.type === d.Number ? f.value : f.value / 100))),
			r
		);
});
/**
 * @package culori
 * @version 4.0.2
 * @source https://unpkg.com/culori@4.0.2/src/lab65/convertLab65ToXyz65.js
 * @license MIT
 */
/** @line 6 */
({ l, a, b, alpha }) => {
	if (l === void 0) l = 0;
	if (a === void 0) a = 0;
	if (b === void 0) b = 0;
	let fy = (l + 16) / 116;
	let fx = a / 500 + fy;
	let fz = fy - b / 200;
	let res = {
		mode: "xyz65",
		x: fn3(fx) * D65.X,
		y: fn3(fy) * D65.Y,
		z: fn3(fz) * D65.Z,
	};
	if (alpha !== void 0) {
		res.alpha = alpha;
	}
	return res;
};
/** @line 6 */
({ l: e, a: t, b: r, alpha: o }) => {
	(e === void 0 && (e = 0), t === void 0 && (t = 0), r === void 0 && (r = 0));
	let n = (e + 16) / 116,
		a = t / 500 + n,
		f = n - r / 200,
		i = { mode: "xyz65", x: Wr(a) * de.X, y: Wr(n) * de.Y, z: Wr(f) * de.Z };
	return (o !== void 0 && (i.alpha = o), i);
};
/** @line 6 */
({ l: e, a, b: t, alpha: r }) => {
	(void 0 === e && (e = 0), void 0 === a && (a = 0), void 0 === t && (t = 0));
	let o = (e + 16) / 116,
		l = a / 500 + o,
		i = o - t / 200,
		n = { mode: "xyz65", x: eW(l) * eB.X, y: eW(o) * eB.Y, z: eW(i) * eB.Z };
	return (void 0 !== r && (n.alpha = r), n);
};
/**
 * @package culori
 * @version 4.0.2
 * @source https://unpkg.com/culori@4.0.2/src/lab65/convertXyz65ToLab65.js
 * @license MIT
 */
/** @line 6 */
({ x, y, z, alpha }) => {
	if (x === void 0) x = 0;
	if (y === void 0) y = 0;
	if (z === void 0) z = 0;
	let f0 = f(x / D65.X);
	let f1 = f(y / D65.Y);
	let f22 = f(z / D65.Z);
	let res = {
		mode: "lab65",
		l: 116 * f1 - 16,
		a: 500 * (f0 - f1),
		b: 200 * (f1 - f22),
	};
	if (alpha !== void 0) {
		res.alpha = alpha;
	}
	return res;
};
/** @line 6 */
({ x: e, y: t, z: r, alpha: o }) => {
	(e === void 0 && (e = 0), t === void 0 && (t = 0), r === void 0 && (r = 0));
	let n = Ur(e / de.X),
		a = Ur(t / de.Y),
		f = Ur(r / de.Z),
		i = { mode: "lab65", l: 116 * a - 16, a: 500 * (n - a), b: 200 * (a - f) };
	return (o !== void 0 && (i.alpha = o), i);
};
/** @line 6 */
({ x: e, y: a, z: t, alpha: r }) => {
	(void 0 === e && (e = 0), void 0 === a && (a = 0), void 0 === t && (t = 0));
	let o = eU(e / eB.X),
		l = eU(a / eB.Y),
		i = { mode: "lab65", l: 116 * l - 16, a: 500 * (o - l), b: 200 * (l - eU(t / eB.Z)) };
	return (void 0 !== r && (i.alpha = r), i);
};
/**
 * @package culori
 * @version 4.0.2
 * @source https://unpkg.com/culori@4.0.2/src/lch/convertLabToLch.js
 * @license MIT
 */
/** @line 8 */
({ l, a, b, alpha }, mode = "lch") => {
	if (a === void 0) a = 0;
	if (b === void 0) b = 0;
	let c2 = Math.sqrt(a * a + b * b);
	let res = { mode, l, c: c2 };
	if (c2) res.h = normalizeHue_default((Math.atan2(b, a) * 180) / Math.PI);
	if (alpha !== void 0) res.alpha = alpha;
	return res;
};
/** @line 8 */
({ l: e, a: t, b: r, alpha: o }, n = "lch") => {
	(t === void 0 && (t = 0), r === void 0 && (r = 0));
	let a = Math.sqrt(t * t + r * r),
		f = { mode: n, l: e, c: a };
	return (a && (f.h = k((Math.atan2(r, t) * 180) / Math.PI)), o !== void 0 && (f.alpha = o), f);
};
/** @line 8 */
({ l: e, a, b: t, alpha: r }, o = "lch") => {
	(void 0 === a && (a = 0), void 0 === t && (t = 0));
	let l = Math.sqrt(a * a + t * t),
		i = { mode: o, l: e, c: l };
	return (l && (i.h = ec((180 * Math.atan2(t, a)) / Math.PI)), void 0 !== r && (i.alpha = r), i);
};
/**
 * @package culori
 * @version 4.0.2
 * @source https://unpkg.com/culori@4.0.2/src/lch/convertLchToLab.js
 * @license MIT
 */
/** @line 6 */
({ l, c: c2, h, alpha }, mode = "lab") => {
	if (h === void 0) h = 0;
	let res = {
		mode,
		l,
		a: c2 ? c2 * Math.cos((h / 180) * Math.PI) : 0,
		b: c2 ? c2 * Math.sin((h / 180) * Math.PI) : 0,
	};
	if (alpha !== void 0) res.alpha = alpha;
	return res;
};
/** @line 6 */
({ l: e, c: t, h: r, alpha: o }, n = "lab") => {
	r === void 0 && (r = 0);
	let a = {
		mode: n,
		l: e,
		a: t ? t * Math.cos((r / 180) * Math.PI) : 0,
		b: t ? t * Math.sin((r / 180) * Math.PI) : 0,
	};
	return (o !== void 0 && (a.alpha = o), a);
};
/** @line 6 */
({ l: e, c: a, h: t, alpha: r }, o = "lab") => {
	void 0 === t && (t = 0);
	let l = {
		mode: o,
		l: e,
		a: a ? a * Math.cos((t / 180) * Math.PI) : 0,
		b: a ? a * Math.sin((t / 180) * Math.PI) : 0,
	};
	return (void 0 !== r && (l.alpha = r), l);
};
/**
 * @package culori
 * @version 4.0.2
 * @source https://unpkg.com/culori@4.0.2/src/lch/parseLch.js
 * @license MIT
 */
/** @line 3 */
(function parseLch(color, parsed) {
	if (!parsed || parsed[0] !== "lch") {
		return void 0;
	}
	const res = { mode: "lch" };
	const [, l, c2, h, alpha] = parsed;
	if (l.type !== Tok.None) {
		if (l.type === Tok.Hue) {
			return void 0;
		}
		res.l = Math.min(Math.max(0, l.value), 100);
	}
	if (c2.type !== Tok.None) {
		res.c = Math.max(0, c2.type === Tok.Number ? c2.value : (c2.value * 150) / 100);
	}
	if (h.type !== Tok.None) {
		if (h.type === Tok.Percentage) {
			return void 0;
		}
		res.h = h.value;
	}
	if (alpha.type !== Tok.None) {
		res.alpha = Math.min(
			1,
			Math.max(0, alpha.type === Tok.Number ? alpha.value : alpha.value / 100),
		);
	}
	return res;
});
/** @line 3 */
(function Ga(e, t) {
	if (!t || t[0] !== "lch") return;
	let r = { mode: "lch" },
		[, o, n, a, f] = t;
	if (o.type !== d.None) {
		if (o.type === d.Hue) return;
		r.l = Math.min(Math.max(0, o.value), 100);
	}
	if (
		(n.type !== d.None &&
			(r.c = Math.max(0, n.type === d.Number ? n.value : (n.value * 150) / 100)),
		a.type !== d.None)
	) {
		if (a.type === d.Percentage) return;
		r.h = a.value;
	}
	return (
		f.type !== d.None &&
			(r.alpha = Math.min(1, Math.max(0, f.type === d.Number ? f.value : f.value / 100))),
		r
	);
});
/**
 * @package culori
 * @version 4.0.2
 * @source https://unpkg.com/culori@4.0.2/src/lchuv/convertLchuvToLuv.js
 * @license MIT
 */
/** @line 1 */
({ l, c: c2, h, alpha }) => {
	if (h === void 0) h = 0;
	let res = {
		mode: "luv",
		l,
		u: c2 ? c2 * Math.cos((h / 180) * Math.PI) : 0,
		v: c2 ? c2 * Math.sin((h / 180) * Math.PI) : 0,
	};
	if (alpha !== void 0) {
		res.alpha = alpha;
	}
	return res;
};
/** @line 1 */
({ l: e, c: t, h: r, alpha: o }) => {
	r === void 0 && (r = 0);
	let n = {
		mode: "luv",
		l: e,
		u: t ? t * Math.cos((r / 180) * Math.PI) : 0,
		v: t ? t * Math.sin((r / 180) * Math.PI) : 0,
	};
	return (o !== void 0 && (n.alpha = o), n);
};
/** @line 1 */
({ l: e, c: a, h: t, alpha: r }) => {
	void 0 === t && (t = 0);
	let o = {
		mode: "luv",
		l: e,
		u: a ? a * Math.cos((t / 180) * Math.PI) : 0,
		v: a ? a * Math.sin((t / 180) * Math.PI) : 0,
	};
	return (void 0 !== r && (o.alpha = r), o);
};
/**
 * @package culori
 * @version 4.0.2
 * @source https://unpkg.com/culori@4.0.2/src/lchuv/convertLuvToLchuv.js
 * @license MIT
 */
/** @line 3 */
({ l, u, v, alpha }) => {
	if (u === void 0) u = 0;
	if (v === void 0) v = 0;
	let c2 = Math.sqrt(u * u + v * v);
	let res = {
		mode: "lchuv",
		l,
		c: c2,
	};
	if (c2) {
		res.h = normalizeHue_default((Math.atan2(v, u) * 180) / Math.PI);
	}
	if (alpha !== void 0) {
		res.alpha = alpha;
	}
	return res;
};
/** @line 3 */
({ l: e, u: t, v: r, alpha: o }) => {
	(t === void 0 && (t = 0), r === void 0 && (r = 0));
	let n = Math.sqrt(t * t + r * r),
		a = { mode: "lchuv", l: e, c: n };
	return (n && (a.h = k((Math.atan2(r, t) * 180) / Math.PI)), o !== void 0 && (a.alpha = o), a);
};
/** @line 3 */
({ l: e, u: a, v: t, alpha: r }) => {
	(void 0 === a && (a = 0), void 0 === t && (t = 0));
	let o = Math.sqrt(a * a + t * t),
		l = { mode: "lchuv", l: e, c: o };
	return (o && (l.h = ec((180 * Math.atan2(t, a)) / Math.PI)), void 0 !== r && (l.alpha = r), l);
};
/**
 * @package culori
 * @version 4.0.2
 * @source https://unpkg.com/culori@4.0.2/src/lrgb/convertLrgbToRgb.js
 * @license MIT
 */
/** @line 1 */
(c2 = 0) => {
	const abs3 = Math.abs(c2);
	if (abs3 > 31308e-7) {
		return (Math.sign(c2) || 1) * (1.055 * Math.pow(abs3, 1 / 2.4) - 0.055);
	}
	return c2 * 12.92;
};
/** @line 1 */
(e = 0) => {
	let t = Math.abs(e);
	return t > 0.0031308
		? (Math.sign(e) || 1) * (1.055 * Math.pow(t, 0.4166666666666667) - 0.055)
		: e * 12.92;
};
/** @line 1 */
(e = 0) => {
	let a = Math.abs(e);
	return a > 0.0031308 ? (Math.sign(e) || 1) * (1.055 * Math.pow(a, 1 / 2.4) - 0.055) : 12.92 * e;
};
/** @line 9 */
({ r: r2, g, b, alpha }, mode = "rgb") => {
	let res = {
		mode,
		r: fn2(r2),
		g: fn2(g),
		b: fn2(b),
	};
	if (alpha !== void 0) res.alpha = alpha;
	return res;
};
/** @line 9 */
({ r: e, g: t, b: r, alpha: o }, n = "rgb") => {
	let a = { mode: n, r: Yr(e), g: Yr(t), b: Yr(r) };
	return (o !== void 0 && (a.alpha = o), a);
};
/** @line 9 */
({ r: e, g: a, b: t, alpha: r }, o = "rgb") => {
	let l = { mode: o, r: es(e), g: es(a), b: es(t) };
	return (void 0 !== r && (l.alpha = r), l);
};
/**
 * @package culori
 * @version 4.0.2
 * @source https://unpkg.com/culori@4.0.2/src/lrgb/convertRgbToLrgb.js
 * @license MIT
 */
/** @line 1 */
(c2 = 0) => {
	const abs3 = Math.abs(c2);
	if (abs3 <= 0.04045) {
		return c2 / 12.92;
	}
	return (Math.sign(c2) || 1) * Math.pow((abs3 + 0.055) / 1.055, 2.4);
};
/** @line 1 */
(e = 0) => {
	let t = Math.abs(e);
	return t <= 0.04045 ? e / 12.92 : (Math.sign(e) || 1) * Math.pow((t + 0.055) / 1.055, 2.4);
};
/** @line 9 */
({ r: r2, g, b, alpha }) => {
	let res = {
		mode: "lrgb",
		r: fn(r2),
		g: fn(g),
		b: fn(b),
	};
	if (alpha !== void 0) res.alpha = alpha;
	return res;
};
/** @line 9 */
({ r: e, g: t, b: r, alpha: o }) => {
	let n = { mode: "lrgb", r: jr(e), g: jr(t), b: jr(r) };
	return (o !== void 0 && (n.alpha = o), n);
};
/** @line 9 */
({ r: e, g: a, b: t, alpha: r }) => {
	let o = { mode: "lrgb", r: ed(e), g: ed(a), b: ed(t) };
	return (void 0 !== r && (o.alpha = r), o);
};
/**
 * @package culori
 * @version 4.0.2
 * @source https://unpkg.com/culori@4.0.2/src/luv/convertLuvToXyz50.js
 * @license MIT
 */
/** @line 10 */
({ l, u, v, alpha }) => {
	if (l === void 0) l = 0;
	if (l === 0) {
		return { mode: "xyz50", x: 0, y: 0, z: 0 };
	}
	if (u === void 0) u = 0;
	if (v === void 0) v = 0;
	let up = u / (13 * l) + un2;
	let vp = v / (13 * l) + vn2;
	let y = D50.Y * (l <= 8 ? l / k3 : Math.pow((l + 16) / 116, 3));
	let x = (y * (9 * up)) / (4 * vp);
	let z = (y * (12 - 3 * up - 20 * vp)) / (4 * vp);
	let res = { mode: "xyz50", x, y, z };
	if (alpha !== void 0) {
		res.alpha = alpha;
	}
	return res;
};
/** @line 10 */
({ l: e, u: t, v: r, alpha: o }) => {
	if ((e === void 0 && (e = 0), e === 0)) return { mode: "xyz50", x: 0, y: 0, z: 0 };
	(t === void 0 && (t = 0), r === void 0 && (r = 0));
	let n = t / (13 * e) + rf,
		a = r / (13 * e) + of,
		f = w.Y * (e <= 8 ? e / ue : Math.pow((e + 16) / 116, 3)),
		i = (f * (9 * n)) / (4 * a),
		l = (f * (12 - 3 * n - 20 * a)) / (4 * a),
		m = { mode: "xyz50", x: i, y: f, z: l };
	return (o !== void 0 && (m.alpha = o), m);
};
/** @line 10 */
({ l: e, u: a, v: t, alpha: r }) => {
	if ((void 0 === e && (e = 0), 0 === e)) return { mode: "xyz50", x: 0, y: 0, z: 0 };
	(void 0 === a && (a = 0), void 0 === t && (t = 0));
	let o = a / (13 * e) + a3,
		l = t / (13 * e) + a6,
		i = eF.Y * (e <= 8 ? e / aO : Math.pow((e + 16) / 116, 3)),
		n = { mode: "xyz50", x: (9 * o * i) / (4 * l), y: i, z: (i * (12 - 3 * o - 20 * l)) / (4 * l) };
	return (void 0 !== r && (n.alpha = r), n);
};
/**
 * @package culori
 * @version 4.0.2
 * @source https://unpkg.com/culori@4.0.2/src/luv/convertXyz50ToLuv.js
 * @license MIT
 */
/** @line 12 */
({ x, y, z, alpha }) => {
	if (x === void 0) x = 0;
	if (y === void 0) y = 0;
	if (z === void 0) z = 0;
	let l = l_fn(y / D50.Y);
	let u = u_fn(x, y, z);
	let v = v_fn(x, y, z);
	if (!isFinite(u) || !isFinite(v)) {
		l = u = v = 0;
	} else {
		u = 13 * l * (u - un);
		v = 13 * l * (v - vn);
	}
	let res = {
		mode: "luv",
		l,
		u,
		v,
	};
	if (alpha !== void 0) {
		res.alpha = alpha;
	}
	return res;
};
/** @line 12 */
({ x: e, y: t, z: r, alpha: o }) => {
	(e === void 0 && (e = 0), t === void 0 && (t = 0), r === void 0 && (r = 0));
	let n = Qa(t / w.Y),
		a = Ln(e, t, r),
		f = Rn(e, t, r);
	!isFinite(a) || !isFinite(f)
		? (n = a = f = 0)
		: ((a = 13 * n * (a - Ua)), (f = 13 * n * (f - Ka)));
	let i = { mode: "luv", l: n, u: a, v: f };
	return (o !== void 0 && (i.alpha = o), i);
};
/** @line 12 */
({ x: e, y: a, z: t, alpha: r }) => {
	let o;
	(void 0 === e && (e = 0), void 0 === a && (a = 0), void 0 === t && (t = 0));
	let l = (o = a / eF.Y) <= aC ? aO * o : 116 * Math.cbrt(o) - 16,
		i = aV(e, a, t),
		n = a0(e, a, t);
	isFinite(i) && isFinite(n) ? ((i = 13 * l * (i - a1)), (n = 13 * l * (n - a2))) : (l = i = n = 0);
	let h = { mode: "luv", l, u: i, v: n };
	return (void 0 !== r && (h.alpha = r), h);
};
/**
 * @package culori
 * @version 4.0.2
 * @source https://unpkg.com/culori@4.0.2/src/map.js
 * @license MIT
 */
/** @line 5 */
(fn5, mode = "rgb", preserve_mode = false) => {
	let channels = mode ? getMode(mode).channels : null;
	let conv = mode ? converter_default(mode) : prepare_default;
	return (color) => {
		let conv_color = conv(color);
		if (!conv_color) {
			return void 0;
		}
		let res = (channels || getMode(conv_color.mode).channels).reduce(
			(res2, ch) => {
				let v = fn5(conv_color[ch], ch, conv_color, mode);
				if (v !== void 0 && !isNaN(v)) {
					res2[ch] = v;
				}
				return res2;
			},
			{ mode: conv_color.mode },
		);
		if (!preserve_mode) {
			return res;
		}
		let prep = prepare_default(color);
		if (prep && prep.mode !== res.mode) {
			return converter_default(prep.mode)(res);
		}
		return res;
	};
};
/** @line 5 */
(e, t = "rgb", r = !1) => {
	let o = t ? R(t).channels : null,
		n = t ? v(t) : P;
	return (a) => {
		let f = n(a);
		if (!f) return;
		let i = (o || R(f.mode).channels).reduce(
			(m, u) => {
				let s = e(f[u], u, f, t);
				return (s !== void 0 && !isNaN(s) && (m[u] = s), m);
			},
			{ mode: f.mode },
		);
		if (!r) return i;
		let l = P(a);
		return l && l.mode !== i.mode ? v(l.mode)(i) : i;
	};
};
/** @line 5 */
(e, a = "rgb", t = !1) => {
	let r = a ? q(a).channels : null,
		o = a ? z(a) : x;
	return (l) => {
		let i = o(l);
		if (!i) return;
		let n = (r || q(i.mode).channels).reduce(
			(t, r) => {
				let o = e(i[r], r, i, a);
				return (void 0 === o || isNaN(o) || (t[r] = o), t);
			},
			{ mode: i.mode },
		);
		if (!t) return n;
		let h = x(l);
		return h && h.mode !== n.mode ? z(h.mode)(n) : n;
	};
};
/** @line 8 */
(color) => {
	let conv_color = conv(color);
	if (!conv_color) {
		return void 0;
	}
	let res = (channels || getMode(conv_color.mode).channels).reduce(
		(res2, ch) => {
			let v = fn5(conv_color[ch], ch, conv_color, mode);
			if (v !== void 0 && !isNaN(v)) {
				res2[ch] = v;
			}
			return res2;
		},
		{ mode: conv_color.mode },
	);
	if (!preserve_mode) {
		return res;
	}
	let prep = prepare_default(color);
	if (prep && prep.mode !== res.mode) {
		return converter_default(prep.mode)(res);
	}
	return res;
};
/** @line 8 */
(a) => {
	let f = n(a);
	if (!f) return;
	let i = (o || R(f.mode).channels).reduce(
		(m, u) => {
			let s = e(f[u], u, f, t);
			return (s !== void 0 && !isNaN(s) && (m[u] = s), m);
		},
		{ mode: f.mode },
	);
	if (!r) return i;
	let l = P(a);
	return l && l.mode !== i.mode ? v(l.mode)(i) : i;
};
/** @line 8 */
(l) => {
	let i = o(l);
	if (!i) return;
	let n = (r || q(i.mode).channels).reduce(
		(t, r) => {
			let o = e(i[r], r, i, a);
			return (void 0 === o || isNaN(o) || (t[r] = o), t);
		},
		{ mode: i.mode },
	);
	if (!t) return n;
	let h = x(l);
	return h && h.mode !== n.mode ? z(h.mode)(n) : n;
};
/** @line 14 */
(res2, ch) => {
	let v = fn5(conv_color[ch], ch, conv_color, mode);
	if (v !== void 0 && !isNaN(v)) {
		res2[ch] = v;
	}
	return res2;
};
/** @line 14 */
(m, u) => {
	let s = e(f[u], u, f, t);
	return (s !== void 0 && !isNaN(s) && (m[u] = s), m);
};
/** @line 14 */
(t, r) => {
	let o = e(i[r], r, i, a);
	return (void 0 === o || isNaN(o) || (t[r] = o), t);
};
/** @line 41 */
(v, ch, c2) => {
	if (ch !== "alpha" && c2.alpha !== 0) {
		return (v || 0) / (c2.alpha !== void 0 ? c2.alpha : 1);
	}
	return v;
};
/**
 * @package culori
 * @version 4.0.2
 * @source https://unpkg.com/culori@4.0.2/src/modes.js
 * @license MIT
 */
/** @line 11 */
(definition29) => {
	converters[definition29.mode] = {
		...converters[definition29.mode],
		...definition29.toMode,
	};
	Object.keys(definition29.fromMode || {}).forEach((k4) => {
		if (!converters[k4]) {
			converters[k4] = {};
		}
		converters[k4][definition29.mode] = definition29.fromMode[k4];
	});
	if (!definition29.ranges) {
		definition29.ranges = {};
	}
	if (!definition29.difference) {
		definition29.difference = {};
	}
	definition29.channels.forEach((channel) => {
		if (definition29.ranges[channel] === void 0) {
			definition29.ranges[channel] = [0, 1];
		}
		if (!definition29.interpolate[channel]) {
			throw new Error(`Missing interpolator for: ${channel}`);
		}
		if (typeof definition29.interpolate[channel] === "function") {
			definition29.interpolate[channel] = {
				use: definition29.interpolate[channel],
			};
		}
		if (!definition29.interpolate[channel].fixup) {
			definition29.interpolate[channel].fixup = identity;
		}
	});
	modes[definition29.mode] = definition29;
	(definition29.parse || []).forEach((parser) => {
		useParser(parser, definition29.mode);
	});
	return converter_default(definition29.mode);
};
/** @line 11 */
(e) => (
	(K[e.mode] = { ...K[e.mode], ...e.toMode }),
	Object.keys(e.fromMode || {}).forEach((t) => {
		(K[t] || (K[t] = {}), (K[t][e.mode] = e.fromMode[t]));
	}),
	e.ranges || (e.ranges = {}),
	e.difference || (e.difference = {}),
	e.channels.forEach((t) => {
		if ((e.ranges[t] === void 0 && (e.ranges[t] = [0, 1]), !e.interpolate[t]))
			throw new Error(`Missing interpolator for: ${t}`);
		(typeof e.interpolate[t] == "function" && (e.interpolate[t] = { use: e.interpolate[t] }),
			e.interpolate[t].fixup || (e.interpolate[t].fixup = C0));
	}),
	(Qo[e.mode] = e),
	(e.parse || []).forEach((t) => {
		Ar(t, e.mode);
	}),
	v(e.mode)
);
/** @line 11 */
(e) => (
	(k[e.mode] = { ...k[e.mode], ...e.toMode }),
	Object.keys(e.fromMode || {}).forEach((a) => {
		(k[a] || (k[a] = {}), (k[a][e.mode] = e.fromMode[a]));
	}),
	e.ranges || (e.ranges = {}),
	e.difference || (e.difference = {}),
	e.channels.forEach((a) => {
		if ((void 0 === e.ranges[a] && (e.ranges[a] = [0, 1]), !e.interpolate[a]))
			throw Error(`Missing interpolator for: ${a}`);
		("function" == typeof e.interpolate[a] && (e.interpolate[a] = { use: e.interpolate[a] }),
			e.interpolate[a].fixup || (e.interpolate[a].fixup = P));
	}),
	(w[e.mode] = e),
	(e.parse || []).forEach((a) => {
		R(a, e.mode);
	}),
	z(e.mode)
);
/** @line 17 */
(k4) => {
	if (!converters[k4]) {
		converters[k4] = {};
	}
	converters[k4][definition29.mode] = definition29.fromMode[k4];
};
/** @line 33 */
(channel) => {
	if (definition29.ranges[channel] === void 0) {
		definition29.ranges[channel] = [0, 1];
	}
	if (!definition29.interpolate[channel]) {
		throw new Error(`Missing interpolator for: ${channel}`);
	}
	if (typeof definition29.interpolate[channel] === "function") {
		definition29.interpolate[channel] = {
			use: definition29.interpolate[channel],
		};
	}
	if (!definition29.interpolate[channel].fixup) {
		definition29.interpolate[channel].fixup = identity;
	}
};
/** @line 33 */
(t) => {
	if ((e.ranges[t] === void 0 && (e.ranges[t] = [0, 1]), !e.interpolate[t]))
		throw new Error(`Missing interpolator for: ${t}`);
	(typeof e.interpolate[t] == "function" && (e.interpolate[t] = { use: e.interpolate[t] }),
		e.interpolate[t].fixup || (e.interpolate[t].fixup = C0));
};
/** @line 33 */
(a) => {
	if ((void 0 === e.ranges[a] && (e.ranges[a] = [0, 1]), !e.interpolate[a]))
		throw Error(`Missing interpolator for: ${a}`);
	("function" == typeof e.interpolate[a] && (e.interpolate[a] = { use: e.interpolate[a] }),
		e.interpolate[a].fixup || (e.interpolate[a].fixup = P));
};
/** @line 64 */
(parser, mode) => {
	if (typeof parser === "string") {
		if (!mode) {
			throw new Error(`'mode' required when 'parser' is a string`);
		}
		colorProfiles[parser] = mode;
	} else if (typeof parser === "function") {
		if (parsers.indexOf(parser) < 0) {
			parsers.push(parser);
		}
	}
};
/** @line 64 */
(e, t) => {
	if (typeof e == "string") {
		if (!t) throw new Error("'mode' required when 'parser' is a string");
		jt[e] = t;
	} else typeof e == "function" && Me.indexOf(e) < 0 && Me.push(e);
};
/** @line 64 */
(e, a) => {
	if ("string" == typeof e) {
		if (!a) throw Error("'mode' required when 'parser' is a string");
		T[e] = a;
	} else "function" == typeof e && 0 > $.indexOf(e) && $.push(e);
};
/** @line 77 */
(parser) => {
	if (typeof parser === "string") {
		delete colorProfiles[parser];
	} else if (typeof parser === "function") {
		const idx = parsers.indexOf(parser);
		if (idx > 0) {
			parsers.splice(idx, 1);
		}
	}
};
/** @line 77 */
(e) => {
	if (typeof e == "string") delete jt[e];
	else if (typeof e == "function") {
		let t = Me.indexOf(e);
		t > 0 && Me.splice(t, 1);
	}
};
/** @line 77 */
(e) => {
	if ("string" == typeof e) delete T[e];
	else if ("function" == typeof e) {
		let a = $.indexOf(e);
		a > 0 && $.splice(a, 1);
	}
};
/**
 * @package culori
 * @version 4.0.2
 * @source https://unpkg.com/culori@4.0.2/src/nearest.js
 * @license MIT
 */
/** @line 11 */
(colors, metric = differenceEuclidean(), accessor = (d) => d) => {
	let arr = colors.map((c2, idx) => ({ color: accessor(c2), i: idx }));
	return (color, n = 1, τ = Infinity) => {
		if (isFinite(n)) {
			n = Math.max(1, Math.min(n, arr.length - 1));
		}
		arr.forEach((c2) => {
			c2.d = metric(color, c2.color);
		});
		return arr
			.sort((a, b) => a.d - b.d)
			.slice(0, n)
			.filter((c2) => c2.d < τ)
			.map((c2) => colors[c2.i]);
	};
};
/** @line 11 */
(e, t = fe(), r = (o) => o) => {
	let o = e.map((n, a) => ({ color: r(n), i: a }));
	return (n, a = 1, f = 1 / 0) => (
		isFinite(a) && (a = Math.max(1, Math.min(a, o.length - 1))),
		o.forEach((i) => {
			i.d = t(n, i.color);
		}),
		o
			.sort((i, l) => i.d - l.d)
			.slice(0, a)
			.filter((i) => i.d < f)
			.map((i) => e[i.i])
	);
};
/** @line 13 */
(color, n = 1, τ = Infinity) => {
	if (isFinite(n)) {
		n = Math.max(1, Math.min(n, arr.length - 1));
	}
	arr.forEach((c2) => {
		c2.d = metric(color, c2.color);
	});
	return arr
		.sort((a, b) => a.d - b.d)
		.slice(0, n)
		.filter((c2) => c2.d < τ)
		.map((c2) => colors[c2.i]);
};
/** @line 13 */
(n, a = 1, f = 1 / 0) => (
	isFinite(a) && (a = Math.max(1, Math.min(a, o.length - 1))),
	o.forEach((i) => {
		i.d = t(n, i.color);
	}),
	o
		.sort((i, l) => i.d - l.d)
		.slice(0, a)
		.filter((i) => i.d < f)
		.map((i) => e[i.i])
);
/**
 * @package culori
 * @version 4.0.2
 * @source https://unpkg.com/culori@4.0.2/src/okhsl/convertOkhslToOklab.js
 * @license MIT
 */
/** @line 28 */
(function Ue(e) {
	let t = e.h !== void 0 ? e.h : 0,
		r = e.s !== void 0 ? e.s : 0,
		o = e.l !== void 0 ? e.l : 0,
		n = { mode: "oklab", l: He(o) };
	if ((e.alpha !== void 0 && (n.alpha = e.alpha), !r || o === 1)) return ((n.a = n.b = 0), n);
	let a = Math.cos((t / 180) * Math.PI),
		f = Math.sin((t / 180) * Math.PI),
		[i, l, m] = ur(n.l, a, f),
		u,
		s,
		h,
		c;
	r < 0.8
		? ((u = 1.25 * r), (s = 0), (h = 0.8 * i), (c = 1 - h / l))
		: ((u = 5 * (r - 0.8)), (s = l), (h = (0.2 * l * l * 1.25 * 1.25) / i), (c = 1 - h / (m - l)));
	let b = s + (u * h) / (1 - c * u);
	return ((n.a = b * a), (n.b = b * f), n);
});
/** @line 28 */
(function tu(e) {
	let a,
		t,
		r,
		o,
		l = void 0 !== e.h ? e.h : 0,
		i = void 0 !== e.s ? e.s : 0,
		n = void 0 !== e.l ? e.l : 0,
		h = { mode: "oklab", l: tl(n) };
	if ((void 0 !== e.alpha && (h.alpha = e.alpha), !i || 1 === n)) return ((h.a = h.b = 0), h);
	let d = Math.cos((l / 180) * Math.PI),
		u = Math.sin((l / 180) * Math.PI),
		[p, s, b] = th(h.l, d, u);
	i < 0.8
		? ((a = 1.25 * i), (t = 0), (o = 1 - (r = 0.8 * p) / s))
		: ((a = 5 * (i - 0.8)), (t = s), (o = 1 - (r = (0.2 * s * s * 1.25 * 1.25) / p) / (b - s)));
	let f = t + (a * r) / (1 - o * a);
	return ((h.a = f * d), (h.b = f * u), h);
});
/**
 * @package culori
 * @version 4.0.2
 * @source https://unpkg.com/culori@4.0.2/src/okhsl/convertOklabToOkhsl.js
 * @license MIT
 */
/** @line 29 */
(function We(e) {
	let t = e.l !== void 0 ? e.l : 0,
		r = e.a !== void 0 ? e.a : 0,
		o = e.b !== void 0 ? e.b : 0,
		n = { mode: "okhsl", l: Tt(t) };
	e.alpha !== void 0 && (n.alpha = e.alpha);
	let a = Math.sqrt(r * r + o * o);
	if (!a) return ((n.s = 0), n);
	let [f, i, l] = ur(t, r / a, o / a),
		m;
	if (a < i) {
		let u = 0,
			s = 0.8 * f,
			h = 1 - s / i;
		m = ((a - u) / (s + h * (a - u))) * 0.8;
	} else {
		let u = i,
			s = (0.2 * i * i * 1.25 * 1.25) / f,
			h = 1 - s / (l - i);
		m = 0.8 + 0.2 * ((a - u) / (s + h * (a - u)));
	}
	return (m && ((n.s = m), (n.h = k((Math.atan2(o, r) * 180) / Math.PI))), n);
});
/** @line 29 */
(function td(e) {
	let a,
		t = void 0 !== e.l ? e.l : 0,
		r = void 0 !== e.a ? e.a : 0,
		o = void 0 !== e.b ? e.b : 0,
		l = { mode: "okhsl", l: to(t) };
	void 0 !== e.alpha && (l.alpha = e.alpha);
	let i = Math.sqrt(r * r + o * o);
	if (!i) return ((l.s = 0), l);
	let [n, h, d] = th(t, r / i, o / i);
	if (i < h) {
		let e = 0.8 * n;
		a = ((i - 0) / (e + (1 - e / h) * (i - 0))) * 0.8;
	} else {
		let e = (0.2 * h * h * 1.25 * 1.25) / n;
		a = 0.8 + 0.2 * ((i - h) / (e + (1 - e / (d - h)) * (i - h)));
	}
	return (a && ((l.s = a), (l.h = ec((180 * Math.atan2(o, r)) / Math.PI))), l);
});
/**
 * @package culori
 * @version 4.0.2
 * @source https://unpkg.com/culori@4.0.2/src/okhsl/helpers.js
 * @license MIT
 */
/** @line 28 */
(function toe(x) {
	const k_1 = 0.206;
	const k_2 = 0.03;
	const k_3 = (1 + k_1) / (1 + k_2);
	return 0.5 * (k_3 * x - k_1 + Math.sqrt((k_3 * x - k_1) * (k_3 * x - k_1) + 4 * k_2 * k_3 * x));
});
/** @line 28 */
(function Tt(e) {
	let o = 1.170873786407767;
	return 0.5 * (o * e - 0.206 + Math.sqrt((o * e - 0.206) * (o * e - 0.206) + 4 * 0.03 * o * e));
});
/** @line 28 */
(function to(e) {
	return (
		0.5 *
		((1.206 / 1.03) * e -
			0.206 +
			Math.sqrt(
				((1.206 / 1.03) * e - 0.206) * ((1.206 / 1.03) * e - 0.206) + (1.206 / 1.03) * 0.12 * e,
			))
	);
});
/** @line 40 */
(function toe_inv(x) {
	const k_1 = 0.206;
	const k_2 = 0.03;
	const k_3 = (1 + k_1) / (1 + k_2);
	return (x * x + k_1 * x) / (k_3 * (x + k_2));
});
/** @line 50 */
(function compute_max_saturation(a, b) {
	let k0, k1, k22, k32, k4, wl, wm, ws;
	if (-1.88170328 * a - 0.80936493 * b > 1) {
		k0 = 1.19086277;
		k1 = 1.76576728;
		k22 = 0.59662641;
		k32 = 0.75515197;
		k4 = 0.56771245;
		wl = 4.0767416621;
		wm = -3.3077115913;
		ws = 0.2309699292;
	} else if (1.81444104 * a - 1.19445276 * b > 1) {
		k0 = 0.73956515;
		k1 = -0.45954404;
		k22 = 0.08285427;
		k32 = 0.1254107;
		k4 = 0.14503204;
		wl = -1.2684380046;
		wm = 2.6097574011;
		ws = -0.3413193965;
	} else {
		k0 = 1.35733652;
		k1 = -915799e-8;
		k22 = -1.1513021;
		k32 = -0.50559606;
		k4 = 692167e-8;
		wl = -0.0041960863;
		wm = -0.7034186147;
		ws = 1.707614701;
	}
	let S = k0 + k1 * a + k22 * b + k32 * a * a + k4 * a * b;
	let k_l = 0.3963377774 * a + 0.2158037573 * b;
	let k_m = -0.1055613458 * a - 0.0638541728 * b;
	let k_s = -0.0894841775 * a - 1.291485548 * b;
	{
		let l_ = 1 + S * k_l;
		let m_ = 1 + S * k_m;
		let s_ = 1 + S * k_s;
		let l = l_ * l_ * l_;
		let m = m_ * m_ * m_;
		let s = s_ * s_ * s_;
		let l_dS = 3 * k_l * l_ * l_;
		let m_dS = 3 * k_m * m_ * m_;
		let s_dS = 3 * k_s * s_ * s_;
		let l_dS2 = 6 * k_l * k_l * l_;
		let m_dS2 = 6 * k_m * k_m * m_;
		let s_dS2 = 6 * k_s * k_s * s_;
		let f3 = wl * l + wm * m + ws * s;
		let f1 = wl * l_dS + wm * m_dS + ws * s_dS;
		let f22 = wl * l_dS2 + wm * m_dS2 + ws * s_dS2;
		S = S - (f3 * f1) / (f1 * f1 - 0.5 * f3 * f22);
	}
	return S;
});
/** @line 50 */
(function hf(e, t) {
	let r, o, n, a, f, i, l, m;
	-1.88170328 * e - 0.80936493 * t > 1
		? ((r = 1.19086277),
			(o = 1.76576728),
			(n = 0.59662641),
			(a = 0.75515197),
			(f = 0.56771245),
			(i = 4.0767416621),
			(l = -3.3077115913),
			(m = 0.2309699292))
		: 1.81444104 * e - 1.19445276 * t > 1
			? ((r = 0.73956515),
				(o = -0.45954404),
				(n = 0.08285427),
				(a = 0.1254107),
				(f = 0.14503204),
				(i = -1.2684380046),
				(l = 2.6097574011),
				(m = -0.3413193965))
			: ((r = 1.35733652),
				(o = -0.00915799),
				(n = -1.1513021),
				(a = -0.50559606),
				(f = 0.00692167),
				(i = -0.0041960863),
				(l = -0.7034186147),
				(m = 1.707614701));
	let u = r + o * e + n * t + a * e * e + f * e * t,
		s = 0.3963377774 * e + 0.2158037573 * t,
		h = -0.1055613458 * e - 0.0638541728 * t,
		c = -0.0894841775 * e - 1.291485548 * t;
	{
		let b = 1 + u * s,
			M = 1 + u * h,
			g = 1 + u * c,
			z = b * b * b,
			L = M * M * M,
			S = g * g * g,
			C = 3 * s * b * b,
			$ = 3 * h * M * M,
			O = 3 * c * g * g,
			E = 6 * s * s * b,
			he = 6 * h * h * M,
			le = 6 * c * c * g,
			Z = i * z + l * L + m * S,
			Q = i * C + l * $ + m * O,
			be = i * E + l * he + m * le;
		u = u - (Z * Q) / (Q * Q - 0.5 * Z * be);
	}
	return u;
});
/** @line 126 */
(function find_cusp(a, b) {
	let S_cusp = compute_max_saturation(a, b);
	let rgb5 = convertOklabToLrgb_default({ l: 1, a: S_cusp * a, b: S_cusp * b });
	let L_cusp = Math.cbrt(1 / Math.max(rgb5.r, rgb5.g, rgb5.b));
	let C_cusp = L_cusp * S_cusp;
	return [L_cusp, C_cusp];
});
/** @line 126 */
(function Mo(e, t) {
	let r = hf(e, t),
		o = U({ l: 1, a: r * e, b: r * t }),
		n = Math.cbrt(1 / Math.max(o.r, o.g, o.b)),
		a = n * r;
	return [n, a];
});
/** @line 126 */
(function ti(e, a) {
	let t,
		r,
		o,
		l,
		i,
		n,
		h,
		d,
		u,
		p,
		s,
		b,
		f,
		v,
		c,
		g,
		M,
		m =
			(-1.88170328 * e - 0.80936493 * a > 1
				? ((t = 1.19086277),
					(r = 1.76576728),
					(o = 0.59662641),
					(l = 0.75515197),
					(i = 0.56771245),
					(n = 4.0767416621),
					(h = -3.3077115913),
					(d = 0.2309699292))
				: 1.81444104 * e - 1.19445276 * a > 1
					? ((t = 0.73956515),
						(r = -0.45954404),
						(o = 0.08285427),
						(l = 0.1254107),
						(i = 0.14503204),
						(n = -1.2684380046),
						(h = 2.6097574011),
						(d = -0.3413193965))
					: ((t = 1.35733652),
						(r = -0.00915799),
						(o = -1.1513021),
						(l = -0.50559606),
						(i = 0.00692167),
						(n = -0.0041960863),
						(h = -0.7034186147),
						(d = 1.707614701)),
			(u = t + r * e + o * a + l * e * e + i * e * a),
			(p = 0.3963377774 * e + 0.2158037573 * a),
			(s = -0.1055613458 * e - 0.0638541728 * a),
			(b = -0.0894841775 * e - 1.291485548 * a),
			(g =
				n * ((f = 1 + u * p) * f * f) +
				h * ((v = 1 + u * s) * v * v) +
				d * ((c = 1 + u * b) * c * c)),
			(u -=
				(g * (M = 3 * p * f * f * n + 3 * s * v * v * h + 3 * b * c * c * d)) /
				(M * M - 0.5 * g * (6 * p * p * f * n + 6 * s * s * v * h + 6 * b * b * c * d)))),
		y = tt({ l: 1, a: m * e, b: m * a }),
		x = Math.cbrt(1 / Math.max(y.r, y.g, y.b));
	return [x, x * m];
});
/** @line 142 */
(function find_gamut_intersection(a, b, L1, C12, L0, cusp = null) {
	if (!cusp) {
		cusp = find_cusp(a, b);
	}
	let t;
	if ((L1 - L0) * cusp[1] - (cusp[0] - L0) * C12 <= 0) {
		t = (cusp[1] * L0) / (C12 * cusp[0] + cusp[1] * (L0 - L1));
	} else {
		t = (cusp[1] * (L0 - 1)) / (C12 * (cusp[0] - 1) + cusp[1] * (L0 - L1));
		{
			let dL = L1 - L0;
			let dC = C12;
			let k_l = 0.3963377774 * a + 0.2158037573 * b;
			let k_m = -0.1055613458 * a - 0.0638541728 * b;
			let k_s = -0.0894841775 * a - 1.291485548 * b;
			let l_dt = dL + dC * k_l;
			let m_dt = dL + dC * k_m;
			let s_dt = dL + dC * k_s;
			{
				let L = L0 * (1 - t) + t * L1;
				let C = t * C12;
				let l_ = L + C * k_l;
				let m_ = L + C * k_m;
				let s_ = L + C * k_s;
				let l = l_ * l_ * l_;
				let m = m_ * m_ * m_;
				let s = s_ * s_ * s_;
				let ldt = 3 * l_dt * l_ * l_;
				let mdt = 3 * m_dt * m_ * m_;
				let sdt = 3 * s_dt * s_ * s_;
				let ldt2 = 6 * l_dt * l_dt * l_;
				let mdt2 = 6 * m_dt * m_dt * m_;
				let sdt2 = 6 * s_dt * s_dt * s_;
				let r2 = 4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s - 1;
				let r1 = 4.0767416621 * ldt - 3.3077115913 * mdt + 0.2309699292 * sdt;
				let r22 = 4.0767416621 * ldt2 - 3.3077115913 * mdt2 + 0.2309699292 * sdt2;
				let u_r = r1 / (r1 * r1 - 0.5 * r2 * r22);
				let t_r = -r2 * u_r;
				let g = -1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s - 1;
				let g1 = -1.2684380046 * ldt + 2.6097574011 * mdt - 0.3413193965 * sdt;
				let g2 = -1.2684380046 * ldt2 + 2.6097574011 * mdt2 - 0.3413193965 * sdt2;
				let u_g = g1 / (g1 * g1 - 0.5 * g * g2);
				let t_g = -g * u_g;
				let b2 = -0.0041960863 * l - 0.7034186147 * m + 1.707614701 * s - 1;
				let b1 = -0.0041960863 * ldt - 0.7034186147 * mdt + 1.707614701 * sdt;
				let b22 = -0.0041960863 * ldt2 - 0.7034186147 * mdt2 + 1.707614701 * sdt2;
				let u_b = b1 / (b1 * b1 - 0.5 * b2 * b22);
				let t_b = -b2 * u_b;
				t_r = u_r >= 0 ? t_r : 1e6;
				t_g = u_g >= 0 ? t_g : 1e6;
				t_b = u_b >= 0 ? t_b : 1e6;
				t += Math.min(t_r, Math.min(t_g, t_b));
			}
		}
	}
	return t;
});
/** @line 142 */
(function bf(e, t, r, o, n, a = null) {
	a || (a = Mo(e, t));
	let f;
	if ((r - n) * a[1] - (a[0] - n) * o <= 0) f = (a[1] * n) / (o * a[0] + a[1] * (n - r));
	else {
		f = (a[1] * (n - 1)) / (o * (a[0] - 1) + a[1] * (n - r));
		{
			let i = r - n,
				l = o,
				m = 0.3963377774 * e + 0.2158037573 * t,
				u = -0.1055613458 * e - 0.0638541728 * t,
				s = -0.0894841775 * e - 1.291485548 * t,
				h = i + l * m,
				c = i + l * u,
				b = i + l * s;
			{
				let M = n * (1 - f) + f * r,
					g = f * o,
					z = M + g * m,
					L = M + g * u,
					S = M + g * s,
					C = z * z * z,
					$ = L * L * L,
					O = S * S * S,
					E = 3 * h * z * z,
					he = 3 * c * L * L,
					le = 3 * b * S * S,
					Z = 6 * h * h * z,
					Q = 6 * c * c * L,
					be = 6 * b * b * S,
					xe = 4.0767416621 * C - 3.3077115913 * $ + 0.2309699292 * O - 1,
					J = 4.0767416621 * E - 3.3077115913 * he + 0.2309699292 * le,
					$t = 4.0767416621 * Z - 3.3077115913 * Q + 0.2309699292 * be,
					Nt = J / (J * J - 0.5 * xe * $t),
					et = -xe * Nt,
					tt = -1.2684380046 * C + 2.6097574011 * $ - 0.3413193965 * O - 1,
					Pe = -1.2684380046 * E + 2.6097574011 * he - 0.3413193965 * le,
					Nr = -1.2684380046 * Z + 2.6097574011 * Q - 0.3413193965 * be,
					It = Pe / (Pe * Pe - 0.5 * tt * Nr),
					rt = -tt * It,
					Wo = -0.0041960863 * C - 0.7034186147 * $ + 1.707614701 * O - 1,
					Ir = -0.0041960863 * E - 0.7034186147 * he + 1.707614701 * le,
					M0 = -0.0041960863 * Z - 0.7034186147 * Q + 1.707614701 * be,
					Uo = Ir / (Ir * Ir - 0.5 * Wo * M0),
					Or = -Wo * Uo;
				((et = Nt >= 0 ? et : 1e6),
					(rt = It >= 0 ? rt : 1e6),
					(Or = Uo >= 0 ? Or : 1e6),
					(f += Math.min(et, Math.min(rt, Or))));
			}
		}
	}
	return f;
});
/** @line 248 */
(function get_ST_max(a_, b_, cusp = null) {
	if (!cusp) {
		cusp = find_cusp(a_, b_);
	}
	let L = cusp[0];
	let C = cusp[1];
	return [C / L, C / (1 - L)];
});
/** @line 248 */
(function zt(e, t, r = null) {
	r || (r = Mo(e, t));
	let o = r[0],
		n = r[1];
	return [n / o, n / (1 - o)];
});
/** @line 293 */
(function get_Cs(L, a_, b_) {
	let cusp = find_cusp(a_, b_);
	let C_max = find_gamut_intersection(a_, b_, L, 1, L, cusp);
	let ST_max = get_ST_max(a_, b_, cusp);
	let S_mid =
		0.11516993 +
		1 /
			(7.4477897 +
				4.1590124 * b_ +
				a_ *
					(-2.19557347 +
						1.75198401 * b_ +
						a_ *
							(-2.13704948 -
								10.02301043 * b_ +
								a_ * (-4.24894561 + 5.38770819 * b_ + 4.69891013 * a_))));
	let T_mid =
		0.11239642 +
		1 /
			(1.6132032 -
				0.68124379 * b_ +
				a_ *
					(0.40370612 +
						0.90148123 * b_ +
						a_ *
							(-0.27087943 +
								0.6122399 * b_ +
								a_ * (299215e-8 - 0.45399568 * b_ - 0.14661872 * a_))));
	let k4 = C_max / Math.min(L * ST_max[0], (1 - L) * ST_max[1]);
	let C_a = L * S_mid;
	let C_b = (1 - L) * T_mid;
	let C_mid =
		0.9 *
		k4 *
		Math.sqrt(Math.sqrt(1 / (1 / (C_a * C_a * C_a * C_a) + 1 / (C_b * C_b * C_b * C_b))));
	C_a = L * 0.4;
	C_b = (1 - L) * 0.8;
	let C_0 = Math.sqrt(1 / (1 / (C_a * C_a) + 1 / (C_b * C_b)));
	return [C_0, C_mid, C_max];
});
/** @line 293 */
(function ur(e, t, r) {
	let o = Mo(t, r),
		n = bf(t, r, e, 1, e, o),
		a = zt(t, r, o),
		f =
			0.11516993 +
			1 /
				(7.4477897 +
					4.1590124 * r +
					t *
						(-2.19557347 +
							1.75198401 * r +
							t *
								(-2.13704948 -
									10.02301043 * r +
									t * (-4.24894561 + 5.38770819 * r + 4.69891013 * t)))),
		i =
			0.11239642 +
			1 /
				(1.6132032 -
					0.68124379 * r +
					t *
						(0.40370612 +
							0.90148123 * r +
							t *
								(-0.27087943 +
									0.6122399 * r +
									t * (0.00299215 - 0.45399568 * r - 0.14661872 * t)))),
		l = n / Math.min(e * a[0], (1 - e) * a[1]),
		m = e * f,
		u = (1 - e) * i,
		s = 0.9 * l * Math.sqrt(Math.sqrt(1 / (1 / (m * m * m * m) + 1 / (u * u * u * u))));
	return ((m = e * 0.4), (u = (1 - e) * 0.8), [Math.sqrt(1 / (1 / (m * m) + 1 / (u * u))), s, n]);
});
/** @line 293 */
(function th(e, a, t) {
	let r = ti(a, t),
		o = (function (e, a, t, r, o = null) {
			let l;
			if ((o || (o = ti(e, a)), (t - r) * o[1] - (o[0] - r) * 1 <= 0))
				l = (o[1] * r) / (+o[0] + o[1] * (r - t));
			else {
				l = (o[1] * (r - 1)) / (+(o[0] - 1) + o[1] * (r - t));
				{
					let o = t - r,
						i = 0.3963377774 * e + 0.2158037573 * a,
						n = -0.1055613458 * e - 0.0638541728 * a,
						h = -0.0894841775 * e - 1.291485548 * a,
						d = o + +i,
						u = o + +n,
						p = o + +h;
					{
						let e = r * (1 - l) + l * t,
							a = +l,
							o = e + a * i,
							s = e + a * n,
							b = e + a * h,
							f = o * o * o,
							v = s * s * s,
							c = b * b * b,
							g = 3 * d * o * o,
							M = 3 * u * s * s,
							m = 3 * p * b * b,
							y = 6 * d * d * o,
							x = 6 * u * u * s,
							z = 6 * p * p * b,
							k = 4.0767416621 * f - 3.3077115913 * v + 0.2309699292 * c - 1,
							w = 4.0767416621 * g - 3.3077115913 * M + 0.2309699292 * m,
							$ = w / (w * w - 0.5 * k * (4.0767416621 * y - 3.3077115913 * x + 0.2309699292 * z)),
							T = -k * $,
							P = -1.2684380046 * f + 2.6097574011 * v - 0.3413193965 * c - 1,
							I = -1.2684380046 * g + 2.6097574011 * M - 0.3413193965 * m,
							q = I / (I * I - 0.5 * P * (-1.2684380046 * y + 2.6097574011 * x - 0.3413193965 * z)),
							R = -P * q,
							L = -0.0041960863 * f - 0.7034186147 * v + 1.707614701 * c - 1,
							X = -0.0041960863 * g - 0.7034186147 * M + 1.707614701 * m,
							H = X / (X * X - 0.5 * L * (-0.0041960863 * y - 0.7034186147 * x + 1.707614701 * z)),
							j = -L * H;
						l += Math.min(
							(T = $ >= 0 ? T : 1e6),
							Math.min((R = q >= 0 ? R : 1e6), (j = H >= 0 ? j : 1e6)),
						);
					}
				}
			}
			return l;
		})(a, t, e, e, r),
		l = tn(a, t, r),
		i =
			0.11516993 +
			1 /
				(7.4477897 +
					4.1590124 * t +
					a *
						(-2.19557347 +
							1.75198401 * t +
							a *
								(-2.13704948 -
									10.02301043 * t +
									a * (-4.24894561 + 5.38770819 * t + 4.69891013 * a)))),
		n =
			0.11239642 +
			1 /
				(1.6132032 -
					0.68124379 * t +
					a *
						(0.40370612 +
							0.90148123 * t +
							a *
								(-0.27087943 +
									0.6122399 * t +
									a * (0.00299215 - 0.45399568 * t - 0.14661872 * a)))),
		h = o / Math.min(e * l[0], (1 - e) * l[1]),
		d = e * i,
		u = (1 - e) * n,
		p = 0.9 * h * Math.sqrt(Math.sqrt(1 / (1 / (d * d * d * d) + 1 / (u * u * u * u))));
	return [Math.sqrt(1 / (1 / ((d = 0.4 * e) * d) + 1 / ((u = (1 - e) * 0.8) * u))), p, o];
});
/**
 * @package culori
 * @version 4.0.2
 * @source https://unpkg.com/culori@4.0.2/src/okhsv/convertOkhsvToOklab.js
 * @license MIT
 */
/** @line 26 */
(function Qe(e) {
	let t = { mode: "oklab" };
	e.alpha !== void 0 && (t.alpha = e.alpha);
	let r = e.h !== void 0 ? e.h : 0,
		o = e.s !== void 0 ? e.s : 0,
		n = e.v !== void 0 ? e.v : 0,
		a = Math.cos((r / 180) * Math.PI),
		f = Math.sin((r / 180) * Math.PI),
		[i, l] = zt(a, f),
		m = 0.5,
		u = 1 - m / i,
		s = 1 - (o * m) / (m + l - l * u * o),
		h = (o * l * m) / (m + l - l * u * o),
		c = He(s),
		b = (h * c) / s,
		M = U({ l: c, a: a * b, b: f * b }),
		g = Math.cbrt(1 / Math.max(M.r, M.g, M.b, 0)),
		z = He(n * s),
		L = (h * z) / s;
	return ((t.l = z * g), (t.a = L * a * g), (t.b = L * f * g), t);
});
/** @line 26 */
(function tb(e) {
	let a = { mode: "oklab" };
	void 0 !== e.alpha && (a.alpha = e.alpha);
	let t = void 0 !== e.h ? e.h : 0,
		r = void 0 !== e.s ? e.s : 0,
		o = void 0 !== e.v ? e.v : 0,
		l = Math.cos((t / 180) * Math.PI),
		i = Math.sin((t / 180) * Math.PI),
		[n, h] = tn(l, i),
		d = 1 - 0.5 / n,
		u = 1 - (0.5 * r) / (0.5 + h - h * d * r),
		p = (r * h * 0.5) / (0.5 + h - h * d * r),
		s = tl(u),
		b = (p * s) / u,
		f = tt({ l: s, a: l * b, b: i * b }),
		v = Math.cbrt(1 / Math.max(f.r, f.g, f.b, 0)),
		c = tl(o * u),
		g = (p * c) / u;
	return ((a.l = c * v), (a.a = g * l * v), (a.b = g * i * v), a);
});
/**
 * @package culori
 * @version 4.0.2
 * @source https://unpkg.com/culori@4.0.2/src/okhsv/convertOklabToOkhsv.js
 * @license MIT
 */
/** @line 30 */
(function Ke(e) {
	let t = e.l !== void 0 ? e.l : 0,
		r = e.a !== void 0 ? e.a : 0,
		o = e.b !== void 0 ? e.b : 0,
		n = Math.sqrt(r * r + o * o),
		a = n ? r / n : 1,
		f = n ? o / n : 1,
		[i, l] = zt(a, f),
		m = 0.5,
		u = 1 - m / i,
		s = l / (n + t * l),
		h = s * t,
		c = s * n,
		b = He(h),
		M = (c * b) / h,
		g = U({ l: b, a: a * M, b: f * M }),
		z = Math.cbrt(1 / Math.max(g.r, g.g, g.b, 0));
	((t = t / z), (n = ((n / z) * Tt(t)) / t), (t = Tt(t)));
	let L = { mode: "okhsv", s: n ? ((m + l) * c) / (l * m + l * u * c) : 0, v: t ? t / h : 0 };
	return (
		L.s && (L.h = k((Math.atan2(o, r) * 180) / Math.PI)),
		e.alpha !== void 0 && (L.alpha = e.alpha),
		L
	);
});
/** @line 30 */
(function ts(e) {
	let a = void 0 !== e.l ? e.l : 0,
		t = void 0 !== e.a ? e.a : 0,
		r = void 0 !== e.b ? e.b : 0,
		o = Math.sqrt(t * t + r * r),
		l = o ? t / o : 1,
		i = o ? r / o : 1,
		[n, h] = tn(l, i),
		d = h / (o + a * h),
		u = d * a,
		p = d * o,
		s = tl(u),
		b = (p * s) / u,
		f = tt({ l: s, a: l * b, b: i * b }),
		v = Math.cbrt(1 / Math.max(f.r, f.g, f.b, 0));
	a /= v;
	let c = {
		mode: "okhsv",
		s: (o = ((o / v) * to(a)) / a) ? ((0.5 + h) * p) / (0.5 * h + h * (1 - 0.5 / n) * p) : 0,
		v: (a = to(a)) ? a / u : 0,
	};
	return (
		c.s && (c.h = ec((180 * Math.atan2(r, t)) / Math.PI)),
		void 0 !== e.alpha && (c.alpha = e.alpha),
		c
	);
});
/**
 * @package culori
 * @version 4.0.2
 * @source https://unpkg.com/culori@4.0.2/src/oklab/convertLrgbToOklab.js
 * @license MIT
 */
/** @line 1 */
({ r: r2, g, b, alpha }) => {
	if (r2 === void 0) r2 = 0;
	if (g === void 0) g = 0;
	if (b === void 0) b = 0;
	let L = Math.cbrt(0.412221469470763 * r2 + 0.5363325372617348 * g + 0.0514459932675022 * b);
	let M3 = Math.cbrt(0.2119034958178252 * r2 + 0.6806995506452344 * g + 0.1073969535369406 * b);
	let S = Math.cbrt(0.0883024591900564 * r2 + 0.2817188391361215 * g + 0.6299787016738222 * b);
	let res = {
		mode: "oklab",
		l: 0.210454268309314 * L + 0.7936177747023054 * M3 - 0.0040720430116193 * S,
		a: 1.9779985324311684 * L - 2.42859224204858 * M3 + 0.450593709617411 * S,
		b: 0.0259040424655478 * L + 0.7827717124575296 * M3 - 0.8086757549230774 * S,
	};
	if (alpha !== void 0) {
		res.alpha = alpha;
	}
	return res;
};
/** @line 1 */
({ r: e, g: t, b: r, alpha: o }) => {
	(e === void 0 && (e = 0), t === void 0 && (t = 0), r === void 0 && (r = 0));
	let n = Math.cbrt(0.412221469470763 * e + 0.5363325372617348 * t + 0.0514459932675022 * r),
		a = Math.cbrt(0.2119034958178252 * e + 0.6806995506452344 * t + 0.1073969535369406 * r),
		f = Math.cbrt(0.0883024591900564 * e + 0.2817188391361215 * t + 0.6299787016738222 * r),
		i = {
			mode: "oklab",
			l: 0.210454268309314 * n + 0.7936177747023054 * a - 0.0040720430116193 * f,
			a: 1.9779985324311684 * n - 2.42859224204858 * a + 0.450593709617411 * f,
			b: 0.0259040424655478 * n + 0.7827717124575296 * a - 0.8086757549230774 * f,
		};
	return (o !== void 0 && (i.alpha = o), i);
};
/** @line 1 */
({ r: e, g: a, b: t, alpha: r }) => {
	(void 0 === e && (e = 0), void 0 === a && (a = 0), void 0 === t && (t = 0));
	let o = Math.cbrt(0.412221469470763 * e + 0.5363325372617348 * a + 0.0514459932675022 * t),
		l = Math.cbrt(0.2119034958178252 * e + 0.6806995506452344 * a + 0.1073969535369406 * t),
		i = Math.cbrt(0.0883024591900564 * e + 0.2817188391361215 * a + 0.6299787016738222 * t),
		n = {
			mode: "oklab",
			l: 0.210454268309314 * o + 0.7936177747023054 * l - 0.0040720430116193 * i,
			a: 1.9779985324311684 * o - 2.42859224204858 * l + 0.450593709617411 * i,
			b: 0.0259040424655478 * o + 0.7827717124575296 * l - 0.8086757549230774 * i,
		};
	return (void 0 !== r && (n.alpha = r), n);
};
/**
 * @package culori
 * @version 4.0.2
 * @source https://unpkg.com/culori@4.0.2/src/oklab/convertOklabToLrgb.js
 * @license MIT
 */
/** @line 1 */
({ l, a, b, alpha }) => {
	if (l === void 0) l = 0;
	if (a === void 0) a = 0;
	if (b === void 0) b = 0;
	let L = Math.pow(l + 0.3963377773761749 * a + 0.2158037573099136 * b, 3);
	let M3 = Math.pow(l - 0.1055613458156586 * a - 0.0638541728258133 * b, 3);
	let S = Math.pow(l - 0.0894841775298119 * a - 1.2914855480194092 * b, 3);
	let res = {
		mode: "lrgb",
		r: 4.076741636075957 * L - 3.3077115392580616 * M3 + 0.2309699031821044 * S,
		g: -1.2684379732850317 * L + 2.6097573492876887 * M3 - 0.3413193760026573 * S,
		b: -0.0041960761386756 * L - 0.7034186179359362 * M3 + 1.7076146940746117 * S,
	};
	if (alpha !== void 0) {
		res.alpha = alpha;
	}
	return res;
};
/** @line 1 */
({ l: e, a: t, b: r, alpha: o }) => {
	(e === void 0 && (e = 0), t === void 0 && (t = 0), r === void 0 && (r = 0));
	let n = Math.pow(e + 0.3963377773761749 * t + 0.2158037573099136 * r, 3),
		a = Math.pow(e - 0.1055613458156586 * t - 0.0638541728258133 * r, 3),
		f = Math.pow(e - 0.0894841775298119 * t - 1.2914855480194092 * r, 3),
		i = {
			mode: "lrgb",
			r: 4.076741636075957 * n - 3.3077115392580616 * a + 0.2309699031821044 * f,
			g: -1.2684379732850317 * n + 2.6097573492876887 * a - 0.3413193760026573 * f,
			b: -0.0041960761386756 * n - 0.7034186179359362 * a + 1.7076146940746117 * f,
		};
	return (o !== void 0 && (i.alpha = o), i);
};
/** @line 1 */
({ l: e, a, b: t, alpha: r }) => {
	(void 0 === e && (e = 0), void 0 === a && (a = 0), void 0 === t && (t = 0));
	let o = Math.pow(e + 0.3963377773761749 * a + 0.2158037573099136 * t, 3),
		l = Math.pow(e - 0.1055613458156586 * a - 0.0638541728258133 * t, 3),
		i = Math.pow(e - 0.0894841775298119 * a - 1.2914855480194092 * t, 3),
		n = {
			mode: "lrgb",
			r: 4.076741636075957 * o - 3.3077115392580616 * l + 0.2309699031821044 * i,
			g: -1.2684379732850317 * o + 2.6097573492876887 * l - 0.3413193760026573 * i,
			b: -0.0041960761386756 * o - 0.7034186179359362 * l + 1.7076146940746117 * i,
		};
	return (void 0 !== r && (n.alpha = r), n);
};
/**
 * @package culori
 * @version 4.0.2
 * @source https://unpkg.com/culori@4.0.2/src/oklab/parseOklab.js
 * @license MIT
 */
/** @line 3 */
(function parseOklab(color, parsed) {
	if (!parsed || parsed[0] !== "oklab") {
		return void 0;
	}
	const res = { mode: "oklab" };
	const [, l, a, b, alpha] = parsed;
	if (l.type === Tok.Hue || a.type === Tok.Hue || b.type === Tok.Hue) {
		return void 0;
	}
	if (l.type !== Tok.None) {
		res.l = Math.min(Math.max(0, l.type === Tok.Number ? l.value : l.value / 100), 1);
	}
	if (a.type !== Tok.None) {
		res.a = a.type === Tok.Number ? a.value : (a.value * 0.4) / 100;
	}
	if (b.type !== Tok.None) {
		res.b = b.type === Tok.Number ? b.value : (b.value * 0.4) / 100;
	}
	if (alpha.type !== Tok.None) {
		res.alpha = Math.min(
			1,
			Math.max(0, alpha.type === Tok.Number ? alpha.value : alpha.value / 100),
		);
	}
	return res;
});
/** @line 3 */
(function Mf(e, t) {
	if (!t || t[0] !== "oklab") return;
	let r = { mode: "oklab" },
		[, o, n, a, f] = t;
	if (!(o.type === d.Hue || n.type === d.Hue || a.type === d.Hue))
		return (
			o.type !== d.None &&
				(r.l = Math.min(Math.max(0, o.type === d.Number ? o.value : o.value / 100), 1)),
			n.type !== d.None && (r.a = n.type === d.Number ? n.value : (n.value * 0.4) / 100),
			a.type !== d.None && (r.b = a.type === d.Number ? a.value : (a.value * 0.4) / 100),
			f.type !== d.None &&
				(r.alpha = Math.min(1, Math.max(0, f.type === d.Number ? f.value : f.value / 100))),
			r
		);
});
/**
 * @package culori
 * @version 4.0.2
 * @source https://unpkg.com/culori@4.0.2/src/oklch/parseOklch.js
 * @license MIT
 */
/** @line 3 */
(function parseOklch(color, parsed) {
	if (!parsed || parsed[0] !== "oklch") {
		return void 0;
	}
	const res = { mode: "oklch" };
	const [, l, c2, h, alpha] = parsed;
	if (l.type !== Tok.None) {
		if (l.type === Tok.Hue) {
			return void 0;
		}
		res.l = Math.min(Math.max(0, l.type === Tok.Number ? l.value : l.value / 100), 1);
	}
	if (c2.type !== Tok.None) {
		res.c = Math.max(0, c2.type === Tok.Number ? c2.value : (c2.value * 0.4) / 100);
	}
	if (h.type !== Tok.None) {
		if (h.type === Tok.Percentage) {
			return void 0;
		}
		res.h = h.value;
	}
	if (alpha.type !== Tok.None) {
		res.alpha = Math.min(
			1,
			Math.max(0, alpha.type === Tok.Number ? alpha.value : alpha.value / 100),
		);
	}
	return res;
});
/** @line 3 */
(function yf(e, t) {
	if (!t || t[0] !== "oklch") return;
	let r = { mode: "oklch" },
		[, o, n, a, f] = t;
	if (o.type !== d.None) {
		if (o.type === d.Hue) return;
		r.l = Math.min(Math.max(0, o.type === d.Number ? o.value : o.value / 100), 1);
	}
	if (
		(n.type !== d.None &&
			(r.c = Math.max(0, n.type === d.Number ? n.value : (n.value * 0.4) / 100)),
		a.type !== d.None)
	) {
		if (a.type === d.Percentage) return;
		r.h = a.value;
	}
	return (
		f.type !== d.None &&
			(r.alpha = Math.min(1, Math.max(0, f.type === d.Number ? f.value : f.value / 100))),
		r
	);
});
/**
 * @package culori
 * @version 4.0.2
 * @source https://unpkg.com/culori@4.0.2/src/p3/convertP3ToXyz65.js
 * @license MIT
 */
/** @line 11 */
(rgb5) => {
	let { r: r2, g, b, alpha } = convertRgbToLrgb_default(rgb5);
	let res = {
		mode: "xyz65",
		x: 0.486570948648216 * r2 + 0.265667693169093 * g + 0.1982172852343625 * b,
		y: 0.2289745640697487 * r2 + 0.6917385218365062 * g + 0.079286914093745 * b,
		z: 0 * r2 + 0.0451133818589026 * g + 1.043944368900976 * b,
	};
	if (alpha !== void 0) {
		res.alpha = alpha;
	}
	return res;
};
/** @line 11 */
(e) => {
	let { r: t, g: r, b: o, alpha: n } = j(e),
		a = {
			mode: "xyz65",
			x: 0.486570948648216 * t + 0.265667693169093 * r + 0.1982172852343625 * o,
			y: 0.2289745640697487 * t + 0.6917385218365062 * r + 0.079286914093745 * o,
			z: 0 * t + 0.0451133818589026 * r + 1.043944368900976 * o,
		};
	return (n !== void 0 && (a.alpha = n), a);
};
/** @line 11 */
(e) => {
	let { r: a, g: t, b: r, alpha: o } = eu(e),
		l = {
			mode: "xyz65",
			x: 0.486570948648216 * a + 0.265667693169093 * t + 0.1982172852343625 * r,
			y: 0.2289745640697487 * a + 0.6917385218365062 * t + 0.079286914093745 * r,
			z: 0 * a + 0.0451133818589026 * t + 1.043944368900976 * r,
		};
	return (void 0 !== o && (l.alpha = o), l);
};
/**
 * @package culori
 * @version 4.0.2
 * @source https://unpkg.com/culori@4.0.2/src/p3/convertXyz65ToP3.js
 * @license MIT
 */
/** @line 11 */
({ x, y, z, alpha }) => {
	if (x === void 0) x = 0;
	if (y === void 0) y = 0;
	if (z === void 0) z = 0;
	let res = convertLrgbToRgb_default(
		{
			r: x * 2.4934969119414263 - y * 0.9313836179191242 - 0.402710784450717 * z,
			g: x * -0.8294889695615749 + y * 1.7626640603183465 + 0.0236246858419436 * z,
			b: x * 0.0358458302437845 - y * 0.0761723892680418 + 0.9568845240076871 * z,
		},
		"p3",
	);
	if (alpha !== void 0) {
		res.alpha = alpha;
	}
	return res;
};
/** @line 11 */
({ x: e, y: t, z: r, alpha: o }) => {
	(e === void 0 && (e = 0), t === void 0 && (t = 0), r === void 0 && (r = 0));
	let n = Y(
		{
			r: e * 2.4934969119414263 - t * 0.9313836179191242 - 0.402710784450717 * r,
			g: e * -0.8294889695615749 + t * 1.7626640603183465 + 0.0236246858419436 * r,
			b: e * 0.0358458302437845 - t * 0.0761723892680418 + 0.9568845240076871 * r,
		},
		"p3",
	);
	return (o !== void 0 && (n.alpha = o), n);
};
/** @line 11 */
({ x: e, y: a, z: t, alpha: r }) => {
	(void 0 === e && (e = 0), void 0 === a && (a = 0), void 0 === t && (t = 0));
	let o = eb(
		{
			r: 2.4934969119414263 * e - 0.9313836179191242 * a - 0.402710784450717 * t,
			g: -0.8294889695615749 * e + 1.7626640603183465 * a + 0.0236246858419436 * t,
			b: 0.0358458302437845 * e - 0.0761723892680418 * a + 0.9568845240076871 * t,
		},
		"p3",
	);
	return (void 0 !== r && (o.alpha = r), o);
};
/**
 * @package culori
 * @version 4.0.2
 * @source https://unpkg.com/culori@4.0.2/src/parse.js
 * @license MIT
 */
/** @line 26 */
(function is_num(chars) {
	let ch = chars[_i];
	let ch1 = chars[_i + 1];
	if (ch === "-" || ch === "+") {
		return /\d/.test(ch1) || (ch1 === "." && /\d/.test(chars[_i + 2]));
	}
	if (ch === ".") {
		return /\d/.test(ch1);
	}
	return /\d/.test(ch);
});
/** @line 26 */
(function Yt(e) {
	let t = e[x],
		r = e[x + 1];
	return t === "-" || t === "+"
		? /\d/.test(r) || (r === "." && /\d/.test(e[x + 2]))
		: t === "."
			? /\d/.test(r)
			: /\d/.test(t);
});
/** @line 26 */
(function N(e) {
	let a = e[Y],
		t = e[Y + 1];
	return "-" === a || "+" === a
		? /\d/.test(t) || ("." === t && /\d/.test(e[Y + 2]))
		: "." === a
			? /\d/.test(t)
			: /\d/.test(a);
});
/** @line 42 */
(function is_ident(chars) {
	if (_i >= chars.length) {
		return false;
	}
	let ch = chars[_i];
	if (IdentStartCodePoint.test(ch)) {
		return true;
	}
	if (ch === "-") {
		if (chars.length - _i < 2) {
			return false;
		}
		let ch1 = chars[_i + 1];
		if (ch1 === "-" || IdentStartCodePoint.test(ch1)) {
			return true;
		}
		return false;
	}
	return false;
});
/** @line 42 */
(function Dr(e) {
	if (x >= e.length) return !1;
	let t = e[x];
	if (qr.test(t)) return !0;
	if (t === "-") {
		if (e.length - x < 2) return !1;
		let r = e[x + 1];
		return !!(r === "-" || qr.test(r));
	}
	return !1;
});
/** @line 42 */
(function Z(e) {
	if (Y >= e.length) return !1;
	let a = e[Y];
	if (X.test(a)) return !0;
	if ("-" === a) {
		if (e.length - Y < 2) return !1;
		let a = e[Y + 1];
		if ("-" === a || X.test(a)) return !0;
	}
	return !1;
});
/** @line 75 */
(function num2(chars) {
	let value = "";
	if (chars[_i] === "-" || chars[_i] === "+") {
		value += chars[_i++];
	}
	value += digits(chars);
	if (chars[_i] === "." && /\d/.test(chars[_i + 1])) {
		value += chars[_i++] + digits(chars);
	}
	if (chars[_i] === "e" || chars[_i] === "E") {
		if ((chars[_i + 1] === "-" || chars[_i + 1] === "+") && /\d/.test(chars[_i + 2])) {
			value += chars[_i++] + chars[_i++] + digits(chars);
		} else if (/\d/.test(chars[_i + 1])) {
			value += chars[_i++] + digits(chars);
		}
	}
	if (is_ident(chars)) {
		let id = ident(chars);
		if (id === "deg" || id === "rad" || id === "turn" || id === "grad") {
			return { type: Tok.Hue, value: value * huenits[id] };
		}
		return void 0;
	}
	if (chars[_i] === "%") {
		_i++;
		return { type: Tok.Percentage, value: +value };
	}
	return { type: Tok.Number, value: +value };
});
/** @line 75 */
(function nt(e) {
	let t = "";
	if (
		((e[x] === "-" || e[x] === "+") && (t += e[x++]),
		(t += Gt(e)),
		e[x] === "." && /\d/.test(e[x + 1]) && (t += e[x++] + Gt(e)),
		(e[x] === "e" || e[x] === "E") &&
			((e[x + 1] === "-" || e[x + 1] === "+") && /\d/.test(e[x + 2])
				? (t += e[x++] + e[x++] + Gt(e))
				: /\d/.test(e[x + 1]) && (t += e[x++] + Gt(e))),
		Dr(e))
	) {
		let r = Bt(e);
		return r === "deg" || r === "rad" || r === "turn" || r === "grad"
			? { type: d.Hue, value: t * N0[r] }
			: void 0;
	}
	return e[x] === "%" ? (x++, { type: d.Percentage, value: +t }) : { type: d.Number, value: +t };
});
/** @line 75 */
(function J(e) {
	let a = "";
	if (
		(("-" === e[Y] || "+" === e[Y]) && (a += e[Y++]),
		(a += _(e)),
		"." === e[Y] && /\d/.test(e[Y + 1]) && (a += e[Y++] + _(e)),
		("e" === e[Y] || "E" === e[Y]) &&
			(("-" === e[Y + 1] || "+" === e[Y + 1]) && /\d/.test(e[Y + 2])
				? (a += e[Y++] + e[Y++] + _(e))
				: /\d/.test(e[Y + 1]) && (a += e[Y++] + _(e))),
		Z(e))
	) {
		let t = G(e);
		return "deg" === t || "rad" === t || "turn" === t || "grad" === t
			? { type: "hue", value: a * D[t] }
			: void 0;
	}
	return "%" === e[Y] ? (Y++, { type: S, value: +a }) : { type: C, value: +a };
});
/** @line 122 */
(function ident(chars) {
	let v = "";
	while (_i < chars.length && IdentCodePoint.test(chars[_i])) {
		v += chars[_i++];
	}
	return v;
});
/** @line 122 */
(function Bt(e) {
	let t = "";
	for (; x < e.length && $0.test(e[x]);) t += e[x++];
	return t;
});
/** @line 133 */
(function identlike(chars) {
	let v = ident(chars);
	if (chars[_i] === "(") {
		_i++;
		return { type: Tok.Function, value: v };
	}
	if (v === "none") {
		return { type: Tok.None, value: void 0 };
	}
	return { type: Tok.Ident, value: v };
});
/** @line 133 */
(function I0(e) {
	let t = Bt(e);
	return e[x] === "("
		? (x++, { type: d.Function, value: t })
		: t === "none"
			? { type: d.None, value: void 0 }
			: { type: d.Ident, value: t };
});
/** @line 145 */
(function tokenize(str = "") {
	let chars = str.trim();
	let tokens = [];
	let ch;
	_i = 0;
	while (_i < chars.length) {
		ch = chars[_i++];
		if (ch === "\n" || ch === "	" || ch === " ") {
			while (_i < chars.length && (chars[_i] === "\n" || chars[_i] === "	" || chars[_i] === " ")) {
				_i++;
			}
			continue;
		}
		if (ch === ",") {
			return void 0;
		}
		if (ch === ")") {
			tokens.push({ type: Tok.ParenClose });
			continue;
		}
		if (ch === "+") {
			_i--;
			if (is_num(chars)) {
				tokens.push(num2(chars));
				continue;
			}
			return void 0;
		}
		if (ch === "-") {
			_i--;
			if (is_num(chars)) {
				tokens.push(num2(chars));
				continue;
			}
			if (is_ident(chars)) {
				tokens.push({ type: Tok.Ident, value: ident(chars) });
				continue;
			}
			return void 0;
		}
		if (ch === ".") {
			_i--;
			if (is_num(chars)) {
				tokens.push(num2(chars));
				continue;
			}
			return void 0;
		}
		if (ch === "/") {
			while (_i < chars.length && (chars[_i] === "\n" || chars[_i] === "	" || chars[_i] === " ")) {
				_i++;
			}
			let alpha;
			if (is_num(chars)) {
				alpha = num2(chars);
				if (alpha.type !== Tok.Hue) {
					tokens.push({ type: Tok.Alpha, value: alpha });
					continue;
				}
			}
			if (is_ident(chars)) {
				if (ident(chars) === "none") {
					tokens.push({
						type: Tok.Alpha,
						value: { type: Tok.None, value: void 0 },
					});
					continue;
				}
			}
			return void 0;
		}
		if (/\d/.test(ch)) {
			_i--;
			tokens.push(num2(chars));
			continue;
		}
		if (IdentStartCodePoint.test(ch)) {
			_i--;
			tokens.push(identlike(chars));
			continue;
		}
		return void 0;
	}
	return tokens;
});
/** @line 145 */
(function O0(e = "") {
	let t = e.trim(),
		r = [],
		o;
	for (x = 0; x < t.length;) {
		if (
			((o = t[x++]),
			o ===
				`
` ||
				o === "	" ||
				o === " ")
		) {
			for (
				;
				x < t.length &&
				(t[x] ===
					`
` ||
					t[x] === "	" ||
					t[x] === " ");
			)
				x++;
			continue;
		}
		if (o === ",") return;
		if (o === ")") {
			r.push({ type: d.ParenClose });
			continue;
		}
		if (o === "+") {
			if ((x--, Yt(t))) {
				r.push(nt(t));
				continue;
			}
			return;
		}
		if (o === "-") {
			if ((x--, Yt(t))) {
				r.push(nt(t));
				continue;
			}
			if (Dr(t)) {
				r.push({ type: d.Ident, value: Bt(t) });
				continue;
			}
			return;
		}
		if (o === ".") {
			if ((x--, Yt(t))) {
				r.push(nt(t));
				continue;
			}
			return;
		}
		if (o === "/") {
			for (
				;
				x < t.length &&
				(t[x] ===
					`
` ||
					t[x] === "	" ||
					t[x] === " ");
			)
				x++;
			let n;
			if (Yt(t) && ((n = nt(t)), n.type !== d.Hue)) {
				r.push({ type: d.Alpha, value: n });
				continue;
			}
			if (Dr(t) && Bt(t) === "none") {
				r.push({ type: d.Alpha, value: { type: d.None, value: void 0 } });
				continue;
			}
			return;
		}
		if (/\d/.test(o)) {
			(x--, r.push(nt(t)));
			continue;
		}
		if (qr.test(o)) {
			(x--, r.push(I0(t)));
			continue;
		}
		return;
	}
	return r;
});
/** @line 257 */
(function parseColorSyntax(tokens) {
	tokens._i = 0;
	let token = tokens[tokens._i++];
	if (!token || token.type !== Tok.Function || token.value !== "color") {
		return void 0;
	}
	token = tokens[tokens._i++];
	if (token.type !== Tok.Ident) {
		return void 0;
	}
	const mode = colorProfiles[token.value];
	if (!mode) {
		return void 0;
	}
	const res = { mode };
	const coords = consumeCoords(tokens, false);
	if (!coords) {
		return void 0;
	}
	const channels = getMode(mode).channels;
	for (let ii = 0, c2, ch; ii < channels.length; ii++) {
		c2 = coords[ii];
		ch = channels[ii];
		if (c2.type !== Tok.None) {
			res[ch] = c2.type === Tok.Number ? c2.value : c2.value / 100;
			if (ch === "alpha") {
				res[ch] = Math.max(0, Math.min(1, res[ch]));
			}
		}
	}
	return res;
});
/** @line 257 */
(function A0(e) {
	e._i = 0;
	let t = e[e._i++];
	if (!t || t.type !== d.Function || t.value !== "color" || ((t = e[e._i++]), t.type !== d.Ident))
		return;
	let r = jt[t.value];
	if (!r) return;
	let o = { mode: r },
		n = en(e, !1);
	if (!n) return;
	let a = R(r).channels;
	for (let f = 0, i, l; f < a.length; f++)
		((i = n[f]),
			(l = a[f]),
			i.type !== d.None &&
				((o[l] = i.type === d.Number ? i.value : i.value / 100),
				l === "alpha" && (o[l] = Math.max(0, Math.min(1, o[l])))));
	return o;
});
/** @line 290 */
(function consumeCoords(tokens, includeHue) {
	const coords = [];
	let token;
	while (tokens._i < tokens.length) {
		token = tokens[tokens._i++];
		if (
			token.type === Tok.None ||
			token.type === Tok.Number ||
			token.type === Tok.Alpha ||
			token.type === Tok.Percentage ||
			(includeHue && token.type === Tok.Hue)
		) {
			coords.push(token);
			continue;
		}
		if (token.type === Tok.ParenClose) {
			if (tokens._i < tokens.length) {
				return void 0;
			}
			continue;
		}
		return void 0;
	}
	if (coords.length < 3 || coords.length > 4) {
		return void 0;
	}
	if (coords.length === 4) {
		if (coords[3].type !== Tok.Alpha) {
			return void 0;
		}
		coords[3] = coords[3].value;
	}
	if (coords.length === 3) {
		coords.push({ type: Tok.None, value: void 0 });
	}
	return coords.every((c2) => c2.type !== Tok.Alpha) ? coords : void 0;
});
/** @line 290 */
(function en(e, t) {
	let r = [],
		o;
	for (; e._i < e.length;) {
		if (
			((o = e[e._i++]),
			o.type === d.None ||
				o.type === d.Number ||
				o.type === d.Alpha ||
				o.type === d.Percentage ||
				(t && o.type === d.Hue))
		) {
			r.push(o);
			continue;
		}
		if (o.type === d.ParenClose) {
			if (e._i < e.length) return;
			continue;
		}
		return;
	}
	if (!(r.length < 3 || r.length > 4)) {
		if (r.length === 4) {
			if (r[3].type !== d.Alpha) return;
			r[3] = r[3].value;
		}
		return (
			r.length === 3 && r.push({ type: d.None, value: void 0 }),
			r.every((n) => n.type !== d.Alpha) ? r : void 0
		);
	}
});
/** @line 290 */
(function F(e, a) {
	let t,
		r = [];
	for (; e._i < e.length;) {
		if (
			(t = e[e._i++]).type === A ||
			t.type === C ||
			t.type === E ||
			t.type === S ||
			(a && "hue" === t.type)
		) {
			r.push(t);
			continue;
		}
		if (")" === t.type) {
			if (e._i < e.length) return;
			continue;
		}
		return;
	}
	if (!(r.length < 3) && !(r.length > 4)) {
		if (4 === r.length) {
			if (r[3].type !== E) return;
			r[3] = r[3].value;
		}
		return (
			3 === r.length && r.push({ type: A, value: void 0 }),
			r.every((e) => e.type !== E) ? r : void 0
		);
	}
});
/** @line 331 */
(function parseModernSyntax(tokens, includeHue) {
	tokens._i = 0;
	let token = tokens[tokens._i++];
	if (!token || token.type !== Tok.Function) {
		return void 0;
	}
	let coords = consumeCoords(tokens, includeHue);
	if (!coords) {
		return void 0;
	}
	coords.unshift(token.value);
	return coords;
});
/** @line 331 */
(function q0(e, t) {
	e._i = 0;
	let r = e[e._i++];
	if (!r || r.type !== d.Function) return;
	let o = en(e, t);
	if (o) return (o.unshift(r.value), o);
});
/** @line 345 */
(color) => {
	if (typeof color !== "string") {
		return void 0;
	}
	const tokens = tokenize(color);
	const parsed = tokens ? parseModernSyntax(tokens, true) : void 0;
	let result = void 0;
	let i = 0;
	let len = parsers.length;
	while (i < len) {
		if ((result = parsers[i++](color, parsed)) !== void 0) {
			return result;
		}
	}
	return tokens ? parseColorSyntax(tokens) : void 0;
};
/** @line 345 */
(e) => {
	if (typeof e != "string") return;
	let t = O0(e),
		r = t ? q0(t, !0) : void 0,
		o,
		n = 0,
		a = Me.length;
	for (; n < a;) if ((o = Me[n++](e, r)) !== void 0) return o;
	return t ? A0(t) : void 0;
};
/** @line 345 */
(e) => {
	let a;
	if ("string" != typeof e) return;
	let t = (function (e = "") {
			let a,
				t = e.trim(),
				r = [];
			for (Y = 0; Y < t.length;) {
				if ("\n" === (a = t[Y++]) || "	" === a || " " === a) {
					for (; Y < t.length && ("\n" === t[Y] || "	" === t[Y] || " " === t[Y]);) Y++;
					continue;
				}
				if ("," === a) return;
				if (")" === a) {
					r.push({ type: ")" });
					continue;
				}
				if ("+" === a) {
					if ((Y--, N(t))) {
						r.push(J(t));
						continue;
					}
					return;
				}
				if ("-" === a) {
					if ((Y--, N(t))) {
						r.push(J(t));
						continue;
					}
					if (Z(t)) {
						r.push({ type: O, value: G(t) });
						continue;
					}
					return;
				}
				if ("." === a) {
					if ((Y--, N(t))) {
						r.push(J(t));
						continue;
					}
					return;
				}
				if ("/" === a) {
					let e;
					for (; Y < t.length && ("\n" === t[Y] || "	" === t[Y] || " " === t[Y]);) Y++;
					if (N(t) && "hue" !== (e = J(t)).type) {
						r.push({ type: E, value: e });
						continue;
					}
					if (Z(t) && "none" === G(t)) {
						r.push({ type: E, value: { type: A, value: void 0 } });
						continue;
					}
					return;
				}
				if (/\d/.test(a)) {
					(Y--, r.push(J(t)));
					continue;
				}
				if (X.test(a)) {
					(Y--,
						r.push(
							(function (e) {
								let a = G(e);
								return "(" === e[Y]
									? (Y++, { type: j, value: a })
									: "none" === a
										? { type: A, value: void 0 }
										: { type: O, value: a };
							})(t),
						));
					continue;
				}
				return;
			}
			return r;
		})(e),
		r = t
			? (function (e, a) {
					e._i = 0;
					let t = e[e._i++];
					if (!t || t.type !== j) return;
					let r = F(e, a);
					if (r) return (r.unshift(t.value), r);
				})(t, !0)
			: void 0,
		o = 0,
		l = $.length;
	for (; o < l;) if (void 0 !== (a = $[o++](e, r))) return a;
	return t
		? (function (e) {
				e._i = 0;
				let a = e[e._i++];
				if (!a || a.type !== j || "color" !== a.value || (a = e[e._i++]).type !== O) return;
				let t = T[a.value];
				if (!t) return;
				let r = { mode: t },
					o = F(e, !1);
				if (!o) return;
				let l = q(t).channels;
				for (let e = 0, a, t; e < l.length; e++)
					((a = o[e]),
						(t = l[e]),
						a.type !== A &&
							((r[t] = a.type === C ? a.value : a.value / 100),
							"alpha" === t && (r[t] = Math.max(0, Math.min(1, r[t])))));
				return r;
			})(t)
		: void 0;
};
/**
 * @package culori
 * @version 4.0.2
 * @source https://unpkg.com/culori@4.0.2/src/prophoto/convertProphotoToXyz50.js
 * @license MIT
 */
/** @line 9 */
(v = 0) => {
	let abs3 = Math.abs(v);
	if (abs3 >= 16 / 512) {
		return Math.sign(v) * Math.pow(abs3, 1.8);
	}
	return v / 16;
};
/** @line 9 */
(e = 0) => {
	let t = Math.abs(e);
	return t >= 0.03125 ? Math.sign(e) * Math.pow(t, 1.8) : e / 16;
};
/** @line 17 */
(prophoto2) => {
	let r2 = linearize2(prophoto2.r);
	let g = linearize2(prophoto2.g);
	let b = linearize2(prophoto2.b);
	let res = {
		mode: "xyz50",
		x: 0.7977666449006423 * r2 + 0.1351812974005331 * g + 0.0313477341283922 * b,
		y: 0.2880748288194013 * r2 + 0.7118352342418731 * g + 899369387256e-16 * b,
		z: 0 * r2 + 0 * g + 0.8251046025104602 * b,
	};
	if (prophoto2.alpha !== void 0) {
		res.alpha = prophoto2.alpha;
	}
	return res;
};
/** @line 17 */
(e) => {
	let t = Ro(e.r),
		r = Ro(e.g),
		o = Ro(e.b),
		n = {
			mode: "xyz50",
			x: 0.7977666449006423 * t + 0.1351812974005331 * r + 0.0313477341283922 * o,
			y: 0.2880748288194013 * t + 0.7118352342418731 * r + 899369387256e-16 * o,
			z: 0 * t + 0 * r + 0.8251046025104602 * o,
		};
	return (e.alpha !== void 0 && (n.alpha = e.alpha), n);
};
/** @line 17 */
(e) => {
	let a = tw(e.r),
		t = tw(e.g),
		r = tw(e.b),
		o = {
			mode: "xyz50",
			x: 0.7977666449006423 * a + 0.1351812974005331 * t + 0.0313477341283922 * r,
			y: 0.2880748288194013 * a + 0.7118352342418731 * t + 899369387256e-16 * r,
			z: 0 * a + 0 * t + 0.8251046025104602 * r,
		};
	return (void 0 !== e.alpha && (o.alpha = e.alpha), o);
};
/**
 * @package culori
 * @version 4.0.2
 * @source https://unpkg.com/culori@4.0.2/src/prophoto/convertXyz50ToProphoto.js
 * @license MIT
 */
/** @line 9 */
(v) => {
	let abs3 = Math.abs(v);
	if (abs3 >= 1 / 512) {
		return Math.sign(v) * Math.pow(abs3, 1 / 1.8);
	}
	return 16 * v;
};
/** @line 9 */
(e) => {
	let t = Math.abs(e);
	return t >= 0.001953125 ? Math.sign(e) * Math.pow(t, 0.5555555555555556) : 16 * e;
};
/** @line 9 */
(e) => {
	let a = Math.abs(e);
	return a >= 1 / 512 ? Math.sign(e) * Math.pow(a, 1 / 1.8) : 16 * e;
};
/** @line 17 */
({ x, y, z, alpha }) => {
	if (x === void 0) x = 0;
	if (y === void 0) y = 0;
	if (z === void 0) z = 0;
	let res = {
		mode: "prophoto",
		r: gamma2(x * 1.3457868816471585 - y * 0.2555720873797946 - 0.0511018649755453 * z),
		g: gamma2(x * -0.5446307051249019 + y * 1.5082477428451466 + 0.0205274474364214 * z),
		b: gamma2(x * 0 + y * 0 + 1.2119675456389452 * z),
	};
	if (alpha !== void 0) {
		res.alpha = alpha;
	}
	return res;
};
/** @line 17 */
({ x: e, y: t, z: r, alpha: o }) => {
	(e === void 0 && (e = 0), t === void 0 && (t = 0), r === void 0 && (r = 0));
	let n = {
		mode: "prophoto",
		r: Lo(e * 1.3457868816471585 - t * 0.2555720873797946 - 0.0511018649755453 * r),
		g: Lo(e * -0.5446307051249019 + t * 1.5082477428451466 + 0.0205274474364214 * r),
		b: Lo(e * 0 + t * 0 + 1.2119675456389452 * r),
	};
	return (o !== void 0 && (n.alpha = o), n);
};
/** @line 17 */
({ x: e, y: a, z: t, alpha: r }) => {
	(void 0 === e && (e = 0), void 0 === a && (a = 0), void 0 === t && (t = 0));
	let o = {
		mode: "prophoto",
		r: tz(1.3457868816471585 * e - 0.2555720873797946 * a - 0.0511018649755453 * t),
		g: tz(-0.5446307051249019 * e + 1.5082477428451466 * a + 0.0205274474364214 * t),
		b: tz(0 * e + 0 * a + 1.2119675456389452 * t),
	};
	return (void 0 !== r && (o.alpha = r), o);
};
/**
 * @package culori
 * @version 4.0.2
 * @source https://unpkg.com/culori@4.0.2/src/random.js
 * @license MIT
 */
/** @line 11 */
(constraints) =>
	Object.keys(constraints).reduce((o, k4) => {
		let v = constraints[k4];
		o[k4] = Array.isArray(v) ? v : [v, v];
		return o;
	}, {});
/** @line 11 */
(e) =>
	Object.keys(e).reduce((t, r) => {
		let o = e[r];
		return ((t[r] = Array.isArray(o) ? o : [o, o]), t);
	}, {});
/** @line 21 */
(mode = "rgb", constraints = {}) => {
	let def = getMode(mode);
	let limits = to_intervals(constraints);
	return def.channels.reduce(
		(res, ch) => {
			if (limits.alpha || ch !== "alpha") {
				res[ch] = rand(limits[ch] || def.ranges[ch]);
			}
			return res;
		},
		{ mode },
	);
};
/** @line 21 */
(e = "rgb", t = {}) => {
	let r = R(e),
		o = Uf(t);
	return r.channels.reduce(
		(n, a) => ((o.alpha || a !== "alpha") && (n[a] = Wf(o[a] || r.ranges[a])), n),
		{ mode: e },
	);
};
/** @line 21 */
(e = "rgb", a = {}) => {
	let t = q(e),
		r = Object.keys(a).reduce((e, t) => {
			let r = a[t];
			return ((e[t] = Array.isArray(r) ? r : [r, r]), e);
		}, {});
	return t.channels.reduce(
		(e, a) => (
			(r.alpha || "alpha" !== a) &&
				(e[a] = (([e, a]) => e + Math.random() * (a - e))(r[a] || t.ranges[a])),
			e
		),
		{ mode: e },
	);
};
/** @line 25 */
(res, ch) => {
	if (limits.alpha || ch !== "alpha") {
		res[ch] = rand(limits[ch] || def.ranges[ch]);
	}
	return res;
};
/**
 * @package culori
 * @version 4.0.2
 * @source https://unpkg.com/culori@4.0.2/src/rec2020/convertRec2020ToXyz65.js
 * @license MIT
 */
/** @line 13 */
(v = 0) => {
	let abs3 = Math.abs(v);
	if (abs3 < β2 * 4.5) {
		return v / 4.5;
	}
	return (Math.sign(v) || 1) * Math.pow((abs3 + α2 - 1) / α2, 1 / 0.45);
};
/** @line 13 */
(e = 0) => {
	let t = Math.abs(e);
	return t < Sf * 4.5 ? e / 4.5 : (Math.sign(e) || 1) * Math.pow((t + _n - 1) / _n, 1 / 0.45);
};
/** @line 13 */
(e = 0) => {
	let a = Math.abs(e);
	return a < 0.08124285829863151
		? e / 4.5
		: (Math.sign(e) || 1) * Math.pow((a + 1.09929682680944 - 1) / 1.09929682680944, 1 / 0.45);
};
/** @line 21 */
(rec20202) => {
	let r2 = linearize3(rec20202.r);
	let g = linearize3(rec20202.g);
	let b = linearize3(rec20202.b);
	let res = {
		mode: "xyz65",
		x: 0.6369580483012911 * r2 + 0.1446169035862083 * g + 0.1688809751641721 * b,
		y: 0.262700212011267 * r2 + 0.6779980715188708 * g + 0.059301716469862 * b,
		z: 0 * r2 + 0.0280726930490874 * g + 1.0609850577107909 * b,
	};
	if (rec20202.alpha !== void 0) {
		res.alpha = rec20202.alpha;
	}
	return res;
};
/** @line 21 */
(e) => {
	let t = Ho(e.r),
		r = Ho(e.g),
		o = Ho(e.b),
		n = {
			mode: "xyz65",
			x: 0.6369580483012911 * t + 0.1446169035862083 * r + 0.1688809751641721 * o,
			y: 0.262700212011267 * t + 0.6779980715188708 * r + 0.059301716469862 * o,
			z: 0 * t + 0.0280726930490874 * r + 1.0609850577107909 * o,
		};
	return (e.alpha !== void 0 && (n.alpha = e.alpha), n);
};
/** @line 21 */
(e) => {
	let a = tq(e.r),
		t = tq(e.g),
		r = tq(e.b),
		o = {
			mode: "xyz65",
			x: 0.6369580483012911 * a + 0.1446169035862083 * t + 0.1688809751641721 * r,
			y: 0.262700212011267 * a + 0.6779980715188708 * t + 0.059301716469862 * r,
			z: 0 * a + 0.0280726930490874 * t + 1.0609850577107909 * r,
		};
	return (void 0 !== e.alpha && (o.alpha = e.alpha), o);
};
/**
 * @package culori
 * @version 4.0.2
 * @source https://unpkg.com/culori@4.0.2/src/rec2020/convertXyz65ToRec2020.js
 * @license MIT
 */
/** @line 12 */
(v) => {
	const abs3 = Math.abs(v);
	if (abs3 > β) {
		return (Math.sign(v) || 1) * (α * Math.pow(abs3, 0.45) - (α - 1));
	}
	return 4.5 * v;
};
/** @line 12 */
(e) => {
	let t = Math.abs(e);
	return t > Hf ? (Math.sign(e) || 1) * (wn * Math.pow(t, 0.45) - (wn - 1)) : 4.5 * e;
};
/** @line 12 */
(e) => {
	let a = Math.abs(e);
	return a > 0.018053968510807
		? (Math.sign(e) || 1) * (1.09929682680944 * Math.pow(a, 0.45) - 0.09929682680944008)
		: 4.5 * e;
};
/** @line 20 */
({ x, y, z, alpha }) => {
	if (x === void 0) x = 0;
	if (y === void 0) y = 0;
	if (z === void 0) z = 0;
	let res = {
		mode: "rec2020",
		r: gamma3(x * 1.7166511879712683 - y * 0.3556707837763925 - 0.2533662813736599 * z),
		g: gamma3(x * -0.6666843518324893 + y * 1.6164812366349395 + 0.0157685458139111 * z),
		b: gamma3(x * 0.0176398574453108 - y * 0.0427706132578085 + 0.9421031212354739 * z),
	};
	if (alpha !== void 0) {
		res.alpha = alpha;
	}
	return res;
};
/** @line 20 */
({ x: e, y: t, z: r, alpha: o }) => {
	(e === void 0 && (e = 0), t === void 0 && (t = 0), r === void 0 && (r = 0));
	let n = {
		mode: "rec2020",
		r: _o(e * 1.7166511879712683 - t * 0.3556707837763925 - 0.2533662813736599 * r),
		g: _o(e * -0.6666843518324893 + t * 1.6164812366349395 + 0.0157685458139111 * r),
		b: _o(e * 0.0176398574453108 - t * 0.0427706132578085 + 0.9421031212354739 * r),
	};
	return (o !== void 0 && (n.alpha = o), n);
};
/** @line 20 */
({ x: e, y: a, z: t, alpha: r }) => {
	(void 0 === e && (e = 0), void 0 === a && (a = 0), void 0 === t && (t = 0));
	let o = {
		mode: "rec2020",
		r: tP(1.7166511879712683 * e - 0.3556707837763925 * a - 0.2533662813736599 * t),
		g: tP(-0.6666843518324893 * e + 1.6164812366349395 * a + 0.0157685458139111 * t),
		b: tP(0.0176398574453108 * e - 0.0427706132578085 * a + 0.9421031212354739 * t),
	};
	return (void 0 !== r && (o.alpha = r), o);
};
/**
 * @package culori
 * @version 4.0.2
 * @source https://unpkg.com/culori@4.0.2/src/rgb/parseHex.js
 * @license MIT
 */
/** @line 5 */
(color) => {
	let match;
	return (match = color.match(hex))
		? parseNumber_default(parseInt(match[1], 16), match[1].length)
		: void 0;
};
/**
 * @package culori
 * @version 4.0.2
 * @source https://unpkg.com/culori@4.0.2/src/rgb/parseNumber.js
 * @license MIT
 */
/** @line 1 */
(color, len) => {
	if (typeof color !== "number") return;
	if (len === 3) {
		return {
			mode: "rgb",
			r: (((color >> 8) & 15) | ((color >> 4) & 240)) / 255,
			g: (((color >> 4) & 15) | (color & 240)) / 255,
			b: ((color & 15) | ((color << 4) & 240)) / 255,
		};
	}
	if (len === 4) {
		return {
			mode: "rgb",
			r: (((color >> 12) & 15) | ((color >> 8) & 240)) / 255,
			g: (((color >> 8) & 15) | ((color >> 4) & 240)) / 255,
			b: (((color >> 4) & 15) | (color & 240)) / 255,
			alpha: ((color & 15) | ((color << 4) & 240)) / 255,
		};
	}
	if (len === 6) {
		return {
			mode: "rgb",
			r: ((color >> 16) & 255) / 255,
			g: ((color >> 8) & 255) / 255,
			b: (color & 255) / 255,
		};
	}
	if (len === 8) {
		return {
			mode: "rgb",
			r: ((color >> 24) & 255) / 255,
			g: ((color >> 16) & 255) / 255,
			b: ((color >> 8) & 255) / 255,
			alpha: (color & 255) / 255,
		};
	}
};
/** @line 1 */
(e, t) => {
	if (typeof e == "number") {
		if (t === 3)
			return {
				mode: "rgb",
				r: (((e >> 8) & 15) | ((e >> 4) & 240)) / 255,
				g: (((e >> 4) & 15) | (e & 240)) / 255,
				b: ((e & 15) | ((e << 4) & 240)) / 255,
			};
		if (t === 4)
			return {
				mode: "rgb",
				r: (((e >> 12) & 15) | ((e >> 8) & 240)) / 255,
				g: (((e >> 8) & 15) | ((e >> 4) & 240)) / 255,
				b: (((e >> 4) & 15) | (e & 240)) / 255,
				alpha: ((e & 15) | ((e << 4) & 240)) / 255,
			};
		if (t === 6)
			return {
				mode: "rgb",
				r: ((e >> 16) & 255) / 255,
				g: ((e >> 8) & 255) / 255,
				b: (e & 255) / 255,
			};
		if (t === 8)
			return {
				mode: "rgb",
				r: ((e >> 24) & 255) / 255,
				g: ((e >> 16) & 255) / 255,
				b: ((e >> 8) & 255) / 255,
				alpha: (e & 255) / 255,
			};
	}
};
/** @line 1 */
(e, a) => {
	if ("number" == typeof e) {
		if (3 === a)
			return {
				mode: "rgb",
				r: (((e >> 8) & 15) | ((e >> 4) & 240)) / 255,
				g: (((e >> 4) & 15) | (240 & e)) / 255,
				b: ((15 & e) | ((e << 4) & 240)) / 255,
			};
		if (4 === a)
			return {
				mode: "rgb",
				r: (((e >> 12) & 15) | ((e >> 8) & 240)) / 255,
				g: (((e >> 8) & 15) | ((e >> 4) & 240)) / 255,
				b: (((e >> 4) & 15) | (240 & e)) / 255,
				alpha: ((15 & e) | ((e << 4) & 240)) / 255,
			};
		if (6 === a)
			return {
				mode: "rgb",
				r: ((e >> 16) & 255) / 255,
				g: ((e >> 8) & 255) / 255,
				b: (255 & e) / 255,
			};
		if (8 === a)
			return {
				mode: "rgb",
				r: ((e >> 24) & 255) / 255,
				g: ((e >> 16) & 255) / 255,
				b: ((e >> 8) & 255) / 255,
				alpha: (255 & e) / 255,
			};
	}
};
/**
 * @package culori
 * @version 4.0.2
 * @source https://unpkg.com/culori@4.0.2/src/rgb/parseRgb.js
 * @license MIT
 */
/** @line 3 */
(function parseRgb(color, parsed) {
	if (!parsed || (parsed[0] !== "rgb" && parsed[0] !== "rgba")) {
		return void 0;
	}
	const res = { mode: "rgb" };
	const [, r2, g, b, alpha] = parsed;
	if (r2.type === Tok.Hue || g.type === Tok.Hue || b.type === Tok.Hue) {
		return void 0;
	}
	if (r2.type !== Tok.None) {
		res.r = r2.type === Tok.Number ? r2.value / 255 : r2.value / 100;
	}
	if (g.type !== Tok.None) {
		res.g = g.type === Tok.Number ? g.value / 255 : g.value / 100;
	}
	if (b.type !== Tok.None) {
		res.b = b.type === Tok.Number ? b.value / 255 : b.value / 100;
	}
	if (alpha.type !== Tok.None) {
		res.alpha = Math.min(
			1,
			Math.max(0, alpha.type === Tok.Number ? alpha.value : alpha.value / 100),
		);
	}
	return res;
});
/** @line 3 */
(function E0(e, t) {
	if (!t || (t[0] !== "rgb" && t[0] !== "rgba")) return;
	let r = { mode: "rgb" },
		[, o, n, a, f] = t;
	if (!(o.type === d.Hue || n.type === d.Hue || a.type === d.Hue))
		return (
			o.type !== d.None && (r.r = o.type === d.Number ? o.value / 255 : o.value / 100),
			n.type !== d.None && (r.g = n.type === d.Number ? n.value / 255 : n.value / 100),
			a.type !== d.None && (r.b = a.type === d.Number ? a.value / 255 : a.value / 100),
			f.type !== d.None &&
				(r.alpha = Math.min(1, Math.max(0, f.type === d.Number ? f.value : f.value / 100))),
			r
		);
});
/**
 * @package culori
 * @version 4.0.2
 * @source https://unpkg.com/culori@4.0.2/src/rgb/parseRgbLegacy.js
 * @license MIT
 */
/** @line 15 */
(color) => {
	let res = { mode: "rgb" };
	let match;
	if ((match = color.match(rgb_num_old))) {
		if (match[1] !== void 0) {
			res.r = match[1] / 255;
		}
		if (match[2] !== void 0) {
			res.g = match[2] / 255;
		}
		if (match[3] !== void 0) {
			res.b = match[3] / 255;
		}
	} else if ((match = color.match(rgb_per_old))) {
		if (match[1] !== void 0) {
			res.r = match[1] / 100;
		}
		if (match[2] !== void 0) {
			res.g = match[2] / 100;
		}
		if (match[3] !== void 0) {
			res.b = match[3] / 100;
		}
	} else {
		return void 0;
	}
	if (match[4] !== void 0) {
		res.alpha = Math.max(0, Math.min(1, match[4] / 100));
	} else if (match[5] !== void 0) {
		res.alpha = Math.max(0, Math.min(1, +match[5]));
	}
	return res;
};
/** @line 15 */
(e) => {
	let t = { mode: "rgb" },
		r;
	if ((r = e.match(_0)))
		(r[1] !== void 0 && (t.r = r[1] / 255),
			r[2] !== void 0 && (t.g = r[2] / 255),
			r[3] !== void 0 && (t.b = r[3] / 255));
	else if ((r = e.match(H0)))
		(r[1] !== void 0 && (t.r = r[1] / 100),
			r[2] !== void 0 && (t.g = r[2] / 100),
			r[3] !== void 0 && (t.b = r[3] / 100));
	else return;
	return (
		r[4] !== void 0
			? (t.alpha = Math.max(0, Math.min(1, r[4] / 100)))
			: r[5] !== void 0 && (t.alpha = Math.max(0, Math.min(1, +r[5]))),
		t
	);
};
/** @line 15 */
(e) => {
	let a,
		t = { mode: "rgb" };
	if ((a = e.match(M)))
		(void 0 !== a[1] && (t.r = a[1] / 255),
			void 0 !== a[2] && (t.g = a[2] / 255),
			void 0 !== a[3] && (t.b = a[3] / 255));
	else {
		if (!(a = e.match(m))) return;
		(void 0 !== a[1] && (t.r = a[1] / 100),
			void 0 !== a[2] && (t.g = a[2] / 100),
			void 0 !== a[3] && (t.b = a[3] / 100));
	}
	return (
		void 0 !== a[4]
			? (t.alpha = Math.max(0, Math.min(1, a[4] / 100)))
			: void 0 !== a[5] && (t.alpha = Math.max(0, Math.min(1, +a[5]))),
		t
	);
};
/**
 * @package culori
 * @version 4.0.2
 * @source https://unpkg.com/culori@4.0.2/src/samples.js
 * @license MIT
 */
/** @line 3 */
(n = 2, γ = 1) => {
	let ease = gamma_default(γ);
	if (n < 2) {
		return n < 1 ? [] : [ease(0.5)];
	}
	let res = [];
	for (let i = 0; i < n; i++) {
		res.push(ease(i / (n - 1)));
	}
	return res;
};
/** @line 3 */
(e = 2, t = 1) => {
	let r = Xr(t);
	if (e < 2) return e < 1 ? [] : [r(0.5)];
	let o = [];
	for (let n = 0; n < e; n++) o.push(r(n / (e - 1)));
	return o;
};
/**
 * @package culori
 * @version 4.0.2
 * @source https://unpkg.com/culori@4.0.2/src/util/hue.js
 * @license MIT
 */
/** @line 1 */
(val, unit) => {
	switch (unit) {
		case "deg":
			return +val;
		case "rad":
			return (val / Math.PI) * 180;
		case "grad":
			return (val / 10) * 9;
		case "turn":
			return val * 360;
	}
};
/** @line 1 */
(e, a) => {
	switch (a) {
		case "deg":
			return +e;
		case "rad":
			return (e / Math.PI) * 180;
		case "grad":
			return (e / 10) * 9;
		case "turn":
			return 360 * e;
	}
};
/**
 * @package culori
 * @version 4.0.2
 * @source https://unpkg.com/culori@4.0.2/src/util/normalizePositions.js
 * @license MIT
 */
/** @line 14 */
(arr) => {
	if (arr[0] === void 0) {
		arr[0] = 0;
	}
	if (arr[arr.length - 1] === void 0) {
		arr[arr.length - 1] = 1;
	}
	let i = 1;
	let j;
	let from_idx;
	let from_pos;
	let inc;
	while (i < arr.length) {
		if (arr[i] === void 0) {
			from_idx = i;
			from_pos = arr[i - 1];
			j = i;
			while (arr[j] === void 0) j++;
			inc = (arr[j] - from_pos) / (j - i + 1);
			while (i < j) {
				arr[i] = from_pos + (i + 1 - from_idx) * inc;
				i++;
			}
		} else if (arr[i] < arr[i - 1]) {
			arr[i] = arr[i - 1];
		}
		i++;
	}
	return arr;
};
/** @line 14 */
(e) => {
	(e[0] === void 0 && (e[0] = 0), e[e.length - 1] === void 0 && (e[e.length - 1] = 1));
	let t = 1,
		r,
		o,
		n,
		a;
	for (; t < e.length;) {
		if (e[t] === void 0) {
			for (o = t, n = e[t - 1], r = t; e[r] === void 0;) r++;
			for (a = (e[r] - n) / (r - t + 1); t < r;) ((e[t] = n + (t + 1 - o) * a), t++);
		} else e[t] < e[t - 1] && (e[t] = e[t - 1]);
		t++;
	}
	return e;
};
/** @line 14 */
(e) => {
	let a, t, r, o;
	(void 0 === e[0] && (e[0] = 0), void 0 === e[e.length - 1] && (e[e.length - 1] = 1));
	let l = 1;
	for (; l < e.length;) {
		if (void 0 === e[l]) {
			for (t = l, r = e[l - 1], a = l; void 0 === e[a];) a++;
			for (o = (e[a] - r) / (a - l + 1); l < a;) ((e[l] = r + (l + 1 - t) * o), l++);
		} else e[l] < e[l - 1] && (e[l] = e[l - 1]);
		l++;
	}
};
/**
 * @package culori
 * @version 4.0.2
 * @source https://unpkg.com/culori@4.0.2/src/wcag.js
 * @license MIT
 */
/** @line 10 */
(function luminance(color) {
	let c2 = converter_default("lrgb")(color);
	return 0.2126 * c2.r + 0.7152 * c2.g + 0.0722 * c2.b;
});
/** @line 18 */
(function contrast(a, b) {
	let L1 = luminance(a);
	let L2 = luminance(b);
	return (Math.max(L1, L2) + 0.05) / (Math.min(L1, L2) + 0.05);
});
/** @line 18 */
(function g0(e, t) {
	let r = $r(e),
		o = $r(t);
	return (Math.max(r, o) + 0.05) / (Math.min(r, o) + 0.05);
});
/**
 * @package culori
 * @version 4.0.2
 * @source https://unpkg.com/culori@4.0.2/src/xyb/convertRgbToXyb.js
 * @license MIT
 */
/** @line 6 */
(color) => {
	const { r: r2, g, b, alpha } = convertRgbToLrgb_default(color);
	const l = transfer(0.3 * r2 + 0.622 * g + 0.078 * b + bias);
	const m = transfer(0.23 * r2 + 0.692 * g + 0.078 * b + bias);
	const s = transfer(
		0.2434226892454782 * r2 + 0.2047674442449682 * g + 0.5518098665095535 * b + bias,
	);
	const res = {
		mode: "xyb",
		x: (l - m) / 2,
		y: (l + m) / 2,
		/* Apply default chroma from luma (subtract Y from B) */
		b: s - (l + m) / 2,
	};
	if (alpha !== void 0) res.alpha = alpha;
	return res;
};
/** @line 6 */
(e) => {
	let { r: t, g: r, b: o, alpha: n } = j(e),
		a = So(0.3 * t + 0.622 * r + 0.078 * o + ie),
		f = So(0.23 * t + 0.692 * r + 0.078 * o + ie),
		i = So(0.2434226892454782 * t + 0.2047674442449682 * r + 0.5518098665095535 * o + ie),
		l = { mode: "xyb", x: (a - f) / 2, y: (a + f) / 2, b: i - (a + f) / 2 };
	return (n !== void 0 && (l.alpha = n), l);
};
/**
 * @package culori
 * @version 4.0.2
 * @source https://unpkg.com/culori@4.0.2/src/xyb/convertXybToRgb.js
 * @license MIT
 */
/** @line 6 */
({ x, y, b, alpha }) => {
	if (x === void 0) x = 0;
	if (y === void 0) y = 0;
	if (b === void 0) b = 0;
	const l = transfer2(x + y) - bias;
	const m = transfer2(y - x) - bias;
	const s = transfer2(b + y) - bias;
	const res = convertLrgbToRgb_default({
		r: 11.031566904639861 * l - 9.866943908131562 * m - 0.16462299650829934 * s,
		g: -3.2541473810744237 * l + 4.418770377582723 * m - 0.16462299650829934 * s,
		b: -3.6588512867136815 * l + 2.7129230459360922 * m + 1.9459282407775895 * s,
	});
	if (alpha !== void 0) res.alpha = alpha;
	return res;
};
/** @line 6 */
({ x: e, y: t, b: r, alpha: o }) => {
	(e === void 0 && (e = 0), t === void 0 && (t = 0), r === void 0 && (r = 0));
	let n = Po(e + t) - ie,
		a = Po(t - e) - ie,
		f = Po(r + t) - ie,
		i = Y({
			r: 11.031566904639861 * n - 9.866943908131562 * a - 0.16462299650829934 * f,
			g: -3.2541473810744237 * n + 4.418770377582723 * a - 0.16462299650829934 * f,
			b: -3.6588512867136815 * n + 2.7129230459360922 * a + 1.9459282407775895 * f,
		});
	return (o !== void 0 && (i.alpha = o), i);
};
/**
 * @package culori
 * @version 4.0.2
 * @source https://unpkg.com/culori@4.0.2/src/xyz50/convertRgbToXyz50.js
 * @license MIT
 */
/** @line 12 */
(rgb5) => {
	let { r: r2, g, b, alpha } = convertRgbToLrgb_default(rgb5);
	let res = {
		mode: "xyz50",
		x: 0.436065742824811 * r2 + 0.3851514688337912 * g + 0.14307845442264197 * b,
		y: 0.22249319175623702 * r2 + 0.7168870538238823 * g + 0.06061979053616537 * b,
		z: 0.013923904500943465 * r2 + 0.09708128566574634 * g + 0.7140993584005155 * b,
	};
	if (alpha !== void 0) {
		res.alpha = alpha;
	}
	return res;
};
/** @line 12 */
(e) => {
	let { r: t, g: r, b: o, alpha: n } = j(e),
		a = {
			mode: "xyz50",
			x: 0.436065742824811 * t + 0.3851514688337912 * r + 0.14307845442264197 * o,
			y: 0.22249319175623702 * t + 0.7168870538238823 * r + 0.06061979053616537 * o,
			z: 0.013923904500943465 * t + 0.09708128566574634 * r + 0.7140993584005155 * o,
		};
	return (n !== void 0 && (a.alpha = n), a);
};
/** @line 12 */
(e) => {
	let { r: a, g: t, b: r, alpha: o } = eu(e),
		l = {
			mode: "xyz50",
			x: 0.436065742824811 * a + 0.3851514688337912 * t + 0.14307845442264197 * r,
			y: 0.22249319175623702 * a + 0.7168870538238823 * t + 0.06061979053616537 * r,
			z: 0.013923904500943465 * a + 0.09708128566574634 * t + 0.7140993584005155 * r,
		};
	return (void 0 !== o && (l.alpha = o), l);
};
/**
 * @package culori
 * @version 4.0.2
 * @source https://unpkg.com/culori@4.0.2/src/xyz50/convertXyz50ToRgb.js
 * @license MIT
 */
/** @line 11 */
({ x, y, z, alpha }) => {
	if (x === void 0) x = 0;
	if (y === void 0) y = 0;
	if (z === void 0) z = 0;
	let res = convertLrgbToRgb_default({
		r: x * 3.1341359569958707 - y * 1.6173863321612538 - 0.4906619460083532 * z,
		g: x * -0.978795502912089 + y * 1.916254567259524 + 0.03344273116131949 * z,
		b: x * 0.07195537988411677 - y * 0.2289768264158322 + 1.405386058324125 * z,
	});
	if (alpha !== void 0) {
		res.alpha = alpha;
	}
	return res;
};
/** @line 11 */
({ x: e, y: t, z: r, alpha: o }) => {
	(e === void 0 && (e = 0), t === void 0 && (t = 0), r === void 0 && (r = 0));
	let n = Y({
		r: e * 3.1341359569958707 - t * 1.6173863321612538 - 0.4906619460083532 * r,
		g: e * -0.978795502912089 + t * 1.916254567259524 + 0.03344273116131949 * r,
		b: e * 0.07195537988411677 - t * 0.2289768264158322 + 1.405386058324125 * r,
	});
	return (o !== void 0 && (n.alpha = o), n);
};
/** @line 11 */
({ x: e, y: a, z: t, alpha: r }) => {
	(void 0 === e && (e = 0), void 0 === a && (a = 0), void 0 === t && (t = 0));
	let o = eb({
		r: 3.1341359569958707 * e - 1.6173863321612538 * a - 0.4906619460083532 * t,
		g: -0.978795502912089 * e + 1.916254567259524 * a + 0.03344273116131949 * t,
		b: 0.07195537988411677 * e - 0.2289768264158322 * a + 1.405386058324125 * t,
	});
	return (void 0 !== r && (o.alpha = r), o);
};
/**
 * @package culori
 * @version 4.0.2
 * @source https://unpkg.com/culori@4.0.2/src/xyz65/convertRgbToXyz65.js
 * @license MIT
 */
/** @line 12 */
(rgb5) => {
	let { r: r2, g, b, alpha } = convertRgbToLrgb_default(rgb5);
	let res = {
		mode: "xyz65",
		x: 0.4123907992659593 * r2 + 0.357584339383878 * g + 0.1804807884018343 * b,
		y: 0.2126390058715102 * r2 + 0.715168678767756 * g + 0.0721923153607337 * b,
		z: 0.0193308187155918 * r2 + 0.119194779794626 * g + 0.9505321522496607 * b,
	};
	if (alpha !== void 0) {
		res.alpha = alpha;
	}
	return res;
};
/** @line 12 */
(e) => {
	let { r: t, g: r, b: o, alpha: n } = j(e),
		a = {
			mode: "xyz65",
			x: 0.4123907992659593 * t + 0.357584339383878 * r + 0.1804807884018343 * o,
			y: 0.2126390058715102 * t + 0.715168678767756 * r + 0.0721923153607337 * o,
			z: 0.0193308187155918 * t + 0.119194779794626 * r + 0.9505321522496607 * o,
		};
	return (n !== void 0 && (a.alpha = n), a);
};
/** @line 12 */
(e) => {
	let { r: a, g: t, b: r, alpha: o } = eu(e),
		l = {
			mode: "xyz65",
			x: 0.4123907992659593 * a + 0.357584339383878 * t + 0.1804807884018343 * r,
			y: 0.2126390058715102 * a + 0.715168678767756 * t + 0.0721923153607337 * r,
			z: 0.0193308187155918 * a + 0.119194779794626 * t + 0.9505321522496607 * r,
		};
	return (void 0 !== o && (l.alpha = o), l);
};
/**
 * @package culori
 * @version 4.0.2
 * @source https://unpkg.com/culori@4.0.2/src/xyz65/convertXyz50ToXyz65.js
 * @license MIT
 */
/** @line 10 */
(xyz502) => {
	let { x, y, z, alpha } = xyz502;
	if (x === void 0) x = 0;
	if (y === void 0) y = 0;
	if (z === void 0) z = 0;
	let res = {
		mode: "xyz65",
		x: 0.9554734527042182 * x - 0.0230985368742614 * y + 0.0632593086610217 * z,
		y: -0.0283697069632081 * x + 1.0099954580058226 * y + 0.021041398966943 * z,
		z: 0.0123140016883199 * x - 0.0205076964334779 * y + 1.3303659366080753 * z,
	};
	if (alpha !== void 0) {
		res.alpha = alpha;
	}
	return res;
};
/** @line 10 */
(e) => {
	let { x: t, y: r, z: o, alpha: n } = e;
	(t === void 0 && (t = 0), r === void 0 && (r = 0), o === void 0 && (o = 0));
	let a = {
		mode: "xyz65",
		x: 0.9554734527042182 * t - 0.0230985368742614 * r + 0.0632593086610217 * o,
		y: -0.0283697069632081 * t + 1.0099954580058226 * r + 0.021041398966943 * o,
		z: 0.0123140016883199 * t - 0.0205076964334779 * r + 1.3303659366080753 * o,
	};
	return (n !== void 0 && (a.alpha = n), a);
};
/** @line 10 */
(e) => {
	let { x: a, y: t, z: r, alpha: o } = e;
	(void 0 === a && (a = 0), void 0 === t && (t = 0), void 0 === r && (r = 0));
	let l = {
		mode: "xyz65",
		x: 0.9554734527042182 * a - 0.0230985368742614 * t + 0.0632593086610217 * r,
		y: -0.0283697069632081 * a + 1.0099954580058226 * t + 0.021041398966943 * r,
		z: 0.0123140016883199 * a - 0.0205076964334779 * t + 1.3303659366080753 * r,
	};
	return (void 0 !== o && (l.alpha = o), l);
};
/**
 * @package culori
 * @version 4.0.2
 * @source https://unpkg.com/culori@4.0.2/src/xyz65/convertXyz65ToRgb.js
 * @license MIT
 */
/** @line 12 */
({ x, y, z, alpha }) => {
	if (x === void 0) x = 0;
	if (y === void 0) y = 0;
	if (z === void 0) z = 0;
	let res = convertLrgbToRgb_default({
		r: x * 3.2409699419045226 - y * 1.537383177570094 - 0.4986107602930034 * z,
		g: x * -0.9692436362808796 + y * 1.8759675015077204 + 0.0415550574071756 * z,
		b: x * 0.0556300796969936 - y * 0.2039769588889765 + 1.0569715142428784 * z,
	});
	if (alpha !== void 0) {
		res.alpha = alpha;
	}
	return res;
};
/** @line 12 */
({ x: e, y: t, z: r, alpha: o }) => {
	(e === void 0 && (e = 0), t === void 0 && (t = 0), r === void 0 && (r = 0));
	let n = Y({
		r: e * 3.2409699419045226 - t * 1.537383177570094 - 0.4986107602930034 * r,
		g: e * -0.9692436362808796 + t * 1.8759675015077204 + 0.0415550574071756 * r,
		b: e * 0.0556300796969936 - t * 0.2039769588889765 + 1.0569715142428784 * r,
	});
	return (o !== void 0 && (n.alpha = o), n);
};
/** @line 12 */
({ x: e, y: a, z: t, alpha: r }) => {
	(void 0 === e && (e = 0), void 0 === a && (a = 0), void 0 === t && (t = 0));
	let o = eb({
		r: 3.2409699419045226 * e - 1.537383177570094 * a - 0.4986107602930034 * t,
		g: -0.9692436362808796 * e + 1.8759675015077204 * a + 0.0415550574071756 * t,
		b: 0.0556300796969936 * e - 0.2039769588889765 * a + 1.0569715142428784 * t,
	});
	return (void 0 !== r && (o.alpha = r), o);
};
/**
 * @package culori
 * @version 4.0.2
 * @source https://unpkg.com/culori@4.0.2/src/xyz65/convertXyz65ToXyz50.js
 * @license MIT
 */
/** @line 10 */
(xyz652) => {
	let { x, y, z, alpha } = xyz652;
	if (x === void 0) x = 0;
	if (y === void 0) y = 0;
	if (z === void 0) z = 0;
	let res = {
		mode: "xyz50",
		x: 1.0479298208405488 * x + 0.0229467933410191 * y - 0.0501922295431356 * z,
		y: 0.0296278156881593 * x + 0.990434484573249 * y - 0.0170738250293851 * z,
		z: -0.0092430581525912 * x + 0.0150551448965779 * y + 0.7518742899580008 * z,
	};
	if (alpha !== void 0) {
		res.alpha = alpha;
	}
	return res;
};
/** @line 10 */
(e) => {
	let { x: t, y: r, z: o, alpha: n } = e;
	(t === void 0 && (t = 0), r === void 0 && (r = 0), o === void 0 && (o = 0));
	let a = {
		mode: "xyz50",
		x: 1.0479298208405488 * t + 0.0229467933410191 * r - 0.0501922295431356 * o,
		y: 0.0296278156881593 * t + 0.990434484573249 * r - 0.0170738250293851 * o,
		z: -0.0092430581525912 * t + 0.0150551448965779 * r + 0.7518742899580008 * o,
	};
	return (n !== void 0 && (a.alpha = n), a);
};
/** @line 10 */
(e) => {
	let { x: a, y: t, z: r, alpha: o } = e;
	(void 0 === a && (a = 0), void 0 === t && (t = 0), void 0 === r && (r = 0));
	let l = {
		mode: "xyz50",
		x: 1.0479298208405488 * a + 0.0229467933410191 * t - 0.0501922295431356 * r,
		y: 0.0296278156881593 * a + 0.990434484573249 * t - 0.0170738250293851 * r,
		z: -0.0092430581525912 * a + 0.0150551448965779 * t + 0.7518742899580008 * r,
	};
	return (void 0 !== o && (l.alpha = o), l);
};
/**
 * @package culori
 * @version 4.0.2
 * @source https://unpkg.com/culori@4.0.2/src/yiq/convertRgbToYiq.js
 * @license MIT
 */
/** @line 1 */
({ r: r2, g, b, alpha }) => {
	if (r2 === void 0) r2 = 0;
	if (g === void 0) g = 0;
	if (b === void 0) b = 0;
	const res = {
		mode: "yiq",
		y: 0.29889531 * r2 + 0.58662247 * g + 0.11448223 * b,
		i: 0.59597799 * r2 - 0.2741761 * g - 0.32180189 * b,
		q: 0.21147017 * r2 - 0.52261711 * g + 0.31114694 * b,
	};
	if (alpha !== void 0) res.alpha = alpha;
	return res;
};
/** @line 1 */
({ r: e, g: t, b: r, alpha: o }) => {
	(e === void 0 && (e = 0), t === void 0 && (t = 0), r === void 0 && (r = 0));
	let n = {
		mode: "yiq",
		y: 0.29889531 * e + 0.58662247 * t + 0.11448223 * r,
		i: 0.59597799 * e - 0.2741761 * t - 0.32180189 * r,
		q: 0.21147017 * e - 0.52261711 * t + 0.31114694 * r,
	};
	return (o !== void 0 && (n.alpha = o), n);
};
/** @line 1 */
({ r: e, g: a, b: t, alpha: r }) => {
	(void 0 === e && (e = 0), void 0 === a && (a = 0), void 0 === t && (t = 0));
	let o = {
		mode: "yiq",
		y: 0.29889531 * e + 0.58662247 * a + 0.11448223 * t,
		i: 0.59597799 * e - 0.2741761 * a - 0.32180189 * t,
		q: 0.21147017 * e - 0.52261711 * a + 0.31114694 * t,
	};
	return (void 0 !== r && (o.alpha = r), o);
};
/**
 * @package culori
 * @version 4.0.2
 * @source https://unpkg.com/culori@4.0.2/src/yiq/convertYiqToRgb.js
 * @license MIT
 */
/** @line 1 */
({ y, i, q, alpha }) => {
	if (y === void 0) y = 0;
	if (i === void 0) i = 0;
	if (q === void 0) q = 0;
	const res = {
		mode: "rgb",
		r: y + 0.95608445 * i + 0.6208885 * q,
		g: y - 0.27137664 * i - 0.6486059 * q,
		b: y - 1.10561724 * i + 1.70250126 * q,
	};
	if (alpha !== void 0) res.alpha = alpha;
	return res;
};
/** @line 1 */
({ y: e, i: t, q: r, alpha: o }) => {
	(e === void 0 && (e = 0), t === void 0 && (t = 0), r === void 0 && (r = 0));
	let n = {
		mode: "rgb",
		r: e + 0.95608445 * t + 0.6208885 * r,
		g: e - 0.27137664 * t - 0.6486059 * r,
		b: e - 1.10561724 * t + 1.70250126 * r,
	};
	return (o !== void 0 && (n.alpha = o), n);
};
/** @line 1 */
({ y: e, i: a, q: t, alpha: r }) => {
	(void 0 === e && (e = 0), void 0 === a && (a = 0), void 0 === t && (t = 0));
	let o = {
		mode: "rgb",
		r: e + 0.95608445 * a + 0.6208885 * t,
		g: e - 0.27137664 * a - 0.6486059 * t,
		b: e - 1.10561724 * a + 1.70250126 * t,
	};
	return (void 0 !== r && (o.alpha = r), o);
};
