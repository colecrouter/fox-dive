// Reference data only. Adapted from isolated build functions. See REFERENCES-LICENSE.txt.
/**
 * @package @angular/core
 * @version 22.3.4
 * @source https://unpkg.com/@angular/core@22.3.4/fesm2022/_debug_node-chunk.mjs
 * @license MIT
 */
/** @line 18587 */
() => {
	try {
		return br.getComponentDependencies(e, t).dependencies;
	} catch (n) {
		throw (
			console.error(
				`Computing dependencies in local compilation mode for the component "${e.name}" failed with the exception:`,
				n,
			),
			n
		);
	}
};
/**
 * @package @angular/core
 * @version 22.3.4
 * @source https://unpkg.com/@angular/core@22.3.4/fesm2022/core.mjs
 * @license MIT
 */
/** @line 1292 */
({
	method(t, n) {
		if (t) {
			let r = t._prev;
			return (
				(n._next = t),
				(n._prev = r),
				(t._prev = n),
				r && (r._next = n),
				t === this._mapHead && (this._mapHead = n),
				(this._appendAfter = t),
				t
			);
		}
		return (
			this._appendAfter
				? ((this._appendAfter._next = n), (n._prev = this._appendAfter))
				: (this._mapHead = n),
			(this._appendAfter = n),
			null
		);
	},
});
/**
 * @package @angular/core
 * @version 22.3.4
 * @source https://unpkg.com/@angular/core@22.3.4/fesm2022/_pending_tasks-chunk.mjs
 * @license MIT
 */
/** @line 2324 */
({
	method() {
		(this.pendingTasks.clear(),
			this.hasPendingTasks && this.pendingTask.next(!1),
			(this.destroyed = !0),
			this.pendingTask.unsubscribe());
	},
});
/**
 * @package @angular/core
 * @version 22.3.4
 * @source https://unpkg.com/@angular/core@22.3.4/fesm2022/core.mjs
 * @license MIT
 */
/** @line 1316 */
({
	method(t, n) {
		if (this._records.has(t)) {
			let o = this._records.get(t);
			this._maybeAddToChanges(o, n);
			let i = o._prev,
				s = o._next;
			return (i && (i._next = s), s && (s._prev = i), (o._next = null), (o._prev = null), o);
		}
		let r = new DE(t);
		return (this._records.set(t, r), (r.currentValue = n), this._addToAdditions(r), r);
	},
});
/**
 * @package @angular/core
 * @version 22.3.4
 * @source https://unpkg.com/@angular/core@22.3.4/fesm2022/_pending_tasks-chunk.mjs
 * @license MIT
 */
/** @line 1115 */
({
	method(t, n) {
		let r = mn(n) || 0;
		try {
			return this.get(t, er, r);
		} catch (o) {
			if ($r(o)) return o;
			throw o;
		}
	},
});
/** @line 1433 */
(function tf(e, t) {
	for (let n of e) Array.isArray(n) ? tf(n, t) : n && Pa(n) ? tf(n.ɵproviders, t) : t(n);
});
/** @line 1041 */
(function Ef(e, t) {
	for (let n of e) (Pa(n) && (n = n.ɵproviders), Array.isArray(n) ? Ef(n, t) : t(n));
});
/** @line 2562 */
() => {
	((e.callbackScheduled = !1),
		cf(e),
		(e.isCheckStableRunning = !0),
		Gf(e),
		(e.isCheckStableRunning = !1));
};
/** @line 934 */
(function processInjectorTypesWithProviders(typesWithProviders, visitor) {
	for (let i = 0; i < typesWithProviders.length; i++) {
		const { ngModule, providers } = typesWithProviders[i];
		deepForEachProvider(providers, (provider) => {
			visitor(provider, ngModule);
		});
	}
});
