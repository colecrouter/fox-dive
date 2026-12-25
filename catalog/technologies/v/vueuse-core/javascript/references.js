// Reference data only. Adapted from readable and minified builds, with isolated function wrappers and formatting.
// See REFERENCES-LICENSE.txt for upstream notices.
/**
 * @package @vueuse/core
 * @version 15.1.0
 * @source https://unpkg.com/@vueuse/core@15.1.0/dist/index.js
 * @license MIT
 */
/** @line 5 */
(function computedAsync(evaluationCallback, initialState, optionsOrRef) {
	var _globalThis$reportErr;
	let options;
	if (isRef(optionsOrRef)) options = { evaluating: optionsOrRef };
	else options = optionsOrRef || {};
	const {
		lazy = false,
		flush = "sync",
		evaluating = void 0,
		shallow = true,
		onError = (_globalThis$reportErr = globalThis.reportError) !== null &&
		_globalThis$reportErr !== void 0
			? _globalThis$reportErr
			: noop,
	} = options;
	const started = shallowRef(!lazy);
	const current = shallow ? shallowRef(initialState) : ref(initialState);
	let counter = 0;
	watchEffect(
		async (onInvalidate) => {
			if (!started.value) return;
			counter++;
			const counterAtBeginning = counter;
			let hasFinished = false;
			if (evaluating)
				Promise.resolve().then(() => {
					evaluating.value = true;
				});
			try {
				const result = await evaluationCallback((cancelCallback) => {
					onInvalidate(() => {
						if (evaluating) evaluating.value = false;
						if (!hasFinished) cancelCallback();
					});
				});
				if (counterAtBeginning === counter) current.value = result;
			} catch (e) {
				onError(e);
			} finally {
				if (evaluating && counterAtBeginning === counter) evaluating.value = false;
				hasFinished = true;
			}
		},
		{ flush },
	);
	if (lazy)
		return computed2(() => {
			started.value = true;
			return current.value;
		});
	else return current;
});
/** @line 5 */
(function ss(e, t, n) {
	var r;
	let o;
	z(n) ? (o = { evaluating: n }) : (o = n || {});
	let {
			lazy: i = !1,
			flush: s = "sync",
			evaluating: l = void 0,
			shallow: a = !0,
			onError: c = (r = globalThis.reportError) !== null && r !== void 0 ? r : X,
		} = o,
		u = b(!i),
		f = a ? b(t) : J(t),
		d = 0;
	return (
		Me(
			async (p) => {
				if (!u.value) return;
				d++;
				let h = d,
					y = !1;
				l &&
					Promise.resolve().then(() => {
						l.value = !0;
					});
				try {
					let m = await e((E) => {
						p(() => {
							(l && (l.value = !1), y || E());
						});
					});
					h === d && (f.value = m);
				} catch (m) {
					c(m);
				} finally {
					(l && h === d && (l.value = !1), (y = !0));
				}
			},
			{ flush: s },
		),
		i ? C(() => ((u.value = !0), f.value)) : f
	);
});
/** @line 5 */
(function rT(e, t, n) {
	var l;
	let {
			lazy: r = !1,
			flush: a = "sync",
			evaluating: i,
			shallow: u = !0,
			onError: o = null != (l = globalThis.reportError) ? l : nY,
		} = eZ(n) ? { evaluating: n } : n || {},
		s = e1(!r),
		c = u ? e1(t) : e0(t),
		v = 0;
	return (tS(
		async (t) => {
			if (!s.value) return;
			let n = ++v,
				l = !1;
			i &&
				Promise.resolve().then(() => {
					i.value = !0;
				});
			try {
				let r = await e((e) => {
					t(() => {
						(i && (i.value = !1), l || e());
					});
				});
				n === v && (c.value = r);
			} catch (e) {
				o(e);
			} finally {
				(i && n === v && (i.value = !1), (l = !0));
			}
		},
		{ flush: a },
	),
	r)
		? t3(() => ((s.value = !0), c.value))
		: c;
});
/** @line 14 */
async (onInvalidate) => {
	if (!started.value) return;
	counter++;
	const counterAtBeginning = counter;
	let hasFinished = false;
	if (evaluating)
		Promise.resolve().then(() => {
			evaluating.value = true;
		});
	try {
		const result = await evaluationCallback((cancelCallback) => {
			onInvalidate(() => {
				if (evaluating) evaluating.value = false;
				if (!hasFinished) cancelCallback();
			});
		});
		if (counterAtBeginning === counter) current.value = result;
	} catch (e) {
		onError(e);
	} finally {
		if (evaluating && counterAtBeginning === counter) evaluating.value = false;
		hasFinished = true;
	}
};
/** @line 14 */
async (p) => {
	if (!u.value) return;
	d++;
	let h = d,
		y = !1;
	l &&
		Promise.resolve().then(() => {
			l.value = !0;
		});
	try {
		let m = await e((E) => {
			p(() => {
				(l && (l.value = !1), y || E());
			});
		});
		h === d && (f.value = m);
	} catch (m) {
		c(m);
	} finally {
		(l && h === d && (l.value = !1), (y = !0));
	}
};
/** @line 14 */
async (t) => {
	if (!s.value) return;
	let n = ++v,
		l = !1;
	i &&
		Promise.resolve().then(() => {
			i.value = !0;
		});
	try {
		let r = await e((e) => {
			t(() => {
				(i && (i.value = !1), l || e());
			});
		});
		n === v && (c.value = r);
	} catch (e) {
		o(e);
	} finally {
		(i && n === v && (i.value = !1), (l = !0));
	}
};
/** @line 46 */
(function computedInject(key, options, defaultSource, treatDefaultAsFactory) {
	let source = inject(key);
	if (defaultSource) source = inject(key, defaultSource);
	if (treatDefaultAsFactory) source = inject(key, defaultSource, treatDefaultAsFactory);
	if (typeof options === "function") return computed2((oldValue) => options(source, oldValue));
	else
		return computed2({
			get: (oldValue) => options.get(source, oldValue),
			set: options.set,
		});
});
/** @line 46 */
(function Mc(e, t, n, r) {
	let o = dt(e);
	return (
		n && (o = dt(e, n)),
		r && (o = dt(e, n, r)),
		typeof t == "function" ? C((i) => t(o, i)) : C({ get: (i) => t.get(o, i), set: t.set })
	);
});
/** @line 46 */
(function rA(e, t, n, l) {
	let r = tw(e);
	return (n && (r = tw(e, n)), l && (r = tw(e, n, l)), "function" == typeof t)
		? t3((e) => t(r, e))
		: t3({ get: (e) => t.get(r, e), set: t.set });
});
/** @line 65 */
(function createReusableTemplate(options = {}) {
	const { inheritAttrs = true, name = "ReusableTemplate" } = options;
	const render = shallowRef();
	const define = defineComponent({
		name: `${name}.define`,
		setup(_, { slots }) {
			return () => {
				render.value = slots.default;
			};
		},
	});
	const reuse = defineComponent({
		inheritAttrs,
		name: `${name}.reuse`,
		props: options.props,
		setup(props, { attrs, slots }) {
			return () => {
				var _render$value;
				if (!render.value && true)
					throw new Error("[VueUse] Failed to find the definition of reusable template");
				const vnode =
					(_render$value = render.value) === null || _render$value === void 0
						? void 0
						: _render$value.call(render, {
								...(options.props == null ? keysToCamelKebabCase(attrs) : props),
								$slots: slots,
							});
				return inheritAttrs && (vnode === null || vnode === void 0 ? void 0 : vnode.length) === 1
					? vnode[0]
					: vnode;
			};
		},
	});
	return makeDestructurable(
		{
			define,
			reuse,
		},
		[define, reuse],
	);
});
/** @line 65 */
(function Ic(e = {}) {
	let { inheritAttrs: t = !0, name: n = "ReusableTemplate" } = e,
		r = b(),
		o = Zt({
			name: `${n}.define`,
			setup(s, { slots: l }) {
				return () => {
					r.value = l.default;
				};
			},
		}),
		i = Zt({
			inheritAttrs: t,
			name: `${n}.reuse`,
			props: e.props,
			setup(s, { attrs: l, slots: a }) {
				return () => {
					var c;
					if (!r.value)
						throw new Error("[VueUse] Failed to find the definition of reusable template");
					let u =
						(c = r.value) === null || c === void 0
							? void 0
							: c.call(r, { ...(e.props == null ? $c(l) : s), $slots: a });
					return t && u?.length === 1 ? u[0] : u;
				};
			},
		});
	return co({ define: o, reuse: i }, [o, i]);
});
/** @line 65 */
(function rP(e = {}) {
	let { inheritAttrs: t = !0, name: n = "ReusableTemplate" } = e,
		l = e1(),
		r = tA({
			name: `${n}.define`,
			setup:
				(e, { slots: t }) =>
				() => {
					l.value = t.default;
				},
		}),
		a = tA({
			inheritAttrs: t,
			name: `${n}.reuse`,
			props: e.props,
			setup:
				(n, { attrs: r, slots: a }) =>
				() => {
					var i;
					if (!l.value) throw Error("[VueUse] Failed to find the definition of reusable template");
					let u =
						null == (i = l.value)
							? void 0
							: i.call(l, {
									...(null == e.props
										? (function (e) {
												let t = {};
												for (let n in e) t[lo(n)] = e[n];
												return t;
											})(r)
										: n),
									$slots: a,
								});
					return t && (null == u ? void 0 : u.length) === 1 ? u[0] : u;
				},
		});
	return lp({ define: r, reuse: a }, [r, a]);
});
/** @line 80 */
({
	method(props, { attrs, slots }) {
		return () => {
			var _render$value;
			if (!render.value && true)
				throw new Error("[VueUse] Failed to find the definition of reusable template");
			const vnode =
				(_render$value = render.value) === null || _render$value === void 0
					? void 0
					: _render$value.call(render, {
							...(options.props == null ? keysToCamelKebabCase(attrs) : props),
							$slots: slots,
						});
			return inheritAttrs && (vnode === null || vnode === void 0 ? void 0 : vnode.length) === 1
				? vnode[0]
				: vnode;
		};
	},
});
/** @line 80 */
({
	method(s, { attrs: l, slots: a }) {
		return () => {
			var c;
			if (!r.value) throw new Error("[VueUse] Failed to find the definition of reusable template");
			let u =
				(c = r.value) === null || c === void 0
					? void 0
					: c.call(r, { ...(e.props == null ? $c(l) : s), $slots: a });
			return t && u?.length === 1 ? u[0] : u;
		};
	},
});
/** @line 81 */
() => {
	var _render$value;
	if (!render.value && true)
		throw new Error("[VueUse] Failed to find the definition of reusable template");
	const vnode =
		(_render$value = render.value) === null || _render$value === void 0
			? void 0
			: _render$value.call(render, {
					...(options.props == null ? keysToCamelKebabCase(attrs) : props),
					$slots: slots,
				});
	return inheritAttrs && (vnode === null || vnode === void 0 ? void 0 : vnode.length) === 1
		? vnode[0]
		: vnode;
};
/** @line 81 */
() => {
	var c;
	if (!r.value) throw new Error("[VueUse] Failed to find the definition of reusable template");
	let u =
		(c = r.value) === null || c === void 0
			? void 0
			: c.call(r, { ...(e.props == null ? $c(l) : s), $slots: a });
	return t && u?.length === 1 ? u[0] : u;
};
/** @line 81 */
() => {
	var i;
	if (!l.value) throw Error("[VueUse] Failed to find the definition of reusable template");
	let u =
		null == (i = l.value)
			? void 0
			: i.call(l, {
					...(null == e.props
						? (function (e) {
								let t = {};
								for (let n in e) t[lo(n)] = e[n];
								return t;
							})(r)
						: n),
					$slots: a,
				});
	return t && (null == u ? void 0 : u.length) === 1 ? u[0] : u;
};
/** @line 110 */
(function createTemplatePromise(options = {}) {
	let index = 0;
	const instances = ref([]);
	function create(...args) {
		const props = shallowReactive({
			key: index++,
			args,
			promise: void 0,
			resolve: () => {},
			reject: () => {},
			isResolving: false,
			options,
		});
		instances.value.push(props);
		props.promise = new Promise((_resolve, _reject) => {
			props.resolve = (v) => {
				props.isResolving = true;
				return _resolve(v);
			};
			props.reject = _reject;
		}).finally(() => {
			props.promise = void 0;
			const index2 = instances.value.indexOf(props);
			if (index2 !== -1) instances.value.splice(index2, 1);
		});
		return props.promise;
	}
	function start(...args) {
		if (options.singleton && instances.value.length > 0) return instances.value[0].promise;
		return create(...args);
	}
	const component = defineComponent((_, { slots }) => {
		const renderList = () =>
			instances.value.map((props) => {
				var _slots$default;
				return h(
					Fragment,
					{ key: props.key },
					(_slots$default = slots.default) === null || _slots$default === void 0
						? void 0
						: _slots$default.call(slots, props),
				);
			});
		if (options.transition) return () => h(TransitionGroup, options.transition, renderList);
		return renderList;
	});
	component.start = start;
	return component;
});
/** @line 110 */
(function Fc(e = {}) {
	let t = 0,
		n = J([]);
	function r(...s) {
		let l = at({
			key: t++,
			args: s,
			promise: void 0,
			resolve: () => {},
			reject: () => {},
			isResolving: !1,
			options: e,
		});
		return (
			n.value.push(l),
			(l.promise = new Promise((a, c) => {
				((l.resolve = (u) => ((l.isResolving = !0), a(u))), (l.reject = c));
			}).finally(() => {
				l.promise = void 0;
				let a = n.value.indexOf(l);
				a !== -1 && n.value.splice(a, 1);
			})),
			l.promise
		);
	}
	function o(...s) {
		return e.singleton && n.value.length > 0 ? n.value[0].promise : r(...s);
	}
	let i = Zt((s, { slots: l }) => {
		let a = () =>
			n.value.map((c) => {
				var u;
				return Bn(
					We,
					{ key: c.key },
					(u = l.default) === null || u === void 0 ? void 0 : u.call(l, c),
				);
			});
		return e.transition ? () => Bn(ki, e.transition, a) : a;
	});
	return ((i.start = o), i);
});
/** @line 110 */
(function (...l) {
	let r = ez({
		key: t++,
		args: l,
		promise: void 0,
		resolve: () => {},
		reject: () => {},
		isResolving: !1,
		options: e,
	});
	return (
		n.value.push(r),
		(r.promise = new Promise((e, t) => {
			((r.resolve = (t) => ((r.isResolving = !0), e(t))), (r.reject = t));
		}).finally(() => {
			r.promise = void 0;
			let e = n.value.indexOf(r);
			-1 !== e && n.value.splice(e, 1);
		})),
		r.promise
	);
});
/** @line 113 */
(function create(...args) {
	const props = shallowReactive({
		key: index++,
		args,
		promise: void 0,
		resolve: () => {},
		reject: () => {},
		isResolving: false,
		options,
	});
	instances.value.push(props);
	props.promise = new Promise((_resolve, _reject) => {
		props.resolve = (v) => {
			props.isResolving = true;
			return _resolve(v);
		};
		props.reject = _reject;
	}).finally(() => {
		props.promise = void 0;
		const index2 = instances.value.indexOf(props);
		if (index2 !== -1) instances.value.splice(index2, 1);
	});
	return props.promise;
});
/** @line 113 */
(function r(...s) {
	let l = at({
		key: t++,
		args: s,
		promise: void 0,
		resolve: () => {},
		reject: () => {},
		isResolving: !1,
		options: e,
	});
	return (
		n.value.push(l),
		(l.promise = new Promise((a, c) => {
			((l.resolve = (u) => ((l.isResolving = !0), a(u))), (l.reject = c));
		}).finally(() => {
			l.promise = void 0;
			let a = n.value.indexOf(l);
			a !== -1 && n.value.splice(a, 1);
		})),
		l.promise
	);
});
/** @line 130 */
() => {
	props.promise = void 0;
	const index2 = instances.value.indexOf(props);
	if (index2 !== -1) instances.value.splice(index2, 1);
};
/** @line 130 */
() => {
	l.promise = void 0;
	let a = n.value.indexOf(l);
	a !== -1 && n.value.splice(a, 1);
};
/** @line 130 */
() => {
	r.promise = void 0;
	let e = n.value.indexOf(r);
	-1 !== e && n.value.splice(e, 1);
};
/** @line 137 */
(function (...l) {
	return e.singleton && n.value.length > 0
		? n.value[0].promise
		: (function (...l) {
				let r = ez({
					key: t++,
					args: l,
					promise: void 0,
					resolve: () => {},
					reject: () => {},
					isResolving: !1,
					options: e,
				});
				return (
					n.value.push(r),
					(r.promise = new Promise((e, t) => {
						((r.resolve = (t) => ((r.isResolving = !0), e(t))), (r.reject = t));
					}).finally(() => {
						r.promise = void 0;
						let e = n.value.indexOf(r);
						-1 !== e && n.value.splice(e, 1);
					})),
					r.promise
				);
			})(...l);
});
/** @line 141 */
(_, { slots }) => {
	const renderList = () =>
		instances.value.map((props) => {
			var _slots$default;
			return h(
				Fragment,
				{ key: props.key },
				(_slots$default = slots.default) === null || _slots$default === void 0
					? void 0
					: _slots$default.call(slots, props),
			);
		});
	if (options.transition) return () => h(TransitionGroup, options.transition, renderList);
	return renderList;
};
/** @line 141 */
(s, { slots: l }) => {
	let a = () =>
		n.value.map((c) => {
			var u;
			return Bn(
				We,
				{ key: c.key },
				(u = l.default) === null || u === void 0 ? void 0 : u.call(l, c),
			);
		});
	return e.transition ? () => Bn(ki, e.transition, a) : a;
};
/** @line 142 */
() =>
	instances.value.map((props) => {
		var _slots$default;
		return h(
			Fragment,
			{ key: props.key },
			(_slots$default = slots.default) === null || _slots$default === void 0
				? void 0
				: _slots$default.call(slots, props),
		);
	});
/** @line 142 */
() =>
	n.value.map((e) => {
		var t;
		return t4(tU, { key: e.key }, null == (t = l.default) ? void 0 : t.call(l, e));
	});
/** @line 142 */
(props) => {
	var _slots$default;
	return h(
		Fragment,
		{ key: props.key },
		(_slots$default = slots.default) === null || _slots$default === void 0
			? void 0
			: _slots$default.call(slots, props),
	);
};
/** @line 142 */
(e) => {
	var t;
	return t4(tU, { key: e.key }, null == (t = l.default) ? void 0 : t.call(l, e));
};
/** @line 175 */
(function unrefElement(elRef) {
	var _$el;
	const plain = toValue(elRef);
	return (_$el = plain === null || plain === void 0 ? void 0 : plain.$el) !== null &&
		_$el !== void 0
		? _$el
		: plain;
});
/** @line 175 */
(function B(e) {
	var t;
	let n = g(e);
	return (t = n?.$el) !== null && t !== void 0 ? t : n;
});
/** @line 175 */
(function rj(e) {
	var t;
	let n = e4(e);
	return null != (t = null == n ? void 0 : n.$el) ? t : n;
});
/** @line 181 */
(function useEventListener(...args) {
	const register = (el, event, listener, options) => {
		el.addEventListener(event, listener, options);
		return () => el.removeEventListener(event, listener, options);
	};
	const firstParamTargets = computed2(() => {
		const test = toArray(toValue(args[0])).filter((e) => e != null);
		return test.every((e) => typeof e !== "string") ? test : void 0;
	});
	return watchImmediate(
		() => {
			var _firstParamTargets$va, _firstParamTargets$va2;
			return [
				(_firstParamTargets$va =
					(_firstParamTargets$va2 = firstParamTargets.value) === null ||
					_firstParamTargets$va2 === void 0
						? void 0
						: _firstParamTargets$va2.map((e) => unrefElement(e))) !== null &&
				_firstParamTargets$va !== void 0
					? _firstParamTargets$va
					: [defaultWindow].filter((e) => e != null),
				toArray(toValue(firstParamTargets.value ? args[1] : args[0])),
				toArray(unref(firstParamTargets.value ? args[2] : args[1])),
				toValue(firstParamTargets.value ? args[3] : args[2]),
			];
		},
		([raw_targets, raw_events, raw_listeners, raw_options], _, onCleanup) => {
			if (
				!(raw_targets === null || raw_targets === void 0 ? void 0 : raw_targets.length) ||
				!(raw_events === null || raw_events === void 0 ? void 0 : raw_events.length) ||
				!(raw_listeners === null || raw_listeners === void 0 ? void 0 : raw_listeners.length)
			)
				return;
			const optionsClone = isObject2(raw_options) ? { ...raw_options } : raw_options;
			const cleanups = raw_targets.flatMap((el) =>
				raw_events.flatMap((event) =>
					raw_listeners.map((listener) => register(el, event, listener, optionsClone)),
				),
			);
			onCleanup(() => {
				cleanups.forEach((fn) => fn());
			});
		},
		{ flush: "post" },
	);
});
/** @line 181 */
(function A(...e) {
	let t = (r, o, i, s) => (r.addEventListener(o, i, s), () => r.removeEventListener(o, i, s)),
		n = C(() => {
			let r = ze(g(e[0])).filter((o) => o != null);
			return r.every((o) => typeof o != "string") ? r : void 0;
		});
	return or(
		() => {
			var r, o;
			return [
				(r = (o = n.value) === null || o === void 0 ? void 0 : o.map((i) => B(i))) !== null &&
				r !== void 0
					? r
					: [$].filter((i) => i != null),
				ze(g(n.value ? e[1] : e[0])),
				ze(Ee(n.value ? e[2] : e[1])),
				g(n.value ? e[3] : e[2]),
			];
		},
		([r, o, i, s], l, a) => {
			if (!r?.length || !o?.length || !i?.length) return;
			let c = kt(s) ? { ...s } : s,
				u = r.flatMap((f) => o.flatMap((d) => i.map((p) => t(f, d, p, c))));
			a(() => {
				u.forEach((f) => f());
			});
		},
		{ flush: "post" },
	);
});
/** @line 181 */
(function rN(...e) {
	let t = t3(() => {
		let t = ll(e4(e[0])).filter((e) => null != e);
		return t.every((e) => "string" != typeof e) ? t : void 0;
	});
	return rb(
		() => {
			var n, l;
			return [
				null != (n = null == (l = t.value) ? void 0 : l.map((e) => rj(e)))
					? n
					: [rR].filter((e) => null != e),
				ll(e4(t.value ? e[1] : e[0])),
				ll(e3(t.value ? e[2] : e[1])),
				e4(t.value ? e[3] : e[2]),
			];
		},
		([e, t, n, l], r, a) => {
			if (
				!(null == e ? void 0 : e.length) ||
				!(null == t ? void 0 : t.length) ||
				!(null == n ? void 0 : n.length)
			)
				return;
			let i = nU(l) ? { ...l } : l,
				u = e.flatMap((e) =>
					t.flatMap((t) =>
						n.map((n) => (e.addEventListener(t, n, i), () => e.removeEventListener(t, n, i))),
					),
				);
			a(() => {
				u.forEach((e) => e());
			});
		},
		{ flush: "post" },
	);
});
/** @line 181 */
(e) =>
	t.flatMap((t) =>
		n.map((n) => (e.addEventListener(t, n, i), () => e.removeEventListener(t, n, i))),
	);
/** @line 186 */
() => {
	const test = toArray(toValue(args[0])).filter((e) => e != null);
	return test.every((e) => typeof e !== "string") ? test : void 0;
};
/** @line 186 */
() => {
	let r = ze(g(e[0])).filter((o) => o != null);
	return r.every((o) => typeof o != "string") ? r : void 0;
};
/** @line 186 */
() => {
	let t = ll(e4(e[0])).filter((e) => null != e);
	return t.every((e) => "string" != typeof e) ? t : void 0;
};
/** @line 190 */
() => {
	var _firstParamTargets$va, _firstParamTargets$va2;
	return [
		(_firstParamTargets$va =
			(_firstParamTargets$va2 = firstParamTargets.value) === null ||
			_firstParamTargets$va2 === void 0
				? void 0
				: _firstParamTargets$va2.map((e) => unrefElement(e))) !== null &&
		_firstParamTargets$va !== void 0
			? _firstParamTargets$va
			: [defaultWindow].filter((e) => e != null),
		toArray(toValue(firstParamTargets.value ? args[1] : args[0])),
		toArray(unref(firstParamTargets.value ? args[2] : args[1])),
		toValue(firstParamTargets.value ? args[3] : args[2]),
	];
};
/** @line 190 */
() => {
	var n, l;
	return [
		null != (n = null == (l = t.value) ? void 0 : l.map((e) => rj(e)))
			? n
			: [rR].filter((e) => null != e),
		ll(e4(t.value ? e[1] : e[0])),
		ll(e3(t.value ? e[2] : e[1])),
		e4(t.value ? e[3] : e[2]),
	];
};
/** @line 198 */
([raw_targets, raw_events, raw_listeners, raw_options], _, onCleanup) => {
	if (
		!(raw_targets === null || raw_targets === void 0 ? void 0 : raw_targets.length) ||
		!(raw_events === null || raw_events === void 0 ? void 0 : raw_events.length) ||
		!(raw_listeners === null || raw_listeners === void 0 ? void 0 : raw_listeners.length)
	)
		return;
	const optionsClone = isObject2(raw_options) ? { ...raw_options } : raw_options;
	const cleanups = raw_targets.flatMap((el) =>
		raw_events.flatMap((event) =>
			raw_listeners.map((listener) => register(el, event, listener, optionsClone)),
		),
	);
	onCleanup(() => {
		cleanups.forEach((fn) => fn());
	});
};
/** @line 198 */
([r, o, i, s], l, a) => {
	if (!r?.length || !o?.length || !i?.length) return;
	let c = kt(s) ? { ...s } : s,
		u = r.flatMap((f) => o.flatMap((d) => i.map((p) => t(f, d, p, c))));
	a(() => {
		u.forEach((f) => f());
	});
};
/** @line 198 */
([e, t, n, l], r, a) => {
	if (
		!(null == e ? void 0 : e.length) ||
		!(null == t ? void 0 : t.length) ||
		!(null == n ? void 0 : n.length)
	)
		return;
	let i = nU(l) ? { ...l } : l,
		u = e.flatMap((e) =>
			t.flatMap((t) =>
				n.map((n) => (e.addEventListener(t, n, i), () => e.removeEventListener(t, n, i))),
			),
		);
	a(() => {
		u.forEach((e) => e());
	});
};
/** @line 209 */
(function onClickOutside(target, handler, options = {}) {
	const {
		window: window2 = defaultWindow,
		ignore = [],
		capture = true,
		detectIframe = false,
		controls = false,
	} = options;
	if (!window2)
		return controls
			? {
					stop: noop,
					cancel: noop,
					trigger: noop,
				}
			: noop;
	if (isIOS && !_iOSWorkaround) {
		_iOSWorkaround = true;
		const listenerOptions = { passive: true };
		Array.from(window2.document.body.children).forEach((el) =>
			el.addEventListener("click", noop, listenerOptions),
		);
		window2.document.documentElement.addEventListener("click", noop, listenerOptions);
	}
	let shouldListen = true;
	const shouldIgnore = (event) => {
		return toValue(ignore).some((target2) => {
			if (typeof target2 === "string")
				return Array.from(window2.document.querySelectorAll(target2)).some(
					(el) => el === event.target || event.composedPath().includes(el),
				);
			else {
				const el = unrefElement(target2);
				return el && (event.target === el || event.composedPath().includes(el));
			}
		});
	};
	function hasMultipleRoots(target2) {
		const vm = toValue(target2);
		return vm && vm.$.subTree.shapeFlag === 16;
	}
	function checkMultipleRoots(target2, event) {
		const vm = toValue(target2);
		const children = vm.$.subTree && vm.$.subTree.children;
		if (children == null || !Array.isArray(children)) return false;
		return children.some(
			(child) => child.el === event.target || event.composedPath().includes(child.el),
		);
	}
	const listener = (event) => {
		const el = unrefElement(target);
		if (event.target == null) return;
		if (!(el instanceof Element) && hasMultipleRoots(target) && checkMultipleRoots(target, event))
			return;
		if (!el || el === event.target || event.composedPath().includes(el)) return;
		if ("detail" in event && event.detail === 0) shouldListen = !shouldIgnore(event);
		if (!shouldListen) {
			shouldListen = true;
			return;
		}
		handler(event);
	};
	let isProcessingClick = false;
	const cleanup2 = [
		useEventListener(
			window2,
			"click",
			(event) => {
				if (!isProcessingClick) {
					isProcessingClick = true;
					setTimeout(() => {
						isProcessingClick = false;
					}, 0);
					listener(event);
				}
			},
			{
				passive: true,
				capture,
			},
		),
		useEventListener(
			window2,
			"pointerdown",
			(e) => {
				const el = unrefElement(target);
				shouldListen = !shouldIgnore(e) && !!(el && !e.composedPath().includes(el));
			},
			{ passive: true },
		),
		detectIframe &&
			useEventListener(
				window2,
				"blur",
				(event) => {
					setTimeout(() => {
						const el = unrefElement(target);
						let activeEl = window2.document.activeElement;
						while (activeEl === null || activeEl === void 0 ? void 0 : activeEl.shadowRoot)
							activeEl = activeEl.shadowRoot.activeElement;
						if (
							(activeEl === null || activeEl === void 0 ? void 0 : activeEl.tagName) === "IFRAME" &&
							!(el === null || el === void 0 ? void 0 : el.contains(window2.document.activeElement))
						)
							handler(event);
					}, 0);
				},
				{ passive: true },
			),
	].filter(Boolean);
	const stop2 = () => cleanup2.forEach((fn) => fn());
	if (controls)
		return {
			stop: stop2,
			cancel: () => {
				shouldListen = false;
			},
			trigger: (event) => {
				shouldListen = true;
				listener(event);
				shouldListen = false;
			},
		};
	return stop2;
});
/** @line 209 */
(function Uc(e, t, n = {}) {
	let {
		window: r = $,
		ignore: o = [],
		capture: i = !0,
		detectIframe: s = !1,
		controls: l = !1,
	} = n;
	if (!r) return l ? { stop: X, cancel: X, trigger: X } : X;
	if (rn && !Ki) {
		Ki = !0;
		let m = { passive: !0 };
		(Array.from(r.document.body.children).forEach((E) => E.addEventListener("click", X, m)),
			r.document.documentElement.addEventListener("click", X, m));
	}
	let a = !0,
		c = (m) =>
			g(o).some((E) => {
				if (typeof E == "string")
					return Array.from(r.document.querySelectorAll(E)).some(
						(v) => v === m.target || m.composedPath().includes(v),
					);
				{
					let v = B(E);
					return v && (m.target === v || m.composedPath().includes(v));
				}
			});
	function u(m) {
		let E = g(m);
		return E && E.$.subTree.shapeFlag === 16;
	}
	function f(m, E) {
		let v = g(m),
			_ = v.$.subTree && v.$.subTree.children;
		return _ == null || !Array.isArray(_)
			? !1
			: _.some((O) => O.el === E.target || E.composedPath().includes(O.el));
	}
	let d = (m) => {
			let E = B(e);
			if (
				m.target != null &&
				!(!(E instanceof Element) && u(e) && f(e, m)) &&
				!(!E || E === m.target || m.composedPath().includes(E))
			) {
				if (("detail" in m && m.detail === 0 && (a = !c(m)), !a)) {
					a = !0;
					return;
				}
				t(m);
			}
		},
		p = !1,
		h = [
			A(
				r,
				"click",
				(m) => {
					p ||
						((p = !0),
						setTimeout(() => {
							p = !1;
						}, 0),
						d(m));
				},
				{ passive: !0, capture: i },
			),
			A(
				r,
				"pointerdown",
				(m) => {
					let E = B(e);
					a = !c(m) && !!(E && !m.composedPath().includes(E));
				},
				{ passive: !0 },
			),
			s &&
				A(
					r,
					"blur",
					(m) => {
						setTimeout(() => {
							let E = B(e),
								v = r.document.activeElement;
							for (; v?.shadowRoot;) v = v.shadowRoot.activeElement;
							v?.tagName === "IFRAME" && !E?.contains(r.document.activeElement) && t(m);
						}, 0);
					},
					{ passive: !0 },
				),
		].filter(Boolean),
		y = () => h.forEach((m) => m());
	return l
		? {
				stop: y,
				cancel: () => {
					a = !1;
				},
				trigger: (m) => {
					((a = !0), d(m), (a = !1));
				},
			}
		: y;
});
/** @line 209 */
(function r$(e, t, n = {}) {
	let {
		window: l = rR,
		ignore: r = [],
		capture: a = !0,
		detectIframe: i = !1,
		controls: u = !1,
	} = n;
	if (!l) return u ? { stop: nY, cancel: nY, trigger: nY } : nY;
	if (nJ && !rI) {
		rI = !0;
		let e = { passive: !0 };
		(Array.from(l.document.body.children).forEach((t) => t.addEventListener("click", nY, e)),
			l.document.documentElement.addEventListener("click", nY, e));
	}
	let o = !0,
		s = (e) =>
			e4(r).some((t) => {
				if ("string" == typeof t)
					return Array.from(l.document.querySelectorAll(t)).some(
						(t) => t === e.target || e.composedPath().includes(t),
					);
				{
					let n = rj(t);
					return n && (e.target === n || e.composedPath().includes(n));
				}
			}),
		c = (n) => {
			let l,
				r,
				a,
				i = rj(e);
			if (null != n.target) {
				if (
					!(
						!(i instanceof Element) &&
						(l = e4(e)) &&
						16 === l.$.subTree.shapeFlag &&
						null != (a = (r = e4(e)).$.subTree && r.$.subTree.children) &&
						Array.isArray(a) &&
						a.some((e) => e.el === n.target || n.composedPath().includes(e.el))
					) &&
					!(!i || i === n.target || n.composedPath().includes(i))
				) {
					if (("detail" in n && 0 === n.detail && (o = !s(n)), !o)) {
						o = !0;
						return;
					}
					t(n);
				}
			}
		},
		v = !1,
		f = [
			rN(
				l,
				"click",
				(e) => {
					v ||
						((v = !0),
						setTimeout(() => {
							v = !1;
						}, 0),
						c(e));
				},
				{ passive: !0, capture: a },
			),
			rN(
				l,
				"pointerdown",
				(t) => {
					let n = rj(e);
					o = !s(t) && !!(n && !t.composedPath().includes(n));
				},
				{ passive: !0 },
			),
			i &&
				rN(
					l,
					"blur",
					(n) => {
						setTimeout(() => {
							let r = rj(e),
								a = l.document.activeElement;
							for (; null == a ? void 0 : a.shadowRoot;) a = a.shadowRoot.activeElement;
							(null == a ? void 0 : a.tagName) !== "IFRAME" ||
								(null == r ? void 0 : r.contains(l.document.activeElement)) ||
								t(n);
						}, 0);
					},
					{ passive: !0 },
				),
		].filter(Boolean),
		d = () => f.forEach((e) => e());
	return u
		? {
				stop: d,
				cancel: () => {
					o = !1;
				},
				trigger: (e) => {
					((o = !0), c(e), (o = !1));
				},
			}
		: d;
});
/** @line 223 */
(event) => {
	return toValue(ignore).some((target2) => {
		if (typeof target2 === "string")
			return Array.from(window2.document.querySelectorAll(target2)).some(
				(el) => el === event.target || event.composedPath().includes(el),
			);
		else {
			const el = unrefElement(target2);
			return el && (event.target === el || event.composedPath().includes(el));
		}
	});
};
/** @line 223 */
(m) =>
	g(o).some((E) => {
		if (typeof E == "string")
			return Array.from(r.document.querySelectorAll(E)).some(
				(v) => v === m.target || m.composedPath().includes(v),
			);
		{
			let v = B(E);
			return v && (m.target === v || m.composedPath().includes(v));
		}
	});
/** @line 223 */
(e) =>
	e4(r).some((t) => {
		if ("string" == typeof t)
			return Array.from(l.document.querySelectorAll(t)).some(
				(t) => t === e.target || e.composedPath().includes(t),
			);
		{
			let n = rj(t);
			return n && (e.target === n || e.composedPath().includes(n));
		}
	});
/** @line 224 */
(target2) => {
	if (typeof target2 === "string")
		return Array.from(window2.document.querySelectorAll(target2)).some(
			(el) => el === event.target || event.composedPath().includes(el),
		);
	else {
		const el = unrefElement(target2);
		return el && (event.target === el || event.composedPath().includes(el));
	}
};
/** @line 224 */
(E) => {
	if (typeof E == "string")
		return Array.from(r.document.querySelectorAll(E)).some(
			(v) => v === m.target || m.composedPath().includes(v),
		);
	{
		let v = B(E);
		return v && (m.target === v || m.composedPath().includes(v));
	}
};
/** @line 224 */
(t) => {
	if ("string" == typeof t)
		return Array.from(l.document.querySelectorAll(t)).some(
			(t) => t === e.target || e.composedPath().includes(t),
		);
	{
		let n = rj(t);
		return n && (e.target === n || e.composedPath().includes(n));
	}
};
/** @line 240 */
(function checkMultipleRoots(target2, event) {
	const vm = toValue(target2);
	const children = vm.$.subTree && vm.$.subTree.children;
	if (children == null || !Array.isArray(children)) return false;
	return children.some(
		(child) => child.el === event.target || event.composedPath().includes(child.el),
	);
});
/** @line 240 */
(function f(m, E) {
	let v = g(m),
		_ = v.$.subTree && v.$.subTree.children;
	return _ == null || !Array.isArray(_)
		? !1
		: _.some((O) => O.el === E.target || E.composedPath().includes(O.el));
});
/** @line 246 */
(event) => {
	const el = unrefElement(target);
	if (event.target == null) return;
	if (!(el instanceof Element) && hasMultipleRoots(target) && checkMultipleRoots(target, event))
		return;
	if (!el || el === event.target || event.composedPath().includes(el)) return;
	if ("detail" in event && event.detail === 0) shouldListen = !shouldIgnore(event);
	if (!shouldListen) {
		shouldListen = true;
		return;
	}
	handler(event);
};
/** @line 246 */
(m) => {
	let E = B(e);
	if (
		m.target != null &&
		!(!(E instanceof Element) && u(e) && f(e, m)) &&
		!(!E || E === m.target || m.composedPath().includes(E))
	) {
		if (("detail" in m && m.detail === 0 && (a = !c(m)), !a)) {
			a = !0;
			return;
		}
		t(m);
	}
};
/** @line 246 */
(n) => {
	let l,
		r,
		a,
		i = rj(e);
	if (null != n.target) {
		if (
			!(
				!(i instanceof Element) &&
				(l = e4(e)) &&
				16 === l.$.subTree.shapeFlag &&
				null != (a = (r = e4(e)).$.subTree && r.$.subTree.children) &&
				Array.isArray(a) &&
				a.some((e) => e.el === n.target || n.composedPath().includes(e.el))
			) &&
			!(!i || i === n.target || n.composedPath().includes(i))
		) {
			if (("detail" in n && 0 === n.detail && (o = !s(n)), !o)) {
				o = !0;
				return;
			}
			t(n);
		}
	}
};
/** @line 272 */
(e) => {
	const el = unrefElement(target);
	shouldListen = !shouldIgnore(e) && !!(el && !e.composedPath().includes(el));
};
/** @line 276 */
(event) => {
	setTimeout(() => {
		const el = unrefElement(target);
		let activeEl = window2.document.activeElement;
		while (activeEl === null || activeEl === void 0 ? void 0 : activeEl.shadowRoot)
			activeEl = activeEl.shadowRoot.activeElement;
		if (
			(activeEl === null || activeEl === void 0 ? void 0 : activeEl.tagName) === "IFRAME" &&
			!(el === null || el === void 0 ? void 0 : el.contains(window2.document.activeElement))
		)
			handler(event);
	}, 0);
};
/** @line 276 */
(m) => {
	setTimeout(() => {
		let E = B(e),
			v = r.document.activeElement;
		for (; v?.shadowRoot;) v = v.shadowRoot.activeElement;
		v?.tagName === "IFRAME" && !E?.contains(r.document.activeElement) && t(m);
	}, 0);
};
/** @line 276 */
(n) => {
	setTimeout(() => {
		let r = rj(e),
			a = l.document.activeElement;
		for (; null == a ? void 0 : a.shadowRoot;) a = a.shadowRoot.activeElement;
		(null == a ? void 0 : a.tagName) !== "IFRAME" ||
			(null == r ? void 0 : r.contains(l.document.activeElement)) ||
			t(n);
	}, 0);
};
/** @line 277 */
() => {
	const el = unrefElement(target);
	let activeEl = window2.document.activeElement;
	while (activeEl === null || activeEl === void 0 ? void 0 : activeEl.shadowRoot)
		activeEl = activeEl.shadowRoot.activeElement;
	if (
		(activeEl === null || activeEl === void 0 ? void 0 : activeEl.tagName) === "IFRAME" &&
		!(el === null || el === void 0 ? void 0 : el.contains(window2.document.activeElement))
	)
		handler(event);
};
/** @line 277 */
() => {
	let E = B(e),
		v = r.document.activeElement;
	for (; v?.shadowRoot;) v = v.shadowRoot.activeElement;
	v?.tagName === "IFRAME" && !E?.contains(r.document.activeElement) && t(m);
};
/** @line 277 */
() => {
	let r = rj(e),
		a = l.document.activeElement;
	for (; null == a ? void 0 : a.shadowRoot;) a = a.shadowRoot.activeElement;
	(null == a ? void 0 : a.tagName) !== "IFRAME" ||
		(null == r ? void 0 : r.contains(l.document.activeElement)) ||
		t(n);
};
/** @line 307 */
(function useMounted() {
	const isMounted = shallowRef(false);
	const instance = getCurrentInstance();
	if (instance)
		onMounted(() => {
			isMounted.value = true;
		}, instance);
	return isMounted;
});
/** @line 307 */
(function Oo() {
	let e = b(!1),
		t = xe();
	return (
		t &&
			pt(() => {
				e.value = !0;
			}, t),
		e
	);
});
/** @line 334 */
(function useMutationObserver(target, callback, options = {}) {
	const { window: window2 = defaultWindow, ...mutationOptions } = options;
	let observer;
	const isSupported = /* @__PURE__ */ useSupported(() => window2 && "MutationObserver" in window2);
	const cleanup2 = () => {
		if (observer) {
			observer.disconnect();
			observer = void 0;
		}
	};
	const targets = computed2(() => {
		const value = toValue(target);
		const items = toArray(value).map(unrefElement).filter(notNullish);
		return new Set(items);
	});
	const stopWatch = watch2(
		targets,
		(newTargets) => {
			cleanup2();
			if (isSupported.value && newTargets.size) {
				observer = new MutationObserver(callback);
				newTargets.forEach((el) => observer.observe(el, mutationOptions));
			}
		},
		{
			immediate: true,
			flush: "post",
		},
	);
	const takeRecords = () => {
		return observer === null || observer === void 0 ? void 0 : observer.takeRecords();
	};
	const stop2 = () => {
		stopWatch();
		cleanup2();
	};
	tryOnScopeDispose(stop2);
	return {
		isSupported,
		stop: stop2,
		takeRecords,
	};
});
/** @line 334 */
(function Ke(e, t, n = {}) {
	let { window: r = $, ...o } = n,
		i,
		s = q(() => r && "MutationObserver" in r),
		l = () => {
			i && (i.disconnect(), (i = void 0));
		},
		a = C(() => {
			let d = g(e),
				p = ze(d).map(B).filter(Xn);
			return new Set(p);
		}),
		c = M(
			a,
			(d) => {
				(l(),
					s.value && d.size && ((i = new MutationObserver(t)), d.forEach((p) => i.observe(p, o))));
			},
			{ immediate: !0, flush: "post" },
		),
		u = () => i?.takeRecords(),
		f = () => {
			(c(), l());
		};
	return (K(f), { isSupported: s, stop: f, takeRecords: u });
});
/** @line 349 */
(newTargets) => {
	cleanup2();
	if (isSupported.value && newTargets.size) {
		observer = new MutationObserver(callback);
		newTargets.forEach((el) => observer.observe(el, mutationOptions));
	}
};
/** @line 349 */
(d) => {
	(l(), s.value && d.size && ((i = new MutationObserver(t)), d.forEach((p) => i.observe(p, o))));
};
/** @line 381 */
(function onElementRemoval(target, callback, options = {}) {
	const {
		window: window2 = defaultWindow,
		document: document2 = window2 === null || window2 === void 0 ? void 0 : window2.document,
		flush = "sync",
	} = options;
	if (!window2 || !document2) return noop;
	let stopFn;
	const cleanupAndUpdate = (fn) => {
		stopFn === null || stopFn === void 0 || stopFn();
		stopFn = fn;
	};
	const stopWatch = watchEffect(
		() => {
			const el = unrefElement(target);
			if (el) {
				const { stop: stop2 } = useMutationObserver(
					document2,
					(mutationsList) => {
						if (
							mutationsList
								.map((mutation) => [...mutation.removedNodes])
								.flat()
								.some((node) => node === el || node.contains(el))
						)
							callback(mutationsList);
					},
					{
						window: window2,
						childList: true,
						subtree: true,
					},
				);
				cleanupAndUpdate(stop2);
			}
		},
		{ flush },
	);
	const stopHandle = () => {
		stopWatch();
		cleanupAndUpdate();
	};
	tryOnScopeDispose(stopHandle);
	return stopHandle;
});
/** @line 381 */
(function So(e, t, n = {}) {
	let { window: r = $, document: o = r?.document, flush: i = "sync" } = n;
	if (!r || !o) return X;
	let s,
		l = (u) => {
			(s?.(), (s = u));
		},
		a = Me(
			() => {
				let u = B(e);
				if (u) {
					let { stop: f } = Ke(
						o,
						(d) => {
							d
								.map((p) => [...p.removedNodes])
								.flat()
								.some((p) => p === u || p.contains(u)) && t(d);
						},
						{ window: r, childList: !0, subtree: !0 },
					);
					l(f);
				}
			},
			{ flush: i },
		),
		c = () => {
			(a(), l());
		};
	return (K(c), c);
});
/** @line 381 */
(function rU(e, t, n = {}) {
	let l,
		{ window: r = rR, document: a = null == r ? void 0 : r.document, flush: i = "sync" } = n;
	if (!r || !a) return nY;
	let u = (e) => {
			(null == l || l(), (l = e));
		},
		o = tS(
			() => {
				let n = rj(e);
				if (n) {
					let { stop: e } = rz(
						a,
						(e) => {
							e
								.map((e) => [...e.removedNodes])
								.flat()
								.some((e) => e === n || e.contains(n)) && t(e);
						},
						{ window: r, childList: !0, subtree: !0 },
					);
					u(e);
				}
			},
			{ flush: i },
		),
		s = () => {
			(o(), u());
		};
	return (nP(s), s);
});
/** @line 389 */
() => {
	const el = unrefElement(target);
	if (el) {
		const { stop: stop2 } = useMutationObserver(
			document2,
			(mutationsList) => {
				if (
					mutationsList
						.map((mutation) => [...mutation.removedNodes])
						.flat()
						.some((node) => node === el || node.contains(el))
				)
					callback(mutationsList);
			},
			{
				window: window2,
				childList: true,
				subtree: true,
			},
		);
		cleanupAndUpdate(stop2);
	}
};
/** @line 389 */
() => {
	let u = B(e);
	if (u) {
		let { stop: f } = Ke(
			o,
			(d) => {
				d
					.map((p) => [...p.removedNodes])
					.flat()
					.some((p) => p === u || p.contains(u)) && t(d);
			},
			{ window: r, childList: !0, subtree: !0 },
		);
		l(f);
	}
};
/** @line 392 */
(mutationsList) => {
	if (
		mutationsList
			.map((mutation) => [...mutation.removedNodes])
			.flat()
			.some((node) => node === el || node.contains(el))
	)
		callback(mutationsList);
};
/** @line 392 */
(d) => {
	d
		.map((p) => [...p.removedNodes])
		.flat()
		.some((p) => p === u || p.contains(u)) && t(d);
};
/** @line 410 */
(function createKeyPredicate(keyFilter) {
	if (typeof keyFilter === "function") return keyFilter;
	else if (typeof keyFilter === "string") return (event) => event.key === keyFilter;
	else if (Array.isArray(keyFilter)) return (event) => keyFilter.includes(event.key);
	return () => true;
});
/** @line 410 */
(function jc(e) {
	return typeof e == "function"
		? e
		: typeof e == "string"
			? (t) => t.key === e
			: Array.isArray(e)
				? (t) => e.includes(t.key)
				: () => !0;
});
/** @line 416 */
(function onKeyStroke(...args) {
	let key;
	let handler;
	let options = {};
	if (args.length === 3) {
		key = args[0];
		handler = args[1];
		options = args[2];
	} else if (args.length === 2) {
		if (typeof args[1] === "object") {
			key = true;
			handler = args[0];
			options = args[1];
		} else {
			key = args[0];
			handler = args[1];
		}
	} else {
		key = true;
		handler = args[0];
	}
	const {
		target = defaultWindow,
		eventName = "keydown",
		passive = false,
		dedupe = false,
	} = options;
	const predicate = createKeyPredicate(key);
	const listener = (e) => {
		if (e.repeat && toValue(dedupe)) return;
		if (predicate(e)) handler(e);
	};
	return useEventListener(target, eventName, listener, passive);
});
/** @line 416 */
(function pr(...e) {
	let t,
		n,
		r = {};
	e.length === 3
		? ((t = e[0]), (n = e[1]), (r = e[2]))
		: e.length === 2
			? typeof e[1] == "object"
				? ((t = !0), (n = e[0]), (r = e[1]))
				: ((t = e[0]), (n = e[1]))
			: ((t = !0), (n = e[0]));
	let { target: o = $, eventName: i = "keydown", passive: s = !1, dedupe: l = !1 } = r,
		a = jc(t);
	return A(
		o,
		i,
		(u) => {
			(u.repeat && g(l)) || (a(u) && n(u));
		},
		s,
	);
});
/** @line 416 */
(function rH(...e) {
	var t;
	let n,
		l,
		r = {};
	3 === e.length
		? ((n = e[0]), (l = e[1]), (r = e[2]))
		: 2 === e.length
			? "object" == typeof e[1]
				? ((n = !0), (l = e[0]), (r = e[1]))
				: ((n = e[0]), (l = e[1]))
			: ((n = !0), (l = e[0]));
	let { target: a = rR, eventName: i = "keydown", passive: u = !1, dedupe: o = !1 } = r,
		s =
			"function" == typeof (t = n)
				? t
				: "string" == typeof t
					? (e) => e.key === t
					: Array.isArray(t)
						? (e) => t.includes(e.key)
						: () => !0;
	return rN(
		a,
		i,
		(e) => {
			!(e.repeat && e4(o)) && s(e) && l(e);
		},
		u,
	);
});
/** @line 490 */
(function onLongPress(target, handler, options) {
	var _options$modifiers10, _options$modifiers11;
	const elementRef = computed2(() => unrefElement(target));
	let timeout;
	let posStart;
	let startTimestamp;
	let hasLongPressed = false;
	function clear() {
		if (timeout) {
			clearTimeout(timeout);
			timeout = void 0;
		}
		posStart = void 0;
		startTimestamp = void 0;
		hasLongPressed = false;
	}
	function getDelay(ev) {
		const delay = options === null || options === void 0 ? void 0 : options.delay;
		if (typeof delay === "function") return delay(ev);
		return delay !== null && delay !== void 0 ? delay : DEFAULT_DELAY;
	}
	function onRelease(ev) {
		var _options$modifiers, _options$modifiers2, _options$modifiers3;
		const [_startTimestamp, _posStart, _hasLongPressed] = [
			startTimestamp,
			posStart,
			hasLongPressed,
		];
		clear();
		if (
			!(options === null || options === void 0 ? void 0 : options.onMouseUp) ||
			!_posStart ||
			!_startTimestamp
		)
			return;
		if (
			(options === null ||
			options === void 0 ||
			(_options$modifiers = options.modifiers) === null ||
			_options$modifiers === void 0
				? void 0
				: _options$modifiers.self) &&
			ev.target !== elementRef.value
		)
			return;
		if (
			options === null ||
			options === void 0 ||
			(_options$modifiers2 = options.modifiers) === null ||
			_options$modifiers2 === void 0
				? void 0
				: _options$modifiers2.prevent
		)
			ev.preventDefault();
		if (
			options === null ||
			options === void 0 ||
			(_options$modifiers3 = options.modifiers) === null ||
			_options$modifiers3 === void 0
				? void 0
				: _options$modifiers3.stop
		)
			ev.stopPropagation();
		const dx = ev.x - _posStart.x;
		const dy = ev.y - _posStart.y;
		const distance = Math.sqrt(dx * dx + dy * dy);
		options.onMouseUp(ev.timeStamp - _startTimestamp, distance, _hasLongPressed, ev);
	}
	function onDown(ev) {
		var _options$modifiers4, _options$modifiers5, _options$modifiers6;
		if (
			(options === null ||
			options === void 0 ||
			(_options$modifiers4 = options.modifiers) === null ||
			_options$modifiers4 === void 0
				? void 0
				: _options$modifiers4.self) &&
			ev.target !== elementRef.value
		)
			return;
		clear();
		if (
			options === null ||
			options === void 0 ||
			(_options$modifiers5 = options.modifiers) === null ||
			_options$modifiers5 === void 0
				? void 0
				: _options$modifiers5.prevent
		)
			ev.preventDefault();
		if (
			options === null ||
			options === void 0 ||
			(_options$modifiers6 = options.modifiers) === null ||
			_options$modifiers6 === void 0
				? void 0
				: _options$modifiers6.stop
		)
			ev.stopPropagation();
		posStart = {
			x: ev.x,
			y: ev.y,
		};
		startTimestamp = ev.timeStamp;
		timeout = setTimeout(() => {
			hasLongPressed = true;
			handler(ev);
		}, getDelay(ev));
	}
	function onMove(ev) {
		var _options$modifiers7, _options$modifiers8, _options$modifiers9, _options$distanceThre;
		if (
			(options === null ||
			options === void 0 ||
			(_options$modifiers7 = options.modifiers) === null ||
			_options$modifiers7 === void 0
				? void 0
				: _options$modifiers7.self) &&
			ev.target !== elementRef.value
		)
			return;
		if (
			!posStart ||
			(options === null || options === void 0 ? void 0 : options.distanceThreshold) === false
		)
			return;
		if (
			options === null ||
			options === void 0 ||
			(_options$modifiers8 = options.modifiers) === null ||
			_options$modifiers8 === void 0
				? void 0
				: _options$modifiers8.prevent
		)
			ev.preventDefault();
		if (
			options === null ||
			options === void 0 ||
			(_options$modifiers9 = options.modifiers) === null ||
			_options$modifiers9 === void 0
				? void 0
				: _options$modifiers9.stop
		)
			ev.stopPropagation();
		const dx = ev.x - posStart.x;
		const dy = ev.y - posStart.y;
		if (
			Math.sqrt(dx * dx + dy * dy) >=
			((_options$distanceThre =
				options === null || options === void 0 ? void 0 : options.distanceThreshold) !== null &&
			_options$distanceThre !== void 0
				? _options$distanceThre
				: DEFAULT_THRESHOLD)
		)
			clear();
	}
	const listenerOptions = {
		capture:
			options === null ||
			options === void 0 ||
			(_options$modifiers10 = options.modifiers) === null ||
			_options$modifiers10 === void 0
				? void 0
				: _options$modifiers10.capture,
		once:
			options === null ||
			options === void 0 ||
			(_options$modifiers11 = options.modifiers) === null ||
			_options$modifiers11 === void 0
				? void 0
				: _options$modifiers11.once,
	};
	const cleanup2 = [
		useEventListener(elementRef, "pointerdown", onDown, listenerOptions),
		useEventListener(elementRef, "pointermove", onMove, listenerOptions),
		useEventListener(
			elementRef,
			["pointerup", "pointerleave", "pointercancel"],
			onRelease,
			listenerOptions,
		),
	];
	const stop2 = () => cleanup2.forEach((fn) => fn());
	return stop2;
});
/** @line 490 */
(function qc(e, t, n) {
	var r, o;
	let i = C(() => B(e)),
		s,
		l,
		a,
		c = !1;
	function u() {
		(s && (clearTimeout(s), (s = void 0)), (l = void 0), (a = void 0), (c = !1));
	}
	function f(v) {
		let _ = n?.delay;
		return typeof _ == "function" ? _(v) : (_ ?? Kc);
	}
	function d(v) {
		var _, O, w;
		let [x, N, S] = [a, l, c];
		if (
			(u(),
			!n?.onMouseUp ||
				!N ||
				!x ||
				(!(n == null || (_ = n.modifiers) === null || _ === void 0) &&
					_.self &&
					v.target !== i.value))
		)
			return;
		(!(n == null || (O = n.modifiers) === null || O === void 0) && O.prevent && v.preventDefault(),
			!(n == null || (w = n.modifiers) === null || w === void 0) && w.stop && v.stopPropagation());
		let D = v.x - N.x,
			V = v.y - N.y,
			k = Math.sqrt(D * D + V * V);
		n.onMouseUp(v.timeStamp - x, k, S, v);
	}
	function p(v) {
		var _, O, w;
		(!(n == null || (_ = n.modifiers) === null || _ === void 0) &&
			_.self &&
			v.target !== i.value) ||
			(u(),
			!(n == null || (O = n.modifiers) === null || O === void 0) && O.prevent && v.preventDefault(),
			!(n == null || (w = n.modifiers) === null || w === void 0) && w.stop && v.stopPropagation(),
			(l = { x: v.x, y: v.y }),
			(a = v.timeStamp),
			(s = setTimeout(() => {
				((c = !0), t(v));
			}, f(v))));
	}
	function h(v) {
		var _, O, w, x;
		if (
			(!(n == null || (_ = n.modifiers) === null || _ === void 0) &&
				_.self &&
				v.target !== i.value) ||
			!l ||
			n?.distanceThreshold === !1
		)
			return;
		(!(n == null || (O = n.modifiers) === null || O === void 0) && O.prevent && v.preventDefault(),
			!(n == null || (w = n.modifiers) === null || w === void 0) && w.stop && v.stopPropagation());
		let N = v.x - l.x,
			S = v.y - l.y;
		Math.sqrt(N * N + S * S) >= ((x = n?.distanceThreshold) !== null && x !== void 0 ? x : Yc) &&
			u();
	}
	let y = {
			capture: n == null || (r = n.modifiers) === null || r === void 0 ? void 0 : r.capture,
			once: n == null || (o = n.modifiers) === null || o === void 0 ? void 0 : o.once,
		},
		m = [
			A(i, "pointerdown", p, y),
			A(i, "pointermove", h, y),
			A(i, ["pointerup", "pointerleave", "pointercancel"], d, y),
		];
	return () => m.forEach((v) => v());
});
/** @line 490 */
(function rG(e, t, n) {
	var l, r;
	let a,
		i,
		u,
		o = t3(() => rj(e)),
		s = !1;
	function c() {
		(a && (clearTimeout(a), (a = void 0)), (i = void 0), (u = void 0), (s = !1));
	}
	let v = {
			capture: null == n || null == (l = n.modifiers) ? void 0 : l.capture,
			once: null == n || null == (r = n.modifiers) ? void 0 : r.once,
		},
		f = [
			rN(
				o,
				"pointerdown",
				function (e) {
					var l, r, v;
					if (null == n || null == (l = n.modifiers) || !l.self || e.target === o.value) {
						let l;
						(c(),
							(null == n || null == (r = n.modifiers) ? void 0 : r.prevent) && e.preventDefault(),
							(null == n || null == (v = n.modifiers) ? void 0 : v.stop) && e.stopPropagation(),
							(i = { x: e.x, y: e.y }),
							(u = e.timeStamp),
							(a = setTimeout(
								() => {
									((s = !0), t(e));
								},
								"function" == typeof (l = null == n ? void 0 : n.delay)
									? l(e)
									: null != l
										? l
										: 500,
							)));
					}
				},
				v,
			),
			rN(
				o,
				"pointermove",
				function (e) {
					var t, l, r, a;
					if (
						((null == n || null == (t = n.modifiers) ? void 0 : t.self) && e.target !== o.value) ||
						!i ||
						(null == n ? void 0 : n.distanceThreshold) === !1
					)
						return;
					((null == n || null == (l = n.modifiers) ? void 0 : l.prevent) && e.preventDefault(),
						(null == n || null == (r = n.modifiers) ? void 0 : r.stop) && e.stopPropagation());
					let u = e.x - i.x,
						s = e.y - i.y;
					Math.sqrt(u * u + s * s) >=
						(null != (a = null == n ? void 0 : n.distanceThreshold) ? a : 10) && c();
				},
				v,
			),
			rN(
				o,
				["pointerup", "pointerleave", "pointercancel"],
				function (e) {
					var t, l, r;
					let [a, v, f] = [u, i, s];
					if (
						(c(),
						!(null == n ? void 0 : n.onMouseUp) ||
							!v ||
							!a ||
							((null == n || null == (t = n.modifiers) ? void 0 : t.self) && e.target !== o.value))
					)
						return;
					((null == n || null == (l = n.modifiers) ? void 0 : l.prevent) && e.preventDefault(),
						(null == n || null == (r = n.modifiers) ? void 0 : r.stop) && e.stopPropagation());
					let d = e.x - v.x,
						p = e.y - v.y,
						h = Math.sqrt(d * d + p * p);
					n.onMouseUp(e.timeStamp - a, h, f, e);
				},
				v,
			),
		];
	return () => f.forEach((e) => e());
});
/** @line 497 */
(function clear() {
	if (timeout) {
		clearTimeout(timeout);
		timeout = void 0;
	}
	posStart = void 0;
	startTimestamp = void 0;
	hasLongPressed = false;
});
/** @line 497 */
(function u() {
	(s && (clearTimeout(s), (s = void 0)), (l = void 0), (a = void 0), (c = !1));
});
/** @line 506 */
(function getDelay(ev) {
	const delay = options === null || options === void 0 ? void 0 : options.delay;
	if (typeof delay === "function") return delay(ev);
	return delay !== null && delay !== void 0 ? delay : DEFAULT_DELAY;
});
/** @line 511 */
(function onRelease(ev) {
	var _options$modifiers, _options$modifiers2, _options$modifiers3;
	const [_startTimestamp, _posStart, _hasLongPressed] = [startTimestamp, posStart, hasLongPressed];
	clear();
	if (
		!(options === null || options === void 0 ? void 0 : options.onMouseUp) ||
		!_posStart ||
		!_startTimestamp
	)
		return;
	if (
		(options === null ||
		options === void 0 ||
		(_options$modifiers = options.modifiers) === null ||
		_options$modifiers === void 0
			? void 0
			: _options$modifiers.self) &&
		ev.target !== elementRef.value
	)
		return;
	if (
		options === null ||
		options === void 0 ||
		(_options$modifiers2 = options.modifiers) === null ||
		_options$modifiers2 === void 0
			? void 0
			: _options$modifiers2.prevent
	)
		ev.preventDefault();
	if (
		options === null ||
		options === void 0 ||
		(_options$modifiers3 = options.modifiers) === null ||
		_options$modifiers3 === void 0
			? void 0
			: _options$modifiers3.stop
	)
		ev.stopPropagation();
	const dx = ev.x - _posStart.x;
	const dy = ev.y - _posStart.y;
	const distance = Math.sqrt(dx * dx + dy * dy);
	options.onMouseUp(ev.timeStamp - _startTimestamp, distance, _hasLongPressed, ev);
});
/** @line 511 */
(function d(v) {
	var _, O, w;
	let [x, N, S] = [a, l, c];
	if (
		(u(),
		!n?.onMouseUp ||
			!N ||
			!x ||
			(!(n == null || (_ = n.modifiers) === null || _ === void 0) &&
				_.self &&
				v.target !== i.value))
	)
		return;
	(!(n == null || (O = n.modifiers) === null || O === void 0) && O.prevent && v.preventDefault(),
		!(n == null || (w = n.modifiers) === null || w === void 0) && w.stop && v.stopPropagation());
	let D = v.x - N.x,
		V = v.y - N.y,
		k = Math.sqrt(D * D + V * V);
	n.onMouseUp(v.timeStamp - x, k, S, v);
});
/** @line 511 */
(function (e) {
	var t, l, r;
	let [a, v, f] = [u, i, s];
	if (
		(c(),
		!(null == n ? void 0 : n.onMouseUp) ||
			!v ||
			!a ||
			((null == n || null == (t = n.modifiers) ? void 0 : t.self) && e.target !== o.value))
	)
		return;
	((null == n || null == (l = n.modifiers) ? void 0 : l.prevent) && e.preventDefault(),
		(null == n || null == (r = n.modifiers) ? void 0 : r.stop) && e.stopPropagation());
	let d = e.x - v.x,
		p = e.y - v.y,
		h = Math.sqrt(d * d + p * p);
	n.onMouseUp(e.timeStamp - a, h, f, e);
});
/** @line 528 */
(function onDown(ev) {
	var _options$modifiers4, _options$modifiers5, _options$modifiers6;
	if (
		(options === null ||
		options === void 0 ||
		(_options$modifiers4 = options.modifiers) === null ||
		_options$modifiers4 === void 0
			? void 0
			: _options$modifiers4.self) &&
		ev.target !== elementRef.value
	)
		return;
	clear();
	if (
		options === null ||
		options === void 0 ||
		(_options$modifiers5 = options.modifiers) === null ||
		_options$modifiers5 === void 0
			? void 0
			: _options$modifiers5.prevent
	)
		ev.preventDefault();
	if (
		options === null ||
		options === void 0 ||
		(_options$modifiers6 = options.modifiers) === null ||
		_options$modifiers6 === void 0
			? void 0
			: _options$modifiers6.stop
	)
		ev.stopPropagation();
	posStart = {
		x: ev.x,
		y: ev.y,
	};
	startTimestamp = ev.timeStamp;
	timeout = setTimeout(() => {
		hasLongPressed = true;
		handler(ev);
	}, getDelay(ev));
});
/** @line 528 */
(function p(v) {
	var _, O, w;
	(!(n == null || (_ = n.modifiers) === null || _ === void 0) && _.self && v.target !== i.value) ||
		(u(),
		!(n == null || (O = n.modifiers) === null || O === void 0) && O.prevent && v.preventDefault(),
		!(n == null || (w = n.modifiers) === null || w === void 0) && w.stop && v.stopPropagation(),
		(l = { x: v.x, y: v.y }),
		(a = v.timeStamp),
		(s = setTimeout(() => {
			((c = !0), t(v));
		}, f(v))));
});
/** @line 528 */
(function (e) {
	var l, r, v;
	if (null == n || null == (l = n.modifiers) || !l.self || e.target === o.value) {
		let l;
		(c(),
			(null == n || null == (r = n.modifiers) ? void 0 : r.prevent) && e.preventDefault(),
			(null == n || null == (v = n.modifiers) ? void 0 : v.stop) && e.stopPropagation(),
			(i = { x: e.x, y: e.y }),
			(u = e.timeStamp),
			(a = setTimeout(
				() => {
					((s = !0), t(e));
				},
				"function" == typeof (l = null == n ? void 0 : n.delay) ? l(e) : null != l ? l : 500,
			)));
	}
});
/** @line 544 */
(function onMove(ev) {
	var _options$modifiers7, _options$modifiers8, _options$modifiers9, _options$distanceThre;
	if (
		(options === null ||
		options === void 0 ||
		(_options$modifiers7 = options.modifiers) === null ||
		_options$modifiers7 === void 0
			? void 0
			: _options$modifiers7.self) &&
		ev.target !== elementRef.value
	)
		return;
	if (
		!posStart ||
		(options === null || options === void 0 ? void 0 : options.distanceThreshold) === false
	)
		return;
	if (
		options === null ||
		options === void 0 ||
		(_options$modifiers8 = options.modifiers) === null ||
		_options$modifiers8 === void 0
			? void 0
			: _options$modifiers8.prevent
	)
		ev.preventDefault();
	if (
		options === null ||
		options === void 0 ||
		(_options$modifiers9 = options.modifiers) === null ||
		_options$modifiers9 === void 0
			? void 0
			: _options$modifiers9.stop
	)
		ev.stopPropagation();
	const dx = ev.x - posStart.x;
	const dy = ev.y - posStart.y;
	if (
		Math.sqrt(dx * dx + dy * dy) >=
		((_options$distanceThre =
			options === null || options === void 0 ? void 0 : options.distanceThreshold) !== null &&
		_options$distanceThre !== void 0
			? _options$distanceThre
			: DEFAULT_THRESHOLD)
	)
		clear();
});
/** @line 544 */
(function h(v) {
	var _, O, w, x;
	if (
		(!(n == null || (_ = n.modifiers) === null || _ === void 0) &&
			_.self &&
			v.target !== i.value) ||
		!l ||
		n?.distanceThreshold === !1
	)
		return;
	(!(n == null || (O = n.modifiers) === null || O === void 0) && O.prevent && v.preventDefault(),
		!(n == null || (w = n.modifiers) === null || w === void 0) && w.stop && v.stopPropagation());
	let N = v.x - l.x,
		S = v.y - l.y;
	Math.sqrt(N * N + S * S) >= ((x = n?.distanceThreshold) !== null && x !== void 0 ? x : Yc) && u();
});
/** @line 544 */
(function (e) {
	var t, l, r, a;
	if (
		((null == n || null == (t = n.modifiers) ? void 0 : t.self) && e.target !== o.value) ||
		!i ||
		(null == n ? void 0 : n.distanceThreshold) === !1
	)
		return;
	((null == n || null == (l = n.modifiers) ? void 0 : l.prevent) && e.preventDefault(),
		(null == n || null == (r = n.modifiers) ? void 0 : r.stop) && e.stopPropagation());
	let u = e.x - i.x,
		s = e.y - i.y;
	Math.sqrt(u * u + s * s) >= (null != (a = null == n ? void 0 : n.distanceThreshold) ? a : 10) &&
		c();
});
/** @line 571 */
(function isFocusedElementEditable() {
	const { activeElement, body } = document;
	if (!activeElement) return false;
	if (activeElement === body) return false;
	switch (activeElement.tagName) {
		case "INPUT":
		case "TEXTAREA":
			return true;
	}
	return activeElement.hasAttribute("contenteditable");
});
/** @line 571 */
(function ls() {
	let { activeElement: e, body: t } = document;
	if (!e || e === t) return !1;
	switch (e.tagName) {
		case "INPUT":
		case "TEXTAREA":
			return !0;
	}
	return e.hasAttribute("contenteditable");
});
/** @line 581 */
(function isTypedCharValid({ keyCode, metaKey, ctrlKey, altKey }) {
	if (metaKey || ctrlKey || altKey) return false;
	if ((keyCode >= 48 && keyCode <= 57) || (keyCode >= 96 && keyCode <= 105)) return true;
	if (keyCode >= 65 && keyCode <= 90) return true;
	return false;
});
/** @line 581 */
(function as({ keyCode: e, metaKey: t, ctrlKey: n, altKey: r }) {
	return t || n || r ? !1 : (e >= 48 && e <= 57) || (e >= 96 && e <= 105) || (e >= 65 && e <= 90);
});
/** @line 581 */
(function rJ({ keyCode: e, metaKey: t, ctrlKey: n, altKey: l }) {
	return (
		!t &&
		!n &&
		!l &&
		((!!(e >= 48) && !!(e <= 57)) || (!!(e >= 96) && !!(e <= 105)) || (!!(e >= 65) && !!(e <= 90)))
	);
});
/** @line 594 */
(function onStartTyping(callback, options = {}) {
	const {
		document: document2 = defaultDocument,
		isTypedCharValid: isTypedCharValidFn = isTypedCharValid,
		isFocusedElementEditable: isFocusedElementEditableFn = isFocusedElementEditable,
	} = options;
	const keydown = (event) => {
		if (!isFocusedElementEditableFn() && isTypedCharValidFn(event)) callback(event);
	};
	if (document2) useEventListener(document2, "keydown", keydown, { passive: true });
});
/** @line 594 */
(function Gc(e, t = {}) {
	let { document: n = ge, isTypedCharValid: r = as, isFocusedElementEditable: o = ls } = t;
	n &&
		A(
			n,
			"keydown",
			(s) => {
				!o() && r(s) && e(s);
			},
			{ passive: !0 },
		);
});
/** @line 610 */
(function useActiveElement(options = {}) {
	var _options$document;
	const { window: window2 = defaultWindow, deep = true, triggerOnRemoval = false } = options;
	const document2 =
		(_options$document = options.document) !== null && _options$document !== void 0
			? _options$document
			: window2 === null || window2 === void 0
				? void 0
				: window2.document;
	const getDeepActiveElement = () => {
		let element = document2 === null || document2 === void 0 ? void 0 : document2.activeElement;
		if (deep) {
			var _element$shadowRoot;
			while (element === null || element === void 0 ? void 0 : element.shadowRoot)
				element =
					element === null ||
					element === void 0 ||
					(_element$shadowRoot = element.shadowRoot) === null ||
					_element$shadowRoot === void 0
						? void 0
						: _element$shadowRoot.activeElement;
		}
		return element;
	};
	const activeElement = shallowRef();
	const trigger2 = () => {
		activeElement.value = getDeepActiveElement();
	};
	if (window2) {
		const listenerOptions = {
			capture: true,
			passive: true,
		};
		useEventListener(
			window2,
			"blur",
			(event) => {
				if (event.relatedTarget !== null) return;
				trigger2();
			},
			listenerOptions,
		);
		useEventListener(window2, "focus", trigger2, listenerOptions);
	}
	if (triggerOnRemoval) onElementRemoval(activeElement, trigger2, { document: document2 });
	trigger2();
	return activeElement;
});
/** @line 610 */
(function cs(e = {}) {
	var t;
	let { window: n = $, deep: r = !0, triggerOnRemoval: o = !1 } = e,
		i = (t = e.document) !== null && t !== void 0 ? t : n?.document,
		s = () => {
			let c = i?.activeElement;
			if (r)
				for (var u; c?.shadowRoot;)
					c = c == null || (u = c.shadowRoot) === null || u === void 0 ? void 0 : u.activeElement;
			return c;
		},
		l = b(),
		a = () => {
			l.value = s();
		};
	if (n) {
		let c = { capture: !0, passive: !0 };
		(A(
			n,
			"blur",
			(u) => {
				u.relatedTarget === null && a();
			},
			c,
		),
			A(n, "focus", a, c));
	}
	return (o && So(l, a, { document: i }), a(), l);
});
/** @line 610 */
(function rQ(e = {}) {
	var t;
	let { window: n = rR, deep: l = !0, triggerOnRemoval: r = !1 } = e,
		a = null != (t = e.document) ? t : null == n ? void 0 : n.document,
		i = e1(),
		u = () => {
			i.value = (() => {
				let e = null == a ? void 0 : a.activeElement;
				if (l)
					for (var t; null == e ? void 0 : e.shadowRoot;)
						e = null == e || null == (t = e.shadowRoot) ? void 0 : t.activeElement;
				return e;
			})();
		};
	if (n) {
		let e = { capture: !0, passive: !0 };
		(rN(
			n,
			"blur",
			(e) => {
				null === e.relatedTarget && u();
			},
			e,
		),
			rN(n, "focus", u, e));
	}
	return (r && rU(i, u, { document: a }), u(), i);
});
/** @line 614 */
() => {
	let element = document2 === null || document2 === void 0 ? void 0 : document2.activeElement;
	if (deep) {
		var _element$shadowRoot;
		while (element === null || element === void 0 ? void 0 : element.shadowRoot)
			element =
				element === null ||
				element === void 0 ||
				(_element$shadowRoot = element.shadowRoot) === null ||
				_element$shadowRoot === void 0
					? void 0
					: _element$shadowRoot.activeElement;
	}
	return element;
};
/** @line 614 */
() => {
	let c = i?.activeElement;
	if (r)
		for (var u; c?.shadowRoot;)
			c = c == null || (u = c.shadowRoot) === null || u === void 0 ? void 0 : u.activeElement;
	return c;
};
/** @line 614 */
() => {
	let e = null == a ? void 0 : a.activeElement;
	if (l)
		for (var t; null == e ? void 0 : e.shadowRoot;)
			e = null == e || null == (t = e.shadowRoot) ? void 0 : t.activeElement;
	return e;
};
/** @line 623 */
() => {
	i.value = (() => {
		let e = null == a ? void 0 : a.activeElement;
		if (l)
			for (var t; null == e ? void 0 : e.shadowRoot;)
				e = null == e || null == (t = e.shadowRoot) ? void 0 : t.activeElement;
		return e;
	})();
};
/** @line 649 */
(function useRafFn(fn, options = {}) {
	const {
		immediate = true,
		fpsLimit = null,
		window: window2 = defaultWindow,
		once = false,
	} = options;
	const isActive = shallowRef(false);
	const intervalLimit = computed2(() => {
		const limit = toValue(fpsLimit);
		return limit ? 1e3 / limit : null;
	});
	let previousFrameTimestamp = 0;
	let rafId = null;
	function loop(timestamp2) {
		if (!isActive.value || !window2) return;
		if (!previousFrameTimestamp) previousFrameTimestamp = timestamp2;
		const delta = timestamp2 - previousFrameTimestamp;
		if (intervalLimit.value && delta < intervalLimit.value) {
			rafId = window2.requestAnimationFrame(loop);
			return;
		}
		previousFrameTimestamp = timestamp2;
		fn({
			delta,
			timestamp: timestamp2,
		});
		if (once) {
			isActive.value = false;
			rafId = null;
			return;
		}
		rafId = window2.requestAnimationFrame(loop);
	}
	function resume() {
		if (!isActive.value && window2) {
			isActive.value = true;
			previousFrameTimestamp = 0;
			rafId = window2.requestAnimationFrame(loop);
		}
	}
	function pause() {
		isActive.value = false;
		if (rafId != null && window2) {
			window2.cancelAnimationFrame(rafId);
			rafId = null;
		}
	}
	if (immediate) resume();
	tryOnScopeDispose(pause);
	return {
		isActive: shallowReadonly(isActive),
		pause,
		resume,
	};
});
/** @line 649 */
(function ot(e, t = {}) {
	let { immediate: n = !0, fpsLimit: r = null, window: o = $, once: i = !1 } = t,
		s = b(!1),
		l = C(() => {
			let p = g(r);
			return p ? 1e3 / p : null;
		}),
		a = 0,
		c = null;
	function u(p) {
		if (!s.value || !o) return;
		a || (a = p);
		let h = p - a;
		if (l.value && h < l.value) {
			c = o.requestAnimationFrame(u);
			return;
		}
		if (((a = p), e({ delta: h, timestamp: p }), i)) {
			((s.value = !1), (c = null));
			return;
		}
		c = o.requestAnimationFrame(u);
	}
	function f() {
		!s.value && o && ((s.value = !0), (a = 0), (c = o.requestAnimationFrame(u)));
	}
	function d() {
		((s.value = !1), c != null && o && (o.cancelAnimationFrame(c), (c = null)));
	}
	return (n && f(), K(d), { isActive: U(s), pause: d, resume: f });
});
/** @line 649 */
(function rZ(e, t = {}) {
	let { immediate: n = !0, fpsLimit: l = null, window: r = rR, once: a = !1 } = t,
		i = e1(!1),
		u = t3(() => {
			let e = e4(l);
			return e ? 1e3 / e : null;
		}),
		o = 0,
		s = null;
	function c(t) {
		if (!i.value || !r) return;
		o || (o = t);
		let n = t - o;
		if (u.value && n < u.value) {
			s = r.requestAnimationFrame(c);
			return;
		}
		if (((o = t), e({ delta: n, timestamp: t }), a)) {
			((i.value = !1), (s = null));
			return;
		}
		s = r.requestAnimationFrame(c);
	}
	function v() {
		!i.value && r && ((i.value = !0), (o = 0), (s = r.requestAnimationFrame(c)));
	}
	function f() {
		((i.value = !1), null != s && r && (r.cancelAnimationFrame(s), (s = null)));
	}
	return (n && v(), nP(f), { isActive: eH(i), pause: f, resume: v });
});
/** @line 658 */
(function loop(timestamp2) {
	if (!isActive.value || !window2) return;
	if (!previousFrameTimestamp) previousFrameTimestamp = timestamp2;
	const delta = timestamp2 - previousFrameTimestamp;
	if (intervalLimit.value && delta < intervalLimit.value) {
		rafId = window2.requestAnimationFrame(loop);
		return;
	}
	previousFrameTimestamp = timestamp2;
	fn({
		delta,
		timestamp: timestamp2,
	});
	if (once) {
		isActive.value = false;
		rafId = null;
		return;
	}
	rafId = window2.requestAnimationFrame(loop);
});
/** @line 658 */
(function u(p) {
	if (!s.value || !o) return;
	a || (a = p);
	let h = p - a;
	if (l.value && h < l.value) {
		c = o.requestAnimationFrame(u);
		return;
	}
	if (((a = p), e({ delta: h, timestamp: p }), i)) {
		((s.value = !1), (c = null));
		return;
	}
	c = o.requestAnimationFrame(u);
});
/** @line 678 */
(function resume() {
	if (!isActive.value && window2) {
		isActive.value = true;
		previousFrameTimestamp = 0;
		rafId = window2.requestAnimationFrame(loop);
	}
});
/** @line 709 */
(function useAnimate(target, keyframes, options) {
	let config;
	let animateOptions;
	if (isObject2(options)) {
		config = options;
		animateOptions = objectOmit(options, [
			"window",
			"immediate",
			"commitStyles",
			"persist",
			"onReady",
			"onError",
		]);
	} else {
		config = { duration: options };
		animateOptions = options;
	}
	const {
		window: window2 = defaultWindow,
		immediate = true,
		commitStyles,
		persist,
		playbackRate: _playbackRate = 1,
		onReady,
		onError = (e) => {
			console.error(e);
		},
	} = config;
	const isSupported = /* @__PURE__ */ useSupported(
		() => window2 && HTMLElement && "animate" in HTMLElement.prototype,
	);
	const animate = shallowRef(void 0);
	const store = shallowReactive({
		startTime: null,
		currentTime: null,
		timeline: null,
		playbackRate: _playbackRate,
		pending: false,
		playState: immediate ? "idle" : "paused",
		replaceState: "active",
	});
	const pending = computed2(() => store.pending);
	const playState = computed2(() => store.playState);
	const replaceState = computed2(() => store.replaceState);
	const startTime = computed2({
		get() {
			return store.startTime;
		},
		set(value) {
			store.startTime = value;
			if (animate.value) animate.value.startTime = value;
		},
	});
	const currentTime = computed2({
		get() {
			return store.currentTime;
		},
		set(value) {
			store.currentTime = value;
			if (animate.value) {
				animate.value.currentTime = value;
				syncResume();
			}
		},
	});
	const timeline = computed2({
		get() {
			return store.timeline;
		},
		set(value) {
			store.timeline = value;
			if (animate.value) animate.value.timeline = value;
		},
	});
	const playbackRate = computed2({
		get() {
			return store.playbackRate;
		},
		set(value) {
			store.playbackRate = value;
			if (animate.value) animate.value.playbackRate = value;
		},
	});
	const play = () => {
		if (animate.value)
			try {
				animate.value.play();
				syncResume();
			} catch (e) {
				syncPause();
				onError(e);
			}
		else update();
	};
	const pause = () => {
		try {
			var _animate$value;
			(_animate$value = animate.value) === null ||
				_animate$value === void 0 ||
				_animate$value.pause();
			syncPause();
		} catch (e) {
			onError(e);
		}
	};
	const reverse = () => {
		if (!animate.value) update();
		try {
			var _animate$value2;
			(_animate$value2 = animate.value) === null ||
				_animate$value2 === void 0 ||
				_animate$value2.reverse();
			syncResume();
		} catch (e) {
			syncPause();
			onError(e);
		}
	};
	const finish = () => {
		try {
			var _animate$value3;
			(_animate$value3 = animate.value) === null ||
				_animate$value3 === void 0 ||
				_animate$value3.finish();
			syncPause();
		} catch (e) {
			onError(e);
		}
	};
	const cancel = () => {
		try {
			var _animate$value4;
			(_animate$value4 = animate.value) === null ||
				_animate$value4 === void 0 ||
				_animate$value4.cancel();
			syncPause();
		} catch (e) {
			onError(e);
		}
	};
	watch2(
		() => unrefElement(target),
		(el) => {
			if (el) update(true);
			else animate.value = void 0;
		},
	);
	watch2(
		() => keyframes,
		(value) => {
			if (animate.value) {
				update();
				const targetEl = unrefElement(target);
				if (targetEl)
					animate.value.effect = new KeyframeEffect(targetEl, toValue(value), animateOptions);
			}
		},
		{ deep: true },
	);
	tryOnMounted(() => update(true), false);
	tryOnScopeDispose(cancel);
	function update(init) {
		const el = unrefElement(target);
		if (!isSupported.value || !el) return;
		if (!animate.value) animate.value = el.animate(toValue(keyframes), animateOptions);
		if (persist) animate.value.persist();
		if (_playbackRate !== 1) animate.value.playbackRate = _playbackRate;
		if (init && !immediate) animate.value.pause();
		else syncResume();
		onReady === null || onReady === void 0 || onReady(animate.value);
	}
	const listenerOptions = { passive: true };
	useEventListener(animate, ["cancel", "finish", "remove"], syncPause, listenerOptions);
	useEventListener(
		animate,
		"finish",
		() => {
			var _animate$value5;
			if (commitStyles)
				(_animate$value5 = animate.value) === null ||
					_animate$value5 === void 0 ||
					_animate$value5.commitStyles();
		},
		listenerOptions,
	);
	const { resume: resumeRef, pause: pauseRef } = useRafFn(
		() => {
			if (!animate.value) return;
			store.pending = animate.value.pending;
			store.playState = animate.value.playState;
			store.replaceState = animate.value.replaceState;
			store.startTime = animate.value.startTime;
			store.currentTime = animate.value.currentTime;
			store.timeline = animate.value.timeline;
			store.playbackRate = animate.value.playbackRate;
		},
		{ immediate: false },
	);
	function syncResume() {
		if (isSupported.value) resumeRef();
	}
	function syncPause() {
		if (isSupported.value && window2) window2.requestAnimationFrame(pauseRef);
	}
	return {
		isSupported,
		animate,
		play,
		pause,
		reverse,
		finish,
		cancel,
		pending,
		playState,
		replaceState,
		startTime,
		currentTime,
		timeline,
		playbackRate,
	};
});
/** @line 709 */
(function Xc(e, t, n) {
	let r, o;
	kt(n)
		? ((r = n),
			(o = so(n, ["window", "immediate", "commitStyles", "persist", "onReady", "onError"])))
		: ((r = { duration: n }), (o = n));
	let {
			window: i = $,
			immediate: s = !0,
			commitStyles: l,
			persist: a,
			playbackRate: c = 1,
			onReady: u,
			onError: f = (I) => {
				console.error(I);
			},
		} = r,
		d = q(() => i && HTMLElement && "animate" in HTMLElement.prototype),
		p = b(void 0),
		h = at({
			startTime: null,
			currentTime: null,
			timeline: null,
			playbackRate: c,
			pending: !1,
			playState: s ? "idle" : "paused",
			replaceState: "active",
		}),
		y = C(() => h.pending),
		m = C(() => h.playState),
		E = C(() => h.replaceState),
		v = C({
			get() {
				return h.startTime;
			},
			set(I) {
				((h.startTime = I), p.value && (p.value.startTime = I));
			},
		}),
		_ = C({
			get() {
				return h.currentTime;
			},
			set(I) {
				((h.currentTime = I), p.value && ((p.value.currentTime = I), F()));
			},
		}),
		O = C({
			get() {
				return h.timeline;
			},
			set(I) {
				((h.timeline = I), p.value && (p.value.timeline = I));
			},
		}),
		w = C({
			get() {
				return h.playbackRate;
			},
			set(I) {
				((h.playbackRate = I), p.value && (p.value.playbackRate = I));
			},
		}),
		x = () => {
			if (p.value)
				try {
					(p.value.play(), F());
				} catch (I) {
					(H(), f(I));
				}
			else k();
		},
		N = () => {
			try {
				var I;
				((I = p.value) === null || I === void 0 || I.pause(), H());
			} catch (W) {
				f(W);
			}
		},
		S = () => {
			p.value || k();
			try {
				var I;
				((I = p.value) === null || I === void 0 || I.reverse(), F());
			} catch (W) {
				(H(), f(W));
			}
		},
		D = () => {
			try {
				var I;
				((I = p.value) === null || I === void 0 || I.finish(), H());
			} catch (W) {
				f(W);
			}
		},
		V = () => {
			try {
				var I;
				((I = p.value) === null || I === void 0 || I.cancel(), H());
			} catch (W) {
				f(W);
			}
		};
	(M(
		() => B(e),
		(I) => {
			I ? k(!0) : (p.value = void 0);
		},
	),
		M(
			() => t,
			(I) => {
				if (p.value) {
					k();
					let W = B(e);
					W && (p.value.effect = new KeyframeEffect(W, g(I), o));
				}
			},
			{ deep: !0 },
		),
		le(() => k(!0), !1),
		K(V));
	function k(I) {
		let W = B(e);
		!d.value ||
			!W ||
			(p.value || (p.value = W.animate(g(t), o)),
			a && p.value.persist(),
			c !== 1 && (p.value.playbackRate = c),
			I && !s ? p.value.pause() : F(),
			u?.(p.value));
	}
	let T = { passive: !0 };
	(A(p, ["cancel", "finish", "remove"], H, T),
		A(
			p,
			"finish",
			() => {
				var I;
				l && ((I = p.value) === null || I === void 0 || I.commitStyles());
			},
			T,
		));
	let { resume: R, pause: P } = ot(
		() => {
			p.value &&
				((h.pending = p.value.pending),
				(h.playState = p.value.playState),
				(h.replaceState = p.value.replaceState),
				(h.startTime = p.value.startTime),
				(h.currentTime = p.value.currentTime),
				(h.timeline = p.value.timeline),
				(h.playbackRate = p.value.playbackRate));
		},
		{ immediate: !1 },
	);
	function F() {
		d.value && R();
	}
	function H() {
		d.value && i && i.requestAnimationFrame(P);
	}
	return {
		isSupported: d,
		animate: p,
		play: x,
		pause: N,
		reverse: S,
		finish: D,
		cancel: V,
		pending: y,
		playState: m,
		replaceState: E,
		startTime: v,
		currentTime: _,
		timeline: O,
		playbackRate: w,
	};
});
/** @line 782 */
() => {
	if (animate.value)
		try {
			animate.value.play();
			syncResume();
		} catch (e) {
			syncPause();
			onError(e);
		}
	else update();
};
/** @line 782 */
() => {
	if (p.value)
		try {
			(p.value.play(), F());
		} catch (I) {
			(H(), f(I));
		}
	else k();
};
/** @line 792 */
() => {
	try {
		var _animate$value;
		(_animate$value = animate.value) === null ||
			_animate$value === void 0 ||
			_animate$value.pause();
		syncPause();
	} catch (e) {
		onError(e);
	}
};
/** @line 792 */
() => {
	try {
		var I;
		((I = p.value) === null || I === void 0 || I.pause(), H());
	} catch (W) {
		f(W);
	}
};
/** @line 792 */
() => {
	try {
		var e;
		(null == (e = d.value) || e.pause(), A());
	} catch (e) {
		v(e);
	}
};
/** @line 801 */
() => {
	if (!animate.value) update();
	try {
		var _animate$value2;
		(_animate$value2 = animate.value) === null ||
			_animate$value2 === void 0 ||
			_animate$value2.reverse();
		syncResume();
	} catch (e) {
		syncPause();
		onError(e);
	}
};
/** @line 801 */
() => {
	p.value || k();
	try {
		var I;
		((I = p.value) === null || I === void 0 || I.reverse(), F());
	} catch (W) {
		(H(), f(W));
	}
};
/** @line 801 */
() => {
	d.value || _();
	try {
		var e;
		(null == (e = d.value) || e.reverse(), O());
	} catch (e) {
		(A(), v(e));
	}
};
/** @line 812 */
() => {
	try {
		var _animate$value3;
		(_animate$value3 = animate.value) === null ||
			_animate$value3 === void 0 ||
			_animate$value3.finish();
		syncPause();
	} catch (e) {
		onError(e);
	}
};
/** @line 812 */
() => {
	try {
		var I;
		((I = p.value) === null || I === void 0 || I.finish(), H());
	} catch (W) {
		f(W);
	}
};
/** @line 812 */
() => {
	try {
		var e;
		(null == (e = d.value) || e.finish(), A());
	} catch (e) {
		v(e);
	}
};
/** @line 821 */
() => {
	try {
		var _animate$value4;
		(_animate$value4 = animate.value) === null ||
			_animate$value4 === void 0 ||
			_animate$value4.cancel();
		syncPause();
	} catch (e) {
		onError(e);
	}
};
/** @line 821 */
() => {
	try {
		var I;
		((I = p.value) === null || I === void 0 || I.cancel(), H());
	} catch (W) {
		f(W);
	}
};
/** @line 821 */
() => {
	try {
		var e;
		(null == (e = d.value) || e.cancel(), A());
	} catch (e) {
		v(e);
	}
};
/** @line 834 */
(value) => {
	if (animate.value) {
		update();
		const targetEl = unrefElement(target);
		if (targetEl)
			animate.value.effect = new KeyframeEffect(targetEl, toValue(value), animateOptions);
	}
};
/** @line 834 */
(I) => {
	if (p.value) {
		k();
		let W = B(e);
		W && (p.value.effect = new KeyframeEffect(W, g(I), o));
	}
};
/** @line 843 */
(function update(init) {
	const el = unrefElement(target);
	if (!isSupported.value || !el) return;
	if (!animate.value) animate.value = el.animate(toValue(keyframes), animateOptions);
	if (persist) animate.value.persist();
	if (_playbackRate !== 1) animate.value.playbackRate = _playbackRate;
	if (init && !immediate) animate.value.pause();
	else syncResume();
	onReady === null || onReady === void 0 || onReady(animate.value);
});
/** @line 843 */
(function k(I) {
	let W = B(e);
	!d.value ||
		!W ||
		(p.value || (p.value = W.animate(g(t), o)),
		a && p.value.persist(),
		c !== 1 && (p.value.playbackRate = c),
		I && !s ? p.value.pause() : F(),
		u?.(p.value));
});
/** @line 843 */
(function _(n) {
	let l = rj(e);
	f.value &&
		l &&
		(d.value || (d.value = l.animate(e4(t), r)),
		o && d.value.persist(),
		1 !== s && (d.value.playbackRate = s),
		n && !i ? d.value.pause() : O(),
		null == c || c(d.value));
});
/** @line 863 */
() => {
	if (!animate.value) return;
	store.pending = animate.value.pending;
	store.playState = animate.value.playState;
	store.replaceState = animate.value.replaceState;
	store.startTime = animate.value.startTime;
	store.currentTime = animate.value.currentTime;
	store.timeline = animate.value.timeline;
	store.playbackRate = animate.value.playbackRate;
};
/** @line 863 */
() => {
	p.value &&
		((h.pending = p.value.pending),
		(h.playState = p.value.playState),
		(h.replaceState = p.value.replaceState),
		(h.startTime = p.value.startTime),
		(h.currentTime = p.value.currentTime),
		(h.timeline = p.value.timeline),
		(h.playbackRate = p.value.playbackRate));
};
/** @line 904 */
(function useAsyncQueue(tasks, options) {
	const { interrupt = true, onError = noop, onFinished = noop, signal } = options || {};
	const promiseState = {
		aborted: "aborted",
		fulfilled: "fulfilled",
		pending: "pending",
		rejected: "rejected",
	};
	const initialResult = Array.from(Array.from({ length: tasks.length }), () => ({
		state: promiseState.pending,
		data: null,
	}));
	const result = reactive(initialResult);
	const activeIndex = shallowRef(-1);
	if (!tasks || tasks.length === 0) {
		onFinished();
		return {
			activeIndex,
			result,
		};
	}
	function updateResult(state, res) {
		activeIndex.value++;
		result[activeIndex.value].data = res;
		result[activeIndex.value].state = state;
	}
	tasks.reduce((prev, curr) => {
		return prev
			.then((prevRes) => {
				var _result$activeIndex$v;
				if (signal === null || signal === void 0 ? void 0 : signal.aborted) {
					updateResult(promiseState.aborted, /* @__PURE__ */ new Error("aborted"));
					return;
				}
				if (
					((_result$activeIndex$v = result[activeIndex.value]) === null ||
					_result$activeIndex$v === void 0
						? void 0
						: _result$activeIndex$v.state) === promiseState.rejected &&
					interrupt
				) {
					onFinished();
					return;
				}
				const done = curr(prevRes).then((currentRes) => {
					updateResult(promiseState.fulfilled, currentRes);
					if (activeIndex.value === tasks.length - 1) onFinished();
					return currentRes;
				});
				if (!signal) return done;
				return Promise.race([done, whenAborted(signal)]);
			})
			.catch((e) => {
				if (signal === null || signal === void 0 ? void 0 : signal.aborted) {
					updateResult(promiseState.aborted, e);
					return e;
				}
				updateResult(promiseState.rejected, e);
				onError();
				if (activeIndex.value === tasks.length - 1) onFinished();
				return e;
			});
	}, Promise.resolve());
	return {
		activeIndex,
		result,
	};
});
/** @line 904 */
(function Jc(e, t) {
	let { interrupt: n = !0, onError: r = X, onFinished: o = X, signal: i } = t || {},
		s = { aborted: "aborted", fulfilled: "fulfilled", pending: "pending", rejected: "rejected" },
		l = Array.from(Array.from({ length: e.length }), () => ({ state: s.pending, data: null })),
		a = re(l),
		c = b(-1);
	if (!e || e.length === 0) return (o(), { activeIndex: c, result: a });
	function u(f, d) {
		(c.value++, (a[c.value].data = d), (a[c.value].state = f));
	}
	return (
		e.reduce(
			(f, d) =>
				f
					.then((p) => {
						var h;
						if (i?.aborted) {
							u(s.aborted, new Error("aborted"));
							return;
						}
						if (
							((h = a[c.value]) === null || h === void 0 ? void 0 : h.state) === s.rejected &&
							n
						) {
							o();
							return;
						}
						let y = d(p).then((m) => (u(s.fulfilled, m), c.value === e.length - 1 && o(), m));
						return i ? Promise.race([y, Zc(i)]) : y;
					})
					.catch((p) =>
						i?.aborted
							? (u(s.aborted, p), p)
							: (u(s.rejected, p), r(), c.value === e.length - 1 && o(), p),
					),
			Promise.resolve(),
		),
		{ activeIndex: c, result: a }
	);
});
/** @line 904 */
(function r1(e, t) {
	let { interrupt: n = !0, onError: l = nY, onFinished: r = nY, signal: a } = t || {},
		i = "aborted",
		u = "rejected",
		o = eB(Array.from(Array.from({ length: e.length }), () => ({ state: "pending", data: null }))),
		s = e1(-1);
	if (!e || 0 === e.length) return (r(), { activeIndex: s, result: o });
	function c(e, t) {
		(s.value++, (o[s.value].data = t), (o[s.value].state = e));
	}
	return (
		e.reduce(
			(t, v) =>
				t
					.then((t) => {
						var l, f;
						if (null == a ? void 0 : a.aborted) return void c(i, Error("aborted"));
						if ((null == (l = o[s.value]) ? void 0 : l.state) === u && n) return void r();
						let d = v(t).then((t) => (c("fulfilled", t), s.value === e.length - 1 && r(), t));
						return a
							? Promise.race([
									d,
									((f = a),
									new Promise((e, t) => {
										let n = Error("aborted");
										f.aborted ? t(n) : f.addEventListener("abort", () => t(n), { once: !0 });
									})),
								])
							: d;
					})
					.catch(
						(t) => (
							(null == a ? void 0 : a.aborted)
								? c(i, t)
								: (c(u, t), l(), s.value === e.length - 1 && r()),
							t
						),
					),
			Promise.resolve(),
		),
		{ activeIndex: s, result: o }
	);
});
/** @line 930 */
(prev, curr) => {
	return prev
		.then((prevRes) => {
			var _result$activeIndex$v;
			if (signal === null || signal === void 0 ? void 0 : signal.aborted) {
				updateResult(promiseState.aborted, /* @__PURE__ */ new Error("aborted"));
				return;
			}
			if (
				((_result$activeIndex$v = result[activeIndex.value]) === null ||
				_result$activeIndex$v === void 0
					? void 0
					: _result$activeIndex$v.state) === promiseState.rejected &&
				interrupt
			) {
				onFinished();
				return;
			}
			const done = curr(prevRes).then((currentRes) => {
				updateResult(promiseState.fulfilled, currentRes);
				if (activeIndex.value === tasks.length - 1) onFinished();
				return currentRes;
			});
			if (!signal) return done;
			return Promise.race([done, whenAborted(signal)]);
		})
		.catch((e) => {
			if (signal === null || signal === void 0 ? void 0 : signal.aborted) {
				updateResult(promiseState.aborted, e);
				return e;
			}
			updateResult(promiseState.rejected, e);
			onError();
			if (activeIndex.value === tasks.length - 1) onFinished();
			return e;
		});
};
/** @line 930 */
(f, d) =>
	f
		.then((p) => {
			var h;
			if (i?.aborted) {
				u(s.aborted, new Error("aborted"));
				return;
			}
			if (((h = a[c.value]) === null || h === void 0 ? void 0 : h.state) === s.rejected && n) {
				o();
				return;
			}
			let y = d(p).then((m) => (u(s.fulfilled, m), c.value === e.length - 1 && o(), m));
			return i ? Promise.race([y, Zc(i)]) : y;
		})
		.catch((p) =>
			i?.aborted
				? (u(s.aborted, p), p)
				: (u(s.rejected, p), r(), c.value === e.length - 1 && o(), p),
		);
/** @line 931 */
(prevRes) => {
	var _result$activeIndex$v;
	if (signal === null || signal === void 0 ? void 0 : signal.aborted) {
		updateResult(promiseState.aborted, /* @__PURE__ */ new Error("aborted"));
		return;
	}
	if (
		((_result$activeIndex$v = result[activeIndex.value]) === null ||
		_result$activeIndex$v === void 0
			? void 0
			: _result$activeIndex$v.state) === promiseState.rejected &&
		interrupt
	) {
		onFinished();
		return;
	}
	const done = curr(prevRes).then((currentRes) => {
		updateResult(promiseState.fulfilled, currentRes);
		if (activeIndex.value === tasks.length - 1) onFinished();
		return currentRes;
	});
	if (!signal) return done;
	return Promise.race([done, whenAborted(signal)]);
};
/** @line 931 */
(p) => {
	var h;
	if (i?.aborted) {
		u(s.aborted, new Error("aborted"));
		return;
	}
	if (((h = a[c.value]) === null || h === void 0 ? void 0 : h.state) === s.rejected && n) {
		o();
		return;
	}
	let y = d(p).then((m) => (u(s.fulfilled, m), c.value === e.length - 1 && o(), m));
	return i ? Promise.race([y, Zc(i)]) : y;
};
/** @line 931 */
(t) => {
	var l, f;
	if (null == a ? void 0 : a.aborted) return void c(i, Error("aborted"));
	if ((null == (l = o[s.value]) ? void 0 : l.state) === u && n) return void r();
	let d = v(t).then((t) => (c("fulfilled", t), s.value === e.length - 1 && r(), t));
	return a
		? Promise.race([
				d,
				((f = a),
				new Promise((e, t) => {
					let n = Error("aborted");
					f.aborted ? t(n) : f.addEventListener("abort", () => t(n), { once: !0 });
				})),
			])
		: d;
};
/** @line 948 */
(e) => {
	if (signal === null || signal === void 0 ? void 0 : signal.aborted) {
		updateResult(promiseState.aborted, e);
		return e;
	}
	updateResult(promiseState.rejected, e);
	onError();
	if (activeIndex.value === tasks.length - 1) onFinished();
	return e;
};
/** @line 948 */
(p) =>
	i?.aborted ? (u(s.aborted, p), p) : (u(s.rejected, p), r(), c.value === e.length - 1 && o(), p);
/** @line 948 */
(t) => (
	(null == a ? void 0 : a.aborted) ? c(i, t) : (c(u, t), l(), s.value === e.length - 1 && r()),
	t
);
/** @line 964 */
(function whenAborted(signal) {
	return new Promise((resolve, reject) => {
		const error = /* @__PURE__ */ new Error("aborted");
		if (signal.aborted) reject(error);
		else signal.addEventListener("abort", () => reject(error), { once: true });
	});
});
/** @line 964 */
(function Zc(e) {
	return new Promise((t, n) => {
		let r = new Error("aborted");
		e.aborted ? n(r) : e.addEventListener("abort", () => n(r), { once: !0 });
	});
});
/** @line 965 */
(resolve, reject) => {
	const error = /* @__PURE__ */ new Error("aborted");
	if (signal.aborted) reject(error);
	else signal.addEventListener("abort", () => reject(error), { once: true });
};
/** @line 965 */
(t, n) => {
	let r = new Error("aborted");
	e.aborted ? n(r) : e.addEventListener("abort", () => n(r), { once: !0 });
};
/** @line 965 */
(e, t) => {
	let n = Error("aborted");
	f.aborted ? t(n) : f.addEventListener("abort", () => t(n), { once: !0 });
};
/** @line 981 */
(function useAsyncState(promise, initialState, options) {
	var _globalThis$reportErr;
	const {
		immediate = true,
		delay = 0,
		onError = (_globalThis$reportErr = globalThis.reportError) !== null &&
		_globalThis$reportErr !== void 0
			? _globalThis$reportErr
			: noop,
		onSuccess = noop,
		resetOnExecute = true,
		shallow = true,
		throwError,
	} = options !== null && options !== void 0 ? options : {};
	const state = shallow ? shallowRef(initialState) : ref(initialState);
	const isReady = shallowRef(false);
	const isLoading = shallowRef(false);
	const error = shallowRef(void 0);
	let executionsCount = 0;
	async function execute(delay2 = 0, ...args) {
		const executionId = (executionsCount += 1);
		if (resetOnExecute) state.value = toValue(initialState);
		error.value = void 0;
		isReady.value = false;
		isLoading.value = true;
		if (delay2 > 0) await promiseTimeout(delay2);
		const _promise = typeof promise === "function" ? promise(...args) : promise;
		try {
			const data = await _promise;
			if (executionId === executionsCount) {
				state.value = data;
				isReady.value = true;
			}
			onSuccess(data);
			return data;
		} catch (e) {
			if (executionId === executionsCount) error.value = e;
			onError(e);
			if (throwError) throw e;
		} finally {
			if (executionId === executionsCount) isLoading.value = false;
		}
	}
	if (immediate) execute(delay);
	const shell = {
		state,
		isReady,
		isLoading,
		error,
		execute,
		executeImmediate: (...args) => execute(0, ...args),
	};
	function waitUntilIsLoaded() {
		return new Promise((resolve, reject) => {
			until(isLoading)
				.toBe(false)
				.then(() => resolve(shell))
				.catch(reject);
		});
	}
	return {
		...shell,
		then(onFulfilled, onRejected) {
			return waitUntilIsLoaded().then(onFulfilled, onRejected);
		},
	};
});
/** @line 981 */
(function us(e, t, n) {
	var r;
	let {
			immediate: o = !0,
			delay: i = 0,
			onError: s = (r = globalThis.reportError) !== null && r !== void 0 ? r : X,
			onSuccess: l = X,
			resetOnExecute: a = !0,
			shallow: c = !0,
			throwError: u,
		} = n ?? {},
		f = c ? b(t) : J(t),
		d = b(!1),
		p = b(!1),
		h = b(void 0),
		y = 0;
	async function m(_ = 0, ...O) {
		let w = (y += 1);
		(a && (f.value = g(t)),
			(h.value = void 0),
			(d.value = !1),
			(p.value = !0),
			_ > 0 && (await Rt(_)));
		let x = typeof e == "function" ? e(...O) : e;
		try {
			let N = await x;
			return (w === y && ((f.value = N), (d.value = !0)), l(N), N);
		} catch (N) {
			if ((w === y && (h.value = N), s(N), u)) throw N;
		} finally {
			w === y && (p.value = !1);
		}
	}
	o && m(i);
	let E = {
		state: f,
		isReady: d,
		isLoading: p,
		error: h,
		execute: m,
		executeImmediate: (..._) => m(0, ..._),
	};
	function v() {
		return new Promise((_, O) => {
			$t(p)
				.toBe(!1)
				.then(() => _(E))
				.catch(O);
		});
	}
	return {
		...E,
		then(_, O) {
			return v().then(_, O);
		},
	};
});
/** @line 981 */
(function r2(e, t, n) {
	var l;
	let {
			immediate: r = !0,
			delay: a = 0,
			onError: i = null != (l = globalThis.reportError) ? l : nY,
			onSuccess: u = nY,
			resetOnExecute: o = !0,
			shallow: s = !0,
			throwError: c,
		} = null != n ? n : {},
		v = s ? e1(t) : e0(t),
		f = e1(!1),
		d = e1(!1),
		p = e1(void 0),
		h = 0;
	async function m(n = 0, ...l) {
		let r = (h += 1);
		(o && (v.value = e4(t)),
			(p.value = void 0),
			(f.value = !1),
			(d.value = !0),
			n > 0 && (await n6(n)));
		let a = "function" == typeof e ? e(...l) : e;
		try {
			let e = await a;
			return (r === h && ((v.value = e), (f.value = !0)), u(e), e);
		} catch (e) {
			if ((r === h && (p.value = e), i(e), c)) throw e;
		} finally {
			r === h && (d.value = !1);
		}
	}
	r && m(a);
	let g = {
		state: v,
		isReady: f,
		isLoading: d,
		error: p,
		execute: m,
		executeImmediate: (...e) => m(0, ...e),
	};
	return {
		...g,
		then: (e, t) =>
			new Promise((e, t) => {
				lY(d)
					.toBe(!1)
					.then(() => e(g))
					.catch(t);
			}).then(e, t),
	};
});
/** @line 981 */
(e, t) =>
	new Promise((e, t) => {
		lY(d)
			.toBe(!1)
			.then(() => e(g))
			.catch(t);
	}).then(e, t);
/** @line 989 */
(async function execute(delay2 = 0, ...args) {
	const executionId = (executionsCount += 1);
	if (resetOnExecute) state.value = toValue(initialState);
	error.value = void 0;
	isReady.value = false;
	isLoading.value = true;
	if (delay2 > 0) await promiseTimeout(delay2);
	const _promise = typeof promise === "function" ? promise(...args) : promise;
	try {
		const data = await _promise;
		if (executionId === executionsCount) {
			state.value = data;
			isReady.value = true;
		}
		onSuccess(data);
		return data;
	} catch (e) {
		if (executionId === executionsCount) error.value = e;
		onError(e);
		if (throwError) throw e;
	} finally {
		if (executionId === executionsCount) isLoading.value = false;
	}
});
/** @line 989 */
(async function m(_ = 0, ...O) {
	let w = (y += 1);
	(a && (f.value = g(t)),
		(h.value = void 0),
		(d.value = !1),
		(p.value = !0),
		_ > 0 && (await Rt(_)));
	let x = typeof e == "function" ? e(...O) : e;
	try {
		let N = await x;
		return (w === y && ((f.value = N), (d.value = !0)), l(N), N);
	} catch (N) {
		if ((w === y && (h.value = N), s(N), u)) throw N;
	} finally {
		w === y && (p.value = !1);
	}
});
/** @line 989 */
(async function m(n = 0, ...l) {
	let r = (h += 1);
	(o && (v.value = e4(t)),
		(p.value = void 0),
		(f.value = !1),
		(d.value = !0),
		n > 0 && (await n6(n)));
	let a = "function" == typeof e ? e(...l) : e;
	try {
		let e = await a;
		return (r === h && ((v.value = e), (f.value = !0)), u(e), e);
	} catch (e) {
		if ((r === h && (p.value = e), i(e), c)) throw e;
	} finally {
		r === h && (d.value = !1);
	}
});
/** @line 1022 */
(function waitUntilIsLoaded() {
	return new Promise((resolve, reject) => {
		until(isLoading)
			.toBe(false)
			.then(() => resolve(shell))
			.catch(reject);
	});
});
/** @line 1022 */
(function v() {
	return new Promise((_, O) => {
		$t(p)
			.toBe(!1)
			.then(() => _(E))
			.catch(O);
	});
});
/** @line 1042 */
(function getDefaultSerialization(target) {
	if (!target) return defaults.null;
	if (target instanceof Map) return defaults.map;
	else if (target instanceof Set) return defaults.set;
	else if (Array.isArray(target)) return defaults.array;
	else return defaults.object;
});
/** @line 1042 */
(function Qc(e) {
	return e
		? e instanceof Map
			? an.map
			: e instanceof Set
				? an.set
				: Array.isArray(e)
					? an.array
					: an.object
		: an.null;
});
/** @line 1050 */
(function useBase64(target, options) {
	const base64 = shallowRef("");
	const promise = shallowRef();
	function execute() {
		if (!isClient) return;
		promise.value = new Promise((resolve, reject) => {
			try {
				const _target = toValue(target);
				if (_target == null) resolve("");
				else if (typeof _target === "string")
					resolve(blobToBase64(new Blob([_target], { type: "text/plain" })));
				else if (_target instanceof Blob) resolve(blobToBase64(_target));
				else if (_target instanceof ArrayBuffer)
					resolve(window.btoa(String.fromCharCode(...new Uint8Array(_target))));
				else if (_target instanceof HTMLCanvasElement)
					resolve(
						_target.toDataURL(
							options === null || options === void 0 ? void 0 : options.type,
							options === null || options === void 0 ? void 0 : options.quality,
						),
					);
				else if (_target instanceof HTMLImageElement) {
					const img = _target.cloneNode(false);
					img.crossOrigin = "Anonymous";
					imgLoaded(img)
						.then(() => {
							const canvas = document.createElement("canvas");
							const ctx = canvas.getContext("2d");
							canvas.width = img.width;
							canvas.height = img.height;
							ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
							resolve(
								canvas.toDataURL(
									options === null || options === void 0 ? void 0 : options.type,
									options === null || options === void 0 ? void 0 : options.quality,
								),
							);
						})
						.catch(reject);
				} else if (typeof _target === "object") {
					const serialized = (
						(options === null || options === void 0 ? void 0 : options.serializer) ||
						getDefaultSerialization(_target)
					)(_target);
					return resolve(blobToBase64(new Blob([serialized], { type: "application/json" })));
				} else reject(/* @__PURE__ */ new Error("target is unsupported types"));
			} catch (error) {
				reject(error);
			}
		});
		promise.value.then((res) => {
			base64.value =
				(options === null || options === void 0 ? void 0 : options.dataUrl) === false
					? res.replace(/^data:.*?;base64,/, "")
					: res;
		});
		return promise.value;
	}
	if (isRef(target) || typeof target === "function") watch2(target, execute, { immediate: true });
	else execute();
	return {
		base64,
		promise,
		execute,
	};
});
/** @line 1050 */
(function eu(e, t) {
	let n = b(""),
		r = b();
	function o() {
		if (se)
			return (
				(r.value = new Promise((i, s) => {
					try {
						let l = g(e);
						if (l == null) i("");
						else if (typeof l == "string") i(go(new Blob([l], { type: "text/plain" })));
						else if (l instanceof Blob) i(go(l));
						else if (l instanceof ArrayBuffer)
							i(window.btoa(String.fromCharCode(...new Uint8Array(l))));
						else if (l instanceof HTMLCanvasElement) i(l.toDataURL(t?.type, t?.quality));
						else if (l instanceof HTMLImageElement) {
							let a = l.cloneNode(!1);
							((a.crossOrigin = "Anonymous"),
								tu(a)
									.then(() => {
										let c = document.createElement("canvas"),
											u = c.getContext("2d");
										((c.width = a.width),
											(c.height = a.height),
											u.drawImage(a, 0, 0, c.width, c.height),
											i(c.toDataURL(t?.type, t?.quality)));
									})
									.catch(s));
						} else if (typeof l == "object") {
							let a = (t?.serializer || Qc(l))(l);
							return i(go(new Blob([a], { type: "application/json" })));
						} else s(new Error("target is unsupported types"));
					} catch (l) {
						s(l);
					}
				})),
				r.value.then((i) => {
					n.value = t?.dataUrl === !1 ? i.replace(/^data:.*?;base64,/, "") : i;
				}),
				r.value
			);
	}
	return (
		z(e) || typeof e == "function" ? M(e, o, { immediate: !0 }) : o(),
		{ base64: n, promise: r, execute: o }
	);
});
/** @line 1053 */
(function execute() {
	if (!isClient) return;
	promise.value = new Promise((resolve, reject) => {
		try {
			const _target = toValue(target);
			if (_target == null) resolve("");
			else if (typeof _target === "string")
				resolve(blobToBase64(new Blob([_target], { type: "text/plain" })));
			else if (_target instanceof Blob) resolve(blobToBase64(_target));
			else if (_target instanceof ArrayBuffer)
				resolve(window.btoa(String.fromCharCode(...new Uint8Array(_target))));
			else if (_target instanceof HTMLCanvasElement)
				resolve(
					_target.toDataURL(
						options === null || options === void 0 ? void 0 : options.type,
						options === null || options === void 0 ? void 0 : options.quality,
					),
				);
			else if (_target instanceof HTMLImageElement) {
				const img = _target.cloneNode(false);
				img.crossOrigin = "Anonymous";
				imgLoaded(img)
					.then(() => {
						const canvas = document.createElement("canvas");
						const ctx = canvas.getContext("2d");
						canvas.width = img.width;
						canvas.height = img.height;
						ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
						resolve(
							canvas.toDataURL(
								options === null || options === void 0 ? void 0 : options.type,
								options === null || options === void 0 ? void 0 : options.quality,
							),
						);
					})
					.catch(reject);
			} else if (typeof _target === "object") {
				const serialized = (
					(options === null || options === void 0 ? void 0 : options.serializer) ||
					getDefaultSerialization(_target)
				)(_target);
				return resolve(blobToBase64(new Blob([serialized], { type: "application/json" })));
			} else reject(/* @__PURE__ */ new Error("target is unsupported types"));
		} catch (error) {
			reject(error);
		}
	});
	promise.value.then((res) => {
		base64.value =
			(options === null || options === void 0 ? void 0 : options.dataUrl) === false
				? res.replace(/^data:.*?;base64,/, "")
				: res;
	});
	return promise.value;
});
/** @line 1053 */
(function o() {
	if (se)
		return (
			(r.value = new Promise((i, s) => {
				try {
					let l = g(e);
					if (l == null) i("");
					else if (typeof l == "string") i(go(new Blob([l], { type: "text/plain" })));
					else if (l instanceof Blob) i(go(l));
					else if (l instanceof ArrayBuffer)
						i(window.btoa(String.fromCharCode(...new Uint8Array(l))));
					else if (l instanceof HTMLCanvasElement) i(l.toDataURL(t?.type, t?.quality));
					else if (l instanceof HTMLImageElement) {
						let a = l.cloneNode(!1);
						((a.crossOrigin = "Anonymous"),
							tu(a)
								.then(() => {
									let c = document.createElement("canvas"),
										u = c.getContext("2d");
									((c.width = a.width),
										(c.height = a.height),
										u.drawImage(a, 0, 0, c.width, c.height),
										i(c.toDataURL(t?.type, t?.quality)));
								})
								.catch(s));
					} else if (typeof l == "object") {
						let a = (t?.serializer || Qc(l))(l);
						return i(go(new Blob([a], { type: "application/json" })));
					} else s(new Error("target is unsupported types"));
				} catch (l) {
					s(l);
				}
			})),
			r.value.then((i) => {
				n.value = t?.dataUrl === !1 ? i.replace(/^data:.*?;base64,/, "") : i;
			}),
			r.value
		);
});
/** @line 1053 */
(function r() {
	if (nN)
		return (
			(l.value = new Promise((n, l) => {
				try {
					var r, a;
					let i = e4(e);
					if (null == i) n("");
					else if ("string" == typeof i) n(r7(new Blob([i], { type: "text/plain" })));
					else if (i instanceof Blob) n(r7(i));
					else if (i instanceof ArrayBuffer)
						n(window.btoa(String.fromCharCode(...new Uint8Array(i))));
					else if (i instanceof HTMLCanvasElement)
						n(i.toDataURL(null == t ? void 0 : t.type, null == t ? void 0 : t.quality));
					else if (i instanceof HTMLImageElement) {
						let e = i.cloneNode(!1);
						((e.crossOrigin = "Anonymous"),
							((r = e),
							new Promise((e, t) => {
								r.complete
									? e()
									: ((r.onload = () => {
											e();
										}),
										(r.onerror = t));
							}))
								.then(() => {
									let l = document.createElement("canvas"),
										r = l.getContext("2d");
									((l.width = e.width),
										(l.height = e.height),
										r.drawImage(e, 0, 0, l.width, l.height),
										n(l.toDataURL(null == t ? void 0 : t.type, null == t ? void 0 : t.quality)));
								})
								.catch(l));
					} else if ("object" == typeof i) {
						let e = (
							(null == t ? void 0 : t.serializer) ||
							((a = i)
								? a instanceof Map
									? r5
									: a instanceof Set
										? r4
										: Array.isArray(a)
											? r6
											: r3
								: r8)
						)(i);
						return n(r7(new Blob([e], { type: "application/json" })));
					} else l(Error("target is unsupported types"));
				} catch (e) {
					l(e);
				}
			})),
			l.value.then((e) => {
				n.value = (null == t ? void 0 : t.dataUrl) === !1 ? e.replace(/^data:.*?;base64,/, "") : e;
			}),
			l.value
		);
});
/** @line 1055 */
(resolve, reject) => {
	try {
		const _target = toValue(target);
		if (_target == null) resolve("");
		else if (typeof _target === "string")
			resolve(blobToBase64(new Blob([_target], { type: "text/plain" })));
		else if (_target instanceof Blob) resolve(blobToBase64(_target));
		else if (_target instanceof ArrayBuffer)
			resolve(window.btoa(String.fromCharCode(...new Uint8Array(_target))));
		else if (_target instanceof HTMLCanvasElement)
			resolve(
				_target.toDataURL(
					options === null || options === void 0 ? void 0 : options.type,
					options === null || options === void 0 ? void 0 : options.quality,
				),
			);
		else if (_target instanceof HTMLImageElement) {
			const img = _target.cloneNode(false);
			img.crossOrigin = "Anonymous";
			imgLoaded(img)
				.then(() => {
					const canvas = document.createElement("canvas");
					const ctx = canvas.getContext("2d");
					canvas.width = img.width;
					canvas.height = img.height;
					ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
					resolve(
						canvas.toDataURL(
							options === null || options === void 0 ? void 0 : options.type,
							options === null || options === void 0 ? void 0 : options.quality,
						),
					);
				})
				.catch(reject);
		} else if (typeof _target === "object") {
			const serialized = (
				(options === null || options === void 0 ? void 0 : options.serializer) ||
				getDefaultSerialization(_target)
			)(_target);
			return resolve(blobToBase64(new Blob([serialized], { type: "application/json" })));
		} else reject(/* @__PURE__ */ new Error("target is unsupported types"));
	} catch (error) {
		reject(error);
	}
};
/** @line 1055 */
(i, s) => {
	try {
		let l = g(e);
		if (l == null) i("");
		else if (typeof l == "string") i(go(new Blob([l], { type: "text/plain" })));
		else if (l instanceof Blob) i(go(l));
		else if (l instanceof ArrayBuffer) i(window.btoa(String.fromCharCode(...new Uint8Array(l))));
		else if (l instanceof HTMLCanvasElement) i(l.toDataURL(t?.type, t?.quality));
		else if (l instanceof HTMLImageElement) {
			let a = l.cloneNode(!1);
			((a.crossOrigin = "Anonymous"),
				tu(a)
					.then(() => {
						let c = document.createElement("canvas"),
							u = c.getContext("2d");
						((c.width = a.width),
							(c.height = a.height),
							u.drawImage(a, 0, 0, c.width, c.height),
							i(c.toDataURL(t?.type, t?.quality)));
					})
					.catch(s));
		} else if (typeof l == "object") {
			let a = (t?.serializer || Qc(l))(l);
			return i(go(new Blob([a], { type: "application/json" })));
		} else s(new Error("target is unsupported types"));
	} catch (l) {
		s(l);
	}
};
/** @line 1055 */
(n, l) => {
	try {
		var r, a;
		let i = e4(e);
		if (null == i) n("");
		else if ("string" == typeof i) n(r7(new Blob([i], { type: "text/plain" })));
		else if (i instanceof Blob) n(r7(i));
		else if (i instanceof ArrayBuffer) n(window.btoa(String.fromCharCode(...new Uint8Array(i))));
		else if (i instanceof HTMLCanvasElement)
			n(i.toDataURL(null == t ? void 0 : t.type, null == t ? void 0 : t.quality));
		else if (i instanceof HTMLImageElement) {
			let e = i.cloneNode(!1);
			((e.crossOrigin = "Anonymous"),
				((r = e),
				new Promise((e, t) => {
					r.complete
						? e()
						: ((r.onload = () => {
								e();
							}),
							(r.onerror = t));
				}))
					.then(() => {
						let l = document.createElement("canvas"),
							r = l.getContext("2d");
						((l.width = e.width),
							(l.height = e.height),
							r.drawImage(e, 0, 0, l.width, l.height),
							n(l.toDataURL(null == t ? void 0 : t.type, null == t ? void 0 : t.quality)));
					})
					.catch(l));
		} else if ("object" == typeof i) {
			let e = (
				(null == t ? void 0 : t.serializer) ||
				((a = i)
					? a instanceof Map
						? r5
						: a instanceof Set
							? r4
							: Array.isArray(a)
								? r6
								: r3
					: r8)
			)(i);
			return n(r7(new Blob([e], { type: "application/json" })));
		} else l(Error("target is unsupported types"));
	} catch (e) {
		l(e);
	}
};
/** @line 1066 */
() => {
	const canvas = document.createElement("canvas");
	const ctx = canvas.getContext("2d");
	canvas.width = img.width;
	canvas.height = img.height;
	ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
	resolve(
		canvas.toDataURL(
			options === null || options === void 0 ? void 0 : options.type,
			options === null || options === void 0 ? void 0 : options.quality,
		),
	);
};
/** @line 1066 */
() => {
	let c = document.createElement("canvas"),
		u = c.getContext("2d");
	((c.width = a.width),
		(c.height = a.height),
		u.drawImage(a, 0, 0, c.width, c.height),
		i(c.toDataURL(t?.type, t?.quality)));
};
/** @line 1066 */
() => {
	let l = document.createElement("canvas"),
		r = l.getContext("2d");
	((l.width = e.width),
		(l.height = e.height),
		r.drawImage(e, 0, 0, l.width, l.height),
		n(l.toDataURL(null == t ? void 0 : t.type, null == t ? void 0 : t.quality)));
};
/** @line 1082 */
(res) => {
	base64.value =
		(options === null || options === void 0 ? void 0 : options.dataUrl) === false
			? res.replace(/^data:.*?;base64,/, "")
			: res;
};
/** @line 1095 */
(function imgLoaded(img) {
	return new Promise((resolve, reject) => {
		if (!img.complete) {
			img.onload = () => {
				resolve();
			};
			img.onerror = reject;
		} else resolve();
	});
});
/** @line 1095 */
(function tu(e) {
	return new Promise((t, n) => {
		e.complete
			? t()
			: ((e.onload = () => {
					t();
				}),
				(e.onerror = n));
	});
});
/** @line 1105 */
(function blobToBase64(blob) {
	return new Promise((resolve, reject) => {
		const fr = new FileReader();
		fr.onload = (e) => {
			resolve(e.target.result);
		};
		fr.onerror = reject;
		fr.readAsDataURL(blob);
	});
});
/** @line 1105 */
(function go(e) {
	return new Promise((t, n) => {
		let r = new FileReader();
		((r.onload = (o) => {
			t(o.target.result);
		}),
			(r.onerror = n),
			r.readAsDataURL(e));
	});
});
/** @line 1106 */
(resolve, reject) => {
	const fr = new FileReader();
	fr.onload = (e) => {
		resolve(e.target.result);
	};
	fr.onerror = reject;
	fr.readAsDataURL(blob);
};
/** @line 1106 */
(t, n) => {
	let r = new FileReader();
	((r.onload = (o) => {
		t(o.target.result);
	}),
		(r.onerror = n),
		r.readAsDataURL(e));
};
/** @line 1123 */
(function useBattery(options = {}) {
	const { navigator: navigator2 = defaultNavigator } = options;
	const events2 = ["chargingchange", "chargingtimechange", "dischargingtimechange", "levelchange"];
	const isSupported = /* @__PURE__ */ useSupported(
		() => navigator2 && "getBattery" in navigator2 && typeof navigator2.getBattery === "function",
	);
	const charging = shallowRef(false);
	const chargingTime = shallowRef(0);
	const dischargingTime = shallowRef(0);
	const level = shallowRef(1);
	let battery;
	function updateBatteryInfo() {
		charging.value = this.charging;
		chargingTime.value = this.chargingTime || 0;
		dischargingTime.value = this.dischargingTime || 0;
		level.value = this.level;
	}
	if (isSupported.value)
		navigator2.getBattery().then((_battery) => {
			battery = _battery;
			updateBatteryInfo.call(battery);
			useEventListener(battery, events2, updateBatteryInfo, { passive: true });
		});
	return {
		isSupported,
		charging: shallowReadonly(charging),
		chargingTime: shallowReadonly(chargingTime),
		dischargingTime: shallowReadonly(dischargingTime),
		level: shallowReadonly(level),
	};
});
/** @line 1123 */
(function nu(e = {}) {
	let { navigator: t = be } = e,
		n = ["chargingchange", "chargingtimechange", "dischargingtimechange", "levelchange"],
		r = q(() => t && "getBattery" in t && typeof t.getBattery == "function"),
		o = b(!1),
		i = b(0),
		s = b(0),
		l = b(1),
		a;
	function c() {
		((o.value = this.charging),
			(i.value = this.chargingTime || 0),
			(s.value = this.dischargingTime || 0),
			(l.value = this.level));
	}
	return (
		r.value &&
			t.getBattery().then((u) => {
				((a = u), c.call(a), A(a, n, c, { passive: !0 }));
			}),
		{ isSupported: r, charging: U(o), chargingTime: U(i), dischargingTime: U(s), level: U(l) }
	);
});
/** @line 1123 */
(function ae(e = {}) {
	let t,
		{ navigator: n = rF } = e,
		l = ["chargingchange", "chargingtimechange", "dischargingtimechange", "levelchange"],
		r = rB(() => n && "getBattery" in n && "function" == typeof n.getBattery),
		a = e1(!1),
		i = e1(0),
		u = e1(0),
		o = e1(1);
	function s() {
		((a.value = this.charging),
			(i.value = this.chargingTime || 0),
			(u.value = this.dischargingTime || 0),
			(o.value = this.level));
	}
	return (
		r.value &&
			n.getBattery().then((e) => {
				((t = e), s.call(t), rN(t, l, s, { passive: !0 }));
			}),
		{ isSupported: r, charging: eH(a), chargingTime: eH(i), dischargingTime: eH(u), level: eH(o) }
	);
});
/** @line 1137 */
(function updateBatteryInfo() {
	charging.value = this.charging;
	chargingTime.value = this.chargingTime || 0;
	dischargingTime.value = this.dischargingTime || 0;
	level.value = this.level;
});
/** @line 1137 */
(function c() {
	((o.value = this.charging),
		(i.value = this.chargingTime || 0),
		(s.value = this.dischargingTime || 0),
		(l.value = this.level));
});
/** @line 1158 */
(function useBluetooth(options) {
	let { acceptAllDevices = false } = options || {};
	const {
		filters = void 0,
		optionalServices = void 0,
		navigator: navigator2 = defaultNavigator,
	} = options || {};
	const isSupported = /* @__PURE__ */ useSupported(() => navigator2 && "bluetooth" in navigator2);
	const device = shallowRef();
	const error = shallowRef(null);
	watch2(device, () => {
		connectToBluetoothGATTServer();
	});
	async function requestDevice() {
		if (!isSupported.value) return;
		error.value = null;
		if (filters && filters.length > 0) acceptAllDevices = false;
		try {
			device.value = await (navigator2 === null || navigator2 === void 0
				? void 0
				: navigator2.bluetooth.requestDevice({
						acceptAllDevices,
						filters,
						optionalServices,
					}));
		} catch (err) {
			error.value = err;
		}
	}
	const server = shallowRef();
	const isConnected = shallowRef(false);
	function reset() {
		isConnected.value = false;
		device.value = void 0;
		server.value = void 0;
	}
	async function connectToBluetoothGATTServer() {
		error.value = null;
		if (device.value && device.value.gatt)
			try {
				server.value = await device.value.gatt.connect();
				isConnected.value = server.value.connected;
			} catch (err) {
				error.value = err;
			}
	}
	tryOnMounted(() => {
		useEventListener(device, "gattserverdisconnected", reset, {
			passive: true,
			once: true,
		});
		connectToBluetoothGATTServer();
	});
	tryOnScopeDispose(() => {
		var _device$value$gatt;
		if (device.value)
			(_device$value$gatt = device.value.gatt) === null ||
				_device$value$gatt === void 0 ||
				_device$value$gatt.disconnect();
	});
	return {
		isSupported,
		isConnected: shallowReadonly(isConnected),
		device,
		requestDevice,
		server,
		error,
	};
});
/** @line 1158 */
(function ru(e) {
	let { acceptAllDevices: t = !1 } = e || {},
		{ filters: n = void 0, optionalServices: r = void 0, navigator: o = be } = e || {},
		i = q(() => o && "bluetooth" in o),
		s = b(),
		l = b(null);
	M(s, () => {
		d();
	});
	async function a() {
		if (i.value) {
			((l.value = null), n && n.length > 0 && (t = !1));
			try {
				s.value = await o?.bluetooth.requestDevice({
					acceptAllDevices: t,
					filters: n,
					optionalServices: r,
				});
			} catch (p) {
				l.value = p;
			}
		}
	}
	let c = b(),
		u = b(!1);
	function f() {
		((u.value = !1), (s.value = void 0), (c.value = void 0));
	}
	async function d() {
		if (((l.value = null), s.value && s.value.gatt))
			try {
				((c.value = await s.value.gatt.connect()), (u.value = c.value.connected));
			} catch (p) {
				l.value = p;
			}
	}
	return (
		le(() => {
			(A(s, "gattserverdisconnected", f, { passive: !0, once: !0 }), d());
		}),
		K(() => {
			var p;
			s.value && ((p = s.value.gatt) === null || p === void 0 || p.disconnect());
		}),
		{ isSupported: i, isConnected: U(u), device: s, requestDevice: a, server: c, error: l }
	);
});
/** @line 1167 */
(async function requestDevice() {
	if (!isSupported.value) return;
	error.value = null;
	if (filters && filters.length > 0) acceptAllDevices = false;
	try {
		device.value = await (navigator2 === null || navigator2 === void 0
			? void 0
			: navigator2.bluetooth.requestDevice({
					acceptAllDevices,
					filters,
					optionalServices,
				}));
	} catch (err) {
		error.value = err;
	}
});
/** @line 1167 */
(async function a() {
	if (i.value) {
		((l.value = null), n && n.length > 0 && (t = !1));
		try {
			s.value = await o?.bluetooth.requestDevice({
				acceptAllDevices: t,
				filters: n,
				optionalServices: r,
			});
		} catch (p) {
			l.value = p;
		}
	}
});
/** @line 1167 */
(async function () {
	if (a.value) {
		((u.value = null), n && n.length > 0 && (t = !1));
		try {
			i.value = await (null == r
				? void 0
				: r.bluetooth.requestDevice({ acceptAllDevices: t, filters: n, optionalServices: l }));
		} catch (e) {
			u.value = e;
		}
	}
});
/** @line 1188 */
(async function connectToBluetoothGATTServer() {
	error.value = null;
	if (device.value && device.value.gatt)
		try {
			server.value = await device.value.gatt.connect();
			isConnected.value = server.value.connected;
		} catch (err) {
			error.value = err;
		}
});
/** @line 1188 */
(async function d() {
	if (((l.value = null), s.value && s.value.gatt))
		try {
			((c.value = await s.value.gatt.connect()), (u.value = c.value.connected));
		} catch (p) {
			l.value = p;
		}
});
/** @line 1204 */
() => {
	var _device$value$gatt;
	if (device.value)
		(_device$value$gatt = device.value.gatt) === null ||
			_device$value$gatt === void 0 ||
			_device$value$gatt.disconnect();
};
/** @line 1204 */
() => {
	var p;
	s.value && ((p = s.value.gatt) === null || p === void 0 || p.disconnect());
};
/** @line 1236 */
(function useMediaQuery(query, options = {}) {
	const { window: window2 = defaultWindow, ssrWidth = /* @__PURE__ */ useSSRWidth() } = options;
	const isSupported = /* @__PURE__ */ useSupported(
		() => window2 && "matchMedia" in window2 && typeof window2.matchMedia === "function",
	);
	const ssrSupport = shallowRef(typeof ssrWidth === "number");
	const mediaQuery = shallowRef();
	const matches = shallowRef(false);
	const handler = (event) => {
		matches.value = event.matches;
	};
	watchEffect(() => {
		if (ssrSupport.value) {
			ssrSupport.value = !isSupported.value;
			const queryStrings = toValue(query).split(",");
			matches.value = queryStrings.some((queryString) => {
				const not = queryString.includes("not all");
				const minWidth = queryString.match(/\(\s*min-width:\s*(-?\d+(?:\.\d*)?[a-z]+\s*)\)/);
				const maxWidth = queryString.match(/\(\s*max-width:\s*(-?\d+(?:\.\d*)?[a-z]+\s*)\)/);
				let res = Boolean(minWidth || maxWidth);
				if (minWidth && res) res = ssrWidth >= pxValue(minWidth[1]);
				if (maxWidth && res) res = ssrWidth <= pxValue(maxWidth[1]);
				return not ? !res : res;
			});
			return;
		}
		if (!isSupported.value) return;
		mediaQuery.value = window2.matchMedia(toValue(query));
		matches.value = mediaQuery.value.matches;
	});
	useEventListener(mediaQuery, "change", handler, { passive: true });
	return computed2(() => matches.value);
});
/** @line 1236 */
(function me(e, t = {}) {
	let { window: n = $, ssrWidth: r = To() } = t,
		o = q(() => n && "matchMedia" in n && typeof n.matchMedia == "function"),
		i = b(typeof r == "number"),
		s = b(),
		l = b(!1),
		a = (c) => {
			l.value = c.matches;
		};
	return (
		Me(() => {
			if (i.value) {
				i.value = !o.value;
				let c = g(e).split(",");
				l.value = c.some((u) => {
					let f = u.includes("not all"),
						d = u.match(/\(\s*min-width:\s*(-?\d+(?:\.\d*)?[a-z]+\s*)\)/),
						p = u.match(/\(\s*max-width:\s*(-?\d+(?:\.\d*)?[a-z]+\s*)\)/),
						h = !!(d || p);
					return (d && h && (h = r >= gt(d[1])), p && h && (h = r <= gt(p[1])), f ? !h : h);
				});
				return;
			}
			o.value && ((s.value = n.matchMedia(g(e))), (l.value = s.value.matches));
		}),
		A(s, "change", a, { passive: !0 }),
		C(() => l.value)
	);
});
/** @line 1236 */
(function aa(e, t = {}) {
	let { window: n = rR, ssrWidth: l = al() } = t,
		r = rB(() => n && "matchMedia" in n && "function" == typeof n.matchMedia),
		a = e1("number" == typeof l),
		i = e1(),
		u = e1(!1);
	return (
		tS(() => {
			if (a.value) {
				((a.value = !r.value),
					(u.value = e4(e)
						.split(",")
						.some((e) => {
							let t = e.includes("not all"),
								n = e.match(/\(\s*min-width:\s*(-?\d+(?:\.\d*)?[a-z]+\s*)\)/),
								r = e.match(/\(\s*max-width:\s*(-?\d+(?:\.\d*)?[a-z]+\s*)\)/),
								a = !!(n || r);
							return (n && a && (a = l >= n7(n[1])), r && a && (a = l <= n7(r[1])), t ? !a : a);
						})));
				return;
			}
			r.value && ((i.value = n.matchMedia(e4(e))), (u.value = i.value.matches));
		}),
		rN(
			i,
			"change",
			(e) => {
				u.value = e.matches;
			},
			{ passive: !0 },
		),
		t3(() => u.value)
	);
});
/** @line 1245 */
() => {
	if (ssrSupport.value) {
		ssrSupport.value = !isSupported.value;
		const queryStrings = toValue(query).split(",");
		matches.value = queryStrings.some((queryString) => {
			const not = queryString.includes("not all");
			const minWidth = queryString.match(/\(\s*min-width:\s*(-?\d+(?:\.\d*)?[a-z]+\s*)\)/);
			const maxWidth = queryString.match(/\(\s*max-width:\s*(-?\d+(?:\.\d*)?[a-z]+\s*)\)/);
			let res = Boolean(minWidth || maxWidth);
			if (minWidth && res) res = ssrWidth >= pxValue(minWidth[1]);
			if (maxWidth && res) res = ssrWidth <= pxValue(maxWidth[1]);
			return not ? !res : res;
		});
		return;
	}
	if (!isSupported.value) return;
	mediaQuery.value = window2.matchMedia(toValue(query));
	matches.value = mediaQuery.value.matches;
};
/** @line 1245 */
() => {
	if (i.value) {
		i.value = !o.value;
		let c = g(e).split(",");
		l.value = c.some((u) => {
			let f = u.includes("not all"),
				d = u.match(/\(\s*min-width:\s*(-?\d+(?:\.\d*)?[a-z]+\s*)\)/),
				p = u.match(/\(\s*max-width:\s*(-?\d+(?:\.\d*)?[a-z]+\s*)\)/),
				h = !!(d || p);
			return (d && h && (h = r >= gt(d[1])), p && h && (h = r <= gt(p[1])), f ? !h : h);
		});
		return;
	}
	o.value && ((s.value = n.matchMedia(g(e))), (l.value = s.value.matches));
};
/** @line 1245 */
() => {
	if (a.value) {
		((a.value = !r.value),
			(u.value = e4(e)
				.split(",")
				.some((e) => {
					let t = e.includes("not all"),
						n = e.match(/\(\s*min-width:\s*(-?\d+(?:\.\d*)?[a-z]+\s*)\)/),
						r = e.match(/\(\s*max-width:\s*(-?\d+(?:\.\d*)?[a-z]+\s*)\)/),
						a = !!(n || r);
					return (n && a && (a = l >= n7(n[1])), r && a && (a = l <= n7(r[1])), t ? !a : a);
				})));
		return;
	}
	r.value && ((i.value = n.matchMedia(e4(e))), (u.value = i.value.matches));
};
/** @line 1249 */
(queryString) => {
	const not = queryString.includes("not all");
	const minWidth = queryString.match(/\(\s*min-width:\s*(-?\d+(?:\.\d*)?[a-z]+\s*)\)/);
	const maxWidth = queryString.match(/\(\s*max-width:\s*(-?\d+(?:\.\d*)?[a-z]+\s*)\)/);
	let res = Boolean(minWidth || maxWidth);
	if (minWidth && res) res = ssrWidth >= pxValue(minWidth[1]);
	if (maxWidth && res) res = ssrWidth <= pxValue(maxWidth[1]);
	return not ? !res : res;
};
/** @line 1249 */
(u) => {
	let f = u.includes("not all"),
		d = u.match(/\(\s*min-width:\s*(-?\d+(?:\.\d*)?[a-z]+\s*)\)/),
		p = u.match(/\(\s*max-width:\s*(-?\d+(?:\.\d*)?[a-z]+\s*)\)/),
		h = !!(d || p);
	return (d && h && (h = r >= gt(d[1])), p && h && (h = r <= gt(p[1])), f ? !h : h);
};
/** @line 1410 */
(function useBreakpoints(breakpoints, options = {}) {
	function getValue2(k, delta) {
		let v = toValue(breakpoints[toValue(k)]);
		if (delta != null) v = increaseWithUnit(v, delta);
		if (typeof v === "number") v = `${v}px`;
		return v;
	}
	const {
		window: window2 = defaultWindow,
		strategy = "min-width",
		ssrWidth = /* @__PURE__ */ useSSRWidth(),
	} = options;
	const ssrSupport = typeof ssrWidth === "number";
	const mounted = ssrSupport ? shallowRef(false) : { value: true };
	if (ssrSupport) tryOnMounted(() => (mounted.value = !!window2));
	function match(query, size) {
		if (!mounted.value && ssrSupport)
			return query === "min" ? ssrWidth >= pxValue(size) : ssrWidth <= pxValue(size);
		if (!window2) return false;
		return window2.matchMedia(`(${query}-width: ${size})`).matches;
	}
	const greaterOrEqual = (k) => {
		return useMediaQuery(() => `(min-width: ${getValue2(k)})`, options);
	};
	const smallerOrEqual = (k) => {
		return useMediaQuery(() => `(max-width: ${getValue2(k)})`, options);
	};
	const shortcutMethods = Object.keys(breakpoints).reduce((shortcuts, k) => {
		Object.defineProperty(shortcuts, k, {
			get: () => (strategy === "min-width" ? greaterOrEqual(k) : smallerOrEqual(k)),
			enumerable: true,
			configurable: true,
		});
		return shortcuts;
	}, {});
	function current() {
		const points = Object.keys(breakpoints)
			.map((k) => [k, shortcutMethods[k], pxValue(getValue2(k))])
			.sort((a, b) => a[2] - b[2]);
		return computed2(() => points.filter(([, v]) => v.value).map(([k]) => k));
	}
	return Object.assign(shortcutMethods, {
		greaterOrEqual,
		smallerOrEqual,
		greater(k) {
			return useMediaQuery(() => `(min-width: ${getValue2(k, 0.1)})`, options);
		},
		smaller(k) {
			return useMediaQuery(() => `(max-width: ${getValue2(k, -0.1)})`, options);
		},
		between(a, b) {
			return useMediaQuery(
				() => `(min-width: ${getValue2(a)}) and (max-width: ${getValue2(b, -0.1)})`,
				options,
			);
		},
		isGreater(k) {
			return match("min", getValue2(k, 0.1));
		},
		isGreaterOrEqual(k) {
			return match("min", getValue2(k));
		},
		isSmaller(k) {
			return match("max", getValue2(k, -0.1));
		},
		isSmallerOrEqual(k) {
			return match("max", getValue2(k));
		},
		isInBetween(a, b) {
			return match("min", getValue2(a)) && match("max", getValue2(b, -0.1));
		},
		current,
		active() {
			const bps = current();
			return computed2(() =>
				bps.value.length === 0 ? "" : bps.value.at(strategy === "min-width" ? -1 : 0),
			);
		},
	});
});
/** @line 1410 */
(function vu(e, t = {}) {
	function n(p, h) {
		let y = g(e[g(p)]);
		return (h != null && (y = oo(y, h)), typeof y == "number" && (y = `${y}px`), y);
	}
	let { window: r = $, strategy: o = "min-width", ssrWidth: i = To() } = t,
		s = typeof i == "number",
		l = s ? b(!1) : { value: !0 };
	s && le(() => (l.value = !!r));
	function a(p, h) {
		return !l.value && s
			? p === "min"
				? i >= gt(h)
				: i <= gt(h)
			: r
				? r.matchMedia(`(${p}-width: ${h})`).matches
				: !1;
	}
	let c = (p) => me(() => `(min-width: ${n(p)})`, t),
		u = (p) => me(() => `(max-width: ${n(p)})`, t),
		f = Object.keys(e).reduce(
			(p, h) => (
				Object.defineProperty(p, h, {
					get: () => (o === "min-width" ? c(h) : u(h)),
					enumerable: !0,
					configurable: !0,
				}),
				p
			),
			{},
		);
	function d() {
		let p = Object.keys(e)
			.map((h) => [h, f[h], gt(n(h))])
			.sort((h, y) => h[2] - y[2]);
		return C(() => p.filter(([, h]) => h.value).map(([h]) => h));
	}
	return Object.assign(f, {
		greaterOrEqual: c,
		smallerOrEqual: u,
		greater(p) {
			return me(() => `(min-width: ${n(p, 0.1)})`, t);
		},
		smaller(p) {
			return me(() => `(max-width: ${n(p, -0.1)})`, t);
		},
		between(p, h) {
			return me(() => `(min-width: ${n(p)}) and (max-width: ${n(h, -0.1)})`, t);
		},
		isGreater(p) {
			return a("min", n(p, 0.1));
		},
		isGreaterOrEqual(p) {
			return a("min", n(p));
		},
		isSmaller(p) {
			return a("max", n(p, -0.1));
		},
		isSmallerOrEqual(p) {
			return a("max", n(p));
		},
		isInBetween(p, h) {
			return a("min", n(p)) && a("max", n(h, -0.1));
		},
		current: d,
		active() {
			let p = d();
			return C(() => (p.value.length === 0 ? "" : p.value.at(o === "min-width" ? -1 : 0)));
		},
	});
});
/** @line 1410 */
(function ag(e, t = {}) {
	function n(t, n) {
		let l = e4(e[e4(t)]);
		return (null != n && (l = n9(l, n)), "number" == typeof l && (l = `${l}px`), l);
	}
	let { window: l = rR, strategy: r = "min-width", ssrWidth: a = al() } = t,
		i = "number" == typeof a,
		u = i ? e1(!1) : { value: !0 };
	function o(e, t) {
		return !u.value && i
			? "min" === e
				? a >= n7(t)
				: a <= n7(t)
			: !!l && l.matchMedia(`(${e}-width: ${t})`).matches;
	}
	i && lV(() => (u.value = !!l));
	let s = (e) => aa(() => `(min-width: ${n(e)})`, t),
		c = (e) => aa(() => `(max-width: ${n(e)})`, t),
		v = Object.keys(e).reduce(
			(e, t) => (
				Object.defineProperty(e, t, {
					get: () => ("min-width" === r ? s(t) : c(t)),
					enumerable: !0,
					configurable: !0,
				}),
				e
			),
			{},
		);
	function f() {
		let t = Object.keys(e)
			.map((e) => [e, v[e], n7(n(e))])
			.sort((e, t) => e[2] - t[2]);
		return t3(() => t.filter(([, e]) => e.value).map(([e]) => e));
	}
	return Object.assign(v, {
		greaterOrEqual: s,
		smallerOrEqual: c,
		greater: (e) => aa(() => `(min-width: ${n(e, 0.1)})`, t),
		smaller: (e) => aa(() => `(max-width: ${n(e, -0.1)})`, t),
		between: (e, l) => aa(() => `(min-width: ${n(e)}) and (max-width: ${n(l, -0.1)})`, t),
		isGreater: (e) => o("min", n(e, 0.1)),
		isGreaterOrEqual: (e) => o("min", n(e)),
		isSmaller: (e) => o("max", n(e, -0.1)),
		isSmallerOrEqual: (e) => o("max", n(e)),
		isInBetween: (e, t) => o("min", n(e)) && o("max", n(t, -0.1)),
		current: f,
		active() {
			let e = f();
			return t3(() => (0 === e.value.length ? "" : e.value.at("min-width" === r ? -1 : 0)));
		},
	});
});
/** @line 1411 */
(function getValue2(k, delta) {
	let v = toValue(breakpoints[toValue(k)]);
	if (delta != null) v = increaseWithUnit(v, delta);
	if (typeof v === "number") v = `${v}px`;
	return v;
});
/** @line 1411 */
(function n(p, h) {
	let y = g(e[g(p)]);
	return (h != null && (y = oo(y, h)), typeof y == "number" && (y = `${y}px`), y);
});
/** @line 1411 */
(function n(t, n) {
	let l = e4(e[e4(t)]);
	return (null != n && (l = n9(l, n)), "number" == typeof l && (l = `${l}px`), l);
});
/** @line 1421 */
(function match(query, size) {
	if (!mounted.value && ssrSupport)
		return query === "min" ? ssrWidth >= pxValue(size) : ssrWidth <= pxValue(size);
	if (!window2) return false;
	return window2.matchMedia(`(${query}-width: ${size})`).matches;
});
/** @line 1421 */
(function a(p, h) {
	return !l.value && s
		? p === "min"
			? i >= gt(h)
			: i <= gt(h)
		: r
			? r.matchMedia(`(${p}-width: ${h})`).matches
			: !1;
});
/** @line 1421 */
(function o(e, t) {
	return !u.value && i
		? "min" === e
			? a >= n7(t)
			: a <= n7(t)
		: !!l && l.matchMedia(`(${e}-width: ${t})`).matches;
});
/** @line 1432 */
(shortcuts, k) => {
	Object.defineProperty(shortcuts, k, {
		get: () => (strategy === "min-width" ? greaterOrEqual(k) : smallerOrEqual(k)),
		enumerable: true,
		configurable: true,
	});
	return shortcuts;
};
/** @line 1432 */
(p, h) => (
	Object.defineProperty(p, h, {
		get: () => (o === "min-width" ? c(h) : u(h)),
		enumerable: !0,
		configurable: !0,
	}),
	p
);
/** @line 1432 */
(e, t) => (
	Object.defineProperty(e, t, {
		get: () => ("min-width" === r ? s(t) : c(t)),
		enumerable: !0,
		configurable: !0,
	}),
	e
);
/** @line 1440 */
(function current() {
	const points = Object.keys(breakpoints)
		.map((k) => [k, shortcutMethods[k], pxValue(getValue2(k))])
		.sort((a, b) => a[2] - b[2]);
	return computed2(() => points.filter(([, v]) => v.value).map(([k]) => k));
});
/** @line 1476 */
({
	method() {
		const bps = current();
		return computed2(() =>
			bps.value.length === 0 ? "" : bps.value.at(strategy === "min-width" ? -1 : 0),
		);
	},
});
/** @line 1476 */
({
	method() {
		let e = f();
		return t3(() => (0 === e.value.length ? "" : e.value.at("min-width" === r ? -1 : 0)));
	},
});
/** @line 1491 */
(function useBroadcastChannel(options) {
	const { name, window: window2 = defaultWindow } = options;
	const isSupported = /* @__PURE__ */ useSupported(() => window2 && "BroadcastChannel" in window2);
	const isClosed = shallowRef(false);
	const channel = shallowRef();
	const data = shallowRef();
	const error = shallowRef(null);
	const post = (data2) => {
		if (channel.value) channel.value.postMessage(data2);
	};
	const close = () => {
		if (channel.value) channel.value.close();
		isClosed.value = true;
	};
	if (isSupported.value)
		tryOnMounted(() => {
			error.value = null;
			channel.value = new BroadcastChannel(name);
			const listenerOptions = { passive: true };
			useEventListener(
				channel,
				"message",
				(e) => {
					data.value = e.data;
				},
				listenerOptions,
			);
			useEventListener(
				channel,
				"messageerror",
				(e) => {
					error.value = e;
				},
				listenerOptions,
			);
			useEventListener(
				channel,
				"close",
				() => {
					isClosed.value = true;
				},
				listenerOptions,
			);
		});
	tryOnScopeDispose(() => {
		close();
	});
	return {
		isSupported,
		channel,
		data,
		post,
		close,
		error,
		isClosed,
	};
});
/** @line 1491 */
(function mu(e) {
	let { name: t, window: n = $ } = e,
		r = q(() => n && "BroadcastChannel" in n),
		o = b(!1),
		i = b(),
		s = b(),
		l = b(null),
		a = (u) => {
			i.value && i.value.postMessage(u);
		},
		c = () => {
			(i.value && i.value.close(), (o.value = !0));
		};
	return (
		r.value &&
			le(() => {
				((l.value = null), (i.value = new BroadcastChannel(t)));
				let u = { passive: !0 };
				(A(
					i,
					"message",
					(f) => {
						s.value = f.data;
					},
					u,
				),
					A(
						i,
						"messageerror",
						(f) => {
							l.value = f;
						},
						u,
					),
					A(
						i,
						"close",
						() => {
							o.value = !0;
						},
						u,
					));
			}),
		K(() => {
			c();
		}),
		{ isSupported: r, channel: i, data: s, post: a, close: c, error: l, isClosed: o }
	);
});
/** @line 1491 */
(function ay(e) {
	let { name: t, window: n = rR } = e,
		l = rB(() => n && "BroadcastChannel" in n),
		r = e1(!1),
		a = e1(),
		i = e1(),
		u = e1(null),
		o = () => {
			(a.value && a.value.close(), (r.value = !0));
		};
	return (
		l.value &&
			lV(() => {
				((u.value = null), (a.value = new BroadcastChannel(t)));
				let e = { passive: !0 };
				(rN(
					a,
					"message",
					(e) => {
						i.value = e.data;
					},
					e,
				),
					rN(
						a,
						"messageerror",
						(e) => {
							u.value = e;
						},
						e,
					),
					rN(
						a,
						"close",
						() => {
							r.value = !0;
						},
						e,
					));
			}),
		nP(() => {
			o();
		}),
		{
			isSupported: l,
			channel: a,
			data: i,
			post: (e) => {
				a.value && a.value.postMessage(e);
			},
			close: o,
			error: u,
			isClosed: r,
		}
	);
});
/** @line 1505 */
() => {
	error.value = null;
	channel.value = new BroadcastChannel(name);
	const listenerOptions = { passive: true };
	useEventListener(
		channel,
		"message",
		(e) => {
			data.value = e.data;
		},
		listenerOptions,
	);
	useEventListener(
		channel,
		"messageerror",
		(e) => {
			error.value = e;
		},
		listenerOptions,
	);
	useEventListener(
		channel,
		"close",
		() => {
			isClosed.value = true;
		},
		listenerOptions,
	);
};
/** @line 1505 */
() => {
	((l.value = null), (i.value = new BroadcastChannel(t)));
	let u = { passive: !0 };
	(A(
		i,
		"message",
		(f) => {
			s.value = f.data;
		},
		u,
	),
		A(
			i,
			"messageerror",
			(f) => {
				l.value = f;
			},
			u,
		),
		A(
			i,
			"close",
			() => {
				o.value = !0;
			},
			u,
		));
};
/** @line 1550 */
(function useBrowserLocation(options = {}) {
	const { window: window2 = defaultWindow } = options;
	const refs = Object.fromEntries(WRITABLE_PROPERTIES.map((key) => [key, ref()]));
	const buildState = (trigger2) => {
		var _window$location;
		const { state: state2, length } =
			(window2 === null || window2 === void 0 ? void 0 : window2.history) || {};
		const { origin } = (window2 === null || window2 === void 0 ? void 0 : window2.location) || {};
		for (const key of WRITABLE_PROPERTIES)
			refs[key].value =
				window2 === null ||
				window2 === void 0 ||
				(_window$location = window2.location) === null ||
				_window$location === void 0
					? void 0
					: _window$location[key];
		return reactive({
			trigger: trigger2,
			state: state2,
			length,
			origin,
			...refs,
		});
	};
	const state = ref(buildState("load"));
	for (const [key, ref2] of objectEntries(refs))
		watch2(ref2, (value) => {
			if (
				!(window2 === null || window2 === void 0 ? void 0 : window2.location) ||
				window2.location[key] === value
			)
				return;
			window2.location[key] = value;
		});
	if (window2) {
		const listenerOptions = { passive: true };
		useEventListener(
			window2,
			"popstate",
			() => (state.value = buildState("popstate")),
			listenerOptions,
		);
		useEventListener(
			window2,
			"hashchange",
			() => (state.value = buildState("hashchange")),
			listenerOptions,
		);
	}
	return state;
});
/** @line 1550 */
(function gu(e = {}) {
	let { window: t = $ } = e,
		n = Object.fromEntries(Yi.map((i) => [i, J()])),
		r = (i) => {
			var s;
			let { state: l, length: a } = t?.history || {},
				{ origin: c } = t?.location || {};
			for (let u of Yi)
				n[u].value = t == null || (s = t.location) === null || s === void 0 ? void 0 : s[u];
			return re({ trigger: i, state: l, length: a, origin: c, ...n });
		},
		o = J(r("load"));
	for (let [i, s] of lo(n))
		M(s, (l) => {
			!t?.location || t.location[i] === l || (t.location[i] = l);
		});
	if (t) {
		let i = { passive: !0 };
		(A(t, "popstate", () => (o.value = r("popstate")), i),
			A(t, "hashchange", () => (o.value = r("hashchange")), i));
	}
	return o;
});
/** @line 1553 */
(trigger2) => {
	var _window$location;
	const { state: state2, length } =
		(window2 === null || window2 === void 0 ? void 0 : window2.history) || {};
	const { origin } = (window2 === null || window2 === void 0 ? void 0 : window2.location) || {};
	for (const key of WRITABLE_PROPERTIES)
		refs[key].value =
			window2 === null ||
			window2 === void 0 ||
			(_window$location = window2.location) === null ||
			_window$location === void 0
				? void 0
				: _window$location[key];
	return reactive({
		trigger: trigger2,
		state: state2,
		length,
		origin,
		...refs,
	});
};
/** @line 1553 */
(i) => {
	var s;
	let { state: l, length: a } = t?.history || {},
		{ origin: c } = t?.location || {};
	for (let u of Yi)
		n[u].value = t == null || (s = t.location) === null || s === void 0 ? void 0 : s[u];
	return re({ trigger: i, state: l, length: a, origin: c, ...n });
};
/** @line 1553 */
(e) => {
	var l;
	let { state: r, length: a } = (null == t ? void 0 : t.history) || {},
		{ origin: i } = (null == t ? void 0 : t.location) || {};
	for (let e of aw) n[e].value = null == t || null == (l = t.location) ? void 0 : l[e];
	return eB({ trigger: e, state: r, length: a, origin: i, ...n });
};
/** @line 1567 */
(value) => {
	if (
		!(window2 === null || window2 === void 0 ? void 0 : window2.location) ||
		window2.location[key] === value
	)
		return;
	window2.location[key] = value;
};
/** @line 1567 */
(n) => {
	(null == t ? void 0 : t.location) && t.location[e] !== n && (t.location[e] = n);
};
/** @line 1579 */
(function useCached(
	refValue,
	comparator = (newSourceValue, cachedValue) => newSourceValue === cachedValue,
	options,
) {
	const { deepRefs = true, ...watchOptions } = options || {};
	const cachedValue = createRef2(refValue.value, deepRefs);
	watch2(
		() => refValue.value,
		(value) => {
			if (!comparator(value, cachedValue.value)) cachedValue.value = value;
		},
		watchOptions,
	);
	return cachedValue;
});
/** @line 1589 */
(function usePermission(permissionDesc, options = {}) {
	const { controls = false, navigator: navigator2 = defaultNavigator } = options;
	const isSupported = /* @__PURE__ */ useSupported(() => navigator2 && "permissions" in navigator2);
	const permissionStatus = shallowRef();
	const desc = typeof permissionDesc === "string" ? { name: permissionDesc } : permissionDesc;
	const state = shallowRef();
	const update = () => {
		var _permissionStatus$val, _permissionStatus$val2;
		state.value =
			(_permissionStatus$val =
				(_permissionStatus$val2 = permissionStatus.value) === null ||
				_permissionStatus$val2 === void 0
					? void 0
					: _permissionStatus$val2.state) !== null && _permissionStatus$val !== void 0
				? _permissionStatus$val
				: "prompt";
	};
	useEventListener(permissionStatus, "change", update, { passive: true });
	const query = createSingletonPromise(async () => {
		if (!isSupported.value) return;
		if (!permissionStatus.value)
			try {
				permissionStatus.value = await navigator2.permissions.query(desc);
			} catch (_unused) {
				permissionStatus.value = void 0;
			} finally {
				update();
			}
		if (controls) return toRaw(permissionStatus.value);
	});
	query();
	if (controls)
		return {
			state,
			isSupported,
			query,
		};
	else return state;
});
/** @line 1589 */
(function fr(e, t = {}) {
	let { controls: n = !1, navigator: r = be } = t,
		o = q(() => r && "permissions" in r),
		i = b(),
		s = typeof e == "string" ? { name: e } : e,
		l = b(),
		a = () => {
			var u, f;
			l.value =
				(u = (f = i.value) === null || f === void 0 ? void 0 : f.state) !== null && u !== void 0
					? u
					: "prompt";
		};
	A(i, "change", a, { passive: !0 });
	let c = ro(async () => {
		if (o.value) {
			if (!i.value)
				try {
					i.value = await r.permissions.query(s);
				} catch {
					i.value = void 0;
				} finally {
					a();
				}
			if (n) return G(i.value);
		}
	});
	return (c(), n ? { state: l, isSupported: o, query: c } : l);
});
/** @line 1589 */
(function ax(e, t = {}) {
	let { controls: n = !1, navigator: l = rF } = t,
		r = rB(() => l && "permissions" in l),
		a = e1(),
		i = "string" == typeof e ? { name: e } : e,
		u = e1(),
		o = () => {
			var e, t;
			u.value = null != (e = null == (t = a.value) ? void 0 : t.state) ? e : "prompt";
		};
	rN(a, "change", o, { passive: !0 });
	let s = n4(async () => {
		if (r.value) {
			if (!a.value)
				try {
					a.value = await l.permissions.query(i);
				} catch (e) {
					a.value = void 0;
				} finally {
					o();
				}
			if (n) return eJ(a.value);
		}
	});
	return (s(), n) ? { state: u, isSupported: r, query: s } : u;
});
/** @line 1595 */
() => {
	var _permissionStatus$val, _permissionStatus$val2;
	state.value =
		(_permissionStatus$val =
			(_permissionStatus$val2 = permissionStatus.value) === null ||
			_permissionStatus$val2 === void 0
				? void 0
				: _permissionStatus$val2.state) !== null && _permissionStatus$val !== void 0
			? _permissionStatus$val
			: "prompt";
};
/** @line 1595 */
() => {
	var e, t;
	u.value = null != (e = null == (t = a.value) ? void 0 : t.state) ? e : "prompt";
};
/** @line 1600 */
async () => {
	if (!isSupported.value) return;
	if (!permissionStatus.value)
		try {
			permissionStatus.value = await navigator2.permissions.query(desc);
		} catch (_unused) {
			permissionStatus.value = void 0;
		} finally {
			update();
		}
	if (controls) return toRaw(permissionStatus.value);
};
/** @line 1600 */
async () => {
	if (o.value) {
		if (!i.value)
			try {
				i.value = await r.permissions.query(s);
			} catch {
				i.value = void 0;
			} finally {
				a();
			}
		if (n) return G(i.value);
	}
};
/** @line 1600 */
async () => {
	if (r.value) {
		if (!a.value)
			try {
				a.value = await l.permissions.query(i);
			} catch (e) {
				a.value = void 0;
			} finally {
				o();
			}
		if (n) return eJ(a.value);
	}
};
/** @line 1621 */
(function useClipboard(options = {}) {
	const {
		navigator: navigator2 = defaultNavigator,
		read = false,
		source,
		copiedDuring = 1500,
		legacy = false,
	} = options;
	const isClipboardApiSupported = /* @__PURE__ */ useSupported(
		() => navigator2 && "clipboard" in navigator2,
	);
	const permissionRead = /* @__PURE__ */ usePermission("clipboard-read");
	const permissionWrite = /* @__PURE__ */ usePermission("clipboard-write");
	const isSupported = computed2(() => isClipboardApiSupported.value || legacy);
	const text = shallowRef("");
	const copied = shallowRef(false);
	const copyPending = shallowRef(false);
	const timeout = useTimeoutFn(() => (copied.value = false), copiedDuring, { immediate: false });
	let lastLegacyId = 0;
	async function updateText() {
		let useLegacy = !(isClipboardApiSupported.value && isAllowed(permissionRead.value));
		if (!useLegacy)
			try {
				text.value = await navigator2.clipboard.readText();
			} catch (_unused) {
				useLegacy = true;
			}
		if (useLegacy) text.value = legacyRead();
	}
	if (isSupported.value && read) useEventListener(["copy", "cut"], updateText, { passive: true });
	async function copy(value) {
		const resolvedValue = value !== null && value !== void 0 ? value : toValue(source);
		if (isSupported.value && resolvedValue != null) {
			copyPending.value = true;
			let useLegacy = !(isClipboardApiSupported.value && isAllowed(permissionWrite.value));
			if (!useLegacy)
				try {
					const clipboardItem = createClipboardItem(resolvedValue);
					await navigator2.clipboard.write([clipboardItem]);
				} catch (_unused2) {
					useLegacy = true;
				}
			if (useLegacy) {
				if (typeof resolvedValue === "string") {
					text.value = resolvedValue;
					legacyCopy(resolvedValue);
				} else {
					const currentId = ++lastLegacyId;
					const resolvedText = await resolvedValue();
					if (resolvedText != null && currentId === lastLegacyId) {
						text.value = resolvedText;
						legacyCopy(resolvedText);
					}
				}
			}
			copied.value = true;
			timeout.start();
			copyPending.value = false;
		}
	}
	function createClipboardItem(value) {
		if (typeof value === "string") {
			text.value = value;
			return new ClipboardItem({ "text/plain": value });
		} else
			return new ClipboardItem({
				"text/plain": value().then((resolvedText = "") => {
					text.value = resolvedText;
					return new Blob([resolvedText], { type: "text/plain" });
				}),
			});
	}
	function legacyCopy(value) {
		const ta = document.createElement("textarea");
		ta.value = value;
		ta.style.position = "absolute";
		ta.style.opacity = "0";
		ta.setAttribute("readonly", "");
		document.body.appendChild(ta);
		ta.select();
		document.execCommand("copy");
		ta.remove();
	}
	function legacyRead() {
		var _document$getSelectio, _document, _document$getSelectio2;
		return (_document$getSelectio =
			(_document = document) === null ||
			_document === void 0 ||
			(_document$getSelectio2 = _document.getSelection) === null ||
			_document$getSelectio2 === void 0 ||
			(_document$getSelectio2 = _document$getSelectio2.call(_document)) === null ||
			_document$getSelectio2 === void 0
				? void 0
				: _document$getSelectio2.toString()) !== null && _document$getSelectio !== void 0
			? _document$getSelectio
			: "";
	}
	function isAllowed(status) {
		return status === "granted" || status === "prompt";
	}
	return {
		copyPending: shallowReadonly(copyPending),
		isSupported,
		text: shallowReadonly(text),
		copied: shallowReadonly(copied),
		copy,
	};
});
/** @line 1621 */
(function _u(e = {}) {
	let { navigator: t = be, read: n = !1, source: r, copiedDuring: o = 1500, legacy: i = !1 } = e,
		s = q(() => t && "clipboard" in t),
		l = fr("clipboard-read"),
		a = fr("clipboard-write"),
		c = C(() => s.value || i),
		u = b(""),
		f = b(!1),
		d = b(!1),
		p = _t(() => (f.value = !1), o, { immediate: !1 }),
		h = 0;
	async function y() {
		let w = !(s.value && O(l.value));
		if (!w)
			try {
				u.value = await t.clipboard.readText();
			} catch {
				w = !0;
			}
		w && (u.value = _());
	}
	c.value && n && A(["copy", "cut"], y, { passive: !0 });
	async function m(w) {
		let x = w ?? g(r);
		if (c.value && x != null) {
			d.value = !0;
			let N = !(s.value && O(a.value));
			if (!N)
				try {
					let S = E(x);
					await t.clipboard.write([S]);
				} catch {
					N = !0;
				}
			if (N)
				if (typeof x == "string") ((u.value = x), v(x));
				else {
					let S = ++h,
						D = await x();
					D != null && S === h && ((u.value = D), v(D));
				}
			((f.value = !0), p.start(), (d.value = !1));
		}
	}
	function E(w) {
		return typeof w == "string"
			? ((u.value = w), new ClipboardItem({ "text/plain": w }))
			: new ClipboardItem({
					"text/plain": w().then(
						(x = "") => ((u.value = x), new Blob([x], { type: "text/plain" })),
					),
				});
	}
	function v(w) {
		let x = document.createElement("textarea");
		((x.value = w),
			(x.style.position = "absolute"),
			(x.style.opacity = "0"),
			x.setAttribute("readonly", ""),
			document.body.appendChild(x),
			x.select(),
			document.execCommand("copy"),
			x.remove());
	}
	function _() {
		var w, x, N;
		return (w =
			(x = document) === null ||
			x === void 0 ||
			(N = x.getSelection) === null ||
			N === void 0 ||
			(N = N.call(x)) === null ||
			N === void 0
				? void 0
				: N.toString()) !== null && w !== void 0
			? w
			: "";
	}
	function O(w) {
		return w === "granted" || w === "prompt";
	}
	return { copyPending: U(d), isSupported: c, text: U(u), copied: U(f), copy: m };
});
/** @line 1621 */
(function a_(e = {}) {
	let { navigator: t = rF, read: n = !1, source: l, copiedDuring: r = 1500, legacy: a = !1 } = e,
		i = rB(() => t && "clipboard" in t),
		u = ax("clipboard-read"),
		o = ax("clipboard-write"),
		s = t3(() => i.value || a),
		c = e1(""),
		v = e1(!1),
		f = e1(!1),
		d = ro(() => (v.value = !1), r, { immediate: !1 }),
		p = 0;
	function h(e) {
		let t = document.createElement("textarea");
		((t.value = e),
			(t.style.position = "absolute"),
			(t.style.opacity = "0"),
			t.setAttribute("readonly", ""),
			document.body.appendChild(t),
			t.select(),
			document.execCommand("copy"),
			t.remove());
	}
	function m(e) {
		return "granted" === e || "prompt" === e;
	}
	return (
		s.value &&
			n &&
			rN(
				["copy", "cut"],
				async function () {
					var e, n, l;
					let r = !(i.value && m(u.value));
					if (!r)
						try {
							c.value = await t.clipboard.readText();
						} catch (e) {
							r = !0;
						}
					r &&
						(c.value =
							null !=
							(e =
								null == (n = document) || null == (l = n.getSelection) || null == (l = l.call(n))
									? void 0
									: l.toString())
								? e
								: "");
				},
				{ passive: !0 },
			),
		{
			copyPending: eH(f),
			isSupported: s,
			text: eH(c),
			copied: eH(v),
			copy: async function (e) {
				let n = null != e ? e : e4(l);
				if (s.value && null != n) {
					f.value = !0;
					let e = !(i.value && m(o.value));
					if (!e)
						try {
							var r;
							let e =
								((r = n),
								"string" == typeof r
									? ((c.value = r), new ClipboardItem({ "text/plain": r }))
									: new ClipboardItem({
											"text/plain": r().then(
												(e = "") => ((c.value = e), new Blob([e], { type: "text/plain" })),
											),
										}));
							await t.clipboard.write([e]);
						} catch (t) {
							e = !0;
						}
					if (e)
						if ("string" == typeof n) ((c.value = n), h(n));
						else {
							let e = ++p,
								t = await n();
							null != t && e === p && ((c.value = t), h(t));
						}
					((v.value = !0), d.start(), (f.value = !1));
				}
			},
		}
	);
});
/** @line 1632 */
(async function updateText() {
	let useLegacy = !(isClipboardApiSupported.value && isAllowed(permissionRead.value));
	if (!useLegacy)
		try {
			text.value = await navigator2.clipboard.readText();
		} catch (_unused) {
			useLegacy = true;
		}
	if (useLegacy) text.value = legacyRead();
});
/** @line 1632 */
(async function y() {
	let w = !(s.value && O(l.value));
	if (!w)
		try {
			u.value = await t.clipboard.readText();
		} catch {
			w = !0;
		}
	w && (u.value = _());
});
/** @line 1632 */
(async function () {
	var e, n, l;
	let r = !(i.value && m(u.value));
	if (!r)
		try {
			c.value = await t.clipboard.readText();
		} catch (e) {
			r = !0;
		}
	r &&
		(c.value =
			null !=
			(e =
				null == (n = document) || null == (l = n.getSelection) || null == (l = l.call(n))
					? void 0
					: l.toString())
				? e
				: "");
});
/** @line 1642 */
(async function copy(value) {
	const resolvedValue = value !== null && value !== void 0 ? value : toValue(source);
	if (isSupported.value && resolvedValue != null) {
		copyPending.value = true;
		let useLegacy = !(isClipboardApiSupported.value && isAllowed(permissionWrite.value));
		if (!useLegacy)
			try {
				const clipboardItem = createClipboardItem(resolvedValue);
				await navigator2.clipboard.write([clipboardItem]);
			} catch (_unused2) {
				useLegacy = true;
			}
		if (useLegacy) {
			if (typeof resolvedValue === "string") {
				text.value = resolvedValue;
				legacyCopy(resolvedValue);
			} else {
				const currentId = ++lastLegacyId;
				const resolvedText = await resolvedValue();
				if (resolvedText != null && currentId === lastLegacyId) {
					text.value = resolvedText;
					legacyCopy(resolvedText);
				}
			}
		}
		copied.value = true;
		timeout.start();
		copyPending.value = false;
	}
});
/** @line 1642 */
(async function m(w) {
	let x = w ?? g(r);
	if (c.value && x != null) {
		d.value = !0;
		let N = !(s.value && O(a.value));
		if (!N)
			try {
				let S = E(x);
				await t.clipboard.write([S]);
			} catch {
				N = !0;
			}
		if (N)
			if (typeof x == "string") ((u.value = x), v(x));
			else {
				let S = ++h,
					D = await x();
				D != null && S === h && ((u.value = D), v(D));
			}
		((f.value = !0), p.start(), (d.value = !1));
	}
});
/** @line 1642 */
(async function (e) {
	let n = null != e ? e : e4(l);
	if (s.value && null != n) {
		f.value = !0;
		let e = !(i.value && m(o.value));
		if (!e)
			try {
				var r;
				let e =
					((r = n),
					"string" == typeof r
						? ((c.value = r), new ClipboardItem({ "text/plain": r }))
						: new ClipboardItem({
								"text/plain": r().then(
									(e = "") => ((c.value = e), new Blob([e], { type: "text/plain" })),
								),
							}));
				await t.clipboard.write([e]);
			} catch (t) {
				e = !0;
			}
		if (e)
			if ("string" == typeof n) ((c.value = n), h(n));
			else {
				let e = ++p,
					t = await n();
				null != t && e === p && ((c.value = t), h(t));
			}
		((v.value = !0), d.start(), (f.value = !1));
	}
});
/** @line 1671 */
(function createClipboardItem(value) {
	if (typeof value === "string") {
		text.value = value;
		return new ClipboardItem({ "text/plain": value });
	} else
		return new ClipboardItem({
			"text/plain": value().then((resolvedText = "") => {
				text.value = resolvedText;
				return new Blob([resolvedText], { type: "text/plain" });
			}),
		});
});
/** @line 1671 */
(function E(w) {
	return typeof w == "string"
		? ((u.value = w), new ClipboardItem({ "text/plain": w }))
		: new ClipboardItem({
				"text/plain": w().then((x = "") => ((u.value = x), new Blob([x], { type: "text/plain" }))),
			});
});
/** @line 1680 */
(function legacyCopy(value) {
	const ta = document.createElement("textarea");
	ta.value = value;
	ta.style.position = "absolute";
	ta.style.opacity = "0";
	ta.setAttribute("readonly", "");
	document.body.appendChild(ta);
	ta.select();
	document.execCommand("copy");
	ta.remove();
});
/** @line 1680 */
(function v(w) {
	let x = document.createElement("textarea");
	((x.value = w),
		(x.style.position = "absolute"),
		(x.style.opacity = "0"),
		x.setAttribute("readonly", ""),
		document.body.appendChild(x),
		x.select(),
		document.execCommand("copy"),
		x.remove());
});
/** @line 1691 */
(function legacyRead() {
	var _document$getSelectio, _document, _document$getSelectio2;
	return (_document$getSelectio =
		(_document = document) === null ||
		_document === void 0 ||
		(_document$getSelectio2 = _document.getSelection) === null ||
		_document$getSelectio2 === void 0 ||
		(_document$getSelectio2 = _document$getSelectio2.call(_document)) === null ||
		_document$getSelectio2 === void 0
			? void 0
			: _document$getSelectio2.toString()) !== null && _document$getSelectio !== void 0
		? _document$getSelectio
		: "";
});
/** @line 1708 */
(function useClipboardItems(options = {}) {
	const {
		navigator: navigator2 = defaultNavigator,
		read = false,
		source,
		copiedDuring = 1500,
	} = options;
	const isSupported = /* @__PURE__ */ useSupported(() => navigator2 && "clipboard" in navigator2);
	const content = shallowRef([]);
	const copied = shallowRef(false);
	const timeout = useTimeoutFn(() => (copied.value = false), copiedDuring, { immediate: false });
	function updateContent() {
		if (isSupported.value)
			navigator2.clipboard.read().then((items) => {
				content.value = items;
			});
	}
	if (isSupported.value && read)
		useEventListener(["copy", "cut"], updateContent, { passive: true });
	async function copy(value = toValue(source)) {
		if (isSupported.value && value != null) {
			await navigator2.clipboard.write(value);
			content.value = value;
			copied.value = true;
			timeout.start();
		}
	}
	return {
		isSupported,
		content: shallowReadonly(content),
		copied: shallowReadonly(copied),
		copy,
		read: updateContent,
	};
});
/** @line 1708 */
(function Eu(e = {}) {
	let { navigator: t = be, read: n = !1, source: r, copiedDuring: o = 1500 } = e,
		i = q(() => t && "clipboard" in t),
		s = b([]),
		l = b(!1),
		a = _t(() => (l.value = !1), o, { immediate: !1 });
	function c() {
		i.value &&
			t.clipboard.read().then((f) => {
				s.value = f;
			});
	}
	i.value && n && A(["copy", "cut"], c, { passive: !0 });
	async function u(f = g(r)) {
		i.value && f != null && (await t.clipboard.write(f), (s.value = f), (l.value = !0), a.start());
	}
	return { isSupported: i, content: U(s), copied: U(l), copy: u, read: c };
});
/** @line 1708 */
(function ak(e = {}) {
	let { navigator: t = rF, read: n = !1, source: l, copiedDuring: r = 1500 } = e,
		a = rB(() => t && "clipboard" in t),
		i = e1([]),
		u = e1(!1),
		o = ro(() => (u.value = !1), r, { immediate: !1 });
	function s() {
		a.value &&
			t.clipboard.read().then((e) => {
				i.value = e;
			});
	}
	return (
		a.value && n && rN(["copy", "cut"], s, { passive: !0 }),
		{
			isSupported: a,
			content: eH(i),
			copied: eH(u),
			copy: async function (e = e4(l)) {
				a.value &&
					null != e &&
					(await t.clipboard.write(e), (i.value = e), (u.value = !0), o.start());
			},
			read: s,
		}
	);
});
/** @line 1720 */
(async function copy(value = toValue(source)) {
	if (isSupported.value && value != null) {
		await navigator2.clipboard.write(value);
		content.value = value;
		copied.value = true;
		timeout.start();
	}
});
/** @line 1720 */
(async function u(f = g(r)) {
	i.value && f != null && (await t.clipboard.write(f), (s.value = f), (l.value = !0), a.start());
});
/** @line 1720 */
(async function (e = e4(l)) {
	a.value && null != e && (await t.clipboard.write(e), (i.value = e), (u.value = !0), o.start());
});
/** @line 1740 */
(function useCloned(source, options = {}) {
	const cloned = ref({});
	const isModified = shallowRef(false);
	let _lastSync = false;
	const { manual, clone = cloneFnJSON, deep = true, immediate = true } = options;
	watch2(
		cloned,
		() => {
			if (_lastSync) {
				_lastSync = false;
				return;
			}
			isModified.value = true;
		},
		{
			deep: true,
			flush: "sync",
		},
	);
	function sync() {
		_lastSync = true;
		isModified.value = false;
		cloned.value = clone(toValue(source));
	}
	if (!manual && (isRef(source) || typeof source === "function"))
		watch2(source, sync, {
			...options,
			deep,
			immediate,
		});
	else sync();
	return {
		cloned,
		isModified,
		sync,
	};
});
/** @line 1740 */
(function bu(e, t = {}) {
	let n = J({}),
		r = b(!1),
		o = !1,
		{ manual: i, clone: s = hn, deep: l = !0, immediate: a = !0 } = t;
	M(
		n,
		() => {
			if (o) {
				o = !1;
				return;
			}
			r.value = !0;
		},
		{ deep: !0, flush: "sync" },
	);
	function c() {
		((o = !0), (r.value = !1), (n.value = s(g(e))));
	}
	return (
		!i && (z(e) || typeof e == "function") ? M(e, c, { ...t, deep: l, immediate: a }) : c(),
		{ cloned: n, isModified: r, sync: c }
	);
});
/** @line 1799 */
(function guessSerializerType(rawInit) {
	return rawInit == null
		? "any"
		: rawInit instanceof Set
			? "set"
			: rawInit instanceof Map
				? "map"
				: rawInit instanceof Date
					? "date"
					: typeof rawInit === "boolean"
						? "boolean"
						: typeof rawInit === "string"
							? "string"
							: typeof rawInit === "object"
								? "object"
								: !Number.isNaN(rawInit)
									? "number"
									: "any";
});
/** @line 1799 */
(function hs(e) {
	return e == null
		? "any"
		: e instanceof Set
			? "set"
			: e instanceof Map
				? "map"
				: e instanceof Date
					? "date"
					: typeof e == "boolean"
						? "boolean"
						: typeof e == "string"
							? "string"
							: typeof e == "object"
								? "object"
								: Number.isNaN(e)
									? "any"
									: "number";
});
/** @line 1799 */
(function aM(e) {
	return null == e
		? "any"
		: e instanceof Set
			? "set"
			: e instanceof Map
				? "map"
				: e instanceof Date
					? "date"
					: "boolean" == typeof e
						? "boolean"
						: "string" == typeof e
							? "string"
							: "object" == typeof e
								? "object"
								: Number.isNaN(e)
									? "any"
									: "number";
});
/** @line 1843 */
(function useStorage(key, defaults2, storage, options = {}) {
	var _options$serializer;
	const {
		flush = "pre",
		deep = true,
		listenToStorageChanges = true,
		writeDefaults = true,
		mergeDefaults = false,
		shallow,
		window: window2 = defaultWindow,
		eventFilter,
		onError = (e) => {
			console.error(e);
		},
		initOnMounted,
	} = options;
	const data = (shallow ? shallowRef : ref)(
		typeof defaults2 === "function" ? defaults2() : defaults2,
	);
	const keyComputed = computed2(() => toValue(key));
	if (!storage)
		try {
			storage = getSSRHandler("getDefaultStorage", () =>
				defaultWindow === null || defaultWindow === void 0 ? void 0 : defaultWindow.localStorage,
			)();
		} catch (e) {
			onError(e);
		}
	if (!storage) return data;
	const rawInit = toValue(defaults2);
	const type = guessSerializerType(rawInit);
	const serializer =
		(_options$serializer = options.serializer) !== null && _options$serializer !== void 0
			? _options$serializer
			: StorageSerializers[type];
	const { pause: pauseWatch, resume: resumeWatch } = watchPausable(
		data,
		(newValue) => write(newValue),
		{
			flush,
			deep,
			eventFilter,
		},
	);
	watch2(keyComputed, () => update(), { flush });
	let firstMounted = false;
	const onStorageEvent = (ev) => {
		if (initOnMounted && !firstMounted) return;
		update(ev);
	};
	const onStorageCustomEvent = (ev) => {
		if (initOnMounted && !firstMounted) return;
		updateFromCustomEvent(ev);
	};
	if (window2 && listenToStorageChanges) {
		if (storage instanceof Storage)
			useEventListener(window2, "storage", onStorageEvent, { passive: true });
		else useEventListener(window2, customStorageEventName, onStorageCustomEvent);
	}
	if (initOnMounted)
		tryOnMounted(() => {
			firstMounted = true;
			update();
		});
	else update();
	function dispatchWriteEvent(oldValue, newValue) {
		if (window2) {
			const payload = {
				key: keyComputed.value,
				oldValue,
				newValue,
				storageArea: storage,
			};
			window2.dispatchEvent(
				storage instanceof Storage
					? new StorageEvent("storage", payload)
					: new CustomEvent(customStorageEventName, { detail: payload }),
			);
		}
	}
	function write(v) {
		try {
			const oldValue = storage.getItem(keyComputed.value);
			if (v == null) {
				dispatchWriteEvent(oldValue, null);
				storage.removeItem(keyComputed.value);
			} else {
				const serialized = serializer.write(v);
				if (oldValue !== serialized) {
					storage.setItem(keyComputed.value, serialized);
					dispatchWriteEvent(oldValue, serialized);
				}
			}
		} catch (e) {
			onError(e);
		}
	}
	function read(event) {
		const rawValue = event ? event.newValue : storage.getItem(keyComputed.value);
		if (rawValue == null) {
			if (writeDefaults && rawInit != null)
				storage.setItem(keyComputed.value, serializer.write(rawInit));
			return rawInit;
		} else if (!event && mergeDefaults) {
			const value = serializer.read(rawValue);
			if (typeof mergeDefaults === "function") return mergeDefaults(value, rawInit);
			else if (type === "object" && !Array.isArray(value))
				return {
					...rawInit,
					...value,
				};
			return value;
		} else if (typeof rawValue !== "string") return rawValue;
		else return serializer.read(rawValue);
	}
	function update(event) {
		if (event && event.storageArea !== storage) return;
		if (event && event.key == null) {
			data.value = rawInit;
			return;
		}
		if (event && event.key !== keyComputed.value) return;
		pauseWatch();
		try {
			const serializedData = serializer.write(data.value);
			if (
				event === void 0 ||
				(event === null || event === void 0 ? void 0 : event.newValue) !== serializedData
			)
				data.value = read(event);
		} catch (e) {
			onError(e);
		} finally {
			if (event) nextTick(resumeWatch);
			else resumeWatch();
		}
	}
	function updateFromCustomEvent(event) {
		update(event.detail);
	}
	return data;
});
/** @line 1843 */
(function vr(e, t, n, r = {}) {
	var o;
	let {
			flush: i = "pre",
			deep: s = !0,
			listenToStorageChanges: l = !0,
			writeDefaults: a = !0,
			mergeDefaults: c = !1,
			shallow: u,
			window: f = $,
			eventFilter: d,
			onError: p = (P) => {
				console.error(P);
			},
			initOnMounted: h,
		} = r,
		y = (u ? b : J)(typeof t == "function" ? t() : t),
		m = C(() => g(e));
	if (!n)
		try {
			n = hr("getDefaultStorage", () => $?.localStorage)();
		} catch (P) {
			p(P);
		}
	if (!n) return y;
	let E = g(t),
		v = hs(E),
		_ = (o = r.serializer) !== null && o !== void 0 ? o : xo[v],
		{ pause: O, resume: w } = mt(y, (P) => V(P), { flush: i, deep: s, eventFilter: d });
	M(m, () => T(), { flush: i });
	let x = !1,
		N = (P) => {
			(h && !x) || T(P);
		},
		S = (P) => {
			(h && !x) || R(P);
		};
	(f && l && (n instanceof Storage ? A(f, "storage", N, { passive: !0 }) : A(f, No, S)),
		h
			? le(() => {
					((x = !0), T());
				})
			: T());
	function D(P, F) {
		if (f) {
			let H = { key: m.value, oldValue: P, newValue: F, storageArea: n };
			f.dispatchEvent(
				n instanceof Storage ? new StorageEvent("storage", H) : new CustomEvent(No, { detail: H }),
			);
		}
	}
	function V(P) {
		try {
			let F = n.getItem(m.value);
			if (P == null) (D(F, null), n.removeItem(m.value));
			else {
				let H = _.write(P);
				F !== H && (n.setItem(m.value, H), D(F, H));
			}
		} catch (F) {
			p(F);
		}
	}
	function k(P) {
		let F = P ? P.newValue : n.getItem(m.value);
		if (F == null) return (a && E != null && n.setItem(m.value, _.write(E)), E);
		if (!P && c) {
			let H = _.read(F);
			return typeof c == "function"
				? c(H, E)
				: v === "object" && !Array.isArray(H)
					? { ...E, ...H }
					: H;
		} else return typeof F != "string" ? F : _.read(F);
	}
	function T(P) {
		if (!(P && P.storageArea !== n)) {
			if (P && P.key == null) {
				y.value = E;
				return;
			}
			if (!(P && P.key !== m.value)) {
				O();
				try {
					let F = _.write(y.value);
					(P === void 0 || P?.newValue !== F) && (y.value = k(P));
				} catch (F) {
					p(F);
				} finally {
					P ? ve(w) : w();
				}
			}
		}
	}
	function R(P) {
		T(P.detail);
	}
	return y;
});
/** @line 1843 */
(e) =>
	(function (e) {
		try {
			let t = n.getItem(m.value);
			if (null == e) (_(t, null), n.removeItem(m.value));
			else {
				let l = w.write(e);
				t !== l && (n.setItem(m.value, l), _(t, l));
			}
		} catch (e) {
			d(e);
		}
	})(e);
/** @line 1843 */
(function (e) {
	let t = e ? e.newValue : n.getItem(m.value);
	if (null == t) return (o && null != g && n.setItem(m.value, w.write(g)), g);
	if (!e && s) {
		let e = w.read(t);
		return "function" == typeof s
			? s(e, g)
			: "object" !== y || Array.isArray(e)
				? e
				: { ...g, ...e };
	}
	return "string" != typeof t ? t : w.read(t);
});
/** @line 1889 */
(function dispatchWriteEvent(oldValue, newValue) {
	if (window2) {
		const payload = {
			key: keyComputed.value,
			oldValue,
			newValue,
			storageArea: storage,
		};
		window2.dispatchEvent(
			storage instanceof Storage
				? new StorageEvent("storage", payload)
				: new CustomEvent(customStorageEventName, { detail: payload }),
		);
	}
});
/** @line 1900 */
(function write(v) {
	try {
		const oldValue = storage.getItem(keyComputed.value);
		if (v == null) {
			dispatchWriteEvent(oldValue, null);
			storage.removeItem(keyComputed.value);
		} else {
			const serialized = serializer.write(v);
			if (oldValue !== serialized) {
				storage.setItem(keyComputed.value, serialized);
				dispatchWriteEvent(oldValue, serialized);
			}
		}
	} catch (e) {
		onError(e);
	}
});
/** @line 1900 */
(function V(P) {
	try {
		let F = n.getItem(m.value);
		if (P == null) (D(F, null), n.removeItem(m.value));
		else {
			let H = _.write(P);
			F !== H && (n.setItem(m.value, H), D(F, H));
		}
	} catch (F) {
		p(F);
	}
});
/** @line 1900 */
(function (e) {
	try {
		let t = n.getItem(m.value);
		if (null == e) (_(t, null), n.removeItem(m.value));
		else {
			let l = w.write(e);
			t !== l && (n.setItem(m.value, l), _(t, l));
		}
	} catch (e) {
		d(e);
	}
});
/** @line 1917 */
(function read(event) {
	const rawValue = event ? event.newValue : storage.getItem(keyComputed.value);
	if (rawValue == null) {
		if (writeDefaults && rawInit != null)
			storage.setItem(keyComputed.value, serializer.write(rawInit));
		return rawInit;
	} else if (!event && mergeDefaults) {
		const value = serializer.read(rawValue);
		if (typeof mergeDefaults === "function") return mergeDefaults(value, rawInit);
		else if (type === "object" && !Array.isArray(value))
			return {
				...rawInit,
				...value,
			};
		return value;
	} else if (typeof rawValue !== "string") return rawValue;
	else return serializer.read(rawValue);
});
/** @line 1917 */
(function k(P) {
	let F = P ? P.newValue : n.getItem(m.value);
	if (F == null) return (a && E != null && n.setItem(m.value, _.write(E)), E);
	if (!P && c) {
		let H = _.read(F);
		return typeof c == "function"
			? c(H, E)
			: v === "object" && !Array.isArray(H)
				? { ...E, ...H }
				: H;
	} else return typeof F != "string" ? F : _.read(F);
});
/** @line 1933 */
(function update(event) {
	if (event && event.storageArea !== storage) return;
	if (event && event.key == null) {
		data.value = rawInit;
		return;
	}
	if (event && event.key !== keyComputed.value) return;
	pauseWatch();
	try {
		const serializedData = serializer.write(data.value);
		if (
			event === void 0 ||
			(event === null || event === void 0 ? void 0 : event.newValue) !== serializedData
		)
			data.value = read(event);
	} catch (e) {
		onError(e);
	} finally {
		if (event) nextTick(resumeWatch);
		else resumeWatch();
	}
});
/** @line 1933 */
(function T(P) {
	if (!(P && P.storageArea !== n)) {
		if (P && P.key == null) {
			y.value = E;
			return;
		}
		if (!(P && P.key !== m.value)) {
			O();
			try {
				let F = _.write(y.value);
				(P === void 0 || P?.newValue !== F) && (y.value = k(P));
			} catch (F) {
				p(F);
			} finally {
				P ? ve(w) : w();
			}
		}
	}
});
/** @line 1933 */
(function k(e) {
	if (!e || e.storageArea === n) {
		if (e && null == e.key) {
			h.value = g;
			return;
		}
		if (!e || e.key === m.value) {
			b();
			try {
				let t = w.write(h.value);
				(void 0 === e || (null == e ? void 0 : e.newValue) !== t) &&
					(h.value = (function (e) {
						let t = e ? e.newValue : n.getItem(m.value);
						if (null == t) return (o && null != g && n.setItem(m.value, w.write(g)), g);
						if (!e && s) {
							let e = w.read(t);
							return "function" == typeof s
								? s(e, g)
								: "object" !== y || Array.isArray(e)
									? e
									: { ...g, ...e };
						}
						return "string" != typeof t ? t : w.read(t);
					})(e));
			} catch (e) {
				d(e);
			} finally {
				e ? tm(S) : S();
			}
		}
	}
});
/** @line 1964 */
(function useColorMode(options = {}) {
	const {
		selector = "html",
		attribute = "class",
		initialValue = "auto",
		window: window2 = defaultWindow,
		storage,
		storageKey = "vueuse-color-scheme",
		listenToStorageChanges = true,
		storageRef,
		emitAuto,
		disableTransition = true,
	} = options;
	const modes = {
		auto: "",
		light: "light",
		dark: "dark",
		...(options.modes || {}),
	};
	const preferredDark = /* @__PURE__ */ usePreferredDark({ window: window2 });
	const system = computed2(() => (preferredDark.value ? "dark" : "light"));
	const store =
		storageRef ||
		(storageKey == null
			? toRef2(initialValue)
			: useStorage(storageKey, initialValue, storage, {
					window: window2,
					listenToStorageChanges,
				}));
	const state = computed2(() => (store.value === "auto" ? system.value : store.value));
	const updateHTMLAttrs = getSSRHandler("updateHTMLAttrs", (selector2, attribute2, value) => {
		const el =
			typeof selector2 === "string"
				? window2 === null || window2 === void 0
					? void 0
					: window2.document.querySelector(selector2)
				: unrefElement(selector2);
		if (!el) return;
		const classesToAdd = /* @__PURE__ */ new Set();
		const classesToRemove = /* @__PURE__ */ new Set();
		let attributeToChange = null;
		if (attribute2 === "class") {
			const current = value.split(/\s/g);
			Object.values(modes)
				.flatMap((i) => (i || "").split(/\s/g))
				.filter(Boolean)
				.forEach((v) => {
					if (current.includes(v)) classesToAdd.add(v);
					else classesToRemove.add(v);
				});
		} else
			attributeToChange = {
				key: attribute2,
				value,
			};
		if (classesToAdd.size === 0 && classesToRemove.size === 0 && attributeToChange === null) return;
		let style;
		if (disableTransition) {
			style = window2.document.createElement("style");
			style.appendChild(document.createTextNode(CSS_DISABLE_TRANS));
			window2.document.head.appendChild(style);
		}
		for (const c of classesToAdd) el.classList.add(c);
		for (const c of classesToRemove) el.classList.remove(c);
		if (attributeToChange) el.setAttribute(attributeToChange.key, attributeToChange.value);
		if (disableTransition) {
			window2.getComputedStyle(style).opacity;
			document.head.removeChild(style);
		}
	});
	function defaultOnChanged(mode) {
		var _modes$mode;
		updateHTMLAttrs(
			selector,
			attribute,
			(_modes$mode = modes[mode]) !== null && _modes$mode !== void 0 ? _modes$mode : mode,
		);
	}
	function onChanged(mode) {
		if (options.onChanged) options.onChanged(mode, defaultOnChanged);
		else defaultOnChanged(mode);
	}
	watch2(state, onChanged, {
		flush: "post",
		immediate: true,
	});
	tryOnMounted(() => onChanged(state.value));
	const auto = computed2({
		get() {
			return emitAuto ? store.value : state.value;
		},
		set(v) {
			store.value = v;
		},
	});
	return Object.assign(auto, {
		store,
		system,
		state,
	});
});
/** @line 1964 */
(function vs(e = {}) {
	let {
			selector: t = "html",
			attribute: n = "class",
			initialValue: r = "auto",
			window: o = $,
			storage: i,
			storageKey: s = "vueuse-color-scheme",
			listenToStorageChanges: l = !0,
			storageRef: a,
			emitAuto: c,
			disableTransition: u = !0,
		} = e,
		f = { auto: "", light: "light", dark: "dark", ...(e.modes || {}) },
		d = ps({ window: o }),
		p = C(() => (d.value ? "dark" : "light")),
		h = a || (s == null ? oe(r) : vr(s, r, i, { window: o, listenToStorageChanges: l })),
		y = C(() => (h.value === "auto" ? p.value : h.value)),
		m = hr("updateHTMLAttrs", (O, w, x) => {
			let N = typeof O == "string" ? o?.document.querySelector(O) : B(O);
			if (!N) return;
			let S = new Set(),
				D = new Set(),
				V = null;
			if (w === "class") {
				let T = x.split(/\s/g);
				Object.values(f)
					.flatMap((R) => (R || "").split(/\s/g))
					.filter(Boolean)
					.forEach((R) => {
						T.includes(R) ? S.add(R) : D.add(R);
					});
			} else V = { key: w, value: x };
			if (S.size === 0 && D.size === 0 && V === null) return;
			let k;
			u &&
				((k = o.document.createElement("style")),
				k.appendChild(document.createTextNode(Ou)),
				o.document.head.appendChild(k));
			for (let T of S) N.classList.add(T);
			for (let T of D) N.classList.remove(T);
			(V && N.setAttribute(V.key, V.value),
				u && (o.getComputedStyle(k).opacity, document.head.removeChild(k)));
		});
	function E(O) {
		var w;
		m(t, n, (w = f[O]) !== null && w !== void 0 ? w : O);
	}
	function v(O) {
		e.onChanged ? e.onChanged(O, E) : E(O);
	}
	(M(y, v, { flush: "post", immediate: !0 }), le(() => v(y.value)));
	let _ = C({
		get() {
			return c ? h.value : y.value;
		},
		set(O) {
			h.value = O;
		},
	});
	return Object.assign(_, { store: h, system: p, state: y });
});
/** @line 1979 */
(selector2, attribute2, value) => {
	const el =
		typeof selector2 === "string"
			? window2 === null || window2 === void 0
				? void 0
				: window2.document.querySelector(selector2)
			: unrefElement(selector2);
	if (!el) return;
	const classesToAdd = /* @__PURE__ */ new Set();
	const classesToRemove = /* @__PURE__ */ new Set();
	let attributeToChange = null;
	if (attribute2 === "class") {
		const current = value.split(/\s/g);
		Object.values(modes)
			.flatMap((i) => (i || "").split(/\s/g))
			.filter(Boolean)
			.forEach((v) => {
				if (current.includes(v)) classesToAdd.add(v);
				else classesToRemove.add(v);
			});
	} else
		attributeToChange = {
			key: attribute2,
			value,
		};
	if (classesToAdd.size === 0 && classesToRemove.size === 0 && attributeToChange === null) return;
	let style;
	if (disableTransition) {
		style = window2.document.createElement("style");
		style.appendChild(document.createTextNode(CSS_DISABLE_TRANS));
		window2.document.head.appendChild(style);
	}
	for (const c of classesToAdd) el.classList.add(c);
	for (const c of classesToRemove) el.classList.remove(c);
	if (attributeToChange) el.setAttribute(attributeToChange.key, attributeToChange.value);
	if (disableTransition) {
		window2.getComputedStyle(style).opacity;
		document.head.removeChild(style);
	}
};
/** @line 1979 */
(O, w, x) => {
	let N = typeof O == "string" ? o?.document.querySelector(O) : B(O);
	if (!N) return;
	let S = new Set(),
		D = new Set(),
		V = null;
	if (w === "class") {
		let T = x.split(/\s/g);
		Object.values(f)
			.flatMap((R) => (R || "").split(/\s/g))
			.filter(Boolean)
			.forEach((R) => {
				T.includes(R) ? S.add(R) : D.add(R);
			});
	} else V = { key: w, value: x };
	if (S.size === 0 && D.size === 0 && V === null) return;
	let k;
	u &&
		((k = o.document.createElement("style")),
		k.appendChild(document.createTextNode(Ou)),
		o.document.head.appendChild(k));
	for (let T of S) N.classList.add(T);
	for (let T of D) N.classList.remove(T);
	(V && N.setAttribute(V.key, V.value),
		u && (o.getComputedStyle(k).opacity, document.head.removeChild(k)));
};
/** @line 1979 */
(e, t, n) => {
	let l,
		a = "string" == typeof e ? (null == r ? void 0 : r.document.querySelector(e)) : rj(e);
	if (!a) return;
	let i = new Set(),
		u = new Set(),
		o = null;
	if ("class" === t) {
		let e = n.split(/\s/g);
		Object.values(v)
			.flatMap((e) => (e || "").split(/\s/g))
			.filter(Boolean)
			.forEach((t) => {
				e.includes(t) ? i.add(t) : u.add(t);
			});
	} else o = { key: t, value: n };
	if (0 !== i.size || 0 !== u.size || null !== o) {
		for (let e of (c &&
			((l = r.document.createElement("style")).appendChild(
				document.createTextNode(
					"*,*::before,*::after{-webkit-transition:none!important;-moz-transition:none!important;-o-transition:none!important;-ms-transition:none!important;transition:none!important}",
				),
			),
			r.document.head.appendChild(l)),
		i))
			a.classList.add(e);
		for (let e of u) a.classList.remove(e);
		(o && a.setAttribute(o.key, o.value),
			c && (r.getComputedStyle(l).opacity, document.head.removeChild(l)));
	}
};
/** @line 2010 */
(function defaultOnChanged(mode) {
	var _modes$mode;
	updateHTMLAttrs(
		selector,
		attribute,
		(_modes$mode = modes[mode]) !== null && _modes$mode !== void 0 ? _modes$mode : mode,
	);
});
/** @line 2046 */
(function useConfirmDialog(revealed = shallowRef(false)) {
	const confirmHook = createEventHook();
	const cancelHook = createEventHook();
	const revealHook = createEventHook();
	let _resolve = noop;
	const reveal = (data) => {
		revealHook.trigger(data);
		revealed.value = true;
		return new Promise((resolve) => {
			_resolve = resolve;
		});
	};
	const confirm = (data) => {
		revealed.value = false;
		confirmHook.trigger(data);
		_resolve({
			data,
			isCanceled: false,
		});
	};
	const cancel = (data) => {
		revealed.value = false;
		cancelHook.trigger(data);
		_resolve({
			data,
			isCanceled: true,
		});
	};
	return {
		isRevealed: computed2(() => revealed.value),
		reveal,
		confirm,
		cancel,
		onReveal: revealHook.on,
		onConfirm: confirmHook.on,
		onCancel: cancelHook.on,
	};
});
/** @line 2046 */
(function Su(e = b(!1)) {
	let t = de(),
		n = de(),
		r = de(),
		o = X,
		i = (a) => (
			r.trigger(a),
			(e.value = !0),
			new Promise((c) => {
				o = c;
			})
		),
		s = (a) => {
			((e.value = !1), t.trigger(a), o({ data: a, isCanceled: !1 }));
		},
		l = (a) => {
			((e.value = !1), n.trigger(a), o({ data: a, isCanceled: !0 }));
		};
	return {
		isRevealed: C(() => e.value),
		reveal: i,
		confirm: s,
		cancel: l,
		onReveal: r.on,
		onConfirm: t.on,
		onCancel: n.on,
	};
});
/** @line 2046 */
(function aI(e = e1(!1)) {
	let t = nD(),
		n = nD(),
		l = nD(),
		r = nY;
	return {
		isRevealed: t3(() => e.value),
		reveal: (t) => (
			l.trigger(t),
			(e.value = !0),
			new Promise((e) => {
				r = e;
			})
		),
		confirm: (n) => {
			((e.value = !1), t.trigger(n), r({ data: n, isCanceled: !1 }));
		},
		cancel: (t) => {
			((e.value = !1), n.trigger(t), r({ data: t, isCanceled: !0 }));
		},
		onReveal: l.on,
		onConfirm: t.on,
		onCancel: n.on,
	};
});
/** @line 2093 */
(function useCountdown(initialCountdown, options = {}) {
	const remaining = shallowRef(toValue(initialCountdown));
	const {
		scheduler = (cb) => useIntervalFn(cb, 1e3, { immediate: false }),
		onTick,
		onComplete,
	} = options;
	const controls = scheduler(() => {
		const value = remaining.value - 1;
		remaining.value = value < 0 ? 0 : value;
		onTick === null || onTick === void 0 || onTick(remaining.value);
		if (remaining.value <= 0) {
			controls.pause();
			onComplete === null || onComplete === void 0 || onComplete();
		}
	});
	const reset = (countdown) => {
		var _toValue;
		remaining.value =
			(_toValue = toValue(countdown)) !== null && _toValue !== void 0
				? _toValue
				: toValue(initialCountdown);
	};
	const stop2 = () => {
		controls.pause();
		reset();
	};
	const resume = () => {
		if (!controls.isActive.value) {
			if (remaining.value > 0) controls.resume();
		}
	};
	const start = (countdown) => {
		reset(countdown);
		controls.resume();
	};
	return {
		remaining,
		reset,
		stop: stop2,
		start,
		pause: controls.pause,
		resume,
		isActive: controls.isActive,
	};
});
/** @line 2093 */
(function Tu(e, t = {}) {
	let n = b(g(e)),
		{ scheduler: r = (f) => rt(f, 1e3, { immediate: !1 }), onTick: o, onComplete: i } = t,
		s = r(() => {
			let f = n.value - 1;
			((n.value = f < 0 ? 0 : f), o?.(n.value), n.value <= 0 && (s.pause(), i?.()));
		}),
		l = (f) => {
			var d;
			n.value = (d = g(f)) !== null && d !== void 0 ? d : g(e);
		},
		a = () => {
			(s.pause(), l());
		},
		c = () => {
			s.isActive.value || (n.value > 0 && s.resume());
		};
	return {
		remaining: n,
		reset: l,
		stop: a,
		start: (f) => {
			(l(f), s.resume());
		},
		pause: s.pause,
		resume: c,
		isActive: s.isActive,
	};
});
/** @line 2093 */
(function a$(e, t = {}) {
	let n = e1(e4(e)),
		{ scheduler: l = (e) => ra(e, 1e3, { immediate: !1 }), onTick: r, onComplete: a } = t,
		i = l(() => {
			let e = n.value - 1;
			((n.value = e < 0 ? 0 : e),
				null == r || r(n.value),
				n.value <= 0 && (i.pause(), null == a || a()));
		}),
		u = (t) => {
			var l;
			n.value = null != (l = e4(t)) ? l : e4(e);
		};
	return {
		remaining: n,
		reset: u,
		stop: () => {
			(i.pause(), u());
		},
		start: (e) => {
			(u(e), i.resume());
		},
		pause: i.pause,
		resume: () => {
			!i.isActive.value && n.value > 0 && i.resume();
		},
		isActive: i.isActive,
	};
});
/** @line 2096 */
() => {
	const value = remaining.value - 1;
	remaining.value = value < 0 ? 0 : value;
	onTick === null || onTick === void 0 || onTick(remaining.value);
	if (remaining.value <= 0) {
		controls.pause();
		onComplete === null || onComplete === void 0 || onComplete();
	}
};
/** @line 2096 */
() => {
	let f = n.value - 1;
	((n.value = f < 0 ? 0 : f), o?.(n.value), n.value <= 0 && (s.pause(), i?.()));
};
/** @line 2096 */
() => {
	let e = n.value - 1;
	((n.value = e < 0 ? 0 : e),
		null == r || r(n.value),
		n.value <= 0 && (i.pause(), null == a || a()));
};
/** @line 2105 */
(countdown) => {
	var _toValue;
	remaining.value =
		(_toValue = toValue(countdown)) !== null && _toValue !== void 0
			? _toValue
			: toValue(initialCountdown);
};
/** @line 2133 */
(function useCssSupports(...args) {
	let options = {};
	if (typeof toValue(args.at(-1)) === "object") options = args.pop();
	const [prop, value] = args;
	const { window: window2 = defaultWindow, ssrValue = false } = options;
	const isMounted = /* @__PURE__ */ useMounted();
	return {
		isSupported: computed2(() => {
			if (!isClient || !isMounted.value) return ssrValue;
			return args.length === 2
				? window2 === null || window2 === void 0
					? void 0
					: window2.CSS.supports(toValue(prop), toValue(value))
				: window2 === null || window2 === void 0
					? void 0
					: window2.CSS.supports(toValue(prop));
		}),
	};
});
/** @line 2133 */
(function xu(...e) {
	let t = {};
	typeof g(e.at(-1)) == "object" && (t = e.pop());
	let [n, r] = e,
		{ window: o = $, ssrValue: i = !1 } = t,
		s = Oo();
	return {
		isSupported: C(() =>
			!se || !s.value ? i : e.length === 2 ? o?.CSS.supports(g(n), g(r)) : o?.CSS.supports(g(n)),
		),
	};
});
/** @line 2133 */
(function aW(...e) {
	let t = {};
	"object" == typeof e4(e.at(-1)) && (t = e.pop());
	let [n, l] = e,
		{ window: r = rR, ssrValue: a = !1 } = t,
		i = rW();
	return {
		isSupported: t3(() =>
			nN && i.value
				? 2 === e.length
					? null == r
						? void 0
						: r.CSS.supports(e4(n), e4(l))
					: null == r
						? void 0
						: r.CSS.supports(e4(n))
				: a,
		),
	};
});
/** @line 2139 */
() => {
	if (!isClient || !isMounted.value) return ssrValue;
	return args.length === 2
		? window2 === null || window2 === void 0
			? void 0
			: window2.CSS.supports(toValue(prop), toValue(value))
		: window2 === null || window2 === void 0
			? void 0
			: window2.CSS.supports(toValue(prop));
};
/** @line 2139 */
() => (!se || !s.value ? i : e.length === 2 ? o?.CSS.supports(g(n), g(r)) : o?.CSS.supports(g(n)));
/** @line 2139 */
() =>
	nN && i.value
		? 2 === e.length
			? null == r
				? void 0
				: r.CSS.supports(e4(n), e4(l))
			: null == r
				? void 0
				: r.CSS.supports(e4(n))
		: a;
/** @line 2153 */
(function useCssVar(prop, target, options = {}) {
	const { window: window2 = defaultWindow, initialValue, observe = false } = options;
	const variable = shallowRef(initialValue);
	const elRef = computed2(() => {
		var _window$document;
		return (
			unrefElement(target) ||
			(window2 === null ||
			window2 === void 0 ||
			(_window$document = window2.document) === null ||
			_window$document === void 0
				? void 0
				: _window$document.documentElement)
		);
	});
	function updateCssVar() {
		const key = toValue(prop);
		const el = toValue(elRef);
		if (el && window2 && key) {
			var _window$getComputedSt;
			const value =
				(_window$getComputedSt = window2.getComputedStyle(el).getPropertyValue(key)) === null ||
				_window$getComputedSt === void 0
					? void 0
					: _window$getComputedSt.trim();
			variable.value = value || variable.value || initialValue;
		}
	}
	if (observe)
		useMutationObserver(elRef, updateCssVar, {
			attributeFilter: ["style", "class"],
			window: window2,
		});
	watch2(
		[elRef, () => toValue(prop)],
		(_, old) => {
			if (old[0] && old[1]) old[0].style.removeProperty(old[1]);
			updateCssVar();
		},
		{ immediate: true },
	);
	watch2(
		[variable, elRef],
		([val, el]) => {
			const raw_prop = toValue(prop);
			if ((el === null || el === void 0 ? void 0 : el.style) && raw_prop) {
				if (val == null) el.style.removeProperty(raw_prop);
				else el.style.setProperty(raw_prop, val);
			}
		},
		{ immediate: true },
	);
	return variable;
});
/** @line 2153 */
(function fn(e, t, n = {}) {
	let { window: r = $, initialValue: o, observe: i = !1 } = n,
		s = b(o),
		l = C(() => {
			var c;
			return (
				B(t) ||
				(r == null || (c = r.document) === null || c === void 0 ? void 0 : c.documentElement)
			);
		});
	function a() {
		let c = g(e),
			u = g(l);
		if (u && r && c) {
			var f;
			let d =
				(f = r.getComputedStyle(u).getPropertyValue(c)) === null || f === void 0
					? void 0
					: f.trim();
			s.value = d || s.value || o;
		}
	}
	return (
		i && Ke(l, a, { attributeFilter: ["style", "class"], window: r }),
		M(
			[l, () => g(e)],
			(c, u) => {
				(u[0] && u[1] && u[0].style.removeProperty(u[1]), a());
			},
			{ immediate: !0 },
		),
		M(
			[s, l],
			([c, u]) => {
				let f = g(e);
				u?.style && f && (c == null ? u.style.removeProperty(f) : u.style.setProperty(f, c));
			},
			{ immediate: !0 },
		),
		s
	);
});
/** @line 2156 */
() => {
	var _window$document;
	return (
		unrefElement(target) ||
		(window2 === null ||
		window2 === void 0 ||
		(_window$document = window2.document) === null ||
		_window$document === void 0
			? void 0
			: _window$document.documentElement)
	);
};
/** @line 2156 */
() => {
	var c;
	return (
		B(t) || (r == null || (c = r.document) === null || c === void 0 ? void 0 : c.documentElement)
	);
};
/** @line 2156 */
() => {
	var e;
	return rj(t) || (null == l || null == (e = l.document) ? void 0 : e.documentElement);
};
/** @line 2160 */
(function updateCssVar() {
	const key = toValue(prop);
	const el = toValue(elRef);
	if (el && window2 && key) {
		var _window$getComputedSt;
		const value =
			(_window$getComputedSt = window2.getComputedStyle(el).getPropertyValue(key)) === null ||
			_window$getComputedSt === void 0
				? void 0
				: _window$getComputedSt.trim();
		variable.value = value || variable.value || initialValue;
	}
});
/** @line 2160 */
(function a() {
	let c = g(e),
		u = g(l);
	if (u && r && c) {
		var f;
		let d =
			(f = r.getComputedStyle(u).getPropertyValue(c)) === null || f === void 0 ? void 0 : f.trim();
		s.value = d || s.value || o;
	}
});
/** @line 2160 */
(function o() {
	let t = e4(e),
		n = e4(u);
	if (n && l && t) {
		var a;
		i.value =
			(null == (a = l.getComputedStyle(n).getPropertyValue(t)) ? void 0 : a.trim()) || i.value || r;
	}
});
/** @line 2177 */
([val, el]) => {
	const raw_prop = toValue(prop);
	if ((el === null || el === void 0 ? void 0 : el.style) && raw_prop) {
		if (val == null) el.style.removeProperty(raw_prop);
		else el.style.setProperty(raw_prop, val);
	}
};
/** @line 2177 */
([c, u]) => {
	let f = g(e);
	u?.style && f && (c == null ? u.style.removeProperty(f) : u.style.setProperty(f, c));
};
/** @line 2177 */
([t, n]) => {
	let l = e4(e);
	(null == n ? void 0 : n.style) &&
		l &&
		(null == t ? n.style.removeProperty(l) : n.style.setProperty(l, t));
};
/** @line 2187 */
(function useCurrentElement(rootComponent) {
	const vm = getCurrentInstance();
	const currentElement = computedWithControl(
		() => null,
		() => (rootComponent ? unrefElement(rootComponent) : vm.proxy.$el),
	);
	onUpdated(currentElement.trigger);
	onMounted(currentElement.trigger);
	return currentElement;
});
/** @line 2187 */
(function ms(e) {
	let t = xe(),
		n = Kn(
			() => null,
			() => (e ? B(e) : t.proxy.$el),
		);
	return (jn(n.trigger), pt(n.trigger), n);
});
/** @line 2200 */
(function useCycleList(list, options) {
	const state = shallowRef(getInitialValue());
	const listRef = toRef2(list);
	const index = computed2({
		get() {
			var _options$fallbackInde;
			const targetList = listRef.value;
			let index2 = (options === null || options === void 0 ? void 0 : options.getIndexOf)
				? options.getIndexOf(state.value, targetList)
				: targetList.indexOf(state.value);
			if (index2 < 0)
				index2 =
					(_options$fallbackInde =
						options === null || options === void 0 ? void 0 : options.fallbackIndex) !== null &&
					_options$fallbackInde !== void 0
						? _options$fallbackInde
						: 0;
			return index2;
		},
		set(v) {
			set2(v);
		},
	});
	function set2(i) {
		const targetList = listRef.value;
		const length = targetList.length;
		const value = targetList[((i % length) + length) % length];
		state.value = value;
		return value;
	}
	function shift(delta = 1) {
		return set2(index.value + delta);
	}
	function next(n = 1) {
		return shift(n);
	}
	function prev(n = 1) {
		return shift(-n);
	}
	function getInitialValue() {
		var _toValue, _options$initialValue;
		return (_toValue = toValue(
			(_options$initialValue =
				options === null || options === void 0 ? void 0 : options.initialValue) !== null &&
				_options$initialValue !== void 0
				? _options$initialValue
				: toValue(list)[0],
		)) !== null && _toValue !== void 0
			? _toValue
			: void 0;
	}
	watch2(listRef, () => set2(index.value));
	return {
		state,
		index,
		next,
		prev,
		go: set2,
	};
});
/** @line 2200 */
(function Du(e, t) {
	let n = b(c()),
		r = oe(e),
		o = C({
			get() {
				var u;
				let f = r.value,
					d = t?.getIndexOf ? t.getIndexOf(n.value, f) : f.indexOf(n.value);
				return (d < 0 && (d = (u = t?.fallbackIndex) !== null && u !== void 0 ? u : 0), d);
			},
			set(u) {
				i(u);
			},
		});
	function i(u) {
		let f = r.value,
			d = f.length,
			p = f[((u % d) + d) % d];
		return ((n.value = p), p);
	}
	function s(u = 1) {
		return i(o.value + u);
	}
	function l(u = 1) {
		return s(u);
	}
	function a(u = 1) {
		return s(-u);
	}
	function c() {
		var u, f;
		return (u = g((f = t?.initialValue) !== null && f !== void 0 ? f : g(e)[0])) !== null &&
			u !== void 0
			? u
			: void 0;
	}
	return (M(r, () => i(o.value)), { state: n, index: o, next: l, prev: a, go: i });
});
/** @line 2204 */
({
	method() {
		var _options$fallbackInde;
		const targetList = listRef.value;
		let index2 = (options === null || options === void 0 ? void 0 : options.getIndexOf)
			? options.getIndexOf(state.value, targetList)
			: targetList.indexOf(state.value);
		if (index2 < 0)
			index2 =
				(_options$fallbackInde =
					options === null || options === void 0 ? void 0 : options.fallbackIndex) !== null &&
				_options$fallbackInde !== void 0
					? _options$fallbackInde
					: 0;
		return index2;
	},
});
/** @line 2204 */
({
	method() {
		var u;
		let f = r.value,
			d = t?.getIndexOf ? t.getIndexOf(n.value, f) : f.indexOf(n.value);
		return (d < 0 && (d = (u = t?.fallbackIndex) !== null && u !== void 0 ? u : 0), d);
	},
});
/** @line 2204 */
({
	method() {
		var e;
		let n = a.value,
			l = (null == t ? void 0 : t.getIndexOf) ? t.getIndexOf(r.value, n) : n.indexOf(r.value);
		return (l < 0 && (l = null != (e = null == t ? void 0 : t.fallbackIndex) ? e : 0), l);
	},
});
/** @line 2215 */
(function set2(i) {
	const targetList = listRef.value;
	const length = targetList.length;
	const value = targetList[((i % length) + length) % length];
	state.value = value;
	return value;
});
/** @line 2215 */
(function i(u) {
	let f = r.value,
		d = f.length,
		p = f[((u % d) + d) % d];
	return ((n.value = p), p);
});
/** @line 2231 */
(function getInitialValue() {
	var _toValue, _options$initialValue;
	return (_toValue = toValue(
		(_options$initialValue =
			options === null || options === void 0 ? void 0 : options.initialValue) !== null &&
			_options$initialValue !== void 0
			? _options$initialValue
			: toValue(list)[0],
	)) !== null && _toValue !== void 0
		? _toValue
		: void 0;
});
/** @line 2231 */
(function c() {
	var u, f;
	return (u = g((f = t?.initialValue) !== null && f !== void 0 ? f : g(e)[0])) !== null &&
		u !== void 0
		? u
		: void 0;
});
/** @line 2251 */
(function useDark(options = {}) {
	const { valueDark = "dark", valueLight = "" } = options;
	const mode = useColorMode({
		...options,
		onChanged: (mode2, defaultHandler) => {
			var _options$onChanged;
			if (options.onChanged)
				(_options$onChanged = options.onChanged) === null ||
					_options$onChanged === void 0 ||
					_options$onChanged.call(options, mode2 === "dark", defaultHandler, mode2);
			else defaultHandler(mode2);
		},
		modes: {
			dark: valueDark,
			light: valueLight,
		},
	});
	const system = computed2(() => mode.system.value);
	return computed2({
		get() {
			return mode.value === "dark";
		},
		set(v) {
			const modeVal = v ? "dark" : "light";
			if (system.value === modeVal) mode.value = "auto";
			else mode.value = modeVal;
		},
	});
});
/** @line 2251 */
(function Cu(e = {}) {
	let { valueDark: t = "dark", valueLight: n = "" } = e,
		r = vs({
			...e,
			onChanged: (i, s) => {
				var l;
				e.onChanged
					? (l = e.onChanged) === null || l === void 0 || l.call(e, i === "dark", s, i)
					: s(i);
			},
			modes: { dark: t, light: n },
		}),
		o = C(() => r.system.value);
	return C({
		get() {
			return r.value === "dark";
		},
		set(i) {
			let s = i ? "dark" : "light";
			o.value === s ? (r.value = "auto") : (r.value = s);
		},
	});
});
/** @line 2251 */
(function aH(e = {}) {
	let { valueDark: t = "dark", valueLight: n = "" } = e,
		l = aN({
			...e,
			onChanged: (t, n) => {
				var l;
				e.onChanged ? null == (l = e.onChanged) || l.call(e, "dark" === t, n, t) : n(t);
			},
			modes: { dark: t, light: n },
		}),
		r = t3(() => l.system.value);
	return t3({
		get: () => "dark" === l.value,
		set(e) {
			let t = e ? "dark" : "light";
			r.value === t ? (l.value = "auto") : (l.value = t);
		},
	});
});
/** @line 2255 */
(mode2, defaultHandler) => {
	var _options$onChanged;
	if (options.onChanged)
		(_options$onChanged = options.onChanged) === null ||
			_options$onChanged === void 0 ||
			_options$onChanged.call(options, mode2 === "dark", defaultHandler, mode2);
	else defaultHandler(mode2);
};
/** @line 2255 */
(i, s) => {
	var l;
	e.onChanged ? (l = e.onChanged) === null || l === void 0 || l.call(e, i === "dark", s, i) : s(i);
};
/** @line 2255 */
(t, n) => {
	var l;
	e.onChanged ? null == (l = e.onChanged) || l.call(e, "dark" === t, n, t) : n(t);
};
/** @line 2297 */
(function useManualRefHistory(source, options = {}) {
	const {
		clone = false,
		dump = defaultDump(clone),
		parse = defaultParse(clone),
		setSource = fnSetSource,
	} = options;
	function _createHistoryRecord() {
		return markRaw({
			snapshot: dump(source.value),
			timestamp: timestamp(),
		});
	}
	const last = ref(_createHistoryRecord());
	const undoStack = ref([]);
	const redoStack = ref([]);
	const _setSource = (record) => {
		setSource(source, parse(record.snapshot));
		last.value = record;
	};
	const commit = () => {
		undoStack.value.unshift(last.value);
		last.value = _createHistoryRecord();
		if (options.capacity && undoStack.value.length > options.capacity)
			undoStack.value.splice(options.capacity, Number.POSITIVE_INFINITY);
		if (redoStack.value.length) redoStack.value.splice(0, redoStack.value.length);
	};
	const clear = () => {
		undoStack.value.splice(0, undoStack.value.length);
		redoStack.value.splice(0, redoStack.value.length);
	};
	const undo = () => {
		const state = undoStack.value.shift();
		if (state) {
			redoStack.value.unshift(last.value);
			_setSource(state);
		}
	};
	const redo = () => {
		const state = redoStack.value.shift();
		if (state) {
			undoStack.value.unshift(last.value);
			_setSource(state);
		}
	};
	const reset = () => {
		_setSource(last.value);
	};
	return {
		source,
		undoStack,
		redoStack,
		last,
		history: computed2(() => [last.value, ...undoStack.value]),
		canUndo: computed2(() => undoStack.value.length > 0),
		canRedo: computed2(() => redoStack.value.length > 0),
		clear,
		commit,
		reset,
		undo,
		redo,
	};
});
/** @line 2297 */
(function ys(e, t = {}) {
	let { clone: n = !1, dump: r = Vu(n), parse: o = Pu(n), setSource: i = Au } = t;
	function s() {
		return Rn({ snapshot: r(e.value), timestamp: tt() });
	}
	let l = J(s()),
		a = J([]),
		c = J([]),
		u = (m) => {
			(i(e, o(m.snapshot)), (l.value = m));
		},
		f = () => {
			(a.value.unshift(l.value),
				(l.value = s()),
				t.capacity &&
					a.value.length > t.capacity &&
					a.value.splice(t.capacity, Number.POSITIVE_INFINITY),
				c.value.length && c.value.splice(0, c.value.length));
		},
		d = () => {
			(a.value.splice(0, a.value.length), c.value.splice(0, c.value.length));
		},
		p = () => {
			let m = a.value.shift();
			m && (c.value.unshift(l.value), u(m));
		},
		h = () => {
			let m = c.value.shift();
			m && (a.value.unshift(l.value), u(m));
		},
		y = () => {
			u(l.value);
		};
	return {
		source: e,
		undoStack: a,
		redoStack: c,
		last: l,
		history: C(() => [l.value, ...a.value]),
		canUndo: C(() => a.value.length > 0),
		canRedo: C(() => c.value.length > 0),
		clear: d,
		commit: f,
		reset: y,
		undo: p,
		redo: h,
	};
});
/** @line 2312 */
() => {
	undoStack.value.unshift(last.value);
	last.value = _createHistoryRecord();
	if (options.capacity && undoStack.value.length > options.capacity)
		undoStack.value.splice(options.capacity, Number.POSITIVE_INFINITY);
	if (redoStack.value.length) redoStack.value.splice(0, redoStack.value.length);
};
/** @line 2312 */
() => {
	(a.value.unshift(l.value),
		(l.value = s()),
		t.capacity &&
			a.value.length > t.capacity &&
			a.value.splice(t.capacity, Number.POSITIVE_INFINITY),
		c.value.length && c.value.splice(0, c.value.length));
};
/** @line 2312 */
() => {
	(o.value.unshift(u.value),
		(u.value = i()),
		t.capacity && o.value.length > t.capacity && o.value.splice(t.capacity, 1 / 0),
		s.value.length && s.value.splice(0, s.value.length));
};
/** @line 2362 */
(function useRefHistory(source, options = {}) {
	const { deep = false, flush = "pre", eventFilter, shouldCommit = () => true } = options;
	const {
		eventFilter: composedFilter,
		pause,
		resume: resumeTracking,
		isActive: isTracking,
	} = pausableFilter(eventFilter);
	let lastRawValue = source.value;
	const {
		ignoreUpdates,
		ignorePrevAsyncUpdates,
		stop: stop2,
	} = watchIgnorable(source, commit, {
		deep,
		flush,
		eventFilter: composedFilter,
	});
	function setSource(source2, value) {
		ignorePrevAsyncUpdates();
		ignoreUpdates(() => {
			source2.value = value;
			lastRawValue = value;
		});
	}
	const manualHistory = useManualRefHistory(source, {
		...options,
		clone: options.clone || deep,
		setSource,
	});
	const { clear, commit: manualCommit } = manualHistory;
	function commit() {
		ignorePrevAsyncUpdates();
		if (!shouldCommit(lastRawValue, source.value)) return;
		lastRawValue = source.value;
		manualCommit();
	}
	function resume(commitNow) {
		resumeTracking();
		if (commitNow) commit();
	}
	function batch2(fn) {
		let canceled = false;
		const cancel = () => (canceled = true);
		ignoreUpdates(() => {
			fn(cancel);
		});
		if (!canceled) commit();
	}
	function dispose() {
		stop2();
		clear();
	}
	return {
		...manualHistory,
		isTracking,
		pause,
		resume,
		commit,
		batch: batch2,
		dispose,
	};
});
/** @line 2362 */
(function Do(e, t = {}) {
	let { deep: n = !1, flush: r = "pre", eventFilter: o, shouldCommit: i = () => !0 } = t,
		{ eventFilter: s, pause: l, resume: a, isActive: c } = Jn(o),
		u = e.value,
		{
			ignoreUpdates: f,
			ignorePrevAsyncUpdates: d,
			stop: p,
		} = Et(e, v, { deep: n, flush: r, eventFilter: s });
	function h(x, N) {
		(d(),
			f(() => {
				((x.value = N), (u = N));
			}));
	}
	let y = ys(e, { ...t, clone: t.clone || n, setSource: h }),
		{ clear: m, commit: E } = y;
	function v() {
		(d(), i(u, e.value) && ((u = e.value), E()));
	}
	function _(x) {
		(a(), x && v());
	}
	function O(x) {
		let N = !1,
			S = () => (N = !0);
		(f(() => {
			x(S);
		}),
			N || v());
	}
	function w() {
		(p(), m());
	}
	return { ...y, isTracking: c, pause: l, resume: _, commit: v, batch: O, dispose: w };
});
/** @line 2362 */
(function aG(e, t = {}) {
	let { deep: n = !1, flush: l = "pre", eventFilter: r, shouldCommit: a = () => !0 } = t,
		{ eventFilter: i, pause: u, resume: o, isActive: s } = n2(r),
		c = e.value,
		{
			ignoreUpdates: v,
			ignorePrevAsyncUpdates: f,
			stop: d,
		} = ry(e, g, { deep: n, flush: l, eventFilter: i }),
		p = aY(e, {
			...t,
			clone: t.clone || n,
			setSource: function (e, t) {
				(f(),
					v(() => {
						((e.value = t), (c = t));
					}));
			},
		}),
		{ clear: h, commit: m } = p;
	function g() {
		(f(), a(c, e.value) && ((c = e.value), m()));
	}
	return {
		...p,
		isTracking: s,
		pause: u,
		resume: function (e) {
			(o(), e && g());
		},
		commit: g,
		batch: function (e) {
			let t = !1,
				n = () => (t = !0);
			(v(() => {
				e(n);
			}),
				t || g());
		},
		dispose: function () {
			(d(), h());
		},
	};
});
/** @line 2394 */
(function batch2(fn) {
	let canceled = false;
	const cancel = () => (canceled = true);
	ignoreUpdates(() => {
		fn(cancel);
	});
	if (!canceled) commit();
});
/** @line 2394 */
(function O(x) {
	let N = !1,
		S = () => (N = !0);
	(f(() => {
		x(S);
	}),
		N || v());
});
/** @line 2424 */
(function useDebouncedRefHistory(source, options = {}) {
	const filter = options.debounce ? debounceFilter(options.debounce) : void 0;
	return {
		...useRefHistory(source, {
			...options,
			eventFilter: filter,
		}),
	};
});
/** @line 2438 */
(function useDeviceMotion(options = {}) {
	const {
		window: window2 = defaultWindow,
		requestPermissions = false,
		eventFilter = bypassFilter,
	} = options;
	const isSupported = /* @__PURE__ */ useSupported(() => typeof DeviceMotionEvent !== "undefined");
	const requirePermissions = /* @__PURE__ */ useSupported(
		() =>
			isSupported.value &&
			"requestPermission" in DeviceMotionEvent &&
			typeof DeviceMotionEvent.requestPermission === "function",
	);
	const permissionGranted = shallowRef(false);
	const acceleration = ref({
		x: null,
		y: null,
		z: null,
	});
	const rotationRate = ref({
		alpha: null,
		beta: null,
		gamma: null,
	});
	const interval = shallowRef(0);
	const accelerationIncludingGravity = ref({
		x: null,
		y: null,
		z: null,
	});
	function init() {
		if (window2) {
			const onDeviceMotion = createFilterWrapper(eventFilter, (event) => {
				var _event$acceleration,
					_event$acceleration2,
					_event$acceleration3,
					_event$accelerationIn,
					_event$accelerationIn2,
					_event$accelerationIn3,
					_event$rotationRate,
					_event$rotationRate2,
					_event$rotationRate3;
				acceleration.value = {
					x:
						((_event$acceleration = event.acceleration) === null || _event$acceleration === void 0
							? void 0
							: _event$acceleration.x) || null,
					y:
						((_event$acceleration2 = event.acceleration) === null || _event$acceleration2 === void 0
							? void 0
							: _event$acceleration2.y) || null,
					z:
						((_event$acceleration3 = event.acceleration) === null || _event$acceleration3 === void 0
							? void 0
							: _event$acceleration3.z) || null,
				};
				accelerationIncludingGravity.value = {
					x:
						((_event$accelerationIn = event.accelerationIncludingGravity) === null ||
						_event$accelerationIn === void 0
							? void 0
							: _event$accelerationIn.x) || null,
					y:
						((_event$accelerationIn2 = event.accelerationIncludingGravity) === null ||
						_event$accelerationIn2 === void 0
							? void 0
							: _event$accelerationIn2.y) || null,
					z:
						((_event$accelerationIn3 = event.accelerationIncludingGravity) === null ||
						_event$accelerationIn3 === void 0
							? void 0
							: _event$accelerationIn3.z) || null,
				};
				rotationRate.value = {
					alpha:
						((_event$rotationRate = event.rotationRate) === null || _event$rotationRate === void 0
							? void 0
							: _event$rotationRate.alpha) || null,
					beta:
						((_event$rotationRate2 = event.rotationRate) === null || _event$rotationRate2 === void 0
							? void 0
							: _event$rotationRate2.beta) || null,
					gamma:
						((_event$rotationRate3 = event.rotationRate) === null || _event$rotationRate3 === void 0
							? void 0
							: _event$rotationRate3.gamma) || null,
				};
				interval.value = event.interval;
			});
			useEventListener(window2, "devicemotion", onDeviceMotion, { passive: true });
		}
	}
	const ensurePermissions = async () => {
		if (!requirePermissions.value) permissionGranted.value = true;
		if (permissionGranted.value) return;
		if (requirePermissions.value) {
			const requestPermission = DeviceMotionEvent.requestPermission;
			try {
				if ((await requestPermission()) === "granted") {
					permissionGranted.value = true;
					init();
				}
			} catch (error) {
				console.error(error);
			}
		}
	};
	if (isSupported.value) {
		if (requestPermissions && requirePermissions.value) ensurePermissions().then(() => init());
		else init();
	}
	return {
		acceleration,
		accelerationIncludingGravity,
		rotationRate,
		interval,
		isSupported,
		requirePermissions,
		ensurePermissions,
		permissionGranted,
	};
});
/** @line 2438 */
(function ku(e = {}) {
	let { window: t = $, requestPermissions: n = !1, eventFilter: r = Mt } = e,
		o = q(() => typeof DeviceMotionEvent < "u"),
		i = q(
			() =>
				o.value &&
				"requestPermission" in DeviceMotionEvent &&
				typeof DeviceMotionEvent.requestPermission == "function",
		),
		s = b(!1),
		l = J({ x: null, y: null, z: null }),
		a = J({ alpha: null, beta: null, gamma: null }),
		c = b(0),
		u = J({ x: null, y: null, z: null });
	function f() {
		if (t) {
			let p = nt(r, (h) => {
				var y, m, E, v, _, O, w, x, N;
				((l.value = {
					x: ((y = h.acceleration) === null || y === void 0 ? void 0 : y.x) || null,
					y: ((m = h.acceleration) === null || m === void 0 ? void 0 : m.y) || null,
					z: ((E = h.acceleration) === null || E === void 0 ? void 0 : E.z) || null,
				}),
					(u.value = {
						x:
							((v = h.accelerationIncludingGravity) === null || v === void 0 ? void 0 : v.x) ||
							null,
						y:
							((_ = h.accelerationIncludingGravity) === null || _ === void 0 ? void 0 : _.y) ||
							null,
						z:
							((O = h.accelerationIncludingGravity) === null || O === void 0 ? void 0 : O.z) ||
							null,
					}),
					(a.value = {
						alpha: ((w = h.rotationRate) === null || w === void 0 ? void 0 : w.alpha) || null,
						beta: ((x = h.rotationRate) === null || x === void 0 ? void 0 : x.beta) || null,
						gamma: ((N = h.rotationRate) === null || N === void 0 ? void 0 : N.gamma) || null,
					}),
					(c.value = h.interval));
			});
			A(t, "devicemotion", p, { passive: !0 });
		}
	}
	let d = async () => {
		if ((i.value || (s.value = !0), !s.value && i.value)) {
			let p = DeviceMotionEvent.requestPermission;
			try {
				(await p()) === "granted" && ((s.value = !0), f());
			} catch (h) {
				console.error(h);
			}
		}
	};
	return (
		o.value && (n && i.value ? d().then(() => f()) : f()),
		{
			acceleration: l,
			accelerationIncludingGravity: u,
			rotationRate: a,
			interval: c,
			isSupported: o,
			requirePermissions: i,
			ensurePermissions: d,
			permissionGranted: s,
		}
	);
});
/** @line 2438 */
(function aJ(e = {}) {
	let { window: t = rR, requestPermissions: n = !1, eventFilter: l = nZ } = e,
		r = rB(() => "u" > typeof DeviceMotionEvent),
		a = rB(
			() =>
				r.value &&
				"requestPermission" in DeviceMotionEvent &&
				"function" == typeof DeviceMotionEvent.requestPermission,
		),
		i = e1(!1),
		u = e0({ x: null, y: null, z: null }),
		o = e0({ alpha: null, beta: null, gamma: null }),
		s = e1(0),
		c = e0({ x: null, y: null, z: null });
	function v() {
		t &&
			rN(
				t,
				"devicemotion",
				nQ(l, (e) => {
					var t, n, l, r, a, i, v, f, d;
					((u.value = {
						x: (null == (t = e.acceleration) ? void 0 : t.x) || null,
						y: (null == (n = e.acceleration) ? void 0 : n.y) || null,
						z: (null == (l = e.acceleration) ? void 0 : l.z) || null,
					}),
						(c.value = {
							x: (null == (r = e.accelerationIncludingGravity) ? void 0 : r.x) || null,
							y: (null == (a = e.accelerationIncludingGravity) ? void 0 : a.y) || null,
							z: (null == (i = e.accelerationIncludingGravity) ? void 0 : i.z) || null,
						}),
						(o.value = {
							alpha: (null == (v = e.rotationRate) ? void 0 : v.alpha) || null,
							beta: (null == (f = e.rotationRate) ? void 0 : f.beta) || null,
							gamma: (null == (d = e.rotationRate) ? void 0 : d.gamma) || null,
						}),
						(s.value = e.interval));
				}),
				{ passive: !0 },
			);
	}
	let f = async () => {
		if ((a.value || (i.value = !0), !i.value && a.value)) {
			let e = DeviceMotionEvent.requestPermission;
			try {
				(await e()) === "granted" && ((i.value = !0), v());
			} catch (e) {
				console.error(e);
			}
		}
	};
	return (
		r.value && (n && a.value ? f().then(() => v()) : v()),
		{
			acceleration: u,
			accelerationIncludingGravity: c,
			rotationRate: o,
			interval: s,
			isSupported: r,
			requirePermissions: a,
			ensurePermissions: f,
			permissionGranted: i,
		}
	);
});
/** @line 2459 */
(function init() {
	if (window2) {
		const onDeviceMotion = createFilterWrapper(eventFilter, (event) => {
			var _event$acceleration,
				_event$acceleration2,
				_event$acceleration3,
				_event$accelerationIn,
				_event$accelerationIn2,
				_event$accelerationIn3,
				_event$rotationRate,
				_event$rotationRate2,
				_event$rotationRate3;
			acceleration.value = {
				x:
					((_event$acceleration = event.acceleration) === null || _event$acceleration === void 0
						? void 0
						: _event$acceleration.x) || null,
				y:
					((_event$acceleration2 = event.acceleration) === null || _event$acceleration2 === void 0
						? void 0
						: _event$acceleration2.y) || null,
				z:
					((_event$acceleration3 = event.acceleration) === null || _event$acceleration3 === void 0
						? void 0
						: _event$acceleration3.z) || null,
			};
			accelerationIncludingGravity.value = {
				x:
					((_event$accelerationIn = event.accelerationIncludingGravity) === null ||
					_event$accelerationIn === void 0
						? void 0
						: _event$accelerationIn.x) || null,
				y:
					((_event$accelerationIn2 = event.accelerationIncludingGravity) === null ||
					_event$accelerationIn2 === void 0
						? void 0
						: _event$accelerationIn2.y) || null,
				z:
					((_event$accelerationIn3 = event.accelerationIncludingGravity) === null ||
					_event$accelerationIn3 === void 0
						? void 0
						: _event$accelerationIn3.z) || null,
			};
			rotationRate.value = {
				alpha:
					((_event$rotationRate = event.rotationRate) === null || _event$rotationRate === void 0
						? void 0
						: _event$rotationRate.alpha) || null,
				beta:
					((_event$rotationRate2 = event.rotationRate) === null || _event$rotationRate2 === void 0
						? void 0
						: _event$rotationRate2.beta) || null,
				gamma:
					((_event$rotationRate3 = event.rotationRate) === null || _event$rotationRate3 === void 0
						? void 0
						: _event$rotationRate3.gamma) || null,
			};
			interval.value = event.interval;
		});
		useEventListener(window2, "devicemotion", onDeviceMotion, { passive: true });
	}
});
/** @line 2459 */
(function f() {
	if (t) {
		let p = nt(r, (h) => {
			var y, m, E, v, _, O, w, x, N;
			((l.value = {
				x: ((y = h.acceleration) === null || y === void 0 ? void 0 : y.x) || null,
				y: ((m = h.acceleration) === null || m === void 0 ? void 0 : m.y) || null,
				z: ((E = h.acceleration) === null || E === void 0 ? void 0 : E.z) || null,
			}),
				(u.value = {
					x: ((v = h.accelerationIncludingGravity) === null || v === void 0 ? void 0 : v.x) || null,
					y: ((_ = h.accelerationIncludingGravity) === null || _ === void 0 ? void 0 : _.y) || null,
					z: ((O = h.accelerationIncludingGravity) === null || O === void 0 ? void 0 : O.z) || null,
				}),
				(a.value = {
					alpha: ((w = h.rotationRate) === null || w === void 0 ? void 0 : w.alpha) || null,
					beta: ((x = h.rotationRate) === null || x === void 0 ? void 0 : x.beta) || null,
					gamma: ((N = h.rotationRate) === null || N === void 0 ? void 0 : N.gamma) || null,
				}),
				(c.value = h.interval));
		});
		A(t, "devicemotion", p, { passive: !0 });
	}
});
/** @line 2459 */
(function v() {
	t &&
		rN(
			t,
			"devicemotion",
			nQ(l, (e) => {
				var t, n, l, r, a, i, v, f, d;
				((u.value = {
					x: (null == (t = e.acceleration) ? void 0 : t.x) || null,
					y: (null == (n = e.acceleration) ? void 0 : n.y) || null,
					z: (null == (l = e.acceleration) ? void 0 : l.z) || null,
				}),
					(c.value = {
						x: (null == (r = e.accelerationIncludingGravity) ? void 0 : r.x) || null,
						y: (null == (a = e.accelerationIncludingGravity) ? void 0 : a.y) || null,
						z: (null == (i = e.accelerationIncludingGravity) ? void 0 : i.z) || null,
					}),
					(o.value = {
						alpha: (null == (v = e.rotationRate) ? void 0 : v.alpha) || null,
						beta: (null == (f = e.rotationRate) ? void 0 : f.beta) || null,
						gamma: (null == (d = e.rotationRate) ? void 0 : d.gamma) || null,
					}),
					(s.value = e.interval));
			}),
			{ passive: !0 },
		);
});
/** @line 2461 */
(event) => {
	var _event$acceleration,
		_event$acceleration2,
		_event$acceleration3,
		_event$accelerationIn,
		_event$accelerationIn2,
		_event$accelerationIn3,
		_event$rotationRate,
		_event$rotationRate2,
		_event$rotationRate3;
	acceleration.value = {
		x:
			((_event$acceleration = event.acceleration) === null || _event$acceleration === void 0
				? void 0
				: _event$acceleration.x) || null,
		y:
			((_event$acceleration2 = event.acceleration) === null || _event$acceleration2 === void 0
				? void 0
				: _event$acceleration2.y) || null,
		z:
			((_event$acceleration3 = event.acceleration) === null || _event$acceleration3 === void 0
				? void 0
				: _event$acceleration3.z) || null,
	};
	accelerationIncludingGravity.value = {
		x:
			((_event$accelerationIn = event.accelerationIncludingGravity) === null ||
			_event$accelerationIn === void 0
				? void 0
				: _event$accelerationIn.x) || null,
		y:
			((_event$accelerationIn2 = event.accelerationIncludingGravity) === null ||
			_event$accelerationIn2 === void 0
				? void 0
				: _event$accelerationIn2.y) || null,
		z:
			((_event$accelerationIn3 = event.accelerationIncludingGravity) === null ||
			_event$accelerationIn3 === void 0
				? void 0
				: _event$accelerationIn3.z) || null,
	};
	rotationRate.value = {
		alpha:
			((_event$rotationRate = event.rotationRate) === null || _event$rotationRate === void 0
				? void 0
				: _event$rotationRate.alpha) || null,
		beta:
			((_event$rotationRate2 = event.rotationRate) === null || _event$rotationRate2 === void 0
				? void 0
				: _event$rotationRate2.beta) || null,
		gamma:
			((_event$rotationRate3 = event.rotationRate) === null || _event$rotationRate3 === void 0
				? void 0
				: _event$rotationRate3.gamma) || null,
	};
	interval.value = event.interval;
};
/** @line 2461 */
(h) => {
	var y, m, E, v, _, O, w, x, N;
	((l.value = {
		x: ((y = h.acceleration) === null || y === void 0 ? void 0 : y.x) || null,
		y: ((m = h.acceleration) === null || m === void 0 ? void 0 : m.y) || null,
		z: ((E = h.acceleration) === null || E === void 0 ? void 0 : E.z) || null,
	}),
		(u.value = {
			x: ((v = h.accelerationIncludingGravity) === null || v === void 0 ? void 0 : v.x) || null,
			y: ((_ = h.accelerationIncludingGravity) === null || _ === void 0 ? void 0 : _.y) || null,
			z: ((O = h.accelerationIncludingGravity) === null || O === void 0 ? void 0 : O.z) || null,
		}),
		(a.value = {
			alpha: ((w = h.rotationRate) === null || w === void 0 ? void 0 : w.alpha) || null,
			beta: ((x = h.rotationRate) === null || x === void 0 ? void 0 : x.beta) || null,
			gamma: ((N = h.rotationRate) === null || N === void 0 ? void 0 : N.gamma) || null,
		}),
		(c.value = h.interval));
};
/** @line 2461 */
(e) => {
	var t, n, l, r, a, i, v, f, d;
	((u.value = {
		x: (null == (t = e.acceleration) ? void 0 : t.x) || null,
		y: (null == (n = e.acceleration) ? void 0 : n.y) || null,
		z: (null == (l = e.acceleration) ? void 0 : l.z) || null,
	}),
		(c.value = {
			x: (null == (r = e.accelerationIncludingGravity) ? void 0 : r.x) || null,
			y: (null == (a = e.accelerationIncludingGravity) ? void 0 : a.y) || null,
			z: (null == (i = e.accelerationIncludingGravity) ? void 0 : i.z) || null,
		}),
		(o.value = {
			alpha: (null == (v = e.rotationRate) ? void 0 : v.alpha) || null,
			beta: (null == (f = e.rotationRate) ? void 0 : f.beta) || null,
			gamma: (null == (d = e.rotationRate) ? void 0 : d.gamma) || null,
		}),
		(s.value = e.interval));
};
/** @line 2483 */
async () => {
	if (!requirePermissions.value) permissionGranted.value = true;
	if (permissionGranted.value) return;
	if (requirePermissions.value) {
		const requestPermission = DeviceMotionEvent.requestPermission;
		try {
			if ((await requestPermission()) === "granted") {
				permissionGranted.value = true;
				init();
			}
		} catch (error) {
			console.error(error);
		}
	}
};
/** @line 2483 */
async () => {
	if ((i.value || (s.value = !0), !s.value && i.value)) {
		let p = DeviceMotionEvent.requestPermission;
		try {
			(await p()) === "granted" && ((s.value = !0), f());
		} catch (h) {
			console.error(h);
		}
	}
};
/** @line 2522 */
(function useDeviceOrientation(options = {}) {
	const { window: window2 = defaultWindow } = options;
	const isSupported = /* @__PURE__ */ useSupported(
		() => window2 && "DeviceOrientationEvent" in window2,
	);
	const isAbsolute = shallowRef(false);
	const alpha = shallowRef(null);
	const beta = shallowRef(null);
	const gamma = shallowRef(null);
	if (window2 && isSupported.value)
		useEventListener(
			window2,
			"deviceorientation",
			(event) => {
				isAbsolute.value = event.absolute;
				alpha.value = event.alpha;
				beta.value = event.beta;
				gamma.value = event.gamma;
			},
			{ passive: true },
		);
	return {
		isSupported,
		isAbsolute,
		alpha,
		beta,
		gamma,
	};
});
/** @line 2522 */
(function _s(e = {}) {
	let { window: t = $ } = e,
		n = q(() => t && "DeviceOrientationEvent" in t),
		r = b(!1),
		o = b(null),
		i = b(null),
		s = b(null);
	return (
		t &&
			n.value &&
			A(
				t,
				"deviceorientation",
				(l) => {
					((r.value = l.absolute), (o.value = l.alpha), (i.value = l.beta), (s.value = l.gamma));
				},
				{ passive: !0 },
			),
		{ isSupported: n, isAbsolute: r, alpha: o, beta: i, gamma: s }
	);
});
/** @line 2529 */
(event) => {
	isAbsolute.value = event.absolute;
	alpha.value = event.alpha;
	beta.value = event.beta;
	gamma.value = event.gamma;
};
/** @line 2551 */
(function useDevicePixelRatio(options = {}) {
	const { window: window2 = defaultWindow } = options;
	const pixelRatio = shallowRef(1);
	const query = useMediaQuery(() => `(resolution: ${pixelRatio.value}dppx)`, options);
	let stop2 = noop;
	if (window2) stop2 = watchImmediate(query, () => (pixelRatio.value = window2.devicePixelRatio));
	return {
		pixelRatio: shallowReadonly(pixelRatio),
		stop: stop2,
	};
});
/** @line 2551 */
(function Mu(e = {}) {
	let { window: t = $ } = e,
		n = b(1),
		r = me(() => `(resolution: ${n.value}dppx)`, e),
		o = X;
	return (t && (o = or(r, () => (n.value = t.devicePixelRatio))), { pixelRatio: U(n), stop: o });
});
/** @line 2569 */
(function useDevicesList(options = {}) {
	const {
		navigator: navigator2 = defaultNavigator,
		requestPermissions = false,
		constraints = {
			audio: true,
			video: true,
		},
		onUpdated: onUpdated2,
	} = options;
	const devices = shallowRef([]);
	const videoInputs = computed2(() => devices.value.filter((i) => i.kind === "videoinput"));
	const audioInputs = computed2(() => devices.value.filter((i) => i.kind === "audioinput"));
	const audioOutputs = computed2(() => devices.value.filter((i) => i.kind === "audiooutput"));
	const isSupported = /* @__PURE__ */ useSupported(
		() => navigator2 && navigator2.mediaDevices && navigator2.mediaDevices.enumerateDevices,
	);
	const permissionGranted = shallowRef(false);
	let stream;
	async function update() {
		if (!isSupported.value) return;
		devices.value = await navigator2.mediaDevices.enumerateDevices();
		onUpdated2 === null || onUpdated2 === void 0 || onUpdated2(devices.value);
		if (stream) {
			stream.getTracks().forEach((t) => t.stop());
			stream = null;
		}
	}
	async function ensurePermissions() {
		const deviceName = constraints.video ? "camera" : "microphone";
		if (!isSupported.value) return false;
		if (permissionGranted.value) return true;
		const { state, query } = /* @__PURE__ */ usePermission(deviceName, { controls: true });
		await query();
		if (state.value !== "granted") {
			let granted = true;
			try {
				const allDevices = await navigator2.mediaDevices.enumerateDevices();
				const hasCamera = allDevices.some((device) => device.kind === "videoinput");
				const hasMicrophone = allDevices.some(
					(device) => device.kind === "audioinput" || device.kind === "audiooutput",
				);
				constraints.video = hasCamera ? constraints.video : false;
				constraints.audio = hasMicrophone ? constraints.audio : false;
				stream = await navigator2.mediaDevices.getUserMedia(constraints);
			} catch (_unused) {
				stream = null;
				granted = false;
			}
			update();
			permissionGranted.value = granted;
		} else permissionGranted.value = true;
		return permissionGranted.value;
	}
	if (isSupported.value) {
		if (requestPermissions) ensurePermissions();
		useEventListener(navigator2.mediaDevices, "devicechange", update, { passive: true });
		update();
	}
	return {
		devices,
		ensurePermissions,
		permissionGranted,
		videoInputs,
		audioInputs,
		audioOutputs,
		isSupported,
	};
});
/** @line 2569 */
(function Iu(e = {}) {
	let {
			navigator: t = be,
			requestPermissions: n = !1,
			constraints: r = { audio: !0, video: !0 },
			onUpdated: o,
		} = e,
		i = b([]),
		s = C(() => i.value.filter((h) => h.kind === "videoinput")),
		l = C(() => i.value.filter((h) => h.kind === "audioinput")),
		a = C(() => i.value.filter((h) => h.kind === "audiooutput")),
		c = q(() => t && t.mediaDevices && t.mediaDevices.enumerateDevices),
		u = b(!1),
		f;
	async function d() {
		c.value &&
			((i.value = await t.mediaDevices.enumerateDevices()),
			o?.(i.value),
			f && (f.getTracks().forEach((h) => h.stop()), (f = null)));
	}
	async function p() {
		let h = r.video ? "camera" : "microphone";
		if (!c.value) return !1;
		if (u.value) return !0;
		let { state: y, query: m } = fr(h, { controls: !0 });
		if ((await m(), y.value !== "granted")) {
			let E = !0;
			try {
				let v = await t.mediaDevices.enumerateDevices(),
					_ = v.some((w) => w.kind === "videoinput"),
					O = v.some((w) => w.kind === "audioinput" || w.kind === "audiooutput");
				((r.video = _ ? r.video : !1),
					(r.audio = O ? r.audio : !1),
					(f = await t.mediaDevices.getUserMedia(r)));
			} catch {
				((f = null), (E = !1));
			}
			(d(), (u.value = E));
		} else u.value = !0;
		return u.value;
	}
	return (
		c.value && (n && p(), A(t.mediaDevices, "devicechange", d, { passive: !0 }), d()),
		{
			devices: i,
			ensurePermissions: p,
			permissionGranted: u,
			videoInputs: s,
			audioInputs: l,
			audioOutputs: a,
			isSupported: c,
		}
	);
});
/** @line 2569 */
(function aZ(e = {}) {
	let t,
		{
			navigator: n = rF,
			requestPermissions: l = !1,
			constraints: r = { audio: !0, video: !0 },
			onUpdated: a,
		} = e,
		i = e1([]),
		u = t3(() => i.value.filter((e) => "videoinput" === e.kind)),
		o = t3(() => i.value.filter((e) => "audioinput" === e.kind)),
		s = t3(() => i.value.filter((e) => "audiooutput" === e.kind)),
		c = rB(() => n && n.mediaDevices && n.mediaDevices.enumerateDevices),
		v = e1(!1);
	async function f() {
		c.value &&
			((i.value = await n.mediaDevices.enumerateDevices()),
			null == a || a(i.value),
			t && (t.getTracks().forEach((e) => e.stop()), (t = null)));
	}
	async function d() {
		let e = r.video ? "camera" : "microphone";
		if (!c.value) return !1;
		if (v.value) return !0;
		let { state: l, query: a } = ax(e, { controls: !0 });
		if ((await a(), "granted" !== l.value)) {
			let e = !0;
			try {
				let e = await n.mediaDevices.enumerateDevices(),
					l = e.some((e) => "videoinput" === e.kind),
					a = e.some((e) => "audioinput" === e.kind || "audiooutput" === e.kind);
				((r.video = !!l && r.video),
					(r.audio = !!a && r.audio),
					(t = await n.mediaDevices.getUserMedia(r)));
			} catch (n) {
				((t = null), (e = !1));
			}
			(f(), (v.value = e));
		} else v.value = !0;
		return v.value;
	}
	return (
		c.value && (l && d(), rN(n.mediaDevices, "devicechange", f, { passive: !0 }), f()),
		{
			devices: i,
			ensurePermissions: d,
			permissionGranted: v,
			videoInputs: u,
			audioInputs: o,
			audioOutputs: s,
			isSupported: c,
		}
	);
});
/** @line 2581 */
(async function update() {
	if (!isSupported.value) return;
	devices.value = await navigator2.mediaDevices.enumerateDevices();
	onUpdated2 === null || onUpdated2 === void 0 || onUpdated2(devices.value);
	if (stream) {
		stream.getTracks().forEach((t) => t.stop());
		stream = null;
	}
});
/** @line 2581 */
(async function d() {
	c.value &&
		((i.value = await t.mediaDevices.enumerateDevices()),
		o?.(i.value),
		f && (f.getTracks().forEach((h) => h.stop()), (f = null)));
});
/** @line 2581 */
(async function f() {
	c.value &&
		((i.value = await n.mediaDevices.enumerateDevices()),
		null == a || a(i.value),
		t && (t.getTracks().forEach((e) => e.stop()), (t = null)));
});
/** @line 2590 */
(async function ensurePermissions() {
	const deviceName = constraints.video ? "camera" : "microphone";
	if (!isSupported.value) return false;
	if (permissionGranted.value) return true;
	const { state, query } = /* @__PURE__ */ usePermission(deviceName, { controls: true });
	await query();
	if (state.value !== "granted") {
		let granted = true;
		try {
			const allDevices = await navigator2.mediaDevices.enumerateDevices();
			const hasCamera = allDevices.some((device) => device.kind === "videoinput");
			const hasMicrophone = allDevices.some(
				(device) => device.kind === "audioinput" || device.kind === "audiooutput",
			);
			constraints.video = hasCamera ? constraints.video : false;
			constraints.audio = hasMicrophone ? constraints.audio : false;
			stream = await navigator2.mediaDevices.getUserMedia(constraints);
		} catch (_unused) {
			stream = null;
			granted = false;
		}
		update();
		permissionGranted.value = granted;
	} else permissionGranted.value = true;
	return permissionGranted.value;
});
/** @line 2590 */
(async function p() {
	let h = r.video ? "camera" : "microphone";
	if (!c.value) return !1;
	if (u.value) return !0;
	let { state: y, query: m } = fr(h, { controls: !0 });
	if ((await m(), y.value !== "granted")) {
		let E = !0;
		try {
			let v = await t.mediaDevices.enumerateDevices(),
				_ = v.some((w) => w.kind === "videoinput"),
				O = v.some((w) => w.kind === "audioinput" || w.kind === "audiooutput");
			((r.video = _ ? r.video : !1),
				(r.audio = O ? r.audio : !1),
				(f = await t.mediaDevices.getUserMedia(r)));
		} catch {
			((f = null), (E = !1));
		}
		(d(), (u.value = E));
	} else u.value = !0;
	return u.value;
});
/** @line 2590 */
(async function d() {
	let e = r.video ? "camera" : "microphone";
	if (!c.value) return !1;
	if (v.value) return !0;
	let { state: l, query: a } = ax(e, { controls: !0 });
	if ((await a(), "granted" !== l.value)) {
		let e = !0;
		try {
			let e = await n.mediaDevices.enumerateDevices(),
				l = e.some((e) => "videoinput" === e.kind),
				a = e.some((e) => "audioinput" === e.kind || "audiooutput" === e.kind);
			((r.video = !!l && r.video),
				(r.audio = !!a && r.audio),
				(t = await n.mediaDevices.getUserMedia(r)));
		} catch (n) {
			((t = null), (e = !1));
		}
		(f(), (v.value = e));
	} else v.value = !0;
	return v.value;
});
/** @line 2636 */
(function useDisplayMedia(options = {}) {
	var _options$enabled;
	const enabled = shallowRef(
		(_options$enabled = options.enabled) !== null && _options$enabled !== void 0
			? _options$enabled
			: false,
	);
	const video = options.video;
	const audio = options.audio;
	const { navigator: navigator2 = defaultNavigator } = options;
	const isSupported = /* @__PURE__ */ useSupported(() => {
		var _navigator$mediaDevic;
		return navigator2 === null ||
			navigator2 === void 0 ||
			(_navigator$mediaDevic = navigator2.mediaDevices) === null ||
			_navigator$mediaDevic === void 0
			? void 0
			: _navigator$mediaDevic.getDisplayMedia;
	});
	const constraint = {
		audio,
		video,
	};
	const stream = shallowRef();
	async function _start() {
		var _stream$value;
		if (!isSupported.value || stream.value) return;
		stream.value = await navigator2.mediaDevices.getDisplayMedia(constraint);
		(_stream$value = stream.value) === null ||
			_stream$value === void 0 ||
			_stream$value
				.getTracks()
				.forEach((t) => useEventListener(t, "ended", stop2, { passive: true }));
		return stream.value;
	}
	async function _stop() {
		var _stream$value2;
		(_stream$value2 = stream.value) === null ||
			_stream$value2 === void 0 ||
			_stream$value2.getTracks().forEach((t) => t.stop());
		stream.value = void 0;
	}
	function stop2() {
		_stop();
		enabled.value = false;
	}
	async function start() {
		await _start();
		if (stream.value) enabled.value = true;
		return stream.value;
	}
	watch2(
		enabled,
		(v) => {
			if (v) _start();
			else _stop();
		},
		{ immediate: true },
	);
	return {
		isSupported,
		stream,
		start,
		stop: stop2,
		enabled,
	};
});
/** @line 2636 */
(function $u(e = {}) {
	var t;
	let n = b((t = e.enabled) !== null && t !== void 0 ? t : !1),
		r = e.video,
		o = e.audio,
		{ navigator: i = be } = e,
		s = q(() => {
			var p;
			return i == null || (p = i.mediaDevices) === null || p === void 0
				? void 0
				: p.getDisplayMedia;
		}),
		l = { audio: o, video: r },
		a = b();
	async function c() {
		var p;
		if (!(!s.value || a.value))
			return (
				(a.value = await i.mediaDevices.getDisplayMedia(l)),
				(p = a.value) === null ||
					p === void 0 ||
					p.getTracks().forEach((h) => A(h, "ended", f, { passive: !0 })),
				a.value
			);
	}
	async function u() {
		var p;
		((p = a.value) === null || p === void 0 || p.getTracks().forEach((h) => h.stop()),
			(a.value = void 0));
	}
	function f() {
		(u(), (n.value = !1));
	}
	async function d() {
		return (await c(), a.value && (n.value = !0), a.value);
	}
	return (
		M(
			n,
			(p) => {
				p ? c() : u();
			},
			{ immediate: !0 },
		),
		{ isSupported: s, stream: a, start: d, stop: f, enabled: n }
	);
});
/** @line 2642 */
() => {
	var _navigator$mediaDevic;
	return navigator2 === null ||
		navigator2 === void 0 ||
		(_navigator$mediaDevic = navigator2.mediaDevices) === null ||
		_navigator$mediaDevic === void 0
		? void 0
		: _navigator$mediaDevic.getDisplayMedia;
};
/** @line 2642 */
() => {
	var p;
	return i == null || (p = i.mediaDevices) === null || p === void 0 ? void 0 : p.getDisplayMedia;
};
/** @line 2651 */
(async function _start() {
	var _stream$value;
	if (!isSupported.value || stream.value) return;
	stream.value = await navigator2.mediaDevices.getDisplayMedia(constraint);
	(_stream$value = stream.value) === null ||
		_stream$value === void 0 ||
		_stream$value
			.getTracks()
			.forEach((t) => useEventListener(t, "ended", stop2, { passive: true }));
	return stream.value;
});
/** @line 2651 */
(async function c() {
	var p;
	if (!(!s.value || a.value))
		return (
			(a.value = await i.mediaDevices.getDisplayMedia(l)),
			(p = a.value) === null ||
				p === void 0 ||
				p.getTracks().forEach((h) => A(h, "ended", f, { passive: !0 })),
			a.value
		);
});
/** @line 2651 */
(async function s() {
	var e;
	if (i.value && !o.value)
		return (
			(o.value = await a.mediaDevices.getDisplayMedia(u)),
			null == (e = o.value) || e.getTracks().forEach((e) => rN(e, "ended", v, { passive: !0 })),
			o.value
		);
});
/** @line 2692 */
(function useDocumentVisibility(options = {}) {
	const { document: document2 = defaultDocument } = options;
	if (!document2) return shallowRef("visible");
	const visibility = shallowRef(document2.visibilityState);
	useEventListener(
		document2,
		"visibilitychange",
		() => {
			visibility.value = document2.visibilityState;
		},
		{ passive: true },
	);
	return visibility;
});
/** @line 2692 */
(function Es(e = {}) {
	let { document: t = ge } = e;
	if (!t) return b("visible");
	let n = b(t.visibilityState);
	return (
		A(
			t,
			"visibilitychange",
			() => {
				n.value = t.visibilityState;
			},
			{ passive: !0 },
		),
		n
	);
});
/** @line 2707 */
(function clampContainerScroll(container) {
	if (container.scrollLeft > container.scrollWidth - container.clientWidth)
		container.scrollLeft = Math.max(0, container.scrollWidth - container.clientWidth);
	if (container.scrollTop > container.scrollHeight - container.clientHeight)
		container.scrollTop = Math.max(0, container.scrollHeight - container.clientHeight);
});
/** @line 2707 */
(function Fu(e) {
	(e.scrollLeft > e.scrollWidth - e.clientWidth &&
		(e.scrollLeft = Math.max(0, e.scrollWidth - e.clientWidth)),
		e.scrollTop > e.scrollHeight - e.clientHeight &&
			(e.scrollTop = Math.max(0, e.scrollHeight - e.clientHeight)));
});
/** @line 2718 */
(function useDraggable(target, options = {}) {
	var _toValue, _toValue2, _toValue3, _scrollConfig$directi;
	const {
		pointerTypes,
		preventDefault: preventDefault2,
		stopPropagation,
		exact,
		onMove,
		onEnd,
		onStart,
		initialValue,
		axis = "both",
		draggingElement = defaultWindow,
		containerElement,
		handle: draggingHandle = target,
		buttons = [0],
		restrictInView,
		autoScroll = false,
	} = options;
	const position = ref(
		(_toValue = toValue(initialValue)) !== null && _toValue !== void 0
			? _toValue
			: {
					x: 0,
					y: 0,
				},
	);
	const pressedDelta = ref();
	const filterEvent = (e) => {
		if (pointerTypes) return pointerTypes.includes(e.pointerType);
		return true;
	};
	const handleEvent = (e) => {
		if (toValue(preventDefault2)) e.preventDefault();
		if (toValue(stopPropagation)) e.stopPropagation();
	};
	const scrollConfig = toValue(autoScroll);
	const scrollSettings =
		typeof scrollConfig === "object"
			? {
					speed:
						(_toValue2 = toValue(scrollConfig.speed)) !== null && _toValue2 !== void 0
							? _toValue2
							: defaultScrollConfig.speed,
					margin:
						(_toValue3 = toValue(scrollConfig.margin)) !== null && _toValue3 !== void 0
							? _toValue3
							: defaultScrollConfig.margin,
					direction:
						(_scrollConfig$directi = scrollConfig.direction) !== null &&
						_scrollConfig$directi !== void 0
							? _scrollConfig$directi
							: defaultScrollConfig.direction,
				}
			: defaultScrollConfig;
	const getScrollAxisValues = (value) =>
		typeof value === "number" ? [value, value] : [value.x, value.y];
	const handleAutoScroll = (container, targetRect, position2) => {
		const { clientWidth, clientHeight, scrollLeft, scrollTop, scrollWidth, scrollHeight } =
			container;
		const [marginX, marginY] = getScrollAxisValues(scrollSettings.margin);
		const [speedX, speedY] = getScrollAxisValues(scrollSettings.speed);
		let deltaX = 0;
		let deltaY = 0;
		if (scrollSettings.direction === "x" || scrollSettings.direction === "both") {
			if (position2.x < marginX && scrollLeft > 0) deltaX = -speedX;
			else if (
				position2.x + targetRect.width > clientWidth - marginX &&
				scrollLeft < scrollWidth - clientWidth
			)
				deltaX = speedX;
		}
		if (scrollSettings.direction === "y" || scrollSettings.direction === "both") {
			if (position2.y < marginY && scrollTop > 0) deltaY = -speedY;
			else if (
				position2.y + targetRect.height > clientHeight - marginY &&
				scrollTop < scrollHeight - clientHeight
			)
				deltaY = speedY;
		}
		if (deltaX || deltaY)
			container.scrollBy({
				left: deltaX,
				top: deltaY,
				behavior: "auto",
			});
	};
	let autoScrollInterval = null;
	const startAutoScroll = () => {
		const container = toValue(containerElement);
		if (container && !autoScrollInterval)
			autoScrollInterval = setInterval(() => {
				const targetRect = toValue(target).getBoundingClientRect();
				const { x, y } = position.value;
				const relativePosition = {
					x: x - container.scrollLeft,
					y: y - container.scrollTop,
				};
				if (relativePosition.x >= 0 && relativePosition.y >= 0) {
					handleAutoScroll(container, targetRect, relativePosition);
					relativePosition.x += container.scrollLeft;
					relativePosition.y += container.scrollTop;
					position.value = relativePosition;
				}
			}, 1e3 / 60);
	};
	const stopAutoScroll = () => {
		if (autoScrollInterval) {
			clearInterval(autoScrollInterval);
			autoScrollInterval = null;
		}
	};
	const isPointerNearEdge = (pointer, container, margin, targetRect) => {
		const [marginX, marginY] = typeof margin === "number" ? [margin, margin] : [margin.x, margin.y];
		const { clientWidth, clientHeight } = container;
		return (
			pointer.x < marginX ||
			pointer.x + targetRect.width > clientWidth - marginX ||
			pointer.y < marginY ||
			pointer.y + targetRect.height > clientHeight - marginY
		);
	};
	const checkAutoScroll = () => {
		if (toValue(options.disabled) || !pressedDelta.value) return;
		const container = toValue(containerElement);
		if (!container) return;
		const targetRect = toValue(target).getBoundingClientRect();
		const { x, y } = position.value;
		const relativePosition = {
			x: x - container.scrollLeft,
			y: y - container.scrollTop,
		};
		if (isPointerNearEdge(relativePosition, container, scrollSettings.margin, targetRect))
			startAutoScroll();
		else stopAutoScroll();
	};
	if (toValue(autoScroll)) watch2(position, checkAutoScroll);
	const start = (e) => {
		var _container$getBoundin;
		if (!toValue(buttons).includes(e.button)) return;
		if (toValue(options.disabled) || !filterEvent(e)) return;
		if (toValue(exact) && e.target !== toValue(target)) return;
		const container = toValue(containerElement);
		const containerRect =
			container === null ||
			container === void 0 ||
			(_container$getBoundin = container.getBoundingClientRect) === null ||
			_container$getBoundin === void 0
				? void 0
				: _container$getBoundin.call(container);
		const targetRect = toValue(target).getBoundingClientRect();
		const pos = {
			x:
				e.clientX -
				(container
					? targetRect.left - containerRect.left + (autoScroll ? 0 : container.scrollLeft)
					: targetRect.left),
			y:
				e.clientY -
				(container
					? targetRect.top - containerRect.top + (autoScroll ? 0 : container.scrollTop)
					: targetRect.top),
		};
		if ((onStart === null || onStart === void 0 ? void 0 : onStart(pos, e)) === false) return;
		pressedDelta.value = pos;
		handleEvent(e);
	};
	const move = (e) => {
		if (toValue(options.disabled) || !filterEvent(e)) return;
		if (!pressedDelta.value) return;
		const container = toValue(containerElement);
		if (container instanceof HTMLElement) clampContainerScroll(container);
		const targetRect = toValue(target).getBoundingClientRect();
		let { x, y } = position.value;
		if (axis === "x" || axis === "both") {
			x = e.clientX - pressedDelta.value.x;
			if (container) x = Math.min(Math.max(0, x), container.scrollWidth - targetRect.width);
		}
		if (axis === "y" || axis === "both") {
			y = e.clientY - pressedDelta.value.y;
			if (container) y = Math.min(Math.max(0, y), container.scrollHeight - targetRect.height);
		}
		if (toValue(autoScroll) && container) {
			if (autoScrollInterval === null)
				handleAutoScroll(container, targetRect, {
					x,
					y,
				});
			x += container.scrollLeft;
			y += container.scrollTop;
		}
		if (container && (restrictInView || autoScroll)) {
			if (axis !== "y") {
				const relativeX = x - container.scrollLeft;
				if (relativeX < 0) x = container.scrollLeft;
				else if (relativeX > container.clientWidth - targetRect.width)
					x = container.clientWidth - targetRect.width + container.scrollLeft;
			}
			if (axis !== "x") {
				const relativeY = y - container.scrollTop;
				if (relativeY < 0) y = container.scrollTop;
				else if (relativeY > container.clientHeight - targetRect.height)
					y = container.clientHeight - targetRect.height + container.scrollTop;
			}
		}
		position.value = {
			x,
			y,
		};
		onMove === null || onMove === void 0 || onMove(position.value, e);
		handleEvent(e);
	};
	const end = (e) => {
		if (toValue(options.disabled) || !filterEvent(e)) return;
		if (!pressedDelta.value) return;
		pressedDelta.value = void 0;
		if (autoScroll) stopAutoScroll();
		onEnd === null || onEnd === void 0 || onEnd(position.value, e);
		handleEvent(e);
	};
	if (isClient) {
		const config = () => {
			var _options$capture;
			return {
				capture:
					(_options$capture = options.capture) !== null && _options$capture !== void 0
						? _options$capture
						: true,
				passive: !toValue(preventDefault2),
			};
		};
		useEventListener(draggingHandle, "pointerdown", start, config);
		useEventListener(draggingElement, "pointermove", move, config);
		useEventListener(draggingElement, ["pointerup", "pointercancel"], end, config);
	}
	return {
		...toRefs2(position),
		position,
		isDragging: computed2(() => !!pressedDelta.value),
		style: computed2(
			() => `
      left: ${position.value.x}px;
      top: ${position.value.y}px;
      ${autoScroll ? "text-wrap: nowrap;" : ""}
    `,
		),
	};
});
/** @line 2718 */
(function Lu(e, t = {}) {
	var n, r, o, i;
	let {
			pointerTypes: s,
			preventDefault: l,
			stopPropagation: a,
			exact: c,
			onMove: u,
			onEnd: f,
			onStart: d,
			initialValue: p,
			axis: h = "both",
			draggingElement: y = $,
			containerElement: m,
			handle: E = e,
			buttons: v = [0],
			restrictInView: _,
			autoScroll: O = !1,
		} = t,
		w = J((n = g(p)) !== null && n !== void 0 ? n : { x: 0, y: 0 }),
		x = J(),
		N = (L) => (s ? s.includes(L.pointerType) : !0),
		S = (L) => {
			(g(l) && L.preventDefault(), g(a) && L.stopPropagation());
		},
		D = g(O),
		V =
			typeof D == "object"
				? {
						speed: (r = g(D.speed)) !== null && r !== void 0 ? r : lr.speed,
						margin: (o = g(D.margin)) !== null && o !== void 0 ? o : lr.margin,
						direction: (i = D.direction) !== null && i !== void 0 ? i : lr.direction,
					}
				: lr,
		k = (L) => (typeof L == "number" ? [L, L] : [L.x, L.y]),
		T = (L, j, Z) => {
			let {
					clientWidth: ee,
					clientHeight: Y,
					scrollLeft: Q,
					scrollTop: Pe,
					scrollWidth: mr,
					scrollHeight: Ws,
				} = L,
				[ko, Mo] = k(V.margin),
				[Io, $o] = k(V.speed),
				vn = 0,
				mn = 0;
			((V.direction === "x" || V.direction === "both") &&
				(Z.x < ko && Q > 0 ? (vn = -Io) : Z.x + j.width > ee - ko && Q < mr - ee && (vn = Io)),
				(V.direction === "y" || V.direction === "both") &&
					(Z.y < Mo && Pe > 0 ? (mn = -$o) : Z.y + j.height > Y - Mo && Pe < Ws - Y && (mn = $o)),
				(vn || mn) && L.scrollBy({ left: vn, top: mn, behavior: "auto" }));
		},
		R = null,
		P = () => {
			let L = g(m);
			L &&
				!R &&
				(R = setInterval(() => {
					let j = g(e).getBoundingClientRect(),
						{ x: Z, y: ee } = w.value,
						Y = { x: Z - L.scrollLeft, y: ee - L.scrollTop };
					Y.x >= 0 &&
						Y.y >= 0 &&
						(T(L, j, Y), (Y.x += L.scrollLeft), (Y.y += L.scrollTop), (w.value = Y));
				}, 1e3 / 60));
		},
		F = () => {
			R && (clearInterval(R), (R = null));
		},
		H = (L, j, Z, ee) => {
			let [Y, Q] = typeof Z == "number" ? [Z, Z] : [Z.x, Z.y],
				{ clientWidth: Pe, clientHeight: mr } = j;
			return L.x < Y || L.x + ee.width > Pe - Y || L.y < Q || L.y + ee.height > mr - Q;
		},
		I = () => {
			if (g(t.disabled) || !x.value) return;
			let L = g(m);
			if (!L) return;
			let j = g(e).getBoundingClientRect(),
				{ x: Z, y: ee } = w.value,
				Y = { x: Z - L.scrollLeft, y: ee - L.scrollTop };
			H(Y, L, V.margin, j) ? P() : F();
		};
	g(O) && M(w, I);
	let W = (L) => {
			var j;
			if (!g(v).includes(L.button) || g(t.disabled) || !N(L) || (g(c) && L.target !== g(e))) return;
			let Z = g(m),
				ee =
					Z == null || (j = Z.getBoundingClientRect) === null || j === void 0 ? void 0 : j.call(Z),
				Y = g(e).getBoundingClientRect(),
				Q = {
					x: L.clientX - (Z ? Y.left - ee.left + (O ? 0 : Z.scrollLeft) : Y.left),
					y: L.clientY - (Z ? Y.top - ee.top + (O ? 0 : Z.scrollTop) : Y.top),
				};
			d?.(Q, L) !== !1 && ((x.value = Q), S(L));
		},
		ae = (L) => {
			if (g(t.disabled) || !N(L) || !x.value) return;
			let j = g(m);
			j instanceof HTMLElement && Fu(j);
			let Z = g(e).getBoundingClientRect(),
				{ x: ee, y: Y } = w.value;
			if (
				((h === "x" || h === "both") &&
					((ee = L.clientX - x.value.x),
					j && (ee = Math.min(Math.max(0, ee), j.scrollWidth - Z.width))),
				(h === "y" || h === "both") &&
					((Y = L.clientY - x.value.y),
					j && (Y = Math.min(Math.max(0, Y), j.scrollHeight - Z.height))),
				g(O) &&
					j &&
					(R === null && T(j, Z, { x: ee, y: Y }), (ee += j.scrollLeft), (Y += j.scrollTop)),
				j && (_ || O))
			) {
				if (h !== "y") {
					let Q = ee - j.scrollLeft;
					Q < 0
						? (ee = j.scrollLeft)
						: Q > j.clientWidth - Z.width && (ee = j.clientWidth - Z.width + j.scrollLeft);
				}
				if (h !== "x") {
					let Q = Y - j.scrollTop;
					Q < 0
						? (Y = j.scrollTop)
						: Q > j.clientHeight - Z.height && (Y = j.clientHeight - Z.height + j.scrollTop);
				}
			}
			((w.value = { x: ee, y: Y }), u?.(w.value, L), S(L));
		},
		ie = (L) => {
			g(t.disabled) || !N(L) || (x.value && ((x.value = void 0), O && F(), f?.(w.value, L), S(L)));
		};
	if (se) {
		let L = () => {
			var j;
			return { capture: (j = t.capture) !== null && j !== void 0 ? j : !0, passive: !g(l) };
		};
		(A(E, "pointerdown", W, L),
			A(y, "pointermove", ae, L),
			A(y, ["pointerup", "pointercancel"], ie, L));
	}
	return {
		...nr(w),
		position: w,
		isDragging: C(() => !!x.value),
		style: C(
			() => `
      left: ${w.value.x}px;
      top: ${w.value.y}px;
      ${O ? "text-wrap: nowrap;" : ""}
    `,
		),
	};
});
/** @line 2741 */
(container, targetRect, position2) => {
	const { clientWidth, clientHeight, scrollLeft, scrollTop, scrollWidth, scrollHeight } = container;
	const [marginX, marginY] = getScrollAxisValues(scrollSettings.margin);
	const [speedX, speedY] = getScrollAxisValues(scrollSettings.speed);
	let deltaX = 0;
	let deltaY = 0;
	if (scrollSettings.direction === "x" || scrollSettings.direction === "both") {
		if (position2.x < marginX && scrollLeft > 0) deltaX = -speedX;
		else if (
			position2.x + targetRect.width > clientWidth - marginX &&
			scrollLeft < scrollWidth - clientWidth
		)
			deltaX = speedX;
	}
	if (scrollSettings.direction === "y" || scrollSettings.direction === "both") {
		if (position2.y < marginY && scrollTop > 0) deltaY = -speedY;
		else if (
			position2.y + targetRect.height > clientHeight - marginY &&
			scrollTop < scrollHeight - clientHeight
		)
			deltaY = speedY;
	}
	if (deltaX || deltaY)
		container.scrollBy({
			left: deltaX,
			top: deltaY,
			behavior: "auto",
		});
};
/** @line 2741 */
(L, j, Z) => {
	let {
			clientWidth: ee,
			clientHeight: Y,
			scrollLeft: Q,
			scrollTop: Pe,
			scrollWidth: mr,
			scrollHeight: Ws,
		} = L,
		[ko, Mo] = k(V.margin),
		[Io, $o] = k(V.speed),
		vn = 0,
		mn = 0;
	((V.direction === "x" || V.direction === "both") &&
		(Z.x < ko && Q > 0 ? (vn = -Io) : Z.x + j.width > ee - ko && Q < mr - ee && (vn = Io)),
		(V.direction === "y" || V.direction === "both") &&
			(Z.y < Mo && Pe > 0 ? (mn = -$o) : Z.y + j.height > Y - Mo && Pe < Ws - Y && (mn = $o)),
		(vn || mn) && L.scrollBy({ left: vn, top: mn, behavior: "auto" }));
};
/** @line 2741 */
(e, t, n) => {
	let {
			clientWidth: l,
			clientHeight: r,
			scrollLeft: a,
			scrollTop: i,
			scrollWidth: u,
			scrollHeight: o,
		} = e,
		[s, c] = O(T.margin),
		[v, f] = O(T.speed),
		d = 0,
		p = 0;
	(("x" === T.direction || "both" === T.direction) &&
		(n.x < s && a > 0 ? (d = -v) : n.x + t.width > l - s && a < u - l && (d = v)),
		("y" === T.direction || "both" === T.direction) &&
			(n.y < c && i > 0 ? (p = -f) : n.y + t.height > r - c && i < o - r && (p = f)),
		(d || p) && e.scrollBy({ left: d, top: p, behavior: "auto" }));
};
/** @line 2762 */
() => {
	const container = toValue(containerElement);
	if (container && !autoScrollInterval)
		autoScrollInterval = setInterval(() => {
			const targetRect = toValue(target).getBoundingClientRect();
			const { x, y } = position.value;
			const relativePosition = {
				x: x - container.scrollLeft,
				y: y - container.scrollTop,
			};
			if (relativePosition.x >= 0 && relativePosition.y >= 0) {
				handleAutoScroll(container, targetRect, relativePosition);
				relativePosition.x += container.scrollLeft;
				relativePosition.y += container.scrollTop;
				position.value = relativePosition;
			}
		}, 1e3 / 60);
};
/** @line 2762 */
() => {
	let L = g(m);
	L &&
		!R &&
		(R = setInterval(() => {
			let j = g(e).getBoundingClientRect(),
				{ x: Z, y: ee } = w.value,
				Y = { x: Z - L.scrollLeft, y: ee - L.scrollTop };
			Y.x >= 0 &&
				Y.y >= 0 &&
				(T(L, j, Y), (Y.x += L.scrollLeft), (Y.y += L.scrollTop), (w.value = Y));
		}, 1e3 / 60));
};
/** @line 2764 */
() => {
	const targetRect = toValue(target).getBoundingClientRect();
	const { x, y } = position.value;
	const relativePosition = {
		x: x - container.scrollLeft,
		y: y - container.scrollTop,
	};
	if (relativePosition.x >= 0 && relativePosition.y >= 0) {
		handleAutoScroll(container, targetRect, relativePosition);
		relativePosition.x += container.scrollLeft;
		relativePosition.y += container.scrollTop;
		position.value = relativePosition;
	}
};
/** @line 2764 */
() => {
	let j = g(e).getBoundingClientRect(),
		{ x: Z, y: ee } = w.value,
		Y = { x: Z - L.scrollLeft, y: ee - L.scrollTop };
	Y.x >= 0 && Y.y >= 0 && (T(L, j, Y), (Y.x += L.scrollLeft), (Y.y += L.scrollTop), (w.value = Y));
};
/** @line 2785 */
(pointer, container, margin, targetRect) => {
	const [marginX, marginY] = typeof margin === "number" ? [margin, margin] : [margin.x, margin.y];
	const { clientWidth, clientHeight } = container;
	return (
		pointer.x < marginX ||
		pointer.x + targetRect.width > clientWidth - marginX ||
		pointer.y < marginY ||
		pointer.y + targetRect.height > clientHeight - marginY
	);
};
/** @line 2785 */
(L, j, Z, ee) => {
	let [Y, Q] = typeof Z == "number" ? [Z, Z] : [Z.x, Z.y],
		{ clientWidth: Pe, clientHeight: mr } = j;
	return L.x < Y || L.x + ee.width > Pe - Y || L.y < Q || L.y + ee.height > mr - Q;
};
/** @line 2785 */
(e, t, n, l) => {
	let [r, a] = "number" == typeof n ? [n, n] : [n.x, n.y],
		{ clientWidth: i, clientHeight: u } = t;
	return e.x < r || e.x + l.width > i - r || e.y < a || e.y + l.height > u - a;
};
/** @line 2790 */
() => {
	if (toValue(options.disabled) || !pressedDelta.value) return;
	const container = toValue(containerElement);
	if (!container) return;
	const targetRect = toValue(target).getBoundingClientRect();
	const { x, y } = position.value;
	const relativePosition = {
		x: x - container.scrollLeft,
		y: y - container.scrollTop,
	};
	if (isPointerNearEdge(relativePosition, container, scrollSettings.margin, targetRect))
		startAutoScroll();
	else stopAutoScroll();
};
/** @line 2790 */
() => {
	if (g(t.disabled) || !x.value) return;
	let L = g(m);
	if (!L) return;
	let j = g(e).getBoundingClientRect(),
		{ x: Z, y: ee } = w.value,
		Y = { x: Z - L.scrollLeft, y: ee - L.scrollTop };
	H(Y, L, V.margin, j) ? P() : F();
};
/** @line 2790 */
() => {
	if (e4(t.disabled) || !x.value) return;
	let n = e4(m);
	if (!n) return;
	let l = e4(e).getBoundingClientRect(),
		{ x: r, y: a } = S.value;
	if (
		((e, t, n, l) => {
			let [r, a] = "number" == typeof n ? [n, n] : [n.x, n.y],
				{ clientWidth: i, clientHeight: u } = t;
			return e.x < r || e.x + l.width > i - r || e.y < a || e.y + l.height > u - a;
		})({ x: r - n.scrollLeft, y: a - n.scrollTop }, n, T.margin, l)
	) {
		let t;
		(t = e4(m)) &&
			!P &&
			(P = setInterval(() => {
				let n = e4(e).getBoundingClientRect(),
					{ x: l, y: r } = S.value,
					a = { x: l - t.scrollLeft, y: r - t.scrollTop };
				a.x >= 0 &&
					a.y >= 0 &&
					(A(t, n, a), (a.x += t.scrollLeft), (a.y += t.scrollTop), (S.value = a));
			}, 1e3 / 60));
	} else D();
};
/** @line 2804 */
(e) => {
	var _container$getBoundin;
	if (!toValue(buttons).includes(e.button)) return;
	if (toValue(options.disabled) || !filterEvent(e)) return;
	if (toValue(exact) && e.target !== toValue(target)) return;
	const container = toValue(containerElement);
	const containerRect =
		container === null ||
		container === void 0 ||
		(_container$getBoundin = container.getBoundingClientRect) === null ||
		_container$getBoundin === void 0
			? void 0
			: _container$getBoundin.call(container);
	const targetRect = toValue(target).getBoundingClientRect();
	const pos = {
		x:
			e.clientX -
			(container
				? targetRect.left - containerRect.left + (autoScroll ? 0 : container.scrollLeft)
				: targetRect.left),
		y:
			e.clientY -
			(container
				? targetRect.top - containerRect.top + (autoScroll ? 0 : container.scrollTop)
				: targetRect.top),
	};
	if ((onStart === null || onStart === void 0 ? void 0 : onStart(pos, e)) === false) return;
	pressedDelta.value = pos;
	handleEvent(e);
};
/** @line 2804 */
(L) => {
	var j;
	if (!g(v).includes(L.button) || g(t.disabled) || !N(L) || (g(c) && L.target !== g(e))) return;
	let Z = g(m),
		ee = Z == null || (j = Z.getBoundingClientRect) === null || j === void 0 ? void 0 : j.call(Z),
		Y = g(e).getBoundingClientRect(),
		Q = {
			x: L.clientX - (Z ? Y.left - ee.left + (O ? 0 : Z.scrollLeft) : Y.left),
			y: L.clientY - (Z ? Y.top - ee.top + (O ? 0 : Z.scrollTop) : Y.top),
		};
	d?.(Q, L) !== !1 && ((x.value = Q), S(L));
};
/** @line 2804 */
(n) => {
	var l;
	if (!e4(y).includes(n.button) || e4(t.disabled) || !_(n) || (e4(s) && n.target !== e4(e))) return;
	let r = e4(m),
		a = null == r || null == (l = r.getBoundingClientRect) ? void 0 : l.call(r),
		i = e4(e).getBoundingClientRect(),
		u = {
			x: n.clientX - (r ? i.left - a.left + (b ? 0 : r.scrollLeft) : i.left),
			y: n.clientY - (r ? i.top - a.top + (b ? 0 : r.scrollTop) : i.top),
		};
	(null == f ? void 0 : f(u, n)) !== !1 && ((x.value = u), k(n));
};
/** @line 2820 */
(e) => {
	if (toValue(options.disabled) || !filterEvent(e)) return;
	if (!pressedDelta.value) return;
	const container = toValue(containerElement);
	if (container instanceof HTMLElement) clampContainerScroll(container);
	const targetRect = toValue(target).getBoundingClientRect();
	let { x, y } = position.value;
	if (axis === "x" || axis === "both") {
		x = e.clientX - pressedDelta.value.x;
		if (container) x = Math.min(Math.max(0, x), container.scrollWidth - targetRect.width);
	}
	if (axis === "y" || axis === "both") {
		y = e.clientY - pressedDelta.value.y;
		if (container) y = Math.min(Math.max(0, y), container.scrollHeight - targetRect.height);
	}
	if (toValue(autoScroll) && container) {
		if (autoScrollInterval === null)
			handleAutoScroll(container, targetRect, {
				x,
				y,
			});
		x += container.scrollLeft;
		y += container.scrollTop;
	}
	if (container && (restrictInView || autoScroll)) {
		if (axis !== "y") {
			const relativeX = x - container.scrollLeft;
			if (relativeX < 0) x = container.scrollLeft;
			else if (relativeX > container.clientWidth - targetRect.width)
				x = container.clientWidth - targetRect.width + container.scrollLeft;
		}
		if (axis !== "x") {
			const relativeY = y - container.scrollTop;
			if (relativeY < 0) y = container.scrollTop;
			else if (relativeY > container.clientHeight - targetRect.height)
				y = container.clientHeight - targetRect.height + container.scrollTop;
		}
	}
	position.value = {
		x,
		y,
	};
	onMove === null || onMove === void 0 || onMove(position.value, e);
	handleEvent(e);
};
/** @line 2820 */
(L) => {
	if (g(t.disabled) || !N(L) || !x.value) return;
	let j = g(m);
	j instanceof HTMLElement && Fu(j);
	let Z = g(e).getBoundingClientRect(),
		{ x: ee, y: Y } = w.value;
	if (
		((h === "x" || h === "both") &&
			((ee = L.clientX - x.value.x),
			j && (ee = Math.min(Math.max(0, ee), j.scrollWidth - Z.width))),
		(h === "y" || h === "both") &&
			((Y = L.clientY - x.value.y), j && (Y = Math.min(Math.max(0, Y), j.scrollHeight - Z.height))),
		g(O) && j && (R === null && T(j, Z, { x: ee, y: Y }), (ee += j.scrollLeft), (Y += j.scrollTop)),
		j && (_ || O))
	) {
		if (h !== "y") {
			let Q = ee - j.scrollLeft;
			Q < 0
				? (ee = j.scrollLeft)
				: Q > j.clientWidth - Z.width && (ee = j.clientWidth - Z.width + j.scrollLeft);
		}
		if (h !== "x") {
			let Q = Y - j.scrollTop;
			Q < 0
				? (Y = j.scrollTop)
				: Q > j.clientHeight - Z.height && (Y = j.clientHeight - Z.height + j.scrollTop);
		}
	}
	((w.value = { x: ee, y: Y }), u?.(w.value, L), S(L));
};
/** @line 2820 */
(n) => {
	if (e4(t.disabled) || !_(n) || !x.value) return;
	let l = e4(m);
	l instanceof HTMLElement &&
		(l.scrollLeft > l.scrollWidth - l.clientWidth &&
			(l.scrollLeft = Math.max(0, l.scrollWidth - l.clientWidth)),
		l.scrollTop > l.scrollHeight - l.clientHeight &&
			(l.scrollTop = Math.max(0, l.scrollHeight - l.clientHeight)));
	let r = e4(e).getBoundingClientRect(),
		{ x: a, y: i } = S.value;
	if (
		(("x" === p || "both" === p) &&
			((a = n.clientX - x.value.x), l && (a = Math.min(Math.max(0, a), l.scrollWidth - r.width))),
		("y" === p || "both" === p) &&
			((i = n.clientY - x.value.y), l && (i = Math.min(Math.max(0, i), l.scrollHeight - r.height))),
		e4(b) && l && (null === P && A(l, r, { x: a, y: i }), (a += l.scrollLeft), (i += l.scrollTop)),
		l && (w || b))
	) {
		if ("y" !== p) {
			let e = a - l.scrollLeft;
			e < 0
				? (a = l.scrollLeft)
				: e > l.clientWidth - r.width && (a = l.clientWidth - r.width + l.scrollLeft);
		}
		if ("x" !== p) {
			let e = i - l.scrollTop;
			e < 0
				? (i = l.scrollTop)
				: e > l.clientHeight - r.height && (i = l.clientHeight - r.height + l.scrollTop);
		}
	}
	((S.value = { x: a, y: i }), null == c || c(S.value, n), k(n));
};
/** @line 2862 */
(e) => {
	if (toValue(options.disabled) || !filterEvent(e)) return;
	if (!pressedDelta.value) return;
	pressedDelta.value = void 0;
	if (autoScroll) stopAutoScroll();
	onEnd === null || onEnd === void 0 || onEnd(position.value, e);
	handleEvent(e);
};
/** @line 2862 */
(L) => {
	g(t.disabled) || !N(L) || (x.value && ((x.value = void 0), O && F(), f?.(w.value, L), S(L)));
};
/** @line 2862 */
(e) => {
	e4(t.disabled) ||
		!_(e) ||
		(x.value && ((x.value = void 0), b && D(), null == v || v(S.value, e), k(e)));
};
/** @line 2871 */
() => {
	var _options$capture;
	return {
		capture:
			(_options$capture = options.capture) !== null && _options$capture !== void 0
				? _options$capture
				: true,
		passive: !toValue(preventDefault2),
	};
};
/** @line 2871 */
() => {
	var j;
	return { capture: (j = t.capture) !== null && j !== void 0 ? j : !0, passive: !g(l) };
};
/** @line 2894 */
(function useDropZone(target, options = {}) {
	const isOverDropZone = shallowRef(false);
	const files = shallowRef(null);
	let counter = 0;
	let isValid = true;
	if (isClient) {
		var _options$multiple, _options$preventDefau;
		const _options = typeof options === "function" ? { onDrop: options } : options;
		const multiple =
			(_options$multiple = _options.multiple) !== null && _options$multiple !== void 0
				? _options$multiple
				: true;
		const preventDefaultForUnhandled =
			(_options$preventDefau = _options.preventDefaultForUnhandled) !== null &&
			_options$preventDefau !== void 0
				? _options$preventDefau
				: false;
		const getFiles = (event) => {
			var _event$dataTransfer$f, _event$dataTransfer;
			const list = Array.from(
				(_event$dataTransfer$f =
					(_event$dataTransfer = event.dataTransfer) === null || _event$dataTransfer === void 0
						? void 0
						: _event$dataTransfer.files) !== null && _event$dataTransfer$f !== void 0
					? _event$dataTransfer$f
					: [],
			);
			return list.length === 0 ? null : multiple ? list : [list[0]];
		};
		const checkDataTypes = (types) => {
			const dataTypes = unref(_options.dataTypes);
			if (typeof dataTypes === "function") return dataTypes(types);
			if (!(dataTypes === null || dataTypes === void 0 ? void 0 : dataTypes.length)) return true;
			if (types.length === 0) return false;
			return types.every((type) => dataTypes.some((allowedType) => type.includes(allowedType)));
		};
		const checkValidity = (items) => {
			if (_options.checkValidity) return _options.checkValidity(items);
			const types = Array.from(items !== null && items !== void 0 ? items : []).map(
				(item) => item.type,
			);
			const dataTypesValid = checkDataTypes(types);
			const multipleFilesValid = multiple || items.length <= 1;
			return dataTypesValid && multipleFilesValid;
		};
		const isSafari = () =>
			/^(?:(?!chrome|android).)*safari/i.test(navigator.userAgent) && !("chrome" in window);
		const handleDragEvent = (event, eventType) => {
			var _event$dataTransfer2, _ref;
			const dataTransferItemList =
				(_event$dataTransfer2 = event.dataTransfer) === null || _event$dataTransfer2 === void 0
					? void 0
					: _event$dataTransfer2.items;
			isValid =
				(_ref = dataTransferItemList && checkValidity(dataTransferItemList)) !== null &&
				_ref !== void 0
					? _ref
					: false;
			if (preventDefaultForUnhandled) event.preventDefault();
			if (!isSafari() && !isValid) {
				if (event.dataTransfer) event.dataTransfer.dropEffect = "none";
				return;
			}
			event.preventDefault();
			if (event.dataTransfer) event.dataTransfer.dropEffect = "copy";
			const currentFiles = getFiles(event);
			switch (eventType) {
				case "enter":
					var _options$onEnter;
					counter += 1;
					isOverDropZone.value = true;
					(_options$onEnter = _options.onEnter) === null ||
						_options$onEnter === void 0 ||
						_options$onEnter.call(_options, null, event);
					break;
				case "over":
					var _options$onOver;
					(_options$onOver = _options.onOver) === null ||
						_options$onOver === void 0 ||
						_options$onOver.call(_options, null, event);
					break;
				case "leave":
					var _options$onLeave;
					counter -= 1;
					if (counter === 0) isOverDropZone.value = false;
					(_options$onLeave = _options.onLeave) === null ||
						_options$onLeave === void 0 ||
						_options$onLeave.call(_options, null, event);
					break;
				case "drop":
					counter = 0;
					isOverDropZone.value = false;
					if (isValid) {
						var _options$onDrop;
						files.value = currentFiles;
						(_options$onDrop = _options.onDrop) === null ||
							_options$onDrop === void 0 ||
							_options$onDrop.call(_options, currentFiles, event);
					}
			}
		};
		useEventListener(target, "dragenter", (event) => handleDragEvent(event, "enter"));
		useEventListener(target, "dragover", (event) => handleDragEvent(event, "over"));
		useEventListener(target, "dragleave", (event) => handleDragEvent(event, "leave"));
		useEventListener(target, "drop", (event) => handleDragEvent(event, "drop"));
	}
	return {
		files,
		isOverDropZone,
	};
});
/** @line 2894 */
(function Hu(e, t = {}) {
	let n = b(!1),
		r = b(null),
		o = 0,
		i = !0;
	if (se) {
		var s, l;
		let a = typeof t == "function" ? { onDrop: t } : t,
			c = (s = a.multiple) !== null && s !== void 0 ? s : !0,
			u = (l = a.preventDefaultForUnhandled) !== null && l !== void 0 ? l : !1,
			f = (m) => {
				var E, v;
				let _ = Array.from(
					(E = (v = m.dataTransfer) === null || v === void 0 ? void 0 : v.files) !== null &&
						E !== void 0
						? E
						: [],
				);
				return _.length === 0 ? null : c ? _ : [_[0]];
			},
			d = (m) => {
				let E = Ee(a.dataTypes);
				return typeof E == "function"
					? E(m)
					: E?.length
						? m.length === 0
							? !1
							: m.every((v) => E.some((_) => v.includes(_)))
						: !0;
			},
			p = (m) => {
				if (a.checkValidity) return a.checkValidity(m);
				let E = Array.from(m ?? []).map((O) => O.type),
					v = d(E),
					_ = c || m.length <= 1;
				return v && _;
			},
			h = () =>
				/^(?:(?!chrome|android).)*safari/i.test(navigator.userAgent) && !("chrome" in window),
			y = (m, E) => {
				var v, _;
				let O = (v = m.dataTransfer) === null || v === void 0 ? void 0 : v.items;
				if (
					((i = (_ = O && p(O)) !== null && _ !== void 0 ? _ : !1),
					u && m.preventDefault(),
					!h() && !i)
				) {
					m.dataTransfer && (m.dataTransfer.dropEffect = "none");
					return;
				}
				(m.preventDefault(), m.dataTransfer && (m.dataTransfer.dropEffect = "copy"));
				let w = f(m);
				switch (E) {
					case "enter":
						var x;
						((o += 1),
							(n.value = !0),
							(x = a.onEnter) === null || x === void 0 || x.call(a, null, m));
						break;
					case "over":
						var N;
						(N = a.onOver) === null || N === void 0 || N.call(a, null, m);
						break;
					case "leave":
						var S;
						((o -= 1),
							o === 0 && (n.value = !1),
							(S = a.onLeave) === null || S === void 0 || S.call(a, null, m));
						break;
					case "drop":
						if (((o = 0), (n.value = !1), i)) {
							var D;
							((r.value = w), (D = a.onDrop) === null || D === void 0 || D.call(a, w, m));
						}
				}
			};
		(A(e, "dragenter", (m) => y(m, "enter")),
			A(e, "dragover", (m) => y(m, "over")),
			A(e, "dragleave", (m) => y(m, "leave")),
			A(e, "drop", (m) => y(m, "drop")));
	}
	return { files: r, isOverDropZone: n };
});
/** @line 2894 */
(function a3(e, t = {}) {
	let n = e1(!1),
		l = e1(null),
		r = 0,
		a = !0;
	if (nN) {
		var i, u;
		let o = "function" == typeof t ? { onDrop: t } : t,
			s = null == (i = o.multiple) || i,
			c = null != (u = o.preventDefaultForUnhandled) && u,
			v = (e, t) => {
				var i, u, v, f, d, p, h, m;
				let g,
					y = null == (i = e.dataTransfer) ? void 0 : i.items;
				if (
					((a =
						null !=
							(u =
								y &&
								((e) => {
									var t;
									let n;
									if (o.checkValidity) return o.checkValidity(e);
									let l =
											((t = Array.from(null != e ? e : []).map((e) => e.type)),
											"function" == typeof (n = e3(o.dataTypes))
												? n(t)
												: null == n ||
													!n.length ||
													(0 !== t.length && t.every((e) => n.some((t) => e.includes(t))))),
										r = s || e.length <= 1;
									return l && r;
								})(y)) && u),
					c && e.preventDefault(),
					!(
						/^(?:(?!chrome|android).)*safari/i.test(navigator.userAgent) && !("chrome" in window)
					) && !a)
				) {
					e.dataTransfer && (e.dataTransfer.dropEffect = "none");
					return;
				}
				(e.preventDefault(), e.dataTransfer && (e.dataTransfer.dropEffect = "copy"));
				let w =
					0 ===
					(g = Array.from(null != (h = null == (m = e.dataTransfer) ? void 0 : m.files) ? h : []))
						.length
						? null
						: s
							? g
							: [g[0]];
				switch (t) {
					case "enter":
						((r += 1), (n.value = !0), null == (v = o.onEnter) || v.call(o, null, e));
						break;
					case "over":
						null == (f = o.onOver) || f.call(o, null, e);
						break;
					case "leave":
						(0 == (r -= 1) && (n.value = !1), null == (d = o.onLeave) || d.call(o, null, e));
						break;
					case "drop":
						((r = 0),
							(n.value = !1),
							a && ((l.value = w), null == (p = o.onDrop) || p.call(o, w, e)));
				}
			};
		(rN(e, "dragenter", (e) => v(e, "enter")),
			rN(e, "dragover", (e) => v(e, "over")),
			rN(e, "dragleave", (e) => v(e, "leave")),
			rN(e, "drop", (e) => v(e, "drop")));
	}
	return { files: l, isOverDropZone: n };
});
/** @line 2904 */
(event) => {
	var _event$dataTransfer$f, _event$dataTransfer;
	const list = Array.from(
		(_event$dataTransfer$f =
			(_event$dataTransfer = event.dataTransfer) === null || _event$dataTransfer === void 0
				? void 0
				: _event$dataTransfer.files) !== null && _event$dataTransfer$f !== void 0
			? _event$dataTransfer$f
			: [],
	);
	return list.length === 0 ? null : multiple ? list : [list[0]];
};
/** @line 2909 */
(types) => {
	const dataTypes = unref(_options.dataTypes);
	if (typeof dataTypes === "function") return dataTypes(types);
	if (!(dataTypes === null || dataTypes === void 0 ? void 0 : dataTypes.length)) return true;
	if (types.length === 0) return false;
	return types.every((type) => dataTypes.some((allowedType) => type.includes(allowedType)));
};
/** @line 2909 */
(m) => {
	let E = Ee(a.dataTypes);
	return typeof E == "function"
		? E(m)
		: E?.length
			? m.length === 0
				? !1
				: m.every((v) => E.some((_) => v.includes(_)))
			: !0;
};
/** @line 2916 */
(items) => {
	if (_options.checkValidity) return _options.checkValidity(items);
	const types = Array.from(items !== null && items !== void 0 ? items : []).map(
		(item) => item.type,
	);
	const dataTypesValid = checkDataTypes(types);
	const multipleFilesValid = multiple || items.length <= 1;
	return dataTypesValid && multipleFilesValid;
};
/** @line 2916 */
(m) => {
	if (a.checkValidity) return a.checkValidity(m);
	let E = Array.from(m ?? []).map((O) => O.type),
		v = d(E),
		_ = c || m.length <= 1;
	return v && _;
};
/** @line 2916 */
(e) => {
	var t;
	let n;
	if (o.checkValidity) return o.checkValidity(e);
	let l =
			((t = Array.from(null != e ? e : []).map((e) => e.type)),
			"function" == typeof (n = e3(o.dataTypes))
				? n(t)
				: null == n ||
					!n.length ||
					(0 !== t.length && t.every((e) => n.some((t) => e.includes(t))))),
		r = s || e.length <= 1;
	return l && r;
};
/** @line 2924 */
(event, eventType) => {
	var _event$dataTransfer2, _ref;
	const dataTransferItemList =
		(_event$dataTransfer2 = event.dataTransfer) === null || _event$dataTransfer2 === void 0
			? void 0
			: _event$dataTransfer2.items;
	isValid =
		(_ref = dataTransferItemList && checkValidity(dataTransferItemList)) !== null && _ref !== void 0
			? _ref
			: false;
	if (preventDefaultForUnhandled) event.preventDefault();
	if (!isSafari() && !isValid) {
		if (event.dataTransfer) event.dataTransfer.dropEffect = "none";
		return;
	}
	event.preventDefault();
	if (event.dataTransfer) event.dataTransfer.dropEffect = "copy";
	const currentFiles = getFiles(event);
	switch (eventType) {
		case "enter":
			var _options$onEnter;
			counter += 1;
			isOverDropZone.value = true;
			(_options$onEnter = _options.onEnter) === null ||
				_options$onEnter === void 0 ||
				_options$onEnter.call(_options, null, event);
			break;
		case "over":
			var _options$onOver;
			(_options$onOver = _options.onOver) === null ||
				_options$onOver === void 0 ||
				_options$onOver.call(_options, null, event);
			break;
		case "leave":
			var _options$onLeave;
			counter -= 1;
			if (counter === 0) isOverDropZone.value = false;
			(_options$onLeave = _options.onLeave) === null ||
				_options$onLeave === void 0 ||
				_options$onLeave.call(_options, null, event);
			break;
		case "drop":
			counter = 0;
			isOverDropZone.value = false;
			if (isValid) {
				var _options$onDrop;
				files.value = currentFiles;
				(_options$onDrop = _options.onDrop) === null ||
					_options$onDrop === void 0 ||
					_options$onDrop.call(_options, currentFiles, event);
			}
	}
};
/** @line 2924 */
(m, E) => {
	var v, _;
	let O = (v = m.dataTransfer) === null || v === void 0 ? void 0 : v.items;
	if (
		((i = (_ = O && p(O)) !== null && _ !== void 0 ? _ : !1), u && m.preventDefault(), !h() && !i)
	) {
		m.dataTransfer && (m.dataTransfer.dropEffect = "none");
		return;
	}
	(m.preventDefault(), m.dataTransfer && (m.dataTransfer.dropEffect = "copy"));
	let w = f(m);
	switch (E) {
		case "enter":
			var x;
			((o += 1), (n.value = !0), (x = a.onEnter) === null || x === void 0 || x.call(a, null, m));
			break;
		case "over":
			var N;
			(N = a.onOver) === null || N === void 0 || N.call(a, null, m);
			break;
		case "leave":
			var S;
			((o -= 1),
				o === 0 && (n.value = !1),
				(S = a.onLeave) === null || S === void 0 || S.call(a, null, m));
			break;
		case "drop":
			if (((o = 0), (n.value = !1), i)) {
				var D;
				((r.value = w), (D = a.onDrop) === null || D === void 0 || D.call(a, w, m));
			}
	}
};
/** @line 2924 */
(e, t) => {
	var i, u, v, f, d, p, h, m;
	let g,
		y = null == (i = e.dataTransfer) ? void 0 : i.items;
	if (
		((a =
			null !=
				(u =
					y &&
					((e) => {
						var t;
						let n;
						if (o.checkValidity) return o.checkValidity(e);
						let l =
								((t = Array.from(null != e ? e : []).map((e) => e.type)),
								"function" == typeof (n = e3(o.dataTypes))
									? n(t)
									: null == n ||
										!n.length ||
										(0 !== t.length && t.every((e) => n.some((t) => e.includes(t))))),
							r = s || e.length <= 1;
						return l && r;
					})(y)) && u),
		c && e.preventDefault(),
		!(/^(?:(?!chrome|android).)*safari/i.test(navigator.userAgent) && !("chrome" in window)) && !a)
	) {
		e.dataTransfer && (e.dataTransfer.dropEffect = "none");
		return;
	}
	(e.preventDefault(), e.dataTransfer && (e.dataTransfer.dropEffect = "copy"));
	let w =
		0 ===
		(g = Array.from(null != (h = null == (m = e.dataTransfer) ? void 0 : m.files) ? h : [])).length
			? null
			: s
				? g
				: [g[0]];
	switch (t) {
		case "enter":
			((r += 1), (n.value = !0), null == (v = o.onEnter) || v.call(o, null, e));
			break;
		case "over":
			null == (f = o.onOver) || f.call(o, null, e);
			break;
		case "leave":
			(0 == (r -= 1) && (n.value = !1), null == (d = o.onLeave) || d.call(o, null, e));
			break;
		case "drop":
			((r = 0), (n.value = !1), a && ((l.value = w), null == (p = o.onDrop) || p.call(o, w, e)));
	}
};
/** @line 2982 */
(function useResizeObserver(target, callback, options = {}) {
	const { window: window2 = defaultWindow, ...observerOptions } = options;
	let observer;
	const isSupported = /* @__PURE__ */ useSupported(() => window2 && "ResizeObserver" in window2);
	const cleanup2 = () => {
		if (observer) {
			observer.disconnect();
			observer = void 0;
		}
	};
	const targets = computed2(() => {
		const _targets = toValue(target);
		return Array.isArray(_targets)
			? _targets.map((el) => unrefElement(el))
			: [unrefElement(_targets)];
	});
	const stopWatch = watch2(
		targets,
		(els) => {
			cleanup2();
			if (isSupported.value && window2) {
				observer = new ResizeObserver(callback);
				for (const _el of els) if (_el instanceof Element) observer.observe(_el, observerOptions);
			}
		},
		{
			immediate: true,
			flush: "post",
		},
	);
	const stop2 = () => {
		cleanup2();
		stopWatch();
	};
	tryOnScopeDispose(stop2);
	return {
		isSupported,
		stop: stop2,
	};
});
/** @line 2982 */
(function Lt(e, t, n = {}) {
	let { window: r = $, ...o } = n,
		i,
		s = q(() => r && "ResizeObserver" in r),
		l = () => {
			i && (i.disconnect(), (i = void 0));
		},
		a = C(() => {
			let f = g(e);
			return Array.isArray(f) ? f.map((d) => B(d)) : [B(f)];
		}),
		c = M(
			a,
			(f) => {
				if ((l(), s.value && r)) {
					i = new ResizeObserver(t);
					for (let d of f) d instanceof Element && i.observe(d, o);
				}
			},
			{ immediate: !0, flush: "post" },
		),
		u = () => {
			(l(), c());
		};
	return (K(u), { isSupported: s, stop: u });
});
/** @line 2992 */
() => {
	const _targets = toValue(target);
	return Array.isArray(_targets)
		? _targets.map((el) => unrefElement(el))
		: [unrefElement(_targets)];
};
/** @line 2996 */
(els) => {
	cleanup2();
	if (isSupported.value && window2) {
		observer = new ResizeObserver(callback);
		for (const _el of els) if (_el instanceof Element) observer.observe(_el, observerOptions);
	}
};
/** @line 2996 */
(f) => {
	if ((l(), s.value && r)) {
		i = new ResizeObserver(t);
		for (let d of f) d instanceof Element && i.observe(d, o);
	}
};
/** @line 2996 */
(e) => {
	if ((o(), u.value && a))
		for (let n of ((r = new ResizeObserver(t)), e)) n instanceof Element && r.observe(n, i);
};
/** @line 3023 */
(function useElementBounding(target, options = {}) {
	const {
		reset = true,
		windowResize = true,
		windowScroll = true,
		immediate = true,
		updateTiming = "sync",
	} = options;
	const height = shallowRef(0);
	const bottom = shallowRef(0);
	const left = shallowRef(0);
	const right = shallowRef(0);
	const top = shallowRef(0);
	const width = shallowRef(0);
	const x = shallowRef(0);
	const y = shallowRef(0);
	function recalculate() {
		const el = unrefElement(target);
		if (!el) {
			if (reset) {
				height.value = 0;
				bottom.value = 0;
				left.value = 0;
				right.value = 0;
				top.value = 0;
				width.value = 0;
				x.value = 0;
				y.value = 0;
			}
			return;
		}
		const rect = el.getBoundingClientRect();
		height.value = rect.height;
		bottom.value = rect.bottom;
		left.value = rect.left;
		right.value = rect.right;
		top.value = rect.top;
		width.value = rect.width;
		x.value = rect.x;
		y.value = rect.y;
	}
	function update() {
		if (updateTiming === "sync") recalculate();
		else if (updateTiming === "next-frame") requestAnimationFrame(() => recalculate());
	}
	useResizeObserver(target, update);
	watch2(
		() => unrefElement(target),
		(ele) => !ele && update(),
	);
	useMutationObserver(target, update, { attributeFilter: ["style", "class"] });
	if (windowScroll)
		useEventListener("scroll", update, {
			capture: true,
			passive: true,
		});
	if (windowResize) useEventListener("resize", update, { passive: true });
	tryOnMounted(() => {
		if (immediate) update();
	});
	return {
		height,
		bottom,
		left,
		right,
		top,
		width,
		x,
		y,
		update,
	};
});
/** @line 3023 */
(function Uu(e, t = {}) {
	let {
			reset: n = !0,
			windowResize: r = !0,
			windowScroll: o = !0,
			immediate: i = !0,
			updateTiming: s = "sync",
		} = t,
		l = b(0),
		a = b(0),
		c = b(0),
		u = b(0),
		f = b(0),
		d = b(0),
		p = b(0),
		h = b(0);
	function y() {
		let E = B(e);
		if (!E) {
			n &&
				((l.value = 0),
				(a.value = 0),
				(c.value = 0),
				(u.value = 0),
				(f.value = 0),
				(d.value = 0),
				(p.value = 0),
				(h.value = 0));
			return;
		}
		let v = E.getBoundingClientRect();
		((l.value = v.height),
			(a.value = v.bottom),
			(c.value = v.left),
			(u.value = v.right),
			(f.value = v.top),
			(d.value = v.width),
			(p.value = v.x),
			(h.value = v.y));
	}
	function m() {
		s === "sync" ? y() : s === "next-frame" && requestAnimationFrame(() => y());
	}
	return (
		Lt(e, m),
		M(
			() => B(e),
			(E) => !E && m(),
		),
		Ke(e, m, { attributeFilter: ["style", "class"] }),
		o && A("scroll", m, { capture: !0, passive: !0 }),
		r && A("resize", m, { passive: !0 }),
		le(() => {
			i && m();
		}),
		{ height: l, bottom: a, left: c, right: u, top: f, width: d, x: p, y: h, update: m }
	);
});
/** @line 3033 */
(function recalculate() {
	const el = unrefElement(target);
	if (!el) {
		if (reset) {
			height.value = 0;
			bottom.value = 0;
			left.value = 0;
			right.value = 0;
			top.value = 0;
			width.value = 0;
			x.value = 0;
			y.value = 0;
		}
		return;
	}
	const rect = el.getBoundingClientRect();
	height.value = rect.height;
	bottom.value = rect.bottom;
	left.value = rect.left;
	right.value = rect.right;
	top.value = rect.top;
	width.value = rect.width;
	x.value = rect.x;
	y.value = rect.y;
});
/** @line 3033 */
(function y() {
	let E = B(e);
	if (!E) {
		n &&
			((l.value = 0),
			(a.value = 0),
			(c.value = 0),
			(u.value = 0),
			(f.value = 0),
			(d.value = 0),
			(p.value = 0),
			(h.value = 0));
		return;
	}
	let v = E.getBoundingClientRect();
	((l.value = v.height),
		(a.value = v.bottom),
		(c.value = v.left),
		(u.value = v.right),
		(f.value = v.top),
		(d.value = v.width),
		(p.value = v.x),
		(h.value = v.y));
});
/** @line 3092 */
(function useElementByPoint(options) {
	const { x, y, document: document2 = defaultDocument, multiple, scheduler = useRafFn } = options;
	const isSupported = /* @__PURE__ */ useSupported(() => {
		if (toValue(multiple)) return document2 && "elementsFromPoint" in document2;
		return document2 && "elementFromPoint" in document2;
	});
	const element = shallowRef(null);
	return {
		isSupported,
		element,
		...scheduler(() => {
			var _document$elementsFro, _document$elementFrom;
			element.value = toValue(multiple)
				? (_document$elementsFro =
						document2 === null || document2 === void 0
							? void 0
							: document2.elementsFromPoint(toValue(x), toValue(y))) !== null &&
					_document$elementsFro !== void 0
					? _document$elementsFro
					: []
				: (_document$elementFrom =
							document2 === null || document2 === void 0
								? void 0
								: document2.elementFromPoint(toValue(x), toValue(y))) !== null &&
					  _document$elementFrom !== void 0
					? _document$elementFrom
					: null;
		}),
	};
});
/** @line 3092 */
(function ju(e) {
	let { x: t, y: n, document: r = ge, multiple: o, scheduler: i = ot } = e,
		s = q(() => (g(o) ? r && "elementsFromPoint" in r : r && "elementFromPoint" in r)),
		l = b(null);
	return {
		isSupported: s,
		element: l,
		...i(() => {
			var a, c;
			l.value = g(o)
				? (a = r?.elementsFromPoint(g(t), g(n))) !== null && a !== void 0
					? a
					: []
				: (c = r?.elementFromPoint(g(t), g(n))) !== null && c !== void 0
					? c
					: null;
		}),
	};
});
/** @line 3092 */
(function a8(e) {
	let { x: t, y: n, document: l = rM, multiple: r, scheduler: a = rZ } = e,
		i = rB(() => (e4(r) ? l && "elementsFromPoint" in l : l && "elementFromPoint" in l)),
		u = e1(null);
	return {
		isSupported: i,
		element: u,
		...a(() => {
			var e, a;
			u.value = e4(r)
				? null != (e = null == l ? void 0 : l.elementsFromPoint(e4(t), e4(n)))
					? e
					: []
				: null != (a = null == l ? void 0 : l.elementFromPoint(e4(t), e4(n)))
					? a
					: null;
		}),
	};
});
/** @line 3102 */
() => {
	var _document$elementsFro, _document$elementFrom;
	element.value = toValue(multiple)
		? (_document$elementsFro =
				document2 === null || document2 === void 0
					? void 0
					: document2.elementsFromPoint(toValue(x), toValue(y))) !== null &&
			_document$elementsFro !== void 0
			? _document$elementsFro
			: []
		: (_document$elementFrom =
					document2 === null || document2 === void 0
						? void 0
						: document2.elementFromPoint(toValue(x), toValue(y))) !== null &&
			  _document$elementFrom !== void 0
			? _document$elementFrom
			: null;
};
/** @line 3102 */
() => {
	var a, c;
	l.value = g(o)
		? (a = r?.elementsFromPoint(g(t), g(n))) !== null && a !== void 0
			? a
			: []
		: (c = r?.elementFromPoint(g(t), g(n))) !== null && c !== void 0
			? c
			: null;
};
/** @line 3102 */
() => {
	var e, a;
	u.value = e4(r)
		? null != (e = null == l ? void 0 : l.elementsFromPoint(e4(t), e4(n)))
			? e
			: []
		: null != (a = null == l ? void 0 : l.elementFromPoint(e4(t), e4(n)))
			? a
			: null;
};
/** @line 3109 */
(function useElementHover(el, options = {}) {
	const {
		delayEnter = 0,
		delayLeave = 0,
		triggerOnRemoval = false,
		window: window2 = defaultWindow,
	} = options;
	const isHovered = shallowRef(false);
	let timer;
	const toggle = (entering) => {
		const delay = entering ? delayEnter : delayLeave;
		if (timer) {
			clearTimeout(timer);
			timer = void 0;
		}
		if (delay) timer = setTimeout(() => (isHovered.value = entering), delay);
		else isHovered.value = entering;
	};
	if (!window2) return isHovered;
	useEventListener(el, "mouseenter", () => toggle(true), { passive: true });
	useEventListener(el, "mouseleave", () => toggle(false), { passive: true });
	if (triggerOnRemoval)
		onElementRemoval(
			computed2(() => unrefElement(el)),
			() => toggle(false),
		);
	return isHovered;
});
/** @line 3109 */
(function Bu(e, t = {}) {
	let { delayEnter: n = 0, delayLeave: r = 0, triggerOnRemoval: o = !1, window: i = $ } = t,
		s = b(!1),
		l,
		a = (c) => {
			let u = c ? n : r;
			(l && (clearTimeout(l), (l = void 0)),
				u ? (l = setTimeout(() => (s.value = c), u)) : (s.value = c));
		};
	return (
		i &&
			(A(e, "mouseenter", () => a(!0), { passive: !0 }),
			A(e, "mouseleave", () => a(!1), { passive: !0 }),
			o &&
				So(
					C(() => B(e)),
					() => a(!1),
				)),
		s
	);
});
/** @line 3109 */
(function a9(e, t = {}) {
	let n,
		{ delayEnter: l = 0, delayLeave: r = 0, triggerOnRemoval: a = !1, window: i = rR } = t,
		u = e1(!1),
		o = (e) => {
			let t = e ? l : r;
			(n && (clearTimeout(n), (n = void 0)),
				t ? (n = setTimeout(() => (u.value = e), t)) : (u.value = e));
		};
	return (
		i &&
			(rN(e, "mouseenter", () => o(!0), { passive: !0 }),
			rN(e, "mouseleave", () => o(!1), { passive: !0 }),
			a &&
				rU(
					t3(() => rj(e)),
					() => o(!1),
				)),
		u
	);
});
/** @line 3113 */
(entering) => {
	const delay = entering ? delayEnter : delayLeave;
	if (timer) {
		clearTimeout(timer);
		timer = void 0;
	}
	if (delay) timer = setTimeout(() => (isHovered.value = entering), delay);
	else isHovered.value = entering;
};
/** @line 3113 */
(c) => {
	let u = c ? n : r;
	(l && (clearTimeout(l), (l = void 0)),
		u ? (l = setTimeout(() => (s.value = c), u)) : (s.value = c));
};
/** @line 3135 */
(function useElementOverflow(target, option = {}) {
	const {
		observeMutation = false,
		onUpdated: onUpdated2,
		window: window2 = defaultWindow,
	} = option;
	const isXOverflowed = shallowRef(false);
	const isYOverflowed = shallowRef(false);
	function update(htmlEl) {
		isXOverflowed.value = htmlEl.scrollWidth > htmlEl.offsetWidth;
		isYOverflowed.value = htmlEl.scrollHeight > htmlEl.offsetHeight;
	}
	const onResizeUpdated = onUpdated2;
	const targetEl = computed2(() => {
		const el = unrefElement(target);
		if (!el || el instanceof SVGElement) return void 0;
		return el;
	});
	const targets = () => {
		const el = targetEl.value;
		if (!el || el instanceof SVGElement) return [];
		return [el, ...Array.from(el.children).filter((i) => i instanceof HTMLElement)];
	};
	const { stop: stopResizeObserver } = useResizeObserver(
		targets,
		(entries, observer) => {
			const el = targetEl.value;
			if (el) update(el);
			onResizeUpdated === null || onResizeUpdated === void 0 || onResizeUpdated(entries, observer);
		},
		{ window: window2 },
	);
	let stopMutationObserver;
	if (observeMutation) {
		const onMutationUpdated = onUpdated2;
		stopMutationObserver = useMutationObserver(
			targets,
			(entries, observer) => {
				const el = targetEl.value;
				if (el) update(el);
				onMutationUpdated === null ||
					onMutationUpdated === void 0 ||
					onMutationUpdated(entries, observer);
			},
			{
				window: window2,
				...(typeof observeMutation === "object"
					? observeMutation
					: {
							childList: true,
							subtree: true,
							characterData: true,
						}),
			},
		).stop;
	}
	function stop2() {
		stopResizeObserver();
		stopMutationObserver === null || stopMutationObserver === void 0 || stopMutationObserver();
	}
	return {
		isXOverflowed: shallowReadonly(isXOverflowed),
		isYOverflowed: shallowReadonly(isYOverflowed),
		stop: stop2,
		update: () => {
			const el = targetEl.value;
			if (el && window2) update(el);
		},
	};
});
/** @line 3135 */
(function Wu(e, t = {}) {
	let { observeMutation: n = !1, onUpdated: r, window: o = $ } = t,
		i = b(!1),
		s = b(!1);
	function l(h) {
		((i.value = h.scrollWidth > h.offsetWidth), (s.value = h.scrollHeight > h.offsetHeight));
	}
	let a = r,
		c = C(() => {
			let h = B(e);
			if (!(!h || h instanceof SVGElement)) return h;
		}),
		u = () => {
			let h = c.value;
			return !h || h instanceof SVGElement
				? []
				: [h, ...Array.from(h.children).filter((y) => y instanceof HTMLElement)];
		},
		{ stop: f } = Lt(
			u,
			(h, y) => {
				let m = c.value;
				(m && l(m), a?.(h, y));
			},
			{ window: o },
		),
		d;
	if (n) {
		let h = r;
		d = Ke(
			u,
			(y, m) => {
				let E = c.value;
				(E && l(E), h?.(y, m));
			},
			{
				window: o,
				...(typeof n == "object" ? n : { childList: !0, subtree: !0, characterData: !0 }),
			},
		).stop;
	}
	function p() {
		(f(), d?.());
	}
	return {
		isXOverflowed: U(i),
		isYOverflowed: U(s),
		stop: p,
		update: () => {
			let h = c.value;
			h && o && l(h);
		},
	};
});
/** @line 3135 */
(function a7(e, t = {}) {
	let n,
		{ observeMutation: l = !1, onUpdated: r, window: a = rR } = t,
		i = e1(!1),
		u = e1(!1);
	function o(e) {
		((i.value = e.scrollWidth > e.offsetWidth), (u.value = e.scrollHeight > e.offsetHeight));
	}
	let s = t3(() => {
			let t = rj(e);
			if (!(!t || t instanceof SVGElement)) return t;
		}),
		c = () => {
			let e = s.value;
			return !e || e instanceof SVGElement
				? []
				: [e, ...Array.from(e.children).filter((e) => e instanceof HTMLElement)];
		},
		{ stop: v } = a4(
			c,
			(e, t) => {
				let n = s.value;
				(n && o(n), null == r || r(e, t));
			},
			{ window: a },
		);
	return (
		l &&
			(n = rz(
				c,
				(e, t) => {
					let n = s.value;
					(n && o(n), null == r || r(e, t));
				},
				{
					window: a,
					...("object" == typeof l ? l : { childList: !0, subtree: !0, characterData: !0 }),
				},
			).stop),
		{
			isXOverflowed: eH(i),
			isYOverflowed: eH(u),
			stop: function () {
				(v(), null == n || n());
			},
			update: () => {
				let e = s.value;
				e && a && o(e);
			},
		}
	);
});
/** @line 3149 */
() => {
	const el = targetEl.value;
	if (!el || el instanceof SVGElement) return [];
	return [el, ...Array.from(el.children).filter((i) => i instanceof HTMLElement)];
};
/** @line 3149 */
() => {
	let h = c.value;
	return !h || h instanceof SVGElement
		? []
		: [h, ...Array.from(h.children).filter((y) => y instanceof HTMLElement)];
};
/** @line 3154 */
(entries, observer) => {
	const el = targetEl.value;
	if (el) update(el);
	onResizeUpdated === null || onResizeUpdated === void 0 || onResizeUpdated(entries, observer);
};
/** @line 3195 */
(function useElementSize(
	target,
	initialSize = {
		width: 0,
		height: 0,
	},
	options = {},
) {
	const { window: window2 = defaultWindow, box = "content-box" } = options;
	const isSVG = computed2(() => {
		var _unrefElement;
		return (_unrefElement = unrefElement(target)) === null ||
			_unrefElement === void 0 ||
			(_unrefElement = _unrefElement.namespaceURI) === null ||
			_unrefElement === void 0
			? void 0
			: _unrefElement.includes("svg");
	});
	const width = shallowRef(initialSize.width);
	const height = shallowRef(initialSize.height);
	const { stop: stop1 } = useResizeObserver(
		target,
		([entry]) => {
			const boxSize =
				box === "border-box"
					? entry.borderBoxSize
					: box === "content-box"
						? entry.contentBoxSize
						: entry.devicePixelContentBoxSize;
			if (window2 && isSVG.value) {
				const $elem = unrefElement(target);
				if ($elem) {
					const rect = $elem.getBoundingClientRect();
					width.value = rect.width;
					height.value = rect.height;
				}
			} else if (boxSize) {
				const formatBoxSize = toArray(boxSize);
				width.value = formatBoxSize.reduce((acc, { inlineSize }) => acc + inlineSize, 0);
				height.value = formatBoxSize.reduce((acc, { blockSize }) => acc + blockSize, 0);
			} else {
				width.value = entry.contentRect.width;
				height.value = entry.contentRect.height;
			}
		},
		options,
	);
	function measure() {
		const ele = unrefElement(target);
		if (ele && "offsetWidth" in ele) {
			if (box === "content-box" && window2) {
				const cs = window2.getComputedStyle(ele);
				const padX = Number.parseFloat(cs.paddingLeft) + Number.parseFloat(cs.paddingRight);
				const padY = Number.parseFloat(cs.paddingTop) + Number.parseFloat(cs.paddingBottom);
				const bdX = Number.parseFloat(cs.borderLeftWidth) + Number.parseFloat(cs.borderRightWidth);
				const bdY = Number.parseFloat(cs.borderTopWidth) + Number.parseFloat(cs.borderBottomWidth);
				width.value = Math.max(0, ele.offsetWidth - padX - bdX);
				height.value = Math.max(0, ele.offsetHeight - padY - bdY);
			} else {
				width.value = ele.offsetWidth;
				height.value = ele.offsetHeight;
			}
		} else if (ele) {
			width.value = initialSize.width;
			height.value = initialSize.height;
		}
	}
	tryOnMounted(measure);
	const stop2 = watch2(
		() => unrefElement(target),
		(ele) => {
			if (ele) measure();
			else {
				width.value = 0;
				height.value = 0;
			}
		},
	);
	function stop3() {
		stop1();
		stop2();
	}
	return {
		width,
		height,
		stop: stop3,
	};
});
/** @line 3195 */
(function bs(e, t = { width: 0, height: 0 }, n = {}) {
	let { window: r = $, box: o = "content-box" } = n,
		i = C(() => {
			var d;
			return (d = B(e)) === null || d === void 0 || (d = d.namespaceURI) === null || d === void 0
				? void 0
				: d.includes("svg");
		}),
		s = b(t.width),
		l = b(t.height),
		{ stop: a } = Lt(
			e,
			([d]) => {
				let p =
					o === "border-box"
						? d.borderBoxSize
						: o === "content-box"
							? d.contentBoxSize
							: d.devicePixelContentBoxSize;
				if (r && i.value) {
					let h = B(e);
					if (h) {
						let y = h.getBoundingClientRect();
						((s.value = y.width), (l.value = y.height));
					}
				} else if (p) {
					let h = ze(p);
					((s.value = h.reduce((y, { inlineSize: m }) => y + m, 0)),
						(l.value = h.reduce((y, { blockSize: m }) => y + m, 0)));
				} else ((s.value = d.contentRect.width), (l.value = d.contentRect.height));
			},
			n,
		);
	function c() {
		let d = B(e);
		if (d && "offsetWidth" in d)
			if (o === "content-box" && r) {
				let p = r.getComputedStyle(d),
					h = Number.parseFloat(p.paddingLeft) + Number.parseFloat(p.paddingRight),
					y = Number.parseFloat(p.paddingTop) + Number.parseFloat(p.paddingBottom),
					m = Number.parseFloat(p.borderLeftWidth) + Number.parseFloat(p.borderRightWidth),
					E = Number.parseFloat(p.borderTopWidth) + Number.parseFloat(p.borderBottomWidth);
				((s.value = Math.max(0, d.offsetWidth - h - m)),
					(l.value = Math.max(0, d.offsetHeight - y - E)));
			} else ((s.value = d.offsetWidth), (l.value = d.offsetHeight));
		else d && ((s.value = t.width), (l.value = t.height));
	}
	le(c);
	let u = M(
		() => B(e),
		(d) => {
			d ? c() : ((s.value = 0), (l.value = 0));
		},
	);
	function f() {
		(a(), u());
	}
	return { width: s, height: l, stop: f };
});
/** @line 3200 */
() => {
	var _unrefElement;
	return (_unrefElement = unrefElement(target)) === null ||
		_unrefElement === void 0 ||
		(_unrefElement = _unrefElement.namespaceURI) === null ||
		_unrefElement === void 0
		? void 0
		: _unrefElement.includes("svg");
};
/** @line 3200 */
() => {
	var t;
	return null == (t = rj(e)) || null == (t = t.namespaceURI) ? void 0 : t.includes("svg");
};
/** @line 3206 */
([entry]) => {
	const boxSize =
		box === "border-box"
			? entry.borderBoxSize
			: box === "content-box"
				? entry.contentBoxSize
				: entry.devicePixelContentBoxSize;
	if (window2 && isSVG.value) {
		const $elem = unrefElement(target);
		if ($elem) {
			const rect = $elem.getBoundingClientRect();
			width.value = rect.width;
			height.value = rect.height;
		}
	} else if (boxSize) {
		const formatBoxSize = toArray(boxSize);
		width.value = formatBoxSize.reduce((acc, { inlineSize }) => acc + inlineSize, 0);
		height.value = formatBoxSize.reduce((acc, { blockSize }) => acc + blockSize, 0);
	} else {
		width.value = entry.contentRect.width;
		height.value = entry.contentRect.height;
	}
};
/** @line 3206 */
([d]) => {
	let p =
		o === "border-box"
			? d.borderBoxSize
			: o === "content-box"
				? d.contentBoxSize
				: d.devicePixelContentBoxSize;
	if (r && i.value) {
		let h = B(e);
		if (h) {
			let y = h.getBoundingClientRect();
			((s.value = y.width), (l.value = y.height));
		}
	} else if (p) {
		let h = ze(p);
		((s.value = h.reduce((y, { inlineSize: m }) => y + m, 0)),
			(l.value = h.reduce((y, { blockSize: m }) => y + m, 0)));
	} else ((s.value = d.contentRect.width), (l.value = d.contentRect.height));
};
/** @line 3206 */
([t]) => {
	let n =
		"border-box" === r
			? t.borderBoxSize
			: "content-box" === r
				? t.contentBoxSize
				: t.devicePixelContentBoxSize;
	if (l && a.value) {
		let t = rj(e);
		if (t) {
			let e = t.getBoundingClientRect();
			((i.value = e.width), (u.value = e.height));
		}
	} else if (n) {
		let e = ll(n);
		((i.value = e.reduce((e, { inlineSize: t }) => e + t, 0)),
			(u.value = e.reduce((e, { blockSize: t }) => e + t, 0)));
	} else ((i.value = t.contentRect.width), (u.value = t.contentRect.height));
};
/** @line 3224 */
(function measure() {
	const ele = unrefElement(target);
	if (ele && "offsetWidth" in ele) {
		if (box === "content-box" && window2) {
			const cs = window2.getComputedStyle(ele);
			const padX = Number.parseFloat(cs.paddingLeft) + Number.parseFloat(cs.paddingRight);
			const padY = Number.parseFloat(cs.paddingTop) + Number.parseFloat(cs.paddingBottom);
			const bdX = Number.parseFloat(cs.borderLeftWidth) + Number.parseFloat(cs.borderRightWidth);
			const bdY = Number.parseFloat(cs.borderTopWidth) + Number.parseFloat(cs.borderBottomWidth);
			width.value = Math.max(0, ele.offsetWidth - padX - bdX);
			height.value = Math.max(0, ele.offsetHeight - padY - bdY);
		} else {
			width.value = ele.offsetWidth;
			height.value = ele.offsetHeight;
		}
	} else if (ele) {
		width.value = initialSize.width;
		height.value = initialSize.height;
	}
});
/** @line 3224 */
(function c() {
	let d = B(e);
	if (d && "offsetWidth" in d)
		if (o === "content-box" && r) {
			let p = r.getComputedStyle(d),
				h = Number.parseFloat(p.paddingLeft) + Number.parseFloat(p.paddingRight),
				y = Number.parseFloat(p.paddingTop) + Number.parseFloat(p.paddingBottom),
				m = Number.parseFloat(p.borderLeftWidth) + Number.parseFloat(p.borderRightWidth),
				E = Number.parseFloat(p.borderTopWidth) + Number.parseFloat(p.borderBottomWidth);
			((s.value = Math.max(0, d.offsetWidth - h - m)),
				(l.value = Math.max(0, d.offsetHeight - y - E)));
		} else ((s.value = d.offsetWidth), (l.value = d.offsetHeight));
	else d && ((s.value = t.width), (l.value = t.height));
});
/** @line 3224 */
(function s() {
	let n = rj(e);
	if (n && "offsetWidth" in n)
		if ("content-box" === r && l) {
			let e = l.getComputedStyle(n),
				t = Number.parseFloat(e.paddingLeft) + Number.parseFloat(e.paddingRight),
				r = Number.parseFloat(e.paddingTop) + Number.parseFloat(e.paddingBottom),
				a = Number.parseFloat(e.borderLeftWidth) + Number.parseFloat(e.borderRightWidth),
				o = Number.parseFloat(e.borderTopWidth) + Number.parseFloat(e.borderBottomWidth);
			((i.value = Math.max(0, n.offsetWidth - t - a)),
				(u.value = Math.max(0, n.offsetHeight - r - o)));
		} else ((i.value = n.offsetWidth), (u.value = n.offsetHeight));
	else n && ((i.value = t.width), (u.value = t.height));
});
/** @line 3271 */
(function useIntersectionObserver(target, callback, options = {}) {
	const {
		root,
		rootMargin,
		threshold = 0,
		window: window2 = defaultWindow,
		immediate = true,
	} = options;
	const isSupported = /* @__PURE__ */ useSupported(
		() => window2 && "IntersectionObserver" in window2,
	);
	const targets = computed2(() => {
		const _target = toValue(target);
		return toArray(_target).map(unrefElement).filter(notNullish);
	});
	let cleanup2 = noop;
	const isActive = shallowRef(immediate);
	const stopWatch = isSupported.value
		? watch2(
				() => [targets.value, unrefElement(root), toValue(rootMargin), isActive.value],
				([targets2, root2, rootMargin2]) => {
					cleanup2();
					if (!isActive.value) return;
					if (!targets2.length) return;
					const observer = new IntersectionObserver(callback, {
						root: unrefElement(root2),
						rootMargin: rootMargin2,
						threshold,
					});
					targets2.forEach((el) => el && observer.observe(el));
					cleanup2 = () => {
						observer.disconnect();
						cleanup2 = noop;
					};
				},
				{
					immediate,
					flush: "post",
				},
			)
		: noop;
	const stop2 = () => {
		cleanup2();
		stopWatch();
		isActive.value = false;
	};
	tryOnScopeDispose(stop2);
	return {
		isSupported,
		isActive,
		pause() {
			cleanup2();
			isActive.value = false;
		},
		resume() {
			isActive.value = true;
		},
		stop: stop2,
	};
});
/** @line 3271 */
(function ws(e, t, n = {}) {
	let { root: r, rootMargin: o, threshold: i = 0, window: s = $, immediate: l = !0 } = n,
		a = q(() => s && "IntersectionObserver" in s),
		c = C(() => {
			let h = g(e);
			return ze(h).map(B).filter(Xn);
		}),
		u = X,
		f = b(l),
		d = a.value
			? M(
					() => [c.value, B(r), g(o), f.value],
					([h, y, m]) => {
						if ((u(), !f.value || !h.length)) return;
						let E = new IntersectionObserver(t, { root: B(y), rootMargin: m, threshold: i });
						(h.forEach((v) => v && E.observe(v)),
							(u = () => {
								(E.disconnect(), (u = X));
							}));
					},
					{ immediate: l, flush: "post" },
				)
			: X,
		p = () => {
			(u(), d(), (f.value = !1));
		};
	return (
		K(p),
		{
			isSupported: a,
			isActive: f,
			pause() {
				(u(), (f.value = !1));
			},
			resume() {
				f.value = !0;
			},
			stop: p,
		}
	);
});
/** @line 3285 */
([targets2, root2, rootMargin2]) => {
	cleanup2();
	if (!isActive.value) return;
	if (!targets2.length) return;
	const observer = new IntersectionObserver(callback, {
		root: unrefElement(root2),
		rootMargin: rootMargin2,
		threshold,
	});
	targets2.forEach((el) => el && observer.observe(el));
	cleanup2 = () => {
		observer.disconnect();
		cleanup2 = noop;
	};
};
/** @line 3285 */
([h, y, m]) => {
	if ((u(), !f.value || !h.length)) return;
	let E = new IntersectionObserver(t, { root: B(y), rootMargin: m, threshold: i });
	(h.forEach((v) => v && E.observe(v)),
		(u = () => {
			(E.disconnect(), (u = X));
		}));
};
/** @line 3323 */
(function useElementVisibility(element, options = {}) {
	const {
		window: window2 = defaultWindow,
		scrollTarget,
		threshold = 0,
		rootMargin,
		once = false,
		initialValue = false,
	} = options;
	const isVisible = shallowRef(initialValue);
	const observerController = useIntersectionObserver(
		element,
		(intersectionObserverEntries) => {
			let isIntersecting = isVisible.value;
			let latestTime = 0;
			for (const entry of intersectionObserverEntries)
				if (entry.time >= latestTime) {
					latestTime = entry.time;
					isIntersecting = entry.isIntersecting;
				}
			isVisible.value = isIntersecting;
			if (once)
				watchOnce(isVisible, () => {
					observerController.stop();
				});
		},
		{
			root: scrollTarget,
			window: window2,
			threshold,
			rootMargin,
		},
	);
	return options.controls
		? {
				...observerController,
				isVisible,
			}
		: isVisible;
});
/** @line 3323 */
(function Ns(e, t = {}) {
	let {
			window: n = $,
			scrollTarget: r,
			threshold: o = 0,
			rootMargin: i,
			once: s = !1,
			initialValue: l = !1,
		} = t,
		a = b(l),
		c = ws(
			e,
			(u) => {
				let f = a.value,
					d = 0;
				for (let p of u) p.time >= d && ((d = p.time), (f = p.isIntersecting));
				((a.value = f),
					s &&
						vo(a, () => {
							c.stop();
						}));
			},
			{ root: r, window: n, threshold: o, rootMargin: i },
		);
	return t.controls ? { ...c, isVisible: a } : a;
});
/** @line 3326 */
(intersectionObserverEntries) => {
	let isIntersecting = isVisible.value;
	let latestTime = 0;
	for (const entry of intersectionObserverEntries)
		if (entry.time >= latestTime) {
			latestTime = entry.time;
			isIntersecting = entry.isIntersecting;
		}
	isVisible.value = isIntersecting;
	if (once)
		watchOnce(isVisible, () => {
			observerController.stop();
		});
};
/** @line 3326 */
(u) => {
	let f = a.value,
		d = 0;
	for (let p of u) p.time >= d && ((d = p.time), (f = p.isIntersecting));
	((a.value = f),
		s &&
			vo(a, () => {
				c.stop();
			}));
};
/** @line 3352 */
(function useEventBus(key) {
	function on(listener) {
		const listeners = events.get(key) || /* @__PURE__ */ new Set();
		listeners.add(listener);
		events.set(key, listeners);
		const _off = () => off(listener);
		tryOnScopeDispose(_off);
		return _off;
	}
	function once(listener) {
		function _listener(...args) {
			off(_listener);
			listener(...args);
		}
		return on(_listener);
	}
	function off(listener) {
		const listeners = events.get(key);
		if (!listeners) return;
		listeners.delete(listener);
		if (!listeners.size) reset();
	}
	function reset() {
		events.delete(key);
	}
	function emit(event, payload) {
		var _events$get;
		(_events$get = events.get(key)) === null ||
			_events$get === void 0 ||
			_events$get.forEach((v) => v(event, payload));
	}
	return {
		on,
		once,
		off,
		emit,
		reset,
	};
});
/** @line 3352 */
(function zu(e) {
	function t(s) {
		let l = cn.get(e) || new Set();
		(l.add(s), cn.set(e, l));
		let a = () => r(s);
		return (K(a), a);
	}
	function n(s) {
		function l(...a) {
			(r(l), s(...a));
		}
		return t(l);
	}
	function r(s) {
		let l = cn.get(e);
		l && (l.delete(s), l.size || o());
	}
	function o() {
		cn.delete(e);
	}
	function i(s, l) {
		var a;
		(a = cn.get(e)) === null || a === void 0 || a.forEach((c) => c(s, l));
	}
	return { on: t, once: n, off: r, emit: i, reset: o };
});
/** @line 3352 */
(function ia(e) {
	function t(t) {
		let l = ir.get(e) || new Set();
		(l.add(t), ir.set(e, l));
		let r = () => n(t);
		return (nP(r), r);
	}
	function n(t) {
		let n = ir.get(e);
		n && (n.delete(t), n.size || l());
	}
	function l() {
		ir.delete(e);
	}
	return {
		on: t,
		once: function (e) {
			return t(function t(...l) {
				(n(t), e(...l));
			});
		},
		off: n,
		emit: function (t, n) {
			var l;
			null == (l = ir.get(e)) || l.forEach((e) => e(t, n));
		},
		reset: l,
	};
});
/** @line 3353 */
(function on(listener) {
	const listeners = events.get(key) || /* @__PURE__ */ new Set();
	listeners.add(listener);
	events.set(key, listeners);
	const _off = () => off(listener);
	tryOnScopeDispose(_off);
	return _off;
});
/** @line 3353 */
(function t(s) {
	let l = cn.get(e) || new Set();
	(l.add(s), cn.set(e, l));
	let a = () => r(s);
	return (K(a), a);
});
/** @line 3368 */
(function off(listener) {
	const listeners = events.get(key);
	if (!listeners) return;
	listeners.delete(listener);
	if (!listeners.size) reset();
});
/** @line 3377 */
(function emit(event, payload) {
	var _events$get;
	(_events$get = events.get(key)) === null ||
		_events$get === void 0 ||
		_events$get.forEach((v) => v(event, payload));
});
/** @line 3404 */
(function useEventSource(url, events2 = [], options = {}) {
	const event = shallowRef(null);
	const data = shallowRef(null);
	const status = shallowRef("CONNECTING");
	const eventSource = shallowRef(null);
	const error = shallowRef(null);
	const urlRef = toRef2(url);
	const lastEventId = shallowRef(null);
	let explicitlyClosed = false;
	let retried = 0;
	const {
		withCredentials = false,
		immediate = true,
		autoConnect = true,
		autoReconnect,
		serializer = { read: (v) => v },
	} = options;
	const close = () => {
		if (isClient && eventSource.value) {
			eventSource.value.close();
			eventSource.value = null;
			status.value = "CLOSED";
			explicitlyClosed = true;
		}
	};
	const _init = () => {
		if (explicitlyClosed || typeof urlRef.value === "undefined") return;
		const es = new EventSource(urlRef.value, { withCredentials });
		status.value = "CONNECTING";
		eventSource.value = es;
		es.onopen = () => {
			if (eventSource.value !== es) return;
			status.value = "OPEN";
			error.value = null;
		};
		es.onerror = (e) => {
			if (eventSource.value !== es) return;
			status.value = "CLOSED";
			error.value = e;
			if (es.readyState === 2 && !explicitlyClosed && autoReconnect) {
				es.close();
				const { retries = -1, delay = 1e3, onFailed } = resolveNestedOptions$1(autoReconnect);
				retried += 1;
				if (typeof retries === "number" && (retries < 0 || retried < retries))
					setTimeout(_init, delay);
				else if (typeof retries === "function" && retries()) setTimeout(_init, delay);
				else onFailed === null || onFailed === void 0 || onFailed();
			}
		};
		events2 = events2.length > 0 ? events2 : [DEFAULT_EVENT];
		for (const event_name of events2)
			useEventListener(
				es,
				event_name,
				(e) => {
					var _serializer$read, _e$lastEventId;
					if (eventSource.value !== es) return;
					event.value = event_name;
					data.value =
						(_serializer$read = serializer.read(e.data)) !== null && _serializer$read !== void 0
							? _serializer$read
							: null;
					lastEventId.value =
						(_e$lastEventId = e.lastEventId) !== null && _e$lastEventId !== void 0
							? _e$lastEventId
							: null;
				},
				{ passive: true },
			);
	};
	const open = () => {
		if (!isClient) return;
		close();
		explicitlyClosed = false;
		retried = 0;
		_init();
	};
	if (immediate) open();
	if (autoConnect) watch2(urlRef, open);
	tryOnScopeDispose(close);
	return {
		eventSource,
		event,
		data,
		status,
		error,
		open,
		close,
		lastEventId,
	};
});
/** @line 3404 */
(function qu(e, t = [], n = {}) {
	let r = b(null),
		o = b(null),
		i = b("CONNECTING"),
		s = b(null),
		l = b(null),
		a = oe(e),
		c = b(null),
		u = !1,
		f = 0,
		{
			withCredentials: d = !1,
			immediate: p = !0,
			autoConnect: h = !0,
			autoReconnect: y,
			serializer: m = { read: (O) => O },
		} = n,
		E = () => {
			se && s.value && (s.value.close(), (s.value = null), (i.value = "CLOSED"), (u = !0));
		},
		v = () => {
			if (u || typeof a.value > "u") return;
			let O = new EventSource(a.value, { withCredentials: d });
			((i.value = "CONNECTING"),
				(s.value = O),
				(O.onopen = () => {
					s.value === O && ((i.value = "OPEN"), (l.value = null));
				}),
				(O.onerror = (w) => {
					if (
						s.value === O &&
						((i.value = "CLOSED"), (l.value = w), O.readyState === 2 && !u && y)
					) {
						O.close();
						let { retries: x = -1, delay: N = 1e3, onFailed: S } = Ku(y);
						((f += 1),
							(typeof x == "number" && (x < 0 || f < x)) || (typeof x == "function" && x())
								? setTimeout(v, N)
								: S?.());
					}
				}),
				(t = t.length > 0 ? t : [Yu]));
			for (let w of t)
				A(
					O,
					w,
					(x) => {
						var N, S;
						s.value === O &&
							((r.value = w),
							(o.value = (N = m.read(x.data)) !== null && N !== void 0 ? N : null),
							(c.value = (S = x.lastEventId) !== null && S !== void 0 ? S : null));
					},
					{ passive: !0 },
				);
		},
		_ = () => {
			se && (E(), (u = !1), (f = 0), v());
		};
	return (
		p && _(),
		h && M(a, _),
		K(E),
		{ eventSource: s, event: r, data: o, status: i, error: l, open: _, close: E, lastEventId: c }
	);
});
/** @line 3415 */
() => {
	if (isClient && eventSource.value) {
		eventSource.value.close();
		eventSource.value = null;
		status.value = "CLOSED";
		explicitlyClosed = true;
	}
};
/** @line 3415 */
() => {
	se && s.value && (s.value.close(), (s.value = null), (i.value = "CLOSED"), (u = !0));
};
/** @line 3423 */
() => {
	if (explicitlyClosed || typeof urlRef.value === "undefined") return;
	const es = new EventSource(urlRef.value, { withCredentials });
	status.value = "CONNECTING";
	eventSource.value = es;
	es.onopen = () => {
		if (eventSource.value !== es) return;
		status.value = "OPEN";
		error.value = null;
	};
	es.onerror = (e) => {
		if (eventSource.value !== es) return;
		status.value = "CLOSED";
		error.value = e;
		if (es.readyState === 2 && !explicitlyClosed && autoReconnect) {
			es.close();
			const { retries = -1, delay = 1e3, onFailed } = resolveNestedOptions$1(autoReconnect);
			retried += 1;
			if (typeof retries === "number" && (retries < 0 || retried < retries))
				setTimeout(_init, delay);
			else if (typeof retries === "function" && retries()) setTimeout(_init, delay);
			else onFailed === null || onFailed === void 0 || onFailed();
		}
	};
	events2 = events2.length > 0 ? events2 : [DEFAULT_EVENT];
	for (const event_name of events2)
		useEventListener(
			es,
			event_name,
			(e) => {
				var _serializer$read, _e$lastEventId;
				if (eventSource.value !== es) return;
				event.value = event_name;
				data.value =
					(_serializer$read = serializer.read(e.data)) !== null && _serializer$read !== void 0
						? _serializer$read
						: null;
				lastEventId.value =
					(_e$lastEventId = e.lastEventId) !== null && _e$lastEventId !== void 0
						? _e$lastEventId
						: null;
			},
			{ passive: true },
		);
};
/** @line 3423 */
() => {
	if (u || typeof a.value > "u") return;
	let O = new EventSource(a.value, { withCredentials: d });
	((i.value = "CONNECTING"),
		(s.value = O),
		(O.onopen = () => {
			s.value === O && ((i.value = "OPEN"), (l.value = null));
		}),
		(O.onerror = (w) => {
			if (s.value === O && ((i.value = "CLOSED"), (l.value = w), O.readyState === 2 && !u && y)) {
				O.close();
				let { retries: x = -1, delay: N = 1e3, onFailed: S } = Ku(y);
				((f += 1),
					(typeof x == "number" && (x < 0 || f < x)) || (typeof x == "function" && x())
						? setTimeout(v, N)
						: S?.());
			}
		}),
		(t = t.length > 0 ? t : [Yu]));
	for (let w of t)
		A(
			O,
			w,
			(x) => {
				var N, S;
				s.value === O &&
					((r.value = w),
					(o.value = (N = m.read(x.data)) !== null && N !== void 0 ? N : null),
					(c.value = (S = x.lastEventId) !== null && S !== void 0 ? S : null));
			},
			{ passive: !0 },
		);
};
/** @line 3423 */
() => {
	if (c || void 0 === o.value) return;
	let e = new EventSource(o.value, { withCredentials: f });
	for (let n of ((a.value = "CONNECTING"),
	(i.value = e),
	(e.onopen = () => {
		i.value === e && ((a.value = "OPEN"), (u.value = null));
	}),
	(e.onerror = (t) => {
		if (i.value === e && ((a.value = "CLOSED"), (u.value = t), 2 === e.readyState && !c && h)) {
			e.close();
			let { retries: t = -1, delay: n = 1e3, onFailed: l } = !0 === h ? {} : h;
			((v += 1),
				("number" == typeof t && (t < 0 || v < t)) || ("function" == typeof t && t())
					? setTimeout(y, n)
					: null == l || l());
		}
	}),
	(t = t.length > 0 ? t : ["message"])))
		rN(
			e,
			n,
			(t) => {
				var a, u;
				i.value === e &&
					((l.value = n),
					(r.value = null != (a = m.read(t.data)) ? a : null),
					(s.value = null != (u = t.lastEventId) ? u : null));
			},
			{ passive: !0 },
		);
};
/** @line 3433 */
(e) => {
	if (eventSource.value !== es) return;
	status.value = "CLOSED";
	error.value = e;
	if (es.readyState === 2 && !explicitlyClosed && autoReconnect) {
		es.close();
		const { retries = -1, delay = 1e3, onFailed } = resolveNestedOptions$1(autoReconnect);
		retried += 1;
		if (typeof retries === "number" && (retries < 0 || retried < retries)) setTimeout(_init, delay);
		else if (typeof retries === "function" && retries()) setTimeout(_init, delay);
		else onFailed === null || onFailed === void 0 || onFailed();
	}
};
/** @line 3433 */
(w) => {
	if (s.value === O && ((i.value = "CLOSED"), (l.value = w), O.readyState === 2 && !u && y)) {
		O.close();
		let { retries: x = -1, delay: N = 1e3, onFailed: S } = Ku(y);
		((f += 1),
			(typeof x == "number" && (x < 0 || f < x)) || (typeof x == "function" && x())
				? setTimeout(v, N)
				: S?.());
	}
};
/** @line 3433 */
(t) => {
	if (i.value === e && ((a.value = "CLOSED"), (u.value = t), 2 === e.readyState && !c && h)) {
		e.close();
		let { retries: t = -1, delay: n = 1e3, onFailed: l } = !0 === h ? {} : h;
		((v += 1),
			("number" == typeof t && (t < 0 || v < t)) || ("function" == typeof t && t())
				? setTimeout(y, n)
				: null == l || l());
	}
};
/** @line 3447 */
(e) => {
	var _serializer$read, _e$lastEventId;
	if (eventSource.value !== es) return;
	event.value = event_name;
	data.value =
		(_serializer$read = serializer.read(e.data)) !== null && _serializer$read !== void 0
			? _serializer$read
			: null;
	lastEventId.value =
		(_e$lastEventId = e.lastEventId) !== null && _e$lastEventId !== void 0 ? _e$lastEventId : null;
};
/** @line 3447 */
(x) => {
	var N, S;
	s.value === O &&
		((r.value = w),
		(o.value = (N = m.read(x.data)) !== null && N !== void 0 ? N : null),
		(c.value = (S = x.lastEventId) !== null && S !== void 0 ? S : null));
};
/** @line 3447 */
(t) => {
	var a, u;
	i.value === e &&
		((l.value = n),
		(r.value = null != (a = m.read(t.data)) ? a : null),
		(s.value = null != (u = t.lastEventId) ? u : null));
};
/** @line 3484 */
(function useEyeDropper(options = {}) {
	const { initialValue = "" } = options;
	const isSupported = /* @__PURE__ */ useSupported(
		() => typeof window !== "undefined" && "EyeDropper" in window,
	);
	const sRGBHex = shallowRef(initialValue);
	async function open(openOptions) {
		if (!isSupported.value) return;
		const result = await new window.EyeDropper().open(openOptions);
		sRGBHex.value = result.sRGBHex;
		return result;
	}
	return {
		isSupported,
		sRGBHex,
		open,
	};
});
/** @line 3484 */
(function Gu(e = {}) {
	let { initialValue: t = "" } = e,
		n = q(() => typeof window < "u" && "EyeDropper" in window),
		r = b(t);
	async function o(i) {
		if (!n.value) return;
		let s = await new window.EyeDropper().open(i);
		return ((r.value = s.sRGBHex), s);
	}
	return { isSupported: n, sRGBHex: r, open: o };
});
/** @line 3484 */
(function iu(e = {}) {
	let { initialValue: t = "" } = e,
		n = rB(() => "u" > typeof window && "EyeDropper" in window),
		l = e1(t);
	return {
		isSupported: n,
		sRGBHex: l,
		open: async function (e) {
			if (!n.value) return;
			let t = await new window.EyeDropper().open(e);
			return ((l.value = t.sRGBHex), t);
		},
	};
});
/** @line 3488 */
(async function open(openOptions) {
	if (!isSupported.value) return;
	const result = await new window.EyeDropper().open(openOptions);
	sRGBHex.value = result.sRGBHex;
	return result;
});
/** @line 3488 */
(async function o(i) {
	if (!n.value) return;
	let s = await new window.EyeDropper().open(i);
	return ((r.value = s.sRGBHex), s);
});
/** @line 3501 */
(function useFavicon(newIcon = null, options = {}) {
	const { baseUrl = "", rel = "icon", document: document2 = defaultDocument } = options;
	const favicon = toRef2(newIcon);
	const applyIcon = (icon) => {
		const elements =
			document2 === null || document2 === void 0
				? void 0
				: document2.head.querySelectorAll(`link[rel*="${rel}"]`);
		if (!elements || elements.length === 0) {
			const link =
				document2 === null || document2 === void 0 ? void 0 : document2.createElement("link");
			if (link) {
				link.rel = rel;
				link.href = `${baseUrl}${icon}`;
				link.type = `image/${icon.split(".").pop()}`;
				document2 === null || document2 === void 0 || document2.head.append(link);
			}
			return;
		}
		elements === null ||
			elements === void 0 ||
			elements.forEach((el) => (el.href = `${baseUrl}${icon}`));
	};
	watch2(
		favicon,
		(i, o) => {
			if (typeof i === "string" && i !== o) applyIcon(i);
		},
		{ immediate: true },
	);
	return favicon;
});
/** @line 3501 */
(function Xu(e = null, t = {}) {
	let { baseUrl: n = "", rel: r = "icon", document: o = ge } = t,
		i = oe(e),
		s = (l) => {
			let a = o?.head.querySelectorAll(`link[rel*="${r}"]`);
			if (!a || a.length === 0) {
				let c = o?.createElement("link");
				c &&
					((c.rel = r),
					(c.href = `${n}${l}`),
					(c.type = `image/${l.split(".").pop()}`),
					o?.head.append(c));
				return;
			}
			a?.forEach((c) => (c.href = `${n}${l}`));
		};
	return (
		M(
			i,
			(l, a) => {
				typeof l == "string" && l !== a && s(l);
			},
			{ immediate: !0 },
		),
		i
	);
});
/** @line 3504 */
(icon) => {
	const elements =
		document2 === null || document2 === void 0
			? void 0
			: document2.head.querySelectorAll(`link[rel*="${rel}"]`);
	if (!elements || elements.length === 0) {
		const link =
			document2 === null || document2 === void 0 ? void 0 : document2.createElement("link");
		if (link) {
			link.rel = rel;
			link.href = `${baseUrl}${icon}`;
			link.type = `image/${icon.split(".").pop()}`;
			document2 === null || document2 === void 0 || document2.head.append(link);
		}
		return;
	}
	elements === null ||
		elements === void 0 ||
		elements.forEach((el) => (el.href = `${baseUrl}${icon}`));
};
/** @line 3504 */
(l) => {
	let a = o?.head.querySelectorAll(`link[rel*="${r}"]`);
	if (!a || a.length === 0) {
		let c = o?.createElement("link");
		c &&
			((c.rel = r),
			(c.href = `${n}${l}`),
			(c.type = `image/${l.split(".").pop()}`),
			o?.head.append(c));
		return;
	}
	a?.forEach((c) => (c.href = `${n}${l}`));
};
/** @line 3504 */
(e) => {
	let t = null == r ? void 0 : r.head.querySelectorAll(`link[rel*="${l}"]`);
	if (!t || 0 === t.length) {
		let t = null == r ? void 0 : r.createElement("link");
		t &&
			((t.rel = l),
			(t.href = `${n}${e}`),
			(t.type = `image/${e.split(".").pop()}`),
			null == r || r.head.append(t));
		return;
	}
	null == t || t.forEach((t) => (t.href = `${n}${e}`));
};
/** @line 3518 */
(e, t) => {
	"string" == typeof e &&
		e !== t &&
		((e) => {
			let t = null == r ? void 0 : r.head.querySelectorAll(`link[rel*="${l}"]`);
			if (!t || 0 === t.length) {
				let t = null == r ? void 0 : r.createElement("link");
				t &&
					((t.rel = l),
					(t.href = `${n}${e}`),
					(t.type = `image/${e.split(".").pop()}`),
					null == r || r.head.append(t));
				return;
			}
			null == t || t.forEach((t) => (t.href = `${n}${e}`));
		})(e);
};
/** @line 3545 */
(function combineCallbacks(combination, ...callbacks) {
	if (combination === "overwrite")
		return async (ctx) => {
			let callback;
			for (let i = callbacks.length - 1; i >= 0; i--)
				if (callbacks[i] != null) {
					callback = callbacks[i];
					break;
				}
			if (callback)
				return {
					...ctx,
					...(await callback(ctx)),
				};
			return ctx;
		};
	else
		return async (ctx) => {
			for (const callback of callbacks)
				if (callback)
					ctx = {
						...ctx,
						...(await callback(ctx)),
					};
			return ctx;
		};
});
/** @line 3545 */
(function Ft(e, ...t) {
	return e === "overwrite"
		? async (n) => {
				let r;
				for (let o = t.length - 1; o >= 0; o--)
					if (t[o] != null) {
						r = t[o];
						break;
					}
				return r ? { ...n, ...(await r(n)) } : n;
			}
		: async (n) => {
				for (let r of t) r && (n = { ...n, ...(await r(n)) });
				return n;
			};
});
/** @line 3545 */
(function ip(e, ...t) {
	return "overwrite" === e
		? async (e) => {
				let n;
				for (let e = t.length - 1; e >= 0; e--)
					if (null != t[e]) {
						n = t[e];
						break;
					}
				return n ? { ...e, ...(await n(e)) } : e;
			}
		: async (e) => {
				for (let n of t) n && (e = { ...e, ...(await n(e)) });
				return e;
			};
});
/** @line 3546 */
async (ctx) => {
	let callback;
	for (let i = callbacks.length - 1; i >= 0; i--)
		if (callbacks[i] != null) {
			callback = callbacks[i];
			break;
		}
	if (callback)
		return {
			...ctx,
			...(await callback(ctx)),
		};
	return ctx;
};
/** @line 3546 */
async (n) => {
	let r;
	for (let o = t.length - 1; o >= 0; o--)
		if (t[o] != null) {
			r = t[o];
			break;
		}
	return r ? { ...n, ...(await r(n)) } : n;
};
/** @line 3546 */
async (e) => {
	let n;
	for (let e = t.length - 1; e >= 0; e--)
		if (null != t[e]) {
			n = t[e];
			break;
		}
	return n ? { ...e, ...(await n(e)) } : e;
};
/** @line 3566 */
(function createFetch(config = {}) {
	const _combination = config.combination || "chain";
	const _options = config.options || {};
	const _fetchOptions = config.fetchOptions || {};
	function useFactoryFetch(url, ...args) {
		const computedUrl = computed2(() => {
			const baseUrl = toValue(config.baseUrl);
			const targetUrl = toValue(url);
			return baseUrl && !isAbsoluteURL(targetUrl) ? joinPaths(baseUrl, targetUrl) : targetUrl;
		});
		let options = _options;
		let fetchOptions = _fetchOptions;
		if (args.length > 0) {
			if (isFetchOptions(args[0]))
				options = {
					...options,
					...args[0],
					beforeFetch: combineCallbacks(_combination, _options.beforeFetch, args[0].beforeFetch),
					afterFetch: combineCallbacks(_combination, _options.afterFetch, args[0].afterFetch),
					onFetchError: combineCallbacks(_combination, _options.onFetchError, args[0].onFetchError),
				};
			else
				fetchOptions = {
					...fetchOptions,
					...args[0],
					headers: {
						...(headersToObject(fetchOptions.headers) || {}),
						...(headersToObject(args[0].headers) || {}),
					},
				};
		}
		if (args.length > 1 && isFetchOptions(args[1]))
			options = {
				...options,
				...args[1],
				beforeFetch: combineCallbacks(_combination, _options.beforeFetch, args[1].beforeFetch),
				afterFetch: combineCallbacks(_combination, _options.afterFetch, args[1].afterFetch),
				onFetchError: combineCallbacks(_combination, _options.onFetchError, args[1].onFetchError),
			};
		return useFetch(computedUrl, fetchOptions, options);
	}
	return useFactoryFetch;
});
/** @line 3566 */
(function ef(e = {}) {
	let t = e.combination || "chain",
		n = e.options || {},
		r = e.fetchOptions || {};
	function o(i, ...s) {
		let l = C(() => {
				let u = g(e.baseUrl),
					f = g(i);
				return u && !Qu(f) ? tf(u, f) : f;
			}),
			a = n,
			c = r;
		return (
			s.length > 0 &&
				(dr(s[0])
					? (a = {
							...a,
							...s[0],
							beforeFetch: Ft(t, n.beforeFetch, s[0].beforeFetch),
							afterFetch: Ft(t, n.afterFetch, s[0].afterFetch),
							onFetchError: Ft(t, n.onFetchError, s[0].onFetchError),
						})
					: (c = {
							...c,
							...s[0],
							headers: { ...(dn(c.headers) || {}), ...(dn(s[0].headers) || {}) },
						})),
			s.length > 1 &&
				dr(s[1]) &&
				(a = {
					...a,
					...s[1],
					beforeFetch: Ft(t, n.beforeFetch, s[1].beforeFetch),
					afterFetch: Ft(t, n.afterFetch, s[1].afterFetch),
					onFetchError: Ft(t, n.onFetchError, s[1].onFetchError),
				}),
			Os(l, c, a)
		);
	}
	return o;
});
/** @line 3566 */
(function ih(e = {}) {
	let t = e.combination || "chain",
		n = e.options || {},
		l = e.fetchOptions || {};
	return function (r, ...a) {
		let i = t3(() => {
				var t, n;
				let l = e4(e.baseUrl),
					a = e4(r);
				return l && !iv.test(a)
					? ((t = l),
						(n = a),
						t.endsWith("/") || n.startsWith("/")
							? t.endsWith("/") && n.startsWith("/")
								? `${t.slice(0, -1)}${n}`
								: `${t}${n}`
							: `${t}/${n}`)
					: a;
			}),
			u = n,
			o = l;
		return (
			a.length > 0 &&
				(ic(a[0])
					? (u = {
							...u,
							...a[0],
							beforeFetch: ip(t, n.beforeFetch, a[0].beforeFetch),
							afterFetch: ip(t, n.afterFetch, a[0].afterFetch),
							onFetchError: ip(t, n.onFetchError, a[0].onFetchError),
						})
					: (o = {
							...o,
							...a[0],
							headers: { ...(id(o.headers) || {}), ...(id(a[0].headers) || {}) },
						})),
			a.length > 1 &&
				ic(a[1]) &&
				(u = {
					...u,
					...a[1],
					beforeFetch: ip(t, n.beforeFetch, a[1].beforeFetch),
					afterFetch: ip(t, n.afterFetch, a[1].afterFetch),
					onFetchError: ip(t, n.onFetchError, a[1].onFetchError),
				}),
			im(i, o, u)
		);
	};
});
/** @line 3570 */
(function useFactoryFetch(url, ...args) {
	const computedUrl = computed2(() => {
		const baseUrl = toValue(config.baseUrl);
		const targetUrl = toValue(url);
		return baseUrl && !isAbsoluteURL(targetUrl) ? joinPaths(baseUrl, targetUrl) : targetUrl;
	});
	let options = _options;
	let fetchOptions = _fetchOptions;
	if (args.length > 0) {
		if (isFetchOptions(args[0]))
			options = {
				...options,
				...args[0],
				beforeFetch: combineCallbacks(_combination, _options.beforeFetch, args[0].beforeFetch),
				afterFetch: combineCallbacks(_combination, _options.afterFetch, args[0].afterFetch),
				onFetchError: combineCallbacks(_combination, _options.onFetchError, args[0].onFetchError),
			};
		else
			fetchOptions = {
				...fetchOptions,
				...args[0],
				headers: {
					...(headersToObject(fetchOptions.headers) || {}),
					...(headersToObject(args[0].headers) || {}),
				},
			};
	}
	if (args.length > 1 && isFetchOptions(args[1]))
		options = {
			...options,
			...args[1],
			beforeFetch: combineCallbacks(_combination, _options.beforeFetch, args[1].beforeFetch),
			afterFetch: combineCallbacks(_combination, _options.afterFetch, args[1].afterFetch),
			onFetchError: combineCallbacks(_combination, _options.onFetchError, args[1].onFetchError),
		};
	return useFetch(computedUrl, fetchOptions, options);
});
/** @line 3570 */
(function o(i, ...s) {
	let l = C(() => {
			let u = g(e.baseUrl),
				f = g(i);
			return u && !Qu(f) ? tf(u, f) : f;
		}),
		a = n,
		c = r;
	return (
		s.length > 0 &&
			(dr(s[0])
				? (a = {
						...a,
						...s[0],
						beforeFetch: Ft(t, n.beforeFetch, s[0].beforeFetch),
						afterFetch: Ft(t, n.afterFetch, s[0].afterFetch),
						onFetchError: Ft(t, n.onFetchError, s[0].onFetchError),
					})
				: (c = {
						...c,
						...s[0],
						headers: { ...(dn(c.headers) || {}), ...(dn(s[0].headers) || {}) },
					})),
		s.length > 1 &&
			dr(s[1]) &&
			(a = {
				...a,
				...s[1],
				beforeFetch: Ft(t, n.beforeFetch, s[1].beforeFetch),
				afterFetch: Ft(t, n.afterFetch, s[1].afterFetch),
				onFetchError: Ft(t, n.onFetchError, s[1].onFetchError),
			}),
		Os(l, c, a)
	);
});
/** @line 3570 */
(function (r, ...a) {
	let i = t3(() => {
			var t, n;
			let l = e4(e.baseUrl),
				a = e4(r);
			return l && !iv.test(a)
				? ((t = l),
					(n = a),
					t.endsWith("/") || n.startsWith("/")
						? t.endsWith("/") && n.startsWith("/")
							? `${t.slice(0, -1)}${n}`
							: `${t}${n}`
						: `${t}/${n}`)
				: a;
		}),
		u = n,
		o = l;
	return (
		a.length > 0 &&
			(ic(a[0])
				? (u = {
						...u,
						...a[0],
						beforeFetch: ip(t, n.beforeFetch, a[0].beforeFetch),
						afterFetch: ip(t, n.afterFetch, a[0].afterFetch),
						onFetchError: ip(t, n.onFetchError, a[0].onFetchError),
					})
				: (o = {
						...o,
						...a[0],
						headers: { ...(id(o.headers) || {}), ...(id(a[0].headers) || {}) },
					})),
		a.length > 1 &&
			ic(a[1]) &&
			(u = {
				...u,
				...a[1],
				beforeFetch: ip(t, n.beforeFetch, a[1].beforeFetch),
				afterFetch: ip(t, n.afterFetch, a[1].afterFetch),
				onFetchError: ip(t, n.onFetchError, a[1].onFetchError),
			}),
		im(i, o, u)
	);
});
/** @line 3571 */
() => {
	const baseUrl = toValue(config.baseUrl);
	const targetUrl = toValue(url);
	return baseUrl && !isAbsoluteURL(targetUrl) ? joinPaths(baseUrl, targetUrl) : targetUrl;
};
/** @line 3571 */
() => {
	let u = g(e.baseUrl),
		f = g(i);
	return u && !Qu(f) ? tf(u, f) : f;
};
/** @line 3571 */
() => {
	var t, n;
	let l = e4(e.baseUrl),
		a = e4(r);
	return l && !iv.test(a)
		? ((t = l),
			(n = a),
			t.endsWith("/") || n.startsWith("/")
				? t.endsWith("/") && n.startsWith("/")
					? `${t.slice(0, -1)}${n}`
					: `${t}${n}`
				: `${t}/${n}`)
		: a;
};
/** @line 3606 */
(function useFetch(url, ...args) {
	var _defaultWindow$fetch, _globalThis2;
	const supportsAbort = typeof AbortController === "function";
	let fetchOptions = {};
	let options = {
		immediate: true,
		refetch: false,
		timeout: 0,
		updateDataOnError: false,
	};
	const config = {
		method: "GET",
		type: "text",
		payload: void 0,
	};
	if (args.length > 0) {
		if (isFetchOptions(args[0]))
			options = {
				...options,
				...args[0],
			};
		else fetchOptions = args[0];
	}
	if (args.length > 1) {
		if (isFetchOptions(args[1]))
			options = {
				...options,
				...args[1],
			};
	}
	const {
		fetch = (_defaultWindow$fetch =
			defaultWindow === null || defaultWindow === void 0 ? void 0 : defaultWindow.fetch) !== null &&
		_defaultWindow$fetch !== void 0
			? _defaultWindow$fetch
			: (_globalThis2 = globalThis) === null || _globalThis2 === void 0
				? void 0
				: _globalThis2.fetch,
		initialData,
		timeout,
	} = options;
	const responseEvent = createEventHook();
	const errorEvent = createEventHook();
	const finallyEvent = createEventHook();
	const isFinished = shallowRef(false);
	const isFetching = shallowRef(false);
	const aborted = shallowRef(false);
	const statusCode = shallowRef(null);
	const response = shallowRef(null);
	const error = shallowRef(null);
	const data = shallowRef(initialData || null);
	const canAbort = computed2(() => supportsAbort && isFetching.value);
	let controller;
	let timer;
	const abort = (reason) => {
		if (supportsAbort) {
			controller === null || controller === void 0 || controller.abort(reason);
			controller = new AbortController();
			controller.signal.onabort = () => (aborted.value = true);
			fetchOptions = {
				...fetchOptions,
				signal: controller.signal,
			};
		}
	};
	const loading = (isLoading) => {
		isFetching.value = isLoading;
		isFinished.value = !isLoading;
	};
	if (timeout) timer = useTimeoutFn(abort, timeout, { immediate: false });
	let executeCounter = 0;
	const execute = async (throwOnFailed = false) => {
		var _context$options;
		abort();
		loading(true);
		error.value = null;
		statusCode.value = null;
		aborted.value = false;
		executeCounter += 1;
		const currentExecuteCounter = executeCounter;
		const defaultFetchOptions = {
			method: config.method,
			headers: {},
		};
		const payload = toValue(config.payload);
		if (payload) {
			var _payloadMapping$confi;
			const headers = headersToObject(defaultFetchOptions.headers);
			const proto = Object.getPrototypeOf(payload);
			if (
				!config.payloadType &&
				payload &&
				(proto === Object.prototype || Array.isArray(proto)) &&
				!(payload instanceof FormData)
			)
				config.payloadType = "json";
			if (config.payloadType)
				headers["Content-Type"] =
					(_payloadMapping$confi = payloadMapping[config.payloadType]) !== null &&
					_payloadMapping$confi !== void 0
						? _payloadMapping$confi
						: config.payloadType;
			defaultFetchOptions.body = config.payloadType === "json" ? JSON.stringify(payload) : payload;
		}
		let isCanceled = false;
		const context = {
			url: toValue(url),
			options: {
				...defaultFetchOptions,
				...fetchOptions,
			},
			cancel: () => {
				isCanceled = true;
			},
		};
		if (options.beforeFetch) Object.assign(context, await options.beforeFetch(context));
		if (isCanceled || !fetch) {
			loading(false);
			return Promise.resolve(null);
		}
		let responseData = null;
		if (timer) timer.start();
		return fetch(context.url, {
			...defaultFetchOptions,
			...context.options,
			headers: {
				...headersToObject(defaultFetchOptions.headers),
				...headersToObject(
					(_context$options = context.options) === null || _context$options === void 0
						? void 0
						: _context$options.headers,
				),
			},
		})
			.then(async (fetchResponse) => {
				if (currentExecuteCounter === executeCounter) {
					response.value = fetchResponse;
					statusCode.value = fetchResponse.status;
				}
				responseData = await fetchResponse.clone()[config.type]();
				if (!fetchResponse.ok) {
					if (currentExecuteCounter === executeCounter) data.value = initialData || null;
					throw new Error(fetchResponse.statusText);
				}
				if (options.afterFetch)
					({ data: responseData } = await options.afterFetch({
						data: responseData,
						response: fetchResponse,
						context,
						execute,
					}));
				if (currentExecuteCounter === executeCounter) data.value = responseData;
				responseEvent.trigger(fetchResponse);
				return fetchResponse;
			})
			.catch(async (fetchError) => {
				let errorData = fetchError.message || fetchError.name;
				if (options.onFetchError)
					({ error: errorData, data: responseData } = await options.onFetchError({
						data: responseData,
						error: fetchError,
						response: response.value,
						context,
						execute,
					}));
				if (currentExecuteCounter === executeCounter) {
					error.value = errorData;
					if (options.updateDataOnError) data.value = responseData;
				}
				errorEvent.trigger(fetchError);
				if (throwOnFailed) throw fetchError;
				return null;
			})
			.finally(() => {
				if (currentExecuteCounter === executeCounter) loading(false);
				if (timer) timer.stop();
				finallyEvent.trigger(null);
			});
	};
	const refetch = toRef2(options.refetch);
	watch2([refetch, toRef2(url)], ([refetch2]) => refetch2 && execute(), { deep: true });
	const shell = {
		isFinished: shallowReadonly(isFinished),
		isFetching: shallowReadonly(isFetching),
		statusCode,
		response,
		error,
		data,
		canAbort,
		aborted,
		abort,
		execute,
		onFetchResponse: responseEvent.on,
		onFetchError: errorEvent.on,
		onFetchFinally: finallyEvent.on,
		get: setMethod("GET"),
		put: setMethod("PUT"),
		post: setMethod("POST"),
		delete: setMethod("DELETE"),
		patch: setMethod("PATCH"),
		head: setMethod("HEAD"),
		options: setMethod("OPTIONS"),
		query: setMethod("QUERY"),
		json: setType("json"),
		text: setType("text"),
		blob: setType("blob"),
		arrayBuffer: setType("arrayBuffer"),
		formData: setType("formData"),
	};
	function setMethod(method) {
		return (payload, payloadType) => {
			if (!isFetching.value) {
				config.method = method;
				config.payload = payload;
				config.payloadType = payloadType;
				if (isRef(config.payload))
					watch2([refetch, toRef2(config.payload)], ([refetch2]) => refetch2 && execute(), {
						deep: true,
					});
				return {
					...shell,
					then(onFulfilled, onRejected) {
						return waitUntilFinished().then(onFulfilled, onRejected);
					},
				};
			}
		};
	}
	function waitUntilFinished() {
		return new Promise((resolve, reject) => {
			until(isFinished)
				.toBe(true)
				.then(() => resolve(shell))
				.catch(reject);
		});
	}
	function setType(type) {
		return () => {
			if (!isFetching.value) {
				config.type = type;
				return {
					...shell,
					then(onFulfilled, onRejected) {
						return waitUntilFinished().then(onFulfilled, onRejected);
					},
				};
			}
		};
	}
	if (options.immediate) Promise.resolve().then(() => execute());
	return {
		...shell,
		then(onFulfilled, onRejected) {
			return waitUntilFinished().then(onFulfilled, onRejected);
		},
	};
});
/** @line 3606 */
(function Os(e, ...t) {
	var n, r;
	let o = typeof AbortController == "function",
		i = {},
		s = { immediate: !0, refetch: !1, timeout: 0, updateDataOnError: !1 },
		l = { method: "GET", type: "text", payload: void 0 };
	(t.length > 0 && (dr(t[0]) ? (s = { ...s, ...t[0] }) : (i = t[0])),
		t.length > 1 && dr(t[1]) && (s = { ...s, ...t[1] }));
	let {
			fetch: a = (n = $?.fetch) !== null && n !== void 0
				? n
				: (r = globalThis) === null || r === void 0
					? void 0
					: r.fetch,
			initialData: c,
			timeout: u,
		} = s,
		f = de(),
		d = de(),
		p = de(),
		h = b(!1),
		y = b(!1),
		m = b(!1),
		E = b(null),
		v = b(null),
		_ = b(null),
		O = b(c || null),
		w = C(() => o && y.value),
		x,
		N,
		S = (I) => {
			o &&
				(x?.abort(I),
				(x = new AbortController()),
				(x.signal.onabort = () => (m.value = !0)),
				(i = { ...i, signal: x.signal }));
		},
		D = (I) => {
			((y.value = I), (h.value = !I));
		};
	u && (N = _t(S, u, { immediate: !1 }));
	let V = 0,
		k = async (I = !1) => {
			var W;
			(S(), D(!0), (_.value = null), (E.value = null), (m.value = !1), (V += 1));
			let ae = V,
				ie = { method: l.method, headers: {} },
				L = g(l.payload);
			if (L) {
				var j;
				let Q = dn(ie.headers),
					Pe = Object.getPrototypeOf(L);
				(!l.payloadType &&
					L &&
					(Pe === Object.prototype || Array.isArray(Pe)) &&
					!(L instanceof FormData) &&
					(l.payloadType = "json"),
					l.payloadType &&
						(Q["Content-Type"] =
							(j = Ju[l.payloadType]) !== null && j !== void 0 ? j : l.payloadType),
					(ie.body = l.payloadType === "json" ? JSON.stringify(L) : L));
			}
			let Z = !1,
				ee = {
					url: g(e),
					options: { ...ie, ...i },
					cancel: () => {
						Z = !0;
					},
				};
			if ((s.beforeFetch && Object.assign(ee, await s.beforeFetch(ee)), Z || !a))
				return (D(!1), Promise.resolve(null));
			let Y = null;
			return (
				N && N.start(),
				a(ee.url, {
					...ie,
					...ee.options,
					headers: {
						...dn(ie.headers),
						...dn((W = ee.options) === null || W === void 0 ? void 0 : W.headers),
					},
				})
					.then(async (Q) => {
						if (
							(ae === V && ((v.value = Q), (E.value = Q.status)),
							(Y = await Q.clone()[l.type]()),
							!Q.ok)
						)
							throw (ae === V && (O.value = c || null), new Error(Q.statusText));
						return (
							s.afterFetch &&
								({ data: Y } = await s.afterFetch({
									data: Y,
									response: Q,
									context: ee,
									execute: k,
								})),
							ae === V && (O.value = Y),
							f.trigger(Q),
							Q
						);
					})
					.catch(async (Q) => {
						let Pe = Q.message || Q.name;
						if (
							(s.onFetchError &&
								({ error: Pe, data: Y } = await s.onFetchError({
									data: Y,
									error: Q,
									response: v.value,
									context: ee,
									execute: k,
								})),
							ae === V && ((_.value = Pe), s.updateDataOnError && (O.value = Y)),
							d.trigger(Q),
							I)
						)
							throw Q;
						return null;
					})
					.finally(() => {
						(ae === V && D(!1), N && N.stop(), p.trigger(null));
					})
			);
		},
		T = oe(s.refetch);
	M([T, oe(e)], ([I]) => I && k(), { deep: !0 });
	let R = {
		isFinished: U(h),
		isFetching: U(y),
		statusCode: E,
		response: v,
		error: _,
		data: O,
		canAbort: w,
		aborted: m,
		abort: S,
		execute: k,
		onFetchResponse: f.on,
		onFetchError: d.on,
		onFetchFinally: p.on,
		get: P("GET"),
		put: P("PUT"),
		post: P("POST"),
		delete: P("DELETE"),
		patch: P("PATCH"),
		head: P("HEAD"),
		options: P("OPTIONS"),
		query: P("QUERY"),
		json: H("json"),
		text: H("text"),
		blob: H("blob"),
		arrayBuffer: H("arrayBuffer"),
		formData: H("formData"),
	};
	function P(I) {
		return (W, ae) => {
			if (!y.value)
				return (
					(l.method = I),
					(l.payload = W),
					(l.payloadType = ae),
					z(l.payload) && M([T, oe(l.payload)], ([ie]) => ie && k(), { deep: !0 }),
					{
						...R,
						then(ie, L) {
							return F().then(ie, L);
						},
					}
				);
		};
	}
	function F() {
		return new Promise((I, W) => {
			$t(h)
				.toBe(!0)
				.then(() => I(R))
				.catch(W);
		});
	}
	function H(I) {
		return () => {
			if (!y.value)
				return (
					(l.type = I),
					{
						...R,
						then(W, ae) {
							return F().then(W, ae);
						},
					}
				);
		};
	}
	return (
		s.immediate && Promise.resolve().then(() => k()),
		{
			...R,
			then(I, W) {
				return F().then(I, W);
			},
		}
	);
});
/** @line 3648 */
(reason) => {
	if (supportsAbort) {
		controller === null || controller === void 0 || controller.abort(reason);
		controller = new AbortController();
		controller.signal.onabort = () => (aborted.value = true);
		fetchOptions = {
			...fetchOptions,
			signal: controller.signal,
		};
	}
};
/** @line 3648 */
(I) => {
	o &&
		(x?.abort(I),
		(x = new AbortController()),
		(x.signal.onabort = () => (m.value = !0)),
		(i = { ...i, signal: x.signal }));
};
/** @line 3648 */
(e) => {
	u &&
		(null == a || a.abort(e),
		((a = new AbortController()).signal.onabort = () => (w.value = !0)),
		(o = { ...o, signal: a.signal }));
};
/** @line 3665 */
async (throwOnFailed = false) => {
	var _context$options;
	abort();
	loading(true);
	error.value = null;
	statusCode.value = null;
	aborted.value = false;
	executeCounter += 1;
	const currentExecuteCounter = executeCounter;
	const defaultFetchOptions = {
		method: config.method,
		headers: {},
	};
	const payload = toValue(config.payload);
	if (payload) {
		var _payloadMapping$confi;
		const headers = headersToObject(defaultFetchOptions.headers);
		const proto = Object.getPrototypeOf(payload);
		if (
			!config.payloadType &&
			payload &&
			(proto === Object.prototype || Array.isArray(proto)) &&
			!(payload instanceof FormData)
		)
			config.payloadType = "json";
		if (config.payloadType)
			headers["Content-Type"] =
				(_payloadMapping$confi = payloadMapping[config.payloadType]) !== null &&
				_payloadMapping$confi !== void 0
					? _payloadMapping$confi
					: config.payloadType;
		defaultFetchOptions.body = config.payloadType === "json" ? JSON.stringify(payload) : payload;
	}
	let isCanceled = false;
	const context = {
		url: toValue(url),
		options: {
			...defaultFetchOptions,
			...fetchOptions,
		},
		cancel: () => {
			isCanceled = true;
		},
	};
	if (options.beforeFetch) Object.assign(context, await options.beforeFetch(context));
	if (isCanceled || !fetch) {
		loading(false);
		return Promise.resolve(null);
	}
	let responseData = null;
	if (timer) timer.start();
	return fetch(context.url, {
		...defaultFetchOptions,
		...context.options,
		headers: {
			...headersToObject(defaultFetchOptions.headers),
			...headersToObject(
				(_context$options = context.options) === null || _context$options === void 0
					? void 0
					: _context$options.headers,
			),
		},
	})
		.then(async (fetchResponse) => {
			if (currentExecuteCounter === executeCounter) {
				response.value = fetchResponse;
				statusCode.value = fetchResponse.status;
			}
			responseData = await fetchResponse.clone()[config.type]();
			if (!fetchResponse.ok) {
				if (currentExecuteCounter === executeCounter) data.value = initialData || null;
				throw new Error(fetchResponse.statusText);
			}
			if (options.afterFetch)
				({ data: responseData } = await options.afterFetch({
					data: responseData,
					response: fetchResponse,
					context,
					execute,
				}));
			if (currentExecuteCounter === executeCounter) data.value = responseData;
			responseEvent.trigger(fetchResponse);
			return fetchResponse;
		})
		.catch(async (fetchError) => {
			let errorData = fetchError.message || fetchError.name;
			if (options.onFetchError)
				({ error: errorData, data: responseData } = await options.onFetchError({
					data: responseData,
					error: fetchError,
					response: response.value,
					context,
					execute,
				}));
			if (currentExecuteCounter === executeCounter) {
				error.value = errorData;
				if (options.updateDataOnError) data.value = responseData;
			}
			errorEvent.trigger(fetchError);
			if (throwOnFailed) throw fetchError;
			return null;
		})
		.finally(() => {
			if (currentExecuteCounter === executeCounter) loading(false);
			if (timer) timer.stop();
			finallyEvent.trigger(null);
		});
};
/** @line 3665 */
async (I = !1) => {
	var W;
	(S(), D(!0), (_.value = null), (E.value = null), (m.value = !1), (V += 1));
	let ae = V,
		ie = { method: l.method, headers: {} },
		L = g(l.payload);
	if (L) {
		var j;
		let Q = dn(ie.headers),
			Pe = Object.getPrototypeOf(L);
		(!l.payloadType &&
			L &&
			(Pe === Object.prototype || Array.isArray(Pe)) &&
			!(L instanceof FormData) &&
			(l.payloadType = "json"),
			l.payloadType &&
				(Q["Content-Type"] = (j = Ju[l.payloadType]) !== null && j !== void 0 ? j : l.payloadType),
			(ie.body = l.payloadType === "json" ? JSON.stringify(L) : L));
	}
	let Z = !1,
		ee = {
			url: g(e),
			options: { ...ie, ...i },
			cancel: () => {
				Z = !0;
			},
		};
	if ((s.beforeFetch && Object.assign(ee, await s.beforeFetch(ee)), Z || !a))
		return (D(!1), Promise.resolve(null));
	let Y = null;
	return (
		N && N.start(),
		a(ee.url, {
			...ie,
			...ee.options,
			headers: {
				...dn(ie.headers),
				...dn((W = ee.options) === null || W === void 0 ? void 0 : W.headers),
			},
		})
			.then(async (Q) => {
				if (
					(ae === V && ((v.value = Q), (E.value = Q.status)),
					(Y = await Q.clone()[l.type]()),
					!Q.ok)
				)
					throw (ae === V && (O.value = c || null), new Error(Q.statusText));
				return (
					s.afterFetch &&
						({ data: Y } = await s.afterFetch({ data: Y, response: Q, context: ee, execute: k })),
					ae === V && (O.value = Y),
					f.trigger(Q),
					Q
				);
			})
			.catch(async (Q) => {
				let Pe = Q.message || Q.name;
				if (
					(s.onFetchError &&
						({ error: Pe, data: Y } = await s.onFetchError({
							data: Y,
							error: Q,
							response: v.value,
							context: ee,
							execute: k,
						})),
					ae === V && ((_.value = Pe), s.updateDataOnError && (O.value = Y)),
					d.trigger(Q),
					I)
				)
					throw Q;
				return null;
			})
			.finally(() => {
				(ae === V && D(!1), N && N.stop(), p.trigger(null));
			})
	);
};
/** @line 3665 */
async (t = !1) => {
	var n, l;
	(E(), T(!0), (x.value = null), (b.value = null), (w.value = !1));
	let r = (O += 1),
		a = { method: c.method, headers: {} },
		u = e4(c.payload);
	if (u) {
		let e = id(a.headers),
			t = Object.getPrototypeOf(u);
		(!c.payloadType &&
			u &&
			(t === Object.prototype || Array.isArray(t)) &&
			!(u instanceof FormData) &&
			(c.payloadType = "json"),
			c.payloadType && (e["Content-Type"] = null != (l = is[c.payloadType]) ? l : c.payloadType),
			(a.body = "json" === c.payloadType ? JSON.stringify(u) : u));
	}
	let d = !1,
		g = {
			url: e4(e),
			options: { ...a, ...o },
			cancel: () => {
				d = !0;
			},
		};
	if ((s.beforeFetch && Object.assign(g, await s.beforeFetch(g)), d || !v))
		return (T(!1), Promise.resolve(null));
	let y = null;
	return (
		i && i.start(),
		v(g.url, {
			...a,
			...g.options,
			headers: { ...id(a.headers), ...id(null == (n = g.options) ? void 0 : n.headers) },
		})
			.then(async (e) => {
				if (
					(r === O && ((S.value = e), (b.value = e.status)), (y = await e.clone()[c.type]()), !e.ok)
				)
					throw (r === O && (_.value = f || null), Error(e.statusText));
				return (
					s.afterFetch &&
						({ data: y } = await s.afterFetch({ data: y, response: e, context: g, execute: A })),
					r === O && (_.value = y),
					p.trigger(e),
					e
				);
			})
			.catch(async (e) => {
				let n = e.message || e.name;
				if (
					(s.onFetchError &&
						({ error: n, data: y } = await s.onFetchError({
							data: y,
							error: e,
							response: S.value,
							context: g,
							execute: A,
						})),
					r === O && ((x.value = n), s.updateDataOnError && (_.value = y)),
					h.trigger(e),
					t)
				)
					throw e;
				return null;
			})
			.finally(() => {
				(r === O && T(!1), i && i.stop(), m.trigger(null));
			})
	);
};
/** @line 3712 */
async (fetchResponse) => {
	if (currentExecuteCounter === executeCounter) {
		response.value = fetchResponse;
		statusCode.value = fetchResponse.status;
	}
	responseData = await fetchResponse.clone()[config.type]();
	if (!fetchResponse.ok) {
		if (currentExecuteCounter === executeCounter) data.value = initialData || null;
		throw new Error(fetchResponse.statusText);
	}
	if (options.afterFetch)
		({ data: responseData } = await options.afterFetch({
			data: responseData,
			response: fetchResponse,
			context,
			execute,
		}));
	if (currentExecuteCounter === executeCounter) data.value = responseData;
	responseEvent.trigger(fetchResponse);
	return fetchResponse;
};
/** @line 3712 */
async (Q) => {
	if ((ae === V && ((v.value = Q), (E.value = Q.status)), (Y = await Q.clone()[l.type]()), !Q.ok))
		throw (ae === V && (O.value = c || null), new Error(Q.statusText));
	return (
		s.afterFetch &&
			({ data: Y } = await s.afterFetch({ data: Y, response: Q, context: ee, execute: k })),
		ae === V && (O.value = Y),
		f.trigger(Q),
		Q
	);
};
/** @line 3712 */
async (e) => {
	if ((r === O && ((S.value = e), (b.value = e.status)), (y = await e.clone()[c.type]()), !e.ok))
		throw (r === O && (_.value = f || null), Error(e.statusText));
	return (
		s.afterFetch &&
			({ data: y } = await s.afterFetch({ data: y, response: e, context: g, execute: A })),
		r === O && (_.value = y),
		p.trigger(e),
		e
	);
};
/** @line 3731 */
async (fetchError) => {
	let errorData = fetchError.message || fetchError.name;
	if (options.onFetchError)
		({ error: errorData, data: responseData } = await options.onFetchError({
			data: responseData,
			error: fetchError,
			response: response.value,
			context,
			execute,
		}));
	if (currentExecuteCounter === executeCounter) {
		error.value = errorData;
		if (options.updateDataOnError) data.value = responseData;
	}
	errorEvent.trigger(fetchError);
	if (throwOnFailed) throw fetchError;
	return null;
};
/** @line 3731 */
async (Q) => {
	let Pe = Q.message || Q.name;
	if (
		(s.onFetchError &&
			({ error: Pe, data: Y } = await s.onFetchError({
				data: Y,
				error: Q,
				response: v.value,
				context: ee,
				execute: k,
			})),
		ae === V && ((_.value = Pe), s.updateDataOnError && (O.value = Y)),
		d.trigger(Q),
		I)
	)
		throw Q;
	return null;
};
/** @line 3783 */
(function setMethod(method) {
	return (payload, payloadType) => {
		if (!isFetching.value) {
			config.method = method;
			config.payload = payload;
			config.payloadType = payloadType;
			if (isRef(config.payload))
				watch2([refetch, toRef2(config.payload)], ([refetch2]) => refetch2 && execute(), {
					deep: true,
				});
			return {
				...shell,
				then(onFulfilled, onRejected) {
					return waitUntilFinished().then(onFulfilled, onRejected);
				},
			};
		}
	};
});
/** @line 3783 */
(function P(I) {
	return (W, ae) => {
		if (!y.value)
			return (
				(l.method = I),
				(l.payload = W),
				(l.payloadType = ae),
				z(l.payload) && M([T, oe(l.payload)], ([ie]) => ie && k(), { deep: !0 }),
				{
					...R,
					then(ie, L) {
						return F().then(ie, L);
					},
				}
			);
	};
});
/** @line 3784 */
(payload, payloadType) => {
	if (!isFetching.value) {
		config.method = method;
		config.payload = payload;
		config.payloadType = payloadType;
		if (isRef(config.payload))
			watch2([refetch, toRef2(config.payload)], ([refetch2]) => refetch2 && execute(), {
				deep: true,
			});
		return {
			...shell,
			then(onFulfilled, onRejected) {
				return waitUntilFinished().then(onFulfilled, onRejected);
			},
		};
	}
};
/** @line 3784 */
(W, ae) => {
	if (!y.value)
		return (
			(l.method = I),
			(l.payload = W),
			(l.payloadType = ae),
			z(l.payload) && M([T, oe(l.payload)], ([ie]) => ie && k(), { deep: !0 }),
			{
				...R,
				then(ie, L) {
					return F().then(ie, L);
				},
			}
		);
};
/** @line 3799 */
(function waitUntilFinished() {
	return new Promise((resolve, reject) => {
		until(isFinished)
			.toBe(true)
			.then(() => resolve(shell))
			.catch(reject);
	});
});
/** @line 3799 */
(function F() {
	return new Promise((I, W) => {
		$t(h)
			.toBe(!0)
			.then(() => I(R))
			.catch(W);
	});
});
/** @line 3804 */
(function setType(type) {
	return () => {
		if (!isFetching.value) {
			config.type = type;
			return {
				...shell,
				then(onFulfilled, onRejected) {
					return waitUntilFinished().then(onFulfilled, onRejected);
				},
			};
		}
	};
});
/** @line 3804 */
(function H(I) {
	return () => {
		if (!y.value)
			return (
				(l.type = I),
				{
					...R,
					then(W, ae) {
						return F().then(W, ae);
					},
				}
			);
	};
});
/** @line 3804 */
(function M(e) {
	return () => {
		if (!y.value) return ((c.type = e), { ...D, then: (e, t) => R().then(e, t) });
	};
});
/** @line 3805 */
() => {
	if (!isFetching.value) {
		config.type = type;
		return {
			...shell,
			then(onFulfilled, onRejected) {
				return waitUntilFinished().then(onFulfilled, onRejected);
			},
		};
	}
};
/** @line 3805 */
() => {
	if (!y.value)
		return (
			(l.type = I),
			{
				...R,
				then(W, ae) {
					return F().then(W, ae);
				},
			}
		);
};
/** @line 3805 */
() => {
	if (!y.value) return ((c.type = e), { ...D, then: (e, t) => R().then(e, t) });
};
/** @line 3825 */
(function joinPaths(start, end) {
	if (!start.endsWith("/") && !end.startsWith("/")) return `${start}/${end}`;
	if (start.endsWith("/") && end.startsWith("/")) return `${start.slice(0, -1)}${end}`;
	return `${start}${end}`;
});
/** @line 3825 */
(function tf(e, t) {
	return !e.endsWith("/") && !t.startsWith("/")
		? `${e}/${t}`
		: e.endsWith("/") && t.startsWith("/")
			? `${e.slice(0, -1)}${t}`
			: `${e}${t}`;
});
/** @line 3850 */
(function useFileDialog(options = {}) {
	const { document: document2 = defaultDocument } = options;
	const files = ref(prepareInitialFiles(options.initialFiles));
	const { on: onChange, trigger: changeTrigger } = createEventHook();
	const { on: onCancel, trigger: cancelTrigger } = createEventHook();
	const inputRef = computed2(() => {
		var _unrefElement;
		const input =
			(_unrefElement = unrefElement(options.input)) !== null && _unrefElement !== void 0
				? _unrefElement
				: document2
					? document2.createElement("input")
					: void 0;
		if (input) {
			input.type = "file";
			input.onchange = (event) => {
				const result = event.target;
				files.value = result.files;
				changeTrigger(files.value);
			};
			input.oncancel = () => {
				cancelTrigger();
			};
		}
		return input;
	});
	const reset = () => {
		files.value = null;
		if (inputRef.value && inputRef.value.value) {
			inputRef.value.value = "";
			changeTrigger(null);
		}
	};
	const applyOptions = (options2) => {
		const el = inputRef.value;
		if (!el) return;
		el.multiple = toValue(options2.multiple);
		el.accept = toValue(options2.accept);
		el.webkitdirectory = toValue(options2.directory);
		if (hasOwn2(options2, "capture")) el.capture = toValue(options2.capture);
	};
	const open = (localOptions) => {
		const el = inputRef.value;
		if (!el) return;
		const mergedOptions = {
			...DEFAULT_OPTIONS,
			...options,
			...localOptions,
		};
		applyOptions(mergedOptions);
		if (toValue(mergedOptions.reset)) reset();
		el.click();
	};
	watchEffect(() => {
		applyOptions(options);
	});
	return {
		files: readonly(files),
		open,
		reset,
		onCancel,
		onChange,
	};
});
/** @line 3850 */
(function of(e = {}) {
	let { document: t = ge } = e,
		n = J(rf(e.initialFiles)),
		{ on: r, trigger: o } = de(),
		{ on: i, trigger: s } = de(),
		l = C(() => {
			var f;
			let d = (f = B(e.input)) !== null && f !== void 0 ? f : t ? t.createElement("input") : void 0;
			return (
				d &&
					((d.type = "file"),
					(d.onchange = (p) => {
						let h = p.target;
						((n.value = h.files), o(n.value));
					}),
					(d.oncancel = () => {
						s();
					})),
				d
			);
		}),
		a = () => {
			((n.value = null), l.value && l.value.value && ((l.value.value = ""), o(null)));
		},
		c = (f) => {
			let d = l.value;
			d &&
				((d.multiple = g(f.multiple)),
				(d.accept = g(f.accept)),
				(d.webkitdirectory = g(f.directory)),
				no(f, "capture") && (d.capture = g(f.capture)));
		},
		u = (f) => {
			let d = l.value;
			if (!d) return;
			let p = { ...nf, ...e, ...f };
			(c(p), g(p.reset) && a(), d.click());
		};
	return (
		Me(() => {
			c(e);
		}),
		{ files: Ne(n), open: u, reset: a, onCancel: i, onChange: r }
	);
});
/** @line 3850 */
(function iy(e = {}) {
	let { document: t = rM } = e,
		n = e0(
			(function (e) {
				if (!e) return null;
				if (e instanceof FileList) return e;
				let t = new DataTransfer();
				for (let n of e) t.items.add(n);
				return t.files;
			})(e.initialFiles),
		),
		{ on: l, trigger: r } = nD(),
		{ on: a, trigger: i } = nD(),
		u = t3(() => {
			var l;
			let a = null != (l = rj(e.input)) ? l : t ? t.createElement("input") : void 0;
			return (
				a &&
					((a.type = "file"),
					(a.onchange = (e) => {
						((n.value = e.target.files), r(n.value));
					}),
					(a.oncancel = () => {
						i();
					})),
				a
			);
		}),
		o = () => {
			((n.value = null), u.value && u.value.value && ((u.value.value = ""), r(null)));
		},
		s = (e) => {
			let t = u.value;
			t &&
				((t.multiple = e4(e.multiple)),
				(t.accept = e4(e.accept)),
				(t.webkitdirectory = e4(e.directory)),
				nX(e, "capture") && (t.capture = e4(e.capture)));
		};
	return (
		tS(() => {
			s(e);
		}),
		{
			files: eU(n),
			open: (t) => {
				let n = u.value;
				if (!n) return;
				let l = { ...ig, ...e, ...t };
				(s(l), e4(l.reset) && o(), n.click());
			},
			reset: o,
			onCancel: a,
			onChange: l,
		}
	);
});
/** @line 3855 */
() => {
	var _unrefElement;
	const input =
		(_unrefElement = unrefElement(options.input)) !== null && _unrefElement !== void 0
			? _unrefElement
			: document2
				? document2.createElement("input")
				: void 0;
	if (input) {
		input.type = "file";
		input.onchange = (event) => {
			const result = event.target;
			files.value = result.files;
			changeTrigger(files.value);
		};
		input.oncancel = () => {
			cancelTrigger();
		};
	}
	return input;
};
/** @line 3855 */
() => {
	var f;
	let d = (f = B(e.input)) !== null && f !== void 0 ? f : t ? t.createElement("input") : void 0;
	return (
		d &&
			((d.type = "file"),
			(d.onchange = (p) => {
				let h = p.target;
				((n.value = h.files), o(n.value));
			}),
			(d.oncancel = () => {
				s();
			})),
		d
	);
};
/** @line 3855 */
() => {
	var l;
	let a = null != (l = rj(e.input)) ? l : t ? t.createElement("input") : void 0;
	return (
		a &&
			((a.type = "file"),
			(a.onchange = (e) => {
				((n.value = e.target.files), r(n.value));
			}),
			(a.oncancel = () => {
				i();
			})),
		a
	);
};
/** @line 3871 */
() => {
	files.value = null;
	if (inputRef.value && inputRef.value.value) {
		inputRef.value.value = "";
		changeTrigger(null);
	}
};
/** @line 3878 */
(options2) => {
	const el = inputRef.value;
	if (!el) return;
	el.multiple = toValue(options2.multiple);
	el.accept = toValue(options2.accept);
	el.webkitdirectory = toValue(options2.directory);
	if (hasOwn2(options2, "capture")) el.capture = toValue(options2.capture);
};
/** @line 3878 */
(f) => {
	let d = l.value;
	d &&
		((d.multiple = g(f.multiple)),
		(d.accept = g(f.accept)),
		(d.webkitdirectory = g(f.directory)),
		no(f, "capture") && (d.capture = g(f.capture)));
};
/** @line 3886 */
(localOptions) => {
	const el = inputRef.value;
	if (!el) return;
	const mergedOptions = {
		...DEFAULT_OPTIONS,
		...options,
		...localOptions,
	};
	applyOptions(mergedOptions);
	if (toValue(mergedOptions.reset)) reset();
	el.click();
};
/** @line 3886 */
(f) => {
	let d = l.value;
	if (!d) return;
	let p = { ...nf, ...e, ...f };
	(c(p), g(p.reset) && a(), d.click());
};
/** @line 3910 */
(function useFileSystemAccess(options = {}) {
	const { window: _window = defaultWindow, dataType = "Text" } = options;
	const window2 = _window;
	const isSupported = /* @__PURE__ */ useSupported(
		() => window2 && "showSaveFilePicker" in window2 && "showOpenFilePicker" in window2,
	);
	const fileHandle = shallowRef();
	const data = shallowRef();
	const file = shallowRef();
	const fileName = computed2(() => {
		var _file$value$name, _file$value;
		return (_file$value$name =
			(_file$value = file.value) === null || _file$value === void 0 ? void 0 : _file$value.name) !==
			null && _file$value$name !== void 0
			? _file$value$name
			: "";
	});
	const fileMIME = computed2(() => {
		var _file$value$type, _file$value2;
		return (_file$value$type =
			(_file$value2 = file.value) === null || _file$value2 === void 0
				? void 0
				: _file$value2.type) !== null && _file$value$type !== void 0
			? _file$value$type
			: "";
	});
	const fileSize = computed2(() => {
		var _file$value$size, _file$value3;
		return (_file$value$size =
			(_file$value3 = file.value) === null || _file$value3 === void 0
				? void 0
				: _file$value3.size) !== null && _file$value$size !== void 0
			? _file$value$size
			: 0;
	});
	const fileLastModified = computed2(() => {
		var _file$value$lastModif, _file$value4;
		return (_file$value$lastModif =
			(_file$value4 = file.value) === null || _file$value4 === void 0
				? void 0
				: _file$value4.lastModified) !== null && _file$value$lastModif !== void 0
			? _file$value$lastModif
			: 0;
	});
	async function open(_options = {}) {
		if (!isSupported.value) return;
		const [handle] = await window2.showOpenFilePicker({
			...toValue(options),
			..._options,
		});
		fileHandle.value = handle;
		await updateData();
	}
	async function create(_options = {}) {
		if (!isSupported.value) return;
		fileHandle.value = await window2.showSaveFilePicker({
			...options,
			..._options,
		});
		data.value = void 0;
		await updateData();
	}
	async function save(_options = {}) {
		if (!isSupported.value) return;
		if (!fileHandle.value) return saveAs(_options);
		if (data.value) {
			const writableStream = await fileHandle.value.createWritable();
			await writableStream.write(data.value);
			await writableStream.close();
		}
		await updateFile();
	}
	async function saveAs(_options = {}) {
		if (!isSupported.value) return;
		fileHandle.value = await window2.showSaveFilePicker({
			...options,
			..._options,
		});
		if (data.value) {
			const writableStream = await fileHandle.value.createWritable();
			await writableStream.write(data.value);
			await writableStream.close();
		}
		await updateFile();
	}
	async function updateFile() {
		var _fileHandle$value;
		file.value = await ((_fileHandle$value = fileHandle.value) === null ||
		_fileHandle$value === void 0
			? void 0
			: _fileHandle$value.getFile());
	}
	async function updateData() {
		var _file$value5, _file$value6;
		await updateFile();
		const type = toValue(dataType);
		if (type === "Text")
			data.value = await ((_file$value5 = file.value) === null || _file$value5 === void 0
				? void 0
				: _file$value5.text());
		else if (type === "ArrayBuffer")
			data.value = await ((_file$value6 = file.value) === null || _file$value6 === void 0
				? void 0
				: _file$value6.arrayBuffer());
		else if (type === "Blob") data.value = file.value;
	}
	watch2(() => toValue(dataType), updateData);
	return {
		isSupported,
		data,
		file,
		fileName,
		fileMIME,
		fileSize,
		fileLastModified,
		open,
		create,
		save,
		saveAs,
		updateData,
	};
});
/** @line 3910 */
(function sf(e = {}) {
	let { window: t = $, dataType: n = "Text" } = e,
		r = t,
		o = q(() => r && "showSaveFilePicker" in r && "showOpenFilePicker" in r),
		i = b(),
		s = b(),
		l = b(),
		a = C(() => {
			var v, _;
			return (v = (_ = l.value) === null || _ === void 0 ? void 0 : _.name) !== null && v !== void 0
				? v
				: "";
		}),
		c = C(() => {
			var v, _;
			return (v = (_ = l.value) === null || _ === void 0 ? void 0 : _.type) !== null && v !== void 0
				? v
				: "";
		}),
		u = C(() => {
			var v, _;
			return (v = (_ = l.value) === null || _ === void 0 ? void 0 : _.size) !== null && v !== void 0
				? v
				: 0;
		}),
		f = C(() => {
			var v, _;
			return (v = (_ = l.value) === null || _ === void 0 ? void 0 : _.lastModified) !== null &&
				v !== void 0
				? v
				: 0;
		});
	async function d(v = {}) {
		if (!o.value) return;
		let [_] = await r.showOpenFilePicker({ ...g(e), ...v });
		((i.value = _), await E());
	}
	async function p(v = {}) {
		o.value &&
			((i.value = await r.showSaveFilePicker({ ...e, ...v })), (s.value = void 0), await E());
	}
	async function h(v = {}) {
		if (o.value) {
			if (!i.value) return y(v);
			if (s.value) {
				let _ = await i.value.createWritable();
				(await _.write(s.value), await _.close());
			}
			await m();
		}
	}
	async function y(v = {}) {
		if (o.value) {
			if (((i.value = await r.showSaveFilePicker({ ...e, ...v })), s.value)) {
				let _ = await i.value.createWritable();
				(await _.write(s.value), await _.close());
			}
			await m();
		}
	}
	async function m() {
		var v;
		l.value = await ((v = i.value) === null || v === void 0 ? void 0 : v.getFile());
	}
	async function E() {
		var v, _;
		await m();
		let O = g(n);
		O === "Text"
			? (s.value = await ((v = l.value) === null || v === void 0 ? void 0 : v.text()))
			: O === "ArrayBuffer"
				? (s.value = await ((_ = l.value) === null || _ === void 0 ? void 0 : _.arrayBuffer()))
				: O === "Blob" && (s.value = l.value);
	}
	return (
		M(() => g(n), E),
		{
			isSupported: o,
			data: s,
			file: l,
			fileName: a,
			fileMIME: c,
			fileSize: u,
			fileLastModified: f,
			open: d,
			create: p,
			save: h,
			saveAs: y,
			updateData: E,
		}
	);
});
/** @line 3917 */
() => {
	var _file$value$name, _file$value;
	return (_file$value$name =
		(_file$value = file.value) === null || _file$value === void 0 ? void 0 : _file$value.name) !==
		null && _file$value$name !== void 0
		? _file$value$name
		: "";
};
/** @line 3917 */
() => {
	var e, t;
	return null != (e = null == (t = i.value) ? void 0 : t.name) ? e : "";
};
/** @line 3921 */
() => {
	var _file$value$type, _file$value2;
	return (_file$value$type =
		(_file$value2 = file.value) === null || _file$value2 === void 0
			? void 0
			: _file$value2.type) !== null && _file$value$type !== void 0
		? _file$value$type
		: "";
};
/** @line 3921 */
() => {
	var e, t;
	return null != (e = null == (t = i.value) ? void 0 : t.type) ? e : "";
};
/** @line 3925 */
() => {
	var _file$value$size, _file$value3;
	return (_file$value$size =
		(_file$value3 = file.value) === null || _file$value3 === void 0
			? void 0
			: _file$value3.size) !== null && _file$value$size !== void 0
		? _file$value$size
		: 0;
};
/** @line 3925 */
() => {
	var e, t;
	return null != (e = null == (t = i.value) ? void 0 : t.size) ? e : 0;
};
/** @line 3929 */
() => {
	var _file$value$lastModif, _file$value4;
	return (_file$value$lastModif =
		(_file$value4 = file.value) === null || _file$value4 === void 0
			? void 0
			: _file$value4.lastModified) !== null && _file$value$lastModif !== void 0
		? _file$value$lastModif
		: 0;
};
/** @line 3929 */
() => {
	var e, t;
	return null != (e = null == (t = i.value) ? void 0 : t.lastModified) ? e : 0;
};
/** @line 3933 */
(async function open(_options = {}) {
	if (!isSupported.value) return;
	const [handle] = await window2.showOpenFilePicker({
		...toValue(options),
		..._options,
	});
	fileHandle.value = handle;
	await updateData();
});
/** @line 3933 */
(async function d(v = {}) {
	if (!o.value) return;
	let [_] = await r.showOpenFilePicker({ ...g(e), ...v });
	((i.value = _), await E());
});
/** @line 3942 */
(async function create(_options = {}) {
	if (!isSupported.value) return;
	fileHandle.value = await window2.showSaveFilePicker({
		...options,
		..._options,
	});
	data.value = void 0;
	await updateData();
});
/** @line 3942 */
(async function p(v = {}) {
	o.value &&
		((i.value = await r.showSaveFilePicker({ ...e, ...v })), (s.value = void 0), await E());
});
/** @line 3951 */
(async function save(_options = {}) {
	if (!isSupported.value) return;
	if (!fileHandle.value) return saveAs(_options);
	if (data.value) {
		const writableStream = await fileHandle.value.createWritable();
		await writableStream.write(data.value);
		await writableStream.close();
	}
	await updateFile();
});
/** @line 3951 */
(async function h(v = {}) {
	if (o.value) {
		if (!i.value) return y(v);
		if (s.value) {
			let _ = await i.value.createWritable();
			(await _.write(s.value), await _.close());
		}
		await m();
	}
});
/** @line 3961 */
(async function saveAs(_options = {}) {
	if (!isSupported.value) return;
	fileHandle.value = await window2.showSaveFilePicker({
		...options,
		..._options,
	});
	if (data.value) {
		const writableStream = await fileHandle.value.createWritable();
		await writableStream.write(data.value);
		await writableStream.close();
	}
	await updateFile();
});
/** @line 3961 */
(async function y(v = {}) {
	if (o.value) {
		if (((i.value = await r.showSaveFilePicker({ ...e, ...v })), s.value)) {
			let _ = await i.value.createWritable();
			(await _.write(s.value), await _.close());
		}
		await m();
	}
});
/** @line 3974 */
(async function updateFile() {
	var _fileHandle$value;
	file.value = await ((_fileHandle$value = fileHandle.value) === null ||
	_fileHandle$value === void 0
		? void 0
		: _fileHandle$value.getFile());
});
/** @line 3978 */
(async function updateData() {
	var _file$value5, _file$value6;
	await updateFile();
	const type = toValue(dataType);
	if (type === "Text")
		data.value = await ((_file$value5 = file.value) === null || _file$value5 === void 0
			? void 0
			: _file$value5.text());
	else if (type === "ArrayBuffer")
		data.value = await ((_file$value6 = file.value) === null || _file$value6 === void 0
			? void 0
			: _file$value6.arrayBuffer());
	else if (type === "Blob") data.value = file.value;
});
/** @line 3978 */
(async function E() {
	var v, _;
	await m();
	let O = g(n);
	O === "Text"
		? (s.value = await ((v = l.value) === null || v === void 0 ? void 0 : v.text()))
		: O === "ArrayBuffer"
			? (s.value = await ((_ = l.value) === null || _ === void 0 ? void 0 : _.arrayBuffer()))
			: O === "Blob" && (s.value = l.value);
});
/** @line 3978 */
(async function d() {
	var e, t;
	await f();
	let l = e4(n);
	"Text" === l
		? (a.value = await (null == (e = i.value) ? void 0 : e.text()))
		: "ArrayBuffer" === l
			? (a.value = await (null == (t = i.value) ? void 0 : t.arrayBuffer()))
			: "Blob" === l && (a.value = i.value);
});
/** @line 4010 */
(function useFocus(target, options = {}) {
	const { initialValue = false, focusVisible = false, preventScroll = false } = options;
	const innerFocused = shallowRef(false);
	const targetElement = computed2(() => unrefElement(target));
	const listenerOptions = { passive: true };
	useEventListener(
		targetElement,
		"focus",
		(event) => {
			var _matches, _ref;
			if (
				!focusVisible ||
				((_matches = (_ref = event.target).matches) === null || _matches === void 0
					? void 0
					: _matches.call(_ref, ":focus-visible"))
			)
				innerFocused.value = true;
		},
		listenerOptions,
	);
	useEventListener(targetElement, "blur", () => (innerFocused.value = false), listenerOptions);
	const focused = computed2({
		get: () => innerFocused.value,
		set(value) {
			var _targetElement$value, _targetElement$value2;
			if (!value && innerFocused.value)
				(_targetElement$value = targetElement.value) === null ||
					_targetElement$value === void 0 ||
					_targetElement$value.blur();
			else if (value && !innerFocused.value)
				(_targetElement$value2 = targetElement.value) === null ||
					_targetElement$value2 === void 0 ||
					_targetElement$value2.focus({ preventScroll });
		},
	});
	watch2(
		targetElement,
		() => {
			focused.value = initialValue;
		},
		{
			immediate: true,
			flush: "post",
		},
	);
	return { focused };
});
/** @line 4010 */
(function lf(e, t = {}) {
	let { initialValue: n = !1, focusVisible: r = !1, preventScroll: o = !1 } = t,
		i = b(!1),
		s = C(() => B(e)),
		l = { passive: !0 };
	(A(
		s,
		"focus",
		(c) => {
			var u, f;
			(!r ||
				(!((u = (f = c.target).matches) === null || u === void 0) &&
					u.call(f, ":focus-visible"))) &&
				(i.value = !0);
		},
		l,
	),
		A(s, "blur", () => (i.value = !1), l));
	let a = C({
		get: () => i.value,
		set(c) {
			var u, f;
			!c && i.value
				? (u = s.value) === null || u === void 0 || u.blur()
				: c &&
					!i.value &&
					((f = s.value) === null || f === void 0 || f.focus({ preventScroll: o }));
		},
	});
	return (
		M(
			s,
			() => {
				a.value = n;
			},
			{ immediate: !0, flush: "post" },
		),
		{ focused: a }
	);
});
/** @line 4015 */
(event) => {
	var _matches, _ref;
	if (
		!focusVisible ||
		((_matches = (_ref = event.target).matches) === null || _matches === void 0
			? void 0
			: _matches.call(_ref, ":focus-visible"))
	)
		innerFocused.value = true;
};
/** @line 4015 */
(c) => {
	var u, f;
	(!r ||
		(!((u = (f = c.target).matches) === null || u === void 0) && u.call(f, ":focus-visible"))) &&
		(i.value = !0);
};
/** @line 4015 */
(e) => {
	var t, n;
	(!l || (null == (t = (n = e.target).matches) ? void 0 : t.call(n, ":focus-visible"))) &&
		(a.value = !0);
};
/** @line 4022 */
({
	method(value) {
		var _targetElement$value, _targetElement$value2;
		if (!value && innerFocused.value)
			(_targetElement$value = targetElement.value) === null ||
				_targetElement$value === void 0 ||
				_targetElement$value.blur();
		else if (value && !innerFocused.value)
			(_targetElement$value2 = targetElement.value) === null ||
				_targetElement$value2 === void 0 ||
				_targetElement$value2.focus({ preventScroll });
	},
});
/** @line 4022 */
({
	method(c) {
		var u, f;
		!c && i.value
			? (u = s.value) === null || u === void 0 || u.blur()
			: c && !i.value && ((f = s.value) === null || f === void 0 || f.focus({ preventScroll: o }));
	},
});
/** @line 4022 */
({
	method(e) {
		var t, n;
		!e && a.value
			? null == (t = i.value) || t.blur()
			: e && !a.value && (null == (n = i.value) || n.focus({ preventScroll: r }));
	},
});
/** @line 4047 */
(function useFocusWithin(target, options = {}) {
	const { window: window2 = defaultWindow } = options;
	const targetElement = computed2(() => unrefElement(target));
	const _focused = shallowRef(false);
	const focused = computed2(() => _focused.value);
	const activeElement = /* @__PURE__ */ useActiveElement(options);
	if (!window2 || !activeElement.value) return { focused };
	const listenerOptions = { passive: true };
	useEventListener(targetElement, EVENT_FOCUS_IN, () => (_focused.value = true), listenerOptions);
	useEventListener(
		targetElement,
		EVENT_FOCUS_OUT,
		() => {
			var _targetElement$value$, _targetElement$value, _targetElement$value$2;
			return (_focused.value =
				(_targetElement$value$ =
					(_targetElement$value = targetElement.value) === null ||
					_targetElement$value === void 0 ||
					(_targetElement$value$2 = _targetElement$value.matches) === null ||
					_targetElement$value$2 === void 0
						? void 0
						: _targetElement$value$2.call(_targetElement$value, PSEUDO_CLASS_FOCUS_WITHIN)) !==
					null && _targetElement$value$ !== void 0
					? _targetElement$value$
					: false);
		},
		listenerOptions,
	);
	return { focused };
});
/** @line 4047 */
(function ff(e, t = {}) {
	let { window: n = $ } = t,
		r = C(() => B(e)),
		o = b(!1),
		i = C(() => o.value);
	if (!n || !cs(t).value) return { focused: i };
	let l = { passive: !0 };
	return (
		A(r, af, () => (o.value = !0), l),
		A(
			r,
			cf,
			() => {
				var a, c, u;
				return (o.value =
					(a =
						(c = r.value) === null || c === void 0 || (u = c.matches) === null || u === void 0
							? void 0
							: u.call(c, uf)) !== null && a !== void 0
						? a
						: !1);
			},
			l,
		),
		{ focused: i }
	);
});
/** @line 4047 */
(function iS(e, t = {}) {
	let { window: n = rR } = t,
		l = t3(() => rj(e)),
		r = e1(!1),
		a = t3(() => r.value),
		i = rQ(t);
	if (!n || !i.value) return { focused: a };
	let u = { passive: !0 };
	return (
		rN(l, "focusin", () => (r.value = !0), u),
		rN(
			l,
			"focusout",
			() => {
				var e, t, n;
				return (r.value =
					null !=
						(e =
							null == (t = l.value) || null == (n = t.matches)
								? void 0
								: n.call(t, ":focus-within")) && e);
			},
			u,
		),
		{ focused: a }
	);
});
/** @line 4056 */
() => {
	var _targetElement$value$, _targetElement$value, _targetElement$value$2;
	return (_focused.value =
		(_targetElement$value$ =
			(_targetElement$value = targetElement.value) === null ||
			_targetElement$value === void 0 ||
			(_targetElement$value$2 = _targetElement$value.matches) === null ||
			_targetElement$value$2 === void 0
				? void 0
				: _targetElement$value$2.call(_targetElement$value, PSEUDO_CLASS_FOCUS_WITHIN)) !== null &&
		_targetElement$value$ !== void 0
			? _targetElement$value$
			: false);
};
/** @line 4056 */
() => {
	var a, c, u;
	return (o.value =
		(a =
			(c = r.value) === null || c === void 0 || (u = c.matches) === null || u === void 0
				? void 0
				: u.call(c, uf)) !== null && a !== void 0
			? a
			: !1);
};
/** @line 4056 */
() => {
	var e, t, n;
	return (r.value =
		null !=
			(e =
				null == (t = l.value) || null == (n = t.matches) ? void 0 : n.call(t, ":focus-within")) &&
		e);
};
/** @line 4064 */
(function useFps(options) {
	var _options$every;
	const fps = shallowRef(0);
	if (typeof performance === "undefined") return fps;
	const every =
		(_options$every = options === null || options === void 0 ? void 0 : options.every) !== null &&
		_options$every !== void 0
			? _options$every
			: 10;
	let last = performance.now();
	let ticks = 0;
	useRafFn(() => {
		ticks += 1;
		if (ticks >= every) {
			const now2 = performance.now();
			const diff = now2 - last;
			fps.value = Math.round(1e3 / (diff / ticks));
			last = now2;
			ticks = 0;
		}
	});
	return fps;
});
/** @line 4064 */
(function df(e) {
	var t;
	let n = b(0);
	if (typeof performance > "u") return n;
	let r = (t = e?.every) !== null && t !== void 0 ? t : 10,
		o = performance.now(),
		i = 0;
	return (
		ot(() => {
			if (((i += 1), i >= r)) {
				let s = performance.now(),
					l = s - o;
				((n.value = Math.round(1e3 / (l / i))), (o = s), (i = 0));
			}
		}),
		n
	);
});
/** @line 4064 */
(function ix(e) {
	var t;
	let n = e1(0);
	if ("u" < typeof performance) return n;
	let l = null != (t = null == e ? void 0 : e.every) ? t : 10,
		r = performance.now(),
		a = 0;
	return (
		rZ(() => {
			if ((a += 1) >= l) {
				let e = performance.now();
				((n.value = Math.round(1e3 / ((e - r) / a))), (r = e), (a = 0));
			}
		}),
		n
	);
});
/** @line 4071 */
() => {
	ticks += 1;
	if (ticks >= every) {
		const now2 = performance.now();
		const diff = now2 - last;
		fps.value = Math.round(1e3 / (diff / ticks));
		last = now2;
		ticks = 0;
	}
};
/** @line 4071 */
() => {
	if (((i += 1), i >= r)) {
		let s = performance.now(),
			l = s - o;
		((n.value = Math.round(1e3 / (l / i))), (o = s), (i = 0));
	}
};
/** @line 4071 */
() => {
	if ((a += 1) >= l) {
		let e = performance.now();
		((n.value = Math.round(1e3 / ((e - r) / a))), (r = e), (a = 0));
	}
};
/** @line 4098 */
(function useFullscreen(target, options = {}) {
	const { document: document2 = defaultDocument, autoExit = false } = options;
	const targetRef = computed2(() => {
		var _unrefElement;
		return (_unrefElement = unrefElement(target)) !== null && _unrefElement !== void 0
			? _unrefElement
			: document2 === null || document2 === void 0
				? void 0
				: document2.documentElement;
	});
	const isFullscreen = shallowRef(false);
	const requestMethod = computed2(() => {
		return [
			"requestFullscreen",
			"webkitRequestFullscreen",
			"webkitEnterFullscreen",
			"webkitEnterFullScreen",
			"webkitRequestFullScreen",
			"mozRequestFullScreen",
			"msRequestFullscreen",
		].find((m) => (document2 && m in document2) || (targetRef.value && m in targetRef.value));
	});
	const exitMethod = computed2(() => {
		return [
			"exitFullscreen",
			"webkitExitFullscreen",
			"webkitExitFullScreen",
			"webkitCancelFullScreen",
			"mozCancelFullScreen",
			"msExitFullscreen",
		].find((m) => (document2 && m in document2) || (targetRef.value && m in targetRef.value));
	});
	const fullscreenEnabled = computed2(() => {
		return [
			"fullScreen",
			"webkitIsFullScreen",
			"webkitDisplayingFullscreen",
			"mozFullScreen",
			"msFullscreenElement",
		].find((m) => (document2 && m in document2) || (targetRef.value && m in targetRef.value));
	});
	const fullscreenElementMethod = [
		"fullscreenElement",
		"webkitFullscreenElement",
		"mozFullScreenElement",
		"msFullscreenElement",
	].find((m) => document2 && m in document2);
	const isSupported = /* @__PURE__ */ useSupported(
		() =>
			targetRef.value &&
			document2 &&
			requestMethod.value !== void 0 &&
			exitMethod.value !== void 0 &&
			fullscreenEnabled.value !== void 0,
	);
	const isCurrentElementFullScreen = () => {
		if (fullscreenElementMethod)
			return (
				(document2 === null || document2 === void 0
					? void 0
					: document2[fullscreenElementMethod]) === targetRef.value
			);
		return false;
	};
	const isElementFullScreen = () => {
		if (fullscreenEnabled.value) {
			if (document2 && document2[fullscreenEnabled.value] != null)
				return document2[fullscreenEnabled.value];
			else {
				const target2 = targetRef.value;
				if (
					(target2 === null || target2 === void 0 ? void 0 : target2[fullscreenEnabled.value]) !=
					null
				)
					return Boolean(target2[fullscreenEnabled.value]);
			}
		}
		return false;
	};
	async function exit() {
		if (!isSupported.value || !isFullscreen.value) return;
		if (exitMethod.value) {
			if (
				(document2 === null || document2 === void 0 ? void 0 : document2[exitMethod.value]) != null
			)
				await document2[exitMethod.value]();
			else {
				const target2 = targetRef.value;
				if ((target2 === null || target2 === void 0 ? void 0 : target2[exitMethod.value]) != null)
					await target2[exitMethod.value]();
			}
		}
		isFullscreen.value = false;
	}
	async function enter() {
		if (!isSupported.value || isFullscreen.value) return;
		if (isElementFullScreen()) await exit();
		const target2 = targetRef.value;
		if (
			requestMethod.value &&
			(target2 === null || target2 === void 0 ? void 0 : target2[requestMethod.value]) != null
		) {
			await target2[requestMethod.value]();
			isFullscreen.value = true;
		}
	}
	async function toggle() {
		await (isFullscreen.value ? exit() : enter());
	}
	const handlerCallback = () => {
		const isElementFullScreenValue = isElementFullScreen();
		if (!isElementFullScreenValue || (isElementFullScreenValue && isCurrentElementFullScreen()))
			isFullscreen.value = isElementFullScreenValue;
	};
	const listenerOptions = {
		capture: false,
		passive: true,
	};
	useEventListener(document2, eventHandlers, handlerCallback, listenerOptions);
	useEventListener(() => unrefElement(targetRef), eventHandlers, handlerCallback, listenerOptions);
	tryOnMounted(handlerCallback, false);
	if (autoExit) tryOnScopeDispose(exit);
	return {
		isSupported,
		isFullscreen,
		enter,
		exit,
		toggle,
	};
});
/** @line 4098 */
(function pf(e, t = {}) {
	let { document: n = ge, autoExit: r = !1 } = t,
		o = C(() => {
			var v;
			return (v = B(e)) !== null && v !== void 0 ? v : n?.documentElement;
		}),
		i = b(!1),
		s = C(() =>
			[
				"requestFullscreen",
				"webkitRequestFullscreen",
				"webkitEnterFullscreen",
				"webkitEnterFullScreen",
				"webkitRequestFullScreen",
				"mozRequestFullScreen",
				"msRequestFullscreen",
			].find((v) => (n && v in n) || (o.value && v in o.value)),
		),
		l = C(() =>
			[
				"exitFullscreen",
				"webkitExitFullscreen",
				"webkitExitFullScreen",
				"webkitCancelFullScreen",
				"mozCancelFullScreen",
				"msExitFullscreen",
			].find((v) => (n && v in n) || (o.value && v in o.value)),
		),
		a = C(() =>
			[
				"fullScreen",
				"webkitIsFullScreen",
				"webkitDisplayingFullscreen",
				"mozFullScreen",
				"msFullscreenElement",
			].find((v) => (n && v in n) || (o.value && v in o.value)),
		),
		c = [
			"fullscreenElement",
			"webkitFullscreenElement",
			"mozFullScreenElement",
			"msFullscreenElement",
		].find((v) => n && v in n),
		u = q(() => o.value && n && s.value !== void 0 && l.value !== void 0 && a.value !== void 0),
		f = () => (c ? n?.[c] === o.value : !1),
		d = () => {
			if (a.value) {
				if (n && n[a.value] != null) return n[a.value];
				{
					let v = o.value;
					if (v?.[a.value] != null) return !!v[a.value];
				}
			}
			return !1;
		};
	async function p() {
		if (!(!u.value || !i.value)) {
			if (l.value)
				if (n?.[l.value] != null) await n[l.value]();
				else {
					let v = o.value;
					v?.[l.value] != null && (await v[l.value]());
				}
			i.value = !1;
		}
	}
	async function h() {
		if (!u.value || i.value) return;
		d() && (await p());
		let v = o.value;
		s.value && v?.[s.value] != null && (await v[s.value](), (i.value = !0));
	}
	async function y() {
		await (i.value ? p() : h());
	}
	let m = () => {
			let v = d();
			(!v || (v && f())) && (i.value = v);
		},
		E = { capture: !1, passive: !0 };
	return (
		A(n, qi, m, E),
		A(() => B(o), qi, m, E),
		le(m, !1),
		r && K(p),
		{ isSupported: u, isFullscreen: i, enter: h, exit: p, toggle: y }
	);
});
/** @line 4098 */
(function ik(e, t = {}) {
	let { document: n = rM, autoExit: l = !1 } = t,
		r = t3(() => {
			var t;
			return null != (t = rj(e)) ? t : null == n ? void 0 : n.documentElement;
		}),
		a = e1(!1),
		i = t3(() =>
			[
				"requestFullscreen",
				"webkitRequestFullscreen",
				"webkitEnterFullscreen",
				"webkitEnterFullScreen",
				"webkitRequestFullScreen",
				"mozRequestFullScreen",
				"msRequestFullscreen",
			].find((e) => (n && e in n) || (r.value && e in r.value)),
		),
		u = t3(() =>
			[
				"exitFullscreen",
				"webkitExitFullscreen",
				"webkitExitFullScreen",
				"webkitCancelFullScreen",
				"mozCancelFullScreen",
				"msExitFullscreen",
			].find((e) => (n && e in n) || (r.value && e in r.value)),
		),
		o = t3(() =>
			[
				"fullScreen",
				"webkitIsFullScreen",
				"webkitDisplayingFullscreen",
				"mozFullScreen",
				"msFullscreenElement",
			].find((e) => (n && e in n) || (r.value && e in r.value)),
		),
		s = [
			"fullscreenElement",
			"webkitFullscreenElement",
			"mozFullScreenElement",
			"msFullscreenElement",
		].find((e) => n && e in n),
		c = rB(() => r.value && n && void 0 !== i.value && void 0 !== u.value && void 0 !== o.value),
		v = () => {
			if (o.value)
				if (n && null != n[o.value]) return n[o.value];
				else {
					let e = r.value;
					if ((null == e ? void 0 : e[o.value]) != null) return !!e[o.value];
				}
			return !1;
		};
	async function f() {
		if (c.value && a.value) {
			if (u.value)
				if ((null == n ? void 0 : n[u.value]) != null) await n[u.value]();
				else {
					let e = r.value;
					(null == e ? void 0 : e[u.value]) != null && (await e[u.value]());
				}
			a.value = !1;
		}
	}
	async function d() {
		if (!c.value || a.value) return;
		v() && (await f());
		let e = r.value;
		i.value && (null == e ? void 0 : e[i.value]) != null && (await e[i.value](), (a.value = !0));
	}
	let p = () => {
			let e = v();
			(!e || (e && s && (null == n ? void 0 : n[s]) === r.value)) && (a.value = e);
		},
		h = { capture: !1, passive: !0 };
	return (
		rN(n, i_, p, h),
		rN(() => rj(r), i_, p, h),
		lV(p, !1),
		l && nP(f),
		{
			isSupported: c,
			isFullscreen: a,
			enter: d,
			exit: f,
			toggle: async function () {
				await (a.value ? f() : d());
			},
		}
	);
});
/** @line 4100 */
() => {
	var _unrefElement;
	return (_unrefElement = unrefElement(target)) !== null && _unrefElement !== void 0
		? _unrefElement
		: document2 === null || document2 === void 0
			? void 0
			: document2.documentElement;
};
/** @line 4105 */
() => {
	return [
		"requestFullscreen",
		"webkitRequestFullscreen",
		"webkitEnterFullscreen",
		"webkitEnterFullScreen",
		"webkitRequestFullScreen",
		"mozRequestFullScreen",
		"msRequestFullscreen",
	].find((m) => (document2 && m in document2) || (targetRef.value && m in targetRef.value));
};
/** @line 4105 */
() =>
	[
		"requestFullscreen",
		"webkitRequestFullscreen",
		"webkitEnterFullscreen",
		"webkitEnterFullScreen",
		"webkitRequestFullScreen",
		"mozRequestFullScreen",
		"msRequestFullscreen",
	].find((v) => (n && v in n) || (o.value && v in o.value));
/** @line 4116 */
() => {
	return [
		"exitFullscreen",
		"webkitExitFullscreen",
		"webkitExitFullScreen",
		"webkitCancelFullScreen",
		"mozCancelFullScreen",
		"msExitFullscreen",
	].find((m) => (document2 && m in document2) || (targetRef.value && m in targetRef.value));
};
/** @line 4116 */
() =>
	[
		"exitFullscreen",
		"webkitExitFullscreen",
		"webkitExitFullScreen",
		"webkitCancelFullScreen",
		"mozCancelFullScreen",
		"msExitFullscreen",
	].find((v) => (n && v in n) || (o.value && v in o.value));
/** @line 4126 */
() => {
	return [
		"fullScreen",
		"webkitIsFullScreen",
		"webkitDisplayingFullscreen",
		"mozFullScreen",
		"msFullscreenElement",
	].find((m) => (document2 && m in document2) || (targetRef.value && m in targetRef.value));
};
/** @line 4146 */
() => {
	if (fullscreenEnabled.value) {
		if (document2 && document2[fullscreenEnabled.value] != null)
			return document2[fullscreenEnabled.value];
		else {
			const target2 = targetRef.value;
			if (
				(target2 === null || target2 === void 0 ? void 0 : target2[fullscreenEnabled.value]) != null
			)
				return Boolean(target2[fullscreenEnabled.value]);
		}
	}
	return false;
};
/** @line 4146 */
() => {
	if (a.value) {
		if (n && n[a.value] != null) return n[a.value];
		{
			let v = o.value;
			if (v?.[a.value] != null) return !!v[a.value];
		}
	}
	return !1;
};
/** @line 4146 */
() => {
	if (o.value)
		if (n && null != n[o.value]) return n[o.value];
		else {
			let e = r.value;
			if ((null == e ? void 0 : e[o.value]) != null) return !!e[o.value];
		}
	return !1;
};
/** @line 4156 */
(async function exit() {
	if (!isSupported.value || !isFullscreen.value) return;
	if (exitMethod.value) {
		if ((document2 === null || document2 === void 0 ? void 0 : document2[exitMethod.value]) != null)
			await document2[exitMethod.value]();
		else {
			const target2 = targetRef.value;
			if ((target2 === null || target2 === void 0 ? void 0 : target2[exitMethod.value]) != null)
				await target2[exitMethod.value]();
		}
	}
	isFullscreen.value = false;
});
/** @line 4156 */
(async function p() {
	if (!(!u.value || !i.value)) {
		if (l.value)
			if (n?.[l.value] != null) await n[l.value]();
			else {
				let v = o.value;
				v?.[l.value] != null && (await v[l.value]());
			}
		i.value = !1;
	}
});
/** @line 4156 */
(async function f() {
	if (c.value && a.value) {
		if (u.value)
			if ((null == n ? void 0 : n[u.value]) != null) await n[u.value]();
			else {
				let e = r.value;
				(null == e ? void 0 : e[u.value]) != null && (await e[u.value]());
			}
		a.value = !1;
	}
});
/** @line 4167 */
(async function enter() {
	if (!isSupported.value || isFullscreen.value) return;
	if (isElementFullScreen()) await exit();
	const target2 = targetRef.value;
	if (
		requestMethod.value &&
		(target2 === null || target2 === void 0 ? void 0 : target2[requestMethod.value]) != null
	) {
		await target2[requestMethod.value]();
		isFullscreen.value = true;
	}
});
/** @line 4167 */
(async function h() {
	if (!u.value || i.value) return;
	d() && (await p());
	let v = o.value;
	s.value && v?.[s.value] != null && (await v[s.value](), (i.value = !0));
});
/** @line 4167 */
(async function d() {
	if (!c.value || a.value) return;
	v() && (await f());
	let e = r.value;
	i.value && (null == e ? void 0 : e[i.value]) != null && (await e[i.value](), (a.value = !0));
});
/** @line 4179 */
() => {
	let e = v();
	(!e || (e && s && (null == n ? void 0 : n[s]) === r.value)) && (a.value = e);
};
/** @line 4203 */
(function mapGamepadToXbox360Controller(gamepad) {
	return computed2(() => {
		if (gamepad.value)
			return {
				buttons: {
					a: gamepad.value.buttons[0],
					b: gamepad.value.buttons[1],
					x: gamepad.value.buttons[2],
					y: gamepad.value.buttons[3],
				},
				bumper: {
					left: gamepad.value.buttons[4],
					right: gamepad.value.buttons[5],
				},
				triggers: {
					left: gamepad.value.buttons[6],
					right: gamepad.value.buttons[7],
				},
				stick: {
					left: {
						horizontal: gamepad.value.axes[0],
						vertical: gamepad.value.axes[1],
						button: gamepad.value.buttons[10],
					},
					right: {
						horizontal: gamepad.value.axes[2],
						vertical: gamepad.value.axes[3],
						button: gamepad.value.buttons[11],
					},
				},
				dpad: {
					up: gamepad.value.buttons[12],
					down: gamepad.value.buttons[13],
					left: gamepad.value.buttons[14],
					right: gamepad.value.buttons[15],
				},
				back: gamepad.value.buttons[8],
				start: gamepad.value.buttons[9],
			};
		return null;
	});
});
/** @line 4203 */
(function hf(e) {
	return C(() =>
		e.value
			? {
					buttons: {
						a: e.value.buttons[0],
						b: e.value.buttons[1],
						x: e.value.buttons[2],
						y: e.value.buttons[3],
					},
					bumper: { left: e.value.buttons[4], right: e.value.buttons[5] },
					triggers: { left: e.value.buttons[6], right: e.value.buttons[7] },
					stick: {
						left: {
							horizontal: e.value.axes[0],
							vertical: e.value.axes[1],
							button: e.value.buttons[10],
						},
						right: {
							horizontal: e.value.axes[2],
							vertical: e.value.axes[3],
							button: e.value.buttons[11],
						},
					},
					dpad: {
						up: e.value.buttons[12],
						down: e.value.buttons[13],
						left: e.value.buttons[14],
						right: e.value.buttons[15],
					},
					back: e.value.buttons[8],
					start: e.value.buttons[9],
				}
			: null,
	);
});
/** @line 4204 */
() => {
	if (gamepad.value)
		return {
			buttons: {
				a: gamepad.value.buttons[0],
				b: gamepad.value.buttons[1],
				x: gamepad.value.buttons[2],
				y: gamepad.value.buttons[3],
			},
			bumper: {
				left: gamepad.value.buttons[4],
				right: gamepad.value.buttons[5],
			},
			triggers: {
				left: gamepad.value.buttons[6],
				right: gamepad.value.buttons[7],
			},
			stick: {
				left: {
					horizontal: gamepad.value.axes[0],
					vertical: gamepad.value.axes[1],
					button: gamepad.value.buttons[10],
				},
				right: {
					horizontal: gamepad.value.axes[2],
					vertical: gamepad.value.axes[3],
					button: gamepad.value.buttons[11],
				},
			},
			dpad: {
				up: gamepad.value.buttons[12],
				down: gamepad.value.buttons[13],
				left: gamepad.value.buttons[14],
				right: gamepad.value.buttons[15],
			},
			back: gamepad.value.buttons[8],
			start: gamepad.value.buttons[9],
		};
	return null;
};
/** @line 4204 */
() =>
	e.value
		? {
				buttons: {
					a: e.value.buttons[0],
					b: e.value.buttons[1],
					x: e.value.buttons[2],
					y: e.value.buttons[3],
				},
				bumper: { left: e.value.buttons[4], right: e.value.buttons[5] },
				triggers: { left: e.value.buttons[6], right: e.value.buttons[7] },
				stick: {
					left: {
						horizontal: e.value.axes[0],
						vertical: e.value.axes[1],
						button: e.value.buttons[10],
					},
					right: {
						horizontal: e.value.axes[2],
						vertical: e.value.axes[3],
						button: e.value.buttons[11],
					},
				},
				dpad: {
					up: e.value.buttons[12],
					down: e.value.buttons[13],
					left: e.value.buttons[14],
					right: e.value.buttons[15],
				},
				back: e.value.buttons[8],
				start: e.value.buttons[9],
			}
		: null;
/** @line 4245 */
(function useGamepad(options = {}) {
	const { navigator: navigator2 = defaultNavigator } = options;
	const isSupported = /* @__PURE__ */ useSupported(() => navigator2 && "getGamepads" in navigator2);
	const gamepads = ref([]);
	const onConnectedHook = createEventHook();
	const onDisconnectedHook = createEventHook();
	const stateFromGamepad = (gamepad) => {
		const hapticActuators = [];
		const vibrationActuator = "vibrationActuator" in gamepad ? gamepad.vibrationActuator : null;
		if (vibrationActuator) hapticActuators.push(vibrationActuator);
		if (gamepad.hapticActuators) hapticActuators.push(...gamepad.hapticActuators);
		return {
			id: gamepad.id,
			index: gamepad.index,
			connected: gamepad.connected,
			mapping: gamepad.mapping,
			timestamp: gamepad.timestamp,
			vibrationActuator: gamepad.vibrationActuator,
			hapticActuators,
			axes: gamepad.axes.map((axes) => axes),
			buttons: gamepad.buttons.map((button) => ({
				pressed: button.pressed,
				touched: button.touched,
				value: button.value,
			})),
		};
	};
	const updateGamepadState = () => {
		const _gamepads =
			(navigator2 === null || navigator2 === void 0 ? void 0 : navigator2.getGamepads()) || [];
		for (const gamepad of _gamepads) {
			if (!gamepad) continue;
			const index = gamepads.value.findIndex((x) => x.index === gamepad.index);
			if (index > -1) gamepads.value[index] = stateFromGamepad(gamepad);
		}
	};
	const { isActive, pause, resume } = useRafFn(updateGamepadState);
	const onGamepadConnected = (gamepad) => {
		if (!gamepads.value.some(({ index }) => index === gamepad.index)) {
			gamepads.value.push(stateFromGamepad(gamepad));
			onConnectedHook.trigger(gamepad.index);
		}
		resume();
	};
	const onGamepadDisconnected = (gamepad) => {
		gamepads.value = gamepads.value.filter((x) => x.index !== gamepad.index);
		onDisconnectedHook.trigger(gamepad.index);
	};
	const listenerOptions = { passive: true };
	useEventListener("gamepadconnected", (e) => onGamepadConnected(e.gamepad), listenerOptions);
	useEventListener("gamepaddisconnected", (e) => onGamepadDisconnected(e.gamepad), listenerOptions);
	tryOnMounted(() => {
		const _gamepads =
			(navigator2 === null || navigator2 === void 0 ? void 0 : navigator2.getGamepads()) || [];
		for (const gamepad of _gamepads)
			if (gamepad && gamepads.value[gamepad.index]) onGamepadConnected(gamepad);
	});
	pause();
	return {
		isSupported,
		onConnected: onConnectedHook.on,
		onDisconnected: onDisconnectedHook.on,
		gamepads,
		pause,
		resume,
		isActive,
	};
});
/** @line 4245 */
(function vf(e = {}) {
	let { navigator: t = be } = e,
		n = q(() => t && "getGamepads" in t),
		r = J([]),
		o = de(),
		i = de(),
		s = (h) => {
			let y = [],
				m = "vibrationActuator" in h ? h.vibrationActuator : null;
			return (
				m && y.push(m),
				h.hapticActuators && y.push(...h.hapticActuators),
				{
					id: h.id,
					index: h.index,
					connected: h.connected,
					mapping: h.mapping,
					timestamp: h.timestamp,
					vibrationActuator: h.vibrationActuator,
					hapticActuators: y,
					axes: h.axes.map((E) => E),
					buttons: h.buttons.map((E) => ({
						pressed: E.pressed,
						touched: E.touched,
						value: E.value,
					})),
				}
			);
		},
		l = () => {
			let h = t?.getGamepads() || [];
			for (let y of h) {
				if (!y) continue;
				let m = r.value.findIndex((E) => E.index === y.index);
				m > -1 && (r.value[m] = s(y));
			}
		},
		{ isActive: a, pause: c, resume: u } = ot(l),
		f = (h) => {
			(r.value.some(({ index: y }) => y === h.index) || (r.value.push(s(h)), o.trigger(h.index)),
				u());
		},
		d = (h) => {
			((r.value = r.value.filter((y) => y.index !== h.index)), i.trigger(h.index));
		},
		p = { passive: !0 };
	return (
		A("gamepadconnected", (h) => f(h.gamepad), p),
		A("gamepaddisconnected", (h) => d(h.gamepad), p),
		le(() => {
			let h = t?.getGamepads() || [];
			for (let y of h) y && r.value[y.index] && f(y);
		}),
		c(),
		{
			isSupported: n,
			onConnected: o.on,
			onDisconnected: i.on,
			gamepads: r,
			pause: c,
			resume: u,
			isActive: a,
		}
	);
});
/** @line 4245 */
(function iT(e = {}) {
	let { navigator: t = rF } = e,
		n = rB(() => t && "getGamepads" in t),
		l = e0([]),
		r = nD(),
		a = nD(),
		i = (e) => {
			let t = [],
				n = "vibrationActuator" in e ? e.vibrationActuator : null;
			return (
				n && t.push(n),
				e.hapticActuators && t.push(...e.hapticActuators),
				{
					id: e.id,
					index: e.index,
					connected: e.connected,
					mapping: e.mapping,
					timestamp: e.timestamp,
					vibrationActuator: e.vibrationActuator,
					hapticActuators: t,
					axes: e.axes.map((e) => e),
					buttons: e.buttons.map((e) => ({
						pressed: e.pressed,
						touched: e.touched,
						value: e.value,
					})),
				}
			);
		},
		{
			isActive: u,
			pause: o,
			resume: s,
		} = rZ(() => {
			for (let e of (null == t ? void 0 : t.getGamepads()) || []) {
				if (!e) continue;
				let t = l.value.findIndex((t) => t.index === e.index);
				t > -1 && (l.value[t] = i(e));
			}
		}),
		c = (e) => {
			(l.value.some(({ index: t }) => t === e.index) || (l.value.push(i(e)), r.trigger(e.index)),
				s());
		},
		v = { passive: !0 };
	return (
		rN("gamepadconnected", (e) => c(e.gamepad), v),
		rN(
			"gamepaddisconnected",
			(e) => {
				var t;
				((t = e.gamepad),
					(l.value = l.value.filter((e) => e.index !== t.index)),
					a.trigger(t.index));
			},
			v,
		),
		lV(() => {
			for (let e of (null == t ? void 0 : t.getGamepads()) || []) e && l.value[e.index] && c(e);
		}),
		o(),
		{
			isSupported: n,
			onConnected: r.on,
			onDisconnected: a.on,
			gamepads: l,
			pause: o,
			resume: s,
			isActive: u,
		}
	);
});
/** @line 4245 */
(e) => {
	var t;
	((t = e.gamepad), (l.value = l.value.filter((e) => e.index !== t.index)), a.trigger(t.index));
};
/** @line 4251 */
(gamepad) => {
	const hapticActuators = [];
	const vibrationActuator = "vibrationActuator" in gamepad ? gamepad.vibrationActuator : null;
	if (vibrationActuator) hapticActuators.push(vibrationActuator);
	if (gamepad.hapticActuators) hapticActuators.push(...gamepad.hapticActuators);
	return {
		id: gamepad.id,
		index: gamepad.index,
		connected: gamepad.connected,
		mapping: gamepad.mapping,
		timestamp: gamepad.timestamp,
		vibrationActuator: gamepad.vibrationActuator,
		hapticActuators,
		axes: gamepad.axes.map((axes) => axes),
		buttons: gamepad.buttons.map((button) => ({
			pressed: button.pressed,
			touched: button.touched,
			value: button.value,
		})),
	};
};
/** @line 4251 */
(h) => {
	let y = [],
		m = "vibrationActuator" in h ? h.vibrationActuator : null;
	return (
		m && y.push(m),
		h.hapticActuators && y.push(...h.hapticActuators),
		{
			id: h.id,
			index: h.index,
			connected: h.connected,
			mapping: h.mapping,
			timestamp: h.timestamp,
			vibrationActuator: h.vibrationActuator,
			hapticActuators: y,
			axes: h.axes.map((E) => E),
			buttons: h.buttons.map((E) => ({ pressed: E.pressed, touched: E.touched, value: E.value })),
		}
	);
};
/** @line 4272 */
() => {
	const _gamepads =
		(navigator2 === null || navigator2 === void 0 ? void 0 : navigator2.getGamepads()) || [];
	for (const gamepad of _gamepads) {
		if (!gamepad) continue;
		const index = gamepads.value.findIndex((x) => x.index === gamepad.index);
		if (index > -1) gamepads.value[index] = stateFromGamepad(gamepad);
	}
};
/** @line 4272 */
() => {
	let h = t?.getGamepads() || [];
	for (let y of h) {
		if (!y) continue;
		let m = r.value.findIndex((E) => E.index === y.index);
		m > -1 && (r.value[m] = s(y));
	}
};
/** @line 4272 */
() => {
	for (let e of (null == t ? void 0 : t.getGamepads()) || []) {
		if (!e) continue;
		let t = l.value.findIndex((t) => t.index === e.index);
		t > -1 && (l.value[t] = i(e));
	}
};
/** @line 4281 */
(gamepad) => {
	if (!gamepads.value.some(({ index }) => index === gamepad.index)) {
		gamepads.value.push(stateFromGamepad(gamepad));
		onConnectedHook.trigger(gamepad.index);
	}
	resume();
};
/** @line 4281 */
(h) => {
	(r.value.some(({ index: y }) => y === h.index) || (r.value.push(s(h)), o.trigger(h.index)), u());
};
/** @line 4295 */
() => {
	const _gamepads =
		(navigator2 === null || navigator2 === void 0 ? void 0 : navigator2.getGamepads()) || [];
	for (const gamepad of _gamepads)
		if (gamepad && gamepads.value[gamepad.index]) onGamepadConnected(gamepad);
};
/** @line 4295 */
() => {
	let h = t?.getGamepads() || [];
	for (let y of h) y && r.value[y.index] && f(y);
};
/** @line 4295 */
() => {
	for (let e of (null == t ? void 0 : t.getGamepads()) || []) e && l.value[e.index] && c(e);
};
/** @line 4317 */
(function useGeolocation(options = {}) {
	const {
		enableHighAccuracy = true,
		maximumAge = 3e4,
		timeout = 27e3,
		navigator: navigator2 = defaultNavigator,
		immediate = true,
	} = options;
	const isSupported = /* @__PURE__ */ useSupported(() => navigator2 && "geolocation" in navigator2);
	const locatedAt = shallowRef(null);
	const error = shallowRef(null);
	const coords = shallowRef({
		accuracy: 0,
		latitude: Number.POSITIVE_INFINITY,
		longitude: Number.POSITIVE_INFINITY,
		altitude: null,
		altitudeAccuracy: null,
		heading: null,
		speed: null,
	});
	function updatePosition(position) {
		locatedAt.value = position.timestamp;
		coords.value = position.coords;
		error.value = null;
	}
	let watcher;
	function resume() {
		if (isSupported.value)
			watcher = navigator2.geolocation.watchPosition(updatePosition, (err) => (error.value = err), {
				enableHighAccuracy,
				maximumAge,
				timeout,
			});
	}
	if (immediate) resume();
	function pause() {
		if (watcher && navigator2) navigator2.geolocation.clearWatch(watcher);
	}
	tryOnScopeDispose(() => {
		pause();
	});
	return {
		isSupported,
		coords,
		locatedAt,
		error,
		resume,
		pause,
	};
});
/** @line 4317 */
(function mf(e = {}) {
	let {
			enableHighAccuracy: t = !0,
			maximumAge: n = 3e4,
			timeout: r = 27e3,
			navigator: o = be,
			immediate: i = !0,
		} = e,
		s = q(() => o && "geolocation" in o),
		l = b(null),
		a = b(null),
		c = b({
			accuracy: 0,
			latitude: Number.POSITIVE_INFINITY,
			longitude: Number.POSITIVE_INFINITY,
			altitude: null,
			altitudeAccuracy: null,
			heading: null,
			speed: null,
		});
	function u(h) {
		((l.value = h.timestamp), (c.value = h.coords), (a.value = null));
	}
	let f;
	function d() {
		s.value &&
			(f = o.geolocation.watchPosition(u, (h) => (a.value = h), {
				enableHighAccuracy: t,
				maximumAge: n,
				timeout: r,
			}));
	}
	i && d();
	function p() {
		f && o && o.geolocation.clearWatch(f);
	}
	return (
		K(() => {
			p();
		}),
		{ isSupported: s, coords: c, locatedAt: l, error: a, resume: d, pause: p }
	);
});
/** @line 4317 */
(function iO(e = {}) {
	let t,
		{
			enableHighAccuracy: n = !0,
			maximumAge: l = 3e4,
			timeout: r = 27e3,
			navigator: a = rF,
			immediate: i = !0,
		} = e,
		u = rB(() => a && "geolocation" in a),
		o = e1(null),
		s = e1(null),
		c = e1({
			accuracy: 0,
			latitude: 1 / 0,
			longitude: 1 / 0,
			altitude: null,
			altitudeAccuracy: null,
			heading: null,
			speed: null,
		});
	function v(e) {
		((o.value = e.timestamp), (c.value = e.coords), (s.value = null));
	}
	function f() {
		u.value &&
			(t = a.geolocation.watchPosition(v, (e) => (s.value = e), {
				enableHighAccuracy: n,
				maximumAge: l,
				timeout: r,
			}));
	}
	function d() {
		t && a && a.geolocation.clearWatch(t);
	}
	return (
		i && f(),
		nP(() => {
			d();
		}),
		{ isSupported: u, coords: c, locatedAt: o, error: s, resume: f, pause: d }
	);
});
/** @line 4337 */
(function resume() {
	if (isSupported.value)
		watcher = navigator2.geolocation.watchPosition(updatePosition, (err) => (error.value = err), {
			enableHighAccuracy,
			maximumAge,
			timeout,
		});
});
/** @line 4337 */
(function d() {
	s.value &&
		(f = o.geolocation.watchPosition(u, (h) => (a.value = h), {
			enableHighAccuracy: t,
			maximumAge: n,
			timeout: r,
		}));
});
/** @line 4377 */
(function useIdle(timeout = oneMinute, options = {}) {
	const {
		initialState = false,
		listenForVisibilityChange = true,
		events: events2 = defaultEvents$1,
		window: window2 = defaultWindow,
		eventFilter = throttleFilter(50),
	} = options;
	const idle = shallowRef(initialState);
	const lastActive = shallowRef(timestamp());
	const isPending = shallowRef(false);
	let timer;
	const reset = (resetLastActive = false) => {
		if (resetLastActive) lastActive.value = timestamp();
		idle.value = false;
		clearTimeout(timer);
		timer = setTimeout(() => (idle.value = true), timeout);
	};
	const onEvent = createFilterWrapper(eventFilter, () => reset(true));
	if (window2) {
		const document2 = window2.document;
		const listenerOptions = { passive: true };
		for (const event of events2)
			useEventListener(
				window2,
				event,
				() => {
					if (!isPending.value) return;
					onEvent();
				},
				listenerOptions,
			);
		if (listenForVisibilityChange)
			useEventListener(
				document2,
				"visibilitychange",
				() => {
					if (document2.hidden || !isPending.value) return;
					onEvent();
				},
				listenerOptions,
			);
		start();
	}
	function start() {
		if (isPending.value) return;
		isPending.value = true;
		if (!initialState) reset();
	}
	function stop2() {
		idle.value = initialState;
		clearTimeout(timer);
		isPending.value = false;
	}
	return {
		idle,
		lastActive,
		reset,
		stop: stop2,
		start,
		isPending: shallowReadonly(isPending),
	};
});
/** @line 4377 */
(function _f(e = yf, t = {}) {
	let {
			initialState: n = !1,
			listenForVisibilityChange: r = !0,
			events: o = gf,
			window: i = $,
			eventFilter: s = It(50),
		} = t,
		l = b(n),
		a = b(tt()),
		c = b(!1),
		u,
		f = (y = !1) => {
			(y && (a.value = tt()),
				(l.value = !1),
				clearTimeout(u),
				(u = setTimeout(() => (l.value = !0), e)));
		},
		d = nt(s, () => f(!0));
	if (i) {
		let y = i.document,
			m = { passive: !0 };
		for (let E of o)
			A(
				i,
				E,
				() => {
					c.value && d();
				},
				m,
			);
		(r &&
			A(
				y,
				"visibilitychange",
				() => {
					y.hidden || !c.value || d();
				},
				m,
			),
			p());
	}
	function p() {
		c.value || ((c.value = !0), n || f());
	}
	function h() {
		((l.value = n), clearTimeout(u), (c.value = !1));
	}
	return { idle: l, lastActive: a, reset: f, stop: h, start: p, isPending: U(c) };
});
/** @line 4377 */
(function iP(e = 6e4, t = {}) {
	let n,
		{
			initialState: l = !1,
			listenForVisibilityChange: r = !0,
			events: a = iA,
			window: i = rR,
			eventFilter: u = n1(50),
		} = t,
		o = e1(l),
		s = e1(nV()),
		c = e1(!1),
		v = (t = !1) => {
			(t && (s.value = nV()),
				(o.value = !1),
				clearTimeout(n),
				(n = setTimeout(() => (o.value = !0), e)));
		},
		f = nQ(u, () => v(!0));
	if (i) {
		let e = i.document,
			t = { passive: !0 };
		for (let e of a)
			rN(
				i,
				e,
				() => {
					c.value && f();
				},
				t,
			);
		(r &&
			rN(
				e,
				"visibilitychange",
				() => {
					!e.hidden && c.value && f();
				},
				t,
			),
			d());
	}
	function d() {
		!c.value && ((c.value = !0), l || v());
	}
	return {
		idle: o,
		lastActive: s,
		reset: v,
		stop: function () {
			((o.value = l), clearTimeout(n), (c.value = !1));
		},
		start: d,
		isPending: eH(c),
	};
});
/** @line 4383 */
(resetLastActive = false) => {
	if (resetLastActive) lastActive.value = timestamp();
	idle.value = false;
	clearTimeout(timer);
	timer = setTimeout(() => (idle.value = true), timeout);
};
/** @line 4383 */
(y = !1) => {
	(y && (a.value = tt()),
		(l.value = !1),
		clearTimeout(u),
		(u = setTimeout(() => (l.value = !0), e)));
};
/** @line 4423 */
(async function loadImage(options) {
	return new Promise((resolve, reject) => {
		const img = new Image();
		const {
			src,
			srcset,
			sizes,
			class: clazz,
			loading,
			crossorigin,
			referrerPolicy,
			width,
			height,
			decoding,
			fetchPriority,
			ismap,
			usemap,
		} = options;
		img.src = src;
		if (srcset != null) img.srcset = srcset;
		if (sizes != null) img.sizes = sizes;
		if (clazz != null) img.className = clazz;
		if (loading != null) img.loading = loading;
		if (crossorigin != null) img.crossOrigin = crossorigin;
		if (referrerPolicy != null) img.referrerPolicy = referrerPolicy;
		if (width != null) img.width = width;
		if (height != null) img.height = height;
		if (decoding != null) img.decoding = decoding;
		if (fetchPriority != null) img.fetchPriority = fetchPriority;
		if (ismap != null) img.isMap = ismap;
		if (usemap != null) img.useMap = usemap;
		img.onload = () => resolve(img);
		img.onerror = reject;
	});
});
/** @line 4423 */
(async function Ef(e) {
	return new Promise((t, n) => {
		let r = new Image(),
			{
				src: o,
				srcset: i,
				sizes: s,
				class: l,
				loading: a,
				crossorigin: c,
				referrerPolicy: u,
				width: f,
				height: d,
				decoding: p,
				fetchPriority: h,
				ismap: y,
				usemap: m,
			} = e;
		((r.src = o),
			i != null && (r.srcset = i),
			s != null && (r.sizes = s),
			l != null && (r.className = l),
			a != null && (r.loading = a),
			c != null && (r.crossOrigin = c),
			u != null && (r.referrerPolicy = u),
			f != null && (r.width = f),
			d != null && (r.height = d),
			p != null && (r.decoding = p),
			h != null && (r.fetchPriority = h),
			y != null && (r.isMap = y),
			m != null && (r.useMap = m),
			(r.onload = () => t(r)),
			(r.onerror = n));
	});
});
/** @line 4423 */
(async function (e) {
	return new Promise((t, n) => {
		let l = new Image(),
			{
				src: r,
				srcset: a,
				sizes: i,
				class: u,
				loading: o,
				crossorigin: s,
				referrerPolicy: c,
				width: v,
				height: f,
				decoding: d,
				fetchPriority: p,
				ismap: h,
				usemap: m,
			} = e;
		((l.src = r),
			null != a && (l.srcset = a),
			null != i && (l.sizes = i),
			null != u && (l.className = u),
			null != o && (l.loading = o),
			null != s && (l.crossOrigin = s),
			null != c && (l.referrerPolicy = c),
			null != v && (l.width = v),
			null != f && (l.height = f),
			null != d && (l.decoding = d),
			null != p && (l.fetchPriority = p),
			null != h && (l.isMap = h),
			null != m && (l.useMap = m),
			(l.onload = () => t(l)),
			(l.onerror = n));
	});
});
/** @line 4424 */
(resolve, reject) => {
	const img = new Image();
	const {
		src,
		srcset,
		sizes,
		class: clazz,
		loading,
		crossorigin,
		referrerPolicy,
		width,
		height,
		decoding,
		fetchPriority,
		ismap,
		usemap,
	} = options;
	img.src = src;
	if (srcset != null) img.srcset = srcset;
	if (sizes != null) img.sizes = sizes;
	if (clazz != null) img.className = clazz;
	if (loading != null) img.loading = loading;
	if (crossorigin != null) img.crossOrigin = crossorigin;
	if (referrerPolicy != null) img.referrerPolicy = referrerPolicy;
	if (width != null) img.width = width;
	if (height != null) img.height = height;
	if (decoding != null) img.decoding = decoding;
	if (fetchPriority != null) img.fetchPriority = fetchPriority;
	if (ismap != null) img.isMap = ismap;
	if (usemap != null) img.useMap = usemap;
	img.onload = () => resolve(img);
	img.onerror = reject;
};
/** @line 4424 */
(t, n) => {
	let r = new Image(),
		{
			src: o,
			srcset: i,
			sizes: s,
			class: l,
			loading: a,
			crossorigin: c,
			referrerPolicy: u,
			width: f,
			height: d,
			decoding: p,
			fetchPriority: h,
			ismap: y,
			usemap: m,
		} = e;
	((r.src = o),
		i != null && (r.srcset = i),
		s != null && (r.sizes = s),
		l != null && (r.className = l),
		a != null && (r.loading = a),
		c != null && (r.crossOrigin = c),
		u != null && (r.referrerPolicy = u),
		f != null && (r.width = f),
		d != null && (r.height = d),
		p != null && (r.decoding = p),
		h != null && (r.fetchPriority = h),
		y != null && (r.isMap = y),
		m != null && (r.useMap = m),
		(r.onload = () => t(r)),
		(r.onerror = n));
};
/** @line 4424 */
(t, n) => {
	let l = new Image(),
		{
			src: r,
			srcset: a,
			sizes: i,
			class: u,
			loading: o,
			crossorigin: s,
			referrerPolicy: c,
			width: v,
			height: f,
			decoding: d,
			fetchPriority: p,
			ismap: h,
			usemap: m,
		} = e;
	((l.src = r),
		null != a && (l.srcset = a),
		null != i && (l.sizes = i),
		null != u && (l.className = u),
		null != o && (l.loading = o),
		null != s && (l.crossOrigin = s),
		null != c && (l.referrerPolicy = c),
		null != v && (l.width = v),
		null != f && (l.height = f),
		null != d && (l.decoding = d),
		null != p && (l.fetchPriority = p),
		null != h && (l.isMap = h),
		null != m && (l.useMap = m),
		(l.onload = () => t(l)),
		(l.onerror = n));
};
/** @line 4451 */
(function useImage(options, asyncStateOptions = {}) {
	const state = useAsyncState(() => loadImage(toValue(options)), void 0, {
		resetOnExecute: true,
		...asyncStateOptions,
	});
	watch2(
		() => toValue(options),
		() => state.execute(asyncStateOptions.delay),
		{ deep: true },
	);
	return state;
});
/** @line 4451 */
(function bf(e, t = {}) {
	let n = us(() => Ef(g(e)), void 0, { resetOnExecute: !0, ...t });
	return (
		M(
			() => g(e),
			() => n.execute(t.delay),
			{ deep: !0 },
		),
		n
	);
});
/** @line 4465 */
(function resolveElement(el) {
	if (typeof Window !== "undefined" && el instanceof Window) return el.document.documentElement;
	if (typeof Document !== "undefined" && el instanceof Document) return el.documentElement;
	return el;
});
/** @line 4465 */
(function ur(e) {
	return typeof Window < "u" && e instanceof Window
		? e.document.documentElement
		: typeof Document < "u" && e instanceof Document
			? e.documentElement
			: e;
});
/** @line 4465 */
(function iC(e) {
	return "u" > typeof Window && e instanceof Window
		? e.document.documentElement
		: "u" > typeof Document && e instanceof Document
			? e.documentElement
			: e;
});
/** @line 4485 */
(function useScroll(element, options = {}) {
	const {
		throttle = 0,
		idle = 200,
		onStop = noop,
		onScroll = noop,
		offset = {
			left: 0,
			right: 0,
			top: 0,
			bottom: 0,
		},
		observe: _observe = { mutation: false },
		eventListenerOptions = {
			capture: false,
			passive: true,
		},
		behavior = "auto",
		window: window2 = defaultWindow,
		onError = (e) => {
			console.error(e);
		},
	} = options;
	const observe = typeof _observe === "boolean" ? { mutation: _observe } : _observe;
	const internalX = shallowRef(0);
	const internalY = shallowRef(0);
	const x = computed2({
		get() {
			return internalX.value;
		},
		set(x2) {
			scrollTo(x2, void 0);
		},
	});
	const y = computed2({
		get() {
			return internalY.value;
		},
		set(y2) {
			scrollTo(void 0, y2);
		},
	});
	function scrollTo(_x, _y) {
		var _ref, _toValue, _toValue2, _document;
		if (!window2) return;
		const _element = toValue(element);
		if (!_element) return;
		(_ref = _element instanceof Document ? window2.document.body : _element) === null ||
			_ref === void 0 ||
			_ref.scrollTo({
				top: (_toValue = toValue(_y)) !== null && _toValue !== void 0 ? _toValue : y.value,
				left: (_toValue2 = toValue(_x)) !== null && _toValue2 !== void 0 ? _toValue2 : x.value,
				behavior: toValue(behavior),
			});
		const scrollContainer =
			(_element === null ||
			_element === void 0 ||
			(_document = _element.document) === null ||
			_document === void 0
				? void 0
				: _document.documentElement) ||
			(_element === null || _element === void 0 ? void 0 : _element.documentElement) ||
			_element;
		if (x != null) internalX.value = scrollContainer.scrollLeft;
		if (y != null) internalY.value = scrollContainer.scrollTop;
	}
	const isScrolling = shallowRef(false);
	const arrivedState = reactive({
		left: true,
		right: false,
		top: true,
		bottom: false,
	});
	const directions = reactive({
		left: false,
		right: false,
		top: false,
		bottom: false,
	});
	const onScrollEnd = (e) => {
		if (!isScrolling.value) return;
		isScrolling.value = false;
		directions.left = false;
		directions.right = false;
		directions.top = false;
		directions.bottom = false;
		onStop(e);
	};
	const onScrollEndDebounced = useDebounceFn(onScrollEnd, throttle + idle);
	const setArrivedState = (target) => {
		var _document2;
		if (!window2) return;
		const el =
			(target === null ||
			target === void 0 ||
			(_document2 = target.document) === null ||
			_document2 === void 0
				? void 0
				: _document2.documentElement) ||
			(target === null || target === void 0 ? void 0 : target.documentElement) ||
			unrefElement(target);
		const { display, flexDirection, direction } = window2.getComputedStyle(el);
		const directionMultipler = direction === "rtl" ? -1 : 1;
		const scrollLeft = el.scrollLeft;
		directions.left = scrollLeft < internalX.value;
		directions.right = scrollLeft > internalX.value;
		const left = Math.abs(scrollLeft * directionMultipler) <= (offset.left || 0);
		const right =
			Math.abs(scrollLeft * directionMultipler) + el.clientWidth >=
			el.scrollWidth - (offset.right || 0) - ARRIVED_STATE_THRESHOLD_PIXELS;
		if (display === "flex" && flexDirection === "row-reverse") {
			arrivedState.left = right;
			arrivedState.right = left;
		} else {
			arrivedState.left = left;
			arrivedState.right = right;
		}
		internalX.value = scrollLeft;
		let scrollTop = el.scrollTop;
		if (target === window2.document && !scrollTop) scrollTop = window2.document.body.scrollTop;
		directions.top = scrollTop < internalY.value;
		directions.bottom = scrollTop > internalY.value;
		const top = Math.abs(scrollTop) <= (offset.top || 0);
		const bottom =
			Math.abs(scrollTop) + el.clientHeight >=
			el.scrollHeight - (offset.bottom || 0) - ARRIVED_STATE_THRESHOLD_PIXELS;
		if (display === "flex" && flexDirection === "column-reverse") {
			arrivedState.top = bottom;
			arrivedState.bottom = top;
		} else {
			arrivedState.top = top;
			arrivedState.bottom = bottom;
		}
		internalY.value = scrollTop;
	};
	const onScrollHandler = (e) => {
		var _documentElement;
		if (!window2) return;
		const eventTarget =
			(_documentElement = e.target.documentElement) !== null && _documentElement !== void 0
				? _documentElement
				: e.target;
		setArrivedState(eventTarget);
		isScrolling.value = true;
		onScrollEndDebounced(e);
		onScroll(e);
	};
	useEventListener(
		element,
		"scroll",
		throttle ? useThrottleFn(onScrollHandler, throttle, true, false) : onScrollHandler,
		eventListenerOptions,
	);
	tryOnMounted(() => {
		try {
			const _element = toValue(element);
			if (!_element) return;
			setArrivedState(_element);
		} catch (e) {
			onError(e);
		}
	});
	if (
		(observe === null || observe === void 0 ? void 0 : observe.mutation) &&
		element != null &&
		element !== window2 &&
		element !== document
	)
		useMutationObserver(
			element,
			() => {
				const _element = toValue(element);
				if (!_element) return;
				setArrivedState(_element);
			},
			{
				attributes: true,
				childList: true,
				subtree: true,
			},
		);
	useEventListener(element, "scrollend", onScrollEnd, eventListenerOptions);
	return {
		x,
		y,
		isScrolling,
		arrivedState,
		directions,
		measure() {
			const _element = toValue(element);
			if (window2 && _element) setArrivedState(_element);
		},
	};
});
/** @line 4485 */
(function Co(e, t = {}) {
	let {
			throttle: n = 0,
			idle: r = 200,
			onStop: o = X,
			onScroll: i = X,
			offset: s = { left: 0, right: 0, top: 0, bottom: 0 },
			observe: l = { mutation: !1 },
			eventListenerOptions: a = { capture: !1, passive: !0 },
			behavior: c = "auto",
			window: u = $,
			onError: f = (D) => {
				console.error(D);
			},
		} = t,
		d = typeof l == "boolean" ? { mutation: l } : l,
		p = b(0),
		h = b(0),
		y = C({
			get() {
				return p.value;
			},
			set(D) {
				E(D, void 0);
			},
		}),
		m = C({
			get() {
				return h.value;
			},
			set(D) {
				E(void 0, D);
			},
		});
	function E(D, V) {
		var k, T, R, P;
		if (!u) return;
		let F = g(e);
		if (!F) return;
		(k = F instanceof Document ? u.document.body : F) === null ||
			k === void 0 ||
			k.scrollTo({
				top: (T = g(V)) !== null && T !== void 0 ? T : m.value,
				left: (R = g(D)) !== null && R !== void 0 ? R : y.value,
				behavior: g(c),
			});
		let H =
			(F == null || (P = F.document) === null || P === void 0 ? void 0 : P.documentElement) ||
			F?.documentElement ||
			F;
		(y != null && (p.value = H.scrollLeft), m != null && (h.value = H.scrollTop));
	}
	let v = b(!1),
		_ = re({ left: !0, right: !1, top: !0, bottom: !1 }),
		O = re({ left: !1, right: !1, top: !1, bottom: !1 }),
		w = (D) => {
			v.value &&
				((v.value = !1), (O.left = !1), (O.right = !1), (O.top = !1), (O.bottom = !1), o(D));
		},
		x = ln(w, n + r),
		N = (D) => {
			var V;
			if (!u) return;
			let k =
					(D == null || (V = D.document) === null || V === void 0 ? void 0 : V.documentElement) ||
					D?.documentElement ||
					B(D),
				{ display: T, flexDirection: R, direction: P } = u.getComputedStyle(k),
				F = P === "rtl" ? -1 : 1,
				H = k.scrollLeft;
			((O.left = H < p.value), (O.right = H > p.value));
			let I = Math.abs(H * F) <= (s.left || 0),
				W = Math.abs(H * F) + k.clientWidth >= k.scrollWidth - (s.right || 0) - Gi;
			(T === "flex" && R === "row-reverse"
				? ((_.left = W), (_.right = I))
				: ((_.left = I), (_.right = W)),
				(p.value = H));
			let ae = k.scrollTop;
			(D === u.document && !ae && (ae = u.document.body.scrollTop),
				(O.top = ae < h.value),
				(O.bottom = ae > h.value));
			let ie = Math.abs(ae) <= (s.top || 0),
				L = Math.abs(ae) + k.clientHeight >= k.scrollHeight - (s.bottom || 0) - Gi;
			(T === "flex" && R === "column-reverse"
				? ((_.top = L), (_.bottom = ie))
				: ((_.top = ie), (_.bottom = L)),
				(h.value = ae));
		},
		S = (D) => {
			var V;
			if (!u) return;
			let k = (V = D.target.documentElement) !== null && V !== void 0 ? V : D.target;
			(N(k), (v.value = !0), x(D), i(D));
		};
	return (
		A(e, "scroll", n ? er(S, n, !0, !1) : S, a),
		le(() => {
			try {
				let D = g(e);
				if (!D) return;
				N(D);
			} catch (D) {
				f(D);
			}
		}),
		d?.mutation &&
			e != null &&
			e !== u &&
			e !== document &&
			Ke(
				e,
				() => {
					let D = g(e);
					D && N(D);
				},
				{ attributes: !0, childList: !0, subtree: !0 },
			),
		A(e, "scrollend", w, a),
		{
			x: y,
			y: m,
			isScrolling: v,
			arrivedState: _,
			directions: O,
			measure() {
				let D = g(e);
				u && D && N(D);
			},
		}
	);
});
/** @line 4485 */
(function iR(e, t = {}) {
	let {
			throttle: n = 0,
			idle: l = 200,
			onStop: r = nY,
			onScroll: a = nY,
			offset: i = { left: 0, right: 0, top: 0, bottom: 0 },
			observe: u = { mutation: !1 },
			eventListenerOptions: o = { capture: !1, passive: !0 },
			behavior: s = "auto",
			window: c = rR,
			onError: v = (e) => {
				console.error(e);
			},
		} = t,
		f = "boolean" == typeof u ? { mutation: u } : u,
		d = e1(0),
		p = e1(0),
		h = t3({
			get: () => d.value,
			set(e) {
				g(e, void 0);
			},
		}),
		m = t3({
			get: () => p.value,
			set(e) {
				g(void 0, e);
			},
		});
	function g(t, n) {
		var l, r, a, i;
		if (!c) return;
		let u = e4(e);
		if (!u) return;
		null == (l = u instanceof Document ? c.document.body : u) ||
			l.scrollTo({
				top: null != (r = e4(n)) ? r : m.value,
				left: null != (a = e4(t)) ? a : h.value,
				behavior: e4(s),
			});
		let o =
			(null == u || null == (i = u.document) ? void 0 : i.documentElement) ||
			(null == u ? void 0 : u.documentElement) ||
			u;
		(null != h && (d.value = o.scrollLeft), null != m && (p.value = o.scrollTop));
	}
	let y = e1(!1),
		w = eB({ left: !0, right: !1, top: !0, bottom: !1 }),
		b = eB({ left: !1, right: !1, top: !1, bottom: !1 }),
		S = (e) => {
			y.value &&
				((y.value = !1), (b.left = !1), (b.right = !1), (b.top = !1), (b.bottom = !1), r(e));
		},
		x = lk(S, n + l),
		_ = (e) => {
			var t;
			if (!c) return;
			let n =
					(null == e || null == (t = e.document) ? void 0 : t.documentElement) ||
					(null == e ? void 0 : e.documentElement) ||
					rj(e),
				{ display: l, flexDirection: r, direction: a } = c.getComputedStyle(n),
				u = "rtl" === a ? -1 : 1,
				o = n.scrollLeft;
			((b.left = o < d.value), (b.right = o > d.value));
			let s = Math.abs(o * u) <= (i.left || 0),
				v = Math.abs(o * u) + n.clientWidth >= n.scrollWidth - (i.right || 0) - 1;
			("flex" === l && "row-reverse" === r
				? ((w.left = v), (w.right = s))
				: ((w.left = s), (w.right = v)),
				(d.value = o));
			let f = n.scrollTop;
			(e !== c.document || f || (f = c.document.body.scrollTop),
				(b.top = f < p.value),
				(b.bottom = f > p.value));
			let h = Math.abs(f) <= (i.top || 0),
				m = Math.abs(f) + n.clientHeight >= n.scrollHeight - (i.bottom || 0) - 1;
			("flex" === l && "column-reverse" === r
				? ((w.top = m), (w.bottom = h))
				: ((w.top = h), (w.bottom = m)),
				(p.value = f));
		},
		k = (e) => {
			var t;
			c && (_(null != (t = e.target.documentElement) ? t : e.target), (y.value = !0), x(e), a(e));
		};
	return (
		rN(e, "scroll", n ? lD(k, n, !0, !1) : k, o),
		lV(() => {
			try {
				let t = e4(e);
				if (!t) return;
				_(t);
			} catch (e) {
				v(e);
			}
		}),
		(null == f ? void 0 : f.mutation) &&
			null != e &&
			e !== c &&
			e !== document &&
			rz(
				e,
				() => {
					let t = e4(e);
					t && _(t);
				},
				{ attributes: !0, childList: !0, subtree: !0 },
			),
		rN(e, "scrollend", S, o),
		{
			x: h,
			y: m,
			isScrolling: y,
			arrivedState: w,
			directions: b,
			measure() {
				let t = e4(e);
				c && t && _(t);
			},
		}
	);
});
/** @line 4516 */
(function scrollTo(_x, _y) {
	var _ref, _toValue, _toValue2, _document;
	if (!window2) return;
	const _element = toValue(element);
	if (!_element) return;
	(_ref = _element instanceof Document ? window2.document.body : _element) === null ||
		_ref === void 0 ||
		_ref.scrollTo({
			top: (_toValue = toValue(_y)) !== null && _toValue !== void 0 ? _toValue : y.value,
			left: (_toValue2 = toValue(_x)) !== null && _toValue2 !== void 0 ? _toValue2 : x.value,
			behavior: toValue(behavior),
		});
	const scrollContainer =
		(_element === null ||
		_element === void 0 ||
		(_document = _element.document) === null ||
		_document === void 0
			? void 0
			: _document.documentElement) ||
		(_element === null || _element === void 0 ? void 0 : _element.documentElement) ||
		_element;
	if (x != null) internalX.value = scrollContainer.scrollLeft;
	if (y != null) internalY.value = scrollContainer.scrollTop;
});
/** @line 4516 */
(function E(D, V) {
	var k, T, R, P;
	if (!u) return;
	let F = g(e);
	if (!F) return;
	(k = F instanceof Document ? u.document.body : F) === null ||
		k === void 0 ||
		k.scrollTo({
			top: (T = g(V)) !== null && T !== void 0 ? T : m.value,
			left: (R = g(D)) !== null && R !== void 0 ? R : y.value,
			behavior: g(c),
		});
	let H =
		(F == null || (P = F.document) === null || P === void 0 ? void 0 : P.documentElement) ||
		F?.documentElement ||
		F;
	(y != null && (p.value = H.scrollLeft), m != null && (h.value = H.scrollTop));
});
/** @line 4516 */
(function g(t, n) {
	var l, r, a, i;
	if (!c) return;
	let u = e4(e);
	if (!u) return;
	null == (l = u instanceof Document ? c.document.body : u) ||
		l.scrollTo({
			top: null != (r = e4(n)) ? r : m.value,
			left: null != (a = e4(t)) ? a : h.value,
			behavior: e4(s),
		});
	let o =
		(null == u || null == (i = u.document) ? void 0 : i.documentElement) ||
		(null == u ? void 0 : u.documentElement) ||
		u;
	(null != h && (d.value = o.scrollLeft), null != m && (p.value = o.scrollTop));
});
/** @line 4543 */
(e) => {
	if (!isScrolling.value) return;
	isScrolling.value = false;
	directions.left = false;
	directions.right = false;
	directions.top = false;
	directions.bottom = false;
	onStop(e);
};
/** @line 4543 */
(D) => {
	v.value && ((v.value = !1), (O.left = !1), (O.right = !1), (O.top = !1), (O.bottom = !1), o(D));
};
/** @line 4553 */
(target) => {
	var _document2;
	if (!window2) return;
	const el =
		(target === null ||
		target === void 0 ||
		(_document2 = target.document) === null ||
		_document2 === void 0
			? void 0
			: _document2.documentElement) ||
		(target === null || target === void 0 ? void 0 : target.documentElement) ||
		unrefElement(target);
	const { display, flexDirection, direction } = window2.getComputedStyle(el);
	const directionMultipler = direction === "rtl" ? -1 : 1;
	const scrollLeft = el.scrollLeft;
	directions.left = scrollLeft < internalX.value;
	directions.right = scrollLeft > internalX.value;
	const left = Math.abs(scrollLeft * directionMultipler) <= (offset.left || 0);
	const right =
		Math.abs(scrollLeft * directionMultipler) + el.clientWidth >=
		el.scrollWidth - (offset.right || 0) - ARRIVED_STATE_THRESHOLD_PIXELS;
	if (display === "flex" && flexDirection === "row-reverse") {
		arrivedState.left = right;
		arrivedState.right = left;
	} else {
		arrivedState.left = left;
		arrivedState.right = right;
	}
	internalX.value = scrollLeft;
	let scrollTop = el.scrollTop;
	if (target === window2.document && !scrollTop) scrollTop = window2.document.body.scrollTop;
	directions.top = scrollTop < internalY.value;
	directions.bottom = scrollTop > internalY.value;
	const top = Math.abs(scrollTop) <= (offset.top || 0);
	const bottom =
		Math.abs(scrollTop) + el.clientHeight >=
		el.scrollHeight - (offset.bottom || 0) - ARRIVED_STATE_THRESHOLD_PIXELS;
	if (display === "flex" && flexDirection === "column-reverse") {
		arrivedState.top = bottom;
		arrivedState.bottom = top;
	} else {
		arrivedState.top = top;
		arrivedState.bottom = bottom;
	}
	internalY.value = scrollTop;
};
/** @line 4553 */
(D) => {
	var V;
	if (!u) return;
	let k =
			(D == null || (V = D.document) === null || V === void 0 ? void 0 : V.documentElement) ||
			D?.documentElement ||
			B(D),
		{ display: T, flexDirection: R, direction: P } = u.getComputedStyle(k),
		F = P === "rtl" ? -1 : 1,
		H = k.scrollLeft;
	((O.left = H < p.value), (O.right = H > p.value));
	let I = Math.abs(H * F) <= (s.left || 0),
		W = Math.abs(H * F) + k.clientWidth >= k.scrollWidth - (s.right || 0) - Gi;
	(T === "flex" && R === "row-reverse"
		? ((_.left = W), (_.right = I))
		: ((_.left = I), (_.right = W)),
		(p.value = H));
	let ae = k.scrollTop;
	(D === u.document && !ae && (ae = u.document.body.scrollTop),
		(O.top = ae < h.value),
		(O.bottom = ae > h.value));
	let ie = Math.abs(ae) <= (s.top || 0),
		L = Math.abs(ae) + k.clientHeight >= k.scrollHeight - (s.bottom || 0) - Gi;
	(T === "flex" && R === "column-reverse"
		? ((_.top = L), (_.bottom = ie))
		: ((_.top = ie), (_.bottom = L)),
		(h.value = ae));
};
/** @line 4553 */
(e) => {
	var t;
	if (!c) return;
	let n =
			(null == e || null == (t = e.document) ? void 0 : t.documentElement) ||
			(null == e ? void 0 : e.documentElement) ||
			rj(e),
		{ display: l, flexDirection: r, direction: a } = c.getComputedStyle(n),
		u = "rtl" === a ? -1 : 1,
		o = n.scrollLeft;
	((b.left = o < d.value), (b.right = o > d.value));
	let s = Math.abs(o * u) <= (i.left || 0),
		v = Math.abs(o * u) + n.clientWidth >= n.scrollWidth - (i.right || 0) - 1;
	("flex" === l && "row-reverse" === r
		? ((w.left = v), (w.right = s))
		: ((w.left = s), (w.right = v)),
		(d.value = o));
	let f = n.scrollTop;
	(e !== c.document || f || (f = c.document.body.scrollTop),
		(b.top = f < p.value),
		(b.bottom = f > p.value));
	let h = Math.abs(f) <= (i.top || 0),
		m = Math.abs(f) + n.clientHeight >= n.scrollHeight - (i.bottom || 0) - 1;
	("flex" === l && "column-reverse" === r
		? ((w.top = m), (w.bottom = h))
		: ((w.top = h), (w.bottom = m)),
		(p.value = f));
};
/** @line 4591 */
(e) => {
	var _documentElement;
	if (!window2) return;
	const eventTarget =
		(_documentElement = e.target.documentElement) !== null && _documentElement !== void 0
			? _documentElement
			: e.target;
	setArrivedState(eventTarget);
	isScrolling.value = true;
	onScrollEndDebounced(e);
	onScroll(e);
};
/** @line 4591 */
(D) => {
	var V;
	if (!u) return;
	let k = (V = D.target.documentElement) !== null && V !== void 0 ? V : D.target;
	(N(k), (v.value = !0), x(D), i(D));
};
/** @line 4591 */
(e) => {
	var t;
	c && (_(null != (t = e.target.documentElement) ? t : e.target), (y.value = !0), x(e), a(e));
};
/** @line 4601 */
() => {
	try {
		const _element = toValue(element);
		if (!_element) return;
		setArrivedState(_element);
	} catch (e) {
		onError(e);
	}
};
/** @line 4638 */
(function useInfiniteScroll(element, onLoadMore, options = {}) {
	var _options$distance;
	const { direction = "bottom", interval = 100, canLoadMore = () => true } = options;
	const state = reactive(
		useScroll(element, {
			...options,
			offset: {
				[direction]:
					(_options$distance = options.distance) !== null && _options$distance !== void 0
						? _options$distance
						: 0,
				...options.offset,
			},
		}),
	);
	const promise = shallowRef();
	const isLoading = computed2(() => !!promise.value);
	const observedElement = computed2(() => {
		return resolveElement(toValue(element));
	});
	const isElementVisible = useElementVisibility(observedElement);
	const canLoad = computed2(() => {
		if (!observedElement.value) return false;
		return canLoadMore(observedElement.value);
	});
	function checkAndLoad() {
		state.measure();
		if (!observedElement.value || !isElementVisible.value || !canLoad.value || promise.value)
			return;
		const { scrollHeight, clientHeight, scrollWidth, clientWidth } = observedElement.value;
		const isNarrower =
			direction === "bottom" || direction === "top"
				? scrollHeight <= clientHeight
				: scrollWidth <= clientWidth;
		if (state.arrivedState[direction] || isNarrower)
			promise.value = Promise.all([
				onLoadMore(state),
				new Promise((resolve) => setTimeout(resolve, interval)),
			]).finally(() => {
				promise.value = null;
				nextTick(() => checkAndLoad());
			});
	}
	const stop2 = watch2(
		() => [state.arrivedState[direction], isElementVisible.value, canLoad.value],
		checkAndLoad,
		{
			immediate: true,
			flush: "post",
		},
	);
	tryOnUnmounted(stop2);
	return {
		isLoading,
		reset() {
			nextTick(() => checkAndLoad());
		},
	};
});
/** @line 4638 */
(function wf(e, t, n = {}) {
	var r;
	let { direction: o = "bottom", interval: i = 100, canLoadMore: s = () => !0 } = n,
		l = re(
			Co(e, {
				...n,
				offset: { [o]: (r = n.distance) !== null && r !== void 0 ? r : 0, ...n.offset },
			}),
		),
		a = b(),
		c = C(() => !!a.value),
		u = C(() => ur(g(e))),
		f = Ns(u),
		d = C(() => (u.value ? s(u.value) : !1));
	function p() {
		if ((l.measure(), !u.value || !f.value || !d.value || a.value)) return;
		let { scrollHeight: y, clientHeight: m, scrollWidth: E, clientWidth: v } = u.value,
			_ = o === "bottom" || o === "top" ? y <= m : E <= v;
		(l.arrivedState[o] || _) &&
			(a.value = Promise.all([t(l), new Promise((O) => setTimeout(O, i))]).finally(() => {
				((a.value = null), ve(() => p()));
			}));
	}
	let h = M(() => [l.arrivedState[o], f.value, d.value], p, { immediate: !0, flush: "post" });
	return (
		rr(h),
		{
			isLoading: c,
			reset() {
				ve(() => p());
			},
		}
	);
});
/** @line 4658 */
(function checkAndLoad() {
	state.measure();
	if (!observedElement.value || !isElementVisible.value || !canLoad.value || promise.value) return;
	const { scrollHeight, clientHeight, scrollWidth, clientWidth } = observedElement.value;
	const isNarrower =
		direction === "bottom" || direction === "top"
			? scrollHeight <= clientHeight
			: scrollWidth <= clientWidth;
	if (state.arrivedState[direction] || isNarrower)
		promise.value = Promise.all([
			onLoadMore(state),
			new Promise((resolve) => setTimeout(resolve, interval)),
		]).finally(() => {
			promise.value = null;
			nextTick(() => checkAndLoad());
		});
});
/** @line 4658 */
(function p() {
	if ((l.measure(), !u.value || !f.value || !d.value || a.value)) return;
	let { scrollHeight: y, clientHeight: m, scrollWidth: E, clientWidth: v } = u.value,
		_ = o === "bottom" || o === "top" ? y <= m : E <= v;
	(l.arrivedState[o] || _) &&
		(a.value = Promise.all([t(l), new Promise((O) => setTimeout(O, i))]).finally(() => {
			((a.value = null), ve(() => p()));
		}));
});
/** @line 4658 */
(function d() {
	if ((u.measure(), !c.value || !v.value || !f.value || o.value)) return;
	let { scrollHeight: e, clientHeight: n, scrollWidth: l, clientWidth: i } = c.value,
		s = "bottom" === r || "top" === r ? e <= n : l <= i;
	(u.arrivedState[r] || s) &&
		(o.value = Promise.all([t(u), new Promise((e) => setTimeout(e, a))]).finally(() => {
			((o.value = null), tm(() => d()));
		}));
});
/** @line 4692 */
(function useKeyModifier(modifier, options = {}) {
	const {
		events: events2 = defaultEvents,
		document: document2 = defaultDocument,
		initial = null,
	} = options;
	const state = shallowRef(initial);
	if (document2)
		events2.forEach((listenerEvent) => {
			useEventListener(
				document2,
				listenerEvent,
				(evt) => {
					if (typeof evt.getModifierState === "function")
						state.value = evt.getModifierState(modifier);
				},
				{ passive: true },
			);
		});
	return state;
});
/** @line 4692 */
(function Of(e, t = {}) {
	let { events: n = Nf, document: r = ge, initial: o = null } = t,
		i = b(o);
	return (
		r &&
			n.forEach((s) => {
				A(
					r,
					s,
					(l) => {
						typeof l.getModifierState == "function" && (i.value = l.getModifierState(e));
					},
					{ passive: !0 },
				);
			}),
		i
	);
});
/** @line 4692 */
(function iL(e, t = {}) {
	let { events: n = iF, document: l = rM, initial: r = null } = t,
		a = e1(r);
	return (
		l &&
			n.forEach((t) => {
				rN(
					l,
					t,
					(t) => {
						"function" == typeof t.getModifierState && (a.value = t.getModifierState(e));
					},
					{ passive: !0 },
				);
			}),
		a
	);
});
/** @line 4695 */
(listenerEvent) => {
	useEventListener(
		document2,
		listenerEvent,
		(evt) => {
			if (typeof evt.getModifierState === "function") state.value = evt.getModifierState(modifier);
		},
		{ passive: true },
	);
};
/** @line 4695 */
(s) => {
	A(
		r,
		s,
		(l) => {
			typeof l.getModifierState == "function" && (i.value = l.getModifierState(e));
		},
		{ passive: !0 },
	);
};
/** @line 4695 */
(t) => {
	rN(
		l,
		t,
		(t) => {
			"function" == typeof t.getModifierState && (a.value = t.getModifierState(e));
		},
		{ passive: !0 },
	);
};
/** @line 4708 */
(function cleanup(idPrefix, document2) {
	const map = getAnnouncerMap();
	const count = map.get(idPrefix) || 0;
	if (count <= 1) {
		const container = document2.getElementById(`${idPrefix}-container`);
		if (container) container.remove();
		map.delete(idPrefix);
	} else map.set(idPrefix, count - 1);
});
/** @line 4708 */
(function Sf(e, t) {
	let n = Ss(),
		r = n.get(e) || 0;
	if (r <= 1) {
		let o = t.getElementById(`${e}-container`);
		(o && o.remove(), n.delete(e));
	} else n.set(e, r - 1);
});
/** @line 4717 */
(function useLiveAnnouncer(options = {}) {
	const { idPrefix = "vueuse-live-announcer", window: window2 = defaultWindow } = options;
	const document2 = window2 === null || window2 === void 0 ? void 0 : window2.document;
	const timers = /* @__PURE__ */ new Map();
	if (window2 && document2) {
		const map = getAnnouncerMap();
		const count = map.get(idPrefix) || 0;
		map.set(idPrefix, count + 1);
		tryOnScopeDispose(() => {
			timers.forEach((timer) => window2.clearTimeout(timer));
			timers.clear();
			cleanup(idPrefix, document2);
		});
	}
	function ensureAnnouncer() {
		if (!document2) return;
		let container = document2.getElementById(`${idPrefix}-container`);
		if (!container) {
			container = document2.createElement("div");
			container.id = `${idPrefix}-container`;
			container.style.position = "absolute";
			container.style.width = "1px";
			container.style.height = "1px";
			container.style.padding = "0";
			container.style.margin = "-1px";
			container.style.overflow = "hidden";
			container.style.clip = "rect(0, 0, 0, 0)";
			container.style.whiteSpace = "nowrap";
			container.style.border = "0";
			container.style.wordWrap = "normal";
			container.style.clipPath = "inset(50%)";
			document2.body.appendChild(container);
		}
		if (!document2.getElementById(`${idPrefix}-polite`)) {
			const polite2 = document2.createElement("div");
			polite2.id = `${idPrefix}-polite`;
			polite2.setAttribute("role", "status");
			polite2.setAttribute("aria-live", "polite");
			polite2.setAttribute("aria-atomic", "true");
			container.appendChild(polite2);
		}
		if (!document2.getElementById(`${idPrefix}-assertive`)) {
			const assertive2 = document2.createElement("div");
			assertive2.id = `${idPrefix}-assertive`;
			assertive2.setAttribute("role", "alert");
			assertive2.setAttribute("aria-live", "assertive");
			assertive2.setAttribute("aria-atomic", "true");
			container.appendChild(assertive2);
		}
	}
	ensureAnnouncer();
	function announce(message, mode = "polite", timeout) {
		if (!window2 || !document2) return;
		ensureAnnouncer();
		const element = document2.getElementById(`${idPrefix}-${mode}`);
		if (element) {
			const pending = timers.get(mode);
			if (pending != null) {
				window2.clearTimeout(pending);
				timers.delete(mode);
			}
			element.textContent = "";
			nextTick(() => (element.textContent = message));
			if (timeout && timeout > 0) {
				const timer = window2.setTimeout(() => {
					timers.delete(mode);
					element.textContent = "";
				}, timeout);
				timers.set(mode, timer);
			}
		}
	}
	function polite(message, timeout) {
		announce(message, "polite", timeout);
	}
	function assertive(message, timeout) {
		announce(message, "assertive", timeout);
	}
	return {
		announce,
		polite,
		assertive,
	};
});
/** @line 4717 */
(function Tf(e = {}) {
	let { idPrefix: t = "vueuse-live-announcer", window: n = $ } = e,
		r = n?.document,
		o = new Map();
	if (n && r) {
		let c = Ss(),
			u = c.get(t) || 0;
		(c.set(t, u + 1),
			K(() => {
				(o.forEach((f) => n.clearTimeout(f)), o.clear(), Sf(t, r));
			}));
	}
	function i() {
		if (!r) return;
		let c = r.getElementById(`${t}-container`);
		if (
			(c ||
				((c = r.createElement("div")),
				(c.id = `${t}-container`),
				(c.style.position = "absolute"),
				(c.style.width = "1px"),
				(c.style.height = "1px"),
				(c.style.padding = "0"),
				(c.style.margin = "-1px"),
				(c.style.overflow = "hidden"),
				(c.style.clip = "rect(0, 0, 0, 0)"),
				(c.style.whiteSpace = "nowrap"),
				(c.style.border = "0"),
				(c.style.wordWrap = "normal"),
				(c.style.clipPath = "inset(50%)"),
				r.body.appendChild(c)),
			!r.getElementById(`${t}-polite`))
		) {
			let u = r.createElement("div");
			((u.id = `${t}-polite`),
				u.setAttribute("role", "status"),
				u.setAttribute("aria-live", "polite"),
				u.setAttribute("aria-atomic", "true"),
				c.appendChild(u));
		}
		if (!r.getElementById(`${t}-assertive`)) {
			let u = r.createElement("div");
			((u.id = `${t}-assertive`),
				u.setAttribute("role", "alert"),
				u.setAttribute("aria-live", "assertive"),
				u.setAttribute("aria-atomic", "true"),
				c.appendChild(u));
		}
	}
	i();
	function s(c, u = "polite", f) {
		if (!n || !r) return;
		i();
		let d = r.getElementById(`${t}-${u}`);
		if (d) {
			let p = o.get(u);
			if (
				(p != null && (n.clearTimeout(p), o.delete(u)),
				(d.textContent = ""),
				ve(() => (d.textContent = c)),
				f && f > 0)
			) {
				let h = n.setTimeout(() => {
					(o.delete(u), (d.textContent = ""));
				}, f);
				o.set(u, h);
			}
		}
	}
	function l(c, u) {
		s(c, "polite", u);
	}
	function a(c, u) {
		s(c, "assertive", u);
	}
	return { announce: s, polite: l, assertive: a };
});
/** @line 4717 */
(function iN(e = {}) {
	let { idPrefix: t = "vueuse-live-announcer", window: n = rR } = e,
		l = null == n ? void 0 : n.document,
		r = new Map();
	if (n && l) {
		let e = ij(),
			a = e.get(t) || 0;
		(e.set(t, a + 1),
			nP(() => {
				(r.forEach((e) => n.clearTimeout(e)), r.clear());
				let e = ij(),
					a = e.get(t) || 0;
				if (a <= 1) {
					let n = l.getElementById(`${t}-container`);
					(n && n.remove(), e.delete(t));
				} else e.set(t, a - 1);
			}));
	}
	function a() {
		if (!l) return;
		let e = l.getElementById(`${t}-container`);
		if (
			(e ||
				(((e = l.createElement("div")).id = `${t}-container`),
				(e.style.position = "absolute"),
				(e.style.width = "1px"),
				(e.style.height = "1px"),
				(e.style.padding = "0"),
				(e.style.margin = "-1px"),
				(e.style.overflow = "hidden"),
				(e.style.clip = "rect(0, 0, 0, 0)"),
				(e.style.whiteSpace = "nowrap"),
				(e.style.border = "0"),
				(e.style.wordWrap = "normal"),
				(e.style.clipPath = "inset(50%)"),
				l.body.appendChild(e)),
			!l.getElementById(`${t}-polite`))
		) {
			let n = l.createElement("div");
			((n.id = `${t}-polite`),
				n.setAttribute("role", "status"),
				n.setAttribute("aria-live", "polite"),
				n.setAttribute("aria-atomic", "true"),
				e.appendChild(n));
		}
		if (!l.getElementById(`${t}-assertive`)) {
			let n = l.createElement("div");
			((n.id = `${t}-assertive`),
				n.setAttribute("role", "alert"),
				n.setAttribute("aria-live", "assertive"),
				n.setAttribute("aria-atomic", "true"),
				e.appendChild(n));
		}
	}
	function i(e, u = "polite", o) {
		if (!n || !l) return;
		a();
		let s = l.getElementById(`${t}-${u}`);
		if (s) {
			let t = r.get(u);
			if (
				(null != t && (n.clearTimeout(t), r.delete(u)),
				(s.textContent = ""),
				tm(() => (s.textContent = e)),
				o && o > 0)
			) {
				let e = n.setTimeout(() => {
					(r.delete(u), (s.textContent = ""));
				}, o);
				r.set(u, e);
			}
		}
	}
	return (
		a(),
		{
			announce: i,
			polite: function (e, t) {
				i(e, "polite", t);
			},
			assertive: function (e, t) {
				i(e, "assertive", t);
			},
		}
	);
});
/** @line 4725 */
() => {
	(r.forEach((e) => n.clearTimeout(e)), r.clear());
	let e = ij(),
		a = e.get(t) || 0;
	if (a <= 1) {
		let n = l.getElementById(`${t}-container`);
		(n && n.remove(), e.delete(t));
	} else e.set(t, a - 1);
};
/** @line 4731 */
(function ensureAnnouncer() {
	if (!document2) return;
	let container = document2.getElementById(`${idPrefix}-container`);
	if (!container) {
		container = document2.createElement("div");
		container.id = `${idPrefix}-container`;
		container.style.position = "absolute";
		container.style.width = "1px";
		container.style.height = "1px";
		container.style.padding = "0";
		container.style.margin = "-1px";
		container.style.overflow = "hidden";
		container.style.clip = "rect(0, 0, 0, 0)";
		container.style.whiteSpace = "nowrap";
		container.style.border = "0";
		container.style.wordWrap = "normal";
		container.style.clipPath = "inset(50%)";
		document2.body.appendChild(container);
	}
	if (!document2.getElementById(`${idPrefix}-polite`)) {
		const polite2 = document2.createElement("div");
		polite2.id = `${idPrefix}-polite`;
		polite2.setAttribute("role", "status");
		polite2.setAttribute("aria-live", "polite");
		polite2.setAttribute("aria-atomic", "true");
		container.appendChild(polite2);
	}
	if (!document2.getElementById(`${idPrefix}-assertive`)) {
		const assertive2 = document2.createElement("div");
		assertive2.id = `${idPrefix}-assertive`;
		assertive2.setAttribute("role", "alert");
		assertive2.setAttribute("aria-live", "assertive");
		assertive2.setAttribute("aria-atomic", "true");
		container.appendChild(assertive2);
	}
});
/** @line 4731 */
(function i() {
	if (!r) return;
	let c = r.getElementById(`${t}-container`);
	if (
		(c ||
			((c = r.createElement("div")),
			(c.id = `${t}-container`),
			(c.style.position = "absolute"),
			(c.style.width = "1px"),
			(c.style.height = "1px"),
			(c.style.padding = "0"),
			(c.style.margin = "-1px"),
			(c.style.overflow = "hidden"),
			(c.style.clip = "rect(0, 0, 0, 0)"),
			(c.style.whiteSpace = "nowrap"),
			(c.style.border = "0"),
			(c.style.wordWrap = "normal"),
			(c.style.clipPath = "inset(50%)"),
			r.body.appendChild(c)),
		!r.getElementById(`${t}-polite`))
	) {
		let u = r.createElement("div");
		((u.id = `${t}-polite`),
			u.setAttribute("role", "status"),
			u.setAttribute("aria-live", "polite"),
			u.setAttribute("aria-atomic", "true"),
			c.appendChild(u));
	}
	if (!r.getElementById(`${t}-assertive`)) {
		let u = r.createElement("div");
		((u.id = `${t}-assertive`),
			u.setAttribute("role", "alert"),
			u.setAttribute("aria-live", "assertive"),
			u.setAttribute("aria-atomic", "true"),
			c.appendChild(u));
	}
});
/** @line 4731 */
(function a() {
	if (!l) return;
	let e = l.getElementById(`${t}-container`);
	if (
		(e ||
			(((e = l.createElement("div")).id = `${t}-container`),
			(e.style.position = "absolute"),
			(e.style.width = "1px"),
			(e.style.height = "1px"),
			(e.style.padding = "0"),
			(e.style.margin = "-1px"),
			(e.style.overflow = "hidden"),
			(e.style.clip = "rect(0, 0, 0, 0)"),
			(e.style.whiteSpace = "nowrap"),
			(e.style.border = "0"),
			(e.style.wordWrap = "normal"),
			(e.style.clipPath = "inset(50%)"),
			l.body.appendChild(e)),
		!l.getElementById(`${t}-polite`))
	) {
		let n = l.createElement("div");
		((n.id = `${t}-polite`),
			n.setAttribute("role", "status"),
			n.setAttribute("aria-live", "polite"),
			n.setAttribute("aria-atomic", "true"),
			e.appendChild(n));
	}
	if (!l.getElementById(`${t}-assertive`)) {
		let n = l.createElement("div");
		((n.id = `${t}-assertive`),
			n.setAttribute("role", "alert"),
			n.setAttribute("aria-live", "assertive"),
			n.setAttribute("aria-atomic", "true"),
			e.appendChild(n));
	}
});
/** @line 4768 */
(function announce(message, mode = "polite", timeout) {
	if (!window2 || !document2) return;
	ensureAnnouncer();
	const element = document2.getElementById(`${idPrefix}-${mode}`);
	if (element) {
		const pending = timers.get(mode);
		if (pending != null) {
			window2.clearTimeout(pending);
			timers.delete(mode);
		}
		element.textContent = "";
		nextTick(() => (element.textContent = message));
		if (timeout && timeout > 0) {
			const timer = window2.setTimeout(() => {
				timers.delete(mode);
				element.textContent = "";
			}, timeout);
			timers.set(mode, timer);
		}
	}
});
/** @line 4768 */
(function s(c, u = "polite", f) {
	if (!n || !r) return;
	i();
	let d = r.getElementById(`${t}-${u}`);
	if (d) {
		let p = o.get(u);
		if (
			(p != null && (n.clearTimeout(p), o.delete(u)),
			(d.textContent = ""),
			ve(() => (d.textContent = c)),
			f && f > 0)
		) {
			let h = n.setTimeout(() => {
				(o.delete(u), (d.textContent = ""));
			}, f);
			o.set(u, h);
		}
	}
});
/** @line 4768 */
(function i(e, u = "polite", o) {
	if (!n || !l) return;
	a();
	let s = l.getElementById(`${t}-${u}`);
	if (s) {
		let t = r.get(u);
		if (
			(null != t && (n.clearTimeout(t), r.delete(u)),
			(s.textContent = ""),
			tm(() => (s.textContent = e)),
			o && o > 0)
		) {
			let e = n.setTimeout(() => {
				(r.delete(u), (s.textContent = ""));
			}, o);
			r.set(u, e);
		}
	}
});
/** @line 4810 */
(function useLocalStorage(key, initialValue, options = {}) {
	const { window: window2 = defaultWindow } = options;
	return useStorage(
		key,
		initialValue,
		window2 === null || window2 === void 0 ? void 0 : window2.localStorage,
		options,
	);
});
/** @line 4831 */
(function useMagicKeys(options = {}) {
	const {
		reactive: useReactive = false,
		target = defaultWindow,
		aliasMap = DefaultMagicKeysAliasMap,
		passive = true,
		onEventFired = noop,
	} = options;
	const current = reactive(/* @__PURE__ */ new Set());
	const obj = {
		toJSON() {
			return {};
		},
		current,
	};
	const refs = useReactive ? reactive(obj) : obj;
	const metaDeps = /* @__PURE__ */ new Set();
	const depsMap = /* @__PURE__ */ new Map([
		["Meta", metaDeps],
		["Shift", /* @__PURE__ */ new Set()],
		["Alt", /* @__PURE__ */ new Set()],
	]);
	const usedKeys = /* @__PURE__ */ new Set();
	function setRefs(key, value) {
		if (key in refs) {
			if (useReactive) refs[key] = value;
			else refs[key].value = value;
		}
	}
	function reset() {
		current.clear();
		for (const key of usedKeys) setRefs(key, false);
	}
	function updateDeps(value, e, keys2) {
		if (!value || typeof e.getModifierState !== "function") return;
		for (const [modifier, depsSet] of depsMap)
			if (e.getModifierState(modifier)) {
				keys2.forEach((key) => depsSet.add(key));
				break;
			}
	}
	function clearDeps(value, key) {
		if (value) return;
		const depsMapKey = `${key[0].toUpperCase()}${key.slice(1)}`;
		const deps = depsMap.get(depsMapKey);
		if (!["shift", "alt"].includes(key) || !deps) return;
		const depsArray = Array.from(deps);
		const depsIndex = depsArray.indexOf(key);
		depsArray.forEach((key2, index) => {
			if (index >= depsIndex) {
				current.delete(key2);
				setRefs(key2, false);
			}
		});
		deps.clear();
	}
	function updateRefs(e, value) {
		var _e$key, _e$code;
		const key = (_e$key = e.key) === null || _e$key === void 0 ? void 0 : _e$key.toLowerCase();
		const values = [
			(_e$code = e.code) === null || _e$code === void 0 ? void 0 : _e$code.toLowerCase(),
			key,
		].filter(Boolean);
		if (!key) return;
		if (key) {
			if (value) current.add(key);
			else current.delete(key);
		}
		for (const key2 of values) {
			usedKeys.add(key2);
			setRefs(key2, value);
		}
		updateDeps(value, e, [...current, ...values]);
		clearDeps(value, key);
		if (key === "meta" && !value) {
			metaDeps.forEach((key2) => {
				current.delete(key2);
				setRefs(key2, false);
			});
			metaDeps.clear();
		}
	}
	useEventListener(
		target,
		"keydown",
		(e) => {
			updateRefs(e, true);
			return onEventFired(e);
		},
		{ passive },
	);
	useEventListener(
		target,
		"keyup",
		(e) => {
			updateRefs(e, false);
			return onEventFired(e);
		},
		{ passive },
	);
	useEventListener("blur", reset, { passive });
	useEventListener("focus", reset, { passive });
	const proxy = new Proxy(refs, {
		get(target2, prop, rec) {
			if (typeof prop !== "string") return Reflect.get(target2, prop, rec);
			prop = prop.toLowerCase();
			if (prop in aliasMap) prop = aliasMap[prop];
			if (!(prop in refs)) {
				if (/[+_-]/.test(prop)) {
					const keys2 = prop.split(/[+_-]/g).map((i) => i.trim());
					refs[prop] = computed2(() => keys2.map((key) => toValue(proxy[key])).every(Boolean));
				} else refs[prop] = shallowRef(false);
			}
			const r = Reflect.get(target2, prop, rec);
			return useReactive ? toValue(r) : r;
		},
	});
	return proxy;
});
/** @line 4831 */
(function Df(e = {}) {
	let {
			reactive: t = !1,
			target: n = $,
			aliasMap: r = Ts,
			passive: o = !0,
			onEventFired: i = X,
		} = e,
		s = re(new Set()),
		l = {
			toJSON() {
				return {};
			},
			current: s,
		},
		a = t ? re(l) : l,
		c = new Set(),
		u = new Map([
			["Meta", c],
			["Shift", new Set()],
			["Alt", new Set()],
		]),
		f = new Set();
	function d(v, _) {
		v in a && (t ? (a[v] = _) : (a[v].value = _));
	}
	function p() {
		s.clear();
		for (let v of f) d(v, !1);
	}
	function h(v, _, O) {
		if (!(!v || typeof _.getModifierState != "function")) {
			for (let [w, x] of u)
				if (_.getModifierState(w)) {
					O.forEach((N) => x.add(N));
					break;
				}
		}
	}
	function y(v, _) {
		if (v) return;
		let O = `${_[0].toUpperCase()}${_.slice(1)}`,
			w = u.get(O);
		if (!["shift", "alt"].includes(_) || !w) return;
		let x = Array.from(w),
			N = x.indexOf(_);
		(x.forEach((S, D) => {
			D >= N && (s.delete(S), d(S, !1));
		}),
			w.clear());
	}
	function m(v, _) {
		var O, w;
		let x = (O = v.key) === null || O === void 0 ? void 0 : O.toLowerCase(),
			N = [(w = v.code) === null || w === void 0 ? void 0 : w.toLowerCase(), x].filter(Boolean);
		if (x) {
			x && (_ ? s.add(x) : s.delete(x));
			for (let S of N) (f.add(S), d(S, _));
			(h(_, v, [...s, ...N]),
				y(_, x),
				x === "meta" &&
					!_ &&
					(c.forEach((S) => {
						(s.delete(S), d(S, !1));
					}),
					c.clear()));
		}
	}
	(A(n, "keydown", (v) => (m(v, !0), i(v)), { passive: o }),
		A(n, "keyup", (v) => (m(v, !1), i(v)), { passive: o }),
		A("blur", p, { passive: o }),
		A("focus", p, { passive: o }));
	let E = new Proxy(a, {
		get(v, _, O) {
			if (typeof _ != "string") return Reflect.get(v, _, O);
			if (((_ = _.toLowerCase()), _ in r && (_ = r[_]), !(_ in a)))
				if (/[+_-]/.test(_)) {
					let x = _.split(/[+_-]/g).map((N) => N.trim());
					a[_] = C(() => x.map((N) => g(E[N])).every(Boolean));
				} else a[_] = b(!1);
			let w = Reflect.get(v, _, O);
			return t ? g(w) : w;
		},
	});
	return E;
});
/** @line 4831 */
(function iW(e = {}) {
	let {
			reactive: t = !1,
			target: n = rR,
			aliasMap: l = i$,
			passive: r = !0,
			onEventFired: a = nY,
		} = e,
		i = eB(new Set()),
		u = { toJSON: () => ({}), current: i },
		o = t ? eB(u) : u,
		s = new Set(),
		c = new Map([
			["Meta", s],
			["Shift", new Set()],
			["Alt", new Set()],
		]),
		v = new Set();
	function f(e, n) {
		e in o && (t ? (o[e] = n) : (o[e].value = n));
	}
	function d() {
		for (let e of (i.clear(), v)) f(e, !1);
	}
	function p(e, t) {
		var n, l;
		let r = null == (n = e.key) ? void 0 : n.toLowerCase(),
			a = [null == (l = e.code) ? void 0 : l.toLowerCase(), r].filter(Boolean);
		if (r) {
			for (let e of (r && (t ? i.add(r) : i.delete(r)), a)) (v.add(e), f(e, t));
			(!(function (e, t, n) {
				if (e && "function" == typeof t.getModifierState) {
					for (let [e, l] of c)
						if (t.getModifierState(e)) {
							n.forEach((e) => l.add(e));
							break;
						}
				}
			})(t, e, [...i, ...a]),
				(function (e, t) {
					if (e) return;
					let n = `${t[0].toUpperCase()}${t.slice(1)}`,
						l = c.get(n);
					if (!["shift", "alt"].includes(t) || !l) return;
					let r = Array.from(l),
						a = r.indexOf(t);
					(r.forEach((e, t) => {
						t >= a && (i.delete(e), f(e, !1));
					}),
						l.clear());
				})(t, r),
				"meta" !== r ||
					t ||
					(s.forEach((e) => {
						(i.delete(e), f(e, !1));
					}),
					s.clear()));
		}
	}
	(rN(n, "keydown", (e) => (p(e, !0), a(e)), { passive: r }),
		rN(n, "keyup", (e) => (p(e, !1), a(e)), { passive: r }),
		rN("blur", d, { passive: r }),
		rN("focus", d, { passive: r }));
	let h = new Proxy(o, {
		get(e, n, r) {
			if ("string" != typeof n) return Reflect.get(e, n, r);
			if (((n = n.toLowerCase()) in l && (n = l[n]), !(n in o)))
				if (/[+_-]/.test(n)) {
					let e = n.split(/[+_-]/g).map((e) => e.trim());
					o[n] = t3(() => e.map((e) => e4(h[e])).every(Boolean));
				} else o[n] = e1(!1);
			let a = Reflect.get(e, n, r);
			return t ? e4(a) : a;
		},
	});
	return h;
});
/** @line 4831 */
(function (e, t, n) {
	if (e && "function" == typeof t.getModifierState) {
		for (let [e, l] of c)
			if (t.getModifierState(e)) {
				n.forEach((e) => l.add(e));
				break;
			}
	}
});
/** @line 4858 */
(function updateDeps(value, e, keys2) {
	if (!value || typeof e.getModifierState !== "function") return;
	for (const [modifier, depsSet] of depsMap)
		if (e.getModifierState(modifier)) {
			keys2.forEach((key) => depsSet.add(key));
			break;
		}
});
/** @line 4858 */
(function h(v, _, O) {
	if (!(!v || typeof _.getModifierState != "function")) {
		for (let [w, x] of u)
			if (_.getModifierState(w)) {
				O.forEach((N) => x.add(N));
				break;
			}
	}
});
/** @line 4865 */
(function clearDeps(value, key) {
	if (value) return;
	const depsMapKey = `${key[0].toUpperCase()}${key.slice(1)}`;
	const deps = depsMap.get(depsMapKey);
	if (!["shift", "alt"].includes(key) || !deps) return;
	const depsArray = Array.from(deps);
	const depsIndex = depsArray.indexOf(key);
	depsArray.forEach((key2, index) => {
		if (index >= depsIndex) {
			current.delete(key2);
			setRefs(key2, false);
		}
	});
	deps.clear();
});
/** @line 4880 */
(function updateRefs(e, value) {
	var _e$key, _e$code;
	const key = (_e$key = e.key) === null || _e$key === void 0 ? void 0 : _e$key.toLowerCase();
	const values = [
		(_e$code = e.code) === null || _e$code === void 0 ? void 0 : _e$code.toLowerCase(),
		key,
	].filter(Boolean);
	if (!key) return;
	if (key) {
		if (value) current.add(key);
		else current.delete(key);
	}
	for (const key2 of values) {
		usedKeys.add(key2);
		setRefs(key2, value);
	}
	updateDeps(value, e, [...current, ...values]);
	clearDeps(value, key);
	if (key === "meta" && !value) {
		metaDeps.forEach((key2) => {
			current.delete(key2);
			setRefs(key2, false);
		});
		metaDeps.clear();
	}
});
/** @line 4880 */
(function m(v, _) {
	var O, w;
	let x = (O = v.key) === null || O === void 0 ? void 0 : O.toLowerCase(),
		N = [(w = v.code) === null || w === void 0 ? void 0 : w.toLowerCase(), x].filter(Boolean);
	if (x) {
		x && (_ ? s.add(x) : s.delete(x));
		for (let S of N) (f.add(S), d(S, _));
		(h(_, v, [...s, ...N]),
			y(_, x),
			x === "meta" &&
				!_ &&
				(c.forEach((S) => {
					(s.delete(S), d(S, !1));
				}),
				c.clear()));
	}
});
/** @line 4880 */
(function p(e, t) {
	var n, l;
	let r = null == (n = e.key) ? void 0 : n.toLowerCase(),
		a = [null == (l = e.code) ? void 0 : l.toLowerCase(), r].filter(Boolean);
	if (r) {
		for (let e of (r && (t ? i.add(r) : i.delete(r)), a)) (v.add(e), f(e, t));
		(!(function (e, t, n) {
			if (e && "function" == typeof t.getModifierState) {
				for (let [e, l] of c)
					if (t.getModifierState(e)) {
						n.forEach((e) => l.add(e));
						break;
					}
			}
		})(t, e, [...i, ...a]),
			(function (e, t) {
				if (e) return;
				let n = `${t[0].toUpperCase()}${t.slice(1)}`,
					l = c.get(n);
				if (!["shift", "alt"].includes(t) || !l) return;
				let r = Array.from(l),
					a = r.indexOf(t);
				(r.forEach((e, t) => {
					t >= a && (i.delete(e), f(e, !1));
				}),
					l.clear());
			})(t, r),
			"meta" !== r ||
				t ||
				(s.forEach((e) => {
					(i.delete(e), f(e, !1));
				}),
				s.clear()));
	}
});
/** @line 4913 */
({
	method(target2, prop, rec) {
		if (typeof prop !== "string") return Reflect.get(target2, prop, rec);
		prop = prop.toLowerCase();
		if (prop in aliasMap) prop = aliasMap[prop];
		if (!(prop in refs)) {
			if (/[+_-]/.test(prop)) {
				const keys2 = prop.split(/[+_-]/g).map((i) => i.trim());
				refs[prop] = computed2(() => keys2.map((key) => toValue(proxy[key])).every(Boolean));
			} else refs[prop] = shallowRef(false);
		}
		const r = Reflect.get(target2, prop, rec);
		return useReactive ? toValue(r) : r;
	},
});
/** @line 4913 */
({
	method(v, _, O) {
		if (typeof _ != "string") return Reflect.get(v, _, O);
		if (((_ = _.toLowerCase()), _ in r && (_ = r[_]), !(_ in a)))
			if (/[+_-]/.test(_)) {
				let x = _.split(/[+_-]/g).map((N) => N.trim());
				a[_] = C(() => x.map((N) => g(E[N])).every(Boolean));
			} else a[_] = b(!1);
		let w = Reflect.get(v, _, O);
		return t ? g(w) : w;
	},
});
/** @line 4913 */
({
	method(e, n, r) {
		if ("string" != typeof n) return Reflect.get(e, n, r);
		if (((n = n.toLowerCase()) in l && (n = l[n]), !(n in o)))
			if (/[+_-]/.test(n)) {
				let e = n.split(/[+_-]/g).map((e) => e.trim());
				o[n] = t3(() => e.map((e) => e4(h[e])).every(Boolean));
			} else o[n] = e1(!1);
		let a = Reflect.get(e, n, r);
		return t ? e4(a) : a;
	},
});
/** @line 4946 */
(function tracksToArray(tracks) {
	return Array.from(tracks).map(
		({ label, kind, language, mode, activeCues, cues, inBandMetadataTrackDispatchType }, id) => ({
			id,
			label,
			kind,
			language,
			mode,
			activeCues,
			cues,
			inBandMetadataTrackDispatchType,
		}),
	);
});
/** @line 4962 */
(function useMediaControls(target, options = {}) {
	target = toRef2(target);
	options = {
		...defaultOptions,
		...options,
	};
	const { document: document2 = defaultDocument } = options;
	const listenerOptions = { passive: true };
	const currentTime = shallowRef(0);
	const duration = shallowRef(0);
	const seeking = shallowRef(false);
	const volume = shallowRef(1);
	const waiting = shallowRef(false);
	const ended = shallowRef(false);
	const playing = shallowRef(false);
	const rate = shallowRef(1);
	const stalled = shallowRef(false);
	const buffered = shallowRef([]);
	const tracks = shallowRef([]);
	const selectedTrack = shallowRef(-1);
	const isPictureInPicture = shallowRef(false);
	const muted = shallowRef(false);
	const supportsPictureInPicture = Boolean(document2 && "pictureInPictureEnabled" in document2);
	const sourceErrorEvent = createEventHook();
	const playbackErrorEvent = createEventHook();
	const disableTrack = (track2) => {
		usingElRef(target, (el) => {
			if (track2) {
				const id = typeof track2 === "number" ? track2 : track2.id;
				el.textTracks[id].mode = "disabled";
			} else for (let i = 0; i < el.textTracks.length; ++i) el.textTracks[i].mode = "disabled";
			selectedTrack.value = -1;
		});
	};
	const enableTrack = (track2, disableTracks = true) => {
		usingElRef(target, (el) => {
			const id = typeof track2 === "number" ? track2 : track2.id;
			if (disableTracks) disableTrack();
			el.textTracks[id].mode = "showing";
			selectedTrack.value = id;
		});
	};
	const togglePictureInPicture = () => {
		return new Promise((resolve, reject) => {
			usingElRef(target, async (el) => {
				if (supportsPictureInPicture) {
					if (!isPictureInPicture.value) el.requestPictureInPicture().then(resolve).catch(reject);
					else document2.exitPictureInPicture().then(resolve).catch(reject);
				}
			});
		});
	};
	watchEffect(() => {
		if (!document2) return;
		const el = toValue(target);
		if (!el) return;
		const src = toValue(options.src);
		let sources = [];
		if (!src) return;
		if (typeof src === "string") sources = [{ src }];
		else if (Array.isArray(src)) sources = src;
		else if (isObject2(src)) sources = [src];
		el.querySelectorAll("source").forEach((e) => {
			e.remove();
		});
		sources.forEach(({ src: src2, type, media }) => {
			const source = document2.createElement("source");
			source.setAttribute("src", src2);
			source.setAttribute("type", type || "");
			source.setAttribute("media", media || "");
			useEventListener(source, "error", sourceErrorEvent.trigger, listenerOptions);
			el.appendChild(source);
		});
		el.load();
	});
	watch2([target, volume], () => {
		const el = toValue(target);
		if (!el) return;
		el.volume = volume.value;
	});
	watch2([target, muted], () => {
		const el = toValue(target);
		if (!el) return;
		el.muted = muted.value;
	});
	watch2([target, rate], () => {
		const el = toValue(target);
		if (!el) return;
		el.playbackRate = rate.value;
	});
	watchEffect(() => {
		if (!document2) return;
		const textTracks = toValue(options.tracks);
		const el = toValue(target);
		if (!textTracks || !textTracks.length || !el) return;
		el.querySelectorAll("track").forEach((e) => e.remove());
		textTracks.forEach(({ default: isDefault, kind, label, src, srcLang }, i) => {
			const track2 = document2.createElement("track");
			track2.default = isDefault || false;
			track2.kind = kind;
			track2.label = label;
			track2.src = src;
			track2.srclang = srcLang;
			if (track2.default) selectedTrack.value = i;
			el.appendChild(track2);
		});
	});
	const { ignoreUpdates: ignoreCurrentTimeUpdates } = watchIgnorable(currentTime, (time) => {
		const el = toValue(target);
		if (!el) return;
		el.currentTime = time;
	});
	const { ignoreUpdates: ignorePlayingUpdates } = watchIgnorable(playing, (isPlaying) => {
		const el = toValue(target);
		if (!el) return;
		if (isPlaying)
			el.play().catch((e) => {
				playbackErrorEvent.trigger(e);
				throw e;
			});
		else el.pause();
	});
	useEventListener(
		target,
		"timeupdate",
		() => ignoreCurrentTimeUpdates(() => (currentTime.value = toValue(target).currentTime)),
		listenerOptions,
	);
	useEventListener(
		target,
		"durationchange",
		() => (duration.value = toValue(target).duration),
		listenerOptions,
	);
	useEventListener(
		target,
		"progress",
		() => (buffered.value = timeRangeToArray(toValue(target).buffered)),
		listenerOptions,
	);
	useEventListener(target, "seeking", () => (seeking.value = true), listenerOptions);
	useEventListener(target, "seeked", () => (seeking.value = false), listenerOptions);
	useEventListener(
		target,
		["waiting", "loadstart"],
		() => {
			waiting.value = true;
			ignorePlayingUpdates(() => (playing.value = false));
		},
		listenerOptions,
	);
	useEventListener(target, "loadeddata", () => (waiting.value = false), listenerOptions);
	useEventListener(
		target,
		"playing",
		() => {
			waiting.value = false;
			ended.value = false;
			ignorePlayingUpdates(() => (playing.value = true));
		},
		listenerOptions,
	);
	useEventListener(
		target,
		"ratechange",
		() => (rate.value = toValue(target).playbackRate),
		listenerOptions,
	);
	useEventListener(target, "stalled", () => (stalled.value = true), listenerOptions);
	useEventListener(target, "ended", () => (ended.value = true), listenerOptions);
	useEventListener(
		target,
		"pause",
		() => ignorePlayingUpdates(() => (playing.value = false)),
		listenerOptions,
	);
	useEventListener(
		target,
		"play",
		() => ignorePlayingUpdates(() => (playing.value = true)),
		listenerOptions,
	);
	useEventListener(
		target,
		"enterpictureinpicture",
		() => (isPictureInPicture.value = true),
		listenerOptions,
	);
	useEventListener(
		target,
		"leavepictureinpicture",
		() => (isPictureInPicture.value = false),
		listenerOptions,
	);
	useEventListener(
		target,
		"volumechange",
		() => {
			const el = toValue(target);
			if (!el) return;
			volume.value = el.volume;
			muted.value = el.muted;
		},
		listenerOptions,
	);
	const listeners = [];
	const stop2 = watch2([target], () => {
		const el = toValue(target);
		if (!el) return;
		stop2();
		listeners[0] = useEventListener(
			el.textTracks,
			"addtrack",
			() => (tracks.value = tracksToArray(el.textTracks)),
			listenerOptions,
		);
		listeners[1] = useEventListener(
			el.textTracks,
			"removetrack",
			() => (tracks.value = tracksToArray(el.textTracks)),
			listenerOptions,
		);
		listeners[2] = useEventListener(
			el.textTracks,
			"change",
			() => (tracks.value = tracksToArray(el.textTracks)),
			listenerOptions,
		);
	});
	tryOnScopeDispose(() => listeners.forEach((listener) => listener()));
	return {
		currentTime,
		duration,
		waiting,
		seeking,
		ended,
		stalled,
		buffered,
		playing,
		rate,
		volume,
		muted,
		tracks,
		selectedTrack,
		enableTrack,
		disableTrack,
		supportsPictureInPicture,
		togglePictureInPicture,
		isPictureInPicture,
		onSourceError: sourceErrorEvent.on,
		onPlaybackError: playbackErrorEvent.on,
	};
});
/** @line 4962 */
(function Vf(e, t = {}) {
	((e = oe(e)), (t = { ...Af, ...t }));
	let { document: n = ge } = t,
		r = { passive: !0 },
		o = b(0),
		i = b(0),
		s = b(!1),
		l = b(1),
		a = b(!1),
		c = b(!1),
		u = b(!1),
		f = b(1),
		d = b(!1),
		p = b([]),
		h = b([]),
		y = b(-1),
		m = b(!1),
		E = b(!1),
		v = !!(n && "pictureInPictureEnabled" in n),
		_ = de(),
		O = de(),
		w = (T) => {
			yo(e, (R) => {
				if (T) {
					let P = typeof T == "number" ? T : T.id;
					R.textTracks[P].mode = "disabled";
				} else for (let P = 0; P < R.textTracks.length; ++P) R.textTracks[P].mode = "disabled";
				y.value = -1;
			});
		},
		x = (T, R = !0) => {
			yo(e, (P) => {
				let F = typeof T == "number" ? T : T.id;
				(R && w(), (P.textTracks[F].mode = "showing"), (y.value = F));
			});
		},
		N = () =>
			new Promise((T, R) => {
				yo(e, async (P) => {
					v &&
						(m.value
							? n.exitPictureInPicture().then(T).catch(R)
							: P.requestPictureInPicture().then(T).catch(R));
				});
			});
	(Me(() => {
		if (!n) return;
		let T = g(e);
		if (!T) return;
		let R = g(t.src),
			P = [];
		R &&
			(typeof R == "string" ? (P = [{ src: R }]) : Array.isArray(R) ? (P = R) : kt(R) && (P = [R]),
			T.querySelectorAll("source").forEach((F) => {
				F.remove();
			}),
			P.forEach(({ src: F, type: H, media: I }) => {
				let W = n.createElement("source");
				(W.setAttribute("src", F),
					W.setAttribute("type", H || ""),
					W.setAttribute("media", I || ""),
					A(W, "error", _.trigger, r),
					T.appendChild(W));
			}),
			T.load());
	}),
		M([e, l], () => {
			let T = g(e);
			T && (T.volume = l.value);
		}),
		M([e, E], () => {
			let T = g(e);
			T && (T.muted = E.value);
		}),
		M([e, f], () => {
			let T = g(e);
			T && (T.playbackRate = f.value);
		}),
		Me(() => {
			if (!n) return;
			let T = g(t.tracks),
				R = g(e);
			!T ||
				!T.length ||
				!R ||
				(R.querySelectorAll("track").forEach((P) => P.remove()),
				T.forEach(({ default: P, kind: F, label: H, src: I, srcLang: W }, ae) => {
					let ie = n.createElement("track");
					((ie.default = P || !1),
						(ie.kind = F),
						(ie.label = H),
						(ie.src = I),
						(ie.srclang = W),
						ie.default && (y.value = ae),
						R.appendChild(ie));
				}));
		}));
	let { ignoreUpdates: S } = Et(o, (T) => {
			let R = g(e);
			R && (R.currentTime = T);
		}),
		{ ignoreUpdates: D } = Et(u, (T) => {
			let R = g(e);
			R &&
				(T
					? R.play().catch((P) => {
							throw (O.trigger(P), P);
						})
					: R.pause());
		});
	(A(e, "timeupdate", () => S(() => (o.value = g(e).currentTime)), r),
		A(e, "durationchange", () => (i.value = g(e).duration), r),
		A(e, "progress", () => (p.value = Cf(g(e).buffered)), r),
		A(e, "seeking", () => (s.value = !0), r),
		A(e, "seeked", () => (s.value = !1), r),
		A(
			e,
			["waiting", "loadstart"],
			() => {
				((a.value = !0), D(() => (u.value = !1)));
			},
			r,
		),
		A(e, "loadeddata", () => (a.value = !1), r),
		A(
			e,
			"playing",
			() => {
				((a.value = !1), (c.value = !1), D(() => (u.value = !0)));
			},
			r,
		),
		A(e, "ratechange", () => (f.value = g(e).playbackRate), r),
		A(e, "stalled", () => (d.value = !0), r),
		A(e, "ended", () => (c.value = !0), r),
		A(e, "pause", () => D(() => (u.value = !1)), r),
		A(e, "play", () => D(() => (u.value = !0)), r),
		A(e, "enterpictureinpicture", () => (m.value = !0), r),
		A(e, "leavepictureinpicture", () => (m.value = !1), r),
		A(
			e,
			"volumechange",
			() => {
				let T = g(e);
				T && ((l.value = T.volume), (E.value = T.muted));
			},
			r,
		));
	let V = [],
		k = M([e], () => {
			let T = g(e);
			T &&
				(k(),
				(V[0] = A(T.textTracks, "addtrack", () => (h.value = _o(T.textTracks)), r)),
				(V[1] = A(T.textTracks, "removetrack", () => (h.value = _o(T.textTracks)), r)),
				(V[2] = A(T.textTracks, "change", () => (h.value = _o(T.textTracks)), r)));
		});
	return (
		K(() => V.forEach((T) => T())),
		{
			currentTime: o,
			duration: i,
			waiting: a,
			seeking: s,
			ended: c,
			stalled: d,
			buffered: p,
			playing: u,
			rate: f,
			volume: l,
			muted: E,
			tracks: h,
			selectedTrack: y,
			enableTrack: x,
			disableTrack: w,
			supportsPictureInPicture: v,
			togglePictureInPicture: N,
			isPictureInPicture: m,
			onSourceError: _.on,
			onPlaybackError: O.on,
		}
	);
});
/** @line 4993 */
(track2) => {
	usingElRef(target, (el) => {
		if (track2) {
			const id = typeof track2 === "number" ? track2 : track2.id;
			el.textTracks[id].mode = "disabled";
		} else for (let i = 0; i < el.textTracks.length; ++i) el.textTracks[i].mode = "disabled";
		selectedTrack.value = -1;
	});
};
/** @line 4993 */
(T) => {
	yo(e, (R) => {
		if (T) {
			let P = typeof T == "number" ? T : T.id;
			R.textTracks[P].mode = "disabled";
		} else for (let P = 0; P < R.textTracks.length; ++P) R.textTracks[P].mode = "disabled";
		y.value = -1;
	});
};
/** @line 4993 */
(t) => {
	iB(e, (e) => {
		if (t) {
			let n = "number" == typeof t ? t : t.id;
			e.textTracks[n].mode = "disabled";
		} else for (let t = 0; t < e.textTracks.length; ++t) e.textTracks[t].mode = "disabled";
		h.value = -1;
	});
};
/** @line 4994 */
(el) => {
	if (track2) {
		const id = typeof track2 === "number" ? track2 : track2.id;
		el.textTracks[id].mode = "disabled";
	} else for (let i = 0; i < el.textTracks.length; ++i) el.textTracks[i].mode = "disabled";
	selectedTrack.value = -1;
};
/** @line 4994 */
(R) => {
	if (T) {
		let P = typeof T == "number" ? T : T.id;
		R.textTracks[P].mode = "disabled";
	} else for (let P = 0; P < R.textTracks.length; ++P) R.textTracks[P].mode = "disabled";
	y.value = -1;
};
/** @line 4994 */
(e) => {
	if (t) {
		let n = "number" == typeof t ? t : t.id;
		e.textTracks[n].mode = "disabled";
	} else for (let t = 0; t < e.textTracks.length; ++t) e.textTracks[t].mode = "disabled";
	h.value = -1;
};
/** @line 5009 */
(track2, disableTracks = true) => {
	usingElRef(target, (el) => {
		const id = typeof track2 === "number" ? track2 : track2.id;
		if (disableTracks) disableTrack();
		el.textTracks[id].mode = "showing";
		selectedTrack.value = id;
	});
};
/** @line 5009 */
(T, R = !0) => {
	yo(e, (P) => {
		let F = typeof T == "number" ? T : T.id;
		(R && w(), (P.textTracks[F].mode = "showing"), (y.value = F));
	});
};
/** @line 5009 */
(t, n = !0) => {
	iB(e, (e) => {
		let l = "number" == typeof t ? t : t.id;
		(n && S(), (e.textTracks[l].mode = "showing"), (h.value = l));
	});
};
/** @line 5010 */
(el) => {
	const id = typeof track2 === "number" ? track2 : track2.id;
	if (disableTracks) disableTrack();
	el.textTracks[id].mode = "showing";
	selectedTrack.value = id;
};
/** @line 5010 */
(P) => {
	let F = typeof T == "number" ? T : T.id;
	(R && w(), (P.textTracks[F].mode = "showing"), (y.value = F));
};
/** @line 5010 */
(e) => {
	let l = "number" == typeof t ? t : t.id;
	(n && S(), (e.textTracks[l].mode = "showing"), (h.value = l));
};
/** @line 5020 */
() => {
	return new Promise((resolve, reject) => {
		usingElRef(target, async (el) => {
			if (supportsPictureInPicture) {
				if (!isPictureInPicture.value) el.requestPictureInPicture().then(resolve).catch(reject);
				else document2.exitPictureInPicture().then(resolve).catch(reject);
			}
		});
	});
};
/** @line 5020 */
() =>
	new Promise((T, R) => {
		yo(e, async (P) => {
			v &&
				(m.value
					? n.exitPictureInPicture().then(T).catch(R)
					: P.requestPictureInPicture().then(T).catch(R));
		});
	});
/** @line 5021 */
(resolve, reject) => {
	usingElRef(target, async (el) => {
		if (supportsPictureInPicture) {
			if (!isPictureInPicture.value) el.requestPictureInPicture().then(resolve).catch(reject);
			else document2.exitPictureInPicture().then(resolve).catch(reject);
		}
	});
};
/** @line 5021 */
(T, R) => {
	yo(e, async (P) => {
		v &&
			(m.value
				? n.exitPictureInPicture().then(T).catch(R)
				: P.requestPictureInPicture().then(T).catch(R));
	});
};
/** @line 5022 */
async (el) => {
	if (supportsPictureInPicture) {
		if (!isPictureInPicture.value) el.requestPictureInPicture().then(resolve).catch(reject);
		else document2.exitPictureInPicture().then(resolve).catch(reject);
	}
};
/** @line 5022 */
async (P) => {
	v &&
		(m.value
			? n.exitPictureInPicture().then(T).catch(R)
			: P.requestPictureInPicture().then(T).catch(R));
};
/** @line 5034 */
() => {
	if (!document2) return;
	const el = toValue(target);
	if (!el) return;
	const src = toValue(options.src);
	let sources = [];
	if (!src) return;
	if (typeof src === "string") sources = [{ src }];
	else if (Array.isArray(src)) sources = src;
	else if (isObject2(src)) sources = [src];
	el.querySelectorAll("source").forEach((e) => {
		e.remove();
	});
	sources.forEach(({ src: src2, type, media }) => {
		const source = document2.createElement("source");
		source.setAttribute("src", src2);
		source.setAttribute("type", type || "");
		source.setAttribute("media", media || "");
		useEventListener(source, "error", sourceErrorEvent.trigger, listenerOptions);
		el.appendChild(source);
	});
	el.load();
};
/** @line 5034 */
() => {
	if (!n) return;
	let T = g(e);
	if (!T) return;
	let R = g(t.src),
		P = [];
	R &&
		(typeof R == "string" ? (P = [{ src: R }]) : Array.isArray(R) ? (P = R) : kt(R) && (P = [R]),
		T.querySelectorAll("source").forEach((F) => {
			F.remove();
		}),
		P.forEach(({ src: F, type: H, media: I }) => {
			let W = n.createElement("source");
			(W.setAttribute("src", F),
				W.setAttribute("type", H || ""),
				W.setAttribute("media", I || ""),
				A(W, "error", _.trigger, r),
				T.appendChild(W));
		}),
		T.load());
};
/** @line 5034 */
() => {
	if (!n) return;
	let r = e4(e);
	if (!r) return;
	let a = e4(t.src),
		i = [];
	a &&
		("string" == typeof a ? (i = [{ src: a }]) : Array.isArray(a) ? (i = a) : nU(a) && (i = [a]),
		r.querySelectorAll("source").forEach((e) => {
			e.remove();
		}),
		i.forEach(({ src: e, type: t, media: a }) => {
			let i = n.createElement("source");
			(i.setAttribute("src", e),
				i.setAttribute("type", t || ""),
				i.setAttribute("media", a || ""),
				rN(i, "error", w.trigger, l),
				r.appendChild(i));
		}),
		r.load());
};
/** @line 5047 */
({ src: src2, type, media }) => {
	const source = document2.createElement("source");
	source.setAttribute("src", src2);
	source.setAttribute("type", type || "");
	source.setAttribute("media", media || "");
	useEventListener(source, "error", sourceErrorEvent.trigger, listenerOptions);
	el.appendChild(source);
};
/** @line 5047 */
({ src: F, type: H, media: I }) => {
	let W = n.createElement("source");
	(W.setAttribute("src", F),
		W.setAttribute("type", H || ""),
		W.setAttribute("media", I || ""),
		A(W, "error", _.trigger, r),
		T.appendChild(W));
};
/** @line 5078 */
() => {
	if (!document2) return;
	const textTracks = toValue(options.tracks);
	const el = toValue(target);
	if (!textTracks || !textTracks.length || !el) return;
	el.querySelectorAll("track").forEach((e) => e.remove());
	textTracks.forEach(({ default: isDefault, kind, label, src, srcLang }, i) => {
		const track2 = document2.createElement("track");
		track2.default = isDefault || false;
		track2.kind = kind;
		track2.label = label;
		track2.src = src;
		track2.srclang = srcLang;
		if (track2.default) selectedTrack.value = i;
		el.appendChild(track2);
	});
};
/** @line 5078 */
() => {
	if (!n) return;
	let T = g(t.tracks),
		R = g(e);
	!T ||
		!T.length ||
		!R ||
		(R.querySelectorAll("track").forEach((P) => P.remove()),
		T.forEach(({ default: P, kind: F, label: H, src: I, srcLang: W }, ae) => {
			let ie = n.createElement("track");
			((ie.default = P || !1),
				(ie.kind = F),
				(ie.label = H),
				(ie.src = I),
				(ie.srclang = W),
				ie.default && (y.value = ae),
				R.appendChild(ie));
		}));
};
/** @line 5078 */
() => {
	if (!n) return;
	let l = e4(t.tracks),
		r = e4(e);
	l &&
		l.length &&
		r &&
		(r.querySelectorAll("track").forEach((e) => e.remove()),
		l.forEach(({ default: e, kind: t, label: l, src: a, srcLang: i }, u) => {
			let o = n.createElement("track");
			((o.default = e || !1),
				(o.kind = t),
				(o.label = l),
				(o.src = a),
				(o.srclang = i),
				o.default && (h.value = u),
				r.appendChild(o));
		}));
};
/** @line 5089 */
({ default: isDefault, kind, label, src, srcLang }, i) => {
	const track2 = document2.createElement("track");
	track2.default = isDefault || false;
	track2.kind = kind;
	track2.label = label;
	track2.src = src;
	track2.srclang = srcLang;
	if (track2.default) selectedTrack.value = i;
	el.appendChild(track2);
};
/** @line 5089 */
({ default: P, kind: F, label: H, src: I, srcLang: W }, ae) => {
	let ie = n.createElement("track");
	((ie.default = P || !1),
		(ie.kind = F),
		(ie.label = H),
		(ie.src = I),
		(ie.srclang = W),
		ie.default && (y.value = ae),
		R.appendChild(ie));
};
/** @line 5117 */
(isPlaying) => {
	const el = toValue(target);
	if (!el) return;
	if (isPlaying)
		el.play().catch((e) => {
			playbackErrorEvent.trigger(e);
			throw e;
		});
	else el.pause();
};
/** @line 5117 */
(T) => {
	let R = g(e);
	R &&
		(T
			? R.play().catch((P) => {
					throw (O.trigger(P), P);
				})
			: R.pause());
};
/** @line 5128 */
() =>
	(d.value = (function (e) {
		let t = [];
		for (let n = 0; n < e.length; ++n) t = [...t, [e.start(n), e.end(n)]];
		return t;
	})(e4(e).buffered));
/** @line 5160 */
() => {
	const el = toValue(target);
	if (!el) return;
	stop2();
	listeners[0] = useEventListener(
		el.textTracks,
		"addtrack",
		() => (tracks.value = tracksToArray(el.textTracks)),
		listenerOptions,
	);
	listeners[1] = useEventListener(
		el.textTracks,
		"removetrack",
		() => (tracks.value = tracksToArray(el.textTracks)),
		listenerOptions,
	);
	listeners[2] = useEventListener(
		el.textTracks,
		"change",
		() => (tracks.value = tracksToArray(el.textTracks)),
		listenerOptions,
	);
};
/** @line 5160 */
() => {
	let T = g(e);
	T &&
		(k(),
		(V[0] = A(T.textTracks, "addtrack", () => (h.value = _o(T.textTracks)), r)),
		(V[1] = A(T.textTracks, "removetrack", () => (h.value = _o(T.textTracks)), r)),
		(V[2] = A(T.textTracks, "change", () => (h.value = _o(T.textTracks)), r)));
};
/** @line 5198 */
(function useMemoize(resolver, options) {
	const initCache = () => {
		if (options === null || options === void 0 ? void 0 : options.cache)
			return shallowReactive(options.cache);
		return shallowReactive(/* @__PURE__ */ new Map());
	};
	const cache = initCache();
	const generateKey = (...args) =>
		(options === null || options === void 0 ? void 0 : options.getKey)
			? options.getKey(...args)
			: JSON.stringify(args);
	const _loadData = (key, ...args) => {
		cache.set(key, resolver(...args));
		return cache.get(key);
	};
	const loadData = (...args) => _loadData(generateKey(...args), ...args);
	const deleteData = (...args) => {
		cache.delete(generateKey(...args));
	};
	const clearData = () => {
		cache.clear();
	};
	const memoized = (...args) => {
		const key = generateKey(...args);
		if (cache.has(key)) return cache.get(key);
		return _loadData(key, ...args);
	};
	memoized.load = loadData;
	memoized.delete = deleteData;
	memoized.clear = clearData;
	memoized.generateKey = generateKey;
	memoized.cache = cache;
	return memoized;
});
/** @line 5198 */
(function Pf(e, t) {
	let r = t?.cache ? at(t.cache) : at(new Map()),
		o = (...u) => (t?.getKey ? t.getKey(...u) : JSON.stringify(u)),
		i = (u, ...f) => (r.set(u, e(...f)), r.get(u)),
		s = (...u) => i(o(...u), ...u),
		l = (...u) => {
			r.delete(o(...u));
		},
		a = () => {
			r.clear();
		},
		c = (...u) => {
			let f = o(...u);
			return r.has(f) ? r.get(f) : i(f, ...u);
		};
	return ((c.load = s), (c.delete = l), (c.clear = a), (c.generateKey = o), (c.cache = r), c);
});
/** @line 5198 */
(function iV(e, t) {
	let n = (null == t ? void 0 : t.cache) ? ez(t.cache) : ez(new Map()),
		l = (...e) => ((null == t ? void 0 : t.getKey) ? t.getKey(...e) : JSON.stringify(e)),
		r = (t, ...l) => (n.set(t, e(...l)), n.get(t)),
		a = (...e) => {
			let t = l(...e);
			return n.has(t) ? n.get(t) : r(t, ...e);
		};
	return (
		(a.load = (...e) => r(l(...e), ...e)),
		(a.delete = (...e) => {
			n.delete(l(...e));
		}),
		(a.clear = () => {
			n.clear();
		}),
		(a.generateKey = l),
		(a.cache = n),
		a
	);
});
/** @line 5199 */
() => {
	if (options === null || options === void 0 ? void 0 : options.cache)
		return shallowReactive(options.cache);
	return shallowReactive(/* @__PURE__ */ new Map());
};
/** @line 5228 */
(...args) => {
	const key = generateKey(...args);
	if (cache.has(key)) return cache.get(key);
	return _loadData(key, ...args);
};
/** @line 5249 */
(function useMemory(options = {}) {
	const memory = shallowRef();
	const isSupported = /* @__PURE__ */ useSupported(
		() => typeof performance !== "undefined" && "memory" in performance,
	);
	if (isSupported.value) {
		const { scheduler = useIntervalFn } = options;
		scheduler(() => {
			memory.value = performance.memory;
		});
	}
	return {
		isSupported,
		memory,
	};
});
/** @line 5249 */
(function Rf(e = {}) {
	let t = b(),
		n = q(() => typeof performance < "u" && "memory" in performance);
	if (n.value) {
		let { scheduler: r = rt } = e;
		r(() => {
			t.value = performance.memory;
		});
	}
	return { isSupported: n, memory: t };
});
/** @line 5249 */
(function iq(e = {}) {
	let t = e1(),
		n = rB(() => "u" > typeof performance && "memory" in performance);
	if (n.value) {
		let { scheduler: n = ra } = e;
		n(() => {
			t.value = performance.memory;
		});
	}
	return { isSupported: n, memory: t };
});
/** @line 5276 */
(function useMouse(options = {}) {
	const {
		type = "page",
		touch = true,
		resetOnTouchEnds = false,
		initialValue = {
			x: 0,
			y: 0,
		},
		window: window2 = defaultWindow,
		target = window2,
		scroll = true,
		eventFilter,
	} = options;
	let _prevMouseEvent = null;
	let _prevScrollX = 0;
	let _prevScrollY = 0;
	const x = shallowRef(initialValue.x);
	const y = shallowRef(initialValue.y);
	const sourceType = shallowRef(null);
	const extractor = typeof type === "function" ? type : UseMouseBuiltinExtractors[type];
	const mouseHandler = (event) => {
		const result = extractor(event);
		_prevMouseEvent = event;
		if (result) {
			[x.value, y.value] = result;
			sourceType.value = "mouse";
		}
		if (window2) {
			_prevScrollX = window2.scrollX;
			_prevScrollY = window2.scrollY;
		}
	};
	const touchHandler = (event) => {
		if (event.touches.length > 0) {
			const result = extractor(event.touches[0]);
			if (result) {
				[x.value, y.value] = result;
				sourceType.value = "touch";
			}
		}
	};
	const scrollHandler = () => {
		if (!_prevMouseEvent || !window2) return;
		const pos = extractor(_prevMouseEvent);
		if (_prevMouseEvent instanceof MouseEvent && pos) {
			x.value = pos[0] + window2.scrollX - _prevScrollX;
			y.value = pos[1] + window2.scrollY - _prevScrollY;
		}
	};
	const reset = () => {
		x.value = initialValue.x;
		y.value = initialValue.y;
	};
	const mouseHandlerWrapper = eventFilter
		? (event) => eventFilter(() => mouseHandler(event), {})
		: (event) => mouseHandler(event);
	const touchHandlerWrapper = eventFilter
		? (event) => eventFilter(() => touchHandler(event), {})
		: (event) => touchHandler(event);
	const scrollHandlerWrapper = eventFilter
		? () => eventFilter(() => scrollHandler(), {})
		: () => scrollHandler();
	if (target) {
		const listenerOptions = { passive: true };
		useEventListener(target, ["mousemove", "dragover"], mouseHandlerWrapper, listenerOptions);
		if (touch && type !== "movement") {
			useEventListener(target, ["touchstart", "touchmove"], touchHandlerWrapper, listenerOptions);
			if (resetOnTouchEnds)
				useEventListener(target, ["touchend", "touchcancel"], reset, listenerOptions);
		}
		if (scroll && type === "page")
			useEventListener(window2, "scroll", scrollHandlerWrapper, listenerOptions);
	}
	return {
		x,
		y,
		sourceType,
	};
});
/** @line 5276 */
(function xs(e = {}) {
	let {
			type: t = "page",
			touch: n = !0,
			resetOnTouchEnds: r = !1,
			initialValue: o = { x: 0, y: 0 },
			window: i = $,
			target: s = i,
			scroll: l = !0,
			eventFilter: a,
		} = e,
		c = null,
		u = 0,
		f = 0,
		d = b(o.x),
		p = b(o.y),
		h = b(null),
		y = typeof t == "function" ? t : kf[t],
		m = (N) => {
			let S = y(N);
			((c = N),
				S && (([d.value, p.value] = S), (h.value = "mouse")),
				i && ((u = i.scrollX), (f = i.scrollY)));
		},
		E = (N) => {
			if (N.touches.length > 0) {
				let S = y(N.touches[0]);
				S && (([d.value, p.value] = S), (h.value = "touch"));
			}
		},
		v = () => {
			if (!c || !i) return;
			let N = y(c);
			c instanceof MouseEvent &&
				N &&
				((d.value = N[0] + i.scrollX - u), (p.value = N[1] + i.scrollY - f));
		},
		_ = () => {
			((d.value = o.x), (p.value = o.y));
		},
		O = a ? (N) => a(() => m(N), {}) : (N) => m(N),
		w = a ? (N) => a(() => E(N), {}) : (N) => E(N),
		x = a ? () => a(() => v(), {}) : () => v();
	if (s) {
		let N = { passive: !0 };
		(A(s, ["mousemove", "dragover"], O, N),
			n &&
				t !== "movement" &&
				(A(s, ["touchstart", "touchmove"], w, N), r && A(s, ["touchend", "touchcancel"], _, N)),
			l && t === "page" && A(i, "scroll", x, N));
	}
	return { x: d, y: p, sourceType: h };
});
/** @line 5276 */
(function iG(e = {}) {
	let {
			type: t = "page",
			touch: n = !0,
			resetOnTouchEnds: l = !1,
			initialValue: r = { x: 0, y: 0 },
			window: a = rR,
			target: i = a,
			scroll: u = !0,
			eventFilter: o,
		} = e,
		s = null,
		c = 0,
		v = 0,
		f = e1(r.x),
		d = e1(r.y),
		p = e1(null),
		h = "function" == typeof t ? t : iY[t],
		m = (e) => {
			let t = h(e);
			((s = e),
				t && (([f.value, d.value] = t), (p.value = "mouse")),
				a && ((c = a.scrollX), (v = a.scrollY)));
		},
		g = (e) => {
			if (e.touches.length > 0) {
				let t = h(e.touches[0]);
				t && (([f.value, d.value] = t), (p.value = "touch"));
			}
		},
		y = () => {
			if (!s || !a) return;
			let e = h(s);
			s instanceof MouseEvent &&
				e &&
				((f.value = e[0] + a.scrollX - c), (d.value = e[1] + a.scrollY - v));
		};
	if (i) {
		let e = { passive: !0 };
		(rN(i, ["mousemove", "dragover"], o ? (e) => o(() => m(e), {}) : (e) => m(e), e),
			n &&
				"movement" !== t &&
				(rN(i, ["touchstart", "touchmove"], o ? (e) => o(() => g(e), {}) : (e) => g(e), e),
				l &&
					rN(
						i,
						["touchend", "touchcancel"],
						() => {
							((f.value = r.x), (d.value = r.y));
						},
						e,
					)),
			u && "page" === t && rN(a, "scroll", o ? () => o(() => y(), {}) : () => y(), e));
	}
	return { x: f, y: d, sourceType: p };
});
/** @line 5288 */
(event) => {
	const result = extractor(event);
	_prevMouseEvent = event;
	if (result) {
		[x.value, y.value] = result;
		sourceType.value = "mouse";
	}
	if (window2) {
		_prevScrollX = window2.scrollX;
		_prevScrollY = window2.scrollY;
	}
};
/** @line 5288 */
(N) => {
	let S = y(N);
	((c = N),
		S && (([d.value, p.value] = S), (h.value = "mouse")),
		i && ((u = i.scrollX), (f = i.scrollY)));
};
/** @line 5300 */
(event) => {
	if (event.touches.length > 0) {
		const result = extractor(event.touches[0]);
		if (result) {
			[x.value, y.value] = result;
			sourceType.value = "touch";
		}
	}
};
/** @line 5300 */
(N) => {
	if (N.touches.length > 0) {
		let S = y(N.touches[0]);
		S && (([d.value, p.value] = S), (h.value = "touch"));
	}
};
/** @line 5309 */
() => {
	if (!_prevMouseEvent || !window2) return;
	const pos = extractor(_prevMouseEvent);
	if (_prevMouseEvent instanceof MouseEvent && pos) {
		x.value = pos[0] + window2.scrollX - _prevScrollX;
		y.value = pos[1] + window2.scrollY - _prevScrollY;
	}
};
/** @line 5309 */
() => {
	if (!c || !i) return;
	let N = y(c);
	c instanceof MouseEvent &&
		N &&
		((d.value = N[0] + i.scrollX - u), (p.value = N[1] + i.scrollY - f));
};
/** @line 5347 */
(function useMouseInElement(target, options = {}) {
	const {
		windowResize = true,
		windowScroll = true,
		handleOutside = true,
		window: window2 = defaultWindow,
	} = options;
	const type = options.type || "page";
	const { x, y, sourceType } = useMouse(options);
	const targetRef = shallowRef(
		target !== null && target !== void 0
			? target
			: window2 === null || window2 === void 0
				? void 0
				: window2.document.body,
	);
	const elementX = shallowRef(0);
	const elementY = shallowRef(0);
	const elementPositionX = shallowRef(0);
	const elementPositionY = shallowRef(0);
	const elementHeight = shallowRef(0);
	const elementWidth = shallowRef(0);
	const isOutside = shallowRef(true);
	function update() {
		if (!window2) return;
		const el = unrefElement(targetRef);
		if (!el || !(el instanceof Element)) return;
		for (const rect of el.getClientRects()) {
			const { left, top, width, height } = rect;
			elementPositionX.value = left + (type === "page" ? window2.pageXOffset : 0);
			elementPositionY.value = top + (type === "page" ? window2.pageYOffset : 0);
			elementHeight.value = height;
			elementWidth.value = width;
			const elX = x.value - elementPositionX.value;
			const elY = y.value - elementPositionY.value;
			isOutside.value =
				width === 0 || height === 0 || elX < 0 || elY < 0 || elX > width || elY > height;
			if (handleOutside || !isOutside.value) {
				elementX.value = elX;
				elementY.value = elY;
			}
			if (!isOutside.value) break;
		}
	}
	const stopFnList = [];
	function stop2() {
		stopFnList.forEach((fn) => fn());
		stopFnList.length = 0;
	}
	tryOnMounted(() => {
		update();
	});
	if (window2) {
		const { stop: stopResizeObserver } = useResizeObserver(targetRef, update);
		const { stop: stopMutationObserver } = useMutationObserver(targetRef, update, {
			attributeFilter: ["style", "class"],
		});
		const stopWatch = watch2([targetRef, x, y], update);
		stopFnList.push(stopResizeObserver, stopMutationObserver, stopWatch);
		useEventListener(document, "mouseleave", () => (isOutside.value = true), { passive: true });
		if (windowScroll)
			stopFnList.push(
				useEventListener("scroll", update, {
					capture: true,
					passive: true,
				}),
			);
		if (windowResize) stopFnList.push(useEventListener("resize", update, { passive: true }));
	}
	return {
		x,
		y,
		sourceType,
		elementX,
		elementY,
		elementPositionX,
		elementPositionY,
		elementHeight,
		elementWidth,
		isOutside,
		stop: stop2,
	};
});
/** @line 5347 */
(function Ds(e, t = {}) {
	let { windowResize: n = !0, windowScroll: r = !0, handleOutside: o = !0, window: i = $ } = t,
		s = t.type || "page",
		{ x: l, y: a, sourceType: c } = xs(t),
		u = b(e ?? i?.document.body),
		f = b(0),
		d = b(0),
		p = b(0),
		h = b(0),
		y = b(0),
		m = b(0),
		E = b(!0);
	function v() {
		if (!i) return;
		let w = B(u);
		if (!(!w || !(w instanceof Element)))
			for (let x of w.getClientRects()) {
				let { left: N, top: S, width: D, height: V } = x;
				((p.value = N + (s === "page" ? i.pageXOffset : 0)),
					(h.value = S + (s === "page" ? i.pageYOffset : 0)),
					(y.value = V),
					(m.value = D));
				let k = l.value - p.value,
					T = a.value - h.value;
				if (
					((E.value = D === 0 || V === 0 || k < 0 || T < 0 || k > D || T > V),
					(o || !E.value) && ((f.value = k), (d.value = T)),
					!E.value)
				)
					break;
			}
	}
	let _ = [];
	function O() {
		(_.forEach((w) => w()), (_.length = 0));
	}
	if (
		(le(() => {
			v();
		}),
		i)
	) {
		let { stop: w } = Lt(u, v),
			{ stop: x } = Ke(u, v, { attributeFilter: ["style", "class"] }),
			N = M([u, l, a], v);
		(_.push(w, x, N),
			A(document, "mouseleave", () => (E.value = !0), { passive: !0 }),
			r && _.push(A("scroll", v, { capture: !0, passive: !0 })),
			n && _.push(A("resize", v, { passive: !0 })));
	}
	return {
		x: l,
		y: a,
		sourceType: c,
		elementX: f,
		elementY: d,
		elementPositionX: p,
		elementPositionY: h,
		elementHeight: y,
		elementWidth: m,
		isOutside: E,
		stop: O,
	};
});
/** @line 5359 */
(function update() {
	if (!window2) return;
	const el = unrefElement(targetRef);
	if (!el || !(el instanceof Element)) return;
	for (const rect of el.getClientRects()) {
		const { left, top, width, height } = rect;
		elementPositionX.value = left + (type === "page" ? window2.pageXOffset : 0);
		elementPositionY.value = top + (type === "page" ? window2.pageYOffset : 0);
		elementHeight.value = height;
		elementWidth.value = width;
		const elX = x.value - elementPositionX.value;
		const elY = y.value - elementPositionY.value;
		isOutside.value =
			width === 0 || height === 0 || elX < 0 || elY < 0 || elX > width || elY > height;
		if (handleOutside || !isOutside.value) {
			elementX.value = elX;
			elementY.value = elY;
		}
		if (!isOutside.value) break;
	}
});
/** @line 5359 */
(function v() {
	if (!i) return;
	let w = B(u);
	if (!(!w || !(w instanceof Element)))
		for (let x of w.getClientRects()) {
			let { left: N, top: S, width: D, height: V } = x;
			((p.value = N + (s === "page" ? i.pageXOffset : 0)),
				(h.value = S + (s === "page" ? i.pageYOffset : 0)),
				(y.value = V),
				(m.value = D));
			let k = l.value - p.value,
				T = a.value - h.value;
			if (
				((E.value = D === 0 || V === 0 || k < 0 || T < 0 || k > D || T > V),
				(o || !E.value) && ((f.value = k), (d.value = T)),
				!E.value)
			)
				break;
		}
});
/** @line 5359 */
(function y() {
	if (!a) return;
	let e = rj(c);
	if (e && e instanceof Element)
		for (let t of e.getClientRects()) {
			let { left: e, top: n, width: l, height: s } = t;
			((d.value = e + ("page" === i ? a.pageXOffset : 0)),
				(p.value = n + ("page" === i ? a.pageYOffset : 0)),
				(h.value = s),
				(m.value = l));
			let c = u.value - d.value,
				y = o.value - p.value;
			if (
				((g.value = 0 === l || 0 === s || c < 0 || y < 0 || c > l || y > s),
				(r || !g.value) && ((v.value = c), (f.value = y)),
				!g.value)
			)
				break;
		}
});
/** @line 5424 */
(function useMousePressed(options = {}) {
	const {
		touch = true,
		drag = true,
		capture = false,
		initialValue = false,
		window: window2 = defaultWindow,
	} = options;
	const pressed = shallowRef(initialValue);
	const sourceType = shallowRef(null);
	if (!window2)
		return {
			pressed,
			sourceType,
		};
	const onPressed = (srcType) => (event) => {
		var _options$onPressed;
		pressed.value = true;
		sourceType.value = srcType;
		(_options$onPressed = options.onPressed) === null ||
			_options$onPressed === void 0 ||
			_options$onPressed.call(options, event);
	};
	const onReleased = (event) => {
		var _options$onReleased;
		pressed.value = false;
		sourceType.value = null;
		(_options$onReleased = options.onReleased) === null ||
			_options$onReleased === void 0 ||
			_options$onReleased.call(options, event);
	};
	const target = computed2(() => unrefElement(options.target) || window2);
	const listenerOptions = {
		passive: true,
		capture,
	};
	useEventListener(target, "mousedown", onPressed("mouse"), listenerOptions);
	useEventListener(window2, "mouseleave", onReleased, listenerOptions);
	useEventListener(window2, "mouseup", onReleased, listenerOptions);
	if (drag) {
		useEventListener(target, "dragstart", onPressed("mouse"), listenerOptions);
		useEventListener(window2, "drop", onReleased, listenerOptions);
		useEventListener(window2, "dragend", onReleased, listenerOptions);
	}
	if (touch) {
		useEventListener(target, "touchstart", onPressed("touch"), listenerOptions);
		useEventListener(window2, "touchend", onReleased, listenerOptions);
		useEventListener(window2, "touchcancel", onReleased, listenerOptions);
	}
	return {
		pressed,
		sourceType,
	};
});
/** @line 5424 */
(function Mf(e = {}) {
	let { touch: t = !0, drag: n = !0, capture: r = !1, initialValue: o = !1, window: i = $ } = e,
		s = b(o),
		l = b(null);
	if (!i) return { pressed: s, sourceType: l };
	let a = (d) => (p) => {
			var h;
			((s.value = !0), (l.value = d), (h = e.onPressed) === null || h === void 0 || h.call(e, p));
		},
		c = (d) => {
			var p;
			((s.value = !1),
				(l.value = null),
				(p = e.onReleased) === null || p === void 0 || p.call(e, d));
		},
		u = C(() => B(e.target) || i),
		f = { passive: !0, capture: r };
	return (
		A(u, "mousedown", a("mouse"), f),
		A(i, "mouseleave", c, f),
		A(i, "mouseup", c, f),
		n && (A(u, "dragstart", a("mouse"), f), A(i, "drop", c, f), A(i, "dragend", c, f)),
		t && (A(u, "touchstart", a("touch"), f), A(i, "touchend", c, f), A(i, "touchcancel", c, f)),
		{ pressed: s, sourceType: l }
	);
});
/** @line 5424 */
(function iJ(e = {}) {
	let { touch: t = !0, drag: n = !0, capture: l = !1, initialValue: r = !1, window: a = rR } = e,
		i = e1(r),
		u = e1(null);
	if (!a) return { pressed: i, sourceType: u };
	let o = (t) => (n) => {
			var l;
			((i.value = !0), (u.value = t), null == (l = e.onPressed) || l.call(e, n));
		},
		s = (t) => {
			var n;
			((i.value = !1), (u.value = null), null == (n = e.onReleased) || n.call(e, t));
		},
		c = t3(() => rj(e.target) || a),
		v = { passive: !0, capture: l };
	return (
		rN(c, "mousedown", o("mouse"), v),
		rN(a, "mouseleave", s, v),
		rN(a, "mouseup", s, v),
		n && (rN(c, "dragstart", o("mouse"), v), rN(a, "drop", s, v), rN(a, "dragend", s, v)),
		t && (rN(c, "touchstart", o("touch"), v), rN(a, "touchend", s, v), rN(a, "touchcancel", s, v)),
		{ pressed: i, sourceType: u }
	);
});
/** @line 5432 */
(srcType) => (event) => {
	var _options$onPressed;
	pressed.value = true;
	sourceType.value = srcType;
	(_options$onPressed = options.onPressed) === null ||
		_options$onPressed === void 0 ||
		_options$onPressed.call(options, event);
};
/** @line 5432 */
(d) => (p) => {
	var h;
	((s.value = !0), (l.value = d), (h = e.onPressed) === null || h === void 0 || h.call(e, p));
};
/** @line 5432 */
(t) => (n) => {
	var l;
	((i.value = !0), (u.value = t), null == (l = e.onPressed) || l.call(e, n));
};
/** @line 5432 */
(event) => {
	var _options$onPressed;
	pressed.value = true;
	sourceType.value = srcType;
	(_options$onPressed = options.onPressed) === null ||
		_options$onPressed === void 0 ||
		_options$onPressed.call(options, event);
};
/** @line 5432 */
(p) => {
	var h;
	((s.value = !0), (l.value = d), (h = e.onPressed) === null || h === void 0 || h.call(e, p));
};
/** @line 5432 */
(n) => {
	var l;
	((i.value = !0), (u.value = t), null == (l = e.onPressed) || l.call(e, n));
};
/** @line 5438 */
(event) => {
	var _options$onReleased;
	pressed.value = false;
	sourceType.value = null;
	(_options$onReleased = options.onReleased) === null ||
		_options$onReleased === void 0 ||
		_options$onReleased.call(options, event);
};
/** @line 5438 */
(d) => {
	var p;
	((s.value = !1), (l.value = null), (p = e.onReleased) === null || p === void 0 || p.call(e, d));
};
/** @line 5438 */
(t) => {
	var n;
	((i.value = !1), (u.value = null), null == (n = e.onReleased) || n.call(e, t));
};
/** @line 5477 */
(function useNavigatorLanguage(options = {}) {
	const { window: window2 = defaultWindow } = options;
	const navigator2 = window2 === null || window2 === void 0 ? void 0 : window2.navigator;
	const isSupported = /* @__PURE__ */ useSupported(() => navigator2 && "language" in navigator2);
	const language = shallowRef(
		navigator2 === null || navigator2 === void 0 ? void 0 : navigator2.language,
	);
	useEventListener(
		window2,
		"languagechange",
		() => {
			if (navigator2) language.value = navigator2.language;
		},
		{ passive: true },
	);
	return {
		isSupported,
		language,
	};
});
/** @line 5477 */
(function If(e = {}) {
	let { window: t = $ } = e,
		n = t?.navigator,
		r = q(() => n && "language" in n),
		o = b(n?.language);
	return (
		A(
			t,
			"languagechange",
			() => {
				n && (o.value = n.language);
			},
			{ passive: !0 },
		),
		{ isSupported: r, language: o }
	);
});
/** @line 5477 */
(function iK(e = {}) {
	let { window: t = rR } = e,
		n = null == t ? void 0 : t.navigator,
		l = rB(() => n && "language" in n),
		r = e1(null == n ? void 0 : n.language);
	return (
		rN(
			t,
			"languagechange",
			() => {
				n && (r.value = n.language);
			},
			{ passive: !0 },
		),
		{ isSupported: l, language: r }
	);
});
/** @line 5499 */
(function useNetwork(options = {}) {
	const { window: window2 = defaultWindow } = options;
	const navigator2 = window2 === null || window2 === void 0 ? void 0 : window2.navigator;
	const isSupported = /* @__PURE__ */ useSupported(() => navigator2 && "connection" in navigator2);
	const isOnline = shallowRef(true);
	const saveData = shallowRef(false);
	const offlineAt = shallowRef(void 0);
	const onlineAt = shallowRef(void 0);
	const downlink = shallowRef(void 0);
	const downlinkMax = shallowRef(void 0);
	const rtt = shallowRef(void 0);
	const effectiveType = shallowRef(void 0);
	const type = shallowRef("unknown");
	const connection = isSupported.value && navigator2.connection;
	function updateNetworkInformation() {
		if (!navigator2) return;
		isOnline.value = navigator2.onLine;
		offlineAt.value = isOnline.value ? void 0 : Date.now();
		onlineAt.value = isOnline.value ? Date.now() : void 0;
		if (connection) {
			downlink.value = connection.downlink;
			downlinkMax.value = connection.downlinkMax;
			effectiveType.value = connection.effectiveType;
			rtt.value = connection.rtt;
			saveData.value = connection.saveData;
			type.value = connection.type;
		}
	}
	const listenerOptions = { passive: true };
	if (window2) {
		useEventListener(
			window2,
			"offline",
			() => {
				isOnline.value = false;
				offlineAt.value = Date.now();
			},
			listenerOptions,
		);
		useEventListener(
			window2,
			"online",
			() => {
				isOnline.value = true;
				onlineAt.value = Date.now();
			},
			listenerOptions,
		);
	}
	if (connection) useEventListener(connection, "change", updateNetworkInformation, listenerOptions);
	updateNetworkInformation();
	return {
		isSupported,
		isOnline: shallowReadonly(isOnline),
		saveData: shallowReadonly(saveData),
		offlineAt: shallowReadonly(offlineAt),
		onlineAt: shallowReadonly(onlineAt),
		downlink: shallowReadonly(downlink),
		downlinkMax: shallowReadonly(downlinkMax),
		effectiveType: shallowReadonly(effectiveType),
		rtt: shallowReadonly(rtt),
		type: shallowReadonly(type),
	};
});
/** @line 5499 */
(function Cs(e = {}) {
	let { window: t = $ } = e,
		n = t?.navigator,
		r = q(() => n && "connection" in n),
		o = b(!0),
		i = b(!1),
		s = b(void 0),
		l = b(void 0),
		a = b(void 0),
		c = b(void 0),
		u = b(void 0),
		f = b(void 0),
		d = b("unknown"),
		p = r.value && n.connection;
	function h() {
		n &&
			((o.value = n.onLine),
			(s.value = o.value ? void 0 : Date.now()),
			(l.value = o.value ? Date.now() : void 0),
			p &&
				((a.value = p.downlink),
				(c.value = p.downlinkMax),
				(f.value = p.effectiveType),
				(u.value = p.rtt),
				(i.value = p.saveData),
				(d.value = p.type)));
	}
	let y = { passive: !0 };
	return (
		t &&
			(A(
				t,
				"offline",
				() => {
					((o.value = !1), (s.value = Date.now()));
				},
				y,
			),
			A(
				t,
				"online",
				() => {
					((o.value = !0), (l.value = Date.now()));
				},
				y,
			)),
		p && A(p, "change", h, y),
		h(),
		{
			isSupported: r,
			isOnline: U(o),
			saveData: U(i),
			offlineAt: U(s),
			onlineAt: U(l),
			downlink: U(a),
			downlinkMax: U(c),
			effectiveType: U(f),
			rtt: U(u),
			type: U(d),
		}
	);
});
/** @line 5499 */
(function iQ(e = {}) {
	let { window: t = rR } = e,
		n = null == t ? void 0 : t.navigator,
		l = rB(() => n && "connection" in n),
		r = e1(!0),
		a = e1(!1),
		i = e1(void 0),
		u = e1(void 0),
		o = e1(void 0),
		s = e1(void 0),
		c = e1(void 0),
		v = e1(void 0),
		f = e1("unknown"),
		d = l.value && n.connection;
	function p() {
		n &&
			((r.value = n.onLine),
			(i.value = r.value ? void 0 : Date.now()),
			(u.value = r.value ? Date.now() : void 0),
			d &&
				((o.value = d.downlink),
				(s.value = d.downlinkMax),
				(v.value = d.effectiveType),
				(c.value = d.rtt),
				(a.value = d.saveData),
				(f.value = d.type)));
	}
	let h = { passive: !0 };
	return (
		t &&
			(rN(
				t,
				"offline",
				() => {
					((r.value = !1), (i.value = Date.now()));
				},
				h,
			),
			rN(
				t,
				"online",
				() => {
					((r.value = !0), (u.value = Date.now()));
				},
				h,
			)),
		d && rN(d, "change", p, h),
		p(),
		{
			isSupported: l,
			isOnline: eH(r),
			saveData: eH(a),
			offlineAt: eH(i),
			onlineAt: eH(u),
			downlink: eH(o),
			downlinkMax: eH(s),
			effectiveType: eH(v),
			rtt: eH(c),
			type: eH(f),
		}
	);
});
/** @line 5513 */
(function updateNetworkInformation() {
	if (!navigator2) return;
	isOnline.value = navigator2.onLine;
	offlineAt.value = isOnline.value ? void 0 : Date.now();
	onlineAt.value = isOnline.value ? Date.now() : void 0;
	if (connection) {
		downlink.value = connection.downlink;
		downlinkMax.value = connection.downlinkMax;
		effectiveType.value = connection.effectiveType;
		rtt.value = connection.rtt;
		saveData.value = connection.saveData;
		type.value = connection.type;
	}
});
/** @line 5513 */
(function h() {
	n &&
		((o.value = n.onLine),
		(s.value = o.value ? void 0 : Date.now()),
		(l.value = o.value ? Date.now() : void 0),
		p &&
			((a.value = p.downlink),
			(c.value = p.downlinkMax),
			(f.value = p.effectiveType),
			(u.value = p.rtt),
			(i.value = p.saveData),
			(d.value = p.type)));
});
/** @line 5555 */
(function useNow(options = {}) {
	const { controls: exposeControls = false, scheduler = useRafFn } = options;
	const now2 = shallowRef(/* @__PURE__ */ new Date());
	const update = () => (now2.value = /* @__PURE__ */ new Date());
	const controls = scheduler(update);
	if (exposeControls)
		return {
			now: now2,
			...controls,
		};
	else return now2;
});
/** @line 5555 */
(function Ao(e = {}) {
	let { controls: t = !1, scheduler: n = ot } = e,
		r = b(new Date()),
		i = n(() => (r.value = new Date()));
	return t ? { now: r, ...i } : r;
});
/** @line 5573 */
(function useObjectUrl(object) {
	const url = shallowRef();
	const release = () => {
		if (url.value) URL.revokeObjectURL(url.value);
		url.value = void 0;
	};
	watch2(
		() => toValue(object),
		(newObject) => {
			release();
			if (newObject) url.value = URL.createObjectURL(newObject);
		},
		{ immediate: true },
	);
	tryOnScopeDispose(release);
	return shallowReadonly(url);
});
/** @line 5588 */
(function useClamp(value, min, max) {
	if (typeof value === "function" || isReadonly(value))
		return computed2(() => clamp(toValue(value), toValue(min), toValue(max)));
	const _value = ref(value);
	return computed2({
		get() {
			return (_value.value = clamp(_value.value, toValue(min), toValue(max)));
		},
		set(value2) {
			_value.value = clamp(value2, toValue(min), toValue(max));
		},
	});
});
/** @line 5588 */
(function Ji(e, t, n) {
	if (typeof e == "function" || fe(e)) return C(() => nn(g(e), g(t), g(n)));
	let r = J(e);
	return C({
		get() {
			return (r.value = nn(r.value, g(t), g(n)));
		},
		set(o) {
			r.value = nn(o, g(t), g(n));
		},
	});
});
/** @line 5588 */
(function i1(e, t, n) {
	if ("function" == typeof e || eY(e)) return t3(() => nq(e4(e), e4(t), e4(n)));
	let l = e0(e);
	return t3({
		get: () => (l.value = nq(l.value, e4(t), e4(n))),
		set(e) {
			l.value = nq(e, e4(t), e4(n));
		},
	});
});
/** @line 5601 */
(function useOffsetPagination(options) {
	const {
		total = Number.POSITIVE_INFINITY,
		pageSize = 10,
		page = 1,
		onPageChange = noop,
		onPageSizeChange = noop,
		onPageCountChange = noop,
	} = options;
	const currentPageSize = /* @__PURE__ */ useClamp(pageSize, 1, Number.POSITIVE_INFINITY);
	const pageCount = computed2(() =>
		Math.max(1, Math.ceil(toValue(total) / toValue(currentPageSize))),
	);
	const currentPage = /* @__PURE__ */ useClamp(page, 1, pageCount);
	const isFirstPage = computed2(() => currentPage.value === 1);
	const isLastPage = computed2(() => currentPage.value === pageCount.value);
	if (isRef(page)) syncRef(page, currentPage, { direction: isReadonly(page) ? "ltr" : "both" });
	if (isRef(pageSize))
		syncRef(pageSize, currentPageSize, { direction: isReadonly(pageSize) ? "ltr" : "both" });
	function prev() {
		currentPage.value--;
	}
	function next() {
		currentPage.value++;
	}
	const returnValue = {
		currentPage,
		currentPageSize,
		pageCount,
		isFirstPage,
		isLastPage,
		prev,
		next,
	};
	watch2(currentPage, () => {
		onPageChange(reactive(returnValue));
	});
	watch2(currentPageSize, () => {
		onPageSizeChange(reactive(returnValue));
	});
	watch2(pageCount, () => {
		onPageCountChange(reactive(returnValue));
	});
	return returnValue;
});
/** @line 5601 */
(function Ff(e) {
	let {
			total: t = Number.POSITIVE_INFINITY,
			pageSize: n = 10,
			page: r = 1,
			onPageChange: o = X,
			onPageSizeChange: i = X,
			onPageCountChange: s = X,
		} = e,
		l = Ji(n, 1, Number.POSITIVE_INFINITY),
		a = C(() => Math.max(1, Math.ceil(g(t) / g(l)))),
		c = Ji(r, 1, a),
		u = C(() => c.value === 1),
		f = C(() => c.value === a.value);
	(z(r) && tr(r, c, { direction: fe(r) ? "ltr" : "both" }),
		z(n) && tr(n, l, { direction: fe(n) ? "ltr" : "both" }));
	function d() {
		c.value--;
	}
	function p() {
		c.value++;
	}
	let h = {
		currentPage: c,
		currentPageSize: l,
		pageCount: a,
		isFirstPage: u,
		isLastPage: f,
		prev: d,
		next: p,
	};
	return (
		M(c, () => {
			o(re(h));
		}),
		M(l, () => {
			i(re(h));
		}),
		M(a, () => {
			s(re(h));
		}),
		h
	);
});
/** @line 5658 */
(function usePageLeave(options = {}) {
	const { window: window2 = defaultWindow } = options;
	const isLeft = shallowRef(false);
	const handler = (event) => {
		if (!window2) return;
		event = event || window2.event;
		const from = event.relatedTarget || event.toElement;
		isLeft.value = !from;
	};
	if (window2) {
		const listenerOptions = { passive: true };
		useEventListener(window2, "mouseout", handler, listenerOptions);
		useEventListener(window2.document, "mouseleave", handler, listenerOptions);
		useEventListener(window2.document, "mouseenter", handler, listenerOptions);
	}
	return isLeft;
});
/** @line 5658 */
(function Hf(e = {}) {
	let { window: t = $ } = e,
		n = b(!1),
		r = (o) => {
			if (!t) return;
			o = o || t.event;
			let i = o.relatedTarget || o.toElement;
			n.value = !i;
		};
	if (t) {
		let o = { passive: !0 };
		(A(t, "mouseout", r, o), A(t.document, "mouseleave", r, o), A(t.document, "mouseenter", r, o));
	}
	return n;
});
/** @line 5658 */
(function i3(e = {}) {
	let { window: t = rR } = e,
		n = e1(!1),
		l = (e) => {
			t && (n.value = !((e = e || t.event).relatedTarget || e.toElement));
		};
	if (t) {
		let e = { passive: !0 };
		(rN(t, "mouseout", l, e),
			rN(t.document, "mouseleave", l, e),
			rN(t.document, "mouseenter", l, e));
	}
	return n;
});
/** @line 5661 */
(event) => {
	if (!window2) return;
	event = event || window2.event;
	const from = event.relatedTarget || event.toElement;
	isLeft.value = !from;
};
/** @line 5683 */
(function useScreenOrientation(options = {}) {
	const { window: window2 = defaultWindow } = options;
	const isSupported = /* @__PURE__ */ useSupported(
		() => window2 && "screen" in window2 && "orientation" in window2.screen,
	);
	const screenOrientation = isSupported.value ? window2.screen.orientation : {};
	const orientation = shallowRef(screenOrientation.type);
	const angle = shallowRef(screenOrientation.angle || 0);
	if (isSupported.value)
		useEventListener(
			window2,
			"orientationchange",
			() => {
				orientation.value = screenOrientation.type;
				angle.value = screenOrientation.angle;
			},
			{ passive: true },
		);
	const lockOrientation = (type) => {
		if (isSupported.value && typeof screenOrientation.lock === "function")
			return screenOrientation.lock(type);
		return Promise.reject(/* @__PURE__ */ new Error("Not supported"));
	};
	const unlockOrientation = () => {
		if (isSupported.value && typeof screenOrientation.unlock === "function")
			screenOrientation.unlock();
	};
	return {
		isSupported,
		orientation,
		angle,
		lockOrientation,
		unlockOrientation,
	};
});
/** @line 5683 */
(function As(e = {}) {
	let { window: t = $ } = e,
		n = q(() => t && "screen" in t && "orientation" in t.screen),
		r = n.value ? t.screen.orientation : {},
		o = b(r.type),
		i = b(r.angle || 0);
	return (
		n.value &&
			A(
				t,
				"orientationchange",
				() => {
					((o.value = r.type), (i.value = r.angle));
				},
				{ passive: !0 },
			),
		{
			isSupported: n,
			orientation: o,
			angle: i,
			lockOrientation: (a) =>
				n.value && typeof r.lock == "function"
					? r.lock(a)
					: Promise.reject(new Error("Not supported")),
			unlockOrientation: () => {
				n.value && typeof r.unlock == "function" && r.unlock();
			},
		}
	);
});
/** @line 5683 */
(function i4(e = {}) {
	let { window: t = rR } = e,
		n = rB(() => t && "screen" in t && "orientation" in t.screen),
		l = n.value ? t.screen.orientation : {},
		r = e1(l.type),
		a = e1(l.angle || 0);
	return (
		n.value &&
			rN(
				t,
				"orientationchange",
				() => {
					((r.value = l.type), (a.value = l.angle));
				},
				{ passive: !0 },
			),
		{
			isSupported: n,
			orientation: r,
			angle: a,
			lockOrientation: (e) =>
				n.value && "function" == typeof l.lock ? l.lock(e) : Promise.reject(Error("Not supported")),
			unlockOrientation: () => {
				n.value && "function" == typeof l.unlock && l.unlock();
			},
		}
	);
});
/** @line 5716 */
(function useParallax(target, options = {}) {
	const {
		deviceOrientationTiltAdjust = (i) => i,
		deviceOrientationRollAdjust = (i) => i,
		mouseTiltAdjust = (i) => i,
		mouseRollAdjust = (i) => i,
		window: window2 = defaultWindow,
	} = options;
	const orientation = reactive(/* @__PURE__ */ useDeviceOrientation({ window: window2 }));
	const screenOrientation = reactive(/* @__PURE__ */ useScreenOrientation({ window: window2 }));
	const {
		elementX: x,
		elementY: y,
		elementWidth: width,
		elementHeight: height,
	} = useMouseInElement(target, {
		handleOutside: false,
		window: window2,
	});
	const source = computed2(() => {
		if (
			orientation.isSupported &&
			((orientation.alpha != null && orientation.alpha !== 0) ||
				(orientation.gamma != null && orientation.gamma !== 0))
		)
			return "deviceOrientation";
		return "mouse";
	});
	return {
		roll: computed2(() => {
			if (source.value === "deviceOrientation") {
				let value;
				switch (screenOrientation.orientation) {
					case "landscape-primary":
						value = orientation.gamma / 90;
						break;
					case "landscape-secondary":
						value = -orientation.gamma / 90;
						break;
					case "portrait-primary":
						value = -orientation.beta / 90;
						break;
					case "portrait-secondary":
						value = orientation.beta / 90;
						break;
					default:
						value = -orientation.beta / 90;
				}
				return deviceOrientationRollAdjust(value);
			} else {
				const value = -(y.value - height.value / 2) / height.value;
				return mouseRollAdjust(value);
			}
		}),
		tilt: computed2(() => {
			if (source.value === "deviceOrientation") {
				let value;
				switch (screenOrientation.orientation) {
					case "landscape-primary":
						value = orientation.beta / 90;
						break;
					case "landscape-secondary":
						value = -orientation.beta / 90;
						break;
					case "portrait-primary":
						value = orientation.gamma / 90;
						break;
					case "portrait-secondary":
						value = -orientation.gamma / 90;
						break;
					default:
						value = orientation.gamma / 90;
				}
				return deviceOrientationTiltAdjust(value);
			} else {
				const value = (x.value - width.value / 2) / width.value;
				return mouseTiltAdjust(value);
			}
		}),
		source,
	};
});
/** @line 5716 */
(function Uf(e, t = {}) {
	let {
			deviceOrientationTiltAdjust: n = (h) => h,
			deviceOrientationRollAdjust: r = (h) => h,
			mouseTiltAdjust: o = (h) => h,
			mouseRollAdjust: i = (h) => h,
			window: s = $,
		} = t,
		l = re(_s({ window: s })),
		a = re(As({ window: s })),
		{
			elementX: c,
			elementY: u,
			elementWidth: f,
			elementHeight: d,
		} = Ds(e, { handleOutside: !1, window: s }),
		p = C(() =>
			l.isSupported && ((l.alpha != null && l.alpha !== 0) || (l.gamma != null && l.gamma !== 0))
				? "deviceOrientation"
				: "mouse",
		);
	return {
		roll: C(() => {
			if (p.value === "deviceOrientation") {
				let h;
				switch (a.orientation) {
					case "landscape-primary":
						h = l.gamma / 90;
						break;
					case "landscape-secondary":
						h = -l.gamma / 90;
						break;
					case "portrait-primary":
						h = -l.beta / 90;
						break;
					case "portrait-secondary":
						h = l.beta / 90;
						break;
					default:
						h = -l.beta / 90;
				}
				return r(h);
			} else {
				let h = -(u.value - d.value / 2) / d.value;
				return i(h);
			}
		}),
		tilt: C(() => {
			if (p.value === "deviceOrientation") {
				let h;
				switch (a.orientation) {
					case "landscape-primary":
						h = l.beta / 90;
						break;
					case "landscape-secondary":
						h = -l.beta / 90;
						break;
					case "portrait-primary":
						h = l.gamma / 90;
						break;
					case "portrait-secondary":
						h = -l.gamma / 90;
						break;
					default:
						h = l.gamma / 90;
				}
				return n(h);
			} else {
				let h = (c.value - f.value / 2) / f.value;
				return o(h);
			}
		}),
		source: p,
	};
});
/** @line 5716 */
(function i5(e, t = {}) {
	let {
			deviceOrientationTiltAdjust: n = (e) => e,
			deviceOrientationRollAdjust: l = (e) => e,
			mouseTiltAdjust: r = (e) => e,
			mouseRollAdjust: a = (e) => e,
			window: i = rR,
		} = t,
		u = eB(aK({ window: i })),
		o = eB(i4({ window: i })),
		{
			elementX: s,
			elementY: c,
			elementWidth: v,
			elementHeight: f,
		} = iX(e, { handleOutside: !1, window: i }),
		d = t3(() =>
			u.isSupported && ((null != u.alpha && 0 !== u.alpha) || (null != u.gamma && 0 !== u.gamma))
				? "deviceOrientation"
				: "mouse",
		);
	return {
		roll: t3(() => {
			if ("deviceOrientation" !== d.value) return a(-(c.value - f.value / 2) / f.value);
			{
				let e;
				switch (o.orientation) {
					case "landscape-primary":
						e = u.gamma / 90;
						break;
					case "landscape-secondary":
						e = -u.gamma / 90;
						break;
					case "portrait-primary":
					default:
						e = -u.beta / 90;
						break;
					case "portrait-secondary":
						e = u.beta / 90;
				}
				return l(e);
			}
		}),
		tilt: t3(() => {
			if ("deviceOrientation" !== d.value) return r((s.value - v.value / 2) / v.value);
			{
				let e;
				switch (o.orientation) {
					case "landscape-primary":
						e = u.beta / 90;
						break;
					case "landscape-secondary":
						e = -u.beta / 90;
						break;
					case "portrait-primary":
					default:
						e = u.gamma / 90;
						break;
					case "portrait-secondary":
						e = -u.gamma / 90;
				}
				return n(e);
			}
		}),
		source: d,
	};
});
/** @line 5724 */
() => {
	if (
		orientation.isSupported &&
		((orientation.alpha != null && orientation.alpha !== 0) ||
			(orientation.gamma != null && orientation.gamma !== 0))
	)
		return "deviceOrientation";
	return "mouse";
};
/** @line 5724 */
() =>
	l.isSupported && ((l.alpha != null && l.alpha !== 0) || (l.gamma != null && l.gamma !== 0))
		? "deviceOrientation"
		: "mouse";
/** @line 5724 */
() =>
	u.isSupported && ((null != u.alpha && 0 !== u.alpha) || (null != u.gamma && 0 !== u.gamma))
		? "deviceOrientation"
		: "mouse";
/** @line 5729 */
() => {
	if (source.value === "deviceOrientation") {
		let value;
		switch (screenOrientation.orientation) {
			case "landscape-primary":
				value = orientation.gamma / 90;
				break;
			case "landscape-secondary":
				value = -orientation.gamma / 90;
				break;
			case "portrait-primary":
				value = -orientation.beta / 90;
				break;
			case "portrait-secondary":
				value = orientation.beta / 90;
				break;
			default:
				value = -orientation.beta / 90;
		}
		return deviceOrientationRollAdjust(value);
	} else {
		const value = -(y.value - height.value / 2) / height.value;
		return mouseRollAdjust(value);
	}
};
/** @line 5729 */
() => {
	if ("deviceOrientation" !== d.value) return a(-(c.value - f.value / 2) / f.value);
	{
		let e;
		switch (o.orientation) {
			case "landscape-primary":
				e = u.gamma / 90;
				break;
			case "landscape-secondary":
				e = -u.gamma / 90;
				break;
			case "portrait-primary":
			default:
				e = -u.beta / 90;
				break;
			case "portrait-secondary":
				e = u.beta / 90;
		}
		return l(e);
	}
};
/** @line 5753 */
() => {
	if (source.value === "deviceOrientation") {
		let value;
		switch (screenOrientation.orientation) {
			case "landscape-primary":
				value = orientation.beta / 90;
				break;
			case "landscape-secondary":
				value = -orientation.beta / 90;
				break;
			case "portrait-primary":
				value = orientation.gamma / 90;
				break;
			case "portrait-secondary":
				value = -orientation.gamma / 90;
				break;
			default:
				value = orientation.gamma / 90;
		}
		return deviceOrientationTiltAdjust(value);
	} else {
		const value = (x.value - width.value / 2) / width.value;
		return mouseTiltAdjust(value);
	}
};
/** @line 5753 */
() => {
	if ("deviceOrientation" !== d.value) return r((s.value - v.value / 2) / v.value);
	{
		let e;
		switch (o.orientation) {
			case "landscape-primary":
				e = u.beta / 90;
				break;
			case "landscape-secondary":
				e = -u.beta / 90;
				break;
			case "portrait-primary":
			default:
				e = u.gamma / 90;
				break;
			case "portrait-secondary":
				e = -u.gamma / 90;
		}
		return n(e);
	}
};
/** @line 5781 */
(function useParentElement(element = useCurrentElement()) {
	const parentElement = shallowRef();
	const update = () => {
		const el = unrefElement(element);
		if (el) parentElement.value = el.parentElement;
	};
	tryOnMounted(update);
	watch2(() => toValue(element), update);
	return parentElement;
});
/** @line 5781 */
(function jf(e = ms()) {
	let t = b(),
		n = () => {
			let r = B(e);
			r && (t.value = r.parentElement);
		};
	return (le(n), M(() => g(e), n), t);
});
/** @line 5798 */
(function usePerformanceObserver(options, callback) {
	const { window: window2 = defaultWindow, immediate = true, ...performanceOptions } = options;
	const isSupported = /* @__PURE__ */ useSupported(
		() => window2 && "PerformanceObserver" in window2,
	);
	let observer;
	const stop2 = () => {
		observer === null || observer === void 0 || observer.disconnect();
	};
	const start = () => {
		if (isSupported.value) {
			stop2();
			observer = new PerformanceObserver(callback);
			observer.observe(performanceOptions);
		}
	};
	tryOnScopeDispose(stop2);
	if (immediate) start();
	return {
		isSupported,
		start,
		stop: stop2,
	};
});
/** @line 5798 */
(function Bf(e, t) {
	let { window: n = $, immediate: r = !0, ...o } = e,
		i = q(() => n && "PerformanceObserver" in n),
		s,
		l = () => {
			s?.disconnect();
		},
		a = () => {
			i.value && (l(), (s = new PerformanceObserver(t)), s.observe(o));
		};
	return (K(l), r && a(), { isSupported: i, start: a, stop: l });
});
/** @line 5798 */
(function i9(e, t) {
	let n,
		{ window: l = rR, immediate: r = !0, ...a } = e,
		i = rB(() => l && "PerformanceObserver" in l),
		u = () => {
			null == n || n.disconnect();
		},
		o = () => {
			i.value && (u(), (n = new PerformanceObserver(t)).observe(a));
		};
	return (nP(u), r && o(), { isSupported: i, start: o, stop: u });
});
/** @line 5840 */
(function usePointer(options = {}) {
	const { target = defaultWindow } = options;
	const isInside = shallowRef(false);
	const state = shallowRef(options.initialValue || {});
	Object.assign(state.value, defaultState, state.value);
	const handler = (event) => {
		isInside.value = true;
		if (options.pointerTypes && !options.pointerTypes.includes(event.pointerType)) return;
		state.value = objectPick(event, keys, false);
	};
	if (target) {
		const listenerOptions = { passive: true };
		useEventListener(target, ["pointerdown", "pointermove", "pointerup"], handler, listenerOptions);
		useEventListener(
			target,
			["pointerleave", "pointercancel"],
			() => (isInside.value = false),
			listenerOptions,
		);
	}
	return {
		...toRefs2(state),
		isInside,
	};
});
/** @line 5840 */
(function zf(e = {}) {
	let { target: t = $ } = e,
		n = b(!1),
		r = b(e.initialValue || {});
	Object.assign(r.value, Vs, r.value);
	let o = (i) => {
		((n.value = !0),
			!(e.pointerTypes && !e.pointerTypes.includes(i.pointerType)) && (r.value = io(i, Wf, !1)));
	};
	if (t) {
		let i = { passive: !0 };
		(A(t, ["pointerdown", "pointermove", "pointerup"], o, i),
			A(t, ["pointerleave", "pointercancel"], () => (n.value = !1), i));
	}
	return { ...nr(r), isInside: n };
});
/** @line 5840 */
(function ut(e = {}) {
	let { target: t = rR } = e,
		n = e1(!1),
		l = e1(e.initialValue || {});
	if ((Object.assign(l.value, i7, l.value), t)) {
		let r = { passive: !0 };
		(rN(
			t,
			["pointerdown", "pointermove", "pointerup"],
			(t) => {
				((n.value = !0),
					(!e.pointerTypes || e.pointerTypes.includes(t.pointerType)) && (l.value = le(t, ue, !1)));
			},
			r,
		),
			rN(t, ["pointerleave", "pointercancel"], () => (n.value = !1), r));
	}
	return { ...lz(l), isInside: n };
});
/** @line 5845 */
(event) => {
	isInside.value = true;
	if (options.pointerTypes && !options.pointerTypes.includes(event.pointerType)) return;
	state.value = objectPick(event, keys, false);
};
/** @line 5845 */
(i) => {
	((n.value = !0),
		!(e.pointerTypes && !e.pointerTypes.includes(i.pointerType)) && (r.value = io(i, Wf, !1)));
};
/** @line 5845 */
(t) => {
	((n.value = !0),
		(!e.pointerTypes || e.pointerTypes.includes(t.pointerType)) && (l.value = le(t, ue, !1)));
};
/** @line 5874 */
(function usePointerLock(target, options = {}) {
	const { document: document2 = defaultDocument } = options;
	const isSupported = /* @__PURE__ */ useSupported(
		() => document2 && "pointerLockElement" in document2,
	);
	const element = shallowRef();
	const triggerElement = shallowRef();
	let targetElement;
	if (isSupported.value) {
		const listenerOptions = { passive: true };
		useEventListener(
			document2,
			"pointerlockchange",
			() => {
				var _pointerLockElement;
				const currentElement =
					(_pointerLockElement = document2.pointerLockElement) !== null &&
					_pointerLockElement !== void 0
						? _pointerLockElement
						: element.value;
				if (targetElement && currentElement === targetElement) {
					element.value = document2.pointerLockElement;
					if (!element.value) targetElement = triggerElement.value = null;
				}
			},
			listenerOptions,
		);
		useEventListener(
			document2,
			"pointerlockerror",
			() => {
				var _pointerLockElement2;
				const currentElement =
					(_pointerLockElement2 = document2.pointerLockElement) !== null &&
					_pointerLockElement2 !== void 0
						? _pointerLockElement2
						: element.value;
				if (targetElement && currentElement === targetElement) {
					const action = document2.pointerLockElement ? "release" : "acquire";
					throw new Error(`Failed to ${action} pointer lock.`);
				}
			},
			listenerOptions,
		);
	}
	async function lock(e) {
		var _unrefElement;
		if (!isSupported.value) throw new Error("Pointer Lock API is not supported by your browser.");
		triggerElement.value = e instanceof Event ? e.currentTarget : null;
		targetElement =
			e instanceof Event
				? (_unrefElement = unrefElement(target)) !== null && _unrefElement !== void 0
					? _unrefElement
					: triggerElement.value
				: unrefElement(e);
		if (!targetElement) throw new Error("Target element undefined.");
		targetElement.requestPointerLock();
		return await until(element).toBe(targetElement);
	}
	async function unlock() {
		if (!element.value) return false;
		document2.exitPointerLock();
		await until(element).toBeNull();
		return true;
	}
	return {
		isSupported,
		element,
		triggerElement,
		lock,
		unlock,
	};
});
/** @line 5874 */
(function Kf(e, t = {}) {
	let { document: n = ge } = t,
		r = q(() => n && "pointerLockElement" in n),
		o = b(),
		i = b(),
		s;
	if (r.value) {
		let c = { passive: !0 };
		(A(
			n,
			"pointerlockchange",
			() => {
				var u;
				let f = (u = n.pointerLockElement) !== null && u !== void 0 ? u : o.value;
				s && f === s && ((o.value = n.pointerLockElement), o.value || (s = i.value = null));
			},
			c,
		),
			A(
				n,
				"pointerlockerror",
				() => {
					var u;
					let f = (u = n.pointerLockElement) !== null && u !== void 0 ? u : o.value;
					if (s && f === s) {
						let d = n.pointerLockElement ? "release" : "acquire";
						throw new Error(`Failed to ${d} pointer lock.`);
					}
				},
				c,
			));
	}
	async function l(c) {
		var u;
		if (!r.value) throw new Error("Pointer Lock API is not supported by your browser.");
		if (
			((i.value = c instanceof Event ? c.currentTarget : null),
			(s = c instanceof Event ? ((u = B(e)) !== null && u !== void 0 ? u : i.value) : B(c)),
			!s)
		)
			throw new Error("Target element undefined.");
		return (s.requestPointerLock(), await $t(o).toBe(s));
	}
	async function a() {
		return o.value ? (n.exitPointerLock(), await $t(o).toBeNull(), !0) : !1;
	}
	return { isSupported: r, element: o, triggerElement: i, lock: l, unlock: a };
});
/** @line 5874 */
(function un(e, t = {}) {
	let n,
		{ document: l = rM } = t,
		r = rB(() => l && "pointerLockElement" in l),
		a = e1(),
		i = e1();
	if (r.value) {
		let e = { passive: !0 };
		(rN(
			l,
			"pointerlockchange",
			() => {
				var e;
				let t = null != (e = l.pointerLockElement) ? e : a.value;
				n && t === n && ((a.value = l.pointerLockElement), a.value || (n = i.value = null));
			},
			e,
		),
			rN(
				l,
				"pointerlockerror",
				() => {
					var e;
					let t = null != (e = l.pointerLockElement) ? e : a.value;
					if (n && t === n) {
						let e = l.pointerLockElement ? "release" : "acquire";
						throw Error(`Failed to ${e} pointer lock.`);
					}
				},
				e,
			));
	}
	return {
		isSupported: r,
		element: a,
		triggerElement: i,
		lock: async function (t) {
			var l;
			if (!r.value) throw Error("Pointer Lock API is not supported by your browser.");
			if (
				((i.value = t instanceof Event ? t.currentTarget : null),
				!(n = t instanceof Event ? (null != (l = rj(e)) ? l : i.value) : rj(t)))
			)
				throw Error("Target element undefined.");
			return (n.requestPointerLock(), await lY(a).toBe(n));
		},
		unlock: async function () {
			return !!a.value && (l.exitPointerLock(), await lY(a).toBeNull(), !0);
		},
	};
});
/** @line 5882 */
() => {
	var _pointerLockElement;
	const currentElement =
		(_pointerLockElement = document2.pointerLockElement) !== null && _pointerLockElement !== void 0
			? _pointerLockElement
			: element.value;
	if (targetElement && currentElement === targetElement) {
		element.value = document2.pointerLockElement;
		if (!element.value) targetElement = triggerElement.value = null;
	}
};
/** @line 5882 */
() => {
	var u;
	let f = (u = n.pointerLockElement) !== null && u !== void 0 ? u : o.value;
	s && f === s && ((o.value = n.pointerLockElement), o.value || (s = i.value = null));
};
/** @line 5882 */
() => {
	var e;
	let t = null != (e = l.pointerLockElement) ? e : a.value;
	n && t === n && ((a.value = l.pointerLockElement), a.value || (n = i.value = null));
};
/** @line 5890 */
() => {
	var _pointerLockElement2;
	const currentElement =
		(_pointerLockElement2 = document2.pointerLockElement) !== null &&
		_pointerLockElement2 !== void 0
			? _pointerLockElement2
			: element.value;
	if (targetElement && currentElement === targetElement) {
		const action = document2.pointerLockElement ? "release" : "acquire";
		throw new Error(`Failed to ${action} pointer lock.`);
	}
};
/** @line 5890 */
() => {
	var e;
	let t = null != (e = l.pointerLockElement) ? e : a.value;
	if (n && t === n) {
		let e = l.pointerLockElement ? "release" : "acquire";
		throw Error(`Failed to ${e} pointer lock.`);
	}
};
/** @line 5899 */
(async function lock(e) {
	var _unrefElement;
	if (!isSupported.value) throw new Error("Pointer Lock API is not supported by your browser.");
	triggerElement.value = e instanceof Event ? e.currentTarget : null;
	targetElement =
		e instanceof Event
			? (_unrefElement = unrefElement(target)) !== null && _unrefElement !== void 0
				? _unrefElement
				: triggerElement.value
			: unrefElement(e);
	if (!targetElement) throw new Error("Target element undefined.");
	targetElement.requestPointerLock();
	return await until(element).toBe(targetElement);
});
/** @line 5899 */
(async function l(c) {
	var u;
	if (!r.value) throw new Error("Pointer Lock API is not supported by your browser.");
	if (
		((i.value = c instanceof Event ? c.currentTarget : null),
		(s = c instanceof Event ? ((u = B(e)) !== null && u !== void 0 ? u : i.value) : B(c)),
		!s)
	)
		throw new Error("Target element undefined.");
	return (s.requestPointerLock(), await $t(o).toBe(s));
});
/** @line 5899 */
(async function (t) {
	var l;
	if (!r.value) throw Error("Pointer Lock API is not supported by your browser.");
	if (
		((i.value = t instanceof Event ? t.currentTarget : null),
		!(n = t instanceof Event ? (null != (l = rj(e)) ? l : i.value) : rj(t)))
	)
		throw Error("Target element undefined.");
	return (n.requestPointerLock(), await lY(a).toBe(n));
});
/** @line 5930 */
(function usePointerSwipe(target, options = {}) {
	const targetRef = toRef2(target);
	const { threshold = 50, onSwipe, onSwipeEnd, onSwipeStart, disableTextSelect = false } = options;
	const posStart = reactive({
		x: 0,
		y: 0,
	});
	const updatePosStart = (x, y) => {
		posStart.x = x;
		posStart.y = y;
	};
	const posEnd = reactive({
		x: 0,
		y: 0,
	});
	const updatePosEnd = (x, y) => {
		posEnd.x = x;
		posEnd.y = y;
	};
	const distanceX = computed2(() => posStart.x - posEnd.x);
	const distanceY = computed2(() => posStart.y - posEnd.y);
	const { max, abs } = Math;
	const isThresholdExceeded = computed2(
		() => max(abs(distanceX.value), abs(distanceY.value)) >= threshold,
	);
	const isSwiping = shallowRef(false);
	const isPointerDown = shallowRef(false);
	const direction = computed2(() => {
		if (!isThresholdExceeded.value) return "none";
		if (abs(distanceX.value) > abs(distanceY.value)) return distanceX.value > 0 ? "left" : "right";
		else return distanceY.value > 0 ? "up" : "down";
	});
	const eventIsAllowed = (e) => {
		var _ref, _options$pointerTypes, _options$pointerTypes2;
		const isReleasingButton = e.buttons === 0;
		const isPrimaryButton = e.buttons === 1;
		return (_ref =
			(_options$pointerTypes =
				(_options$pointerTypes2 = options.pointerTypes) === null ||
				_options$pointerTypes2 === void 0
					? void 0
					: _options$pointerTypes2.includes(e.pointerType)) !== null &&
			_options$pointerTypes !== void 0
				? _options$pointerTypes
				: isReleasingButton || isPrimaryButton) !== null && _ref !== void 0
			? _ref
			: true;
	};
	const listenerOptions = { passive: true };
	const stops = [
		useEventListener(
			target,
			"pointerdown",
			(e) => {
				if (!eventIsAllowed(e)) return;
				isPointerDown.value = true;
				const eventTarget = e.target;
				eventTarget === null ||
					eventTarget === void 0 ||
					eventTarget.setPointerCapture(e.pointerId);
				const { clientX: x, clientY: y } = e;
				updatePosStart(x, y);
				updatePosEnd(x, y);
				onSwipeStart === null || onSwipeStart === void 0 || onSwipeStart(e);
			},
			listenerOptions,
		),
		useEventListener(
			target,
			"pointermove",
			(e) => {
				if (!eventIsAllowed(e)) return;
				if (!isPointerDown.value) return;
				const { clientX: x, clientY: y } = e;
				updatePosEnd(x, y);
				if (!isSwiping.value && isThresholdExceeded.value) isSwiping.value = true;
				if (isSwiping.value) onSwipe === null || onSwipe === void 0 || onSwipe(e);
			},
			listenerOptions,
		),
		useEventListener(
			target,
			["pointerup", "pointercancel"],
			(e) => {
				if (!eventIsAllowed(e)) return;
				if (isSwiping.value)
					onSwipeEnd === null || onSwipeEnd === void 0 || onSwipeEnd(e, direction.value);
				isPointerDown.value = false;
				isSwiping.value = false;
			},
			listenerOptions,
		),
	];
	tryOnMounted(() => {
		var _targetRef$value;
		(_targetRef$value = targetRef.value) === null ||
			_targetRef$value === void 0 ||
			(_targetRef$value = _targetRef$value.style) === null ||
			_targetRef$value === void 0 ||
			_targetRef$value.setProperty("touch-action", "pan-y");
		if (disableTextSelect) {
			var _targetRef$value2, _targetRef$value3, _targetRef$value4;
			(_targetRef$value2 = targetRef.value) === null ||
				_targetRef$value2 === void 0 ||
				(_targetRef$value2 = _targetRef$value2.style) === null ||
				_targetRef$value2 === void 0 ||
				_targetRef$value2.setProperty("-webkit-user-select", "none");
			(_targetRef$value3 = targetRef.value) === null ||
				_targetRef$value3 === void 0 ||
				(_targetRef$value3 = _targetRef$value3.style) === null ||
				_targetRef$value3 === void 0 ||
				_targetRef$value3.setProperty("-ms-user-select", "none");
			(_targetRef$value4 = targetRef.value) === null ||
				_targetRef$value4 === void 0 ||
				(_targetRef$value4 = _targetRef$value4.style) === null ||
				_targetRef$value4 === void 0 ||
				_targetRef$value4.setProperty("user-select", "none");
		}
	});
	const stop2 = () => stops.forEach((s) => s());
	return {
		isSwiping: shallowReadonly(isSwiping),
		direction: shallowReadonly(direction),
		posStart: readonly(posStart),
		posEnd: readonly(posEnd),
		distanceX,
		distanceY,
		stop: stop2,
	};
});
/** @line 5930 */
(function Yf(e, t = {}) {
	let n = oe(e),
		{
			threshold: r = 50,
			onSwipe: o,
			onSwipeEnd: i,
			onSwipeStart: s,
			disableTextSelect: l = !1,
		} = t,
		a = re({ x: 0, y: 0 }),
		c = (S, D) => {
			((a.x = S), (a.y = D));
		},
		u = re({ x: 0, y: 0 }),
		f = (S, D) => {
			((u.x = S), (u.y = D));
		},
		d = C(() => a.x - u.x),
		p = C(() => a.y - u.y),
		{ max: h, abs: y } = Math,
		m = C(() => h(y(d.value), y(p.value)) >= r),
		E = b(!1),
		v = b(!1),
		_ = C(() =>
			m.value
				? y(d.value) > y(p.value)
					? d.value > 0
						? "left"
						: "right"
					: p.value > 0
						? "up"
						: "down"
				: "none",
		),
		O = (S) => {
			var D, V, k;
			let T = S.buttons === 0,
				R = S.buttons === 1;
			return (D =
				(V = (k = t.pointerTypes) === null || k === void 0 ? void 0 : k.includes(S.pointerType)) !==
					null && V !== void 0
					? V
					: T || R) !== null && D !== void 0
				? D
				: !0;
		},
		w = { passive: !0 },
		x = [
			A(
				e,
				"pointerdown",
				(S) => {
					if (!O(S)) return;
					v.value = !0;
					let D = S.target;
					D?.setPointerCapture(S.pointerId);
					let { clientX: V, clientY: k } = S;
					(c(V, k), f(V, k), s?.(S));
				},
				w,
			),
			A(
				e,
				"pointermove",
				(S) => {
					if (!O(S) || !v.value) return;
					let { clientX: D, clientY: V } = S;
					(f(D, V), !E.value && m.value && (E.value = !0), E.value && o?.(S));
				},
				w,
			),
			A(
				e,
				["pointerup", "pointercancel"],
				(S) => {
					O(S) && (E.value && i?.(S, _.value), (v.value = !1), (E.value = !1));
				},
				w,
			),
		];
	le(() => {
		var S;
		if (
			((S = n.value) === null ||
				S === void 0 ||
				(S = S.style) === null ||
				S === void 0 ||
				S.setProperty("touch-action", "pan-y"),
			l)
		) {
			var D, V, k;
			((D = n.value) === null ||
				D === void 0 ||
				(D = D.style) === null ||
				D === void 0 ||
				D.setProperty("-webkit-user-select", "none"),
				(V = n.value) === null ||
					V === void 0 ||
					(V = V.style) === null ||
					V === void 0 ||
					V.setProperty("-ms-user-select", "none"),
				(k = n.value) === null ||
					k === void 0 ||
					(k = k.style) === null ||
					k === void 0 ||
					k.setProperty("user-select", "none"));
		}
	});
	let N = () => x.forEach((S) => S());
	return {
		isSwiping: U(E),
		direction: U(_),
		posStart: Ne(a),
		posEnd: Ne(u),
		distanceX: d,
		distanceY: p,
		stop: N,
	};
});
/** @line 5930 */
(function ul(e, t = {}) {
	let n = nK(e),
		{
			threshold: l = 50,
			onSwipe: r,
			onSwipeEnd: a,
			onSwipeStart: i,
			disableTextSelect: u = !1,
		} = t,
		o = eB({ x: 0, y: 0 }),
		s = eB({ x: 0, y: 0 }),
		c = (e, t) => {
			((s.x = e), (s.y = t));
		},
		v = t3(() => o.x - s.x),
		f = t3(() => o.y - s.y),
		{ max: d, abs: p } = Math,
		h = t3(() => d(p(v.value), p(f.value)) >= l),
		m = e1(!1),
		g = e1(!1),
		y = t3(() =>
			h.value
				? p(v.value) > p(f.value)
					? v.value > 0
						? "left"
						: "right"
					: f.value > 0
						? "up"
						: "down"
				: "none",
		),
		w = (e) => {
			var n, l, r;
			let a = 0 === e.buttons,
				i = 1 === e.buttons;
			return (
				null ==
					(n =
						null != (l = null == (r = t.pointerTypes) ? void 0 : r.includes(e.pointerType))
							? l
							: a || i) || n
			);
		},
		b = { passive: !0 },
		S = [
			rN(
				e,
				"pointerdown",
				(e) => {
					if (!w(e)) return;
					g.value = !0;
					let t = e.target;
					null == t || t.setPointerCapture(e.pointerId);
					let { clientX: n, clientY: l } = e;
					((o.x = n), (o.y = l), c(n, l), null == i || i(e));
				},
				b,
			),
			rN(
				e,
				"pointermove",
				(e) => {
					if (!w(e) || !g.value) return;
					let { clientX: t, clientY: n } = e;
					(c(t, n), !m.value && h.value && (m.value = !0), m.value && (null == r || r(e)));
				},
				b,
			),
			rN(
				e,
				["pointerup", "pointercancel"],
				(e) => {
					w(e) && (m.value && (null == a || a(e, y.value)), (g.value = !1), (m.value = !1));
				},
				b,
			),
		];
	return (
		lV(() => {
			var e, t, l, r;
			(null == (e = n.value) || null == (e = e.style) || e.setProperty("touch-action", "pan-y"),
				u &&
					(null == (t = n.value) ||
						null == (t = t.style) ||
						t.setProperty("-webkit-user-select", "none"),
					null == (l = n.value) ||
						null == (l = l.style) ||
						l.setProperty("-ms-user-select", "none"),
					null == (r = n.value) || null == (r = r.style) || r.setProperty("user-select", "none")));
		}),
		{
			isSwiping: eH(m),
			direction: eH(y),
			posStart: eU(o),
			posEnd: eU(s),
			distanceX: v,
			distanceY: f,
			stop: () => S.forEach((e) => e()),
		}
	);
});
/** @line 5960 */
(e) => {
	var _ref, _options$pointerTypes, _options$pointerTypes2;
	const isReleasingButton = e.buttons === 0;
	const isPrimaryButton = e.buttons === 1;
	return (_ref =
		(_options$pointerTypes =
			(_options$pointerTypes2 = options.pointerTypes) === null || _options$pointerTypes2 === void 0
				? void 0
				: _options$pointerTypes2.includes(e.pointerType)) !== null &&
		_options$pointerTypes !== void 0
			? _options$pointerTypes
			: isReleasingButton || isPrimaryButton) !== null && _ref !== void 0
		? _ref
		: true;
};
/** @line 5960 */
(S) => {
	var D, V, k;
	let T = S.buttons === 0,
		R = S.buttons === 1;
	return (D =
		(V = (k = t.pointerTypes) === null || k === void 0 ? void 0 : k.includes(S.pointerType)) !==
			null && V !== void 0
			? V
			: T || R) !== null && D !== void 0
		? D
		: !0;
};
/** @line 5960 */
(e) => {
	var n, l, r;
	let a = 0 === e.buttons,
		i = 1 === e.buttons;
	return (
		null ==
			(n =
				null != (l = null == (r = t.pointerTypes) ? void 0 : r.includes(e.pointerType))
					? l
					: a || i) || n
	);
};
/** @line 5968 */
(e) => {
	if (!eventIsAllowed(e)) return;
	isPointerDown.value = true;
	const eventTarget = e.target;
	eventTarget === null || eventTarget === void 0 || eventTarget.setPointerCapture(e.pointerId);
	const { clientX: x, clientY: y } = e;
	updatePosStart(x, y);
	updatePosEnd(x, y);
	onSwipeStart === null || onSwipeStart === void 0 || onSwipeStart(e);
};
/** @line 5968 */
(S) => {
	if (!O(S)) return;
	v.value = !0;
	let D = S.target;
	D?.setPointerCapture(S.pointerId);
	let { clientX: V, clientY: k } = S;
	(c(V, k), f(V, k), s?.(S));
};
/** @line 5968 */
(e) => {
	if (!w(e)) return;
	g.value = !0;
	let t = e.target;
	null == t || t.setPointerCapture(e.pointerId);
	let { clientX: n, clientY: l } = e;
	((o.x = n), (o.y = l), c(n, l), null == i || i(e));
};
/** @line 5978 */
(e) => {
	if (!eventIsAllowed(e)) return;
	if (!isPointerDown.value) return;
	const { clientX: x, clientY: y } = e;
	updatePosEnd(x, y);
	if (!isSwiping.value && isThresholdExceeded.value) isSwiping.value = true;
	if (isSwiping.value) onSwipe === null || onSwipe === void 0 || onSwipe(e);
};
/** @line 5978 */
(S) => {
	if (!O(S) || !v.value) return;
	let { clientX: D, clientY: V } = S;
	(f(D, V), !E.value && m.value && (E.value = !0), E.value && o?.(S));
};
/** @line 5978 */
(e) => {
	if (!w(e) || !g.value) return;
	let { clientX: t, clientY: n } = e;
	(c(t, n), !m.value && h.value && (m.value = !0), m.value && (null == r || r(e)));
};
/** @line 5986 */
(e) => {
	if (!eventIsAllowed(e)) return;
	if (isSwiping.value)
		onSwipeEnd === null || onSwipeEnd === void 0 || onSwipeEnd(e, direction.value);
	isPointerDown.value = false;
	isSwiping.value = false;
};
/** @line 5986 */
(S) => {
	O(S) && (E.value && i?.(S, _.value), (v.value = !1), (E.value = !1));
};
/** @line 5986 */
(e) => {
	w(e) && (m.value && (null == a || a(e, y.value)), (g.value = !1), (m.value = !1));
};
/** @line 5993 */
() => {
	var _targetRef$value;
	(_targetRef$value = targetRef.value) === null ||
		_targetRef$value === void 0 ||
		(_targetRef$value = _targetRef$value.style) === null ||
		_targetRef$value === void 0 ||
		_targetRef$value.setProperty("touch-action", "pan-y");
	if (disableTextSelect) {
		var _targetRef$value2, _targetRef$value3, _targetRef$value4;
		(_targetRef$value2 = targetRef.value) === null ||
			_targetRef$value2 === void 0 ||
			(_targetRef$value2 = _targetRef$value2.style) === null ||
			_targetRef$value2 === void 0 ||
			_targetRef$value2.setProperty("-webkit-user-select", "none");
		(_targetRef$value3 = targetRef.value) === null ||
			_targetRef$value3 === void 0 ||
			(_targetRef$value3 = _targetRef$value3.style) === null ||
			_targetRef$value3 === void 0 ||
			_targetRef$value3.setProperty("-ms-user-select", "none");
		(_targetRef$value4 = targetRef.value) === null ||
			_targetRef$value4 === void 0 ||
			(_targetRef$value4 = _targetRef$value4.style) === null ||
			_targetRef$value4 === void 0 ||
			_targetRef$value4.setProperty("user-select", "none");
	}
};
/** @line 5993 */
() => {
	var S;
	if (
		((S = n.value) === null ||
			S === void 0 ||
			(S = S.style) === null ||
			S === void 0 ||
			S.setProperty("touch-action", "pan-y"),
		l)
	) {
		var D, V, k;
		((D = n.value) === null ||
			D === void 0 ||
			(D = D.style) === null ||
			D === void 0 ||
			D.setProperty("-webkit-user-select", "none"),
			(V = n.value) === null ||
				V === void 0 ||
				(V = V.style) === null ||
				V === void 0 ||
				V.setProperty("-ms-user-select", "none"),
			(k = n.value) === null ||
				k === void 0 ||
				(k = k.style) === null ||
				k === void 0 ||
				k.setProperty("user-select", "none"));
	}
};
/** @line 5993 */
() => {
	var e, t, l, r;
	(null == (e = n.value) || null == (e = e.style) || e.setProperty("touch-action", "pan-y"),
		u &&
			(null == (t = n.value) ||
				null == (t = t.style) ||
				t.setProperty("-webkit-user-select", "none"),
			null == (l = n.value) || null == (l = l.style) || l.setProperty("-ms-user-select", "none"),
			null == (r = n.value) || null == (r = r.style) || r.setProperty("user-select", "none")));
};
/** @line 6023 */
(function usePreferredColorScheme(options) {
	const isLight = useMediaQuery("(prefers-color-scheme: light)", options);
	const isDark = useMediaQuery("(prefers-color-scheme: dark)", options);
	return computed2(() => {
		if (isDark.value) return "dark";
		if (isLight.value) return "light";
		return "no-preference";
	});
});
/** @line 6023 */
(function qf(e) {
	let t = me("(prefers-color-scheme: light)", e),
		n = me("(prefers-color-scheme: dark)", e);
	return C(() => (n.value ? "dark" : t.value ? "light" : "no-preference"));
});
/** @line 6041 */
(function usePreferredContrast(options) {
	const isMore = useMediaQuery("(prefers-contrast: more)", options);
	const isLess = useMediaQuery("(prefers-contrast: less)", options);
	const isCustom = useMediaQuery("(prefers-contrast: custom)", options);
	return computed2(() => {
		if (isMore.value) return "more";
		if (isLess.value) return "less";
		if (isCustom.value) return "custom";
		return "no-preference";
	});
});
/** @line 6041 */
(function Gf(e) {
	let t = me("(prefers-contrast: more)", e),
		n = me("(prefers-contrast: less)", e),
		r = me("(prefers-contrast: custom)", e);
	return C(() => (t.value ? "more" : n.value ? "less" : r.value ? "custom" : "no-preference"));
});
/** @line 6061 */
(function usePreferredLanguages(options = {}) {
	const { window: window2 = defaultWindow } = options;
	if (!window2) return shallowRef(["en"]);
	const navigator2 = window2.navigator;
	const value = shallowRef(navigator2.languages);
	useEventListener(
		window2,
		"languagechange",
		() => {
			value.value = navigator2.languages;
		},
		{ passive: true },
	);
	return value;
});
/** @line 6061 */
(function Xf(e = {}) {
	let { window: t = $ } = e;
	if (!t) return b(["en"]);
	let n = t.navigator,
		r = b(n.languages);
	return (
		A(
			t,
			"languagechange",
			() => {
				r.value = n.languages;
			},
			{ passive: !0 },
		),
		r
	);
});
/** @line 6104 */
(function usePrevious(value, initialValue) {
	const previous = shallowRef(initialValue);
	watch2(
		toRef2(value),
		(_, oldValue) => {
			previous.value = oldValue;
		},
		{ flush: "sync" },
	);
	return readonly(previous);
});
/** @line 6121 */
(function useScreenSafeArea() {
	const top = shallowRef("");
	const right = shallowRef("");
	const bottom = shallowRef("");
	const left = shallowRef("");
	if (isClient) {
		const topCssVar = useCssVar(topVarName);
		const rightCssVar = useCssVar(rightVarName);
		const bottomCssVar = useCssVar(bottomVarName);
		const leftCssVar = useCssVar(leftVarName);
		topCssVar.value = "env(safe-area-inset-top, 0px)";
		rightCssVar.value = "env(safe-area-inset-right, 0px)";
		bottomCssVar.value = "env(safe-area-inset-bottom, 0px)";
		leftCssVar.value = "env(safe-area-inset-left, 0px)";
		tryOnMounted(update);
		useEventListener("resize", useDebounceFn(update), { passive: true });
	}
	function update() {
		top.value = getValue(topVarName);
		right.value = getValue(rightVarName);
		bottom.value = getValue(bottomVarName);
		left.value = getValue(leftVarName);
	}
	return {
		top,
		right,
		bottom,
		left,
		update,
	};
});
/** @line 6121 */
(function ed() {
	let e = b(""),
		t = b(""),
		n = b(""),
		r = b("");
	if (se) {
		let i = fn(Zi),
			s = fn(Qi),
			l = fn(es),
			a = fn(ts);
		((i.value = "env(safe-area-inset-top, 0px)"),
			(s.value = "env(safe-area-inset-right, 0px)"),
			(l.value = "env(safe-area-inset-bottom, 0px)"),
			(a.value = "env(safe-area-inset-left, 0px)"),
			le(o),
			A("resize", ln(o), { passive: !0 }));
	}
	function o() {
		((e.value = ar(Zi)), (t.value = ar(Qi)), (n.value = ar(es)), (r.value = ar(ts)));
	}
	return { top: e, right: t, bottom: n, left: r, update: o };
});
/** @line 6138 */
(function update() {
	top.value = getValue(topVarName);
	right.value = getValue(rightVarName);
	bottom.value = getValue(bottomVarName);
	left.value = getValue(leftVarName);
});
/** @line 6138 */
(function o() {
	((e.value = ar(Zi)), (t.value = ar(Qi)), (n.value = ar(es)), (r.value = ar(ts)));
});
/** @line 6164 */
(function useScriptTag(src, onLoaded = noop, options = {}) {
	const {
		immediate = true,
		manual = false,
		type = "text/javascript",
		async = true,
		crossOrigin,
		referrerPolicy,
		noModule,
		defer,
		document: document2 = defaultDocument,
		attrs = {},
		nonce = void 0,
	} = options;
	const scriptTag = shallowRef(null);
	let _promise = null;
	const loadScript = (waitForScriptLoad) =>
		new Promise((resolve, reject) => {
			const resolveWithElement = (el2) => {
				scriptTag.value = el2;
				resolve(el2);
				return el2;
			};
			if (!document2) {
				resolve(false);
				return;
			}
			let shouldAppend = false;
			let el = document2.querySelector(`script[src="${toValue(src)}"]`);
			if (!el) {
				el = document2.createElement("script");
				el.type = type;
				el.async = async;
				el.src = toValue(src);
				if (defer) el.defer = defer;
				if (crossOrigin) el.crossOrigin = crossOrigin;
				if (noModule) el.noModule = noModule;
				if (referrerPolicy) el.referrerPolicy = referrerPolicy;
				if (nonce) el.nonce = nonce;
				Object.entries(attrs).forEach(([name, value]) =>
					el === null || el === void 0 ? void 0 : el.setAttribute(name, value),
				);
				shouldAppend = true;
			} else if (el.hasAttribute("data-loaded")) resolveWithElement(el);
			const listenerOptions = { passive: true };
			useEventListener(el, "error", (event) => reject(event), listenerOptions);
			useEventListener(el, "abort", (event) => reject(event), listenerOptions);
			useEventListener(
				el,
				"load",
				() => {
					el.setAttribute("data-loaded", "true");
					onLoaded(el);
					resolveWithElement(el);
				},
				listenerOptions,
			);
			if (shouldAppend) el = document2.head.appendChild(el);
			if (!waitForScriptLoad) resolveWithElement(el);
		});
	const load = (waitForScriptLoad = true) => {
		if (!_promise) _promise = loadScript(waitForScriptLoad);
		return _promise;
	};
	const unload = () => {
		if (!document2) return;
		_promise = null;
		if (scriptTag.value) scriptTag.value = null;
		const el = document2.querySelector(`script[src="${toValue(src)}"]`);
		if (el) document2.head.removeChild(el);
	};
	if (immediate && !manual) tryOnMounted(load);
	if (!manual) tryOnUnmounted(unload);
	return {
		scriptTag,
		load,
		unload,
	};
});
/** @line 6164 */
(function td(e, t = X, n = {}) {
	let {
			immediate: r = !0,
			manual: o = !1,
			type: i = "text/javascript",
			async: s = !0,
			crossOrigin: l,
			referrerPolicy: a,
			noModule: c,
			defer: u,
			document: f = ge,
			attrs: d = {},
			nonce: p = void 0,
		} = n,
		h = b(null),
		y = null,
		m = (_) =>
			new Promise((O, w) => {
				let x = (V) => ((h.value = V), O(V), V);
				if (!f) {
					O(!1);
					return;
				}
				let N = !1,
					S = f.querySelector(`script[src="${g(e)}"]`);
				S
					? S.hasAttribute("data-loaded") && x(S)
					: ((S = f.createElement("script")),
						(S.type = i),
						(S.async = s),
						(S.src = g(e)),
						u && (S.defer = u),
						l && (S.crossOrigin = l),
						c && (S.noModule = c),
						a && (S.referrerPolicy = a),
						p && (S.nonce = p),
						Object.entries(d).forEach(([V, k]) => S?.setAttribute(V, k)),
						(N = !0));
				let D = { passive: !0 };
				(A(S, "error", (V) => w(V), D),
					A(S, "abort", (V) => w(V), D),
					A(
						S,
						"load",
						() => {
							(S.setAttribute("data-loaded", "true"), t(S), x(S));
						},
						D,
					),
					N && (S = f.head.appendChild(S)),
					_ || x(S));
			}),
		E = (_ = !0) => (y || (y = m(_)), y),
		v = () => {
			if (!f) return;
			((y = null), h.value && (h.value = null));
			let _ = f.querySelector(`script[src="${g(e)}"]`);
			_ && f.head.removeChild(_);
		};
	return (r && !o && le(E), o || rr(v), { scriptTag: h, load: E, unload: v });
});
/** @line 6164 */
(function um(e, t = nY, n = {}) {
	let {
			immediate: l = !0,
			manual: r = !1,
			type: a = "text/javascript",
			async: i = !0,
			crossOrigin: u,
			referrerPolicy: o,
			noModule: s,
			defer: c,
			document: v = rM,
			attrs: f = {},
			nonce: d,
		} = n,
		p = e1(null),
		h = null,
		m = (n = !0) => (
			h ||
				(h = new Promise((l, r) => {
					let h = (e) => ((p.value = e), l(e), e);
					if (!v) return void l(!1);
					let m = !1,
						g = v.querySelector(`script[src="${e4(e)}"]`);
					g
						? g.hasAttribute("data-loaded") && h(g)
						: (((g = v.createElement("script")).type = a),
							(g.async = i),
							(g.src = e4(e)),
							c && (g.defer = c),
							u && (g.crossOrigin = u),
							s && (g.noModule = s),
							o && (g.referrerPolicy = o),
							d && (g.nonce = d),
							Object.entries(f).forEach(([e, t]) => (null == g ? void 0 : g.setAttribute(e, t))),
							(m = !0));
					let y = { passive: !0 };
					(rN(g, "error", (e) => r(e), y),
						rN(g, "abort", (e) => r(e), y),
						rN(
							g,
							"load",
							() => {
								(g.setAttribute("data-loaded", "true"), t(g), h(g));
							},
							y,
						),
						m && (g = v.head.appendChild(g)),
						n || h(g));
				})),
			h
		),
		g = () => {
			if (!v) return;
			((h = null), p.value && (p.value = null));
			let t = v.querySelector(`script[src="${e4(e)}"]`);
			t && v.head.removeChild(t);
		};
	return (l && !r && lV(m), r || lq(g), { scriptTag: p, load: m, unload: g });
});
/** @line 6164 */
(n = !0) => (
	h ||
		(h = new Promise((l, r) => {
			let h = (e) => ((p.value = e), l(e), e);
			if (!v) return void l(!1);
			let m = !1,
				g = v.querySelector(`script[src="${e4(e)}"]`);
			g
				? g.hasAttribute("data-loaded") && h(g)
				: (((g = v.createElement("script")).type = a),
					(g.async = i),
					(g.src = e4(e)),
					c && (g.defer = c),
					u && (g.crossOrigin = u),
					s && (g.noModule = s),
					o && (g.referrerPolicy = o),
					d && (g.nonce = d),
					Object.entries(f).forEach(([e, t]) => (null == g ? void 0 : g.setAttribute(e, t))),
					(m = !0));
			let y = { passive: !0 };
			(rN(g, "error", (e) => r(e), y),
				rN(g, "abort", (e) => r(e), y),
				rN(
					g,
					"load",
					() => {
						(g.setAttribute("data-loaded", "true"), t(g), h(g));
					},
					y,
				),
				m && (g = v.head.appendChild(g)),
				n || h(g));
		})),
	h
);
/** @line 6174 */
(waitForScriptLoad) =>
	new Promise((resolve, reject) => {
		const resolveWithElement = (el2) => {
			scriptTag.value = el2;
			resolve(el2);
			return el2;
		};
		if (!document2) {
			resolve(false);
			return;
		}
		let shouldAppend = false;
		let el = document2.querySelector(`script[src="${toValue(src)}"]`);
		if (!el) {
			el = document2.createElement("script");
			el.type = type;
			el.async = async;
			el.src = toValue(src);
			if (defer) el.defer = defer;
			if (crossOrigin) el.crossOrigin = crossOrigin;
			if (noModule) el.noModule = noModule;
			if (referrerPolicy) el.referrerPolicy = referrerPolicy;
			if (nonce) el.nonce = nonce;
			Object.entries(attrs).forEach(([name, value]) =>
				el === null || el === void 0 ? void 0 : el.setAttribute(name, value),
			);
			shouldAppend = true;
		} else if (el.hasAttribute("data-loaded")) resolveWithElement(el);
		const listenerOptions = { passive: true };
		useEventListener(el, "error", (event) => reject(event), listenerOptions);
		useEventListener(el, "abort", (event) => reject(event), listenerOptions);
		useEventListener(
			el,
			"load",
			() => {
				el.setAttribute("data-loaded", "true");
				onLoaded(el);
				resolveWithElement(el);
			},
			listenerOptions,
		);
		if (shouldAppend) el = document2.head.appendChild(el);
		if (!waitForScriptLoad) resolveWithElement(el);
	});
/** @line 6174 */
(_) =>
	new Promise((O, w) => {
		let x = (V) => ((h.value = V), O(V), V);
		if (!f) {
			O(!1);
			return;
		}
		let N = !1,
			S = f.querySelector(`script[src="${g(e)}"]`);
		S
			? S.hasAttribute("data-loaded") && x(S)
			: ((S = f.createElement("script")),
				(S.type = i),
				(S.async = s),
				(S.src = g(e)),
				u && (S.defer = u),
				l && (S.crossOrigin = l),
				c && (S.noModule = c),
				a && (S.referrerPolicy = a),
				p && (S.nonce = p),
				Object.entries(d).forEach(([V, k]) => S?.setAttribute(V, k)),
				(N = !0));
		let D = { passive: !0 };
		(A(S, "error", (V) => w(V), D),
			A(S, "abort", (V) => w(V), D),
			A(
				S,
				"load",
				() => {
					(S.setAttribute("data-loaded", "true"), t(S), x(S));
				},
				D,
			),
			N && (S = f.head.appendChild(S)),
			_ || x(S));
	});
/** @line 6174 */
(resolve, reject) => {
	const resolveWithElement = (el2) => {
		scriptTag.value = el2;
		resolve(el2);
		return el2;
	};
	if (!document2) {
		resolve(false);
		return;
	}
	let shouldAppend = false;
	let el = document2.querySelector(`script[src="${toValue(src)}"]`);
	if (!el) {
		el = document2.createElement("script");
		el.type = type;
		el.async = async;
		el.src = toValue(src);
		if (defer) el.defer = defer;
		if (crossOrigin) el.crossOrigin = crossOrigin;
		if (noModule) el.noModule = noModule;
		if (referrerPolicy) el.referrerPolicy = referrerPolicy;
		if (nonce) el.nonce = nonce;
		Object.entries(attrs).forEach(([name, value]) =>
			el === null || el === void 0 ? void 0 : el.setAttribute(name, value),
		);
		shouldAppend = true;
	} else if (el.hasAttribute("data-loaded")) resolveWithElement(el);
	const listenerOptions = { passive: true };
	useEventListener(el, "error", (event) => reject(event), listenerOptions);
	useEventListener(el, "abort", (event) => reject(event), listenerOptions);
	useEventListener(
		el,
		"load",
		() => {
			el.setAttribute("data-loaded", "true");
			onLoaded(el);
			resolveWithElement(el);
		},
		listenerOptions,
	);
	if (shouldAppend) el = document2.head.appendChild(el);
	if (!waitForScriptLoad) resolveWithElement(el);
};
/** @line 6174 */
(O, w) => {
	let x = (V) => ((h.value = V), O(V), V);
	if (!f) {
		O(!1);
		return;
	}
	let N = !1,
		S = f.querySelector(`script[src="${g(e)}"]`);
	S
		? S.hasAttribute("data-loaded") && x(S)
		: ((S = f.createElement("script")),
			(S.type = i),
			(S.async = s),
			(S.src = g(e)),
			u && (S.defer = u),
			l && (S.crossOrigin = l),
			c && (S.noModule = c),
			a && (S.referrerPolicy = a),
			p && (S.nonce = p),
			Object.entries(d).forEach(([V, k]) => S?.setAttribute(V, k)),
			(N = !0));
	let D = { passive: !0 };
	(A(S, "error", (V) => w(V), D),
		A(S, "abort", (V) => w(V), D),
		A(
			S,
			"load",
			() => {
				(S.setAttribute("data-loaded", "true"), t(S), x(S));
			},
			D,
		),
		N && (S = f.head.appendChild(S)),
		_ || x(S));
};
/** @line 6174 */
(l, r) => {
	let h = (e) => ((p.value = e), l(e), e);
	if (!v) return void l(!1);
	let m = !1,
		g = v.querySelector(`script[src="${e4(e)}"]`);
	g
		? g.hasAttribute("data-loaded") && h(g)
		: (((g = v.createElement("script")).type = a),
			(g.async = i),
			(g.src = e4(e)),
			c && (g.defer = c),
			u && (g.crossOrigin = u),
			s && (g.noModule = s),
			o && (g.referrerPolicy = o),
			d && (g.nonce = d),
			Object.entries(f).forEach(([e, t]) => (null == g ? void 0 : g.setAttribute(e, t))),
			(m = !0));
	let y = { passive: !0 };
	(rN(g, "error", (e) => r(e), y),
		rN(g, "abort", (e) => r(e), y),
		rN(
			g,
			"load",
			() => {
				(g.setAttribute("data-loaded", "true"), t(g), h(g));
			},
			y,
		),
		m && (g = v.head.appendChild(g)),
		n || h(g));
};
/** @line 6223 */
() => {
	if (!document2) return;
	_promise = null;
	if (scriptTag.value) scriptTag.value = null;
	const el = document2.querySelector(`script[src="${toValue(src)}"]`);
	if (el) document2.head.removeChild(el);
};
/** @line 6223 */
() => {
	if (!f) return;
	((y = null), h.value && (h.value = null));
	let _ = f.querySelector(`script[src="${g(e)}"]`);
	_ && f.head.removeChild(_);
};
/** @line 6239 */
(function checkOverflowScroll(ele) {
	const style = window.getComputedStyle(ele);
	if (
		style.overflowX === "scroll" ||
		style.overflowY === "scroll" ||
		(style.overflowX === "auto" && ele.clientWidth < ele.scrollWidth) ||
		(style.overflowY === "auto" && ele.clientHeight < ele.scrollHeight)
	)
		return true;
	else {
		const parent = ele.parentNode;
		if (!parent || parent.tagName === "BODY") return false;
		return checkOverflowScroll(parent);
	}
});
/** @line 6239 */
(function Ps(e) {
	let t = window.getComputedStyle(e);
	if (
		t.overflowX === "scroll" ||
		t.overflowY === "scroll" ||
		(t.overflowX === "auto" && e.clientWidth < e.scrollWidth) ||
		(t.overflowY === "auto" && e.clientHeight < e.scrollHeight)
	)
		return !0;
	{
		let n = e.parentNode;
		return !n || n.tagName === "BODY" ? !1 : Ps(n);
	}
});
/** @line 6239 */
(function e(t) {
	let n = window.getComputedStyle(t);
	if (
		"scroll" === n.overflowX ||
		"scroll" === n.overflowY ||
		("auto" === n.overflowX && t.clientWidth < t.scrollWidth) ||
		("auto" === n.overflowY && t.clientHeight < t.scrollHeight)
	)
		return !0;
	{
		let n = t.parentNode;
		return !!n && "BODY" !== n.tagName && e(n);
	}
});
/** @line 6248 */
(function preventDefault(rawEvent) {
	const e = rawEvent || window.event;
	const _target = e.target;
	if (checkOverflowScroll(_target)) return false;
	if (e.touches.length > 1) return true;
	if (e.preventDefault) e.preventDefault();
	return false;
});
/** @line 6248 */
(function nd(e) {
	let t = e || window.event,
		n = t.target;
	return Ps(n) ? !1 : t.touches.length > 1 ? !0 : (t.preventDefault && t.preventDefault(), !1);
});
/** @line 6263 */
(function useScrollLock(element, initialState = false) {
	const isLocked = shallowRef(initialState);
	let stopTouchMoveListener = null;
	let initialOverflow = "";
	watch2(
		toRef2(element),
		(el) => {
			const target = resolveElement(toValue(el));
			if (target) {
				const ele = target;
				if (!elInitialOverflow.get(ele)) elInitialOverflow.set(ele, ele.style.overflow);
				if (ele.style.overflow !== "hidden") initialOverflow = ele.style.overflow;
				if (ele.style.overflow === "hidden") return (isLocked.value = true);
				if (isLocked.value) return (ele.style.overflow = "hidden");
			}
		},
		{ immediate: true },
	);
	const lock = () => {
		const el = resolveElement(toValue(element));
		if (!el || isLocked.value) return;
		if (isIOS)
			stopTouchMoveListener = useEventListener(
				el,
				"touchmove",
				(e) => {
					preventDefault(e);
				},
				{ passive: false },
			);
		el.style.overflow = "hidden";
		isLocked.value = true;
	};
	const unlock = () => {
		const el = resolveElement(toValue(element));
		if (!el || !isLocked.value) return;
		if (isIOS)
			stopTouchMoveListener === null || stopTouchMoveListener === void 0 || stopTouchMoveListener();
		el.style.overflow = initialOverflow;
		elInitialOverflow.delete(el);
		isLocked.value = false;
	};
	tryOnScopeDispose(unlock);
	return computed2({
		get() {
			return isLocked.value;
		},
		set(v) {
			if (v) lock();
			else unlock();
		},
	});
});
/** @line 6263 */
(function rd(e, t = !1) {
	let n = b(t),
		r = null,
		o = "";
	M(
		oe(e),
		(l) => {
			let a = ur(g(l));
			if (a) {
				let c = a;
				if (
					(Eo.get(c) || Eo.set(c, c.style.overflow),
					c.style.overflow !== "hidden" && (o = c.style.overflow),
					c.style.overflow === "hidden")
				)
					return (n.value = !0);
				if (n.value) return (c.style.overflow = "hidden");
			}
		},
		{ immediate: !0 },
	);
	let i = () => {
			let l = ur(g(e));
			!l ||
				n.value ||
				(rn &&
					(r = A(
						l,
						"touchmove",
						(a) => {
							nd(a);
						},
						{ passive: !1 },
					)),
				(l.style.overflow = "hidden"),
				(n.value = !0));
		},
		s = () => {
			let l = ur(g(e));
			!l || !n.value || (rn && r?.(), (l.style.overflow = o), Eo.delete(l), (n.value = !1));
		};
	return (
		K(s),
		C({
			get() {
				return n.value;
			},
			set(l) {
				l ? i() : s();
			},
		})
	);
});
/** @line 6267 */
(el) => {
	const target = resolveElement(toValue(el));
	if (target) {
		const ele = target;
		if (!elInitialOverflow.get(ele)) elInitialOverflow.set(ele, ele.style.overflow);
		if (ele.style.overflow !== "hidden") initialOverflow = ele.style.overflow;
		if (ele.style.overflow === "hidden") return (isLocked.value = true);
		if (isLocked.value) return (ele.style.overflow = "hidden");
	}
};
/** @line 6267 */
(l) => {
	let a = ur(g(l));
	if (a) {
		let c = a;
		if (
			(Eo.get(c) || Eo.set(c, c.style.overflow),
			c.style.overflow !== "hidden" && (o = c.style.overflow),
			c.style.overflow === "hidden")
		)
			return (n.value = !0);
		if (n.value) return (c.style.overflow = "hidden");
	}
};
/** @line 6267 */
(e) => {
	let t = iC(e4(e));
	if (t) {
		if (
			(ug.get(t) || ug.set(t, t.style.overflow),
			"hidden" !== t.style.overflow && (a = t.style.overflow),
			"hidden" === t.style.overflow)
		)
			return (l.value = !0);
		if (l.value) return (t.style.overflow = "hidden");
	}
};
/** @line 6277 */
() => {
	const el = resolveElement(toValue(element));
	if (!el || isLocked.value) return;
	if (isIOS)
		stopTouchMoveListener = useEventListener(
			el,
			"touchmove",
			(e) => {
				preventDefault(e);
			},
			{ passive: false },
		);
	el.style.overflow = "hidden";
	isLocked.value = true;
};
/** @line 6277 */
() => {
	let l = ur(g(e));
	!l ||
		n.value ||
		(rn &&
			(r = A(
				l,
				"touchmove",
				(a) => {
					nd(a);
				},
				{ passive: !1 },
			)),
		(l.style.overflow = "hidden"),
		(n.value = !0));
};
/** @line 6280 */
(e) => {
	let t;
	(function e(t) {
		let n = window.getComputedStyle(t);
		if (
			"scroll" === n.overflowX ||
			"scroll" === n.overflowY ||
			("auto" === n.overflowX && t.clientWidth < t.scrollWidth) ||
			("auto" === n.overflowY && t.clientHeight < t.scrollHeight)
		)
			return !0;
		{
			let n = t.parentNode;
			return !!n && "BODY" !== n.tagName && e(n);
		}
	})((t = e || window.event).target) ||
		t.touches.length > 1 ||
		(t.preventDefault && t.preventDefault());
};
/** @line 6286 */
() => {
	const el = resolveElement(toValue(element));
	if (!el || !isLocked.value) return;
	if (isIOS)
		stopTouchMoveListener === null || stopTouchMoveListener === void 0 || stopTouchMoveListener();
	el.style.overflow = initialOverflow;
	elInitialOverflow.delete(el);
	isLocked.value = false;
};
/** @line 6286 */
() => {
	let l = ur(g(e));
	!l || !n.value || (rn && r?.(), (l.style.overflow = o), Eo.delete(l), (n.value = !1));
};
/** @line 6286 */
() => {
	let t = iC(e4(e));
	t && l.value && (nJ && (null == r || r()), (t.style.overflow = a), ug.delete(t), (l.value = !1));
};
/** @line 6314 */
(function useSessionStorage(key, initialValue, options = {}) {
	const { window: window2 = defaultWindow } = options;
	return useStorage(
		key,
		initialValue,
		window2 === null || window2 === void 0 ? void 0 : window2.sessionStorage,
		options,
	);
});
/** @line 6328 */
(function useShare(shareOptions = {}, options = {}) {
	const { navigator: navigator2 = defaultNavigator } = options;
	const _navigator = navigator2;
	const isSupported = /* @__PURE__ */ useSupported(() => _navigator && "canShare" in _navigator);
	const share = async (overrideOptions = {}) => {
		if (isSupported.value) {
			const data = {
				...toValue(shareOptions),
				...toValue(overrideOptions),
			};
			let granted = false;
			if (_navigator.canShare) granted = _navigator.canShare(data);
			if (granted) return _navigator.share(data);
		}
	};
	return {
		isSupported,
		share,
	};
});
/** @line 6328 */
(function id(e = {}, t = {}) {
	let { navigator: n = be } = t,
		r = n,
		o = q(() => r && "canShare" in r);
	return {
		isSupported: o,
		share: async (s = {}) => {
			if (o.value) {
				let l = { ...g(e), ...g(s) },
					a = !1;
				if ((r.canShare && (a = r.canShare(l)), a)) return r.share(l);
			}
		},
	};
});
/** @line 6328 */
(function ub(e = {}, t = {}) {
	let { navigator: n = rF } = t,
		l = rB(() => n && "canShare" in n);
	return {
		isSupported: l,
		share: async (t = {}) => {
			if (l.value) {
				let l = { ...e4(e), ...e4(t) },
					r = !1;
				if ((n.canShare && (r = n.canShare(l)), r)) return n.share(l);
			}
		},
	};
});
/** @line 6332 */
async (overrideOptions = {}) => {
	if (isSupported.value) {
		const data = {
			...toValue(shareOptions),
			...toValue(overrideOptions),
		};
		let granted = false;
		if (_navigator.canShare) granted = _navigator.canShare(data);
		if (granted) return _navigator.share(data);
	}
};
/** @line 6332 */
async (s = {}) => {
	if (o.value) {
		let l = { ...g(e), ...g(s) },
			a = !1;
		if ((r.canShare && (a = r.canShare(l)), a)) return r.share(l);
	}
};
/** @line 6351 */
(function useSorted(...args) {
	const [source] = args;
	let compareFn = defaultCompare;
	let options = {};
	if (args.length === 2) {
		if (typeof args[1] === "object") {
			var _options$compareFn;
			options = args[1];
			compareFn =
				(_options$compareFn = options.compareFn) !== null && _options$compareFn !== void 0
					? _options$compareFn
					: defaultCompare;
		} else {
			var _args$;
			compareFn = (_args$ = args[1]) !== null && _args$ !== void 0 ? _args$ : defaultCompare;
		}
	} else if (args.length > 2) {
		var _args$2, _args$3;
		compareFn = (_args$2 = args[1]) !== null && _args$2 !== void 0 ? _args$2 : defaultCompare;
		options = (_args$3 = args[2]) !== null && _args$3 !== void 0 ? _args$3 : {};
	}
	const { dirty = false, sortFn = defaultSortFn } = options;
	if (!dirty) return computed2(() => sortFn([...toValue(source)], compareFn));
	watchEffect(() => {
		const result = sortFn(toValue(source), compareFn);
		if (isRef(source)) source.value = result;
		else source.splice(0, source.length, ...result);
	});
	return source;
});
/** @line 6351 */
(function ld(...e) {
	let [t] = e,
		n = cr,
		r = {};
	if (e.length === 2)
		if (typeof e[1] == "object") {
			var o;
			((r = e[1]), (n = (o = r.compareFn) !== null && o !== void 0 ? o : cr));
		} else {
			var i;
			n = (i = e[1]) !== null && i !== void 0 ? i : cr;
		}
	else if (e.length > 2) {
		var s, l;
		((n = (s = e[1]) !== null && s !== void 0 ? s : cr),
			(r = (l = e[2]) !== null && l !== void 0 ? l : {}));
	}
	let { dirty: a = !1, sortFn: c = sd } = r;
	return a
		? (Me(() => {
				let u = c(g(t), n);
				z(t) ? (t.value = u) : t.splice(0, t.length, ...u);
			}),
			t)
		: C(() => c([...g(t)], n));
});
/** @line 6351 */
(function u_(...e) {
	var t, n, l, r;
	let [a] = e,
		i = ux,
		u = {};
	2 === e.length
		? (i =
				"object" == typeof e[1]
					? null != (t = (u = e[1]).compareFn)
						? t
						: ux
					: null != (n = e[1])
						? n
						: ux)
		: e.length > 2 && ((i = null != (l = e[1]) ? l : ux), (u = null != (r = e[2]) ? r : {}));
	let { dirty: o = !1, sortFn: s = uS } = u;
	return o
		? (tS(() => {
				let e = s(e4(a), i);
				eZ(a) ? (a.value = e) : a.splice(0, a.length, ...e);
			}),
			a)
		: t3(() => s([...e4(a)], i));
});
/** @line 6371 */
() => {
	const result = sortFn(toValue(source), compareFn);
	if (isRef(source)) source.value = result;
	else source.splice(0, source.length, ...result);
};
/** @line 6371 */
() => {
	let u = c(g(t), n);
	z(t) ? (t.value = u) : t.splice(0, t.length, ...u);
};
/** @line 6386 */
(function useSpeechRecognition(options = {}) {
	const {
		interimResults = true,
		continuous = true,
		maxAlternatives = 1,
		window: window2 = defaultWindow,
	} = options;
	const lang = toRef2(options.lang || "en-US");
	const isListening = shallowRef(false);
	const isFinal = shallowRef(false);
	const result = shallowRef("");
	const confidence = shallowRef(0);
	const error = shallowRef(void 0);
	let recognition;
	const start = () => {
		isListening.value = true;
	};
	const stop2 = () => {
		isListening.value = false;
	};
	const toggle = (value = !isListening.value) => {
		if (value) start();
		else stop2();
	};
	const SpeechRecognition =
		window2 && (window2.SpeechRecognition || window2.webkitSpeechRecognition);
	const isSupported = /* @__PURE__ */ useSupported(() => SpeechRecognition);
	if (isSupported.value) {
		recognition = new SpeechRecognition();
		recognition.continuous = continuous;
		recognition.interimResults = interimResults;
		recognition.lang = toValue(lang);
		recognition.maxAlternatives = maxAlternatives;
		recognition.onstart = () => {
			isListening.value = true;
			isFinal.value = false;
		};
		watch2(lang, (lang2) => {
			if (recognition && !isListening.value) recognition.lang = lang2;
		});
		recognition.onresult = (event) => {
			const currentResult = event.results[event.resultIndex];
			const { transcript, confidence: alternativeConfidence } = currentResult[0];
			isFinal.value = currentResult.isFinal;
			result.value = transcript;
			confidence.value = alternativeConfidence;
			error.value = void 0;
		};
		recognition.onerror = (event) => {
			error.value = event;
		};
		recognition.onend = () => {
			isListening.value = false;
			recognition.lang = toValue(lang);
		};
		watch2(isListening, (newValue, oldValue) => {
			if (newValue === oldValue) return;
			try {
				if (newValue) recognition.start();
				else recognition.stop();
			} catch (err) {
				error.value = err;
			}
		});
	}
	tryOnScopeDispose(() => {
		stop2();
	});
	return {
		isSupported,
		isListening,
		isFinal: shallowReadonly(isFinal),
		recognition,
		result: shallowReadonly(result),
		confidence: shallowReadonly(confidence),
		error,
		toggle,
		start,
		stop: stop2,
	};
});
/** @line 6386 */
(function ad(e = {}) {
	let { interimResults: t = !0, continuous: n = !0, maxAlternatives: r = 1, window: o = $ } = e,
		i = oe(e.lang || "en-US"),
		s = b(!1),
		l = b(!1),
		a = b(""),
		c = b(0),
		u = b(void 0),
		f,
		d = () => {
			s.value = !0;
		},
		p = () => {
			s.value = !1;
		},
		h = (E = !s.value) => {
			E ? d() : p();
		},
		y = o && (o.SpeechRecognition || o.webkitSpeechRecognition),
		m = q(() => y);
	return (
		m.value &&
			((f = new y()),
			(f.continuous = n),
			(f.interimResults = t),
			(f.lang = g(i)),
			(f.maxAlternatives = r),
			(f.onstart = () => {
				((s.value = !0), (l.value = !1));
			}),
			M(i, (E) => {
				f && !s.value && (f.lang = E);
			}),
			(f.onresult = (E) => {
				let v = E.results[E.resultIndex],
					{ transcript: _, confidence: O } = v[0];
				((l.value = v.isFinal), (a.value = _), (c.value = O), (u.value = void 0));
			}),
			(f.onerror = (E) => {
				u.value = E;
			}),
			(f.onend = () => {
				((s.value = !1), (f.lang = g(i)));
			}),
			M(s, (E, v) => {
				if (E !== v)
					try {
						E ? f.start() : f.stop();
					} catch (_) {
						u.value = _;
					}
			})),
		K(() => {
			p();
		}),
		{
			isSupported: m,
			isListening: s,
			isFinal: U(l),
			recognition: f,
			result: U(a),
			confidence: U(c),
			error: u,
			toggle: h,
			start: d,
			stop: p,
		}
	);
});
/** @line 6420 */
(event) => {
	const currentResult = event.results[event.resultIndex];
	const { transcript, confidence: alternativeConfidence } = currentResult[0];
	isFinal.value = currentResult.isFinal;
	result.value = transcript;
	confidence.value = alternativeConfidence;
	error.value = void 0;
};
/** @line 6420 */
(E) => {
	let v = E.results[E.resultIndex],
		{ transcript: _, confidence: O } = v[0];
	((l.value = v.isFinal), (a.value = _), (c.value = O), (u.value = void 0));
};
/** @line 6435 */
(newValue, oldValue) => {
	if (newValue === oldValue) return;
	try {
		if (newValue) recognition.start();
		else recognition.stop();
	} catch (err) {
		error.value = err;
	}
};
/** @line 6435 */
(E, v) => {
	if (E !== v)
		try {
			E ? f.start() : f.stop();
		} catch (_) {
			u.value = _;
		}
};
/** @line 6468 */
(function useSpeechSynthesis(text, options = {}) {
	const { pitch = 1, rate = 1, volume = 1, window: window2 = defaultWindow, onBoundary } = options;
	const synth = window2 && window2.speechSynthesis;
	const isSupported = /* @__PURE__ */ useSupported(() => synth);
	const isPlaying = shallowRef(false);
	const status = shallowRef("init");
	const spokenText = toRef2(text || "");
	const lang = toRef2(options.lang || "en-US");
	const error = shallowRef(void 0);
	const toggle = (value = !isPlaying.value) => {
		isPlaying.value = value;
	};
	const bindEventsForUtterance = (utterance2) => {
		utterance2.lang = toValue(lang);
		utterance2.voice = toValue(options.voice) || null;
		utterance2.pitch = toValue(pitch);
		utterance2.rate = toValue(rate);
		utterance2.volume = toValue(volume);
		utterance2.onstart = () => {
			isPlaying.value = true;
			status.value = "play";
		};
		utterance2.onpause = () => {
			isPlaying.value = false;
			status.value = "pause";
		};
		utterance2.onresume = () => {
			isPlaying.value = true;
			status.value = "play";
		};
		utterance2.onend = () => {
			isPlaying.value = false;
			status.value = "end";
		};
		utterance2.onerror = (event) => {
			error.value = event;
		};
		utterance2.onboundary = (event) => {
			onBoundary === null || onBoundary === void 0 || onBoundary(event);
		};
	};
	const utterance = computed2(() => {
		isPlaying.value = false;
		status.value = "init";
		const newUtterance = new SpeechSynthesisUtterance(spokenText.value);
		bindEventsForUtterance(newUtterance);
		return newUtterance;
	});
	const speak = () => {
		synth.cancel();
		if (utterance) synth.speak(utterance.value);
	};
	const stop2 = () => {
		synth.cancel();
		isPlaying.value = false;
	};
	if (isSupported.value) {
		bindEventsForUtterance(utterance.value);
		watch2(lang, (lang2) => {
			if (utterance.value && !isPlaying.value) utterance.value.lang = lang2;
		});
		if (options.voice)
			watch2(options.voice, () => {
				synth.cancel();
			});
		watch2(isPlaying, () => {
			if (isPlaying.value) synth.resume();
			else synth.pause();
		});
	}
	tryOnScopeDispose(() => {
		isPlaying.value = false;
	});
	return {
		isSupported,
		isPlaying,
		status,
		utterance,
		error,
		stop: stop2,
		toggle,
		speak,
	};
});
/** @line 6468 */
(function cd(e, t = {}) {
	let { pitch: n = 1, rate: r = 1, volume: o = 1, window: i = $, onBoundary: s } = t,
		l = i && i.speechSynthesis,
		a = q(() => l),
		c = b(!1),
		u = b("init"),
		f = oe(e || ""),
		d = oe(t.lang || "en-US"),
		p = b(void 0),
		h = (_ = !c.value) => {
			c.value = _;
		},
		y = (_) => {
			((_.lang = g(d)),
				(_.voice = g(t.voice) || null),
				(_.pitch = g(n)),
				(_.rate = g(r)),
				(_.volume = g(o)),
				(_.onstart = () => {
					((c.value = !0), (u.value = "play"));
				}),
				(_.onpause = () => {
					((c.value = !1), (u.value = "pause"));
				}),
				(_.onresume = () => {
					((c.value = !0), (u.value = "play"));
				}),
				(_.onend = () => {
					((c.value = !1), (u.value = "end"));
				}),
				(_.onerror = (O) => {
					p.value = O;
				}),
				(_.onboundary = (O) => {
					s?.(O);
				}));
		},
		m = C(() => {
			((c.value = !1), (u.value = "init"));
			let _ = new SpeechSynthesisUtterance(f.value);
			return (y(_), _);
		}),
		E = () => {
			(l.cancel(), m && l.speak(m.value));
		},
		v = () => {
			(l.cancel(), (c.value = !1));
		};
	return (
		a.value &&
			(y(m.value),
			M(d, (_) => {
				m.value && !c.value && (m.value.lang = _);
			}),
			t.voice &&
				M(t.voice, () => {
					l.cancel();
				}),
			M(c, () => {
				c.value ? l.resume() : l.pause();
			})),
		K(() => {
			c.value = !1;
		}),
		{
			isSupported: a,
			isPlaying: c,
			status: u,
			utterance: m,
			error: p,
			stop: v,
			toggle: h,
			speak: E,
		}
	);
});
/** @line 6480 */
(utterance2) => {
	utterance2.lang = toValue(lang);
	utterance2.voice = toValue(options.voice) || null;
	utterance2.pitch = toValue(pitch);
	utterance2.rate = toValue(rate);
	utterance2.volume = toValue(volume);
	utterance2.onstart = () => {
		isPlaying.value = true;
		status.value = "play";
	};
	utterance2.onpause = () => {
		isPlaying.value = false;
		status.value = "pause";
	};
	utterance2.onresume = () => {
		isPlaying.value = true;
		status.value = "play";
	};
	utterance2.onend = () => {
		isPlaying.value = false;
		status.value = "end";
	};
	utterance2.onerror = (event) => {
		error.value = event;
	};
	utterance2.onboundary = (event) => {
		onBoundary === null || onBoundary === void 0 || onBoundary(event);
	};
};
/** @line 6480 */
(_) => {
	((_.lang = g(d)),
		(_.voice = g(t.voice) || null),
		(_.pitch = g(n)),
		(_.rate = g(r)),
		(_.volume = g(o)),
		(_.onstart = () => {
			((c.value = !0), (u.value = "play"));
		}),
		(_.onpause = () => {
			((c.value = !1), (u.value = "pause"));
		}),
		(_.onresume = () => {
			((c.value = !0), (u.value = "play"));
		}),
		(_.onend = () => {
			((c.value = !1), (u.value = "end"));
		}),
		(_.onerror = (O) => {
			p.value = O;
		}),
		(_.onboundary = (O) => {
			s?.(O);
		}));
};
/** @line 6480 */
(e) => {
	((e.lang = e4(d)),
		(e.voice = e4(t.voice) || null),
		(e.pitch = e4(l)),
		(e.rate = e4(r)),
		(e.volume = e4(a)),
		(e.onstart = () => {
			((c.value = !0), (v.value = "play"));
		}),
		(e.onpause = () => {
			((c.value = !1), (v.value = "pause"));
		}),
		(e.onresume = () => {
			((c.value = !0), (v.value = "play"));
		}),
		(e.onend = () => {
			((c.value = !1), (v.value = "end"));
		}),
		(e.onerror = (e) => {
			p.value = e;
		}),
		(e.onboundary = (e) => {
			null == u || u(e);
		}));
};
/** @line 6509 */
() => {
	isPlaying.value = false;
	status.value = "init";
	const newUtterance = new SpeechSynthesisUtterance(spokenText.value);
	bindEventsForUtterance(newUtterance);
	return newUtterance;
};
/** @line 6509 */
() => {
	((c.value = !1), (u.value = "init"));
	let _ = new SpeechSynthesisUtterance(f.value);
	return (y(_), _);
};
/** @line 6553 */
(function useStepper(steps, initialStep) {
	const stepsRef = ref(steps);
	const stepNames = computed2(() =>
		Array.isArray(stepsRef.value) ? stepsRef.value : Object.keys(stepsRef.value),
	);
	const index = ref(
		stepNames.value.indexOf(
			initialStep !== null && initialStep !== void 0 ? initialStep : stepNames.value[0],
		),
	);
	const current = computed2(() => at(index.value));
	const isFirst = computed2(() => index.value === 0);
	const isLast = computed2(() => index.value === stepNames.value.length - 1);
	const next = computed2(() => stepNames.value[index.value + 1]);
	const previous = computed2(() => stepNames.value[index.value - 1]);
	function at(index2) {
		if (Array.isArray(stepsRef.value)) return stepsRef.value[index2];
		return stepsRef.value[stepNames.value[index2]];
	}
	function get2(step) {
		if (!stepNames.value.includes(step)) return;
		return at(stepNames.value.indexOf(step));
	}
	function goTo(step) {
		if (stepNames.value.includes(step)) index.value = stepNames.value.indexOf(step);
	}
	function goToNext() {
		if (isLast.value) return;
		index.value++;
	}
	function goToPrevious() {
		if (isFirst.value) return;
		index.value--;
	}
	function goBackTo(step) {
		if (isAfter(step)) goTo(step);
	}
	function isNext(step) {
		return stepNames.value.indexOf(step) === index.value + 1;
	}
	function isPrevious(step) {
		return stepNames.value.indexOf(step) === index.value - 1;
	}
	function isCurrent(step) {
		return stepNames.value.indexOf(step) === index.value;
	}
	function isBefore(step) {
		return index.value < stepNames.value.indexOf(step);
	}
	function isAfter(step) {
		return index.value > stepNames.value.indexOf(step);
	}
	return {
		steps: stepsRef,
		stepNames,
		index,
		current,
		next,
		previous,
		isFirst,
		isLast,
		at,
		get: get2,
		goTo,
		goToNext,
		goToPrevious,
		goBackTo,
		isNext,
		isPrevious,
		isCurrent,
		isBefore,
		isAfter,
	};
});
/** @line 6553 */
(function ud(e, t) {
	let n = J(e),
		r = C(() => (Array.isArray(n.value) ? n.value : Object.keys(n.value))),
		o = J(r.value.indexOf(t ?? r.value[0])),
		i = C(() => u(o.value)),
		s = C(() => o.value === 0),
		l = C(() => o.value === r.value.length - 1),
		a = C(() => r.value[o.value + 1]),
		c = C(() => r.value[o.value - 1]);
	function u(w) {
		return Array.isArray(n.value) ? n.value[w] : n.value[r.value[w]];
	}
	function f(w) {
		if (r.value.includes(w)) return u(r.value.indexOf(w));
	}
	function d(w) {
		r.value.includes(w) && (o.value = r.value.indexOf(w));
	}
	function p() {
		l.value || o.value++;
	}
	function h() {
		s.value || o.value--;
	}
	function y(w) {
		O(w) && d(w);
	}
	function m(w) {
		return r.value.indexOf(w) === o.value + 1;
	}
	function E(w) {
		return r.value.indexOf(w) === o.value - 1;
	}
	function v(w) {
		return r.value.indexOf(w) === o.value;
	}
	function _(w) {
		return o.value < r.value.indexOf(w);
	}
	function O(w) {
		return o.value > r.value.indexOf(w);
	}
	return {
		steps: n,
		stepNames: r,
		index: o,
		current: i,
		next: a,
		previous: c,
		isFirst: s,
		isLast: l,
		at: u,
		get: f,
		goTo: d,
		goToNext: p,
		goToPrevious: h,
		goBackTo: y,
		isNext: m,
		isPrevious: E,
		isCurrent: v,
		isBefore: _,
		isAfter: O,
	};
});
/** @line 6553 */
(function uT(e, t) {
	let n = e0(e),
		l = t3(() => (Array.isArray(n.value) ? n.value : Object.keys(n.value))),
		r = e0(l.value.indexOf(null != t ? t : l.value[0])),
		a = t3(() => c(r.value)),
		i = t3(() => 0 === r.value),
		u = t3(() => r.value === l.value.length - 1),
		o = t3(() => l.value[r.value + 1]),
		s = t3(() => l.value[r.value - 1]);
	function c(e) {
		return Array.isArray(n.value) ? n.value[e] : n.value[l.value[e]];
	}
	function v(e) {
		l.value.includes(e) && (r.value = l.value.indexOf(e));
	}
	function f(e) {
		return r.value > l.value.indexOf(e);
	}
	return {
		steps: n,
		stepNames: l,
		index: r,
		current: a,
		next: o,
		previous: s,
		isFirst: i,
		isLast: u,
		at: c,
		get: function (e) {
			if (l.value.includes(e)) return c(l.value.indexOf(e));
		},
		goTo: v,
		goToNext: function () {
			!u.value && r.value++;
		},
		goToPrevious: function () {
			!i.value && r.value--;
		},
		goBackTo: function (e) {
			f(e) && v(e);
		},
		isNext: function (e) {
			return l.value.indexOf(e) === r.value + 1;
		},
		isPrevious: function (e) {
			return l.value.indexOf(e) === r.value - 1;
		},
		isCurrent: function (e) {
			return l.value.indexOf(e) === r.value;
		},
		isBefore: function (e) {
			return r.value < l.value.indexOf(e);
		},
		isAfter: f,
	};
});
/** @line 6631 */
(function useStorageAsync(key, initialValue, storage, options = {}) {
	var _options$serializer;
	const {
		flush = "pre",
		deep = true,
		listenToStorageChanges = true,
		writeDefaults = true,
		mergeDefaults = false,
		shallow,
		window: window2 = defaultWindow,
		eventFilter,
		onError = (e) => {
			console.error(e);
		},
		onReady,
	} = options;
	const rawInit = toValue(initialValue);
	const type = guessSerializerType(rawInit);
	const data = (shallow ? shallowRef : ref)(toValue(initialValue));
	const serializer =
		(_options$serializer = options.serializer) !== null && _options$serializer !== void 0
			? _options$serializer
			: StorageSerializers[type];
	if (!storage)
		try {
			storage = getSSRHandler("getDefaultStorageAsync", () =>
				defaultWindow === null || defaultWindow === void 0 ? void 0 : defaultWindow.localStorage,
			)();
		} catch (e) {
			onError(e);
		}
	async function read(event) {
		if (!storage || (event && event.key !== key)) return;
		try {
			const rawValue = event ? event.newValue : await storage.getItem(key);
			if (rawValue == null) {
				data.value = rawInit;
				if (writeDefaults && rawInit !== null)
					await storage.setItem(key, await serializer.write(rawInit));
			} else if (mergeDefaults) {
				const value = await serializer.read(rawValue);
				if (typeof mergeDefaults === "function") data.value = mergeDefaults(value, rawInit);
				else if (type === "object" && !Array.isArray(value))
					data.value = {
						...rawInit,
						...value,
					};
				else data.value = value;
			} else data.value = await serializer.read(rawValue);
		} catch (e) {
			onError(e);
		}
	}
	const promise = new Promise((resolve) => {
		read().then(() => {
			onReady === null || onReady === void 0 || onReady(data.value);
			resolve(data);
		});
	});
	if (window2 && listenToStorageChanges)
		useEventListener(window2, "storage", (e) => Promise.resolve().then(() => read(e)), {
			passive: true,
		});
	if (storage)
		watchWithFilter(
			data,
			async () => {
				try {
					if (data.value == null) await storage.removeItem(key);
					else await storage.setItem(key, await serializer.write(data.value));
				} catch (e) {
					onError(e);
				}
			},
			{
				flush,
				deep,
				eventFilter,
			},
		);
	Object.assign(data, {
		then: promise.then.bind(promise),
		catch: promise.catch.bind(promise),
	});
	return data;
});
/** @line 6631 */
(function fd(e, t, n, r = {}) {
	var o;
	let {
			flush: i = "pre",
			deep: s = !0,
			listenToStorageChanges: l = !0,
			writeDefaults: a = !0,
			mergeDefaults: c = !1,
			shallow: u,
			window: f = $,
			eventFilter: d,
			onError: p = (w) => {
				console.error(w);
			},
			onReady: h,
		} = r,
		y = g(t),
		m = hs(y),
		E = (u ? b : J)(g(t)),
		v = (o = r.serializer) !== null && o !== void 0 ? o : xo[m];
	if (!n)
		try {
			n = hr("getDefaultStorageAsync", () => $?.localStorage)();
		} catch (w) {
			p(w);
		}
	async function _(w) {
		if (!(!n || (w && w.key !== e)))
			try {
				let x = w ? w.newValue : await n.getItem(e);
				if (x == null) ((E.value = y), a && y !== null && (await n.setItem(e, await v.write(y))));
				else if (c) {
					let N = await v.read(x);
					typeof c == "function"
						? (E.value = c(N, y))
						: m === "object" && !Array.isArray(N)
							? (E.value = { ...y, ...N })
							: (E.value = N);
				} else E.value = await v.read(x);
			} catch (x) {
				p(x);
			}
	}
	let O = new Promise((w) => {
		_().then(() => {
			(h?.(E.value), w(E));
		});
	});
	return (
		f && l && A(f, "storage", (w) => Promise.resolve().then(() => _(w)), { passive: !0 }),
		n &&
			yt(
				E,
				async () => {
					try {
						E.value == null ? await n.removeItem(e) : await n.setItem(e, await v.write(E.value));
					} catch (w) {
						p(w);
					}
				},
				{ flush: i, deep: s, eventFilter: d },
			),
		Object.assign(E, { then: O.then.bind(O), catch: O.catch.bind(O) }),
		E
	);
});
/** @line 6631 */
(function uO(e, t, n, l = {}) {
	var r;
	let {
			flush: a = "pre",
			deep: i = !0,
			listenToStorageChanges: u = !0,
			writeDefaults: o = !0,
			mergeDefaults: s = !1,
			shallow: c,
			window: v = rR,
			eventFilter: f,
			onError: d = (e) => {
				console.error(e);
			},
			onReady: p,
		} = l,
		h = e4(t),
		m = aM(h),
		g = (c ? e1 : e0)(e4(t)),
		y = null != (r = l.serializer) ? r : aF[m];
	if (!n)
		try {
			n = aD("getDefaultStorageAsync", () => (null == rR ? void 0 : rR.localStorage))();
		} catch (e) {
			d(e);
		}
	async function w(t) {
		if (n && (!t || t.key === e))
			try {
				let l = t ? t.newValue : await n.getItem(e);
				if (null == l) ((g.value = h), o && null !== h && (await n.setItem(e, await y.write(h))));
				else if (s) {
					let e = await y.read(l);
					"function" == typeof s
						? (g.value = s(e, h))
						: "object" !== m || Array.isArray(e)
							? (g.value = e)
							: (g.value = { ...h, ...e });
				} else g.value = await y.read(l);
			} catch (e) {
				d(e);
			}
	}
	let b = new Promise((e) => {
		w().then(() => {
			(null == p || p(g.value), e(g));
		});
	});
	return (
		v && u && rN(v, "storage", (e) => Promise.resolve().then(() => w(e)), { passive: !0 }),
		n &&
			lN(
				g,
				async () => {
					try {
						null == g.value ? await n.removeItem(e) : await n.setItem(e, await y.write(g.value));
					} catch (e) {
						d(e);
					}
				},
				{ flush: a, deep: i, eventFilter: f },
			),
		Object.assign(g, { then: b.then.bind(b), catch: b.catch.bind(b) }),
		g
	);
});
/** @line 6645 */
(async function read(event) {
	if (!storage || (event && event.key !== key)) return;
	try {
		const rawValue = event ? event.newValue : await storage.getItem(key);
		if (rawValue == null) {
			data.value = rawInit;
			if (writeDefaults && rawInit !== null)
				await storage.setItem(key, await serializer.write(rawInit));
		} else if (mergeDefaults) {
			const value = await serializer.read(rawValue);
			if (typeof mergeDefaults === "function") data.value = mergeDefaults(value, rawInit);
			else if (type === "object" && !Array.isArray(value))
				data.value = {
					...rawInit,
					...value,
				};
			else data.value = value;
		} else data.value = await serializer.read(rawValue);
	} catch (e) {
		onError(e);
	}
});
/** @line 6645 */
(async function _(w) {
	if (!(!n || (w && w.key !== e)))
		try {
			let x = w ? w.newValue : await n.getItem(e);
			if (x == null) ((E.value = y), a && y !== null && (await n.setItem(e, await v.write(y))));
			else if (c) {
				let N = await v.read(x);
				typeof c == "function"
					? (E.value = c(N, y))
					: m === "object" && !Array.isArray(N)
						? (E.value = { ...y, ...N })
						: (E.value = N);
			} else E.value = await v.read(x);
		} catch (x) {
			p(x);
		}
});
/** @line 6645 */
(async function w(t) {
	if (n && (!t || t.key === e))
		try {
			let l = t ? t.newValue : await n.getItem(e);
			if (null == l) ((g.value = h), o && null !== h && (await n.setItem(e, await y.write(h))));
			else if (s) {
				let e = await y.read(l);
				"function" == typeof s
					? (g.value = s(e, h))
					: "object" !== m || Array.isArray(e)
						? (g.value = e)
						: (g.value = { ...h, ...e });
			} else g.value = await y.read(l);
		} catch (e) {
			d(e);
		}
});
/** @line 6665 */
(resolve) => {
	read().then(() => {
		onReady === null || onReady === void 0 || onReady(data.value);
		resolve(data);
	});
};
/** @line 6672 */
async () => {
	try {
		if (data.value == null) await storage.removeItem(key);
		else await storage.setItem(key, await serializer.write(data.value));
	} catch (e) {
		onError(e);
	}
};
/** @line 6672 */
async () => {
	try {
		E.value == null ? await n.removeItem(e) : await n.setItem(e, await v.write(E.value));
	} catch (w) {
		p(w);
	}
};
/** @line 6672 */
async () => {
	try {
		null == g.value ? await n.removeItem(e) : await n.setItem(e, await y.write(g.value));
	} catch (e) {
		d(e);
	}
};
/** @line 6702 */
(function useStyleTag(css, options = {}) {
	const isLoaded = shallowRef(false);
	const {
		document: document2 = defaultDocument,
		immediate = true,
		manual = false,
		id = `vueuse_styletag_${++_id}`,
	} = options;
	const cssRef = shallowRef(css);
	let stop2 = () => {};
	const load = () => {
		var _refCount$get;
		if (!document2) return;
		const el = document2.getElementById(id) || document2.createElement("style");
		if (!el.isConnected) {
			el.id = id;
			if (options.nonce) el.nonce = options.nonce;
			if (options.media) el.media = options.media;
			document2.head.appendChild(el);
		}
		if (isLoaded.value) return;
		_refCount.set(
			el,
			((_refCount$get = _refCount.get(el)) !== null && _refCount$get !== void 0
				? _refCount$get
				: 0) + 1,
		);
		stop2 = watch2(
			cssRef,
			(value) => {
				el.textContent = value;
			},
			{ immediate: true },
		);
		isLoaded.value = true;
	};
	const unload = () => {
		if (!document2 || !isLoaded.value) return;
		stop2();
		const el = document2.getElementById(id);
		if (el) {
			var _refCount$get2;
			const count =
				((_refCount$get2 = _refCount.get(el)) !== null && _refCount$get2 !== void 0
					? _refCount$get2
					: 1) - 1;
			if (count <= 0) {
				_refCount.delete(el);
				document2.head.removeChild(el);
			} else _refCount.set(el, count);
		}
		isLoaded.value = false;
	};
	if (immediate && !manual) tryOnMounted(load);
	if (!manual) tryOnScopeDispose(unload);
	return {
		id,
		css: cssRef,
		unload,
		load,
		isLoaded: shallowReadonly(isLoaded),
	};
});
/** @line 6702 */
(function pd(e, t = {}) {
	let n = b(!1),
		{ document: r = ge, immediate: o = !0, manual: i = !1, id: s = `vueuse_styletag_${++dd}` } = t,
		l = b(e),
		a = () => {},
		c = () => {
			var f;
			if (!r) return;
			let d = r.getElementById(s) || r.createElement("style");
			(d.isConnected ||
				((d.id = s),
				t.nonce && (d.nonce = t.nonce),
				t.media && (d.media = t.media),
				r.head.appendChild(d)),
				!n.value &&
					(un.set(d, ((f = un.get(d)) !== null && f !== void 0 ? f : 0) + 1),
					(a = M(
						l,
						(p) => {
							d.textContent = p;
						},
						{ immediate: !0 },
					)),
					(n.value = !0)));
		},
		u = () => {
			if (!r || !n.value) return;
			a();
			let f = r.getElementById(s);
			if (f) {
				var d;
				let p = ((d = un.get(f)) !== null && d !== void 0 ? d : 1) - 1;
				p <= 0 ? (un.delete(f), r.head.removeChild(f)) : un.set(f, p);
			}
			n.value = !1;
		};
	return (o && !i && le(c), i || K(u), { id: s, css: l, unload: u, load: c, isLoaded: U(n) });
});
/** @line 6707 */
() => {
	var _refCount$get;
	if (!document2) return;
	const el = document2.getElementById(id) || document2.createElement("style");
	if (!el.isConnected) {
		el.id = id;
		if (options.nonce) el.nonce = options.nonce;
		if (options.media) el.media = options.media;
		document2.head.appendChild(el);
	}
	if (isLoaded.value) return;
	_refCount.set(
		el,
		((_refCount$get = _refCount.get(el)) !== null && _refCount$get !== void 0 ? _refCount$get : 0) +
			1,
	);
	stop2 = watch2(
		cssRef,
		(value) => {
			el.textContent = value;
		},
		{ immediate: true },
	);
	isLoaded.value = true;
};
/** @line 6707 */
() => {
	var f;
	if (!r) return;
	let d = r.getElementById(s) || r.createElement("style");
	(d.isConnected ||
		((d.id = s),
		t.nonce && (d.nonce = t.nonce),
		t.media && (d.media = t.media),
		r.head.appendChild(d)),
		!n.value &&
			(un.set(d, ((f = un.get(d)) !== null && f !== void 0 ? f : 0) + 1),
			(a = M(
				l,
				(p) => {
					d.textContent = p;
				},
				{ immediate: !0 },
			)),
			(n.value = !0)));
};
/** @line 6724 */
() => {
	if (!document2 || !isLoaded.value) return;
	stop2();
	const el = document2.getElementById(id);
	if (el) {
		var _refCount$get2;
		const count =
			((_refCount$get2 = _refCount.get(el)) !== null && _refCount$get2 !== void 0
				? _refCount$get2
				: 1) - 1;
		if (count <= 0) {
			_refCount.delete(el);
			document2.head.removeChild(el);
		} else _refCount.set(el, count);
	}
	isLoaded.value = false;
};
/** @line 6724 */
() => {
	if (!r || !n.value) return;
	a();
	let f = r.getElementById(s);
	if (f) {
		var d;
		let p = ((d = un.get(f)) !== null && d !== void 0 ? d : 1) - 1;
		p <= 0 ? (un.delete(f), r.head.removeChild(f)) : un.set(f, p);
	}
	n.value = !1;
};
/** @line 6724 */
() => {
	if (!l || !n.value) return;
	o();
	let e = l.getElementById(i);
	if (e) {
		var t;
		let n = (null != (t = uP.get(e)) ? t : 1) - 1;
		n <= 0 ? (uP.delete(e), l.head.removeChild(e)) : uP.set(e, n);
	}
	n.value = !1;
};
/** @line 6756 */
(function useSwipe(target, options = {}) {
	const { threshold = 50, onSwipe, onSwipeEnd, onSwipeStart, passive = true } = options;
	const coordsStart = reactive({
		x: 0,
		y: 0,
	});
	const coordsEnd = reactive({
		x: 0,
		y: 0,
	});
	const diffX = computed2(() => coordsStart.x - coordsEnd.x);
	const diffY = computed2(() => coordsStart.y - coordsEnd.y);
	const { max, abs } = Math;
	const isThresholdExceeded = computed2(() => max(abs(diffX.value), abs(diffY.value)) >= threshold);
	const isSwiping = shallowRef(false);
	const direction = computed2(() => {
		if (!isThresholdExceeded.value) return "none";
		if (abs(diffX.value) > abs(diffY.value)) return diffX.value > 0 ? "left" : "right";
		else return diffY.value > 0 ? "up" : "down";
	});
	const getTouchEventCoords = (e) => [e.touches[0].clientX, e.touches[0].clientY];
	const updateCoordsStart = (x, y) => {
		coordsStart.x = x;
		coordsStart.y = y;
	};
	const updateCoordsEnd = (x, y) => {
		coordsEnd.x = x;
		coordsEnd.y = y;
	};
	const listenerOptions = {
		passive,
		capture: !passive,
	};
	const onTouchEnd = (e) => {
		if (isSwiping.value)
			onSwipeEnd === null || onSwipeEnd === void 0 || onSwipeEnd(e, direction.value);
		isSwiping.value = false;
	};
	const stops = [
		useEventListener(
			target,
			"touchstart",
			(e) => {
				if (e.touches.length !== 1) return;
				const [x, y] = getTouchEventCoords(e);
				updateCoordsStart(x, y);
				updateCoordsEnd(x, y);
				onSwipeStart === null || onSwipeStart === void 0 || onSwipeStart(e);
			},
			listenerOptions,
		),
		useEventListener(
			target,
			"touchmove",
			(e) => {
				if (e.touches.length !== 1) return;
				const [x, y] = getTouchEventCoords(e);
				updateCoordsEnd(x, y);
				if (
					listenerOptions.capture &&
					!listenerOptions.passive &&
					Math.abs(diffX.value) > Math.abs(diffY.value)
				)
					e.preventDefault();
				if (!isSwiping.value && isThresholdExceeded.value) isSwiping.value = true;
				if (isSwiping.value) onSwipe === null || onSwipe === void 0 || onSwipe(e);
			},
			listenerOptions,
		),
		useEventListener(target, ["touchend", "touchcancel"], onTouchEnd, listenerOptions),
	];
	const stop2 = () => stops.forEach((s) => s());
	return {
		isSwiping,
		direction,
		coordsStart,
		coordsEnd,
		lengthX: diffX,
		lengthY: diffY,
		stop: stop2,
	};
});
/** @line 6756 */
(function hd(e, t = {}) {
	let { threshold: n = 50, onSwipe: r, onSwipeEnd: o, onSwipeStart: i, passive: s = !0 } = t,
		l = re({ x: 0, y: 0 }),
		a = re({ x: 0, y: 0 }),
		c = C(() => l.x - a.x),
		u = C(() => l.y - a.y),
		{ max: f, abs: d } = Math,
		p = C(() => f(d(c.value), d(u.value)) >= n),
		h = b(!1),
		y = C(() =>
			p.value
				? d(c.value) > d(u.value)
					? c.value > 0
						? "left"
						: "right"
					: u.value > 0
						? "up"
						: "down"
				: "none",
		),
		m = (N) => [N.touches[0].clientX, N.touches[0].clientY],
		E = (N, S) => {
			((l.x = N), (l.y = S));
		},
		v = (N, S) => {
			((a.x = N), (a.y = S));
		},
		_ = { passive: s, capture: !s },
		O = (N) => {
			(h.value && o?.(N, y.value), (h.value = !1));
		},
		w = [
			A(
				e,
				"touchstart",
				(N) => {
					if (N.touches.length !== 1) return;
					let [S, D] = m(N);
					(E(S, D), v(S, D), i?.(N));
				},
				_,
			),
			A(
				e,
				"touchmove",
				(N) => {
					if (N.touches.length !== 1) return;
					let [S, D] = m(N);
					(v(S, D),
						_.capture && !_.passive && Math.abs(c.value) > Math.abs(u.value) && N.preventDefault(),
						!h.value && p.value && (h.value = !0),
						h.value && r?.(N));
				},
				_,
			),
			A(e, ["touchend", "touchcancel"], O, _),
		];
	return {
		isSwiping: h,
		direction: y,
		coordsStart: l,
		coordsEnd: a,
		lengthX: c,
		lengthY: u,
		stop: () => w.forEach((N) => N()),
	};
});
/** @line 6756 */
(function uC(e, t = {}) {
	let { threshold: n = 50, onSwipe: l, onSwipeEnd: r, onSwipeStart: a, passive: i = !0 } = t,
		u = eB({ x: 0, y: 0 }),
		o = eB({ x: 0, y: 0 }),
		s = t3(() => u.x - o.x),
		c = t3(() => u.y - o.y),
		{ max: v, abs: f } = Math,
		d = t3(() => v(f(s.value), f(c.value)) >= n),
		p = e1(!1),
		h = t3(() =>
			d.value
				? f(s.value) > f(c.value)
					? s.value > 0
						? "left"
						: "right"
					: c.value > 0
						? "up"
						: "down"
				: "none",
		),
		m = (e) => [e.touches[0].clientX, e.touches[0].clientY],
		g = (e, t) => {
			((o.x = e), (o.y = t));
		},
		y = { passive: i, capture: !i },
		w = [
			rN(
				e,
				"touchstart",
				(e) => {
					if (1 !== e.touches.length) return;
					let [t, n] = m(e);
					((u.x = t), (u.y = n), g(t, n), null == a || a(e));
				},
				y,
			),
			rN(
				e,
				"touchmove",
				(e) => {
					if (1 !== e.touches.length) return;
					let [t, n] = m(e);
					(g(t, n),
						y.capture && !y.passive && Math.abs(s.value) > Math.abs(c.value) && e.preventDefault(),
						!p.value && d.value && (p.value = !0),
						p.value && (null == l || l(e)));
				},
				y,
			),
			rN(
				e,
				["touchend", "touchcancel"],
				(e) => {
					(p.value && (null == r || r(e, h.value)), (p.value = !1));
				},
				y,
			),
		];
	return {
		isSwiping: p,
		direction: h,
		coordsStart: u,
		coordsEnd: o,
		lengthX: s,
		lengthY: c,
		stop: () => w.forEach((e) => e()),
	};
});
/** @line 6789 */
(e) => {
	if (isSwiping.value)
		onSwipeEnd === null || onSwipeEnd === void 0 || onSwipeEnd(e, direction.value);
	isSwiping.value = false;
};
/** @line 6794 */
(e) => {
	if (e.touches.length !== 1) return;
	const [x, y] = getTouchEventCoords(e);
	updateCoordsStart(x, y);
	updateCoordsEnd(x, y);
	onSwipeStart === null || onSwipeStart === void 0 || onSwipeStart(e);
};
/** @line 6794 */
(N) => {
	if (N.touches.length !== 1) return;
	let [S, D] = m(N);
	(E(S, D), v(S, D), i?.(N));
};
/** @line 6794 */
(e) => {
	if (1 !== e.touches.length) return;
	let [t, n] = m(e);
	((u.x = t), (u.y = n), g(t, n), null == a || a(e));
};
/** @line 6801 */
(e) => {
	if (e.touches.length !== 1) return;
	const [x, y] = getTouchEventCoords(e);
	updateCoordsEnd(x, y);
	if (
		listenerOptions.capture &&
		!listenerOptions.passive &&
		Math.abs(diffX.value) > Math.abs(diffY.value)
	)
		e.preventDefault();
	if (!isSwiping.value && isThresholdExceeded.value) isSwiping.value = true;
	if (isSwiping.value) onSwipe === null || onSwipe === void 0 || onSwipe(e);
};
/** @line 6801 */
(N) => {
	if (N.touches.length !== 1) return;
	let [S, D] = m(N);
	(v(S, D),
		_.capture && !_.passive && Math.abs(c.value) > Math.abs(u.value) && N.preventDefault(),
		!h.value && p.value && (h.value = !0),
		h.value && r?.(N));
};
/** @line 6801 */
(e) => {
	if (1 !== e.touches.length) return;
	let [t, n] = m(e);
	(g(t, n),
		y.capture && !y.passive && Math.abs(s.value) > Math.abs(c.value) && e.preventDefault(),
		!p.value && d.value && (p.value = !0),
		p.value && (null == l || l(e)));
};
/** @line 6824 */
(function useTemplateRefsList() {
	const refs = ref([]);
	refs.value.set = (el) => {
		if (el) refs.value.push(el);
	};
	onBeforeUpdate(() => {
		refs.value.length = 0;
	});
	return refs;
});
/** @line 6824 */
(function vd() {
	let e = J([]);
	return (
		(e.value.set = (t) => {
			t && e.value.push(t);
		}),
		Kr(() => {
			e.value.length = 0;
		}),
		e
	);
});
/** @line 6849 */
(function useTemporalNow(options = {}) {
	const {
		timezone: initialTimezone = "UTC",
		calendar: initialCalendar = "gregory",
		scheduler = useRafFn,
		temporal: customTemporal,
	} = options;
	const TemporalImpl = assertTemporal(resolveTemporal(customTemporal));
	const timezone = shallowRef(initialTimezone);
	const calendar = shallowRef(initialCalendar);
	const now2 = shallowRef(
		TemporalImpl.Now.zonedDateTimeISO(timezone.value).withCalendar(calendar.value),
	);
	function updateNow() {
		now2.value = TemporalImpl.Now.zonedDateTimeISO(timezone.value).withCalendar(calendar.value);
	}
	const { isActive, pause, resume } = scheduler(updateNow);
	watch2([timezone, calendar], updateNow);
	const toTimezone = (tz) => now2.value.withTimeZone(tz);
	const toCalendar = (cal) => now2.value.withCalendar(cal);
	const toPlainDate = () => now2.value.toPlainDate();
	const toPlainTime = () => now2.value.toPlainTime();
	const toPlainDateTime = () => now2.value.toPlainDateTime();
	const format = (formatOptions) => now2.value.toLocaleString(void 0, formatOptions);
	const add = (duration) => now2.value.add(duration);
	const subtract = (duration) => now2.value.subtract(duration);
	const compare = (other) => TemporalImpl.ZonedDateTime.compare(now2.value, other);
	return {
		now: now2,
		timezone,
		calendar,
		toTimezone,
		toCalendar,
		toPlainDate,
		toPlainTime,
		toPlainDateTime,
		format,
		add,
		subtract,
		compare,
		isActive,
		pause,
		resume,
	};
});
/** @line 6849 */
(function yd(e = {}) {
	let { timezone: t = "UTC", calendar: n = "gregory", scheduler: r = ot, temporal: o } = e,
		i = gd(md(o)),
		s = b(t),
		l = b(n),
		a = b(i.Now.zonedDateTimeISO(s.value).withCalendar(l.value));
	function c() {
		a.value = i.Now.zonedDateTimeISO(s.value).withCalendar(l.value);
	}
	let { isActive: u, pause: f, resume: d } = r(c);
	return (
		M([s, l], c),
		{
			now: a,
			timezone: s,
			calendar: l,
			toTimezone: (x) => a.value.withTimeZone(x),
			toCalendar: (x) => a.value.withCalendar(x),
			toPlainDate: () => a.value.toPlainDate(),
			toPlainTime: () => a.value.toPlainTime(),
			toPlainDateTime: () => a.value.toPlainDateTime(),
			format: (x) => a.value.toLocaleString(void 0, x),
			add: (x) => a.value.add(x),
			subtract: (x) => a.value.subtract(x),
			compare: (x) => i.ZonedDateTime.compare(a.value, x),
			isActive: u,
			pause: f,
			resume: d,
		}
	);
});
/** @line 6895 */
(function useTextDirection(options = {}) {
	const {
		document: document2 = defaultDocument,
		selector = "html",
		observe = false,
		initialValue = "ltr",
	} = options;
	function getValue2() {
		var _ref, _document$querySelect;
		return (_ref =
			document2 === null ||
			document2 === void 0 ||
			(_document$querySelect = document2.querySelector(selector)) === null ||
			_document$querySelect === void 0
				? void 0
				: _document$querySelect.getAttribute("dir")) !== null && _ref !== void 0
			? _ref
			: initialValue;
	}
	const dir = shallowRef(getValue2());
	tryOnMounted(() => (dir.value = getValue2()));
	if (observe && document2)
		useMutationObserver(document2.querySelector(selector), () => (dir.value = getValue2()), {
			attributes: true,
		});
	return computed2({
		get() {
			return dir.value;
		},
		set(v) {
			var _document$querySelect2, _document$querySelect3;
			dir.value = v;
			if (!document2) return;
			if (dir.value)
				(_document$querySelect2 = document2.querySelector(selector)) === null ||
					_document$querySelect2 === void 0 ||
					_document$querySelect2.setAttribute("dir", dir.value);
			else
				(_document$querySelect3 = document2.querySelector(selector)) === null ||
					_document$querySelect3 === void 0 ||
					_document$querySelect3.removeAttribute("dir");
		},
	});
});
/** @line 6895 */
(function _d(e = {}) {
	let { document: t = ge, selector: n = "html", observe: r = !1, initialValue: o = "ltr" } = e;
	function i() {
		var l, a;
		return (l =
			t == null || (a = t.querySelector(n)) === null || a === void 0
				? void 0
				: a.getAttribute("dir")) !== null && l !== void 0
			? l
			: o;
	}
	let s = b(i());
	return (
		le(() => (s.value = i())),
		r && t && Ke(t.querySelector(n), () => (s.value = i()), { attributes: !0 }),
		C({
			get() {
				return s.value;
			},
			set(l) {
				var a, c;
				((s.value = l),
					t &&
						(s.value
							? (a = t.querySelector(n)) === null || a === void 0 || a.setAttribute("dir", s.value)
							: (c = t.querySelector(n)) === null || c === void 0 || c.removeAttribute("dir")));
			},
		})
	);
});
/** @line 6895 */
(function uF(e = {}) {
	let { document: t = rM, selector: n = "html", observe: l = !1, initialValue: r = "ltr" } = e;
	function a() {
		var e, l;
		return null !=
			(e = null == t || null == (l = t.querySelector(n)) ? void 0 : l.getAttribute("dir"))
			? e
			: r;
	}
	let i = e1(a());
	return (
		lV(() => (i.value = a())),
		l && t && rz(t.querySelector(n), () => (i.value = a()), { attributes: !0 }),
		t3({
			get: () => i.value,
			set(e) {
				var l, r;
				((i.value = e),
					t &&
						(i.value
							? null == (l = t.querySelector(n)) || l.setAttribute("dir", i.value)
							: null == (r = t.querySelector(n)) || r.removeAttribute("dir")));
			},
		})
	);
});
/** @line 6897 */
(function getValue2() {
	var _ref, _document$querySelect;
	return (_ref =
		document2 === null ||
		document2 === void 0 ||
		(_document$querySelect = document2.querySelector(selector)) === null ||
		_document$querySelect === void 0
			? void 0
			: _document$querySelect.getAttribute("dir")) !== null && _ref !== void 0
		? _ref
		: initialValue;
});
/** @line 6897 */
(function i() {
	var l, a;
	return (l =
		t == null || (a = t.querySelector(n)) === null || a === void 0
			? void 0
			: a.getAttribute("dir")) !== null && l !== void 0
		? l
		: o;
});
/** @line 6897 */
(function a() {
	var e, l;
	return null !=
		(e = null == t || null == (l = t.querySelector(n)) ? void 0 : l.getAttribute("dir"))
		? e
		: r;
});
/** @line 6908 */
({
	method(v) {
		var _document$querySelect2, _document$querySelect3;
		dir.value = v;
		if (!document2) return;
		if (dir.value)
			(_document$querySelect2 = document2.querySelector(selector)) === null ||
				_document$querySelect2 === void 0 ||
				_document$querySelect2.setAttribute("dir", dir.value);
		else
			(_document$querySelect3 = document2.querySelector(selector)) === null ||
				_document$querySelect3 === void 0 ||
				_document$querySelect3.removeAttribute("dir");
	},
});
/** @line 6908 */
({
	method(l) {
		var a, c;
		((s.value = l),
			t &&
				(s.value
					? (a = t.querySelector(n)) === null || a === void 0 || a.setAttribute("dir", s.value)
					: (c = t.querySelector(n)) === null || c === void 0 || c.removeAttribute("dir")));
	},
});
/** @line 6908 */
({
	method(e) {
		var l, r;
		((i.value = e),
			t &&
				(i.value
					? null == (l = t.querySelector(n)) || l.setAttribute("dir", i.value)
					: null == (r = t.querySelector(n)) || r.removeAttribute("dir")));
	},
});
/** @line 6918 */
(function getRangesFromSelection(selection) {
	var _selection$rangeCount;
	const rangeCount =
		(_selection$rangeCount = selection.rangeCount) !== null && _selection$rangeCount !== void 0
			? _selection$rangeCount
			: 0;
	return Array.from({ length: rangeCount }, (_, i) => selection.getRangeAt(i));
});
/** @line 6930 */
(function useTextSelection(options = {}) {
	var _window$getSelection;
	const { window: window2 = defaultWindow } = options;
	const selection = shallowRef(
		(_window$getSelection =
			window2 === null || window2 === void 0 ? void 0 : window2.getSelection()) !== null &&
			_window$getSelection !== void 0
			? _window$getSelection
			: null,
	);
	const text = computed2(() => {
		var _selection$value$toSt, _selection$value;
		return (_selection$value$toSt =
			(_selection$value = selection.value) === null || _selection$value === void 0
				? void 0
				: _selection$value.toString()) !== null && _selection$value$toSt !== void 0
			? _selection$value$toSt
			: "";
	});
	const ranges = computed2(() => (selection.value ? getRangesFromSelection(selection.value) : []));
	const rects = computed2(() => ranges.value.map((range) => range.getBoundingClientRect()));
	function onSelectionChange() {
		selection.value = null;
		if (window2) selection.value = window2.getSelection();
	}
	if (window2)
		useEventListener(window2.document, "selectionchange", onSelectionChange, { passive: true });
	return {
		text,
		rects,
		ranges,
		selection,
	};
});
/** @line 6930 */
(function bd(e = {}) {
	var t;
	let { window: n = $ } = e,
		r = b((t = n?.getSelection()) !== null && t !== void 0 ? t : null),
		o = C(() => {
			var a, c;
			return (a = (c = r.value) === null || c === void 0 ? void 0 : c.toString()) !== null &&
				a !== void 0
				? a
				: "";
		}),
		i = C(() => (r.value ? Ed(r.value) : [])),
		s = C(() => i.value.map((a) => a.getBoundingClientRect()));
	function l() {
		((r.value = null), n && (r.value = n.getSelection()));
	}
	return (
		n && A(n.document, "selectionchange", l, { passive: !0 }),
		{ text: o, rects: s, ranges: i, selection: r }
	);
});
/** @line 6930 */
(function uL(e = {}) {
	var t;
	let { window: n = rR } = e,
		l = e1(null != (t = null == n ? void 0 : n.getSelection()) ? t : null),
		r = t3(() => {
			var e, t;
			return null != (e = null == (t = l.value) ? void 0 : t.toString()) ? e : "";
		}),
		a = t3(() => {
			var e, t;
			return l.value
				? Array.from({ length: null != (t = (e = l.value).rangeCount) ? t : 0 }, (t, n) =>
						e.getRangeAt(n),
					)
				: [];
		}),
		i = t3(() => a.value.map((e) => e.getBoundingClientRect()));
	return (
		n &&
			rN(
				n.document,
				"selectionchange",
				function () {
					((l.value = null), n && (l.value = n.getSelection()));
				},
				{ passive: !0 },
			),
		{ text: r, rects: i, ranges: a, selection: l }
	);
});
/** @line 6934 */
() => {
	var _selection$value$toSt, _selection$value;
	return (_selection$value$toSt =
		(_selection$value = selection.value) === null || _selection$value === void 0
			? void 0
			: _selection$value.toString()) !== null && _selection$value$toSt !== void 0
		? _selection$value$toSt
		: "";
};
/** @line 6934 */
() => {
	var e, t;
	return null != (e = null == (t = l.value) ? void 0 : t.toString()) ? e : "";
};
/** @line 6966 */
(function useTextareaAutosize(options = {}) {
	var _options$input, _options$styleProp;
	const { window: window2 = defaultWindow } = options;
	const textarea = toRef2(options === null || options === void 0 ? void 0 : options.element);
	const input = toRef2(
		(_options$input = options === null || options === void 0 ? void 0 : options.input) !== null &&
			_options$input !== void 0
			? _options$input
			: "",
	);
	const styleProp =
		(_options$styleProp = options === null || options === void 0 ? void 0 : options.styleProp) !==
			null && _options$styleProp !== void 0
			? _options$styleProp
			: "height";
	const textareaScrollHeight = shallowRef(1);
	const textareaOldWidth = shallowRef(0);
	function triggerResize() {
		var _textarea$value;
		if (!textarea.value) return;
		let height = "";
		const maxHeight = options === null || options === void 0 ? void 0 : options.maxHeight;
		textarea.value.style[styleProp] = "1px";
		textareaScrollHeight.value =
			(_textarea$value = textarea.value) === null || _textarea$value === void 0
				? void 0
				: _textarea$value.scrollHeight;
		const _styleTarget = toValue(
			options === null || options === void 0 ? void 0 : options.styleTarget,
		);
		const styleHeight =
			maxHeight != null
				? `${Math.min(textareaScrollHeight.value, maxHeight)}px`
				: `${textareaScrollHeight.value}px`;
		if (_styleTarget) _styleTarget.style[styleProp] = styleHeight;
		else height = styleHeight;
		textarea.value.style[styleProp] = height;
	}
	watch2([input, textarea], () => nextTick(triggerResize), { immediate: true });
	watch2(textareaScrollHeight, () => {
		var _options$onResize;
		return options === null ||
			options === void 0 ||
			(_options$onResize = options.onResize) === null ||
			_options$onResize === void 0
			? void 0
			: _options$onResize.call(options);
	});
	useResizeObserver(textarea, ([{ contentRect }]) => {
		if (textareaOldWidth.value === contentRect.width) return;
		tryRequestAnimationFrame(window2, () => {
			textareaOldWidth.value = contentRect.width;
			triggerResize();
		});
	});
	if (options === null || options === void 0 ? void 0 : options.watch)
		watch2(options.watch, triggerResize, {
			immediate: true,
			deep: true,
		});
	return {
		textarea,
		input,
		triggerResize,
	};
});
/** @line 6966 */
(function Nd(e = {}) {
	var t, n;
	let { window: r = $ } = e,
		o = oe(e?.element),
		i = oe((t = e?.input) !== null && t !== void 0 ? t : ""),
		s = (n = e?.styleProp) !== null && n !== void 0 ? n : "height",
		l = b(1),
		a = b(0);
	function c() {
		var u;
		if (!o.value) return;
		let f = "",
			d = e?.maxHeight;
		((o.value.style[s] = "1px"),
			(l.value = (u = o.value) === null || u === void 0 ? void 0 : u.scrollHeight));
		let p = g(e?.styleTarget),
			h = d != null ? `${Math.min(l.value, d)}px` : `${l.value}px`;
		(p ? (p.style[s] = h) : (f = h), (o.value.style[s] = f));
	}
	return (
		M([i, o], () => ve(c), { immediate: !0 }),
		M(l, () => {
			var u;
			return e == null || (u = e.onResize) === null || u === void 0 ? void 0 : u.call(e);
		}),
		Lt(o, ([{ contentRect: u }]) => {
			a.value !== u.width &&
				wd(r, () => {
					((a.value = u.width), c());
				});
		}),
		e?.watch && M(e.watch, c, { immediate: !0, deep: !0 }),
		{ textarea: o, input: i, triggerResize: c }
	);
});
/** @line 6974 */
(function triggerResize() {
	var _textarea$value;
	if (!textarea.value) return;
	let height = "";
	const maxHeight = options === null || options === void 0 ? void 0 : options.maxHeight;
	textarea.value.style[styleProp] = "1px";
	textareaScrollHeight.value =
		(_textarea$value = textarea.value) === null || _textarea$value === void 0
			? void 0
			: _textarea$value.scrollHeight;
	const _styleTarget = toValue(
		options === null || options === void 0 ? void 0 : options.styleTarget,
	);
	const styleHeight =
		maxHeight != null
			? `${Math.min(textareaScrollHeight.value, maxHeight)}px`
			: `${textareaScrollHeight.value}px`;
	if (_styleTarget) _styleTarget.style[styleProp] = styleHeight;
	else height = styleHeight;
	textarea.value.style[styleProp] = height;
});
/** @line 6974 */
(function c() {
	var u;
	if (!o.value) return;
	let f = "",
		d = e?.maxHeight;
	((o.value.style[s] = "1px"),
		(l.value = (u = o.value) === null || u === void 0 ? void 0 : u.scrollHeight));
	let p = g(e?.styleTarget),
		h = d != null ? `${Math.min(l.value, d)}px` : `${l.value}px`;
	(p ? (p.style[s] = h) : (f = h), (o.value.style[s] = f));
});
/** @line 6974 */
(function c() {
	var t;
	if (!a.value) return;
	let n = "",
		l = null == e ? void 0 : e.maxHeight;
	((a.value.style[u] = "1px"), (o.value = null == (t = a.value) ? void 0 : t.scrollHeight));
	let r = e4(null == e ? void 0 : e.styleTarget),
		i = null != l ? `${Math.min(o.value, l)}px` : `${o.value}px`;
	(r ? (r.style[u] = i) : (n = i), (a.value.style[u] = n));
});
/** @line 6988 */
() => {
	var _options$onResize;
	return options === null ||
		options === void 0 ||
		(_options$onResize = options.onResize) === null ||
		_options$onResize === void 0
		? void 0
		: _options$onResize.call(options);
};
/** @line 6988 */
() => {
	var u;
	return e == null || (u = e.onResize) === null || u === void 0 ? void 0 : u.call(e);
};
/** @line 6992 */
([{ contentRect: e }]) => {
	s.value !== e.width &&
		(function (e = rR, t) {
			e && "function" == typeof e.requestAnimationFrame ? e.requestAnimationFrame(t) : t();
		})(r, () => {
			((s.value = e.width), c());
		});
};
/** @line 7017 */
(function useThrottledRefHistory(source, options = {}) {
	const { throttle = 200, trailing = true } = options;
	const filter = throttleFilter(throttle, trailing);
	return {
		...useRefHistory(source, {
			...options,
			eventFilter: filter,
		}),
	};
});
/** @line 7017 */
(function Od(e, t = {}) {
	let { throttle: n = 200, trailing: r = !0 } = t,
		o = It(n, r);
	return { ...Do(e, { ...t, eventFilter: o }) };
});
/** @line 7080 */
(function useTimeAgo(time, options = {}) {
	const { controls: exposeControls = false, scheduler = (cb) => useIntervalFn(cb, 3e4) } = options;
	const { now: now2, ...controls } = /* @__PURE__ */ useNow({
		scheduler,
		controls: true,
	});
	const timeAgo = computed2(() => formatTimeAgo(new Date(toValue(time)), options, toValue(now2)));
	if (exposeControls)
		return {
			timeAgo,
			...controls,
		};
	else return timeAgo;
});
/** @line 7080 */
(function Dd(e, t = {}) {
	let { controls: n = !1, scheduler: r = (l) => rt(l, 3e4) } = t,
		{ now: o, ...i } = Ao({ scheduler: r, controls: !0 }),
		s = C(() => Rs(new Date(g(e)), t, g(o)));
	return n ? { timeAgo: s, ...i } : s;
});
/** @line 7093 */
(function formatTimeAgo(from, options = {}, now2 = Date.now()) {
	const {
		max,
		messages = DEFAULT_MESSAGES,
		fullDateFormatter = DEFAULT_FORMATTER,
		units = DEFAULT_UNITS,
		showSecond = false,
		rounding = "round",
	} = options;
	const roundFn = typeof rounding === "number" ? (n) => +n.toFixed(rounding) : Math[rounding];
	const diff = +now2 - +from;
	const absDiff = Math.abs(diff);
	function getValue2(diff2, unit) {
		return roundFn(Math.abs(diff2) / unit.value);
	}
	function format(diff2, unit) {
		const val = getValue2(diff2, unit);
		const past = diff2 > 0;
		const str = applyFormat(unit.name, val, past);
		return applyFormat(past ? "past" : "future", str, past);
	}
	function applyFormat(name, val, isPast) {
		const formatter = messages[name];
		if (typeof formatter === "function") return formatter(val, isPast);
		return formatter.replace("{0}", val.toString());
	}
	if (absDiff < 6e4 && !showSecond) return messages.justNow;
	if (typeof max === "number" && absDiff > max) return fullDateFormatter(new Date(from));
	if (typeof max === "string") {
		var _units$find;
		const unitMax =
			(_units$find = units.find((i) => i.name === max)) === null || _units$find === void 0
				? void 0
				: _units$find.max;
		if (unitMax && absDiff > unitMax) return fullDateFormatter(new Date(from));
	}
	for (const [idx, unit] of units.entries()) {
		if (getValue2(diff, unit) <= 0 && units[idx - 1]) return format(diff, units[idx - 1]);
		if (absDiff < unit.max) return format(diff, unit);
	}
	return messages.invalid;
});
/** @line 7093 */
(function Rs(e, t = {}, n = Date.now()) {
	let {
			max: r,
			messages: o = Td,
			fullDateFormatter: i = xd,
			units: s = Sd,
			showSecond: l = !1,
			rounding: a = "round",
		} = t,
		c = typeof a == "number" ? (m) => +m.toFixed(a) : Math[a],
		u = +n - +e,
		f = Math.abs(u);
	function d(m, E) {
		return c(Math.abs(m) / E.value);
	}
	function p(m, E) {
		let v = d(m, E),
			_ = m > 0,
			O = h(E.name, v, _);
		return h(_ ? "past" : "future", O, _);
	}
	function h(m, E, v) {
		let _ = o[m];
		return typeof _ == "function" ? _(E, v) : _.replace("{0}", E.toString());
	}
	if (f < 6e4 && !l) return o.justNow;
	if (typeof r == "number" && f > r) return i(new Date(e));
	if (typeof r == "string") {
		var y;
		let m = (y = s.find((E) => E.name === r)) === null || y === void 0 ? void 0 : y.max;
		if (m && f > m) return i(new Date(e));
	}
	for (let [m, E] of s.entries()) {
		if (d(u, E) <= 0 && s[m - 1]) return p(u, s[m - 1]);
		if (f < E.max) return p(u, E);
	}
	return o.invalid;
});
/** @line 7093 */
(function uz(e, t = {}, n = Date.now()) {
	let {
			max: l,
			messages: r = u$,
			fullDateFormatter: a = uW,
			units: i = uI,
			showSecond: u = !1,
			rounding: o = "round",
		} = t,
		s = "number" == typeof o ? (e) => +e.toFixed(o) : Math[o],
		c = n - e,
		v = Math.abs(c);
	function f(e, t) {
		return s(Math.abs(e) / t.value);
	}
	function d(e, t) {
		let n = f(e, t),
			l = e > 0,
			r = p(t.name, n, l);
		return p(l ? "past" : "future", r, l);
	}
	function p(e, t, n) {
		let l = r[e];
		return "function" == typeof l ? l(t, n) : l.replace("{0}", t.toString());
	}
	if (v < 6e4 && !u) return r.justNow;
	if ("number" == typeof l && v > l) return a(new Date(e));
	if ("string" == typeof l) {
		var h;
		let t = null == (h = i.find((e) => e.name === l)) ? void 0 : h.max;
		if (t && v > t) return a(new Date(e));
	}
	for (let [e, t] of i.entries()) {
		if (0 >= f(c, t) && i[e - 1]) return d(c, i[e - 1]);
		if (v < t.max) return d(c, t);
	}
	return r.invalid;
});
/** @line 7101 */
(function format(diff2, unit) {
	const val = getValue2(diff2, unit);
	const past = diff2 > 0;
	const str = applyFormat(unit.name, val, past);
	return applyFormat(past ? "past" : "future", str, past);
});
/** @line 7101 */
(function p(m, E) {
	let v = d(m, E),
		_ = m > 0,
		O = h(E.name, v, _);
	return h(_ ? "past" : "future", O, _);
});
/** @line 7107 */
(function applyFormat(name, val, isPast) {
	const formatter = messages[name];
	if (typeof formatter === "function") return formatter(val, isPast);
	return formatter.replace("{0}", val.toString());
});
/** @line 7107 */
(function h(m, E, v) {
	let _ = o[m];
	return typeof _ == "function" ? _(E, v) : _.replace("{0}", E.toString());
});
/** @line 7107 */
(function p(e, t, n) {
	let l = r[e];
	return "function" == typeof l ? l(t, n) : l.replace("{0}", t.toString());
});
/** @line 7156 */
(function useTimeAgoIntl(time, options = {}) {
	const { controls: exposeControls = false, scheduler = (cb) => useIntervalFn(cb, 3e4) } = options;
	const { now: now2, ...controls } = /* @__PURE__ */ useNow({
		scheduler,
		controls: true,
	});
	const result = computed2(() =>
		getTimeAgoIntlResult(new Date(toValue(time)), options, toValue(now2)),
	);
	const parts = computed2(() => result.value.parts);
	const timeAgoIntl = computed2(() =>
		formatTimeAgoIntlParts(parts.value, {
			...options,
			locale: result.value.resolvedLocale,
		}),
	);
	return exposeControls
		? {
				timeAgoIntl,
				parts,
				...controls,
			}
		: timeAgoIntl;
});
/** @line 7156 */
(function Ad(e, t = {}) {
	let { controls: n = !1, scheduler: r = (c) => rt(c, 3e4) } = t,
		{ now: o, ...i } = Ao({ scheduler: r, controls: !0 }),
		s = C(() => ks(new Date(g(e)), t, g(o))),
		l = C(() => s.value.parts),
		a = C(() => Vo(l.value, { ...t, locale: s.value.resolvedLocale }));
	return n ? { timeAgoIntl: a, parts: l, ...i } : a;
});
/** @line 7187 */
(function getTimeAgoIntlResult(from, options = {}, now2 = Date.now()) {
	var _options$units;
	const { locale, relativeTimeFormatOptions = { numeric: "auto" } } = options;
	const rtf = new Intl.RelativeTimeFormat(locale, relativeTimeFormatOptions);
	const { locale: resolvedLocale } = rtf.resolvedOptions();
	const diff = +from - +now2;
	const absDiff = Math.abs(diff);
	const units =
		(_options$units = options.units) !== null && _options$units !== void 0 ? _options$units : UNITS;
	for (const { name, ms } of units)
		if (absDiff >= ms)
			return {
				resolvedLocale,
				parts: rtf.formatToParts(Math.round(diff / ms), name),
			};
	return {
		resolvedLocale,
		parts: rtf.formatToParts(0, units[units.length - 1].name),
	};
});
/** @line 7187 */
(function ks(e, t = {}, n = Date.now()) {
	var r;
	let { locale: o, relativeTimeFormatOptions: i = { numeric: "auto" } } = t,
		s = new Intl.RelativeTimeFormat(o, i),
		{ locale: l } = s.resolvedOptions(),
		a = +e - +n,
		c = Math.abs(a),
		u = (r = t.units) !== null && r !== void 0 ? r : Cd;
	for (let { name: f, ms: d } of u)
		if (c >= d) return { resolvedLocale: l, parts: s.formatToParts(Math.round(a / d), f) };
	return { resolvedLocale: l, parts: s.formatToParts(0, u[u.length - 1].name) };
});
/** @line 7187 */
(function uq(e, t = {}, n = Date.now()) {
	var l;
	let { locale: r, relativeTimeFormatOptions: a = { numeric: "auto" } } = t,
		i = new Intl.RelativeTimeFormat(r, a),
		{ locale: u } = i.resolvedOptions(),
		o = e - n,
		s = Math.abs(o),
		c = null != (l = t.units) ? l : uU;
	for (let { name: e, ms: t } of c)
		if (s >= t) return { resolvedLocale: u, parts: i.formatToParts(Math.round(o / t), e) };
	return { resolvedLocale: u, parts: i.formatToParts(0, c[c.length - 1].name) };
});
/** @line 7207 */
(function formatTimeAgoIntlParts(parts, options = {}) {
	const { insertSpace = true, joinParts, locale } = options;
	if (typeof joinParts === "function") return joinParts(parts, locale);
	if (!insertSpace) return parts.map((part) => part.value).join("");
	return parts.map((part) => part.value.trim()).join(" ");
});
/** @line 7207 */
(function Vo(e, t = {}) {
	let { insertSpace: n = !0, joinParts: r, locale: o } = t;
	return typeof r == "function"
		? r(e, o)
		: n
			? e.map((i) => i.value.trim()).join(" ")
			: e.map((i) => i.value).join("");
});
/** @line 7207 */
(function uY(e, t = {}) {
	let { insertSpace: n = !0, joinParts: l, locale: r } = t;
	return "function" == typeof l
		? l(e, r)
		: n
			? e.map((e) => e.value.trim()).join(" ")
			: e.map((e) => e.value).join("");
});
/** @line 7214 */
(function useTimeoutPoll(fn, interval, options = {}) {
	const { immediate = true, immediateCallback = false } = options;
	const { start } = useTimeoutFn(loop, interval, { immediate });
	const isActive = shallowRef(false);
	async function loop() {
		if (!isActive.value) return;
		await fn();
		start();
	}
	function resume() {
		if (!isActive.value) {
			isActive.value = true;
			if (immediateCallback) fn();
			start();
		}
	}
	function pause() {
		isActive.value = false;
	}
	if (immediate && isClient) resume();
	tryOnScopeDispose(pause);
	return {
		isActive,
		pause,
		resume,
	};
});
/** @line 7214 */
(function Pd(e, t, n = {}) {
	let { immediate: r = !0, immediateCallback: o = !1 } = n,
		{ start: i } = _t(l, t, { immediate: r }),
		s = b(!1);
	async function l() {
		s.value && (await e(), i());
	}
	function a() {
		s.value || ((s.value = !0), o && e(), i());
	}
	function c() {
		s.value = !1;
	}
	return (r && se && a(), K(c), { isActive: s, pause: c, resume: a });
});
/** @line 7214 */
(function uG(e, t, n = {}) {
	let { immediate: l = !0, immediateCallback: r = !1 } = n,
		{ start: a } = ro(
			async function () {
				i.value && (await e(), a());
			},
			t,
			{ immediate: l },
		),
		i = e1(!1);
	function u() {
		i.value || ((i.value = !0), r && e(), a());
	}
	function o() {
		i.value = !1;
	}
	return (l && nN && u(), nP(o), { isActive: i, pause: o, resume: u });
});
/** @line 7242 */
(function useTimestamp(options = {}) {
	const { controls: exposeControls = false, offset = 0, scheduler = useRafFn, callback } = options;
	const ts = shallowRef(timestamp() + offset);
	const update = () => (ts.value = timestamp() + offset);
	const controls = scheduler(
		callback
			? () => {
					update();
					callback(ts.value);
				}
			: update,
	);
	if (exposeControls)
		return {
			timestamp: ts,
			...controls,
		};
	else return ts;
});
/** @line 7242 */
(function Rd(e = {}) {
	let { controls: t = !1, offset: n = 0, scheduler: r = ot, callback: o } = e,
		i = b(tt() + n),
		s = () => (i.value = tt() + n),
		l = r(
			o
				? () => {
						(s(), o(i.value));
					}
				: s,
		);
	return t ? { timestamp: i, ...l } : i;
});
/** @line 7257 */
(function useTitle(newTitle = null, options = {}) {
	var _document$title, _ref;
	const { document: document2 = defaultDocument, restoreOnUnmount = (t) => t } = options;
	const originalTitle =
		(_document$title = document2 === null || document2 === void 0 ? void 0 : document2.title) !==
			null && _document$title !== void 0
			? _document$title
			: "";
	const title = toRef2(
		(_ref =
			newTitle !== null && newTitle !== void 0
				? newTitle
				: document2 === null || document2 === void 0
					? void 0
					: document2.title) !== null && _ref !== void 0
			? _ref
			: null,
	);
	const isReadonly2 = !!(newTitle && typeof newTitle === "function");
	function format(t) {
		if (!("titleTemplate" in options)) return t;
		const template = options.titleTemplate || "%s";
		return typeof template === "function" ? template(t) : toValue(template).replace(/%s/g, t);
	}
	watch2(
		title,
		(newValue, oldValue) => {
			if (newValue !== oldValue && document2)
				document2.title = format(newValue !== null && newValue !== void 0 ? newValue : "");
		},
		{ immediate: true },
	);
	if (options.observe && !options.titleTemplate && document2 && !isReadonly2) {
		var _document$head;
		useMutationObserver(
			(_document$head = document2.head) === null || _document$head === void 0
				? void 0
				: _document$head.querySelector("title"),
			() => {
				if (document2 && document2.title !== title.value) title.value = format(document2.title);
			},
			{ childList: true },
		);
	}
	tryOnScopeDispose(() => {
		if (restoreOnUnmount) {
			const restoredTitle = restoreOnUnmount(originalTitle, title.value || "");
			if (restoredTitle != null && document2) document2.title = restoredTitle;
		}
	});
	return title;
});
/** @line 7257 */
(function kd(e = null, t = {}) {
	var n, r;
	let { document: o = ge, restoreOnUnmount: i = (f) => f } = t,
		s = (n = o?.title) !== null && n !== void 0 ? n : "",
		l = oe((r = e ?? o?.title) !== null && r !== void 0 ? r : null),
		a = !!(e && typeof e == "function");
	function c(f) {
		if (!("titleTemplate" in t)) return f;
		let d = t.titleTemplate || "%s";
		return typeof d == "function" ? d(f) : g(d).replace(/%s/g, f);
	}
	if (
		(M(
			l,
			(f, d) => {
				f !== d && o && (o.title = c(f ?? ""));
			},
			{ immediate: !0 },
		),
		t.observe && !t.titleTemplate && o && !a)
	) {
		var u;
		Ke(
			(u = o.head) === null || u === void 0 ? void 0 : u.querySelector("title"),
			() => {
				o && o.title !== l.value && (l.value = c(o.title));
			},
			{ childList: !0 },
		);
	}
	return (
		K(() => {
			if (i) {
				let f = i(s, l.value || "");
				f != null && o && (o.title = f);
			}
		}),
		l
	);
});
/** @line 7263 */
(function format(t) {
	if (!("titleTemplate" in options)) return t;
	const template = options.titleTemplate || "%s";
	return typeof template === "function" ? template(t) : toValue(template).replace(/%s/g, t);
});
/** @line 7263 */
(function c(f) {
	if (!("titleTemplate" in t)) return f;
	let d = t.titleTemplate || "%s";
	return typeof d == "function" ? d(f) : g(d).replace(/%s/g, f);
});
/** @line 7263 */
(function c(e) {
	if (!("titleTemplate" in t)) return e;
	let n = t.titleTemplate || "%s";
	return "function" == typeof n ? n(e) : e4(n).replace(/%s/g, e);
});
/** @line 7268 */
(newValue, oldValue) => {
	if (newValue !== oldValue && document2)
		document2.title = format(newValue !== null && newValue !== void 0 ? newValue : "");
};
/** @line 7277 */
() => {
	if (restoreOnUnmount) {
		const restoredTitle = restoreOnUnmount(originalTitle, title.value || "");
		if (restoredTitle != null && document2) document2.title = restoredTitle;
	}
};
/** @line 7277 */
() => {
	if (i) {
		let f = i(s, l.value || "");
		f != null && o && (o.title = f);
	}
};
/** @line 7277 */
() => {
	if (i) {
		let e = i(u, o.value || "");
		null != e && a && (a.title = e);
	}
};
/** @line 7439 */
(function createEasingFunction([p0, p1, p2, p3]) {
	const a = (a1, a2) => 1 - 3 * a2 + 3 * a1;
	const b = (a1, a2) => 3 * a2 - 6 * a1;
	const c = (a1) => 3 * a1;
	const calcBezier = (t, a1, a2) => ((a(a1, a2) * t + b(a1, a2)) * t + c(a1)) * t;
	const getSlope = (t, a1, a2) => 3 * a(a1, a2) * t * t + 2 * b(a1, a2) * t + c(a1);
	const getTforX = (x) => {
		let aGuessT = x;
		for (let i = 0; i < 4; ++i) {
			const currentSlope = getSlope(aGuessT, p0, p2);
			if (currentSlope === 0) return aGuessT;
			const currentX = calcBezier(aGuessT, p0, p2) - x;
			aGuessT -= currentX / currentSlope;
		}
		return aGuessT;
	};
	return (x) => (p0 === p1 && p2 === p3 ? x : calcBezier(getTforX(x), p1, p3));
});
/** @line 7439 */
(function Id([e, t, n, r]) {
	let o = (u, f) => 1 - 3 * f + 3 * u,
		i = (u, f) => 3 * f - 6 * u,
		s = (u) => 3 * u,
		l = (u, f, d) => ((o(f, d) * u + i(f, d)) * u + s(f)) * u,
		a = (u, f, d) => 3 * o(f, d) * u * u + 2 * i(f, d) * u + s(f),
		c = (u) => {
			let f = u;
			for (let d = 0; d < 4; ++d) {
				let p = a(f, e, n);
				if (p === 0) return f;
				let h = l(f, e, n) - u;
				f -= h / p;
			}
			return f;
		};
	return (u) => (e === t && n === r ? u : l(c(u), t, r));
});
/** @line 7439 */
(r) =>
	e === t && n === l
		? r
		: i(
				((t) => {
					let l = t;
					for (let r = 0; r < 4; ++r) {
						let r = u(l, e, n);
						if (0 === r) break;
						let a = i(l, e, n) - t;
						l -= a / r;
					}
					return l;
				})(r),
				t,
				l,
			);
/** @line 7445 */
(x) => {
	let aGuessT = x;
	for (let i = 0; i < 4; ++i) {
		const currentSlope = getSlope(aGuessT, p0, p2);
		if (currentSlope === 0) return aGuessT;
		const currentX = calcBezier(aGuessT, p0, p2) - x;
		aGuessT -= currentX / currentSlope;
	}
	return aGuessT;
};
/** @line 7445 */
(t) => {
	let l = t;
	for (let r = 0; r < 4; ++r) {
		let r = u(l, e, n);
		if (0 === r) break;
		let a = i(l, e, n) - t;
		l -= a / r;
	}
	return l;
};
/** @line 7460 */
(function defaultInterpolation(a, b, t) {
	const aVal = toValue(a);
	const bVal = toValue(b);
	if (typeof aVal === "number" && typeof bVal === "number") return lerp(aVal, bVal, t);
	if (Array.isArray(aVal) && Array.isArray(bVal))
		return aVal.map((v, i) => lerp(v, toValue(bVal[i]), t));
	throw new TypeError("Unknown transition type, specify an interpolation function.");
});
/** @line 7460 */
(function $d(e, t, n) {
	let r = g(e),
		o = g(t);
	if (typeof r == "number" && typeof o == "number") return ns(r, o, n);
	if (Array.isArray(r) && Array.isArray(o)) return r.map((i, s) => ns(i, g(o[s]), n));
	throw new TypeError("Unknown transition type, specify an interpolation function.");
});
/** @line 7460 */
(function uQ(e, t, n) {
	let l = e4(e),
		r = e4(t);
	if ("number" == typeof l && "number" == typeof r) return l + n * (r - l);
	if (Array.isArray(l) && Array.isArray(r)) return l.map((e, t) => e + n * (e4(r[t]) - e));
	throw TypeError("Unknown transition type, specify an interpolation function.");
});
/** @line 7467 */
(function normalizeEasing(easing) {
	var _toValue;
	return typeof easing === "function"
		? easing
		: (_toValue = toValue(easing)) !== null && _toValue !== void 0
			? _toValue
			: identity;
});
/** @line 7467 */
(function rs(e) {
	var t;
	return typeof e == "function" ? e : (t = g(e)) !== null && t !== void 0 ? t : Zn;
});
/** @line 7479 */
(function transition(source, from, to, options = {}) {
	var _toValue2;
	const { window: window2 = defaultWindow } = options;
	const fromVal = toValue(from);
	const toVal = toValue(to);
	const duration =
		(_toValue2 = toValue(options.duration)) !== null && _toValue2 !== void 0 ? _toValue2 : 1e3;
	const startedAt = Date.now();
	const endAt = Date.now() + duration;
	const interpolation =
		typeof options.interpolation === "function" ? options.interpolation : defaultInterpolation;
	const trans =
		typeof options.easing !== "undefined"
			? normalizeEasing(options.easing)
			: normalizeEasing(options.transition);
	const ease = typeof trans === "function" ? trans : createEasingFunction(trans);
	return new Promise((resolve) => {
		source.value = fromVal;
		const tick = () => {
			var _options$abort;
			if (
				(_options$abort = options.abort) === null || _options$abort === void 0
					? void 0
					: _options$abort.call(options)
			) {
				resolve();
				return;
			}
			const now2 = Date.now();
			const alpha = ease((now2 - startedAt) / duration);
			source.value = interpolation(fromVal, toVal, alpha);
			if (now2 < endAt)
				window2 === null || window2 === void 0 || window2.requestAnimationFrame(tick);
			else {
				source.value = toVal;
				resolve();
			}
		};
		tick();
	});
});
/** @line 7479 */
(function Po(e, t, n, r = {}) {
	var o;
	let { window: i = $ } = r,
		s = g(t),
		l = g(n),
		a = (o = g(r.duration)) !== null && o !== void 0 ? o : 1e3,
		c = Date.now(),
		u = Date.now() + a,
		f = typeof r.interpolation == "function" ? r.interpolation : $d,
		d = typeof r.easing < "u" ? rs(r.easing) : rs(r.transition),
		p = typeof d == "function" ? d : Id(d);
	return new Promise((h) => {
		e.value = s;
		let y = () => {
			var m;
			if (!((m = r.abort) === null || m === void 0) && m.call(r)) {
				h();
				return;
			}
			let E = Date.now(),
				v = p((E - c) / a);
			((e.value = f(s, l, v)), E < u ? i?.requestAnimationFrame(y) : ((e.value = l), h()));
		};
		y();
	});
});
/** @line 7479 */
(function u0(e, t, n, l = {}) {
	var r;
	let { window: a = rR } = l,
		i = e4(t),
		u = e4(n),
		o = null != (r = e4(l.duration)) ? r : 1e3,
		s = Date.now(),
		c = Date.now() + o,
		v = "function" == typeof l.interpolation ? l.interpolation : uQ,
		f = void 0 !== l.easing ? uZ(l.easing) : uZ(l.transition),
		d =
			"function" == typeof f
				? f
				: (function ([e, t, n, l]) {
						let r = (e, t) => 1 - 3 * t + 3 * e,
							a = (e, t) => 3 * t - 6 * e,
							i = (e, t, n) => ((r(t, n) * e + a(t, n)) * e + 3 * t) * e,
							u = (e, t, n) => 3 * r(t, n) * e * e + 2 * a(t, n) * e + 3 * t;
						return (r) =>
							e === t && n === l
								? r
								: i(
										((t) => {
											let l = t;
											for (let r = 0; r < 4; ++r) {
												let r = u(l, e, n);
												if (0 === r) break;
												let a = i(l, e, n) - t;
												l -= a / r;
											}
											return l;
										})(r),
										t,
										l,
									);
					})(f);
	return new Promise((t) => {
		e.value = i;
		let n = () => {
			var r;
			if (null == (r = l.abort) ? void 0 : r.call(l)) return void t();
			let f = Date.now();
			((e.value = v(i, u, d((f - s) / o))),
				f < c ? null == a || a.requestAnimationFrame(n) : ((e.value = u), t()));
		};
		n();
	});
});
/** @line 7490 */
(resolve) => {
	source.value = fromVal;
	const tick = () => {
		var _options$abort;
		if (
			(_options$abort = options.abort) === null || _options$abort === void 0
				? void 0
				: _options$abort.call(options)
		) {
			resolve();
			return;
		}
		const now2 = Date.now();
		const alpha = ease((now2 - startedAt) / duration);
		source.value = interpolation(fromVal, toVal, alpha);
		if (now2 < endAt) window2 === null || window2 === void 0 || window2.requestAnimationFrame(tick);
		else {
			source.value = toVal;
			resolve();
		}
	};
	tick();
};
/** @line 7490 */
(h) => {
	e.value = s;
	let y = () => {
		var m;
		if (!((m = r.abort) === null || m === void 0) && m.call(r)) {
			h();
			return;
		}
		let E = Date.now(),
			v = p((E - c) / a);
		((e.value = f(s, l, v)), E < u ? i?.requestAnimationFrame(y) : ((e.value = l), h()));
	};
	y();
};
/** @line 7490 */
(t) => {
	e.value = i;
	let n = () => {
		var r;
		if (null == (r = l.abort) ? void 0 : r.call(l)) return void t();
		let f = Date.now();
		((e.value = v(i, u, d((f - s) / o))),
			f < c ? null == a || a.requestAnimationFrame(n) : ((e.value = u), t()));
	};
	n();
};
/** @line 7492 */
() => {
	var _options$abort;
	if (
		(_options$abort = options.abort) === null || _options$abort === void 0
			? void 0
			: _options$abort.call(options)
	) {
		resolve();
		return;
	}
	const now2 = Date.now();
	const alpha = ease((now2 - startedAt) / duration);
	source.value = interpolation(fromVal, toVal, alpha);
	if (now2 < endAt) window2 === null || window2 === void 0 || window2.requestAnimationFrame(tick);
	else {
		source.value = toVal;
		resolve();
	}
};
/** @line 7492 */
() => {
	var m;
	if (!((m = r.abort) === null || m === void 0) && m.call(r)) {
		h();
		return;
	}
	let E = Date.now(),
		v = p((E - c) / a);
	((e.value = f(s, l, v)), E < u ? i?.requestAnimationFrame(y) : ((e.value = l), h()));
};
/** @line 7492 */
() => {
	var r;
	if (null == (r = l.abort) ? void 0 : r.call(l)) return void t();
	let f = Date.now();
	((e.value = v(i, u, d((f - s) / o))),
		f < c ? null == a || a.requestAnimationFrame(n) : ((e.value = u), t()));
};
/** @line 7529 */
(function useTransition(source, options = {}) {
	let currentId = 0;
	const sourceVal = () => {
		const v = toValue(source);
		return typeof options.interpolation === "undefined" && Array.isArray(v) ? v.map(toValue) : v;
	};
	const outputRef = shallowRef(sourceVal());
	watch2(
		sourceVal,
		async (to) => {
			var _options$onStarted, _options$onFinished;
			if (toValue(options.disabled)) return;
			const id = ++currentId;
			if (options.delay) await promiseTimeout(toValue(options.delay));
			if (id !== currentId) return;
			(_options$onStarted = options.onStarted) === null ||
				_options$onStarted === void 0 ||
				_options$onStarted.call(options);
			await transition(outputRef, outputRef.value, to, {
				...options,
				abort: () => {
					var _options$abort2;
					return (
						id !== currentId ||
						((_options$abort2 = options.abort) === null || _options$abort2 === void 0
							? void 0
							: _options$abort2.call(options))
					);
				},
			});
			(_options$onFinished = options.onFinished) === null ||
				_options$onFinished === void 0 ||
				_options$onFinished.call(options);
		},
		{ deep: true },
	);
	watch2(
		() => toValue(options.disabled),
		(disabled) => {
			if (disabled) {
				currentId++;
				outputRef.value = sourceVal();
			}
		},
	);
	tryOnScopeDispose(() => {
		currentId++;
	});
	return computed2(() => (toValue(options.disabled) ? sourceVal() : outputRef.value));
});
/** @line 7529 */
(function Ld(e, t = {}) {
	let n = 0,
		r = () => {
			let i = g(e);
			return typeof t.interpolation > "u" && Array.isArray(i) ? i.map(g) : i;
		},
		o = b(r());
	return (
		M(
			r,
			async (i) => {
				var s, l;
				if (g(t.disabled)) return;
				let a = ++n;
				(t.delay && (await Rt(g(t.delay))),
					a === n &&
						((s = t.onStarted) === null || s === void 0 || s.call(t),
						await Po(o, o.value, i, {
							...t,
							abort: () => {
								var c;
								return a !== n || ((c = t.abort) === null || c === void 0 ? void 0 : c.call(t));
							},
						}),
						(l = t.onFinished) === null || l === void 0 || l.call(t)));
			},
			{ deep: !0 },
		),
		M(
			() => g(t.disabled),
			(i) => {
				i && (n++, (o.value = r()));
			},
		),
		K(() => {
			n++;
		}),
		C(() => (g(t.disabled) ? r() : o.value))
	);
});
/** @line 7531 */
() => {
	const v = toValue(source);
	return typeof options.interpolation === "undefined" && Array.isArray(v) ? v.map(toValue) : v;
};
/** @line 7531 */
() => {
	let i = g(e);
	return typeof t.interpolation > "u" && Array.isArray(i) ? i.map(g) : i;
};
/** @line 7531 */
() => {
	let n = e4(e);
	return void 0 === t.interpolation && Array.isArray(n) ? n.map(e4) : n;
};
/** @line 7536 */
async (to) => {
	var _options$onStarted, _options$onFinished;
	if (toValue(options.disabled)) return;
	const id = ++currentId;
	if (options.delay) await promiseTimeout(toValue(options.delay));
	if (id !== currentId) return;
	(_options$onStarted = options.onStarted) === null ||
		_options$onStarted === void 0 ||
		_options$onStarted.call(options);
	await transition(outputRef, outputRef.value, to, {
		...options,
		abort: () => {
			var _options$abort2;
			return (
				id !== currentId ||
				((_options$abort2 = options.abort) === null || _options$abort2 === void 0
					? void 0
					: _options$abort2.call(options))
			);
		},
	});
	(_options$onFinished = options.onFinished) === null ||
		_options$onFinished === void 0 ||
		_options$onFinished.call(options);
};
/** @line 7536 */
async (i) => {
	var s, l;
	if (g(t.disabled)) return;
	let a = ++n;
	(t.delay && (await Rt(g(t.delay))),
		a === n &&
			((s = t.onStarted) === null || s === void 0 || s.call(t),
			await Po(o, o.value, i, {
				...t,
				abort: () => {
					var c;
					return a !== n || ((c = t.abort) === null || c === void 0 ? void 0 : c.call(t));
				},
			}),
			(l = t.onFinished) === null || l === void 0 || l.call(t)));
};
/** @line 7536 */
async (e) => {
	var l, a;
	if (e4(t.disabled)) return;
	let i = ++n;
	(t.delay && (await n6(e4(t.delay))),
		i === n &&
			(null == (l = t.onStarted) || l.call(t),
			await u0(r, r.value, e, {
				...t,
				abort: () => {
					var e;
					return i !== n || (null == (e = t.abort) ? void 0 : e.call(t));
				},
			}),
			null == (a = t.onFinished) || a.call(t)));
};
/** @line 7545 */
() => {
	var _options$abort2;
	return (
		id !== currentId ||
		((_options$abort2 = options.abort) === null || _options$abort2 === void 0
			? void 0
			: _options$abort2.call(options))
	);
};
/** @line 7571 */
(function useUrlSearchParams(mode = "history", options = {}) {
	const {
		initialValue = {},
		removeNullishValues = true,
		removeFalsyValues = false,
		write: enableWrite = true,
		writeMode = "replace",
		window: window2 = defaultWindow,
		stringify = (params) => params.toString(),
	} = options;
	if (!window2) return reactive(initialValue);
	const state = reactive({});
	function getRawParams() {
		if (mode === "history") return window2.location.search || "";
		else if (mode === "hash") {
			const hash = window2.location.hash || "";
			const index = hash.indexOf("?");
			return index > 0 ? hash.slice(index) : "";
		} else return (window2.location.hash || "").replace(/^#/, "");
	}
	function constructQuery(params) {
		const stringified = stringify(params);
		if (mode === "history")
			return `${stringified ? `?${stringified}` : ""}${window2.location.hash || ""}`;
		if (mode === "hash-params")
			return `${window2.location.search || ""}${stringified ? `#${stringified}` : ""}`;
		const hash = window2.location.hash || "#";
		const index = hash.indexOf("?");
		if (index > 0)
			return `${window2.location.search || ""}${hash.slice(0, index)}${stringified ? `?${stringified}` : ""}`;
		return `${window2.location.search || ""}${hash}${stringified ? `?${stringified}` : ""}`;
	}
	function read() {
		return new URLSearchParams(getRawParams());
	}
	function updateState(params) {
		const unusedKeys = new Set(Object.keys(state));
		for (const key of params.keys()) {
			const paramsForKey = params.getAll(key);
			state[key] = paramsForKey.length > 1 ? paramsForKey : params.get(key) || "";
			unusedKeys.delete(key);
		}
		Array.from(unusedKeys).forEach((key) => delete state[key]);
	}
	const { pause, resume } = watchPausable(
		state,
		() => {
			const params = new URLSearchParams("");
			Object.keys(state).forEach((key) => {
				const mapEntry = state[key];
				if (Array.isArray(mapEntry)) mapEntry.forEach((value) => params.append(key, value));
				else if (removeNullishValues && mapEntry == null) params.delete(key);
				else if (removeFalsyValues && !mapEntry) params.delete(key);
				else params.set(key, mapEntry);
			});
			write(params, false);
		},
		{ deep: true },
	);
	function write(params, shouldUpdate, shouldWriteHistory = true) {
		pause();
		if (shouldUpdate) updateState(params);
		if (writeMode === "replace")
			window2.history.replaceState(
				window2.history.state,
				window2.document.title,
				window2.location.pathname + constructQuery(params),
			);
		else if (shouldWriteHistory)
			window2.history.pushState(
				window2.history.state,
				window2.document.title,
				window2.location.pathname + constructQuery(params),
			);
		nextTick(() => resume());
	}
	function onChanged() {
		if (!enableWrite) return;
		write(read(), true, false);
	}
	const listenerOptions = { passive: true };
	useEventListener(window2, "popstate", onChanged, listenerOptions);
	if (mode !== "history") useEventListener(window2, "hashchange", onChanged, listenerOptions);
	const initial = read();
	if (initial.keys().next().value) updateState(initial);
	else Object.assign(state, initialValue);
	return state;
});
/** @line 7571 */
(function Hd(e = "history", t = {}) {
	let {
		initialValue: n = {},
		removeNullishValues: r = !0,
		removeFalsyValues: o = !1,
		write: i = !0,
		writeMode: s = "replace",
		window: l = $,
		stringify: a = (O) => O.toString(),
	} = t;
	if (!l) return re(n);
	let c = re({});
	function u() {
		if (e === "history") return l.location.search || "";
		if (e === "hash") {
			let O = l.location.hash || "",
				w = O.indexOf("?");
			return w > 0 ? O.slice(w) : "";
		} else return (l.location.hash || "").replace(/^#/, "");
	}
	function f(O) {
		let w = a(O);
		if (e === "history") return `${w ? `?${w}` : ""}${l.location.hash || ""}`;
		if (e === "hash-params") return `${l.location.search || ""}${w ? `#${w}` : ""}`;
		let x = l.location.hash || "#",
			N = x.indexOf("?");
		return N > 0
			? `${l.location.search || ""}${x.slice(0, N)}${w ? `?${w}` : ""}`
			: `${l.location.search || ""}${x}${w ? `?${w}` : ""}`;
	}
	function d() {
		return new URLSearchParams(u());
	}
	function p(O) {
		let w = new Set(Object.keys(c));
		for (let x of O.keys()) {
			let N = O.getAll(x);
			((c[x] = N.length > 1 ? N : O.get(x) || ""), w.delete(x));
		}
		Array.from(w).forEach((x) => delete c[x]);
	}
	let { pause: h, resume: y } = mt(
		c,
		() => {
			let O = new URLSearchParams("");
			(Object.keys(c).forEach((w) => {
				let x = c[w];
				Array.isArray(x)
					? x.forEach((N) => O.append(w, N))
					: (r && x == null) || (o && !x)
						? O.delete(w)
						: O.set(w, x);
			}),
				m(O, !1));
		},
		{ deep: !0 },
	);
	function m(O, w, x = !0) {
		(h(),
			w && p(O),
			s === "replace"
				? l.history.replaceState(l.history.state, l.document.title, l.location.pathname + f(O))
				: x && l.history.pushState(l.history.state, l.document.title, l.location.pathname + f(O)),
			ve(() => y()));
	}
	function E() {
		i && m(d(), !0, !1);
	}
	let v = { passive: !0 };
	(A(l, "popstate", E, v), e !== "history" && A(l, "hashchange", E, v));
	let _ = d();
	return (_.keys().next().value ? p(_) : Object.assign(c, n), c);
});
/** @line 7571 */
(function u6(e = "history", t = {}) {
	let {
		initialValue: n = {},
		removeNullishValues: l = !0,
		removeFalsyValues: r = !1,
		write: a = !0,
		writeMode: i = "replace",
		window: u = rR,
		stringify: o = (e) => e.toString(),
	} = t;
	if (!u) return eB(n);
	let s = eB({});
	function c(t) {
		let n = o(t);
		if ("history" === e) return `${n ? `?${n}` : ""}${u.location.hash || ""}`;
		if ("hash-params" === e) return `${u.location.search || ""}${n ? `#${n}` : ""}`;
		let l = u.location.hash || "#",
			r = l.indexOf("?");
		return r > 0
			? `${u.location.search || ""}${l.slice(0, r)}${n ? `?${n}` : ""}`
			: `${u.location.search || ""}${l}${n ? `?${n}` : ""}`;
	}
	function v() {
		return new URLSearchParams(
			(function () {
				if ("history" === e) return u.location.search || "";
				if ("hash" !== e) return (u.location.hash || "").replace(/^#/, "");
				{
					let e = u.location.hash || "",
						t = e.indexOf("?");
					return t > 0 ? e.slice(t) : "";
				}
			})(),
		);
	}
	function f(e) {
		let t = new Set(Object.keys(s));
		for (let n of e.keys()) {
			let l = e.getAll(n);
			((s[n] = l.length > 1 ? l : e.get(n) || ""), t.delete(n));
		}
		Array.from(t).forEach((e) => delete s[e]);
	}
	let { pause: d, resume: p } = lI(
		s,
		() => {
			let e = new URLSearchParams("");
			(Object.keys(s).forEach((t) => {
				let n = s[t];
				Array.isArray(n)
					? n.forEach((n) => e.append(t, n))
					: (l && null == n) || (r && !n)
						? e.delete(t)
						: e.set(t, n);
			}),
				h(e, !1));
		},
		{ deep: !0 },
	);
	function h(e, t, n = !0) {
		(d(),
			t && f(e),
			"replace" === i
				? u.history.replaceState(u.history.state, u.document.title, u.location.pathname + c(e))
				: n && u.history.pushState(u.history.state, u.document.title, u.location.pathname + c(e)),
			tm(() => p()));
	}
	function m() {
		a && h(v(), !0, !1);
	}
	let g = { passive: !0 };
	(rN(u, "popstate", m, g), "history" !== e && rN(u, "hashchange", m, g));
	let y = v();
	return (y.keys().next().value ? f(y) : Object.assign(s, n), s);
});
/** @line 7571 */
(function () {
	if ("history" === e) return u.location.search || "";
	if ("hash" !== e) return (u.location.hash || "").replace(/^#/, "");
	{
		let e = u.location.hash || "",
			t = e.indexOf("?");
		return t > 0 ? e.slice(t) : "";
	}
});
/** @line 7575 */
(function getRawParams() {
	if (mode === "history") return window2.location.search || "";
	else if (mode === "hash") {
		const hash = window2.location.hash || "";
		const index = hash.indexOf("?");
		return index > 0 ? hash.slice(index) : "";
	} else return (window2.location.hash || "").replace(/^#/, "");
});
/** @line 7575 */
(function u() {
	if (e === "history") return l.location.search || "";
	if (e === "hash") {
		let O = l.location.hash || "",
			w = O.indexOf("?");
		return w > 0 ? O.slice(w) : "";
	} else return (l.location.hash || "").replace(/^#/, "");
});
/** @line 7583 */
(function constructQuery(params) {
	const stringified = stringify(params);
	if (mode === "history")
		return `${stringified ? `?${stringified}` : ""}${window2.location.hash || ""}`;
	if (mode === "hash-params")
		return `${window2.location.search || ""}${stringified ? `#${stringified}` : ""}`;
	const hash = window2.location.hash || "#";
	const index = hash.indexOf("?");
	if (index > 0)
		return `${window2.location.search || ""}${hash.slice(0, index)}${stringified ? `?${stringified}` : ""}`;
	return `${window2.location.search || ""}${hash}${stringified ? `?${stringified}` : ""}`;
});
/** @line 7583 */
(function f(O) {
	let w = a(O);
	if (e === "history") return `${w ? `?${w}` : ""}${l.location.hash || ""}`;
	if (e === "hash-params") return `${l.location.search || ""}${w ? `#${w}` : ""}`;
	let x = l.location.hash || "#",
		N = x.indexOf("?");
	return N > 0
		? `${l.location.search || ""}${x.slice(0, N)}${w ? `?${w}` : ""}`
		: `${l.location.search || ""}${x}${w ? `?${w}` : ""}`;
});
/** @line 7583 */
(function c(t) {
	let n = o(t);
	if ("history" === e) return `${n ? `?${n}` : ""}${u.location.hash || ""}`;
	if ("hash-params" === e) return `${u.location.search || ""}${n ? `#${n}` : ""}`;
	let l = u.location.hash || "#",
		r = l.indexOf("?");
	return r > 0
		? `${u.location.search || ""}${l.slice(0, r)}${n ? `?${n}` : ""}`
		: `${u.location.search || ""}${l}${n ? `?${n}` : ""}`;
});
/** @line 7592 */
(function v() {
	return new URLSearchParams(
		(function () {
			if ("history" === e) return u.location.search || "";
			if ("hash" !== e) return (u.location.hash || "").replace(/^#/, "");
			{
				let e = u.location.hash || "",
					t = e.indexOf("?");
				return t > 0 ? e.slice(t) : "";
			}
		})(),
	);
});
/** @line 7595 */
(function updateState(params) {
	const unusedKeys = new Set(Object.keys(state));
	for (const key of params.keys()) {
		const paramsForKey = params.getAll(key);
		state[key] = paramsForKey.length > 1 ? paramsForKey : params.get(key) || "";
		unusedKeys.delete(key);
	}
	Array.from(unusedKeys).forEach((key) => delete state[key]);
});
/** @line 7595 */
(function p(O) {
	let w = new Set(Object.keys(c));
	for (let x of O.keys()) {
		let N = O.getAll(x);
		((c[x] = N.length > 1 ? N : O.get(x) || ""), w.delete(x));
	}
	Array.from(w).forEach((x) => delete c[x]);
});
/** @line 7604 */
() => {
	const params = new URLSearchParams("");
	Object.keys(state).forEach((key) => {
		const mapEntry = state[key];
		if (Array.isArray(mapEntry)) mapEntry.forEach((value) => params.append(key, value));
		else if (removeNullishValues && mapEntry == null) params.delete(key);
		else if (removeFalsyValues && !mapEntry) params.delete(key);
		else params.set(key, mapEntry);
	});
	write(params, false);
};
/** @line 7604 */
() => {
	let O = new URLSearchParams("");
	(Object.keys(c).forEach((w) => {
		let x = c[w];
		Array.isArray(x)
			? x.forEach((N) => O.append(w, N))
			: (r && x == null) || (o && !x)
				? O.delete(w)
				: O.set(w, x);
	}),
		m(O, !1));
};
/** @line 7604 */
() => {
	let e = new URLSearchParams("");
	(Object.keys(s).forEach((t) => {
		let n = s[t];
		Array.isArray(n)
			? n.forEach((n) => e.append(t, n))
			: (l && null == n) || (r && !n)
				? e.delete(t)
				: e.set(t, n);
	}),
		h(e, !1));
};
/** @line 7606 */
(key) => {
	const mapEntry = state[key];
	if (Array.isArray(mapEntry)) mapEntry.forEach((value) => params.append(key, value));
	else if (removeNullishValues && mapEntry == null) params.delete(key);
	else if (removeFalsyValues && !mapEntry) params.delete(key);
	else params.set(key, mapEntry);
};
/** @line 7606 */
(w) => {
	let x = c[w];
	Array.isArray(x)
		? x.forEach((N) => O.append(w, N))
		: (r && x == null) || (o && !x)
			? O.delete(w)
			: O.set(w, x);
};
/** @line 7606 */
(t) => {
	let n = s[t];
	Array.isArray(n)
		? n.forEach((n) => e.append(t, n))
		: (l && null == n) || (r && !n)
			? e.delete(t)
			: e.set(t, n);
};
/** @line 7615 */
(function write(params, shouldUpdate, shouldWriteHistory = true) {
	pause();
	if (shouldUpdate) updateState(params);
	if (writeMode === "replace")
		window2.history.replaceState(
			window2.history.state,
			window2.document.title,
			window2.location.pathname + constructQuery(params),
		);
	else if (shouldWriteHistory)
		window2.history.pushState(
			window2.history.state,
			window2.document.title,
			window2.location.pathname + constructQuery(params),
		);
	nextTick(() => resume());
});
/** @line 7615 */
(function m(O, w, x = !0) {
	(h(),
		w && p(O),
		s === "replace"
			? l.history.replaceState(l.history.state, l.document.title, l.location.pathname + f(O))
			: x && l.history.pushState(l.history.state, l.document.title, l.location.pathname + f(O)),
		ve(() => y()));
});
/** @line 7615 */
(function h(e, t, n = !0) {
	(d(),
		t && f(e),
		"replace" === i
			? u.history.replaceState(u.history.state, u.document.title, u.location.pathname + c(e))
			: n && u.history.pushState(u.history.state, u.document.title, u.location.pathname + c(e)),
		tm(() => p()));
});
/** @line 7641 */
(function useUserMedia(options = {}) {
	var _options$enabled, _options$autoSwitch;
	const enabled = shallowRef(
		(_options$enabled = options.enabled) !== null && _options$enabled !== void 0
			? _options$enabled
			: false,
	);
	const autoSwitch = shallowRef(
		(_options$autoSwitch = options.autoSwitch) !== null && _options$autoSwitch !== void 0
			? _options$autoSwitch
			: true,
	);
	const constraints = ref(options.constraints);
	const { navigator: navigator2 = defaultNavigator } = options;
	const isSupported = /* @__PURE__ */ useSupported(() => {
		var _navigator$mediaDevic;
		return navigator2 === null ||
			navigator2 === void 0 ||
			(_navigator$mediaDevic = navigator2.mediaDevices) === null ||
			_navigator$mediaDevic === void 0
			? void 0
			: _navigator$mediaDevic.getUserMedia;
	});
	const stream = shallowRef();
	function getDeviceOptions(type) {
		switch (type) {
			case "video":
				if (constraints.value) return constraints.value.video || false;
				break;
			case "audio":
				if (constraints.value) return constraints.value.audio || false;
		}
	}
	async function _start() {
		if (!isSupported.value || stream.value) return;
		stream.value = await navigator2.mediaDevices.getUserMedia({
			video: getDeviceOptions("video"),
			audio: getDeviceOptions("audio"),
		});
		return stream.value;
	}
	function _stop() {
		var _stream$value;
		(_stream$value = stream.value) === null ||
			_stream$value === void 0 ||
			_stream$value.getTracks().forEach((t) => t.stop());
		stream.value = void 0;
	}
	function stop2() {
		_stop();
		enabled.value = false;
	}
	async function start() {
		await _start();
		if (stream.value) enabled.value = true;
		return stream.value;
	}
	async function restart() {
		_stop();
		return await start();
	}
	watch2(
		enabled,
		(v) => {
			if (v) _start();
			else _stop();
		},
		{ immediate: true },
	);
	watch2(
		constraints,
		() => {
			if (autoSwitch.value && stream.value) restart();
		},
		{
			immediate: true,
			deep: true,
		},
	);
	tryOnScopeDispose(() => {
		stop2();
	});
	return {
		isSupported,
		stream,
		start,
		stop: stop2,
		restart,
		constraints,
		enabled,
		autoSwitch,
	};
});
/** @line 7641 */
(function Ud(e = {}) {
	var t, n;
	let r = b((t = e.enabled) !== null && t !== void 0 ? t : !1),
		o = b((n = e.autoSwitch) !== null && n !== void 0 ? n : !0),
		i = J(e.constraints),
		{ navigator: s = be } = e,
		l = q(() => {
			var y;
			return s == null || (y = s.mediaDevices) === null || y === void 0 ? void 0 : y.getUserMedia;
		}),
		a = b();
	function c(y) {
		switch (y) {
			case "video":
				if (i.value) return i.value.video || !1;
				break;
			case "audio":
				if (i.value) return i.value.audio || !1;
		}
	}
	async function u() {
		if (!(!l.value || a.value))
			return (
				(a.value = await s.mediaDevices.getUserMedia({ video: c("video"), audio: c("audio") })),
				a.value
			);
	}
	function f() {
		var y;
		((y = a.value) === null || y === void 0 || y.getTracks().forEach((m) => m.stop()),
			(a.value = void 0));
	}
	function d() {
		(f(), (r.value = !1));
	}
	async function p() {
		return (await u(), a.value && (r.value = !0), a.value);
	}
	async function h() {
		return (f(), await p());
	}
	return (
		M(
			r,
			(y) => {
				y ? u() : f();
			},
			{ immediate: !0 },
		),
		M(
			i,
			() => {
				o.value && a.value && h();
			},
			{ immediate: !0, deep: !0 },
		),
		K(() => {
			d();
		}),
		{
			isSupported: l,
			stream: a,
			start: p,
			stop: d,
			restart: h,
			constraints: i,
			enabled: r,
			autoSwitch: o,
		}
	);
});
/** @line 7647 */
() => {
	var _navigator$mediaDevic;
	return navigator2 === null ||
		navigator2 === void 0 ||
		(_navigator$mediaDevic = navigator2.mediaDevices) === null ||
		_navigator$mediaDevic === void 0
		? void 0
		: _navigator$mediaDevic.getUserMedia;
};
/** @line 7647 */
() => {
	var y;
	return s == null || (y = s.mediaDevices) === null || y === void 0 ? void 0 : y.getUserMedia;
};
/** @line 7652 */
(function getDeviceOptions(type) {
	switch (type) {
		case "video":
			if (constraints.value) return constraints.value.video || false;
			break;
		case "audio":
			if (constraints.value) return constraints.value.audio || false;
	}
});
/** @line 7652 */
(function c(y) {
	switch (y) {
		case "video":
			if (i.value) return i.value.video || !1;
			break;
		case "audio":
			if (i.value) return i.value.audio || !1;
	}
});
/** @line 7660 */
(async function _start() {
	if (!isSupported.value || stream.value) return;
	stream.value = await navigator2.mediaDevices.getUserMedia({
		video: getDeviceOptions("video"),
		audio: getDeviceOptions("audio"),
	});
	return stream.value;
});
/** @line 7660 */
(async function u() {
	if (!(!l.value || a.value))
		return (
			(a.value = await s.mediaDevices.getUserMedia({ video: c("video"), audio: c("audio") })),
			a.value
		);
});
/** @line 7660 */
(async function c() {
	if (u.value && !o.value)
		return (
			(o.value = await i.mediaDevices.getUserMedia({ video: s("video"), audio: s("audio") })),
			o.value
		);
});
/** @line 7712 */
(function useVModel(props, key, emit, options = {}) {
	var _vm$$emit, _vm$proxy;
	const {
		clone = false,
		passive = false,
		eventName,
		deep = false,
		defaultValue,
		shouldEmit,
	} = options;
	const vm = getCurrentInstance();
	const _emit =
		emit ||
		(vm === null || vm === void 0 ? void 0 : vm.emit) ||
		(vm === null || vm === void 0 || (_vm$$emit = vm.$emit) === null || _vm$$emit === void 0
			? void 0
			: _vm$$emit.bind(vm)) ||
		(vm === null ||
		vm === void 0 ||
		(_vm$proxy = vm.proxy) === null ||
		_vm$proxy === void 0 ||
		(_vm$proxy = _vm$proxy.$emit) === null ||
		_vm$proxy === void 0
			? void 0
			: _vm$proxy.bind(vm === null || vm === void 0 ? void 0 : vm.proxy));
	let event = eventName;
	if (!key) key = "modelValue";
	event = event || `update:${key.toString()}`;
	const cloneFn = (val) =>
		!clone ? val : typeof clone === "function" ? clone(val) : cloneFnJSON(val);
	const getValue2 = () => (isDef(props[key]) ? cloneFn(props[key]) : defaultValue);
	const triggerEmit = (value) => {
		if (shouldEmit) {
			if (shouldEmit(value)) _emit(event, value);
		} else _emit(event, value);
	};
	if (passive) {
		const initialValue = getValue2();
		const proxy = ref(initialValue);
		let isUpdating = false;
		watch2(
			() => props[key],
			(v) => {
				if (!isUpdating) {
					isUpdating = true;
					proxy.value = cloneFn(v);
					nextTick(() => (isUpdating = false));
				}
			},
		);
		watch2(
			proxy,
			(v) => {
				if (!isUpdating && (v !== props[key] || deep)) triggerEmit(v);
			},
			{ deep },
		);
		return proxy;
	} else
		return computed2({
			get() {
				return getValue2();
			},
			set(value) {
				triggerEmit(value);
			},
		});
});
/** @line 7712 */
(function Ms(e, t, n, r = {}) {
	var o, i;
	let {
			clone: s = !1,
			passive: l = !1,
			eventName: a,
			deep: c = !1,
			defaultValue: u,
			shouldEmit: f,
		} = r,
		d = xe(),
		p =
			n ||
			d?.emit ||
			(d == null || (o = d.$emit) === null || o === void 0 ? void 0 : o.bind(d)) ||
			(d == null || (i = d.proxy) === null || i === void 0 || (i = i.$emit) === null || i === void 0
				? void 0
				: i.bind(d?.proxy)),
		h = a;
	(t || (t = "modelValue"), (h = h || `update:${t.toString()}`));
	let y = (v) => (s ? (typeof s == "function" ? s(v) : hn(v)) : v),
		m = () => (to(e[t]) ? y(e[t]) : u),
		E = (v) => {
			f ? f(v) && p(h, v) : p(h, v);
		};
	if (l) {
		let v = m(),
			_ = J(v),
			O = !1;
		return (
			M(
				() => e[t],
				(w) => {
					O || ((O = !0), (_.value = y(w)), ve(() => (O = !1)));
				},
			),
			M(
				_,
				(w) => {
					!O && (w !== e[t] || c) && E(w);
				},
				{ deep: c },
			),
			_
		);
	} else
		return C({
			get() {
				return m();
			},
			set(v) {
				E(v);
			},
		});
});
/** @line 7768 */
(function useVibrate(options) {
	const { pattern = [], scheduler, navigator: navigator2 = defaultNavigator } = options || {};
	const isSupported = /* @__PURE__ */ useSupported(
		() => typeof navigator2 !== "undefined" && "vibrate" in navigator2,
	);
	const patternRef = toRef2(pattern);
	const vibrate = (pattern2 = patternRef.value) => {
		if (isSupported.value) navigator2.vibrate(pattern2);
	};
	const intervalControls = scheduler === null || scheduler === void 0 ? void 0 : scheduler(vibrate);
	const stop2 = () => {
		if (isSupported.value) navigator2.vibrate(0);
		intervalControls === null || intervalControls === void 0 || intervalControls.pause();
	};
	return {
		isSupported,
		pattern,
		intervalControls,
		vibrate,
		stop: stop2,
	};
});
/** @line 7768 */
(function Bd(e) {
	let { pattern: t = [], scheduler: n, navigator: r = be } = e || {},
		o = q(() => typeof r < "u" && "vibrate" in r),
		i = oe(t),
		s = (c = i.value) => {
			o.value && r.vibrate(c);
		},
		l = n?.(s);
	return {
		isSupported: o,
		pattern: t,
		intervalControls: l,
		vibrate: s,
		stop: () => {
			(o.value && r.vibrate(0), l?.pause());
		},
	};
});
/** @line 7768 */
(function u8(e) {
	let { pattern: t = [], scheduler: n, navigator: l = rF } = e || {},
		r = rB(() => void 0 !== l && "vibrate" in l),
		a = nK(t),
		i = (e = a.value) => {
			r.value && l.vibrate(e);
		},
		u = null == n ? void 0 : n(i);
	return {
		isSupported: r,
		pattern: t,
		intervalControls: u,
		vibrate: i,
		stop: () => {
			(r.value && l.vibrate(0), null == u || u.pause());
		},
	};
});
/** @line 7792 */
(function useVirtualList(list, options) {
	const { containerStyle, wrapperProps, scrollTo, calculateRange, currentList, containerRef } =
		"itemHeight" in options
			? useVerticalVirtualList(options, list)
			: useHorizontalVirtualList(options, list);
	return {
		list: currentList,
		scrollTo,
		containerProps: {
			ref: containerRef,
			onScroll: () => {
				calculateRange();
			},
			style: containerStyle,
		},
		wrapperProps,
	};
});
/** @line 7792 */
(function u9(e, t) {
	let {
		containerStyle: n,
		wrapperProps: l,
		scrollTo: r,
		calculateRange: a,
		currentList: i,
		containerRef: u,
	} = "itemHeight" in t
		? (function (e, t) {
				let n = u7(t),
					{ state: l, source: r, currentList: a, size: i, containerRef: u } = n,
					{ itemHeight: o, overscan: s = 5 } = e,
					c = oe(l, r, o),
					v = on("vertical", s, ot(r, o), c, n),
					f = ol(o, r),
					d = t3(() => f(l.value.start)),
					p = oa(o, r);
				return (
					or(i, r, p, u, v),
					{
						calculateRange: v,
						scrollTo: os("vertical", v, f, u, o),
						containerStyle: { overflowY: "auto" },
						wrapperProps: t3(() => ({
							style: { width: "100%", height: `${p.value - d.value}px`, marginTop: `${d.value}px` },
						})),
						currentList: a,
						containerRef: u,
					}
				);
			})(t, e)
		: (function (e, t) {
				let n = u7(t),
					{ state: l, source: r, currentList: a, size: i, containerRef: u } = n,
					{ itemWidth: o, overscan: s = 5 } = e,
					c = oe(l, r, o),
					v = on("horizontal", s, ot(r, o), c, n),
					f = ol(o, r),
					d = t3(() => f(l.value.start)),
					p = oa(o, r);
				return (
					or(i, r, p, u, v),
					{
						scrollTo: os("horizontal", v, f, u, o),
						calculateRange: v,
						wrapperProps: t3(() => ({
							style: {
								height: "100%",
								width: `${p.value - d.value}px`,
								marginLeft: `${d.value}px`,
								display: "flex",
							},
						})),
						containerStyle: { overflowX: "auto" },
						currentList: a,
						containerRef: u,
					}
				);
			})(t, e);
	return {
		list: i,
		scrollTo: r,
		containerProps: {
			ref: u,
			onScroll: () => {
				a();
			},
			style: n,
		},
		wrapperProps: l,
	};
});
/** @line 7807 */
(function useVirtualListResources(list) {
	const containerRef = shallowRef(null);
	const size = useElementSize(containerRef);
	const currentList = ref([]);
	const source = shallowRef(list);
	return {
		state: ref({
			start: 0,
			end: 10,
		}),
		source,
		currentList,
		size,
		containerRef,
	};
});
/** @line 7807 */
(function Is(e) {
	let t = b(null),
		n = bs(t),
		r = J([]),
		o = b(e);
	return { state: J({ start: 0, end: 10 }), source: o, currentList: r, size: n, containerRef: t };
});
/** @line 7823 */
(function createGetViewCapacity(state, source, itemSize) {
	return (containerSize) => {
		if (typeof itemSize === "number") return Math.ceil(containerSize / itemSize);
		const { start = 0 } = state.value;
		let sum = 0;
		let capacity = 0;
		for (let i = start; i < source.value.length; i++) {
			const size = itemSize(i);
			sum += size;
			capacity = i;
			if (sum > containerSize) break;
		}
		return capacity - start;
	};
});
/** @line 7823 */
(function $s(e, t, n) {
	return (r) => {
		if (typeof n == "number") return Math.ceil(r / n);
		let { start: o = 0 } = e.value,
			i = 0,
			s = 0;
		for (let l = o; l < t.value.length; l++) {
			let a = n(l);
			if (((i += a), (s = l), i > r)) break;
		}
		return s - o;
	};
});
/** @line 7823 */
(function oe(e, t, n) {
	return (l) => {
		if ("number" == typeof n) return Math.ceil(l / n);
		let { start: r = 0 } = e.value,
			a = 0,
			i = 0;
		for (let e = r; e < t.value.length && ((a += n(e)), (i = e), !(a > l)); e++);
		return i - r;
	};
});
/** @line 7824 */
(containerSize) => {
	if (typeof itemSize === "number") return Math.ceil(containerSize / itemSize);
	const { start = 0 } = state.value;
	let sum = 0;
	let capacity = 0;
	for (let i = start; i < source.value.length; i++) {
		const size = itemSize(i);
		sum += size;
		capacity = i;
		if (sum > containerSize) break;
	}
	return capacity - start;
};
/** @line 7824 */
(r) => {
	if (typeof n == "number") return Math.ceil(r / n);
	let { start: o = 0 } = e.value,
		i = 0,
		s = 0;
	for (let l = o; l < t.value.length; l++) {
		let a = n(l);
		if (((i += a), (s = l), i > r)) break;
	}
	return s - o;
};
/** @line 7824 */
(l) => {
	if ("number" == typeof n) return Math.ceil(l / n);
	let { start: r = 0 } = e.value,
		a = 0,
		i = 0;
	for (let e = r; e < t.value.length && ((a += n(e)), (i = e), !(a > l)); e++);
	return i - r;
};
/** @line 7838 */
(function createGetOffset(source, itemSize) {
	return (scrollDirection) => {
		if (typeof itemSize === "number") return Math.floor(scrollDirection / itemSize) + 1;
		let sum = 0;
		let offset = 0;
		for (let i = 0; i < source.value.length; i++) {
			const size = itemSize(i);
			sum += size;
			if (sum >= scrollDirection) {
				offset = i;
				break;
			}
		}
		return offset + 1;
	};
});
/** @line 7838 */
(function Fs(e, t) {
	return (n) => {
		if (typeof t == "number") return Math.floor(n / t) + 1;
		let r = 0,
			o = 0;
		for (let i = 0; i < e.value.length; i++) {
			let s = t(i);
			if (((r += s), r >= n)) {
				o = i;
				break;
			}
		}
		return o + 1;
	};
});
/** @line 7838 */
(function ot(e, t) {
	return (n) => {
		if ("number" == typeof t) return Math.floor(n / t) + 1;
		let l = 0,
			r = 0;
		for (let a = 0; a < e.value.length; a++)
			if ((l += t(a)) >= n) {
				r = a;
				break;
			}
		return r + 1;
	};
});
/** @line 7839 */
(scrollDirection) => {
	if (typeof itemSize === "number") return Math.floor(scrollDirection / itemSize) + 1;
	let sum = 0;
	let offset = 0;
	for (let i = 0; i < source.value.length; i++) {
		const size = itemSize(i);
		sum += size;
		if (sum >= scrollDirection) {
			offset = i;
			break;
		}
	}
	return offset + 1;
};
/** @line 7839 */
(n) => {
	if (typeof t == "number") return Math.floor(n / t) + 1;
	let r = 0,
		o = 0;
	for (let i = 0; i < e.value.length; i++) {
		let s = t(i);
		if (((r += s), r >= n)) {
			o = i;
			break;
		}
	}
	return o + 1;
};
/** @line 7839 */
(n) => {
	if ("number" == typeof t) return Math.floor(n / t) + 1;
	let l = 0,
		r = 0;
	for (let a = 0; a < e.value.length; a++)
		if ((l += t(a)) >= n) {
			r = a;
			break;
		}
	return r + 1;
};
/** @line 7854 */
(function createCalculateRange(
	type,
	overscan,
	getOffset,
	getViewCapacity,
	{ containerRef, state, currentList, source },
) {
	return () => {
		const element = containerRef.value;
		if (element) {
			const offset = getOffset(type === "vertical" ? element.scrollTop : element.scrollLeft);
			const viewCapacity = getViewCapacity(
				type === "vertical" ? element.clientHeight : element.clientWidth,
			);
			const from = offset - overscan;
			const to = offset + viewCapacity + overscan;
			state.value = {
				start: from < 0 ? 0 : from,
				end: to > source.value.length ? source.value.length : to,
			};
			currentList.value = source.value
				.slice(state.value.start, state.value.end)
				.map((ele, index) => ({
					data: ele,
					index: index + state.value.start,
				}));
		}
	};
});
/** @line 7854 */
(function Ls(e, t, n, r, { containerRef: o, state: i, currentList: s, source: l }) {
	return () => {
		let a = o.value;
		if (a) {
			let c = n(e === "vertical" ? a.scrollTop : a.scrollLeft),
				u = r(e === "vertical" ? a.clientHeight : a.clientWidth),
				f = c - t,
				d = c + u + t;
			((i.value = { start: f < 0 ? 0 : f, end: d > l.value.length ? l.value.length : d }),
				(s.value = l.value
					.slice(i.value.start, i.value.end)
					.map((p, h) => ({ data: p, index: h + i.value.start }))));
		}
	};
});
/** @line 7854 */
(function on(e, t, n, l, { containerRef: r, state: a, currentList: i, source: u }) {
	return () => {
		let o = r.value;
		if (o) {
			let r = n("vertical" === e ? o.scrollTop : o.scrollLeft),
				s = l("vertical" === e ? o.clientHeight : o.clientWidth),
				c = r - t,
				v = r + s + t;
			((a.value = { start: c < 0 ? 0 : c, end: v > u.value.length ? u.value.length : v }),
				(i.value = u.value
					.slice(a.value.start, a.value.end)
					.map((e, t) => ({ data: e, index: t + a.value.start }))));
		}
	};
});
/** @line 7855 */
() => {
	const element = containerRef.value;
	if (element) {
		const offset = getOffset(type === "vertical" ? element.scrollTop : element.scrollLeft);
		const viewCapacity = getViewCapacity(
			type === "vertical" ? element.clientHeight : element.clientWidth,
		);
		const from = offset - overscan;
		const to = offset + viewCapacity + overscan;
		state.value = {
			start: from < 0 ? 0 : from,
			end: to > source.value.length ? source.value.length : to,
		};
		currentList.value = source.value
			.slice(state.value.start, state.value.end)
			.map((ele, index) => ({
				data: ele,
				index: index + state.value.start,
			}));
	}
};
/** @line 7855 */
() => {
	let a = o.value;
	if (a) {
		let c = n(e === "vertical" ? a.scrollTop : a.scrollLeft),
			u = r(e === "vertical" ? a.clientHeight : a.clientWidth),
			f = c - t,
			d = c + u + t;
		((i.value = { start: f < 0 ? 0 : f, end: d > l.value.length ? l.value.length : d }),
			(s.value = l.value
				.slice(i.value.start, i.value.end)
				.map((p, h) => ({ data: p, index: h + i.value.start }))));
	}
};
/** @line 7855 */
() => {
	let o = r.value;
	if (o) {
		let r = n("vertical" === e ? o.scrollTop : o.scrollLeft),
			s = l("vertical" === e ? o.clientHeight : o.clientWidth),
			c = r - t,
			v = r + s + t;
		((a.value = { start: c < 0 ? 0 : c, end: v > u.value.length ? u.value.length : v }),
			(i.value = u.value
				.slice(a.value.start, a.value.end)
				.map((e, t) => ({ data: e, index: t + a.value.start }))));
	}
};
/** @line 7873 */
(function createGetDistance(itemSize, source) {
	return (index) => {
		if (typeof itemSize === "number") return index * itemSize;
		return source.value.slice(0, index).reduce((sum, _, i) => sum + itemSize(i), 0);
	};
});
/** @line 7873 */
(function Hs(e, t) {
	return (n) =>
		typeof e == "number" ? n * e : t.value.slice(0, n).reduce((r, o, i) => r + e(i), 0);
});
/** @line 7873 */
(function ol(e, t) {
	return (n) =>
		"number" == typeof e ? n * e : t.value.slice(0, n).reduce((t, n, l) => t + e(l), 0);
});
/** @line 7874 */
(index) => {
	if (typeof itemSize === "number") return index * itemSize;
	return source.value.slice(0, index).reduce((sum, _, i) => sum + itemSize(i), 0);
};
/** @line 7874 */
(n) => (typeof e == "number" ? n * e : t.value.slice(0, n).reduce((r, o, i) => r + e(i), 0));
/** @line 7874 */
(n) => ("number" == typeof e ? n * e : t.value.slice(0, n).reduce((t, n, l) => t + e(l), 0));
/** @line 7890 */
(function createComputedTotalSize(itemSize, source) {
	return computed2(() => {
		if (typeof itemSize === "number") return source.value.length * itemSize;
		return source.value.reduce((sum, _, index) => sum + itemSize(index), 0);
	});
});
/** @line 7890 */
(function js(e, t) {
	return C(() =>
		typeof e == "number" ? t.value.length * e : t.value.reduce((n, r, o) => n + e(o), 0),
	);
});
/** @line 7890 */
(function oa(e, t) {
	return t3(() =>
		"number" == typeof e ? t.value.length * e : t.value.reduce((t, n, l) => t + e(l), 0),
	);
});
/** @line 7891 */
() => {
	if (typeof itemSize === "number") return source.value.length * itemSize;
	return source.value.reduce((sum, _, index) => sum + itemSize(index), 0);
};
/** @line 7891 */
() => (typeof e == "number" ? t.value.length * e : t.value.reduce((n, r, o) => n + e(o), 0));
/** @line 7891 */
() => ("number" == typeof e ? t.value.length * e : t.value.reduce((t, n, l) => t + e(l), 0));
/** @line 7909 */
(function createScrollTo(type, calculateRange, getDistance, containerRef, itemSize) {
	return (index, options = defaultScrollToOptions) => {
		if (!containerRef.value) return;
		options = {
			...defaultScrollToOptions,
			...options,
		};
		let offset = 0;
		const axisToCheck = options[type === "horizontal" ? "inline" : "block"];
		if (axisToCheck) {
			const containerSize =
				type === "horizontal" ? containerRef.value.clientWidth : containerRef.value.clientHeight;
			const fullItemSize = typeof itemSize === "number" ? itemSize : itemSize(index);
			if (axisToCheck === "center") offset = containerSize / 2 - fullItemSize / 2;
			else if (axisToCheck === "end") offset = containerSize - fullItemSize;
			else if (axisToCheck === "nearest") {
				const containerScrollPosition =
					containerRef.value[scrollToDictionaryForElementScrollKey[type]];
				if (getDistance(index) > containerScrollPosition + containerSize / 2)
					offset = containerSize - fullItemSize;
			}
		}
		containerRef.value.scrollTo({
			[scrollToDictionaryForElementScrollToKey[type]]: getDistance(index) - offset,
			behavior: options.behavior,
		});
		calculateRange();
	};
});
/** @line 7909 */
(function Bs(e, t, n, r, o) {
	return (i, s = os) => {
		if (!r.value) return;
		s = { ...os, ...s };
		let l = 0,
			a = s[e === "horizontal" ? "inline" : "block"];
		if (a) {
			let c = e === "horizontal" ? r.value.clientWidth : r.value.clientHeight,
				u = typeof o == "number" ? o : o(i);
			if (a === "center") l = c / 2 - u / 2;
			else if (a === "end") l = c - u;
			else if (a === "nearest") {
				let f = r.value[zd[e]];
				n(i) > f + c / 2 && (l = c - u);
			}
		}
		(r.value.scrollTo({ [Kd[e]]: n(i) - l, behavior: s.behavior }), t());
	};
});
/** @line 7909 */
(function os(e, t, n, l, r) {
	return (a, i = oo) => {
		if (!l.value) return;
		i = { ...oo, ...i };
		let u = 0,
			o = i["horizontal" === e ? "inline" : "block"];
		if (o) {
			let t = "horizontal" === e ? l.value.clientWidth : l.value.clientHeight,
				i = "number" == typeof r ? r : r(a);
			if ("center" === o) u = t / 2 - i / 2;
			else if ("end" === o) u = t - i;
			else if ("nearest" === o) {
				let r = l.value[oi[e]];
				n(a) > r + t / 2 && (u = t - i);
			}
		}
		(l.value.scrollTo({ [ou[e]]: n(a) - u, behavior: i.behavior }), t());
	};
});
/** @line 7910 */
(index, options = defaultScrollToOptions) => {
	if (!containerRef.value) return;
	options = {
		...defaultScrollToOptions,
		...options,
	};
	let offset = 0;
	const axisToCheck = options[type === "horizontal" ? "inline" : "block"];
	if (axisToCheck) {
		const containerSize =
			type === "horizontal" ? containerRef.value.clientWidth : containerRef.value.clientHeight;
		const fullItemSize = typeof itemSize === "number" ? itemSize : itemSize(index);
		if (axisToCheck === "center") offset = containerSize / 2 - fullItemSize / 2;
		else if (axisToCheck === "end") offset = containerSize - fullItemSize;
		else if (axisToCheck === "nearest") {
			const containerScrollPosition =
				containerRef.value[scrollToDictionaryForElementScrollKey[type]];
			if (getDistance(index) > containerScrollPosition + containerSize / 2)
				offset = containerSize - fullItemSize;
		}
	}
	containerRef.value.scrollTo({
		[scrollToDictionaryForElementScrollToKey[type]]: getDistance(index) - offset,
		behavior: options.behavior,
	});
	calculateRange();
};
/** @line 7910 */
(i, s = os) => {
	if (!r.value) return;
	s = { ...os, ...s };
	let l = 0,
		a = s[e === "horizontal" ? "inline" : "block"];
	if (a) {
		let c = e === "horizontal" ? r.value.clientWidth : r.value.clientHeight,
			u = typeof o == "number" ? o : o(i);
		if (a === "center") l = c / 2 - u / 2;
		else if (a === "end") l = c - u;
		else if (a === "nearest") {
			let f = r.value[zd[e]];
			n(i) > f + c / 2 && (l = c - u);
		}
	}
	(r.value.scrollTo({ [Kd[e]]: n(i) - l, behavior: s.behavior }), t());
};
/** @line 7910 */
(a, i = oo) => {
	if (!l.value) return;
	i = { ...oo, ...i };
	let u = 0,
		o = i["horizontal" === e ? "inline" : "block"];
	if (o) {
		let t = "horizontal" === e ? l.value.clientWidth : l.value.clientHeight,
			i = "number" == typeof r ? r : r(a);
		if ("center" === o) u = t / 2 - i / 2;
		else if ("end" === o) u = t - i;
		else if ("nearest" === o) {
			let r = l.value[oi[e]];
			n(a) > r + t / 2 && (u = t - i);
		}
	}
	(l.value.scrollTo({ [ou[e]]: n(a) - u, behavior: i.behavior }), t());
};
/** @line 7935 */
(function useHorizontalVirtualList(options, list) {
	const resources = useVirtualListResources(list);
	const { state, source, currentList, size, containerRef } = resources;
	const containerStyle = { overflowX: "auto" };
	const { itemWidth, overscan = 5 } = options;
	const getViewCapacity = createGetViewCapacity(state, source, itemWidth);
	const calculateRange = createCalculateRange(
		"horizontal",
		overscan,
		createGetOffset(source, itemWidth),
		getViewCapacity,
		resources,
	);
	const getDistanceLeft = createGetDistance(itemWidth, source);
	const offsetLeft = computed2(() => getDistanceLeft(state.value.start));
	const totalWidth = createComputedTotalSize(itemWidth, source);
	useWatchForSizes(size, source, totalWidth, containerRef, calculateRange);
	return {
		scrollTo: createScrollTo(
			"horizontal",
			calculateRange,
			getDistanceLeft,
			containerRef,
			itemWidth,
		),
		calculateRange,
		wrapperProps: computed2(() => {
			return {
				style: {
					height: "100%",
					width: `${totalWidth.value - offsetLeft.value}px`,
					marginLeft: `${offsetLeft.value}px`,
					display: "flex",
				},
			};
		}),
		containerStyle,
		currentList,
		containerRef,
	};
});
/** @line 7935 */
(function Yd(e, t) {
	let n = Is(t),
		{ state: r, source: o, currentList: i, size: s, containerRef: l } = n,
		a = { overflowX: "auto" },
		{ itemWidth: c, overscan: u = 5 } = e,
		f = $s(r, o, c),
		d = Ls("horizontal", u, Fs(o, c), f, n),
		p = Hs(c, o),
		h = C(() => p(r.value.start)),
		y = js(c, o);
	return (
		Us(s, o, y, l, d),
		{
			scrollTo: Bs("horizontal", d, p, l, c),
			calculateRange: d,
			wrapperProps: C(() => ({
				style: {
					height: "100%",
					width: `${y.value - h.value}px`,
					marginLeft: `${h.value}px`,
					display: "flex",
				},
			})),
			containerStyle: a,
			currentList: i,
			containerRef: l,
		}
	);
});
/** @line 7949 */
() => {
	return {
		style: {
			height: "100%",
			width: `${totalWidth.value - offsetLeft.value}px`,
			marginLeft: `${offsetLeft.value}px`,
			display: "flex",
		},
	};
};
/** @line 7962 */
(function useVerticalVirtualList(options, list) {
	const resources = useVirtualListResources(list);
	const { state, source, currentList, size, containerRef } = resources;
	const containerStyle = { overflowY: "auto" };
	const { itemHeight, overscan = 5 } = options;
	const getViewCapacity = createGetViewCapacity(state, source, itemHeight);
	const calculateRange = createCalculateRange(
		"vertical",
		overscan,
		createGetOffset(source, itemHeight),
		getViewCapacity,
		resources,
	);
	const getDistanceTop = createGetDistance(itemHeight, source);
	const offsetTop = computed2(() => getDistanceTop(state.value.start));
	const totalHeight = createComputedTotalSize(itemHeight, source);
	useWatchForSizes(size, source, totalHeight, containerRef, calculateRange);
	return {
		calculateRange,
		scrollTo: createScrollTo("vertical", calculateRange, getDistanceTop, containerRef, itemHeight),
		containerStyle,
		wrapperProps: computed2(() => {
			return {
				style: {
					width: "100%",
					height: `${totalHeight.value - offsetTop.value}px`,
					marginTop: `${offsetTop.value}px`,
				},
			};
		}),
		currentList,
		containerRef,
	};
});
/** @line 7962 */
(function qd(e, t) {
	let n = Is(t),
		{ state: r, source: o, currentList: i, size: s, containerRef: l } = n,
		a = { overflowY: "auto" },
		{ itemHeight: c, overscan: u = 5 } = e,
		f = $s(r, o, c),
		d = Ls("vertical", u, Fs(o, c), f, n),
		p = Hs(c, o),
		h = C(() => p(r.value.start)),
		y = js(c, o);
	return (
		Us(s, o, y, l, d),
		{
			calculateRange: d,
			scrollTo: Bs("vertical", d, p, l, c),
			containerStyle: a,
			wrapperProps: C(() => ({
				style: { width: "100%", height: `${y.value - h.value}px`, marginTop: `${h.value}px` },
			})),
			currentList: i,
			containerRef: l,
		}
	);
});
/** @line 7997 */
(function useWakeLock(options = {}) {
	const { navigator: navigator2 = defaultNavigator, document: document2 = defaultDocument } =
		options;
	const requestedType = shallowRef(false);
	const sentinel = shallowRef(null);
	const documentVisibility = /* @__PURE__ */ useDocumentVisibility({ document: document2 });
	const isSupported = /* @__PURE__ */ useSupported(() => navigator2 && "wakeLock" in navigator2);
	const isActive = computed2(() => !!sentinel.value && documentVisibility.value === "visible");
	if (isSupported.value) {
		useEventListener(
			sentinel,
			"release",
			() => {
				var _sentinel$value$type, _sentinel$value;
				requestedType.value =
					(_sentinel$value$type =
						(_sentinel$value = sentinel.value) === null || _sentinel$value === void 0
							? void 0
							: _sentinel$value.type) !== null && _sentinel$value$type !== void 0
						? _sentinel$value$type
						: false;
			},
			{ passive: true },
		);
		whenever(
			() =>
				documentVisibility.value === "visible" &&
				(document2 === null || document2 === void 0 ? void 0 : document2.visibilityState) ===
					"visible" &&
				requestedType.value,
			(type) => {
				requestedType.value = false;
				forceRequest(type);
			},
		);
	}
	async function forceRequest(type) {
		var _sentinel$value2;
		await ((_sentinel$value2 = sentinel.value) === null || _sentinel$value2 === void 0
			? void 0
			: _sentinel$value2.release());
		sentinel.value = isSupported.value ? await navigator2.wakeLock.request(type) : null;
	}
	async function request(type) {
		if (documentVisibility.value === "visible") await forceRequest(type);
		else requestedType.value = type;
	}
	async function release() {
		requestedType.value = false;
		const s = sentinel.value;
		sentinel.value = null;
		await (s === null || s === void 0 ? void 0 : s.release());
	}
	tryOnScopeDispose(() => {
		release();
	});
	return {
		sentinel,
		isSupported,
		isActive,
		request,
		forceRequest,
		release,
	};
});
/** @line 7997 */
(function Gd(e = {}) {
	let { navigator: t = be, document: n = ge } = e,
		r = b(!1),
		o = b(null),
		i = Es({ document: n }),
		s = q(() => t && "wakeLock" in t),
		l = C(() => !!o.value && i.value === "visible");
	s.value &&
		(A(
			o,
			"release",
			() => {
				var f, d;
				r.value =
					(f = (d = o.value) === null || d === void 0 ? void 0 : d.type) !== null && f !== void 0
						? f
						: !1;
			},
			{ passive: !0 },
		),
		mo(
			() => i.value === "visible" && n?.visibilityState === "visible" && r.value,
			(f) => {
				((r.value = !1), a(f));
			},
		));
	async function a(f) {
		var d;
		(await ((d = o.value) === null || d === void 0 ? void 0 : d.release()),
			(o.value = s.value ? await t.wakeLock.request(f) : null));
	}
	async function c(f) {
		i.value === "visible" ? await a(f) : (r.value = f);
	}
	async function u() {
		r.value = !1;
		let f = o.value;
		((o.value = null), await f?.release());
	}
	return (
		K(() => {
			u();
		}),
		{ sentinel: o, isSupported: s, isActive: l, request: c, forceRequest: a, release: u }
	);
});
/** @line 7997 */
(function oc(e = {}) {
	let { navigator: t = rF, document: n = rM } = e,
		l = e1(!1),
		r = e1(null),
		a = a1({ document: n }),
		i = rB(() => t && "wakeLock" in t),
		u = t3(() => !!r.value && "visible" === a.value);
	async function o(e) {
		var n;
		(await (null == (n = r.value) ? void 0 : n.release()),
			(r.value = i.value ? await t.wakeLock.request(e) : null));
	}
	async function s() {
		l.value = !1;
		let e = r.value;
		((r.value = null), await (null == e ? void 0 : e.release()));
	}
	return (
		i.value &&
			(rN(
				r,
				"release",
				() => {
					var e, t;
					l.value = null != (e = null == (t = r.value) ? void 0 : t.type) && e;
				},
				{ passive: !0 },
			),
			rE(
				() =>
					"visible" === a.value &&
					(null == n ? void 0 : n.visibilityState) === "visible" &&
					l.value,
				(e) => {
					((l.value = !1), o(e));
				},
			)),
		nP(() => {
			s();
		}),
		{
			sentinel: r,
			isSupported: i,
			isActive: u,
			request: async function (e) {
				"visible" === a.value ? await o(e) : (l.value = e);
			},
			forceRequest: o,
			release: s,
		}
	);
});
/** @line 8005 */
() => {
	var _sentinel$value$type, _sentinel$value;
	requestedType.value =
		(_sentinel$value$type =
			(_sentinel$value = sentinel.value) === null || _sentinel$value === void 0
				? void 0
				: _sentinel$value.type) !== null && _sentinel$value$type !== void 0
			? _sentinel$value$type
			: false;
};
/** @line 8005 */
() => {
	var f, d;
	r.value =
		(f = (d = o.value) === null || d === void 0 ? void 0 : d.type) !== null && f !== void 0
			? f
			: !1;
};
/** @line 8005 */
() => {
	var e, t;
	l.value = null != (e = null == (t = r.value) ? void 0 : t.type) && e;
};
/** @line 8014 */
(async function forceRequest(type) {
	var _sentinel$value2;
	await ((_sentinel$value2 = sentinel.value) === null || _sentinel$value2 === void 0
		? void 0
		: _sentinel$value2.release());
	sentinel.value = isSupported.value ? await navigator2.wakeLock.request(type) : null;
});
/** @line 8014 */
(async function a(f) {
	var d;
	(await ((d = o.value) === null || d === void 0 ? void 0 : d.release()),
		(o.value = s.value ? await t.wakeLock.request(f) : null));
});
/** @line 8014 */
(async function o(e) {
	var n;
	(await (null == (n = r.value) ? void 0 : n.release()),
		(r.value = i.value ? await t.wakeLock.request(e) : null));
});
/** @line 8023 */
(async function release() {
	requestedType.value = false;
	const s = sentinel.value;
	sentinel.value = null;
	await (s === null || s === void 0 ? void 0 : s.release());
});
/** @line 8023 */
(async function s() {
	l.value = !1;
	let e = r.value;
	((r.value = null), await (null == e ? void 0 : e.release()));
});
/** @line 8049 */
(function toToolResponse(value) {
	if (value && typeof value === "object" && Array.isArray(value.content)) return value;
	if (value === void 0 || value === null) return { content: [] };
	if (typeof value === "string")
		return {
			content: [
				{
					type: "text",
					text: value,
				},
			],
		};
	return {
		content: [
			{
				type: "text",
				text: safeStringify(value),
			},
		],
	};
});
/** @line 8049 */
(function Xd(e) {
	return e && typeof e == "object" && Array.isArray(e.content)
		? e
		: e == null
			? { content: [] }
			: typeof e == "string"
				? { content: [{ type: "text", text: e }] }
				: { content: [{ type: "text", text: pn(e) }] };
});
/** @line 8061 */
(function toErrorResponse(error) {
	return {
		content: [
			{
				type: "text",
				text:
					error instanceof Error
						? error.message
						: typeof error === "string"
							? error
							: safeStringify(error),
			},
		],
		isError: true,
	};
});
/** @line 8061 */
(function Jd(e) {
	return {
		content: [
			{ type: "text", text: e instanceof Error ? e.message : typeof e == "string" ? e : pn(e) },
		],
		isError: !0,
	};
});
/** @line 8086 */
(function useWebMCP(options) {
	const { document: document2 = defaultDocument, enabled = true } = options;
	const doc = document2;
	const isSupported = /* @__PURE__ */ useSupported(() => {
		var _doc$modelContext;
		return (
			typeof (doc === null ||
			doc === void 0 ||
			(_doc$modelContext = doc.modelContext) === null ||
			_doc$modelContext === void 0
				? void 0
				: _doc$modelContext.registerTool) === "function"
		);
	});
	const isRegistered = shallowRef(false);
	const error = shallowRef(null);
	let controller;
	function cleanup2() {
		controller === null || controller === void 0 || controller.abort();
		controller = void 0;
		isRegistered.value = false;
	}
	function register() {
		cleanup2();
		error.value = null;
		if (!isSupported.value || !toValue(enabled)) return;
		controller = new AbortController();
		try {
			doc.modelContext.registerTool(
				{
					name: toValue(options.name),
					description: toValue(options.description),
					inputSchema: toValue(options.inputSchema),
					annotations: toValue(options.annotations),
					async execute(args) {
						try {
							const result = await options.execute(args);
							const shaped = options.formatOutput ? options.formatOutput(result, args) : result;
							if (shaped instanceof Error) throw shaped;
							return toToolResponse(shaped);
						} catch (err) {
							try {
								var _options$onError;
								(_options$onError = options.onError) === null ||
									_options$onError === void 0 ||
									_options$onError.call(options, err);
							} catch (_unused2) {}
							return toErrorResponse(err);
						}
					},
				},
				{ signal: controller.signal },
			);
			isRegistered.value = true;
		} catch (err) {
			error.value = err instanceof Error ? err : new Error(safeStringify(err));
			isRegistered.value = false;
		}
	}
	watch2(
		[
			isSupported,
			() => toValue(options.name),
			() => toValue(options.description),
			() => (toValue(options.inputSchema) ? safeStringify(toValue(options.inputSchema)) : ""),
			() => (toValue(options.annotations) ? safeStringify(toValue(options.annotations)) : ""),
			() => toValue(enabled),
		],
		register,
		{
			immediate: true,
			flush: "post",
		},
	);
	tryOnScopeDispose(cleanup2);
	return {
		isSupported,
		isRegistered,
		error,
	};
});
/** @line 8086 */
(function Zd(e) {
	let { document: t = ge, enabled: n = !0 } = e,
		r = t,
		o = q(() => {
			var u;
			return (
				typeof (r == null || (u = r.modelContext) === null || u === void 0
					? void 0
					: u.registerTool) == "function"
			);
		}),
		i = b(!1),
		s = b(null),
		l;
	function a() {
		(l?.abort(), (l = void 0), (i.value = !1));
	}
	function c() {
		if ((a(), (s.value = null), !(!o.value || !g(n)))) {
			l = new AbortController();
			try {
				(r.modelContext.registerTool(
					{
						name: g(e.name),
						description: g(e.description),
						inputSchema: g(e.inputSchema),
						annotations: g(e.annotations),
						async execute(u) {
							try {
								let d = await e.execute(u),
									p = e.formatOutput ? e.formatOutput(d, u) : d;
								if (p instanceof Error) throw p;
								return Xd(p);
							} catch (d) {
								try {
									var f;
									(f = e.onError) === null || f === void 0 || f.call(e, d);
								} catch {}
								return Jd(d);
							}
						},
					},
					{ signal: l.signal },
				),
					(i.value = !0));
			} catch (u) {
				((s.value = u instanceof Error ? u : new Error(pn(u))), (i.value = !1));
			}
		}
	}
	return (
		M(
			[
				o,
				() => g(e.name),
				() => g(e.description),
				() => (g(e.inputSchema) ? pn(g(e.inputSchema)) : ""),
				() => (g(e.annotations) ? pn(g(e.annotations)) : ""),
				() => g(n),
			],
			c,
			{ immediate: !0, flush: "post" },
		),
		K(a),
		{ isSupported: o, isRegistered: i, error: s }
	);
});
/** @line 8089 */
() => {
	var _doc$modelContext;
	return (
		typeof (doc === null ||
		doc === void 0 ||
		(_doc$modelContext = doc.modelContext) === null ||
		_doc$modelContext === void 0
			? void 0
			: _doc$modelContext.registerTool) === "function"
	);
};
/** @line 8089 */
() => {
	var u;
	return (
		typeof (r == null || (u = r.modelContext) === null || u === void 0 ? void 0 : u.registerTool) ==
		"function"
	);
};
/** @line 8096 */
(function cleanup2() {
	controller === null || controller === void 0 || controller.abort();
	controller = void 0;
	isRegistered.value = false;
});
/** @line 8101 */
(function register() {
	cleanup2();
	error.value = null;
	if (!isSupported.value || !toValue(enabled)) return;
	controller = new AbortController();
	try {
		doc.modelContext.registerTool(
			{
				name: toValue(options.name),
				description: toValue(options.description),
				inputSchema: toValue(options.inputSchema),
				annotations: toValue(options.annotations),
				async execute(args) {
					try {
						const result = await options.execute(args);
						const shaped = options.formatOutput ? options.formatOutput(result, args) : result;
						if (shaped instanceof Error) throw shaped;
						return toToolResponse(shaped);
					} catch (err) {
						try {
							var _options$onError;
							(_options$onError = options.onError) === null ||
								_options$onError === void 0 ||
								_options$onError.call(options, err);
						} catch (_unused2) {}
						return toErrorResponse(err);
					}
				},
			},
			{ signal: controller.signal },
		);
		isRegistered.value = true;
	} catch (err) {
		error.value = err instanceof Error ? err : new Error(safeStringify(err));
		isRegistered.value = false;
	}
});
/** @line 8101 */
(function c() {
	if ((a(), (s.value = null), !(!o.value || !g(n)))) {
		l = new AbortController();
		try {
			(r.modelContext.registerTool(
				{
					name: g(e.name),
					description: g(e.description),
					inputSchema: g(e.inputSchema),
					annotations: g(e.annotations),
					async execute(u) {
						try {
							let d = await e.execute(u),
								p = e.formatOutput ? e.formatOutput(d, u) : d;
							if (p instanceof Error) throw p;
							return Xd(p);
						} catch (d) {
							try {
								var f;
								(f = e.onError) === null || f === void 0 || f.call(e, d);
							} catch {}
							return Jd(d);
						}
					},
				},
				{ signal: l.signal },
			),
				(i.value = !0));
		} catch (u) {
			((s.value = u instanceof Error ? u : new Error(pn(u))), (i.value = !1));
		}
	}
});
/** @line 8101 */
(function () {
	if ((u(), (i.value = null), r.value && e4(l))) {
		t = new AbortController();
		try {
			(n.modelContext.registerTool(
				{
					name: e4(e.name),
					description: e4(e.description),
					inputSchema: e4(e.inputSchema),
					annotations: e4(e.annotations),
					async execute(t) {
						var n;
						try {
							let n = await e.execute(t),
								l = e.formatOutput ? e.formatOutput(n, t) : n;
							if (l instanceof Error) throw l;
							return l && "object" == typeof l && Array.isArray(l.content)
								? l
								: null == l
									? { content: [] }
									: "string" == typeof l
										? { content: [{ type: "text", text: l }] }
										: { content: [{ type: "text", text: ov(l) }] };
						} catch (t) {
							try {
								null == (n = e.onError) || n.call(e, t);
							} catch (e) {}
							return {
								content: [
									{
										type: "text",
										text: t instanceof Error ? t.message : "string" == typeof t ? t : ov(t),
									},
								],
								isError: !0,
							};
						}
					},
				},
				{ signal: t.signal },
			),
				(a.value = !0));
		} catch (e) {
			((i.value = e instanceof Error ? e : Error(ov(e))), (a.value = !1));
		}
	}
});
/** @line 8112 */
({
	async method(args) {
		try {
			const result = await options.execute(args);
			const shaped = options.formatOutput ? options.formatOutput(result, args) : result;
			if (shaped instanceof Error) throw shaped;
			return toToolResponse(shaped);
		} catch (err) {
			try {
				var _options$onError;
				(_options$onError = options.onError) === null ||
					_options$onError === void 0 ||
					_options$onError.call(options, err);
			} catch (_unused2) {}
			return toErrorResponse(err);
		}
	},
});
/** @line 8112 */
({
	async method(u) {
		try {
			let d = await e.execute(u),
				p = e.formatOutput ? e.formatOutput(d, u) : d;
			if (p instanceof Error) throw p;
			return Xd(p);
		} catch (d) {
			try {
				var f;
				(f = e.onError) === null || f === void 0 || f.call(e, d);
			} catch {}
			return Jd(d);
		}
	},
});
/** @line 8158 */
(function useWebNotification(options = {}) {
	const { window: window2 = defaultWindow, requestPermissions: _requestForPermissions = true } =
		options;
	const defaultWebNotificationOptions = options;
	const isSupported = /* @__PURE__ */ useSupported(() => {
		if (!window2 || !("Notification" in window2)) return false;
		if (Notification.permission === "granted") return true;
		try {
			const notification2 = new Notification("");
			notification2.onshow = () => {
				notification2.close();
			};
		} catch (e) {
			if (e.name === "TypeError") return false;
		}
		return true;
	});
	const permissionGranted = shallowRef(
		isSupported.value && "permission" in Notification && Notification.permission === "granted",
	);
	const notification = shallowRef(null);
	const ensurePermissions = async () => {
		if (!isSupported.value) return;
		if (!permissionGranted.value && Notification.permission !== "denied") {
			if ((await Notification.requestPermission()) === "granted") permissionGranted.value = true;
		}
		return permissionGranted.value;
	};
	const { on: onClick, trigger: clickTrigger } = createEventHook();
	const { on: onShow, trigger: showTrigger } = createEventHook();
	const { on: onError, trigger: errorTrigger } = createEventHook();
	const { on: onClose, trigger: closeTrigger } = createEventHook();
	const show = async (overrides) => {
		if (!isSupported.value || !permissionGranted.value) return;
		const options2 = Object.assign({}, defaultWebNotificationOptions, overrides);
		notification.value = new Notification(options2.title || "", options2);
		notification.value.onclick = clickTrigger;
		notification.value.onshow = showTrigger;
		notification.value.onerror = errorTrigger;
		notification.value.onclose = closeTrigger;
		return notification.value;
	};
	const close = () => {
		if (notification.value) notification.value.close();
		notification.value = null;
	};
	if (_requestForPermissions) tryOnMounted(ensurePermissions);
	tryOnScopeDispose(close);
	if (isSupported.value && window2) {
		const document2 = window2.document;
		useEventListener(document2, "visibilitychange", (e) => {
			e.preventDefault();
			if (document2.visibilityState === "visible") close();
		});
	}
	return {
		isSupported,
		notification,
		ensurePermissions,
		permissionGranted,
		show,
		close,
		onClick,
		onShow,
		onError,
		onClose,
	};
});
/** @line 8158 */
(function Qd(e = {}) {
	let { window: t = $, requestPermissions: n = !0 } = e,
		r = e,
		o = q(() => {
			if (!t || !("Notification" in t)) return !1;
			if (Notification.permission === "granted") return !0;
			try {
				let v = new Notification("");
				v.onshow = () => {
					v.close();
				};
			} catch (v) {
				if (v.name === "TypeError") return !1;
			}
			return !0;
		}),
		i = b(o.value && "permission" in Notification && Notification.permission === "granted"),
		s = b(null),
		l = async () => {
			if (o.value)
				return (
					!i.value &&
						Notification.permission !== "denied" &&
						(await Notification.requestPermission()) === "granted" &&
						(i.value = !0),
					i.value
				);
		},
		{ on: a, trigger: c } = de(),
		{ on: u, trigger: f } = de(),
		{ on: d, trigger: p } = de(),
		{ on: h, trigger: y } = de(),
		m = async (v) => {
			if (!o.value || !i.value) return;
			let _ = Object.assign({}, r, v);
			return (
				(s.value = new Notification(_.title || "", _)),
				(s.value.onclick = c),
				(s.value.onshow = f),
				(s.value.onerror = p),
				(s.value.onclose = y),
				s.value
			);
		},
		E = () => {
			(s.value && s.value.close(), (s.value = null));
		};
	if ((n && le(l), K(E), o.value && t)) {
		let v = t.document;
		A(v, "visibilitychange", (_) => {
			(_.preventDefault(), v.visibilityState === "visible" && E());
		});
	}
	return {
		isSupported: o,
		notification: s,
		ensurePermissions: l,
		permissionGranted: i,
		show: m,
		close: E,
		onClick: a,
		onShow: u,
		onError: d,
		onClose: h,
	};
});
/** @line 8158 */
(function od(e = {}) {
	let { window: t = rR, requestPermissions: n = !0 } = e,
		l = rB(() => {
			if (!t || !("Notification" in t)) return !1;
			if ("granted" === Notification.permission) return !0;
			try {
				let e = new Notification("");
				e.onshow = () => {
					e.close();
				};
			} catch (e) {
				if ("TypeError" === e.name) return !1;
			}
			return !0;
		}),
		r = e1(l.value && "permission" in Notification && "granted" === Notification.permission),
		a = e1(null),
		i = async () => {
			if (l.value)
				return (
					r.value ||
						"denied" === Notification.permission ||
						(await Notification.requestPermission()) !== "granted" ||
						(r.value = !0),
					r.value
				);
		},
		{ on: u, trigger: o } = nD(),
		{ on: s, trigger: c } = nD(),
		{ on: v, trigger: f } = nD(),
		{ on: d, trigger: p } = nD(),
		h = () => {
			(a.value && a.value.close(), (a.value = null));
		};
	if ((n && lV(i), nP(h), l.value && t)) {
		let e = t.document;
		rN(e, "visibilitychange", (t) => {
			(t.preventDefault(), "visible" === e.visibilityState && h());
		});
	}
	return {
		isSupported: l,
		notification: a,
		ensurePermissions: i,
		permissionGranted: r,
		show: async (t) => {
			if (!l.value || !r.value) return;
			let n = Object.assign({}, e, t);
			return (
				(a.value = new Notification(n.title || "", n)),
				(a.value.onclick = o),
				(a.value.onshow = c),
				(a.value.onerror = f),
				(a.value.onclose = p),
				a.value
			);
		},
		close: h,
		onClick: u,
		onShow: s,
		onError: v,
		onClose: d,
	};
});
/** @line 8161 */
() => {
	if (!window2 || !("Notification" in window2)) return false;
	if (Notification.permission === "granted") return true;
	try {
		const notification2 = new Notification("");
		notification2.onshow = () => {
			notification2.close();
		};
	} catch (e) {
		if (e.name === "TypeError") return false;
	}
	return true;
};
/** @line 8161 */
() => {
	if (!t || !("Notification" in t)) return !1;
	if (Notification.permission === "granted") return !0;
	try {
		let v = new Notification("");
		v.onshow = () => {
			v.close();
		};
	} catch (v) {
		if (v.name === "TypeError") return !1;
	}
	return !0;
};
/** @line 8161 */
() => {
	if (!t || !("Notification" in t)) return !1;
	if ("granted" === Notification.permission) return !0;
	try {
		let e = new Notification("");
		e.onshow = () => {
			e.close();
		};
	} catch (e) {
		if ("TypeError" === e.name) return !1;
	}
	return !0;
};
/** @line 8176 */
async () => {
	if (!isSupported.value) return;
	if (!permissionGranted.value && Notification.permission !== "denied") {
		if ((await Notification.requestPermission()) === "granted") permissionGranted.value = true;
	}
	return permissionGranted.value;
};
/** @line 8176 */
async () => {
	if (o.value)
		return (
			!i.value &&
				Notification.permission !== "denied" &&
				(await Notification.requestPermission()) === "granted" &&
				(i.value = !0),
			i.value
		);
};
/** @line 8176 */
async () => {
	if (l.value)
		return (
			r.value ||
				"denied" === Notification.permission ||
				(await Notification.requestPermission()) !== "granted" ||
				(r.value = !0),
			r.value
		);
};
/** @line 8187 */
async (overrides) => {
	if (!isSupported.value || !permissionGranted.value) return;
	const options2 = Object.assign({}, defaultWebNotificationOptions, overrides);
	notification.value = new Notification(options2.title || "", options2);
	notification.value.onclick = clickTrigger;
	notification.value.onshow = showTrigger;
	notification.value.onerror = errorTrigger;
	notification.value.onclose = closeTrigger;
	return notification.value;
};
/** @line 8187 */
async (v) => {
	if (!o.value || !i.value) return;
	let _ = Object.assign({}, r, v);
	return (
		(s.value = new Notification(_.title || "", _)),
		(s.value.onclick = c),
		(s.value.onshow = f),
		(s.value.onerror = p),
		(s.value.onclose = y),
		s.value
	);
};
/** @line 8235 */
(function useWebSocket(url, options = {}) {
	const {
		onConnected,
		onDisconnected,
		onError,
		onMessage,
		immediate = true,
		autoConnect = true,
		autoClose = true,
		protocols = [],
	} = options;
	const data = shallowRef(null);
	const status = shallowRef("CLOSED");
	const wsRef = shallowRef();
	const urlRef = toRef2(url);
	let heartbeatPause;
	let heartbeatResume;
	let explicitlyClosed = false;
	let retried = 0;
	let bufferedData = [];
	let retryTimeout;
	let pongTimeoutWait;
	const _sendBuffer = () => {
		if (bufferedData.length && wsRef.value && status.value === "OPEN") {
			for (const buffer of bufferedData) wsRef.value.send(buffer);
			bufferedData = [];
		}
	};
	const resetRetry = () => {
		if (retryTimeout != null) {
			clearTimeout(retryTimeout);
			retryTimeout = void 0;
		}
	};
	const resetHeartbeat = () => {
		clearTimeout(pongTimeoutWait);
		pongTimeoutWait = void 0;
	};
	const close = (code = 1e3, reason) => {
		resetRetry();
		if ((!isClient && !isWorker) || !wsRef.value) return;
		explicitlyClosed = true;
		resetHeartbeat();
		heartbeatPause === null || heartbeatPause === void 0 || heartbeatPause();
		wsRef.value.close(code, reason);
		wsRef.value = void 0;
		status.value = "CLOSED";
	};
	const send = (data2, useBuffer = true) => {
		if (!wsRef.value || status.value !== "OPEN") {
			if (useBuffer) bufferedData.push(data2);
			return false;
		}
		_sendBuffer();
		wsRef.value.send(data2);
		return true;
	};
	const _init = () => {
		if (explicitlyClosed || typeof urlRef.value === "undefined") return;
		const ws = new WebSocket(urlRef.value, protocols);
		wsRef.value = ws;
		status.value = "CONNECTING";
		ws.onopen = () => {
			if (wsRef.value !== ws) return;
			status.value = "OPEN";
			retried = 0;
			onConnected === null || onConnected === void 0 || onConnected(ws);
			heartbeatResume === null || heartbeatResume === void 0 || heartbeatResume();
			_sendBuffer();
		};
		ws.onclose = (ev) => {
			if (wsRef.value === ws) status.value = "CLOSED";
			if (!wsRef.value || wsRef.value === ws) {
				resetHeartbeat();
				heartbeatPause === null || heartbeatPause === void 0 || heartbeatPause();
			}
			onDisconnected === null || onDisconnected === void 0 || onDisconnected(ws, ev);
			if (
				!explicitlyClosed &&
				options.autoReconnect &&
				(wsRef.value == null || ws === wsRef.value)
			) {
				const { retries = -1, delay = 1e3, onFailed } = resolveNestedOptions(options.autoReconnect);
				if (
					(typeof retries === "function"
						? retries
						: () => typeof retries === "number" && (retries < 0 || retried < retries))(retried)
				) {
					retried += 1;
					const delayTime = typeof delay === "function" ? delay(retried) : delay;
					retryTimeout = setTimeout(_init, delayTime);
				} else onFailed === null || onFailed === void 0 || onFailed();
			}
		};
		ws.onerror = (e) => {
			onError === null || onError === void 0 || onError(ws, e);
		};
		ws.onmessage = (e) => {
			if (wsRef.value !== ws) return;
			if (options.heartbeat) {
				resetHeartbeat();
				const { message = DEFAULT_PING_MESSAGE, responseMessage = message } = resolveNestedOptions(
					options.heartbeat,
				);
				if (e.data === toValue(responseMessage)) return;
			}
			data.value = e.data;
			onMessage === null || onMessage === void 0 || onMessage(ws, e);
		};
	};
	if (options.heartbeat) {
		const {
			message = DEFAULT_PING_MESSAGE,
			scheduler = (cb) => useIntervalFn(cb, 1e3, { immediate: false }),
			pongTimeout = 1e3,
		} = resolveNestedOptions(options.heartbeat);
		const { pause, resume } = scheduler(() => {
			send(toValue(message), false);
			if (pongTimeoutWait != null) return;
			pongTimeoutWait = setTimeout(() => {
				close();
				explicitlyClosed = false;
			}, pongTimeout);
		});
		heartbeatPause = pause;
		heartbeatResume = resume;
	}
	if (autoClose) {
		if (isClient) useEventListener("beforeunload", () => close(), { passive: true });
		tryOnScopeDispose(close);
	}
	const open = () => {
		if (!isClient && !isWorker) return;
		close();
		explicitlyClosed = false;
		retried = 0;
		_init();
	};
	if (immediate) open();
	if (autoConnect) watch2(urlRef, open);
	return {
		data,
		status,
		close,
		send,
		open,
		ws: wsRef,
	};
});
/** @line 8235 */
(function ep(e, t = {}) {
	let {
			onConnected: n,
			onDisconnected: r,
			onError: o,
			onMessage: i,
			immediate: s = !0,
			autoConnect: l = !0,
			autoClose: a = !0,
			protocols: c = [],
		} = t,
		u = b(null),
		f = b("CLOSED"),
		d = b(),
		p = oe(e),
		h,
		y,
		m = !1,
		E = 0,
		v = [],
		_,
		O,
		w = () => {
			if (v.length && d.value && f.value === "OPEN") {
				for (let T of v) d.value.send(T);
				v = [];
			}
		},
		x = () => {
			_ != null && (clearTimeout(_), (_ = void 0));
		},
		N = () => {
			(clearTimeout(O), (O = void 0));
		},
		S = (T = 1e3, R) => {
			(x(),
				!((!se && !Gn) || !d.value) &&
					((m = !0), N(), h?.(), d.value.close(T, R), (d.value = void 0), (f.value = "CLOSED")));
		},
		D = (T, R = !0) =>
			!d.value || f.value !== "OPEN" ? (R && v.push(T), !1) : (w(), d.value.send(T), !0),
		V = () => {
			if (m || typeof p.value > "u") return;
			let T = new WebSocket(p.value, c);
			((d.value = T),
				(f.value = "CONNECTING"),
				(T.onopen = () => {
					d.value === T && ((f.value = "OPEN"), (E = 0), n?.(T), y?.(), w());
				}),
				(T.onclose = (R) => {
					if (
						(d.value === T && (f.value = "CLOSED"),
						(!d.value || d.value === T) && (N(), h?.()),
						r?.(T, R),
						!m && t.autoReconnect && (d.value == null || T === d.value))
					) {
						let { retries: P = -1, delay: F = 1e3, onFailed: H } = bo(t.autoReconnect);
						if ((typeof P == "function" ? P : () => typeof P == "number" && (P < 0 || E < P))(E)) {
							E += 1;
							let I = typeof F == "function" ? F(E) : F;
							_ = setTimeout(V, I);
						} else H?.();
					}
				}),
				(T.onerror = (R) => {
					o?.(T, R);
				}),
				(T.onmessage = (R) => {
					if (d.value === T) {
						if (t.heartbeat) {
							N();
							let { message: P = is, responseMessage: F = P } = bo(t.heartbeat);
							if (R.data === g(F)) return;
						}
						((u.value = R.data), i?.(T, R));
					}
				}));
		};
	if (t.heartbeat) {
		let {
				message: T = is,
				scheduler: R = (I) => rt(I, 1e3, { immediate: !1 }),
				pongTimeout: P = 1e3,
			} = bo(t.heartbeat),
			{ pause: F, resume: H } = R(() => {
				(D(g(T), !1),
					O == null &&
						(O = setTimeout(() => {
							(S(), (m = !1));
						}, P)));
			});
		((h = F), (y = H));
	}
	a && (se && A("beforeunload", () => S(), { passive: !0 }), K(S));
	let k = () => {
		(!se && !Gn) || (S(), (m = !1), (E = 0), V());
	};
	return (s && k(), l && M(p, k), { data: u, status: f, close: S, send: D, open: k, ws: d });
});
/** @line 8248 */
() => {
	if (bufferedData.length && wsRef.value && status.value === "OPEN") {
		for (const buffer of bufferedData) wsRef.value.send(buffer);
		bufferedData = [];
	}
};
/** @line 8248 */
() => {
	if (b.length && m.value && "OPEN" === h.value) {
		for (let e of b) m.value.send(e);
		b = [];
	}
};
/** @line 8264 */
(code = 1e3, reason) => {
	resetRetry();
	if ((!isClient && !isWorker) || !wsRef.value) return;
	explicitlyClosed = true;
	resetHeartbeat();
	heartbeatPause === null || heartbeatPause === void 0 || heartbeatPause();
	wsRef.value.close(code, reason);
	wsRef.value = void 0;
	status.value = "CLOSED";
};
/** @line 8264 */
(T = 1e3, R) => {
	(x(),
		!((!se && !Gn) || !d.value) &&
			((m = !0), N(), h?.(), d.value.close(T, R), (d.value = void 0), (f.value = "CLOSED")));
};
/** @line 8264 */
(e = 1e3, t) => {
	(null != r && (clearTimeout(r), (r = void 0)),
		(nN || nI) &&
			m.value &&
			((y = !0),
			x(),
			null == n || n(),
			m.value.close(e, t),
			(m.value = void 0),
			(h.value = "CLOSED")));
};
/** @line 8274 */
(data2, useBuffer = true) => {
	if (!wsRef.value || status.value !== "OPEN") {
		if (useBuffer) bufferedData.push(data2);
		return false;
	}
	_sendBuffer();
	wsRef.value.send(data2);
	return true;
};
/** @line 8274 */
(T, R = !0) => (!d.value || f.value !== "OPEN" ? (R && v.push(T), !1) : (w(), d.value.send(T), !0));
/** @line 8274 */
(e, t = !0) => (m.value && "OPEN" === h.value ? (S(), m.value.send(e), !0) : (t && b.push(e), !1));
/** @line 8283 */
() => {
	if (explicitlyClosed || typeof urlRef.value === "undefined") return;
	const ws = new WebSocket(urlRef.value, protocols);
	wsRef.value = ws;
	status.value = "CONNECTING";
	ws.onopen = () => {
		if (wsRef.value !== ws) return;
		status.value = "OPEN";
		retried = 0;
		onConnected === null || onConnected === void 0 || onConnected(ws);
		heartbeatResume === null || heartbeatResume === void 0 || heartbeatResume();
		_sendBuffer();
	};
	ws.onclose = (ev) => {
		if (wsRef.value === ws) status.value = "CLOSED";
		if (!wsRef.value || wsRef.value === ws) {
			resetHeartbeat();
			heartbeatPause === null || heartbeatPause === void 0 || heartbeatPause();
		}
		onDisconnected === null || onDisconnected === void 0 || onDisconnected(ws, ev);
		if (!explicitlyClosed && options.autoReconnect && (wsRef.value == null || ws === wsRef.value)) {
			const { retries = -1, delay = 1e3, onFailed } = resolveNestedOptions(options.autoReconnect);
			if (
				(typeof retries === "function"
					? retries
					: () => typeof retries === "number" && (retries < 0 || retried < retries))(retried)
			) {
				retried += 1;
				const delayTime = typeof delay === "function" ? delay(retried) : delay;
				retryTimeout = setTimeout(_init, delayTime);
			} else onFailed === null || onFailed === void 0 || onFailed();
		}
	};
	ws.onerror = (e) => {
		onError === null || onError === void 0 || onError(ws, e);
	};
	ws.onmessage = (e) => {
		if (wsRef.value !== ws) return;
		if (options.heartbeat) {
			resetHeartbeat();
			const { message = DEFAULT_PING_MESSAGE, responseMessage = message } = resolveNestedOptions(
				options.heartbeat,
			);
			if (e.data === toValue(responseMessage)) return;
		}
		data.value = e.data;
		onMessage === null || onMessage === void 0 || onMessage(ws, e);
	};
};
/** @line 8283 */
() => {
	if (m || typeof p.value > "u") return;
	let T = new WebSocket(p.value, c);
	((d.value = T),
		(f.value = "CONNECTING"),
		(T.onopen = () => {
			d.value === T && ((f.value = "OPEN"), (E = 0), n?.(T), y?.(), w());
		}),
		(T.onclose = (R) => {
			if (
				(d.value === T && (f.value = "CLOSED"),
				(!d.value || d.value === T) && (N(), h?.()),
				r?.(T, R),
				!m && t.autoReconnect && (d.value == null || T === d.value))
			) {
				let { retries: P = -1, delay: F = 1e3, onFailed: H } = bo(t.autoReconnect);
				if ((typeof P == "function" ? P : () => typeof P == "number" && (P < 0 || E < P))(E)) {
					E += 1;
					let I = typeof F == "function" ? F(E) : F;
					_ = setTimeout(V, I);
				} else H?.();
			}
		}),
		(T.onerror = (R) => {
			o?.(T, R);
		}),
		(T.onmessage = (R) => {
			if (d.value === T) {
				if (t.heartbeat) {
					N();
					let { message: P = is, responseMessage: F = P } = bo(t.heartbeat);
					if (R.data === g(F)) return;
				}
				((u.value = R.data), i?.(T, R));
			}
		}));
};
/** @line 8283 */
() => {
	if (y || void 0 === g.value) return;
	let e = new WebSocket(g.value, d);
	((m.value = e),
		(h.value = "CONNECTING"),
		(e.onopen = () => {
			m.value === e && ((h.value = "OPEN"), (w = 0), null == i || i(e), null == l || l(), S());
		}),
		(e.onclose = (l) => {
			if (
				(m.value === e && (h.value = "CLOSED"),
				(m.value && m.value !== e) || (x(), null == n || n()),
				null == u || u(e, l),
				!y && t.autoReconnect && (null == m.value || e === m.value))
			) {
				let { retries: e = -1, delay: n = 1e3, onFailed: l } = oh(t.autoReconnect);
				("function" == typeof e ? e : () => "number" == typeof e && (e < 0 || w < e))(w)
					? ((w += 1), (r = setTimeout(E, "function" == typeof n ? n(w) : n)))
					: null == l || l();
			}
		}),
		(e.onerror = (t) => {
			null == o || o(e, t);
		}),
		(e.onmessage = (n) => {
			if (m.value === e) {
				if (t.heartbeat) {
					x();
					let { message: e = op, responseMessage: l = e } = oh(t.heartbeat);
					if (n.data === e4(l)) return;
				}
				((p.value = n.data), null == s || s(e, n));
			}
		}));
};
/** @line 8288 */
() => {
	if (wsRef.value !== ws) return;
	status.value = "OPEN";
	retried = 0;
	onConnected === null || onConnected === void 0 || onConnected(ws);
	heartbeatResume === null || heartbeatResume === void 0 || heartbeatResume();
	_sendBuffer();
};
/** @line 8288 */
() => {
	d.value === T && ((f.value = "OPEN"), (E = 0), n?.(T), y?.(), w());
};
/** @line 8288 */
() => {
	m.value === e && ((h.value = "OPEN"), (w = 0), null == i || i(e), null == l || l(), S());
};
/** @line 8296 */
(ev) => {
	if (wsRef.value === ws) status.value = "CLOSED";
	if (!wsRef.value || wsRef.value === ws) {
		resetHeartbeat();
		heartbeatPause === null || heartbeatPause === void 0 || heartbeatPause();
	}
	onDisconnected === null || onDisconnected === void 0 || onDisconnected(ws, ev);
	if (!explicitlyClosed && options.autoReconnect && (wsRef.value == null || ws === wsRef.value)) {
		const { retries = -1, delay = 1e3, onFailed } = resolveNestedOptions(options.autoReconnect);
		if (
			(typeof retries === "function"
				? retries
				: () => typeof retries === "number" && (retries < 0 || retried < retries))(retried)
		) {
			retried += 1;
			const delayTime = typeof delay === "function" ? delay(retried) : delay;
			retryTimeout = setTimeout(_init, delayTime);
		} else onFailed === null || onFailed === void 0 || onFailed();
	}
};
/** @line 8296 */
(R) => {
	if (
		(d.value === T && (f.value = "CLOSED"),
		(!d.value || d.value === T) && (N(), h?.()),
		r?.(T, R),
		!m && t.autoReconnect && (d.value == null || T === d.value))
	) {
		let { retries: P = -1, delay: F = 1e3, onFailed: H } = bo(t.autoReconnect);
		if ((typeof P == "function" ? P : () => typeof P == "number" && (P < 0 || E < P))(E)) {
			E += 1;
			let I = typeof F == "function" ? F(E) : F;
			_ = setTimeout(V, I);
		} else H?.();
	}
};
/** @line 8296 */
(l) => {
	if (
		(m.value === e && (h.value = "CLOSED"),
		(m.value && m.value !== e) || (x(), null == n || n()),
		null == u || u(e, l),
		!y && t.autoReconnect && (null == m.value || e === m.value))
	) {
		let { retries: e = -1, delay: n = 1e3, onFailed: l } = oh(t.autoReconnect);
		("function" == typeof e ? e : () => "number" == typeof e && (e < 0 || w < e))(w)
			? ((w += 1), (r = setTimeout(E, "function" == typeof n ? n(w) : n)))
			: null == l || l();
	}
};
/** @line 8315 */
(e) => {
	if (wsRef.value !== ws) return;
	if (options.heartbeat) {
		resetHeartbeat();
		const { message = DEFAULT_PING_MESSAGE, responseMessage = message } = resolveNestedOptions(
			options.heartbeat,
		);
		if (e.data === toValue(responseMessage)) return;
	}
	data.value = e.data;
	onMessage === null || onMessage === void 0 || onMessage(ws, e);
};
/** @line 8315 */
(R) => {
	if (d.value === T) {
		if (t.heartbeat) {
			N();
			let { message: P = is, responseMessage: F = P } = bo(t.heartbeat);
			if (R.data === g(F)) return;
		}
		((u.value = R.data), i?.(T, R));
	}
};
/** @line 8315 */
(n) => {
	if (m.value === e) {
		if (t.heartbeat) {
			x();
			let { message: e = op, responseMessage: l = e } = oh(t.heartbeat);
			if (n.data === e4(l)) return;
		}
		((p.value = n.data), null == s || s(e, n));
	}
};
/** @line 8328 */
() => {
	send(toValue(message), false);
	if (pongTimeoutWait != null) return;
	pongTimeoutWait = setTimeout(() => {
		close();
		explicitlyClosed = false;
	}, pongTimeout);
};
/** @line 8328 */
() => {
	(D(g(T), !1),
		O == null &&
			(O = setTimeout(() => {
				(S(), (m = !1));
			}, P)));
};
/** @line 8328 */
() => {
	(k(e4(e), !1),
		null == a &&
			(a = setTimeout(() => {
				(_(), (y = !1));
			}, i)));
};
/** @line 8362 */
(function useWebWorker(arg0, workerOptions, options) {
	const { window: window2 = defaultWindow } = options !== null && options !== void 0 ? options : {};
	const data = shallowRef(null);
	const worker = shallowRef();
	const post = (...args) => {
		if (!worker.value) return;
		worker.value.postMessage(...args);
	};
	const terminate = function terminate2() {
		if (!worker.value) return;
		worker.value.terminate();
	};
	if (window2) {
		if (typeof arg0 === "string") worker.value = new Worker(arg0, workerOptions);
		else if (typeof arg0 === "function") worker.value = arg0();
		else worker.value = arg0;
		worker.value.onmessage = (e) => {
			data.value = e.data;
		};
		tryOnScopeDispose(() => {
			if (worker.value) worker.value.terminate();
		});
	}
	return {
		data,
		post,
		terminate,
		worker,
	};
});
/** @line 8362 */
(function tp(e, t, n) {
	let { window: r = $ } = n ?? {},
		o = b(null),
		i = b(),
		s = (...a) => {
			i.value && i.value.postMessage(...a);
		},
		l = function () {
			i.value && i.value.terminate();
		};
	return (
		r &&
			(typeof e == "string"
				? (i.value = new Worker(e, t))
				: typeof e == "function"
					? (i.value = e())
					: (i.value = e),
			(i.value.onmessage = (a) => {
				o.value = a.data;
			}),
			K(() => {
				i.value && i.value.terminate();
			})),
		{ data: o, post: s, terminate: l, worker: i }
	);
});
/** @line 8362 */
(function og(e, t, n) {
	let { window: l = rR } = null != n ? n : {},
		r = e1(null),
		a = e1();
	return (
		l &&
			("string" == typeof e
				? (a.value = new Worker(e, t))
				: "function" == typeof e
					? (a.value = e())
					: (a.value = e),
			(a.value.onmessage = (e) => {
				r.value = e.data;
			}),
			nP(() => {
				a.value && a.value.terminate();
			})),
		{
			data: r,
			post: (...e) => {
				a.value && a.value.postMessage(...e);
			},
			terminate: function () {
				a.value && a.value.terminate();
			},
			worker: a,
		}
	);
});
/** @line 8406 */
(function depsParser(deps, localDeps) {
	if (deps.length === 0 && localDeps.length === 0) return "";
	const depsString = deps.map((dep) => `'${dep}'`).toString();
	const depsFunctionString = localDeps
		.filter((dep) => typeof dep === "function")
		.map((fn) => {
			const str = fn.toString();
			if (str.trim().startsWith("function")) return str;
			else return `const ${fn.name} = ${str}`;
		})
		.join(";");
	const importString = `importScripts(${depsString});`;
	return `${depsString.trim() === "" ? "" : importString} ${depsFunctionString}`;
});
/** @line 8406 */
(function np(e, t) {
	if (e.length === 0 && t.length === 0) return "";
	let n = e.map((i) => `'${i}'`).toString(),
		r = t
			.filter((i) => typeof i == "function")
			.map((i) => {
				let s = i.toString();
				return s.trim().startsWith("function") ? s : `const ${i.name} = ${s}`;
			})
			.join(";"),
		o = `importScripts(${n});`;
	return `${n.trim() === "" ? "" : o} ${r}`;
});
/** @line 8409 */
(fn) => {
	const str = fn.toString();
	if (str.trim().startsWith("function")) return str;
	else return `const ${fn.name} = ${str}`;
};
/** @line 8431 */
(function jobRunner(userFunc) {
	return (e) => {
		const userFuncArgs = e.data[0];
		return Promise.resolve(userFunc.apply(void 0, userFuncArgs))
			.then((result) => {
				postMessage(["SUCCESS", result]);
			})
			.catch((error) => {
				postMessage(["ERROR", error]);
			});
	};
});
/** @line 8432 */
(e) => {
	const userFuncArgs = e.data[0];
	return Promise.resolve(userFunc.apply(void 0, userFuncArgs))
		.then((result) => {
			postMessage(["SUCCESS", result]);
		})
		.catch((error) => {
			postMessage(["ERROR", error]);
		});
};
/** @line 8457 */
(function createWorkerBlobUrl(fn, deps, localDeps) {
	const blobCode = `${depsParser(deps, localDeps)}; onmessage=(${jobRunner})(${fn})`;
	const blob = new Blob([blobCode], { type: "text/javascript" });
	return URL.createObjectURL(blob);
});
/** @line 8457 */
(function op(e, t, n) {
	let r = `${np(t, n)}; onmessage=(${rp})(${e})`,
		o = new Blob([r], { type: "text/javascript" });
	return URL.createObjectURL(o);
});
/** @line 8470 */
(function useWebWorkerFn(fn, options = {}) {
	const {
		dependencies = [],
		localDependencies = [],
		timeout,
		window: window2 = defaultWindow,
	} = options;
	let worker;
	const workerStatus = shallowRef("PENDING");
	const promise = shallowRef({});
	const timeoutId = shallowRef();
	const workerTerminate = (status = "PENDING") => {
		if (worker && worker._url && window2) {
			worker.terminate();
			URL.revokeObjectURL(worker._url);
			promise.value = {};
			worker = void 0;
			window2.clearTimeout(timeoutId.value);
			workerStatus.value = status;
		}
	};
	workerTerminate();
	tryOnScopeDispose(workerTerminate);
	const generateWorker = () => {
		const blobUrl = createWorkerBlobUrl(fn, dependencies, localDependencies);
		const newWorker = new Worker(blobUrl);
		newWorker._url = blobUrl;
		newWorker.onmessage = (e) => {
			const { resolve = () => {}, reject = () => {} } = promise.value;
			const [status, result] = e.data;
			switch (status) {
				case "SUCCESS":
					resolve(result);
					workerTerminate(status);
					break;
				default:
					reject(result);
					workerTerminate("ERROR");
			}
		};
		newWorker.onerror = (e) => {
			const { reject = () => {} } = promise.value;
			e.preventDefault();
			reject(e);
			workerTerminate("ERROR");
		};
		if (timeout) timeoutId.value = setTimeout(workerTerminate, timeout, "TIMEOUT_EXPIRED");
		return newWorker;
	};
	const callWorker = (...fnArgs) =>
		new Promise((resolve, reject) => {
			promise.value = {
				resolve,
				reject,
			};
			worker === null || worker === void 0 || worker.postMessage([[...fnArgs]]);
			workerStatus.value = "RUNNING";
		});
	const workerFn = (...fnArgs) => {
		if (workerStatus.value === "RUNNING") {
			console.error("[useWebWorkerFn] You can only run one instance of the worker at a time.");
			return Promise.reject();
		}
		worker = generateWorker();
		return callWorker(...fnArgs);
	};
	return {
		workerFn,
		workerStatus,
		workerTerminate,
	};
});
/** @line 8470 */
(function ip(e, t = {}) {
	let { dependencies: n = [], localDependencies: r = [], timeout: o, window: i = $ } = t,
		s,
		l = b("PENDING"),
		a = b({}),
		c = b(),
		u = (h = "PENDING") => {
			s &&
				s._url &&
				i &&
				(s.terminate(),
				URL.revokeObjectURL(s._url),
				(a.value = {}),
				(s = void 0),
				i.clearTimeout(c.value),
				(l.value = h));
		};
	(u(), K(u));
	let f = () => {
			let h = op(e, n, r),
				y = new Worker(h);
			return (
				(y._url = h),
				(y.onmessage = (m) => {
					let { resolve: E = () => {}, reject: v = () => {} } = a.value,
						[_, O] = m.data;
					_ === "SUCCESS" ? (E(O), u(_)) : (v(O), u("ERROR"));
				}),
				(y.onerror = (m) => {
					let { reject: E = () => {} } = a.value;
					(m.preventDefault(), E(m), u("ERROR"));
				}),
				o && (c.value = setTimeout(u, o, "TIMEOUT_EXPIRED")),
				y
			);
		},
		d = (...h) =>
			new Promise((y, m) => {
				((a.value = { resolve: y, reject: m }), s?.postMessage([[...h]]), (l.value = "RUNNING"));
			});
	return {
		workerFn: (...h) =>
			l.value === "RUNNING"
				? (console.error("[useWebWorkerFn] You can only run one instance of the worker at a time."),
					Promise.reject())
				: ((s = f()), d(...h)),
		workerStatus: l,
		workerTerminate: u,
	};
});
/** @line 8470 */
(function ow(e, t = {}) {
	let n,
		{ dependencies: l = [], localDependencies: r = [], timeout: a, window: i = rR } = t,
		u = e1("PENDING"),
		o = e1({}),
		s = e1(),
		c = (e = "PENDING") => {
			n &&
				n._url &&
				i &&
				(n.terminate(),
				URL.revokeObjectURL(n._url),
				(o.value = {}),
				(n = void 0),
				i.clearTimeout(s.value),
				(u.value = e));
		};
	return (
		c(),
		nP(c),
		{
			workerFn: (...t) => {
				let i, v, f;
				return "RUNNING" === u.value
					? (console.error(
							"[useWebWorkerFn] You can only run one instance of the worker at a time.",
						),
						Promise.reject())
					: ((i = new Blob(
							[
								`${(function (e, t) {
									if (0 === e.length && 0 === t.length) return "";
									let n = e.map((e) => `'${e}'`).toString(),
										l = t
											.filter((e) => "function" == typeof e)
											.map((e) => {
												let t = e.toString();
												return t.trim().startsWith("function") ? t : `const ${e.name} = ${t}`;
											})
											.join(";"),
										r = `importScripts(${n});`;
									return `${"" === n.trim() ? "" : r} ${l}`;
								})(l, r)}; onmessage=(${oy})(${e})`,
							],
							{ type: "text/javascript" },
						)),
						((f = new Worker((v = URL.createObjectURL(i))))._url = v),
						(f.onmessage = (e) => {
							let { resolve: t = () => {}, reject: n = () => {} } = o.value,
								[l, r] = e.data;
							"SUCCESS" === l ? (t(r), c(l)) : (n(r), c("ERROR"));
						}),
						(f.onerror = (e) => {
							let { reject: t = () => {} } = o.value;
							(e.preventDefault(), t(e), c("ERROR"));
						}),
						a && (s.value = setTimeout(c, a, "TIMEOUT_EXPIRED")),
						(n = f),
						((...e) =>
							new Promise((t, l) => {
								((o.value = { resolve: t, reject: l }),
									null == n || n.postMessage([[...e]]),
									(u.value = "RUNNING"));
							}))(...t));
			},
			workerStatus: u,
			workerTerminate: c,
		}
	);
});
/** @line 8476 */
(status = "PENDING") => {
	if (worker && worker._url && window2) {
		worker.terminate();
		URL.revokeObjectURL(worker._url);
		promise.value = {};
		worker = void 0;
		window2.clearTimeout(timeoutId.value);
		workerStatus.value = status;
	}
};
/** @line 8476 */
(h = "PENDING") => {
	s &&
		s._url &&
		i &&
		(s.terminate(),
		URL.revokeObjectURL(s._url),
		(a.value = {}),
		(s = void 0),
		i.clearTimeout(c.value),
		(l.value = h));
};
/** @line 8488 */
() => {
	const blobUrl = createWorkerBlobUrl(fn, dependencies, localDependencies);
	const newWorker = new Worker(blobUrl);
	newWorker._url = blobUrl;
	newWorker.onmessage = (e) => {
		const { resolve = () => {}, reject = () => {} } = promise.value;
		const [status, result] = e.data;
		switch (status) {
			case "SUCCESS":
				resolve(result);
				workerTerminate(status);
				break;
			default:
				reject(result);
				workerTerminate("ERROR");
		}
	};
	newWorker.onerror = (e) => {
		const { reject = () => {} } = promise.value;
		e.preventDefault();
		reject(e);
		workerTerminate("ERROR");
	};
	if (timeout) timeoutId.value = setTimeout(workerTerminate, timeout, "TIMEOUT_EXPIRED");
	return newWorker;
};
/** @line 8488 */
() => {
	let h = op(e, n, r),
		y = new Worker(h);
	return (
		(y._url = h),
		(y.onmessage = (m) => {
			let { resolve: E = () => {}, reject: v = () => {} } = a.value,
				[_, O] = m.data;
			_ === "SUCCESS" ? (E(O), u(_)) : (v(O), u("ERROR"));
		}),
		(y.onerror = (m) => {
			let { reject: E = () => {} } = a.value;
			(m.preventDefault(), E(m), u("ERROR"));
		}),
		o && (c.value = setTimeout(u, o, "TIMEOUT_EXPIRED")),
		y
	);
};
/** @line 8492 */
(e) => {
	const { resolve = () => {}, reject = () => {} } = promise.value;
	const [status, result] = e.data;
	switch (status) {
		case "SUCCESS":
			resolve(result);
			workerTerminate(status);
			break;
		default:
			reject(result);
			workerTerminate("ERROR");
	}
};
/** @line 8492 */
(m) => {
	let { resolve: E = () => {}, reject: v = () => {} } = a.value,
		[_, O] = m.data;
	_ === "SUCCESS" ? (E(O), u(_)) : (v(O), u("ERROR"));
};
/** @line 8492 */
(e) => {
	let { resolve: t = () => {}, reject: n = () => {} } = o.value,
		[l, r] = e.data;
	"SUCCESS" === l ? (t(r), c(l)) : (n(r), c("ERROR"));
};
/** @line 8514 */
(...fnArgs) =>
	new Promise((resolve, reject) => {
		promise.value = {
			resolve,
			reject,
		};
		worker === null || worker === void 0 || worker.postMessage([[...fnArgs]]);
		workerStatus.value = "RUNNING";
	});
/** @line 8514 */
(...h) =>
	new Promise((y, m) => {
		((a.value = { resolve: y, reject: m }), s?.postMessage([[...h]]), (l.value = "RUNNING"));
	});
/** @line 8514 */
(...e) =>
	new Promise((t, l) => {
		((o.value = { resolve: t, reject: l }),
			null == n || n.postMessage([[...e]]),
			(u.value = "RUNNING"));
	});
/** @line 8514 */
(resolve, reject) => {
	promise.value = {
		resolve,
		reject,
	};
	worker === null || worker === void 0 || worker.postMessage([[...fnArgs]]);
	workerStatus.value = "RUNNING";
};
/** @line 8514 */
(t, l) => {
	((o.value = { resolve: t, reject: l }),
		null == n || n.postMessage([[...e]]),
		(u.value = "RUNNING"));
};
/** @line 8522 */
(...fnArgs) => {
	if (workerStatus.value === "RUNNING") {
		console.error("[useWebWorkerFn] You can only run one instance of the worker at a time.");
		return Promise.reject();
	}
	worker = generateWorker();
	return callWorker(...fnArgs);
};
/** @line 8522 */
(...t) => {
	let i, v, f;
	return "RUNNING" === u.value
		? (console.error("[useWebWorkerFn] You can only run one instance of the worker at a time."),
			Promise.reject())
		: ((i = new Blob(
				[
					`${(function (e, t) {
						if (0 === e.length && 0 === t.length) return "";
						let n = e.map((e) => `'${e}'`).toString(),
							l = t
								.filter((e) => "function" == typeof e)
								.map((e) => {
									let t = e.toString();
									return t.trim().startsWith("function") ? t : `const ${e.name} = ${t}`;
								})
								.join(";"),
							r = `importScripts(${n});`;
						return `${"" === n.trim() ? "" : r} ${l}`;
					})(l, r)}; onmessage=(${oy})(${e})`,
				],
				{ type: "text/javascript" },
			)),
			((f = new Worker((v = URL.createObjectURL(i))))._url = v),
			(f.onmessage = (e) => {
				let { resolve: t = () => {}, reject: n = () => {} } = o.value,
					[l, r] = e.data;
				"SUCCESS" === l ? (t(r), c(l)) : (n(r), c("ERROR"));
			}),
			(f.onerror = (e) => {
				let { reject: t = () => {} } = o.value;
				(e.preventDefault(), t(e), c("ERROR"));
			}),
			a && (s.value = setTimeout(c, a, "TIMEOUT_EXPIRED")),
			(n = f),
			((...e) =>
				new Promise((t, l) => {
					((o.value = { resolve: t, reject: l }),
						null == n || n.postMessage([[...e]]),
						(u.value = "RUNNING"));
				}))(...t));
};
/** @line 8544 */
(function useWindowFocus(options = {}) {
	const { window: window2 = defaultWindow } = options;
	if (!window2) return shallowRef(false);
	const focused = shallowRef(window2.document.hasFocus());
	const listenerOptions = { passive: true };
	useEventListener(
		window2,
		"blur",
		() => {
			focused.value = false;
		},
		listenerOptions,
	);
	useEventListener(
		window2,
		"focus",
		() => {
			focused.value = true;
		},
		listenerOptions,
	);
	return focused;
});
/** @line 8544 */
(function sp(e = {}) {
	let { window: t = $ } = e;
	if (!t) return b(!1);
	let n = b(t.document.hasFocus()),
		r = { passive: !0 };
	return (
		A(
			t,
			"blur",
			() => {
				n.value = !1;
			},
			r,
		),
		A(
			t,
			"focus",
			() => {
				n.value = !0;
			},
			r,
		),
		n
	);
});
/** @line 8577 */
(function useWindowSize(options = {}) {
	const {
		window: window2 = defaultWindow,
		initialWidth = Number.POSITIVE_INFINITY,
		initialHeight = Number.POSITIVE_INFINITY,
		listenOrientation = true,
		includeScrollbar = true,
		type = "inner",
	} = options;
	const width = shallowRef(initialWidth);
	const height = shallowRef(initialHeight);
	const update = () => {
		if (window2) {
			if (type === "outer") {
				width.value = window2.outerWidth;
				height.value = window2.outerHeight;
			} else if (type === "visual" && window2.visualViewport) {
				const {
					width: visualViewportWidth,
					height: visualViewportHeight,
					scale,
				} = window2.visualViewport;
				width.value = Math.round(visualViewportWidth * scale);
				height.value = Math.round(visualViewportHeight * scale);
			} else if (includeScrollbar) {
				width.value = window2.innerWidth;
				height.value = window2.innerHeight;
			} else {
				width.value = window2.document.documentElement.clientWidth;
				height.value = window2.document.documentElement.clientHeight;
			}
		}
	};
	update();
	tryOnMounted(update);
	const listenerOptions = { passive: true };
	useEventListener("resize", update, listenerOptions);
	if (window2 && type === "visual" && window2.visualViewport)
		useEventListener(window2.visualViewport, "resize", update, listenerOptions);
	if (listenOrientation) {
		const matches = useMediaQuery("(orientation: portrait)");
		watch2(matches, () => update());
	}
	return {
		width,
		height,
	};
});
/** @line 8577 */
(function ap(e = {}) {
	let {
			window: t = $,
			initialWidth: n = Number.POSITIVE_INFINITY,
			initialHeight: r = Number.POSITIVE_INFINITY,
			listenOrientation: o = !0,
			includeScrollbar: i = !0,
			type: s = "inner",
		} = e,
		l = b(n),
		a = b(r),
		c = () => {
			if (t)
				if (s === "outer") ((l.value = t.outerWidth), (a.value = t.outerHeight));
				else if (s === "visual" && t.visualViewport) {
					let { width: f, height: d, scale: p } = t.visualViewport;
					((l.value = Math.round(f * p)), (a.value = Math.round(d * p)));
				} else
					i
						? ((l.value = t.innerWidth), (a.value = t.innerHeight))
						: ((l.value = t.document.documentElement.clientWidth),
							(a.value = t.document.documentElement.clientHeight));
		};
	(c(), le(c));
	let u = { passive: !0 };
	if (
		(A("resize", c, u),
		t && s === "visual" && t.visualViewport && A(t.visualViewport, "resize", c, u),
		o)
	) {
		let f = me("(orientation: portrait)");
		M(f, () => c());
	}
	return { width: l, height: a };
});
/** @line 8581 */
() => {
	if (window2) {
		if (type === "outer") {
			width.value = window2.outerWidth;
			height.value = window2.outerHeight;
		} else if (type === "visual" && window2.visualViewport) {
			const {
				width: visualViewportWidth,
				height: visualViewportHeight,
				scale,
			} = window2.visualViewport;
			width.value = Math.round(visualViewportWidth * scale);
			height.value = Math.round(visualViewportHeight * scale);
		} else if (includeScrollbar) {
			width.value = window2.innerWidth;
			height.value = window2.innerHeight;
		} else {
			width.value = window2.document.documentElement.clientWidth;
			height.value = window2.document.documentElement.clientHeight;
		}
	}
};
/** @line 8581 */
() => {
	if (t)
		if (s === "outer") ((l.value = t.outerWidth), (a.value = t.outerHeight));
		else if (s === "visual" && t.visualViewport) {
			let { width: f, height: d, scale: p } = t.visualViewport;
			((l.value = Math.round(f * p)), (a.value = Math.round(d * p)));
		} else
			i
				? ((l.value = t.innerWidth), (a.value = t.innerHeight))
				: ((l.value = t.document.documentElement.clientWidth),
					(a.value = t.document.documentElement.clientHeight));
};
/** @line 8581 */
() => {
	if (n)
		if ("outer" === u) ((o.value = n.outerWidth), (s.value = n.outerHeight));
		else if ("visual" === u && n.visualViewport) {
			let { width: e, height: t, scale: l } = n.visualViewport;
			((o.value = Math.round(e * l)), (s.value = Math.round(t * l)));
		} else
			i
				? ((o.value = n.innerWidth), (s.value = n.innerHeight))
				: ((o.value = n.document.documentElement.clientWidth),
					(s.value = n.document.documentElement.clientHeight));
};
