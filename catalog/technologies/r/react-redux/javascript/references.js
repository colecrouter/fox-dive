// Reference data only. Adapted from readable and minified builds, with isolated function wrappers and formatting.
// See REFERENCES-LICENSE.txt for upstream notices.
/**
 * @package react-redux
 * @version 9.3.2
 * @source https://unpkg.com/react-redux@9.3.2/dist/react-redux.mjs
 * @license MIT
 */
/** @line 23 */
(function typeOf(object) {
	if (typeof object === "object" && object !== null) {
		const { $$typeof } = object;
		switch ($$typeof) {
			case REACT_ELEMENT_TYPE:
				switch (((object = object.type), object)) {
					case REACT_FRAGMENT_TYPE:
					case REACT_PROFILER_TYPE:
					case REACT_STRICT_MODE_TYPE:
					case REACT_SUSPENSE_TYPE:
					case REACT_SUSPENSE_LIST_TYPE:
						return object;
					default:
						switch (((object = object && object.$$typeof), object)) {
							case REACT_CONTEXT_TYPE:
							case REACT_FORWARD_REF_TYPE:
							case REACT_LAZY_TYPE:
							case REACT_MEMO_TYPE:
								return object;
							case REACT_CONSUMER_TYPE:
								return object;
							default:
								return $$typeof;
						}
				}
			case REACT_PORTAL_TYPE:
				return $$typeof;
		}
	}
});
/** @line 23 */
(function Mt(e) {
	if (typeof e == "object" && e !== null) {
		let { $$typeof: t } = e;
		switch (t) {
			case _t:
				switch (((e = e.type), e)) {
					case wt:
					case gt:
					case Pt:
					case Nt:
					case xt:
						return e;
					default:
						switch (((e = e && e.$$typeof), e)) {
							case Ot:
							case Ye:
							case At:
							case ue:
								return e;
							case bt:
								return e;
							default:
								return t;
						}
				}
			case Tt:
				return t;
		}
	}
});
/** @line 81 */
(function pureFinalPropsSelectorFactory(
	mapStateToProps,
	mapDispatchToProps,
	mergeProps,
	dispatch,
	{ areStatesEqual, areOwnPropsEqual, areStatePropsEqual },
) {
	let hasRunAtLeastOnce = false;
	let state;
	let ownProps;
	let stateProps;
	let dispatchProps;
	let mergedProps;
	function handleFirstCall(firstState, firstOwnProps) {
		state = firstState;
		ownProps = firstOwnProps;
		stateProps = mapStateToProps(state, ownProps);
		dispatchProps = mapDispatchToProps(dispatch, ownProps);
		mergedProps = mergeProps(stateProps, dispatchProps, ownProps);
		hasRunAtLeastOnce = true;
		return mergedProps;
	}
	function handleNewPropsAndNewState() {
		stateProps = mapStateToProps(state, ownProps);
		if (mapDispatchToProps.dependsOnOwnProps)
			dispatchProps = mapDispatchToProps(dispatch, ownProps);
		mergedProps = mergeProps(stateProps, dispatchProps, ownProps);
		return mergedProps;
	}
	function handleNewProps() {
		if (mapStateToProps.dependsOnOwnProps) stateProps = mapStateToProps(state, ownProps);
		if (mapDispatchToProps.dependsOnOwnProps)
			dispatchProps = mapDispatchToProps(dispatch, ownProps);
		mergedProps = mergeProps(stateProps, dispatchProps, ownProps);
		return mergedProps;
	}
	function handleNewState() {
		const nextStateProps = mapStateToProps(state, ownProps);
		const statePropsChanged = !areStatePropsEqual(nextStateProps, stateProps);
		stateProps = nextStateProps;
		if (statePropsChanged) mergedProps = mergeProps(stateProps, dispatchProps, ownProps);
		return mergedProps;
	}
	function handleSubsequentCalls(nextState, nextOwnProps) {
		const propsChanged = !areOwnPropsEqual(nextOwnProps, ownProps);
		const stateChanged = !areStatesEqual(nextState, state, nextOwnProps, ownProps);
		state = nextState;
		ownProps = nextOwnProps;
		if (propsChanged && stateChanged) return handleNewPropsAndNewState();
		if (propsChanged) return handleNewProps();
		if (stateChanged) return handleNewState();
		return mergedProps;
	}
	return function pureFinalPropsSelector(nextState, nextOwnProps) {
		return hasRunAtLeastOnce
			? handleSubsequentCalls(nextState, nextOwnProps)
			: handleFirstCall(nextState, nextOwnProps);
	};
});
/** @line 81 */
(function It(e, t, n, r, { areStatesEqual: o, areOwnPropsEqual: s, areStatePropsEqual: u }) {
	let f = !1,
		c,
		l,
		p,
		y,
		E;
	function m(S, v) {
		return ((c = S), (l = v), (p = e(c, l)), (y = t(r, l)), (E = n(p, y, l)), (f = !0), E);
	}
	function h() {
		return ((p = e(c, l)), t.dependsOnOwnProps && (y = t(r, l)), (E = n(p, y, l)), E);
	}
	function $() {
		return (
			e.dependsOnOwnProps && (p = e(c, l)),
			t.dependsOnOwnProps && (y = t(r, l)),
			(E = n(p, y, l)),
			E
		);
	}
	function C() {
		let S = e(c, l),
			v = !u(S, p);
		return ((p = S), v && (E = n(p, y, l)), E);
	}
	function _(S, v) {
		let g = !s(v, l),
			N = !o(S, c, v, l);
		return ((c = S), (l = v), g && N ? h() : g ? $() : N ? C() : E);
	}
	return function (v, g) {
		return f ? _(v, g) : m(v, g);
	};
});
/** @line 81 */
(function (p, y) {
	let d = !u(y, s),
		m = !o(p, c, y, s);
	if (((c = p), (s = y), d && m))
		return ((i = e(c, s)), t.dependsOnOwnProps && (l = t(n, s)), (f = r(i, l, s)));
	if (d)
		return (
			e.dependsOnOwnProps && (i = e(c, s)), t.dependsOnOwnProps && (l = t(n, s)), (f = r(i, l, s))
		);
	if (m) {
		let t, n;
		return ((n = !a((t = e(c, s)), i)), (i = t), n && (f = r(i, l, s)), f);
	}
	return f;
});
/** @line 88 */
(function handleFirstCall(firstState, firstOwnProps) {
	state = firstState;
	ownProps = firstOwnProps;
	stateProps = mapStateToProps(state, ownProps);
	dispatchProps = mapDispatchToProps(dispatch, ownProps);
	mergedProps = mergeProps(stateProps, dispatchProps, ownProps);
	hasRunAtLeastOnce = true;
	return mergedProps;
});
/** @line 88 */
(function m(S, v) {
	return ((c = S), (l = v), (p = e(c, l)), (y = t(r, l)), (E = n(p, y, l)), (f = !0), E);
});
/** @line 97 */
(function handleNewPropsAndNewState() {
	stateProps = mapStateToProps(state, ownProps);
	if (mapDispatchToProps.dependsOnOwnProps) dispatchProps = mapDispatchToProps(dispatch, ownProps);
	mergedProps = mergeProps(stateProps, dispatchProps, ownProps);
	return mergedProps;
});
/** @line 97 */
(function h() {
	return ((p = e(c, l)), t.dependsOnOwnProps && (y = t(r, l)), (E = n(p, y, l)), E);
});
/** @line 103 */
(function handleNewProps() {
	if (mapStateToProps.dependsOnOwnProps) stateProps = mapStateToProps(state, ownProps);
	if (mapDispatchToProps.dependsOnOwnProps) dispatchProps = mapDispatchToProps(dispatch, ownProps);
	mergedProps = mergeProps(stateProps, dispatchProps, ownProps);
	return mergedProps;
});
/** @line 103 */
(function $() {
	return (
		e.dependsOnOwnProps && (p = e(c, l)), t.dependsOnOwnProps && (y = t(r, l)), (E = n(p, y, l)), E
	);
});
/** @line 109 */
(function handleNewState() {
	const nextStateProps = mapStateToProps(state, ownProps);
	const statePropsChanged = !areStatePropsEqual(nextStateProps, stateProps);
	stateProps = nextStateProps;
	if (statePropsChanged) mergedProps = mergeProps(stateProps, dispatchProps, ownProps);
	return mergedProps;
});
/** @line 109 */
(function C() {
	let S = e(c, l),
		v = !u(S, p);
	return ((p = S), v && (E = n(p, y, l)), E);
});
/** @line 116 */
(function handleSubsequentCalls(nextState, nextOwnProps) {
	const propsChanged = !areOwnPropsEqual(nextOwnProps, ownProps);
	const stateChanged = !areStatesEqual(nextState, state, nextOwnProps, ownProps);
	state = nextState;
	ownProps = nextOwnProps;
	if (propsChanged && stateChanged) return handleNewPropsAndNewState();
	if (propsChanged) return handleNewProps();
	if (stateChanged) return handleNewState();
	return mergedProps;
});
/** @line 116 */
(function _(S, v) {
	let g = !s(v, l),
		N = !o(S, c, v, l);
	return ((c = S), (l = v), g && N ? h() : g ? $() : N ? C() : E);
});
/** @line 126 */
(function (y, d) {
	return p
		? (function (p, y) {
				let d = !u(y, s),
					m = !o(p, c, y, s);
				if (((c = p), (s = y), d && m))
					return ((i = e(c, s)), t.dependsOnOwnProps && (l = t(n, s)), (f = r(i, l, s)));
				if (d)
					return (
						e.dependsOnOwnProps && (i = e(c, s)),
						t.dependsOnOwnProps && (l = t(n, s)),
						(f = r(i, l, s))
					);
				if (m) {
					let t, n;
					return ((n = !a((t = e(c, s)), i)), (i = t), n && (f = r(i, l, s)), f);
				}
				return f;
			})(y, d)
		: ((i = e((c = y), (s = d))), (l = t(n, s)), (f = r(i, l, s)), (p = !0), f);
});
/** @line 130 */
(function finalPropsSelectorFactory(
	dispatch,
	{ initMapStateToProps, initMapDispatchToProps, initMergeProps, ...options },
) {
	const mapStateToProps = initMapStateToProps(dispatch, options);
	const mapDispatchToProps = initMapDispatchToProps(dispatch, options);
	const mergeProps = initMergeProps(dispatch, options);
	if (false) verifySubselectors(mapStateToProps, mapDispatchToProps, mergeProps);
	return pureFinalPropsSelectorFactory(
		mapStateToProps,
		mapDispatchToProps,
		mergeProps,
		dispatch,
		options,
	);
});
/** @line 130 */
(function Dt(e, { initMapStateToProps: t, initMapDispatchToProps: n, initMergeProps: r, ...o }) {
	let s = t(e, o),
		u = n(e, o),
		f = r(e, o);
	return It(s, u, f, e, o);
});
/** @line 130 */
(function (e, { initMapStateToProps: t, initMapDispatchToProps: r, initMergeProps: n, ...o }) {
	return (function (e, t, r, n, { areStatesEqual: o, areOwnPropsEqual: u, areStatePropsEqual: a }) {
		let c,
			s,
			i,
			l,
			f,
			p = !1;
		return function (y, d) {
			return p
				? (function (p, y) {
						let d = !u(y, s),
							m = !o(p, c, y, s);
						if (((c = p), (s = y), d && m))
							return ((i = e(c, s)), t.dependsOnOwnProps && (l = t(n, s)), (f = r(i, l, s)));
						if (d)
							return (
								e.dependsOnOwnProps && (i = e(c, s)),
								t.dependsOnOwnProps && (l = t(n, s)),
								(f = r(i, l, s))
							);
						if (m) {
							let t, n;
							return ((n = !a((t = e(c, s)), i)), (i = t), n && (f = r(i, l, s)), f);
						}
						return f;
					})(y, d)
				: ((i = e((c = y), (s = d))), (l = t(n, s)), (f = r(i, l, s)), (p = !0), f);
		};
	})(t(e, o), r(e, o), n(e, o), e, o);
});
/** @line 139 */
(function bindActionCreators(actionCreators, dispatch) {
	const boundActionCreators = {};
	for (const key in actionCreators) {
		const actionCreator = actionCreators[key];
		if (typeof actionCreator === "function")
			boundActionCreators[key] = (...args) => dispatch(actionCreator(...args));
	}
	return boundActionCreators;
});
/** @line 139 */
(function Yt(e, t) {
	let n = {};
	for (let r in e) {
		let o = e[r];
		typeof o == "function" && (n[r] = (...s) => t(o(...s)));
	}
	return n;
});
/** @line 139 */
(function (e, t) {
	let r = {};
	for (let n in e) {
		let o = e[n];
		"function" == typeof o && (r[n] = (...e) => t(o(...e)));
	}
	return r;
});
/** @line 168 */
(function wrapMapToPropsConstant(getConstant) {
	return function initConstantSelector(dispatch) {
		const constant = getConstant(dispatch);
		function constantSelector() {
			return constant;
		}
		constantSelector.dependsOnOwnProps = false;
		return constantSelector;
	};
});
/** @line 168 */
(function oe(e) {
	return function (n) {
		let r = e(n);
		function o() {
			return r;
		}
		return ((o.dependsOnOwnProps = !1), o);
	};
});
/** @line 181 */
(function wrapMapToPropsFunc(mapToProps, methodName) {
	return function initProxySelector(dispatch, { displayName }) {
		const proxy = function mapToPropsProxy(stateOrDispatch, ownProps) {
			return proxy.dependsOnOwnProps
				? proxy.mapToProps(stateOrDispatch, ownProps)
				: proxy.mapToProps(stateOrDispatch, void 0);
		};
		proxy.dependsOnOwnProps = true;
		proxy.mapToProps = function detectFactoryAndVerify(stateOrDispatch, ownProps) {
			proxy.mapToProps = mapToProps;
			proxy.dependsOnOwnProps = getDependsOnOwnProps(mapToProps);
			let props = proxy(stateOrDispatch, ownProps);
			if (typeof props === "function") {
				proxy.mapToProps = props;
				proxy.dependsOnOwnProps = getDependsOnOwnProps(props);
				props = proxy(stateOrDispatch, ownProps);
			}
			if (false) verifyPlainObject(props, displayName, methodName);
			return props;
		};
		return proxy;
	};
});
/** @line 181 */
(function je(e, t) {
	return function (r, { displayName: o }) {
		let s = function (f, c) {
			return s.dependsOnOwnProps ? s.mapToProps(f, c) : s.mapToProps(f, void 0);
		};
		return (
			(s.dependsOnOwnProps = !0),
			(s.mapToProps = function (f, c) {
				((s.mapToProps = e), (s.dependsOnOwnProps = $e(e)));
				let l = s(f, c);
				return (
					typeof l == "function" &&
						((s.mapToProps = l), (s.dependsOnOwnProps = $e(l)), (l = s(f, c))),
					l
				);
			}),
			s
		);
	};
});
/** @line 181 */
(function C(e, t) {
	return function (t, { displayName: r }) {
		let n = function (e, t) {
			return n.dependsOnOwnProps ? n.mapToProps(e, t) : n.mapToProps(e, void 0);
		};
		return (
			(n.dependsOnOwnProps = !0),
			(n.mapToProps = function (t, r) {
				((n.mapToProps = e), (n.dependsOnOwnProps = x(e)));
				let o = n(t, r);
				return (
					"function" == typeof o &&
						((n.mapToProps = o), (n.dependsOnOwnProps = x(o)), (o = n(t, r))),
					o
				);
			}),
			n
		);
	};
});
/** @line 182 */
(function initProxySelector(dispatch, { displayName }) {
	const proxy = function mapToPropsProxy(stateOrDispatch, ownProps) {
		return proxy.dependsOnOwnProps
			? proxy.mapToProps(stateOrDispatch, ownProps)
			: proxy.mapToProps(stateOrDispatch, void 0);
	};
	proxy.dependsOnOwnProps = true;
	proxy.mapToProps = function detectFactoryAndVerify(stateOrDispatch, ownProps) {
		proxy.mapToProps = mapToProps;
		proxy.dependsOnOwnProps = getDependsOnOwnProps(mapToProps);
		let props = proxy(stateOrDispatch, ownProps);
		if (typeof props === "function") {
			proxy.mapToProps = props;
			proxy.dependsOnOwnProps = getDependsOnOwnProps(props);
			props = proxy(stateOrDispatch, ownProps);
		}
		if (false) verifyPlainObject(props, displayName, methodName);
		return props;
	};
	return proxy;
});
/** @line 182 */
(function (r, { displayName: o }) {
	let s = function (f, c) {
		return s.dependsOnOwnProps ? s.mapToProps(f, c) : s.mapToProps(f, void 0);
	};
	return (
		(s.dependsOnOwnProps = !0),
		(s.mapToProps = function (f, c) {
			((s.mapToProps = e), (s.dependsOnOwnProps = $e(e)));
			let l = s(f, c);
			return (
				typeof l == "function" &&
					((s.mapToProps = l), (s.dependsOnOwnProps = $e(l)), (l = s(f, c))),
				l
			);
		}),
		s
	);
});
/** @line 182 */
(function (t, { displayName: r }) {
	let n = function (e, t) {
		return n.dependsOnOwnProps ? n.mapToProps(e, t) : n.mapToProps(e, void 0);
	};
	return (
		(n.dependsOnOwnProps = !0),
		(n.mapToProps = function (t, r) {
			((n.mapToProps = e), (n.dependsOnOwnProps = x(e)));
			let o = n(t, r);
			return (
				"function" == typeof o && ((n.mapToProps = o), (n.dependsOnOwnProps = x(o)), (o = n(t, r))),
				o
			);
		}),
		n
	);
});
/** @line 187 */
(function detectFactoryAndVerify(stateOrDispatch, ownProps) {
	proxy.mapToProps = mapToProps;
	proxy.dependsOnOwnProps = getDependsOnOwnProps(mapToProps);
	let props = proxy(stateOrDispatch, ownProps);
	if (typeof props === "function") {
		proxy.mapToProps = props;
		proxy.dependsOnOwnProps = getDependsOnOwnProps(props);
		props = proxy(stateOrDispatch, ownProps);
	}
	if (false) verifyPlainObject(props, displayName, methodName);
	return props;
});
/** @line 187 */
(function (f, c) {
	((s.mapToProps = e), (s.dependsOnOwnProps = $e(e)));
	let l = s(f, c);
	return (
		typeof l == "function" && ((s.mapToProps = l), (s.dependsOnOwnProps = $e(l)), (l = s(f, c))), l
	);
});
/** @line 187 */
(function (t, r) {
	((n.mapToProps = e), (n.dependsOnOwnProps = x(e)));
	let o = n(t, r);
	return (
		"function" == typeof o && ((n.mapToProps = o), (n.dependsOnOwnProps = x(o)), (o = n(t, r))), o
	);
});
/** @line 211 */
(function mapDispatchToPropsFactory(mapDispatchToProps) {
	return mapDispatchToProps && typeof mapDispatchToProps === "object"
		? wrapMapToPropsConstant((dispatch) => bindActionCreators(mapDispatchToProps, dispatch))
		: !mapDispatchToProps
			? wrapMapToPropsConstant((dispatch) => ({ dispatch }))
			: typeof mapDispatchToProps === "function"
				? wrapMapToPropsFunc(mapDispatchToProps, "mapDispatchToProps")
				: createInvalidArgFactory(mapDispatchToProps, "mapDispatchToProps");
});
/** @line 211 */
(function jt(e) {
	return e && typeof e == "object"
		? oe((t) => Yt(e, t))
		: e
			? typeof e == "function"
				? je(e, "mapDispatchToProps")
				: ce(e, "mapDispatchToProps")
			: oe((t) => ({ dispatch: t }));
});
/** @line 228 */
(function wrapMergePropsFunc(mergeProps) {
	return function initMergePropsProxy(dispatch, { displayName, areMergedPropsEqual }) {
		let hasRunOnce = false;
		let mergedProps;
		return function mergePropsProxy(stateProps, dispatchProps, ownProps) {
			const nextMergedProps = mergeProps(stateProps, dispatchProps, ownProps);
			if (hasRunOnce) {
				if (!areMergedPropsEqual(nextMergedProps, mergedProps)) mergedProps = nextMergedProps;
			} else {
				hasRunOnce = true;
				mergedProps = nextMergedProps;
				if (false) verifyPlainObject(mergedProps, displayName, "mergeProps");
			}
			return mergedProps;
		};
	};
});
/** @line 228 */
(function Lt(e) {
	return function (n, { displayName: r, areMergedPropsEqual: o }) {
		let s = !1,
			u;
		return function (c, l, p) {
			let y = e(c, l, p);
			return (s ? o(y, u) || (u = y) : ((s = !0), (u = y)), u);
		};
	};
});
/** @line 229 */
(function initMergePropsProxy(dispatch, { displayName, areMergedPropsEqual }) {
	let hasRunOnce = false;
	let mergedProps;
	return function mergePropsProxy(stateProps, dispatchProps, ownProps) {
		const nextMergedProps = mergeProps(stateProps, dispatchProps, ownProps);
		if (hasRunOnce) {
			if (!areMergedPropsEqual(nextMergedProps, mergedProps)) mergedProps = nextMergedProps;
		} else {
			hasRunOnce = true;
			mergedProps = nextMergedProps;
			if (false) verifyPlainObject(mergedProps, displayName, "mergeProps");
		}
		return mergedProps;
	};
});
/** @line 229 */
(function (n, { displayName: r, areMergedPropsEqual: o }) {
	let s = !1,
		u;
	return function (c, l, p) {
		let y = e(c, l, p);
		return (s ? o(y, u) || (u = y) : ((s = !0), (u = y)), u);
	};
});
/** @line 229 */
(function (e, { displayName: t, areMergedPropsEqual: n }) {
	let o,
		u = !1;
	return function (e, t, a) {
		let c = r(e, t, a);
		return (u ? n(c, o) || (o = c) : ((u = !0), (o = c)), o);
	};
});
/** @line 232 */
(function mergePropsProxy(stateProps, dispatchProps, ownProps) {
	const nextMergedProps = mergeProps(stateProps, dispatchProps, ownProps);
	if (hasRunOnce) {
		if (!areMergedPropsEqual(nextMergedProps, mergedProps)) mergedProps = nextMergedProps;
	} else {
		hasRunOnce = true;
		mergedProps = nextMergedProps;
		if (false) verifyPlainObject(mergedProps, displayName, "mergeProps");
	}
	return mergedProps;
});
/** @line 232 */
(function (c, l, p) {
	let y = e(c, l, p);
	return (s ? o(y, u) || (u = y) : ((s = !0), (u = y)), u);
});
/** @line 255 */
(function createListenerCollection() {
	let first = null;
	let last = null;
	return {
		clear() {
			first = null;
			last = null;
		},
		notify() {
			defaultNoopBatch(() => {
				let listener = first;
				while (listener) {
					listener.callback();
					listener = listener.next;
				}
			});
		},
		get() {
			const listeners = [];
			let listener = first;
			while (listener) {
				listeners.push(listener);
				listener = listener.next;
			}
			return listeners;
		},
		subscribe(callback) {
			let isSubscribed = true;
			const listener = (last = {
				callback,
				next: null,
				prev: last,
			});
			if (listener.prev) listener.prev.next = listener;
			else first = listener;
			return function unsubscribe() {
				if (!isSubscribed || first === null) return;
				isSubscribed = false;
				if (listener.next) listener.next.prev = listener.prev;
				else last = listener.prev;
				if (listener.prev) listener.prev.next = listener.next;
				else first = listener.next;
			};
		},
	};
});
/** @line 255 */
(function qt() {
	let e = null,
		t = null;
	return {
		clear() {
			((e = null), (t = null));
		},
		notify() {
			Ve(() => {
				let n = e;
				for (; n;) (n.callback(), (n = n.next));
			});
		},
		get() {
			let n = [],
				r = e;
			for (; r;) (n.push(r), (r = r.next));
			return n;
		},
		subscribe(n) {
			let r = !0,
				o = (t = { callback: n, next: null, prev: t });
			return (
				o.prev ? (o.prev.next = o) : (e = o),
				function () {
					!r ||
						e === null ||
						((r = !1),
						o.next ? (o.next.prev = o.prev) : (t = o.prev),
						o.prev ? (o.prev.next = o.next) : (e = o.next));
				}
			);
		},
	};
});
/** @line 272 */
({
	method() {
		const listeners = [];
		let listener = first;
		while (listener) {
			listeners.push(listener);
			listener = listener.next;
		}
		return listeners;
	},
});
/** @line 281 */
({
	method(callback) {
		let isSubscribed = true;
		const listener = (last = {
			callback,
			next: null,
			prev: last,
		});
		if (listener.prev) listener.prev.next = listener;
		else first = listener;
		return function unsubscribe() {
			if (!isSubscribed || first === null) return;
			isSubscribed = false;
			if (listener.next) listener.next.prev = listener.prev;
			else last = listener.prev;
			if (listener.prev) listener.prev.next = listener.next;
			else first = listener.next;
		};
	},
});
/** @line 281 */
({
	method(n) {
		let r = !0,
			o = (t = { callback: n, next: null, prev: t });
		return (
			o.prev ? (o.prev.next = o) : (e = o),
			function () {
				!r ||
					e === null ||
					((r = !1),
					o.next ? (o.next.prev = o.prev) : (t = o.prev),
					o.prev ? (o.prev.next = o.next) : (e = o.next));
			}
		);
	},
});
/** @line 281 */
({
	method(e) {
		let t = !0,
			r = (u = { callback: e, next: null, prev: u });
		return (
			r.prev ? (r.prev.next = r) : (o = r),
			function () {
				t &&
					null !== o &&
					((t = !1),
					r.next ? (r.next.prev = r.prev) : (u = r.prev),
					r.prev ? (r.prev.next = r.next) : (o = r.next));
			}
		);
	},
});
/** @line 290 */
(function unsubscribe() {
	if (!isSubscribed || first === null) return;
	isSubscribed = false;
	if (listener.next) listener.next.prev = listener.prev;
	else last = listener.prev;
	if (listener.prev) listener.prev.next = listener.next;
	else first = listener.next;
});
/** @line 290 */
(function () {
	!r ||
		e === null ||
		((r = !1),
		o.next ? (o.next.prev = o.prev) : (t = o.prev),
		o.prev ? (o.prev.next = o.next) : (e = o.next));
});
/** @line 290 */
(function () {
	t &&
		null !== o &&
		((t = !1),
		r.next ? (r.next.prev = r.prev) : (u = r.prev),
		r.prev ? (r.prev.next = r.next) : (o = r.next));
});
/** @line 305 */
(function createSubscription(store, parentSub) {
	let unsubscribe;
	let listeners = nullListeners;
	let subscriptionsAmount = 0;
	let selfSubscribed = false;
	function addNestedSub(listener) {
		trySubscribe();
		const cleanupListener = listeners.subscribe(listener);
		let removed = false;
		return () => {
			if (!removed) {
				removed = true;
				cleanupListener();
				tryUnsubscribe();
			}
		};
	}
	function notifyNestedSubs() {
		listeners.notify();
	}
	function handleChangeWrapper() {
		if (subscription.onStateChange) subscription.onStateChange();
	}
	function isSubscribed() {
		return selfSubscribed;
	}
	function trySubscribe() {
		subscriptionsAmount++;
		if (!unsubscribe) {
			unsubscribe = parentSub
				? parentSub.addNestedSub(handleChangeWrapper)
				: store.subscribe(handleChangeWrapper);
			listeners = createListenerCollection();
		}
	}
	function tryUnsubscribe() {
		subscriptionsAmount--;
		if (unsubscribe && subscriptionsAmount === 0) {
			unsubscribe();
			unsubscribe = void 0;
			listeners.clear();
			listeners = nullListeners;
		}
	}
	function trySubscribeSelf() {
		if (!selfSubscribed) {
			selfSubscribed = true;
			trySubscribe();
		}
	}
	function tryUnsubscribeSelf() {
		if (selfSubscribed) {
			selfSubscribed = false;
			tryUnsubscribe();
		}
	}
	const subscription = {
		addNestedSub,
		notifyNestedSubs,
		handleChangeWrapper,
		isSubscribed,
		trySubscribe: trySubscribeSelf,
		tryUnsubscribe: tryUnsubscribeSelf,
		getListeners: () => listeners,
	};
	return subscription;
});
/** @line 305 */
(function He(e, t) {
	let n,
		r = ke,
		o = 0,
		s = !1;
	function u($) {
		p();
		let C = r.subscribe($),
			_ = !1;
		return () => {
			_ || ((_ = !0), C(), y());
		};
	}
	function f() {
		r.notify();
	}
	function c() {
		h.onStateChange && h.onStateChange();
	}
	function l() {
		return s;
	}
	function p() {
		(o++, n || ((n = t ? t.addNestedSub(c) : e.subscribe(c)), (r = qt())));
	}
	function y() {
		(o--, n && o === 0 && (n(), (n = void 0), r.clear(), (r = ke)));
	}
	function E() {
		s || ((s = !0), p());
	}
	function m() {
		s && ((s = !1), y());
	}
	let h = {
		addNestedSub: u,
		notifyNestedSubs: f,
		handleChangeWrapper: c,
		isSubscribed: l,
		trySubscribe: E,
		tryUnsubscribe: m,
		getListeners: () => r,
	};
	return h;
});
/** @line 305 */
(function k(e, t) {
	let r,
		n = $,
		o = 0,
		u = !1;
	function a() {
		i.onStateChange && i.onStateChange();
	}
	function c() {
		if ((o++, !r)) {
			let o, u;
			((r = t ? t.addNestedSub(a) : e.subscribe(a)),
				(o = null),
				(u = null),
				(n = {
					clear() {
						((o = null), (u = null));
					},
					notify() {
						let e = o;
						for (; e;) (e.callback(), (e = e.next));
					},
					get() {
						let e = [],
							t = o;
						for (; t;) (e.push(t), (t = t.next));
						return e;
					},
					subscribe(e) {
						let t = !0,
							r = (u = { callback: e, next: null, prev: u });
						return (
							r.prev ? (r.prev.next = r) : (o = r),
							function () {
								t &&
									null !== o &&
									((t = !1),
									r.next ? (r.next.prev = r.prev) : (u = r.prev),
									r.prev ? (r.prev.next = r.next) : (o = r.next));
							}
						);
					},
				}));
		}
	}
	function s() {
		(o--, r && 0 === o && (r(), (r = void 0), n.clear(), (n = $)));
	}
	let i = {
		addNestedSub: function (e) {
			c();
			let t = n.subscribe(e),
				r = !1;
			return () => {
				r || ((r = !0), t(), s());
			};
		},
		notifyNestedSubs: function () {
			n.notify();
		},
		handleChangeWrapper: a,
		isSubscribed: function () {
			return u;
		},
		trySubscribe: function () {
			u || ((u = !0), c());
		},
		tryUnsubscribe: function () {
			u && ((u = !1), s());
		},
		getListeners: () => n,
	};
	return i;
});
/** @line 310 */
(function addNestedSub(listener) {
	trySubscribe();
	const cleanupListener = listeners.subscribe(listener);
	let removed = false;
	return () => {
		if (!removed) {
			removed = true;
			cleanupListener();
			tryUnsubscribe();
		}
	};
});
/** @line 310 */
(function u($) {
	p();
	let C = r.subscribe($),
		_ = !1;
	return () => {
		_ || ((_ = !0), C(), y());
	};
});
/** @line 331 */
(function trySubscribe() {
	subscriptionsAmount++;
	if (!unsubscribe) {
		unsubscribe = parentSub
			? parentSub.addNestedSub(handleChangeWrapper)
			: store.subscribe(handleChangeWrapper);
		listeners = createListenerCollection();
	}
});
/** @line 331 */
(function p() {
	(o++, n || ((n = t ? t.addNestedSub(c) : e.subscribe(c)), (r = qt())));
});
/** @line 331 */
(function c() {
	if ((o++, !r)) {
		let o, u;
		((r = t ? t.addNestedSub(a) : e.subscribe(a)),
			(o = null),
			(u = null),
			(n = {
				clear() {
					((o = null), (u = null));
				},
				notify() {
					let e = o;
					for (; e;) (e.callback(), (e = e.next));
				},
				get() {
					let e = [],
						t = o;
					for (; t;) (e.push(t), (t = t.next));
					return e;
				},
				subscribe(e) {
					let t = !0,
						r = (u = { callback: e, next: null, prev: u });
					return (
						r.prev ? (r.prev.next = r) : (o = r),
						function () {
							t &&
								null !== o &&
								((t = !1),
								r.next ? (r.next.prev = r.prev) : (u = r.prev),
								r.prev ? (r.prev.next = r.next) : (o = r.next));
						}
					);
				},
			}));
	}
});
/** @line 338 */
(function tryUnsubscribe() {
	subscriptionsAmount--;
	if (unsubscribe && subscriptionsAmount === 0) {
		unsubscribe();
		unsubscribe = void 0;
		listeners.clear();
		listeners = nullListeners;
	}
});
/** @line 338 */
(function y() {
	(o--, n && o === 0 && (n(), (n = void 0), r.clear(), (r = ke)));
});
/** @line 338 */
(function s() {
	(o--, r && 0 === o && (r(), (r = void 0), n.clear(), (n = $)));
});
/** @line 387 */
(function is(x, y) {
	if (x === y) return x !== 0 || y !== 0 || 1 / x === 1 / y;
	else return x !== x && y !== y;
});
/** @line 387 */
(function Me(e, t) {
	return e === t ? e !== 0 || t !== 0 || 1 / e === 1 / t : e !== e && t !== t;
});
/** @line 387 */
(function D(e, t) {
	return e === t ? 0 !== e || 0 !== t || 1 / e == 1 / t : e != e && t != t;
});
/** @line 391 */
(function shallowEqual(objA, objB) {
	if (is(objA, objB)) return true;
	if (typeof objA !== "object" || objA === null || typeof objB !== "object" || objB === null)
		return false;
	const keysA = Object.keys(objA);
	const keysB = Object.keys(objB);
	if (keysA.length !== keysB.length) return false;
	for (let i = 0; i < keysA.length; i++)
		if (
			!Object.prototype.hasOwnProperty.call(objB, keysA[i]) ||
			!is(objA[keysA[i]], objB[keysA[i]])
		)
			return false;
	return true;
});
/** @line 391 */
(function V(e, t) {
	if (Me(e, t)) return !0;
	if (typeof e != "object" || e === null || typeof t != "object" || t === null) return !1;
	let n = Object.keys(e),
		r = Object.keys(t);
	if (n.length !== r.length) return !1;
	for (let o = 0; o < n.length; o++)
		if (!Object.prototype.hasOwnProperty.call(t, n[o]) || !Me(e[n[o]], t[n[o]])) return !1;
	return !0;
});
/** @line 391 */
(function A(e, t) {
	if (D(e, t)) return !0;
	if ("object" != typeof e || null === e || "object" != typeof t || null === t) return !1;
	let r = Object.keys(e),
		n = Object.keys(t);
	if (r.length !== n.length) return !1;
	for (let n = 0; n < r.length; n++)
		if (!Object.prototype.hasOwnProperty.call(t, r[n]) || !D(e[r[n]], t[r[n]])) return !1;
	return !0;
});
/** @line 443 */
(function q(e) {
	return (function (e) {
		if ("object" == typeof e && null !== e) {
			let { $$typeof: t } = e;
			switch (t) {
				case d:
					switch ((e = e.type)) {
						case b:
						case h:
						case v:
						case _:
						case O:
							return e;
						default:
							switch ((e = e && e.$$typeof)) {
								case g:
								case w:
								case P:
								case j:
								case S:
									return e;
								default:
									return t;
							}
					}
				case m:
					return t;
			}
		}
	})(e) === j
		? U
		: V[e.$$typeof] || I;
});
/** @line 453 */
(function hoistNonReactStatics(targetComponent, sourceComponent) {
	if (typeof sourceComponent !== "string") {
		if (objectPrototype) {
			const inheritedComponent = getPrototypeOf(sourceComponent);
			if (inheritedComponent && inheritedComponent !== objectPrototype)
				hoistNonReactStatics(targetComponent, inheritedComponent);
		}
		let keys = getOwnPropertyNames(sourceComponent);
		if (getOwnPropertySymbols) keys = keys.concat(getOwnPropertySymbols(sourceComponent));
		const targetStatics = getStatics(targetComponent);
		const sourceStatics = getStatics(sourceComponent);
		for (let i = 0; i < keys.length; ++i) {
			const key = keys[i];
			if (
				!KNOWN_STATICS[key] &&
				!(sourceStatics && sourceStatics[key]) &&
				!(targetStatics && targetStatics[key])
			) {
				const descriptor = getOwnPropertyDescriptor(sourceComponent, key);
				try {
					defineProperty(targetComponent, key, descriptor);
				} catch (e) {}
			}
		}
	}
	return targetComponent;
});
/** @line 453 */
(function se(e, t) {
	if (typeof t != "string") {
		if (De) {
			let s = rn(t);
			s && s !== De && se(e, s);
		}
		let n = tn(t);
		Ie && (n = n.concat(Ie(t)));
		let r = Fe(e),
			o = Fe(t);
		for (let s = 0; s < n.length; ++s) {
			let u = n[s];
			if (!Zt[u] && !(o && o[u]) && !(r && r[u])) {
				let f = nn(t, u);
				try {
					en(e, u, f);
				} catch {}
			}
		}
	}
	return e;
});
/** @line 453 */
(function J(e, t) {
	if ("string" != typeof t) {
		if (B) {
			let r = Y(t);
			r && r !== B && J(e, r);
		}
		let r = W(t);
		z && (r = r.concat(z(t)));
		let n = q(e),
			o = q(t);
		for (let u = 0; u < r.length; ++u) {
			let a = r[u];
			if (!F[a] && !(o && o[a]) && !(n && n[a])) {
				let r = G(t, a);
				try {
					L(e, a, r);
				} catch (e) {}
			}
		}
	}
	return e;
});
/** @line 479 */
(function getContext() {
	if (!React.createContext) return {};
	const contextMap = (gT[ContextKey] ??= /* @__PURE__ */ new Map());
	let realContext = contextMap.get(React.createContext);
	if (!realContext) {
		realContext = React.createContext(null);
		if (false) realContext.displayName = "ReactRedux";
		contextMap.set(React.createContext, realContext);
	}
	return realContext;
});
/** @line 479 */
(function un() {
	if (!i.createContext) return {};
	let e = (sn[on] ??= new Map()),
		t = e.get(i.createContext);
	return (t || ((t = i.createContext(null)), e.set(i.createContext, t)), t);
});
/** @line 512 */
(function subscribeUpdates(
	shouldHandleStateChanges,
	store,
	subscription,
	childPropsSelector,
	lastWrapperProps,
	lastChildProps,
	renderIsScheduled,
	isMounted,
	childPropsFromStoreUpdate,
	notifyNestedSubs,
	additionalSubscribeListener,
	displayName,
) {
	if (!shouldHandleStateChanges) return () => {};
	let didUnsubscribe = false;
	let lastThrownError = null;
	const checkForUpdates = () => {
		if (didUnsubscribe || !isMounted.current) return;
		const latestStoreState = store.getState();
		let newChildProps, error;
		try {
			newChildProps = childPropsSelector(latestStoreState, lastWrapperProps.current);
		} catch (e) {
			error = e;
			lastThrownError = e;
			if (false)
				console.error(
					`An error occurred in \`mapStateToProps\` (or a selector) of the \`connect()\`-ed component "${displayName}". See https://github.com/reduxjs/react-redux/issues/1942 for details.`,
					e,
				);
		}
		if (!error) lastThrownError = null;
		if (newChildProps === lastChildProps.current) {
			if (!renderIsScheduled.current) notifyNestedSubs();
		} else {
			lastChildProps.current = newChildProps;
			childPropsFromStoreUpdate.current = newChildProps;
			renderIsScheduled.current = true;
			additionalSubscribeListener();
		}
	};
	subscription.onStateChange = checkForUpdates;
	subscription.trySubscribe();
	checkForUpdates();
	const unsubscribeWrapper = () => {
		didUnsubscribe = true;
		subscription.tryUnsubscribe();
		subscription.onStateChange = null;
		if (lastThrownError) throw lastThrownError;
	};
	return unsubscribeWrapper;
});
/** @line 512 */
(function ln(e, t, n, r, o, s, u, f, c, l, p, y) {
	if (!e) return () => {};
	let E = !1,
		m = null,
		h = () => {
			if (E || !f.current) return;
			let C = t.getState(),
				_,
				S;
			try {
				_ = r(C, o.current);
			} catch (v) {
				((S = v), (m = v));
			}
			(S || (m = null),
				_ === s.current
					? u.current || l()
					: ((s.current = _), (c.current = _), (u.current = !0), p()));
		};
	return (
		(n.onStateChange = h),
		n.trySubscribe(),
		h(),
		() => {
			if (((E = !0), n.tryUnsubscribe(), (n.onStateChange = null), m)) throw m;
		}
	);
});
/** @line 516 */
() => {
	if (didUnsubscribe || !isMounted.current) return;
	const latestStoreState = store.getState();
	let newChildProps, error;
	try {
		newChildProps = childPropsSelector(latestStoreState, lastWrapperProps.current);
	} catch (e) {
		error = e;
		lastThrownError = e;
		if (false)
			console.error(
				`An error occurred in \`mapStateToProps\` (or a selector) of the \`connect()\`-ed component "${displayName}". See https://github.com/reduxjs/react-redux/issues/1942 for details.`,
				e,
			);
	}
	if (!error) lastThrownError = null;
	if (newChildProps === lastChildProps.current) {
		if (!renderIsScheduled.current) notifyNestedSubs();
	} else {
		lastChildProps.current = newChildProps;
		childPropsFromStoreUpdate.current = newChildProps;
		renderIsScheduled.current = true;
		additionalSubscribeListener();
	}
};
/** @line 516 */
() => {
	if (E || !f.current) return;
	let C = t.getState(),
		_,
		S;
	try {
		_ = r(C, o.current);
	} catch (v) {
		((S = v), (m = v));
	}
	(S || (m = null),
		_ === s.current ? u.current || l() : ((s.current = _), (c.current = _), (u.current = !0), p()));
};
/** @line 516 */
() => {
	let n, o;
	if (t || !E.current) return;
	let u = b.getState();
	try {
		n = h(u, O.current);
	} catch (e) {
		((o = e), (r = e));
	}
	(o || (r = null),
		n === _.current ? P.current || g() : ((_.current = n), (j.current = n), (P.current = !0), e()));
};
/** @line 582 */
(function _connect(
	mapStateToProps,
	mapDispatchToProps,
	mergeProps,
	{
		pure,
		areStatesEqual = strictEqual,
		areOwnPropsEqual = shallowEqual,
		areStatePropsEqual = shallowEqual,
		areMergedPropsEqual = shallowEqual,
		forwardRef: forwardRef2 = false,
		context = ReactReduxContext,
	} = {},
) {
	if (false) {
		if (pure !== void 0 && !hasWarnedAboutDeprecatedPureOption) {
			hasWarnedAboutDeprecatedPureOption = true;
			warning(
				'The `pure` option has been removed. `connect` is now always a "pure/memoized" component',
			);
		}
	}
	const Context = context;
	const initMapStateToProps = mapStateToPropsFactory(mapStateToProps);
	const initMapDispatchToProps = mapDispatchToPropsFactory(mapDispatchToProps);
	const initMergeProps = mergePropsFactory(mergeProps);
	const shouldHandleStateChanges = Boolean(mapStateToProps);
	const wrapWithConnect = (WrappedComponent) => {
		if (false) {
			if (!(/* @__PURE__ */ isValidElementType(WrappedComponent)))
				throw new Error(
					`You must pass a component to the function returned by connect. Instead received ${stringifyComponent(WrappedComponent)}`,
				);
		}
		const wrappedComponentName =
			WrappedComponent.displayName || WrappedComponent.name || "Component";
		const displayName = `Connect(${wrappedComponentName})`;
		const selectorFactoryOptions = {
			shouldHandleStateChanges,
			displayName,
			wrappedComponentName,
			WrappedComponent,
			initMapStateToProps,
			initMapDispatchToProps,
			initMergeProps,
			areStatesEqual,
			areStatePropsEqual,
			areOwnPropsEqual,
			areMergedPropsEqual,
		};
		function ConnectFunction(props) {
			const [propsContext, reactReduxForwardedRef, wrapperProps] = React.useMemo(() => {
				const { reactReduxForwardedRef: reactReduxForwardedRef2, ...wrapperProps2 } = props;
				return [props.context, reactReduxForwardedRef2, wrapperProps2];
			}, [props]);
			const ContextToUse = React.useMemo(() => {
				let ResultContext = Context;
				if (propsContext?.Consumer) {
					if (false) {
						if (
							!(
								/* @__PURE__ */ isContextConsumer(
									/* @__PURE__ */ React.createElement(propsContext.Consumer, null),
								)
							)
						)
							throw new Error("You must pass a valid React context consumer as `props.context`");
					}
					ResultContext = propsContext;
				}
				return ResultContext;
			}, [propsContext, Context]);
			const contextValue = React.useContext(ContextToUse);
			const didStoreComeFromProps =
				Boolean(props.store) && Boolean(props.store.getState) && Boolean(props.store.dispatch);
			const didStoreComeFromContext = Boolean(contextValue) && Boolean(contextValue.store);
			if (false)
				throw new Error(
					`Could not find "store" in the context of "${displayName}". Either wrap the root component in a <Provider>, or pass a custom React context provider to <Provider> and the corresponding React context consumer to ${displayName} in connect options.`,
				);
			const store = didStoreComeFromProps ? props.store : contextValue.store;
			const getServerState = didStoreComeFromContext ? contextValue.getServerState : store.getState;
			const childPropsSelector = React.useMemo(() => {
				return finalPropsSelectorFactory(store.dispatch, selectorFactoryOptions);
			}, [store]);
			const [subscription, notifyNestedSubs] = React.useMemo(() => {
				if (!shouldHandleStateChanges) return NO_SUBSCRIPTION_ARRAY;
				const subscription2 = createSubscription(
					store,
					didStoreComeFromProps ? void 0 : contextValue.subscription,
				);
				return [subscription2, subscription2.notifyNestedSubs.bind(subscription2)];
			}, [store, didStoreComeFromProps, contextValue]);
			const overriddenContextValue = React.useMemo(() => {
				if (didStoreComeFromProps) return contextValue;
				return {
					...contextValue,
					subscription,
				};
			}, [didStoreComeFromProps, contextValue, subscription]);
			const lastChildProps = React.useRef(void 0);
			const lastWrapperProps = React.useRef(wrapperProps);
			const childPropsFromStoreUpdate = React.useRef(void 0);
			const renderIsScheduled = React.useRef(false);
			const isMounted = React.useRef(false);
			const latestSubscriptionCallbackError = React.useRef(void 0);
			useIsomorphicLayoutEffect(() => {
				isMounted.current = true;
				return () => {
					isMounted.current = false;
				};
			}, []);
			const actualChildPropsSelector = React.useMemo(() => {
				const selector = () => {
					if (childPropsFromStoreUpdate.current && wrapperProps === lastWrapperProps.current)
						return childPropsFromStoreUpdate.current;
					return childPropsSelector(store.getState(), wrapperProps);
				};
				return selector;
			}, [store, wrapperProps]);
			const subscribeForReact = React.useMemo(() => {
				const subscribe = (reactListener) => {
					if (!subscription) return () => {};
					return subscribeUpdates(
						shouldHandleStateChanges,
						store,
						subscription,
						childPropsSelector,
						lastWrapperProps,
						lastChildProps,
						renderIsScheduled,
						isMounted,
						childPropsFromStoreUpdate,
						notifyNestedSubs,
						reactListener,
						displayName,
					);
				};
				return subscribe;
			}, [subscription]);
			useIsomorphicLayoutEffectWithArgs(captureWrapperProps, [
				lastWrapperProps,
				lastChildProps,
				renderIsScheduled,
				wrapperProps,
				childPropsFromStoreUpdate,
				notifyNestedSubs,
			]);
			let actualChildProps;
			try {
				actualChildProps = React.useSyncExternalStore(
					subscribeForReact,
					actualChildPropsSelector,
					getServerState
						? () => childPropsSelector(getServerState(), wrapperProps)
						: actualChildPropsSelector,
				);
			} catch (err) {
				if (latestSubscriptionCallbackError.current)
					err.message += `
The error may be correlated with this previous error:
${latestSubscriptionCallbackError.current.stack}

`;
				throw err;
			}
			useIsomorphicLayoutEffect(() => {
				latestSubscriptionCallbackError.current = void 0;
				childPropsFromStoreUpdate.current = void 0;
				lastChildProps.current = actualChildProps;
			});
			const renderedWrappedComponent = React.useMemo(() => {
				const effectiveProps = { ...actualChildProps };
				if (forwardRef2) effectiveProps.ref = reactReduxForwardedRef;
				return /* @__PURE__ */ React.createElement(WrappedComponent, effectiveProps);
			}, [reactReduxForwardedRef, WrappedComponent, actualChildProps]);
			return React.useMemo(() => {
				if (shouldHandleStateChanges)
					return /* @__PURE__ */ React.createElement(
						ContextToUse.Provider,
						{ value: overriddenContextValue },
						renderedWrappedComponent,
					);
				return renderedWrappedComponent;
			}, [ContextToUse, renderedWrappedComponent, overriddenContextValue]);
		}
		const Connect = React.memo(ConnectFunction);
		Connect.WrappedComponent = WrappedComponent;
		Connect.displayName = ConnectFunction.displayName = displayName;
		if (forwardRef2) {
			const forwarded = React.forwardRef(function forwardConnectRef(props, ref) {
				return /* @__PURE__ */ React.createElement(Connect, {
					...props,
					reactReduxForwardedRef: ref,
				});
			});
			forwarded.displayName = displayName;
			forwarded.WrappedComponent = WrappedComponent;
			return /* @__PURE__ */ hoistNonReactStatics(forwarded, WrappedComponent);
		}
		return /* @__PURE__ */ hoistNonReactStatics(Connect, WrappedComponent);
	};
	return wrapWithConnect;
});
/** @line 582 */
(function Ue(
	e,
	t,
	n,
	{
		pure: r,
		areStatesEqual: o = pn,
		areOwnPropsEqual: s = V,
		areStatePropsEqual: u = V,
		areMergedPropsEqual: f = V,
		forwardRef: c = !1,
		context: l = w,
	} = {},
) {
	let p = l,
		y = Vt(e),
		E = jt(t),
		m = Ut(n),
		h = !!e;
	return (C) => {
		let _ = C.displayName || C.name || "Component",
			S = `Connect(${_})`,
			v = {
				shouldHandleStateChanges: h,
				displayName: S,
				wrappedComponentName: _,
				WrappedComponent: C,
				initMapStateToProps: y,
				initMapDispatchToProps: E,
				initMergeProps: m,
				areStatesEqual: o,
				areStatePropsEqual: u,
				areOwnPropsEqual: s,
				areMergedPropsEqual: f,
			};
		function g(T) {
			let [I, D, b] = i.useMemo(() => {
					let { reactReduxForwardedRef: R, ...G } = T;
					return [T.context, R, G];
				}, [T]),
				L = i.useMemo(() => {
					let R = p;
					return (I?.Consumer && (R = I), R);
				}, [I, p]),
				P = i.useContext(L),
				k = !!T.store && !!T.store.getState && !!T.store.dispatch,
				Ke = !!P && !!P.store,
				O = k ? T.store : P.store,
				le = Ke ? P.getServerState : O.getState,
				U = i.useMemo(() => Dt(O.dispatch, v), [O]),
				[M, pe] = i.useMemo(() => {
					if (!h) return cn;
					let R = He(O, k ? void 0 : P.subscription);
					return [R, R.notifyNestedSubs.bind(R)];
				}, [O, k, P]),
				de = i.useMemo(() => (k ? P : { ...P, subscription: M }), [k, P, M]),
				q = i.useRef(void 0),
				W = i.useRef(b),
				F = i.useRef(void 0),
				ye = i.useRef(!1),
				z = i.useRef(!1),
				B = i.useRef(void 0);
			H(
				() => (
					(z.current = !0),
					() => {
						z.current = !1;
					}
				),
				[],
			);
			let Ee = i.useMemo(
					() => () => (F.current && b === W.current ? F.current : U(O.getState(), b)),
					[O, b],
				),
				Ge = i.useMemo(() => (G) => (M ? ln(h, O, M, U, W, q, ye, z, F, pe, G, S) : () => {}), [M]);
			an(fn, [W, q, ye, b, F, pe]);
			let Y;
			try {
				Y = i.useSyncExternalStore(Ge, Ee, le ? () => U(le(), b) : Ee);
			} catch (R) {
				throw (
					B.current &&
						(R.message += `
The error may be correlated with this previous error:
${B.current.stack}

`),
					R
				);
			}
			H(() => {
				((B.current = void 0), (F.current = void 0), (q.current = Y));
			});
			let K = i.useMemo(() => {
				let R = { ...Y };
				return (c && (R.ref = D), i.createElement(C, R));
			}, [D, C, Y]);
			return i.useMemo(() => (h ? i.createElement(L.Provider, { value: de }, K) : K), [L, K, de]);
		}
		let N = i.memo(g);
		if (((N.WrappedComponent = C), (N.displayName = g.displayName = S), c)) {
			let T = i.forwardRef(function (D, b) {
				return i.createElement(N, { ...D, reactReduxForwardedRef: b });
			});
			return ((T.displayName = S), (T.WrappedComponent = C), se(T, C));
		}
		return se(N, C);
	};
});
/** @line 582 */
(function et(
	e,
	t,
	r,
	{
		pure: n,
		areStatesEqual: o = ee,
		areOwnPropsEqual: u = A,
		areStatePropsEqual: a = A,
		areMergedPropsEqual: c = A,
		forwardRef: s = !1,
		context: i = X,
	} = {},
) {
	let l = e
			? "function" == typeof e
				? C(e, "mapStateToProps")
				: T(e, "mapStateToProps")
			: E(() => ({})),
		f =
			t && "object" == typeof t
				? E((e) =>
						(function (e, t) {
							let r = {};
							for (let n in e) {
								let o = e[n];
								"function" == typeof o && (r[n] = (...e) => t(o(...e)));
							}
							return r;
						})(t, e),
					)
				: t
					? "function" == typeof t
						? C(t, "mapDispatchToProps")
						: T(t, "mapDispatchToProps")
					: E((e) => ({ dispatch: e })),
		p = r
			? "function" == typeof r
				? function (e, { displayName: t, areMergedPropsEqual: n }) {
						let o,
							u = !1;
						return function (e, t, a) {
							let c = r(e, t, a);
							return (u ? n(c, o) || (o = c) : ((u = !0), (o = c)), o);
						};
					}
				: T(r, "mergeProps")
			: () => R,
		d = !!e;
	return (e) => {
		let t = e.displayName || e.name || "Component",
			r = `Connect(${t})`,
			n = {
				shouldHandleStateChanges: d,
				displayName: r,
				wrappedComponentName: t,
				WrappedComponent: e,
				initMapStateToProps: l,
				initMapDispatchToProps: f,
				initMergeProps: p,
				areStatesEqual: o,
				areStatePropsEqual: a,
				areOwnPropsEqual: u,
				areMergedPropsEqual: c,
			};
		function m(t) {
			var r;
			let o,
				[u, a, c] = y.useMemo(() => {
					let { reactReduxForwardedRef: e, ...r } = t;
					return [t.context, e, r];
				}, [t]),
				l = y.useMemo(() => {
					let e = i;
					return (u?.Consumer && (e = u), e);
				}, [u, i]),
				f = y.useContext(l),
				p = !!t.store && !!t.store.getState && !!t.store.dispatch,
				m = !!f && !!f.store,
				b = p ? t.store : f.store,
				v = m ? f.getServerState : b.getState,
				h = y.useMemo(
					() =>
						(function (
							e,
							{ initMapStateToProps: t, initMapDispatchToProps: r, initMergeProps: n, ...o },
						) {
							return (function (
								e,
								t,
								r,
								n,
								{ areStatesEqual: o, areOwnPropsEqual: u, areStatePropsEqual: a },
							) {
								let c,
									s,
									i,
									l,
									f,
									p = !1;
								return function (y, d) {
									return p
										? (function (p, y) {
												let d = !u(y, s),
													m = !o(p, c, y, s);
												if (((c = p), (s = y), d && m))
													return (
														(i = e(c, s)), t.dependsOnOwnProps && (l = t(n, s)), (f = r(i, l, s))
													);
												if (d)
													return (
														e.dependsOnOwnProps && (i = e(c, s)),
														t.dependsOnOwnProps && (l = t(n, s)),
														(f = r(i, l, s))
													);
												if (m) {
													let t, n;
													return ((n = !a((t = e(c, s)), i)), (i = t), n && (f = r(i, l, s)), f);
												}
												return f;
											})(y, d)
										: ((i = e((c = y), (s = d))), (l = t(n, s)), (f = r(i, l, s)), (p = !0), f);
								};
							})(t(e, o), r(e, o), n(e, o), e, o);
						})(b.dispatch, n),
					[b],
				),
				[S, g] = y.useMemo(() => {
					if (!d) return Z;
					let e = k(b, p ? void 0 : f.subscription);
					return [e, e.notifyNestedSubs.bind(e)];
				}, [b, p, f]),
				w = y.useMemo(() => (p ? f : { ...f, subscription: S }), [p, f, S]),
				_ = y.useRef(void 0),
				O = y.useRef(c),
				j = y.useRef(void 0),
				P = y.useRef(!1),
				E = y.useRef(!1),
				x = y.useRef(void 0);
			M(
				() => (
					(E.current = !0),
					() => {
						E.current = !1;
					}
				),
				[],
			);
			let C = y.useMemo(
					() => () => (j.current && c === O.current ? j.current : h(b.getState(), c)),
					[b, c],
				),
				T = y.useMemo(
					() => (e) => {
						if (!S) return () => {};
						if (!d) return () => {};
						let t = !1,
							r = null,
							n = () => {
								let n, o;
								if (t || !E.current) return;
								let u = b.getState();
								try {
									n = h(u, O.current);
								} catch (e) {
									((o = e), (r = e));
								}
								(o || (r = null),
									n === _.current
										? P.current || g()
										: ((_.current = n), (j.current = n), (P.current = !0), e()));
							};
						return (
							(S.onStateChange = n),
							S.trySubscribe(),
							n(),
							() => {
								if (((t = !0), S.tryUnsubscribe(), (S.onStateChange = null), r)) throw r;
							}
						);
					},
					[S],
				);
			((r = [O, _, P, c, j, g]),
				M(
					() =>
						(function (e, t, r, n, o, u) {
							((e.current = n), (r.current = !1), o.current && ((o.current = null), u()));
						})(...r),
					void 0,
				));
			try {
				o = y.useSyncExternalStore(T, C, v ? () => h(v(), c) : C);
			} catch (e) {
				throw (
					x.current &&
						(e.message += `
The error may be correlated with this previous error:
${x.current.stack}

`),
					e
				);
			}
			M(() => {
				((x.current = void 0), (j.current = void 0), (_.current = o));
			});
			let R = y.useMemo(() => {
				let t = { ...o };
				return (s && (t.ref = a), y.createElement(e, t));
			}, [a, e, o]);
			return y.useMemo(() => (d ? y.createElement(l.Provider, { value: w }, R) : R), [l, R, w]);
		}
		let b = y.memo(m);
		if (((b.WrappedComponent = e), (b.displayName = m.displayName = r), s)) {
			let t = y.forwardRef(function (e, t) {
				return y.createElement(b, { ...e, reactReduxForwardedRef: t });
			});
			return ((t.displayName = r), (t.WrappedComponent = e), J(t, e));
		}
		return J(b, e);
	};
});
/** @line 594 */
(WrappedComponent) => {
	if (false) {
		if (!(/* @__PURE__ */ isValidElementType(WrappedComponent)))
			throw new Error(
				`You must pass a component to the function returned by connect. Instead received ${stringifyComponent(WrappedComponent)}`,
			);
	}
	const wrappedComponentName = WrappedComponent.displayName || WrappedComponent.name || "Component";
	const displayName = `Connect(${wrappedComponentName})`;
	const selectorFactoryOptions = {
		shouldHandleStateChanges,
		displayName,
		wrappedComponentName,
		WrappedComponent,
		initMapStateToProps,
		initMapDispatchToProps,
		initMergeProps,
		areStatesEqual,
		areStatePropsEqual,
		areOwnPropsEqual,
		areMergedPropsEqual,
	};
	function ConnectFunction(props) {
		const [propsContext, reactReduxForwardedRef, wrapperProps] = React.useMemo(() => {
			const { reactReduxForwardedRef: reactReduxForwardedRef2, ...wrapperProps2 } = props;
			return [props.context, reactReduxForwardedRef2, wrapperProps2];
		}, [props]);
		const ContextToUse = React.useMemo(() => {
			let ResultContext = Context;
			if (propsContext?.Consumer) {
				if (false) {
					if (
						!(
							/* @__PURE__ */ isContextConsumer(
								/* @__PURE__ */ React.createElement(propsContext.Consumer, null),
							)
						)
					)
						throw new Error("You must pass a valid React context consumer as `props.context`");
				}
				ResultContext = propsContext;
			}
			return ResultContext;
		}, [propsContext, Context]);
		const contextValue = React.useContext(ContextToUse);
		const didStoreComeFromProps =
			Boolean(props.store) && Boolean(props.store.getState) && Boolean(props.store.dispatch);
		const didStoreComeFromContext = Boolean(contextValue) && Boolean(contextValue.store);
		if (false)
			throw new Error(
				`Could not find "store" in the context of "${displayName}". Either wrap the root component in a <Provider>, or pass a custom React context provider to <Provider> and the corresponding React context consumer to ${displayName} in connect options.`,
			);
		const store = didStoreComeFromProps ? props.store : contextValue.store;
		const getServerState = didStoreComeFromContext ? contextValue.getServerState : store.getState;
		const childPropsSelector = React.useMemo(() => {
			return finalPropsSelectorFactory(store.dispatch, selectorFactoryOptions);
		}, [store]);
		const [subscription, notifyNestedSubs] = React.useMemo(() => {
			if (!shouldHandleStateChanges) return NO_SUBSCRIPTION_ARRAY;
			const subscription2 = createSubscription(
				store,
				didStoreComeFromProps ? void 0 : contextValue.subscription,
			);
			return [subscription2, subscription2.notifyNestedSubs.bind(subscription2)];
		}, [store, didStoreComeFromProps, contextValue]);
		const overriddenContextValue = React.useMemo(() => {
			if (didStoreComeFromProps) return contextValue;
			return {
				...contextValue,
				subscription,
			};
		}, [didStoreComeFromProps, contextValue, subscription]);
		const lastChildProps = React.useRef(void 0);
		const lastWrapperProps = React.useRef(wrapperProps);
		const childPropsFromStoreUpdate = React.useRef(void 0);
		const renderIsScheduled = React.useRef(false);
		const isMounted = React.useRef(false);
		const latestSubscriptionCallbackError = React.useRef(void 0);
		useIsomorphicLayoutEffect(() => {
			isMounted.current = true;
			return () => {
				isMounted.current = false;
			};
		}, []);
		const actualChildPropsSelector = React.useMemo(() => {
			const selector = () => {
				if (childPropsFromStoreUpdate.current && wrapperProps === lastWrapperProps.current)
					return childPropsFromStoreUpdate.current;
				return childPropsSelector(store.getState(), wrapperProps);
			};
			return selector;
		}, [store, wrapperProps]);
		const subscribeForReact = React.useMemo(() => {
			const subscribe = (reactListener) => {
				if (!subscription) return () => {};
				return subscribeUpdates(
					shouldHandleStateChanges,
					store,
					subscription,
					childPropsSelector,
					lastWrapperProps,
					lastChildProps,
					renderIsScheduled,
					isMounted,
					childPropsFromStoreUpdate,
					notifyNestedSubs,
					reactListener,
					displayName,
				);
			};
			return subscribe;
		}, [subscription]);
		useIsomorphicLayoutEffectWithArgs(captureWrapperProps, [
			lastWrapperProps,
			lastChildProps,
			renderIsScheduled,
			wrapperProps,
			childPropsFromStoreUpdate,
			notifyNestedSubs,
		]);
		let actualChildProps;
		try {
			actualChildProps = React.useSyncExternalStore(
				subscribeForReact,
				actualChildPropsSelector,
				getServerState
					? () => childPropsSelector(getServerState(), wrapperProps)
					: actualChildPropsSelector,
			);
		} catch (err) {
			if (latestSubscriptionCallbackError.current)
				err.message += `
The error may be correlated with this previous error:
${latestSubscriptionCallbackError.current.stack}

`;
			throw err;
		}
		useIsomorphicLayoutEffect(() => {
			latestSubscriptionCallbackError.current = void 0;
			childPropsFromStoreUpdate.current = void 0;
			lastChildProps.current = actualChildProps;
		});
		const renderedWrappedComponent = React.useMemo(() => {
			const effectiveProps = { ...actualChildProps };
			if (forwardRef2) effectiveProps.ref = reactReduxForwardedRef;
			return /* @__PURE__ */ React.createElement(WrappedComponent, effectiveProps);
		}, [reactReduxForwardedRef, WrappedComponent, actualChildProps]);
		return React.useMemo(() => {
			if (shouldHandleStateChanges)
				return /* @__PURE__ */ React.createElement(
					ContextToUse.Provider,
					{ value: overriddenContextValue },
					renderedWrappedComponent,
				);
			return renderedWrappedComponent;
		}, [ContextToUse, renderedWrappedComponent, overriddenContextValue]);
	}
	const Connect = React.memo(ConnectFunction);
	Connect.WrappedComponent = WrappedComponent;
	Connect.displayName = ConnectFunction.displayName = displayName;
	if (forwardRef2) {
		const forwarded = React.forwardRef(function forwardConnectRef(props, ref) {
			return /* @__PURE__ */ React.createElement(Connect, {
				...props,
				reactReduxForwardedRef: ref,
			});
		});
		forwarded.displayName = displayName;
		forwarded.WrappedComponent = WrappedComponent;
		return /* @__PURE__ */ hoistNonReactStatics(forwarded, WrappedComponent);
	}
	return /* @__PURE__ */ hoistNonReactStatics(Connect, WrappedComponent);
};
/** @line 594 */
(C) => {
	let _ = C.displayName || C.name || "Component",
		S = `Connect(${_})`,
		v = {
			shouldHandleStateChanges: h,
			displayName: S,
			wrappedComponentName: _,
			WrappedComponent: C,
			initMapStateToProps: y,
			initMapDispatchToProps: E,
			initMergeProps: m,
			areStatesEqual: o,
			areStatePropsEqual: u,
			areOwnPropsEqual: s,
			areMergedPropsEqual: f,
		};
	function g(T) {
		let [I, D, b] = i.useMemo(() => {
				let { reactReduxForwardedRef: R, ...G } = T;
				return [T.context, R, G];
			}, [T]),
			L = i.useMemo(() => {
				let R = p;
				return (I?.Consumer && (R = I), R);
			}, [I, p]),
			P = i.useContext(L),
			k = !!T.store && !!T.store.getState && !!T.store.dispatch,
			Ke = !!P && !!P.store,
			O = k ? T.store : P.store,
			le = Ke ? P.getServerState : O.getState,
			U = i.useMemo(() => Dt(O.dispatch, v), [O]),
			[M, pe] = i.useMemo(() => {
				if (!h) return cn;
				let R = He(O, k ? void 0 : P.subscription);
				return [R, R.notifyNestedSubs.bind(R)];
			}, [O, k, P]),
			de = i.useMemo(() => (k ? P : { ...P, subscription: M }), [k, P, M]),
			q = i.useRef(void 0),
			W = i.useRef(b),
			F = i.useRef(void 0),
			ye = i.useRef(!1),
			z = i.useRef(!1),
			B = i.useRef(void 0);
		H(
			() => (
				(z.current = !0),
				() => {
					z.current = !1;
				}
			),
			[],
		);
		let Ee = i.useMemo(
				() => () => (F.current && b === W.current ? F.current : U(O.getState(), b)),
				[O, b],
			),
			Ge = i.useMemo(() => (G) => (M ? ln(h, O, M, U, W, q, ye, z, F, pe, G, S) : () => {}), [M]);
		an(fn, [W, q, ye, b, F, pe]);
		let Y;
		try {
			Y = i.useSyncExternalStore(Ge, Ee, le ? () => U(le(), b) : Ee);
		} catch (R) {
			throw (
				B.current &&
					(R.message += `
The error may be correlated with this previous error:
${B.current.stack}

`),
				R
			);
		}
		H(() => {
			((B.current = void 0), (F.current = void 0), (q.current = Y));
		});
		let K = i.useMemo(() => {
			let R = { ...Y };
			return (c && (R.ref = D), i.createElement(C, R));
		}, [D, C, Y]);
		return i.useMemo(() => (h ? i.createElement(L.Provider, { value: de }, K) : K), [L, K, de]);
	}
	let N = i.memo(g);
	if (((N.WrappedComponent = C), (N.displayName = g.displayName = S), c)) {
		let T = i.forwardRef(function (D, b) {
			return i.createElement(N, { ...D, reactReduxForwardedRef: b });
		});
		return ((T.displayName = S), (T.WrappedComponent = C), se(T, C));
	}
	return se(N, C);
};
/** @line 594 */
(e) => {
	let t = e.displayName || e.name || "Component",
		r = `Connect(${t})`,
		n = {
			shouldHandleStateChanges: d,
			displayName: r,
			wrappedComponentName: t,
			WrappedComponent: e,
			initMapStateToProps: l,
			initMapDispatchToProps: f,
			initMergeProps: p,
			areStatesEqual: o,
			areStatePropsEqual: a,
			areOwnPropsEqual: u,
			areMergedPropsEqual: c,
		};
	function m(t) {
		var r;
		let o,
			[u, a, c] = y.useMemo(() => {
				let { reactReduxForwardedRef: e, ...r } = t;
				return [t.context, e, r];
			}, [t]),
			l = y.useMemo(() => {
				let e = i;
				return (u?.Consumer && (e = u), e);
			}, [u, i]),
			f = y.useContext(l),
			p = !!t.store && !!t.store.getState && !!t.store.dispatch,
			m = !!f && !!f.store,
			b = p ? t.store : f.store,
			v = m ? f.getServerState : b.getState,
			h = y.useMemo(
				() =>
					(function (
						e,
						{ initMapStateToProps: t, initMapDispatchToProps: r, initMergeProps: n, ...o },
					) {
						return (function (
							e,
							t,
							r,
							n,
							{ areStatesEqual: o, areOwnPropsEqual: u, areStatePropsEqual: a },
						) {
							let c,
								s,
								i,
								l,
								f,
								p = !1;
							return function (y, d) {
								return p
									? (function (p, y) {
											let d = !u(y, s),
												m = !o(p, c, y, s);
											if (((c = p), (s = y), d && m))
												return (
													(i = e(c, s)), t.dependsOnOwnProps && (l = t(n, s)), (f = r(i, l, s))
												);
											if (d)
												return (
													e.dependsOnOwnProps && (i = e(c, s)),
													t.dependsOnOwnProps && (l = t(n, s)),
													(f = r(i, l, s))
												);
											if (m) {
												let t, n;
												return ((n = !a((t = e(c, s)), i)), (i = t), n && (f = r(i, l, s)), f);
											}
											return f;
										})(y, d)
									: ((i = e((c = y), (s = d))), (l = t(n, s)), (f = r(i, l, s)), (p = !0), f);
							};
						})(t(e, o), r(e, o), n(e, o), e, o);
					})(b.dispatch, n),
				[b],
			),
			[S, g] = y.useMemo(() => {
				if (!d) return Z;
				let e = k(b, p ? void 0 : f.subscription);
				return [e, e.notifyNestedSubs.bind(e)];
			}, [b, p, f]),
			w = y.useMemo(() => (p ? f : { ...f, subscription: S }), [p, f, S]),
			_ = y.useRef(void 0),
			O = y.useRef(c),
			j = y.useRef(void 0),
			P = y.useRef(!1),
			E = y.useRef(!1),
			x = y.useRef(void 0);
		M(
			() => (
				(E.current = !0),
				() => {
					E.current = !1;
				}
			),
			[],
		);
		let C = y.useMemo(
				() => () => (j.current && c === O.current ? j.current : h(b.getState(), c)),
				[b, c],
			),
			T = y.useMemo(
				() => (e) => {
					if (!S) return () => {};
					if (!d) return () => {};
					let t = !1,
						r = null,
						n = () => {
							let n, o;
							if (t || !E.current) return;
							let u = b.getState();
							try {
								n = h(u, O.current);
							} catch (e) {
								((o = e), (r = e));
							}
							(o || (r = null),
								n === _.current
									? P.current || g()
									: ((_.current = n), (j.current = n), (P.current = !0), e()));
						};
					return (
						(S.onStateChange = n),
						S.trySubscribe(),
						n(),
						() => {
							if (((t = !0), S.tryUnsubscribe(), (S.onStateChange = null), r)) throw r;
						}
					);
				},
				[S],
			);
		((r = [O, _, P, c, j, g]),
			M(
				() =>
					(function (e, t, r, n, o, u) {
						((e.current = n), (r.current = !1), o.current && ((o.current = null), u()));
					})(...r),
				void 0,
			));
		try {
			o = y.useSyncExternalStore(T, C, v ? () => h(v(), c) : C);
		} catch (e) {
			throw (
				x.current &&
					(e.message += `
The error may be correlated with this previous error:
${x.current.stack}

`),
				e
			);
		}
		M(() => {
			((x.current = void 0), (j.current = void 0), (_.current = o));
		});
		let R = y.useMemo(() => {
			let t = { ...o };
			return (s && (t.ref = a), y.createElement(e, t));
		}, [a, e, o]);
		return y.useMemo(() => (d ? y.createElement(l.Provider, { value: w }, R) : R), [l, R, w]);
	}
	let b = y.memo(m);
	if (((b.WrappedComponent = e), (b.displayName = m.displayName = r), s)) {
		let t = y.forwardRef(function (e, t) {
			return y.createElement(b, { ...e, reactReduxForwardedRef: t });
		});
		return ((t.displayName = r), (t.WrappedComponent = e), J(t, e));
	}
	return J(b, e);
};
/** @line 613 */
(function ConnectFunction(props) {
	const [propsContext, reactReduxForwardedRef, wrapperProps] = React.useMemo(() => {
		const { reactReduxForwardedRef: reactReduxForwardedRef2, ...wrapperProps2 } = props;
		return [props.context, reactReduxForwardedRef2, wrapperProps2];
	}, [props]);
	const ContextToUse = React.useMemo(() => {
		let ResultContext = Context;
		if (propsContext?.Consumer) {
			if (false) {
				if (
					!(
						/* @__PURE__ */ isContextConsumer(
							/* @__PURE__ */ React.createElement(propsContext.Consumer, null),
						)
					)
				)
					throw new Error("You must pass a valid React context consumer as `props.context`");
			}
			ResultContext = propsContext;
		}
		return ResultContext;
	}, [propsContext, Context]);
	const contextValue = React.useContext(ContextToUse);
	const didStoreComeFromProps =
		Boolean(props.store) && Boolean(props.store.getState) && Boolean(props.store.dispatch);
	const didStoreComeFromContext = Boolean(contextValue) && Boolean(contextValue.store);
	if (false)
		throw new Error(
			`Could not find "store" in the context of "${displayName}". Either wrap the root component in a <Provider>, or pass a custom React context provider to <Provider> and the corresponding React context consumer to ${displayName} in connect options.`,
		);
	const store = didStoreComeFromProps ? props.store : contextValue.store;
	const getServerState = didStoreComeFromContext ? contextValue.getServerState : store.getState;
	const childPropsSelector = React.useMemo(() => {
		return finalPropsSelectorFactory(store.dispatch, selectorFactoryOptions);
	}, [store]);
	const [subscription, notifyNestedSubs] = React.useMemo(() => {
		if (!shouldHandleStateChanges) return NO_SUBSCRIPTION_ARRAY;
		const subscription2 = createSubscription(
			store,
			didStoreComeFromProps ? void 0 : contextValue.subscription,
		);
		return [subscription2, subscription2.notifyNestedSubs.bind(subscription2)];
	}, [store, didStoreComeFromProps, contextValue]);
	const overriddenContextValue = React.useMemo(() => {
		if (didStoreComeFromProps) return contextValue;
		return {
			...contextValue,
			subscription,
		};
	}, [didStoreComeFromProps, contextValue, subscription]);
	const lastChildProps = React.useRef(void 0);
	const lastWrapperProps = React.useRef(wrapperProps);
	const childPropsFromStoreUpdate = React.useRef(void 0);
	const renderIsScheduled = React.useRef(false);
	const isMounted = React.useRef(false);
	const latestSubscriptionCallbackError = React.useRef(void 0);
	useIsomorphicLayoutEffect(() => {
		isMounted.current = true;
		return () => {
			isMounted.current = false;
		};
	}, []);
	const actualChildPropsSelector = React.useMemo(() => {
		const selector = () => {
			if (childPropsFromStoreUpdate.current && wrapperProps === lastWrapperProps.current)
				return childPropsFromStoreUpdate.current;
			return childPropsSelector(store.getState(), wrapperProps);
		};
		return selector;
	}, [store, wrapperProps]);
	const subscribeForReact = React.useMemo(() => {
		const subscribe = (reactListener) => {
			if (!subscription) return () => {};
			return subscribeUpdates(
				shouldHandleStateChanges,
				store,
				subscription,
				childPropsSelector,
				lastWrapperProps,
				lastChildProps,
				renderIsScheduled,
				isMounted,
				childPropsFromStoreUpdate,
				notifyNestedSubs,
				reactListener,
				displayName,
			);
		};
		return subscribe;
	}, [subscription]);
	useIsomorphicLayoutEffectWithArgs(captureWrapperProps, [
		lastWrapperProps,
		lastChildProps,
		renderIsScheduled,
		wrapperProps,
		childPropsFromStoreUpdate,
		notifyNestedSubs,
	]);
	let actualChildProps;
	try {
		actualChildProps = React.useSyncExternalStore(
			subscribeForReact,
			actualChildPropsSelector,
			getServerState
				? () => childPropsSelector(getServerState(), wrapperProps)
				: actualChildPropsSelector,
		);
	} catch (err) {
		if (latestSubscriptionCallbackError.current)
			err.message += `
The error may be correlated with this previous error:
${latestSubscriptionCallbackError.current.stack}

`;
		throw err;
	}
	useIsomorphicLayoutEffect(() => {
		latestSubscriptionCallbackError.current = void 0;
		childPropsFromStoreUpdate.current = void 0;
		lastChildProps.current = actualChildProps;
	});
	const renderedWrappedComponent = React.useMemo(() => {
		const effectiveProps = { ...actualChildProps };
		if (forwardRef2) effectiveProps.ref = reactReduxForwardedRef;
		return /* @__PURE__ */ React.createElement(WrappedComponent, effectiveProps);
	}, [reactReduxForwardedRef, WrappedComponent, actualChildProps]);
	return React.useMemo(() => {
		if (shouldHandleStateChanges)
			return /* @__PURE__ */ React.createElement(
				ContextToUse.Provider,
				{ value: overriddenContextValue },
				renderedWrappedComponent,
			);
		return renderedWrappedComponent;
	}, [ContextToUse, renderedWrappedComponent, overriddenContextValue]);
});
/** @line 613 */
(function g(T) {
	let [I, D, b] = i.useMemo(() => {
			let { reactReduxForwardedRef: R, ...G } = T;
			return [T.context, R, G];
		}, [T]),
		L = i.useMemo(() => {
			let R = p;
			return (I?.Consumer && (R = I), R);
		}, [I, p]),
		P = i.useContext(L),
		k = !!T.store && !!T.store.getState && !!T.store.dispatch,
		Ke = !!P && !!P.store,
		O = k ? T.store : P.store,
		le = Ke ? P.getServerState : O.getState,
		U = i.useMemo(() => Dt(O.dispatch, v), [O]),
		[M, pe] = i.useMemo(() => {
			if (!h) return cn;
			let R = He(O, k ? void 0 : P.subscription);
			return [R, R.notifyNestedSubs.bind(R)];
		}, [O, k, P]),
		de = i.useMemo(() => (k ? P : { ...P, subscription: M }), [k, P, M]),
		q = i.useRef(void 0),
		W = i.useRef(b),
		F = i.useRef(void 0),
		ye = i.useRef(!1),
		z = i.useRef(!1),
		B = i.useRef(void 0);
	H(
		() => (
			(z.current = !0),
			() => {
				z.current = !1;
			}
		),
		[],
	);
	let Ee = i.useMemo(
			() => () => (F.current && b === W.current ? F.current : U(O.getState(), b)),
			[O, b],
		),
		Ge = i.useMemo(() => (G) => (M ? ln(h, O, M, U, W, q, ye, z, F, pe, G, S) : () => {}), [M]);
	an(fn, [W, q, ye, b, F, pe]);
	let Y;
	try {
		Y = i.useSyncExternalStore(Ge, Ee, le ? () => U(le(), b) : Ee);
	} catch (R) {
		throw (
			B.current &&
				(R.message += `
The error may be correlated with this previous error:
${B.current.stack}

`),
			R
		);
	}
	H(() => {
		((B.current = void 0), (F.current = void 0), (q.current = Y));
	});
	let K = i.useMemo(() => {
		let R = { ...Y };
		return (c && (R.ref = D), i.createElement(C, R));
	}, [D, C, Y]);
	return i.useMemo(() => (h ? i.createElement(L.Provider, { value: de }, K) : K), [L, K, de]);
});
/** @line 613 */
(function m(t) {
	var r;
	let o,
		[u, a, c] = y.useMemo(() => {
			let { reactReduxForwardedRef: e, ...r } = t;
			return [t.context, e, r];
		}, [t]),
		l = y.useMemo(() => {
			let e = i;
			return (u?.Consumer && (e = u), e);
		}, [u, i]),
		f = y.useContext(l),
		p = !!t.store && !!t.store.getState && !!t.store.dispatch,
		m = !!f && !!f.store,
		b = p ? t.store : f.store,
		v = m ? f.getServerState : b.getState,
		h = y.useMemo(
			() =>
				(function (
					e,
					{ initMapStateToProps: t, initMapDispatchToProps: r, initMergeProps: n, ...o },
				) {
					return (function (
						e,
						t,
						r,
						n,
						{ areStatesEqual: o, areOwnPropsEqual: u, areStatePropsEqual: a },
					) {
						let c,
							s,
							i,
							l,
							f,
							p = !1;
						return function (y, d) {
							return p
								? (function (p, y) {
										let d = !u(y, s),
											m = !o(p, c, y, s);
										if (((c = p), (s = y), d && m))
											return (
												(i = e(c, s)), t.dependsOnOwnProps && (l = t(n, s)), (f = r(i, l, s))
											);
										if (d)
											return (
												e.dependsOnOwnProps && (i = e(c, s)),
												t.dependsOnOwnProps && (l = t(n, s)),
												(f = r(i, l, s))
											);
										if (m) {
											let t, n;
											return ((n = !a((t = e(c, s)), i)), (i = t), n && (f = r(i, l, s)), f);
										}
										return f;
									})(y, d)
								: ((i = e((c = y), (s = d))), (l = t(n, s)), (f = r(i, l, s)), (p = !0), f);
						};
					})(t(e, o), r(e, o), n(e, o), e, o);
				})(b.dispatch, n),
			[b],
		),
		[S, g] = y.useMemo(() => {
			if (!d) return Z;
			let e = k(b, p ? void 0 : f.subscription);
			return [e, e.notifyNestedSubs.bind(e)];
		}, [b, p, f]),
		w = y.useMemo(() => (p ? f : { ...f, subscription: S }), [p, f, S]),
		_ = y.useRef(void 0),
		O = y.useRef(c),
		j = y.useRef(void 0),
		P = y.useRef(!1),
		E = y.useRef(!1),
		x = y.useRef(void 0);
	M(
		() => (
			(E.current = !0),
			() => {
				E.current = !1;
			}
		),
		[],
	);
	let C = y.useMemo(
			() => () => (j.current && c === O.current ? j.current : h(b.getState(), c)),
			[b, c],
		),
		T = y.useMemo(
			() => (e) => {
				if (!S) return () => {};
				if (!d) return () => {};
				let t = !1,
					r = null,
					n = () => {
						let n, o;
						if (t || !E.current) return;
						let u = b.getState();
						try {
							n = h(u, O.current);
						} catch (e) {
							((o = e), (r = e));
						}
						(o || (r = null),
							n === _.current
								? P.current || g()
								: ((_.current = n), (j.current = n), (P.current = !0), e()));
					};
				return (
					(S.onStateChange = n),
					S.trySubscribe(),
					n(),
					() => {
						if (((t = !0), S.tryUnsubscribe(), (S.onStateChange = null), r)) throw r;
					}
				);
			},
			[S],
		);
	((r = [O, _, P, c, j, g]),
		M(
			() =>
				(function (e, t, r, n, o, u) {
					((e.current = n), (r.current = !1), o.current && ((o.current = null), u()));
				})(...r),
			void 0,
		));
	try {
		o = y.useSyncExternalStore(T, C, v ? () => h(v(), c) : C);
	} catch (e) {
		throw (
			x.current &&
				(e.message += `
The error may be correlated with this previous error:
${x.current.stack}

`),
			e
		);
	}
	M(() => {
		((x.current = void 0), (j.current = void 0), (_.current = o));
	});
	let R = y.useMemo(() => {
		let t = { ...o };
		return (s && (t.ref = a), y.createElement(e, t));
	}, [a, e, o]);
	return y.useMemo(() => (d ? y.createElement(l.Provider, { value: w }, R) : R), [l, R, w]);
});
/** @line 622 */
() => {
	let ResultContext = Context;
	if (propsContext?.Consumer) {
		if (false) {
			if (
				!(
					/* @__PURE__ */ isContextConsumer(
						/* @__PURE__ */ React.createElement(propsContext.Consumer, null),
					)
				)
			)
				throw new Error("You must pass a valid React context consumer as `props.context`");
		}
		ResultContext = propsContext;
	}
	return ResultContext;
};
/** @line 641 */
() => {
	if (!shouldHandleStateChanges) return NO_SUBSCRIPTION_ARRAY;
	const subscription2 = createSubscription(
		store,
		didStoreComeFromProps ? void 0 : contextValue.subscription,
	);
	return [subscription2, subscription2.notifyNestedSubs.bind(subscription2)];
};
/** @line 676 */
() => {
	const selector = () => {
		if (childPropsFromStoreUpdate.current && wrapperProps === lastWrapperProps.current)
			return childPropsFromStoreUpdate.current;
		return childPropsSelector(store.getState(), wrapperProps);
	};
	return selector;
};
/** @line 683 */
() => {
	const subscribe = (reactListener) => {
		if (!subscription) return () => {};
		return subscribeUpdates(
			shouldHandleStateChanges,
			store,
			subscription,
			childPropsSelector,
			lastWrapperProps,
			lastChildProps,
			renderIsScheduled,
			isMounted,
			childPropsFromStoreUpdate,
			notifyNestedSubs,
			reactListener,
			displayName,
		);
	};
	return subscribe;
};
/** @line 684 */
(e) => {
	if (!S) return () => {};
	if (!d) return () => {};
	let t = !1,
		r = null,
		n = () => {
			let n, o;
			if (t || !E.current) return;
			let u = b.getState();
			try {
				n = h(u, O.current);
			} catch (e) {
				((o = e), (r = e));
			}
			(o || (r = null),
				n === _.current
					? P.current || g()
					: ((_.current = n), (j.current = n), (P.current = !0), e()));
		};
	return (
		(S.onStateChange = n),
		S.trySubscribe(),
		n(),
		() => {
			if (((t = !0), S.tryUnsubscribe(), (S.onStateChange = null), r)) throw r;
		}
	);
};
/** @line 768 */
(function Provider(providerProps) {
	if (false) {
		if (typeof useIsomorphicLayoutEffect !== "function")
			throw new Error(
				'The React Redux `<Provider>` component requires React hooks that are not available in a React Server Component. This usually means you are rendering `<Provider>` in a Server Component. Add the `"use client"` directive to the top of the file that renders `<Provider>` (or a parent that ends up rendering it) so it is treated as a Client Component. See https://react.dev/reference/rsc/use-client for more information.',
			);
	}
	const { children, context, serverState, store } = providerProps;
	const contextValue = React.useMemo(() => {
		const subscription = createSubscription(store);
		const baseContextValue = {
			store,
			subscription,
			getServerState: serverState != null ? () => serverState : void 0,
		};
		if (true) return baseContextValue;
		else {
			const { identityFunctionCheck = "once", stabilityCheck = "once" } = providerProps;
			return /* @__PURE__ */ Object.assign(baseContextValue, {
				stabilityCheck,
				identityFunctionCheck,
			});
		}
	}, [store, serverState]);
	const previousState = React.useMemo(() => store.getState(), [store]);
	useIsomorphicLayoutEffect(() => {
		const { subscription } = contextValue;
		subscription.onStateChange = subscription.notifyNestedSubs;
		subscription.trySubscribe();
		if (previousState !== store.getState()) subscription.notifyNestedSubs();
		return () => {
			subscription.tryUnsubscribe();
			subscription.onStateChange = void 0;
		};
	}, [contextValue, previousState]);
	const Context = context || ReactReduxContext;
	return /* @__PURE__ */ React.createElement(Context.Provider, { value: contextValue }, children);
});
/** @line 768 */
(function En(e) {
	let { children: t, context: n, serverState: r, store: o } = e,
		s = i.useMemo(() => {
			let c = He(o);
			return { store: o, subscription: c, getServerState: r != null ? () => r : void 0 };
		}, [o, r]),
		u = i.useMemo(() => o.getState(), [o]);
	return (
		H(() => {
			let { subscription: c } = s;
			return (
				(c.onStateChange = c.notifyNestedSubs),
				c.trySubscribe(),
				u !== o.getState() && c.notifyNestedSubs(),
				() => {
					(c.tryUnsubscribe(), (c.onStateChange = void 0));
				}
			);
		}, [s, u]),
		i.createElement((n || w).Provider, { value: s }, t)
	);
});
/** @line 768 */
(function eo(e) {
	let { children: t, context: r, serverState: n, store: o } = e,
		u = y.useMemo(() => {
			let e = k(o);
			return { store: o, subscription: e, getServerState: null != n ? () => n : void 0 };
		}, [o, n]),
		a = y.useMemo(() => o.getState(), [o]);
	return (
		M(() => {
			let { subscription: e } = u;
			return (
				(e.onStateChange = e.notifyNestedSubs),
				e.trySubscribe(),
				a !== o.getState() && e.notifyNestedSubs(),
				() => {
					(e.tryUnsubscribe(), (e.onStateChange = void 0));
				}
			);
		}, [u, a]),
		y.createElement((r || X).Provider, { value: u }, t)
	);
});
/** @line 773 */
() => {
	const subscription = createSubscription(store);
	const baseContextValue = {
		store,
		subscription,
		getServerState: serverState != null ? () => serverState : void 0,
	};
	if (true) return baseContextValue;
	else {
		const { identityFunctionCheck = "once", stabilityCheck = "once" } = providerProps;
		return /* @__PURE__ */ Object.assign(baseContextValue, {
			stabilityCheck,
			identityFunctionCheck,
		});
	}
};
/** @line 790 */
() => {
	const { subscription } = contextValue;
	subscription.onStateChange = subscription.notifyNestedSubs;
	subscription.trySubscribe();
	if (previousState !== store.getState()) subscription.notifyNestedSubs();
	return () => {
		subscription.tryUnsubscribe();
		subscription.onStateChange = void 0;
	};
};
/** @line 790 */
() => {
	let { subscription: c } = s;
	return (
		(c.onStateChange = c.notifyNestedSubs),
		c.trySubscribe(),
		u !== o.getState() && c.notifyNestedSubs(),
		() => {
			(c.tryUnsubscribe(), (c.onStateChange = void 0));
		}
	);
};
/** @line 844 */
(function createStoreHook(context = ReactReduxContext) {
	const useReduxContext$2 =
		context === ReactReduxContext ? useReduxContext : createReduxContextHook(context);
	const useStore2 = () => {
		const { store } = useReduxContext$2();
		return store;
	};
	Object.assign(useStore2, { withTypes: () => useStore2 });
	return useStore2;
});
/** @line 844 */
(function ae(e = w) {
	let t = e === w ? qe : ie(e),
		n = () => {
			let { store: r } = t();
			return r;
		};
	return (Object.assign(n, { withTypes: () => n }), n);
});
/** @line 877 */
(function createDispatchHook(context = ReactReduxContext) {
	const useStore$1 = context === ReactReduxContext ? useStore : createStoreHook(context);
	const useDispatch2 = () => {
		return useStore$1().dispatch;
	};
	Object.assign(useDispatch2, { withTypes: () => useDispatch2 });
	return useDispatch2;
});
/** @line 877 */
(function ze(e = w) {
	let t = e === w ? We : ae(e),
		n = () => t().dispatch;
	return (Object.assign(n, { withTypes: () => n }), n);
});
/** @line 970 */
(function createSnapshotFunctions(cache, selector, equalityFn, getState, getServerState) {
	let hasMemo = false;
	let memoizedState;
	let memoizedSelection;
	const select = (state) => {
		if (hasMemo && Object.is(memoizedState, state)) return memoizedSelection;
		const selection = selector(state);
		const previous = hasMemo ? memoizedSelection : cache.value;
		memoizedState = state;
		if ((hasMemo || cache.hasValue) && equalityFn(previous, selection))
			memoizedSelection = previous;
		else memoizedSelection = selection;
		hasMemo = true;
		cache.hasValue = true;
		cache.value = memoizedSelection;
		return memoizedSelection;
	};
	return {
		selector,
		equalityFn,
		getState,
		getServerState,
		getSnapshot: () => select(getState()),
		getServerSnapshot: () => select((getServerState || getState)()),
	};
});
/** @line 970 */
(function Rn(e, t, n, r, o) {
	let s = !1,
		u,
		f,
		c = (l) => {
			if (s && Object.is(u, l)) return f;
			let p = t(l),
				y = s ? f : e.value;
			return (
				(u = l),
				(s || e.hasValue) && n(y, p) ? (f = y) : (f = p),
				(s = !0),
				(e.hasValue = !0),
				(e.value = f),
				f
			);
		};
	return {
		selector: t,
		equalityFn: n,
		getState: r,
		getServerState: o,
		getSnapshot: () => c(r()),
		getServerSnapshot: () => c((o || r)()),
	};
});
/** @line 974 */
(state) => {
	if (hasMemo && Object.is(memoizedState, state)) return memoizedSelection;
	const selection = selector(state);
	const previous = hasMemo ? memoizedSelection : cache.value;
	memoizedState = state;
	if ((hasMemo || cache.hasValue) && equalityFn(previous, selection)) memoizedSelection = previous;
	else memoizedSelection = selection;
	hasMemo = true;
	cache.hasValue = true;
	cache.value = memoizedSelection;
	return memoizedSelection;
};
/** @line 974 */
(l) => {
	if (s && Object.is(u, l)) return f;
	let p = t(l),
		y = s ? f : e.value;
	return (
		(u = l),
		(s || e.hasValue) && n(y, p) ? (f = y) : (f = p),
		(s = !0),
		(e.hasValue = !0),
		(e.value = f),
		f
	);
};
/** @line 974 */
(o) => {
	if (u && Object.is(t, o)) return r;
	let a = e(o),
		c = u ? r : s.value;
	return (
		(t = o),
		(r = (u || s.hasValue) && n(c, a) ? c : a),
		(u = !0),
		(s.hasValue = !0),
		(s.value = r),
		r
	);
};
/** @line 1001 */
(function createSelectorHook(context = ReactReduxContext) {
	const useReduxContext$1 =
		context === ReactReduxContext ? useReduxContext : createReduxContextHook(context);
	const useSelector2 = (selector, equalityFnOrOptions = EMPTY_OPTIONS) => {
		const equalityFn =
			typeof equalityFnOrOptions === "function"
				? equalityFnOrOptions
				: equalityFnOrOptions.equalityFn === void 0
					? refEquality
					: equalityFnOrOptions.equalityFn;
		if (false) {
			if (!selector) throw new Error(`You must pass a selector to useSelector`);
			if (typeof selector !== "function")
				throw new Error(`You must pass a function as a selector to useSelector`);
			if (typeof equalityFn !== "function")
				throw new Error(`You must pass a function as an equality function to useSelector`);
		}
		const reduxContext = useReduxContext$1();
		const { store, subscription, getServerState } = reduxContext;
		let wrappedSelector = selector;
		if (false)
			wrappedSelector = useDevModeCheckedSelector(
				selector,
				equalityFn,
				equalityFnOrOptions,
				reduxContext,
			);
		const cacheRef = React.useRef(null);
		if (cacheRef.current === null)
			cacheRef.current = {
				hasValue: false,
				value: void 0,
				snapshot: null,
			};
		const cache = cacheRef.current;
		let snapshot = cache.snapshot;
		if (
			snapshot === null ||
			snapshot.selector !== wrappedSelector ||
			snapshot.equalityFn !== equalityFn ||
			snapshot.getState !== store.getState ||
			snapshot.getServerState !== getServerState
		) {
			snapshot = createSnapshotFunctions(
				cache,
				wrappedSelector,
				equalityFn,
				store.getState,
				getServerState,
			);
			cache.snapshot = snapshot;
		}
		const selectedState = React.useSyncExternalStore(
			subscription.addNestedSub,
			snapshot.getSnapshot,
			snapshot.getServerSnapshot,
		);
		React.useDebugValue(selectedState);
		return selectedState;
	};
	Object.assign(useSelector2, { withTypes: () => useSelector2 });
	return useSelector2;
});
/** @line 1001 */
(function Be(e = w) {
	let t = e === w ? qe : ie(e),
		n = (r, o = Sn) => {
			let s = typeof o == "function" ? o : o.equalityFn === void 0 ? hn : o.equalityFn,
				u = t(),
				{ store: f, subscription: c, getServerState: l } = u,
				p = r,
				y = i.useRef(null);
			y.current === null && (y.current = { hasValue: !1, value: void 0, snapshot: null });
			let E = y.current,
				m = E.snapshot;
			(m === null ||
				m.selector !== p ||
				m.equalityFn !== s ||
				m.getState !== f.getState ||
				m.getServerState !== l) &&
				((m = Rn(E, p, s, f.getState, l)), (E.snapshot = m));
			let h = i.useSyncExternalStore(c.addNestedSub, m.getSnapshot, m.getServerSnapshot);
			return (i.useDebugValue(h), h);
		};
	return (Object.assign(n, { withTypes: () => n }), n);
});
/** @line 1001 */
(function ey(e = X) {
	let t = e === X ? ea : eu(e),
		r = (e, r = ep) => {
			let n = "function" == typeof r ? r : void 0 === r.equalityFn ? ef : r.equalityFn,
				{ store: o, subscription: u, getServerState: a } = t(),
				c = y.useRef(null);
			null === c.current && (c.current = { hasValue: !1, value: void 0, snapshot: null });
			let s = c.current,
				i = s.snapshot;
			if (
				null === i ||
				i.selector !== e ||
				i.equalityFn !== n ||
				i.getState !== o.getState ||
				i.getServerState !== a
			) {
				var l;
				let t, r, u, c;
				((l = o.getState),
					(u = !1),
					(c = (o) => {
						if (u && Object.is(t, o)) return r;
						let a = e(o),
							c = u ? r : s.value;
						return (
							(t = o),
							(r = (u || s.hasValue) && n(c, a) ? c : a),
							(u = !0),
							(s.hasValue = !0),
							(s.value = r),
							r
						);
					}),
					(s.snapshot = i =
						{
							selector: e,
							equalityFn: n,
							getState: l,
							getServerState: a,
							getSnapshot: () => c(l()),
							getServerSnapshot: () => c((a || l)()),
						}));
			}
			let f = y.useSyncExternalStore(u.addNestedSub, i.getSnapshot, i.getServerSnapshot);
			return (y.useDebugValue(f), f);
		};
	return (Object.assign(r, { withTypes: () => r }), r);
});
/** @line 1003 */
(selector, equalityFnOrOptions = EMPTY_OPTIONS) => {
	const equalityFn =
		typeof equalityFnOrOptions === "function"
			? equalityFnOrOptions
			: equalityFnOrOptions.equalityFn === void 0
				? refEquality
				: equalityFnOrOptions.equalityFn;
	if (false) {
		if (!selector) throw new Error(`You must pass a selector to useSelector`);
		if (typeof selector !== "function")
			throw new Error(`You must pass a function as a selector to useSelector`);
		if (typeof equalityFn !== "function")
			throw new Error(`You must pass a function as an equality function to useSelector`);
	}
	const reduxContext = useReduxContext$1();
	const { store, subscription, getServerState } = reduxContext;
	let wrappedSelector = selector;
	if (false)
		wrappedSelector = useDevModeCheckedSelector(
			selector,
			equalityFn,
			equalityFnOrOptions,
			reduxContext,
		);
	const cacheRef = React.useRef(null);
	if (cacheRef.current === null)
		cacheRef.current = {
			hasValue: false,
			value: void 0,
			snapshot: null,
		};
	const cache = cacheRef.current;
	let snapshot = cache.snapshot;
	if (
		snapshot === null ||
		snapshot.selector !== wrappedSelector ||
		snapshot.equalityFn !== equalityFn ||
		snapshot.getState !== store.getState ||
		snapshot.getServerState !== getServerState
	) {
		snapshot = createSnapshotFunctions(
			cache,
			wrappedSelector,
			equalityFn,
			store.getState,
			getServerState,
		);
		cache.snapshot = snapshot;
	}
	const selectedState = React.useSyncExternalStore(
		subscription.addNestedSub,
		snapshot.getSnapshot,
		snapshot.getServerSnapshot,
	);
	React.useDebugValue(selectedState);
	return selectedState;
};
/** @line 1003 */
(r, o = Sn) => {
	let s = typeof o == "function" ? o : o.equalityFn === void 0 ? hn : o.equalityFn,
		u = t(),
		{ store: f, subscription: c, getServerState: l } = u,
		p = r,
		y = i.useRef(null);
	y.current === null && (y.current = { hasValue: !1, value: void 0, snapshot: null });
	let E = y.current,
		m = E.snapshot;
	(m === null ||
		m.selector !== p ||
		m.equalityFn !== s ||
		m.getState !== f.getState ||
		m.getServerState !== l) &&
		((m = Rn(E, p, s, f.getState, l)), (E.snapshot = m));
	let h = i.useSyncExternalStore(c.addNestedSub, m.getSnapshot, m.getServerSnapshot);
	return (i.useDebugValue(h), h);
};
/** @line 1003 */
(e, r = ep) => {
	let n = "function" == typeof r ? r : void 0 === r.equalityFn ? ef : r.equalityFn,
		{ store: o, subscription: u, getServerState: a } = t(),
		c = y.useRef(null);
	null === c.current && (c.current = { hasValue: !1, value: void 0, snapshot: null });
	let s = c.current,
		i = s.snapshot;
	if (
		null === i ||
		i.selector !== e ||
		i.equalityFn !== n ||
		i.getState !== o.getState ||
		i.getServerState !== a
	) {
		var l;
		let t, r, u, c;
		((l = o.getState),
			(u = !1),
			(c = (o) => {
				if (u && Object.is(t, o)) return r;
				let a = e(o),
					c = u ? r : s.value;
				return (
					(t = o),
					(r = (u || s.hasValue) && n(c, a) ? c : a),
					(u = !0),
					(s.hasValue = !0),
					(s.value = r),
					r
				);
			}),
			(s.snapshot = i =
				{
					selector: e,
					equalityFn: n,
					getState: l,
					getServerState: a,
					getSnapshot: () => c(l()),
					getServerSnapshot: () => c((a || l)()),
				}));
	}
	let f = y.useSyncExternalStore(u.addNestedSub, i.getSnapshot, i.getServerSnapshot);
	return (y.useDebugValue(f), f);
};
