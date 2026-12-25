// Extracted from bundled and minified builds, then reformatted for review.
// See REFERENCES-LICENSE.txt for upstream copyright and license notices.
/**
 * @package lit-html
 * @version 3.3.3
 * @source https://unpkg.com/lit-html@3.3.3/lit-html.js
 * @license BSD-3-Clause
 */

/** @line 6 */
(function (t2) {
	const { values: i2, _$litType$: s2 } = t2,
		e2 =
			"number" == typeof s2
				? this._$AC(t2)
				: (void 0 === s2.el && (s2.el = S.createElement(V(s2.h, s2.h[0]), this.options)), s2);
	if (this._$AH?._$AD === e2) this._$AH.p(i2);
	else {
		const t3 = new R(e2, this),
			s3 = t3.u(this.options);
		(t3.p(i2), this.T(s3), (this._$AH = t3));
	}
});
/** @line 6 */
(t2, i2, s2) => {
	const e2 = s2?.renderBefore ?? i2;
	let h2 = e2._$litPart$;
	if (void 0 === h2) {
		const t3 = s2?.renderBefore ?? null;
		e2._$litPart$ = h2 = new k(i2.insertBefore(c(), t3), t3, void 0, s2 ?? {});
	}
	return (h2._$AI(t2), h2);
};
(n, t, e) => {
	let s = e?.renderBefore ?? t,
		i = s._$litPart$;
	if (i === void 0) {
		let o = e?.renderBefore ?? null;
		s._$litPart$ = i = new x(t.insertBefore(N(), o), o, void 0, e ?? {});
	}
	return (i._$AI(n), i);
};
/** @line 6 */
(function M(t2, i2, s2 = t2, e2) {
	if (i2 === E) return i2;
	let h2 = void 0 !== e2 ? s2._$Co?.[e2] : s2._$Cl;
	const o2 = a(i2) ? void 0 : i2._$litDirective$;
	return (
		h2?.constructor !== o2 &&
			(h2?._$AO?.(false),
			void 0 === o2 ? (h2 = void 0) : ((h2 = new o2(t2)), h2._$AT(t2, s2, e2)),
			void 0 !== e2 ? ((s2._$Co ??= [])[e2] = h2) : (s2._$Cl = h2)),
		void 0 !== h2 && (i2 = M(t2, h2._$AS(t2, i2.values), h2, e2)),
		i2
	);
});
(function f(n, t, e = n, s) {
	if (t === y) return t;
	let i = s !== void 0 ? e._$Co?.[s] : e._$Cl,
		o = T(t) ? void 0 : t._$litDirective$;
	return (
		i?.constructor !== o &&
			(i?._$AO?.(!1),
			o === void 0 ? (i = void 0) : ((i = new o(n)), i._$AT(n, e, s)),
			s !== void 0 ? ((e._$Co ??= [])[s] = i) : (e._$Cl = i)),
		i !== void 0 && (t = f(n, i._$AS(n, t.values), i, s)),
		t
	);
});
/** @line 6 */
(t2, i2) => {
	const s2 = t2.length - 1,
		e2 = [];
	let n2,
		l2 = 2 === i2 ? "<svg>" : 3 === i2 ? "<math>" : "",
		c2 = v;
	for (let i3 = 0; i3 < s2; i3++) {
		const s3 = t2[i3];
		let a2,
			u2,
			d2 = -1,
			f2 = 0;
		for (; f2 < s3.length && ((c2.lastIndex = f2), (u2 = c2.exec(s3)), null !== u2);)
			((f2 = c2.lastIndex),
				c2 === v
					? "!--" === u2[1]
						? (c2 = _)
						: void 0 !== u2[1]
							? (c2 = m)
							: void 0 !== u2[2]
								? (y.test(u2[2]) && (n2 = RegExp("</" + u2[2], "g")), (c2 = p))
								: void 0 !== u2[3] && (c2 = p)
					: c2 === p
						? ">" === u2[0]
							? ((c2 = n2 ?? v), (d2 = -1))
							: void 0 === u2[1]
								? (d2 = -2)
								: ((d2 = c2.lastIndex - u2[2].length),
									(a2 = u2[1]),
									(c2 = void 0 === u2[3] ? p : '"' === u2[3] ? $ : g))
						: c2 === $ || c2 === g
							? (c2 = p)
							: c2 === _ || c2 === m
								? (c2 = v)
								: ((c2 = p), (n2 = void 0)));
		const x2 = c2 === p && t2[i3 + 1].startsWith("/>") ? " " : "";
		l2 +=
			c2 === v
				? s3 + r
				: d2 >= 0
					? (e2.push(a2), s3.slice(0, d2) + h + s3.slice(d2) + o + x2)
					: s3 + o + (-2 === d2 ? i3 : x2);
	}
	return [V(t2, l2 + (t2[s2] || "<?>") + (2 === i2 ? "</svg>" : 3 === i2 ? "</math>" : "")), e2];
};
(n, t) => {
	let e = n.length - 1,
		s = [],
		i,
		o = t === 2 ? "<svg>" : t === 3 ? "<math>" : "",
		r = H;
	for (let _ = 0; _ < e; _++) {
		let h = n[_],
			a,
			A,
			l = -1,
			c = 0;
		for (; c < h.length && ((r.lastIndex = c), (A = r.exec(h)), A !== null);)
			((c = r.lastIndex),
				r === H
					? A[1] === "!--"
						? (r = k)
						: A[1] !== void 0
							? (r = F)
							: A[2] !== void 0
								? (J.test(A[2]) && (i = RegExp("</" + A[2], "g")), (r = u))
								: A[3] !== void 0 && (r = u)
					: r === u
						? A[0] === ">"
							? ((r = i ?? H), (l = -1))
							: A[1] === void 0
								? (l = -2)
								: ((l = r.lastIndex - A[2].length),
									(a = A[1]),
									(r = A[3] === void 0 ? u : A[3] === '"' ? Z : z))
						: r === Z || r === z
							? (r = u)
							: r === k || r === F
								? (r = H)
								: ((r = u), (i = void 0)));
		let p = r === u && n[_ + 1].startsWith("/>") ? " " : "";
		o +=
			r === H
				? h + tt
				: l >= 0
					? (s.push(a), h.slice(0, l) + O + h.slice(l) + d + p)
					: h + d + (l === -2 ? _ : p);
	}
	return [K(n, o + (n[e] || "<?>") + (t === 2 ? "</svg>" : t === 3 ? "</math>" : "")), s];
};
/** @line 6 */
(function V(t2, i2) {
	if (!u(t2) || !t2.hasOwnProperty("raw")) throw Error("invalid template strings array");
	return void 0 !== e ? e.createHTML(i2) : i2;
});
/** @line 6 */
(function (t2) {
	(this._$AH !== A && a(this._$AH)
		? (this._$AA.nextSibling.data = t2)
		: this.T(l.createTextNode(t2)),
		(this._$AH = t2));
});

/** @line 6 */
(function (t2) {
	let i2 = C.get(t2.strings);
	return (void 0 === i2 && C.set(t2.strings, (i2 = new S(t2))), i2);
});
/** @line 6 */
(function (t2, i2 = this) {
	((t2 = M(this, t2, i2)),
		a(t2)
			? t2 === A || null == t2 || "" === t2
				? (this._$AH !== A && this._$AR(), (this._$AH = A))
				: t2 !== this._$AH && t2 !== E && this._(t2)
			: void 0 !== t2._$litType$
				? this.$(t2)
				: void 0 !== t2.nodeType
					? this.T(t2)
					: d(t2)
						? this.k(t2)
						: this._(t2));
});
(function (t2, i2 = this, s2, e2) {
	const h2 = this.strings;
	let o2 = false;
	if (void 0 === h2)
		((t2 = M(this, t2, i2, 0)),
			(o2 = !a(t2) || (t2 !== this._$AH && t2 !== E)),
			o2 && (this._$AH = t2));
	else {
		const e3 = t2;
		let n2, r2;
		for (t2 = h2[0], n2 = 0; n2 < h2.length - 1; n2++)
			((r2 = M(this, e3[s2 + n2], i2, n2)),
				r2 === E && (r2 = this._$AH[n2]),
				(o2 ||= !a(r2) || r2 !== this._$AH[n2]),
				r2 === A ? (t2 = A) : t2 !== A && (t2 += (r2 ?? "") + h2[n2 + 1]),
				(this._$AH[n2] = r2));
	}
	o2 && !e2 && this.j(t2);
});
(function (t2, i2 = this) {
	if ((t2 = M(this, t2, i2, 0) ?? A) === E) return;
	const s2 = this._$AH,
		e2 =
			(t2 === A && s2 !== A) ||
			t2.capture !== s2.capture ||
			t2.once !== s2.once ||
			t2.passive !== s2.passive,
		h2 = t2 !== A && (s2 === A || e2);
	(e2 && this.element.removeEventListener(this.name, this, s2),
		h2 && this.element.addEventListener(this.name, this, t2),
		(this._$AH = t2));
});
(function (t, e = this, s, i) {
	let o = this.strings,
		r = !1;
	if (o === void 0)
		((t = f(this, t, e, 0)), (r = !T(t) || (t !== this._$AH && t !== y)), r && (this._$AH = t));
	else {
		let _ = t,
			h,
			a;
		for (t = o[0], h = 0; h < o.length - 1; h++)
			((a = f(this, _[s + h], e, h)),
				a === y && (a = this._$AH[h]),
				(r ||= !T(a) || a !== this._$AH[h]),
				a === $ ? (t = $) : t !== $ && (t += (a ?? "") + o[h + 1]),
				(this._$AH[h] = a));
	}
	r && !i && this.j(t);
});
/** @line 6 */
(function (t2 = this._$AA.nextSibling, s2) {
	for (this._$AP?.(false, true, s2); t2 !== this._$AB;) {
		const s3 = i(t2).nextSibling;
		(i(t2).remove(), (t2 = s3));
	}
});
/** @line 6 */
(function ({ strings: t2, _$litType$: i2 }, e2) {
	let r2;
	this.parts = [];
	let l2 = 0,
		a2 = 0;
	const u2 = t2.length - 1,
		d2 = this.parts,
		[f2, v2] = N(t2, i2);
	if (
		((this.el = _S.createElement(f2, e2)), (P.currentNode = this.el.content), 2 === i2 || 3 === i2)
	) {
		const t3 = this.el.content.firstChild;
		t3.replaceWith(...t3.childNodes);
	}
	for (; null !== (r2 = P.nextNode()) && d2.length < u2;) {
		if (1 === r2.nodeType) {
			if (r2.hasAttributes())
				for (const t3 of r2.getAttributeNames())
					if (t3.endsWith(h)) {
						const i3 = v2[a2++],
							s2 = r2.getAttribute(t3).split(o),
							e3 = /([.?@])?(.*)/.exec(i3);
						(d2.push({
							type: 1,
							index: l2,
							name: e3[2],
							strings: s2,
							ctor: "." === e3[1] ? I : "?" === e3[1] ? L : "@" === e3[1] ? z : H,
						}),
							r2.removeAttribute(t3));
					} else t3.startsWith(o) && (d2.push({ type: 6, index: l2 }), r2.removeAttribute(t3));
			if (y.test(r2.tagName)) {
				const t3 = r2.textContent.split(o),
					i3 = t3.length - 1;
				if (i3 > 0) {
					r2.textContent = s ? s.emptyScript : "";
					for (let s2 = 0; s2 < i3; s2++)
						(r2.append(t3[s2], c()), P.nextNode(), d2.push({ type: 2, index: ++l2 }));
					r2.append(t3[i3], c());
				}
			}
		} else if (8 === r2.nodeType)
			if (r2.data === n) d2.push({ type: 2, index: l2 });
			else {
				let t3 = -1;
				for (; -1 !== (t3 = r2.data.indexOf(o, t3 + 1));)
					(d2.push({ type: 7, index: l2 }), (t3 += o.length - 1));
			}
		l2++;
	}
});
(function (t2, i2, s2, e2) {
	((this.type = 2),
		(this._$AH = A),
		(this._$AN = void 0),
		(this._$AA = t2),
		(this._$AB = i2),
		(this._$AM = s2),
		(this.options = e2),
		(this._$Cv = e2?.isConnected ?? true));
});
(function (t2, i2, s2, e2, h2) {
	((this.type = 1),
		(this._$AH = A),
		(this._$AN = void 0),
		(this.element = t2),
		(this.name = i2),
		(this._$AM = e2),
		(this.options = h2),
		s2.length > 2 || "" !== s2[0] || "" !== s2[1]
			? ((this._$AH = Array(s2.length - 1).fill(new String())), (this.strings = s2))
			: (this._$AH = A));
});
(function (t2, i2, s2) {
	((this.element = t2),
		(this.type = 6),
		(this._$AN = void 0),
		(this._$AM = i2),
		(this.options = s2));
});
(function ({ strings: t, _$litType$: e }, s) {
	let i;
	this.parts = [];
	let o = 0,
		r = 0,
		_ = t.length - 1,
		h = this.parts,
		[a, A] = Q(t, e);
	if (((this.el = n.createElement(a, s)), (g.currentNode = this.el.content), e === 2 || e === 3)) {
		let l = this.el.content.firstChild;
		l.replaceWith(...l.childNodes);
	}
	for (; (i = g.nextNode()) !== null && h.length < _;) {
		if (i.nodeType === 1) {
			if (i.hasAttributes())
				for (let l of i.getAttributeNames())
					if (l.endsWith(O)) {
						let c = A[r++],
							p = i.getAttribute(l).split(d),
							C = /([.?@])?(.*)/.exec(c);
						(h.push({
							type: 1,
							index: o,
							name: C[2],
							strings: p,
							ctor: C[1] === "." ? E : C[1] === "?" ? S : C[1] === "@" ? B : v,
						}),
							i.removeAttribute(l));
					} else l.startsWith(d) && (h.push({ type: 6, index: o }), i.removeAttribute(l));
			if (J.test(i.tagName)) {
				let l = i.textContent.split(d),
					c = l.length - 1;
				if (c > 0) {
					i.textContent = M ? M.emptyScript : "";
					for (let p = 0; p < c; p++)
						(i.append(l[p], N()), g.nextNode(), h.push({ type: 2, index: ++o }));
					i.append(l[c], N());
				}
			}
		} else if (i.nodeType === 8)
			if (i.data === j) h.push({ type: 2, index: o });
			else {
				let l = -1;
				for (; (l = i.data.indexOf(d, l + 1)) !== -1;)
					(h.push({ type: 7, index: o }), (l += d.length - 1));
			}
		o++;
	}
});
/** @line 6 */
(function (t2) {
	"function" == typeof this._$AH
		? this._$AH.call(this.options?.host ?? this.element, t2)
		: this._$AH.handleEvent(t2);
});
/** @line 6 */
(function (t2) {
	u(this._$AH) || ((this._$AH = []), this._$AR());
	const i2 = this._$AH;
	let s2,
		e2 = 0;
	for (const h2 of t2)
		(e2 === i2.length
			? i2.push((s2 = new _k(this.O(c()), this.O(c()), this, this.options)))
			: (s2 = i2[e2]),
			s2._$AI(h2),
			e2++);
	e2 < i2.length && (this._$AR(s2 && s2._$AB.nextSibling, e2), (i2.length = e2));
});
/** @line 6 */
(function (t2) {
	let i2 = 0;
	for (const s2 of this._$AV)
		(void 0 !== s2 &&
			(void 0 !== s2.strings
				? (s2._$AI(t2, s2, i2), (i2 += s2.strings.length - 2))
				: s2._$AI(t2[i2])),
			i2++);
});
/** @line 6 */
(function () {
	let t2 = this._$AA.parentNode;
	const i2 = this._$AM;
	return (void 0 !== i2 && 11 === t2?.nodeType && (t2 = i2.parentNode), t2);
});
(function () {
	let t = this._$AA.parentNode,
		e = this._$AM;
	return (e !== void 0 && t?.nodeType === 11 && (t = e.parentNode), t);
});
/** @line 6 */
(function (t2) {
	const {
			el: { content: i2 },
			parts: s2,
		} = this._$AD,
		e2 = (t2?.creationScope ?? l).importNode(i2, true);
	P.currentNode = e2;
	let h2 = P.nextNode(),
		o2 = 0,
		n2 = 0,
		r2 = s2[0];
	for (; void 0 !== r2;) {
		if (o2 === r2.index) {
			let i3;
			(2 === r2.type
				? (i3 = new k(h2, h2.nextSibling, this, t2))
				: 1 === r2.type
					? (i3 = new r2.ctor(h2, r2.name, r2.strings, this, t2))
					: 6 === r2.type && (i3 = new Z(h2, this, t2)),
				this._$AV.push(i3),
				(r2 = s2[++n2]));
		}
		o2 !== r2?.index && ((h2 = P.nextNode()), o2++);
	}
	return ((P.currentNode = l), e2);
});
