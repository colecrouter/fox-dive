// Reference data only. Adapted from readable and minified builds, with isolated function wrappers and formatting.
// See REFERENCES-LICENSE.txt for upstream notices.
/**
 * @package qs
 * @version 6.17.2
 * @source https://unpkg.com/qs@6.17.2/lib/parse.js
 * @license BSD-3-Clause
 */
/** @line 11 */
(function isPlainContainer2(value) {
	if (!value || typeof value !== "object") {
		return false;
	}
	if (isArray(value)) {
		return true;
	}
	var proto = getPrototypeOf(value);
	return proto === Object.prototype || proto === null;
});
/** @line 11 */
(function (e) {
	if (!e || typeof e != "object") return !1;
	if (j(e)) return !0;
	var r = qa(e);
	return r === Object.prototype || r === null;
});
/** @line 11 */
(function (e) {
	if (!e || "object" != typeof e) return !1;
	if (i(e)) return !0;
	var t = a(e);
	return t === Object.prototype || null === t;
});
/** @line 22 */
(function emptyCopyOf2(value, options) {
	if (isArray(value)) {
		var arr = [];
		arr.length = value.length;
		return arr;
	}
	return options.plainObjects || getPrototypeOf(value) === null ? { __proto__: null } : {};
});
/** @line 22 */
(function (e, r) {
	if (j(e)) {
		var n = [];
		return ((n.length = e.length), n);
	}
	return r.plainObjects || qa(e) === null ? { __proto__: null } : {};
});
/** @line 22 */
(function (e, t) {
	if (i(e)) {
		var r = [];
		return ((r.length = e.length), r);
	}
	return t.plainObjects || null === a(e) ? { __proto__: null } : {};
});
/** @line 32 */
(function copyInput2(input, options) {
	var copies = getSideChannel();
	var result = {};
	var queue = [{ source: input, target: result }];
	for (var i = 0; i < queue.length; ++i) {
		var source = queue[i].source;
		var target = queue[i].target;
		var keys = Object.keys(source);
		for (var j = 0; j < keys.length; ++j) {
			var value = source[keys[j]];
			if (isPlainContainer(value)) {
				if (!copies.has(value)) {
					var copy = emptyCopyOf(value, options);
					copies.set(value, copy);
					queue[queue.length] = { source: value, target: copy };
				}
				utils.setProperty(target, keys[j], copies.get(value));
			} else {
				utils.setProperty(target, keys[j], value);
			}
		}
	}
	return result;
});
/** @line 32 */
(function (e, r) {
	for (var n = Ca(), a = {}, o = [{ source: e, target: a }], i = 0; i < o.length; ++i)
		for (var l = o[i].source, f = o[i].target, u = Object.keys(l), c = 0; c < u.length; ++c) {
			var h = l[u[c]];
			if ($l(h)) {
				if (!n.has(h)) {
					var y = Tl(h, r);
					(n.set(h, y), (o[o.length] = { source: h, target: y }));
				}
				C.setProperty(f, u[c], n.get(h));
			} else C.setProperty(f, u[c], h);
		}
	return a;
});
/** @line 85 */
(function (str) {
	var skipLowSurrogate = false;
	return str.replace(/&#(\d+);(?=(?:&#(\d+);)?)/g, function ($0, numberStr, nextStr) {
		if (skipLowSurrogate) {
			skipLowSurrogate = false;
			return "";
		}
		var c = parseInt(numberStr, 10);
		if (c > 1114111) {
			return "\uFFFD";
		}
		if (c > 65535) {
			c -= 65536;
			return fromCharCode(55296 | (c >> 10), 56320 | (c & 1023));
		}
		if (c >= 55296 && c <= 57343) {
			var next = nextStr ? parseInt(nextStr, 10) : 0;
			if (c <= 56319 && next >= 56320 && next <= 57343) {
				skipLowSurrogate = true;
				return fromCharCode(c, next);
			}
			return "\uFFFD";
		}
		return fromCharCode(c);
	});
});
/** @line 85 */
(function (t) {
	var e = !1;
	return t.replace(/&#(\d+);(?=(?:&#(\d+);)?)/g, function (r, n, a) {
		if (e) return ((e = !1), "");
		var o = parseInt(n, 10);
		if (o > 1114111) return "\uFFFD";
		if (o > 65535) return ((o -= 65536), jr(55296 | (o >> 10), 56320 | (o & 1023)));
		if (o >= 55296 && o <= 57343) {
			var i = a ? parseInt(a, 10) : 0;
			return o <= 56319 && i >= 56320 && i <= 57343 ? ((e = !0), jr(o, i)) : "\uFFFD";
		}
		return jr(o);
	});
});
/** @line 85 */
(function (e) {
	var t = !1;
	return e.replace(/&#(\d+);(?=(?:&#(\d+);)?)/g, function (e, r, o) {
		if (t) return ((t = !1), "");
		var n = parseInt(r, 10);
		if (n > 1114111) return "�";
		if (n > 65535) return l(55296 | ((n -= 65536) >> 10), 56320 | (1023 & n));
		if (n >= 55296 && n <= 57343) {
			var i = o ? parseInt(o, 10) : 0;
			return n <= 56319 && i >= 56320 && i <= 57343 ? ((t = !0), l(n, i)) : "�";
		}
		return l(n);
	});
});
/** @line 87 */
(function ($0, numberStr, nextStr) {
	if (skipLowSurrogate) {
		skipLowSurrogate = false;
		return "";
	}
	var c = parseInt(numberStr, 10);
	if (c > 1114111) {
		return "\uFFFD";
	}
	if (c > 65535) {
		c -= 65536;
		return fromCharCode(55296 | (c >> 10), 56320 | (c & 1023));
	}
	if (c >= 55296 && c <= 57343) {
		var next = nextStr ? parseInt(nextStr, 10) : 0;
		if (c <= 56319 && next >= 56320 && next <= 57343) {
			skipLowSurrogate = true;
			return fromCharCode(c, next);
		}
		return "\uFFFD";
	}
	return fromCharCode(c);
});
/** @line 87 */
(function (r, n, a) {
	if (e) return ((e = !1), "");
	var o = parseInt(n, 10);
	if (o > 1114111) return "\uFFFD";
	if (o > 65535) return ((o -= 65536), jr(55296 | (o >> 10), 56320 | (o & 1023)));
	if (o >= 55296 && o <= 57343) {
		var i = a ? parseInt(a, 10) : 0;
		return o <= 56319 && i >= 56320 && i <= 57343 ? ((e = !0), jr(o, i)) : "\uFFFD";
	}
	return jr(o);
});
/** @line 87 */
(function (e, r, o) {
	if (t) return ((t = !1), "");
	var n = parseInt(r, 10);
	if (n > 1114111) return "�";
	if (n > 65535) return l(55296 | ((n -= 65536) >> 10), 56320 | (1023 & n));
	if (n >= 55296 && n <= 57343) {
		var i = o ? parseInt(o, 10) : 0;
		return n <= 56319 && i >= 56320 && i <= 57343 ? ((t = !0), l(n, i)) : "�";
	}
	return l(n);
});
/** @line 116 */
(function (val, options, currentArrayLength) {
	if (val && typeof val === "string" && options.comma && val.indexOf(",") > -1) {
		if (options.throwOnLimitExceeded) {
			var commaCount = 0;
			var commaIndex = val.indexOf(",");
			while (commaIndex > -1) {
				commaCount += 1;
				if (commaCount >= options.arrayLimit) {
					throw new RangeError(
						"Array limit exceeded. Only " +
							options.arrayLimit +
							" element" +
							(options.arrayLimit === 1 ? "" : "s") +
							" allowed in an array.",
					);
				}
				commaIndex = val.indexOf(",", commaIndex + 1);
			}
		}
		return val.split(",");
	}
	if (
		options.throwOnLimitExceeded &&
		currentArrayLength >= options.arrayLimit &&
		currentArrayLength > 0
	) {
		throw new RangeError(
			"Array limit exceeded. Only " +
				options.arrayLimit +
				" element" +
				(options.arrayLimit === 1 ? "" : "s") +
				" allowed in an array.",
		);
	}
	return val;
});
/** @line 116 */
(function (t, e, r) {
	if (t && typeof t == "string" && e.comma && t.indexOf(",") > -1) {
		if (e.throwOnLimitExceeded)
			for (var n = 0, a = t.indexOf(","); a > -1;) {
				if (((n += 1), n >= e.arrayLimit))
					throw new RangeError(
						"Array limit exceeded. Only " +
							e.arrayLimit +
							" element" +
							(e.arrayLimit === 1 ? "" : "s") +
							" allowed in an array.",
					);
				a = t.indexOf(",", a + 1);
			}
		return t.split(",");
	}
	if (e.throwOnLimitExceeded && r >= e.arrayLimit && r > 0)
		throw new RangeError(
			"Array limit exceeded. Only " +
				e.arrayLimit +
				" element" +
				(e.arrayLimit === 1 ? "" : "s") +
				" allowed in an array.",
		);
	return t;
});
/** @line 116 */
(function (e, t, r) {
	if (e && "string" == typeof e && t.comma && e.indexOf(",") > -1) {
		if (t.throwOnLimitExceeded)
			for (var o = 0, n = e.indexOf(","); n > -1;) {
				if ((o += 1) >= t.arrayLimit)
					throw RangeError(
						"Array limit exceeded. Only " +
							t.arrayLimit +
							" element" +
							(1 === t.arrayLimit ? "" : "s") +
							" allowed in an array.",
					);
				n = e.indexOf(",", n + 1);
			}
		return e.split(",");
	}
	if (t.throwOnLimitExceeded && r >= t.arrayLimit && r > 0)
		throw RangeError(
			"Array limit exceeded. Only " +
				t.arrayLimit +
				" element" +
				(1 === t.arrayLimit ? "" : "s") +
				" allowed in an array.",
		);
	return e;
});
/** @line 145 */
(function combineDuplicate2(existing, val, own, options) {
	var values = isArray(val) ? val : [val];
	if (
		own &&
		isArray(existing) &&
		!utils.isOverflow(val) &&
		existing.length + values.length <= options.arrayLimit
	) {
		var offset = existing.length;
		for (var i = 0; i < values.length; ++i) {
			if (has.call(values, i)) {
				existing[offset + i] = values[i];
			}
		}
		existing.length = offset + values.length;
		return existing;
	}
	return utils.combine(
		existing,
		val,
		options.arrayLimit,
		options.plainObjects,
		options.throwOnLimitExceeded,
	);
});
/** @line 145 */
(function (e, r, n, a) {
	var o = j(r) ? r : [r];
	if (n && j(e) && !C.isOverflow(r) && e.length + o.length <= a.arrayLimit) {
		for (var i = e.length, l = 0; l < o.length; ++l) ie.call(o, l) && (e[i + l] = o[l]);
		return ((e.length = i + o.length), e);
	}
	return C.combine(e, r, a.arrayLimit, a.plainObjects, a.throwOnLimitExceeded);
});
/** @line 173 */
(function topLevelDotsToBrackets2(key) {
	var result = "";
	var depth = 0;
	for (var i = 0; i < key.length; i += 1) {
		var cu = key.charCodeAt(i);
		if (cu === 91) {
			depth += 1;
			result += "[";
		} else if (cu === 93) {
			if (depth > 0) {
				depth -= 1;
			}
			result += "]";
		} else if (
			cu === 46 &&
			depth === 0 &&
			i + 1 < key.length &&
			key.charCodeAt(i + 1) !== 46 &&
			key.charCodeAt(i + 1) !== 91
		) {
			var start = i + 1;
			var j = start;
			while (j < key.length && key.charCodeAt(j) !== 46 && key.charCodeAt(j) !== 91) {
				j += 1;
			}
			result += "[" + key.slice(start, j) + "]";
			i = j - 1;
		} else {
			result += key.charAt(i);
		}
	}
	return result;
});
/** @line 173 */
(function (e) {
	for (var r = "", n = 0, a = 0; a < e.length; a += 1) {
		var o = e.charCodeAt(a);
		if (o === 91) ((n += 1), (r += "["));
		else if (o === 93) (n > 0 && (n -= 1), (r += "]"));
		else if (
			o === 46 &&
			n === 0 &&
			a + 1 < e.length &&
			e.charCodeAt(a + 1) !== 46 &&
			e.charCodeAt(a + 1) !== 91
		) {
			for (var i = a + 1, l = i; l < e.length && e.charCodeAt(l) !== 46 && e.charCodeAt(l) !== 91;)
				l += 1;
			((r += "[" + e.slice(i, l) + "]"), (a = l - 1));
		} else r += e.charAt(a);
	}
	return r;
});
/** @line 173 */
(function (e) {
	for (var t = "", r = 0, o = 0; o < e.length; o += 1) {
		var n = e.charCodeAt(o);
		if (91 === n) ((r += 1), (t += "["));
		else if (93 === n) (r > 0 && (r -= 1), (t += "]"));
		else if (
			46 === n &&
			0 === r &&
			o + 1 < e.length &&
			46 !== e.charCodeAt(o + 1) &&
			91 !== e.charCodeAt(o + 1)
		) {
			for (var i = o + 1, a = i; a < e.length && 46 !== e.charCodeAt(a) && 91 !== e.charCodeAt(a);)
				a += 1;
			((t += "[" + e.slice(i, a) + "]"), (o = a - 1));
		} else t += e.charAt(o);
	}
	return t;
});
/** @line 207 */
(function parseQueryStringValues(str, options) {
	var obj = { __proto__: null };
	var combined = { __proto__: null };
	var cleanStr = options.ignoreQueryPrefix ? str.replace(/^\?/, "") : str;
	var rawStr = cleanStr;
	cleanStr = cleanStr.replace(/%5B/gi, "[").replace(/%5D/gi, "]");
	var limit = options.parameterLimit === Infinity ? void 0 : options.parameterLimit;
	var splitLimit = options.throwOnLimitExceeded && typeof limit !== "undefined" ? limit + 1 : limit;
	var parts = cleanStr.split(options.delimiter, splitLimit);
	var rawParts;
	var hasLiteralBracketEquals = function (index) {
		if (!rawParts) {
			rawParts = rawStr.split(options.delimiter, splitLimit);
		}
		return rawParts.length !== parts.length || rawParts[index].indexOf("]=") !== -1;
	};
	if (options.throwOnLimitExceeded && typeof limit !== "undefined" && parts.length > limit) {
		throw new RangeError(
			"Parameter limit exceeded. Only " +
				limit +
				" parameter" +
				(limit === 1 ? "" : "s") +
				" allowed.",
		);
	}
	var skipIndex = -1;
	var i;
	var charset = options.charset;
	if (options.charsetSentinel) {
		for (i = 0; i < parts.length; ++i) {
			if (parts[i].indexOf("utf8=") === 0) {
				var sentinel = parts[i].toLowerCase();
				if (sentinel === charsetSentinel) {
					charset = "utf-8";
				} else if (sentinel === isoSentinel) {
					charset = "iso-8859-1";
				}
				skipIndex = i;
				i = parts.length;
			}
		}
	}
	for (i = 0; i < parts.length; ++i) {
		if (i === skipIndex) {
			continue;
		}
		var part = parts[i];
		var equalsPos = part.indexOf("=");
		var bracketEqualsPos = part.indexOf("]=");
		var pos =
			bracketEqualsPos === -1 ||
			bracketEqualsPos + 1 === equalsPos ||
			(part.lastIndexOf("[", equalsPos) === -1 && !hasLiteralBracketEquals(i))
				? equalsPos
				: bracketEqualsPos + 1;
		var keyEnd = pos === -1 ? part.length : pos;
		var isEmptyBracketKey = keyEnd > 1 && part.slice(keyEnd - 2, keyEnd) === "[]";
		var key;
		var val;
		if (pos === -1) {
			key = options.decoder(part, defaults.decoder, charset, "key");
			if (key === null) {
				continue;
			}
			val = options.strictNullHandling ? null : "";
		} else {
			key = options.decoder(part.slice(0, pos), defaults.decoder, charset, "key");
			if (key === null) {
				continue;
			}
		}
		if (typeof key === "string" && options.decodeDotInKeys) {
			key = key.replace(/%2e/g, "%2E");
		}
		if (pos !== -1) {
			val = utils.maybeMap(
				parseArrayValue(
					part.slice(pos + 1),
					options,
					isArray(obj[key]) && (options.duplicates === "combine" || isEmptyBracketKey)
						? obj[key].length
						: 0,
				),
				function (encodedVal) {
					return options.decoder(encodedVal, defaults.decoder, charset, "value");
				},
			);
		}
		if (val && options.interpretNumericEntities && charset === "iso-8859-1") {
			val = utils.maybeMap(val, function (value) {
				return value ? interpretNumericEntities(String(value)) : value;
			});
		}
		if (isEmptyBracketKey) {
			val = isArray(val) ? [val] : val;
		}
		if (options.comma && isArray(val) && val.length > options.arrayLimit) {
			val = utils.combine(
				[],
				val,
				options.arrayLimit,
				options.plainObjects,
				options.throwOnLimitExceeded,
			);
		}
		var existing = has.call(obj, key);
		if (existing && (options.duplicates === "combine" || isEmptyBracketKey)) {
			obj[key] = combineDuplicate(obj[key], val, obj[key] === combined[key], options);
			combined[key] = obj[key];
		} else if (!existing || options.duplicates === "last") {
			obj[key] = val;
		}
	}
	return obj;
});
/** @line 207 */
(function (e, r) {
	var n = { __proto__: null },
		a = { __proto__: null },
		o = r.ignoreQueryPrefix ? e.replace(/^\?/, "") : e,
		i = o;
	o = o.replace(/%5B/gi, "[").replace(/%5D/gi, "]");
	var l = r.parameterLimit === 1 / 0 ? void 0 : r.parameterLimit,
		f = r.throwOnLimitExceeded && typeof l < "u" ? l + 1 : l,
		u = o.split(r.delimiter, f),
		c,
		h = function (D) {
			return (
				c || (c = i.split(r.delimiter, f)), c.length !== u.length || c[D].indexOf("]=") !== -1
			);
		};
	if (r.throwOnLimitExceeded && typeof l < "u" && u.length > l)
		throw new RangeError(
			"Parameter limit exceeded. Only " + l + " parameter" + (l === 1 ? "" : "s") + " allowed.",
		);
	var y = -1,
		d,
		p = r.charset;
	if (r.charsetSentinel) {
		for (d = 0; d < u.length; ++d)
			if (u[d].indexOf("utf8=") === 0) {
				var s = u[d].toLowerCase();
				(s === Gl ? (p = "utf-8") : s === Ul && (p = "iso-8859-1"), (y = d), (d = u.length));
			}
	}
	for (d = 0; d < u.length; ++d)
		if (d !== y) {
			var w = u[d],
				A = w.indexOf("="),
				m = w.indexOf("]="),
				S = m === -1 || m + 1 === A || (w.lastIndexOf("[", A) === -1 && !h(d)) ? A : m + 1,
				E = S === -1 ? w.length : S,
				v = E > 1 && w.slice(E - 2, E) === "[]",
				b,
				x;
			if (S === -1) {
				if (((b = r.decoder(w, I.decoder, p, "key")), b === null)) continue;
				x = r.strictNullHandling ? null : "";
			} else if (((b = r.decoder(w.slice(0, S), I.decoder, p, "key")), b === null)) continue;
			(typeof b == "string" && r.decodeDotInKeys && (b = b.replace(/%2e/g, "%2E")),
				S !== -1 &&
					(x = C.maybeMap(
						_a(w.slice(S + 1), r, j(n[b]) && (r.duplicates === "combine" || v) ? n[b].length : 0),
						function (D) {
							return r.decoder(D, I.decoder, p, "value");
						},
					)),
				x &&
					r.interpretNumericEntities &&
					p === "iso-8859-1" &&
					(x = C.maybeMap(x, function (D) {
						return D && Bl(String(D));
					})),
				v && (x = j(x) ? [x] : x),
				r.comma &&
					j(x) &&
					x.length > r.arrayLimit &&
					(x = C.combine([], x, r.arrayLimit, r.plainObjects, r.throwOnLimitExceeded)));
			var F = ie.call(n, b);
			F && (r.duplicates === "combine" || v)
				? ((n[b] = Wl(n[b], x, n[b] === a[b], r)), (a[b] = n[b]))
				: (!F || r.duplicates === "last") && (n[b] = x);
		}
	return n;
});
/** @line 207 */
(function (e, t) {
	var r = { __proto__: null },
		a = { __proto__: null },
		l = t.ignoreQueryPrefix ? e.replace(/^\?/, "") : e,
		c = l;
	l = l.replace(/%5B/gi, "[").replace(/%5D/gi, "]");
	var p = 1 / 0 === t.parameterLimit ? void 0 : t.parameterLimit,
		u = t.throwOnLimitExceeded && void 0 !== p ? p + 1 : p,
		g = l.split(t.delimiter, u);
	if (t.throwOnLimitExceeded && void 0 !== p && g.length > p)
		throw RangeError(
			"Parameter limit exceeded. Only " + p + " parameter" + (1 === p ? "" : "s") + " allowed.",
		);
	var h = -1,
		m = t.charset;
	if (t.charsetSentinel) {
		for (w = 0; w < g.length; ++w)
			if (0 === g[w].indexOf("utf8=")) {
				var b = g[w].toLowerCase();
				("utf8=%e2%9c%93" === b ? (m = "utf-8") : "utf8=%26%2310003%3b" === b && (m = "iso-8859-1"),
					(h = w),
					(w = g.length));
			}
	}
	for (w = 0; w < g.length; ++w)
		if (w !== h) {
			var v,
				j,
				w,
				A,
				O,
				x = g[w],
				S = x.indexOf("="),
				E = x.indexOf("]="),
				_ =
					-1 !== E &&
					E + 1 !== S &&
					(-1 !== x.lastIndexOf("[", S) ||
						((v = w),
						j || (j = c.split(t.delimiter, u)),
						j.length !== g.length || -1 !== j[v].indexOf("]=")))
						? E + 1
						: S,
				P = -1 === _ ? x.length : _,
				I = P > 1 && "[]" === x.slice(P - 2, P);
			if (-1 === _) {
				if (null === (A = t.decoder(x, s.decoder, m, "key"))) continue;
				O = t.strictNullHandling ? null : "";
			} else if (null === (A = t.decoder(x.slice(0, _), s.decoder, m, "key"))) continue;
			("string" == typeof A && t.decodeDotInKeys && (A = A.replace(/%2e/g, "%2E")),
				-1 !== _ &&
					(O = o.maybeMap(
						y(x.slice(_ + 1), t, i(r[A]) && ("combine" === t.duplicates || I) ? r[A].length : 0),
						function (e) {
							return t.decoder(e, s.decoder, m, "value");
						},
					)),
				O &&
					t.interpretNumericEntities &&
					"iso-8859-1" === m &&
					(O = o.maybeMap(O, function (e) {
						return e ? f(String(e)) : e;
					})),
				I && (O = i(O) ? [O] : O),
				t.comma &&
					i(O) &&
					O.length > t.arrayLimit &&
					(O = o.combine([], O, t.arrayLimit, t.plainObjects, t.throwOnLimitExceeded)));
			var L = n.call(r, A);
			L && ("combine" === t.duplicates || I)
				? ((r[A] = d(r[A], O, r[A] === a[A], t)), (a[A] = r[A]))
				: (L && "last" !== t.duplicates) || (r[A] = O);
		}
	return r;
});
/** @line 221 */
(function (index) {
	if (!rawParts) {
		rawParts = rawStr.split(options.delimiter, splitLimit);
	}
	return rawParts.length !== parts.length || rawParts[index].indexOf("]=") !== -1;
});
/** @line 221 */
(function (D) {
	return (c || (c = i.split(r.delimiter, f)), c.length !== u.length || c[D].indexOf("]=") !== -1);
});
/** @line 331 */
(function stripWrappingBrackets2(key) {
	return key.charAt(0) === "[" && key.charAt(key.length - 1) === "]" ? key.slice(1, -1) : key;
});
/** @line 331 */
(function (e) {
	return "[" === e.charAt(0) && "]" === e.charAt(e.length - 1) ? e.slice(1, -1) : e;
});
/** @line 335 */
(function (chain, val, options, valuesParsed) {
	var currentArrayLength = 0;
	if (chain.length > 0 && chain[chain.length - 1] === "[]") {
		var parentKey = chain.slice(0, -1).join("");
		currentArrayLength = Array.isArray(val) && val[parentKey] ? val[parentKey].length : 0;
	}
	var leaf = valuesParsed ? val : parseArrayValue(val, options, currentArrayLength);
	if (leaf !== val && isArray(leaf) && leaf.length > options.arrayLimit) {
		leaf = utils.combine(
			[],
			leaf,
			options.arrayLimit,
			options.plainObjects,
			options.throwOnLimitExceeded,
		);
	}
	for (var i = chain.length - 1; i >= 0; --i) {
		var obj;
		var root = chain[i];
		if (root === "[]" && options.parseArrays) {
			if (utils.isOverflow(leaf)) {
				obj = leaf;
			} else {
				obj =
					options.allowEmptyArrays && (leaf === "" || (options.strictNullHandling && leaf === null))
						? []
						: utils.isPrimitive(leaf) && options.arrayLimit >= 1
							? [leaf]
							: utils.combine(
									[],
									leaf,
									options.arrayLimit,
									options.plainObjects,
									options.throwOnLimitExceeded,
								);
			}
		} else {
			obj = options.plainObjects ? { __proto__: null } : {};
			var cleanRoot = stripWrappingBrackets(root);
			var decodedRoot = options.decodeDotInKeys ? cleanRoot.replace(/%2E/gi, ".") : cleanRoot;
			var index = parseInt(decodedRoot, 10);
			var isValidArrayIndex =
				!isNaN(index) &&
				root !== decodedRoot &&
				String(index) === decodedRoot &&
				index >= 0 &&
				options.parseArrays;
			if (!options.parseArrays && decodedRoot === "") {
				obj[0] = leaf;
			} else if (isValidArrayIndex && index < options.arrayLimit) {
				obj = [];
				obj[index] = leaf;
			} else if (isValidArrayIndex && options.throwOnLimitExceeded) {
				throw new RangeError(
					"Array limit exceeded. Only " +
						options.arrayLimit +
						" element" +
						(options.arrayLimit === 1 ? "" : "s") +
						" allowed in an array.",
				);
			} else if (isValidArrayIndex) {
				obj[index] = leaf;
				utils.markOverflow(obj, index);
			} else if (decodedRoot !== "__proto__") {
				obj[decodedRoot] = leaf;
			}
		}
		leaf = obj;
	}
	return leaf;
});
/** @line 335 */
(function (t, e, r, n) {
	var a = 0;
	if (t.length > 0 && t[t.length - 1] === "[]") {
		var o = t.slice(0, -1).join("");
		a = Array.isArray(e) && e[o] ? e[o].length : 0;
	}
	var i = n ? e : _a(e, r, a);
	i !== e &&
		j(i) &&
		i.length > r.arrayLimit &&
		(i = C.combine([], i, r.arrayLimit, r.plainObjects, r.throwOnLimitExceeded));
	for (var l = t.length - 1; l >= 0; --l) {
		var f,
			u = t[l];
		if (u === "[]" && r.parseArrays)
			C.isOverflow(i)
				? (f = i)
				: (f =
						r.allowEmptyArrays && (i === "" || (r.strictNullHandling && i === null))
							? []
							: C.isPrimitive(i) && r.arrayLimit >= 1
								? [i]
								: C.combine([], i, r.arrayLimit, r.plainObjects, r.throwOnLimitExceeded));
		else {
			f = r.plainObjects ? { __proto__: null } : {};
			var c = Ra(u),
				h = r.decodeDotInKeys ? c.replace(/%2E/gi, ".") : c,
				y = parseInt(h, 10),
				d = !isNaN(y) && u !== h && String(y) === h && y >= 0 && r.parseArrays;
			if (!r.parseArrays && h === "") f[0] = i;
			else if (d && y < r.arrayLimit) ((f = []), (f[y] = i));
			else {
				if (d && r.throwOnLimitExceeded)
					throw new RangeError(
						"Array limit exceeded. Only " +
							r.arrayLimit +
							" element" +
							(r.arrayLimit === 1 ? "" : "s") +
							" allowed in an array.",
					);
				d ? ((f[y] = i), C.markOverflow(f, y)) : h !== "__proto__" && (f[h] = i);
			}
		}
		i = f;
	}
	return i;
});
/** @line 335 */
(function (e, t, r, n) {
	var a = 0;
	if (e.length > 0 && "[]" === e[e.length - 1]) {
		var l = e.slice(0, -1).join("");
		a = Array.isArray(t) && t[l] ? t[l].length : 0;
	}
	var c = n ? t : y(t, r, a);
	c !== t &&
		i(c) &&
		c.length > r.arrayLimit &&
		(c = o.combine([], c, r.arrayLimit, r.plainObjects, r.throwOnLimitExceeded));
	for (var p = e.length - 1; p >= 0; --p) {
		var u,
			s = e[p];
		if ("[]" === s && r.parseArrays)
			u = o.isOverflow(c)
				? c
				: r.allowEmptyArrays && ("" === c || (r.strictNullHandling && null === c))
					? []
					: o.isPrimitive(c) && r.arrayLimit >= 1
						? [c]
						: o.combine([], c, r.arrayLimit, r.plainObjects, r.throwOnLimitExceeded);
		else {
			u = r.plainObjects ? { __proto__: null } : {};
			var f = m(s),
				d = r.decodeDotInKeys ? f.replace(/%2E/gi, ".") : f,
				g = parseInt(d, 10),
				h = !isNaN(g) && s !== d && String(g) === d && g >= 0 && r.parseArrays;
			if (r.parseArrays || "" !== d)
				if (h && g < r.arrayLimit) (u = [])[g] = c;
				else if (h && r.throwOnLimitExceeded)
					throw RangeError(
						"Array limit exceeded. Only " +
							r.arrayLimit +
							" element" +
							(1 === r.arrayLimit ? "" : "s") +
							" allowed in an array.",
					);
				else h ? ((u[g] = c), o.markOverflow(u, g)) : "__proto__" !== d && (u[d] = c);
			else u[0] = c;
		}
		c = u;
	}
	return c;
});
/** @line 400 */
(function splitKeyIntoSegments2(originalKey, options) {
	var key = options.allowDots ? topLevelDotsToBrackets(originalKey) : originalKey;
	if (options.depth <= 0) {
		if (!options.plainObjects && has.call(Object.prototype, stripWrappingBrackets(key))) {
			if (!options.allowPrototypes) {
				return;
			}
		}
		return [key];
	}
	var segments = [];
	var first = key.indexOf("[");
	var parent = first >= 0 ? key.slice(0, first) : key;
	if (parent) {
		if (!options.plainObjects && has.call(Object.prototype, parent)) {
			if (!options.allowPrototypes) {
				return;
			}
		}
		segments[segments.length] = parent;
	}
	var n = key.length;
	var open = first;
	var collected = 0;
	while (open >= 0 && collected < options.depth) {
		var level = 1;
		var i = open + 1;
		var close = -1;
		while (i < n && close < 0) {
			var cu = key.charCodeAt(i);
			if (cu === 91) {
				level += 1;
			} else if (cu === 93) {
				level -= 1;
				if (level === 0) {
					close = i;
				}
			}
			i += 1;
		}
		if (close < 0) {
			segments[segments.length] = "[" + key.slice(open) + "]";
			return segments;
		}
		var seg = key.slice(open, close + 1);
		var content = seg.slice(1, -1);
		if (!options.plainObjects && has.call(Object.prototype, content) && !options.allowPrototypes) {
			return;
		}
		segments[segments.length] = seg;
		collected += 1;
		open = key.indexOf("[", close + 1);
	}
	if (open >= 0) {
		if (options.strictDepth === true) {
			throw new RangeError(
				"Input depth exceeded depth option of " + options.depth + " and strictDepth is true",
			);
		}
		segments[segments.length] = "[" + key.slice(open) + "]";
	}
	return segments;
});
/** @line 400 */
(function (e, r) {
	var n = r.allowDots ? zl(e) : e;
	if (r.depth <= 0)
		return !r.plainObjects && ie.call(Object.prototype, Ra(n)) && !r.allowPrototypes ? void 0 : [n];
	var a = [],
		o = n.indexOf("["),
		i = o >= 0 ? n.slice(0, o) : n;
	if (i) {
		if (!r.plainObjects && ie.call(Object.prototype, i) && !r.allowPrototypes) return;
		a[a.length] = i;
	}
	for (var l = n.length, f = o, u = 0; f >= 0 && u < r.depth;) {
		for (var c = 1, h = f + 1, y = -1; h < l && y < 0;) {
			var d = n.charCodeAt(h);
			(d === 91 ? (c += 1) : d === 93 && ((c -= 1), c === 0 && (y = h)), (h += 1));
		}
		if (y < 0) return ((a[a.length] = "[" + n.slice(f) + "]"), a);
		var p = n.slice(f, y + 1),
			s = p.slice(1, -1);
		if (!r.plainObjects && ie.call(Object.prototype, s) && !r.allowPrototypes) return;
		((a[a.length] = p), (u += 1), (f = n.indexOf("[", y + 1)));
	}
	if (f >= 0) {
		if (r.strictDepth === !0)
			throw new RangeError(
				"Input depth exceeded depth option of " + r.depth + " and strictDepth is true",
			);
		a[a.length] = "[" + n.slice(f) + "]";
	}
	return a;
});
/** @line 400 */
(function (e, t) {
	var r = t.allowDots ? g(e) : e;
	if (t.depth <= 0) {
		if (!t.plainObjects && n.call(Object.prototype, m(r)) && !t.allowPrototypes) return;
		return [r];
	}
	var o = [],
		i = r.indexOf("["),
		a = i >= 0 ? r.slice(0, i) : r;
	if (a) {
		if (!t.plainObjects && n.call(Object.prototype, a) && !t.allowPrototypes) return;
		o[o.length] = a;
	}
	for (var l = r.length, c = i, p = 0; c >= 0 && p < t.depth;) {
		for (var u = 1, s = c + 1, f = -1; s < l && f < 0;) {
			var y = r.charCodeAt(s);
			(91 === y ? (u += 1) : 93 === y && 0 == (u -= 1) && (f = s), (s += 1));
		}
		if (f < 0) return ((o[o.length] = "[" + r.slice(c) + "]"), o);
		var d = r.slice(c, f + 1),
			h = d.slice(1, -1);
		if (!t.plainObjects && n.call(Object.prototype, h) && !t.allowPrototypes) return;
		((o[o.length] = d), (p += 1), (c = r.indexOf("[", f + 1)));
	}
	if (c >= 0) {
		if (!0 === t.strictDepth)
			throw RangeError(
				"Input depth exceeded depth option of " + t.depth + " and strictDepth is true",
			);
		o[o.length] = "[" + r.slice(c) + "]";
	}
	return o;
});
/** @line 486 */
(function isFlatKey2(key, options) {
	return (
		key !== "" &&
		key !== "__proto__" &&
		key.indexOf("[") === -1 &&
		(!options.allowDots || key.indexOf(".") === -1) &&
		(!options.decodeDotInKeys || key.indexOf("%") === -1) &&
		(options.plainObjects || options.allowPrototypes || !has.call(Object.prototype, key))
	);
});
/** @line 495 */
(function parseQueryStringKeys(givenKey, val, options, valuesParsed) {
	if (!givenKey) {
		return;
	}
	var keys = splitKeyIntoSegments(givenKey, options);
	if (!keys) {
		return;
	}
	return parseObject(keys, val, options, valuesParsed);
});
/** @line 509 */
(function normalizeParseOptions2(opts) {
	if (!opts) {
		return defaults;
	}
	if (typeof opts.allowEmptyArrays !== "undefined" && typeof opts.allowEmptyArrays !== "boolean") {
		throw new TypeError("`allowEmptyArrays` option can only be `true` or `false`, when provided");
	}
	if (typeof opts.decodeDotInKeys !== "undefined" && typeof opts.decodeDotInKeys !== "boolean") {
		throw new TypeError("`decodeDotInKeys` option can only be `true` or `false`, when provided");
	}
	if (
		opts.decoder !== null &&
		typeof opts.decoder !== "undefined" &&
		typeof opts.decoder !== "function"
	) {
		throw new TypeError("Decoder has to be a function.");
	}
	if (
		typeof opts.charset !== "undefined" &&
		opts.charset !== "utf-8" &&
		opts.charset !== "iso-8859-1"
	) {
		throw new TypeError("The charset option must be either utf-8, iso-8859-1, or undefined");
	}
	if (
		typeof opts.throwOnLimitExceeded !== "undefined" &&
		typeof opts.throwOnLimitExceeded !== "boolean"
	) {
		throw new TypeError("`throwOnLimitExceeded` option must be a boolean");
	}
	var charset = typeof opts.charset === "undefined" ? defaults.charset : opts.charset;
	var duplicates = typeof opts.duplicates === "undefined" ? defaults.duplicates : opts.duplicates;
	if (duplicates !== "combine" && duplicates !== "first" && duplicates !== "last") {
		throw new TypeError("The duplicates option must be either combine, first, or last");
	}
	var allowDots =
		typeof opts.allowDots === "undefined"
			? opts.decodeDotInKeys === true
				? true
				: defaults.allowDots
			: !!opts.allowDots;
	return {
		allowDots,
		allowEmptyArrays:
			typeof opts.allowEmptyArrays === "boolean"
				? !!opts.allowEmptyArrays
				: defaults.allowEmptyArrays,
		allowPrototypes:
			typeof opts.allowPrototypes === "boolean" ? opts.allowPrototypes : defaults.allowPrototypes,
		allowSparse: typeof opts.allowSparse === "boolean" ? opts.allowSparse : defaults.allowSparse,
		arrayLimit: typeof opts.arrayLimit === "number" ? opts.arrayLimit : defaults.arrayLimit,
		charset,
		charsetSentinel:
			typeof opts.charsetSentinel === "boolean" ? opts.charsetSentinel : defaults.charsetSentinel,
		comma: typeof opts.comma === "boolean" ? opts.comma : defaults.comma,
		decodeDotInKeys:
			typeof opts.decodeDotInKeys === "boolean" ? opts.decodeDotInKeys : defaults.decodeDotInKeys,
		decoder: typeof opts.decoder === "function" ? opts.decoder : defaults.decoder,
		delimiter:
			typeof opts.delimiter === "string" || utils.isRegExp(opts.delimiter)
				? opts.delimiter
				: defaults.delimiter,
		// eslint-disable-next-line no-implicit-coercion, no-extra-parens
		depth: typeof opts.depth === "number" || opts.depth === false ? +opts.depth : defaults.depth,
		duplicates,
		ignoreQueryPrefix: opts.ignoreQueryPrefix === true,
		interpretNumericEntities:
			typeof opts.interpretNumericEntities === "boolean"
				? opts.interpretNumericEntities
				: defaults.interpretNumericEntities,
		parameterLimit:
			typeof opts.parameterLimit === "number" ? opts.parameterLimit : defaults.parameterLimit,
		parseArrays: opts.parseArrays !== false,
		plainObjects:
			typeof opts.plainObjects === "boolean" ? opts.plainObjects : defaults.plainObjects,
		strictDepth: typeof opts.strictDepth === "boolean" ? !!opts.strictDepth : defaults.strictDepth,
		strictMerge: typeof opts.strictMerge === "boolean" ? !!opts.strictMerge : defaults.strictMerge,
		strictNullHandling:
			typeof opts.strictNullHandling === "boolean"
				? opts.strictNullHandling
				: defaults.strictNullHandling,
		throwOnLimitExceeded:
			typeof opts.throwOnLimitExceeded === "boolean" ? opts.throwOnLimitExceeded : false,
	};
});
/** @line 509 */
(function (e) {
	if (!e) return I;
	if (typeof e.allowEmptyArrays < "u" && typeof e.allowEmptyArrays != "boolean")
		throw new TypeError("`allowEmptyArrays` option can only be `true` or `false`, when provided");
	if (typeof e.decodeDotInKeys < "u" && typeof e.decodeDotInKeys != "boolean")
		throw new TypeError("`decodeDotInKeys` option can only be `true` or `false`, when provided");
	if (e.decoder !== null && typeof e.decoder < "u" && typeof e.decoder != "function")
		throw new TypeError("Decoder has to be a function.");
	if (typeof e.charset < "u" && e.charset !== "utf-8" && e.charset !== "iso-8859-1")
		throw new TypeError("The charset option must be either utf-8, iso-8859-1, or undefined");
	if (typeof e.throwOnLimitExceeded < "u" && typeof e.throwOnLimitExceeded != "boolean")
		throw new TypeError("`throwOnLimitExceeded` option must be a boolean");
	var r = typeof e.charset > "u" ? I.charset : e.charset,
		n = typeof e.duplicates > "u" ? I.duplicates : e.duplicates;
	if (n !== "combine" && n !== "first" && n !== "last")
		throw new TypeError("The duplicates option must be either combine, first, or last");
	var a = typeof e.allowDots > "u" ? (e.decodeDotInKeys === !0 ? !0 : I.allowDots) : !!e.allowDots;
	return {
		allowDots: a,
		allowEmptyArrays:
			typeof e.allowEmptyArrays == "boolean" ? !!e.allowEmptyArrays : I.allowEmptyArrays,
		allowPrototypes: typeof e.allowPrototypes == "boolean" ? e.allowPrototypes : I.allowPrototypes,
		allowSparse: typeof e.allowSparse == "boolean" ? e.allowSparse : I.allowSparse,
		arrayLimit: typeof e.arrayLimit == "number" ? e.arrayLimit : I.arrayLimit,
		charset: r,
		charsetSentinel: typeof e.charsetSentinel == "boolean" ? e.charsetSentinel : I.charsetSentinel,
		comma: typeof e.comma == "boolean" ? e.comma : I.comma,
		decodeDotInKeys: typeof e.decodeDotInKeys == "boolean" ? e.decodeDotInKeys : I.decodeDotInKeys,
		decoder: typeof e.decoder == "function" ? e.decoder : I.decoder,
		delimiter:
			typeof e.delimiter == "string" || C.isRegExp(e.delimiter) ? e.delimiter : I.delimiter,
		depth: typeof e.depth == "number" || e.depth === !1 ? +e.depth : I.depth,
		duplicates: n,
		ignoreQueryPrefix: e.ignoreQueryPrefix === !0,
		interpretNumericEntities:
			typeof e.interpretNumericEntities == "boolean"
				? e.interpretNumericEntities
				: I.interpretNumericEntities,
		parameterLimit: typeof e.parameterLimit == "number" ? e.parameterLimit : I.parameterLimit,
		parseArrays: e.parseArrays !== !1,
		plainObjects: typeof e.plainObjects == "boolean" ? e.plainObjects : I.plainObjects,
		strictDepth: typeof e.strictDepth == "boolean" ? !!e.strictDepth : I.strictDepth,
		strictMerge: typeof e.strictMerge == "boolean" ? !!e.strictMerge : I.strictMerge,
		strictNullHandling:
			typeof e.strictNullHandling == "boolean" ? e.strictNullHandling : I.strictNullHandling,
		throwOnLimitExceeded: typeof e.throwOnLimitExceeded == "boolean" ? e.throwOnLimitExceeded : !1,
	};
});
/** @line 509 */
(function (e) {
	if (!e) return s;
	if (void 0 !== e.allowEmptyArrays && "boolean" != typeof e.allowEmptyArrays)
		throw TypeError("`allowEmptyArrays` option can only be `true` or `false`, when provided");
	if (void 0 !== e.decodeDotInKeys && "boolean" != typeof e.decodeDotInKeys)
		throw TypeError("`decodeDotInKeys` option can only be `true` or `false`, when provided");
	if (null !== e.decoder && void 0 !== e.decoder && "function" != typeof e.decoder)
		throw TypeError("Decoder has to be a function.");
	if (void 0 !== e.charset && "utf-8" !== e.charset && "iso-8859-1" !== e.charset)
		throw TypeError("The charset option must be either utf-8, iso-8859-1, or undefined");
	if (void 0 !== e.throwOnLimitExceeded && "boolean" != typeof e.throwOnLimitExceeded)
		throw TypeError("`throwOnLimitExceeded` option must be a boolean");
	var t = void 0 === e.charset ? s.charset : e.charset,
		r = void 0 === e.duplicates ? s.duplicates : e.duplicates;
	if ("combine" !== r && "first" !== r && "last" !== r)
		throw TypeError("The duplicates option must be either combine, first, or last");
	return {
		allowDots: void 0 === e.allowDots ? !0 === e.decodeDotInKeys || s.allowDots : !!e.allowDots,
		allowEmptyArrays:
			"boolean" == typeof e.allowEmptyArrays ? !!e.allowEmptyArrays : s.allowEmptyArrays,
		allowPrototypes: "boolean" == typeof e.allowPrototypes ? e.allowPrototypes : s.allowPrototypes,
		allowSparse: "boolean" == typeof e.allowSparse ? e.allowSparse : s.allowSparse,
		arrayLimit: "number" == typeof e.arrayLimit ? e.arrayLimit : s.arrayLimit,
		charset: t,
		charsetSentinel: "boolean" == typeof e.charsetSentinel ? e.charsetSentinel : s.charsetSentinel,
		comma: "boolean" == typeof e.comma ? e.comma : s.comma,
		decodeDotInKeys: "boolean" == typeof e.decodeDotInKeys ? e.decodeDotInKeys : s.decodeDotInKeys,
		decoder: "function" == typeof e.decoder ? e.decoder : s.decoder,
		delimiter:
			"string" == typeof e.delimiter || o.isRegExp(e.delimiter) ? e.delimiter : s.delimiter,
		depth: "number" == typeof e.depth || !1 === e.depth ? +e.depth : s.depth,
		duplicates: r,
		ignoreQueryPrefix: !0 === e.ignoreQueryPrefix,
		interpretNumericEntities:
			"boolean" == typeof e.interpretNumericEntities
				? e.interpretNumericEntities
				: s.interpretNumericEntities,
		parameterLimit: "number" == typeof e.parameterLimit ? e.parameterLimit : s.parameterLimit,
		parseArrays: !1 !== e.parseArrays,
		plainObjects: "boolean" == typeof e.plainObjects ? e.plainObjects : s.plainObjects,
		strictDepth: "boolean" == typeof e.strictDepth ? !!e.strictDepth : s.strictDepth,
		strictMerge: "boolean" == typeof e.strictMerge ? !!e.strictMerge : s.strictMerge,
		strictNullHandling:
			"boolean" == typeof e.strictNullHandling ? e.strictNullHandling : s.strictNullHandling,
		throwOnLimitExceeded: "boolean" == typeof e.throwOnLimitExceeded && e.throwOnLimitExceeded,
	};
});
/** @line 571 */
(function (str, opts) {
	var options = normalizeParseOptions(opts);
	if (str === "" || str === null || typeof str === "undefined") {
		return options.plainObjects ? { __proto__: null } : {};
	}
	var isString = typeof str === "string";
	var tempObj = isString ? parseValues(str, options) : copyInput(str, options);
	var obj = options.plainObjects ? { __proto__: null } : {};
	var merging = isString ? null : getSideChannel();
	var keys = Object.keys(tempObj);
	for (var i = 0; i < keys.length; ++i) {
		var key = keys[i];
		if (isString && isFlatKey(key, options)) {
			obj[key] = has.call(obj, key) ? utils.merge(obj[key], tempObj[key], options) : tempObj[key];
		} else {
			obj = utils.merge(obj, parseKeys(key, tempObj[key], options, isString), options, merging);
		}
	}
	if (options.allowSparse === true) {
		return obj;
	}
	return utils.compact(obj);
});
/** @line 571 */
(function (t, e) {
	var r = Vl(e);
	if (t === "" || t === null || typeof t > "u") return r.plainObjects ? { __proto__: null } : {};
	for (
		var n = typeof t == "string",
			a = n ? Hl(t, r) : Nl(t, r),
			o = r.plainObjects ? { __proto__: null } : {},
			i = n ? null : Ca(),
			l = Object.keys(a),
			f = 0;
		f < l.length;
		++f
	) {
		var u = l[f];
		n && kl(u, r)
			? (o[u] = ie.call(o, u) ? C.merge(o[u], a[u], r) : a[u])
			: (o = C.merge(o, Jl(u, a[u], r, n), r, i));
	}
	return r.allowSparse === !0 ? o : C.compact(o);
});
/** @line 571 */
(function (e, t) {
	var i = w(t);
	if ("" === e || null == e) return i.plainObjects ? { __proto__: null } : {};
	for (
		var a = "string" == typeof e,
			l = a ? h(e, i) : u(e, i),
			c = i.plainObjects ? { __proto__: null } : {},
			p = a ? null : r(),
			s = Object.keys(l),
			f = 0;
		f < s.length;
		++f
	) {
		var y = s[f];
		a &&
		"" !== y &&
		"__proto__" !== y &&
		-1 === y.indexOf("[") &&
		(!i.allowDots || -1 === y.indexOf(".")) &&
		(!i.decodeDotInKeys || -1 === y.indexOf("%")) &&
		(i.plainObjects || i.allowPrototypes || !n.call(Object.prototype, y))
			? (c[y] = n.call(c, y) ? o.merge(c[y], l[y], i) : l[y])
			: (c = o.merge(c, j(y, l[y], i, a), i, p));
	}
	return !0 === i.allowSparse ? c : o.compact(c);
});
/**
 * @package qs
 * @version 6.17.2
 * @source https://unpkg.com/qs@6.17.2/lib/stringify.js
 * @license BSD-3-Clause
 */
/** @line 33 */
(function serializeJoinedDates2(value, serializeDate, ancestors) {
	if (value instanceof Date) {
		return serializeDate(value);
	}
	if (!isArray(value) || value.toString !== arrayToString || value.join !== arrayJoin) {
		return value;
	}
	var joining = ancestors || getSideChannel();
	if (joining.has(value)) {
		return "";
	}
	joining.set(value, true);
	var copy;
	for (var i = 0; i < value.length; i += 1) {
		var serialized = serializeJoinedDates2(value[i], serializeDate, joining);
		if (!copy && serialized !== value[i]) {
			copy = [];
			for (var j = 0; j < i; j += 1) {
				copy[j] = value[j];
			}
		}
		if (copy) {
			copy[i] = serialized;
		}
	}
	joining["delete"](value);
	return copy || value;
});
/** @line 33 */
(function t(e, r, n) {
	if (e instanceof Date) return r(e);
	if (!W(e) || e.toString !== Dl || e.join !== Fl) return e;
	var a = n || Ia();
	if (a.has(e)) return "";
	a.set(e, !0);
	for (var o, i = 0; i < e.length; i += 1) {
		var l = t(e[i], r, a);
		if (!o && l !== e[i]) {
			o = [];
			for (var f = 0; f < i; f += 1) o[f] = e[f];
		}
		o && (o[i] = l);
	}
	return (a.delete(e), o || e);
});
/** @line 33 */
(function e(t, o, n) {
	if (t instanceof Date) return o(t);
	if (!l(t) || t.toString !== f || t.join !== s) return t;
	var i,
		a = n || r();
	if (a.has(t)) return "";
	a.set(t, !0);
	for (var c = 0; c < t.length; c += 1) {
		var p = e(t[c], o, a);
		if (!i && p !== t[c]) {
			i = [];
			for (var u = 0; u < c; u += 1) i[u] = t[u];
		}
		i && (i[c] = p);
	}
	return (a.delete(t), i || t);
});
/** @line 89 */
(function isNonNullishPrimitive2(v) {
	return (
		typeof v === "string" ||
		typeof v === "number" ||
		typeof v === "boolean" ||
		typeof v === "symbol" ||
		typeof v === "bigint"
	);
});
/** @line 89 */
(function (e) {
	return (
		typeof e == "string" ||
		typeof e == "number" ||
		typeof e == "boolean" ||
		typeof e == "symbol" ||
		typeof e == "bigint"
	);
});
/** @line 102 */
(function encodeKeysOnly2(encoder, encodedValue) {
	return function (str, defaultEncoder, charset, type, format) {
		return type === "value" && str === encodedValue
			? str
			: encoder(str, defaultEncoder, charset, type, format);
	};
});
/** @line 108 */
(function stringify2(
	object,
	prefix,
	generateArrayPrefix,
	commaRoundTrip,
	allowEmptyArrays,
	strictNullHandling,
	skipNulls,
	encodeDotInKeys,
	encoder,
	filter,
	sort,
	allowDots,
	serializeDate,
	format,
	formatter,
	encodeValuesOnly,
	charset,
	sideChannel,
	depth,
	currentDepth,
) {
	var obj = object;
	if (currentDepth > depth) {
		throw new RangeError("Input depth exceeded depth option of " + depth);
	}
	var ancestor = cannotCycle(object, filter) ? void 0 : sideChannel.get(object);
	var step = 0;
	if (ancestor && ancestor.depth > 0) {
		step = currentDepth - ancestor.depth;
		if (ancestor.step === step) {
			throw new RangeError("Cyclic object value");
		}
	}
	obj = typeof filter === "function" ? filter(prefix, obj) : obj;
	if (obj instanceof Date) {
		obj = serializeDate(obj);
	} else if (generateArrayPrefix === "comma" && isArray(obj)) {
		obj = utils.maybeMap(obj, function (value2) {
			return serializeJoinedDates(value2, serializeDate);
		});
	}
	if (obj === null) {
		if (strictNullHandling) {
			return formatter(
				encoder && !encodeValuesOnly
					? encoder(prefix, defaults.encoder, charset, "key", format)
					: prefix,
			);
		}
		obj = "";
	}
	if (isNonNullishPrimitive(obj) || utils.isBuffer(obj)) {
		if (encoder) {
			var keyValue = encodeValuesOnly
				? prefix
				: encoder(prefix, defaults.encoder, charset, "key", format);
			return [
				formatter(keyValue) +
					"=" +
					formatter(encoder(obj, defaults.encoder, charset, "value", format)),
			];
		}
		return [formatter(prefix) + "=" + formatter(String(obj))];
	}
	var values = [];
	if (typeof obj === "undefined") {
		return values;
	}
	var objKeys;
	if (generateArrayPrefix === "comma" && isArray(obj)) {
		if (encoder) {
			obj = utils.maybeMap(obj, function (v) {
				return v == null ? v : encoder(v, defaults.encoder, charset, "value", format);
			});
		}
		objKeys = [
			{
				value:
					obj.length > 0
						? obj.length === 1 && obj[0] == null
							? null
							: utils.toCoercible(obj).join(",")
						: void 0,
			},
		];
	} else if (isArray(filter)) {
		objKeys = filter;
	} else {
		var keys = Object.keys(obj);
		objKeys = sort ? keys.sort(sort) : keys;
	}
	var encodedPrefix = String(prefix);
	var adjustedPrefix =
		commaRoundTrip && isArray(obj) && obj.length === 1 ? encodedPrefix + "[]" : encodedPrefix;
	if (allowEmptyArrays && isArray(obj) && obj.length === 0 && Object.keys(obj).length === 0) {
		return (
			formatter(
				encoder && !encodeValuesOnly
					? encoder(adjustedPrefix, defaults.encoder, charset, "key", format)
					: adjustedPrefix,
			) + "[]"
		);
	}
	sideChannel.set(object, { depth: currentDepth, step });
	for (var j = 0; j < objKeys.length; ++j) {
		var key = objKeys[j];
		var value =
			typeof key === "object" && key && typeof key.value !== "undefined" ? key.value : obj[key];
		if (key == null || (skipNulls && value === null)) {
			continue;
		}
		var encodedKey = allowDots && encodeDotInKeys ? String(key).replace(/\./g, "%2E") : String(key);
		var keyPrefix = isArray(obj)
			? typeof generateArrayPrefix === "function"
				? generateArrayPrefix(adjustedPrefix, encodedKey)
				: adjustedPrefix
			: adjustedPrefix + (allowDots ? "." + encodedKey : "[" + encodedKey + "]");
		pushToArray(
			values,
			stringify2(
				value,
				keyPrefix,
				generateArrayPrefix,
				commaRoundTrip,
				allowEmptyArrays,
				strictNullHandling,
				skipNulls,
				encodeDotInKeys,
				generateArrayPrefix === "comma" && encoder && isArray(obj)
					? (!encodeValuesOnly && encodeKeysOnly(encoder, value)) || null
					: encoder,
				filter,
				sort,
				allowDots,
				serializeDate,
				format,
				formatter,
				encodeValuesOnly,
				charset,
				sideChannel,
				depth,
				currentDepth + 1,
			),
		);
	}
	if (ancestor) {
		sideChannel.set(object, ancestor);
	} else {
		sideChannel["delete"](object);
	}
	return values;
});
/** @line 108 */
(function t(e, r, n, a, o, i, l, f, u, c, h, y, d, p, s, w, A, m, S, E) {
	var v = e;
	if (E > S) throw new RangeError("Input depth exceeded depth option of " + S);
	var b = ql(e, c) ? void 0 : m.get(e),
		x = 0;
	if (b && b.depth > 0 && ((x = E - b.depth), b.step === x))
		throw new RangeError("Cyclic object value");
	if (
		((v = typeof c == "function" ? c(r, v) : v),
		v instanceof Date
			? (v = d(v))
			: n === "comma" &&
				W(v) &&
				(v = Re.maybeMap(v, function (re) {
					return Ll(re, d);
				})),
		v === null)
	) {
		if (i) return s(u && !w ? u(r, P.encoder, A, "key", p) : r);
		v = "";
	}
	if (Cl(v) || Re.isBuffer(v)) {
		if (u) {
			var F = w ? r : u(r, P.encoder, A, "key", p);
			return [s(F) + "=" + s(u(v, P.encoder, A, "value", p))];
		}
		return [s(r) + "=" + s(String(v))];
	}
	var D = [];
	if (typeof v > "u") return D;
	var U;
	if (n === "comma" && W(v))
		(u &&
			(v = Re.maybeMap(v, function (re) {
				return re == null ? re : u(re, P.encoder, A, "value", p);
			})),
			(U = [
				{
					value:
						v.length > 0
							? v.length === 1 && v[0] == null
								? null
								: Re.toCoercible(v).join(",")
							: void 0,
				},
			]));
	else if (W(c)) U = c;
	else {
		var $e = Object.keys(v);
		U = h ? $e.sort(h) : $e;
	}
	var k = String(r),
		q = a && W(v) && v.length === 1 ? k + "[]" : k;
	if (o && W(v) && v.length === 0 && Object.keys(v).length === 0)
		return s(u && !w ? u(q, P.encoder, A, "key", p) : q) + "[]";
	m.set(e, { depth: E, step: x });
	for (var ge = 0; ge < U.length; ++ge) {
		var G = U[ge],
			ee = typeof G == "object" && G && typeof G.value < "u" ? G.value : v[G];
		if (!(G == null || (l && ee === null))) {
			var Y = y && f ? String(G).replace(/\./g, "%2E") : String(G),
				M = W(v) ? (typeof n == "function" ? n(q, Y) : q) : q + (y ? "." + Y : "[" + Y + "]");
			Fa(
				D,
				t(
					ee,
					M,
					n,
					a,
					o,
					i,
					l,
					f,
					n === "comma" && u && W(v) ? (!w && _l(u, ee)) || null : u,
					c,
					h,
					y,
					d,
					p,
					s,
					w,
					A,
					m,
					S,
					E + 1,
				),
			);
		}
	}
	return (b ? m.set(e, b) : m.delete(e), D);
});
/** @line 108 */
(function e(t, r, n, i, a, c, u, s, f, d, h, m, b, v, j, w, A, O, x, S) {
	var E,
		_,
		P = t;
	if (S > x) throw RangeError("Input depth exceeded depth option of " + x);
	var I =
			"function" == typeof d || (t && ("object" == typeof t || "function" == typeof t))
				? O.get(t)
				: void 0,
		L = 0;
	if (I && I.depth > 0 && ((L = S - I.depth), I.step === L))
		throw RangeError("Cyclic object value");
	if (
		((P = "function" == typeof d ? d(r, P) : P) instanceof Date
			? (P = b(P))
			: "comma" === n &&
				l(P) &&
				(P = o.maybeMap(P, function (e) {
					return y(e, b);
				})),
		null === P)
	) {
		if (c) return j(f && !w ? f(r, g.encoder, A, "key", v) : r);
		P = "";
	}
	if (
		"string" == typeof (E = P) ||
		"number" == typeof E ||
		"boolean" == typeof E ||
		"symbol" == typeof E ||
		"bigint" == typeof E ||
		o.isBuffer(P)
	)
		return f
			? [j(w ? r : f(r, g.encoder, A, "key", v)) + "=" + j(f(P, g.encoder, A, "value", v))]
			: [j(r) + "=" + j(String(P))];
	var k = [];
	if (void 0 === P) return k;
	if ("comma" === n && l(P))
		(f &&
			(P = o.maybeMap(P, function (e) {
				return null == e ? e : f(e, g.encoder, A, "value", v);
			})),
			(_ = [
				{
					value:
						P.length > 0
							? 1 === P.length && null == P[0]
								? null
								: o.toCoercible(P).join(",")
							: void 0,
				},
			]));
	else if (l(d)) _ = d;
	else {
		var R = Object.keys(P);
		_ = h ? R.sort(h) : R;
	}
	var D = String(r),
		M = i && l(P) && 1 === P.length ? D + "[]" : D;
	if (a && l(P) && 0 === P.length && 0 === Object.keys(P).length)
		return j(f && !w ? f(M, g.encoder, A, "key", v) : M) + "[]";
	O.set(t, { depth: S, step: L });
	for (var F = 0; F < _.length; ++F) {
		var N = _[F],
			C = "object" == typeof N && N && void 0 !== N.value ? N.value : P[N];
		if (null != N && (!u || null !== C)) {
			var T = m && s ? String(N).replace(/\./g, "%2E") : String(N);
			p(
				k,
				e(
					C,
					l(P) ? ("function" == typeof n ? n(M, T) : M) : M + (m ? "." + T : "[" + T + "]"),
					n,
					i,
					a,
					c,
					u,
					s,
					"comma" === n && f && l(P)
						? (!w &&
								(function (e, t) {
									return function (r, o, n, i, a) {
										return "value" === i && r === t ? r : e(r, o, n, i, a);
									};
								})(f, C)) ||
								null
						: f,
					d,
					h,
					m,
					b,
					v,
					j,
					w,
					A,
					O,
					x,
					S + 1,
				),
			);
		}
	}
	return (I ? O.set(t, I) : O.delete(t), k);
});
/** @line 254 */
(function normalizeStringifyOptions2(opts) {
	if (!opts) {
		return defaults;
	}
	if (typeof opts.allowEmptyArrays !== "undefined" && typeof opts.allowEmptyArrays !== "boolean") {
		throw new TypeError("`allowEmptyArrays` option can only be `true` or `false`, when provided");
	}
	if (typeof opts.encodeDotInKeys !== "undefined" && typeof opts.encodeDotInKeys !== "boolean") {
		throw new TypeError("`encodeDotInKeys` option can only be `true` or `false`, when provided");
	}
	if (
		opts.encoder !== null &&
		typeof opts.encoder !== "undefined" &&
		typeof opts.encoder !== "function"
	) {
		throw new TypeError("Encoder has to be a function.");
	}
	var charset = opts.charset || defaults.charset;
	if (
		typeof opts.charset !== "undefined" &&
		opts.charset !== "utf-8" &&
		opts.charset !== "iso-8859-1"
	) {
		throw new TypeError("The charset option must be either utf-8, iso-8859-1, or undefined");
	}
	var format = formats["default"];
	if (typeof opts.format !== "undefined") {
		if (!has.call(formats.formatters, opts.format)) {
			throw new TypeError("Unknown format option provided.");
		}
		format = opts.format;
	}
	var formatter = formats.formatters[format];
	var filter = defaults.filter;
	if (typeof opts.filter === "function" || isArray(opts.filter)) {
		filter = opts.filter;
	}
	var arrayFormat;
	if (has.call(arrayPrefixGenerators, opts.arrayFormat)) {
		arrayFormat = opts.arrayFormat;
	} else if ("indices" in opts) {
		arrayFormat = opts.indices ? "indices" : "repeat";
	} else {
		arrayFormat = defaults.arrayFormat;
	}
	if (typeof opts.commaRoundTrip !== "undefined" && typeof opts.commaRoundTrip !== "boolean") {
		throw new TypeError("`commaRoundTrip` must be a boolean, or absent");
	}
	var allowDots =
		typeof opts.allowDots === "undefined"
			? opts.encodeDotInKeys === true
				? true
				: defaults.allowDots
			: !!opts.allowDots;
	return {
		addQueryPrefix:
			typeof opts.addQueryPrefix === "boolean" ? opts.addQueryPrefix : defaults.addQueryPrefix,
		allowDots,
		allowEmptyArrays:
			typeof opts.allowEmptyArrays === "boolean"
				? !!opts.allowEmptyArrays
				: defaults.allowEmptyArrays,
		arrayFormat,
		charset,
		charsetSentinel:
			typeof opts.charsetSentinel === "boolean" ? opts.charsetSentinel : defaults.charsetSentinel,
		commaRoundTrip: !!opts.commaRoundTrip,
		delimiter: typeof opts.delimiter === "undefined" ? defaults.delimiter : opts.delimiter,
		depth: typeof opts.depth === "number" ? opts.depth : defaults.depth,
		encode: typeof opts.encode === "boolean" ? opts.encode : defaults.encode,
		encodeDotInKeys:
			typeof opts.encodeDotInKeys === "boolean" ? opts.encodeDotInKeys : defaults.encodeDotInKeys,
		encoder: typeof opts.encoder === "function" ? opts.encoder : defaults.encoder,
		encodeValuesOnly:
			typeof opts.encodeValuesOnly === "boolean"
				? opts.encodeValuesOnly
				: defaults.encodeValuesOnly,
		filter,
		format,
		formatter,
		serializeDate:
			typeof opts.serializeDate === "function" ? opts.serializeDate : defaults.serializeDate,
		skipNulls: typeof opts.skipNulls === "boolean" ? opts.skipNulls : defaults.skipNulls,
		sort: typeof opts.sort === "function" ? opts.sort : null,
		strictNullHandling:
			typeof opts.strictNullHandling === "boolean"
				? opts.strictNullHandling
				: defaults.strictNullHandling,
	};
});
/** @line 254 */
(function (e) {
	if (!e) return P;
	if (typeof e.allowEmptyArrays < "u" && typeof e.allowEmptyArrays != "boolean")
		throw new TypeError("`allowEmptyArrays` option can only be `true` or `false`, when provided");
	if (typeof e.encodeDotInKeys < "u" && typeof e.encodeDotInKeys != "boolean")
		throw new TypeError("`encodeDotInKeys` option can only be `true` or `false`, when provided");
	if (e.encoder !== null && typeof e.encoder < "u" && typeof e.encoder != "function")
		throw new TypeError("Encoder has to be a function.");
	var r = e.charset || P.charset;
	if (typeof e.charset < "u" && e.charset !== "utf-8" && e.charset !== "iso-8859-1")
		throw new TypeError("The charset option must be either utf-8, iso-8859-1, or undefined");
	var n = Me.default;
	if (typeof e.format < "u") {
		if (!Aa.call(Me.formatters, e.format)) throw new TypeError("Unknown format option provided.");
		n = e.format;
	}
	var a = Me.formatters[n],
		o = P.filter;
	(typeof e.filter == "function" || W(e.filter)) && (o = e.filter);
	var i;
	if (
		(Aa.call(Pa, e.arrayFormat)
			? (i = e.arrayFormat)
			: "indices" in e
				? (i = e.indices ? "indices" : "repeat")
				: (i = P.arrayFormat),
		typeof e.commaRoundTrip < "u" && typeof e.commaRoundTrip != "boolean")
	)
		throw new TypeError("`commaRoundTrip` must be a boolean, or absent");
	var l = typeof e.allowDots > "u" ? (e.encodeDotInKeys === !0 ? !0 : P.allowDots) : !!e.allowDots;
	return {
		addQueryPrefix: typeof e.addQueryPrefix == "boolean" ? e.addQueryPrefix : P.addQueryPrefix,
		allowDots: l,
		allowEmptyArrays:
			typeof e.allowEmptyArrays == "boolean" ? !!e.allowEmptyArrays : P.allowEmptyArrays,
		arrayFormat: i,
		charset: r,
		charsetSentinel: typeof e.charsetSentinel == "boolean" ? e.charsetSentinel : P.charsetSentinel,
		commaRoundTrip: !!e.commaRoundTrip,
		delimiter: typeof e.delimiter > "u" ? P.delimiter : e.delimiter,
		depth: typeof e.depth == "number" ? e.depth : P.depth,
		encode: typeof e.encode == "boolean" ? e.encode : P.encode,
		encodeDotInKeys: typeof e.encodeDotInKeys == "boolean" ? e.encodeDotInKeys : P.encodeDotInKeys,
		encoder: typeof e.encoder == "function" ? e.encoder : P.encoder,
		encodeValuesOnly:
			typeof e.encodeValuesOnly == "boolean" ? e.encodeValuesOnly : P.encodeValuesOnly,
		filter: o,
		format: n,
		formatter: a,
		serializeDate: typeof e.serializeDate == "function" ? e.serializeDate : P.serializeDate,
		skipNulls: typeof e.skipNulls == "boolean" ? e.skipNulls : P.skipNulls,
		sort: typeof e.sort == "function" ? e.sort : null,
		strictNullHandling:
			typeof e.strictNullHandling == "boolean" ? e.strictNullHandling : P.strictNullHandling,
	};
});
/** @line 254 */
(function (e) {
	if (!e) return g;
	if (void 0 !== e.allowEmptyArrays && "boolean" != typeof e.allowEmptyArrays)
		throw TypeError("`allowEmptyArrays` option can only be `true` or `false`, when provided");
	if (void 0 !== e.encodeDotInKeys && "boolean" != typeof e.encodeDotInKeys)
		throw TypeError("`encodeDotInKeys` option can only be `true` or `false`, when provided");
	if (null !== e.encoder && void 0 !== e.encoder && "function" != typeof e.encoder)
		throw TypeError("Encoder has to be a function.");
	var t,
		r = e.charset || g.charset;
	if (void 0 !== e.charset && "utf-8" !== e.charset && "iso-8859-1" !== e.charset)
		throw TypeError("The charset option must be either utf-8, iso-8859-1, or undefined");
	var o = n.default;
	if (void 0 !== e.format) {
		if (!i.call(n.formatters, e.format)) throw TypeError("Unknown format option provided.");
		o = e.format;
	}
	var c = n.formatters[o],
		p = g.filter;
	if (
		(("function" == typeof e.filter || l(e.filter)) && (p = e.filter),
		(t = i.call(a, e.arrayFormat)
			? e.arrayFormat
			: "indices" in e
				? e.indices
					? "indices"
					: "repeat"
				: g.arrayFormat),
		void 0 !== e.commaRoundTrip && "boolean" != typeof e.commaRoundTrip)
	)
		throw TypeError("`commaRoundTrip` must be a boolean, or absent");
	var u = void 0 === e.allowDots ? !0 === e.encodeDotInKeys || g.allowDots : !!e.allowDots;
	return {
		addQueryPrefix: "boolean" == typeof e.addQueryPrefix ? e.addQueryPrefix : g.addQueryPrefix,
		allowDots: u,
		allowEmptyArrays:
			"boolean" == typeof e.allowEmptyArrays ? !!e.allowEmptyArrays : g.allowEmptyArrays,
		arrayFormat: t,
		charset: r,
		charsetSentinel: "boolean" == typeof e.charsetSentinel ? e.charsetSentinel : g.charsetSentinel,
		commaRoundTrip: !!e.commaRoundTrip,
		delimiter: void 0 === e.delimiter ? g.delimiter : e.delimiter,
		depth: "number" == typeof e.depth ? e.depth : g.depth,
		encode: "boolean" == typeof e.encode ? e.encode : g.encode,
		encodeDotInKeys: "boolean" == typeof e.encodeDotInKeys ? e.encodeDotInKeys : g.encodeDotInKeys,
		encoder: "function" == typeof e.encoder ? e.encoder : g.encoder,
		encodeValuesOnly:
			"boolean" == typeof e.encodeValuesOnly ? e.encodeValuesOnly : g.encodeValuesOnly,
		filter: p,
		format: o,
		formatter: c,
		serializeDate: "function" == typeof e.serializeDate ? e.serializeDate : g.serializeDate,
		skipNulls: "boolean" == typeof e.skipNulls ? e.skipNulls : g.skipNulls,
		sort: "function" == typeof e.sort ? e.sort : null,
		strictNullHandling:
			"boolean" == typeof e.strictNullHandling ? e.strictNullHandling : g.strictNullHandling,
	};
});
/** @line 329 */
(function (object, opts) {
	var obj = object;
	var options = normalizeStringifyOptions(opts);
	var objKeys;
	var filter;
	if (typeof options.filter === "function") {
		filter = options.filter;
		obj = filter("", obj);
	} else if (isArray(options.filter)) {
		filter = options.filter.slice();
		objKeys = filter;
	}
	var keys = [];
	if (typeof obj !== "object" || obj === null) {
		return "";
	}
	var generateArrayPrefix = arrayPrefixGenerators[options.arrayFormat];
	var commaRoundTrip = generateArrayPrefix === "comma" && options.commaRoundTrip;
	if (!objKeys) {
		objKeys = Object.keys(obj);
	}
	if (options.sort) {
		objKeys.sort(options.sort);
	}
	var sideChannel = getSideChannel();
	for (var i = 0; i < objKeys.length; ++i) {
		var key = objKeys[i];
		if (typeof key === "undefined" || key === null) {
			continue;
		}
		var value = obj[key];
		if (options.skipNulls && value === null) {
			continue;
		}
		var encodedKey = options.encodeDotInKeys ? String(key).replace(/\./g, "%2E") : String(key);
		pushToArray(
			keys,
			stringify(
				value,
				encodedKey,
				generateArrayPrefix,
				commaRoundTrip,
				options.allowEmptyArrays,
				options.strictNullHandling,
				options.skipNulls,
				options.encodeDotInKeys,
				options.encode ? options.encoder : null,
				filter,
				options.sort,
				options.allowDots,
				options.serializeDate,
				options.format,
				options.formatter,
				options.encodeValuesOnly,
				options.charset,
				sideChannel,
				options.depth,
				0,
			),
		);
	}
	var joined = keys.join(options.delimiter);
	var prefix = options.addQueryPrefix === true ? "?" : "";
	if (options.charsetSentinel) {
		if (options.charset === "iso-8859-1") {
			prefix += "utf8=%26%2310003%3B" + options.delimiter;
		} else {
			prefix += "utf8=%E2%9C%93" + options.delimiter;
		}
	}
	return joined.length > 0 ? prefix + joined : "";
});
/** @line 329 */
(function (t, e) {
	var r = t,
		n = Ml(e),
		a,
		o;
	typeof n.filter == "function"
		? ((o = n.filter), (r = o("", r)))
		: W(n.filter) && ((o = n.filter.slice()), (a = o));
	var i = [];
	if (typeof r != "object" || r === null) return "";
	var l = Pa[n.arrayFormat],
		f = l === "comma" && n.commaRoundTrip;
	(a || (a = Object.keys(r)), n.sort && a.sort(n.sort));
	for (var u = Ia(), c = 0; c < a.length; ++c) {
		var h = a[c];
		if (!(typeof h > "u" || h === null)) {
			var y = r[h];
			if (!(n.skipNulls && y === null)) {
				var d = n.encodeDotInKeys ? String(h).replace(/\./g, "%2E") : String(h);
				Fa(
					i,
					Rl(
						y,
						d,
						l,
						f,
						n.allowEmptyArrays,
						n.strictNullHandling,
						n.skipNulls,
						n.encodeDotInKeys,
						n.encode ? n.encoder : null,
						o,
						n.sort,
						n.allowDots,
						n.serializeDate,
						n.format,
						n.formatter,
						n.encodeValuesOnly,
						n.charset,
						u,
						n.depth,
						0,
					),
				);
			}
		}
	}
	var p = i.join(n.delimiter),
		s = n.addQueryPrefix === !0 ? "?" : "";
	return (
		n.charsetSentinel &&
			(n.charset === "iso-8859-1"
				? (s += "utf8=%26%2310003%3B" + n.delimiter)
				: (s += "utf8=%E2%9C%93" + n.delimiter)),
		p.length > 0 ? s + p : ""
	);
});
/** @line 329 */
(function (e, t) {
	var o,
		n,
		i = e,
		c = m(t);
	"function" == typeof c.filter
		? (i = (n = c.filter)("", i))
		: l(c.filter) && (o = n = c.filter.slice());
	var u = [];
	if ("object" != typeof i || null === i) return "";
	var s = a[c.arrayFormat],
		f = "comma" === s && c.commaRoundTrip;
	(o || (o = Object.keys(i)), c.sort && o.sort(c.sort));
	for (var y = r(), d = 0; d < o.length; ++d) {
		var g = o[d];
		if (null != g) {
			var b = i[g];
			(c.skipNulls && null === b) ||
				p(
					u,
					h(
						b,
						c.encodeDotInKeys ? String(g).replace(/\./g, "%2E") : String(g),
						s,
						f,
						c.allowEmptyArrays,
						c.strictNullHandling,
						c.skipNulls,
						c.encodeDotInKeys,
						c.encode ? c.encoder : null,
						n,
						c.sort,
						c.allowDots,
						c.serializeDate,
						c.format,
						c.formatter,
						c.encodeValuesOnly,
						c.charset,
						y,
						c.depth,
						0,
					),
				);
		}
	}
	var v = u.join(c.delimiter),
		j = !0 === c.addQueryPrefix ? "?" : "";
	return (
		c.charsetSentinel &&
			("iso-8859-1" === c.charset
				? (j += "utf8=%26%2310003%3B" + c.delimiter)
				: (j += "utf8=%E2%9C%93" + c.delimiter)),
		v.length > 0 ? j + v : ""
	);
});
/**
 * @package qs
 * @version 6.17.2
 * @source https://unpkg.com/qs@6.17.2/lib/utils.js
 * @license BSD-3-Clause
 */
/** @line 61 */
(function () {
	var array = [];
	for (var i = 0; i < 256; ++i) {
		array[array.length] = "%" + ((i < 16 ? "0" : "") + i.toString(16)).toUpperCase();
	}
	return array;
});
/** @line 72 */
(function arrayIndices2(arr) {
	var keys = Object.keys(arr);
	var indices = [];
	for (var i = 0; i < keys.length; ++i) {
		var index = parseInt(keys[i], 10);
		if (String(index) === keys[i] && index >= 0 && index < arr.length) {
			indices[indices.length] = index;
		}
	}
	return indices;
});
/** @line 72 */
(function (e) {
	for (var r = Object.keys(e), n = [], a = 0; a < r.length; ++a) {
		var o = parseInt(r[a], 10);
		String(o) === r[a] && o >= 0 && o < e.length && (n[n.length] = o);
	}
	return n;
});
/** @line 84 */
(function compactQueue2(queue) {
	while (queue.length > 1) {
		var item = queue.pop();
		var obj = item.obj[item.prop];
		if (isArray(obj)) {
			var compacted = [];
			var indices = arrayIndices(obj);
			for (var j = 0; j < indices.length; ++j) {
				if (typeof obj[indices[j]] !== "undefined") {
					compacted[compacted.length] = obj[indices[j]];
				}
			}
			item.obj[item.prop] = compacted;
		}
	}
});
/** @line 84 */
(function (e) {
	for (; e.length > 1;) {
		var r = e.pop(),
			n = r.obj[r.prop];
		if (_(n)) {
			for (var a = [], o = Oa(n), i = 0; i < o.length; ++i)
				typeof n[o[i]] < "u" && (a[a.length] = n[o[i]]);
			r.obj[r.prop] = a;
		}
	}
});
/** @line 84 */
(function (e) {
	for (; e.length > 1;) {
		var t = e.pop(),
			r = t.obj[t.prop];
		if (a(r)) {
			for (var o = [], n = w(r), i = 0; i < n.length; ++i)
				void 0 !== r[n[i]] && (o[o.length] = r[n[i]]);
			t.obj[t.prop] = o;
		}
	}
});
/** @line 104 */
(function arrayToObject2(source, options) {
	var obj = options && options.plainObjects ? { __proto__: null } : {};
	var indices = arrayIndices(source);
	for (var i = 0; i < indices.length; ++i) {
		if (typeof source[indices[i]] !== "undefined") {
			obj[indices[i]] = source[indices[i]];
		}
	}
	return obj;
});
/** @line 104 */
(function (e, r) {
	for (var n = r && r.plainObjects ? { __proto__: null } : {}, a = Oa(e), o = 0; o < a.length; ++o)
		typeof e[a[o]] < "u" && (n[a[o]] = e[a[o]]);
	return n;
});
/** @line 104 */
(function (e, t) {
	for (var r = t && t.plainObjects ? { __proto__: null } : {}, o = w(e), n = 0; n < o.length; ++n)
		void 0 !== e[o[n]] && (r[o[n]] = e[o[n]]);
	return r;
});
/** @line 116 */
(function setProperty2(obj, key, value) {
	if (key === "__proto__" && defineProperty) {
		defineProperty(obj, key, {
			configurable: true,
			enumerable: true,
			value,
			writable: true,
		});
	} else {
		obj[key] = value;
	}
});
/** @line 116 */
(function (e, r, n) {
	r === "__proto__" && va
		? va(e, r, { configurable: !0, enumerable: !0, value: n, writable: !0 })
		: (e[r] = n);
});
/** @line 116 */
(function (e, t, r) {
	"__proto__" === t && n
		? n(e, t, { configurable: !0, enumerable: !0, value: r, writable: !0 })
		: (e[t] = r);
});
/** @line 129 */
(function maxNumericIndex2(obj, min) {
	var max = min;
	var keys = Object.keys(obj);
	for (var i = 0; i < keys.length; ++i) {
		var num = parseInt(keys[i], 10);
		if (String(num) === keys[i] && num > max) {
			max = num;
		}
	}
	return max;
});
/** @line 129 */
(function (e, r) {
	for (var n = r, a = Object.keys(e), o = 0; o < a.length; ++o) {
		var i = parseInt(a[o], 10);
		String(i) === a[o] && i > n && (n = i);
	}
	return n;
});
/** @line 143 */
(function countElements2(arr) {
	var count = 0;
	for (var i = 0; i < arr.length; ++i) {
		if (has.call(arr, i)) {
			count += 1;
		}
	}
	return count;
});
/** @line 143 */
(function (e) {
	for (var r = 0, n = 0; n < e.length; ++n) de.call(e, n) && (r += 1);
	return r;
});
/** @line 153 */
(function limitedPair2(first, second, options) {
	var pair = [first, second];
	if (options && typeof options.arrayLimit === "number" && pair.length > options.arrayLimit) {
		if (options.throwOnLimitExceeded) {
			throw new RangeError(
				"Array limit exceeded. Only " +
					options.arrayLimit +
					" element" +
					(options.arrayLimit === 1 ? "" : "s") +
					" allowed in an array.",
			);
		}
		return markOverflow(arrayToObject(pair, options), 1);
	}
	return pair;
});
/** @line 153 */
(function (e, r, n) {
	var a = [e, r];
	if (n && typeof n.arrayLimit == "number" && a.length > n.arrayLimit) {
		if (n.throwOnLimitExceeded)
			throw new RangeError(
				"Array limit exceeded. Only " +
					n.arrayLimit +
					" element" +
					(n.arrayLimit === 1 ? "" : "s") +
					" allowed in an array.",
			);
		return Q(V(a, n), 1);
	}
	return a;
});
/** @line 153 */
(function (e, t, r) {
	var o = [e, t];
	if (r && "number" == typeof r.arrayLimit && o.length > r.arrayLimit) {
		if (r.throwOnLimitExceeded)
			throw RangeError(
				"Array limit exceeded. Only " +
					r.arrayLimit +
					" element" +
					(1 === r.arrayLimit ? "" : "s") +
					" allowed in an array.",
			);
		return p(O(o, r), 1);
	}
	return o;
});
/** @line 171 */
(function mergeIntoOverflow2(merge2, target, source, options, merging) {
	var keys = Object.keys(source);
	for (var i = 0; i < keys.length; i++) {
		var key = keys[i];
		var item = source[key];
		if (has.call(target, key)) {
			var targetItem = target[key];
			if (targetItem && typeof targetItem === "object" && item && typeof item === "object") {
				setProperty(target, key, merge2(targetItem, item, options, merging));
			} else {
				var next = getMaxIndex(target) + 1;
				target[next] = item;
				setMaxIndex(target, next);
			}
		} else {
			setProperty(target, key, item);
			if (!isIndexKey(key)) {
				markNamedOverflow(target);
			} else if (parseInt(key, 10) > getMaxIndex(target)) {
				setMaxIndex(target, parseInt(key, 10));
			}
		}
	}
	return target;
});
/** @line 171 */
(function (e, r, n, a, o) {
	for (var i = Object.keys(n), l = 0; l < i.length; l++) {
		var f = i[l],
			u = n[f];
		if (de.call(r, f)) {
			var c = r[f];
			if (c && typeof c == "object" && u && typeof u == "object") he(r, f, e(c, u, a, o));
			else {
				var h = J(r) + 1;
				((r[h] = u), qe(r, h));
			}
		} else (he(r, f, u), Sa(f) ? parseInt(f, 10) > J(r) && qe(r, parseInt(f, 10)) : wa(r));
	}
	return r;
});
/** @line 171 */
(function (e, t, r, o, n) {
	for (var a = Object.keys(r), l = 0; l < a.length; l++) {
		var c = a[l],
			p = r[c];
		if (i.call(t, c)) {
			var u = t[c];
			if (u && "object" == typeof u && p && "object" == typeof p) x(t, c, e(u, p, o, n));
			else {
				var y = s(t) + 1;
				((t[y] = p), f(t, y));
			}
		} else (x(t, c, p), v(c) ? parseInt(c, 10) > s(t) && f(t, parseInt(c, 10)) : b(t));
	}
	return t;
});
/** @line 199 */
(function arrayLikeOverflowTarget2(target, source, options) {
	if (!isArray(source)) {
		if (!isOverflow(source) || isConflict(target)) {
			return void 0;
		}
		if (isArray(target)) {
			return markOverflow(arrayToObject(target, options), target.length - 1);
		}
	}
	return isOverflow(target) && !namedOverflowChannel.has(target) ? target : void 0;
});
/** @line 199 */
(function (e, r, n) {
	if (!_(r)) {
		if (!B(r) || pr(e)) return;
		if (_(e)) return Q(V(e, n), e.length - 1);
	}
	return B(e) && !ma.has(e) ? e : void 0;
});
/** @line 212 */
(function mergeOnce2(merge2, target, source, options, merging) {
	var inProgress = merging.get(target) || [];
	for (var i = 0; i < inProgress.length; i++) {
		if (inProgress[i] === source) {
			return target;
		}
	}
	inProgress[inProgress.length] = source;
	merging.set(target, inProgress);
	var merged = merge2(target, source, options, merging, true);
	inProgress.length -= 1;
	return merged;
});
/** @line 212 */
(function (e, r, n, a, o) {
	for (var i = o.get(r) || [], l = 0; l < i.length; l++) if (i[l] === n) return r;
	((i[i.length] = n), o.set(r, i));
	var f = e(r, n, a, o, !0);
	return ((i.length -= 1), f);
});
/** @line 226 */
(function merge2(target, source, options, merging, entered) {
	if (typeof source === "undefined") {
		return target;
	}
	if (
		source === null ||
		(typeof source !== "object" && typeof source !== "function") ||
		isOpaqueObject(source)
	) {
		if (isArray(target)) {
			var nextIndex = target.length;
			if (
				options &&
				typeof options.arrayLimit === "number" &&
				target.length >= options.arrayLimit &&
				countElements(target) >= options.arrayLimit
			) {
				if (options.throwOnLimitExceeded) {
					throw new RangeError(
						"Array limit exceeded. Only " +
							options.arrayLimit +
							" element" +
							(options.arrayLimit === 1 ? "" : "s") +
							" allowed in an array.",
					);
				}
				return markOverflow(arrayToObject(target.concat(source), options), nextIndex);
			}
			target[nextIndex] = source;
		} else if (target && typeof target === "object" && !isOpaqueObject(target)) {
			if (isOverflow(target)) {
				var newIndex = getMaxIndex(target) + 1;
				target[newIndex] = source;
				setMaxIndex(target, newIndex);
			} else if (options && options.strictMerge && isConflict(target)) {
				var nextConflict = getConflictIndex(target) + 1;
				if (
					options.throwOnLimitExceeded &&
					typeof options.arrayLimit === "number" &&
					nextConflict >= options.arrayLimit
				) {
					throw new RangeError(
						"Array limit exceeded. Only " +
							options.arrayLimit +
							" element" +
							(options.arrayLimit === 1 ? "" : "s") +
							" allowed in an array.",
					);
				}
				target[nextConflict] = source;
				markConflict(target, nextConflict);
			} else if (options && options.strictMerge) {
				var conflict = limitedPair(target, source, options);
				return isArray(conflict) ? markConflict(conflict, 1) : conflict;
			} else if (isOpaqueObject(source)) {
				return limitedPair(target, source, options);
			} else if (
				source !== null &&
				source !== "" &&
				((options && (options.plainObjects || options.allowPrototypes)) ||
					!has.call(Object.prototype, source))
			) {
				target[source] = true;
			}
		} else {
			return limitedPair(target, source, options);
		}
		return target;
	}
	if (!target || typeof target !== "object" || isOpaqueObject(target)) {
		if (isOverflow(source)) {
			var shift = has.call(source, 0) ? 1 : 0;
			var sourceKeys = Object.keys(source);
			var result = options && options.plainObjects ? { __proto__: null, 0: target } : { 0: target };
			for (var m = 0; m < sourceKeys.length; m++) {
				var oldKey = parseInt(sourceKeys[m], 10);
				result[oldKey + shift] = source[sourceKeys[m]];
			}
			return markOverflow(result, getMaxIndex(source) + shift);
		}
		var combined = [target].concat(source);
		if (
			options &&
			typeof options.arrayLimit === "number" &&
			countElements(combined) > options.arrayLimit
		) {
			if (options.throwOnLimitExceeded) {
				throw new RangeError(
					"Array limit exceeded. Only " +
						options.arrayLimit +
						" element" +
						(options.arrayLimit === 1 ? "" : "s") +
						" allowed in an array.",
				);
			}
			return markOverflow(arrayToObject(combined, options), combined.length - 1);
		}
		if (options && options.strictMerge && !isArray(source)) {
			markConflict(combined, combined.length - 1);
		}
		return combined;
	}
	if (merging && !entered) {
		return mergeOnce(merge2, target, source, options, merging);
	}
	var overflowTarget = arrayLikeOverflowTarget(target, source, options);
	if (overflowTarget) {
		return mergeIntoOverflow(merge2, overflowTarget, source, options, merging);
	}
	var mergeTarget = isArray(target) && !isArray(source) ? arrayToObject(target, options) : target;
	if (mergeTarget !== target && isConflict(target)) {
		markConflict(mergeTarget, target.length - 1);
	}
	if (isArray(target) && isArray(source)) {
		Object.keys(source).forEach(function (i) {
			var item = source[i];
			if (has.call(target, i)) {
				var targetItem = target[i];
				if (targetItem && typeof targetItem === "object" && item && typeof item === "object") {
					target[i] = merge2(targetItem, item, options, merging);
				} else {
					target[target.length] = item;
				}
			} else {
				target[i] = item;
			}
		});
		if (
			options &&
			typeof options.arrayLimit === "number" &&
			target.length > options.arrayLimit &&
			countElements(target) > options.arrayLimit
		) {
			if (options.throwOnLimitExceeded) {
				throw new RangeError(
					"Array limit exceeded. Only " +
						options.arrayLimit +
						" element" +
						(options.arrayLimit === 1 ? "" : "s") +
						" allowed in an array.",
				);
			}
			return markOverflow(arrayToObject(target, options), target.length - 1);
		}
		return target;
	}
	return Object.keys(source).reduce(function (acc, key) {
		var value = source[key];
		if (has.call(acc, key)) {
			setProperty(acc, key, merge2(acc[key], value, options, merging));
		} else {
			setProperty(acc, key, value);
		}
		if (isOverflow(source) && !isOverflow(acc)) {
			markOverflow(acc, maxNumericIndex(acc, getMaxIndex(source)));
		}
		if (isOverflow(acc)) {
			markNamedOverflow(acc);
			if (isIndexKey(key) && parseInt(key, 10) > getMaxIndex(acc)) {
				setMaxIndex(acc, parseInt(key, 10));
			}
		}
		if (isConflict(acc)) {
			var conflictKey = parseInt(key, 10);
			if (String(conflictKey) === key && conflictKey > getConflictIndex(acc)) {
				markConflict(acc, conflictKey);
			}
		}
		return acc;
	}, mergeTarget);
});
/** @line 226 */
(function t(e, r, n, a, o) {
	if (typeof r > "u") return e;
	if (r === null || (typeof r != "object" && typeof r != "function") || ur(r)) {
		if (_(e)) {
			var i = e.length;
			if (
				n &&
				typeof n.arrayLimit == "number" &&
				e.length >= n.arrayLimit &&
				Jr(e) >= n.arrayLimit
			) {
				if (n.throwOnLimitExceeded)
					throw new RangeError(
						"Array limit exceeded. Only " +
							n.arrayLimit +
							" element" +
							(n.arrayLimit === 1 ? "" : "s") +
							" allowed in an array.",
					);
				return Q(V(e.concat(r), n), i);
			}
			e[i] = r;
		} else if (e && typeof e == "object" && !ur(e))
			if (B(e)) {
				var l = J(e) + 1;
				((e[l] = r), qe(e, l));
			} else if (n && n.strictMerge && pr(e)) {
				var f = da(e) + 1;
				if (n.throwOnLimitExceeded && typeof n.arrayLimit == "number" && f >= n.arrayLimit)
					throw new RangeError(
						"Array limit exceeded. Only " +
							n.arrayLimit +
							" element" +
							(n.arrayLimit === 1 ? "" : "s") +
							" allowed in an array.",
					);
				((e[f] = r), Ce(e, f));
			} else if (n && n.strictMerge) {
				var u = Vr(e, r, n);
				return _(u) ? Ce(u, 1) : u;
			} else {
				if (ur(r)) return Vr(e, r, n);
				r !== null &&
					r !== "" &&
					((n && (n.plainObjects || n.allowPrototypes)) || !de.call(Object.prototype, r)) &&
					(e[r] = !0);
			}
		else return Vr(e, r, n);
		return e;
	}
	if (!e || typeof e != "object" || ur(e)) {
		if (B(r)) {
			for (
				var c = de.call(r, 0) ? 1 : 0,
					h = Object.keys(r),
					y = n && n.plainObjects ? { __proto__: null, 0: e } : { 0: e },
					d = 0;
				d < h.length;
				d++
			) {
				var p = parseInt(h[d], 10);
				y[p + c] = r[h[d]];
			}
			return Q(y, J(r) + c);
		}
		var s = [e].concat(r);
		if (n && typeof n.arrayLimit == "number" && Jr(s) > n.arrayLimit) {
			if (n.throwOnLimitExceeded)
				throw new RangeError(
					"Array limit exceeded. Only " +
						n.arrayLimit +
						" element" +
						(n.arrayLimit === 1 ? "" : "s") +
						" allowed in an array.",
				);
			return Q(V(s, n), s.length - 1);
		}
		return (n && n.strictMerge && !_(r) && Ce(s, s.length - 1), s);
	}
	if (a && !o) return pl(t, e, r, n, a);
	var w = cl(e, r, n);
	if (w) return ul(t, w, r, n, a);
	var A = _(e) && !_(r) ? V(e, n) : e;
	if ((A !== e && pr(e) && Ce(A, e.length - 1), _(e) && _(r))) {
		if (
			(Object.keys(r).forEach(function (m) {
				var S = r[m];
				if (de.call(e, m)) {
					var E = e[m];
					E && typeof E == "object" && S && typeof S == "object"
						? (e[m] = t(E, S, n, a))
						: (e[e.length] = S);
				} else e[m] = S;
			}),
			n && typeof n.arrayLimit == "number" && e.length > n.arrayLimit && Jr(e) > n.arrayLimit)
		) {
			if (n.throwOnLimitExceeded)
				throw new RangeError(
					"Array limit exceeded. Only " +
						n.arrayLimit +
						" element" +
						(n.arrayLimit === 1 ? "" : "s") +
						" allowed in an array.",
				);
			return Q(V(e, n), e.length - 1);
		}
		return e;
	}
	return Object.keys(r).reduce(function (m, S) {
		var E = r[S];
		if (
			(de.call(m, S) ? he(m, S, t(m[S], E, n, a)) : he(m, S, E),
			B(r) && !B(m) && Q(m, fl(m, J(r))),
			B(m) && (wa(m), Sa(S) && parseInt(S, 10) > J(m) && qe(m, parseInt(S, 10))),
			pr(m))
		) {
			var v = parseInt(S, 10);
			String(v) === S && v > da(m) && Ce(m, v);
		}
		return m;
	}, A);
});
/** @line 226 */
(function e(t, r, o, n, l) {
	if (void 0 === r) return t;
	if (null === r || ("object" != typeof r && "function" != typeof r) || P(r)) {
		if (a(t)) {
			var c = t.length;
			if (
				o &&
				"number" == typeof o.arrayLimit &&
				t.length >= o.arrayLimit &&
				E(t) >= o.arrayLimit
			) {
				if (o.throwOnLimitExceeded)
					throw RangeError(
						"Array limit exceeded. Only " +
							o.arrayLimit +
							" element" +
							(1 === o.arrayLimit ? "" : "s") +
							" allowed in an array.",
					);
				return p(O(t.concat(r), o), c);
			}
			t[c] = r;
		} else if (!t || "object" != typeof t || P(t)) return _(t, r, o);
		else if (u(t)) {
			var y = s(t) + 1;
			((t[y] = r), f(t, y));
		} else if (o && o.strictMerge && g(t)) {
			var m = h(t) + 1;
			if (o.throwOnLimitExceeded && "number" == typeof o.arrayLimit && m >= o.arrayLimit)
				throw RangeError(
					"Array limit exceeded. Only " +
						o.arrayLimit +
						" element" +
						(1 === o.arrayLimit ? "" : "s") +
						" allowed in an array.",
				);
			((t[m] = r), d(t, m));
		} else if (o && o.strictMerge) {
			var j = _(t, r, o);
			return a(j) ? d(j, 1) : j;
		} else {
			if (P(r)) return _(t, r, o);
			null !== r &&
				"" !== r &&
				((o && (o.plainObjects || o.allowPrototypes)) || !i.call(Object.prototype, r)) &&
				(t[r] = !0);
		}
		return t;
	}
	if (!t || "object" != typeof t || P(t)) {
		if (u(r)) {
			for (
				var w = +!!i.call(r, 0),
					A = Object.keys(r),
					R = o && o.plainObjects ? { __proto__: null, 0: t } : { 0: t },
					D = 0;
				D < A.length;
				D++
			)
				R[parseInt(A[D], 10) + w] = r[A[D]];
			return p(R, s(r) + w);
		}
		var M = [t].concat(r);
		if (o && "number" == typeof o.arrayLimit && E(M) > o.arrayLimit) {
			if (o.throwOnLimitExceeded)
				throw RangeError(
					"Array limit exceeded. Only " +
						o.arrayLimit +
						" element" +
						(1 === o.arrayLimit ? "" : "s") +
						" allowed in an array.",
				);
			return p(O(M, o), M.length - 1);
		}
		return (o && o.strictMerge && !a(r) && d(M, M.length - 1), M);
	}
	if (n && !l) return k(e, t, r, o, n);
	var F = L(t, r, o);
	if (F) return I(e, F, r, o, n);
	var N = a(t) && !a(r) ? O(t, o) : t;
	if ((N !== t && g(t) && d(N, t.length - 1), a(t) && a(r))) {
		if (
			(Object.keys(r).forEach(function (a) {
				var l = r[a];
				if (i.call(t, a)) {
					var c = t[a];
					c && "object" == typeof c && l && "object" == typeof l
						? (t[a] = e(c, l, o, n))
						: (t[t.length] = l);
				} else t[a] = l;
			}),
			o && "number" == typeof o.arrayLimit && t.length > o.arrayLimit && E(t) > o.arrayLimit)
		) {
			if (o.throwOnLimitExceeded)
				throw RangeError(
					"Array limit exceeded. Only " +
						o.arrayLimit +
						" element" +
						(1 === o.arrayLimit ? "" : "s") +
						" allowed in an array.",
				);
			return p(O(t, o), t.length - 1);
		}
		return t;
	}
	return Object.keys(r).reduce(function (t, a) {
		var l = r[a];
		if (
			(i.call(t, a) ? x(t, a, e(t[a], l, o, n)) : x(t, a, l),
			u(r) && !u(t) && p(t, S(t, s(r))),
			u(t) && (b(t), v(a) && parseInt(a, 10) > s(t) && f(t, parseInt(a, 10))),
			g(t))
		) {
			var c = parseInt(a, 10);
			String(c) === a && c > h(t) && d(t, c);
		}
		return t;
	}, N);
});
/** @line 326 */
(function (i) {
	var item = source[i];
	if (has.call(target, i)) {
		var targetItem = target[i];
		if (targetItem && typeof targetItem === "object" && item && typeof item === "object") {
			target[i] = merge2(targetItem, item, options, merging);
		} else {
			target[target.length] = item;
		}
	} else {
		target[i] = item;
	}
});
/** @line 326 */
(function (m) {
	var S = r[m];
	if (de.call(e, m)) {
		var E = e[m];
		E && typeof E == "object" && S && typeof S == "object"
			? (e[m] = t(E, S, n, a))
			: (e[e.length] = S);
	} else e[m] = S;
});
/** @line 326 */
(function (a) {
	var l = r[a];
	if (i.call(t, a)) {
		var c = t[a];
		c && "object" == typeof c && l && "object" == typeof l
			? (t[a] = e(c, l, o, n))
			: (t[t.length] = l);
	} else t[a] = l;
});
/** @line 348 */
(function (acc, key) {
	var value = source[key];
	if (has.call(acc, key)) {
		setProperty(acc, key, merge2(acc[key], value, options, merging));
	} else {
		setProperty(acc, key, value);
	}
	if (isOverflow(source) && !isOverflow(acc)) {
		markOverflow(acc, maxNumericIndex(acc, getMaxIndex(source)));
	}
	if (isOverflow(acc)) {
		markNamedOverflow(acc);
		if (isIndexKey(key) && parseInt(key, 10) > getMaxIndex(acc)) {
			setMaxIndex(acc, parseInt(key, 10));
		}
	}
	if (isConflict(acc)) {
		var conflictKey = parseInt(key, 10);
		if (String(conflictKey) === key && conflictKey > getConflictIndex(acc)) {
			markConflict(acc, conflictKey);
		}
	}
	return acc;
});
/** @line 348 */
(function (m, S) {
	var E = r[S];
	if (
		(de.call(m, S) ? he(m, S, t(m[S], E, n, a)) : he(m, S, E),
		B(r) && !B(m) && Q(m, fl(m, J(r))),
		B(m) && (wa(m), Sa(S) && parseInt(S, 10) > J(m) && qe(m, parseInt(S, 10))),
		pr(m))
	) {
		var v = parseInt(S, 10);
		String(v) === S && v > da(m) && Ce(m, v);
	}
	return m;
});
/** @line 384 */
(function (str, defaultDecoder, charset) {
	if (typeof str === "string" && str.indexOf("%") === -1) {
		return str.indexOf("+") === -1 ? str : str.replace(/\+/g, " ");
	}
	var strWithoutPlus = str.replace(/\+/g, " ");
	if (charset === "iso-8859-1") {
		return strWithoutPlus.replace(/%[0-9a-f]{2}/gi, unescape);
	}
	try {
		return decodeURIComponent(strWithoutPlus);
	} catch (e) {
		return strWithoutPlus;
	}
});
/** @line 384 */
(function (t, e, r) {
	if (typeof t == "string" && t.indexOf("%") === -1)
		return t.indexOf("+") === -1 ? t : t.replace(/\+/g, " ");
	var n = t.replace(/\+/g, " ");
	if (r === "iso-8859-1") return n.replace(/%[0-9a-f]{2}/gi, unescape);
	try {
		return decodeURIComponent(n);
	} catch {
		return n;
	}
});
/** @line 384 */
(function (e, t, r) {
	if ("string" == typeof e && -1 === e.indexOf("%"))
		return -1 === e.indexOf("+") ? e : e.replace(/\+/g, " ");
	var o = e.replace(/\+/g, " ");
	if ("iso-8859-1" === r) return o.replace(/%[0-9a-f]{2}/gi, unescape);
	try {
		return decodeURIComponent(o);
	} catch (e) {
		return o;
	}
});
/** @line 412 */
(function toCoercible2(value, joining) {
	if (typeof value === "symbol") {
		return Symbol.prototype.toString.call(value);
	}
	if (!value || (typeof value !== "object" && typeof value !== "function")) {
		return value;
	}
	if (hasToPrimitive && value[Symbol.toPrimitive] != null) {
		return value;
	}
	if (isArray(value) && value.toString === arrayToString && value.join === arrayJoin) {
		var ancestors = joining || getSideChannel();
		if (ancestors.has(value)) {
			return "";
		}
		ancestors.set(value, true);
		var copy;
		for (var i = 0; i < value.length; i += 1) {
			var item = value[i];
			var coerced = toCoercible2(item, ancestors);
			if (!copy && coerced !== item) {
				copy = [];
				for (var j = 0; j < i; j += 1) {
					copy[j] = value[j];
				}
			}
			if (copy) {
				copy[i] = coerced;
			}
		}
		ancestors["delete"](value);
		return copy || value;
	}
	if (typeof value.toString === "function") {
		return value;
	}
	var valueOf = value.valueOf;
	if (typeof valueOf === "function") {
		var primitive = valueOf.call(value);
		if (!primitive || (typeof primitive !== "object" && typeof primitive !== "function")) {
			return String(primitive);
		}
	}
	return objectToString.call(value);
});
/** @line 412 */
(function t(e, r) {
	if (typeof e == "symbol") return Symbol.prototype.toString.call(e);
	if (
		!e ||
		(typeof e != "object" && typeof e != "function") ||
		(dl && e[Symbol.toPrimitive] != null)
	)
		return e;
	if (_(e) && e.toString === gl && e.join === hl) {
		var n = r || _e();
		if (n.has(e)) return "";
		n.set(e, !0);
		for (var a, o = 0; o < e.length; o += 1) {
			var i = e[o],
				l = t(i, n);
			if (!a && l !== i) {
				a = [];
				for (var f = 0; f < o; f += 1) a[f] = e[f];
			}
			a && (a[o] = l);
		}
		return (n.delete(e), a || e);
	}
	if (typeof e.toString == "function") return e;
	var u = e.valueOf;
	if (typeof u == "function") {
		var c = u.call(e);
		if (!c || (typeof c != "object" && typeof c != "function")) return String(c);
	}
	return ga.call(e);
});
/** @line 412 */
(function e(t, r) {
	if ("symbol" == typeof t) return Symbol.prototype.toString.call(t);
	if (
		!t ||
		("object" != typeof t && "function" != typeof t) ||
		(D && null != t[Symbol.toPrimitive])
	)
		return t;
	if (a(t) && t.toString === F && t.join === M) {
		var n,
			i = r || o();
		if (i.has(t)) return "";
		i.set(t, !0);
		for (var c = 0; c < t.length; c += 1) {
			var p = t[c],
				u = e(p, i);
			if (!n && u !== p) {
				n = [];
				for (var s = 0; s < c; s += 1) n[s] = t[s];
			}
			n && (n[c] = u);
		}
		return (i.delete(t), n || t);
	}
	if ("function" == typeof t.toString) return t;
	var f = t.valueOf;
	if ("function" == typeof f) {
		var y = f.call(t);
		if (!y || ("object" != typeof y && "function" != typeof y)) return String(y);
	}
	return l.call(t);
});
/** @line 463 */
(function isUnreserved2(c) {
	return (
		(c >= 97 && c <= 122) ||
		(c >= 65 && c <= 90) ||
		(c >= 48 && c <= 57) ||
		c === 45 ||
		c === 46 ||
		c === 95
	);
});
/** @line 474 */
(function encode2(str, defaultEncoder, charset, kind, format) {
	if (str.length === 0 && (typeof str === "string" || isArray(str))) {
		return str;
	}
	var string = str;
	if (typeof str === "symbol") {
		string = Symbol.prototype.toString.call(str);
	} else if (typeof str !== "string") {
		string = String(toCoercible(str));
	}
	if (charset === "iso-8859-1") {
		return escape(string)
			.replace(
				/%u(D[89AB][0-9A-F]{2})%u(D[C-F][0-9A-F]{2})|%u([0-9A-F]{4})/gi,
				function ($0, high, low, unit) {
					var codePoint;
					if (high) {
						codePoint = 65536 + ((parseInt(high, 16) - 55296) << 10) + (parseInt(low, 16) - 56320);
					} else {
						codePoint = parseInt(unit, 16);
						if (codePoint >= 55296 && codePoint <= 57343) {
							codePoint = 65533;
						}
					}
					return "%26%23" + codePoint + "%3B";
				},
			)
			.replace(/\+/g, "%2B");
	}
	var start = 0;
	if (string.length > 16) {
		start = string.search(reservedChar);
		if (start === -1) {
			start = string.length;
		}
	} else {
		while (start < string.length && isUnreserved(string.charCodeAt(start))) {
			start += 1;
		}
	}
	if (start === string.length) {
		return string;
	}
	var out = string.slice(0, start);
	for (var j = start; j < string.length; j += limit) {
		var segment = string.slice(j, j + limit);
		if (j + limit < string.length) {
			var last = segment.charCodeAt(segment.length - 1);
			if (last >= 55296 && last <= 56319) {
				segment = segment.slice(0, -1);
				j -= 1;
			}
		}
		var arr = string.length >= limit ? [] : null;
		for (var i = 0; i < segment.length; ++i) {
			var c = segment.charCodeAt(i);
			var piece;
			if (
				c === 45 ||
				c === 46 ||
				c === 95 ||
				(c === 126 && format !== formats.WHATWG) ||
				(c >= 48 && c <= 57) ||
				(c >= 65 && c <= 90) ||
				(c >= 97 && c <= 122) ||
				(format === formats.RFC1738 && (c === 40 || c === 41)) ||
				(format === formats.WHATWG && c === 42)
			) {
				piece = segment.charAt(i);
			} else if (c < 128) {
				piece = hexTable[c];
			} else if (c < 2048) {
				piece = hexTable[192 | (c >> 6)] + hexTable[128 | (c & 63)];
			} else if (c < 55296 || c >= 57344) {
				piece =
					hexTable[224 | (c >> 12)] + hexTable[128 | ((c >> 6) & 63)] + hexTable[128 | (c & 63)];
			} else {
				var next = segment.charCodeAt(i + 1);
				if (c <= 56319 && next >= 56320 && next <= 57343) {
					i += 1;
					c = 65536 + (((c & 1023) << 10) | (next & 1023));
					piece =
						hexTable[240 | (c >> 18)] +
						hexTable[128 | ((c >> 12) & 63)] +
						hexTable[128 | ((c >> 6) & 63)] +
						hexTable[128 | (c & 63)];
				} else {
					piece = "%EF%BF%BD";
				}
			}
			if (arr) {
				arr[arr.length] = piece;
			} else {
				out += piece;
			}
		}
		if (arr) {
			out += arr.join("");
		}
	}
	return out;
});
/** @line 474 */
(function (e, r, n, a, o) {
	if (e.length === 0 && (typeof e == "string" || _(e))) return e;
	var i = e;
	if (
		(typeof e == "symbol"
			? (i = Symbol.prototype.toString.call(e))
			: typeof e != "string" && (i = String(ba(e))),
		n === "iso-8859-1")
	)
		return escape(i)
			.replace(
				/%u(D[89AB][0-9A-F]{2})%u(D[C-F][0-9A-F]{2})|%u([0-9A-F]{4})/gi,
				function (A, m, S, E) {
					var v;
					return (
						m
							? (v = 65536 + ((parseInt(m, 16) - 55296) << 10) + (parseInt(S, 16) - 56320))
							: ((v = parseInt(E, 16)), v >= 55296 && v <= 57343 && (v = 65533)),
						"%26%23" + v + "%3B"
					);
				},
			)
			.replace(/\+/g, "%2B");
	var l = 0;
	if (i.length > 16) ((l = i.search(ml)), l === -1 && (l = i.length));
	else for (; l < i.length && wl(i.charCodeAt(l));) l += 1;
	if (l === i.length) return i;
	for (var f = i.slice(0, l), u = l; u < i.length; u += cr) {
		var c = i.slice(u, u + cr);
		if (u + cr < i.length) {
			var h = c.charCodeAt(c.length - 1);
			h >= 55296 && h <= 56319 && ((c = c.slice(0, -1)), (u -= 1));
		}
		for (var y = i.length >= cr ? [] : null, d = 0; d < c.length; ++d) {
			var p = c.charCodeAt(d),
				s;
			if (
				p === 45 ||
				p === 46 ||
				p === 95 ||
				(p === 126 && o !== kr.WHATWG) ||
				(p >= 48 && p <= 57) ||
				(p >= 65 && p <= 90) ||
				(p >= 97 && p <= 122) ||
				(o === kr.RFC1738 && (p === 40 || p === 41)) ||
				(o === kr.WHATWG && p === 42)
			)
				s = c.charAt(d);
			else if (p < 128) s = K[p];
			else if (p < 2048) s = K[192 | (p >> 6)] + K[128 | (p & 63)];
			else if (p < 55296 || p >= 57344)
				s = K[224 | (p >> 12)] + K[128 | ((p >> 6) & 63)] + K[128 | (p & 63)];
			else {
				var w = c.charCodeAt(d + 1);
				p <= 56319 && w >= 56320 && w <= 57343
					? ((d += 1),
						(p = 65536 + (((p & 1023) << 10) | (w & 1023))),
						(s =
							K[240 | (p >> 18)] +
							K[128 | ((p >> 12) & 63)] +
							K[128 | ((p >> 6) & 63)] +
							K[128 | (p & 63)]))
					: (s = "%EF%BF%BD");
			}
			y ? (y[y.length] = s) : (f += s);
		}
		y && (f += y.join(""));
	}
	return f;
});
/** @line 474 */
(function (e, t, o, n, i) {
	if (0 === e.length && ("string" == typeof e || a(e))) return e;
	var l = e;
	if (
		("symbol" == typeof e
			? (l = Symbol.prototype.toString.call(e))
			: "string" != typeof e && (l = String(N(e))),
		"iso-8859-1" === o)
	)
		return escape(l)
			.replace(
				/%u(D[89AB][0-9A-F]{2})%u(D[C-F][0-9A-F]{2})|%u([0-9A-F]{4})/gi,
				function (e, t, r, o) {
					var n;
					return (
						t
							? (n = 65536 + ((parseInt(t, 16) - 55296) << 10) + (parseInt(r, 16) - 56320))
							: (n = parseInt(o, 16)) >= 55296 && n <= 57343 && (n = 65533),
						"%26%23" + n + "%3B"
					);
				},
			)
			.replace(/\+/g, "%2B");
	var c = 0;
	if (l.length > 16) -1 === (c = l.search(C)) && (c = l.length);
	else
		for (
			;
			c < l.length &&
			(((g = l.charCodeAt(c)) >= 97 && g <= 122) ||
				(g >= 65 && g <= 90) ||
				(g >= 48 && g <= 57) ||
				45 === g ||
				46 === g ||
				95 === g);
		)
			c += 1;
	if (c === l.length) return l;
	for (var p = l.slice(0, c), u = c; u < l.length; u += 1024) {
		var s = l.slice(u, u + 1024);
		if (u + 1024 < l.length) {
			var f = s.charCodeAt(s.length - 1);
			f >= 55296 && f <= 56319 && ((s = s.slice(0, -1)), (u -= 1));
		}
		for (var y = l.length >= 1024 ? [] : null, d = 0; d < s.length; ++d) {
			var g,
				h,
				m = s.charCodeAt(d);
			if (
				45 === m ||
				46 === m ||
				95 === m ||
				(126 === m && i !== r.WHATWG) ||
				(m >= 48 && m <= 57) ||
				(m >= 65 && m <= 90) ||
				(m >= 97 && m <= 122) ||
				(i === r.RFC1738 && (40 === m || 41 === m)) ||
				(i === r.WHATWG && 42 === m)
			)
				h = s.charAt(d);
			else if (m < 128) h = j[m];
			else if (m < 2048) h = j[192 | (m >> 6)] + j[128 | (63 & m)];
			else if (m < 55296 || m >= 57344)
				h = j[224 | (m >> 12)] + j[128 | ((m >> 6) & 63)] + j[128 | (63 & m)];
			else {
				var b = s.charCodeAt(d + 1);
				m <= 56319 && b >= 56320 && b <= 57343
					? ((d += 1),
						(h =
							j[240 | ((m = 65536 + (((1023 & m) << 10) | (1023 & b))) >> 18)] +
							j[128 | ((m >> 12) & 63)] +
							j[128 | ((m >> 6) & 63)] +
							j[128 | (63 & m)]))
					: (h = "%EF%BF%BD");
			}
			y ? (y[y.length] = h) : (p += h);
		}
		y && (p += y.join(""));
	}
	return p;
});
/** @line 493 */
(function ($0, high, low, unit) {
	var codePoint;
	if (high) {
		codePoint = 65536 + ((parseInt(high, 16) - 55296) << 10) + (parseInt(low, 16) - 56320);
	} else {
		codePoint = parseInt(unit, 16);
		if (codePoint >= 55296 && codePoint <= 57343) {
			codePoint = 65533;
		}
	}
	return "%26%23" + codePoint + "%3B";
});
/** @line 493 */
(function (A, m, S, E) {
	var v;
	return (
		m
			? (v = 65536 + ((parseInt(m, 16) - 55296) << 10) + (parseInt(S, 16) - 56320))
			: ((v = parseInt(E, 16)), v >= 55296 && v <= 57343 && (v = 65533)),
		"%26%23" + v + "%3B"
	);
});
/** @line 493 */
(function (e, t, r, o) {
	var n;
	return (
		t
			? (n = 65536 + ((parseInt(t, 16) - 55296) << 10) + (parseInt(r, 16) - 56320))
			: (n = parseInt(o, 16)) >= 55296 && n <= 57343 && (n = 65533),
		"%26%23" + n + "%3B"
	);
});
/** @line 592 */
(function compact2(value) {
	var queue = [{ obj: { o: value }, prop: "o" }];
	var refs = getSideChannel();
	for (var i = 0; i < queue.length; ++i) {
		var item = queue[i];
		var obj = item.obj[item.prop];
		var keys = Object.keys(obj);
		for (var j = 0; j < keys.length; ++j) {
			var key = keys[j];
			var val = obj[key];
			if (typeof val === "object" && val !== null && !refs.has(val)) {
				queue[queue.length] = { obj, prop: key };
				refs.set(val, true);
			}
		}
	}
	compactQueue(queue);
	return value;
});
/** @line 592 */
(function (e) {
	for (var r = [{ obj: { o: e }, prop: "o" }], n = _e(), a = 0; a < r.length; ++a)
		for (var o = r[a], i = o.obj[o.prop], l = Object.keys(i), f = 0; f < l.length; ++f) {
			var u = l[f],
				c = i[u];
			typeof c == "object" &&
				c !== null &&
				!n.has(c) &&
				((r[r.length] = { obj: i, prop: u }), n.set(c, !0));
		}
	return (ll(r), e);
});
/** @line 592 */
(function (e) {
	for (var t = [{ obj: { o: e }, prop: "o" }], r = o(), n = 0; n < t.length; ++n)
		for (var i = t[n], a = i.obj[i.prop], l = Object.keys(a), c = 0; c < l.length; ++c) {
			var p = l[c],
				u = a[p];
			"object" != typeof u ||
				null === u ||
				r.has(u) ||
				((t[t.length] = { obj: a, prop: p }), r.set(u, !0));
		}
	return (A(t), e);
});
/** @line 620 */
(function isBuffer2(obj) {
	if (!obj || typeof obj !== "object") {
		return false;
	}
	return !!(
		obj.constructor &&
		typeof obj.constructor.isBuffer === "function" &&
		obj.constructor.isBuffer(obj)
	);
});
/** @line 620 */
(function (e) {
	return !e || typeof e != "object"
		? !1
		: !!(e.constructor && typeof e.constructor.isBuffer == "function" && e.constructor.isBuffer(e));
});
/** @line 620 */
(function (e) {
	return (
		!!e &&
		"object" == typeof e &&
		!!(e.constructor && "function" == typeof e.constructor.isBuffer && e.constructor.isBuffer(e))
	);
});
/** @line 633 */
(function appendOverflow2(target, offset, source) {
	var keys = Object.keys(source);
	for (var i = 0; i < keys.length; ++i) {
		target[offset + parseInt(keys[i], 10)] = source[keys[i]];
	}
	return markOverflow(target, offset + getMaxIndex(source));
});
/** @line 633 */
(function (e, r, n) {
	for (var a = Object.keys(n), o = 0; o < a.length; ++o) e[r + parseInt(a[o], 10)] = n[a[o]];
	return Q(e, r + J(n));
});
/** @line 641 */
(function combine2(a, b, arrayLimit, plainObjects, throwOnLimitExceeded) {
	if (isOverflow(a)) {
		if (throwOnLimitExceeded) {
			throw new RangeError(
				"Array limit exceeded. Only " +
					arrayLimit +
					" element" +
					(arrayLimit === 1 ? "" : "s") +
					" allowed in an array.",
			);
		}
		if (isOverflow(b)) {
			return appendOverflow(a, getMaxIndex(a) + 1, b);
		}
		var bValues = isArray(b) ? b : [b];
		var newIndex = getMaxIndex(a);
		for (var i = 0; i < bValues.length; ++i) {
			newIndex += 1;
			a[newIndex] = bValues[i];
		}
		setMaxIndex(a, newIndex);
		return a;
	}
	if (isOverflow(b)) {
		var head = [].concat(a);
		return appendOverflow(arrayToObject(head, { plainObjects }), head.length, b);
	}
	var result = isPrimitive(a) && isPrimitive(b) ? [a, b] : [].concat(a, b);
	if (result.length > arrayLimit) {
		if (throwOnLimitExceeded) {
			throw new RangeError(
				"Array limit exceeded. Only " +
					arrayLimit +
					" element" +
					(arrayLimit === 1 ? "" : "s") +
					" allowed in an array.",
			);
		}
		return markOverflow(arrayToObject(result, { plainObjects }), result.length - 1);
	}
	return result;
});
/** @line 641 */
(function (e, r, n, a, o) {
	if (B(e)) {
		if (o)
			throw new RangeError(
				"Array limit exceeded. Only " +
					n +
					" element" +
					(n === 1 ? "" : "s") +
					" allowed in an array.",
			);
		if (B(r)) return ha(e, J(e) + 1, r);
		for (var i = _(r) ? r : [r], l = J(e), f = 0; f < i.length; ++f) ((l += 1), (e[l] = i[f]));
		return (qe(e, l), e);
	}
	if (B(r)) {
		var u = [].concat(e);
		return ha(V(u, { plainObjects: a }), u.length, r);
	}
	var c = Yr(e) && Yr(r) ? [e, r] : [].concat(e, r);
	if (c.length > n) {
		if (o)
			throw new RangeError(
				"Array limit exceeded. Only " +
					n +
					" element" +
					(n === 1 ? "" : "s") +
					" allowed in an array.",
			);
		return Q(V(c, { plainObjects: a }), c.length - 1);
	}
	return c;
});
/** @line 641 */
(function (e, t, r, o, n) {
	if (u(e)) {
		if (n)
			throw RangeError(
				"Array limit exceeded. Only " +
					r +
					" element" +
					(1 === r ? "" : "s") +
					" allowed in an array.",
			);
		if (u(t)) return U(e, s(e) + 1, t);
		for (var i = a(t) ? t : [t], l = s(e), c = 0; c < i.length; ++c) e[(l += 1)] = i[c];
		return (f(e, l), e);
	}
	if (u(t)) {
		var y = [].concat(e);
		return U(O(y, { plainObjects: o }), y.length, t);
	}
	var d = T(e) && T(t) ? [e, t] : [].concat(e, t);
	if (d.length > r) {
		if (n)
			throw RangeError(
				"Array limit exceeded. Only " +
					r +
					" element" +
					(1 === r ? "" : "s") +
					" allowed in an array.",
			);
		return p(O(d, { plainObjects: o }), d.length - 1);
	}
	return d;
});
/** @line 679 */
(function maybeMap2(val, fn) {
	if (isArray(val)) {
		var mapped = [];
		for (var i = 0; i < val.length; i += 1) {
			mapped[mapped.length] = fn(val[i]);
		}
		return mapped;
	}
	return fn(val);
});
/** @line 679 */
(function (e, r) {
	if (_(e)) {
		for (var n = [], a = 0; a < e.length; a += 1) n[n.length] = r(e[a]);
		return n;
	}
	return r(e);
});
