// Reference data only. Adapted from readable and minified builds, with isolated function wrappers and formatting.
// See REFERENCES-LICENSE.txt for upstream notices.
/**
 * @package idb
 * @version 8.0.4
 * @source https://unpkg.com/idb@8.0.4/build/index.js
 * @license ISC
 */
/** @line 24 */
(function promisifyRequest(request) {
	const promise = new Promise((resolve, reject) => {
		const unlisten = () => {
			request.removeEventListener("success", success);
			request.removeEventListener("error", error);
		};
		const success = () => {
			resolve(wrap(request.result));
			unlisten();
		};
		const error = () => {
			reject(request.error);
			unlisten();
		};
		request.addEventListener("success", success);
		request.addEventListener("error", error);
	});
	reverseTransformCache.set(promise, request);
	return promise;
});
/** @line 24 */
(function O(e) {
	let n = new Promise((t, r) => {
		let i = () => {
				(e.removeEventListener("success", c), e.removeEventListener("error", o));
			},
			c = () => {
				(t(a(e.result)), i());
			},
			o = () => {
				(r(e.error), i());
			};
		(e.addEventListener("success", c), e.addEventListener("error", o));
	});
	return (h.set(n, e), n);
});
/** @line 25 */
(resolve, reject) => {
	const unlisten = () => {
		request.removeEventListener("success", success);
		request.removeEventListener("error", error);
	};
	const success = () => {
		resolve(wrap(request.result));
		unlisten();
	};
	const error = () => {
		reject(request.error);
		unlisten();
	};
	request.addEventListener("success", success);
	request.addEventListener("error", error);
};
/** @line 25 */
(t, r) => {
	let i = () => {
			(e.removeEventListener("success", c), e.removeEventListener("error", o));
		},
		c = () => {
			(t(a(e.result)), i());
		},
		o = () => {
			(r(e.error), i());
		};
	(e.addEventListener("success", c), e.addEventListener("error", o));
};
/** @line 46 */
(function cacheDonePromiseForTransaction(tx) {
	if (transactionDoneMap.has(tx)) return;
	const done = new Promise((resolve, reject) => {
		const unlisten = () => {
			tx.removeEventListener("complete", complete);
			tx.removeEventListener("error", error);
			tx.removeEventListener("abort", error);
		};
		const complete = () => {
			resolve();
			unlisten();
		};
		const error = () => {
			reject(tx.error || new DOMException("AbortError", "AbortError"));
			unlisten();
		};
		tx.addEventListener("complete", complete);
		tx.addEventListener("error", error);
		tx.addEventListener("abort", error);
	});
	transactionDoneMap.set(tx, done);
});
/** @line 50 */
(resolve, reject) => {
	const unlisten = () => {
		tx.removeEventListener("complete", complete);
		tx.removeEventListener("error", error);
		tx.removeEventListener("abort", error);
	};
	const complete = () => {
		resolve();
		unlisten();
	};
	const error = () => {
		reject(tx.error || new DOMException("AbortError", "AbortError"));
		unlisten();
	};
	tx.addEventListener("complete", complete);
	tx.addEventListener("error", error);
	tx.addEventListener("abort", error);
};
/** @line 50 */
(t, r) => {
	let i = () => {
			(e.removeEventListener("complete", c),
				e.removeEventListener("error", o),
				e.removeEventListener("abort", o));
		},
		c = () => {
			(t(), i());
		},
		o = () => {
			(r(e.error || new DOMException("AbortError", "AbortError")), i());
		};
	(e.addEventListener("complete", c),
		e.addEventListener("error", o),
		e.addEventListener("abort", o));
};
/** @line 72 */
({
	method(target, prop, receiver) {
		if (target instanceof IDBTransaction) {
			if (prop === "done") return transactionDoneMap.get(target);
			if (prop === "store") {
				return receiver.objectStoreNames[1]
					? void 0
					: receiver.objectStore(receiver.objectStoreNames[0]);
			}
		}
		return wrap(target[prop]);
	},
});
/** @line 72 */
({
	method(e, n, t) {
		if (e instanceof IDBTransaction) {
			if (n === "done") return I.get(e);
			if (n === "store")
				return t.objectStoreNames[1] ? void 0 : t.objectStore(t.objectStoreNames[0]);
		}
		return a(e[n]);
	},
});
/** @line 72 */
({
	method(e, t, n) {
		if (e instanceof IDBTransaction) {
			if ("done" === t) return d.get(e);
			if ("store" === t)
				return n.objectStoreNames[1] ? void 0 : n.objectStore(n.objectStoreNames[0]);
		}
		return v(e[t]);
	},
});
/** @line 102 */
(function wrapFunction(func) {
	if (getCursorAdvanceMethods().includes(func)) {
		return function (...args) {
			func.apply(unwrap(this), args);
			return wrap(this.request);
		};
	}
	return function (...args) {
		return wrap(func.apply(unwrap(this), args));
	};
});
/** @line 102 */
(function A(e) {
	return j().includes(e)
		? function (...n) {
				return (e.apply(f(this), n), a(this.request));
			}
		: function (...n) {
				return a(e.apply(f(this), n));
			};
});
/** @line 124 */
(function transformCachableValue(value) {
	if (typeof value === "function") return wrapFunction(value);
	if (value instanceof IDBTransaction) cacheDonePromiseForTransaction(value);
	if (instanceOfAny(value, getIdbProxyableTypes())) return new Proxy(value, idbProxyTraps);
	return value;
});
/** @line 124 */
(function v(e) {
	return typeof e == "function"
		? A(e)
		: (e instanceof IDBTransaction && S(e), D(e, V()) ? new Proxy(e, y) : e);
});
/** @line 136 */
(function wrap(value) {
	if (value instanceof IDBRequest) return promisifyRequest(value);
	if (transformCache.has(value)) return transformCache.get(value);
	const newValue = transformCachableValue(value);
	if (!Object.is(newValue, value)) {
		transformCache.set(value, newValue);
		reverseTransformCache.set(newValue, value);
	}
	return newValue;
});
/** @line 136 */
(function a(e) {
	if (e instanceof IDBRequest) return O(e);
	if (l.has(e)) return l.get(e);
	let n = v(e);
	return (Object.is(n, e) || (l.set(e, n), h.set(n, e)), n);
});
/** @line 136 */
(function v(e) {
	if (e instanceof IDBRequest) {
		let t;
		return (
			(t = new Promise((t, n) => {
				let r = () => {
						(e.removeEventListener("success", o), e.removeEventListener("error", i));
					},
					o = () => {
						(t(v(e.result)), r());
					},
					i = () => {
						(n(e.error), r());
					};
				(e.addEventListener("success", o), e.addEventListener("error", i));
			})),
			l.set(t, e),
			t
		);
	}
	if (u.has(e)) return u.get(e);
	let t = (function (e) {
		if ("function" == typeof e)
			return (
				r || (r = ["advance", "continue", "continuePrimaryKey"].map((e) => IDBCursor.prototype[e]))
			).includes(e)
				? function (...t) {
						return (e.apply(p(this), t), v(this.request));
					}
				: function (...t) {
						return v(e.apply(p(this), t));
					};
		return (e instanceof IDBTransaction &&
			(function (e) {
				if (d.has(e)) return;
				let t = new Promise((t, n) => {
					let r = () => {
							(e.removeEventListener("complete", o),
								e.removeEventListener("error", i),
								e.removeEventListener("abort", i));
						},
						o = () => {
							(t(), r());
						},
						i = () => {
							(n(e.error || new DOMException("AbortError", "AbortError")), r());
						};
					(e.addEventListener("complete", o),
						e.addEventListener("error", i),
						e.addEventListener("abort", i));
				});
				d.set(e, t);
			})(e),
		c(e, n || (n = [IDBIndex, IDBObjectStore, IDBCursor, IDBDatabase, IDBTransaction])))
			? new Proxy(e, f)
			: e;
	})(e);
	return (Object.is(t, e) || (u.set(e, t), l.set(t, e)), t);
});
/** @line 163 */
(function openDB(name, version, { blocked, upgrade, blocking, terminated } = {}) {
	const request = indexedDB.open(name, version);
	const openPromise = wrap(request);
	if (upgrade) {
		request.addEventListener("upgradeneeded", (event) => {
			upgrade(
				wrap(request.result),
				event.oldVersion,
				event.newVersion,
				wrap(request.transaction),
				event,
			);
		});
	}
	if (blocked) {
		request.addEventListener("blocked", (event) =>
			blocked(
				// Casting due to https://github.com/microsoft/TypeScript-DOM-lib-generator/pull/1405
				event.oldVersion,
				event.newVersion,
				event,
			),
		);
	}
	openPromise
		.then((db) => {
			if (terminated) db.addEventListener("close", () => terminated());
			if (blocking) {
				db.addEventListener("versionchange", (event) =>
					blocking(event.oldVersion, event.newVersion, event),
				);
			}
		})
		.catch(() => {});
	return openPromise;
});
/** @line 163 */
(function W(e, n, { blocked: t, upgrade: r, blocking: i, terminated: c } = {}) {
	let o = indexedDB.open(e, n),
		d = a(o);
	return (
		r &&
			o.addEventListener("upgradeneeded", (s) => {
				r(a(o.result), s.oldVersion, s.newVersion, a(o.transaction), s);
			}),
		t && o.addEventListener("blocked", (s) => t(s.oldVersion, s.newVersion, s)),
		d
			.then((s) => {
				(c && s.addEventListener("close", () => c()),
					i && s.addEventListener("versionchange", (u) => i(u.oldVersion, u.newVersion, u)));
			})
			.catch(() => {}),
		d
	);
});
/** @line 177 */
(db) => {
	if (terminated) db.addEventListener("close", () => terminated());
	if (blocking) {
		db.addEventListener("versionchange", (event) =>
			blocking(event.oldVersion, event.newVersion, event),
		);
	}
};
/** @line 177 */
(s) => {
	(c && s.addEventListener("close", () => c()),
		i && s.addEventListener("versionchange", (u) => i(u.oldVersion, u.newVersion, u)));
};
/** @line 192 */
(function deleteDB(name, { blocked } = {}) {
	const request = indexedDB.deleteDatabase(name);
	if (blocked) {
		request.addEventListener("blocked", (event) =>
			blocked(
				// Casting due to https://github.com/microsoft/TypeScript-DOM-lib-generator/pull/1405
				event.oldVersion,
				event,
			),
		);
	}
	return wrap(request).then(() => void 0);
});
/** @line 192 */
(function F(e, { blocked: n } = {}) {
	let t = indexedDB.deleteDatabase(e);
	return (n && t.addEventListener("blocked", (r) => n(r.oldVersion, r)), a(t).then(() => {}));
});
/** @line 192 */
(function I(e, { blocked: t } = {}) {
	let n = indexedDB.deleteDatabase(e);
	return (t && n.addEventListener("blocked", (e) => t(e.oldVersion, e)), v(n).then(() => void 0));
});
/** @line 205 */
(function getMethod(target, prop) {
	if (!(target instanceof IDBDatabase && !(prop in target) && typeof prop === "string")) {
		return;
	}
	if (cachedMethods[prop]) return cachedMethods[prop];
	const targetFuncName = prop.replace(/FromIndex$/, "");
	const useIndex = prop !== targetFuncName;
	const isWrite = writeMethods.includes(targetFuncName);
	if (
		// Bail if the target doesn't exist on the target. Eg, getAll isn't in Edge.
		!(targetFuncName in (useIndex ? IDBIndex : IDBObjectStore).prototype) ||
		!(isWrite || readMethods.includes(targetFuncName))
	) {
		return;
	}
	const method = async function (storeName, ...args) {
		const tx = this.transaction(storeName, isWrite ? "readwrite" : "readonly");
		let target2 = tx.store;
		if (useIndex) target2 = target2.index(args.shift());
		return (await Promise.all([target2[targetFuncName](...args), isWrite && tx.done]))[0];
	};
	return (cachedMethods[prop] = method);
});
/** @line 205 */
(function P(e, n) {
	if (!(e instanceof IDBDatabase && !(n in e) && typeof n == "string")) return;
	if (m[n]) return m[n];
	let t = n.replace(/FromIndex$/, ""),
		r = n !== t,
		i = K.includes(t);
	if (!(t in (r ? IDBIndex : IDBObjectStore).prototype) || !(i || k.includes(t))) return;
	let c = async function (o, ...d) {
		let s = this.transaction(o, i ? "readwrite" : "readonly"),
			u = s.store;
		return (r && (u = u.index(d.shift())), (await Promise.all([u[t](...d), i && s.done]))[0]);
	};
	return (m[n] = c);
});
/** @line 205 */
(function g(e, t) {
	if (!(e instanceof IDBDatabase && !(t in e) && "string" == typeof t)) return;
	if (y[t]) return y[t];
	let n = t.replace(/FromIndex$/, ""),
		r = t !== n,
		o = b.includes(n);
	if (n in (r ? IDBIndex : IDBObjectStore).prototype && (o || B.includes(n)))
		return (y[t] = async function (e, ...t) {
			let i = this.transaction(e, o ? "readwrite" : "readonly"),
				a = i.store;
			return (r && (a = a.index(t.shift())), (await Promise.all([a[n](...t), o && i.done]))[0]);
		});
});
/** @line 222 */
(async function (storeName, ...args) {
	const tx = this.transaction(storeName, isWrite ? "readwrite" : "readonly");
	let target2 = tx.store;
	if (useIndex) target2 = target2.index(args.shift());
	return (await Promise.all([target2[targetFuncName](...args), isWrite && tx.done]))[0];
});
/** @line 222 */
(async function (o, ...d) {
	let s = this.transaction(o, i ? "readwrite" : "readonly"),
		u = s.store;
	return (r && (u = u.index(d.shift())), (await Promise.all([u[t](...d), i && s.done]))[0]);
});
/** @line 240 */
(oldTraps) => ({
	...oldTraps,
	get: (target, prop, receiver) => getMethod(target, prop) || oldTraps.get(target, prop, receiver),
	has: (target, prop) => !!getMethod(target, prop) || oldTraps.has(target, prop),
});
/** @line 251 */
({
	method(target, prop) {
		if (!advanceMethodProps.includes(prop)) return target[prop];
		let cachedFunc = methodMap[prop];
		if (!cachedFunc) {
			cachedFunc = methodMap[prop] = function (...args) {
				advanceResults.set(this, ittrProxiedCursorToOriginalProxy.get(this)[prop](...args));
			};
		}
		return cachedFunc;
	},
});
/** @line 251 */
({
	method(e, n) {
		if (!N.includes(n)) return e[n];
		let t = L[n];
		return (
			t ||
				(t = L[n] =
					function (...r) {
						w.set(this, x.get(this)[n](...r));
					}),
			t
		);
	},
});
/** @line 263 */
(async function* iterate(...args) {
	let cursor = this;
	if (!(cursor instanceof IDBCursor)) {
		cursor = await cursor.openCursor(...args);
	}
	if (!cursor) return;
	cursor = cursor;
	const proxiedCursor = new Proxy(cursor, cursorIteratorTraps);
	ittrProxiedCursorToOriginalProxy.set(proxiedCursor, cursor);
	reverseTransformCache.set(proxiedCursor, unwrap(cursor));
	while (cursor) {
		yield proxiedCursor;
		cursor = await (advanceResults.get(proxiedCursor) || cursor.continue());
		advanceResults.delete(proxiedCursor);
	}
});
/** @line 263 */
(async function* p(...e) {
	let n = this;
	if ((n instanceof IDBCursor || (n = await n.openCursor(...e)), !n)) return;
	n = n;
	let t = new Proxy(n, R);
	for (x.set(t, n), h.set(t, f(n)); n;)
		(yield t, (n = await (w.get(t) || n.continue())), w.delete(t));
});
/** @line 263 */
(async function* x(...e) {
	let t = this;
	if ((t instanceof IDBCursor || (t = await t.openCursor(...e)), !t)) return;
	let n = new Proxy(t, L);
	for (E.set(n, t), l.set(n, p(t)); t;)
		(yield n, (t = await (w.get(n) || t.continue())), w.delete(n));
});
/** @line 283 */
(function isIteratorProp(target, prop) {
	return (
		(prop === Symbol.asyncIterator &&
			instanceOfAny(target, [IDBIndex, IDBObjectStore, IDBCursor])) ||
		(prop === "iterate" && instanceOfAny(target, [IDBIndex, IDBObjectStore]))
	);
});
/** @line 283 */
(function j(e, t) {
	return (
		(t === Symbol.asyncIterator && c(e, [IDBIndex, IDBObjectStore, IDBCursor])) ||
		("iterate" === t && c(e, [IDBIndex, IDBObjectStore]))
	);
});
/** @line 288 */
(oldTraps) => ({
	...oldTraps,
	get(target, prop, receiver) {
		if (isIteratorProp(target, prop)) return iterate;
		return oldTraps.get(target, prop, receiver);
	},
	has(target, prop) {
		return isIteratorProp(target, prop) || oldTraps.has(target, prop);
	},
});
/** @line 288 */
(e) => ({
	...e,
	get(n, t, r) {
		return M(n, t) ? p : e.get(n, t, r);
	},
	has(n, t) {
		return M(n, t) || e.has(n, t);
	},
});
