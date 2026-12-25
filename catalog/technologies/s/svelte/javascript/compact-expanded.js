// Reference data only. Adapted from isolated build functions. See REFERENCES-LICENSE.txt.
/**
 * @package svelte
 * @version 5.62.0
 * @source https://unpkg.com/svelte@5.62.0/src/internal/client/dom/blocks/each.js
 * @license MIT
 */
/** @line 888 */
(function i6(e, t, n) {
	(null === t ? (e.effect.first = n) : (t.next = n),
		null === n ? (e.effect.last = t) : (n.prev = t));
});
/**
 * @package svelte
 * @version 5.62.0
 * @source https://unpkg.com/svelte@5.62.0/src/internal/client/reactivity/equality.js
 * @license MIT
 */
/** @line 13 */
(function ec(e, t) {
	return e != e
		? t == t
		: e !== t || (null !== e && "object" == typeof e) || "function" == typeof e;
});
/**
 * @package svelte
 * @version 5.1.0
 * @source https://unpkg.com/svelte@5.1.0/src/internal/client/runtime.js
 * @license MIT
 */
(function (e) {
	if (!(e in globalThis)) {
		let t;
		Object.defineProperty(globalThis, e, {
			configurable: !0,
			get: () => {
				if (void 0 !== t) return t;
				if (g) {
					let t = Error(`rune_outside_svelte
The \`${e}\` rune is only available inside \`.svelte\` and \`.svelte.js/ts\` files`);
					throw ((t.name = "Svelte error"), t);
				}
				throw Error("rune_outside_svelte");
			},
			set: (e) => {
				t = e;
			},
		});
	}
});
/**
 * @package svelte
 * @version 5.62.0
 * @source https://unpkg.com/svelte@5.62.0/src/internal/client/proxy.js
 * @license MIT
 */
/** @line 416 */
(function e6(e, t) {
	return "symbol" == typeof t
		? `${e}[Symbol(${t.description ?? ""})]`
		: e2.test(t)
			? `${e}.${t}`
			: /^\d+$/.test(t)
				? `${e}[${t}]`
				: `${e}['${t}']`;
});
/**
 * @package svelte
 * @version 5.61.1
 * @source https://unpkg.com/svelte@5.61.1/src/internal/client/reactivity/effects.js
 * @license MIT
 */
/** @line 683 */
() => {
	if (!--i) {
		var l = ce;
		try {
			(s && (s.derived_cache.clear(), Qo(s)), o());
		} finally {
			s && Qo(l);
		}
	}
};
/**
 * @package svelte
 * @version 5.1.0
 * @source https://unpkg.com/svelte@5.1.0/src/internal/client/runtime.js
 * @license MIT
 */
/** @line 552 */
(function tg() {
	if (((e4 = !1), e9 > 1001)) return;
	let e = e5;
	((e5 = []), tb(e), !e4 && ((e9 = 0), g && (e7 = [])));
});
/**
 * @package svelte
 * @version 5.20.0
 * @source https://unpkg.com/svelte@5.20.0/src/internal/client/reactivity/effects.js
 * @license MIT
 */
/** @line 396 */
(function tz(e, t = !1) {
	var n = e.first;
	for (e.first = e.last = null; null !== n;) {
		var r = n.next;
		(tF(n, t), (n = r));
	}
});
/** @line 513 */
(function re(e, t) {
	var r = [];
	(Er(e, r, !0),
		mn(r, () => {
			(W(e), t && t());
		}));
});
/**
 * @package svelte
 * @version 5.62.0
 * @source https://unpkg.com/svelte@5.62.0/src/internal/client/dom/elements/events.js
 * @license MIT
 */
/** @line 193 */
(function $o(e) {
	var t = new Set(),
		r = (n) => {
			for (var o = 0; o < n.length; o++) {
				var i = n[o];
				if (!t.has(i)) {
					t.add(i);
					var s = ds(i);
					for (let _ of [e, document]) {
						var a = gn.get(_);
						a === void 0 && ((a = new Map()), gn.set(_, a));
						var u = a.get(i);
						u === void 0
							? (_.addEventListener(i, ms, { passive: s }), a.set(i, 1))
							: a.set(i, u + 1);
					}
				}
			}
		};
	return (
		r(Sn(ba)),
		vs.add(r),
		() => {
			for (var n of t)
				for (let s of [e, document]) {
					var o = gn.get(s),
						i = o.get(n);
					--i == 0
						? (s.removeEventListener(n, ms), o.delete(n), o.size === 0 && gn.delete(s))
						: o.set(n, i);
				}
			vs.delete(r);
		}
	);
});
/**
 * @package svelte
 * @version 5.1.0
 * @source https://unpkg.com/svelte@5.1.0/src/internal/client/reactivity/deriveds.js
 * @license MIT
 */
(function ei(e) {
	var t = e.children;
	if (null !== t) {
		e.children = null;
		for (var n = 0; n < t.length; n += 1) {
			var r = t[n];
			(2 & r.f) != 0 ? eu(r) : eS(r);
		}
	}
});
/**
 * @package svelte
 * @version 5.20.0
 * @source https://unpkg.com/svelte@5.20.0/src/internal/client/render.js
 * @license MIT
 */
/** @line 241 */
() => {
	for (var u of f) {
		t.removeEventListener(u, Nt);
		var m = Rt.get(u);
		--m === 0 ? (document.removeEventListener(u, Nt), Rt.delete(u)) : Rt.set(u, m);
	}
	(Cr.delete(c), _ !== r && _.parentNode?.removeChild(_));
};
/**
 * @package svelte
 * @version 5.62.0
 * @source https://unpkg.com/svelte@5.62.0/src/internal/client/reactivity/batch.js
 * @license MIT
 */
/** @line 239 */
(function Ni(e) {
	for (let t = rn.length - 1; t >= 0; t--) e.wv >= rn[t] && to[t].push(e);
});
/**
 * @package svelte
 * @version 5.20.0
 * @source https://unpkg.com/svelte@5.20.0/src/internal/client/reactivity/effects.js
 * @license MIT
 */
(function tW(e) {
	var t = e.teardown;
	if (null !== t) {
		let e = eZ,
			n = e6;
		((eZ = !0), (e6 = null));
		try {
			t.call(null);
		} finally {
			((eZ = e), (e6 = n));
		}
	}
});
/**
 * @package svelte
 * @version 5.1.0
 * @source https://unpkg.com/svelte@5.1.0/src/internal/client/runtime.js
 * @license MIT
 */
(function e(t, n) {
	var r = t.first,
		i = [];
	e: for (; null !== r;) {
		var o = r.f,
			l = (32 & o) != 0;
		if (!(l && (512 & o) != 0) && (4096 & o) == 0)
			if ((8 & o) != 0) {
				l ? (r.f ^= 512) : tv(r) && t_(r);
				var a = r.first;
				if (null !== a) {
					r = a;
					continue;
				}
			} else (4 & o) != 0 && i.push(r);
		var u = r.next;
		if (null === u) {
			let e = r.parent;
			for (; null !== e;) {
				if (t === e) break e;
				var s = e.next;
				if (null !== s) {
					r = s;
					continue e;
				}
				e = e.parent;
			}
		}
		r = u;
	}
	for (var c = 0; c < i.length; c++) ((a = i[c]), n.push(a), e(a, n));
});
/**
 * @package svelte
 * @version 5.20.0
 * @source https://unpkg.com/svelte@5.20.0/src/internal/client/reactivity/deriveds.js
 * @license MIT
 */
(function (e) {
	var t,
		n = e8;
	if (
		((e8 = (function (e) {
			for (var t = e.parent; null !== t;) {
				if ((2 & t.f) == 0) return t;
				t = t.parent;
			}
			return null;
		})(e)),
		g)
	) {
		let r = ei;
		ei = new Set();
		try {
			(ey.includes(e) &&
				(function () {
					if (g) {
						let e = Error(`derived_references_self
A derived value cannot reference itself recursively
https://svelte.dev/e/derived_references_self`);
						throw ((e.name = "Svelte error"), e);
					}
					throw Error("https://svelte.dev/e/derived_references_self");
				})(),
				ey.push(e),
				eg(e),
				(t = ts(e)));
		} finally {
			((e8 = n), (ei = r), ey.pop());
		}
	} else
		try {
			(eg(e), (t = ts(e)));
		} finally {
			e8 = n;
		}
	return t;
});
/**
 * @package svelte
 * @version 5.1.0
 * @source https://unpkg.com/svelte@5.1.0/src/internal/client/dom/operations.js
 * @license MIT
 */
/** @line 94 */
(function tX(e) {
	if (!t0) return tJ(e);
	var t = tJ(i);
	return (null === t && (t = i.appendChild(tV())), t1(t), t);
});
/**
 * @package svelte
 * @version 5.1.0
 * @source https://unpkg.com/svelte@5.1.0/src/internal/client/render.js
 * @license MIT
 */
/** @line 240 */
() => {
	for (var e of u) {
		t.removeEventListener(e, ni);
		var r = nE.get(e);
		0 == --r ? (document.removeEventListener(e, ni), nE.delete(e)) : nE.set(e, r);
	}
	(t7.delete(s), nC.delete(c), f !== n && f.parentNode?.removeChild(f));
};
/**
 * @package svelte
 * @version 5.20.0
 * @source https://unpkg.com/svelte@5.20.0/src/internal/client/dom/operations.js
 * @license MIT
 */
/** @line 101 */
(function eV(t, n) {
	if (!eS) return ez(t);
	var r = ez(e);
	if (null === r) r = e.appendChild(eW());
	else if (n && 3 !== r.nodeType) {
		var l = eW();
		return (r?.before(l), eA(l), l);
	}
	return (eA(r), r);
});
/**
 * @package svelte
 * @version 5.62.0
 * @source https://unpkg.com/svelte@5.62.0/src/internal/client/dom/blocks/each.js
 * @license MIT
 */
/** @line 88 */
() => {
	if (i) {
		if ((i.pending.delete(c), i.done.add(c), i.pending.size === 0)) {
			var u = e.outrogroups;
			(Qs(e, Jr(i.done)), u.delete(i), u.size === 0 && (e.outrogroups = null));
		}
	} else n.push(c);
};
/**
 * @package svelte
 * @version 5.62.0
 * @source https://unpkg.com/svelte@5.62.0/src/internal/client/dom/elements/custom-element.js
 * @license MIT
 */
/** @line 82 */
({
	method(e, t, r) {
		if ((super.removeEventListener(e, t, r), this.$$c)) {
			let n = this.$$l_u.get(t);
			n && (n(), this.$$l_u.delete(t));
		}
	},
});
/**
 * @package svelte
 * @version 5.20.0
 * @source https://unpkg.com/svelte@5.20.0/src/internal/client/reactivity/effects.js
 * @license MIT
 */
/** @line 529 */
(function mn(e, t) {
	var r = e.length;
	if (r > 0) {
		var n = () => --r || t();
		for (var o of e) o.out(n);
	} else t();
});
/**
 * @package svelte
 * @version 5.62.0
 * @source https://unpkg.com/svelte@5.62.0/src/internal/client/proxy.js
 * @license MIT
 */
/** @line 237 */
() => {
	var t = eQ(e(a ? r[l] : E), null);
	return (s && eV(t, e6(d, l)), t);
};
/**
 * @package svelte
 * @version 5.1.0
 * @source https://unpkg.com/svelte@5.1.0/src/internal/client/reactivity/effects.js
 * @license MIT
 */
/** @line 369 */
(function qr(e) {
	var t = e.deriveds;
	if (t !== null) {
		e.deriveds = null;
		for (var r = 0; r < t.length; r += 1) St(t[r]);
	}
});
/**
 * @package svelte
 * @version 5.62.0
 * @source https://unpkg.com/svelte@5.62.0/src/internal/client/proxy.js
 * @license MIT
 */
/** @line 301 */
() => {
	var n = eQ(i ? e(t[r]) : E, null);
	return (s && eV(n, e6(d, r)), n);
};
/**
 * @package svelte
 * @version 5.1.0
 * @source https://unpkg.com/svelte@5.1.0/src/internal/client/dev/equality.js
 * @license MIT
 */
/** @line 16 */
(function (e, t) {
	let r = n.call(this, e, t);
	return (-1 === r && -1 !== n.call(tF(this), tF(e), t) && k("array.indexOf(...)"), r);
});
/**
 * @package svelte
 * @version 5.62.0
 * @source https://unpkg.com/svelte@5.62.0/src/internal/client/dom/blocks/each.js
 * @license MIT
 */
/** @line 150 */
(function lc(e) {
	var t = new Set();
	for (let r of e.pending.values()) for (let n of r) t.add(e.items.get(n).e);
	return t;
});
/**
 * @package svelte
 * @version 5.61.1
 * @source https://unpkg.com/svelte@5.61.1/src/index-client.js
 * @license MIT
 */
(function (e) {
	if (!(e in globalThis)) {
		let t;
		Object.defineProperty(globalThis, e, {
			configurable: !0,
			get: () => {
				if (void 0 !== t) return t;
				if (p) {
					let t = Error(`rune_outside_svelte
The \`${e}\` rune is only available inside \`.svelte\` and \`.svelte.js/ts\` files
https://svelte.dev/e/rune_outside_svelte`);
					throw ((t.name = "Svelte error"), t);
				}
				throw Error("https://svelte.dev/e/rune_outside_svelte");
			},
			set: (e) => {
				t = e;
			},
		});
	}
});
/**
 * @package svelte
 * @version 5.20.0
 * @source https://unpkg.com/svelte@5.20.0/src/internal/client/reactivity/effects.js
 * @license MIT
 */
/** @line 375 */
(function cn(e) {
	var t = e.teardown;
	if (t !== null) {
		let r = xr,
			n = $;
		(fn(!0), Y(null));
		try {
			t.call(null);
		} finally {
			(fn(r), Y(n));
		}
	}
});
/**
 * @package svelte
 * @version 5.62.0
 * @source https://unpkg.com/svelte@5.62.0/src/internal/client/dom/elements/custom-element.js
 * @license MIT
 */
/** @line 269 */
(function xf(e) {
	let t = {};
	return (
		e.childNodes.forEach((r) => {
			t[r.slot || "default"] = !0;
		}),
		t
	);
});
/**
 * @package svelte
 * @version 5.20.0
 * @source https://unpkg.com/svelte@5.20.0/src/internal/client/render.js
 * @license MIT
 */
(function () {
	let e = j;
	if (null !== e) {
		let i = e.e;
		if (null !== i) {
			var t = ep,
				n = ev;
			e.e = null;
			try {
				for (var r = 0; r < i.length; r++) {
					var l,
						o = i[r];
					((ep = o.effect), (ev = o.reaction), (l = o.fn), G(4, l, !1));
				}
			} finally {
				((ep = t), (ev = n));
			}
		}
		((j = e.p), s && (M = e.p?.function ?? null), (e.m = !0));
	}
});
/**
 * @package svelte
 * @version 5.62.0
 * @source https://unpkg.com/svelte@5.62.0/src/internal/client/reactivity/effects.js
 * @license MIT
 */
/** @line 634 */
(function th(e) {
	var t = e.parent,
		r = e.prev,
		n = e.next;
	(null !== r && (r.next = n),
		null !== n && (n.prev = r),
		null !== t && (t.first === e && (t.first = n), t.last === e && (t.last = r)));
});
/**
 * @package svelte
 * @version 5.20.0
 * @source https://unpkg.com/svelte@5.20.0/src/internal/client/render.js
 * @license MIT
 */
(e) => {
	for (var t = 0; t < e.length; t++) {
		var r = e[t];
		if (!u.has(r)) {
			u.add(r);
			var l = nu.includes(r);
			n.addEventListener(r, nL, { passive: l });
			var i = nX.get(r);
			void 0 === i
				? (document.addEventListener(r, nL, { passive: l }), nX.set(r, 1))
				: nX.set(r, i + 1);
		}
	}
};
/** @line 174 */
(_) => {
	for (var u = 0; u < _.length; u++) {
		var m = _[u];
		if (!f.has(m)) {
			f.add(m);
			var v = Yi(m);
			t.addEventListener(m, Nt, { passive: v });
			var x = Rt.get(m);
			x === void 0
				? (document.addEventListener(m, Nt, { passive: v }), Rt.set(m, 1))
				: Rt.set(m, x + 1);
		}
	}
};
/**
 * @package svelte
 * @version 5.20.0
 * @source https://unpkg.com/svelte@5.20.0/src/internal/client/reactivity/effects.js
 * @license MIT
 */
/** @line 396 */
(function un(e, t = !1) {
	var r = e.first;
	for (e.first = e.last = null; r !== null;) {
		var n = r.next;
		(W(r, t), (r = n));
	}
});
/**
 * @package svelte
 * @version 5.62.0
 * @source https://unpkg.com/svelte@5.62.0/src/internal/client/dom/elements/custom-element.js
 * @license MIT
 */
/** @line 194 */
({
	method(e, t, r) {
		this.$$r ||
			((e = this.$$g_p(e)),
			(this.$$d[e] = Oo(e, r, this.$$p_d, "toProp")),
			this.$$c?.$set({ [e]: this.$$d[e] }));
	},
});
/**
 * @package svelte
 * @version 5.61.1
 * @source https://unpkg.com/svelte@5.61.1/src/index-client.js
 * @license MIT
 */
() => {
	if (void 0 !== t) return t;
	if (p) {
		let t = Error(`rune_outside_svelte
The \`${e}\` rune is only available inside \`.svelte\` and \`.svelte.js/ts\` files
https://svelte.dev/e/rune_outside_svelte`);
		throw ((t.name = "Svelte error"), t);
	}
	throw Error("https://svelte.dev/e/rune_outside_svelte");
};
/**
 * @package svelte
 * @version 5.20.0
 * @source https://unpkg.com/svelte@5.20.0/src/internal/client/runtime.js
 * @license MIT
 */
/** @line 538 */
(function Ut(e, t) {
	var r = e.deps;
	if (r !== null) for (var n = t; n < r.length; n++) $f(e, r[n]);
});
/**
 * @package svelte
 * @version 5.1.0
 * @source https://unpkg.com/svelte@5.1.0/src/internal/client/render.js
 * @license MIT
 */
/** @line 240 */
() => {
	for (var p of f) {
		t.removeEventListener(p, ht);
		var m = yt.get(p);
		--m === 0 ? (document.removeEventListener(p, ht), yt.delete(p)) : yt.set(p, m);
	}
	(_r.delete(u), an.delete(a), c !== r && c.parentNode?.removeChild(c));
};
