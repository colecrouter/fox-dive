// Reference data only. Adapted from readable and minified builds, with isolated function wrappers and formatting.
// See REFERENCES-LICENSE.txt for upstream notices.
/**
 * @package redux
 * @version 4.2.1
 * @source https://unpkg.com/redux@4.2.1/es/redux.js
 * @license MIT
 */
/** @line 41 */
(function isPlainObject(obj) {
	if (typeof obj !== "object" || obj === null) return false;
	var proto = obj;
	while (Object.getPrototypeOf(proto) !== null) {
		proto = Object.getPrototypeOf(proto);
	}
	return Object.getPrototypeOf(obj) === proto;
});
/** @line 41 */
(function M(e) {
	if (typeof e != "object" || e === null) return !1;
	for (var t = e; Object.getPrototypeOf(t) !== null;) t = Object.getPrototypeOf(t);
	return Object.getPrototypeOf(e) === t;
});
/** @line 137 */
(function createStore(reducer, preloadedState, enhancer) {
	var _ref2;
	if (
		(typeof preloadedState === "function" && typeof enhancer === "function") ||
		(typeof enhancer === "function" && typeof arguments[3] === "function")
	) {
		throw new Error(
			true
				? formatProdErrorMessage(0)
				: "It looks like you are passing several store enhancers to createStore(). This is not supported. Instead, compose them together to a single function. See https://redux.js.org/tutorials/fundamentals/part-4-store#creating-a-store-with-enhancers for an example.",
		);
	}
	if (typeof preloadedState === "function" && typeof enhancer === "undefined") {
		enhancer = preloadedState;
		preloadedState = void 0;
	}
	if (typeof enhancer !== "undefined") {
		if (typeof enhancer !== "function") {
			throw new Error(
				true
					? formatProdErrorMessage(1)
					: "Expected the enhancer to be a function. Instead, received: '" + kindOf(enhancer) + "'",
			);
		}
		return enhancer(createStore)(reducer, preloadedState);
	}
	if (typeof reducer !== "function") {
		throw new Error(
			true
				? formatProdErrorMessage(2)
				: "Expected the root reducer to be a function. Instead, received: '" +
						kindOf(reducer) +
						"'",
		);
	}
	var currentReducer = reducer;
	var currentState = preloadedState;
	var currentListeners = [];
	var nextListeners = currentListeners;
	var isDispatching = false;
	function ensureCanMutateNextListeners() {
		if (nextListeners === currentListeners) {
			nextListeners = currentListeners.slice();
		}
	}
	function getState() {
		if (isDispatching) {
			throw new Error(
				true
					? formatProdErrorMessage(3)
					: "You may not call store.getState() while the reducer is executing. The reducer has already received the state as an argument. Pass it down from the top reducer instead of reading it from the store.",
			);
		}
		return currentState;
	}
	function subscribe(listener) {
		if (typeof listener !== "function") {
			throw new Error(
				true
					? formatProdErrorMessage(4)
					: "Expected the listener to be a function. Instead, received: '" + kindOf(listener) + "'",
			);
		}
		if (isDispatching) {
			throw new Error(
				true
					? formatProdErrorMessage(5)
					: "You may not call store.subscribe() while the reducer is executing. If you would like to be notified after the store has been updated, subscribe from a component and invoke store.getState() in the callback to access the latest state. See https://redux.js.org/api/store#subscribelistener for more details.",
			);
		}
		var isSubscribed = true;
		ensureCanMutateNextListeners();
		nextListeners.push(listener);
		return function unsubscribe() {
			if (!isSubscribed) {
				return;
			}
			if (isDispatching) {
				throw new Error(
					true
						? formatProdErrorMessage(6)
						: "You may not unsubscribe from a store listener while the reducer is executing. See https://redux.js.org/api/store#subscribelistener for more details.",
				);
			}
			isSubscribed = false;
			ensureCanMutateNextListeners();
			var index = nextListeners.indexOf(listener);
			nextListeners.splice(index, 1);
			currentListeners = null;
		};
	}
	function dispatch(action) {
		if (!isPlainObject(action)) {
			throw new Error(
				true
					? formatProdErrorMessage(7)
					: "Actions must be plain objects. Instead, the actual type was: '" +
							kindOf(action) +
							"'. You may need to add middleware to your store setup to handle dispatching other values, such as 'redux-thunk' to handle dispatching functions. See https://redux.js.org/tutorials/fundamentals/part-4-store#middleware and https://redux.js.org/tutorials/fundamentals/part-6-async-logic#using-the-redux-thunk-middleware for examples.",
			);
		}
		if (typeof action.type === "undefined") {
			throw new Error(
				true
					? formatProdErrorMessage(8)
					: 'Actions may not have an undefined "type" property. You may have misspelled an action type string constant.',
			);
		}
		if (isDispatching) {
			throw new Error(true ? formatProdErrorMessage(9) : "Reducers may not dispatch actions.");
		}
		try {
			isDispatching = true;
			currentState = currentReducer(currentState, action);
		} finally {
			isDispatching = false;
		}
		var listeners = (currentListeners = nextListeners);
		for (var i = 0; i < listeners.length; i++) {
			var listener = listeners[i];
			listener();
		}
		return action;
	}
	function replaceReducer(nextReducer) {
		if (typeof nextReducer !== "function") {
			throw new Error(
				true
					? formatProdErrorMessage(10)
					: "Expected the nextReducer to be a function. Instead, received: '" + kindOf(nextReducer),
			);
		}
		currentReducer = nextReducer;
		dispatch({
			type: ActionTypes.REPLACE,
		});
	}
	function observable() {
		var _ref;
		var outerSubscribe = subscribe;
		return (
			(_ref = {
				/**
				 * The minimal observable subscription method.
				 * @param {Object} observer Any object that can be used as an observer.
				 * The observer object should have a `next` method.
				 * @returns {subscription} An object with an `unsubscribe` method that can
				 * be used to unsubscribe the observable from the store, and prevent further
				 * emission of values from the observable.
				 */
				subscribe: function subscribe2(observer) {
					if (typeof observer !== "object" || observer === null) {
						throw new Error(
							true
								? formatProdErrorMessage(11)
								: "Expected the observer to be an object. Instead, received: '" +
										kindOf(observer) +
										"'",
						);
					}
					function observeState() {
						if (observer.next) {
							observer.next(getState());
						}
					}
					observeState();
					var unsubscribe = outerSubscribe(observeState);
					return {
						unsubscribe,
					};
				},
			}),
			(_ref[$$observable] = function () {
				return this;
			}),
			_ref
		);
	}
	dispatch({
		type: ActionTypes.INIT,
	});
	return (
		(_ref2 = {
			dispatch,
			subscribe,
			getState,
			replaceReducer,
		}),
		(_ref2[$$observable] = observable),
		_ref2
	);
});
/** @line 137 */
(function S(e, t, r) {
	var n;
	if (
		(typeof t == "function" && typeof r == "function") ||
		(typeof r == "function" && typeof arguments[3] == "function")
	)
		throw new Error(u(0));
	if ((typeof t == "function" && typeof r > "u" && ((r = t), (t = void 0)), typeof r < "u")) {
		if (typeof r != "function") throw new Error(u(1));
		return r(S)(e, t);
	}
	if (typeof e != "function") throw new Error(u(2));
	var o = e,
		s = t,
		d = [],
		c = d,
		a = !1;
	function y() {
		c === d && (c = d.slice());
	}
	function m() {
		if (a) throw new Error(u(3));
		return s;
	}
	function E(i) {
		if (typeof i != "function") throw new Error(u(4));
		if (a) throw new Error(u(5));
		var l = !0;
		return (
			y(),
			c.push(i),
			function () {
				if (l) {
					if (a) throw new Error(u(6));
					((l = !1), y());
					var f = c.indexOf(i);
					(c.splice(f, 1), (d = null));
				}
			}
		);
	}
	function p(i) {
		if (!M(i)) throw new Error(u(7));
		if (typeof i.type > "u") throw new Error(u(8));
		if (a) throw new Error(u(9));
		try {
			((a = !0), (s = o(s, i)));
		} finally {
			a = !1;
		}
		for (var l = (d = c), h = 0; h < l.length; h++) {
			var f = l[h];
			f();
		}
		return i;
	}
	function w(i) {
		if (typeof i != "function") throw new Error(u(10));
		((o = i), p({ type: g.REPLACE }));
	}
	function v() {
		var i,
			l = E;
		return (
			(i = {
				subscribe: function (f) {
					if (typeof f != "object" || f === null) throw new Error(u(11));
					function O() {
						f.next && f.next(m());
					}
					O();
					var V = l(O);
					return { unsubscribe: V };
				},
			}),
			(i[I] = function () {
				return this;
			}),
			i
		);
	}
	return (
		p({ type: g.INIT }),
		(n = { dispatch: p, subscribe: E, getState: m, replaceReducer: w }),
		(n[I] = v),
		n
	);
});
/** @line 137 */
(function y(r, t, e) {
	if (
		("function" == typeof t && "function" == typeof e) ||
		("function" == typeof e && "function" == typeof arguments[3])
	)
		throw Error(u(0));
	if (("function" == typeof t && void 0 === e && ((e = t), (t = void 0)), void 0 !== e)) {
		if ("function" != typeof e) throw Error(u(1));
		return e(y)(r, t);
	}
	if ("function" != typeof r) throw Error(u(2));
	var o,
		n = r,
		i = t,
		f = [],
		p = f,
		a = !1;
	function b() {
		p === f && (p = f.slice());
	}
	function v() {
		if (a) throw Error(u(3));
		return i;
	}
	function s(r) {
		if ("function" != typeof r) throw Error(u(4));
		if (a) throw Error(u(5));
		var t = !0;
		return (
			b(),
			p.push(r),
			function () {
				if (t) {
					if (a) throw Error(u(6));
					((t = !1), b());
					var e = p.indexOf(r);
					(p.splice(e, 1), (f = null));
				}
			}
		);
	}
	function h(r) {
		if (
			!(function (r) {
				if ("object" != typeof r || null === r) return !1;
				for (var t = r; null !== Object.getPrototypeOf(t);) t = Object.getPrototypeOf(t);
				return Object.getPrototypeOf(r) === t;
			})(r)
		)
			throw Error(u(7));
		if (void 0 === r.type) throw Error(u(8));
		if (a) throw Error(u(9));
		try {
			((a = !0), (i = n(i, r)));
		} finally {
			a = !1;
		}
		for (var t = (f = p), e = 0; e < t.length; e++) (0, t[e])();
		return r;
	}
	return (
		h({ type: l.INIT }),
		((o = {
			dispatch: h,
			subscribe: s,
			getState: v,
			replaceReducer: function (r) {
				if ("function" != typeof r) throw Error(u(10));
				((n = r), h({ type: l.REPLACE }));
			},
		})[c] = function () {
			var r;
			return (
				((r = {
					subscribe: function (r) {
						if ("object" != typeof r || null === r) throw Error(u(11));
						function t() {
							r.next && r.next(v());
						}
						return (t(), { unsubscribe: s(t) });
					},
				})[c] = function () {
					return this;
				}),
				r
			);
		}),
		o
	);
});
/** @line 218 */
(function subscribe(listener) {
	if (typeof listener !== "function") {
		throw new Error(
			true
				? formatProdErrorMessage(4)
				: "Expected the listener to be a function. Instead, received: '" + kindOf(listener) + "'",
		);
	}
	if (isDispatching) {
		throw new Error(
			true
				? formatProdErrorMessage(5)
				: "You may not call store.subscribe() while the reducer is executing. If you would like to be notified after the store has been updated, subscribe from a component and invoke store.getState() in the callback to access the latest state. See https://redux.js.org/api/store#subscribelistener for more details.",
		);
	}
	var isSubscribed = true;
	ensureCanMutateNextListeners();
	nextListeners.push(listener);
	return function unsubscribe() {
		if (!isSubscribed) {
			return;
		}
		if (isDispatching) {
			throw new Error(
				true
					? formatProdErrorMessage(6)
					: "You may not unsubscribe from a store listener while the reducer is executing. See https://redux.js.org/api/store#subscribelistener for more details.",
			);
		}
		isSubscribed = false;
		ensureCanMutateNextListeners();
		var index = nextListeners.indexOf(listener);
		nextListeners.splice(index, 1);
		currentListeners = null;
	};
});
/** @line 218 */
(function E(i) {
	if (typeof i != "function") throw new Error(u(4));
	if (a) throw new Error(u(5));
	var l = !0;
	return (
		y(),
		c.push(i),
		function () {
			if (l) {
				if (a) throw new Error(u(6));
				((l = !1), y());
				var f = c.indexOf(i);
				(c.splice(f, 1), (d = null));
			}
		}
	);
});
/** @line 218 */
(function s(r) {
	if ("function" != typeof r) throw Error(u(4));
	if (a) throw Error(u(5));
	var t = !0;
	return (
		b(),
		p.push(r),
		function () {
			if (t) {
				if (a) throw Error(u(6));
				((t = !1), b());
				var e = p.indexOf(r);
				(p.splice(e, 1), (f = null));
			}
		}
	);
});
/** @line 230 */
(function unsubscribe() {
	if (!isSubscribed) {
		return;
	}
	if (isDispatching) {
		throw new Error(
			true
				? formatProdErrorMessage(6)
				: "You may not unsubscribe from a store listener while the reducer is executing. See https://redux.js.org/api/store#subscribelistener for more details.",
		);
	}
	isSubscribed = false;
	ensureCanMutateNextListeners();
	var index = nextListeners.indexOf(listener);
	nextListeners.splice(index, 1);
	currentListeners = null;
});
/** @line 230 */
(function () {
	if (l) {
		if (a) throw new Error(u(6));
		((l = !1), y());
		var f = c.indexOf(i);
		(c.splice(f, 1), (d = null));
	}
});
/** @line 230 */
(function () {
	if (t) {
		if (a) throw Error(u(6));
		((t = !1), b());
		var e = p.indexOf(r);
		(p.splice(e, 1), (f = null));
	}
});
/** @line 273 */
(function dispatch(action) {
	if (!isPlainObject(action)) {
		throw new Error(
			true
				? formatProdErrorMessage(7)
				: "Actions must be plain objects. Instead, the actual type was: '" +
						kindOf(action) +
						"'. You may need to add middleware to your store setup to handle dispatching other values, such as 'redux-thunk' to handle dispatching functions. See https://redux.js.org/tutorials/fundamentals/part-4-store#middleware and https://redux.js.org/tutorials/fundamentals/part-6-async-logic#using-the-redux-thunk-middleware for examples.",
		);
	}
	if (typeof action.type === "undefined") {
		throw new Error(
			true
				? formatProdErrorMessage(8)
				: 'Actions may not have an undefined "type" property. You may have misspelled an action type string constant.',
		);
	}
	if (isDispatching) {
		throw new Error(true ? formatProdErrorMessage(9) : "Reducers may not dispatch actions.");
	}
	try {
		isDispatching = true;
		currentState = currentReducer(currentState, action);
	} finally {
		isDispatching = false;
	}
	var listeners = (currentListeners = nextListeners);
	for (var i = 0; i < listeners.length; i++) {
		var listener = listeners[i];
		listener();
	}
	return action;
});
/** @line 273 */
(function p(i) {
	if (!M(i)) throw new Error(u(7));
	if (typeof i.type > "u") throw new Error(u(8));
	if (a) throw new Error(u(9));
	try {
		((a = !0), (s = o(s, i)));
	} finally {
		a = !1;
	}
	for (var l = (d = c), h = 0; h < l.length; h++) {
		var f = l[h];
		f();
	}
	return i;
});
/** @line 273 */
(function h(r) {
	if (
		!(function (r) {
			if ("object" != typeof r || null === r) return !1;
			for (var t = r; null !== Object.getPrototypeOf(t);) t = Object.getPrototypeOf(t);
			return Object.getPrototypeOf(r) === t;
		})(r)
	)
		throw Error(u(7));
	if (void 0 === r.type) throw Error(u(8));
	if (a) throw Error(u(9));
	try {
		((a = !0), (i = n(i, r)));
	} finally {
		a = !1;
	}
	for (var t = (f = p), e = 0; e < t.length; e++) (0, t[e])();
	return r;
});
/** @line 314 */
(function replaceReducer(nextReducer) {
	if (typeof nextReducer !== "function") {
		throw new Error(
			true
				? formatProdErrorMessage(10)
				: "Expected the nextReducer to be a function. Instead, received: '" + kindOf(nextReducer),
		);
	}
	currentReducer = nextReducer;
	dispatch({
		type: ActionTypes.REPLACE,
	});
});
/** @line 336 */
(function observable() {
	var _ref;
	var outerSubscribe = subscribe;
	return (
		(_ref = {
			/**
			 * The minimal observable subscription method.
			 * @param {Object} observer Any object that can be used as an observer.
			 * The observer object should have a `next` method.
			 * @returns {subscription} An object with an `unsubscribe` method that can
			 * be used to unsubscribe the observable from the store, and prevent further
			 * emission of values from the observable.
			 */
			subscribe: function subscribe2(observer) {
				if (typeof observer !== "object" || observer === null) {
					throw new Error(
						true
							? formatProdErrorMessage(11)
							: "Expected the observer to be an object. Instead, received: '" +
									kindOf(observer) +
									"'",
					);
				}
				function observeState() {
					if (observer.next) {
						observer.next(getState());
					}
				}
				observeState();
				var unsubscribe = outerSubscribe(observeState);
				return {
					unsubscribe,
				};
			},
		}),
		(_ref[$$observable] = function () {
			return this;
		}),
		_ref
	);
});
/** @line 336 */
(function v() {
	var i,
		l = E;
	return (
		(i = {
			subscribe: function (f) {
				if (typeof f != "object" || f === null) throw new Error(u(11));
				function O() {
					f.next && f.next(m());
				}
				O();
				var V = l(O);
				return { unsubscribe: V };
			},
		}),
		(i[I] = function () {
			return this;
		}),
		i
	);
});
/** @line 336 */
(function () {
	var r;
	return (
		((r = {
			subscribe: function (r) {
				if ("object" != typeof r || null === r) throw Error(u(11));
				function t() {
					r.next && r.next(v());
				}
				return (t(), { unsubscribe: s(t) });
			},
		})[c] = function () {
			return this;
		}),
		r
	);
});
/** @line 349 */
(function subscribe2(observer) {
	if (typeof observer !== "object" || observer === null) {
		throw new Error(
			true
				? formatProdErrorMessage(11)
				: "Expected the observer to be an object. Instead, received: '" + kindOf(observer) + "'",
		);
	}
	function observeState() {
		if (observer.next) {
			observer.next(getState());
		}
	}
	observeState();
	var unsubscribe = outerSubscribe(observeState);
	return {
		unsubscribe,
	};
});
/** @line 349 */
(function (f) {
	if (typeof f != "object" || f === null) throw new Error(u(11));
	function O() {
		f.next && f.next(m());
	}
	O();
	var V = l(O);
	return { unsubscribe: V };
});
/** @line 465 */
(function assertReducerShape(reducers) {
	Object.keys(reducers).forEach(function (key) {
		var reducer = reducers[key];
		var initialState = reducer(void 0, {
			type: ActionTypes.INIT,
		});
		if (typeof initialState === "undefined") {
			throw new Error(
				true
					? formatProdErrorMessage(12)
					: 'The slice reducer for key "' +
							key +
							`" returned undefined during initialization. If the state passed to the reducer is undefined, you must explicitly return the initial state. The initial state may not be undefined. If you don't want to set a value for this reducer, you can use null instead of undefined.`,
			);
		}
		if (
			typeof reducer(void 0, {
				type: ActionTypes.PROBE_UNKNOWN_ACTION(),
			}) === "undefined"
		) {
			throw new Error(
				true
					? formatProdErrorMessage(13)
					: 'The slice reducer for key "' +
							key +
							'" returned undefined when probed with a random type. ' +
							("Don't try to handle '" + ActionTypes.INIT + `' or other actions in "redux/*" `) +
							"namespace. They are considered private. Instead, you must return the current state for any unknown actions, unless it is undefined, in which case you must return the initial state, regardless of the action type. The initial state may not be undefined, but can be null.",
			);
		}
	});
});
/** @line 465 */
(function L(e) {
	Object.keys(e).forEach(function (t) {
		var r = e[t],
			n = r(void 0, { type: g.INIT });
		if (typeof n > "u") throw new Error(u(12));
		if (typeof r(void 0, { type: g.PROBE_UNKNOWN_ACTION() }) > "u") throw new Error(u(13));
	});
});
/** @line 466 */
(function (key) {
	var reducer = reducers[key];
	var initialState = reducer(void 0, {
		type: ActionTypes.INIT,
	});
	if (typeof initialState === "undefined") {
		throw new Error(
			true
				? formatProdErrorMessage(12)
				: 'The slice reducer for key "' +
						key +
						`" returned undefined during initialization. If the state passed to the reducer is undefined, you must explicitly return the initial state. The initial state may not be undefined. If you don't want to set a value for this reducer, you can use null instead of undefined.`,
		);
	}
	if (
		typeof reducer(void 0, {
			type: ActionTypes.PROBE_UNKNOWN_ACTION(),
		}) === "undefined"
	) {
		throw new Error(
			true
				? formatProdErrorMessage(13)
				: 'The slice reducer for key "' +
						key +
						'" returned undefined when probed with a random type. ' +
						("Don't try to handle '" + ActionTypes.INIT + `' or other actions in "redux/*" `) +
						"namespace. They are considered private. Instead, you must return the current state for any unknown actions, unless it is undefined, in which case you must return the initial state, regardless of the action type. The initial state may not be undefined, but can be null.",
		);
	}
});
/** @line 466 */
(function (t) {
	var r = e[t],
		n = r(void 0, { type: g.INIT });
	if (typeof n > "u") throw new Error(u(12));
	if (typeof r(void 0, { type: g.PROBE_UNKNOWN_ACTION() }) > "u") throw new Error(u(13));
});
/** @line 501 */
(function combineReducers(reducers) {
	var reducerKeys = Object.keys(reducers);
	var finalReducers = {};
	for (var i = 0; i < reducerKeys.length; i++) {
		var key = reducerKeys[i];
		if (false) {
			if (typeof reducers[key] === "undefined") {
				warning('No reducer provided for key "' + key + '"');
			}
		}
		if (typeof reducers[key] === "function") {
			finalReducers[key] = reducers[key];
		}
	}
	var finalReducerKeys = Object.keys(finalReducers);
	var unexpectedKeyCache;
	if (false) {
		unexpectedKeyCache = {};
	}
	var shapeAssertionError;
	try {
		assertReducerShape(finalReducers);
	} catch (e) {
		shapeAssertionError = e;
	}
	return function combination(state, action) {
		if (state === void 0) {
			state = {};
		}
		if (shapeAssertionError) {
			throw shapeAssertionError;
		}
		if (false) {
			var warningMessage = getUnexpectedStateShapeWarningMessage(
				state,
				finalReducers,
				action,
				unexpectedKeyCache,
			);
			if (warningMessage) {
				warning(warningMessage);
			}
		}
		var hasChanged = false;
		var nextState = {};
		for (var _i = 0; _i < finalReducerKeys.length; _i++) {
			var _key = finalReducerKeys[_i];
			var reducer = finalReducers[_key];
			var previousStateForKey = state[_key];
			var nextStateForKey = reducer(previousStateForKey, action);
			if (typeof nextStateForKey === "undefined") {
				var actionType = action && action.type;
				throw new Error(
					true
						? formatProdErrorMessage(14)
						: "When called with an action of type " +
								(actionType ? '"' + String(actionType) + '"' : "(unknown type)") +
								', the slice reducer for key "' +
								_key +
								'" returned undefined. To ignore an action, you must explicitly return the previous state. If you want this reducer to hold no value, you can return null instead of undefined.',
				);
			}
			nextState[_key] = nextStateForKey;
			hasChanged = hasChanged || nextStateForKey !== previousStateForKey;
		}
		hasChanged = hasChanged || finalReducerKeys.length !== Object.keys(state).length;
		return hasChanged ? nextState : state;
	};
});
/** @line 501 */
(function U(e) {
	for (var t = Object.keys(e), r = {}, n = 0; n < t.length; n++) {
		var o = t[n];
		typeof e[o] == "function" && (r[o] = e[o]);
	}
	var s = Object.keys(r),
		d,
		c;
	try {
		L(r);
	} catch (a) {
		c = a;
	}
	return function (y, m) {
		if ((y === void 0 && (y = {}), c)) throw c;
		if (0) var E;
		for (var p = !1, w = {}, v = 0; v < s.length; v++) {
			var i = s[v],
				l = r[i],
				h = y[i],
				f = l(h, m);
			if (typeof f > "u") {
				var O = m && m.type;
				throw new Error(u(14));
			}
			((w[i] = f), (p = p || f !== h));
		}
		return ((p = p || s.length !== Object.keys(y).length), p ? w : y);
	};
});
/** @line 501 */
(function b(r) {
	for (var t, e = Object.keys(r), o = {}, n = 0; n < e.length; n++) {
		var i = e[n];
		"function" == typeof r[i] && (o[i] = r[i]);
	}
	var f = Object.keys(o);
	try {
		Object.keys(o).forEach(function (r) {
			var t = o[r];
			if (void 0 === t(void 0, { type: l.INIT })) throw Error(u(12));
			if (void 0 === t(void 0, { type: l.PROBE_UNKNOWN_ACTION() })) throw Error(u(13));
		});
	} catch (r) {
		t = r;
	}
	return function (r, e) {
		if ((void 0 === r && (r = {}), t)) throw t;
		for (var n = !1, i = {}, c = 0; c < f.length; c++) {
			var p = f[c],
				l = o[p],
				y = r[p],
				a = l(y, e);
			if (void 0 === a) throw (e && e.type, Error(u(14)));
			((i[p] = a), (n = n || a !== y));
		}
		return (n = n || f.length !== Object.keys(r).length) ? i : r;
	};
});
/** @line 536 */
(function combination(state, action) {
	if (state === void 0) {
		state = {};
	}
	if (shapeAssertionError) {
		throw shapeAssertionError;
	}
	if (false) {
		var warningMessage = getUnexpectedStateShapeWarningMessage(
			state,
			finalReducers,
			action,
			unexpectedKeyCache,
		);
		if (warningMessage) {
			warning(warningMessage);
		}
	}
	var hasChanged = false;
	var nextState = {};
	for (var _i = 0; _i < finalReducerKeys.length; _i++) {
		var _key = finalReducerKeys[_i];
		var reducer = finalReducers[_key];
		var previousStateForKey = state[_key];
		var nextStateForKey = reducer(previousStateForKey, action);
		if (typeof nextStateForKey === "undefined") {
			var actionType = action && action.type;
			throw new Error(
				true
					? formatProdErrorMessage(14)
					: "When called with an action of type " +
							(actionType ? '"' + String(actionType) + '"' : "(unknown type)") +
							', the slice reducer for key "' +
							_key +
							'" returned undefined. To ignore an action, you must explicitly return the previous state. If you want this reducer to hold no value, you can return null instead of undefined.',
			);
		}
		nextState[_key] = nextStateForKey;
		hasChanged = hasChanged || nextStateForKey !== previousStateForKey;
	}
	hasChanged = hasChanged || finalReducerKeys.length !== Object.keys(state).length;
	return hasChanged ? nextState : state;
});
/** @line 536 */
(function (y, m) {
	if ((y === void 0 && (y = {}), c)) throw c;
	if (0) var E;
	for (var p = !1, w = {}, v = 0; v < s.length; v++) {
		var i = s[v],
			l = r[i],
			h = y[i],
			f = l(h, m);
		if (typeof f > "u") {
			var O = m && m.type;
			throw new Error(u(14));
		}
		((w[i] = f), (p = p || f !== h));
	}
	return ((p = p || s.length !== Object.keys(y).length), p ? w : y);
});
/** @line 536 */
(function (r, e) {
	if ((void 0 === r && (r = {}), t)) throw t;
	for (var n = !1, i = {}, c = 0; c < f.length; c++) {
		var p = f[c],
			l = o[p],
			y = r[p],
			a = l(y, e);
		if (void 0 === a) throw (e && e.type, Error(u(14)));
		((i[p] = a), (n = n || a !== y));
	}
	return (n = n || f.length !== Object.keys(r).length) ? i : r;
});
/** @line 604 */
(function bindActionCreators(actionCreators, dispatch) {
	if (typeof actionCreators === "function") {
		return bindActionCreator(actionCreators, dispatch);
	}
	if (typeof actionCreators !== "object" || actionCreators === null) {
		throw new Error(
			true
				? formatProdErrorMessage(16)
				: "bindActionCreators expected an object or a function, but instead received: '" +
						kindOf(actionCreators) +
						`'. Did you write "import ActionCreators from" instead of "import * as ActionCreators from"?`,
		);
	}
	var boundActionCreators = {};
	for (var key in actionCreators) {
		var actionCreator = actionCreators[key];
		if (typeof actionCreator === "function") {
			boundActionCreators[key] = bindActionCreator(actionCreator, dispatch);
		}
	}
	return boundActionCreators;
});
/** @line 636 */
(function compose() {
	for (var _len = arguments.length, funcs = new Array(_len), _key = 0; _key < _len; _key++) {
		funcs[_key] = arguments[_key];
	}
	if (funcs.length === 0) {
		return function (arg) {
			return arg;
		};
	}
	if (funcs.length === 1) {
		return funcs[0];
	}
	return funcs.reduce(function (a, b) {
		return function () {
			return a(b.apply(void 0, arguments));
		};
	});
});
/** @line 636 */
(function A() {
	for (var e = arguments.length, t = new Array(e), r = 0; r < e; r++) t[r] = arguments[r];
	return t.length === 0
		? function (n) {
				return n;
			}
		: t.length === 1
			? t[0]
			: t.reduce(function (n, o) {
					return function () {
						return n(o.apply(void 0, arguments));
					};
				});
});
/** @line 636 */
(function h() {
	for (var r = arguments.length, t = Array(r), e = 0; e < r; e++) t[e] = arguments[e];
	return 0 === t.length
		? function (r) {
				return r;
			}
		: 1 === t.length
			? t[0]
			: t.reduce(function (r, t) {
					return function () {
						return r(t.apply(void 0, arguments));
					};
				});
});
/** @line 675 */
(function applyMiddleware() {
	for (var _len = arguments.length, middlewares = new Array(_len), _key = 0; _key < _len; _key++) {
		middlewares[_key] = arguments[_key];
	}
	return function (createStore2) {
		return function () {
			var store = createStore2.apply(void 0, arguments);
			var _dispatch = function dispatch() {
				throw new Error(
					true
						? formatProdErrorMessage(15)
						: "Dispatching while constructing your middleware is not allowed. Other middleware would not be applied to this dispatch.",
				);
			};
			var middlewareAPI = {
				getState: store.getState,
				dispatch: function dispatch() {
					return _dispatch.apply(void 0, arguments);
				},
			};
			var chain = middlewares.map(function (middleware) {
				return middleware(middlewareAPI);
			});
			_dispatch = compose.apply(void 0, chain)(store.dispatch);
			return _objectSpread2(
				_objectSpread2({}, store),
				{},
				{
					dispatch: _dispatch,
				},
			);
		};
	};
});
/** @line 675 */
(function Y() {
	for (var e = arguments.length, t = new Array(e), r = 0; r < e; r++) t[r] = arguments[r];
	return function (n) {
		return function () {
			var o = n.apply(void 0, arguments),
				s = function () {
					throw new Error(u(15));
				},
				d = {
					getState: o.getState,
					dispatch: function () {
						return s.apply(void 0, arguments);
					},
				},
				c = t.map(function (a) {
					return a(d);
				});
			return ((s = A.apply(void 0, c)(o.dispatch)), x(x({}, o), {}, { dispatch: s }));
		};
	};
});
/** @line 675 */
(function O() {
	for (var r = arguments.length, t = Array(r), e = 0; e < r; e++) t[e] = arguments[e];
	return function (r) {
		return function () {
			var e = r.apply(void 0, arguments),
				o = function () {
					throw Error(u(15));
				},
				n = {
					getState: e.getState,
					dispatch: function () {
						return o.apply(void 0, arguments);
					},
				},
				i = t.map(function (r) {
					return r(n);
				});
			return ((o = h.apply(void 0, i)(e.dispatch)), f(f({}, e), {}, { dispatch: o }));
		};
	};
});
/** @line 680 */
(function (createStore2) {
	return function () {
		var store = createStore2.apply(void 0, arguments);
		var _dispatch = function dispatch() {
			throw new Error(
				true
					? formatProdErrorMessage(15)
					: "Dispatching while constructing your middleware is not allowed. Other middleware would not be applied to this dispatch.",
			);
		};
		var middlewareAPI = {
			getState: store.getState,
			dispatch: function dispatch() {
				return _dispatch.apply(void 0, arguments);
			},
		};
		var chain = middlewares.map(function (middleware) {
			return middleware(middlewareAPI);
		});
		_dispatch = compose.apply(void 0, chain)(store.dispatch);
		return _objectSpread2(
			_objectSpread2({}, store),
			{},
			{
				dispatch: _dispatch,
			},
		);
	};
});
/** @line 680 */
(function (n) {
	return function () {
		var o = n.apply(void 0, arguments),
			s = function () {
				throw new Error(u(15));
			},
			d = {
				getState: o.getState,
				dispatch: function () {
					return s.apply(void 0, arguments);
				},
			},
			c = t.map(function (a) {
				return a(d);
			});
		return ((s = A.apply(void 0, c)(o.dispatch)), x(x({}, o), {}, { dispatch: s }));
	};
});
/** @line 680 */
(function (r) {
	return function () {
		var e = r.apply(void 0, arguments),
			o = function () {
				throw Error(u(15));
			},
			n = {
				getState: e.getState,
				dispatch: function () {
					return o.apply(void 0, arguments);
				},
			},
			i = t.map(function (r) {
				return r(n);
			});
		return ((o = h.apply(void 0, i)(e.dispatch)), f(f({}, e), {}, { dispatch: o }));
	};
});
/** @line 681 */
(function () {
	var store = createStore2.apply(void 0, arguments);
	var _dispatch = function dispatch() {
		throw new Error(
			true
				? formatProdErrorMessage(15)
				: "Dispatching while constructing your middleware is not allowed. Other middleware would not be applied to this dispatch.",
		);
	};
	var middlewareAPI = {
		getState: store.getState,
		dispatch: function dispatch() {
			return _dispatch.apply(void 0, arguments);
		},
	};
	var chain = middlewares.map(function (middleware) {
		return middleware(middlewareAPI);
	});
	_dispatch = compose.apply(void 0, chain)(store.dispatch);
	return _objectSpread2(
		_objectSpread2({}, store),
		{},
		{
			dispatch: _dispatch,
		},
	);
});
/** @line 681 */
(function () {
	var o = n.apply(void 0, arguments),
		s = function () {
			throw new Error(u(15));
		},
		d = {
			getState: o.getState,
			dispatch: function () {
				return s.apply(void 0, arguments);
			},
		},
		c = t.map(function (a) {
			return a(d);
		});
	return ((s = A.apply(void 0, c)(o.dispatch)), x(x({}, o), {}, { dispatch: s }));
});
/** @line 681 */
(function () {
	var e = r.apply(void 0, arguments),
		o = function () {
			throw Error(u(15));
		},
		n = {
			getState: e.getState,
			dispatch: function () {
				return o.apply(void 0, arguments);
			},
		},
		i = t.map(function (r) {
			return r(n);
		});
	return ((o = h.apply(void 0, i)(e.dispatch)), f(f({}, e), {}, { dispatch: o }));
});
/**
 * @package redux
 * @version 5.0.1
 * @source https://unpkg.com/redux@5.0.1/dist/redux.mjs
 * @license MIT
 */
/** @line 20 */
(function isPlainObject(obj) {
	if (typeof obj !== "object" || obj === null) return false;
	let proto = obj;
	while (Object.getPrototypeOf(proto) !== null) {
		proto = Object.getPrototypeOf(proto);
	}
	return Object.getPrototypeOf(obj) === proto || Object.getPrototypeOf(obj) === null;
});
/** @line 20 */
(function O(e) {
	if (typeof e != "object" || e === null) return !1;
	let t = e;
	for (; Object.getPrototypeOf(t) !== null;) t = Object.getPrototypeOf(t);
	return Object.getPrototypeOf(e) === t || Object.getPrototypeOf(e) === null;
});
/** @line 20 */
(function c(t) {
	if ("object" != typeof t || null === t) return !1;
	let r = t;
	for (; null !== Object.getPrototypeOf(r);) r = Object.getPrototypeOf(r);
	return Object.getPrototypeOf(t) === r || null === Object.getPrototypeOf(t);
});
/** @line 84 */
(function createStore(reducer, preloadedState, enhancer) {
	if (typeof reducer !== "function") {
		throw new Error(
			true
				? formatProdErrorMessage(2)
				: `Expected the root reducer to be a function. Instead, received: '${kindOf(reducer)}'`,
		);
	}
	if (
		(typeof preloadedState === "function" && typeof enhancer === "function") ||
		(typeof enhancer === "function" && typeof arguments[3] === "function")
	) {
		throw new Error(
			true
				? formatProdErrorMessage(0)
				: "It looks like you are passing several store enhancers to createStore(). This is not supported. Instead, compose them together to a single function. See https://redux.js.org/tutorials/fundamentals/part-4-store#creating-a-store-with-enhancers for an example.",
		);
	}
	if (typeof preloadedState === "function" && typeof enhancer === "undefined") {
		enhancer = preloadedState;
		preloadedState = void 0;
	}
	if (typeof enhancer !== "undefined") {
		if (typeof enhancer !== "function") {
			throw new Error(
				true
					? formatProdErrorMessage(1)
					: `Expected the enhancer to be a function. Instead, received: '${kindOf(enhancer)}'`,
			);
		}
		return enhancer(createStore)(reducer, preloadedState);
	}
	let currentReducer = reducer;
	let currentState = preloadedState;
	let currentListeners = /* @__PURE__ */ new Map();
	let nextListeners = currentListeners;
	let listenerIdCounter = 0;
	let isDispatching = false;
	function ensureCanMutateNextListeners() {
		if (nextListeners === currentListeners) {
			nextListeners = /* @__PURE__ */ new Map();
			currentListeners.forEach((listener, key) => {
				nextListeners.set(key, listener);
			});
		}
	}
	function getState() {
		if (isDispatching) {
			throw new Error(
				true
					? formatProdErrorMessage(3)
					: "You may not call store.getState() while the reducer is executing. The reducer has already received the state as an argument. Pass it down from the top reducer instead of reading it from the store.",
			);
		}
		return currentState;
	}
	function subscribe(listener) {
		if (typeof listener !== "function") {
			throw new Error(
				true
					? formatProdErrorMessage(4)
					: `Expected the listener to be a function. Instead, received: '${kindOf(listener)}'`,
			);
		}
		if (isDispatching) {
			throw new Error(
				true
					? formatProdErrorMessage(5)
					: "You may not call store.subscribe() while the reducer is executing. If you would like to be notified after the store has been updated, subscribe from a component and invoke store.getState() in the callback to access the latest state. See https://redux.js.org/api/store#subscribelistener for more details.",
			);
		}
		let isSubscribed = true;
		ensureCanMutateNextListeners();
		const listenerId = listenerIdCounter++;
		nextListeners.set(listenerId, listener);
		return function unsubscribe() {
			if (!isSubscribed) {
				return;
			}
			if (isDispatching) {
				throw new Error(
					true
						? formatProdErrorMessage(6)
						: "You may not unsubscribe from a store listener while the reducer is executing. See https://redux.js.org/api/store#subscribelistener for more details.",
				);
			}
			isSubscribed = false;
			ensureCanMutateNextListeners();
			nextListeners.delete(listenerId);
			currentListeners = null;
		};
	}
	function dispatch(action) {
		if (!isPlainObject(action)) {
			throw new Error(
				true
					? formatProdErrorMessage(7)
					: `Actions must be plain objects. Instead, the actual type was: '${kindOf(action)}'. You may need to add middleware to your store setup to handle dispatching other values, such as 'redux-thunk' to handle dispatching functions. See https://redux.js.org/tutorials/fundamentals/part-4-store#middleware and https://redux.js.org/tutorials/fundamentals/part-6-async-logic#using-the-redux-thunk-middleware for examples.`,
			);
		}
		if (typeof action.type === "undefined") {
			throw new Error(
				true
					? formatProdErrorMessage(8)
					: 'Actions may not have an undefined "type" property. You may have misspelled an action type string constant.',
			);
		}
		if (typeof action.type !== "string") {
			throw new Error(
				true
					? formatProdErrorMessage(17)
					: `Action "type" property must be a string. Instead, the actual type was: '${kindOf(action.type)}'. Value was: '${action.type}' (stringified)`,
			);
		}
		if (isDispatching) {
			throw new Error(true ? formatProdErrorMessage(9) : "Reducers may not dispatch actions.");
		}
		try {
			isDispatching = true;
			currentState = currentReducer(currentState, action);
		} finally {
			isDispatching = false;
		}
		const listeners = (currentListeners = nextListeners);
		listeners.forEach((listener) => {
			listener();
		});
		return action;
	}
	function replaceReducer(nextReducer) {
		if (typeof nextReducer !== "function") {
			throw new Error(
				true
					? formatProdErrorMessage(10)
					: `Expected the nextReducer to be a function. Instead, received: '${kindOf(nextReducer)}`,
			);
		}
		currentReducer = nextReducer;
		dispatch({
			type: actionTypes_default.REPLACE,
		});
	}
	function observable() {
		const outerSubscribe = subscribe;
		return {
			/**
			 * The minimal observable subscription method.
			 * @param observer Any object that can be used as an observer.
			 * The observer object should have a `next` method.
			 * @returns An object with an `unsubscribe` method that can
			 * be used to unsubscribe the observable from the store, and prevent further
			 * emission of values from the observable.
			 */
			subscribe(observer) {
				if (typeof observer !== "object" || observer === null) {
					throw new Error(
						true
							? formatProdErrorMessage(11)
							: `Expected the observer to be an object. Instead, received: '${kindOf(observer)}'`,
					);
				}
				function observeState() {
					const observerAsObserver = observer;
					if (observerAsObserver.next) {
						observerAsObserver.next(getState());
					}
				}
				observeState();
				const unsubscribe = outerSubscribe(observeState);
				return {
					unsubscribe,
				};
			},
			[symbol_observable_default]() {
				return this;
			},
		};
	}
	dispatch({
		type: actionTypes_default.INIT,
	});
	const store = {
		dispatch,
		subscribe,
		getState,
		replaceReducer,
		[symbol_observable_default]: observable,
	};
	return store;
});
/** @line 84 */
(function v(e, t, n) {
	if (typeof e != "function") throw new Error(r(2));
	if (
		(typeof t == "function" && typeof n == "function") ||
		(typeof n == "function" && typeof arguments[3] == "function")
	)
		throw new Error(r(0));
	if ((typeof t == "function" && typeof n > "u" && ((n = t), (t = void 0)), typeof n < "u")) {
		if (typeof n != "function") throw new Error(r(1));
		return n(v)(e, t);
	}
	let s = e,
		a = t,
		u = new Map(),
		i = u,
		d = 0,
		c = !1;
	function f() {
		i === u &&
			((i = new Map()),
			u.forEach((o, p) => {
				i.set(p, o);
			}));
	}
	function E() {
		if (c) throw new Error(r(3));
		return a;
	}
	function l(o) {
		if (typeof o != "function") throw new Error(r(4));
		if (c) throw new Error(r(5));
		let p = !0;
		f();
		let h = d++;
		return (
			i.set(h, o),
			function () {
				if (p) {
					if (c) throw new Error(r(6));
					((p = !1), f(), i.delete(h), (u = null));
				}
			}
		);
	}
	function y(o) {
		if (!O(o)) throw new Error(r(7));
		if (typeof o.type > "u") throw new Error(r(8));
		if (typeof o.type != "string") throw new Error(r(17));
		if (c) throw new Error(r(9));
		try {
			((c = !0), (a = s(a, o)));
		} finally {
			c = !1;
		}
		return (
			(u = i).forEach((h) => {
				h();
			}),
			o
		);
	}
	function m(o) {
		if (typeof o != "function") throw new Error(r(10));
		((s = o), y({ type: b.REPLACE }));
	}
	function g() {
		let o = l;
		return {
			subscribe(p) {
				if (typeof p != "object" || p === null) throw new Error(r(11));
				function h() {
					let x = p;
					x.next && x.next(E());
				}
				return (h(), { unsubscribe: o(h) });
			},
			[_]() {
				return this;
			},
		};
	}
	return (
		y({ type: b.INIT }), { dispatch: y, subscribe: l, getState: E, replaceReducer: m, [_]: g }
	);
});
/** @line 84 */
(function l(t, r, e) {
	if ("function" != typeof t) throw Error(n(2));
	if (
		("function" == typeof r && "function" == typeof e) ||
		("function" == typeof e && "function" == typeof arguments[3])
	)
		throw Error(n(0));
	if (("function" == typeof r && void 0 === e && ((e = r), (r = void 0)), void 0 !== e)) {
		if ("function" != typeof e) throw Error(n(1));
		return e(l)(t, r);
	}
	let o = t,
		f = r,
		p = new Map(),
		y = p,
		h = 0,
		s = !1;
	function E() {
		y === p &&
			((y = new Map()),
			p.forEach((t, r) => {
				y.set(r, t);
			}));
	}
	function a() {
		if (s) throw Error(n(3));
		return f;
	}
	function d(t) {
		if ("function" != typeof t) throw Error(n(4));
		if (s) throw Error(n(5));
		let r = !0;
		E();
		let e = h++;
		return (
			y.set(e, t),
			function () {
				if (r) {
					if (s) throw Error(n(6));
					((r = !1), E(), y.delete(e), (p = null));
				}
			}
		);
	}
	function b(t) {
		if (!c(t)) throw Error(n(7));
		if (void 0 === t.type) throw Error(n(8));
		if ("string" != typeof t.type) throw Error(n(17));
		if (s) throw Error(n(9));
		try {
			((s = !0), (f = o(f, t)));
		} finally {
			s = !1;
		}
		return (
			(p = y).forEach((t) => {
				t();
			}),
			t
		);
	}
	return (
		b({ type: u.INIT }),
		{
			dispatch: b,
			subscribe: d,
			getState: a,
			replaceReducer: function (t) {
				if ("function" != typeof t) throw Error(n(10));
				((o = t), b({ type: u.REPLACE }));
			},
			[i]: function () {
				return {
					subscribe(t) {
						if ("object" != typeof t || null === t) throw Error(n(11));
						function r() {
							t.next && t.next(a());
						}
						return (r(), { unsubscribe: d(r) });
					},
					[i]() {
						return this;
					},
				};
			},
		}
	);
});
/** @line 107 */
(function ensureCanMutateNextListeners() {
	if (nextListeners === currentListeners) {
		nextListeners = /* @__PURE__ */ new Map();
		currentListeners.forEach((listener, key) => {
			nextListeners.set(key, listener);
		});
	}
});
/** @line 107 */
(function f() {
	i === u &&
		((i = new Map()),
		u.forEach((o, p) => {
			i.set(p, o);
		}));
});
/** @line 121 */
(function subscribe(listener) {
	if (typeof listener !== "function") {
		throw new Error(
			true
				? formatProdErrorMessage(4)
				: `Expected the listener to be a function. Instead, received: '${kindOf(listener)}'`,
		);
	}
	if (isDispatching) {
		throw new Error(
			true
				? formatProdErrorMessage(5)
				: "You may not call store.subscribe() while the reducer is executing. If you would like to be notified after the store has been updated, subscribe from a component and invoke store.getState() in the callback to access the latest state. See https://redux.js.org/api/store#subscribelistener for more details.",
		);
	}
	let isSubscribed = true;
	ensureCanMutateNextListeners();
	const listenerId = listenerIdCounter++;
	nextListeners.set(listenerId, listener);
	return function unsubscribe() {
		if (!isSubscribed) {
			return;
		}
		if (isDispatching) {
			throw new Error(
				true
					? formatProdErrorMessage(6)
					: "You may not unsubscribe from a store listener while the reducer is executing. See https://redux.js.org/api/store#subscribelistener for more details.",
			);
		}
		isSubscribed = false;
		ensureCanMutateNextListeners();
		nextListeners.delete(listenerId);
		currentListeners = null;
	};
});
/** @line 121 */
(function l(o) {
	if (typeof o != "function") throw new Error(r(4));
	if (c) throw new Error(r(5));
	let p = !0;
	f();
	let h = d++;
	return (
		i.set(h, o),
		function () {
			if (p) {
				if (c) throw new Error(r(6));
				((p = !1), f(), i.delete(h), (u = null));
			}
		}
	);
});
/** @line 121 */
(function d(t) {
	if ("function" != typeof t) throw Error(n(4));
	if (s) throw Error(n(5));
	let r = !0;
	E();
	let e = h++;
	return (
		y.set(e, t),
		function () {
			if (r) {
				if (s) throw Error(n(6));
				((r = !1), E(), y.delete(e), (p = null));
			}
		}
	);
});
/** @line 132 */
(function unsubscribe() {
	if (!isSubscribed) {
		return;
	}
	if (isDispatching) {
		throw new Error(
			true
				? formatProdErrorMessage(6)
				: "You may not unsubscribe from a store listener while the reducer is executing. See https://redux.js.org/api/store#subscribelistener for more details.",
		);
	}
	isSubscribed = false;
	ensureCanMutateNextListeners();
	nextListeners.delete(listenerId);
	currentListeners = null;
});
/** @line 132 */
(function () {
	if (p) {
		if (c) throw new Error(r(6));
		((p = !1), f(), i.delete(h), (u = null));
	}
});
/** @line 132 */
(function () {
	if (r) {
		if (s) throw Error(n(6));
		((r = !1), E(), y.delete(e), (p = null));
	}
});
/** @line 145 */
(function dispatch(action) {
	if (!isPlainObject(action)) {
		throw new Error(
			true
				? formatProdErrorMessage(7)
				: `Actions must be plain objects. Instead, the actual type was: '${kindOf(action)}'. You may need to add middleware to your store setup to handle dispatching other values, such as 'redux-thunk' to handle dispatching functions. See https://redux.js.org/tutorials/fundamentals/part-4-store#middleware and https://redux.js.org/tutorials/fundamentals/part-6-async-logic#using-the-redux-thunk-middleware for examples.`,
		);
	}
	if (typeof action.type === "undefined") {
		throw new Error(
			true
				? formatProdErrorMessage(8)
				: 'Actions may not have an undefined "type" property. You may have misspelled an action type string constant.',
		);
	}
	if (typeof action.type !== "string") {
		throw new Error(
			true
				? formatProdErrorMessage(17)
				: `Action "type" property must be a string. Instead, the actual type was: '${kindOf(action.type)}'. Value was: '${action.type}' (stringified)`,
		);
	}
	if (isDispatching) {
		throw new Error(true ? formatProdErrorMessage(9) : "Reducers may not dispatch actions.");
	}
	try {
		isDispatching = true;
		currentState = currentReducer(currentState, action);
	} finally {
		isDispatching = false;
	}
	const listeners = (currentListeners = nextListeners);
	listeners.forEach((listener) => {
		listener();
	});
	return action;
});
/** @line 145 */
(function y(o) {
	if (!O(o)) throw new Error(r(7));
	if (typeof o.type > "u") throw new Error(r(8));
	if (typeof o.type != "string") throw new Error(r(17));
	if (c) throw new Error(r(9));
	try {
		((c = !0), (a = s(a, o)));
	} finally {
		c = !1;
	}
	return (
		(u = i).forEach((h) => {
			h();
		}),
		o
	);
});
/** @line 145 */
(function b(t) {
	if (!c(t)) throw Error(n(7));
	if (void 0 === t.type) throw Error(n(8));
	if ("string" != typeof t.type) throw Error(n(17));
	if (s) throw Error(n(9));
	try {
		((s = !0), (f = o(f, t)));
	} finally {
		s = !1;
	}
	return (
		(p = y).forEach((t) => {
			t();
		}),
		t
	);
});
/** @line 170 */
(function replaceReducer(nextReducer) {
	if (typeof nextReducer !== "function") {
		throw new Error(
			true
				? formatProdErrorMessage(10)
				: `Expected the nextReducer to be a function. Instead, received: '${kindOf(nextReducer)}`,
		);
	}
	currentReducer = nextReducer;
	dispatch({
		type: actionTypes_default.REPLACE,
	});
});
/** @line 179 */
(function observable() {
	const outerSubscribe = subscribe;
	return {
		/**
		 * The minimal observable subscription method.
		 * @param observer Any object that can be used as an observer.
		 * The observer object should have a `next` method.
		 * @returns An object with an `unsubscribe` method that can
		 * be used to unsubscribe the observable from the store, and prevent further
		 * emission of values from the observable.
		 */
		subscribe(observer) {
			if (typeof observer !== "object" || observer === null) {
				throw new Error(
					true
						? formatProdErrorMessage(11)
						: `Expected the observer to be an object. Instead, received: '${kindOf(observer)}'`,
				);
			}
			function observeState() {
				const observerAsObserver = observer;
				if (observerAsObserver.next) {
					observerAsObserver.next(getState());
				}
			}
			observeState();
			const unsubscribe = outerSubscribe(observeState);
			return {
				unsubscribe,
			};
		},
		[symbol_observable_default]() {
			return this;
		},
	};
});
/** @line 179 */
(function g() {
	let o = l;
	return {
		subscribe(p) {
			if (typeof p != "object" || p === null) throw new Error(r(11));
			function h() {
				let x = p;
				x.next && x.next(E());
			}
			return (h(), { unsubscribe: o(h) });
		},
		[_]() {
			return this;
		},
	};
});
/** @line 179 */
(function () {
	return {
		subscribe(t) {
			if ("object" != typeof t || null === t) throw Error(n(11));
			function r() {
				t.next && t.next(a());
			}
			return (r(), { unsubscribe: d(r) });
		},
		[i]() {
			return this;
		},
	};
});
/** @line 190 */
({
	method(observer) {
		if (typeof observer !== "object" || observer === null) {
			throw new Error(
				true
					? formatProdErrorMessage(11)
					: `Expected the observer to be an object. Instead, received: '${kindOf(observer)}'`,
			);
		}
		function observeState() {
			const observerAsObserver = observer;
			if (observerAsObserver.next) {
				observerAsObserver.next(getState());
			}
		}
		observeState();
		const unsubscribe = outerSubscribe(observeState);
		return {
			unsubscribe,
		};
	},
});
/** @line 190 */
({
	method(p) {
		if (typeof p != "object" || p === null) throw new Error(r(11));
		function h() {
			let x = p;
			x.next && x.next(E());
		}
		return (h(), { unsubscribe: o(h) });
	},
});
/** @line 258 */
(function assertReducerShape(reducers) {
	Object.keys(reducers).forEach((key) => {
		const reducer = reducers[key];
		const initialState = reducer(void 0, {
			type: actionTypes_default.INIT,
		});
		if (typeof initialState === "undefined") {
			throw new Error(
				true
					? formatProdErrorMessage(12)
					: `The slice reducer for key "${key}" returned undefined during initialization. If the state passed to the reducer is undefined, you must explicitly return the initial state. The initial state may not be undefined. If you don't want to set a value for this reducer, you can use null instead of undefined.`,
			);
		}
		if (
			typeof reducer(void 0, {
				type: actionTypes_default.PROBE_UNKNOWN_ACTION(),
			}) === "undefined"
		) {
			throw new Error(
				true
					? formatProdErrorMessage(13)
					: `The slice reducer for key "${key}" returned undefined when probed with a random type. Don't try to handle '${actionTypes_default.INIT}' or other actions in "redux/*" namespace. They are considered private. Instead, you must return the current state for any unknown actions, unless it is undefined, in which case you must return the initial state, regardless of the action type. The initial state may not be undefined, but can be null.`,
			);
		}
	});
});
/** @line 258 */
(function R(e) {
	Object.keys(e).forEach((t) => {
		let n = e[t];
		if (typeof n(void 0, { type: b.INIT }) > "u") throw new Error(r(12));
		if (typeof n(void 0, { type: b.PROBE_UNKNOWN_ACTION() }) > "u") throw new Error(r(13));
	});
});
/** @line 259 */
(key) => {
	const reducer = reducers[key];
	const initialState = reducer(void 0, {
		type: actionTypes_default.INIT,
	});
	if (typeof initialState === "undefined") {
		throw new Error(
			true
				? formatProdErrorMessage(12)
				: `The slice reducer for key "${key}" returned undefined during initialization. If the state passed to the reducer is undefined, you must explicitly return the initial state. The initial state may not be undefined. If you don't want to set a value for this reducer, you can use null instead of undefined.`,
		);
	}
	if (
		typeof reducer(void 0, {
			type: actionTypes_default.PROBE_UNKNOWN_ACTION(),
		}) === "undefined"
	) {
		throw new Error(
			true
				? formatProdErrorMessage(13)
				: `The slice reducer for key "${key}" returned undefined when probed with a random type. Don't try to handle '${actionTypes_default.INIT}' or other actions in "redux/*" namespace. They are considered private. Instead, you must return the current state for any unknown actions, unless it is undefined, in which case you must return the initial state, regardless of the action type. The initial state may not be undefined, but can be null.`,
		);
	}
};
/** @line 259 */
(t) => {
	let n = e[t];
	if (typeof n(void 0, { type: b.INIT }) > "u") throw new Error(r(12));
	if (typeof n(void 0, { type: b.PROBE_UNKNOWN_ACTION() }) > "u") throw new Error(r(13));
};
/** @line 274 */
(function combineReducers(reducers) {
	const reducerKeys = Object.keys(reducers);
	const finalReducers = {};
	for (let i = 0; i < reducerKeys.length; i++) {
		const key = reducerKeys[i];
		if (false) {
			if (typeof reducers[key] === "undefined") {
				warning(`No reducer provided for key "${key}"`);
			}
		}
		if (typeof reducers[key] === "function") {
			finalReducers[key] = reducers[key];
		}
	}
	const finalReducerKeys = Object.keys(finalReducers);
	let unexpectedKeyCache;
	if (false) {
		unexpectedKeyCache = {};
	}
	let shapeAssertionError;
	try {
		assertReducerShape(finalReducers);
	} catch (e) {
		shapeAssertionError = e;
	}
	return function combination(state = {}, action) {
		if (shapeAssertionError) {
			throw shapeAssertionError;
		}
		if (false) {
			const warningMessage = getUnexpectedStateShapeWarningMessage(
				state,
				finalReducers,
				action,
				unexpectedKeyCache,
			);
			if (warningMessage) {
				warning(warningMessage);
			}
		}
		let hasChanged = false;
		const nextState = {};
		for (let i = 0; i < finalReducerKeys.length; i++) {
			const key = finalReducerKeys[i];
			const reducer = finalReducers[key];
			const previousStateForKey = state[key];
			const nextStateForKey = reducer(previousStateForKey, action);
			if (typeof nextStateForKey === "undefined") {
				const actionType = action && action.type;
				throw new Error(
					true
						? formatProdErrorMessage(14)
						: `When called with an action of type ${actionType ? `"${String(actionType)}"` : "(unknown type)"}, the slice reducer for key "${key}" returned undefined. To ignore an action, you must explicitly return the previous state. If you want this reducer to hold no value, you can return null instead of undefined.`,
				);
			}
			nextState[key] = nextStateForKey;
			hasChanged = hasChanged || nextStateForKey !== previousStateForKey;
		}
		hasChanged = hasChanged || finalReducerKeys.length !== Object.keys(state).length;
		return hasChanged ? nextState : state;
	};
});
/** @line 274 */
(function P(e) {
	let t = Object.keys(e),
		n = {};
	for (let i = 0; i < t.length; i++) {
		let d = t[i];
		typeof e[d] == "function" && (n[d] = e[d]);
	}
	let s = Object.keys(n),
		a,
		u;
	try {
		R(n);
	} catch (i) {
		u = i;
	}
	return function (d = {}, c) {
		if (u) throw u;
		let f = !1,
			E = {};
		for (let l = 0; l < s.length; l++) {
			let y = s[l],
				m = n[y],
				g = d[y],
				w = m(g, c);
			if (typeof w > "u") {
				let o = c && c.type;
				throw new Error(r(14));
			}
			((E[y] = w), (f = f || w !== g));
		}
		return ((f = f || s.length !== Object.keys(d).length), f ? E : d);
	};
});
/** @line 274 */
(function y(t) {
	let r,
		e = Object.keys(t),
		o = {};
	for (let r = 0; r < e.length; r++) {
		let n = e[r];
		"function" == typeof t[n] && (o[n] = t[n]);
	}
	let i = Object.keys(o);
	try {
		Object.keys(o).forEach((t) => {
			let r = o[t];
			if (void 0 === r(void 0, { type: u.INIT })) throw Error(n(12));
			if (void 0 === r(void 0, { type: u.PROBE_UNKNOWN_ACTION() })) throw Error(n(13));
		});
	} catch (t) {
		r = t;
	}
	return function (t = {}, e) {
		if (r) throw r;
		let f = !1,
			u = {};
		for (let r = 0; r < i.length; r++) {
			let c = i[r],
				l = o[c],
				p = t[c],
				y = l(p, e);
			if (void 0 === y) throw (e && e.type, Error(n(14)));
			((u[c] = y), (f = f || y !== p));
		}
		return (f = f || i.length !== Object.keys(t).length) ? u : t;
	};
});
/** @line 299 */
(function combination(state = {}, action) {
	if (shapeAssertionError) {
		throw shapeAssertionError;
	}
	if (false) {
		const warningMessage = getUnexpectedStateShapeWarningMessage(
			state,
			finalReducers,
			action,
			unexpectedKeyCache,
		);
		if (warningMessage) {
			warning(warningMessage);
		}
	}
	let hasChanged = false;
	const nextState = {};
	for (let i = 0; i < finalReducerKeys.length; i++) {
		const key = finalReducerKeys[i];
		const reducer = finalReducers[key];
		const previousStateForKey = state[key];
		const nextStateForKey = reducer(previousStateForKey, action);
		if (typeof nextStateForKey === "undefined") {
			const actionType = action && action.type;
			throw new Error(
				true
					? formatProdErrorMessage(14)
					: `When called with an action of type ${actionType ? `"${String(actionType)}"` : "(unknown type)"}, the slice reducer for key "${key}" returned undefined. To ignore an action, you must explicitly return the previous state. If you want this reducer to hold no value, you can return null instead of undefined.`,
			);
		}
		nextState[key] = nextStateForKey;
		hasChanged = hasChanged || nextStateForKey !== previousStateForKey;
	}
	hasChanged = hasChanged || finalReducerKeys.length !== Object.keys(state).length;
	return hasChanged ? nextState : state;
});
/** @line 299 */
(function (d = {}, c) {
	if (u) throw u;
	let f = !1,
		E = {};
	for (let l = 0; l < s.length; l++) {
		let y = s[l],
			m = n[y],
			g = d[y],
			w = m(g, c);
		if (typeof w > "u") {
			let o = c && c.type;
			throw new Error(r(14));
		}
		((E[y] = w), (f = f || w !== g));
	}
	return ((f = f || s.length !== Object.keys(d).length), f ? E : d);
});
/** @line 299 */
(function (t = {}, e) {
	if (r) throw r;
	let f = !1,
		u = {};
	for (let r = 0; r < i.length; r++) {
		let c = i[r],
			l = o[c],
			p = t[c],
			y = l(p, e);
		if (void 0 === y) throw (e && e.type, Error(n(14)));
		((u[c] = y), (f = f || y !== p));
	}
	return (f = f || i.length !== Object.keys(t).length) ? u : t;
});
/** @line 334 */
(function bindActionCreators(actionCreators, dispatch) {
	if (typeof actionCreators === "function") {
		return bindActionCreator(actionCreators, dispatch);
	}
	if (typeof actionCreators !== "object" || actionCreators === null) {
		throw new Error(
			true
				? formatProdErrorMessage(16)
				: `bindActionCreators expected an object or a function, but instead received: '${kindOf(actionCreators)}'. Did you write "import ActionCreators from" instead of "import * as ActionCreators from"?`,
		);
	}
	const boundActionCreators = {};
	for (const key in actionCreators) {
		const actionCreator = actionCreators[key];
		if (typeof actionCreator === "function") {
			boundActionCreators[key] = bindActionCreator(actionCreator, dispatch);
		}
	}
	return boundActionCreators;
});
/** @line 352 */
(function compose(...funcs) {
	if (funcs.length === 0) {
		return (arg) => arg;
	}
	if (funcs.length === 1) {
		return funcs[0];
	}
	return funcs.reduce(
		(a, b) =>
			(...args) =>
				a(b(...args)),
	);
});
/** @line 352 */
(function D(...e) {
	return e.length === 0
		? (t) => t
		: e.length === 1
			? e[0]
			: e.reduce(
					(t, n) =>
						(...s) =>
							t(n(...s)),
				);
});
/** @line 352 */
(function E(...t) {
	return 0 === t.length
		? (t) => t
		: 1 === t.length
			? t[0]
			: t.reduce(
					(t, r) =>
						(...e) =>
							t(r(...e)),
				);
});
/** @line 363 */
(function applyMiddleware(...middlewares) {
	return (createStore2) => (reducer, preloadedState) => {
		const store = createStore2(reducer, preloadedState);
		let dispatch = () => {
			throw new Error(
				true
					? formatProdErrorMessage(15)
					: "Dispatching while constructing your middleware is not allowed. Other middleware would not be applied to this dispatch.",
			);
		};
		const middlewareAPI = {
			getState: store.getState,
			dispatch: (action, ...args) => dispatch(action, ...args),
		};
		const chain = middlewares.map((middleware) => middleware(middlewareAPI));
		dispatch = compose(...chain)(store.dispatch);
		return {
			...store,
			dispatch,
		};
	};
});
/** @line 363 */
(function M(...e) {
	return (t) => (n, s) => {
		let a = t(n, s),
			u = () => {
				throw new Error(r(15));
			},
			i = { getState: a.getState, dispatch: (c, ...f) => u(c, ...f) },
			d = e.map((c) => c(i));
		return ((u = D(...d)(a.dispatch)), { ...a, dispatch: u });
	};
});
/** @line 363 */
(function a(...t) {
	return (r) => (e, o) => {
		let i = r(e, o),
			f = () => {
				throw Error(n(15));
			},
			u = { getState: i.getState, dispatch: (t, ...r) => f(t, ...r) };
		return ((f = E(...t.map((t) => t(u)))(i.dispatch)), { ...i, dispatch: f });
	};
});
/** @line 364 */
(createStore2) => (reducer, preloadedState) => {
	const store = createStore2(reducer, preloadedState);
	let dispatch = () => {
		throw new Error(
			true
				? formatProdErrorMessage(15)
				: "Dispatching while constructing your middleware is not allowed. Other middleware would not be applied to this dispatch.",
		);
	};
	const middlewareAPI = {
		getState: store.getState,
		dispatch: (action, ...args) => dispatch(action, ...args),
	};
	const chain = middlewares.map((middleware) => middleware(middlewareAPI));
	dispatch = compose(...chain)(store.dispatch);
	return {
		...store,
		dispatch,
	};
};
/** @line 364 */
(t) => (n, s) => {
	let a = t(n, s),
		u = () => {
			throw new Error(r(15));
		},
		i = { getState: a.getState, dispatch: (c, ...f) => u(c, ...f) },
		d = e.map((c) => c(i));
	return ((u = D(...d)(a.dispatch)), { ...a, dispatch: u });
};
/** @line 364 */
(r) => (e, o) => {
	let i = r(e, o),
		f = () => {
			throw Error(n(15));
		},
		u = { getState: i.getState, dispatch: (t, ...r) => f(t, ...r) };
	return ((f = E(...t.map((t) => t(u)))(i.dispatch)), { ...i, dispatch: f });
};
/** @line 364 */
(reducer, preloadedState) => {
	const store = createStore2(reducer, preloadedState);
	let dispatch = () => {
		throw new Error(
			true
				? formatProdErrorMessage(15)
				: "Dispatching while constructing your middleware is not allowed. Other middleware would not be applied to this dispatch.",
		);
	};
	const middlewareAPI = {
		getState: store.getState,
		dispatch: (action, ...args) => dispatch(action, ...args),
	};
	const chain = middlewares.map((middleware) => middleware(middlewareAPI));
	dispatch = compose(...chain)(store.dispatch);
	return {
		...store,
		dispatch,
	};
};
/** @line 364 */
(n, s) => {
	let a = t(n, s),
		u = () => {
			throw new Error(r(15));
		},
		i = { getState: a.getState, dispatch: (c, ...f) => u(c, ...f) },
		d = e.map((c) => c(i));
	return ((u = D(...d)(a.dispatch)), { ...a, dispatch: u });
};
/** @line 364 */
(e, o) => {
	let i = r(e, o),
		f = () => {
			throw Error(n(15));
		},
		u = { getState: i.getState, dispatch: (t, ...r) => f(t, ...r) };
	return ((f = E(...t.map((t) => t(u)))(i.dispatch)), { ...i, dispatch: f });
};
