// Reference data only. Adapted from readable and minified builds, with isolated function wrappers and formatting.
// See REFERENCES-LICENSE.txt for upstream notices.
/**
 * @package htm
 * @version 3.1.1
 * @source https://unpkg.com/htm@3.1.1/dist/htm.module.js
 * @license Apache-2.0
 */
/** @line 1 */
(function M(t) {
	var g = b.get(this);
	return (
		g || ((g = new Map()), b.set(this, g)),
		(g = d(
			this,
			g.get(t) ||
				(g.set(
					t,
					(g = (function (l) {
						for (
							var n,
								v,
								u = 1,
								o = "",
								f = "",
								i = [0],
								c = function (s) {
									(u === 1 && (s || (o = o.replace(/^\s*\n\s*|\s*\n\s*$/g, "")))
										? i.push(0, s, o)
										: u === 3 && (s || o)
											? (i.push(3, s, o), (u = 2))
											: u === 2 && o === "..." && s
												? i.push(4, s, 0)
												: u === 2 && o && !s
													? i.push(5, 0, !0, o)
													: u >= 5 &&
														((o || (!s && u === 5)) && (i.push(u, 0, o, v), (u = 6)),
														s && (i.push(u, s, 0, v), (u = 6))),
										(o = ""));
								},
								p = 0;
							p < l.length;
							p++
						) {
							p && (u === 1 && c(), c(p));
							for (var m = 0; m < l[p].length; m++)
								((n = l[p][m]),
									u === 1
										? n === "<"
											? (c(), (i = [i]), (u = 3))
											: (o += n)
										: u === 4
											? o === "--" && n === ">"
												? ((u = 1), (o = ""))
												: (o = n + o[0])
											: f
												? n === f
													? (f = "")
													: (o += n)
												: n === '"' || n === "'"
													? (f = n)
													: n === ">"
														? (c(), (u = 1))
														: u &&
															(n === "="
																? ((u = 5), (v = o), (o = ""))
																: n === "/" && (u < 5 || l[p][m + 1] === ">")
																	? (c(),
																		u === 3 && (i = i[0]),
																		(u = i),
																		(i = i[0]).push(2, 0, u),
																		(u = 0))
																	: n === " " ||
																		  n === "	" ||
																		  n ===
																				`
` ||
																		  n === "\r"
																		? (c(), (u = 2))
																		: (o += n)),
									u === 3 && o === "!--" && ((u = 4), (i = i[0])));
						}
						return (c(), i);
					})(t)),
				),
				g),
			arguments,
			[],
		)).length > 1
			? g
			: g[0]
	);
});
/** @line 1 */
(function a(e) {
	var n = u.get(this);
	return (
		n || ((n = new Map()), u.set(this, n)),
		(n = s(
			this,
			n.get(e) ||
				(n.set(
					e,
					(n = (function (e) {
						for (
							var n,
								r,
								t = 1,
								s = "",
								u = "",
								a = [0],
								h = function (e) {
									(1 === t && (e || (s = s.replace(/^\s*\n\s*|\s*\n\s*$/g, "")))
										? a.push(0, e, s)
										: 3 === t && (e || s)
											? (a.push(3, e, s), (t = 2))
											: 2 === t && "..." === s && e
												? a.push(4, e, 0)
												: 2 === t && s && !e
													? a.push(5, 0, !0, s)
													: t >= 5 &&
														((s || (!e && 5 === t)) && (a.push(t, 0, s, r), (t = 6)),
														e && (a.push(t, e, 0, r), (t = 6))),
										(s = ""));
								},
								p = 0;
							p < e.length;
							p++
						) {
							p && (1 === t && h(), h(p));
							for (var l = 0; l < e[p].length; l++)
								((n = e[p][l]),
									1 === t
										? "<" === n
											? (h(), (a = [a]), (t = 3))
											: (s += n)
										: 4 === t
											? "--" === s && ">" === n
												? ((t = 1), (s = ""))
												: (s = n + s[0])
											: u
												? n === u
													? (u = "")
													: (s += n)
												: '"' === n || "'" === n
													? (u = n)
													: ">" === n
														? (h(), (t = 1))
														: t &&
															("=" === n
																? ((t = 5), (r = s), (s = ""))
																: "/" === n && (t < 5 || ">" === e[p][l + 1])
																	? (h(),
																		3 === t && (a = a[0]),
																		(t = a),
																		(a = a[0]).push(2, 0, t),
																		(t = 0))
																	: " " === n || "	" === n || "\n" === n || "\r" === n
																		? (h(), (t = 2))
																		: (s += n)),
									3 === t && "!--" === s && ((t = 4), (a = a[0])));
						}
						return (h(), a);
					})(e)),
				),
				n),
			arguments,
			[],
		)).length > 1
			? n
			: n[0]
	);
});
/** @line 1 */
(function (e) {
	for (
		var n,
			r,
			t = 1,
			s = "",
			u = "",
			a = [0],
			h = function (e) {
				(1 === t && (e || (s = s.replace(/^\s*\n\s*|\s*\n\s*$/g, "")))
					? a.push(0, e, s)
					: 3 === t && (e || s)
						? (a.push(3, e, s), (t = 2))
						: 2 === t && "..." === s && e
							? a.push(4, e, 0)
							: 2 === t && s && !e
								? a.push(5, 0, !0, s)
								: t >= 5 &&
									((s || (!e && 5 === t)) && (a.push(t, 0, s, r), (t = 6)),
									e && (a.push(t, e, 0, r), (t = 6))),
					(s = ""));
			},
			p = 0;
		p < e.length;
		p++
	) {
		p && (1 === t && h(), h(p));
		for (var l = 0; l < e[p].length; l++)
			((n = e[p][l]),
				1 === t
					? "<" === n
						? (h(), (a = [a]), (t = 3))
						: (s += n)
					: 4 === t
						? "--" === s && ">" === n
							? ((t = 1), (s = ""))
							: (s = n + s[0])
						: u
							? n === u
								? (u = "")
								: (s += n)
							: '"' === n || "'" === n
								? (u = n)
								: ">" === n
									? (h(), (t = 1))
									: t &&
										("=" === n
											? ((t = 5), (r = s), (s = ""))
											: "/" === n && (t < 5 || ">" === e[p][l + 1])
												? (h(), 3 === t && (a = a[0]), (t = a), (a = a[0]).push(2, 0, t), (t = 0))
												: " " === n || "	" === n || "\n" === n || "\r" === n
													? (h(), (t = 2))
													: (s += n)),
				3 === t && "!--" === s && ((t = 4), (a = a[0])));
	}
	return (h(), a);
});
/** @line 1 */
(function (n2) {
	for (
		var t2,
			s2,
			r2 = 1,
			e = "",
			u = "",
			h = [0],
			p = function (n3) {
				(1 === r2 && (n3 || (e = e.replace(/^\s*\n\s*|\s*\n\s*$/g, "")))
					? h.push(0, n3, e)
					: 3 === r2 && (n3 || e)
						? (h.push(3, n3, e), (r2 = 2))
						: 2 === r2 && "..." === e && n3
							? h.push(4, n3, 0)
							: 2 === r2 && e && !n3
								? h.push(5, 0, true, e)
								: r2 >= 5 &&
									((e || (!n3 && 5 === r2)) && (h.push(r2, 0, e, s2), (r2 = 6)),
									n3 && (h.push(r2, n3, 0, s2), (r2 = 6))),
					(e = ""));
			},
			a = 0;
		a < n2.length;
		a++
	) {
		a && (1 === r2 && p(), p(a));
		for (var l = 0; l < n2[a].length; l++)
			((t2 = n2[a][l]),
				1 === r2
					? "<" === t2
						? (p(), (h = [h]), (r2 = 3))
						: (e += t2)
					: 4 === r2
						? "--" === e && ">" === t2
							? ((r2 = 1), (e = ""))
							: (e = t2 + e[0])
						: u
							? t2 === u
								? (u = "")
								: (e += t2)
							: '"' === t2 || "'" === t2
								? (u = t2)
								: ">" === t2
									? (p(), (r2 = 1))
									: r2 &&
										("=" === t2
											? ((r2 = 5), (s2 = e), (e = ""))
											: "/" === t2 && (r2 < 5 || ">" === n2[a][l + 1])
												? (p(),
													3 === r2 && (h = h[0]),
													(r2 = h),
													(h = h[0]).push(2, 0, r2),
													(r2 = 0))
												: " " === t2 || "	" === t2 || "\n" === t2 || "\r" === t2
													? (p(), (r2 = 2))
													: (e += t2)),
				3 === r2 && "!--" === e && ((r2 = 4), (h = h[0])));
	}
	return (p(), h);
});
/** @line 1 */
(function (l) {
	for (
		var n,
			v,
			u = 1,
			o = "",
			f = "",
			i = [0],
			c = function (s) {
				(u === 1 && (s || (o = o.replace(/^\s*\n\s*|\s*\n\s*$/g, "")))
					? i.push(0, s, o)
					: u === 3 && (s || o)
						? (i.push(3, s, o), (u = 2))
						: u === 2 && o === "..." && s
							? i.push(4, s, 0)
							: u === 2 && o && !s
								? i.push(5, 0, !0, o)
								: u >= 5 &&
									((o || (!s && u === 5)) && (i.push(u, 0, o, v), (u = 6)),
									s && (i.push(u, s, 0, v), (u = 6))),
					(o = ""));
			},
			p = 0;
		p < l.length;
		p++
	) {
		p && (u === 1 && c(), c(p));
		for (var m = 0; m < l[p].length; m++)
			((n = l[p][m]),
				u === 1
					? n === "<"
						? (c(), (i = [i]), (u = 3))
						: (o += n)
					: u === 4
						? o === "--" && n === ">"
							? ((u = 1), (o = ""))
							: (o = n + o[0])
						: f
							? n === f
								? (f = "")
								: (o += n)
							: n === '"' || n === "'"
								? (f = n)
								: n === ">"
									? (c(), (u = 1))
									: u &&
										(n === "="
											? ((u = 5), (v = o), (o = ""))
											: n === "/" && (u < 5 || l[p][m + 1] === ">")
												? (c(), u === 3 && (i = i[0]), (u = i), (i = i[0]).push(2, 0, u), (u = 0))
												: n === " " ||
													  n === "	" ||
													  n ===
															`
` ||
													  n === "\r"
													? (c(), (u = 2))
													: (o += n)),
				u === 3 && o === "!--" && ((u = 4), (i = i[0])));
	}
	return (c(), i);
});
/** @line 1 */
(function (n3) {
	(1 === r2 && (n3 || (e = e.replace(/^\s*\n\s*|\s*\n\s*$/g, "")))
		? h.push(0, n3, e)
		: 3 === r2 && (n3 || e)
			? (h.push(3, n3, e), (r2 = 2))
			: 2 === r2 && "..." === e && n3
				? h.push(4, n3, 0)
				: 2 === r2 && e && !n3
					? h.push(5, 0, true, e)
					: r2 >= 5 &&
						((e || (!n3 && 5 === r2)) && (h.push(r2, 0, e, s2), (r2 = 6)),
						n3 && (h.push(r2, n3, 0, s2), (r2 = 6))),
		(e = ""));
});
/** @line 1 */
(function (s) {
	(u === 1 && (s || (o = o.replace(/^\s*\n\s*|\s*\n\s*$/g, "")))
		? i.push(0, s, o)
		: u === 3 && (s || o)
			? (i.push(3, s, o), (u = 2))
			: u === 2 && o === "..." && s
				? i.push(4, s, 0)
				: u === 2 && o && !s
					? i.push(5, 0, !0, o)
					: u >= 5 &&
						((o || (!s && u === 5)) && (i.push(u, 0, o, v), (u = 6)),
						s && (i.push(u, s, 0, v), (u = 6))),
		(o = ""));
});
/** @line 1 */
(function (e) {
	(1 === t && (e || (s = s.replace(/^\s*\n\s*|\s*\n\s*$/g, "")))
		? a.push(0, e, s)
		: 3 === t && (e || s)
			? (a.push(3, e, s), (t = 2))
			: 2 === t && "..." === s && e
				? a.push(4, e, 0)
				: 2 === t && s && !e
					? a.push(5, 0, !0, s)
					: t >= 5 &&
						((s || (!e && 5 === t)) && (a.push(t, 0, s, r), (t = 6)),
						e && (a.push(t, e, 0, r), (t = 6))),
		(s = ""));
});
/** @line 1 */
(function (t2, s, r, e) {
	var u;
	s[0] = 0;
	for (var h = 1; h < s.length; h++) {
		var p = s[h++],
			a = s[h] ? ((s[0] |= p ? 1 : 2), r[s[h++]]) : s[++h];
		3 === p
			? (e[0] = a)
			: 4 === p
				? (e[1] = Object.assign(e[1] || {}, a))
				: 5 === p
					? ((e[1] = e[1] || {})[s[++h]] = a)
					: 6 === p
						? (e[1][s[++h]] += a + "")
						: p
							? ((u = t2.apply(a, n(t2, a, r, ["", null]))),
								e.push(u),
								a[0] ? (s[0] |= 2) : ((s[h - 2] = 0), (s[h] = u)))
							: e.push(a);
	}
	return e;
});
/** @line 1 */
(function (t, g, l, n) {
	var v;
	g[0] = 0;
	for (var u = 1; u < g.length; u++) {
		var o = g[u++],
			f = g[u] ? ((g[0] |= o ? 1 : 2), l[g[u++]]) : g[++u];
		o === 3
			? (n[0] = f)
			: o === 4
				? (n[1] = Object.assign(n[1] || {}, f))
				: o === 5
					? ((n[1] = n[1] || {})[g[++u]] = f)
					: o === 6
						? (n[1][g[++u]] += f + "")
						: o
							? ((v = t.apply(f, d(t, f, l, ["", null]))),
								n.push(v),
								f[0] ? (g[0] |= 2) : ((g[u - 2] = 0), (g[u] = v)))
							: n.push(f);
	}
	return n;
});
