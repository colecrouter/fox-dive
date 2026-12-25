// Reference data only. Adapted from isolated build functions. See REFERENCES-LICENSE.txt.
/**
 * @package @solidjs/signals
 * @version 2.0.5
 * @source https://unpkg.com/@solidjs/signals@2.0.5/dist/prod/core/core.js
 * @license MIT
 */
/** @line 447 */
(function ef(e) {
	if (!(e.R & 68)) {
		if (e.R & 1)
			for (let n = e.C; n; n = n.G) {
				let t = n.S;
				if ((t.X && ef(t), e.R & 2)) break;
			}
		((e.R & 2 || (e.m & 1 && e.T?.U && e.ie < L && !e.T?.Ee)) && Ze(e), (e.R = e.R & 937336));
	}
});
/**
 * @package @solidjs/signals
 * @version 2.0.5
 * @source https://unpkg.com/@solidjs/signals@2.0.5/dist/prod/core/owner.js
 * @license MIT
 */
/** @line 172 */
(function Sc(e, n) {
	for (; e.l & 4 && e._parent;) e = e._parent;
	if (e.id != null) return pp(e.id, n ? e.be++ : e.be);
	throw new Error();
});
/**
 * @package @solidjs/signals
 * @version 2.0.5
 * @source https://unpkg.com/@solidjs/signals@2.0.5/dist/prod/core/async.js
 * @license MIT
 */
/** @line 497 */
(function ta(e, n = !1) {
	let t = e.T?.se;
	t && (t.delete(e), t.size)
		? ((e.T.fe = !1), n && (e.m = 1), rr(e, t.values().next().value))
		: qu(e, n);
});
/**
 * @package @solidjs/signals
 * @version 2.0.5
 * @source https://unpkg.com/@solidjs/signals@2.0.5/dist/prod/core/scheduler.js
 * @license MIT
 */
/** @line 935 */
({
	method(n) {
		let t = this.rn[n - 1];
		t.length && ((this.rn[n - 1] = []), Op(t, n));
	},
});
/**
 * @package @solidjs/signals
 * @version 2.0.5
 * @source https://unpkg.com/@solidjs/signals@2.0.5/dist/prod/core/core.js
 * @license MIT
 */
/** @line 1227 */
(function $e(e, n) {
	jr !== null && jr(e);
	let t = e.ue === R ? e.le : e.ue;
	if ((typeof n == "function" && (n = n(t)), Ui && e.l & 2048)) return Ui(e, n);
	e.l & 256 && ne(O(e));
	let r = Ee ? e.ye !== gn : null;
	if (!(!!(e.m & 4) || !!e.T?.Te || (r === !1 ? t !== n : !rt(e, t, n)))) return n;
	bn && Qp(e, t);
	let i = e.ue !== R;
	return (
		i ? e.l & 256 && !j.Y && $p(e) : sn(e),
		(e.ue = r && i && !(e.m & 4 || e.T?.Te) && rt(e, e.le, n) ? e.le : n),
		v !== null && zp(e),
		e.X !== void 0 && (e.ie = L),
		(i && e.we === Dr) || (_e(e), H()),
		n
	);
});
/** @line 1301 */
(function la(e, t, n) {
	let l = nP,
		r = nO;
	((nP = e), (nO = !1));
	try {
		return void 0 === n ? t() : t(n);
	} finally {
		((nP = l), (nO = r));
	}
});
/**
 * @package @solidjs/signals
 * @version 2.0.5
 * @source https://unpkg.com/@solidjs/signals@2.0.5/dist/prod/core/heap.js
 * @license MIT
 */
(function t_(e, t = 2) {
	let n = e.R;
	if (!((3 & n) >= t)) {
		e.R = (-4 & n) | t;
		for (let t = e.o; null !== t; t = t.t) t_(t.u, 1);
	}
});
(function (e, t) {
	tP(e, t);
	let n = e.he;
	for (let t = e.C; t; t = t.G) {
		let e = t.S;
		e.X && e.he >= n && (n = e.he + 1);
	}
	if (e.he !== n) {
		((e.he = n), tA(e, n));
		for (let n = e.o; null !== n; n = n.t) n.u !== e._parent && tO(n.u, t);
	}
});
/**
 * @package @solidjs/signals
 * @version 2.0.5
 * @source https://unpkg.com/@solidjs/signals@2.0.5/dist/prod/core/core.js
 * @license MIT
 */
/** @line 1175 */
(function xa(e, n) {
	return C === null || ot(e, C) || (n?.l & 2304) === 256 || (Ee && Bi(e, n))
		? !1
		: (Y && n && nf && b && e.R >> 24 != 1 && (b.Gt = 1), ve(e, C), !0);
});
/**
 * @package @solidjs/signals
 * @version 2.0.5
 * @source https://unpkg.com/@solidjs/signals@2.0.5/dist/prod/core/owner.js
 * @license MIT
 */
(function C(e, t = !1, n) {
	let l = e.R;
	if (64 & l) return;
	t &&
		(n || null === e.T || (null === e.T.me && null === e.T.Le) || C(e, !1, !0),
		(e.R = 64 | l),
		e.X && (tW(e), ((1 & e.m && e.T?.Re != null) || 2048 & l || to.length) && e9()));
	let r = n ? e.T.me : e.pe;
	for (n ? (e.T.me = null) : (e.pe = null); r;)
		((r.l &= -33), tP(r, eJ), tE(r), (r.Me = r), C(r, !0), (r = r.Ge));
	if ((n || (e.be = 0), t && !n && !(32 & l) && null !== e._parent && !(64 & e._parent.R))) {
		let t = e.Me,
			n = e.Ge;
		(null !== t ? (t.Ge = n) : (e._parent.pe = n), null !== n && (n.Me = t), (e.Me = null));
	}
	if (
		((function (e, t) {
			let n = t ? e.T.Le : e.ke;
			if (n)
				if ((t ? (e.T.Le = null) : (e.ke = null), Array.isArray(n)))
					for (let e = n.length - 1; e >= 0; e--) M(n[e]);
				else M(n);
		})(e, n),
		t && e.ze)
	) {
		let t = e.ze;
		((e.ze = void 0), M(t));
	}
});
/**
 * @package @solidjs/signals
 * @version 2.0.5
 * @source https://unpkg.com/@solidjs/signals@2.0.5/dist/prod/core/async.js
 * @license MIT
 */
/** @line 23 */
(function tL(e, t) {
	let n = e.T?.se;
	return !!n?.delete(t) && (n.size || (e.T.se = void 0), !0);
});
/**
 * @package @solidjs/signals
 * @version 2.0.5
 * @source https://unpkg.com/@solidjs/signals@2.0.5/dist/prod/core/owner.js
 * @license MIT
 */
/** @line 149 */
(function hp(e, n) {
	let t = n ? e.T.Le : e.ke;
	if (t)
		if ((n ? (e.T.Le = null) : (e.ke = null), Array.isArray(t)))
			for (let r = t.length - 1; r >= 0; r--) go(t[r]);
		else go(t);
});
/**
 * @package @solidjs/signals
 * @version 2.0.5
 * @source https://unpkg.com/@solidjs/signals@2.0.5/dist/prod/core/graph.js
 * @license MIT
 */
/** @line 110 */
(function qc() {
	if (Fo.size !== 0) {
		for (let e of Fo) !e.o && e.l & 32 && !(e.m & 1) && !(e.R & 96) && Yt(e);
		Fo.clear();
	}
});
/**
 * @package @solidjs/signals
 * @version 2.0.5
 * @source https://unpkg.com/@solidjs/signals@2.0.5/dist/prod/core/async.js
 * @license MIT
 */
/** @line 291 */
(d, m) => {
	if (e.T?.Ee !== n || (e.R & 2 && !(Nn && e.m & 4))) return;
	let p = Nn && ln.some((g) => g.ue !== R),
		T = e.m & 4;
	if ((ta(e), t)) {
		if (!t(d, T, u)) return;
	} else $e(e, () => d);
	(e.ue === R && ((e.Ie = !1), nt(e)), en(e), H(), (m || !p) && xe(), m?.());
};
/**
 * @package @solidjs/signals
 * @version 2.0.5
 * @source https://unpkg.com/@solidjs/signals@2.0.5/dist/prod/core/scheduler.js
 * @license MIT
 */
/** @line 317 */
(function ne(e) {
	if (Y && e?.P) return;
	let n = e && nr(e),
		t = C;
	(t === null ? (e === null || n) && (C = n || er(!1)) : n && Zn(n, t), j.Y || H());
});
/**
 * @package @solidjs/signals
 * @version 2.0.5
 * @source https://unpkg.com/@solidjs/signals@2.0.5/dist/prod/core/async.js
 * @license MIT
 */
/** @line 74 */
(function tY(e, t) {
	let n = new E(),
		l = (e) => {
			let r = n.has(e);
			!1 === t(e, r) || r || (n.add(e), tG(e, l));
		};
	tG(e, l);
});
/**
 * @package @solidjs/signals
 * @version 2.0.5
 * @source https://unpkg.com/@solidjs/signals@2.0.5/dist/prod/core/scheduler.js
 * @license MIT
 */
/** @line 647 */
(function H() {
	if (ko) {
		Tp();
		return;
	}
	Cr || ((Cr = !0), !Ou && !j.Y && queueMicrotask(xe));
});
/**
 * @package @solidjs/signals
 * @version 2.0.5
 * @source https://unpkg.com/@solidjs/signals@2.0.5/dist/prod/core/heap.js
 * @license MIT
 */
/** @line 64 */
(function tP(e, t) {
	let n = e.R;
	if (!(24 & n)) return;
	e.R = -25 & n;
	let l = e.he;
	if (e.We === e) t.et[l] = void 0;
	else {
		let n = e.ve,
			r = t.et[l],
			i = n ?? r;
		(e === r ? (t.et[l] = n) : (e.We.ve = n), (i.We = e.We));
	}
	((e.We = e), (e.ve = void 0));
});
/**
 * @package @solidjs/signals
 * @version 2.0.5
 * @source https://unpkg.com/@solidjs/signals@2.0.5/dist/prod/core/async.js
 * @license MIT
 */
/** @line 334 */
(d, m) => {
	let p = d[Symbol.asyncIterator](),
		T = !1,
		g = !1,
		w = !m,
		I = () => {
			if (!g) {
				g = !0;
				try {
					let Ie = p.return?.();
					Ue(Ie) && Ie.then(void 0, () => {});
				} catch {}
			}
		};
	(Qe(I, m), (te(e).Se = I));
	let J = () => {
			try {
				f() || ee();
			} catch (Ie) {
				u(Ie);
			}
		},
		ee = () => {
			let Ie,
				le,
				he = !1,
				x = !1,
				Z = !0,
				Ne = p.next();
			if (
				((Ue(Ne)
					? Ne
					: {
							then: (Ve) => {
								Ve(Ne);
							},
						}
				).then(
					(Ve) => {
						if (Z && w) ((Ie = Ve), (he = !0), Ve.done && (g = !0));
						else {
							if (e.T?.Ee !== n) return;
							Ve.done ? ((g = !0), T ? (H(), xe()) : s(void 0), f()) : ((T = !0), s(Ve.value, J));
						}
					},
					(Ve) => {
						Z && w ? ((le = Ve), (x = !0)) : e.T?.Ee === n && ((g = !0), u(Ve), f());
					},
				),
				(Z = !1),
				x)
			) {
				if (((g = !0), u(le), w)) throw le;
				return !0;
			}
			return he && !Ie.done ? ((l = Ie.value), (T = !0), ee()) : he && Ie.done;
		},
		oe = ee();
	return ((w = !1), T || oe);
};
/**
 * @package @solidjs/signals
 * @version 2.0.5
 * @source https://unpkg.com/@solidjs/signals@2.0.5/dist/prod/core/core.js
 * @license MIT
 */
(function n2(e, t) {
	if (512 & e.R) ((e.R &= -513), nU(e, !0));
	else if (64 & e.R && 32 & e.l) {
		let t = e._parent;
		if (null !== t) {
			if (64 & t.R) {
				e.l &= -33;
				return;
			}
			32 & e.R || H(t, e);
		}
		nU(e, !0);
	}
});
/**
 * @package @solidjs/signals
 * @version 2.0.5
 * @source https://unpkg.com/@solidjs/signals@2.0.5/dist/prod/core/async.js
 * @license MIT
 */
/** @line 74 */
(function Ku(e, n) {
	let t = new ct(),
		r = (o) => {
			let i = t.has(o);
			n(o, i) !== !1 && !i && (t.add(o), Rt(o, r));
		};
	Rt(e, r);
});
/**
 * @package @solidjs/signals
 * @version 2.0.5
 * @source https://unpkg.com/@solidjs/signals@2.0.5/dist/prod/core/owner.js
 * @license MIT
 */
/** @line 293 */
(function He(e) {
	let n = v,
		t = e?.transparent ?? !1,
		r = {
			id: Gi(e, t, n),
			l: t ? 4 : 0,
			R: 0,
			Qe: !0,
			Ke: n?.Qe ? n.Ke : n,
			pe: null,
			Ge: null,
			Me: null,
			ke: null,
			A: n?.A || To,
			be: 0,
			T: null,
			_parent: n,
			dispose: _c,
		};
	return (n && Pi(n, r), r);
});
/**
 * @package @solidjs/signals
 * @version 2.0.5
 * @source https://unpkg.com/@solidjs/signals@2.0.5/dist/prod/core/graph.js
 * @license MIT
 */
(function tH(e, t) {
	let n = t._;
	if (null !== n && n.S === e) return;
	let l = null,
		r = 4 & t.R;
	if (r && null !== (l = null !== n ? n.G : t.C) && l.S === e) return ((l.Ne = t.de), (t._ = l));
	let i = e.Ze;
	if (null !== i && i.u === t && (!r || i.Ne === t.de)) return;
	let u = (t._ = e.Ze = { S: e, u: t, G: l, en: i, t: null, Ne: t.de });
	(null !== n ? (n.G = u) : (t.C = u), null !== i ? (i.t = u) : (e.o = u), td++);
});
/**
 * @package @solidjs/signals
 * @version 2.0.5
 * @source https://unpkg.com/@solidjs/signals@2.0.5/dist/prod/core/async.js
 * @license MIT
 */
/** @line 43 */
(function Mu(e, n) {
	for (let t = e.C; t; t = t.G) {
		let r = t.S;
		if (!(r.R & 64) && (r === n ? r.m & 1 : r.T?.se?.has(n))) return !0;
	}
	return !1;
});
/**
 * @package @solidjs/signals
 * @version 2.0.5
 * @source https://unpkg.com/@solidjs/signals@2.0.5/dist/prod/core/heap.js
 * @license MIT
 */
/** @line 111 */
(function Ip(e, n) {
	Be(e, n);
	let t = e.he;
	for (let r = e.C; r; r = r.G) {
		let o = r.S;
		o.X && o.he >= t && (t = o.he + 1);
	}
	if (e.he !== t) {
		((e.he = t), Go(e, t));
		for (let r = e.o; r !== null; r = r.t) r.u !== e._parent && Ji(r.u, n);
	}
});
/**
 * @package @solidjs/signals
 * @version 2.0.5
 * @source https://unpkg.com/@solidjs/signals@2.0.5/dist/prod/core/async.js
 * @license MIT
 */
/** @line 485 */
(function qu(e, n = !1) {
	(e.T?.se && ju(e), e.T?.fe && (e.T.fe = !1), (e.m = n ? 0 : e.m & 4), e.T?.U && rr(e));
	let t = Yu(e);
	t && t.call(e);
});
/**
 * @package @solidjs/signals
 * @version 2.0.5
 * @source https://unpkg.com/@solidjs/signals@2.0.5/dist/prod/core/core.js
 * @license MIT
 */
(function nC(e) {
	if (!(68 & e.R)) {
		if (1 & e.R)
			for (let t = e.C; t; t = t.G) {
				let n = t.S;
				if ((n.X && nC(n), 2 & e.R)) break;
			}
		((2 & e.R || (1 & e.m && e.T?.U && e.ie < eQ && !e.T?.Ee)) && nU(e), (e.R = 937336 & e.R));
	}
});
/**
 * @package @solidjs/signals
 * @version 2.0.5
 * @source https://unpkg.com/@solidjs/signals@2.0.5/dist/prod/core/owner.js
 * @license MIT
 */
/** @line 254 */
(function Qe(e, n = v) {
	return (n && (n.ke ? (Array.isArray(n.ke) ? n.ke.push(e) : (n.ke = [n.ke, e])) : (n.ke = e)), e);
});
/** @line 141 */
(function Pi(e, n) {
	let t = e.pe;
	((n.Me = null), (n.Ge = t), t !== null && (t.Me = n), (e.pe = n));
});
/**
 * @package @solidjs/signals
 * @version 2.0.5
 * @source https://unpkg.com/@solidjs/signals@2.0.5/dist/prod/core/scheduler.js
 * @license MIT
 */
({
	method(e, t, n, l) {
		return !!eo?.(e, n & t, l) || (!!(1 & t) && (1 & n && null === eE && eW(null), !0));
	},
});
/**
 * @package @solidjs/signals
 * @version 2.0.5
 * @source https://unpkg.com/@solidjs/signals@2.0.5/dist/prod/core/async.js
 * @license MIT
 */
/** @line 339 */
() => {
	if (!g) {
		g = !0;
		try {
			let Ie = p.return?.();
			Ue(Ie) && Ie.then(void 0, () => {});
		} catch {}
	}
};
/**
 * @package @solidjs/signals
 * @version 2.0.5
 * @source https://unpkg.com/@solidjs/signals@2.0.5/dist/prod/core/core.js
 * @license MIT
 */
/** @line 1301 */
(function me(e, n, t) {
	let r = v,
		o = X;
	((v = e), (X = !1));
	try {
		return t === void 0 ? n() : n(t);
	} finally {
		((v = r), (X = o));
	}
});
/**
 * @package @solidjs/signals
 * @version 2.0.5
 * @source https://unpkg.com/@solidjs/signals@2.0.5/dist/prod/core/scheduler.js
 * @license MIT
 */
({
	method(e) {
		let t = this.rn[e - 1];
		t.length &&
			((this.rn[e - 1] = []),
			(function (e, t) {
				for (let n = 0; n < e.length; n++) e[n](t);
			})(t, e));
	},
});
/** @line 268 */
(function eU(e, t) {
	if ((tw.Y && !t) || null !== eI) return eW(e);
	(null === eM ? (eM = eq(e)) : eD(eq(e), eM), e9());
});
/**
 * @package @solidjs/signals
 * @version 2.0.5
 * @source https://unpkg.com/@solidjs/signals@2.0.5/dist/prod/core/async.js
 * @license MIT
 */
/** @line 76 */
(e) => {
	let r = n.has(e);
	!1 === t(e, r) || r || (n.add(e), tG(e, l));
};
/**
 * @package @solidjs/signals
 * @version 2.0.5
 * @source https://unpkg.com/@solidjs/signals@2.0.5/dist/prod/core/scheduler.js
 * @license MIT
 */
/** @line 1078 */
(function bo(e) {
	for (let n = 0; n < 2; n++) (Xt(j.rn[n], e.rn[n]), (e.rn[n] = []));
});
