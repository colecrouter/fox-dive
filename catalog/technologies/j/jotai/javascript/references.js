// Reference data only. Adapted from readable and minified builds, with isolated function wrappers and formatting.
// See REFERENCES-LICENSE.txt for upstream notices.
/**
 * @package jotai
 * @version 3.1.0
 * @source https://unpkg.com/jotai@3.1.0/dist/react/Provider.js
 * @license MIT
 */
/** @line 9 */
(function Provider({ children, store }) {
	const storeRef = (0, import_react.useRef)(null);
	if (store) {
		return (0, import_react.createElement)(StoreContext.Provider, { value: store }, children);
	}
	if (storeRef.current === null) {
		storeRef.current = createStore();
	}
	return (0, import_react.createElement)(
		StoreContext.Provider,
		{
			// TODO: If this is not a false positive, consider using useState instead of useRef like https://github.com/pmndrs/jotai/pull/2771
			// eslint-disable-next-line react-hooks/refs
			value: storeRef.current,
		},
		children,
	);
});
/** @line 9 */
(function Mt({ children: t, store: e }) {
	let n = (0, v.useRef)(null);
	return e
		? (0, v.createElement)(ot.Provider, { value: e }, t)
		: (n.current === null && (n.current = x()),
			(0, v.createElement)(ot.Provider, { value: n.current }, t));
});
/** @line 9 */
(function J({ children: e, store: t }) {
	let r = (0, Q.useRef)(null);
	return t
		? (0, Q.createElement)(G.Provider, { value: t }, e)
		: (null === r.current && (r.current = B()),
			(0, Q.createElement)(G.Provider, { value: r.current }, e));
});
/**
 * @package jotai
 * @version 3.1.0
 * @source https://unpkg.com/jotai@3.1.0/dist/react/continuablePromise.js
 * @license MIT
 */
/** @line 4 */
(store, promise, getValue) => {
	const buildingBlocks = getBuildingBlocks(store);
	const registerAbortHandler = buildingBlocks[KEY_registerAbortHandler];
	let continuablePromise = continuablePromiseMap.get(promise);
	if (!continuablePromise) {
		continuablePromise = new Promise((resolve, reject) => {
			let curr = promise;
			const onFulfilled = (me) => (v) => {
				if (curr === me) {
					resolve(v);
				}
			};
			const onRejected = (me) => (e) => {
				if (curr === me) {
					reject(e);
				}
			};
			const onAbort = () => {
				try {
					const nextValue = getValue();
					if (isPromiseLike2(nextValue)) {
						continuablePromiseMap.set(nextValue, continuablePromise);
						curr = nextValue;
						nextValue.then(onFulfilled(nextValue), onRejected(nextValue));
						registerAbortHandler(buildingBlocks, store, nextValue, onAbort);
					} else {
						resolve(nextValue);
					}
				} catch (e) {
					reject(e);
				}
			};
			promise.then(onFulfilled(promise), onRejected(promise));
			registerAbortHandler(buildingBlocks, store, promise, onAbort);
		});
		continuablePromiseMap.set(promise, continuablePromise);
	}
	return continuablePromise;
};
/** @line 4 */
(t, e, n) => {
	let o = pt(t),
		r = o["H"],
		s = rt.get(e);
	return (
		s ||
			((s = new Promise((a, u) => {
				let c = e,
					E = (f) => (m) => {
						c === f && a(m);
					},
					d = (f) => (m) => {
						c === f && u(m);
					},
					A = () => {
						try {
							let f = n();
							y(f) ? (rt.set(f, s), (c = f), f.then(E(f), d(f)), r(o, t, f, A)) : a(f);
						} catch (f) {
							u(f);
						}
					};
				(e.then(E(e), d(e)), r(o, t, e, A));
			})),
			rt.set(e, s)),
		s
	);
};
/** @line 9 */
(resolve, reject) => {
	let curr = promise;
	const onFulfilled = (me) => (v) => {
		if (curr === me) {
			resolve(v);
		}
	};
	const onRejected = (me) => (e) => {
		if (curr === me) {
			reject(e);
		}
	};
	const onAbort = () => {
		try {
			const nextValue = getValue();
			if (isPromiseLike2(nextValue)) {
				continuablePromiseMap.set(nextValue, continuablePromise);
				curr = nextValue;
				nextValue.then(onFulfilled(nextValue), onRejected(nextValue));
				registerAbortHandler(buildingBlocks, store, nextValue, onAbort);
			} else {
				resolve(nextValue);
			}
		} catch (e) {
			reject(e);
		}
	};
	promise.then(onFulfilled(promise), onRejected(promise));
	registerAbortHandler(buildingBlocks, store, promise, onAbort);
};
/** @line 9 */
(a, u) => {
	let c = e,
		E = (f) => (m) => {
			c === f && a(m);
		},
		d = (f) => (m) => {
			c === f && u(m);
		},
		A = () => {
			try {
				let f = n();
				y(f) ? (rt.set(f, s), (c = f), f.then(E(f), d(f)), r(o, t, f, A)) : a(f);
			} catch (f) {
				u(f);
			}
		};
	(e.then(E(e), d(e)), r(o, t, e, A));
};
/** @line 21 */
() => {
	try {
		const nextValue = getValue();
		if (isPromiseLike2(nextValue)) {
			continuablePromiseMap.set(nextValue, continuablePromise);
			curr = nextValue;
			nextValue.then(onFulfilled(nextValue), onRejected(nextValue));
			registerAbortHandler(buildingBlocks, store, nextValue, onAbort);
		} else {
			resolve(nextValue);
		}
	} catch (e) {
		reject(e);
	}
};
/** @line 21 */
() => {
	try {
		let f = n();
		y(f) ? (rt.set(f, s), (c = f), f.then(E(f), d(f)), r(o, t, f, A)) : a(f);
	} catch (f) {
		u(f);
	}
};
/**
 * @package jotai
 * @version 3.1.0
 * @source https://unpkg.com/jotai@3.1.0/dist/react/useAtomValue.js
 * @license MIT
 */
/** @line 5 */
(promise) => {
	if (!promise.status) {
		promise.status = "pending";
		promise.then(
			(v) => {
				promise.status = "fulfilled";
				promise.value = v;
			},
			(e) => {
				promise.status = "rejected";
				promise.reason = e;
			},
		);
	}
};
/** @line 5 */
(t) => {
	t.status ||
		((t.status = "pending"),
		t.then(
			(e) => {
				((t.status = "fulfilled"), (t.value = e));
			},
			(e) => {
				((t.status = "rejected"), (t.reason = e));
			},
		));
};
/** @line 19 */
(promise) => {
	if (promise.status === "pending") {
		throw promise;
	} else if (promise.status === "fulfilled") {
		return promise.value;
	} else if (promise.status === "rejected") {
		throw promise.reason;
	} else {
		attachPromiseStatus(promise);
		throw promise;
	}
};
/** @line 19 */
(t) => {
	if (t.status === "pending") throw t;
	if (t.status === "fulfilled") return t.value;
	throw t.status === "rejected" ? t.reason : (Ht(t), t);
};
/** @line 19 */
(e) => {
	if ("pending" === e.status) throw e;
	if ("fulfilled" === e.status) return e.value;
	if ("rejected" === e.status) throw e.reason;
	throw (eo(e), e);
};
/** @line 34 */
(function useAtomValue(atom2, options) {
	const { unstable_promiseStatus: promiseStatus = !import_react3.default.use } = options || {};
	const value = useAtomValueRaw(atom2, options);
	if (isPromiseLike2(value)) {
		if (promiseStatus) {
			attachPromiseStatus(value);
		}
		return use(value);
	}
	return value;
});
/** @line 34 */
(function q(t, e) {
	let { unstable_promiseStatus: n = !st.default.use } = e || {},
		o = $(t, e);
	return y(o) ? (n && Ht(o), Ve(o)) : o;
});
/**
 * @package jotai
 * @version 3.1.0
 * @source https://unpkg.com/jotai@3.1.0/dist/react/useAtomValueRaw.js
 * @license MIT
 */
/** @line 5 */
(store, atom2, value) => {
	let forceRerender = false;
	return [
		value,
		store,
		atom2,
		(callback) => {
			const listener = () => {
				forceRerender = true;
				callback();
			};
			const unsub = store.sub(atom2, listener);
			let needsRerender = true;
			try {
				needsRerender = forceRerender || !Object.is(value, store.get(atom2));
			} catch {}
			if (needsRerender) {
				listener();
			}
			return unsub;
		},
	];
};
/** @line 5 */
(t, e, n) => {
	let o = !1;
	return [
		n,
		t,
		e,
		(r) => {
			let s = () => {
					((o = !0), r());
				},
				a = t.sub(e, s),
				u = !0;
			try {
				u = o || !Object.is(n, t.get(e));
			} catch {}
			return (u && s(), a);
		},
	];
};
/** @line 11 */
(callback) => {
	const listener = () => {
		forceRerender = true;
		callback();
	};
	const unsub = store.sub(atom2, listener);
	let needsRerender = true;
	try {
		needsRerender = forceRerender || !Object.is(value, store.get(atom2));
	} catch {}
	if (needsRerender) {
		listener();
	}
	return unsub;
};
/** @line 11 */
(r) => {
	let s = () => {
			((o = !0), r());
		},
		a = t.sub(e, s),
		u = !0;
	try {
		u = o || !Object.is(n, t.get(e));
	} catch {}
	return (u && s(), a);
};
/** @line 31 */
(function useAtomValueRaw(atom2, options) {
	const store = useStore(options);
	const [[valueFromReducer, storeFromReducer, atomFromReducer, subscribe], rerender] = (0,
	import_react2.useReducer)(
		(prev) => {
			const nextValue = store.get(atom2);
			if (prev[1] === store && prev[2] === atom2) {
				return Object.is(prev[0], nextValue) ? prev : [nextValue, store, atom2, prev[3]];
			}
			return createState(store, atom2, nextValue);
		},
		void 0,
		() => createState(store, atom2, store.get(atom2)),
	);
	let value = valueFromReducer;
	if (storeFromReducer !== store || atomFromReducer !== atom2) {
		rerender();
		value = store.get(atom2);
	}
	(0, import_react2.useEffect)(() => subscribe(rerender), [subscribe]);
	(0, import_react2.useDebugValue)(value);
	if (isPromiseLike2(value)) {
		return createContinuablePromise(store, value, () => store.get(atom2));
	}
	return value;
});
/** @line 31 */
(function $(t, e) {
	let n = R(e),
		[[o, r, s, a], u] = (0, D.useReducer)(
			(E) => {
				let d = n.get(t);
				return E[1] === n && E[2] === t ? (Object.is(E[0], d) ? E : [d, n, t, E[3]]) : Dt(n, t, d);
			},
			void 0,
			() => Dt(n, t, n.get(t)),
		),
		c = o;
	return (
		(r !== n || s !== t) && (u(), (c = n.get(t))),
		(0, D.useEffect)(() => a(u), [a]),
		(0, D.useDebugValue)(c),
		y(c) ? W(n, c, () => n.get(t)) : c
	);
});
/** @line 31 */
(function en(e, t) {
	let r = Y(t),
		[[n, o, u, i], l] = (0, et.useReducer)(
			(t) => {
				let n = r.get(e);
				return t[1] === r && t[2] === e ? (Object.is(t[0], n) ? t : [n, r, e, t[3]]) : er(r, e, n);
			},
			void 0,
			() => er(r, e, r.get(e)),
		),
		a = n;
	return ((o !== r || u !== e) && (l(), (a = r.get(e))),
	(0, et.useEffect)(() => i(l), [i]),
	(0, et.useDebugValue)(a),
	X(a))
		? ee(r, a, () => r.get(e))
		: a;
});
/** @line 33 */
(prev) => {
	const nextValue = store.get(atom2);
	if (prev[1] === store && prev[2] === atom2) {
		return Object.is(prev[0], nextValue) ? prev : [nextValue, store, atom2, prev[3]];
	}
	return createState(store, atom2, nextValue);
};
/** @line 33 */
(E) => {
	let d = n.get(t);
	return E[1] === n && E[2] === t ? (Object.is(E[0], d) ? E : [d, n, t, E[3]]) : Dt(n, t, d);
};
/**
 * @package jotai
 * @version 3.1.0
 * @source https://unpkg.com/jotai@3.1.0/dist/react/useAtomValueRawSync.js
 * @license MIT
 */
/** @line 5 */
(function useAtomValueRawSync(atom2, options) {
	const store = useStore(options);
	const getSnapshot = (0, import_react4.useCallback)(() => {
		const value2 = store.get(atom2);
		if (isPromiseLike2(value2)) {
			return createContinuablePromise(store, value2, () => store.get(atom2));
		}
		return value2;
	}, [store, atom2]);
	const value = (0, import_react4.useSyncExternalStore)(
		(0, import_react4.useCallback)((callback) => store.sub(atom2, callback), [store, atom2]),
		getSnapshot,
		getSnapshot,
	);
	(0, import_react4.useDebugValue)(value);
	return value;
});
/** @line 5 */
(function Pt(t, e) {
	let n = R(e),
		o = (0, T.useCallback)(() => {
			let s = n.get(t);
			return y(s) ? W(n, s, () => n.get(t)) : s;
		}, [n, t]),
		r = (0, T.useSyncExternalStore)(
			(0, T.useCallback)((s) => n.sub(t, s), [n, t]),
			o,
			o,
		);
	return ((0, T.useDebugValue)(r), r);
});
/** @line 7 */
() => {
	const value2 = store.get(atom2);
	if (isPromiseLike2(value2)) {
		return createContinuablePromise(store, value2, () => store.get(atom2));
	}
	return value2;
};
/**
 * @package jotai
 * @version 3.1.0
 * @source https://unpkg.com/jotai@3.1.0/dist/react/useSetAtom.js
 * @license MIT
 */
/** @line 4 */
(function useSetAtom(atom2, options) {
	const store = useStore(options);
	const setAtom = (0, import_react5.useCallback)(
		(...args) => {
			if (false) {
				throw new Error("not writable atom");
			}
			return store.set(atom2, ...args);
		},
		[store, atom2],
	);
	return setAtom;
});
/** @line 4 */
(function b(t, e) {
	let n = R(e);
	return (0, xt.useCallback)((...r) => n.set(t, ...r), [n, t]);
});
/**
 * @package jotai
 * @version 3.1.0
 * @source https://unpkg.com/jotai@3.1.0/dist/vanilla/atom.js
 * @license MIT
 */
/** @line 2 */
(function atom(read, write) {
	const key = `atom${++keyCount}`;
	const config = {
		toString() {
			return false ? key + ":" + this.debugLabel : key;
		},
	};
	if (typeof read === "function") {
		config.read = read;
	} else {
		config.init = read;
		config.read = defaultRead;
		config.write = defaultWrite;
	}
	if (write) {
		config.write = write;
	}
	return config;
});
/** @line 2 */
(function ft(t, e) {
	let n = `atom${++Jt}`,
		o = {
			toString() {
				return n;
			},
		};
	return (
		typeof t == "function" ? (o.read = t) : ((o.init = t), (o.read = Ft), (o.write = Qt)),
		e && (o.write = e),
		o
	);
});
/** @line 2 */
(function v(e, t) {
	let r = `atom${++h}`,
		n = { toString: () => r };
	return (
		"function" == typeof e ? (n.read = e) : ((n.init = e), (n.read = m), (n.write = b)),
		t && (n.write = t),
		n
	);
});
/**
 * @package jotai
 * @version 3.1.0
 * @source https://unpkg.com/jotai@3.1.0/dist/vanilla/internals.js
 * @license MIT
 */
/** @line 67 */
(function shouldThrowSynchronously(error) {
	if (!(error instanceof Error)) {
		return false;
	}
	const name = error.name;
	const message = error.message.toLowerCase();
	return (
		(name === "RangeError" || name === "InternalError") &&
		(message.includes("call stack") ||
			message.includes("too much recursion") ||
			message.includes("stack overflow"))
	);
});
/** @line 67 */
(function kt(t) {
	if (!(t instanceof Error)) return !1;
	let e = t.name,
		n = t.message.toLowerCase();
	return (
		(e === "RangeError" || e === "InternalError") &&
		(n.includes("call stack") || n.includes("too much recursion") || n.includes("stack overflow"))
	);
});
/** @line 78 */
(function addPendingPromiseToDependency(atom2, promise, dependencyAtomState) {
	if (!dependencyAtomState.p.has(atom2)) {
		dependencyAtomState.p.add(atom2);
		const cleanup = () => dependencyAtomState.p.delete(atom2);
		promise.then(cleanup, cleanup);
	}
});
/** @line 85 */
(function getMountedOrPendingDependents(atom2, atomState, mountedMap) {
	const mounted = mountedMap.get(atom2);
	const mountedDependents = mounted?.t;
	const pendingDependents = atomState.p;
	if (!mountedDependents?.size) {
		return pendingDependents;
	}
	if (!pendingDependents.size) {
		return mountedDependents;
	}
	const dependents = new Set(mountedDependents);
	for (const a of pendingDependents) {
		dependents.add(a);
	}
	return dependents;
});
/** @line 85 */
(function mt(t, e, n) {
	let r = n.get(t)?.t,
		s = e.p;
	if (!r?.size) return s;
	if (!s.size) return r;
	let a = new Set(r);
	for (let u of s) a.add(u);
	return a;
});
/** @line 85 */
(function E(e, t, r) {
	let n = r.get(e),
		o = n?.t,
		u = t.p;
	if (!o?.size) return u;
	if (!u.size) return o;
	let i = new Set(o);
	for (let e of u) i.add(e);
	return i;
});
/** @line 155 */
(buildingBlocks, store, atom2) => {
	const atomStateMap = buildingBlocks[KEY_atomStateMap];
	let atomState = atomStateMap.get(atom2);
	if (!atomState) {
		const storeHooks = buildingBlocks[KEY_storeHooks];
		const atomOnInit = buildingBlocks[KEY_atomOnInit];
		atomState = { d: /* @__PURE__ */ new Map(), p: /* @__PURE__ */ new Set(), n: 0 };
		atomStateMap.set(atom2, atomState);
		storeHooks.i?.(atom2);
		if (hasOnInit(atom2)) {
			atomOnInit(buildingBlocks, store, atom2);
		}
	}
	return atomState;
};
/** @line 155 */
(t, e, n) => {
	let o = t.a,
		r = o.get(n);
	if (!r) {
		let s = t.h,
			a = t.I;
		((r = { d: new Map(), p: new Set(), n: 0 }), o.set(n, r), s.i?.(n), Bt(n) && a(t, e, n));
	}
	return r;
};
/** @line 155 */
(e, t, r) => {
	let n = e.a,
		o = n.get(r);
	if (!o) {
		let u = e.h,
			i = e.I;
		((o = { d: new Map(), p: new Set(), n: 0 }),
			n.set(r, o),
			u.i?.(r),
			r.INTERNAL_onInit && i(e, t, r));
	}
	return o;
};
/** @line 172 */
(buildingBlocks, store) => {
	const mountedMap = buildingBlocks[KEY_mountedMap];
	const changedAtoms = buildingBlocks[KEY_changedAtoms];
	const mountCallbacks = buildingBlocks[KEY_mountCallbacks];
	const unmountCallbacks = buildingBlocks[KEY_unmountCallbacks];
	const unreconciledAtoms = buildingBlocks[KEY_unreconciledAtoms];
	const storeHooks = buildingBlocks[KEY_storeHooks];
	const recomputeInvalidatedAtoms = buildingBlocks[KEY_recomputeInvalidatedAtoms];
	const mountDependencies = buildingBlocks[KEY_mountDependencies];
	if (
		!storeHooks.f &&
		!changedAtoms.size &&
		!mountCallbacks.size &&
		!unmountCallbacks.size &&
		!unreconciledAtoms.size
	) {
		return;
	}
	const errors = [];
	const call = (fn) => {
		try {
			fn();
		} catch (e) {
			errors.push(e);
		}
	};
	do {
		if (unreconciledAtoms.size) {
			for (const atom2 of unreconciledAtoms) {
				mountDependencies(buildingBlocks, store, atom2);
			}
			unreconciledAtoms.clear();
			recomputeInvalidatedAtoms(buildingBlocks, store);
		}
		if (storeHooks.f) {
			call(storeHooks.f);
		}
		const callbacks = /* @__PURE__ */ new Set();
		for (const atom2 of changedAtoms) {
			const listeners = mountedMap.get(atom2)?.l;
			if (listeners) {
				for (const listener of listeners) {
					callbacks.add(listener);
				}
			}
		}
		changedAtoms.clear();
		for (const fn of unmountCallbacks) {
			callbacks.add(fn);
		}
		unmountCallbacks.clear();
		for (const fn of mountCallbacks) {
			callbacks.add(fn);
		}
		mountCallbacks.clear();
		for (const fn of callbacks) {
			call(fn);
		}
		if (changedAtoms.size) {
			recomputeInvalidatedAtoms(buildingBlocks, store);
		}
	} while (
		changedAtoms.size ||
		unmountCallbacks.size ||
		mountCallbacks.size ||
		unreconciledAtoms.size
	);
	if (errors.length) {
		if (typeof AggregateError === "function") {
			throw new AggregateError(errors);
		}
		throw Object.assign(new Error(), { errors });
	}
};
/** @line 172 */
(t, e) => {
	let n = t.m,
		o = t.c,
		r = t.q,
		s = t.Q,
		a = t.u,
		u = t.h,
		c = t.C,
		E = t.D;
	if (!u.f && !o.size && !r.size && !s.size && !a.size) return;
	let d = [],
		A = (f) => {
			try {
				f();
			} catch (m) {
				d.push(m);
			}
		};
	do {
		if (a.size) {
			for (let m of a) E(t, e, m);
			(a.clear(), c(t, e));
		}
		u.f && A(u.f);
		let f = new Set();
		for (let m of o) {
			let Y = n.get(m)?.l;
			if (Y) for (let i of Y) f.add(i);
		}
		o.clear();
		for (let m of s) f.add(m);
		s.clear();
		for (let m of r) f.add(m);
		r.clear();
		for (let m of f) A(m);
		o.size && c(t, e);
	} while (o.size || s.size || r.size || a.size);
	if (d.length)
		throw typeof AggregateError == "function"
			? new AggregateError(d)
			: Object.assign(new Error(), { errors: d });
};
/** @line 172 */
(e, t) => {
	let r = e.m,
		n = e.c,
		o = e.q,
		u = e.Q,
		i = e.u,
		l = e.h,
		a = e.C,
		s = e.D;
	if (!l.f && !n.size && !o.size && !u.size && !i.size) return;
	let f = [],
		c = (e) => {
			try {
				e();
			} catch (e) {
				f.push(e);
			}
		};
	do {
		if (i.size) {
			for (let r of i) s(e, t, r);
			(i.clear(), a(e, t));
		}
		l.f && c(l.f);
		let f = new Set();
		for (let e of n) {
			let t = r.get(e)?.l;
			if (t) for (let e of t) f.add(e);
		}
		for (let e of (n.clear(), u)) f.add(e);
		for (let e of (u.clear(), o)) f.add(e);
		for (let e of (o.clear(), f)) c(e);
		n.size && a(e, t);
	} while (n.size || u.size || o.size || i.size);
	if (f.length) {
		if ("function" == typeof AggregateError) throw AggregateError(f);
		throw Object.assign(Error(), { errors: f });
	}
};
/** @line 243 */
(buildingBlocks, store) => {
	const mountedMap = buildingBlocks[KEY_mountedMap];
	const invalidatedAtoms = buildingBlocks[KEY_invalidatedAtoms];
	const changedAtoms = buildingBlocks[KEY_changedAtoms];
	const unreconciledAtoms = buildingBlocks[KEY_unreconciledAtoms];
	const ensureAtomState = buildingBlocks[KEY_ensureAtomState];
	const readAtomState = buildingBlocks[KEY_readAtomState];
	const mountDependencies = buildingBlocks[KEY_mountDependencies];
	if (!changedAtoms.size) {
		return;
	}
	const sortedReversedAtoms = [];
	const sortedReversedStates = [];
	const visiting = /* @__PURE__ */ new WeakSet();
	const visited = /* @__PURE__ */ new WeakSet();
	const stackAtoms = [];
	const stackStates = [];
	for (const atom2 of changedAtoms) {
		stackAtoms.push(atom2);
		stackStates.push(ensureAtomState(buildingBlocks, store, atom2));
	}
	while (stackAtoms.length) {
		const top = stackAtoms.length - 1;
		const a = stackAtoms[top];
		const aState = stackStates[top];
		if (visited.has(a)) {
			stackAtoms.pop();
			stackStates.pop();
			continue;
		}
		if (visiting.has(a)) {
			if (invalidatedAtoms.get(a) === aState.n) {
				sortedReversedAtoms.push(a);
				sortedReversedStates.push(aState);
			} else if (false) {
				throw new Error("[Bug] invalidated atom exists");
			}
			visited.add(a);
			stackAtoms.pop();
			stackStates.pop();
			continue;
		}
		visiting.add(a);
		for (const d of getMountedOrPendingDependents(a, aState, mountedMap)) {
			if (!visiting.has(d)) {
				stackAtoms.push(d);
				stackStates.push(ensureAtomState(buildingBlocks, store, d));
			}
		}
	}
	for (let i = sortedReversedAtoms.length - 1; i >= 0; --i) {
		const a = sortedReversedAtoms[i];
		const aState = sortedReversedStates[i];
		let hasChangedDeps = unreconciledAtoms.has(a);
		for (const dep of aState.d.keys()) {
			if (dep !== a && changedAtoms.has(dep)) {
				hasChangedDeps = true;
				break;
			}
		}
		if (hasChangedDeps) {
			invalidatedAtoms.set(a, aState.n);
			readAtomState(buildingBlocks, store, a);
			if (unreconciledAtoms.has(a)) {
				mountDependencies(buildingBlocks, store, a);
				unreconciledAtoms.delete(a);
			}
		}
		invalidatedAtoms.delete(a);
	}
};
/** @line 243 */
(t, e) => {
	let n = t.m,
		o = t.i,
		r = t.c,
		s = t.u,
		a = t.e,
		u = t.r,
		c = t.D;
	if (!r.size) return;
	let E = [],
		d = [],
		A = new WeakSet(),
		f = new WeakSet(),
		m = [],
		Y = [];
	for (let i of r) (m.push(i), Y.push(a(t, e, i)));
	for (; m.length;) {
		let i = m.length - 1,
			p = m[i],
			h = Y[i];
		if (f.has(p)) {
			(m.pop(), Y.pop());
			continue;
		}
		if (A.has(p)) {
			(o.get(p) === h.n && (E.push(p), d.push(h)), f.add(p), m.pop(), Y.pop());
			continue;
		}
		A.add(p);
		for (let S of mt(p, h, n)) A.has(S) || (m.push(S), Y.push(a(t, e, S)));
	}
	for (let i = E.length - 1; i >= 0; --i) {
		let p = E[i],
			h = d[i],
			S = s.has(p);
		for (let N of h.d.keys())
			if (N !== p && r.has(N)) {
				S = !0;
				break;
			}
		(S && (o.set(p, h.n), u(t, e, p), s.has(p) && (c(t, e, p), s.delete(p))), o.delete(p));
	}
};
/** @line 243 */
(e, t) => {
	let r = e.m,
		n = e.i,
		o = e.c,
		u = e.u,
		i = e.e,
		l = e.r,
		a = e.D;
	if (!o.size) return;
	let s = [],
		f = [],
		c = new WeakSet(),
		d = new WeakSet(),
		p = [],
		y = [];
	for (let r of o) (p.push(r), y.push(i(e, t, r)));
	for (; p.length;) {
		let o = p.length - 1,
			u = p[o],
			l = y[o];
		if (d.has(u)) {
			(p.pop(), y.pop());
			continue;
		}
		if (c.has(u)) {
			if (n.get(u) === l.n) (s.push(u), f.push(l));
			else if (0) throw Error("[Bug] invalidated atom exists");
			(d.add(u), p.pop(), y.pop());
			continue;
		}
		for (let n of (c.add(u), E(u, l, r))) c.has(n) || (p.push(n), y.push(i(e, t, n)));
	}
	for (let r = s.length - 1; r >= 0; --r) {
		let i = s[r],
			c = f[r],
			d = u.has(i);
		for (let e of c.d.keys())
			if (e !== i && o.has(e)) {
				d = !0;
				break;
			}
		(d && (n.set(i, c.n), l(e, t, i), u.has(i) && (a(e, t, i), u.delete(i))), n.delete(i));
	}
};
/** @line 333 */
(buildingBlocks, store, atom2) => {
	const mountedMap = buildingBlocks[KEY_mountedMap];
	const invalidatedAtoms = buildingBlocks[KEY_invalidatedAtoms];
	const changedAtoms = buildingBlocks[KEY_changedAtoms];
	const unreconciledAtoms = buildingBlocks[KEY_unreconciledAtoms];
	const storeHooks = buildingBlocks[KEY_storeHooks];
	const atomRead = buildingBlocks[KEY_atomRead];
	const ensureAtomState = buildingBlocks[KEY_ensureAtomState];
	const flushCallbacks = buildingBlocks[KEY_flushCallbacks];
	const readAtomState = buildingBlocks[KEY_readAtomState];
	const setAtomStateValueOrPromise = buildingBlocks[KEY_setAtomStateValueOrPromise];
	const registerAbortHandler = buildingBlocks[KEY_registerAbortHandler];
	const storeEpochHolder = buildingBlocks[KEY_storeEpochHolder];
	const atomState = ensureAtomState(buildingBlocks, store, atom2);
	const storeEpochNumber = storeEpochHolder[0];
	if (isAtomStateInitialized(atomState)) {
		if (
			// If the atom is mounted, we can use cached atom state,
			// because it should have been updated by dependencies.
			// We can't use the cache if the atom is invalidated.
			(mountedMap.has(atom2) && invalidatedAtoms.get(atom2) !== atomState.n) || // If atom is not mounted, we can use cached atom state,
			// only if store hasn't been mutated.
			atomState.m === storeEpochNumber
		) {
			atomState.m = storeEpochNumber;
			return atomState;
		}
		let hasChangedDeps = false;
		for (const [a, n] of atomState.d) {
			if (readAtomState(buildingBlocks, store, a).n !== n) {
				hasChangedDeps = true;
				break;
			}
		}
		if (!hasChangedDeps) {
			atomState.m = storeEpochNumber;
			return atomState;
		}
	}
	let isSync = true;
	let isDepsChanged = false;
	const prevDeps = new Set(atomState.d.keys());
	const pruneDependencies = () => {
		for (const a of prevDeps) {
			if (atomState.d.delete(a)) {
				isDepsChanged = true;
			}
		}
		prevDeps.clear();
	};
	const scheduleMountDependencies = () => {
		if (isDepsChanged && mountedMap.has(atom2)) {
			isDepsChanged = false;
			unreconciledAtoms.add(atom2);
			if (!isSync && !changedAtoms.size) {
				flushCallbacks(buildingBlocks, store);
			}
		}
	};
	const getter = (a) => {
		if (a === atom2) {
			const aState2 = ensureAtomState(buildingBlocks, store, a);
			if (!isAtomStateInitialized(aState2)) {
				if (hasInitialValue(a)) {
					setAtomStateValueOrPromise(buildingBlocks, store, a, a.init);
				} else {
					throw new Error("no atom init");
				}
			}
			return returnAtomValue(aState2);
		}
		const aState = readAtomState(buildingBlocks, store, a);
		try {
			return returnAtomValue(aState);
		} finally {
			if (!prevDeps.delete(a) && !atomState.d.has(a)) {
				isDepsChanged = true;
			}
			atomState.d.set(a, aState.n);
			if (isPromiseLike(atomState.v)) {
				addPendingPromiseToDependency(atom2, atomState.v, aState);
			}
			if (mountedMap.has(atom2)) {
				mountedMap.get(a)?.t.add(atom2);
			}
			if (!isSync) {
				scheduleMountDependencies();
			}
		}
	};
	let controller;
	const options = {
		get signal() {
			if (!controller) {
				controller = new AbortController();
			}
			return controller.signal;
		},
	};
	const prevEpochNumber = atomState.n;
	const prevInvalidated = invalidatedAtoms.get(atom2) === prevEpochNumber;
	try {
		if (false) {
			storeMutationSet.delete(store);
		}
		const valueOrPromise = atomRead(buildingBlocks, store, atom2, getter, options);
		if (false) {
			console.warn("Detected store mutation during atom read. This is not supported.");
		}
		setAtomStateValueOrPromise(buildingBlocks, store, atom2, valueOrPromise);
		if (isPromiseLike(valueOrPromise)) {
			registerAbortHandler(buildingBlocks, store, valueOrPromise, () => controller?.abort());
			const settle = () => {
				if (atomState.v === valueOrPromise) {
					pruneDependencies();
				}
				scheduleMountDependencies();
			};
			valueOrPromise.then(settle, settle);
		} else {
			pruneDependencies();
		}
		storeHooks.r?.(atom2);
		atomState.m = storeEpochNumber;
		return atomState;
	} catch (error) {
		if (shouldThrowSynchronously(error)) {
			throw error;
		}
		delete atomState.v;
		atomState.e = error;
		++atomState.n;
		atomState.m = storeEpochNumber;
		return atomState;
	} finally {
		scheduleMountDependencies();
		isSync = false;
		if (atomState.n !== prevEpochNumber && prevInvalidated) {
			invalidatedAtoms.set(atom2, atomState.n);
			changedAtoms.add(atom2);
			storeHooks.c?.(atom2);
		}
	}
};
/** @line 333 */
(t, e, n) => {
	let o = t.m,
		r = t.i,
		s = t.c,
		a = t.u,
		u = t.h,
		c = t.R,
		E = t.e,
		d = t.f,
		A = t.r,
		f = t.v,
		m = t.H,
		Y = t.E,
		i = E(t, e, n),
		p = Y[0];
	if (it(i)) {
		if ((o.has(n) && r.get(n) !== i.n) || i.m === p) return ((i.m = p), i);
		let K = !1;
		for (let [I, V] of i.d)
			if (A(t, e, I).n !== V) {
				K = !0;
				break;
			}
		if (!K) return ((i.m = p), i);
	}
	let h = !0,
		S = !1,
		N = new Set(i.d.keys()),
		H = () => {
			for (let K of N) i.d.delete(K) && (S = !0);
			N.clear();
		},
		L = () => {
			S && o.has(n) && ((S = !1), a.add(n), !h && !s.size && d(t, e));
		},
		J = (K) => {
			if (K === n) {
				let V = E(t, e, K);
				if (!it(V))
					if (_t(K)) f(t, e, K, K.init);
					else throw new Error("no atom init");
				return U(V);
			}
			let I = A(t, e, K);
			try {
				return U(I);
			} finally {
				(!N.delete(K) && !i.d.has(K) && (S = !0),
					i.d.set(K, I.n),
					j(i.v) && Et(n, i.v, I),
					o.has(n) && o.get(K)?.t.add(n),
					h || L());
			}
		},
		w,
		Ut = {
			get signal() {
				return (w || (w = new AbortController()), w.signal);
			},
		},
		ut = i.n,
		jt = r.get(n) === ut;
	try {
		let K = c(t, e, n, J, Ut);
		if ((f(t, e, n, K), j(K))) {
			m(t, e, K, () => w?.abort());
			let I = () => {
				(i.v === K && H(), L());
			};
			K.then(I, I);
		} else H();
		return (u.r?.(n), (i.m = p), i);
	} catch (K) {
		if (kt(K)) throw K;
		return (delete i.v, (i.e = K), ++i.n, (i.m = p), i);
	} finally {
		(L(), (h = !1), i.n !== ut && jt && (r.set(n, i.n), s.add(n), u.c?.(n)));
	}
};
/** @line 333 */
(e, t, r) => {
	let n,
		o = e.m,
		u = e.i,
		i = e.c,
		l = e.u,
		a = e.h,
		s = e.R,
		f = e.e,
		c = e.f,
		d = e.r,
		p = e.v,
		y = e.H,
		h = e.E,
		v = f(e, t, r),
		m = h[0];
	if (g(v)) {
		if ((o.has(r) && u.get(r) !== v.n) || v.m === m) return ((v.m = m), v);
		let n = !1;
		for (let [r, o] of v.d)
			if (d(e, t, r).n !== o) {
				n = !0;
				break;
			}
		if (!n) return ((v.m = m), v);
	}
	let b = !0,
		E = !1,
		k = new Set(v.d.keys()),
		j = () => {
			for (let e of k) v.d.delete(e) && (E = !0);
			k.clear();
		},
		C = () => {
			E && o.has(r) && ((E = !1), l.add(r), b || i.size || c(e, t));
		},
		R = v.n,
		O = u.get(r) === R;
	try {
		let u = s(
			e,
			t,
			r,
			(n) => {
				if (n === r) {
					let r = f(e, t, n);
					if (!g(r))
						if ("init" in n) p(e, t, n, n.init);
						else throw Error("no atom init");
					return w(r);
				}
				let u = d(e, t, n);
				try {
					return w(u);
				} finally {
					(k.delete(n) || v.d.has(n) || (E = !0),
						v.d.set(n, u.n),
						S(v.v) && _(r, v.v, u),
						o.has(r) && o.get(n)?.t.add(r),
						b || C());
				}
			},
			{
				get signal() {
					return (n || (n = new AbortController()), n.signal);
				},
			},
		);
		if ((p(e, t, r, u), S(u))) {
			y(e, t, u, () => n?.abort());
			let r = () => {
				(v.v === u && j(), C());
			};
			u.then(r, r);
		} else j();
		return (a.r?.(r), (v.m = m), v);
	} catch (e) {
		if (
			(function (e) {
				if (!(e instanceof Error)) return !1;
				let t = e.name,
					r = e.message.toLowerCase();
				return (
					("RangeError" === t || "InternalError" === t) &&
					(r.includes("call stack") ||
						r.includes("too much recursion") ||
						r.includes("stack overflow"))
				);
			})(e)
		)
			throw e;
		return (delete v.v, (v.e = e), ++v.n, (v.m = m), v);
	} finally {
		(C(), (b = !1), v.n !== R && O && (u.set(r, v.n), i.add(r), a.c?.(r)));
	}
};
/** @line 387 */
() => {
	if (isDepsChanged && mountedMap.has(atom2)) {
		isDepsChanged = false;
		unreconciledAtoms.add(atom2);
		if (!isSync && !changedAtoms.size) {
			flushCallbacks(buildingBlocks, store);
		}
	}
};
/** @line 387 */
() => {
	S && o.has(n) && ((S = !1), a.add(n), !h && !s.size && d(t, e));
};
/** @line 387 */
() => {
	E && o.has(r) && ((E = !1), l.add(r), b || i.size || c(e, t));
};
/** @line 397 */
(a) => {
	if (a === atom2) {
		const aState2 = ensureAtomState(buildingBlocks, store, a);
		if (!isAtomStateInitialized(aState2)) {
			if (hasInitialValue(a)) {
				setAtomStateValueOrPromise(buildingBlocks, store, a, a.init);
			} else {
				throw new Error("no atom init");
			}
		}
		return returnAtomValue(aState2);
	}
	const aState = readAtomState(buildingBlocks, store, a);
	try {
		return returnAtomValue(aState);
	} finally {
		if (!prevDeps.delete(a) && !atomState.d.has(a)) {
			isDepsChanged = true;
		}
		atomState.d.set(a, aState.n);
		if (isPromiseLike(atomState.v)) {
			addPendingPromiseToDependency(atom2, atomState.v, aState);
		}
		if (mountedMap.has(atom2)) {
			mountedMap.get(a)?.t.add(atom2);
		}
		if (!isSync) {
			scheduleMountDependencies();
		}
	}
};
/** @line 397 */
(K) => {
	if (K === n) {
		let V = E(t, e, K);
		if (!it(V))
			if (_t(K)) f(t, e, K, K.init);
			else throw new Error("no atom init");
		return U(V);
	}
	let I = A(t, e, K);
	try {
		return U(I);
	} finally {
		(!N.delete(K) && !i.d.has(K) && (S = !0),
			i.d.set(K, I.n),
			j(i.v) && Et(n, i.v, I),
			o.has(n) && o.get(K)?.t.add(n),
			h || L());
	}
};
/** @line 397 */
(n) => {
	if (n === r) {
		let r = f(e, t, n);
		if (!g(r))
			if ("init" in n) p(e, t, n, n.init);
			else throw Error("no atom init");
		return w(r);
	}
	let u = d(e, t, n);
	try {
		return w(u);
	} finally {
		(k.delete(n) || v.d.has(n) || (E = !0),
			v.d.set(n, u.n),
			S(v.v) && _(r, v.v, u),
			o.has(r) && o.get(n)?.t.add(r),
			b || C());
	}
};
/** @line 489 */
(buildingBlocks, store, atom2) => {
	const mountedMap = buildingBlocks[KEY_mountedMap];
	const invalidatedAtoms = buildingBlocks[KEY_invalidatedAtoms];
	const ensureAtomState = buildingBlocks[KEY_ensureAtomState];
	const stack = [atom2];
	while (stack.length) {
		const a = stack.pop();
		const aState = ensureAtomState(buildingBlocks, store, a);
		for (const d of getMountedOrPendingDependents(a, aState, mountedMap)) {
			const dState = ensureAtomState(buildingBlocks, store, d);
			if (invalidatedAtoms.get(d) !== dState.n) {
				invalidatedAtoms.set(d, dState.n);
				stack.push(d);
			}
		}
	}
};
/** @line 489 */
(t, e, n) => {
	let o = t.m,
		r = t.i,
		s = t.e,
		a = [n];
	for (; a.length;) {
		let u = a.pop(),
			c = s(t, e, u);
		for (let E of mt(u, c, o)) {
			let d = s(t, e, E);
			r.get(E) !== d.n && (r.set(E, d.n), a.push(E));
		}
	}
};
/** @line 506 */
(buildingBlocks, store, atom2, args) => {
	const changedAtoms = buildingBlocks[KEY_changedAtoms];
	const storeHooks = buildingBlocks[KEY_storeHooks];
	const atomWrite = buildingBlocks[KEY_atomWrite];
	const ensureAtomState = buildingBlocks[KEY_ensureAtomState];
	const flushCallbacks = buildingBlocks[KEY_flushCallbacks];
	const recomputeInvalidatedAtoms = buildingBlocks[KEY_recomputeInvalidatedAtoms];
	const readAtomState = buildingBlocks[KEY_readAtomState];
	const invalidateDependents = buildingBlocks[KEY_invalidateDependents];
	const writeAtomState = buildingBlocks[KEY_writeAtomState];
	const mountDependencies = buildingBlocks[KEY_mountDependencies];
	const setAtomStateValueOrPromise = buildingBlocks[KEY_setAtomStateValueOrPromise];
	const storeEpochHolder = buildingBlocks[KEY_storeEpochHolder];
	let isSync = true;
	const getter = (a) => returnAtomValue(readAtomState(buildingBlocks, store, a));
	const setter = (a, ...args2) => {
		const aState = ensureAtomState(buildingBlocks, store, a);
		try {
			if (a === atom2) {
				if (!hasInitialValue(a)) {
					throw new Error("atom not writable");
				}
				if (false) {
					storeMutationSet.add(store);
				}
				const prevEpochNumber = aState.n;
				const v = args2[0];
				setAtomStateValueOrPromise(buildingBlocks, store, a, v);
				mountDependencies(buildingBlocks, store, a);
				if (prevEpochNumber !== aState.n) {
					++storeEpochHolder[0];
					changedAtoms.add(a);
					invalidateDependents(buildingBlocks, store, a);
					storeHooks.c?.(a);
				}
				return void 0;
			} else {
				return writeAtomState(buildingBlocks, store, a, args2);
			}
		} finally {
			if (!isSync) {
				recomputeInvalidatedAtoms(buildingBlocks, store);
				flushCallbacks(buildingBlocks, store);
			}
		}
	};
	try {
		return atomWrite(buildingBlocks, store, atom2, getter, setter, ...args);
	} finally {
		isSync = false;
	}
};
/** @line 506 */
(t, e, n, o) => {
	let r = t.c,
		s = t.h,
		a = t.W,
		u = t.e,
		c = t.f,
		E = t.C,
		d = t.r,
		A = t.d,
		f = t.w,
		m = t.D,
		Y = t.v,
		i = t.E,
		p = !0,
		h = (N) => U(d(t, e, N)),
		S = (N, ...H) => {
			let L = u(t, e, N);
			try {
				if (N === n) {
					if (!_t(N)) throw new Error("atom not writable");
					let J = L.n,
						w = H[0];
					(Y(t, e, N, w), m(t, e, N), J !== L.n && (++i[0], r.add(N), A(t, e, N), s.c?.(N)));
					return;
				} else return f(t, e, N, H);
			} finally {
				p || (E(t, e), c(t, e));
			}
		};
	try {
		return a(t, e, n, h, S, ...o);
	} finally {
		p = !1;
	}
};
/** @line 506 */
(e, t, r, n) => {
	let o = e.c,
		u = e.h,
		i = e.W,
		l = e.e,
		a = e.f,
		s = e.C,
		f = e.r,
		c = e.d,
		d = e.w,
		p = e.D,
		y = e.v,
		h = e.E,
		v = !0;
	try {
		return i(
			e,
			t,
			r,
			(r) => w(f(e, t, r)),
			(n, ...i) => {
				let f = l(e, t, n);
				try {
					if (n !== r) return d(e, t, n, i);
					{
						if (!("init" in n)) throw Error("atom not writable");
						let r = f.n,
							l = i[0];
						(y(e, t, n, l), p(e, t, n), r !== f.n && (++h[0], o.add(n), c(e, t, n), u.c?.(n)));
						return;
					}
				} finally {
					v || (s(e, t), a(e, t));
				}
			},
			...n,
		);
	} finally {
		v = !1;
	}
};
/** @line 521 */
(a, ...args2) => {
	const aState = ensureAtomState(buildingBlocks, store, a);
	try {
		if (a === atom2) {
			if (!hasInitialValue(a)) {
				throw new Error("atom not writable");
			}
			if (false) {
				storeMutationSet.add(store);
			}
			const prevEpochNumber = aState.n;
			const v = args2[0];
			setAtomStateValueOrPromise(buildingBlocks, store, a, v);
			mountDependencies(buildingBlocks, store, a);
			if (prevEpochNumber !== aState.n) {
				++storeEpochHolder[0];
				changedAtoms.add(a);
				invalidateDependents(buildingBlocks, store, a);
				storeHooks.c?.(a);
			}
			return void 0;
		} else {
			return writeAtomState(buildingBlocks, store, a, args2);
		}
	} finally {
		if (!isSync) {
			recomputeInvalidatedAtoms(buildingBlocks, store);
			flushCallbacks(buildingBlocks, store);
		}
	}
};
/** @line 521 */
(N, ...H) => {
	let L = u(t, e, N);
	try {
		if (N === n) {
			if (!_t(N)) throw new Error("atom not writable");
			let J = L.n,
				w = H[0];
			(Y(t, e, N, w), m(t, e, N), J !== L.n && (++i[0], r.add(N), A(t, e, N), s.c?.(N)));
			return;
		} else return f(t, e, N, H);
	} finally {
		p || (E(t, e), c(t, e));
	}
};
/** @line 521 */
(n, ...i) => {
	let f = l(e, t, n);
	try {
		if (n !== r) return d(e, t, n, i);
		{
			if (!("init" in n)) throw Error("atom not writable");
			let r = f.n,
				l = i[0];
			(y(e, t, n, l), p(e, t, n), r !== f.n && (++h[0], o.add(n), c(e, t, n), u.c?.(n)));
			return;
		}
	} finally {
		v || (s(e, t), a(e, t));
	}
};
/** @line 562 */
(buildingBlocks, store, atom2) => {
	const mountedMap = buildingBlocks[KEY_mountedMap];
	const changedAtoms = buildingBlocks[KEY_changedAtoms];
	const storeHooks = buildingBlocks[KEY_storeHooks];
	const ensureAtomState = buildingBlocks[KEY_ensureAtomState];
	const invalidateDependents = buildingBlocks[KEY_invalidateDependents];
	const mountAtom = buildingBlocks[KEY_mountAtom];
	const unmountAtom = buildingBlocks[KEY_unmountAtom];
	const atomState = ensureAtomState(buildingBlocks, store, atom2);
	const mounted = mountedMap.get(atom2);
	if (mounted) {
		for (const [a, n] of atomState.d) {
			if (!mounted.d.has(a)) {
				const aState = ensureAtomState(buildingBlocks, store, a);
				const aMounted = mountAtom(buildingBlocks, store, a);
				aMounted.t.add(atom2);
				mounted.d.add(a);
				if (n !== aState.n) {
					changedAtoms.add(a);
					invalidateDependents(buildingBlocks, store, a);
					storeHooks.c?.(a);
				}
			}
		}
		for (const a of mounted.d) {
			if (!atomState.d.has(a)) {
				mounted.d.delete(a);
				const aMounted = unmountAtom(buildingBlocks, store, a);
				aMounted?.t.delete(atom2);
			}
		}
	}
};
/** @line 562 */
(t, e, n) => {
	let o = t.m,
		r = t.c,
		s = t.h,
		a = t.e,
		u = t.d,
		c = t.t,
		E = t.T,
		d = a(t, e, n),
		A = o.get(n);
	if (A) {
		for (let [f, m] of d.d)
			if (!A.d.has(f)) {
				let Y = a(t, e, f);
				(c(t, e, f).t.add(n), A.d.add(f), m !== Y.n && (r.add(f), u(t, e, f), s.c?.(f)));
			}
		for (let f of A.d) d.d.has(f) || (A.d.delete(f), E(t, e, f)?.t.delete(n));
	}
};
/** @line 562 */
(e, t, r) => {
	let n = e.m,
		o = e.c,
		u = e.h,
		i = e.e,
		l = e.d,
		a = e.t,
		s = e.T,
		f = i(e, t, r),
		c = n.get(r);
	if (c) {
		for (let [n, s] of f.d)
			if (!c.d.has(n)) {
				let f = i(e, t, n);
				(a(e, t, n).t.add(r), c.d.add(n), s !== f.n && (o.add(n), l(e, t, n), u.c?.(n)));
			}
		for (let n of c.d)
			if (!f.d.has(n)) {
				c.d.delete(n);
				let o = s(e, t, n);
				o?.t.delete(r);
			}
	}
};
/** @line 595 */
(buildingBlocks, store, atom2) => {
	const mountedMap = buildingBlocks[KEY_mountedMap];
	const mountCallbacks = buildingBlocks[KEY_mountCallbacks];
	const storeHooks = buildingBlocks[KEY_storeHooks];
	const atomOnMount = buildingBlocks[KEY_atomOnMount];
	const ensureAtomState = buildingBlocks[KEY_ensureAtomState];
	const flushCallbacks = buildingBlocks[KEY_flushCallbacks];
	const recomputeInvalidatedAtoms = buildingBlocks[KEY_recomputeInvalidatedAtoms];
	const readAtomState = buildingBlocks[KEY_readAtomState];
	const writeAtomState = buildingBlocks[KEY_writeAtomState];
	const mountAtom = buildingBlocks[KEY_mountAtom];
	const atomState = ensureAtomState(buildingBlocks, store, atom2);
	let mounted = mountedMap.get(atom2);
	if (!mounted) {
		readAtomState(buildingBlocks, store, atom2);
		for (const a of atomState.d.keys()) {
			const aMounted = mountAtom(buildingBlocks, store, a);
			aMounted.t.add(atom2);
		}
		mounted = {
			l: /* @__PURE__ */ new Set(),
			d: new Set(atomState.d.keys()),
			t: /* @__PURE__ */ new Set(),
		};
		mountedMap.set(atom2, mounted);
		if (isActuallyWritableAtom(atom2) && hasOnMount(atom2)) {
			const processOnMount = () => {
				if (mountedMap.get(atom2) !== mounted) {
					return;
				}
				let isSync = true;
				const setAtom = (...args) => {
					try {
						return writeAtomState(buildingBlocks, store, atom2, args);
					} finally {
						if (!isSync) {
							recomputeInvalidatedAtoms(buildingBlocks, store);
							flushCallbacks(buildingBlocks, store);
						}
					}
				};
				try {
					const onUnmount = atomOnMount(buildingBlocks, store, atom2, setAtom);
					if (onUnmount) {
						mounted.u = () => {
							isSync = true;
							try {
								onUnmount();
							} finally {
								isSync = false;
							}
						};
					}
				} finally {
					isSync = false;
				}
			};
			mountCallbacks.add(processOnMount);
		}
		storeHooks.m?.(atom2);
	}
	return mounted;
};
/** @line 595 */
(t, e, n) => {
	let o = t.m,
		r = t.q,
		s = t.h,
		a = t.M,
		u = t.e,
		c = t.f,
		E = t.C,
		d = t.r,
		A = t.w,
		f = t.t,
		m = u(t, e, n),
		Y = o.get(n);
	if (!Y) {
		d(t, e, n);
		for (let i of m.d.keys()) f(t, e, i).t.add(n);
		if (
			((Y = { l: new Set(), d: new Set(m.d.keys()), t: new Set() }), o.set(n, Y), Xt(n) && Zt(n))
		) {
			let i = () => {
				if (o.get(n) !== Y) return;
				let p = !0,
					h = (...S) => {
						try {
							return A(t, e, n, S);
						} finally {
							p || (E(t, e), c(t, e));
						}
					};
				try {
					let S = a(t, e, n, h);
					S &&
						(Y.u = () => {
							p = !0;
							try {
								S();
							} finally {
								p = !1;
							}
						});
				} finally {
					p = !1;
				}
			};
			r.add(i);
		}
		s.m?.(n);
	}
	return Y;
};
/** @line 595 */
(e, t, r) => {
	let n = e.m,
		o = e.q,
		u = e.h,
		i = e.M,
		l = e.e,
		a = e.f,
		s = e.C,
		f = e.r,
		c = e.w,
		d = e.t,
		p = l(e, t, r),
		y = n.get(r);
	if (!y) {
		for (let n of (f(e, t, r), p.d.keys())) d(e, t, n).t.add(r);
		((y = { l: new Set(), d: new Set(p.d.keys()), t: new Set() }),
			n.set(r, y),
			"function" == typeof r.write &&
				r.onMount &&
				o.add(() => {
					if (n.get(r) !== y) return;
					let o = !0;
					try {
						let n = i(e, t, r, (...n) => {
							try {
								return c(e, t, r, n);
							} finally {
								o || (s(e, t), a(e, t));
							}
						});
						n &&
							(y.u = () => {
								o = !0;
								try {
									n();
								} finally {
									o = !1;
								}
							});
					} finally {
						o = !1;
					}
				}),
			u.m?.(r));
	}
	return y;
};
/** @line 624 */
() => {
	if (mountedMap.get(atom2) !== mounted) {
		return;
	}
	let isSync = true;
	const setAtom = (...args) => {
		try {
			return writeAtomState(buildingBlocks, store, atom2, args);
		} finally {
			if (!isSync) {
				recomputeInvalidatedAtoms(buildingBlocks, store);
				flushCallbacks(buildingBlocks, store);
			}
		}
	};
	try {
		const onUnmount = atomOnMount(buildingBlocks, store, atom2, setAtom);
		if (onUnmount) {
			mounted.u = () => {
				isSync = true;
				try {
					onUnmount();
				} finally {
					isSync = false;
				}
			};
		}
	} finally {
		isSync = false;
	}
};
/** @line 624 */
() => {
	if (o.get(n) !== Y) return;
	let p = !0,
		h = (...S) => {
			try {
				return A(t, e, n, S);
			} finally {
				p || (E(t, e), c(t, e));
			}
		};
	try {
		let S = a(t, e, n, h);
		S &&
			(Y.u = () => {
				p = !0;
				try {
					S();
				} finally {
					p = !1;
				}
			});
	} finally {
		p = !1;
	}
};
/** @line 624 */
() => {
	if (n.get(r) !== y) return;
	let o = !0;
	try {
		let n = i(e, t, r, (...n) => {
			try {
				return c(e, t, r, n);
			} finally {
				o || (s(e, t), a(e, t));
			}
		});
		n &&
			(y.u = () => {
				o = !0;
				try {
					n();
				} finally {
					o = !1;
				}
			});
	} finally {
		o = !1;
	}
};
/** @line 629 */
(...args) => {
	try {
		return writeAtomState(buildingBlocks, store, atom2, args);
	} finally {
		if (!isSync) {
			recomputeInvalidatedAtoms(buildingBlocks, store);
			flushCallbacks(buildingBlocks, store);
		}
	}
};
/** @line 664 */
(buildingBlocks, store, atom2) => {
	const mountedMap = buildingBlocks[KEY_mountedMap];
	const invalidatedAtoms = buildingBlocks[KEY_invalidatedAtoms];
	const unmountCallbacks = buildingBlocks[KEY_unmountCallbacks];
	const storeHooks = buildingBlocks[KEY_storeHooks];
	const ensureAtomState = buildingBlocks[KEY_ensureAtomState];
	const unmountAtom = buildingBlocks[KEY_unmountAtom];
	const atomState = ensureAtomState(buildingBlocks, store, atom2);
	let mounted = mountedMap.get(atom2);
	if (!mounted || mounted.l.size) {
		return mounted;
	}
	let isDependent = false;
	for (const a of mounted.t) {
		if (mountedMap.get(a)?.d.has(atom2)) {
			isDependent = true;
			break;
		}
	}
	if (!isDependent) {
		if (mounted.u) {
			unmountCallbacks.add(mounted.u);
		}
		mounted = void 0;
		mountedMap.delete(atom2);
		let isPending = false;
		for (const a of atomState.d.keys()) {
			const aMounted = unmountAtom(buildingBlocks, store, a);
			aMounted?.t.delete(atom2);
			isPending || (isPending = ensureAtomState(buildingBlocks, store, a).p.has(atom2));
		}
		if (!isPending) {
			invalidatedAtoms.delete(atom2);
		}
		storeHooks.u?.(atom2);
		return void 0;
	}
	return mounted;
};
/** @line 664 */
(t, e, n) => {
	let o = t.m,
		r = t.i,
		s = t.Q,
		a = t.h,
		u = t.e,
		c = t.T,
		E = u(t, e, n),
		d = o.get(n);
	if (!d || d.l.size) return d;
	let A = !1;
	for (let f of d.t)
		if (o.get(f)?.d.has(n)) {
			A = !0;
			break;
		}
	if (!A) {
		(d.u && s.add(d.u), (d = void 0), o.delete(n));
		let f = !1;
		for (let m of E.d.keys()) (c(t, e, m)?.t.delete(n), f || (f = u(t, e, m).p.has(n)));
		(f || r.delete(n), a.u?.(n));
		return;
	}
	return d;
};
/** @line 664 */
(e, t, r) => {
	let n = e.m,
		o = e.i,
		u = e.Q,
		i = e.h,
		l = e.e,
		a = e.T,
		s = l(e, t, r),
		f = n.get(r);
	if (!f || f.l.size) return f;
	let c = !1;
	for (let e of f.t)
		if (n.get(e)?.d.has(r)) {
			c = !0;
			break;
		}
	if (!c) {
		(f.u && u.add(f.u), (f = void 0), n.delete(r));
		let c = !1;
		for (let n of s.d.keys()) {
			let o = a(e, t, n);
			(o?.t.delete(r), c || (c = l(e, t, n).p.has(r)));
		}
		(c || o.delete(r), i.u?.(r));
		return;
	}
	return f;
};
/** @line 705 */
(buildingBlocks, store, atom2, valueOrPromise) => {
	const ensureAtomState = buildingBlocks[KEY_ensureAtomState];
	const abortPromise = buildingBlocks[KEY_abortPromise];
	const atomState = ensureAtomState(buildingBlocks, store, atom2);
	const hasPrevValue = "v" in atomState;
	const prevValue = atomState.v;
	if (isPromiseLike(valueOrPromise)) {
		for (const a of atomState.d.keys()) {
			addPendingPromiseToDependency(
				atom2,
				valueOrPromise,
				ensureAtomState(buildingBlocks, store, a),
			);
		}
	}
	atomState.v = valueOrPromise;
	delete atomState.e;
	if (!hasPrevValue || !Object.is(prevValue, atomState.v)) {
		++atomState.n;
		if (isPromiseLike(prevValue)) {
			abortPromise(buildingBlocks, store, prevValue);
		}
	}
};
/** @line 705 */
(t, e, n, o) => {
	let r = t.e,
		s = t.A,
		a = r(t, e, n),
		u = "v" in a,
		c = a.v;
	if (j(o)) for (let E of a.d.keys()) Et(n, o, r(t, e, E));
	((a.v = o), delete a.e, (!u || !Object.is(c, a.v)) && (++a.n, j(c) && s(t, e, c)));
};
/** @line 705 */
(e, t, r, n) => {
	let o = e.e,
		u = e.A,
		i = o(e, t, r),
		l = "v" in i,
		a = i.v;
	if (S(n)) for (let u of i.d.keys()) _(r, n, o(e, t, u));
	((i.v = n), delete i.e, (l && Object.is(a, i.v)) || (++i.n, S(a) && u(e, t, a)));
};
/** @line 729 */
(buildingBlocks, store, atom2, ...args) => {
	const flushCallbacks = buildingBlocks[KEY_flushCallbacks];
	const recomputeInvalidatedAtoms = buildingBlocks[KEY_recomputeInvalidatedAtoms];
	const writeAtomState = buildingBlocks[KEY_writeAtomState];
	const storeEpochHolder = buildingBlocks[KEY_storeEpochHolder];
	const prevStoreEpochNumber = storeEpochHolder[0];
	try {
		return writeAtomState(buildingBlocks, store, atom2, args);
	} finally {
		if (storeEpochHolder[0] !== prevStoreEpochNumber) {
			recomputeInvalidatedAtoms(buildingBlocks, store);
			flushCallbacks(buildingBlocks, store);
		}
	}
};
/** @line 729 */
(t, e, n, ...o) => {
	let r = t.f,
		s = t.C,
		a = t.w,
		u = t.E,
		c = u[0];
	try {
		return a(t, e, n, o);
	} finally {
		u[0] !== c && (s(t, e), r(t, e));
	}
};
/** @line 745 */
(buildingBlocks, store, atom2, listener) => {
	const flushCallbacks = buildingBlocks[KEY_flushCallbacks];
	const recomputeInvalidatedAtoms = buildingBlocks[KEY_recomputeInvalidatedAtoms];
	const mountAtom = buildingBlocks[KEY_mountAtom];
	const unmountAtom = buildingBlocks[KEY_unmountAtom];
	const mounted = mountAtom(buildingBlocks, store, atom2);
	const listeners = mounted.l;
	listeners.add(listener);
	recomputeInvalidatedAtoms(buildingBlocks, store);
	flushCallbacks(buildingBlocks, store);
	return () => {
		listeners.delete(listener);
		unmountAtom(buildingBlocks, store, atom2);
		recomputeInvalidatedAtoms(buildingBlocks, store);
		flushCallbacks(buildingBlocks, store);
	};
};
/** @line 745 */
(t, e, n, o) => {
	let r = t.f,
		s = t.C,
		a = t.t,
		u = t.T,
		E = a(t, e, n).l;
	return (
		E.add(o),
		s(t, e),
		r(t, e),
		() => {
			(E.delete(o), u(t, e, n), s(t, e), r(t, e));
		}
	);
};
/** @line 762 */
(buildingBlocks, _store, promise, abortHandler) => {
	const abortHandlersMap = buildingBlocks[KEY_abortHandlersMap];
	let abortHandlers = abortHandlersMap.get(promise);
	if (!abortHandlers) {
		abortHandlers = /* @__PURE__ */ new Set();
		abortHandlersMap.set(promise, abortHandlers);
		const cleanup = () => abortHandlersMap.delete(promise);
		promise.then(cleanup, cleanup);
	}
	abortHandlers.add(abortHandler);
};
/** @line 762 */
(t, e, n, o) => {
	let r = t.p,
		s = r.get(n);
	if (!s) {
		((s = new Set()), r.set(n, s));
		let a = () => r.delete(n);
		n.then(a, a);
	}
	s.add(o);
};
/** @line 779 */
(function getBuildingBlocks(store) {
	const buildingBlocks = buildingBlockMap.get(store);
	if (false) {
		throw new Error("Store must be created by buildStore to read its building blocks");
	}
	const enhanceBuildingBlocks = buildingBlocks[KEY_enhanceBuildingBlocks];
	if (enhanceBuildingBlocks) {
		return enhanceBuildingBlocks(buildingBlocks, store);
	}
	return buildingBlocks;
});
/** @line 790 */
(function buildStore(partialBuildingBlocks) {
	const store = {
		get(atom2) {
			return storeGet(buildingBlocks, store, atom2);
		},
		set(atom2, ...args) {
			return storeSet(buildingBlocks, store, atom2, ...args);
		},
		sub(atom2, listener) {
			return storeSub(buildingBlocks, store, atom2, listener);
		},
	};
	const defaultBuildingBlocks = {
		// store state
		[KEY_atomStateMap]: /* @__PURE__ */ new WeakMap(),
		[KEY_mountedMap]: /* @__PURE__ */ new WeakMap(),
		[KEY_invalidatedAtoms]: /* @__PURE__ */ new WeakMap(),
		[KEY_changedAtoms]: /* @__PURE__ */ new Set(),
		[KEY_mountCallbacks]: /* @__PURE__ */ new Set(),
		[KEY_unmountCallbacks]: /* @__PURE__ */ new Set(),
		[KEY_unreconciledAtoms]: /* @__PURE__ */ new Set(),
		[KEY_storeHooks]: {},
		// atom interceptors
		[KEY_atomRead]: BUILDING_BLOCK_atomRead,
		[KEY_atomWrite]: BUILDING_BLOCK_atomWrite,
		[KEY_atomOnInit]: BUILDING_BLOCK_atomOnInit,
		[KEY_atomOnMount]: BUILDING_BLOCK_atomOnMount,
		// building-block functions
		[KEY_ensureAtomState]: BUILDING_BLOCK_ensureAtomState,
		[KEY_flushCallbacks]: BUILDING_BLOCK_flushCallbacks,
		[KEY_recomputeInvalidatedAtoms]: BUILDING_BLOCK_recomputeInvalidatedAtoms,
		[KEY_readAtomState]: BUILDING_BLOCK_readAtomState,
		[KEY_invalidateDependents]: BUILDING_BLOCK_invalidateDependents,
		[KEY_writeAtomState]: BUILDING_BLOCK_writeAtomState,
		[KEY_mountDependencies]: BUILDING_BLOCK_mountDependencies,
		[KEY_mountAtom]: BUILDING_BLOCK_mountAtom,
		[KEY_unmountAtom]: BUILDING_BLOCK_unmountAtom,
		[KEY_setAtomStateValueOrPromise]: BUILDING_BLOCK_setAtomStateValueOrPromise,
		// store api
		[KEY_storeGet]: BUILDING_BLOCK_storeGet,
		[KEY_storeSet]: BUILDING_BLOCK_storeSet,
		[KEY_storeSub]: BUILDING_BLOCK_storeSub,
		[KEY_enhanceBuildingBlocks]: void 0,
		// abortable promise support
		[KEY_abortHandlersMap]: /* @__PURE__ */ new WeakMap(),
		[KEY_registerAbortHandler]: BUILDING_BLOCK_registerAbortHandler,
		[KEY_abortPromise]: BUILDING_BLOCK_abortPromise,
		// store epoch
		[KEY_storeEpochHolder]: [0],
	};
	const buildingBlocks = Object.freeze({
		...defaultBuildingBlocks,
		...partialBuildingBlocks,
	});
	buildingBlockMap.set(store, buildingBlocks);
	const storeGet = buildingBlocks[KEY_storeGet];
	const storeSet = buildingBlocks[KEY_storeSet];
	const storeSub = buildingBlocks[KEY_storeSub];
	return store;
});
/** @line 790 */
(function lt(t) {
	let e = {
			get(u) {
				return r(o, e, u);
			},
			set(u, ...c) {
				return s(o, e, u, ...c);
			},
			sub(u, c) {
				return a(o, e, u, c);
			},
		},
		o = Object.freeze({
			...{
				a: new WeakMap(),
				m: new WeakMap(),
				i: new WeakMap(),
				c: new Set(),
				q: new Set(),
				Q: new Set(),
				u: new Set(),
				h: {},
				R: te,
				W: ee,
				I: ne,
				M: oe,
				e: re,
				f: se,
				C: ae,
				r: ue,
				d: ce,
				w: fe,
				D: ie,
				t: _e,
				T: Ee,
				v: me,
				g: de,
				s: pe,
				b: le,
				B: void 0,
				p: new WeakMap(),
				H: Ae,
				A: Ke,
				E: [0],
			},
			...t,
		});
	dt.set(e, o);
	let r = o.g,
		s = o.s,
		a = o.b;
	return e;
});
/**
 * @package jotai
 * @version 3.1.0
 * @source https://unpkg.com/jotai@3.1.0/dist/vanilla/store.js
 * @license MIT
 */
/** @line 13 */
(function getDefaultStore() {
    var _a;
    if (!defaultStore) {
      defaultStore = createStore();
      if (false) {
        ;
        (_a = globalThis).__JOTAI_DEFAULT_STORE__ || (_a.__JOTAI_DEFAULT_STORE__ = defaultStore);
        if (globalThis.__JOTAI_DEFAULT_STORE__ !== defaultStore) {
          console.warn("Detected multiple Jotai instances. It may cause unexpected behavior with the default store. https://github.com/pmndrs/jotai/discussions/2044");
        }
      }
    }
    return defaultStore;
  });
