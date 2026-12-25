// Reference data only. Adapted from readable and minified builds, with isolated function wrappers and formatting.
// See REFERENCES-LICENSE.txt for upstream notices.
/**
 * @package d3-format
 * @version 3.1.3
 * @source https://unpkg.com/d3-format@3.1.3/dist/d3-format.mjs
 * @license ISC
 */
/** @line 2 */
(function formatDecimal(x) {
	return Math.abs((x = Math.round(x))) >= 1e21
		? x.toLocaleString("en").replace(/,/g, "")
		: x.toString(10);
});
/** @line 11 */
(function formatDecimalParts(x, p) {
	if (!isFinite(x) || x === 0) return null;
	var i = (x = p ? x.toExponential(p - 1) : x.toExponential()).indexOf("e"),
		coefficient = x.slice(0, i);
	return [
		coefficient.length > 1 ? coefficient[0] + coefficient.slice(2) : coefficient,
		+x.slice(i + 1),
	];
});
/** @line 11 */
(function c(i, t) {
	if (!isFinite(i) || 0 === i) return null;
	var r = (i = t ? i.toExponential(t - 1) : i.toExponential()).indexOf("e"),
		n = i.slice(0, r);
	return [n.length > 1 ? n[0] + n.slice(2) : n, +i.slice(r + 1)];
});
/** @line 27 */
(function formatGroup(grouping, thousands) {
	return function (value, width) {
		var i = value.length,
			t = [],
			j = 0,
			g = grouping[0],
			length = 0;
		while (i > 0 && g > 0) {
			if (length + g + 1 > width) g = Math.max(1, width - length);
			t.push(value.substring((i -= g), i + g));
			if ((length += g + 1) > width) break;
			g = grouping[(j = (j + 1) % grouping.length)];
		}
		return t.reverse().join(thousands);
	};
});
/** @line 27 */
(function rn(n, t) {
	return function (e, i) {
		for (
			var o = e.length, f = [], c = 0, h = n[0], p = 0;
			o > 0 &&
			h > 0 &&
			(p + h + 1 > i && (h = Math.max(1, i - p)),
			f.push(e.substring((o -= h), o + h)),
			!((p += h + 1) > i));
		)
			h = n[(c = (c + 1) % n.length)];
		return f.reverse().join(t);
	};
});
/** @line 28 */
(function (value, width) {
	var i = value.length,
		t = [],
		j = 0,
		g = grouping[0],
		length = 0;
	while (i > 0 && g > 0) {
		if (length + g + 1 > width) g = Math.max(1, width - length);
		t.push(value.substring((i -= g), i + g));
		if ((length += g + 1) > width) break;
		g = grouping[(j = (j + 1) % grouping.length)];
	}
	return t.reverse().join(thousands);
});
/** @line 28 */
(function (e, i) {
	for (
		var o = e.length, f = [], c = 0, h = n[0], p = 0;
		o > 0 &&
		h > 0 &&
		(p + h + 1 > i && (h = Math.max(1, i - p)),
		f.push(e.substring((o -= h), o + h)),
		!((p += h + 1) > i));
	)
		h = n[(c = (c + 1) % n.length)];
	return f.reverse().join(t);
});
/** @line 57 */
(function formatSpecifier(specifier) {
	if (!(match = re.exec(specifier))) throw new Error("invalid format: " + specifier);
	var match;
	return new FormatSpecifier({
		fill: match[1],
		align: match[2],
		sign: match[3],
		symbol: match[4],
		zero: match[5],
		width: match[6],
		comma: match[7],
		precision: match[8] && match[8].slice(1),
		trim: match[9],
		type: match[10],
	});
});
/** @line 57 */
(function u(i) {
	var t;
	if (!(t = l.exec(i))) throw Error("invalid format: " + i);
	return new f({
		fill: t[1],
		align: t[2],
		sign: t[3],
		symbol: t[4],
		zero: t[5],
		width: t[6],
		comma: t[7],
		precision: t[8] && t[8].slice(1),
		trim: t[9],
		type: t[10],
	});
});
/** @line 76 */
(function FormatSpecifier(specifier) {
	this.fill = specifier.fill === void 0 ? " " : specifier.fill + "";
	this.align = specifier.align === void 0 ? ">" : specifier.align + "";
	this.sign = specifier.sign === void 0 ? "-" : specifier.sign + "";
	this.symbol = specifier.symbol === void 0 ? "" : specifier.symbol + "";
	this.zero = !!specifier.zero;
	this.width = specifier.width === void 0 ? void 0 : +specifier.width;
	this.comma = !!specifier.comma;
	this.precision = specifier.precision === void 0 ? void 0 : +specifier.precision;
	this.trim = !!specifier.trim;
	this.type = specifier.type === void 0 ? "" : specifier.type + "";
});
/** @line 76 */
(function L(n) {
	((this.fill = n.fill === void 0 ? " " : n.fill + ""),
		(this.align = n.align === void 0 ? ">" : n.align + ""),
		(this.sign = n.sign === void 0 ? "-" : n.sign + ""),
		(this.symbol = n.symbol === void 0 ? "" : n.symbol + ""),
		(this.zero = !!n.zero),
		(this.width = n.width === void 0 ? void 0 : +n.width),
		(this.comma = !!n.comma),
		(this.precision = n.precision === void 0 ? void 0 : +n.precision),
		(this.trim = !!n.trim),
		(this.type = n.type === void 0 ? "" : n.type + ""));
});
/** @line 76 */
(function f(i) {
	((this.fill = void 0 === i.fill ? " " : i.fill + ""),
		(this.align = void 0 === i.align ? ">" : i.align + ""),
		(this.sign = void 0 === i.sign ? "-" : i.sign + ""),
		(this.symbol = void 0 === i.symbol ? "" : i.symbol + ""),
		(this.zero = !!i.zero),
		(this.width = void 0 === i.width ? void 0 : +i.width),
		(this.comma = !!i.comma),
		(this.precision = void 0 === i.precision ? void 0 : +i.precision),
		(this.trim = !!i.trim),
		(this.type = void 0 === i.type ? "" : i.type + ""));
});
/** @line 89 */
(function () {
	return (
		this.fill +
		this.align +
		this.sign +
		this.symbol +
		(this.zero ? "0" : "") +
		(this.width === void 0 ? "" : Math.max(1, this.width | 0)) +
		(this.comma ? "," : "") +
		(this.precision === void 0 ? "" : "." + Math.max(0, this.precision | 0)) +
		(this.trim ? "~" : "") +
		this.type
	);
});
/** @line 89 */
(function () {
	return (
		this.fill +
		this.align +
		this.sign +
		this.symbol +
		(this.zero ? "0" : "") +
		(void 0 === this.width ? "" : Math.max(1, 0 | this.width)) +
		(this.comma ? "," : "") +
		(void 0 === this.precision ? "" : "." + Math.max(0, 0 | this.precision)) +
		(this.trim ? "~" : "") +
		this.type
	);
});
/** @line 103 */
(function formatTrim(s) {
	out: for (var n = s.length, i = 1, i0 = -1, i1; i < n; ++i) {
		switch (s[i]) {
			case ".":
				i0 = i1 = i;
				break;
			case "0":
				if (i0 === 0) i0 = i;
				i1 = i;
				break;
			default:
				if (!+s[i]) break out;
				if (i0 > 0) i0 = 0;
				break;
		}
	}
	return i0 > 0 ? s.slice(0, i0) + s.slice(i1 + 1) : s;
});
/** @line 103 */
(function an(n) {
	n: for (var t = n.length, e = 1, i = -1, o; e < t; ++e)
		switch (n[e]) {
			case ".":
				i = o = e;
				break;
			case "0":
				(i === 0 && (i = e), (o = e));
				break;
			default:
				if (!+n[e]) break n;
				i > 0 && (i = 0);
				break;
		}
	return i > 0 ? n.slice(0, i) + n.slice(o + 1) : n;
});
/** @line 116 */
(function formatPrefixAuto(x, p) {
	var d = formatDecimalParts(x, p);
	if (!d) return ((prefixExponent = void 0), x.toPrecision(p));
	var coefficient = d[0],
		exponent2 = d[1],
		i = exponent2 - (prefixExponent = Math.max(-8, Math.min(8, Math.floor(exponent2 / 3))) * 3) + 1,
		n = coefficient.length;
	return i === n
		? coefficient
		: i > n
			? coefficient + new Array(i - n + 1).join("0")
			: i > 0
				? coefficient.slice(0, i) + "." + coefficient.slice(i)
				: "0." + new Array(1 - i).join("0") + formatDecimalParts(x, Math.max(0, p + i - 1))[0];
});
/** @line 116 */
(function (t, r) {
	var n = c(t, r);
	if (!n) return ((i = void 0), t.toPrecision(r));
	var e = n[0],
		o = n[1],
		a = o - (i = 3 * Math.max(-8, Math.min(8, Math.floor(o / 3)))) + 1,
		s = e.length;
	return a === s
		? e
		: a > s
			? e + Array(a - s + 1).join("0")
			: a > 0
				? e.slice(0, a) + "." + e.slice(a)
				: "0." + Array(1 - a).join("0") + c(t, Math.max(0, r + a - 1))[0];
});
/** @line 129 */
(function formatRounded(x, p) {
	var d = formatDecimalParts(x, p);
	if (!d) return x + "";
	var coefficient = d[0],
		exponent2 = d[1];
	return exponent2 < 0
		? "0." + new Array(-exponent2).join("0") + coefficient
		: coefficient.length > exponent2 + 1
			? coefficient.slice(0, exponent2 + 1) + "." + coefficient.slice(exponent2 + 1)
			: coefficient + new Array(exponent2 - coefficient.length + 2).join("0");
});
/** @line 129 */
(function m(i, t) {
	var r = c(i, t);
	if (!r) return i + "";
	var n = r[0],
		e = r[1];
	return e < 0
		? "0." + Array(-e).join("0") + n
		: n.length > e + 1
			? n.slice(0, e + 1) + "." + n.slice(e + 1)
			: n + Array(e - n.length + 2).join("0");
});
/** @line 162 */
(function formatLocale(locale2) {
	var group =
			locale2.grouping === void 0 || locale2.thousands === void 0
				? identity
				: formatGroup(map.call(locale2.grouping, Number), locale2.thousands + ""),
		currencyPrefix = locale2.currency === void 0 ? "" : locale2.currency[0] + "",
		currencySuffix = locale2.currency === void 0 ? "" : locale2.currency[1] + "",
		decimal = locale2.decimal === void 0 ? "." : locale2.decimal + "",
		numerals =
			locale2.numerals === void 0 ? identity : formatNumerals(map.call(locale2.numerals, String)),
		percent = locale2.percent === void 0 ? "%" : locale2.percent + "",
		minus = locale2.minus === void 0 ? "\u2212" : locale2.minus + "",
		nan = locale2.nan === void 0 ? "NaN" : locale2.nan + "";
	function newFormat(specifier, options) {
		specifier = formatSpecifier(specifier);
		var fill = specifier.fill,
			align = specifier.align,
			sign = specifier.sign,
			symbol = specifier.symbol,
			zero = specifier.zero,
			width = specifier.width,
			comma = specifier.comma,
			precision = specifier.precision,
			trim = specifier.trim,
			type = specifier.type;
		if (type === "n") ((comma = true), (type = "g"));
		else if (!formatTypes[type])
			(precision === void 0 && (precision = 12), (trim = true), (type = "g"));
		if (zero || (fill === "0" && align === "=")) ((zero = true), (fill = "0"), (align = "="));
		var prefix =
				(options && options.prefix !== void 0 ? options.prefix : "") +
				(symbol === "$"
					? currencyPrefix
					: symbol === "#" && /[boxX]/.test(type)
						? "0" + type.toLowerCase()
						: ""),
			suffix =
				(symbol === "$" ? currencySuffix : /[%p]/.test(type) ? percent : "") +
				(options && options.suffix !== void 0 ? options.suffix : "");
		var formatType = formatTypes[type],
			maybeSuffix = /[defgprs%]/.test(type);
		precision =
			precision === void 0
				? 6
				: /[gprs]/.test(type)
					? Math.max(1, Math.min(21, precision))
					: Math.max(0, Math.min(20, precision));
		function format2(value) {
			var valuePrefix = prefix,
				valueSuffix = suffix,
				i,
				n,
				c;
			if (type === "c") {
				valueSuffix = formatType(value) + valueSuffix;
				value = "";
			} else {
				value = +value;
				var valueNegative = value < 0 || 1 / value < 0;
				value = isNaN(value) ? nan : formatType(Math.abs(value), precision);
				if (trim) value = formatTrim(value);
				if (valueNegative && +value === 0 && sign !== "+") valueNegative = false;
				valuePrefix =
					(valueNegative
						? sign === "("
							? sign
							: minus
						: sign === "-" || sign === "("
							? ""
							: sign) + valuePrefix;
				valueSuffix =
					(type === "s" && !isNaN(value) && prefixExponent !== void 0
						? prefixes[8 + prefixExponent / 3]
						: "") +
					valueSuffix +
					(valueNegative && sign === "(" ? ")" : "");
				if (maybeSuffix) {
					((i = -1), (n = value.length));
					while (++i < n) {
						if (((c = value.charCodeAt(i)), 48 > c || c > 57)) {
							valueSuffix =
								(c === 46 ? decimal + value.slice(i + 1) : value.slice(i)) + valueSuffix;
							value = value.slice(0, i);
							break;
						}
					}
				}
			}
			if (comma && !zero) value = group(value, Infinity);
			var length = valuePrefix.length + value.length + valueSuffix.length,
				padding = length < width ? new Array(width - length + 1).join(fill) : "";
			if (comma && zero)
				((value = group(padding + value, padding.length ? width - valueSuffix.length : Infinity)),
					(padding = ""));
			switch (align) {
				case "<":
					value = valuePrefix + value + valueSuffix + padding;
					break;
				case "=":
					value = valuePrefix + padding + value + valueSuffix;
					break;
				case "^":
					value =
						padding.slice(0, (length = padding.length >> 1)) +
						valuePrefix +
						value +
						valueSuffix +
						padding.slice(length);
					break;
				default:
					value = padding + valuePrefix + value + valueSuffix;
					break;
			}
			return numerals(value);
		}
		format2.toString = function () {
			return specifier + "";
		};
		return format2;
	}
	function formatPrefix2(specifier, value) {
		var e = Math.max(-8, Math.min(8, Math.floor(exponent(value) / 3))) * 3,
			k = Math.pow(10, -e),
			f = newFormat(((specifier = formatSpecifier(specifier)), (specifier.type = "f"), specifier), {
				suffix: prefixes[8 + e / 3],
			});
		return function (value2) {
			return f(k * value2);
		};
	}
	return {
		format: newFormat,
		formatPrefix: formatPrefix2,
	};
});
/** @line 162 */
(function B(n) {
	var t =
			n.grouping === void 0 || n.thousands === void 0
				? Y
				: rn(Z.call(n.grouping, Number), n.thousands + ""),
		e = n.currency === void 0 ? "" : n.currency[0] + "",
		i = n.currency === void 0 ? "" : n.currency[1] + "",
		o = n.decimal === void 0 ? "." : n.decimal + "",
		f = n.numerals === void 0 ? Y : en(Z.call(n.numerals, String)),
		c = n.percent === void 0 ? "%" : n.percent + "",
		h = n.minus === void 0 ? "\u2212" : n.minus + "",
		p = n.nan === void 0 ? "NaN" : n.nan + "";
	function D(a, g) {
		a = E(a);
		var l = a.fill,
			w = a.align,
			m = a.sign,
			S = a.symbol,
			k = a.zero,
			T = a.width,
			$ = a.comma,
			y = a.precision,
			G = a.trim,
			d = a.type;
		(d === "n" ? (($ = !0), (d = "g")) : U[d] || (y === void 0 && (y = 12), (G = !0), (d = "g")),
			(k || (l === "0" && w === "=")) && ((k = !0), (l = "0"), (w = "=")));
		var V =
				(g && g.prefix !== void 0 ? g.prefix : "") +
				(S === "$" ? e : S === "#" && /[boxX]/.test(d) ? "0" + d.toLowerCase() : ""),
			W = (S === "$" ? i : /[%p]/.test(d) ? c : "") + (g && g.suffix !== void 0 ? g.suffix : ""),
			I = U[d],
			_ = /[defgprs%]/.test(d);
		y =
			y === void 0
				? 6
				: /[gprs]/.test(d)
					? Math.max(1, Math.min(21, y))
					: Math.max(0, Math.min(20, y));
		function R(r) {
			var M = V,
				u = W,
				x,
				X,
				P;
			if (d === "c") ((u = I(r) + u), (r = ""));
			else {
				r = +r;
				var z = r < 0 || 1 / r < 0;
				if (
					((r = isNaN(r) ? p : I(Math.abs(r), y)),
					G && (r = an(r)),
					z && +r == 0 && m !== "+" && (z = !1),
					(M = (z ? (m === "(" ? m : h) : m === "-" || m === "(" ? "" : m) + M),
					(u =
						(d === "s" && !isNaN(r) && F !== void 0 ? q[8 + F / 3] : "") +
						u +
						(z && m === "(" ? ")" : "")),
					_)
				) {
					for (x = -1, X = r.length; ++x < X;)
						if (((P = r.charCodeAt(x)), 48 > P || P > 57)) {
							((u = (P === 46 ? o + r.slice(x + 1) : r.slice(x)) + u), (r = r.slice(0, x)));
							break;
						}
				}
			}
			$ && !k && (r = t(r, 1 / 0));
			var A = M.length + r.length + u.length,
				s = A < T ? new Array(T - A + 1).join(l) : "";
			switch (($ && k && ((r = t(s + r, s.length ? T - u.length : 1 / 0)), (s = "")), w)) {
				case "<":
					r = M + r + u + s;
					break;
				case "=":
					r = M + s + r + u;
					break;
				case "^":
					r = s.slice(0, (A = s.length >> 1)) + M + r + u + s.slice(A);
					break;
				default:
					r = s + M + r + u;
					break;
			}
			return f(r);
		}
		return (
			(R.toString = function () {
				return a + "";
			}),
			R
		);
	}
	function Q(a, g) {
		var l = Math.max(-8, Math.min(8, Math.floor(b(g) / 3))) * 3,
			w = Math.pow(10, -l),
			m = D(((a = E(a)), (a.type = "f"), a), { suffix: q[8 + l / 3] });
		return function (S) {
			return m(w * S);
		};
	}
	return { format: D, formatPrefix: Q };
});
/** @line 162 */
(function M(t) {
	var r,
		n,
		e,
		o =
			void 0 === t.grouping || void 0 === t.thousands
				? g
				: ((r = p.call(t.grouping, Number)),
					(n = t.thousands + ""),
					function (i, t) {
						for (
							var e = i.length, o = [], a = 0, s = r[0], c = 0;
							e > 0 &&
							s > 0 &&
							(c + s + 1 > t && (s = Math.max(1, t - c)),
							o.push(i.substring((e -= s), e + s)),
							!((c += s + 1) > t));
						)
							s = r[(a = (a + 1) % r.length)];
						return o.reverse().join(n);
					}),
		a = void 0 === t.currency ? "" : t.currency[0] + "",
		s = void 0 === t.currency ? "" : t.currency[1] + "",
		c = void 0 === t.decimal ? "." : t.decimal + "",
		l =
			void 0 === t.numerals
				? g
				: ((e = p.call(t.numerals, String)),
					function (i) {
						return i.replace(/[0-9]/g, function (i) {
							return e[+i];
						});
					}),
		f = void 0 === t.percent ? "%" : t.percent + "",
		m = void 0 === t.minus ? "−" : t.minus + "",
		M = void 0 === t.nan ? "NaN" : t.nan + "";
	function x(t, r) {
		var n = (t = u(t)).fill,
			e = t.align,
			h = t.sign,
			g = t.symbol,
			p = t.zero,
			x = t.width,
			y = t.comma,
			b = t.precision,
			w = t.trim,
			S = t.type;
		("n" === S ? ((y = !0), (S = "g")) : d[S] || (void 0 === b && (b = 12), (w = !0), (S = "g")),
			(p || ("0" === n && "=" === e)) && ((p = !0), (n = "0"), (e = "=")));
		var k =
				(r && void 0 !== r.prefix ? r.prefix : "") +
				("$" === g ? a : "#" === g && /[boxX]/.test(S) ? "0" + S.toLowerCase() : ""),
			P = ("$" === g ? s : /[%p]/.test(S) ? f : "") + (r && void 0 !== r.suffix ? r.suffix : ""),
			j = d[S],
			z = /[defgprs%]/.test(S);
		function A(t) {
			var r,
				a,
				s,
				u = k,
				f = P;
			if ("c" === S) ((f = j(t) + f), (t = ""));
			else {
				var d = (t *= 1) < 0 || 1 / t < 0;
				if (
					((t = isNaN(t) ? M : j(Math.abs(t), b)),
					w &&
						(t = (function (i) {
							i: for (var t, r = i.length, n = 1, e = -1; n < r; ++n)
								switch (i[n]) {
									case ".":
										e = t = n;
										break;
									case "0":
										(0 === e && (e = n), (t = n));
										break;
									default:
										if (!+i[n]) break i;
										e > 0 && (e = 0);
								}
							return e > 0 ? i.slice(0, e) + i.slice(t + 1) : i;
						})(t)),
					d && 0 == +t && "+" !== h && (d = !1),
					(u = (d ? ("(" === h ? h : m) : "-" === h || "(" === h ? "" : h) + u),
					(f =
						("s" !== S || isNaN(t) || void 0 === i ? "" : v[8 + i / 3]) +
						f +
						(d && "(" === h ? ")" : "")),
					z)
				) {
					for (r = -1, a = t.length; ++r < a;)
						if (48 > (s = t.charCodeAt(r)) || s > 57) {
							((f = (46 === s ? c + t.slice(r + 1) : t.slice(r)) + f), (t = t.slice(0, r)));
							break;
						}
				}
			}
			y && !p && (t = o(t, 1 / 0));
			var g = u.length + t.length + f.length,
				A = g < x ? Array(x - g + 1).join(n) : "";
			switch ((y && p && ((t = o(A + t, A.length ? x - f.length : 1 / 0)), (A = "")), e)) {
				case "<":
					t = u + t + f + A;
					break;
				case "=":
					t = u + A + t + f;
					break;
				case "^":
					t = A.slice(0, (g = A.length >> 1)) + u + t + f + A.slice(g);
					break;
				default:
					t = A + u + t + f;
			}
			return l(t);
		}
		return (
			(b =
				void 0 === b
					? 6
					: /[gprs]/.test(S)
						? Math.max(1, Math.min(21, b))
						: Math.max(0, Math.min(20, b))),
			(A.toString = function () {
				return t + "";
			}),
			A
		);
	}
	return {
		format: x,
		formatPrefix: function (i, t) {
			var r = 3 * Math.max(-8, Math.min(8, Math.floor(h(t) / 3))),
				n = Math.pow(10, -r),
				e = x((((i = u(i)).type = "f"), i), { suffix: v[8 + r / 3] });
			return function (i) {
				return e(n * i);
			};
		},
	};
});
/** @line 172 */
(function newFormat(specifier, options) {
	specifier = formatSpecifier(specifier);
	var fill = specifier.fill,
		align = specifier.align,
		sign = specifier.sign,
		symbol = specifier.symbol,
		zero = specifier.zero,
		width = specifier.width,
		comma = specifier.comma,
		precision = specifier.precision,
		trim = specifier.trim,
		type = specifier.type;
	if (type === "n") ((comma = true), (type = "g"));
	else if (!formatTypes[type])
		(precision === void 0 && (precision = 12), (trim = true), (type = "g"));
	if (zero || (fill === "0" && align === "=")) ((zero = true), (fill = "0"), (align = "="));
	var prefix =
			(options && options.prefix !== void 0 ? options.prefix : "") +
			(symbol === "$"
				? currencyPrefix
				: symbol === "#" && /[boxX]/.test(type)
					? "0" + type.toLowerCase()
					: ""),
		suffix =
			(symbol === "$" ? currencySuffix : /[%p]/.test(type) ? percent : "") +
			(options && options.suffix !== void 0 ? options.suffix : "");
	var formatType = formatTypes[type],
		maybeSuffix = /[defgprs%]/.test(type);
	precision =
		precision === void 0
			? 6
			: /[gprs]/.test(type)
				? Math.max(1, Math.min(21, precision))
				: Math.max(0, Math.min(20, precision));
	function format2(value) {
		var valuePrefix = prefix,
			valueSuffix = suffix,
			i,
			n,
			c;
		if (type === "c") {
			valueSuffix = formatType(value) + valueSuffix;
			value = "";
		} else {
			value = +value;
			var valueNegative = value < 0 || 1 / value < 0;
			value = isNaN(value) ? nan : formatType(Math.abs(value), precision);
			if (trim) value = formatTrim(value);
			if (valueNegative && +value === 0 && sign !== "+") valueNegative = false;
			valuePrefix =
				(valueNegative ? (sign === "(" ? sign : minus) : sign === "-" || sign === "(" ? "" : sign) +
				valuePrefix;
			valueSuffix =
				(type === "s" && !isNaN(value) && prefixExponent !== void 0
					? prefixes[8 + prefixExponent / 3]
					: "") +
				valueSuffix +
				(valueNegative && sign === "(" ? ")" : "");
			if (maybeSuffix) {
				((i = -1), (n = value.length));
				while (++i < n) {
					if (((c = value.charCodeAt(i)), 48 > c || c > 57)) {
						valueSuffix = (c === 46 ? decimal + value.slice(i + 1) : value.slice(i)) + valueSuffix;
						value = value.slice(0, i);
						break;
					}
				}
			}
		}
		if (comma && !zero) value = group(value, Infinity);
		var length = valuePrefix.length + value.length + valueSuffix.length,
			padding = length < width ? new Array(width - length + 1).join(fill) : "";
		if (comma && zero)
			((value = group(padding + value, padding.length ? width - valueSuffix.length : Infinity)),
				(padding = ""));
		switch (align) {
			case "<":
				value = valuePrefix + value + valueSuffix + padding;
				break;
			case "=":
				value = valuePrefix + padding + value + valueSuffix;
				break;
			case "^":
				value =
					padding.slice(0, (length = padding.length >> 1)) +
					valuePrefix +
					value +
					valueSuffix +
					padding.slice(length);
				break;
			default:
				value = padding + valuePrefix + value + valueSuffix;
				break;
		}
		return numerals(value);
	}
	format2.toString = function () {
		return specifier + "";
	};
	return format2;
});
/** @line 172 */
(function D(a, g) {
	a = E(a);
	var l = a.fill,
		w = a.align,
		m = a.sign,
		S = a.symbol,
		k = a.zero,
		T = a.width,
		$ = a.comma,
		y = a.precision,
		G = a.trim,
		d = a.type;
	(d === "n" ? (($ = !0), (d = "g")) : U[d] || (y === void 0 && (y = 12), (G = !0), (d = "g")),
		(k || (l === "0" && w === "=")) && ((k = !0), (l = "0"), (w = "=")));
	var V =
			(g && g.prefix !== void 0 ? g.prefix : "") +
			(S === "$" ? e : S === "#" && /[boxX]/.test(d) ? "0" + d.toLowerCase() : ""),
		W = (S === "$" ? i : /[%p]/.test(d) ? c : "") + (g && g.suffix !== void 0 ? g.suffix : ""),
		I = U[d],
		_ = /[defgprs%]/.test(d);
	y =
		y === void 0
			? 6
			: /[gprs]/.test(d)
				? Math.max(1, Math.min(21, y))
				: Math.max(0, Math.min(20, y));
	function R(r) {
		var M = V,
			u = W,
			x,
			X,
			P;
		if (d === "c") ((u = I(r) + u), (r = ""));
		else {
			r = +r;
			var z = r < 0 || 1 / r < 0;
			if (
				((r = isNaN(r) ? p : I(Math.abs(r), y)),
				G && (r = an(r)),
				z && +r == 0 && m !== "+" && (z = !1),
				(M = (z ? (m === "(" ? m : h) : m === "-" || m === "(" ? "" : m) + M),
				(u =
					(d === "s" && !isNaN(r) && F !== void 0 ? q[8 + F / 3] : "") +
					u +
					(z && m === "(" ? ")" : "")),
				_)
			) {
				for (x = -1, X = r.length; ++x < X;)
					if (((P = r.charCodeAt(x)), 48 > P || P > 57)) {
						((u = (P === 46 ? o + r.slice(x + 1) : r.slice(x)) + u), (r = r.slice(0, x)));
						break;
					}
			}
		}
		$ && !k && (r = t(r, 1 / 0));
		var A = M.length + r.length + u.length,
			s = A < T ? new Array(T - A + 1).join(l) : "";
		switch (($ && k && ((r = t(s + r, s.length ? T - u.length : 1 / 0)), (s = "")), w)) {
			case "<":
				r = M + r + u + s;
				break;
			case "=":
				r = M + s + r + u;
				break;
			case "^":
				r = s.slice(0, (A = s.length >> 1)) + M + r + u + s.slice(A);
				break;
			default:
				r = s + M + r + u;
				break;
		}
		return f(r);
	}
	return (
		(R.toString = function () {
			return a + "";
		}),
		R
	);
});
/** @line 172 */
(function x(t, r) {
	var n = (t = u(t)).fill,
		e = t.align,
		h = t.sign,
		g = t.symbol,
		p = t.zero,
		x = t.width,
		y = t.comma,
		b = t.precision,
		w = t.trim,
		S = t.type;
	("n" === S ? ((y = !0), (S = "g")) : d[S] || (void 0 === b && (b = 12), (w = !0), (S = "g")),
		(p || ("0" === n && "=" === e)) && ((p = !0), (n = "0"), (e = "=")));
	var k =
			(r && void 0 !== r.prefix ? r.prefix : "") +
			("$" === g ? a : "#" === g && /[boxX]/.test(S) ? "0" + S.toLowerCase() : ""),
		P = ("$" === g ? s : /[%p]/.test(S) ? f : "") + (r && void 0 !== r.suffix ? r.suffix : ""),
		j = d[S],
		z = /[defgprs%]/.test(S);
	function A(t) {
		var r,
			a,
			s,
			u = k,
			f = P;
		if ("c" === S) ((f = j(t) + f), (t = ""));
		else {
			var d = (t *= 1) < 0 || 1 / t < 0;
			if (
				((t = isNaN(t) ? M : j(Math.abs(t), b)),
				w &&
					(t = (function (i) {
						i: for (var t, r = i.length, n = 1, e = -1; n < r; ++n)
							switch (i[n]) {
								case ".":
									e = t = n;
									break;
								case "0":
									(0 === e && (e = n), (t = n));
									break;
								default:
									if (!+i[n]) break i;
									e > 0 && (e = 0);
							}
						return e > 0 ? i.slice(0, e) + i.slice(t + 1) : i;
					})(t)),
				d && 0 == +t && "+" !== h && (d = !1),
				(u = (d ? ("(" === h ? h : m) : "-" === h || "(" === h ? "" : h) + u),
				(f =
					("s" !== S || isNaN(t) || void 0 === i ? "" : v[8 + i / 3]) +
					f +
					(d && "(" === h ? ")" : "")),
				z)
			) {
				for (r = -1, a = t.length; ++r < a;)
					if (48 > (s = t.charCodeAt(r)) || s > 57) {
						((f = (46 === s ? c + t.slice(r + 1) : t.slice(r)) + f), (t = t.slice(0, r)));
						break;
					}
			}
		}
		y && !p && (t = o(t, 1 / 0));
		var g = u.length + t.length + f.length,
			A = g < x ? Array(x - g + 1).join(n) : "";
		switch ((y && p && ((t = o(A + t, A.length ? x - f.length : 1 / 0)), (A = "")), e)) {
			case "<":
				t = u + t + f + A;
				break;
			case "=":
				t = u + A + t + f;
				break;
			case "^":
				t = A.slice(0, (g = A.length >> 1)) + u + t + f + A.slice(g);
				break;
			default:
				t = A + u + t + f;
		}
		return l(t);
	}
	return (
		(b =
			void 0 === b
				? 6
				: /[gprs]/.test(S)
					? Math.max(1, Math.min(21, b))
					: Math.max(0, Math.min(20, b))),
		(A.toString = function () {
			return t + "";
		}),
		A
	);
});
/** @line 214 */
(function format2(value) {
	var valuePrefix = prefix,
		valueSuffix = suffix,
		i,
		n,
		c;
	if (type === "c") {
		valueSuffix = formatType(value) + valueSuffix;
		value = "";
	} else {
		value = +value;
		var valueNegative = value < 0 || 1 / value < 0;
		value = isNaN(value) ? nan : formatType(Math.abs(value), precision);
		if (trim) value = formatTrim(value);
		if (valueNegative && +value === 0 && sign !== "+") valueNegative = false;
		valuePrefix =
			(valueNegative ? (sign === "(" ? sign : minus) : sign === "-" || sign === "(" ? "" : sign) +
			valuePrefix;
		valueSuffix =
			(type === "s" && !isNaN(value) && prefixExponent !== void 0
				? prefixes[8 + prefixExponent / 3]
				: "") +
			valueSuffix +
			(valueNegative && sign === "(" ? ")" : "");
		if (maybeSuffix) {
			((i = -1), (n = value.length));
			while (++i < n) {
				if (((c = value.charCodeAt(i)), 48 > c || c > 57)) {
					valueSuffix = (c === 46 ? decimal + value.slice(i + 1) : value.slice(i)) + valueSuffix;
					value = value.slice(0, i);
					break;
				}
			}
		}
	}
	if (comma && !zero) value = group(value, Infinity);
	var length = valuePrefix.length + value.length + valueSuffix.length,
		padding = length < width ? new Array(width - length + 1).join(fill) : "";
	if (comma && zero)
		((value = group(padding + value, padding.length ? width - valueSuffix.length : Infinity)),
			(padding = ""));
	switch (align) {
		case "<":
			value = valuePrefix + value + valueSuffix + padding;
			break;
		case "=":
			value = valuePrefix + padding + value + valueSuffix;
			break;
		case "^":
			value =
				padding.slice(0, (length = padding.length >> 1)) +
				valuePrefix +
				value +
				valueSuffix +
				padding.slice(length);
			break;
		default:
			value = padding + valuePrefix + value + valueSuffix;
			break;
	}
	return numerals(value);
});
/** @line 214 */
(function R(r) {
	var M = V,
		u = W,
		x,
		X,
		P;
	if (d === "c") ((u = I(r) + u), (r = ""));
	else {
		r = +r;
		var z = r < 0 || 1 / r < 0;
		if (
			((r = isNaN(r) ? p : I(Math.abs(r), y)),
			G && (r = an(r)),
			z && +r == 0 && m !== "+" && (z = !1),
			(M = (z ? (m === "(" ? m : h) : m === "-" || m === "(" ? "" : m) + M),
			(u =
				(d === "s" && !isNaN(r) && F !== void 0 ? q[8 + F / 3] : "") +
				u +
				(z && m === "(" ? ")" : "")),
			_)
		) {
			for (x = -1, X = r.length; ++x < X;)
				if (((P = r.charCodeAt(x)), 48 > P || P > 57)) {
					((u = (P === 46 ? o + r.slice(x + 1) : r.slice(x)) + u), (r = r.slice(0, x)));
					break;
				}
		}
	}
	$ && !k && (r = t(r, 1 / 0));
	var A = M.length + r.length + u.length,
		s = A < T ? new Array(T - A + 1).join(l) : "";
	switch (($ && k && ((r = t(s + r, s.length ? T - u.length : 1 / 0)), (s = "")), w)) {
		case "<":
			r = M + r + u + s;
			break;
		case "=":
			r = M + s + r + u;
			break;
		case "^":
			r = s.slice(0, (A = s.length >> 1)) + M + r + u + s.slice(A);
			break;
		default:
			r = s + M + r + u;
			break;
	}
	return f(r);
});
/** @line 214 */
(function A(t) {
	var r,
		a,
		s,
		u = k,
		f = P;
	if ("c" === S) ((f = j(t) + f), (t = ""));
	else {
		var d = (t *= 1) < 0 || 1 / t < 0;
		if (
			((t = isNaN(t) ? M : j(Math.abs(t), b)),
			w &&
				(t = (function (i) {
					i: for (var t, r = i.length, n = 1, e = -1; n < r; ++n)
						switch (i[n]) {
							case ".":
								e = t = n;
								break;
							case "0":
								(0 === e && (e = n), (t = n));
								break;
							default:
								if (!+i[n]) break i;
								e > 0 && (e = 0);
						}
					return e > 0 ? i.slice(0, e) + i.slice(t + 1) : i;
				})(t)),
			d && 0 == +t && "+" !== h && (d = !1),
			(u = (d ? ("(" === h ? h : m) : "-" === h || "(" === h ? "" : h) + u),
			(f =
				("s" !== S || isNaN(t) || void 0 === i ? "" : v[8 + i / 3]) +
				f +
				(d && "(" === h ? ")" : "")),
			z)
		) {
			for (r = -1, a = t.length; ++r < a;)
				if (48 > (s = t.charCodeAt(r)) || s > 57) {
					((f = (46 === s ? c + t.slice(r + 1) : t.slice(r)) + f), (t = t.slice(0, r)));
					break;
				}
		}
	}
	y && !p && (t = o(t, 1 / 0));
	var g = u.length + t.length + f.length,
		A = g < x ? Array(x - g + 1).join(n) : "";
	switch ((y && p && ((t = o(A + t, A.length ? x - f.length : 1 / 0)), (A = "")), e)) {
		case "<":
			t = u + t + f + A;
			break;
		case "=":
			t = u + A + t + f;
			break;
		case "^":
			t = A.slice(0, (g = A.length >> 1)) + u + t + f + A.slice(g);
			break;
		default:
			t = A + u + t + f;
	}
	return l(t);
});
/** @line 283 */
(function formatPrefix2(specifier, value) {
	var e = Math.max(-8, Math.min(8, Math.floor(exponent(value) / 3))) * 3,
		k = Math.pow(10, -e),
		f = newFormat(((specifier = formatSpecifier(specifier)), (specifier.type = "f"), specifier), {
			suffix: prefixes[8 + e / 3],
		});
	return function (value2) {
		return f(k * value2);
	};
});
/** @line 283 */
(function (i, t) {
	var r = 3 * Math.max(-8, Math.min(8, Math.floor(h(t) / 3))),
		n = Math.pow(10, -r),
		e = x((((i = u(i)).type = "f"), i), { suffix: v[8 + r / 3] });
	return function (i) {
		return e(n * i);
	};
});
/** @line 319 */
(function precisionPrefix(step, value) {
	return Math.max(
		0,
		Math.max(-8, Math.min(8, Math.floor(exponent(value) / 3))) * 3 - exponent(Math.abs(step)),
	);
});
/** @line 319 */
(function b(i, t) {
	return Math.max(0, 3 * Math.max(-8, Math.min(8, Math.floor(h(t) / 3))) - h(Math.abs(i)));
});
/** @line 323 */
(function precisionRound(step, max) {
	((step = Math.abs(step)), (max = Math.abs(max) - step));
	return Math.max(0, exponent(max) - exponent(step)) + 1;
});
/** @line 323 */
(function hn(n, t) {
	return ((n = Math.abs(n)), (t = Math.abs(t) - n), Math.max(0, b(t) - b(n)) + 1);
});
/** @line 323 */
(function w(i, t) {
	return Math.max(0, h((t = Math.abs(t) - (i = Math.abs(i)))) - h(i)) + 1;
});
