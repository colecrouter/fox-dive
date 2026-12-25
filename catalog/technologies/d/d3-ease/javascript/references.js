// Reference data only. Adapted from readable and minified builds, with isolated function wrappers and formatting.
// See REFERENCES-LICENSE.txt for upstream notices.
/**
 * @package d3-ease
 * @version 3.0.2
 * @source https://unpkg.com/d3-ease@3.0.2/dist/d3-ease.mjs
 * @license BSD-3-Clause
 */
/** @line 24 */
(function cubicInOut(t) {
	return ((t *= 2) <= 1 ? t * t * t : (t -= 2) * t * t + 2) / 2;
});
/** @line 42 */
(function custom2(e) {
	e = +e;
	function polyOut2(t) {
		return 1 - Math.pow(1 - t, e);
	}
	polyOut2.exponent = custom2;
	return polyOut2;
});
/** @line 42 */
(function n(u) {
	u = +u;
	function e(a) {
		return 1 - Math.pow(1 - a, u);
	}
	return ((e.exponent = n), e);
});
/** @line 54 */
(function custom3(e) {
	e = +e;
	function polyInOut2(t) {
		return ((t *= 2) <= 1 ? Math.pow(t, e) : 2 - Math.pow(2 - t, e)) / 2;
	}
	polyInOut2.exponent = custom3;
	return polyInOut2;
});
/** @line 54 */
(function n(u) {
	u = +u;
	function e(a) {
		return ((a *= 2) <= 1 ? Math.pow(a, u) : 2 - Math.pow(2 - a, u)) / 2;
	}
	return ((e.exponent = n), e);
});
/** @line 57 */
(function polyInOut2(t) {
	return ((t *= 2) <= 1 ? Math.pow(t, e) : 2 - Math.pow(2 - t, e)) / 2;
});
/** @line 106 */
(function circleInOut(t) {
	return ((t *= 2) <= 1 ? 1 - Math.sqrt(1 - t * t) : Math.sqrt(1 - (t -= 2) * t) + 1) / 2;
});
/** @line 125 */
(function bounceOut(t) {
	return (t = +t) < b1
		? b0 * t * t
		: t < b3
			? b0 * (t -= b2) * t + b4
			: t < b6
				? b0 * (t -= b5) * t + b7
				: b0 * (t -= b8) * t + b9;
});
/** @line 125 */
(function T(n) {
	return (n *= 1) < w
		? j * n * n
		: n < k
			? j * (n -= y) * n + 0.75
			: n < Q
				? j * (n -= q) * n + 0.9375
				: j * (n -= S) * n + g;
});
/** @line 129 */
(function bounceInOut(t) {
	return ((t *= 2) <= 1 ? 1 - bounceOut(1 - t) : bounceOut(t - 1) + 1) / 2;
});
/** @line 135 */
(function custom4(s) {
	s = +s;
	function backIn2(t) {
		return (t = +t) * t * (s * (t - 1) + t);
	}
	backIn2.overshoot = custom4;
	return backIn2;
});
/** @line 135 */
(function n(u) {
	u = +u;
	function e(a) {
		return (a = +a) * a * (u * (a - 1) + a);
	}
	return ((e.overshoot = n), e);
});
/** @line 147 */
(function custom5(s) {
	s = +s;
	function backOut2(t) {
		return --t * t * ((t + 1) * s + t) + 1;
	}
	backOut2.overshoot = custom5;
	return backOut2;
});
/** @line 147 */
(function n(u) {
	u = +u;
	function e(a) {
		return --a * a * ((a + 1) * u + a) + 1;
	}
	return ((e.overshoot = n), e);
});
/** @line 159 */
(function custom6(s) {
	s = +s;
	function backInOut2(t) {
		return ((t *= 2) < 1 ? t * t * ((s + 1) * t - s) : (t -= 2) * t * ((s + 1) * t + s) + 2) / 2;
	}
	backInOut2.overshoot = custom6;
	return backInOut2;
});
/** @line 159 */
(function n(u) {
	u = +u;
	function e(a) {
		return ((a *= 2) < 1 ? a * a * ((u + 1) * a - u) : (a -= 2) * a * ((u + 1) * a + u) + 2) / 2;
	}
	return ((e.overshoot = n), e);
});
/** @line 162 */
(function backInOut2(t) {
	return ((t *= 2) < 1 ? t * t * ((s + 1) * t - s) : (t -= 2) * t * ((s + 1) * t + s) + 2) / 2;
});
/** @line 175 */
(function custom7(a, p) {
	var s = Math.asin(1 / (a = Math.max(1, a))) * (p /= tau);
	function elasticIn2(t) {
		return a * tpmt(-(--t)) * Math.sin((s - t) / p);
	}
	elasticIn2.amplitude = function (a2) {
		return custom7(a2, p * tau);
	};
	elasticIn2.period = function (p2) {
		return custom7(a, p2);
	};
	return elasticIn2;
});
/** @line 188 */
(function custom8(a, p) {
	var s = Math.asin(1 / (a = Math.max(1, a))) * (p /= tau);
	function elasticOut2(t) {
		return 1 - a * tpmt((t = +t)) * Math.sin((t + s) / p);
	}
	elasticOut2.amplitude = function (a2) {
		return custom8(a2, p * tau);
	};
	elasticOut2.period = function (p2) {
		return custom8(a, p2);
	};
	return elasticOut2;
});
/** @line 188 */
(function n(u, e) {
	var a = Math.asin(1 / (u = Math.max(1, u))) * (e /= c);
	function r(t) {
		return 1 - u * s((t = +t)) * Math.sin((t + a) / e);
	}
	return (
		(r.amplitude = function (t) {
			return n(t, e * c);
		}),
		(r.period = function (t) {
			return n(u, t);
		}),
		r
	);
});
/** @line 201 */
(function custom9(a, p) {
	var s = Math.asin(1 / (a = Math.max(1, a))) * (p /= tau);
	function elasticInOut2(t) {
		return (
			((t = t * 2 - 1) < 0
				? a * tpmt(-t) * Math.sin((s - t) / p)
				: 2 - a * tpmt(t) * Math.sin((s + t) / p)) / 2
		);
	}
	elasticInOut2.amplitude = function (a2) {
		return custom9(a2, p * tau);
	};
	elasticInOut2.period = function (p2) {
		return custom9(a, p2);
	};
	return elasticInOut2;
});
/** @line 201 */
(function n(u, e) {
	var a = Math.asin(1 / (u = Math.max(1, u))) * (e /= c);
	function r(t) {
		return (
			((t = t * 2 - 1) < 0
				? u * s(-t) * Math.sin((a - t) / e)
				: 2 - u * s(t) * Math.sin((a + t) / e)) / 2
		);
	}
	return (
		(r.amplitude = function (t) {
			return n(t, e * c);
		}),
		(r.period = function (t) {
			return n(u, t);
		}),
		r
	);
});
/** @line 204 */
(function elasticInOut2(t) {
	return (
		((t = t * 2 - 1) < 0
			? a * tpmt(-t) * Math.sin((s - t) / p)
			: 2 - a * tpmt(t) * Math.sin((s + t) / p)) / 2
	);
});
/** @line 204 */
(function r(n) {
	return (
		((n = 2 * n - 1) < 0
			? e * x(-n) * Math.sin((u - n) / t)
			: 2 - e * x(n) * Math.sin((u + n) / t)) / 2
	);
});
