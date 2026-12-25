// Reference data only. Adapted from readable and minified builds, with isolated function wrappers and formatting.
// See REFERENCES-LICENSE.txt for upstream notices.
/**
 * @package @tanstack/react-query
 * @version 5.108.9
 * @source https://unpkg.com/@tanstack/react-query@5.108.9/build/modern/HydrationBoundary.js
 * @license MIT
 */
/** @line 48 */
({ children, options = {}, state, queryClient }) => {
	const client = useQueryClient(queryClient);
	const optionsRef = React7.useRef(options);
	React7.useEffect(() => {
		optionsRef.current = options;
	});
	const hydrationQueue = React7.useMemo(() => {
		if (state) {
			if (typeof state !== "object") return;
			const queryCache = client.getQueryCache();
			const queries = state.queries || [];
			const newQueries = [];
			const existingQueries = [];
			for (const dehydratedQuery of queries) {
				const existingQuery = queryCache.get(dehydratedQuery.queryHash);
				if (!existingQuery) newQueries.push(dehydratedQuery);
				else if (
					dehydratedQuery.state.dataUpdatedAt > existingQuery.state.dataUpdatedAt ||
					(dehydratedQuery.promise &&
						existingQuery.state.status !== "pending" &&
						existingQuery.state.fetchStatus !== "fetching" &&
						dehydratedQuery.dehydratedAt > existingQuery.state.dataUpdatedAt)
				)
					existingQueries.push(dehydratedQuery);
			}
			if (newQueries.length > 0) hydrate(client, { queries: newQueries }, optionsRef.current);
			if (existingQueries.length > 0) return existingQueries;
		}
	}, [client, state]);
	React7.useEffect(() => {
		if (hydrationQueue) hydrate(client, { queries: hydrationQueue }, optionsRef.current);
	}, [client, hydrationQueue]);
	return children;
};
/** @line 48 */
({ children: t, options: e = {}, state: r, queryClient: s }) => {
	let i = w(s),
		n = G.useRef(e);
	G.useEffect(() => {
		n.current = e;
	});
	let o = G.useMemo(() => {
		if (r) {
			if (typeof r != "object") return;
			let a = i.getQueryCache(),
				u = r.queries || [],
				c = [],
				h = [];
			for (let f of u) {
				let y = a.get(f.queryHash);
				y
					? (f.state.dataUpdatedAt > y.state.dataUpdatedAt ||
							(f.promise &&
								y.state.status !== "pending" &&
								y.state.fetchStatus !== "fetching" &&
								f.dehydratedAt > y.state.dataUpdatedAt)) &&
						h.push(f)
					: c.push(f);
			}
			if ((c.length > 0 && ht(i, { queries: c }, n.current), h.length > 0)) return h;
		}
	}, [i, r]);
	return (
		G.useEffect(() => {
			o && ht(i, { queries: o }, n.current);
		}, [i, o]),
		t
	);
};
/** @line 48 */
({ children: t, options: e = {}, state: s, queryClient: r }) => {
	let i = q(r),
		n = ec.useRef(e);
	ec.useEffect(() => {
		n.current = e;
	});
	let a = ec.useMemo(() => {
		if (s) {
			if ("object" != typeof s) return;
			let t = i.getQueryCache(),
				e = s.queries || [],
				r = [],
				a = [];
			for (let s of e) {
				let e = t.get(s.queryHash);
				e
					? (s.state.dataUpdatedAt > e.state.dataUpdatedAt ||
							(s.promise &&
								"pending" !== e.state.status &&
								"fetching" !== e.state.fetchStatus &&
								s.dehydratedAt > e.state.dataUpdatedAt)) &&
						a.push(s)
					: r.push(s);
			}
			if ((r.length > 0 && tv(i, { queries: r }, n.current), a.length > 0)) return a;
		}
	}, [i, s]);
	return (
		ec.useEffect(() => {
			a && tv(i, { queries: a }, n.current);
		}, [i, a]),
		t
	);
};
/** @line 54 */
() => {
	if (state) {
		if (typeof state !== "object") return;
		const queryCache = client.getQueryCache();
		const queries = state.queries || [];
		const newQueries = [];
		const existingQueries = [];
		for (const dehydratedQuery of queries) {
			const existingQuery = queryCache.get(dehydratedQuery.queryHash);
			if (!existingQuery) newQueries.push(dehydratedQuery);
			else if (
				dehydratedQuery.state.dataUpdatedAt > existingQuery.state.dataUpdatedAt ||
				(dehydratedQuery.promise &&
					existingQuery.state.status !== "pending" &&
					existingQuery.state.fetchStatus !== "fetching" &&
					dehydratedQuery.dehydratedAt > existingQuery.state.dataUpdatedAt)
			)
				existingQueries.push(dehydratedQuery);
		}
		if (newQueries.length > 0) hydrate(client, { queries: newQueries }, optionsRef.current);
		if (existingQueries.length > 0) return existingQueries;
	}
};
/** @line 54 */
() => {
	if (r) {
		if (typeof r != "object") return;
		let a = i.getQueryCache(),
			u = r.queries || [],
			c = [],
			h = [];
		for (let f of u) {
			let y = a.get(f.queryHash);
			y
				? (f.state.dataUpdatedAt > y.state.dataUpdatedAt ||
						(f.promise &&
							y.state.status !== "pending" &&
							y.state.fetchStatus !== "fetching" &&
							f.dehydratedAt > y.state.dataUpdatedAt)) &&
					h.push(f)
				: c.push(f);
		}
		if ((c.length > 0 && ht(i, { queries: c }, n.current), h.length > 0)) return h;
	}
};
/** @line 54 */
() => {
	if (s) {
		if ("object" != typeof s) return;
		let t = i.getQueryCache(),
			e = s.queries || [],
			r = [],
			a = [];
		for (let s of e) {
			let e = t.get(s.queryHash);
			e
				? (s.state.dataUpdatedAt > e.state.dataUpdatedAt ||
						(s.promise &&
							"pending" !== e.state.status &&
							"fetching" !== e.state.fetchStatus &&
							s.dehydratedAt > e.state.dataUpdatedAt)) &&
					a.push(s)
				: r.push(s);
		}
		if ((r.length > 0 && tv(i, { queries: r }, n.current), a.length > 0)) return a;
	}
};
/**
 * @package @tanstack/react-query
 * @version 5.108.9
 * @source https://unpkg.com/@tanstack/react-query@5.108.9/build/modern/QueryClientProvider.js
 * @license MIT
 */
/** @line 41 */
({ client, children }) => {
	React2.useEffect(() => {
		client.mount();
		return () => {
			client.unmount();
		};
	}, [client]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(QueryClientContext.Provider, {
		value: client,
		children,
	});
};
/** @line 41 */
({ client: t, children: e }) => (
	X.useEffect(
		() => (
			t.mount(),
			() => {
				t.unmount();
			}
		),
		[t],
	),
	(0, Pe.jsx)(mt.Provider, { value: t, children: e })
);
/**
 * @package @tanstack/react-query
 * @version 5.108.9
 * @source https://unpkg.com/@tanstack/react-query@5.108.9/build/modern/QueryErrorResetBoundary.js
 * @license MIT
 */
/** @line 10 */
(function createValue() {
	let isReset = false;
	return {
		/**
		 * Clears the reset state, so queries know not to try again until the boundary is reset again.
		 */
		clearReset: () => {
			isReset = false;
		},
		/**
		 * Resets any query errors within the boundary, so queries know they can try again.
		 */
		reset: () => {
			isReset = true;
		},
		/**
		 * Returns whether the boundary has been reset and not yet cleared.
		 * @returns `true` if the boundary has been reset and not yet cleared.
		 */
		isReset: () => {
			return isReset;
		},
	};
});
/** @line 10 */
(function Me() {
	let t = !1;
	return {
		clearReset: () => {
			t = !1;
		},
		reset: () => {
			t = !0;
		},
		isReset: () => t,
	};
});
/** @line 97 */
({ children }) => {
	const [value] = React3.useState(() => createValue());
	return /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(QueryErrorResetBoundaryContext.Provider, {
		value,
		children: typeof children === "function" ? children(value) : children,
	});
};
/** @line 97 */
({ children: t }) => {
	let [e] = tt.useState(() => Me());
	return (0, Te.jsx)(_e.Provider, { value: e, children: typeof t == "function" ? t(e) : t });
};
/** @line 97 */
({ children: t }) => {
	let [e] = T.useState(() => I());
	return (0, D.jsx)(x.Provider, { value: e, children: "function" == typeof t ? t(e) : t });
};
/**
 * @package @tanstack/react-query
 * @version 5.108.9
 * @source https://unpkg.com/@tanstack/react-query@5.108.9/build/modern/errorBoundaryUtils.js
 * @license MIT
 */
/** @line 13 */
(options, errorResetBoundary, query) => {
	const throwOnError =
		query?.state.status === "error" && typeof options.throwOnError === "function"
			? shouldThrowError(options.throwOnError, [query.state.error, query])
			: options.throwOnError;
	if (options.suspense || throwOnError) {
		if (!errorResetBoundary.isReset()) options.retryOnMount = false;
	}
};
/** @line 13 */
(t, e, r) => {
	let s =
		r?.state.status === "error" && typeof t.throwOnError == "function"
			? k(t.throwOnError, [r.state.error, r])
			: t.throwOnError;
	(t.suspense || s) && (e.isReset() || (t.retryOnMount = !1));
};
/** @line 13 */
(t, e, s) => {
	let r =
		s?.state.status === "error" && "function" == typeof t.throwOnError
			? tu(t.throwOnError, [s.state.error, s])
			: t.throwOnError;
	(t.suspense || r) && !e.isReset() && (t.retryOnMount = !1);
};
/** @line 37 */
({ result, errorResetBoundary, throwOnError, query, suspense }) => {
	return (
		result.isError &&
		!errorResetBoundary.isReset() &&
		!result.isFetching &&
		query &&
		((suspense && result.data === void 0) || shouldThrowError(throwOnError, [result.error, query]))
	);
};
/** @line 37 */
({ result: t, errorResetBoundary: e, throwOnError: r, query: s, suspense: i }) =>
	t.isError &&
	!e.isReset() &&
	!t.isFetching &&
	s &&
	((i && t.data === void 0) || k(r, [t.error, s]));
/** @line 37 */
({ result: t, errorResetBoundary: e, throwOnError: s, query: r, suspense: i }) =>
	t.isError &&
	!e.isReset() &&
	!t.isFetching &&
	r &&
	((i && void 0 === t.data) || tu(s, [t.error, r]));
/**
 * @package @tanstack/react-query
 * @version 5.108.9
 * @source https://unpkg.com/@tanstack/react-query@5.108.9/build/modern/suspense.js
 * @license MIT
 */
/** @line 16 */
(defaultedOptions) => {
	if (defaultedOptions.suspense) {
		const MIN_SUSPENSE_TIME_MS = 1e3;
		const clamp = (value) =>
			value === "static" ? value : Math.max(value ?? MIN_SUSPENSE_TIME_MS, MIN_SUSPENSE_TIME_MS);
		const originalStaleTime = defaultedOptions.staleTime;
		defaultedOptions.staleTime =
			typeof originalStaleTime === "function"
				? (...args) => clamp(originalStaleTime(...args))
				: clamp(originalStaleTime);
		if (typeof defaultedOptions.gcTime === "number")
			defaultedOptions.gcTime = Math.max(defaultedOptions.gcTime, MIN_SUSPENSE_TIME_MS);
	}
};
/** @line 16 */
(t) => {
	if (t.suspense) {
		let r = (i) => (i === "static" ? i : Math.max(i ?? 1e3, 1e3)),
			s = t.staleTime;
		((t.staleTime = typeof s == "function" ? (...i) => r(s(...i)) : r(s)),
			typeof t.gcTime == "number" && (t.gcTime = Math.max(t.gcTime, 1e3)));
	}
};
/** @line 16 */
(t) => {
	if (t.suspense) {
		let e = (t) => ("static" === t ? t : Math.max(t ?? 1e3, 1e3)),
			s = t.staleTime;
		((t.staleTime = "function" == typeof s ? (...t) => e(s(...t)) : e(s)),
			"number" == typeof t.gcTime && (t.gcTime = Math.max(t.gcTime, 1e3)));
	}
};
/**
 * @package @tanstack/react-query
 * @version 5.108.9
 * @source https://unpkg.com/@tanstack/react-query@5.108.9/build/modern/useBaseQuery.js
 * @license MIT
 */
/** @line 23 */
(function useBaseQuery(options, Observer, queryClient) {
	if (false) {
		if (typeof options !== "object" || Array.isArray(options))
			throw new Error(
				'Bad argument type. Starting with v5, only the "Object" form is allowed when calling query related functions. Please use the error stack to find the culprit call. More info here: https://tanstack.com/query/latest/docs/react/guides/migrating-to-v5#supports-a-single-signature-one-object',
			);
	}
	const isRestoring = useIsRestoring();
	const errorResetBoundary = useQueryErrorResetBoundary();
	const client = useQueryClient(queryClient);
	const defaultedOptions = client.defaultQueryOptions(options);
	const query = client.getQueryCache().get(defaultedOptions.queryHash);
	if (false) {
		if (!defaultedOptions.queryFn)
			console.error(
				`[${defaultedOptions.queryHash}]: No queryFn was passed as an option, and no default queryFn was found. The queryFn parameter is only optional when using a default queryFn. More info here: https://tanstack.com/query/latest/docs/framework/react/guides/default-query-function`,
			);
	}
	const subscribed = options.subscribed !== false;
	defaultedOptions._optimisticResults = isRestoring
		? "isRestoring"
		: subscribed
			? "optimistic"
			: void 0;
	ensureSuspenseTimers(defaultedOptions);
	ensurePreventErrorBoundaryRetry(defaultedOptions, errorResetBoundary, query);
	useClearResetErrorBoundary(errorResetBoundary);
	const [observer] = React6.useState(() => new Observer(client, defaultedOptions));
	const result = observer.getOptimisticResult(defaultedOptions);
	React6.useEffect(() => {
		observer.setOptions(defaultedOptions);
	}, [defaultedOptions, observer]);
	const shouldSubscribe = !isRestoring && subscribed;
	React6.useSyncExternalStore(
		React6.useCallback(
			(onStoreChange) => {
				const unsubscribe = shouldSubscribe
					? observer.subscribe(notifyManager.batchCalls(onStoreChange))
					: noop;
				observer.updateResult();
				return unsubscribe;
			},
			[observer, shouldSubscribe],
		),
		() => observer.getCurrentResult(),
		() => observer.getCurrentResult(),
	);
	if (shouldSuspend(defaultedOptions, result))
		throw fetchOptimistic(defaultedOptions, observer, errorResetBoundary);
	if (
		getHasError({
			result,
			errorResetBoundary,
			throwOnError: defaultedOptions.throwOnError,
			query,
			suspense: defaultedOptions.suspense,
		})
	)
		throw result.error;
	return !defaultedOptions.notifyOnChangeProps ? observer.trackResult(result) : result;
});
/** @line 23 */
(function B(t, e, r) {
	let s = Z(),
		i = et(),
		n = w(r),
		o = n.defaultQueryOptions(t),
		a = n.getQueryCache().get(o.queryHash),
		u = t.subscribed !== !1;
	((o._optimisticResults = s ? "isRestoring" : u ? "optimistic" : void 0),
		Ft(o),
		xt(o, i, a),
		Dt(i));
	let [c] = L.useState(() => new e(n, o)),
		h = c.getOptimisticResult(o);
	L.useEffect(() => {
		c.setOptions(o);
	}, [o, c]);
	let f = !s && u;
	if (
		(L.useSyncExternalStore(
			L.useCallback(
				(y) => {
					let g = f ? c.subscribe(m.batchCalls(y)) : v;
					return (c.updateResult(), g);
				},
				[c, f],
			),
			() => c.getCurrentResult(),
			() => c.getCurrentResult(),
		),
		lt(o, h))
	)
		throw qt(o, c, i);
	if (
		At({
			result: h,
			errorResetBoundary: i,
			throwOnError: o.throwOnError,
			query: a,
			suspense: o.suspense,
		})
	)
		throw h.error;
	return o.notifyOnChangeProps ? h : c.trackResult(h);
});
/** @line 23 */
(function et(t, e, s) {
	let r = R(),
		i = A(),
		n = q(s),
		a = n.defaultQueryOptions(t),
		u = n.getQueryCache().get(a.queryHash),
		o = !1 !== t.subscribed;
	((a._optimisticResults = r ? "isRestoring" : o ? "optimistic" : void 0),
		t5(a),
		t0(a, i, u),
		t1(i));
	let [c] = t8.useState(() => new e(n, a)),
		h = c.getOptimisticResult(a);
	t8.useEffect(() => {
		c.setOptions(a);
	}, [a, c]);
	let l = !r && o;
	if (
		(t8.useSyncExternalStore(
			t8.useCallback(
				(t) => {
					let e = l ? c.subscribe(tS.batchCalls(t)) : K;
					return (c.updateResult(), e);
				},
				[c, l],
			),
			() => c.getCurrentResult(),
			() => c.getCurrentResult(),
		),
		t4(a, h))
	)
		throw t6(a, c, i);
	if (
		t3({
			result: h,
			errorResetBoundary: i,
			throwOnError: a.throwOnError,
			query: u,
			suspense: a.suspense,
		})
	)
		throw h.error;
	return a.notifyOnChangeProps ? h : c.trackResult(h);
});
/**
 * @package @tanstack/react-query
 * @version 5.108.9
 * @source https://unpkg.com/@tanstack/react-query@5.108.9/build/modern/useIsFetching.js
 * @license MIT
 */
/** @line 39 */
(function useIsFetching(filters, queryClient) {
	const client = useQueryClient(queryClient);
	const queryCache = client.getQueryCache();
	return React8.useSyncExternalStore(
		React8.useCallback(
			(onStoreChange) =>
				subscribeToSnapshot((listener) => queryCache.subscribe(listener), onStoreChange),
			[queryCache],
		),
		() => client.isFetching(filters),
		() => client.isFetching(filters),
	);
});
/** @line 39 */
(function dr(t, e) {
	let r = w(e),
		s = r.getQueryCache();
	return It.useSyncExternalStore(
		It.useCallback((i) => rt((n) => s.subscribe(n), i), [s]),
		() => r.isFetching(t),
		() => r.isFetching(t),
	);
});
/**
 * @package @tanstack/react-query
 * @version 5.108.9
 * @source https://unpkg.com/@tanstack/react-query@5.108.9/build/modern/useMutation.js
 * @license MIT
 */
/** @line 174 */
(function useMutation(options, queryClient) {
	const client = useQueryClient(queryClient);
	const [observer] = React10.useState(() => new MutationObserver(client, options));
	React10.useEffect(() => {
		observer.setOptions(options);
	}, [observer, options]);
	const result = React10.useSyncExternalStore(
		React10.useCallback(
			(onStoreChange) => observer.subscribe(notifyManager.batchCalls(onStoreChange)),
			[observer],
		),
		() => observer.getCurrentResult(),
		() => observer.getCurrentResult(),
	);
	const mutate = React10.useCallback(
		(...args) => {
			observer.mutate(args[0], args[1]).catch(noop);
		},
		[observer],
	);
	if (result.error && shouldThrowError(observer.options.throwOnError, [result.error]))
		throw result.error;
	return {
		...result,
		mutate,
		mutateAsync: result.mutate,
	};
});
/** @line 174 */
(function yr(t, e) {
	let r = w(e),
		[s] = I.useState(() => new Tt(r, t));
	I.useEffect(() => {
		s.setOptions(t);
	}, [s, t]);
	let i = I.useSyncExternalStore(
			I.useCallback((o) => s.subscribe(m.batchCalls(o)), [s]),
			() => s.getCurrentResult(),
			() => s.getCurrentResult(),
		),
		n = I.useCallback(
			(...o) => {
				s.mutate(o[0], o[1]).catch(v);
			},
			[s],
		);
	if (i.error && k(s.options.throwOnError, [i.error])) throw i.error;
	return { ...i, mutate: n, mutateAsync: i.mutate };
});
/**
 * @package @tanstack/react-query
 * @version 5.108.9
 * @source https://unpkg.com/@tanstack/react-query@5.108.9/build/modern/useMutationState.js
 * @license MIT
 */
/** @line 38 */
(function createSnapshotFactory() {
	let previousResult;
	return (mutationCache, options) => {
		let inputs = [];
		let snapshot;
		return () => {
			const mutations = mutationCache.findAll(options.filters);
			const nextInputs = mutations.flatMap((mutation) => [mutation, mutation.state]);
			if (
				!snapshot ||
				nextInputs.length !== inputs.length ||
				nextInputs.some((input, index) => !Object.is(input, inputs[index]))
			) {
				inputs = nextInputs;
				snapshot = replaceEqualDeep(
					previousResult,
					mutations.map((mutation) => (options.select ? options.select(mutation) : mutation.state)),
				);
				previousResult = snapshot;
			}
			return snapshot;
		};
	};
});
/** @line 38 */
(function rs() {
	let t;
	return (e, r) => {
		let s = [],
			i;
		return () => {
			let n = e.findAll(r.filters),
				o = n.flatMap((a) => [a, a.state]);
			return (
				(!i || o.length !== s.length || o.some((a, u) => !Object.is(a, s[u]))) &&
					((s = o),
					(i = U(
						t,
						n.map((a) => (r.select ? r.select(a) : a.state)),
					)),
					(t = i)),
				i
			);
		};
	};
});
/** @line 40 */
(mutationCache, options) => {
	let inputs = [];
	let snapshot;
	return () => {
		const mutations = mutationCache.findAll(options.filters);
		const nextInputs = mutations.flatMap((mutation) => [mutation, mutation.state]);
		if (
			!snapshot ||
			nextInputs.length !== inputs.length ||
			nextInputs.some((input, index) => !Object.is(input, inputs[index]))
		) {
			inputs = nextInputs;
			snapshot = replaceEqualDeep(
				previousResult,
				mutations.map((mutation) => (options.select ? options.select(mutation) : mutation.state)),
			);
			previousResult = snapshot;
		}
		return snapshot;
	};
};
/** @line 40 */
(e, r) => {
	let s = [],
		i;
	return () => {
		let n = e.findAll(r.filters),
			o = n.flatMap((a) => [a, a.state]);
		return (
			(!i || o.length !== s.length || o.some((a, u) => !Object.is(a, s[u]))) &&
				((s = o),
				(i = U(
					t,
					n.map((a) => (r.select ? r.select(a) : a.state)),
				)),
				(t = i)),
			i
		);
	};
};
/** @line 40 */
(e, s) => {
	let r,
		i = [];
	return () => {
		let n = e.findAll(s.filters),
			a = n.flatMap((t) => [t, t.state]);
		return (
			(!r || a.length !== i.length || a.some((t, e) => !Object.is(t, i[e]))) &&
				((i = a),
				(t = r =
					Y(
						t,
						n.map((t) => (s.select ? s.select(t) : t.state)),
					))),
			r
		);
	};
};
/** @line 43 */
() => {
	const mutations = mutationCache.findAll(options.filters);
	const nextInputs = mutations.flatMap((mutation) => [mutation, mutation.state]);
	if (
		!snapshot ||
		nextInputs.length !== inputs.length ||
		nextInputs.some((input, index) => !Object.is(input, inputs[index]))
	) {
		inputs = nextInputs;
		snapshot = replaceEqualDeep(
			previousResult,
			mutations.map((mutation) => (options.select ? options.select(mutation) : mutation.state)),
		);
		previousResult = snapshot;
	}
	return snapshot;
};
/** @line 43 */
() => {
	let n = e.findAll(r.filters),
		o = n.flatMap((a) => [a, a.state]);
	return (
		(!i || o.length !== s.length || o.some((a, u) => !Object.is(a, s[u]))) &&
			((s = o),
			(i = U(
				t,
				n.map((a) => (r.select ? r.select(a) : a.state)),
			)),
			(t = i)),
		i
	);
};
/** @line 43 */
() => {
	let n = e.findAll(s.filters),
		a = n.flatMap((t) => [t, t.state]);
	return (
		(!r || a.length !== i.length || a.some((t, e) => !Object.is(t, i[e]))) &&
			((i = a),
			(t = r =
				Y(
					t,
					n.map((t) => (s.select ? s.select(t) : t.state)),
				))),
		r
	);
};
/** @line 124 */
(function useMutationState(options = {}, queryClient) {
	const mutationCache = useQueryClient(queryClient).getMutationCache();
	const [createSnapshot] = React9.useState(() => createSnapshotFactory());
	const getSnapshot = createSnapshot(mutationCache, options);
	return React9.useSyncExternalStore(
		React9.useCallback(
			(onStoreChange) =>
				subscribeToSnapshot((listener) => mutationCache.subscribe(listener), onStoreChange),
			[mutationCache],
		),
		getSnapshot,
		getSnapshot,
	);
});
/** @line 124 */
(function ne(t = {}, e) {
	let r = w(e).getMutationCache(),
		[s] = nt.useState(() => rs()),
		i = s(r, t);
	return nt.useSyncExternalStore(
		nt.useCallback((n) => rt((o) => r.subscribe(o), n), [r]),
		i,
		i,
	);
});
/** @line 124 */
(function ey(t = {}, e) {
	let s = q(e).getMutationCache(),
		[r] = ef.useState(() => {
			let t;
			return (e, s) => {
				let r,
					i = [];
				return () => {
					let n = e.findAll(s.filters),
						a = n.flatMap((t) => [t, t.state]);
					return (
						(!r || a.length !== i.length || a.some((t, e) => !Object.is(t, i[e]))) &&
							((i = a),
							(t = r =
								Y(
									t,
									n.map((t) => (s.select ? s.select(t) : t.state)),
								))),
						r
					);
				};
			};
		}),
		i = r(s, t);
	return ef.useSyncExternalStore(
		ef.useCallback((t) => tC((t) => s.subscribe(t), t), [s]),
		i,
		i,
	);
});
/**
 * @package @tanstack/react-query
 * @version 5.108.9
 * @source https://unpkg.com/@tanstack/react-query@5.108.9/build/modern/useQueries.js
 * @license MIT
 */
/** @line 139 */
(function useQueries({ queries, ...options }, queryClient) {
	const client = useQueryClient(queryClient);
	const isRestoring = useIsRestoring();
	const errorResetBoundary = useQueryErrorResetBoundary();
	const subscribed = options.subscribed !== false;
	const defaultedQueries = React5.useMemo(
		() =>
			queries.map((opts) => {
				const defaultedOptions = client.defaultQueryOptions(opts);
				defaultedOptions._optimisticResults = isRestoring
					? "isRestoring"
					: subscribed
						? "optimistic"
						: void 0;
				return defaultedOptions;
			}),
		[queries, client, isRestoring, subscribed],
	);
	defaultedQueries.forEach((queryOptions2) => {
		ensureSuspenseTimers(queryOptions2);
		const query = client.getQueryCache().get(queryOptions2.queryHash);
		ensurePreventErrorBoundaryRetry(queryOptions2, errorResetBoundary, query);
	});
	useClearResetErrorBoundary(errorResetBoundary);
	const [observer] = React5.useState(() => new QueriesObserver(client, defaultedQueries, options));
	const [optimisticResult, getCombinedResult, trackResult] = observer.getOptimisticResult(
		defaultedQueries,
		options.combine,
	);
	React5.useEffect(() => {
		observer.setQueries(defaultedQueries, options);
	}, [defaultedQueries, options, observer]);
	const shouldSubscribe = !isRestoring && subscribed;
	React5.useSyncExternalStore(
		React5.useCallback(
			(onStoreChange) =>
				shouldSubscribe ? observer.subscribe(notifyManager.batchCalls(onStoreChange)) : noop,
			[observer, shouldSubscribe],
		),
		() => observer.getCurrentResult(),
		() => observer.getCurrentResult(),
	);
	const suspensePromises = optimisticResult.some((result, index) =>
		shouldSuspend(defaultedQueries[index], result),
	)
		? optimisticResult.flatMap((result, index) => {
				const opts = defaultedQueries[index];
				if (opts && shouldSuspend(opts, result)) {
					const queryObserver = new QueryObserver(client, opts);
					return fetchOptimistic(opts, queryObserver, errorResetBoundary);
				}
				return [];
			})
		: [];
	if (suspensePromises.length > 0) throw Promise.all(suspensePromises);
	const firstSingleResultWhichShouldThrow = optimisticResult.find((result, index) => {
		const query = defaultedQueries[index];
		return (
			query &&
			getHasError({
				result,
				errorResetBoundary,
				throwOnError: query.throwOnError,
				query: client.getQueryCache().get(query.queryHash),
				suspense: query.suspense,
			})
		);
	});
	if (firstSingleResultWhichShouldThrow) throw firstSingleResultWhichShouldThrow.error;
	return getCombinedResult(trackResult());
});
/** @line 139 */
(function kt({ queries: t, ...e }, r) {
	let s = w(r),
		i = Z(),
		n = et(),
		o = e.subscribed !== !1,
		a = F.useMemo(
			() =>
				t.map((d) => {
					let p = s.defaultQueryOptions(d);
					return ((p._optimisticResults = i ? "isRestoring" : o ? "optimistic" : void 0), p);
				}),
			[t, s, i, o],
		);
	(a.forEach((d) => {
		Ft(d);
		let p = s.getQueryCache().get(d.queryHash);
		xt(d, n, p);
	}),
		Dt(n));
	let [u] = F.useState(() => new Mt(s, a, e)),
		[c, h, f] = u.getOptimisticResult(a, e.combine);
	F.useEffect(() => {
		u.setQueries(a, e);
	}, [a, e, u]);
	let y = !i && o;
	F.useSyncExternalStore(
		F.useCallback((d) => (y ? u.subscribe(m.batchCalls(d)) : v), [u, y]),
		() => u.getCurrentResult(),
		() => u.getCurrentResult(),
	);
	let g = c.some((d, p) => lt(a[p], d))
		? c.flatMap((d, p) => {
				let E = a[p];
				if (E && lt(E, d)) {
					let O = new x(s, E);
					return qt(E, O, n);
				}
				return [];
			})
		: [];
	if (g.length > 0) throw Promise.all(g);
	let C = c.find((d, p) => {
		let E = a[p];
		return (
			E &&
			At({
				result: d,
				errorResetBoundary: n,
				throwOnError: E.throwOnError,
				query: s.getQueryCache().get(E.queryHash),
				suspense: E.suspense,
			})
		);
	});
	if (C) throw C.error;
	return h(f());
});
/** @line 139 */
(function t7({ queries: t, ...e }, s) {
	let r = q(s),
		i = R(),
		n = A(),
		a = !1 !== e.subscribed,
		u = t9.useMemo(
			() =>
				t.map((t) => {
					let e = r.defaultQueryOptions(t);
					return ((e._optimisticResults = i ? "isRestoring" : a ? "optimistic" : void 0), e);
				}),
			[t, r, i, a],
		);
	(u.forEach((t) => {
		t5(t);
		let e = r.getQueryCache().get(t.queryHash);
		t0(t, n, e);
	}),
		t1(n));
	let [o] = t9.useState(() => new tz(r, u, e)),
		[c, h, l] = o.getOptimisticResult(u, e.combine);
	t9.useEffect(() => {
		o.setQueries(u, e);
	}, [u, e, o]);
	let d = !i && a;
	t9.useSyncExternalStore(
		t9.useCallback((t) => (d ? o.subscribe(tS.batchCalls(t)) : K), [o, d]),
		() => o.getCurrentResult(),
		() => o.getCurrentResult(),
	);
	let f = c.some((t, e) => t4(u[e], t))
		? c.flatMap((t, e) => {
				let s = u[e];
				if (s && t4(s, t)) {
					let t = new tA(r, s);
					return t6(s, t, n);
				}
				return [];
			})
		: [];
	if (f.length > 0) throw Promise.all(f);
	let p = c.find((t, e) => {
		let s = u[e];
		return (
			s &&
			t3({
				result: t,
				errorResetBoundary: n,
				throwOnError: s.throwOnError,
				query: r.getQueryCache().get(s.queryHash),
				suspense: s.suspense,
			})
		);
	});
	if (p) throw p.error;
	return h(l());
});
/** @line 144 */
() =>
	queries.map((opts) => {
		const defaultedOptions = client.defaultQueryOptions(opts);
		defaultedOptions._optimisticResults = isRestoring
			? "isRestoring"
			: subscribed
				? "optimistic"
				: void 0;
		return defaultedOptions;
	});
/** @line 144 */
() =>
	t.map((d) => {
		let p = s.defaultQueryOptions(d);
		return ((p._optimisticResults = i ? "isRestoring" : o ? "optimistic" : void 0), p);
	});
/** @line 171 */
(result, index) => {
	const opts = defaultedQueries[index];
	if (opts && shouldSuspend(opts, result)) {
		const queryObserver = new QueryObserver(client, opts);
		return fetchOptimistic(opts, queryObserver, errorResetBoundary);
	}
	return [];
};
/** @line 180 */
(result, index) => {
	const query = defaultedQueries[index];
	return (
		query &&
		getHasError({
			result,
			errorResetBoundary,
			throwOnError: query.throwOnError,
			query: client.getQueryCache().get(query.queryHash),
			suspense: query.suspense,
		})
	);
};
/**
 * @package @tanstack/react-query
 * @version 5.108.9
 * @source https://unpkg.com/@tanstack/react-query@5.108.9/build/modern/useSuspenseInfiniteQuery.js
 * @license MIT
 */
/** @line 6 */
(function useSuspenseInfiniteQuery(options, queryClient) {
	if (false) {
		if (options.queryFn === skipToken)
			console.error("skipToken is not allowed for useSuspenseInfiniteQuery");
	}
	return useBaseQuery(
		{
			...options,
			enabled: true,
			suspense: true,
			throwOnError: defaultThrowOnError,
			placeholderData: void 0,
		},
		InfiniteQueryObserver,
		queryClient,
	);
});
/**
 * @package @tanstack/react-query
 * @version 5.108.9
 * @source https://unpkg.com/@tanstack/react-query@5.108.9/build/modern/useSuspenseQueries.js
 * @license MIT
 */
/** @line 6 */
(function useSuspenseQueries(options, queryClient) {
	return useQueries(
		{
			...options,
			queries: options.queries.map((query) => {
				if (false) {
					if (query.queryFn === skipToken)
						console.error("skipToken is not allowed for useSuspenseQueries");
				}
				return {
					...query,
					suspense: true,
					throwOnError: defaultThrowOnError,
					enabled: true,
					placeholderData: void 0,
				};
			}),
		},
		queryClient,
	);
});
/** @line 6 */
(function ar(t, e) {
	return kt(
		{
			...t,
			queries: t.queries.map((r) => ({
				...r,
				suspense: !0,
				throwOnError: it,
				enabled: !0,
				placeholderData: void 0,
			})),
		},
		e,
	);
});
/** @line 9 */
(query) => {
	if (false) {
		if (query.queryFn === skipToken)
			console.error("skipToken is not allowed for useSuspenseQueries");
	}
	return {
		...query,
		suspense: true,
		throwOnError: defaultThrowOnError,
		enabled: true,
		placeholderData: void 0,
	};
};
/**
 * @package @tanstack/react-query
 * @version 5.108.9
 * @source https://unpkg.com/@tanstack/react-query@5.108.9/build/modern/useSuspenseQuery.js
 * @license MIT
 */
/** @line 71 */
(function useSuspenseQuery(options, queryClient) {
	if (false) {
		if (options.queryFn === skipToken)
			console.error("skipToken is not allowed for useSuspenseQuery");
	}
	return useBaseQuery(
		{
			...options,
			enabled: true,
			suspense: true,
			throwOnError: defaultThrowOnError,
			placeholderData: void 0,
		},
		QueryObserver,
		queryClient,
	);
});
