// Reference data only. Adapted from readable and minified builds, with isolated function wrappers and formatting.
// See REFERENCES-LICENSE.txt for upstream notices.
/**
 * @package gl-matrix
 * @version 3.4.4
 * @source https://unpkg.com/gl-matrix@3.4.4/esm/common.js
 * @license MIT
 */
/** @line 18 */
(function round(a) {
	if (a >= 0) return Math.round(a);
	return a % 0.5 === 0 ? Math.floor(a) : Math.round(a);
});
/** @line 18 */
(function F(r) {
	return r >= 0 ? Math.round(r) : r % 0.5 === 0 ? Math.floor(r) : Math.round(r);
});
/** @line 18 */
(function d(t) {
	return t >= 0 ? Math.round(t) : t % 0.5 == 0 ? Math.floor(t) : Math.round(t);
});
/** @line 62 */
(function equals(a, b) {
	var tolerance = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : EPSILON;
	return Math.abs(a - b) <= tolerance * Math.max(1, Math.abs(a), Math.abs(b));
});
/** @line 62 */
(function A(t, n) {
	var a = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : l;
	return Math.abs(t - n) <= a * Math.max(1, Math.abs(t), Math.abs(n));
});
/**
 * @package gl-matrix
 * @version 3.4.4
 * @source https://unpkg.com/gl-matrix@3.4.4/esm/mat2.js
 * @license MIT
 */
/** @line 13 */
(function create() {
	var out = new ARRAY_TYPE(4);
	if (ARRAY_TYPE != Float32Array) {
		out[1] = 0;
		out[2] = 0;
	}
	out[0] = 1;
	out[3] = 1;
	return out;
});
/** @line 13 */
(function I1() {
	var r = new q(4);
	return (q != Float32Array && ((r[1] = 0), (r[2] = 0)), (r[0] = 1), (r[3] = 1), r);
});
/** @line 60 */
(function identity(out) {
	out[0] = 1;
	out[1] = 0;
	out[2] = 0;
	out[3] = 1;
	return out;
});
/** @line 60 */
(function T1(r) {
	return ((r[0] = 1), (r[1] = 0), (r[2] = 0), (r[3] = 1), r);
});
/** @line 111 */
(function transpose(out, a) {
	if (out === a) {
		var a1 = a[1];
		out[1] = a[2];
		out[2] = a1;
	} else {
		out[0] = a[0];
		out[1] = a[2];
		out[2] = a[1];
		out[3] = a[3];
	}
	return out;
});
/** @line 111 */
(function V1(r, n) {
	if (r === n) {
		var e = n[1];
		((r[1] = n[2]), (r[2] = e));
	} else ((r[0] = n[0]), (r[1] = n[2]), (r[2] = n[1]), (r[3] = n[3]));
	return r;
});
/** @line 134 */
(function invert(out, a) {
	var a0 = a[0],
		a1 = a[1],
		a2 = a[2],
		a3 = a[3];
	var det = a0 * a3 - a2 * a1;
	if (!det) {
		return null;
	}
	det = 1 / det;
	out[0] = a3 * det;
	out[1] = -a1 * det;
	out[2] = -a2 * det;
	out[3] = a0 * det;
	return out;
});
/** @line 134 */
(function Z1(r, n) {
	var e = n[0],
		a = n[1],
		i = n[2],
		x = n[3],
		v = e * x - i * a;
	return v
		? ((v = 1 / v), (r[0] = x * v), (r[1] = -a * v), (r[2] = -i * v), (r[3] = e * v), r)
		: null;
});
/** @line 160 */
(function adjoint(out, a) {
	var a0 = a[0];
	out[0] = a[3];
	out[1] = -a[1];
	out[2] = -a[2];
	out[3] = a0;
	return out;
});
/** @line 160 */
(function Q1(r, n) {
	var e = n[0];
	return ((r[0] = n[3]), (r[1] = -n[1]), (r[2] = -n[2]), (r[3] = e), r);
});
/** @line 188 */
(function multiply(out, a, b) {
	var a0 = a[0],
		a1 = a[1],
		a2 = a[2],
		a3 = a[3];
	var b0 = b[0],
		b1 = b[1],
		b2 = b[2],
		b3 = b[3];
	out[0] = a0 * b0 + a2 * b1;
	out[1] = a1 * b0 + a3 * b1;
	out[2] = a0 * b2 + a2 * b3;
	out[3] = a1 * b2 + a3 * b3;
	return out;
});
/** @line 188 */
(function Lr(r, n, e) {
	var a = n[0],
		i = n[1],
		x = n[2],
		v = n[3],
		M = e[0],
		s = e[1],
		c = e[2],
		f = e[3];
	return (
		(r[0] = a * M + x * s),
		(r[1] = i * M + v * s),
		(r[2] = a * c + x * f),
		(r[3] = i * c + v * f),
		r
	);
});
/** @line 212 */
(function rotate(out, a, rad) {
	var a0 = a[0],
		a1 = a[1],
		a2 = a[2],
		a3 = a[3];
	var s = Math.sin(rad);
	var c = Math.cos(rad);
	out[0] = a0 * c + a2 * s;
	out[1] = a1 * c + a3 * s;
	out[2] = a0 * -s + a2 * c;
	out[3] = a1 * -s + a3 * c;
	return out;
});
/** @line 212 */
(function X1(r, n, e) {
	var a = n[0],
		i = n[1],
		x = n[2],
		v = n[3],
		M = Math.sin(e),
		s = Math.cos(e);
	return (
		(r[0] = a * s + x * M),
		(r[1] = i * s + v * M),
		(r[2] = a * -M + x * s),
		(r[3] = i * -M + v * s),
		r
	);
});
/** @line 212 */
(function O(t, n, a) {
	var r = n[0],
		u = n[1],
		e = n[2],
		o = n[3],
		i = Math.sin(a),
		s = Math.cos(a);
	return (
		(t[0] = r * s + e * i),
		(t[1] = u * s + o * i),
		(t[2] = -(r * i) + e * s),
		(t[3] = -(u * i) + o * s),
		t
	);
});
/** @line 234 */
(function scale(out, a, v) {
	var a0 = a[0],
		a1 = a[1],
		a2 = a[2],
		a3 = a[3];
	var v0 = v[0],
		v1 = v[1];
	out[0] = a0 * v0;
	out[1] = a1 * v0;
	out[2] = a2 * v1;
	out[3] = a3 * v1;
	return out;
});
/** @line 234 */
(function B1(r, n, e) {
	var a = n[0],
		i = n[1],
		x = n[2],
		v = n[3],
		M = e[0],
		s = e[1];
	return ((r[0] = a * M), (r[1] = i * M), (r[2] = x * s), (r[3] = v * s), r);
});
/** @line 259 */
(function fromRotation(out, rad) {
	var s = Math.sin(rad);
	var c = Math.cos(rad);
	out[0] = c;
	out[1] = s;
	out[2] = -s;
	out[3] = c;
	return out;
});
/** @line 259 */
(function C1(r, n) {
	var e = Math.sin(n),
		a = Math.cos(n);
	return ((r[0] = a), (r[1] = e), (r[2] = -e), (r[3] = a), r);
});
/** @line 280 */
(function fromScaling(out, v) {
	out[0] = v[0];
	out[1] = 0;
	out[2] = 0;
	out[3] = v[1];
	return out;
});
/** @line 280 */
(function G1(r, n) {
	return ((r[0] = n[0]), (r[1] = 0), (r[2] = 0), (r[3] = n[1]), r);
});
/** @line 294 */
(function str(a) {
	return "mat2(" + a[0] + ", " + a[1] + ", " + a[2] + ", " + a[3] + ")";
});
/** @line 304 */
(function frob(a) {
	return Math.sqrt(a[0] * a[0] + a[1] * a[1] + a[2] * a[2] + a[3] * a[3]);
});
/** @line 316 */
(function LDU(L, D, U, a) {
	L[2] = a[2] / a[0];
	U[0] = a[0];
	U[1] = a[1];
	U[3] = a[3] - L[2] * U[1];
	return [L, D, U];
});
/** @line 316 */
(function b1(r, n, e, a) {
	return (
		(r[2] = a[2] / a[0]), (e[0] = a[0]), (e[1] = a[1]), (e[3] = a[3] - r[2] * e[1]), [r, n, e]
	);
});
/**
 * @package gl-matrix
 * @version 3.4.4
 * @source https://unpkg.com/gl-matrix@3.4.4/esm/mat2d.js
 * @license MIT
 */
/** @line 27 */
(function create2() {
	var out = new ARRAY_TYPE(6);
	if (ARRAY_TYPE != Float32Array) {
		out[1] = 0;
		out[2] = 0;
		out[4] = 0;
		out[5] = 0;
	}
	out[0] = 1;
	out[3] = 1;
	return out;
});
/** @line 27 */
(function u1() {
	var r = new q(6);
	return (
		q != Float32Array && ((r[1] = 0), (r[2] = 0), (r[4] = 0), (r[5] = 0)), (r[0] = 1), (r[3] = 1), r
	);
});
/** @line 46 */
(function clone2(a) {
	var out = new ARRAY_TYPE(6);
	out[0] = a[0];
	out[1] = a[1];
	out[2] = a[2];
	out[3] = a[3];
	out[4] = a[4];
	out[5] = a[5];
	return out;
});
/** @line 46 */
(function r0(r) {
	var n = new q(6);
	return (
		(n[0] = r[0]), (n[1] = r[1]), (n[2] = r[2]), (n[3] = r[3]), (n[4] = r[4]), (n[5] = r[5]), n
	);
});
/** @line 64 */
(function copy2(out, a) {
	out[0] = a[0];
	out[1] = a[1];
	out[2] = a[2];
	out[3] = a[3];
	out[4] = a[4];
	out[5] = a[5];
	return out;
});
/** @line 64 */
(function n0(r, n) {
	return (
		(r[0] = n[0]), (r[1] = n[1]), (r[2] = n[2]), (r[3] = n[3]), (r[4] = n[4]), (r[5] = n[5]), r
	);
});
/** @line 80 */
(function identity2(out) {
	out[0] = 1;
	out[1] = 0;
	out[2] = 0;
	out[3] = 1;
	out[4] = 0;
	out[5] = 0;
	return out;
});
/** @line 80 */
(function e0(r) {
	return ((r[0] = 1), (r[1] = 0), (r[2] = 0), (r[3] = 1), (r[4] = 0), (r[5] = 0), r);
});
/** @line 101 */
(function fromValues2(a, b, c, d, tx, ty) {
	var out = new ARRAY_TYPE(6);
	out[0] = a;
	out[1] = b;
	out[2] = c;
	out[3] = d;
	out[4] = tx;
	out[5] = ty;
	return out;
});
/** @line 101 */
(function a0(r, n, e, a, i, x) {
	var v = new q(6);
	return ((v[0] = r), (v[1] = n), (v[2] = e), (v[3] = a), (v[4] = i), (v[5] = x), v);
});
/** @line 124 */
(function set2(out, a, b, c, d, tx, ty) {
	out[0] = a;
	out[1] = b;
	out[2] = c;
	out[3] = d;
	out[4] = tx;
	out[5] = ty;
	return out;
});
/** @line 124 */
(function i0(r, n, e, a, i, x, v) {
	return ((r[0] = n), (r[1] = e), (r[2] = a), (r[3] = i), (r[4] = x), (r[5] = v), r);
});
/** @line 141 */
(function invert2(out, a) {
	var aa = a[0],
		ab = a[1],
		ac = a[2],
		ad = a[3];
	var atx = a[4],
		aty = a[5];
	var det = aa * ad - ab * ac;
	if (!det) {
		return null;
	}
	det = 1 / det;
	out[0] = ad * det;
	out[1] = -ab * det;
	out[2] = -ac * det;
	out[3] = aa * det;
	out[4] = (ac * aty - ad * atx) * det;
	out[5] = (ab * atx - aa * aty) * det;
	return out;
});
/** @line 141 */
(function x0(r, n) {
	var e = n[0],
		a = n[1],
		i = n[2],
		x = n[3],
		v = n[4],
		M = n[5],
		s = e * x - a * i;
	return s
		? ((s = 1 / s),
			(r[0] = x * s),
			(r[1] = -a * s),
			(r[2] = -i * s),
			(r[3] = e * s),
			(r[4] = (i * M - x * v) * s),
			(r[5] = (a * v - e * M) * s),
			r)
		: null;
});
/** @line 180 */
(function multiply2(out, a, b) {
	var a0 = a[0],
		a1 = a[1],
		a2 = a[2],
		a3 = a[3],
		a4 = a[4],
		a5 = a[5];
	var b0 = b[0],
		b1 = b[1],
		b2 = b[2],
		b3 = b[3],
		b4 = b[4],
		b5 = b[5];
	out[0] = a0 * b0 + a2 * b1;
	out[1] = a1 * b0 + a3 * b1;
	out[2] = a0 * b2 + a2 * b3;
	out[3] = a1 * b2 + a3 * b3;
	out[4] = a0 * b4 + a2 * b5 + a4;
	out[5] = a1 * b4 + a3 * b5 + a5;
	return out;
});
/** @line 180 */
(function Dr(r, n, e) {
	var a = n[0],
		i = n[1],
		x = n[2],
		v = n[3],
		M = n[4],
		s = n[5],
		c = e[0],
		f = e[1],
		t = e[2],
		p = e[3],
		h = e[4],
		g = e[5];
	return (
		(r[0] = a * c + x * f),
		(r[1] = i * c + v * f),
		(r[2] = a * t + x * p),
		(r[3] = i * t + v * p),
		(r[4] = a * h + x * g + M),
		(r[5] = i * h + v * g + s),
		r
	);
});
/** @line 210 */
(function rotate2(out, a, rad) {
	var a0 = a[0],
		a1 = a[1],
		a2 = a[2],
		a3 = a[3],
		a4 = a[4],
		a5 = a[5];
	var s = Math.sin(rad);
	var c = Math.cos(rad);
	out[0] = a0 * c + a2 * s;
	out[1] = a1 * c + a3 * s;
	out[2] = a0 * -s + a2 * c;
	out[3] = a1 * -s + a3 * c;
	out[4] = a4;
	out[5] = a5;
	return out;
});
/** @line 210 */
(function M0(r, n, e) {
	var a = n[0],
		i = n[1],
		x = n[2],
		v = n[3],
		M = n[4],
		s = n[5],
		c = Math.sin(e),
		f = Math.cos(e);
	return (
		(r[0] = a * f + x * c),
		(r[1] = i * f + v * c),
		(r[2] = a * -c + x * f),
		(r[3] = i * -c + v * f),
		(r[4] = M),
		(r[5] = s),
		r
	);
});
/** @line 210 */
(function ti(t, n, a) {
	var r = n[0],
		u = n[1],
		e = n[2],
		o = n[3],
		i = n[4],
		s = n[5],
		c = Math.sin(a),
		h = Math.cos(a);
	return (
		(t[0] = r * h + e * c),
		(t[1] = u * h + o * c),
		(t[2] = -(r * c) + e * h),
		(t[3] = -(u * c) + o * h),
		(t[4] = i),
		(t[5] = s),
		t
	);
});
/** @line 236 */
(function scale2(out, a, v) {
	var a0 = a[0],
		a1 = a[1],
		a2 = a[2],
		a3 = a[3],
		a4 = a[4],
		a5 = a[5];
	var v0 = v[0],
		v1 = v[1];
	out[0] = a0 * v0;
	out[1] = a1 * v0;
	out[2] = a2 * v1;
	out[3] = a3 * v1;
	out[4] = a4;
	out[5] = a5;
	return out;
});
/** @line 236 */
(function s0(r, n, e) {
	var a = n[0],
		i = n[1],
		x = n[2],
		v = n[3],
		M = n[4],
		s = n[5],
		c = e[0],
		f = e[1];
	return (
		(r[0] = a * c), (r[1] = i * c), (r[2] = x * f), (r[3] = v * f), (r[4] = M), (r[5] = s), r
	);
});
/** @line 262 */
(function translate(out, a, v) {
	var a0 = a[0],
		a1 = a[1],
		a2 = a[2],
		a3 = a[3],
		a4 = a[4],
		a5 = a[5];
	var v0 = v[0],
		v1 = v[1];
	out[0] = a0;
	out[1] = a1;
	out[2] = a2;
	out[3] = a3;
	out[4] = a0 * v0 + a2 * v1 + a4;
	out[5] = a1 * v0 + a3 * v1 + a5;
	return out;
});
/** @line 262 */
(function c0(r, n, e) {
	var a = n[0],
		i = n[1],
		x = n[2],
		v = n[3],
		M = n[4],
		s = n[5],
		c = e[0],
		f = e[1];
	return (
		(r[0] = a),
		(r[1] = i),
		(r[2] = x),
		(r[3] = v),
		(r[4] = a * c + x * f + M),
		(r[5] = i * c + v * f + s),
		r
	);
});
/** @line 291 */
(function fromRotation2(out, rad) {
	var s = Math.sin(rad),
		c = Math.cos(rad);
	out[0] = c;
	out[1] = s;
	out[2] = -s;
	out[3] = c;
	out[4] = 0;
	out[5] = 0;
	return out;
});
/** @line 291 */
(function f0(r, n) {
	var e = Math.sin(n),
		a = Math.cos(n);
	return ((r[0] = a), (r[1] = e), (r[2] = -e), (r[3] = a), (r[4] = 0), (r[5] = 0), r);
});
/** @line 314 */
(function fromScaling2(out, v) {
	out[0] = v[0];
	out[1] = 0;
	out[2] = 0;
	out[3] = v[1];
	out[4] = 0;
	out[5] = 0;
	return out;
});
/** @line 314 */
(function t0(r, n) {
	return ((r[0] = n[0]), (r[1] = 0), (r[2] = 0), (r[3] = n[1]), (r[4] = 0), (r[5] = 0), r);
});
/** @line 335 */
(function fromTranslation(out, v) {
	out[0] = 1;
	out[1] = 0;
	out[2] = 0;
	out[3] = 1;
	out[4] = v[0];
	out[5] = v[1];
	return out;
});
/** @line 335 */
(function p0(r, n) {
	return ((r[0] = 1), (r[1] = 0), (r[2] = 0), (r[3] = 1), (r[4] = n[0]), (r[5] = n[1]), r);
});
/** @line 351 */
(function str2(a) {
	return (
		"mat2d(" + a[0] + ", " + a[1] + ", " + a[2] + ", " + a[3] + ", " + a[4] + ", " + a[5] + ")"
	);
});
/** @line 361 */
(function frob2(a) {
	return Math.sqrt(
		a[0] * a[0] + a[1] * a[1] + a[2] * a[2] + a[3] * a[3] + a[4] * a[4] + a[5] * a[5] + 1,
	);
});
/** @line 373 */
(function add2(out, a, b) {
	out[0] = a[0] + b[0];
	out[1] = a[1] + b[1];
	out[2] = a[2] + b[2];
	out[3] = a[3] + b[3];
	out[4] = a[4] + b[4];
	out[5] = a[5] + b[5];
	return out;
});
/** @line 373 */
(function g0(r, n, e) {
	return (
		(r[0] = n[0] + e[0]),
		(r[1] = n[1] + e[1]),
		(r[2] = n[2] + e[2]),
		(r[3] = n[3] + e[3]),
		(r[4] = n[4] + e[4]),
		(r[5] = n[5] + e[5]),
		r
	);
});
/** @line 391 */
(function subtract2(out, a, b) {
	out[0] = a[0] - b[0];
	out[1] = a[1] - b[1];
	out[2] = a[2] - b[2];
	out[3] = a[3] - b[3];
	out[4] = a[4] - b[4];
	out[5] = a[5] - b[5];
	return out;
});
/** @line 391 */
(function Fr(r, n, e) {
	return (
		(r[0] = n[0] - e[0]),
		(r[1] = n[1] - e[1]),
		(r[2] = n[2] - e[2]),
		(r[3] = n[3] - e[3]),
		(r[4] = n[4] - e[4]),
		(r[5] = n[5] - e[5]),
		r
	);
});
/** @line 409 */
(function multiplyScalar2(out, a, b) {
	out[0] = a[0] * b;
	out[1] = a[1] * b;
	out[2] = a[2] * b;
	out[3] = a[3] * b;
	out[4] = a[4] * b;
	out[5] = a[5] * b;
	return out;
});
/** @line 409 */
(function y0(r, n, e) {
	return (
		(r[0] = n[0] * e),
		(r[1] = n[1] * e),
		(r[2] = n[2] * e),
		(r[3] = n[3] * e),
		(r[4] = n[4] * e),
		(r[5] = n[5] * e),
		r
	);
});
/** @line 428 */
(function multiplyScalarAndAdd2(out, a, b, scale10) {
	out[0] = a[0] + b[0] * scale10;
	out[1] = a[1] + b[1] * scale10;
	out[2] = a[2] + b[2] * scale10;
	out[3] = a[3] + b[3] * scale10;
	out[4] = a[4] + b[4] * scale10;
	out[5] = a[5] + b[5] * scale10;
	return out;
});
/** @line 428 */
(function m0(r, n, e, a) {
	return (
		(r[0] = n[0] + e[0] * a),
		(r[1] = n[1] + e[1] * a),
		(r[2] = n[2] + e[2] * a),
		(r[3] = n[3] + e[3] * a),
		(r[4] = n[4] + e[4] * a),
		(r[5] = n[5] + e[5] * a),
		r
	);
});
/** @line 445 */
(function exactEquals2(a, b) {
	return (
		a[0] === b[0] &&
		a[1] === b[1] &&
		a[2] === b[2] &&
		a[3] === b[3] &&
		a[4] === b[4] &&
		a[5] === b[5]
	);
});
/** @line 456 */
(function equals3(a, b) {
	var a0 = a[0],
		a1 = a[1],
		a2 = a[2],
		a3 = a[3],
		a4 = a[4],
		a5 = a[5];
	var b0 = b[0],
		b1 = b[1],
		b2 = b[2],
		b3 = b[3],
		b4 = b[4],
		b5 = b[5];
	return (
		Math.abs(a0 - b0) <= EPSILON * Math.max(1, Math.abs(a0), Math.abs(b0)) &&
		Math.abs(a1 - b1) <= EPSILON * Math.max(1, Math.abs(a1), Math.abs(b1)) &&
		Math.abs(a2 - b2) <= EPSILON * Math.max(1, Math.abs(a2), Math.abs(b2)) &&
		Math.abs(a3 - b3) <= EPSILON * Math.max(1, Math.abs(a3), Math.abs(b3)) &&
		Math.abs(a4 - b4) <= EPSILON * Math.max(1, Math.abs(a4), Math.abs(b4)) &&
		Math.abs(a5 - b5) <= EPSILON * Math.max(1, Math.abs(a5), Math.abs(b5))
	);
});
/** @line 456 */
(function A0(r, n) {
	var e = r[0],
		a = r[1],
		i = r[2],
		x = r[3],
		v = r[4],
		M = r[5],
		s = n[0],
		c = n[1],
		f = n[2],
		t = n[3],
		p = n[4],
		h = n[5];
	return (
		Math.abs(e - s) <= z * Math.max(1, Math.abs(e), Math.abs(s)) &&
		Math.abs(a - c) <= z * Math.max(1, Math.abs(a), Math.abs(c)) &&
		Math.abs(i - f) <= z * Math.max(1, Math.abs(i), Math.abs(f)) &&
		Math.abs(x - t) <= z * Math.max(1, Math.abs(x), Math.abs(t)) &&
		Math.abs(v - p) <= z * Math.max(1, Math.abs(v), Math.abs(p)) &&
		Math.abs(M - h) <= z * Math.max(1, Math.abs(M), Math.abs(h))
	);
});
/**
 * @package gl-matrix
 * @version 3.4.4
 * @source https://unpkg.com/gl-matrix@3.4.4/esm/mat3.js
 * @license MIT
 */
/** @line 13 */
(function create3() {
	var out = new ARRAY_TYPE(9);
	if (ARRAY_TYPE != Float32Array) {
		out[1] = 0;
		out[2] = 0;
		out[3] = 0;
		out[5] = 0;
		out[6] = 0;
		out[7] = 0;
	}
	out[0] = 1;
	out[4] = 1;
	out[8] = 1;
	return out;
});
/** @line 13 */
(function sr() {
	var r = new q(9);
	return (
		q != Float32Array && ((r[1] = 0), (r[2] = 0), (r[3] = 0), (r[5] = 0), (r[6] = 0), (r[7] = 0)),
		(r[0] = 1),
		(r[4] = 1),
		(r[8] = 1),
		r
	);
});
/** @line 36 */
(function fromMat4(out, a) {
	out[0] = a[0];
	out[1] = a[1];
	out[2] = a[2];
	out[3] = a[4];
	out[4] = a[5];
	out[5] = a[6];
	out[6] = a[8];
	out[7] = a[9];
	out[8] = a[10];
	return out;
});
/** @line 36 */
(function R0(r, n) {
	return (
		(r[0] = n[0]),
		(r[1] = n[1]),
		(r[2] = n[2]),
		(r[3] = n[4]),
		(r[4] = n[5]),
		(r[5] = n[6]),
		(r[6] = n[8]),
		(r[7] = n[9]),
		(r[8] = n[10]),
		r
	);
});
/** @line 55 */
(function clone3(a) {
	var out = new ARRAY_TYPE(9);
	out[0] = a[0];
	out[1] = a[1];
	out[2] = a[2];
	out[3] = a[3];
	out[4] = a[4];
	out[5] = a[5];
	out[6] = a[6];
	out[7] = a[7];
	out[8] = a[8];
	return out;
});
/** @line 55 */
(function d0(r) {
	var n = new q(9);
	return (
		(n[0] = r[0]),
		(n[1] = r[1]),
		(n[2] = r[2]),
		(n[3] = r[3]),
		(n[4] = r[4]),
		(n[5] = r[5]),
		(n[6] = r[6]),
		(n[7] = r[7]),
		(n[8] = r[8]),
		n
	);
});
/** @line 76 */
(function copy3(out, a) {
	out[0] = a[0];
	out[1] = a[1];
	out[2] = a[2];
	out[3] = a[3];
	out[4] = a[4];
	out[5] = a[5];
	out[6] = a[6];
	out[7] = a[7];
	out[8] = a[8];
	return out;
});
/** @line 76 */
(function w0(r, n) {
	return (
		(r[0] = n[0]),
		(r[1] = n[1]),
		(r[2] = n[2]),
		(r[3] = n[3]),
		(r[4] = n[4]),
		(r[5] = n[5]),
		(r[6] = n[6]),
		(r[7] = n[7]),
		(r[8] = n[8]),
		r
	);
});
/** @line 103 */
(function fromValues3(m00, m01, m02, m10, m11, m12, m20, m21, m22) {
	var out = new ARRAY_TYPE(9);
	out[0] = m00;
	out[1] = m01;
	out[2] = m02;
	out[3] = m10;
	out[4] = m11;
	out[5] = m12;
	out[6] = m20;
	out[7] = m21;
	out[8] = m22;
	return out;
});
/** @line 103 */
(function q0(r, n, e, a, i, x, v, M, s) {
	var c = new q(9);
	return (
		(c[0] = r),
		(c[1] = n),
		(c[2] = e),
		(c[3] = a),
		(c[4] = i),
		(c[5] = x),
		(c[6] = v),
		(c[7] = M),
		(c[8] = s),
		c
	);
});
/** @line 132 */
(function set3(out, m00, m01, m02, m10, m11, m12, m20, m21, m22) {
	out[0] = m00;
	out[1] = m01;
	out[2] = m02;
	out[3] = m10;
	out[4] = m11;
	out[5] = m12;
	out[6] = m20;
	out[7] = m21;
	out[8] = m22;
	return out;
});
/** @line 132 */
(function Y0(r, n, e, a, i, x, v, M, s, c) {
	return (
		(r[0] = n),
		(r[1] = e),
		(r[2] = a),
		(r[3] = i),
		(r[4] = x),
		(r[5] = v),
		(r[6] = M),
		(r[7] = s),
		(r[8] = c),
		r
	);
});
/** @line 151 */
(function identity3(out) {
	out[0] = 1;
	out[1] = 0;
	out[2] = 0;
	out[3] = 0;
	out[4] = 1;
	out[5] = 0;
	out[6] = 0;
	out[7] = 0;
	out[8] = 1;
	return out;
});
/** @line 151 */
(function S0(r) {
	return (
		(r[0] = 1),
		(r[1] = 0),
		(r[2] = 0),
		(r[3] = 0),
		(r[4] = 1),
		(r[5] = 0),
		(r[6] = 0),
		(r[7] = 0),
		(r[8] = 1),
		r
	);
});
/** @line 171 */
(function transpose2(out, a) {
	if (out === a) {
		var a01 = a[1],
			a02 = a[2],
			a12 = a[5];
		out[1] = a[3];
		out[2] = a[6];
		out[3] = a01;
		out[5] = a[7];
		out[6] = a02;
		out[7] = a12;
	} else {
		out[0] = a[0];
		out[1] = a[3];
		out[2] = a[6];
		out[3] = a[1];
		out[4] = a[4];
		out[5] = a[7];
		out[6] = a[2];
		out[7] = a[5];
		out[8] = a[8];
	}
	return out;
});
/** @line 171 */
(function O0(r, n) {
	if (r === n) {
		var e = n[1],
			a = n[2],
			i = n[5];
		((r[1] = n[3]), (r[2] = n[6]), (r[3] = e), (r[5] = n[7]), (r[6] = a), (r[7] = i));
	} else
		((r[0] = n[0]),
			(r[1] = n[3]),
			(r[2] = n[6]),
			(r[3] = n[1]),
			(r[4] = n[4]),
			(r[5] = n[7]),
			(r[6] = n[2]),
			(r[7] = n[5]),
			(r[8] = n[8]));
	return r;
});
/** @line 204 */
(function invert3(out, a) {
	var a00 = a[0],
		a01 = a[1],
		a02 = a[2];
	var a10 = a[3],
		a11 = a[4],
		a12 = a[5];
	var a20 = a[6],
		a21 = a[7],
		a22 = a[8];
	var b01 = a22 * a11 - a12 * a21;
	var b11 = -a22 * a10 + a12 * a20;
	var b21 = a21 * a10 - a11 * a20;
	var det = a00 * b01 + a01 * b11 + a02 * b21;
	if (!det) {
		return null;
	}
	det = 1 / det;
	out[0] = b01 * det;
	out[1] = (-a22 * a01 + a02 * a21) * det;
	out[2] = (a12 * a01 - a02 * a11) * det;
	out[3] = b11 * det;
	out[4] = (a22 * a00 - a02 * a20) * det;
	out[5] = (-a12 * a00 + a02 * a10) * det;
	out[6] = b21 * det;
	out[7] = (-a21 * a00 + a01 * a20) * det;
	out[8] = (a11 * a00 - a01 * a10) * det;
	return out;
});
/** @line 204 */
(function I0(r, n) {
	var e = n[0],
		a = n[1],
		i = n[2],
		x = n[3],
		v = n[4],
		M = n[5],
		s = n[6],
		c = n[7],
		f = n[8],
		t = f * v - M * c,
		p = -f * x + M * s,
		h = c * x - v * s,
		g = e * t + a * p + i * h;
	return g
		? ((g = 1 / g),
			(r[0] = t * g),
			(r[1] = (-f * a + i * c) * g),
			(r[2] = (M * a - i * v) * g),
			(r[3] = p * g),
			(r[4] = (f * e - i * s) * g),
			(r[5] = (-M * e + i * x) * g),
			(r[6] = h * g),
			(r[7] = (-c * e + a * s) * g),
			(r[8] = (v * e - a * x) * g),
			r)
		: null;
});
/** @line 243 */
(function adjoint2(out, a) {
	var a00 = a[0],
		a01 = a[1],
		a02 = a[2];
	var a10 = a[3],
		a11 = a[4],
		a12 = a[5];
	var a20 = a[6],
		a21 = a[7],
		a22 = a[8];
	out[0] = a11 * a22 - a12 * a21;
	out[1] = a02 * a21 - a01 * a22;
	out[2] = a01 * a12 - a02 * a11;
	out[3] = a12 * a20 - a10 * a22;
	out[4] = a00 * a22 - a02 * a20;
	out[5] = a02 * a10 - a00 * a12;
	out[6] = a10 * a21 - a11 * a20;
	out[7] = a01 * a20 - a00 * a21;
	out[8] = a00 * a11 - a01 * a10;
	return out;
});
/** @line 243 */
(function N0(r, n) {
	var e = n[0],
		a = n[1],
		i = n[2],
		x = n[3],
		v = n[4],
		M = n[5],
		s = n[6],
		c = n[7],
		f = n[8];
	return (
		(r[0] = v * f - M * c),
		(r[1] = i * c - a * f),
		(r[2] = a * M - i * v),
		(r[3] = M * s - x * f),
		(r[4] = e * f - i * s),
		(r[5] = i * x - e * M),
		(r[6] = x * c - v * s),
		(r[7] = a * s - e * c),
		(r[8] = e * v - a * x),
		r
	);
});
/** @line 271 */
(function determinant3(a) {
	var a00 = a[0],
		a01 = a[1],
		a02 = a[2];
	var a10 = a[3],
		a11 = a[4],
		a12 = a[5];
	var a20 = a[6],
		a21 = a[7],
		a22 = a[8];
	return (
		a00 * (a22 * a11 - a12 * a21) + a01 * (-a22 * a10 + a12 * a20) + a02 * (a21 * a10 - a11 * a20)
	);
});
/** @line 271 */
(function L0(r) {
	var n = r[0],
		e = r[1],
		a = r[2],
		i = r[3],
		x = r[4],
		v = r[5],
		M = r[6],
		s = r[7],
		c = r[8];
	return n * (c * x - v * s) + e * (-c * i + v * M) + a * (s * i - x * M);
});
/** @line 292 */
(function multiply3(out, a, b) {
	var a00 = a[0],
		a01 = a[1],
		a02 = a[2];
	var a10 = a[3],
		a11 = a[4],
		a12 = a[5];
	var a20 = a[6],
		a21 = a[7],
		a22 = a[8];
	var b00 = b[0],
		b01 = b[1],
		b02 = b[2];
	var b10 = b[3],
		b11 = b[4],
		b12 = b[5];
	var b20 = b[6],
		b21 = b[7],
		b22 = b[8];
	out[0] = b00 * a00 + b01 * a10 + b02 * a20;
	out[1] = b00 * a01 + b01 * a11 + b02 * a21;
	out[2] = b00 * a02 + b01 * a12 + b02 * a22;
	out[3] = b10 * a00 + b11 * a10 + b12 * a20;
	out[4] = b10 * a01 + b11 * a11 + b12 * a21;
	out[5] = b10 * a02 + b11 * a12 + b12 * a22;
	out[6] = b20 * a00 + b21 * a10 + b22 * a20;
	out[7] = b20 * a01 + b21 * a11 + b22 * a21;
	out[8] = b20 * a02 + b21 * a12 + b22 * a22;
	return out;
});
/** @line 292 */
(function Vr(r, n, e) {
	var a = n[0],
		i = n[1],
		x = n[2],
		v = n[3],
		M = n[4],
		s = n[5],
		c = n[6],
		f = n[7],
		t = n[8],
		p = e[0],
		h = e[1],
		g = e[2],
		y = e[3],
		l = e[4],
		m = e[5],
		P = e[6],
		E = e[7],
		A = e[8];
	return (
		(r[0] = p * a + h * v + g * c),
		(r[1] = p * i + h * M + g * f),
		(r[2] = p * x + h * s + g * t),
		(r[3] = y * a + l * v + m * c),
		(r[4] = y * i + l * M + m * f),
		(r[5] = y * x + l * s + m * t),
		(r[6] = P * a + E * v + A * c),
		(r[7] = P * i + E * M + A * f),
		(r[8] = P * x + E * s + A * t),
		r
	);
});
/** @line 331 */
(function translate2(out, a, v) {
	var a00 = a[0],
		a01 = a[1],
		a02 = a[2],
		a10 = a[3],
		a11 = a[4],
		a12 = a[5],
		a20 = a[6],
		a21 = a[7],
		a22 = a[8],
		x = v[0],
		y = v[1];
	out[0] = a00;
	out[1] = a01;
	out[2] = a02;
	out[3] = a10;
	out[4] = a11;
	out[5] = a12;
	out[6] = x * a00 + y * a10 + a20;
	out[7] = x * a01 + y * a11 + a21;
	out[8] = x * a02 + y * a12 + a22;
	return out;
});
/** @line 331 */
(function T0(r, n, e) {
	var a = n[0],
		i = n[1],
		x = n[2],
		v = n[3],
		M = n[4],
		s = n[5],
		c = n[6],
		f = n[7],
		t = n[8],
		p = e[0],
		h = e[1];
	return (
		(r[0] = a),
		(r[1] = i),
		(r[2] = x),
		(r[3] = v),
		(r[4] = M),
		(r[5] = s),
		(r[6] = p * a + h * v + c),
		(r[7] = p * i + h * M + f),
		(r[8] = p * x + h * s + t),
		r
	);
});
/** @line 363 */
(function rotate3(out, a, rad) {
	var a00 = a[0],
		a01 = a[1],
		a02 = a[2],
		a10 = a[3],
		a11 = a[4],
		a12 = a[5],
		a20 = a[6],
		a21 = a[7],
		a22 = a[8],
		s = Math.sin(rad),
		c = Math.cos(rad);
	out[0] = c * a00 + s * a10;
	out[1] = c * a01 + s * a11;
	out[2] = c * a02 + s * a12;
	out[3] = c * a10 - s * a00;
	out[4] = c * a11 - s * a01;
	out[5] = c * a12 - s * a02;
	out[6] = a20;
	out[7] = a21;
	out[8] = a22;
	return out;
});
/** @line 363 */
(function D0(r, n, e) {
	var a = n[0],
		i = n[1],
		x = n[2],
		v = n[3],
		M = n[4],
		s = n[5],
		c = n[6],
		f = n[7],
		t = n[8],
		p = Math.sin(e),
		h = Math.cos(e);
	return (
		(r[0] = h * a + p * v),
		(r[1] = h * i + p * M),
		(r[2] = h * x + p * s),
		(r[3] = h * v - p * a),
		(r[4] = h * M - p * i),
		(r[5] = h * s - p * x),
		(r[6] = c),
		(r[7] = f),
		(r[8] = t),
		r
	);
});
/** @line 395 */
(function scale3(out, a, v) {
	var x = v[0],
		y = v[1];
	out[0] = x * a[0];
	out[1] = x * a[1];
	out[2] = x * a[2];
	out[3] = y * a[3];
	out[4] = y * a[4];
	out[5] = y * a[5];
	out[6] = a[6];
	out[7] = a[7];
	out[8] = a[8];
	return out;
});
/** @line 395 */
(function F0(r, n, e) {
	var a = e[0],
		i = e[1];
	return (
		(r[0] = a * n[0]),
		(r[1] = a * n[1]),
		(r[2] = a * n[2]),
		(r[3] = i * n[3]),
		(r[4] = i * n[4]),
		(r[5] = i * n[5]),
		(r[6] = n[6]),
		(r[7] = n[7]),
		(r[8] = n[8]),
		r
	);
});
/** @line 421 */
(function fromTranslation2(out, v) {
	out[0] = 1;
	out[1] = 0;
	out[2] = 0;
	out[3] = 0;
	out[4] = 1;
	out[5] = 0;
	out[6] = v[0];
	out[7] = v[1];
	out[8] = 1;
	return out;
});
/** @line 421 */
(function V0(r, n) {
	return (
		(r[0] = 1),
		(r[1] = 0),
		(r[2] = 0),
		(r[3] = 0),
		(r[4] = 1),
		(r[5] = 0),
		(r[6] = n[0]),
		(r[7] = n[1]),
		(r[8] = 1),
		r
	);
});
/** @line 445 */
(function fromRotation3(out, rad) {
	var s = Math.sin(rad),
		c = Math.cos(rad);
	out[0] = c;
	out[1] = s;
	out[2] = 0;
	out[3] = -s;
	out[4] = c;
	out[5] = 0;
	out[6] = 0;
	out[7] = 0;
	out[8] = 1;
	return out;
});
/** @line 445 */
(function Z0(r, n) {
	var e = Math.sin(n),
		a = Math.cos(n);
	return (
		(r[0] = a),
		(r[1] = e),
		(r[2] = 0),
		(r[3] = -e),
		(r[4] = a),
		(r[5] = 0),
		(r[6] = 0),
		(r[7] = 0),
		(r[8] = 1),
		r
	);
});
/** @line 471 */
(function fromScaling3(out, v) {
	out[0] = v[0];
	out[1] = 0;
	out[2] = 0;
	out[3] = 0;
	out[4] = v[1];
	out[5] = 0;
	out[6] = 0;
	out[7] = 0;
	out[8] = 1;
	return out;
});
/** @line 471 */
(function Q0(r, n) {
	return (
		(r[0] = n[0]),
		(r[1] = 0),
		(r[2] = 0),
		(r[3] = 0),
		(r[4] = n[1]),
		(r[5] = 0),
		(r[6] = 0),
		(r[7] = 0),
		(r[8] = 1),
		r
	);
});
/** @line 491 */
(function fromMat2d(out, a) {
	out[0] = a[0];
	out[1] = a[1];
	out[2] = 0;
	out[3] = a[2];
	out[4] = a[3];
	out[5] = 0;
	out[6] = a[4];
	out[7] = a[5];
	out[8] = 1;
	return out;
});
/** @line 491 */
(function _0(r, n) {
	return (
		(r[0] = n[0]),
		(r[1] = n[1]),
		(r[2] = 0),
		(r[3] = n[2]),
		(r[4] = n[3]),
		(r[5] = 0),
		(r[6] = n[4]),
		(r[7] = n[5]),
		(r[8] = 1),
		r
	);
});
/** @line 512 */
(function fromQuat(out, q) {
	var x = q[0],
		y = q[1],
		z = q[2],
		w = q[3];
	var x2 = x + x;
	var y2 = y + y;
	var z2 = z + z;
	var xx = x * x2;
	var yx = y * x2;
	var yy = y * y2;
	var zx = z * x2;
	var zy = z * y2;
	var zz = z * z2;
	var wx = w * x2;
	var wy = w * y2;
	var wz = w * z2;
	out[0] = 1 - yy - zz;
	out[3] = yx - wz;
	out[6] = zx + wy;
	out[1] = yx + wz;
	out[4] = 1 - xx - zz;
	out[7] = zy - wx;
	out[2] = zx - wy;
	out[5] = zy + wx;
	out[8] = 1 - xx - yy;
	return out;
});
/** @line 512 */
(function X0(r, n) {
	var e = n[0],
		a = n[1],
		i = n[2],
		x = n[3],
		v = e + e,
		M = a + a,
		s = i + i,
		c = e * v,
		f = a * v,
		t = a * M,
		p = i * v,
		h = i * M,
		g = i * s,
		y = x * v,
		l = x * M,
		m = x * s;
	return (
		(r[0] = 1 - t - g),
		(r[3] = f - m),
		(r[6] = p + l),
		(r[1] = f + m),
		(r[4] = 1 - c - g),
		(r[7] = h - y),
		(r[2] = p - l),
		(r[5] = h + y),
		(r[8] = 1 - c - t),
		r
	);
});
/** @line 549 */
(function normalFromMat4(out, a) {
	var a00 = a[0],
		a01 = a[1],
		a02 = a[2],
		a03 = a[3];
	var a10 = a[4],
		a11 = a[5],
		a12 = a[6],
		a13 = a[7];
	var a20 = a[8],
		a21 = a[9],
		a22 = a[10],
		a23 = a[11];
	var a30 = a[12],
		a31 = a[13],
		a32 = a[14],
		a33 = a[15];
	var b00 = a00 * a11 - a01 * a10;
	var b01 = a00 * a12 - a02 * a10;
	var b02 = a00 * a13 - a03 * a10;
	var b03 = a01 * a12 - a02 * a11;
	var b04 = a01 * a13 - a03 * a11;
	var b05 = a02 * a13 - a03 * a12;
	var b06 = a20 * a31 - a21 * a30;
	var b07 = a20 * a32 - a22 * a30;
	var b08 = a20 * a33 - a23 * a30;
	var b09 = a21 * a32 - a22 * a31;
	var b10 = a21 * a33 - a23 * a31;
	var b11 = a22 * a33 - a23 * a32;
	var det = b00 * b11 - b01 * b10 + b02 * b09 + b03 * b08 - b04 * b07 + b05 * b06;
	if (!det) {
		return null;
	}
	det = 1 / det;
	out[0] = (a11 * b11 - a12 * b10 + a13 * b09) * det;
	out[1] = (a12 * b08 - a10 * b11 - a13 * b07) * det;
	out[2] = (a10 * b10 - a11 * b08 + a13 * b06) * det;
	out[3] = (a02 * b10 - a01 * b11 - a03 * b09) * det;
	out[4] = (a00 * b11 - a02 * b08 + a03 * b07) * det;
	out[5] = (a01 * b08 - a00 * b10 - a03 * b06) * det;
	out[6] = (a31 * b05 - a32 * b04 + a33 * b03) * det;
	out[7] = (a32 * b02 - a30 * b05 - a33 * b01) * det;
	out[8] = (a30 * b04 - a31 * b02 + a33 * b00) * det;
	return out;
});
/** @line 549 */
(function B0(r, n) {
	var e = n[0],
		a = n[1],
		i = n[2],
		x = n[3],
		v = n[4],
		M = n[5],
		s = n[6],
		c = n[7],
		f = n[8],
		t = n[9],
		p = n[10],
		h = n[11],
		g = n[12],
		y = n[13],
		l = n[14],
		m = n[15],
		P = e * M - a * v,
		E = e * s - i * v,
		A = e * c - x * v,
		d = a * s - i * M,
		R = a * c - x * M,
		O = i * c - x * s,
		S = f * y - t * g,
		I = f * l - p * g,
		w = f * m - h * g,
		T = t * l - p * y,
		N = t * m - h * y,
		L = p * m - h * l,
		Y = P * L - E * N + A * T + d * w - R * I + O * S;
	return Y
		? ((Y = 1 / Y),
			(r[0] = (M * L - s * N + c * T) * Y),
			(r[1] = (s * w - v * L - c * I) * Y),
			(r[2] = (v * N - M * w + c * S) * Y),
			(r[3] = (i * N - a * L - x * T) * Y),
			(r[4] = (e * L - i * w + x * I) * Y),
			(r[5] = (a * w - e * N - x * S) * Y),
			(r[6] = (y * O - l * R + m * d) * Y),
			(r[7] = (l * A - g * O - m * E) * Y),
			(r[8] = (g * R - y * A + m * P) * Y),
			r)
		: null;
});
/** @line 605 */
(function projection(out, width, height) {
	out[0] = 2 / width;
	out[1] = 0;
	out[2] = 0;
	out[3] = 0;
	out[4] = -2 / height;
	out[5] = 0;
	out[6] = -1;
	out[7] = 1;
	out[8] = 1;
	return out;
});
/** @line 605 */
(function C0(r, n, e) {
	return (
		(r[0] = 2 / n),
		(r[1] = 0),
		(r[2] = 0),
		(r[3] = 0),
		(r[4] = -2 / e),
		(r[5] = 0),
		(r[6] = -1),
		(r[7] = 1),
		(r[8] = 1),
		r
	);
});
/** @line 624 */
(function str3(a) {
	return (
		"mat3(" +
		a[0] +
		", " +
		a[1] +
		", " +
		a[2] +
		", " +
		a[3] +
		", " +
		a[4] +
		", " +
		a[5] +
		", " +
		a[6] +
		", " +
		a[7] +
		", " +
		a[8] +
		")"
	);
});
/** @line 634 */
(function frob3(a) {
	return Math.sqrt(
		a[0] * a[0] +
			a[1] * a[1] +
			a[2] * a[2] +
			a[3] * a[3] +
			a[4] * a[4] +
			a[5] * a[5] +
			a[6] * a[6] +
			a[7] * a[7] +
			a[8] * a[8],
	);
});
/** @line 646 */
(function add3(out, a, b) {
	out[0] = a[0] + b[0];
	out[1] = a[1] + b[1];
	out[2] = a[2] + b[2];
	out[3] = a[3] + b[3];
	out[4] = a[4] + b[4];
	out[5] = a[5] + b[5];
	out[6] = a[6] + b[6];
	out[7] = a[7] + b[7];
	out[8] = a[8] + b[8];
	return out;
});
/** @line 646 */
(function U0(r, n, e) {
	return (
		(r[0] = n[0] + e[0]),
		(r[1] = n[1] + e[1]),
		(r[2] = n[2] + e[2]),
		(r[3] = n[3] + e[3]),
		(r[4] = n[4] + e[4]),
		(r[5] = n[5] + e[5]),
		(r[6] = n[6] + e[6]),
		(r[7] = n[7] + e[7]),
		(r[8] = n[8] + e[8]),
		r
	);
});
/** @line 667 */
(function subtract3(out, a, b) {
	out[0] = a[0] - b[0];
	out[1] = a[1] - b[1];
	out[2] = a[2] - b[2];
	out[3] = a[3] - b[3];
	out[4] = a[4] - b[4];
	out[5] = a[5] - b[5];
	out[6] = a[6] - b[6];
	out[7] = a[7] - b[7];
	out[8] = a[8] - b[8];
	return out;
});
/** @line 667 */
(function Zr(r, n, e) {
	return (
		(r[0] = n[0] - e[0]),
		(r[1] = n[1] - e[1]),
		(r[2] = n[2] - e[2]),
		(r[3] = n[3] - e[3]),
		(r[4] = n[4] - e[4]),
		(r[5] = n[5] - e[5]),
		(r[6] = n[6] - e[6]),
		(r[7] = n[7] - e[7]),
		(r[8] = n[8] - e[8]),
		r
	);
});
/** @line 688 */
(function multiplyScalar3(out, a, b) {
	out[0] = a[0] * b;
	out[1] = a[1] * b;
	out[2] = a[2] * b;
	out[3] = a[3] * b;
	out[4] = a[4] * b;
	out[5] = a[5] * b;
	out[6] = a[6] * b;
	out[7] = a[7] * b;
	out[8] = a[8] * b;
	return out;
});
/** @line 688 */
(function b0(r, n, e) {
	return (
		(r[0] = n[0] * e),
		(r[1] = n[1] * e),
		(r[2] = n[2] * e),
		(r[3] = n[3] * e),
		(r[4] = n[4] * e),
		(r[5] = n[5] * e),
		(r[6] = n[6] * e),
		(r[7] = n[7] * e),
		(r[8] = n[8] * e),
		r
	);
});
/** @line 710 */
(function multiplyScalarAndAdd3(out, a, b, scale10) {
	out[0] = a[0] + b[0] * scale10;
	out[1] = a[1] + b[1] * scale10;
	out[2] = a[2] + b[2] * scale10;
	out[3] = a[3] + b[3] * scale10;
	out[4] = a[4] + b[4] * scale10;
	out[5] = a[5] + b[5] * scale10;
	out[6] = a[6] + b[6] * scale10;
	out[7] = a[7] + b[7] * scale10;
	out[8] = a[8] + b[8] * scale10;
	return out;
});
/** @line 710 */
(function H0(r, n, e, a) {
	return (
		(r[0] = n[0] + e[0] * a),
		(r[1] = n[1] + e[1] * a),
		(r[2] = n[2] + e[2] * a),
		(r[3] = n[3] + e[3] * a),
		(r[4] = n[4] + e[4] * a),
		(r[5] = n[5] + e[5] * a),
		(r[6] = n[6] + e[6] * a),
		(r[7] = n[7] + e[7] * a),
		(r[8] = n[8] + e[8] * a),
		r
	);
});
/** @line 730 */
(function exactEquals3(a, b) {
	return (
		a[0] === b[0] &&
		a[1] === b[1] &&
		a[2] === b[2] &&
		a[3] === b[3] &&
		a[4] === b[4] &&
		a[5] === b[5] &&
		a[6] === b[6] &&
		a[7] === b[7] &&
		a[8] === b[8]
	);
});
/** @line 741 */
(function equals4(a, b) {
	var a0 = a[0],
		a1 = a[1],
		a2 = a[2],
		a3 = a[3],
		a4 = a[4],
		a5 = a[5],
		a6 = a[6],
		a7 = a[7],
		a8 = a[8];
	var b0 = b[0],
		b1 = b[1],
		b2 = b[2],
		b3 = b[3],
		b4 = b[4],
		b5 = b[5],
		b6 = b[6],
		b7 = b[7],
		b8 = b[8];
	return (
		Math.abs(a0 - b0) <= EPSILON * Math.max(1, Math.abs(a0), Math.abs(b0)) &&
		Math.abs(a1 - b1) <= EPSILON * Math.max(1, Math.abs(a1), Math.abs(b1)) &&
		Math.abs(a2 - b2) <= EPSILON * Math.max(1, Math.abs(a2), Math.abs(b2)) &&
		Math.abs(a3 - b3) <= EPSILON * Math.max(1, Math.abs(a3), Math.abs(b3)) &&
		Math.abs(a4 - b4) <= EPSILON * Math.max(1, Math.abs(a4), Math.abs(b4)) &&
		Math.abs(a5 - b5) <= EPSILON * Math.max(1, Math.abs(a5), Math.abs(b5)) &&
		Math.abs(a6 - b6) <= EPSILON * Math.max(1, Math.abs(a6), Math.abs(b6)) &&
		Math.abs(a7 - b7) <= EPSILON * Math.max(1, Math.abs(a7), Math.abs(b7)) &&
		Math.abs(a8 - b8) <= EPSILON * Math.max(1, Math.abs(a8), Math.abs(b8))
	);
});
/** @line 741 */
(function W0(r, n) {
	var e = r[0],
		a = r[1],
		i = r[2],
		x = r[3],
		v = r[4],
		M = r[5],
		s = r[6],
		c = r[7],
		f = r[8],
		t = n[0],
		p = n[1],
		h = n[2],
		g = n[3],
		y = n[4],
		l = n[5],
		m = n[6],
		P = n[7],
		E = n[8];
	return (
		Math.abs(e - t) <= z * Math.max(1, Math.abs(e), Math.abs(t)) &&
		Math.abs(a - p) <= z * Math.max(1, Math.abs(a), Math.abs(p)) &&
		Math.abs(i - h) <= z * Math.max(1, Math.abs(i), Math.abs(h)) &&
		Math.abs(x - g) <= z * Math.max(1, Math.abs(x), Math.abs(g)) &&
		Math.abs(v - y) <= z * Math.max(1, Math.abs(v), Math.abs(y)) &&
		Math.abs(M - l) <= z * Math.max(1, Math.abs(M), Math.abs(l)) &&
		Math.abs(s - m) <= z * Math.max(1, Math.abs(s), Math.abs(m)) &&
		Math.abs(c - P) <= z * Math.max(1, Math.abs(c), Math.abs(P)) &&
		Math.abs(f - E) <= z * Math.max(1, Math.abs(f), Math.abs(E))
	);
});
/**
 * @package gl-matrix
 * @version 3.4.4
 * @source https://unpkg.com/gl-matrix@3.4.4/esm/mat4.js
 * @license MIT
 */
/** @line 13 */
(function create4() {
	var out = new ARRAY_TYPE(16);
	if (ARRAY_TYPE != Float32Array) {
		out[1] = 0;
		out[2] = 0;
		out[3] = 0;
		out[4] = 0;
		out[6] = 0;
		out[7] = 0;
		out[8] = 0;
		out[9] = 0;
		out[11] = 0;
		out[12] = 0;
		out[13] = 0;
		out[14] = 0;
	}
	out[0] = 1;
	out[5] = 1;
	out[10] = 1;
	out[15] = 1;
	return out;
});
/** @line 13 */
(function $0() {
	var r = new q(16);
	return (
		q != Float32Array &&
			((r[1] = 0),
			(r[2] = 0),
			(r[3] = 0),
			(r[4] = 0),
			(r[6] = 0),
			(r[7] = 0),
			(r[8] = 0),
			(r[9] = 0),
			(r[11] = 0),
			(r[12] = 0),
			(r[13] = 0),
			(r[14] = 0)),
		(r[0] = 1),
		(r[5] = 1),
		(r[10] = 1),
		(r[15] = 1),
		r
	);
});
/** @line 42 */
(function clone4(a) {
	var out = new ARRAY_TYPE(16);
	out[0] = a[0];
	out[1] = a[1];
	out[2] = a[2];
	out[3] = a[3];
	out[4] = a[4];
	out[5] = a[5];
	out[6] = a[6];
	out[7] = a[7];
	out[8] = a[8];
	out[9] = a[9];
	out[10] = a[10];
	out[11] = a[11];
	out[12] = a[12];
	out[13] = a[13];
	out[14] = a[14];
	out[15] = a[15];
	return out;
});
/** @line 42 */
(function o0(r) {
	var n = new q(16);
	return (
		(n[0] = r[0]),
		(n[1] = r[1]),
		(n[2] = r[2]),
		(n[3] = r[3]),
		(n[4] = r[4]),
		(n[5] = r[5]),
		(n[6] = r[6]),
		(n[7] = r[7]),
		(n[8] = r[8]),
		(n[9] = r[9]),
		(n[10] = r[10]),
		(n[11] = r[11]),
		(n[12] = r[12]),
		(n[13] = r[13]),
		(n[14] = r[14]),
		(n[15] = r[15]),
		n
	);
});
/** @line 70 */
(function copy4(out, a) {
	out[0] = a[0];
	out[1] = a[1];
	out[2] = a[2];
	out[3] = a[3];
	out[4] = a[4];
	out[5] = a[5];
	out[6] = a[6];
	out[7] = a[7];
	out[8] = a[8];
	out[9] = a[9];
	out[10] = a[10];
	out[11] = a[11];
	out[12] = a[12];
	out[13] = a[13];
	out[14] = a[14];
	out[15] = a[15];
	return out;
});
/** @line 70 */
(function u0(r, n) {
	return (
		(r[0] = n[0]),
		(r[1] = n[1]),
		(r[2] = n[2]),
		(r[3] = n[3]),
		(r[4] = n[4]),
		(r[5] = n[5]),
		(r[6] = n[6]),
		(r[7] = n[7]),
		(r[8] = n[8]),
		(r[9] = n[9]),
		(r[10] = n[10]),
		(r[11] = n[11]),
		(r[12] = n[12]),
		(r[13] = n[13]),
		(r[14] = n[14]),
		(r[15] = n[15]),
		r
	);
});
/** @line 111 */
(function fromValues4(
	m00,
	m01,
	m02,
	m03,
	m10,
	m11,
	m12,
	m13,
	m20,
	m21,
	m22,
	m23,
	m30,
	m31,
	m32,
	m33,
) {
	var out = new ARRAY_TYPE(16);
	out[0] = m00;
	out[1] = m01;
	out[2] = m02;
	out[3] = m03;
	out[4] = m10;
	out[5] = m11;
	out[6] = m12;
	out[7] = m13;
	out[8] = m20;
	out[9] = m21;
	out[10] = m22;
	out[11] = m23;
	out[12] = m30;
	out[13] = m31;
	out[14] = m32;
	out[15] = m33;
	return out;
});
/** @line 111 */
(function rn(r, n, e, a, i, x, v, M, s, c, f, t, p, h, g, y) {
	var l = new q(16);
	return (
		(l[0] = r),
		(l[1] = n),
		(l[2] = e),
		(l[3] = a),
		(l[4] = i),
		(l[5] = x),
		(l[6] = v),
		(l[7] = M),
		(l[8] = s),
		(l[9] = c),
		(l[10] = f),
		(l[11] = t),
		(l[12] = p),
		(l[13] = h),
		(l[14] = g),
		(l[15] = y),
		l
	);
});
/** @line 154 */
(function set4(
	out,
	m00,
	m01,
	m02,
	m03,
	m10,
	m11,
	m12,
	m13,
	m20,
	m21,
	m22,
	m23,
	m30,
	m31,
	m32,
	m33,
) {
	out[0] = m00;
	out[1] = m01;
	out[2] = m02;
	out[3] = m03;
	out[4] = m10;
	out[5] = m11;
	out[6] = m12;
	out[7] = m13;
	out[8] = m20;
	out[9] = m21;
	out[10] = m22;
	out[11] = m23;
	out[12] = m30;
	out[13] = m31;
	out[14] = m32;
	out[15] = m33;
	return out;
});
/** @line 154 */
(function nn(r, n, e, a, i, x, v, M, s, c, f, t, p, h, g, y, l) {
	return (
		(r[0] = n),
		(r[1] = e),
		(r[2] = a),
		(r[3] = i),
		(r[4] = x),
		(r[5] = v),
		(r[6] = M),
		(r[7] = s),
		(r[8] = c),
		(r[9] = f),
		(r[10] = t),
		(r[11] = p),
		(r[12] = h),
		(r[13] = g),
		(r[14] = y),
		(r[15] = l),
		r
	);
});
/** @line 180 */
(function identity4(out) {
	out[0] = 1;
	out[1] = 0;
	out[2] = 0;
	out[3] = 0;
	out[4] = 0;
	out[5] = 1;
	out[6] = 0;
	out[7] = 0;
	out[8] = 0;
	out[9] = 0;
	out[10] = 1;
	out[11] = 0;
	out[12] = 0;
	out[13] = 0;
	out[14] = 0;
	out[15] = 1;
	return out;
});
/** @line 180 */
(function Qr(r) {
	return (
		(r[0] = 1),
		(r[1] = 0),
		(r[2] = 0),
		(r[3] = 0),
		(r[4] = 0),
		(r[5] = 1),
		(r[6] = 0),
		(r[7] = 0),
		(r[8] = 0),
		(r[9] = 0),
		(r[10] = 1),
		(r[11] = 0),
		(r[12] = 0),
		(r[13] = 0),
		(r[14] = 0),
		(r[15] = 1),
		r
	);
});
/** @line 207 */
(function transpose3(out, a) {
	if (out === a) {
		var a01 = a[1],
			a02 = a[2],
			a03 = a[3];
		var a12 = a[6],
			a13 = a[7];
		var a23 = a[11];
		out[1] = a[4];
		out[2] = a[8];
		out[3] = a[12];
		out[4] = a01;
		out[6] = a[9];
		out[7] = a[13];
		out[8] = a02;
		out[9] = a12;
		out[11] = a[14];
		out[12] = a03;
		out[13] = a13;
		out[14] = a23;
	} else {
		out[0] = a[0];
		out[1] = a[4];
		out[2] = a[8];
		out[3] = a[12];
		out[4] = a[1];
		out[5] = a[5];
		out[6] = a[9];
		out[7] = a[13];
		out[8] = a[2];
		out[9] = a[6];
		out[10] = a[10];
		out[11] = a[14];
		out[12] = a[3];
		out[13] = a[7];
		out[14] = a[11];
		out[15] = a[15];
	}
	return out;
});
/** @line 207 */
(function en(r, n) {
	if (r === n) {
		var e = n[1],
			a = n[2],
			i = n[3],
			x = n[6],
			v = n[7],
			M = n[11];
		((r[1] = n[4]),
			(r[2] = n[8]),
			(r[3] = n[12]),
			(r[4] = e),
			(r[6] = n[9]),
			(r[7] = n[13]),
			(r[8] = a),
			(r[9] = x),
			(r[11] = n[14]),
			(r[12] = i),
			(r[13] = v),
			(r[14] = M));
	} else
		((r[0] = n[0]),
			(r[1] = n[4]),
			(r[2] = n[8]),
			(r[3] = n[12]),
			(r[4] = n[1]),
			(r[5] = n[5]),
			(r[6] = n[9]),
			(r[7] = n[13]),
			(r[8] = n[2]),
			(r[9] = n[6]),
			(r[10] = n[10]),
			(r[11] = n[14]),
			(r[12] = n[3]),
			(r[13] = n[7]),
			(r[14] = n[11]),
			(r[15] = n[15]));
	return r;
});
/** @line 256 */
(function invert4(out, a) {
	var a00 = a[0],
		a01 = a[1],
		a02 = a[2],
		a03 = a[3];
	var a10 = a[4],
		a11 = a[5],
		a12 = a[6],
		a13 = a[7];
	var a20 = a[8],
		a21 = a[9],
		a22 = a[10],
		a23 = a[11];
	var a30 = a[12],
		a31 = a[13],
		a32 = a[14],
		a33 = a[15];
	var b00 = a00 * a11 - a01 * a10;
	var b01 = a00 * a12 - a02 * a10;
	var b02 = a00 * a13 - a03 * a10;
	var b03 = a01 * a12 - a02 * a11;
	var b04 = a01 * a13 - a03 * a11;
	var b05 = a02 * a13 - a03 * a12;
	var b06 = a20 * a31 - a21 * a30;
	var b07 = a20 * a32 - a22 * a30;
	var b08 = a20 * a33 - a23 * a30;
	var b09 = a21 * a32 - a22 * a31;
	var b10 = a21 * a33 - a23 * a31;
	var b11 = a22 * a33 - a23 * a32;
	var det = b00 * b11 - b01 * b10 + b02 * b09 + b03 * b08 - b04 * b07 + b05 * b06;
	if (!det) {
		return null;
	}
	det = 1 / det;
	out[0] = (a11 * b11 - a12 * b10 + a13 * b09) * det;
	out[1] = (a02 * b10 - a01 * b11 - a03 * b09) * det;
	out[2] = (a31 * b05 - a32 * b04 + a33 * b03) * det;
	out[3] = (a22 * b04 - a21 * b05 - a23 * b03) * det;
	out[4] = (a12 * b08 - a10 * b11 - a13 * b07) * det;
	out[5] = (a00 * b11 - a02 * b08 + a03 * b07) * det;
	out[6] = (a32 * b02 - a30 * b05 - a33 * b01) * det;
	out[7] = (a20 * b05 - a22 * b02 + a23 * b01) * det;
	out[8] = (a10 * b10 - a11 * b08 + a13 * b06) * det;
	out[9] = (a01 * b08 - a00 * b10 - a03 * b06) * det;
	out[10] = (a30 * b04 - a31 * b02 + a33 * b00) * det;
	out[11] = (a21 * b02 - a20 * b04 - a23 * b00) * det;
	out[12] = (a11 * b07 - a10 * b09 - a12 * b06) * det;
	out[13] = (a00 * b09 - a01 * b07 + a02 * b06) * det;
	out[14] = (a31 * b01 - a30 * b03 - a32 * b00) * det;
	out[15] = (a20 * b03 - a21 * b01 + a22 * b00) * det;
	return out;
});
/** @line 256 */
(function an(r, n) {
	var e = n[0],
		a = n[1],
		i = n[2],
		x = n[3],
		v = n[4],
		M = n[5],
		s = n[6],
		c = n[7],
		f = n[8],
		t = n[9],
		p = n[10],
		h = n[11],
		g = n[12],
		y = n[13],
		l = n[14],
		m = n[15],
		P = e * M - a * v,
		E = e * s - i * v,
		A = e * c - x * v,
		d = a * s - i * M,
		R = a * c - x * M,
		O = i * c - x * s,
		S = f * y - t * g,
		I = f * l - p * g,
		w = f * m - h * g,
		T = t * l - p * y,
		N = t * m - h * y,
		L = p * m - h * l,
		Y = P * L - E * N + A * T + d * w - R * I + O * S;
	return Y
		? ((Y = 1 / Y),
			(r[0] = (M * L - s * N + c * T) * Y),
			(r[1] = (i * N - a * L - x * T) * Y),
			(r[2] = (y * O - l * R + m * d) * Y),
			(r[3] = (p * R - t * O - h * d) * Y),
			(r[4] = (s * w - v * L - c * I) * Y),
			(r[5] = (e * L - i * w + x * I) * Y),
			(r[6] = (l * A - g * O - m * E) * Y),
			(r[7] = (f * O - p * A + h * E) * Y),
			(r[8] = (v * N - M * w + c * S) * Y),
			(r[9] = (a * w - e * N - x * S) * Y),
			(r[10] = (g * R - y * A + m * P) * Y),
			(r[11] = (t * A - f * R - h * P) * Y),
			(r[12] = (M * I - v * T - s * S) * Y),
			(r[13] = (e * T - a * I + i * S) * Y),
			(r[14] = (y * E - g * d - l * P) * Y),
			(r[15] = (f * d - t * E + p * P) * Y),
			r)
		: null;
});
/** @line 318 */
(function adjoint3(out, a) {
	var a00 = a[0],
		a01 = a[1],
		a02 = a[2],
		a03 = a[3];
	var a10 = a[4],
		a11 = a[5],
		a12 = a[6],
		a13 = a[7];
	var a20 = a[8],
		a21 = a[9],
		a22 = a[10],
		a23 = a[11];
	var a30 = a[12],
		a31 = a[13],
		a32 = a[14],
		a33 = a[15];
	var b00 = a00 * a11 - a01 * a10;
	var b01 = a00 * a12 - a02 * a10;
	var b02 = a00 * a13 - a03 * a10;
	var b03 = a01 * a12 - a02 * a11;
	var b04 = a01 * a13 - a03 * a11;
	var b05 = a02 * a13 - a03 * a12;
	var b06 = a20 * a31 - a21 * a30;
	var b07 = a20 * a32 - a22 * a30;
	var b08 = a20 * a33 - a23 * a30;
	var b09 = a21 * a32 - a22 * a31;
	var b10 = a21 * a33 - a23 * a31;
	var b11 = a22 * a33 - a23 * a32;
	out[0] = a11 * b11 - a12 * b10 + a13 * b09;
	out[1] = a02 * b10 - a01 * b11 - a03 * b09;
	out[2] = a31 * b05 - a32 * b04 + a33 * b03;
	out[3] = a22 * b04 - a21 * b05 - a23 * b03;
	out[4] = a12 * b08 - a10 * b11 - a13 * b07;
	out[5] = a00 * b11 - a02 * b08 + a03 * b07;
	out[6] = a32 * b02 - a30 * b05 - a33 * b01;
	out[7] = a20 * b05 - a22 * b02 + a23 * b01;
	out[8] = a10 * b10 - a11 * b08 + a13 * b06;
	out[9] = a01 * b08 - a00 * b10 - a03 * b06;
	out[10] = a30 * b04 - a31 * b02 + a33 * b00;
	out[11] = a21 * b02 - a20 * b04 - a23 * b00;
	out[12] = a11 * b07 - a10 * b09 - a12 * b06;
	out[13] = a00 * b09 - a01 * b07 + a02 * b06;
	out[14] = a31 * b01 - a30 * b03 - a32 * b00;
	out[15] = a20 * b03 - a21 * b01 + a22 * b00;
	return out;
});
/** @line 318 */
(function xn(r, n) {
	var e = n[0],
		a = n[1],
		i = n[2],
		x = n[3],
		v = n[4],
		M = n[5],
		s = n[6],
		c = n[7],
		f = n[8],
		t = n[9],
		p = n[10],
		h = n[11],
		g = n[12],
		y = n[13],
		l = n[14],
		m = n[15],
		P = e * M - a * v,
		E = e * s - i * v,
		A = e * c - x * v,
		d = a * s - i * M,
		R = a * c - x * M,
		O = i * c - x * s,
		S = f * y - t * g,
		I = f * l - p * g,
		w = f * m - h * g,
		T = t * l - p * y,
		N = t * m - h * y,
		L = p * m - h * l;
	return (
		(r[0] = M * L - s * N + c * T),
		(r[1] = i * N - a * L - x * T),
		(r[2] = y * O - l * R + m * d),
		(r[3] = p * R - t * O - h * d),
		(r[4] = s * w - v * L - c * I),
		(r[5] = e * L - i * w + x * I),
		(r[6] = l * A - g * O - m * E),
		(r[7] = f * O - p * A + h * E),
		(r[8] = v * N - M * w + c * S),
		(r[9] = a * w - e * N - x * S),
		(r[10] = g * R - y * A + m * P),
		(r[11] = t * A - f * R - h * P),
		(r[12] = M * I - v * T - s * S),
		(r[13] = e * T - a * I + i * S),
		(r[14] = y * E - g * d - l * P),
		(r[15] = f * d - t * E + p * P),
		r
	);
});
/** @line 372 */
(function determinant4(a) {
	var a00 = a[0],
		a01 = a[1],
		a02 = a[2],
		a03 = a[3];
	var a10 = a[4],
		a11 = a[5],
		a12 = a[6],
		a13 = a[7];
	var a20 = a[8],
		a21 = a[9],
		a22 = a[10],
		a23 = a[11];
	var a30 = a[12],
		a31 = a[13],
		a32 = a[14],
		a33 = a[15];
	var b0 = a00 * a11 - a01 * a10;
	var b1 = a00 * a12 - a02 * a10;
	var b2 = a01 * a12 - a02 * a11;
	var b3 = a20 * a31 - a21 * a30;
	var b4 = a20 * a32 - a22 * a30;
	var b5 = a21 * a32 - a22 * a31;
	var b6 = a00 * b5 - a01 * b4 + a02 * b3;
	var b7 = a10 * b5 - a11 * b4 + a12 * b3;
	var b8 = a20 * b2 - a21 * b1 + a22 * b0;
	var b9 = a30 * b2 - a31 * b1 + a32 * b0;
	return a13 * b6 - a03 * b7 + a33 * b8 - a23 * b9;
});
/** @line 372 */
(function vn(r) {
	var n = r[0],
		e = r[1],
		a = r[2],
		i = r[3],
		x = r[4],
		v = r[5],
		M = r[6],
		s = r[7],
		c = r[8],
		f = r[9],
		t = r[10],
		p = r[11],
		h = r[12],
		g = r[13],
		y = r[14],
		l = r[15],
		m = n * v - e * x,
		P = n * M - a * x,
		E = e * M - a * v,
		A = c * g - f * h,
		d = c * y - t * h,
		R = f * y - t * g,
		O = n * R - e * d + a * A,
		S = x * R - v * d + M * A,
		I = c * E - f * P + t * m,
		w = h * E - g * P + y * m;
	return s * O - i * S + l * I - p * w;
});
/** @line 372 */
(function na(t) {
	var n = t[0],
		a = t[1],
		r = t[2],
		u = t[3],
		e = t[4],
		o = t[5],
		i = t[6],
		s = t[7],
		c = t[8],
		h = t[9],
		M = t[10],
		f = t[11],
		l = t[12],
		v = t[13],
		b = t[14],
		m = t[15],
		d = n * o - a * e,
		x = n * i - r * e,
		q = a * i - r * o,
		p = c * v - h * l,
		y = c * b - M * l,
		g = h * b - M * v;
	return (
		s * (n * g - a * y + r * p) -
		u * (e * g - o * y + i * p) +
		m * (c * q - h * x + M * d) -
		f * (l * q - v * x + b * d)
	);
});
/** @line 412 */
(function multiply4(out, a, b) {
	var a00 = a[0],
		a01 = a[1],
		a02 = a[2],
		a03 = a[3];
	var a10 = a[4],
		a11 = a[5],
		a12 = a[6],
		a13 = a[7];
	var a20 = a[8],
		a21 = a[9],
		a22 = a[10],
		a23 = a[11];
	var a30 = a[12],
		a31 = a[13],
		a32 = a[14],
		a33 = a[15];
	var b0 = b[0],
		b1 = b[1],
		b2 = b[2],
		b3 = b[3];
	out[0] = b0 * a00 + b1 * a10 + b2 * a20 + b3 * a30;
	out[1] = b0 * a01 + b1 * a11 + b2 * a21 + b3 * a31;
	out[2] = b0 * a02 + b1 * a12 + b2 * a22 + b3 * a32;
	out[3] = b0 * a03 + b1 * a13 + b2 * a23 + b3 * a33;
	b0 = b[4];
	b1 = b[5];
	b2 = b[6];
	b3 = b[7];
	out[4] = b0 * a00 + b1 * a10 + b2 * a20 + b3 * a30;
	out[5] = b0 * a01 + b1 * a11 + b2 * a21 + b3 * a31;
	out[6] = b0 * a02 + b1 * a12 + b2 * a22 + b3 * a32;
	out[7] = b0 * a03 + b1 * a13 + b2 * a23 + b3 * a33;
	b0 = b[8];
	b1 = b[9];
	b2 = b[10];
	b3 = b[11];
	out[8] = b0 * a00 + b1 * a10 + b2 * a20 + b3 * a30;
	out[9] = b0 * a01 + b1 * a11 + b2 * a21 + b3 * a31;
	out[10] = b0 * a02 + b1 * a12 + b2 * a22 + b3 * a32;
	out[11] = b0 * a03 + b1 * a13 + b2 * a23 + b3 * a33;
	b0 = b[12];
	b1 = b[13];
	b2 = b[14];
	b3 = b[15];
	out[12] = b0 * a00 + b1 * a10 + b2 * a20 + b3 * a30;
	out[13] = b0 * a01 + b1 * a11 + b2 * a21 + b3 * a31;
	out[14] = b0 * a02 + b1 * a12 + b2 * a22 + b3 * a32;
	out[15] = b0 * a03 + b1 * a13 + b2 * a23 + b3 * a33;
	return out;
});
/** @line 412 */
(function _r(r, n, e) {
	var a = n[0],
		i = n[1],
		x = n[2],
		v = n[3],
		M = n[4],
		s = n[5],
		c = n[6],
		f = n[7],
		t = n[8],
		p = n[9],
		h = n[10],
		g = n[11],
		y = n[12],
		l = n[13],
		m = n[14],
		P = n[15],
		E = e[0],
		A = e[1],
		d = e[2],
		R = e[3];
	return (
		(r[0] = E * a + A * M + d * t + R * y),
		(r[1] = E * i + A * s + d * p + R * l),
		(r[2] = E * x + A * c + d * h + R * m),
		(r[3] = E * v + A * f + d * g + R * P),
		(E = e[4]),
		(A = e[5]),
		(d = e[6]),
		(R = e[7]),
		(r[4] = E * a + A * M + d * t + R * y),
		(r[5] = E * i + A * s + d * p + R * l),
		(r[6] = E * x + A * c + d * h + R * m),
		(r[7] = E * v + A * f + d * g + R * P),
		(E = e[8]),
		(A = e[9]),
		(d = e[10]),
		(R = e[11]),
		(r[8] = E * a + A * M + d * t + R * y),
		(r[9] = E * i + A * s + d * p + R * l),
		(r[10] = E * x + A * c + d * h + R * m),
		(r[11] = E * v + A * f + d * g + R * P),
		(E = e[12]),
		(A = e[13]),
		(d = e[14]),
		(R = e[15]),
		(r[12] = E * a + A * M + d * t + R * y),
		(r[13] = E * i + A * s + d * p + R * l),
		(r[14] = E * x + A * c + d * h + R * m),
		(r[15] = E * v + A * f + d * g + R * P),
		r
	);
});
/** @line 474 */
(function translate3(out, a, v) {
	var x = v[0],
		y = v[1],
		z = v[2];
	var a00, a01, a02, a03;
	var a10, a11, a12, a13;
	var a20, a21, a22, a23;
	if (a === out) {
		out[12] = a[0] * x + a[4] * y + a[8] * z + a[12];
		out[13] = a[1] * x + a[5] * y + a[9] * z + a[13];
		out[14] = a[2] * x + a[6] * y + a[10] * z + a[14];
		out[15] = a[3] * x + a[7] * y + a[11] * z + a[15];
	} else {
		a00 = a[0];
		a01 = a[1];
		a02 = a[2];
		a03 = a[3];
		a10 = a[4];
		a11 = a[5];
		a12 = a[6];
		a13 = a[7];
		a20 = a[8];
		a21 = a[9];
		a22 = a[10];
		a23 = a[11];
		out[0] = a00;
		out[1] = a01;
		out[2] = a02;
		out[3] = a03;
		out[4] = a10;
		out[5] = a11;
		out[6] = a12;
		out[7] = a13;
		out[8] = a20;
		out[9] = a21;
		out[10] = a22;
		out[11] = a23;
		out[12] = a00 * x + a10 * y + a20 * z + a[12];
		out[13] = a01 * x + a11 * y + a21 * z + a[13];
		out[14] = a02 * x + a12 * y + a22 * z + a[14];
		out[15] = a03 * x + a13 * y + a23 * z + a[15];
	}
	return out;
});
/** @line 474 */
(function Mn(r, n, e) {
	var a = e[0],
		i = e[1],
		x = e[2],
		v,
		M,
		s,
		c,
		f,
		t,
		p,
		h,
		g,
		y,
		l,
		m;
	return (
		n === r
			? ((r[12] = n[0] * a + n[4] * i + n[8] * x + n[12]),
				(r[13] = n[1] * a + n[5] * i + n[9] * x + n[13]),
				(r[14] = n[2] * a + n[6] * i + n[10] * x + n[14]),
				(r[15] = n[3] * a + n[7] * i + n[11] * x + n[15]))
			: ((v = n[0]),
				(M = n[1]),
				(s = n[2]),
				(c = n[3]),
				(f = n[4]),
				(t = n[5]),
				(p = n[6]),
				(h = n[7]),
				(g = n[8]),
				(y = n[9]),
				(l = n[10]),
				(m = n[11]),
				(r[0] = v),
				(r[1] = M),
				(r[2] = s),
				(r[3] = c),
				(r[4] = f),
				(r[5] = t),
				(r[6] = p),
				(r[7] = h),
				(r[8] = g),
				(r[9] = y),
				(r[10] = l),
				(r[11] = m),
				(r[12] = v * a + f * i + g * x + n[12]),
				(r[13] = M * a + t * i + y * x + n[13]),
				(r[14] = s * a + p * i + l * x + n[14]),
				(r[15] = c * a + h * i + m * x + n[15])),
		r
	);
});
/** @line 474 */
(function nu(t, n, a) {
	var r,
		u,
		e,
		o,
		i,
		s,
		c,
		h,
		M,
		f,
		l,
		v,
		b = a[0],
		m = a[1],
		d = a[2];
	return (
		n === t
			? ((t[12] = n[0] * b + n[4] * m + n[8] * d + n[12]),
				(t[13] = n[1] * b + n[5] * m + n[9] * d + n[13]),
				(t[14] = n[2] * b + n[6] * m + n[10] * d + n[14]),
				(t[15] = n[3] * b + n[7] * m + n[11] * d + n[15]))
			: ((r = n[0]),
				(u = n[1]),
				(e = n[2]),
				(o = n[3]),
				(i = n[4]),
				(s = n[5]),
				(c = n[6]),
				(h = n[7]),
				(M = n[8]),
				(f = n[9]),
				(l = n[10]),
				(v = n[11]),
				(t[0] = r),
				(t[1] = u),
				(t[2] = e),
				(t[3] = o),
				(t[4] = i),
				(t[5] = s),
				(t[6] = c),
				(t[7] = h),
				(t[8] = M),
				(t[9] = f),
				(t[10] = l),
				(t[11] = v),
				(t[12] = r * b + i * m + M * d + n[12]),
				(t[13] = u * b + s * m + f * d + n[13]),
				(t[14] = e * b + c * m + l * d + n[14]),
				(t[15] = o * b + h * m + v * d + n[15])),
		t
	);
});
/** @line 527 */
(function scale4(out, a, v) {
	var x = v[0],
		y = v[1],
		z = v[2];
	out[0] = a[0] * x;
	out[1] = a[1] * x;
	out[2] = a[2] * x;
	out[3] = a[3] * x;
	out[4] = a[4] * y;
	out[5] = a[5] * y;
	out[6] = a[6] * y;
	out[7] = a[7] * y;
	out[8] = a[8] * z;
	out[9] = a[9] * z;
	out[10] = a[10] * z;
	out[11] = a[11] * z;
	out[12] = a[12];
	out[13] = a[13];
	out[14] = a[14];
	out[15] = a[15];
	return out;
});
/** @line 527 */
(function sn(r, n, e) {
	var a = e[0],
		i = e[1],
		x = e[2];
	return (
		(r[0] = n[0] * a),
		(r[1] = n[1] * a),
		(r[2] = n[2] * a),
		(r[3] = n[3] * a),
		(r[4] = n[4] * i),
		(r[5] = n[5] * i),
		(r[6] = n[6] * i),
		(r[7] = n[7] * i),
		(r[8] = n[8] * x),
		(r[9] = n[9] * x),
		(r[10] = n[10] * x),
		(r[11] = n[11] * x),
		(r[12] = n[12]),
		(r[13] = n[13]),
		(r[14] = n[14]),
		(r[15] = n[15]),
		r
	);
});
/** @line 559 */
(function rotate4(out, a, rad, axis) {
	var x = axis[0],
		y = axis[1],
		z = axis[2];
	var len6 = Math.sqrt(x * x + y * y + z * z);
	var s, c, t;
	var a00, a01, a02, a03;
	var a10, a11, a12, a13;
	var a20, a21, a22, a23;
	var b00, b01, b02;
	var b10, b11, b12;
	var b20, b21, b22;
	if (len6 < EPSILON) {
		return null;
	}
	len6 = 1 / len6;
	x *= len6;
	y *= len6;
	z *= len6;
	s = Math.sin(rad);
	c = Math.cos(rad);
	t = 1 - c;
	a00 = a[0];
	a01 = a[1];
	a02 = a[2];
	a03 = a[3];
	a10 = a[4];
	a11 = a[5];
	a12 = a[6];
	a13 = a[7];
	a20 = a[8];
	a21 = a[9];
	a22 = a[10];
	a23 = a[11];
	b00 = x * x * t + c;
	b01 = y * x * t + z * s;
	b02 = z * x * t - y * s;
	b10 = x * y * t - z * s;
	b11 = y * y * t + c;
	b12 = z * y * t + x * s;
	b20 = x * z * t + y * s;
	b21 = y * z * t - x * s;
	b22 = z * z * t + c;
	out[0] = a00 * b00 + a10 * b01 + a20 * b02;
	out[1] = a01 * b00 + a11 * b01 + a21 * b02;
	out[2] = a02 * b00 + a12 * b01 + a22 * b02;
	out[3] = a03 * b00 + a13 * b01 + a23 * b02;
	out[4] = a00 * b10 + a10 * b11 + a20 * b12;
	out[5] = a01 * b10 + a11 * b11 + a21 * b12;
	out[6] = a02 * b10 + a12 * b11 + a22 * b12;
	out[7] = a03 * b10 + a13 * b11 + a23 * b12;
	out[8] = a00 * b20 + a10 * b21 + a20 * b22;
	out[9] = a01 * b20 + a11 * b21 + a21 * b22;
	out[10] = a02 * b20 + a12 * b21 + a22 * b22;
	out[11] = a03 * b20 + a13 * b21 + a23 * b22;
	if (a !== out) {
		out[12] = a[12];
		out[13] = a[13];
		out[14] = a[14];
		out[15] = a[15];
	}
	return out;
});
/** @line 559 */
(function cn(r, n, e, a) {
	var i = a[0],
		x = a[1],
		v = a[2],
		M = Math.sqrt(i * i + x * x + v * v),
		s,
		c,
		f,
		t,
		p,
		h,
		g,
		y,
		l,
		m,
		P,
		E,
		A,
		d,
		R,
		O,
		S,
		I,
		w,
		T,
		N,
		L,
		Y,
		Z;
	return M < z
		? null
		: ((M = 1 / M),
			(i *= M),
			(x *= M),
			(v *= M),
			(s = Math.sin(e)),
			(c = Math.cos(e)),
			(f = 1 - c),
			(t = n[0]),
			(p = n[1]),
			(h = n[2]),
			(g = n[3]),
			(y = n[4]),
			(l = n[5]),
			(m = n[6]),
			(P = n[7]),
			(E = n[8]),
			(A = n[9]),
			(d = n[10]),
			(R = n[11]),
			(O = i * i * f + c),
			(S = x * i * f + v * s),
			(I = v * i * f - x * s),
			(w = i * x * f - v * s),
			(T = x * x * f + c),
			(N = v * x * f + i * s),
			(L = i * v * f + x * s),
			(Y = x * v * f - i * s),
			(Z = v * v * f + c),
			(r[0] = t * O + y * S + E * I),
			(r[1] = p * O + l * S + A * I),
			(r[2] = h * O + m * S + d * I),
			(r[3] = g * O + P * S + R * I),
			(r[4] = t * w + y * T + E * N),
			(r[5] = p * w + l * T + A * N),
			(r[6] = h * w + m * T + d * N),
			(r[7] = g * w + P * T + R * N),
			(r[8] = t * L + y * Y + E * Z),
			(r[9] = p * L + l * Y + A * Z),
			(r[10] = h * L + m * Y + d * Z),
			(r[11] = g * L + P * Y + R * Z),
			n !== r && ((r[12] = n[12]), (r[13] = n[13]), (r[14] = n[14]), (r[15] = n[15])),
			r);
});
/** @line 559 */
(function no(t, n, a, r) {
	var u,
		e,
		o,
		i,
		s,
		c,
		h,
		M,
		f,
		v,
		b,
		m,
		d,
		x,
		q,
		p,
		y,
		g,
		A,
		w,
		R,
		E,
		P,
		z,
		D = r[0],
		S = r[1],
		T = r[2],
		I = Math.sqrt(D * D + S * S + T * T);
	return I < l
		? null
		: ((D *= I = 1 / I),
			(S *= I),
			(T *= I),
			(u = Math.sin(a)),
			(o = 1 - (e = Math.cos(a))),
			(i = n[0]),
			(s = n[1]),
			(c = n[2]),
			(h = n[3]),
			(M = n[4]),
			(f = n[5]),
			(v = n[6]),
			(b = n[7]),
			(m = n[8]),
			(d = n[9]),
			(x = n[10]),
			(q = n[11]),
			(p = D * D * o + e),
			(y = S * D * o + T * u),
			(g = T * D * o - S * u),
			(A = D * S * o - T * u),
			(w = S * S * o + e),
			(R = T * S * o + D * u),
			(E = D * T * o + S * u),
			(P = S * T * o - D * u),
			(z = T * T * o + e),
			(t[0] = i * p + M * y + m * g),
			(t[1] = s * p + f * y + d * g),
			(t[2] = c * p + v * y + x * g),
			(t[3] = h * p + b * y + q * g),
			(t[4] = i * A + M * w + m * R),
			(t[5] = s * A + f * w + d * R),
			(t[6] = c * A + v * w + x * R),
			(t[7] = h * A + b * w + q * R),
			(t[8] = i * E + M * P + m * z),
			(t[9] = s * E + f * P + d * z),
			(t[10] = c * E + v * P + x * z),
			(t[11] = h * E + b * P + q * z),
			n !== t && ((t[12] = n[12]), (t[13] = n[13]), (t[14] = n[14]), (t[15] = n[15])),
			t);
});
/** @line 636 */
(function rotateX(out, a, rad) {
	var s = Math.sin(rad);
	var c = Math.cos(rad);
	var a10 = a[4];
	var a11 = a[5];
	var a12 = a[6];
	var a13 = a[7];
	var a20 = a[8];
	var a21 = a[9];
	var a22 = a[10];
	var a23 = a[11];
	if (a !== out) {
		out[0] = a[0];
		out[1] = a[1];
		out[2] = a[2];
		out[3] = a[3];
		out[12] = a[12];
		out[13] = a[13];
		out[14] = a[14];
		out[15] = a[15];
	}
	out[4] = a10 * c + a20 * s;
	out[5] = a11 * c + a21 * s;
	out[6] = a12 * c + a22 * s;
	out[7] = a13 * c + a23 * s;
	out[8] = a20 * c - a10 * s;
	out[9] = a21 * c - a11 * s;
	out[10] = a22 * c - a12 * s;
	out[11] = a23 * c - a13 * s;
	return out;
});
/** @line 636 */
(function fn(r, n, e) {
	var a = Math.sin(e),
		i = Math.cos(e),
		x = n[4],
		v = n[5],
		M = n[6],
		s = n[7],
		c = n[8],
		f = n[9],
		t = n[10],
		p = n[11];
	return (
		n !== r &&
			((r[0] = n[0]),
			(r[1] = n[1]),
			(r[2] = n[2]),
			(r[3] = n[3]),
			(r[12] = n[12]),
			(r[13] = n[13]),
			(r[14] = n[14]),
			(r[15] = n[15])),
		(r[4] = x * i + c * a),
		(r[5] = v * i + f * a),
		(r[6] = M * i + t * a),
		(r[7] = s * i + p * a),
		(r[8] = c * i - x * a),
		(r[9] = f * i - v * a),
		(r[10] = t * i - M * a),
		(r[11] = p * i - s * a),
		r
	);
});
/** @line 679 */
(function rotateY(out, a, rad) {
	var s = Math.sin(rad);
	var c = Math.cos(rad);
	var a00 = a[0];
	var a01 = a[1];
	var a02 = a[2];
	var a03 = a[3];
	var a20 = a[8];
	var a21 = a[9];
	var a22 = a[10];
	var a23 = a[11];
	if (a !== out) {
		out[4] = a[4];
		out[5] = a[5];
		out[6] = a[6];
		out[7] = a[7];
		out[12] = a[12];
		out[13] = a[13];
		out[14] = a[14];
		out[15] = a[15];
	}
	out[0] = a00 * c - a20 * s;
	out[1] = a01 * c - a21 * s;
	out[2] = a02 * c - a22 * s;
	out[3] = a03 * c - a23 * s;
	out[8] = a00 * s + a20 * c;
	out[9] = a01 * s + a21 * c;
	out[10] = a02 * s + a22 * c;
	out[11] = a03 * s + a23 * c;
	return out;
});
/** @line 679 */
(function tn(r, n, e) {
	var a = Math.sin(e),
		i = Math.cos(e),
		x = n[0],
		v = n[1],
		M = n[2],
		s = n[3],
		c = n[8],
		f = n[9],
		t = n[10],
		p = n[11];
	return (
		n !== r &&
			((r[4] = n[4]),
			(r[5] = n[5]),
			(r[6] = n[6]),
			(r[7] = n[7]),
			(r[12] = n[12]),
			(r[13] = n[13]),
			(r[14] = n[14]),
			(r[15] = n[15])),
		(r[0] = x * i - c * a),
		(r[1] = v * i - f * a),
		(r[2] = M * i - t * a),
		(r[3] = s * i - p * a),
		(r[8] = x * a + c * i),
		(r[9] = v * a + f * i),
		(r[10] = M * a + t * i),
		(r[11] = s * a + p * i),
		r
	);
});
/** @line 722 */
(function rotateZ(out, a, rad) {
	var s = Math.sin(rad);
	var c = Math.cos(rad);
	var a00 = a[0];
	var a01 = a[1];
	var a02 = a[2];
	var a03 = a[3];
	var a10 = a[4];
	var a11 = a[5];
	var a12 = a[6];
	var a13 = a[7];
	if (a !== out) {
		out[8] = a[8];
		out[9] = a[9];
		out[10] = a[10];
		out[11] = a[11];
		out[12] = a[12];
		out[13] = a[13];
		out[14] = a[14];
		out[15] = a[15];
	}
	out[0] = a00 * c + a10 * s;
	out[1] = a01 * c + a11 * s;
	out[2] = a02 * c + a12 * s;
	out[3] = a03 * c + a13 * s;
	out[4] = a10 * c - a00 * s;
	out[5] = a11 * c - a01 * s;
	out[6] = a12 * c - a02 * s;
	out[7] = a13 * c - a03 * s;
	return out;
});
/** @line 722 */
(function pn(r, n, e) {
	var a = Math.sin(e),
		i = Math.cos(e),
		x = n[0],
		v = n[1],
		M = n[2],
		s = n[3],
		c = n[4],
		f = n[5],
		t = n[6],
		p = n[7];
	return (
		n !== r &&
			((r[8] = n[8]),
			(r[9] = n[9]),
			(r[10] = n[10]),
			(r[11] = n[11]),
			(r[12] = n[12]),
			(r[13] = n[13]),
			(r[14] = n[14]),
			(r[15] = n[15])),
		(r[0] = x * i + c * a),
		(r[1] = v * i + f * a),
		(r[2] = M * i + t * a),
		(r[3] = s * i + p * a),
		(r[4] = c * i - x * a),
		(r[5] = f * i - v * a),
		(r[6] = t * i - M * a),
		(r[7] = p * i - s * a),
		r
	);
});
/** @line 768 */
(function fromTranslation3(out, v) {
	out[0] = 1;
	out[1] = 0;
	out[2] = 0;
	out[3] = 0;
	out[4] = 0;
	out[5] = 1;
	out[6] = 0;
	out[7] = 0;
	out[8] = 0;
	out[9] = 0;
	out[10] = 1;
	out[11] = 0;
	out[12] = v[0];
	out[13] = v[1];
	out[14] = v[2];
	out[15] = 1;
	return out;
});
/** @line 768 */
(function hn(r, n) {
	return (
		(r[0] = 1),
		(r[1] = 0),
		(r[2] = 0),
		(r[3] = 0),
		(r[4] = 0),
		(r[5] = 1),
		(r[6] = 0),
		(r[7] = 0),
		(r[8] = 0),
		(r[9] = 0),
		(r[10] = 1),
		(r[11] = 0),
		(r[12] = n[0]),
		(r[13] = n[1]),
		(r[14] = n[2]),
		(r[15] = 1),
		r
	);
});
/** @line 799 */
(function fromScaling4(out, v) {
	out[0] = v[0];
	out[1] = 0;
	out[2] = 0;
	out[3] = 0;
	out[4] = 0;
	out[5] = v[1];
	out[6] = 0;
	out[7] = 0;
	out[8] = 0;
	out[9] = 0;
	out[10] = v[2];
	out[11] = 0;
	out[12] = 0;
	out[13] = 0;
	out[14] = 0;
	out[15] = 1;
	return out;
});
/** @line 799 */
(function ln(r, n) {
	return (
		(r[0] = n[0]),
		(r[1] = 0),
		(r[2] = 0),
		(r[3] = 0),
		(r[4] = 0),
		(r[5] = n[1]),
		(r[6] = 0),
		(r[7] = 0),
		(r[8] = 0),
		(r[9] = 0),
		(r[10] = n[2]),
		(r[11] = 0),
		(r[12] = 0),
		(r[13] = 0),
		(r[14] = 0),
		(r[15] = 1),
		r
	);
});
/** @line 831 */
(function fromRotation4(out, rad, axis) {
	var x = axis[0],
		y = axis[1],
		z = axis[2];
	var len6 = Math.sqrt(x * x + y * y + z * z);
	var s, c, t;
	if (len6 < EPSILON) {
		return null;
	}
	len6 = 1 / len6;
	x *= len6;
	y *= len6;
	z *= len6;
	s = Math.sin(rad);
	c = Math.cos(rad);
	t = 1 - c;
	out[0] = x * x * t + c;
	out[1] = y * x * t + z * s;
	out[2] = z * x * t - y * s;
	out[3] = 0;
	out[4] = x * y * t - z * s;
	out[5] = y * y * t + c;
	out[6] = z * y * t + x * s;
	out[7] = 0;
	out[8] = x * z * t + y * s;
	out[9] = y * z * t - x * s;
	out[10] = z * z * t + c;
	out[11] = 0;
	out[12] = 0;
	out[13] = 0;
	out[14] = 0;
	out[15] = 1;
	return out;
});
/** @line 831 */
(function gn(r, n, e) {
	var a = e[0],
		i = e[1],
		x = e[2],
		v = Math.sqrt(a * a + i * i + x * x),
		M,
		s,
		c;
	return v < z
		? null
		: ((v = 1 / v),
			(a *= v),
			(i *= v),
			(x *= v),
			(M = Math.sin(n)),
			(s = Math.cos(n)),
			(c = 1 - s),
			(r[0] = a * a * c + s),
			(r[1] = i * a * c + x * M),
			(r[2] = x * a * c - i * M),
			(r[3] = 0),
			(r[4] = a * i * c - x * M),
			(r[5] = i * i * c + s),
			(r[6] = x * i * c + a * M),
			(r[7] = 0),
			(r[8] = a * x * c + i * M),
			(r[9] = i * x * c - a * M),
			(r[10] = x * x * c + s),
			(r[11] = 0),
			(r[12] = 0),
			(r[13] = 0),
			(r[14] = 0),
			(r[15] = 1),
			r);
});
/** @line 831 */
(function nf(t, n, a) {
	var r,
		u,
		e,
		o = a[0],
		i = a[1],
		s = a[2],
		c = Math.sqrt(o * o + i * i + s * s);
	return c < l
		? null
		: ((o *= c = 1 / c),
			(i *= c),
			(s *= c),
			(r = Math.sin(n)),
			(e = 1 - (u = Math.cos(n))),
			(t[0] = o * o * e + u),
			(t[1] = i * o * e + s * r),
			(t[2] = s * o * e - i * r),
			(t[3] = 0),
			(t[4] = o * i * e - s * r),
			(t[5] = i * i * e + u),
			(t[6] = s * i * e + o * r),
			(t[7] = 0),
			(t[8] = o * s * e + i * r),
			(t[9] = i * s * e - o * r),
			(t[10] = s * s * e + u),
			(t[11] = 0),
			(t[12] = 0),
			(t[13] = 0),
			(t[14] = 0),
			(t[15] = 1),
			t);
});
/** @line 879 */
(function fromXRotation(out, rad) {
	var s = Math.sin(rad);
	var c = Math.cos(rad);
	out[0] = 1;
	out[1] = 0;
	out[2] = 0;
	out[3] = 0;
	out[4] = 0;
	out[5] = c;
	out[6] = s;
	out[7] = 0;
	out[8] = 0;
	out[9] = -s;
	out[10] = c;
	out[11] = 0;
	out[12] = 0;
	out[13] = 0;
	out[14] = 0;
	out[15] = 1;
	return out;
});
/** @line 879 */
(function yn(r, n) {
	var e = Math.sin(n),
		a = Math.cos(n);
	return (
		(r[0] = 1),
		(r[1] = 0),
		(r[2] = 0),
		(r[3] = 0),
		(r[4] = 0),
		(r[5] = a),
		(r[6] = e),
		(r[7] = 0),
		(r[8] = 0),
		(r[9] = -e),
		(r[10] = a),
		(r[11] = 0),
		(r[12] = 0),
		(r[13] = 0),
		(r[14] = 0),
		(r[15] = 1),
		r
	);
});
/** @line 914 */
(function fromYRotation(out, rad) {
	var s = Math.sin(rad);
	var c = Math.cos(rad);
	out[0] = c;
	out[1] = 0;
	out[2] = -s;
	out[3] = 0;
	out[4] = 0;
	out[5] = 1;
	out[6] = 0;
	out[7] = 0;
	out[8] = s;
	out[9] = 0;
	out[10] = c;
	out[11] = 0;
	out[12] = 0;
	out[13] = 0;
	out[14] = 0;
	out[15] = 1;
	return out;
});
/** @line 914 */
(function mn(r, n) {
	var e = Math.sin(n),
		a = Math.cos(n);
	return (
		(r[0] = a),
		(r[1] = 0),
		(r[2] = -e),
		(r[3] = 0),
		(r[4] = 0),
		(r[5] = 1),
		(r[6] = 0),
		(r[7] = 0),
		(r[8] = e),
		(r[9] = 0),
		(r[10] = a),
		(r[11] = 0),
		(r[12] = 0),
		(r[13] = 0),
		(r[14] = 0),
		(r[15] = 1),
		r
	);
});
/** @line 949 */
(function fromZRotation(out, rad) {
	var s = Math.sin(rad);
	var c = Math.cos(rad);
	out[0] = c;
	out[1] = s;
	out[2] = 0;
	out[3] = 0;
	out[4] = -s;
	out[5] = c;
	out[6] = 0;
	out[7] = 0;
	out[8] = 0;
	out[9] = 0;
	out[10] = 1;
	out[11] = 0;
	out[12] = 0;
	out[13] = 0;
	out[14] = 0;
	out[15] = 1;
	return out;
});
/** @line 949 */
(function zn(r, n) {
	var e = Math.sin(n),
		a = Math.cos(n);
	return (
		(r[0] = a),
		(r[1] = e),
		(r[2] = 0),
		(r[3] = 0),
		(r[4] = -e),
		(r[5] = a),
		(r[6] = 0),
		(r[7] = 0),
		(r[8] = 0),
		(r[9] = 0),
		(r[10] = 1),
		(r[11] = 0),
		(r[12] = 0),
		(r[13] = 0),
		(r[14] = 0),
		(r[15] = 1),
		r
	);
});
/** @line 988 */
(function fromRotationTranslation(out, q, v) {
	var x = q[0],
		y = q[1],
		z = q[2],
		w = q[3];
	var x2 = x + x;
	var y2 = y + y;
	var z2 = z + z;
	var xx = x * x2;
	var xy = x * y2;
	var xz = x * z2;
	var yy = y * y2;
	var yz = y * z2;
	var zz = z * z2;
	var wx = w * x2;
	var wy = w * y2;
	var wz = w * z2;
	out[0] = 1 - (yy + zz);
	out[1] = xy + wz;
	out[2] = xz - wy;
	out[3] = 0;
	out[4] = xy - wz;
	out[5] = 1 - (xx + zz);
	out[6] = yz + wx;
	out[7] = 0;
	out[8] = xz + wy;
	out[9] = yz - wx;
	out[10] = 1 - (xx + yy);
	out[11] = 0;
	out[12] = v[0];
	out[13] = v[1];
	out[14] = v[2];
	out[15] = 1;
	return out;
});
/** @line 988 */
(function Xr(r, n, e) {
	var a = n[0],
		i = n[1],
		x = n[2],
		v = n[3],
		M = a + a,
		s = i + i,
		c = x + x,
		f = a * M,
		t = a * s,
		p = a * c,
		h = i * s,
		g = i * c,
		y = x * c,
		l = v * M,
		m = v * s,
		P = v * c;
	return (
		(r[0] = 1 - (h + y)),
		(r[1] = t + P),
		(r[2] = p - m),
		(r[3] = 0),
		(r[4] = t - P),
		(r[5] = 1 - (f + y)),
		(r[6] = g + l),
		(r[7] = 0),
		(r[8] = p + m),
		(r[9] = g - l),
		(r[10] = 1 - (f + h)),
		(r[11] = 0),
		(r[12] = e[0]),
		(r[13] = e[1]),
		(r[14] = e[2]),
		(r[15] = 1),
		r
	);
});
/** @line 1032 */
(function fromQuat2(out, a) {
	var translation = new ARRAY_TYPE(3);
	var bx = -a[0],
		by = -a[1],
		bz = -a[2],
		bw = a[3],
		ax = a[4],
		ay = a[5],
		az = a[6],
		aw = a[7];
	var magnitude = bx * bx + by * by + bz * bz + bw * bw;
	if (magnitude > 0) {
		translation[0] = ((ax * bw + aw * bx + ay * bz - az * by) * 2) / magnitude;
		translation[1] = ((ay * bw + aw * by + az * bx - ax * bz) * 2) / magnitude;
		translation[2] = ((az * bw + aw * bz + ax * by - ay * bx) * 2) / magnitude;
	} else {
		translation[0] = (ax * bw + aw * bx + ay * bz - az * by) * 2;
		translation[1] = (ay * bw + aw * by + az * bx - ax * bz) * 2;
		translation[2] = (az * bw + aw * bz + ax * by - ay * bx) * 2;
	}
	fromRotationTranslation(out, a, translation);
	return out;
});
/** @line 1032 */
(function An(r, n) {
	var e = new q(3),
		a = -n[0],
		i = -n[1],
		x = -n[2],
		v = n[3],
		M = n[4],
		s = n[5],
		c = n[6],
		f = n[7],
		t = a * a + i * i + x * x + v * v;
	return (
		t > 0
			? ((e[0] = ((M * v + f * a + s * x - c * i) * 2) / t),
				(e[1] = ((s * v + f * i + c * a - M * x) * 2) / t),
				(e[2] = ((c * v + f * x + M * i - s * a) * 2) / t))
			: ((e[0] = (M * v + f * a + s * x - c * i) * 2),
				(e[1] = (s * v + f * i + c * a - M * x) * 2),
				(e[2] = (c * v + f * x + M * i - s * a) * 2)),
		Xr(r, n, e),
		r
	);
});
/** @line 1066 */
(function getTranslation(out, mat) {
	out[0] = mat[12];
	out[1] = mat[13];
	out[2] = mat[14];
	return out;
});
/** @line 1066 */
(function cr(r, n) {
	return ((r[0] = n[12]), (r[1] = n[13]), (r[2] = n[14]), r);
});
/** @line 1083 */
(function getScaling(out, mat) {
	var m11 = mat[0];
	var m12 = mat[1];
	var m13 = mat[2];
	var m21 = mat[4];
	var m22 = mat[5];
	var m23 = mat[6];
	var m31 = mat[8];
	var m32 = mat[9];
	var m33 = mat[10];
	out[0] = Math.sqrt(m11 * m11 + m12 * m12 + m13 * m13);
	out[1] = Math.sqrt(m21 * m21 + m22 * m22 + m23 * m23);
	out[2] = Math.sqrt(m31 * m31 + m32 * m32 + m33 * m33);
	return out;
});
/** @line 1083 */
(function Br(r, n) {
	var e = n[0],
		a = n[1],
		i = n[2],
		x = n[4],
		v = n[5],
		M = n[6],
		s = n[8],
		c = n[9],
		f = n[10];
	return (
		(r[0] = Math.sqrt(e * e + a * a + i * i)),
		(r[1] = Math.sqrt(x * x + v * v + M * M)),
		(r[2] = Math.sqrt(s * s + c * c + f * f)),
		r
	);
});
/** @line 1108 */
(function getRotation(out, mat) {
	var scaling = new ARRAY_TYPE(3);
	getScaling(scaling, mat);
	var is1 = 1 / scaling[0];
	var is2 = 1 / scaling[1];
	var is3 = 1 / scaling[2];
	var sm11 = mat[0] * is1;
	var sm12 = mat[1] * is2;
	var sm13 = mat[2] * is3;
	var sm21 = mat[4] * is1;
	var sm22 = mat[5] * is2;
	var sm23 = mat[6] * is3;
	var sm31 = mat[8] * is1;
	var sm32 = mat[9] * is2;
	var sm33 = mat[10] * is3;
	var trace = sm11 + sm22 + sm33;
	var S = 0;
	if (trace > 0) {
		S = Math.sqrt(trace + 1) * 2;
		out[3] = 0.25 * S;
		out[0] = (sm23 - sm32) / S;
		out[1] = (sm31 - sm13) / S;
		out[2] = (sm12 - sm21) / S;
	} else if (sm11 > sm22 && sm11 > sm33) {
		S = Math.sqrt(1 + sm11 - sm22 - sm33) * 2;
		out[3] = (sm23 - sm32) / S;
		out[0] = 0.25 * S;
		out[1] = (sm12 + sm21) / S;
		out[2] = (sm31 + sm13) / S;
	} else if (sm22 > sm33) {
		S = Math.sqrt(1 + sm22 - sm11 - sm33) * 2;
		out[3] = (sm31 - sm13) / S;
		out[0] = (sm12 + sm21) / S;
		out[1] = 0.25 * S;
		out[2] = (sm23 + sm32) / S;
	} else {
		S = Math.sqrt(1 + sm33 - sm11 - sm22) * 2;
		out[3] = (sm12 - sm21) / S;
		out[0] = (sm31 + sm13) / S;
		out[1] = (sm23 + sm32) / S;
		out[2] = 0.25 * S;
	}
	return out;
});
/** @line 1108 */
(function fr(r, n) {
	var e = new q(3);
	Br(e, n);
	var a = 1 / e[0],
		i = 1 / e[1],
		x = 1 / e[2],
		v = n[0] * a,
		M = n[1] * i,
		s = n[2] * x,
		c = n[4] * a,
		f = n[5] * i,
		t = n[6] * x,
		p = n[8] * a,
		h = n[9] * i,
		g = n[10] * x,
		y = v + f + g,
		l = 0;
	return (
		y > 0
			? ((l = Math.sqrt(y + 1) * 2),
				(r[3] = 0.25 * l),
				(r[0] = (t - h) / l),
				(r[1] = (p - s) / l),
				(r[2] = (M - c) / l))
			: v > f && v > g
				? ((l = Math.sqrt(1 + v - f - g) * 2),
					(r[3] = (t - h) / l),
					(r[0] = 0.25 * l),
					(r[1] = (M + c) / l),
					(r[2] = (p + s) / l))
				: f > g
					? ((l = Math.sqrt(1 + f - v - g) * 2),
						(r[3] = (p - s) / l),
						(r[0] = (M + c) / l),
						(r[1] = 0.25 * l),
						(r[2] = (t + h) / l))
					: ((l = Math.sqrt(1 + g - v - f) * 2),
						(r[3] = (M - c) / l),
						(r[0] = (p + s) / l),
						(r[1] = (t + h) / l),
						(r[2] = 0.25 * l)),
		r
	);
});
/** @line 1108 */
(function np(t, n) {
	var a = new v(3);
	nq(a, n);
	var r = 1 / a[0],
		u = 1 / a[1],
		e = 1 / a[2],
		o = n[0] * r,
		i = n[1] * u,
		s = n[2] * e,
		c = n[4] * r,
		h = n[5] * u,
		M = n[6] * e,
		f = n[8] * r,
		l = n[9] * u,
		b = n[10] * e,
		m = o + h + b,
		d = 0;
	return (
		m > 0
			? ((d = 2 * Math.sqrt(m + 1)),
				(t[3] = 0.25 * d),
				(t[0] = (M - l) / d),
				(t[1] = (f - s) / d),
				(t[2] = (i - c) / d))
			: o > h && o > b
				? ((d = 2 * Math.sqrt(1 + o - h - b)),
					(t[3] = (M - l) / d),
					(t[0] = 0.25 * d),
					(t[1] = (i + c) / d),
					(t[2] = (f + s) / d))
				: h > b
					? ((d = 2 * Math.sqrt(1 + h - o - b)),
						(t[3] = (f - s) / d),
						(t[0] = (i + c) / d),
						(t[1] = 0.25 * d),
						(t[2] = (M + l) / d))
					: ((d = 2 * Math.sqrt(1 + b - o - h)),
						(t[3] = (i - c) / d),
						(t[0] = (f + s) / d),
						(t[1] = (M + l) / d),
						(t[2] = 0.25 * d)),
		t
	);
});
/** @line 1162 */
(function decompose(out_r, out_t, out_s, mat) {
	out_t[0] = mat[12];
	out_t[1] = mat[13];
	out_t[2] = mat[14];
	var m11 = mat[0];
	var m12 = mat[1];
	var m13 = mat[2];
	var m21 = mat[4];
	var m22 = mat[5];
	var m23 = mat[6];
	var m31 = mat[8];
	var m32 = mat[9];
	var m33 = mat[10];
	out_s[0] = Math.sqrt(m11 * m11 + m12 * m12 + m13 * m13);
	out_s[1] = Math.sqrt(m21 * m21 + m22 * m22 + m23 * m23);
	out_s[2] = Math.sqrt(m31 * m31 + m32 * m32 + m33 * m33);
	var is1 = 1 / out_s[0];
	var is2 = 1 / out_s[1];
	var is3 = 1 / out_s[2];
	var sm11 = m11 * is1;
	var sm12 = m12 * is2;
	var sm13 = m13 * is3;
	var sm21 = m21 * is1;
	var sm22 = m22 * is2;
	var sm23 = m23 * is3;
	var sm31 = m31 * is1;
	var sm32 = m32 * is2;
	var sm33 = m33 * is3;
	var trace = sm11 + sm22 + sm33;
	var S = 0;
	if (trace > 0) {
		S = Math.sqrt(trace + 1) * 2;
		out_r[3] = 0.25 * S;
		out_r[0] = (sm23 - sm32) / S;
		out_r[1] = (sm31 - sm13) / S;
		out_r[2] = (sm12 - sm21) / S;
	} else if (sm11 > sm22 && sm11 > sm33) {
		S = Math.sqrt(1 + sm11 - sm22 - sm33) * 2;
		out_r[3] = (sm23 - sm32) / S;
		out_r[0] = 0.25 * S;
		out_r[1] = (sm12 + sm21) / S;
		out_r[2] = (sm31 + sm13) / S;
	} else if (sm22 > sm33) {
		S = Math.sqrt(1 + sm22 - sm11 - sm33) * 2;
		out_r[3] = (sm31 - sm13) / S;
		out_r[0] = (sm12 + sm21) / S;
		out_r[1] = 0.25 * S;
		out_r[2] = (sm23 + sm32) / S;
	} else {
		S = Math.sqrt(1 + sm33 - sm11 - sm22) * 2;
		out_r[3] = (sm12 - sm21) / S;
		out_r[0] = (sm31 + sm13) / S;
		out_r[1] = (sm23 + sm32) / S;
		out_r[2] = 0.25 * S;
	}
	return out_r;
});
/** @line 1162 */
(function En(r, n, e, a) {
	((n[0] = a[12]), (n[1] = a[13]), (n[2] = a[14]));
	var i = a[0],
		x = a[1],
		v = a[2],
		M = a[4],
		s = a[5],
		c = a[6],
		f = a[8],
		t = a[9],
		p = a[10];
	((e[0] = Math.sqrt(i * i + x * x + v * v)),
		(e[1] = Math.sqrt(M * M + s * s + c * c)),
		(e[2] = Math.sqrt(f * f + t * t + p * p)));
	var h = 1 / e[0],
		g = 1 / e[1],
		y = 1 / e[2],
		l = i * h,
		m = x * g,
		P = v * y,
		E = M * h,
		A = s * g,
		d = c * y,
		R = f * h,
		O = t * g,
		S = p * y,
		I = l + A + S,
		w = 0;
	return (
		I > 0
			? ((w = Math.sqrt(I + 1) * 2),
				(r[3] = 0.25 * w),
				(r[0] = (d - O) / w),
				(r[1] = (R - P) / w),
				(r[2] = (m - E) / w))
			: l > A && l > S
				? ((w = Math.sqrt(1 + l - A - S) * 2),
					(r[3] = (d - O) / w),
					(r[0] = 0.25 * w),
					(r[1] = (m + E) / w),
					(r[2] = (R + P) / w))
				: A > S
					? ((w = Math.sqrt(1 + A - l - S) * 2),
						(r[3] = (R - P) / w),
						(r[0] = (m + E) / w),
						(r[1] = 0.25 * w),
						(r[2] = (d + O) / w))
					: ((w = Math.sqrt(1 + S - l - A) * 2),
						(r[3] = (m - E) / w),
						(r[0] = (R + P) / w),
						(r[1] = (d + O) / w),
						(r[2] = 0.25 * w)),
		r
	);
});
/** @line 1162 */
(function ny(t, n, a, r) {
	((n[0] = r[12]), (n[1] = r[13]), (n[2] = r[14]));
	var u = r[0],
		e = r[1],
		o = r[2],
		i = r[4],
		s = r[5],
		c = r[6],
		h = r[8],
		M = r[9],
		f = r[10];
	((a[0] = Math.sqrt(u * u + e * e + o * o)),
		(a[1] = Math.sqrt(i * i + s * s + c * c)),
		(a[2] = Math.sqrt(h * h + M * M + f * f)));
	var l = 1 / a[0],
		v = 1 / a[1],
		b = 1 / a[2],
		m = u * l,
		d = e * v,
		x = o * b,
		q = i * l,
		p = s * v,
		y = c * b,
		g = h * l,
		A = M * v,
		w = f * b,
		R = m + p + w,
		E = 0;
	return (
		R > 0
			? ((E = 2 * Math.sqrt(R + 1)),
				(t[3] = 0.25 * E),
				(t[0] = (y - A) / E),
				(t[1] = (g - x) / E),
				(t[2] = (d - q) / E))
			: m > p && m > w
				? ((E = 2 * Math.sqrt(1 + m - p - w)),
					(t[3] = (y - A) / E),
					(t[0] = 0.25 * E),
					(t[1] = (d + q) / E),
					(t[2] = (g + x) / E))
				: p > w
					? ((E = 2 * Math.sqrt(1 + p - m - w)),
						(t[3] = (g - x) / E),
						(t[0] = (d + q) / E),
						(t[1] = 0.25 * E),
						(t[2] = (y + A) / E))
					: ((E = 2 * Math.sqrt(1 + w - m - p)),
						(t[3] = (d - q) / E),
						(t[0] = (g + x) / E),
						(t[1] = (y + A) / E),
						(t[2] = 0.25 * E)),
		t
	);
});
/** @line 1237 */
(function fromRotationTranslationScale(out, q, v, s) {
	var x = q[0],
		y = q[1],
		z = q[2],
		w = q[3];
	var x2 = x + x;
	var y2 = y + y;
	var z2 = z + z;
	var xx = x * x2;
	var xy = x * y2;
	var xz = x * z2;
	var yy = y * y2;
	var yz = y * z2;
	var zz = z * z2;
	var wx = w * x2;
	var wy = w * y2;
	var wz = w * z2;
	var sx = s[0];
	var sy = s[1];
	var sz = s[2];
	out[0] = (1 - (yy + zz)) * sx;
	out[1] = (xy + wz) * sx;
	out[2] = (xz - wy) * sx;
	out[3] = 0;
	out[4] = (xy - wz) * sy;
	out[5] = (1 - (xx + zz)) * sy;
	out[6] = (yz + wx) * sy;
	out[7] = 0;
	out[8] = (xz + wy) * sz;
	out[9] = (yz - wx) * sz;
	out[10] = (1 - (xx + yy)) * sz;
	out[11] = 0;
	out[12] = v[0];
	out[13] = v[1];
	out[14] = v[2];
	out[15] = 1;
	return out;
});
/** @line 1237 */
(function Pn(r, n, e, a) {
	var i = n[0],
		x = n[1],
		v = n[2],
		M = n[3],
		s = i + i,
		c = x + x,
		f = v + v,
		t = i * s,
		p = i * c,
		h = i * f,
		g = x * c,
		y = x * f,
		l = v * f,
		m = M * s,
		P = M * c,
		E = M * f,
		A = a[0],
		d = a[1],
		R = a[2];
	return (
		(r[0] = (1 - (g + l)) * A),
		(r[1] = (p + E) * A),
		(r[2] = (h - P) * A),
		(r[3] = 0),
		(r[4] = (p - E) * d),
		(r[5] = (1 - (t + l)) * d),
		(r[6] = (y + m) * d),
		(r[7] = 0),
		(r[8] = (h + P) * R),
		(r[9] = (y - m) * R),
		(r[10] = (1 - (t + g)) * R),
		(r[11] = 0),
		(r[12] = e[0]),
		(r[13] = e[1]),
		(r[14] = e[2]),
		(r[15] = 1),
		r
	);
});
/** @line 1297 */
(function fromRotationTranslationScaleOrigin(out, q, v, s, o) {
	var x = q[0],
		y = q[1],
		z = q[2],
		w = q[3];
	var x2 = x + x;
	var y2 = y + y;
	var z2 = z + z;
	var xx = x * x2;
	var xy = x * y2;
	var xz = x * z2;
	var yy = y * y2;
	var yz = y * z2;
	var zz = z * z2;
	var wx = w * x2;
	var wy = w * y2;
	var wz = w * z2;
	var sx = s[0];
	var sy = s[1];
	var sz = s[2];
	var ox = o[0];
	var oy = o[1];
	var oz = o[2];
	var out0 = (1 - (yy + zz)) * sx;
	var out1 = (xy + wz) * sx;
	var out2 = (xz - wy) * sx;
	var out4 = (xy - wz) * sy;
	var out5 = (1 - (xx + zz)) * sy;
	var out6 = (yz + wx) * sy;
	var out8 = (xz + wy) * sz;
	var out9 = (yz - wx) * sz;
	var out10 = (1 - (xx + yy)) * sz;
	out[0] = out0;
	out[1] = out1;
	out[2] = out2;
	out[3] = 0;
	out[4] = out4;
	out[5] = out5;
	out[6] = out6;
	out[7] = 0;
	out[8] = out8;
	out[9] = out9;
	out[10] = out10;
	out[11] = 0;
	out[12] = v[0] + ox - (out0 * ox + out4 * oy + out8 * oz);
	out[13] = v[1] + oy - (out1 * ox + out5 * oy + out9 * oz);
	out[14] = v[2] + oz - (out2 * ox + out6 * oy + out10 * oz);
	out[15] = 1;
	return out;
});
/** @line 1297 */
(function Rn(r, n, e, a, i) {
	var x = n[0],
		v = n[1],
		M = n[2],
		s = n[3],
		c = x + x,
		f = v + v,
		t = M + M,
		p = x * c,
		h = x * f,
		g = x * t,
		y = v * f,
		l = v * t,
		m = M * t,
		P = s * c,
		E = s * f,
		A = s * t,
		d = a[0],
		R = a[1],
		O = a[2],
		S = i[0],
		I = i[1],
		w = i[2],
		T = (1 - (y + m)) * d,
		N = (h + A) * d,
		L = (g - E) * d,
		Y = (h - A) * R,
		Z = (1 - (p + m)) * R,
		_ = (l + P) * R,
		X = (g + E) * O,
		Ir = (l - P) * O,
		Nr = (1 - (p + y)) * O;
	return (
		(r[0] = T),
		(r[1] = N),
		(r[2] = L),
		(r[3] = 0),
		(r[4] = Y),
		(r[5] = Z),
		(r[6] = _),
		(r[7] = 0),
		(r[8] = X),
		(r[9] = Ir),
		(r[10] = Nr),
		(r[11] = 0),
		(r[12] = e[0] + S - (T * S + Y * I + X * w)),
		(r[13] = e[1] + I - (N * S + Z * I + Ir * w)),
		(r[14] = e[2] + w - (L * S + _ * I + Nr * w)),
		(r[15] = 1),
		r
	);
});
/** @line 1357 */
(function fromQuat3(out, q) {
	var x = q[0],
		y = q[1],
		z = q[2],
		w = q[3];
	var x2 = x + x;
	var y2 = y + y;
	var z2 = z + z;
	var xx = x * x2;
	var yx = y * x2;
	var yy = y * y2;
	var zx = z * x2;
	var zy = z * y2;
	var zz = z * z2;
	var wx = w * x2;
	var wy = w * y2;
	var wz = w * z2;
	out[0] = 1 - yy - zz;
	out[1] = yx + wz;
	out[2] = zx - wy;
	out[3] = 0;
	out[4] = yx - wz;
	out[5] = 1 - xx - zz;
	out[6] = zy + wx;
	out[7] = 0;
	out[8] = zx + wy;
	out[9] = zy - wx;
	out[10] = 1 - xx - yy;
	out[11] = 0;
	out[12] = 0;
	out[13] = 0;
	out[14] = 0;
	out[15] = 1;
	return out;
});
/** @line 1357 */
(function dn(r, n) {
	var e = n[0],
		a = n[1],
		i = n[2],
		x = n[3],
		v = e + e,
		M = a + a,
		s = i + i,
		c = e * v,
		f = a * v,
		t = a * M,
		p = i * v,
		h = i * M,
		g = i * s,
		y = x * v,
		l = x * M,
		m = x * s;
	return (
		(r[0] = 1 - t - g),
		(r[1] = f + m),
		(r[2] = p - l),
		(r[3] = 0),
		(r[4] = f - m),
		(r[5] = 1 - c - g),
		(r[6] = h + y),
		(r[7] = 0),
		(r[8] = p + l),
		(r[9] = h - y),
		(r[10] = 1 - c - t),
		(r[11] = 0),
		(r[12] = 0),
		(r[13] = 0),
		(r[14] = 0),
		(r[15] = 1),
		r
	);
});
/** @line 1405 */
(function frustum(out, left, right, bottom, top, near, far) {
	var rl = 1 / (right - left);
	var tb = 1 / (top - bottom);
	var nf = 1 / (near - far);
	out[0] = near * 2 * rl;
	out[1] = 0;
	out[2] = 0;
	out[3] = 0;
	out[4] = 0;
	out[5] = near * 2 * tb;
	out[6] = 0;
	out[7] = 0;
	out[8] = (right + left) * rl;
	out[9] = (top + bottom) * tb;
	out[10] = (far + near) * nf;
	out[11] = -1;
	out[12] = 0;
	out[13] = 0;
	out[14] = far * near * 2 * nf;
	out[15] = 0;
	return out;
});
/** @line 1405 */
(function wn(r, n, e, a, i, x, v) {
	var M = 1 / (e - n),
		s = 1 / (i - a),
		c = 1 / (x - v);
	return (
		(r[0] = x * 2 * M),
		(r[1] = 0),
		(r[2] = 0),
		(r[3] = 0),
		(r[4] = 0),
		(r[5] = x * 2 * s),
		(r[6] = 0),
		(r[7] = 0),
		(r[8] = (e + n) * M),
		(r[9] = (i + a) * s),
		(r[10] = (v + x) * c),
		(r[11] = -1),
		(r[12] = 0),
		(r[13] = 0),
		(r[14] = v * x * 2 * c),
		(r[15] = 0),
		r
	);
});
/** @line 1405 */
(function nR(t, n, a, r, u, e, o) {
	var i = 1 / (a - n),
		s = 1 / (u - r),
		c = 1 / (e - o);
	return (
		(t[0] = 2 * e * i),
		(t[1] = 0),
		(t[2] = 0),
		(t[3] = 0),
		(t[4] = 0),
		(t[5] = 2 * e * s),
		(t[6] = 0),
		(t[7] = 0),
		(t[8] = (a + n) * i),
		(t[9] = (u + r) * s),
		(t[10] = (o + e) * c),
		(t[11] = -1),
		(t[12] = 0),
		(t[13] = 0),
		(t[14] = o * e * 2 * c),
		(t[15] = 0),
		t
	);
});
/** @line 1441 */
(function perspectiveNO(out, fovy, aspect, near, far) {
	var f = 1 / Math.tan(fovy / 2);
	out[0] = f / aspect;
	out[1] = 0;
	out[2] = 0;
	out[3] = 0;
	out[4] = 0;
	out[5] = f;
	out[6] = 0;
	out[7] = 0;
	out[8] = 0;
	out[9] = 0;
	out[11] = -1;
	out[12] = 0;
	out[13] = 0;
	out[15] = 0;
	if (far != null && far !== Infinity) {
		var nf = 1 / (near - far);
		out[10] = (far + near) * nf;
		out[14] = 2 * far * near * nf;
	} else {
		out[10] = -1;
		out[14] = -2 * near;
	}
	return out;
});
/** @line 1441 */
(function Cr(r, n, e, a, i) {
	var x = 1 / Math.tan(n / 2);
	if (
		((r[0] = x / e),
		(r[1] = 0),
		(r[2] = 0),
		(r[3] = 0),
		(r[4] = 0),
		(r[5] = x),
		(r[6] = 0),
		(r[7] = 0),
		(r[8] = 0),
		(r[9] = 0),
		(r[11] = -1),
		(r[12] = 0),
		(r[13] = 0),
		(r[15] = 0),
		i != null && i !== 1 / 0)
	) {
		var v = 1 / (a - i);
		((r[10] = (i + a) * v), (r[14] = 2 * i * a * v));
	} else ((r[10] = -1), (r[14] = -2 * a));
	return r;
});
/** @line 1441 */
(function nE(t, n, a, r, u) {
	var e = 1 / Math.tan(n / 2);
	if (
		((t[0] = e / a),
		(t[1] = 0),
		(t[2] = 0),
		(t[3] = 0),
		(t[4] = 0),
		(t[5] = e),
		(t[6] = 0),
		(t[7] = 0),
		(t[8] = 0),
		(t[9] = 0),
		(t[11] = -1),
		(t[12] = 0),
		(t[13] = 0),
		(t[15] = 0),
		null != u && 1 / 0 !== u)
	) {
		var o = 1 / (r - u);
		((t[10] = (u + r) * o), (t[14] = 2 * u * r * o));
	} else ((t[10] = -1), (t[14] = -2 * r));
	return t;
});
/** @line 1487 */
(function perspectiveZO(out, fovy, aspect, near, far) {
	var f = 1 / Math.tan(fovy / 2);
	out[0] = f / aspect;
	out[1] = 0;
	out[2] = 0;
	out[3] = 0;
	out[4] = 0;
	out[5] = f;
	out[6] = 0;
	out[7] = 0;
	out[8] = 0;
	out[9] = 0;
	out[11] = -1;
	out[12] = 0;
	out[13] = 0;
	out[15] = 0;
	if (far != null && far !== Infinity) {
		var nf = 1 / (near - far);
		out[10] = far * nf;
		out[14] = far * near * nf;
	} else {
		out[10] = -1;
		out[14] = -near;
	}
	return out;
});
/** @line 1487 */
(function Yn(r, n, e, a, i) {
	var x = 1 / Math.tan(n / 2);
	if (
		((r[0] = x / e),
		(r[1] = 0),
		(r[2] = 0),
		(r[3] = 0),
		(r[4] = 0),
		(r[5] = x),
		(r[6] = 0),
		(r[7] = 0),
		(r[8] = 0),
		(r[9] = 0),
		(r[11] = -1),
		(r[12] = 0),
		(r[13] = 0),
		(r[15] = 0),
		i != null && i !== 1 / 0)
	) {
		var v = 1 / (a - i);
		((r[10] = i * v), (r[14] = i * a * v));
	} else ((r[10] = -1), (r[14] = -a));
	return r;
});
/** @line 1487 */
(function nz(t, n, a, r, u) {
	var e = 1 / Math.tan(n / 2);
	if (
		((t[0] = e / a),
		(t[1] = 0),
		(t[2] = 0),
		(t[3] = 0),
		(t[4] = 0),
		(t[5] = e),
		(t[6] = 0),
		(t[7] = 0),
		(t[8] = 0),
		(t[9] = 0),
		(t[11] = -1),
		(t[12] = 0),
		(t[13] = 0),
		(t[15] = 0),
		null != u && 1 / 0 !== u)
	) {
		var o = 1 / (r - u);
		((t[10] = u * o), (t[14] = u * r * o));
	} else ((t[10] = -1), (t[14] = -r));
	return t;
});
/** @line 1525 */
(function perspectiveFromFieldOfView(out, fov, near, far) {
	var upTan = Math.tan((fov.upDegrees * Math.PI) / 180);
	var downTan = Math.tan((fov.downDegrees * Math.PI) / 180);
	var leftTan = Math.tan((fov.leftDegrees * Math.PI) / 180);
	var rightTan = Math.tan((fov.rightDegrees * Math.PI) / 180);
	var xScale = 2 / (leftTan + rightTan);
	var yScale = 2 / (upTan + downTan);
	out[0] = xScale;
	out[1] = 0;
	out[2] = 0;
	out[3] = 0;
	out[4] = 0;
	out[5] = yScale;
	out[6] = 0;
	out[7] = 0;
	out[8] = -((leftTan - rightTan) * xScale * 0.5);
	out[9] = (upTan - downTan) * yScale * 0.5;
	out[10] = far / (near - far);
	out[11] = -1;
	out[12] = 0;
	out[13] = 0;
	out[14] = (far * near) / (near - far);
	out[15] = 0;
	return out;
});
/** @line 1525 */
(function Sn(r, n, e, a) {
	var i = Math.tan((n.upDegrees * Math.PI) / 180),
		x = Math.tan((n.downDegrees * Math.PI) / 180),
		v = Math.tan((n.leftDegrees * Math.PI) / 180),
		M = Math.tan((n.rightDegrees * Math.PI) / 180),
		s = 2 / (v + M),
		c = 2 / (i + x);
	return (
		(r[0] = s),
		(r[1] = 0),
		(r[2] = 0),
		(r[3] = 0),
		(r[4] = 0),
		(r[5] = c),
		(r[6] = 0),
		(r[7] = 0),
		(r[8] = -((v - M) * s * 0.5)),
		(r[9] = (i - x) * c * 0.5),
		(r[10] = a / (e - a)),
		(r[11] = -1),
		(r[12] = 0),
		(r[13] = 0),
		(r[14] = (a * e) / (e - a)),
		(r[15] = 0),
		r
	);
});
/** @line 1565 */
(function orthoNO(out, left, right, bottom, top, near, far) {
	var lr = 1 / (left - right);
	var bt = 1 / (bottom - top);
	var nf = 1 / (near - far);
	out[0] = -2 * lr;
	out[1] = 0;
	out[2] = 0;
	out[3] = 0;
	out[4] = 0;
	out[5] = -2 * bt;
	out[6] = 0;
	out[7] = 0;
	out[8] = 0;
	out[9] = 0;
	out[10] = 2 * nf;
	out[11] = 0;
	out[12] = (left + right) * lr;
	out[13] = (top + bottom) * bt;
	out[14] = (far + near) * nf;
	out[15] = 1;
	return out;
});
/** @line 1565 */
(function Gr(r, n, e, a, i, x, v) {
	var M = 1 / (n - e),
		s = 1 / (a - i),
		c = 1 / (x - v);
	return (
		(r[0] = -2 * M),
		(r[1] = 0),
		(r[2] = 0),
		(r[3] = 0),
		(r[4] = 0),
		(r[5] = -2 * s),
		(r[6] = 0),
		(r[7] = 0),
		(r[8] = 0),
		(r[9] = 0),
		(r[10] = 2 * c),
		(r[11] = 0),
		(r[12] = (n + e) * M),
		(r[13] = (i + a) * s),
		(r[14] = (v + x) * c),
		(r[15] = 1),
		r
	);
});
/** @line 1608 */
(function orthoZO(out, left, right, bottom, top, near, far) {
	var lr = 1 / (left - right);
	var bt = 1 / (bottom - top);
	var nf = 1 / (near - far);
	out[0] = -2 * lr;
	out[1] = 0;
	out[2] = 0;
	out[3] = 0;
	out[4] = 0;
	out[5] = -2 * bt;
	out[6] = 0;
	out[7] = 0;
	out[8] = 0;
	out[9] = 0;
	out[10] = nf;
	out[11] = 0;
	out[12] = (left + right) * lr;
	out[13] = (top + bottom) * bt;
	out[14] = near * nf;
	out[15] = 1;
	return out;
});
/** @line 1608 */
(function In(r, n, e, a, i, x, v) {
	var M = 1 / (n - e),
		s = 1 / (a - i),
		c = 1 / (x - v);
	return (
		(r[0] = -2 * M),
		(r[1] = 0),
		(r[2] = 0),
		(r[3] = 0),
		(r[4] = 0),
		(r[5] = -2 * s),
		(r[6] = 0),
		(r[7] = 0),
		(r[8] = 0),
		(r[9] = 0),
		(r[10] = c),
		(r[11] = 0),
		(r[12] = (n + e) * M),
		(r[13] = (i + a) * s),
		(r[14] = x * c),
		(r[15] = 1),
		r
	);
});
/** @line 1641 */
(function lookAt(out, eye, center, up) {
	var x0, x1, x2, y0, y1, y2, z0, z1, z2, len6;
	var eyex = eye[0];
	var eyey = eye[1];
	var eyez = eye[2];
	var upx = up[0];
	var upy = up[1];
	var upz = up[2];
	var centerx = center[0];
	var centery = center[1];
	var centerz = center[2];
	if (
		Math.abs(eyex - centerx) < EPSILON &&
		Math.abs(eyey - centery) < EPSILON &&
		Math.abs(eyez - centerz) < EPSILON
	) {
		return identity4(out);
	}
	z0 = eyex - centerx;
	z1 = eyey - centery;
	z2 = eyez - centerz;
	len6 = 1 / Math.sqrt(z0 * z0 + z1 * z1 + z2 * z2);
	z0 *= len6;
	z1 *= len6;
	z2 *= len6;
	x0 = upy * z2 - upz * z1;
	x1 = upz * z0 - upx * z2;
	x2 = upx * z1 - upy * z0;
	len6 = Math.sqrt(x0 * x0 + x1 * x1 + x2 * x2);
	if (!len6) {
		x0 = 0;
		x1 = 0;
		x2 = 0;
	} else {
		len6 = 1 / len6;
		x0 *= len6;
		x1 *= len6;
		x2 *= len6;
	}
	y0 = z1 * x2 - z2 * x1;
	y1 = z2 * x0 - z0 * x2;
	y2 = z0 * x1 - z1 * x0;
	len6 = Math.sqrt(y0 * y0 + y1 * y1 + y2 * y2);
	if (!len6) {
		y0 = 0;
		y1 = 0;
		y2 = 0;
	} else {
		len6 = 1 / len6;
		y0 *= len6;
		y1 *= len6;
		y2 *= len6;
	}
	out[0] = x0;
	out[1] = y0;
	out[2] = z0;
	out[3] = 0;
	out[4] = x1;
	out[5] = y1;
	out[6] = z1;
	out[7] = 0;
	out[8] = x2;
	out[9] = y2;
	out[10] = z2;
	out[11] = 0;
	out[12] = -(x0 * eyex + x1 * eyey + x2 * eyez);
	out[13] = -(y0 * eyex + y1 * eyey + y2 * eyez);
	out[14] = -(z0 * eyex + z1 * eyey + z2 * eyez);
	out[15] = 1;
	return out;
});
/** @line 1641 */
(function Nn(r, n, e, a) {
	var i,
		x,
		v,
		M,
		s,
		c,
		f,
		t,
		p,
		h,
		g = n[0],
		y = n[1],
		l = n[2],
		m = a[0],
		P = a[1],
		E = a[2],
		A = e[0],
		d = e[1],
		R = e[2];
	return Math.abs(g - A) < z && Math.abs(y - d) < z && Math.abs(l - R) < z
		? Qr(r)
		: ((f = g - A),
			(t = y - d),
			(p = l - R),
			(h = 1 / Math.sqrt(f * f + t * t + p * p)),
			(f *= h),
			(t *= h),
			(p *= h),
			(i = P * p - E * t),
			(x = E * f - m * p),
			(v = m * t - P * f),
			(h = Math.sqrt(i * i + x * x + v * v)),
			h ? ((h = 1 / h), (i *= h), (x *= h), (v *= h)) : ((i = 0), (x = 0), (v = 0)),
			(M = t * v - p * x),
			(s = p * i - f * v),
			(c = f * x - t * i),
			(h = Math.sqrt(M * M + s * s + c * c)),
			h ? ((h = 1 / h), (M *= h), (s *= h), (c *= h)) : ((M = 0), (s = 0), (c = 0)),
			(r[0] = i),
			(r[1] = M),
			(r[2] = f),
			(r[3] = 0),
			(r[4] = x),
			(r[5] = s),
			(r[6] = t),
			(r[7] = 0),
			(r[8] = v),
			(r[9] = c),
			(r[10] = p),
			(r[11] = 0),
			(r[12] = -(i * g + x * y + v * l)),
			(r[13] = -(M * g + s * y + c * l)),
			(r[14] = -(f * g + t * y + p * l)),
			(r[15] = 1),
			r);
});
/** @line 1641 */
(function nF(t, n, a, r) {
	var u,
		e,
		o,
		i,
		s,
		c,
		h,
		M,
		f,
		v,
		b = n[0],
		m = n[1],
		d = n[2],
		x = r[0],
		q = r[1],
		p = r[2],
		y = a[0],
		g = a[1],
		A = a[2];
	return Math.abs(b - y) < l && Math.abs(m - g) < l && Math.abs(d - A) < l
		? t8(t)
		: ((v = 1 / Math.sqrt((h = b - y) * h + (M = m - g) * M + (f = d - A) * f)),
			(h *= v),
			(M *= v),
			(f *= v),
			(v = Math.sqrt((u = q * f - p * M) * u + (e = p * h - x * f) * e + (o = x * M - q * h) * o))
				? ((u *= v = 1 / v), (e *= v), (o *= v))
				: ((u = 0), (e = 0), (o = 0)),
			(v = Math.sqrt((i = M * o - f * e) * i + (s = f * u - h * o) * s + (c = h * e - M * u) * c))
				? ((i *= v = 1 / v), (s *= v), (c *= v))
				: ((i = 0), (s = 0), (c = 0)),
			(t[0] = u),
			(t[1] = i),
			(t[2] = h),
			(t[3] = 0),
			(t[4] = e),
			(t[5] = s),
			(t[6] = M),
			(t[7] = 0),
			(t[8] = o),
			(t[9] = c),
			(t[10] = f),
			(t[11] = 0),
			(t[12] = -(u * b + e * m + o * d)),
			(t[13] = -(i * b + s * m + c * d)),
			(t[14] = -(h * b + M * m + f * d)),
			(t[15] = 1),
			t);
});
/** @line 1718 */
(function targetTo(out, eye, target, up) {
	var eyex = eye[0],
		eyey = eye[1],
		eyez = eye[2],
		upx = up[0],
		upy = up[1],
		upz = up[2];
	var z0 = eyex - target[0],
		z1 = eyey - target[1],
		z2 = eyez - target[2];
	var len6 = z0 * z0 + z1 * z1 + z2 * z2;
	if (len6 > 0) {
		len6 = 1 / Math.sqrt(len6);
		z0 *= len6;
		z1 *= len6;
		z2 *= len6;
	}
	var x0 = upy * z2 - upz * z1,
		x1 = upz * z0 - upx * z2,
		x2 = upx * z1 - upy * z0;
	len6 = x0 * x0 + x1 * x1 + x2 * x2;
	if (len6 > 0) {
		len6 = 1 / Math.sqrt(len6);
		x0 *= len6;
		x1 *= len6;
		x2 *= len6;
	}
	out[0] = x0;
	out[1] = x1;
	out[2] = x2;
	out[3] = 0;
	out[4] = z1 * x2 - z2 * x1;
	out[5] = z2 * x0 - z0 * x2;
	out[6] = z0 * x1 - z1 * x0;
	out[7] = 0;
	out[8] = z0;
	out[9] = z1;
	out[10] = z2;
	out[11] = 0;
	out[12] = eyex;
	out[13] = eyey;
	out[14] = eyez;
	out[15] = 1;
	return out;
});
/** @line 1718 */
(function Ln(r, n, e, a) {
	var i = n[0],
		x = n[1],
		v = n[2],
		M = a[0],
		s = a[1],
		c = a[2],
		f = i - e[0],
		t = x - e[1],
		p = v - e[2],
		h = f * f + t * t + p * p;
	h > 0 && ((h = 1 / Math.sqrt(h)), (f *= h), (t *= h), (p *= h));
	var g = s * p - c * t,
		y = c * f - M * p,
		l = M * t - s * f;
	return (
		(h = g * g + y * y + l * l),
		h > 0 && ((h = 1 / Math.sqrt(h)), (g *= h), (y *= h), (l *= h)),
		(r[0] = g),
		(r[1] = y),
		(r[2] = l),
		(r[3] = 0),
		(r[4] = t * l - p * y),
		(r[5] = p * g - f * l),
		(r[6] = f * y - t * g),
		(r[7] = 0),
		(r[8] = f),
		(r[9] = t),
		(r[10] = p),
		(r[11] = 0),
		(r[12] = i),
		(r[13] = x),
		(r[14] = v),
		(r[15] = 1),
		r
	);
});
/** @line 1718 */
(function nL(t, n, a, r) {
	var u = n[0],
		e = n[1],
		o = n[2],
		i = r[0],
		s = r[1],
		c = r[2],
		h = u - a[0],
		M = e - a[1],
		f = o - a[2],
		l = h * h + M * M + f * f;
	l > 0 && ((h *= l = 1 / Math.sqrt(l)), (M *= l), (f *= l));
	var v = s * f - c * M,
		b = c * h - i * f,
		m = i * M - s * h;
	return (
		(l = v * v + b * b + m * m) > 0 && ((v *= l = 1 / Math.sqrt(l)), (b *= l), (m *= l)),
		(t[0] = v),
		(t[1] = b),
		(t[2] = m),
		(t[3] = 0),
		(t[4] = M * m - f * b),
		(t[5] = f * v - h * m),
		(t[6] = h * b - M * v),
		(t[7] = 0),
		(t[8] = h),
		(t[9] = M),
		(t[10] = f),
		(t[11] = 0),
		(t[12] = u),
		(t[13] = e),
		(t[14] = o),
		(t[15] = 1),
		t
	);
});
/** @line 1770 */
(function str4(a) {
	return (
		"mat4(" +
		a[0] +
		", " +
		a[1] +
		", " +
		a[2] +
		", " +
		a[3] +
		", " +
		a[4] +
		", " +
		a[5] +
		", " +
		a[6] +
		", " +
		a[7] +
		", " +
		a[8] +
		", " +
		a[9] +
		", " +
		a[10] +
		", " +
		a[11] +
		", " +
		a[12] +
		", " +
		a[13] +
		", " +
		a[14] +
		", " +
		a[15] +
		")"
	);
});
/** @line 1780 */
(function frob4(a) {
	return Math.sqrt(
		a[0] * a[0] +
			a[1] * a[1] +
			a[2] * a[2] +
			a[3] * a[3] +
			a[4] * a[4] +
			a[5] * a[5] +
			a[6] * a[6] +
			a[7] * a[7] +
			a[8] * a[8] +
			a[9] * a[9] +
			a[10] * a[10] +
			a[11] * a[11] +
			a[12] * a[12] +
			a[13] * a[13] +
			a[14] * a[14] +
			a[15] * a[15],
	);
});
/** @line 1792 */
(function add4(out, a, b) {
	out[0] = a[0] + b[0];
	out[1] = a[1] + b[1];
	out[2] = a[2] + b[2];
	out[3] = a[3] + b[3];
	out[4] = a[4] + b[4];
	out[5] = a[5] + b[5];
	out[6] = a[6] + b[6];
	out[7] = a[7] + b[7];
	out[8] = a[8] + b[8];
	out[9] = a[9] + b[9];
	out[10] = a[10] + b[10];
	out[11] = a[11] + b[11];
	out[12] = a[12] + b[12];
	out[13] = a[13] + b[13];
	out[14] = a[14] + b[14];
	out[15] = a[15] + b[15];
	return out;
});
/** @line 1792 */
(function Fn(r, n, e) {
	return (
		(r[0] = n[0] + e[0]),
		(r[1] = n[1] + e[1]),
		(r[2] = n[2] + e[2]),
		(r[3] = n[3] + e[3]),
		(r[4] = n[4] + e[4]),
		(r[5] = n[5] + e[5]),
		(r[6] = n[6] + e[6]),
		(r[7] = n[7] + e[7]),
		(r[8] = n[8] + e[8]),
		(r[9] = n[9] + e[9]),
		(r[10] = n[10] + e[10]),
		(r[11] = n[11] + e[11]),
		(r[12] = n[12] + e[12]),
		(r[13] = n[13] + e[13]),
		(r[14] = n[14] + e[14]),
		(r[15] = n[15] + e[15]),
		r
	);
});
/** @line 1820 */
(function subtract4(out, a, b) {
	out[0] = a[0] - b[0];
	out[1] = a[1] - b[1];
	out[2] = a[2] - b[2];
	out[3] = a[3] - b[3];
	out[4] = a[4] - b[4];
	out[5] = a[5] - b[5];
	out[6] = a[6] - b[6];
	out[7] = a[7] - b[7];
	out[8] = a[8] - b[8];
	out[9] = a[9] - b[9];
	out[10] = a[10] - b[10];
	out[11] = a[11] - b[11];
	out[12] = a[12] - b[12];
	out[13] = a[13] - b[13];
	out[14] = a[14] - b[14];
	out[15] = a[15] - b[15];
	return out;
});
/** @line 1820 */
(function kr(r, n, e) {
	return (
		(r[0] = n[0] - e[0]),
		(r[1] = n[1] - e[1]),
		(r[2] = n[2] - e[2]),
		(r[3] = n[3] - e[3]),
		(r[4] = n[4] - e[4]),
		(r[5] = n[5] - e[5]),
		(r[6] = n[6] - e[6]),
		(r[7] = n[7] - e[7]),
		(r[8] = n[8] - e[8]),
		(r[9] = n[9] - e[9]),
		(r[10] = n[10] - e[10]),
		(r[11] = n[11] - e[11]),
		(r[12] = n[12] - e[12]),
		(r[13] = n[13] - e[13]),
		(r[14] = n[14] - e[14]),
		(r[15] = n[15] - e[15]),
		r
	);
});
/** @line 1848 */
(function multiplyScalar4(out, a, b) {
	out[0] = a[0] * b;
	out[1] = a[1] * b;
	out[2] = a[2] * b;
	out[3] = a[3] * b;
	out[4] = a[4] * b;
	out[5] = a[5] * b;
	out[6] = a[6] * b;
	out[7] = a[7] * b;
	out[8] = a[8] * b;
	out[9] = a[9] * b;
	out[10] = a[10] * b;
	out[11] = a[11] * b;
	out[12] = a[12] * b;
	out[13] = a[13] * b;
	out[14] = a[14] * b;
	out[15] = a[15] * b;
	return out;
});
/** @line 1848 */
(function Vn(r, n, e) {
	return (
		(r[0] = n[0] * e),
		(r[1] = n[1] * e),
		(r[2] = n[2] * e),
		(r[3] = n[3] * e),
		(r[4] = n[4] * e),
		(r[5] = n[5] * e),
		(r[6] = n[6] * e),
		(r[7] = n[7] * e),
		(r[8] = n[8] * e),
		(r[9] = n[9] * e),
		(r[10] = n[10] * e),
		(r[11] = n[11] * e),
		(r[12] = n[12] * e),
		(r[13] = n[13] * e),
		(r[14] = n[14] * e),
		(r[15] = n[15] * e),
		r
	);
});
/** @line 1877 */
(function multiplyScalarAndAdd4(out, a, b, scale10) {
	out[0] = a[0] + b[0] * scale10;
	out[1] = a[1] + b[1] * scale10;
	out[2] = a[2] + b[2] * scale10;
	out[3] = a[3] + b[3] * scale10;
	out[4] = a[4] + b[4] * scale10;
	out[5] = a[5] + b[5] * scale10;
	out[6] = a[6] + b[6] * scale10;
	out[7] = a[7] + b[7] * scale10;
	out[8] = a[8] + b[8] * scale10;
	out[9] = a[9] + b[9] * scale10;
	out[10] = a[10] + b[10] * scale10;
	out[11] = a[11] + b[11] * scale10;
	out[12] = a[12] + b[12] * scale10;
	out[13] = a[13] + b[13] * scale10;
	out[14] = a[14] + b[14] * scale10;
	out[15] = a[15] + b[15] * scale10;
	return out;
});
/** @line 1877 */
(function Zn(r, n, e, a) {
	return (
		(r[0] = n[0] + e[0] * a),
		(r[1] = n[1] + e[1] * a),
		(r[2] = n[2] + e[2] * a),
		(r[3] = n[3] + e[3] * a),
		(r[4] = n[4] + e[4] * a),
		(r[5] = n[5] + e[5] * a),
		(r[6] = n[6] + e[6] * a),
		(r[7] = n[7] + e[7] * a),
		(r[8] = n[8] + e[8] * a),
		(r[9] = n[9] + e[9] * a),
		(r[10] = n[10] + e[10] * a),
		(r[11] = n[11] + e[11] * a),
		(r[12] = n[12] + e[12] * a),
		(r[13] = n[13] + e[13] * a),
		(r[14] = n[14] + e[14] * a),
		(r[15] = n[15] + e[15] * a),
		r
	);
});
/** @line 1904 */
(function exactEquals4(a, b) {
	return (
		a[0] === b[0] &&
		a[1] === b[1] &&
		a[2] === b[2] &&
		a[3] === b[3] &&
		a[4] === b[4] &&
		a[5] === b[5] &&
		a[6] === b[6] &&
		a[7] === b[7] &&
		a[8] === b[8] &&
		a[9] === b[9] &&
		a[10] === b[10] &&
		a[11] === b[11] &&
		a[12] === b[12] &&
		a[13] === b[13] &&
		a[14] === b[14] &&
		a[15] === b[15]
	);
});
/** @line 1915 */
(function equals5(a, b) {
	var a0 = a[0],
		a1 = a[1],
		a2 = a[2],
		a3 = a[3];
	var a4 = a[4],
		a5 = a[5],
		a6 = a[6],
		a7 = a[7];
	var a8 = a[8],
		a9 = a[9],
		a10 = a[10],
		a11 = a[11];
	var a12 = a[12],
		a13 = a[13],
		a14 = a[14],
		a15 = a[15];
	var b0 = b[0],
		b1 = b[1],
		b2 = b[2],
		b3 = b[3];
	var b4 = b[4],
		b5 = b[5],
		b6 = b[6],
		b7 = b[7];
	var b8 = b[8],
		b9 = b[9],
		b10 = b[10],
		b11 = b[11];
	var b12 = b[12],
		b13 = b[13],
		b14 = b[14],
		b15 = b[15];
	return (
		Math.abs(a0 - b0) <= EPSILON * Math.max(1, Math.abs(a0), Math.abs(b0)) &&
		Math.abs(a1 - b1) <= EPSILON * Math.max(1, Math.abs(a1), Math.abs(b1)) &&
		Math.abs(a2 - b2) <= EPSILON * Math.max(1, Math.abs(a2), Math.abs(b2)) &&
		Math.abs(a3 - b3) <= EPSILON * Math.max(1, Math.abs(a3), Math.abs(b3)) &&
		Math.abs(a4 - b4) <= EPSILON * Math.max(1, Math.abs(a4), Math.abs(b4)) &&
		Math.abs(a5 - b5) <= EPSILON * Math.max(1, Math.abs(a5), Math.abs(b5)) &&
		Math.abs(a6 - b6) <= EPSILON * Math.max(1, Math.abs(a6), Math.abs(b6)) &&
		Math.abs(a7 - b7) <= EPSILON * Math.max(1, Math.abs(a7), Math.abs(b7)) &&
		Math.abs(a8 - b8) <= EPSILON * Math.max(1, Math.abs(a8), Math.abs(b8)) &&
		Math.abs(a9 - b9) <= EPSILON * Math.max(1, Math.abs(a9), Math.abs(b9)) &&
		Math.abs(a10 - b10) <= EPSILON * Math.max(1, Math.abs(a10), Math.abs(b10)) &&
		Math.abs(a11 - b11) <= EPSILON * Math.max(1, Math.abs(a11), Math.abs(b11)) &&
		Math.abs(a12 - b12) <= EPSILON * Math.max(1, Math.abs(a12), Math.abs(b12)) &&
		Math.abs(a13 - b13) <= EPSILON * Math.max(1, Math.abs(a13), Math.abs(b13)) &&
		Math.abs(a14 - b14) <= EPSILON * Math.max(1, Math.abs(a14), Math.abs(b14)) &&
		Math.abs(a15 - b15) <= EPSILON * Math.max(1, Math.abs(a15), Math.abs(b15))
	);
});
/** @line 1915 */
(function _n(r, n) {
	var e = r[0],
		a = r[1],
		i = r[2],
		x = r[3],
		v = r[4],
		M = r[5],
		s = r[6],
		c = r[7],
		f = r[8],
		t = r[9],
		p = r[10],
		h = r[11],
		g = r[12],
		y = r[13],
		l = r[14],
		m = r[15],
		P = n[0],
		E = n[1],
		A = n[2],
		d = n[3],
		R = n[4],
		O = n[5],
		S = n[6],
		I = n[7],
		w = n[8],
		T = n[9],
		N = n[10],
		L = n[11],
		Y = n[12],
		Z = n[13],
		_ = n[14],
		X = n[15];
	return (
		Math.abs(e - P) <= z * Math.max(1, Math.abs(e), Math.abs(P)) &&
		Math.abs(a - E) <= z * Math.max(1, Math.abs(a), Math.abs(E)) &&
		Math.abs(i - A) <= z * Math.max(1, Math.abs(i), Math.abs(A)) &&
		Math.abs(x - d) <= z * Math.max(1, Math.abs(x), Math.abs(d)) &&
		Math.abs(v - R) <= z * Math.max(1, Math.abs(v), Math.abs(R)) &&
		Math.abs(M - O) <= z * Math.max(1, Math.abs(M), Math.abs(O)) &&
		Math.abs(s - S) <= z * Math.max(1, Math.abs(s), Math.abs(S)) &&
		Math.abs(c - I) <= z * Math.max(1, Math.abs(c), Math.abs(I)) &&
		Math.abs(f - w) <= z * Math.max(1, Math.abs(f), Math.abs(w)) &&
		Math.abs(t - T) <= z * Math.max(1, Math.abs(t), Math.abs(T)) &&
		Math.abs(p - N) <= z * Math.max(1, Math.abs(p), Math.abs(N)) &&
		Math.abs(h - L) <= z * Math.max(1, Math.abs(h), Math.abs(L)) &&
		Math.abs(g - Y) <= z * Math.max(1, Math.abs(g), Math.abs(Y)) &&
		Math.abs(y - Z) <= z * Math.max(1, Math.abs(y), Math.abs(Z)) &&
		Math.abs(l - _) <= z * Math.max(1, Math.abs(l), Math.abs(_)) &&
		Math.abs(m - X) <= z * Math.max(1, Math.abs(m), Math.abs(X))
	);
});
/**
 * @package gl-matrix
 * @version 3.4.4
 * @source https://unpkg.com/gl-matrix@3.4.4/esm/quat.js
 * @license MIT
 */
/** @line 16 */
(function create7() {
	var out = new ARRAY_TYPE(4);
	if (ARRAY_TYPE != Float32Array) {
		out[0] = 0;
		out[1] = 0;
		out[2] = 0;
	}
	out[3] = 1;
	return out;
});
/** @line 16 */
(function G() {
	var r = new q(4);
	return (q != Float32Array && ((r[0] = 0), (r[1] = 0), (r[2] = 0)), (r[3] = 1), r);
});
/** @line 33 */
(function identity5(out) {
	out[0] = 0;
	out[1] = 0;
	out[2] = 0;
	out[3] = 1;
	return out;
});
/** @line 33 */
(function He(r) {
	return ((r[0] = 0), (r[1] = 0), (r[2] = 0), (r[3] = 1), r);
});
/** @line 50 */
(function setAxisAngle(out, axis, rad) {
	rad = rad * 0.5;
	var s = Math.sin(rad);
	out[0] = s * axis[0];
	out[1] = s * axis[1];
	out[2] = s * axis[2];
	out[3] = Math.cos(rad);
	return out;
});
/** @line 50 */
(function a1(r, n, e) {
	e = e * 0.5;
	var a = Math.sin(e);
	return ((r[0] = a * n[0]), (r[1] = a * n[1]), (r[2] = a * n[2]), (r[3] = Math.cos(e)), r);
});
/** @line 50 */
(function rf(t, n, a) {
	var r = Math.sin((a *= 0.5));
	return ((t[0] = r * n[0]), (t[1] = r * n[1]), (t[2] = r * n[2]), (t[3] = Math.cos(a)), t);
});
/** @line 73 */
(function getAxisAngle(out_axis, q) {
	var rad = Math.acos(q[3]) * 2;
	var s = Math.sin(rad / 2);
	if (s > EPSILON) {
		out_axis[0] = q[0] / s;
		out_axis[1] = q[1] / s;
		out_axis[2] = q[2] / s;
	} else {
		out_axis[0] = 1;
		out_axis[1] = 0;
		out_axis[2] = 0;
	}
	return rad;
});
/** @line 73 */
(function Je(r, n) {
	var e = Math.acos(n[3]) * 2,
		a = Math.sin(e / 2);
	return (
		a > z
			? ((r[0] = n[0] / a), (r[1] = n[1] / a), (r[2] = n[2] / a))
			: ((r[0] = 1), (r[1] = 0), (r[2] = 0)),
		e
	);
});
/** @line 73 */
(function rl(t, n) {
	var a = 2 * Math.acos(n[3]),
		r = Math.sin(a / 2);
	return (
		r > l
			? ((t[0] = n[0] / r), (t[1] = n[1] / r), (t[2] = n[2] / r))
			: ((t[0] = 1), (t[1] = 0), (t[2] = 0)),
		a
	);
});
/** @line 109 */
(function multiply7(out, a, b) {
	var ax = a[0],
		ay = a[1],
		az = a[2],
		aw = a[3];
	var bx = b[0],
		by = b[1],
		bz = b[2],
		bw = b[3];
	out[0] = ax * bw + aw * bx + ay * bz - az * by;
	out[1] = ay * bw + aw * by + az * bx - ax * bz;
	out[2] = az * bw + aw * bz + ax * by - ay * bx;
	out[3] = aw * bw - ax * bx - ay * by - az * bz;
	return out;
});
/** @line 109 */
(function i1(r, n, e) {
	var a = n[0],
		i = n[1],
		x = n[2],
		v = n[3],
		M = e[0],
		s = e[1],
		c = e[2],
		f = e[3];
	return (
		(r[0] = a * f + v * M + i * c - x * s),
		(r[1] = i * f + v * s + x * M - a * c),
		(r[2] = x * f + v * c + a * s - i * M),
		(r[3] = v * f - a * M - i * s - x * c),
		r
	);
});
/** @line 133 */
(function rotateX3(out, a, rad) {
	rad *= 0.5;
	var ax = a[0],
		ay = a[1],
		az = a[2],
		aw = a[3];
	var bx = Math.sin(rad),
		bw = Math.cos(rad);
	out[0] = ax * bw + aw * bx;
	out[1] = ay * bw + az * bx;
	out[2] = az * bw - ay * bx;
	out[3] = aw * bw - ax * bx;
	return out;
});
/** @line 133 */
(function Rr(r, n, e) {
	e *= 0.5;
	var a = n[0],
		i = n[1],
		x = n[2],
		v = n[3],
		M = Math.sin(e),
		s = Math.cos(e);
	return (
		(r[0] = a * s + v * M),
		(r[1] = i * s + x * M),
		(r[2] = x * s - i * M),
		(r[3] = v * s - a * M),
		r
	);
});
/** @line 156 */
(function rotateY3(out, a, rad) {
	rad *= 0.5;
	var ax = a[0],
		ay = a[1],
		az = a[2],
		aw = a[3];
	var by = Math.sin(rad),
		bw = Math.cos(rad);
	out[0] = ax * bw - az * by;
	out[1] = ay * bw + aw * by;
	out[2] = az * bw + ax * by;
	out[3] = aw * bw - ay * by;
	return out;
});
/** @line 156 */
(function dr(r, n, e) {
	e *= 0.5;
	var a = n[0],
		i = n[1],
		x = n[2],
		v = n[3],
		M = Math.sin(e),
		s = Math.cos(e);
	return (
		(r[0] = a * s - x * M),
		(r[1] = i * s + v * M),
		(r[2] = x * s + a * M),
		(r[3] = v * s - i * M),
		r
	);
});
/** @line 179 */
(function rotateZ3(out, a, rad) {
	rad *= 0.5;
	var ax = a[0],
		ay = a[1],
		az = a[2],
		aw = a[3];
	var bz = Math.sin(rad),
		bw = Math.cos(rad);
	out[0] = ax * bw + ay * bz;
	out[1] = ay * bw - ax * bz;
	out[2] = az * bw + aw * bz;
	out[3] = aw * bw - az * bz;
	return out;
});
/** @line 179 */
(function wr(r, n, e) {
	e *= 0.5;
	var a = n[0],
		i = n[1],
		x = n[2],
		v = n[3],
		M = Math.sin(e),
		s = Math.cos(e);
	return (
		(r[0] = a * s + i * M),
		(r[1] = i * s - a * M),
		(r[2] = x * s + v * M),
		(r[3] = v * s - x * M),
		r
	);
});
/** @line 203 */
(function calculateW(out, a) {
	var x = a[0],
		y = a[1],
		z = a[2];
	out[0] = x;
	out[1] = y;
	out[2] = z;
	out[3] = Math.sqrt(Math.abs(1 - x * x - y * y - z * z));
	return out;
});
/** @line 203 */
(function je(r, n) {
	var e = n[0],
		a = n[1],
		i = n[2];
	return (
		(r[0] = e), (r[1] = a), (r[2] = i), (r[3] = Math.sqrt(Math.abs(1 - e * e - a * a - i * i))), r
	);
});
/** @line 221 */
(function exp(out, a) {
	var x = a[0],
		y = a[1],
		z = a[2],
		w = a[3];
	var r = Math.sqrt(x * x + y * y + z * z);
	var et = Math.exp(w);
	var s = r > 0 ? (et * Math.sin(r)) / r : 0;
	out[0] = x * s;
	out[1] = y * s;
	out[2] = z * s;
	out[3] = et * Math.cos(r);
	return out;
});
/** @line 221 */
(function x1(r, n) {
	var e = n[0],
		a = n[1],
		i = n[2],
		x = n[3],
		v = Math.sqrt(e * e + a * a + i * i),
		M = Math.exp(x),
		s = v > 0 ? (M * Math.sin(v)) / v : 0;
	return ((r[0] = e * s), (r[1] = a * s), (r[2] = i * s), (r[3] = M * Math.cos(v)), r);
});
/** @line 243 */
(function ln(out, a) {
	var x = a[0],
		y = a[1],
		z = a[2],
		w = a[3];
	var r = Math.sqrt(x * x + y * y + z * z);
	var t = r > 0 ? Math.atan2(r, w) / r : 0;
	out[0] = x * t;
	out[1] = y * t;
	out[2] = z * t;
	out[3] = 0.5 * Math.log(x * x + y * y + z * z + w * w);
	return out;
});
/** @line 243 */
(function v1(r, n) {
	var e = n[0],
		a = n[1],
		i = n[2],
		x = n[3],
		v = Math.sqrt(e * e + a * a + i * i),
		M = v > 0 ? Math.atan2(v, x) / v : 0;
	return (
		(r[0] = e * M),
		(r[1] = a * M),
		(r[2] = i * M),
		(r[3] = 0.5 * Math.log(e * e + a * a + i * i + x * x)),
		r
	);
});
/** @line 281 */
(function slerp2(out, a, b, t) {
	var ax = a[0],
		ay = a[1],
		az = a[2],
		aw = a[3];
	var bx = b[0],
		by = b[1],
		bz = b[2],
		bw = b[3];
	var omega, cosom, sinom, scale0, scale1;
	cosom = ax * bx + ay * by + az * bz + aw * bw;
	if (cosom < 0) {
		cosom = -cosom;
		bx = -bx;
		by = -by;
		bz = -bz;
		bw = -bw;
	}
	if (1 - cosom > EPSILON) {
		omega = Math.acos(cosom);
		sinom = Math.sin(omega);
		scale0 = Math.sin((1 - t) * omega) / sinom;
		scale1 = Math.sin(t * omega) / sinom;
	} else {
		scale0 = 1 - t;
		scale1 = t;
	}
	out[0] = scale0 * ax + scale1 * bx;
	out[1] = scale0 * ay + scale1 * by;
	out[2] = scale0 * az + scale1 * bz;
	out[3] = scale0 * aw + scale1 * bw;
	return out;
});
/** @line 281 */
(function o(r, n, e, a) {
	var i = n[0],
		x = n[1],
		v = n[2],
		M = n[3],
		s = e[0],
		c = e[1],
		f = e[2],
		t = e[3],
		p,
		h,
		g,
		y,
		l;
	return (
		(h = i * s + x * c + v * f + M * t),
		h < 0 && ((h = -h), (s = -s), (c = -c), (f = -f), (t = -t)),
		1 - h > z
			? ((p = Math.acos(h)),
				(g = Math.sin(p)),
				(y = Math.sin((1 - a) * p) / g),
				(l = Math.sin(a * p) / g))
			: ((y = 1 - a), (l = a)),
		(r[0] = y * i + l * s),
		(r[1] = y * x + l * c),
		(r[2] = y * v + l * f),
		(r[3] = y * M + l * t),
		r
	);
});
/** @line 281 */
(function rA(t, n, a, r) {
	var u,
		e,
		o,
		i,
		s,
		c = n[0],
		h = n[1],
		M = n[2],
		f = n[3],
		v = a[0],
		b = a[1],
		m = a[2],
		d = a[3];
	return (
		(e = c * v + h * b + M * m + f * d) < 0 && ((e = -e), (v = -v), (b = -b), (m = -m), (d = -d)),
		1 - e > l
			? ((o = Math.sin((u = Math.acos(e)))),
				(i = Math.sin((1 - r) * u) / o),
				(s = Math.sin(r * u) / o))
			: ((i = 1 - r), (s = r)),
		(t[0] = i * c + s * v),
		(t[1] = i * h + s * b),
		(t[2] = i * M + s * m),
		(t[3] = i * f + s * d),
		t
	);
});
/** @line 331 */
(function random3(out) {
	var u1 = RANDOM();
	var u2 = RANDOM();
	var u3 = RANDOM();
	var sqrt1MinusU1 = Math.sqrt(1 - u1);
	var sqrtU1 = Math.sqrt(u1);
	out[0] = sqrt1MinusU1 * Math.sin(2 * Math.PI * u2);
	out[1] = sqrt1MinusU1 * Math.cos(2 * Math.PI * u2);
	out[2] = sqrtU1 * Math.sin(2 * Math.PI * u3);
	out[3] = sqrtU1 * Math.cos(2 * Math.PI * u3);
	return out;
});
/** @line 331 */
(function $e(r) {
	var n = D(),
		e = D(),
		a = D(),
		i = Math.sqrt(1 - n),
		x = Math.sqrt(n);
	return (
		(r[0] = i * Math.sin(2 * Math.PI * e)),
		(r[1] = i * Math.cos(2 * Math.PI * e)),
		(r[2] = x * Math.sin(2 * Math.PI * a)),
		(r[3] = x * Math.cos(2 * Math.PI * a)),
		r
	);
});
/** @line 353 */
(function invert5(out, a) {
	var a0 = a[0],
		a1 = a[1],
		a2 = a[2],
		a3 = a[3];
	var dot6 = a0 * a0 + a1 * a1 + a2 * a2 + a3 * a3;
	var invDot = dot6 ? 1 / dot6 : 0;
	out[0] = -a0 * invDot;
	out[1] = -a1 * invDot;
	out[2] = -a2 * invDot;
	out[3] = a3 * invDot;
	return out;
});
/** @line 353 */
(function oe(r, n) {
	var e = n[0],
		a = n[1],
		i = n[2],
		x = n[3],
		v = e * e + a * a + i * i + x * x,
		M = v ? 1 / v : 0;
	return ((r[0] = -e * M), (r[1] = -a * M), (r[2] = -i * M), (r[3] = x * M), r);
});
/** @line 378 */
(function conjugate(out, a) {
	out[0] = -a[0];
	out[1] = -a[1];
	out[2] = -a[2];
	out[3] = a[3];
	return out;
});
/** @line 378 */
(function ue(r, n) {
	return ((r[0] = -n[0]), (r[1] = -n[1]), (r[2] = -n[2]), (r[3] = n[3]), r);
});
/** @line 397 */
(function fromMat3(out, m) {
	var fTrace = m[0] + m[4] + m[8];
	var fRoot;
	if (fTrace > 0) {
		fRoot = Math.sqrt(fTrace + 1);
		out[3] = 0.5 * fRoot;
		fRoot = 0.5 / fRoot;
		out[0] = (m[5] - m[7]) * fRoot;
		out[1] = (m[6] - m[2]) * fRoot;
		out[2] = (m[1] - m[3]) * fRoot;
	} else {
		var i = 0;
		if (m[4] > m[0]) i = 1;
		if (m[8] > m[i * 3 + i]) i = 2;
		var j = (i + 1) % 3;
		var k = (i + 2) % 3;
		fRoot = Math.sqrt(m[i * 3 + i] - m[j * 3 + j] - m[k * 3 + k] + 1);
		out[i] = 0.5 * fRoot;
		fRoot = 0.5 / fRoot;
		out[3] = (m[j * 3 + k] - m[k * 3 + j]) * fRoot;
		out[j] = (m[j * 3 + i] + m[i * 3 + j]) * fRoot;
		out[k] = (m[k * 3 + i] + m[i * 3 + k]) * fRoot;
	}
	return out;
});
/** @line 397 */
(function M1(r, n) {
	var e = n[0] + n[4] + n[8],
		a;
	if (e > 0)
		((a = Math.sqrt(e + 1)),
			(r[3] = 0.5 * a),
			(a = 0.5 / a),
			(r[0] = (n[5] - n[7]) * a),
			(r[1] = (n[6] - n[2]) * a),
			(r[2] = (n[1] - n[3]) * a));
	else {
		var i = 0;
		(n[4] > n[0] && (i = 1), n[8] > n[i * 3 + i] && (i = 2));
		var x = (i + 1) % 3,
			v = (i + 2) % 3;
		((a = Math.sqrt(n[i * 3 + i] - n[x * 3 + x] - n[v * 3 + v] + 1)),
			(r[i] = 0.5 * a),
			(a = 0.5 / a),
			(r[3] = (n[x * 3 + v] - n[v * 3 + x]) * a),
			(r[x] = (n[x * 3 + i] + n[i * 3 + x]) * a),
			(r[v] = (n[v * 3 + i] + n[i * 3 + v]) * a));
	}
	return r;
});
/** @line 397 */
(function rP(t, n) {
	var a,
		r = n[0] + n[4] + n[8];
	if (r > 0)
		((a = Math.sqrt(r + 1)),
			(t[3] = 0.5 * a),
			(a = 0.5 / a),
			(t[0] = (n[5] - n[7]) * a),
			(t[1] = (n[6] - n[2]) * a),
			(t[2] = (n[1] - n[3]) * a));
	else {
		var u = 0;
		(n[4] > n[0] && (u = 1), n[8] > n[3 * u + u] && (u = 2));
		var e = (u + 1) % 3,
			o = (u + 2) % 3;
		((a = Math.sqrt(n[3 * u + u] - n[3 * e + e] - n[3 * o + o] + 1)),
			(t[u] = 0.5 * a),
			(a = 0.5 / a),
			(t[3] = (n[3 * e + o] - n[3 * o + e]) * a),
			(t[e] = (n[3 * e + u] + n[3 * u + e]) * a),
			(t[o] = (n[3 * o + u] + n[3 * u + o]) * a));
	}
	return t;
});
/** @line 438 */
(function fromEuler(out, x, y, z) {
	var order = arguments.length > 4 && arguments[4] !== void 0 ? arguments[4] : ANGLE_ORDER;
	var halfToRad = Math.PI / 360;
	x *= halfToRad;
	z *= halfToRad;
	y *= halfToRad;
	var sx = Math.sin(x);
	var cx = Math.cos(x);
	var sy = Math.sin(y);
	var cy = Math.cos(y);
	var sz = Math.sin(z);
	var cz = Math.cos(z);
	switch (order) {
		case "xyz":
			out[0] = sx * cy * cz + cx * sy * sz;
			out[1] = cx * sy * cz - sx * cy * sz;
			out[2] = cx * cy * sz + sx * sy * cz;
			out[3] = cx * cy * cz - sx * sy * sz;
			break;
		case "xzy":
			out[0] = sx * cy * cz - cx * sy * sz;
			out[1] = cx * sy * cz - sx * cy * sz;
			out[2] = cx * cy * sz + sx * sy * cz;
			out[3] = cx * cy * cz + sx * sy * sz;
			break;
		case "yxz":
			out[0] = sx * cy * cz + cx * sy * sz;
			out[1] = cx * sy * cz - sx * cy * sz;
			out[2] = cx * cy * sz - sx * sy * cz;
			out[3] = cx * cy * cz + sx * sy * sz;
			break;
		case "yzx":
			out[0] = sx * cy * cz + cx * sy * sz;
			out[1] = cx * sy * cz + sx * cy * sz;
			out[2] = cx * cy * sz - sx * sy * cz;
			out[3] = cx * cy * cz - sx * sy * sz;
			break;
		case "zxy":
			out[0] = sx * cy * cz - cx * sy * sz;
			out[1] = cx * sy * cz + sx * cy * sz;
			out[2] = cx * cy * sz + sx * sy * cz;
			out[3] = cx * cy * cz - sx * sy * sz;
			break;
		case "zyx":
			out[0] = sx * cy * cz - cx * sy * sz;
			out[1] = cx * sy * cz + sx * cy * sz;
			out[2] = cx * cy * sz - sx * sy * cz;
			out[3] = cx * cy * cz + sx * sy * sz;
			break;
		default:
			throw new Error("Unknown angle order " + order);
	}
	return out;
});
/** @line 438 */
(function ra(r, n, e, a) {
	var i = arguments.length > 4 && arguments[4] !== void 0 ? arguments[4] : xr,
		x = Math.PI / 360;
	((n *= x), (a *= x), (e *= x));
	var v = Math.sin(n),
		M = Math.cos(n),
		s = Math.sin(e),
		c = Math.cos(e),
		f = Math.sin(a),
		t = Math.cos(a);
	switch (i) {
		case "xyz":
			((r[0] = v * c * t + M * s * f),
				(r[1] = M * s * t - v * c * f),
				(r[2] = M * c * f + v * s * t),
				(r[3] = M * c * t - v * s * f));
			break;
		case "xzy":
			((r[0] = v * c * t - M * s * f),
				(r[1] = M * s * t - v * c * f),
				(r[2] = M * c * f + v * s * t),
				(r[3] = M * c * t + v * s * f));
			break;
		case "yxz":
			((r[0] = v * c * t + M * s * f),
				(r[1] = M * s * t - v * c * f),
				(r[2] = M * c * f - v * s * t),
				(r[3] = M * c * t + v * s * f));
			break;
		case "yzx":
			((r[0] = v * c * t + M * s * f),
				(r[1] = M * s * t + v * c * f),
				(r[2] = M * c * f - v * s * t),
				(r[3] = M * c * t - v * s * f));
			break;
		case "zxy":
			((r[0] = v * c * t - M * s * f),
				(r[1] = M * s * t + v * c * f),
				(r[2] = M * c * f + v * s * t),
				(r[3] = M * c * t - v * s * f));
			break;
		case "zyx":
			((r[0] = v * c * t - M * s * f),
				(r[1] = M * s * t + v * c * f),
				(r[2] = M * c * f - v * s * t),
				(r[3] = M * c * t + v * s * f));
			break;
		default:
			throw new Error("Unknown angle order " + i);
	}
	return r;
});
/** @line 438 */
(function rz(t, n, a, r) {
	var u = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : m,
		e = Math.PI / 360;
	((n *= e), (r *= e));
	var o = Math.sin(n),
		i = Math.cos(n),
		s = Math.sin((a *= e)),
		c = Math.cos(a),
		h = Math.sin(r),
		M = Math.cos(r);
	switch (u) {
		case "xyz":
			((t[0] = o * c * M + i * s * h),
				(t[1] = i * s * M - o * c * h),
				(t[2] = i * c * h + o * s * M),
				(t[3] = i * c * M - o * s * h));
			break;
		case "xzy":
			((t[0] = o * c * M - i * s * h),
				(t[1] = i * s * M - o * c * h),
				(t[2] = i * c * h + o * s * M),
				(t[3] = i * c * M + o * s * h));
			break;
		case "yxz":
			((t[0] = o * c * M + i * s * h),
				(t[1] = i * s * M - o * c * h),
				(t[2] = i * c * h - o * s * M),
				(t[3] = i * c * M + o * s * h));
			break;
		case "yzx":
			((t[0] = o * c * M + i * s * h),
				(t[1] = i * s * M + o * c * h),
				(t[2] = i * c * h - o * s * M),
				(t[3] = i * c * M - o * s * h));
			break;
		case "zxy":
			((t[0] = o * c * M - i * s * h),
				(t[1] = i * s * M + o * c * h),
				(t[2] = i * c * h + o * s * M),
				(t[3] = i * c * M - o * s * h));
			break;
		case "zyx":
			((t[0] = o * c * M - i * s * h),
				(t[1] = i * s * M + o * c * h),
				(t[2] = i * c * h - o * s * M),
				(t[3] = i * c * M + o * s * h));
			break;
		default:
			throw Error("Unknown angle order " + u);
	}
	return t;
});
/** @line 499 */
(function str7(a) {
	return "quat(" + a[0] + ", " + a[1] + ", " + a[2] + ", " + a[3] + ")";
});
/** @line 669 */
(function () {
	var tmpvec3 = create5();
	var xUnitVec3 = fromValues5(1, 0, 0);
	var yUnitVec3 = fromValues5(0, 1, 0);
	return function (out, a, b) {
		var dot6 = dot(a, b);
		if (dot6 < -0.999999) {
			cross(tmpvec3, xUnitVec3, a);
			if (len(tmpvec3) < 1e-6) cross(tmpvec3, yUnitVec3, a);
			normalize(tmpvec3, tmpvec3);
			setAxisAngle(out, tmpvec3, Math.PI);
			return out;
		} else if (dot6 > 0.999999) {
			out[0] = 0;
			out[1] = 0;
			out[2] = 0;
			out[3] = 1;
			return out;
		} else {
			cross(tmpvec3, a, b);
			out[0] = tmpvec3[0];
			out[1] = tmpvec3[1];
			out[2] = tmpvec3[2];
			out[3] = 1 + dot6;
			return normalize3(out, out);
		}
	};
});
/** @line 669 */
(function () {
	var r = b(),
		n = H(1, 0, 0),
		e = H(0, 1, 0);
	return function (a, i, x) {
		var v = B(i, x);
		return v < -0.999999
			? (C(r, n, i), pr(r) < 1e-6 && C(r, e, i), tr(r, r), a1(a, r, Math.PI), a)
			: v > 0.999999
				? ((a[0] = 0), (a[1] = 0), (a[2] = 0), (a[3] = 1), a)
				: (C(r, i, x), (a[0] = r[0]), (a[1] = r[1]), (a[2] = r[2]), (a[3] = 1 + v), qr(a, a));
	};
});
/** @line 673 */
(function (out, a, b) {
	var dot6 = dot(a, b);
	if (dot6 < -0.999999) {
		cross(tmpvec3, xUnitVec3, a);
		if (len(tmpvec3) < 1e-6) cross(tmpvec3, yUnitVec3, a);
		normalize(tmpvec3, tmpvec3);
		setAxisAngle(out, tmpvec3, Math.PI);
		return out;
	} else if (dot6 > 0.999999) {
		out[0] = 0;
		out[1] = 0;
		out[2] = 0;
		out[3] = 1;
		return out;
	} else {
		cross(tmpvec3, a, b);
		out[0] = tmpvec3[0];
		out[1] = tmpvec3[1];
		out[2] = tmpvec3[2];
		out[3] = 1 + dot6;
		return normalize3(out, out);
	}
});
/** @line 673 */
(function (a, i, x) {
	var v = B(i, x);
	return v < -0.999999
		? (C(r, n, i), pr(r) < 1e-6 && C(r, e, i), tr(r, r), a1(a, r, Math.PI), a)
		: v > 0.999999
			? ((a[0] = 0), (a[1] = 0), (a[2] = 0), (a[3] = 1), a)
			: (C(r, i, x), (a[0] = r[0]), (a[1] = r[1]), (a[2] = r[2]), (a[3] = 1 + v), qr(a, a));
});
/** @line 673 */
(function (t, n, e) {
	var o = ao(n, e);
	return o < -0.999999
		? (ai(a, r, n), 1e-6 > aD(a) && ai(a, u, n), ae(a, a), rf(t, a, Math.PI), t)
		: o > 0.999999
			? ((t[0] = 0), (t[1] = 0), (t[2] = 0), (t[3] = 1), t)
			: (ai(a, n, e), (t[0] = a[0]), (t[1] = a[1]), (t[2] = a[2]), (t[3] = 1 + o), rX(t, t));
});
/** @line 709 */
(function () {
	var temp1 = create7();
	var temp2 = create7();
	return function (out, a, b, c, d, t) {
		slerp2(temp1, a, d, t);
		slerp2(temp2, b, c, t);
		slerp2(out, temp1, temp2, 2 * t * (1 - t));
		return out;
	};
});
/** @line 709 */
(function () {
	var r = G(),
		n = G();
	return function (e, a, i, x, v, M) {
		return (o(r, a, v, M), o(n, i, x, M), o(e, r, n, 2 * M * (1 - M)), e);
	};
});
/** @line 712 */
(function (out, a, b, c, d, t) {
	slerp2(temp1, a, d, t);
	slerp2(temp2, b, c, t);
	slerp2(out, temp1, temp2, 2 * t * (1 - t));
	return out;
});
/** @line 712 */
(function (e, a, i, x, v, M) {
	return (o(r, a, v, M), o(n, i, x, M), o(e, r, n, 2 * M * (1 - M)), e);
});
/** @line 730 */
(function () {
	var matr = create3();
	return function (out, view, right, up) {
		matr[0] = right[0];
		matr[3] = right[1];
		matr[6] = right[2];
		matr[1] = up[0];
		matr[4] = up[1];
		matr[7] = up[2];
		matr[2] = -view[0];
		matr[5] = -view[1];
		matr[8] = -view[2];
		return normalize3(out, fromMat3(out, matr));
	};
});
/** @line 730 */
(function () {
	var r = sr();
	return function (n, e, a, i) {
		return (
			(r[0] = a[0]),
			(r[3] = a[1]),
			(r[6] = a[2]),
			(r[1] = i[0]),
			(r[4] = i[1]),
			(r[7] = i[2]),
			(r[2] = -e[0]),
			(r[5] = -e[1]),
			(r[8] = -e[2]),
			qr(n, M1(n, r))
		);
	};
});
/** @line 732 */
(function (out, view, right, up) {
	matr[0] = right[0];
	matr[3] = right[1];
	matr[6] = right[2];
	matr[1] = up[0];
	matr[4] = up[1];
	matr[7] = up[2];
	matr[2] = -view[0];
	matr[5] = -view[1];
	matr[8] = -view[2];
	return normalize3(out, fromMat3(out, matr));
});
/** @line 732 */
(function (n, e, a, i) {
	return (
		(r[0] = a[0]),
		(r[3] = a[1]),
		(r[6] = a[2]),
		(r[1] = i[0]),
		(r[4] = i[1]),
		(r[7] = i[2]),
		(r[2] = -e[0]),
		(r[5] = -e[1]),
		(r[8] = -e[2]),
		qr(n, M1(n, r))
	);
});
/**
 * @package gl-matrix
 * @version 3.4.4
 * @source https://unpkg.com/gl-matrix@3.4.4/esm/quat2.js
 * @license MIT
 */
/** @line 18 */
(function create8() {
	var dq = new ARRAY_TYPE(8);
	if (ARRAY_TYPE != Float32Array) {
		dq[0] = 0;
		dq[1] = 0;
		dq[2] = 0;
		dq[4] = 0;
		dq[5] = 0;
		dq[6] = 0;
		dq[7] = 0;
	}
	dq[3] = 1;
	return dq;
});
/** @line 18 */
(function ga() {
	var r = new q(8);
	return (
		q != Float32Array &&
			((r[0] = 0), (r[1] = 0), (r[2] = 0), (r[4] = 0), (r[5] = 0), (r[6] = 0), (r[7] = 0)),
		(r[3] = 1),
		r
	);
});
/** @line 40 */
(function clone8(a) {
	var dq = new ARRAY_TYPE(8);
	dq[0] = a[0];
	dq[1] = a[1];
	dq[2] = a[2];
	dq[3] = a[3];
	dq[4] = a[4];
	dq[5] = a[5];
	dq[6] = a[6];
	dq[7] = a[7];
	return dq;
});
/** @line 40 */
(function ya(r) {
	var n = new q(8);
	return (
		(n[0] = r[0]),
		(n[1] = r[1]),
		(n[2] = r[2]),
		(n[3] = r[3]),
		(n[4] = r[4]),
		(n[5] = r[5]),
		(n[6] = r[6]),
		(n[7] = r[7]),
		n
	);
});
/** @line 67 */
(function fromValues8(x1, y1, z1, w1, x2, y2, z2, w2) {
	var dq = new ARRAY_TYPE(8);
	dq[0] = x1;
	dq[1] = y1;
	dq[2] = z1;
	dq[3] = w1;
	dq[4] = x2;
	dq[5] = y2;
	dq[6] = z2;
	dq[7] = w2;
	return dq;
});
/** @line 67 */
(function ma(r, n, e, a, i, x, v, M) {
	var s = new q(8);
	return (
		(s[0] = r),
		(s[1] = n),
		(s[2] = e),
		(s[3] = a),
		(s[4] = i),
		(s[5] = x),
		(s[6] = v),
		(s[7] = M),
		s
	);
});
/** @line 93 */
(function fromRotationTranslationValues(x1, y1, z1, w1, x2, y2, z2) {
	var dq = new ARRAY_TYPE(8);
	dq[0] = x1;
	dq[1] = y1;
	dq[2] = z1;
	dq[3] = w1;
	var ax = x2 * 0.5,
		ay = y2 * 0.5,
		az = z2 * 0.5;
	dq[4] = ax * w1 + ay * z1 - az * y1;
	dq[5] = ay * w1 + az * x1 - ax * z1;
	dq[6] = az * w1 + ax * y1 - ay * x1;
	dq[7] = -ax * x1 - ay * y1 - az * z1;
	return dq;
});
/** @line 93 */
(function za(r, n, e, a, i, x, v) {
	var M = new q(8);
	((M[0] = r), (M[1] = n), (M[2] = e), (M[3] = a));
	var s = i * 0.5,
		c = x * 0.5,
		f = v * 0.5;
	return (
		(M[4] = s * a + c * e - f * n),
		(M[5] = c * a + f * r - s * e),
		(M[6] = f * a + s * n - c * r),
		(M[7] = -s * r - c * n - f * e),
		M
	);
});
/** @line 93 */
(function r$(t, n, a, r, u, e, o) {
	var i = new v(8);
	((i[0] = t), (i[1] = n), (i[2] = a), (i[3] = r));
	var s = 0.5 * u,
		c = 0.5 * e,
		h = 0.5 * o;
	return (
		(i[4] = s * r + c * a - h * n),
		(i[5] = c * r + h * t - s * a),
		(i[6] = h * r + s * n - c * t),
		(i[7] = -s * t - c * n - h * a),
		i
	);
});
/** @line 118 */
(function fromRotationTranslation2(out, q, t) {
	var ax = t[0] * 0.5,
		ay = t[1] * 0.5,
		az = t[2] * 0.5,
		bx = q[0],
		by = q[1],
		bz = q[2],
		bw = q[3];
	out[0] = bx;
	out[1] = by;
	out[2] = bz;
	out[3] = bw;
	out[4] = ax * bw + ay * bz - az * by;
	out[5] = ay * bw + az * bx - ax * bz;
	out[6] = az * bw + ax * by - ay * bx;
	out[7] = -ax * bx - ay * by - az * bz;
	return out;
});
/** @line 118 */
(function c1(r, n, e) {
	var a = e[0] * 0.5,
		i = e[1] * 0.5,
		x = e[2] * 0.5,
		v = n[0],
		M = n[1],
		s = n[2],
		c = n[3];
	return (
		(r[0] = v),
		(r[1] = M),
		(r[2] = s),
		(r[3] = c),
		(r[4] = a * c + i * s - x * M),
		(r[5] = i * c + x * v - a * s),
		(r[6] = x * c + a * M - i * v),
		(r[7] = -a * v - i * M - x * s),
		r
	);
});
/** @line 118 */
(function r1(t, n, a) {
	var r = 0.5 * a[0],
		u = 0.5 * a[1],
		e = 0.5 * a[2],
		o = n[0],
		i = n[1],
		s = n[2],
		c = n[3];
	return (
		(t[0] = o),
		(t[1] = i),
		(t[2] = s),
		(t[3] = c),
		(t[4] = r * c + u * s - e * i),
		(t[5] = u * c + e * o - r * s),
		(t[6] = e * c + r * i - u * o),
		(t[7] = -r * o - u * i - e * s),
		t
	);
});
/** @line 145 */
(function fromTranslation4(out, t) {
	out[0] = 0;
	out[1] = 0;
	out[2] = 0;
	out[3] = 1;
	out[4] = t[0] * 0.5;
	out[5] = t[1] * 0.5;
	out[6] = t[2] * 0.5;
	out[7] = 0;
	return out;
});
/** @line 145 */
(function Aa(r, n) {
	return (
		(r[0] = 0),
		(r[1] = 0),
		(r[2] = 0),
		(r[3] = 1),
		(r[4] = n[0] * 0.5),
		(r[5] = n[1] * 0.5),
		(r[6] = n[2] * 0.5),
		(r[7] = 0),
		r
	);
});
/** @line 145 */
(function r0(t, n) {
	return (
		(t[0] = 0),
		(t[1] = 0),
		(t[2] = 0),
		(t[3] = 1),
		(t[4] = 0.5 * n[0]),
		(t[5] = 0.5 * n[1]),
		(t[6] = 0.5 * n[2]),
		(t[7] = 0),
		t
	);
});
/** @line 165 */
(function fromRotation5(out, q) {
	out[0] = q[0];
	out[1] = q[1];
	out[2] = q[2];
	out[3] = q[3];
	out[4] = 0;
	out[5] = 0;
	out[6] = 0;
	out[7] = 0;
	return out;
});
/** @line 165 */
(function Ea(r, n) {
	return (
		(r[0] = n[0]),
		(r[1] = n[1]),
		(r[2] = n[2]),
		(r[3] = n[3]),
		(r[4] = 0),
		(r[5] = 0),
		(r[6] = 0),
		(r[7] = 0),
		r
	);
});
/** @line 185 */
(function fromMat42(out, a) {
	var outer = create7();
	getRotation(outer, a);
	var t = new ARRAY_TYPE(3);
	getTranslation(t, a);
	fromRotationTranslation2(out, outer, t);
	return out;
});
/** @line 185 */
(function Pa(r, n) {
	var e = G();
	fr(e, n);
	var a = new q(3);
	return (cr(a, n), c1(r, e, a), r);
});
/** @line 203 */
(function copy8(out, a) {
	out[0] = a[0];
	out[1] = a[1];
	out[2] = a[2];
	out[3] = a[3];
	out[4] = a[4];
	out[5] = a[5];
	out[6] = a[6];
	out[7] = a[7];
	return out;
});
/** @line 203 */
(function f1(r, n) {
	return (
		(r[0] = n[0]),
		(r[1] = n[1]),
		(r[2] = n[2]),
		(r[3] = n[3]),
		(r[4] = n[4]),
		(r[5] = n[5]),
		(r[6] = n[6]),
		(r[7] = n[7]),
		r
	);
});
/** @line 221 */
(function identity6(out) {
	out[0] = 0;
	out[1] = 0;
	out[2] = 0;
	out[3] = 1;
	out[4] = 0;
	out[5] = 0;
	out[6] = 0;
	out[7] = 0;
	return out;
});
/** @line 221 */
(function Ra(r) {
	return (
		(r[0] = 0),
		(r[1] = 0),
		(r[2] = 0),
		(r[3] = 1),
		(r[4] = 0),
		(r[5] = 0),
		(r[6] = 0),
		(r[7] = 0),
		r
	);
});
/** @line 248 */
(function set8(out, x1, y1, z1, w1, x2, y2, z2, w2) {
	out[0] = x1;
	out[1] = y1;
	out[2] = z1;
	out[3] = w1;
	out[4] = x2;
	out[5] = y2;
	out[6] = z2;
	out[7] = w2;
	return out;
});
/** @line 248 */
(function da(r, n, e, a, i, x, v, M, s) {
	return (
		(r[0] = n),
		(r[1] = e),
		(r[2] = a),
		(r[3] = i),
		(r[4] = x),
		(r[5] = v),
		(r[6] = M),
		(r[7] = s),
		r
	);
});
/** @line 274 */
(function getDual(out, a) {
	out[0] = a[4];
	out[1] = a[5];
	out[2] = a[6];
	out[3] = a[7];
	return out;
});
/** @line 274 */
(function qa(r, n) {
	return ((r[0] = n[4]), (r[1] = n[5]), (r[2] = n[6]), (r[3] = n[7]), r);
});
/** @line 300 */
(function setDual(out, q) {
	out[4] = q[0];
	out[5] = q[1];
	out[6] = q[2];
	out[7] = q[3];
	return out;
});
/** @line 300 */
(function Sa(r, n) {
	return ((r[4] = n[0]), (r[5] = n[1]), (r[6] = n[2]), (r[7] = n[3]), r);
});
/** @line 314 */
(function getTranslation2(out, a) {
	var ax = a[4],
		ay = a[5],
		az = a[6],
		aw = a[7],
		bx = -a[0],
		by = -a[1],
		bz = -a[2],
		bw = a[3];
	out[0] = (ax * bw + aw * bx + ay * bz - az * by) * 2;
	out[1] = (ay * bw + aw * by + az * bx - ax * bz) * 2;
	out[2] = (az * bw + aw * bz + ax * by - ay * bx) * 2;
	return out;
});
/** @line 314 */
(function Oa(r, n) {
	var e = n[4],
		a = n[5],
		i = n[6],
		x = n[7],
		v = -n[0],
		M = -n[1],
		s = -n[2],
		c = n[3];
	return (
		(r[0] = (e * c + x * v + a * s - i * M) * 2),
		(r[1] = (a * c + x * M + i * v - e * s) * 2),
		(r[2] = (i * c + x * s + e * M - a * v) * 2),
		r
	);
});
/** @line 337 */
(function translate4(out, a, v) {
	var ax1 = a[0],
		ay1 = a[1],
		az1 = a[2],
		aw1 = a[3],
		bx1 = v[0] * 0.5,
		by1 = v[1] * 0.5,
		bz1 = v[2] * 0.5,
		ax2 = a[4],
		ay2 = a[5],
		az2 = a[6],
		aw2 = a[7];
	out[0] = ax1;
	out[1] = ay1;
	out[2] = az1;
	out[3] = aw1;
	out[4] = aw1 * bx1 + ay1 * bz1 - az1 * by1 + ax2;
	out[5] = aw1 * by1 + az1 * bx1 - ax1 * bz1 + ay2;
	out[6] = aw1 * bz1 + ax1 * by1 - ay1 * bx1 + az2;
	out[7] = -ax1 * bx1 - ay1 * by1 - az1 * bz1 + aw2;
	return out;
});
/** @line 337 */
(function Ia(r, n, e) {
	var a = n[0],
		i = n[1],
		x = n[2],
		v = n[3],
		M = e[0] * 0.5,
		s = e[1] * 0.5,
		c = e[2] * 0.5,
		f = n[4],
		t = n[5],
		p = n[6],
		h = n[7];
	return (
		(r[0] = a),
		(r[1] = i),
		(r[2] = x),
		(r[3] = v),
		(r[4] = v * M + i * c - x * s + f),
		(r[5] = v * s + x * M - a * c + t),
		(r[6] = v * c + a * s - i * M + p),
		(r[7] = -a * M - i * s - x * c + h),
		r
	);
});
/** @line 337 */
(function ua(t, n, a) {
	var r = n[0],
		u = n[1],
		e = n[2],
		o = n[3],
		i = 0.5 * a[0],
		s = 0.5 * a[1],
		c = 0.5 * a[2],
		h = n[4],
		M = n[5],
		f = n[6],
		l = n[7];
	return (
		(t[0] = r),
		(t[1] = u),
		(t[2] = e),
		(t[3] = o),
		(t[4] = o * i + u * c - e * s + h),
		(t[5] = o * s + e * i - r * c + M),
		(t[6] = o * c + r * s - u * i + f),
		(t[7] = -r * i - u * s - e * c + l),
		t
	);
});
/** @line 532 */
(function rotateAroundAxis(out, a, axis, rad) {
	if (Math.abs(rad) < EPSILON) {
		return copy8(out, a);
	}
	var axisLength = Math.sqrt(axis[0] * axis[0] + axis[1] * axis[1] + axis[2] * axis[2]);
	rad = rad * 0.5;
	var s = Math.sin(rad);
	var bx = (s * axis[0]) / axisLength;
	var by = (s * axis[1]) / axisLength;
	var bz = (s * axis[2]) / axisLength;
	var bw = Math.cos(rad);
	var ax1 = a[0],
		ay1 = a[1],
		az1 = a[2],
		aw1 = a[3];
	out[0] = ax1 * bw + aw1 * bx + ay1 * bz - az1 * by;
	out[1] = ay1 * bw + aw1 * by + az1 * bx - ax1 * bz;
	out[2] = az1 * bw + aw1 * bz + ax1 * by - ay1 * bx;
	out[3] = aw1 * bw - ax1 * bx - ay1 * by - az1 * bz;
	var ax = a[4],
		ay = a[5],
		az = a[6],
		aw = a[7];
	out[4] = ax * bw + aw * bx + ay * bz - az * by;
	out[5] = ay * bw + aw * by + az * bx - ax * bz;
	out[6] = az * bw + aw * bz + ax * by - ay * bx;
	out[7] = aw * bw - ax * bx - ay * by - az * bz;
	return out;
});
/** @line 532 */
(function Va(r, n, e, a) {
	if (Math.abs(a) < z) return f1(r, n);
	var i = Math.sqrt(e[0] * e[0] + e[1] * e[1] + e[2] * e[2]);
	a = a * 0.5;
	var x = Math.sin(a),
		v = (x * e[0]) / i,
		M = (x * e[1]) / i,
		s = (x * e[2]) / i,
		c = Math.cos(a),
		f = n[0],
		t = n[1],
		p = n[2],
		h = n[3];
	((r[0] = f * c + h * v + t * s - p * M),
		(r[1] = t * c + h * M + p * v - f * s),
		(r[2] = p * c + h * s + f * M - t * v),
		(r[3] = h * c - f * v - t * M - p * s));
	var g = n[4],
		y = n[5],
		l = n[6],
		m = n[7];
	return (
		(r[4] = g * c + m * v + y * s - l * M),
		(r[5] = y * c + m * M + l * v - g * s),
		(r[6] = l * c + m * s + g * M - y * v),
		(r[7] = m * c - g * v - y * M - l * s),
		r
	);
});
/** @line 532 */
(function us(t, n, a, r) {
	if (Math.abs(r) < l) return r5(t, n);
	var u = Math.sqrt(a[0] * a[0] + a[1] * a[1] + a[2] * a[2]),
		e = Math.sin((r *= 0.5)),
		o = (e * a[0]) / u,
		i = (e * a[1]) / u,
		s = (e * a[2]) / u,
		c = Math.cos(r),
		h = n[0],
		M = n[1],
		f = n[2],
		v = n[3];
	((t[0] = h * c + v * o + M * s - f * i),
		(t[1] = M * c + v * i + f * o - h * s),
		(t[2] = f * c + v * s + h * i - M * o),
		(t[3] = v * c - h * o - M * i - f * s));
	var b = n[4],
		m = n[5],
		d = n[6],
		x = n[7];
	return (
		(t[4] = b * c + x * o + m * s - d * i),
		(t[5] = m * c + x * i + d * o - b * s),
		(t[6] = d * c + x * s + b * i - m * o),
		(t[7] = x * c - b * o - m * i - d * s),
		t
	);
});
/** @line 572 */
(function add8(out, a, b) {
	out[0] = a[0] + b[0];
	out[1] = a[1] + b[1];
	out[2] = a[2] + b[2];
	out[3] = a[3] + b[3];
	out[4] = a[4] + b[4];
	out[5] = a[5] + b[5];
	out[6] = a[6] + b[6];
	out[7] = a[7] + b[7];
	return out;
});
/** @line 572 */
(function Za(r, n, e) {
	return (
		(r[0] = n[0] + e[0]),
		(r[1] = n[1] + e[1]),
		(r[2] = n[2] + e[2]),
		(r[3] = n[3] + e[3]),
		(r[4] = n[4] + e[4]),
		(r[5] = n[5] + e[5]),
		(r[6] = n[6] + e[6]),
		(r[7] = n[7] + e[7]),
		r
	);
});
/** @line 592 */
(function multiply8(out, a, b) {
	var ax0 = a[0],
		ay0 = a[1],
		az0 = a[2],
		aw0 = a[3],
		bx1 = b[4],
		by1 = b[5],
		bz1 = b[6],
		bw1 = b[7],
		ax1 = a[4],
		ay1 = a[5],
		az1 = a[6],
		aw1 = a[7],
		bx0 = b[0],
		by0 = b[1],
		bz0 = b[2],
		bw0 = b[3];
	out[0] = ax0 * bw0 + aw0 * bx0 + ay0 * bz0 - az0 * by0;
	out[1] = ay0 * bw0 + aw0 * by0 + az0 * bx0 - ax0 * bz0;
	out[2] = az0 * bw0 + aw0 * bz0 + ax0 * by0 - ay0 * bx0;
	out[3] = aw0 * bw0 - ax0 * bx0 - ay0 * by0 - az0 * bz0;
	out[4] =
		ax0 * bw1 + aw0 * bx1 + ay0 * bz1 - az0 * by1 + ax1 * bw0 + aw1 * bx0 + ay1 * bz0 - az1 * by0;
	out[5] =
		ay0 * bw1 + aw0 * by1 + az0 * bx1 - ax0 * bz1 + ay1 * bw0 + aw1 * by0 + az1 * bx0 - ax1 * bz0;
	out[6] =
		az0 * bw1 + aw0 * bz1 + ax0 * by1 - ay0 * bx1 + az1 * bw0 + aw1 * bz0 + ax1 * by0 - ay1 * bx0;
	out[7] =
		aw0 * bw1 - ax0 * bx1 - ay0 * by1 - az0 * bz1 + aw1 * bw0 - ax1 * bx0 - ay1 * by0 - az1 * bz0;
	return out;
});
/** @line 592 */
(function t1(r, n, e) {
	var a = n[0],
		i = n[1],
		x = n[2],
		v = n[3],
		M = e[4],
		s = e[5],
		c = e[6],
		f = e[7],
		t = n[4],
		p = n[5],
		h = n[6],
		g = n[7],
		y = e[0],
		l = e[1],
		m = e[2],
		P = e[3];
	return (
		(r[0] = a * P + v * y + i * m - x * l),
		(r[1] = i * P + v * l + x * y - a * m),
		(r[2] = x * P + v * m + a * l - i * y),
		(r[3] = v * P - a * y - i * l - x * m),
		(r[4] = a * f + v * M + i * c - x * s + t * P + g * y + p * m - h * l),
		(r[5] = i * f + v * s + x * M - a * c + p * P + g * l + h * y - t * m),
		(r[6] = x * f + v * c + a * s - i * M + h * P + g * m + t * l - p * y),
		(r[7] = v * f - a * M - i * s - x * c + g * P - t * y - p * l - h * m),
		r
	);
});
/** @line 635 */
(function scale8(out, a, b) {
	out[0] = a[0] * b;
	out[1] = a[1] * b;
	out[2] = a[2] * b;
	out[3] = a[3] * b;
	out[4] = a[4] * b;
	out[5] = a[5] * b;
	out[6] = a[6] * b;
	out[7] = a[7] * b;
	return out;
});
/** @line 635 */
(function _a(r, n, e) {
	return (
		(r[0] = n[0] * e),
		(r[1] = n[1] * e),
		(r[2] = n[2] * e),
		(r[3] = n[3] * e),
		(r[4] = n[4] * e),
		(r[5] = n[5] * e),
		(r[6] = n[6] * e),
		(r[7] = n[7] * e),
		r
	);
});
/** @line 667 */
(function lerp4(out, a, b, t) {
	var mt = 1 - t;
	if (dot4(a, b) < 0) t = -t;
	out[0] = a[0] * mt + b[0] * t;
	out[1] = a[1] * mt + b[1] * t;
	out[2] = a[2] * mt + b[2] * t;
	out[3] = a[3] * mt + b[3] * t;
	out[4] = a[4] * mt + b[4] * t;
	out[5] = a[5] * mt + b[5] * t;
	out[6] = a[6] * mt + b[6] * t;
	out[7] = a[7] * mt + b[7] * t;
	return out;
});
/** @line 667 */
(function Xa(r, n, e, a) {
	var i = 1 - a;
	return (
		p1(n, e) < 0 && (a = -a),
		(r[0] = n[0] * i + e[0] * a),
		(r[1] = n[1] * i + e[1] * a),
		(r[2] = n[2] * i + e[2] * a),
		(r[3] = n[3] * i + e[3] * a),
		(r[4] = n[4] * i + e[4] * a),
		(r[5] = n[5] * i + e[5] * a),
		(r[6] = n[6] * i + e[6] * a),
		(r[7] = n[7] * i + e[7] * a),
		r
	);
});
/** @line 667 */
(function uv(t, n, a, r) {
	var u = 1 - r;
	return (
		0 > ul(n, a) && (r = -r),
		(t[0] = n[0] * u + a[0] * r),
		(t[1] = n[1] * u + a[1] * r),
		(t[2] = n[2] * u + a[2] * r),
		(t[3] = n[3] * u + a[3] * r),
		(t[4] = n[4] * u + a[4] * r),
		(t[5] = n[5] * u + a[5] * r),
		(t[6] = n[6] * u + a[6] * r),
		(t[7] = n[7] * u + a[7] * r),
		t
	);
});
/** @line 688 */
(function invert6(out, a) {
	var sqlen = squaredLength4(a);
	out[0] = -a[0] / sqlen;
	out[1] = -a[1] / sqlen;
	out[2] = -a[2] / sqlen;
	out[3] = a[3] / sqlen;
	out[4] = -a[4] / sqlen;
	out[5] = -a[5] / sqlen;
	out[6] = -a[6] / sqlen;
	out[7] = a[7] / sqlen;
	return out;
});
/** @line 688 */
(function Ba(r, n) {
	var e = ir(n);
	return (
		(r[0] = -n[0] / e),
		(r[1] = -n[1] / e),
		(r[2] = -n[2] / e),
		(r[3] = n[3] / e),
		(r[4] = -n[4] / e),
		(r[5] = -n[5] / e),
		(r[6] = -n[6] / e),
		(r[7] = n[7] / e),
		r
	);
});
/** @line 709 */
(function conjugate2(out, a) {
	out[0] = -a[0];
	out[1] = -a[1];
	out[2] = -a[2];
	out[3] = a[3];
	out[4] = -a[4];
	out[5] = -a[5];
	out[6] = -a[6];
	out[7] = a[7];
	return out;
});
/** @line 709 */
(function Ca(r, n) {
	return (
		(r[0] = -n[0]),
		(r[1] = -n[1]),
		(r[2] = -n[2]),
		(r[3] = n[3]),
		(r[4] = -n[4]),
		(r[5] = -n[5]),
		(r[6] = -n[6]),
		(r[7] = n[7]),
		r
	);
});
/** @line 759 */
(function normalize4(out, a) {
	var magnitude = squaredLength4(a);
	if (magnitude > 0) {
		magnitude = Math.sqrt(magnitude);
		var a0 = a[0] / magnitude;
		var a1 = a[1] / magnitude;
		var a2 = a[2] / magnitude;
		var a3 = a[3] / magnitude;
		var b0 = a[4];
		var b1 = a[5];
		var b2 = a[6];
		var b3 = a[7];
		var a_dot_b = a0 * b0 + a1 * b1 + a2 * b2 + a3 * b3;
		out[0] = a0;
		out[1] = a1;
		out[2] = a2;
		out[3] = a3;
		out[4] = (b0 - a0 * a_dot_b) / magnitude;
		out[5] = (b1 - a1 * a_dot_b) / magnitude;
		out[6] = (b2 - a2 * a_dot_b) / magnitude;
		out[7] = (b3 - a3 * a_dot_b) / magnitude;
	}
	return out;
});
/** @line 759 */
(function Ua(r, n) {
	var e = ir(n);
	if (e > 0) {
		e = Math.sqrt(e);
		var a = n[0] / e,
			i = n[1] / e,
			x = n[2] / e,
			v = n[3] / e,
			M = n[4],
			s = n[5],
			c = n[6],
			f = n[7],
			t = a * M + i * s + x * c + v * f;
		((r[0] = a),
			(r[1] = i),
			(r[2] = x),
			(r[3] = v),
			(r[4] = (M - a * t) / e),
			(r[5] = (s - i * t) / e),
			(r[6] = (c - x * t) / e),
			(r[7] = (f - v * t) / e));
	}
	return r;
});
/** @line 790 */
(function str8(a) {
	return (
		"quat2(" +
		a[0] +
		", " +
		a[1] +
		", " +
		a[2] +
		", " +
		a[3] +
		", " +
		a[4] +
		", " +
		a[5] +
		", " +
		a[6] +
		", " +
		a[7] +
		")"
	);
});
/** @line 801 */
(function exactEquals8(a, b) {
	return (
		a[0] === b[0] &&
		a[1] === b[1] &&
		a[2] === b[2] &&
		a[3] === b[3] &&
		a[4] === b[4] &&
		a[5] === b[5] &&
		a[6] === b[6] &&
		a[7] === b[7]
	);
});
/** @line 812 */
(function equals9(a, b) {
	var a0 = a[0],
		a1 = a[1],
		a2 = a[2],
		a3 = a[3],
		a4 = a[4],
		a5 = a[5],
		a6 = a[6],
		a7 = a[7];
	var b0 = b[0],
		b1 = b[1],
		b2 = b[2],
		b3 = b[3],
		b4 = b[4],
		b5 = b[5],
		b6 = b[6],
		b7 = b[7];
	return (
		Math.abs(a0 - b0) <= EPSILON * Math.max(1, Math.abs(a0), Math.abs(b0)) &&
		Math.abs(a1 - b1) <= EPSILON * Math.max(1, Math.abs(a1), Math.abs(b1)) &&
		Math.abs(a2 - b2) <= EPSILON * Math.max(1, Math.abs(a2), Math.abs(b2)) &&
		Math.abs(a3 - b3) <= EPSILON * Math.max(1, Math.abs(a3), Math.abs(b3)) &&
		Math.abs(a4 - b4) <= EPSILON * Math.max(1, Math.abs(a4), Math.abs(b4)) &&
		Math.abs(a5 - b5) <= EPSILON * Math.max(1, Math.abs(a5), Math.abs(b5)) &&
		Math.abs(a6 - b6) <= EPSILON * Math.max(1, Math.abs(a6), Math.abs(b6)) &&
		Math.abs(a7 - b7) <= EPSILON * Math.max(1, Math.abs(a7), Math.abs(b7))
	);
});
/** @line 812 */
(function Ja(r, n) {
	var e = r[0],
		a = r[1],
		i = r[2],
		x = r[3],
		v = r[4],
		M = r[5],
		s = r[6],
		c = r[7],
		f = n[0],
		t = n[1],
		p = n[2],
		h = n[3],
		g = n[4],
		y = n[5],
		l = n[6],
		m = n[7];
	return (
		Math.abs(e - f) <= z * Math.max(1, Math.abs(e), Math.abs(f)) &&
		Math.abs(a - t) <= z * Math.max(1, Math.abs(a), Math.abs(t)) &&
		Math.abs(i - p) <= z * Math.max(1, Math.abs(i), Math.abs(p)) &&
		Math.abs(x - h) <= z * Math.max(1, Math.abs(x), Math.abs(h)) &&
		Math.abs(v - g) <= z * Math.max(1, Math.abs(v), Math.abs(g)) &&
		Math.abs(M - y) <= z * Math.max(1, Math.abs(M), Math.abs(y)) &&
		Math.abs(s - l) <= z * Math.max(1, Math.abs(s), Math.abs(l)) &&
		Math.abs(c - m) <= z * Math.max(1, Math.abs(c), Math.abs(m))
	);
});
/**
 * @package gl-matrix
 * @version 3.4.4
 * @source https://unpkg.com/gl-matrix@3.4.4/esm/vec2.js
 * @license MIT
 */
/** @line 13 */
(function create9() {
	var out = new ARRAY_TYPE(2);
	if (ARRAY_TYPE != Float32Array) {
		out[0] = 0;
		out[1] = 0;
	}
	return out;
});
/** @line 13 */
(function l1() {
	var r = new q(2);
	return (q != Float32Array && ((r[0] = 0), (r[1] = 0)), r);
});
/** @line 28 */
(function clone9(a) {
	var out = new ARRAY_TYPE(2);
	out[0] = a[0];
	out[1] = a[1];
	return out;
});
/** @line 28 */
(function Wa(r) {
	var n = new q(2);
	return ((n[0] = r[0]), (n[1] = r[1]), n);
});
/** @line 84 */
(function add9(out, a, b) {
	out[0] = a[0] + b[0];
	out[1] = a[1] + b[1];
	return out;
});
/** @line 84 */
(function oa(r, n, e) {
	return ((r[0] = n[0] + e[0]), (r[1] = n[1] + e[1]), r);
});
/** @line 98 */
(function subtract7(out, a, b) {
	out[0] = a[0] - b[0];
	out[1] = a[1] - b[1];
	return out;
});
/** @line 98 */
(function g1(r, n, e) {
	return ((r[0] = n[0] - e[0]), (r[1] = n[1] - e[1]), r);
});
/** @line 112 */
(function multiply9(out, a, b) {
	out[0] = a[0] * b[0];
	out[1] = a[1] * b[1];
	return out;
});
/** @line 112 */
(function y1(r, n, e) {
	return ((r[0] = n[0] * e[0]), (r[1] = n[1] * e[1]), r);
});
/** @line 126 */
(function divide3(out, a, b) {
	out[0] = a[0] / b[0];
	out[1] = a[1] / b[1];
	return out;
});
/** @line 126 */
(function m1(r, n, e) {
	return ((r[0] = n[0] / e[0]), (r[1] = n[1] / e[1]), r);
});
/** @line 139 */
(function ceil3(out, a) {
	out[0] = Math.ceil(a[0]);
	out[1] = Math.ceil(a[1]);
	return out;
});
/** @line 139 */
(function ua(r, n) {
	return ((r[0] = Math.ceil(n[0])), (r[1] = Math.ceil(n[1])), r);
});
/** @line 152 */
(function floor3(out, a) {
	out[0] = Math.floor(a[0]);
	out[1] = Math.floor(a[1]);
	return out;
});
/** @line 152 */
(function r2(r, n) {
	return ((r[0] = Math.floor(n[0])), (r[1] = Math.floor(n[1])), r);
});
/** @line 166 */
(function min3(out, a, b) {
	out[0] = Math.min(a[0], b[0]);
	out[1] = Math.min(a[1], b[1]);
	return out;
});
/** @line 166 */
(function n2(r, n, e) {
	return ((r[0] = Math.min(n[0], e[0])), (r[1] = Math.min(n[1], e[1])), r);
});
/** @line 180 */
(function max3(out, a, b) {
	out[0] = Math.max(a[0], b[0]);
	out[1] = Math.max(a[1], b[1]);
	return out;
});
/** @line 180 */
(function e2(r, n, e) {
	return ((r[0] = Math.max(n[0], e[0])), (r[1] = Math.max(n[1], e[1])), r);
});
/** @line 222 */
(function scaleAndAdd3(out, a, b, scale10) {
	out[0] = a[0] + b[0] * scale10;
	out[1] = a[1] + b[1] * scale10;
	return out;
});
/** @line 222 */
(function x2(r, n, e, a) {
	return ((r[0] = n[0] + e[0] * a), (r[1] = n[1] + e[1] * a), r);
});
/** @line 235 */
(function distance3(a, b) {
	var x = b[0] - a[0],
		y = b[1] - a[1];
	return Math.sqrt(x * x + y * y);
});
/** @line 248 */
(function squaredDistance3(a, b) {
	var x = b[0] - a[0],
		y = b[1] - a[1];
	return x * x + y * y;
});
/** @line 311 */
(function normalize5(out, a) {
	var x = a[0],
		y = a[1];
	var len6 = x * x + y * y;
	if (len6 > 0) {
		len6 = 1 / Math.sqrt(len6);
	}
	out[0] = a[0] * len6;
	out[1] = a[1] * len6;
	return out;
});
/** @line 311 */
(function s2(r, n) {
	var e = n[0],
		a = n[1],
		i = e * e + a * a;
	return (i > 0 && (i = 1 / Math.sqrt(i)), (r[0] = n[0] * i), (r[1] = n[1] * i), r);
});
/** @line 344 */
(function cross3(out, a, b) {
	var z = a[0] * b[1] - a[1] * b[0];
	out[0] = out[1] = 0;
	out[2] = z;
	return out;
});
/** @line 344 */
(function f2(r, n, e) {
	var a = n[0] * e[1] - n[1] * e[0];
	return ((r[0] = r[1] = 0), (r[2] = a), r);
});
/** @line 360 */
(function lerp5(out, a, b, t) {
	var ax = a[0],
		ay = a[1];
	out[0] = ax + t * (b[0] - ax);
	out[1] = ay + t * (b[1] - ay);
	return out;
});
/** @line 360 */
(function t2(r, n, e, a) {
	var i = n[0],
		x = n[1];
	return ((r[0] = i + a * (e[0] - i)), (r[1] = x + a * (e[1] - x)), r);
});
/** @line 375 */
(function random4(out, scale10) {
	scale10 = scale10 === void 0 ? 1 : scale10;
	var r = RANDOM() * 2 * Math.PI;
	out[0] = Math.cos(r) * scale10;
	out[1] = Math.sin(r) * scale10;
	return out;
});
/** @line 375 */
(function p2(r, n) {
	n = n === void 0 ? 1 : n;
	var e = D() * 2 * Math.PI;
	return ((r[0] = Math.cos(e) * n), (r[1] = Math.sin(e) * n), r);
});
/** @line 375 */
(function uK(t, n) {
	n = void 0 === n ? 1 : n;
	var a = 2 * b() * Math.PI;
	return ((t[0] = Math.cos(a) * n), (t[1] = Math.sin(a) * n), t);
});
/** @line 391 */
(function transformMat2(out, a, m) {
	var x = a[0],
		y = a[1];
	out[0] = m[0] * x + m[2] * y;
	out[1] = m[1] * x + m[3] * y;
	return out;
});
/** @line 391 */
(function h2(r, n, e) {
	var a = n[0],
		i = n[1];
	return ((r[0] = e[0] * a + e[2] * i), (r[1] = e[1] * a + e[3] * i), r);
});
/** @line 407 */
(function transformMat2d(out, a, m) {
	var x = a[0],
		y = a[1];
	out[0] = m[0] * x + m[2] * y + m[4];
	out[1] = m[1] * x + m[3] * y + m[5];
	return out;
});
/** @line 407 */
(function l2(r, n, e) {
	var a = n[0],
		i = n[1];
	return ((r[0] = e[0] * a + e[2] * i + e[4]), (r[1] = e[1] * a + e[3] * i + e[5]), r);
});
/** @line 424 */
(function transformMat32(out, a, m) {
	var x = a[0],
		y = a[1];
	out[0] = m[0] * x + m[3] * y + m[6];
	out[1] = m[1] * x + m[4] * y + m[7];
	return out;
});
/** @line 424 */
(function g2(r, n, e) {
	var a = n[0],
		i = n[1];
	return ((r[0] = e[0] * a + e[3] * i + e[6]), (r[1] = e[1] * a + e[4] * i + e[7]), r);
});
/** @line 442 */
(function transformMat43(out, a, m) {
	var x = a[0];
	var y = a[1];
	out[0] = m[0] * x + m[4] * y + m[12];
	out[1] = m[1] * x + m[5] * y + m[13];
	return out;
});
/** @line 442 */
(function y2(r, n, e) {
	var a = n[0],
		i = n[1];
	return ((r[0] = e[0] * a + e[4] * i + e[12]), (r[1] = e[1] * a + e[5] * i + e[13]), r);
});
/** @line 458 */
(function rotate5(out, a, b, rad) {
	var p0 = a[0] - b[0],
		p1 = a[1] - b[1],
		sinC = Math.sin(rad),
		cosC = Math.cos(rad);
	out[0] = p0 * cosC - p1 * sinC + b[0];
	out[1] = p0 * sinC + p1 * cosC + b[1];
	return out;
});
/** @line 458 */
(function m2(r, n, e, a) {
	var i = n[0] - e[0],
		x = n[1] - e[1],
		v = Math.sin(a),
		M = Math.cos(a);
	return ((r[0] = i * M - x * v + e[0]), (r[1] = i * v + x * M + e[1]), r);
});
/** @line 477 */
(function angle2(a, b) {
	var ax = a[0],
		ay = a[1],
		bx = b[0],
		by = b[1];
	return Math.abs(Math.atan2(ay * bx - ax * by, ax * bx + ay * by));
});
/** @line 492 */
(function signedAngle(a, b) {
	var ax = a[0],
		ay = a[1],
		bx = b[0],
		by = b[1];
	return Math.atan2(ax * by - ay * bx, ax * bx + ay * by);
});
/** @line 540 */
(function equals10(a, b) {
	var a0 = a[0],
		a1 = a[1];
	var b0 = b[0],
		b1 = b[1];
	return (
		Math.abs(a0 - b0) <= EPSILON * Math.max(1, Math.abs(a0), Math.abs(b0)) &&
		Math.abs(a1 - b1) <= EPSILON * Math.max(1, Math.abs(a1), Math.abs(b1))
	);
});
/** @line 540 */
(function d2(r, n) {
	var e = r[0],
		a = r[1],
		i = n[0],
		x = n[1];
	return (
		Math.abs(e - i) <= z * Math.max(1, Math.abs(e), Math.abs(i)) &&
		Math.abs(a - x) <= z * Math.max(1, Math.abs(a), Math.abs(x))
	);
});
/** @line 602 */
(function () {
	var vec = create9();
	return function (a, stride, offset, count, fn, arg) {
		var i, l;
		if (!stride) {
			stride = 2;
		}
		if (!offset) {
			offset = 0;
		}
		if (count) {
			l = Math.min(count * stride + offset, a.length);
		} else {
			l = a.length;
		}
		for (i = offset; i < l; i += stride) {
			vec[0] = a[i];
			vec[1] = a[i + 1];
			fn(vec, vec, arg);
			a[i] = vec[0];
			a[i + 1] = vec[1];
		}
		return a;
	};
});
/** @line 602 */
(function () {
	var r = l1();
	return function (n, e, a, i, x, v) {
		var M, s;
		for (
			e || (e = 2), a || (a = 0), i ? (s = Math.min(i * e + a, n.length)) : (s = n.length), M = a;
			M < s;
			M += e
		)
			((r[0] = n[M]), (r[1] = n[M + 1]), x(r, r, v), (n[M] = r[0]), (n[M + 1] = r[1]));
		return n;
	};
});
/** @line 604 */
(function (a, stride, offset, count, fn, arg) {
	var i, l;
	if (!stride) {
		stride = 2;
	}
	if (!offset) {
		offset = 0;
	}
	if (count) {
		l = Math.min(count * stride + offset, a.length);
	} else {
		l = a.length;
	}
	for (i = offset; i < l; i += stride) {
		vec[0] = a[i];
		vec[1] = a[i + 1];
		fn(vec, vec, arg);
		a[i] = vec[0];
		a[i + 1] = vec[1];
	}
	return a;
});
/** @line 604 */
(function (n, e, a, i, x, v) {
	var M, s;
	for (
		e || (e = 2), a || (a = 0), i ? (s = Math.min(i * e + a, n.length)) : (s = n.length), M = a;
		M < s;
		M += e
	)
		((r[0] = n[M]), (r[1] = n[M + 1]), x(r, r, v), (n[M] = r[0]), (n[M + 1] = r[1]));
	return n;
});
/** @line 604 */
(function (t, n, a, r, u, e) {
	var o, i;
	for (
		n || (n = 2), a || (a = 0), i = r ? Math.min(r * n + a, t.length) : t.length, o = a;
		o < i;
		o += n
	)
		((s[0] = t[o]), (s[1] = t[o + 1]), u(s, s, e), (t[o] = s[0]), (t[o + 1] = s[1]));
	return t;
});
/**
 * @package gl-matrix
 * @version 3.4.4
 * @source https://unpkg.com/gl-matrix@3.4.4/esm/vec3.js
 * @license MIT
 */
/** @line 13 */
(function create5() {
	var out = new ARRAY_TYPE(3);
	if (ARRAY_TYPE != Float32Array) {
		out[0] = 0;
		out[1] = 0;
		out[2] = 0;
	}
	return out;
});
/** @line 13 */
(function b() {
	var r = new q(3);
	return (q != Float32Array && ((r[0] = 0), (r[1] = 0), (r[2] = 0)), r);
});
/** @line 29 */
(function clone5(a) {
	var out = new ARRAY_TYPE(3);
	out[0] = a[0];
	out[1] = a[1];
	out[2] = a[2];
	return out;
});
/** @line 29 */
(function Cn(r) {
	var n = new q(3);
	return ((n[0] = r[0]), (n[1] = r[1]), (n[2] = r[2]), n);
});
/** @line 43 */
(function length(a) {
	var x = a[0];
	var y = a[1];
	var z = a[2];
	return Math.sqrt(x * x + y * y + z * z);
});
/** @line 43 */
(function Ur(r) {
	var n = r[0],
		e = r[1],
		a = r[2];
	return Math.sqrt(n * n + e * e + a * a);
});
/** @line 58 */
(function fromValues5(x, y, z) {
	var out = new ARRAY_TYPE(3);
	out[0] = x;
	out[1] = y;
	out[2] = z;
	return out;
});
/** @line 58 */
(function H(r, n, e) {
	var a = new q(3);
	return ((a[0] = r), (a[1] = n), (a[2] = e), a);
});
/** @line 73 */
(function copy5(out, a) {
	out[0] = a[0];
	out[1] = a[1];
	out[2] = a[2];
	return out;
});
/** @line 73 */
(function Gn(r, n) {
	return ((r[0] = n[0]), (r[1] = n[1]), (r[2] = n[2]), r);
});
/** @line 104 */
(function add5(out, a, b) {
	out[0] = a[0] + b[0];
	out[1] = a[1] + b[1];
	out[2] = a[2] + b[2];
	return out;
});
/** @line 104 */
(function Un(r, n, e) {
	return ((r[0] = n[0] + e[0]), (r[1] = n[1] + e[1]), (r[2] = n[2] + e[2]), r);
});
/** @line 119 */
(function subtract5(out, a, b) {
	out[0] = a[0] - b[0];
	out[1] = a[1] - b[1];
	out[2] = a[2] - b[2];
	return out;
});
/** @line 119 */
(function br(r, n, e) {
	return ((r[0] = n[0] - e[0]), (r[1] = n[1] - e[1]), (r[2] = n[2] - e[2]), r);
});
/** @line 134 */
(function multiply5(out, a, b) {
	out[0] = a[0] * b[0];
	out[1] = a[1] * b[1];
	out[2] = a[2] * b[2];
	return out;
});
/** @line 134 */
(function Hr(r, n, e) {
	return ((r[0] = n[0] * e[0]), (r[1] = n[1] * e[1]), (r[2] = n[2] * e[2]), r);
});
/** @line 149 */
(function divide(out, a, b) {
	out[0] = a[0] / b[0];
	out[1] = a[1] / b[1];
	out[2] = a[2] / b[2];
	return out;
});
/** @line 149 */
(function Jr(r, n, e) {
	return ((r[0] = n[0] / e[0]), (r[1] = n[1] / e[1]), (r[2] = n[2] / e[2]), r);
});
/** @line 163 */
(function ceil(out, a) {
	out[0] = Math.ceil(a[0]);
	out[1] = Math.ceil(a[1]);
	out[2] = Math.ceil(a[2]);
	return out;
});
/** @line 163 */
(function bn(r, n) {
	return ((r[0] = Math.ceil(n[0])), (r[1] = Math.ceil(n[1])), (r[2] = Math.ceil(n[2])), r);
});
/** @line 177 */
(function floor(out, a) {
	out[0] = Math.floor(a[0]);
	out[1] = Math.floor(a[1]);
	out[2] = Math.floor(a[2]);
	return out;
});
/** @line 177 */
(function Hn(r, n) {
	return ((r[0] = Math.floor(n[0])), (r[1] = Math.floor(n[1])), (r[2] = Math.floor(n[2])), r);
});
/** @line 192 */
(function min(out, a, b) {
	out[0] = Math.min(a[0], b[0]);
	out[1] = Math.min(a[1], b[1]);
	out[2] = Math.min(a[2], b[2]);
	return out;
});
/** @line 192 */
(function Jn(r, n, e) {
	return (
		(r[0] = Math.min(n[0], e[0])), (r[1] = Math.min(n[1], e[1])), (r[2] = Math.min(n[2], e[2])), r
	);
});
/** @line 207 */
(function max(out, a, b) {
	out[0] = Math.max(a[0], b[0]);
	out[1] = Math.max(a[1], b[1]);
	out[2] = Math.max(a[2], b[2]);
	return out;
});
/** @line 207 */
(function Wn(r, n, e) {
	return (
		(r[0] = Math.max(n[0], e[0])), (r[1] = Math.max(n[1], e[1])), (r[2] = Math.max(n[2], e[2])), r
	);
});
/** @line 221 */
(function round2(out, a) {
	out[0] = round(a[0]);
	out[1] = round(a[1]);
	out[2] = round(a[2]);
	return out;
});
/** @line 221 */
(function jn(r, n) {
	return ((r[0] = F(n[0])), (r[1] = F(n[1])), (r[2] = F(n[2])), r);
});
/** @line 236 */
(function scale5(out, a, b) {
	out[0] = a[0] * b;
	out[1] = a[1] * b;
	out[2] = a[2] * b;
	return out;
});
/** @line 236 */
(function Kn(r, n, e) {
	return ((r[0] = n[0] * e), (r[1] = n[1] * e), (r[2] = n[2] * e), r);
});
/** @line 252 */
(function scaleAndAdd(out, a, b, scale10) {
	out[0] = a[0] + b[0] * scale10;
	out[1] = a[1] + b[1] * scale10;
	out[2] = a[2] + b[2] * scale10;
	return out;
});
/** @line 252 */
(function $n(r, n, e, a) {
	return ((r[0] = n[0] + e[0] * a), (r[1] = n[1] + e[1] * a), (r[2] = n[2] + e[2] * a), r);
});
/** @line 266 */
(function distance(a, b) {
	var x = b[0] - a[0];
	var y = b[1] - a[1];
	var z = b[2] - a[2];
	return Math.sqrt(x * x + y * y + z * z);
});
/** @line 266 */
(function Wr(r, n) {
	var e = n[0] - r[0],
		a = n[1] - r[1],
		i = n[2] - r[2];
	return Math.sqrt(e * e + a * a + i * i);
});
/** @line 280 */
(function squaredDistance(a, b) {
	var x = b[0] - a[0];
	var y = b[1] - a[1];
	var z = b[2] - a[2];
	return x * x + y * y + z * z;
});
/** @line 280 */
(function jr(r, n) {
	var e = n[0] - r[0],
		a = n[1] - r[1],
		i = n[2] - r[2];
	return e * e + a * a + i * i;
});
/** @line 293 */
(function squaredLength(a) {
	var x = a[0];
	var y = a[1];
	var z = a[2];
	return x * x + y * y + z * z;
});
/** @line 293 */
(function Kr(r) {
	var n = r[0],
		e = r[1],
		a = r[2];
	return n * n + e * e + a * a;
});
/** @line 307 */
(function negate(out, a) {
	out[0] = -a[0];
	out[1] = -a[1];
	out[2] = -a[2];
	return out;
});
/** @line 307 */
(function on(r, n) {
	return ((r[0] = -n[0]), (r[1] = -n[1]), (r[2] = -n[2]), r);
});
/** @line 321 */
(function inverse(out, a) {
	out[0] = 1 / a[0];
	out[1] = 1 / a[1];
	out[2] = 1 / a[2];
	return out;
});
/** @line 321 */
(function un(r, n) {
	return ((r[0] = 1 / n[0]), (r[1] = 1 / n[1]), (r[2] = 1 / n[2]), r);
});
/** @line 335 */
(function normalize(out, a) {
	var x = a[0];
	var y = a[1];
	var z = a[2];
	var len6 = x * x + y * y + z * z;
	if (len6 > 0) {
		len6 = 1 / Math.sqrt(len6);
	}
	out[0] = a[0] * len6;
	out[1] = a[1] * len6;
	out[2] = a[2] * len6;
	return out;
});
/** @line 335 */
(function tr(r, n) {
	var e = n[0],
		a = n[1],
		i = n[2],
		x = e * e + a * a + i * i;
	return (
		x > 0 && (x = 1 / Math.sqrt(x)), (r[0] = n[0] * x), (r[1] = n[1] * x), (r[2] = n[2] * x), r
	);
});
/** @line 357 */
(function dot(a, b) {
	return a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
});
/** @line 369 */
(function cross(out, a, b) {
	var ax = a[0],
		ay = a[1],
		az = a[2];
	var bx = b[0],
		by = b[1],
		bz = b[2];
	out[0] = ay * bz - az * by;
	out[1] = az * bx - ax * bz;
	out[2] = ax * by - ay * bx;
	return out;
});
/** @line 369 */
(function C(r, n, e) {
	var a = n[0],
		i = n[1],
		x = n[2],
		v = e[0],
		M = e[1],
		s = e[2];
	return ((r[0] = i * s - x * M), (r[1] = x * v - a * s), (r[2] = a * M - i * v), r);
});
/** @line 391 */
(function lerp(out, a, b, t) {
	var ax = a[0];
	var ay = a[1];
	var az = a[2];
	out[0] = ax + t * (b[0] - ax);
	out[1] = ay + t * (b[1] - ay);
	out[2] = az + t * (b[2] - az);
	return out;
});
/** @line 391 */
(function re(r, n, e, a) {
	var i = n[0],
		x = n[1],
		v = n[2];
	return ((r[0] = i + a * (e[0] - i)), (r[1] = x + a * (e[1] - x)), (r[2] = v + a * (e[2] - v)), r);
});
/** @line 410 */
(function slerp(out, a, b, t) {
	var angle3 = Math.acos(Math.min(Math.max(dot(a, b), -1), 1));
	var sinTotal = Math.sin(angle3);
	var ratioA = Math.sin((1 - t) * angle3) / sinTotal;
	var ratioB = Math.sin(t * angle3) / sinTotal;
	out[0] = ratioA * a[0] + ratioB * b[0];
	out[1] = ratioA * a[1] + ratioB * b[1];
	out[2] = ratioA * a[2] + ratioB * b[2];
	return out;
});
/** @line 410 */
(function ne(r, n, e, a) {
	var i = Math.acos(Math.min(Math.max(B(n, e), -1), 1)),
		x = Math.sin(i),
		v = Math.sin((1 - a) * i) / x,
		M = Math.sin(a * i) / x;
	return (
		(r[0] = v * n[0] + M * e[0]), (r[1] = v * n[1] + M * e[1]), (r[2] = v * n[2] + M * e[2]), r
	);
});
/** @line 432 */
(function hermite(out, a, b, c, d, t) {
	var factorTimes2 = t * t;
	var factor1 = factorTimes2 * (2 * t - 3) + 1;
	var factor2 = factorTimes2 * (t - 2) + t;
	var factor3 = factorTimes2 * (t - 1);
	var factor4 = factorTimes2 * (3 - 2 * t);
	out[0] = a[0] * factor1 + b[0] * factor2 + c[0] * factor3 + d[0] * factor4;
	out[1] = a[1] * factor1 + b[1] * factor2 + c[1] * factor3 + d[1] * factor4;
	out[2] = a[2] * factor1 + b[2] * factor2 + c[2] * factor3 + d[2] * factor4;
	return out;
});
/** @line 432 */
(function ee(r, n, e, a, i, x) {
	var v = x * x,
		M = v * (2 * x - 3) + 1,
		s = v * (x - 2) + x,
		c = v * (x - 1),
		f = v * (3 - 2 * x);
	return (
		(r[0] = n[0] * M + e[0] * s + a[0] * c + i[0] * f),
		(r[1] = n[1] * M + e[1] * s + a[1] * c + i[1] * f),
		(r[2] = n[2] * M + e[2] * s + a[2] * c + i[2] * f),
		r
	);
});
/** @line 455 */
(function bezier(out, a, b, c, d, t) {
	var inverseFactor = 1 - t;
	var inverseFactorTimesTwo = inverseFactor * inverseFactor;
	var factorTimes2 = t * t;
	var factor1 = inverseFactorTimesTwo * inverseFactor;
	var factor2 = 3 * t * inverseFactorTimesTwo;
	var factor3 = 3 * factorTimes2 * inverseFactor;
	var factor4 = factorTimes2 * t;
	out[0] = a[0] * factor1 + b[0] * factor2 + c[0] * factor3 + d[0] * factor4;
	out[1] = a[1] * factor1 + b[1] * factor2 + c[1] * factor3 + d[1] * factor4;
	out[2] = a[2] * factor1 + b[2] * factor2 + c[2] * factor3 + d[2] * factor4;
	return out;
});
/** @line 455 */
(function ae(r, n, e, a, i, x) {
	var v = 1 - x,
		M = v * v,
		s = x * x,
		c = M * v,
		f = 3 * x * M,
		t = 3 * s * v,
		p = s * x;
	return (
		(r[0] = n[0] * c + e[0] * f + a[0] * t + i[0] * p),
		(r[1] = n[1] * c + e[1] * f + a[1] * t + i[1] * p),
		(r[2] = n[2] * c + e[2] * f + a[2] * t + i[2] * p),
		r
	);
});
/** @line 476 */
(function random(out, scale10) {
	scale10 = scale10 === void 0 ? 1 : scale10;
	var r = RANDOM() * 2 * Math.PI;
	var z = RANDOM() * 2 - 1;
	var zScale = Math.sqrt(1 - z * z) * scale10;
	out[0] = Math.cos(r) * zScale;
	out[1] = Math.sin(r) * zScale;
	out[2] = z * scale10;
	return out;
});
/** @line 476 */
(function ie(r, n) {
	n = n === void 0 ? 1 : n;
	var e = D() * 2 * Math.PI,
		a = D() * 2 - 1,
		i = Math.sqrt(1 - a * a) * n;
	return ((r[0] = Math.cos(e) * i), (r[1] = Math.sin(e) * i), (r[2] = a * n), r);
});
/** @line 476 */
(function af(t, n) {
	n = void 0 === n ? 1 : n;
	var a = 2 * b() * Math.PI,
		r = 2 * b() - 1,
		u = Math.sqrt(1 - r * r) * n;
	return ((t[0] = Math.cos(a) * u), (t[1] = Math.sin(a) * u), (t[2] = r * n), t);
});
/** @line 496 */
(function transformMat4(out, a, m) {
	var x = a[0],
		y = a[1],
		z = a[2];
	var w = m[3] * x + m[7] * y + m[11] * z + m[15];
	w = w || 1;
	out[0] = (m[0] * x + m[4] * y + m[8] * z + m[12]) / w;
	out[1] = (m[1] * x + m[5] * y + m[9] * z + m[13]) / w;
	out[2] = (m[2] * x + m[6] * y + m[10] * z + m[14]) / w;
	return out;
});
/** @line 496 */
(function xe(r, n, e) {
	var a = n[0],
		i = n[1],
		x = n[2],
		v = e[3] * a + e[7] * i + e[11] * x + e[15];
	return (
		(v = v || 1),
		(r[0] = (e[0] * a + e[4] * i + e[8] * x + e[12]) / v),
		(r[1] = (e[1] * a + e[5] * i + e[9] * x + e[13]) / v),
		(r[2] = (e[2] * a + e[6] * i + e[10] * x + e[14]) / v),
		r
	);
});
/** @line 516 */
(function transformMat3(out, a, m) {
	var x = a[0],
		y = a[1],
		z = a[2];
	out[0] = x * m[0] + y * m[3] + z * m[6];
	out[1] = x * m[1] + y * m[4] + z * m[7];
	out[2] = x * m[2] + y * m[5] + z * m[8];
	return out;
});
/** @line 516 */
(function ve(r, n, e) {
	var a = n[0],
		i = n[1],
		x = n[2];
	return (
		(r[0] = a * e[0] + i * e[3] + x * e[6]),
		(r[1] = a * e[1] + i * e[4] + x * e[7]),
		(r[2] = a * e[2] + i * e[5] + x * e[8]),
		r
	);
});
/** @line 535 */
(function transformQuat(out, a, q) {
	var qx = q[0],
		qy = q[1],
		qz = q[2],
		qw = q[3];
	var vx = a[0],
		vy = a[1],
		vz = a[2];
	var tx = qy * vz - qz * vy;
	var ty = qz * vx - qx * vz;
	var tz = qx * vy - qy * vx;
	tx = tx + tx;
	ty = ty + ty;
	tz = tz + tz;
	out[0] = vx + qw * tx + qy * tz - qz * ty;
	out[1] = vy + qw * ty + qz * tx - qx * tz;
	out[2] = vz + qw * tz + qx * ty - qy * tx;
	return out;
});
/** @line 535 */
(function Me(r, n, e) {
	var a = e[0],
		i = e[1],
		x = e[2],
		v = e[3],
		M = n[0],
		s = n[1],
		c = n[2],
		f = i * c - x * s,
		t = x * M - a * c,
		p = a * s - i * M;
	return (
		(f = f + f),
		(t = t + t),
		(p = p + p),
		(r[0] = M + v * f + i * p - x * t),
		(r[1] = s + v * t + x * f - a * p),
		(r[2] = c + v * p + a * t - i * f),
		r
	);
});
/** @line 535 */
(function ab(t, n, a) {
	var r = a[0],
		u = a[1],
		e = a[2],
		o = a[3],
		i = n[0],
		s = n[1],
		c = n[2],
		h = u * c - e * s,
		M = e * i - r * c,
		f = r * s - u * i;
	return (
		(h += h),
		(M += M),
		(f += f),
		(t[0] = i + o * h + u * f - e * M),
		(t[1] = s + o * M + e * h - r * f),
		(t[2] = c + o * f + r * M - u * h),
		t
	);
});
/** @line 572 */
(function rotateX2(out, a, b, rad) {
	var p = [],
		r = [];
	p[0] = a[0] - b[0];
	p[1] = a[1] - b[1];
	p[2] = a[2] - b[2];
	r[0] = p[0];
	r[1] = p[1] * Math.cos(rad) - p[2] * Math.sin(rad);
	r[2] = p[1] * Math.sin(rad) + p[2] * Math.cos(rad);
	out[0] = r[0] + b[0];
	out[1] = r[1] + b[1];
	out[2] = r[2] + b[2];
	return out;
});
/** @line 572 */
(function se(r, n, e, a) {
	var i = [],
		x = [];
	return (
		(i[0] = n[0] - e[0]),
		(i[1] = n[1] - e[1]),
		(i[2] = n[2] - e[2]),
		(x[0] = i[0]),
		(x[1] = i[1] * Math.cos(a) - i[2] * Math.sin(a)),
		(x[2] = i[1] * Math.sin(a) + i[2] * Math.cos(a)),
		(r[0] = x[0] + e[0]),
		(r[1] = x[1] + e[1]),
		(r[2] = x[2] + e[2]),
		r
	);
});
/** @line 600 */
(function rotateY2(out, a, b, rad) {
	var p = [],
		r = [];
	p[0] = a[0] - b[0];
	p[1] = a[1] - b[1];
	p[2] = a[2] - b[2];
	r[0] = p[2] * Math.sin(rad) + p[0] * Math.cos(rad);
	r[1] = p[1];
	r[2] = p[2] * Math.cos(rad) - p[0] * Math.sin(rad);
	out[0] = r[0] + b[0];
	out[1] = r[1] + b[1];
	out[2] = r[2] + b[2];
	return out;
});
/** @line 600 */
(function ce(r, n, e, a) {
	var i = [],
		x = [];
	return (
		(i[0] = n[0] - e[0]),
		(i[1] = n[1] - e[1]),
		(i[2] = n[2] - e[2]),
		(x[0] = i[2] * Math.sin(a) + i[0] * Math.cos(a)),
		(x[1] = i[1]),
		(x[2] = i[2] * Math.cos(a) - i[0] * Math.sin(a)),
		(r[0] = x[0] + e[0]),
		(r[1] = x[1] + e[1]),
		(r[2] = x[2] + e[2]),
		r
	);
});
/** @line 628 */
(function rotateZ2(out, a, b, rad) {
	var p = [],
		r = [];
	p[0] = a[0] - b[0];
	p[1] = a[1] - b[1];
	p[2] = a[2] - b[2];
	r[0] = p[0] * Math.cos(rad) - p[1] * Math.sin(rad);
	r[1] = p[0] * Math.sin(rad) + p[1] * Math.cos(rad);
	r[2] = p[2];
	out[0] = r[0] + b[0];
	out[1] = r[1] + b[1];
	out[2] = r[2] + b[2];
	return out;
});
/** @line 628 */
(function fe(r, n, e, a) {
	var i = [],
		x = [];
	return (
		(i[0] = n[0] - e[0]),
		(i[1] = n[1] - e[1]),
		(i[2] = n[2] - e[2]),
		(x[0] = i[0] * Math.cos(a) - i[1] * Math.sin(a)),
		(x[1] = i[0] * Math.sin(a) + i[1] * Math.cos(a)),
		(x[2] = i[2]),
		(r[0] = x[0] + e[0]),
		(r[1] = x[1] + e[1]),
		(r[2] = x[2] + e[2]),
		r
	);
});
/** @line 654 */
(function angle(a, b) {
	var ax = a[0],
		ay = a[1],
		az = a[2],
		bx = b[0],
		by = b[1],
		bz = b[2],
		mag = Math.sqrt((ax * ax + ay * ay + az * az) * (bx * bx + by * by + bz * bz)),
		cosine = mag && dot(a, b) / mag;
	return Math.acos(Math.min(Math.max(cosine, -1), 1));
});
/** @line 654 */
(function aq(t, n) {
	var a = t[0],
		r = t[1],
		u = t[2],
		e = n[0],
		o = n[1],
		i = n[2],
		s = Math.sqrt((a * a + r * r + u * u) * (e * e + o * o + i * i));
	return Math.acos(Math.min(Math.max(s && ao(t, n) / s, -1), 1));
});
/** @line 696 */
(function exactEquals5(a, b) {
	return a[0] === b[0] && a[1] === b[1] && a[2] === b[2];
});
/** @line 707 */
(function equals6(a, b) {
	var a0 = a[0],
		a1 = a[1],
		a2 = a[2];
	var b0 = b[0],
		b1 = b[1],
		b2 = b[2];
	return (
		Math.abs(a0 - b0) <= EPSILON * Math.max(1, Math.abs(a0), Math.abs(b0)) &&
		Math.abs(a1 - b1) <= EPSILON * Math.max(1, Math.abs(a1), Math.abs(b1)) &&
		Math.abs(a2 - b2) <= EPSILON * Math.max(1, Math.abs(a2), Math.abs(b2))
	);
});
/** @line 707 */
(function ge(r, n) {
	var e = r[0],
		a = r[1],
		i = r[2],
		x = n[0],
		v = n[1],
		M = n[2];
	return (
		Math.abs(e - x) <= z * Math.max(1, Math.abs(e), Math.abs(x)) &&
		Math.abs(a - v) <= z * Math.max(1, Math.abs(a), Math.abs(v)) &&
		Math.abs(i - M) <= z * Math.max(1, Math.abs(i), Math.abs(M))
	);
});
/** @line 771 */
(function () {
	var vec = create5();
	return function (a, stride, offset, count, fn, arg) {
		var i, l;
		if (!stride) {
			stride = 3;
		}
		if (!offset) {
			offset = 0;
		}
		if (count) {
			l = Math.min(count * stride + offset, a.length);
		} else {
			l = a.length;
		}
		for (i = offset; i < l; i += stride) {
			vec[0] = a[i];
			vec[1] = a[i + 1];
			vec[2] = a[i + 2];
			fn(vec, vec, arg);
			a[i] = vec[0];
			a[i + 1] = vec[1];
			a[i + 2] = vec[2];
		}
		return a;
	};
});
/** @line 771 */
(function () {
	var r = b();
	return function (n, e, a, i, x, v) {
		var M, s;
		for (
			e || (e = 3), a || (a = 0), i ? (s = Math.min(i * e + a, n.length)) : (s = n.length), M = a;
			M < s;
			M += e
		)
			((r[0] = n[M]),
				(r[1] = n[M + 1]),
				(r[2] = n[M + 2]),
				x(r, r, v),
				(n[M] = r[0]),
				(n[M + 1] = r[1]),
				(n[M + 2] = r[2]));
		return n;
	};
});
/** @line 773 */
(function (a, stride, offset, count, fn, arg) {
	var i, l;
	if (!stride) {
		stride = 3;
	}
	if (!offset) {
		offset = 0;
	}
	if (count) {
		l = Math.min(count * stride + offset, a.length);
	} else {
		l = a.length;
	}
	for (i = offset; i < l; i += stride) {
		vec[0] = a[i];
		vec[1] = a[i + 1];
		vec[2] = a[i + 2];
		fn(vec, vec, arg);
		a[i] = vec[0];
		a[i + 1] = vec[1];
		a[i + 2] = vec[2];
	}
	return a;
});
/** @line 773 */
(function (n, e, a, i, x, v) {
	var M, s;
	for (
		e || (e = 3), a || (a = 0), i ? (s = Math.min(i * e + a, n.length)) : (s = n.length), M = a;
		M < s;
		M += e
	)
		((r[0] = n[M]),
			(r[1] = n[M + 1]),
			(r[2] = n[M + 2]),
			x(r, r, v),
			(n[M] = r[0]),
			(n[M + 1] = r[1]),
			(n[M + 2] = r[2]));
	return n;
});
/** @line 773 */
(function (n, a, r, u, e, o) {
	var i, s;
	for (
		a || (a = 3), r || (r = 0), s = u ? Math.min(u * a + r, n.length) : n.length, i = r;
		i < s;
		i += a
	)
		((t[0] = n[i]),
			(t[1] = n[i + 1]),
			(t[2] = n[i + 2]),
			e(t, t, o),
			(n[i] = t[0]),
			(n[i + 1] = t[1]),
			(n[i + 2] = t[2]));
	return n;
});
/**
 * @package gl-matrix
 * @version 3.4.4
 * @source https://unpkg.com/gl-matrix@3.4.4/esm/vec4.js
 * @license MIT
 */
/** @line 13 */
(function create6() {
	var out = new ARRAY_TYPE(4);
	if (ARRAY_TYPE != Float32Array) {
		out[0] = 0;
		out[1] = 0;
		out[2] = 0;
		out[3] = 0;
	}
	return out;
});
/** @line 13 */
(function $r() {
	var r = new q(4);
	return (q != Float32Array && ((r[0] = 0), (r[1] = 0), (r[2] = 0), (r[3] = 0)), r);
});
/** @line 130 */
(function multiply6(out, a, b) {
	out[0] = a[0] * b[0];
	out[1] = a[1] * b[1];
	out[2] = a[2] * b[2];
	out[3] = a[3] * b[3];
	return out;
});
/** @line 130 */
(function ur(r, n, e) {
	return (
		(r[0] = n[0] * e[0]), (r[1] = n[1] * e[1]), (r[2] = n[2] * e[2]), (r[3] = n[3] * e[3]), r
	);
});
/** @line 146 */
(function divide2(out, a, b) {
	out[0] = a[0] / b[0];
	out[1] = a[1] / b[1];
	out[2] = a[2] / b[2];
	out[3] = a[3] / b[3];
	return out;
});
/** @line 146 */
(function r1(r, n, e) {
	return (
		(r[0] = n[0] / e[0]), (r[1] = n[1] / e[1]), (r[2] = n[2] / e[2]), (r[3] = n[3] / e[3]), r
	);
});
/** @line 161 */
(function ceil2(out, a) {
	out[0] = Math.ceil(a[0]);
	out[1] = Math.ceil(a[1]);
	out[2] = Math.ceil(a[2]);
	out[3] = Math.ceil(a[3]);
	return out;
});
/** @line 161 */
(function de(r, n) {
	return (
		(r[0] = Math.ceil(n[0])),
		(r[1] = Math.ceil(n[1])),
		(r[2] = Math.ceil(n[2])),
		(r[3] = Math.ceil(n[3])),
		r
	);
});
/** @line 176 */
(function floor2(out, a) {
	out[0] = Math.floor(a[0]);
	out[1] = Math.floor(a[1]);
	out[2] = Math.floor(a[2]);
	out[3] = Math.floor(a[3]);
	return out;
});
/** @line 176 */
(function we(r, n) {
	return (
		(r[0] = Math.floor(n[0])),
		(r[1] = Math.floor(n[1])),
		(r[2] = Math.floor(n[2])),
		(r[3] = Math.floor(n[3])),
		r
	);
});
/** @line 192 */
(function min2(out, a, b) {
	out[0] = Math.min(a[0], b[0]);
	out[1] = Math.min(a[1], b[1]);
	out[2] = Math.min(a[2], b[2]);
	out[3] = Math.min(a[3], b[3]);
	return out;
});
/** @line 192 */
(function qe(r, n, e) {
	return (
		(r[0] = Math.min(n[0], e[0])),
		(r[1] = Math.min(n[1], e[1])),
		(r[2] = Math.min(n[2], e[2])),
		(r[3] = Math.min(n[3], e[3])),
		r
	);
});
/** @line 208 */
(function max2(out, a, b) {
	out[0] = Math.max(a[0], b[0]);
	out[1] = Math.max(a[1], b[1]);
	out[2] = Math.max(a[2], b[2]);
	out[3] = Math.max(a[3], b[3]);
	return out;
});
/** @line 208 */
(function Ye(r, n, e) {
	return (
		(r[0] = Math.max(n[0], e[0])),
		(r[1] = Math.max(n[1], e[1])),
		(r[2] = Math.max(n[2], e[2])),
		(r[3] = Math.max(n[3], e[3])),
		r
	);
});
/** @line 223 */
(function round3(out, a) {
	out[0] = round(a[0]);
	out[1] = round(a[1]);
	out[2] = round(a[2]);
	out[3] = round(a[3]);
	return out;
});
/** @line 223 */
(function Se(r, n) {
	return ((r[0] = F(n[0])), (r[1] = F(n[1])), (r[2] = F(n[2])), (r[3] = F(n[3])), r);
});
/** @line 271 */
(function distance2(a, b) {
	var x = b[0] - a[0];
	var y = b[1] - a[1];
	var z = b[2] - a[2];
	var w = b[3] - a[3];
	return Math.sqrt(x * x + y * y + z * z + w * w);
});
/** @line 271 */
(function n1(r, n) {
	var e = n[0] - r[0],
		a = n[1] - r[1],
		i = n[2] - r[2],
		x = n[3] - r[3];
	return Math.sqrt(e * e + a * a + i * i + x * x);
});
/** @line 286 */
(function squaredDistance2(a, b) {
	var x = b[0] - a[0];
	var y = b[1] - a[1];
	var z = b[2] - a[2];
	var w = b[3] - a[3];
	return x * x + y * y + z * z + w * w;
});
/** @line 286 */
(function e1(r, n) {
	var e = n[0] - r[0],
		a = n[1] - r[1],
		i = n[2] - r[2],
		x = n[3] - r[3];
	return e * e + a * a + i * i + x * x;
});
/** @line 300 */
(function length2(a) {
	var x = a[0];
	var y = a[1];
	var z = a[2];
	var w = a[3];
	return Math.sqrt(x * x + y * y + z * z + w * w);
});
/** @line 300 */
(function W(r) {
	var n = r[0],
		e = r[1],
		a = r[2],
		i = r[3];
	return Math.sqrt(n * n + e * e + a * a + i * i);
});
/** @line 314 */
(function squaredLength2(a) {
	var x = a[0];
	var y = a[1];
	var z = a[2];
	var w = a[3];
	return x * x + y * y + z * z + w * w;
});
/** @line 314 */
(function j(r) {
	var n = r[0],
		e = r[1],
		a = r[2],
		i = r[3];
	return n * n + e * e + a * a + i * i;
});
/** @line 329 */
(function negate2(out, a) {
	out[0] = -a[0];
	out[1] = -a[1];
	out[2] = -a[2];
	out[3] = -a[3];
	return out;
});
/** @line 329 */
(function Ie(r, n) {
	return ((r[0] = -n[0]), (r[1] = -n[1]), (r[2] = -n[2]), (r[3] = -n[3]), r);
});
/** @line 344 */
(function inverse2(out, a) {
	out[0] = 1 / a[0];
	out[1] = 1 / a[1];
	out[2] = 1 / a[2];
	out[3] = 1 / a[3];
	return out;
});
/** @line 344 */
(function Ne(r, n) {
	return ((r[0] = 1 / n[0]), (r[1] = 1 / n[1]), (r[2] = 1 / n[2]), (r[3] = 1 / n[3]), r);
});
/** @line 359 */
(function normalize2(out, a) {
	var x = a[0];
	var y = a[1];
	var z = a[2];
	var w = a[3];
	var len6 = x * x + y * y + z * z + w * w;
	if (len6 > 0) {
		len6 = 1 / Math.sqrt(len6);
	}
	out[0] = x * len6;
	out[1] = y * len6;
	out[2] = z * len6;
	out[3] = w * len6;
	return out;
});
/** @line 359 */
(function Ar(r, n) {
	var e = n[0],
		a = n[1],
		i = n[2],
		x = n[3],
		v = e * e + a * a + i * i + x * x;
	return (
		v > 0 && (v = 1 / Math.sqrt(v)),
		(r[0] = e * v),
		(r[1] = a * v),
		(r[2] = i * v),
		(r[3] = x * v),
		r
	);
});
/** @line 382 */
(function dot2(a, b) {
	return a[0] * b[0] + a[1] * b[1] + a[2] * b[2] + a[3] * b[3];
});
/** @line 395 */
(function cross2(out, u, v, w) {
	var A = v[0] * w[1] - v[1] * w[0],
		B = v[0] * w[2] - v[2] * w[0],
		C = v[0] * w[3] - v[3] * w[0],
		D = v[1] * w[2] - v[2] * w[1],
		E = v[1] * w[3] - v[3] * w[1],
		F = v[2] * w[3] - v[3] * w[2];
	var G = u[0];
	var H = u[1];
	var I = u[2];
	var J = u[3];
	out[0] = H * F - I * E + J * D;
	out[1] = -(G * F) + I * C - J * B;
	out[2] = G * E - H * C + J * A;
	out[3] = -(G * D) + H * B - I * A;
	return out;
});
/** @line 395 */
(function Le(r, n, e, a) {
	var i = e[0] * a[1] - e[1] * a[0],
		x = e[0] * a[2] - e[2] * a[0],
		v = e[0] * a[3] - e[3] * a[0],
		M = e[1] * a[2] - e[2] * a[1],
		s = e[1] * a[3] - e[3] * a[1],
		c = e[2] * a[3] - e[3] * a[2],
		f = n[0],
		t = n[1],
		p = n[2],
		h = n[3];
	return (
		(r[0] = t * c - p * s + h * M),
		(r[1] = -(f * c) + p * v - h * x),
		(r[2] = f * s - t * v + h * i),
		(r[3] = -(f * M) + t * x - p * i),
		r
	);
});
/** @line 422 */
(function lerp2(out, a, b, t) {
	var ax = a[0];
	var ay = a[1];
	var az = a[2];
	var aw = a[3];
	out[0] = ax + t * (b[0] - ax);
	out[1] = ay + t * (b[1] - ay);
	out[2] = az + t * (b[2] - az);
	out[3] = aw + t * (b[3] - aw);
	return out;
});
/** @line 422 */
(function Er(r, n, e, a) {
	var i = n[0],
		x = n[1],
		v = n[2],
		M = n[3];
	return (
		(r[0] = i + a * (e[0] - i)),
		(r[1] = x + a * (e[1] - x)),
		(r[2] = v + a * (e[2] - v)),
		(r[3] = M + a * (e[3] - M)),
		r
	);
});
/** @line 441 */
(function random2(out, scale10) {
	scale10 = scale10 === void 0 ? 1 : scale10;
	var v1, v2, v3, v4;
	var s1, s2;
	var rand;
	rand = RANDOM();
	v1 = rand * 2 - 1;
	v2 = (4 * RANDOM() - 2) * Math.sqrt(rand * -rand + rand);
	s1 = v1 * v1 + v2 * v2;
	rand = RANDOM();
	v3 = rand * 2 - 1;
	v4 = (4 * RANDOM() - 2) * Math.sqrt(rand * -rand + rand);
	s2 = v3 * v3 + v4 * v4;
	var d = Math.sqrt((1 - s1) / s2);
	out[0] = scale10 * v1;
	out[1] = scale10 * v2;
	out[2] = scale10 * v3 * d;
	out[3] = scale10 * v4 * d;
	return out;
});
/** @line 441 */
(function Te(r, n) {
	n = n === void 0 ? 1 : n;
	var e, a, i, x, v, M, s;
	((s = D()),
		(e = s * 2 - 1),
		(a = (4 * D() - 2) * Math.sqrt(s * -s + s)),
		(v = e * e + a * a),
		(s = D()),
		(i = s * 2 - 1),
		(x = (4 * D() - 2) * Math.sqrt(s * -s + s)),
		(M = i * i + x * x));
	var c = Math.sqrt((1 - v) / M);
	return ((r[0] = n * e), (r[1] = n * a), (r[2] = n * i * c), (r[3] = n * x * c), r);
});
/** @line 441 */
(function a4(t, n) {
	((n = void 0 === n ? 1 : n),
		(a = 2 * (o = b()) - 1),
		(r = (4 * b() - 2) * Math.sqrt(-(o * o) + o)),
		(u = 2 * (o = b()) - 1));
	var a,
		r,
		u,
		e,
		o,
		i = Math.sqrt(
			(1 - (a * a + r * r)) / (u * u + (e = (4 * b() - 2) * Math.sqrt(-(o * o) + o)) * e),
		);
	return ((t[0] = n * a), (t[1] = n * r), (t[2] = n * u * i), (t[3] = n * e * i), t);
});
/** @line 474 */
(function transformMat42(out, a, m) {
	var x = a[0],
		y = a[1],
		z = a[2],
		w = a[3];
	out[0] = m[0] * x + m[4] * y + m[8] * z + m[12] * w;
	out[1] = m[1] * x + m[5] * y + m[9] * z + m[13] * w;
	out[2] = m[2] * x + m[6] * y + m[10] * z + m[14] * w;
	out[3] = m[3] * x + m[7] * y + m[11] * z + m[15] * w;
	return out;
});
/** @line 474 */
(function De(r, n, e) {
	var a = n[0],
		i = n[1],
		x = n[2],
		v = n[3];
	return (
		(r[0] = e[0] * a + e[4] * i + e[8] * x + e[12] * v),
		(r[1] = e[1] * a + e[5] * i + e[9] * x + e[13] * v),
		(r[2] = e[2] * a + e[6] * i + e[10] * x + e[14] * v),
		(r[3] = e[3] * a + e[7] * i + e[11] * x + e[15] * v),
		r
	);
});
/** @line 494 */
(function transformQuat2(out, a, q) {
	var qx = q[0],
		qy = q[1],
		qz = q[2],
		qw = q[3];
	var vx = a[0],
		vy = a[1],
		vz = a[2];
	var tx = qy * vz - qz * vy;
	var ty = qz * vx - qx * vz;
	var tz = qx * vy - qy * vx;
	tx = tx + tx;
	ty = ty + ty;
	tz = tz + tz;
	out[0] = vx + qw * tx + qy * tz - qz * ty;
	out[1] = vy + qw * ty + qz * tx - qx * tz;
	out[2] = vz + qw * tz + qx * ty - qy * tx;
	out[3] = a[3];
	return out;
});
/** @line 494 */
(function Fe(r, n, e) {
	var a = e[0],
		i = e[1],
		x = e[2],
		v = e[3],
		M = n[0],
		s = n[1],
		c = n[2],
		f = i * c - x * s,
		t = x * M - a * c,
		p = a * s - i * M;
	return (
		(f = f + f),
		(t = t + t),
		(p = p + p),
		(r[0] = M + v * f + i * p - x * t),
		(r[1] = s + v * t + x * f - a * p),
		(r[2] = c + v * p + a * t - i * f),
		(r[3] = n[3]),
		r
	);
});
/** @line 494 */
(function a7(t, n, a) {
	var r = a[0],
		u = a[1],
		e = a[2],
		o = a[3],
		i = n[0],
		s = n[1],
		c = n[2],
		h = u * c - e * s,
		M = e * i - r * c,
		f = r * s - u * i;
	return (
		(h += h),
		(M += M),
		(f += f),
		(t[0] = i + o * h + u * f - e * M),
		(t[1] = s + o * M + e * h - r * f),
		(t[2] = c + o * f + r * M - u * h),
		(t[3] = n[3]),
		t
	);
});
/** @line 530 */
(function zero2(out) {
	out[0] = 0;
	out[1] = 0;
	out[2] = 0;
	out[3] = 0;
	return out;
});
/** @line 530 */
(function Ve(r) {
	return ((r[0] = 0), (r[1] = 0), (r[2] = 0), (r[3] = 0), r);
});
/** @line 544 */
(function str6(a) {
	return "vec4(" + a[0] + ", " + a[1] + ", " + a[2] + ", " + a[3] + ")";
});
/** @line 632 */
(function () {
	var vec = create6();
	return function (a, stride, offset, count, fn, arg) {
		var i, l;
		if (!stride) {
			stride = 4;
		}
		if (!offset) {
			offset = 0;
		}
		if (count) {
			l = Math.min(count * stride + offset, a.length);
		} else {
			l = a.length;
		}
		for (i = offset; i < l; i += stride) {
			vec[0] = a[i];
			vec[1] = a[i + 1];
			vec[2] = a[i + 2];
			vec[3] = a[i + 3];
			fn(vec, vec, arg);
			a[i] = vec[0];
			a[i + 1] = vec[1];
			a[i + 2] = vec[2];
			a[i + 3] = vec[3];
		}
		return a;
	};
});
/** @line 632 */
(function () {
	var r = $r();
	return function (n, e, a, i, x, v) {
		var M, s;
		for (
			e || (e = 4), a || (a = 0), i ? (s = Math.min(i * e + a, n.length)) : (s = n.length), M = a;
			M < s;
			M += e
		)
			((r[0] = n[M]),
				(r[1] = n[M + 1]),
				(r[2] = n[M + 2]),
				(r[3] = n[M + 3]),
				x(r, r, v),
				(n[M] = r[0]),
				(n[M + 1] = r[1]),
				(n[M + 2] = r[2]),
				(n[M + 3] = r[3]));
		return n;
	};
});
/** @line 634 */
(function (a, stride, offset, count, fn, arg) {
	var i, l;
	if (!stride) {
		stride = 4;
	}
	if (!offset) {
		offset = 0;
	}
	if (count) {
		l = Math.min(count * stride + offset, a.length);
	} else {
		l = a.length;
	}
	for (i = offset; i < l; i += stride) {
		vec[0] = a[i];
		vec[1] = a[i + 1];
		vec[2] = a[i + 2];
		vec[3] = a[i + 3];
		fn(vec, vec, arg);
		a[i] = vec[0];
		a[i + 1] = vec[1];
		a[i + 2] = vec[2];
		a[i + 3] = vec[3];
	}
	return a;
});
/** @line 634 */
(function (n, e, a, i, x, v) {
	var M, s;
	for (
		e || (e = 4), a || (a = 0), i ? (s = Math.min(i * e + a, n.length)) : (s = n.length), M = a;
		M < s;
		M += e
	)
		((r[0] = n[M]),
			(r[1] = n[M + 1]),
			(r[2] = n[M + 2]),
			(r[3] = n[M + 3]),
			x(r, r, v),
			(n[M] = r[0]),
			(n[M + 1] = r[1]),
			(n[M + 2] = r[2]),
			(n[M + 3] = r[3]));
	return n;
});
/** @line 634 */
(function (t, a, r, u, e, o) {
	var i, s;
	for (
		a || (a = 4), r || (r = 0), s = u ? Math.min(u * a + r, t.length) : t.length, i = r;
		i < s;
		i += a
	)
		((n[0] = t[i]),
			(n[1] = t[i + 1]),
			(n[2] = t[i + 2]),
			(n[3] = t[i + 3]),
			e(n, n, o),
			(t[i] = n[0]),
			(t[i + 1] = n[1]),
			(t[i + 2] = n[2]),
			(t[i + 3] = n[3]));
	return t;
});
