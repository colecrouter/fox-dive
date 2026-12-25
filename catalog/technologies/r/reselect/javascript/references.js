// Reference data only. Adapted from readable and minified builds, with isolated function wrappers and formatting.
// See REFERENCES-LICENSE.txt for upstream notices.
/**
 * @package reselect
 * @version 4.1.8
 * @source https://unpkg.com/reselect@4.1.8/es/defaultMemoize.js
 * @license MIT
 */
/** @line 5 */
(function createSingletonCache(equals) {
	var entry;
	return {
		get: function get(key) {
			if (entry && equals(entry.key, key)) {
				return entry.value;
			}
			return NOT_FOUND;
		},
		put: function put(key, value) {
			entry = {
				key,
				value,
			};
		},
		getEntries: function getEntries() {
			return entry ? [entry] : [];
		},
		clear: function clear() {
			entry = void 0;
		},
	};
});
/** @line 5 */
(function N(n) {
	var t;
	return {
		get: function (r) {
			return t && n(t.key, r) ? t.value : g;
		},
		put: function (r, c) {
			t = { key: r, value: c };
		},
		getEntries: function () {
			return t ? [t] : [];
		},
		clear: function () {
			t = void 0;
		},
	};
});
/** @line 30 */
(function createLruCache(maxSize, equals) {
	var entries = [];
	function get(key) {
		var cacheIndex = entries.findIndex(function (entry2) {
			return equals(key, entry2.key);
		});
		if (cacheIndex > -1) {
			var entry = entries[cacheIndex];
			if (cacheIndex > 0) {
				entries.splice(cacheIndex, 1);
				entries.unshift(entry);
			}
			return entry.value;
		}
		return NOT_FOUND;
	}
	function put(key, value) {
		if (get(key) === NOT_FOUND) {
			entries.unshift({
				key,
				value,
			});
			if (entries.length > maxSize) {
				entries.pop();
			}
		}
	}
	function getEntries() {
		return entries;
	}
	function clear() {
		entries = [];
	}
	return {
		get,
		put,
		getEntries,
		clear,
	};
});
/** @line 30 */
(function D(n, t) {
	var e = [];
	function r(u) {
		var a = e.findIndex(function (f) {
			return t(u, f.key);
		});
		if (a > -1) {
			var i = e[a];
			return (a > 0 && (e.splice(a, 1), e.unshift(i)), i.value);
		}
		return g;
	}
	function c(u, a) {
		r(u) === g && (e.unshift({ key: u, value: a }), e.length > n && e.pop());
	}
	function o() {
		return e;
	}
	function l() {
		e = [];
	}
	return { get: r, put: c, getEntries: o, clear: l };
});
/** @line 33 */
(function get(key) {
	var cacheIndex = entries.findIndex(function (entry2) {
		return equals(key, entry2.key);
	});
	if (cacheIndex > -1) {
		var entry = entries[cacheIndex];
		if (cacheIndex > 0) {
			entries.splice(cacheIndex, 1);
			entries.unshift(entry);
		}
		return entry.value;
	}
	return NOT_FOUND;
});
/** @line 33 */
(function r(u) {
	var a = e.findIndex(function (f) {
		return t(u, f.key);
	});
	if (a > -1) {
		var i = e[a];
		return (a > 0 && (e.splice(a, 1), e.unshift(i)), i.value);
	}
	return g;
});
/** @line 53 */
(function put(key, value) {
	if (get(key) === NOT_FOUND) {
		entries.unshift({
			key,
			value,
		});
		if (entries.length > maxSize) {
			entries.pop();
		}
	}
});
/** @line 53 */
(function c(u, a) {
	r(u) === g && (e.unshift({ key: u, value: a }), e.length > n && e.pop());
});
/** @line 86 */
(function createCacheKeyComparator(equalityCheck) {
	return function areArgumentsShallowlyEqual(prev, next) {
		if (prev === null || next === null || prev.length !== next.length) {
			return false;
		}
		var length = prev.length;
		for (var i = 0; i < length; i++) {
			if (!equalityCheck(prev[i], next[i])) {
				return false;
			}
		}
		return true;
	};
});
/** @line 86 */
(function M(n) {
	return function (e, r) {
		if (e === null || r === null || e.length !== r.length) return !1;
		for (var c = e.length, o = 0; o < c; o++) if (!n(e[o], r[o])) return !1;
		return !0;
	};
});
/** @line 87 */
(function areArgumentsShallowlyEqual(prev, next) {
	if (prev === null || next === null || prev.length !== next.length) {
		return false;
	}
	var length = prev.length;
	for (var i = 0; i < length; i++) {
		if (!equalityCheck(prev[i], next[i])) {
			return false;
		}
	}
	return true;
});
/** @line 87 */
(function (e, r) {
	if (e === null || r === null || e.length !== r.length) return !1;
	for (var c = e.length, o = 0; o < c; o++) if (!n(e[o], r[o])) return !1;
	return !0;
});
/** @line 87 */
(function (e, t) {
	if (null === e || null === t || e.length !== t.length) return !1;
	for (var n = e.length, u = 0; u < n; u++) if (!r(e[u], t[u])) return !1;
	return !0;
});
/** @line 106 */
(function defaultMemoize(func, equalityCheckOrOptions) {
	var providedOptions =
		typeof equalityCheckOrOptions === "object"
			? equalityCheckOrOptions
			: {
					equalityCheck: equalityCheckOrOptions,
				};
	var _providedOptions$equa = providedOptions.equalityCheck,
		equalityCheck = _providedOptions$equa === void 0 ? defaultEqualityCheck : _providedOptions$equa,
		_providedOptions$maxS = providedOptions.maxSize,
		maxSize = _providedOptions$maxS === void 0 ? 1 : _providedOptions$maxS,
		resultEqualityCheck = providedOptions.resultEqualityCheck;
	var comparator = createCacheKeyComparator(equalityCheck);
	var cache =
		maxSize === 1 ? createSingletonCache(comparator) : createLruCache(maxSize, comparator);
	function memoized() {
		var value = cache.get(arguments);
		if (value === NOT_FOUND) {
			value = func.apply(null, arguments);
			if (resultEqualityCheck) {
				var entries = cache.getEntries();
				var matchingEntry = entries.find(function (entry) {
					return resultEqualityCheck(entry.value, value);
				});
				if (matchingEntry) {
					value = matchingEntry.value;
				}
			}
			cache.put(arguments, value);
		}
		return value;
	}
	memoized.clearCache = function () {
		return cache.clear();
	};
	return memoized;
});
/** @line 106 */
(function E(n, t) {
	var e = typeof t == "object" ? t : { equalityCheck: t },
		r = e.equalityCheck,
		c = r === void 0 ? x : r,
		o = e.maxSize,
		l = o === void 0 ? 1 : o,
		u = e.resultEqualityCheck,
		a = M(c),
		i = l === 1 ? N(a) : D(l, a);
	function f() {
		var p = i.get(arguments);
		if (p === g) {
			if (((p = n.apply(null, arguments)), u)) {
				var s = i.getEntries(),
					v = s.find(function (d) {
						return u(d.value, p);
					});
				v && (p = v.value);
			}
			i.put(arguments, p);
		}
		return p;
	}
	return (
		(f.clearCache = function () {
			return i.clear();
		}),
		f
	);
});
/** @line 106 */
(function i(e, t) {
	var r,
		n,
		i = "object" == typeof t ? t : { equalityCheck: t },
		c = i.equalityCheck,
		a = i.maxSize,
		f = void 0 === a ? 1 : a,
		l = i.resultEqualityCheck,
		p =
			((r = void 0 === c ? o : c),
			function (e, t) {
				if (null === e || null === t || e.length !== t.length) return !1;
				for (var n = e.length, u = 0; u < n; u++) if (!r(e[u], t[u])) return !1;
				return !0;
			}),
		v =
			1 === f
				? {
						get: function (e) {
							return n && p(n.key, e) ? n.value : u;
						},
						put: function (e, t) {
							n = { key: e, value: t };
						},
						getEntries: function () {
							return n ? [n] : [];
						},
						clear: function () {
							n = void 0;
						},
					}
				: (function (e, t) {
						var r = [];
						function n(e) {
							var n = r.findIndex(function (r) {
								return t(e, r.key);
							});
							if (n > -1) {
								var o = r[n];
								return (n > 0 && (r.splice(n, 1), r.unshift(o)), o.value);
							}
							return u;
						}
						return {
							get: n,
							put: function (t, o) {
								n(t) === u && (r.unshift({ key: t, value: o }), r.length > e && r.pop());
							},
							getEntries: function () {
								return r;
							},
							clear: function () {
								r = [];
							},
						};
					})(f, p);
	function s() {
		var t = v.get(arguments);
		if (t === u) {
			if (((t = e.apply(null, arguments)), l)) {
				var r = v.getEntries().find(function (e) {
					return l(e.value, t);
				});
				r && (t = r.value);
			}
			v.put(arguments, t);
		}
		return t;
	}
	return (
		(s.clearCache = function () {
			return v.clear();
		}),
		s
	);
});
/** @line 118 */
(function memoized() {
	var value = cache.get(arguments);
	if (value === NOT_FOUND) {
		value = func.apply(null, arguments);
		if (resultEqualityCheck) {
			var entries = cache.getEntries();
			var matchingEntry = entries.find(function (entry) {
				return resultEqualityCheck(entry.value, value);
			});
			if (matchingEntry) {
				value = matchingEntry.value;
			}
		}
		cache.put(arguments, value);
	}
	return value;
});
/** @line 118 */
(function f() {
	var p = i.get(arguments);
	if (p === g) {
		if (((p = n.apply(null, arguments)), u)) {
			var s = i.getEntries(),
				v = s.find(function (d) {
					return u(d.value, p);
				});
			v && (p = v.value);
		}
		i.put(arguments, p);
	}
	return p;
});
/** @line 118 */
(function s() {
	var t = v.get(arguments);
	if (t === u) {
		if (((t = e.apply(null, arguments)), l)) {
			var r = v.getEntries().find(function (e) {
				return l(e.value, t);
			});
			r && (t = r.value);
		}
		v.put(arguments, t);
	}
	return t;
});
/**
 * @package reselect
 * @version 4.1.8
 * @source https://unpkg.com/reselect@4.1.8/es/index.js
 * @license MIT
 */
/** @line 4 */
(function getDependencies(funcs) {
	var dependencies = Array.isArray(funcs[0]) ? funcs[0] : funcs;
	if (
		!dependencies.every(function (dep) {
			return typeof dep === "function";
		})
	) {
		var dependencyTypes = dependencies
			.map(function (dep) {
				return typeof dep === "function"
					? "function " + (dep.name || "unnamed") + "()"
					: typeof dep;
			})
			.join(", ");
		throw new Error(
			"createSelector expects all input-selectors to be functions, but received the following types: [" +
				dependencyTypes +
				"]",
		);
	}
	return dependencies;
});
/** @line 4 */
(function P(n) {
	var t = Array.isArray(n[0]) ? n[0] : n;
	if (
		!t.every(function (r) {
			return typeof r == "function";
		})
	) {
		var e = t
			.map(function (r) {
				return typeof r == "function" ? "function " + (r.name || "unnamed") + "()" : typeof r;
			})
			.join(", ");
		throw new Error(
			"createSelector expects all input-selectors to be functions, but received the following types: [" +
				e +
				"]",
		);
	}
	return t;
});
/** @line 19 */
(function createSelectorCreator(memoize) {
	for (
		var _len = arguments.length,
			memoizeOptionsFromArgs = new Array(_len > 1 ? _len - 1 : 0),
			_key = 1;
		_key < _len;
		_key++
	) {
		memoizeOptionsFromArgs[_key - 1] = arguments[_key];
	}
	var createSelector2 = function createSelector3() {
		for (
			var _len2 = arguments.length, funcs = new Array(_len2), _key2 = 0;
			_key2 < _len2;
			_key2++
		) {
			funcs[_key2] = arguments[_key2];
		}
		var _recomputations = 0;
		var _lastResult;
		var directlyPassedOptions = {
			memoizeOptions: void 0,
		};
		var resultFunc = funcs.pop();
		if (typeof resultFunc === "object") {
			directlyPassedOptions = resultFunc;
			resultFunc = funcs.pop();
		}
		if (typeof resultFunc !== "function") {
			throw new Error(
				"createSelector expects an output function after the inputs, but received: [" +
					typeof resultFunc +
					"]",
			);
		}
		var _directlyPassedOption = directlyPassedOptions,
			_directlyPassedOption2 = _directlyPassedOption.memoizeOptions,
			memoizeOptions =
				_directlyPassedOption2 === void 0 ? memoizeOptionsFromArgs : _directlyPassedOption2;
		var finalMemoizeOptions = Array.isArray(memoizeOptions) ? memoizeOptions : [memoizeOptions];
		var dependencies = getDependencies(funcs);
		var memoizedResultFunc = memoize.apply(
			void 0,
			[
				function recomputationWrapper() {
					_recomputations++;
					return resultFunc.apply(null, arguments);
				},
			].concat(finalMemoizeOptions),
		);
		var selector = memoize(function dependenciesChecker() {
			var params = [];
			var length = dependencies.length;
			for (var i = 0; i < length; i++) {
				params.push(dependencies[i].apply(null, arguments));
			}
			_lastResult = memoizedResultFunc.apply(null, params);
			return _lastResult;
		});
		Object.assign(selector, {
			resultFunc,
			memoizedResultFunc,
			dependencies,
			lastResult: function lastResult() {
				return _lastResult;
			},
			recomputations: function recomputations() {
				return _recomputations;
			},
			resetRecomputations: function resetRecomputations() {
				return (_recomputations = 0);
			},
		});
		return selector;
	};
	return createSelector2;
});
/** @line 19 */
(function z(n) {
	for (var t = arguments.length, e = new Array(t > 1 ? t - 1 : 0), r = 1; r < t; r++)
		e[r - 1] = arguments[r];
	var c = function () {
		for (var l = arguments.length, u = new Array(l), a = 0; a < l; a++) u[a] = arguments[a];
		var i = 0,
			f,
			p = { memoizeOptions: void 0 },
			s = u.pop();
		if ((typeof s == "object" && ((p = s), (s = u.pop())), typeof s != "function"))
			throw new Error(
				"createSelector expects an output function after the inputs, but received: [" +
					typeof s +
					"]",
			);
		var v = p,
			d = v.memoizeOptions,
			h = d === void 0 ? e : d,
			q = Array.isArray(h) ? h : [h],
			y = P(u),
			w = n.apply(
				void 0,
				[
					function () {
						return (i++, s.apply(null, arguments));
					},
				].concat(q),
			),
			C = n(function () {
				for (var O = [], A = y.length, S = 0; S < A; S++) O.push(y[S].apply(null, arguments));
				return ((f = w.apply(null, O)), f);
			});
		return (
			Object.assign(C, {
				resultFunc: s,
				memoizedResultFunc: w,
				dependencies: y,
				lastResult: function () {
					return f;
				},
				recomputations: function () {
					return i;
				},
				resetRecomputations: function () {
					return (i = 0);
				},
			}),
			C
		);
	};
	return c;
});
/** @line 19 */
(function c(e) {
	for (var t = arguments.length, r = Array(t > 1 ? t - 1 : 0), n = 1; n < t; n++)
		r[n - 1] = arguments[n];
	return function () {
		for (var t, n = arguments.length, u = Array(n), o = 0; o < n; o++) u[o] = arguments[o];
		var i = 0,
			c = { memoizeOptions: void 0 },
			a = u.pop();
		if (("object" == typeof a && ((c = a), (a = u.pop())), "function" != typeof a))
			throw Error(
				"createSelector expects an output function after the inputs, but received: [" +
					typeof a +
					"]",
			);
		var f = c.memoizeOptions,
			l = void 0 === f ? r : f,
			p = Array.isArray(l) ? l : [l],
			v = (function (e) {
				var t = Array.isArray(e[0]) ? e[0] : e;
				if (
					!t.every(function (e) {
						return "function" == typeof e;
					})
				)
					throw Error(
						"createSelector expects all input-selectors to be functions, but received the following types: [" +
							t
								.map(function (e) {
									return "function" == typeof e
										? "function " + (e.name || "unnamed") + "()"
										: typeof e;
								})
								.join(", ") +
							"]",
					);
				return t;
			})(u),
			s = e.apply(
				void 0,
				[
					function () {
						return (i++, a.apply(null, arguments));
					},
				].concat(p),
			),
			y = e(function () {
				for (var e = [], r = v.length, n = 0; n < r; n++) e.push(v[n].apply(null, arguments));
				return (t = s.apply(null, e));
			});
		return (
			Object.assign(y, {
				resultFunc: a,
				memoizedResultFunc: s,
				dependencies: v,
				lastResult: function () {
					return t;
				},
				recomputations: function () {
					return i;
				},
				resetRecomputations: function () {
					return (i = 0);
				},
			}),
			y
		);
	};
});
/** @line 24 */
(function createSelector3() {
	for (var _len2 = arguments.length, funcs = new Array(_len2), _key2 = 0; _key2 < _len2; _key2++) {
		funcs[_key2] = arguments[_key2];
	}
	var _recomputations = 0;
	var _lastResult;
	var directlyPassedOptions = {
		memoizeOptions: void 0,
	};
	var resultFunc = funcs.pop();
	if (typeof resultFunc === "object") {
		directlyPassedOptions = resultFunc;
		resultFunc = funcs.pop();
	}
	if (typeof resultFunc !== "function") {
		throw new Error(
			"createSelector expects an output function after the inputs, but received: [" +
				typeof resultFunc +
				"]",
		);
	}
	var _directlyPassedOption = directlyPassedOptions,
		_directlyPassedOption2 = _directlyPassedOption.memoizeOptions,
		memoizeOptions =
			_directlyPassedOption2 === void 0 ? memoizeOptionsFromArgs : _directlyPassedOption2;
	var finalMemoizeOptions = Array.isArray(memoizeOptions) ? memoizeOptions : [memoizeOptions];
	var dependencies = getDependencies(funcs);
	var memoizedResultFunc = memoize.apply(
		void 0,
		[
			function recomputationWrapper() {
				_recomputations++;
				return resultFunc.apply(null, arguments);
			},
		].concat(finalMemoizeOptions),
	);
	var selector = memoize(function dependenciesChecker() {
		var params = [];
		var length = dependencies.length;
		for (var i = 0; i < length; i++) {
			params.push(dependencies[i].apply(null, arguments));
		}
		_lastResult = memoizedResultFunc.apply(null, params);
		return _lastResult;
	});
	Object.assign(selector, {
		resultFunc,
		memoizedResultFunc,
		dependencies,
		lastResult: function lastResult() {
			return _lastResult;
		},
		recomputations: function recomputations() {
			return _recomputations;
		},
		resetRecomputations: function resetRecomputations() {
			return (_recomputations = 0);
		},
	});
	return selector;
});
/** @line 24 */
(function () {
	for (var l = arguments.length, u = new Array(l), a = 0; a < l; a++) u[a] = arguments[a];
	var i = 0,
		f,
		p = { memoizeOptions: void 0 },
		s = u.pop();
	if ((typeof s == "object" && ((p = s), (s = u.pop())), typeof s != "function"))
		throw new Error(
			"createSelector expects an output function after the inputs, but received: [" +
				typeof s +
				"]",
		);
	var v = p,
		d = v.memoizeOptions,
		h = d === void 0 ? e : d,
		q = Array.isArray(h) ? h : [h],
		y = P(u),
		w = n.apply(
			void 0,
			[
				function () {
					return (i++, s.apply(null, arguments));
				},
			].concat(q),
		),
		C = n(function () {
			for (var O = [], A = y.length, S = 0; S < A; S++) O.push(y[S].apply(null, arguments));
			return ((f = w.apply(null, O)), f);
		});
	return (
		Object.assign(C, {
			resultFunc: s,
			memoizedResultFunc: w,
			dependencies: y,
			lastResult: function () {
				return f;
			},
			recomputations: function () {
				return i;
			},
			resetRecomputations: function () {
				return (i = 0);
			},
		}),
		C
	);
});
/** @line 24 */
(function () {
	for (var t, n = arguments.length, u = Array(n), o = 0; o < n; o++) u[o] = arguments[o];
	var i = 0,
		c = { memoizeOptions: void 0 },
		a = u.pop();
	if (("object" == typeof a && ((c = a), (a = u.pop())), "function" != typeof a))
		throw Error(
			"createSelector expects an output function after the inputs, but received: [" +
				typeof a +
				"]",
		);
	var f = c.memoizeOptions,
		l = void 0 === f ? r : f,
		p = Array.isArray(l) ? l : [l],
		v = (function (e) {
			var t = Array.isArray(e[0]) ? e[0] : e;
			if (
				!t.every(function (e) {
					return "function" == typeof e;
				})
			)
				throw Error(
					"createSelector expects all input-selectors to be functions, but received the following types: [" +
						t
							.map(function (e) {
								return "function" == typeof e
									? "function " + (e.name || "unnamed") + "()"
									: typeof e;
							})
							.join(", ") +
						"]",
				);
			return t;
		})(u),
		s = e.apply(
			void 0,
			[
				function () {
					return (i++, a.apply(null, arguments));
				},
			].concat(p),
		),
		y = e(function () {
			for (var e = [], r = v.length, n = 0; n < r; n++) e.push(v[n].apply(null, arguments));
			return (t = s.apply(null, e));
		});
	return (
		Object.assign(y, {
			resultFunc: a,
			memoizedResultFunc: s,
			dependencies: v,
			lastResult: function () {
				return t;
			},
			recomputations: function () {
				return i;
			},
			resetRecomputations: function () {
				return (i = 0);
			},
		}),
		y
	);
});
/** @line 70 */
(function dependenciesChecker() {
	var params = [];
	var length = dependencies.length;
	for (var i = 0; i < length; i++) {
		params.push(dependencies[i].apply(null, arguments));
	}
	_lastResult = memoizedResultFunc.apply(null, params);
	return _lastResult;
});
/** @line 70 */
(function () {
	for (var O = [], A = y.length, S = 0; S < A; S++) O.push(y[S].apply(null, arguments));
	return ((f = w.apply(null, O)), f);
});
/** @line 70 */
(function () {
	for (var e = [], r = v.length, n = 0; n < r; n++) e.push(v[n].apply(null, arguments));
	return (t = s.apply(null, e));
});
/** @line 106 */
(function createStructuredSelector2(selectors, selectorCreator) {
	if (selectorCreator === void 0) {
		selectorCreator = createSelector;
	}
	if (typeof selectors !== "object") {
		throw new Error(
			"createStructuredSelector expects first argument to be an object " +
				("where each property is a selector, instead received a " + typeof selectors),
		);
	}
	var objectKeys = Object.keys(selectors);
	var resultSelector = selectorCreator(
		// @ts-ignore
		objectKeys.map(function (key) {
			return selectors[key];
		}),
		function () {
			for (
				var _len3 = arguments.length, values = new Array(_len3), _key3 = 0;
				_key3 < _len3;
				_key3++
			) {
				values[_key3] = arguments[_key3];
			}
			return values.reduce(function (composition, value, index) {
				composition[objectKeys[index]] = value;
				return composition;
			}, {});
		},
	);
	return resultSelector;
});
/** @line 106 */
(function (t, e) {
	if ((e === void 0 && (e = j), typeof t != "object"))
		throw new Error(
			"createStructuredSelector expects first argument to be an object " +
				("where each property is a selector, instead received a " + typeof t),
		);
	var r = Object.keys(t),
		c = e(
			r.map(function (o) {
				return t[o];
			}),
			function () {
				for (var o = arguments.length, l = new Array(o), u = 0; u < o; u++) l[u] = arguments[u];
				return l.reduce(function (a, i, f) {
					return ((a[r[f]] = i), a);
				}, {});
			},
		);
	return c;
});
/** @line 106 */
(function (e, t) {
	if ((void 0 === t && (t = a), "object" != typeof e))
		throw Error(
			"createStructuredSelector expects first argument to be an object where each property is a selector, instead received a " +
				typeof e,
		);
	var r = Object.keys(e);
	return t(
		r.map(function (t) {
			return e[t];
		}),
		function () {
			for (var e = arguments.length, t = Array(e), n = 0; n < e; n++) t[n] = arguments[n];
			return t.reduce(function (e, t, n) {
				return ((e[r[n]] = t), e);
			}, {});
		},
	);
});
/** @line 119 */
(function () {
	for (var _len3 = arguments.length, values = new Array(_len3), _key3 = 0; _key3 < _len3; _key3++) {
		values[_key3] = arguments[_key3];
	}
	return values.reduce(function (composition, value, index) {
		composition[objectKeys[index]] = value;
		return composition;
	}, {});
});
/** @line 119 */
(function () {
	for (var o = arguments.length, l = new Array(o), u = 0; u < o; u++) l[u] = arguments[u];
	return l.reduce(function (a, i, f) {
		return ((a[r[f]] = i), a);
	}, {});
});
/** @line 119 */
(function () {
	for (var e = arguments.length, t = Array(e), n = 0; n < e; n++) t[n] = arguments[n];
	return t.reduce(function (e, t, n) {
		return ((e[r[n]] = t), e);
	}, {});
});
/**
 * @package reselect
 * @version 5.3.0
 * @source https://unpkg.com/reselect@5.3.0/dist/reselect.mjs
 * @license MIT
 */
/** @line 57 */
(function weakMapMemoize(func, options = {}) {
	let fnNode = createCacheNode();
	const { resultEqualityCheck, maxSize } = options;
	const useGenerations = maxSize !== void 0;
	if (useGenerations && (!Number.isInteger(maxSize) || maxSize < 1)) {
		throw new TypeError(`maxSize must be a positive integer, received: ${maxSize}`);
	}
	let prevNode = null;
	let insertionCount = 0;
	let lastResult;
	let resultsCount = 0;
	let hasWarnedAboutCacheSize = false;
	function maybeFlipGenerations() {
		if (insertionCount >= maxSize) {
			prevNode = fnNode;
			fnNode = createCacheNode();
			insertionCount = 0;
		}
	}
	function memoized() {
		let cacheNode = fnNode;
		const { length } = arguments;
		for (let i = 0, l = length; i < l; i++) {
			const arg = arguments[i];
			if (typeof arg === "function" || (typeof arg === "object" && arg !== null)) {
				let objectCache = cacheNode.o;
				if (objectCache === null) {
					cacheNode.o = objectCache = /* @__PURE__ */ new WeakMap();
				}
				const objectNode = objectCache.get(arg);
				if (objectNode === void 0) {
					cacheNode = createCacheNode();
					objectCache.set(arg, cacheNode);
				} else {
					cacheNode = objectNode;
				}
			} else {
				let primitiveCache = cacheNode.p;
				if (primitiveCache === null) {
					cacheNode.p = primitiveCache = /* @__PURE__ */ new Map();
				}
				const primitiveNode = primitiveCache.get(arg);
				if (primitiveNode === void 0) {
					cacheNode = createCacheNode();
					primitiveCache.set(arg, cacheNode);
					insertionCount++;
					if (false) {
						if (primitiveCache.size > CACHE_SIZE_CHECK_THRESHOLD) {
							const { cacheSizeCheck } = globalDevModeChecks;
							if (
								cacheSizeCheck === "always" ||
								(cacheSizeCheck === "once" && !hasWarnedAboutCacheSize)
							) {
								hasWarnedAboutCacheSize = true;
								runCacheSizeCheck(primitiveCache.size, func.name);
							}
						}
					}
				} else {
					cacheNode = primitiveNode;
				}
			}
		}
		if (cacheNode.s === TERMINATED) {
			return cacheNode.v;
		}
		if (prevNode !== null) {
			let prevCacheNode = prevNode;
			for (let i = 0, l = length; i < l; i++) {
				const arg = arguments[i];
				let next;
				if (typeof arg === "function" || (typeof arg === "object" && arg !== null)) {
					const prevObjectCache = prevCacheNode.o;
					next = prevObjectCache !== null ? prevObjectCache.get(arg) : void 0;
				} else {
					const prevPrimitiveCache = prevCacheNode.p;
					next = prevPrimitiveCache !== null ? prevPrimitiveCache.get(arg) : void 0;
				}
				if (next === void 0) {
					prevCacheNode = null;
					break;
				}
				prevCacheNode = next;
			}
			if (prevCacheNode !== null && prevCacheNode.s === TERMINATED) {
				const promotedNode = cacheNode;
				promotedNode.s = TERMINATED;
				promotedNode.v = prevCacheNode.v;
				maybeFlipGenerations();
				return prevCacheNode.v;
			}
		}
		const terminatedNode = cacheNode;
		let result = func.apply(null, arguments);
		resultsCount++;
		if (resultEqualityCheck) {
			const lastResultValue = maybeDeref(lastResult);
			if (lastResultValue != null && resultEqualityCheck(lastResultValue, result)) {
				result = lastResultValue;
				resultsCount !== 0 && resultsCount--;
			}
			const needsWeakRef =
				(typeof result === "object" && result !== null) || typeof result === "function";
			lastResult = needsWeakRef ? /* @__PURE__ */ new Ref(result) : result;
		}
		terminatedNode.s = TERMINATED;
		terminatedNode.v = result;
		if (useGenerations) {
			maybeFlipGenerations();
		}
		return result;
	}
	memoized.clearCache = () => {
		fnNode = createCacheNode();
		prevNode = null;
		insertionCount = 0;
		memoized.resetResultsCount();
		if (false) {
			hasWarnedAboutCacheSize = false;
		}
	};
	memoized.resultsCount = () => resultsCount;
	memoized.resetResultsCount = () => {
		resultsCount = 0;
	};
	return memoized;
});
/** @line 57 */
(function z(e, n = {}) {
	let t = S(),
		{ resultEqualityCheck: i, maxSize: s } = n,
		u = s !== void 0;
	if (u && (!Number.isInteger(s) || s < 1))
		throw new TypeError(`maxSize must be a positive integer, received: ${s}`);
	let f = null,
		r = 0,
		c,
		o = 0,
		m = !1;
	function d() {
		r >= s && ((f = t), (t = S()), (r = 0));
	}
	function v() {
		let a = t,
			{ length: w } = arguments;
		for (let l = 0, h = w; l < h; l++) {
			let g = arguments[l];
			if (typeof g == "function" || (typeof g == "object" && g !== null)) {
				let p = a.o;
				p === null && (a.o = p = new WeakMap());
				let y = p.get(g);
				y === void 0 ? ((a = S()), p.set(g, a)) : (a = y);
			} else {
				let p = a.p;
				p === null && (a.p = p = new Map());
				let y = p.get(g);
				y === void 0 ? ((a = S()), p.set(g, a), r++) : (a = y);
			}
		}
		if (a.s === E) return a.v;
		if (f !== null) {
			let l = f;
			for (let h = 0, g = w; h < g; h++) {
				let p = arguments[h],
					y;
				if (typeof p == "function" || (typeof p == "object" && p !== null)) {
					let k = l.o;
					y = k !== null ? k.get(p) : void 0;
				} else {
					let k = l.p;
					y = k !== null ? k.get(p) : void 0;
				}
				if (y === void 0) {
					l = null;
					break;
				}
				l = y;
			}
			if (l !== null && l.s === E) {
				let h = a;
				return ((h.s = E), (h.v = l.v), d(), l.v);
			}
		}
		let R = a,
			C = e.apply(null, arguments);
		if ((o++, i)) {
			let l = P(c);
			(l != null && i(l, C) && ((C = l), o !== 0 && o--),
				(c = (typeof C == "object" && C !== null) || typeof C == "function" ? new j(C) : C));
		}
		return ((R.s = E), (R.v = C), u && d(), C);
	}
	return (
		(v.clearCache = () => {
			((t = S()), (f = null), (r = 0), v.resetResultsCount());
		}),
		(v.resultsCount = () => o),
		(v.resetResultsCount = () => {
			o = 0;
		}),
		v
	);
});
/** @line 57 */
(function c(e, t = {}) {
	let n,
		r = i(),
		{ resultEqualityCheck: o, maxSize: l } = t,
		f = void 0 !== l;
	if (f && (!Number.isInteger(l) || l < 1))
		throw TypeError(`maxSize must be a positive integer, received: ${l}`);
	let a = null,
		s = 0,
		p = 0;
	function y() {
		s >= l && ((a = r), (r = i()), (s = 0));
	}
	function d() {
		let t = r,
			{ length: l } = arguments;
		for (let e = 0; e < l; e++) {
			let n = arguments[e];
			if ("function" == typeof n || ("object" == typeof n && null !== n)) {
				let e = t.o;
				null === e && (t.o = e = new WeakMap());
				let r = e.get(n);
				void 0 === r ? ((t = i()), e.set(n, t)) : (t = r);
			} else {
				let e = t.p;
				null === e && (t.p = e = new Map());
				let r = e.get(n);
				void 0 === r ? ((t = i()), e.set(n, t), s++) : (t = r);
			}
		}
		if (1 === t.s) return t.v;
		if (null !== a) {
			let e = a;
			for (let t = 0; t < l; t++) {
				let n,
					r = arguments[t];
				if ("function" == typeof r || ("object" == typeof r && null !== r)) {
					let t = e.o;
					n = null !== t ? t.get(r) : void 0;
				} else {
					let t = e.p;
					n = null !== t ? t.get(r) : void 0;
				}
				if (void 0 === n) {
					e = null;
					break;
				}
				e = n;
			}
			if (null !== e && 1 === e.s) {
				let n = t;
				return ((n.s = 1), (n.v = e.v), y(), e.v);
			}
		}
		let c = t,
			d = e.apply(null, arguments);
		if ((p++, o)) {
			var v;
			let e = (v = n) instanceof u ? v.deref() : v;
			(null != e && o(e, d) && ((d = e), 0 !== p && p--),
				(n = ("object" == typeof d && null !== d) || "function" == typeof d ? new u(d) : d));
		}
		return ((c.s = 1), (c.v = d), f && y(), d);
	}
	return (
		(d.clearCache = () => {
			((r = i()), (a = null), (s = 0), d.resetResultsCount());
		}),
		(d.resultsCount = () => p),
		(d.resetResultsCount = () => {
			p = 0;
		}),
		d
	);
});
/** @line 78 */
(function memoized() {
	let cacheNode = fnNode;
	const { length } = arguments;
	for (let i = 0, l = length; i < l; i++) {
		const arg = arguments[i];
		if (typeof arg === "function" || (typeof arg === "object" && arg !== null)) {
			let objectCache = cacheNode.o;
			if (objectCache === null) {
				cacheNode.o = objectCache = /* @__PURE__ */ new WeakMap();
			}
			const objectNode = objectCache.get(arg);
			if (objectNode === void 0) {
				cacheNode = createCacheNode();
				objectCache.set(arg, cacheNode);
			} else {
				cacheNode = objectNode;
			}
		} else {
			let primitiveCache = cacheNode.p;
			if (primitiveCache === null) {
				cacheNode.p = primitiveCache = /* @__PURE__ */ new Map();
			}
			const primitiveNode = primitiveCache.get(arg);
			if (primitiveNode === void 0) {
				cacheNode = createCacheNode();
				primitiveCache.set(arg, cacheNode);
				insertionCount++;
				if (false) {
					if (primitiveCache.size > CACHE_SIZE_CHECK_THRESHOLD) {
						const { cacheSizeCheck } = globalDevModeChecks;
						if (
							cacheSizeCheck === "always" ||
							(cacheSizeCheck === "once" && !hasWarnedAboutCacheSize)
						) {
							hasWarnedAboutCacheSize = true;
							runCacheSizeCheck(primitiveCache.size, func.name);
						}
					}
				}
			} else {
				cacheNode = primitiveNode;
			}
		}
	}
	if (cacheNode.s === TERMINATED) {
		return cacheNode.v;
	}
	if (prevNode !== null) {
		let prevCacheNode = prevNode;
		for (let i = 0, l = length; i < l; i++) {
			const arg = arguments[i];
			let next;
			if (typeof arg === "function" || (typeof arg === "object" && arg !== null)) {
				const prevObjectCache = prevCacheNode.o;
				next = prevObjectCache !== null ? prevObjectCache.get(arg) : void 0;
			} else {
				const prevPrimitiveCache = prevCacheNode.p;
				next = prevPrimitiveCache !== null ? prevPrimitiveCache.get(arg) : void 0;
			}
			if (next === void 0) {
				prevCacheNode = null;
				break;
			}
			prevCacheNode = next;
		}
		if (prevCacheNode !== null && prevCacheNode.s === TERMINATED) {
			const promotedNode = cacheNode;
			promotedNode.s = TERMINATED;
			promotedNode.v = prevCacheNode.v;
			maybeFlipGenerations();
			return prevCacheNode.v;
		}
	}
	const terminatedNode = cacheNode;
	let result = func.apply(null, arguments);
	resultsCount++;
	if (resultEqualityCheck) {
		const lastResultValue = maybeDeref(lastResult);
		if (lastResultValue != null && resultEqualityCheck(lastResultValue, result)) {
			result = lastResultValue;
			resultsCount !== 0 && resultsCount--;
		}
		const needsWeakRef =
			(typeof result === "object" && result !== null) || typeof result === "function";
		lastResult = needsWeakRef ? /* @__PURE__ */ new Ref(result) : result;
	}
	terminatedNode.s = TERMINATED;
	terminatedNode.v = result;
	if (useGenerations) {
		maybeFlipGenerations();
	}
	return result;
});
/** @line 78 */
(function v() {
	let a = t,
		{ length: w } = arguments;
	for (let l = 0, h = w; l < h; l++) {
		let g = arguments[l];
		if (typeof g == "function" || (typeof g == "object" && g !== null)) {
			let p = a.o;
			p === null && (a.o = p = new WeakMap());
			let y = p.get(g);
			y === void 0 ? ((a = S()), p.set(g, a)) : (a = y);
		} else {
			let p = a.p;
			p === null && (a.p = p = new Map());
			let y = p.get(g);
			y === void 0 ? ((a = S()), p.set(g, a), r++) : (a = y);
		}
	}
	if (a.s === E) return a.v;
	if (f !== null) {
		let l = f;
		for (let h = 0, g = w; h < g; h++) {
			let p = arguments[h],
				y;
			if (typeof p == "function" || (typeof p == "object" && p !== null)) {
				let k = l.o;
				y = k !== null ? k.get(p) : void 0;
			} else {
				let k = l.p;
				y = k !== null ? k.get(p) : void 0;
			}
			if (y === void 0) {
				l = null;
				break;
			}
			l = y;
		}
		if (l !== null && l.s === E) {
			let h = a;
			return ((h.s = E), (h.v = l.v), d(), l.v);
		}
	}
	let R = a,
		C = e.apply(null, arguments);
	if ((o++, i)) {
		let l = P(c);
		(l != null && i(l, C) && ((C = l), o !== 0 && o--),
			(c = (typeof C == "object" && C !== null) || typeof C == "function" ? new j(C) : C));
	}
	return ((R.s = E), (R.v = C), u && d(), C);
});
/** @line 78 */
(function d() {
	let t = r,
		{ length: l } = arguments;
	for (let e = 0; e < l; e++) {
		let n = arguments[e];
		if ("function" == typeof n || ("object" == typeof n && null !== n)) {
			let e = t.o;
			null === e && (t.o = e = new WeakMap());
			let r = e.get(n);
			void 0 === r ? ((t = i()), e.set(n, t)) : (t = r);
		} else {
			let e = t.p;
			null === e && (t.p = e = new Map());
			let r = e.get(n);
			void 0 === r ? ((t = i()), e.set(n, t), s++) : (t = r);
		}
	}
	if (1 === t.s) return t.v;
	if (null !== a) {
		let e = a;
		for (let t = 0; t < l; t++) {
			let n,
				r = arguments[t];
			if ("function" == typeof r || ("object" == typeof r && null !== r)) {
				let t = e.o;
				n = null !== t ? t.get(r) : void 0;
			} else {
				let t = e.p;
				n = null !== t ? t.get(r) : void 0;
			}
			if (void 0 === n) {
				e = null;
				break;
			}
			e = n;
		}
		if (null !== e && 1 === e.s) {
			let n = t;
			return ((n.s = 1), (n.v = e.v), y(), e.v);
		}
	}
	let c = t,
		d = e.apply(null, arguments);
	if ((p++, o)) {
		var v;
		let e = (v = n) instanceof u ? v.deref() : v;
		(null != e && o(e, d) && ((d = e), 0 !== p && p--),
			(n = ("object" == typeof d && null !== d) || "function" == typeof d ? new u(d) : d));
	}
	return ((c.s = 1), (c.v = d), f && y(), d);
});
/** @line 167 */
() => {
	fnNode = createCacheNode();
	prevNode = null;
	insertionCount = 0;
	memoized.resetResultsCount();
	if (false) {
		hasWarnedAboutCacheSize = false;
	}
};
/** @line 259 */
(function assertIsArrayOfFunctions(
	array,
	errorMessage = `expected all items to be functions, instead received the following types: `,
) {
	if (!array.every((item) => typeof item === "function")) {
		const itemTypes = array
			.map((item) =>
				typeof item === "function" ? `function ${item.name || "unnamed"}()` : typeof item,
			)
			.join(", ");
		throw new TypeError(`${errorMessage}[${itemTypes}]`);
	}
});
/** @line 259 */
(function L(e, n = "expected all items to be functions, instead received the following types: ") {
	if (!e.every((t) => typeof t == "function")) {
		let t = e
			.map((i) => (typeof i == "function" ? `function ${i.name || "unnamed"}()` : typeof i))
			.join(", ");
		throw new TypeError(`${n}[${t}]`);
	}
});
/** @line 288 */
(function createSelectorCreator(memoizeOrOptions, ...memoizeOptionsFromArgs) {
	const createSelectorCreatorOptions =
		typeof memoizeOrOptions === "function"
			? {
					memoize: memoizeOrOptions,
					memoizeOptions: memoizeOptionsFromArgs,
				}
			: memoizeOrOptions;
	const createSelector2 = (...createSelectorArgs) => {
		let recomputations = 0;
		let dependencyRecomputations = 0;
		let lastResult;
		let directlyPassedOptions = {};
		let resultFunc = createSelectorArgs.pop();
		if (typeof resultFunc === "object") {
			directlyPassedOptions = resultFunc;
			resultFunc = createSelectorArgs.pop();
		}
		assertIsFunction(
			resultFunc,
			`createSelector expects an output function after the inputs, but received: [${typeof resultFunc}]`,
		);
		const combinedOptions = {
			...createSelectorCreatorOptions,
			...directlyPassedOptions,
		};
		const {
			memoize,
			memoizeOptions = [],
			argsMemoize = weakMapMemoize,
			argsMemoizeOptions = [],
		} = combinedOptions;
		const finalMemoizeOptions = ensureIsArray(memoizeOptions);
		const finalArgsMemoizeOptions = ensureIsArray(argsMemoizeOptions);
		const dependencies = getDependencies(createSelectorArgs);
		const memoizedResultFunc = memoize(
			function recomputationWrapper() {
				recomputations++;
				return resultFunc.apply(null, arguments);
			},
			...finalMemoizeOptions,
		);
		let firstRun = true;
		const selector = argsMemoize(
			function dependenciesChecker() {
				dependencyRecomputations++;
				const { length } = dependencies;
				const inputSelectorResults = new Array(length);
				for (let i = 0; i < length; i++) {
					inputSelectorResults[i] = dependencies[i].apply(null, arguments);
				}
				lastResult = memoizedResultFunc.apply(null, inputSelectorResults);
				if (false) {
					const { devModeChecks } = combinedOptions;
					const identityFunctionCheck =
						devModeChecks !== void 0 &&
						Object.prototype.hasOwnProperty.call(devModeChecks, "identityFunctionCheck")
							? devModeChecks.identityFunctionCheck
							: globalDevModeChecks.identityFunctionCheck;
					const inputStabilityCheck =
						devModeChecks !== void 0 &&
						Object.prototype.hasOwnProperty.call(devModeChecks, "inputStabilityCheck")
							? devModeChecks.inputStabilityCheck
							: globalDevModeChecks.inputStabilityCheck;
					if (
						identityFunctionCheck === "always" ||
						(identityFunctionCheck === "once" && firstRun)
					) {
						runIdentityFunctionCheck(resultFunc, inputSelectorResults, lastResult);
					}
					if (inputStabilityCheck === "always" || (inputStabilityCheck === "once" && firstRun)) {
						const inputSelectorResultsCopy = collectInputSelectorResults(dependencies, arguments);
						runInputStabilityCheck(
							{ inputSelectorResults, inputSelectorResultsCopy },
							{ memoize, memoizeOptions: finalMemoizeOptions },
							arguments,
						);
					}
					if (firstRun) firstRun = false;
				}
				return lastResult;
			},
			...finalArgsMemoizeOptions,
		);
		return Object.assign(selector, {
			resultFunc,
			memoizedResultFunc,
			dependencies,
			dependencyRecomputations: () => dependencyRecomputations,
			resetDependencyRecomputations: () => {
				dependencyRecomputations = 0;
			},
			lastResult: () => lastResult,
			recomputations: () => recomputations,
			resetRecomputations: () => {
				recomputations = 0;
			},
			memoize,
			argsMemoize,
		});
	};
	Object.assign(createSelector2, {
		withTypes: () => createSelector2,
	});
	return createSelector2;
});
/** @line 288 */
(function T(e, ...n) {
	let t = typeof e == "function" ? { memoize: e, memoizeOptions: n } : e,
		i = (...s) => {
			let u = 0,
				f = 0,
				r,
				c = {},
				o = s.pop();
			(typeof o == "object" && ((c = o), (o = s.pop())),
				V(
					o,
					`createSelector expects an output function after the inputs, but received: [${typeof o}]`,
				));
			let m = { ...t, ...c },
				{ memoize: d, memoizeOptions: v = [], argsMemoize: a = z, argsMemoizeOptions: w = [] } = m,
				R = N(v),
				C = N(w),
				l = U(s),
				h = d(
					function () {
						return (u++, o.apply(null, arguments));
					},
					...R,
				),
				g = !0,
				p = a(
					function () {
						f++;
						let { length: k } = l,
							I = new Array(k);
						for (let b = 0; b < k; b++) I[b] = l[b].apply(null, arguments);
						return ((r = h.apply(null, I)), r);
					},
					...C,
				);
			return Object.assign(p, {
				resultFunc: o,
				memoizedResultFunc: h,
				dependencies: l,
				dependencyRecomputations: () => f,
				resetDependencyRecomputations: () => {
					f = 0;
				},
				lastResult: () => r,
				recomputations: () => u,
				resetRecomputations: () => {
					u = 0;
				},
				memoize: d,
				argsMemoize: a,
			});
		};
	return (Object.assign(i, { withTypes: () => i }), i);
});
/** @line 288 */
(function s(e, ...t) {
	let n = "function" == typeof e ? { memoize: e, memoizeOptions: t } : e,
		r = (...e) => {
			let t,
				r,
				o = 0,
				l = 0,
				u = {},
				i = e.pop();
			("object" == typeof i && ((u = i), (i = e.pop())),
				(function (e, t = `expected a function, instead received ${typeof e}`) {
					if ("function" != typeof e) throw TypeError(t);
				})(
					i,
					`createSelector expects an output function after the inputs, but received: [${typeof i}]`,
				));
			let {
					memoize: f,
					memoizeOptions: s = [],
					argsMemoize: p = c,
					argsMemoizeOptions: y = [],
				} = { ...n, ...u },
				d = a(s),
				v = a(y),
				h =
					(!(function (
						e,
						t = "expected all items to be functions, instead received the following types: ",
					) {
						if (!e.every((e) => "function" == typeof e)) {
							let n = e
								.map((e) =>
									"function" == typeof e ? `function ${e.name || "unnamed"}()` : typeof e,
								)
								.join(", ");
							throw TypeError(`${t}[${n}]`);
						}
					})(
						(t = Array.isArray(e[0]) ? e[0] : e),
						"createSelector expects all input-selectors to be functions, but received the following types: ",
					),
					t),
				b = f(
					function () {
						return (o++, i.apply(null, arguments));
					},
					...d,
				);
			return Object.assign(
				p(
					function () {
						l++;
						let { length: e } = h,
							t = Array(e);
						for (let n = 0; n < e; n++) t[n] = h[n].apply(null, arguments);
						return (r = b.apply(null, t));
					},
					...v,
				),
				{
					resultFunc: i,
					memoizedResultFunc: b,
					dependencies: h,
					dependencyRecomputations: () => l,
					resetDependencyRecomputations: () => {
						l = 0;
					},
					lastResult: () => r,
					recomputations: () => o,
					resetRecomputations: () => {
						o = 0;
					},
					memoize: f,
					argsMemoize: p,
				},
			);
		};
	return (Object.assign(r, { withTypes: () => r }), r);
});
/** @line 293 */
(...createSelectorArgs) => {
	let recomputations = 0;
	let dependencyRecomputations = 0;
	let lastResult;
	let directlyPassedOptions = {};
	let resultFunc = createSelectorArgs.pop();
	if (typeof resultFunc === "object") {
		directlyPassedOptions = resultFunc;
		resultFunc = createSelectorArgs.pop();
	}
	assertIsFunction(
		resultFunc,
		`createSelector expects an output function after the inputs, but received: [${typeof resultFunc}]`,
	);
	const combinedOptions = {
		...createSelectorCreatorOptions,
		...directlyPassedOptions,
	};
	const {
		memoize,
		memoizeOptions = [],
		argsMemoize = weakMapMemoize,
		argsMemoizeOptions = [],
	} = combinedOptions;
	const finalMemoizeOptions = ensureIsArray(memoizeOptions);
	const finalArgsMemoizeOptions = ensureIsArray(argsMemoizeOptions);
	const dependencies = getDependencies(createSelectorArgs);
	const memoizedResultFunc = memoize(
		function recomputationWrapper() {
			recomputations++;
			return resultFunc.apply(null, arguments);
		},
		...finalMemoizeOptions,
	);
	let firstRun = true;
	const selector = argsMemoize(
		function dependenciesChecker() {
			dependencyRecomputations++;
			const { length } = dependencies;
			const inputSelectorResults = new Array(length);
			for (let i = 0; i < length; i++) {
				inputSelectorResults[i] = dependencies[i].apply(null, arguments);
			}
			lastResult = memoizedResultFunc.apply(null, inputSelectorResults);
			if (false) {
				const { devModeChecks } = combinedOptions;
				const identityFunctionCheck =
					devModeChecks !== void 0 &&
					Object.prototype.hasOwnProperty.call(devModeChecks, "identityFunctionCheck")
						? devModeChecks.identityFunctionCheck
						: globalDevModeChecks.identityFunctionCheck;
				const inputStabilityCheck =
					devModeChecks !== void 0 &&
					Object.prototype.hasOwnProperty.call(devModeChecks, "inputStabilityCheck")
						? devModeChecks.inputStabilityCheck
						: globalDevModeChecks.inputStabilityCheck;
				if (identityFunctionCheck === "always" || (identityFunctionCheck === "once" && firstRun)) {
					runIdentityFunctionCheck(resultFunc, inputSelectorResults, lastResult);
				}
				if (inputStabilityCheck === "always" || (inputStabilityCheck === "once" && firstRun)) {
					const inputSelectorResultsCopy = collectInputSelectorResults(dependencies, arguments);
					runInputStabilityCheck(
						{ inputSelectorResults, inputSelectorResultsCopy },
						{ memoize, memoizeOptions: finalMemoizeOptions },
						arguments,
					);
				}
				if (firstRun) firstRun = false;
			}
			return lastResult;
		},
		...finalArgsMemoizeOptions,
	);
	return Object.assign(selector, {
		resultFunc,
		memoizedResultFunc,
		dependencies,
		dependencyRecomputations: () => dependencyRecomputations,
		resetDependencyRecomputations: () => {
			dependencyRecomputations = 0;
		},
		lastResult: () => lastResult,
		recomputations: () => recomputations,
		resetRecomputations: () => {
			recomputations = 0;
		},
		memoize,
		argsMemoize,
	});
};
/** @line 293 */
(...s) => {
	let u = 0,
		f = 0,
		r,
		c = {},
		o = s.pop();
	(typeof o == "object" && ((c = o), (o = s.pop())),
		V(
			o,
			`createSelector expects an output function after the inputs, but received: [${typeof o}]`,
		));
	let m = { ...t, ...c },
		{ memoize: d, memoizeOptions: v = [], argsMemoize: a = z, argsMemoizeOptions: w = [] } = m,
		R = N(v),
		C = N(w),
		l = U(s),
		h = d(
			function () {
				return (u++, o.apply(null, arguments));
			},
			...R,
		),
		g = !0,
		p = a(
			function () {
				f++;
				let { length: k } = l,
					I = new Array(k);
				for (let b = 0; b < k; b++) I[b] = l[b].apply(null, arguments);
				return ((r = h.apply(null, I)), r);
			},
			...C,
		);
	return Object.assign(p, {
		resultFunc: o,
		memoizedResultFunc: h,
		dependencies: l,
		dependencyRecomputations: () => f,
		resetDependencyRecomputations: () => {
			f = 0;
		},
		lastResult: () => r,
		recomputations: () => u,
		resetRecomputations: () => {
			u = 0;
		},
		memoize: d,
		argsMemoize: a,
	});
};
/** @line 293 */
(...e) => {
	let t,
		r,
		o = 0,
		l = 0,
		u = {},
		i = e.pop();
	("object" == typeof i && ((u = i), (i = e.pop())),
		(function (e, t = `expected a function, instead received ${typeof e}`) {
			if ("function" != typeof e) throw TypeError(t);
		})(
			i,
			`createSelector expects an output function after the inputs, but received: [${typeof i}]`,
		));
	let {
			memoize: f,
			memoizeOptions: s = [],
			argsMemoize: p = c,
			argsMemoizeOptions: y = [],
		} = { ...n, ...u },
		d = a(s),
		v = a(y),
		h =
			(!(function (
				e,
				t = "expected all items to be functions, instead received the following types: ",
			) {
				if (!e.every((e) => "function" == typeof e)) {
					let n = e
						.map((e) => ("function" == typeof e ? `function ${e.name || "unnamed"}()` : typeof e))
						.join(", ");
					throw TypeError(`${t}[${n}]`);
				}
			})(
				(t = Array.isArray(e[0]) ? e[0] : e),
				"createSelector expects all input-selectors to be functions, but received the following types: ",
			),
			t),
		b = f(
			function () {
				return (o++, i.apply(null, arguments));
			},
			...d,
		);
	return Object.assign(
		p(
			function () {
				l++;
				let { length: e } = h,
					t = Array(e);
				for (let n = 0; n < e; n++) t[n] = h[n].apply(null, arguments);
				return (r = b.apply(null, t));
			},
			...v,
		),
		{
			resultFunc: i,
			memoizedResultFunc: b,
			dependencies: h,
			dependencyRecomputations: () => l,
			resetDependencyRecomputations: () => {
				l = 0;
			},
			lastResult: () => r,
			recomputations: () => o,
			resetRecomputations: () => {
				o = 0;
			},
			memoize: f,
			argsMemoize: p,
		},
	);
};
/** @line 328 */
(function dependenciesChecker() {
	dependencyRecomputations++;
	const { length } = dependencies;
	const inputSelectorResults = new Array(length);
	for (let i = 0; i < length; i++) {
		inputSelectorResults[i] = dependencies[i].apply(null, arguments);
	}
	lastResult = memoizedResultFunc.apply(null, inputSelectorResults);
	if (false) {
		const { devModeChecks } = combinedOptions;
		const identityFunctionCheck =
			devModeChecks !== void 0 &&
			Object.prototype.hasOwnProperty.call(devModeChecks, "identityFunctionCheck")
				? devModeChecks.identityFunctionCheck
				: globalDevModeChecks.identityFunctionCheck;
		const inputStabilityCheck =
			devModeChecks !== void 0 &&
			Object.prototype.hasOwnProperty.call(devModeChecks, "inputStabilityCheck")
				? devModeChecks.inputStabilityCheck
				: globalDevModeChecks.inputStabilityCheck;
		if (identityFunctionCheck === "always" || (identityFunctionCheck === "once" && firstRun)) {
			runIdentityFunctionCheck(resultFunc, inputSelectorResults, lastResult);
		}
		if (inputStabilityCheck === "always" || (inputStabilityCheck === "once" && firstRun)) {
			const inputSelectorResultsCopy = collectInputSelectorResults(dependencies, arguments);
			runInputStabilityCheck(
				{ inputSelectorResults, inputSelectorResultsCopy },
				{ memoize, memoizeOptions: finalMemoizeOptions },
				arguments,
			);
		}
		if (firstRun) firstRun = false;
	}
	return lastResult;
});
/** @line 328 */
(function () {
	f++;
	let { length: k } = l,
		I = new Array(k);
	for (let b = 0; b < k; b++) I[b] = l[b].apply(null, arguments);
	return ((r = h.apply(null, I)), r);
});
/** @line 328 */
(function () {
	l++;
	let { length: e } = h,
		t = Array(e);
	for (let n = 0; n < e; n++) t[n] = h[n].apply(null, arguments);
	return (r = b.apply(null, t));
});
/** @line 394 */
(inputSelectorsObject, selectorCreator = createSelector) => {
	assertIsObject(
		inputSelectorsObject,
		`createStructuredSelector expects first argument to be an object where each property is a selector, instead received a ${typeof inputSelectorsObject}`,
	);
	const inputSelectorKeys = Object.keys(inputSelectorsObject);
	const dependencies = inputSelectorKeys.map((key) => inputSelectorsObject[key]);
	const structuredSelector = selectorCreator(dependencies, (...inputSelectorResults) => {
		return inputSelectorResults.reduce((composition, value, index) => {
			composition[inputSelectorKeys[index]] = value;
			return composition;
		}, {});
	});
	return structuredSelector;
};
/** @line 394 */
(e, n = A) => {
	G(
		e,
		`createStructuredSelector expects first argument to be an object where each property is a selector, instead received a ${typeof e}`,
	);
	let t = Object.keys(e),
		i = t.map((u) => e[u]);
	return n(i, (...u) => u.reduce((f, r, c) => ((f[t[c]] = r), f), {}));
};
/** @line 394 */
(e, t = p) => {
	!(function (e, t = `expected an object, instead received ${typeof e}`) {
		if ("object" != typeof e) throw TypeError(t);
	})(
		e,
		`createStructuredSelector expects first argument to be an object where each property is a selector, instead received a ${typeof e}`,
	);
	let n = Object.keys(e);
	return t(
		n.map((t) => e[t]),
		(...e) => e.reduce((e, t, r) => ((e[n[r]] = t), e), {}),
	);
};
/** @line 418 */
(function createSingletonCache(equals) {
	let entry;
	return {
		get(key) {
			if (entry && equals(entry.key, key)) {
				return entry.value;
			}
			return NOT_FOUND;
		},
		put(key, value) {
			entry = { key, value };
		},
		findMatchingEntry(value, resultEqualityCheck) {
			const current = entry;
			return current !== void 0 && resultEqualityCheck(current.value, value) ? current : void 0;
		},
		clear() {
			entry = void 0;
		},
	};
});
/** @line 418 */
(function Z(e) {
	let n;
	return {
		get(t) {
			return n && e(n.key, t) ? n.value : M;
		},
		put(t, i) {
			n = { key: t, value: i };
		},
		findMatchingEntry(t, i) {
			let s = n;
			return s !== void 0 && i(s.value, t) ? s : void 0;
		},
		clear() {
			n = void 0;
		},
	};
});
/** @line 439 */
(function createLruCache(maxSize, equals) {
	let entries = [];
	function get(key) {
		const cacheIndex = entries.findIndex((entry) => equals(entry.key, key));
		if (cacheIndex > -1) {
			const entry = entries[cacheIndex];
			if (cacheIndex > 0) {
				entries.splice(cacheIndex, 1);
				entries.unshift(entry);
			}
			return entry.value;
		}
		return NOT_FOUND;
	}
	function put(key, value) {
		entries.unshift({ key, value });
		if (entries.length > maxSize) {
			entries.pop();
		}
	}
	function findMatchingEntry(value, resultEqualityCheck) {
		const currentEntries = entries;
		const { length } = currentEntries;
		for (let i = 0; i < length; i++) {
			const entry = currentEntries[i];
			if (resultEqualityCheck(entry.value, value)) {
				return entry;
			}
		}
		return void 0;
	}
	function clear() {
		entries = [];
	}
	return { get, put, findMatchingEntry, clear };
});
/** @line 439 */
(function B(e, n) {
	let t = [];
	function i(r) {
		let c = t.findIndex((o) => n(o.key, r));
		if (c > -1) {
			let o = t[c];
			return (c > 0 && (t.splice(c, 1), t.unshift(o)), o.value);
		}
		return M;
	}
	function s(r, c) {
		(t.unshift({ key: r, value: c }), t.length > e && t.pop());
	}
	function u(r, c) {
		let o = t,
			{ length: m } = o;
		for (let d = 0; d < m; d++) {
			let v = o[d];
			if (c(v.value, r)) return v;
		}
	}
	function f() {
		t = [];
	}
	return { get: i, put: s, findMatchingEntry: u, clear: f };
});
/** @line 441 */
(function get(key) {
	const cacheIndex = entries.findIndex((entry) => equals(entry.key, key));
	if (cacheIndex > -1) {
		const entry = entries[cacheIndex];
		if (cacheIndex > 0) {
			entries.splice(cacheIndex, 1);
			entries.unshift(entry);
		}
		return entry.value;
	}
	return NOT_FOUND;
});
/** @line 441 */
(function i(r) {
	let c = t.findIndex((o) => n(o.key, r));
	if (c > -1) {
		let o = t[c];
		return (c > 0 && (t.splice(c, 1), t.unshift(o)), o.value);
	}
	return M;
});
/** @line 459 */
(function findMatchingEntry(value, resultEqualityCheck) {
	const currentEntries = entries;
	const { length } = currentEntries;
	for (let i = 0; i < length; i++) {
		const entry = currentEntries[i];
		if (resultEqualityCheck(entry.value, value)) {
			return entry;
		}
	}
	return void 0;
});
/** @line 459 */
(function u(r, c) {
	let o = t,
		{ length: m } = o;
	for (let d = 0; d < m; d++) {
		let v = o[d];
		if (c(v.value, r)) return v;
	}
});
/** @line 476 */
(function createCacheKeyComparator(equalityCheck) {
	return function areArgumentsShallowlyEqual(prev, next) {
		if (prev === null || next === null || prev.length !== next.length) {
			return false;
		}
		const { length } = prev;
		for (let i = 0; i < length; i++) {
			if (!equalityCheck(prev[i], next[i])) {
				return false;
			}
		}
		return true;
	};
});
/** @line 476 */
(function J(e) {
	return function (t, i) {
		if (t === null || i === null || t.length !== i.length) return !1;
		let { length: s } = t;
		for (let u = 0; u < s; u++) if (!e(t[u], i[u])) return !1;
		return !0;
	};
});
/** @line 477 */
(function areArgumentsShallowlyEqual(prev, next) {
	if (prev === null || next === null || prev.length !== next.length) {
		return false;
	}
	const { length } = prev;
	for (let i = 0; i < length; i++) {
		if (!equalityCheck(prev[i], next[i])) {
			return false;
		}
	}
	return true;
});
/** @line 477 */
(function (t, i) {
	if (t === null || i === null || t.length !== i.length) return !1;
	let { length: s } = t;
	for (let u = 0; u < s; u++) if (!e(t[u], i[u])) return !1;
	return !0;
});
/** @line 477 */
(function (e, t) {
	if (null === e || null === t || e.length !== t.length) return !1;
	let { length: n } = e;
	for (let r = 0; r < n; r++) if (!o(e[r], t[r])) return !1;
	return !0;
});
/** @line 490 */
(function lruMemoize(func, equalityCheckOrOptions) {
	const providedOptions =
		typeof equalityCheckOrOptions === "object"
			? equalityCheckOrOptions
			: { equalityCheck: equalityCheckOrOptions };
	const {
		equalityCheck = referenceEqualityCheck,
		maxSize = 1,
		resultEqualityCheck,
	} = providedOptions;
	const comparator = createCacheKeyComparator(equalityCheck);
	let resultsCount = 0;
	const cache =
		maxSize <= 1 ? createSingletonCache(comparator) : createLruCache(maxSize, comparator);
	function memoized() {
		let value = cache.get(arguments);
		if (value === NOT_FOUND) {
			value = func.apply(null, arguments);
			resultsCount++;
			if (resultEqualityCheck) {
				const matchingEntry = cache.findMatchingEntry(value, resultEqualityCheck);
				if (matchingEntry) {
					value = matchingEntry.value;
					resultsCount !== 0 && resultsCount--;
				}
			}
			cache.put(arguments, value);
		}
		return value;
	}
	memoized.clearCache = () => {
		cache.clear();
		memoized.resetResultsCount();
	};
	memoized.resultsCount = () => resultsCount;
	memoized.resetResultsCount = () => {
		resultsCount = 0;
	};
	return memoized;
});
/** @line 490 */
(function Q(e, n) {
	let t = typeof n == "object" ? n : { equalityCheck: n },
		{ equalityCheck: i = F, maxSize: s = 1, resultEqualityCheck: u } = t,
		f = J(i),
		r = 0,
		c = s <= 1 ? Z(f) : B(s, f);
	function o() {
		let m = c.get(arguments);
		if (m === M) {
			if (((m = e.apply(null, arguments)), r++, u)) {
				let d = c.findMatchingEntry(m, u);
				d && ((m = d.value), r !== 0 && r--);
			}
			c.put(arguments, m);
		}
		return m;
	}
	return (
		(o.clearCache = () => {
			(c.clear(), o.resetResultsCount());
		}),
		(o.resultsCount = () => r),
		(o.resetResultsCount = () => {
			r = 0;
		}),
		o
	);
});
/** @line 490 */
(function v(e, t) {
	let n,
		r,
		{
			equalityCheck: o = d,
			maxSize: l = 1,
			resultEqualityCheck: u,
		} = "object" == typeof t ? t : { equalityCheck: t },
		i = function (e, t) {
			if (null === e || null === t || e.length !== t.length) return !1;
			let { length: n } = e;
			for (let r = 0; r < n; r++) if (!o(e[r], t[r])) return !1;
			return !0;
		},
		c = 0,
		a =
			l <= 1
				? {
						get: (e) => (n && i(n.key, e) ? n.value : f),
						put(e, t) {
							n = { key: e, value: t };
						},
						findMatchingEntry(e, t) {
							let r = n;
							return void 0 !== r && t(r.value, e) ? r : void 0;
						},
						clear() {
							n = void 0;
						},
					}
				: ((r = []),
					{
						get: function (e) {
							let t = r.findIndex((t) => i(t.key, e));
							if (t > -1) {
								let e = r[t];
								return (t > 0 && (r.splice(t, 1), r.unshift(e)), e.value);
							}
							return f;
						},
						put: function (e, t) {
							(r.unshift({ key: e, value: t }), r.length > l && r.pop());
						},
						findMatchingEntry: function (e, t) {
							let n = r,
								{ length: o } = n;
							for (let r = 0; r < o; r++) {
								let o = n[r];
								if (t(o.value, e)) return o;
							}
						},
						clear: function () {
							r = [];
						},
					});
	function s() {
		let t = a.get(arguments);
		if (t === f) {
			if (((t = e.apply(null, arguments)), c++, u)) {
				let e = a.findMatchingEntry(t, u);
				e && ((t = e.value), 0 !== c && c--);
			}
			a.put(arguments, t);
		}
		return t;
	}
	return (
		(s.clearCache = () => {
			(a.clear(), s.resetResultsCount());
		}),
		(s.resultsCount = () => c),
		(s.resetResultsCount = () => {
			c = 0;
		}),
		s
	);
});
/** @line 500 */
(function memoized() {
	let value = cache.get(arguments);
	if (value === NOT_FOUND) {
		value = func.apply(null, arguments);
		resultsCount++;
		if (resultEqualityCheck) {
			const matchingEntry = cache.findMatchingEntry(value, resultEqualityCheck);
			if (matchingEntry) {
				value = matchingEntry.value;
				resultsCount !== 0 && resultsCount--;
			}
		}
		cache.put(arguments, value);
	}
	return value;
});
/** @line 500 */
(function o() {
	let m = c.get(arguments);
	if (m === M) {
		if (((m = e.apply(null, arguments)), r++, u)) {
			let d = c.findMatchingEntry(m, u);
			d && ((m = d.value), r !== 0 && r--);
		}
		c.put(arguments, m);
	}
	return m;
});
/** @line 500 */
(function s() {
	let t = a.get(arguments);
	if (t === f) {
		if (((t = e.apply(null, arguments)), c++, u)) {
			let e = a.findMatchingEntry(t, u);
			e && ((t = e.value), 0 !== c && c--);
		}
		a.put(arguments, t);
	}
	return t;
});
