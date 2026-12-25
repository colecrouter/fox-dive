// Reference data only. Adapted from readable and minified builds, with isolated function wrappers and formatting.
// See REFERENCES-LICENSE.txt for upstream notices.
/**
 * @package marked
 * @version 18.4.2
 * @source https://unpkg.com/marked@18.4.2/lib/marked.esm.js
 * @license MIT
 */
/** @line 13 */
(function V(a3) {
	let e = [];
	return (t) => {
		let n = Math.max(0, Math.min(3, t - 1)),
			r = e[n];
		return (r || ((r = a3(n)), (e[n] = r)), r);
	};
});
/** @line 13 */
(t) => {
	let n = Math.max(0, Math.min(3, t - 1)),
		r = e[n];
	return (r || ((r = a3(n)), (e[n] = r)), r);
};
/** @line 13 */
(a3, e = O.listInterruptsParagraph) =>
	g(Je)
		.replace("listInterrupt", e)
		.replace(/bull/g, Ce)
		.replace(/blockCode/g, /(?: {4}| {0,3}\t)/)
		.replace(/fences/g, / {0,3}(?:`{3,}(?=[^`\n]*(?:\n|$))|~{3,})/)
		.replace(/blockquote/g, / {0,3}>/)
		.replace(/heading/g, a3)
		.replace(/hr/g, / {0,3}(?:(?:-[\t ]*){3,}|(?:_[ \t]*){3,}|(?:\*[ \t]*){3,})(?:\n+|$)/)
		.replace(/\|table/g, "")
		.replace(/html/g, de)
		.getRegex();
/** @line 13 */
(a3) =>
	g(/^(first)(?:next)*/)
		.replace(
			"first",
			g(Ke)
				.replace("blank", /[ \t]*(?:\n|$)| {4}/)
				.getRegex(),
		)
		.replace(
			"next",
			g(Ke)
				.replace("blank", /[ \t]*(?:\n|$)/)
				.getRegex(),
		)
		.replace(/paragraph/g, a3)
		.getRegex();
/** @line 13 */
(function g(a3, e = "") {
	let t = typeof a3 == "string" ? a3 : a3.source,
		n = {
			replace: (r, s) => {
				let i = typeof s == "string" ? s : s.source;
				return ((i = i.replace(O.caret, "$1")), (t = t.replace(r, i)), n);
			},
			getRegex: () => new RegExp(t, e),
		};
	return n;
});
/** @line 13 */
(function o(e, t = "") {
	let n = "string" == typeof e ? e : e.source,
		r = {
			replace: (e, t) => {
				let s = "string" == typeof t ? t : t.source;
				return ((s = s.replace(p.caret, "$1")), (n = n.replace(e, s)), r);
			},
			getRegex: () => new RegExp(n, t),
		};
	return r;
});
/** @line 13 */
(r, s) => {
	let i = typeof s == "string" ? s : s.source;
	return ((i = i.replace(O.caret, "$1")), (t = t.replace(r, i)), n);
};
/** @line 13 */
(e, t) => {
	let s = "string" == typeof t ? t : t.source;
	return ((s = s.replace(p.caret, "$1")), (n = n.replace(e, s)), r);
};
/** @line 13 */
(function ge() {
	return {
		async: !1,
		breaks: !1,
		extensions: null,
		gfm: !0,
		hooks: null,
		pedantic: !1,
		renderer: null,
		silent: !1,
		tokenizer: null,
		walkTokens: null,
	};
});
/** @line 13 */
(a3, e = he) =>
	g(Le)
		.replace("hr", ce)
		.replace("heading", e)
		.replace("|lheading", "")
		.replace("|table", "")
		.replace("blockquote", " {0,3}>")
		.replace("fences", " {0,3}(?:`{3,}(?=[^`\\n]*(?:\\n|$))|~~~)[^\\n]*(?:\\n|$)")
		.replace("list", a3)
		.replace("html", de)
		.getRegex();
/** @line 14 */
(function H(a3, e, t) {
	let n = a3.length;
	if (n === 0) return "";
	let r = 0;
	for (; r < n;) {
		let s = a3.charAt(n - r - 1);
		if (s === e && !t) r++;
		else if (s !== e && t) r++;
		else break;
	}
	return a3.slice(0, n - r);
});
/** @line 14 */
(function ej(e, t, n) {
	let r = e.length;
	if (0 === r) return "";
	let s = 0;
	for (; s < r;) {
		let l = e.charAt(r - s - 1);
		if (l !== t || n)
			if (l !== t && n) s++;
			else break;
		else s++;
	}
	return e.slice(0, r - s);
});
/** @line 14 */
(function S(a3, e) {
	if (e) {
		if (O.escapeTest.test(a3)) return a3.replace(O.escapeReplace, dt);
	} else if (O.escapeTestNoEncode.test(a3)) return a3.replace(O.escapeReplaceNoEncode, dt);
	return a3;
});
/** @line 14 */
(function be(a3) {
	let e = a3.length;
	for (; e > 0;) {
		let t = a3.charCodeAt(e - 1);
		if (t !== 32 && t !== 9 && t !== 10) break;
		e--;
	}
	return a3.slice(0, e);
});
/** @line 14 */
(function eW(e) {
	let t = e.length;
	for (; t > 0;) {
		let n = e.charCodeAt(t - 1);
		if (32 !== n && 9 !== n && 10 !== n) break;
		t--;
	}
	return e.slice(0, t);
});
/** @line 14 */
(function ft(a3) {
	return O.numericCharacterReference.test(a3)
		? a3.replace(O.numericCharacterReferenceOrAmpersand, (e, t, n) => {
				if (t === void 0 && n === void 0) return "&amp;";
				let r = t === void 0 ? Number.parseInt(n, 16) : Number.parseInt(t, 10);
				return r === 0 || r > 1114111 || (r >= 55296 && r <= 57343)
					? "\uFFFD"
					: r === 38
						? "&amp;"
						: String.fromCodePoint(r);
			})
		: a3;
});
/** @line 14 */
(e, t, n) => {
	if (t === void 0 && n === void 0) return "&amp;";
	let r = t === void 0 ? Number.parseInt(n, 16) : Number.parseInt(t, 10);
	return r === 0 || r > 1114111 || (r >= 55296 && r <= 57343)
		? "\uFFFD"
		: r === 38
			? "&amp;"
			: String.fromCodePoint(r);
};
/** @line 14 */
(e, t, n) => {
	if (void 0 === t && void 0 === n) return "&amp;";
	let r = void 0 === t ? Number.parseInt(n, 16) : Number.parseInt(t, 10);
	return 0 === r || r > 1114111 || (r >= 55296 && r <= 57343)
		? "�"
		: 38 === r
			? "&amp;"
			: String.fromCodePoint(r);
};
/** @line 14 */
(function je(a3) {
	let e = a3.split(`
`),
		t = e.length - 1;
	for (; t >= 0 && O.blankLine.test(e[t]);) t--;
	return e.length - t <= 2
		? a3
		: e.slice(0, t + 1).join(`
`);
});
/** @line 14 */
(function me(a3, e) {
	let n = a3
		.replace(O.findPipe, (r, s, i) => {
			let o = false,
				l = s;
			for (; --l >= 0 && i[l] === "\\";) o = !o;
			return o ? "|" : " |";
		})
		.split(O.splitPipe);
	if (
		(O.tableContent.test(n[0]) || n.shift(),
		n.length > 0 && !O.tableContent.test(n[n.length - 1]) && n.pop(),
		e)
	)
		if (n.length > e) n.splice(e);
		else for (; n.length < e;) n.push("");
	for (let r = 0; r < n.length; r++) {
		let s = n[r],
			i = s.search(O.tableContent);
		if (i === -1) {
			n[r] = "";
			continue;
		}
		let o = s.length;
		for (; !O.tableContent.test(s[o - 1]);) o--;
		n[r] = s.slice(i, o).replace(O.slashPipe, "|");
	}
	return n;
});
/** @line 14 */
(function we(n, e) {
	let t = n
		.replace(w.findPipe, (r, s, l) => {
			let i = !1,
				o = s;
			for (; --o >= 0 && l[o] === "\\";) i = !i;
			return i ? "|" : " |";
		})
		.split(w.splitPipe);
	if (
		(w.tableContent.test(t[0]) || t.shift(),
		t.length > 0 && !w.tableContent.test(t[t.length - 1]) && t.pop(),
		e)
	)
		if (t.length > e) t.splice(e);
		else for (; t.length < e;) t.push("");
	for (let r = 0; r < t.length; r++) {
		let s = t[r],
			l = s.search(w.tableContent);
		if (l === -1) {
			t[r] = "";
			continue;
		}
		let i = s.length;
		for (; !w.tableContent.test(s[i - 1]);) i--;
		t[r] = s.slice(l, i).replace(w.slashPipe, "|");
	}
	return t;
});
/** @line 14 */
(function eD(e, t) {
	let n = e
		.replace(p.findPipe, (e, t, n) => {
			let r = !1,
				s = t;
			for (; --s >= 0 && "\\" === n[s];) r = !r;
			return r ? "|" : " |";
		})
		.split(p.splitPipe);
	if (
		(p.tableContent.test(n[0]) || n.shift(),
		n.length > 0 && !p.tableContent.test(n[n.length - 1]) && n.pop(),
		t)
	)
		if (n.length > t) n.splice(t);
		else for (; n.length < t;) n.push("");
	for (let e = 0; e < n.length; e++) {
		let t = n[e],
			r = t.search(p.tableContent);
		if (-1 === r) {
			n[e] = "";
			continue;
		}
		let s = t.length;
		for (; !p.tableContent.test(t[s - 1]);) s--;
		n[e] = t.slice(r, s).replace(p.slashPipe, "|");
	}
	return n;
});
/** @line 14 */
(r, s, i) => {
	let o = false,
		l = s;
	for (; --l >= 0 && i[l] === "\\";) o = !o;
	return o ? "|" : " |";
};
/** @line 14 */
(r, s, l) => {
	let i = !1,
		o = s;
	for (; --o >= 0 && l[o] === "\\";) i = !i;
	return i ? "|" : " |";
};
/** @line 14 */
(e, t, n) => {
	let r = !1,
		s = t;
	for (; --s >= 0 && "\\" === n[s];) r = !r;
	return r ? "|" : " |";
};
/** @line 14 */
(function ut(a3) {
	return g(
		/^(?:emailHead[^a-zA-Z0-9](?=emailProtocol)|(`+|~+|[^`~])(?:(?=[`~])|(?= {2,}\n)|emailAhead[\s\S]*?(?:(?=[\\<!\[`*~_]|\b_|protocolStart(?:protocol):\/\/|wwwStart|$)|[^ ](?= {2,}\n)|[^a-zA-Z0-9](?=emailProtocol)emailTail)))/,
	)
		.replace("emailHead", a3 ? /[A-Za-z0-9.+-]+(?=@)|/ : "")
		.replace("emailAhead", a3 ? /(?=[a-zA-Z0-9.!#$%&'*+\/=?_`{\|}~-]+@)|/ : "")
		.replace(
			"emailTail",
			a3 ? /|[^a-zA-Z0-9.!#$%&'*+\/=?_`{\|}~-](?=[a-zA-Z0-9.!#$%&'*+\/=?_`{\|}~-]+@)/ : "",
		)
		.replace("protocolStart", _e ? "(?<![a-zA-Z])" : "")
		.replace("protocol", De)
		.replace(/emailProtocol/g, /(?:mailto|xmpp):/)
		.replace("wwwStart", _e ? "(?<![^\\s*_~(])www\\." : "www\\.")
		.getRegex();
});
/** @line 16 */
(function Ne(a3, e) {
	if (a3.indexOf(e[0]) === -1 && a3.indexOf(e[1]) === -1) return -1;
	let t = 0;
	for (let n = 0; n < a3.length; n++)
		if (a3[n] === "\\") n++;
		else if (a3[n] === e[0]) t++;
		else if (a3[n] === e[1] && (t--, t < 0)) return n;
	return t > 0 ? -2 : -1;
});
/** @line 16 */
(function eQ(e, t) {
	if (-1 === e.indexOf(t[0]) && -1 === e.indexOf(t[1])) return -1;
	let n = 0;
	for (let r = 0; r < e.length; r++)
		if ("\\" === e[r]) r++;
		else if (e[r] === t[0]) n++;
		else if (e[r] === t[1] && --n < 0) return r;
	return n > 0 ? -2 : -1;
});
/** @line 16 */
(function Ze(a3) {
	let e = { "*": -1, _: -1 },
		t = -1,
		n = a3.length;
	for (let r = 0; r < n; r++) {
		let s = a3[r];
		if (s !== "*" && s !== "_" && s !== "~") continue;
		let i =
				r === 0
					? `
`
					: a3[r - 1],
			o = r + 1;
		for (; o < n && a3[o] === s;) o++;
		(i !== " " &&
			i !== "	" &&
			i !==
				`
` &&
			i !== "\r" &&
			i !== "\f" &&
			(s === "~" ? (t = r) : (e[s] = r)),
			(r = o - 1));
	}
	return { maskedSrc: a3, lastPossibleEmStrongCloserIndex: e, lastPossibleDelCloserIndex: t };
});
/** @line 16 */
(function eF(e) {
	let t = { "*": -1, _: -1 },
		n = -1,
		r = e.length;
	for (let s = 0; s < r; s++) {
		let l = e[s];
		if ("*" !== l && "_" !== l && "~" !== l) continue;
		let i =
				0 === s
					? `
`
					: e[s - 1],
			a = s + 1;
		for (; a < r && e[a] === l;) a++;
		(" " !== i &&
			"	" !== i &&
			i !==
				`
` &&
			"\r" !== i &&
			"\f" !== i &&
			("~" === l ? (n = s) : (t[l] = s)),
			(s = a - 1));
	}
	return { maskedSrc: e, lastPossibleEmStrongCloserIndex: t, lastPossibleDelCloserIndex: n };
});
/** @line 16 */
(function ae(a3, e = false) {
	let t = e ? O.multipleSpaceGlobal : O.multipleSpaceTabGlobal;
	return a3.trim().replace(t, " ").toLowerCase().toUpperCase().toLowerCase();
});
/** @line 18 */
(function Oe(a3, e) {
	let t = oe.get(a3)?.at(-1);
	return t && t.maskedSrc === e ? t.lastPossibleDelCloserIndex : Ze(e).lastPossibleDelCloserIndex;
});
/** @line 18 */
(function Re(a3, e, t) {
	let n = oe.get(a3)?.at(-1);
	return n && n.maskedSrc === e
		? n.lastPossibleEmStrongCloserIndex[t]
		: Ze(e).lastPossibleEmStrongCloserIndex[t];
});
/** @line 18 */
(function Y(a3, e = 0) {
	let t = e,
		n = "";
	for (let r of a3)
		if (r === "	") {
			let s = 4 - (t % 4);
			((n += " ".repeat(s)), (t += s));
		} else ((n += r), t++);
	return n;
});
/** @line 18 */
(function eU(e, t = 0) {
	let n = t,
		r = "";
	for (let t of e)
		if ("	" === t) {
			let e = 4 - (n % 4);
			((r += " ".repeat(e)), (n += e));
		} else ((r += t), n++);
	return r;
});
/** @line 18 */
(function kt(a3, e) {
	let t = Ze(e),
		n = oe.get(a3);
	n ? n.push(t) : oe.set(a3, [t]);
});
/** @line 18 */
(function mt(a3) {
	let e,
		t = false;
	return a3.map((n) => {
		if (t) return n;
		let { depth: r, expanded: s, keptIndent: i, content: o } = Pn(n, e?.depth ?? 1 / 0);
		if ((e?.depth !== r && (e = void 0), e)) {
			let c = O.blockquoteFenceClose.exec(o)?.[1];
			return !c || c[0] !== e.marker[0] || c.length < e.marker.length ? i : ((e = void 0), s);
		}
		if (((t = O.blockquoteListItemStart.test(o)), t)) return n;
		let l = O.blockquoteFenceOpen.exec(o)?.[1];
		return (l && (e = { marker: l, depth: r }), s);
	}).join(`
`);
});
/** @line 18 */
(function _n(n) {
	let e,
		t = !1;
	return n.map((r) => {
		if (t) return r;
		let { depth: s, expanded: l, keptIndent: i, content: o } = Pn(r, e?.depth ?? 1 / 0);
		if ((e?.depth !== s && (e = void 0), e)) {
			let u = w.blockquoteFenceClose.exec(o)?.[1];
			return !u || u[0] !== e.marker[0] || u.length < e.marker.length ? i : ((e = void 0), l);
		}
		if (((t = w.blockquoteListItemStart.test(o)), t)) return r;
		let a = w.blockquoteFenceOpen.exec(o)?.[1];
		return (a && (e = { marker: a, depth: s }), l);
	}).join(`
`);
});
/** @line 18 */
(n) => {
	if (t) return n;
	let { depth: r, expanded: s, keptIndent: i, content: o } = Pn(n, e?.depth ?? 1 / 0);
	if ((e?.depth !== r && (e = void 0), e)) {
		let c = O.blockquoteFenceClose.exec(o)?.[1];
		return !c || c[0] !== e.marker[0] || c.length < e.marker.length ? i : ((e = void 0), s);
	}
	if (((t = O.blockquoteListItemStart.test(o)), t)) return n;
	let l = O.blockquoteFenceOpen.exec(o)?.[1];
	return (l && (e = { marker: l, depth: r }), s);
};
/** @line 18 */
(e) => {
	if (n) return e;
	let {
		depth: r,
		expanded: s,
		keptIndent: l,
		content: i,
	} = (function (e, t) {
		let n = 0,
			r = 0,
			s = 0,
			l = 0,
			i = "";
		for (; s < t;) {
			let t = n,
				a = r;
			for (; " " === e[t] || "	" === e[t];) ((a += eJ(e[t], a)), t++);
			if (">" !== e[t] || a - l > 3) break;
			((i += " ".repeat(a - r) + ">"),
				s++,
				(n = t + 1),
				(r = a + 1),
				(l = " " === e[n] || "	" === e[n] ? r + 1 : r));
		}
		if (0 === s) return { depth: s, expanded: e, keptIndent: e, content: e };
		let a = "",
			o = "";
		for (; (" " === e[n] || "	" === e[n]) && r < l + 4;) {
			let t = eJ(e[n], r);
			((a += " ".repeat(t)), (o += r < l && t > 1 ? " ".repeat(t) : e[n]), (r += t), n++);
		}
		let c = e.slice(n);
		return {
			depth: s,
			expanded: i + a + c,
			keptIndent: i + o + c,
			content: " ".repeat(Math.max(0, r - l)) + c,
		};
	})(e, t?.depth ?? 1 / 0);
	if ((t?.depth !== r && (t = void 0), t)) {
		let e = p.blockquoteFenceClose.exec(i)?.[1];
		return !e || e[0] !== t.marker[0] || e.length < t.marker.length ? l : ((t = void 0), s);
	}
	if ((n = p.blockquoteListItemStart.test(i))) return e;
	let a = p.blockquoteFenceOpen.exec(i)?.[1];
	return (a && (t = { marker: a, depth: r }), s);
};
/** @line 18 */
(function xt(a3) {
	let e = oe.get(a3);
	e && (e.pop(), e.length === 0 && oe.delete(a3));
});
/** @line 19 */
(function Pn(a3, e) {
	let t = 0,
		n = 0,
		r = 0,
		s = 0,
		i = "";
	for (; r < e;) {
		let p = t,
			u = n;
		for (; a3[p] === " " || a3[p] === "	";) ((u += gt(a3[p], u)), p++);
		if (a3[p] !== ">" || u - s > 3) break;
		((i += " ".repeat(u - n) + ">"),
			r++,
			(t = p + 1),
			(n = u + 1),
			(s = a3[t] === " " || a3[t] === "	" ? n + 1 : n));
	}
	if (r === 0) return { depth: r, expanded: a3, keptIndent: a3, content: a3 };
	let o = "",
		l = "";
	for (; (a3[t] === " " || a3[t] === "	") && n < s + 4;) {
		let p = gt(a3[t], n);
		((o += " ".repeat(p)), (l += n < s && p > 1 ? " ".repeat(p) : a3[t]), (n += p), t++);
	}
	let c = a3.slice(t);
	return {
		depth: r,
		expanded: i + o + c,
		keptIndent: i + l + c,
		content: " ".repeat(Math.max(0, n - s)) + c,
	};
});
/** @line 19 */
(function Sn(a3, e, t, n) {
	let r = t.other.indentCodeCompensation.exec(a3);
	if (r === null) return e;
	let s = r[1].length;
	return e
		.split(`
`)
		.map((i) => {
			let o = t.other.beginningSpace.exec(i);
			if (o === null) return i;
			let [l] = o,
				c = l.indexOf("	");
			if (c !== -1 && c < s) {
				if (n) return " ".repeat(4 - s) + i.slice(c + 1);
				if (a3[s] === "~") return i;
			}
			return i.slice(Math.min(l.length, s));
		}).join(`
`);
});
/** @line 19 */
(function bt(a3, e, t, n, r) {
	let s = e.href,
		i = e.title || null,
		o = yn(a3[1], r),
		l = a3[0].charAt(0) === "!",
		c = n.state.inLink,
		p = n.state.linkEmitted,
		u = n.state.inRawBlock;
	((n.state.inLink = true), (n.state.linkEmitted = false));
	let x = n.inlineTokens(a3[1]),
		b = n.state.linkEmitted;
	if (((n.state.linkEmitted = p), (n.state.inLink = c), !l)) {
		if (b) {
			n.state.inRawBlock = u;
			return;
		}
		n.state.linkEmitted = true;
	}
	return { type: l ? "image" : "link", raw: t, href: s, title: i, text: o, tokens: x };
});
/** @line 19 */
(function Ke(n, e, t, r, s) {
	let l = e.href,
		i = e.title || null,
		o = Cn(n[1], s),
		a = n[0].charAt(0) === "!",
		u = r.state.inLink,
		c = r.state.linkEmitted,
		h = r.state.inRawBlock;
	((r.state.inLink = !0), (r.state.linkEmitted = !1));
	let d = r.inlineTokens(n[1]),
		f = r.state.linkEmitted;
	if (((r.state.linkEmitted = c), (r.state.inLink = u), !a)) {
		if (f) {
			r.state.inRawBlock = h;
			return;
		}
		r.state.linkEmitted = !0;
	}
	return { type: a ? "image" : "link", raw: t, href: l, title: i, text: o, tokens: d };
});
/** @line 19 */
(function eK(e, t, n, r, s) {
	let l = t.href,
		i = t.title || null,
		a = (function (e, t) {
			let n = "";
			for (let r = 0; r < e.length; r++) {
				if ("`" === e[r]) {
					let s = t.inline.code.exec(e.slice(r));
					if (s) {
						((n += s[0]), (r += s[0].length - 1));
						continue;
					}
				}
				if ("\\" === e[r] && ("[" === e[r + 1] || "]" === e[r + 1])) {
					((n += e[r + 1]), r++);
					continue;
				}
				n += e[r];
			}
			return n;
		})(e[1], s),
		o = "!" === e[0].charAt(0),
		c = r.state.inLink,
		h = r.state.linkEmitted,
		p = r.state.inRawBlock;
	((r.state.inLink = !0), (r.state.linkEmitted = !1));
	let u = r.inlineTokens(e[1]),
		g = r.state.linkEmitted;
	if (((r.state.linkEmitted = h), (r.state.inLink = c), !o)) {
		if (g) {
			r.state.inRawBlock = p;
			return;
		}
		r.state.linkEmitted = !0;
	}
	return { type: o ? "image" : "link", raw: n, href: l, title: i, text: a, tokens: u };
});
/** @line 19 */
(function yn(a3, e) {
	let t = "";
	for (let n = 0; n < a3.length; n++) {
		if (a3[n] === "`") {
			let r = e.inline.code.exec(a3.slice(n));
			if (r) {
				((t += r[0]), (n += r[0].length - 1));
				continue;
			}
		}
		if (a3[n] === "\\" && (a3[n + 1] === "[" || a3[n + 1] === "]")) {
			((t += a3[n + 1]), n++);
			continue;
		}
		t += a3[n];
	}
	return t;
});
/** @line 20 */
(i) => {
	let o = t.other.beginningSpace.exec(i);
	if (o === null) return i;
	let [l] = o,
		c = l.indexOf("	");
	if (c !== -1 && c < s) {
		if (n) return " ".repeat(4 - s) + i.slice(c + 1);
		if (a3[s] === "~") return i;
	}
	return i.slice(Math.min(l.length, s));
};
/** @line 20 */
(t) => {
	let s = n.other.beginningSpace.exec(t);
	if (null === s) return t;
	let [i] = s,
		a = i.indexOf("	");
	if (-1 !== a && a < l) {
		if (r) return " ".repeat(4 - l) + t.slice(a + 1);
		if ("~" === e[l]) return t;
	}
	return t.slice(Math.min(i.length, l));
};
/** @line 21 */
(function Ot(a3, e, t, n) {
	if (!e.includes("<")) return false;
	for (let r = 0; r < e.length; r++) {
		if (e[r] === "\\") {
			r++;
			continue;
		}
		if (e[r] === "`") {
			let o = n.inline.code.exec(e.slice(r));
			if (o) {
				r += o[0].length - 1;
				continue;
			}
		}
		if (e[r] !== "<") continue;
		let s = a3.slice(t + r),
			i = n.inline.tag.exec(s) || n.inline.autolink.exec(s);
		if (i) {
			if (i[0].length > e.length - r) return true;
			r += i[0].length - 1;
		}
	}
	return false;
});
/** @line 21 */
(function Ve(n, e, t, r) {
	if (!e.includes("<")) return !1;
	for (let s = 0; s < e.length; s++) {
		if (e[s] === "\\") {
			s++;
			continue;
		}
		if (e[s] === "`") {
			let o = r.inline.code.exec(e.slice(s));
			if (o) {
				s += o[0].length - 1;
				continue;
			}
		}
		if (e[s] !== "<") continue;
		let l = n.slice(t + s),
			i = r.inline.tag.exec(l) || r.inline.autolink.exec(l);
		if (i) {
			if (i[0].length > e.length - s) return !0;
			s += i[0].length - 1;
		}
	}
	return !1;
});
/** @line 21 */
(function eY(e, t, n, r) {
	if (!t.includes("<")) return !1;
	for (let s = 0; s < t.length; s++) {
		if ("\\" === t[s]) {
			s++;
			continue;
		}
		if ("`" === t[s]) {
			let e = r.inline.code.exec(t.slice(s));
			if (e) {
				s += e[0].length - 1;
				continue;
			}
		}
		if ("<" !== t[s]) continue;
		let l = e.slice(n + s),
			i = r.inline.tag.exec(l) || r.inline.autolink.exec(l);
		if (i) {
			if (i[0].length > t.length - s) return !0;
			s += i[0].length - 1;
		}
	}
	return !1;
});
/** @line 21 */
(function Rt(a3, e, t) {
	let n = a3,
		r;
	for (; !e.test(n) && (r = t.other.nestedBlockMarker.exec(n));) n = n.slice(r[0].length);
	return n;
});
/** @line 21 */
(function _n(a3, e, t) {
	if (a3 === "?") return a3;
	if (a3) {
		let r = t.other.blockquoteFenceClose.exec(e);
		return r && r[1][0] === a3[0] && r[1].length >= a3.length ? "" : a3;
	}
	let n = 0;
	for (; n < 3 && e[n] === " ";) n++;
	return e[n] === "<" || t.other.blockquoteStart.test(e) || t.other.blockquoteListItemStart.test(e)
		? "?"
		: e[n] !== "`" && e[n] !== "~"
			? ""
			: (t.other.blockquoteFenceOpen.exec(e)?.[1] ?? "");
});
/** @line 21 */
({
	method(e) {
		if (!this.options.pedantic && this.lexer?.state.lastToken?.type === "def") return;
		let t = this.rules.block.code.exec(e);
		if (t) {
			let n = this.options.pedantic ? t[0] : je(t[0]),
				r = n.replace(this.rules.other.codeRemoveIndent, "");
			return { type: "code", raw: n, codeBlockStyle: "indented", text: r };
		}
	},
});
/** @line 21 */
({
	method(e) {
		let t = this.rules.block.fences.exec(e);
		if (t) {
			let n = t[0],
				r = Sn(n, t[3] || "", this.rules, this.lexer.state.top && !this.lexer.state.inBlockquote);
			t[3] !== void 0 &&
				(r === "" ||
					r.endsWith(`
`)) &&
				(r += `
`);
			let s = t[2];
			if (s) {
				let i = 0,
					o = s.length;
				for (; i < o && (s[i] === " " || s[i] === "	");) i++;
				for (; o > i && (s[o - 1] === " " || s[o - 1] === "	");) o--;
				s = s.slice(i, o).replace(this.rules.inline.anyPunctuation, "$1");
			}
			return { type: "code", raw: n, lang: s, text: r };
		}
	},
});
/** @line 21 */
({
	method(e) {
		let t = this.rules.block.newline.exec(e);
		if (t && t[0].length > 0) return { type: "space", raw: t[0] };
	},
});
/** @line 23 */
({
	method(e) {
		let t = this.rules.block.heading.exec(e);
		if (t) {
			let n = t[2].trim();
			if (this.rules.other.endingHash.test(n)) {
				let r = H(n, "#");
				(this.options.pedantic || !r || this.rules.other.endingSpaceTabChar.test(r)) &&
					(n = r.trim());
			}
			return {
				type: "heading",
				raw: H(
					t[0],
					`
`,
				),
				depth: t[1].length,
				text: n,
				tokens: this.lexer.inline(n),
			};
		}
	},
});
/** @line 24 */
({
	method(e) {
		let t = this.rules.block.hr.exec(e);
		if (t)
			return {
				type: "hr",
				raw: H(
					t[0],
					`
`,
				),
			};
	},
});
/** @line 25 */
({
	method(e) {
		let t = this.rules.block.blockquote.exec(e);
		if (t) {
			let n = H(
					t[0],
					`
`,
				).split(`
`),
				r = "",
				s = "",
				i = [];
			for (; n.length > 0;) {
				let o = false,
					l = [],
					c;
				for (c = 0; c < n.length; c++)
					if (this.rules.other.blockquoteStart.test(n[c])) (l.push(n[c]), (o = true));
					else if (!o) l.push(n[c]);
					else break;
				n = n.slice(c);
				let p = l.join(`
`),
					x = (
						this.lexer.state.top && !this.lexer.state.inBlockquote && p.includes("	") ? mt(l) : p
					)
						.replace(this.rules.other.blockquoteMarkerWhitespace, (m, w, T) =>
							T.startsWith(" ") ? w + " " + T.slice(1) : w + Y(T, w.length),
						)
						.replace(
							this.rules.other.blockquoteSetextReplace,
							`
    $1`,
						)
						.replace(this.rules.other.blockquoteSetextReplace2, "");
				((r = r
					? `${r}
${p}`
					: p),
					(s = s
						? `${s}
${x}`
						: x));
				let b = this.lexer.state.top,
					f = this.lexer.state.inBlockquote,
					k = this.lexer.state.lastToken;
				if (
					((this.lexer.state.top = true),
					(this.lexer.state.inBlockquote = true),
					this.lexer.blockTokens(x, i, true),
					(this.lexer.state.top = b),
					(this.lexer.state.inBlockquote = f),
					n.length === 0)
				)
					break;
				let h = i.length - 1;
				for (; !this.options.pedantic && h >= 0 && i[h].type === "space";) h--;
				let R = i[h],
					d = i
						.slice(h + 1)
						.map((m) => m.raw)
						.join("");
				if (
					R?.type === "code" ||
					R?.type === "heading" ||
					R?.type === "hr" ||
					R?.type === "html" ||
					R?.type === "table"
				)
					break;
				if (R?.type === "blockquote") {
					let m = R,
						w = n.join(`
`),
						T =
							m.raw +
							d +
							`
` +
							w.replace(this.rules.other.blockquoteSetextReplace2, "");
					((this.lexer.state.inBlockquote = true), (this.lexer.state.lastToken = i[h - 1]));
					let z = this.blockquote(T);
					((this.lexer.state.inBlockquote = f),
						(this.lexer.state.lastToken = k),
						i.splice(h, i.length - h, z));
					let M = T.slice(z.raw.length),
						A = M.startsWith(`
`)
							? M.slice(1)
							: M,
						$ = A
							? A.split(`
`).length
							: 0,
						q = $ ? n.slice(0, -$) : n;
					if (
						(q.length > 0 &&
							(r = `${r}
${q.join(`
`)}`),
						(s = s.substring(0, s.length - d.length - m.text.length) + z.text),
						(n = n.slice(q.length)),
						n.length > 0 && this.rules.other.blockquoteStart.test(n[0]))
					)
						continue;
					break;
				} else if (R?.type === "list") {
					let m = R,
						w = ($) =>
							($.includes("	")
								? $.replace(this.rules.other.blockquoteMarkerWhitespace, (le, G, C) =>
										C.startsWith(" ") ? G + " " + C.slice(1) : G + Y(C, G.length),
									)
								: $
							).replace(this.rules.other.blockquoteSetextReplace2, ""),
						T =
							m.raw +
							d +
							`
` +
							w(
								n.join(`
`),
							);
					((this.lexer.state.inBlockquote = true), (this.lexer.state.lastToken = i[h - 1]));
					let z = this.list(T);
					((this.lexer.state.top = b),
						(this.lexer.state.inBlockquote = f),
						(this.lexer.state.lastToken = k),
						i.splice(h, i.length - h, z));
					let M = m.raw.length + d.length,
						A =
							z.raw.length > M
								? T.slice(M + 1, z.raw.length).split(`
`).length
								: 0;
					if (A > 0) {
						let $ = n.slice(0, A).join(`
`);
						((r = `${r}
${$}`),
							(s = `${s}
${w($)}`));
					}
					if (((n = n.slice(A)), n.length > 0 && !this.rules.other.blockquoteStart.test(n[0])))
						break;
					continue;
				}
			}
			return { type: "blockquote", raw: r, tokens: i, text: s };
		}
	},
});
/** @line 25 */
({
	method(n) {
		let e = this.rules.block.blockquote.exec(n);
		if (e) {
			let t = Z(
					e[0],
					`
`,
				).split(`
`),
				r = "",
				s = "",
				l = [];
			for (; t.length > 0;) {
				let i = !1,
					o = [],
					a;
				for (a = 0; a < t.length; a++)
					if (this.rules.other.blockquoteStart.test(t[a])) (o.push(t[a]), (i = !0));
					else if (!i) o.push(t[a]);
					else break;
				t = t.slice(a);
				let u = o.join(`
`),
					c = (
						this.lexer.state.top && !this.lexer.state.inBlockquote && u.includes("	") ? _n(o) : u
					)
						.replace(this.rules.other.blockquoteMarkerWhitespace, (p, x, S) =>
							S.startsWith(" ") ? x + " " + S.slice(1) : x + V(S, x.length),
						)
						.replace(
							this.rules.other.blockquoteSetextReplace,
							`
    $1`,
						)
						.replace(this.rules.other.blockquoteSetextReplace2, "");
				((r = r
					? `${r}
${u}`
					: u),
					(s = s
						? `${s}
${c}`
						: c));
				let h = this.lexer.state.top,
					d = this.lexer.state.inBlockquote,
					f = this.lexer.state.lastToken;
				if (
					((this.lexer.state.top = !0),
					(this.lexer.state.inBlockquote = !0),
					this.lexer.blockTokens(c, l, !0),
					(this.lexer.state.top = h),
					(this.lexer.state.inBlockquote = d),
					t.length === 0)
				)
					break;
				let g = l.length - 1;
				for (; !this.options.pedantic && g >= 0 && l[g].type === "space";) g--;
				let m = l[g],
					b = l
						.slice(g + 1)
						.map((p) => p.raw)
						.join("");
				if (
					m?.type === "code" ||
					m?.type === "heading" ||
					m?.type === "hr" ||
					m?.type === "html" ||
					m?.type === "table"
				)
					break;
				if (m?.type === "blockquote") {
					let p = m,
						x = t.join(`
`),
						S =
							p.raw +
							b +
							`
` +
							x.replace(this.rules.other.blockquoteSetextReplace2, "");
					((this.lexer.state.inBlockquote = !0), (this.lexer.state.lastToken = l[g - 1]));
					let $ = this.blockquote(S);
					((this.lexer.state.inBlockquote = d),
						(this.lexer.state.lastToken = f),
						l.splice(g, l.length - g, $));
					let z = S.slice($.raw.length),
						_ = z.startsWith(`
`)
							? z.slice(1)
							: z,
						R = _
							? _.split(`
`).length
							: 0,
						B = R ? t.slice(0, -R) : t;
					if (
						(B.length > 0 &&
							(r = `${r}
${B.join(`
`)}`),
						(s = s.substring(0, s.length - b.length - p.text.length) + $.text),
						(t = t.slice(B.length)),
						t.length > 0 && this.rules.other.blockquoteStart.test(t[0]))
					)
						continue;
					break;
				} else if (m?.type === "list") {
					let p = m,
						x = (R) =>
							(R.includes("	")
								? R.replace(this.rules.other.blockquoteMarkerWhitespace, (B, L, M) =>
										M.startsWith(" ") ? L + " " + M.slice(1) : L + V(M, L.length),
									)
								: R
							).replace(this.rules.other.blockquoteSetextReplace2, ""),
						S =
							p.raw +
							b +
							`
` +
							x(
								t.join(`
`),
							);
					((this.lexer.state.inBlockquote = !0), (this.lexer.state.lastToken = l[g - 1]));
					let $ = this.list(S);
					((this.lexer.state.top = h),
						(this.lexer.state.inBlockquote = d),
						(this.lexer.state.lastToken = f),
						l.splice(g, l.length - g, $));
					let z = p.raw.length + b.length,
						_ =
							$.raw.length > z
								? S.slice(z + 1, $.raw.length).split(`
`).length
								: 0;
					if (_ > 0) {
						let R = t.slice(0, _).join(`
`);
						((r = `${r}
${R}`),
							(s = `${s}
${x(R)}`));
					}
					if (((t = t.slice(_)), t.length > 0 && !this.rules.other.blockquoteStart.test(t[0])))
						break;
					continue;
				}
			}
			return { type: "blockquote", raw: r, tokens: l, text: s };
		}
	},
});
/** @line 37 */
($) =>
	($.includes("	")
		? $.replace(this.rules.other.blockquoteMarkerWhitespace, (le, G, C) =>
				C.startsWith(" ") ? G + " " + C.slice(1) : G + Y(C, G.length),
			)
		: $
	).replace(this.rules.other.blockquoteSetextReplace2, "");
/** @line 43 */
({
	method(e) {
		let t = this.rules.block.list.exec(e);
		if (t) {
			if (
				!this.options.pedantic &&
				this.lexer.state.lastToken?.type === "text" &&
				!this.rules.other.listInterruptsParagraph.test(e)
			)
				return;
			let n = e,
				r = () => n.length - e.length,
				s = t[1].trim(),
				i = s.length > 1,
				o = {
					type: "list",
					raw: "",
					ordered: i,
					start: i ? +s.slice(0, -1) : "",
					loose: false,
					items: [],
				};
			((s = i ? `\\d{1,9}\\${s.slice(-1)}` : `\\${s}`),
				this.options.pedantic && (s = i ? s : "[*+-]"));
			let l = this.rules.other.listItemRegex(s),
				c = false;
			for (; e;) {
				let b = false,
					f = "";
				if (!(t = l.exec(e)) || this.rules.block.hr.test(e)) break;
				let k = r();
				e = e.substring(t[0].length);
				let h = t[2].split(
						`
`,
						1,
					)[0],
					R = t[1].length,
					d = this.options.pedantic
						? Y(h, R)
						: h.replace(this.rules.other.leadingSpaceTab, (M) => Y(M, R)),
					m = e.split(
						`
`,
						1,
					)[0],
					w = this.rules.other.blankLine.test(d),
					T = 0;
				if (
					(this.options.pedantic
						? ((T = 2), (f = d.replace(this.rules.other.leadingSpaceTab, "")))
						: w
							? (T = R + 1)
							: ((T = d.search(this.rules.other.nonSpaceChar)),
								(T = T > 4 ? 1 : T),
								(f = d.slice(T)),
								(d = f),
								(T += R)),
					w && this.rules.other.blankLine.test(m))
				) {
					do
						((e = e.substring(m.length + 1)),
							(m = e.split(
								`
`,
								1,
							)[0]));
					while (e && this.rules.other.blankLine.test(m));
					b = true;
				}
				if (!b) {
					let M = this.rules.other.nextBulletRegex(T),
						A = this.rules.other.hrRegex(T),
						$ = this.rules.other.fencesBeginRegex(T),
						q = this.options.pedantic
							? this.rules.other.pedanticHeadingBeginRegex(T)
							: this.rules.other.headingBeginRegex(T),
						le = this.rules.other.htmlBeginRegex(T),
						G = this.rules.other.blockquoteBeginRegex(T),
						C = false,
						D = this.options.pedantic ? -2 : -1,
						Q = 0,
						U = 0,
						K = "",
						Te = 0;
					for (; e;) {
						let Fe = e.split(
								`
`,
								1,
							)[0],
							N;
						if (
							((m = Fe),
							this.options.pedantic
								? ((m = m.replace(this.rules.other.listReplaceNesting, "  ")), (N = m))
								: (N = m.replace(this.rules.other.leadingSpaceTab, (Z) => Y(Z))),
							$.test(m) || q.test(m) || le.test(m) || G.test(m) || M.test(m) || A.test(m))
						)
							break;
						if (N.search(this.rules.other.nonSpaceChar) >= T || this.rules.other.blankLine.test(m))
							((f +=
								`
` + N.slice(T)),
								(C = false));
						else {
							if (w) break;
							if (!this.options.pedantic && !C && K !== "?") {
								for (let y of f.slice(Te).split(`
`))
									K = _n(K, y, this.rules);
								if (((Te = f.length + 1), K && K !== "?")) break;
							}
							if (D > -2 && U <= f.length) {
								for (let y of f.slice(U).split(`
`)) {
									let te = y.search(this.rules.other.nonSpaceChar);
									if (
										D >= 0 &&
										te >= 0 &&
										(te >= D + 4 || !this.rules.other.listTextInterrupt.test(y.slice(te)))
									)
										continue;
									D = -1;
									let v = y.includes("	") ? y : Rt(y, A, this.rules),
										ue = v.search(this.rules.other.nonSpaceChar);
									if (ue < 0 || ue > 3) continue;
									let ye = v.slice(ue);
									if (!this.rules.other.listTextInterrupt.test(ye))
										((D = y.length - ye.length), (Q = v === y ? D + 4 : 0));
									else if ("`~<".includes(ye[0])) {
										D = -2;
										break;
									}
								}
								U = f.length + 1;
							}
							let Z = d;
							if (
								!this.options.pedantic &&
								!f.includes(`
`) &&
								!d.includes("	") &&
								((Z = Rt(d, A, this.rules)), this.rules.other.blankLine.test(Z))
							)
								break;
							let we =
								!C &&
								Z.replace(this.rules.other.tabCharGlobal, "    ").search(
									this.rules.other.nonSpaceChar,
								) >= 4;
							if (!C) {
								if ((we && D < 0) || $.test(Z) || q.test(Z) || le.test(Z) || A.test(Z)) break;
								if (!this.options.pedantic) {
									let y = d.replace(this.rules.other.nestedContainerMarkers, "");
									if (
										this.rules.block.fences.test(y) ||
										this.rules.block.heading.test(y) ||
										this.rules.block.hr.test(y)
									)
										break;
								}
							}
							let Ge =
									!this.options.pedantic &&
									this.rules.other.listSetextUnderline.test(m) &&
									(we ||
										C ||
										(!m.includes("	") &&
											this.rules.block.lheading.test(`${d}
${m}`)))
										? " ".repeat(we ? Q : D >= 0 && !Q ? 0 : 4) + m.trimStart()
										: m,
								Pe =
									!this.options.pedantic && !C && N.startsWith("    ")
										? this.rules.block.list.exec(d)
										: null;
							if (Pe?.[2]) {
								let y = Pe[1].length,
									te = Pe[2].replace(this.rules.other.leadingSpaceTab, (ue) => Y(ue, y)),
									v = te.search(this.rules.other.nonSpaceChar);
								v > 0 &&
									v <= 4 &&
									!this.rules.other.nestedBlockMarker.test(te.slice(v)) &&
									N.search(this.rules.other.nonSpaceChar) >= y + v &&
									this.rules.other.listInterruptsParagraph.test(N.slice(y + v)) &&
									(Ge = `    ${N}`);
							}
							((f +=
								`
` + Ge),
								(U = f.length + 1),
								(Te = U),
								(C = true));
						}
						((w = this.rules.other.blankLine.test(m)),
							(e = e.substring(Fe.length + 1)),
							(d = N.slice(T)));
					}
				}
				let z = n.slice(k, r());
				(o.loose || (c ? (o.loose = true) : this.rules.other.doubleBlankLine.test(z) && (c = true)),
					o.items.push({
						type: "list_item",
						raw: z,
						task: !!this.options.gfm && this.rules.other.listIsTask.test(f),
						loose: false,
						text: f,
						tokens: [],
					}));
			}
			let p = o.items.at(-1);
			if (p) ((p.raw = be(p.raw)), (p.text = be(p.text)));
			else return;
			o.raw = be(n.slice(0, r()));
			let u = [],
				x = this.lexer.state.top;
			for (let b of o.items)
				if (
					((this.lexer.state.top = false),
					u.push(this.lexer.inlineQueue.length),
					(b.tokens = this.lexer.blockTokens(b.text, [])),
					!o.loose)
				) {
					let f = b.tokens.filter((h) => h.type === "space"),
						k = f.length > 0 && f.some((h) => this.rules.other.anyLine.test(h.raw));
					o.loose = k;
				}
			this.lexer.state.top = x;
			for (let b = 0; b < o.items.length; b++) {
				let f = o.items[b],
					k = f.tokens[0];
				if (f.task && (k?.type === "text" || k?.type === "paragraph")) {
					((f.text = f.text.replace(this.rules.other.listReplaceTask, "")),
						(k.raw = k.raw.replace(this.rules.other.listReplaceTask, "")),
						(k.text = k.text.replace(this.rules.other.listReplaceTask, "")));
					let h = this.lexer.inlineQueue;
					for (let d = u[b]; d < h.length; d++)
						if (h[d].tokens === k.tokens) {
							h[d].src = h[d].src.replace(this.rules.other.listReplaceTask, "");
							break;
						}
					let R = this.rules.other.listTaskCheckbox.exec(f.raw);
					if (R) {
						let d = { type: "checkbox", raw: R[0] + " ", checked: R[0] !== "[ ]" };
						((f.checked = d.checked),
							o.loose
								? k.tokens
									? ((k.raw = d.raw + k.raw), (k.text = d.raw + k.text), k.tokens.unshift(d))
									: f.tokens.unshift({ type: "paragraph", raw: d.raw, text: d.raw, tokens: [d] })
								: f.tokens.unshift(d));
					}
				} else f.task && (f.task = false);
			}
			if (o.loose)
				for (let b of o.items) {
					b.loose = true;
					for (let f of b.tokens) f.type === "text" && (f.type = "paragraph");
				}
			return o;
		}
	},
});
/** @line 43 */
({
	method(n) {
		let e = this.rules.block.list.exec(n);
		if (e) {
			if (
				!this.options.pedantic &&
				this.lexer.state.lastToken?.type === "text" &&
				!this.rules.other.listInterruptsParagraph.test(n)
			)
				return;
			let t = n,
				r = () => t.length - n.length,
				s = e[1].trim(),
				l = s.length > 1,
				i = {
					type: "list",
					raw: "",
					ordered: l,
					start: l ? +s.slice(0, -1) : "",
					loose: !1,
					items: [],
				};
			((s = l ? `\\d{1,9}\\${s.slice(-1)}` : `\\${s}`),
				this.options.pedantic && (s = l ? s : "[*+-]"));
			let o = this.rules.other.listItemRegex(s),
				a = !1;
			for (; n;) {
				let d = !1,
					f = "";
				if (!(e = o.exec(n)) || this.rules.block.hr.test(n)) break;
				let g = r();
				n = n.substring(e[0].length);
				let m = e[2].split(
						`
`,
						1,
					)[0],
					b = e[1].length,
					p = this.options.pedantic
						? V(m, b)
						: m.replace(this.rules.other.leadingSpaceTab, (_) => V(_, b)),
					x = n.split(
						`
`,
						1,
					)[0],
					S = this.rules.other.blankLine.test(p),
					$ = 0;
				if (
					(this.options.pedantic
						? (($ = 2), (f = p.replace(this.rules.other.leadingSpaceTab, "")))
						: S
							? ($ = b + 1)
							: (($ = p.search(this.rules.other.nonSpaceChar)),
								($ = $ > 4 ? 1 : $),
								(f = p.slice($)),
								(p = f),
								($ += b)),
					S && this.rules.other.blankLine.test(x))
				) {
					do
						((n = n.substring(x.length + 1)),
							(x = n.split(
								`
`,
								1,
							)[0]));
					while (n && this.rules.other.blankLine.test(x));
					d = !0;
				}
				if (!d) {
					let _ = this.rules.other.nextBulletRegex($),
						R = this.rules.other.hrRegex($),
						B = this.rules.other.fencesBeginRegex($),
						L = this.options.pedantic
							? this.rules.other.pedanticHeadingBeginRegex($)
							: this.rules.other.headingBeginRegex($),
						M = this.rules.other.htmlBeginRegex($),
						ce = this.rules.other.blockquoteBeginRegex($),
						P = !1,
						q = this.options.pedantic ? -2 : -1,
						W = 0,
						H = 0,
						Q = "",
						de = 0;
					for (; n;) {
						let Ze = n.split(
								`
`,
								1,
							)[0],
							E;
						if (
							((x = Ze),
							this.options.pedantic
								? ((x = x.replace(this.rules.other.listReplaceNesting, "  ")), (E = x))
								: (E = x.replace(this.rules.other.leadingSpaceTab, (O) => V(O))),
							B.test(x) || L.test(x) || M.test(x) || ce.test(x) || _.test(x) || R.test(x))
						)
							break;
						if (E.search(this.rules.other.nonSpaceChar) >= $ || this.rules.other.blankLine.test(x))
							((f +=
								`
` + E.slice($)),
								(P = !1));
						else {
							if (S) break;
							if (!this.options.pedantic && !P && Q !== "?") {
								for (let A of f.slice(de).split(`
`))
									Q = qn(Q, A, this.rules);
								if (((de = f.length + 1), Q && Q !== "?")) break;
							}
							if (q > -2 && H <= f.length) {
								for (let A of f.slice(H).split(`
`)) {
									let J = A.search(this.rules.other.nonSpaceChar);
									if (
										q >= 0 &&
										J >= 0 &&
										(J >= q + 4 || !this.rules.other.listTextInterrupt.test(A.slice(J)))
									)
										continue;
									q = -1;
									let D = A.includes("	") ? A : Je(A, R, this.rules),
										ne = D.search(this.rules.other.nonSpaceChar);
									if (ne < 0 || ne > 3) continue;
									let me = D.slice(ne);
									if (!this.rules.other.listTextInterrupt.test(me))
										((q = A.length - me.length), (W = D === A ? q + 4 : 0));
									else if ("`~<".includes(me[0])) {
										q = -2;
										break;
									}
								}
								H = f.length + 1;
							}
							let O = p;
							if (
								!this.options.pedantic &&
								!f.includes(`
`) &&
								!p.includes("	") &&
								((O = Je(p, R, this.rules)), this.rules.other.blankLine.test(O))
							)
								break;
							let xe =
								!P &&
								O.replace(this.rules.other.tabCharGlobal, "    ").search(
									this.rules.other.nonSpaceChar,
								) >= 4;
							if (!P) {
								if ((xe && q < 0) || B.test(O) || L.test(O) || M.test(O) || R.test(O)) break;
								if (!this.options.pedantic) {
									let A = p.replace(this.rules.other.nestedContainerMarkers, "");
									if (
										this.rules.block.fences.test(A) ||
										this.rules.block.heading.test(A) ||
										this.rules.block.hr.test(A)
									)
										break;
								}
							}
							let je =
									!this.options.pedantic &&
									this.rules.other.listSetextUnderline.test(x) &&
									(xe ||
										P ||
										(!x.includes("	") &&
											this.rules.block.lheading.test(`${p}
${x}`)))
										? " ".repeat(xe ? W : q >= 0 && !W ? 0 : 4) + x.trimStart()
										: x,
								be =
									!this.options.pedantic && !P && E.startsWith("    ")
										? this.rules.block.list.exec(p)
										: null;
							if (be?.[2]) {
								let A = be[1].length,
									J = be[2].replace(this.rules.other.leadingSpaceTab, (ne) => V(ne, A)),
									D = J.search(this.rules.other.nonSpaceChar);
								D > 0 &&
									D <= 4 &&
									!this.rules.other.nestedBlockMarker.test(J.slice(D)) &&
									E.search(this.rules.other.nonSpaceChar) >= A + D &&
									this.rules.other.listInterruptsParagraph.test(E.slice(A + D)) &&
									(je = `    ${E}`);
							}
							((f +=
								`
` + je),
								(H = f.length + 1),
								(de = H),
								(P = !0));
						}
						((S = this.rules.other.blankLine.test(x)),
							(n = n.substring(Ze.length + 1)),
							(p = E.slice($)));
					}
				}
				let z = t.slice(g, r());
				(i.loose || (a ? (i.loose = !0) : this.rules.other.doubleBlankLine.test(z) && (a = !0)),
					i.items.push({
						type: "list_item",
						raw: z,
						task: !!this.options.gfm && this.rules.other.listIsTask.test(f),
						loose: !1,
						text: f,
						tokens: [],
					}));
			}
			let u = i.items.at(-1);
			if (u) ((u.raw = Se(u.raw)), (u.text = Se(u.text)));
			else return;
			i.raw = Se(t.slice(0, r()));
			let c = [],
				h = this.lexer.state.top;
			for (let d of i.items)
				if (
					((this.lexer.state.top = !1),
					c.push(this.lexer.inlineQueue.length),
					(d.tokens = this.lexer.blockTokens(d.text, [])),
					!i.loose)
				) {
					let f = d.tokens.filter((m) => m.type === "space"),
						g = f.length > 0 && f.some((m) => this.rules.other.anyLine.test(m.raw));
					i.loose = g;
				}
			this.lexer.state.top = h;
			for (let d = 0; d < i.items.length; d++) {
				let f = i.items[d],
					g = f.tokens[0];
				if (f.task && (g?.type === "text" || g?.type === "paragraph")) {
					((f.text = f.text.replace(this.rules.other.listReplaceTask, "")),
						(g.raw = g.raw.replace(this.rules.other.listReplaceTask, "")),
						(g.text = g.text.replace(this.rules.other.listReplaceTask, "")));
					let m = this.lexer.inlineQueue;
					for (let p = c[d]; p < m.length; p++)
						if (m[p].tokens === g.tokens) {
							m[p].src = m[p].src.replace(this.rules.other.listReplaceTask, "");
							break;
						}
					let b = this.rules.other.listTaskCheckbox.exec(f.raw);
					if (b) {
						let p = { type: "checkbox", raw: b[0] + " ", checked: b[0] !== "[ ]" };
						((f.checked = p.checked),
							i.loose
								? g.tokens
									? ((g.raw = p.raw + g.raw), (g.text = p.raw + g.text), g.tokens.unshift(p))
									: f.tokens.unshift({ type: "paragraph", raw: p.raw, text: p.raw, tokens: [p] })
								: f.tokens.unshift(p));
					}
				} else f.task && (f.task = !1);
			}
			if (i.loose)
				for (let d of i.items) {
					d.loose = !0;
					for (let f of d.tokens) f.type === "text" && (f.type = "paragraph");
				}
			return i;
		}
	},
});
/** @line 53 */
({
	method(e) {
		let t = this.rules.block.def.exec(e);
		if (t) {
			if (!this.rules.other.startAngleBracket.test(t[2]) && Ne(t[2], "()") !== -1) return;
			let n = ae(t[1], this.options.pedantic),
				r = t[2]
					? t[2]
							.replace(this.rules.other.hrefBrackets, "$1")
							.replace(this.rules.inline.anyPunctuation, "$1")
					: "",
				s = t[3]
					? t[3].substring(1, t[3].length - 1).replace(this.rules.inline.anyPunctuation, "$1")
					: t[3];
			return {
				type: "def",
				tag: n,
				raw: H(
					t[0],
					`
`,
				),
				href: r,
				title: s,
			};
		}
	},
});
/** @line 53 */
({
	method(e) {
		let t = this.rules.block.def.exec(e);
		if (t) {
			if (!this.rules.other.startAngleBracket.test(t[2]) && -1 !== eQ(t[2], "()")) return;
			let e = eH(t[1], this.options.pedantic),
				n = t[2]
					? t[2]
							.replace(this.rules.other.hrefBrackets, "$1")
							.replace(this.rules.inline.anyPunctuation, "$1")
					: "",
				r = t[3]
					? t[3].substring(1, t[3].length - 1).replace(this.rules.inline.anyPunctuation, "$1")
					: t[3];
			return {
				type: "def",
				tag: e,
				raw: ej(
					t[0],
					`
`,
				),
				href: n,
				title: r,
			};
		}
	},
});
/** @line 53 */
({
	method(e) {
		let t = this.rules.block.html.exec(e);
		if (t) {
			let n = this.lexer.state.lastToken?.type;
			if (
				!this.options.pedantic &&
				(n === "paragraph" || n === "text") &&
				!this.rules.other.htmlBeginRegex(4).test(e)
			)
				return;
			let r = je(t[0]);
			return {
				type: "html",
				block: true,
				raw: r,
				pre: t[1] === "pre" || t[1] === "script" || t[1] === "style",
				text: r,
			};
		}
	},
});
/** @line 53 */
({
	method(n) {
		let e = this.rules.block.html.exec(n);
		if (e) {
			let t = this.lexer.state.lastToken?.type;
			if (
				!this.options.pedantic &&
				(t === "paragraph" || t === "text") &&
				!this.rules.other.htmlBeginRegex(4).test(n)
			)
				return;
			let r = Ge(e[0]);
			return {
				type: "html",
				block: !0,
				raw: r,
				pre: e[1] === "pre" || e[1] === "script" || e[1] === "style",
				text: r,
			};
		}
	},
});
/** @line 53 */
({
	method(e) {
		let t = this.rules.block.html.exec(e);
		if (t) {
			let n = this.lexer.state.lastToken?.type;
			if (
				!this.options.pedantic &&
				("paragraph" === n || "text" === n) &&
				!this.rules.other.htmlBeginRegex(4).test(e)
			)
				return;
			let r = eM(t[0]);
			return {
				type: "html",
				block: !0,
				raw: r,
				pre: "pre" === t[1] || "script" === t[1] || "style" === t[1],
				text: r,
			};
		}
	},
});
/** @line 54 */
({
	method(e) {
		let t, n;
		if (this.options.gfm && !this.options.pedantic) {
			let o = this.rules.other.tableHeader.exec(e);
			if (
				!o ||
				!this.rules.other.tableDelimiter.test(o[2]) ||
				((t = me(o[1])),
				(n = o[2].replace(this.rules.other.tableAlignChars, "").split("|")),
				t.length !== n.length)
			)
				return;
		}
		let r = this.rules.block.table.exec(e);
		if (!r || !this.rules.other.tableDelimiter.test(r[2])) return;
		((t ??= me(r[1])), (n ??= r[2].replace(this.rules.other.tableAlignChars, "").split("|")));
		let s = this.rules.other.tableContent.test(r[3] ?? "")
				? r[3].replace(this.rules.other.tableRowBlankLine, "").split(`
`)
				: [],
			i = {
				type: "table",
				raw: H(
					r[0],
					`
`,
				),
				header: [],
				align: [],
				rows: [],
			};
		if (t.length === n.length) {
			for (let o of n)
				this.rules.other.tableAlignRight.test(o)
					? i.align.push("right")
					: this.rules.other.tableAlignCenter.test(o)
						? i.align.push("center")
						: this.rules.other.tableAlignLeft.test(o)
							? i.align.push("left")
							: i.align.push(null);
			for (let o = 0; o < t.length; o++)
				i.header.push({
					text: t[o],
					tokens: this.lexer.inline(t[o]),
					header: true,
					align: i.align[o],
				});
			for (let o of s)
				i.rows.push(
					me(o, i.header.length).map((l, c) => ({
						text: l,
						tokens: this.lexer.inline(l),
						header: false,
						align: i.align[c],
					})),
				);
			return i;
		}
	},
});
/** @line 54 */
({
	method(n) {
		let e, t;
		if (this.options.gfm && !this.options.pedantic) {
			let i = this.rules.other.tableHeader.exec(n);
			if (
				!i ||
				!this.rules.other.tableDelimiter.test(i[2]) ||
				((e = we(i[1])),
				(t = i[2].replace(this.rules.other.tableAlignChars, "").split("|")),
				e.length !== t.length)
			)
				return;
		}
		let r = this.rules.block.table.exec(n);
		if (!r || !this.rules.other.tableDelimiter.test(r[2])) return;
		((e ??= we(r[1])), (t ??= r[2].replace(this.rules.other.tableAlignChars, "").split("|")));
		let s = this.rules.other.tableContent.test(r[3] ?? "")
				? r[3].replace(this.rules.other.tableRowBlankLine, "").split(`
`)
				: [],
			l = {
				type: "table",
				raw: Z(
					r[0],
					`
`,
				),
				header: [],
				align: [],
				rows: [],
			};
		if (e.length === t.length) {
			for (let i of t)
				this.rules.other.tableAlignRight.test(i)
					? l.align.push("right")
					: this.rules.other.tableAlignCenter.test(i)
						? l.align.push("center")
						: this.rules.other.tableAlignLeft.test(i)
							? l.align.push("left")
							: l.align.push(null);
			for (let i = 0; i < e.length; i++)
				l.header.push({
					text: e[i],
					tokens: this.lexer.inline(e[i]),
					header: !0,
					align: l.align[i],
				});
			for (let i of s)
				l.rows.push(
					we(i, l.header.length).map((o, a) => ({
						text: o,
						tokens: this.lexer.inline(o),
						header: !1,
						align: l.align[a],
					})),
				);
			return l;
		}
	},
});
/** @line 56 */
({
	method(e) {
		let n = (
			!this.options.pedantic && this.lexer?.state.lastToken?.type === "def"
				? this.rules.block.lheadingAfterDef
				: this.rules.block.lheading
		).exec(e);
		if (n) {
			let r = n[1].trim();
			return (
				!this.options.pedantic &&
					r.includes(`
`) &&
					(r = r.replace(
						this.rules.other.setextContinuationIndent,
						`
`,
					)),
				{
					type: "heading",
					raw: H(
						n[0],
						`
`,
					),
					depth: n[2].charAt(0) === "=" ? 1 : 2,
					text: r,
					tokens: this.lexer.inline(r),
				}
			);
		}
	},
});
/** @line 56 */
({
	method(e) {
		let t = (
			!this.options.pedantic && this.lexer?.state.lastToken?.type === "def"
				? this.rules.block.lheadingAfterDef
				: this.rules.block.lheading
		).exec(e);
		if (t) {
			let e = t[1].trim();
			return (
				!this.options.pedantic &&
					e.includes(`
`) &&
					(e = e.replace(
						this.rules.other.setextContinuationIndent,
						`
`,
					)),
				{
					type: "heading",
					raw: ej(
						t[0],
						`
`,
					),
					depth: "=" === t[2].charAt(0) ? 1 : 2,
					text: e,
					tokens: this.lexer.inline(e),
				}
			);
		}
	},
});
/** @line 59 */
({
	method(e) {
		let t = this.rules.block.paragraph.exec(e);
		if (t) {
			let n =
					t[1].charAt(t[1].length - 1) ===
					`
`
						? t[1].slice(0, -1)
						: t[1],
				r =
					n.indexOf(`
`) === -1 && n.charCodeAt(0) > 32
						? n
						: n.replace(this.rules.other.leadingSpaceTabGlobal, "");
			return { type: "paragraph", raw: t[0], text: r, tokens: this.lexer.inline(r) };
		}
	},
});
/** @line 59 */
({
	method(e) {
		let t = this.rules.block.paragraph.exec(e);
		if (t) {
			let e =
					t[1].charAt(t[1].length - 1) ===
					`
`
						? t[1].slice(0, -1)
						: t[1],
				n =
					-1 ===
						e.indexOf(`
`) && e.charCodeAt(0) > 32
						? e
						: e.replace(this.rules.other.leadingSpaceTabGlobal, "");
			return { type: "paragraph", raw: t[0], text: n, tokens: this.lexer.inline(n) };
		}
	},
});
/** @line 61 */
({
	method(e) {
		if (e.charCodeAt(0) !== 60) return;
		let t = this.rules.inline.autolink.exec(e);
		if (t) {
			let n, r;
			return (
				t[2] === "@" ? ((n = t[1]), (r = "mailto:" + n)) : ((n = t[1]), (r = n)),
				{
					type: "link",
					raw: t[0],
					text: n,
					href: r,
					autolink: true,
					tokens: [{ type: "text", raw: n, text: n }],
				}
			);
		}
	},
});
/** @line 61 */
({
	method(n) {
		if (n.charCodeAt(0) !== 60) return;
		let e = this.rules.inline.autolink.exec(n);
		if (e) {
			let t, r;
			return (
				e[2] === "@" ? ((t = e[1]), (r = "mailto:" + t)) : ((t = e[1]), (r = t)),
				{
					type: "link",
					raw: e[0],
					text: t,
					href: r,
					autolink: !0,
					tokens: [{ type: "text", raw: t, text: t }],
				}
			);
		}
	},
});
/** @line 61 */
({
	method(e) {
		if (60 !== e.charCodeAt(0)) return;
		let t = this.rules.inline.autolink.exec(e);
		if (t) {
			let e, n;
			return (
				(n = "@" === t[2] ? "mailto:" + (e = t[1]) : (e = t[1])),
				{
					type: "link",
					raw: t[0],
					text: e,
					href: n,
					autolink: !0,
					tokens: [{ type: "text", raw: e, text: e }],
				}
			);
		}
	},
});
/** @line 61 */
({
	method(e) {
		let t = e.charCodeAt(0);
		if (t !== 32 && t !== 92 && t !== 10) return;
		let n = this.rules.inline.br.exec(e);
		if (n) return { type: "br", raw: n[0] };
	},
});
/** @line 61 */
({
	method(e) {
		let t = e.charCodeAt(0);
		if (32 !== t && 92 !== t && 10 !== t) return;
		let n = this.rules.inline.br.exec(e);
		if (n) return { type: "br", raw: n[0] };
	},
});
/** @line 61 */
({
	method(e) {
		if (e.charCodeAt(0) !== 96) return;
		let t = this.rules.inline.code.exec(e);
		if (t) {
			let n = t[2].replace(this.rules.other.newLineCharGlobal, " "),
				r = this.rules.other.nonSpaceChar.test(n),
				s = this.rules.other.startingSpaceChar.test(n) && this.rules.other.endingSpaceChar.test(n);
			return (
				r && s && (n = n.substring(1, n.length - 1)), { type: "codespan", raw: t[0], text: n }
			);
		}
	},
});
/** @line 61 */
({
	method(e) {
		if (96 !== e.charCodeAt(0)) return;
		let t = this.rules.inline.code.exec(e);
		if (t) {
			let e = t[2].replace(this.rules.other.newLineCharGlobal, " "),
				n = this.rules.other.nonSpaceChar.test(e),
				r = this.rules.other.startingSpaceChar.test(e) && this.rules.other.endingSpaceChar.test(e);
			return (
				n && r && (e = e.substring(1, e.length - 1)), { type: "codespan", raw: t[0], text: e }
			);
		}
	},
});
/** @line 61 */
({
	method(e) {
		((this.tokens = []),
			(this.tokens.links = /* @__PURE__ */ Object.create(null)),
			(this.options = e || E),
			(this.options.tokenizer = this.options.tokenizer || new L()),
			(this.tokenizer = this.options.tokenizer),
			(this.tokenizer.options = this.options),
			(this.tokenizer.lexer = this),
			(this.inlineQueue = []),
			(this.state = {
				inLink: false,
				inRawBlock: false,
				linkEmitted: false,
				linkParenPossible: true,
				top: true,
				inBlockquote: false,
			}));
		let t = { other: O, block: ge.normal, inline: ie.normal };
		(this.options.pedantic
			? ((t.block = ge.pedantic), (t.inline = ie.pedantic))
			: this.options.gfm &&
				((t.block = ge.gfm), this.options.breaks ? (t.inline = ie.breaks) : (t.inline = ie.gfm)),
			(this.tokenizer.rules = t));
	},
});
/** @line 61 */
({
	method(e) {
		((this.tokens = []),
			(this.tokens.links = Object.create(null)),
			(this.options = e || G),
			(this.options.tokenizer = this.options.tokenizer || new v()),
			(this.tokenizer = this.options.tokenizer),
			(this.tokenizer.options = this.options),
			(this.tokenizer.lexer = this),
			(this.inlineQueue = []),
			(this.state = {
				inLink: !1,
				inRawBlock: !1,
				linkEmitted: !1,
				linkParenPossible: !0,
				top: !0,
				inBlockquote: !1,
			}));
		let t = { other: w, block: he.normal, inline: re.normal };
		(this.options.pedantic
			? ((t.block = he.pedantic), (t.inline = re.pedantic))
			: this.options.gfm &&
				((t.block = he.gfm), this.options.breaks ? (t.inline = re.breaks) : (t.inline = re.gfm)),
			(this.tokenizer.rules = t));
	},
});
/** @line 61 */
({
	method(e, t, n = "") {
		if (e.charCodeAt(0) !== 126) return;
		let r = this.rules.inline.delLDelim.exec(e);
		if (!r) return;
		if (!(r[1] || "") || !n || this.rules.inline.punctuation.test(n)) {
			let i = [...r[0]].length - 1,
				o,
				l,
				c = i,
				p = this.rules.inline.delRDelim,
				u = Oe(this, t),
				x = t.length - e.length + i;
			if (u < x) return;
			t = t.slice(-1 * e.length + i);
			let b = u - x;
			for (p.lastIndex = 0; (r = p.exec(t)) !== null && !(r.index > b);) {
				if (
					((o = r[1] || r[2] || r[3] || r[4] || r[5] || r[6]), !o || ((l = [...o].length), l !== i))
				)
					continue;
				if (r[3] || r[4]) {
					c += l;
					continue;
				}
				if (((c -= l), c > 0)) continue;
				l = Math.min(l, l + c);
				let f = [...r[0]][0].length,
					k = e.slice(0, i + r.index + f + l),
					h = k.slice(i, -i);
				return { type: "del", raw: k, text: h, tokens: this.lexer.inlineTokens(h) };
			}
		}
	},
});
/** @line 61 */
({
	method(n, e, t = "") {
		if (n.charCodeAt(0) !== 126) return;
		let r = this.rules.inline.delLDelim.exec(n);
		if (r && (!r[1] || !t || this.rules.inline.punctuation.test(t))) {
			let s = [...r[0]].length - 1,
				l,
				i,
				o = s,
				a = this.rules.inline.delRDelim,
				u = dt(this, e),
				c = e.length - n.length + s;
			if (u < c) return;
			e = e.slice(-1 * n.length + s);
			let h = u - c;
			for (a.lastIndex = 0; (r = a.exec(e)) !== null && !(r.index > h);) {
				if (
					((l = r[1] || r[2] || r[3] || r[4] || r[5] || r[6]), !l || ((i = [...l].length), i !== s))
				)
					continue;
				if (r[3] || r[4]) {
					o += i;
					continue;
				}
				if (((o -= i), o > 0)) continue;
				i = Math.min(i, i + o);
				let d = [...r[0]][0].length,
					f = n.slice(0, s + r.index + d + i),
					g = f.slice(s, -s);
				return { type: "del", raw: f, text: g, tokens: this.lexer.inlineTokens(g) };
			}
		}
	},
});
/** @line 61 */
({
	method(e, t, n = "") {
		if (126 !== e.charCodeAt(0)) return;
		let r = this.rules.inline.delLDelim.exec(e);
		if (r && (!r[1] || !n || this.rules.inline.punctuation.test(n))) {
			let n = [...r[0]].length - 1,
				s,
				l,
				i = n,
				a = this.rules.inline.delRDelim,
				o = eX(this, t),
				c = t.length - e.length + n;
			if (o < c) return;
			t = t.slice(-1 * e.length + n);
			let h = o - c;
			for (a.lastIndex = 0; null !== (r = a.exec(t)) && !(r.index > h);) {
				if (!(s = r[1] || r[2] || r[3] || r[4] || r[5] || r[6]) || (l = [...s].length) !== n)
					continue;
				if (r[3] || r[4]) {
					i += l;
					continue;
				}
				if ((i -= l) > 0) continue;
				l = Math.min(l, l + i);
				let t = [...r[0]][0].length,
					a = e.slice(0, n + r.index + t + l),
					o = a.slice(n, -n);
				return { type: "del", raw: a, text: o, tokens: this.lexer.inlineTokens(o) };
			}
		}
	},
});
/** @line 61 */
({
	method(e, t, n = "") {
		let r = this.rules.inline.emStrongLDelim.exec(e);
		if (!r || (!r[1] && !r[2] && !r[3] && !r[4])) return;
		let s = r[0][0],
			i = n === s,
			o = t.length - e.length,
			l = o;
		for (; !this.options.pedantic && l > 0 && t[l - 1] === s;) l--;
		let c = [...t.slice(Math.max(0, l - 2), l)].at(-1) ?? "",
			p = c === "*" || c === "_" || this.rules.inline.punctuation.test(c);
		l < o && (n = c);
		let u = l < o ? p : n === "*" || n === "_" || this.rules.inline.punctuation.test(n);
		if (r[4] && this.rules.other.unicodeAlphaNumeric.test(n)) return;
		let x = r[1] || r[3] || "";
		if (!x || !n || u) {
			let b = [...r[0]].length - 1,
				f,
				k,
				h = b,
				R = 0,
				d = 0,
				m = 0,
				w = 0,
				T = s === "*" ? "_" : "*",
				z = o - l + b,
				M = !this.options.pedantic && !!c.trim() && (!!x || (s === "*" && !p));
			if (s !== "*" && s !== "_") return;
			let A = s === "*" ? this.rules.inline.emStrongRDelimAst : this.rules.inline.emStrongRDelimUnd,
				$ = Re(this, t, s),
				q = t.length - e.length + b;
			if ($ < q) return;
			t = t.slice(-1 * e.length + b);
			let le = $ - q;
			for (A.lastIndex = 0; (r = A.exec(t)) !== null && !(r.index > le);) {
				if (((f = r[1] || r[2] || r[3] || r[4] || r[5] || r[6]), !f)) continue;
				k = [...f].length;
				let G = k > h - b,
					C = k <= d && !!((m + k) % 3 || !(m % 3 || k % 3));
				if (C) {
					for (; w < r.index && t[w] !== T;) w++;
					C = w >= r.index;
				}
				if (r[3] || r[4]) {
					h += k;
					continue;
				} else if ((r[5] || r[6] || (M && G)) && z % 3 && !((z + k) % 3)) {
					if (i && (r[5] || r[6])) break;
					C
						? ((R -= k), (d -= k))
						: ((R += k), !this.options.pedantic && (r[5] || r[6]) && ((d += k), (m = k)));
					continue;
				}
				if (C && h <= k) break;
				if (((h -= k), G && (d = 0), h > 0)) continue;
				k = Math.min(k, k + h + R);
				let D = [...r[0]][0].length,
					Q = e.slice(0, b + r.index + D + k);
				if (Math.min(b, k) % 2) {
					let K = Q.slice(1, -1);
					return { type: "em", raw: Q, text: K, tokens: this.lexer.inlineTokens(K) };
				}
				let U = Q.slice(2, -2);
				return { type: "strong", raw: Q, text: U, tokens: this.lexer.inlineTokens(U) };
			}
		}
	},
});
/** @line 61 */
({
	method(e, t, n = "") {
		let r = this.rules.inline.emStrongLDelim.exec(e);
		if (!r || (!r[1] && !r[2] && !r[3] && !r[4])) return;
		let s = r[0][0],
			l = n === s,
			i = t.length - e.length,
			a = i;
		for (; !this.options.pedantic && a > 0 && t[a - 1] === s;) a--;
		let o = [...t.slice(Math.max(0, a - 2), a)].at(-1) ?? "",
			c = "*" === o || "_" === o || this.rules.inline.punctuation.test(o);
		a < i && (n = o);
		let h = a < i ? c : "*" === n || "_" === n || this.rules.inline.punctuation.test(n);
		if (r[4] && this.rules.other.unicodeAlphaNumeric.test(n)) return;
		let p = r[1] || r[3] || "";
		if (!p || !n || h) {
			let n = [...r[0]].length - 1,
				h,
				u,
				g = n,
				k = 0,
				d = 0,
				f = 0,
				x = 0,
				b = "*" === s ? "_" : "*",
				m = i - a + n,
				w = !this.options.pedantic && !!o.trim() && (!!p || ("*" === s && !c));
			if ("*" !== s && "_" !== s) return;
			let S = "*" === s ? this.rules.inline.emStrongRDelimAst : this.rules.inline.emStrongRDelimUnd,
				y = eG(this, t, s),
				$ = t.length - e.length + n;
			if (y < $) return;
			t = t.slice(-1 * e.length + n);
			let R = y - $;
			for (S.lastIndex = 0; null !== (r = S.exec(t)) && !(r.index > R);) {
				if (!(h = r[1] || r[2] || r[3] || r[4] || r[5] || r[6])) continue;
				let s = (u = [...h].length) > g - n,
					i = u <= d && !!((f + u) % 3 || !(f % 3 || u % 3));
				if (i) {
					for (; x < r.index && t[x] !== b;) x++;
					i = x >= r.index;
				}
				if (r[3] || r[4]) {
					g += u;
					continue;
				}
				if ((r[5] || r[6] || (w && s)) && m % 3 && !((m + u) % 3)) {
					if (l && (r[5] || r[6])) break;
					i
						? ((k -= u), (d -= u))
						: ((k += u), !this.options.pedantic && (r[5] || r[6]) && ((d += u), (f = u)));
					continue;
				}
				if (i && g <= u) break;
				if ((s && (d = 0), (g -= u) > 0)) continue;
				u = Math.min(u, u + g + k);
				let a = [...r[0]][0].length,
					o = e.slice(0, n + r.index + a + u);
				if (Math.min(n, u) % 2) {
					let e = o.slice(1, -1);
					return { type: "em", raw: o, text: e, tokens: this.lexer.inlineTokens(e) };
				}
				let c = o.slice(2, -2);
				return { type: "strong", raw: o, text: c, tokens: this.lexer.inlineTokens(c) };
			}
		}
	},
});
/** @line 61 */
({
	method(e) {
		if (e.charCodeAt(0) !== 92) return;
		let t = this.rules.inline.escape.exec(e);
		if (t) return { type: "escape", raw: t[0], text: t[1] };
	},
});
/** @line 61 */
({
	method(e) {
		if (92 !== e.charCodeAt(0)) return;
		let t = this.rules.inline.escape.exec(e);
		if (t) return { type: "escape", raw: t[0], text: t[1] };
	},
});
/** @line 61 */
({
	method(e, t) {
		let n = new a(t);
		return (
			e.includes("\r") &&
				(e = e.replace(
					O.carriageReturn,
					`
`,
				)),
			n.inlineTokens(e)
		);
	},
});
/** @line 61 */
({
	method(e) {
		if (this.lexer.state.linkParenPossible === false) return;
		let t = e.charCodeAt(0);
		if (t !== 91 && t !== 33) return;
		let n = this.rules.inline.link.exec(e);
		if (n) {
			let r = n[0].charAt(0) === "!" ? 2 : 1;
			if (!this.options.pedantic && Ot(e, n[1], r, this.rules)) return;
			let s = n[2].trim();
			if (!this.options.pedantic && this.rules.other.startAngleBracket.test(s)) {
				if (!this.rules.other.endAngleBracket.test(s)) return;
				let c = H(s.slice(0, -1), "\\");
				if ((s.length - c.length) % 2 === 0) return;
			} else {
				let c = Ne(n[2], "()");
				if (c === -2) return;
				if (c > -1) {
					let u = (n[0].charAt(0) === "!" ? 5 : 4) + n[1].length + c;
					((n[2] = n[2].substring(0, c)), (n[0] = n[0].substring(0, u).trim()), (n[3] = ""));
				}
			}
			let i = H(n[0].slice(0, -1), "\\");
			if ((n[0].length - i.length) % 2 === 0) return;
			let o = n[2],
				l = "";
			if (this.options.pedantic) {
				let c = this.rules.other.pedanticHrefTitle.exec(o);
				c && ((o = c[1]), (l = c[3]));
			} else l = n[3] ? n[3].slice(1, -1) : "";
			return (
				this.options.pedantic && (o = o.trim()),
				this.rules.other.startAngleBracket.test(o) &&
					(this.options.pedantic && !this.rules.other.endAngleBracket.test(s)
						? (o = o.slice(1))
						: (o = o.slice(1, -1))),
				bt(
					n,
					{
						href: o && o.replace(this.rules.inline.anyPunctuation, "$1"),
						title: l && l.replace(this.rules.inline.anyPunctuation, "$1"),
					},
					n[0],
					this.lexer,
					this.rules,
				)
			);
		}
	},
});
/** @line 61 */
({
	method(n) {
		if (this.lexer.state.linkParenPossible === !1) return;
		let e = n.charCodeAt(0);
		if (e !== 91 && e !== 33) return;
		let t = this.rules.inline.link.exec(n);
		if (t) {
			let r = t[0].charAt(0) === "!" ? 2 : 1;
			if (!this.options.pedantic && Ve(n, t[1], r, this.rules)) return;
			let s = t[2].trim();
			if (!this.options.pedantic && this.rules.other.startAngleBracket.test(s)) {
				if (!this.rules.other.endAngleBracket.test(s)) return;
				let a = Z(s.slice(0, -1), "\\");
				if ((s.length - a.length) % 2 === 0) return;
			} else {
				let a = Ue(t[2], "()");
				if (a === -2) return;
				if (a > -1) {
					let u = (t[0].charAt(0) === "!" ? 5 : 4) + t[1].length + a;
					((t[2] = t[2].substring(0, a)), (t[0] = t[0].substring(0, u).trim()), (t[3] = ""));
				}
			}
			let l = Z(t[0].slice(0, -1), "\\");
			if ((t[0].length - l.length) % 2 === 0) return;
			let i = t[2],
				o = "";
			if (this.options.pedantic) {
				let a = this.rules.other.pedanticHrefTitle.exec(i);
				a && ((i = a[1]), (o = a[3]));
			} else o = t[3] ? t[3].slice(1, -1) : "";
			return (
				this.options.pedantic && (i = i.trim()),
				this.rules.other.startAngleBracket.test(i) &&
					(this.options.pedantic && !this.rules.other.endAngleBracket.test(s)
						? (i = i.slice(1))
						: (i = i.slice(1, -1))),
				Ke(
					t,
					{
						href: i && i.replace(this.rules.inline.anyPunctuation, "$1"),
						title: o && o.replace(this.rules.inline.anyPunctuation, "$1"),
					},
					t[0],
					this.lexer,
					this.rules,
				)
			);
		}
	},
});
/** @line 61 */
({
	method(e) {
		if (!1 === this.lexer.state.linkParenPossible) return;
		let t = e.charCodeAt(0);
		if (91 !== t && 33 !== t) return;
		let n = this.rules.inline.link.exec(e);
		if (n) {
			let t = "!" === n[0].charAt(0) ? 2 : 1;
			if (!this.options.pedantic && eY(e, n[1], t, this.rules)) return;
			let r = n[2].trim();
			if (!this.options.pedantic && this.rules.other.startAngleBracket.test(r)) {
				if (!this.rules.other.endAngleBracket.test(r)) return;
				let e = ej(r.slice(0, -1), "\\");
				if ((r.length - e.length) % 2 == 0) return;
			} else {
				let e = eQ(n[2], "()");
				if (-2 === e) return;
				if (e > -1) {
					let t = ("!" === n[0].charAt(0) ? 5 : 4) + n[1].length + e;
					((n[2] = n[2].substring(0, e)), (n[0] = n[0].substring(0, t).trim()), (n[3] = ""));
				}
			}
			let s = ej(n[0].slice(0, -1), "\\");
			if ((n[0].length - s.length) % 2 == 0) return;
			let l = n[2],
				i = "";
			if (this.options.pedantic) {
				let e = this.rules.other.pedanticHrefTitle.exec(l);
				e && ((l = e[1]), (i = e[3]));
			} else i = n[3] ? n[3].slice(1, -1) : "";
			return (
				this.options.pedantic && (l = l.trim()),
				this.rules.other.startAngleBracket.test(l) &&
					(l =
						this.options.pedantic && !this.rules.other.endAngleBracket.test(r)
							? l.slice(1)
							: l.slice(1, -1)),
				eK(
					n,
					{
						href: l && l.replace(this.rules.inline.anyPunctuation, "$1"),
						title: i && i.replace(this.rules.inline.anyPunctuation, "$1"),
					},
					n[0],
					this.lexer,
					this.rules,
				)
			);
		}
	},
});
/** @line 61 */
({
	method(e, t) {
		let n = e.charCodeAt(0);
		if (n !== 91 && n !== 33) return;
		let r;
		if ((r = this.rules.inline.reflink.exec(e)) || (r = this.rules.inline.nolink.exec(e))) {
			let s = r[0].charAt(0) === "!" ? 2 : 1;
			if (!this.options.pedantic && Ot(e, r[1], s, this.rules)) return;
			let i = t[ae(r[2] || r[1], this.options.pedantic)];
			if (!i) {
				let o = r[0].charAt(0);
				return { type: "text", raw: o, text: o };
			}
			return bt(r, i, r[0], this.lexer, this.rules);
		}
	},
});
/** @line 61 */
({
	method(e, t) {
		let n,
			r = e.charCodeAt(0);
		if (
			(91 === r || 33 === r) &&
			((n = this.rules.inline.reflink.exec(e)) || (n = this.rules.inline.nolink.exec(e)))
		) {
			let r = "!" === n[0].charAt(0) ? 2 : 1;
			if (!this.options.pedantic && eY(e, n[1], r, this.rules)) return;
			let s = t[eH(n[2] || n[1], this.options.pedantic)];
			if (!s) {
				let e = n[0].charAt(0);
				return { type: "text", raw: e, text: e };
			}
			return eK(n, s, n[0], this.lexer, this.rules);
		}
	},
});
/** @line 61 */
({
	method(e) {
		if (e.charCodeAt(0) !== 60) return;
		let t = this.rules.inline.tag.exec(e);
		if (t)
			return (
				!this.lexer.state.inLink && this.rules.other.startATag.test(t[0])
					? (this.lexer.state.inLink = true)
					: this.lexer.state.inLink &&
						this.rules.other.endATag.test(t[0]) &&
						(this.lexer.state.inLink = false),
				!this.lexer.state.inRawBlock && this.rules.other.startPreScriptTag.test(t[0])
					? (this.lexer.state.inRawBlock = true)
					: this.lexer.state.inRawBlock &&
						this.rules.other.endPreScriptTag.test(t[0]) &&
						(this.lexer.state.inRawBlock = false),
				{
					type: "html",
					raw: t[0],
					inLink: this.lexer.state.inLink,
					inRawBlock: this.lexer.state.inRawBlock,
					block: false,
					text: t[0],
				}
			);
	},
});
/** @line 61 */
({
	method(n) {
		if (n.charCodeAt(0) !== 60) return;
		let e = this.rules.inline.tag.exec(n);
		if (e)
			return (
				!this.lexer.state.inLink && this.rules.other.startATag.test(e[0])
					? (this.lexer.state.inLink = !0)
					: this.lexer.state.inLink &&
						this.rules.other.endATag.test(e[0]) &&
						(this.lexer.state.inLink = !1),
				!this.lexer.state.inRawBlock && this.rules.other.startPreScriptTag.test(e[0])
					? (this.lexer.state.inRawBlock = !0)
					: this.lexer.state.inRawBlock &&
						this.rules.other.endPreScriptTag.test(e[0]) &&
						(this.lexer.state.inRawBlock = !1),
				{
					type: "html",
					raw: e[0],
					inLink: this.lexer.state.inLink,
					inRawBlock: this.lexer.state.inRawBlock,
					block: !1,
					text: e[0],
				}
			);
	},
});
/** @line 61 */
({
	method(e) {
		if (60 !== e.charCodeAt(0)) return;
		let t = this.rules.inline.tag.exec(e);
		if (t)
			return (
				!this.lexer.state.inLink && this.rules.other.startATag.test(t[0])
					? (this.lexer.state.inLink = !0)
					: this.lexer.state.inLink &&
						this.rules.other.endATag.test(t[0]) &&
						(this.lexer.state.inLink = !1),
				!this.lexer.state.inRawBlock && this.rules.other.startPreScriptTag.test(t[0])
					? (this.lexer.state.inRawBlock = !0)
					: this.lexer.state.inRawBlock &&
						this.rules.other.endPreScriptTag.test(t[0]) &&
						(this.lexer.state.inRawBlock = !1),
				{
					type: "html",
					raw: t[0],
					inLink: this.lexer.state.inLink,
					inRawBlock: this.lexer.state.inRawBlock,
					block: !1,
					text: t[0],
				}
			);
	},
});
/** @line 61 */
({
	method(e) {
		let t = this.rules.block.text.exec(e);
		if (t) {
			let n = t[0],
				r = t[0],
				s = this.rules.other.textIndentedContinuation.exec(e.slice(n.length));
			return (
				s && ((n += s[0]), (r += s[0].replace(this.rules.other.codeRemoveIndent, ""))),
				{ type: "text", raw: n, text: r, tokens: this.lexer.inline(r) }
			);
		}
	},
});
/** @line 61 */
({
	method(e) {
		let t;
		if ((t = this.rules.inline.url.exec(e))) {
			let n, r;
			if (t[2] === "@") ((n = t[0]), (r = "mailto:" + n));
			else {
				let s;
				do ((s = t[0]), (t[0] = this.rules.inline._backpedal.exec(t[0])?.[0] ?? ""));
				while (s !== t[0]);
				((n = t[0]), t[1] === "www." ? (r = "http://" + t[0]) : (r = t[0]));
			}
			return {
				type: "link",
				raw: t[0],
				text: n,
				href: r,
				autolink: true,
				tokens: [{ type: "text", raw: n, text: n }],
			};
		}
	},
});
/** @line 61 */
({
	method(n) {
		let e;
		if ((e = this.rules.inline.url.exec(n))) {
			let t, r;
			if (e[2] === "@") ((t = e[0]), (r = "mailto:" + t));
			else {
				let s;
				do ((s = e[0]), (e[0] = this.rules.inline._backpedal.exec(e[0])?.[0] ?? ""));
				while (s !== e[0]);
				((t = e[0]), e[1] === "www." ? (r = "http://" + e[0]) : (r = e[0]));
			}
			return {
				type: "link",
				raw: e[0],
				text: t,
				href: r,
				autolink: !0,
				tokens: [{ type: "text", raw: t, text: t }],
			};
		}
	},
});
/** @line 61 */
({
	method(e) {
		let t;
		if ((t = this.rules.inline.url.exec(e))) {
			let e, n;
			if ("@" === t[2]) n = "mailto:" + (e = t[0]);
			else {
				let r;
				do ((r = t[0]), (t[0] = this.rules.inline._backpedal.exec(t[0])?.[0] ?? ""));
				while (r !== t[0]);
				((e = t[0]), (n = "www." === t[1] ? "http://" + t[0] : t[0]));
			}
			return {
				type: "link",
				raw: t[0],
				text: e,
				href: n,
				autolink: !0,
				tokens: [{ type: "text", raw: e, text: e }],
			};
		}
	},
});
/** @line 61 */
(function ve(a3, e, t) {
	let n = e.exec(a3);
	if (n) return { type: "text", raw: n[0], text: t ? n[0] : ft(n[0]), escaped: t };
});
/** @line 61 */
(function e1(e, t, n) {
	let r = t.exec(e);
	if (r) {
		var s;
		return {
			type: "text",
			raw: r[0],
			text: n
				? r[0]
				: ((s = r[0]),
					p.numericCharacterReference.test(s)
						? s.replace(p.numericCharacterReferenceOrAmpersand, (e, t, n) => {
								if (void 0 === t && void 0 === n) return "&amp;";
								let r = void 0 === t ? Number.parseInt(n, 16) : Number.parseInt(t, 10);
								return 0 === r || r > 1114111 || (r >= 55296 && r <= 57343)
									? "�"
									: 38 === r
										? "&amp;"
										: String.fromCodePoint(r);
							})
						: s),
			escaped: n,
		};
	}
});
/** @line 62 */
({
	method(e) {
		((e = e.replace(
			O.carriageReturn,
			`
`,
		)),
			this.blockTokens(e, this.tokens));
		for (let t = 0; t < this.inlineQueue.length; t++) {
			let n = this.inlineQueue[t];
			((this.state.inRawBlock = false), this.inlineTokens(n.src, n.tokens));
		}
		return ((this.inlineQueue = []), this.tokens);
	},
});
/** @line 62 */
({
	method(e) {
		((e = e.replace(
			w.carriageReturn,
			`
`,
		)),
			this.blockTokens(e, this.tokens));
		for (let t = 0; t < this.inlineQueue.length; t++) {
			let r = this.inlineQueue[t];
			((this.state.inRawBlock = !1), this.inlineTokens(r.src, r.tokens));
		}
		return ((this.inlineQueue = []), this.tokens);
	},
});
/** @line 63 */
(class {
	#r;
	static {
		({
			method(e, t = [], n = false) {
				this.tokenizer.lexer = this;
				let r = this.state.lastToken;
				this.options.pedantic && (e = e.replace(O.tabCharGlobal, "    ").replace(O.spaceLine, ""));
				let s = 1 / 0,
					i,
					o =
						this.options.gfm &&
						!this.options.pedantic &&
						this.tokenizer.paragraph === L.prototype.paragraph;
				for (; e;) {
					if (e.length < s) s = e.length;
					else {
						this.#r(e.charCodeAt(0));
						break;
					}
					this.state.lastToken = t.at(-1);
					let l;
					if (
						this.options.extensions?.block?.some((p) =>
							(l = p.call({ lexer: this }, e, t))
								? ((e = e.substring(l.raw.length)), t.push(l), true)
								: false,
						)
					)
						continue;
					if ((l = this.tokenizer.space(e))) {
						e = e.substring(l.raw.length);
						let p = t.at(-1);
						l.raw.length === 1 && p !== void 0
							? (p.raw += `
`)
							: t.push(l);
						continue;
					}
					if ((l = this.tokenizer.code(e))) {
						e = e.substring(l.raw.length);
						let p = t.at(-1);
						p?.type === "paragraph" || p?.type === "text"
							? ((p.raw +=
									(p.raw.endsWith(`
`)
										? ""
										: `
`) + l.raw),
								(p.text +=
									`
` + l.text),
								(this.inlineQueue.at(-1).src = p.text))
							: t.push(l);
						continue;
					}
					if ((l = this.tokenizer.fences(e))) {
						((e = e.substring(l.raw.length)), t.push(l));
						continue;
					}
					if ((l = this.tokenizer.heading(e))) {
						((e = e.substring(l.raw.length)), t.push(l));
						continue;
					}
					if ((l = this.tokenizer.hr(e))) {
						((e = e.substring(l.raw.length)), t.push(l));
						continue;
					}
					if ((l = this.tokenizer.blockquote(e))) {
						((e = e.substring(l.raw.length)), t.push(l));
						continue;
					}
					if ((l = this.tokenizer.list(e))) {
						((e = e.substring(l.raw.length)), t.push(l));
						continue;
					}
					if ((l = this.tokenizer.html(e))) {
						((e = e.substring(l.raw.length)), t.push(l));
						continue;
					}
					if ((l = this.tokenizer.def(e))) {
						e = e.substring(l.raw.length);
						let p = t.at(-1);
						p?.type === "paragraph" || p?.type === "text"
							? ((p.raw +=
									(p.raw.endsWith(`
`)
										? ""
										: `
`) + l.raw),
								(p.text +=
									`
` + l.raw),
								(this.inlineQueue.at(-1).src = p.text))
							: (this.tokens.links[l.tag] ||
									(this.tokens.links[l.tag] = { href: l.href, title: l.title }),
								t.push(l));
						continue;
					}
					if ((l = this.tokenizer.table(e))) {
						((e = e.substring(l.raw.length)), t.push(l));
						continue;
					}
					if ((l = this.tokenizer.lheading(e))) {
						((e = e.substring(l.raw.length)), t.push(l));
						continue;
					}
					let c = e;
					if (this.options.extensions?.startBlock) {
						let p = 1 / 0,
							u = e.slice(1),
							x;
						(this.options.extensions.startBlock.forEach((b) => {
							((x = b.call({ lexer: this }, u)),
								typeof x == "number" && x >= 0 && (p = Math.min(p, x)));
						}),
							p < 1 / 0 && p >= 0 && (c = e.substring(0, p + 1)));
					}
					if (this.state.top && (l = this.tokenizer.paragraph(c))) {
						let p = t.at(-1);
						((n || (p === i && o)) && p?.type === "paragraph"
							? ((p.raw +=
									(p.raw.endsWith(`
`)
										? ""
										: `
`) + l.raw),
								(p.text +=
									`
` + l.text),
								this.inlineQueue.pop(),
								(this.inlineQueue.at(-1).src = p.text),
								(i = p))
							: (t.push(l), (i = l)),
							(n = c.length !== e.length),
							(e = e.substring(l.raw.length)));
						continue;
					}
					if ((l = this.tokenizer.text(e))) {
						e = e.substring(l.raw.length);
						let p = t.at(-1);
						p?.type === "text"
							? ((p.raw +=
									(p.raw.endsWith(`
`)
										? ""
										: `
`) + l.raw),
								(p.text +=
									`
` + l.text),
								this.inlineQueue.pop(),
								(this.inlineQueue.at(-1).src = p.text))
							: t.push(l);
						continue;
					}
					if (e) {
						this.#r(e.charCodeAt(0));
						break;
					}
				}
				return ((this.state.top = true), (this.state.lastToken = r), t);
			},
		});
	}
});
/** @line 63 */
(class {
	#r;
	static {
		({
			method(e, t = [], r = !1) {
				this.tokenizer.lexer = this;
				let s = this.state.lastToken;
				this.options.pedantic && (e = e.replace(w.tabCharGlobal, "    ").replace(w.spaceLine, ""));
				let l = 1 / 0,
					i,
					o =
						this.options.gfm &&
						!this.options.pedantic &&
						this.tokenizer.paragraph === v.prototype.paragraph;
				for (; e;) {
					if (e.length < l) l = e.length;
					else {
						this.#r(e.charCodeAt(0));
						break;
					}
					this.state.lastToken = t.at(-1);
					let a;
					if (
						this.options.extensions?.block?.some((c) =>
							(a = c.call({ lexer: this }, e, t))
								? ((e = e.substring(a.raw.length)), t.push(a), !0)
								: !1,
						)
					)
						continue;
					if ((a = this.tokenizer.space(e))) {
						e = e.substring(a.raw.length);
						let c = t.at(-1);
						a.raw.length === 1 && c !== void 0
							? (c.raw += `
`)
							: t.push(a);
						continue;
					}
					if ((a = this.tokenizer.code(e))) {
						e = e.substring(a.raw.length);
						let c = t.at(-1);
						c?.type === "paragraph" || c?.type === "text"
							? ((c.raw +=
									(c.raw.endsWith(`
`)
										? ""
										: `
`) + a.raw),
								(c.text +=
									`
` + a.text),
								(this.inlineQueue.at(-1).src = c.text))
							: t.push(a);
						continue;
					}
					if ((a = this.tokenizer.fences(e))) {
						((e = e.substring(a.raw.length)), t.push(a));
						continue;
					}
					if ((a = this.tokenizer.heading(e))) {
						((e = e.substring(a.raw.length)), t.push(a));
						continue;
					}
					if ((a = this.tokenizer.hr(e))) {
						((e = e.substring(a.raw.length)), t.push(a));
						continue;
					}
					if ((a = this.tokenizer.blockquote(e))) {
						((e = e.substring(a.raw.length)), t.push(a));
						continue;
					}
					if ((a = this.tokenizer.list(e))) {
						((e = e.substring(a.raw.length)), t.push(a));
						continue;
					}
					if ((a = this.tokenizer.html(e))) {
						((e = e.substring(a.raw.length)), t.push(a));
						continue;
					}
					if ((a = this.tokenizer.def(e))) {
						e = e.substring(a.raw.length);
						let c = t.at(-1);
						c?.type === "paragraph" || c?.type === "text"
							? ((c.raw +=
									(c.raw.endsWith(`
`)
										? ""
										: `
`) + a.raw),
								(c.text +=
									`
` + a.raw),
								(this.inlineQueue.at(-1).src = c.text))
							: (this.tokens.links[a.tag] ||
									(this.tokens.links[a.tag] = { href: a.href, title: a.title }),
								t.push(a));
						continue;
					}
					if ((a = this.tokenizer.table(e))) {
						((e = e.substring(a.raw.length)), t.push(a));
						continue;
					}
					if ((a = this.tokenizer.lheading(e))) {
						((e = e.substring(a.raw.length)), t.push(a));
						continue;
					}
					let u = e;
					if (this.options.extensions?.startBlock) {
						let c = 1 / 0,
							h = e.slice(1),
							d;
						(this.options.extensions.startBlock.forEach((f) => {
							((d = f.call({ lexer: this }, h)),
								typeof d == "number" && d >= 0 && (c = Math.min(c, d)));
						}),
							c < 1 / 0 && c >= 0 && (u = e.substring(0, c + 1)));
					}
					if (this.state.top && (a = this.tokenizer.paragraph(u))) {
						let c = t.at(-1);
						((r || (c === i && o)) && c?.type === "paragraph"
							? ((c.raw +=
									(c.raw.endsWith(`
`)
										? ""
										: `
`) + a.raw),
								(c.text +=
									`
` + a.text),
								this.inlineQueue.pop(),
								(this.inlineQueue.at(-1).src = c.text),
								(i = c))
							: (t.push(a), (i = a)),
							(r = u.length !== e.length),
							(e = e.substring(a.raw.length)));
						continue;
					}
					if ((a = this.tokenizer.text(e))) {
						e = e.substring(a.raw.length);
						let c = t.at(-1);
						c?.type === "text"
							? ((c.raw +=
									(c.raw.endsWith(`
`)
										? ""
										: `
`) + a.raw),
								(c.text +=
									`
` + a.text),
								this.inlineQueue.pop(),
								(this.inlineQueue.at(-1).src = c.text))
							: t.push(a);
						continue;
					}
					if (e) {
						this.#r(e.charCodeAt(0));
						break;
					}
				}
				return ((this.state.top = !0), (this.state.lastToken = s), t);
			},
		});
	}
});
/** @line 63 */
(class {
	#e;
	static {
		({
			method(e, t = [], n = !1) {
				this.tokenizer.lexer = this;
				let r = this.state.lastToken;
				this.options.pedantic && (e = e.replace(p.tabCharGlobal, "    ").replace(p.spaceLine, ""));
				let s = 1 / 0,
					l,
					i =
						this.options.gfm &&
						!this.options.pedantic &&
						this.tokenizer.paragraph === e0.prototype.paragraph;
				for (; e;) {
					let r;
					if (e.length < s) s = e.length;
					else {
						this.#e(e.charCodeAt(0));
						break;
					}
					if (
						((this.state.lastToken = t.at(-1)),
						this.options.extensions?.block?.some(
							(n) =>
								!!(r = n.call({ lexer: this }, e, t)) &&
								((e = e.substring(r.raw.length)), t.push(r), !0),
						))
					)
						continue;
					if ((r = this.tokenizer.space(e))) {
						e = e.substring(r.raw.length);
						let n = t.at(-1);
						1 === r.raw.length && void 0 !== n
							? (n.raw += `
`)
							: t.push(r);
						continue;
					}
					if ((r = this.tokenizer.code(e))) {
						e = e.substring(r.raw.length);
						let n = t.at(-1);
						n?.type === "paragraph" || n?.type === "text"
							? ((n.raw +=
									(n.raw.endsWith(`
`)
										? ""
										: `
`) + r.raw),
								(n.text +=
									`
` + r.text),
								(this.inlineQueue.at(-1).src = n.text))
							: t.push(r);
						continue;
					}
					if (
						(r = this.tokenizer.fences(e)) ||
						(r = this.tokenizer.heading(e)) ||
						(r = this.tokenizer.hr(e)) ||
						(r = this.tokenizer.blockquote(e)) ||
						(r = this.tokenizer.list(e)) ||
						(r = this.tokenizer.html(e))
					) {
						((e = e.substring(r.raw.length)), t.push(r));
						continue;
					}
					if ((r = this.tokenizer.def(e))) {
						e = e.substring(r.raw.length);
						let n = t.at(-1);
						n?.type === "paragraph" || n?.type === "text"
							? ((n.raw +=
									(n.raw.endsWith(`
`)
										? ""
										: `
`) + r.raw),
								(n.text +=
									`
` + r.raw),
								(this.inlineQueue.at(-1).src = n.text))
							: (this.tokens.links[r.tag] ||
									(this.tokens.links[r.tag] = { href: r.href, title: r.title }),
								t.push(r));
						continue;
					}
					if ((r = this.tokenizer.table(e)) || (r = this.tokenizer.lheading(e))) {
						((e = e.substring(r.raw.length)), t.push(r));
						continue;
					}
					let a = e;
					if (this.options.extensions?.startBlock) {
						let t = 1 / 0,
							n = e.slice(1),
							r;
						(this.options.extensions.startBlock.forEach((e) => {
							"number" == typeof (r = e.call({ lexer: this }, n)) && r >= 0 && (t = Math.min(t, r));
						}),
							t < 1 / 0 && t >= 0 && (a = e.substring(0, t + 1)));
					}
					if (this.state.top && (r = this.tokenizer.paragraph(a))) {
						let s = t.at(-1);
						((n || (s === l && i)) && s?.type === "paragraph"
							? ((s.raw +=
									(s.raw.endsWith(`
`)
										? ""
										: `
`) + r.raw),
								(s.text +=
									`
` + r.text),
								this.inlineQueue.pop(),
								(this.inlineQueue.at(-1).src = s.text),
								(l = s))
							: (t.push(r), (l = r)),
							(n = a.length !== e.length),
							(e = e.substring(r.raw.length)));
						continue;
					}
					if ((r = this.tokenizer.text(e))) {
						e = e.substring(r.raw.length);
						let n = t.at(-1);
						n?.type === "text"
							? ((n.raw +=
									(n.raw.endsWith(`
`)
										? ""
										: `
`) + r.raw),
								(n.text +=
									`
` + r.text),
								this.inlineQueue.pop(),
								(this.inlineQueue.at(-1).src = n.text))
							: t.push(r);
						continue;
					}
					if (e) {
						this.#e(e.charCodeAt(0));
						break;
					}
				}
				return ((this.state.top = !0), (this.state.lastToken = r), t);
			},
		});
	}
});
/** @line 76 */
(function We(a3, e = false) {
	let t;
	for (let n = 0; n < a3.length; n++) {
		let r = a3[n],
			s = r;
		if (r.type === "codespan" || r.type === "escape" || (e && r.type === "text")) {
			let i = S(r.text, true);
			i !== r.text && (s = { ...r, text: i });
		} else if (r.type === "link" && r.autolink) {
			let i = S(r.text, true),
				o = r.tokens,
				l =
					o &&
					(o.length === 1 && o[0].type === "text" && o[0].text === r.text
						? i !== r.text
							? [{ ...o[0], text: i }]
							: o
						: We(o, true));
			(i !== r.text || l !== o) && (s = l !== o ? { ...r, text: i, tokens: l } : { ...r, text: i });
		} else if ("tokens" in r && r.tokens) {
			let i = We(r.tokens, e);
			i !== r.tokens && (s = { ...r, tokens: i });
		}
		s !== r ? (t || (t = a3.slice(0, n)), t.push(s)) : t && t.push(r);
	}
	return t || a3;
});
/** @line 76 */
(function Ae(n, e = !1) {
	let t;
	for (let r = 0; r < n.length; r++) {
		let s = n[r],
			l = s;
		if (s.type === "codespan" || s.type === "escape" || (e && s.type === "text")) {
			let i = T(s.text, !0);
			i !== s.text && (l = { ...s, text: i });
		} else if (s.type === "link" && s.autolink) {
			let i = T(s.text, !0),
				o = s.tokens,
				a =
					o &&
					(o.length === 1 && o[0].type === "text" && o[0].text === s.text
						? i !== s.text
							? [{ ...o[0], text: i }]
							: o
						: Ae(o, !0));
			(i !== s.text || a !== o) && (l = a !== o ? { ...s, text: i, tokens: a } : { ...s, text: i });
		} else if ("tokens" in s && s.tokens) {
			let i = Ae(s.tokens, e);
			i !== s.tokens && (l = { ...s, tokens: i });
		}
		l !== s ? (t || (t = n.slice(0, r)), t.push(l)) : t && t.push(s);
	}
	return t || n;
});
/** @line 76 */
({
	method({ text: e, lang: t, escaped: n }) {
		let r = (t || "").trim().match(O.notSpaceStart)?.[0],
			s = e
				? e.replace(O.endingNewline, "") +
					`
`
				: "";
		return r
			? '<pre><code class="language-' +
					S(r) +
					'">' +
					(n ? s : S(s, true)) +
					`</code></pre>
`
			: "<pre><code>" +
					(n ? s : S(s, true)) +
					`</code></pre>
`;
	},
});
/** @line 76 */
({
	method({ text: n, lang: e, escaped: t }) {
		let r = (e || "").trim().match(w.notSpaceStart)?.[0],
			s = n
				? n.replace(w.endingNewline, "") +
					`
`
				: "";
		return r
			? '<pre><code class="language-' +
					T(r) +
					'">' +
					(t ? s : T(s, !0)) +
					`</code></pre>
`
			: "<pre><code>" +
					(t ? s : T(s, !0)) +
					`</code></pre>
`;
	},
});
/** @line 76 */
(class {
	#e;
	static {
		({
			method(e) {
				if (!e.includes("[")) return false;
				let t = this.tokenizer.rules.inline.link;
				for (let n of e.matchAll(this.tokenizer.rules.inline.blockSkip))
					if (t.test(n[0]) && e.charAt(n.index - 1) !== "!") return true;
				for (let n of e.matchAll(this.tokenizer.rules.inline.reflinkSearch)) {
					let r = n[0],
						s = r.lastIndexOf("[");
					if (
						!(
							r.charAt(0) === "!" ||
							!Object.hasOwn(this.tokens.links, ae(r.slice(s + 1, -1), this.options.pedantic))
						) &&
						!(s > 1 && this.#e(r.slice(1, s - 1)))
					)
						return true;
				}
				return false;
			},
		});
	}
});
/** @line 76 */
(class {
	#e;
	static {
		({
			method(e) {
				if (!e.includes("[")) return !1;
				let t = this.tokenizer.rules.inline.link;
				for (let r of e.matchAll(this.tokenizer.rules.inline.blockSkip))
					if (t.test(r[0]) && e.charAt(r.index - 1) !== "!") return !0;
				for (let r of e.matchAll(this.tokenizer.rules.inline.reflinkSearch)) {
					let s = r[0],
						l = s.lastIndexOf("[");
					if (
						!(
							s.charAt(0) === "!" ||
							!Object.hasOwn(this.tokens.links, ue(s.slice(l + 1, -1), this.options.pedantic))
						) &&
						!(l > 1 && this.#e(s.slice(1, l - 1)))
					)
						return !0;
				}
				return !1;
			},
		});
	}
});
/** @line 76 */
(class {
	#e;
	#s;
	static {
		({
			method(e) {
				let t = e;
				if (this.tokens.links && e.includes("[")) {
					let n = this.tokenizer.rules.inline.reflinkSearch,
						r = (s) => {
							let i = s.lastIndexOf("[");
							if (!Object.hasOwn(this.tokens.links, ae(s.slice(i + 1, -1), this.options.pedantic)))
								return s;
							if (i > 1 && s.charAt(0) !== "!") {
								let o = s.slice(1, i - 1);
								if (this.#e(o))
									return "[" + o.replace(n, r) + "][" + "a".repeat(s.length - i - 2) + "]";
							}
							return "[" + "a".repeat(s.length - 2) + "]";
						};
					t = t.replace(n, r);
				}
				return (
					(t = t.replace(this.tokenizer.rules.inline.anyPunctuationOutsideCode, (n, r, s) =>
						s
							? "+".repeat(n.length)
							: r
								? r + n.slice(r.length, -r.length).replaceAll("`", "+") + r
								: n,
					)),
					(t = this.#s(t, e)),
					(t = this.options.hooks?.emStrongMask?.call({ lexer: this }, t) ?? t),
					t
				);
			},
		});
	}
});
/** @line 76 */
(n, r, s) =>
	s ? "+".repeat(n.length) : r ? r + n.slice(r.length, -r.length).replaceAll("`", "+") + r : n;
/** @line 76 */
(class {
	#e;
	static {
		(s) => {
			let i = s.lastIndexOf("[");
			if (!Object.hasOwn(this.tokens.links, ae(s.slice(i + 1, -1), this.options.pedantic)))
				return s;
			if (i > 1 && s.charAt(0) !== "!") {
				let o = s.slice(1, i - 1);
				if (this.#e(o)) return "[" + o.replace(n, r) + "][" + "a".repeat(s.length - i - 2) + "]";
			}
			return "[" + "a".repeat(s.length - 2) + "]";
		};
	}
});
/** @line 76 */
(class {
	#t;
	static {
		(t) => {
			let r = t.lastIndexOf("[");
			if (!Object.hasOwn(this.tokens.links, eH(t.slice(r + 1, -1), this.options.pedantic)))
				return t;
			if (r > 1 && "!" !== t.charAt(0)) {
				let s = t.slice(1, r - 1);
				if (this.#t(s)) return "[" + s.replace(e, n) + "][" + "a".repeat(t.length - r - 2) + "]";
			}
			return "[" + "a".repeat(t.length - 2) + "]";
		};
	}
});
/** @line 76 */
(class {
	#t;
	static {
		({
			method(e, t = []) {
				this.tokenizer.lexer = this;
				let n = this.state.linkParenPossible;
				this.state.linkParenPossible = e.includes(")");
				try {
					return this.#t(e, t);
				} finally {
					this.state.linkParenPossible = n;
				}
			},
		});
	}
});
/** @line 76 */
(class {
	#n;
	static {
		({
			method(e, t = []) {
				this.tokenizer.lexer = this;
				let n = this.state.linkParenPossible;
				this.state.linkParenPossible = e.includes(")");
				try {
					return this.#n(e, t);
				} finally {
					this.state.linkParenPossible = n;
				}
			},
		});
	}
});
/** @line 76 */
(class {
	#r;
	static {
		({
			method(e, t, n) {
				let r =
						this.tokenizer.url === L.prototype.url &&
						this.tokenizer.inlineText === L.prototype.inlineText &&
						ht(this.tokenizer.rules.inline),
					s = e.length,
					i = r && e.includes("@") ? e.matchAll(r.bare) : void 0,
					o = i?.next().value,
					l = false,
					c = "",
					p = 1 / 0;
				for (; e;) {
					if (e.length < p) p = e.length;
					else {
						this.#r(e.charCodeAt(0));
						break;
					}
					(l || (c = ""), (l = false));
					let u;
					if (
						this.options.extensions?.inline?.some((h) =>
							(u = h.call({ lexer: this }, e, n))
								? ((e = e.substring(u.raw.length)), n.push(u), true)
								: false,
						)
					)
						continue;
					if ((u = this.tokenizer.escape(e))) {
						((e = e.substring(u.raw.length)), n.push(u));
						continue;
					}
					if ((u = this.tokenizer.tag(e))) {
						((e = e.substring(u.raw.length)), n.push(u));
						continue;
					}
					if ((u = this.tokenizer.link(e))) {
						((e = e.substring(u.raw.length)), n.push(u));
						continue;
					}
					if ((u = this.tokenizer.reflink(e, this.tokens.links))) {
						e = e.substring(u.raw.length);
						let h = n.at(-1);
						u.type === "text" && h?.type === "text"
							? ((h.raw += u.raw), (h.text += u.text))
							: n.push(u);
						continue;
					}
					let x = e[0];
					if (x === "*" || x === "_") {
						let h = t.length - e.length;
						if (Re(this.tokenizer, t, x) <= h) {
							let d = 1;
							for (; d < e.length && e.charCodeAt(d) === x.charCodeAt(0);) d++;
							let m = e.substring(0, d),
								w = n.at(-1);
							(w?.type === "text" && !!w.escaped === this.state.inRawBlock
								? ((w.raw += m), (w.text += m))
								: n.push({ type: "text", raw: m, text: m, escaped: this.state.inRawBlock }),
								(e = e.substring(d)),
								(c = x),
								(l = true));
							continue;
						}
					} else if (x === "~") {
						let h = t.length - e.length;
						if (Oe(this.tokenizer, t) <= h) {
							let d = 1;
							for (; d < e.length && e.charCodeAt(d) === 126;) d++;
							let m = e.substring(0, d),
								w = n.at(-1);
							(w?.type === "text" && !!w.escaped === this.state.inRawBlock
								? ((w.raw += m), (w.text += m))
								: n.push({ type: "text", raw: m, text: m, escaped: this.state.inRawBlock }),
								(e = e.substring(d)),
								(c = x),
								(l = true));
							continue;
						}
					}
					if ((u = this.tokenizer.emStrong(e, t, c))) {
						((e = e.substring(u.raw.length)), n.push(u));
						continue;
					}
					if ((u = this.tokenizer.codespan(e))) {
						((e = e.substring(u.raw.length)), n.push(u));
						continue;
					}
					if ((u = this.tokenizer.br(e))) {
						((e = e.substring(u.raw.length)), n.push(u));
						continue;
					}
					if ((u = this.tokenizer.del(e, t, c))) {
						((e = e.substring(u.raw.length)), n.push(u));
						continue;
					}
					if ((u = this.tokenizer.autolink(e))) {
						((e = e.substring(u.raw.length)), n.push(u));
						continue;
					}
					let b = 1 / 0,
						f = 1 / 0;
					if (i && !this.state.inLink) {
						let h = s - e.length;
						for (; o && o.index + o[0].length <= h;) o = i.next().value;
						o && ((b = o.index + o[1].length - h), (f = o.index + o[0].length - h));
					}
					if (
						!this.state.inLink &&
						(!r || b <= 0 || r.urlStart.test(e)) &&
						(u = this.tokenizer.url(e))
					) {
						((e = e.substring(u.raw.length)), n.push(u));
						continue;
					}
					let k = e;
					if (this.options.extensions?.startInline) {
						let h = 1 / 0,
							R = e.slice(1),
							d;
						(this.options.extensions.startInline.forEach((m) => {
							((d = m.call({ lexer: this }, R)),
								typeof d == "number" && d >= 0 && (h = Math.min(h, d)));
						}),
							h < 1 / 0 && h >= 0 && (k = e.substring(0, h + 1)));
					}
					if (
						(b > 0 && f < k.length && (k = k.slice(0, b)),
						(u = r ? ve(k, r.text, this.state.inRawBlock) : this.tokenizer.inlineText(k)),
						u)
					) {
						if (((e = e.substring(u.raw.length)), u.raw.slice(-1) !== "_")) {
							let R = u.raw,
								d = R.charCodeAt(R.length - 1);
							c =
								d >= 56320 &&
								d <= 57343 &&
								R.length >= 2 &&
								R.charCodeAt(R.length - 2) >= 55296 &&
								R.charCodeAt(R.length - 2) <= 56319
									? R.slice(-2)
									: R.slice(-1);
						}
						l = true;
						let h = n.at(-1);
						h?.type === "text" ? ((h.raw += u.raw), (h.text += u.text)) : n.push(u);
						continue;
					}
					if (e) {
						this.#r(e.charCodeAt(0));
						break;
					}
				}
				return n;
			},
		});
	}
});
/** @line 76 */
(class {
	#r;
	static {
		({
			method(e, t, r) {
				let s =
						this.tokenizer.url === v.prototype.url &&
						this.tokenizer.inlineText === v.prototype.inlineText &&
						$n(this.tokenizer.rules.inline),
					l = e.length,
					i = s && e.includes("@") ? e.matchAll(s.bare) : void 0,
					o = i?.next().value,
					a = !1,
					u = "",
					c = 1 / 0;
				for (; e;) {
					if (e.length < c) c = e.length;
					else {
						this.#r(e.charCodeAt(0));
						break;
					}
					(a || (u = ""), (a = !1));
					let h;
					if (
						this.options.extensions?.inline?.some((b) =>
							(h = b.call({ lexer: this }, e, r))
								? ((e = e.substring(h.raw.length)), r.push(h), !0)
								: !1,
						)
					)
						continue;
					if ((h = this.tokenizer.escape(e))) {
						((e = e.substring(h.raw.length)), r.push(h));
						continue;
					}
					if ((h = this.tokenizer.tag(e))) {
						((e = e.substring(h.raw.length)), r.push(h));
						continue;
					}
					if ((h = this.tokenizer.link(e))) {
						((e = e.substring(h.raw.length)), r.push(h));
						continue;
					}
					if ((h = this.tokenizer.reflink(e, this.tokens.links))) {
						e = e.substring(h.raw.length);
						let b = r.at(-1);
						h.type === "text" && b?.type === "text"
							? ((b.raw += h.raw), (b.text += h.text))
							: r.push(h);
						continue;
					}
					let d = e[0];
					if (d === "*" || d === "_") {
						let b = t.length - e.length;
						if (ft(this.tokenizer, t, d) <= b) {
							let p = 1;
							for (; p < e.length && e.charCodeAt(p) === d.charCodeAt(0);) p++;
							let x = e.substring(0, p),
								S = r.at(-1);
							(S?.type === "text" && !!S.escaped === this.state.inRawBlock
								? ((S.raw += x), (S.text += x))
								: r.push({ type: "text", raw: x, text: x, escaped: this.state.inRawBlock }),
								(e = e.substring(p)),
								(u = d),
								(a = !0));
							continue;
						}
					} else if (d === "~") {
						let b = t.length - e.length;
						if (dt(this.tokenizer, t) <= b) {
							let p = 1;
							for (; p < e.length && e.charCodeAt(p) === 126;) p++;
							let x = e.substring(0, p),
								S = r.at(-1);
							(S?.type === "text" && !!S.escaped === this.state.inRawBlock
								? ((S.raw += x), (S.text += x))
								: r.push({ type: "text", raw: x, text: x, escaped: this.state.inRawBlock }),
								(e = e.substring(p)),
								(u = d),
								(a = !0));
							continue;
						}
					}
					if ((h = this.tokenizer.emStrong(e, t, u))) {
						((e = e.substring(h.raw.length)), r.push(h));
						continue;
					}
					if ((h = this.tokenizer.codespan(e))) {
						((e = e.substring(h.raw.length)), r.push(h));
						continue;
					}
					if ((h = this.tokenizer.br(e))) {
						((e = e.substring(h.raw.length)), r.push(h));
						continue;
					}
					if ((h = this.tokenizer.del(e, t, u))) {
						((e = e.substring(h.raw.length)), r.push(h));
						continue;
					}
					if ((h = this.tokenizer.autolink(e))) {
						((e = e.substring(h.raw.length)), r.push(h));
						continue;
					}
					let f = 1 / 0,
						g = 1 / 0;
					if (i && !this.state.inLink) {
						let b = l - e.length;
						for (; o && o.index + o[0].length <= b;) o = i.next().value;
						o && ((f = o.index + o[1].length - b), (g = o.index + o[0].length - b));
					}
					if (
						!this.state.inLink &&
						(!s || f <= 0 || s.urlStart.test(e)) &&
						(h = this.tokenizer.url(e))
					) {
						((e = e.substring(h.raw.length)), r.push(h));
						continue;
					}
					let m = e;
					if (this.options.extensions?.startInline) {
						let b = 1 / 0,
							p = e.slice(1),
							x;
						(this.options.extensions.startInline.forEach((S) => {
							((x = S.call({ lexer: this }, p)),
								typeof x == "number" && x >= 0 && (b = Math.min(b, x)));
						}),
							b < 1 / 0 && b >= 0 && (m = e.substring(0, b + 1)));
					}
					if (
						(f > 0 && g < m.length && (m = m.slice(0, f)),
						(h = s ? xt(m, s.text, this.state.inRawBlock) : this.tokenizer.inlineText(m)),
						h)
					) {
						if (((e = e.substring(h.raw.length)), h.raw.slice(-1) !== "_")) {
							let p = h.raw,
								x = p.charCodeAt(p.length - 1);
							u =
								x >= 56320 &&
								x <= 57343 &&
								p.length >= 2 &&
								p.charCodeAt(p.length - 2) >= 55296 &&
								p.charCodeAt(p.length - 2) <= 56319
									? p.slice(-2)
									: p.slice(-1);
						}
						a = !0;
						let b = r.at(-1);
						b?.type === "text" ? ((b.raw += h.raw), (b.text += h.text)) : r.push(h);
						continue;
					}
					if (e) {
						this.#r(e.charCodeAt(0));
						break;
					}
				}
				return r;
			},
		});
	}
});
/** @line 76 */
({
	method(e, t) {
		let { blockSkip: n, tag: r, autolink: s } = this.tokenizer.rules.inline,
			i = "",
			o = 0,
			l,
			c = t.lastIndexOf(">"),
			p;
		for (n.lastIndex = 0; (l = n.exec(e));) {
			let u = l.index + (l[2] ? l[2].length : 0),
				x = l.index + l[0].length;
			if (e.charAt(u) === "<") {
				if (
					(l[0] === "<" &&
						(p ??= [t.lastIndexOf("-->"), t.lastIndexOf("?>"), t.lastIndexOf("]]>")]),
					u > c ||
						(p &&
							l[0] === "<" &&
							((t.startsWith("<!--", u) && p[0] < u) ||
								(t.startsWith("<?", u) && p[1] < u) ||
								(t.startsWith("<![CDATA[", u) && p[2] < u))))
				) {
					n.lastIndex = u + 1;
					continue;
				}
				let b = t.slice(u),
					f = r.exec(b) || s.exec(b);
				if (!f) {
					n.lastIndex = u + 1;
					continue;
				}
				((x = u + f[0].length), (n.lastIndex = x));
			}
			((i += e.slice(o, u) + "[" + "a".repeat(x - u - 2) + "]"), (o = x));
		}
		return i + e.slice(o);
	},
});
/** @line 76 */
(class {
	#i;
	#n;
	static {
		({
			method(e, t) {
				let n = e.includes("*") || e.includes("_") || e.includes("~"),
					r =
						n ||
						this.options.hooks?.emStrongMask ||
						this.tokenizer.emStrong !== L.prototype.emStrong ||
						this.tokenizer.del !== L.prototype.del
							? this.#i(e)
							: e;
				if (!n) return this.#n(e, r, t);
				kt(this.tokenizer, r);
				try {
					return this.#n(e, r, t);
				} finally {
					xt(this.tokenizer);
				}
			},
		});
	}
});
/** @line 83 */
({
	method(e) {
		let t = e.ordered,
			n = e.start,
			r = "";
		for (let o = 0; o < e.items.length; o++) {
			let l = e.items[o];
			r += this.listitem(l);
		}
		let s = t ? "ol" : "ul",
			i = t && n !== 1 ? ' start="' + n + '"' : "";
		return (
			"<" +
			s +
			i +
			`>
` +
			r +
			"</" +
			s +
			`>
`
		);
	},
});
/** @line 83 */
({
	method(e) {
		let t = e.ordered,
			n = e.start,
			r = "";
		for (let t = 0; t < e.items.length; t++) {
			let n = e.items[t];
			r += this.listitem(n);
		}
		let s = t ? "ol" : "ul";
		return (
			"<" +
			s +
			(t && 1 !== n ? ' start="' + n + '"' : "") +
			`>
` +
			r +
			"</" +
			s +
			`>
`
		);
	},
});
/** @line 87 */
({
	method(e) {
		let t = "",
			n = "";
		for (let s = 0; s < e.header.length; s++) n += this.tablecell(e.header[s]);
		t += this.tablerow({ text: n });
		let r = "";
		for (let s = 0; s < e.rows.length; s++) {
			let i = e.rows[s];
			n = "";
			for (let o = 0; o < i.length; o++) n += this.tablecell(i[o]);
			r += this.tablerow({ text: n });
		}
		return (
			r && (r = `<tbody>${r}</tbody>`),
			`<table>
<thead>
` +
				t +
				`</thead>
` +
				r +
				`</table>
`
		);
	},
});
/** @line 93 */
({
	method(e) {
		let t = this.parser.parseInline(e.tokens),
			n = e.header ? "th" : "td";
		return (
			(e.align ? `<${n} align="${e.align}">` : `<${n}>`) +
			t +
			`</${n}>
`
		);
	},
});
/** @line 94 */
({
	method({ href: e, title: t, text: n, tokens: r }) {
		r && (n = this.parser.parseInline(We(r), this.parser.textRenderer));
		let s = He(e);
		if (s === null) return S(n);
		e = s;
		let i = `<img src="${S(e)}" alt="${S(n)}"`;
		return (t && (i += ` title="${S(t)}"`), (i += ">"), i);
	},
});
/** @line 94 */
({
	method({ href: e, title: t, text: n, tokens: r, autolink: s }) {
		let i = s ? S(n, true) : this.parser.parseInline(r),
			o = He(e);
		if (o === null) return i;
		e = S(o, s);
		let l = '<a href="' + e + '"';
		return (t && (l += ' title="' + S(t) + '"'), (l += ">" + i + "</a>"), l);
	},
});
/** @line 94 */
({
	method({ href: n, title: e, text: t, tokens: r, autolink: s }) {
		let l = s ? T(t, !0) : this.parser.parseInline(r),
			i = Ne(n);
		if (i === null) return l;
		n = T(i, s);
		let o = '<a href="' + n + '"';
		return (e && (o += ' title="' + T(e) + '"'), (o += ">" + l + "</a>"), o);
	},
});
/** @line 94 */
({
	method({ href: e, title: t, text: n, tokens: r, autolink: s }) {
		let l = s ? eO(n, !0) : this.parser.parseInline(r),
			i = eZ(e);
		if (null === i) return l;
		let a = '<a href="' + (e = eO(i, s)) + '"';
		return (t && (a += ' title="' + eO(t) + '"'), (a += ">" + l + "</a>"));
	},
});
/** @line 94 */
({
	method(e) {
		return "tokens" in e && e.tokens
			? this.parser.parseInline(e.tokens)
			: "escaped" in e && e.escaped
				? e.text
				: S(e.text);
	},
});
/** @line 95 */
(function X(a3, e) {
	if (Array.isArray(e)) for (let t = 0; t < e.length; t++) a3.push(e[t]);
	else a3.push(e);
});
/** @line 95 */
({
	method(e) {
		((this.options = e || E),
			(this.options.renderer = this.options.renderer || new j()),
			(this.renderer = this.options.renderer),
			(this.renderer.options = this.options),
			(this.renderer.parser = this),
			(this.textRenderer = new F()),
			(this.textRenderer.parser = this));
	},
});
/** @line 95 */
({
	method(e, t) {
		return (n) => {
			let r = n instanceof Error ? n : new Error(String(n)),
				s =
					r.message +
					`
Please report this to https://github.com/markedjs/marked.`;
			if (e) {
				let i = "<p>An error occurred:</p><pre>" + S(s, true) + "</pre>";
				return t ? Promise.resolve(i) : i;
			}
			try {
				r.message = s;
			} catch {}
			if (t) return Promise.reject(r);
			throw r;
		};
	},
});
/** @line 95 */
({
	method(n, e) {
		return (t) => {
			let r = t instanceof Error ? t : new Error(String(t)),
				s =
					r.message +
					`
Please report this to https://github.com/markedjs/marked.`;
			if (n) {
				let l = "<p>An error occurred:</p><pre>" + T(s, !0) + "</pre>";
				return e ? Promise.resolve(l) : l;
			}
			try {
				r.message = s;
			} catch {}
			if (e) return Promise.reject(r);
			throw r;
		};
	},
});
/** @line 95 */
(n) => {
	let r = n instanceof Error ? n : new Error(String(n)),
		s =
			r.message +
			`
Please report this to https://github.com/markedjs/marked.`;
	if (e) {
		let i = "<p>An error occurred:</p><pre>" + S(s, true) + "</pre>";
		return t ? Promise.resolve(i) : i;
	}
	try {
		r.message = s;
	} catch {}
	if (t) return Promise.reject(r);
	throw r;
};
/** @line 95 */
(t) => {
	let r = t instanceof Error ? t : new Error(String(t)),
		s =
			r.message +
			`
Please report this to https://github.com/markedjs/marked.`;
	if (n) {
		let l = "<p>An error occurred:</p><pre>" + T(s, !0) + "</pre>";
		return e ? Promise.resolve(l) : l;
	}
	try {
		r.message = s;
	} catch {}
	if (e) return Promise.reject(r);
	throw r;
};
/** @line 95 */
(n) => {
	let r = n instanceof Error ? n : Error(String(n)),
		s =
			r.message +
			`
Please report this to https://github.com/markedjs/marked.`;
	if (e) {
		let e = "<p>An error occurred:</p><pre>" + eO(s, !0) + "</pre>";
		return t ? Promise.resolve(e) : e;
	}
	try {
		r.message = s;
	} catch {}
	if (t) return Promise.reject(r);
	throw r;
};
/** @line 95 */
({
	method(e) {
		this.renderer.parser = this;
		let t = "";
		for (let n = 0; n < e.length; n++) {
			let r = e[n],
				s = this.options.extensions?.renderers;
			if (s && Object.hasOwn(s, r.type) && s[r.type]) {
				let o = r,
					l = s[o.type].call({ parser: this }, o);
				if (
					l !== false ||
					![
						"space",
						"hr",
						"heading",
						"code",
						"table",
						"blockquote",
						"list",
						"checkbox",
						"html",
						"def",
						"paragraph",
						"text",
					].includes(o.type)
				) {
					t += l === false ? "" : (l ?? "");
					continue;
				}
			}
			let i = r;
			switch (i.type) {
				case "space": {
					t += this.renderer.space(i);
					break;
				}
				case "hr": {
					t += this.renderer.hr(i);
					break;
				}
				case "heading": {
					t += this.renderer.heading(i);
					break;
				}
				case "code": {
					t += this.renderer.code(i);
					break;
				}
				case "table": {
					t += this.renderer.table(i);
					break;
				}
				case "blockquote": {
					t += this.renderer.blockquote(i);
					break;
				}
				case "list": {
					t += this.renderer.list(i);
					break;
				}
				case "checkbox": {
					t += this.renderer.checkbox(i);
					break;
				}
				case "html": {
					t += this.renderer.html(i);
					break;
				}
				case "def": {
					t += this.renderer.def(i);
					break;
				}
				case "paragraph": {
					t += this.renderer.paragraph(i);
					break;
				}
				case "text": {
					t += this.renderer.text(i);
					break;
				}
				default: {
					let o = 'Token with "' + i.type + '" type was not found.';
					if (this.options.silent) return (console.error(o), "");
					throw new Error(o);
				}
			}
		}
		return t;
	},
});
/** @line 95 */
({
	method(e) {
		this.renderer.parser = this;
		let t = "";
		for (let r = 0; r < e.length; r++) {
			let s = e[r],
				l = this.options.extensions?.renderers;
			if (l && Object.hasOwn(l, s.type) && l[s.type]) {
				let o = s,
					a = l[o.type].call({ parser: this }, o);
				if (
					a !== !1 ||
					![
						"space",
						"hr",
						"heading",
						"code",
						"table",
						"blockquote",
						"list",
						"checkbox",
						"html",
						"def",
						"paragraph",
						"text",
					].includes(o.type)
				) {
					t += a === !1 ? "" : (a ?? "");
					continue;
				}
			}
			let i = s;
			switch (i.type) {
				case "space": {
					t += this.renderer.space(i);
					break;
				}
				case "hr": {
					t += this.renderer.hr(i);
					break;
				}
				case "heading": {
					t += this.renderer.heading(i);
					break;
				}
				case "code": {
					t += this.renderer.code(i);
					break;
				}
				case "table": {
					t += this.renderer.table(i);
					break;
				}
				case "blockquote": {
					t += this.renderer.blockquote(i);
					break;
				}
				case "list": {
					t += this.renderer.list(i);
					break;
				}
				case "checkbox": {
					t += this.renderer.checkbox(i);
					break;
				}
				case "html": {
					t += this.renderer.html(i);
					break;
				}
				case "def": {
					t += this.renderer.def(i);
					break;
				}
				case "paragraph": {
					t += this.renderer.paragraph(i);
					break;
				}
				case "text": {
					t += this.renderer.text(i);
					break;
				}
				default: {
					let o = 'Token with "' + i.type + '" type was not found.';
					if (this.options.silent) return (console.error(o), "");
					throw new Error(o);
				}
			}
		}
		return t;
	},
});
/** @line 95 */
({
	method(e) {
		this.renderer.parser = this;
		let t = "";
		for (let n = 0; n < e.length; n++) {
			let r = e[n],
				s = this.options.extensions?.renderers;
			if (s && Object.hasOwn(s, r.type) && s[r.type]) {
				let e = s[r.type].call({ parser: this }, r);
				if (
					!1 !== e ||
					![
						"space",
						"hr",
						"heading",
						"code",
						"table",
						"blockquote",
						"list",
						"checkbox",
						"html",
						"def",
						"paragraph",
						"text",
					].includes(r.type)
				) {
					t += !1 === e ? "" : (e ?? "");
					continue;
				}
			}
			switch (r.type) {
				case "space":
					t += this.renderer.space(r);
					break;
				case "hr":
					t += this.renderer.hr(r);
					break;
				case "heading":
					t += this.renderer.heading(r);
					break;
				case "code":
					t += this.renderer.code(r);
					break;
				case "table":
					t += this.renderer.table(r);
					break;
				case "blockquote":
					t += this.renderer.blockquote(r);
					break;
				case "list":
					t += this.renderer.list(r);
					break;
				case "checkbox":
					t += this.renderer.checkbox(r);
					break;
				case "html":
					t += this.renderer.html(r);
					break;
				case "def":
					t += this.renderer.def(r);
					break;
				case "paragraph":
					t += this.renderer.paragraph(r);
					break;
				case "text":
					t += this.renderer.text(r);
					break;
				default: {
					let e = 'Token with "' + r.type + '" type was not found.';
					if (this.options.silent) return (console.error(e), "");
					throw Error(e);
				}
			}
		}
		return t;
	},
});
/** @line 95 */
({
	method(e, t = this.renderer) {
		t.parser = this;
		let n = "";
		for (let r = 0; r < e.length; r++) {
			let s = e[r],
				i = this.options.extensions?.renderers;
			if (i && Object.hasOwn(i, s.type) && i[s.type]) {
				let l = i[s.type].call({ parser: this }, s);
				if (
					l !== false ||
					![
						"escape",
						"html",
						"link",
						"image",
						"checkbox",
						"strong",
						"em",
						"codespan",
						"br",
						"del",
						"text",
					].includes(s.type)
				) {
					n += l === false ? "" : (l ?? "");
					continue;
				}
			}
			let o = s;
			switch (o.type) {
				case "escape": {
					n += t.text(o);
					break;
				}
				case "html": {
					n += t.html(o);
					break;
				}
				case "link": {
					n += t.link(o);
					break;
				}
				case "image": {
					n += t.image(o);
					break;
				}
				case "checkbox": {
					n += t.checkbox(o);
					break;
				}
				case "strong": {
					n += t.strong(o);
					break;
				}
				case "em": {
					n += t.em(o);
					break;
				}
				case "codespan": {
					n += t.codespan(o);
					break;
				}
				case "br": {
					n += t.br(o);
					break;
				}
				case "del": {
					n += t.del(o);
					break;
				}
				case "text": {
					n += t.text(o);
					break;
				}
				default: {
					let l = 'Token with "' + o.type + '" type was not found.';
					if (this.options.silent) return (console.error(l), "");
					throw new Error(l);
				}
			}
		}
		return n;
	},
});
/** @line 95 */
({
	method(e, t = this.renderer) {
		t.parser = this;
		let r = "";
		for (let s = 0; s < e.length; s++) {
			let l = e[s],
				i = this.options.extensions?.renderers;
			if (i && Object.hasOwn(i, l.type) && i[l.type]) {
				let a = i[l.type].call({ parser: this }, l);
				if (
					a !== !1 ||
					![
						"escape",
						"html",
						"link",
						"image",
						"checkbox",
						"strong",
						"em",
						"codespan",
						"br",
						"del",
						"text",
					].includes(l.type)
				) {
					r += a === !1 ? "" : (a ?? "");
					continue;
				}
			}
			let o = l;
			switch (o.type) {
				case "escape": {
					r += t.text(o);
					break;
				}
				case "html": {
					r += t.html(o);
					break;
				}
				case "link": {
					r += t.link(o);
					break;
				}
				case "image": {
					r += t.image(o);
					break;
				}
				case "checkbox": {
					r += t.checkbox(o);
					break;
				}
				case "strong": {
					r += t.strong(o);
					break;
				}
				case "em": {
					r += t.em(o);
					break;
				}
				case "codespan": {
					r += t.codespan(o);
					break;
				}
				case "br": {
					r += t.br(o);
					break;
				}
				case "del": {
					r += t.del(o);
					break;
				}
				case "text": {
					r += t.text(o);
					break;
				}
				default: {
					let a = 'Token with "' + o.type + '" type was not found.';
					if (this.options.silent) return (console.error(a), "");
					throw new Error(a);
				}
			}
		}
		return r;
	},
});
/** @line 95 */
({
	method(e, t = this.renderer) {
		t.parser = this;
		let n = "";
		for (let r = 0; r < e.length; r++) {
			let s = e[r],
				l = this.options.extensions?.renderers;
			if (l && Object.hasOwn(l, s.type) && l[s.type]) {
				let e = l[s.type].call({ parser: this }, s);
				if (
					!1 !== e ||
					![
						"escape",
						"html",
						"link",
						"image",
						"checkbox",
						"strong",
						"em",
						"codespan",
						"br",
						"del",
						"text",
					].includes(s.type)
				) {
					n += !1 === e ? "" : (e ?? "");
					continue;
				}
			}
			switch (s.type) {
				case "escape":
				case "text":
					n += t.text(s);
					break;
				case "html":
					n += t.html(s);
					break;
				case "link":
					n += t.link(s);
					break;
				case "image":
					n += t.image(s);
					break;
				case "checkbox":
					n += t.checkbox(s);
					break;
				case "strong":
					n += t.strong(s);
					break;
				case "em":
					n += t.em(s);
					break;
				case "codespan":
					n += t.codespan(s);
					break;
				case "br":
					n += t.br(s);
					break;
				case "del":
					n += t.del(s);
					break;
				default: {
					let e = 'Token with "' + s.type + '" type was not found.';
					if (this.options.silent) return (console.error(e), "");
					throw Error(e);
				}
			}
		}
		return n;
	},
});
/** @line 95 */
(class {
	#n;
	#e;
	static {
		({
			method(e) {
				return (n, r) => {
					let s = { ...r },
						i = { ...this.defaults, ...s },
						o = this.#n(!!i.silent, !!i.async);
					if (this.defaults.async === true && s.async === false)
						return o(
							new Error(
								"marked(): The async option was set to true by an extension. Remove async: false from the parse options object to return a Promise.",
							),
						);
					if (typeof n > "u" || n === null)
						return o(new Error("marked(): input parameter is undefined or null"));
					if (typeof n != "string")
						return o(
							new Error(
								"marked(): input parameter is of type " +
									Object.prototype.toString.call(n) +
									", string expected",
							),
						);
					if (
						(i.hooks &&
							((i.async || this.#e || i.hooks !== this.defaults.hooks) &&
								Object.getPrototypeOf(i.hooks) === B.prototype &&
								(i.hooks = Object.assign(Object.create(B.prototype), i.hooks)),
							(i.hooks.options = i),
							(i.hooks.block = e)),
						i.async)
					)
						return (async () => {
							let c = i.hooks ? await i.hooks.preprocess(n) : n,
								u = await (i.hooks ? await i.hooks.provideLexer(e) : e ? _.lex : _.lexInline)(c, i),
								x = i.hooks ? await i.hooks.processAllTokens(u) : u;
							i.walkTokens &&
								(await Promise.all(this.walkTokensWithExtensions(x, i.walkTokens, i.extensions)));
							let f = await (
								i.hooks ? await i.hooks.provideParser(e) : e ? I.parse : I.parseInline
							)(x, i);
							return i.hooks ? await i.hooks.postprocess(f) : f;
						})().catch(o);
					let l = i.hooks;
					try {
						l && (this.#e++, (n = l.preprocess(n)));
						let p = (i.hooks ? i.hooks.provideLexer(e) : e ? _.lex : _.lexInline)(n, i);
						(i.hooks && (p = i.hooks.processAllTokens(p)),
							i.walkTokens && this.walkTokensWithExtensions(p, i.walkTokens, i.extensions));
						let x = (i.hooks ? i.hooks.provideParser(e) : e ? I.parse : I.parseInline)(p, i);
						return (i.hooks && (x = i.hooks.postprocess(x)), x);
					} catch (c) {
						return o(c);
					} finally {
						l && this.#e--;
					}
				};
			},
		});
	}
});
/** @line 95 */
(class {
	#n;
	#e;
	static {
		({
			method(n) {
				return (e, t) => {
					let r = { ...t },
						s = { ...this.defaults, ...r },
						l = this.#n(!!s.silent, !!s.async);
					if (this.defaults.async === !0 && r.async === !1)
						return l(
							new Error(
								"marked(): The async option was set to true by an extension. Remove async: false from the parse options object to return a Promise.",
							),
						);
					if (typeof e > "u" || e === null)
						return l(new Error("marked(): input parameter is undefined or null"));
					if (typeof e != "string")
						return l(
							new Error(
								"marked(): input parameter is of type " +
									Object.prototype.toString.call(e) +
									", string expected",
							),
						);
					if (
						(s.hooks &&
							((s.async || this.#e || s.hooks !== this.defaults.hooks) &&
								Object.getPrototypeOf(s.hooks) === N.prototype &&
								(s.hooks = Object.assign(Object.create(N.prototype), s.hooks)),
							(s.hooks.options = s),
							(s.hooks.block = n)),
						s.async)
					)
						return (async () => {
							let o = s.hooks ? await s.hooks.preprocess(e) : e,
								a = await (s.hooks ? await s.hooks.provideLexer(n) : n ? C.lex : C.lexInline)(o, s),
								u = s.hooks ? await s.hooks.processAllTokens(a) : a;
							s.walkTokens &&
								(await Promise.all(this.walkTokensWithExtensions(u, s.walkTokens, s.extensions)));
							let c = await (
								s.hooks ? await s.hooks.provideParser(n) : n ? I.parse : I.parseInline
							)(u, s);
							return s.hooks ? await s.hooks.postprocess(c) : c;
						})().catch(l);
					let i = s.hooks;
					try {
						i && (this.#e++, (e = i.preprocess(e)));
						let o = (s.hooks ? s.hooks.provideLexer(n) : n ? C.lex : C.lexInline)(e, s);
						(s.hooks && (o = s.hooks.processAllTokens(o)),
							s.walkTokens && this.walkTokensWithExtensions(o, s.walkTokens, s.extensions));
						let a = (s.hooks ? s.hooks.provideParser(n) : n ? I.parse : I.parseInline)(o, s);
						return (s.hooks && (a = s.hooks.postprocess(a)), a);
					} catch (o) {
						return l(o);
					} finally {
						i && this.#e--;
					}
				};
			},
		});
	}
});
/** @line 95 */
(class {
	#n;
	#e;
	static {
		(n, r) => {
			let s = { ...r },
				i = { ...this.defaults, ...s },
				o = this.#n(!!i.silent, !!i.async);
			if (this.defaults.async === true && s.async === false)
				return o(
					new Error(
						"marked(): The async option was set to true by an extension. Remove async: false from the parse options object to return a Promise.",
					),
				);
			if (typeof n > "u" || n === null)
				return o(new Error("marked(): input parameter is undefined or null"));
			if (typeof n != "string")
				return o(
					new Error(
						"marked(): input parameter is of type " +
							Object.prototype.toString.call(n) +
							", string expected",
					),
				);
			if (
				(i.hooks &&
					((i.async || this.#e || i.hooks !== this.defaults.hooks) &&
						Object.getPrototypeOf(i.hooks) === B.prototype &&
						(i.hooks = Object.assign(Object.create(B.prototype), i.hooks)),
					(i.hooks.options = i),
					(i.hooks.block = e)),
				i.async)
			)
				return (async () => {
					let c = i.hooks ? await i.hooks.preprocess(n) : n,
						u = await (i.hooks ? await i.hooks.provideLexer(e) : e ? _.lex : _.lexInline)(c, i),
						x = i.hooks ? await i.hooks.processAllTokens(u) : u;
					i.walkTokens &&
						(await Promise.all(this.walkTokensWithExtensions(x, i.walkTokens, i.extensions)));
					let f = await (i.hooks ? await i.hooks.provideParser(e) : e ? I.parse : I.parseInline)(
						x,
						i,
					);
					return i.hooks ? await i.hooks.postprocess(f) : f;
				})().catch(o);
			let l = i.hooks;
			try {
				l && (this.#e++, (n = l.preprocess(n)));
				let p = (i.hooks ? i.hooks.provideLexer(e) : e ? _.lex : _.lexInline)(n, i);
				(i.hooks && (p = i.hooks.processAllTokens(p)),
					i.walkTokens && this.walkTokensWithExtensions(p, i.walkTokens, i.extensions));
				let x = (i.hooks ? i.hooks.provideParser(e) : e ? I.parse : I.parseInline)(p, i);
				return (i.hooks && (x = i.hooks.postprocess(x)), x);
			} catch (c) {
				return o(c);
			} finally {
				l && this.#e--;
			}
		};
	}
});
/** @line 95 */
(class {
	#n;
	#e;
	static {
		(e, t) => {
			let r = { ...t },
				s = { ...this.defaults, ...r },
				l = this.#n(!!s.silent, !!s.async);
			if (this.defaults.async === !0 && r.async === !1)
				return l(
					new Error(
						"marked(): The async option was set to true by an extension. Remove async: false from the parse options object to return a Promise.",
					),
				);
			if (typeof e > "u" || e === null)
				return l(new Error("marked(): input parameter is undefined or null"));
			if (typeof e != "string")
				return l(
					new Error(
						"marked(): input parameter is of type " +
							Object.prototype.toString.call(e) +
							", string expected",
					),
				);
			if (
				(s.hooks &&
					((s.async || this.#e || s.hooks !== this.defaults.hooks) &&
						Object.getPrototypeOf(s.hooks) === N.prototype &&
						(s.hooks = Object.assign(Object.create(N.prototype), s.hooks)),
					(s.hooks.options = s),
					(s.hooks.block = n)),
				s.async)
			)
				return (async () => {
					let o = s.hooks ? await s.hooks.preprocess(e) : e,
						a = await (s.hooks ? await s.hooks.provideLexer(n) : n ? C.lex : C.lexInline)(o, s),
						u = s.hooks ? await s.hooks.processAllTokens(a) : a;
					s.walkTokens &&
						(await Promise.all(this.walkTokensWithExtensions(u, s.walkTokens, s.extensions)));
					let c = await (s.hooks ? await s.hooks.provideParser(n) : n ? I.parse : I.parseInline)(
						u,
						s,
					);
					return s.hooks ? await s.hooks.postprocess(c) : c;
				})().catch(l);
			let i = s.hooks;
			try {
				i && (this.#e++, (e = i.preprocess(e)));
				let o = (s.hooks ? s.hooks.provideLexer(n) : n ? C.lex : C.lexInline)(e, s);
				(s.hooks && (o = s.hooks.processAllTokens(o)),
					s.walkTokens && this.walkTokensWithExtensions(o, s.walkTokens, s.extensions));
				let a = (s.hooks ? s.hooks.provideParser(n) : n ? I.parse : I.parseInline)(o, s);
				return (s.hooks && (a = s.hooks.postprocess(a)), a);
			} catch (o) {
				return l(o);
			} finally {
				i && this.#e--;
			}
		};
	}
});
/** @line 95 */
(class {
	#s;
	#t;
	static {
		(t, n) => {
			let r = { ...n },
				s = { ...this.defaults, ...r },
				l = this.#s(!!s.silent, !!s.async);
			if (!0 === this.defaults.async && !1 === r.async)
				return l(
					Error(
						"marked(): The async option was set to true by an extension. Remove async: false from the parse options object to return a Promise.",
					),
				);
			if (typeof t > "u" || null === t)
				return l(Error("marked(): input parameter is undefined or null"));
			if ("string" != typeof t)
				return l(
					Error(
						"marked(): input parameter is of type " +
							Object.prototype.toString.call(t) +
							", string expected",
					),
				);
			if (
				(s.hooks &&
					((s.async || this.#t || s.hooks !== this.defaults.hooks) &&
						Object.getPrototypeOf(s.hooks) === e6.prototype &&
						(s.hooks = Object.assign(Object.create(e6.prototype), s.hooks)),
					(s.hooks.options = s),
					(s.hooks.block = e)),
				s.async)
			)
				return (async () => {
					let n = s.hooks ? await s.hooks.preprocess(t) : t,
						r = await (s.hooks ? await s.hooks.provideLexer(e) : e ? e3.lex : e3.lexInline)(n, s),
						l = s.hooks ? await s.hooks.processAllTokens(r) : r;
					s.walkTokens &&
						(await Promise.all(this.walkTokensWithExtensions(l, s.walkTokens, s.extensions)));
					let i = await (s.hooks ? await s.hooks.provideParser(e) : e ? e4.parse : e4.parseInline)(
						l,
						s,
					);
					return s.hooks ? await s.hooks.postprocess(i) : i;
				})().catch(l);
			let i = s.hooks;
			try {
				i && (this.#t++, (t = i.preprocess(t)));
				let n = (s.hooks ? s.hooks.provideLexer(e) : e ? e3.lex : e3.lexInline)(t, s);
				(s.hooks && (n = s.hooks.processAllTokens(n)),
					s.walkTokens && this.walkTokensWithExtensions(n, s.walkTokens, s.extensions));
				let r = (s.hooks ? s.hooks.provideParser(e) : e ? e4.parse : e4.parseInline)(n, s);
				return (s.hooks && (r = s.hooks.postprocess(r)), r);
			} catch (e) {
				return l(e);
			} finally {
				i && this.#t--;
			}
		};
	}
});
/** @line 95 */
async () => {
	let c = i.hooks ? await i.hooks.preprocess(n) : n,
		u = await (i.hooks ? await i.hooks.provideLexer(e) : e ? _.lex : _.lexInline)(c, i),
		x = i.hooks ? await i.hooks.processAllTokens(u) : u;
	i.walkTokens && (await Promise.all(this.walkTokensWithExtensions(x, i.walkTokens, i.extensions)));
	let f = await (i.hooks ? await i.hooks.provideParser(e) : e ? I.parse : I.parseInline)(x, i);
	return i.hooks ? await i.hooks.postprocess(f) : f;
};
/** @line 95 */
({
	method(...e) {
		let t = this.defaults.extensions || {
			renderers: /* @__PURE__ */ Object.create(null),
			childTokens: /* @__PURE__ */ Object.create(null),
		};
		return (
			e.forEach((n) => {
				let r = { ...n };
				if (
					((r.async = this.defaults.async || r.async || false),
					n.extensions &&
						(n.extensions.forEach((s) => {
							if (!s.name) throw new Error("extension name required");
							if ("renderer" in s && s.renderer) {
								let i = s.renderer,
									o = t.renderers[s.name];
								o
									? (t.renderers[s.name] = function (...l) {
											let c = i.apply(this, l);
											return (c === false && (c = o.apply(this, l)), c);
										})
									: (t.renderers[s.name] = i);
							}
							if ("tokenizer" in s && s.tokenizer) {
								if (!s.level || (s.level !== "block" && s.level !== "inline"))
									throw new Error("extension level must be 'block' or 'inline'");
								let i = t[s.level];
								(i ? i.unshift(s.tokenizer) : (t[s.level] = [s.tokenizer]),
									s.start &&
										(s.level === "block"
											? t.startBlock
												? t.startBlock.push(s.start)
												: (t.startBlock = [s.start])
											: s.level === "inline" &&
												(t.startInline
													? t.startInline.push(s.start)
													: (t.startInline = [s.start]))));
							}
							"childTokens" in s && s.childTokens && (t.childTokens[s.name] = s.childTokens);
						}),
						(r.extensions = t)),
					n.renderer)
				) {
					let s = this.defaults.renderer || new j(this.defaults);
					for (let i in n.renderer) {
						if (!(i in s) || i in Object.prototype)
							throw new Error(`renderer '${i}' does not exist`);
						if (In.has(i)) continue;
						let o = i,
							l = n.renderer[o];
						if (l === void 0) continue;
						let c = s[o];
						s[o] = (...p) => {
							let u = l.apply(s, p);
							return (u === false && (u = c.apply(s, p)), u === false ? "" : (u ?? ""));
						};
					}
					r.renderer = s;
				}
				if (n.tokenizer) {
					let s = this.defaults.tokenizer || new L(this.defaults);
					for (let i in n.tokenizer) {
						if (!(i in s) || i in Object.prototype)
							throw new Error(`tokenizer '${i}' does not exist`);
						if (Cn.has(i)) continue;
						let o = i,
							l = n.tokenizer[o];
						if (l === void 0) continue;
						let c = s[o];
						s[o] = (...p) => {
							let u = l.apply(s, p);
							return (u === false && (u = c.apply(s, p)), u);
						};
					}
					r.tokenizer = s;
				}
				if (n.hooks) {
					let s = this.defaults.hooks || new B();
					for (let i in n.hooks) {
						if (!(i in s) || i in Object.prototype) throw new Error(`hook '${i}' does not exist`);
						if ($n.has(i)) continue;
						let o = i,
							l = n.hooks[o];
						if (l === void 0) continue;
						let c = s[o];
						if (B.passThroughHooks.has(i)) {
							let p = B.passThroughHooksRespectAsync.has(i);
							s[o] = function (u) {
								let x =
									(this && typeof this == "object"
										? "options" in this && this.options
											? this
											: "lexer" in this
												? this.lexer?.options?.hooks
												: void 0
										: void 0) ?? s;
								if (p && x.options.async)
									return (async () => {
										let f = await l.call(x, u);
										return c.call(x, f);
									})();
								let b = l.call(x, u);
								return c.call(x, b);
							};
						} else
							s[o] = function (...p) {
								let u = this && typeof this == "object" && this.options ? this : s;
								if (u.options.async)
									return (async () => {
										let b = await l.apply(u, p);
										return (b === false && (b = await c.apply(u, p)), b);
									})();
								let x = l.apply(u, p);
								return (x === false && (x = c.apply(u, p)), x);
							};
					}
					r.hooks = s;
				}
				if (n.walkTokens) {
					let s = this.defaults.walkTokens,
						i = n.walkTokens;
					r.walkTokens = function (o) {
						let l = [];
						return (X(l, i.call(this, o)), s && X(l, s.call(this, o)), l);
					};
				}
				this.defaults = { ...this.defaults, ...r };
			}),
			this
		);
	},
});
/** @line 95 */
({
	method(...n) {
		let e = this.defaults.extensions || {
			renderers: Object.create(null),
			childTokens: Object.create(null),
		};
		return (
			n.forEach((t) => {
				let r = { ...t };
				if (
					((r.async = this.defaults.async || r.async || !1),
					t.extensions &&
						(t.extensions.forEach((s) => {
							if (!s.name) throw new Error("extension name required");
							if ("renderer" in s && s.renderer) {
								let l = s.renderer,
									i = e.renderers[s.name];
								i
									? (e.renderers[s.name] = function (...o) {
											let a = l.apply(this, o);
											return (a === !1 && (a = i.apply(this, o)), a);
										})
									: (e.renderers[s.name] = l);
							}
							if ("tokenizer" in s && s.tokenizer) {
								if (!s.level || (s.level !== "block" && s.level !== "inline"))
									throw new Error("extension level must be 'block' or 'inline'");
								let l = e[s.level];
								(l ? l.unshift(s.tokenizer) : (e[s.level] = [s.tokenizer]),
									s.start &&
										(s.level === "block"
											? e.startBlock
												? e.startBlock.push(s.start)
												: (e.startBlock = [s.start])
											: s.level === "inline" &&
												(e.startInline
													? e.startInline.push(s.start)
													: (e.startInline = [s.start]))));
							}
							"childTokens" in s && s.childTokens && (e.childTokens[s.name] = s.childTokens);
						}),
						(r.extensions = e)),
					t.renderer)
				) {
					let s = this.defaults.renderer || new ie(this.defaults);
					for (let l in t.renderer) {
						if (!(l in s) || l in Object.prototype)
							throw new Error(`renderer '${l}' does not exist`);
						if (Bn.has(l)) continue;
						let i = l,
							o = t.renderer[i];
						if (o === void 0) continue;
						let a = s[i];
						s[i] = (...u) => {
							let c = o.apply(s, u);
							return (c === !1 && (c = a.apply(s, u)), c === !1 ? "" : (c ?? ""));
						};
					}
					r.renderer = s;
				}
				if (t.tokenizer) {
					let s = this.defaults.tokenizer || new v(this.defaults);
					for (let l in t.tokenizer) {
						if (!(l in s) || l in Object.prototype)
							throw new Error(`tokenizer '${l}' does not exist`);
						if (vn.has(l)) continue;
						let i = l,
							o = t.tokenizer[i];
						if (o === void 0) continue;
						let a = s[i];
						s[i] = (...u) => {
							let c = o.apply(s, u);
							return (c === !1 && (c = a.apply(s, u)), c);
						};
					}
					r.tokenizer = s;
				}
				if (t.hooks) {
					let s = this.defaults.hooks || new N();
					for (let l in t.hooks) {
						if (!(l in s) || l in Object.prototype) throw new Error(`hook '${l}' does not exist`);
						if (Ln.has(l)) continue;
						let i = l,
							o = t.hooks[i];
						if (o === void 0) continue;
						let a = s[i];
						if (N.passThroughHooks.has(l)) {
							let u = N.passThroughHooksRespectAsync.has(l);
							s[i] = function (c) {
								let h =
									(this && typeof this == "object"
										? "options" in this && this.options
											? this
											: "lexer" in this
												? this.lexer?.options?.hooks
												: void 0
										: void 0) ?? s;
								if (u && h.options.async)
									return (async () => {
										let f = await o.call(h, c);
										return a.call(h, f);
									})();
								let d = o.call(h, c);
								return a.call(h, d);
							};
						} else
							s[i] = function (...u) {
								let c = this && typeof this == "object" && this.options ? this : s;
								if (c.options.async)
									return (async () => {
										let d = await o.apply(c, u);
										return (d === !1 && (d = await a.apply(c, u)), d);
									})();
								let h = o.apply(c, u);
								return (h === !1 && (h = a.apply(c, u)), h);
							};
					}
					r.hooks = s;
				}
				if (t.walkTokens) {
					let s = this.defaults.walkTokens,
						l = t.walkTokens;
					r.walkTokens = function (i) {
						let o = [];
						return (F(o, l.call(this, i)), s && F(o, s.call(this, i)), o);
					};
				}
				this.defaults = { ...this.defaults, ...r };
			}),
			this
		);
	},
});
/** @line 95 */
(n) => {
	let r = { ...n };
	if (
		((r.async = this.defaults.async || r.async || false),
		n.extensions &&
			(n.extensions.forEach((s) => {
				if (!s.name) throw new Error("extension name required");
				if ("renderer" in s && s.renderer) {
					let i = s.renderer,
						o = t.renderers[s.name];
					o
						? (t.renderers[s.name] = function (...l) {
								let c = i.apply(this, l);
								return (c === false && (c = o.apply(this, l)), c);
							})
						: (t.renderers[s.name] = i);
				}
				if ("tokenizer" in s && s.tokenizer) {
					if (!s.level || (s.level !== "block" && s.level !== "inline"))
						throw new Error("extension level must be 'block' or 'inline'");
					let i = t[s.level];
					(i ? i.unshift(s.tokenizer) : (t[s.level] = [s.tokenizer]),
						s.start &&
							(s.level === "block"
								? t.startBlock
									? t.startBlock.push(s.start)
									: (t.startBlock = [s.start])
								: s.level === "inline" &&
									(t.startInline ? t.startInline.push(s.start) : (t.startInline = [s.start]))));
				}
				"childTokens" in s && s.childTokens && (t.childTokens[s.name] = s.childTokens);
			}),
			(r.extensions = t)),
		n.renderer)
	) {
		let s = this.defaults.renderer || new j(this.defaults);
		for (let i in n.renderer) {
			if (!(i in s) || i in Object.prototype) throw new Error(`renderer '${i}' does not exist`);
			if (In.has(i)) continue;
			let o = i,
				l = n.renderer[o];
			if (l === void 0) continue;
			let c = s[o];
			s[o] = (...p) => {
				let u = l.apply(s, p);
				return (u === false && (u = c.apply(s, p)), u === false ? "" : (u ?? ""));
			};
		}
		r.renderer = s;
	}
	if (n.tokenizer) {
		let s = this.defaults.tokenizer || new L(this.defaults);
		for (let i in n.tokenizer) {
			if (!(i in s) || i in Object.prototype) throw new Error(`tokenizer '${i}' does not exist`);
			if (Cn.has(i)) continue;
			let o = i,
				l = n.tokenizer[o];
			if (l === void 0) continue;
			let c = s[o];
			s[o] = (...p) => {
				let u = l.apply(s, p);
				return (u === false && (u = c.apply(s, p)), u);
			};
		}
		r.tokenizer = s;
	}
	if (n.hooks) {
		let s = this.defaults.hooks || new B();
		for (let i in n.hooks) {
			if (!(i in s) || i in Object.prototype) throw new Error(`hook '${i}' does not exist`);
			if ($n.has(i)) continue;
			let o = i,
				l = n.hooks[o];
			if (l === void 0) continue;
			let c = s[o];
			if (B.passThroughHooks.has(i)) {
				let p = B.passThroughHooksRespectAsync.has(i);
				s[o] = function (u) {
					let x =
						(this && typeof this == "object"
							? "options" in this && this.options
								? this
								: "lexer" in this
									? this.lexer?.options?.hooks
									: void 0
							: void 0) ?? s;
					if (p && x.options.async)
						return (async () => {
							let f = await l.call(x, u);
							return c.call(x, f);
						})();
					let b = l.call(x, u);
					return c.call(x, b);
				};
			} else
				s[o] = function (...p) {
					let u = this && typeof this == "object" && this.options ? this : s;
					if (u.options.async)
						return (async () => {
							let b = await l.apply(u, p);
							return (b === false && (b = await c.apply(u, p)), b);
						})();
					let x = l.apply(u, p);
					return (x === false && (x = c.apply(u, p)), x);
				};
		}
		r.hooks = s;
	}
	if (n.walkTokens) {
		let s = this.defaults.walkTokens,
			i = n.walkTokens;
		r.walkTokens = function (o) {
			let l = [];
			return (X(l, i.call(this, o)), s && X(l, s.call(this, o)), l);
		};
	}
	this.defaults = { ...this.defaults, ...r };
};
/** @line 95 */
(t) => {
	let r = { ...t };
	if (
		((r.async = this.defaults.async || r.async || !1),
		t.extensions &&
			(t.extensions.forEach((s) => {
				if (!s.name) throw new Error("extension name required");
				if ("renderer" in s && s.renderer) {
					let l = s.renderer,
						i = e.renderers[s.name];
					i
						? (e.renderers[s.name] = function (...o) {
								let a = l.apply(this, o);
								return (a === !1 && (a = i.apply(this, o)), a);
							})
						: (e.renderers[s.name] = l);
				}
				if ("tokenizer" in s && s.tokenizer) {
					if (!s.level || (s.level !== "block" && s.level !== "inline"))
						throw new Error("extension level must be 'block' or 'inline'");
					let l = e[s.level];
					(l ? l.unshift(s.tokenizer) : (e[s.level] = [s.tokenizer]),
						s.start &&
							(s.level === "block"
								? e.startBlock
									? e.startBlock.push(s.start)
									: (e.startBlock = [s.start])
								: s.level === "inline" &&
									(e.startInline ? e.startInline.push(s.start) : (e.startInline = [s.start]))));
				}
				"childTokens" in s && s.childTokens && (e.childTokens[s.name] = s.childTokens);
			}),
			(r.extensions = e)),
		t.renderer)
	) {
		let s = this.defaults.renderer || new ie(this.defaults);
		for (let l in t.renderer) {
			if (!(l in s) || l in Object.prototype) throw new Error(`renderer '${l}' does not exist`);
			if (Bn.has(l)) continue;
			let i = l,
				o = t.renderer[i];
			if (o === void 0) continue;
			let a = s[i];
			s[i] = (...u) => {
				let c = o.apply(s, u);
				return (c === !1 && (c = a.apply(s, u)), c === !1 ? "" : (c ?? ""));
			};
		}
		r.renderer = s;
	}
	if (t.tokenizer) {
		let s = this.defaults.tokenizer || new v(this.defaults);
		for (let l in t.tokenizer) {
			if (!(l in s) || l in Object.prototype) throw new Error(`tokenizer '${l}' does not exist`);
			if (vn.has(l)) continue;
			let i = l,
				o = t.tokenizer[i];
			if (o === void 0) continue;
			let a = s[i];
			s[i] = (...u) => {
				let c = o.apply(s, u);
				return (c === !1 && (c = a.apply(s, u)), c);
			};
		}
		r.tokenizer = s;
	}
	if (t.hooks) {
		let s = this.defaults.hooks || new N();
		for (let l in t.hooks) {
			if (!(l in s) || l in Object.prototype) throw new Error(`hook '${l}' does not exist`);
			if (Ln.has(l)) continue;
			let i = l,
				o = t.hooks[i];
			if (o === void 0) continue;
			let a = s[i];
			if (N.passThroughHooks.has(l)) {
				let u = N.passThroughHooksRespectAsync.has(l);
				s[i] = function (c) {
					let h =
						(this && typeof this == "object"
							? "options" in this && this.options
								? this
								: "lexer" in this
									? this.lexer?.options?.hooks
									: void 0
							: void 0) ?? s;
					if (u && h.options.async)
						return (async () => {
							let f = await o.call(h, c);
							return a.call(h, f);
						})();
					let d = o.call(h, c);
					return a.call(h, d);
				};
			} else
				s[i] = function (...u) {
					let c = this && typeof this == "object" && this.options ? this : s;
					if (c.options.async)
						return (async () => {
							let d = await o.apply(c, u);
							return (d === !1 && (d = await a.apply(c, u)), d);
						})();
					let h = o.apply(c, u);
					return (h === !1 && (h = a.apply(c, u)), h);
				};
		}
		r.hooks = s;
	}
	if (t.walkTokens) {
		let s = this.defaults.walkTokens,
			l = t.walkTokens;
		r.walkTokens = function (i) {
			let o = [];
			return (F(o, l.call(this, i)), s && F(o, s.call(this, i)), o);
		};
	}
	this.defaults = { ...this.defaults, ...r };
};
/** @line 95 */
(e) => {
	let n = { ...e };
	if (
		((n.async = this.defaults.async || n.async || !1),
		e.extensions &&
			(e.extensions.forEach((e) => {
				if (!e.name) throw Error("extension name required");
				if ("renderer" in e && e.renderer) {
					let n = e.renderer,
						r = t.renderers[e.name];
					r
						? (t.renderers[e.name] = function (...e) {
								let t = n.apply(this, e);
								return (!1 === t && (t = r.apply(this, e)), t);
							})
						: (t.renderers[e.name] = n);
				}
				if ("tokenizer" in e && e.tokenizer) {
					if (!e.level || ("block" !== e.level && "inline" !== e.level))
						throw Error("extension level must be 'block' or 'inline'");
					let n = t[e.level];
					(n ? n.unshift(e.tokenizer) : (t[e.level] = [e.tokenizer]),
						e.start &&
							("block" === e.level
								? t.startBlock
									? t.startBlock.push(e.start)
									: (t.startBlock = [e.start])
								: "inline" === e.level &&
									(t.startInline ? t.startInline.push(e.start) : (t.startInline = [e.start]))));
				}
				"childTokens" in e && e.childTokens && (t.childTokens[e.name] = e.childTokens);
			}),
			(n.extensions = t)),
		e.renderer)
	) {
		let t = this.defaults.renderer || new e2(this.defaults);
		for (let n in e.renderer) {
			if (!(n in t) || n in Object.prototype) throw Error(`renderer '${n}' does not exist`);
			if (e5.has(n)) continue;
			let r = e.renderer[n];
			if (void 0 === r) continue;
			let s = t[n];
			t[n] = (...e) => {
				let n = r.apply(t, e);
				return (!1 === n && (n = s.apply(t, e)), !1 === n ? "" : (n ?? ""));
			};
		}
		n.renderer = t;
	}
	if (e.tokenizer) {
		let t = this.defaults.tokenizer || new e0(this.defaults);
		for (let n in e.tokenizer) {
			if (!(n in t) || n in Object.prototype) throw Error(`tokenizer '${n}' does not exist`);
			if (e7.has(n)) continue;
			let r = e.tokenizer[n];
			if (void 0 === r) continue;
			let s = t[n];
			t[n] = (...e) => {
				let n = r.apply(t, e);
				return (!1 === n && (n = s.apply(t, e)), n);
			};
		}
		n.tokenizer = t;
	}
	if (e.hooks) {
		let t = this.defaults.hooks || new e6();
		for (let n in e.hooks) {
			if (!(n in t) || n in Object.prototype) throw Error(`hook '${n}' does not exist`);
			if (e8.has(n)) continue;
			let r = e.hooks[n];
			if (void 0 === r) continue;
			let s = t[n];
			if (e6.passThroughHooks.has(n)) {
				let e = e6.passThroughHooksRespectAsync.has(n);
				t[n] = function (n) {
					let l =
						(this && "object" == typeof this
							? "options" in this && this.options
								? this
								: "lexer" in this
									? this.lexer?.options?.hooks
									: void 0
							: void 0) ?? t;
					if (e && l.options.async)
						return (async () => {
							let e = await r.call(l, n);
							return s.call(l, e);
						})();
					let i = r.call(l, n);
					return s.call(l, i);
				};
			} else
				t[n] = function (...e) {
					let n = this && "object" == typeof this && this.options ? this : t;
					if (n.options.async)
						return (async () => {
							let t = await r.apply(n, e);
							return (!1 === t && (t = await s.apply(n, e)), t);
						})();
					let l = r.apply(n, e);
					return (!1 === l && (l = s.apply(n, e)), l);
				};
		}
		n.hooks = t;
	}
	if (e.walkTokens) {
		let t = this.defaults.walkTokens,
			r = e.walkTokens;
		n.walkTokens = function (e) {
			let n = [];
			return (te(n, r.call(this, e)), t && te(n, t.call(this, e)), n);
		};
	}
	this.defaults = { ...this.defaults, ...n };
};
/** @line 95 */
(s) => {
	if (!s.name) throw new Error("extension name required");
	if ("renderer" in s && s.renderer) {
		let i = s.renderer,
			o = t.renderers[s.name];
		o
			? (t.renderers[s.name] = function (...l) {
					let c = i.apply(this, l);
					return (c === false && (c = o.apply(this, l)), c);
				})
			: (t.renderers[s.name] = i);
	}
	if ("tokenizer" in s && s.tokenizer) {
		if (!s.level || (s.level !== "block" && s.level !== "inline"))
			throw new Error("extension level must be 'block' or 'inline'");
		let i = t[s.level];
		(i ? i.unshift(s.tokenizer) : (t[s.level] = [s.tokenizer]),
			s.start &&
				(s.level === "block"
					? t.startBlock
						? t.startBlock.push(s.start)
						: (t.startBlock = [s.start])
					: s.level === "inline" &&
						(t.startInline ? t.startInline.push(s.start) : (t.startInline = [s.start]))));
	}
	"childTokens" in s && s.childTokens && (t.childTokens[s.name] = s.childTokens);
};
/** @line 95 */
(s) => {
	if (!s.name) throw new Error("extension name required");
	if ("renderer" in s && s.renderer) {
		let l = s.renderer,
			i = e.renderers[s.name];
		i
			? (e.renderers[s.name] = function (...o) {
					let a = l.apply(this, o);
					return (a === !1 && (a = i.apply(this, o)), a);
				})
			: (e.renderers[s.name] = l);
	}
	if ("tokenizer" in s && s.tokenizer) {
		if (!s.level || (s.level !== "block" && s.level !== "inline"))
			throw new Error("extension level must be 'block' or 'inline'");
		let l = e[s.level];
		(l ? l.unshift(s.tokenizer) : (e[s.level] = [s.tokenizer]),
			s.start &&
				(s.level === "block"
					? e.startBlock
						? e.startBlock.push(s.start)
						: (e.startBlock = [s.start])
					: s.level === "inline" &&
						(e.startInline ? e.startInline.push(s.start) : (e.startInline = [s.start]))));
	}
	"childTokens" in s && s.childTokens && (e.childTokens[s.name] = s.childTokens);
};
/** @line 95 */
(e) => {
	if (!e.name) throw Error("extension name required");
	if ("renderer" in e && e.renderer) {
		let n = e.renderer,
			r = t.renderers[e.name];
		r
			? (t.renderers[e.name] = function (...e) {
					let t = n.apply(this, e);
					return (!1 === t && (t = r.apply(this, e)), t);
				})
			: (t.renderers[e.name] = n);
	}
	if ("tokenizer" in e && e.tokenizer) {
		if (!e.level || ("block" !== e.level && "inline" !== e.level))
			throw Error("extension level must be 'block' or 'inline'");
		let n = t[e.level];
		(n ? n.unshift(e.tokenizer) : (t[e.level] = [e.tokenizer]),
			e.start &&
				("block" === e.level
					? t.startBlock
						? t.startBlock.push(e.start)
						: (t.startBlock = [e.start])
					: "inline" === e.level &&
						(t.startInline ? t.startInline.push(e.start) : (t.startInline = [e.start]))));
	}
	"childTokens" in e && e.childTokens && (t.childTokens[e.name] = e.childTokens);
};
/** @line 95 */
(function (...o) {
	let a = l.apply(this, o);
	return (a === !1 && (a = i.apply(this, o)), a);
});
/** @line 95 */
(function (...e) {
	let t = n.apply(this, e);
	return (!1 === t && (t = r.apply(this, e)), t);
});
/** @line 95 */
(...p) => {
	let u = l.apply(s, p);
	return (u === false && (u = c.apply(s, p)), u === false ? "" : (u ?? ""));
};
/** @line 95 */
(function (u) {
	let x =
		(this && typeof this == "object"
			? "options" in this && this.options
				? this
				: "lexer" in this
					? this.lexer?.options?.hooks
					: void 0
			: void 0) ?? s;
	if (p && x.options.async)
		return (async () => {
			let f = await l.call(x, u);
			return c.call(x, f);
		})();
	let b = l.call(x, u);
	return c.call(x, b);
});
/** @line 95 */
(function (...p) {
	let u = this && typeof this == "object" && this.options ? this : s;
	if (u.options.async)
		return (async () => {
			let b = await l.apply(u, p);
			return (b === false && (b = await c.apply(u, p)), b);
		})();
	let x = l.apply(u, p);
	return (x === false && (x = c.apply(u, p)), x);
});
/** @line 95 */
(...u) => {
	let c = o.apply(s, u);
	return (c === !1 && (c = a.apply(s, u)), c === !1 ? "" : (c ?? ""));
};
/** @line 95 */
(...u) => {
	let c = o.apply(s, u);
	return (c === !1 && (c = a.apply(s, u)), c);
};
/** @line 95 */
(function (...u) {
	let c = this && typeof this == "object" && this.options ? this : s;
	if (c.options.async)
		return (async () => {
			let d = await o.apply(c, u);
			return (d === !1 && (d = await a.apply(c, u)), d);
		})();
	let h = o.apply(c, u);
	return (h === !1 && (h = a.apply(c, u)), h);
});
/** @line 95 */
(...e) => {
	let n = r.apply(t, e);
	return (!1 === n && (n = s.apply(t, e)), !1 === n ? "" : (n ?? ""));
};
/** @line 95 */
(...e) => {
	let n = r.apply(t, e);
	return (!1 === n && (n = s.apply(t, e)), n);
};
/** @line 95 */
(function (n) {
	let l =
		(this && "object" == typeof this
			? "options" in this && this.options
				? this
				: "lexer" in this
					? this.lexer?.options?.hooks
					: void 0
			: void 0) ?? t;
	if (e && l.options.async)
		return (async () => {
			let e = await r.call(l, n);
			return s.call(l, e);
		})();
	let i = r.call(l, n);
	return s.call(l, i);
});
/** @line 95 */
(function (...e) {
	let n = this && "object" == typeof this && this.options ? this : t;
	if (n.options.async)
		return (async () => {
			let t = await r.apply(n, e);
			return (!1 === t && (t = await s.apply(n, e)), t);
		})();
	let l = r.apply(n, e);
	return (!1 === l && (l = s.apply(n, e)), l);
});
/** @line 95 */
async () => {
	let b = await l.apply(u, p);
	return (b === false && (b = await c.apply(u, p)), b);
};
/** @line 95 */
async () => {
	let d = await o.apply(c, u);
	return (d === !1 && (d = await a.apply(c, u)), d);
};
/** @line 95 */
async () => {
	let t = await r.apply(n, e);
	return (!1 === t && (t = await s.apply(n, e)), t);
};
/** @line 95 */
(function (o) {
	let l = [];
	return (X(l, i.call(this, o)), s && X(l, s.call(this, o)), l);
});
/** @line 95 */
({
	method(e, t, n) {
		let r = [];
		for (let s of e)
			switch ((X(r, t.call(this, s)), s.type)) {
				case "table": {
					let i = s;
					for (let o of i.header) X(r, this.walkTokensWithExtensions(o.tokens, t, n));
					for (let o of i.rows)
						for (let l of o) X(r, this.walkTokensWithExtensions(l.tokens, t, n));
					break;
				}
				case "list": {
					let i = s;
					X(r, this.walkTokensWithExtensions(i.items, t, n));
					break;
				}
				default: {
					let i = s,
						o =
							n?.childTokens && Object.hasOwn(n.childTokens, i.type)
								? n.childTokens[i.type]
								: void 0;
					o
						? o.forEach((l) => {
								if (i[l]) {
									let c = i[l].flat(1 / 0);
									X(r, this.walkTokensWithExtensions(c, t, n));
								}
							})
						: i.tokens && X(r, this.walkTokensWithExtensions(i.tokens, t, n));
				}
			}
		return r;
	},
});
/** @line 95 */
({
	method(e, t, n) {
		let r = [];
		for (let s of e)
			switch ((te(r, t.call(this, s)), s.type)) {
				case "table":
					for (let e of s.header) te(r, this.walkTokensWithExtensions(e.tokens, t, n));
					for (let e of s.rows)
						for (let s of e) te(r, this.walkTokensWithExtensions(s.tokens, t, n));
					break;
				case "list":
					te(r, this.walkTokensWithExtensions(s.items, t, n));
					break;
				default: {
					let e = s,
						l =
							n?.childTokens && Object.hasOwn(n.childTokens, e.type)
								? n.childTokens[e.type]
								: void 0;
					l
						? l.forEach((s) => {
								if (e[s]) {
									let l = e[s].flat(1 / 0);
									te(r, this.walkTokensWithExtensions(l, t, n));
								}
							})
						: e.tokens && te(r, this.walkTokensWithExtensions(e.tokens, t, n));
				}
			}
		return r;
	},
});
/** @line 95 */
(l) => {
	if (i[l]) {
		let c = i[l].flat(1 / 0);
		X(r, this.walkTokensWithExtensions(c, t, n));
	}
};
