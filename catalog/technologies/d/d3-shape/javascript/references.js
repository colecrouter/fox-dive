// Reference data only. Adapted from readable and minified builds, with isolated function wrappers and formatting.
// See REFERENCES-LICENSE.txt for upstream notices.
/**
 * @package d3-shape
 * @version 3.2.1
 * @source https://unpkg.com/d3-shape@3.2.1/dist/d3-shape.mjs
 * @license ISC
 */
/** @line 31 */
(function withPath(shape) {
	let digits = 3;
	shape.digits = function (_) {
		if (!arguments.length) return digits;
		if (_ == null) {
			digits = null;
		} else {
			const d = Math.floor(_);
			if (!(d >= 0)) throw new RangeError(`invalid digits: ${_}`);
			digits = d;
		}
		return shape;
	};
	return () => new Path(digits);
});
/** @line 31 */
(function tt(t) {
	let n = 3;
	return (
		(t.digits = function (i) {
			if (!arguments.length) return n;
			if (i == null) n = null;
			else {
				let e = Math.floor(i);
				if (!(e >= 0)) throw new RangeError(`invalid digits: ${i}`);
				n = e;
			}
			return t;
		}),
		() => new H(n)
	);
});
/** @line 31 */
(function m(t) {
	let i = 3;
	return (
		(t.digits = function (n) {
			if (!arguments.length) return i;
			if (null == n) i = null;
			else {
				let t = Math.floor(n);
				if (!(t >= 0)) throw RangeError(`invalid digits: ${n}`);
				i = t;
			}
			return t;
		}),
		() => new l(i)
	);
});
/** @line 34 */
(function (_) {
	if (!arguments.length) return digits;
	if (_ == null) {
		digits = null;
	} else {
		const d = Math.floor(_);
		if (!(d >= 0)) throw new RangeError(`invalid digits: ${_}`);
		digits = d;
	}
	return shape;
});
/** @line 34 */
(function (i) {
	if (!arguments.length) return n;
	if (i == null) n = null;
	else {
		let e = Math.floor(i);
		if (!(e >= 0)) throw new RangeError(`invalid digits: ${i}`);
		n = e;
	}
	return t;
});
/** @line 34 */
(function (n) {
	if (!arguments.length) return i;
	if (null == n) i = null;
	else {
		let t = Math.floor(n);
		if (!(t >= 0)) throw RangeError(`invalid digits: ${n}`);
		i = t;
	}
	return t;
});
/** @line 69 */
(function intersect(x0, y0, x1, y1, x2, y2, x3, y3) {
	var x10 = x1 - x0,
		y10 = y1 - y0,
		x32 = x3 - x2,
		y32 = y3 - y2,
		t = y32 * x10 - x32 * y10;
	if (t * t < epsilon2) return;
	t = (x32 * (y0 - y2) - y32 * (x0 - x2)) / t;
	return [x0 + t * x10, y0 + t * y10];
});
/** @line 69 */
(function In(t, n, i, e, s, o, h, r) {
	var _ = i - t,
		a = e - n,
		l = h - s,
		u = r - o,
		c = u * _ - l * a;
	if (!(c * c < $)) return ((c = (l * (n - o) - u * (t - s)) / c), [t + c * _, n + c * a]);
});
/** @line 80 */
(function cornerTangents(x0, y0, x1, y1, r1, rc, cw) {
	var x01 = x0 - x1,
		y01 = y0 - y1,
		lo = (cw ? rc : -rc) / sqrt(x01 * x01 + y01 * y01),
		ox = lo * y01,
		oy = -lo * x01,
		x11 = x0 + ox,
		y11 = y0 + oy,
		x10 = x1 + ox,
		y10 = y1 + oy,
		x00 = (x11 + x10) / 2,
		y00 = (y11 + y10) / 2,
		dx = x10 - x11,
		dy = y10 - y11,
		d2 = dx * dx + dy * dy,
		r = r1 - rc,
		D = x11 * y10 - x10 * y11,
		d = (dy < 0 ? -1 : 1) * sqrt(max(0, r * r * d2 - D * D)),
		cx0 = (D * dy - dx * d) / d2,
		cy0 = (-D * dx - dy * d) / d2,
		cx1 = (D * dy + dx * d) / d2,
		cy1 = (-D * dx + dy * d) / d2,
		dx0 = cx0 - x00,
		dy0 = cy0 - y00,
		dx1 = cx1 - x00,
		dy1 = cy1 - y00;
	if (dx0 * dx0 + dy0 * dy0 > dx1 * dx1 + dy1 * dy1) ((cx0 = cx1), (cy0 = cy1));
	return {
		cx: cx0,
		cy: cy0,
		x01: -ox,
		y01: -oy,
		x11: cx0 * (r1 / r - 1),
		y11: cy0 * (r1 / r - 1),
	};
});
/** @line 80 */
(function rt(t, n, i, e, s, o, h) {
	var r = t - i,
		_ = n - e,
		a = (h ? o : -o) / T(r * r + _ * _),
		l = a * _,
		u = -a * r,
		c = t + l,
		f = n + u,
		d = i + l,
		v = e + u,
		w = (c + d) / 2,
		m = (f + v) / 2,
		k = d - c,
		b = v - f,
		g = k * k + b * b,
		M = s - o,
		N = c * v - d * f,
		Y = (b < 0 ? -1 : 1) * T(On(0, M * M * g - N * N)),
		B = (N * b - k * Y) / g,
		L = (-N * k - b * Y) / g,
		O = (N * b + k * Y) / g,
		A = (-N * k + b * Y) / g,
		R = B - w,
		y = L - m,
		x = O - w,
		V = A - m;
	return (
		R * R + y * y > x * x + V * V && ((B = O), (L = A)),
		{ cx: B, cy: L, x01: -l, y01: -u, x11: B * (s / M - 1), y11: L * (s / M - 1) }
	);
});
/** @line 121 */
(function arc() {
	var innerRadius = arcInnerRadius,
		outerRadius = arcOuterRadius,
		cornerRadius = constant(0),
		padRadius = null,
		startAngle = arcStartAngle,
		endAngle = arcEndAngle,
		padAngle = arcPadAngle,
		context = null,
		path2 = withPath(arc2);
	function arc2() {
		var buffer,
			r,
			r0 = +innerRadius.apply(this, arguments),
			r1 = +outerRadius.apply(this, arguments),
			a0 = startAngle.apply(this, arguments) - halfPi,
			a1 = endAngle.apply(this, arguments) - halfPi,
			da = abs(a1 - a0),
			cw = a1 > a0;
		if (!context) context = buffer = path2();
		if (r1 < r0) ((r = r1), (r1 = r0), (r0 = r));
		if (!(r1 > epsilon2)) context.moveTo(0, 0);
		else if (da > tau2 - epsilon2) {
			context.moveTo(r1 * cos(a0), r1 * sin(a0));
			context.arc(0, 0, r1, a0, a1, !cw);
			if (r0 > epsilon2) {
				context.moveTo(r0 * cos(a1), r0 * sin(a1));
				context.arc(0, 0, r0, a1, a0, cw);
			}
		} else {
			var a01 = a0,
				a11 = a1,
				a00 = a0,
				a10 = a1,
				da0 = da,
				da1 = da,
				ap = padAngle.apply(this, arguments) / 2,
				rp =
					ap > epsilon2 &&
					(padRadius ? +padRadius.apply(this, arguments) : sqrt(r0 * r0 + r1 * r1)),
				rc = min(abs(r1 - r0) / 2, +cornerRadius.apply(this, arguments)),
				rc0 = rc,
				rc1 = rc,
				t0,
				t1;
			if (rp > epsilon2) {
				var p0 = asin((rp / r0) * sin(ap)),
					p1 = asin((rp / r1) * sin(ap));
				if ((da0 -= p0 * 2) > epsilon2) ((p0 *= cw ? 1 : -1), (a00 += p0), (a10 -= p0));
				else ((da0 = 0), (a00 = a10 = (a0 + a1) / 2));
				if ((da1 -= p1 * 2) > epsilon2) ((p1 *= cw ? 1 : -1), (a01 += p1), (a11 -= p1));
				else ((da1 = 0), (a01 = a11 = (a0 + a1) / 2));
			}
			var x01 = r1 * cos(a01),
				y01 = r1 * sin(a01),
				x10 = r0 * cos(a10),
				y10 = r0 * sin(a10);
			if (rc > epsilon2) {
				var x11 = r1 * cos(a11),
					y11 = r1 * sin(a11),
					x00 = r0 * cos(a00),
					y00 = r0 * sin(a00),
					oc;
				if (da < pi2) {
					if ((oc = intersect(x01, y01, x00, y00, x11, y11, x10, y10))) {
						var ax = x01 - oc[0],
							ay = y01 - oc[1],
							bx = x11 - oc[0],
							by = y11 - oc[1],
							kc =
								1 /
								sin(
									acos((ax * bx + ay * by) / (sqrt(ax * ax + ay * ay) * sqrt(bx * bx + by * by))) /
										2,
								),
							lc = sqrt(oc[0] * oc[0] + oc[1] * oc[1]);
						rc0 = min(rc, (r0 - lc) / (kc - 1));
						rc1 = min(rc, (r1 - lc) / (kc + 1));
					} else {
						rc0 = rc1 = 0;
					}
				}
			}
			if (!(da1 > epsilon2)) context.moveTo(x01, y01);
			else if (rc1 > epsilon2) {
				t0 = cornerTangents(x00, y00, x01, y01, r1, rc1, cw);
				t1 = cornerTangents(x11, y11, x10, y10, r1, rc1, cw);
				context.moveTo(t0.cx + t0.x01, t0.cy + t0.y01);
				if (rc1 < rc)
					context.arc(t0.cx, t0.cy, rc1, atan2(t0.y01, t0.x01), atan2(t1.y01, t1.x01), !cw);
				else {
					context.arc(t0.cx, t0.cy, rc1, atan2(t0.y01, t0.x01), atan2(t0.y11, t0.x11), !cw);
					context.arc(
						0,
						0,
						r1,
						atan2(t0.cy + t0.y11, t0.cx + t0.x11),
						atan2(t1.cy + t1.y11, t1.cx + t1.x11),
						!cw,
					);
					context.arc(t1.cx, t1.cy, rc1, atan2(t1.y11, t1.x11), atan2(t1.y01, t1.x01), !cw);
				}
			} else (context.moveTo(x01, y01), context.arc(0, 0, r1, a01, a11, !cw));
			if (!(r0 > epsilon2) || !(da0 > epsilon2)) context.lineTo(x10, y10);
			else if (rc0 > epsilon2) {
				t0 = cornerTangents(x10, y10, x11, y11, r0, -rc0, cw);
				t1 = cornerTangents(x01, y01, x00, y00, r0, -rc0, cw);
				context.lineTo(t0.cx + t0.x01, t0.cy + t0.y01);
				if (rc0 < rc)
					context.arc(t0.cx, t0.cy, rc0, atan2(t0.y01, t0.x01), atan2(t1.y01, t1.x01), !cw);
				else {
					context.arc(t0.cx, t0.cy, rc0, atan2(t0.y01, t0.x01), atan2(t0.y11, t0.x11), !cw);
					context.arc(
						0,
						0,
						r0,
						atan2(t0.cy + t0.y11, t0.cx + t0.x11),
						atan2(t1.cy + t1.y11, t1.cx + t1.x11),
						cw,
					);
					context.arc(t1.cx, t1.cy, rc0, atan2(t1.y11, t1.x11), atan2(t1.y01, t1.x01), !cw);
				}
			} else context.arc(0, 0, r0, a10, a00, cw);
		}
		context.closePath();
		if (buffer) return ((context = null), buffer + "" || null);
	}
	arc2.centroid = function () {
		var r = (+innerRadius.apply(this, arguments) + +outerRadius.apply(this, arguments)) / 2,
			a2 = (+startAngle.apply(this, arguments) + +endAngle.apply(this, arguments)) / 2 - pi2 / 2;
		return [cos(a2) * r, sin(a2) * r];
	};
	arc2.innerRadius = function (_) {
		return arguments.length
			? ((innerRadius = typeof _ === "function" ? _ : constant(+_)), arc2)
			: innerRadius;
	};
	arc2.outerRadius = function (_) {
		return arguments.length
			? ((outerRadius = typeof _ === "function" ? _ : constant(+_)), arc2)
			: outerRadius;
	};
	arc2.cornerRadius = function (_) {
		return arguments.length
			? ((cornerRadius = typeof _ === "function" ? _ : constant(+_)), arc2)
			: cornerRadius;
	};
	arc2.padRadius = function (_) {
		return arguments.length
			? ((padRadius = _ == null ? null : typeof _ === "function" ? _ : constant(+_)), arc2)
			: padRadius;
	};
	arc2.startAngle = function (_) {
		return arguments.length
			? ((startAngle = typeof _ === "function" ? _ : constant(+_)), arc2)
			: startAngle;
	};
	arc2.endAngle = function (_) {
		return arguments.length
			? ((endAngle = typeof _ === "function" ? _ : constant(+_)), arc2)
			: endAngle;
	};
	arc2.padAngle = function (_) {
		return arguments.length
			? ((padAngle = typeof _ === "function" ? _ : constant(+_)), arc2)
			: padAngle;
	};
	arc2.context = function (_) {
		return arguments.length ? ((context = _ == null ? null : _), arc2) : context;
	};
	return arc2;
});
/** @line 121 */
(function Dn() {
	var t = Xn,
		n = Yn,
		i = p(0),
		e = null,
		s = Bn,
		o = Ln,
		h = zn,
		r = null,
		_ = tt(a);
	function a() {
		var l,
			u,
			c = +t.apply(this, arguments),
			f = +n.apply(this, arguments),
			d = s.apply(this, arguments) - ht,
			v = o.apply(this, arguments) - ht,
			w = Dt(v - d),
			m = v > d;
		if ((r || (r = l = _()), f < c && ((u = f), (f = c), (c = u)), !(f > $))) r.moveTo(0, 0);
		else if (w > z - $)
			(r.moveTo(f * X(d), f * E(d)),
				r.arc(0, 0, f, d, v, !m),
				c > $ && (r.moveTo(c * X(v), c * E(v)), r.arc(0, 0, c, v, d, m)));
		else {
			var k = d,
				b = v,
				g = d,
				M = v,
				N = w,
				Y = w,
				B = h.apply(this, arguments) / 2,
				L = B > $ && (e ? +e.apply(this, arguments) : T(c * c + f * f)),
				O = Q(Dt(f - c) / 2, +i.apply(this, arguments)),
				A = O,
				R = O,
				y,
				x;
			if (L > $) {
				var V = Vt((L / c) * E(B)),
					nt = Vt((L / f) * E(B));
				((N -= V * 2) > $
					? ((V *= m ? 1 : -1), (g += V), (M -= V))
					: ((N = 0), (g = M = (d + v) / 2)),
					(Y -= nt * 2) > $
						? ((nt *= m ? 1 : -1), (k += nt), (b -= nt))
						: ((Y = 0), (k = b = (d + v) / 2)));
			}
			var Z = f * X(k),
				F = f * E(k),
				it = c * X(M),
				et = c * E(M);
			if (O > $) {
				var st = f * X(b),
					ot = f * E(b),
					vt = c * X(g),
					xt = c * E(g),
					q;
				if (w < I)
					if ((q = In(Z, F, vt, xt, st, ot, it, et))) {
						var gt = Z - q[0],
							Tt = F - q[1],
							bt = st - q[0],
							kt = ot - q[1],
							Bt =
								1 / E(qn((gt * bt + Tt * kt) / (T(gt * gt + Tt * Tt) * T(bt * bt + kt * kt))) / 2),
							Lt = T(q[0] * q[0] + q[1] * q[1]);
						((A = Q(O, (c - Lt) / (Bt - 1))), (R = Q(O, (f - Lt) / (Bt + 1))));
					} else A = R = 0;
			}
			(Y > $
				? R > $
					? ((y = rt(vt, xt, Z, F, f, R, m)),
						(x = rt(st, ot, it, et, f, R, m)),
						r.moveTo(y.cx + y.x01, y.cy + y.y01),
						R < O
							? r.arc(y.cx, y.cy, R, S(y.y01, y.x01), S(x.y01, x.x01), !m)
							: (r.arc(y.cx, y.cy, R, S(y.y01, y.x01), S(y.y11, y.x11), !m),
								r.arc(0, 0, f, S(y.cy + y.y11, y.cx + y.x11), S(x.cy + x.y11, x.cx + x.x11), !m),
								r.arc(x.cx, x.cy, R, S(x.y11, x.x11), S(x.y01, x.x01), !m)))
					: (r.moveTo(Z, F), r.arc(0, 0, f, k, b, !m))
				: r.moveTo(Z, F),
				!(c > $) || !(N > $)
					? r.lineTo(it, et)
					: A > $
						? ((y = rt(it, et, st, ot, c, -A, m)),
							(x = rt(Z, F, vt, xt, c, -A, m)),
							r.lineTo(y.cx + y.x01, y.cy + y.y01),
							A < O
								? r.arc(y.cx, y.cy, A, S(y.y01, y.x01), S(x.y01, x.x01), !m)
								: (r.arc(y.cx, y.cy, A, S(y.y01, y.x01), S(y.y11, y.x11), !m),
									r.arc(0, 0, c, S(y.cy + y.y11, y.cx + y.x11), S(x.cy + x.y11, x.cx + x.x11), m),
									r.arc(x.cx, x.cy, A, S(x.y11, x.x11), S(x.y01, x.x01), !m)))
						: r.arc(0, 0, c, M, g, m));
		}
		if ((r.closePath(), l)) return ((r = null), l + "" || null);
	}
	return (
		(a.centroid = function () {
			var l = (+t.apply(this, arguments) + +n.apply(this, arguments)) / 2,
				u = (+s.apply(this, arguments) + +o.apply(this, arguments)) / 2 - I / 2;
			return [X(u) * l, E(u) * l];
		}),
		(a.innerRadius = function (l) {
			return arguments.length ? ((t = typeof l == "function" ? l : p(+l)), a) : t;
		}),
		(a.outerRadius = function (l) {
			return arguments.length ? ((n = typeof l == "function" ? l : p(+l)), a) : n;
		}),
		(a.cornerRadius = function (l) {
			return arguments.length ? ((i = typeof l == "function" ? l : p(+l)), a) : i;
		}),
		(a.padRadius = function (l) {
			return arguments.length
				? ((e = l == null ? null : typeof l == "function" ? l : p(+l)), a)
				: e;
		}),
		(a.startAngle = function (l) {
			return arguments.length ? ((s = typeof l == "function" ? l : p(+l)), a) : s;
		}),
		(a.endAngle = function (l) {
			return arguments.length ? ((o = typeof l == "function" ? l : p(+l)), a) : o;
		}),
		(a.padAngle = function (l) {
			return arguments.length ? ((h = typeof l == "function" ? l : p(+l)), a) : h;
		}),
		(a.context = function (l) {
			return arguments.length ? ((r = l ?? null), a) : r;
		}),
		a
	);
});
/** @line 121 */
(function A() {
	var t = w,
		i = k,
		n = a(0),
		e = null,
		s = $,
		o = M,
		h = S,
		_ = null,
		r = m(l);
	function l() {
		var l,
			a,
			y = +t.apply(this, arguments),
			m = +i.apply(this, arguments),
			w = s.apply(this, arguments) - T,
			k = o.apply(this, arguments) - T,
			$ = c(k - w),
			M = k > w;
		if ((_ || (_ = l = r()), m < y && ((a = m), (m = y), (y = a)), m > 1e-12))
			if ($ > g - 1e-12)
				(_.moveTo(m * f(w), m * p(w)),
					_.arc(0, 0, m, w, k, !M),
					y > 1e-12 && (_.moveTo(y * f(k), y * p(k)), _.arc(0, 0, y, k, w, M)));
			else {
				var S,
					A,
					P = w,
					C = k,
					R = w,
					O = k,
					z = $,
					q = $,
					X = h.apply(this, arguments) / 2,
					Y = X > 1e-12 && (e ? +e.apply(this, arguments) : v(y * y + m * m)),
					B = x(c(m - y) / 2, +n.apply(this, arguments)),
					L = B,
					I = B;
				if (Y > 1e-12) {
					var N = b((Y / y) * p(X)),
						D = b((Y / m) * p(X));
					((z -= 2 * N) > 1e-12
						? ((N *= M ? 1 : -1), (R += N), (O -= N))
						: ((z = 0), (R = O = (w + k) / 2)),
						(q -= 2 * D) > 1e-12
							? ((D *= M ? 1 : -1), (P += D), (C -= D))
							: ((q = 0), (P = C = (w + k) / 2)));
				}
				var j = m * f(P),
					V = m * p(P),
					W = y * f(O),
					Z = y * p(O);
				if (B > 1e-12) {
					var F,
						H = m * f(C),
						Q = m * p(C),
						G = y * f(R),
						J = y * p(R);
					if ($ < d)
						if (
							(F = (function (t, i, n, e, s, o, h, _) {
								var r = n - t,
									l = e - i,
									a = h - s,
									c = _ - o,
									u = c * r - a * l;
								if (!(u * u < 1e-12))
									return ((u = (a * (i - o) - c * (t - s)) / u), [t + u * r, i + u * l]);
							})(j, V, G, J, H, Q, W, Z))
						) {
							var K,
								U = j - F[0],
								tt = V - F[1],
								ti = H - F[0],
								tn = Q - F[1],
								te =
									1 /
									p(
										((K = (U * ti + tt * tn) / (v(U * U + tt * tt) * v(ti * ti + tn * tn))) > 1
											? 0
											: K < -1
												? d
												: Math.acos(K)) / 2,
									),
								ts = v(F[0] * F[0] + F[1] * F[1]);
							((L = x(B, (y - ts) / (te - 1))), (I = x(B, (m - ts) / (te + 1))));
						} else L = I = 0;
				}
				(q > 1e-12
					? I > 1e-12
						? ((S = E(G, J, j, V, m, I, M)),
							(A = E(H, Q, W, Z, m, I, M)),
							_.moveTo(S.cx + S.x01, S.cy + S.y01),
							I < B
								? _.arc(S.cx, S.cy, I, u(S.y01, S.x01), u(A.y01, A.x01), !M)
								: (_.arc(S.cx, S.cy, I, u(S.y01, S.x01), u(S.y11, S.x11), !M),
									_.arc(0, 0, m, u(S.cy + S.y11, S.cx + S.x11), u(A.cy + A.y11, A.cx + A.x11), !M),
									_.arc(A.cx, A.cy, I, u(A.y11, A.x11), u(A.y01, A.x01), !M)))
						: (_.moveTo(j, V), _.arc(0, 0, m, P, C, !M))
					: _.moveTo(j, V),
					y > 1e-12 && z > 1e-12
						? L > 1e-12
							? ((S = E(W, Z, H, Q, y, -L, M)),
								(A = E(j, V, G, J, y, -L, M)),
								_.lineTo(S.cx + S.x01, S.cy + S.y01),
								L < B
									? _.arc(S.cx, S.cy, L, u(S.y01, S.x01), u(A.y01, A.x01), !M)
									: (_.arc(S.cx, S.cy, L, u(S.y01, S.x01), u(S.y11, S.x11), !M),
										_.arc(0, 0, y, u(S.cy + S.y11, S.cx + S.x11), u(A.cy + A.y11, A.cx + A.x11), M),
										_.arc(A.cx, A.cy, L, u(A.y11, A.x11), u(A.y01, A.x01), !M)))
							: _.arc(0, 0, y, O, R, M)
						: _.lineTo(W, Z));
			}
		else _.moveTo(0, 0);
		if ((_.closePath(), l)) return ((_ = null), l + "" || null);
	}
	return (
		(l.centroid = function () {
			var n = (+t.apply(this, arguments) + +i.apply(this, arguments)) / 2,
				e = (+s.apply(this, arguments) + +o.apply(this, arguments)) / 2 - d / 2;
			return [f(e) * n, p(e) * n];
		}),
		(l.innerRadius = function (i) {
			return arguments.length ? ((t = "function" == typeof i ? i : a(+i)), l) : t;
		}),
		(l.outerRadius = function (t) {
			return arguments.length ? ((i = "function" == typeof t ? t : a(+t)), l) : i;
		}),
		(l.cornerRadius = function (t) {
			return arguments.length ? ((n = "function" == typeof t ? t : a(+t)), l) : n;
		}),
		(l.padRadius = function (t) {
			return arguments.length
				? ((e = null == t ? null : "function" == typeof t ? t : a(+t)), l)
				: e;
		}),
		(l.startAngle = function (t) {
			return arguments.length ? ((s = "function" == typeof t ? t : a(+t)), l) : s;
		}),
		(l.endAngle = function (t) {
			return arguments.length ? ((o = "function" == typeof t ? t : a(+t)), l) : o;
		}),
		(l.padAngle = function (t) {
			return arguments.length ? ((h = "function" == typeof t ? t : a(+t)), l) : h;
		}),
		(l.context = function (t) {
			return arguments.length ? ((_ = null == t ? null : t), l) : _;
		}),
		l
	);
});
/** @line 132 */
(function arc2() {
	var buffer,
		r,
		r0 = +innerRadius.apply(this, arguments),
		r1 = +outerRadius.apply(this, arguments),
		a0 = startAngle.apply(this, arguments) - halfPi,
		a1 = endAngle.apply(this, arguments) - halfPi,
		da = abs(a1 - a0),
		cw = a1 > a0;
	if (!context) context = buffer = path2();
	if (r1 < r0) ((r = r1), (r1 = r0), (r0 = r));
	if (!(r1 > epsilon2)) context.moveTo(0, 0);
	else if (da > tau2 - epsilon2) {
		context.moveTo(r1 * cos(a0), r1 * sin(a0));
		context.arc(0, 0, r1, a0, a1, !cw);
		if (r0 > epsilon2) {
			context.moveTo(r0 * cos(a1), r0 * sin(a1));
			context.arc(0, 0, r0, a1, a0, cw);
		}
	} else {
		var a01 = a0,
			a11 = a1,
			a00 = a0,
			a10 = a1,
			da0 = da,
			da1 = da,
			ap = padAngle.apply(this, arguments) / 2,
			rp =
				ap > epsilon2 && (padRadius ? +padRadius.apply(this, arguments) : sqrt(r0 * r0 + r1 * r1)),
			rc = min(abs(r1 - r0) / 2, +cornerRadius.apply(this, arguments)),
			rc0 = rc,
			rc1 = rc,
			t0,
			t1;
		if (rp > epsilon2) {
			var p0 = asin((rp / r0) * sin(ap)),
				p1 = asin((rp / r1) * sin(ap));
			if ((da0 -= p0 * 2) > epsilon2) ((p0 *= cw ? 1 : -1), (a00 += p0), (a10 -= p0));
			else ((da0 = 0), (a00 = a10 = (a0 + a1) / 2));
			if ((da1 -= p1 * 2) > epsilon2) ((p1 *= cw ? 1 : -1), (a01 += p1), (a11 -= p1));
			else ((da1 = 0), (a01 = a11 = (a0 + a1) / 2));
		}
		var x01 = r1 * cos(a01),
			y01 = r1 * sin(a01),
			x10 = r0 * cos(a10),
			y10 = r0 * sin(a10);
		if (rc > epsilon2) {
			var x11 = r1 * cos(a11),
				y11 = r1 * sin(a11),
				x00 = r0 * cos(a00),
				y00 = r0 * sin(a00),
				oc;
			if (da < pi2) {
				if ((oc = intersect(x01, y01, x00, y00, x11, y11, x10, y10))) {
					var ax = x01 - oc[0],
						ay = y01 - oc[1],
						bx = x11 - oc[0],
						by = y11 - oc[1],
						kc =
							1 /
							sin(
								acos((ax * bx + ay * by) / (sqrt(ax * ax + ay * ay) * sqrt(bx * bx + by * by))) / 2,
							),
						lc = sqrt(oc[0] * oc[0] + oc[1] * oc[1]);
					rc0 = min(rc, (r0 - lc) / (kc - 1));
					rc1 = min(rc, (r1 - lc) / (kc + 1));
				} else {
					rc0 = rc1 = 0;
				}
			}
		}
		if (!(da1 > epsilon2)) context.moveTo(x01, y01);
		else if (rc1 > epsilon2) {
			t0 = cornerTangents(x00, y00, x01, y01, r1, rc1, cw);
			t1 = cornerTangents(x11, y11, x10, y10, r1, rc1, cw);
			context.moveTo(t0.cx + t0.x01, t0.cy + t0.y01);
			if (rc1 < rc)
				context.arc(t0.cx, t0.cy, rc1, atan2(t0.y01, t0.x01), atan2(t1.y01, t1.x01), !cw);
			else {
				context.arc(t0.cx, t0.cy, rc1, atan2(t0.y01, t0.x01), atan2(t0.y11, t0.x11), !cw);
				context.arc(
					0,
					0,
					r1,
					atan2(t0.cy + t0.y11, t0.cx + t0.x11),
					atan2(t1.cy + t1.y11, t1.cx + t1.x11),
					!cw,
				);
				context.arc(t1.cx, t1.cy, rc1, atan2(t1.y11, t1.x11), atan2(t1.y01, t1.x01), !cw);
			}
		} else (context.moveTo(x01, y01), context.arc(0, 0, r1, a01, a11, !cw));
		if (!(r0 > epsilon2) || !(da0 > epsilon2)) context.lineTo(x10, y10);
		else if (rc0 > epsilon2) {
			t0 = cornerTangents(x10, y10, x11, y11, r0, -rc0, cw);
			t1 = cornerTangents(x01, y01, x00, y00, r0, -rc0, cw);
			context.lineTo(t0.cx + t0.x01, t0.cy + t0.y01);
			if (rc0 < rc)
				context.arc(t0.cx, t0.cy, rc0, atan2(t0.y01, t0.x01), atan2(t1.y01, t1.x01), !cw);
			else {
				context.arc(t0.cx, t0.cy, rc0, atan2(t0.y01, t0.x01), atan2(t0.y11, t0.x11), !cw);
				context.arc(
					0,
					0,
					r0,
					atan2(t0.cy + t0.y11, t0.cx + t0.x11),
					atan2(t1.cy + t1.y11, t1.cx + t1.x11),
					cw,
				);
				context.arc(t1.cx, t1.cy, rc0, atan2(t1.y11, t1.x11), atan2(t1.y01, t1.x01), !cw);
			}
		} else context.arc(0, 0, r0, a10, a00, cw);
	}
	context.closePath();
	if (buffer) return ((context = null), buffer + "" || null);
});
/** @line 132 */
(function a() {
	var l,
		u,
		c = +t.apply(this, arguments),
		f = +n.apply(this, arguments),
		d = s.apply(this, arguments) - ht,
		v = o.apply(this, arguments) - ht,
		w = Dt(v - d),
		m = v > d;
	if ((r || (r = l = _()), f < c && ((u = f), (f = c), (c = u)), !(f > $))) r.moveTo(0, 0);
	else if (w > z - $)
		(r.moveTo(f * X(d), f * E(d)),
			r.arc(0, 0, f, d, v, !m),
			c > $ && (r.moveTo(c * X(v), c * E(v)), r.arc(0, 0, c, v, d, m)));
	else {
		var k = d,
			b = v,
			g = d,
			M = v,
			N = w,
			Y = w,
			B = h.apply(this, arguments) / 2,
			L = B > $ && (e ? +e.apply(this, arguments) : T(c * c + f * f)),
			O = Q(Dt(f - c) / 2, +i.apply(this, arguments)),
			A = O,
			R = O,
			y,
			x;
		if (L > $) {
			var V = Vt((L / c) * E(B)),
				nt = Vt((L / f) * E(B));
			((N -= V * 2) > $
				? ((V *= m ? 1 : -1), (g += V), (M -= V))
				: ((N = 0), (g = M = (d + v) / 2)),
				(Y -= nt * 2) > $
					? ((nt *= m ? 1 : -1), (k += nt), (b -= nt))
					: ((Y = 0), (k = b = (d + v) / 2)));
		}
		var Z = f * X(k),
			F = f * E(k),
			it = c * X(M),
			et = c * E(M);
		if (O > $) {
			var st = f * X(b),
				ot = f * E(b),
				vt = c * X(g),
				xt = c * E(g),
				q;
			if (w < I)
				if ((q = In(Z, F, vt, xt, st, ot, it, et))) {
					var gt = Z - q[0],
						Tt = F - q[1],
						bt = st - q[0],
						kt = ot - q[1],
						Bt = 1 / E(qn((gt * bt + Tt * kt) / (T(gt * gt + Tt * Tt) * T(bt * bt + kt * kt))) / 2),
						Lt = T(q[0] * q[0] + q[1] * q[1]);
					((A = Q(O, (c - Lt) / (Bt - 1))), (R = Q(O, (f - Lt) / (Bt + 1))));
				} else A = R = 0;
		}
		(Y > $
			? R > $
				? ((y = rt(vt, xt, Z, F, f, R, m)),
					(x = rt(st, ot, it, et, f, R, m)),
					r.moveTo(y.cx + y.x01, y.cy + y.y01),
					R < O
						? r.arc(y.cx, y.cy, R, S(y.y01, y.x01), S(x.y01, x.x01), !m)
						: (r.arc(y.cx, y.cy, R, S(y.y01, y.x01), S(y.y11, y.x11), !m),
							r.arc(0, 0, f, S(y.cy + y.y11, y.cx + y.x11), S(x.cy + x.y11, x.cx + x.x11), !m),
							r.arc(x.cx, x.cy, R, S(x.y11, x.x11), S(x.y01, x.x01), !m)))
				: (r.moveTo(Z, F), r.arc(0, 0, f, k, b, !m))
			: r.moveTo(Z, F),
			!(c > $) || !(N > $)
				? r.lineTo(it, et)
				: A > $
					? ((y = rt(it, et, st, ot, c, -A, m)),
						(x = rt(Z, F, vt, xt, c, -A, m)),
						r.lineTo(y.cx + y.x01, y.cy + y.y01),
						A < O
							? r.arc(y.cx, y.cy, A, S(y.y01, y.x01), S(x.y01, x.x01), !m)
							: (r.arc(y.cx, y.cy, A, S(y.y01, y.x01), S(y.y11, y.x11), !m),
								r.arc(0, 0, c, S(y.cy + y.y11, y.cx + y.x11), S(x.cy + x.y11, x.cx + x.x11), m),
								r.arc(x.cx, x.cy, A, S(x.y11, x.x11), S(x.y01, x.x01), !m)))
					: r.arc(0, 0, c, M, g, m));
	}
	if ((r.closePath(), l)) return ((r = null), l + "" || null);
});
/** @line 132 */
(function l() {
	var l,
		a,
		y = +t.apply(this, arguments),
		m = +i.apply(this, arguments),
		w = s.apply(this, arguments) - T,
		k = o.apply(this, arguments) - T,
		$ = c(k - w),
		M = k > w;
	if ((_ || (_ = l = r()), m < y && ((a = m), (m = y), (y = a)), m > 1e-12))
		if ($ > g - 1e-12)
			(_.moveTo(m * f(w), m * p(w)),
				_.arc(0, 0, m, w, k, !M),
				y > 1e-12 && (_.moveTo(y * f(k), y * p(k)), _.arc(0, 0, y, k, w, M)));
		else {
			var S,
				A,
				P = w,
				C = k,
				R = w,
				O = k,
				z = $,
				q = $,
				X = h.apply(this, arguments) / 2,
				Y = X > 1e-12 && (e ? +e.apply(this, arguments) : v(y * y + m * m)),
				B = x(c(m - y) / 2, +n.apply(this, arguments)),
				L = B,
				I = B;
			if (Y > 1e-12) {
				var N = b((Y / y) * p(X)),
					D = b((Y / m) * p(X));
				((z -= 2 * N) > 1e-12
					? ((N *= M ? 1 : -1), (R += N), (O -= N))
					: ((z = 0), (R = O = (w + k) / 2)),
					(q -= 2 * D) > 1e-12
						? ((D *= M ? 1 : -1), (P += D), (C -= D))
						: ((q = 0), (P = C = (w + k) / 2)));
			}
			var j = m * f(P),
				V = m * p(P),
				W = y * f(O),
				Z = y * p(O);
			if (B > 1e-12) {
				var F,
					H = m * f(C),
					Q = m * p(C),
					G = y * f(R),
					J = y * p(R);
				if ($ < d)
					if (
						(F = (function (t, i, n, e, s, o, h, _) {
							var r = n - t,
								l = e - i,
								a = h - s,
								c = _ - o,
								u = c * r - a * l;
							if (!(u * u < 1e-12))
								return ((u = (a * (i - o) - c * (t - s)) / u), [t + u * r, i + u * l]);
						})(j, V, G, J, H, Q, W, Z))
					) {
						var K,
							U = j - F[0],
							tt = V - F[1],
							ti = H - F[0],
							tn = Q - F[1],
							te =
								1 /
								p(
									((K = (U * ti + tt * tn) / (v(U * U + tt * tt) * v(ti * ti + tn * tn))) > 1
										? 0
										: K < -1
											? d
											: Math.acos(K)) / 2,
								),
							ts = v(F[0] * F[0] + F[1] * F[1]);
						((L = x(B, (y - ts) / (te - 1))), (I = x(B, (m - ts) / (te + 1))));
					} else L = I = 0;
			}
			(q > 1e-12
				? I > 1e-12
					? ((S = E(G, J, j, V, m, I, M)),
						(A = E(H, Q, W, Z, m, I, M)),
						_.moveTo(S.cx + S.x01, S.cy + S.y01),
						I < B
							? _.arc(S.cx, S.cy, I, u(S.y01, S.x01), u(A.y01, A.x01), !M)
							: (_.arc(S.cx, S.cy, I, u(S.y01, S.x01), u(S.y11, S.x11), !M),
								_.arc(0, 0, m, u(S.cy + S.y11, S.cx + S.x11), u(A.cy + A.y11, A.cx + A.x11), !M),
								_.arc(A.cx, A.cy, I, u(A.y11, A.x11), u(A.y01, A.x01), !M)))
					: (_.moveTo(j, V), _.arc(0, 0, m, P, C, !M))
				: _.moveTo(j, V),
				y > 1e-12 && z > 1e-12
					? L > 1e-12
						? ((S = E(W, Z, H, Q, y, -L, M)),
							(A = E(j, V, G, J, y, -L, M)),
							_.lineTo(S.cx + S.x01, S.cy + S.y01),
							L < B
								? _.arc(S.cx, S.cy, L, u(S.y01, S.x01), u(A.y01, A.x01), !M)
								: (_.arc(S.cx, S.cy, L, u(S.y01, S.x01), u(S.y11, S.x11), !M),
									_.arc(0, 0, y, u(S.cy + S.y11, S.cx + S.x11), u(A.cy + A.y11, A.cx + A.x11), M),
									_.arc(A.cx, A.cy, L, u(A.y11, A.x11), u(A.y01, A.x01), !M)))
						: _.arc(0, 0, y, O, R, M)
					: _.lineTo(W, Z));
		}
	else _.moveTo(0, 0);
	if ((_.closePath(), l)) return ((_ = null), l + "" || null);
});
/** @line 273 */
(function () {
	var r = (+innerRadius.apply(this, arguments) + +outerRadius.apply(this, arguments)) / 2,
		a2 = (+startAngle.apply(this, arguments) + +endAngle.apply(this, arguments)) / 2 - pi2 / 2;
	return [cos(a2) * r, sin(a2) * r];
});
/** @line 336 */
(function () {
	if (this._line || (this._line !== 0 && this._point === 1)) this._context.closePath();
	this._line = 1 - this._line;
});
/** @line 336 */
(function () {
	((this._line || (this._line !== 0 && this._point === 1)) && this._context.closePath(),
		(this._line = 1 - this._line));
});
/** @line 336 */
(function () {
	((this._line || (0 !== this._line && 1 === this._point)) && this._context.closePath(),
		(this._line = 1 - this._line));
});
/** @line 340 */
(function (x2, y2) {
	((x2 = +x2), (y2 = +y2));
	switch (this._point) {
		case 0:
			this._point = 1;
			this._line ? this._context.lineTo(x2, y2) : this._context.moveTo(x2, y2);
			break;
		case 1:
			this._point = 2;
		// falls through
		default:
			this._context.lineTo(x2, y2);
			break;
	}
});
/** @line 340 */
(function (t, n) {
	switch (((t = +t), (n = +n), this._point)) {
		case 0:
			((this._point = 1), this._line ? this._context.lineTo(t, n) : this._context.moveTo(t, n));
			break;
		case 1:
			this._point = 2;
		default:
			this._context.lineTo(t, n);
			break;
	}
});
/** @line 340 */
(function (t, i) {
	switch (((t *= 1), (i *= 1), this._point)) {
		case 0:
			((this._point = 1), this._line ? this._context.lineTo(t, i) : this._context.moveTo(t, i));
			break;
		case 1:
			this._point = 2;
		default:
			this._context.lineTo(t, i);
	}
});
/** @line 362 */
(function line(x$1, y$1) {
	var defined = constant(true),
		context = null,
		curve = curveLinear,
		output = null,
		path2 = withPath(line2);
	x$1 = typeof x$1 === "function" ? x$1 : x$1 === void 0 ? x : constant(x$1);
	y$1 = typeof y$1 === "function" ? y$1 : y$1 === void 0 ? y : constant(y$1);
	function line2(data) {
		var i,
			n = (data = array(data)).length,
			d,
			defined0 = false,
			buffer;
		if (context == null) output = curve((buffer = path2()));
		for (i = 0; i <= n; ++i) {
			if (!(i < n && defined((d = data[i]), i, data)) === defined0) {
				if ((defined0 = !defined0)) output.lineStart();
				else output.lineEnd();
			}
			if (defined0) output.point(+x$1(d, i, data), +y$1(d, i, data));
		}
		if (buffer) return ((output = null), buffer + "" || null);
	}
	line2.x = function (_) {
		return arguments.length ? ((x$1 = typeof _ === "function" ? _ : constant(+_)), line2) : x$1;
	};
	line2.y = function (_) {
		return arguments.length ? ((y$1 = typeof _ === "function" ? _ : constant(+_)), line2) : y$1;
	};
	line2.defined = function (_) {
		return arguments.length
			? ((defined = typeof _ === "function" ? _ : constant(!!_)), line2)
			: defined;
	};
	line2.curve = function (_) {
		return arguments.length
			? ((curve = _), context != null && (output = curve(context)), line2)
			: curve;
	};
	line2.context = function (_) {
		return arguments.length
			? (_ == null ? (context = output = null) : (output = curve((context = _))), line2)
			: context;
	};
	return line2;
});
/** @line 362 */
(function Rt(t, n) {
	var i = p(!0),
		e = null,
		s = ft,
		o = null,
		h = tt(r);
	((t = typeof t == "function" ? t : t === void 0 ? Et : p(t)),
		(n = typeof n == "function" ? n : n === void 0 ? At : p(n)));
	function r(_) {
		var a,
			l = (_ = ct(_)).length,
			u,
			c = !1,
			f;
		for (e == null && (o = s((f = h()))), a = 0; a <= l; ++a)
			(!(a < l && i((u = _[a]), a, _)) === c && ((c = !c) ? o.lineStart() : o.lineEnd()),
				c && o.point(+t(u, a, _), +n(u, a, _)));
		if (f) return ((o = null), f + "" || null);
	}
	return (
		(r.x = function (_) {
			return arguments.length ? ((t = typeof _ == "function" ? _ : p(+_)), r) : t;
		}),
		(r.y = function (_) {
			return arguments.length ? ((n = typeof _ == "function" ? _ : p(+_)), r) : n;
		}),
		(r.defined = function (_) {
			return arguments.length ? ((i = typeof _ == "function" ? _ : p(!!_)), r) : i;
		}),
		(r.curve = function (_) {
			return arguments.length ? ((s = _), e != null && (o = s(e)), r) : s;
		}),
		(r.context = function (_) {
			return arguments.length ? (_ == null ? (e = o = null) : (o = s((e = _))), r) : e;
		}),
		r
	);
});
/** @line 362 */
(function X(t, i) {
	var n = a(!0),
		e = null,
		s = O,
		o = null,
		h = m(_);
	function _(_) {
		var r,
			l,
			a,
			c = (_ = C(_)).length,
			u = !1;
		for (null == e && (o = s((a = h()))), r = 0; r <= c; ++r)
			(!(r < c && n((l = _[r]), r, _)) === u && ((u = !u) ? o.lineStart() : o.lineEnd()),
				u && o.point(+t(l, r, _), +i(l, r, _)));
		if (a) return ((o = null), a + "" || null);
	}
	return (
		(t = "function" == typeof t ? t : void 0 === t ? z : a(t)),
		(i = "function" == typeof i ? i : void 0 === i ? q : a(i)),
		(_.x = function (i) {
			return arguments.length ? ((t = "function" == typeof i ? i : a(+i)), _) : t;
		}),
		(_.y = function (t) {
			return arguments.length ? ((i = "function" == typeof t ? t : a(+t)), _) : i;
		}),
		(_.defined = function (t) {
			return arguments.length ? ((n = "function" == typeof t ? t : a(!!t)), _) : n;
		}),
		(_.curve = function (t) {
			return arguments.length ? ((s = t), null != e && (o = s(e)), _) : s;
		}),
		(_.context = function (t) {
			return arguments.length ? (null == t ? (e = o = null) : (o = s((e = t))), _) : e;
		}),
		_
	);
});
/** @line 372 */
(function line2(data) {
	var i,
		n = (data = array(data)).length,
		d,
		defined0 = false,
		buffer;
	if (context == null) output = curve((buffer = path2()));
	for (i = 0; i <= n; ++i) {
		if (!(i < n && defined((d = data[i]), i, data)) === defined0) {
			if ((defined0 = !defined0)) output.lineStart();
			else output.lineEnd();
		}
		if (defined0) output.point(+x$1(d, i, data), +y$1(d, i, data));
	}
	if (buffer) return ((output = null), buffer + "" || null);
});
/** @line 372 */
(function r(_) {
	var a,
		l = (_ = ct(_)).length,
		u,
		c = !1,
		f;
	for (e == null && (o = s((f = h()))), a = 0; a <= l; ++a)
		(!(a < l && i((u = _[a]), a, _)) === c && ((c = !c) ? o.lineStart() : o.lineEnd()),
			c && o.point(+t(u, a, _), +n(u, a, _)));
	if (f) return ((o = null), f + "" || null);
});
/** @line 372 */
(function _(_) {
	var r,
		l,
		a,
		c = (_ = C(_)).length,
		u = !1;
	for (null == e && (o = s((a = h()))), r = 0; r <= c; ++r)
		(!(r < c && n((l = _[r]), r, _)) === u && ((u = !u) ? o.lineStart() : o.lineEnd()),
			u && o.point(+t(l, r, _), +i(l, r, _)));
	if (a) return ((o = null), a + "" || null);
});
/** @line 408 */
(function (_) {
	return arguments.length
		? (_ == null ? (context = output = null) : (output = curve((context = _))), line2)
		: context;
});
/** @line 408 */
(function (t) {
	return arguments.length ? (null == t ? (e = o = null) : (o = s((e = t))), _) : e;
});
/** @line 415 */
(function area(x0, y0, y1) {
	var x1 = null,
		defined = constant(true),
		context = null,
		curve = curveLinear,
		output = null,
		path2 = withPath(area2);
	x0 = typeof x0 === "function" ? x0 : x0 === void 0 ? x : constant(+x0);
	y0 = typeof y0 === "function" ? y0 : y0 === void 0 ? constant(0) : constant(+y0);
	y1 = typeof y1 === "function" ? y1 : y1 === void 0 ? y : constant(+y1);
	function area2(data) {
		var i,
			j,
			k2,
			n = (data = array(data)).length,
			d,
			defined0 = false,
			buffer,
			x0z = new Array(n),
			y0z = new Array(n);
		if (context == null) output = curve((buffer = path2()));
		for (i = 0; i <= n; ++i) {
			if (!(i < n && defined((d = data[i]), i, data)) === defined0) {
				if ((defined0 = !defined0)) {
					j = i;
					output.areaStart();
					output.lineStart();
				} else {
					output.lineEnd();
					output.lineStart();
					for (k2 = i - 1; k2 >= j; --k2) {
						output.point(x0z[k2], y0z[k2]);
					}
					output.lineEnd();
					output.areaEnd();
				}
			}
			if (defined0) {
				((x0z[i] = +x0(d, i, data)), (y0z[i] = +y0(d, i, data)));
				output.point(x1 ? +x1(d, i, data) : x0z[i], y1 ? +y1(d, i, data) : y0z[i]);
			}
		}
		if (buffer) return ((output = null), buffer + "" || null);
	}
	function arealine() {
		return line().defined(defined).curve(curve).context(context);
	}
	area2.x = function (_) {
		return arguments.length
			? ((x0 = typeof _ === "function" ? _ : constant(+_)), (x1 = null), area2)
			: x0;
	};
	area2.x0 = function (_) {
		return arguments.length ? ((x0 = typeof _ === "function" ? _ : constant(+_)), area2) : x0;
	};
	area2.x1 = function (_) {
		return arguments.length
			? ((x1 = _ == null ? null : typeof _ === "function" ? _ : constant(+_)), area2)
			: x1;
	};
	area2.y = function (_) {
		return arguments.length
			? ((y0 = typeof _ === "function" ? _ : constant(+_)), (y1 = null), area2)
			: y0;
	};
	area2.y0 = function (_) {
		return arguments.length ? ((y0 = typeof _ === "function" ? _ : constant(+_)), area2) : y0;
	};
	area2.y1 = function (_) {
		return arguments.length
			? ((y1 = _ == null ? null : typeof _ === "function" ? _ : constant(+_)), area2)
			: y1;
	};
	area2.lineX0 = area2.lineY0 = function () {
		return arealine().x(x0).y(y0);
	};
	area2.lineY1 = function () {
		return arealine().x(x0).y(y1);
	};
	area2.lineX1 = function () {
		return arealine().x(x1).y(y0);
	};
	area2.defined = function (_) {
		return arguments.length
			? ((defined = typeof _ === "function" ? _ : constant(!!_)), area2)
			: defined;
	};
	area2.curve = function (_) {
		return arguments.length
			? ((curve = _), context != null && (output = curve(context)), area2)
			: curve;
	};
	area2.context = function (_) {
		return arguments.length
			? (_ == null ? (context = output = null) : (output = curve((context = _))), area2)
			: context;
	};
	return area2;
});
/** @line 415 */
(function Gt(t, n, i) {
	var e = null,
		s = p(!0),
		o = null,
		h = ft,
		r = null,
		_ = tt(a);
	((t = typeof t == "function" ? t : t === void 0 ? Et : p(+t)),
		(n = typeof n == "function" ? n : p(n === void 0 ? 0 : +n)),
		(i = typeof i == "function" ? i : i === void 0 ? At : p(+i)));
	function a(u) {
		var c,
			f,
			d,
			v = (u = ct(u)).length,
			w,
			m = !1,
			k,
			b = new Array(v),
			g = new Array(v);
		for (o == null && (r = h((k = _()))), c = 0; c <= v; ++c) {
			if (!(c < v && s((w = u[c]), c, u)) === m)
				if ((m = !m)) ((f = c), r.areaStart(), r.lineStart());
				else {
					for (r.lineEnd(), r.lineStart(), d = c - 1; d >= f; --d) r.point(b[d], g[d]);
					(r.lineEnd(), r.areaEnd());
				}
			m &&
				((b[c] = +t(w, c, u)),
				(g[c] = +n(w, c, u)),
				r.point(e ? +e(w, c, u) : b[c], i ? +i(w, c, u) : g[c]));
		}
		if (k) return ((r = null), k + "" || null);
	}
	function l() {
		return Rt().defined(s).curve(h).context(o);
	}
	return (
		(a.x = function (u) {
			return arguments.length ? ((t = typeof u == "function" ? u : p(+u)), (e = null), a) : t;
		}),
		(a.x0 = function (u) {
			return arguments.length ? ((t = typeof u == "function" ? u : p(+u)), a) : t;
		}),
		(a.x1 = function (u) {
			return arguments.length
				? ((e = u == null ? null : typeof u == "function" ? u : p(+u)), a)
				: e;
		}),
		(a.y = function (u) {
			return arguments.length ? ((n = typeof u == "function" ? u : p(+u)), (i = null), a) : n;
		}),
		(a.y0 = function (u) {
			return arguments.length ? ((n = typeof u == "function" ? u : p(+u)), a) : n;
		}),
		(a.y1 = function (u) {
			return arguments.length
				? ((i = u == null ? null : typeof u == "function" ? u : p(+u)), a)
				: i;
		}),
		(a.lineX0 = a.lineY0 =
			function () {
				return l().x(t).y(n);
			}),
		(a.lineY1 = function () {
			return l().x(t).y(i);
		}),
		(a.lineX1 = function () {
			return l().x(e).y(n);
		}),
		(a.defined = function (u) {
			return arguments.length ? ((s = typeof u == "function" ? u : p(!!u)), a) : s;
		}),
		(a.curve = function (u) {
			return arguments.length ? ((h = u), o != null && (r = h(o)), a) : h;
		}),
		(a.context = function (u) {
			return arguments.length ? (u == null ? (o = r = null) : (r = h((o = u))), a) : o;
		}),
		a
	);
});
/** @line 415 */
(function Y(t, i, n) {
	var e = null,
		s = a(!0),
		o = null,
		h = O,
		_ = null,
		r = m(l);
	function l(l) {
		var a,
			c,
			u,
			f,
			y,
			x = (l = C(l)).length,
			p = !1,
			v = Array(x),
			d = Array(x);
		for (null == o && (_ = h((y = r()))), a = 0; a <= x; ++a) {
			if (!(a < x && s((f = l[a]), a, l)) === p)
				if ((p = !p)) ((c = a), _.areaStart(), _.lineStart());
				else {
					for (_.lineEnd(), _.lineStart(), u = a - 1; u >= c; --u) _.point(v[u], d[u]);
					(_.lineEnd(), _.areaEnd());
				}
			p &&
				((v[a] = +t(f, a, l)),
				(d[a] = +i(f, a, l)),
				_.point(e ? +e(f, a, l) : v[a], n ? +n(f, a, l) : d[a]));
		}
		if (y) return ((_ = null), y + "" || null);
	}
	function c() {
		return X().defined(s).curve(h).context(o);
	}
	return (
		(t = "function" == typeof t ? t : void 0 === t ? z : a(+t)),
		(i = "function" == typeof i ? i : void 0 === i ? a(0) : a(+i)),
		(n = "function" == typeof n ? n : void 0 === n ? q : a(+n)),
		(l.x = function (i) {
			return arguments.length ? ((t = "function" == typeof i ? i : a(+i)), (e = null), l) : t;
		}),
		(l.x0 = function (i) {
			return arguments.length ? ((t = "function" == typeof i ? i : a(+i)), l) : t;
		}),
		(l.x1 = function (t) {
			return arguments.length
				? ((e = null == t ? null : "function" == typeof t ? t : a(+t)), l)
				: e;
		}),
		(l.y = function (t) {
			return arguments.length ? ((i = "function" == typeof t ? t : a(+t)), (n = null), l) : i;
		}),
		(l.y0 = function (t) {
			return arguments.length ? ((i = "function" == typeof t ? t : a(+t)), l) : i;
		}),
		(l.y1 = function (t) {
			return arguments.length
				? ((n = null == t ? null : "function" == typeof t ? t : a(+t)), l)
				: n;
		}),
		(l.lineX0 = l.lineY0 =
			function () {
				return c().x(t).y(i);
			}),
		(l.lineY1 = function () {
			return c().x(t).y(n);
		}),
		(l.lineX1 = function () {
			return c().x(e).y(i);
		}),
		(l.defined = function (t) {
			return arguments.length ? ((s = "function" == typeof t ? t : a(!!t)), l) : s;
		}),
		(l.curve = function (t) {
			return arguments.length ? ((h = t), null != o && (_ = h(o)), l) : h;
		}),
		(l.context = function (t) {
			return arguments.length ? (null == t ? (o = _ = null) : (_ = h((o = t))), l) : o;
		}),
		l
	);
});
/** @line 427 */
(function area2(data) {
	var i,
		j,
		k2,
		n = (data = array(data)).length,
		d,
		defined0 = false,
		buffer,
		x0z = new Array(n),
		y0z = new Array(n);
	if (context == null) output = curve((buffer = path2()));
	for (i = 0; i <= n; ++i) {
		if (!(i < n && defined((d = data[i]), i, data)) === defined0) {
			if ((defined0 = !defined0)) {
				j = i;
				output.areaStart();
				output.lineStart();
			} else {
				output.lineEnd();
				output.lineStart();
				for (k2 = i - 1; k2 >= j; --k2) {
					output.point(x0z[k2], y0z[k2]);
				}
				output.lineEnd();
				output.areaEnd();
			}
		}
		if (defined0) {
			((x0z[i] = +x0(d, i, data)), (y0z[i] = +y0(d, i, data)));
			output.point(x1 ? +x1(d, i, data) : x0z[i], y1 ? +y1(d, i, data) : y0z[i]);
		}
	}
	if (buffer) return ((output = null), buffer + "" || null);
});
/** @line 427 */
(function a(u) {
	var c,
		f,
		d,
		v = (u = ct(u)).length,
		w,
		m = !1,
		k,
		b = new Array(v),
		g = new Array(v);
	for (o == null && (r = h((k = _()))), c = 0; c <= v; ++c) {
		if (!(c < v && s((w = u[c]), c, u)) === m)
			if ((m = !m)) ((f = c), r.areaStart(), r.lineStart());
			else {
				for (r.lineEnd(), r.lineStart(), d = c - 1; d >= f; --d) r.point(b[d], g[d]);
				(r.lineEnd(), r.areaEnd());
			}
		m &&
			((b[c] = +t(w, c, u)),
			(g[c] = +n(w, c, u)),
			r.point(e ? +e(w, c, u) : b[c], i ? +i(w, c, u) : g[c]));
	}
	if (k) return ((r = null), k + "" || null);
});
/** @line 427 */
(function l(l) {
	var a,
		c,
		u,
		f,
		y,
		x = (l = C(l)).length,
		p = !1,
		v = Array(x),
		d = Array(x);
	for (null == o && (_ = h((y = r()))), a = 0; a <= x; ++a) {
		if (!(a < x && s((f = l[a]), a, l)) === p)
			if ((p = !p)) ((c = a), _.areaStart(), _.lineStart());
			else {
				for (_.lineEnd(), _.lineStart(), u = a - 1; u >= c; --u) _.point(v[u], d[u]);
				(_.lineEnd(), _.areaEnd());
			}
		p &&
			((v[a] = +t(f, a, l)),
			(d[a] = +i(f, a, l)),
			_.point(e ? +e(f, a, l) : v[a], n ? +n(f, a, l) : d[a]));
	}
	if (y) return ((_ = null), y + "" || null);
});
/** @line 529 */
(function pie() {
	var value = identity,
		sortValues = descending$1,
		sort = null,
		startAngle = constant(0),
		endAngle = constant(tau2),
		padAngle = constant(0);
	function pie2(data) {
		var i,
			n = (data = array(data)).length,
			j,
			k2,
			sum2 = 0,
			index = new Array(n),
			arcs = new Array(n),
			a0 = +startAngle.apply(this, arguments),
			da = Math.min(tau2, Math.max(-tau2, endAngle.apply(this, arguments) - a0)),
			a1,
			p = Math.min(Math.abs(da) / n, padAngle.apply(this, arguments)),
			pa = p * (da < 0 ? -1 : 1),
			v;
		for (i = 0; i < n; ++i) {
			if ((v = arcs[(index[i] = i)] = +value(data[i], i, data)) > 0) {
				sum2 += v;
			}
		}
		if (sortValues != null)
			index.sort(function (i2, j2) {
				return sortValues(arcs[i2], arcs[j2]);
			});
		else if (sort != null)
			index.sort(function (i2, j2) {
				return sort(data[i2], data[j2]);
			});
		for (i = 0, k2 = sum2 ? (da - n * pa) / sum2 : 0; i < n; ++i, a0 = a1) {
			((j = index[i]),
				(v = arcs[j]),
				(a1 = a0 + (v > 0 ? v * k2 : 0) + pa),
				(arcs[j] = {
					data: data[j],
					index: i,
					value: v,
					startAngle: a0,
					endAngle: a1,
					padAngle: p,
				}));
		}
		return arcs;
	}
	pie2.value = function (_) {
		return arguments.length ? ((value = typeof _ === "function" ? _ : constant(+_)), pie2) : value;
	};
	pie2.sortValues = function (_) {
		return arguments.length ? ((sortValues = _), (sort = null), pie2) : sortValues;
	};
	pie2.sort = function (_) {
		return arguments.length ? ((sort = _), (sortValues = null), pie2) : sort;
	};
	pie2.startAngle = function (_) {
		return arguments.length
			? ((startAngle = typeof _ === "function" ? _ : constant(+_)), pie2)
			: startAngle;
	};
	pie2.endAngle = function (_) {
		return arguments.length
			? ((endAngle = typeof _ === "function" ? _ : constant(+_)), pie2)
			: endAngle;
	};
	pie2.padAngle = function (_) {
		return arguments.length
			? ((padAngle = typeof _ === "function" ? _ : constant(+_)), pie2)
			: padAngle;
	};
	return pie2;
});
/** @line 529 */
(function Fn() {
	var t = Zn,
		n = Wn,
		i = null,
		e = p(0),
		s = p(z),
		o = p(0);
	function h(r) {
		var _,
			a = (r = ct(r)).length,
			l,
			u,
			c = 0,
			f = new Array(a),
			d = new Array(a),
			v = +e.apply(this, arguments),
			w = Math.min(z, Math.max(-z, s.apply(this, arguments) - v)),
			m,
			k = Math.min(Math.abs(w) / a, o.apply(this, arguments)),
			b = k * (w < 0 ? -1 : 1),
			g;
		for (_ = 0; _ < a; ++_) (g = d[(f[_] = _)] = +t(r[_], _, r)) > 0 && (c += g);
		for (
			n != null
				? f.sort(function (M, N) {
						return n(d[M], d[N]);
					})
				: i != null &&
					f.sort(function (M, N) {
						return i(r[M], r[N]);
					}),
				_ = 0,
				u = c ? (w - a * b) / c : 0;
			_ < a;
			++_, v = m
		)
			((l = f[_]),
				(g = d[l]),
				(m = v + (g > 0 ? g * u : 0) + b),
				(d[l] = { data: r[l], index: _, value: g, startAngle: v, endAngle: m, padAngle: k }));
		return d;
	}
	return (
		(h.value = function (r) {
			return arguments.length ? ((t = typeof r == "function" ? r : p(+r)), h) : t;
		}),
		(h.sortValues = function (r) {
			return arguments.length ? ((n = r), (i = null), h) : n;
		}),
		(h.sort = function (r) {
			return arguments.length ? ((i = r), (n = null), h) : i;
		}),
		(h.startAngle = function (r) {
			return arguments.length ? ((e = typeof r == "function" ? r : p(+r)), h) : e;
		}),
		(h.endAngle = function (r) {
			return arguments.length ? ((s = typeof r == "function" ? r : p(+r)), h) : s;
		}),
		(h.padAngle = function (r) {
			return arguments.length ? ((o = typeof r == "function" ? r : p(+r)), h) : o;
		}),
		h
	);
});
/** @line 529 */
(function I() {
	var t = L,
		i = B,
		n = null,
		e = a(0),
		s = a(g),
		o = a(0);
	function h(h) {
		var _,
			r,
			l,
			a,
			c,
			u = (h = C(h)).length,
			f = 0,
			y = Array(u),
			x = Array(u),
			p = +e.apply(this, arguments),
			v = Math.min(g, Math.max(-g, s.apply(this, arguments) - p)),
			d = Math.min(Math.abs(v) / u, o.apply(this, arguments)),
			T = d * (v < 0 ? -1 : 1);
		for (_ = 0; _ < u; ++_) (c = x[(y[_] = _)] = +t(h[_], _, h)) > 0 && (f += c);
		for (
			null != i
				? y.sort(function (t, n) {
						return i(x[t], x[n]);
					})
				: null != n &&
					y.sort(function (t, i) {
						return n(h[t], h[i]);
					}),
				_ = 0,
				l = f ? (v - u * T) / f : 0;
			_ < u;
			++_, p = a
		)
			((a = p + ((c = x[(r = y[_])]) > 0 ? c * l : 0) + T),
				(x[r] = { data: h[r], index: _, value: c, startAngle: p, endAngle: a, padAngle: d }));
		return x;
	}
	return (
		(h.value = function (i) {
			return arguments.length ? ((t = "function" == typeof i ? i : a(+i)), h) : t;
		}),
		(h.sortValues = function (t) {
			return arguments.length ? ((i = t), (n = null), h) : i;
		}),
		(h.sort = function (t) {
			return arguments.length ? ((n = t), (i = null), h) : n;
		}),
		(h.startAngle = function (t) {
			return arguments.length ? ((e = "function" == typeof t ? t : a(+t)), h) : e;
		}),
		(h.endAngle = function (t) {
			return arguments.length ? ((s = "function" == typeof t ? t : a(+t)), h) : s;
		}),
		(h.padAngle = function (t) {
			return arguments.length ? ((o = "function" == typeof t ? t : a(+t)), h) : o;
		}),
		h
	);
});
/** @line 537 */
(function pie2(data) {
	var i,
		n = (data = array(data)).length,
		j,
		k2,
		sum2 = 0,
		index = new Array(n),
		arcs = new Array(n),
		a0 = +startAngle.apply(this, arguments),
		da = Math.min(tau2, Math.max(-tau2, endAngle.apply(this, arguments) - a0)),
		a1,
		p = Math.min(Math.abs(da) / n, padAngle.apply(this, arguments)),
		pa = p * (da < 0 ? -1 : 1),
		v;
	for (i = 0; i < n; ++i) {
		if ((v = arcs[(index[i] = i)] = +value(data[i], i, data)) > 0) {
			sum2 += v;
		}
	}
	if (sortValues != null)
		index.sort(function (i2, j2) {
			return sortValues(arcs[i2], arcs[j2]);
		});
	else if (sort != null)
		index.sort(function (i2, j2) {
			return sort(data[i2], data[j2]);
		});
	for (i = 0, k2 = sum2 ? (da - n * pa) / sum2 : 0; i < n; ++i, a0 = a1) {
		((j = index[i]),
			(v = arcs[j]),
			(a1 = a0 + (v > 0 ? v * k2 : 0) + pa),
			(arcs[j] = {
				data: data[j],
				index: i,
				value: v,
				startAngle: a0,
				endAngle: a1,
				padAngle: p,
			}));
	}
	return arcs;
});
/** @line 537 */
(function h(r) {
	var _,
		a = (r = ct(r)).length,
		l,
		u,
		c = 0,
		f = new Array(a),
		d = new Array(a),
		v = +e.apply(this, arguments),
		w = Math.min(z, Math.max(-z, s.apply(this, arguments) - v)),
		m,
		k = Math.min(Math.abs(w) / a, o.apply(this, arguments)),
		b = k * (w < 0 ? -1 : 1),
		g;
	for (_ = 0; _ < a; ++_) (g = d[(f[_] = _)] = +t(r[_], _, r)) > 0 && (c += g);
	for (
		n != null
			? f.sort(function (M, N) {
					return n(d[M], d[N]);
				})
			: i != null &&
				f.sort(function (M, N) {
					return i(r[M], r[N]);
				}),
			_ = 0,
			u = c ? (w - a * b) / c : 0;
		_ < a;
		++_, v = m
	)
		((l = f[_]),
			(g = d[l]),
			(m = v + (g > 0 ? g * u : 0) + b),
			(d[l] = { data: r[l], index: _, value: g, startAngle: v, endAngle: m, padAngle: k }));
	return d;
});
/** @line 537 */
(function h(h) {
	var _,
		r,
		l,
		a,
		c,
		u = (h = C(h)).length,
		f = 0,
		y = Array(u),
		x = Array(u),
		p = +e.apply(this, arguments),
		v = Math.min(g, Math.max(-g, s.apply(this, arguments) - p)),
		d = Math.min(Math.abs(v) / u, o.apply(this, arguments)),
		T = d * (v < 0 ? -1 : 1);
	for (_ = 0; _ < u; ++_) (c = x[(y[_] = _)] = +t(h[_], _, h)) > 0 && (f += c);
	for (
		null != i
			? y.sort(function (t, n) {
					return i(x[t], x[n]);
				})
			: null != n &&
				y.sort(function (t, i) {
					return n(h[t], h[i]);
				}),
			_ = 0,
			l = f ? (v - u * T) / f : 0;
		_ < u;
		++_, p = a
	)
		((a = p + ((c = x[(r = y[_])]) > 0 ? c * l : 0) + T),
			(x[r] = { data: h[r], index: _, value: c, startAngle: p, endAngle: a, padAngle: d }));
	return x;
});
/** @line 639 */
(function lineRadial(l) {
	var c2 = l.curve;
	((l.angle = l.x), delete l.x);
	((l.radius = l.y), delete l.y);
	l.curve = function (_) {
		return arguments.length ? c2(curveRadial(_)) : c2()._curve;
	};
	return l;
});
/** @line 639 */
(function U(t) {
	var n = t.curve;
	return (
		(t.angle = t.x),
		delete t.x,
		(t.radius = t.y),
		delete t.y,
		(t.curve = function (i) {
			return arguments.length ? n(Ct(i)) : n()._curve;
		}),
		t
	);
});
/** @line 656 */
(function areaRadial() {
	var a2 = area().curve(curveRadialLinear),
		c2 = a2.curve,
		x0 = a2.lineX0,
		x1 = a2.lineX1,
		y0 = a2.lineY0,
		y1 = a2.lineY1;
	((a2.angle = a2.x), delete a2.x);
	((a2.startAngle = a2.x0), delete a2.x0);
	((a2.endAngle = a2.x1), delete a2.x1);
	((a2.radius = a2.y), delete a2.y);
	((a2.innerRadius = a2.y0), delete a2.y0);
	((a2.outerRadius = a2.y1), delete a2.y1);
	((a2.lineStartAngle = function () {
		return lineRadial(x0());
	}),
		delete a2.lineX0);
	((a2.lineEndAngle = function () {
		return lineRadial(x1());
	}),
		delete a2.lineX1);
	((a2.lineInnerRadius = function () {
		return lineRadial(y0());
	}),
		delete a2.lineY0);
	((a2.lineOuterRadius = function () {
		return lineRadial(y1());
	}),
		delete a2.lineY1);
	a2.curve = function (_) {
		return arguments.length ? c2(curveRadial(_)) : c2()._curve;
	};
	return a2;
});
/** @line 656 */
(function Qn() {
	var t = Gt().curve(Jt),
		n = t.curve,
		i = t.lineX0,
		e = t.lineX1,
		s = t.lineY0,
		o = t.lineY1;
	return (
		(t.angle = t.x),
		delete t.x,
		(t.startAngle = t.x0),
		delete t.x0,
		(t.endAngle = t.x1),
		delete t.x1,
		(t.radius = t.y),
		delete t.y,
		(t.innerRadius = t.y0),
		delete t.y0,
		(t.outerRadius = t.y1),
		delete t.y1,
		(t.lineStartAngle = function () {
			return U(i());
		}),
		delete t.lineX0,
		(t.lineEndAngle = function () {
			return U(e());
		}),
		delete t.lineX1,
		(t.lineInnerRadius = function () {
			return U(s());
		}),
		delete t.lineY0,
		(t.lineOuterRadius = function () {
			return U(o());
		}),
		delete t.lineY1,
		(t.curve = function (h) {
			return arguments.length ? n(Ct(h)) : n()._curve;
		}),
		t
	);
});
/** @line 704 */
({
	method(x2, y2) {
		((x2 = +x2), (y2 = +y2));
		switch (this._point) {
			case 0: {
				this._point = 1;
				if (this._line) this._context.lineTo(x2, y2);
				else this._context.moveTo(x2, y2);
				break;
			}
			case 1:
				this._point = 2;
			// falls through
			default: {
				if (this._x)
					this._context.bezierCurveTo(
						(this._x0 = (this._x0 + x2) / 2),
						this._y0,
						this._x0,
						y2,
						x2,
						y2,
					);
				else
					this._context.bezierCurveTo(
						this._x0,
						(this._y0 = (this._y0 + y2) / 2),
						x2,
						this._y0,
						x2,
						y2,
					);
				break;
			}
		}
		((this._x0 = x2), (this._y0 = y2));
	},
});
/** @line 704 */
({
	method(n, i) {
		switch (((n = +n), (i = +i), this._point)) {
			case 0: {
				((this._point = 1), this._line ? this._context.lineTo(n, i) : this._context.moveTo(n, i));
				break;
			}
			case 1:
				this._point = 2;
			default: {
				this._x
					? this._context.bezierCurveTo(
							(this._x0 = (this._x0 + n) / 2),
							this._y0,
							this._x0,
							i,
							n,
							i,
						)
					: this._context.bezierCurveTo(
							this._x0,
							(this._y0 = (this._y0 + i) / 2),
							n,
							this._y0,
							n,
							i,
						);
				break;
			}
		}
		((this._x0 = n), (this._y0 = i));
	},
});
/** @line 704 */
({
	method(t, i) {
		switch (((t *= 1), (i *= 1), this._point)) {
			case 0:
				((this._point = 1), this._line ? this._context.lineTo(t, i) : this._context.moveTo(t, i));
				break;
			case 1:
				this._point = 2;
			default:
				this._x
					? this._context.bezierCurveTo(
							(this._x0 = (this._x0 + t) / 2),
							this._y0,
							this._x0,
							i,
							t,
							i,
						)
					: this._context.bezierCurveTo(
							this._x0,
							(this._y0 = (this._y0 + i) / 2),
							t,
							this._y0,
							t,
							i,
						);
		}
		((this._x0 = t), (this._y0 = i));
	},
});
/** @line 732 */
({
	method(x2, y2) {
		((x2 = +x2), (y2 = +y2));
		if (this._point === 0) {
			this._point = 1;
		} else {
			const p0 = pointRadial(this._x0, this._y0);
			const p1 = pointRadial(this._x0, (this._y0 = (this._y0 + y2) / 2));
			const p2 = pointRadial(x2, this._y0);
			const p3 = pointRadial(x2, y2);
			this._context.moveTo(...p0);
			this._context.bezierCurveTo(...p1, ...p2, ...p3);
		}
		((this._x0 = x2), (this._y0 = y2));
	},
});
/** @line 732 */
({
	method(n, i) {
		if (((n = +n), (i = +i), this._point === 0)) this._point = 1;
		else {
			let e = j(this._x0, this._y0),
				s = j(this._x0, (this._y0 = (this._y0 + i) / 2)),
				o = j(n, this._y0),
				h = j(n, i);
			(this._context.moveTo(...e), this._context.bezierCurveTo(...s, ...o, ...h));
		}
		((this._x0 = n), (this._y0 = i));
	},
});
/** @line 732 */
({
	method(t, i) {
		if (((t *= 1), (i *= 1), 0 === this._point)) this._point = 1;
		else {
			let n = F(this._x0, this._y0),
				e = F(this._x0, (this._y0 = (this._y0 + i) / 2)),
				s = F(t, this._y0),
				o = F(t, i);
			(this._context.moveTo(...n), this._context.bezierCurveTo(...e, ...s, ...o));
		}
		((this._x0 = t), (this._y0 = i));
	},
});
/** @line 768 */
(function link(curve) {
	let source = linkSource,
		target = linkTarget,
		x$1 = x,
		y$1 = y,
		context = null,
		output = null,
		path2 = withPath(link2);
	function link2() {
		let buffer;
		const argv = slice.call(arguments);
		const s2 = source.apply(this, argv);
		const t = target.apply(this, argv);
		if (context == null) output = curve((buffer = path2()));
		output.lineStart();
		((argv[0] = s2), output.point(+x$1.apply(this, argv), +y$1.apply(this, argv)));
		((argv[0] = t), output.point(+x$1.apply(this, argv), +y$1.apply(this, argv)));
		output.lineEnd();
		if (buffer) return ((output = null), buffer + "" || null);
	}
	link2.source = function (_) {
		return arguments.length ? ((source = _), link2) : source;
	};
	link2.target = function (_) {
		return arguments.length ? ((target = _), link2) : target;
	};
	link2.x = function (_) {
		return arguments.length ? ((x$1 = typeof _ === "function" ? _ : constant(+_)), link2) : x$1;
	};
	link2.y = function (_) {
		return arguments.length ? ((y$1 = typeof _ === "function" ? _ : constant(+_)), link2) : y$1;
	};
	link2.context = function (_) {
		return arguments.length
			? (_ == null ? (context = output = null) : (output = curve((context = _))), link2)
			: context;
	};
	return link2;
});
/** @line 768 */
(function pt(t) {
	let n = Jn,
		i = Kn,
		e = Et,
		s = At,
		o = null,
		h = null,
		r = tt(_);
	function _() {
		let a,
			l = Vn.call(arguments),
			u = n.apply(this, l),
			c = i.apply(this, l);
		if (
			(o == null && (h = t((a = r()))),
			h.lineStart(),
			(l[0] = u),
			h.point(+e.apply(this, l), +s.apply(this, l)),
			(l[0] = c),
			h.point(+e.apply(this, l), +s.apply(this, l)),
			h.lineEnd(),
			a)
		)
			return ((h = null), a + "" || null);
	}
	return (
		(_.source = function (a) {
			return arguments.length ? ((n = a), _) : n;
		}),
		(_.target = function (a) {
			return arguments.length ? ((i = a), _) : i;
		}),
		(_.x = function (a) {
			return arguments.length ? ((e = typeof a == "function" ? a : p(+a)), _) : e;
		}),
		(_.y = function (a) {
			return arguments.length ? ((s = typeof a == "function" ? a : p(+a)), _) : s;
		}),
		(_.context = function (a) {
			return arguments.length ? (a == null ? (o = h = null) : (h = t((o = a))), _) : o;
		}),
		_
	);
});
/** @line 768 */
(function ti(t) {
	let i = U,
		n = tt,
		e = z,
		s = q,
		o = null,
		h = null,
		_ = m(r);
	function r() {
		let r,
			l = P.call(arguments),
			a = i.apply(this, l),
			c = n.apply(this, l);
		if (
			(null == o && (h = t((r = _()))),
			h.lineStart(),
			(l[0] = a),
			h.point(+e.apply(this, l), +s.apply(this, l)),
			(l[0] = c),
			h.point(+e.apply(this, l), +s.apply(this, l)),
			h.lineEnd(),
			r)
		)
			return ((h = null), r + "" || null);
	}
	return (
		(r.source = function (t) {
			return arguments.length ? ((i = t), r) : i;
		}),
		(r.target = function (t) {
			return arguments.length ? ((n = t), r) : n;
		}),
		(r.x = function (t) {
			return arguments.length ? ((e = "function" == typeof t ? t : a(+t)), r) : e;
		}),
		(r.y = function (t) {
			return arguments.length ? ((s = "function" == typeof t ? t : a(+t)), r) : s;
		}),
		(r.context = function (i) {
			return arguments.length ? (null == i ? (o = h = null) : (h = t((o = i))), r) : o;
		}),
		r
	);
});
/** @line 777 */
(function link2() {
	let buffer;
	const argv = slice.call(arguments);
	const s2 = source.apply(this, argv);
	const t = target.apply(this, argv);
	if (context == null) output = curve((buffer = path2()));
	output.lineStart();
	((argv[0] = s2), output.point(+x$1.apply(this, argv), +y$1.apply(this, argv)));
	((argv[0] = t), output.point(+x$1.apply(this, argv), +y$1.apply(this, argv)));
	output.lineEnd();
	if (buffer) return ((output = null), buffer + "" || null);
});
/** @line 777 */
(function _() {
	let a,
		l = Vn.call(arguments),
		u = n.apply(this, l),
		c = i.apply(this, l);
	if (
		(o == null && (h = t((a = r()))),
		h.lineStart(),
		(l[0] = u),
		h.point(+e.apply(this, l), +s.apply(this, l)),
		(l[0] = c),
		h.point(+e.apply(this, l), +s.apply(this, l)),
		h.lineEnd(),
		a)
	)
		return ((h = null), a + "" || null);
});
/** @line 777 */
(function r() {
	let r,
		l = P.call(arguments),
		a = i.apply(this, l),
		c = n.apply(this, l);
	if (
		(null == o && (h = t((r = _()))),
		h.lineStart(),
		(l[0] = a),
		h.point(+e.apply(this, l), +s.apply(this, l)),
		(l[0] = c),
		h.point(+e.apply(this, l), +s.apply(this, l)),
		h.lineEnd(),
		r)
	)
		return ((h = null), r + "" || null);
});
/** @line 821 */
(function linkRadial() {
	const l = link(bumpRadial);
	((l.angle = l.x), delete l.x);
	((l.radius = l.y), delete l.y);
	return l;
});
/** @line 821 */
(function ti() {
	let t = pt(Gn);
	return ((t.angle = t.x), delete t.x, (t.radius = t.y), delete t.y, t);
});
/** @line 831 */
({
	method(context, size) {
		const r = sqrt(size + min(size / 28, 0.75)) * 0.59436;
		const t = r / 2;
		const u = t * sqrt3$2;
		context.moveTo(0, r);
		context.lineTo(0, -r);
		context.moveTo(-u, -t);
		context.lineTo(u, t);
		context.moveTo(-u, t);
		context.lineTo(u, -t);
	},
});
/** @line 831 */
({
	method(t, n) {
		let i = T(n + Q(n / 28, 0.75)) * 0.59436,
			e = i / 2,
			s = e * ni;
		(t.moveTo(0, i),
			t.lineTo(0, -i),
			t.moveTo(-s, -e),
			t.lineTo(s, e),
			t.moveTo(-s, e),
			t.lineTo(s, -e));
	},
});
/** @line 831 */
({
	method(t, i) {
		let n = 0.59436 * v(i + x(i / 28, 0.75)),
			e = n / 2,
			s = e * to;
		(t.moveTo(0, n),
			t.lineTo(0, -n),
			t.moveTo(-s, -e),
			t.lineTo(s, e),
			t.moveTo(-s, e),
			t.lineTo(s, -e));
	},
});
/** @line 845 */
({
	method(context, size) {
		const r = sqrt(size / pi2);
		context.moveTo(r, 0);
		context.arc(0, 0, r, 0, tau2);
	},
});
/** @line 845 */
({
	method(t, n) {
		let i = T(n / I);
		(t.moveTo(i, 0), t.arc(0, 0, i, 0, z));
	},
});
/** @line 853 */
({
	method(context, size) {
		const r = sqrt(size / 5) / 2;
		context.moveTo(-3 * r, -r);
		context.lineTo(-r, -r);
		context.lineTo(-r, -3 * r);
		context.lineTo(r, -3 * r);
		context.lineTo(r, -r);
		context.lineTo(3 * r, -r);
		context.lineTo(3 * r, r);
		context.lineTo(r, r);
		context.lineTo(r, 3 * r);
		context.lineTo(-r, 3 * r);
		context.lineTo(-r, r);
		context.lineTo(-3 * r, r);
		context.closePath();
	},
});
/** @line 853 */
({
	method(t, n) {
		let i = T(n / 5) / 2;
		(t.moveTo(-3 * i, -i),
			t.lineTo(-i, -i),
			t.lineTo(-i, -3 * i),
			t.lineTo(i, -3 * i),
			t.lineTo(i, -i),
			t.lineTo(3 * i, -i),
			t.lineTo(3 * i, i),
			t.lineTo(i, i),
			t.lineTo(i, 3 * i),
			t.lineTo(-i, 3 * i),
			t.lineTo(-i, i),
			t.lineTo(-3 * i, i),
			t.closePath());
	},
});
/** @line 875 */
({
	method(context, size) {
		const y2 = sqrt(size / tan30_2);
		const x2 = y2 * tan30;
		context.moveTo(0, -y2);
		context.lineTo(x2, 0);
		context.lineTo(0, y2);
		context.lineTo(-x2, 0);
		context.closePath();
	},
});
/** @line 875 */
({
	method(t, n) {
		let i = T(n / ii),
			e = i * en;
		(t.moveTo(0, -i), t.lineTo(e, 0), t.lineTo(0, i), t.lineTo(-e, 0), t.closePath());
	},
});
/** @line 887 */
({
	method(context, size) {
		const r = sqrt(size) * 0.62625;
		context.moveTo(0, -r);
		context.lineTo(r, 0);
		context.lineTo(0, r);
		context.lineTo(-r, 0);
		context.closePath();
	},
});
/** @line 887 */
({
	method(t, n) {
		let i = T(n) * 0.62625;
		(t.moveTo(0, -i), t.lineTo(i, 0), t.lineTo(0, i), t.lineTo(-i, 0), t.closePath());
	},
});
/** @line 887 */
({
	method(t, i) {
		let n = 0.62625 * v(i);
		(t.moveTo(0, -n), t.lineTo(n, 0), t.lineTo(0, n), t.lineTo(-n, 0), t.closePath());
	},
});
/** @line 898 */
({
	method(context, size) {
		const r = sqrt(size - min(size / 7, 2)) * 0.87559;
		context.moveTo(-r, 0);
		context.lineTo(r, 0);
		context.moveTo(0, r);
		context.lineTo(0, -r);
	},
});
/** @line 898 */
({
	method(t, n) {
		let i = T(n - Q(n / 7, 2)) * 0.87559;
		(t.moveTo(-i, 0), t.lineTo(i, 0), t.moveTo(0, i), t.lineTo(0, -i));
	},
});
/** @line 898 */
({
	method(t, i) {
		let n = 0.87559 * v(i - x(i / 7, 2));
		(t.moveTo(-n, 0), t.lineTo(n, 0), t.moveTo(0, n), t.lineTo(0, -n));
	},
});
/** @line 916 */
({
	method(context, size) {
		const r = sqrt(size) * 0.4431;
		context.moveTo(r, r);
		context.lineTo(r, -r);
		context.lineTo(-r, -r);
		context.lineTo(-r, r);
		context.closePath();
	},
});
/** @line 916 */
({
	method(t, n) {
		let i = T(n) * 0.4431;
		(t.moveTo(i, i), t.lineTo(i, -i), t.lineTo(-i, -i), t.lineTo(-i, i), t.closePath());
	},
});
/** @line 916 */
({
	method(t, i) {
		let n = 0.4431 * v(i);
		(t.moveTo(n, n), t.lineTo(n, -n), t.lineTo(-n, -n), t.lineTo(-n, n), t.closePath());
	},
});
/** @line 932 */
({
	method(context, size) {
		const r = sqrt(size * ka);
		const x2 = kx * r;
		const y2 = ky * r;
		context.moveTo(0, -r);
		context.lineTo(x2, y2);
		for (let i = 1; i < 5; ++i) {
			const a2 = (tau2 * i) / 5;
			const c2 = cos(a2);
			const s2 = sin(a2);
			context.lineTo(s2 * r, -c2 * r);
			context.lineTo(c2 * x2 - s2 * y2, s2 * x2 + c2 * y2);
		}
		context.closePath();
	},
});
/** @line 932 */
({
	method(t, n) {
		let i = T(n * ei),
			e = si * i,
			s = oi * i;
		(t.moveTo(0, -i), t.lineTo(e, s));
		for (let o = 1; o < 5; ++o) {
			let h = (z * o) / 5,
				r = X(h),
				_ = E(h);
			(t.lineTo(_ * i, -r * i), t.lineTo(r * e - _ * s, _ * e + r * s));
		}
		t.closePath();
	},
});
/** @line 952 */
({
	method(context, size) {
		const y2 = -sqrt(size / (sqrt3$1 * 3));
		context.moveTo(0, y2 * 2);
		context.lineTo(-sqrt3$1 * y2, -y2);
		context.lineTo(sqrt3$1 * y2, -y2);
		context.closePath();
	},
});
/** @line 952 */
({
	method(t, n) {
		let i = -T(n / (Mt * 3));
		(t.moveTo(0, i * 2), t.lineTo(-Mt * i, -i), t.lineTo(Mt * i, -i), t.closePath());
	},
});
/** @line 952 */
({
	method(t, i) {
		let n = -v(i / (3 * tg));
		(t.moveTo(0, 2 * n), t.lineTo(-tg * n, -n), t.lineTo(tg * n, -n), t.closePath());
	},
});
/** @line 964 */
({
	method(context, size) {
		const s2 = sqrt(size) * 0.6824;
		const t = s2 / 2;
		const u = (s2 * sqrt3) / 2;
		context.moveTo(0, -s2);
		context.lineTo(u, t);
		context.lineTo(-u, t);
		context.closePath();
	},
});
/** @line 964 */
({
	method(t, n) {
		let i = T(n) * 0.6824,
			e = i / 2,
			s = (i * ri) / 2;
		(t.moveTo(0, -i), t.lineTo(s, e), t.lineTo(-s, e), t.closePath());
	},
});
/** @line 964 */
({
	method(t, i) {
		let n = 0.6824 * v(i),
			e = n / 2,
			s = (n * tm) / 2;
		(t.moveTo(0, -n), t.lineTo(s, e), t.lineTo(-s, e), t.closePath());
	},
});
/** @line 981 */
({
	method(context, size) {
		const r = sqrt(size / a);
		const x0 = r / 2,
			y0 = r * k;
		const x1 = x0,
			y1 = r * k + r;
		const x2 = -x1,
			y2 = y1;
		context.moveTo(x0, y0);
		context.lineTo(x1, y1);
		context.lineTo(x2, y2);
		context.lineTo(c * x0 - s * y0, s * x0 + c * y0);
		context.lineTo(c * x1 - s * y1, s * x1 + c * y1);
		context.lineTo(c * x2 - s * y2, s * x2 + c * y2);
		context.lineTo(c * x0 + s * y0, c * y0 - s * x0);
		context.lineTo(c * x1 + s * y1, c * y1 - s * x1);
		context.lineTo(c * x2 + s * y2, c * y2 - s * x2);
		context.closePath();
	},
});
/** @line 981 */
({
	method(t, n) {
		let i = T(n / hi),
			e = i / 2,
			s = i * Nt,
			o = e,
			h = i * Nt + i,
			r = -o,
			_ = h;
		(t.moveTo(e, s),
			t.lineTo(o, h),
			t.lineTo(r, _),
			t.lineTo(C * e - P * s, P * e + C * s),
			t.lineTo(C * o - P * h, P * o + C * h),
			t.lineTo(C * r - P * _, P * r + C * _),
			t.lineTo(C * e + P * s, C * s - P * e),
			t.lineTo(C * o + P * h, C * h - P * o),
			t.lineTo(C * r + P * _, C * _ - P * r),
			t.closePath());
	},
});
/** @line 1000 */
({
	method(context, size) {
		const r = sqrt(size - min(size / 6, 1.7)) * 0.6189;
		context.moveTo(-r, -r);
		context.lineTo(r, r);
		context.moveTo(-r, r);
		context.lineTo(r, -r);
	},
});
/** @line 1000 */
({
	method(t, n) {
		let i = T(n - Q(n / 6, 1.7)) * 0.6189;
		(t.moveTo(-i, -i), t.lineTo(i, i), t.moveTo(-i, i), t.lineTo(i, -i));
	},
});
/** @line 1000 */
({
	method(t, i) {
		let n = 0.6189 * v(i - x(i / 6, 1.7));
		(t.moveTo(-n, -n), t.lineTo(n, n), t.moveTo(-n, n), t.lineTo(n, -n));
	},
});
/** @line 1031 */
(function Symbol2(type, size) {
	let context = null,
		path2 = withPath(symbol);
	type = typeof type === "function" ? type : constant(type || circle);
	size = typeof size === "function" ? size : constant(size === void 0 ? 64 : +size);
	function symbol() {
		let buffer;
		if (!context) context = buffer = path2();
		type.apply(this, arguments).draw(context, +size.apply(this, arguments));
		if (buffer) return ((context = null), buffer + "" || null);
	}
	symbol.type = function (_) {
		return arguments.length ? ((type = typeof _ === "function" ? _ : constant(_)), symbol) : type;
	};
	symbol.size = function (_) {
		return arguments.length ? ((size = typeof _ === "function" ? _ : constant(+_)), symbol) : size;
	};
	symbol.context = function (_) {
		return arguments.length ? ((context = _ == null ? null : _), symbol) : context;
	};
	return symbol;
});
/** @line 1031 */
(function li(t, n) {
	let i = null,
		e = tt(s);
	((t = typeof t == "function" ? t : p(t || yt)),
		(n = typeof n == "function" ? n : p(n === void 0 ? 64 : +n)));
	function s() {
		let o;
		if ((i || (i = o = e()), t.apply(this, arguments).draw(i, +n.apply(this, arguments)), o))
			return ((i = null), o + "" || null);
	}
	return (
		(s.type = function (o) {
			return arguments.length ? ((t = typeof o == "function" ? o : p(o)), s) : t;
		}),
		(s.size = function (o) {
			return arguments.length ? ((n = typeof o == "function" ? o : p(+o)), s) : n;
		}),
		(s.context = function (o) {
			return arguments.length ? ((i = o ?? null), s) : i;
		}),
		s
	);
});
/** @line 1031 */
(function tC(t, i) {
	let n = null,
		e = m(s);
	function s() {
		let s;
		if ((n || (n = s = e()), t.apply(this, arguments).draw(n, +i.apply(this, arguments)), s))
			return ((n = null), s + "" || null);
	}
	return (
		(t = "function" == typeof t ? t : a(t || t_)),
		(i = "function" == typeof i ? i : a(void 0 === i ? 64 : +i)),
		(s.type = function (i) {
			return arguments.length ? ((t = "function" == typeof i ? i : a(i)), s) : t;
		}),
		(s.size = function (t) {
			return arguments.length ? ((i = "function" == typeof t ? t : a(+t)), s) : i;
		}),
		(s.context = function (t) {
			return arguments.length ? ((n = null == t ? null : t), s) : n;
		}),
		s
	);
});
/** @line 1038 */
(function symbol() {
	let buffer;
	if (!context) context = buffer = path2();
	type.apply(this, arguments).draw(context, +size.apply(this, arguments));
	if (buffer) return ((context = null), buffer + "" || null);
});
/** @line 1038 */
(function s() {
	let o;
	if ((i || (i = o = e()), t.apply(this, arguments).draw(i, +n.apply(this, arguments)), o))
		return ((i = null), o + "" || null);
});
/** @line 1062 */
(function point$3(that, x2, y2) {
	that._context.bezierCurveTo(
		(2 * that._x0 + that._x1) / 3,
		(2 * that._y0 + that._y1) / 3,
		(that._x0 + 2 * that._x1) / 3,
		(that._y0 + 2 * that._y1) / 3,
		(that._x0 + 4 * that._x1 + x2) / 6,
		(that._y0 + 4 * that._y1 + y2) / 6,
	);
});
/** @line 1089 */
(function () {
	switch (this._point) {
		case 3:
			point$3(this, this._x1, this._y1);
		// falls through
		case 2:
			this._context.lineTo(this._x1, this._y1);
			break;
	}
	if (this._line || (this._line !== 0 && this._point === 1)) this._context.closePath();
	this._line = 1 - this._line;
});
/** @line 1089 */
(function () {
	switch (this._point) {
		case 3:
			_t(this, this._x1, this._y1);
		case 2:
			this._context.lineTo(this._x1, this._y1);
			break;
	}
	((this._line || (this._line !== 0 && this._point === 1)) && this._context.closePath(),
		(this._line = 1 - this._line));
});
/** @line 1089 */
(function () {
	switch (this._point) {
		case 3:
			tO(this, this._x1, this._y1);
		case 2:
			this._context.lineTo(this._x1, this._y1);
	}
	((this._line || (0 !== this._line && 1 === this._point)) && this._context.closePath(),
		(this._line = 1 - this._line));
});
/** @line 1097 */
(function (x2, y2) {
	((x2 = +x2), (y2 = +y2));
	switch (this._point) {
		case 0:
			this._point = 1;
			this._line ? this._context.lineTo(x2, y2) : this._context.moveTo(x2, y2);
			break;
		case 1:
			this._point = 2;
			break;
		case 2:
			this._point = 3;
			this._context.lineTo((5 * this._x0 + this._x1) / 6, (5 * this._y0 + this._y1) / 6);
		// falls through
		default:
			point$3(this, x2, y2);
			break;
	}
	((this._x0 = this._x1), (this._x1 = x2));
	((this._y0 = this._y1), (this._y1 = y2));
});
/** @line 1097 */
(function (t, n) {
	switch (((t = +t), (n = +n), this._point)) {
		case 0:
			((this._point = 1), this._line ? this._context.lineTo(t, n) : this._context.moveTo(t, n));
			break;
		case 1:
			this._point = 2;
			break;
		case 2:
			((this._point = 3),
				this._context.lineTo((5 * this._x0 + this._x1) / 6, (5 * this._y0 + this._y1) / 6));
		default:
			_t(this, t, n);
			break;
	}
	((this._x0 = this._x1), (this._x1 = t), (this._y0 = this._y1), (this._y1 = n));
});
/** @line 1097 */
(function (t, i) {
	switch (((t *= 1), (i *= 1), this._point)) {
		case 0:
			((this._point = 1), this._line ? this._context.lineTo(t, i) : this._context.moveTo(t, i));
			break;
		case 1:
			this._point = 2;
			break;
		case 2:
			((this._point = 3),
				this._context.lineTo((5 * this._x0 + this._x1) / 6, (5 * this._y0 + this._y1) / 6));
		default:
			tO(this, t, i);
	}
	((this._x0 = this._x1), (this._x1 = t), (this._y0 = this._y1), (this._y1 = i));
});
/** @line 1121 */
(function () {
	this._x0 =
		this._x1 =
		this._x2 =
		this._x3 =
		this._x4 =
		this._y0 =
		this._y1 =
		this._y2 =
		this._y3 =
		this._y4 =
			NaN;
	this._point = 0;
});
/** @line 1121 */
(function () {
	((this._x0 =
		this._x1 =
		this._x2 =
		this._x3 =
		this._x4 =
		this._y0 =
		this._y1 =
		this._y2 =
		this._y3 =
		this._y4 =
			NaN),
		(this._point = 0));
});
/** @line 1121 */
(function () {
	((this._x0 =
		this._x1 =
		this._x2 =
		this._x3 =
		this._x4 =
		this._y0 =
		this._y1 =
		this._y2 =
		this._y3 =
		this._y4 =
			0 / 0),
		(this._point = 0));
});
/** @line 1126 */
(function () {
	switch (this._point) {
		case 1: {
			this._context.moveTo(this._x2, this._y2);
			this._context.closePath();
			break;
		}
		case 2: {
			this._context.moveTo((this._x2 + 2 * this._x3) / 3, (this._y2 + 2 * this._y3) / 3);
			this._context.lineTo((this._x3 + 2 * this._x2) / 3, (this._y3 + 2 * this._y2) / 3);
			this._context.closePath();
			break;
		}
		case 3: {
			this.point(this._x2, this._y2);
			this.point(this._x3, this._y3);
			this.point(this._x4, this._y4);
			break;
		}
	}
});
/** @line 1126 */
(function () {
	switch (this._point) {
		case 1: {
			(this._context.moveTo(this._x2, this._y2), this._context.closePath());
			break;
		}
		case 2: {
			(this._context.moveTo((this._x2 + 2 * this._x3) / 3, (this._y2 + 2 * this._y3) / 3),
				this._context.lineTo((this._x3 + 2 * this._x2) / 3, (this._y3 + 2 * this._y2) / 3),
				this._context.closePath());
			break;
		}
		case 3: {
			(this.point(this._x2, this._y2),
				this.point(this._x3, this._y3),
				this.point(this._x4, this._y4));
			break;
		}
	}
});
/** @line 1126 */
(function () {
	switch (this._point) {
		case 1:
			(this._context.moveTo(this._x2, this._y2), this._context.closePath());
			break;
		case 2:
			(this._context.moveTo((this._x2 + 2 * this._x3) / 3, (this._y2 + 2 * this._y3) / 3),
				this._context.lineTo((this._x3 + 2 * this._x2) / 3, (this._y3 + 2 * this._y2) / 3),
				this._context.closePath());
			break;
		case 3:
			(this.point(this._x2, this._y2),
				this.point(this._x3, this._y3),
				this.point(this._x4, this._y4));
	}
});
/** @line 1147 */
(function (x2, y2) {
	((x2 = +x2), (y2 = +y2));
	switch (this._point) {
		case 0:
			this._point = 1;
			((this._x2 = x2), (this._y2 = y2));
			break;
		case 1:
			this._point = 2;
			((this._x3 = x2), (this._y3 = y2));
			break;
		case 2:
			this._point = 3;
			((this._x4 = x2), (this._y4 = y2));
			this._context.moveTo((this._x0 + 4 * this._x1 + x2) / 6, (this._y0 + 4 * this._y1 + y2) / 6);
			break;
		default:
			point$3(this, x2, y2);
			break;
	}
	((this._x0 = this._x1), (this._x1 = x2));
	((this._y0 = this._y1), (this._y1 = y2));
});
/** @line 1147 */
(function (t, n) {
	switch (((t = +t), (n = +n), this._point)) {
		case 0:
			((this._point = 1), (this._x2 = t), (this._y2 = n));
			break;
		case 1:
			((this._point = 2), (this._x3 = t), (this._y3 = n));
			break;
		case 2:
			((this._point = 3),
				(this._x4 = t),
				(this._y4 = n),
				this._context.moveTo((this._x0 + 4 * this._x1 + t) / 6, (this._y0 + 4 * this._y1 + n) / 6));
			break;
		default:
			_t(this, t, n);
			break;
	}
	((this._x0 = this._x1), (this._x1 = t), (this._y0 = this._y1), (this._y1 = n));
});
/** @line 1147 */
(function (t, i) {
	switch (((t *= 1), (i *= 1), this._point)) {
		case 0:
			((this._point = 1), (this._x2 = t), (this._y2 = i));
			break;
		case 1:
			((this._point = 2), (this._x3 = t), (this._y3 = i));
			break;
		case 2:
			((this._point = 3),
				(this._x4 = t),
				(this._y4 = i),
				this._context.moveTo((this._x0 + 4 * this._x1 + t) / 6, (this._y0 + 4 * this._y1 + i) / 6));
			break;
		default:
			tO(this, t, i);
	}
	((this._x0 = this._x1), (this._x1 = t), (this._y0 = this._y1), (this._y1 = i));
});
/** @line 1180 */
(function () {
	if (this._line || (this._line !== 0 && this._point === 3)) this._context.closePath();
	this._line = 1 - this._line;
});
/** @line 1180 */
(function () {
	((this._line || (this._line !== 0 && this._point === 3)) && this._context.closePath(),
		(this._line = 1 - this._line));
});
/** @line 1180 */
(function () {
	((this._line || (0 !== this._line && 3 === this._point)) && this._context.closePath(),
		(this._line = 1 - this._line));
});
/** @line 1184 */
(function (x2, y2) {
	((x2 = +x2), (y2 = +y2));
	switch (this._point) {
		case 0:
			this._point = 1;
			break;
		case 1:
			this._point = 2;
			break;
		case 2:
			this._point = 3;
			var x0 = (this._x0 + 4 * this._x1 + x2) / 6,
				y0 = (this._y0 + 4 * this._y1 + y2) / 6;
			this._line ? this._context.lineTo(x0, y0) : this._context.moveTo(x0, y0);
			break;
		case 3:
			this._point = 4;
		// falls through
		default:
			point$3(this, x2, y2);
			break;
	}
	((this._x0 = this._x1), (this._x1 = x2));
	((this._y0 = this._y1), (this._y1 = y2));
});
/** @line 1184 */
(function (t, n) {
	switch (((t = +t), (n = +n), this._point)) {
		case 0:
			this._point = 1;
			break;
		case 1:
			this._point = 2;
			break;
		case 2:
			this._point = 3;
			var i = (this._x0 + 4 * this._x1 + t) / 6,
				e = (this._y0 + 4 * this._y1 + n) / 6;
			this._line ? this._context.lineTo(i, e) : this._context.moveTo(i, e);
			break;
		case 3:
			this._point = 4;
		default:
			_t(this, t, n);
			break;
	}
	((this._x0 = this._x1), (this._x1 = t), (this._y0 = this._y1), (this._y1 = n));
});
/** @line 1184 */
(function (t, i) {
	switch (((t *= 1), (i *= 1), this._point)) {
		case 0:
			this._point = 1;
			break;
		case 1:
			this._point = 2;
			break;
		case 2:
			this._point = 3;
			var n = (this._x0 + 4 * this._x1 + t) / 6,
				e = (this._y0 + 4 * this._y1 + i) / 6;
			this._line ? this._context.lineTo(n, e) : this._context.moveTo(n, e);
			break;
		case 3:
			this._point = 4;
		default:
			tO(this, t, i);
	}
	((this._x0 = this._x1), (this._x1 = t), (this._y0 = this._y1), (this._y1 = i));
});
/** @line 1213 */
(function () {
	var x2 = this._x,
		y2 = this._y,
		j = x2.length - 1;
	if (j > 0) {
		var x0 = x2[0],
			y0 = y2[0],
			dx = x2[j] - x0,
			dy = y2[j] - y0,
			i = -1,
			t;
		while (++i <= j) {
			t = i / j;
			this._basis.point(
				this._beta * x2[i] + (1 - this._beta) * (x0 + t * dx),
				this._beta * y2[i] + (1 - this._beta) * (y0 + t * dy),
			);
		}
	}
	this._x = this._y = null;
	this._basis.lineEnd();
});
/** @line 1213 */
(function () {
	var t = this._x,
		n = this._y,
		i = t.length - 1;
	if (i > 0)
		for (var e = t[0], s = n[0], o = t[i] - e, h = n[i] - s, r = -1, _; ++r <= i;)
			((_ = r / i),
				this._basis.point(
					this._beta * t[r] + (1 - this._beta) * (e + _ * o),
					this._beta * n[r] + (1 - this._beta) * (s + _ * h),
				));
	((this._x = this._y = null), this._basis.lineEnd());
});
/** @line 1213 */
(function () {
	var t = this._x,
		i = this._y,
		n = t.length - 1;
	if (n > 0)
		for (var e, s = t[0], o = i[0], h = t[n] - s, _ = i[n] - o, r = -1; ++r <= n;)
			((e = r / n),
				this._basis.point(
					this._beta * t[r] + (1 - this._beta) * (s + e * h),
					this._beta * i[r] + (1 - this._beta) * (o + e * _),
				));
	((this._x = this._y = null), this._basis.lineEnd());
});
/** @line 1244 */
(function custom(beta) {
	function bundle2(context) {
		return beta === 1 ? new Basis(context) : new Bundle(context, beta);
	}
	bundle2.beta = function (beta2) {
		return custom(+beta2);
	};
	return bundle2;
});
/** @line 1244 */
(function t(n) {
	function i(e) {
		return n === 1 ? new dt(e) : new mn(e, n);
	}
	return (
		(i.beta = function (e) {
			return t(+e);
		}),
		i
	);
});
/** @line 1257 */
(function point$2(that, x2, y2) {
	that._context.bezierCurveTo(
		that._x1 + that._k * (that._x2 - that._x0),
		that._y1 + that._k * (that._y2 - that._y0),
		that._x2 + that._k * (that._x1 - x2),
		that._y2 + that._k * (that._y1 - y2),
		that._x2,
		that._y2,
	);
});
/** @line 1280 */
(function () {
	this._x0 = this._x1 = this._x2 = this._y0 = this._y1 = this._y2 = NaN;
	this._point = 0;
});
/** @line 1280 */
(function () {
	((this._x0 = this._x1 = this._x2 = this._y0 = this._y1 = this._y2 = NaN), (this._point = 0));
});
/** @line 1280 */
(function () {
	((this._x0 = this._x1 = this._x2 = this._y0 = this._y1 = this._y2 = 0 / 0), (this._point = 0));
});
/** @line 1285 */
(function () {
	switch (this._point) {
		case 2:
			this._context.lineTo(this._x2, this._y2);
			break;
		case 3:
			point$2(this, this._x1, this._y1);
			break;
	}
	if (this._line || (this._line !== 0 && this._point === 1)) this._context.closePath();
	this._line = 1 - this._line;
});
/** @line 1285 */
(function () {
	switch (this._point) {
		case 2:
			this._context.lineTo(this._x2, this._y2);
			break;
		case 3:
			lt(this, this._x1, this._y1);
			break;
	}
	((this._line || (this._line !== 0 && this._point === 1)) && this._context.closePath(),
		(this._line = 1 - this._line));
});
/** @line 1285 */
(function () {
	switch (this._point) {
		case 2:
			this._context.lineTo(this._x2, this._y2);
			break;
		case 3:
			tD(this, this._x1, this._y1);
	}
	((this._line || (0 !== this._line && 1 === this._point)) && this._context.closePath(),
		(this._line = 1 - this._line));
});
/** @line 1293 */
(function (x2, y2) {
	((x2 = +x2), (y2 = +y2));
	switch (this._point) {
		case 0:
			this._point = 1;
			this._line ? this._context.lineTo(x2, y2) : this._context.moveTo(x2, y2);
			break;
		case 1:
			this._point = 2;
			((this._x1 = x2), (this._y1 = y2));
			break;
		case 2:
			this._point = 3;
		// falls through
		default:
			point$2(this, x2, y2);
			break;
	}
	((this._x0 = this._x1), (this._x1 = this._x2), (this._x2 = x2));
	((this._y0 = this._y1), (this._y1 = this._y2), (this._y2 = y2));
});
/** @line 1293 */
(function (t, n) {
	switch (((t = +t), (n = +n), this._point)) {
		case 0:
			((this._point = 1), this._line ? this._context.lineTo(t, n) : this._context.moveTo(t, n));
			break;
		case 1:
			((this._point = 2), (this._x1 = t), (this._y1 = n));
			break;
		case 2:
			this._point = 3;
		default:
			lt(this, t, n);
			break;
	}
	((this._x0 = this._x1),
		(this._x1 = this._x2),
		(this._x2 = t),
		(this._y0 = this._y1),
		(this._y1 = this._y2),
		(this._y2 = n));
});
/** @line 1293 */
(function (t, i) {
	switch (((t *= 1), (i *= 1), this._point)) {
		case 0:
			((this._point = 1), this._line ? this._context.lineTo(t, i) : this._context.moveTo(t, i));
			break;
		case 1:
			((this._point = 2), (this._x1 = t), (this._y1 = i));
			break;
		case 2:
			this._point = 3;
		default:
			tD(this, t, i);
	}
	((this._x0 = this._x1),
		(this._x1 = this._x2),
		(this._x2 = t),
		(this._y0 = this._y1),
		(this._y1 = this._y2),
		(this._y2 = i));
});
/** @line 1306 */
(function custom2(tension) {
	function cardinal2(context) {
		return new Cardinal(context, tension);
	}
	cardinal2.tension = function (tension2) {
		return custom2(+tension2);
	};
	return cardinal2;
});
/** @line 1327 */
(function () {
	this._x0 =
		this._x1 =
		this._x2 =
		this._x3 =
		this._x4 =
		this._x5 =
		this._y0 =
		this._y1 =
		this._y2 =
		this._y3 =
		this._y4 =
		this._y5 =
			NaN;
	this._point = 0;
});
/** @line 1327 */
(function () {
	((this._x0 =
		this._x1 =
		this._x2 =
		this._x3 =
		this._x4 =
		this._x5 =
		this._y0 =
		this._y1 =
		this._y2 =
		this._y3 =
		this._y4 =
		this._y5 =
			NaN),
		(this._point = 0));
});
/** @line 1327 */
(function () {
	((this._x0 =
		this._x1 =
		this._x2 =
		this._x3 =
		this._x4 =
		this._x5 =
		this._y0 =
		this._y1 =
		this._y2 =
		this._y3 =
		this._y4 =
		this._y5 =
			0 / 0),
		(this._point = 0));
});
/** @line 1332 */
(function () {
	switch (this._point) {
		case 1: {
			this._context.moveTo(this._x3, this._y3);
			this._context.closePath();
			break;
		}
		case 2: {
			this._context.lineTo(this._x3, this._y3);
			this._context.closePath();
			break;
		}
		case 3: {
			this.point(this._x3, this._y3);
			this.point(this._x4, this._y4);
			this.point(this._x5, this._y5);
			break;
		}
	}
});
/** @line 1332 */
(function () {
	switch (this._point) {
		case 1: {
			(this._context.moveTo(this._x3, this._y3), this._context.closePath());
			break;
		}
		case 2: {
			(this._context.lineTo(this._x3, this._y3), this._context.closePath());
			break;
		}
		case 3: {
			(this.point(this._x3, this._y3),
				this.point(this._x4, this._y4),
				this.point(this._x5, this._y5));
			break;
		}
	}
});
/** @line 1332 */
(function () {
	switch (this._point) {
		case 1:
			(this._context.moveTo(this._x3, this._y3), this._context.closePath());
			break;
		case 2:
			(this._context.lineTo(this._x3, this._y3), this._context.closePath());
			break;
		case 3:
			(this.point(this._x3, this._y3),
				this.point(this._x4, this._y4),
				this.point(this._x5, this._y5));
	}
});
/** @line 1352 */
(function (x2, y2) {
	((x2 = +x2), (y2 = +y2));
	switch (this._point) {
		case 0:
			this._point = 1;
			((this._x3 = x2), (this._y3 = y2));
			break;
		case 1:
			this._point = 2;
			this._context.moveTo((this._x4 = x2), (this._y4 = y2));
			break;
		case 2:
			this._point = 3;
			((this._x5 = x2), (this._y5 = y2));
			break;
		default:
			point$2(this, x2, y2);
			break;
	}
	((this._x0 = this._x1), (this._x1 = this._x2), (this._x2 = x2));
	((this._y0 = this._y1), (this._y1 = this._y2), (this._y2 = y2));
});
/** @line 1352 */
(function (t, n) {
	switch (((t = +t), (n = +n), this._point)) {
		case 0:
			((this._point = 1), (this._x3 = t), (this._y3 = n));
			break;
		case 1:
			((this._point = 2), this._context.moveTo((this._x4 = t), (this._y4 = n)));
			break;
		case 2:
			((this._point = 3), (this._x5 = t), (this._y5 = n));
			break;
		default:
			lt(this, t, n);
			break;
	}
	((this._x0 = this._x1),
		(this._x1 = this._x2),
		(this._x2 = t),
		(this._y0 = this._y1),
		(this._y1 = this._y2),
		(this._y2 = n));
});
/** @line 1352 */
(function (t, i) {
	switch (((t *= 1), (i *= 1), this._point)) {
		case 0:
			((this._point = 1), (this._x3 = t), (this._y3 = i));
			break;
		case 1:
			((this._point = 2), this._context.moveTo((this._x4 = t), (this._y4 = i)));
			break;
		case 2:
			((this._point = 3), (this._x5 = t), (this._y5 = i));
			break;
		default:
			tD(this, t, i);
	}
	((this._x0 = this._x1),
		(this._x1 = this._x2),
		(this._x2 = t),
		(this._y0 = this._y1),
		(this._y1 = this._y2),
		(this._y2 = i));
});
/** @line 1399 */
(function (x2, y2) {
	((x2 = +x2), (y2 = +y2));
	switch (this._point) {
		case 0:
			this._point = 1;
			break;
		case 1:
			this._point = 2;
			break;
		case 2:
			this._point = 3;
			this._line
				? this._context.lineTo(this._x2, this._y2)
				: this._context.moveTo(this._x2, this._y2);
			break;
		case 3:
			this._point = 4;
		// falls through
		default:
			point$2(this, x2, y2);
			break;
	}
	((this._x0 = this._x1), (this._x1 = this._x2), (this._x2 = x2));
	((this._y0 = this._y1), (this._y1 = this._y2), (this._y2 = y2));
});
/** @line 1399 */
(function (t, n) {
	switch (((t = +t), (n = +n), this._point)) {
		case 0:
			this._point = 1;
			break;
		case 1:
			this._point = 2;
			break;
		case 2:
			((this._point = 3),
				this._line
					? this._context.lineTo(this._x2, this._y2)
					: this._context.moveTo(this._x2, this._y2));
			break;
		case 3:
			this._point = 4;
		default:
			lt(this, t, n);
			break;
	}
	((this._x0 = this._x1),
		(this._x1 = this._x2),
		(this._x2 = t),
		(this._y0 = this._y1),
		(this._y1 = this._y2),
		(this._y2 = n));
});
/** @line 1399 */
(function (t, i) {
	switch (((t *= 1), (i *= 1), this._point)) {
		case 0:
			this._point = 1;
			break;
		case 1:
			this._point = 2;
			break;
		case 2:
			((this._point = 3),
				this._line
					? this._context.lineTo(this._x2, this._y2)
					: this._context.moveTo(this._x2, this._y2));
			break;
		case 3:
			this._point = 4;
		default:
			tD(this, t, i);
	}
	((this._x0 = this._x1),
		(this._x1 = this._x2),
		(this._x2 = t),
		(this._y0 = this._y1),
		(this._y1 = this._y2),
		(this._y2 = i));
});
/** @line 1426 */
(function point$1(that, x2, y2) {
	var x1 = that._x1,
		y1 = that._y1,
		x22 = that._x2,
		y22 = that._y2;
	if (that._l01_a > epsilon2) {
		var a2 = 2 * that._l01_2a + 3 * that._l01_a * that._l12_a + that._l12_2a,
			n = 3 * that._l01_a * (that._l01_a + that._l12_a);
		x1 = (x1 * a2 - that._x0 * that._l12_2a + that._x2 * that._l01_2a) / n;
		y1 = (y1 * a2 - that._y0 * that._l12_2a + that._y2 * that._l01_2a) / n;
	}
	if (that._l23_a > epsilon2) {
		var b = 2 * that._l23_2a + 3 * that._l23_a * that._l12_a + that._l12_2a,
			m = 3 * that._l23_a * (that._l23_a + that._l12_a);
		x22 = (x22 * b + that._x1 * that._l23_2a - x2 * that._l12_2a) / m;
		y22 = (y22 * b + that._y1 * that._l23_2a - y2 * that._l12_2a) / m;
	}
	that._context.bezierCurveTo(x1, y1, x22, y22, that._x2, that._y2);
});
/** @line 1426 */
(function Xt(t, n, i) {
	var e = t._x1,
		s = t._y1,
		o = t._x2,
		h = t._y2;
	if (t._l01_a > $) {
		var r = 2 * t._l01_2a + 3 * t._l01_a * t._l12_a + t._l12_2a,
			_ = 3 * t._l01_a * (t._l01_a + t._l12_a);
		((e = (e * r - t._x0 * t._l12_2a + t._x2 * t._l01_2a) / _),
			(s = (s * r - t._y0 * t._l12_2a + t._y2 * t._l01_2a) / _));
	}
	if (t._l23_a > $) {
		var a = 2 * t._l23_2a + 3 * t._l23_a * t._l12_a + t._l12_2a,
			l = 3 * t._l23_a * (t._l23_a + t._l12_a);
		((o = (o * a + t._x1 * t._l23_2a - n * t._l12_2a) / l),
			(h = (h * a + t._y1 * t._l23_2a - i * t._l12_2a) / l));
	}
	t._context.bezierCurveTo(e, s, o, h, t._x2, t._y2);
});
/** @line 1426 */
(function tQ(t, i, n) {
	var e = t._x1,
		s = t._y1,
		o = t._x2,
		h = t._y2;
	if (t._l01_a > 1e-12) {
		var _ = 2 * t._l01_2a + 3 * t._l01_a * t._l12_a + t._l12_2a,
			r = 3 * t._l01_a * (t._l01_a + t._l12_a);
		((e = (e * _ - t._x0 * t._l12_2a + t._x2 * t._l01_2a) / r),
			(s = (s * _ - t._y0 * t._l12_2a + t._y2 * t._l01_2a) / r));
	}
	if (t._l23_a > 1e-12) {
		var l = 2 * t._l23_2a + 3 * t._l23_a * t._l12_a + t._l12_2a,
			a = 3 * t._l23_a * (t._l23_a + t._l12_a);
		((o = (o * l + t._x1 * t._l23_2a - i * t._l12_2a) / a),
			(h = (h * l + t._y1 * t._l23_2a - n * t._l12_2a) / a));
	}
	t._context.bezierCurveTo(e, s, o, h, t._x2, t._y2);
});
/** @line 1461 */
(function () {
	this._x0 = this._x1 = this._x2 = this._y0 = this._y1 = this._y2 = NaN;
	this._l01_a =
		this._l12_a =
		this._l23_a =
		this._l01_2a =
		this._l12_2a =
		this._l23_2a =
		this._point =
			0;
});
/** @line 1461 */
(function () {
	((this._x0 = this._x1 = this._x2 = this._y0 = this._y1 = this._y2 = NaN),
		(this._l01_a =
			this._l12_a =
			this._l23_a =
			this._l01_2a =
			this._l12_2a =
			this._l23_2a =
			this._point =
				0));
});
/** @line 1461 */
(function () {
	((this._x0 = this._x1 = this._x2 = this._y0 = this._y1 = this._y2 = 0 / 0),
		(this._l01_a =
			this._l12_a =
			this._l23_a =
			this._l01_2a =
			this._l12_2a =
			this._l23_2a =
			this._point =
				0));
});
/** @line 1468 */
(function () {
	switch (this._point) {
		case 2:
			this._context.lineTo(this._x2, this._y2);
			break;
		case 3:
			this.point(this._x2, this._y2);
			break;
	}
	if (this._line || (this._line !== 0 && this._point === 1)) this._context.closePath();
	this._line = 1 - this._line;
});
/** @line 1468 */
(function () {
	switch (this._point) {
		case 2:
			this._context.lineTo(this._x2, this._y2);
			break;
		case 3:
			this.point(this._x2, this._y2);
			break;
	}
	((this._line || (this._line !== 0 && this._point === 1)) && this._context.closePath(),
		(this._line = 1 - this._line));
});
/** @line 1468 */
(function () {
	switch (this._point) {
		case 2:
			this._context.lineTo(this._x2, this._y2);
			break;
		case 3:
			this.point(this._x2, this._y2);
	}
	((this._line || (0 !== this._line && 1 === this._point)) && this._context.closePath(),
		(this._line = 1 - this._line));
});
/** @line 1476 */
(function (x2, y2) {
	((x2 = +x2), (y2 = +y2));
	if (this._point) {
		var x23 = this._x2 - x2,
			y23 = this._y2 - y2;
		this._l23_a = Math.sqrt((this._l23_2a = Math.pow(x23 * x23 + y23 * y23, this._alpha)));
	}
	switch (this._point) {
		case 0:
			this._point = 1;
			this._line ? this._context.lineTo(x2, y2) : this._context.moveTo(x2, y2);
			break;
		case 1:
			this._point = 2;
			break;
		case 2:
			this._point = 3;
		// falls through
		default:
			point$1(this, x2, y2);
			break;
	}
	((this._l01_a = this._l12_a), (this._l12_a = this._l23_a));
	((this._l01_2a = this._l12_2a), (this._l12_2a = this._l23_2a));
	((this._x0 = this._x1), (this._x1 = this._x2), (this._x2 = x2));
	((this._y0 = this._y1), (this._y1 = this._y2), (this._y2 = y2));
});
/** @line 1476 */
(function (t, n) {
	if (((t = +t), (n = +n), this._point)) {
		var i = this._x2 - t,
			e = this._y2 - n;
		this._l23_a = Math.sqrt((this._l23_2a = Math.pow(i * i + e * e, this._alpha)));
	}
	switch (this._point) {
		case 0:
			((this._point = 1), this._line ? this._context.lineTo(t, n) : this._context.moveTo(t, n));
			break;
		case 1:
			this._point = 2;
			break;
		case 2:
			this._point = 3;
		default:
			Xt(this, t, n);
			break;
	}
	((this._l01_a = this._l12_a),
		(this._l12_a = this._l23_a),
		(this._l01_2a = this._l12_2a),
		(this._l12_2a = this._l23_2a),
		(this._x0 = this._x1),
		(this._x1 = this._x2),
		(this._x2 = t),
		(this._y0 = this._y1),
		(this._y1 = this._y2),
		(this._y2 = n));
});
/** @line 1476 */
(function (t, i) {
	if (((t *= 1), (i *= 1), this._point)) {
		var n = this._x2 - t,
			e = this._y2 - i;
		this._l23_a = Math.sqrt((this._l23_2a = Math.pow(n * n + e * e, this._alpha)));
	}
	switch (this._point) {
		case 0:
			((this._point = 1), this._line ? this._context.lineTo(t, i) : this._context.moveTo(t, i));
			break;
		case 1:
			this._point = 2;
			break;
		case 2:
			this._point = 3;
		default:
			tQ(this, t, i);
	}
	((this._l01_a = this._l12_a),
		(this._l12_a = this._l23_a),
		(this._l01_2a = this._l12_2a),
		(this._l12_2a = this._l23_2a),
		(this._x0 = this._x1),
		(this._x1 = this._x2),
		(this._x2 = t),
		(this._y0 = this._y1),
		(this._y1 = this._y2),
		(this._y2 = i));
});
/** @line 1499 */
(function custom5(alpha) {
	function catmullRom2(context) {
		return alpha ? new CatmullRom(context, alpha) : new Cardinal(context, 0);
	}
	catmullRom2.alpha = function (alpha2) {
		return custom5(+alpha2);
	};
	return catmullRom2;
});
/** @line 1520 */
(function () {
	this._x0 =
		this._x1 =
		this._x2 =
		this._x3 =
		this._x4 =
		this._x5 =
		this._y0 =
		this._y1 =
		this._y2 =
		this._y3 =
		this._y4 =
		this._y5 =
			NaN;
	this._l01_a =
		this._l12_a =
		this._l23_a =
		this._l01_2a =
		this._l12_2a =
		this._l23_2a =
		this._point =
			0;
});
/** @line 1520 */
(function () {
	((this._x0 =
		this._x1 =
		this._x2 =
		this._x3 =
		this._x4 =
		this._x5 =
		this._y0 =
		this._y1 =
		this._y2 =
		this._y3 =
		this._y4 =
		this._y5 =
			NaN),
		(this._l01_a =
			this._l12_a =
			this._l23_a =
			this._l01_2a =
			this._l12_2a =
			this._l23_2a =
			this._point =
				0));
});
/** @line 1520 */
(function () {
	((this._x0 =
		this._x1 =
		this._x2 =
		this._x3 =
		this._x4 =
		this._x5 =
		this._y0 =
		this._y1 =
		this._y2 =
		this._y3 =
		this._y4 =
		this._y5 =
			0 / 0),
		(this._l01_a =
			this._l12_a =
			this._l23_a =
			this._l01_2a =
			this._l12_2a =
			this._l23_2a =
			this._point =
				0));
});
/** @line 1547 */
(function (x2, y2) {
	((x2 = +x2), (y2 = +y2));
	if (this._point) {
		var x23 = this._x2 - x2,
			y23 = this._y2 - y2;
		this._l23_a = Math.sqrt((this._l23_2a = Math.pow(x23 * x23 + y23 * y23, this._alpha)));
	}
	switch (this._point) {
		case 0:
			this._point = 1;
			((this._x3 = x2), (this._y3 = y2));
			break;
		case 1:
			this._point = 2;
			this._context.moveTo((this._x4 = x2), (this._y4 = y2));
			break;
		case 2:
			this._point = 3;
			((this._x5 = x2), (this._y5 = y2));
			break;
		default:
			point$1(this, x2, y2);
			break;
	}
	((this._l01_a = this._l12_a), (this._l12_a = this._l23_a));
	((this._l01_2a = this._l12_2a), (this._l12_2a = this._l23_2a));
	((this._x0 = this._x1), (this._x1 = this._x2), (this._x2 = x2));
	((this._y0 = this._y1), (this._y1 = this._y2), (this._y2 = y2));
});
/** @line 1547 */
(function (t, n) {
	if (((t = +t), (n = +n), this._point)) {
		var i = this._x2 - t,
			e = this._y2 - n;
		this._l23_a = Math.sqrt((this._l23_2a = Math.pow(i * i + e * e, this._alpha)));
	}
	switch (this._point) {
		case 0:
			((this._point = 1), (this._x3 = t), (this._y3 = n));
			break;
		case 1:
			((this._point = 2), this._context.moveTo((this._x4 = t), (this._y4 = n)));
			break;
		case 2:
			((this._point = 3), (this._x5 = t), (this._y5 = n));
			break;
		default:
			Xt(this, t, n);
			break;
	}
	((this._l01_a = this._l12_a),
		(this._l12_a = this._l23_a),
		(this._l01_2a = this._l12_2a),
		(this._l12_2a = this._l23_2a),
		(this._x0 = this._x1),
		(this._x1 = this._x2),
		(this._x2 = t),
		(this._y0 = this._y1),
		(this._y1 = this._y2),
		(this._y2 = n));
});
/** @line 1547 */
(function (t, i) {
	if (((t *= 1), (i *= 1), this._point)) {
		var n = this._x2 - t,
			e = this._y2 - i;
		this._l23_a = Math.sqrt((this._l23_2a = Math.pow(n * n + e * e, this._alpha)));
	}
	switch (this._point) {
		case 0:
			((this._point = 1), (this._x3 = t), (this._y3 = i));
			break;
		case 1:
			((this._point = 2), this._context.moveTo((this._x4 = t), (this._y4 = i)));
			break;
		case 2:
			((this._point = 3), (this._x5 = t), (this._y5 = i));
			break;
		default:
			tQ(this, t, i);
	}
	((this._l01_a = this._l12_a),
		(this._l12_a = this._l23_a),
		(this._l01_2a = this._l12_2a),
		(this._l12_2a = this._l23_2a),
		(this._x0 = this._x1),
		(this._x1 = this._x2),
		(this._x2 = t),
		(this._y0 = this._y1),
		(this._y1 = this._y2),
		(this._y2 = i));
});
/** @line 1606 */
(function (x2, y2) {
	((x2 = +x2), (y2 = +y2));
	if (this._point) {
		var x23 = this._x2 - x2,
			y23 = this._y2 - y2;
		this._l23_a = Math.sqrt((this._l23_2a = Math.pow(x23 * x23 + y23 * y23, this._alpha)));
	}
	switch (this._point) {
		case 0:
			this._point = 1;
			break;
		case 1:
			this._point = 2;
			break;
		case 2:
			this._point = 3;
			this._line
				? this._context.lineTo(this._x2, this._y2)
				: this._context.moveTo(this._x2, this._y2);
			break;
		case 3:
			this._point = 4;
		// falls through
		default:
			point$1(this, x2, y2);
			break;
	}
	((this._l01_a = this._l12_a), (this._l12_a = this._l23_a));
	((this._l01_2a = this._l12_2a), (this._l12_2a = this._l23_2a));
	((this._x0 = this._x1), (this._x1 = this._x2), (this._x2 = x2));
	((this._y0 = this._y1), (this._y1 = this._y2), (this._y2 = y2));
});
/** @line 1606 */
(function (t, n) {
	if (((t = +t), (n = +n), this._point)) {
		var i = this._x2 - t,
			e = this._y2 - n;
		this._l23_a = Math.sqrt((this._l23_2a = Math.pow(i * i + e * e, this._alpha)));
	}
	switch (this._point) {
		case 0:
			this._point = 1;
			break;
		case 1:
			this._point = 2;
			break;
		case 2:
			((this._point = 3),
				this._line
					? this._context.lineTo(this._x2, this._y2)
					: this._context.moveTo(this._x2, this._y2));
			break;
		case 3:
			this._point = 4;
		default:
			Xt(this, t, n);
			break;
	}
	((this._l01_a = this._l12_a),
		(this._l12_a = this._l23_a),
		(this._l01_2a = this._l12_2a),
		(this._l12_2a = this._l23_2a),
		(this._x0 = this._x1),
		(this._x1 = this._x2),
		(this._x2 = t),
		(this._y0 = this._y1),
		(this._y1 = this._y2),
		(this._y2 = n));
});
/** @line 1606 */
(function (t, i) {
	if (((t *= 1), (i *= 1), this._point)) {
		var n = this._x2 - t,
			e = this._y2 - i;
		this._l23_a = Math.sqrt((this._l23_2a = Math.pow(n * n + e * e, this._alpha)));
	}
	switch (this._point) {
		case 0:
			this._point = 1;
			break;
		case 1:
			this._point = 2;
			break;
		case 2:
			((this._point = 3),
				this._line
					? this._context.lineTo(this._x2, this._y2)
					: this._context.moveTo(this._x2, this._y2));
			break;
		case 3:
			this._point = 4;
		default:
			tQ(this, t, i);
	}
	((this._l01_a = this._l12_a),
		(this._l12_a = this._l23_a),
		(this._l01_2a = this._l12_2a),
		(this._l12_2a = this._l23_2a),
		(this._x0 = this._x1),
		(this._x1 = this._x2),
		(this._x2 = t),
		(this._y0 = this._y1),
		(this._y1 = this._y2),
		(this._y2 = i));
});
/** @line 1656 */
(function (x2, y2) {
	((x2 = +x2), (y2 = +y2));
	if (this._point) this._context.lineTo(x2, y2);
	else ((this._point = 1), this._context.moveTo(x2, y2));
});
/** @line 1656 */
(function (t, n) {
	((t = +t),
		(n = +n),
		this._point ? this._context.lineTo(t, n) : ((this._point = 1), this._context.moveTo(t, n)));
});
/** @line 1656 */
(function (t, i) {
	((t *= 1),
		(i *= 1),
		this._point ? this._context.lineTo(t, i) : ((this._point = 1), this._context.moveTo(t, i)));
});
/** @line 1675 */
(function slope3(that, x2, y2) {
	var h0 = that._x1 - that._x0,
		h1 = x2 - that._x1,
		s0 = (that._y1 - that._y0) / (h0 || (h1 < 0 && -0)),
		s1 = (y2 - that._y1) / (h1 || (h0 < 0 && -0)),
		p = (s0 * h1 + s1 * h0) / (h0 + h1);
	return (sign(s0) + sign(s1)) * Math.min(Math.abs(s0), Math.abs(s1), 0.5 * Math.abs(p)) || 0;
});
/** @line 1675 */
(function t5(t, i, n) {
	var e = t._x1 - t._x0,
		s = i - t._x1,
		o = (t._y1 - t._y0) / (e || (s < 0 && -0)),
		h = (n - t._y1) / (s || (e < 0 && -0));
	return (
		((o < 0 ? -1 : 1) + (h < 0 ? -1 : 1)) *
			Math.min(Math.abs(o), Math.abs(h), 0.5 * Math.abs((o * s + h * e) / (e + s))) || 0
	);
});
/** @line 1685 */
(function slope2(that, t) {
	var h = that._x1 - that._x0;
	return h ? ((3 * (that._y1 - that._y0)) / h - t) / 2 : t;
});
/** @line 1693 */
(function point(that, t0, t1) {
	var x0 = that._x0,
		y0 = that._y0,
		x1 = that._x1,
		y1 = that._y1,
		dx = (x1 - x0) / 3;
	that._context.bezierCurveTo(x0 + dx, y0 + dx * t0, x1 - dx, y1 - dx * t1, x1, y1);
});
/** @line 1713 */
(function () {
	((this._x0 = this._x1 = this._y0 = this._y1 = this._t0 = 0 / 0), (this._point = 0));
});
/** @line 1719 */
(function () {
	switch (this._point) {
		case 2:
			this._context.lineTo(this._x1, this._y1);
			break;
		case 3:
			point(this, this._t0, slope2(this, this._t0));
			break;
	}
	if (this._line || (this._line !== 0 && this._point === 1)) this._context.closePath();
	this._line = 1 - this._line;
});
/** @line 1719 */
(function () {
	switch (this._point) {
		case 2:
			this._context.lineTo(this._x1, this._y1);
			break;
		case 3:
			St(this, this._t0, Ft(this, this._t0));
			break;
	}
	((this._line || (this._line !== 0 && this._point === 1)) && this._context.closePath(),
		(this._line = 1 - this._line));
});
/** @line 1719 */
(function () {
	switch (this._point) {
		case 2:
			this._context.lineTo(this._x1, this._y1);
			break;
		case 3:
			t6(this, this._t0, t4(this, this._t0));
	}
	((this._line || (0 !== this._line && 1 === this._point)) && this._context.closePath(),
		(this._line = 1 - this._line));
});
/** @line 1727 */
(function (x2, y2) {
	var t1 = NaN;
	((x2 = +x2), (y2 = +y2));
	if (x2 === this._x1 && y2 === this._y1) return;
	switch (this._point) {
		case 0:
			this._point = 1;
			this._line ? this._context.lineTo(x2, y2) : this._context.moveTo(x2, y2);
			break;
		case 1:
			this._point = 2;
			break;
		case 2:
			this._point = 3;
			point(this, slope2(this, (t1 = slope3(this, x2, y2))), t1);
			break;
		default:
			point(this, this._t0, (t1 = slope3(this, x2, y2)));
			break;
	}
	((this._x0 = this._x1), (this._x1 = x2));
	((this._y0 = this._y1), (this._y1 = y2));
	this._t0 = t1;
});
/** @line 1727 */
(function (t, n) {
	var i = NaN;
	if (((t = +t), (n = +n), !(t === this._x1 && n === this._y1))) {
		switch (this._point) {
			case 0:
				((this._point = 1), this._line ? this._context.lineTo(t, n) : this._context.moveTo(t, n));
				break;
			case 1:
				this._point = 2;
				break;
			case 2:
				((this._point = 3), St(this, Ft(this, (i = Zt(this, t, n))), i));
				break;
			default:
				St(this, this._t0, (i = Zt(this, t, n)));
				break;
		}
		((this._x0 = this._x1), (this._x1 = t), (this._y0 = this._y1), (this._y1 = n), (this._t0 = i));
	}
});
/** @line 1727 */
(function (t, i) {
	var n = 0 / 0;
	if (((i *= 1), (t *= 1) !== this._x1 || i !== this._y1)) {
		switch (this._point) {
			case 0:
				((this._point = 1), this._line ? this._context.lineTo(t, i) : this._context.moveTo(t, i));
				break;
			case 1:
				this._point = 2;
				break;
			case 2:
				((this._point = 3), t6(this, t4(this, (n = t5(this, t, i))), n));
				break;
			default:
				t6(this, this._t0, (n = t5(this, t, i)));
		}
		((this._x0 = this._x1), (this._x1 = t), (this._y0 = this._y1), (this._y1 = i), (this._t0 = n));
	}
});
/** @line 1787 */
(function () {
	var x2 = this._x,
		y2 = this._y,
		n = x2.length;
	if (n) {
		this._line ? this._context.lineTo(x2[0], y2[0]) : this._context.moveTo(x2[0], y2[0]);
		if (n === 2) {
			this._context.lineTo(x2[1], y2[1]);
		} else {
			var px = controlPoints(x2),
				py = controlPoints(y2);
			for (var i0 = 0, i1 = 1; i1 < n; ++i0, ++i1) {
				this._context.bezierCurveTo(px[0][i0], py[0][i0], px[1][i0], py[1][i0], x2[i1], y2[i1]);
			}
		}
	}
	if (this._line || (this._line !== 0 && n === 1)) this._context.closePath();
	this._line = 1 - this._line;
	this._x = this._y = null;
});
/** @line 1787 */
(function () {
	var t = this._x,
		n = this._y,
		i = t.length;
	if (i)
		if ((this._line ? this._context.lineTo(t[0], n[0]) : this._context.moveTo(t[0], n[0]), i === 2))
			this._context.lineTo(t[1], n[1]);
		else
			for (var e = Ht(t), s = Ht(n), o = 0, h = 1; h < i; ++o, ++h)
				this._context.bezierCurveTo(e[0][o], s[0][o], e[1][o], s[1][o], t[h], n[h]);
	((this._line || (this._line !== 0 && i === 1)) && this._context.closePath(),
		(this._line = 1 - this._line),
		(this._x = this._y = null));
});
/** @line 1787 */
(function () {
	var t = this._x,
		i = this._y,
		n = t.length;
	if (n)
		if ((this._line ? this._context.lineTo(t[0], i[0]) : this._context.moveTo(t[0], i[0]), 2 === n))
			this._context.lineTo(t[1], i[1]);
		else
			for (var e = is(t), s = is(i), o = 0, h = 1; h < n; ++o, ++h)
				this._context.bezierCurveTo(e[0][o], s[0][o], e[1][o], s[1][o], t[h], i[h]);
	((this._line || (0 !== this._line && 1 === n)) && this._context.closePath(),
		(this._line = 1 - this._line),
		(this._x = this._y = null));
});
/** @line 1816 */
(function controlPoints(x2) {
	var i,
		n = x2.length - 1,
		m,
		a2 = new Array(n),
		b = new Array(n),
		r = new Array(n);
	((a2[0] = 0), (b[0] = 2), (r[0] = x2[0] + 2 * x2[1]));
	for (i = 1; i < n - 1; ++i) ((a2[i] = 1), (b[i] = 4), (r[i] = 4 * x2[i] + 2 * x2[i + 1]));
	((a2[n - 1] = 2), (b[n - 1] = 7), (r[n - 1] = 8 * x2[n - 1] + x2[n]));
	for (i = 1; i < n; ++i) ((m = a2[i] / b[i - 1]), (b[i] -= m), (r[i] -= m * r[i - 1]));
	a2[n - 1] = r[n - 1] / b[n - 1];
	for (i = n - 2; i >= 0; --i) a2[i] = (r[i] - a2[i + 1]) / b[i];
	b[n - 1] = (x2[n] + a2[n - 1]) / 2;
	for (i = 0; i < n - 1; ++i) b[i] = 2 * x2[i + 1] - a2[i + 1];
	return [a2, b];
});
/** @line 1816 */
(function Ht(t) {
	var n,
		i = t.length - 1,
		e,
		s = new Array(i),
		o = new Array(i),
		h = new Array(i);
	for (s[0] = 0, o[0] = 2, h[0] = t[0] + 2 * t[1], n = 1; n < i - 1; ++n)
		((s[n] = 1), (o[n] = 4), (h[n] = 4 * t[n] + 2 * t[n + 1]));
	for (s[i - 1] = 2, o[i - 1] = 7, h[i - 1] = 8 * t[i - 1] + t[i], n = 1; n < i; ++n)
		((e = s[n] / o[n - 1]), (o[n] -= e), (h[n] -= e * h[n - 1]));
	for (s[i - 1] = h[i - 1] / o[i - 1], n = i - 2; n >= 0; --n) s[n] = (h[n] - s[n + 1]) / o[n];
	for (o[i - 1] = (t[i] + s[i - 1]) / 2, n = 0; n < i - 1; ++n) o[n] = 2 * t[n + 1] - s[n + 1];
	return [s, o];
});
/** @line 1816 */
(function is(t) {
	var i,
		n,
		e = t.length - 1,
		s = Array(e),
		o = Array(e),
		h = Array(e);
	for (s[0] = 0, o[0] = 2, h[0] = t[0] + 2 * t[1], i = 1; i < e - 1; ++i)
		((s[i] = 1), (o[i] = 4), (h[i] = 4 * t[i] + 2 * t[i + 1]));
	for (s[e - 1] = 2, o[e - 1] = 7, h[e - 1] = 8 * t[e - 1] + t[e], i = 1; i < e; ++i)
		((n = s[i] / o[i - 1]), (o[i] -= n), (h[i] -= n * h[i - 1]));
	for (s[e - 1] = h[e - 1] / o[e - 1], i = e - 2; i >= 0; --i) s[i] = (h[i] - s[i + 1]) / o[i];
	for (o[e - 1] = (t[e] + s[e - 1]) / 2, i = 0; i < e - 1; ++i) o[i] = 2 * t[i + 1] - s[i + 1];
	return [s, o];
});
/** @line 1854 */
(function () {
	if (0 < this._t && this._t < 1 && this._point === 2) this._context.lineTo(this._x, this._y);
	if (this._line || (this._line !== 0 && this._point === 1)) this._context.closePath();
	if (this._line >= 0) ((this._t = 1 - this._t), (this._line = 1 - this._line));
});
/** @line 1854 */
(function () {
	(0 < this._t && this._t < 1 && this._point === 2 && this._context.lineTo(this._x, this._y),
		(this._line || (this._line !== 0 && this._point === 1)) && this._context.closePath(),
		this._line >= 0 && ((this._t = 1 - this._t), (this._line = 1 - this._line)));
});
/** @line 1854 */
(function () {
	(0 < this._t && this._t < 1 && 2 === this._point && this._context.lineTo(this._x, this._y),
		(this._line || (0 !== this._line && 1 === this._point)) && this._context.closePath(),
		this._line >= 0 && ((this._t = 1 - this._t), (this._line = 1 - this._line)));
});
/** @line 1859 */
(function (x2, y2) {
	((x2 = +x2), (y2 = +y2));
	switch (this._point) {
		case 0:
			this._point = 1;
			this._line ? this._context.lineTo(x2, y2) : this._context.moveTo(x2, y2);
			break;
		case 1:
			this._point = 2;
		// falls through
		default: {
			if (this._t <= 0) {
				this._context.lineTo(this._x, y2);
				this._context.lineTo(x2, y2);
			} else {
				var x1 = this._x * (1 - this._t) + x2 * this._t;
				this._context.lineTo(x1, this._y);
				this._context.lineTo(x1, y2);
			}
			break;
		}
	}
	((this._x = x2), (this._y = y2));
});
/** @line 1859 */
(function (t, n) {
	switch (((t = +t), (n = +n), this._point)) {
		case 0:
			((this._point = 1), this._line ? this._context.lineTo(t, n) : this._context.moveTo(t, n));
			break;
		case 1:
			this._point = 2;
		default: {
			if (this._t <= 0) (this._context.lineTo(this._x, n), this._context.lineTo(t, n));
			else {
				var i = this._x * (1 - this._t) + t * this._t;
				(this._context.lineTo(i, this._y), this._context.lineTo(i, n));
			}
			break;
		}
	}
	((this._x = t), (this._y = n));
});
/** @line 1859 */
(function (t, i) {
	switch (((t *= 1), (i *= 1), this._point)) {
		case 0:
			((this._point = 1), this._line ? this._context.lineTo(t, i) : this._context.moveTo(t, i));
			break;
		case 1:
			this._point = 2;
		default:
			if (this._t <= 0) (this._context.lineTo(this._x, i), this._context.lineTo(t, i));
			else {
				var n = this._x * (1 - this._t) + t * this._t;
				(this._context.lineTo(n, this._y), this._context.lineTo(n, i));
			}
	}
	((this._x = t), (this._y = i));
});
/** @line 1892 */
(function none$1(series, order) {
	if (!((n = series.length) > 1)) return;
	for (var i = 1, j, s0, s1 = series[order[0]], n, m = s1.length; i < n; ++i) {
		((s0 = s1), (s1 = series[order[i]]));
		for (j = 0; j < m; ++j) {
			s1[j][1] += s1[j][0] = isNaN(s0[j][1]) ? s0[j][0] : s0[j][1];
		}
	}
});
/** @line 1892 */
(function G(t, n) {
	if ((h = t.length) > 1)
		for (var i = 1, e, s, o = t[n[0]], h, r = o.length; i < h; ++i)
			for (s = o, o = t[n[i]], e = 0; e < r; ++e)
				o[e][1] += o[e][0] = isNaN(s[e][1]) ? s[e][0] : s[e][1];
});
/** @line 1892 */
(function ia(t, i) {
	if ((s = t.length) > 1)
		for (var n, e, s, o = 1, h = t[i[0]], _ = h.length; o < s; ++o)
			for (e = h, h = t[i[o]], n = 0; n < _; ++n)
				h[n][1] += h[n][0] = isNaN(e[n][1]) ? e[n][0] : e[n][1];
});
/** @line 1902 */
(function none(series) {
	var n = series.length,
		o = new Array(n);
	while (--n >= 0) o[n] = n;
	return o;
});
/** @line 1902 */
(function J(t) {
	for (var n = t.length, i = new Array(n); --n >= 0;) i[n] = n;
	return i;
});
/** @line 1902 */
(function ic(t) {
	for (var i = t.length, n = Array(i); --i >= 0;) n[i] = i;
	return n;
});
/** @line 1918 */
(function stack() {
	var keys = constant([]),
		order = none,
		offset = none$1,
		value = stackValue;
	function stack2(data) {
		var sz = Array.from(keys.apply(this, arguments), stackSeries),
			i,
			n = sz.length,
			j = -1,
			oz;
		for (const d of data) {
			for (i = 0, ++j; i < n; ++i) {
				(sz[i][j] = [0, +value(d, sz[i].key, j, data)]).data = d;
			}
		}
		for (i = 0, oz = array(order(sz)); i < n; ++i) {
			sz[oz[i]].index = i;
		}
		offset(sz, oz);
		return sz;
	}
	stack2.keys = function (_) {
		return arguments.length
			? ((keys = typeof _ === "function" ? _ : constant(Array.from(_))), stack2)
			: keys;
	};
	stack2.value = function (_) {
		return arguments.length
			? ((value = typeof _ === "function" ? _ : constant(+_)), stack2)
			: value;
	};
	stack2.order = function (_) {
		return arguments.length
			? ((order = _ == null ? none : typeof _ === "function" ? _ : constant(Array.from(_))), stack2)
			: order;
	};
	stack2.offset = function (_) {
		return arguments.length ? ((offset = _ == null ? none$1 : _), stack2) : offset;
	};
	return stack2;
});
/** @line 1918 */
(function Ai() {
	var t = p([]),
		n = J,
		i = G,
		e = Ni;
	function s(o) {
		var h = Array.from(t.apply(this, arguments), Ei),
			r,
			_ = h.length,
			a = -1,
			l;
		for (let u of o) for (r = 0, ++a; r < _; ++r) (h[r][a] = [0, +e(u, h[r].key, a, o)]).data = u;
		for (r = 0, l = ct(n(h)); r < _; ++r) h[l[r]].index = r;
		return (i(h, l), h);
	}
	return (
		(s.keys = function (o) {
			return arguments.length ? ((t = typeof o == "function" ? o : p(Array.from(o))), s) : t;
		}),
		(s.value = function (o) {
			return arguments.length ? ((e = typeof o == "function" ? o : p(+o)), s) : e;
		}),
		(s.order = function (o) {
			return arguments.length
				? ((n = o == null ? J : typeof o == "function" ? o : p(Array.from(o))), s)
				: n;
		}),
		(s.offset = function (o) {
			return arguments.length ? ((i = o ?? G), s) : i;
		}),
		s
	);
});
/** @line 1918 */
(function ix() {
	var t = a([]),
		i = ic,
		n = ia,
		e = iu;
	function s(s) {
		var o,
			h,
			_ = Array.from(t.apply(this, arguments), iy),
			r = _.length,
			l = -1;
		for (let t of s) for (o = 0, ++l; o < r; ++o) (_[o][l] = [0, +e(t, _[o].key, l, s)]).data = t;
		for (o = 0, h = C(i(_)); o < r; ++o) _[h[o]].index = o;
		return (n(_, h), _);
	}
	return (
		(s.keys = function (i) {
			return arguments.length ? ((t = "function" == typeof i ? i : a(Array.from(i))), s) : t;
		}),
		(s.value = function (t) {
			return arguments.length ? ((e = "function" == typeof t ? t : a(+t)), s) : e;
		}),
		(s.order = function (t) {
			return arguments.length
				? ((i = null == t ? ic : "function" == typeof t ? t : a(Array.from(t))), s)
				: i;
		}),
		(s.offset = function (t) {
			return arguments.length ? ((n = null == t ? ia : t), s) : n;
		}),
		s
	);
});
/** @line 1924 */
(function stack2(data) {
	var sz = Array.from(keys.apply(this, arguments), stackSeries),
		i,
		n = sz.length,
		j = -1,
		oz;
	for (const d of data) {
		for (i = 0, ++j; i < n; ++i) {
			(sz[i][j] = [0, +value(d, sz[i].key, j, data)]).data = d;
		}
	}
	for (i = 0, oz = array(order(sz)); i < n; ++i) {
		sz[oz[i]].index = i;
	}
	offset(sz, oz);
	return sz;
});
/** @line 1924 */
(function s(o) {
	var h = Array.from(t.apply(this, arguments), Ei),
		r,
		_ = h.length,
		a = -1,
		l;
	for (let u of o) for (r = 0, ++a; r < _; ++r) (h[r][a] = [0, +e(u, h[r].key, a, o)]).data = u;
	for (r = 0, l = ct(n(h)); r < _; ++r) h[l[r]].index = r;
	return (i(h, l), h);
});
/** @line 1924 */
(function s(s) {
	var o,
		h,
		_ = Array.from(t.apply(this, arguments), iy),
		r = _.length,
		l = -1;
	for (let t of s) for (o = 0, ++l; o < r; ++o) (_[o][l] = [0, +e(t, _[o].key, l, s)]).data = t;
	for (o = 0, h = C(i(_)); o < r; ++o) _[h[o]].index = o;
	return (n(_, h), _);
});
/** @line 1951 */
(function (_) {
	return arguments.length
		? ((order = _ == null ? none : typeof _ === "function" ? _ : constant(Array.from(_))), stack2)
		: order;
});
/** @line 1951 */
(function (o) {
	return arguments.length
		? ((n = o == null ? J : typeof o == "function" ? o : p(Array.from(o))), s)
		: n;
});
/** @line 1951 */
(function (t) {
	return arguments.length
		? ((i = null == t ? ic : "function" == typeof t ? t : a(Array.from(t))), s)
		: i;
});
/** @line 1962 */
(function expand(series, order) {
	if (!((n = series.length) > 0)) return;
	for (var i, n, j = 0, m = series[0].length, y2; j < m; ++j) {
		for (y2 = i = 0; i < n; ++i) y2 += series[i][j][1] || 0;
		if (y2) for (i = 0; i < n; ++i) series[i][j][1] /= y2;
	}
	none$1(series, order);
});
/** @line 1962 */
(function Ri(t, n) {
	if ((e = t.length) > 0) {
		for (var i, e, s = 0, o = t[0].length, h; s < o; ++s) {
			for (h = i = 0; i < e; ++i) h += t[i][s][1] || 0;
			if (h) for (i = 0; i < e; ++i) t[i][s][1] /= h;
		}
		G(t, n);
	}
});
/** @line 1962 */
(function ip(t, i) {
	if ((e = t.length) > 0) {
		for (var n, e, s, o = 0, h = t[0].length; o < h; ++o) {
			for (s = n = 0; n < e; ++n) s += t[n][o][1] || 0;
			if (s) for (n = 0; n < e; ++n) t[n][o][1] /= s;
		}
		ia(t, i);
	}
});
/** @line 1971 */
(function diverging(series, order) {
	if (!((n = series.length) > 0)) return;
	for (var i, j = 0, d, dy, yp, yn, n, m = series[order[0]].length; j < m; ++j) {
		for (yp = yn = 0, i = 0; i < n; ++i) {
			if ((dy = (d = series[order[i]][j])[1] - d[0]) > 0) {
				((d[0] = yp), (d[1] = yp += dy));
			} else if (dy < 0) {
				((d[1] = yn), (d[0] = yn += dy));
			} else {
				((d[0] = 0), (d[1] = dy));
			}
		}
	}
});
/** @line 1971 */
(function Ci(t, n) {
	if ((_ = t.length) > 0)
		for (var i, e = 0, s, o, h, r, _, a = t[n[0]].length; e < a; ++e)
			for (h = r = 0, i = 0; i < _; ++i)
				(o = (s = t[n[i]][e])[1] - s[0]) > 0
					? ((s[0] = h), (s[1] = h += o))
					: o < 0
						? ((s[1] = r), (s[0] = r += o))
						: ((s[0] = 0), (s[1] = o));
});
/** @line 1971 */
(function iv(t, i) {
	if ((_ = t.length) > 0)
		for (var n, e, s, o, h, _, r = 0, l = t[i[0]].length; r < l; ++r)
			for (o = h = 0, n = 0; n < _; ++n)
				(s = (e = t[i[n]][r])[1] - e[0]) > 0
					? ((e[0] = o), (e[1] = o += s))
					: s < 0
						? ((e[1] = h), (e[0] = h += s))
						: ((e[0] = 0), (e[1] = s));
});
/** @line 1986 */
(function silhouette(series, order) {
	if (!((n = series.length) > 0)) return;
	for (var j = 0, s0 = series[order[0]], n, m = s0.length; j < m; ++j) {
		for (var i = 0, y2 = 0; i < n; ++i) y2 += series[i][j][1] || 0;
		s0[j][1] += s0[j][0] = -y2 / 2;
	}
	none$1(series, order);
});
/** @line 1986 */
(function Pi(t, n) {
	if ((s = t.length) > 0) {
		for (var i = 0, e = t[n[0]], s, o = e.length; i < o; ++i) {
			for (var h = 0, r = 0; h < s; ++h) r += t[h][i][1] || 0;
			e[i][1] += e[i][0] = -r / 2;
		}
		G(t, n);
	}
});
/** @line 1986 */
(function id(t, i) {
	if ((n = t.length) > 0) {
		for (var n, e = 0, s = t[i[0]], o = s.length; e < o; ++e) {
			for (var h = 0, _ = 0; h < n; ++h) _ += t[h][e][1] || 0;
			s[e][1] += s[e][0] = -_ / 2;
		}
		ia(t, i);
	}
});
/** @line 1995 */
(function wiggle(series, order) {
	if (!((n = series.length) > 0) || !((m = (s0 = series[order[0]]).length) > 0)) return;
	for (var y2 = 0, j = 1, s0, m, n; j < m; ++j) {
		for (var i = 0, s1 = 0, s2 = 0; i < n; ++i) {
			var si = series[order[i]],
				sij0 = si[j][1] || 0,
				sij1 = si[j - 1][1] || 0,
				s3 = (sij0 - sij1) / 2;
			for (var k2 = 0; k2 < i; ++k2) {
				var sk = series[order[k2]],
					skj0 = sk[j][1] || 0,
					skj1 = sk[j - 1][1] || 0;
				s3 += skj0 - skj1;
			}
			((s1 += sij0), (s2 += s3 * sij0));
		}
		s0[j - 1][1] += s0[j - 1][0] = y2;
		if (s1) y2 -= s2 / s1;
	}
	s0[j - 1][1] += s0[j - 1][0] = y2;
	none$1(series, order);
});
/** @line 1995 */
(function Oi(t, n) {
	if (!(!((h = t.length) > 0) || !((o = (s = t[n[0]]).length) > 0))) {
		for (var i = 0, e = 1, s, o, h; e < o; ++e) {
			for (var r = 0, _ = 0, a = 0; r < h; ++r) {
				for (
					var l = t[n[r]], u = l[e][1] || 0, c = l[e - 1][1] || 0, f = (u - c) / 2, d = 0;
					d < r;
					++d
				) {
					var v = t[n[d]],
						w = v[e][1] || 0,
						m = v[e - 1][1] || 0;
					f += w - m;
				}
				((_ += u), (a += f * u));
			}
			((s[e - 1][1] += s[e - 1][0] = i), _ && (i -= a / _));
		}
		((s[e - 1][1] += s[e - 1][0] = i), G(t, n));
	}
});
/** @line 1995 */
(function iT(t, i) {
	if ((s = t.length) > 0 && (e = (n = t[i[0]]).length) > 0) {
		for (var n, e, s, o = 0, h = 1; h < e; ++h) {
			for (var _ = 0, r = 0, l = 0; _ < s; ++_) {
				for (
					var a = t[i[_]], c = a[h][1] || 0, u = (c - (a[h - 1][1] || 0)) / 2, f = 0;
					f < _;
					++f
				) {
					var y = t[i[f]];
					u += (y[h][1] || 0) - (y[h - 1][1] || 0);
				}
				((r += c), (l += u * c));
			}
			((n[h - 1][1] += n[h - 1][0] = o), r && (o -= l / r));
		}
		((n[h - 1][1] += n[h - 1][0] = o), ia(t, i));
	}
});
/** @line 2023 */
(function peak(series) {
	var i = -1,
		j = 0,
		n = series.length,
		vi,
		vj = -Infinity;
	while (++i < n) if ((vi = +series[i][1]) > vj) ((vj = vi), (j = i));
	return j;
});
/** @line 2023 */
(function qi(t) {
	for (var n = -1, i = 0, e = t.length, s, o = -1 / 0; ++n < e;)
		(s = +t[n][1]) > o && ((o = s), (i = n));
	return i;
});
/** @line 2023 */
(function ib(t) {
	for (var i, n = -1, e = 0, s = t.length, o = -1 / 0; ++n < s;)
		(i = +t[n][1]) > o && ((o = i), (e = n));
	return e;
});
/** @line 2034 */
(function sum(series) {
	var s2 = 0,
		i = -1,
		n = series.length,
		v;
	while (++i < n) if ((v = +series[i][1])) s2 += v;
	return s2;
});
/** @line 2034 */
(function $n(t) {
	for (var n = 0, i = -1, e = t.length, s; ++i < e;) (s = +t[i][1]) && (n += s);
	return n;
});
/** @line 2034 */
(function iw(t) {
	for (var i, n = 0, e = -1, s = t.length; ++e < s;) (i = +t[e][1]) && (n += i);
	return n;
});
/** @line 2044 */
(function insideOut(series) {
	var n = series.length,
		i,
		j,
		sums = series.map(sum),
		order = appearance(series),
		top = 0,
		bottom = 0,
		tops = [],
		bottoms = [];
	for (i = 0; i < n; ++i) {
		j = order[i];
		if (top < bottom) {
			top += sums[j];
			tops.push(j);
		} else {
			bottom += sums[j];
			bottoms.push(j);
		}
	}
	return bottoms.reverse().concat(tops);
});
/** @line 2044 */
(function Yi(t) {
	var n = t.length,
		i,
		e,
		s = t.map($n),
		o = Mn(t),
		h = 0,
		r = 0,
		_ = [],
		a = [];
	for (i = 0; i < n; ++i) ((e = o[i]), h < r ? ((h += s[e]), _.push(e)) : ((r += s[e]), a.push(e)));
	return a.reverse().concat(_);
});
/** @line 2044 */
(function i$(t) {
	var i,
		n,
		e = t.length,
		s = t.map(iw),
		o = ig(t),
		h = 0,
		_ = 0,
		r = [],
		l = [];
	for (i = 0; i < e; ++i) ((n = o[i]), h < _ ? ((h += s[n]), r.push(n)) : ((_ += s[n]), l.push(n)));
	return l.reverse().concat(r);
});
