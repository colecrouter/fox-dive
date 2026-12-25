// Reference data only. Adapted from readable and minified builds, with isolated function wrappers and formatting.
// See REFERENCES-LICENSE.txt for upstream notices.
/**
 * @package solid-js
 * @version 2.0.5
 * @source https://unpkg.com/solid-js@2.0.5/dist/solid.js
 * @license MIT
 */
/** @line 8 */
(function brandFrom(source, iterable) {
	const s = source;
	const observable = Symbol.observable;
	if (
		typeof s === "function" ||
		typeof s?.subscribe === "function" ||
		typeof s?.["@@observable"] === "function" ||
		(observable && typeof s?.[observable] === "function")
	)
		iterable[LIVE_SOURCE$1] = true;
	return iterable;
});
/** @line 8 */
(function DE(e, n) {
	let t = e,
		r = Symbol.observable;
	return (
		(typeof t == "function" ||
			typeof t?.subscribe == "function" ||
			typeof t?.["@@observable"] == "function" ||
			(r && typeof t?.[r] == "function")) &&
			(n[Uh] = !0),
		n
	);
});
/** @line 21 */
(function createContext2(defaultValue, options) {
	const id = Symbol((options && options.name) || "");
	function provider(props) {
		const value2 = props.value;
		const c = createMemo((p) => (p || setContext(provider, value2), props.children), {
			lazy: true,
		});
		return createMemo((p) => (p || setContext(provider, value2), flatten(c())), {
			lazy: true,
			sync: true,
		});
	}
	provider.id = id;
	provider.defaultValue = defaultValue;
	return provider;
});
/** @line 21 */
(function FE(e, n) {
	let t = Symbol((n && n.name) || "");
	function r(o) {
		let i = o.value,
			l = Oe((u) => (u || Qo(r, i), o.children), { lazy: !0 });
		return Oe((u) => (u || Qo(r, i), Vt(l())), { lazy: !0, sync: !0 });
	}
	return ((r.id = t), (r.defaultValue = e), r);
});
/** @line 21 */
(function fb(e, t) {
	function n(e) {
		let t = e.value,
			l = rk((l) => (l || lZ(n, t), e.children), { lazy: !0 });
		return rk((e) => (e || lZ(n, t), op(l())), { lazy: !0, sync: !0 });
	}
	return ((n.id = Symbol((t && t.name) || "")), (n.defaultValue = e), n);
});
/** @line 23 */
(function provider(props) {
	const value2 = props.value;
	const c = createMemo((p) => (p || setContext(provider, value2), props.children), {
		lazy: true,
	});
	return createMemo((p) => (p || setContext(provider, value2), flatten(c())), {
		lazy: true,
		sync: true,
	});
});
/** @line 23 */
(function r(o) {
	let i = o.value,
		l = Oe((u) => (u || Qo(r, i), o.children), { lazy: !0 });
	return Oe((u) => (u || Qo(r, i), Vt(l())), { lazy: !0, sync: !0 });
});
/** @line 40 */
(function children(fn) {
	const c = createMemo(fn, {
		lazy: true,
	});
	const memo = createMemo(() => flatten(c()), {
		lazy: true,
		sync: true,
	});
	memo.toArray = () => {
		const v = memo();
		return Array.isArray(v) ? v : v != null ? [v] : [];
	};
	return memo;
});
/** @line 40 */
(function Lh(e) {
	let n = Oe(e, { lazy: !0 }),
		t = Oe(() => Vt(n()), { lazy: !0, sync: !0 });
	return (
		(t.toArray = () => {
			let r = t();
			return Array.isArray(r) ? r : r != null ? [r] : [];
		}),
		t
	);
});
/** @line 40 */
(function fT(e) {
	let t = rk(e, { lazy: !0 }),
		n = rk(() => op(t()), { lazy: !0, sync: !0 });
	return (
		(n.toArray = () => {
			let e = n();
			return Array.isArray(e) ? e : null != e ? [e] : [];
		}),
		n
	);
});
/** @line 55 */
(function createShadowDraft(realDraft, shallow) {
	const shadow = shallow
		? Array.isArray(realDraft)
			? realDraft.slice()
			: {
					...realDraft,
				}
		: JSON.parse(JSON.stringify(realDraft));
	let useShadow = true;
	return {
		proxy: new Proxy(shadow, {
			get(_, prop) {
				return useShadow ? shadow[prop] : realDraft[prop];
			},
			set(_, prop, value2) {
				if (useShadow) {
					shadow[prop] = value2;
					return true;
				}
				return Reflect.set(realDraft, prop, value2);
			},
			deleteProperty(_, prop) {
				if (useShadow) {
					delete shadow[prop];
					return true;
				}
				return Reflect.deleteProperty(realDraft, prop);
			},
			has(_, prop) {
				return prop in (useShadow ? shadow : realDraft);
			},
			ownKeys() {
				return Reflect.ownKeys(useShadow ? shadow : realDraft);
			},
			getOwnPropertyDescriptor(_, prop) {
				return Object.getOwnPropertyDescriptor(useShadow ? shadow : realDraft, prop);
			},
		}),
		activate() {
			useShadow = false;
		},
	};
});
/** @line 55 */
(function jh(e, n) {
	let t = n ? (Array.isArray(e) ? e.slice() : { ...e }) : JSON.parse(JSON.stringify(e)),
		r = !0;
	return {
		proxy: new Proxy(t, {
			get(o, i) {
				return r ? t[i] : e[i];
			},
			set(o, i, l) {
				return r ? ((t[i] = l), !0) : Reflect.set(e, i, l);
			},
			deleteProperty(o, i) {
				return r ? (delete t[i], !0) : Reflect.deleteProperty(e, i);
			},
			has(o, i) {
				return i in (r ? t : e);
			},
			ownKeys() {
				return Reflect.ownKeys(r ? t : e);
			},
			getOwnPropertyDescriptor(o, i) {
				return Object.getOwnPropertyDescriptor(r ? t : e, i);
			},
		}),
		activate() {
			r = !1;
		},
	};
});
/** @line 55 */
(function fR(e, t) {
	let n = t ? (Array.isArray(e) ? e.slice() : { ...e }) : JSON.parse(JSON.stringify(e)),
		l = !0;
	return {
		proxy: new Proxy(n, {
			get: (t, r) => (l ? n[r] : e[r]),
			set: (t, r, i) => (l ? ((n[r] = i), !0) : Reflect.set(e, r, i)),
			deleteProperty: (t, r) => (l ? (delete n[r], !0) : Reflect.deleteProperty(e, r)),
			has: (t, r) => r in (l ? n : e),
			ownKeys: () => Reflect.ownKeys(l ? n : e),
			getOwnPropertyDescriptor: (t, r) => Object.getOwnPropertyDescriptor(l ? n : e, r),
		}),
		activate() {
			l = !1;
		},
	};
});
/** @line 94 */
(function quietAnswer(thenable) {
	let step = 0;
	return {
		[Symbol.asyncIterator]() {
			return {
				next() {
					if (step === 0) {
						step = 1;
						return syncThenable({
							done: false,
							value: void 0,
						});
					}
					if (step === 1) {
						step = 2;
						return thenable.then((v) => ({
							done: false,
							value: v,
						}));
					}
					return Promise.resolve({
						done: true,
						value: void 0,
					});
				},
			};
		},
	};
});
/** @line 94 */
(function xE(e) {
	let n = 0;
	return {
		[Symbol.asyncIterator]() {
			return {
				next() {
					return n === 0
						? ((n = 1), po({ done: !1, value: void 0 }))
						: n === 1
							? ((n = 2), e.then((t) => ({ done: !1, value: t })))
							: Promise.resolve({ done: !0, value: void 0 });
				},
			};
		},
	};
});
/** @line 97 */
({
	method() {
		return {
			next() {
				if (step === 0) {
					step = 1;
					return syncThenable({
						done: false,
						value: void 0,
					});
				}
				if (step === 1) {
					step = 2;
					return thenable.then((v) => ({
						done: false,
						value: v,
					}));
				}
				return Promise.resolve({
					done: true,
					value: void 0,
				});
			},
		};
	},
});
/** @line 97 */
({
	method() {
		return {
			next() {
				return n === 0
					? ((n = 1), po({ done: !1, value: void 0 }))
					: n === 1
						? ((n = 2), e.then((t) => ({ done: !1, value: t })))
						: Promise.resolve({ done: !0, value: void 0 });
			},
		};
	},
});
/** @line 99 */
({
	method() {
		if (step === 0) {
			step = 1;
			return syncThenable({
				done: false,
				value: void 0,
			});
		}
		if (step === 1) {
			step = 2;
			return thenable.then((v) => ({
				done: false,
				value: v,
			}));
		}
		return Promise.resolve({
			done: true,
			value: void 0,
		});
	},
});
/** @line 99 */
({
	method() {
		return n === 0
			? ((n = 1), po({ done: !1, value: void 0 }))
			: n === 1
				? ((n = 2), e.then((t) => ({ done: !1, value: t })))
				: Promise.resolve({ done: !0, value: void 0 });
	},
});
/** @line 123 */
(function hydrateStoreFromAsyncIterable(coreFn, fn, initialValue, options) {
	const parent = getOwner();
	const expectedId = peekNextChildId(parent);
	if (!sharedConfig.has(expectedId)) return null;
	const loaded = sharedConfig.load(expectedId);
	if (!isAsyncIterable(loaded)) return null;
	const srcIt = loaded[Symbol.asyncIterator]();
	const loading = hasLoadingWindow(options);
	let isFirst = true;
	let buffered = null;
	let terminal = false;
	const fail = (e) => {
		terminal = true;
		throw e;
	};
	return coreFn(
		(draft) => {
			if (terminal) return fn(draft);
			const { proxy } = createShadowDraft(draft, options?.shallow);
			subFetch(fn, proxy);
			const process = (res) => {
				if (res.done) {
					terminal = true;
					return {
						done: true,
						value: void 0,
					};
				}
				if (isFirst) {
					isFirst = false;
					setSnapshotCapture(false);
					try {
						if (Array.isArray(res.value)) {
							for (let i = 0; i < res.value.length; i++) draft[i] = res.value[i];
							draft.length = res.value.length;
						} else {
							for (const key of Object.keys(draft)) {
								if (!(key in res.value)) delete draft[key];
							}
							Object.assign(draft, res.value);
						}
					} finally {
						setSnapshotCapture(true);
					}
				} else {
					applyPatches(draft, res.value);
				}
				return {
					done: false,
					value: void 0,
				};
			};
			return {
				[Symbol.asyncIterator]() {
					return {
						next() {
							if (isFirst) {
								const r2 = srcIt.next();
								if (r2 && typeof r2.then === "function")
									return {
										then(fn2, rej) {
											r2.then(
												(v) => {
													let out;
													try {
														out = process(v);
													} catch (e) {
														terminal = true;
														rej(e);
														return;
													}
													fn2(out);
												},
												(e) => {
													terminal = true;
													rej(e);
												},
											);
										},
									};
								if (loading) {
									return new Promise((resolvePull) => {
										onHydrationEnd(() => resolvePull(process(r2)));
									});
								}
								return syncThenable(process(r2));
							}
							if (buffered) {
								const b = buffered;
								buffered = null;
								return b.then(process, fail);
							}
							let r = srcIt.next();
							if (r && typeof r.then === "function") {
								return r.then(process, fail);
							}
							return new Promise((resolvePull) => {
								onHydrationEnd(() => {
									let result = process(r);
									while (!r.done) {
										const peek2 = srcIt.next();
										if (peek2 && typeof peek2.then === "function") {
											buffered = peek2;
											break;
										}
										r = peek2;
										if (!r.done) result = process(r);
									}
									resolvePull(result);
								});
							});
						},
						return(value2) {
							buffered = null;
							return forwardIteratorReturn(srcIt, value2);
						},
					};
				},
			};
		},
		initialValue,
		options,
	);
});
/** @line 123 */
(function VE(e, n, t, r) {
	let o = V(),
		i = It(o);
	if (!_.has(i)) return null;
	let l = _.load(i);
	if (!Wt(l)) return null;
	let u = l[Symbol.asyncIterator](),
		s = bi(r),
		f = !0,
		c = null,
		a = !1,
		h = (d) => {
			throw ((a = !0), d);
		};
	return e(
		(d) => {
			if (a) return n(d);
			let { proxy: m } = jh(d, r?.shallow);
			ki(n, m);
			let p = (T) => {
				if (T.done) return ((a = !0), { done: !0, value: void 0 });
				if (f) {
					((f = !1), gt(!1));
					try {
						if (Array.isArray(T.value)) {
							for (let g = 0; g < T.value.length; g++) d[g] = T.value[g];
							d.length = T.value.length;
						} else {
							for (let g of Object.keys(d)) g in T.value || delete d[g];
							Object.assign(d, T.value);
						}
					} finally {
						gt(!0);
					}
				} else Jh(d, T.value);
				return { done: !1, value: void 0 };
			};
			return {
				[Symbol.asyncIterator]() {
					return {
						next() {
							if (f) {
								let g = u.next();
								return g && typeof g.then == "function"
									? {
											then(w, I) {
												g.then(
													(J) => {
														let ee;
														try {
															ee = p(J);
														} catch (oe) {
															((a = !0), I(oe));
															return;
														}
														w(ee);
													},
													(J) => {
														((a = !0), I(J));
													},
												);
											},
										}
									: s
										? new Promise((w) => {
												Ci(() => w(p(g)));
											})
										: po(p(g));
							}
							if (c) {
								let g = c;
								return ((c = null), g.then(p, h));
							}
							let T = u.next();
							return T && typeof T.then == "function"
								? T.then(p, h)
								: new Promise((g) => {
										Ci(() => {
											let w = p(T);
											for (; !T.done;) {
												let I = u.next();
												if (I && typeof I.then == "function") {
													c = I;
													break;
												}
												((T = I), T.done || (w = p(T)));
											}
											g(w);
										});
									});
						},
						return(T) {
							return ((c = null), Ru(u, T));
						},
					};
				},
			};
		},
		t,
		r,
	);
});
/** @line 138 */
(draft) => {
	if (terminal) return fn(draft);
	const { proxy } = createShadowDraft(draft, options?.shallow);
	subFetch(fn, proxy);
	const process = (res) => {
		if (res.done) {
			terminal = true;
			return {
				done: true,
				value: void 0,
			};
		}
		if (isFirst) {
			isFirst = false;
			setSnapshotCapture(false);
			try {
				if (Array.isArray(res.value)) {
					for (let i = 0; i < res.value.length; i++) draft[i] = res.value[i];
					draft.length = res.value.length;
				} else {
					for (const key of Object.keys(draft)) {
						if (!(key in res.value)) delete draft[key];
					}
					Object.assign(draft, res.value);
				}
			} finally {
				setSnapshotCapture(true);
			}
		} else {
			applyPatches(draft, res.value);
		}
		return {
			done: false,
			value: void 0,
		};
	};
	return {
		[Symbol.asyncIterator]() {
			return {
				next() {
					if (isFirst) {
						const r2 = srcIt.next();
						if (r2 && typeof r2.then === "function")
							return {
								then(fn2, rej) {
									r2.then(
										(v) => {
											let out;
											try {
												out = process(v);
											} catch (e) {
												terminal = true;
												rej(e);
												return;
											}
											fn2(out);
										},
										(e) => {
											terminal = true;
											rej(e);
										},
									);
								},
							};
						if (loading) {
							return new Promise((resolvePull) => {
								onHydrationEnd(() => resolvePull(process(r2)));
							});
						}
						return syncThenable(process(r2));
					}
					if (buffered) {
						const b = buffered;
						buffered = null;
						return b.then(process, fail);
					}
					let r = srcIt.next();
					if (r && typeof r.then === "function") {
						return r.then(process, fail);
					}
					return new Promise((resolvePull) => {
						onHydrationEnd(() => {
							let result = process(r);
							while (!r.done) {
								const peek2 = srcIt.next();
								if (peek2 && typeof peek2.then === "function") {
									buffered = peek2;
									break;
								}
								r = peek2;
								if (!r.done) result = process(r);
							}
							resolvePull(result);
						});
					});
				},
				return(value2) {
					buffered = null;
					return forwardIteratorReturn(srcIt, value2);
				},
			};
		},
	};
};
/** @line 138 */
(d) => {
	if (a) return n(d);
	let { proxy: m } = jh(d, r?.shallow);
	ki(n, m);
	let p = (T) => {
		if (T.done) return ((a = !0), { done: !0, value: void 0 });
		if (f) {
			((f = !1), gt(!1));
			try {
				if (Array.isArray(T.value)) {
					for (let g = 0; g < T.value.length; g++) d[g] = T.value[g];
					d.length = T.value.length;
				} else {
					for (let g of Object.keys(d)) g in T.value || delete d[g];
					Object.assign(d, T.value);
				}
			} finally {
				gt(!0);
			}
		} else Jh(d, T.value);
		return { done: !1, value: void 0 };
	};
	return {
		[Symbol.asyncIterator]() {
			return {
				next() {
					if (f) {
						let g = u.next();
						return g && typeof g.then == "function"
							? {
									then(w, I) {
										g.then(
											(J) => {
												let ee;
												try {
													ee = p(J);
												} catch (oe) {
													((a = !0), I(oe));
													return;
												}
												w(ee);
											},
											(J) => {
												((a = !0), I(J));
											},
										);
									},
								}
							: s
								? new Promise((w) => {
										Ci(() => w(p(g)));
									})
								: po(p(g));
					}
					if (c) {
						let g = c;
						return ((c = null), g.then(p, h));
					}
					let T = u.next();
					return T && typeof T.then == "function"
						? T.then(p, h)
						: new Promise((g) => {
								Ci(() => {
									let w = p(T);
									for (; !T.done;) {
										let I = u.next();
										if (I && typeof I.then == "function") {
											c = I;
											break;
										}
										((T = I), T.done || (w = p(T)));
									}
									g(w);
								});
							});
				},
				return(T) {
					return ((c = null), Ru(u, T));
				},
			};
		},
	};
};
/** @line 138 */
(e) => {
	if (s) return t(e);
	let { proxy: n } = fR(e, l?.shallow);
	fY(t, n);
	let r = (t) => {
		if (t.done) return ((s = !0), { done: !0, value: void 0 });
		if (f) {
			((f = !1), nx(!1));
			try {
				if (Array.isArray(t.value)) {
					for (let n = 0; n < t.value.length; n++) e[n] = t.value[n];
					e.length = t.value.length;
				} else {
					for (let n of Object.keys(e)) n in t.value || delete e[n];
					Object.assign(e, t.value);
				}
			} finally {
				nx(!0);
			}
		} else ct(e, t.value);
		return { done: !1, value: void 0 };
	};
	return {
		[Symbol.asyncIterator]: () => ({
			next() {
				if (f) {
					let e = u.next();
					return e && "function" == typeof e.then
						? {
								then(t, n) {
									e.then(
										(e) => {
											let l;
											try {
												l = r(e);
											} catch (e) {
												((s = !0), n(e));
												return;
											}
											t(l);
										},
										(e) => {
											((s = !0), n(e));
										},
									);
								},
							}
						: o
							? new Promise((t) => {
									fL(() => t(r(e)));
								})
							: fF(r(e));
				}
				if (c) {
					let e = c;
					return ((c = null), e.then(r, a));
				}
				let e = u.next();
				return e && "function" == typeof e.then
					? e.then(r, a)
					: new Promise((t) => {
							fL(() => {
								let n = r(e);
								for (; !e.done;) {
									let t = u.next();
									if (t && "function" == typeof t.then) {
										c = t;
										break;
									}
									(e = t).done || (n = r(e));
								}
								t(n);
							});
						});
			},
			return: (e) => ((c = null), f9(u, e)),
		}),
	};
};
/** @line 144 */
(res) => {
	if (res.done) {
		terminal = true;
		return {
			done: true,
			value: void 0,
		};
	}
	if (isFirst) {
		isFirst = false;
		setSnapshotCapture(false);
		try {
			if (Array.isArray(res.value)) {
				for (let i = 0; i < res.value.length; i++) draft[i] = res.value[i];
				draft.length = res.value.length;
			} else {
				for (const key of Object.keys(draft)) {
					if (!(key in res.value)) delete draft[key];
				}
				Object.assign(draft, res.value);
			}
		} finally {
			setSnapshotCapture(true);
		}
	} else {
		applyPatches(draft, res.value);
	}
	return {
		done: false,
		value: void 0,
	};
};
/** @line 144 */
(T) => {
	if (T.done) return ((a = !0), { done: !0, value: void 0 });
	if (f) {
		((f = !1), gt(!1));
		try {
			if (Array.isArray(T.value)) {
				for (let g = 0; g < T.value.length; g++) d[g] = T.value[g];
				d.length = T.value.length;
			} else {
				for (let g of Object.keys(d)) g in T.value || delete d[g];
				Object.assign(d, T.value);
			}
		} finally {
			gt(!0);
		}
	} else Jh(d, T.value);
	return { done: !1, value: void 0 };
};
/** @line 177 */
({
	method() {
		return {
			next() {
				if (isFirst) {
					const r2 = srcIt.next();
					if (r2 && typeof r2.then === "function")
						return {
							then(fn2, rej) {
								r2.then(
									(v) => {
										let out;
										try {
											out = process(v);
										} catch (e) {
											terminal = true;
											rej(e);
											return;
										}
										fn2(out);
									},
									(e) => {
										terminal = true;
										rej(e);
									},
								);
							},
						};
					if (loading) {
						return new Promise((resolvePull) => {
							onHydrationEnd(() => resolvePull(process(r2)));
						});
					}
					return syncThenable(process(r2));
				}
				if (buffered) {
					const b = buffered;
					buffered = null;
					return b.then(process, fail);
				}
				let r = srcIt.next();
				if (r && typeof r.then === "function") {
					return r.then(process, fail);
				}
				return new Promise((resolvePull) => {
					onHydrationEnd(() => {
						let result = process(r);
						while (!r.done) {
							const peek2 = srcIt.next();
							if (peek2 && typeof peek2.then === "function") {
								buffered = peek2;
								break;
							}
							r = peek2;
							if (!r.done) result = process(r);
						}
						resolvePull(result);
					});
				});
			},
			return(value2) {
				buffered = null;
				return forwardIteratorReturn(srcIt, value2);
			},
		};
	},
});
/** @line 177 */
({
	method() {
		return {
			next() {
				if (f) {
					let g = u.next();
					return g && typeof g.then == "function"
						? {
								then(w, I) {
									g.then(
										(J) => {
											let ee;
											try {
												ee = p(J);
											} catch (oe) {
												((a = !0), I(oe));
												return;
											}
											w(ee);
										},
										(J) => {
											((a = !0), I(J));
										},
									);
								},
							}
						: s
							? new Promise((w) => {
									Ci(() => w(p(g)));
								})
							: po(p(g));
				}
				if (c) {
					let g = c;
					return ((c = null), g.then(p, h));
				}
				let T = u.next();
				return T && typeof T.then == "function"
					? T.then(p, h)
					: new Promise((g) => {
							Ci(() => {
								let w = p(T);
								for (; !T.done;) {
									let I = u.next();
									if (I && typeof I.then == "function") {
										c = I;
										break;
									}
									((T = I), T.done || (w = p(T)));
								}
								g(w);
							});
						});
			},
			return(T) {
				return ((c = null), Ru(u, T));
			},
		};
	},
});
/** @line 177 */
() => ({
	next() {
		if (f) {
			let e = u.next();
			return e && "function" == typeof e.then
				? {
						then(t, n) {
							e.then(
								(e) => {
									let l;
									try {
										l = r(e);
									} catch (e) {
										((s = !0), n(e));
										return;
									}
									t(l);
								},
								(e) => {
									((s = !0), n(e));
								},
							);
						},
					}
				: o
					? new Promise((t) => {
							fL(() => t(r(e)));
						})
					: fF(r(e));
		}
		if (c) {
			let e = c;
			return ((c = null), e.then(r, a));
		}
		let e = u.next();
		return e && "function" == typeof e.then
			? e.then(r, a)
			: new Promise((t) => {
					fL(() => {
						let n = r(e);
						for (; !e.done;) {
							let t = u.next();
							if (t && "function" == typeof t.then) {
								c = t;
								break;
							}
							(e = t).done || (n = r(e));
						}
						t(n);
					});
				});
	},
	return: (e) => ((c = null), f9(u, e)),
});
/** @line 179 */
({
	method() {
		if (isFirst) {
			const r2 = srcIt.next();
			if (r2 && typeof r2.then === "function")
				return {
					then(fn2, rej) {
						r2.then(
							(v) => {
								let out;
								try {
									out = process(v);
								} catch (e) {
									terminal = true;
									rej(e);
									return;
								}
								fn2(out);
							},
							(e) => {
								terminal = true;
								rej(e);
							},
						);
					},
				};
			if (loading) {
				return new Promise((resolvePull) => {
					onHydrationEnd(() => resolvePull(process(r2)));
				});
			}
			return syncThenable(process(r2));
		}
		if (buffered) {
			const b = buffered;
			buffered = null;
			return b.then(process, fail);
		}
		let r = srcIt.next();
		if (r && typeof r.then === "function") {
			return r.then(process, fail);
		}
		return new Promise((resolvePull) => {
			onHydrationEnd(() => {
				let result = process(r);
				while (!r.done) {
					const peek2 = srcIt.next();
					if (peek2 && typeof peek2.then === "function") {
						buffered = peek2;
						break;
					}
					r = peek2;
					if (!r.done) result = process(r);
				}
				resolvePull(result);
			});
		});
	},
});
/** @line 179 */
({
	method() {
		if (f) {
			let g = u.next();
			return g && typeof g.then == "function"
				? {
						then(w, I) {
							g.then(
								(J) => {
									let ee;
									try {
										ee = p(J);
									} catch (oe) {
										((a = !0), I(oe));
										return;
									}
									w(ee);
								},
								(J) => {
									((a = !0), I(J));
								},
							);
						},
					}
				: s
					? new Promise((w) => {
							Ci(() => w(p(g)));
						})
					: po(p(g));
		}
		if (c) {
			let g = c;
			return ((c = null), g.then(p, h));
		}
		let T = u.next();
		return T && typeof T.then == "function"
			? T.then(p, h)
			: new Promise((g) => {
					Ci(() => {
						let w = p(T);
						for (; !T.done;) {
							let I = u.next();
							if (I && typeof I.then == "function") {
								c = I;
								break;
							}
							((T = I), T.done || (w = p(T)));
						}
						g(w);
					});
				});
	},
});
/** @line 179 */
({
	method() {
		if (f) {
			let e = u.next();
			return e && "function" == typeof e.then
				? {
						then(t, n) {
							e.then(
								(e) => {
									let l;
									try {
										l = r(e);
									} catch (e) {
										((s = !0), n(e));
										return;
									}
									t(l);
								},
								(e) => {
									((s = !0), n(e));
								},
							);
						},
					}
				: o
					? new Promise((t) => {
							fL(() => t(r(e)));
						})
					: fF(r(e));
		}
		if (c) {
			let e = c;
			return ((c = null), e.then(r, a));
		}
		let e = u.next();
		return e && "function" == typeof e.then
			? e.then(r, a)
			: new Promise((t) => {
					fL(() => {
						let n = r(e);
						for (; !e.done;) {
							let t = u.next();
							if (t && "function" == typeof t.then) {
								c = t;
								break;
							}
							(e = t).done || (n = r(e));
						}
						t(n);
					});
				});
	},
});
/** @line 183 */
({
	method(fn2, rej) {
		r2.then(
			(v) => {
				let out;
				try {
					out = process(v);
				} catch (e) {
					terminal = true;
					rej(e);
					return;
				}
				fn2(out);
			},
			(e) => {
				terminal = true;
				rej(e);
			},
		);
	},
});
/** @line 183 */
({
	method(w, I) {
		g.then(
			(J) => {
				let ee;
				try {
					ee = p(J);
				} catch (oe) {
					((a = !0), I(oe));
					return;
				}
				w(ee);
			},
			(J) => {
				((a = !0), I(J));
			},
		);
	},
});
/** @line 184 */
(v) => {
	let out;
	try {
		out = process(v);
	} catch (e) {
		terminal = true;
		rej(e);
		return;
	}
	fn2(out);
};
/** @line 184 */
(J) => {
	let ee;
	try {
		ee = p(J);
	} catch (oe) {
		((a = !0), I(oe));
		return;
	}
	w(ee);
};
/** @line 216 */
(resolvePull) => {
	onHydrationEnd(() => {
		let result = process(r);
		while (!r.done) {
			const peek2 = srcIt.next();
			if (peek2 && typeof peek2.then === "function") {
				buffered = peek2;
				break;
			}
			r = peek2;
			if (!r.done) result = process(r);
		}
		resolvePull(result);
	});
};
/** @line 216 */
(g) => {
	Ci(() => {
		let w = p(T);
		for (; !T.done;) {
			let I = u.next();
			if (I && typeof I.then == "function") {
				c = I;
				break;
			}
			((T = I), T.done || (w = p(T)));
		}
		g(w);
	});
};
/** @line 216 */
(t) => {
	fL(() => {
		let n = r(e);
		for (; !e.done;) {
			let t = u.next();
			if (t && "function" == typeof t.then) {
				c = t;
				break;
			}
			(e = t).done || (n = r(e));
		}
		t(n);
	});
};
/** @line 217 */
() => {
	let result = process(r);
	while (!r.done) {
		const peek2 = srcIt.next();
		if (peek2 && typeof peek2.then === "function") {
			buffered = peek2;
			break;
		}
		r = peek2;
		if (!r.done) result = process(r);
	}
	resolvePull(result);
};
/** @line 217 */
() => {
	let w = p(T);
	for (; !T.done;) {
		let I = u.next();
		if (I && typeof I.then == "function") {
			c = I;
			break;
		}
		((T = I), T.done || (w = p(T)));
	}
	g(w);
};
/** @line 217 */
() => {
	let n = r(e);
	for (; !e.done;) {
		let t = u.next();
		if (t && "function" == typeof t.then) {
			c = t;
			break;
		}
		(e = t).done || (n = r(e));
	}
	t(n);
};
/** @line 244 */
(function hydrateStoreLikeFn(coreFn, fn, initialValue, options, ssrSource) {
	if (ssrSource === "client") {
		return withHydrationGate((hydrated) =>
			coreFn(
				(draft) => {
					if (!hydrated()) return UNASKED;
					return fn(draft);
				},
				initialValue,
				options,
			),
		);
	}
	if (ssrSource === "hybrid") {
		const id = peekNextChildId(getOwner());
		if (!sharedConfig.has(id)) return coreFn(fn, initialValue, options);
		const initP = sharedConfig.load(id);
		let takeover;
		const detect = (draft) => {
			const r = fn(draft);
			takeover = isAsyncIterable(r);
			return r;
		};
		const [hydrated, setHydrated] = createSignal(false, {
			ownedWrite: true,
		});
		let live2 = false;
		const flip2 = () => {
			if (!live2) setHydrated(true);
		};
		let adopted2 = false;
		let creating = true;
		let landedOnCreate = false;
		const result = coreFn(
			(draft) => {
				if (live2) return fn(draft);
				if (takeover === false) return readSerializedOrCompute(() => fn(draft), draft, options);
				if (hydrated()) {
					live2 = true;
					const { proxy, activate } = createShadowDraft(draft, options?.shallow);
					const r = fn(proxy);
					if (isAsyncIterable(r)) return wrapFirstYield(r, activate);
					if (r != null && typeof r.then === "function") return quietAnswer(r);
					return r;
				}
				if (adopted2) {
					live2 = true;
					return fn(draft);
				}
				subFetch(detect, draft);
				let answer;
				try {
					answer = readHydratedValue(initP, () => {}, options);
				} catch (e) {
					if (takeover) live2 = true;
					throw e;
				}
				if (!takeover) return answer;
				adopted2 = true;
				if (answer != null && typeof answer.then === "function")
					return adoptedAnswerStream(answer, flip2, () => (live2 = true));
				if (creating) landedOnCreate = true;
				else queueMicrotask(flip2);
				return answer;
			},
			initialValue,
			options,
		);
		creating = false;
		if (landedOnCreate) flip2();
		return result;
	}
	const aiResult = hydrateStoreFromAsyncIterable(coreFn, fn, initialValue, options);
	if (aiResult !== null) return aiResult;
	return coreFn(wrapStoreFn(fn, options), initialValue, options);
});
/** @line 244 */
(function LE(e, n, t, r, o) {
	if (o === "client") return yu((l) => e((u) => (l() ? n(u) : ac), t, r));
	if (o === "hybrid") {
		let l = It(V());
		if (!_.has(l)) return e(n, t, r);
		let u = _.load(l),
			s,
			f = (w) => {
				let I = n(w);
				return ((s = Wt(I)), I);
			},
			[c, a] = $n(!1, { ownedWrite: !0 }),
			h = !1,
			d = () => {
				h || a(!0);
			},
			m = !1,
			p = !0,
			T = !1,
			g = e(
				(w) => {
					if (h) return n(w);
					if (s === !1) return ao(() => n(w), w, r);
					if (c()) {
						h = !0;
						let { proxy: J, activate: ee } = jh(w, r?.shallow),
							oe = n(J);
						return Wt(oe) ? dc(oe, ee) : oe != null && typeof oe.then == "function" ? xE(oe) : oe;
					}
					if (m) return ((h = !0), n(w));
					ki(f, w);
					let I;
					try {
						I = cc(u, () => {}, r);
					} catch (J) {
						throw (s && (h = !0), J);
					}
					return s
						? ((m = !0),
							I != null && typeof I.then == "function"
								? hc(I, d, () => (h = !0))
								: (p ? (T = !0) : queueMicrotask(d), I))
						: I;
				},
				t,
				r,
			);
		return ((p = !1), T && d(), g);
	}
	let i = VE(e, n, t, r);
	return i !== null ? i : e(UE(n, r), t, r);
});
/** @line 271 */
(draft) => {
	if (live2) return fn(draft);
	if (takeover === false) return readSerializedOrCompute(() => fn(draft), draft, options);
	if (hydrated()) {
		live2 = true;
		const { proxy, activate } = createShadowDraft(draft, options?.shallow);
		const r = fn(proxy);
		if (isAsyncIterable(r)) return wrapFirstYield(r, activate);
		if (r != null && typeof r.then === "function") return quietAnswer(r);
		return r;
	}
	if (adopted2) {
		live2 = true;
		return fn(draft);
	}
	subFetch(detect, draft);
	let answer;
	try {
		answer = readHydratedValue(initP, () => {}, options);
	} catch (e) {
		if (takeover) live2 = true;
		throw e;
	}
	if (!takeover) return answer;
	adopted2 = true;
	if (answer != null && typeof answer.then === "function")
		return adoptedAnswerStream(answer, flip2, () => (live2 = true));
	if (creating) landedOnCreate = true;
	else queueMicrotask(flip2);
	return answer;
};
/** @line 271 */
(w) => {
	if (h) return n(w);
	if (s === !1) return ao(() => n(w), w, r);
	if (c()) {
		h = !0;
		let { proxy: J, activate: ee } = jh(w, r?.shallow),
			oe = n(J);
		return Wt(oe) ? dc(oe, ee) : oe != null && typeof oe.then == "function" ? xE(oe) : oe;
	}
	if (m) return ((h = !0), n(w));
	ki(f, w);
	let I;
	try {
		I = cc(u, () => {}, r);
	} catch (J) {
		throw (s && (h = !0), J);
	}
	return s
		? ((m = !0),
			I != null && typeof I.then == "function"
				? hc(I, d, () => (h = !0))
				: (p ? (T = !0) : queueMicrotask(d), I))
		: I;
};
/** @line 271 */
(e) => {
	let n;
	if (s) return t(e);
	if (!1 === r) return fB(() => t(e), e, l);
	if (f()) {
		s = !0;
		let { proxy: n, activate: r } = fR(e, l?.shallow),
			i = t(n);
		if (cn(i)) return cr(i, r);
		if (null != i && "function" == typeof i.then) {
			let e;
			return (
				(e = 0),
				{
					[Symbol.asyncIterator]: () => ({
						next: () =>
							0 === e
								? ((e = 1), fF({ done: !1, value: void 0 }))
								: 1 === e
									? ((e = 2), i.then((e) => ({ done: !1, value: e })))
									: Promise.resolve({ done: !0, value: void 0 }),
					}),
				}
			);
		}
		return i;
	}
	if (d) return ((s = !0), t(e));
	fY(o, e);
	try {
		n = f$(u, () => {}, l);
	} catch (e) {
		throw (r && (s = !0), e);
	}
	return r
		? ((d = !0), null != n && "function" == typeof n.then)
			? ci(n, a, () => (s = !0))
			: (h ? (v = !0) : queueMicrotask(a), n)
		: n;
};
/** @line 326 */
(function hydrationGetNextContextId() {
	const o = getOwner();
	if (!o) throw new Error(`getNextContextId cannot be used under non-hydrating context`);
	if (getContext(NoHydrateContext)) return void 0;
	return getNextChildId(o);
});
/** @line 339 */
(function isClaiming(served2) {
	for (let owner = getOwner(); owner; owner = owner._parent)
		if (owner === _claimOwner || (owner._nc && !served2)) return owner === _claimOwner;
	return !_claimOwner;
});
/** @line 343 */
(function markTopLevelSnapshotScope() {
	if (_snapshotRootOwner) return;
	let owner = getOwner();
	if (!owner) return;
	while (owner._parent) owner = owner._parent;
	markSnapshotScope(owner);
	openLiveScope(owner);
	_snapshotRootOwner = owner;
});
/** @line 343 */
(function ho() {
	if (xn) return;
	let e = V();
	if (e) {
		for (; e._parent;) e = e._parent;
		(Mr(e), zh(e), (xn = e));
	}
});
/** @line 361 */
(function onHydrationEnd(callback) {
	if (_hydrationDone || (!sharedConfig.hydrating && _pendingBoundaries === 0)) {
		queueMicrotask(callback);
		return;
	}
	if (!_hydrationEndCallbacks) _hydrationEndCallbacks = [];
	_hydrationEndCallbacks.push(callback);
});
/** @line 361 */
(function Ci(e) {
	if (jt || (!_.hydrating && Ir === 0)) {
		queueMicrotask(e);
		return;
	}
	(Ai || (Ai = []), Ai.push(e));
});
/** @line 361 */
(function fL(e) {
	fx || (!fO.hydrating && 0 === fA) ? queueMicrotask(e) : (fj || (fj = []), fj.push(e));
});
/** @line 369 */
(function drainHydrationCallbacks() {
	if (_hydrationDone) return;
	_hydrationDone = true;
	_doneValue = true;
	clearSnapshots();
	setSnapshotCapture(false);
	flush();
	const cbs = _hydrationEndCallbacks;
	_hydrationEndCallbacks = null;
	if (cbs) for (const cb of cbs) cb();
	setTimeout(() => {
		if (!_hydrationDone) return;
		if (globalThis._$HY) globalThis._$HY.done = true;
		sharedConfig.registry?.clear();
	});
});
/** @line 369 */
(function Kh() {
	if (jt) return;
	((jt = !0), (Oi = !0), El(), gt(!1), xe());
	let e = Ai;
	if (((Ai = null), e)) for (let n of e) n();
	setTimeout(() => {
		jt && (globalThis._$HY && (globalThis._$HY.done = !0), _.registry?.clear());
	});
});
/** @line 398 */
() => {
	class MockPromise2 {
		catch() {
			return new MockPromise2();
		}
		then() {
			return new MockPromise2();
		}
		finally() {
			return new MockPromise2();
		}
	}
	for (const k of ["all", "allSettled", "any", "race", "reject", "resolve", "try"]) {
		MockPromise2[k] = () => new MockPromise2();
	}
	MockPromise2.withResolvers = () => ({
		promise: new MockPromise2(),
		resolve() {},
		reject() {},
	});
	return MockPromise2;
};
/** @line 398 */
() => {
	class e {
		catch() {
			return new e();
		}
		then() {
			return new e();
		}
		finally() {
			return new e();
		}
	}
	for (let n of ["all", "allSettled", "any", "race", "reject", "resolve", "try"])
		e[n] = () => new e();
	return ((e.withResolvers = () => ({ promise: new e(), resolve() {}, reject() {} })), e);
};
/** @line 421 */
(function subFetch(fn, prev) {
	const ogFetch = fetch;
	const ogPromise = Promise;
	tracing++;
	try {
		window.fetch = () => new MockPromise();
		Promise = MockPromise;
		const result = fn(prev);
		if (
			result &&
			typeof result.next === "function" &&
			typeof result[Symbol.asyncIterator] === "function"
		) {
			const it = result[Symbol.asyncIterator]();
			if (it === result) it.next();
		}
		if (result && typeof result.then === "function") result.then(void 0, noop);
		if (
			IS_DEV &&
			result &&
			(typeof result.then === "function" || typeof result[Symbol.asyncIterator] === "function")
		);
		return result;
	} finally {
		window.fetch = ogFetch;
		Promise = ogPromise;
		tracing--;
	}
});
/** @line 421 */
(function ki(e, n) {
	let t = fetch,
		r = Promise;
	au++;
	try {
		((window.fetch = () => new vh()), (Promise = vh));
		let o = e(n);
		if (o && typeof o.next == "function" && typeof o[Symbol.asyncIterator] == "function") {
			let i = o[Symbol.asyncIterator]();
			i === o && i.next();
		}
		return (
			o && typeof o.then == "function" && o.then(void 0, Ar),
			Ni && o && (typeof o.then == "function" || o[Symbol.asyncIterator]),
			o
		);
	} finally {
		((window.fetch = t), (Promise = r), au--);
	}
});
/** @line 421 */
(function fY(e, t) {
	let n = fetch,
		l = Promise;
	fG++;
	try {
		((window.fetch = () => new fK()), (Promise = fK));
		let n = e(t);
		if (n && "function" == typeof n.next && "function" == typeof n[Symbol.asyncIterator]) {
			let e = n[Symbol.asyncIterator]();
			e === n && e.next();
		}
		return (n && "function" == typeof n.then && n.then(void 0, f_), n);
	} finally {
		((window.fetch = n), (Promise = l), fG--);
	}
});
/** @line 449 */
(write3, adopt) => (x) => {
	flush();
	_hydratingValue = _snapshotRootOwner = !!adopt;
	_claimOwner = ~clock;
	if (adopt) markSnapshotScope(adopt);
	try {
		write3(x);
		flush();
	} finally {
		_claimOwner = _hydratingValue = _snapshotRootOwner = null;
		if (adopt) releaseSnapshotScope(adopt);
		checkHydrationComplete();
	}
};
/** @line 449 */
(e, n) => (t) => {
	(xe(), (Vn = xn = !!n), (_t = ~L), n && Mr(n));
	try {
		(e(t), xe());
	} finally {
		((_t = Vn = xn = null), n && qo(n), Mt());
	}
};
/** @line 449 */
(x) => {
	flush();
	_hydratingValue = _snapshotRootOwner = !!adopt;
	_claimOwner = ~clock;
	if (adopt) markSnapshotScope(adopt);
	try {
		write3(x);
		flush();
	} finally {
		_claimOwner = _hydratingValue = _snapshotRootOwner = null;
		if (adopt) releaseSnapshotScope(adopt);
		checkHydrationComplete();
	}
};
/** @line 449 */
(t) => {
	(xe(), (Vn = xn = !!n), (_t = ~L), n && Mr(n));
	try {
		(e(t), xe());
	} finally {
		((_t = Vn = xn = null), n && qo(n), Mt());
	}
};
/** @line 463 */
(function readHydratedValue(initP, refresh2, options) {
	refresh2();
	if (initP != null && typeof initP === "object") {
		if (!hasLoadingWindow(options)) {
			if (initP.s === 2) {
				initP.then?.(void 0, noop);
				throw initP.v;
			}
			if (initP.s === 1)
				return isAsyncIterable(initP.v)
					? {
							[Symbol.asyncIterator]: () => normalizeIterator(initP.v[Symbol.asyncIterator]()),
						}
					: initP.v;
		}
		if (typeof initP.then === "function")
			return {
				then: (a, b) => initP.then(servedPass(a), servedPass(b)),
			};
	}
	return initP;
});
/** @line 463 */
(function cc(e, n, t) {
	if ((n(), e != null && typeof e == "object")) {
		if (!bi(t)) {
			if (e.s === 2) throw (e.then?.(void 0, Ar), e.v);
			if (e.s === 1)
				return Wt(e.v) ? { [Symbol.asyncIterator]: () => Zh(e.v[Symbol.asyncIterator]()) } : e.v;
		}
		if (typeof e.then == "function") return { then: (r, o) => e.then(tc(r), tc(o)) };
	}
	return e;
});
/** @line 463 */
(function f$(e, t, n) {
	if ((t(), null != e && "object" == typeof e)) {
		if (!f5(n)) {
			if (2 === e.s) throw (e.then?.(void 0, f_), e.v);
			if (1 === e.s)
				return cn(e.v) ? { [Symbol.asyncIterator]: () => ce(e.v[Symbol.asyncIterator]()) } : e.v;
		}
		if ("function" == typeof e.then) return { then: (t, n) => e.then(fV(t), fV(n)) };
	}
	return e;
});
/** @line 482 */
(function readSerializedOrCompute(compute, prev, options, value2) {
	const o = getOwner();
	const gate = nodeGate.get(o);
	if (gate && (sharedConfig.done || gate())) return takeOver(o, gate, compute, prev);
	if (sharedConfig.done) return compute(prev);
	if (!sharedConfig.has(o.id)) {
		const result = compute(prev);
		if (
			options?.ssrSource !== "hybrid" &&
			result != null &&
			typeof result === "object" &&
			result[LIVE_SOURCE] &&
			result[LIVE_LOCAL] !== void 0
		) {
			armLiveTakeover(o);
			return result[LIVE_LOCAL];
		}
		return result;
	}
	const initP = sharedConfig.load(o.id);
	if (latchedOnce.has(o)) {
		if (
			options?.ssrSource !== "hybrid" &&
			_claimOwner !== ~clock &&
			!(initP?.s === 2 && _claimRound === clock)
		) {
			let p = o;
			while (p && !p._hp) p = p._parent;
			if (!p && !(sharedConfig.hydrating && isClaiming(1))) return compute(prev);
			armLiveTakeover(o);
		}
	} else {
		latchedOnce.add(o);
		if (value2 && initP?.then) initP.then((v) => markSnapshotScope(o, v), noop);
	}
	return readHydratedValue(
		initP,
		() => {
			const traced = subFetch(compute, prev);
			if (options?.ssrSource !== "hybrid" && traced != null && traced[LIVE_SOURCE])
				armLiveTakeover(o, !hasLoadingWindow(options) && initP?.then && !initP.s);
			return traced;
		},
		options,
	);
});
/** @line 482 */
(function ao(e, n, t, r) {
	let o = V(),
		i = hu.get(o);
	if (i && (_.done || i())) return BE(o, i, e, n);
	if (_.done) return e(n);
	if (!_.has(o.id)) {
		let u = e(n);
		return t?.ssrSource !== "hybrid" &&
			u != null &&
			typeof u == "object" &&
			u[rc] &&
			u[Ph] !== void 0
			? (ec(o), u[Ph])
			: u;
	}
	let l = _.load(o.id);
	if (Dh.has(o)) {
		if (t?.ssrSource !== "hybrid" && _t !== ~L && !(l?.s === 2 && Mh === L)) {
			let u = o;
			for (; u && !u._hp;) u = u._parent;
			if (!u && !(_.hydrating && fc(1))) return e(n);
			ec(o);
		}
	} else (Dh.add(o), r && l?.then && l.then((u) => Mr(o, u), Ar));
	return cc(
		l,
		() => {
			let u = ki(e, n);
			return (
				t?.ssrSource !== "hybrid" && u != null && u[rc] && ec(o, !bi(t) && l?.then && !l.s), u
			);
		},
		t,
	);
});
/** @line 507 */
() => {
	const traced = subFetch(compute, prev);
	if (options?.ssrSource !== "hybrid" && traced != null && traced[LIVE_SOURCE])
		armLiveTakeover(o, !hasLoadingWindow(options) && initP?.then && !initP.s);
	return traced;
};
/** @line 507 */
() => {
	let u = ki(e, n);
	return (t?.ssrSource !== "hybrid" && u != null && u[rc] && ec(o, !bi(t) && l?.then && !l.s), u);
};
/** @line 507 */
() => {
	let l = fY(e, t);
	return (n?.ssrSource !== "hybrid" && null != l && l[fJ] && f8(r, !f5(n) && s?.then && !s.s), l);
};
/** @line 513 */
(function takeOver(o, gate, compute, prev) {
	const result = compute(prev);
	if (gate !== TAKEN) {
		nodeGate.set(o, TAKEN);
		if (result != null && typeof result === "object" && result[LIVE_SOURCE])
			result[LIVE_RESUME_FROM] = prev;
	}
	return result;
});
/** @line 513 */
(function BE(e, n, t, r) {
	let o = t(r);
	return (
		n !== Gh && (hu.set(e, Gh), o != null && typeof o == "object" && o[rc] && (o[qE] = r)), o
	);
});
/** @line 531 */
(function liveScopeOf(o) {
	if (openScopes.size === 0) return null;
	let owner = o;
	while (owner) {
		if (openScopes.has(owner)) return owner;
		owner = owner._parent;
	}
	return null;
});
/** @line 531 */
(function $E(e) {
	if (du.size === 0) return null;
	let n = e;
	for (; n;) {
		if (du.has(n)) return n;
		n = n._parent;
	}
	return null;
});
/** @line 540 */
(function armLiveTakeover(o, streaming) {
	let gate = nodeGate.get(o);
	if (!gate) {
		const scope = streaming ? null : liveScopeOf(o);
		let entry = liveGates.get(scope);
		if (!entry) {
			entry = createSignal(false);
			liveGates.set(scope, entry);
			if (scope === null)
				onHydrationEnd(() => {
					liveGates.delete(null);
					entry[1](true);
				});
		}
		gate = entry[0];
		nodeGate.set(o, gate);
	}
	gate();
});
/** @line 540 */
(function ec(e, n) {
	let t = hu.get(e);
	if (!t) {
		let r = n ? null : $E(e),
			o = wi.get(r);
		(o ||
			((o = $n(!1)),
			wi.set(r, o),
			r === null &&
				Ci(() => {
					(wi.delete(null), o[1](!0));
				})),
			(t = o[0]),
			hu.set(e, t));
	}
	t();
});
/** @line 540 */
(function f8(e, t) {
	let n = f4.get(e);
	if (!n) {
		let l = t
				? null
				: (function (e) {
						if (0 === f1.size) return null;
						let t = e;
						for (; t;) {
							if (f1.has(t)) return t;
							t = t._parent;
						}
						return null;
					})(e),
			r = f2.get(l);
		(r ||
			((r = rT(!1)),
			f2.set(l, r),
			null === l &&
				fL(() => {
					(f2.delete(null), r[1](!0));
				})),
			(n = r[0]),
			f4.set(e, n));
	}
	n();
});
/** @line 561 */
(function releaseLiveScope(scope) {
	openScopes.delete(scope);
	const entry = liveGates.get(scope);
	if (!entry) return;
	liveGates.delete(scope);
	entry[1](true);
});
/** @line 561 */
(function Qh(e) {
	du.delete(e);
	let n = wi.get(e);
	n && (wi.delete(e), n[1](!0));
});
/** @line 571 */
(function forwardIteratorReturn(it, value2) {
	const returned = it.return?.(value2);
	return returned && typeof returned.then === "function"
		? returned
		: syncThenable(
				returned ?? {
					done: true,
					value: value2,
				},
			);
});
/** @line 571 */
(function Ru(e, n) {
	let t = e.return?.(n);
	return t && typeof t.then == "function" ? t : po(t ?? { done: !0, value: n });
});
/** @line 571 */
(function f9(e, t) {
	let n = e.return?.(t);
	return n && "function" == typeof n.then ? n : fF(n ?? { done: !0, value: t });
});
/** @line 578 */
(function pullStep(it) {
	try {
		return it.next();
	} catch (e) {
		const rejected = Promise.reject(e);
		rejected.catch(noop);
		return rejected;
	}
});
/** @line 578 */
(function Fh(e) {
	try {
		return e.next();
	} catch (n) {
		let t = Promise.reject(n);
		return (t.catch(Ar), t);
	}
});
/** @line 587 */
(function normalizeIterator(it, deferFirst) {
	let first = true;
	let buffered = null;
	return {
		next() {
			if (first) {
				first = false;
				const r = it.next();
				if (r && typeof r.then === "function") return r;
				return deferFirst ? Promise.resolve(r) : syncThenable(r);
			}
			if (buffered) {
				const b = buffered;
				buffered = null;
				return b;
			}
			let latest2 = pullStep(it);
			if (latest2 && typeof latest2.then === "function") return latest2;
			let result = latest2;
			while (!latest2.done) {
				const peek2 = pullStep(it);
				if (peek2 && typeof peek2.then === "function") {
					buffered = peek2;
					break;
				}
				latest2 = peek2;
				if (!latest2.done) result = latest2;
				else if (result !== latest2) buffered = Promise.resolve(latest2);
			}
			return Promise.resolve(result);
		},
		return(value2) {
			buffered = null;
			return forwardIteratorReturn(it, value2);
		},
	};
});
/** @line 587 */
(function Zh(e, n) {
	let t = !0,
		r = null;
	return {
		next() {
			if (t) {
				t = !1;
				let l = e.next();
				return l && typeof l.then == "function" ? l : n ? Promise.resolve(l) : po(l);
			}
			if (r) {
				let l = r;
				return ((r = null), l);
			}
			let o = Fh(e);
			if (o && typeof o.then == "function") return o;
			let i = o;
			for (; !o.done;) {
				let l = Fh(e);
				if (l && typeof l.then == "function") {
					r = l;
					break;
				}
				((o = l), o.done ? i !== o && (r = Promise.resolve(o)) : (i = o));
			}
			return Promise.resolve(i);
		},
		return(o) {
			return ((r = null), Ru(e, o));
		},
	};
});
/** @line 587 */
(function ce(e, t) {
	let n = !0,
		l = null;
	return {
		next() {
			if (n) {
				n = !1;
				let l = e.next();
				return l && "function" == typeof l.then ? l : t ? Promise.resolve(l) : fF(l);
			}
			if (l) {
				let e = l;
				return ((l = null), e);
			}
			let r = f7(e);
			if (r && "function" == typeof r.then) return r;
			let i = r;
			for (; !r.done;) {
				let t = f7(e);
				if (t && "function" == typeof t.then) {
					l = t;
					break;
				}
				(r = t).done ? i !== r && (l = Promise.resolve(r)) : (i = r);
			}
			return Promise.resolve(i);
		},
		return: (t) => ((l = null), f9(e, t)),
	};
});
/** @line 591 */
({
	method() {
		if (first) {
			first = false;
			const r = it.next();
			if (r && typeof r.then === "function") return r;
			return deferFirst ? Promise.resolve(r) : syncThenable(r);
		}
		if (buffered) {
			const b = buffered;
			buffered = null;
			return b;
		}
		let latest2 = pullStep(it);
		if (latest2 && typeof latest2.then === "function") return latest2;
		let result = latest2;
		while (!latest2.done) {
			const peek2 = pullStep(it);
			if (peek2 && typeof peek2.then === "function") {
				buffered = peek2;
				break;
			}
			latest2 = peek2;
			if (!latest2.done) result = latest2;
			else if (result !== latest2) buffered = Promise.resolve(latest2);
		}
		return Promise.resolve(result);
	},
});
/** @line 591 */
({
	method() {
		if (t) {
			t = !1;
			let l = e.next();
			return l && typeof l.then == "function" ? l : n ? Promise.resolve(l) : po(l);
		}
		if (r) {
			let l = r;
			return ((r = null), l);
		}
		let o = Fh(e);
		if (o && typeof o.then == "function") return o;
		let i = o;
		for (; !o.done;) {
			let l = Fh(e);
			if (l && typeof l.then == "function") {
				r = l;
				break;
			}
			((o = l), o.done ? i !== o && (r = Promise.resolve(o)) : (i = o));
		}
		return Promise.resolve(i);
	},
});
/** @line 591 */
({
	method() {
		if (n) {
			n = !1;
			let l = e.next();
			return l && "function" == typeof l.then ? l : t ? Promise.resolve(l) : fF(l);
		}
		if (l) {
			let e = l;
			return ((l = null), e);
		}
		let r = f7(e);
		if (r && "function" == typeof r.then) return r;
		let i = r;
		for (; !r.done;) {
			let t = f7(e);
			if (t && "function" == typeof t.then) {
				l = t;
				break;
			}
			(r = t).done ? i !== r && (l = Promise.resolve(r)) : (i = r);
		}
		return Promise.resolve(i);
	},
});
/** @line 623 */
(function applyPatches(target, patches) {
	for (const patch of patches) {
		const path = patch[0];
		let current = target;
		for (let i = 0; i < path.length - 1; i++) current = current[path[i]];
		const key = path[path.length - 1];
		if (patch.length === 1) {
			Array.isArray(current) ? current.splice(key, 1) : delete current[key];
		} else if (patch.length === 3) {
			current.splice(key, 0, patch[1]);
		} else {
			current[key] = patch[1];
		}
	}
});
/** @line 623 */
(function Jh(e, n) {
	for (let t of n) {
		let r = t[0],
			o = e;
		for (let l = 0; l < r.length - 1; l++) o = o[r[l]];
		let i = r[r.length - 1];
		t.length === 1
			? Array.isArray(o)
				? o.splice(i, 1)
				: delete o[i]
			: t.length === 3
				? o.splice(i, 0, t[1])
				: (o[i] = t[1]);
	}
});
/** @line 623 */
(function ct(e, t) {
	for (let n of t) {
		let t = n[0],
			l = e;
		for (let e = 0; e < t.length - 1; e++) l = l[t[e]];
		let r = t[t.length - 1];
		1 === n.length
			? Array.isArray(l)
				? l.splice(r, 1)
				: delete l[r]
			: 3 === n.length
				? l.splice(r, 0, n[1])
				: (l[r] = n[1]);
	}
});
/** @line 645 */
(function wrapFirstYield(iterable, activate, quiet) {
	const srcIt = iterable[Symbol.asyncIterator]();
	let step = 0;
	return {
		[Symbol.asyncIterator]() {
			return {
				next() {
					if (step === 0) {
						step = 1;
						return syncThenable({
							done: false,
							value: quiet,
						});
					}
					const p = srcIt.next();
					if (step === 1) {
						step = 2;
						return p.then((r) => {
							activate?.();
							return r.done
								? r
								: {
										done: false,
										value: quiet,
									};
						});
					}
					return p;
				},
				return(value2) {
					return forwardIteratorReturn(srcIt, value2);
				},
			};
		},
	};
});
/** @line 645 */
(function dc(e, n, t) {
	let r = e[Symbol.asyncIterator](),
		o = 0;
	return {
		[Symbol.asyncIterator]() {
			return {
				next() {
					if (o === 0) return ((o = 1), po({ done: !1, value: t }));
					let i = r.next();
					return o === 1
						? ((o = 2), i.then((l) => (n?.(), l.done ? l : { done: !1, value: t })))
						: i;
				},
				return(i) {
					return Ru(r, i);
				},
			};
		},
	};
});
/** @line 645 */
(function cr(e, t, n) {
	let l = e[Symbol.asyncIterator](),
		r = 0;
	return {
		[Symbol.asyncIterator]: () => ({
			next() {
				if (0 === r) return ((r = 1), fF({ done: !1, value: n }));
				let e = l.next();
				return 1 === r ? ((r = 2), e.then((e) => (t?.(), e.done ? e : { done: !1, value: n }))) : e;
			},
			return: (e) => f9(l, e),
		}),
	};
});
/** @line 649 */
({
	method() {
		return {
			next() {
				if (step === 0) {
					step = 1;
					return syncThenable({
						done: false,
						value: quiet,
					});
				}
				const p = srcIt.next();
				if (step === 1) {
					step = 2;
					return p.then((r) => {
						activate?.();
						return r.done
							? r
							: {
									done: false,
									value: quiet,
								};
					});
				}
				return p;
			},
			return(value2) {
				return forwardIteratorReturn(srcIt, value2);
			},
		};
	},
});
/** @line 649 */
({
	method() {
		return {
			next() {
				if (o === 0) return ((o = 1), po({ done: !1, value: t }));
				let i = r.next();
				return o === 1 ? ((o = 2), i.then((l) => (n?.(), l.done ? l : { done: !1, value: t }))) : i;
			},
			return(i) {
				return Ru(r, i);
			},
		};
	},
});
/** @line 649 */
() => ({
	next() {
		if (0 === r) return ((r = 1), fF({ done: !1, value: n }));
		let e = l.next();
		return 1 === r ? ((r = 2), e.then((e) => (t?.(), e.done ? e : { done: !1, value: n }))) : e;
	},
	return: (e) => f9(l, e),
});
/** @line 651 */
({
	method() {
		if (step === 0) {
			step = 1;
			return syncThenable({
				done: false,
				value: quiet,
			});
		}
		const p = srcIt.next();
		if (step === 1) {
			step = 2;
			return p.then((r) => {
				activate?.();
				return r.done
					? r
					: {
							done: false,
							value: quiet,
						};
			});
		}
		return p;
	},
});
/** @line 651 */
({
	method() {
		if (o === 0) return ((o = 1), po({ done: !1, value: t }));
		let i = r.next();
		return o === 1 ? ((o = 2), i.then((l) => (n?.(), l.done ? l : { done: !1, value: t }))) : i;
	},
});
/** @line 651 */
({
	method() {
		if (0 === r) return ((r = 1), fF({ done: !1, value: n }));
		let e = l.next();
		return 1 === r ? ((r = 2), e.then((e) => (t?.(), e.done ? e : { done: !1, value: n }))) : e;
	},
});
/** @line 679 */
(function adoptedAnswerStream(thenable, onLanded, onRejected) {
	let pulled = false;
	return {
		[Symbol.asyncIterator]() {
			return {
				next() {
					if (pulled) {
						onLanded();
						return Promise.resolve({
							done: true,
							value: void 0,
						});
					}
					pulled = true;
					return {
						then(res, rej) {
							thenable.then(
								(v) =>
									res({
										done: false,
										value: v,
									}),
								(e) => {
									onRejected();
									rej(e);
								},
							);
						},
					};
				},
			};
		},
	};
});
/** @line 679 */
(function hc(e, n, t) {
	let r = !1;
	return {
		[Symbol.asyncIterator]() {
			return {
				next() {
					return r
						? (n(), Promise.resolve({ done: !0, value: void 0 }))
						: ((r = !0),
							{
								then(o, i) {
									e.then(
										(l) => o({ done: !1, value: l }),
										(l) => {
											(t(), i(l));
										},
									);
								},
							});
				},
			};
		},
	};
});
/** @line 679 */
(function ci(e, t, n) {
	let l = !1;
	return {
		[Symbol.asyncIterator]: () => ({
			next: () =>
				l
					? (t(), Promise.resolve({ done: !0, value: void 0 }))
					: ((l = !0),
						{
							then(t, l) {
								e.then(
									(e) => t({ done: !1, value: e }),
									(e) => {
										(n(), l(e));
									},
								);
							},
						}),
		}),
	};
});
/** @line 682 */
({
	method() {
		return {
			next() {
				if (pulled) {
					onLanded();
					return Promise.resolve({
						done: true,
						value: void 0,
					});
				}
				pulled = true;
				return {
					then(res, rej) {
						thenable.then(
							(v) =>
								res({
									done: false,
									value: v,
								}),
							(e) => {
								onRejected();
								rej(e);
							},
						);
					},
				};
			},
		};
	},
});
/** @line 682 */
({
	method() {
		return {
			next() {
				return r
					? (n(), Promise.resolve({ done: !0, value: void 0 }))
					: ((r = !0),
						{
							then(o, i) {
								e.then(
									(l) => o({ done: !1, value: l }),
									(l) => {
										(t(), i(l));
									},
								);
							},
						});
			},
		};
	},
});
/** @line 682 */
() => ({
	next: () =>
		l
			? (t(), Promise.resolve({ done: !0, value: void 0 }))
			: ((l = !0),
				{
					then(t, l) {
						e.then(
							(e) => t({ done: !1, value: e }),
							(e) => {
								(n(), l(e));
							},
						);
					},
				}),
});
/** @line 684 */
({
	method() {
		if (pulled) {
			onLanded();
			return Promise.resolve({
				done: true,
				value: void 0,
			});
		}
		pulled = true;
		return {
			then(res, rej) {
				thenable.then(
					(v) =>
						res({
							done: false,
							value: v,
						}),
					(e) => {
						onRejected();
						rej(e);
					},
				);
			},
		};
	},
});
/** @line 684 */
({
	method() {
		return r
			? (n(), Promise.resolve({ done: !0, value: void 0 }))
			: ((r = !0),
				{
					then(o, i) {
						e.then(
							(l) => o({ done: !1, value: l }),
							(l) => {
								(t(), i(l));
							},
						);
					},
				});
	},
});
/** @line 684 */
() =>
	l
		? (t(), Promise.resolve({ done: !0, value: void 0 }))
		: ((l = !0),
			{
				then(t, l) {
					e.then(
						(e) => t({ done: !1, value: e }),
						(e) => {
							(n(), l(e));
						},
					);
				},
			});
/** @line 694 */
({
	method(res, rej) {
		thenable.then(
			(v) =>
				res({
					done: false,
					value: v,
				}),
			(e) => {
				onRejected();
				rej(e);
			},
		);
	},
});
/** @line 694 */
({
	method(o, i) {
		e.then(
			(l) => o({ done: !1, value: l }),
			(l) => {
				(t(), i(l));
			},
		);
	},
});
/** @line 709 */
(function hydrateSignalFromAsyncIterable(coreFn, compute, options) {
	const parent = getOwner();
	const expectedId = peekNextChildId(parent);
	if (!sharedConfig.has(expectedId)) return null;
	const loaded = sharedConfig.load(expectedId);
	if (!isAsyncIterable(loaded)) return null;
	const base = normalizeIterator(loaded[Symbol.asyncIterator](), hasLoadingWindow(options));
	let terminal = false;
	const it = {
		next() {
			const p = base.next();
			return {
				then(res, rej) {
					return p.then(
						(r) => {
							if (r.done) terminal = true;
							return res(r);
						},
						(e) => {
							terminal = true;
							if (rej) return rej(e);
							throw e;
						},
					);
				},
			};
		},
		return(value2) {
			return base.return(value2);
		},
	};
	const iterable = {
		[Symbol.asyncIterator]() {
			return it;
		},
	};
	return coreFn((prev) => {
		if (terminal) return compute(prev);
		subFetch(compute, prev);
		return iterable;
	}, options);
});
/** @line 709 */
(function YE(e, n, t) {
	let r = V(),
		o = It(r);
	if (!_.has(o)) return null;
	let i = _.load(o);
	if (!Wt(i)) return null;
	let l = Zh(i[Symbol.asyncIterator](), bi(t)),
		u = !1,
		s = {
			next() {
				let c = l.next();
				return {
					then(a, h) {
						return c.then(
							(d) => (d.done && (u = !0), a(d)),
							(d) => {
								if (((u = !0), h)) return h(d);
								throw d;
							},
						);
					},
				};
			},
			return(c) {
				return l.return(c);
			},
		},
		f = {
			[Symbol.asyncIterator]() {
				return s;
			},
		};
	return e((c) => (u ? n(c) : (ki(n, c), f)), t);
});
/** @line 718 */
({
	method() {
		const p = base.next();
		return {
			then(res, rej) {
				return p.then(
					(r) => {
						if (r.done) terminal = true;
						return res(r);
					},
					(e) => {
						terminal = true;
						if (rej) return rej(e);
						throw e;
					},
				);
			},
		};
	},
});
/** @line 718 */
({
	method() {
		let c = l.next();
		return {
			then(a, h) {
				return c.then(
					(d) => (d.done && (u = !0), a(d)),
					(d) => {
						if (((u = !0), h)) return h(d);
						throw d;
					},
				);
			},
		};
	},
});
/** @line 718 */
({
	method() {
		let e = i.next();
		return {
			then: (t, n) =>
				e.then(
					(e) => (e.done && (u = !0), t(e)),
					(e) => {
						if (((u = !0), n)) return n(e);
						throw e;
					},
				),
		};
	},
});
/** @line 721 */
({
	method(res, rej) {
		return p.then(
			(r) => {
				if (r.done) terminal = true;
				return res(r);
			},
			(e) => {
				terminal = true;
				if (rej) return rej(e);
				throw e;
			},
		);
	},
});
/** @line 721 */
({
	method(a, h) {
		return c.then(
			(d) => (d.done && (u = !0), a(d)),
			(d) => {
				if (((u = !0), h)) return h(d);
				throw d;
			},
		);
	},
});
/** @line 721 */
(t, n) =>
	e.then(
		(e) => (e.done && (u = !0), t(e)),
		(e) => {
			if (((u = !0), n)) return n(e);
			throw e;
		},
	);
/** @line 748 */
(function withHydrationGate(create) {
	const [hydrated, setHydrated] = createSignal(false, {
		ownedWrite: true,
	});
	const result = create(hydrated);
	setHydrated(true);
	return result;
});
/** @line 748 */
(function yu(e) {
	let [n, t] = $n(!1, { ownedWrite: !0 }),
		r = e(n);
	return (t(!0), r);
});
/** @line 756 */
(function hydrateSignalLike(coreFn, fn, options) {
	if (options?.transparent || noHydrationId()) return coreFn(fn, options);
	markTopLevelSnapshotScope();
	const ssrSource = options?.ssrSource;
	if (ssrSource === "client") {
		return withHydrationGate((hydrated) =>
			coreFn((prev) => {
				if (!hydrated()) return UNASKED;
				return fn(prev);
			}, options),
		);
	}
	if (ssrSource === "hybrid" && sharedConfig.has(peekNextChildId(getOwner()))) {
		let takeover;
		const detect = (prev) => {
			const r = fn(prev);
			takeover = isAsyncIterable(r);
			return r;
		};
		const [hydrated, setHydrated] = createSignal(false, {
			ownedWrite: true,
		});
		let live2 = false;
		const flip2 = () => {
			if (!live2) setHydrated(true);
		};
		let adopted2 = false;
		let creating = true;
		let landedOnCreate = false;
		const result = coreFn((prev) => {
			if (live2) return fn(prev);
			if (hydrated()) {
				live2 = true;
				const r = fn(prev);
				return isAsyncIterable(r) ? wrapFirstYield(r, void 0, prev) : r;
			}
			if (adopted2) {
				live2 = true;
				return fn(prev);
			}
			let answer;
			try {
				answer = readSerializedOrCompute(detect, prev, options);
			} catch (e) {
				if (takeover) live2 = true;
				throw e;
			}
			if (!takeover) return answer;
			adopted2 = true;
			if (answer != null && typeof answer.then === "function")
				return adoptedAnswerStream(answer, flip2, () => (live2 = true));
			if (creating) landedOnCreate = true;
			else queueMicrotask(flip2);
			return answer;
		}, options);
		creating = false;
		if (landedOnCreate) flip2();
		return result;
	}
	const aiResult = hydrateSignalFromAsyncIterable(coreFn, fn, options);
	if (aiResult !== null) return aiResult;
	return coreFn((prev) => readSerializedOrCompute(fn, prev, options, true), options);
});
/** @line 756 */
(function pc(e, n, t) {
	if (t?.transparent || mo()) return e(n, t);
	ho();
	let r = t?.ssrSource;
	if (r === "client") return yu((i) => e((l) => (i() ? n(l) : ac), t));
	if (r === "hybrid" && _.has(It(V()))) {
		let i,
			l = (p) => {
				let T = n(p);
				return ((i = Wt(T)), T);
			},
			[u, s] = $n(!1, { ownedWrite: !0 }),
			f = !1,
			c = () => {
				f || s(!0);
			},
			a = !1,
			h = !0,
			d = !1,
			m = e((p) => {
				if (f) return n(p);
				if (u()) {
					f = !0;
					let g = n(p);
					return Wt(g) ? dc(g, void 0, p) : g;
				}
				if (a) return ((f = !0), n(p));
				let T;
				try {
					T = ao(l, p, t);
				} catch (g) {
					throw (i && (f = !0), g);
				}
				return i
					? ((a = !0),
						T != null && typeof T.then == "function"
							? hc(T, c, () => (f = !0))
							: (h ? (d = !0) : queueMicrotask(c), T))
					: T;
			}, t);
		return ((h = !1), d && c(), m);
	}
	let o = YE(e, n, t);
	return o !== null ? o : e((i) => ao(n, i, t, !0), t);
});
/** @line 783 */
(prev) => {
	if (live2) return fn(prev);
	if (hydrated()) {
		live2 = true;
		const r = fn(prev);
		return isAsyncIterable(r) ? wrapFirstYield(r, void 0, prev) : r;
	}
	if (adopted2) {
		live2 = true;
		return fn(prev);
	}
	let answer;
	try {
		answer = readSerializedOrCompute(detect, prev, options);
	} catch (e) {
		if (takeover) live2 = true;
		throw e;
	}
	if (!takeover) return answer;
	adopted2 = true;
	if (answer != null && typeof answer.then === "function")
		return adoptedAnswerStream(answer, flip2, () => (live2 = true));
	if (creating) landedOnCreate = true;
	else queueMicrotask(flip2);
	return answer;
};
/** @line 783 */
(p) => {
	if (f) return n(p);
	if (u()) {
		f = !0;
		let g = n(p);
		return Wt(g) ? dc(g, void 0, p) : g;
	}
	if (a) return ((f = !0), n(p));
	let T;
	try {
		T = ao(l, p, t);
	} catch (g) {
		throw (i && (f = !0), g);
	}
	return i
		? ((a = !0),
			T != null && typeof T.then == "function"
				? hc(T, c, () => (f = !0))
				: (h ? (d = !0) : queueMicrotask(c), T))
		: T;
};
/** @line 783 */
(e) => {
	let u;
	if (o) return t(e);
	if (i()) {
		o = !0;
		let n = t(e);
		return cn(n) ? cr(n, void 0, e) : n;
	}
	if (c) return ((o = !0), t(e));
	try {
		u = fB(r, e, n);
	} catch (e) {
		throw (l && (o = !0), e);
	}
	return l
		? ((c = !0), null != u && "function" == typeof u.then)
			? ci(u, f, () => (o = !0))
			: (s ? (a = !0) : queueMicrotask(f), u)
		: u;
};
/** @line 823 */
(function hydratedCreateErrorBoundary(fn, fallback2) {
	if (sharedConfig.hydrating && !noHydrationId()) {
		markTopLevelSnapshotScope();
		const expectedId = peekNextChildId(getOwner());
		let err;
		if (sharedConfig.has(expectedId) && (err = sharedConfig.load(expectedId)) !== void 0) {
			let o;
			const read2 = createErrorBoundary(
				() =>
					_hydratingValue
						? hydrateWindow(0, fn, 0, ((o = getOwner()), (o._parent._nc = 1), ~clock))
						: fn(),
				(e, reset2) => ((o = 0), fallback2(e, reset2)),
			);
			if (o)
				runWithOwner(o, () =>
					createRenderEffect(() => {
						if (o) throw ((o = 0), err);
					}, noop),
				);
			return read2;
		}
	}
	return createErrorBoundary(fn, fallback2);
});
/** @line 823 */
(function QE(e, n) {
	if (_.hydrating && !mo()) {
		ho();
		let t = It(V()),
			r;
		if (_.has(t) && (r = _.load(t)) !== void 0) {
			let o,
				i = Ri(
					() => (Vn ? Ec(0, e, 0, ((o = V()), (o._parent._nc = 1), ~L)) : e()),
					(l, u) => ((o = 0), n(l, u)),
				);
			return (
				o &&
					me(o, () =>
						ni(() => {
							if (o) throw ((o = 0), r);
						}, Ar),
					),
				i
			);
		}
	}
	return Ri(e, n);
});
/** @line 846 */
(function hydratedEffect(coreFn, compute, effectFn, options) {
	if (!sharedConfig.hydrating || options?.transparent || noHydrationId())
		return coreFn(compute, effectFn, options);
	const ssrSource = options?.ssrSource;
	if (ssrSource === "client") {
		let active2 = false;
		withHydrationGate((hydrated) =>
			coreFn(
				(prev) => {
					if (!hydrated()) return prev;
					active2 = true;
					return compute(prev);
				},
				(next, prev) => {
					if (!active2) return;
					return effectFn(next, prev);
				},
				options,
			),
		);
		return;
	}
	markTopLevelSnapshotScope();
	coreFn((prev) => readSerializedOrCompute(compute, prev), effectFn, options);
});
/** @line 846 */
(function ep(e, n, t, r) {
	if (!_.hydrating || r?.transparent || mo()) return e(n, t, r);
	if (r?.ssrSource === "client") {
		let i = !1;
		yu((l) =>
			e(
				(u) => (l() ? ((i = !0), n(u)) : u),
				(u, s) => {
					if (i) return t(u, s);
				},
				r,
			),
		);
		return;
	}
	(ho(), e((i) => ao(n, i), t, r));
});
/** @line 846 */
(function cd(e, t, n, l) {
	if (!fO.hydrating || l?.transparent || cl()) return e(t, n, l);
	if ("client" === l?.ssrSource) {
		let r = !1;
		cu((i) =>
			e(
				(e) => (i() ? ((r = !0), t(e)) : e),
				(e, t) => {
					if (r) return n(e, t);
				},
				l,
			),
		);
		return;
	}
	(fU(), e((e) => fB(t, e), n, l));
});
/** @line 851 */
(hydrated) =>
	coreFn(
		(prev) => {
			if (!hydrated()) return prev;
			active2 = true;
			return compute(prev);
		},
		(next, prev) => {
			if (!active2) return;
			return effectFn(next, prev);
		},
		options,
	);
/** @line 851 */
(l) =>
	e(
		(u) => (l() ? ((i = !0), n(u)) : u),
		(u, s) => {
			if (i) return t(u, s);
		},
		r,
	);
/** @line 870 */
(function lazyHydrationLookup(comp, moduleUrl, exportName) {
	const o = getOwner();
	const key = o && o.id != null ? peekNextChildId(o) : void 0;
	const cached = key != null ? globalThis._$HY?.modules?.[key] : void 0;
	if (cached) {
		const component = exportName ? cached[exportName] : cached.default;
		return () => component;
	}
	if (!comp && moduleUrl) {
		throw new Error(
			`lazy() module "${moduleUrl}" (hydration id "${key}") was not preloaded before hydration.`,
		);
	}
	return comp;
});
/** @line 870 */
(function nR(e, n, t) {
	let r = V(),
		o = r && r.id != null ? It(r) : void 0,
		i = o != null ? globalThis._$HY?.modules?.[o] : void 0;
	if (i) {
		let l = t ? i[t] : i.default;
		return () => l;
	}
	if (!e && n)
		throw new Error(
			`lazy() module "${n}" (hydration id "${o}") was not preloaded before hydration.`,
		);
	return e;
});
/** @line 883 */
(function enableHydration() {
	createRoot2 = hydratedCreateRoot;
	_createMemo = hydratedCreateMemo;
	createSignal2 = hydratedCreateSignal;
	_createErrorBoundary = hydratedCreateErrorBoundary;
	_hydrateSignalLike = hydrateSignalLike;
	_hydrateStoreLike = hydrateStoreLike;
	createRenderEffect2 = hydratedCreateRenderEffect;
	_createEffect = hydratedCreateEffect;
	_createLoadingBoundary = hydratedCreateLoadingBoundary;
	_lazyHydrationLookup = lazyHydrationLookup;
	sharedConfig.holdHydration = () => {
		_pendingBoundaries++;
		return () => {
			_pendingBoundaries--;
			checkHydrationComplete();
		};
	};
	sharedConfig.getNextContextId = hydrationGetNextContextId;
	sharedConfig.isHydrationInProgress = isHydrationInProgress;
	sharedConfig.onHydrationEnd = onHydrationEnd;
	sharedConfig.isClaiming = isClaiming;
	const hy = globalThis._$HY;
	if (hy && !hy.f) {
		hy.f = fragmentPolicy;
		const prevFe = hy.fe;
		hy.fe = (id, parent) => {
			prevFe && prevFe(id, parent);
			for (const sub of _revealSubs) sub(id, parent);
		};
		watchTruncation(hy);
	}
	_hydratingValue = sharedConfig.hydrating;
	_doneValue = sharedConfig.done;
	Object.defineProperty(sharedConfig, "hydrating", {
		get() {
			return _hydratingValue;
		},
		set(v) {
			const was = _hydratingValue;
			_hydratingValue = v;
			if (!was && v) {
				_hydrationDone = false;
				_doneValue = false;
				setSnapshotCapture(true);
				_snapshotRootOwner = null;
			} else if (was && !v) {
				if (_snapshotRootOwner) {
					releaseSnapshotScope(_snapshotRootOwner);
					releaseLiveScope(_snapshotRootOwner);
					_snapshotRootOwner = null;
				}
				checkHydrationComplete();
			}
		},
		configurable: true,
		enumerable: true,
	});
	Object.defineProperty(sharedConfig, "done", {
		get() {
			return _doneValue;
		},
		set(v) {
			_doneValue = v;
			if (v) drainHydrationCallbacks();
		},
		configurable: true,
		enumerable: true,
	});
});
/** @line 883 */
(function tR() {
	((tp = ZE),
		(Bh = XE),
		(mc = zE),
		(qh = QE),
		(sc = pc),
		(Eu = jE),
		(rp = JE),
		($h = eR),
		(Yh = IR),
		(Xh = nR),
		(_.holdHydration = () => (
			Ir++,
			() => {
				(Ir--, Mt());
			}
		)),
		(_.getNextContextId = ME),
		(_.isHydrationInProgress = WE),
		(_.onHydrationEnd = Ci),
		(_.isClaiming = fc));
	let e = globalThis._$HY;
	if (e && !e.f) {
		e.f = hR;
		let n = e.fe;
		((e.fe = (t, r) => {
			n && n(t, r);
			for (let o of mu) o(t, r);
		}),
			TR(e));
	}
	((Vn = _.hydrating),
		(Oi = _.done),
		Object.defineProperty(_, "hydrating", {
			get() {
				return Vn;
			},
			set(n) {
				let t = Vn;
				((Vn = n),
					!t && n
						? ((jt = !1), (Oi = !1), gt(!0), (xn = null))
						: t && !n && (xn && (qo(xn), Qh(xn), (xn = null)), Mt()));
			},
			configurable: !0,
			enumerable: !0,
		}),
		Object.defineProperty(_, "done", {
			get() {
				return Oi;
			},
			set(n) {
				((Oi = n), n && Kh());
			},
			configurable: !0,
			enumerable: !0,
		}));
});
/** @line 883 */
(function cy() {
	((c_ = ca),
		(f = cf),
		(cb = cc),
		(c = cs),
		(d = co),
		(h = fk),
		(cj = ch),
		(s = cv),
		(a = cN),
		(v = cp),
		(fO.holdHydration = () => (
			fA++,
			() => {
				(fA--, fz());
			}
		)),
		(fO.getNextContextId = fP),
		(fO.isHydrationInProgress = fC),
		(fO.onHydrationEnd = fL),
		(fO.isClaiming = fM));
	let e = globalThis._$HY;
	if (e && !e.f) {
		let t;
		e.f = cq;
		let n = e.fe;
		((e.fe = (e, t) => {
			for (let l of (n && n(e, t), cU)) l(e, t);
		}),
			(t = () => {
				if (!e.r) return;
				let t = (function (e) {
					let t,
						n = [],
						l = globalThis.$R;
					if (!l || "object" != typeof l) return n;
					let r = (l) => {
						if (
							!l ||
							"object" != typeof l ||
							"function" != typeof l.f ||
							!l.p ||
							"function" != typeof l.p.then ||
							l.p.s
						)
							return;
						if (!t) for (let n in ((t = new Map()), e.r)) t.set(e.r[n], n);
						let r = t.get(l.p);
						void 0 === r ? n.push(l) : r.endsWith("_fr") || delete e.r[r];
					};
					for (let e in l) {
						let t = l[e];
						if (Array.isArray(t)) for (let e of t) r(e);
						else r(t);
					}
					return n;
				})(e);
				for (let t in e.r) {
					if (t.length <= 3 || !t.endsWith("_fr")) continue;
					let n = e.r[t];
					n &&
						"object" == typeof n &&
						!n.s &&
						(function (e, t) {
							if (cM.has(t)) return;
							cM.add(t);
							let n = Error(
									`Hydration fragment "${t}" was truncated: the stream ended before its content arrived.`,
								),
								l = e.r[t + "_fr"];
							l && "object" == typeof l && ((l.s = 2), (l.v = n));
							let r = cC.get(t);
							for (let e of (r && (cC.delete(t), r(n)), cU)) e(t);
						})(e, t.slice(0, -3));
				}
				setTimeout(() =>
					(function (e) {
						for (let t of e) {
							if (t.p.s) continue;
							let e = Error("Hydration value was truncated: the stream ended before it settled.");
							(t.f(e), (t.p.s = 2), (t.p.v = e), t.p.then(void 0, f_));
						}
					})(t),
				);
			}),
			"u" > typeof document &&
				("loading" === document.readyState
					? document.addEventListener("DOMContentLoaded", t, { once: !0 })
					: e.s && t()));
	}
	((fD = fO.hydrating),
		(fX = fO.done),
		Object.defineProperty(fO, "hydrating", {
			get: () => fD,
			set(e) {
				let t = fD;
				((fD = e),
					!t && e
						? ((fx = !1), (fX = !1), nx(!0), (fE = null))
						: t && !e && (fE && (nI(fE), f3(fE), (fE = null)), fz()));
			},
			configurable: !0,
			enumerable: !0,
		}),
		Object.defineProperty(fO, "done", {
			get: () => fX,
			set(e) {
				((fX = e), e && fW());
			},
			configurable: !0,
			enumerable: !0,
		}));
});
/** @line 921 */
({
	method(v) {
		const was = _hydratingValue;
		_hydratingValue = v;
		if (!was && v) {
			_hydrationDone = false;
			_doneValue = false;
			setSnapshotCapture(true);
			_snapshotRootOwner = null;
		} else if (was && !v) {
			if (_snapshotRootOwner) {
				releaseSnapshotScope(_snapshotRootOwner);
				releaseLiveScope(_snapshotRootOwner);
				_snapshotRootOwner = null;
			}
			checkHydrationComplete();
		}
	},
});
/** @line 921 */
({
	method(n) {
		let t = Vn;
		((Vn = n),
			!t && n
				? ((jt = !1), (Oi = !1), gt(!0), (xn = null))
				: t && !n && (xn && (qo(xn), Qh(xn), (xn = null)), Mt()));
	},
});
/** @line 953 */
(function enableServerComponentHydration() {
	sharedConfig.holdBoundary = (id) => {
		const release4 = initBoundaryResume(getOwner(), id)[2];
		return () => release4() && checkHydrationComplete();
	};
	sharedConfig.hydrateWindow = hydrateWindow;
	_ownedFragment = ownedFragment;
	const hy = globalThis._$HY;
	if (hy && !hy.fr) {
		hy.fr = {
			pending: anyFragmentPending,
			subscribe: subscribeFragments,
		};
	}
});
/** @line 953 */
(function rR() {
	((_.holdBoundary = (n) => {
		let t = Ii(V(), n)[2];
		return () => t() && Mt();
	}),
		(_.hydrateWindow = Ec),
		(lc = pR));
	let e = globalThis._$HY;
	e && !e.fr && (e.fr = { pending: yR, subscribe: lp });
});
/** @line 976 */
(...args) => {
	return typeof args[0] === "function" && sharedConfig.hydrating
		? _hydrateSignalLike(createOptimistic, args[0], args[1])
		: createOptimistic(...args);
};
/** @line 993 */
(function createBoundaryTrigger() {
	setSnapshotCapture(false);
	const [s, set] = createSignal(void 0, {
		equals: false,
	});
	s();
	setSnapshotCapture(true);
	return set;
});
/** @line 1002 */
(function hydrateWindow(id, fn, scope, o = getOwner()) {
	const prevRegistry = sharedConfig.registry;
	const prevGather = sharedConfig.gather;
	const prevHydrating = _hydratingValue;
	const prevClaim = _claimOwner;
	const own = !_snapshotRootOwner && o;
	const capture = own && _hydrationDone;
	if (scope) {
		sharedConfig.registry = scope.registry;
		sharedConfig.gather = scope.gather;
	}
	try {
		if (id) sharedConfig.gather?.(id);
		_hydratingValue = true;
		_claimOwner = o;
		_claimRound = clock;
		if (own) {
			if (capture) setSnapshotCapture(true);
			markSnapshotScope(own);
			openLiveScope(own);
			_snapshotRootOwner = own;
		}
		return fn();
	} finally {
		_hydratingValue = prevHydrating;
		_claimOwner = prevClaim;
		if (scope) {
			sharedConfig.registry = prevRegistry;
			sharedConfig.gather = prevGather;
		}
		if (own) {
			_snapshotRootOwner = null;
			releaseSnapshotScope(own);
			releaseLiveScope(own);
			if (capture) clearSnapshots();
		}
	}
});
/** @line 1002 */
(function Ec(e, n, t, r = V()) {
	let o = _.registry,
		i = _.gather,
		l = Vn,
		u = _t,
		s = !xn && r,
		f = s && jt;
	t && ((_.registry = t.registry), (_.gather = t.gather));
	try {
		return (
			e && _.gather?.(e),
			(Vn = !0),
			(_t = r),
			(Mh = L),
			s && (f && gt(!0), Mr(s), zh(s), (xn = s)),
			n()
		);
	} finally {
		((Vn = l),
			(_t = u),
			t && ((_.registry = o), (_.gather = i)),
			s && ((xn = null), qo(s), Qh(s), f && El()));
	}
});
/** @line 1040 */
(function resumeBoundaryHydration(o, id, set, release4, shouldHydrate = true) {
	const scope = sharedConfig.boundaryScopes?.get(id);
	if (!release4()) return;
	if (isDisposed(o)) {
		checkHydrationComplete();
		return;
	}
	_hydratingValue = false;
	shouldHydrate
		? hydrateWindow(
				id,
				() => {
					set();
					flush();
				},
				scope,
				o,
			)
		: servedPass(set, shouldHydrate === 0 && o)();
	flush();
	checkHydrationComplete();
});
/** @line 1040 */
(function dR(e, n, t, r, o = !0) {
	let i = _.boundaryScopes?.get(n);
	if (r()) {
		if (At(e)) {
			Mt();
			return;
		}
		((Vn = !1),
			o
				? Ec(
						n,
						() => {
							(t(), xe());
						},
						i,
						e,
					)
				: tc(t, o === 0 && e)(),
			xe(),
			Mt());
	}
});
/** @line 1040 */
(function (e, t, n, l, r = !0) {
	let i = fO.boundaryScopes?.get(t);
	if (l()) {
		if (G(e)) return void fz();
		((fD = !1),
			r
				? cx(
						t,
						() => {
							(n(), tT());
						},
						i,
						e,
					)
				: fV(n, 0 === r && e)(),
			tT(),
			fz());
	}
});
/** @line 1057 */
(function initBoundaryResume(o, id) {
	_pendingBoundaries++;
	o._hp = 1;
	sharedConfig.captureBoundaryScope?.(id);
	let released = false;
	const release4 = () => {
		if (released) return false;
		released = true;
		_pendingBoundaries--;
		o._hp = 0;
		sharedConfig.boundaryScopes?.delete(id);
		const claim = _fragments.get(id);
		if (claim) claim.claimed = false;
		return true;
	};
	onCleanup(() => {
		if (!isDisposed(o)) return;
		sharedConfig.cleanupFragment?.(id);
		if (release4()) checkHydrationComplete();
	});
	const set = createBoundaryTrigger();
	return [
		set,
		(shouldHydrate) => resumeBoundaryHydration(o, id, set, release4, shouldHydrate),
		release4,
	];
});
/** @line 1057 */
(function Ii(e, n) {
	(Ir++, (e._hp = 1), _.captureBoundaryScope?.(n));
	let t = !1,
		r = () => {
			if (t) return !1;
			((t = !0), Ir--, (e._hp = 0), _.boundaryScopes?.delete(n));
			let i = pu.get(n);
			return (i && (i.claimed = !1), !0);
		};
	$r(() => {
		At(e) && (_.cleanupFragment?.(n), r() && Mt());
	});
	let o = aR();
	return [o, (i) => dR(e, n, o, r, i), r];
});
/** @line 1062 */
() => {
	if (released) return false;
	released = true;
	_pendingBoundaries--;
	o._hp = 0;
	sharedConfig.boundaryScopes?.delete(id);
	const claim = _fragments.get(id);
	if (claim) claim.claimed = false;
	return true;
};
/** @line 1062 */
() => {
	if (t) return !1;
	((t = !0), Ir--, (e._hp = 0), _.boundaryScopes?.delete(n));
	let i = pu.get(n);
	return (i && (i.claimed = !1), !0);
};
/** @line 1090 */
(function fragmentPolicy(id) {
	const f = fragmentState(id);
	if (!_hydrationDone || f.claimed || (_ownedFragment !== void 0 && _ownedFragment(id)))
		return globalThis.$dfr(id);
	f.held = true;
	return 0;
});
/** @line 1090 */
(function hR(e) {
	let n = op(e);
	return !jt || n.claimed || (lc !== void 0 && lc(e)) ? globalThis.$dfr(e) : ((n.held = !0), 0);
});
/** @line 1090 */
(function cq(e) {
	let t = cH(e);
	return !fx || t.claimed || (void 0 !== p && p(e)) ? globalThis.$dfr(e) : ((t.held = !0), 0);
});
/** @line 1096 */
(function ownedFragment(id) {
	const hy = globalThis._$HY;
	const pl = document.getElementById("pl-" + id);
	return !!(pl && hy.fa && hy.fa(pl));
});
/** @line 1096 */
(function pR(e) {
	let n = globalThis._$HY,
		t = document.getElementById("pl-" + e);
	return !!(t && n.fa && n.fa(t));
});
/** @line 1101 */
(function replayHeldFragment(id) {
	const f = _fragments.get(id);
	if (f && f.held) {
		f.held = false;
		globalThis.$dfr(id);
	}
});
/** @line 1101 */
(function ip(e) {
	let n = pu.get(e);
	n && n.held && ((n.held = !1), globalThis.$dfr(e));
});
/** @line 1112 */
(function fragmentPending(hy, id) {
	if (_truncated.has(id) || (hy.v && hy.v[id])) return false;
	const ref = hy.r[id + "_fr"];
	if (!ref || typeof ref !== "object") return false;
	return !ref.s || fragmentParked(id);
});
/** @line 1112 */
(function ER(e, n) {
	if (oc.has(n) || (e.v && e.v[n])) return !1;
	let t = e.r[n + "_fr"];
	return !t || typeof t != "object" ? !1 : !t.s || Rc(n);
});
/** @line 1118 */
(function fragmentSuperseded(id) {
	const hy = globalThis._$HY;
	if (hy && hy.v && hy.v[id]) return false;
	if (document.getElementById(id)) return false;
	return !!document.getElementById("pl-" + id);
});
/** @line 1118 */
(function Hh(e) {
	let n = globalThis._$HY;
	return (n && n.v && n.v[e]) || document.getElementById(e)
		? !1
		: !!document.getElementById("pl-" + e);
});
/** @line 1118 */
(function cz(e) {
	let t = globalThis._$HY;
	return (
		!((t && t.v && t.v[e]) || document.getElementById(e)) && !!document.getElementById("pl-" + e)
	);
});
/** @line 1124 */
(function fragmentParked(id) {
	const hy = globalThis._$HY;
	if (hy && hy.v && hy.v[id]) return false;
	return !!document.getElementById(id) && !!document.getElementById("pl-" + id);
});
/** @line 1124 */
(function Rc(e) {
	let n = globalThis._$HY;
	return n && n.v && n.v[e]
		? !1
		: !!document.getElementById(e) && !!document.getElementById("pl-" + e);
});
/** @line 1124 */
(function cD(e) {
	let t = globalThis._$HY;
	return (
		(!t || !t.v || !t.v[e]) && !!document.getElementById(e) && !!document.getElementById("pl-" + e)
	);
});
/** @line 1129 */
(function whenRevealed(id, cb) {
	if (!fragmentParked(id)) return cb();
	const unsubscribe = subscribeFragments((revealed) => {
		if (revealed !== id) return;
		unsubscribe();
		queueMicrotask(cb);
	});
});
/** @line 1137 */
(function anyFragmentPending() {
	const hy = globalThis._$HY;
	if (!hy || !hy.r) return false;
	for (const key in hy.r) {
		if (key.length > 3 && key.endsWith("_fr") && fragmentPending(hy, key.slice(0, -3))) {
			return true;
		}
	}
	return false;
});
/** @line 1137 */
(function yR() {
	let e = globalThis._$HY;
	if (!e || !e.r) return !1;
	for (let n in e.r) if (n.length > 3 && n.endsWith("_fr") && ER(e, n.slice(0, -3))) return !0;
	return !1;
});
/** @line 1137 */
(function cX() {
	let e = globalThis._$HY;
	if (!e || !e.r) return !1;
	for (let t in e.r)
		if (
			t.length > 3 &&
			t.endsWith("_fr") &&
			(function (e, t) {
				if (cM.has(t) || (e.v && e.v[t])) return !1;
				let n = e.r[t + "_fr"];
				return !!n && "object" == typeof n && (!n.s || cD(t));
			})(e, t.slice(0, -3))
		)
			return !0;
	return !1;
});
/** @line 1151 */
(function watchTruncation(hy) {
	const sweep = () => {
		if (!hy.r) return;
		const consumed = dropTruncatedRefs(hy);
		for (const key in hy.r) {
			if (key.length <= 3 || !key.endsWith("_fr")) continue;
			const ref = hy.r[key];
			if (ref && typeof ref === "object" && !ref.s) markTruncated(hy, key.slice(0, -3));
		}
		setTimeout(() => rejectTruncatedRefs(consumed));
	};
	if (typeof document === "undefined") return;
	if (document.readyState === "loading")
		document.addEventListener("DOMContentLoaded", sweep, {
			once: true,
		});
	else if (hy.s) sweep();
});
/** @line 1151 */
(function TR(e) {
	let n = () => {
		if (!e.r) return;
		let t = gR(e);
		for (let r in e.r) {
			if (r.length <= 3 || !r.endsWith("_fr")) continue;
			let o = e.r[r];
			o && typeof o == "object" && !o.s && _R(e, r.slice(0, -3));
		}
		setTimeout(() => SR(t));
	};
	typeof document > "u" ||
		(document.readyState === "loading"
			? document.addEventListener("DOMContentLoaded", n, { once: !0 })
			: e.s && n());
});
/** @line 1152 */
() => {
	if (!hy.r) return;
	const consumed = dropTruncatedRefs(hy);
	for (const key in hy.r) {
		if (key.length <= 3 || !key.endsWith("_fr")) continue;
		const ref = hy.r[key];
		if (ref && typeof ref === "object" && !ref.s) markTruncated(hy, key.slice(0, -3));
	}
	setTimeout(() => rejectTruncatedRefs(consumed));
};
/** @line 1152 */
() => {
	if (!e.r) return;
	let t = gR(e);
	for (let r in e.r) {
		if (r.length <= 3 || !r.endsWith("_fr")) continue;
		let o = e.r[r];
		o && typeof o == "object" && !o.s && _R(e, r.slice(0, -3));
	}
	setTimeout(() => SR(t));
};
/** @line 1152 */
() => {
	if (!e.r) return;
	let t = (function (e) {
		let t,
			n = [],
			l = globalThis.$R;
		if (!l || "object" != typeof l) return n;
		let r = (l) => {
			if (
				!l ||
				"object" != typeof l ||
				"function" != typeof l.f ||
				!l.p ||
				"function" != typeof l.p.then ||
				l.p.s
			)
				return;
			if (!t) for (let n in ((t = new Map()), e.r)) t.set(e.r[n], n);
			let r = t.get(l.p);
			void 0 === r ? n.push(l) : r.endsWith("_fr") || delete e.r[r];
		};
		for (let e in l) {
			let t = l[e];
			if (Array.isArray(t)) for (let e of t) r(e);
			else r(t);
		}
		return n;
	})(e);
	for (let t in e.r) {
		if (t.length <= 3 || !t.endsWith("_fr")) continue;
		let n = e.r[t];
		n &&
			"object" == typeof n &&
			!n.s &&
			(function (e, t) {
				if (cM.has(t)) return;
				cM.add(t);
				let n = Error(
						`Hydration fragment "${t}" was truncated: the stream ended before its content arrived.`,
					),
					l = e.r[t + "_fr"];
				l && "object" == typeof l && ((l.s = 2), (l.v = n));
				let r = cC.get(t);
				for (let e of (r && (cC.delete(t), r(n)), cU)) e(t);
			})(e, t.slice(0, -3));
	}
	setTimeout(() =>
		(function (e) {
			for (let t of e) {
				if (t.p.s) continue;
				let e = Error("Hydration value was truncated: the stream ended before it settled.");
				(t.f(e), (t.p.s = 2), (t.p.v = e), t.p.then(void 0, f_));
			}
		})(t),
	);
};
/** @line 1167 */
(function dropTruncatedRefs(hy) {
	const consumed = [];
	const R = globalThis.$R;
	if (!R || typeof R !== "object") return consumed;
	let registryKeys;
	const sweep = (entry) => {
		if (
			!entry ||
			typeof entry !== "object" ||
			typeof entry.f !== "function" ||
			!entry.p ||
			typeof entry.p.then !== "function" ||
			entry.p.s
		)
			return;
		if (!registryKeys) {
			registryKeys = /* @__PURE__ */ new Map();
			for (const key2 in hy.r) registryKeys.set(hy.r[key2], key2);
		}
		const key = registryKeys.get(entry.p);
		if (key === void 0) consumed.push(entry);
		else if (!key.endsWith("_fr")) delete hy.r[key];
	};
	for (const key in R) {
		const value2 = R[key];
		if (Array.isArray(value2)) for (const entry of value2) sweep(entry);
		else sweep(value2);
	}
	return consumed;
});
/** @line 1167 */
(function gR(e) {
	let n = [],
		t = globalThis.$R;
	if (!t || typeof t != "object") return n;
	let r,
		o = (i) => {
			if (
				!i ||
				typeof i != "object" ||
				typeof i.f != "function" ||
				!i.p ||
				typeof i.p.then != "function" ||
				i.p.s
			)
				return;
			if (!r) {
				r = new Map();
				for (let u in e.r) r.set(e.r[u], u);
			}
			let l = r.get(i.p);
			l === void 0 ? n.push(i) : l.endsWith("_fr") || delete e.r[l];
		};
	for (let i in t) {
		let l = t[i];
		if (Array.isArray(l)) for (let u of l) o(u);
		else o(l);
	}
	return n;
});
/** @line 1172 */
(entry) => {
	if (
		!entry ||
		typeof entry !== "object" ||
		typeof entry.f !== "function" ||
		!entry.p ||
		typeof entry.p.then !== "function" ||
		entry.p.s
	)
		return;
	if (!registryKeys) {
		registryKeys = /* @__PURE__ */ new Map();
		for (const key2 in hy.r) registryKeys.set(hy.r[key2], key2);
	}
	const key = registryKeys.get(entry.p);
	if (key === void 0) consumed.push(entry);
	else if (!key.endsWith("_fr")) delete hy.r[key];
};
/** @line 1172 */
(i) => {
	if (
		!i ||
		typeof i != "object" ||
		typeof i.f != "function" ||
		!i.p ||
		typeof i.p.then != "function" ||
		i.p.s
	)
		return;
	if (!r) {
		r = new Map();
		for (let u in e.r) r.set(e.r[u], u);
	}
	let l = r.get(i.p);
	l === void 0 ? n.push(i) : l.endsWith("_fr") || delete e.r[l];
};
/** @line 1172 */
(l) => {
	if (
		!l ||
		"object" != typeof l ||
		"function" != typeof l.f ||
		!l.p ||
		"function" != typeof l.p.then ||
		l.p.s
	)
		return;
	if (!t) for (let n in ((t = new Map()), e.r)) t.set(e.r[n], n);
	let r = t.get(l.p);
	void 0 === r ? n.push(l) : r.endsWith("_fr") || delete e.r[r];
};
/** @line 1187 */
(function rejectTruncatedRefs(consumed) {
	for (const entry of consumed) {
		if (entry.p.s) continue;
		const err = new Error("Hydration value was truncated: the stream ended before it settled.");
		entry.f(err);
		entry.p.s = 2;
		entry.p.v = err;
		entry.p.then(void 0, noop);
	}
});
/** @line 1187 */
(function SR(e) {
	for (let n of e) {
		if (n.p.s) continue;
		let t = new Error("Hydration value was truncated: the stream ended before it settled.");
		(n.f(t), (n.p.s = 2), (n.p.v = t), n.p.then(void 0, Ar));
	}
});
/** @line 1187 */
(function (e) {
	for (let t of e) {
		if (t.p.s) continue;
		let e = Error("Hydration value was truncated: the stream ended before it settled.");
		(t.f(e), (t.p.s = 2), (t.p.v = e), t.p.then(void 0, f_));
	}
});
/** @line 1197 */
(function markTruncated(hy, id) {
	if (_truncated.has(id)) return;
	_truncated.add(id);
	const err = new Error(
		`Hydration fragment "${id}" was truncated: the stream ended before its content arrived.`,
	);
	const ref = hy.r[id + "_fr"];
	if (ref && typeof ref === "object") {
		ref.s = 2;
		ref.v = err;
	}
	const reject = _truncationRejectors.get(id);
	if (reject) {
		_truncationRejectors.delete(id);
		reject(err);
	}
	for (const sub of _revealSubs) sub(id);
});
/** @line 1197 */
(function _R(e, n) {
	if (oc.has(n)) return;
	oc.add(n);
	let t = new Error(
			`Hydration fragment "${n}" was truncated: the stream ended before its content arrived.`,
		),
		r = e.r[n + "_fr"];
	r && typeof r == "object" && ((r.s = 2), (r.v = t));
	let o = ic.get(n);
	o && (ic.delete(n), o(t));
	for (let i of mu) i(n);
});
/** @line 1216 */
(function waitAndResume(p, resume, assetPromise, hydrateRejected = true, abort) {
	const data = (abort ? Promise.race([Promise.resolve(p), abort]) : Promise.resolve(p)).then(
		() => {
			if (p && typeof p === "object") p.s = 1;
			return true;
		},
		(err) => {
			if (p && typeof p === "object") {
				p.s = 2;
				p.v = err;
			}
			return hydrateRejected;
		},
	);
	if (!assetPromise) {
		data.then((shouldHydrate) => resume(shouldHydrate));
		return;
	}
	const assets = assetPromise.then(
		() => true,
		(err) => {
			reportAssetFailure(err);
			return false;
		},
	);
	Promise.all([data, assets]).then(([dataHydrate, assetsOk]) =>
		resume(assetsOk ? dataHydrate : false),
	);
});
/** @line 1216 */
(function so(e, n, t, r = !0, o) {
	let i = (o ? Promise.race([Promise.resolve(e), o]) : Promise.resolve(e)).then(
		() => (e && typeof e == "object" && (e.s = 1), !0),
		(u) => (e && typeof e == "object" && ((e.s = 2), (e.v = u)), r),
	);
	if (!t) {
		i.then((u) => n(u));
		return;
	}
	let l = t.then(
		() => !0,
		(u) => (yc(u), !1),
	);
	Promise.all([i, l]).then(([u, s]) => n(s ? u : !1));
});
/** @line 1216 */
(function cG(e, t, n, l = !0, r) {
	let i = (r ? Promise.race([Promise.resolve(e), r]) : Promise.resolve(e)).then(
		() => (e && "object" == typeof e && (e.s = 1), !0),
		(t) => (e && "object" == typeof e && ((e.s = 2), (e.v = t)), l),
	);
	n
		? Promise.all([
				i,
				n.then(
					() => !0,
					(e) => (cY(e), !1),
				),
			]).then(([e, n]) => t(!!n && e))
		: i.then((e) => t(e));
});
/** @line 1241 */
(function scheduleResumeAfterAssets(id, resume, assetPromise) {
	sharedConfig.gather?.(id);
	const doResume = () => queueMicrotask(resume);
	if (assetPromise) {
		assetPromise.then(doResume, (err) => {
			reportAssetFailure(err);
			queueMicrotask(() => resume(false));
		});
		return true;
	}
	doResume();
	return false;
});
/** @line 1241 */
(function xh(e, n, t) {
	_.gather?.(e);
	let r = () => queueMicrotask(n);
	return t
		? (t.then(r, (o) => {
				(yc(o), queueMicrotask(() => n(!1)));
			}),
			!0)
		: (r(), !1);
});
/** @line 1256 */
(function hydratedCreateLoadingBoundary(fn, fallback2, options) {
	if (!sharedConfig.hydrating || noHydrationId())
		return createLoadingBoundary(fn, fallback2, options);
	let settledSerializationResumeQueued = false;
	return createMemo(() => {
		const o = getOwner();
		const id = o.id;
		const assetPromise = sharedConfig.hydrating ? boundaryAssets(id) : void 0;
		if (sharedConfig.hydrating && sharedConfig.has(id)) {
			const ref = sharedConfig.load(id);
			let p;
			if (ref) {
				if (typeof ref !== "object" || ref.s == null) p = ref;
				else if (ref.s === 1 || ref.s === 2) sharedConfig.gather?.(id);
				else p = ref;
			}
			if (
				ref &&
				typeof ref === "object" &&
				ref.s === 1 &&
				p == null &&
				!settledSerializationResumeQueued
			) {
				if (assetPromise) {
					settledSerializationResumeQueued = true;
					const [, resume] = initBoundaryResume(o, id);
					scheduleResumeAfterAssets(id, resume, assetPromise);
					return void 0;
				}
				return createLoadingBoundary(fn, fallback2, options);
			}
			if (p) {
				const [, resume, release4] = initBoundaryResume(o, id);
				if (p !== "$$f") {
					waitAndResume(p, resume, assetPromise);
				} else {
					const [open, setOpen] = createSignal();
					const afterAssets = () => {
						if (!release4()) return;
						setOpen(1);
						checkHydrationComplete();
					};
					waitAndResume(1, afterAssets, assetPromise);
					return createLoadingBoundary(
						() => {
							if (!open()) throw new NotReadyError(getOwner());
							return fn();
						},
						() =>
							createRoot(fallback2, {
								id,
							}),
						options,
					);
				}
				return fallback2();
			}
		}
		if (
			sharedConfig.hydrating &&
			sharedConfig.has(id + "_fr") &&
			!settledSerializationResumeQueued
		) {
			const fr = sharedConfig.load(id + "_fr");
			replayHeldFragment(id);
			const s = fr && typeof fr === "object" ? (fr.s === 1 && fragmentParked(id) ? 0 : fr.s) : 0;
			const unclaimed = !isClaiming();
			if (s === 2 || unclaimed) fr.catch?.(noop);
			if (unclaimed || (s === 1 && !assetPromise && !fragmentSuperseded(id))) {
				sharedConfig.gather?.(id);
				return createLoadingBoundary(fn, fallback2, options);
			}
			settledSerializationResumeQueued = true;
			const [, resume] = initBoundaryResume(o, id);
			if (s === 1 && fragmentSuperseded(id)) {
				waitAndResume(1, () => resume(false), assetPromise);
				return fallback2();
			}
			if (s === 1 || s === 2) {
				if (s === 2) {
					waitAndResume(1, () => resume(0), assetPromise);
					return void 0;
				}
				scheduleResumeAfterAssets(id, resume, assetPromise);
				return void 0;
			}
			claimFragment(id);
			const hy = globalThis._$HY;
			const revealed = hy.v?.[id];
			waitAndResume(
				fr,
				(shouldHydrate) =>
					shouldHydrate
						? whenRevealed(id, () => {
								const assets = boundaryAssets(id);
								assets ? waitAndResume(true, resume, assets) : resume(true);
							})
						: (revealed || hy.v?.[id]?.forEach?.((n) => n.remove()), resume(shouldHydrate)),
				assetPromise,
				0,
				fragmentAbort(id),
			);
			return revealed ? void 0 : fallback2();
		}
		if (assetPromise && !sharedConfig.has(id)) {
			const [, resume] = initBoundaryResume(o, id);
			assetPromise.then(
				() => resume(),
				(err) => {
					reportAssetFailure(err);
					resume(false);
				},
			);
			return void 0;
		}
		return createLoadingBoundary(fn, fallback2, options);
	});
});
/** @line 1256 */
(function IR(e, n, t) {
	if (!_.hydrating || mo()) return Lt(e, n, t);
	let r = !1;
	return Oe(() => {
		let o = V(),
			i = o.id,
			l = _.hydrating ? Vh(i) : void 0;
		if (_.hydrating && _.has(i)) {
			let u = _.load(i),
				s;
			if (
				(u &&
					(typeof u != "object" || u.s == null
						? (s = u)
						: u.s === 1 || u.s === 2
							? _.gather?.(i)
							: (s = u)),
				u && typeof u == "object" && u.s === 1 && s == null && !r)
			) {
				if (l) {
					r = !0;
					let [, f] = Ii(o, i);
					xh(i, f, l);
					return;
				}
				return Lt(e, n, t);
			}
			if (s) {
				let [, f, c] = Ii(o, i);
				if (s !== "$$f") so(s, f, l);
				else {
					let [a, h] = $n();
					return (
						so(
							1,
							() => {
								c() && (h(1), Mt());
							},
							l,
						),
						Lt(
							() => {
								if (!a()) throw new K(V());
								return e();
							},
							() => at(n, { id: i }),
							t,
						)
					);
				}
				return n();
			}
		}
		if (_.hydrating && _.has(i + "_fr") && !r) {
			let u = _.load(i + "_fr");
			ip(i);
			let s = u && typeof u == "object" ? (u.s === 1 && Rc(i) ? 0 : u.s) : 0,
				f = !fc();
			if (((s === 2 || f) && u.catch?.(Ar), f || (s === 1 && !l && !Hh(i))))
				return (_.gather?.(i), Lt(e, n, t));
			r = !0;
			let [, c] = Ii(o, i);
			if (s === 1 && Hh(i)) return (so(1, () => c(!1), l), n());
			if (s === 1 || s === 2) {
				if (s === 2) {
					so(1, () => c(0), l);
					return;
				}
				xh(i, c, l);
				return;
			}
			mR(i);
			let a = globalThis._$HY,
				h = a.v?.[i];
			return (
				so(
					u,
					(d) =>
						d
							? RR(i, () => {
									let m = Vh(i);
									m ? so(!0, c, m) : c(!0);
								})
							: (h || a.v?.[i]?.forEach?.((m) => m.remove()), c(d)),
					l,
					0,
					OR(i),
				),
				h ? void 0 : n()
			);
		}
		if (l && !_.has(i)) {
			let [, u] = Ii(o, i);
			l.then(
				() => u(),
				(s) => {
					(yc(s), u(!1));
				},
			);
			return;
		}
		return Lt(e, n, t);
	});
});
/** @line 1259 */
() => {
	const o = getOwner();
	const id = o.id;
	const assetPromise = sharedConfig.hydrating ? boundaryAssets(id) : void 0;
	if (sharedConfig.hydrating && sharedConfig.has(id)) {
		const ref = sharedConfig.load(id);
		let p;
		if (ref) {
			if (typeof ref !== "object" || ref.s == null) p = ref;
			else if (ref.s === 1 || ref.s === 2) sharedConfig.gather?.(id);
			else p = ref;
		}
		if (
			ref &&
			typeof ref === "object" &&
			ref.s === 1 &&
			p == null &&
			!settledSerializationResumeQueued
		) {
			if (assetPromise) {
				settledSerializationResumeQueued = true;
				const [, resume] = initBoundaryResume(o, id);
				scheduleResumeAfterAssets(id, resume, assetPromise);
				return void 0;
			}
			return createLoadingBoundary(fn, fallback2, options);
		}
		if (p) {
			const [, resume, release4] = initBoundaryResume(o, id);
			if (p !== "$$f") {
				waitAndResume(p, resume, assetPromise);
			} else {
				const [open, setOpen] = createSignal();
				const afterAssets = () => {
					if (!release4()) return;
					setOpen(1);
					checkHydrationComplete();
				};
				waitAndResume(1, afterAssets, assetPromise);
				return createLoadingBoundary(
					() => {
						if (!open()) throw new NotReadyError(getOwner());
						return fn();
					},
					() =>
						createRoot(fallback2, {
							id,
						}),
					options,
				);
			}
			return fallback2();
		}
	}
	if (sharedConfig.hydrating && sharedConfig.has(id + "_fr") && !settledSerializationResumeQueued) {
		const fr = sharedConfig.load(id + "_fr");
		replayHeldFragment(id);
		const s = fr && typeof fr === "object" ? (fr.s === 1 && fragmentParked(id) ? 0 : fr.s) : 0;
		const unclaimed = !isClaiming();
		if (s === 2 || unclaimed) fr.catch?.(noop);
		if (unclaimed || (s === 1 && !assetPromise && !fragmentSuperseded(id))) {
			sharedConfig.gather?.(id);
			return createLoadingBoundary(fn, fallback2, options);
		}
		settledSerializationResumeQueued = true;
		const [, resume] = initBoundaryResume(o, id);
		if (s === 1 && fragmentSuperseded(id)) {
			waitAndResume(1, () => resume(false), assetPromise);
			return fallback2();
		}
		if (s === 1 || s === 2) {
			if (s === 2) {
				waitAndResume(1, () => resume(0), assetPromise);
				return void 0;
			}
			scheduleResumeAfterAssets(id, resume, assetPromise);
			return void 0;
		}
		claimFragment(id);
		const hy = globalThis._$HY;
		const revealed = hy.v?.[id];
		waitAndResume(
			fr,
			(shouldHydrate) =>
				shouldHydrate
					? whenRevealed(id, () => {
							const assets = boundaryAssets(id);
							assets ? waitAndResume(true, resume, assets) : resume(true);
						})
					: (revealed || hy.v?.[id]?.forEach?.((n) => n.remove()), resume(shouldHydrate)),
			assetPromise,
			0,
			fragmentAbort(id),
		);
		return revealed ? void 0 : fallback2();
	}
	if (assetPromise && !sharedConfig.has(id)) {
		const [, resume] = initBoundaryResume(o, id);
		assetPromise.then(
			() => resume(),
			(err) => {
				reportAssetFailure(err);
				resume(false);
			},
		);
		return void 0;
	}
	return createLoadingBoundary(fn, fallback2, options);
};
/** @line 1259 */
() => {
	let o = V(),
		i = o.id,
		l = _.hydrating ? Vh(i) : void 0;
	if (_.hydrating && _.has(i)) {
		let u = _.load(i),
			s;
		if (
			(u &&
				(typeof u != "object" || u.s == null
					? (s = u)
					: u.s === 1 || u.s === 2
						? _.gather?.(i)
						: (s = u)),
			u && typeof u == "object" && u.s === 1 && s == null && !r)
		) {
			if (l) {
				r = !0;
				let [, f] = Ii(o, i);
				xh(i, f, l);
				return;
			}
			return Lt(e, n, t);
		}
		if (s) {
			let [, f, c] = Ii(o, i);
			if (s !== "$$f") so(s, f, l);
			else {
				let [a, h] = $n();
				return (
					so(
						1,
						() => {
							c() && (h(1), Mt());
						},
						l,
					),
					Lt(
						() => {
							if (!a()) throw new K(V());
							return e();
						},
						() => at(n, { id: i }),
						t,
					)
				);
			}
			return n();
		}
	}
	if (_.hydrating && _.has(i + "_fr") && !r) {
		let u = _.load(i + "_fr");
		ip(i);
		let s = u && typeof u == "object" ? (u.s === 1 && Rc(i) ? 0 : u.s) : 0,
			f = !fc();
		if (((s === 2 || f) && u.catch?.(Ar), f || (s === 1 && !l && !Hh(i))))
			return (_.gather?.(i), Lt(e, n, t));
		r = !0;
		let [, c] = Ii(o, i);
		if (s === 1 && Hh(i)) return (so(1, () => c(!1), l), n());
		if (s === 1 || s === 2) {
			if (s === 2) {
				so(1, () => c(0), l);
				return;
			}
			xh(i, c, l);
			return;
		}
		mR(i);
		let a = globalThis._$HY,
			h = a.v?.[i];
		return (
			so(
				u,
				(d) =>
					d
						? RR(i, () => {
								let m = Vh(i);
								m ? so(!0, c, m) : c(!0);
							})
						: (h || a.v?.[i]?.forEach?.((m) => m.remove()), c(d)),
				l,
				0,
				OR(i),
			),
			h ? void 0 : n()
		);
	}
	if (l && !_.has(i)) {
		let [, u] = Ii(o, i);
		l.then(
			() => u(),
			(s) => {
				(yc(s), u(!1));
			},
		);
		return;
	}
	return Lt(e, n, t);
};
/** @line 1327 */
(shouldHydrate) =>
	shouldHydrate
		? whenRevealed(id, () => {
				const assets = boundaryAssets(id);
				assets ? waitAndResume(true, resume, assets) : resume(true);
			})
		: (revealed || hy.v?.[id]?.forEach?.((n) => n.remove()), resume(shouldHydrate));
/** @line 1327 */
(d) =>
	d
		? RR(i, () => {
				let m = Vh(i);
				m ? so(!0, c, m) : c(!0);
			})
		: (h || a.v?.[i]?.forEach?.((m) => m.remove()), c(d));
/** @line 1346 */
(function NoHydration(props) {
	const o = createOwner();
	return runWithOwner(o, () => {
		setContext(NoHydrateContext, true);
		if (isHydrating()) return void 0;
		return props.children;
	});
});
/** @line 1346 */
(function AR(e) {
	let n = He();
	return me(n, () => {
		if ((Qo(uc, !0), !Wh())) return e.children;
	});
});
/** @line 1361 */
(function lazy(fn, options, moduleUrl) {
	const exportName = options?.export;
	let comp;
	let p;
	const load = () => {
		if (p) return p;
		const cur = (p = fn());
		if (tracing) p = void 0;
		cur.then(
			(mod) => {
				comp = () => (exportName ? mod[exportName] : mod.default);
			},
			() => {
				if (p === cur) p = void 0;
			},
		);
		return cur;
	};
	const wrap2 = (props) => {
		if (sharedConfig.hydrating) comp = _lazyHydrationLookup(comp, moduleUrl, exportName);
		let local = comp;
		if (!local) {
			load();
			local = createMemo(() => {
				const cur = load();
				const read2 = cur.then((mod) => (exportName ? mod[exportName] : mod.default));
				return read2;
			});
		}
		let Comp;
		return createMemo(() => ((Comp = (comp || local)()) ? createComponent(Comp, props) : ""), {
			sync: true,
		});
	};
	wrap2.preload = load;
	wrap2.moduleUrl = moduleUrl;
	return wrap2;
});
/** @line 1361 */
(function NR(e, n, t) {
	let r = n?.export,
		o,
		i,
		l = () => {
			if (i) return i;
			let s = (i = e());
			return (
				au && (i = void 0),
				s.then(
					(f) => {
						o = () => (r ? f[r] : f.default);
					},
					() => {
						i === s && (i = void 0);
					},
				),
				s
			);
		},
		u = (s) => {
			_.hydrating && (o = Xh(o, t, r));
			let f = o;
			f || (l(), (f = Oe(() => l().then((d) => (r ? d[r] : d.default)))));
			let c;
			return Oe(() => ((c = (o || f)()) ? fp(c, s) : ""), { sync: !0 });
		};
	return ((u.preload = l), (u.moduleUrl = t), u);
});
/** @line 1361 */
(function cQ(e, t, n) {
	let l,
		r,
		i = t?.export,
		u = () => {
			if (r) return r;
			let t = (r = e());
			return (
				fG && (r = void 0),
				t.then(
					(e) => {
						l = () => (i ? e[i] : e.default);
					},
					() => {
						r === t && (r = void 0);
					},
				),
				t
			);
		},
		o = (e) => {
			let t;
			fO.hydrating && (l = v(l, n, i));
			let r = l;
			return (
				r || (u(), (r = rk(() => u().then((e) => (i ? e[i] : e.default))))),
				rk(() => ((t = (l || r)()) ? cJ(t, e) : ""), { sync: !0 })
			);
		};
	return ((o.preload = u), (o.moduleUrl = n), o);
});
/** @line 1365 */
() => {
	if (p) return p;
	const cur = (p = fn());
	if (tracing) p = void 0;
	cur.then(
		(mod) => {
			comp = () => (exportName ? mod[exportName] : mod.default);
		},
		() => {
			if (p === cur) p = void 0;
		},
	);
	return cur;
};
/** @line 1365 */
() => {
	if (i) return i;
	let s = (i = e());
	return (
		au && (i = void 0),
		s.then(
			(f) => {
				o = () => (r ? f[r] : f.default);
			},
			() => {
				i === s && (i = void 0);
			},
		),
		s
	);
};
/** @line 1377 */
(props) => {
	if (sharedConfig.hydrating) comp = _lazyHydrationLookup(comp, moduleUrl, exportName);
	let local = comp;
	if (!local) {
		load();
		local = createMemo(() => {
			const cur = load();
			const read2 = cur.then((mod) => (exportName ? mod[exportName] : mod.default));
			return read2;
		});
	}
	let Comp;
	return createMemo(() => ((Comp = (comp || local)()) ? createComponent(Comp, props) : ""), {
		sync: true,
	});
};
/** @line 1377 */
(s) => {
	_.hydrating && (o = Xh(o, t, r));
	let f = o;
	f || (l(), (f = Oe(() => l().then((d) => (r ? d[r] : d.default)))));
	let c;
	return Oe(() => ((c = (o || f)()) ? fp(c, s) : ""), { sync: !0 });
};
/** @line 1377 */
(e) => {
	let t;
	fO.hydrating && (l = v(l, n, i));
	let r = l;
	return (
		r || (u(), (r = rk(() => u().then((e) => (i ? e[i] : e.default))))),
		rk(() => ((t = (l || r)()) ? cJ(t, e) : ""), { sync: !0 })
	);
};
/** @line 1397 */
(function lazyModule(fn, moduleUrl) {
	let p;
	let mod;
	const load = () => {
		if (p) return p;
		const cur = (p = fn());
		if (tracing) p = void 0;
		cur.then(
			(m) => {
				mod = m;
			},
			() => {
				if (p === cur) p = void 0;
			},
		);
		return cur;
	};
	const read2 = load;
	read2.preload = load;
	read2.peek = () => {
		if (!sharedConfig.hydrating) return mod;
		const cached = moduleUrl ? globalThis._$HY?.modules?.[moduleUrl] : void 0;
		if (cached) mod = cached;
		return cached;
	};
	read2.moduleUrl = moduleUrl;
	return read2;
});
/** @line 1397 */
(function CR(e, n) {
	let t,
		r,
		o = () => {
			if (t) return t;
			let l = (t = e());
			return (
				au && (t = void 0),
				l.then(
					(u) => {
						r = u;
					},
					() => {
						t === l && (t = void 0);
					},
				),
				l
			);
		},
		i = o;
	return (
		(i.preload = o),
		(i.peek = () => {
			if (!_.hydrating) return r;
			let l = n ? globalThis._$HY?.modules?.[n] : void 0;
			return (l && (r = l), l);
		}),
		(i.moduleUrl = n),
		i
	);
});
/** @line 1397 */
(function c0(e, t) {
	let n,
		l,
		r = () => {
			if (n) return n;
			let t = (n = e());
			return (
				fG && (n = void 0),
				t.then(
					(e) => {
						l = e;
					},
					() => {
						n === t && (n = void 0);
					},
				),
				t
			);
		};
	return (
		(r.preload = r),
		(r.peek = () => {
			if (!fO.hydrating) return l;
			let e = t ? globalThis._$HY?.modules?.[t] : void 0;
			return (e && (l = e), e);
		}),
		(r.moduleUrl = t),
		r
	);
});
/** @line 1400 */
() => {
	if (p) return p;
	const cur = (p = fn());
	if (tracing) p = void 0;
	cur.then(
		(m) => {
			mod = m;
		},
		() => {
			if (p === cur) p = void 0;
		},
	);
	return cur;
};
/** @line 1400 */
() => {
	if (t) return t;
	let l = (t = e());
	return (
		au && (t = void 0),
		l.then(
			(u) => {
				r = u;
			},
			() => {
				t === l && (t = void 0);
			},
		),
		l
	);
};
/** @line 1413 */
() => {
	if (!sharedConfig.hydrating) return mod;
	const cached = moduleUrl ? globalThis._$HY?.modules?.[moduleUrl] : void 0;
	if (cached) mod = cached;
	return cached;
};
/** @line 1413 */
() => {
	if (!_.hydrating) return r;
	let l = n ? globalThis._$HY?.modules?.[n] : void 0;
	return (l && (r = l), l);
};
/** @line 1432 */
(function dynamicCore(source, options, tagArm) {
	if (options?.static) return staticDynamic(untrack(source), tagArm);
	const sites = /* @__PURE__ */ new Set();
	let deliveredAddress;
	let kept2;
	const resolveBinding = (next, prev) => {
		const binding = bindingOf(next);
		if (!binding) return next;
		deliveredAddress = binding.address;
		const prevBinding = bindingOf(prev);
		if (prevBinding && prevBinding.component === binding.component) {
			for (const deliver of sites) deliver(binding.address);
			kept2 = prev;
			return prev;
		}
		return next;
	};
	const sameInstance = (prev, next) => {
		if (next === kept2) {
			kept2 = void 0;
			if (prev === next) return true;
		}
		const held3 = bindingOf(prev);
		const incoming = bindingOf(next);
		if (!held3 || !incoming || held3.component !== incoming.component) return prev === next;
		if (deliveredAddress === void 0) return held3.address === incoming.address;
		if (incoming.address !== deliveredAddress) {
			deliveredAddress = incoming.address;
			for (const deliver of sites) deliver(incoming.address);
		}
		return true;
	};
	const cached = createMemo2(
		(prev) => {
			const next = source();
			if (!next || typeof next.then !== "function") return resolveBinding(next, prev);
			return {
				[FLIGHT]: next,
			};
		},
		{
			lazy: true,
			equals: sameInstance,
		},
	);
	return (props) => {
		if (sharedConfig.hydrating) {
			try {
				untrack(cached);
			} catch {}
		}
		let latest2 = 0;
		const value2 = createMemo2(
			(prev) => {
				const c = cached();
				if (!c || !c[FLIGHT]) return resolveBinding(c, prev);
				const next = c[FLIGHT];
				const token = ++latest2;
				return {
					then: (onFulfilled, onRejected) =>
						next.then((resolved) => {
							const landed2 = token === latest2 ? resolveBinding(resolved, prev) : resolved;
							return onFulfilled ? onFulfilled(landed2) : landed2;
						}, onRejected),
				};
			},
			{
				equals: sameInstance,
			},
		);
		return createMemo2(() => {
			const component = value2();
			switch (typeof component) {
				case "function": {
					const binding = bindingOf(component);
					if (binding) {
						const [address, setAddress] = createSignal2((deliveredAddress ??= binding.address), {
							ownedWrite: true,
						});
						sites.add(setAddress);
						onCleanup(() => sites.delete(setAddress));
						return untrack(() => binding.component(props, address));
					}
					return untrack(() => component(props));
				}
				case "string":
					return tagArm ? tagArm(component, props) : void 0;
			}
		});
	};
});
/** @line 1432 */
(function sp(e, n, t) {
	if (n?.static) return DR(B(e), t);
	let r = new Set(),
		o,
		i,
		l = (f, c) => {
			let a = co(f);
			if (!a) return f;
			o = a.address;
			let h = co(c);
			if (h && h.component === a.component) {
				for (let d of r) d(a.address);
				return ((i = c), c);
			}
			return f;
		},
		u = (f, c) => {
			if (c === i && ((i = void 0), f === c)) return !0;
			let a = co(f),
				h = co(c);
			if (!a || !h || a.component !== h.component) return f === c;
			if (o === void 0) return a.address === h.address;
			if (h.address !== o) {
				o = h.address;
				for (let d of r) d(h.address);
			}
			return !0;
		},
		s = cu(
			(f) => {
				let c = e();
				return !c || typeof c.then != "function" ? l(c, f) : { [nc]: c };
			},
			{ lazy: !0, equals: u },
		);
	return (f) => {
		if (_.hydrating)
			try {
				B(s);
			} catch {}
		let c = 0,
			a = cu(
				(h) => {
					let d = s();
					if (!d || !d[nc]) return l(d, h);
					let m = d[nc],
						p = ++c;
					return {
						then: (T, g) =>
							m.then((w) => {
								let I = p === c ? l(w, h) : w;
								return T ? T(I) : I;
							}, g),
					};
				},
				{ equals: u },
			);
		return cu(() => {
			let h = a();
			switch (typeof h) {
				case "function": {
					let d = co(h);
					if (d) {
						let [m, p] = mc((o ??= d.address), { ownedWrite: !0 });
						return (r.add(p), $r(() => r.delete(p)), B(() => d.component(f, m)));
					}
					return B(() => h(f));
				}
				case "string":
					return t ? t(h, f) : void 0;
			}
		});
	};
});
/** @line 1437 */
(next, prev) => {
	const binding = bindingOf(next);
	if (!binding) return next;
	deliveredAddress = binding.address;
	const prevBinding = bindingOf(prev);
	if (prevBinding && prevBinding.component === binding.component) {
		for (const deliver of sites) deliver(binding.address);
		kept2 = prev;
		return prev;
	}
	return next;
};
/** @line 1437 */
(f, c) => {
	let a = co(f);
	if (!a) return f;
	o = a.address;
	let h = co(c);
	if (h && h.component === a.component) {
		for (let d of r) d(a.address);
		return ((i = c), c);
	}
	return f;
};
/** @line 1449 */
(prev, next) => {
	if (next === kept2) {
		kept2 = void 0;
		if (prev === next) return true;
	}
	const held3 = bindingOf(prev);
	const incoming = bindingOf(next);
	if (!held3 || !incoming || held3.component !== incoming.component) return prev === next;
	if (deliveredAddress === void 0) return held3.address === incoming.address;
	if (incoming.address !== deliveredAddress) {
		deliveredAddress = incoming.address;
		for (const deliver of sites) deliver(incoming.address);
	}
	return true;
};
/** @line 1449 */
(f, c) => {
	if (c === i && ((i = void 0), f === c)) return !0;
	let a = co(f),
		h = co(c);
	if (!a || !h || a.component !== h.component) return f === c;
	if (o === void 0) return a.address === h.address;
	if (h.address !== o) {
		o = h.address;
		for (let d of r) d(h.address);
	}
	return !0;
};
/** @line 1449 */
(e, t) => {
	if (t === r && ((r = void 0), e === t)) return !0;
	let n = c8(e),
		i = c8(t);
	if (!n || !i || n.component !== i.component) return e === t;
	if (void 0 === l) return n.address === i.address;
	if (i.address !== l) for (let e of ((l = i.address), o)) e(i.address);
	return !0;
};
/** @line 1464 */
(prev) => {
	const next = source();
	if (!next || typeof next.then !== "function") return resolveBinding(next, prev);
	return {
		[FLIGHT]: next,
	};
};
/** @line 1464 */
(f) => {
	let c = e();
	return !c || typeof c.then != "function" ? l(c, f) : { [nc]: c };
};
/** @line 1474 */
(props) => {
	if (sharedConfig.hydrating) {
		try {
			untrack(cached);
		} catch {}
	}
	let latest2 = 0;
	const value2 = createMemo2(
		(prev) => {
			const c = cached();
			if (!c || !c[FLIGHT]) return resolveBinding(c, prev);
			const next = c[FLIGHT];
			const token = ++latest2;
			return {
				then: (onFulfilled, onRejected) =>
					next.then((resolved) => {
						const landed2 = token === latest2 ? resolveBinding(resolved, prev) : resolved;
						return onFulfilled ? onFulfilled(landed2) : landed2;
					}, onRejected),
			};
		},
		{
			equals: sameInstance,
		},
	);
	return createMemo2(() => {
		const component = value2();
		switch (typeof component) {
			case "function": {
				const binding = bindingOf(component);
				if (binding) {
					const [address, setAddress] = createSignal2((deliveredAddress ??= binding.address), {
						ownedWrite: true,
					});
					sites.add(setAddress);
					onCleanup(() => sites.delete(setAddress));
					return untrack(() => binding.component(props, address));
				}
				return untrack(() => component(props));
			}
			case "string":
				return tagArm ? tagArm(component, props) : void 0;
		}
	});
};
/** @line 1482 */
(prev) => {
	const c = cached();
	if (!c || !c[FLIGHT]) return resolveBinding(c, prev);
	const next = c[FLIGHT];
	const token = ++latest2;
	return {
		then: (onFulfilled, onRejected) =>
			next.then((resolved) => {
				const landed2 = token === latest2 ? resolveBinding(resolved, prev) : resolved;
				return onFulfilled ? onFulfilled(landed2) : landed2;
			}, onRejected),
	};
};
/** @line 1482 */
(h) => {
	let d = s();
	if (!d || !d[nc]) return l(d, h);
	let m = d[nc],
		p = ++c;
	return {
		then: (T, g) =>
			m.then((w) => {
				let I = p === c ? l(w, h) : w;
				return T ? T(I) : I;
			}, g),
	};
};
/** @line 1488 */
(onFulfilled, onRejected) =>
	next.then((resolved) => {
		const landed2 = token === latest2 ? resolveBinding(resolved, prev) : resolved;
		return onFulfilled ? onFulfilled(landed2) : landed2;
	}, onRejected);
/** @line 1496 */
() => {
	const component = value2();
	switch (typeof component) {
		case "function": {
			const binding = bindingOf(component);
			if (binding) {
				const [address, setAddress] = createSignal2((deliveredAddress ??= binding.address), {
					ownedWrite: true,
				});
				sites.add(setAddress);
				onCleanup(() => sites.delete(setAddress));
				return untrack(() => binding.component(props, address));
			}
			return untrack(() => component(props));
		}
		case "string":
			return tagArm ? tagArm(component, props) : void 0;
	}
};
/** @line 1518 */
(function staticDynamic(component, tagArm) {
	if (typeof component === "function") {
		const binding = bindingOf(component);
		if (binding) {
			const address = () => binding.address;
			return (props) => untrack(() => binding.component(props, address));
		}
		return (props) => untrack(() => component(props));
	}
	if (typeof component === "string" && tagArm) return (props) => tagArm(component, props);
	return () => void 0;
});
/** @line 1518 */
(function DR(e, n) {
	if (typeof e == "function") {
		let t = co(e);
		if (t) {
			let r = () => t.address;
			return (o) => B(() => t.component(o, r));
		}
		return (r) => B(() => e(r));
	}
	return typeof e == "string" && n ? (t) => n(e, t) : () => {};
});
/** @line 1535 */
(function For(props) {
	const options =
		"fallback" in props
			? {
					keyed: props.keyed,
					fallback: () => props.fallback,
				}
			: {
					keyed: props.keyed,
				};
	return mapArray(() => props.each, props.children, options);
});
/** @line 1544 */
(function Repeat(props) {
	const options =
		"fallback" in props
			? {
					fallback: () => props.fallback,
				}
			: {};
	options.from = () => props.from;
	return repeat(
		() => props.count,
		(index, c = props.children) => (typeof c === "function" ? c(index) : c),
		options,
	);
});
/** @line 1544 */
(function FR(e) {
	let n = "fallback" in e ? { fallback: () => e.fallback } : {};
	return (
		(n.from = () => e.from),
		ri(
			() => e.count,
			(t, r = e.children) => (typeof r == "function" ? r(t) : r),
			n,
		)
	);
});
/** @line 1544 */
(function se(e) {
	let t = "fallback" in e ? { fallback: () => e.fallback } : {};
	return (
		(t.from = () => e.from),
		rW(
			() => e.count,
			(t, n = e.children) => ("function" == typeof n ? n(t) : n),
			t,
		)
	);
});
/** @line 1552 */
(function Show(props) {
	const keyed = props.keyed;
	const conditionValue = createMemo(() => props.when, void 0);
	const condition = keyed
		? conditionValue
		: createMemo(conditionValue, {
				equals: (a, b) => !a === !b,
				sync: true,
			});
	let shown2;
	return createMemo(
		() => {
			const c = condition(),
				run = (shown2 = {});
			if (c) {
				const child2 = props.children;
				const fn = typeof child2 === "function" && child2.length > 0;
				return fn
					? keyed
						? untrack(() => child2(c), IS_DEV)
						: untrack(
								() =>
									child2(() => {
										(verdict && shown2 === run) || condition() || narrowedError("Show");
										return conditionValue();
									}),
								IS_DEV,
							)
					: child2;
			}
			return props.fallback;
		},
		{
			sync: true,
		},
	);
});
/** @line 1552 */
(function HR(e) {
	let n = e.keyed,
		t = Oe(() => e.when, void 0),
		r = n ? t : Oe(t, { equals: (i, l) => !i == !l, sync: !0 }),
		o;
	return Oe(
		() => {
			let i = r(),
				l = (o = {});
			if (i) {
				let u = e.children;
				return typeof u == "function" && u.length > 0
					? n
						? B(() => u(i), Ni)
						: B(() => u(() => ((Me && o === l) || r() || cp("Show"), t())), Ni)
					: u;
			}
			return e.fallback;
		},
		{ sync: !0 },
	);
});
/** @line 1552 */
(function st(e) {
	let t,
		n = e.keyed,
		l = rk(() => e.when, void 0),
		r = n ? l : rk(l, { equals: (e, t) => !e == !t, sync: !0 });
	return rk(
		() => {
			let i = r(),
				u = (t = {});
			if (i) {
				let o = e.children;
				return "function" == typeof o && o.length > 0
					? n
						? nQ(() => o(i), !1)
						: nQ(() => o(() => ((nZ && t === u) || r() || c9("Show"), l())), !1)
					: o;
			}
			return e.fallback;
		},
		{ sync: !0 },
	);
});
/** @line 1560 */
() => {
	const c = condition(),
		run = (shown2 = {});
	if (c) {
		const child2 = props.children;
		const fn = typeof child2 === "function" && child2.length > 0;
		return fn
			? keyed
				? untrack(() => child2(c), IS_DEV)
				: untrack(
						() =>
							child2(() => {
								(verdict && shown2 === run) || condition() || narrowedError("Show");
								return conditionValue();
							}),
						IS_DEV,
					)
			: child2;
	}
	return props.fallback;
};
/** @line 1560 */
() => {
	let i = r(),
		l = (o = {});
	if (i) {
		let u = e.children;
		return typeof u == "function" && u.length > 0
			? n
				? B(() => u(i), Ni)
				: B(() => u(() => ((Me && o === l) || r() || cp("Show"), t())), Ni)
			: u;
	}
	return e.fallback;
};
/** @line 1560 */
() => {
	let i = r(),
		u = (t = {});
	if (i) {
		let o = e.children;
		return "function" == typeof o && o.length > 0
			? n
				? nQ(() => o(i), !1)
				: nQ(() => o(() => ((nZ && t === u) || r() || c9("Show"), l())), !1)
			: o;
	}
	return e.fallback;
};
/** @line 1576 */
(function Switch(props) {
	const chs = children(() => props.children);
	const switchFunc = createMemo(
		() => {
			const mps = chs.toArray();
			let func = () => void 0;
			for (let i = 0; i < mps.length; i++) {
				const index = i;
				const mp = mps[i];
				if (mp == null) continue;
				const prevFunc = func;
				const conditionValue = createMemo(() => (prevFunc() ? void 0 : mp.when), void 0);
				const condition = mp.keyed
					? conditionValue
					: createMemo(conditionValue, {
							equals: (a, b) => !a === !b,
							sync: true,
						});
				func = () => {
					const prev = prevFunc();
					if (prev) return prev;
					const c = condition();
					return c ? [index, c, conditionValue, mp] : void 0;
				};
			}
			return func;
		},
		{
			sync: true,
		},
	);
	let shown2;
	return createMemo(
		() => {
			const sel = (shown2 = switchFunc()());
			if (!sel) return props.fallback;
			const [index, value2, conditionValue, mp] = sel;
			const child2 = mp.children;
			const fn = typeof child2 === "function" && child2.length > 0;
			return fn
				? mp.keyed
					? untrack(() => child2(value2), IS_DEV)
					: untrack(
							() =>
								child2(() => {
									(verdict && shown2 === sel) ||
										untrack(switchFunc)()?.[0] === index ||
										narrowedError("Match");
									return conditionValue();
								}),
							IS_DEV,
						)
				: child2;
		},
		{
			sync: true,
		},
	);
});
/** @line 1576 */
(function xR(e) {
	let n = Lh(() => e.children),
		t = Oe(
			() => {
				let o = n.toArray(),
					i = () => {};
				for (let l = 0; l < o.length; l++) {
					let u = l,
						s = o[l];
					if (s == null) continue;
					let f = i,
						c = Oe(() => (f() ? void 0 : s.when), void 0),
						a = s.keyed ? c : Oe(c, { equals: (h, d) => !h == !d, sync: !0 });
					i = () => {
						let h = f();
						if (h) return h;
						let d = a();
						return d ? [u, d, c, s] : void 0;
					};
				}
				return i;
			},
			{ sync: !0 },
		),
		r;
	return Oe(
		() => {
			let o = (r = t()());
			if (!o) return e.fallback;
			let [i, l, u, s] = o,
				f = s.children;
			return typeof f == "function" && f.length > 0
				? s.keyed
					? B(() => f(l), Ni)
					: B(() => f(() => ((Me && r === o) || B(t)()?.[0] === i || cp("Match"), u())), Ni)
				: f;
		},
		{ sync: !0 },
	);
});
/** @line 1576 */
(function sn(e) {
	let t,
		n = fT(() => e.children),
		l = rk(
			() => {
				let e = n.toArray(),
					t = () => void 0;
				for (let n = 0; n < e.length; n++) {
					let l = n,
						r = e[n];
					if (null == r) continue;
					let i = t,
						u = rk(() => (i() ? void 0 : r.when), void 0),
						o = r.keyed ? u : rk(u, { equals: (e, t) => !e == !t, sync: !0 });
					t = () => {
						let e = i();
						if (e) return e;
						let t = o();
						return t ? [l, t, u, r] : void 0;
					};
				}
				return t;
			},
			{ sync: !0 },
		);
	return rk(
		() => {
			let n = (t = l()());
			if (!n) return e.fallback;
			let [r, i, u, o] = n,
				f = o.children;
			return "function" == typeof f && f.length > 0
				? o.keyed
					? nQ(() => f(i), !1)
					: nQ(() => f(() => ((nZ && t === n) || nQ(l)()?.[0] === r || c9("Match"), u())), !1)
				: f;
		},
		{ sync: !0 },
	);
});
/** @line 1578 */
() => {
	const mps = chs.toArray();
	let func = () => void 0;
	for (let i = 0; i < mps.length; i++) {
		const index = i;
		const mp = mps[i];
		if (mp == null) continue;
		const prevFunc = func;
		const conditionValue = createMemo(() => (prevFunc() ? void 0 : mp.when), void 0);
		const condition = mp.keyed
			? conditionValue
			: createMemo(conditionValue, {
					equals: (a, b) => !a === !b,
					sync: true,
				});
		func = () => {
			const prev = prevFunc();
			if (prev) return prev;
			const c = condition();
			return c ? [index, c, conditionValue, mp] : void 0;
		};
	}
	return func;
};
/** @line 1578 */
() => {
	let o = n.toArray(),
		i = () => {};
	for (let l = 0; l < o.length; l++) {
		let u = l,
			s = o[l];
		if (s == null) continue;
		let f = i,
			c = Oe(() => (f() ? void 0 : s.when), void 0),
			a = s.keyed ? c : Oe(c, { equals: (h, d) => !h == !d, sync: !0 });
		i = () => {
			let h = f();
			if (h) return h;
			let d = a();
			return d ? [u, d, c, s] : void 0;
		};
	}
	return i;
};
/** @line 1578 */
() => {
	let e = n.toArray(),
		t = () => void 0;
	for (let n = 0; n < e.length; n++) {
		let l = n,
			r = e[n];
		if (null == r) continue;
		let i = t,
			u = rk(() => (i() ? void 0 : r.when), void 0),
			o = r.keyed ? u : rk(u, { equals: (e, t) => !e == !t, sync: !0 });
		t = () => {
			let e = i();
			if (e) return e;
			let t = o();
			return t ? [l, t, u, r] : void 0;
		};
	}
	return t;
};
/** @line 1591 */
() => {
	const prev = prevFunc();
	if (prev) return prev;
	const c = condition();
	return c ? [index, c, conditionValue, mp] : void 0;
};
/** @line 1603 */
() => {
	const sel = (shown2 = switchFunc()());
	if (!sel) return props.fallback;
	const [index, value2, conditionValue, mp] = sel;
	const child2 = mp.children;
	const fn = typeof child2 === "function" && child2.length > 0;
	return fn
		? mp.keyed
			? untrack(() => child2(value2), IS_DEV)
			: untrack(
					() =>
						child2(() => {
							(verdict && shown2 === sel) ||
								untrack(switchFunc)()?.[0] === index ||
								narrowedError("Match");
							return conditionValue();
						}),
					IS_DEV,
				)
		: child2;
};
/** @line 1603 */
() => {
	let o = (r = t()());
	if (!o) return e.fallback;
	let [i, l, u, s] = o,
		f = s.children;
	return typeof f == "function" && f.length > 0
		? s.keyed
			? B(() => f(l), Ni)
			: B(() => f(() => ((Me && r === o) || B(t)()?.[0] === i || cp("Match"), u())), Ni)
		: f;
};
/** @line 1603 */
() => {
	let n = (t = l()());
	if (!n) return e.fallback;
	let [r, i, u, o] = n,
		f = o.children;
	return "function" == typeof f && f.length > 0
		? o.keyed
			? nQ(() => f(i), !1)
			: nQ(() => f(() => ((nZ && t === n) || nQ(l)()?.[0] === r || c9("Match"), u())), !1)
		: f;
};
/** @line 1609 */
() =>
	child2(() => {
		(verdict && shown2 === sel) || untrack(switchFunc)()?.[0] === index || narrowedError("Match");
		return conditionValue();
	});
/** @line 1609 */
() => f(() => ((Me && r === o) || B(t)()?.[0] === i || cp("Match"), u()));
/** @line 1609 */
() => {
	(verdict && shown2 === sel) || untrack(switchFunc)()?.[0] === index || narrowedError("Match");
	return conditionValue();
};
/** @line 1620 */
(function Errored(props) {
	return createErrorBoundary2(
		() => props.children,
		(err, reset2) => {
			const f = props.fallback;
			return typeof f === "function" ? f(err, reset2) : f;
		},
	);
});
/** @line 1620 */
(function UR(e) {
	return np(
		() => e.children,
		(n, t) => {
			let r = e.fallback;
			return typeof r == "function" ? r(n, t) : r;
		},
	);
});
/** @line 1620 */
(function sr(e) {
	return cw(
		() => e.children,
		(t, n) => {
			let l = e.fallback;
			return "function" == typeof l ? l(t, n) : l;
		},
	);
});
/** @line 1626 */
(function Loading(props) {
	const onOpt =
		"on" in props
			? {
					on: () => props.on,
				}
			: void 0;
	return createLoadingBoundary2(
		() => props.children,
		() => props.fallback,
		onOpt,
	);
});

/**
 * @package solid-js
 * @version 1.9.9
 * @source https://unpkg.com/solid-js@1.9.9/dist/solid.js
 * @license MIT
 */

// Deferred transition update (updateComputation.<anonymous>).
/** @line 679 */
() => {
	runUpdates(() => {
		Transition && (Transition.running = true);
		Listener = Owner = node;
		runComputation(node, node.tValue, time);
		Listener = Owner = null;
	}, false);
};
/** @line 679 */
() => {
	M(() => {
		(o && (o.running = !0), (p = d = e), Ue(e, e.tValue, t), (p = d = null));
	}, !1);
};

// Batched update and error handling (runUpdates).
/** @line 793 */
(function runUpdates(fn, init) {
	if (Updates) return fn();
	let wait = false;
	if (!init) Updates = [];
	if (Effects) wait = true;
	else Effects = [];
	ExecCount++;
	try {
		const res = fn();
		completeUpdates(wait);
		return res;
	} catch (err) {
		if (!wait) Effects = null;
		Updates = null;
		handleError(err);
	}
});
/** @line 793 */
(function M(e, t) {
	if (v) return e();
	let r = !1;
	(t || (v = []), P ? (r = !0) : (P = []), fe++);
	try {
		let n = e();
		return (Vt(r), n);
	} catch (n) {
		(r || (P = null), (v = null), ne(n));
	}
});

// Commit pending transition values (completeUpdates.<anonymous>).
/** @line 827 */
() => {
	for (const d of disposed) cleanNode(d);
	for (const v of sources) {
		v.value = v.tValue;
		if (v.owned) {
			for (let i = 0, len = v.owned.length; i < len; i++) cleanNode(v.owned[i]);
		}
		if (v.tOwned) v.owned = v.tOwned;
		delete v.tValue;
		delete v.tOwned;
		v.tState = 0;
	}
	setTransPending(false);
};
/** @line 827 */
() => {
	for (let i of s) z(i);
	for (let i of n) {
		if (((i.value = i.tValue), i.owned))
			for (let u = 0, l = i.owned.length; u < l; u++) z(i.owned[u]);
		(i.tOwned && (i.owned = i.tOwned), delete i.tValue, delete i.tOwned, (i.tState = 0));
	}
	qe(!1);
};
