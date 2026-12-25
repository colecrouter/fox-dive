// Reference data only. Adapted from readable and minified builds, with isolated function wrappers and formatting.
// See REFERENCES-LICENSE.txt for upstream notices.
/**
 * @package @reduxjs/toolkit
 * @version 2.16.0
 * @source https://unpkg.com/@reduxjs/toolkit@2.16.0/dist/redux-toolkit.modern.mjs
 * @license MIT
 */
/** @line 7 */
(...args) => {
	const createSelector2 = createSelectorCreator(...args);
	const createDraftSafeSelector2 = Object.assign(
		(...args2) => {
			const selector = createSelector2(...args2);
			const wrappedSelector = (value, ...rest) =>
				selector(isDraft(value) ? current(value) : value, ...rest);
			Object.assign(wrappedSelector, selector);
			return wrappedSelector;
		},
		{ withTypes: () => createDraftSafeSelector2 },
	);
	return createDraftSafeSelector2;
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
/** @line 9 */
(...args2) => {
	const selector = createSelector2(...args2);
	const wrappedSelector = (value, ...rest) =>
		selector(isDraft(value) ? current(value) : value, ...rest);
	Object.assign(wrappedSelector, selector);
	return wrappedSelector;
};
/** @line 9 */
(...r) => {
	let i = t(...r),
		o = (s, ...a) => i(A(s) ? pe(s) : s, ...a);
	return (Object.assign(o, i), o);
};
/** @line 20 */
(function () {
	if (arguments.length === 0) return void 0;
	if (typeof arguments[0] === "object") return compose;
	return compose.apply(null, arguments);
});
/** @line 33 */
(function createAction(type, prepareAction) {
	function actionCreator(...args) {
		if (prepareAction) {
			let prepared = prepareAction(...args);
			if (!prepared)
				throw new Error(
					true ? formatProdErrorMessage2(0) : "prepareAction did not return an object",
				);
			return {
				type,
				payload: prepared.payload,
				...("meta" in prepared && { meta: prepared.meta }),
				...("error" in prepared && { error: prepared.error }),
			};
		}
		return {
			type,
			payload: args[0],
		};
	}
	actionCreator.toString = () => `${type}`;
	actionCreator.type = type;
	actionCreator.match = (action) => action != null && action.type === type && isAction(action);
	return actionCreator;
});
/** @line 33 */
(function T(e, t) {
	function n(...r) {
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
	}
	return (
		(n.toString = () => `${e}`),
		(n.type = e),
		(n.match = (r) => r != null && r.type === e && ce(r)),
		n
	);
});
/** @line 33 */
(function eJ(e, t) {
	function r(...n) {
		if (t) {
			let r = t(...n);
			if (!r) throw Error(rl(0));
			return {
				type: e,
				payload: r.payload,
				...("meta" in r && { meta: r.meta }),
				...("error" in r && { error: r.error }),
			};
		}
		return { type: e, payload: n[0] };
	}
	return (
		(r.toString = () => `${e}`),
		(r.type = e),
		(r.match = (t) => null != t && t.type === e && b(t)),
		r
	);
});
/** @line 34 */
(function actionCreator(...args) {
	if (prepareAction) {
		let prepared = prepareAction(...args);
		if (!prepared)
			throw new Error(true ? formatProdErrorMessage2(0) : "prepareAction did not return an object");
		return {
			type,
			payload: prepared.payload,
			...("meta" in prepared && { meta: prepared.meta }),
			...("error" in prepared && { error: prepared.error }),
		};
	}
	return {
		type,
		payload: args[0],
	};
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
/** @line 34 */
(function r(...n) {
	if (t) {
		let r = t(...n);
		if (!r) throw Error(rl(0));
		return {
			type: e,
			payload: r.payload,
			...("meta" in r && { meta: r.meta }),
			...("error" in r && { error: r.error }),
		};
	}
	return { type: e, payload: n[0] };
});
/** @line 71 */
(function getMessage(type) {
	const splitType = type ? `${type}`.split("/") : [];
	const actionName = splitType[splitType.length - 1] || "actionCreator";
	return `Detected an action creator with type "${type || "unknown"}" being dispatched.
Make sure you're calling the action creator before dispatching, i.e. \`dispatch(${actionName}())\` instead of \`dispatch(${actionName})\`. This is necessary even if the action has no payload.`;
});
/** @line 71 */
(function _r(e) {
	let t = e ? `${e}`.split("/") : [],
		n = t[t.length - 1] || "actionCreator";
	return `Detected an action creator with type "${e || "unknown"}" being dispatched.
Make sure you're calling the action creator before dispatching, i.e. \`dispatch(${n}())\` instead of \`dispatch(${n})\`. This is necessary even if the action has no payload.`;
});
/** @line 77 */
(function createActionCreatorInvariantMiddleware(options = {}) {
	if (true) return () => (next) => (action) => next(action);
	const { isActionCreator: isActionCreator$1 = isActionCreator } = options;
	return () => (next) => (action) => {
		if (isActionCreator$1(action)) console.warn(getMessage(action.type));
		return next(action);
	};
});
/** @line 116 */
({
	method(...arr) {
		if (arr.length === 1 && Array.isArray(arr[0])) return new Tuple2(...arr[0].concat(this));
		return new Tuple2(...arr.concat(this));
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
/** @line 192 */
(function createImmutableStateInvariantMiddleware(options = {}) {
	if (true) return () => (next) => (action) => next(action);
	else {
		let stringify = function (obj, serializer, indent, decycler) {
				return JSON.stringify(obj, getSerialize(serializer, decycler), indent);
			},
			getSerialize = function (serializer, decycler) {
				let stack = [],
					keys = [];
				if (!decycler)
					decycler = function (_, value) {
						if (stack[0] === value) return "[Circular ~]";
						return "[Circular ~." + keys.slice(0, stack.indexOf(value)).join(".") + "]";
					};
				return function (key, value) {
					if (stack.length > 0) {
						var thisPos = stack.indexOf(this);
						if (~thisPos) {
							stack.splice(thisPos + 1);
							keys.splice(thisPos, Infinity, key);
						} else {
							stack.push(this);
							keys.push(key);
						}
						if (~stack.indexOf(value)) value = decycler.call(this, key, value);
					} else stack.push(value);
					return serializer == null ? value : serializer.call(this, key, value);
				};
			};
		let { isImmutable = isImmutableDefault, ignoredPaths, warnAfter = 32 } = options;
		const track = trackForMutations.bind(null, isImmutable, ignoredPaths);
		return ({ getState }) => {
			let state = getState();
			let tracker = track(state);
			let result;
			return (next) => (action) => {
				const measureUtils = getTimeMeasureUtils(warnAfter, "ImmutableStateInvariantMiddleware");
				measureUtils.measureTime(() => {
					state = getState();
					result = tracker.detectMutations();
					tracker = track(state);
					if (result.wasMutated)
						throw new Error(
							true
								? formatProdErrorMessage2(19)
								: `A state mutation was detected between dispatches, in the path '${result.path || ""}'.  This may cause incorrect behavior. (https://redux.js.org/style-guide/style-guide#do-not-mutate-state)`,
						);
				});
				const dispatchedAction = next(action);
				measureUtils.measureTime(() => {
					state = getState();
					result = tracker.detectMutations();
					tracker = track(state);
					if (result.wasMutated)
						throw new Error(
							true
								? formatProdErrorMessage2(20)
								: `A state mutation was detected inside a dispatch, in the path: ${result.path || ""}. Take a look at the reducer(s) handling the action ${stringify(action)}. (https://redux.js.org/style-guide/style-guide#do-not-mutate-state)`,
						);
				});
				measureUtils.warnIfExceeded();
				return dispatchedAction;
			};
		};
	}
});
/** @line 198 */
(function (serializer, decycler) {
	let stack = [],
		keys = [];
	if (!decycler)
		decycler = function (_, value) {
			if (stack[0] === value) return "[Circular ~]";
			return "[Circular ~." + keys.slice(0, stack.indexOf(value)).join(".") + "]";
		};
	return function (key, value) {
		if (stack.length > 0) {
			var thisPos = stack.indexOf(this);
			if (~thisPos) {
				stack.splice(thisPos + 1);
				keys.splice(thisPos, Infinity, key);
			} else {
				stack.push(this);
				keys.push(key);
			}
			if (~stack.indexOf(value)) value = decycler.call(this, key, value);
		} else stack.push(value);
		return serializer == null ? value : serializer.call(this, key, value);
	};
});
/** @line 200 */
(function (_, value) {
	if (stack[0] === value) return "[Circular ~]";
	return "[Circular ~." + keys.slice(0, stack.indexOf(value)).join(".") + "]";
});
/** @line 204 */
(function (key, value) {
	if (stack.length > 0) {
		var thisPos = stack.indexOf(this);
		if (~thisPos) {
			stack.splice(thisPos + 1);
			keys.splice(thisPos, Infinity, key);
		} else {
			stack.push(this);
			keys.push(key);
		}
		if (~stack.indexOf(value)) value = decycler.call(this, key, value);
	} else stack.push(value);
	return serializer == null ? value : serializer.call(this, key, value);
});
/** @line 221 */
({ getState }) => {
	let state = getState();
	let tracker = track(state);
	let result;
	return (next) => (action) => {
		const measureUtils = getTimeMeasureUtils(warnAfter, "ImmutableStateInvariantMiddleware");
		measureUtils.measureTime(() => {
			state = getState();
			result = tracker.detectMutations();
			tracker = track(state);
			if (result.wasMutated)
				throw new Error(
					true
						? formatProdErrorMessage2(19)
						: `A state mutation was detected between dispatches, in the path '${result.path || ""}'.  This may cause incorrect behavior. (https://redux.js.org/style-guide/style-guide#do-not-mutate-state)`,
				);
		});
		const dispatchedAction = next(action);
		measureUtils.measureTime(() => {
			state = getState();
			result = tracker.detectMutations();
			tracker = track(state);
			if (result.wasMutated)
				throw new Error(
					true
						? formatProdErrorMessage2(20)
						: `A state mutation was detected inside a dispatch, in the path: ${result.path || ""}. Take a look at the reducer(s) handling the action ${stringify(action)}. (https://redux.js.org/style-guide/style-guide#do-not-mutate-state)`,
				);
		});
		measureUtils.warnIfExceeded();
		return dispatchedAction;
	};
};
/** @line 225 */
(next) => (action) => {
	const measureUtils = getTimeMeasureUtils(warnAfter, "ImmutableStateInvariantMiddleware");
	measureUtils.measureTime(() => {
		state = getState();
		result = tracker.detectMutations();
		tracker = track(state);
		if (result.wasMutated)
			throw new Error(
				true
					? formatProdErrorMessage2(19)
					: `A state mutation was detected between dispatches, in the path '${result.path || ""}'.  This may cause incorrect behavior. (https://redux.js.org/style-guide/style-guide#do-not-mutate-state)`,
			);
	});
	const dispatchedAction = next(action);
	measureUtils.measureTime(() => {
		state = getState();
		result = tracker.detectMutations();
		tracker = track(state);
		if (result.wasMutated)
			throw new Error(
				true
					? formatProdErrorMessage2(20)
					: `A state mutation was detected inside a dispatch, in the path: ${result.path || ""}. Take a look at the reducer(s) handling the action ${stringify(action)}. (https://redux.js.org/style-guide/style-guide#do-not-mutate-state)`,
			);
	});
	measureUtils.warnIfExceeded();
	return dispatchedAction;
};
/** @line 225 */
(action) => {
	const measureUtils = getTimeMeasureUtils(warnAfter, "ImmutableStateInvariantMiddleware");
	measureUtils.measureTime(() => {
		state = getState();
		result = tracker.detectMutations();
		tracker = track(state);
		if (result.wasMutated)
			throw new Error(
				true
					? formatProdErrorMessage2(19)
					: `A state mutation was detected between dispatches, in the path '${result.path || ""}'.  This may cause incorrect behavior. (https://redux.js.org/style-guide/style-guide#do-not-mutate-state)`,
			);
	});
	const dispatchedAction = next(action);
	measureUtils.measureTime(() => {
		state = getState();
		result = tracker.detectMutations();
		tracker = track(state);
		if (result.wasMutated)
			throw new Error(
				true
					? formatProdErrorMessage2(20)
					: `A state mutation was detected inside a dispatch, in the path: ${result.path || ""}. Take a look at the reducer(s) handling the action ${stringify(action)}. (https://redux.js.org/style-guide/style-guide#do-not-mutate-state)`,
			);
	});
	measureUtils.warnIfExceeded();
	return dispatchedAction;
};
/** @line 227 */
() => {
	state = getState();
	result = tracker.detectMutations();
	tracker = track(state);
	if (result.wasMutated)
		throw new Error(
			true
				? formatProdErrorMessage2(19)
				: `A state mutation was detected between dispatches, in the path '${result.path || ""}'.  This may cause incorrect behavior. (https://redux.js.org/style-guide/style-guide#do-not-mutate-state)`,
		);
};
/** @line 234 */
() => {
	state = getState();
	result = tracker.detectMutations();
	tracker = track(state);
	if (result.wasMutated)
		throw new Error(
			true
				? formatProdErrorMessage2(20)
				: `A state mutation was detected inside a dispatch, in the path: ${result.path || ""}. Take a look at the reducer(s) handling the action ${stringify(action)}. (https://redux.js.org/style-guide/style-guide#do-not-mutate-state)`,
		);
};
/** @line 248 */
(function isPlain(val) {
	const type = typeof val;
	return (
		val == null ||
		type === "string" ||
		type === "boolean" ||
		type === "number" ||
		Array.isArray(val) ||
		isPlainObject(val)
	);
});
/** @line 248 */
(function e5(e) {
	let t = typeof e;
	return (
		null == e || "string" === t || "boolean" === t || "number" === t || Array.isArray(e) || s(e)
	);
});
/** @line 252 */
(function e7(e, t = "", r = e5, n, i = [], o) {
	return (function e(t, r, n, i, o, l, a) {
		let u;
		if (!n(t)) return { keyPath: r || "<root>", value: t };
		if ("object" != typeof t || null === t || l?.has(t)) return !1;
		if (a.has(t)) return { keyPath: r || "<root>", value: t };
		a.add(t);
		let c = null != i ? i(t) : Object.entries(t),
			s = o.length > 0;
		for (let [t, f] of c) {
			let c = r ? r + "." + t : t;
			if (!(s && o.some((e) => (e instanceof RegExp ? e.test(c) : c === e)))) {
				if (!n(f)) return { keyPath: c, value: f };
				if ("object" == typeof f && (u = e(f, c, n, i, o, l, a))) return u;
			}
		}
		return (
			a.delete(t),
			l &&
				(function e(t, r) {
					if (!Object.isFrozen(t)) return !1;
					if (r.has(t)) return !0;
					for (let n of (r.add(t), Object.values(t)))
						if ("object" == typeof n && null !== n && !e(n, r)) return !1;
					return !0;
				})(t, new Set()) &&
				l.add(t),
			!1
		);
	})(e, t, r, n, i, o, new Set());
});
/** @line 255 */
(function findNonSerializableValueRecursive(
	value,
	path,
	isSerializable,
	getEntries,
	ignoredPaths,
	cache,
	ancestors,
) {
	let foundNestedSerializable;
	if (!isSerializable(value))
		return {
			keyPath: path || "<root>",
			value,
		};
	if (typeof value !== "object" || value === null) return false;
	if (cache?.has(value)) return false;
	if (ancestors.has(value))
		return {
			keyPath: path || "<root>",
			value,
		};
	ancestors.add(value);
	const entries = getEntries != null ? getEntries(value) : Object.entries(value);
	const hasIgnoredPaths = ignoredPaths.length > 0;
	for (const [key, nestedValue] of entries) {
		const nestedPath = path ? path + "." + key : key;
		if (hasIgnoredPaths) {
			if (
				ignoredPaths.some((ignored) => {
					if (ignored instanceof RegExp) return ignored.test(nestedPath);
					return nestedPath === ignored;
				})
			)
				continue;
		}
		if (!isSerializable(nestedValue))
			return {
				keyPath: nestedPath,
				value: nestedValue,
			};
		if (typeof nestedValue === "object") {
			foundNestedSerializable = findNonSerializableValueRecursive(
				nestedValue,
				nestedPath,
				isSerializable,
				getEntries,
				ignoredPaths,
				cache,
				ancestors,
			);
			if (foundNestedSerializable) return foundNestedSerializable;
		}
	}
	ancestors.delete(value);
	if (cache && isNestedFrozen(value)) cache.add(value);
	return false;
});
/** @line 255 */
(function sn(e, t, n, r, i, o, s) {
	let a;
	if (!n(e)) return { keyPath: t || "<root>", value: e };
	if (typeof e != "object" || e === null || o?.has(e)) return !1;
	if (s.has(e)) return { keyPath: t || "<root>", value: e };
	s.add(e);
	let c = r != null ? r(e) : Object.entries(e),
		l = i.length > 0;
	for (let [f, p] of c) {
		let m = t ? t + "." + f : f;
		if (!(l && i.some((_) => (_ instanceof RegExp ? _.test(m) : m === _)))) {
			if (!n(p)) return { keyPath: m, value: p };
			if (typeof p == "object" && ((a = sn(p, m, n, r, i, o, s)), a)) return a;
		}
	}
	return (s.delete(e), o && Sr(e) && o.add(e), !1);
});
/** @line 294 */
(function isNestedFrozenRecursive(value, visited) {
	if (!Object.isFrozen(value)) return false;
	if (visited.has(value)) return true;
	visited.add(value);
	for (const nestedValue of Object.values(value)) {
		if (typeof nestedValue !== "object" || nestedValue === null) continue;
		if (!isNestedFrozenRecursive(nestedValue, visited)) return false;
	}
	return true;
});
/** @line 294 */
(function cn(e, t) {
	if (!Object.isFrozen(e)) return !1;
	if (t.has(e)) return !0;
	t.add(e);
	for (let n of Object.values(e)) if (!(typeof n != "object" || n === null) && !cn(n, t)) return !1;
	return !0;
});
/** @line 304 */
(function createSerializableStateInvariantMiddleware(options = {}) {
	if (true) return () => (next) => (action) => next(action);
	else {
		const {
			isSerializable = isPlain,
			getEntries,
			ignoredActions = [],
			ignoredActionPaths = ["meta.arg", "meta.baseQueryMeta", "payload.options.pollingInterval"],
			ignoredPaths = [],
			warnAfter = 32,
			ignoreState = false,
			ignoreActions = false,
			disableCache = false,
		} = options;
		const cache = !disableCache && WeakSet ? /* @__PURE__ */ new WeakSet() : void 0;
		return (storeAPI) => (next) => (action) => {
			if (!isAction(action)) return next(action);
			const result = next(action);
			const measureUtils = getTimeMeasureUtils(warnAfter, "SerializableStateInvariantMiddleware");
			if (!ignoreActions && !(ignoredActions.length && ignoredActions.indexOf(action.type) !== -1))
				measureUtils.measureTime(() => {
					const foundActionNonSerializableValue = findNonSerializableValue(
						action,
						"",
						isSerializable,
						getEntries,
						ignoredActionPaths,
						cache,
					);
					if (foundActionNonSerializableValue) {
						const { keyPath, value } = foundActionNonSerializableValue;
						console.error(
							`A non-serializable value was detected in an action, in the path: \`${keyPath}\`. Value:`,
							value,
							"\nTake a look at the logic that dispatched this action: ",
							action,
							"\n(See https://redux.js.org/faq/actions#why-should-type-be-a-string-why-should-my-action-types-be-constants)",
							"\n(To allow non-serializable values see: https://redux-toolkit.js.org/usage/usage-guide#working-with-non-serializable-data)",
						);
					}
				});
			if (!ignoreState) {
				measureUtils.measureTime(() => {
					const foundStateNonSerializableValue = findNonSerializableValue(
						storeAPI.getState(),
						"",
						isSerializable,
						getEntries,
						ignoredPaths,
						cache,
					);
					if (foundStateNonSerializableValue) {
						const { keyPath, value } = foundStateNonSerializableValue;
						console.error(
							`A non-serializable value was detected in the state, in the path: \`${keyPath}\`. Value:`,
							value,
							`
Take a look at the reducer(s) handling this action type: ${action.type}.
(See https://redux.js.org/faq/organizing-state#can-i-put-functions-promises-or-other-non-serializable-items-in-my-store-state)`,
						);
					}
				});
				measureUtils.warnIfExceeded();
			}
			return result;
		};
	}
});
/** @line 313 */
(storeAPI) => (next) => (action) => {
	if (!isAction(action)) return next(action);
	const result = next(action);
	const measureUtils = getTimeMeasureUtils(warnAfter, "SerializableStateInvariantMiddleware");
	if (!ignoreActions && !(ignoredActions.length && ignoredActions.indexOf(action.type) !== -1))
		measureUtils.measureTime(() => {
			const foundActionNonSerializableValue = findNonSerializableValue(
				action,
				"",
				isSerializable,
				getEntries,
				ignoredActionPaths,
				cache,
			);
			if (foundActionNonSerializableValue) {
				const { keyPath, value } = foundActionNonSerializableValue;
				console.error(
					`A non-serializable value was detected in an action, in the path: \`${keyPath}\`. Value:`,
					value,
					"\nTake a look at the logic that dispatched this action: ",
					action,
					"\n(See https://redux.js.org/faq/actions#why-should-type-be-a-string-why-should-my-action-types-be-constants)",
					"\n(To allow non-serializable values see: https://redux-toolkit.js.org/usage/usage-guide#working-with-non-serializable-data)",
				);
			}
		});
	if (!ignoreState) {
		measureUtils.measureTime(() => {
			const foundStateNonSerializableValue = findNonSerializableValue(
				storeAPI.getState(),
				"",
				isSerializable,
				getEntries,
				ignoredPaths,
				cache,
			);
			if (foundStateNonSerializableValue) {
				const { keyPath, value } = foundStateNonSerializableValue;
				console.error(
					`A non-serializable value was detected in the state, in the path: \`${keyPath}\`. Value:`,
					value,
					`
Take a look at the reducer(s) handling this action type: ${action.type}.
(See https://redux.js.org/faq/organizing-state#can-i-put-functions-promises-or-other-non-serializable-items-in-my-store-state)`,
				);
			}
		});
		measureUtils.warnIfExceeded();
	}
	return result;
};
/** @line 313 */
(next) => (action) => {
	if (!isAction(action)) return next(action);
	const result = next(action);
	const measureUtils = getTimeMeasureUtils(warnAfter, "SerializableStateInvariantMiddleware");
	if (!ignoreActions && !(ignoredActions.length && ignoredActions.indexOf(action.type) !== -1))
		measureUtils.measureTime(() => {
			const foundActionNonSerializableValue = findNonSerializableValue(
				action,
				"",
				isSerializable,
				getEntries,
				ignoredActionPaths,
				cache,
			);
			if (foundActionNonSerializableValue) {
				const { keyPath, value } = foundActionNonSerializableValue;
				console.error(
					`A non-serializable value was detected in an action, in the path: \`${keyPath}\`. Value:`,
					value,
					"\nTake a look at the logic that dispatched this action: ",
					action,
					"\n(See https://redux.js.org/faq/actions#why-should-type-be-a-string-why-should-my-action-types-be-constants)",
					"\n(To allow non-serializable values see: https://redux-toolkit.js.org/usage/usage-guide#working-with-non-serializable-data)",
				);
			}
		});
	if (!ignoreState) {
		measureUtils.measureTime(() => {
			const foundStateNonSerializableValue = findNonSerializableValue(
				storeAPI.getState(),
				"",
				isSerializable,
				getEntries,
				ignoredPaths,
				cache,
			);
			if (foundStateNonSerializableValue) {
				const { keyPath, value } = foundStateNonSerializableValue;
				console.error(
					`A non-serializable value was detected in the state, in the path: \`${keyPath}\`. Value:`,
					value,
					`
Take a look at the reducer(s) handling this action type: ${action.type}.
(See https://redux.js.org/faq/organizing-state#can-i-put-functions-promises-or-other-non-serializable-items-in-my-store-state)`,
				);
			}
		});
		measureUtils.warnIfExceeded();
	}
	return result;
};
/** @line 313 */
(action) => {
	if (!isAction(action)) return next(action);
	const result = next(action);
	const measureUtils = getTimeMeasureUtils(warnAfter, "SerializableStateInvariantMiddleware");
	if (!ignoreActions && !(ignoredActions.length && ignoredActions.indexOf(action.type) !== -1))
		measureUtils.measureTime(() => {
			const foundActionNonSerializableValue = findNonSerializableValue(
				action,
				"",
				isSerializable,
				getEntries,
				ignoredActionPaths,
				cache,
			);
			if (foundActionNonSerializableValue) {
				const { keyPath, value } = foundActionNonSerializableValue;
				console.error(
					`A non-serializable value was detected in an action, in the path: \`${keyPath}\`. Value:`,
					value,
					"\nTake a look at the logic that dispatched this action: ",
					action,
					"\n(See https://redux.js.org/faq/actions#why-should-type-be-a-string-why-should-my-action-types-be-constants)",
					"\n(To allow non-serializable values see: https://redux-toolkit.js.org/usage/usage-guide#working-with-non-serializable-data)",
				);
			}
		});
	if (!ignoreState) {
		measureUtils.measureTime(() => {
			const foundStateNonSerializableValue = findNonSerializableValue(
				storeAPI.getState(),
				"",
				isSerializable,
				getEntries,
				ignoredPaths,
				cache,
			);
			if (foundStateNonSerializableValue) {
				const { keyPath, value } = foundStateNonSerializableValue;
				console.error(
					`A non-serializable value was detected in the state, in the path: \`${keyPath}\`. Value:`,
					value,
					`
Take a look at the reducer(s) handling this action type: ${action.type}.
(See https://redux.js.org/faq/organizing-state#can-i-put-functions-promises-or-other-non-serializable-items-in-my-store-state)`,
				);
			}
		});
		measureUtils.warnIfExceeded();
	}
	return result;
};
/** @line 317 */
() => {
	const foundActionNonSerializableValue = findNonSerializableValue(
		action,
		"",
		isSerializable,
		getEntries,
		ignoredActionPaths,
		cache,
	);
	if (foundActionNonSerializableValue) {
		const { keyPath, value } = foundActionNonSerializableValue;
		console.error(
			`A non-serializable value was detected in an action, in the path: \`${keyPath}\`. Value:`,
			value,
			"\nTake a look at the logic that dispatched this action: ",
			action,
			"\n(See https://redux.js.org/faq/actions#why-should-type-be-a-string-why-should-my-action-types-be-constants)",
			"\n(To allow non-serializable values see: https://redux-toolkit.js.org/usage/usage-guide#working-with-non-serializable-data)",
		);
	}
};
/** @line 325 */
() => {
	const foundStateNonSerializableValue = findNonSerializableValue(
		storeAPI.getState(),
		"",
		isSerializable,
		getEntries,
		ignoredPaths,
		cache,
	);
	if (foundStateNonSerializableValue) {
		const { keyPath, value } = foundStateNonSerializableValue;
		console.error(
			`A non-serializable value was detected in the state, in the path: \`${keyPath}\`. Value:`,
			value,
			`
Take a look at the reducer(s) handling this action type: ${action.type}.
(See https://redux.js.org/faq/organizing-state#can-i-put-functions-promises-or-other-non-serializable-items-in-my-store-state)`,
		);
	}
};
/** @line 345 */
() =>
	function getDefaultMiddleware(options) {
		const {
			thunk: thunk$1 = true,
			immutableCheck = true,
			serializableCheck = true,
			actionCreatorCheck = true,
		} = options ?? {};
		let middlewareArray = new Tuple();
		if (thunk$1) {
			if (isBoolean2(thunk$1)) middlewareArray.push(thunk);
			else middlewareArray.push(withExtraArgument(thunk$1.extraArgument));
		}
		if (false) {
			if (immutableCheck) {
				let immutableOptions = {};
				if (!isBoolean2(immutableCheck)) immutableOptions = immutableCheck;
				middlewareArray.unshift(createImmutableStateInvariantMiddleware(immutableOptions));
			}
			if (serializableCheck) {
				let serializableOptions = {};
				if (!isBoolean2(serializableCheck)) serializableOptions = serializableCheck;
				middlewareArray.push(createSerializableStateInvariantMiddleware(serializableOptions));
			}
			if (actionCreatorCheck) {
				let actionCreatorOptions = {};
				if (!isBoolean2(actionCreatorCheck)) actionCreatorOptions = actionCreatorCheck;
				middlewareArray.unshift(createActionCreatorInvariantMiddleware(actionCreatorOptions));
			}
		}
		return middlewareArray;
	};
/** @line 345 */
() =>
	function (t) {
		let {
				thunk: n = !0,
				immutableCheck: r = !0,
				serializableCheck: i = !0,
				actionCreatorCheck: o = !0,
			} = t ?? {},
			s = new it();
		return (n && (Nr(n) ? s.push(Bt) : s.push(Kt(n.extraArgument))), s);
	};
/** @line 345 */
(function getDefaultMiddleware(options) {
	const {
		thunk: thunk$1 = true,
		immutableCheck = true,
		serializableCheck = true,
		actionCreatorCheck = true,
	} = options ?? {};
	let middlewareArray = new Tuple();
	if (thunk$1) {
		if (isBoolean2(thunk$1)) middlewareArray.push(thunk);
		else middlewareArray.push(withExtraArgument(thunk$1.extraArgument));
	}
	if (false) {
		if (immutableCheck) {
			let immutableOptions = {};
			if (!isBoolean2(immutableCheck)) immutableOptions = immutableCheck;
			middlewareArray.unshift(createImmutableStateInvariantMiddleware(immutableOptions));
		}
		if (serializableCheck) {
			let serializableOptions = {};
			if (!isBoolean2(serializableCheck)) serializableOptions = serializableCheck;
			middlewareArray.push(createSerializableStateInvariantMiddleware(serializableOptions));
		}
		if (actionCreatorCheck) {
			let actionCreatorOptions = {};
			if (!isBoolean2(actionCreatorCheck)) actionCreatorOptions = actionCreatorCheck;
			middlewareArray.unshift(createActionCreatorInvariantMiddleware(actionCreatorOptions));
		}
	}
	return middlewareArray;
});
/** @line 345 */
(function (t) {
	let {
			thunk: n = !0,
			immutableCheck: r = !0,
			serializableCheck: i = !0,
			actionCreatorCheck: o = !0,
		} = t ?? {},
		s = new it();
	return (n && (Nr(n) ? s.push(Bt) : s.push(Kt(n.extraArgument))), s);
});
/** @line 383 */
(raf, caf, timeout) => {
	return (notify) => {
		let called = false;
		let rafId;
		let timerId;
		const callback = () => {
			if (called) return;
			called = true;
			caf?.(rafId);
			clearTimeout(timerId);
			notify();
		};
		rafId = raf(callback);
		timerId = setTimeout(callback, timeout);
	};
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
/** @line 384 */
(notify) => {
	let called = false;
	let rafId;
	let timerId;
	const callback = () => {
		if (called) return;
		called = true;
		caf?.(rafId);
		clearTimeout(timerId);
		notify();
	};
	rafId = raf(callback);
	timerId = setTimeout(callback, timeout);
};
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
/** @line 384 */
(e) => {
	let t,
		r,
		n = !1,
		l = () => {
			n || ((n = !0), o?.(t), clearTimeout(r), e());
		};
	((t = i(l)), (r = setTimeout(l, 100)));
};
/** @line 399 */
(options = { type: "raf" }) =>
	(next) =>
	(...args) => {
		const store = next(...args);
		let notifying = true;
		let shouldNotifyAtEndOfTick = false;
		let notificationQueued = false;
		const listeners = /* @__PURE__ */ new Map();
		let listenerSnapshot;
		const queueCallback =
			options.type === "tick"
				? queueMicrotask
				: options.type === "raf"
					? typeof window !== "undefined" && window.requestAnimationFrame
						? createRafWithFallbackTimer(
								window.requestAnimationFrame,
								window.cancelAnimationFrame,
								100,
							)
						: createQueueWithTimer(10)
					: options.type === "callback"
						? options.queueNotification
						: createQueueWithTimer(options.timeout);
		const notifyListeners = () => {
			notificationQueued = false;
			if (shouldNotifyAtEndOfTick) {
				shouldNotifyAtEndOfTick = false;
				listenerSnapshot ??= Array.from(listeners.values());
				listenerSnapshot.forEach((listener2) => listener2());
			}
		};
		return Object.assign({}, store, {
			subscribe(listener2) {
				const wrappedListener = () => notifying && listener2();
				const unsubscribe = store.subscribe(wrappedListener);
				listeners.set(wrappedListener, listener2);
				listenerSnapshot = void 0;
				return () => {
					unsubscribe();
					listeners.delete(wrappedListener);
					listenerSnapshot = void 0;
				};
			},
			dispatch(action) {
				try {
					notifying = !action?.meta?.[SHOULD_AUTOBATCH];
					shouldNotifyAtEndOfTick = !notifying;
					if (shouldNotifyAtEndOfTick) {
						if (!notificationQueued) {
							notificationQueued = true;
							queueCallback(notifyListeners);
						}
					}
					return store.dispatch(action);
				} finally {
					notifying = true;
				}
			},
		});
	};
/** @line 399 */
(e = { type: "raf" }) =>
	(t) =>
	(...n) => {
		let r = t(...n),
			i = !0,
			o = !1,
			s = !1,
			a = new Map(),
			c,
			l =
				e.type === "tick"
					? queueMicrotask
					: e.type === "raf"
						? typeof window < "u" && window.requestAnimationFrame
							? Cr(window.requestAnimationFrame, window.cancelAnimationFrame, 100)
							: Ht(10)
						: e.type === "callback"
							? e.queueNotification
							: Ht(e.timeout),
			f = () => {
				((s = !1), o && ((o = !1), (c ??= Array.from(a.values())), c.forEach((p) => p())));
			};
		return Object.assign({}, r, {
			subscribe(p) {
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
			dispatch(p) {
				try {
					return ((i = !p?.meta?.[st]), (o = !i), o && (s || ((s = !0), l(f))), r.dispatch(p));
				} finally {
					i = !0;
				}
			},
		});
	};
/** @line 399 */
(e = { type: "raf" }) =>
	(t) =>
	(...r) => {
		let n,
			i,
			o,
			l = t(...r),
			a = !0,
			u = !1,
			c = !1,
			s = new Map(),
			f =
				"tick" === e.type
					? queueMicrotask
					: "raf" === e.type
						? "u" > typeof window && window.requestAnimationFrame
							? ((i = window.requestAnimationFrame),
								(o = window.cancelAnimationFrame),
								(e) => {
									let t,
										r,
										n = !1,
										l = () => {
											n || ((n = !0), o?.(t), clearTimeout(r), e());
										};
									((t = i(l)), (r = setTimeout(l, 100)));
								})
							: tt(10)
						: "callback" === e.type
							? e.queueNotification
							: tt(e.timeout),
			d = () => {
				((c = !1), u && ((u = !1), (n ??= Array.from(s.values())).forEach((e) => e())));
			};
		return Object.assign({}, l, {
			subscribe(e) {
				let t = () => a && e(),
					r = l.subscribe(t);
				return (
					s.set(t, e),
					(n = void 0),
					() => {
						(r(), s.delete(t), (n = void 0));
					}
				);
			},
			dispatch(e) {
				try {
					return ((u = !(a = !e?.meta?.[e9])) && !c && ((c = !0), f(d)), l.dispatch(e));
				} finally {
					a = !0;
				}
			},
		});
	};
/** @line 399 */
(next) =>
	(...args) => {
		const store = next(...args);
		let notifying = true;
		let shouldNotifyAtEndOfTick = false;
		let notificationQueued = false;
		const listeners = /* @__PURE__ */ new Map();
		let listenerSnapshot;
		const queueCallback =
			options.type === "tick"
				? queueMicrotask
				: options.type === "raf"
					? typeof window !== "undefined" && window.requestAnimationFrame
						? createRafWithFallbackTimer(
								window.requestAnimationFrame,
								window.cancelAnimationFrame,
								100,
							)
						: createQueueWithTimer(10)
					: options.type === "callback"
						? options.queueNotification
						: createQueueWithTimer(options.timeout);
		const notifyListeners = () => {
			notificationQueued = false;
			if (shouldNotifyAtEndOfTick) {
				shouldNotifyAtEndOfTick = false;
				listenerSnapshot ??= Array.from(listeners.values());
				listenerSnapshot.forEach((listener2) => listener2());
			}
		};
		return Object.assign({}, store, {
			subscribe(listener2) {
				const wrappedListener = () => notifying && listener2();
				const unsubscribe = store.subscribe(wrappedListener);
				listeners.set(wrappedListener, listener2);
				listenerSnapshot = void 0;
				return () => {
					unsubscribe();
					listeners.delete(wrappedListener);
					listenerSnapshot = void 0;
				};
			},
			dispatch(action) {
				try {
					notifying = !action?.meta?.[SHOULD_AUTOBATCH];
					shouldNotifyAtEndOfTick = !notifying;
					if (shouldNotifyAtEndOfTick) {
						if (!notificationQueued) {
							notificationQueued = true;
							queueCallback(notifyListeners);
						}
					}
					return store.dispatch(action);
				} finally {
					notifying = true;
				}
			},
		});
	};
/** @line 399 */
(t) =>
	(...n) => {
		let r = t(...n),
			i = !0,
			o = !1,
			s = !1,
			a = new Map(),
			c,
			l =
				e.type === "tick"
					? queueMicrotask
					: e.type === "raf"
						? typeof window < "u" && window.requestAnimationFrame
							? Cr(window.requestAnimationFrame, window.cancelAnimationFrame, 100)
							: Ht(10)
						: e.type === "callback"
							? e.queueNotification
							: Ht(e.timeout),
			f = () => {
				((s = !1), o && ((o = !1), (c ??= Array.from(a.values())), c.forEach((p) => p())));
			};
		return Object.assign({}, r, {
			subscribe(p) {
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
			dispatch(p) {
				try {
					return ((i = !p?.meta?.[st]), (o = !i), o && (s || ((s = !0), l(f))), r.dispatch(p));
				} finally {
					i = !0;
				}
			},
		});
	};
/** @line 399 */
(t) =>
	(...r) => {
		let n,
			i,
			o,
			l = t(...r),
			a = !0,
			u = !1,
			c = !1,
			s = new Map(),
			f =
				"tick" === e.type
					? queueMicrotask
					: "raf" === e.type
						? "u" > typeof window && window.requestAnimationFrame
							? ((i = window.requestAnimationFrame),
								(o = window.cancelAnimationFrame),
								(e) => {
									let t,
										r,
										n = !1,
										l = () => {
											n || ((n = !0), o?.(t), clearTimeout(r), e());
										};
									((t = i(l)), (r = setTimeout(l, 100)));
								})
							: tt(10)
						: "callback" === e.type
							? e.queueNotification
							: tt(e.timeout),
			d = () => {
				((c = !1), u && ((u = !1), (n ??= Array.from(s.values())).forEach((e) => e())));
			};
		return Object.assign({}, l, {
			subscribe(e) {
				let t = () => a && e(),
					r = l.subscribe(t);
				return (
					s.set(t, e),
					(n = void 0),
					() => {
						(r(), s.delete(t), (n = void 0));
					}
				);
			},
			dispatch(e) {
				try {
					return ((u = !(a = !e?.meta?.[e9])) && !c && ((c = !0), f(d)), l.dispatch(e));
				} finally {
					a = !0;
				}
			},
		});
	};
/** @line 399 */
(...args) => {
	const store = next(...args);
	let notifying = true;
	let shouldNotifyAtEndOfTick = false;
	let notificationQueued = false;
	const listeners = /* @__PURE__ */ new Map();
	let listenerSnapshot;
	const queueCallback =
		options.type === "tick"
			? queueMicrotask
			: options.type === "raf"
				? typeof window !== "undefined" && window.requestAnimationFrame
					? createRafWithFallbackTimer(
							window.requestAnimationFrame,
							window.cancelAnimationFrame,
							100,
						)
					: createQueueWithTimer(10)
				: options.type === "callback"
					? options.queueNotification
					: createQueueWithTimer(options.timeout);
	const notifyListeners = () => {
		notificationQueued = false;
		if (shouldNotifyAtEndOfTick) {
			shouldNotifyAtEndOfTick = false;
			listenerSnapshot ??= Array.from(listeners.values());
			listenerSnapshot.forEach((listener2) => listener2());
		}
	};
	return Object.assign({}, store, {
		subscribe(listener2) {
			const wrappedListener = () => notifying && listener2();
			const unsubscribe = store.subscribe(wrappedListener);
			listeners.set(wrappedListener, listener2);
			listenerSnapshot = void 0;
			return () => {
				unsubscribe();
				listeners.delete(wrappedListener);
				listenerSnapshot = void 0;
			};
		},
		dispatch(action) {
			try {
				notifying = !action?.meta?.[SHOULD_AUTOBATCH];
				shouldNotifyAtEndOfTick = !notifying;
				if (shouldNotifyAtEndOfTick) {
					if (!notificationQueued) {
						notificationQueued = true;
						queueCallback(notifyListeners);
					}
				}
				return store.dispatch(action);
			} finally {
				notifying = true;
			}
		},
	});
};
/** @line 399 */
(...n) => {
	let r = t(...n),
		i = !0,
		o = !1,
		s = !1,
		a = new Map(),
		c,
		l =
			e.type === "tick"
				? queueMicrotask
				: e.type === "raf"
					? typeof window < "u" && window.requestAnimationFrame
						? Cr(window.requestAnimationFrame, window.cancelAnimationFrame, 100)
						: Ht(10)
					: e.type === "callback"
						? e.queueNotification
						: Ht(e.timeout),
		f = () => {
			((s = !1), o && ((o = !1), (c ??= Array.from(a.values())), c.forEach((p) => p())));
		};
	return Object.assign({}, r, {
		subscribe(p) {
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
		dispatch(p) {
			try {
				return ((i = !p?.meta?.[st]), (o = !i), o && (s || ((s = !0), l(f))), r.dispatch(p));
			} finally {
				i = !0;
			}
		},
	});
};
/** @line 399 */
(...r) => {
	let n,
		i,
		o,
		l = t(...r),
		a = !0,
		u = !1,
		c = !1,
		s = new Map(),
		f =
			"tick" === e.type
				? queueMicrotask
				: "raf" === e.type
					? "u" > typeof window && window.requestAnimationFrame
						? ((i = window.requestAnimationFrame),
							(o = window.cancelAnimationFrame),
							(e) => {
								let t,
									r,
									n = !1,
									l = () => {
										n || ((n = !0), o?.(t), clearTimeout(r), e());
									};
								((t = i(l)), (r = setTimeout(l, 100)));
							})
						: tt(10)
					: "callback" === e.type
						? e.queueNotification
						: tt(e.timeout),
		d = () => {
			((c = !1), u && ((u = !1), (n ??= Array.from(s.values())).forEach((e) => e())));
		};
	return Object.assign({}, l, {
		subscribe(e) {
			let t = () => a && e(),
				r = l.subscribe(t);
			return (
				s.set(t, e),
				(n = void 0),
				() => {
					(r(), s.delete(t), (n = void 0));
				}
			);
		},
		dispatch(e) {
			try {
				return ((u = !(a = !e?.meta?.[e9])) && !c && ((c = !0), f(d)), l.dispatch(e));
			} finally {
				a = !0;
			}
		},
	});
};
/** @line 407 */
() => {
	notificationQueued = false;
	if (shouldNotifyAtEndOfTick) {
		shouldNotifyAtEndOfTick = false;
		listenerSnapshot ??= Array.from(listeners.values());
		listenerSnapshot.forEach((listener2) => listener2());
	}
};
/** @line 407 */
() => {
	((s = !1), o && ((o = !1), (c ??= Array.from(a.values())), c.forEach((p) => p())));
};
/** @line 407 */
() => {
	((c = !1), u && ((u = !1), (n ??= Array.from(s.values())).forEach((e) => e())));
};
/** @line 416 */
({
	method(listener2) {
		const wrappedListener = () => notifying && listener2();
		const unsubscribe = store.subscribe(wrappedListener);
		listeners.set(wrappedListener, listener2);
		listenerSnapshot = void 0;
		return () => {
			unsubscribe();
			listeners.delete(wrappedListener);
			listenerSnapshot = void 0;
		};
	},
});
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
/** @line 427 */
({
	method(action) {
		try {
			notifying = !action?.meta?.[SHOULD_AUTOBATCH];
			shouldNotifyAtEndOfTick = !notifying;
			if (shouldNotifyAtEndOfTick) {
				if (!notificationQueued) {
					notificationQueued = true;
					queueCallback(notifyListeners);
				}
			}
			return store.dispatch(action);
		} finally {
			notifying = true;
		}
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
/** @line 427 */
({
	method(e) {
		try {
			return ((u = !(a = !e?.meta?.[e9])) && !c && ((c = !0), f(d)), l.dispatch(e));
		} finally {
			a = !0;
		}
	},
});
/** @line 446 */
(middlewareEnhancer) =>
	function getDefaultEnhancers(options) {
		const { autoBatch = true } = options ?? {};
		let enhancerArray = new Tuple(middlewareEnhancer);
		if (autoBatch)
			enhancerArray.push(autoBatchEnhancer(typeof autoBatch === "object" ? autoBatch : void 0));
		return enhancerArray;
	};
/** @line 446 */
(e) =>
	function (n) {
		let { autoBatch: r = !0 } = n ?? {},
			i = new it(e);
		return (r && i.push(an(typeof r == "object" ? r : void 0)), i);
	};
/** @line 446 */
(function getDefaultEnhancers(options) {
	const { autoBatch = true } = options ?? {};
	let enhancerArray = new Tuple(middlewareEnhancer);
	if (autoBatch)
		enhancerArray.push(autoBatchEnhancer(typeof autoBatch === "object" ? autoBatch : void 0));
	return enhancerArray;
});
/** @line 446 */
(function (n) {
	let { autoBatch: r = !0 } = n ?? {},
		i = new it(e);
	return (r && i.push(an(typeof r == "object" ? r : void 0)), i);
});
/** @line 446 */
(function (e) {
	let { autoBatch: t = !0 } = e ?? {},
		r = new e1(y);
	return (t && r.push(tr("object" == typeof t ? t : void 0)), r);
});
/** @line 454 */
(function configureStore(options) {
	const getDefaultMiddleware = buildGetDefaultMiddleware();
	const {
		reducer = void 0,
		middleware,
		devTools = true,
		duplicateMiddlewareCheck = true,
		preloadedState = void 0,
		enhancers = void 0,
	} = options || {};
	let rootReducer;
	if (typeof reducer === "function") rootReducer = reducer;
	else if (isPlainObject(reducer)) rootReducer = combineReducers(reducer);
	else
		throw new Error(
			true
				? formatProdErrorMessage2(1)
				: "`reducer` is a required argument, and must be a function or an object of functions that can be passed to combineReducers",
		);
	if (false)
		throw new Error(true ? formatProdErrorMessage2(2) : "`middleware` field must be a callback");
	let finalMiddleware;
	if (typeof middleware === "function") {
		finalMiddleware = middleware(getDefaultMiddleware);
		if (false)
			throw new Error(
				true
					? formatProdErrorMessage2(3)
					: "when using a middleware builder function, an array of middleware must be returned",
			);
	} else finalMiddleware = getDefaultMiddleware();
	if (false)
		throw new Error(
			true
				? formatProdErrorMessage2(4)
				: "each middleware provided to configureStore must be a function",
		);
	if (false) {
		let middlewareReferences = /* @__PURE__ */ new Set();
		finalMiddleware.forEach((middleware2) => {
			if (middlewareReferences.has(middleware2))
				throw new Error(
					true
						? formatProdErrorMessage2(42)
						: "Duplicate middleware references found when creating the store. Ensure that each middleware is only included once.",
				);
			middlewareReferences.add(middleware2);
		});
	}
	let finalCompose = compose;
	if (devTools)
		finalCompose = composeWithDevTools({
			trace: false,
			...(typeof devTools === "object" && devTools),
		});
	const middlewareEnhancer = applyMiddleware(...finalMiddleware);
	const getDefaultEnhancers = buildGetDefaultEnhancers(middlewareEnhancer);
	if (false)
		throw new Error(true ? formatProdErrorMessage2(5) : "`enhancers` field must be a callback");
	let storeEnhancers =
		typeof enhancers === "function" ? enhancers(getDefaultEnhancers) : getDefaultEnhancers();
	if (false)
		throw new Error(
			true ? formatProdErrorMessage2(6) : "`enhancers` callback must return an array",
		);
	if (false)
		throw new Error(
			true
				? formatProdErrorMessage2(7)
				: "each enhancer provided to configureStore must be a function",
		);
	if (false)
		console.error(
			"middlewares were provided, but middleware enhancer was not included in final enhancers - make sure to call `getDefaultEnhancers`",
		);
	const composedEnhancer = finalCompose(...storeEnhancers);
	return createStore(rootReducer, preloadedState, composedEnhancer);
});
/** @line 454 */
(function Ar(e) {
	let t = kr(),
		{
			reducer: n = void 0,
			middleware: r,
			devTools: i = !0,
			duplicateMiddlewareCheck: o = !0,
			preloadedState: s = void 0,
			enhancers: a = void 0,
		} = e || {},
		c;
	if (typeof n == "function") c = n;
	else if (G(n)) c = se(n);
	else throw new Error(D(1));
	let l;
	typeof r == "function" ? (l = r(t)) : (l = t());
	let f = L;
	i && (f = mr({ trace: !1, ...(typeof i == "object" && i) }));
	let p = Ue(...l),
		m = Dr(p),
		_ = typeof a == "function" ? a(m) : m(),
		g = f(..._);
	return ie(c, s, g);
});
/** @line 492 */
(function executeReducerBuilderCallback(builderCallback) {
	const actionsMap = {};
	const actionMatchers = [];
	let defaultCaseReducer;
	const builder = {
		addCase(typeOrActionCreator, reducer) {
			if (false) {
				if (actionMatchers.length > 0)
					throw new Error(
						true
							? formatProdErrorMessage2(26)
							: "`builder.addCase` should only be called before calling `builder.addMatcher`",
					);
				if (defaultCaseReducer)
					throw new Error(
						true
							? formatProdErrorMessage2(27)
							: "`builder.addCase` should only be called before calling `builder.addDefaultCase`",
					);
			}
			const type =
				typeof typeOrActionCreator === "string" ? typeOrActionCreator : typeOrActionCreator.type;
			if (!type)
				throw new Error(
					true
						? formatProdErrorMessage2(28)
						: "`builder.addCase` cannot be called with an empty action type",
				);
			if (type in actionsMap)
				throw new Error(
					true
						? formatProdErrorMessage2(29)
						: `\`builder.addCase\` cannot be called with two reducers for the same action type '${type}'`,
				);
			actionsMap[type] = reducer;
			return builder;
		},
		addAsyncThunk(asyncThunk, reducers) {
			if (false) {
				if (defaultCaseReducer)
					throw new Error(
						true
							? formatProdErrorMessage2(43)
							: "`builder.addAsyncThunk` should only be called before calling `builder.addDefaultCase`",
					);
			}
			if (reducers.pending) actionsMap[asyncThunk.pending.type] = reducers.pending;
			if (reducers.rejected) actionsMap[asyncThunk.rejected.type] = reducers.rejected;
			if (reducers.fulfilled) actionsMap[asyncThunk.fulfilled.type] = reducers.fulfilled;
			if (reducers.settled)
				actionMatchers.push({
					matcher: asyncThunk.settled,
					reducer: reducers.settled,
				});
			return builder;
		},
		addMatcher(matcher, reducer) {
			if (false) {
				if (defaultCaseReducer)
					throw new Error(
						true
							? formatProdErrorMessage2(30)
							: "`builder.addMatcher` should only be called before calling `builder.addDefaultCase`",
					);
			}
			actionMatchers.push({
				matcher,
				reducer,
			});
			return builder;
		},
		addDefaultCase(reducer) {
			if (false) {
				if (defaultCaseReducer)
					throw new Error(
						true ? formatProdErrorMessage2(31) : "`builder.addDefaultCase` can only be called once",
					);
			}
			defaultCaseReducer = reducer;
			return builder;
		},
	};
	builderCallback(builder);
	return [actionsMap, actionMatchers, defaultCaseReducer];
});
/** @line 492 */
(function un(e) {
	let t = {},
		n = [],
		r,
		i = {
			addCase(o, s) {
				let a = typeof o == "string" ? o : o.type;
				if (!a) throw new Error(D(28));
				if (a in t) throw new Error(D(29));
				return ((t[a] = s), i);
			},
			addAsyncThunk(o, s) {
				return (
					s.pending && (t[o.pending.type] = s.pending),
					s.rejected && (t[o.rejected.type] = s.rejected),
					s.fulfilled && (t[o.fulfilled.type] = s.fulfilled),
					s.settled && n.push({ matcher: o.settled, reducer: s.settled }),
					i
				);
			},
			addMatcher(o, s) {
				return (n.push({ matcher: o, reducer: s }), i);
			},
			addDefaultCase(o) {
				return ((r = o), i);
			},
		};
	return (e(i), [t, n, r]);
});
/** @line 492 */
(function ti(e) {
	let t,
		r = {},
		n = [],
		i = {
			addCase(e, t) {
				let n = "string" == typeof e ? e : e.type;
				if (!n) throw Error(rl(28));
				if (n in r) throw Error(rl(29));
				return ((r[n] = t), i);
			},
			addAsyncThunk: (e, t) => (
				t.pending && (r[e.pending.type] = t.pending),
				t.rejected && (r[e.rejected.type] = t.rejected),
				t.fulfilled && (r[e.fulfilled.type] = t.fulfilled),
				t.settled && n.push({ matcher: e.settled, reducer: t.settled }),
				i
			),
			addMatcher: (e, t) => (n.push({ matcher: e, reducer: t }), i),
			addDefaultCase: (e) => ((t = e), i),
		};
	return (e(i), [r, n, t]);
});
/** @line 497 */
({
	method(typeOrActionCreator, reducer) {
		if (false) {
			if (actionMatchers.length > 0)
				throw new Error(
					true
						? formatProdErrorMessage2(26)
						: "`builder.addCase` should only be called before calling `builder.addMatcher`",
				);
			if (defaultCaseReducer)
				throw new Error(
					true
						? formatProdErrorMessage2(27)
						: "`builder.addCase` should only be called before calling `builder.addDefaultCase`",
				);
		}
		const type =
			typeof typeOrActionCreator === "string" ? typeOrActionCreator : typeOrActionCreator.type;
		if (!type)
			throw new Error(
				true
					? formatProdErrorMessage2(28)
					: "`builder.addCase` cannot be called with an empty action type",
			);
		if (type in actionsMap)
			throw new Error(
				true
					? formatProdErrorMessage2(29)
					: `\`builder.addCase\` cannot be called with two reducers for the same action type '${type}'`,
			);
		actionsMap[type] = reducer;
		return builder;
	},
});
/** @line 497 */
({
	method(o, s) {
		let a = typeof o == "string" ? o : o.type;
		if (!a) throw new Error(D(28));
		if (a in t) throw new Error(D(29));
		return ((t[a] = s), i);
	},
});
/** @line 497 */
({
	method(e, t) {
		let n = "string" == typeof e ? e : e.type;
		if (!n) throw Error(rl(28));
		if (n in r) throw Error(rl(29));
		return ((r[n] = t), i);
	},
});
/** @line 508 */
({
	method(asyncThunk, reducers) {
		if (false) {
			if (defaultCaseReducer)
				throw new Error(
					true
						? formatProdErrorMessage2(43)
						: "`builder.addAsyncThunk` should only be called before calling `builder.addDefaultCase`",
				);
		}
		if (reducers.pending) actionsMap[asyncThunk.pending.type] = reducers.pending;
		if (reducers.rejected) actionsMap[asyncThunk.rejected.type] = reducers.rejected;
		if (reducers.fulfilled) actionsMap[asyncThunk.fulfilled.type] = reducers.fulfilled;
		if (reducers.settled)
			actionMatchers.push({
				matcher: asyncThunk.settled,
				reducer: reducers.settled,
			});
		return builder;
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
/** @line 508 */
(e, t) => (
	t.pending && (r[e.pending.type] = t.pending),
	t.rejected && (r[e.rejected.type] = t.rejected),
	t.fulfilled && (r[e.fulfilled.type] = t.fulfilled),
	t.settled && n.push({ matcher: e.settled, reducer: t.settled }),
	i
);
/** @line 521 */
({
	method(matcher, reducer) {
		if (false) {
			if (defaultCaseReducer)
				throw new Error(
					true
						? formatProdErrorMessage2(30)
						: "`builder.addMatcher` should only be called before calling `builder.addDefaultCase`",
				);
		}
		actionMatchers.push({
			matcher,
			reducer,
		});
		return builder;
	},
});
/** @line 551 */
(function createReducer(initialState, mapOrBuilderCallback) {
	if (false) {
		if (typeof mapOrBuilderCallback === "object")
			throw new Error(
				true
					? formatProdErrorMessage2(8)
					: "The object notation for `createReducer` has been removed. Please use the 'builder callback' notation instead: https://redux-toolkit.js.org/api/createReducer",
			);
	}
	let [actionsMap, finalActionMatchers, finalDefaultCaseReducer] =
		executeReducerBuilderCallback(mapOrBuilderCallback);
	let getInitialState;
	if (isStateFunction(initialState)) getInitialState = () => freezeDraftable(initialState());
	else {
		const frozenInitialState = freezeDraftable(initialState);
		getInitialState = () => frozenInitialState;
	}
	function applyCaseReducer(previousState, caseReducer, action) {
		if (isDraft(previousState)) {
			const result = caseReducer(previousState, action);
			if (result === void 0) return previousState;
			return result;
		} else if (!isDraftable(previousState)) {
			const result = caseReducer(previousState, action);
			if (result === void 0) {
				if (previousState === null) return previousState;
				throw new Error(
					true
						? formatProdErrorMessage2(9)
						: "A case reducer on a non-draftable value must not return undefined",
				);
			}
			return result;
		} else
			return produce(previousState, (draft) => {
				return caseReducer(draft, action);
			});
	}
	function reducer(state = getInitialState(), action) {
		const caseReducer = actionsMap[action.type];
		let matchedReducers;
		for (const { matcher, reducer: reducer2 } of finalActionMatchers)
			if (matcher(action) && reducer2) (matchedReducers ??= []).push(reducer2);
		if (!caseReducer && !matchedReducers)
			return finalDefaultCaseReducer
				? applyCaseReducer(state, finalDefaultCaseReducer, action)
				: state;
		if (caseReducer) state = applyCaseReducer(state, caseReducer, action);
		if (matchedReducers)
			for (const matchedReducer of matchedReducers)
				state = applyCaseReducer(state, matchedReducer, action);
		return state;
	}
	reducer.getInitialState = getInitialState;
	return reducer;
});
/** @line 551 */
(function ln(e, t) {
	let [n, r, i] = un(t),
		o;
	if (Ir(e)) o = () => qt(e());
	else {
		let c = qt(e);
		o = () => c;
	}
	function s(c, l, f) {
		if (A(c)) {
			let p = l(c, f);
			return p === void 0 ? c : p;
		} else {
			if (P(c)) return he(c, (p) => l(p, f));
			{
				let p = l(c, f);
				if (p === void 0) {
					if (c === null) return c;
					throw new Error(D(9));
				}
				return p;
			}
		}
	}
	function a(c = o(), l) {
		let f = n[l.type],
			p;
		for (let { matcher: m, reducer: _ } of r) m(l) && _ && (p ??= []).push(_);
		if (!f && !p) return i ? s(c, i, l) : c;
		if ((f && (c = s(c, f, l)), p)) for (let m of p) c = s(c, m, l);
		return c;
	}
	return ((a.getInitialState = o), a);
});
/** @line 551 */
(function to(e, t) {
	let r,
		[n, i, o] = ti(t);
	if ("function" == typeof e) r = () => e2(e());
	else {
		let t = e2(e);
		r = () => t;
	}
	function l(e, t, r) {
		if (R(e)) {
			let n = t(e, r);
			return void 0 === n ? e : n;
		}
		if (C(e)) return ez(e, (e) => t(e, r));
		{
			let n = t(e, r);
			if (void 0 === n) {
				if (null === e) return e;
				throw Error(rl(9));
			}
			return n;
		}
	}
	function a(e = r(), t) {
		let u,
			c = n[t.type];
		for (let { matcher: e, reducer: r } of i) e(t) && r && (u ??= []).push(r);
		if (!c && !u) return o ? l(e, o, t) : e;
		if ((c && (e = l(e, c, t)), u)) for (let r of u) e = l(e, r, t);
		return e;
	}
	return ((a.getInitialState = r), a);
});
/** @line 562 */
(function applyCaseReducer(previousState, caseReducer, action) {
	if (isDraft(previousState)) {
		const result = caseReducer(previousState, action);
		if (result === void 0) return previousState;
		return result;
	} else if (!isDraftable(previousState)) {
		const result = caseReducer(previousState, action);
		if (result === void 0) {
			if (previousState === null) return previousState;
			throw new Error(
				true
					? formatProdErrorMessage2(9)
					: "A case reducer on a non-draftable value must not return undefined",
			);
		}
		return result;
	} else
		return produce(previousState, (draft) => {
			return caseReducer(draft, action);
		});
});
/** @line 562 */
(function s(c, l, f) {
	if (A(c)) {
		let p = l(c, f);
		return p === void 0 ? c : p;
	} else {
		if (P(c)) return he(c, (p) => l(p, f));
		{
			let p = l(c, f);
			if (p === void 0) {
				if (c === null) return c;
				throw new Error(D(9));
			}
			return p;
		}
	}
});
/** @line 562 */
(function l(e, t, r) {
	if (R(e)) {
		let n = t(e, r);
		return void 0 === n ? e : n;
	}
	if (C(e)) return ez(e, (e) => t(e, r));
	{
		let n = t(e, r);
		if (void 0 === n) {
			if (null === e) return e;
			throw Error(rl(9));
		}
		return n;
	}
});
/** @line 578 */
(function reducer(state = getInitialState(), action) {
	const caseReducer = actionsMap[action.type];
	let matchedReducers;
	for (const { matcher, reducer: reducer2 } of finalActionMatchers)
		if (matcher(action) && reducer2) (matchedReducers ??= []).push(reducer2);
	if (!caseReducer && !matchedReducers)
		return finalDefaultCaseReducer
			? applyCaseReducer(state, finalDefaultCaseReducer, action)
			: state;
	if (caseReducer) state = applyCaseReducer(state, caseReducer, action);
	if (matchedReducers)
		for (const matchedReducer of matchedReducers)
			state = applyCaseReducer(state, matchedReducer, action);
	return state;
});
/** @line 578 */
(function a(c = o(), l) {
	let f = n[l.type],
		p;
	for (let { matcher: m, reducer: _ } of r) m(l) && _ && (p ??= []).push(_);
	if (!f && !p) return i ? s(c, i, l) : c;
	if ((f && (c = s(c, f, l)), p)) for (let m of p) c = s(c, m, l);
	return c;
});
/** @line 578 */
(function a(e = r(), t) {
	let u,
		c = n[t.type];
	for (let { matcher: e, reducer: r } of i) e(t) && r && (u ??= []).push(r);
	if (!c && !u) return o ? l(e, o, t) : e;
	if ((c && (e = l(e, c, t)), u)) for (let r of u) e = l(e, r, t);
	return e;
});
/** @line 606 */
(function hasExpectedRequestMetadata(action, validStatus) {
	if (!action || !action.meta) return false;
	const hasValidRequestId = typeof action.meta.requestId === "string";
	const hasValidRequestStatus = validStatus.indexOf(action.meta.requestStatus) > -1;
	return hasValidRequestId && hasValidRequestStatus;
});
/** @line 606 */
(function $e(e, t) {
	if (!e || !e.meta) return !1;
	let n = typeof e.meta.requestId == "string",
		r = t.indexOf(e.meta.requestStatus) > -1;
	return n && r;
});
/** @line 606 */
(function tc(e, t) {
	if (!e || !e.meta) return !1;
	let r = "string" == typeof e.meta.requestId,
		n = t.indexOf(e.meta.requestStatus) > -1;
	return r && n;
});
/** @line 612 */
(function isAsyncThunkArray(a) {
	return (
		typeof a[0] === "function" && "pending" in a[0] && "fulfilled" in a[0] && "rejected" in a[0]
	);
});
/** @line 612 */
(function we(e) {
	return (
		typeof e[0] == "function" && "pending" in e[0] && "fulfilled" in e[0] && "rejected" in e[0]
	);
});
/** @line 612 */
(function ts(e) {
	return (
		"function" == typeof e[0] && "pending" in e[0] && "fulfilled" in e[0] && "rejected" in e[0]
	);
});
/** @line 615 */
(function isPending(...asyncThunks) {
	if (asyncThunks.length === 0) return (action) => hasExpectedRequestMetadata(action, ["pending"]);
	if (!isAsyncThunkArray(asyncThunks)) return isPending()(asyncThunks[0]);
	return isAnyOf(...asyncThunks.map((asyncThunk) => asyncThunk.pending));
});
/** @line 615 */
(function fn(...e) {
	return e.length === 0
		? (t) => $e(t, ["pending"])
		: we(e)
			? ne(...e.map((t) => t.pending))
			: fn()(e[0]);
});
/** @line 615 */
(function e(...t) {
	return 0 === t.length
		? (e) => tc(e, ["pending"])
		: ts(t)
			? ta(...t.map((e) => e.pending))
			: e()(t[0]);
});
/** @line 620 */
(function isRejected(...asyncThunks) {
	if (asyncThunks.length === 0) return (action) => hasExpectedRequestMetadata(action, ["rejected"]);
	if (!isAsyncThunkArray(asyncThunks)) return isRejected()(asyncThunks[0]);
	return isAnyOf(...asyncThunks.map((asyncThunk) => asyncThunk.rejected));
});
/** @line 620 */
(function je(...e) {
	return e.length === 0
		? (t) => $e(t, ["rejected"])
		: we(e)
			? ne(...e.map((t) => t.rejected))
			: je()(e[0]);
});
/** @line 620 */
(function tf(...e) {
	return 0 === e.length
		? (e) => tc(e, ["rejected"])
		: ts(e)
			? ta(...e.map((e) => e.rejected))
			: tf()(e[0]);
});
/** @line 625 */
(function isRejectedWithValue(...asyncThunks) {
	const hasFlag = (action) => {
		return action && action.meta && action.meta.rejectedWithValue;
	};
	if (asyncThunks.length === 0) return isAllOf(isRejected(...asyncThunks), hasFlag);
	if (!isAsyncThunkArray(asyncThunks)) return isRejectedWithValue()(asyncThunks[0]);
	return isAllOf(isRejected(...asyncThunks), hasFlag);
});
/** @line 625 */
(function pn(...e) {
	let t = (n) => n && n.meta && n.meta.rejectedWithValue;
	return e.length === 0 ? Ve(je(...e), t) : we(e) ? Ve(je(...e), t) : pn()(e[0]);
});
/** @line 625 */
(function e(...t) {
	let r = (e) => e && e.meta && e.meta.rejectedWithValue;
	return 0 === t.length || ts(t) ? tu(tf(...t), r) : e()(t[0]);
});
/** @line 633 */
(function isFulfilled(...asyncThunks) {
	if (asyncThunks.length === 0)
		return (action) => hasExpectedRequestMetadata(action, ["fulfilled"]);
	if (!isAsyncThunkArray(asyncThunks)) return isFulfilled()(asyncThunks[0]);
	return isAnyOf(...asyncThunks.map((asyncThunk) => asyncThunk.fulfilled));
});
/** @line 633 */
(function hn(...e) {
	return e.length === 0
		? (t) => $e(t, ["fulfilled"])
		: we(e)
			? ne(...e.map((t) => t.fulfilled))
			: hn()(e[0]);
});
/** @line 633 */
(function e(...t) {
	return 0 === t.length
		? (e) => tc(e, ["fulfilled"])
		: ts(t)
			? ta(...t.map((e) => e.fulfilled))
			: e()(t[0]);
});
/** @line 638 */
(function isAsyncThunkAction(...asyncThunks) {
	if (asyncThunks.length === 0)
		return (action) => hasExpectedRequestMetadata(action, ["pending", "fulfilled", "rejected"]);
	if (!isAsyncThunkArray(asyncThunks)) return isAsyncThunkAction()(asyncThunks[0]);
	return isAnyOf(
		...asyncThunks.flatMap((asyncThunk) => [
			asyncThunk.pending,
			asyncThunk.rejected,
			asyncThunk.fulfilled,
		]),
	);
});
/** @line 638 */
(function yn(...e) {
	return e.length === 0
		? (t) => $e(t, ["pending", "fulfilled", "rejected"])
		: we(e)
			? ne(...e.flatMap((t) => [t.pending, t.rejected, t.fulfilled]))
			: yn()(e[0]);
});
/** @line 638 */
(function e(...t) {
	return 0 === t.length
		? (e) => tc(e, ["pending", "fulfilled", "rejected"])
		: ts(t)
			? ta(...t.flatMap((e) => [e.pending, e.rejected, e.fulfilled]))
			: e()(t[0]);
});
/** @line 654 */
(size = 21) => {
	let id = "";
	let i = size;
	while (i--) id += urlAlphabet[(Math.random() * 64) | 0];
	return id;
};
/** @line 654 */
(e = 21) => {
	let t = "",
		n = e;
	for (; n--;) t += Pr[(Math.random() * 64) | 0];
	return t;
};
/** @line 654 */
(e = 21) => {
	let t = "",
		r = e;
	for (; r--;)
		t += "ModuleSymbhasOwnPr-0123456789ABCDEFGHNRVfgctiUvz_KqYTJkLxpZXIjQW"[
			(64 * Math.random()) | 0
		];
	return t;
};
/** @line 686 */
(value) => {
	if (typeof value === "object" && value !== null) {
		const simpleError = {};
		for (const property of commonProperties)
			if (typeof value[property] === "string") simpleError[property] = value[property];
		return simpleError;
	}
	return { message: String(value) };
};
/** @line 686 */
(e) => {
	if (typeof e == "object" && e !== null) {
		let t = {};
		for (let n of Rr) typeof e[n] == "string" && (t[n] = e[n]);
		return t;
	}
	return { message: String(e) };
};
/** @line 686 */
(e) => {
	if ("object" == typeof e && null !== e) {
		let t = {};
		for (let r of tp) "string" == typeof e[r] && (t[r] = e[r]);
		return t;
	}
	return { message: String(e) };
};
/** @line 695 */
() => {
	function createAsyncThunk2(typePrefix, payloadCreator, options) {
		const fulfilled = createAction(typePrefix + "/fulfilled", (payload, requestId, arg, meta) => ({
			payload,
			meta: {
				...(meta || {}),
				arg,
				requestId,
				requestStatus: "fulfilled",
			},
		}));
		const pending = createAction(typePrefix + "/pending", (requestId, arg, meta) => ({
			payload: void 0,
			meta: {
				...(meta || {}),
				arg,
				requestId,
				requestStatus: "pending",
			},
		}));
		const rejected = createAction(
			typePrefix + "/rejected",
			(error, requestId, arg, payload, meta) => ({
				payload,
				error: ((options && options.serializeError) || miniSerializeError)(error || "Rejected"),
				meta: {
					...(meta || {}),
					arg,
					requestId,
					rejectedWithValue: payload !== void 0,
					requestStatus: "rejected",
					aborted: error?.name === "AbortError",
					condition: error?.name === "ConditionError",
				},
			}),
		);
		function actionCreator(arg, { signal } = {}) {
			return (dispatch, getState, extra) => {
				const requestId = options?.idGenerator ? options.idGenerator(arg) : nanoid();
				const abortController = new AbortController();
				let abortHandler;
				let abortReason;
				function abort(reason) {
					abortReason = reason;
					abortController.abort();
				}
				if (signal) {
					if (signal.aborted) abort(externalAbortMessage);
					else signal.addEventListener("abort", () => abort(externalAbortMessage), { once: true });
				}
				const promise = (async function () {
					let finalAction;
					try {
						let conditionResult = options?.condition?.(arg, {
							getState,
							extra,
						});
						if (isThenable(conditionResult)) conditionResult = await conditionResult;
						if (conditionResult === false)
							throw {
								name: "ConditionError",
								message: "Aborted due to condition callback returning false.",
							};
						if (abortController.signal.aborted)
							throw {
								name: "AbortError",
								message: abortReason || "Aborted",
							};
						const abortedPromise = new Promise((_, reject) => {
							abortHandler = () => {
								reject({
									name: "AbortError",
									message: abortReason || "Aborted",
								});
							};
							abortController.signal.addEventListener("abort", abortHandler, { once: true });
						});
						dispatch(
							pending(
								requestId,
								arg,
								options?.getPendingMeta?.(
									{
										requestId,
										arg,
									},
									{
										getState,
										extra,
									},
								),
							),
						);
						finalAction = await Promise.race([
							abortedPromise,
							Promise.resolve(
								payloadCreator(arg, {
									dispatch,
									getState,
									extra,
									requestId,
									signal: abortController.signal,
									abort,
									rejectWithValue: (value, meta) => {
										return new RejectWithValue(value, meta);
									},
									fulfillWithValue: (value, meta) => {
										return new FulfillWithMeta(value, meta);
									},
								}),
							).then((result) => {
								if (result instanceof RejectWithValue) throw result;
								if (result instanceof FulfillWithMeta)
									return fulfilled(result.payload, requestId, arg, result.meta);
								return fulfilled(result, requestId, arg);
							}),
						]);
					} catch (err) {
						finalAction =
							err instanceof RejectWithValue
								? rejected(null, requestId, arg, err.payload, err.meta)
								: rejected(err, requestId, arg);
					} finally {
						if (abortHandler) abortController.signal.removeEventListener("abort", abortHandler);
					}
					if (!(
						options &&
						!options.dispatchConditionRejection &&
						rejected.match(finalAction) &&
						finalAction.meta.condition
					))
						dispatch(finalAction);
					return finalAction;
				})();
				return Object.assign(promise, {
					abort,
					requestId,
					arg,
					unwrap() {
						return promise.then(unwrapResult);
					},
				});
			};
		}
		return Object.assign(actionCreator, {
			pending,
			rejected,
			fulfilled,
			settled: isAnyOf(rejected, fulfilled),
			typePrefix,
		});
	}
	createAsyncThunk2.withTypes = () => createAsyncThunk2;
	return createAsyncThunk2;
};
/** @line 695 */
() => {
	function e(t, n, r) {
		let i = T(t + "/fulfilled", (c, l, f, p) => ({
				payload: c,
				meta: { ...(p || {}), arg: f, requestId: l, requestStatus: "fulfilled" },
			})),
			o = T(t + "/pending", (c, l, f) => ({
				payload: void 0,
				meta: { ...(f || {}), arg: l, requestId: c, requestStatus: "pending" },
			})),
			s = T(t + "/rejected", (c, l, f, p, m) => ({
				payload: p,
				error: ((r && r.serializeError) || mn)(c || "Rejected"),
				meta: {
					...(m || {}),
					arg: f,
					requestId: l,
					rejectedWithValue: p !== void 0,
					requestStatus: "rejected",
					aborted: c?.name === "AbortError",
					condition: c?.name === "ConditionError",
				},
			}));
		function a(c, { signal: l } = {}) {
			return (f, p, m) => {
				let _ = r?.idGenerator ? r.idGenerator(c) : be(),
					g = new AbortController(),
					h,
					u;
				function d(y) {
					((u = y), g.abort());
				}
				l && (l.aborted ? d(Yt) : l.addEventListener("abort", () => d(Yt), { once: !0 }));
				let b = (async function () {
					let y;
					try {
						let w = r?.condition?.(c, { getState: p, extra: m });
						if ((Tr(w) && (w = await w), w === !1))
							throw {
								name: "ConditionError",
								message: "Aborted due to condition callback returning false.",
							};
						if (g.signal.aborted) throw { name: "AbortError", message: u || "Aborted" };
						let E = new Promise((v, O) => {
							((h = () => {
								O({ name: "AbortError", message: u || "Aborted" });
							}),
								g.signal.addEventListener("abort", h, { once: !0 }));
						});
						(f(o(_, c, r?.getPendingMeta?.({ requestId: _, arg: c }, { getState: p, extra: m }))),
							(y = await Promise.race([
								E,
								Promise.resolve(
									n(c, {
										dispatch: f,
										getState: p,
										extra: m,
										requestId: _,
										signal: g.signal,
										abort: d,
										rejectWithValue: (v, O) => new nt(v, O),
										fulfillWithValue: (v, O) => new Gt(v, O),
									}),
								).then((v) => {
									if (v instanceof nt) throw v;
									return v instanceof Gt ? i(v.payload, _, c, v.meta) : i(v, _, c);
								}),
							])));
					} catch (w) {
						y = w instanceof nt ? s(null, _, c, w.payload, w.meta) : s(w, _, c);
					} finally {
						h && g.signal.removeEventListener("abort", h);
					}
					return (
						(r && !r.dispatchConditionRejection && s.match(y) && y.meta.condition) || f(y), y
					);
				})();
				return Object.assign(b, {
					abort: d,
					requestId: _,
					arg: c,
					unwrap() {
						return b.then(_n);
					},
				});
			};
		}
		return Object.assign(a, {
			pending: o,
			rejected: s,
			fulfilled: i,
			settled: ne(s, i),
			typePrefix: t,
		});
	}
	return ((e.withTypes = () => e), e);
};
/** @line 695 */
() => {
	function e(e, t, r) {
		let n = eJ(e + "/fulfilled", (e, t, r, n) => ({
				payload: e,
				meta: { ...(n || {}), arg: r, requestId: t, requestStatus: "fulfilled" },
			})),
			i = eJ(e + "/pending", (e, t, r) => ({
				payload: void 0,
				meta: { ...(r || {}), arg: t, requestId: e, requestStatus: "pending" },
			})),
			o = eJ(e + "/rejected", (e, t, n, i, o) => ({
				payload: i,
				error: ((r && r.serializeError) || t_)(e || "Rejected"),
				meta: {
					...(o || {}),
					arg: n,
					requestId: t,
					rejectedWithValue: void 0 !== i,
					requestStatus: "rejected",
					aborted: e?.name === "AbortError",
					condition: e?.name === "ConditionError",
				},
			}));
		return Object.assign(
			function (e, { signal: l } = {}) {
				return (a, u, c) => {
					let s,
						f,
						d = r?.idGenerator ? r.idGenerator(e) : td(),
						p = new AbortController();
					function y(e) {
						((f = e), p.abort());
					}
					l && (l.aborted ? y(tg) : l.addEventListener("abort", () => y(tg), { once: !0 }));
					let h = (async function () {
						let l;
						try {
							var h;
							let o = r?.condition?.(e, { getState: u, extra: c });
							if (
								((h = o),
								null !== h && "object" == typeof h && "function" == typeof h.then && (o = await o),
								!1 === o)
							)
								throw {
									name: "ConditionError",
									message: "Aborted due to condition callback returning false.",
								};
							if (p.signal.aborted) throw { name: "AbortError", message: f || "Aborted" };
							let _ = new Promise((e, t) => {
								((s = () => {
									t({ name: "AbortError", message: f || "Aborted" });
								}),
									p.signal.addEventListener("abort", s, { once: !0 }));
							});
							(a(i(d, e, r?.getPendingMeta?.({ requestId: d, arg: e }, { getState: u, extra: c }))),
								(l = await Promise.race([
									_,
									Promise.resolve(
										t(e, {
											dispatch: a,
											getState: u,
											extra: c,
											requestId: d,
											signal: p.signal,
											abort: y,
											rejectWithValue: (e, t) => new ty(e, t),
											fulfillWithValue: (e, t) => new th(e, t),
										}),
									).then((t) => {
										if (t instanceof ty) throw t;
										return t instanceof th ? n(t.payload, d, e, t.meta) : n(t, d, e);
									}),
								])));
						} catch (t) {
							l = t instanceof ty ? o(null, d, e, t.payload, t.meta) : o(t, d, e);
						} finally {
							s && p.signal.removeEventListener("abort", s);
						}
						return (
							(r && !r.dispatchConditionRejection && o.match(l) && l.meta.condition) || a(l), l
						);
					})();
					return Object.assign(h, { abort: y, requestId: d, arg: e, unwrap: () => h.then(tm) });
				};
			},
			{ pending: i, rejected: o, fulfilled: n, settled: ta(o, n), typePrefix: e },
		);
	}
	return ((e.withTypes = () => e), e);
};
/** @line 696 */
(function createAsyncThunk2(typePrefix, payloadCreator, options) {
	const fulfilled = createAction(typePrefix + "/fulfilled", (payload, requestId, arg, meta) => ({
		payload,
		meta: {
			...(meta || {}),
			arg,
			requestId,
			requestStatus: "fulfilled",
		},
	}));
	const pending = createAction(typePrefix + "/pending", (requestId, arg, meta) => ({
		payload: void 0,
		meta: {
			...(meta || {}),
			arg,
			requestId,
			requestStatus: "pending",
		},
	}));
	const rejected = createAction(
		typePrefix + "/rejected",
		(error, requestId, arg, payload, meta) => ({
			payload,
			error: ((options && options.serializeError) || miniSerializeError)(error || "Rejected"),
			meta: {
				...(meta || {}),
				arg,
				requestId,
				rejectedWithValue: payload !== void 0,
				requestStatus: "rejected",
				aborted: error?.name === "AbortError",
				condition: error?.name === "ConditionError",
			},
		}),
	);
	function actionCreator(arg, { signal } = {}) {
		return (dispatch, getState, extra) => {
			const requestId = options?.idGenerator ? options.idGenerator(arg) : nanoid();
			const abortController = new AbortController();
			let abortHandler;
			let abortReason;
			function abort(reason) {
				abortReason = reason;
				abortController.abort();
			}
			if (signal) {
				if (signal.aborted) abort(externalAbortMessage);
				else signal.addEventListener("abort", () => abort(externalAbortMessage), { once: true });
			}
			const promise = (async function () {
				let finalAction;
				try {
					let conditionResult = options?.condition?.(arg, {
						getState,
						extra,
					});
					if (isThenable(conditionResult)) conditionResult = await conditionResult;
					if (conditionResult === false)
						throw {
							name: "ConditionError",
							message: "Aborted due to condition callback returning false.",
						};
					if (abortController.signal.aborted)
						throw {
							name: "AbortError",
							message: abortReason || "Aborted",
						};
					const abortedPromise = new Promise((_, reject) => {
						abortHandler = () => {
							reject({
								name: "AbortError",
								message: abortReason || "Aborted",
							});
						};
						abortController.signal.addEventListener("abort", abortHandler, { once: true });
					});
					dispatch(
						pending(
							requestId,
							arg,
							options?.getPendingMeta?.(
								{
									requestId,
									arg,
								},
								{
									getState,
									extra,
								},
							),
						),
					);
					finalAction = await Promise.race([
						abortedPromise,
						Promise.resolve(
							payloadCreator(arg, {
								dispatch,
								getState,
								extra,
								requestId,
								signal: abortController.signal,
								abort,
								rejectWithValue: (value, meta) => {
									return new RejectWithValue(value, meta);
								},
								fulfillWithValue: (value, meta) => {
									return new FulfillWithMeta(value, meta);
								},
							}),
						).then((result) => {
							if (result instanceof RejectWithValue) throw result;
							if (result instanceof FulfillWithMeta)
								return fulfilled(result.payload, requestId, arg, result.meta);
							return fulfilled(result, requestId, arg);
						}),
					]);
				} catch (err) {
					finalAction =
						err instanceof RejectWithValue
							? rejected(null, requestId, arg, err.payload, err.meta)
							: rejected(err, requestId, arg);
				} finally {
					if (abortHandler) abortController.signal.removeEventListener("abort", abortHandler);
				}
				if (!(
					options &&
					!options.dispatchConditionRejection &&
					rejected.match(finalAction) &&
					finalAction.meta.condition
				))
					dispatch(finalAction);
				return finalAction;
			})();
			return Object.assign(promise, {
				abort,
				requestId,
				arg,
				unwrap() {
					return promise.then(unwrapResult);
				},
			});
		};
	}
	return Object.assign(actionCreator, {
		pending,
		rejected,
		fulfilled,
		settled: isAnyOf(rejected, fulfilled),
		typePrefix,
	});
});
/** @line 696 */
(function e(t, n, r) {
	let i = T(t + "/fulfilled", (c, l, f, p) => ({
			payload: c,
			meta: { ...(p || {}), arg: f, requestId: l, requestStatus: "fulfilled" },
		})),
		o = T(t + "/pending", (c, l, f) => ({
			payload: void 0,
			meta: { ...(f || {}), arg: l, requestId: c, requestStatus: "pending" },
		})),
		s = T(t + "/rejected", (c, l, f, p, m) => ({
			payload: p,
			error: ((r && r.serializeError) || mn)(c || "Rejected"),
			meta: {
				...(m || {}),
				arg: f,
				requestId: l,
				rejectedWithValue: p !== void 0,
				requestStatus: "rejected",
				aborted: c?.name === "AbortError",
				condition: c?.name === "ConditionError",
			},
		}));
	function a(c, { signal: l } = {}) {
		return (f, p, m) => {
			let _ = r?.idGenerator ? r.idGenerator(c) : be(),
				g = new AbortController(),
				h,
				u;
			function d(y) {
				((u = y), g.abort());
			}
			l && (l.aborted ? d(Yt) : l.addEventListener("abort", () => d(Yt), { once: !0 }));
			let b = (async function () {
				let y;
				try {
					let w = r?.condition?.(c, { getState: p, extra: m });
					if ((Tr(w) && (w = await w), w === !1))
						throw {
							name: "ConditionError",
							message: "Aborted due to condition callback returning false.",
						};
					if (g.signal.aborted) throw { name: "AbortError", message: u || "Aborted" };
					let E = new Promise((v, O) => {
						((h = () => {
							O({ name: "AbortError", message: u || "Aborted" });
						}),
							g.signal.addEventListener("abort", h, { once: !0 }));
					});
					(f(o(_, c, r?.getPendingMeta?.({ requestId: _, arg: c }, { getState: p, extra: m }))),
						(y = await Promise.race([
							E,
							Promise.resolve(
								n(c, {
									dispatch: f,
									getState: p,
									extra: m,
									requestId: _,
									signal: g.signal,
									abort: d,
									rejectWithValue: (v, O) => new nt(v, O),
									fulfillWithValue: (v, O) => new Gt(v, O),
								}),
							).then((v) => {
								if (v instanceof nt) throw v;
								return v instanceof Gt ? i(v.payload, _, c, v.meta) : i(v, _, c);
							}),
						])));
				} catch (w) {
					y = w instanceof nt ? s(null, _, c, w.payload, w.meta) : s(w, _, c);
				} finally {
					h && g.signal.removeEventListener("abort", h);
				}
				return ((r && !r.dispatchConditionRejection && s.match(y) && y.meta.condition) || f(y), y);
			})();
			return Object.assign(b, {
				abort: d,
				requestId: _,
				arg: c,
				unwrap() {
					return b.then(_n);
				},
			});
		};
	}
	return Object.assign(a, {
		pending: o,
		rejected: s,
		fulfilled: i,
		settled: ne(s, i),
		typePrefix: t,
	});
});
/** @line 696 */
(function e(e, t, r) {
	let n = eJ(e + "/fulfilled", (e, t, r, n) => ({
			payload: e,
			meta: { ...(n || {}), arg: r, requestId: t, requestStatus: "fulfilled" },
		})),
		i = eJ(e + "/pending", (e, t, r) => ({
			payload: void 0,
			meta: { ...(r || {}), arg: t, requestId: e, requestStatus: "pending" },
		})),
		o = eJ(e + "/rejected", (e, t, n, i, o) => ({
			payload: i,
			error: ((r && r.serializeError) || t_)(e || "Rejected"),
			meta: {
				...(o || {}),
				arg: n,
				requestId: t,
				rejectedWithValue: void 0 !== i,
				requestStatus: "rejected",
				aborted: e?.name === "AbortError",
				condition: e?.name === "ConditionError",
			},
		}));
	return Object.assign(
		function (e, { signal: l } = {}) {
			return (a, u, c) => {
				let s,
					f,
					d = r?.idGenerator ? r.idGenerator(e) : td(),
					p = new AbortController();
				function y(e) {
					((f = e), p.abort());
				}
				l && (l.aborted ? y(tg) : l.addEventListener("abort", () => y(tg), { once: !0 }));
				let h = (async function () {
					let l;
					try {
						var h;
						let o = r?.condition?.(e, { getState: u, extra: c });
						if (
							((h = o),
							null !== h && "object" == typeof h && "function" == typeof h.then && (o = await o),
							!1 === o)
						)
							throw {
								name: "ConditionError",
								message: "Aborted due to condition callback returning false.",
							};
						if (p.signal.aborted) throw { name: "AbortError", message: f || "Aborted" };
						let _ = new Promise((e, t) => {
							((s = () => {
								t({ name: "AbortError", message: f || "Aborted" });
							}),
								p.signal.addEventListener("abort", s, { once: !0 }));
						});
						(a(i(d, e, r?.getPendingMeta?.({ requestId: d, arg: e }, { getState: u, extra: c }))),
							(l = await Promise.race([
								_,
								Promise.resolve(
									t(e, {
										dispatch: a,
										getState: u,
										extra: c,
										requestId: d,
										signal: p.signal,
										abort: y,
										rejectWithValue: (e, t) => new ty(e, t),
										fulfillWithValue: (e, t) => new th(e, t),
									}),
								).then((t) => {
									if (t instanceof ty) throw t;
									return t instanceof th ? n(t.payload, d, e, t.meta) : n(t, d, e);
								}),
							])));
					} catch (t) {
						l = t instanceof ty ? o(null, d, e, t.payload, t.meta) : o(t, d, e);
					} finally {
						s && p.signal.removeEventListener("abort", s);
					}
					return (
						(r && !r.dispatchConditionRejection && o.match(l) && l.meta.condition) || a(l), l
					);
				})();
				return Object.assign(h, { abort: y, requestId: d, arg: e, unwrap: () => h.then(tm) });
			};
		},
		{ pending: i, rejected: o, fulfilled: n, settled: ta(o, n), typePrefix: e },
	);
});
/** @line 715 */
(error, requestId, arg, payload, meta) => ({
	payload,
	error: ((options && options.serializeError) || miniSerializeError)(error || "Rejected"),
	meta: {
		...(meta || {}),
		arg,
		requestId,
		rejectedWithValue: payload !== void 0,
		requestStatus: "rejected",
		aborted: error?.name === "AbortError",
		condition: error?.name === "ConditionError",
	},
});
/** @line 715 */
(e, t, n, i, o) => ({
	payload: i,
	error: ((r && r.serializeError) || t_)(e || "Rejected"),
	meta: {
		...(o || {}),
		arg: n,
		requestId: t,
		rejectedWithValue: void 0 !== i,
		requestStatus: "rejected",
		aborted: e?.name === "AbortError",
		condition: e?.name === "ConditionError",
	},
});
/** @line 728 */
(function actionCreator(arg, { signal } = {}) {
	return (dispatch, getState, extra) => {
		const requestId = options?.idGenerator ? options.idGenerator(arg) : nanoid();
		const abortController = new AbortController();
		let abortHandler;
		let abortReason;
		function abort(reason) {
			abortReason = reason;
			abortController.abort();
		}
		if (signal) {
			if (signal.aborted) abort(externalAbortMessage);
			else signal.addEventListener("abort", () => abort(externalAbortMessage), { once: true });
		}
		const promise = (async function () {
			let finalAction;
			try {
				let conditionResult = options?.condition?.(arg, {
					getState,
					extra,
				});
				if (isThenable(conditionResult)) conditionResult = await conditionResult;
				if (conditionResult === false)
					throw {
						name: "ConditionError",
						message: "Aborted due to condition callback returning false.",
					};
				if (abortController.signal.aborted)
					throw {
						name: "AbortError",
						message: abortReason || "Aborted",
					};
				const abortedPromise = new Promise((_, reject) => {
					abortHandler = () => {
						reject({
							name: "AbortError",
							message: abortReason || "Aborted",
						});
					};
					abortController.signal.addEventListener("abort", abortHandler, { once: true });
				});
				dispatch(
					pending(
						requestId,
						arg,
						options?.getPendingMeta?.(
							{
								requestId,
								arg,
							},
							{
								getState,
								extra,
							},
						),
					),
				);
				finalAction = await Promise.race([
					abortedPromise,
					Promise.resolve(
						payloadCreator(arg, {
							dispatch,
							getState,
							extra,
							requestId,
							signal: abortController.signal,
							abort,
							rejectWithValue: (value, meta) => {
								return new RejectWithValue(value, meta);
							},
							fulfillWithValue: (value, meta) => {
								return new FulfillWithMeta(value, meta);
							},
						}),
					).then((result) => {
						if (result instanceof RejectWithValue) throw result;
						if (result instanceof FulfillWithMeta)
							return fulfilled(result.payload, requestId, arg, result.meta);
						return fulfilled(result, requestId, arg);
					}),
				]);
			} catch (err) {
				finalAction =
					err instanceof RejectWithValue
						? rejected(null, requestId, arg, err.payload, err.meta)
						: rejected(err, requestId, arg);
			} finally {
				if (abortHandler) abortController.signal.removeEventListener("abort", abortHandler);
			}
			if (!(
				options &&
				!options.dispatchConditionRejection &&
				rejected.match(finalAction) &&
				finalAction.meta.condition
			))
				dispatch(finalAction);
			return finalAction;
		})();
		return Object.assign(promise, {
			abort,
			requestId,
			arg,
			unwrap() {
				return promise.then(unwrapResult);
			},
		});
	};
});
/** @line 728 */
(function a(c, { signal: l } = {}) {
	return (f, p, m) => {
		let _ = r?.idGenerator ? r.idGenerator(c) : be(),
			g = new AbortController(),
			h,
			u;
		function d(y) {
			((u = y), g.abort());
		}
		l && (l.aborted ? d(Yt) : l.addEventListener("abort", () => d(Yt), { once: !0 }));
		let b = (async function () {
			let y;
			try {
				let w = r?.condition?.(c, { getState: p, extra: m });
				if ((Tr(w) && (w = await w), w === !1))
					throw {
						name: "ConditionError",
						message: "Aborted due to condition callback returning false.",
					};
				if (g.signal.aborted) throw { name: "AbortError", message: u || "Aborted" };
				let E = new Promise((v, O) => {
					((h = () => {
						O({ name: "AbortError", message: u || "Aborted" });
					}),
						g.signal.addEventListener("abort", h, { once: !0 }));
				});
				(f(o(_, c, r?.getPendingMeta?.({ requestId: _, arg: c }, { getState: p, extra: m }))),
					(y = await Promise.race([
						E,
						Promise.resolve(
							n(c, {
								dispatch: f,
								getState: p,
								extra: m,
								requestId: _,
								signal: g.signal,
								abort: d,
								rejectWithValue: (v, O) => new nt(v, O),
								fulfillWithValue: (v, O) => new Gt(v, O),
							}),
						).then((v) => {
							if (v instanceof nt) throw v;
							return v instanceof Gt ? i(v.payload, _, c, v.meta) : i(v, _, c);
						}),
					])));
			} catch (w) {
				y = w instanceof nt ? s(null, _, c, w.payload, w.meta) : s(w, _, c);
			} finally {
				h && g.signal.removeEventListener("abort", h);
			}
			return ((r && !r.dispatchConditionRejection && s.match(y) && y.meta.condition) || f(y), y);
		})();
		return Object.assign(b, {
			abort: d,
			requestId: _,
			arg: c,
			unwrap() {
				return b.then(_n);
			},
		});
	};
});
/** @line 728 */
(function (e, { signal: l } = {}) {
	return (a, u, c) => {
		let s,
			f,
			d = r?.idGenerator ? r.idGenerator(e) : td(),
			p = new AbortController();
		function y(e) {
			((f = e), p.abort());
		}
		l && (l.aborted ? y(tg) : l.addEventListener("abort", () => y(tg), { once: !0 }));
		let h = (async function () {
			let l;
			try {
				var h;
				let o = r?.condition?.(e, { getState: u, extra: c });
				if (
					((h = o),
					null !== h && "object" == typeof h && "function" == typeof h.then && (o = await o),
					!1 === o)
				)
					throw {
						name: "ConditionError",
						message: "Aborted due to condition callback returning false.",
					};
				if (p.signal.aborted) throw { name: "AbortError", message: f || "Aborted" };
				let _ = new Promise((e, t) => {
					((s = () => {
						t({ name: "AbortError", message: f || "Aborted" });
					}),
						p.signal.addEventListener("abort", s, { once: !0 }));
				});
				(a(i(d, e, r?.getPendingMeta?.({ requestId: d, arg: e }, { getState: u, extra: c }))),
					(l = await Promise.race([
						_,
						Promise.resolve(
							t(e, {
								dispatch: a,
								getState: u,
								extra: c,
								requestId: d,
								signal: p.signal,
								abort: y,
								rejectWithValue: (e, t) => new ty(e, t),
								fulfillWithValue: (e, t) => new th(e, t),
							}),
						).then((t) => {
							if (t instanceof ty) throw t;
							return t instanceof th ? n(t.payload, d, e, t.meta) : n(t, d, e);
						}),
					])));
			} catch (t) {
				l = t instanceof ty ? o(null, d, e, t.payload, t.meta) : o(t, d, e);
			} finally {
				s && p.signal.removeEventListener("abort", s);
			}
			return ((r && !r.dispatchConditionRejection && o.match(l) && l.meta.condition) || a(l), l);
		})();
		return Object.assign(h, { abort: y, requestId: d, arg: e, unwrap: () => h.then(tm) });
	};
});
/** @line 729 */
(dispatch, getState, extra) => {
	const requestId = options?.idGenerator ? options.idGenerator(arg) : nanoid();
	const abortController = new AbortController();
	let abortHandler;
	let abortReason;
	function abort(reason) {
		abortReason = reason;
		abortController.abort();
	}
	if (signal) {
		if (signal.aborted) abort(externalAbortMessage);
		else signal.addEventListener("abort", () => abort(externalAbortMessage), { once: true });
	}
	const promise = (async function () {
		let finalAction;
		try {
			let conditionResult = options?.condition?.(arg, {
				getState,
				extra,
			});
			if (isThenable(conditionResult)) conditionResult = await conditionResult;
			if (conditionResult === false)
				throw {
					name: "ConditionError",
					message: "Aborted due to condition callback returning false.",
				};
			if (abortController.signal.aborted)
				throw {
					name: "AbortError",
					message: abortReason || "Aborted",
				};
			const abortedPromise = new Promise((_, reject) => {
				abortHandler = () => {
					reject({
						name: "AbortError",
						message: abortReason || "Aborted",
					});
				};
				abortController.signal.addEventListener("abort", abortHandler, { once: true });
			});
			dispatch(
				pending(
					requestId,
					arg,
					options?.getPendingMeta?.(
						{
							requestId,
							arg,
						},
						{
							getState,
							extra,
						},
					),
				),
			);
			finalAction = await Promise.race([
				abortedPromise,
				Promise.resolve(
					payloadCreator(arg, {
						dispatch,
						getState,
						extra,
						requestId,
						signal: abortController.signal,
						abort,
						rejectWithValue: (value, meta) => {
							return new RejectWithValue(value, meta);
						},
						fulfillWithValue: (value, meta) => {
							return new FulfillWithMeta(value, meta);
						},
					}),
				).then((result) => {
					if (result instanceof RejectWithValue) throw result;
					if (result instanceof FulfillWithMeta)
						return fulfilled(result.payload, requestId, arg, result.meta);
					return fulfilled(result, requestId, arg);
				}),
			]);
		} catch (err) {
			finalAction =
				err instanceof RejectWithValue
					? rejected(null, requestId, arg, err.payload, err.meta)
					: rejected(err, requestId, arg);
		} finally {
			if (abortHandler) abortController.signal.removeEventListener("abort", abortHandler);
		}
		if (!(
			options &&
			!options.dispatchConditionRejection &&
			rejected.match(finalAction) &&
			finalAction.meta.condition
		))
			dispatch(finalAction);
		return finalAction;
	})();
	return Object.assign(promise, {
		abort,
		requestId,
		arg,
		unwrap() {
			return promise.then(unwrapResult);
		},
	});
};
/** @line 729 */
(f, p, m) => {
	let _ = r?.idGenerator ? r.idGenerator(c) : be(),
		g = new AbortController(),
		h,
		u;
	function d(y) {
		((u = y), g.abort());
	}
	l && (l.aborted ? d(Yt) : l.addEventListener("abort", () => d(Yt), { once: !0 }));
	let b = (async function () {
		let y;
		try {
			let w = r?.condition?.(c, { getState: p, extra: m });
			if ((Tr(w) && (w = await w), w === !1))
				throw {
					name: "ConditionError",
					message: "Aborted due to condition callback returning false.",
				};
			if (g.signal.aborted) throw { name: "AbortError", message: u || "Aborted" };
			let E = new Promise((v, O) => {
				((h = () => {
					O({ name: "AbortError", message: u || "Aborted" });
				}),
					g.signal.addEventListener("abort", h, { once: !0 }));
			});
			(f(o(_, c, r?.getPendingMeta?.({ requestId: _, arg: c }, { getState: p, extra: m }))),
				(y = await Promise.race([
					E,
					Promise.resolve(
						n(c, {
							dispatch: f,
							getState: p,
							extra: m,
							requestId: _,
							signal: g.signal,
							abort: d,
							rejectWithValue: (v, O) => new nt(v, O),
							fulfillWithValue: (v, O) => new Gt(v, O),
						}),
					).then((v) => {
						if (v instanceof nt) throw v;
						return v instanceof Gt ? i(v.payload, _, c, v.meta) : i(v, _, c);
					}),
				])));
		} catch (w) {
			y = w instanceof nt ? s(null, _, c, w.payload, w.meta) : s(w, _, c);
		} finally {
			h && g.signal.removeEventListener("abort", h);
		}
		return ((r && !r.dispatchConditionRejection && s.match(y) && y.meta.condition) || f(y), y);
	})();
	return Object.assign(b, {
		abort: d,
		requestId: _,
		arg: c,
		unwrap() {
			return b.then(_n);
		},
	});
};
/** @line 729 */
(a, u, c) => {
	let s,
		f,
		d = r?.idGenerator ? r.idGenerator(e) : td(),
		p = new AbortController();
	function y(e) {
		((f = e), p.abort());
	}
	l && (l.aborted ? y(tg) : l.addEventListener("abort", () => y(tg), { once: !0 }));
	let h = (async function () {
		let l;
		try {
			var h;
			let o = r?.condition?.(e, { getState: u, extra: c });
			if (
				((h = o),
				null !== h && "object" == typeof h && "function" == typeof h.then && (o = await o),
				!1 === o)
			)
				throw {
					name: "ConditionError",
					message: "Aborted due to condition callback returning false.",
				};
			if (p.signal.aborted) throw { name: "AbortError", message: f || "Aborted" };
			let _ = new Promise((e, t) => {
				((s = () => {
					t({ name: "AbortError", message: f || "Aborted" });
				}),
					p.signal.addEventListener("abort", s, { once: !0 }));
			});
			(a(i(d, e, r?.getPendingMeta?.({ requestId: d, arg: e }, { getState: u, extra: c }))),
				(l = await Promise.race([
					_,
					Promise.resolve(
						t(e, {
							dispatch: a,
							getState: u,
							extra: c,
							requestId: d,
							signal: p.signal,
							abort: y,
							rejectWithValue: (e, t) => new ty(e, t),
							fulfillWithValue: (e, t) => new th(e, t),
						}),
					).then((t) => {
						if (t instanceof ty) throw t;
						return t instanceof th ? n(t.payload, d, e, t.meta) : n(t, d, e);
					}),
				])));
		} catch (t) {
			l = t instanceof ty ? o(null, d, e, t.payload, t.meta) : o(t, d, e);
		} finally {
			s && p.signal.removeEventListener("abort", s);
		}
		return ((r && !r.dispatchConditionRejection && o.match(l) && l.meta.condition) || a(l), l);
	})();
	return Object.assign(h, { abort: y, requestId: d, arg: e, unwrap: () => h.then(tm) });
};
/** @line 742 */
(async function () {
	let finalAction;
	try {
		let conditionResult = options?.condition?.(arg, {
			getState,
			extra,
		});
		if (isThenable(conditionResult)) conditionResult = await conditionResult;
		if (conditionResult === false)
			throw {
				name: "ConditionError",
				message: "Aborted due to condition callback returning false.",
			};
		if (abortController.signal.aborted)
			throw {
				name: "AbortError",
				message: abortReason || "Aborted",
			};
		const abortedPromise = new Promise((_, reject) => {
			abortHandler = () => {
				reject({
					name: "AbortError",
					message: abortReason || "Aborted",
				});
			};
			abortController.signal.addEventListener("abort", abortHandler, { once: true });
		});
		dispatch(
			pending(
				requestId,
				arg,
				options?.getPendingMeta?.(
					{
						requestId,
						arg,
					},
					{
						getState,
						extra,
					},
				),
			),
		);
		finalAction = await Promise.race([
			abortedPromise,
			Promise.resolve(
				payloadCreator(arg, {
					dispatch,
					getState,
					extra,
					requestId,
					signal: abortController.signal,
					abort,
					rejectWithValue: (value, meta) => {
						return new RejectWithValue(value, meta);
					},
					fulfillWithValue: (value, meta) => {
						return new FulfillWithMeta(value, meta);
					},
				}),
			).then((result) => {
				if (result instanceof RejectWithValue) throw result;
				if (result instanceof FulfillWithMeta)
					return fulfilled(result.payload, requestId, arg, result.meta);
				return fulfilled(result, requestId, arg);
			}),
		]);
	} catch (err) {
		finalAction =
			err instanceof RejectWithValue
				? rejected(null, requestId, arg, err.payload, err.meta)
				: rejected(err, requestId, arg);
	} finally {
		if (abortHandler) abortController.signal.removeEventListener("abort", abortHandler);
	}
	if (!(
		options &&
		!options.dispatchConditionRejection &&
		rejected.match(finalAction) &&
		finalAction.meta.condition
	))
		dispatch(finalAction);
	return finalAction;
});
/** @line 742 */
(async function () {
	let y;
	try {
		let w = r?.condition?.(c, { getState: p, extra: m });
		if ((Tr(w) && (w = await w), w === !1))
			throw {
				name: "ConditionError",
				message: "Aborted due to condition callback returning false.",
			};
		if (g.signal.aborted) throw { name: "AbortError", message: u || "Aborted" };
		let E = new Promise((v, O) => {
			((h = () => {
				O({ name: "AbortError", message: u || "Aborted" });
			}),
				g.signal.addEventListener("abort", h, { once: !0 }));
		});
		(f(o(_, c, r?.getPendingMeta?.({ requestId: _, arg: c }, { getState: p, extra: m }))),
			(y = await Promise.race([
				E,
				Promise.resolve(
					n(c, {
						dispatch: f,
						getState: p,
						extra: m,
						requestId: _,
						signal: g.signal,
						abort: d,
						rejectWithValue: (v, O) => new nt(v, O),
						fulfillWithValue: (v, O) => new Gt(v, O),
					}),
				).then((v) => {
					if (v instanceof nt) throw v;
					return v instanceof Gt ? i(v.payload, _, c, v.meta) : i(v, _, c);
				}),
			])));
	} catch (w) {
		y = w instanceof nt ? s(null, _, c, w.payload, w.meta) : s(w, _, c);
	} finally {
		h && g.signal.removeEventListener("abort", h);
	}
	return ((r && !r.dispatchConditionRejection && s.match(y) && y.meta.condition) || f(y), y);
});
/** @line 758 */
(_, reject) => {
	abortHandler = () => {
		reject({
			name: "AbortError",
			message: abortReason || "Aborted",
		});
	};
	abortController.signal.addEventListener("abort", abortHandler, { once: true });
};
/** @line 758 */
(v, O) => {
	((h = () => {
		O({ name: "AbortError", message: u || "Aborted" });
	}),
		g.signal.addEventListener("abort", h, { once: !0 }));
};
/** @line 787 */
(result) => {
	if (result instanceof RejectWithValue) throw result;
	if (result instanceof FulfillWithMeta)
		return fulfilled(result.payload, requestId, arg, result.meta);
	return fulfilled(result, requestId, arg);
};
/** @line 787 */
(v) => {
	if (v instanceof nt) throw v;
	return v instanceof Gt ? i(v.payload, _, c, v.meta) : i(v, _, c);
};
/** @line 842 */
(function buildCreateSlice({ creators } = {}) {
	const cAT = creators?.asyncThunk?.[asyncThunkSymbol];
	return function createSlice2(options) {
		const { name, reducerPath = name } = options;
		if (!name)
			throw new Error(
				true ? formatProdErrorMessage2(11) : "`name` is a required option for createSlice",
			);
		if (typeof process !== "undefined" && false) {
			if (options.initialState === void 0)
				console.error(
					"You must provide an `initialState` value that is not `undefined`. You may have misspelled `initialState`",
				);
		}
		const reducers =
			(typeof options.reducers === "function"
				? options.reducers(buildReducerCreators())
				: options.reducers) || {};
		const reducerNames = Object.keys(reducers);
		const context = {
			sliceCaseReducersByName: {},
			sliceCaseReducersByType: {},
			actionCreators: {},
			sliceMatchers: [],
		};
		const contextMethods = {
			addCase(typeOrActionCreator, reducer2) {
				const type =
					typeof typeOrActionCreator === "string" ? typeOrActionCreator : typeOrActionCreator.type;
				if (!type)
					throw new Error(
						true
							? formatProdErrorMessage2(12)
							: "`context.addCase` cannot be called with an empty action type",
					);
				if (type in context.sliceCaseReducersByType)
					throw new Error(
						true
							? formatProdErrorMessage2(13)
							: "`context.addCase` cannot be called with two reducers for the same action type: " +
									type,
					);
				context.sliceCaseReducersByType[type] = reducer2;
				return contextMethods;
			},
			addMatcher(matcher, reducer2) {
				context.sliceMatchers.push({
					matcher,
					reducer: reducer2,
				});
				return contextMethods;
			},
			exposeAction(name2, actionCreator) {
				context.actionCreators[name2] = actionCreator;
				return contextMethods;
			},
			exposeCaseReducer(name2, reducer2) {
				context.sliceCaseReducersByName[name2] = reducer2;
				return contextMethods;
			},
		};
		reducerNames.forEach((reducerName) => {
			const reducerDefinition = reducers[reducerName];
			const reducerDetails = {
				reducerName,
				type: getType(name, reducerName),
				createNotation: typeof options.reducers === "function",
			};
			if (isAsyncThunkSliceReducerDefinition(reducerDefinition))
				handleThunkCaseReducerDefinition(reducerDetails, reducerDefinition, contextMethods, cAT);
			else handleNormalReducerDefinition(reducerDetails, reducerDefinition, contextMethods);
		});
		function buildReducer() {
			if (false) {
				if (typeof options.extraReducers === "object")
					throw new Error(
						true
							? formatProdErrorMessage2(14)
							: "The object notation for `createSlice.extraReducers` has been removed. Please use the 'builder callback' notation instead: https://redux-toolkit.js.org/api/createSlice",
					);
			}
			const [extraReducers = {}, actionMatchers = [], defaultCaseReducer = void 0] =
				typeof options.extraReducers === "function"
					? executeReducerBuilderCallback(options.extraReducers)
					: [options.extraReducers];
			const finalCaseReducers = {
				...extraReducers,
				...context.sliceCaseReducersByType,
			};
			return createReducer(options.initialState, (builder) => {
				for (let key in finalCaseReducers) builder.addCase(key, finalCaseReducers[key]);
				for (let sM of context.sliceMatchers) builder.addMatcher(sM.matcher, sM.reducer);
				for (let m of actionMatchers) builder.addMatcher(m.matcher, m.reducer);
				if (defaultCaseReducer) builder.addDefaultCase(defaultCaseReducer);
			});
		}
		const selectSelf = (state) => state;
		const injectedSelectorCache = /* @__PURE__ */ new Map();
		const injectedStateCache = /* @__PURE__ */ new WeakMap();
		let _reducer;
		function reducer(state, action) {
			if (!_reducer) _reducer = buildReducer();
			return _reducer(state, action);
		}
		function getInitialState() {
			if (!_reducer) _reducer = buildReducer();
			return _reducer.getInitialState();
		}
		function makeSelectorProps(reducerPath2, injected = false) {
			function selectSlice(state) {
				let sliceState = state[reducerPath2];
				if (typeof sliceState === "undefined") {
					if (injected)
						sliceState = getOrInsertComputed(injectedStateCache, selectSlice, getInitialState);
					else if (false)
						throw new Error(
							true
								? formatProdErrorMessage2(15)
								: "selectSlice returned undefined for an uninjected slice reducer",
						);
				}
				return sliceState;
			}
			function getSelectors(selectState = selectSelf) {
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
			}
			return {
				reducerPath: reducerPath2,
				getSelectors,
				get selectors() {
					return getSelectors(selectSlice);
				},
				selectSlice,
			};
		}
		const slice = {
			name,
			reducer,
			actions: context.actionCreators,
			caseReducers: context.sliceCaseReducersByName,
			getInitialState,
			...makeSelectorProps(reducerPath),
			injectInto(injectable, { reducerPath: pathOpt, ...config } = {}) {
				const newReducerPath = pathOpt ?? reducerPath;
				injectable.inject(
					{
						reducerPath: newReducerPath,
						reducer,
					},
					config,
				);
				return {
					...slice,
					...makeSelectorProps(newReducerPath, true),
				};
			},
		};
		return slice;
	};
});
/** @line 842 */
(function bn({ creators: e } = {}) {
	let t = e?.asyncThunk?.[wn];
	return function (r) {
		let { name: i, reducerPath: o = i } = r;
		if (!i) throw new Error(D(11));
		typeof process < "u";
		let s = (typeof r.reducers == "function" ? r.reducers(Fr()) : r.reducers) || {},
			a = Object.keys(s),
			c = {
				sliceCaseReducersByName: {},
				sliceCaseReducersByType: {},
				actionCreators: {},
				sliceMatchers: [],
			},
			l = {
				addCase(y, w) {
					let E = typeof y == "string" ? y : y.type;
					if (!E) throw new Error(D(12));
					if (E in c.sliceCaseReducersByType) throw new Error(D(13));
					return ((c.sliceCaseReducersByType[E] = w), l);
				},
				addMatcher(y, w) {
					return (c.sliceMatchers.push({ matcher: y, reducer: w }), l);
				},
				exposeAction(y, w) {
					return ((c.actionCreators[y] = w), l);
				},
				exposeCaseReducer(y, w) {
					return ((c.sliceCaseReducersByName[y] = w), l);
				},
			};
		a.forEach((y) => {
			let w = s[y],
				E = { reducerName: y, type: Vr(i, y), createNotation: typeof r.reducers == "function" };
			Ur(w) ? Br(E, w, l, t) : Lr(E, w, l);
		});
		function f() {
			let [y = {}, w = [], E = void 0] =
					typeof r.extraReducers == "function" ? un(r.extraReducers) : [r.extraReducers],
				v = { ...y, ...c.sliceCaseReducersByType };
			return ln(r.initialState, (O) => {
				for (let S in v) O.addCase(S, v[S]);
				for (let S of c.sliceMatchers) O.addMatcher(S.matcher, S.reducer);
				for (let S of w) O.addMatcher(S.matcher, S.reducer);
				E && O.addDefaultCase(E);
			});
		}
		let p = (y) => y,
			m = new Map(),
			_ = new WeakMap(),
			g;
		function h(y, w) {
			return (g || (g = f()), g(y, w));
		}
		function u() {
			return (g || (g = f()), g.getInitialState());
		}
		function d(y, w = !1) {
			function E(O) {
				let S = O[y];
				return (typeof S > "u" && w && (S = B(_, E, u)), S);
			}
			function v(O = p) {
				return B(
					B(m, w, () => new WeakMap()),
					O,
					() => {
						let S = {};
						for (let [V, F] of Object.entries(r.selectors ?? {}))
							S[V] = jr(F, O, () => B(_, O, u), w);
						return S;
					},
				);
			}
			return {
				reducerPath: y,
				getSelectors: v,
				get selectors() {
					return v(E);
				},
				selectSlice: E,
			};
		}
		let b = {
			name: i,
			reducer: h,
			actions: c.actionCreators,
			caseReducers: c.sliceCaseReducersByName,
			getInitialState: u,
			...d(o),
			injectInto(y, { reducerPath: w, ...E } = {}) {
				let v = w ?? o;
				return (y.inject({ reducerPath: v, reducer: h }, E), { ...b, ...d(v, !0) });
			},
		};
		return b;
	};
});
/** @line 842 */
(function tO({ creators: e } = {}) {
	let t = e?.asyncThunk?.[tw];
	return function (e) {
		let r,
			{ name: n, reducerPath: i = n } = e;
		if (!n) throw Error(rl(11));
		let o =
				("function" == typeof e.reducers
					? e.reducers(
							(function () {
								function e(e, t) {
									return { _reducerDefinitionType: "asyncThunk", payloadCreator: e, ...t };
								}
								return (
									(e.withTypes = () => e),
									{
										reducer: (e) =>
											Object.assign({ [e.name]: (...t) => e(...t) }[e.name], {
												_reducerDefinitionType: "reducer",
											}),
										preparedReducer: (e, t) => ({
											_reducerDefinitionType: "reducerWithPrepare",
											prepare: e,
											reducer: t,
										}),
										asyncThunk: e,
									}
								);
							})(),
						)
					: e.reducers) || {},
			l = Object.keys(o),
			a = {},
			u = {},
			c = {},
			s = [],
			f = {
				addCase(e, t) {
					let r = "string" == typeof e ? e : e.type;
					if (!r) throw Error(rl(12));
					if (r in u) throw Error(rl(13));
					return ((u[r] = t), f);
				},
				addMatcher: (e, t) => (s.push({ matcher: e, reducer: t }), f),
				exposeAction: (e, t) => ((c[e] = t), f),
				exposeCaseReducer: (e, t) => ((a[e] = t), f),
			};
		function d() {
			let [t = {}, r = [], n] =
					"function" == typeof e.extraReducers ? ti(e.extraReducers) : [e.extraReducers],
				i = { ...t, ...u };
			return to(e.initialState, (e) => {
				for (let t in i) e.addCase(t, i[t]);
				for (let t of s) e.addMatcher(t.matcher, t.reducer);
				for (let t of r) e.addMatcher(t.matcher, t.reducer);
				n && e.addDefaultCase(n);
			});
		}
		l.forEach((r) => {
			let i = o[r],
				l = { reducerName: r, type: `${n}/${r}`, createNotation: "function" == typeof e.reducers };
			"asyncThunk" === i._reducerDefinitionType
				? (function ({ type: e, reducerName: t }, r, n, i) {
						if (!i) throw Error(rl(18));
						let {
								payloadCreator: o,
								fulfilled: l,
								pending: a,
								rejected: u,
								settled: c,
								options: s,
							} = r,
							f = i(e, o, s);
						(n.exposeAction(t, f),
							l && n.addCase(f.fulfilled, l),
							a && n.addCase(f.pending, a),
							u && n.addCase(f.rejected, u),
							c && n.addMatcher(f.settled, c),
							n.exposeCaseReducer(t, {
								fulfilled: l || tj,
								pending: a || tj,
								rejected: u || tj,
								settled: c || tj,
							}));
					})(l, i, f, t)
				: (function ({ type: e, reducerName: t, createNotation: r }, n, i) {
						let o, l;
						if ("reducer" in n) {
							if (r && "reducerWithPrepare" !== n._reducerDefinitionType) throw Error(rl(17));
							((o = n.reducer), (l = n.prepare));
						} else o = n;
						i.addCase(e, o)
							.exposeCaseReducer(t, o)
							.exposeAction(t, l ? eJ(e, l) : eJ(e));
					})(l, i, f);
		});
		let p = (e) => e,
			y = new Map(),
			h = new WeakMap();
		function _(e, t) {
			return (r || (r = d()), r(e, t));
		}
		function g() {
			return (r || (r = d()), r.getInitialState());
		}
		function b(t, r = !1) {
			function n(e) {
				let i = e[t];
				if (void 0 === i) {
					if (r) i = e3(h, n, g);
					else if (0) throw Error(rl(15));
				}
				return i;
			}
			function i(t = p) {
				return e3(
					e3(y, r, () => new WeakMap()),
					t,
					() => {
						let n = {};
						for (let [i, o] of Object.entries(e.selectors ?? {}))
							n[i] = (function (e, t, r, n) {
								function i(o, ...l) {
									let a = t(o);
									if (void 0 === a) {
										if (n) a = r();
										else if (0) throw Error(rl(16));
									}
									return e(a, ...l);
								}
								return ((i.unwrapped = e), i);
							})(o, t, () => e3(h, t, g), r);
						return n;
					},
				);
			}
			return {
				reducerPath: t,
				getSelectors: i,
				get selectors() {
					return i(n);
				},
				selectSlice: n,
			};
		}
		let m = {
			name: n,
			reducer: _,
			actions: c,
			caseReducers: a,
			getInitialState: g,
			...b(i),
			injectInto(e, { reducerPath: t, ...r } = {}) {
				let n = t ?? i;
				return (e.inject({ reducerPath: n, reducer: _ }, r), { ...m, ...b(n, !0) });
			},
		};
		return m;
	};
});
/** @line 844 */
(function createSlice2(options) {
	const { name, reducerPath = name } = options;
	if (!name)
		throw new Error(
			true ? formatProdErrorMessage2(11) : "`name` is a required option for createSlice",
		);
	if (typeof process !== "undefined" && false) {
		if (options.initialState === void 0)
			console.error(
				"You must provide an `initialState` value that is not `undefined`. You may have misspelled `initialState`",
			);
	}
	const reducers =
		(typeof options.reducers === "function"
			? options.reducers(buildReducerCreators())
			: options.reducers) || {};
	const reducerNames = Object.keys(reducers);
	const context = {
		sliceCaseReducersByName: {},
		sliceCaseReducersByType: {},
		actionCreators: {},
		sliceMatchers: [],
	};
	const contextMethods = {
		addCase(typeOrActionCreator, reducer2) {
			const type =
				typeof typeOrActionCreator === "string" ? typeOrActionCreator : typeOrActionCreator.type;
			if (!type)
				throw new Error(
					true
						? formatProdErrorMessage2(12)
						: "`context.addCase` cannot be called with an empty action type",
				);
			if (type in context.sliceCaseReducersByType)
				throw new Error(
					true
						? formatProdErrorMessage2(13)
						: "`context.addCase` cannot be called with two reducers for the same action type: " +
								type,
				);
			context.sliceCaseReducersByType[type] = reducer2;
			return contextMethods;
		},
		addMatcher(matcher, reducer2) {
			context.sliceMatchers.push({
				matcher,
				reducer: reducer2,
			});
			return contextMethods;
		},
		exposeAction(name2, actionCreator) {
			context.actionCreators[name2] = actionCreator;
			return contextMethods;
		},
		exposeCaseReducer(name2, reducer2) {
			context.sliceCaseReducersByName[name2] = reducer2;
			return contextMethods;
		},
	};
	reducerNames.forEach((reducerName) => {
		const reducerDefinition = reducers[reducerName];
		const reducerDetails = {
			reducerName,
			type: getType(name, reducerName),
			createNotation: typeof options.reducers === "function",
		};
		if (isAsyncThunkSliceReducerDefinition(reducerDefinition))
			handleThunkCaseReducerDefinition(reducerDetails, reducerDefinition, contextMethods, cAT);
		else handleNormalReducerDefinition(reducerDetails, reducerDefinition, contextMethods);
	});
	function buildReducer() {
		if (false) {
			if (typeof options.extraReducers === "object")
				throw new Error(
					true
						? formatProdErrorMessage2(14)
						: "The object notation for `createSlice.extraReducers` has been removed. Please use the 'builder callback' notation instead: https://redux-toolkit.js.org/api/createSlice",
				);
		}
		const [extraReducers = {}, actionMatchers = [], defaultCaseReducer = void 0] =
			typeof options.extraReducers === "function"
				? executeReducerBuilderCallback(options.extraReducers)
				: [options.extraReducers];
		const finalCaseReducers = {
			...extraReducers,
			...context.sliceCaseReducersByType,
		};
		return createReducer(options.initialState, (builder) => {
			for (let key in finalCaseReducers) builder.addCase(key, finalCaseReducers[key]);
			for (let sM of context.sliceMatchers) builder.addMatcher(sM.matcher, sM.reducer);
			for (let m of actionMatchers) builder.addMatcher(m.matcher, m.reducer);
			if (defaultCaseReducer) builder.addDefaultCase(defaultCaseReducer);
		});
	}
	const selectSelf = (state) => state;
	const injectedSelectorCache = /* @__PURE__ */ new Map();
	const injectedStateCache = /* @__PURE__ */ new WeakMap();
	let _reducer;
	function reducer(state, action) {
		if (!_reducer) _reducer = buildReducer();
		return _reducer(state, action);
	}
	function getInitialState() {
		if (!_reducer) _reducer = buildReducer();
		return _reducer.getInitialState();
	}
	function makeSelectorProps(reducerPath2, injected = false) {
		function selectSlice(state) {
			let sliceState = state[reducerPath2];
			if (typeof sliceState === "undefined") {
				if (injected)
					sliceState = getOrInsertComputed(injectedStateCache, selectSlice, getInitialState);
				else if (false)
					throw new Error(
						true
							? formatProdErrorMessage2(15)
							: "selectSlice returned undefined for an uninjected slice reducer",
					);
			}
			return sliceState;
		}
		function getSelectors(selectState = selectSelf) {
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
		}
		return {
			reducerPath: reducerPath2,
			getSelectors,
			get selectors() {
				return getSelectors(selectSlice);
			},
			selectSlice,
		};
	}
	const slice = {
		name,
		reducer,
		actions: context.actionCreators,
		caseReducers: context.sliceCaseReducersByName,
		getInitialState,
		...makeSelectorProps(reducerPath),
		injectInto(injectable, { reducerPath: pathOpt, ...config } = {}) {
			const newReducerPath = pathOpt ?? reducerPath;
			injectable.inject(
				{
					reducerPath: newReducerPath,
					reducer,
				},
				config,
			);
			return {
				...slice,
				...makeSelectorProps(newReducerPath, true),
			};
		},
	};
	return slice;
});
/** @line 844 */
(function (r) {
	let { name: i, reducerPath: o = i } = r;
	if (!i) throw new Error(D(11));
	typeof process < "u";
	let s = (typeof r.reducers == "function" ? r.reducers(Fr()) : r.reducers) || {},
		a = Object.keys(s),
		c = {
			sliceCaseReducersByName: {},
			sliceCaseReducersByType: {},
			actionCreators: {},
			sliceMatchers: [],
		},
		l = {
			addCase(y, w) {
				let E = typeof y == "string" ? y : y.type;
				if (!E) throw new Error(D(12));
				if (E in c.sliceCaseReducersByType) throw new Error(D(13));
				return ((c.sliceCaseReducersByType[E] = w), l);
			},
			addMatcher(y, w) {
				return (c.sliceMatchers.push({ matcher: y, reducer: w }), l);
			},
			exposeAction(y, w) {
				return ((c.actionCreators[y] = w), l);
			},
			exposeCaseReducer(y, w) {
				return ((c.sliceCaseReducersByName[y] = w), l);
			},
		};
	a.forEach((y) => {
		let w = s[y],
			E = { reducerName: y, type: Vr(i, y), createNotation: typeof r.reducers == "function" };
		Ur(w) ? Br(E, w, l, t) : Lr(E, w, l);
	});
	function f() {
		let [y = {}, w = [], E = void 0] =
				typeof r.extraReducers == "function" ? un(r.extraReducers) : [r.extraReducers],
			v = { ...y, ...c.sliceCaseReducersByType };
		return ln(r.initialState, (O) => {
			for (let S in v) O.addCase(S, v[S]);
			for (let S of c.sliceMatchers) O.addMatcher(S.matcher, S.reducer);
			for (let S of w) O.addMatcher(S.matcher, S.reducer);
			E && O.addDefaultCase(E);
		});
	}
	let p = (y) => y,
		m = new Map(),
		_ = new WeakMap(),
		g;
	function h(y, w) {
		return (g || (g = f()), g(y, w));
	}
	function u() {
		return (g || (g = f()), g.getInitialState());
	}
	function d(y, w = !1) {
		function E(O) {
			let S = O[y];
			return (typeof S > "u" && w && (S = B(_, E, u)), S);
		}
		function v(O = p) {
			return B(
				B(m, w, () => new WeakMap()),
				O,
				() => {
					let S = {};
					for (let [V, F] of Object.entries(r.selectors ?? {}))
						S[V] = jr(F, O, () => B(_, O, u), w);
					return S;
				},
			);
		}
		return {
			reducerPath: y,
			getSelectors: v,
			get selectors() {
				return v(E);
			},
			selectSlice: E,
		};
	}
	let b = {
		name: i,
		reducer: h,
		actions: c.actionCreators,
		caseReducers: c.sliceCaseReducersByName,
		getInitialState: u,
		...d(o),
		injectInto(y, { reducerPath: w, ...E } = {}) {
			let v = w ?? o;
			return (y.inject({ reducerPath: v, reducer: h }, E), { ...b, ...d(v, !0) });
		},
	};
	return b;
});
/** @line 844 */
(function (e) {
	let r,
		{ name: n, reducerPath: i = n } = e;
	if (!n) throw Error(rl(11));
	let o =
			("function" == typeof e.reducers
				? e.reducers(
						(function () {
							function e(e, t) {
								return { _reducerDefinitionType: "asyncThunk", payloadCreator: e, ...t };
							}
							return (
								(e.withTypes = () => e),
								{
									reducer: (e) =>
										Object.assign({ [e.name]: (...t) => e(...t) }[e.name], {
											_reducerDefinitionType: "reducer",
										}),
									preparedReducer: (e, t) => ({
										_reducerDefinitionType: "reducerWithPrepare",
										prepare: e,
										reducer: t,
									}),
									asyncThunk: e,
								}
							);
						})(),
					)
				: e.reducers) || {},
		l = Object.keys(o),
		a = {},
		u = {},
		c = {},
		s = [],
		f = {
			addCase(e, t) {
				let r = "string" == typeof e ? e : e.type;
				if (!r) throw Error(rl(12));
				if (r in u) throw Error(rl(13));
				return ((u[r] = t), f);
			},
			addMatcher: (e, t) => (s.push({ matcher: e, reducer: t }), f),
			exposeAction: (e, t) => ((c[e] = t), f),
			exposeCaseReducer: (e, t) => ((a[e] = t), f),
		};
	function d() {
		let [t = {}, r = [], n] =
				"function" == typeof e.extraReducers ? ti(e.extraReducers) : [e.extraReducers],
			i = { ...t, ...u };
		return to(e.initialState, (e) => {
			for (let t in i) e.addCase(t, i[t]);
			for (let t of s) e.addMatcher(t.matcher, t.reducer);
			for (let t of r) e.addMatcher(t.matcher, t.reducer);
			n && e.addDefaultCase(n);
		});
	}
	l.forEach((r) => {
		let i = o[r],
			l = { reducerName: r, type: `${n}/${r}`, createNotation: "function" == typeof e.reducers };
		"asyncThunk" === i._reducerDefinitionType
			? (function ({ type: e, reducerName: t }, r, n, i) {
					if (!i) throw Error(rl(18));
					let {
							payloadCreator: o,
							fulfilled: l,
							pending: a,
							rejected: u,
							settled: c,
							options: s,
						} = r,
						f = i(e, o, s);
					(n.exposeAction(t, f),
						l && n.addCase(f.fulfilled, l),
						a && n.addCase(f.pending, a),
						u && n.addCase(f.rejected, u),
						c && n.addMatcher(f.settled, c),
						n.exposeCaseReducer(t, {
							fulfilled: l || tj,
							pending: a || tj,
							rejected: u || tj,
							settled: c || tj,
						}));
				})(l, i, f, t)
			: (function ({ type: e, reducerName: t, createNotation: r }, n, i) {
					let o, l;
					if ("reducer" in n) {
						if (r && "reducerWithPrepare" !== n._reducerDefinitionType) throw Error(rl(17));
						((o = n.reducer), (l = n.prepare));
					} else o = n;
					i.addCase(e, o)
						.exposeCaseReducer(t, o)
						.exposeAction(t, l ? eJ(e, l) : eJ(e));
				})(l, i, f);
	});
	let p = (e) => e,
		y = new Map(),
		h = new WeakMap();
	function _(e, t) {
		return (r || (r = d()), r(e, t));
	}
	function g() {
		return (r || (r = d()), r.getInitialState());
	}
	function b(t, r = !1) {
		function n(e) {
			let i = e[t];
			if (void 0 === i) {
				if (r) i = e3(h, n, g);
				else if (0) throw Error(rl(15));
			}
			return i;
		}
		function i(t = p) {
			return e3(
				e3(y, r, () => new WeakMap()),
				t,
				() => {
					let n = {};
					for (let [i, o] of Object.entries(e.selectors ?? {}))
						n[i] = (function (e, t, r, n) {
							function i(o, ...l) {
								let a = t(o);
								if (void 0 === a) {
									if (n) a = r();
									else if (0) throw Error(rl(16));
								}
								return e(a, ...l);
							}
							return ((i.unwrapped = e), i);
						})(o, t, () => e3(h, t, g), r);
					return n;
				},
			);
		}
		return {
			reducerPath: t,
			getSelectors: i,
			get selectors() {
				return i(n);
			},
			selectSlice: n,
		};
	}
	let m = {
		name: n,
		reducer: _,
		actions: c,
		caseReducers: a,
		getInitialState: g,
		...b(i),
		injectInto(e, { reducerPath: t, ...r } = {}) {
			let n = t ?? i;
			return (e.inject({ reducerPath: n, reducer: _ }, r), { ...m, ...b(n, !0) });
		},
	};
	return m;
});
/** @line 859 */
({
	method(typeOrActionCreator, reducer2) {
		const type =
			typeof typeOrActionCreator === "string" ? typeOrActionCreator : typeOrActionCreator.type;
		if (!type)
			throw new Error(
				true
					? formatProdErrorMessage2(12)
					: "`context.addCase` cannot be called with an empty action type",
			);
		if (type in context.sliceCaseReducersByType)
			throw new Error(
				true
					? formatProdErrorMessage2(13)
					: "`context.addCase` cannot be called with two reducers for the same action type: " +
							type,
			);
		context.sliceCaseReducersByType[type] = reducer2;
		return contextMethods;
	},
});
/** @line 859 */
({
	method(y, w) {
		let E = typeof y == "string" ? y : y.type;
		if (!E) throw new Error(D(12));
		if (E in c.sliceCaseReducersByType) throw new Error(D(13));
		return ((c.sliceCaseReducersByType[E] = w), l);
	},
});
/** @line 859 */
({
	method(e, t) {
		let r = "string" == typeof e ? e : e.type;
		if (!r) throw Error(rl(12));
		if (r in u) throw Error(rl(13));
		return ((u[r] = t), f);
	},
});
/** @line 882 */
(reducerName) => {
	const reducerDefinition = reducers[reducerName];
	const reducerDetails = {
		reducerName,
		type: getType(name, reducerName),
		createNotation: typeof options.reducers === "function",
	};
	if (isAsyncThunkSliceReducerDefinition(reducerDefinition))
		handleThunkCaseReducerDefinition(reducerDetails, reducerDefinition, contextMethods, cAT);
	else handleNormalReducerDefinition(reducerDetails, reducerDefinition, contextMethods);
};
/** @line 882 */
(y) => {
	let w = s[y],
		E = { reducerName: y, type: Vr(i, y), createNotation: typeof r.reducers == "function" };
	Ur(w) ? Br(E, w, l, t) : Lr(E, w, l);
};
/** @line 882 */
(r) => {
	let i = o[r],
		l = { reducerName: r, type: `${n}/${r}`, createNotation: "function" == typeof e.reducers };
	"asyncThunk" === i._reducerDefinitionType
		? (function ({ type: e, reducerName: t }, r, n, i) {
				if (!i) throw Error(rl(18));
				let {
						payloadCreator: o,
						fulfilled: l,
						pending: a,
						rejected: u,
						settled: c,
						options: s,
					} = r,
					f = i(e, o, s);
				(n.exposeAction(t, f),
					l && n.addCase(f.fulfilled, l),
					a && n.addCase(f.pending, a),
					u && n.addCase(f.rejected, u),
					c && n.addMatcher(f.settled, c),
					n.exposeCaseReducer(t, {
						fulfilled: l || tj,
						pending: a || tj,
						rejected: u || tj,
						settled: c || tj,
					}));
			})(l, i, f, t)
		: (function ({ type: e, reducerName: t, createNotation: r }, n, i) {
				let o, l;
				if ("reducer" in n) {
					if (r && "reducerWithPrepare" !== n._reducerDefinitionType) throw Error(rl(17));
					((o = n.reducer), (l = n.prepare));
				} else o = n;
				i.addCase(e, o)
					.exposeCaseReducer(t, o)
					.exposeAction(t, l ? eJ(e, l) : eJ(e));
			})(l, i, f);
};
/** @line 892 */
(function buildReducer() {
	if (false) {
		if (typeof options.extraReducers === "object")
			throw new Error(
				true
					? formatProdErrorMessage2(14)
					: "The object notation for `createSlice.extraReducers` has been removed. Please use the 'builder callback' notation instead: https://redux-toolkit.js.org/api/createSlice",
			);
	}
	const [extraReducers = {}, actionMatchers = [], defaultCaseReducer = void 0] =
		typeof options.extraReducers === "function"
			? executeReducerBuilderCallback(options.extraReducers)
			: [options.extraReducers];
	const finalCaseReducers = {
		...extraReducers,
		...context.sliceCaseReducersByType,
	};
	return createReducer(options.initialState, (builder) => {
		for (let key in finalCaseReducers) builder.addCase(key, finalCaseReducers[key]);
		for (let sM of context.sliceMatchers) builder.addMatcher(sM.matcher, sM.reducer);
		for (let m of actionMatchers) builder.addMatcher(m.matcher, m.reducer);
		if (defaultCaseReducer) builder.addDefaultCase(defaultCaseReducer);
	});
});
/** @line 892 */
(function f() {
	let [y = {}, w = [], E = void 0] =
			typeof r.extraReducers == "function" ? un(r.extraReducers) : [r.extraReducers],
		v = { ...y, ...c.sliceCaseReducersByType };
	return ln(r.initialState, (O) => {
		for (let S in v) O.addCase(S, v[S]);
		for (let S of c.sliceMatchers) O.addMatcher(S.matcher, S.reducer);
		for (let S of w) O.addMatcher(S.matcher, S.reducer);
		E && O.addDefaultCase(E);
	});
});
/** @line 892 */
(function d() {
	let [t = {}, r = [], n] =
			"function" == typeof e.extraReducers ? ti(e.extraReducers) : [e.extraReducers],
		i = { ...t, ...u };
	return to(e.initialState, (e) => {
		for (let t in i) e.addCase(t, i[t]);
		for (let t of s) e.addMatcher(t.matcher, t.reducer);
		for (let t of r) e.addMatcher(t.matcher, t.reducer);
		n && e.addDefaultCase(n);
	});
});
/** @line 901 */
(builder) => {
	for (let key in finalCaseReducers) builder.addCase(key, finalCaseReducers[key]);
	for (let sM of context.sliceMatchers) builder.addMatcher(sM.matcher, sM.reducer);
	for (let m of actionMatchers) builder.addMatcher(m.matcher, m.reducer);
	if (defaultCaseReducer) builder.addDefaultCase(defaultCaseReducer);
};
/** @line 901 */
(O) => {
	for (let S in v) O.addCase(S, v[S]);
	for (let S of c.sliceMatchers) O.addMatcher(S.matcher, S.reducer);
	for (let S of w) O.addMatcher(S.matcher, S.reducer);
	E && O.addDefaultCase(E);
};
/** @line 901 */
(e) => {
	for (let t in i) e.addCase(t, i[t]);
	for (let t of s) e.addMatcher(t.matcher, t.reducer);
	for (let t of r) e.addMatcher(t.matcher, t.reducer);
	n && e.addDefaultCase(n);
};
/** @line 920 */
(function makeSelectorProps(reducerPath2, injected = false) {
	function selectSlice(state) {
		let sliceState = state[reducerPath2];
		if (typeof sliceState === "undefined") {
			if (injected)
				sliceState = getOrInsertComputed(injectedStateCache, selectSlice, getInitialState);
			else if (false)
				throw new Error(
					true
						? formatProdErrorMessage2(15)
						: "selectSlice returned undefined for an uninjected slice reducer",
				);
		}
		return sliceState;
	}
	function getSelectors(selectState = selectSelf) {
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
	}
	return {
		reducerPath: reducerPath2,
		getSelectors,
		get selectors() {
			return getSelectors(selectSlice);
		},
		selectSlice,
	};
});
/** @line 920 */
(function d(y, w = !1) {
	function E(O) {
		let S = O[y];
		return (typeof S > "u" && w && (S = B(_, E, u)), S);
	}
	function v(O = p) {
		return B(
			B(m, w, () => new WeakMap()),
			O,
			() => {
				let S = {};
				for (let [V, F] of Object.entries(r.selectors ?? {})) S[V] = jr(F, O, () => B(_, O, u), w);
				return S;
			},
		);
	}
	return {
		reducerPath: y,
		getSelectors: v,
		get selectors() {
			return v(E);
		},
		selectSlice: E,
	};
});
/** @line 920 */
(function b(t, r = !1) {
	function n(e) {
		let i = e[t];
		if (void 0 === i) {
			if (r) i = e3(h, n, g);
			else if (0) throw Error(rl(15));
		}
		return i;
	}
	function i(t = p) {
		return e3(
			e3(y, r, () => new WeakMap()),
			t,
			() => {
				let n = {};
				for (let [i, o] of Object.entries(e.selectors ?? {}))
					n[i] = (function (e, t, r, n) {
						function i(o, ...l) {
							let a = t(o);
							if (void 0 === a) {
								if (n) a = r();
								else if (0) throw Error(rl(16));
							}
							return e(a, ...l);
						}
						return ((i.unwrapped = e), i);
					})(o, t, () => e3(h, t, g), r);
				return n;
			},
		);
	}
	return {
		reducerPath: t,
		getSelectors: i,
		get selectors() {
			return i(n);
		},
		selectSlice: n,
	};
});
/** @line 921 */
(function selectSlice(state) {
	let sliceState = state[reducerPath2];
	if (typeof sliceState === "undefined") {
		if (injected)
			sliceState = getOrInsertComputed(injectedStateCache, selectSlice, getInitialState);
		else if (false)
			throw new Error(
				true
					? formatProdErrorMessage2(15)
					: "selectSlice returned undefined for an uninjected slice reducer",
			);
	}
	return sliceState;
});
/** @line 921 */
(function E(O) {
	let S = O[y];
	return (typeof S > "u" && w && (S = B(_, E, u)), S);
});
/** @line 921 */
(function n(e) {
	let i = e[t];
	if (void 0 === i) {
		if (r) i = e3(h, n, g);
		else if (0) throw Error(rl(15));
	}
	return i;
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
/** @line 929 */
(function i(t = p) {
	return e3(
		e3(y, r, () => new WeakMap()),
		t,
		() => {
			let n = {};
			for (let [i, o] of Object.entries(e.selectors ?? {}))
				n[i] = (function (e, t, r, n) {
					function i(o, ...l) {
						let a = t(o);
						if (void 0 === a) {
							if (n) a = r();
							else if (0) throw Error(rl(16));
						}
						return e(a, ...l);
					}
					return ((i.unwrapped = e), i);
				})(o, t, () => e3(h, t, g), r);
			return n;
		},
	);
});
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
/** @line 930 */
() => {
	let n = {};
	for (let [i, o] of Object.entries(e.selectors ?? {}))
		n[i] = (function (e, t, r, n) {
			function i(o, ...l) {
				let a = t(o);
				if (void 0 === a) {
					if (n) a = r();
					else if (0) throw Error(rl(16));
				}
				return e(a, ...l);
			}
			return ((i.unwrapped = e), i);
		})(o, t, () => e3(h, t, g), r);
	return n;
};
/** @line 952 */
({
	method(injectable, { reducerPath: pathOpt, ...config } = {}) {
		const newReducerPath = pathOpt ?? reducerPath;
		injectable.inject(
			{
				reducerPath: newReducerPath,
				reducer,
			},
			config,
		);
		return {
			...slice,
			...makeSelectorProps(newReducerPath, true),
		};
	},
});
/** @line 952 */
({
	method(y, { reducerPath: w, ...E } = {}) {
		let v = w ?? o;
		return (y.inject({ reducerPath: v, reducer: h }, E), { ...b, ...d(v, !0) });
	},
});
/** @line 967 */
(function wrapSelector(selector, selectState, getInitialState, injected) {
	function wrapper(rootState, ...args) {
		let sliceState = selectState(rootState);
		if (typeof sliceState === "undefined") {
			if (injected) sliceState = getInitialState();
			else if (false)
				throw new Error(
					true
						? formatProdErrorMessage2(16)
						: "selectState returned undefined for an uninjected slice reducer",
				);
		}
		return selector(sliceState, ...args);
	}
	wrapper.unwrapped = selector;
	return wrapper;
});
/** @line 967 */
(function jr(e, t, n, r) {
	function i(o, ...s) {
		let a = t(o);
		return (typeof a > "u" && r && (a = n()), e(a, ...s));
	}
	return ((i.unwrapped = e), i);
});
/** @line 968 */
(function wrapper(rootState, ...args) {
	let sliceState = selectState(rootState);
	if (typeof sliceState === "undefined") {
		if (injected) sliceState = getInitialState();
		else if (false)
			throw new Error(
				true
					? formatProdErrorMessage2(16)
					: "selectState returned undefined for an uninjected slice reducer",
			);
	}
	return selector(sliceState, ...args);
});
/** @line 968 */
(function i(o, ...s) {
	let a = t(o);
	return (typeof a > "u" && r && (a = n()), e(a, ...s));
});
/** @line 968 */
(function i(o, ...l) {
	let a = t(o);
	if (void 0 === a) {
		if (n) a = r();
		else if (0) throw Error(rl(16));
	}
	return e(a, ...l);
});
/** @line 980 */
(function buildReducerCreators() {
	function asyncThunk(payloadCreator, config) {
		return {
			_reducerDefinitionType: "asyncThunk",
			payloadCreator,
			...config,
		};
	}
	asyncThunk.withTypes = () => asyncThunk;
	return {
		reducer(caseReducer) {
			return Object.assign(
				{
					[caseReducer.name](...args) {
						return caseReducer(...args);
					},
				}[caseReducer.name],
				{ _reducerDefinitionType: "reducer" },
			);
		},
		preparedReducer(prepare, reducer) {
			return {
				_reducerDefinitionType: "reducerWithPrepare",
				prepare,
				reducer,
			};
		},
		asyncThunk,
	};
});
/** @line 980 */
(function Fr() {
	function e(t, n) {
		return { _reducerDefinitionType: "asyncThunk", payloadCreator: t, ...n };
	}
	return (
		(e.withTypes = () => e),
		{
			reducer(t) {
				return Object.assign(
					{
						[t.name](...n) {
							return t(...n);
						},
					}[t.name],
					{ _reducerDefinitionType: "reducer" },
				);
			},
			preparedReducer(t, n) {
				return { _reducerDefinitionType: "reducerWithPrepare", prepare: t, reducer: n };
			},
			asyncThunk: e,
		}
	);
});
/** @line 990 */
({
	method(caseReducer) {
		return Object.assign(
			{
				[caseReducer.name](...args) {
					return caseReducer(...args);
				},
			}[caseReducer.name],
			{ _reducerDefinitionType: "reducer" },
		);
	},
});
/** @line 1005 */
(function handleNormalReducerDefinition(
	{ type, reducerName, createNotation },
	maybeReducerWithPrepare,
	context,
) {
	let caseReducer;
	let prepareCallback;
	if ("reducer" in maybeReducerWithPrepare) {
		if (createNotation && !isCaseReducerWithPrepareDefinition(maybeReducerWithPrepare))
			throw new Error(
				true
					? formatProdErrorMessage2(17)
					: "Please use the `create.preparedReducer` notation for prepared action creators with the `create` notation.",
			);
		caseReducer = maybeReducerWithPrepare.reducer;
		prepareCallback = maybeReducerWithPrepare.prepare;
	} else caseReducer = maybeReducerWithPrepare;
	context
		.addCase(type, caseReducer)
		.exposeCaseReducer(reducerName, caseReducer)
		.exposeAction(
			reducerName,
			prepareCallback ? createAction(type, prepareCallback) : createAction(type),
		);
});
/** @line 1005 */
(function Lr({ type: e, reducerName: t, createNotation: n }, r, i) {
	let o, s;
	if ("reducer" in r) {
		if (n && !Wr(r)) throw new Error(D(17));
		((o = r.reducer), (s = r.prepare));
	} else o = r;
	i.addCase(e, o)
		.exposeCaseReducer(t, o)
		.exposeAction(t, s ? T(e, s) : T(e));
});
/** @line 1021 */
(function handleThunkCaseReducerDefinition({ type, reducerName }, reducerDefinition, context, cAT) {
	if (!cAT)
		throw new Error(
			true
				? formatProdErrorMessage2(18)
				: "Cannot use `create.asyncThunk` in the built-in `createSlice`. Use `buildCreateSlice({ creators: { asyncThunk: asyncThunkCreator } })` to create a customised version of `createSlice`.",
		);
	const { payloadCreator, fulfilled, pending, rejected, settled, options } = reducerDefinition;
	const thunk2 = cAT(type, payloadCreator, options);
	context.exposeAction(reducerName, thunk2);
	if (fulfilled) context.addCase(thunk2.fulfilled, fulfilled);
	if (pending) context.addCase(thunk2.pending, pending);
	if (rejected) context.addCase(thunk2.rejected, rejected);
	if (settled) context.addMatcher(thunk2.settled, settled);
	context.exposeCaseReducer(reducerName, {
		fulfilled: fulfilled || noop$1,
		pending: pending || noop$1,
		rejected: rejected || noop$1,
		settled: settled || noop$1,
	});
});
/** @line 1021 */
(function Br({ type: e, reducerName: t }, n, r, i) {
	if (!i) throw new Error(D(18));
	let { payloadCreator: o, fulfilled: s, pending: a, rejected: c, settled: l, options: f } = n,
		p = i(e, o, f);
	(r.exposeAction(t, p),
		s && r.addCase(p.fulfilled, s),
		a && r.addCase(p.pending, a),
		c && r.addCase(p.rejected, c),
		l && r.addMatcher(p.settled, l),
		r.exposeCaseReducer(t, {
			fulfilled: s || xe,
			pending: a || xe,
			rejected: c || xe,
			settled: l || xe,
		}));
});
/** @line 1046 */
(function createInitialStateFactory(stateAdapter) {
	function getInitialState(additionalState = {}, entities) {
		const state = Object.assign(getInitialEntityState(), additionalState);
		return entities ? stateAdapter.setAll(state, entities) : state;
	}
	return { getInitialState };
});
/** @line 1055 */
(function createSelectorsFactory() {
	function getSelectors(selectState, options = {}) {
		const { createSelector: createSelector2 = createDraftSafeSelector } = options;
		const selectIds = (state) => state.ids;
		const selectEntities = (state) => state.entities;
		const selectAll = createSelector2(selectIds, selectEntities, (ids, entities) =>
			ids.map((id) => entities[id]),
		);
		const selectId = (_, id) => id;
		const selectById = (entities, id) => entities[id];
		const selectTotal = createSelector2(selectIds, (ids) => ids.length);
		const selectIdsArg = (_, ids) => ids;
		const selectByIds = (entities, ids) => {
			const result = [];
			for (const id of ids) {
				const entity = entities[id];
				if (entity !== void 0) result.push(entity);
			}
			return result;
		};
		if (!selectState)
			return {
				selectIds,
				selectEntities,
				selectAll,
				selectTotal,
				selectById: createSelector2(selectEntities, selectId, selectById),
				selectByIds: createSelector2(selectEntities, selectIdsArg, selectByIds),
			};
		const selectGlobalizedEntities = createSelector2(selectState, selectEntities);
		return {
			selectIds: createSelector2(selectState, selectIds),
			selectEntities: selectGlobalizedEntities,
			selectAll: createSelector2(selectState, selectAll),
			selectTotal: createSelector2(selectState, selectTotal),
			selectById: createSelector2(selectGlobalizedEntities, selectId, selectById),
			selectByIds: createSelector2(selectGlobalizedEntities, selectIdsArg, selectByIds),
		};
	}
	return { getSelectors };
});
/** @line 1055 */
(function Hr() {
	function e(t, n = {}) {
		let { createSelector: r = en } = n,
			i = (_) => _.ids,
			o = (_) => _.entities,
			s = r(i, o, (_, g) => _.map((h) => g[h])),
			a = (_, g) => g,
			c = (_, g) => _[g],
			l = r(i, (_) => _.length),
			f = (_, g) => g,
			p = (_, g) => {
				let h = [];
				for (let u of g) {
					let d = _[u];
					d !== void 0 && h.push(d);
				}
				return h;
			};
		if (!t)
			return {
				selectIds: i,
				selectEntities: o,
				selectAll: s,
				selectTotal: l,
				selectById: r(o, a, c),
				selectByIds: r(o, f, p),
			};
		let m = r(t, o);
		return {
			selectIds: r(t, i),
			selectEntities: m,
			selectAll: r(t, s),
			selectTotal: r(t, l),
			selectById: r(m, a, c),
			selectByIds: r(m, f, p),
		};
	}
	return { getSelectors: e };
});
/** @line 1056 */
(function getSelectors(selectState, options = {}) {
	const { createSelector: createSelector2 = createDraftSafeSelector } = options;
	const selectIds = (state) => state.ids;
	const selectEntities = (state) => state.entities;
	const selectAll = createSelector2(selectIds, selectEntities, (ids, entities) =>
		ids.map((id) => entities[id]),
	);
	const selectId = (_, id) => id;
	const selectById = (entities, id) => entities[id];
	const selectTotal = createSelector2(selectIds, (ids) => ids.length);
	const selectIdsArg = (_, ids) => ids;
	const selectByIds = (entities, ids) => {
		const result = [];
		for (const id of ids) {
			const entity = entities[id];
			if (entity !== void 0) result.push(entity);
		}
		return result;
	};
	if (!selectState)
		return {
			selectIds,
			selectEntities,
			selectAll,
			selectTotal,
			selectById: createSelector2(selectEntities, selectId, selectById),
			selectByIds: createSelector2(selectEntities, selectIdsArg, selectByIds),
		};
	const selectGlobalizedEntities = createSelector2(selectState, selectEntities);
	return {
		selectIds: createSelector2(selectState, selectIds),
		selectEntities: selectGlobalizedEntities,
		selectAll: createSelector2(selectState, selectAll),
		selectTotal: createSelector2(selectState, selectTotal),
		selectById: createSelector2(selectGlobalizedEntities, selectId, selectById),
		selectByIds: createSelector2(selectGlobalizedEntities, selectIdsArg, selectByIds),
	};
});
/** @line 1056 */
(function e(t, n = {}) {
	let { createSelector: r = en } = n,
		i = (_) => _.ids,
		o = (_) => _.entities,
		s = r(i, o, (_, g) => _.map((h) => g[h])),
		a = (_, g) => g,
		c = (_, g) => _[g],
		l = r(i, (_) => _.length),
		f = (_, g) => g,
		p = (_, g) => {
			let h = [];
			for (let u of g) {
				let d = _[u];
				d !== void 0 && h.push(d);
			}
			return h;
		};
	if (!t)
		return {
			selectIds: i,
			selectEntities: o,
			selectAll: s,
			selectTotal: l,
			selectById: r(o, a, c),
			selectByIds: r(o, f, p),
		};
	let m = r(t, o);
	return {
		selectIds: r(t, i),
		selectEntities: m,
		selectAll: r(t, s),
		selectTotal: r(t, l),
		selectById: r(m, a, c),
		selectByIds: r(m, f, p),
	};
});
/** @line 1056 */
(function (e, t = {}) {
	let { createSelector: r = eX } = t,
		n = (e) => e.ids,
		i = (e) => e.entities,
		o = r(n, i, (e, t) => e.map((e) => t[e])),
		l = (e, t) => t,
		a = (e, t) => e[t],
		u = r(n, (e) => e.length),
		c = (e, t) => t,
		s = (e, t) => {
			let r = [];
			for (let n of t) {
				let t = e[n];
				void 0 !== t && r.push(t);
			}
			return r;
		};
	if (!e)
		return {
			selectIds: n,
			selectEntities: i,
			selectAll: o,
			selectTotal: u,
			selectById: r(i, l, a),
			selectByIds: r(i, c, s),
		};
	let f = r(e, i);
	return {
		selectIds: r(e, n),
		selectEntities: f,
		selectAll: r(e, o),
		selectTotal: r(e, u),
		selectById: r(f, l, a),
		selectByIds: r(f, c, s),
	};
});
/** @line 1065 */
(entities, ids) => {
	const result = [];
	for (const id of ids) {
		const entity = entities[id];
		if (entity !== void 0) result.push(entity);
	}
	return result;
};
/** @line 1065 */
(_, g) => {
	let h = [];
	for (let u of g) {
		let d = _[u];
		d !== void 0 && h.push(d);
	}
	return h;
};
/** @line 1065 */
(e, t) => {
	let r = [];
	for (let n of t) {
		let t = e[n];
		void 0 !== t && r.push(t);
	}
	return r;
};
/** @line 1102 */
(function createStateOperator(mutator) {
	return function operation(state, arg) {
		function isPayloadActionArgument(arg2) {
			return isFSA(arg2);
		}
		const runMutator = (draft) => {
			if (isPayloadActionArgument(arg)) mutator(arg.payload, draft);
			else mutator(arg, draft);
		};
		if (isDraftTyped(state)) {
			runMutator(state);
			return state;
		}
		return produce(state, runMutator);
	};
});
/** @line 1102 */
(function N(e) {
	return function (n, r) {
		function i(s) {
			return rn(s);
		}
		let o = (s) => {
			i(r) ? e(r.payload, s) : e(r, s);
		};
		return Gr(n) ? (o(n), n) : he(n, o);
	};
});
/** @line 1102 */
(function tP(e) {
	return function (t, r) {
		let n = (t) => {
			eY(r) ? e(r.payload, t) : e(r, t);
		};
		return R(t) ? (n(t), t) : ez(t, n);
	};
});
/** @line 1103 */
(function operation(state, arg) {
	function isPayloadActionArgument(arg2) {
		return isFSA(arg2);
	}
	const runMutator = (draft) => {
		if (isPayloadActionArgument(arg)) mutator(arg.payload, draft);
		else mutator(arg, draft);
	};
	if (isDraftTyped(state)) {
		runMutator(state);
		return state;
	}
	return produce(state, runMutator);
});
/** @line 1103 */
(function (n, r) {
	function i(s) {
		return rn(s);
	}
	let o = (s) => {
		i(r) ? e(r.payload, s) : e(r, s);
	};
	return Gr(n) ? (o(n), n) : he(n, o);
});
/** @line 1103 */
(function (t, r) {
	let n = (t) => {
		eY(r) ? e(r.payload, t) : e(r, t);
	};
	return R(t) ? (n(t), t) : ez(t, n);
});
/** @line 1135 */
(function splitAddedUpdatedEntities(newEntities, selectId, state) {
	newEntities = ensureEntitiesArray(newEntities);
	const existingIdsArray = getCurrent(state.ids);
	const existingIds = new Set(existingIdsArray);
	const added = [];
	const addedIds = /* @__PURE__ */ new Set([]);
	const updated = [];
	for (const entity of newEntities) {
		const id = selectIdValue(entity, selectId);
		if (existingIds.has(id) || addedIds.has(id))
			updated.push({
				id,
				changes: entity,
			});
		else {
			addedIds.add(id);
			added.push(entity);
		}
	}
	return [added, updated, existingIdsArray];
});
/** @line 1135 */
(function En(e, t, n) {
	e = $(e);
	let r = K(n.ids),
		i = new Set(r),
		o = [],
		s = new Set([]),
		a = [];
	for (let c of e) {
		let l = _e(c, t);
		i.has(l) || s.has(l) ? a.push({ id: l, changes: c }) : (s.add(l), o.push(c));
	}
	return [o, a, r];
});
/** @line 1135 */
(function tM(e, t, r) {
	e = tA(e);
	let n = tk(r.ids),
		i = new Set(n),
		o = [],
		l = new Set([]),
		a = [];
	for (let r of e) {
		let e = t(r);
		i.has(e) || l.has(e) ? a.push({ id: e, changes: r }) : (l.add(e), o.push(r));
	}
	return [o, a, n];
});
/** @line 1161 */
(function createUnsortedStateAdapter(selectId) {
	function addOneMutably(entity, state) {
		const key = selectIdValue(entity, selectId);
		if (key in state.entities) return;
		state.ids.push(key);
		state.entities[key] = entity;
	}
	function addManyMutably(newEntities, state) {
		newEntities = ensureEntitiesArray(newEntities);
		for (const entity of newEntities) addOneMutably(entity, state);
	}
	function setOneMutably(entity, state) {
		const key = selectIdValue(entity, selectId);
		if (!(key in state.entities)) state.ids.push(key);
		state.entities[key] = entity;
	}
	function setManyMutably(newEntities, state) {
		newEntities = ensureEntitiesArray(newEntities);
		for (const entity of newEntities) setOneMutably(entity, state);
	}
	function setAllMutably(newEntities, state) {
		newEntities = ensureEntitiesArray(newEntities);
		state.ids = [];
		state.entities = {};
		setManyMutably(newEntities, state);
	}
	function removeOneMutably(key, state) {
		return removeManyMutably([key], state);
	}
	function removeManyMutably(keysOrFilter, state) {
		const keys = isRemoveManyFilter(keysOrFilter)
			? selectMatchingIds(keysOrFilter.where, state)
			: keysOrFilter;
		const removedIds = /* @__PURE__ */ new Set();
		for (const key of keys)
			if (key in state.entities) {
				delete state.entities[key];
				removedIds.add(String(key));
			}
		if (removedIds.size > 0)
			state.ids = getCurrent(state.ids).filter((id) => !removedIds.has(String(id)));
	}
	function selectMatchingIds(where, state) {
		const ids = getCurrent(state.ids);
		const entities = getCurrent(state.entities);
		const whereKeys = Object.keys(where);
		if (whereKeys.length === 0) return [];
		return ids.filter((id) => {
			const entity = entities[id];
			return whereKeys.every((key) => entity[key] === where[key]);
		});
	}
	function removeAllMutably(state) {
		Object.assign(state, {
			ids: [],
			entities: {},
		});
	}
	function takeNewKey(keys, update, state) {
		const original2 = state.entities[update.id];
		if (original2 === void 0) return false;
		const updated = Object.assign({}, original2, update.changes);
		const newKey = selectIdValue(updated, selectId);
		const hasNewKey = newKey !== update.id;
		if (hasNewKey) {
			keys[update.id] = newKey;
			delete state.entities[update.id];
		}
		state.entities[newKey] = updated;
		return hasNewKey;
	}
	function updateOneMutably(update, state) {
		return updateManyMutably([update], state);
	}
	function updateManyMutably(updates, state) {
		const newKeys = {};
		const updatesPerEntity = {};
		updates.forEach((update) => {
			if (update.id in state.entities)
				updatesPerEntity[update.id] = {
					id: update.id,
					changes: {
						...updatesPerEntity[update.id]?.changes,
						...update.changes,
					},
				};
		});
		updates = Object.values(updatesPerEntity);
		if (updates.length > 0) {
			if (updates.filter((update) => takeNewKey(newKeys, update, state)).length > 0) {
				const ids = /* @__PURE__ */ new Set();
				for (const id of state.ids) {
					const newId = newKeys[id] ?? id;
					if (newId in state.entities) ids.add(newId);
				}
				state.ids = Array.from(ids);
			}
		}
	}
	function upsertOneMutably(entity, state) {
		return upsertManyMutably([entity], state);
	}
	function upsertManyMutably(newEntities, state) {
		const [added, updated] = splitAddedUpdatedEntities(newEntities, selectId, state);
		addManyMutably(added, state);
		updateManyMutably(updated, state);
	}
	return {
		removeAll: createSingleArgumentStateOperator(removeAllMutably),
		addOne: createStateOperator(addOneMutably),
		addMany: createStateOperator(addManyMutably),
		setOne: createStateOperator(setOneMutably),
		setMany: createStateOperator(setManyMutably),
		setAll: createStateOperator(setAllMutably),
		updateOne: createStateOperator(updateOneMutably),
		updateMany: createStateOperator(updateManyMutably),
		upsertOne: createStateOperator(upsertOneMutably),
		upsertMany: createStateOperator(upsertManyMutably),
		removeOne: createStateOperator(removeOneMutably),
		removeMany: createStateOperator(removeManyMutably),
	};
});
/** @line 1161 */
(function vn(e) {
	function t(h, u) {
		let d = _e(h, e);
		d in u.entities || (u.ids.push(d), (u.entities[d] = h));
	}
	function n(h, u) {
		h = $(h);
		for (let d of h) t(d, u);
	}
	function r(h, u) {
		let d = _e(h, e);
		(d in u.entities || u.ids.push(d), (u.entities[d] = h));
	}
	function i(h, u) {
		h = $(h);
		for (let d of h) r(d, u);
	}
	function o(h, u) {
		((h = $(h)), (u.ids = []), (u.entities = {}), i(h, u));
	}
	function s(h, u) {
		return a([h], u);
	}
	function a(h, u) {
		let d = Xr(h) ? c(h.where, u) : h,
			b = new Set();
		for (let y of d) y in u.entities && (delete u.entities[y], b.add(String(y)));
		b.size > 0 && (u.ids = K(u.ids).filter((y) => !b.has(String(y))));
	}
	function c(h, u) {
		let d = K(u.ids),
			b = K(u.entities),
			y = Object.keys(h);
		return y.length === 0
			? []
			: d.filter((w) => {
					let E = b[w];
					return y.every((v) => E[v] === h[v]);
				});
	}
	function l(h) {
		Object.assign(h, { ids: [], entities: {} });
	}
	function f(h, u, d) {
		let b = d.entities[u.id];
		if (b === void 0) return !1;
		let y = Object.assign({}, b, u.changes),
			w = _e(y, e),
			E = w !== u.id;
		return (E && ((h[u.id] = w), delete d.entities[u.id]), (d.entities[w] = y), E);
	}
	function p(h, u) {
		return m([h], u);
	}
	function m(h, u) {
		let d = {},
			b = {};
		if (
			(h.forEach((y) => {
				y.id in u.entities &&
					(b[y.id] = { id: y.id, changes: { ...b[y.id]?.changes, ...y.changes } });
			}),
			(h = Object.values(b)),
			h.length > 0 && h.filter((y) => f(d, y, u)).length > 0)
		) {
			let y = new Set();
			for (let w of u.ids) {
				let E = d[w] ?? w;
				E in u.entities && y.add(E);
			}
			u.ids = Array.from(y);
		}
	}
	function _(h, u) {
		return g([h], u);
	}
	function g(h, u) {
		let [d, b] = En(h, e, u);
		(n(d, u), m(b, u));
	}
	return {
		removeAll: Yr(l),
		addOne: N(t),
		addMany: N(n),
		setOne: N(r),
		setMany: N(i),
		setAll: N(o),
		updateOne: N(p),
		updateMany: N(m),
		upsertOne: N(_),
		upsertMany: N(g),
		removeOne: N(s),
		removeMany: N(a),
	};
});
/** @line 1161 */
(function tT(e) {
	var t;
	let r;
	function n(t, r) {
		let n = e(t);
		n in r.entities || (r.ids.push(n), (r.entities[n] = t));
	}
	function i(e, t) {
		for (let r of (e = tA(e))) n(r, t);
	}
	function o(t, r) {
		let n = e(t);
		(n in r.entities || r.ids.push(n), (r.entities[n] = t));
	}
	function l(e, t) {
		for (let r of (e = tA(e))) o(r, t);
	}
	function a(e, t) {
		var r, n;
		let i,
			o,
			l,
			a = Array.isArray(e)
				? e
				: ((r = e.where),
					(i = tk((n = t).ids)),
					(o = tk(n.entities)),
					0 === (l = Object.keys(r)).length
						? []
						: i.filter((e) => {
								let t = o[e];
								return l.every((e) => t[e] === r[e]);
							})),
			u = new Set();
		for (let e of a) e in t.entities && (delete t.entities[e], u.add(String(e)));
		u.size > 0 && (t.ids = tk(t.ids).filter((e) => !u.has(String(e))));
	}
	function u(t, r) {
		let n = {},
			i = {};
		if (
			(t.forEach((e) => {
				e.id in r.entities &&
					(i[e.id] = { id: e.id, changes: { ...i[e.id]?.changes, ...e.changes } });
			}),
			(t = Object.values(i)).length > 0 &&
				t.filter((t) =>
					(function (t, r, n) {
						let i = n.entities[r.id];
						if (void 0 === i) return !1;
						let o = Object.assign({}, i, r.changes),
							l = e(o),
							a = l !== r.id;
						return (a && ((t[r.id] = l), delete n.entities[r.id]), (n.entities[l] = o), a);
					})(n, t, r),
				).length > 0)
		) {
			let e = new Set();
			for (let t of r.ids) {
				let i = n[t] ?? t;
				i in r.entities && e.add(i);
			}
			r.ids = Array.from(e);
		}
	}
	function c(t, r) {
		let [n, o] = tM(t, e, r);
		(i(n, r), u(o, r));
	}
	return {
		removeAll:
			((t = function (e) {
				Object.assign(e, { ids: [], entities: {} });
			}),
			(r = tP((e, r) => t(r))),
			function (e) {
				return r(e, void 0);
			}),
		addOne: tP(n),
		addMany: tP(i),
		setOne: tP(o),
		setMany: tP(l),
		setAll: tP(function (e, t) {
			((e = tA(e)), (t.ids = []), (t.entities = {}), l(e, t));
		}),
		updateOne: tP(function (e, t) {
			return u([e], t);
		}),
		updateMany: tP(u),
		upsertOne: tP(function (e, t) {
			return c([e], t);
		}),
		upsertMany: tP(c),
		removeOne: tP(function (e, t) {
			return a([e], t);
		}),
		removeMany: tP(a),
	};
});
/** @line 1162 */
(function addOneMutably(entity, state) {
	const key = selectIdValue(entity, selectId);
	if (key in state.entities) return;
	state.ids.push(key);
	state.entities[key] = entity;
});
/** @line 1162 */
(function t(h, u) {
	let d = _e(h, e);
	d in u.entities || (u.ids.push(d), (u.entities[d] = h));
});
/** @line 1162 */
(function n(t, r) {
	let n = e(t);
	n in r.entities || (r.ids.push(n), (r.entities[n] = t));
});
/** @line 1172 */
(function setOneMutably(entity, state) {
	const key = selectIdValue(entity, selectId);
	if (!(key in state.entities)) state.ids.push(key);
	state.entities[key] = entity;
});
/** @line 1172 */
(function r(h, u) {
	let d = _e(h, e);
	(d in u.entities || u.ids.push(d), (u.entities[d] = h));
});
/** @line 1172 */
(function o(t, r) {
	let n = e(t);
	(n in r.entities || r.ids.push(n), (r.entities[n] = t));
});
/** @line 1190 */
(function removeManyMutably(keysOrFilter, state) {
	const keys = isRemoveManyFilter(keysOrFilter)
		? selectMatchingIds(keysOrFilter.where, state)
		: keysOrFilter;
	const removedIds = /* @__PURE__ */ new Set();
	for (const key of keys)
		if (key in state.entities) {
			delete state.entities[key];
			removedIds.add(String(key));
		}
	if (removedIds.size > 0)
		state.ids = getCurrent(state.ids).filter((id) => !removedIds.has(String(id)));
});
/** @line 1190 */
(function a(h, u) {
	let d = Xr(h) ? c(h.where, u) : h,
		b = new Set();
	for (let y of d) y in u.entities && (delete u.entities[y], b.add(String(y)));
	b.size > 0 && (u.ids = K(u.ids).filter((y) => !b.has(String(y))));
});
/** @line 1190 */
(function a(e, t) {
	var r, n;
	let i,
		o,
		l,
		a = Array.isArray(e)
			? e
			: ((r = e.where),
				(i = tk((n = t).ids)),
				(o = tk(n.entities)),
				0 === (l = Object.keys(r)).length
					? []
					: i.filter((e) => {
							let t = o[e];
							return l.every((e) => t[e] === r[e]);
						})),
		u = new Set();
	for (let e of a) e in t.entities && (delete t.entities[e], u.add(String(e)));
	u.size > 0 && (t.ids = tk(t.ids).filter((e) => !u.has(String(e))));
});
/** @line 1199 */
(function selectMatchingIds(where, state) {
	const ids = getCurrent(state.ids);
	const entities = getCurrent(state.entities);
	const whereKeys = Object.keys(where);
	if (whereKeys.length === 0) return [];
	return ids.filter((id) => {
		const entity = entities[id];
		return whereKeys.every((key) => entity[key] === where[key]);
	});
});
/** @line 1199 */
(function c(h, u) {
	let d = K(u.ids),
		b = K(u.entities),
		y = Object.keys(h);
	return y.length === 0
		? []
		: d.filter((w) => {
				let E = b[w];
				return y.every((v) => E[v] === h[v]);
			});
});
/** @line 1215 */
(function takeNewKey(keys, update, state) {
	const original2 = state.entities[update.id];
	if (original2 === void 0) return false;
	const updated = Object.assign({}, original2, update.changes);
	const newKey = selectIdValue(updated, selectId);
	const hasNewKey = newKey !== update.id;
	if (hasNewKey) {
		keys[update.id] = newKey;
		delete state.entities[update.id];
	}
	state.entities[newKey] = updated;
	return hasNewKey;
});
/** @line 1215 */
(function f(h, u, d) {
	let b = d.entities[u.id];
	if (b === void 0) return !1;
	let y = Object.assign({}, b, u.changes),
		w = _e(y, e),
		E = w !== u.id;
	return (E && ((h[u.id] = w), delete d.entities[u.id]), (d.entities[w] = y), E);
});
/** @line 1215 */
(function (t, r, n) {
	let i = n.entities[r.id];
	if (void 0 === i) return !1;
	let o = Object.assign({}, i, r.changes),
		l = e(o),
		a = l !== r.id;
	return (a && ((t[r.id] = l), delete n.entities[r.id]), (n.entities[l] = o), a);
});
/** @line 1231 */
(function updateManyMutably(updates, state) {
	const newKeys = {};
	const updatesPerEntity = {};
	updates.forEach((update) => {
		if (update.id in state.entities)
			updatesPerEntity[update.id] = {
				id: update.id,
				changes: {
					...updatesPerEntity[update.id]?.changes,
					...update.changes,
				},
			};
	});
	updates = Object.values(updatesPerEntity);
	if (updates.length > 0) {
		if (updates.filter((update) => takeNewKey(newKeys, update, state)).length > 0) {
			const ids = /* @__PURE__ */ new Set();
			for (const id of state.ids) {
				const newId = newKeys[id] ?? id;
				if (newId in state.entities) ids.add(newId);
			}
			state.ids = Array.from(ids);
		}
	}
});
/** @line 1231 */
(function m(h, u) {
	let d = {},
		b = {};
	if (
		(h.forEach((y) => {
			y.id in u.entities &&
				(b[y.id] = { id: y.id, changes: { ...b[y.id]?.changes, ...y.changes } });
		}),
		(h = Object.values(b)),
		h.length > 0 && h.filter((y) => f(d, y, u)).length > 0)
	) {
		let y = new Set();
		for (let w of u.ids) {
			let E = d[w] ?? w;
			E in u.entities && y.add(E);
		}
		u.ids = Array.from(y);
	}
});
/** @line 1231 */
(function u(t, r) {
	let n = {},
		i = {};
	if (
		(t.forEach((e) => {
			e.id in r.entities &&
				(i[e.id] = { id: e.id, changes: { ...i[e.id]?.changes, ...e.changes } });
		}),
		(t = Object.values(i)).length > 0 &&
			t.filter((t) =>
				(function (t, r, n) {
					let i = n.entities[r.id];
					if (void 0 === i) return !1;
					let o = Object.assign({}, i, r.changes),
						l = e(o),
						a = l !== r.id;
					return (a && ((t[r.id] = l), delete n.entities[r.id]), (n.entities[l] = o), a);
				})(n, t, r),
			).length > 0)
	) {
		let e = new Set();
		for (let t of r.ids) {
			let i = n[t] ?? t;
			i in r.entities && e.add(i);
		}
		r.ids = Array.from(e);
	}
});
/** @line 1234 */
(update) => {
	if (update.id in state.entities)
		updatesPerEntity[update.id] = {
			id: update.id,
			changes: {
				...updatesPerEntity[update.id]?.changes,
				...update.changes,
			},
		};
};
/** @line 1234 */
(y) => {
	y.id in u.entities && (b[y.id] = { id: y.id, changes: { ...b[y.id]?.changes, ...y.changes } });
};
/** @line 1280 */
(function findInsertIndex(sortedItems, item, comparisonFunction) {
	let lowIndex = 0;
	let highIndex = sortedItems.length;
	while (lowIndex < highIndex) {
		let middleIndex = (lowIndex + highIndex) >>> 1;
		const currentItem = sortedItems[middleIndex];
		if (comparisonFunction(item, currentItem) >= 0) lowIndex = middleIndex + 1;
		else highIndex = middleIndex;
	}
	return lowIndex;
});
/** @line 1280 */
(function Jr(e, t, n) {
	let r = 0,
		i = e.length;
	for (; r < i;) {
		let o = (r + i) >>> 1,
			s = e[o];
		n(t, s) >= 0 ? (r = o + 1) : (i = o);
	}
	return r;
});
/** @line 1296 */
(function createSortedStateAdapter(selectId, comparer) {
	const { removeOne, removeMany, removeAll } = createUnsortedStateAdapter(selectId);
	function addOneMutably(entity, state) {
		return addManyMutably([entity], state);
	}
	function addManyMutably(newEntities, state, existingIds) {
		newEntities = ensureEntitiesArray(newEntities);
		const existingKeys = new Set(existingIds ?? getCurrent(state.ids));
		const addedKeys = /* @__PURE__ */ new Set();
		const models = newEntities.filter((model) => {
			const modelId = selectIdValue(model, selectId);
			const notAdded = !addedKeys.has(modelId);
			if (notAdded) addedKeys.add(modelId);
			return !existingKeys.has(modelId) && notAdded;
		});
		if (models.length !== 0) mergeFunction(state, models);
	}
	function setOneMutably(entity, state) {
		return setManyMutably([entity], state);
	}
	function setManyMutably(newEntities, state) {
		let deduplicatedEntities = {};
		newEntities = ensureEntitiesArray(newEntities);
		if (newEntities.length !== 0) {
			for (const item of newEntities) {
				const entityId = selectId(item);
				deduplicatedEntities[entityId] = item;
				delete state.entities[entityId];
			}
			newEntities = ensureEntitiesArray(deduplicatedEntities);
			mergeFunction(state, newEntities);
		}
	}
	function setAllMutably(newEntities, state) {
		newEntities = ensureEntitiesArray(newEntities);
		state.entities = {};
		state.ids = [];
		setManyMutably(newEntities, state);
	}
	function updateOneMutably(update, state) {
		return updateManyMutably([update], state);
	}
	function updateManyMutably(updates, state) {
		let appliedUpdates = false;
		let replacedIds = false;
		const updatesPerEntity = {};
		for (const update of updates)
			if (update.id in state.entities)
				updatesPerEntity[update.id] = {
					id: update.id,
					changes: {
						...updatesPerEntity[update.id]?.changes,
						...update.changes,
					},
				};
		for (const update of Object.values(updatesPerEntity)) {
			const entity = state.entities[update.id];
			if (!entity) continue;
			appliedUpdates = true;
			Object.assign(entity, update.changes);
			const newId = selectId(entity);
			if (update.id !== newId) {
				replacedIds = true;
				delete state.entities[update.id];
				const oldIndex = state.ids.indexOf(update.id);
				state.ids[oldIndex] = newId;
				state.entities[newId] = entity;
			}
		}
		if (appliedUpdates) mergeFunction(state, [], appliedUpdates, replacedIds);
	}
	function upsertOneMutably(entity, state) {
		return upsertManyMutably([entity], state);
	}
	function upsertManyMutably(newEntities, state) {
		const [added, updated, existingIdsArray] = splitAddedUpdatedEntities(
			newEntities,
			selectId,
			state,
		);
		if (added.length) addManyMutably(added, state, existingIdsArray);
		if (updated.length) updateManyMutably(updated, state);
	}
	function areArraysEqual(a, b) {
		if (a.length !== b.length) return false;
		for (let i = 0; i < a.length; i++) {
			if (a[i] === b[i]) continue;
			return false;
		}
		return true;
	}
	function mergeFunction(state, addedItems, appliedUpdates, replacedIds) {
		const currentEntities = getCurrent(state.entities);
		const currentIds = getCurrent(state.ids);
		const stateEntities = state.entities;
		let ids = currentIds;
		if (replacedIds) ids = new Set(currentIds);
		let sortedEntities = [];
		for (const id of ids) {
			const entity = currentEntities[id];
			if (entity) sortedEntities.push(entity);
		}
		const wasPreviouslyEmpty = sortedEntities.length === 0;
		for (const item of addedItems) {
			stateEntities[selectId(item)] = item;
			if (!wasPreviouslyEmpty) insert(sortedEntities, item, comparer);
		}
		if (wasPreviouslyEmpty) sortedEntities = addedItems.slice().sort(comparer);
		else if (appliedUpdates) sortedEntities.sort(comparer);
		const newSortedIds = sortedEntities.map(selectId);
		if (!areArraysEqual(currentIds, newSortedIds)) state.ids = newSortedIds;
	}
	return {
		removeOne,
		removeMany,
		removeAll,
		addOne: createStateOperator(addOneMutably),
		updateOne: createStateOperator(updateOneMutably),
		upsertOne: createStateOperator(upsertOneMutably),
		setOne: createStateOperator(setOneMutably),
		setMany: createStateOperator(setManyMutably),
		setAll: createStateOperator(setAllMutably),
		addMany: createStateOperator(addManyMutably),
		updateMany: createStateOperator(updateManyMutably),
		upsertMany: createStateOperator(upsertManyMutably),
	};
});
/** @line 1296 */
(function Zr(e, t) {
	let { removeOne: n, removeMany: r, removeAll: i } = vn(e);
	function o(u, d) {
		return s([u], d);
	}
	function s(u, d, b) {
		u = $(u);
		let y = new Set(b ?? K(d.ids)),
			w = new Set(),
			E = u.filter((v) => {
				let O = _e(v, e),
					S = !w.has(O);
				return (S && w.add(O), !y.has(O) && S);
			});
		E.length !== 0 && h(d, E);
	}
	function a(u, d) {
		return c([u], d);
	}
	function c(u, d) {
		let b = {};
		if (((u = $(u)), u.length !== 0)) {
			for (let y of u) {
				let w = e(y);
				((b[w] = y), delete d.entities[w]);
			}
			((u = $(b)), h(d, u));
		}
	}
	function l(u, d) {
		((u = $(u)), (d.entities = {}), (d.ids = []), c(u, d));
	}
	function f(u, d) {
		return p([u], d);
	}
	function p(u, d) {
		let b = !1,
			y = !1,
			w = {};
		for (let E of u)
			E.id in d.entities &&
				(w[E.id] = { id: E.id, changes: { ...w[E.id]?.changes, ...E.changes } });
		for (let E of Object.values(w)) {
			let v = d.entities[E.id];
			if (!v) continue;
			((b = !0), Object.assign(v, E.changes));
			let O = e(v);
			if (E.id !== O) {
				((y = !0), delete d.entities[E.id]);
				let S = d.ids.indexOf(E.id);
				((d.ids[S] = O), (d.entities[O] = v));
			}
		}
		b && h(d, [], b, y);
	}
	function m(u, d) {
		return _([u], d);
	}
	function _(u, d) {
		let [b, y, w] = En(u, e, d);
		(b.length && s(b, d, w), y.length && p(y, d));
	}
	function g(u, d) {
		if (u.length !== d.length) return !1;
		for (let b = 0; b < u.length; b++) if (u[b] !== d[b]) return !1;
		return !0;
	}
	function h(u, d, b, y) {
		let w = K(u.entities),
			E = K(u.ids),
			v = u.entities,
			O = E;
		y && (O = new Set(E));
		let S = [];
		for (let H of O) {
			let ht = w[H];
			ht && S.push(ht);
		}
		let V = S.length === 0;
		for (let H of d) ((v[e(H)] = H), V || Qr(S, H, t));
		V ? (S = d.slice().sort(t)) : b && S.sort(t);
		let F = S.map(e);
		g(E, F) || (u.ids = F);
	}
	return {
		removeOne: n,
		removeMany: r,
		removeAll: i,
		addOne: N(o),
		updateOne: N(f),
		upsertOne: N(m),
		setOne: N(a),
		setMany: N(c),
		setAll: N(l),
		addMany: N(s),
		updateMany: N(p),
		upsertMany: N(_),
	};
});
/** @line 1301 */
(function addManyMutably(newEntities, state, existingIds) {
	newEntities = ensureEntitiesArray(newEntities);
	const existingKeys = new Set(existingIds ?? getCurrent(state.ids));
	const addedKeys = /* @__PURE__ */ new Set();
	const models = newEntities.filter((model) => {
		const modelId = selectIdValue(model, selectId);
		const notAdded = !addedKeys.has(modelId);
		if (notAdded) addedKeys.add(modelId);
		return !existingKeys.has(modelId) && notAdded;
	});
	if (models.length !== 0) mergeFunction(state, models);
});
/** @line 1301 */
(function s(u, d, b) {
	u = $(u);
	let y = new Set(b ?? K(d.ids)),
		w = new Set(),
		E = u.filter((v) => {
			let O = _e(v, e),
				S = !w.has(O);
			return (S && w.add(O), !y.has(O) && S);
		});
	E.length !== 0 && h(d, E);
});
/** @line 1301 */
(function o(t, r, n) {
	t = tA(t);
	let i = new Set(n ?? tk(r.ids)),
		o = new Set(),
		l = t.filter((t) => {
			let r = e(t),
				n = !o.has(r);
			return (n && o.add(r), !i.has(r) && n);
		});
	0 !== l.length && c(r, l);
});
/** @line 1305 */
(model) => {
	const modelId = selectIdValue(model, selectId);
	const notAdded = !addedKeys.has(modelId);
	if (notAdded) addedKeys.add(modelId);
	return !existingKeys.has(modelId) && notAdded;
};
/** @line 1305 */
(v) => {
	let O = _e(v, e),
		S = !w.has(O);
	return (S && w.add(O), !y.has(O) && S);
};
/** @line 1305 */
(t) => {
	let r = e(t),
		n = !o.has(r);
	return (n && o.add(r), !i.has(r) && n);
};
/** @line 1316 */
(function setManyMutably(newEntities, state) {
	let deduplicatedEntities = {};
	newEntities = ensureEntitiesArray(newEntities);
	if (newEntities.length !== 0) {
		for (const item of newEntities) {
			const entityId = selectId(item);
			deduplicatedEntities[entityId] = item;
			delete state.entities[entityId];
		}
		newEntities = ensureEntitiesArray(deduplicatedEntities);
		mergeFunction(state, newEntities);
	}
});
/** @line 1316 */
(function c(u, d) {
	let b = {};
	if (((u = $(u)), u.length !== 0)) {
		for (let y of u) {
			let w = e(y);
			((b[w] = y), delete d.entities[w]);
		}
		((u = $(b)), h(d, u));
	}
});
/** @line 1316 */
(function l(t, r) {
	let n = {};
	if (0 !== (t = tA(t)).length) {
		for (let i of t) {
			let t = e(i);
			((n[t] = i), delete r.entities[t]);
		}
		c(r, (t = tA(n)));
	}
});
/** @line 1338 */
(function updateManyMutably(updates, state) {
	let appliedUpdates = false;
	let replacedIds = false;
	const updatesPerEntity = {};
	for (const update of updates)
		if (update.id in state.entities)
			updatesPerEntity[update.id] = {
				id: update.id,
				changes: {
					...updatesPerEntity[update.id]?.changes,
					...update.changes,
				},
			};
	for (const update of Object.values(updatesPerEntity)) {
		const entity = state.entities[update.id];
		if (!entity) continue;
		appliedUpdates = true;
		Object.assign(entity, update.changes);
		const newId = selectId(entity);
		if (update.id !== newId) {
			replacedIds = true;
			delete state.entities[update.id];
			const oldIndex = state.ids.indexOf(update.id);
			state.ids[oldIndex] = newId;
			state.entities[newId] = entity;
		}
	}
	if (appliedUpdates) mergeFunction(state, [], appliedUpdates, replacedIds);
});
/** @line 1338 */
(function p(u, d) {
	let b = !1,
		y = !1,
		w = {};
	for (let E of u)
		E.id in d.entities && (w[E.id] = { id: E.id, changes: { ...w[E.id]?.changes, ...E.changes } });
	for (let E of Object.values(w)) {
		let v = d.entities[E.id];
		if (!v) continue;
		((b = !0), Object.assign(v, E.changes));
		let O = e(v);
		if (E.id !== O) {
			((y = !0), delete d.entities[E.id]);
			let S = d.ids.indexOf(E.id);
			((d.ids[S] = O), (d.entities[O] = v));
		}
	}
	b && h(d, [], b, y);
});
/** @line 1368 */
(function upsertManyMutably(newEntities, state) {
	const [added, updated, existingIdsArray] = splitAddedUpdatedEntities(
		newEntities,
		selectId,
		state,
	);
	if (added.length) addManyMutably(added, state, existingIdsArray);
	if (updated.length) updateManyMutably(updated, state);
});
/** @line 1368 */
(function _(u, d) {
	let [b, y, w] = En(u, e, d);
	(b.length && s(b, d, w), y.length && p(y, d));
});
/** @line 1373 */
(function areArraysEqual(a, b) {
	if (a.length !== b.length) return false;
	for (let i = 0; i < a.length; i++) {
		if (a[i] === b[i]) continue;
		return false;
	}
	return true;
});
/** @line 1381 */
(function mergeFunction(state, addedItems, appliedUpdates, replacedIds) {
	const currentEntities = getCurrent(state.entities);
	const currentIds = getCurrent(state.ids);
	const stateEntities = state.entities;
	let ids = currentIds;
	if (replacedIds) ids = new Set(currentIds);
	let sortedEntities = [];
	for (const id of ids) {
		const entity = currentEntities[id];
		if (entity) sortedEntities.push(entity);
	}
	const wasPreviouslyEmpty = sortedEntities.length === 0;
	for (const item of addedItems) {
		stateEntities[selectId(item)] = item;
		if (!wasPreviouslyEmpty) insert(sortedEntities, item, comparer);
	}
	if (wasPreviouslyEmpty) sortedEntities = addedItems.slice().sort(comparer);
	else if (appliedUpdates) sortedEntities.sort(comparer);
	const newSortedIds = sortedEntities.map(selectId);
	if (!areArraysEqual(currentIds, newSortedIds)) state.ids = newSortedIds;
});
/** @line 1381 */
(function h(u, d, b, y) {
	let w = K(u.entities),
		E = K(u.ids),
		v = u.entities,
		O = E;
	y && (O = new Set(E));
	let S = [];
	for (let H of O) {
		let ht = w[H];
		ht && S.push(ht);
	}
	let V = S.length === 0;
	for (let H of d) ((v[e(H)] = H), V || Qr(S, H, t));
	V ? (S = d.slice().sort(t)) : b && S.sort(t);
	let F = S.map(e);
	g(E, F) || (u.ids = F);
});
/** @line 1381 */
(function c(r, n, i, o) {
	let l = tk(r.entities),
		a = tk(r.ids),
		u = r.entities,
		c = a;
	o && (c = new Set(a));
	let s = [];
	for (let e of c) {
		let t = l[e];
		t && s.push(t);
	}
	let f = 0 === s.length;
	for (let r of n)
		((u[e(r)] = r),
			f ||
				(function (e, t, r) {
					let n = (function (e, t, r) {
						let n = 0,
							i = e.length;
						for (; n < i;) {
							let o = (n + i) >>> 1;
							r(t, e[o]) >= 0 ? (n = o + 1) : (i = o);
						}
						return n;
					})(e, t, r);
					e.splice(n, 0, t);
				})(s, r, t));
	f ? (s = n.slice().sort(t)) : i && s.sort(t);
	let d = s.map(e);
	!(function (e, t) {
		if (e.length !== t.length) return !1;
		for (let r = 0; r < e.length; r++) if (e[r] !== t[r]) return !1;
		return !0;
	})(a, d) && (r.ids = d);
});
/** @line 1419 */
(function createEntityAdapter(options = {}) {
	const { selectId, sortComparer } = {
		sortComparer: false,
		selectId: (instance) => instance.id,
		...options,
	};
	const stateAdapter = sortComparer
		? createSortedStateAdapter(selectId, sortComparer)
		: createUnsortedStateAdapter(selectId);
	const stateFactory = createInitialStateFactory(stateAdapter);
	const selectorsFactory = createSelectorsFactory();
	return {
		selectId,
		sortComparer,
		...stateFactory,
		...selectorsFactory,
		...stateAdapter,
	};
});
/** @line 1419 */
(function eo(e = {}) {
	let { selectId: t, sortComparer: n } = { sortComparer: !1, selectId: (s) => s.id, ...e },
		r = n ? Zr(t, n) : vn(t),
		i = qr(r),
		o = Hr();
	return { selectId: t, sortComparer: n, ...i, ...o, ...r };
});
/** @line 1419 */
(function tR(e = {}) {
	let { selectId: t, sortComparer: r } = { sortComparer: !1, selectId: (e) => e.id, ...e },
		n = r
			? (function (e, t) {
					let { removeOne: r, removeMany: n, removeAll: i } = tT(e);
					function o(t, r, n) {
						t = tA(t);
						let i = new Set(n ?? tk(r.ids)),
							o = new Set(),
							l = t.filter((t) => {
								let r = e(t),
									n = !o.has(r);
								return (n && o.add(r), !i.has(r) && n);
							});
						0 !== l.length && c(r, l);
					}
					function l(t, r) {
						let n = {};
						if (0 !== (t = tA(t)).length) {
							for (let i of t) {
								let t = e(i);
								((n[t] = i), delete r.entities[t]);
							}
							c(r, (t = tA(n)));
						}
					}
					function a(t, r) {
						let n = !1,
							i = !1,
							o = {};
						for (let e of t)
							e.id in r.entities &&
								(o[e.id] = { id: e.id, changes: { ...o[e.id]?.changes, ...e.changes } });
						for (let t of Object.values(o)) {
							let o = r.entities[t.id];
							if (!o) continue;
							((n = !0), Object.assign(o, t.changes));
							let l = e(o);
							if (t.id !== l) {
								((i = !0), delete r.entities[t.id]);
								let e = r.ids.indexOf(t.id);
								((r.ids[e] = l), (r.entities[l] = o));
							}
						}
						n && c(r, [], n, i);
					}
					function u(t, r) {
						let [n, i, l] = tM(t, e, r);
						(n.length && o(n, r, l), i.length && a(i, r));
					}
					function c(r, n, i, o) {
						let l = tk(r.entities),
							a = tk(r.ids),
							u = r.entities,
							c = a;
						o && (c = new Set(a));
						let s = [];
						for (let e of c) {
							let t = l[e];
							t && s.push(t);
						}
						let f = 0 === s.length;
						for (let r of n)
							((u[e(r)] = r),
								f ||
									(function (e, t, r) {
										let n = (function (e, t, r) {
											let n = 0,
												i = e.length;
											for (; n < i;) {
												let o = (n + i) >>> 1;
												r(t, e[o]) >= 0 ? (n = o + 1) : (i = o);
											}
											return n;
										})(e, t, r);
										e.splice(n, 0, t);
									})(s, r, t));
						f ? (s = n.slice().sort(t)) : i && s.sort(t);
						let d = s.map(e);
						!(function (e, t) {
							if (e.length !== t.length) return !1;
							for (let r = 0; r < e.length; r++) if (e[r] !== t[r]) return !1;
							return !0;
						})(a, d) && (r.ids = d);
					}
					return {
						removeOne: r,
						removeMany: n,
						removeAll: i,
						addOne: tP(function (e, t) {
							return o([e], t);
						}),
						updateOne: tP(function (e, t) {
							return a([e], t);
						}),
						upsertOne: tP(function (e, t) {
							return u([e], t);
						}),
						setOne: tP(function (e, t) {
							return l([e], t);
						}),
						setMany: tP(l),
						setAll: tP(function (e, t) {
							((e = tA(e)), (t.entities = {}), (t.ids = []), l(e, t));
						}),
						addMany: tP(o),
						updateMany: tP(a),
						upsertMany: tP(u),
					};
				})(t, r)
			: tT(t);
	return {
		selectId: t,
		sortComparer: r,
		getInitialState: function (e = {}, t) {
			let r = Object.assign({ ids: [], entities: {} }, e);
			return t ? n.setAll(r, t) : r;
		},
		getSelectors: function (e, t = {}) {
			let { createSelector: r = eX } = t,
				n = (e) => e.ids,
				i = (e) => e.entities,
				o = r(n, i, (e, t) => e.map((e) => t[e])),
				l = (e, t) => t,
				a = (e, t) => e[t],
				u = r(n, (e) => e.length),
				c = (e, t) => t,
				s = (e, t) => {
					let r = [];
					for (let n of t) {
						let t = e[n];
						void 0 !== t && r.push(t);
					}
					return r;
				};
			if (!e)
				return {
					selectIds: n,
					selectEntities: i,
					selectAll: o,
					selectTotal: u,
					selectById: r(i, l, a),
					selectByIds: r(i, c, s),
				};
			let f = r(e, i);
			return {
				selectIds: r(e, n),
				selectEntities: f,
				selectAll: r(e, o),
				selectTotal: r(e, u),
				selectById: r(f, l, a),
				selectByIds: r(f, c, s),
			};
		},
		...n,
	};
});
/** @line 1474 */
(function raceWithSignal(signal, promise) {
	let cleanup = noop;
	return new Promise((resolve, reject) => {
		const notifyRejection = () => reject(new TaskAbortError(signal.reason));
		if (signal.aborted) {
			catchRejection(promise);
			notifyRejection();
			return;
		}
		cleanup = addAbortSignalListener(signal, notifyRejection);
		promise.finally(() => cleanup()).then(resolve, reject);
	}).finally(() => {
		cleanup = noop;
	});
});
/** @line 1474 */
(function Nn(e, t) {
	let n = te;
	return new Promise((r, i) => {
		let o = () => i(new re(e.reason));
		if (e.aborted) {
			(Ee(t), o());
			return;
		}
		((n = rt(e, o)), t.finally(() => n()).then(r, i));
	}).finally(() => {
		n = te;
	});
});
/** @line 1476 */
(resolve, reject) => {
	const notifyRejection = () => reject(new TaskAbortError(signal.reason));
	if (signal.aborted) {
		catchRejection(promise);
		notifyRejection();
		return;
	}
	cleanup = addAbortSignalListener(signal, notifyRejection);
	promise.finally(() => cleanup()).then(resolve, reject);
};
/** @line 1476 */
(r, i) => {
	let o = () => i(new re(e.reason));
	if (e.aborted) {
		(Ee(t), o());
		return;
	}
	((n = rt(e, o)), t.finally(() => n()).then(r, i));
};
/** @line 1489 */
async (task2, cleanUp) => {
	try {
		await Promise.resolve();
		return {
			status: "ok",
			value: await task2(),
		};
	} catch (error) {
		return {
			status: error instanceof TaskAbortError ? "cancelled" : "rejected",
			error,
		};
	} finally {
		cleanUp?.();
	}
};
/** @line 1489 */
async (e, t) => {
	try {
		return (await Promise.resolve(), { status: "ok", value: await e() });
	} catch (n) {
		return { status: n instanceof re ? "cancelled" : "rejected", error: n };
	} finally {
		t?.();
	}
};
/** @line 1513 */
(signal) => {
	const pause = createPause(signal);
	return (timeoutMs) => {
		let timeoutId;
		return catchRejection(
			pause(
				new Promise((resolve) => {
					timeoutId = setTimeout(resolve, timeoutMs);
				}),
			).finally(() => clearTimeout(timeoutId)),
		);
	};
};
/** @line 1515 */
(timeoutMs) => {
	let timeoutId;
	return catchRejection(
		pause(
			new Promise((resolve) => {
				timeoutId = setTimeout(resolve, timeoutMs);
			}),
		).finally(() => clearTimeout(timeoutId)),
	);
};
/** @line 1530 */
(parentAbortSignal, parentBlockingPromises, api, onError) => {
	return (taskExecutor, opts) => {
		assertFunction(taskExecutor, "taskExecutor");
		const childAbortController = new AbortController();
		const { signal } = childAbortController;
		const unlinkFromParent = addAbortSignalListener(parentAbortSignal, () =>
			childAbortController.abort(parentAbortSignal.reason),
		);
		const result = runTask(
			async () => {
				validateActive(parentAbortSignal);
				validateActive(signal);
				const childBlockingPromises = /* @__PURE__ */ new Set();
				let result2;
				try {
					result2 = await taskExecutor({
						getState: api.getState,
						dispatch: api.dispatch,
						pause: createPause(signal),
						delay: createDelay(signal),
						signal,
						fork: createFork(signal, childBlockingPromises, api, onError),
					});
				} finally {
					await joinAll(childBlockingPromises);
				}
				validateActive(signal);
				return result2;
			},
			() => {
				unlinkFromParent();
				childAbortController.abort(taskCompleted);
			},
		);
		let unlistenParentAbort = noop;
		const exposedResult = catchRejection(
			new Promise((resolve, reject) => {
				const rejectWithParentReason = () => reject(new TaskAbortError(parentAbortSignal.reason));
				if (parentAbortSignal.aborted) {
					rejectWithParentReason();
					return;
				}
				unlistenParentAbort = addAbortSignalListener(parentAbortSignal, rejectWithParentReason);
				result.then(resolve);
			}).finally(() => {
				unlistenParentAbort();
				unlistenParentAbort = noop;
			}),
		);
		if (opts?.autoJoin) {
			const blocking = result.then((output) => {
				parentBlockingPromises.delete(blocking);
				if (output.status === "rejected")
					safelyNotifyError(onError, output.error, { raisedBy: "fork" });
			});
			parentBlockingPromises.add(blocking);
		}
		return {
			result: exposedResult,
			cancel() {
				childAbortController.abort(taskCancelled);
			},
		};
	};
};
/** @line 1530 */
(e, t, n, r) => (i, o) => {
	at(i, "taskExecutor");
	let s = new AbortController(),
		{ signal: a } = s,
		c = rt(e, () => s.abort(e.reason)),
		l = io(
			async () => {
				(q(e), q(a));
				let m = new Set(),
					_;
				try {
					_ = await i({
						getState: n.getState,
						dispatch: n.dispatch,
						pause: ut(a),
						delay: kn(a),
						signal: a,
						fork: Cn(a, m, n, r),
					});
				} finally {
					await Mn(m);
				}
				return (q(a), _);
			},
			() => {
				(c(), s.abort(ro));
			},
		),
		f = te,
		p = Ee(
			new Promise((m, _) => {
				let g = () => _(new re(e.reason));
				if (e.aborted) {
					g();
					return;
				}
				((f = rt(e, g)), l.then(m));
			}).finally(() => {
				(f(), (f = te));
			}),
		);
	if (o?.autoJoin) {
		let m = l.then((_) => {
			(t.delete(m), _.status === "rejected" && ot(r, _.error, { raisedBy: "fork" }));
		});
		t.add(m);
	}
	return {
		result: p,
		cancel() {
			s.abort(no);
		},
	};
};
/** @line 1531 */
(taskExecutor, opts) => {
	assertFunction(taskExecutor, "taskExecutor");
	const childAbortController = new AbortController();
	const { signal } = childAbortController;
	const unlinkFromParent = addAbortSignalListener(parentAbortSignal, () =>
		childAbortController.abort(parentAbortSignal.reason),
	);
	const result = runTask(
		async () => {
			validateActive(parentAbortSignal);
			validateActive(signal);
			const childBlockingPromises = /* @__PURE__ */ new Set();
			let result2;
			try {
				result2 = await taskExecutor({
					getState: api.getState,
					dispatch: api.dispatch,
					pause: createPause(signal),
					delay: createDelay(signal),
					signal,
					fork: createFork(signal, childBlockingPromises, api, onError),
				});
			} finally {
				await joinAll(childBlockingPromises);
			}
			validateActive(signal);
			return result2;
		},
		() => {
			unlinkFromParent();
			childAbortController.abort(taskCompleted);
		},
	);
	let unlistenParentAbort = noop;
	const exposedResult = catchRejection(
		new Promise((resolve, reject) => {
			const rejectWithParentReason = () => reject(new TaskAbortError(parentAbortSignal.reason));
			if (parentAbortSignal.aborted) {
				rejectWithParentReason();
				return;
			}
			unlistenParentAbort = addAbortSignalListener(parentAbortSignal, rejectWithParentReason);
			result.then(resolve);
		}).finally(() => {
			unlistenParentAbort();
			unlistenParentAbort = noop;
		}),
	);
	if (opts?.autoJoin) {
		const blocking = result.then((output) => {
			parentBlockingPromises.delete(blocking);
			if (output.status === "rejected")
				safelyNotifyError(onError, output.error, { raisedBy: "fork" });
		});
		parentBlockingPromises.add(blocking);
	}
	return {
		result: exposedResult,
		cancel() {
			childAbortController.abort(taskCancelled);
		},
	};
};
/** @line 1531 */
(i, o) => {
	at(i, "taskExecutor");
	let s = new AbortController(),
		{ signal: a } = s,
		c = rt(e, () => s.abort(e.reason)),
		l = io(
			async () => {
				(q(e), q(a));
				let m = new Set(),
					_;
				try {
					_ = await i({
						getState: n.getState,
						dispatch: n.dispatch,
						pause: ut(a),
						delay: kn(a),
						signal: a,
						fork: Cn(a, m, n, r),
					});
				} finally {
					await Mn(m);
				}
				return (q(a), _);
			},
			() => {
				(c(), s.abort(ro));
			},
		),
		f = te,
		p = Ee(
			new Promise((m, _) => {
				let g = () => _(new re(e.reason));
				if (e.aborted) {
					g();
					return;
				}
				((f = rt(e, g)), l.then(m));
			}).finally(() => {
				(f(), (f = te));
			}),
		);
	if (o?.autoJoin) {
		let m = l.then((_) => {
			(t.delete(m), _.status === "rejected" && ot(r, _.error, { raisedBy: "fork" }));
		});
		t.add(m);
	}
	return {
		result: p,
		cancel() {
			s.abort(no);
		},
	};
};
/** @line 1531 */
(i, o) => {
	tF(i, "taskExecutor");
	let l = new AbortController(),
		{ signal: a } = l,
		u = tK(e, () => l.abort(e.reason)),
		c = (async (e, t) => {
			try {
				return (await Promise.resolve(), { status: "ok", value: await e() });
			} catch (e) {
				return { status: e instanceof tL ? "cancelled" : "rejected", error: e };
			} finally {
				t?.();
			}
		})(
			async () => {
				let t;
				(tB(e), tB(a));
				let o = new Set();
				try {
					t = await i({
						getState: r.getState,
						dispatch: r.dispatch,
						pause: tq(a),
						delay: tX(a),
						signal: a,
						fork: tY(a, o, r, n),
					});
				} finally {
					await tQ(o);
				}
				return (tB(a), t);
			},
			() => {
				(u(), l.abort(tx));
			},
		),
		s = tW,
		f = tU(
			new Promise((t, r) => {
				let n = () => r(new tL(e.reason));
				e.aborted ? n() : ((s = tK(e, n)), c.then(t));
			}).finally(() => {
				(s(), (s = tW));
			}),
		);
	if (o?.autoJoin) {
		let e = c.then((r) => {
			(t.delete(e), "rejected" === r.status && t3(n, r.error, { raisedBy: "fork" }));
		});
		t.add(e);
	}
	return {
		result: f,
		cancel() {
			l.abort(tD);
		},
	};
};
/** @line 1536 */
async () => {
	validateActive(parentAbortSignal);
	validateActive(signal);
	const childBlockingPromises = /* @__PURE__ */ new Set();
	let result2;
	try {
		result2 = await taskExecutor({
			getState: api.getState,
			dispatch: api.dispatch,
			pause: createPause(signal),
			delay: createDelay(signal),
			signal,
			fork: createFork(signal, childBlockingPromises, api, onError),
		});
	} finally {
		await joinAll(childBlockingPromises);
	}
	validateActive(signal);
	return result2;
};
/** @line 1536 */
async () => {
	(q(e), q(a));
	let m = new Set(),
		_;
	try {
		_ = await i({
			getState: n.getState,
			dispatch: n.dispatch,
			pause: ut(a),
			delay: kn(a),
			signal: a,
			fork: Cn(a, m, n, r),
		});
	} finally {
		await Mn(m);
	}
	return (q(a), _);
};
/** @line 1536 */
async () => {
	let t;
	(tB(e), tB(a));
	let o = new Set();
	try {
		t = await i({
			getState: r.getState,
			dispatch: r.dispatch,
			pause: tq(a),
			delay: tX(a),
			signal: a,
			fork: tY(a, o, r, n),
		});
	} finally {
		await tQ(o);
	}
	return (tB(a), t);
};
/** @line 1560 */
(resolve, reject) => {
	const rejectWithParentReason = () => reject(new TaskAbortError(parentAbortSignal.reason));
	if (parentAbortSignal.aborted) {
		rejectWithParentReason();
		return;
	}
	unlistenParentAbort = addAbortSignalListener(parentAbortSignal, rejectWithParentReason);
	result.then(resolve);
};
/** @line 1560 */
(m, _) => {
	let g = () => _(new re(e.reason));
	if (e.aborted) {
		g();
		return;
	}
	((f = rt(e, g)), l.then(m));
};
/** @line 1560 */
(t, r) => {
	let n = () => r(new tL(e.reason));
	e.aborted ? n() : ((s = tK(e, n)), c.then(t));
};
/** @line 1587 */
(startListening, signal, action, getState) => {
	const take = async (predicate, timeoutOrOptions) => {
		validateActive(signal);
		const { timeout, checkCurrent = false } =
			typeof timeoutOrOptions === "number"
				? { timeout: timeoutOrOptions }
				: (timeoutOrOptions ?? {});
		let unsubscribe = noop;
		const promises = [
			new Promise((resolve, reject) => {
				if (checkCurrent) {
					const state = getState();
					if (predicate(action, state, state)) {
						resolve([action, state, state]);
						return;
					}
				}
				let stopListening = startListening({
					predicate,
					effect: (action2, listenerApi) => {
						listenerApi.unsubscribe();
						resolve([action2, listenerApi.getState(), listenerApi.getOriginalState()]);
					},
				});
				unsubscribe = () => {
					stopListening();
					reject();
				};
			}),
		];
		let timeoutId;
		if (timeout != null)
			promises.push(
				new Promise((resolve) => {
					timeoutId = setTimeout(resolve, timeout, null);
				}),
			);
		try {
			const output = await raceWithSignal(signal, Promise.race(promises));
			validateActive(signal);
			return output;
		} finally {
			clearTimeout(timeoutId);
			unsubscribe();
		}
	};
	return (predicate, timeoutOrOptions) => catchRejection(take(predicate, timeoutOrOptions));
};
/** @line 1587 */
(e, t, n, r) => {
	let i = async (o, s) => {
		q(t);
		let { timeout: a, checkCurrent: c = !1 } = typeof s == "number" ? { timeout: s } : (s ?? {}),
			l = te,
			f = [
				new Promise((m, _) => {
					if (c) {
						let h = r();
						if (o(n, h, h)) {
							m([n, h, h]);
							return;
						}
					}
					let g = e({
						predicate: o,
						effect: (h, u) => {
							(u.unsubscribe(), m([h, u.getState(), u.getOriginalState()]));
						},
					});
					l = () => {
						(g(), _());
					};
				}),
			],
			p;
		a != null &&
			f.push(
				new Promise((m) => {
					p = setTimeout(m, a, null);
				}),
			);
		try {
			let m = await Nn(t, Promise.race(f));
			return (q(t), m);
		} finally {
			(clearTimeout(p), l());
		}
	};
	return (o, s) => Ee(i(o, s));
};
/** @line 1588 */
async (predicate, timeoutOrOptions) => {
	validateActive(signal);
	const { timeout, checkCurrent = false } =
		typeof timeoutOrOptions === "number" ? { timeout: timeoutOrOptions } : (timeoutOrOptions ?? {});
	let unsubscribe = noop;
	const promises = [
		new Promise((resolve, reject) => {
			if (checkCurrent) {
				const state = getState();
				if (predicate(action, state, state)) {
					resolve([action, state, state]);
					return;
				}
			}
			let stopListening = startListening({
				predicate,
				effect: (action2, listenerApi) => {
					listenerApi.unsubscribe();
					resolve([action2, listenerApi.getState(), listenerApi.getOriginalState()]);
				},
			});
			unsubscribe = () => {
				stopListening();
				reject();
			};
		}),
	];
	let timeoutId;
	if (timeout != null)
		promises.push(
			new Promise((resolve) => {
				timeoutId = setTimeout(resolve, timeout, null);
			}),
		);
	try {
		const output = await raceWithSignal(signal, Promise.race(promises));
		validateActive(signal);
		return output;
	} finally {
		clearTimeout(timeoutId);
		unsubscribe();
	}
};
/** @line 1588 */
async (o, s) => {
	q(t);
	let { timeout: a, checkCurrent: c = !1 } = typeof s == "number" ? { timeout: s } : (s ?? {}),
		l = te,
		f = [
			new Promise((m, _) => {
				if (c) {
					let h = r();
					if (o(n, h, h)) {
						m([n, h, h]);
						return;
					}
				}
				let g = e({
					predicate: o,
					effect: (h, u) => {
						(u.unsubscribe(), m([h, u.getState(), u.getOriginalState()]));
					},
				});
				l = () => {
					(g(), _());
				};
			}),
		],
		p;
	a != null &&
		f.push(
			new Promise((m) => {
				p = setTimeout(m, a, null);
			}),
		);
	try {
		let m = await Nn(t, Promise.race(f));
		return (q(t), m);
	} finally {
		(clearTimeout(p), l());
	}
};
/** @line 1588 */
async (e, r) => {
	let n;
	tB(f);
	let { timeout: i, checkCurrent: o = !1 } = "number" == typeof r ? { timeout: r } : (r ?? {}),
		l = tW,
		u = [
			new Promise((r, n) => {
				if (o) {
					let n = c();
					if (e(t, n, n)) return void r([t, n, n]);
				}
				let i = a({
					predicate: e,
					effect: (e, t) => {
						(t.unsubscribe(), r([e, t.getState(), t.getOriginalState()]));
					},
				});
				l = () => {
					(i(), n());
				};
			}),
		];
	null != i &&
		u.push(
			new Promise((e) => {
				n = setTimeout(e, i, null);
			}),
		);
	try {
		let e = await tV(f, Promise.race(u));
		return (tB(f), e);
	} finally {
		(clearTimeout(n), l());
	}
};
/** @line 1592 */
(resolve, reject) => {
	if (checkCurrent) {
		const state = getState();
		if (predicate(action, state, state)) {
			resolve([action, state, state]);
			return;
		}
	}
	let stopListening = startListening({
		predicate,
		effect: (action2, listenerApi) => {
			listenerApi.unsubscribe();
			resolve([action2, listenerApi.getState(), listenerApi.getOriginalState()]);
		},
	});
	unsubscribe = () => {
		stopListening();
		reject();
	};
};
/** @line 1592 */
(m, _) => {
	if (c) {
		let h = r();
		if (o(n, h, h)) {
			m([n, h, h]);
			return;
		}
	}
	let g = e({
		predicate: o,
		effect: (h, u) => {
			(u.unsubscribe(), m([h, u.getState(), u.getOriginalState()]));
		},
	});
	l = () => {
		(g(), _());
	};
};
/** @line 1592 */
(r, n) => {
	if (o) {
		let n = c();
		if (e(t, n, n)) return void r([t, n, n]);
	}
	let i = a({
		predicate: e,
		effect: (e, t) => {
			(t.unsubscribe(), r([e, t.getState(), t.getOriginalState()]));
		},
	});
	l = () => {
		(i(), n());
	};
};
/** @line 1635 */
(options) => {
	let { type, actionCreator, matcher, predicate, effect } = options;
	if (type) predicate = createAction(type).match;
	else if (actionCreator) {
		type = actionCreator.type;
		predicate = actionCreator.match;
	} else if (matcher) predicate = matcher;
	else if (!predicate)
		throw new Error(
			true
				? formatProdErrorMessage2(21)
				: "Creating or removing a listener requires one of the known fields for matching an action",
		);
	assertFunction(effect, "options.listener");
	return {
		predicate,
		type,
		effect,
	};
};
/** @line 1635 */
(e) => {
	let { type: t, actionCreator: n, matcher: r, predicate: i, effect: o } = e;
	if (t) i = T(t).match;
	else if (n) ((t = n.type), (i = n.match));
	else if (r) i = r;
	else if (!i) throw new Error(D(21));
	return (at(o, "options.listener"), { predicate: i, type: t, effect: o });
};
/** @line 1635 */
(e) => {
	let { type: t, actionCreator: r, matcher: n, predicate: i, effect: o } = e;
	if (t) i = eJ(t).match;
	else if (r) ((t = r.type), (i = r.match));
	else if (n) i = n;
	else if (!i) throw Error(rl(21));
	return (tF(o, "options.listener"), { predicate: i, type: t, effect: o });
};
/** @line 1650 */
(options) => {
	const { type, predicate, effect } = getListenerEntryPropsFrom(options);
	return {
		id: nanoid(),
		effect,
		type,
		predicate,
		pending: /* @__PURE__ */ new Set(),
		unsubscribe: () => {
			throw new Error(true ? formatProdErrorMessage2(22) : "Unsubscribe not initialized");
		},
	};
};
/** @line 1650 */
(e) => {
	let { type: t, predicate: n, effect: r } = Dn(e);
	return {
		id: be(),
		effect: r,
		type: t,
		predicate: n,
		pending: new Set(),
		unsubscribe: () => {
			throw new Error(D(22));
		},
	};
};
/** @line 1650 */
(e) => {
	let { type: t, predicate: r, effect: n } = tZ(e);
	return {
		id: td(),
		effect: n,
		type: t,
		predicate: r,
		pending: new Set(),
		unsubscribe: () => {
			throw Error(rl(22));
		},
	};
};
/** @line 1663 */
(listenerMap, options) => {
	const { type, effect, predicate } = getListenerEntryPropsFrom(options);
	return Array.from(listenerMap.values()).find((entry) => {
		return (
			(typeof type === "string" ? entry.type === type : entry.predicate === predicate) &&
			entry.effect === effect
		);
	});
};
/** @line 1663 */
(e, t) => {
	let { type: n, effect: r, predicate: i } = Dn(t);
	return Array.from(e.values()).find(
		(o) => (typeof n == "string" ? o.type === n : o.predicate === i) && o.effect === r,
	);
};
/** @line 1663 */
(e, t) => {
	let { type: r, effect: n, predicate: i } = tZ(t);
	return Array.from(e.values()).find(
		(e) => ("string" == typeof r ? e.type === r : e.predicate === i) && e.effect === n,
	);
};
/** @line 1690 */
(middlewareOptions = {}) => {
	const listenerMap = /* @__PURE__ */ new Map();
	const executingControllers = /* @__PURE__ */ new Set();
	const { extra, onError = defaultErrorHandler } = middlewareOptions;
	assertFunction(onError, "onError");
	let snapshot;
	const getSnapshot = () => {
		if (!snapshot) {
			const entries = Array.from(listenerMap.values());
			const types = /* @__PURE__ */ new Set();
			let anyType = false;
			for (const entry of entries)
				if (typeof entry.type === "string") types.add(entry.type);
				else anyType = true;
			snapshot = {
				entries,
				types,
				anyType,
			};
		}
		return snapshot;
	};
	const addToListenerMap = (entry) => {
		if (!listenerMap.has(entry.id)) {
			listenerMap.set(entry.id, entry);
			snapshot = void 0;
		}
	};
	const insertEntry = (entry) => {
		entry.unsubscribe = () => {
			if (listenerMap.delete(entry.id)) snapshot = void 0;
		};
		addToListenerMap(entry);
		return (cancelOptions) => unsubscribeEntry(entry, cancelOptions);
	};
	const startListening = (options) => {
		const entry = findListenerEntry(listenerMap, options) ?? createListenerEntry(options);
		return insertEntry(entry);
	};
	assign(startListening, { withTypes: () => startListening });
	const stopListening = (options) => {
		const entry = findListenerEntry(listenerMap, options);
		if (entry) unsubscribeEntry(entry, options);
		return !!entry;
	};
	assign(stopListening, { withTypes: () => stopListening });
	const notifyListener = async (entry, action, api, getOriginalState) => {
		const internalTaskController = new AbortController();
		const { signal } = internalTaskController;
		const take = createTakePattern(startListening, signal, action, api.getState);
		const autoJoinPromises = /* @__PURE__ */ new Set();
		try {
			entry.pending.add(internalTaskController);
			executingControllers.add(internalTaskController);
			await entry.effect(
				action,
				assign({}, api, {
					getOriginalState,
					condition: (predicate, timeoutOrOptions) =>
						take(predicate, timeoutOrOptions).then(Boolean),
					take,
					delay: createDelay(signal),
					pause: createPause(signal),
					extra,
					signal,
					fork: createFork(signal, autoJoinPromises, api, onError),
					unsubscribe: entry.unsubscribe,
					subscribe: () => {
						addToListenerMap(entry);
					},
					cancelActiveListeners: () => {
						entry.pending.forEach((controller, _, set2) => {
							if (controller !== internalTaskController) {
								controller.abort(listenerCancelled);
								set2.delete(controller);
							}
						});
					},
					cancel: () => {
						internalTaskController.abort(listenerCancelled);
						entry.pending.delete(internalTaskController);
					},
					throwIfCancelled: () => {
						validateActive(signal);
					},
				}),
			);
		} catch (listenerError) {
			if (!(listenerError instanceof TaskAbortError))
				safelyNotifyError(onError, listenerError, { raisedBy: "effect" });
		} finally {
			await joinAll(autoJoinPromises);
			internalTaskController.abort(listenerCompleted);
			executingControllers.delete(internalTaskController);
			entry.pending.delete(internalTaskController);
		}
	};
	const clearListenerMiddleware = () => {
		executingControllers.forEach((controller) => {
			controller.abort(listenerCancelled);
		});
		listenerMap.clear();
		snapshot = void 0;
	};
	const middleware = (api) => (next) => (action) => {
		if (!isAction(action)) return next(action);
		if (addListener.match(action)) return startListening(action.payload);
		if (clearAllListeners.match(action)) {
			clearListenerMiddleware();
			return;
		}
		if (removeListener.match(action)) return stopListening(action.payload);
		let originalState = api.getState();
		const getOriginalState = () => {
			if (originalState === INTERNAL_NIL_TOKEN)
				throw new Error(
					true
						? formatProdErrorMessage2(23)
						: `${alm}: getOriginalState can only be called synchronously`,
				);
			return originalState;
		};
		let result;
		try {
			result = next(action);
			const { entries, types, anyType } = getSnapshot();
			if (anyType || types.has(action.type)) {
				const currentState = api.getState();
				for (const entry of entries) {
					if (typeof entry.type === "string" && entry.type !== action.type) continue;
					let runListener = false;
					try {
						runListener = entry.predicate(action, currentState, originalState);
					} catch (predicateError) {
						safelyNotifyError(onError, predicateError, { raisedBy: "predicate" });
					}
					if (!runListener) continue;
					notifyListener(entry, action, api, getOriginalState);
				}
			}
		} finally {
			originalState = INTERNAL_NIL_TOKEN;
		}
		return result;
	};
	return {
		middleware,
		startListening,
		stopListening,
		clearListeners: clearListenerMiddleware,
	};
};
/** @line 1690 */
(e = {}) => {
	let t = new Map(),
		n = new Set(),
		{ extra: r, onError: i = co } = e;
	at(i, "onError");
	let o,
		s = () => {
			if (!o) {
				let g = Array.from(t.values()),
					h = new Set(),
					u = !1;
				for (let d of g) typeof d.type == "string" ? h.add(d.type) : (u = !0);
				o = { entries: g, types: h, anyType: u };
			}
			return o;
		},
		a = (g) => {
			t.has(g.id) || (t.set(g.id, g), (o = void 0));
		},
		c = (g) => (
			(g.unsubscribe = () => {
				t.delete(g.id) && (o = void 0);
			}),
			a(g),
			(h) => Qt(g, h)
		),
		l = (g) => {
			let h = Jt(t, g) ?? An(g);
			return c(h);
		};
	ee(l, { withTypes: () => l });
	let f = (g) => {
		let h = Jt(t, g);
		return (h && Qt(h, g), !!h);
	};
	ee(f, { withTypes: () => f });
	let p = async (g, h, u, d) => {
			let b = new AbortController(),
				{ signal: y } = b,
				w = so(l, y, h, u.getState),
				E = new Set();
			try {
				(g.pending.add(b),
					n.add(b),
					await g.effect(
						h,
						ee({}, u, {
							getOriginalState: d,
							condition: (v, O) => w(v, O).then(Boolean),
							take: w,
							delay: kn(y),
							pause: ut(y),
							extra: r,
							signal: y,
							fork: Cn(y, E, u, i),
							unsubscribe: g.unsubscribe,
							subscribe: () => {
								a(g);
							},
							cancelActiveListeners: () => {
								g.pending.forEach((v, O, S) => {
									v !== b && (v.abort(ze), S.delete(v));
								});
							},
							cancel: () => {
								(b.abort(ze), g.pending.delete(b));
							},
							throwIfCancelled: () => {
								q(y);
							},
						}),
					));
			} catch (v) {
				v instanceof re || ot(i, v, { raisedBy: "effect" });
			} finally {
				(await Mn(E), b.abort(oo), n.delete(b), g.pending.delete(b));
			}
		},
		m = () => {
			(n.forEach((g) => {
				g.abort(ze);
			}),
				t.clear(),
				(o = void 0));
		};
	return {
		middleware: (g) => (h) => (u) => {
			if (!ce(u)) return h(u);
			if (lt.match(u)) return l(u.payload);
			if (In.match(u)) {
				m();
				return;
			}
			if (dt.match(u)) return f(u.payload);
			let d = g.getState(),
				b = () => {
					if (d === Xt) throw new Error(D(23));
					return d;
				},
				y;
			try {
				y = h(u);
				let { entries: w, types: E, anyType: v } = s();
				if (v || E.has(u.type)) {
					let O = g.getState();
					for (let S of w) {
						if (typeof S.type == "string" && S.type !== u.type) continue;
						let V = !1;
						try {
							V = S.predicate(u, O, d);
						} catch (F) {
							ot(i, F, { raisedBy: "predicate" });
						}
						V && p(S, u, g, b);
					}
				}
			} finally {
				d = Xt;
			}
			return y;
		},
		startListening: l,
		stopListening: f,
		clearListeners: m,
	};
};
/** @line 1690 */
(e = {}) => {
	let t,
		r = new Map(),
		n = new Set(),
		{ extra: i, onError: o = t7 } = e;
	tF(o, "onError");
	let l = (e) => {
			r.has(e.id) || (r.set(e.id, e), (t = void 0));
		},
		a = (e) => {
			var n;
			return (
				((n = t1(r, e) ?? t0(e)).unsubscribe = () => {
					r.delete(n.id) && (t = void 0);
				}),
				l(n),
				(e) => t2(n, e)
			);
		};
	tH(a, { withTypes: () => a });
	let u = (e) => {
		let t = t1(r, e);
		return (t && t2(t, e), !!t);
	};
	tH(u, { withTypes: () => u });
	let c = async (e, t, r, u) => {
			var c;
			let s = new AbortController(),
				{ signal: f } = s,
				d =
					((c = r.getState),
					(e, r) =>
						tU(
							(async (e, r) => {
								let n;
								tB(f);
								let { timeout: i, checkCurrent: o = !1 } =
										"number" == typeof r ? { timeout: r } : (r ?? {}),
									l = tW,
									u = [
										new Promise((r, n) => {
											if (o) {
												let n = c();
												if (e(t, n, n)) return void r([t, n, n]);
											}
											let i = a({
												predicate: e,
												effect: (e, t) => {
													(t.unsubscribe(), r([e, t.getState(), t.getOriginalState()]));
												},
											});
											l = () => {
												(i(), n());
											};
										}),
									];
								null != i &&
									u.push(
										new Promise((e) => {
											n = setTimeout(e, i, null);
										}),
									);
								try {
									let e = await tV(f, Promise.race(u));
									return (tB(f), e);
								} finally {
									(clearTimeout(n), l());
								}
							})(e, r),
						)),
				p = new Set();
			try {
				(e.pending.add(s),
					n.add(s),
					await e.effect(
						t,
						tH({}, r, {
							getOriginalState: u,
							condition: (e, t) => d(e, t).then(Boolean),
							take: d,
							delay: tX(f),
							pause: tq(f),
							extra: i,
							signal: f,
							fork: tY(f, p, r, o),
							unsubscribe: e.unsubscribe,
							subscribe: () => {
								l(e);
							},
							cancelActiveListeners: () => {
								e.pending.forEach((e, t, r) => {
									e !== s && (e.abort(tN), r.delete(e));
								});
							},
							cancel: () => {
								(s.abort(tN), e.pending.delete(s));
							},
							throwIfCancelled: () => {
								tB(f);
							},
						}),
					));
			} catch (e) {
				e instanceof tL || t3(o, e, { raisedBy: "effect" });
			} finally {
				(await tQ(p), s.abort(t$), n.delete(s), e.pending.delete(s));
			}
		},
		s = () => {
			(n.forEach((e) => {
				e.abort(tN);
			}),
				r.clear(),
				(t = void 0));
		};
	return {
		middleware: (e) => (n) => (i) => {
			let l;
			if (!b(i)) return n(i);
			if (t6.match(i)) return a(i.payload);
			if (t4.match(i)) return void s();
			if (t5.match(i)) return u(i.payload);
			let f = e.getState(),
				d = () => {
					if (f === tG) throw Error(rl(23));
					return f;
				};
			try {
				l = n(i);
				let {
					entries: a,
					types: u,
					anyType: s,
				} = (() => {
					if (!t) {
						let e = Array.from(r.values()),
							n = new Set(),
							i = !1;
						for (let t of e) "string" == typeof t.type ? n.add(t.type) : (i = !0);
						t = { entries: e, types: n, anyType: i };
					}
					return t;
				})();
				if (s || u.has(i.type)) {
					let t = e.getState();
					for (let r of a) {
						if ("string" == typeof r.type && r.type !== i.type) continue;
						let n = !1;
						try {
							n = r.predicate(i, t, f);
						} catch (e) {
							t3(o, e, { raisedBy: "predicate" });
						}
						n && c(r, i, e, d);
					}
				}
			} finally {
				f = tG;
			}
			return l;
		},
		startListening: a,
		stopListening: u,
		clearListeners: s,
	};
};
/** @line 1696 */
() => {
	if (!snapshot) {
		const entries = Array.from(listenerMap.values());
		const types = /* @__PURE__ */ new Set();
		let anyType = false;
		for (const entry of entries)
			if (typeof entry.type === "string") types.add(entry.type);
			else anyType = true;
		snapshot = {
			entries,
			types,
			anyType,
		};
	}
	return snapshot;
};
/** @line 1696 */
() => {
	if (!o) {
		let g = Array.from(t.values()),
			h = new Set(),
			u = !1;
		for (let d of g) typeof d.type == "string" ? h.add(d.type) : (u = !0);
		o = { entries: g, types: h, anyType: u };
	}
	return o;
};
/** @line 1696 */
() => {
	if (!t) {
		let e = Array.from(r.values()),
			n = new Set(),
			i = !1;
		for (let t of e) "string" == typeof t.type ? n.add(t.type) : (i = !0);
		t = { entries: e, types: n, anyType: i };
	}
	return t;
};
/** @line 1717 */
(entry) => {
	entry.unsubscribe = () => {
		if (listenerMap.delete(entry.id)) snapshot = void 0;
	};
	addToListenerMap(entry);
	return (cancelOptions) => unsubscribeEntry(entry, cancelOptions);
};
/** @line 1717 */
(g) => (
	(g.unsubscribe = () => {
		t.delete(g.id) && (o = void 0);
	}),
	a(g),
	(h) => Qt(g, h)
);
/** @line 1724 */
(e) => {
	var n;
	return (
		((n = t1(r, e) ?? t0(e)).unsubscribe = () => {
			r.delete(n.id) && (t = void 0);
		}),
		l(n),
		(e) => t2(n, e)
	);
};
/** @line 1735 */
async (entry, action, api, getOriginalState) => {
	const internalTaskController = new AbortController();
	const { signal } = internalTaskController;
	const take = createTakePattern(startListening, signal, action, api.getState);
	const autoJoinPromises = /* @__PURE__ */ new Set();
	try {
		entry.pending.add(internalTaskController);
		executingControllers.add(internalTaskController);
		await entry.effect(
			action,
			assign({}, api, {
				getOriginalState,
				condition: (predicate, timeoutOrOptions) => take(predicate, timeoutOrOptions).then(Boolean),
				take,
				delay: createDelay(signal),
				pause: createPause(signal),
				extra,
				signal,
				fork: createFork(signal, autoJoinPromises, api, onError),
				unsubscribe: entry.unsubscribe,
				subscribe: () => {
					addToListenerMap(entry);
				},
				cancelActiveListeners: () => {
					entry.pending.forEach((controller, _, set2) => {
						if (controller !== internalTaskController) {
							controller.abort(listenerCancelled);
							set2.delete(controller);
						}
					});
				},
				cancel: () => {
					internalTaskController.abort(listenerCancelled);
					entry.pending.delete(internalTaskController);
				},
				throwIfCancelled: () => {
					validateActive(signal);
				},
			}),
		);
	} catch (listenerError) {
		if (!(listenerError instanceof TaskAbortError))
			safelyNotifyError(onError, listenerError, { raisedBy: "effect" });
	} finally {
		await joinAll(autoJoinPromises);
		internalTaskController.abort(listenerCompleted);
		executingControllers.delete(internalTaskController);
		entry.pending.delete(internalTaskController);
	}
};
/** @line 1735 */
async (g, h, u, d) => {
	let b = new AbortController(),
		{ signal: y } = b,
		w = so(l, y, h, u.getState),
		E = new Set();
	try {
		(g.pending.add(b),
			n.add(b),
			await g.effect(
				h,
				ee({}, u, {
					getOriginalState: d,
					condition: (v, O) => w(v, O).then(Boolean),
					take: w,
					delay: kn(y),
					pause: ut(y),
					extra: r,
					signal: y,
					fork: Cn(y, E, u, i),
					unsubscribe: g.unsubscribe,
					subscribe: () => {
						a(g);
					},
					cancelActiveListeners: () => {
						g.pending.forEach((v, O, S) => {
							v !== b && (v.abort(ze), S.delete(v));
						});
					},
					cancel: () => {
						(b.abort(ze), g.pending.delete(b));
					},
					throwIfCancelled: () => {
						q(y);
					},
				}),
			));
	} catch (v) {
		v instanceof re || ot(i, v, { raisedBy: "effect" });
	} finally {
		(await Mn(E), b.abort(oo), n.delete(b), g.pending.delete(b));
	}
};
/** @line 1735 */
async (e, t, r, u) => {
	var c;
	let s = new AbortController(),
		{ signal: f } = s,
		d =
			((c = r.getState),
			(e, r) =>
				tU(
					(async (e, r) => {
						let n;
						tB(f);
						let { timeout: i, checkCurrent: o = !1 } =
								"number" == typeof r ? { timeout: r } : (r ?? {}),
							l = tW,
							u = [
								new Promise((r, n) => {
									if (o) {
										let n = c();
										if (e(t, n, n)) return void r([t, n, n]);
									}
									let i = a({
										predicate: e,
										effect: (e, t) => {
											(t.unsubscribe(), r([e, t.getState(), t.getOriginalState()]));
										},
									});
									l = () => {
										(i(), n());
									};
								}),
							];
						null != i &&
							u.push(
								new Promise((e) => {
									n = setTimeout(e, i, null);
								}),
							);
						try {
							let e = await tV(f, Promise.race(u));
							return (tB(f), e);
						} finally {
							(clearTimeout(n), l());
						}
					})(e, r),
				)),
		p = new Set();
	try {
		(e.pending.add(s),
			n.add(s),
			await e.effect(
				t,
				tH({}, r, {
					getOriginalState: u,
					condition: (e, t) => d(e, t).then(Boolean),
					take: d,
					delay: tX(f),
					pause: tq(f),
					extra: i,
					signal: f,
					fork: tY(f, p, r, o),
					unsubscribe: e.unsubscribe,
					subscribe: () => {
						l(e);
					},
					cancelActiveListeners: () => {
						e.pending.forEach((e, t, r) => {
							e !== s && (e.abort(tN), r.delete(e));
						});
					},
					cancel: () => {
						(s.abort(tN), e.pending.delete(s));
					},
					throwIfCancelled: () => {
						tB(f);
					},
				}),
			));
	} catch (e) {
		e instanceof tL || t3(o, e, { raisedBy: "effect" });
	} finally {
		(await tQ(p), s.abort(t$), n.delete(s), e.pending.delete(s));
	}
};
/** @line 1756 */
() => {
	entry.pending.forEach((controller, _, set2) => {
		if (controller !== internalTaskController) {
			controller.abort(listenerCancelled);
			set2.delete(controller);
		}
	});
};
/** @line 1756 */
() => {
	g.pending.forEach((v, O, S) => {
		v !== b && (v.abort(ze), S.delete(v));
	});
};
/** @line 1788 */
(api) => (next) => (action) => {
	if (!isAction(action)) return next(action);
	if (addListener.match(action)) return startListening(action.payload);
	if (clearAllListeners.match(action)) {
		clearListenerMiddleware();
		return;
	}
	if (removeListener.match(action)) return stopListening(action.payload);
	let originalState = api.getState();
	const getOriginalState = () => {
		if (originalState === INTERNAL_NIL_TOKEN)
			throw new Error(
				true
					? formatProdErrorMessage2(23)
					: `${alm}: getOriginalState can only be called synchronously`,
			);
		return originalState;
	};
	let result;
	try {
		result = next(action);
		const { entries, types, anyType } = getSnapshot();
		if (anyType || types.has(action.type)) {
			const currentState = api.getState();
			for (const entry of entries) {
				if (typeof entry.type === "string" && entry.type !== action.type) continue;
				let runListener = false;
				try {
					runListener = entry.predicate(action, currentState, originalState);
				} catch (predicateError) {
					safelyNotifyError(onError, predicateError, { raisedBy: "predicate" });
				}
				if (!runListener) continue;
				notifyListener(entry, action, api, getOriginalState);
			}
		}
	} finally {
		originalState = INTERNAL_NIL_TOKEN;
	}
	return result;
};
/** @line 1788 */
(g) => (h) => (u) => {
	if (!ce(u)) return h(u);
	if (lt.match(u)) return l(u.payload);
	if (In.match(u)) {
		m();
		return;
	}
	if (dt.match(u)) return f(u.payload);
	let d = g.getState(),
		b = () => {
			if (d === Xt) throw new Error(D(23));
			return d;
		},
		y;
	try {
		y = h(u);
		let { entries: w, types: E, anyType: v } = s();
		if (v || E.has(u.type)) {
			let O = g.getState();
			for (let S of w) {
				if (typeof S.type == "string" && S.type !== u.type) continue;
				let V = !1;
				try {
					V = S.predicate(u, O, d);
				} catch (F) {
					ot(i, F, { raisedBy: "predicate" });
				}
				V && p(S, u, g, b);
			}
		}
	} finally {
		d = Xt;
	}
	return y;
};
/** @line 1788 */
(e) => (n) => (i) => {
	let l;
	if (!b(i)) return n(i);
	if (t6.match(i)) return a(i.payload);
	if (t4.match(i)) return void s();
	if (t5.match(i)) return u(i.payload);
	let f = e.getState(),
		d = () => {
			if (f === tG) throw Error(rl(23));
			return f;
		};
	try {
		l = n(i);
		let {
			entries: a,
			types: u,
			anyType: s,
		} = (() => {
			if (!t) {
				let e = Array.from(r.values()),
					n = new Set(),
					i = !1;
				for (let t of e) "string" == typeof t.type ? n.add(t.type) : (i = !0);
				t = { entries: e, types: n, anyType: i };
			}
			return t;
		})();
		if (s || u.has(i.type)) {
			let t = e.getState();
			for (let r of a) {
				if ("string" == typeof r.type && r.type !== i.type) continue;
				let n = !1;
				try {
					n = r.predicate(i, t, f);
				} catch (e) {
					t3(o, e, { raisedBy: "predicate" });
				}
				n && c(r, i, e, d);
			}
		}
	} finally {
		f = tG;
	}
	return l;
};
/** @line 1788 */
(next) => (action) => {
	if (!isAction(action)) return next(action);
	if (addListener.match(action)) return startListening(action.payload);
	if (clearAllListeners.match(action)) {
		clearListenerMiddleware();
		return;
	}
	if (removeListener.match(action)) return stopListening(action.payload);
	let originalState = api.getState();
	const getOriginalState = () => {
		if (originalState === INTERNAL_NIL_TOKEN)
			throw new Error(
				true
					? formatProdErrorMessage2(23)
					: `${alm}: getOriginalState can only be called synchronously`,
			);
		return originalState;
	};
	let result;
	try {
		result = next(action);
		const { entries, types, anyType } = getSnapshot();
		if (anyType || types.has(action.type)) {
			const currentState = api.getState();
			for (const entry of entries) {
				if (typeof entry.type === "string" && entry.type !== action.type) continue;
				let runListener = false;
				try {
					runListener = entry.predicate(action, currentState, originalState);
				} catch (predicateError) {
					safelyNotifyError(onError, predicateError, { raisedBy: "predicate" });
				}
				if (!runListener) continue;
				notifyListener(entry, action, api, getOriginalState);
			}
		}
	} finally {
		originalState = INTERNAL_NIL_TOKEN;
	}
	return result;
};
/** @line 1788 */
(h) => (u) => {
	if (!ce(u)) return h(u);
	if (lt.match(u)) return l(u.payload);
	if (In.match(u)) {
		m();
		return;
	}
	if (dt.match(u)) return f(u.payload);
	let d = g.getState(),
		b = () => {
			if (d === Xt) throw new Error(D(23));
			return d;
		},
		y;
	try {
		y = h(u);
		let { entries: w, types: E, anyType: v } = s();
		if (v || E.has(u.type)) {
			let O = g.getState();
			for (let S of w) {
				if (typeof S.type == "string" && S.type !== u.type) continue;
				let V = !1;
				try {
					V = S.predicate(u, O, d);
				} catch (F) {
					ot(i, F, { raisedBy: "predicate" });
				}
				V && p(S, u, g, b);
			}
		}
	} finally {
		d = Xt;
	}
	return y;
};
/** @line 1788 */
(n) => (i) => {
	let l;
	if (!b(i)) return n(i);
	if (t6.match(i)) return a(i.payload);
	if (t4.match(i)) return void s();
	if (t5.match(i)) return u(i.payload);
	let f = e.getState(),
		d = () => {
			if (f === tG) throw Error(rl(23));
			return f;
		};
	try {
		l = n(i);
		let {
			entries: a,
			types: u,
			anyType: s,
		} = (() => {
			if (!t) {
				let e = Array.from(r.values()),
					n = new Set(),
					i = !1;
				for (let t of e) "string" == typeof t.type ? n.add(t.type) : (i = !0);
				t = { entries: e, types: n, anyType: i };
			}
			return t;
		})();
		if (s || u.has(i.type)) {
			let t = e.getState();
			for (let r of a) {
				if ("string" == typeof r.type && r.type !== i.type) continue;
				let n = !1;
				try {
					n = r.predicate(i, t, f);
				} catch (e) {
					t3(o, e, { raisedBy: "predicate" });
				}
				n && c(r, i, e, d);
			}
		}
	} finally {
		f = tG;
	}
	return l;
};
/** @line 1788 */
(action) => {
	if (!isAction(action)) return next(action);
	if (addListener.match(action)) return startListening(action.payload);
	if (clearAllListeners.match(action)) {
		clearListenerMiddleware();
		return;
	}
	if (removeListener.match(action)) return stopListening(action.payload);
	let originalState = api.getState();
	const getOriginalState = () => {
		if (originalState === INTERNAL_NIL_TOKEN)
			throw new Error(
				true
					? formatProdErrorMessage2(23)
					: `${alm}: getOriginalState can only be called synchronously`,
			);
		return originalState;
	};
	let result;
	try {
		result = next(action);
		const { entries, types, anyType } = getSnapshot();
		if (anyType || types.has(action.type)) {
			const currentState = api.getState();
			for (const entry of entries) {
				if (typeof entry.type === "string" && entry.type !== action.type) continue;
				let runListener = false;
				try {
					runListener = entry.predicate(action, currentState, originalState);
				} catch (predicateError) {
					safelyNotifyError(onError, predicateError, { raisedBy: "predicate" });
				}
				if (!runListener) continue;
				notifyListener(entry, action, api, getOriginalState);
			}
		}
	} finally {
		originalState = INTERNAL_NIL_TOKEN;
	}
	return result;
};
/** @line 1788 */
(u) => {
	if (!ce(u)) return h(u);
	if (lt.match(u)) return l(u.payload);
	if (In.match(u)) {
		m();
		return;
	}
	if (dt.match(u)) return f(u.payload);
	let d = g.getState(),
		b = () => {
			if (d === Xt) throw new Error(D(23));
			return d;
		},
		y;
	try {
		y = h(u);
		let { entries: w, types: E, anyType: v } = s();
		if (v || E.has(u.type)) {
			let O = g.getState();
			for (let S of w) {
				if (typeof S.type == "string" && S.type !== u.type) continue;
				let V = !1;
				try {
					V = S.predicate(u, O, d);
				} catch (F) {
					ot(i, F, { raisedBy: "predicate" });
				}
				V && p(S, u, g, b);
			}
		}
	} finally {
		d = Xt;
	}
	return y;
};
/** @line 1788 */
(i) => {
	let l;
	if (!b(i)) return n(i);
	if (t6.match(i)) return a(i.payload);
	if (t4.match(i)) return void s();
	if (t5.match(i)) return u(i.payload);
	let f = e.getState(),
		d = () => {
			if (f === tG) throw Error(rl(23));
			return f;
		};
	try {
		l = n(i);
		let {
			entries: a,
			types: u,
			anyType: s,
		} = (() => {
			if (!t) {
				let e = Array.from(r.values()),
					n = new Set(),
					i = !1;
				for (let t of e) "string" == typeof t.type ? n.add(t.type) : (i = !0);
				t = { entries: e, types: n, anyType: i };
			}
			return t;
		})();
		if (s || u.has(i.type)) {
			let t = e.getState();
			for (let r of a) {
				if ("string" == typeof r.type && r.type !== i.type) continue;
				let n = !1;
				try {
					n = r.predicate(i, t, f);
				} catch (e) {
					t3(o, e, { raisedBy: "predicate" });
				}
				n && c(r, i, e, d);
			}
		}
	} finally {
		f = tG;
	}
	return l;
};
/** @line 1838 */
() => {
	const instanceId = nanoid();
	const middlewareMap = /* @__PURE__ */ new Map();
	let middlewareVersion = 0;
	const withMiddleware = Object.assign(
		createAction("dynamicMiddleware/add", (...middlewares) => ({
			payload: middlewares,
			meta: { instanceId },
		})),
		{ withTypes: () => withMiddleware },
	);
	const addMiddleware = Object.assign(
		function addMiddleware2(...middlewares) {
			const previousSize = middlewareMap.size;
			middlewares.forEach((middleware2) => {
				getOrInsertComputed(middlewareMap, middleware2, createMiddlewareEntry);
			});
			if (middlewareMap.size !== previousSize) middlewareVersion++;
		},
		{ withTypes: () => addMiddleware },
	);
	const getFinalMiddleware = (api) => {
		const appliedMiddleware = Array.from(middlewareMap.values()).map((entry) =>
			getOrInsertComputed(entry.applied, api, entry.middleware),
		);
		return compose(...appliedMiddleware);
	};
	const isWithMiddleware = isAllOf(withMiddleware, matchInstance(instanceId));
	const middleware = (api) => (next) => {
		let appliedVersion = -1;
		let dispatch = next;
		return (action) => {
			if (isWithMiddleware(action)) {
				addMiddleware(...action.payload);
				return api.dispatch;
			}
			if (appliedVersion !== middlewareVersion) {
				dispatch = getFinalMiddleware(api)(next);
				appliedVersion = middlewareVersion;
			}
			return dispatch(action);
		};
	};
	return {
		middleware,
		addMiddleware,
		withMiddleware,
		instanceId,
	};
};
/** @line 1838 */
() => {
	let e = be(),
		t = new Map(),
		n = 0,
		r = Object.assign(
			T("dynamicMiddleware/add", (...c) => ({ payload: c, meta: { instanceId: e } })),
			{ withTypes: () => r },
		),
		i = Object.assign(
			function (...l) {
				let f = t.size;
				(l.forEach((p) => {
					B(t, p, uo);
				}),
					t.size !== f && n++);
			},
			{ withTypes: () => i },
		),
		o = (c) => {
			let l = Array.from(t.values()).map((f) => B(f.applied, c, f.middleware));
			return L(...l);
		},
		s = Ve(r, lo(e));
	return {
		middleware: (c) => (l) => {
			let f = -1,
				p = l;
			return (m) =>
				s(m) ? (i(...m.payload), c.dispatch) : (f !== n && ((p = o(c)(l)), (f = n)), p(m));
		},
		addMiddleware: i,
		withMiddleware: r,
		instanceId: e,
	};
};
/** @line 1838 */
() => {
	let e = td(),
		t = new Map(),
		r = 0,
		n = Object.assign(
			eJ("dynamicMiddleware/add", (...t) => ({ payload: t, meta: { instanceId: e } })),
			{ withTypes: () => n },
		),
		i = Object.assign(
			function (...e) {
				let n = t.size;
				(e.forEach((e) => {
					e3(t, e, t9);
				}),
					t.size !== n && r++);
			},
			{ withTypes: () => i },
		),
		o = tu(n, (t) => t?.meta?.instanceId === e);
	return {
		middleware: (e) => (n) => {
			let l = -1,
				a = n;
			return (u) => {
				if (o(u)) return (i(...u.payload), e.dispatch);
				l !== r &&
					((a = _(...Array.from(t.values()).map((t) => e3(t.applied, e, t.middleware)))(n)),
					(l = r));
				return a(u);
			};
		},
		addMiddleware: i,
		withMiddleware: n,
		instanceId: e,
	};
};
/** @line 1846 */
(function addMiddleware2(...middlewares) {
	const previousSize = middlewareMap.size;
	middlewares.forEach((middleware2) => {
		getOrInsertComputed(middlewareMap, middleware2, createMiddlewareEntry);
	});
	if (middlewareMap.size !== previousSize) middlewareVersion++;
});
/** @line 1846 */
(function (...l) {
	let f = t.size;
	(l.forEach((p) => {
		B(t, p, uo);
	}),
		t.size !== f && n++);
});
/** @line 1853 */
(api) => {
	const appliedMiddleware = Array.from(middlewareMap.values()).map((entry) =>
		getOrInsertComputed(entry.applied, api, entry.middleware),
	);
	return compose(...appliedMiddleware);
};
/** @line 1858 */
(api) => (next) => {
	let appliedVersion = -1;
	let dispatch = next;
	return (action) => {
		if (isWithMiddleware(action)) {
			addMiddleware(...action.payload);
			return api.dispatch;
		}
		if (appliedVersion !== middlewareVersion) {
			dispatch = getFinalMiddleware(api)(next);
			appliedVersion = middlewareVersion;
		}
		return dispatch(action);
	};
};
/** @line 1858 */
(c) => (l) => {
	let f = -1,
		p = l;
	return (m) =>
		s(m) ? (i(...m.payload), c.dispatch) : (f !== n && ((p = o(c)(l)), (f = n)), p(m));
};
/** @line 1858 */
(e) => (n) => {
	let l = -1,
		a = n;
	return (u) => {
		if (o(u)) return (i(...u.payload), e.dispatch);
		l !== r &&
			((a = _(...Array.from(t.values()).map((t) => e3(t.applied, e, t.middleware)))(n)), (l = r));
		return a(u);
	};
};
/** @line 1858 */
(next) => {
	let appliedVersion = -1;
	let dispatch = next;
	return (action) => {
		if (isWithMiddleware(action)) {
			addMiddleware(...action.payload);
			return api.dispatch;
		}
		if (appliedVersion !== middlewareVersion) {
			dispatch = getFinalMiddleware(api)(next);
			appliedVersion = middlewareVersion;
		}
		return dispatch(action);
	};
};
/** @line 1858 */
(l) => {
	let f = -1,
		p = l;
	return (m) =>
		s(m) ? (i(...m.payload), c.dispatch) : (f !== n && ((p = o(c)(l)), (f = n)), p(m));
};
/** @line 1858 */
(n) => {
	let l = -1,
		a = n;
	return (u) => {
		if (o(u)) return (i(...u.payload), e.dispatch);
		l !== r &&
			((a = _(...Array.from(t.values()).map((t) => e3(t.applied, e, t.middleware)))(n)), (l = r));
		return a(u);
	};
};
/** @line 1861 */
(action) => {
	if (isWithMiddleware(action)) {
		addMiddleware(...action.payload);
		return api.dispatch;
	}
	if (appliedVersion !== middlewareVersion) {
		dispatch = getFinalMiddleware(api)(next);
		appliedVersion = middlewareVersion;
	}
	return dispatch(action);
};
/** @line 1861 */
(m) => (s(m) ? (i(...m.payload), c.dispatch) : (f !== n && ((p = o(c)(l)), (f = n)), p(m)));
/** @line 1861 */
(u) => {
	if (o(u)) return (i(...u.payload), e.dispatch);
	l !== r &&
		((a = _(...Array.from(t.values()).map((t) => e3(t.applied, e, t.middleware)))(n)), (l = r));
	return a(u);
};
/** @line 1886 */
(stateProxyMap, state, reducerMap, initialStateCache) =>
	getOrInsertComputed(
		stateProxyMap,
		state,
		() =>
			new Proxy(state, {
				get: (target, prop, receiver) => {
					if (prop === ORIGINAL_STATE) return target;
					const result = Reflect.get(target, prop, receiver);
					if (typeof result === "undefined") {
						const cached = initialStateCache[prop];
						if (typeof cached !== "undefined") return cached;
						const reducer = reducerMap[prop];
						if (reducer) {
							const reducerResult = reducer(void 0, { type: nanoid() });
							if (typeof reducerResult === "undefined")
								throw new Error(
									true
										? formatProdErrorMessage2(24)
										: `The slice reducer for key "${prop.toString()}" returned undefined when called for selector(). If the state passed to the reducer is undefined, you must explicitly return the initial state. The initial state may not be undefined. If you don't want to set a value for this reducer, you can use null instead of undefined.`,
								);
							initialStateCache[prop] = reducerResult;
							return reducerResult;
						}
					}
					return result;
				},
			}),
	);
/** @line 1886 */
(e, t, n, r) =>
	B(
		e,
		t,
		() =>
			new Proxy(t, {
				get: (i, o, s) => {
					if (o === ft) return i;
					let a = Reflect.get(i, o, s);
					if (typeof a > "u") {
						let c = r[o];
						if (typeof c < "u") return c;
						let l = n[o];
						if (l) {
							let f = l(void 0, { type: be() });
							if (typeof f > "u") throw new Error(D(24));
							return ((r[o] = f), f);
						}
					}
					return a;
				},
			}),
	);
/** @line 1886 */
() =>
	new Proxy(state, {
		get: (target, prop, receiver) => {
			if (prop === ORIGINAL_STATE) return target;
			const result = Reflect.get(target, prop, receiver);
			if (typeof result === "undefined") {
				const cached = initialStateCache[prop];
				if (typeof cached !== "undefined") return cached;
				const reducer = reducerMap[prop];
				if (reducer) {
					const reducerResult = reducer(void 0, { type: nanoid() });
					if (typeof reducerResult === "undefined")
						throw new Error(
							true
								? formatProdErrorMessage2(24)
								: `The slice reducer for key "${prop.toString()}" returned undefined when called for selector(). If the state passed to the reducer is undefined, you must explicitly return the initial state. The initial state may not be undefined. If you don't want to set a value for this reducer, you can use null instead of undefined.`,
						);
					initialStateCache[prop] = reducerResult;
					return reducerResult;
				}
			}
			return result;
		},
	});
/** @line 1886 */
() =>
	new Proxy(t, {
		get: (i, o, s) => {
			if (o === ft) return i;
			let a = Reflect.get(i, o, s);
			if (typeof a > "u") {
				let c = r[o];
				if (typeof c < "u") return c;
				let l = n[o];
				if (l) {
					let f = l(void 0, { type: be() });
					if (typeof f > "u") throw new Error(D(24));
					return ((r[o] = f), f);
				}
			}
			return a;
		},
	});
/** @line 1886 */
(target, prop, receiver) => {
	if (prop === ORIGINAL_STATE) return target;
	const result = Reflect.get(target, prop, receiver);
	if (typeof result === "undefined") {
		const cached = initialStateCache[prop];
		if (typeof cached !== "undefined") return cached;
		const reducer = reducerMap[prop];
		if (reducer) {
			const reducerResult = reducer(void 0, { type: nanoid() });
			if (typeof reducerResult === "undefined")
				throw new Error(
					true
						? formatProdErrorMessage2(24)
						: `The slice reducer for key "${prop.toString()}" returned undefined when called for selector(). If the state passed to the reducer is undefined, you must explicitly return the initial state. The initial state may not be undefined. If you don't want to set a value for this reducer, you can use null instead of undefined.`,
				);
			initialStateCache[prop] = reducerResult;
			return reducerResult;
		}
	}
	return result;
};
/** @line 1886 */
(i, o, s) => {
	if (o === ft) return i;
	let a = Reflect.get(i, o, s);
	if (typeof a > "u") {
		let c = r[o];
		if (typeof c < "u") return c;
		let l = n[o];
		if (l) {
			let f = l(void 0, { type: be() });
			if (typeof f > "u") throw new Error(D(24));
			return ((r[o] = f), f);
		}
	}
	return a;
};
/** @line 1886 */
(e, t, n) => {
	if (t === rt) return e;
	let i = Reflect.get(e, t, n);
	if (void 0 === i) {
		let e = l[t];
		if (void 0 !== e) return e;
		let n = r[t];
		if (n) {
			let e = n(void 0, { type: td() });
			if (void 0 === e) throw Error(rl(24));
			return ((l[t] = e), e);
		}
	}
	return i;
};
/** @line 1908 */
(function combineSlices(...slices) {
	const stateProxyMap = /* @__PURE__ */ new WeakMap();
	const reducerMap = Object.fromEntries(getReducers(slices));
	const getReducer = () =>
		Object.keys(reducerMap).length ? combineReducers(reducerMap) : noopReducer;
	let reducer = getReducer();
	function combinedReducer(state, action) {
		return reducer(state, action);
	}
	combinedReducer.withLazyLoadedSlices = () => combinedReducer;
	const initialStateCache = {};
	const inject = (slice, config = {}) => {
		const { reducerPath, reducer: reducerToInject } = slice;
		const currentReducer = reducerMap[reducerPath];
		if (!config.overrideExisting && currentReducer && currentReducer !== reducerToInject) {
			if (typeof process !== "undefined" && false)
				console.error(
					`called \`inject\` to override already-existing reducer ${reducerPath} without specifying \`overrideExisting: true\``,
				);
			return combinedReducer;
		}
		if (config.overrideExisting && currentReducer !== reducerToInject)
			delete initialStateCache[reducerPath];
		reducerMap[reducerPath] = reducerToInject;
		reducer = getReducer();
		return combinedReducer;
	};
	const selector = Object.assign(
		function makeSelector(selectorFn, selectState) {
			return function selector2(state, ...args) {
				return selectorFn(
					createStateProxy(
						stateProxyMap,
						selectState ? selectState(state, ...args) : state,
						reducerMap,
						initialStateCache,
					),
					...args,
				);
			};
		},
		{ original: original$1 },
	);
	return Object.assign(combinedReducer, {
		inject,
		selector,
	});
});
/** @line 1908 */
(function bo(...e) {
	let t = new WeakMap(),
		n = Object.fromEntries(ho(e)),
		r = () => (Object.keys(n).length ? se(n) : wo),
		i = r();
	function o(l, f) {
		return i(l, f);
	}
	o.withLazyLoadedSlices = () => o;
	let s = {},
		a = (l, f = {}) => {
			let { reducerPath: p, reducer: m } = l,
				_ = n[p];
			return !f.overrideExisting && _ && _ !== m
				? (typeof process < "u", o)
				: (f.overrideExisting && _ !== m && delete s[p], (n[p] = m), (i = r()), o);
		},
		c = Object.assign(
			function (f, p) {
				return function (_, ...g) {
					return f(mo(t, p ? p(_, ...g) : _, n, s), ...g);
				};
			},
			{ original: go },
		);
	return Object.assign(o, { inject: a, selector: c });
});
/** @line 1908 */
(function ro(...e) {
	let t = new WeakMap(),
		r = Object.fromEntries(
			e.flatMap((e) =>
				"reducerPath" in e && "string" == typeof e.reducerPath
					? [[e.reducerPath, e.reducer]]
					: Object.entries(e),
			),
		),
		n = () => (Object.keys(r).length ? p(r) : ri),
		i = n();
	function o(e, t) {
		return i(e, t);
	}
	o.withLazyLoadedSlices = () => o;
	let l = {};
	return Object.assign(o, {
		inject: (e, t = {}) => {
			let { reducerPath: a, reducer: u } = e,
				c = r[a];
			return (
				(!t.overrideExisting && c && c !== u) ||
					(t.overrideExisting && c !== u && delete l[a], (r[a] = u), (i = n())),
				o
			);
		},
		selector: Object.assign(
			function (e, n) {
				return function (i, ...o) {
					let a;
					return e(
						e3(
							t,
							(a = n ? n(i, ...o) : i),
							() =>
								new Proxy(a, {
									get: (e, t, n) => {
										if (t === rt) return e;
										let i = Reflect.get(e, t, n);
										if (void 0 === i) {
											let e = l[t];
											if (void 0 !== e) return e;
											let n = r[t];
											if (n) {
												let e = n(void 0, { type: td() });
												if (void 0 === e) throw Error(rl(24));
												return ((l[t] = e), e);
											}
										}
										return i;
									},
								}),
						),
						...o,
					);
				};
			},
			{ original: rr },
		),
	});
});
/** @line 1918 */
(slice, config = {}) => {
	const { reducerPath, reducer: reducerToInject } = slice;
	const currentReducer = reducerMap[reducerPath];
	if (!config.overrideExisting && currentReducer && currentReducer !== reducerToInject) {
		if (typeof process !== "undefined" && false)
			console.error(
				`called \`inject\` to override already-existing reducer ${reducerPath} without specifying \`overrideExisting: true\``,
			);
		return combinedReducer;
	}
	if (config.overrideExisting && currentReducer !== reducerToInject)
		delete initialStateCache[reducerPath];
	reducerMap[reducerPath] = reducerToInject;
	reducer = getReducer();
	return combinedReducer;
};
/** @line 1918 */
(l, f = {}) => {
	let { reducerPath: p, reducer: m } = l,
		_ = n[p];
	return !f.overrideExisting && _ && _ !== m
		? (typeof process < "u", o)
		: (f.overrideExisting && _ !== m && delete s[p], (n[p] = m), (i = r()), o);
};
/** @line 1918 */
(e, t = {}) => {
	let { reducerPath: a, reducer: u } = e,
		c = r[a];
	return (
		(!t.overrideExisting && c && c !== u) ||
			(t.overrideExisting && c !== u && delete l[a], (r[a] = u), (i = n())),
		o
	);
};
/** @line 1930 */
(function makeSelector(selectorFn, selectState) {
	return function selector2(state, ...args) {
		return selectorFn(
			createStateProxy(
				stateProxyMap,
				selectState ? selectState(state, ...args) : state,
				reducerMap,
				initialStateCache,
			),
			...args,
		);
	};
});
/** @line 1930 */
(function (f, p) {
	return function (_, ...g) {
		return f(mo(t, p ? p(_, ...g) : _, n, s), ...g);
	};
});
/** @line 1930 */
(function (e, n) {
	return function (i, ...o) {
		let a;
		return e(
			e3(
				t,
				(a = n ? n(i, ...o) : i),
				() =>
					new Proxy(a, {
						get: (e, t, n) => {
							if (t === rt) return e;
							let i = Reflect.get(e, t, n);
							if (void 0 === i) {
								let e = l[t];
								if (void 0 !== e) return e;
								let n = r[t];
								if (n) {
									let e = n(void 0, { type: td() });
									if (void 0 === e) throw Error(rl(24));
									return ((l[t] = e), e);
								}
							}
							return i;
						},
					}),
			),
			...o,
		);
	};
});
/** @line 1931 */
(function (i, ...o) {
	let a;
	return e(
		e3(
			t,
			(a = n ? n(i, ...o) : i),
			() =>
				new Proxy(a, {
					get: (e, t, n) => {
						if (t === rt) return e;
						let i = Reflect.get(e, t, n);
						if (void 0 === i) {
							let e = l[t];
							if (void 0 !== e) return e;
							let n = r[t];
							if (n) {
								let e = n(void 0, { type: td() });
								if (void 0 === e) throw Error(rl(24));
								return ((l[t] = e), e);
							}
						}
						return i;
					},
				}),
		),
		...o,
	);
});
