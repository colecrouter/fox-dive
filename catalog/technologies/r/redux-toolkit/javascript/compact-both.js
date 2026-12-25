// Reference data only. Adapted from isolated build functions. See REFERENCES-LICENSE.txt.
/**
 * @package @reduxjs/toolkit
 * @version 2.16.0
 * @source https://unpkg.com/@reduxjs/toolkit@2.16.0/dist/redux-toolkit.modern.mjs
 * @license MIT
 */
/** @line 416 */
({
	method(p) {
		let m = () => i && p(),
			_ = r.subscribe(m);
		return (
			a.set(m, p),
			(c = void 0),
			() => {
				(_(), a.delete(m), (c = void 0));
			}
		);
	},
});
/** @line 508 */
({
	method(o, s) {
		return (
			s.pending && (t[o.pending.type] = s.pending),
			s.rejected && (t[o.rejected.type] = s.rejected),
			s.fulfilled && (t[o.fulfilled.type] = s.fulfilled),
			s.settled && n.push({ matcher: o.settled, reducer: s.settled }),
			i
		);
	},
});
/** @line 427 */
({
	method(p) {
		try {
			return ((i = !p?.meta?.[st]), (o = !i), o && (s || ((s = !0), l(f))), r.dispatch(p));
		} finally {
			i = !0;
		}
	},
});
/** @line 116 */
({
	method(...t) {
		return t.length === 1 && Array.isArray(t[0])
			? new ge(...t[0].concat(this))
			: new ge(...t.concat(this));
	},
});
/** @line 952 */
({
	method(y, { reducerPath: w, ...E } = {}) {
		let v = w ?? o;
		return (y.inject({ reducerPath: v, reducer: h }, E), { ...b, ...d(v, !0) });
	},
});
/** @line 929 */
(function getSelectors(selectState = selectSelf) {
	return getOrInsertComputed(
		getOrInsertComputed(injectedSelectorCache, injected, () => /* @__PURE__ */ new WeakMap()),
		selectState,
		() => {
			const map = {};
			for (const [name2, selector] of Object.entries(options.selectors ?? {}))
				map[name2] = wrapSelector(
					selector,
					selectState,
					() => getOrInsertComputed(injectedStateCache, selectState, getInitialState),
					injected,
				);
			return map;
		},
	);
});
/** @line 407 */
() => {
	((s = !1), o && ((o = !1), (c ??= Array.from(a.values())), c.forEach((p) => p())));
};
/** @line 901 */
(O) => {
	for (let S in v) O.addCase(S, v[S]);
	for (let S of c.sliceMatchers) O.addMatcher(S.matcher, S.reducer);
	for (let S of w) O.addMatcher(S.matcher, S.reducer);
	E && O.addDefaultCase(E);
};
/** @line 383 */
(e, t, n) => (r) => {
	let i = !1,
		o,
		s,
		a = () => {
			i || ((i = !0), t?.(o), clearTimeout(s), r());
		};
	((o = e(a)), (s = setTimeout(a, n)));
};
/** @line 9 */
(...r) => {
	let i = t(...r),
		o = (s, ...a) => i(A(s) ? pe(s) : s, ...a);
	return (Object.assign(o, i), o);
};
/** @line 930 */
() => {
	const map = {};
	for (const [name2, selector] of Object.entries(options.selectors ?? {}))
		map[name2] = wrapSelector(
			selector,
			selectState,
			() => getOrInsertComputed(injectedStateCache, selectState, getInitialState),
			injected,
		);
	return map;
};
/** @line 578 */
(function a(c = o(), l) {
	let f = n[l.type],
		p;
	for (let { matcher: m, reducer: _ } of r) m(l) && _ && (p ??= []).push(_);
	if (!f && !p) return i ? s(c, i, l) : c;
	if ((f && (c = s(c, f, l)), p)) for (let m of p) c = s(c, m, l);
	return c;
});
/** @line 34 */
(function n(...r) {
	if (t) {
		let i = t(...r);
		if (!i) throw new Error(D(0));
		return {
			type: e,
			payload: i.payload,
			...("meta" in i && { meta: i.meta }),
			...("error" in i && { error: i.error }),
		};
	}
	return { type: e, payload: r[0] };
});
/** @line 384 */
(r) => {
	let i = !1,
		o,
		s,
		a = () => {
			i || ((i = !0), t?.(o), clearTimeout(s), r());
		};
	((o = e(a)), (s = setTimeout(a, n)));
};
/** @line 7 */
(...e) => {
	let t = Te(...e),
		n = Object.assign(
			(...r) => {
				let i = t(...r),
					o = (s, ...a) => i(A(s) ? pe(s) : s, ...a);
				return (Object.assign(o, i), o);
			},
			{ withTypes: () => n },
		);
	return n;
};
