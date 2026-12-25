// Reference data only. Adapted from isolated build functions. See REFERENCES-LICENSE.txt.
/**
 * @package @tanstack/query-core
 * @version 5.108.9
 * @source https://unpkg.com/@tanstack/query-core@5.108.9/build/modern/utils.js
 * @license MIT
 */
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
/**
 * @package @tanstack/query-core
 * @version 5.108.9
 * @source https://unpkg.com/@tanstack/query-core@5.108.9/build/modern/queryClient.js
 * @license MIT
 */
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
/**
 * @package @tanstack/query-core
 * @version 5.108.9
 * @source https://unpkg.com/@tanstack/query-core@5.108.9/build/modern/mutationCache.js
 * @license MIT
 */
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
 * @source https://unpkg.com/@tanstack/query-core@5.108.9/build/modern/utils.js
 * @license MIT
 */
/** @line 127 */
(e, s) =>
	st(s)
		? Object.keys(s)
				.sort()
				.reduce((r, i) => ((r[i] = s[i]), r), {})
		: s;
/**
 * @package @tanstack/query-core
 * @version 5.108.9
 * @source https://unpkg.com/@tanstack/query-core@5.108.9/build/modern/infiniteQueryBehavior.js
 * @license MIT
 */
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
 * @source https://unpkg.com/@tanstack/query-core@5.108.9/build/modern/queryCache.js
 * @license MIT
 */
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
 * @source https://unpkg.com/@tanstack/query-core@5.108.9/build/modern/notifyManager.js
 * @license MIT
 */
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
/**
 * @package @tanstack/query-core
 * @version 5.108.9
 * @source https://unpkg.com/@tanstack/query-core@5.108.9/build/modern/mutation.js
 * @license MIT
 */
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
/**
 * @package @tanstack/query-core
 * @version 5.108.9
 * @source https://unpkg.com/@tanstack/query-core@5.108.9/build/modern/notifyManager.js
 * @license MIT
 */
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
