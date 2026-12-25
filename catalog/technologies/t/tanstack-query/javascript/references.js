// Reference data only. Adapted from readable and minified builds, with isolated function wrappers and formatting.
// See REFERENCES-LICENSE.txt for upstream notices.
/**
 * @package @tanstack/query-core
 * @version 5.108.9
 * @source https://unpkg.com/@tanstack/query-core@5.108.9/build/modern/focusManager.js
 * @license MIT
 */
/** @line 12 */
(class extends Object {
	#setup;
	constructor() {
		super();
		this.#setup = (onFocus) => {
			if (typeof window !== "undefined" && window.addEventListener) {
				const listener = () => onFocus();
				window.addEventListener("visibilitychange", listener, false);
				return () => {
					window.removeEventListener("visibilitychange", listener);
				};
			}
		};
	}
});
/** @line 12 */
(class extends Object {
	#s;
	constructor() {
		(super(),
			(this.#s = (t) => {
				if (typeof window < "u" && window.addEventListener) {
					let e = () => t();
					return (
						window.addEventListener("visibilitychange", e, !1),
						() => {
							window.removeEventListener("visibilitychange", e);
						}
					);
				}
			}));
	}
});
/** @line 12 */
(class extends Object {
	#s;
	constructor() {
		(super(),
			(this.#s = (t) => {
				if ("u" > typeof window && window.addEventListener) {
					let e = () => t();
					return (
						window.addEventListener("visibilitychange", e, !1),
						() => {
							window.removeEventListener("visibilitychange", e);
						}
					);
				}
			}));
	}
});
/** @line 14 */
(onFocus) => {
	if (typeof window !== "undefined" && window.addEventListener) {
		const listener = () => onFocus();
		window.addEventListener("visibilitychange", listener, false);
		return () => {
			window.removeEventListener("visibilitychange", listener);
		};
	}
};
/** @line 14 */
(t) => {
	if (typeof window < "u" && window.addEventListener) {
		let e = () => t();
		return (
			window.addEventListener("visibilitychange", e, !1),
			() => {
				window.removeEventListener("visibilitychange", e);
			}
		);
	}
};
/** @line 14 */
(t) => {
	if ("u" > typeof window && window.addEventListener) {
		let e = () => t();
		return (
			window.addEventListener("visibilitychange", e, !1),
			() => {
				window.removeEventListener("visibilitychange", e);
			}
		);
	}
};
/** @line 59 */
(class {
	#setup;
	#cleanup;
	static {
		({
			method(setup) {
				this.#setup = setup;
				this.#cleanup?.();
				this.#cleanup = setup((focused) => {
					if (typeof focused === "boolean") this.setFocused(focused);
					else this.onFocus();
				});
			},
		});
	}
});
/** @line 59 */
(class {
	#s;
	#t;
	static {
		({
			method(t) {
				((this.#s = t),
					this.#t?.(),
					(this.#t = t((e) => {
						typeof e == "boolean" ? this.setFocused(e) : this.onFocus();
					})));
			},
		});
	}
});
/** @line 59 */
(class {
	#s;
	#e;
	static {
		({
			method(t) {
				((this.#s = t),
					this.#e?.(),
					(this.#e = t((t) => {
						"boolean" == typeof t ? this.setFocused(t) : this.onFocus();
					})));
			},
		});
	}
});
/**
 * @package @tanstack/query-core
 * @version 5.108.9
 * @source https://unpkg.com/@tanstack/query-core@5.108.9/build/modern/hydration.js
 * @license MIT
 */
/** @line 10 */
(function tryResolveSync(promise) {
	let data;
	promise
		.then((result) => {
			data = result;
			return result;
		}, noop)
		?.catch?.(noop);
	if (data !== void 0) return { data };
});
/** @line 10 */
(function Xt(t) {
	let e;
	if ((t.then((s) => ((e = s), s), v)?.catch?.(v), e !== void 0)) return { data: e };
});
/** @line 23 */
(function dehydrateMutation(mutation) {
	return {
		mutationKey: mutation.options.mutationKey,
		state: mutation.state,
		...(mutation.options.scope && { scope: mutation.options.scope }),
		...(mutation.meta && { meta: mutation.meta }),
	};
});
/** @line 41 */
(function dehydratePromise(query, serializeData, shouldRedactErrors) {
	const promise = query.promise?.then(serializeData).catch((error) => {
		if (shouldRedactErrors?.(error) === false) return Promise.reject(error);
		if (false)
			console.error(
				`A query that was dehydrated as pending ended up rejecting. [${query.queryHash}]: ${error}; The error will be redacted in production builds`,
			);
		return Promise.reject(/* @__PURE__ */ new Error("redacted"));
	});
	promise?.catch(noop);
	return promise;
});
/** @line 41 */
(function te(t, e, s) {
	let r = t.promise
		?.then(e)
		.catch((i) => (s?.(i) === !1 ? Promise.reject(i) : Promise.reject(new Error("redacted"))));
	return (r?.catch(v), r);
});
/** @line 42 */
(error) => {
	if (shouldRedactErrors?.(error) === false) return Promise.reject(error);
	if (false)
		console.error(
			`A query that was dehydrated as pending ended up rejecting. [${query.queryHash}]: ${error}; The error will be redacted in production builds`,
		);
	return Promise.reject(/* @__PURE__ */ new Error("redacted"));
};
/** @line 61 */
(function dehydrateQuery(query, serializeData, shouldRedactErrors) {
	return {
		dehydratedAt: Date.now(),
		state: {
			...query.state,
			...(query.state.data !== void 0 && {
				data: serializeData ? serializeData(query.state.data) : query.state.data,
			}),
		},
		queryKey: query.queryKey,
		queryHash: query.queryHash,
		...(query.state.status === "pending" && {
			promise: dehydratePromise(query, serializeData, shouldRedactErrors),
		}),
		...(query.meta && { meta: query.meta }),
		...(query.queryType && { queryType: query.queryType }),
	};
});
/** @line 61 */
(function L(t, e, s) {
	let i;
	return {
		dehydratedAt: Date.now(),
		state: {
			...t.state,
			...(void 0 !== t.state.data && { data: e ? e(t.state.data) : t.state.data }),
		},
		queryKey: t.queryKey,
		queryHash: t.queryHash,
		...("pending" === t.state.status && {
			promise:
				((i = t.promise
					?.then(e)
					.catch((t) => (s?.(t) === !1 ? Promise.reject(t) : Promise.reject(Error("redacted"))))),
				i?.catch(y),
				i),
		}),
		...(t.meta && { meta: t.meta }),
		...(t.queryType && { queryType: t.queryType }),
	};
});
/** @line 115 */
(function dehydrate(client, options = {}) {
	const filterMutation =
		options.shouldDehydrateMutation ??
		client.getDefaultOptions().dehydrate?.shouldDehydrateMutation ??
		defaultShouldDehydrateMutation;
	const mutations = client
		.getMutationCache()
		.getAll()
		.flatMap((mutation) => (filterMutation(mutation) ? [dehydrateMutation(mutation)] : []));
	const filterQuery =
		options.shouldDehydrateQuery ??
		client.getDefaultOptions().dehydrate?.shouldDehydrateQuery ??
		defaultShouldDehydrateQuery;
	const shouldRedactErrors =
		options.shouldRedactErrors ?? client.getDefaultOptions().dehydrate?.shouldRedactErrors;
	const serializeData =
		options.serializeData ?? client.getDefaultOptions().dehydrate?.serializeData;
	return {
		mutations,
		queries: client
			.getQueryCache()
			.getAll()
			.flatMap((query) =>
				filterQuery(query) ? [dehydrateQuery(query, serializeData, shouldRedactErrors)] : [],
			),
	};
});
/** @line 115 */
(function Ct(t, e = {}) {
	let s =
			e.shouldDehydrateMutation ?? t.getDefaultOptions().dehydrate?.shouldDehydrateMutation ?? nt,
		r = t
			.getMutationCache()
			.getAll()
			.flatMap((a) => (s(a) ? [Yt(a)] : [])),
		i = e.shouldDehydrateQuery ?? t.getDefaultOptions().dehydrate?.shouldDehydrateQuery ?? at,
		n = e.shouldRedactErrors ?? t.getDefaultOptions().dehydrate?.shouldRedactErrors,
		o = e.serializeData ?? t.getDefaultOptions().dehydrate?.serializeData;
	return {
		mutations: r,
		queries: t
			.getQueryCache()
			.getAll()
			.flatMap((a) => (i(a) ? [it(a, o, n)] : [])),
	};
});
/** @line 115 */
(function N(t, e = {}) {
	let s =
			e.shouldDehydrateMutation ?? t.getDefaultOptions().dehydrate?.shouldDehydrateMutation ?? G,
		i = t
			.getMutationCache()
			.getAll()
			.flatMap((t) =>
				s(t)
					? [
							{
								mutationKey: t.options.mutationKey,
								state: t.state,
								...(t.options.scope && { scope: t.options.scope }),
								...(t.meta && { meta: t.meta }),
							},
						]
					: [],
			),
		r = e.shouldDehydrateQuery ?? t.getDefaultOptions().dehydrate?.shouldDehydrateQuery ?? _,
		n = e.shouldRedactErrors ?? t.getDefaultOptions().dehydrate?.shouldRedactErrors,
		a = e.serializeData ?? t.getDefaultOptions().dehydrate?.serializeData;
	return {
		mutations: i,
		queries: t
			.getQueryCache()
			.getAll()
			.flatMap((t) => (r(t) ? [L(t, a, n)] : [])),
	};
});
/** @line 147 */
(function hydrate(client, dehydratedState, options) {
	const mutationCache = client.getMutationCache();
	const queryCache = client.getQueryCache();
	const deserializeData =
		options?.defaultOptions?.deserializeData ?? client.getDefaultOptions().hydrate?.deserializeData;
	dehydratedState.mutations?.forEach(({ state, ...mutationOptions }) => {
		mutationCache.build(
			client,
			{
				...client.getDefaultOptions().hydrate?.mutations,
				...options?.defaultOptions?.mutations,
				...mutationOptions,
			},
			state,
		);
	});
	dehydratedState.queries?.forEach(
		({ queryKey, state, queryHash, meta, promise, dehydratedAt, queryType }) => {
			const syncData = promise ? tryResolveSync(promise) : void 0;
			const rawData = state.data === void 0 ? syncData?.data : state.data;
			const data =
				rawData === void 0 ? rawData : deserializeData ? deserializeData(rawData) : rawData;
			let query = queryCache.get(queryHash);
			const existingQueryIsPending = query?.state.status === "pending";
			const existingQueryIsFetching = query?.state.fetchStatus === "fetching";
			if (query) {
				const hasNewerSyncData = syncData && dehydratedAt > query.state.dataUpdatedAt;
				if (state.dataUpdatedAt > query.state.dataUpdatedAt || hasNewerSyncData) {
					const { fetchStatus: _ignored, ...serializedState } = state;
					query.setState({
						...serializedState,
						data,
						...(state.status === "pending" &&
							data !== void 0 && {
								status: "success",
								dataUpdatedAt: dehydratedAt,
								...(!existingQueryIsFetching && { fetchStatus: "idle" }),
							}),
					});
				}
			} else
				query = queryCache.build(
					client,
					{
						...client.getDefaultOptions().hydrate?.queries,
						...options?.defaultOptions?.queries,
						queryKey,
						queryHash,
						meta,
						_type: queryType,
					},
					{
						...state,
						data,
						fetchStatus: "idle",
						status: state.status === "pending" && data !== void 0 ? "success" : state.status,
						...(state.status === "pending" && data !== void 0 && { dataUpdatedAt: dehydratedAt }),
					},
				);
			if (
				promise &&
				!syncData &&
				!existingQueryIsPending &&
				!existingQueryIsFetching &&
				dehydratedAt > query.state.dataUpdatedAt
			)
				query
					.fetch(void 0, { initialPromise: Promise.resolve(promise).then(deserializeData) })
					.catch(noop);
		},
	);
});
/** @line 147 */
(function Qt(t, e, s) {
	let r = t.getMutationCache(),
		i = t.getQueryCache(),
		n = s?.defaultOptions?.deserializeData ?? t.getDefaultOptions().hydrate?.deserializeData;
	(e.mutations?.forEach(({ state: o, ...a }) => {
		r.build(
			t,
			{ ...t.getDefaultOptions().hydrate?.mutations, ...s?.defaultOptions?.mutations, ...a },
			o,
		);
	}),
		e.queries?.forEach(
			({
				queryKey: o,
				state: a,
				queryHash: u,
				meta: c,
				promise: h,
				dehydratedAt: l,
				queryType: m,
			}) => {
				let g = h ? Xt(h) : void 0,
					S = a.data === void 0 ? g?.data : a.data,
					d = S === void 0 ? S : n ? n(S) : S,
					p = i.get(u),
					P = p?.state.status === "pending",
					O = p?.state.fetchStatus === "fetching";
				if (p) {
					let w = g && l > p.state.dataUpdatedAt;
					if (a.dataUpdatedAt > p.state.dataUpdatedAt || w) {
						let { fetchStatus: b, ...C } = a;
						p.setState({
							...C,
							data: d,
							...(a.status === "pending" &&
								d !== void 0 && {
									status: "success",
									dataUpdatedAt: l,
									...(!O && { fetchStatus: "idle" }),
								}),
						});
					}
				} else
					p = i.build(
						t,
						{
							...t.getDefaultOptions().hydrate?.queries,
							...s?.defaultOptions?.queries,
							queryKey: o,
							queryHash: u,
							meta: c,
							_type: m,
						},
						{
							...a,
							data: d,
							fetchStatus: "idle",
							status: a.status === "pending" && d !== void 0 ? "success" : a.status,
							...(a.status === "pending" && d !== void 0 && { dataUpdatedAt: l }),
						},
					);
				h &&
					!g &&
					!P &&
					!O &&
					l > p.state.dataUpdatedAt &&
					p.fetch(void 0, { initialPromise: Promise.resolve(h).then(n) }).catch(v);
			},
		));
});
/** @line 147 */
(function z(t, e, s) {
	let i = t.getMutationCache(),
		r = t.getQueryCache(),
		n = s?.defaultOptions?.deserializeData ?? t.getDefaultOptions().hydrate?.deserializeData;
	(e.mutations?.forEach(({ state: e, ...r }) => {
		i.build(
			t,
			{ ...t.getDefaultOptions().hydrate?.mutations, ...s?.defaultOptions?.mutations, ...r },
			e,
		);
	}),
		e.queries?.forEach(
			({
				queryKey: e,
				state: i,
				queryHash: a,
				meta: u,
				promise: o,
				dehydratedAt: h,
				queryType: c,
			}) => {
				let l = o
						? (function (t) {
								let e;
								if ((t.then((t) => ((e = t), t), y)?.catch?.(y), void 0 !== e)) return { data: e };
							})(o)
						: void 0,
					d = void 0 === i.data ? l?.data : i.data,
					f = void 0 === d ? d : n ? n(d) : d,
					p = r.get(a),
					m = p?.state.status === "pending",
					v = p?.state.fetchStatus === "fetching";
				if (p) {
					let t = l && h > p.state.dataUpdatedAt;
					if (i.dataUpdatedAt > p.state.dataUpdatedAt || t) {
						let { fetchStatus: t, ...e } = i;
						p.setState({
							...e,
							data: f,
							...("pending" === i.status &&
								void 0 !== f && {
									status: "success",
									dataUpdatedAt: h,
									...(!v && { fetchStatus: "idle" }),
								}),
						});
					}
				} else
					p = r.build(
						t,
						{
							...t.getDefaultOptions().hydrate?.queries,
							...s?.defaultOptions?.queries,
							queryKey: e,
							queryHash: a,
							meta: u,
							_type: c,
						},
						{
							...i,
							data: f,
							fetchStatus: "idle",
							status: "pending" === i.status && void 0 !== f ? "success" : i.status,
							...("pending" === i.status && void 0 !== f && { dataUpdatedAt: h }),
						},
					);
				!o ||
					l ||
					m ||
					v ||
					!(h > p.state.dataUpdatedAt) ||
					p.fetch(void 0, { initialPromise: Promise.resolve(o).then(n) }).catch(y);
			},
		));
});
/** @line 158 */
({ queryKey, state, queryHash, meta, promise, dehydratedAt, queryType }) => {
	const syncData = promise ? tryResolveSync(promise) : void 0;
	const rawData = state.data === void 0 ? syncData?.data : state.data;
	const data = rawData === void 0 ? rawData : deserializeData ? deserializeData(rawData) : rawData;
	let query = queryCache.get(queryHash);
	const existingQueryIsPending = query?.state.status === "pending";
	const existingQueryIsFetching = query?.state.fetchStatus === "fetching";
	if (query) {
		const hasNewerSyncData = syncData && dehydratedAt > query.state.dataUpdatedAt;
		if (state.dataUpdatedAt > query.state.dataUpdatedAt || hasNewerSyncData) {
			const { fetchStatus: _ignored, ...serializedState } = state;
			query.setState({
				...serializedState,
				data,
				...(state.status === "pending" &&
					data !== void 0 && {
						status: "success",
						dataUpdatedAt: dehydratedAt,
						...(!existingQueryIsFetching && { fetchStatus: "idle" }),
					}),
			});
		}
	} else
		query = queryCache.build(
			client,
			{
				...client.getDefaultOptions().hydrate?.queries,
				...options?.defaultOptions?.queries,
				queryKey,
				queryHash,
				meta,
				_type: queryType,
			},
			{
				...state,
				data,
				fetchStatus: "idle",
				status: state.status === "pending" && data !== void 0 ? "success" : state.status,
				...(state.status === "pending" && data !== void 0 && { dataUpdatedAt: dehydratedAt }),
			},
		);
	if (
		promise &&
		!syncData &&
		!existingQueryIsPending &&
		!existingQueryIsFetching &&
		dehydratedAt > query.state.dataUpdatedAt
	)
		query
			.fetch(void 0, { initialPromise: Promise.resolve(promise).then(deserializeData) })
			.catch(noop);
};
/** @line 158 */
({ queryKey: o, state: a, queryHash: u, meta: c, promise: h, dehydratedAt: l, queryType: m }) => {
	let g = h ? Xt(h) : void 0,
		S = a.data === void 0 ? g?.data : a.data,
		d = S === void 0 ? S : n ? n(S) : S,
		p = i.get(u),
		P = p?.state.status === "pending",
		O = p?.state.fetchStatus === "fetching";
	if (p) {
		let w = g && l > p.state.dataUpdatedAt;
		if (a.dataUpdatedAt > p.state.dataUpdatedAt || w) {
			let { fetchStatus: b, ...C } = a;
			p.setState({
				...C,
				data: d,
				...(a.status === "pending" &&
					d !== void 0 && {
						status: "success",
						dataUpdatedAt: l,
						...(!O && { fetchStatus: "idle" }),
					}),
			});
		}
	} else
		p = i.build(
			t,
			{
				...t.getDefaultOptions().hydrate?.queries,
				...s?.defaultOptions?.queries,
				queryKey: o,
				queryHash: u,
				meta: c,
				_type: m,
			},
			{
				...a,
				data: d,
				fetchStatus: "idle",
				status: a.status === "pending" && d !== void 0 ? "success" : a.status,
				...(a.status === "pending" && d !== void 0 && { dataUpdatedAt: l }),
			},
		);
	h &&
		!g &&
		!P &&
		!O &&
		l > p.state.dataUpdatedAt &&
		p.fetch(void 0, { initialPromise: Promise.resolve(h).then(n) }).catch(v);
};
/** @line 158 */
({ queryKey: e, state: i, queryHash: a, meta: u, promise: o, dehydratedAt: h, queryType: c }) => {
	let l = o
			? (function (t) {
					let e;
					if ((t.then((t) => ((e = t), t), y)?.catch?.(y), void 0 !== e)) return { data: e };
				})(o)
			: void 0,
		d = void 0 === i.data ? l?.data : i.data,
		f = void 0 === d ? d : n ? n(d) : d,
		p = r.get(a),
		m = p?.state.status === "pending",
		v = p?.state.fetchStatus === "fetching";
	if (p) {
		let t = l && h > p.state.dataUpdatedAt;
		if (i.dataUpdatedAt > p.state.dataUpdatedAt || t) {
			let { fetchStatus: t, ...e } = i;
			p.setState({
				...e,
				data: f,
				...("pending" === i.status &&
					void 0 !== f && {
						status: "success",
						dataUpdatedAt: h,
						...(!v && { fetchStatus: "idle" }),
					}),
			});
		}
	} else
		p = r.build(
			t,
			{
				...t.getDefaultOptions().hydrate?.queries,
				...s?.defaultOptions?.queries,
				queryKey: e,
				queryHash: a,
				meta: u,
				_type: c,
			},
			{
				...i,
				data: f,
				fetchStatus: "idle",
				status: "pending" === i.status && void 0 !== f ? "success" : i.status,
				...("pending" === i.status && void 0 !== f && { dataUpdatedAt: h }),
			},
		);
	!o ||
		l ||
		m ||
		v ||
		!(h > p.state.dataUpdatedAt) ||
		p.fetch(void 0, { initialPromise: Promise.resolve(o).then(n) }).catch(y);
};
/**
 * @package @tanstack/query-core
 * @version 5.108.9
 * @source https://unpkg.com/@tanstack/query-core@5.108.9/build/modern/infiniteQueryBehavior.js
 * @license MIT
 */
/** @line 11 */
(function infiniteQueryBehavior(pages) {
	return {
		onFetch: (context, query) => {
			const options = context.options;
			const direction = context.fetchOptions?.meta?.fetchMore?.direction;
			const oldPages = context.state.data?.pages || [];
			const oldPageParams = context.state.data?.pageParams || [];
			let result = {
				pages: [],
				pageParams: [],
			};
			let currentPage = 0;
			const fetchFn = async () => {
				let cancelled = false;
				const signalContext = context;
				const addSignalProperty = (object) => {
					addConsumeAwareSignal(
						object,
						() => context.signal,
						() => (cancelled = true),
						signalContext[fetchSignal],
					);
				};
				const queryFn = ensureQueryFn(context.options, context.fetchOptions);
				const fetchPage = async (data, param, previous) => {
					if (cancelled) return Promise.reject(context.signal.reason);
					if (param == null && data.pages.length) return Promise.resolve(data);
					const createQueryFnContext = () => {
						const queryFnContext2 = {
							client: context.client,
							queryKey: context.queryKey,
							pageParam: param,
							direction: previous ? "backward" : "forward",
							meta: context.options.meta,
						};
						addSignalProperty(queryFnContext2);
						return queryFnContext2;
					};
					const queryFnContext = createQueryFnContext();
					const page = await queryFn(queryFnContext);
					const { maxPages } = context.options;
					return {
						pages: addToArray(data.pages, page, maxPages, previous),
						pageParams: addToArray(data.pageParams, param, maxPages, previous),
					};
				};
				if (direction && oldPages.length) {
					const previous = direction === "backward";
					const pageParamFn = previous ? getPreviousPageParam : getNextPageParam;
					const oldData = {
						pages: oldPages,
						pageParams: oldPageParams,
					};
					result = await fetchPage(oldData, pageParamFn(options, oldData), previous);
				} else {
					const remainingPages = pages ?? oldPages.length;
					do {
						const param =
							currentPage === 0
								? oldPageParams[0] === void 0
									? options.initialPageParam
									: oldPageParams[0]
								: getNextPageParam(options, result);
						if (currentPage > 0 && param == null) break;
						result = await fetchPage(result, param);
						currentPage++;
					} while (currentPage < remainingPages);
				}
				return result;
			};
			if (context.options.persister)
				context.fetchFn = () => {
					return context.options.persister?.(
						fetchFn,
						{
							client: context.client,
							queryKey: context.queryKey,
							meta: context.options.meta,
							signal: context.signal,
						},
						query,
					);
				};
			else context.fetchFn = fetchFn;
		},
	};
});
/** @line 11 */
(function Mt(t) {
	return {
		onFetch: (e, s) => {
			let r = e.options,
				i = e.fetchOptions?.meta?.fetchMore?.direction,
				n = e.state.data?.pages || [],
				o = e.state.data?.pageParams || [],
				a = { pages: [], pageParams: [] },
				u = 0,
				c = async () => {
					let h = !1,
						l = e,
						m = (d) => {
							$(
								d,
								() => e.signal,
								() => (h = !0),
								l[x],
							);
						},
						g = G(e.options, e.fetchOptions),
						S = async (d, p, P) => {
							if (h) return Promise.reject(e.signal.reason);
							if (p == null && d.pages.length) return Promise.resolve(d);
							let w = (() => {
									let F = {
										client: e.client,
										queryKey: e.queryKey,
										pageParam: p,
										direction: P ? "backward" : "forward",
										meta: e.options.meta,
									};
									return (m(F), F);
								})(),
								b = await g(w),
								{ maxPages: C } = e.options;
							return { pages: rt(d.pages, b, C, P), pageParams: rt(d.pageParams, p, C, P) };
						};
					if (i && n.length) {
						let d = i === "backward",
							p = d ? Rt : ot,
							P = { pages: n, pageParams: o };
						a = await S(P, p(r, P), d);
					} else {
						let d = t ?? n.length;
						do {
							let p = u === 0 ? (o[0] === void 0 ? r.initialPageParam : o[0]) : ot(r, a);
							if (u > 0 && p == null) break;
							((a = await S(a, p)), u++);
						} while (u < d);
					}
					return a;
				};
			e.options.persister
				? (e.fetchFn = () =>
						e.options.persister?.(
							c,
							{ client: e.client, queryKey: e.queryKey, meta: e.options.meta, signal: e.signal },
							s,
						))
				: (e.fetchFn = c);
		},
	};
});
/** @line 12 */
(context, query) => {
	const options = context.options;
	const direction = context.fetchOptions?.meta?.fetchMore?.direction;
	const oldPages = context.state.data?.pages || [];
	const oldPageParams = context.state.data?.pageParams || [];
	let result = {
		pages: [],
		pageParams: [],
	};
	let currentPage = 0;
	const fetchFn = async () => {
		let cancelled = false;
		const signalContext = context;
		const addSignalProperty = (object) => {
			addConsumeAwareSignal(
				object,
				() => context.signal,
				() => (cancelled = true),
				signalContext[fetchSignal],
			);
		};
		const queryFn = ensureQueryFn(context.options, context.fetchOptions);
		const fetchPage = async (data, param, previous) => {
			if (cancelled) return Promise.reject(context.signal.reason);
			if (param == null && data.pages.length) return Promise.resolve(data);
			const createQueryFnContext = () => {
				const queryFnContext2 = {
					client: context.client,
					queryKey: context.queryKey,
					pageParam: param,
					direction: previous ? "backward" : "forward",
					meta: context.options.meta,
				};
				addSignalProperty(queryFnContext2);
				return queryFnContext2;
			};
			const queryFnContext = createQueryFnContext();
			const page = await queryFn(queryFnContext);
			const { maxPages } = context.options;
			return {
				pages: addToArray(data.pages, page, maxPages, previous),
				pageParams: addToArray(data.pageParams, param, maxPages, previous),
			};
		};
		if (direction && oldPages.length) {
			const previous = direction === "backward";
			const pageParamFn = previous ? getPreviousPageParam : getNextPageParam;
			const oldData = {
				pages: oldPages,
				pageParams: oldPageParams,
			};
			result = await fetchPage(oldData, pageParamFn(options, oldData), previous);
		} else {
			const remainingPages = pages ?? oldPages.length;
			do {
				const param =
					currentPage === 0
						? oldPageParams[0] === void 0
							? options.initialPageParam
							: oldPageParams[0]
						: getNextPageParam(options, result);
				if (currentPage > 0 && param == null) break;
				result = await fetchPage(result, param);
				currentPage++;
			} while (currentPage < remainingPages);
		}
		return result;
	};
	if (context.options.persister)
		context.fetchFn = () => {
			return context.options.persister?.(
				fetchFn,
				{
					client: context.client,
					queryKey: context.queryKey,
					meta: context.options.meta,
					signal: context.signal,
				},
				query,
			);
		};
	else context.fetchFn = fetchFn;
};
/** @line 12 */
(e, s) => {
	let r = e.options,
		i = e.fetchOptions?.meta?.fetchMore?.direction,
		n = e.state.data?.pages || [],
		o = e.state.data?.pageParams || [],
		a = { pages: [], pageParams: [] },
		u = 0,
		c = async () => {
			let h = !1,
				l = e,
				m = (d) => {
					$(
						d,
						() => e.signal,
						() => (h = !0),
						l[x],
					);
				},
				g = G(e.options, e.fetchOptions),
				S = async (d, p, P) => {
					if (h) return Promise.reject(e.signal.reason);
					if (p == null && d.pages.length) return Promise.resolve(d);
					let w = (() => {
							let F = {
								client: e.client,
								queryKey: e.queryKey,
								pageParam: p,
								direction: P ? "backward" : "forward",
								meta: e.options.meta,
							};
							return (m(F), F);
						})(),
						b = await g(w),
						{ maxPages: C } = e.options;
					return { pages: rt(d.pages, b, C, P), pageParams: rt(d.pageParams, p, C, P) };
				};
			if (i && n.length) {
				let d = i === "backward",
					p = d ? Rt : ot,
					P = { pages: n, pageParams: o };
				a = await S(P, p(r, P), d);
			} else {
				let d = t ?? n.length;
				do {
					let p = u === 0 ? (o[0] === void 0 ? r.initialPageParam : o[0]) : ot(r, a);
					if (u > 0 && p == null) break;
					((a = await S(a, p)), u++);
				} while (u < d);
			}
			return a;
		};
	e.options.persister
		? (e.fetchFn = () =>
				e.options.persister?.(
					c,
					{ client: e.client, queryKey: e.queryKey, meta: e.options.meta, signal: e.signal },
					s,
				))
		: (e.fetchFn = c);
};
/** @line 12 */
(t, e) => {
	let i = t.options,
		r = t.fetchOptions?.meta?.fetchMore?.direction,
		n = t.state.data?.pages || [],
		a = t.state.data?.pageParams || [],
		u = { pages: [], pageParams: [] },
		o = 0,
		h = async () => {
			let e = !1,
				h = A(t.options, t.fetchOptions),
				c = async (s, i, r) => {
					let n;
					if (e) return Promise.reject(t.signal.reason);
					if (null == i && s.pages.length) return Promise.resolve(s);
					let a =
							(k(
								(n = {
									client: t.client,
									queryKey: t.queryKey,
									pageParam: i,
									direction: r ? "backward" : "forward",
									meta: t.options.meta,
								}),
								() => t.signal,
								() => (e = !0),
								t[U],
							),
							n),
						u = await h(a),
						{ maxPages: o } = t.options;
					return { pages: F(s.pages, u, o, r), pageParams: F(s.pageParams, i, o, r) };
				};
			if (r && n.length) {
				let t = "backward" === r,
					e = t ? W : B,
					s = { pages: n, pageParams: a };
				u = await c(s, e(i, s), t);
			} else {
				let t = s ?? n.length;
				do {
					let t = 0 === o ? (void 0 === a[0] ? i.initialPageParam : a[0]) : B(i, u);
					if (o > 0 && null == t) break;
					((u = await c(u, t)), o++);
				} while (o < t);
			}
			return u;
		};
	t.options.persister
		? (t.fetchFn = () =>
				t.options.persister?.(
					h,
					{ client: t.client, queryKey: t.queryKey, meta: t.options.meta, signal: t.signal },
					e,
				))
		: (t.fetchFn = h);
};
/** @line 22 */
async () => {
	let cancelled = false;
	const signalContext = context;
	const addSignalProperty = (object) => {
		addConsumeAwareSignal(
			object,
			() => context.signal,
			() => (cancelled = true),
			signalContext[fetchSignal],
		);
	};
	const queryFn = ensureQueryFn(context.options, context.fetchOptions);
	const fetchPage = async (data, param, previous) => {
		if (cancelled) return Promise.reject(context.signal.reason);
		if (param == null && data.pages.length) return Promise.resolve(data);
		const createQueryFnContext = () => {
			const queryFnContext2 = {
				client: context.client,
				queryKey: context.queryKey,
				pageParam: param,
				direction: previous ? "backward" : "forward",
				meta: context.options.meta,
			};
			addSignalProperty(queryFnContext2);
			return queryFnContext2;
		};
		const queryFnContext = createQueryFnContext();
		const page = await queryFn(queryFnContext);
		const { maxPages } = context.options;
		return {
			pages: addToArray(data.pages, page, maxPages, previous),
			pageParams: addToArray(data.pageParams, param, maxPages, previous),
		};
	};
	if (direction && oldPages.length) {
		const previous = direction === "backward";
		const pageParamFn = previous ? getPreviousPageParam : getNextPageParam;
		const oldData = {
			pages: oldPages,
			pageParams: oldPageParams,
		};
		result = await fetchPage(oldData, pageParamFn(options, oldData), previous);
	} else {
		const remainingPages = pages ?? oldPages.length;
		do {
			const param =
				currentPage === 0
					? oldPageParams[0] === void 0
						? options.initialPageParam
						: oldPageParams[0]
					: getNextPageParam(options, result);
			if (currentPage > 0 && param == null) break;
			result = await fetchPage(result, param);
			currentPage++;
		} while (currentPage < remainingPages);
	}
	return result;
};
/** @line 22 */
async () => {
	let h = !1,
		l = e,
		m = (d) => {
			$(
				d,
				() => e.signal,
				() => (h = !0),
				l[x],
			);
		},
		g = G(e.options, e.fetchOptions),
		S = async (d, p, P) => {
			if (h) return Promise.reject(e.signal.reason);
			if (p == null && d.pages.length) return Promise.resolve(d);
			let w = (() => {
					let F = {
						client: e.client,
						queryKey: e.queryKey,
						pageParam: p,
						direction: P ? "backward" : "forward",
						meta: e.options.meta,
					};
					return (m(F), F);
				})(),
				b = await g(w),
				{ maxPages: C } = e.options;
			return { pages: rt(d.pages, b, C, P), pageParams: rt(d.pageParams, p, C, P) };
		};
	if (i && n.length) {
		let d = i === "backward",
			p = d ? Rt : ot,
			P = { pages: n, pageParams: o };
		a = await S(P, p(r, P), d);
	} else {
		let d = t ?? n.length;
		do {
			let p = u === 0 ? (o[0] === void 0 ? r.initialPageParam : o[0]) : ot(r, a);
			if (u > 0 && p == null) break;
			((a = await S(a, p)), u++);
		} while (u < d);
	}
	return a;
};
/** @line 22 */
async () => {
	let e = !1,
		h = A(t.options, t.fetchOptions),
		c = async (s, i, r) => {
			let n;
			if (e) return Promise.reject(t.signal.reason);
			if (null == i && s.pages.length) return Promise.resolve(s);
			let a =
					(k(
						(n = {
							client: t.client,
							queryKey: t.queryKey,
							pageParam: i,
							direction: r ? "backward" : "forward",
							meta: t.options.meta,
						}),
						() => t.signal,
						() => (e = !0),
						t[U],
					),
					n),
				u = await h(a),
				{ maxPages: o } = t.options;
			return { pages: F(s.pages, u, o, r), pageParams: F(s.pageParams, i, o, r) };
		};
	if (r && n.length) {
		let t = "backward" === r,
			e = t ? W : B,
			s = { pages: n, pageParams: a };
		u = await c(s, e(i, s), t);
	} else {
		let t = s ?? n.length;
		do {
			let t = 0 === o ? (void 0 === a[0] ? i.initialPageParam : a[0]) : B(i, u);
			if (o > 0 && null == t) break;
			((u = await c(u, t)), o++);
		} while (o < t);
	}
	return u;
};
/** @line 29 */
async (data, param, previous) => {
	if (cancelled) return Promise.reject(context.signal.reason);
	if (param == null && data.pages.length) return Promise.resolve(data);
	const createQueryFnContext = () => {
		const queryFnContext2 = {
			client: context.client,
			queryKey: context.queryKey,
			pageParam: param,
			direction: previous ? "backward" : "forward",
			meta: context.options.meta,
		};
		addSignalProperty(queryFnContext2);
		return queryFnContext2;
	};
	const queryFnContext = createQueryFnContext();
	const page = await queryFn(queryFnContext);
	const { maxPages } = context.options;
	return {
		pages: addToArray(data.pages, page, maxPages, previous),
		pageParams: addToArray(data.pageParams, param, maxPages, previous),
	};
};
/** @line 29 */
async (d, p, P) => {
	if (h) return Promise.reject(e.signal.reason);
	if (p == null && d.pages.length) return Promise.resolve(d);
	let w = (() => {
			let F = {
				client: e.client,
				queryKey: e.queryKey,
				pageParam: p,
				direction: P ? "backward" : "forward",
				meta: e.options.meta,
			};
			return (m(F), F);
		})(),
		b = await g(w),
		{ maxPages: C } = e.options;
	return { pages: rt(d.pages, b, C, P), pageParams: rt(d.pageParams, p, C, P) };
};
/** @line 29 */
async (s, i, r) => {
	let n;
	if (e) return Promise.reject(t.signal.reason);
	if (null == i && s.pages.length) return Promise.resolve(s);
	let a =
			(k(
				(n = {
					client: t.client,
					queryKey: t.queryKey,
					pageParam: i,
					direction: r ? "backward" : "forward",
					meta: t.options.meta,
				}),
				() => t.signal,
				() => (e = !0),
				t[U],
			),
			n),
		u = await h(a),
		{ maxPages: o } = t.options;
	return { pages: F(s.pages, u, o, r), pageParams: F(s.pageParams, i, o, r) };
};
/** @line 32 */
() => {
	const queryFnContext2 = {
		client: context.client,
		queryKey: context.queryKey,
		pageParam: param,
		direction: previous ? "backward" : "forward",
		meta: context.options.meta,
	};
	addSignalProperty(queryFnContext2);
	return queryFnContext2;
};
/** @line 32 */
() => {
	let F = {
		client: e.client,
		queryKey: e.queryKey,
		pageParam: p,
		direction: P ? "backward" : "forward",
		meta: e.options.meta,
	};
	return (m(F), F);
};
/** @line 87 */
(function getNextPageParam(options, { pages, pageParams }) {
	const lastIndex = pages.length - 1;
	return pages.length > 0
		? options.getNextPageParam(pages[lastIndex], pages, pageParams[lastIndex], pageParams)
		: void 0;
});
/**
 * @package @tanstack/query-core
 * @version 5.108.9
 * @source https://unpkg.com/@tanstack/query-core@5.108.9/build/modern/infiniteQueryObserver.js
 * @license MIT
 */
/** @line 106 */
({
	method(query, options) {
		const { state } = query;
		const parentResult = super.createResult(query, options);
		const { isFetching, isRefetching, isError, isRefetchError } = parentResult;
		const fetchDirection = state.fetchMeta?.fetchMore?.direction;
		const isFetchNextPageError = isError && fetchDirection === "forward";
		const isFetchingNextPage = isFetching && fetchDirection === "forward";
		const isFetchPreviousPageError = isError && fetchDirection === "backward";
		const isFetchingPreviousPage = isFetching && fetchDirection === "backward";
		return {
			...parentResult,
			fetchNextPage: this.fetchNextPage,
			fetchPreviousPage: this.fetchPreviousPage,
			hasNextPage: hasNextPage(options, state.data),
			hasPreviousPage: hasPreviousPage(options, state.data),
			isFetchNextPageError,
			isFetchingNextPage,
			isFetchPreviousPageError,
			isFetchingPreviousPage,
			isRefetchError: isRefetchError && !isFetchNextPageError && !isFetchPreviousPageError,
			isRefetching: isRefetching && !isFetchingNextPage && !isFetchingPreviousPage,
		};
	},
});
/** @line 106 */
({
	method(t, e) {
		let { state: s } = t,
			r = super.createResult(t, e),
			{ isFetching: i, isRefetching: n, isError: o, isRefetchError: a } = r,
			u = s.fetchMeta?.fetchMore?.direction,
			c = o && u === "forward",
			h = i && u === "forward",
			l = o && u === "backward",
			m = i && u === "backward";
		return {
			...r,
			fetchNextPage: this.fetchNextPage,
			fetchPreviousPage: this.fetchPreviousPage,
			hasNextPage: Et(e, s.data),
			hasPreviousPage: Ft(e, s.data),
			isFetchNextPageError: c,
			isFetchingNextPage: h,
			isFetchPreviousPageError: l,
			isFetchingPreviousPage: m,
			isRefetchError: a && !c && !l,
			isRefetching: n && !h && !m,
		};
	},
});
/**
 * @package @tanstack/query-core
 * @version 5.108.9
 * @source https://unpkg.com/@tanstack/query-core@5.108.9/build/modern/mutation.js
 * @license MIT
 */
/** @line 26 */
(class extends Object {
	#client;
	#mutationCache;
	#observers;
	constructor(config) {
		super();
		this.#client = config.client;
		this.mutationId = config.mutationId;
		this.#mutationCache = config.mutationCache;
		this.#observers = [];
		this.state = config.state || getDefaultState2();
		this.setOptions(config.options);
		this.scheduleGc();
	}
});
/** @line 26 */
(class extends Object {
	#e;
	#s;
	#t;
	constructor(t) {
		(super(),
			(this.#e = t.client),
			(this.mutationId = t.mutationId),
			(this.#s = t.mutationCache),
			(this.#t = []),
			(this.state = t.state || dt()),
			this.setOptions(t.options),
			this.scheduleGc());
	}
});
/** @line 26 */
(class extends Object {
	#l;
	#L;
	#H;
	constructor(t) {
		(super(),
			(this.#l = t.client),
			(this.mutationId = t.mutationId),
			(this.#L = t.mutationCache),
			(this.#H = []),
			(this.state = t.state || ty()),
			this.setOptions(t.options),
			this.scheduleGc());
	}
});
/** @line 58 */
(class {
	#observers;
	#mutationCache;
	static {
		({
			method(observer) {
				if (!this.#observers.includes(observer)) {
					this.#observers.push(observer);
					this.clearGcTimeout();
					this.#mutationCache.notify({
						type: "observerAdded",
						mutation: this,
						observer,
					});
				}
			},
		});
	}
});
/** @line 58 */
(class {
	#t;
	#s;
	static {
		({
			method(t) {
				this.#t.includes(t) ||
					(this.#t.push(t),
					this.clearGcTimeout(),
					this.#s.notify({ type: "observerAdded", mutation: this, observer: t }));
			},
		});
	}
});
/** @line 58 */
(class {
	#H;
	#L;
	static {
		({
			method(t) {
				this.#H.includes(t) ||
					(this.#H.push(t),
					this.clearGcTimeout(),
					this.#L.notify({ type: "observerAdded", mutation: this, observer: t }));
			},
		});
	}
});
/** @line 75 */
(class {
	#observers;
	#mutationCache;
	static {
		({
			method(observer) {
				this.#observers = this.#observers.filter((x) => x !== observer);
				if (this.#mutationCache.has(this)) this.scheduleGc();
				this.#mutationCache.notify({
					type: "observerRemoved",
					mutation: this,
					observer,
				});
			},
		});
	}
});
/** @line 75 */
(class {
	#t;
	#s;
	static {
		({
			method(t) {
				((this.#t = this.#t.filter((e) => e !== t)),
					this.#s.has(this) && this.scheduleGc(),
					this.#s.notify({ type: "observerRemoved", mutation: this, observer: t }));
			},
		});
	}
});
/** @line 75 */
(class {
	#H;
	#L;
	static {
		({
			method(t) {
				((this.#H = this.#H.filter((e) => e !== t)),
					this.#L.has(this) && this.scheduleGc(),
					this.#L.notify({ type: "observerRemoved", mutation: this, observer: t }));
			},
		});
	}
});
/** @line 144 */
(class {
	#dispatch;
	#client;
	#retryer;
	#mutationCache;
	static {
		({
			async method(variables) {
				const onContinue = () => {
					this.#dispatch({ type: "continue" });
				};
				const mutationFnContext = {
					client: this.#client,
					meta: this.options.meta,
					mutationKey: this.options.mutationKey,
				};
				const retryer = (this.#retryer = createRetryer({
					fn: () => {
						if (!this.options.mutationFn)
							return Promise.reject(/* @__PURE__ */ new Error("No mutationFn found"));
						return this.options.mutationFn(variables, mutationFnContext);
					},
					onFail: (failureCount, error) => {
						this.#dispatch({
							type: "failed",
							failureCount,
							error,
						});
					},
					onPause: () => {
						this.#dispatch({ type: "pause" });
					},
					onContinue,
					retry: this.options.retry ?? 0,
					retryDelay: this.options.retryDelay,
					networkMode: this.options.networkMode,
					canRun: () => this.#mutationCache.canRun(this),
				}));
				const restored = this.state.status === "pending";
				const isPaused = !retryer.canStart();
				try {
					if (restored) onContinue();
					else {
						this.#dispatch({
							type: "pending",
							variables,
							isPaused,
						});
						if (this.#mutationCache.config.onMutate)
							await this.#mutationCache.config.onMutate(variables, this, mutationFnContext);
						const context = await this.options.onMutate?.(variables, mutationFnContext);
						if (context !== this.state.context)
							this.#dispatch({
								type: "pending",
								context,
								variables,
								isPaused,
							});
					}
					if (this.state.isPaused && retryer.canStart()) onContinue();
					const data = await retryer.start();
					await this.#mutationCache.config.onSuccess?.(
						data,
						variables,
						this.state.context,
						this,
						mutationFnContext,
					);
					await this.options.onSuccess?.(data, variables, this.state.context, mutationFnContext);
					await this.#mutationCache.config.onSettled?.(
						data,
						null,
						this.state.variables,
						this.state.context,
						this,
						mutationFnContext,
					);
					await this.options.onSettled?.(
						data,
						null,
						variables,
						this.state.context,
						mutationFnContext,
					);
					this.#dispatch({
						type: "success",
						data,
					});
					return data;
				} catch (error) {
					try {
						await this.#mutationCache.config.onError?.(
							error,
							variables,
							this.state.context,
							this,
							mutationFnContext,
						);
					} catch (e) {
						Promise.reject(e);
					}
					try {
						await this.options.onError?.(error, variables, this.state.context, mutationFnContext);
					} catch (e) {
						Promise.reject(e);
					}
					try {
						await this.#mutationCache.config.onSettled?.(
							void 0,
							error,
							this.state.variables,
							this.state.context,
							this,
							mutationFnContext,
						);
					} catch (e) {
						Promise.reject(e);
					}
					try {
						await this.options.onSettled?.(
							void 0,
							error,
							variables,
							this.state.context,
							mutationFnContext,
						);
					} catch (e) {
						Promise.reject(e);
					}
					this.#dispatch({
						type: "error",
						error,
					});
					throw error;
				} finally {
					if (this.#retryer === retryer) this.#retryer = void 0;
					this.#mutationCache.runNext(this);
				}
			},
		});
	}
});
/** @line 144 */
(class {
	#i;
	#e;
	#r;
	#s;
	static {
		({
			async method(t) {
				let e = () => {
						this.#i({ type: "continue" });
					},
					s = { client: this.#e, meta: this.options.meta, mutationKey: this.options.mutationKey },
					r = (this.#r = J({
						fn: () =>
							this.options.mutationFn
								? this.options.mutationFn(t, s)
								: Promise.reject(new Error("No mutationFn found")),
						onFail: (o, a) => {
							this.#i({ type: "failed", failureCount: o, error: a });
						},
						onPause: () => {
							this.#i({ type: "pause" });
						},
						onContinue: e,
						retry: this.options.retry ?? 0,
						retryDelay: this.options.retryDelay,
						networkMode: this.options.networkMode,
						canRun: () => this.#s.canRun(this),
					})),
					i = this.state.status === "pending",
					n = !r.canStart();
				try {
					if (i) e();
					else {
						(this.#i({ type: "pending", variables: t, isPaused: n }),
							this.#s.config.onMutate && (await this.#s.config.onMutate(t, this, s)));
						let a = await this.options.onMutate?.(t, s);
						a !== this.state.context &&
							this.#i({ type: "pending", context: a, variables: t, isPaused: n });
					}
					this.state.isPaused && r.canStart() && e();
					let o = await r.start();
					return (
						await this.#s.config.onSuccess?.(o, t, this.state.context, this, s),
						await this.options.onSuccess?.(o, t, this.state.context, s),
						await this.#s.config.onSettled?.(
							o,
							null,
							this.state.variables,
							this.state.context,
							this,
							s,
						),
						await this.options.onSettled?.(o, null, t, this.state.context, s),
						this.#i({ type: "success", data: o }),
						o
					);
				} catch (o) {
					try {
						await this.#s.config.onError?.(o, t, this.state.context, this, s);
					} catch (a) {
						Promise.reject(a);
					}
					try {
						await this.options.onError?.(o, t, this.state.context, s);
					} catch (a) {
						Promise.reject(a);
					}
					try {
						await this.#s.config.onSettled?.(
							void 0,
							o,
							this.state.variables,
							this.state.context,
							this,
							s,
						);
					} catch (a) {
						Promise.reject(a);
					}
					try {
						await this.options.onSettled?.(void 0, o, t, this.state.context, s);
					} catch (a) {
						Promise.reject(a);
					}
					throw (this.#i({ type: "error", error: o }), o);
				} finally {
					(this.#r === r && (this.#r = void 0), this.#s.runNext(this));
				}
			},
		});
	}
});
/** @line 144 */
(class {
	#m;
	#l;
	#d;
	#L;
	static {
		({
			async method(t) {
				let e = () => {
						this.#m({ type: "continue" });
					},
					s = { client: this.#l, meta: this.options.meta, mutationKey: this.options.mutationKey },
					i = (this.#d = ti({
						fn: () =>
							this.options.mutationFn
								? this.options.mutationFn(t, s)
								: Promise.reject(Error("No mutationFn found")),
						onFail: (t, e) => {
							this.#m({ type: "failed", failureCount: t, error: e });
						},
						onPause: () => {
							this.#m({ type: "pause" });
						},
						onContinue: e,
						retry: this.options.retry ?? 0,
						retryDelay: this.options.retryDelay,
						networkMode: this.options.networkMode,
						canRun: () => this.#L.canRun(this),
					})),
					r = "pending" === this.state.status,
					n = !i.canStart();
				try {
					if (r) e();
					else {
						(this.#m({ type: "pending", variables: t, isPaused: n }),
							this.#L.config.onMutate && (await this.#L.config.onMutate(t, this, s)));
						let e = await this.options.onMutate?.(t, s);
						e !== this.state.context &&
							this.#m({ type: "pending", context: e, variables: t, isPaused: n });
					}
					this.state.isPaused && i.canStart() && e();
					let a = await i.start();
					return (
						await this.#L.config.onSuccess?.(a, t, this.state.context, this, s),
						await this.options.onSuccess?.(a, t, this.state.context, s),
						await this.#L.config.onSettled?.(
							a,
							null,
							this.state.variables,
							this.state.context,
							this,
							s,
						),
						await this.options.onSettled?.(a, null, t, this.state.context, s),
						this.#m({ type: "success", data: a }),
						a
					);
				} catch (e) {
					try {
						await this.#L.config.onError?.(e, t, this.state.context, this, s);
					} catch (t) {
						Promise.reject(t);
					}
					try {
						await this.options.onError?.(e, t, this.state.context, s);
					} catch (t) {
						Promise.reject(t);
					}
					try {
						await this.#L.config.onSettled?.(
							void 0,
							e,
							this.state.variables,
							this.state.context,
							this,
							s,
						);
					} catch (t) {
						Promise.reject(t);
					}
					try {
						await this.options.onSettled?.(void 0, e, t, this.state.context, s);
					} catch (t) {
						Promise.reject(t);
					}
					throw (this.#m({ type: "error", error: e }), e);
				} finally {
					(this.#d === i && (this.#d = void 0), this.#L.runNext(this));
				}
			},
		});
	}
});
/** @line 235 */
(class {
	#observers;
	#mutationCache;
	static {
		({
			method(action) {
				const reducer = (state) => {
					switch (action.type) {
						case "failed":
							return {
								...state,
								failureCount: action.failureCount,
								failureReason: action.error,
							};
						case "pause":
							return {
								...state,
								isPaused: true,
							};
						case "continue":
							return {
								...state,
								isPaused: false,
							};
						case "pending":
							return {
								...state,
								context: action.context,
								data: void 0,
								failureCount: 0,
								failureReason: null,
								error: null,
								isPaused: action.isPaused,
								status: "pending",
								variables: action.variables,
								submittedAt: Date.now(),
							};
						case "success":
							return {
								...state,
								data: action.data,
								failureCount: 0,
								failureReason: null,
								error: null,
								status: "success",
								isPaused: false,
							};
						case "error":
							return {
								...state,
								data: void 0,
								error: action.error,
								failureCount: state.failureCount + 1,
								failureReason: action.error,
								isPaused: false,
								status: "error",
							};
					}
				};
				this.state = reducer(this.state);
				notifyManager.batch(() => {
					this.#observers.forEach((observer) => {
						observer.onMutationUpdate(action);
					});
					this.#mutationCache.notify({
						mutation: this,
						type: "updated",
						action,
					});
				});
			},
		});
	}
});
/** @line 235 */
(class {
	#t;
	#s;
	static {
		({
			method(t) {
				let e = (s) => {
					switch (t.type) {
						case "failed":
							return { ...s, failureCount: t.failureCount, failureReason: t.error };
						case "pause":
							return { ...s, isPaused: !0 };
						case "continue":
							return { ...s, isPaused: !1 };
						case "pending":
							return {
								...s,
								context: t.context,
								data: void 0,
								failureCount: 0,
								failureReason: null,
								error: null,
								isPaused: t.isPaused,
								status: "pending",
								variables: t.variables,
								submittedAt: Date.now(),
							};
						case "success":
							return {
								...s,
								data: t.data,
								failureCount: 0,
								failureReason: null,
								error: null,
								status: "success",
								isPaused: !1,
							};
						case "error":
							return {
								...s,
								data: void 0,
								error: t.error,
								failureCount: s.failureCount + 1,
								failureReason: t.error,
								isPaused: !1,
								status: "error",
							};
					}
				};
				((this.state = e(this.state)),
					f.batch(() => {
						(this.#t.forEach((s) => {
							s.onMutationUpdate(t);
						}),
							this.#s.notify({ mutation: this, type: "updated", action: t }));
					}));
			},
		});
	}
});
/** @line 236 */
(state) => {
	switch (action.type) {
		case "failed":
			return {
				...state,
				failureCount: action.failureCount,
				failureReason: action.error,
			};
		case "pause":
			return {
				...state,
				isPaused: true,
			};
		case "continue":
			return {
				...state,
				isPaused: false,
			};
		case "pending":
			return {
				...state,
				context: action.context,
				data: void 0,
				failureCount: 0,
				failureReason: null,
				error: null,
				isPaused: action.isPaused,
				status: "pending",
				variables: action.variables,
				submittedAt: Date.now(),
			};
		case "success":
			return {
				...state,
				data: action.data,
				failureCount: 0,
				failureReason: null,
				error: null,
				status: "success",
				isPaused: false,
			};
		case "error":
			return {
				...state,
				data: void 0,
				error: action.error,
				failureCount: state.failureCount + 1,
				failureReason: action.error,
				isPaused: false,
				status: "error",
			};
	}
};
/** @line 236 */
(s) => {
	switch (t.type) {
		case "failed":
			return { ...s, failureCount: t.failureCount, failureReason: t.error };
		case "pause":
			return { ...s, isPaused: !0 };
		case "continue":
			return { ...s, isPaused: !1 };
		case "pending":
			return {
				...s,
				context: t.context,
				data: void 0,
				failureCount: 0,
				failureReason: null,
				error: null,
				isPaused: t.isPaused,
				status: "pending",
				variables: t.variables,
				submittedAt: Date.now(),
			};
		case "success":
			return {
				...s,
				data: t.data,
				failureCount: 0,
				failureReason: null,
				error: null,
				status: "success",
				isPaused: !1,
			};
		case "error":
			return {
				...s,
				data: void 0,
				error: t.error,
				failureCount: s.failureCount + 1,
				failureReason: t.error,
				isPaused: !1,
				status: "error",
			};
	}
};
/** @line 284 */
(class {
	#observers;
	#mutationCache;
	static {
		() => {
			this.#observers.forEach((observer) => {
				observer.onMutationUpdate(action);
			});
			this.#mutationCache.notify({
				mutation: this,
				type: "updated",
				action,
			});
		};
	}
});
/** @line 284 */
(class {
	#t;
	#s;
	static {
		() => {
			(this.#t.forEach((s) => {
				s.onMutationUpdate(t);
			}),
				this.#s.notify({ mutation: this, type: "updated", action: t }));
		};
	}
});
/** @line 284 */
(class {
	#H;
	#L;
	static {
		() => {
			(this.#H.forEach((e) => {
				e.onMutationUpdate(t);
			}),
				this.#L.notify({ mutation: this, type: "updated", action: t }));
		};
	}
});
/** @line 300 */
(function getDefaultState2() {
	return {
		context: void 0,
		data: void 0,
		error: null,
		failureCount: 0,
		failureReason: null,
		isPaused: false,
		status: "idle",
		variables: void 0,
		submittedAt: 0,
	};
});
/** @line 300 */
(function dt() {
	return {
		context: void 0,
		data: void 0,
		error: null,
		failureCount: 0,
		failureReason: null,
		isPaused: !1,
		status: "idle",
		variables: void 0,
		submittedAt: 0,
	};
});
/**
 * @package @tanstack/query-core
 * @version 5.108.9
 * @source https://unpkg.com/@tanstack/query-core@5.108.9/build/modern/mutationCache.js
 * @license MIT
 */
/** @line 23 */
(class extends Object {
	#mutations;
	#scopes;
	#mutationId;
	constructor(config = {}) {
		super();
		this.config = config;
		this.#mutations = /* @__PURE__ */ new Set();
		this.#scopes = /* @__PURE__ */ new Map();
		this.#mutationId = 0;
	}
});
/** @line 39 */
(class {
	#mutationId;
	static {
		({
			method(client, options, state) {
				const mutation = new Mutation({
					client,
					mutationCache: this,
					mutationId: ++this.#mutationId,
					options: client.defaultMutationOptions(options),
					state,
				});
				this.add(mutation);
				return mutation;
			},
		});
	}
});
/** @line 39 */
(class {
	#s;
	static {
		({
			method(t, e, s) {
				let r = new X({
					client: t,
					mutationCache: this,
					mutationId: ++this.#s,
					options: t.defaultMutationOptions(e),
					state: s,
				});
				return (this.add(r), r);
			},
		});
	}
});
/** @line 39 */
(class {
	#N;
	static {
		({
			method(t, e, s) {
				let i = new tp({
					client: t,
					mutationCache: this,
					mutationId: ++this.#N,
					options: t.defaultMutationOptions(e),
					state: s,
				});
				return (this.add(i), i);
			},
		});
	}
});
/** @line 55 */
(class {
	#mutations;
	#scopes;
	static {
		({
			method(mutation) {
				this.#mutations.add(mutation);
				const scope = scopeFor(mutation);
				if (typeof scope === "string") {
					const scopedMutations = this.#scopes.get(scope);
					if (scopedMutations) scopedMutations.push(mutation);
					else this.#scopes.set(scope, [mutation]);
				}
				this.notify({
					type: "added",
					mutation,
				});
			},
		});
	}
});
/** @line 55 */
(class {
	#e;
	#t;
	static {
		({
			method(t) {
				this.#e.add(t);
				let e = Y(t);
				if (typeof e == "string") {
					let s = this.#t.get(e);
					s ? s.push(t) : this.#t.set(e, [t]);
				}
				this.notify({ type: "added", mutation: t });
			},
		});
	}
});
/** @line 55 */
(class {
	#G;
	#_;
	static {
		({
			method(t) {
				this.#G.add(t);
				let e = tv(t);
				if ("string" == typeof e) {
					let s = this.#_.get(e);
					s ? s.push(t) : this.#_.set(e, [t]);
				}
				this.notify({ type: "added", mutation: t });
			},
		});
	}
});
/** @line 73 */
(class {
	#mutations;
	#scopes;
	static {
		({
			method(mutation) {
				if (this.#mutations.delete(mutation)) {
					mutation.destroy();
					const scope = scopeFor(mutation);
					if (typeof scope === "string") {
						const scopedMutations = this.#scopes.get(scope);
						if (scopedMutations) {
							if (scopedMutations.length > 1) {
								const index = scopedMutations.indexOf(mutation);
								if (index !== -1) scopedMutations.splice(index, 1);
							} else if (scopedMutations[0] === mutation) this.#scopes.delete(scope);
						}
					}
				}
				this.notify({
					type: "removed",
					mutation,
				});
			},
		});
	}
});
/** @line 73 */
(class {
	#e;
	#t;
	static {
		({
			method(t) {
				if (this.#e.delete(t)) {
					t.destroy();
					let e = Y(t);
					if (typeof e == "string") {
						let s = this.#t.get(e);
						if (s)
							if (s.length > 1) {
								let r = s.indexOf(t);
								r !== -1 && s.splice(r, 1);
							} else s[0] === t && this.#t.delete(e);
					}
				}
				this.notify({ type: "removed", mutation: t });
			},
		});
	}
});
/** @line 73 */
(class {
	#G;
	#_;
	static {
		({
			method(t) {
				if (this.#G.delete(t)) {
					t.destroy();
					let e = tv(t);
					if ("string" == typeof e) {
						let s = this.#_.get(e);
						if (s)
							if (s.length > 1) {
								let e = s.indexOf(t);
								-1 !== e && s.splice(e, 1);
							} else s[0] === t && this.#_.delete(e);
					}
				}
				this.notify({ type: "removed", mutation: t });
			},
		});
	}
});
/** @line 108 */
(class {
	#scopes;
	static {
		({
			method(mutation) {
				const scope = scopeFor(mutation);
				if (typeof scope === "string") {
					const firstPendingMutation = this.#scopes
						.get(scope)
						?.find((m) => m.state.status === "pending");
					return !firstPendingMutation || firstPendingMutation === mutation;
				} else return true;
			},
		});
	}
});
/** @line 108 */
(class {
	#t;
	static {
		({
			method(t) {
				let e = Y(t);
				if (typeof e == "string") {
					let s = this.#t.get(e)?.find((r) => r.state.status === "pending");
					return !s || s === t;
				} else return !0;
			},
		});
	}
});
/** @line 108 */
(class {
	#_;
	static {
		({
			method(t) {
				let e = tv(t);
				if ("string" != typeof e) return !0;
				{
					let s = this.#_.get(e)?.find((t) => "pending" === t.state.status);
					return !s || s === t;
				}
			},
		});
	}
});
/** @line 122 */
(class {
	#scopes;
	static {
		({
			method(mutation) {
				const scope = scopeFor(mutation);
				if (typeof scope === "string")
					return (
						this.#scopes
							.get(scope)
							?.find((m) => m !== mutation && m.state.isPaused)
							?.continue() ?? Promise.resolve()
					);
				else return Promise.resolve();
			},
		});
	}
});
/** @line 122 */
(class {
	#t;
	static {
		({
			method(t) {
				let e = Y(t);
				return typeof e == "string"
					? (this.#t
							.get(e)
							?.find((s) => s !== t && s.state.isPaused)
							?.continue() ?? Promise.resolve())
					: Promise.resolve();
			},
		});
	}
});
/** @line 122 */
(class {
	#_;
	static {
		({
			method(t) {
				let e = tv(t);
				return "string" == typeof e
					? (this.#_.get(e)
							?.find((e) => e !== t && e.state.isPaused)
							?.continue() ?? Promise.resolve())
					: Promise.resolve();
			},
		});
	}
});
/** @line 137 */
(class {
	#mutations;
	#scopes;
	static {
		({
			method() {
				notifyManager.batch(() => {
					const mutations = this.getAll();
					this.#mutations.clear();
					this.#scopes.clear();
					mutations.forEach((mutation) => mutation.destroy());
					mutations.forEach((mutation) => {
						this.notify({
							type: "removed",
							mutation,
						});
					});
				});
			},
		});
	}
});
/** @line 137 */
(class {
	#e;
	#t;
	static {
		({
			method() {
				f.batch(() => {
					let t = this.getAll();
					(this.#e.clear(),
						this.#t.clear(),
						t.forEach((e) => e.destroy()),
						t.forEach((e) => {
							this.notify({ type: "removed", mutation: e });
						}));
				});
			},
		});
	}
});
/** @line 137 */
(class {
	#G;
	#_;
	static {
		({
			method() {
				J.batch(() => {
					let t = this.getAll();
					(this.#G.clear(),
						this.#_.clear(),
						t.forEach((t) => t.destroy()),
						t.forEach((t) => {
							this.notify({ type: "removed", mutation: t });
						}));
				});
			},
		});
	}
});
/** @line 138 */
(class {
	#mutations;
	#scopes;
	static {
		() => {
			const mutations = this.getAll();
			this.#mutations.clear();
			this.#scopes.clear();
			mutations.forEach((mutation) => mutation.destroy());
			mutations.forEach((mutation) => {
				this.notify({
					type: "removed",
					mutation,
				});
			});
		};
	}
});
/** @line 138 */
(class {
	#e;
	#t;
	static {
		() => {
			let t = this.getAll();
			(this.#e.clear(),
				this.#t.clear(),
				t.forEach((e) => e.destroy()),
				t.forEach((e) => {
					this.notify({ type: "removed", mutation: e });
				}));
		};
	}
});
/** @line 138 */
(class {
	#G;
	#_;
	static {
		() => {
			let t = this.getAll();
			(this.#G.clear(),
				this.#_.clear(),
				t.forEach((t) => t.destroy()),
				t.forEach((t) => {
					this.notify({ type: "removed", mutation: t });
				}));
		};
	}
});
/** @line 226 */
({
	method() {
		const pausedMutations = this.getAll().filter((x) => x.state.isPaused);
		return notifyManager.batch(() =>
			Promise.all(pausedMutations.map((mutation) => mutation.continue().catch(noop))),
		);
	},
});
/**
 * @package @tanstack/query-core
 * @version 5.108.9
 * @source https://unpkg.com/@tanstack/query-core@5.108.9/build/modern/mutationObserver.js
 * @license MIT
 */
/** @line 57 */
(class {
	#client;
	#currentMutation;
	static {
		({
			method(options) {
				const prevOptions = this.options;
				this.options = this.#client.defaultMutationOptions(options);
				if (prevOptions && !shallowEqualObjects(this.options, prevOptions))
					this.#client.getMutationCache().notify({
						type: "observerOptionsUpdated",
						mutation: this.#currentMutation,
						observer: this,
					});
				if (
					prevOptions?.mutationKey &&
					this.options.mutationKey &&
					hashKey(prevOptions.mutationKey) !== hashKey(this.options.mutationKey)
				)
					this.reset();
				else if (this.#currentMutation?.state.status === "pending")
					this.#currentMutation.setOptions(this.options);
			},
		});
	}
});
/** @line 57 */
(class {
	#e;
	#s;
	static {
		({
			method(t) {
				let e = this.options;
				((this.options = this.#e.defaultMutationOptions(t)),
					e &&
						!T(this.options, e) &&
						this.#e
							.getMutationCache()
							.notify({ type: "observerOptionsUpdated", mutation: this.#s, observer: this }),
					e?.mutationKey &&
					this.options.mutationKey &&
					R(e.mutationKey) !== R(this.options.mutationKey)
						? this.reset()
						: this.#s?.state.status === "pending" && this.#s.setOptions(this.options));
			},
		});
	}
});
/** @line 57 */
(class {
	#l;
	#z;
	static {
		({
			method(t) {
				let e = this.options;
				((this.options = this.#l.defaultMutationOptions(t)),
					e &&
						!w(this.options, e) &&
						this.#l
							.getMutationCache()
							.notify({ type: "observerOptionsUpdated", mutation: this.#z, observer: this }),
					e?.mutationKey &&
					this.options.mutationKey &&
					R(e.mutationKey) !== R(this.options.mutationKey)
						? this.reset()
						: this.#z?.state.status === "pending" && this.#z.setOptions(this.options));
			},
		});
	}
});
/** @line 136 */
(class {
	#mutateOptions;
	#currentMutation;
	#client;
	static {
		({
			method(variables, options) {
				this.#mutateOptions = options;
				this.#currentMutation?.removeObserver(this);
				this.#currentMutation = this.#client.getMutationCache().build(this.#client, this.options);
				this.#currentMutation.addObserver(this);
				return this.#currentMutation.execute(variables);
			},
		});
	}
});
/** @line 136 */
(class {
	#r;
	#s;
	#e;
	static {
		({
			method(t, e) {
				return (
					(this.#r = e),
					this.#s?.removeObserver(this),
					(this.#s = this.#e.getMutationCache().build(this.#e, this.options)),
					this.#s.addObserver(this),
					this.#s.execute(t)
				);
			},
		});
	}
});
/** @line 136 */
(class {
	#B;
	#z;
	#l;
	static {
		({
			method(t, e) {
				return (
					(this.#B = e),
					this.#z?.removeObserver(this),
					(this.#z = this.#l.getMutationCache().build(this.#l, this.options)),
					this.#z.addObserver(this),
					this.#z.execute(t)
				);
			},
		});
	}
});
/** @line 143 */
(class {
	#currentMutation;
	#currentResult;
	static {
		({
			method() {
				const state = this.#currentMutation?.state ?? getDefaultState2();
				this.#currentResult = {
					...state,
					isPending: state.status === "pending",
					isSuccess: state.status === "success",
					isError: state.status === "error",
					isIdle: state.status === "idle",
					mutate: this.mutate,
					reset: this.reset,
				};
			},
		});
	}
});
/** @line 143 */
(class {
	#s;
	#t;
	static {
		({
			method() {
				let t = this.#s?.state ?? dt();
				this.#t = {
					...t,
					isPending: t.status === "pending",
					isSuccess: t.status === "success",
					isError: t.status === "error",
					isIdle: t.status === "idle",
					mutate: this.mutate,
					reset: this.reset,
				};
			},
		});
	}
});
/** @line 155 */
(class {
	#mutateOptions;
	#currentResult;
	#client;
	static {
		({
			method(action) {
				notifyManager.batch(() => {
					const mutateOptions = this.#mutateOptions;
					if (mutateOptions && this.hasListeners()) {
						const variables = this.#currentResult.variables;
						const onMutateResult = this.#currentResult.context;
						const context = {
							client: this.#client,
							meta: this.options.meta,
							mutationKey: this.options.mutationKey,
						};
						if (action?.type === "success") {
							try {
								mutateOptions.onSuccess?.(action.data, variables, onMutateResult, context);
							} catch (e) {
								Promise.reject(e);
							}
							try {
								mutateOptions.onSettled?.(action.data, null, variables, onMutateResult, context);
							} catch (e) {
								Promise.reject(e);
							}
						} else if (action?.type === "error") {
							try {
								mutateOptions.onError?.(action.error, variables, onMutateResult, context);
							} catch (e) {
								Promise.reject(e);
							}
							try {
								mutateOptions.onSettled?.(void 0, action.error, variables, onMutateResult, context);
							} catch (e) {
								Promise.reject(e);
							}
						}
					}
					this.listeners.forEach((listener) => {
						listener(this.#currentResult);
					});
				});
			},
		});
	}
});
/** @line 155 */
(class {
	#r;
	#t;
	#e;
	static {
		({
			method(t) {
				f.batch(() => {
					let e = this.#r;
					if (e && this.hasListeners()) {
						let s = this.#t.variables,
							r = this.#t.context,
							i = {
								client: this.#e,
								meta: this.options.meta,
								mutationKey: this.options.mutationKey,
							};
						if (t?.type === "success") {
							try {
								e.onSuccess?.(t.data, s, r, i);
							} catch (n) {
								Promise.reject(n);
							}
							try {
								e.onSettled?.(t.data, null, s, r, i);
							} catch (n) {
								Promise.reject(n);
							}
						} else if (t?.type === "error") {
							try {
								e.onError?.(t.error, s, r, i);
							} catch (n) {
								Promise.reject(n);
							}
							try {
								e.onSettled?.(void 0, t.error, s, r, i);
							} catch (n) {
								Promise.reject(n);
							}
						}
					}
					this.listeners.forEach((s) => {
						s(this.#t);
					});
				});
			},
		});
	}
});
/** @line 156 */
(class {
	#mutateOptions;
	#currentResult;
	#client;
	static {
		() => {
			const mutateOptions = this.#mutateOptions;
			if (mutateOptions && this.hasListeners()) {
				const variables = this.#currentResult.variables;
				const onMutateResult = this.#currentResult.context;
				const context = {
					client: this.#client,
					meta: this.options.meta,
					mutationKey: this.options.mutationKey,
				};
				if (action?.type === "success") {
					try {
						mutateOptions.onSuccess?.(action.data, variables, onMutateResult, context);
					} catch (e) {
						Promise.reject(e);
					}
					try {
						mutateOptions.onSettled?.(action.data, null, variables, onMutateResult, context);
					} catch (e) {
						Promise.reject(e);
					}
				} else if (action?.type === "error") {
					try {
						mutateOptions.onError?.(action.error, variables, onMutateResult, context);
					} catch (e) {
						Promise.reject(e);
					}
					try {
						mutateOptions.onSettled?.(void 0, action.error, variables, onMutateResult, context);
					} catch (e) {
						Promise.reject(e);
					}
				}
			}
			this.listeners.forEach((listener) => {
				listener(this.#currentResult);
			});
		};
	}
});
/** @line 156 */
(class {
	#r;
	#t;
	#e;
	static {
		() => {
			let e = this.#r;
			if (e && this.hasListeners()) {
				let s = this.#t.variables,
					r = this.#t.context,
					i = { client: this.#e, meta: this.options.meta, mutationKey: this.options.mutationKey };
				if (t?.type === "success") {
					try {
						e.onSuccess?.(t.data, s, r, i);
					} catch (n) {
						Promise.reject(n);
					}
					try {
						e.onSettled?.(t.data, null, s, r, i);
					} catch (n) {
						Promise.reject(n);
					}
				} else if (t?.type === "error") {
					try {
						e.onError?.(t.error, s, r, i);
					} catch (n) {
						Promise.reject(n);
					}
					try {
						e.onSettled?.(void 0, t.error, s, r, i);
					} catch (n) {
						Promise.reject(n);
					}
				}
			}
			this.listeners.forEach((s) => {
				s(this.#t);
			});
		};
	}
});
/** @line 156 */
(class {
	#B;
	#O;
	#l;
	static {
		() => {
			let e = this.#B;
			if (e && this.hasListeners()) {
				let s = this.#O.variables,
					i = this.#O.context,
					r = { client: this.#l, meta: this.options.meta, mutationKey: this.options.mutationKey };
				if (t?.type === "success") {
					try {
						e.onSuccess?.(t.data, s, i, r);
					} catch (t) {
						Promise.reject(t);
					}
					try {
						e.onSettled?.(t.data, null, s, i, r);
					} catch (t) {
						Promise.reject(t);
					}
				} else if (t?.type === "error") {
					try {
						e.onError?.(t.error, s, i, r);
					} catch (t) {
						Promise.reject(t);
					}
					try {
						e.onSettled?.(void 0, t.error, s, i, r);
					} catch (t) {
						Promise.reject(t);
					}
				}
			}
			this.listeners.forEach((t) => {
				t(this.#O);
			});
		};
	}
});
/**
 * @package @tanstack/query-core
 * @version 5.108.9
 * @source https://unpkg.com/@tanstack/query-core@5.108.9/build/modern/notifyManager.js
 * @license MIT
 */
/** @line 13 */
(function createNotifyManager() {
	let queue = [];
	let transactions = 0;
	let notifyFn = (callback) => {
		callback();
	};
	let batchNotifyFn = (callback) => {
		callback();
	};
	let scheduleFn = defaultScheduler;
	const schedule = (callback) => {
		if (transactions) queue.push(callback);
		else
			scheduleFn(() => {
				notifyFn(callback);
			});
	};
	const flush = () => {
		const originalQueue = queue;
		queue = [];
		if (originalQueue.length)
			scheduleFn(() => {
				batchNotifyFn(() => {
					originalQueue.forEach((callback) => {
						notifyFn(callback);
					});
				});
			});
	};
	return {
		/**
		 * Batches all updates scheduled inside the passed callback.
		 * This is mainly used internally to optimize query client updating.
		 * Batches can be nested; the queue is only flushed once the outermost `batch` call finishes.
		 * The return value of `callback` is passed through.
		 * @param callback - The function to run in the batch.
		 * @returns The return value of `callback`.
		 */
		batch: (callback) => {
			let result;
			transactions++;
			try {
				result = callback();
			} finally {
				transactions--;
				if (!transactions) flush();
			}
			return result;
		},
		/**
		 * All calls to the wrapped function will be batched.
		 * @param callback - The function to wrap.
		 * @returns A function that schedules a call to `callback` with the given arguments.
		 */
		batchCalls: (callback) => {
			return (...args) => {
				schedule(() => {
					callback(...args);
				});
			};
		},
		/**
		 * Schedules a function to be run on the next batch.
		 * By default, the batch is run with a `setTimeout`, but this can be configured via `setScheduler`.
		 */
		schedule,
		/**
		 * Use this method to set a custom notify function.
		 * This can be used to for example wrap notifications with `React.act` while running tests.
		 * @param fn - Receives each notification callback and must call it.
		 */
		setNotifyFunction: (fn) => {
			notifyFn = fn;
		},
		/**
		 * Use this method to set a custom function to batch notifications together into a single tick.
		 * Framework adapters use this to plug in their own batching primitive, so that a single query
		 * update only triggers one re-render instead of one per subscriber.
		 * @param fn - Receives a function that runs a batch of notifications and must call it.
		 * @example
		 * ```ts
		 * import { notifyManager } from '@tanstack/query-core'
		 * import { batch } from 'solid-js'
		 *
		 * notifyManager.setBatchNotifyFunction(batch)
		 * ```
		 */
		setBatchNotifyFunction: (fn) => {
			batchNotifyFn = fn;
		},
		/**
		 * Configures a custom callback that schedules when the next batch runs.
		 * The default behavior is `setTimeout(callback, 0)`.
		 * @param fn - Receives a callback that runs the next batch, and schedules it.
		 * @example
		 * ```ts
		 * import { notifyManager } from '@tanstack/query-core'
		 *
		 * // Schedule batches in the next microtask
		 * notifyManager.setScheduler(queueMicrotask)
		 *
		 * // Schedule batches before the next frame is rendered
		 * notifyManager.setScheduler(requestAnimationFrame)
		 *
		 * // Schedule batches some time in the future
		 * notifyManager.setScheduler((cb) => setTimeout(cb, 10))
		 * ```
		 */
		setScheduler: (fn) => {
			scheduleFn = fn;
		},
	};
});
/** @line 13 */
(function ee() {
	let t = [],
		e = 0,
		s = (a) => {
			a();
		},
		r = (a) => {
			a();
		},
		i = ut,
		n = (a) => {
			e
				? t.push(a)
				: i(() => {
						s(a);
					});
		},
		o = () => {
			let a = t;
			((t = []),
				a.length &&
					i(() => {
						r(() => {
							a.forEach((u) => {
								s(u);
							});
						});
					}));
		};
	return {
		batch: (a) => {
			let u;
			e++;
			try {
				u = a();
			} finally {
				(e--, e || o());
			}
			return u;
		},
		batchCalls:
			(a) =>
			(...u) => {
				n(() => {
					a(...u);
				});
			},
		schedule: n,
		setNotifyFunction: (a) => {
			s = a;
		},
		setBatchNotifyFunction: (a) => {
			r = a;
		},
		setScheduler: (a) => {
			i = a;
		},
	};
});
/** @line 29 */
() => {
	const originalQueue = queue;
	queue = [];
	if (originalQueue.length)
		scheduleFn(() => {
			batchNotifyFn(() => {
				originalQueue.forEach((callback) => {
					notifyFn(callback);
				});
			});
		});
};
/** @line 29 */
() => {
	let a = t;
	((t = []),
		a.length &&
			i(() => {
				r(() => {
					a.forEach((u) => {
						s(u);
					});
				});
			}));
};
/** @line 49 */
(callback) => {
	let result;
	transactions++;
	try {
		result = callback();
	} finally {
		transactions--;
		if (!transactions) flush();
	}
	return result;
};
/** @line 49 */
(a) => {
	let u;
	e++;
	try {
		u = a();
	} finally {
		(e--, e || o());
	}
	return u;
};
/** @line 49 */
(n) => {
	let a;
	e++;
	try {
		a = n();
	} finally {
		let n;
		--e ||
			((n = t),
			(t = []),
			n.length &&
				r(() => {
					i(() => {
						n.forEach((t) => {
							s(t);
						});
					});
				}));
	}
	return a;
};
/** @line 136 */
(function subscribeToSnapshot(subscribe, onStoreChange) {
	let queued = false;
	let active = true;
	const notify = notifyManager.batchCalls(() => {
		queued = false;
		if (active) onStoreChange();
	});
	const unsubscribe = subscribe(() => {
		if (!queued) {
			queued = true;
			notify();
		}
	});
	return () => {
		active = false;
		unsubscribe();
	};
});
/** @line 136 */
(function Dt(t, e) {
	let s = !1,
		r = !0,
		i = f.batchCalls(() => {
			((s = !1), r && e());
		}),
		n = t(() => {
			s || ((s = !0), i());
		});
	return () => {
		((r = !1), n());
	};
});
/**
 * @package @tanstack/query-core
 * @version 5.108.9
 * @source https://unpkg.com/@tanstack/query-core@5.108.9/build/modern/onlineManager.js
 * @license MIT
 */
/** @line 16 */
(class extends Object {
	#setup;
	constructor() {
		super();
		this.#setup = (onOnline) => {
			if (typeof window !== "undefined" && window.addEventListener) {
				const onlineListener = () => onOnline(true);
				const offlineListener = () => onOnline(false);
				window.addEventListener("online", onlineListener, false);
				window.addEventListener("offline", offlineListener, false);
				return () => {
					window.removeEventListener("online", onlineListener);
					window.removeEventListener("offline", offlineListener);
				};
			}
		};
	}
});
/** @line 16 */
(class extends Object {
	#s;
	constructor() {
		(super(),
			(this.#s = (t) => {
				if (typeof window < "u" && window.addEventListener) {
					let e = () => t(!0),
						s = () => t(!1);
					return (
						window.addEventListener("online", e, !1),
						window.addEventListener("offline", s, !1),
						() => {
							(window.removeEventListener("online", e), window.removeEventListener("offline", s));
						}
					);
				}
			}));
	}
});
/** @line 16 */
(class extends Object {
	#s;
	constructor() {
		(super(),
			(this.#s = (t) => {
				if ("u" > typeof window && window.addEventListener) {
					let e = () => t(!0),
						s = () => t(!1);
					return (
						window.addEventListener("online", e, !1),
						window.addEventListener("offline", s, !1),
						() => {
							(window.removeEventListener("online", e), window.removeEventListener("offline", s));
						}
					);
				}
			}));
	}
});
/** @line 18 */
(onOnline) => {
	if (typeof window !== "undefined" && window.addEventListener) {
		const onlineListener = () => onOnline(true);
		const offlineListener = () => onOnline(false);
		window.addEventListener("online", onlineListener, false);
		window.addEventListener("offline", offlineListener, false);
		return () => {
			window.removeEventListener("online", onlineListener);
			window.removeEventListener("offline", offlineListener);
		};
	}
};
/** @line 18 */
(t) => {
	if (typeof window < "u" && window.addEventListener) {
		let e = () => t(!0),
			s = () => t(!1);
		return (
			window.addEventListener("online", e, !1),
			window.addEventListener("offline", s, !1),
			() => {
				(window.removeEventListener("online", e), window.removeEventListener("offline", s));
			}
		);
	}
};
/** @line 18 */
(t) => {
	if ("u" > typeof window && window.addEventListener) {
		let e = () => t(!0),
			s = () => t(!1);
		return (
			window.addEventListener("online", e, !1),
			window.addEventListener("offline", s, !1),
			() => {
				(window.removeEventListener("online", e), window.removeEventListener("offline", s));
			}
		);
	}
};
/** @line 78 */
(class {
	#online;
	static {
		({
			method(online) {
				if (this.#online !== online) {
					this.#online = online;
					this.listeners.forEach((listener) => {
						listener(online);
					});
				}
			},
		});
	}
});
/**
 * @package @tanstack/query-core
 * @version 5.108.9
 * @source https://unpkg.com/@tanstack/query-core@5.108.9/build/modern/queriesObserver.js
 * @license MIT
 */
/** @line 45 */
(class extends Object {
	#client;
	#options;
	#queries;
	#observers;
	#result;
	constructor(client, queries, options) {
		super();
		this.#client = client;
		this.#options = options;
		this.#queries = [];
		this.#observers = [];
		this.#result = [];
		this.setQueries(queries);
	}
});
/** @line 45 */
(class extends Object {
	#e;
	#r;
	#s;
	#i;
	#t;
	constructor(t, e, s) {
		(super(),
			(this.#e = t),
			(this.#r = s),
			(this.#s = []),
			(this.#i = []),
			(this.#t = []),
			this.setQueries(e));
	}
});
/** @line 45 */
(class extends Object {
	#l;
	#X;
	#V;
	#H;
	#J;
	constructor(t, e, s) {
		(super(),
			(this.#l = t),
			(this.#X = s),
			(this.#V = []),
			(this.#H = []),
			(this.#J = []),
			this.setQueries(e));
	}
});
/** @line 85 */
(class {
	#queries;
	#options;
	#client;
	#observers;
	#findMatchingObservers;
	#result;
	#observerMatches;
	#subscribeTo;
	#notify;
	static {
		({
			method(queries, options) {
				this.#queries = queries;
				this.#options = options;
				if (false) {
					const queryHashes = queries.map(
						(query) => this.#client.defaultQueryOptions(query).queryHash,
					);
					if (new Set(queryHashes).size !== queryHashes.length)
						console.warn(
							"[QueriesObserver]: Duplicate Queries found. This might result in unexpected behavior.",
						);
				}
				notifyManager.batch(() => {
					const prevObservers = this.#observers;
					const newObserverMatches = this.#findMatchingObservers(this.#queries);
					newObserverMatches.forEach((match) =>
						match.observer.setOptions(match.defaultedQueryOptions),
					);
					const newObservers = newObserverMatches.map((match) => match.observer);
					const newResult = newObservers.map((observer) => observer.getCurrentResult());
					const hasLengthChange = prevObservers.length !== newObservers.length;
					const hasIndexChange = newObservers.some(
						(observer, index) => observer !== prevObservers[index],
					);
					const hasStructuralChange = hasLengthChange || hasIndexChange;
					const hasResultChange = hasStructuralChange
						? true
						: newResult.some((result, index) => {
								const prev = this.#result[index];
								return !prev || !shallowEqualObjects(result, prev);
							});
					if (!hasStructuralChange && !hasResultChange) return;
					if (hasStructuralChange) {
						this.#observerMatches = newObserverMatches;
						this.#observers = newObservers;
					}
					this.#result = newResult;
					if (!this.hasListeners()) return;
					if (hasStructuralChange) {
						difference(prevObservers, newObservers).forEach((observer) => {
							observer.destroy();
						});
						difference(newObservers, prevObservers).forEach((observer) =>
							this.#subscribeTo(observer),
						);
					}
					this.#notify();
				});
			},
		});
	}
});
/** @line 85 */
(class {
	#s;
	#r;
	#i;
	#p;
	#t;
	#c;
	#d;
	#y;
	static {
		({
			method(t, e) {
				((this.#s = t),
					(this.#r = e),
					f.batch(() => {
						let s = this.#i,
							r = this.#p(this.#s);
						r.forEach((h) => h.observer.setOptions(h.defaultedQueryOptions));
						let i = r.map((h) => h.observer),
							n = i.map((h) => h.getCurrentResult()),
							o = s.length !== i.length,
							a = i.some((h, l) => h !== s[l]),
							u = o || a,
							c = u
								? !0
								: n.some((h, l) => {
										let m = this.#t[l];
										return !m || !T(h, m);
									});
						(!u && !c) ||
							(u && ((this.#c = r), (this.#i = i)),
							(this.#t = n),
							this.hasListeners() &&
								(u &&
									(Kt(s, i).forEach((h) => {
										h.destroy();
									}),
									Kt(i, s).forEach((h) => this.#d(h))),
								this.#y()));
					}));
			},
		});
	}
});
/** @line 85 */
(class {
	#V;
	#X;
	#H;
	#tr;
	#J;
	#ts;
	#ti;
	#$;
	static {
		({
			method(t, e) {
				((this.#V = t),
					(this.#X = e),
					J.batch(() => {
						let t = this.#H,
							e = this.#tr(this.#V);
						e.forEach((t) => t.observer.setOptions(t.defaultedQueryOptions));
						let s = e.map((t) => t.observer),
							i = s.map((t) => t.getCurrentResult()),
							r = t.length !== s.length,
							n = s.some((e, s) => e !== t[s]),
							a = r || n,
							u =
								!!a ||
								i.some((t, e) => {
									let s = this.#J[e];
									return !s || !w(t, s);
								});
						(a || u) &&
							(a && ((this.#ts = e), (this.#H = s)),
							(this.#J = i),
							this.hasListeners() &&
								(a &&
									(tg(t, s).forEach((t) => {
										t.destroy();
									}),
									tg(s, t).forEach((t) => this.#ti(t))),
								this.#$()));
					}));
			},
		});
	}
});
/** @line 92 */
(class {
	#observers;
	#findMatchingObservers;
	#queries;
	#result;
	#observerMatches;
	#subscribeTo;
	#notify;
	static {
		() => {
			const prevObservers = this.#observers;
			const newObserverMatches = this.#findMatchingObservers(this.#queries);
			newObserverMatches.forEach((match) => match.observer.setOptions(match.defaultedQueryOptions));
			const newObservers = newObserverMatches.map((match) => match.observer);
			const newResult = newObservers.map((observer) => observer.getCurrentResult());
			const hasLengthChange = prevObservers.length !== newObservers.length;
			const hasIndexChange = newObservers.some(
				(observer, index) => observer !== prevObservers[index],
			);
			const hasStructuralChange = hasLengthChange || hasIndexChange;
			const hasResultChange = hasStructuralChange
				? true
				: newResult.some((result, index) => {
						const prev = this.#result[index];
						return !prev || !shallowEqualObjects(result, prev);
					});
			if (!hasStructuralChange && !hasResultChange) return;
			if (hasStructuralChange) {
				this.#observerMatches = newObserverMatches;
				this.#observers = newObservers;
			}
			this.#result = newResult;
			if (!this.hasListeners()) return;
			if (hasStructuralChange) {
				difference(prevObservers, newObservers).forEach((observer) => {
					observer.destroy();
				});
				difference(newObservers, prevObservers).forEach((observer) => this.#subscribeTo(observer));
			}
			this.#notify();
		};
	}
});
/** @line 92 */
(class {
	#i;
	#p;
	#s;
	#t;
	#c;
	#d;
	#y;
	static {
		() => {
			let s = this.#i,
				r = this.#p(this.#s);
			r.forEach((h) => h.observer.setOptions(h.defaultedQueryOptions));
			let i = r.map((h) => h.observer),
				n = i.map((h) => h.getCurrentResult()),
				o = s.length !== i.length,
				a = i.some((h, l) => h !== s[l]),
				u = o || a,
				c = u
					? !0
					: n.some((h, l) => {
							let m = this.#t[l];
							return !m || !T(h, m);
						});
			(!u && !c) ||
				(u && ((this.#c = r), (this.#i = i)),
				(this.#t = n),
				this.hasListeners() &&
					(u &&
						(Kt(s, i).forEach((h) => {
							h.destroy();
						}),
						Kt(i, s).forEach((h) => this.#d(h))),
					this.#y()));
		};
	}
});
/** @line 92 */
(class {
	#H;
	#tr;
	#V;
	#J;
	#ts;
	#ti;
	#$;
	static {
		() => {
			let t = this.#H,
				e = this.#tr(this.#V);
			e.forEach((t) => t.observer.setOptions(t.defaultedQueryOptions));
			let s = e.map((t) => t.observer),
				i = s.map((t) => t.getCurrentResult()),
				r = t.length !== s.length,
				n = s.some((e, s) => e !== t[s]),
				a = r || n,
				u =
					!!a ||
					i.some((t, e) => {
						let s = this.#J[e];
						return !s || !w(t, s);
					});
			(a || u) &&
				(a && ((this.#ts = e), (this.#H = s)),
				(this.#J = i),
				this.hasListeners() &&
					(a &&
						(tg(t, s).forEach((t) => {
							t.destroy();
						}),
						tg(s, t).forEach((t) => this.#ti(t))),
					this.#$()));
		};
	}
});
/** @line 165 */
(class {
	#findMatchingObservers;
	#observers;
	#result;
	#combineResult;
	#trackResult;
	static {
		({
			method(queries, combine) {
				const matches = this.#findMatchingObservers(queries);
				const result = matches.map((match) =>
					match.observer.getOptimisticResult(match.defaultedQueryOptions),
				);
				if (
					matches.length === this.#observers.length &&
					matches.some(
						(match, index) => match.observer.getCurrentResult() !== this.#result[index],
					) &&
					matches.every((match, index) => match.observer === this.#observers[index])
				)
					this.#result = matches.map((match) => match.observer.getCurrentResult());
				const queryHashes = matches.map((match) => match.defaultedQueryOptions.queryHash);
				return [
					result,
					(r) => {
						return this.#combineResult(r ?? result, combine, queryHashes);
					},
					() => {
						return this.#trackResult(result, matches);
					},
				];
			},
		});
	}
});
/** @line 165 */
(class {
	#p;
	#i;
	#t;
	#l;
	#o;
	static {
		({
			method(t, e) {
				let s = this.#p(t),
					r = s.map((n) => n.observer.getOptimisticResult(n.defaultedQueryOptions));
				s.length === this.#i.length &&
					s.some((n, o) => n.observer.getCurrentResult() !== this.#t[o]) &&
					s.every((n, o) => n.observer === this.#i[o]) &&
					(this.#t = s.map((n) => n.observer.getCurrentResult()));
				let i = s.map((n) => n.defaultedQueryOptions.queryHash);
				return [r, (n) => this.#l(n ?? r, e, i), () => this.#o(r, s)];
			},
		});
	}
});
/** @line 165 */
(class {
	#tr;
	#H;
	#J;
	#tn;
	#ta;
	static {
		({
			method(t, e) {
				let s = this.#tr(t),
					i = s.map((t) => t.observer.getOptimisticResult(t.defaultedQueryOptions));
				s.length === this.#H.length &&
					s.some((t, e) => t.observer.getCurrentResult() !== this.#J[e]) &&
					s.every((t, e) => t.observer === this.#H[e]) &&
					(this.#J = s.map((t) => t.observer.getCurrentResult()));
				let r = s.map((t) => t.defaultedQueryOptions.queryHash);
				return [i, (t) => this.#tn(t ?? i, e, r), () => this.#ta(i, s)];
			},
		});
	}
});
/** @line 180 */
({
	method(result, matches) {
		const trackedProps = /* @__PURE__ */ new Set();
		return matches.map((match, index) => {
			const observerResult = result[index];
			return !match.defaultedQueryOptions.notifyOnChangeProps
				? match.observer.trackResult(observerResult, (accessedProp) => {
						if (!trackedProps.has(accessedProp)) {
							trackedProps.add(accessedProp);
							matches.forEach((m) => {
								m.observer.trackProp(accessedProp);
							});
						}
					})
				: observerResult;
		});
	},
});
/** @line 182 */
(match, index) => {
	const observerResult = result[index];
	return !match.defaultedQueryOptions.notifyOnChangeProps
		? match.observer.trackResult(observerResult, (accessedProp) => {
				if (!trackedProps.has(accessedProp)) {
					trackedProps.add(accessedProp);
					matches.forEach((m) => {
						m.observer.trackProp(accessedProp);
					});
				}
			})
		: observerResult;
};
/** @line 182 */
(r, i) => {
	let n = t[i];
	return r.defaultedQueryOptions.notifyOnChangeProps
		? n
		: r.observer.trackResult(n, (o) => {
				s.has(o) ||
					(s.add(o),
					e.forEach((a) => {
						a.observer.trackProp(o);
					}));
			});
};
/** @line 184 */
(accessedProp) => {
	if (!trackedProps.has(accessedProp)) {
		trackedProps.add(accessedProp);
		matches.forEach((m) => {
			m.observer.trackProp(accessedProp);
		});
	}
};
/** @line 184 */
(o) => {
	s.has(o) ||
		(s.add(o),
		e.forEach((a) => {
			a.observer.trackProp(o);
		}));
};
/** @line 194 */
(class {
	#lastQueryHashes;
	#result;
	#lastResult;
	#lastCombine;
	#combinedResult;
	static {
		({
			method(input, combine, queryHashes) {
				if (combine) {
					const lastHashes = this.#lastQueryHashes;
					const queryHashesChanged =
						queryHashes !== void 0 &&
						lastHashes !== void 0 &&
						(lastHashes.length !== queryHashes.length ||
							queryHashes.some((hash, i) => hash !== lastHashes[i]));
					if (
						this.#result !== this.#lastResult ||
						queryHashesChanged ||
						combine !== this.#lastCombine
					) {
						this.#lastCombine = combine;
						this.#lastResult = this.#result;
						if (queryHashes !== void 0) this.#lastQueryHashes = queryHashes;
						this.#combinedResult = replaceEqualDeep(this.#combinedResult, combine(input));
					}
					return this.#combinedResult;
				}
				return input;
			},
		});
	}
});
/** @line 194 */
(class {
	#h;
	#t;
	#u;
	#a;
	#n;
	static {
		({
			method(t, e, s) {
				if (e) {
					let r = this.#h,
						i =
							s !== void 0 &&
							r !== void 0 &&
							(r.length !== s.length || s.some((n, o) => n !== r[o]));
					return (
						(this.#t !== this.#u || i || e !== this.#a) &&
							((this.#a = e),
							(this.#u = this.#t),
							s !== void 0 && (this.#h = s),
							(this.#n = U(this.#n, e(t)))),
						this.#n
					);
				}
				return t;
			},
		});
	}
});
/** @line 208 */
(class {
	#options;
	#observers;
	#result;
	static {
		({
			method() {
				return (
					!this.#options?.combine ||
					this.#observers.some((observer, index) => {
						const result = this.#result[index];
						return (
							(observer.options.suspense && result?.data === void 0) ||
							(!!result?.isError &&
								!result.isFetching &&
								shouldThrowError(observer.options.throwOnError, [
									result.error,
									observer.getCurrentQuery(),
								]))
						);
					})
				);
			},
		});
	}
});
/** @line 208 */
(class {
	#r;
	#i;
	#t;
	static {
		({
			method() {
				return (
					!this.#r?.combine ||
					this.#i.some((t, e) => {
						let s = this.#t[e];
						return (
							(t.options.suspense && s?.data === void 0) ||
							(!!s?.isError &&
								!s.isFetching &&
								B(t.options.throwOnError, [s.error, t.getCurrentQuery()]))
						);
					})
				);
			},
		});
	}
});
/** @line 209 */
(class {
	#result;
	static {
		(observer, index) => {
			const result = this.#result[index];
			return (
				(observer.options.suspense && result?.data === void 0) ||
				(!!result?.isError &&
					!result.isFetching &&
					shouldThrowError(observer.options.throwOnError, [
						result.error,
						observer.getCurrentQuery(),
					]))
			);
		};
	}
});
/** @line 209 */
(class {
	#t;
	static {
		(t, e) => {
			let s = this.#t[e];
			return (
				(t.options.suspense && s?.data === void 0) ||
				(!!s?.isError && !s.isFetching && B(t.options.throwOnError, [s.error, t.getCurrentQuery()]))
			);
		};
	}
});
/** @line 209 */
(class {
	#J;
	static {
		(t, e) => {
			let s = this.#J[e];
			return (
				(t.options.suspense && s?.data === void 0) ||
				(!!s?.isError && !s.isFetching && x(t.options.throwOnError, [s.error, t.getCurrentQuery()]))
			);
		};
	}
});
/** @line 214 */
(class {
	#observers;
	#client;
	static {
		({
			method(queries) {
				const prevObserversMap = /* @__PURE__ */ new Map();
				this.#observers.forEach((observer) => {
					const key = observer.options.queryHash;
					if (!key) return;
					const previousObservers = prevObserversMap.get(key);
					if (previousObservers) previousObservers.push(observer);
					else prevObserversMap.set(key, [observer]);
				});
				const observers = [];
				queries.forEach((options) => {
					const defaultedOptions = this.#client.defaultQueryOptions(options);
					const observer =
						prevObserversMap.get(defaultedOptions.queryHash)?.shift() ??
						new QueryObserver(this.#client, defaultedOptions);
					observers.push({
						defaultedQueryOptions: defaultedOptions,
						observer,
					});
				});
				return observers;
			},
		});
	}
});
/** @line 214 */
(class {
	#i;
	#e;
	static {
		({
			method(t) {
				let e = new Map();
				this.#i.forEach((r) => {
					let i = r.options.queryHash;
					if (!i) return;
					let n = e.get(i);
					n ? n.push(r) : e.set(i, [r]);
				});
				let s = [];
				return (
					t.forEach((r) => {
						let i = this.#e.defaultQueryOptions(r),
							n = e.get(i.queryHash)?.shift() ?? new K(this.#e, i);
						s.push({ defaultedQueryOptions: i, observer: n });
					}),
					s
				);
			},
		});
	}
});
/** @line 216 */
(observer) => {
	const key = observer.options.queryHash;
	if (!key) return;
	const previousObservers = prevObserversMap.get(key);
	if (previousObservers) previousObservers.push(observer);
	else prevObserversMap.set(key, [observer]);
};
/** @line 216 */
(r) => {
	let i = r.options.queryHash;
	if (!i) return;
	let n = e.get(i);
	n ? n.push(r) : e.set(i, [r]);
};
/** @line 224 */
(class {
	#client;
	static {
		(options) => {
			const defaultedOptions = this.#client.defaultQueryOptions(options);
			const observer =
				prevObserversMap.get(defaultedOptions.queryHash)?.shift() ??
				new QueryObserver(this.#client, defaultedOptions);
			observers.push({
				defaultedQueryOptions: defaultedOptions,
				observer,
			});
		};
	}
});
/** @line 224 */
(class {
	#e;
	static {
		(r) => {
			let i = this.#e.defaultQueryOptions(r),
				n = e.get(i.queryHash)?.shift() ?? new K(this.#e, i);
			s.push({ defaultedQueryOptions: i, observer: n });
		};
	}
});
/** @line 224 */
(class {
	#l;
	static {
		(t) => {
			let i = this.#l.defaultQueryOptions(t),
				r = e.get(i.queryHash)?.shift() ?? new to(this.#l, i);
			s.push({ defaultedQueryOptions: i, observer: r });
		};
	}
});
/** @line 239 */
(class {
	#observers;
	#result;
	#notify;
	static {
		({
			method(observer, result) {
				const index = this.#observers.indexOf(observer);
				if (index !== -1) {
					this.#result = this.#result.slice();
					this.#result[index] = result;
					this.#notify();
				}
			},
		});
	}
});
/** @line 239 */
(class {
	#i;
	#t;
	#y;
	static {
		({
			method(t, e) {
				let s = this.#i.indexOf(t);
				s !== -1 && ((this.#t = this.#t.slice()), (this.#t[s] = e), this.#y());
			},
		});
	}
});
/** @line 247 */
(class {
	#shouldSkipCombine;
	#combinedResult;
	#combineResult;
	#trackResult;
	#result;
	#observerMatches;
	#options;
	static {
		({
			method() {
				if (this.hasListeners()) {
					const shouldSkipCombine = this.#shouldSkipCombine();
					const previousResult = this.#combinedResult;
					const newResult = shouldSkipCombine
						? previousResult
						: this.#combineResult(
								this.#trackResult(this.#result, this.#observerMatches),
								this.#options?.combine,
								this.#observerMatches.map((match) => match.defaultedQueryOptions.queryHash),
							);
					if (shouldSkipCombine || previousResult !== newResult)
						notifyManager.batch(() => {
							this.listeners.forEach((listener) => {
								listener(this.#result);
							});
						});
				}
			},
		});
	}
});
/** @line 247 */
(class {
	#f;
	#n;
	#l;
	#o;
	#t;
	#c;
	#r;
	static {
		({
			method() {
				if (this.hasListeners()) {
					let t = this.#f(),
						e = this.#n,
						s = t
							? e
							: this.#l(
									this.#o(this.#t, this.#c),
									this.#r?.combine,
									this.#c.map((r) => r.defaultedQueryOptions.queryHash),
								);
					(t || e !== s) &&
						f.batch(() => {
							this.listeners.forEach((r) => {
								r(this.#t);
							});
						});
				}
			},
		});
	}
});
/**
 * @package @tanstack/query-core
 * @version 5.108.9
 * @source https://unpkg.com/@tanstack/query-core@5.108.9/build/modern/query.js
 * @license MIT
 */
/** @line 35 */
(class extends Object {
	#abortSignalConsumed;
	#defaultOptions;
	#client;
	#cache;
	#initialState;
	constructor(config) {
		super();
		this.#abortSignalConsumed = false;
		this.#defaultOptions = config.defaultOptions;
		this.setOptions(config.options);
		this.observers = [];
		this.#client = config.client;
		this.#cache = this.#client.getQueryCache();
		this.queryKey = config.queryKey;
		this.queryHash = config.queryHash;
		this.#initialState = getDefaultState(this.options);
		this.state = config.state ?? this.#initialState;
		this.scheduleGc();
	}
});
/** @line 35 */
(class extends Object {
	#h;
	#u;
	#i;
	#r;
	#t;
	constructor(t) {
		(super(),
			(this.#h = !1),
			(this.#u = t.defaultOptions),
			this.setOptions(t.options),
			(this.observers = []),
			(this.#i = t.client),
			(this.#r = this.#i.getQueryCache()),
			(this.queryKey = t.queryKey),
			(this.queryHash = t.queryHash),
			(this.#t = At(this.options)),
			(this.state = t.state ?? this.#t),
			this.scheduleGc());
	}
});
/** @line 35 */
(class extends Object {
	#y;
	#p;
	#l;
	#c;
	#o;
	constructor(t) {
		(super(),
			(this.#y = !1),
			(this.#p = t.defaultOptions),
			this.setOptions(t.options),
			(this.observers = []),
			(this.#l = t.client),
			(this.#c = this.#l.getQueryCache()),
			(this.queryKey = t.queryKey),
			(this.queryHash = t.queryHash),
			(this.#o = tu(this.options)),
			(this.state = t.state ?? this.#o),
			this.scheduleGc());
	}
});
/** @line 78 */
(class {
	#defaultOptions;
	#queryType;
	#initialState;
	static {
		({
			method(options) {
				this.options = {
					...this.#defaultOptions,
					...options,
				};
				if (options?._type) this.#queryType = options._type;
				this.updateGcTime(this.options.gcTime);
				if (this.state && this.state.data === void 0) {
					const defaultState = getDefaultState(this.options);
					if (defaultState.data !== void 0) {
						this.setState(successState(defaultState.data, defaultState.dataUpdatedAt));
						this.#initialState = defaultState;
					}
				}
			},
		});
	}
});
/** @line 78 */
(class {
	#u;
	#e;
	#t;
	static {
		({
			method(t) {
				if (
					((this.options = { ...this.#u, ...t }),
					t?._type && (this.#e = t._type),
					this.updateGcTime(this.options.gcTime),
					this.state && this.state.data === void 0)
				) {
					let e = At(this.options);
					e.data !== void 0 && (this.setState(qt(e.data, e.dataUpdatedAt)), (this.#t = e));
				}
			},
		});
	}
});
/** @line 78 */
(class {
	#p;
	#u;
	#o;
	static {
		({
			method(t) {
				if (
					((this.options = { ...this.#p, ...t }),
					t?._type && (this.#u = t._type),
					this.updateGcTime(this.options.gcTime),
					this.state && void 0 === this.state.data)
				) {
					let t = tu(this.options);
					void 0 !== t.data && (this.setState(ta(t.data, t.dataUpdatedAt)), (this.#o = t));
				}
			},
		});
	}
});
/** @line 104 */
(class {
	#dispatch;
	static {
		({
			method(newData, options) {
				const data = replaceData(this.state.data, newData, this.options);
				this.#dispatch({
					data,
					type: "success",
					dataUpdatedAt: options?.updatedAt,
					manual: options?.manual,
				});
				return data;
			},
		});
	}
});
/** @line 104 */
(class {
	#o;
	static {
		({
			method(t, e) {
				let s = H(this.state.data, t, this.options);
				return (
					this.#o({ data: s, type: "success", dataUpdatedAt: e?.updatedAt, manual: e?.manual }), s
				);
			},
		});
	}
});
/** @line 104 */
(class {
	#m;
	static {
		({
			method(t, e) {
				let s = T(this.state.data, t, this.options);
				return (
					this.#m({ data: s, type: "success", dataUpdatedAt: e?.updatedAt, manual: e?.manual }), s
				);
			},
		});
	}
});
/** @line 138 */
(class {
	#retryer;
	static {
		({
			method(options) {
				const promise = this.#retryer?.promise;
				this.#retryer?.cancel(options);
				return promise ? promise.then(noop).catch(noop) : Promise.resolve();
			},
		});
	}
});
/** @line 138 */
(class {
	#n;
	static {
		({
			method(t) {
				let e = this.#n?.promise;
				return (this.#n?.cancel(t), e ? e.then(v).catch(v) : Promise.resolve());
			},
		});
	}
});
/** @line 138 */
(class {
	#d;
	static {
		({
			method(t) {
				let e = this.#d?.promise;
				return (this.#d?.cancel(t), e ? e.then(y).catch(y) : Promise.resolve());
			},
		});
	}
});
/** @line 204 */
({
	method() {
		if (this.state.data === void 0) return false;
		if (this.getObserversCount() > 0)
			return this.observers.some(
				(observer) => resolveQueryValue(observer.options.staleTime, this) === "static",
			);
		return false;
	},
});
/** @line 204 */
({
	method() {
		return this.state.data === void 0
			? !1
			: this.getObserversCount() > 0
				? this.observers.some((t) => y(t.options.staleTime, this) === "static")
				: !1;
	},
});
/** @line 204 */
({
	method() {
		return (
			void 0 !== this.state.data &&
			this.getObserversCount() > 0 &&
			this.observers.some((t) => "static" === b(t.options.staleTime, this))
		);
	},
});
/** @line 225 */
({
	method() {
		if (this.getObserversCount() > 0)
			return this.observers.some((observer) => observer.getCurrentResult().isStale);
		return this.state.data === void 0 || this.state.isInvalidated;
	},
});
/** @line 225 */
({
	method() {
		return this.getObserversCount() > 0
			? this.observers.some((t) => t.getCurrentResult().isStale)
			: this.state.data === void 0 || this.state.isInvalidated;
	},
});
/** @line 225 */
({
	method() {
		return this.getObserversCount() > 0
			? this.observers.some((t) => t.getCurrentResult().isStale)
			: void 0 === this.state.data || this.state.isInvalidated;
	},
});
/** @line 245 */
({
	method(staleTime = 0) {
		if (this.state.data === void 0) return true;
		if (staleTime === "static") return false;
		if (this.state.isInvalidated) return true;
		return !timeUntilStale(this.state.dataUpdatedAt, staleTime);
	},
});
/** @line 245 */
({
	method(t = 0) {
		return this.state.data === void 0
			? !0
			: t === "static"
				? !1
				: this.state.isInvalidated
					? !0
					: !V(this.state.dataUpdatedAt, t);
	},
});
/** @line 245 */
({
	method(t = 0) {
		return (
			void 0 === this.state.data ||
			("static" !== t && (!!this.state.isInvalidated || !v(this.state.dataUpdatedAt, t)))
		);
	},
});
/** @line 256 */
(class {
	#n;
	static {
		({
			method() {
				(this.observers.find((t) => t.shouldFetchOnWindowFocus())?.refetch({ cancelRefetch: !1 }),
					this.#n?.continue());
			},
		});
	}
});
/** @line 256 */
(class {
	#d;
	static {
		({
			method() {
				(this.observers.find((t) => t.shouldFetchOnWindowFocus())?.refetch({ cancelRefetch: !1 }),
					this.#d?.continue());
			},
		});
	}
});
/** @line 265 */
(class {
	#n;
	static {
		({
			method() {
				(this.observers.find((t) => t.shouldFetchOnReconnect())?.refetch({ cancelRefetch: !1 }),
					this.#n?.continue());
			},
		});
	}
});
/** @line 265 */
(class {
	#d;
	static {
		({
			method() {
				(this.observers.find((t) => t.shouldFetchOnReconnect())?.refetch({ cancelRefetch: !1 }),
					this.#d?.continue());
			},
		});
	}
});
/** @line 275 */
(class {
	#cache;
	static {
		({
			method(observer) {
				if (!this.observers.includes(observer)) {
					this.observers.push(observer);
					this.clearGcTimeout();
					this.#cache.notify({
						type: "observerAdded",
						query: this,
						observer,
					});
				}
			},
		});
	}
});
/** @line 275 */
(class {
	#r;
	static {
		({
			method(t) {
				this.observers.includes(t) ||
					(this.observers.push(t),
					this.clearGcTimeout(),
					this.#r.notify({ type: "observerAdded", query: this, observer: t }));
			},
		});
	}
});
/** @line 275 */
(class {
	#c;
	static {
		({
			method(t) {
				this.observers.includes(t) ||
					(this.observers.push(t),
					this.clearGcTimeout(),
					this.#c.notify({ type: "observerAdded", query: this, observer: t }));
			},
		});
	}
});
/** @line 293 */
(class {
	#retryer;
	#abortSignalConsumed;
	#scheduleGcIfCached;
	#cache;
	static {
		({
			method(observer) {
				const index = this.observers.indexOf(observer);
				if (index !== -1) {
					this.observers.splice(index, 1);
					if (!this.observers.length) {
						if (this.#retryer) {
							if (
								this.#abortSignalConsumed ||
								(this.state.fetchStatus === "paused" && this.state.status === "pending")
							)
								this.#retryer.cancel({ revert: true });
							else this.#retryer.cancelRetry();
						}
						this.#scheduleGcIfCached();
					}
					this.#cache.notify({
						type: "observerRemoved",
						query: this,
						observer,
					});
				}
			},
		});
	}
});
/** @line 293 */
(class {
	#n;
	#h;
	#c;
	#r;
	static {
		({
			method(t) {
				let e = this.observers.indexOf(t);
				e !== -1 &&
					(this.observers.splice(e, 1),
					this.observers.length ||
						(this.#n &&
							(this.#h || (this.state.fetchStatus === "paused" && this.state.status === "pending")
								? this.#n.cancel({ revert: !0 })
								: this.#n.cancelRetry()),
						this.#c()),
					this.#r.notify({ type: "observerRemoved", query: this, observer: t }));
			},
		});
	}
});
/** @line 293 */
(class {
	#d;
	#y;
	#v;
	#c;
	static {
		({
			method(t) {
				let e = this.observers.indexOf(t);
				-1 !== e &&
					(this.observers.splice(e, 1),
					this.observers.length ||
						(this.#d &&
							(this.#y || ("paused" === this.state.fetchStatus && "pending" === this.state.status)
								? this.#d.cancel({ revert: !0 })
								: this.#d.cancelRetry()),
						this.#v()),
					this.#c.notify({ type: "observerRemoved", query: this, observer: t }));
			},
		});
	}
});
/** @line 353 */
(class {
	#retryer;
	#fetchPromise;
	#abortSignalConsumed;
	#client;
	#queryType;
	#revertState;
	#dispatch;
	#cache;
	#scheduleGcIfCached;
	static {
		({
			async method(options, fetchOptions) {
				if (this.state.fetchStatus !== "idle" && this.#retryer?.status() !== "rejected") {
					if (this.state.data !== void 0 && fetchOptions?.cancelRefetch)
						this.cancel({ silent: true });
					else if (this.#retryer && this.#fetchPromise) {
						this.#retryer.continueRetry();
						return this.#fetchPromise;
					}
				}
				if (options) this.setOptions(options);
				if (!this.options.queryFn) {
					const observer = this.observers.find((x) => x.options.queryFn);
					if (observer) this.setOptions(observer.options);
				}
				if (false) {
					if (!Array.isArray(this.options.queryKey))
						console.error(
							`As of v4, queryKey needs to be an Array. If you are using a string like 'repoData', please change it to an Array, e.g. ['repoData']`,
						);
				}
				const abortController = new AbortController();
				const addSignalProperty = (object) => {
					Object.defineProperties(object, {
						[fetchSignal]: {
							value: abortController.signal,
							enumerable: true,
						},
						signal: {
							enumerable: true,
							get: () => {
								this.#abortSignalConsumed = true;
								return abortController.signal;
							},
						},
					});
				};
				const fetchFn = () => {
					const queryFn = ensureQueryFn(this.options, fetchOptions);
					const createQueryFnContext = () => {
						const queryFnContext2 = {
							client: this.#client,
							queryKey: this.queryKey,
							meta: this.meta,
						};
						addSignalProperty(queryFnContext2);
						return queryFnContext2;
					};
					const queryFnContext = createQueryFnContext();
					this.#abortSignalConsumed = false;
					if (this.options.persister) return this.options.persister(queryFn, queryFnContext, this);
					return queryFn(queryFnContext);
				};
				const createFetchContext = () => {
					const context2 = {
						fetchOptions,
						options: this.options,
						queryKey: this.queryKey,
						client: this.#client,
						state: this.state,
						fetchFn,
					};
					addSignalProperty(context2);
					return context2;
				};
				const context = createFetchContext();
				(this.#queryType === "infinite"
					? infiniteQueryBehavior(this.options.pages)
					: this.options.behavior
				)?.onFetch(context, this);
				this.#revertState = this.state;
				if (
					this.state.fetchStatus === "idle" ||
					this.state.fetchMeta !== context.fetchOptions?.meta
				)
					this.#dispatch({
						type: "fetch",
						meta: context.fetchOptions?.meta,
					});
				const retryer = (this.#retryer = createRetryer({
					initialPromise: fetchOptions?.initialPromise,
					fn: context.fetchFn,
					onCancel: (error) => {
						if (error instanceof CancelledError && error.revert)
							this.setState({
								...this.#revertState,
								fetchStatus: "idle",
							});
						abortController.abort();
					},
					onFail: (failureCount, error) => {
						this.#dispatch({
							type: "failed",
							failureCount,
							error,
						});
					},
					onPause: () => {
						this.#dispatch({ type: "pause" });
					},
					onContinue: () => {
						this.#dispatch({ type: "continue" });
					},
					retry: context.options.retry,
					retryDelay: context.options.retryDelay,
					networkMode: context.options.networkMode,
					canRun: () => true,
				}));
				const fetchPromise = (async () => {
					try {
						const data = await retryer.promise;
						if (data === void 0) {
							if (false)
								console.error(
									`Query data cannot be undefined. Please make sure to return a value other than undefined from your query function. Affected query key: ${this.queryHash}`,
								);
							throw new Error(`${this.queryHash} data is undefined`);
						}
						this.setData(data);
						this.#cache.config.onSuccess?.(data, this);
						this.#cache.config.onSettled?.(data, this.state.error, this);
						return data;
					} catch (error) {
						if (error instanceof CancelledError) {
							if (error.silent) {
								if (this.#retryer !== retryer && this.#fetchPromise) return this.#fetchPromise;
								throw error;
							} else if (error.revert) {
								if (this.state.data === void 0) throw error;
								return this.state.data;
							}
						}
						this.#dispatch({
							type: "error",
							error,
						});
						this.#cache.config.onError?.(error, this);
						this.#cache.config.onSettled?.(this.state.data, error, this);
						throw error;
					} finally {
						if (this.#retryer === retryer) {
							this.#retryer = void 0;
							this.#fetchPromise = void 0;
						}
						this.#scheduleGcIfCached();
					}
				})();
				this.#fetchPromise = fetchPromise;
				retryer.start();
				return fetchPromise;
			},
		});
	}
});
/** @line 353 */
(class {
	#n;
	#a;
	#h;
	#i;
	#e;
	#s;
	#o;
	#r;
	#c;
	static {
		({
			async method(t, e) {
				if (this.state.fetchStatus !== "idle" && this.#n?.status() !== "rejected") {
					if (this.state.data !== void 0 && e?.cancelRefetch) this.cancel({ silent: !0 });
					else if (this.#n && this.#a) return (this.#n.continueRetry(), this.#a);
				}
				if ((t && this.setOptions(t), !this.options.queryFn)) {
					let c = this.observers.find((h) => h.options.queryFn);
					c && this.setOptions(c.options);
				}
				let s = new AbortController(),
					r = (c) => {
						Object.defineProperties(c, {
							[x]: { value: s.signal, enumerable: !0 },
							signal: { enumerable: !0, get: () => ((this.#h = !0), s.signal) },
						});
					},
					i = () => {
						let c = G(this.options, e),
							l = (() => {
								let m = { client: this.#i, queryKey: this.queryKey, meta: this.meta };
								return (r(m), m);
							})();
						return (
							(this.#h = !1), this.options.persister ? this.options.persister(c, l, this) : c(l)
						);
					},
					o = (() => {
						let c = {
							fetchOptions: e,
							options: this.options,
							queryKey: this.queryKey,
							client: this.#i,
							state: this.state,
							fetchFn: i,
						};
						return (r(c), c);
					})();
				((this.#e === "infinite" ? Mt(this.options.pages) : this.options.behavior)?.onFetch(
					o,
					this,
				),
					(this.#s = this.state),
					(this.state.fetchStatus === "idle" || this.state.fetchMeta !== o.fetchOptions?.meta) &&
						this.#o({ type: "fetch", meta: o.fetchOptions?.meta }));
				let a = (this.#n = J({
						initialPromise: e?.initialPromise,
						fn: o.fetchFn,
						onCancel: (c) => {
							(c instanceof I && c.revert && this.setState({ ...this.#s, fetchStatus: "idle" }),
								s.abort());
						},
						onFail: (c, h) => {
							this.#o({ type: "failed", failureCount: c, error: h });
						},
						onPause: () => {
							this.#o({ type: "pause" });
						},
						onContinue: () => {
							this.#o({ type: "continue" });
						},
						retry: o.options.retry,
						retryDelay: o.options.retryDelay,
						networkMode: o.options.networkMode,
						canRun: () => !0,
					})),
					u = (async () => {
						try {
							let c = await a.promise;
							if (c === void 0) throw new Error(`${this.queryHash} data is undefined`);
							return (
								this.setData(c),
								this.#r.config.onSuccess?.(c, this),
								this.#r.config.onSettled?.(c, this.state.error, this),
								c
							);
						} catch (c) {
							if (c instanceof I) {
								if (c.silent) {
									if (this.#n !== a && this.#a) return this.#a;
									throw c;
								} else if (c.revert) {
									if (this.state.data === void 0) throw c;
									return this.state.data;
								}
							}
							throw (
								this.#o({ type: "error", error: c }),
								this.#r.config.onError?.(c, this),
								this.#r.config.onSettled?.(this.state.data, c, this),
								c
							);
						} finally {
							(this.#n === a && ((this.#n = void 0), (this.#a = void 0)), this.#c());
						}
					})();
				return ((this.#a = u), a.start(), u);
			},
		});
	}
});
/** @line 370 */
(class {
	#abortSignalConsumed;
	static {
		(object) => {
			Object.defineProperties(object, {
				[fetchSignal]: {
					value: abortController.signal,
					enumerable: true,
				},
				signal: {
					enumerable: true,
					get: () => {
						this.#abortSignalConsumed = true;
						return abortController.signal;
					},
				},
			});
		};
	}
});
/** @line 370 */
(class {
	#h;
	static {
		(c) => {
			Object.defineProperties(c, {
				[x]: { value: s.signal, enumerable: !0 },
				signal: { enumerable: !0, get: () => ((this.#h = !0), s.signal) },
			});
		};
	}
});
/** @line 370 */
(class {
	#y;
	static {
		(t) => {
			Object.defineProperties(t, {
				[U]: { value: r.signal, enumerable: !0 },
				signal: { enumerable: !0, get: () => ((this.#y = !0), r.signal) },
			});
		};
	}
});
/** @line 385 */
(class {
	#client;
	#abortSignalConsumed;
	static {
		() => {
			const queryFn = ensureQueryFn(this.options, fetchOptions);
			const createQueryFnContext = () => {
				const queryFnContext2 = {
					client: this.#client,
					queryKey: this.queryKey,
					meta: this.meta,
				};
				addSignalProperty(queryFnContext2);
				return queryFnContext2;
			};
			const queryFnContext = createQueryFnContext();
			this.#abortSignalConsumed = false;
			if (this.options.persister) return this.options.persister(queryFn, queryFnContext, this);
			return queryFn(queryFnContext);
		};
	}
});
/** @line 385 */
(class {
	#i;
	#h;
	static {
		() => {
			let c = G(this.options, e),
				l = (() => {
					let m = { client: this.#i, queryKey: this.queryKey, meta: this.meta };
					return (r(m), m);
				})();
			return ((this.#h = !1), this.options.persister ? this.options.persister(c, l, this) : c(l));
		};
	}
});
/** @line 385 */
(class {
	#l;
	#y;
	static {
		() => {
			let t,
				s = A(this.options, e),
				i = (n((t = { client: this.#l, queryKey: this.queryKey, meta: this.meta })), t);
			return ((this.#y = !1), this.options.persister) ? this.options.persister(s, i, this) : s(i);
		};
	}
});
/** @line 401 */
(class {
	#client;
	static {
		() => {
			const context2 = {
				fetchOptions,
				options: this.options,
				queryKey: this.queryKey,
				client: this.#client,
				state: this.state,
				fetchFn,
			};
			addSignalProperty(context2);
			return context2;
		};
	}
});
/** @line 401 */
(class {
	#i;
	static {
		() => {
			let c = {
				fetchOptions: e,
				options: this.options,
				queryKey: this.queryKey,
				client: this.#i,
				state: this.state,
				fetchFn: i,
			};
			return (r(c), c);
		};
	}
});
/** @line 448 */
(class {
	#cache;
	#retryer;
	#fetchPromise;
	#dispatch;
	#scheduleGcIfCached;
	static {
		async () => {
			try {
				const data = await retryer.promise;
				if (data === void 0) {
					if (false)
						console.error(
							`Query data cannot be undefined. Please make sure to return a value other than undefined from your query function. Affected query key: ${this.queryHash}`,
						);
					throw new Error(`${this.queryHash} data is undefined`);
				}
				this.setData(data);
				this.#cache.config.onSuccess?.(data, this);
				this.#cache.config.onSettled?.(data, this.state.error, this);
				return data;
			} catch (error) {
				if (error instanceof CancelledError) {
					if (error.silent) {
						if (this.#retryer !== retryer && this.#fetchPromise) return this.#fetchPromise;
						throw error;
					} else if (error.revert) {
						if (this.state.data === void 0) throw error;
						return this.state.data;
					}
				}
				this.#dispatch({
					type: "error",
					error,
				});
				this.#cache.config.onError?.(error, this);
				this.#cache.config.onSettled?.(this.state.data, error, this);
				throw error;
			} finally {
				if (this.#retryer === retryer) {
					this.#retryer = void 0;
					this.#fetchPromise = void 0;
				}
				this.#scheduleGcIfCached();
			}
		};
	}
});
/** @line 448 */
(class {
	#r;
	#n;
	#a;
	#o;
	#c;
	static {
		async () => {
			try {
				let c = await a.promise;
				if (c === void 0) throw new Error(`${this.queryHash} data is undefined`);
				return (
					this.setData(c),
					this.#r.config.onSuccess?.(c, this),
					this.#r.config.onSettled?.(c, this.state.error, this),
					c
				);
			} catch (c) {
				if (c instanceof I) {
					if (c.silent) {
						if (this.#n !== a && this.#a) return this.#a;
						throw c;
					} else if (c.revert) {
						if (this.state.data === void 0) throw c;
						return this.state.data;
					}
				}
				throw (
					this.#o({ type: "error", error: c }),
					this.#r.config.onError?.(c, this),
					this.#r.config.onSettled?.(this.state.data, c, this),
					c
				);
			} finally {
				(this.#n === a && ((this.#n = void 0), (this.#a = void 0)), this.#c());
			}
		};
	}
});
/** @line 448 */
(class {
	#c;
	#d;
	#f;
	#m;
	#v;
	static {
		async () => {
			try {
				let t = await o.promise;
				if (void 0 === t) throw Error(`${this.queryHash} data is undefined`);
				return (
					this.setData(t),
					this.#c.config.onSuccess?.(t, this),
					this.#c.config.onSettled?.(t, this.state.error, this),
					t
				);
			} catch (t) {
				if (t instanceof te) {
					if (t.silent) {
						if (this.#d !== o && this.#f) return this.#f;
						throw t;
					} else if (t.revert) {
						if (void 0 === this.state.data) throw t;
						return this.state.data;
					}
				}
				throw (
					this.#m({ type: "error", error: t }),
					this.#c.config.onError?.(t, this),
					this.#c.config.onSettled?.(this.state.data, t, this),
					t
				);
			} finally {
				(this.#d === o && ((this.#d = void 0), (this.#f = void 0)), this.#v());
			}
		};
	}
});
/** @line 491 */
(class {
	#revertState;
	#cache;
	static {
		({
			method(action) {
				const reducer = (state) => {
					switch (action.type) {
						case "failed":
							return {
								...state,
								fetchFailureCount: action.failureCount,
								fetchFailureReason: action.error,
							};
						case "pause":
							return {
								...state,
								fetchStatus: "paused",
							};
						case "continue":
							return {
								...state,
								fetchStatus: "fetching",
							};
						case "fetch":
							return {
								...state,
								...fetchState(state.data, this.options),
								fetchMeta: action.meta ?? null,
							};
						case "success": {
							const newState = {
								...state,
								...successState(action.data, action.dataUpdatedAt),
								dataUpdateCount: state.dataUpdateCount + 1,
								...(!action.manual && {
									fetchStatus: "idle",
									fetchFailureCount: 0,
									fetchFailureReason: null,
								}),
							};
							this.#revertState = action.manual ? newState : void 0;
							return newState;
						}
						case "error": {
							const error = action.error;
							return {
								...state,
								error,
								errorUpdateCount: state.errorUpdateCount + 1,
								errorUpdatedAt: Date.now(),
								fetchFailureCount: state.fetchFailureCount + 1,
								fetchFailureReason: error,
								fetchStatus: "idle",
								status: "error",
								isInvalidated: true,
							};
						}
						case "invalidate":
							return {
								...state,
								isInvalidated: true,
							};
						case "setState":
							return {
								...state,
								...action.state,
							};
					}
				};
				this.state = reducer(this.state);
				notifyManager.batch(() => {
					this.observers.slice().forEach((observer) => {
						observer.onQueryUpdate();
					});
					this.#cache.notify({
						query: this,
						type: "updated",
						action,
					});
				});
			},
		});
	}
});
/** @line 491 */
(class {
	#s;
	#r;
	static {
		({
			method(t) {
				let e = (s) => {
					switch (t.type) {
						case "failed":
							return { ...s, fetchFailureCount: t.failureCount, fetchFailureReason: t.error };
						case "pause":
							return { ...s, fetchStatus: "paused" };
						case "continue":
							return { ...s, fetchStatus: "fetching" };
						case "fetch":
							return { ...s, ...ct(s.data, this.options), fetchMeta: t.meta ?? null };
						case "success": {
							let r = {
								...s,
								...qt(t.data, t.dataUpdatedAt),
								dataUpdateCount: s.dataUpdateCount + 1,
								...(!t.manual && {
									fetchStatus: "idle",
									fetchFailureCount: 0,
									fetchFailureReason: null,
								}),
							};
							return ((this.#s = t.manual ? r : void 0), r);
						}
						case "error": {
							let r = t.error;
							return {
								...s,
								error: r,
								errorUpdateCount: s.errorUpdateCount + 1,
								errorUpdatedAt: Date.now(),
								fetchFailureCount: s.fetchFailureCount + 1,
								fetchFailureReason: r,
								fetchStatus: "idle",
								status: "error",
								isInvalidated: !0,
							};
						}
						case "invalidate":
							return { ...s, isInvalidated: !0 };
						case "setState":
							return { ...s, ...t.state };
					}
				};
				((this.state = e(this.state)),
					f.batch(() => {
						(this.observers.slice().forEach((s) => {
							s.onQueryUpdate();
						}),
							this.#r.notify({ query: this, type: "updated", action: t }));
					}));
			},
		});
	}
});
/** @line 492 */
(class {
	#revertState;
	static {
		(state) => {
			switch (action.type) {
				case "failed":
					return {
						...state,
						fetchFailureCount: action.failureCount,
						fetchFailureReason: action.error,
					};
				case "pause":
					return {
						...state,
						fetchStatus: "paused",
					};
				case "continue":
					return {
						...state,
						fetchStatus: "fetching",
					};
				case "fetch":
					return {
						...state,
						...fetchState(state.data, this.options),
						fetchMeta: action.meta ?? null,
					};
				case "success": {
					const newState = {
						...state,
						...successState(action.data, action.dataUpdatedAt),
						dataUpdateCount: state.dataUpdateCount + 1,
						...(!action.manual && {
							fetchStatus: "idle",
							fetchFailureCount: 0,
							fetchFailureReason: null,
						}),
					};
					this.#revertState = action.manual ? newState : void 0;
					return newState;
				}
				case "error": {
					const error = action.error;
					return {
						...state,
						error,
						errorUpdateCount: state.errorUpdateCount + 1,
						errorUpdatedAt: Date.now(),
						fetchFailureCount: state.fetchFailureCount + 1,
						fetchFailureReason: error,
						fetchStatus: "idle",
						status: "error",
						isInvalidated: true,
					};
				}
				case "invalidate":
					return {
						...state,
						isInvalidated: true,
					};
				case "setState":
					return {
						...state,
						...action.state,
					};
			}
		};
	}
});
/** @line 492 */
(class {
	#s;
	static {
		(s) => {
			switch (t.type) {
				case "failed":
					return { ...s, fetchFailureCount: t.failureCount, fetchFailureReason: t.error };
				case "pause":
					return { ...s, fetchStatus: "paused" };
				case "continue":
					return { ...s, fetchStatus: "fetching" };
				case "fetch":
					return { ...s, ...ct(s.data, this.options), fetchMeta: t.meta ?? null };
				case "success": {
					let r = {
						...s,
						...qt(t.data, t.dataUpdatedAt),
						dataUpdateCount: s.dataUpdateCount + 1,
						...(!t.manual && {
							fetchStatus: "idle",
							fetchFailureCount: 0,
							fetchFailureReason: null,
						}),
					};
					return ((this.#s = t.manual ? r : void 0), r);
				}
				case "error": {
					let r = t.error;
					return {
						...s,
						error: r,
						errorUpdateCount: s.errorUpdateCount + 1,
						errorUpdatedAt: Date.now(),
						fetchFailureCount: s.fetchFailureCount + 1,
						fetchFailureReason: r,
						fetchStatus: "idle",
						status: "error",
						isInvalidated: !0,
					};
				}
				case "invalidate":
					return { ...s, isInvalidated: !0 };
				case "setState":
					return { ...s, ...t.state };
			}
		};
	}
});
/** @line 492 */
(class {
	#h;
	static {
		(e) => {
			switch (t.type) {
				case "failed":
					return { ...e, fetchFailureCount: t.failureCount, fetchFailureReason: t.error };
				case "pause":
					return { ...e, fetchStatus: "paused" };
				case "continue":
					return { ...e, fetchStatus: "fetching" };
				case "fetch":
					return { ...e, ...tn(e.data, this.options), fetchMeta: t.meta ?? null };
				case "success": {
					let s = {
						...e,
						...ta(t.data, t.dataUpdatedAt),
						dataUpdateCount: e.dataUpdateCount + 1,
						...(!t.manual && {
							fetchStatus: "idle",
							fetchFailureCount: 0,
							fetchFailureReason: null,
						}),
					};
					return ((this.#h = t.manual ? s : void 0), s);
				}
				case "error": {
					let s = t.error;
					return {
						...e,
						error: s,
						errorUpdateCount: e.errorUpdateCount + 1,
						errorUpdatedAt: Date.now(),
						fetchFailureCount: e.fetchFailureCount + 1,
						fetchFailureReason: s,
						fetchStatus: "idle",
						status: "error",
						isInvalidated: !0,
					};
				}
				case "invalidate":
					return { ...e, isInvalidated: !0 };
				case "setState":
					return { ...e, ...t.state };
			}
		};
	}
});
/** @line 551 */
(class {
	#cache;
	static {
		() => {
			this.observers.slice().forEach((observer) => {
				observer.onQueryUpdate();
			});
			this.#cache.notify({
				query: this,
				type: "updated",
				action,
			});
		};
	}
});
/** @line 551 */
(class {
	#r;
	static {
		() => {
			(this.observers.slice().forEach((s) => {
				s.onQueryUpdate();
			}),
				this.#r.notify({ query: this, type: "updated", action: t }));
		};
	}
});
/** @line 551 */
(class {
	#c;
	static {
		() => {
			(this.observers.slice().forEach((t) => {
				t.onQueryUpdate();
			}),
				this.#c.notify({ query: this, type: "updated", action: t }));
		};
	}
});
/** @line 571 */
(function fetchState(data, options) {
	return {
		fetchFailureCount: 0,
		fetchFailureReason: null,
		fetchStatus: canFetch(options.networkMode) ? "fetching" : "paused",
		...(data === void 0 && {
			error: null,
			status: "pending",
		}),
	};
});
/** @line 571 */
(function tn(t, e) {
	return {
		fetchFailureCount: 0,
		fetchFailureReason: null,
		fetchStatus: tt(e.networkMode) ? "fetching" : "paused",
		...(void 0 === t && { error: null, status: "pending" }),
	};
});
/** @line 603 */
(function getDefaultState(options) {
	const data =
		typeof options.initialData === "function" ? options.initialData() : options.initialData;
	const hasData = data !== void 0;
	const initialDataUpdatedAt = hasData
		? typeof options.initialDataUpdatedAt === "function"
			? options.initialDataUpdatedAt()
			: options.initialDataUpdatedAt
		: 0;
	return {
		data,
		dataUpdateCount: 0,
		dataUpdatedAt: hasData ? (initialDataUpdatedAt ?? Date.now()) : 0,
		error: null,
		errorUpdateCount: 0,
		errorUpdatedAt: 0,
		fetchFailureCount: 0,
		fetchFailureReason: null,
		fetchMeta: null,
		isInvalidated: false,
		status: hasData ? "success" : "pending",
		fetchStatus: "idle",
	};
});
/** @line 603 */
(function At(t) {
	let e = typeof t.initialData == "function" ? t.initialData() : t.initialData,
		s = e !== void 0,
		r = s
			? typeof t.initialDataUpdatedAt == "function"
				? t.initialDataUpdatedAt()
				: t.initialDataUpdatedAt
			: 0;
	return {
		data: e,
		dataUpdateCount: 0,
		dataUpdatedAt: s ? (r ?? Date.now()) : 0,
		error: null,
		errorUpdateCount: 0,
		errorUpdatedAt: 0,
		fetchFailureCount: 0,
		fetchFailureReason: null,
		fetchMeta: null,
		isInvalidated: !1,
		status: s ? "success" : "pending",
		fetchStatus: "idle",
	};
});
/** @line 603 */
(function tu(t) {
	let e = "function" == typeof t.initialData ? t.initialData() : t.initialData,
		s = void 0 !== e,
		i = s
			? "function" == typeof t.initialDataUpdatedAt
				? t.initialDataUpdatedAt()
				: t.initialDataUpdatedAt
			: 0;
	return {
		data: e,
		dataUpdateCount: 0,
		dataUpdatedAt: s ? (i ?? Date.now()) : 0,
		error: null,
		errorUpdateCount: 0,
		errorUpdatedAt: 0,
		fetchFailureCount: 0,
		fetchFailureReason: null,
		fetchMeta: null,
		isInvalidated: !1,
		status: s ? "success" : "pending",
		fetchStatus: "idle",
	};
});
/**
 * @package @tanstack/query-core
 * @version 5.108.9
 * @source https://unpkg.com/@tanstack/query-core@5.108.9/build/modern/queryCache.js
 * @license MIT
 */
/** @line 50 */
({
	method(client, options, state) {
		const queryKey = options.queryKey;
		const queryHash = options.queryHash ?? hashQueryKeyByOptions(queryKey, options);
		let query = this.get(queryHash);
		if (!query) {
			query = new Query({
				client,
				queryKey,
				queryHash,
				options: client.defaultQueryOptions(options),
				state,
				defaultOptions: client.getQueryDefaults(queryKey),
			});
			this.add(query);
		}
		return query;
	},
});
/** @line 50 */
({
	method(t, e, s) {
		let r = e.queryKey,
			i = e.queryHash ?? L(r, e),
			n = this.get(i);
		return (
			n ||
				((n = new Z({
					client: t,
					queryKey: r,
					queryHash: i,
					options: t.defaultQueryOptions(e),
					state: s,
					defaultOptions: t.getQueryDefaults(r),
				})),
				this.add(n)),
			n
		);
	},
});
/** @line 73 */
(class {
	#queries;
	static {
		({
			method(query) {
				if (!this.#queries.has(query.queryHash)) {
					this.#queries.set(query.queryHash, query);
					this.notify({
						type: "added",
						query,
					});
				}
			},
		});
	}
});
/** @line 73 */
(class {
	#e;
	static {
		({
			method(t) {
				this.#e.has(t.queryHash) ||
					(this.#e.set(t.queryHash, t), this.notify({ type: "added", query: t }));
			},
		});
	}
});
/** @line 73 */
(class {
	#V;
	static {
		({
			method(t) {
				this.#V.has(t.queryHash) ||
					(this.#V.set(t.queryHash, t), this.notify({ type: "added", query: t }));
			},
		});
	}
});
/** @line 98 */
(class {
	#queries;
	static {
		({
			method(query) {
				if (this.#queries.get(query.queryHash) === query) {
					query.destroy();
					this.#queries.delete(query.queryHash);
					this.notify({
						type: "removed",
						query,
					});
				}
			},
		});
	}
});
/** @line 98 */
(class {
	#e;
	static {
		({
			method(t) {
				this.#e.get(t.queryHash) === t &&
					(t.destroy(), this.#e.delete(t.queryHash), this.notify({ type: "removed", query: t }));
			},
		});
	}
});
/** @line 98 */
(class {
	#V;
	static {
		({
			method(t) {
				this.#V.get(t.queryHash) === t &&
					(t.destroy(), this.#V.delete(t.queryHash), this.notify({ type: "removed", query: t }));
			},
		});
	}
});
/** @line 198 */
({
	method(filters = {}) {
		const queries = this.getAll();
		return Object.keys(filters).length > 0
			? queries.filter((query) => matchQuery(filters, query))
			: queries;
	},
});
/**
 * @package @tanstack/query-core
 * @version 5.108.9
 * @source https://unpkg.com/@tanstack/query-core@5.108.9/build/modern/queryClient.js
 * @license MIT
 */
/** @line 34 */
(class {
	#queryCache;
	#mutationCache;
	#defaultOptions;
	#queryDefaults;
	#mutationDefaults;
	#mountCount;
	static {
		({
			method(config = {}) {
				this.#queryCache = config.queryCache || new QueryCache();
				this.#mutationCache = config.mutationCache || new MutationCache();
				this.#defaultOptions = config.defaultOptions || {};
				this.#queryDefaults = /* @__PURE__ */ new Map();
				this.#mutationDefaults = /* @__PURE__ */ new Map();
				this.#mountCount = 0;
			},
		});
	}
});
/** @line 34 */
(class {
	#e;
	#t;
	#s;
	#r;
	#i;
	#n;
	static {
		({
			method(t = {}) {
				((this.#e = t.queryCache || new et()),
					(this.#t = t.mutationCache || new tt()),
					(this.#s = t.defaultOptions || {}),
					(this.#r = new Map()),
					(this.#i = new Map()),
					(this.#n = 0));
			},
		});
	}
});
/** @line 34 */
(class {
	#th;
	#L;
	#p;
	#tc;
	#tl;
	#td;
	static {
		({
			method(t = {}) {
				((this.#th = t.queryCache || new tC()),
					(this.#L = t.mutationCache || new tm()),
					(this.#p = t.defaultOptions || {}),
					(this.#tc = new Map()),
					(this.#tl = new Map()),
					(this.#td = 0));
			},
		});
	}
});
/** @line 48 */
(class {
	#mountCount;
	#unsubscribeFocus;
	#queryCache;
	#unsubscribeOnline;
	static {
		({
			method() {
				this.#mountCount++;
				if (this.#mountCount !== 1) return;
				this.#unsubscribeFocus = focusManager.subscribe(async (focused) => {
					if (focused) {
						await this.resumePausedMutations();
						this.#queryCache.onFocus();
					}
				});
				this.#unsubscribeOnline = onlineManager.subscribe(async (online) => {
					if (online) {
						await this.resumePausedMutations();
						this.#queryCache.onOnline();
					}
				});
			},
		});
	}
});
/** @line 48 */
(class {
	#n;
	#a;
	#e;
	#u;
	static {
		({
			method() {
				(this.#n++,
					this.#n === 1 &&
						((this.#a = D.subscribe(async (t) => {
							t && (await this.resumePausedMutations(), this.#e.onFocus());
						})),
						(this.#u = q.subscribe(async (t) => {
							t && (await this.resumePausedMutations(), this.#e.onOnline());
						}))));
			},
		});
	}
});
/** @line 48 */
(class {
	#td;
	#tf;
	#th;
	#tp;
	static {
		({
			method() {
				(this.#td++,
					1 === this.#td &&
						((this.#tf = l.subscribe(async (t) => {
							t && (await this.resumePausedMutations(), this.#th.onFocus());
						})),
						(this.#tp = Y.subscribe(async (t) => {
							t && (await this.resumePausedMutations(), this.#th.onOnline());
						}))));
			},
		});
	}
});
/** @line 69 */
(class {
	#mountCount;
	#unsubscribeFocus;
	#unsubscribeOnline;
	static {
		({
			method() {
				this.#mountCount--;
				if (this.#mountCount !== 0) return;
				this.#unsubscribeFocus?.();
				this.#unsubscribeFocus = void 0;
				this.#unsubscribeOnline?.();
				this.#unsubscribeOnline = void 0;
			},
		});
	}
});
/** @line 69 */
(class {
	#n;
	#a;
	#u;
	static {
		({
			method() {
				(this.#n--,
					this.#n === 0 && (this.#a?.(), (this.#a = void 0), this.#u?.(), (this.#u = void 0)));
			},
		});
	}
});
/** @line 69 */
(class {
	#td;
	#tf;
	#tp;
	static {
		({
			method() {
				(this.#td--,
					0 === this.#td && (this.#tf?.(), (this.#tf = void 0), this.#tp?.(), (this.#tp = void 0)));
			},
		});
	}
});
/** @line 139 */
(class {
	#queryCache;
	static {
		({
			method(options) {
				const defaultedOptions = this.defaultQueryOptions(options);
				const query = this.#queryCache.build(this, defaultedOptions);
				const cachedData = query.state.data;
				if (cachedData === void 0) return this.fetchQuery(options);
				if (
					options.revalidateIfStale &&
					query.isStaleByTime(resolveQueryValue(defaultedOptions.staleTime, query))
				)
					this.prefetchQuery(defaultedOptions);
				return Promise.resolve(cachedData);
			},
		});
	}
});
/** @line 139 */
(class {
	#e;
	static {
		({
			method(t) {
				let e = this.defaultQueryOptions(t),
					s = this.#e.build(this, e),
					r = s.state.data;
				return r === void 0
					? this.fetchQuery(t)
					: (t.revalidateIfStale && s.isStaleByTime(y(e.staleTime, s)) && this.prefetchQuery(e),
						Promise.resolve(r));
			},
		});
	}
});
/** @line 139 */
(class {
	#th;
	static {
		({
			method(t) {
				let e = this.defaultQueryOptions(t),
					s = this.#th.build(this, e),
					i = s.state.data;
				return void 0 === i
					? this.fetchQuery(t)
					: (t.revalidateIfStale && s.isStaleByTime(b(e.staleTime, s)) && this.prefetchQuery(e),
						Promise.resolve(i));
			},
		});
	}
});
/** @line 193 */
(class {
	#queryCache;
	static {
		({
			method(queryKey, updater, options) {
				const defaultedOptions = this.defaultQueryOptions({ queryKey });
				const prevData = this.#queryCache.get(defaultedOptions.queryHash)?.state.data;
				const data = functionalUpdate(updater, prevData);
				if (data === void 0) return;
				return this.#queryCache.build(this, defaultedOptions).setData(data, {
					...options,
					manual: true,
				});
			},
		});
	}
});
/** @line 193 */
(class {
	#e;
	static {
		({
			method(t, e, s) {
				let r = this.defaultQueryOptions({ queryKey: t }),
					i = this.#e.get(r.queryHash)?.state.data,
					n = gt(e, i);
				if (n !== void 0) return this.#e.build(this, r).setData(n, { ...s, manual: !0 });
			},
		});
	}
});
/** @line 221 */
(class {
	#queryCache;
	static {
		({
			method(filters, updater, options) {
				return notifyManager.batch(() =>
					this.#queryCache
						.findAll(filters)
						.map(({ queryKey }) => [queryKey, this.setQueryData(queryKey, updater, options)]),
				);
			},
		});
	}
});
/** @line 221 */
(class {
	#e;
	static {
		({
			method(t, e, s) {
				return f.batch(() =>
					this.#e.findAll(t).map(({ queryKey: r }) => [r, this.setQueryData(r, e, s)]),
				);
			},
		});
	}
});
/** @line 221 */
(class {
	#th;
	static {
		({
			method(t, e, s) {
				return J.batch(() =>
					this.#th.findAll(t).map(({ queryKey: t }) => [t, this.setQueryData(t, e, s)]),
				);
			},
		});
	}
});
/** @line 251 */
(class {
	#queryCache;
	static {
		({
			method(filters) {
				const queryCache = this.#queryCache;
				notifyManager.batch(() => {
					queryCache.findAll(filters).forEach((query) => {
						queryCache.remove(query);
					});
				});
			},
		});
	}
});
/** @line 251 */
(class {
	#e;
	static {
		({
			method(t) {
				let e = this.#e;
				f.batch(() => {
					e.findAll(t).forEach((s) => {
						e.remove(s);
					});
				});
			},
		});
	}
});
/** @line 251 */
(class {
	#th;
	static {
		({
			method(t) {
				let e = this.#th;
				J.batch(() => {
					e.findAll(t).forEach((t) => {
						e.remove(t);
					});
				});
			},
		});
	}
});
/** @line 273 */
(class {
	#queryCache;
	static {
		({
			method(filters, options) {
				const queryCache = this.#queryCache;
				return notifyManager.batch(() => {
					const matched = queryCache.findAll(filters);
					const queriesToRefetch = new Set(matched);
					matched.forEach((query) => {
						query.reset();
					});
					return this.refetchQueries(
						{
							type: "active",
							predicate: (query) => queriesToRefetch.has(query),
						},
						options,
					);
				});
			},
		});
	}
});
/** @line 273 */
(class {
	#e;
	static {
		({
			method(t, e) {
				let s = this.#e;
				return f.batch(() => {
					let r = s.findAll(t),
						i = new Set(r);
					return (
						r.forEach((n) => {
							n.reset();
						}),
						this.refetchQueries({ type: "active", predicate: (n) => i.has(n) }, e)
					);
				});
			},
		});
	}
});
/** @line 273 */
(class {
	#th;
	static {
		({
			method(t, e) {
				let s = this.#th;
				return J.batch(() => {
					let i = s.findAll(t),
						r = new Set(i);
					return (
						i.forEach((t) => {
							t.reset();
						}),
						this.refetchQueries({ type: "active", predicate: (t) => r.has(t) }, e)
					);
				});
			},
		});
	}
});
/** @line 275 */
() => {
	const matched = queryCache.findAll(filters);
	const queriesToRefetch = new Set(matched);
	matched.forEach((query) => {
		query.reset();
	});
	return this.refetchQueries(
		{
			type: "active",
			predicate: (query) => queriesToRefetch.has(query),
		},
		options,
	);
};
/** @line 275 */
() => {
	let r = s.findAll(t),
		i = new Set(r);
	return (
		r.forEach((n) => {
			n.reset();
		}),
		this.refetchQueries({ type: "active", predicate: (n) => i.has(n) }, e)
	);
};
/** @line 304 */
(class {
	#queryCache;
	static {
		({
			method(filters, cancelOptions = {}) {
				const defaultedCancelOptions = {
					revert: true,
					...cancelOptions,
				};
				const promises = notifyManager.batch(() =>
					this.#queryCache.findAll(filters).map((query) => query.cancel(defaultedCancelOptions)),
				);
				return Promise.all(promises).then(noop).catch(noop);
			},
		});
	}
});
/** @line 304 */
(class {
	#e;
	static {
		({
			method(t, e = {}) {
				let s = { revert: !0, ...e },
					r = f.batch(() => this.#e.findAll(t).map((i) => i.cancel(s)));
				return Promise.all(r).then(v).catch(v);
			},
		});
	}
});
/** @line 304 */
(class {
	#th;
	static {
		({
			method(t, e = {}) {
				let s = { revert: !0, ...e };
				return Promise.all(J.batch(() => this.#th.findAll(t).map((t) => t.cancel(s))))
					.then(y)
					.catch(y);
			},
		});
	}
});
/** @line 330 */
(class {
	#queryCache;
	static {
		({
			method(filters, options = {}) {
				return notifyManager.batch(() => {
					this.#queryCache.findAll(filters).forEach((query) => {
						query.invalidate();
					});
					if (filters?.refetchType === "none") return Promise.resolve();
					return this.refetchQueries(
						{
							...filters,
							type: filters?.refetchType ?? filters?.type ?? "active",
						},
						options,
					);
				});
			},
		});
	}
});
/** @line 330 */
(class {
	#e;
	static {
		({
			method(t, e = {}) {
				return f.batch(
					() => (
						this.#e.findAll(t).forEach((s) => {
							s.invalidate();
						}),
						t?.refetchType === "none"
							? Promise.resolve()
							: this.refetchQueries({ ...t, type: t?.refetchType ?? t?.type ?? "active" }, e)
					),
				);
			},
		});
	}
});
/** @line 330 */
(class {
	#th;
	static {
		({
			method(t, e = {}) {
				return J.batch(() =>
					(this.#th.findAll(t).forEach((t) => {
						t.invalidate();
					}),
					t?.refetchType === "none")
						? Promise.resolve()
						: this.refetchQueries({ ...t, type: t?.refetchType ?? t?.type ?? "active" }, e),
				);
			},
		});
	}
});
/** @line 331 */
(class {
	#queryCache;
	static {
		() => {
			this.#queryCache.findAll(filters).forEach((query) => {
				query.invalidate();
			});
			if (filters?.refetchType === "none") return Promise.resolve();
			return this.refetchQueries(
				{
					...filters,
					type: filters?.refetchType ?? filters?.type ?? "active",
				},
				options,
			);
		};
	}
});
/** @line 331 */
(class {
	#e;
	static {
		() => (
			this.#e.findAll(t).forEach((s) => {
				s.invalidate();
			}),
			t?.refetchType === "none"
				? Promise.resolve()
				: this.refetchQueries({ ...t, type: t?.refetchType ?? t?.type ?? "active" }, e)
		);
	}
});
/** @line 331 */
(class {
	#th;
	static {
		() =>
			(this.#th.findAll(t).forEach((t) => {
				t.invalidate();
			}),
			t?.refetchType === "none")
				? Promise.resolve()
				: this.refetchQueries({ ...t, type: t?.refetchType ?? t?.type ?? "active" }, e);
	}
});
/** @line 365 */
(class {
	#queryCache;
	static {
		({
			method(filters, options = {}) {
				const fetchOptions = {
					...options,
					cancelRefetch: options.cancelRefetch ?? true,
				};
				const promises = notifyManager.batch(() =>
					this.#queryCache
						.findAll(filters)
						.filter((query) => !query.isDisabled() && !query.isStatic())
						.map((query) => {
							let promise = query.fetch(void 0, fetchOptions);
							const isPaused = query.state.fetchStatus === "paused";
							if (!fetchOptions.throwOnError || isPaused) promise = promise.catch(noop);
							return isPaused ? Promise.resolve() : promise;
						}),
				);
				return Promise.all(promises).then(noop);
			},
		});
	}
});
/** @line 365 */
(class {
	#e;
	static {
		({
			method(t, e = {}) {
				let s = { ...e, cancelRefetch: e.cancelRefetch ?? !0 },
					r = f.batch(() =>
						this.#e
							.findAll(t)
							.filter((i) => !i.isDisabled() && !i.isStatic())
							.map((i) => {
								let n = i.fetch(void 0, s),
									o = i.state.fetchStatus === "paused";
								return ((!s.throwOnError || o) && (n = n.catch(v)), o ? Promise.resolve() : n);
							}),
					);
				return Promise.all(r).then(v);
			},
		});
	}
});
/** @line 365 */
(class {
	#th;
	static {
		({
			method(t, e = {}) {
				let s = { ...e, cancelRefetch: e.cancelRefetch ?? !0 };
				return Promise.all(
					J.batch(() =>
						this.#th
							.findAll(t)
							.filter((t) => !t.isDisabled() && !t.isStatic())
							.map((t) => {
								let e = t.fetch(void 0, s),
									i = "paused" === t.state.fetchStatus;
								return ((!s.throwOnError || i) && (e = e.catch(y)), i ? Promise.resolve() : e);
							}),
					),
				).then(y);
			},
		});
	}
});
/** @line 370 */
(class {
	#queryCache;
	static {
		() =>
			this.#queryCache
				.findAll(filters)
				.filter((query) => !query.isDisabled() && !query.isStatic())
				.map((query) => {
					let promise = query.fetch(void 0, fetchOptions);
					const isPaused = query.state.fetchStatus === "paused";
					if (!fetchOptions.throwOnError || isPaused) promise = promise.catch(noop);
					return isPaused ? Promise.resolve() : promise;
				});
	}
});
/** @line 370 */
(class {
	#e;
	static {
		() =>
			this.#e
				.findAll(t)
				.filter((i) => !i.isDisabled() && !i.isStatic())
				.map((i) => {
					let n = i.fetch(void 0, s),
						o = i.state.fetchStatus === "paused";
					return ((!s.throwOnError || o) && (n = n.catch(v)), o ? Promise.resolve() : n);
				});
	}
});
/** @line 370 */
(class {
	#th;
	static {
		() =>
			this.#th
				.findAll(t)
				.filter((t) => !t.isDisabled() && !t.isStatic())
				.map((t) => {
					let e = t.fetch(void 0, s),
						i = "paused" === t.state.fetchStatus;
					return ((!s.throwOnError || i) && (e = e.catch(y)), i ? Promise.resolve() : e);
				});
	}
});
/** @line 370 */
(query) => {
	let promise = query.fetch(void 0, fetchOptions);
	const isPaused = query.state.fetchStatus === "paused";
	if (!fetchOptions.throwOnError || isPaused) promise = promise.catch(noop);
	return isPaused ? Promise.resolve() : promise;
};
/** @line 370 */
(i) => {
	let n = i.fetch(void 0, s),
		o = i.state.fetchStatus === "paused";
	return ((!s.throwOnError || o) && (n = n.catch(v)), o ? Promise.resolve() : n);
};
/** @line 370 */
(t) => {
	let e = t.fetch(void 0, s),
		i = "paused" === t.state.fetchStatus;
	return ((!s.throwOnError || i) && (e = e.catch(y)), i ? Promise.resolve() : e);
};
/** @line 412 */
(class {
	#queryCache;
	static {
		({
			async method(options) {
				const defaultedOptions = this.defaultQueryOptions(options);
				if (defaultedOptions.retry === void 0) defaultedOptions.retry = false;
				const query = this.#queryCache.build(this, defaultedOptions);
				const queryData = query.isStaleByTime(resolveQueryValue(defaultedOptions.staleTime, query))
					? await query.fetch(defaultedOptions)
					: query.state.data;
				const select = defaultedOptions.select;
				if (select) return select(queryData);
				return queryData;
			},
		});
	}
});
/** @line 412 */
(class {
	#e;
	static {
		({
			async method(t) {
				let e = this.defaultQueryOptions(t);
				e.retry === void 0 && (e.retry = !1);
				let s = this.#e.build(this, e),
					r = s.isStaleByTime(y(e.staleTime, s)) ? await s.fetch(e) : s.state.data,
					i = e.select;
				return i ? i(r) : r;
			},
		});
	}
});
/** @line 412 */
(class {
	#th;
	static {
		({
			async method(t) {
				let e = this.defaultQueryOptions(t);
				void 0 === e.retry && (e.retry = !1);
				let s = this.#th.build(this, e),
					i = s.isStaleByTime(b(e.staleTime, s)) ? await s.fetch(e) : s.state.data,
					r = e.select;
				return r ? r(i) : i;
			},
		});
	}
});
/** @line 430 */
(class {
	#queryCache;
	static {
		({
			method(options) {
				const defaultedOptions = this.defaultQueryOptions(options);
				if (defaultedOptions.retry === void 0) defaultedOptions.retry = false;
				const query = this.#queryCache.build(this, defaultedOptions);
				return query.isStaleByTime(resolveQueryValue(defaultedOptions.staleTime, query))
					? query.fetch(defaultedOptions)
					: Promise.resolve(query.state.data);
			},
		});
	}
});
/** @line 430 */
(class {
	#e;
	static {
		({
			method(t) {
				let e = this.defaultQueryOptions(t);
				e.retry === void 0 && (e.retry = !1);
				let s = this.#e.build(this, e);
				return s.isStaleByTime(y(e.staleTime, s)) ? s.fetch(e) : Promise.resolve(s.state.data);
			},
		});
	}
});
/** @line 430 */
(class {
	#th;
	static {
		({
			method(t) {
				let e = this.defaultQueryOptions(t);
				void 0 === e.retry && (e.retry = !1);
				let s = this.#th.build(this, e);
				return s.isStaleByTime(b(e.staleTime, s)) ? s.fetch(e) : Promise.resolve(s.state.data);
			},
		});
	}
});
/** @line 627 */
(class {
	#queryDefaults;
	static {
		({
			method(queryKey) {
				const defaults = [...this.#queryDefaults.values()];
				const result = {};
				defaults.forEach((queryDefault) => {
					if (partialMatchKey(queryKey, queryDefault.queryKey))
						Object.assign(result, queryDefault.defaultOptions);
				});
				return result;
			},
		});
	}
});
/** @line 627 */
(class {
	#r;
	static {
		({
			method(t) {
				let e = [...this.#r.values()],
					s = {};
				return (
					e.forEach((r) => {
						E(t, r.queryKey) && Object.assign(s, r.defaultOptions);
					}),
					s
				);
			},
		});
	}
});
/** @line 627 */
(class {
	#tc;
	static {
		({
			method(t) {
				let e = [...this.#tc.values()],
					s = {};
				return (
					e.forEach((e) => {
						S(t, e.queryKey) && Object.assign(s, e.defaultOptions);
					}),
					s
				);
			},
		});
	}
});
/** @line 665 */
(class {
	#mutationDefaults;
	static {
		({
			method(mutationKey) {
				const defaults = [...this.#mutationDefaults.values()];
				const result = {};
				defaults.forEach((queryDefault) => {
					if (partialMatchKey(mutationKey, queryDefault.mutationKey))
						Object.assign(result, queryDefault.defaultOptions);
				});
				return result;
			},
		});
	}
});
/** @line 665 */
(class {
	#i;
	static {
		({
			method(t) {
				let e = [...this.#i.values()],
					s = {};
				return (
					e.forEach((r) => {
						E(t, r.mutationKey) && Object.assign(s, r.defaultOptions);
					}),
					s
				);
			},
		});
	}
});
/** @line 665 */
(class {
	#tl;
	static {
		({
			method(t) {
				let e = [...this.#tl.values()],
					s = {};
				return (
					e.forEach((e) => {
						S(t, e.mutationKey) && Object.assign(s, e.defaultOptions);
					}),
					s
				);
			},
		});
	}
});
/** @line 682 */
(class {
	#defaultOptions;
	static {
		({
			method(options) {
				if (options._defaulted) return options;
				const defaultedOptions = {
					...this.#defaultOptions.queries,
					...this.getQueryDefaults(options.queryKey),
					...options,
					_defaulted: true,
				};
				if (!defaultedOptions.queryHash)
					defaultedOptions.queryHash = hashQueryKeyByOptions(
						defaultedOptions.queryKey,
						defaultedOptions,
					);
				if (defaultedOptions.refetchOnReconnect === void 0)
					defaultedOptions.refetchOnReconnect = defaultedOptions.networkMode !== "always";
				if (defaultedOptions.throwOnError === void 0)
					defaultedOptions.throwOnError = !!defaultedOptions.suspense;
				if (!defaultedOptions.networkMode && defaultedOptions.persister)
					defaultedOptions.networkMode = "offlineFirst";
				if (defaultedOptions.queryFn === skipToken) defaultedOptions.enabled = false;
				return defaultedOptions;
			},
		});
	}
});
/** @line 682 */
(class {
	#s;
	static {
		({
			method(t) {
				if (t._defaulted) return t;
				let e = { ...this.#s.queries, ...this.getQueryDefaults(t.queryKey), ...t, _defaulted: !0 };
				return (
					e.queryHash || (e.queryHash = L(e.queryKey, e)),
					e.refetchOnReconnect === void 0 && (e.refetchOnReconnect = e.networkMode !== "always"),
					e.throwOnError === void 0 && (e.throwOnError = !!e.suspense),
					!e.networkMode && e.persister && (e.networkMode = "offlineFirst"),
					e.queryFn === A && (e.enabled = !1),
					e
				);
			},
		});
	}
});
/** @line 682 */
(class {
	#p;
	static {
		({
			method(t) {
				if (t._defaulted) return t;
				let e = { ...this.#p.queries, ...this.getQueryDefaults(t.queryKey), ...t, _defaulted: !0 };
				return (
					e.queryHash || (e.queryHash = C(e.queryKey, e)),
					void 0 === e.refetchOnReconnect && (e.refetchOnReconnect = "always" !== e.networkMode),
					void 0 === e.throwOnError && (e.throwOnError = !!e.suspense),
					!e.networkMode && e.persister && (e.networkMode = "offlineFirst"),
					e.queryFn === I && (e.enabled = !1),
					e
				);
			},
		});
	}
});
/** @line 705 */
(class {
	#defaultOptions;
	static {
		({
			method(options) {
				if (options?._defaulted) return options;
				return {
					...this.#defaultOptions.mutations,
					...(options?.mutationKey && this.getMutationDefaults(options.mutationKey)),
					...options,
					_defaulted: true,
				};
			},
		});
	}
});
/** @line 705 */
(class {
	#s;
	static {
		({
			method(t) {
				return t?._defaulted
					? t
					: {
							...this.#s.mutations,
							...(t?.mutationKey && this.getMutationDefaults(t.mutationKey)),
							...t,
							_defaulted: !0,
						};
			},
		});
	}
});
/** @line 705 */
(class {
	#p;
	static {
		({
			method(t) {
				return t?._defaulted
					? t
					: {
							...this.#p.mutations,
							...(t?.mutationKey && this.getMutationDefaults(t.mutationKey)),
							...t,
							_defaulted: !0,
						};
			},
		});
	}
});
/**
 * @package @tanstack/query-core
 * @version 5.108.9
 * @source https://unpkg.com/@tanstack/query-core@5.108.9/build/modern/queryObserver.js
 * @license MIT
 */
/** @line 43 */
(class extends Object {
	#client;
	#selectError;
	constructor(client, options) {
		super();
		this.options = options;
		this.#client = client;
		this.#selectError = null;
		this.bindMethods();
		this.setOptions(options);
	}
});
/** @line 43 */
(class extends Object {
	#e;
	#n;
	constructor(t, e) {
		(super(),
			(this.options = e),
			(this.#e = t),
			(this.#n = null),
			this.bindMethods(),
			this.setOptions(e));
	}
});
/** @line 43 */
(class extends Object {
	#l;
	#R;
	constructor(t, e) {
		(super(),
			(this.options = e),
			(this.#l = t),
			(this.#R = null),
			this.bindMethods(),
			this.setOptions(e));
	}
});
/** @line 58 */
(class {
	#currentQuery;
	#executeFetch;
	#updateTimers;
	static {
		({
			method() {
				if (this.listeners.size === 1) {
					this.#currentQuery.addObserver(this);
					if (shouldFetchOnMount(this.#currentQuery, this.options)) this.#executeFetch();
					else this.updateResult();
					this.#updateTimers();
				}
			},
		});
	}
});
/** @line 58 */
(class {
	#t;
	#d;
	#b;
	static {
		({
			method() {
				this.listeners.size === 1 &&
					(this.#t.addObserver(this),
					xt(this.#t, this.options) ? this.#d() : this.updateResult(),
					this.#b());
			},
		});
	}
});
/** @line 58 */
(class {
	#b;
	#E;
	#F;
	static {
		({
			method() {
				1 === this.listeners.size &&
					(this.#b.addObserver(this),
					th(this.#b, this.options) ? this.#E() : this.updateResult(),
					this.#F());
			},
		});
	}
});
/** @line 114 */
(class {
	#currentQuery;
	#client;
	#updateQuery;
	#executeFetch;
	#updateStaleTimeout;
	#computeRefetchInterval;
	#currentRefetchInterval;
	#updateRefetchInterval;
	static {
		({
			method(options) {
				const prevOptions = this.options;
				const prevQuery = this.#currentQuery;
				this.options = this.#client.defaultQueryOptions(options);
				if (
					this.options.enabled !== void 0 &&
					typeof this.options.enabled !== "boolean" &&
					typeof this.options.enabled !== "function" &&
					typeof resolveQueryValue(this.options.enabled, this.#currentQuery) !== "boolean"
				)
					throw new Error("Expected enabled to be a boolean or a callback that returns a boolean");
				this.#updateQuery();
				this.#currentQuery.setOptions(this.options);
				if (prevOptions._defaulted && !shallowEqualObjects(this.options, prevOptions))
					this.#client.getQueryCache().notify({
						type: "observerOptionsUpdated",
						query: this.#currentQuery,
						observer: this,
					});
				const mounted = this.hasListeners();
				if (
					mounted &&
					shouldFetchOptionally(this.#currentQuery, prevQuery, this.options, prevOptions)
				)
					this.#executeFetch();
				this.updateResult();
				if (
					mounted &&
					(this.#currentQuery !== prevQuery ||
						resolveQueryValue(this.options.enabled, this.#currentQuery) !==
							resolveQueryValue(prevOptions.enabled, this.#currentQuery) ||
						resolveQueryValue(this.options.staleTime, this.#currentQuery) !==
							resolveQueryValue(prevOptions.staleTime, this.#currentQuery))
				)
					this.#updateStaleTimeout();
				const nextRefetchInterval = this.#computeRefetchInterval();
				if (
					mounted &&
					(this.#currentQuery !== prevQuery ||
						resolveQueryValue(this.options.enabled, this.#currentQuery) !==
							resolveQueryValue(prevOptions.enabled, this.#currentQuery) ||
						nextRefetchInterval !== this.#currentRefetchInterval)
				)
					this.#updateRefetchInterval(nextRefetchInterval);
			},
		});
	}
});
/** @line 114 */
(class {
	#t;
	#e;
	#P;
	#d;
	#y;
	#v;
	#f;
	#g;
	static {
		({
			method(t) {
				let e = this.options,
					s = this.#t;
				if (
					((this.options = this.#e.defaultQueryOptions(t)),
					this.options.enabled !== void 0 &&
						typeof this.options.enabled != "boolean" &&
						typeof this.options.enabled != "function" &&
						typeof y(this.options.enabled, this.#t) != "boolean")
				)
					throw new Error("Expected enabled to be a boolean or a callback that returns a boolean");
				(this.#P(),
					this.#t.setOptions(this.options),
					e._defaulted &&
						!T(this.options, e) &&
						this.#e
							.getQueryCache()
							.notify({ type: "observerOptionsUpdated", query: this.#t, observer: this }));
				let r = this.hasListeners();
				(r && kt(this.#t, s, this.options, e) && this.#d(),
					this.updateResult(),
					r &&
						(this.#t !== s ||
							y(this.options.enabled, this.#t) !== y(e.enabled, this.#t) ||
							y(this.options.staleTime, this.#t) !== y(e.staleTime, this.#t)) &&
						this.#y());
				let i = this.#v();
				r &&
					(this.#t !== s ||
						y(this.options.enabled, this.#t) !== y(e.enabled, this.#t) ||
						i !== this.#f) &&
					this.#g(i);
			},
		});
	}
});
/** @line 114 */
(class {
	#b;
	#l;
	#x;
	#E;
	#U;
	#k;
	#D;
	#K;
	static {
		({
			method(t) {
				let e = this.options,
					s = this.#b;
				if (
					((this.options = this.#l.defaultQueryOptions(t)),
					void 0 !== this.options.enabled &&
						"boolean" != typeof this.options.enabled &&
						"function" != typeof this.options.enabled &&
						"boolean" != typeof b(this.options.enabled, this.#b))
				)
					throw Error("Expected enabled to be a boolean or a callback that returns a boolean");
				(this.#x(),
					this.#b.setOptions(this.options),
					e._defaulted &&
						!w(this.options, e) &&
						this.#l
							.getQueryCache()
							.notify({ type: "observerOptionsUpdated", query: this.#b, observer: this }));
				let i = this.hasListeners();
				(i && tl(this.#b, s, this.options, e) && this.#E(),
					this.updateResult(),
					i &&
						(this.#b !== s ||
							b(this.options.enabled, this.#b) !== b(e.enabled, this.#b) ||
							b(this.options.staleTime, this.#b) !== b(e.staleTime, this.#b)) &&
						this.#U());
				let r = this.#k();
				i &&
					(this.#b !== s ||
						b(this.options.enabled, this.#b) !== b(e.enabled, this.#b) ||
						r !== this.#D) &&
					this.#K(r);
			},
		});
	}
});
/** @line 141 */
(class {
	#client;
	#currentResult;
	#currentResultOptions;
	static {
		({
			method(options) {
				const query = this.#client.getQueryCache().build(this.#client, options);
				const result = this.createResult(query, options);
				if (!shallowEqualObjects(this.getCurrentResult(), result)) {
					this.#currentResult = result;
					this.#currentResultOptions = options;
				}
				return result;
			},
		});
	}
});
/** @line 141 */
(class {
	#e;
	#r;
	#i;
	static {
		({
			method(t) {
				let e = this.#e.getQueryCache().build(this.#e, t),
					s = this.createResult(e, t);
				return (T(this.getCurrentResult(), s) || ((this.#r = s), (this.#i = t)), s);
			},
		});
	}
});
/** @line 141 */
(class {
	#l;
	#O;
	#C;
	static {
		({
			method(t) {
				let e = this.#l.getQueryCache().build(this.#l, t),
					s = this.createResult(e, t);
				return (w(this.getCurrentResult(), s) || ((this.#O = s), (this.#C = t)), s);
			},
		});
	}
});
/** @line 174 */
({
	method(result, onPropTracked) {
		return new Proxy(result, {
			get: (target, key) => {
				this.trackProp(key);
				onPropTracked?.(key);
				return Reflect.get(target, key);
			},
		});
	},
});
/** @line 174 */
({
	method(t, e) {
		return new Proxy(t, { get: (s, r) => (this.trackProp(r), e?.(r), Reflect.get(s, r)) });
	},
});
/** @line 230 */
(class {
	#client;
	static {
		({
			method(options) {
				const defaultedOptions = this.#client.defaultQueryOptions(options);
				const query = this.#client.getQueryCache().build(this.#client, defaultedOptions);
				let unsubscribe = () => {};
				let resolveEarly;
				const cachePromise = new Promise((resolve) => {
					resolveEarly = resolve;
					unsubscribe = this.#client.getQueryCache().subscribe((event) => {
						if (
							event.type === "updated" &&
							event.query.queryHash === query.queryHash &&
							query.state.data !== void 0
						) {
							unsubscribe();
							resolve(this.createResult(query, defaultedOptions));
						}
					});
				});
				return Promise.race([
					query
						.fetch(defaultedOptions)
						.then(() => {
							const result = this.createResult(query, defaultedOptions);
							resolveEarly?.(result);
							return result;
						})
						.finally(() => {
							unsubscribe();
						}),
					cachePromise,
				]);
			},
		});
	}
});
/** @line 230 */
(class {
	#e;
	static {
		({
			method(t) {
				let e = this.#e.defaultQueryOptions(t),
					s = this.#e.getQueryCache().build(this.#e, e),
					r = () => {},
					i,
					n = new Promise((o) => {
						((i = o),
							(r = this.#e.getQueryCache().subscribe((a) => {
								a.type === "updated" &&
									a.query.queryHash === s.queryHash &&
									s.state.data !== void 0 &&
									(r(), o(this.createResult(s, e)));
							})));
					});
				return Promise.race([
					s
						.fetch(e)
						.then(() => {
							let o = this.createResult(s, e);
							return (i?.(o), o);
						})
						.finally(() => {
							r();
						}),
					n,
				]);
			},
		});
	}
});
/** @line 230 */
(class {
	#l;
	static {
		({
			method(t) {
				let e,
					s = this.#l.defaultQueryOptions(t),
					i = this.#l.getQueryCache().build(this.#l, s),
					r = () => {},
					n = new Promise((t) => {
						((e = t),
							(r = this.#l.getQueryCache().subscribe((e) => {
								"updated" === e.type &&
									e.query.queryHash === i.queryHash &&
									void 0 !== i.state.data &&
									(r(), t(this.createResult(i, s)));
							})));
					});
				return Promise.race([
					i
						.fetch(s)
						.then(() => {
							let t = this.createResult(i, s);
							return (e?.(t), t);
						})
						.finally(() => {
							r();
						}),
					n,
				]);
			},
		});
	}
});
/** @line 235 */
(class {
	#client;
	static {
		(resolve) => {
			resolveEarly = resolve;
			unsubscribe = this.#client.getQueryCache().subscribe((event) => {
				if (
					event.type === "updated" &&
					event.query.queryHash === query.queryHash &&
					query.state.data !== void 0
				) {
					unsubscribe();
					resolve(this.createResult(query, defaultedOptions));
				}
			});
		};
	}
});
/** @line 235 */
(class {
	#e;
	static {
		(o) => {
			((i = o),
				(r = this.#e.getQueryCache().subscribe((a) => {
					a.type === "updated" &&
						a.query.queryHash === s.queryHash &&
						s.state.data !== void 0 &&
						(r(), o(this.createResult(s, e)));
				})));
		};
	}
});
/** @line 235 */
(class {
	#l;
	static {
		(t) => {
			((e = t),
				(r = this.#l.getQueryCache().subscribe((e) => {
					"updated" === e.type &&
						e.query.queryHash === i.queryHash &&
						void 0 !== i.state.data &&
						(r(), t(this.createResult(i, s)));
				})));
		};
	}
});
/** @line 237 */
(event) => {
	if (
		event.type === "updated" &&
		event.query.queryHash === query.queryHash &&
		query.state.data !== void 0
	) {
		unsubscribe();
		resolve(this.createResult(query, defaultedOptions));
	}
};
/** @line 237 */
(a) => {
	a.type === "updated" &&
		a.query.queryHash === s.queryHash &&
		s.state.data !== void 0 &&
		(r(), o(this.createResult(s, e)));
};
/** @line 237 */
(e) => {
	"updated" === e.type &&
		e.query.queryHash === i.queryHash &&
		void 0 !== i.state.data &&
		(r(), t(this.createResult(i, s)));
};
/** @line 258 */
(class {
	#executeFetch;
	#currentResult;
	static {
		({
			method(fetchOptions) {
				return this.#executeFetch({
					...fetchOptions,
					cancelRefetch: fetchOptions.cancelRefetch ?? true,
				}).then(() => {
					this.updateResult();
					return this.#currentResult;
				});
			},
		});
	}
});
/** @line 267 */
(class {
	#updateQuery;
	#currentQuery;
	static {
		({
			method(fetchOptions) {
				this.#updateQuery();
				let promise = this.#currentQuery.fetch(this.options, fetchOptions);
				if (!fetchOptions?.throwOnError) promise = promise.catch(noop);
				return promise;
			},
		});
	}
});
/** @line 267 */
(class {
	#P;
	#t;
	static {
		({
			method(t) {
				this.#P();
				let e = this.#t.fetch(this.options, t);
				return (t?.throwOnError || (e = e.catch(v)), e);
			},
		});
	}
});
/** @line 276 */
(class {
	#clearStaleTimeout;
	#currentQuery;
	#currentResult;
	#shouldScheduleTimer;
	#staleTimeoutId;
	static {
		({
			method() {
				this.#clearStaleTimeout();
				const staleTime = resolveQueryValue(this.options.staleTime, this.#currentQuery);
				if (this.#currentResult.isStale || !this.#shouldScheduleTimer(staleTime)) return;
				const timeout = timeUntilStale(this.#currentResult.dataUpdatedAt, staleTime) + 1;
				this.#staleTimeoutId = timeoutManager.setTimeout(() => {
					if (!this.#currentResult.isStale) this.updateResult();
				}, timeout);
			},
		});
	}
});
/** @line 276 */
(class {
	#O;
	#t;
	#r;
	#m;
	#o;
	static {
		({
			method() {
				this.#O();
				let t = y(this.options.staleTime, this.#t);
				if (this.#r.isStale || !this.#m(t)) return;
				let e = V(this.#r.dataUpdatedAt, t) + 1;
				this.#o = M.setTimeout(() => {
					this.#r.isStale || this.updateResult();
				}, e);
			},
		});
	}
});
/** @line 288 */
(class {
	#clearRefetchInterval;
	#currentRefetchInterval;
	#shouldScheduleTimer;
	#refetchIntervalId;
	#executeFetch;
	static {
		({
			method(nextInterval) {
				this.#clearRefetchInterval();
				this.#currentRefetchInterval = nextInterval;
				if (
					this.#currentRefetchInterval === 0 ||
					!this.#shouldScheduleTimer(this.#currentRefetchInterval)
				)
					return;
				this.#refetchIntervalId = timeoutManager.setInterval(() => {
					if (this.options.refetchIntervalInBackground || focusManager.isFocused())
						this.#executeFetch();
				}, this.#currentRefetchInterval);
			},
		});
	}
});
/** @line 288 */
(class {
	#S;
	#f;
	#m;
	#l;
	#d;
	static {
		({
			method(t) {
				(this.#S(),
					(this.#f = t),
					!(this.#f === 0 || !this.#m(this.#f)) &&
						(this.#l = M.setInterval(() => {
							(this.options.refetchIntervalInBackground || D.isFocused()) && this.#d();
						}, this.#f)));
			},
		});
	}
});
/** @line 319 */
(class {
	#currentQuery;
	#currentResult;
	#currentResultOptions;
	#currentQueryInitialState;
	#lastQueryWithDefinedData;
	#selectInput;
	#selectFn;
	#selectResult;
	#selectError;
	static {
		({
			method(query, options) {
				const prevQuery = this.#currentQuery;
				const prevOptions = this.options;
				const prevResult = this.#currentResult;
				const prevResultOptions = this.#currentResultOptions;
				const queryInitialState =
					query !== prevQuery ? query.state : this.#currentQueryInitialState;
				const { state } = query;
				let newState = { ...state };
				let isPlaceholderData = false;
				let data;
				if (options._optimisticResults) {
					const mounted = this.hasListeners();
					const fetchOnMount = !mounted && shouldFetchOnMount(query, options);
					const fetchOptionally =
						mounted && shouldFetchOptionally(query, prevQuery, options, prevOptions);
					if (fetchOnMount || fetchOptionally)
						newState = {
							...newState,
							...fetchState(state.data, query.options),
						};
					if (options._optimisticResults === "isRestoring") newState.fetchStatus = "idle";
				}
				let { error, errorUpdatedAt, status } = newState;
				data = newState.data;
				let skipSelect = false;
				if (options.placeholderData !== void 0 && data === void 0 && status === "pending") {
					let placeholderData;
					const isMemoizedPlaceholder =
						prevResult?.isPlaceholderData &&
						options.placeholderData === prevResultOptions?.placeholderData;
					if (isMemoizedPlaceholder) {
						placeholderData = prevResult.data;
						skipSelect = true;
					} else
						placeholderData =
							typeof options.placeholderData === "function"
								? options.placeholderData(
										this.#lastQueryWithDefinedData?.state.data,
										this.#lastQueryWithDefinedData,
									)
								: options.placeholderData;
					if (isMemoizedPlaceholder || placeholderData !== void 0) {
						status = "success";
						data = replaceData(
							options.select && !skipSelect ? this.#selectInput : prevResult?.data,
							placeholderData,
							options,
						);
						isPlaceholderData = true;
					}
				}
				if (options.select && data !== void 0 && !skipSelect) {
					if (data === this.#selectInput && options.select === this.#selectFn)
						data = this.#selectResult;
					else
						try {
							this.#selectFn = options.select;
							this.#selectInput = data;
							data = options.select(data);
							data = replaceData(prevResult?.data, data, options);
							this.#selectResult = data;
							this.#selectError = null;
						} catch (selectError) {
							this.#selectError = selectError;
						}
				} else if (data === void 0) {
					this.#selectInput = void 0;
					this.#selectError = null;
				}
				if (this.#selectError) {
					error = this.#selectError;
					data = this.#selectResult;
					errorUpdatedAt = prevResult?.error === error ? prevResult.errorUpdatedAt : Date.now();
					status = "error";
					isPlaceholderData = false;
				}
				const isFetching = newState.fetchStatus === "fetching";
				const isPending = status === "pending";
				const isError = status === "error";
				const isLoading = isPending && isFetching;
				const hasData = data !== void 0;
				return {
					status,
					fetchStatus: newState.fetchStatus,
					isPending,
					isSuccess: status === "success",
					isError,
					isInitialLoading: isLoading,
					isLoading,
					data,
					dataUpdatedAt: newState.dataUpdatedAt,
					error,
					errorUpdatedAt,
					failureCount: newState.fetchFailureCount,
					failureReason: newState.fetchFailureReason,
					errorUpdateCount: newState.errorUpdateCount,
					isFetched: query.isFetched(),
					isFetchedAfterMount:
						newState.dataUpdateCount > queryInitialState.dataUpdateCount ||
						newState.errorUpdateCount > queryInitialState.errorUpdateCount,
					isFetching,
					isRefetching: isFetching && !isPending,
					isLoadingError: isError && !hasData,
					isPaused: newState.fetchStatus === "paused",
					isPlaceholderData,
					isRefetchError: isError && hasData,
					isStale: isStale(query, options),
					refetch: this.refetch,
					isEnabled: resolveQueryValue(options.enabled, query) !== false,
				};
			},
		});
	}
});
/** @line 319 */
(class {
	#t;
	#r;
	#i;
	#s;
	#c;
	#u;
	#a;
	#h;
	#n;
	static {
		({
			method(t, e) {
				let s = this.#t,
					r = this.options,
					i = this.#r,
					n = this.#i,
					o = t !== s ? t.state : this.#s,
					{ state: a } = t,
					u = { ...a },
					c = !1,
					h;
				if (e._optimisticResults) {
					let b = this.hasListeners(),
						C = !b && xt(t, e),
						F = b && kt(t, s, e, r);
					((C || F) && (u = { ...u, ...ct(a.data, t.options) }),
						e._optimisticResults === "isRestoring" && (u.fetchStatus = "idle"));
				}
				let { error: l, errorUpdatedAt: m, status: g } = u;
				h = u.data;
				let S = !1;
				if (e.placeholderData !== void 0 && h === void 0 && g === "pending") {
					let b,
						C = i?.isPlaceholderData && e.placeholderData === n?.placeholderData;
					(C
						? ((b = i.data), (S = !0))
						: (b =
								typeof e.placeholderData == "function"
									? e.placeholderData(this.#c?.state.data, this.#c)
									: e.placeholderData),
						(C || b !== void 0) &&
							((g = "success"), (h = H(e.select && !S ? this.#u : i?.data, b, e)), (c = !0)));
				}
				if (e.select && h !== void 0 && !S)
					if (h === this.#u && e.select === this.#a) h = this.#h;
					else
						try {
							((this.#a = e.select),
								(this.#u = h),
								(h = e.select(h)),
								(h = H(i?.data, h, e)),
								(this.#h = h),
								(this.#n = null));
						} catch (b) {
							this.#n = b;
						}
				else h === void 0 && ((this.#u = void 0), (this.#n = null));
				this.#n &&
					((l = this.#n),
					(h = this.#h),
					(m = i?.error === l ? i.errorUpdatedAt : Date.now()),
					(g = "error"),
					(c = !1));
				let d = u.fetchStatus === "fetching",
					p = g === "pending",
					P = g === "error",
					O = p && d,
					w = h !== void 0;
				return {
					status: g,
					fetchStatus: u.fetchStatus,
					isPending: p,
					isSuccess: g === "success",
					isError: P,
					isInitialLoading: O,
					isLoading: O,
					data: h,
					dataUpdatedAt: u.dataUpdatedAt,
					error: l,
					errorUpdatedAt: m,
					failureCount: u.fetchFailureCount,
					failureReason: u.fetchFailureReason,
					errorUpdateCount: u.errorUpdateCount,
					isFetched: t.isFetched(),
					isFetchedAfterMount:
						u.dataUpdateCount > o.dataUpdateCount || u.errorUpdateCount > o.errorUpdateCount,
					isFetching: d,
					isRefetching: d && !p,
					isLoadingError: P && !w,
					isPaused: u.fetchStatus === "paused",
					isPlaceholderData: c,
					isRefetchError: P && w,
					isStale: ft(t, e),
					refetch: this.refetch,
					isEnabled: y(e.enabled, t) !== !1,
				};
			},
		});
	}
});
/** @line 319 */
(class {
	#b;
	#O;
	#C;
	#g;
	#w;
	#Q;
	#S;
	#P;
	#R;
	static {
		({
			method(t, e) {
				let s,
					i = this.#b,
					r = this.options,
					n = this.#O,
					a = this.#C,
					u = t !== i ? t.state : this.#g,
					{ state: o } = t,
					h = { ...o },
					c = !1;
				if (e._optimisticResults) {
					let s = this.hasListeners(),
						n = !s && th(t, e),
						a = s && tl(t, i, e, r);
					((n || a) && (h = { ...h, ...tn(o.data, t.options) }),
						"isRestoring" === e._optimisticResults && (h.fetchStatus = "idle"));
				}
				let { error: l, errorUpdatedAt: d, status: f } = h;
				s = h.data;
				let p = !1;
				if (void 0 !== e.placeholderData && void 0 === s && "pending" === f) {
					let t,
						i = n?.isPlaceholderData && e.placeholderData === a?.placeholderData;
					(i
						? ((t = n.data), (p = !0))
						: (t =
								"function" == typeof e.placeholderData
									? e.placeholderData(this.#w?.state.data, this.#w)
									: e.placeholderData),
						(i || void 0 !== t) &&
							((f = "success"), (s = T(e.select && !p ? this.#Q : n?.data, t, e)), (c = !0)));
				}
				if (e.select && void 0 !== s && !p)
					if (s === this.#Q && e.select === this.#S) s = this.#P;
					else
						try {
							((this.#S = e.select),
								(this.#Q = s),
								(s = e.select(s)),
								(s = T(n?.data, s, e)),
								(this.#P = s),
								(this.#R = null));
						} catch (t) {
							this.#R = t;
						}
				else void 0 === s && ((this.#Q = void 0), (this.#R = null));
				this.#R &&
					((l = this.#R),
					(s = this.#P),
					(d = n?.error === l ? n.errorUpdatedAt : Date.now()),
					(f = "error"),
					(c = !1));
				let y = "fetching" === h.fetchStatus,
					m = "pending" === f,
					v = "error" === f,
					g = m && y,
					O = void 0 !== s;
				return {
					status: f,
					fetchStatus: h.fetchStatus,
					isPending: m,
					isSuccess: "success" === f,
					isError: v,
					isInitialLoading: g,
					isLoading: g,
					data: s,
					dataUpdatedAt: h.dataUpdatedAt,
					error: l,
					errorUpdatedAt: d,
					failureCount: h.fetchFailureCount,
					failureReason: h.fetchFailureReason,
					errorUpdateCount: h.errorUpdateCount,
					isFetched: t.isFetched(),
					isFetchedAfterMount:
						h.dataUpdateCount > u.dataUpdateCount || h.errorUpdateCount > u.errorUpdateCount,
					isFetching: y,
					isRefetching: y && !m,
					isLoadingError: v && !O,
					isPaused: "paused" === h.fetchStatus,
					isPlaceholderData: c,
					isRefetchError: v && O,
					isStale: td(t, e),
					refetch: this.refetch,
					isEnabled: !1 !== b(e.enabled, t),
				};
			},
		});
	}
});
/** @line 416 */
(class {
	#currentResult;
	#currentQuery;
	#currentResultOptions;
	#lastQueryWithDefinedData;
	#trackedProps;
	#client;
	static {
		({
			method() {
				const prevResult = this.#currentResult;
				const nextResult = this.createResult(this.#currentQuery, this.options);
				this.#currentResultOptions = this.options;
				if (this.#currentQuery.state.data !== void 0)
					this.#lastQueryWithDefinedData = this.#currentQuery;
				if (shallowEqualObjects(nextResult, prevResult)) return;
				this.#currentResult = nextResult;
				const shouldNotifyListeners = () => {
					if (!prevResult) return true;
					const { notifyOnChangeProps } = this.options;
					const notifyOnChangePropsValue =
						typeof notifyOnChangeProps === "function" ? notifyOnChangeProps() : notifyOnChangeProps;
					if (
						notifyOnChangePropsValue === "all" ||
						(!notifyOnChangePropsValue && !this.#trackedProps.size)
					)
						return true;
					if (this.options.throwOnError && this.#currentResult.error !== prevResult.error)
						return true;
					for (const key of notifyOnChangePropsValue ?? this.#trackedProps)
						if (this.#currentResult[key] !== prevResult[key]) return true;
					return false;
				};
				const notifyListeners = shouldNotifyListeners();
				notifyManager.batch(() => {
					if (notifyListeners)
						this.listeners.forEach((listener) => {
							listener(this.#currentResult);
						});
					this.#client.getQueryCache().notify({
						query: this.#currentQuery,
						type: "observerResultsUpdated",
					});
				});
			},
		});
	}
});
/** @line 416 */
(class {
	#r;
	#t;
	#i;
	#c;
	#p;
	#e;
	static {
		({
			method() {
				let t = this.#r,
					e = this.createResult(this.#t, this.options);
				if (
					((this.#i = this.options), this.#t.state.data !== void 0 && (this.#c = this.#t), T(e, t))
				)
					return;
				this.#r = e;
				let r = (() => {
					if (!t) return !0;
					let { notifyOnChangeProps: i } = this.options,
						n = typeof i == "function" ? i() : i;
					if (
						n === "all" ||
						(!n && !this.#p.size) ||
						(this.options.throwOnError && this.#r.error !== t.error)
					)
						return !0;
					for (let o of n ?? this.#p) if (this.#r[o] !== t[o]) return !0;
					return !1;
				})();
				f.batch(() => {
					(r &&
						this.listeners.forEach((i) => {
							i(this.#r);
						}),
						this.#e.getQueryCache().notify({ query: this.#t, type: "observerResultsUpdated" }));
				});
			},
		});
	}
});
/** @line 416 */
(class {
	#O;
	#b;
	#C;
	#w;
	#T;
	#l;
	static {
		({
			method() {
				let t = this.#O,
					e = this.createResult(this.#b, this.options);
				if (
					((this.#C = this.options), void 0 !== this.#b.state.data && (this.#w = this.#b), w(e, t))
				)
					return;
				this.#O = e;
				let s = (() => {
					if (!t) return !0;
					let { notifyOnChangeProps: e } = this.options,
						s = "function" == typeof e ? e() : e;
					if (
						"all" === s ||
						(!s && !this.#T.size) ||
						(this.options.throwOnError && this.#O.error !== t.error)
					)
						return !0;
					for (let e of s ?? this.#T) if (this.#O[e] !== t[e]) return !0;
					return !1;
				})();
				J.batch(() => {
					(s &&
						this.listeners.forEach((t) => {
							t(this.#O);
						}),
						this.#l.getQueryCache().notify({ query: this.#b, type: "observerResultsUpdated" }));
				});
			},
		});
	}
});
/** @line 423 */
(class {
	#trackedProps;
	#currentResult;
	static {
		() => {
			if (!prevResult) return true;
			const { notifyOnChangeProps } = this.options;
			const notifyOnChangePropsValue =
				typeof notifyOnChangeProps === "function" ? notifyOnChangeProps() : notifyOnChangeProps;
			if (
				notifyOnChangePropsValue === "all" ||
				(!notifyOnChangePropsValue && !this.#trackedProps.size)
			)
				return true;
			if (this.options.throwOnError && this.#currentResult.error !== prevResult.error) return true;
			for (const key of notifyOnChangePropsValue ?? this.#trackedProps)
				if (this.#currentResult[key] !== prevResult[key]) return true;
			return false;
		};
	}
});
/** @line 423 */
(class {
	#p;
	#r;
	static {
		() => {
			if (!t) return !0;
			let { notifyOnChangeProps: i } = this.options,
				n = typeof i == "function" ? i() : i;
			if (
				n === "all" ||
				(!n && !this.#p.size) ||
				(this.options.throwOnError && this.#r.error !== t.error)
			)
				return !0;
			for (let o of n ?? this.#p) if (this.#r[o] !== t[o]) return !0;
			return !1;
		};
	}
});
/** @line 423 */
(class {
	#T;
	#O;
	static {
		() => {
			if (!t) return !0;
			let { notifyOnChangeProps: e } = this.options,
				s = "function" == typeof e ? e() : e;
			if (
				"all" === s ||
				(!s && !this.#T.size) ||
				(this.options.throwOnError && this.#O.error !== t.error)
			)
				return !0;
			for (let e of s ?? this.#T) if (this.#O[e] !== t[e]) return !0;
			return !1;
		};
	}
});
/** @line 433 */
(class {
	#currentResult;
	#client;
	#currentQuery;
	static {
		() => {
			if (notifyListeners)
				this.listeners.forEach((listener) => {
					listener(this.#currentResult);
				});
			this.#client.getQueryCache().notify({
				query: this.#currentQuery,
				type: "observerResultsUpdated",
			});
		};
	}
});
/** @line 433 */
(class {
	#r;
	#e;
	#t;
	static {
		() => {
			(r &&
				this.listeners.forEach((i) => {
					i(this.#r);
				}),
				this.#e.getQueryCache().notify({ query: this.#t, type: "observerResultsUpdated" }));
		};
	}
});
/** @line 433 */
(class {
	#O;
	#l;
	#b;
	static {
		() => {
			(s &&
				this.listeners.forEach((t) => {
					t(this.#O);
				}),
				this.#l.getQueryCache().notify({ query: this.#b, type: "observerResultsUpdated" }));
		};
	}
});
/** @line 443 */
(class {
	#client;
	#currentQuery;
	#currentQueryInitialState;
	static {
		({
			method() {
				const query = this.#client.getQueryCache().build(this.#client, this.options);
				if (query === this.#currentQuery) return;
				const prevQuery = this.#currentQuery;
				this.#currentQuery = query;
				this.#currentQueryInitialState = query.state;
				if (this.hasListeners()) {
					prevQuery?.removeObserver(this);
					query.addObserver(this);
				}
			},
		});
	}
});
/** @line 443 */
(class {
	#e;
	#t;
	#s;
	static {
		({
			method() {
				let t = this.#e.getQueryCache().build(this.#e, this.options);
				if (t === this.#t) return;
				let e = this.#t;
				((this.#t = t),
					(this.#s = t.state),
					this.hasListeners() && (e?.removeObserver(this), t.addObserver(this)));
			},
		});
	}
});
/** @line 471 */
(function shouldLoadOnMount(query, options) {
	return (
		resolveQueryValue(options.enabled, query) !== false &&
		query.state.data === void 0 &&
		!(query.state.status === "error" && resolveQueryValue(options.retryOnMount, query) === false)
	);
});
/** @line 471 */
(function ie(t, e) {
	return (
		y(e.enabled, t) !== !1 &&
		t.state.data === void 0 &&
		!(t.state.status === "error" && y(e.retryOnMount, t) === !1)
	);
});
/** @line 481 */
(function th(t, e) {
	return (
		(!1 !== b(e.enabled, t) &&
			void 0 === t.state.data &&
			("error" !== t.state.status || !1 !== b(e.retryOnMount, t))) ||
		(void 0 !== t.state.data && tc(t, e, e.refetchOnMount))
	);
});
/** @line 493 */
(function shouldFetchOn(query, options, field) {
	if (
		resolveQueryValue(options.enabled, query) !== false &&
		resolveQueryValue(options.staleTime, query) !== "static"
	) {
		const value = resolveQueryValue(field, query);
		return value === "always" || (value !== false && isStale(query, options));
	}
	return false;
});
/** @line 493 */
(function lt(t, e, s) {
	if (y(e.enabled, t) !== !1 && y(e.staleTime, t) !== "static") {
		let r = y(s, t);
		return r === "always" || (r !== !1 && ft(t, e));
	}
	return !1;
});
/** @line 493 */
(function tc(t, e, s) {
	if (!1 !== b(e.enabled, t) && "static" !== b(e.staleTime, t)) {
		let i = b(s, t);
		return "always" === i || (!1 !== i && td(t, e));
	}
	return !1;
});
/** @line 509 */
(function shouldFetchOptionally(query, prevQuery, options, prevOptions) {
	return (
		(query !== prevQuery || resolveQueryValue(prevOptions.enabled, query) === false) &&
		(!options.suspense || query.state.status !== "error") &&
		isStale(query, options)
	);
});
/** @line 509 */
(function kt(t, e, s, r) {
	return (
		(t !== e || y(r.enabled, t) === !1) && (!s.suspense || t.state.status !== "error") && ft(t, s)
	);
});
/** @line 509 */
(function tl(t, e, s, i) {
	return (
		(t !== e || !1 === b(i.enabled, t)) && (!s.suspense || "error" !== t.state.status) && td(t, s)
	);
});
/**
 * @package @tanstack/query-core
 * @version 5.108.9
 * @source https://unpkg.com/@tanstack/query-core@5.108.9/build/modern/removable.js
 * @license MIT
 */
/** @line 23 */
(class {
	#gcTimeout;
	static {
		({
			method() {
				this.clearGcTimeout();
				if (isValidTimeout(this.gcTime))
					this.#gcTimeout = timeoutManager.setTimeout(() => {
						this.optionalRemove();
					}, this.gcTime);
			},
		});
	}
});
/** @line 23 */
(class {
	#e;
	static {
		({
			method() {
				(this.clearGcTimeout(),
					z(this.gcTime) &&
						(this.#e = M.setTimeout(() => {
							this.optionalRemove();
						}, this.gcTime)));
			},
		});
	}
});
/** @line 23 */
(class {
	#n;
	static {
		({
			method() {
				(this.clearGcTimeout(),
					m(this.gcTime) &&
						(this.#n = f.setTimeout(() => {
							this.optionalRemove();
						}, this.gcTime)));
			},
		});
	}
});
/**
 * @package @tanstack/query-core
 * @version 5.108.9
 * @source https://unpkg.com/@tanstack/query-core@5.108.9/build/modern/retryer.js
 * @license MIT
 */
/** @line 65 */
(function createRetryer(config) {
	let isRetryCancelled = false;
	let failureCount = 0;
	let continueFn;
	let status = "pending";
	let promiseResolve;
	let promiseReject;
	const promise = new Promise((resolve2, reject2) => {
		promiseResolve = resolve2;
		promiseReject = reject2;
	});
	promise.catch(noop);
	const isResolved = () => status !== "pending";
	const cancel = (cancelOptions) => {
		if (!isResolved()) {
			const error = new CancelledError(cancelOptions);
			reject(error);
			config.onCancel?.(error);
		}
	};
	const cancelRetry = () => {
		isRetryCancelled = true;
	};
	const continueRetry = () => {
		isRetryCancelled = false;
	};
	const canContinue = () =>
		focusManager.isFocused() &&
		(config.networkMode === "always" || onlineManager.isOnline()) &&
		config.canRun();
	const canStart = () => canFetch(config.networkMode) && config.canRun();
	const resolve = (value) => {
		if (!isResolved()) {
			continueFn?.();
			status = "resolved";
			promiseResolve(value);
		}
	};
	const reject = (value) => {
		if (!isResolved()) {
			continueFn?.();
			status = "rejected";
			promiseReject(value);
		}
	};
	const pause = (canResume) => {
		return new Promise((continueResolve) => {
			continueFn = (value) => {
				if (isResolved() || canResume()) continueResolve(value);
			};
			config.onPause?.();
		}).then(() => {
			continueFn = void 0;
			if (!isResolved()) config.onContinue?.();
		});
	};
	const run = () => {
		if (isResolved()) return;
		let promiseOrValue;
		const initialPromise = failureCount === 0 ? config.initialPromise : void 0;
		try {
			promiseOrValue = initialPromise ?? config.fn();
		} catch (error) {
			promiseOrValue = Promise.reject(error);
		}
		Promise.resolve(promiseOrValue)
			.then(resolve)
			.catch((error) => {
				if (isResolved()) return;
				const retry = config.retry ?? (isServer2() ? 0 : 3);
				const retryDelay = config.retryDelay ?? defaultRetryDelay;
				const delay =
					typeof retryDelay === "function" ? retryDelay(failureCount, error) : retryDelay;
				const shouldRetry =
					retry === true ||
					(typeof retry === "number" && failureCount < retry) ||
					(typeof retry === "function" && retry(failureCount, error));
				if (isRetryCancelled || !shouldRetry) {
					reject(error);
					return;
				}
				failureCount++;
				config.onFail?.(failureCount, error);
				sleep(delay)
					.then(() => {
						return isResolved() || canContinue() ? void 0 : pause(canContinue);
					})
					.then(() => {
						if (isRetryCancelled) reject(error);
						else run();
					});
			});
	};
	return {
		promise,
		status: () => status,
		cancel,
		continue: () => {
			continueFn?.();
			return promise;
		},
		cancelRetry,
		continueRetry,
		canStart,
		start: () => {
			if (canStart()) run();
			else pause(canStart).then(run);
			return promise;
		},
	};
});
/** @line 65 */
(function J(t) {
	let e = !1,
		s = 0,
		r,
		i = "pending",
		n,
		o,
		a = new Promise((O, w) => {
			((n = O), (o = w));
		});
	a.catch(v);
	let u = () => i !== "pending",
		c = (O) => {
			if (!u()) {
				let w = new I(O);
				(d(w), t.onCancel?.(w));
			}
		},
		h = () => {
			e = !0;
		},
		l = () => {
			e = !1;
		},
		m = () => D.isFocused() && (t.networkMode === "always" || q.isOnline()) && t.canRun(),
		g = () => ht(t.networkMode) && t.canRun(),
		S = (O) => {
			u() || (r?.(), (i = "resolved"), n(O));
		},
		d = (O) => {
			u() || (r?.(), (i = "rejected"), o(O));
		},
		p = (O) =>
			new Promise((w) => {
				((r = (b) => {
					(u() || O()) && w(b);
				}),
					t.onPause?.());
			}).then(() => {
				((r = void 0), u() || t.onContinue?.());
			}),
		P = () => {
			if (u()) return;
			let O,
				w = s === 0 ? t.initialPromise : void 0;
			try {
				O = w ?? t.fn();
			} catch (b) {
				O = Promise.reject(b);
			}
			Promise.resolve(O)
				.then(S)
				.catch((b) => {
					if (u()) return;
					let C = t.retry ?? (k() ? 0 : 3),
						F = t.retryDelay ?? re,
						Vt = typeof F == "function" ? F(s, b) : F,
						Gt = C === !0 || (typeof C == "number" && s < C) || (typeof C == "function" && C(s, b));
					if (e || !Gt) {
						d(b);
						return;
					}
					(s++,
						t.onFail?.(s, b),
						Ot(Vt)
							.then(() => (u() || m() ? void 0 : p(m)))
							.then(() => {
								e ? d(b) : P();
							}));
				});
		};
	return {
		promise: a,
		status: () => i,
		cancel: c,
		continue: () => (r?.(), a),
		cancelRetry: h,
		continueRetry: l,
		canStart: g,
		start: () => (g() ? P() : p(g).then(P), a),
	};
});
/** @line 107 */
(canResume) => {
	return new Promise((continueResolve) => {
		continueFn = (value) => {
			if (isResolved() || canResume()) continueResolve(value);
		};
		config.onPause?.();
	}).then(() => {
		continueFn = void 0;
		if (!isResolved()) config.onContinue?.();
	});
};
/** @line 107 */
(O) =>
	new Promise((w) => {
		((r = (b) => {
			(u() || O()) && w(b);
		}),
			t.onPause?.());
	}).then(() => {
		((r = void 0), u() || t.onContinue?.());
	});
/** @line 118 */
() => {
	if (isResolved()) return;
	let promiseOrValue;
	const initialPromise = failureCount === 0 ? config.initialPromise : void 0;
	try {
		promiseOrValue = initialPromise ?? config.fn();
	} catch (error) {
		promiseOrValue = Promise.reject(error);
	}
	Promise.resolve(promiseOrValue)
		.then(resolve)
		.catch((error) => {
			if (isResolved()) return;
			const retry = config.retry ?? (isServer2() ? 0 : 3);
			const retryDelay = config.retryDelay ?? defaultRetryDelay;
			const delay = typeof retryDelay === "function" ? retryDelay(failureCount, error) : retryDelay;
			const shouldRetry =
				retry === true ||
				(typeof retry === "number" && failureCount < retry) ||
				(typeof retry === "function" && retry(failureCount, error));
			if (isRetryCancelled || !shouldRetry) {
				reject(error);
				return;
			}
			failureCount++;
			config.onFail?.(failureCount, error);
			sleep(delay)
				.then(() => {
					return isResolved() || canContinue() ? void 0 : pause(canContinue);
				})
				.then(() => {
					if (isRetryCancelled) reject(error);
					else run();
				});
		});
};
/** @line 118 */
() => {
	if (u()) return;
	let O,
		w = s === 0 ? t.initialPromise : void 0;
	try {
		O = w ?? t.fn();
	} catch (b) {
		O = Promise.reject(b);
	}
	Promise.resolve(O)
		.then(S)
		.catch((b) => {
			if (u()) return;
			let C = t.retry ?? (k() ? 0 : 3),
				F = t.retryDelay ?? re,
				Vt = typeof F == "function" ? F(s, b) : F,
				Gt = C === !0 || (typeof C == "number" && s < C) || (typeof C == "function" && C(s, b));
			if (e || !Gt) {
				d(b);
				return;
			}
			(s++,
				t.onFail?.(s, b),
				Ot(Vt)
					.then(() => (u() || m() ? void 0 : p(m)))
					.then(() => {
						e ? d(b) : P();
					}));
		});
};
/** @line 127 */
(error) => {
	if (isResolved()) return;
	const retry = config.retry ?? (isServer2() ? 0 : 3);
	const retryDelay = config.retryDelay ?? defaultRetryDelay;
	const delay = typeof retryDelay === "function" ? retryDelay(failureCount, error) : retryDelay;
	const shouldRetry =
		retry === true ||
		(typeof retry === "number" && failureCount < retry) ||
		(typeof retry === "function" && retry(failureCount, error));
	if (isRetryCancelled || !shouldRetry) {
		reject(error);
		return;
	}
	failureCount++;
	config.onFail?.(failureCount, error);
	sleep(delay)
		.then(() => {
			return isResolved() || canContinue() ? void 0 : pause(canContinue);
		})
		.then(() => {
			if (isRetryCancelled) reject(error);
			else run();
		});
};
/** @line 127 */
(b) => {
	if (u()) return;
	let C = t.retry ?? (k() ? 0 : 3),
		F = t.retryDelay ?? re,
		Vt = typeof F == "function" ? F(s, b) : F,
		Gt = C === !0 || (typeof C == "number" && s < C) || (typeof C == "function" && C(s, b));
	if (e || !Gt) {
		d(b);
		return;
	}
	(s++,
		t.onFail?.(s, b),
		Ot(Vt)
			.then(() => (u() || m() ? void 0 : p(m)))
			.then(() => {
				e ? d(b) : P();
			}));
};
/**
 * @package @tanstack/query-core
 * @version 5.108.9
 * @source https://unpkg.com/@tanstack/query-core@5.108.9/build/modern/streamedQuery.js
 * @license MIT
 */
/** @line 23 */
(function streamedQuery({
	streamFn,
	refetchMode = "reset",
	reducer = (items, chunk) => [...items, chunk],
	initialValue = [],
}) {
	return async (context) => {
		const signal = context[fetchSignal];
		if (signal?.aborted) return initialValue;
		const query = context.client.getQueryCache().find({
			queryKey: context.queryKey,
			exact: true,
		});
		const isRefetch = !!query && query.isFetched();
		if (isRefetch && refetchMode === "reset")
			query.setState({
				...query.resetState,
				fetchStatus: "fetching",
			});
		let result = initialValue;
		let cancelled = false;
		const streamFnContext = addConsumeAwareSignal(
			{
				client: context.client,
				meta: context.meta,
				queryKey: context.queryKey,
				pageParam: context.pageParam,
				direction: context.direction,
			},
			() => context.signal,
			() => (cancelled = true),
			signal,
		);
		const isStreamInactive = () => cancelled || signal?.aborted === true;
		const stream = await streamFn(streamFnContext);
		const isReplaceRefetch = isRefetch && refetchMode === "replace";
		for await (const chunk of stream) {
			if (isStreamInactive()) break;
			if (isReplaceRefetch) result = reducer(result, chunk);
			else
				context.client.setQueryData(context.queryKey, (prev) =>
					reducer(prev === void 0 ? initialValue : prev, chunk),
				);
		}
		if (isReplaceRefetch && !isStreamInactive())
			context.client.setQueryData(context.queryKey, result);
		const data = context.client.getQueryData(context.queryKey);
		return data === void 0 ? initialValue : data;
	};
});
/** @line 23 */
(function Lt({
	streamFn: t,
	refetchMode: e = "reset",
	reducer: s = (i, n) => [...i, n],
	initialValue: r = [],
}) {
	return async (i) => {
		let n = i[x];
		if (n?.aborted) return r;
		let o = i.client.getQueryCache().find({ queryKey: i.queryKey, exact: !0 }),
			a = !!o && o.isFetched();
		a && e === "reset" && o.setState({ ...o.resetState, fetchStatus: "fetching" });
		let u = r,
			c = !1,
			h = $(
				{
					client: i.client,
					meta: i.meta,
					queryKey: i.queryKey,
					pageParam: i.pageParam,
					direction: i.direction,
				},
				() => i.signal,
				() => (c = !0),
				n,
			),
			l = () => c || n?.aborted === !0,
			m = await t(h),
			g = a && e === "replace";
		for await (let d of m) {
			if (l()) break;
			g ? (u = s(u, d)) : i.client.setQueryData(i.queryKey, (p) => s(p === void 0 ? r : p, d));
		}
		g && !l() && i.client.setQueryData(i.queryKey, u);
		let S = i.client.getQueryData(i.queryKey);
		return S === void 0 ? r : S;
	};
});
/** @line 23 */
(function tS({
	streamFn: t,
	refetchMode: e = "reset",
	reducer: s = (t, e) => [...t, e],
	initialValue: i = [],
}) {
	return async (r) => {
		let n = r[U];
		if (n?.aborted) return i;
		let a = r.client.getQueryCache().find({ queryKey: r.queryKey, exact: !0 }),
			u = !!a && a.isFetched();
		u && "reset" === e && a.setState({ ...a.resetState, fetchStatus: "fetching" });
		let o = i,
			h = !1,
			c = k(
				{
					client: r.client,
					meta: r.meta,
					queryKey: r.queryKey,
					pageParam: r.pageParam,
					direction: r.direction,
				},
				() => r.signal,
				() => (h = !0),
				n,
			),
			l = () => h || n?.aborted === !0,
			d = await t(c),
			f = u && "replace" === e;
		for await (let t of d) {
			if (l()) break;
			f ? (o = s(o, t)) : r.client.setQueryData(r.queryKey, (e) => s(void 0 === e ? i : e, t));
		}
		f && !l() && r.client.setQueryData(r.queryKey, o);
		let p = r.client.getQueryData(r.queryKey);
		return void 0 === p ? i : p;
	};
});
/** @line 24 */
async (context) => {
	const signal = context[fetchSignal];
	if (signal?.aborted) return initialValue;
	const query = context.client.getQueryCache().find({
		queryKey: context.queryKey,
		exact: true,
	});
	const isRefetch = !!query && query.isFetched();
	if (isRefetch && refetchMode === "reset")
		query.setState({
			...query.resetState,
			fetchStatus: "fetching",
		});
	let result = initialValue;
	let cancelled = false;
	const streamFnContext = addConsumeAwareSignal(
		{
			client: context.client,
			meta: context.meta,
			queryKey: context.queryKey,
			pageParam: context.pageParam,
			direction: context.direction,
		},
		() => context.signal,
		() => (cancelled = true),
		signal,
	);
	const isStreamInactive = () => cancelled || signal?.aborted === true;
	const stream = await streamFn(streamFnContext);
	const isReplaceRefetch = isRefetch && refetchMode === "replace";
	for await (const chunk of stream) {
		if (isStreamInactive()) break;
		if (isReplaceRefetch) result = reducer(result, chunk);
		else
			context.client.setQueryData(context.queryKey, (prev) =>
				reducer(prev === void 0 ? initialValue : prev, chunk),
			);
	}
	if (isReplaceRefetch && !isStreamInactive())
		context.client.setQueryData(context.queryKey, result);
	const data = context.client.getQueryData(context.queryKey);
	return data === void 0 ? initialValue : data;
};
/** @line 24 */
async (i) => {
	let n = i[x];
	if (n?.aborted) return r;
	let o = i.client.getQueryCache().find({ queryKey: i.queryKey, exact: !0 }),
		a = !!o && o.isFetched();
	a && e === "reset" && o.setState({ ...o.resetState, fetchStatus: "fetching" });
	let u = r,
		c = !1,
		h = $(
			{
				client: i.client,
				meta: i.meta,
				queryKey: i.queryKey,
				pageParam: i.pageParam,
				direction: i.direction,
			},
			() => i.signal,
			() => (c = !0),
			n,
		),
		l = () => c || n?.aborted === !0,
		m = await t(h),
		g = a && e === "replace";
	for await (let d of m) {
		if (l()) break;
		g ? (u = s(u, d)) : i.client.setQueryData(i.queryKey, (p) => s(p === void 0 ? r : p, d));
	}
	g && !l() && i.client.setQueryData(i.queryKey, u);
	let S = i.client.getQueryData(i.queryKey);
	return S === void 0 ? r : S;
};
/** @line 24 */
async (r) => {
	let n = r[U];
	if (n?.aborted) return i;
	let a = r.client.getQueryCache().find({ queryKey: r.queryKey, exact: !0 }),
		u = !!a && a.isFetched();
	u && "reset" === e && a.setState({ ...a.resetState, fetchStatus: "fetching" });
	let o = i,
		h = !1,
		c = k(
			{
				client: r.client,
				meta: r.meta,
				queryKey: r.queryKey,
				pageParam: r.pageParam,
				direction: r.direction,
			},
			() => r.signal,
			() => (h = !0),
			n,
		),
		l = () => h || n?.aborted === !0,
		d = await t(c),
		f = u && "replace" === e;
	for await (let t of d) {
		if (l()) break;
		f ? (o = s(o, t)) : r.client.setQueryData(r.queryKey, (e) => s(void 0 === e ? i : e, t));
	}
	f && !l() && r.client.setQueryData(r.queryKey, o);
	let p = r.client.getQueryData(r.queryKey);
	return void 0 === p ? i : p;
};
/**
 * @package @tanstack/query-core
 * @version 5.108.9
 * @source https://unpkg.com/@tanstack/query-core@5.108.9/build/modern/subscribable.js
 * @license MIT
 */
/** @line 27 */
({
	method(listener) {
		this.listeners.add(listener);
		this.onSubscribe();
		return () => {
			this.listeners.delete(listener);
			this.onUnsubscribe();
		};
	},
});
/**
 * @package @tanstack/query-core
 * @version 5.108.9
 * @source https://unpkg.com/@tanstack/query-core@5.108.9/build/modern/timeoutManager.js
 * @license MIT
 */
/** @line 47 */
(class {
	#providerCalled;
	#provider;
	static {
		({
			method(provider) {
				if (false) {
					if (this.#providerCalled && provider !== this.#provider)
						console.error(
							`[timeoutManager]: Switching provider after calls to previous provider might result in unexpected behavior.`,
							{
								previous: this.#provider,
								provider,
							},
						);
				}
				this.#provider = provider;
				if (false) this.#providerCalled = false;
			},
		});
	}
});
/**
 * @package @tanstack/query-core
 * @version 5.108.9
 * @source https://unpkg.com/@tanstack/query-core@5.108.9/build/modern/utils.js
 * @license MIT
 */
/** @line 61 */
(function matchQuery(filters, query) {
	const { type = "all", exact, fetchStatus, predicate, queryKey, stale } = filters;
	if (queryKey) {
		if (exact) {
			if (query.queryHash !== hashQueryKeyByOptions(queryKey, query.options)) return false;
		} else if (!partialMatchKey(query.queryKey, queryKey)) return false;
	}
	if (type !== "all") {
		const isActive = query.isActive();
		if (type === "active" && !isActive) return false;
		if (type === "inactive" && isActive) return false;
	}
	if (typeof stale === "boolean" && query.isStale() !== stale) return false;
	if (fetchStatus && fetchStatus !== query.state.fetchStatus) return false;
	if (predicate && !predicate(query)) return false;
	return true;
});
/** @line 61 */
(function j(t, e) {
	let { type: s = "all", exact: r, fetchStatus: i, predicate: n, queryKey: o, stale: a } = t;
	if (o) {
		if (r) {
			if (e.queryHash !== L(o, e.options)) return !1;
		} else if (!E(e.queryKey, o)) return !1;
	}
	if (s !== "all") {
		let u = e.isActive();
		if ((s === "active" && !u) || (s === "inactive" && u)) return !1;
	}
	return !(
		(typeof a == "boolean" && e.isStale() !== a) ||
		(i && i !== e.state.fetchStatus) ||
		(n && !n(e))
	);
});
/** @line 61 */
(function g(t, e) {
	let { type: s = "all", exact: i, fetchStatus: r, predicate: n, queryKey: a, stale: u } = t;
	if (a) {
		if (i) {
			if (e.queryHash !== C(a, e.options)) return !1;
		} else if (!S(e.queryKey, a)) return !1;
	}
	if ("all" !== s) {
		let t = e.isActive();
		if (("active" === s && !t) || ("inactive" === s && t)) return !1;
	}
	return (
		("boolean" != typeof u || e.isStale() === u) &&
		(!r || r === e.state.fetchStatus) &&
		(!n || !!n(e))
	);
});
/** @line 94 */
(function matchMutation(filters, mutation) {
	const { exact, status, predicate, mutationKey } = filters;
	if (mutationKey) {
		if (!mutation.options.mutationKey) return false;
		if (exact) {
			if (hashKey(mutation.options.mutationKey) !== hashKey(mutationKey)) return false;
		} else if (!partialMatchKey(mutation.options.mutationKey, mutationKey)) return false;
	}
	if (status && mutation.state.status !== status) return false;
	if (predicate && !predicate(mutation)) return false;
	return true;
});
/** @line 94 */
(function N(t, e) {
	let { exact: s, status: r, predicate: i, mutationKey: n } = t;
	if (n) {
		if (!e.options.mutationKey) return !1;
		if (s) {
			if (R(e.options.mutationKey) !== R(n)) return !1;
		} else if (!E(e.options.mutationKey, n)) return !1;
	}
	return !((r && e.state.status !== r) || (i && !i(e)));
});
/** @line 94 */
(function O(t, e) {
	let { exact: s, status: i, predicate: r, mutationKey: n } = t;
	if (n) {
		if (!e.options.mutationKey) return !1;
		if (s) {
			if (R(e.options.mutationKey) !== R(n)) return !1;
		} else if (!S(e.options.mutationKey, n)) return !1;
	}
	return (!i || e.state.status === i) && (!r || !!r(e));
});
/** @line 126 */
(function hashKey(queryKey) {
	return JSON.stringify(queryKey, (_, val) =>
		isPlainObject(val)
			? Object.keys(val)
					.sort()
					.reduce((result, key) => {
						result[key] = val[key];
						return result;
					}, {})
			: val,
	);
});
/** @line 126 */
(function R(t) {
	return JSON.stringify(t, (e, s) =>
		st(s)
			? Object.keys(s)
					.sort()
					.reduce((r, i) => ((r[i] = s[i]), r), {})
			: s,
	);
});
/** @line 127 */
(_, val) =>
	isPlainObject(val)
		? Object.keys(val)
				.sort()
				.reduce((result, key) => {
					result[key] = val[key];
					return result;
				}, {})
		: val;
/** @line 127 */
(e, s) =>
	st(s)
		? Object.keys(s)
				.sort()
				.reduce((r, i) => ((r[i] = s[i]), r), {})
		: s;
/** @line 132 */
(function partialMatchKey(a, b) {
	if (a === b) return true;
	if (typeof a !== typeof b) return false;
	if (a && b && typeof a === "object" && typeof b === "object") {
		if (Array.isArray(a) !== Array.isArray(b)) return false;
		if (Array.isArray(a) && Array.isArray(b)) {
			if (b.length > a.length) return false;
			for (let i = 0; i < b.length; i++) if (!partialMatchKey(a[i], b[i])) return false;
			return true;
		}
		const bKeys = Object.keys(b);
		for (const key of bKeys) if (!partialMatchKey(a[key], b[key])) return false;
		return true;
	}
	return false;
});
/** @line 132 */
(function E(t, e) {
	if (t === e) return !0;
	if (typeof t != typeof e) return !1;
	if (t && e && typeof t == "object" && typeof e == "object") {
		if (Array.isArray(t) !== Array.isArray(e)) return !1;
		if (Array.isArray(t) && Array.isArray(e)) {
			if (e.length > t.length) return !1;
			for (let r = 0; r < e.length; r++) if (!E(t[r], e[r])) return !1;
			return !0;
		}
		let s = Object.keys(e);
		for (let r of s) if (!E(t[r], e[r])) return !1;
		return !0;
	}
	return !1;
});
/** @line 132 */
(function S(t, e) {
	if (t === e) return !0;
	if (typeof t != typeof e) return !1;
	if (t && e && "object" == typeof t && "object" == typeof e) {
		if (Array.isArray(t) !== Array.isArray(e)) return !1;
		if (Array.isArray(t) && Array.isArray(e)) {
			if (e.length > t.length) return !1;
			for (let s = 0; s < e.length; s++) if (!S(t[s], e[s])) return !1;
			return !0;
		}
		for (let s of Object.keys(e)) if (!S(t[s], e[s])) return !1;
		return !0;
	}
	return !1;
});
/** @line 149 */
(function replaceEqualDeep(a, b, depth = 0) {
	if (a === b) return a;
	if (depth > 500) return b;
	const array = isPlainArray(a) && isPlainArray(b);
	if (!array && !(isPlainObject(a) && isPlainObject(b))) return b;
	const aSize = (array ? a : Object.keys(a)).length;
	const bItems = array ? b : Object.keys(b);
	const bSize = bItems.length;
	const copy = array ? new Array(bSize) : {};
	let equalItems = 0;
	for (let i = 0; i < bSize; i++) {
		const key = array ? i : bItems[i];
		const aItem = a[key];
		const bItem = b[key];
		if (aItem === bItem) {
			copy[key] = aItem;
			if (array ? i < aSize : hasOwn.call(a, key)) equalItems++;
			continue;
		}
		if (
			aItem === null ||
			bItem === null ||
			typeof aItem !== "object" ||
			typeof bItem !== "object"
		) {
			copy[key] = bItem;
			continue;
		}
		const v = replaceEqualDeep(aItem, bItem, depth + 1);
		copy[key] = v;
		if (v === aItem) equalItems++;
	}
	return aSize === bSize && equalItems === aSize ? a : copy;
});
/** @line 149 */
(function U(t, e, s = 0) {
	if (t === e) return t;
	if (s > 500) return e;
	let r = mt(t) && mt(e);
	if (!r && !(st(t) && st(e))) return e;
	let i = (r ? t : Object.keys(t)).length,
		n = r ? e : Object.keys(e),
		o = n.length,
		a = r ? new Array(o) : {},
		u = 0;
	for (let c = 0; c < o; c++) {
		let h = r ? c : n[c],
			l = t[h],
			m = e[h];
		if (l === m) {
			((a[h] = l), (r ? c < i : bt.call(t, h)) && u++);
			continue;
		}
		if (l === null || m === null || typeof l != "object" || typeof m != "object") {
			a[h] = m;
			continue;
		}
		let g = U(l, m, s + 1);
		((a[h] = g), g === l && u++);
	}
	return i === o && u === i ? t : a;
});
/** @line 149 */
(function P(t, e, s = 0) {
	if (t === e) return t;
	if (s > 500) return e;
	let i = q(t) && q(e);
	if (!i && !(M(t) && M(e))) return e;
	let r = (i ? t : Object.keys(t)).length,
		n = i ? e : Object.keys(e),
		a = n.length,
		u = i ? Array(a) : {},
		o = 0;
	for (let h = 0; h < a; h++) {
		let a = i ? h : n[h],
			c = t[a],
			l = e[a];
		if (c === l) {
			((u[a] = c), (i ? h < r : Q.call(t, a)) && o++);
			continue;
		}
		if (null === c || null === l || "object" != typeof c || "object" != typeof l) {
			u[a] = l;
			continue;
		}
		let d = P(c, l, s + 1);
		((u[a] = d), d === c && o++);
	}
	return r === a && o === r ? t : u;
});
/** @line 184 */
(function shallowEqualObjects(a, b) {
	if (!b || Object.keys(a).length !== Object.keys(b).length) return false;
	for (const key of Object.keys(a)) if (!hasOwn.call(b, key) || a[key] !== b[key]) return false;
	return true;
});
/** @line 184 */
(function T(t, e) {
	if (!e || Object.keys(t).length !== Object.keys(e).length) return !1;
	for (let s of Object.keys(t)) if (!bt.call(e, s) || t[s] !== e[s]) return !1;
	return !0;
});
/** @line 203 */
(function isPlainObject(o) {
	if (!hasObjectPrototype(o)) return false;
	const objectPrototype = Object.getPrototypeOf(o);
	const ctor = objectPrototype?.constructor;
	if (ctor === void 0) return true;
	if (typeof ctor !== "function") return false;
	const prot = ctor.prototype;
	if (!hasObjectPrototype(prot)) return false;
	if (!prot.hasOwnProperty("isPrototypeOf")) return false;
	if (objectPrototype !== Object.prototype) return false;
	return true;
});
/** @line 203 */
(function st(t) {
	if (!vt(t)) return !1;
	let e = Object.getPrototypeOf(t),
		s = e?.constructor;
	if (s === void 0) return !0;
	if (typeof s != "function") return !1;
	let r = s.prototype;
	return !(!vt(r) || !r.hasOwnProperty("isPrototypeOf") || e !== Object.prototype);
});
/** @line 203 */
(function M(t) {
	if (!D(t)) return !1;
	let e = Object.getPrototypeOf(t),
		s = e?.constructor;
	if (void 0 === s) return !0;
	if ("function" != typeof s) return !1;
	let i = s.prototype;
	return !!D(i) && !!i.hasOwnProperty("isPrototypeOf") && e === Object.prototype;
});
/** @line 243 */
(function replaceData(prevData, data, options) {
	if (typeof options.structuralSharing === "function")
		return options.structuralSharing(prevData, data);
	else if (options.structuralSharing !== false) {
		if (false)
			try {
				return replaceEqualDeep(prevData, data);
			} catch (error) {
				console.error(
					`Structural sharing requires data to be JSON serializable. To fix this, turn off structuralSharing or return JSON-serializable data from your queryFn. [${options.queryHash}]: ${error}`,
				);
				throw error;
			}
		return replaceEqualDeep(prevData, data);
	}
	return data;
});
/** @line 243 */
(function H(t, e, s) {
	return typeof s.structuralSharing == "function"
		? s.structuralSharing(t, e)
		: s.structuralSharing !== !1
			? U(t, e)
			: e;
});
/** @line 243 */
(function T(t, e, s) {
	return "function" == typeof s.structuralSharing
		? s.structuralSharing(t, e)
		: !1 !== s.structuralSharing
			? P(t, e)
			: e;
});
/** @line 283 */
(function addToArray(items, item, max, prepend) {
	const newItems = prepend ? [item, ...items] : [...items, item];
	if (max && newItems.length > max) return prepend ? newItems.slice(0, max) : newItems.slice(-max);
	return newItems;
});
/** @line 283 */
(function rt(t, e, s, r) {
	let i = r ? [e, ...t] : [...t, e];
	return s && i.length > s ? (r ? i.slice(0, s) : i.slice(-s)) : i;
});
/** @line 309 */
(function ensureQueryFn(options, fetchOptions) {
	if (false) {
		if (options.queryFn === skipToken)
			console.error(
				`Attempted to invoke queryFn when set to skipToken. This is likely a configuration error. Query hash: '${options.queryHash}'`,
			);
	}
	if (!options.queryFn && fetchOptions?.initialPromise) return () => fetchOptions.initialPromise;
	if (!options.queryFn || options.queryFn === skipToken)
		return () =>
			Promise.reject(/* @__PURE__ */ new Error(`Missing queryFn: '${options.queryHash}'`));
	return options.queryFn;
});
/** @line 309 */
(function G(t, e) {
	return !t.queryFn && e?.initialPromise
		? () => e.initialPromise
		: !t.queryFn || t.queryFn === A
			? () => Promise.reject(new Error(`Missing queryFn: '${t.queryHash}'`))
			: t.queryFn;
});
/** @line 309 */
(function A(t, e) {
	return !t.queryFn && e?.initialPromise
		? () => e.initialPromise
		: t.queryFn && t.queryFn !== I
			? t.queryFn
			: () => Promise.reject(Error(`Missing queryFn: '${t.queryHash}'`));
});
/** @line 350 */
(function addConsumeAwareSignal(object, getSignal, onCancelled, internalSignal) {
	let consumed = false;
	let signal;
	Object.defineProperties(object, {
		[fetchSignal]: { value: internalSignal },
		signal: {
			enumerable: true,
			get: () => {
				signal ??= getSignal();
				if (consumed) return signal;
				consumed = true;
				if (signal.aborted) onCancelled();
				else signal.addEventListener("abort", onCancelled, { once: true });
				return signal;
			},
		},
	});
	return object;
});
/** @line 350 */
(function $(t, e, s, r) {
	let i = !1,
		n;
	return (
		Object.defineProperties(t, {
			[x]: { value: r },
			signal: {
				enumerable: !0,
				get: () => (
					(n ??= e()),
					i || ((i = !0), n.aborted ? s() : n.addEventListener("abort", s, { once: !0 })),
					n
				),
			},
		}),
		t
	);
});
/** @line 350 */
(function k(t, e, s, i) {
	let r,
		n = !1;
	return (
		Object.defineProperties(t, {
			[U]: { value: i },
			signal: {
				enumerable: !0,
				get: () => (
					(r ??= e()),
					n || ((n = !0), r.aborted ? s() : r.addEventListener("abort", s, { once: !0 })),
					r
				),
			},
		}),
		t
	);
});
/** @line 357 */
() => {
	signal ??= getSignal();
	if (consumed) return signal;
	consumed = true;
	if (signal.aborted) onCancelled();
	else signal.addEventListener("abort", onCancelled, { once: true });
	return signal;
};
/** @line 357 */
() => (
	(n ??= e()),
	i || ((i = !0), n.aborted ? s() : n.addEventListener("abort", s, { once: !0 })),
	n
);
