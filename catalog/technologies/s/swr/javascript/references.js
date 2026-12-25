// Reference data only. Adapted from readable and minified builds, with isolated function wrappers and formatting.
// See REFERENCES-LICENSE.txt for upstream notices.
/**
 * @package swr
 * @version 2.5.1
 * @source https://unpkg.com/swr@2.5.1/dist/_internal/index.mjs
 * @license MIT
 */
/** @line 16 */
(args) => {
	return isFunction(args[1])
		? [args[0], args[1], args[2] || {}]
		: [args[0], null, (args[1] === null ? args[2] : args[1]) || {}];
};
/** @line 16 */
(t) => (P(t[1]) ? [t[0], t[1], t[2] || {}] : [t[0], null, (t[1] === null ? t[2] : t[1]) || {}]);
/** @line 28 */
() => {
	const parentConfig = (0, import_react2.useContext)(SWRConfigContext);
	const mergedConfig = (0, import_react2.useMemo)(
		() => mergeObjects(defaultConfig, parentConfig),
		[parentConfig],
	);
	return mergedConfig;
};
/** @line 36 */
(key_, fetcher) => {
	if (IS_SERVER) {
		return void 0;
	}
	const [key, fnArg] = serialize(key_);
	const [, , , PRELOAD] = SWRGlobalState.get(cache);
	if (PRELOAD[key]) {
		return PRELOAD[key];
	}
	const req = fetcher(fnArg);
	PRELOAD[key] = req;
	return req;
};
/** @line 36 */
(t, e) => {
	if (Y) return;
	let [n, r] = tt(t),
		[, , , s] = b.get(Tt);
	if (s[n]) return s[n];
	let o = e(r);
	return ((s[n] = o), o);
};
/** @line 51 */
(useSWRNext) => (key_, fetcher_, config) => {
	const fetcher =
		fetcher_ &&
		((...args) => {
			const [key] = serialize(key_);
			const [, , , PRELOAD] = SWRGlobalState.get(cache);
			if (key.startsWith(INFINITE_PREFIX)) {
				return fetcher_(...args);
			}
			const req = PRELOAD[key];
			if (isUndefined(req)) return fetcher_(...args);
			delete PRELOAD[key];
			return req;
		});
	return useSWRNext(key_, fetcher, config);
};
/** @line 51 */
(t) => (e, n, r) =>
	t(
		e,
		n &&
			((...o) => {
				let [i] = tt(e),
					[, , , u] = b.get(Tt);
				if (i.startsWith(nn)) return n(...o);
				let c = u[i];
				return f(c) ? n(...o) : (delete u[i], c);
			}),
		r,
	);
/** @line 51 */
(key_, fetcher_, config) => {
	const fetcher =
		fetcher_ &&
		((...args) => {
			const [key] = serialize(key_);
			const [, , , PRELOAD] = SWRGlobalState.get(cache);
			if (key.startsWith(INFINITE_PREFIX)) {
				return fetcher_(...args);
			}
			const req = PRELOAD[key];
			if (isUndefined(req)) return fetcher_(...args);
			delete PRELOAD[key];
			return req;
		});
	return useSWRNext(key_, fetcher, config);
};
/** @line 51 */
(e, n, r) =>
	t(
		e,
		n &&
			((...o) => {
				let [i] = tt(e),
					[, , , u] = b.get(Tt);
				if (i.startsWith(nn)) return n(...o);
				let c = u[i];
				return f(c) ? n(...o) : (delete u[i], c);
			}),
		r,
	);
/** @line 53 */
(...args) => {
	const [key] = serialize(key_);
	const [, , , PRELOAD] = SWRGlobalState.get(cache);
	if (key.startsWith(INFINITE_PREFIX)) {
		return fetcher_(...args);
	}
	const req = PRELOAD[key];
	if (isUndefined(req)) return fetcher_(...args);
	delete PRELOAD[key];
	return req;
};
/** @line 53 */
(...o) => {
	let [i] = tt(e),
		[, , , u] = b.get(Tt);
	if (i.startsWith(nn)) return n(...o);
	let c = u[i];
	return f(c) ? n(...o) : (delete u[i], c);
};
/** @line 73 */
(hook) => {
	return function useSWRArgs(...args) {
		const fallbackConfig = useSWRConfig();
		const [key, fn, _config] = normalize(args);
		const config = mergeConfigs(fallbackConfig, _config);
		let next = hook;
		const { use: use3 } = config;
		const middleware2 = (use3 || []).concat(BUILT_IN_MIDDLEWARE);
		for (let i = middleware2.length; i--;) {
			next = middleware2[i](next);
		}
		return next(key, fn || config.fetcher || null, config);
	};
};
/** @line 73 */
(t) =>
	function (...n) {
		let r = _e(),
			[s, o, i] = fr(n),
			u = me(r, i),
			c = t,
			{ use: j } = u,
			q = (j || []).concat(dr);
		for (let k = q.length; k--;) c = q[k](c);
		return c(s, o || u.fetcher || null, u);
	};
/** @line 74 */
(function useSWRArgs(...args) {
	const fallbackConfig = useSWRConfig();
	const [key, fn, _config] = normalize(args);
	const config = mergeConfigs(fallbackConfig, _config);
	let next = hook;
	const { use: use3 } = config;
	const middleware2 = (use3 || []).concat(BUILT_IN_MIDDLEWARE);
	for (let i = middleware2.length; i--;) {
		next = middleware2[i](next);
	}
	return next(key, fn || config.fetcher || null, config);
});
/** @line 74 */
(function (...n) {
	let r = _e(),
		[s, o, i] = fr(n),
		u = me(r, i),
		c = t,
		{ use: j } = u,
		q = (j || []).concat(dr);
	for (let k = q.length; k--;) c = q[k](c);
	return c(s, o || u.fetcher || null, u);
});
/** @line 74 */
(function (...t) {
	let r = el(),
		[n, u, o] = R(t[1])
			? [t[0], t[1], t[2] || {}]
			: [t[0], null, (null === t[1] ? t[2] : t[1]) || {}],
		a = en(r, o),
		i = e,
		{ use: l } = a,
		s = (l || []).concat(ec);
	for (let e = s.length; e--;) i = s[e](i);
	return i(n, u || a.fetcher || null, a);
});
/** @line 94 */
(key, callbacks, callback) => {
	const keyedRevalidators = callbacks[key] || (callbacks[key] = []);
	keyedRevalidators.push(callback);
	return () => {
		const index = keyedRevalidators.indexOf(callback);
		if (index >= 0) {
			keyedRevalidators[index] = keyedRevalidators[keyedRevalidators.length - 1];
			keyedRevalidators.pop();
		}
	};
};
/** @line 94 */
(t, e, n) => {
	let r = e[t] || (e[t] = []);
	return (
		r.push(n),
		() => {
			let s = r.indexOf(n);
			s >= 0 && ((r[s] = r[r.length - 1]), r.pop());
		}
	);
};
/**
 * @package swr
 * @version 2.5.1
 * @source https://unpkg.com/swr@2.5.1/dist/config-context-ext53wcz.mjs
 * @license MIT
 */
/** @line 47 */
(cache2, key) => {
	const state = SWRGlobalState.get(cache2);
	return [
		// Getter
		() => (!isUndefined(key) && cache2.get(key)) || EMPTY_CACHE,
		// Setter
		(info) => {
			if (!isUndefined(key)) {
				const prev = cache2.get(key);
				if (!(key in INITIAL_CACHE)) {
					INITIAL_CACHE[key] = prev;
				}
				state[5](key, mergeObjects(prev, info), prev || EMPTY_CACHE);
			}
		},
		// Subscriber
		state[6],
		// Get server cache snapshot
		() => {
			if (!isUndefined(key)) {
				if (key in INITIAL_CACHE) return INITIAL_CACHE[key];
			}
			return (!isUndefined(key) && cache2.get(key)) || EMPTY_CACHE;
		},
	];
};
/** @line 47 */
(t, e) => {
	let n = b.get(t);
	return [
		() => (!f(e) && t.get(e)) || Jt,
		(r) => {
			if (!f(e)) {
				let s = t.get(e);
				(e in Nt || (Nt[e] = s), n[5](e, U(s, r), s || Jt));
			}
		},
		n[6],
		() => (!f(e) && e in Nt ? Nt[e] : (!f(e) && t.get(e)) || Jt),
	];
};
/** @line 53 */
(info) => {
	if (!isUndefined(key)) {
		const prev = cache2.get(key);
		if (!(key in INITIAL_CACHE)) {
			INITIAL_CACHE[key] = prev;
		}
		state[5](key, mergeObjects(prev, info), prev || EMPTY_CACHE);
	}
};
/** @line 53 */
(r) => {
	if (!f(e)) {
		let s = t.get(e);
		(e in Nt || (Nt[e] = s), n[5](e, U(s, r), s || Jt));
	}
};
/** @line 67 */
() => {
	if (!isUndefined(key)) {
		if (key in INITIAL_CACHE) return INITIAL_CACHE[key];
	}
	return (!isUndefined(key) && cache2.get(key)) || EMPTY_CACHE;
};
/** @line 99 */
(callback) => {
	if (isDocumentDefined) {
		document.addEventListener("visibilitychange", callback);
	}
	onWindowEvent("focus", callback);
	return () => {
		if (isDocumentDefined) {
			document.removeEventListener("visibilitychange", callback);
		}
		offWindowEvent("focus", callback);
	};
};
/** @line 99 */
(t) => (
	Zt && document.addEventListener("visibilitychange", t),
	ee("focus", t),
	() => {
		(Zt && document.removeEventListener("visibilitychange", t), ne("focus", t));
	}
);
/** @line 112 */
(callback) => {
	const onOnline = () => {
		online = true;
		callback();
	};
	const onOffline = () => {
		online = false;
	};
	onWindowEvent("online", onOnline);
	onWindowEvent("offline", onOffline);
	return () => {
		offWindowEvent("online", onOnline);
		offWindowEvent("offline", onOffline);
	};
};
/** @line 112 */
(t) => {
	let e = () => {
			((te = !0), t());
		},
		n = () => {
			te = !1;
		};
	return (
		ee("online", e),
		ee("offline", n),
		() => {
			(ne("online", e), ne("offline", n));
		}
	);
};
/** @line 171 */
(arg) => {
	const type = typeof arg;
	const typeName = getTypeName(arg);
	const isDate = isObjectTypeName(typeName, "Date");
	const isRegex = isObjectTypeName(typeName, "RegExp");
	const isPlainObject = isObjectTypeName(typeName, "Object");
	let result;
	let index;
	if (OBJECT(arg) === arg && !isDate && !isRegex) {
		result = table.get(arg);
		if (result) return result;
		result = ++counter + "~";
		table.set(arg, result);
		if (Array.isArray(arg)) {
			result = "@";
			for (index = 0; index < arg.length; index++) {
				result += stableHash(arg[index]) + ",";
			}
			table.set(arg, result);
		}
		if (isPlainObject) {
			result = "#";
			const keys = OBJECT.keys(arg).sort();
			while (!isUndefined((index = keys.pop()))) {
				if (!isUndefined(arg[index])) {
					result += index + ":" + stableHash(arg[index]) + ",";
				}
			}
			table.set(arg, result);
		}
	} else {
		result = isDate
			? arg.toJSON()
			: type == "symbol"
				? arg.toString()
				: type == "string"
					? JSON.stringify(arg)
					: "" + arg;
	}
	return result;
};
/** @line 171 */
(t) => {
	let e = typeof t,
		n = rr(t),
		r = Qt(n, "Date"),
		s = Qt(n, "RegExp"),
		o = Qt(n, "Object"),
		i,
		u;
	if (Ct(t) === t && !r && !s) {
		if (((i = Lt.get(t)), i)) return i;
		if (((i = ++sr + "~"), Lt.set(t, i), Array.isArray(t))) {
			for (i = "@", u = 0; u < t.length; u++) i += re(t[u]) + ",";
			Lt.set(t, i);
		}
		if (o) {
			i = "#";
			let c = Ct.keys(t).sort();
			for (; !f((u = c.pop()));) f(t[u]) || (i += u + ":" + re(t[u]) + ",");
			Lt.set(t, i);
		}
	} else
		i = r ? t.toJSON() : e == "symbol" ? t.toString() : e == "string" ? JSON.stringify(t) : "" + t;
	return i;
};
/** @line 171 */
(e) => {
	let t,
		r,
		n = typeof e,
		u = E.prototype.toString.call(e),
		o = q(u, "Date"),
		a = q(u, "RegExp"),
		i = q(u, "Object");
	if (E(e) !== e || o || a)
		t = o ? e.toJSON() : "symbol" == n ? e.toString() : "string" == n ? JSON.stringify(e) : "" + e;
	else {
		if ((t = U.get(e))) return t;
		if (((t = ++z + "~"), U.set(e, t), Array.isArray(e))) {
			for (r = 0, t = "@"; r < e.length; r++) t += J(e[r]) + ",";
			U.set(e, t);
		}
		if (i) {
			t = "#";
			let n = E.keys(e).sort();
			for (; !O((r = n.pop()));) O(e[r]) || (t += r + ":" + J(e[r]) + ",");
			U.set(e, t);
		}
	}
	return t;
};
/** @line 214 */
(key) => {
	if (isFunction(key)) {
		try {
			key = key();
		} catch (err) {
			key = "";
		}
	}
	const args = key;
	key =
		typeof key == "string" ? key : (Array.isArray(key) ? key.length : key) ? stableHash(key) : "";
	return [key, args];
};
/** @line 214 */
(t) => {
	if (P(t))
		try {
			t = t();
		} catch {
			t = "";
		}
	let e = t;
	return ((t = typeof t == "string" ? t : (Array.isArray(t) ? t.length : t) ? re(t) : ""), [t, e]);
};
/** @line 214 */
(e) => {
	if (R(e))
		try {
			e = e();
		} catch (t) {
			e = "";
		}
	let t = e;
	return [(e = "string" == typeof e ? e : (Array.isArray(e) ? e.length : e) ? J(e) : ""), t];
};
/** @line 238 */
(async function internalMutate(...args) {
	const [cache2, _key, _data, _opts] = args;
	const options = mergeObjects(
		{
			populateCache: true,
			throwOnError: true,
		},
		typeof _opts === "boolean"
			? {
					revalidate: _opts,
				}
			: _opts || {},
	);
	let populateCache = options.populateCache;
	const rollbackOnErrorOption = options.rollbackOnError;
	let optimisticData = options.optimisticData;
	const rollbackOnError = (error) => {
		return typeof rollbackOnErrorOption === "function"
			? rollbackOnErrorOption(error)
			: rollbackOnErrorOption !== false;
	};
	const throwOnError = options.throwOnError;
	if (isFunction(_key)) {
		const keyFilter = _key;
		const matchedKeys = [];
		const it = cache2.keys();
		for (const key of it) {
			if (
				// Skip the special useSWRInfinite and useSWRSubscription keys.
				!/^\$(inf|sub)\$/.test(key) &&
				keyFilter(cache2.get(key)._k)
			) {
				matchedKeys.push(key);
			}
		}
		return Promise.all(matchedKeys.map(mutateByKey));
	}
	return mutateByKey(_key);
	async function mutateByKey(_k) {
		const [key] = serialize(_k);
		if (!key) return;
		const [get, set] = createCacheHelper(cache2, key);
		const [EVENT_REVALIDATORS, MUTATION, FETCH, PRELOAD] = SWRGlobalState.get(cache2);
		const startRevalidate = () => {
			const revalidators = EVENT_REVALIDATORS[key];
			const revalidate = isFunction(options.revalidate)
				? options.revalidate(get().data, _k)
				: options.revalidate !== false;
			if (revalidate) {
				delete FETCH[key];
				delete PRELOAD[key];
				if (revalidators && revalidators[0]) {
					return revalidators[0](MUTATE_EVENT).then(() => get().data);
				}
			}
			return get().data;
		};
		if (args.length < 3) {
			return startRevalidate();
		}
		let data = _data;
		let error;
		let isError = false;
		const beforeMutationTs = getTimestamp();
		MUTATION[key] = [beforeMutationTs, 0];
		const hasOptimisticData = !isUndefined(optimisticData);
		const state = get();
		const displayedData = state.data;
		const currentData = state._c;
		const committedData = isUndefined(currentData) ? displayedData : currentData;
		if (hasOptimisticData) {
			optimisticData = isFunction(optimisticData)
				? optimisticData(committedData, displayedData)
				: optimisticData;
			set({
				data: optimisticData,
				_c: committedData,
			});
		}
		if (isFunction(data)) {
			try {
				data = data(committedData);
			} catch (err) {
				error = err;
				isError = true;
			}
		}
		if (data && isPromiseLike(data)) {
			data = await data.catch((err) => {
				error = err;
				isError = true;
			});
			if (beforeMutationTs !== MUTATION[key][0]) {
				if (isError) throw error;
				return data;
			} else if (isError && hasOptimisticData && rollbackOnError(error)) {
				populateCache = true;
				set({
					data: committedData,
					_c: UNDEFINED,
				});
			}
		}
		if (populateCache) {
			if (!isError) {
				if (isFunction(populateCache)) {
					const populateCachedData = populateCache(data, committedData);
					set({
						data: populateCachedData,
						error: UNDEFINED,
						_c: UNDEFINED,
					});
				} else {
					set({
						data,
						error: UNDEFINED,
						_c: UNDEFINED,
					});
				}
			}
		}
		MUTATION[key][1] = getTimestamp();
		Promise.resolve(startRevalidate()).then(() => {
			set({
				_c: UNDEFINED,
			});
		});
		if (isError) {
			if (throwOnError) throw error;
			return;
		}
		return data;
	}
});
/** @line 238 */
(async function de(...t) {
	let [e, n, r, s] = t,
		o = U(
			{ populateCache: !0, throwOnError: !0 },
			typeof s == "boolean" ? { revalidate: s } : s || {},
		),
		i = o.populateCache,
		u = o.rollbackOnError,
		c = o.optimisticData,
		j = (S) => (typeof u == "function" ? u(S) : u !== !1),
		q = o.throwOnError;
	if (P(n)) {
		let S = n,
			_ = [],
			R = e.keys();
		for (let h of R) !/^\$(inf|sub)\$/.test(h) && S(e.get(h)._k) && _.push(h);
		return Promise.all(_.map(k));
	}
	return k(n);
	async function k(S) {
		let [_] = tt(S);
		if (!_) return;
		let [R, h] = fe(e, _),
			[I, x, a, B] = b.get(e),
			D = () => {
				let H = I[_];
				return (P(o.revalidate) ? o.revalidate(R().data, S) : o.revalidate !== !1) &&
					(delete a[_], delete B[_], H && H[0])
					? H[0](ie).then(() => R().data)
					: R().data;
			};
		if (t.length < 3) return D();
		let v = r,
			w,
			V = !1,
			st = gt();
		x[_] = [st, 0];
		let C = !f(c),
			ot = R(),
			N = ot.data,
			K = ot._c,
			et = f(K) ? N : K;
		if ((C && ((c = P(c) ? c(et, N) : c), h({ data: c, _c: et })), P(v)))
			try {
				v = v(et);
			} catch (H) {
				((w = H), (V = !0));
			}
		if (v && Pt(v))
			if (
				((v = await v.catch((H) => {
					((w = H), (V = !0));
				})),
				st !== x[_][0])
			) {
				if (V) throw w;
				return v;
			} else V && C && j(w) && ((i = !0), h({ data: et, _c: p }));
		if (i && !V)
			if (P(i)) {
				let H = i(v, et);
				h({ data: H, error: p, _c: p });
			} else h({ data: v, error: p, _c: p });
		if (
			((x[_][1] = gt()),
			Promise.resolve(D()).then(() => {
				h({ _c: p });
			}),
			V)
		) {
			if (q) throw w;
			return;
		}
		return v;
	}
});
/** @line 238 */
(async function K(...e) {
	let [t, r, n, u] = e,
		o = j(
			{ populateCache: !0, throwOnError: !0 },
			"boolean" == typeof u ? { revalidate: u } : u || {},
		),
		a = o.populateCache,
		i = o.rollbackOnError,
		l = o.optimisticData,
		s = o.throwOnError;
	if (R(r)) {
		let e = [];
		for (let n of t.keys()) !/^\$(inf|sub)\$/.test(n) && r(t.get(n)._k) && e.push(n);
		return Promise.all(e.map(c));
	}
	return c(r);
	async function c(r) {
		let u,
			[c] = Y(r);
		if (!c) return;
		let [f, d] = L(t, c),
			[p, y, h, v] = _.get(t),
			g = () => {
				let e = p[c];
				return (R(o.revalidate) ? o.revalidate(f().data, r) : !1 !== o.revalidate) &&
					(delete h[c], delete v[c], e && e[0])
					? e[0](2).then(() => f().data)
					: f().data;
			};
		if (e.length < 3) return g();
		let b = n,
			m = !1,
			w = B();
		y[c] = [w, 0];
		let E = !O(l),
			j = f(),
			k = j.data,
			T = j._c,
			C = O(T) ? k : T;
		if ((E && d({ data: (l = R(l) ? l(C, k) : l), _c: C }), R(b)))
			try {
				b = b(C);
			} catch (e) {
				((u = e), (m = !0));
			}
		if (b && R(b.then)) {
			let e;
			if (
				((b = await b.catch((e) => {
					((u = e), (m = !0));
				})),
				w !== y[c][0])
			) {
				if (m) throw u;
				return b;
			}
			m &&
				E &&
				((e = u), "function" == typeof i ? i(e) : !1 !== i) &&
				((a = !0), d({ data: C, _c: S }));
		}
		if (
			(a && !m && (R(a) ? d({ data: a(b, C), error: S, _c: S }) : d({ data: b, error: S, _c: S })),
			(y[c][1] = B()),
			Promise.resolve(g()).then(() => {
				d({ _c: S });
			}),
			m)
		) {
			if (s) throw u;
			return;
		}
		return b;
	}
});
/** @line 270 */
(async function mutateByKey(_k) {
	const [key] = serialize(_k);
	if (!key) return;
	const [get, set] = createCacheHelper(cache2, key);
	const [EVENT_REVALIDATORS, MUTATION, FETCH, PRELOAD] = SWRGlobalState.get(cache2);
	const startRevalidate = () => {
		const revalidators = EVENT_REVALIDATORS[key];
		const revalidate = isFunction(options.revalidate)
			? options.revalidate(get().data, _k)
			: options.revalidate !== false;
		if (revalidate) {
			delete FETCH[key];
			delete PRELOAD[key];
			if (revalidators && revalidators[0]) {
				return revalidators[0](MUTATE_EVENT).then(() => get().data);
			}
		}
		return get().data;
	};
	if (args.length < 3) {
		return startRevalidate();
	}
	let data = _data;
	let error;
	let isError = false;
	const beforeMutationTs = getTimestamp();
	MUTATION[key] = [beforeMutationTs, 0];
	const hasOptimisticData = !isUndefined(optimisticData);
	const state = get();
	const displayedData = state.data;
	const currentData = state._c;
	const committedData = isUndefined(currentData) ? displayedData : currentData;
	if (hasOptimisticData) {
		optimisticData = isFunction(optimisticData)
			? optimisticData(committedData, displayedData)
			: optimisticData;
		set({
			data: optimisticData,
			_c: committedData,
		});
	}
	if (isFunction(data)) {
		try {
			data = data(committedData);
		} catch (err) {
			error = err;
			isError = true;
		}
	}
	if (data && isPromiseLike(data)) {
		data = await data.catch((err) => {
			error = err;
			isError = true;
		});
		if (beforeMutationTs !== MUTATION[key][0]) {
			if (isError) throw error;
			return data;
		} else if (isError && hasOptimisticData && rollbackOnError(error)) {
			populateCache = true;
			set({
				data: committedData,
				_c: UNDEFINED,
			});
		}
	}
	if (populateCache) {
		if (!isError) {
			if (isFunction(populateCache)) {
				const populateCachedData = populateCache(data, committedData);
				set({
					data: populateCachedData,
					error: UNDEFINED,
					_c: UNDEFINED,
				});
			} else {
				set({
					data,
					error: UNDEFINED,
					_c: UNDEFINED,
				});
			}
		}
	}
	MUTATION[key][1] = getTimestamp();
	Promise.resolve(startRevalidate()).then(() => {
		set({
			_c: UNDEFINED,
		});
	});
	if (isError) {
		if (throwOnError) throw error;
		return;
	}
	return data;
});
/** @line 270 */
(async function k(S) {
	let [_] = tt(S);
	if (!_) return;
	let [R, h] = fe(e, _),
		[I, x, a, B] = b.get(e),
		D = () => {
			let H = I[_];
			return (P(o.revalidate) ? o.revalidate(R().data, S) : o.revalidate !== !1) &&
				(delete a[_], delete B[_], H && H[0])
				? H[0](ie).then(() => R().data)
				: R().data;
		};
	if (t.length < 3) return D();
	let v = r,
		w,
		V = !1,
		st = gt();
	x[_] = [st, 0];
	let C = !f(c),
		ot = R(),
		N = ot.data,
		K = ot._c,
		et = f(K) ? N : K;
	if ((C && ((c = P(c) ? c(et, N) : c), h({ data: c, _c: et })), P(v)))
		try {
			v = v(et);
		} catch (H) {
			((w = H), (V = !0));
		}
	if (v && Pt(v))
		if (
			((v = await v.catch((H) => {
				((w = H), (V = !0));
			})),
			st !== x[_][0])
		) {
			if (V) throw w;
			return v;
		} else V && C && j(w) && ((i = !0), h({ data: et, _c: p }));
	if (i && !V)
		if (P(i)) {
			let H = i(v, et);
			h({ data: H, error: p, _c: p });
		} else h({ data: v, error: p, _c: p });
	if (
		((x[_][1] = gt()),
		Promise.resolve(D()).then(() => {
			h({ _c: p });
		}),
		V)
	) {
		if (q) throw w;
		return;
	}
	return v;
});
/** @line 270 */
(async function c(r) {
	let u,
		[c] = Y(r);
	if (!c) return;
	let [f, d] = L(t, c),
		[p, y, h, v] = _.get(t),
		g = () => {
			let e = p[c];
			return (R(o.revalidate) ? o.revalidate(f().data, r) : !1 !== o.revalidate) &&
				(delete h[c], delete v[c], e && e[0])
				? e[0](2).then(() => f().data)
				: f().data;
		};
	if (e.length < 3) return g();
	let b = n,
		m = !1,
		w = B();
	y[c] = [w, 0];
	let E = !O(l),
		j = f(),
		k = j.data,
		T = j._c,
		C = O(T) ? k : T;
	if ((E && d({ data: (l = R(l) ? l(C, k) : l), _c: C }), R(b)))
		try {
			b = b(C);
		} catch (e) {
			((u = e), (m = !0));
		}
	if (b && R(b.then)) {
		let e;
		if (
			((b = await b.catch((e) => {
				((u = e), (m = !0));
			})),
			w !== y[c][0])
		) {
			if (m) throw u;
			return b;
		}
		m &&
			E &&
			((e = u), "function" == typeof i ? i(e) : !1 !== i) &&
			((a = !0), d({ data: C, _c: S }));
	}
	if (
		(a && !m && (R(a) ? d({ data: a(b, C), error: S, _c: S }) : d({ data: b, error: S, _c: S })),
		(y[c][1] = B()),
		Promise.resolve(g()).then(() => {
			d({ _c: S });
		}),
		m)
	) {
		if (s) throw u;
		return;
	}
	return b;
});
/** @line 276 */
() => {
	const revalidators = EVENT_REVALIDATORS[key];
	const revalidate = isFunction(options.revalidate)
		? options.revalidate(get().data, _k)
		: options.revalidate !== false;
	if (revalidate) {
		delete FETCH[key];
		delete PRELOAD[key];
		if (revalidators && revalidators[0]) {
			return revalidators[0](MUTATE_EVENT).then(() => get().data);
		}
	}
	return get().data;
};
/** @line 276 */
() => {
	let H = I[_];
	return (P(o.revalidate) ? o.revalidate(R().data, S) : o.revalidate !== !1) &&
		(delete a[_], delete B[_], H && H[0])
		? H[0](ie).then(() => R().data)
		: R().data;
};
/** @line 276 */
() => {
	let e = p[c];
	return (R(o.revalidate) ? o.revalidate(f().data, r) : !1 !== o.revalidate) &&
		(delete h[c], delete v[c], e && e[0])
		? e[0](2).then(() => f().data)
		: f().data;
};
/** @line 401 */
(provider, options) => {
	if (!SWRGlobalState.has(provider)) {
		const opts = mergeObjects(defaultConfigOptions, options);
		const EVENT_REVALIDATORS = /* @__PURE__ */ Object.create(null);
		const mutate2 = internalMutate.bind(UNDEFINED, provider);
		let unmount = noop;
		const subscriptions = /* @__PURE__ */ Object.create(null);
		const subscribe = (key, callback) => {
			const subs = subscriptions[key] || [];
			subscriptions[key] = subs;
			subs.push(callback);
			return () => {
				const index = subs.indexOf(callback);
				if (index >= 0) {
					subs[index] = subs[subs.length - 1];
					subs.pop();
				}
			};
		};
		const setter = (key, value, prev) => {
			provider.set(key, value);
			const subs = subscriptions[key];
			if (subs) {
				for (const fn of subs) {
					fn(value, prev);
				}
			}
		};
		const unload2 = (unloadOptions) => {
			const state2 = SWRGlobalState.get(provider);
			const [, MUTATION, FETCH, PRELOAD] = state2;
			const ts = getTimestamp();
			state2[8]++;
			for (const key in FETCH) delete FETCH[key];
			for (const key in PRELOAD) delete PRELOAD[key];
			for (const key in MUTATION) MUTATION[key] = [ts, ts];
			const emptyState = {};
			for (const key of [...provider.keys()]) {
				const prev = provider.get(key);
				provider.delete(key);
				const subs = subscriptions[key];
				if (subs) {
					for (const fn of subs) {
						fn(emptyState, prev);
					}
				}
			}
			const revalidate = !unloadOptions || unloadOptions.revalidate !== false;
			for (const key in EVENT_REVALIDATORS) {
				const revalidators = EVENT_REVALIDATORS[key];
				for (let i = 0; i < revalidators.length; i++) {
					revalidators[i](UNLOAD_EVENT, {
						revalidate: revalidate && !i,
					});
				}
			}
		};
		const initProvider = () => {
			if (!SWRGlobalState.has(provider)) {
				SWRGlobalState.set(provider, [
					EVENT_REVALIDATORS,
					/* @__PURE__ */ Object.create(null),
					/* @__PURE__ */ Object.create(null),
					/* @__PURE__ */ Object.create(null),
					mutate2,
					setter,
					subscribe,
					unload2,
					0,
				]);
				if (!IS_SERVER) {
					const releaseFocus = opts.initFocus(
						setTimeout.bind(
							UNDEFINED,
							revalidateAllKeys.bind(UNDEFINED, EVENT_REVALIDATORS, FOCUS_EVENT),
						),
					);
					const releaseReconnect = opts.initReconnect(
						setTimeout.bind(
							UNDEFINED,
							revalidateAllKeys.bind(UNDEFINED, EVENT_REVALIDATORS, RECONNECT_EVENT),
						),
					);
					unmount = () => {
						releaseFocus && releaseFocus();
						releaseReconnect && releaseReconnect();
						SWRGlobalState.delete(provider);
					};
				}
			}
		};
		initProvider();
		return [provider, mutate2, initProvider, unmount, unload2];
	}
	const state = SWRGlobalState.get(provider);
	return [provider, state[4], UNDEFINED, UNDEFINED, state[7]];
};
/** @line 401 */
(t, e) => {
	if (!b.has(t)) {
		let r = U(nr, e),
			s = Object.create(null),
			o = de.bind(p, t),
			i = $,
			u = Object.create(null),
			c = (S, _) => {
				let R = u[S] || [];
				return (
					(u[S] = R),
					R.push(_),
					() => {
						let h = R.indexOf(_);
						h >= 0 && ((R[h] = R[R.length - 1]), R.pop());
					}
				);
			},
			j = (S, _, R) => {
				t.set(S, _);
				let h = u[S];
				if (h) for (let I of h) I(_, R);
			},
			q = (S) => {
				let _ = b.get(t),
					[, R, h, I] = _,
					x = gt();
				_[8]++;
				for (let D in h) delete h[D];
				for (let D in I) delete I[D];
				for (let D in R) R[D] = [x, x];
				let a = {};
				for (let D of [...t.keys()]) {
					let v = t.get(D);
					t.delete(D);
					let w = u[D];
					if (w) for (let V of w) V(a, v);
				}
				let B = !S || S.revalidate !== !1;
				for (let D in s) {
					let v = s[D];
					for (let w = 0; w < v.length; w++) v[w](ue, { revalidate: B && !w });
				}
			},
			k = () => {
				if (
					!b.has(t) &&
					(b.set(t, [
						s,
						Object.create(null),
						Object.create(null),
						Object.create(null),
						o,
						j,
						c,
						q,
						0,
					]),
					!Y)
				) {
					let S = r.initFocus(setTimeout.bind(p, Qe.bind(p, s, se))),
						_ = r.initReconnect(setTimeout.bind(p, Qe.bind(p, s, oe)));
					i = () => {
						(S && S(), _ && _(), b.delete(t));
					};
				}
			};
		return (k(), [t, o, k, i, q]);
	}
	let n = b.get(t);
	return [t, n[4], p, p, n[7]];
};
/** @line 401 */
(e, t) => {
	if (!_.has(e)) {
		let r = j(A, t),
			n = Object.create(null),
			u = K.bind(S, e),
			o = w,
			a = Object.create(null),
			i = (e, t) => {
				let r = a[e] || [];
				return (
					(a[e] = r),
					r.push(t),
					() => {
						let e = r.indexOf(t);
						e >= 0 && ((r[e] = r[r.length - 1]), r.pop());
					}
				);
			},
			l = (t, r, n) => {
				e.set(t, r);
				let u = a[t];
				if (u) for (let e of u) e(r, n);
			},
			s = (t) => {
				let r = _.get(e),
					[, u, o, i] = r,
					l = B();
				for (let e in (r[8]++, o)) delete o[e];
				for (let e in i) delete i[e];
				for (let e in u) u[e] = [l, l];
				let s = {};
				for (let t of [...e.keys()]) {
					let r = e.get(t);
					e.delete(t);
					let n = a[t];
					if (n) for (let e of n) e(s, r);
				}
				let c = !t || !1 !== t.revalidate;
				for (let e in n) {
					let t = n[e];
					for (let e = 0; e < t.length; e++) t[e](4, { revalidate: c && !e });
				}
			},
			c = () => {
				if (
					!_.has(e) &&
					(_.set(e, [
						n,
						Object.create(null),
						Object.create(null),
						Object.create(null),
						u,
						l,
						i,
						s,
						0,
					]),
					!M)
				) {
					let t = r.initFocus(setTimeout.bind(S, Q.bind(S, n, 0))),
						u = r.initReconnect(setTimeout.bind(S, Q.bind(S, n, 1)));
					o = () => {
						(t && t(), u && u(), _.delete(e));
					};
				}
			};
		return (c(), [e, u, c, o, s]);
	}
	let r = _.get(e);
	return [e, r[4], S, S, r[7]];
};
/** @line 415 */
(key, callback) => {
	const subs = subscriptions[key] || [];
	subscriptions[key] = subs;
	subs.push(callback);
	return () => {
		const index = subs.indexOf(callback);
		if (index >= 0) {
			subs[index] = subs[subs.length - 1];
			subs.pop();
		}
	};
};
/** @line 415 */
(S, _) => {
	let R = u[S] || [];
	return (
		(u[S] = R),
		R.push(_),
		() => {
			let h = R.indexOf(_);
			h >= 0 && ((R[h] = R[R.length - 1]), R.pop());
		}
	);
};
/** @line 428 */
(key, value, prev) => {
	provider.set(key, value);
	const subs = subscriptions[key];
	if (subs) {
		for (const fn of subs) {
			fn(value, prev);
		}
	}
};
/** @line 428 */
(S, _, R) => {
	t.set(S, _);
	let h = u[S];
	if (h) for (let I of h) I(_, R);
};
/** @line 437 */
(unloadOptions) => {
	const state2 = SWRGlobalState.get(provider);
	const [, MUTATION, FETCH, PRELOAD] = state2;
	const ts = getTimestamp();
	state2[8]++;
	for (const key in FETCH) delete FETCH[key];
	for (const key in PRELOAD) delete PRELOAD[key];
	for (const key in MUTATION) MUTATION[key] = [ts, ts];
	const emptyState = {};
	for (const key of [...provider.keys()]) {
		const prev = provider.get(key);
		provider.delete(key);
		const subs = subscriptions[key];
		if (subs) {
			for (const fn of subs) {
				fn(emptyState, prev);
			}
		}
	}
	const revalidate = !unloadOptions || unloadOptions.revalidate !== false;
	for (const key in EVENT_REVALIDATORS) {
		const revalidators = EVENT_REVALIDATORS[key];
		for (let i = 0; i < revalidators.length; i++) {
			revalidators[i](UNLOAD_EVENT, {
				revalidate: revalidate && !i,
			});
		}
	}
};
/** @line 437 */
(S) => {
	let _ = b.get(t),
		[, R, h, I] = _,
		x = gt();
	_[8]++;
	for (let D in h) delete h[D];
	for (let D in I) delete I[D];
	for (let D in R) R[D] = [x, x];
	let a = {};
	for (let D of [...t.keys()]) {
		let v = t.get(D);
		t.delete(D);
		let w = u[D];
		if (w) for (let V of w) V(a, v);
	}
	let B = !S || S.revalidate !== !1;
	for (let D in s) {
		let v = s[D];
		for (let w = 0; w < v.length; w++) v[w](ue, { revalidate: B && !w });
	}
};
/** @line 437 */
(t) => {
	let r = _.get(e),
		[, u, o, i] = r,
		l = B();
	for (let e in (r[8]++, o)) delete o[e];
	for (let e in i) delete i[e];
	for (let e in u) u[e] = [l, l];
	let s = {};
	for (let t of [...e.keys()]) {
		let r = e.get(t);
		e.delete(t);
		let n = a[t];
		if (n) for (let e of n) e(s, r);
	}
	let c = !t || !1 !== t.revalidate;
	for (let e in n) {
		let t = n[e];
		for (let e = 0; e < t.length; e++) t[e](4, { revalidate: c && !e });
	}
};
/** @line 489 */
() => {
	if (!SWRGlobalState.has(provider)) {
		SWRGlobalState.set(provider, [
			EVENT_REVALIDATORS,
			/* @__PURE__ */ Object.create(null),
			/* @__PURE__ */ Object.create(null),
			/* @__PURE__ */ Object.create(null),
			mutate2,
			setter,
			subscribe,
			unload2,
			0,
		]);
		if (!IS_SERVER) {
			const releaseFocus = opts.initFocus(
				setTimeout.bind(
					UNDEFINED,
					revalidateAllKeys.bind(UNDEFINED, EVENT_REVALIDATORS, FOCUS_EVENT),
				),
			);
			const releaseReconnect = opts.initReconnect(
				setTimeout.bind(
					UNDEFINED,
					revalidateAllKeys.bind(UNDEFINED, EVENT_REVALIDATORS, RECONNECT_EVENT),
				),
			);
			unmount = () => {
				releaseFocus && releaseFocus();
				releaseReconnect && releaseReconnect();
				SWRGlobalState.delete(provider);
			};
		}
	}
};
/** @line 489 */
() => {
	if (
		!b.has(t) &&
		(b.set(t, [s, Object.create(null), Object.create(null), Object.create(null), o, j, c, q, 0]),
		!Y)
	) {
		let S = r.initFocus(setTimeout.bind(p, Qe.bind(p, s, se))),
			_ = r.initReconnect(setTimeout.bind(p, Qe.bind(p, s, oe)));
		i = () => {
			(S && S(), _ && _(), b.delete(t));
		};
	}
};
/** @line 489 */
() => {
	if (
		!_.has(e) &&
		(_.set(e, [n, Object.create(null), Object.create(null), Object.create(null), u, l, i, s, 0]),
		!M)
	) {
		let t = r.initFocus(setTimeout.bind(S, Q.bind(S, n, 0))),
			u = r.initReconnect(setTimeout.bind(S, Q.bind(S, n, 1)));
		o = () => {
			(t && t(), u && u(), _.delete(e));
		};
	}
};
/** @line 550 */
(_, __, config, revalidate, opts) => {
	const maxRetryCount = config.errorRetryCount;
	const currentRetryCount = opts.retryCount;
	const timeout =
		~~((Math.random() + 0.5) * (1 << (currentRetryCount < 8 ? currentRetryCount : 8))) *
		config.errorRetryInterval;
	if (!isUndefined(maxRetryCount) && currentRetryCount > maxRetryCount) {
		return;
	}
	setTimeout(revalidate, timeout, opts);
};
/** @line 550 */
(t, e, n, r, s) => {
	let o = n.errorRetryCount,
		i = s.retryCount,
		u = ~~((Math.random() + 0.5) * (1 << (i < 8 ? i : 8))) * n.errorRetryInterval;
	(!f(o) && i > o) || setTimeout(r, u, s);
};
/** @line 550 */
(e, t, r, n, u) => {
	let o = r.errorRetryCount,
		a = u.retryCount,
		i = ~~((Math.random() + 0.5) * (1 << (a < 8 ? a : 8))) * r.errorRetryInterval;
	(O(o) || !(a > o)) && setTimeout(n, i, u);
};
/** @line 591 */
(a, b) => {
	const v = mergeObjects(a, b);
	if (b) {
		const { use: u1, fallback: f1, cacheData: c1 } = a;
		const { use: u2, fallback: f2, cacheData: c2 } = b;
		if (u1 && u2) {
			v.use = u1.concat(u2);
		}
		if (f1 && f2) {
			v.fallback = mergeObjects(f1, f2);
		}
		if (c1 && c2) {
			v.cacheData = mergeObjects(c1, c2);
		}
	}
	return v;
};
/** @line 591 */
(t, e) => {
	let n = U(t, e);
	if (e) {
		let { use: r, fallback: s, cacheData: o } = t,
			{ use: i, fallback: u, cacheData: c } = e;
		(r && i && (n.use = r.concat(i)),
			s && u && (n.fallback = U(s, u)),
			o && c && (n.cacheData = U(o, c)));
	}
	return n;
};
/** @line 613 */
(props) => {
	const { value } = props;
	const parentConfig = (0, import_react.useContext)(SWRConfigContext);
	const isFunctionalConfig = isFunction(value);
	const config = (0, import_react.useMemo)(
		() => (isFunctionalConfig ? value(parentConfig) : value),
		[isFunctionalConfig, parentConfig, value],
	);
	const extendedConfig = (0, import_react.useMemo)(
		() => (isFunctionalConfig ? config : mergeConfigs(parentConfig, config)),
		[isFunctionalConfig, parentConfig, config],
	);
	const provider = config && config.provider;
	const cacheContextRef = (0, import_react.useRef)(UNDEFINED);
	if (provider && !cacheContextRef.current) {
		cacheContextRef.current = initCache(provider(extendedConfig.cache || cache), config);
	}
	const cacheContext = cacheContextRef.current;
	if (cacheContext) {
		extendedConfig.cache = cacheContext[0];
		extendedConfig.mutate = cacheContext[1];
		extendedConfig.unload = cacheContext[4];
	}
	useIsomorphicLayoutEffect(() => {
		if (cacheContext) {
			cacheContext[2] && cacheContext[2]();
			return cacheContext[3];
		}
	}, []);
	return (0, import_react.createElement)(
		SWRConfigContext.Provider,
		mergeObjects(props, {
			value: extendedConfig,
		}),
	);
};
/** @line 613 */
(t) => {
	let { value: e } = t,
		n = (0, A.useContext)(bt),
		r = P(e),
		s = (0, A.useMemo)(() => (r ? e(n) : e), [r, n, e]),
		o = (0, A.useMemo)(() => (r ? s : me(n, s)), [r, n, s]),
		i = s && s.provider,
		u = (0, A.useRef)(p);
	i && !u.current && (u.current = tn(i(o.cache || Tt), s));
	let c = u.current;
	return (
		c && ((o.cache = c[0]), (o.mutate = c[1]), (o.unload = c[4])),
		rt(() => {
			if (c) return (c[2] && c[2](), c[3]);
		}, []),
		(0, A.createElement)(bt.Provider, U(t, { value: o }))
	);
};
/**
 * @package swr
 * @version 2.5.1
 * @source https://unpkg.com/swr@2.5.1/dist/use-swr-emll9s78.mjs
 * @license MIT
 */
/** @line 11 */
(thenable) => {
	switch (thenable.status) {
		case "pending":
			throw thenable;
		case "fulfilled":
			return thenable.value;
		case "rejected":
			throw thenable.reason;
		default:
			thenable.status = "pending";
			thenable.then(
				(v) => {
					thenable.status = "fulfilled";
					thenable.value = v;
				},
				(e) => {
					thenable.status = "rejected";
					thenable.reason = e;
				},
			);
			throw thenable;
	}
};
/** @line 11 */
(t) => {
	switch (t.status) {
		case "pending":
			throw t;
		case "fulfilled":
			return t.value;
		case "rejected":
			throw t.reason;
		default:
			throw (
				(t.status = "pending"),
				t.then(
					(e) => {
						((t.status = "fulfilled"), (t.value = e));
					},
					(e) => {
						((t.status = "rejected"), (t.reason = e));
					},
				),
				t
			);
	}
};
/** @line 34 */
(consumedCacheData, cacheData, key) => {
	var _consumedCacheData_get;
	return cacheData
		? ((_consumedCacheData_get = consumedCacheData.get(cacheData)) == null
				? void 0
				: _consumedCacheData_get.has(key)) === true
		: false;
};
/** @line 34 */
(t, e, n) => {
	var r;
	return e ? ((r = t.get(e)) == null ? void 0 : r.has(n)) === !0 : !1;
};
/** @line 34 */
(e, t, r) => {
	var n;
	return !!t && (null == (n = e.get(t)) ? void 0 : n.has(r)) === !0;
};
/** @line 38 */
(consumedCacheData, cacheData, key) => {
	if (!cacheData) return;
	let consumedKeys = consumedCacheData.get(cacheData);
	if (!consumedKeys) {
		consumedKeys = /* @__PURE__ */ new Set();
		consumedCacheData.set(cacheData, consumedKeys);
	}
	consumedKeys.add(key);
};
/** @line 38 */
(t, e, n) => {
	if (!e) return;
	let r = t.get(e);
	(r || ((r = new Set()), t.set(e, r)), r.add(n));
};
/** @line 47 */
({ value, getCacheData, canCommit, setCache }) => {
	const commit = (state) => {
		if (canCommit() && isUndefined(getCacheData())) {
			setCache(state);
		}
	};
	Promise.resolve(value).then(
		(data) => {
			commit({
				data,
				error: UNDEFINED,
			});
		},
		(error) => {
			commit({
				error,
			});
		},
	);
};
/** @line 47 */
({ value: t, getCacheData: e, canCommit: n, setCache: r }) => {
	let s = (o) => {
		n() && f(e()) && r(o);
	};
	Promise.resolve(t).then(
		(o) => {
			s({ data: o, error: p });
		},
		(o) => {
			s({ error: o });
		},
	);
};
/** @line 99 */
((_key, fetcher, config) => {
    const { cache: cache2, compare: compare2, suspense, fallbackData, revalidateOnMount, revalidateIfStale, refreshInterval, refreshWhenHidden, refreshWhenOffline, keepPreviousData, strictServerPrefetchWarning } = config;
    const [EVENT_REVALIDATORS, MUTATION, FETCH, PRELOAD] = SWRGlobalState.get(cache2);
    const [key, fnArg] = serialize(_key);
    const initialMountedRef = (0, import_react3.useRef)(false);
    const unmountedRef = (0, import_react3.useRef)(false);
    const keyRef = (0, import_react3.useRef)(key);
    const fetcherRef = (0, import_react3.useRef)(fetcher);
    const configRef = (0, import_react3.useRef)(config);
    const getConfig = () => configRef.current;
    const isActive = () => getConfig().isVisible() && getConfig().isOnline();
    const [getCache, setCache, subscribeCache, getInitialCache] = createCacheHelper(cache2, key);
    const stateDependencies = (0, import_react3.useRef)({}).current;
    const fallback = isUndefined(fallbackData) ? isUndefined(config.fallback) ? UNDEFINED : config.fallback[key] : fallbackData;
    const serverCacheData = config.cacheData;
    const configCacheData = !key ? UNDEFINED : serverCacheData == null ? void 0 : serverCacheData[key];
    const req = key ? PRELOAD[key] : UNDEFINED;
    const hasCacheData = isUndefined(req) && !isUndefined(configCacheData);
    const preloadedData = hasCacheData ? configCacheData : req;
    const isEqual = (prev, current) => {
      for (const _ in stateDependencies) {
        const t = _;
        if (t === "data") {
          if (!compare2(prev[t], current[t])) {
            if (!isUndefined(prev[t])) {
              return false;
            }
            if (!compare2(returnedData, current[t])) {
              return false;
            }
          }
        } else {
          if (current[t] !== prev[t]) {
            return false;
          }
        }
      }
      return true;
    };
    const isInitialMount = !initialMountedRef.current;
    const getSnapshot = (0, import_react3.useMemo)(() => {
      const cachedData2 = getCache();
      const initialData = getInitialCache();
      const getSelectedCache = (state) => {
        const snapshot = mergeObjects(state);
        delete snapshot._k;
        const shouldStartRequest = (() => {
          if (!key) return false;
          if (!fetcher) return false;
          if (getConfig().isPaused()) return false;
          if (isInitialMount && !isUndefined(revalidateOnMount)) return revalidateOnMount;
          const data2 = !isUndefined(fallback) ? fallback : snapshot.data;
          if (suspense && hasCacheData && isUndefined(data2)) return false;
          if (suspense) return isUndefined(data2) || revalidateIfStale;
          return isUndefined(data2) || revalidateIfStale;
        })();
        if (!shouldStartRequest) {
          return snapshot;
        }
        return {
          isValidating: true,
          isLoading: true,
          ...snapshot
        };
      };
      const clientSnapshot = getSelectedCache(cachedData2);
      const serverSnapshot = cachedData2 === initialData ? clientSnapshot : getSelectedCache(initialData);
      let memorizedSnapshot = clientSnapshot;
      return [
        () => {
          const newSnapshot = getSelectedCache(getCache());
          const compareResult = isEqual(newSnapshot, memorizedSnapshot);
          if (compareResult) {
            memorizedSnapshot.data = newSnapshot.data;
            memorizedSnapshot.isLoading = newSnapshot.isLoading;
            memorizedSnapshot.isValidating = newSnapshot.isValidating;
            memorizedSnapshot.error = newSnapshot.error;
            return memorizedSnapshot;
          } else {
            memorizedSnapshot = newSnapshot;
            return newSnapshot;
          }
        },
        () => serverSnapshot
      ];
    }, [
      cache2,
      key
    ]);
    const cached = (0, import_shim.useSyncExternalStore)((0, import_react3.useCallback)(
      (callback) => subscribeCache(key, (current, prev) => {
        if (!isEqual(prev, current)) callback();
      }),
      // eslint-disable-next-line react-hooks/exhaustive-deps
      [
        cache2,
        key
      ]
    ), getSnapshot[0], getSnapshot[1]);
    const hasRevalidator = EVENT_REVALIDATORS[key] && EVENT_REVALIDATORS[key].length > 0;
    const cachedData = cached.data;
    let data = isUndefined(cachedData) ? fallback && isPromiseLike(fallback) ? use2(fallback) : fallback : cachedData;
    const error = cached.error;
    const laggyDataRef = (0, import_react3.useRef)(data);
    const consumedCacheDataRef = (0, import_react3.useRef)(UNDEFINED);
    let consumedCacheData = consumedCacheDataRef.current;
    if (!consumedCacheData) {
      consumedCacheData = /* @__PURE__ */ new WeakMap();
      consumedCacheDataRef.current = consumedCacheData;
    }
    const preloadCacheRef = (0, import_react3.useRef)(null);
    let returnedData = keepPreviousData ? isUndefined(cachedData) ? isUndefined(laggyDataRef.current) ? data : laggyDataRef.current : cachedData : data;
    const hasKeyButNoData = key && isUndefined(data);
    const hydrationRef = (0, import_react3.useRef)(null);
    !IS_SERVER && // getServerSnapshot is only called during hydration
    // eslint-disable-next-line react-hooks/rules-of-hooks
    (0, import_shim.useSyncExternalStore)(sub, () => {
      hydrationRef.current = false;
      return hydrationRef;
    }, () => {
      hydrationRef.current = true;
      return hydrationRef;
    });
    const isHydration = hydrationRef.current;
    if (strictServerPrefetchWarning && isHydration && !suspense && hasKeyButNoData) {
      console.warn(`Missing pre-initiated data for serialized key "${key}" during server-side rendering. Data fetching should be initiated on the server and provided to SWR via fallback data. You can set "strictServerPrefetchWarning: false" to disable this warning.`);
    }
    const shouldDoInitialRevalidation = (() => {
      if (!key || !fetcher) return false;
      if (getConfig().isPaused()) return false;
      if (hasRevalidator && !isUndefined(error)) return false;
      if (isInitialMount && !isUndefined(revalidateOnMount)) return revalidateOnMount;
      if (suspense && hasCacheData && hasKeyButNoData) return false;
      if (suspense) return isUndefined(data) ? false : revalidateIfStale;
      return isUndefined(data) || revalidateIfStale;
    })();
    const defaultValidatingState = isInitialMount && shouldDoInitialRevalidation;
    const isValidating = isUndefined(cached.isValidating) ? defaultValidatingState : cached.isValidating;
    const isLoading = isUndefined(cached.isLoading) ? defaultValidatingState : cached.isLoading;
    const revalidate = (0, import_react3.useCallback)(
      async (revalidateOpts) => {
        const currentFetcher = fetcherRef.current;
        if (!key || !currentFetcher || unmountedRef.current || getConfig().isPaused()) {
          return false;
        }
        let newData;
        let startAt;
        let loading = true;
        const opts = revalidateOpts || {};
        const shouldStartNewRequest = !FETCH[key] || !opts.dedupe;
        const shouldUseRSCPreload = hasCacheData && !isCacheDataConsumed(consumedCacheData, serverCacheData, key) && !isUndefined(preloadedData) && isUndefined(getCache().data);
        const callbackSafeguard = () => {
          if (IS_REACT_LEGACY) {
            return !unmountedRef.current && key === keyRef.current && initialMountedRef.current;
          }
          return key === keyRef.current;
        };
        const finalState = {
          isValidating: false,
          isLoading: false
        };
        const finishRequestAndUpdateState = () => {
          setCache(finalState);
        };
        const cleanupState = () => {
          const requestInfo = FETCH[key];
          if (requestInfo && requestInfo[1] === startAt) {
            delete FETCH[key];
          }
        };
        const initialState = {
          isValidating: true
        };
        if (isUndefined(getCache().data)) {
          initialState.isLoading = true;
        }
        try {
          if (shouldStartNewRequest) {
            setCache(initialState);
            if (config.loadingTimeout && isUndefined(getCache().data)) {
              setTimeout(() => {
                if (loading && callbackSafeguard()) {
                  getConfig().onLoadingSlow(key, config);
                }
              }, config.loadingTimeout);
            }
            if (shouldUseRSCPreload) {
              markCacheDataConsumed(consumedCacheData, serverCacheData, key);
            }
            FETCH[key] = [
              shouldUseRSCPreload ? preloadedData : currentFetcher(fnArg),
              getTimestamp()
            ];
            if (shouldUseRSCPreload && PRELOAD[key]) {
              delete PRELOAD[key];
            }
          }
          ;
          [newData, startAt] = FETCH[key];
          newData = await newData;
          if (shouldStartNewRequest) {
            setTimeout(cleanupState, config.dedupingInterval);
          }
          if (!FETCH[key] || FETCH[key][1] !== startAt) {
            if (shouldStartNewRequest) {
              if (callbackSafeguard()) {
                getConfig().onDiscarded(key);
              }
            }
            return false;
          }
          finalState.error = UNDEFINED;
          const mutationInfo = MUTATION[key];
          if (!isUndefined(mutationInfo) && // case 1
          (startAt <= mutationInfo[0] || // case 2
          startAt <= mutationInfo[1] || // case 3
          mutationInfo[1] === 0)) {
            finishRequestAndUpdateState();
            if (shouldStartNewRequest) {
              if (callbackSafeguard()) {
                getConfig().onDiscarded(key);
              }
            }
            return false;
          }
          const cacheData = getCache().data;
          finalState.data = compare2(cacheData, newData) ? cacheData : newData;
          if (shouldStartNewRequest) {
            if (callbackSafeguard()) {
              getConfig().onSuccess(newData, key, config);
            }
          }
        } catch (err) {
          cleanupState();
          const currentConfig = getConfig();
          const { shouldRetryOnError } = currentConfig;
          if (!currentConfig.isPaused()) {
            finalState.error = err;
            if (shouldStartNewRequest && callbackSafeguard()) {
              currentConfig.onError(err, key, currentConfig);
              if (shouldRetryOnError === true || isFunction(shouldRetryOnError) && shouldRetryOnError(err)) {
                if (!getConfig().revalidateOnFocus || !getConfig().revalidateOnReconnect || isActive()) {
                  currentConfig.onErrorRetry(err, key, currentConfig, (_opts) => {
                    const revalidators = EVENT_REVALIDATORS[key];
                    if (revalidators && revalidators[0]) {
                      revalidators[0](ERROR_REVALIDATE_EVENT, _opts);
                    }
                  }, {
                    retryCount: (opts.retryCount || 0) + 1,
                    dedupe: true
                  });
                }
              }
            }
          }
        }
        loading = false;
        finishRequestAndUpdateState();
        return true;
      },
      // `setState` is immutable, and `eventsCallback`, `fnArg`, and
      // `keyValidating` are depending on `key`, so we can exclude them from
      // the deps array.
      //
      // FIXME:
      // `fn` and `config` might be changed during the lifecycle,
      // but they might be changed every render like this.
      // `useSWR('key', () => fetch('/api/'), { suspense: true })`
      // So we omit the values from the deps array
      // even though it might cause unexpected behaviors.
      // eslint-disable-next-line react-hooks/exhaustive-deps
      [
        key,
        cache2
      ]
    );
    const boundMutate = (0, import_react3.useCallback)(
      // Use callback to make sure `keyRef.current` returns latest result every time
      (...args) => {
        return internalMutate(cache2, keyRef.current, ...args);
      },
      // eslint-disable-next-line react-hooks/exhaustive-deps
      []
    );
    useIsomorphicLayoutEffect(() => {
      const preloaded = preloadCacheRef.current;
      if (!preloaded) return;
      preloadCacheRef.current = null;
      markCacheDataConsumed(consumedCacheData, preloaded.cacheData, preloaded.key);
      if (isUndefined(getCache().data)) {
        setCache({
          data: preloaded.data,
          error: UNDEFINED,
          _k: preloaded._k
        });
      }
      if (PRELOAD[preloaded.key]) {
        delete PRELOAD[preloaded.key];
      }
    });
    useIsomorphicLayoutEffect(() => {
      fetcherRef.current = fetcher;
      configRef.current = config;
      if (!isUndefined(cachedData)) {
        laggyDataRef.current = cachedData;
      }
    });
    useIsomorphicLayoutEffect(() => {
      if (fetcher || !hasCacheData || isUndefined(preloadedData) || isCacheDataConsumed(consumedCacheData, serverCacheData, key) || !isUndefined(getCache().data)) {
        return;
      }
      markCacheDataConsumed(consumedCacheData, serverCacheData, key);
      const mutation = MUTATION[key];
      commitCacheData({
        value: preloadedData,
        getCacheData: () => getCache().data,
        canCommit: () => !unmountedRef.current && key === keyRef.current && MUTATION[key] === mutation,
        setCache: (state) => setCache({
          ...state,
          _k: fnArg
        })
      });
    });
    useIsomorphicLayoutEffect(() => {
      if (!key) return;
      const softRevalidate = revalidate.bind(UNDEFINED, WITH_DEDUPE);
      let nextFocusRevalidatedAt = 0;
      if (getConfig().revalidateOnFocus) {
        const initNow = Date.now();
        nextFocusRevalidatedAt = initNow + getConfig().focusThrottleInterval;
      }
      const onRevalidate = (type, opts = {}) => {
        if (type == FOCUS_EVENT) {
          const now = Date.now();
          if (getConfig().revalidateOnFocus && now > nextFocusRevalidatedAt && isActive()) {
            nextFocusRevalidatedAt = now + getConfig().focusThrottleInterval;
            softRevalidate();
          }
        } else if (type == RECONNECT_EVENT) {
          if (getConfig().revalidateOnReconnect && isActive()) {
            softRevalidate();
          }
        } else if (type == MUTATE_EVENT) {
          return revalidate();
        } else if (type == ERROR_REVALIDATE_EVENT) {
          return revalidate(opts);
        } else if (type == UNLOAD_EVENT) {
          laggyDataRef.current = UNDEFINED;
          if (opts.revalidate) {
            return revalidate();
          }
        }
        return;
      };
      const unsubEvents = subscribeCallback(key, EVENT_REVALIDATORS, onRevalidate);
      unmountedRef.current = false;
      keyRef.current = key;
      initialMountedRef.current = true;
      setCache({
        _k: fnArg
      });
      if (shouldDoInitialRevalidation) {
        if (!FETCH[key]) {
          if (isUndefined(data) || IS_SERVER) {
            softRevalidate();
          } else {
            rAF(softRevalidate);
          }
        }
      }
      return () => {
        unmountedRef.current = true;
        unsubEvents();
      };
    }, [
      key
    ]);
    useIsomorphicLayoutEffect(() => {
      let timer;
      function next() {
        const interval = isFunction(refreshInterval) ? refreshInterval(getCache().data) : refreshInterval;
        if (interval && timer !== -1) {
          timer = setTimeout(execute, interval);
        }
      }
      function execute() {
        if (!getCache().error && (refreshWhenHidden || getConfig().isVisible()) && (refreshWhenOffline || getConfig().isOnline())) {
          revalidate(WITH_DEDUPE).then(next);
        } else {
          next();
        }
      }
      next();
      return () => {
        if (timer) {
          clearTimeout(timer);
          timer = -1;
        }
      };
    }, [
      refreshInterval,
      refreshWhenHidden,
      refreshWhenOffline,
      key
    ]);
    (0, import_react3.useDebugValue)(returnedData);
    if (suspense) {
      if (!IS_REACT_LEGACY && IS_SERVER && hasKeyButNoData && isUndefined(preloadedData)) {
        throw new Error("Fallback data is required when using Suspense in SSR.");
      }
      if (hasKeyButNoData) {
        fetcherRef.current = fetcher;
        configRef.current = config;
        unmountedRef.current = false;
      }
      const shouldConsumePreload = !isUndefined(preloadedData) && hasKeyButNoData;
      let preloadData = UNDEFINED;
      if (shouldConsumePreload && hasCacheData) {
        preloadData = preloadedData && isPromiseLike(preloadedData) ? use2(preloadedData) : preloadedData;
        data = preloadData;
        returnedData = preloadData;
        if (!IS_SERVER) {
          preloadCacheRef.current = {
            data: preloadData,
            _k: fnArg,
            key,
            cacheData: serverCacheData
          };
        }
      } else {
        const mutateReq = shouldConsumePreload ? boundMutate(preloadedData) : resolvedUndef;
        use2(mutateReq);
      }
      if (!isUndefined(error) && hasKeyButNoData) {
        throw error;
      }
      const revalidation = hasKeyButNoData && isUndefined(preloadData) ? revalidate(WITH_DEDUPE) : resolvedUndef;
      if (!isUndefined(returnedData) && hasKeyButNoData) {
        revalidation.status = "fulfilled";
        revalidation.value = true;
      }
      use2(revalidation);
    }
    const swrResponse = {
      mutate: boundMutate,
      get data() {
        stateDependencies.data = true;
        return returnedData;
      },
      get error() {
        stateDependencies.error = true;
        return error;
      },
      get isValidating() {
        stateDependencies.isValidating = true;
        return isValidating;
      },
      get isLoading() {
        stateDependencies.isLoading = true;
        return isLoading;
      }
    };
    return swrResponse;
  });
/** @line 99 */
(t, e, n) => {
	let {
			cache: r,
			compare: s,
			suspense: o,
			fallbackData: i,
			revalidateOnMount: u,
			revalidateIfStale: c,
			refreshInterval: j,
			refreshWhenHidden: q,
			refreshWhenOffline: k,
			keepPreviousData: S,
			strictServerPrefetchWarning: _,
		} = n,
		[R, h, I, x] = b.get(r),
		[a, B] = tt(t),
		D = (0, T.useRef)(!1),
		v = (0, T.useRef)(!1),
		w = (0, T.useRef)(a),
		V = (0, T.useRef)(e),
		st = (0, T.useRef)(n),
		C = () => st.current,
		ot = () => C().isVisible() && C().isOnline(),
		[N, K, et, H] = fe(r, a),
		it = (0, T.useRef)({}).current,
		at = f(i) ? (f(n.fallback) ? p : n.fallback[a]) : i,
		nt = n.cacheData,
		Ce = a ? nt?.[a] : p,
		ge = a ? x[a] : p,
		ut = f(ge) && !f(Ce),
		W = ut ? Ce : ge,
		Te = (d, E) => {
			for (let g in it) {
				let y = g;
				if (y === "data") {
					if (!s(d[y], E[y]) && (!f(d[y]) || !s(vt, E[y]))) return !1;
				} else if (E[y] !== d[y]) return !1;
			}
			return !0;
		},
		Mt = !D.current,
		Se = (0, T.useMemo)(() => {
			let d = N(),
				E = H(),
				g = (O) => {
					let z = U(O);
					return (
						delete z._k,
						(() => {
							if (!a || !e || C().isPaused()) return !1;
							if (Mt && !f(u)) return u;
							let Z = f(at) ? z.data : at;
							return o && ut && f(Z) ? !1 : o ? f(Z) || c : f(Z) || c;
						})()
							? { isValidating: !0, isLoading: !0, ...z }
							: z
					);
				},
				y = g(d),
				F = d === E ? y : g(E),
				L = y;
			return [
				() => {
					let O = g(N());
					return Te(O, L)
						? ((L.data = O.data),
							(L.isLoading = O.isLoading),
							(L.isValidating = O.isValidating),
							(L.error = O.error),
							L)
						: ((L = O), O);
				},
				() => F,
			];
		}, [r, a]),
		ct = (0, ye.useSyncExternalStore)(
			(0, T.useCallback)(
				(d) =>
					et(a, (E, g) => {
						Te(g, E) || d();
					}),
				[r, a],
			),
			Se[0],
			Se[1],
		),
		ln = R[a] && R[a].length > 0,
		ft = ct.data,
		J = f(ft) ? (at && Pt(at) ? xt(at) : at) : ft,
		St = ct.error,
		wt = (0, T.useRef)(J),
		we = (0, T.useRef)(p),
		X = we.current;
	X || ((X = new WeakMap()), (we.current = X));
	let Ut = (0, T.useRef)(null),
		vt = S ? (f(ft) ? (f(wt.current) ? J : wt.current) : ft) : J,
		Q = a && f(J),
		yt = (0, T.useRef)(null);
	!Y &&
		(0, ye.useSyncExternalStore)(
			Er,
			() => ((yt.current = !1), yt),
			() => ((yt.current = !0), yt),
		);
	let dn = yt.current;
	_ &&
		dn &&
		!o &&
		Q &&
		console.warn(
			`Missing pre-initiated data for serialized key "${a}" during server-side rendering. Data fetching should be initiated on the server and provided to SWR via fallback data. You can set "strictServerPrefetchWarning: false" to disable this warning.`,
		);
	let Oe =
			!a || !e || C().isPaused() || (ln && !f(St))
				? !1
				: Mt && !f(u)
					? u
					: o && ut && Q
						? !1
						: o
							? f(J)
								? !1
								: c
							: f(J) || c,
		De = Mt && Oe,
		pn = f(ct.isValidating) ? De : ct.isValidating,
		En = f(ct.isLoading) ? De : ct.isLoading,
		lt = (0, T.useCallback)(
			async (d) => {
				let E = V.current;
				if (!a || !E || v.current || C().isPaused()) return !1;
				let g,
					y,
					F = !0,
					L = d || {},
					O = !I[a] || !L.dedupe,
					z = ut && !un(X, nt, a) && !f(W) && f(N().data),
					dt = () => (le ? !v.current && a === w.current && D.current : a === w.current),
					Z = { isValidating: !1, isLoading: !1 },
					Ie = () => {
						K(Z);
					},
					Ne = () => {
						let M = I[a];
						M && M[1] === y && delete I[a];
					},
					Le = { isValidating: !0 };
				f(N().data) && (Le.isLoading = !0);
				try {
					if (
						(O &&
							(K(Le),
							n.loadingTimeout &&
								f(N().data) &&
								setTimeout(() => {
									F && dt() && C().onLoadingSlow(a, n);
								}, n.loadingTimeout),
							z && ve(X, nt, a),
							(I[a] = [z ? W : E(B), gt()]),
							z && x[a] && delete x[a]),
						([g, y] = I[a]),
						(g = await g),
						O && setTimeout(Ne, n.dedupingInterval),
						!I[a] || I[a][1] !== y)
					)
						return (O && dt() && C().onDiscarded(a), !1);
					Z.error = p;
					let M = h[a];
					if (!f(M) && (y <= M[0] || y <= M[1] || M[1] === 0))
						return (Ie(), O && dt() && C().onDiscarded(a), !1);
					let G = N().data;
					((Z.data = s(G, g) ? G : g), O && dt() && C().onSuccess(g, a, n));
				} catch (M) {
					Ne();
					let G = C(),
						{ shouldRetryOnError: kt } = G;
					G.isPaused() ||
						((Z.error = M),
						O &&
							dt() &&
							(G.onError(M, a, G),
							(kt === !0 || (P(kt) && kt(M))) &&
								(!C().revalidateOnFocus || !C().revalidateOnReconnect || ot()) &&
								G.onErrorRetry(
									M,
									a,
									G,
									(mn) => {
										let Ht = R[a];
										Ht && Ht[0] && Ht[0](ae, mn);
									},
									{ retryCount: (L.retryCount || 0) + 1, dedupe: !0 },
								)));
				}
				return ((F = !1), Ie(), !0);
			},
			[a, r],
		),
		Ae = (0, T.useCallback)((...d) => de(r, w.current, ...d), []);
	if (
		(rt(() => {
			let d = Ut.current;
			d &&
				((Ut.current = null),
				ve(X, d.cacheData, d.key),
				f(N().data) && K({ data: d.data, error: p, _k: d._k }),
				x[d.key] && delete x[d.key]);
		}),
		rt(() => {
			((V.current = e), (st.current = n), f(ft) || (wt.current = ft));
		}),
		rt(() => {
			if (e || !ut || f(W) || un(X, nt, a) || !f(N().data)) return;
			ve(X, nt, a);
			let d = h[a];
			pr({
				value: W,
				getCacheData: () => N().data,
				canCommit: () => !v.current && a === w.current && h[a] === d,
				setCache: (E) => K({ ...E, _k: B }),
			});
		}),
		rt(() => {
			if (!a) return;
			let d = lt.bind(p, Re),
				E = 0;
			C().revalidateOnFocus && (E = Date.now() + C().focusThrottleInterval);
			let y = an(a, R, (F, L = {}) => {
				if (F == se) {
					let O = Date.now();
					C().revalidateOnFocus && O > E && ot() && ((E = O + C().focusThrottleInterval), d());
				} else if (F == oe) C().revalidateOnReconnect && ot() && d();
				else {
					if (F == ie) return lt();
					if (F == ae) return lt(L);
					if (F == ue && ((wt.current = p), L.revalidate)) return lt();
				}
			});
			return (
				(v.current = !1),
				(w.current = a),
				(D.current = !0),
				K({ _k: B }),
				Oe && (I[a] || (f(J) || Y ? d() : Ze(d))),
				() => {
					((v.current = !0), y());
				}
			);
		}, [a]),
		rt(() => {
			let d;
			function E() {
				let y = P(j) ? j(N().data) : j;
				y && d !== -1 && (d = setTimeout(g, y));
			}
			function g() {
				!N().error && (q || C().isVisible()) && (k || C().isOnline()) ? lt(Re).then(E) : E();
			}
			return (
				E(),
				() => {
					d && (clearTimeout(d), (d = -1));
				}
			);
		}, [j, q, k, a]),
		(0, T.useDebugValue)(vt),
		o)
	) {
		if (!le && Y && Q && f(W))
			throw new Error("Fallback data is required when using Suspense in SSR.");
		Q && ((V.current = e), (st.current = n), (v.current = !1));
		let d = !f(W) && Q,
			E = p;
		if (d && ut)
			((E = W && Pt(W) ? xt(W) : W),
				(J = E),
				(vt = E),
				Y || (Ut.current = { data: E, _k: B, key: a, cacheData: nt }));
		else {
			let y = d ? Ae(W) : Vt;
			xt(y);
		}
		if (!f(St) && Q) throw St;
		let g = Q && f(E) ? lt(Re) : Vt;
		(!f(vt) && Q && ((g.status = "fulfilled"), (g.value = !0)), xt(g));
	}
	return {
		mutate: Ae,
		get data() {
			return ((it.data = !0), vt);
		},
		get error() {
			return ((it.error = !0), St);
		},
		get isValidating() {
			return ((it.isValidating = !0), pn);
		},
		get isLoading() {
			return ((it.isLoading = !0), En);
		},
	};
};
/** @line 131 */
(prev, current) => {
	for (const _ in stateDependencies) {
		const t = _;
		if (t === "data") {
			if (!compare2(prev[t], current[t])) {
				if (!isUndefined(prev[t])) {
					return false;
				}
				if (!compare2(returnedData, current[t])) {
					return false;
				}
			}
		} else {
			if (current[t] !== prev[t]) {
				return false;
			}
		}
	}
	return true;
};
/** @line 131 */
(d, E) => {
	for (let g in it) {
		let y = g;
		if (y === "data") {
			if (!s(d[y], E[y]) && (!f(d[y]) || !s(vt, E[y]))) return !1;
		} else if (E[y] !== d[y]) return !1;
	}
	return !0;
};
/** @line 131 */
(e, t) => {
	for (let r in U)
		if ("data" === r) {
			if (!u(e[r], t[r]) && (!O(e[r]) || !u(eg, t[r]))) return !1;
		} else if (t[r] !== e[r]) return !1;
	return !0;
};
/** @line 152 */
() => {
	const cachedData2 = getCache();
	const initialData = getInitialCache();
	const getSelectedCache = (state) => {
		const snapshot = mergeObjects(state);
		delete snapshot._k;
		const shouldStartRequest = (() => {
			if (!key) return false;
			if (!fetcher) return false;
			if (getConfig().isPaused()) return false;
			if (isInitialMount && !isUndefined(revalidateOnMount)) return revalidateOnMount;
			const data2 = !isUndefined(fallback) ? fallback : snapshot.data;
			if (suspense && hasCacheData && isUndefined(data2)) return false;
			if (suspense) return isUndefined(data2) || revalidateIfStale;
			return isUndefined(data2) || revalidateIfStale;
		})();
		if (!shouldStartRequest) {
			return snapshot;
		}
		return {
			isValidating: true,
			isLoading: true,
			...snapshot,
		};
	};
	const clientSnapshot = getSelectedCache(cachedData2);
	const serverSnapshot =
		cachedData2 === initialData ? clientSnapshot : getSelectedCache(initialData);
	let memorizedSnapshot = clientSnapshot;
	return [
		() => {
			const newSnapshot = getSelectedCache(getCache());
			const compareResult = isEqual(newSnapshot, memorizedSnapshot);
			if (compareResult) {
				memorizedSnapshot.data = newSnapshot.data;
				memorizedSnapshot.isLoading = newSnapshot.isLoading;
				memorizedSnapshot.isValidating = newSnapshot.isValidating;
				memorizedSnapshot.error = newSnapshot.error;
				return memorizedSnapshot;
			} else {
				memorizedSnapshot = newSnapshot;
				return newSnapshot;
			}
		},
		() => serverSnapshot,
	];
};
/** @line 152 */
() => {
	let d = N(),
		E = H(),
		g = (O) => {
			let z = U(O);
			return (
				delete z._k,
				(() => {
					if (!a || !e || C().isPaused()) return !1;
					if (Mt && !f(u)) return u;
					let Z = f(at) ? z.data : at;
					return o && ut && f(Z) ? !1 : o ? f(Z) || c : f(Z) || c;
				})()
					? { isValidating: !0, isLoading: !0, ...z }
					: z
			);
		},
		y = g(d),
		F = d === E ? y : g(E),
		L = y;
	return [
		() => {
			let O = g(N());
			return Te(O, L)
				? ((L.data = O.data),
					(L.isLoading = O.isLoading),
					(L.isValidating = O.isValidating),
					(L.error = O.error),
					L)
				: ((L = O), O);
		},
		() => F,
	];
};
/** @line 152 */
() => {
	let e = H(),
		r = N(),
		n = (e) => {
			let r = j(e);
			return (delete r._k,
			(() => {
				if (!w || !t || V.current.isPaused()) return !1;
				if (ee && !O(i)) return i;
				let e = O(q) ? r.data : q;
				return !(o && Q && O(e)) && (O(e) || l);
			})())
				? { isValidating: !0, isLoading: !0, ...r }
				: r;
		},
		u = n(e),
		a = e === r ? u : n(r),
		s = u;
	return [
		() => {
			let e = n(H());
			return Z(e, s)
				? ((s.data = e.data),
					(s.isLoading = e.isLoading),
					(s.isValidating = e.isValidating),
					(s.error = e.error),
					s)
				: ((s = e), e);
		},
		() => a,
	];
};
/** @line 155 */
(state) => {
	const snapshot = mergeObjects(state);
	delete snapshot._k;
	const shouldStartRequest = (() => {
		if (!key) return false;
		if (!fetcher) return false;
		if (getConfig().isPaused()) return false;
		if (isInitialMount && !isUndefined(revalidateOnMount)) return revalidateOnMount;
		const data2 = !isUndefined(fallback) ? fallback : snapshot.data;
		if (suspense && hasCacheData && isUndefined(data2)) return false;
		if (suspense) return isUndefined(data2) || revalidateIfStale;
		return isUndefined(data2) || revalidateIfStale;
	})();
	if (!shouldStartRequest) {
		return snapshot;
	}
	return {
		isValidating: true,
		isLoading: true,
		...snapshot,
	};
};
/** @line 155 */
(O) => {
	let z = U(O);
	return (
		delete z._k,
		(() => {
			if (!a || !e || C().isPaused()) return !1;
			if (Mt && !f(u)) return u;
			let Z = f(at) ? z.data : at;
			return o && ut && f(Z) ? !1 : o ? f(Z) || c : f(Z) || c;
		})()
			? { isValidating: !0, isLoading: !0, ...z }
			: z
	);
};
/** @line 155 */
(e) => {
	let r = j(e);
	return (delete r._k,
	(() => {
		if (!w || !t || V.current.isPaused()) return !1;
		if (ee && !O(i)) return i;
		let e = O(q) ? r.data : q;
		return !(o && Q && O(e)) && (O(e) || l);
	})())
		? { isValidating: !0, isLoading: !0, ...r }
		: r;
};
/** @line 159 */
() => {
	if (!key) return false;
	if (!fetcher) return false;
	if (getConfig().isPaused()) return false;
	if (isInitialMount && !isUndefined(revalidateOnMount)) return revalidateOnMount;
	const data2 = !isUndefined(fallback) ? fallback : snapshot.data;
	if (suspense && hasCacheData && isUndefined(data2)) return false;
	if (suspense) return isUndefined(data2) || revalidateIfStale;
	return isUndefined(data2) || revalidateIfStale;
};
/** @line 159 */
() => {
	if (!a || !e || C().isPaused()) return !1;
	if (Mt && !f(u)) return u;
	let Z = f(at) ? z.data : at;
	return o && ut && f(Z) ? !1 : o ? f(Z) || c : f(Z) || c;
};
/** @line 159 */
() => {
	if (!w || !t || V.current.isPaused()) return !1;
	if (ee && !O(i)) return i;
	let e = O(q) ? r.data : q;
	return !(o && Q && O(e)) && (O(e) || l);
};
/** @line 189 */
() => {
	const newSnapshot = getSelectedCache(getCache());
	const compareResult = isEqual(newSnapshot, memorizedSnapshot);
	if (compareResult) {
		memorizedSnapshot.data = newSnapshot.data;
		memorizedSnapshot.isLoading = newSnapshot.isLoading;
		memorizedSnapshot.isValidating = newSnapshot.isValidating;
		memorizedSnapshot.error = newSnapshot.error;
		return memorizedSnapshot;
	} else {
		memorizedSnapshot = newSnapshot;
		return newSnapshot;
	}
};
/** @line 189 */
() => {
	let O = g(N());
	return Te(O, L)
		? ((L.data = O.data),
			(L.isLoading = O.isLoading),
			(L.isValidating = O.isValidating),
			(L.error = O.error),
			L)
		: ((L = O), O);
};
/** @line 270 */
() => {
	if (!key || !fetcher) return false;
	if (getConfig().isPaused()) return false;
	if (hasRevalidator && !isUndefined(error)) return false;
	if (isInitialMount && !isUndefined(revalidateOnMount)) return revalidateOnMount;
	if (suspense && hasCacheData && hasKeyButNoData) return false;
	if (suspense) return isUndefined(data) ? false : revalidateIfStale;
	return isUndefined(data) || revalidateIfStale;
};
/** @line 294 */
(async (revalidateOpts) => {
        const currentFetcher = fetcherRef.current;
        if (!key || !currentFetcher || unmountedRef.current || getConfig().isPaused()) {
          return false;
        }
        let newData;
        let startAt;
        let loading = true;
        const opts = revalidateOpts || {};
        const shouldStartNewRequest = !FETCH[key] || !opts.dedupe;
        const shouldUseRSCPreload = hasCacheData && !isCacheDataConsumed(consumedCacheData, serverCacheData, key) && !isUndefined(preloadedData) && isUndefined(getCache().data);
        const callbackSafeguard = () => {
          if (IS_REACT_LEGACY) {
            return !unmountedRef.current && key === keyRef.current && initialMountedRef.current;
          }
          return key === keyRef.current;
        };
        const finalState = {
          isValidating: false,
          isLoading: false
        };
        const finishRequestAndUpdateState = () => {
          setCache(finalState);
        };
        const cleanupState = () => {
          const requestInfo = FETCH[key];
          if (requestInfo && requestInfo[1] === startAt) {
            delete FETCH[key];
          }
        };
        const initialState = {
          isValidating: true
        };
        if (isUndefined(getCache().data)) {
          initialState.isLoading = true;
        }
        try {
          if (shouldStartNewRequest) {
            setCache(initialState);
            if (config.loadingTimeout && isUndefined(getCache().data)) {
              setTimeout(() => {
                if (loading && callbackSafeguard()) {
                  getConfig().onLoadingSlow(key, config);
                }
              }, config.loadingTimeout);
            }
            if (shouldUseRSCPreload) {
              markCacheDataConsumed(consumedCacheData, serverCacheData, key);
            }
            FETCH[key] = [
              shouldUseRSCPreload ? preloadedData : currentFetcher(fnArg),
              getTimestamp()
            ];
            if (shouldUseRSCPreload && PRELOAD[key]) {
              delete PRELOAD[key];
            }
          }
          ;
          [newData, startAt] = FETCH[key];
          newData = await newData;
          if (shouldStartNewRequest) {
            setTimeout(cleanupState, config.dedupingInterval);
          }
          if (!FETCH[key] || FETCH[key][1] !== startAt) {
            if (shouldStartNewRequest) {
              if (callbackSafeguard()) {
                getConfig().onDiscarded(key);
              }
            }
            return false;
          }
          finalState.error = UNDEFINED;
          const mutationInfo = MUTATION[key];
          if (!isUndefined(mutationInfo) && // case 1
          (startAt <= mutationInfo[0] || // case 2
          startAt <= mutationInfo[1] || // case 3
          mutationInfo[1] === 0)) {
            finishRequestAndUpdateState();
            if (shouldStartNewRequest) {
              if (callbackSafeguard()) {
                getConfig().onDiscarded(key);
              }
            }
            return false;
          }
          const cacheData = getCache().data;
          finalState.data = compare2(cacheData, newData) ? cacheData : newData;
          if (shouldStartNewRequest) {
            if (callbackSafeguard()) {
              getConfig().onSuccess(newData, key, config);
            }
          }
        } catch (err) {
          cleanupState();
          const currentConfig = getConfig();
          const { shouldRetryOnError } = currentConfig;
          if (!currentConfig.isPaused()) {
            finalState.error = err;
            if (shouldStartNewRequest && callbackSafeguard()) {
              currentConfig.onError(err, key, currentConfig);
              if (shouldRetryOnError === true || isFunction(shouldRetryOnError) && shouldRetryOnError(err)) {
                if (!getConfig().revalidateOnFocus || !getConfig().revalidateOnReconnect || isActive()) {
                  currentConfig.onErrorRetry(err, key, currentConfig, (_opts) => {
                    const revalidators = EVENT_REVALIDATORS[key];
                    if (revalidators && revalidators[0]) {
                      revalidators[0](ERROR_REVALIDATE_EVENT, _opts);
                    }
                  }, {
                    retryCount: (opts.retryCount || 0) + 1,
                    dedupe: true
                  });
                }
              }
            }
          }
        }
        loading = false;
        finishRequestAndUpdateState();
        return true;
      });
/** @line 294 */
async (d) => {
	let E = V.current;
	if (!a || !E || v.current || C().isPaused()) return !1;
	let g,
		y,
		F = !0,
		L = d || {},
		O = !I[a] || !L.dedupe,
		z = ut && !un(X, nt, a) && !f(W) && f(N().data),
		dt = () => (le ? !v.current && a === w.current && D.current : a === w.current),
		Z = { isValidating: !1, isLoading: !1 },
		Ie = () => {
			K(Z);
		},
		Ne = () => {
			let M = I[a];
			M && M[1] === y && delete I[a];
		},
		Le = { isValidating: !0 };
	f(N().data) && (Le.isLoading = !0);
	try {
		if (
			(O &&
				(K(Le),
				n.loadingTimeout &&
					f(N().data) &&
					setTimeout(() => {
						F && dt() && C().onLoadingSlow(a, n);
					}, n.loadingTimeout),
				z && ve(X, nt, a),
				(I[a] = [z ? W : E(B), gt()]),
				z && x[a] && delete x[a]),
			([g, y] = I[a]),
			(g = await g),
			O && setTimeout(Ne, n.dedupingInterval),
			!I[a] || I[a][1] !== y)
		)
			return (O && dt() && C().onDiscarded(a), !1);
		Z.error = p;
		let M = h[a];
		if (!f(M) && (y <= M[0] || y <= M[1] || M[1] === 0))
			return (Ie(), O && dt() && C().onDiscarded(a), !1);
		let G = N().data;
		((Z.data = s(G, g) ? G : g), O && dt() && C().onSuccess(g, a, n));
	} catch (M) {
		Ne();
		let G = C(),
			{ shouldRetryOnError: kt } = G;
		G.isPaused() ||
			((Z.error = M),
			O &&
				dt() &&
				(G.onError(M, a, G),
				(kt === !0 || (P(kt) && kt(M))) &&
					(!C().revalidateOnFocus || !C().revalidateOnReconnect || ot()) &&
					G.onErrorRetry(
						M,
						a,
						G,
						(mn) => {
							let Ht = R[a];
							Ht && Ht[0] && Ht[0](ae, mn);
						},
						{ retryCount: (L.retryCount || 0) + 1, dedupe: !0 },
					)));
	}
	return ((F = !1), Ie(), !0);
};
/** @line 493 */
() => {
	const preloaded = preloadCacheRef.current;
	if (!preloaded) return;
	preloadCacheRef.current = null;
	markCacheDataConsumed(consumedCacheData, preloaded.cacheData, preloaded.key);
	if (isUndefined(getCache().data)) {
		setCache({
			data: preloaded.data,
			error: UNDEFINED,
			_k: preloaded._k,
		});
	}
	if (PRELOAD[preloaded.key]) {
		delete PRELOAD[preloaded.key];
	}
};
/** @line 493 */
() => {
	let d = Ut.current;
	d &&
		((Ut.current = null),
		ve(X, d.cacheData, d.key),
		f(N().data) && K({ data: d.data, error: p, _k: d._k }),
		x[d.key] && delete x[d.key]);
};
/** @line 519 */
() => {
	if (
		fetcher ||
		!hasCacheData ||
		isUndefined(preloadedData) ||
		isCacheDataConsumed(consumedCacheData, serverCacheData, key) ||
		!isUndefined(getCache().data)
	) {
		return;
	}
	markCacheDataConsumed(consumedCacheData, serverCacheData, key);
	const mutation = MUTATION[key];
	commitCacheData({
		value: preloadedData,
		getCacheData: () => getCache().data,
		canCommit: () => !unmountedRef.current && key === keyRef.current && MUTATION[key] === mutation,
		setCache: (state) =>
			setCache({
				...state,
				_k: fnArg,
			}),
	});
};
/** @line 519 */
() => {
	if (e || !ut || f(W) || un(X, nt, a) || !f(N().data)) return;
	ve(X, nt, a);
	let d = h[a];
	pr({
		value: W,
		getCacheData: () => N().data,
		canCommit: () => !v.current && a === w.current && h[a] === d,
		setCache: (E) => K({ ...E, _k: B }),
	});
};
/** @line 519 */
() => {
	if (t || !Q || O(X) || ep(es, z, w) || !O(H().data)) return;
	ey(es, z, w);
	let e = h[w];
	(({ value: e, getCacheData: t, canCommit: r, setCache: n }) => {
		let u = (e) => {
			r() && O(t()) && n(e);
		};
		Promise.resolve(e).then(
			(e) => {
				u({ data: e, error: S });
			},
			(e) => {
				u({ error: e });
			},
		);
	})({
		value: X,
		getCacheData: () => H().data,
		canCommit: () => !T.current && w === D.current && h[w] === e,
		setCache: (e) => A({ ...e, _k: E }),
	});
};
/** @line 536 */
() => {
	if (!key) return;
	const softRevalidate = revalidate.bind(UNDEFINED, WITH_DEDUPE);
	let nextFocusRevalidatedAt = 0;
	if (getConfig().revalidateOnFocus) {
		const initNow = Date.now();
		nextFocusRevalidatedAt = initNow + getConfig().focusThrottleInterval;
	}
	const onRevalidate = (type, opts = {}) => {
		if (type == FOCUS_EVENT) {
			const now = Date.now();
			if (getConfig().revalidateOnFocus && now > nextFocusRevalidatedAt && isActive()) {
				nextFocusRevalidatedAt = now + getConfig().focusThrottleInterval;
				softRevalidate();
			}
		} else if (type == RECONNECT_EVENT) {
			if (getConfig().revalidateOnReconnect && isActive()) {
				softRevalidate();
			}
		} else if (type == MUTATE_EVENT) {
			return revalidate();
		} else if (type == ERROR_REVALIDATE_EVENT) {
			return revalidate(opts);
		} else if (type == UNLOAD_EVENT) {
			laggyDataRef.current = UNDEFINED;
			if (opts.revalidate) {
				return revalidate();
			}
		}
		return;
	};
	const unsubEvents = subscribeCallback(key, EVENT_REVALIDATORS, onRevalidate);
	unmountedRef.current = false;
	keyRef.current = key;
	initialMountedRef.current = true;
	setCache({
		_k: fnArg,
	});
	if (shouldDoInitialRevalidation) {
		if (!FETCH[key]) {
			if (isUndefined(data) || IS_SERVER) {
				softRevalidate();
			} else {
				rAF(softRevalidate);
			}
		}
	}
	return () => {
		unmountedRef.current = true;
		unsubEvents();
	};
};
/** @line 536 */
() => {
	if (!a) return;
	let d = lt.bind(p, Re),
		E = 0;
	C().revalidateOnFocus && (E = Date.now() + C().focusThrottleInterval);
	let y = an(a, R, (F, L = {}) => {
		if (F == se) {
			let O = Date.now();
			C().revalidateOnFocus && O > E && ot() && ((E = O + C().focusThrottleInterval), d());
		} else if (F == oe) C().revalidateOnReconnect && ot() && d();
		else {
			if (F == ie) return lt();
			if (F == ae) return lt(L);
			if (F == ue && ((wt.current = p), L.revalidate)) return lt();
		}
	});
	return (
		(v.current = !1),
		(w.current = a),
		(D.current = !0),
		K({ _k: B }),
		Oe && (I[a] || (f(J) || Y ? d() : Ze(d))),
		() => {
			((v.current = !0), y());
		}
	);
};
/** @line 546 */
(type, opts = {}) => {
	if (type == FOCUS_EVENT) {
		const now = Date.now();
		if (getConfig().revalidateOnFocus && now > nextFocusRevalidatedAt && isActive()) {
			nextFocusRevalidatedAt = now + getConfig().focusThrottleInterval;
			softRevalidate();
		}
	} else if (type == RECONNECT_EVENT) {
		if (getConfig().revalidateOnReconnect && isActive()) {
			softRevalidate();
		}
	} else if (type == MUTATE_EVENT) {
		return revalidate();
	} else if (type == ERROR_REVALIDATE_EVENT) {
		return revalidate(opts);
	} else if (type == UNLOAD_EVENT) {
		laggyDataRef.current = UNDEFINED;
		if (opts.revalidate) {
			return revalidate();
		}
	}
	return;
};
/** @line 546 */
(F, L = {}) => {
	if (F == se) {
		let O = Date.now();
		C().revalidateOnFocus && O > E && ot() && ((E = O + C().focusThrottleInterval), d());
	} else if (F == oe) C().revalidateOnReconnect && ot() && d();
	else {
		if (F == ie) return lt();
		if (F == ae) return lt(L);
		if (F == ue && ((wt.current = p), L.revalidate)) return lt();
	}
};
/** @line 604 */
() => {
	let timer;
	function next() {
		const interval = isFunction(refreshInterval)
			? refreshInterval(getCache().data)
			: refreshInterval;
		if (interval && timer !== -1) {
			timer = setTimeout(execute, interval);
		}
	}
	function execute() {
		if (
			!getCache().error &&
			(refreshWhenHidden || getConfig().isVisible()) &&
			(refreshWhenOffline || getConfig().isOnline())
		) {
			revalidate(WITH_DEDUPE).then(next);
		} else {
			next();
		}
	}
	next();
	return () => {
		if (timer) {
			clearTimeout(timer);
			timer = -1;
		}
	};
};
/** @line 604 */
() => {
	let d;
	function E() {
		let y = P(j) ? j(N().data) : j;
		y && d !== -1 && (d = setTimeout(g, y));
	}
	function g() {
		!N().error && (q || C().isVisible()) && (k || C().isOnline()) ? lt(Re).then(E) : E();
	}
	return (
		E(),
		() => {
			d && (clearTimeout(d), (d = -1));
		}
	);
};
/** @line 604 */
() => {
	let e;
	function t() {
		let t = R(s) ? s(H().data) : s;
		t && -1 !== e && (e = setTimeout(r, t));
	}
	function r() {
		!H().error && (c || V.current.isVisible()) && (f || V.current.isOnline())
			? eR(ed).then(t)
			: t();
	}
	return (
		t(),
		() => {
			e && (clearTimeout(e), (e = -1));
		}
	);
};
/** @line 606 */
(function next() {
	const interval = isFunction(refreshInterval) ? refreshInterval(getCache().data) : refreshInterval;
	if (interval && timer !== -1) {
		timer = setTimeout(execute, interval);
	}
});
/** @line 606 */
(function E() {
	let y = P(j) ? j(N().data) : j;
	y && d !== -1 && (d = setTimeout(g, y));
});
/** @line 606 */
(function t() {
	let t = R(s) ? s(H().data) : s;
	t && -1 !== e && (e = setTimeout(r, t));
});
/** @line 617 */
(function execute() {
	if (
		!getCache().error &&
		(refreshWhenHidden || getConfig().isVisible()) &&
		(refreshWhenOffline || getConfig().isOnline())
	) {
		revalidate(WITH_DEDUPE).then(next);
	} else {
		next();
	}
});
/** @line 617 */
(function g() {
	!N().error && (q || C().isVisible()) && (k || C().isOnline()) ? lt(Re).then(E) : E();
});
/** @line 617 */
(function r() {
	!H().error && (c || V.current.isVisible()) && (f || V.current.isOnline()) ? eR(ed).then(t) : t();
});
