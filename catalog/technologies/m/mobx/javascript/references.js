// Reference data only. Adapted from readable and minified builds, with isolated function wrappers and formatting.
// See REFERENCES-LICENSE.txt for upstream notices.
/**
 * @package mobx
 * @version 7.1.8
 * @source https://unpkg.com/mobx@7.1.8/dist/mobx.mjs
 * @license MIT
 */
/** @line 90 */
(function die(error, ...args) {
	if (__MOBX_DEV__) {
		let e = typeof error === "string" ? error : errors[error];
		if (typeof e === "function") e = e.apply(null, args);
		throw new Error(`[MobX] ${e}`);
	}
	throw new Error(
		`[MobX] minified error nr: ${error}${args.length ? " " + args.map(String).join(",") : ""}. See mobx.js.org/errors`,
	);
});
/** @line 145 */
(function isPlainObject(value) {
	if (!isObject(value)) {
		return false;
	}
	const proto = getPrototypeOf(value);
	if (proto == null || proto === objectPrototype) {
		return true;
	}
	const protoConstructor = hasProp(proto, "constructor") && proto.constructor;
	return (
		typeof protoConstructor === "function" && protoConstructor.toString() === plainObjectString
	);
});
/** @line 145 */
(function q(t) {
	if (!Ne(t)) return !1;
	let e = ce(t);
	if (e == null || e === Q) return !0;
	let n = R(e, "constructor") && e.constructor;
	return typeof n == "function" && n.toString() === kn;
});
/** @line 145 */
(function A(e) {
	if (!S(e)) return !1;
	let t = _(e);
	if (null == t || t === d) return !0;
	let n = B(t, "constructor") && t.constructor;
	return "function" == typeof n && n.toString() === g;
});
/** @line 157 */
(function isGenerator(obj) {
	const constructor = obj == null ? void 0 : obj.constructor;
	if (!constructor) {
		return false;
	}
	if ("GeneratorFunction" === constructor.name || "GeneratorFunction" === constructor.displayName) {
		return true;
	}
	return false;
});
/** @line 157 */
(function x(e) {
	let t = null == e ? void 0 : e.constructor;
	return !!t && ("GeneratorFunction" === t.name || "GeneratorFunction" === t.displayName);
});
/** @line 183 */
(function createInstanceofPredicate(name, theClass) {
	const propName = "isMobX" + name;
	theClass.prototype[propName] = true;
	return function (x) {
		return isObject(x) && x[propName] === true;
	};
});
/** @line 183 */
(function ee(t, e) {
	let n = "isMobX" + t;
	return (
		(e.prototype[n] = !0),
		function (s) {
			return Ne(s) && s[n] === !0;
		}
	);
});
/** @line 183 */
(function k(e, t) {
	let n = "isMobX" + e;
	return (
		(t.prototype[n] = !0),
		function (e) {
			return S(e) && !0 === e[n];
		}
	);
});
/** @line 214 */
(function getPlainObjectKeys(object) {
	const keys2 = Object.keys(object);
	const symbols = Object.getOwnPropertySymbols(object);
	if (!symbols.length) {
		return keys2;
	}
	return [...keys2, ...symbols.filter((s) => objectPrototype.propertyIsEnumerable.call(object, s))];
});
/** @line 214 */
(function Gn(t) {
	let e = Object.keys(t),
		n = Object.getOwnPropertySymbols(t);
	return n.length ? [...e, ...n.filter((s) => Q.propertyIsEnumerable.call(t, s))] : e;
});
/** @line 225 */
(function stringifyKey(key) {
	if (typeof key === "string") {
		return key;
	}
	if (typeof key === "symbol") {
		return key.toString();
	}
	return new String(key).toString();
});
/** @line 253 */
(function assert20223DecoratorType(context, types) {
	if (__MOBX_DEV__ && !types.includes(context.kind)) {
		die(
			`The decorator applied to '${String(context.name)}' cannot be used on a ${context.kind} element`,
		);
	}
});
/** @line 274 */
({
	method(name_ = __MOBX_DEV__ ? "Atom@" + getNextId() : "Atom") {
		this.name_ = void 0;
		this.flags_ = 0;
		this.observers_ = null;
		this.lastAccessedBy_ = 0;
		this.lowestObserverState_ = -1;
		this.onBOL = void 0;
		this.onBUOL = void 0;
		this.name_ = name_;
	},
});
/** @line 274 */
({
	method(e = "Atom") {
		((this.name_ = void 0),
			(this.flags_ = 0),
			(this.observers_ = null),
			(this.lastAccessedBy_ = 0),
			(this.lowestObserverState_ = -1),
			(this.onBOL = void 0),
			(this.onBUOL = void 0),
			(this.name_ = e));
	},
});
/** @line 336 */
(function createAtom(name, onBecomeObservedHandler = noop, onBecomeUnobservedHandler = noop) {
	const atom = new Atom(name);
	if (onBecomeObservedHandler !== noop) {
		atom.onBOL = /* @__PURE__ */ new Set([onBecomeObservedHandler]);
	}
	if (onBecomeUnobservedHandler !== noop) {
		atom.onBUOL = /* @__PURE__ */ new Set([onBecomeUnobservedHandler]);
	}
	return atom;
});
/** @line 336 */
(function lt(t, e = ue, n = ue) {
	let s = new ne(t);
	return (e !== ue && (s.onBOL = new Set([e])), n !== ue && (s.onBUOL = new Set([n])), s);
});
/** @line 359 */
(function deepEnhancer(v, _, name) {
	if (v === null || (typeof v !== "object" && typeof v !== "function")) {
		return v;
	}
	if (isObservable(v)) {
		return v;
	}
	if (isArray(v)) {
		return observable.array(v, {
			name,
		});
	}
	if (isPlainObject(v)) {
		return observable.object(v, void 0, {
			name,
		});
	}
	if (isES6Map(v)) {
		return observable.map(v, {
			name,
		});
	}
	if (isES6Set(v)) {
		return observable.set(v, {
			name,
		});
	}
	if (typeof v === "function" && !isAction(v) && !isFlow(v)) {
		if (isGenerator(v)) {
			return flow(v);
		} else {
			return autoAction(name, v);
		}
	}
	return v;
});
/** @line 359 */
(function se(t, e, n) {
	return t === null || (typeof t != "object" && typeof t != "function") || Fe(t)
		? t
		: pe(t)
			? m.array(t, { name: n })
			: q(t)
				? m.object(t, void 0, { name: n })
				: be(t)
					? m.map(t, { name: n })
					: _e(t)
						? m.set(t, { name: n })
						: typeof t == "function" && !re(t) && !he(t)
							? Nt(t)
								? Ae(t)
								: ke(n, t)
							: t;
});
/** @line 359 */
(function G(e, t, n) {
	if (
		null === e ||
		("object" != typeof e && "function" != typeof e) ||
		(function (e) {
			return t1(e);
		})(e)
	)
		return e;
	if (v(e)) return ek.array(e, { name: n });
	if (A(e)) return ek.object(e, void 0, { name: n });
	if (E(e)) return ek.map(e, { name: n });
	if (C(e)) return ek.set(e, { name: n });
	if ("function" == typeof e && !tE(e) && !tX(e))
		if (x(e)) return tH(e);
		else return tA(n, e);
	return e;
});
/** @line 398 */
(function shallowEnhancer(v, _, name) {
	if (v === void 0 || v === null) {
		return v;
	}
	if (isObservableObject(v) || isObservableArray(v) || isObservableMap(v) || isObservableSet(v)) {
		return v;
	}
	if (isArray(v)) {
		return observable.array(v, {
			name,
			deep: false,
		});
	}
	if (isPlainObject(v)) {
		return observable.object(v, void 0, {
			name,
			deep: false,
		});
	}
	if (isES6Map(v)) {
		return observable.map(v, {
			name,
			deep: false,
		});
	}
	if (isES6Set(v)) {
		return observable.set(v, {
			name,
			deep: false,
		});
	}
	if (__MOBX_DEV__) {
		die(
			"The shallow modifier / decorator can only used in combination with arrays, objects, maps and sets",
		);
	}
});
/** @line 398 */
(function Yn(t, e, n) {
	if (t == null || g(t) || B(t) || v(t) || O(t)) return t;
	if (pe(t)) return m.array(t, { name: n, deep: !1 });
	if (q(t)) return m.object(t, void 0, { name: n, deep: !1 });
	if (be(t)) return m.map(t, { name: n, deep: !1 });
	if (_e(t)) return m.set(t, { name: n, deep: !1 });
});
/** @line 398 */
(function (e, t, n) {
	return null == e || nW(e) || nR(e) || nP(e) || nK(e)
		? e
		: v(e)
			? ek.array(e, { name: n, deep: !1 })
			: A(e)
				? ek.object(e, void 0, { name: n, deep: !1 })
				: E(e)
					? ek.map(e, { name: n, deep: !1 })
					: C(e)
						? ek.set(e, { name: n, deep: !1 })
						: void 0;
});
/** @line 456 */
(function make_$6(adm, key) {
	if (__MOBX_DEV__ && adm.isPlainObject_) {
		die(`Cannot apply '${this.annotationType_}' to '${adm.name_}.${key.toString()}':
'${this.annotationType_}' cannot be used on plain objects.`);
	}
	if (__MOBX_DEV__ && !hasProp(adm.appliedAnnotations_, key)) {
		die(
			`'${adm.name_}.${key.toString()}' is annotated with '${this.annotationType_}', but no such annotated member was found on prototype.`,
		);
	}
	return 0;
});
/** @line 479 */
(function make_$5(adm, key, descriptor, source) {
	var _this$options_;
	if ((_this$options_ = this.options_) != null && _this$options_.bound) {
		return this.extend_(adm, key, descriptor, false) === null ? 0 : 1;
	}
	if (source === adm.target_) {
		return this.extend_(adm, key, descriptor, false) === null ? 0 : 2;
	}
	if (isAction(descriptor.value)) {
		return 1;
	}
	const actionDescriptor = createActionDescriptor(adm, this, key, descriptor, false);
	defineProperty(source, key, actionDescriptor);
	return 2;
});
/** @line 479 */
(function ss(t, e, n, s) {
	var i;
	if ((i = this.options_) != null && i.bound) return this.extend_(t, e, n, !1) === null ? 0 : 1;
	if (s === t.target_) return this.extend_(t, e, n, !1) === null ? 0 : 2;
	if (re(n.value)) return 1;
	let r = Ut(t, this, e, n, !1);
	return (k(s, e, r), 2);
});
/** @line 479 */
(function F(e, t, n, r) {
	var i;
	if (null != (i = this.options_) && i.bound) return +(null !== this.extend_(e, t, n, !1));
	if (r === e.target_) return 2 * (null !== this.extend_(e, t, n, !1));
	if (tE(n.value)) return 1;
	let s = Q(e, this, t, n, !1);
	return (c(r, t, s), 2);
});
/** @line 503 */
(function decorateAction20223_(annotation, mthd, context) {
	if (__MOBX_DEV__) {
		assert20223DecoratorType(context, ["method", "field"]);
	}
	const { kind, name, addInitializer } = context;
	const ann = annotation;
	const _createAction = (m) => {
		var _ann$options_$name, _ann$options_, _ann$options_$autoAct, _ann$options_2;
		return createAction(
			(_ann$options_$name = (_ann$options_ = ann.options_) == null ? void 0 : _ann$options_.name) !=
				null
				? _ann$options_$name
				: name.toString(),
			m,
			(_ann$options_$autoAct =
				(_ann$options_2 = ann.options_) == null ? void 0 : _ann$options_2.autoAction) != null
				? _ann$options_$autoAct
				: false,
		);
	};
	if (kind == "field") {
		return function (initMthd) {
			var _ann$options_3;
			let mthd2 = initMthd;
			if (!isAction(mthd2)) {
				mthd2 = _createAction(mthd2);
			}
			if ((_ann$options_3 = ann.options_) != null && _ann$options_3.bound) {
				mthd2 = mthd2.bind(this);
				mthd2.isMobxAction = true;
			}
			return mthd2;
		};
	}
	if (kind == "method") {
		var _ann$options_4;
		if (!isAction(mthd)) {
			mthd = _createAction(mthd);
		}
		if ((_ann$options_4 = ann.options_) != null && _ann$options_4.bound) {
			addInitializer(function () {
				const self = this;
				const bound = self[name].bind(self);
				bound.isMobxAction = true;
				self[name] = bound;
			});
		}
		return mthd;
	}
	die(43, ann.annotationType_, String(name), kind);
});
/** @line 503 */
(function Kt(t, e, n) {
	let { kind: s, name: i, addInitializer: r } = n,
		o = t,
		l = (u) => {
			var _, d, p, y;
			return Y(
				(_ = (d = o.options_) == null ? void 0 : d.name) != null ? _ : i.toString(),
				u,
				(p = (y = o.options_) == null ? void 0 : y.autoAction) != null ? p : !1,
			);
		};
	if (s == "field")
		return function (u) {
			var _;
			let d = u;
			return (
				re(d) || (d = l(d)),
				(_ = o.options_) != null && _.bound && ((d = d.bind(this)), (d.isMobxAction = !0)),
				d
			);
		};
	if (s == "method") {
		var c;
		return (
			re(e) || (e = l(e)),
			(c = o.options_) != null &&
				c.bound &&
				r(function () {
					let u = this,
						_ = u[i].bind(u);
					((_.isMobxAction = !0), (u[i] = _));
				}),
			e
		);
	}
	h(43, o.annotationType_, String(i), s);
});
/** @line 503 */
(function J(e, t, n) {
	let { kind: r, name: i, addInitializer: s } = n,
		a = (t) => {
			var n, r, s, a;
			return eN(
				null != (n = null == (r = e.options_) ? void 0 : r.name) ? n : i.toString(),
				t,
				null != (s = null == (a = e.options_) ? void 0 : a.autoAction) && s,
			);
		};
	if ("field" == r)
		return function (t) {
			var n;
			let r = t;
			return (
				tE(r) || (r = a(r)),
				null != (n = e.options_) && n.bound && ((r = r.bind(this)).isMobxAction = !0),
				r
			);
		};
	if ("method" == r) {
		var o;
		return (
			tE(t) || (t = a(t)),
			null != (o = e.options_) &&
				o.bound &&
				s(function () {
					let e = this[i].bind(this);
					((e.isMobxAction = !0), (this[i] = e));
				}),
			t
		);
	}
	l(43, e.annotationType_, String(i), r);
});
/** @line 513 */
(m) => {
	var _ann$options_$name, _ann$options_, _ann$options_$autoAct, _ann$options_2;
	return createAction(
		(_ann$options_$name = (_ann$options_ = ann.options_) == null ? void 0 : _ann$options_.name) !=
			null
			? _ann$options_$name
			: name.toString(),
		m,
		(_ann$options_$autoAct =
			(_ann$options_2 = ann.options_) == null ? void 0 : _ann$options_2.autoAction) != null
			? _ann$options_$autoAct
			: false,
	);
};
/** @line 513 */
(u) => {
	var _, d, p, y;
	return Y(
		(_ = (d = o.options_) == null ? void 0 : d.name) != null ? _ : i.toString(),
		u,
		(p = (y = o.options_) == null ? void 0 : y.autoAction) != null ? p : !1,
	);
};
/** @line 513 */
(t) => {
	var n, r, s, a;
	return eN(
		null != (n = null == (r = e.options_) ? void 0 : r.name) ? n : i.toString(),
		t,
		null != (s = null == (a = e.options_) ? void 0 : a.autoAction) && s,
	);
};
/** @line 518 */
(function (initMthd) {
	var _ann$options_3;
	let mthd2 = initMthd;
	if (!isAction(mthd2)) {
		mthd2 = _createAction(mthd2);
	}
	if ((_ann$options_3 = ann.options_) != null && _ann$options_3.bound) {
		mthd2 = mthd2.bind(this);
		mthd2.isMobxAction = true;
	}
	return mthd2;
});
/** @line 518 */
(function (u) {
	var _;
	let d = u;
	return (
		re(d) || (d = l(d)),
		(_ = o.options_) != null && _.bound && ((d = d.bind(this)), (d.isMobxAction = !0)),
		d
	);
});
/** @line 518 */
(function (t) {
	var n;
	let r = t;
	return (
		tE(r) || (r = a(r)),
		null != (n = e.options_) && n.bound && ((r = r.bind(this)).isMobxAction = !0),
		r
	);
});
/** @line 537 */
(function () {
	const self = this;
	const bound = self[name].bind(self);
	bound.isMobxAction = true;
	self[name] = bound;
});
/** @line 537 */
(function () {
	let u = this,
		_ = u[i].bind(u);
	((_.isMobxAction = !0), (u[i] = _));
});
/** @line 557 */
(function createActionDescriptor(
	adm,
	annotation,
	key,
	descriptor,
	safeDescriptors = globalState.safeDescriptors,
) {
	var _annotation$options_,
		_annotation$options_$,
		_annotation$options_2,
		_annotation$options_$2,
		_annotation$options_3,
		_annotation$options_4,
		_adm$proxy_2;
	assertActionDescriptor(adm, annotation, key, descriptor);
	let { value } = descriptor;
	if ((_annotation$options_ = annotation.options_) != null && _annotation$options_.bound) {
		var _adm$proxy_;
		value = value.bind((_adm$proxy_ = adm.proxy_) != null ? _adm$proxy_ : adm.target_);
	}
	return {
		value: createAction(
			(_annotation$options_$ =
				(_annotation$options_2 = annotation.options_) == null
					? void 0
					: _annotation$options_2.name) != null
				? _annotation$options_$
				: key.toString(),
			value,
			(_annotation$options_$2 =
				(_annotation$options_3 = annotation.options_) == null
					? void 0
					: _annotation$options_3.autoAction) != null
				? _annotation$options_$2
				: false,
			// https://github.com/mobxjs/mobx/discussions/3140
			(_annotation$options_4 = annotation.options_) != null && _annotation$options_4.bound
				? (_adm$proxy_2 = adm.proxy_) != null
					? _adm$proxy_2
					: adm.target_
				: void 0,
		),
		// Non-configurable for classes
		// prevents accidental field redefinition in subclass
		configurable: safeDescriptors ? adm.isPlainObject_ : true,
		// https://github.com/mobxjs/mobx/pull/2641#issuecomment-737292058
		enumerable: false,
		// Non-obsevable, therefore non-writable
		// Also prevents rewriting in subclass constructor
		writable: safeDescriptors ? false : true,
	};
});
/** @line 557 */
(function Ut(t, e, n, s, i = a.safeDescriptors) {
	var r, o, l, c, u, _, d;
	rs(t, e, n, s);
	let { value: p } = s;
	if ((r = e.options_) != null && r.bound) {
		var y;
		p = p.bind((y = t.proxy_) != null ? y : t.target_);
	}
	return {
		value: Y(
			(o = (l = e.options_) == null ? void 0 : l.name) != null ? o : n.toString(),
			p,
			(c = (u = e.options_) == null ? void 0 : u.autoAction) != null ? c : !1,
			(_ = e.options_) != null && _.bound ? ((d = t.proxy_) != null ? d : t.target_) : void 0,
		),
		configurable: i ? t.isPlainObject_ : !0,
		enumerable: !1,
		writable: !i,
	};
});
/** @line 557 */
(function Q(e, t, n, r, i = e5.safeDescriptors) {
	var s, a, o, l, u, h, c, d;
	!(function ({ annotationType_: e }, { value: t }) {})(t, r);
	let { value: _ } = r;
	return (
		null != (s = t.options_) && s.bound && (_ = _.bind(null != (d = e.proxy_) ? d : e.target_)),
		{
			value: eN(
				null != (a = null == (o = t.options_) ? void 0 : o.name) ? a : n.toString(),
				_,
				null != (l = null == (u = t.options_) ? void 0 : u.autoAction) && l,
				null != (h = t.options_) && h.bound ? (null != (c = e.proxy_) ? c : e.target_) : void 0,
			),
			configurable: !i || e.isPlainObject_,
			enumerable: !1,
			writable: !i,
		}
	);
});
/** @line 592 */
(function make_$4(adm, key, descriptor, source) {
	var _this$options_;
	if (source === adm.target_) {
		return this.extend_(adm, key, descriptor, false) === null ? 0 : 2;
	}
	if (
		(_this$options_ = this.options_) != null &&
		_this$options_.bound &&
		(!hasProp(adm.target_, key) || !isFlow(adm.target_[key]))
	) {
		if (this.extend_(adm, key, descriptor, false) === null) {
			return 0;
		}
	}
	if (isFlow(descriptor.value)) {
		return 1;
	}
	const flowDescriptor = createFlowDescriptor(adm, this, key, descriptor, false, false);
	defineProperty(source, key, flowDescriptor);
	return 2;
});
/** @line 592 */
(function os(t, e, n, s) {
	var i;
	if (s === t.target_) return this.extend_(t, e, n, !1) === null ? 0 : 2;
	if (
		(i = this.options_) != null &&
		i.bound &&
		(!R(t.target_, e) || !he(t.target_[e])) &&
		this.extend_(t, e, n, !1) === null
	)
		return 0;
	if (he(n.value)) return 1;
	let r = qt(t, this, e, n, !1, !1);
	return (k(s, e, r), 2);
});
/** @line 592 */
(function Z(e, t, n, r) {
	var i;
	if (r === e.target_) return 2 * (null !== this.extend_(e, t, n, !1));
	if (
		null != (i = this.options_) &&
		i.bound &&
		(!B(e.target_, t) || !tX(e.target_[t])) &&
		null === this.extend_(e, t, n, !1)
	)
		return 0;
	if (tX(n.value)) return 1;
	let s = en(e, this, t, n, !1, !1);
	return (c(r, t, s), 2);
});
/** @line 614 */
(function extend_$3(adm, key, descriptor, proxyTrap) {
	var _this$options_2;
	const flowDescriptor = createFlowDescriptor(
		adm,
		this,
		key,
		descriptor,
		(_this$options_2 = this.options_) == null ? void 0 : _this$options_2.bound,
	);
	return adm.defineProperty_(key, flowDescriptor, proxyTrap);
});
/** @line 614 */
(function ee(e, t, n, r) {
	var i;
	let s = en(e, this, t, n, null == (i = this.options_) ? void 0 : i.bound);
	return e.defineProperty_(t, s, r);
});
/** @line 619 */
(function decorateFlow20223_(annotation, mthd, context) {
	var _annotation$options_;
	if (__MOBX_DEV__) {
		assert20223DecoratorType(context, ["method"]);
	}
	const { name, addInitializer } = context;
	if (!isFlow(mthd)) {
		mthd = flow(mthd);
	}
	if ((_annotation$options_ = annotation.options_) != null && _annotation$options_.bound) {
		addInitializer(function () {
			const self = this;
			const bound = self[name].bind(self);
			bound.isMobXFlow = true;
			self[name] = bound;
		});
	}
	return mthd;
});
/** @line 619 */
(function Ft(t, e, n) {
	var s;
	let { name: i, addInitializer: r } = n;
	return (
		he(e) || (e = Ae(e)),
		(s = t.options_) != null &&
			s.bound &&
			r(function () {
				let o = this,
					l = o[i].bind(o);
				((l.isMobXFlow = !0), (o[i] = l));
			}),
		e
	);
});
/** @line 619 */
(function et(e, t, n) {
	var r;
	let { name: i, addInitializer: s } = n;
	return (
		tX(t) || (t = tH(t)),
		null != (r = e.options_) &&
			r.bound &&
			s(function () {
				let e = this[i].bind(this);
				((e.isMobXFlow = !0), (this[i] = e));
			}),
		t
	);
});
/** @line 632 */
(function () {
	const self = this;
	const bound = self[name].bind(self);
	bound.isMobXFlow = true;
	self[name] = bound;
});
/** @line 632 */
(function () {
	let o = this,
		l = o[i].bind(o);
	((l.isMobXFlow = !0), (o[i] = l));
});
/** @line 650 */
(function createFlowDescriptor(
	adm,
	annotation,
	key,
	descriptor,
	bound,
	safeDescriptors = globalState.safeDescriptors,
) {
	assertFlowDescriptor(adm, annotation, key, descriptor);
	let { value } = descriptor;
	if (!isFlow(value)) {
		value = flow(value);
	}
	if (bound) {
		var _adm$proxy_;
		value = value.bind((_adm$proxy_ = adm.proxy_) != null ? _adm$proxy_ : adm.target_);
		value.isMobXFlow = true;
	}
	return {
		value,
		// Non-configurable for classes
		// prevents accidental field redefinition in subclass
		configurable: safeDescriptors ? adm.isPlainObject_ : true,
		// https://github.com/mobxjs/mobx/pull/2641#issuecomment-737292058
		enumerable: false,
		// Non-obsevable, therefore non-writable
		// Also prevents rewriting in subclass constructor
		writable: safeDescriptors ? false : true,
	};
});
/** @line 650 */
(function qt(t, e, n, s, i, r = a.safeDescriptors) {
	ls(t, e, n, s);
	let { value: o } = s;
	if ((he(o) || (o = Ae(o)), i)) {
		var l;
		((o = o.bind((l = t.proxy_) != null ? l : t.target_)), (o.isMobXFlow = !0));
	}
	return { value: o, configurable: r ? t.isPlainObject_ : !0, enumerable: !1, writable: !r };
});
/** @line 650 */
(function en(e, t, n, r, i, s = e5.safeDescriptors) {
	!(function ({ annotationType_: e }, { value: t }) {})(t, r);
	let { value: a } = r;
	if ((tX(a) || (a = tH(a)), i)) {
		var o;
		(a = a.bind(null != (o = e.proxy_) ? o : e.target_)).isMobXFlow = !0;
	}
	return { value: a, configurable: !s || e.isPlainObject_, enumerable: !1, writable: !s };
});
/** @line 692 */
(function extend_$2(adm, key, descriptor, proxyTrap) {
	assertComputedDescriptor(adm, this, key, descriptor);
	return adm.defineComputedProperty_(
		key,
		assign({}, this.options_, {
			get: descriptor.get,
			set: descriptor.set,
		}),
		proxyTrap,
	);
});
/** @line 692 */
(function cs(t, e, n, s) {
	return (
		_s(t, this, e, n),
		t.defineComputedProperty_(e, $({}, this.options_, { get: n.get, set: n.set }), s)
	);
});
/** @line 692 */
(function es(e, t, n, r) {
	return (
		(function ({ annotationType_: e }, { get: t }) {})(this, n),
		e.defineComputedProperty_(t, u({}, this.options_, { get: n.get, set: n.set }), r)
	);
});
/** @line 699 */
(function decorateComputed20223_(annotation, get2, context) {
	if (__MOBX_DEV__) {
		assert20223DecoratorType(context, ["getter"]);
	}
	const ann = annotation;
	const { addInitializer } = context;
	const key = getDecoratedMemberKey(context);
	let computedValues;
	function createComputedValue(target, adm) {
		const options = assign({}, ann.options_, {
			get: get2,
			context: target,
		});
		options.name ||
			(options.name = __MOBX_DEV__
				? `${adm.name_}.${context.name.toString()}`
				: `ObservableObject.${context.name.toString()}`);
		return new ComputedValue(options);
	}
	addInitializer(function () {
		var _adm$lazyComputedKeys;
		const adm = asObservableObject(this)[$mobx];
		const target = this;
		if (
			adm.values_.has(key) ||
			((_adm$lazyComputedKeys = adm.lazyComputedKeys_) != null && _adm$lazyComputedKeys.delete(key))
		) {
			adm.values_.set(key, createComputedValue(target, adm));
		} else {
			var _adm$lazyComputedKeys2;
			((_adm$lazyComputedKeys2 = adm.lazyComputedKeys_) != null
				? _adm$lazyComputedKeys2
				: (adm.lazyComputedKeys_ = /* @__PURE__ */ new Map())
			).set(key, () => createComputedValue(target, adm));
		}
	});
	return function () {
		const adm = this[$mobx];
		const observable2 = adm.values_.get(key);
		if (observable2 instanceof ComputedValue && observable2.derivation !== get2) {
			var _computedValues;
			let computed3 =
				(_computedValues = computedValues) == null ? void 0 : _computedValues.get(this);
			if (!computed3) {
				var _computedValues2;
				computed3 = createComputedValue(this, adm);
				((_computedValues2 = computedValues) != null
					? _computedValues2
					: (computedValues = /* @__PURE__ */ new WeakMap())
				).set(this, computed3);
			}
			return computed3.get();
		}
		return adm.getObservablePropValue_(key);
	};
});
/** @line 699 */
(function Gt(t, e, n) {
	let s = t,
		{ addInitializer: i } = n,
		r = Lt(n),
		o;
	function l(c, u) {
		let _ = $({}, s.options_, { get: e, context: c });
		return (_.name || (_.name = `ObservableObject.${n.name.toString()}`), new z(_));
	}
	return (
		i(function () {
			var c;
			let u = ge(this)[f],
				_ = this;
			if (u.values_.has(r) || ((c = u.lazyComputedKeys_) != null && c.delete(r)))
				u.values_.set(r, l(_, u));
			else {
				var d;
				((d = u.lazyComputedKeys_) != null ? d : (u.lazyComputedKeys_ = new Map())).set(r, () =>
					l(_, u),
				);
			}
		}),
		function () {
			let c = this[f],
				u = c.values_.get(r);
			if (u instanceof z && u.derivation !== e) {
				var _;
				let p = (_ = o) == null ? void 0 : _.get(this);
				if (!p) {
					var d;
					((p = l(this, c)), ((d = o) != null ? d : (o = new WeakMap())).set(this, p));
				}
				return p.get();
			}
			return c.getObservablePropValue_(r);
		}
	);
});
/** @line 699 */
(function ea(e, t, n) {
	let r,
		{ addInitializer: i } = n,
		s = L(n);
	function a(r, i) {
		let s = u({}, e.options_, { get: t, context: r });
		return (s.name || (s.name = `ObservableObject.${n.name.toString()}`), new eq(s));
	}
	return (
		i(function () {
			var e, t;
			let n = nq(this)[N],
				r = this;
			n.values_.has(s) || (null != (e = n.lazyComputedKeys_) && e.delete(s))
				? n.values_.set(s, a(r, n))
				: (null != (t = n.lazyComputedKeys_) ? t : (n.lazyComputedKeys_ = new Map())).set(s, () =>
						a(r, n),
					);
		}),
		function () {
			let e = this[N],
				n = e.values_.get(s);
			if (n instanceof eq && n.derivation !== t) {
				var i, o;
				let t = null == (i = r) ? void 0 : i.get(this);
				return (
					t || ((t = a(this, e)), (null != (o = r) ? o : (r = new WeakMap())).set(this, t)), t.get()
				);
			}
			return e.getObservablePropValue_(s);
		}
	);
});
/** @line 712 */
(function createComputedValue(target, adm) {
	const options = assign({}, ann.options_, {
		get: get2,
		context: target,
	});
	options.name ||
		(options.name = __MOBX_DEV__
			? `${adm.name_}.${context.name.toString()}`
			: `ObservableObject.${context.name.toString()}`);
	return new ComputedValue(options);
});
/** @line 712 */
(function l(c, u) {
	let _ = $({}, s.options_, { get: e, context: c });
	return (_.name || (_.name = `ObservableObject.${n.name.toString()}`), new z(_));
});
/** @line 720 */
(function () {
	var _adm$lazyComputedKeys;
	const adm = asObservableObject(this)[$mobx];
	const target = this;
	if (
		adm.values_.has(key) ||
		((_adm$lazyComputedKeys = adm.lazyComputedKeys_) != null && _adm$lazyComputedKeys.delete(key))
	) {
		adm.values_.set(key, createComputedValue(target, adm));
	} else {
		var _adm$lazyComputedKeys2;
		((_adm$lazyComputedKeys2 = adm.lazyComputedKeys_) != null
			? _adm$lazyComputedKeys2
			: (adm.lazyComputedKeys_ = /* @__PURE__ */ new Map())
		).set(key, () => createComputedValue(target, adm));
	}
});
/** @line 720 */
(function () {
	var c;
	let u = ge(this)[f],
		_ = this;
	if (u.values_.has(r) || ((c = u.lazyComputedKeys_) != null && c.delete(r)))
		u.values_.set(r, l(_, u));
	else {
		var d;
		((d = u.lazyComputedKeys_) != null ? d : (u.lazyComputedKeys_ = new Map())).set(r, () =>
			l(_, u),
		);
	}
});
/** @line 720 */
(function () {
	var e, t;
	let n = nq(this)[N],
		r = this;
	n.values_.has(s) || (null != (e = n.lazyComputedKeys_) && e.delete(s))
		? n.values_.set(s, a(r, n))
		: (null != (t = n.lazyComputedKeys_) ? t : (n.lazyComputedKeys_ = new Map())).set(s, () =>
				a(r, n),
			);
});
/** @line 732 */
(function () {
	const adm = this[$mobx];
	const observable2 = adm.values_.get(key);
	if (observable2 instanceof ComputedValue && observable2.derivation !== get2) {
		var _computedValues;
		let computed3 = (_computedValues = computedValues) == null ? void 0 : _computedValues.get(this);
		if (!computed3) {
			var _computedValues2;
			computed3 = createComputedValue(this, adm);
			((_computedValues2 = computedValues) != null
				? _computedValues2
				: (computedValues = /* @__PURE__ */ new WeakMap())
			).set(this, computed3);
		}
		return computed3.get();
	}
	return adm.getObservablePropValue_(key);
});
/** @line 732 */
(function () {
	let c = this[f],
		u = c.values_.get(r);
	if (u instanceof z && u.derivation !== e) {
		var _;
		let p = (_ = o) == null ? void 0 : _.get(this);
		if (!p) {
			var d;
			((p = l(this, c)), ((d = o) != null ? d : (o = new WeakMap())).set(this, p));
		}
		return p.get();
	}
	return c.getObservablePropValue_(r);
});
/** @line 732 */
(function () {
	let e = this[N],
		n = e.values_.get(s);
	if (n instanceof eq && n.derivation !== t) {
		var i, o;
		let t = null == (i = r) ? void 0 : i.get(this);
		return (
			t || ((t = a(this, e)), (null != (o = r) ? o : (r = new WeakMap())).set(this, t)), t.get()
		);
	}
	return e.getObservablePropValue_(s);
});
/** @line 769 */
(function extend_$1(adm, key, descriptor, proxyTrap) {
	var _this$options_$enhanc, _this$options_;
	assertObservableDescriptor(adm, this, key, descriptor);
	return adm.defineObservableProperty_(
		key,
		descriptor.value,
		(_this$options_$enhanc =
			(_this$options_ = this.options_) == null ? void 0 : _this$options_.enhancer_) != null
			? _this$options_$enhanc
			: deepEnhancer,
		proxyTrap,
	);
});
/** @line 769 */
(function ds(t, e, n, s) {
	var i, r;
	return (
		hs(t, this, e, n),
		t.defineObservableProperty_(
			e,
			n.value,
			(i = (r = this.options_) == null ? void 0 : r.enhancer_) != null ? i : se,
			s,
		)
	);
});
/** @line 769 */
(function eu(e, t, n, r) {
	var i, s;
	return (
		(function ({ annotationType_: e }) {})(this),
		e.defineObservableProperty_(
			t,
			n.value,
			null != (i = null == (s = this.options_) ? void 0 : s.enhancer_) ? i : G,
			r,
		)
	);
});
/** @line 774 */
(function decorateObservable20223_(annotation, desc, context) {
	if (__MOBX_DEV__) {
		if (context.kind === "field") {
			throw die(
				`Please use \`@observable accessor ${String(context.name)}\` instead of \`@observable ${String(context.name)}\``,
			);
		}
		assert20223DecoratorType(context, ["accessor"]);
	}
	const ann = annotation;
	const { kind } = context;
	if (kind !== "accessor") {
		return;
	}
	const name = getDecoratedMemberKey(context);
	function registerLazy(target, value) {
		var _adm$lazyObservableKe;
		const adm = asObservableObject(target)[$mobx];
		((_adm$lazyObservableKe = adm.lazyObservableKeys_) != null
			? _adm$lazyObservableKe
			: (adm.lazyObservableKeys_ = /* @__PURE__ */ new Map())
		).set(name, () => {
			var _ann$options_$enhance, _ann$options_;
			return new ObservableValue(
				value,
				(_ann$options_$enhance =
					(_ann$options_ = ann.options_) == null ? void 0 : _ann$options_.enhancer_) != null
					? _ann$options_$enhance
					: deepEnhancer,
				__MOBX_DEV__
					? `${adm.name_}.${context.name.toString()}`
					: `ObservableObject.${context.name.toString()}`,
				false,
			);
		});
		return adm;
	}
	return {
		get() {
			var _this$$mobx;
			const adm =
				(_this$$mobx = this[$mobx]) != null ? _this$$mobx : registerLazy(this, desc.get.call(this));
			return adm.getObservablePropValue_(name);
		},
		set(value) {
			var _this$$mobx2;
			const adm = (_this$$mobx2 = this[$mobx]) != null ? _this$$mobx2 : registerLazy(this, value);
			return adm.setObservablePropValue_(name, value);
		},
		init(value) {
			registerLazy(this, value);
			return value;
		},
	};
});
/** @line 774 */
(function Ht(t, e, n) {
	let s = t,
		{ kind: i } = n;
	if (i !== "accessor") return;
	let r = Lt(n);
	function o(l, c) {
		var u;
		let _ = ge(l)[f];
		return (
			((u = _.lazyObservableKeys_) != null ? u : (_.lazyObservableKeys_ = new Map())).set(r, () => {
				var d, p;
				return new L(
					c,
					(d = (p = s.options_) == null ? void 0 : p.enhancer_) != null ? d : se,
					`ObservableObject.${n.name.toString()}`,
					!1,
				);
			}),
			_
		);
	}
	return {
		get() {
			var l;
			return ((l = this[f]) != null ? l : o(this, e.get.call(this))).getObservablePropValue_(r);
		},
		set(l) {
			var c;
			return ((c = this[f]) != null ? c : o(this, l)).setObservablePropValue_(r, l);
		},
		init(l) {
			return (o(this, l), l);
		},
	};
});
/** @line 774 */
(function eh(e, t, n) {
	let { kind: r } = n;
	if ("accessor" !== r) return;
	let i = L(n);
	function s(t, r) {
		var s;
		let a = nq(t)[N];
		return (
			(null != (s = a.lazyObservableKeys_) ? s : (a.lazyObservableKeys_ = new Map())).set(i, () => {
				var t, i;
				return new eU(
					r,
					null != (t = null == (i = e.options_) ? void 0 : i.enhancer_) ? t : G,
					`ObservableObject.${n.name.toString()}`,
					!1,
				);
			}),
			a
		);
	}
	return {
		get() {
			var e;
			return (null != (e = this[N]) ? e : s(this, t.get.call(this))).getObservablePropValue_(i);
		},
		set(e) {
			var t;
			return (null != (t = this[N]) ? t : s(this, e)).setObservablePropValue_(i, e);
		},
		init(e) {
			return (s(this, e), e);
		},
	};
});
/** @line 792 */
(function registerLazy(target, value) {
	var _adm$lazyObservableKe;
	const adm = asObservableObject(target)[$mobx];
	((_adm$lazyObservableKe = adm.lazyObservableKeys_) != null
		? _adm$lazyObservableKe
		: (adm.lazyObservableKeys_ = /* @__PURE__ */ new Map())
	).set(name, () => {
		var _ann$options_$enhance, _ann$options_;
		return new ObservableValue(
			value,
			(_ann$options_$enhance =
				(_ann$options_ = ann.options_) == null ? void 0 : _ann$options_.enhancer_) != null
				? _ann$options_$enhance
				: deepEnhancer,
			__MOBX_DEV__
				? `${adm.name_}.${context.name.toString()}`
				: `ObservableObject.${context.name.toString()}`,
			false,
		);
	});
	return adm;
});
/** @line 792 */
(function o(l, c) {
	var u;
	let _ = ge(l)[f];
	return (
		((u = _.lazyObservableKeys_) != null ? u : (_.lazyObservableKeys_ = new Map())).set(r, () => {
			var d, p;
			return new L(
				c,
				(d = (p = s.options_) == null ? void 0 : p.enhancer_) != null ? d : se,
				`ObservableObject.${n.name.toString()}`,
				!1,
			);
		}),
		_
	);
});
/** @line 792 */
(function s(t, r) {
	var s;
	let a = nq(t)[N];
	return (
		(null != (s = a.lazyObservableKeys_) ? s : (a.lazyObservableKeys_ = new Map())).set(i, () => {
			var t, i;
			return new eU(
				r,
				null != (t = null == (i = e.options_) ? void 0 : i.enhancer_) ? t : G,
				`ObservableObject.${n.name.toString()}`,
				!1,
			);
		}),
		a
	);
});
/** @line 795 */
() => {
	var _ann$options_$enhance, _ann$options_;
	return new ObservableValue(
		value,
		(_ann$options_$enhance =
			(_ann$options_ = ann.options_) == null ? void 0 : _ann$options_.enhancer_) != null
			? _ann$options_$enhance
			: deepEnhancer,
		__MOBX_DEV__
			? `${adm.name_}.${context.name.toString()}`
			: `ObservableObject.${context.name.toString()}`,
		false,
	);
};
/** @line 795 */
() => {
	var d, p;
	return new L(
		c,
		(d = (p = s.options_) == null ? void 0 : p.enhancer_) != null ? d : se,
		`ObservableObject.${n.name.toString()}`,
		!1,
	);
};
/** @line 795 */
() => {
	var t, i;
	return new eU(
		r,
		null != (t = null == (i = e.options_) ? void 0 : i.enhancer_) ? t : G,
		`ObservableObject.${n.name.toString()}`,
		!1,
	);
};
/** @line 802 */
({
	method() {
		var _this$$mobx;
		const adm =
			(_this$$mobx = this[$mobx]) != null ? _this$$mobx : registerLazy(this, desc.get.call(this));
		return adm.getObservablePropValue_(name);
	},
});
/** @line 802 */
({
	method() {
		var l;
		return ((l = this[f]) != null ? l : o(this, e.get.call(this))).getObservablePropValue_(r);
	},
});
/** @line 802 */
({
	method() {
		var e;
		return (null != (e = this[N]) ? e : s(this, t.get.call(this))).getObservablePropValue_(i);
	},
});
/** @line 807 */
({
	method(value) {
		var _this$$mobx2;
		const adm = (_this$$mobx2 = this[$mobx]) != null ? _this$$mobx2 : registerLazy(this, value);
		return adm.setObservablePropValue_(name, value);
	},
});
/** @line 818 */
(function assertObservableDescriptor(adm, { annotationType_ }, key, descriptor) {
	if (__MOBX_DEV__ && !("value" in descriptor)) {
		die(`Cannot apply '${annotationType_}' to '${adm.name_}.${key.toString()}':
'${annotationType_}' cannot be used on getter/setter properties`);
	}
});
/** @line 839 */
(function getAutoAnnotation(options) {
	var _autoAnnotations$idx;
	const deep = options.deep !== false;
	const autoBind = !!options.autoBind;
	const idx = (deep ? 0 : 1) | (autoBind ? 2 : 0);
	return (_autoAnnotations$idx = autoAnnotations[idx]) != null
		? _autoAnnotations$idx
		: (autoAnnotations[idx] = createAutoAnnotation({
				deep,
				autoBind,
			}));
});
/** @line 839 */
(function bs(t) {
	var e;
	let n = t.deep !== !1,
		s = !!t.autoBind,
		i = (n ? 0 : 1) | (s ? 2 : 0);
	return (e = Ot[i]) != null ? e : (Ot[i] = Jt({ deep: n, autoBind: s }));
});
/** @line 849 */
(function make_$1(adm, key, descriptor, source) {
	var _this$options_3, _this$options_4;
	if (descriptor.get) {
		return computed.make_(adm, key, descriptor, source);
	}
	if (descriptor.set) {
		const set2 = isAction(descriptor.set)
			? descriptor.set
			: createAction(key.toString(), descriptor.set);
		if (source === adm.target_) {
			return adm.defineProperty_(key, {
				configurable: globalState.safeDescriptors ? adm.isPlainObject_ : true,
				set: set2,
			}) === null
				? 0
				: 2;
		}
		defineProperty(source, key, {
			configurable: true,
			set: set2,
		});
		return 2;
	}
	if (source !== adm.target_ && typeof descriptor.value === "function") {
		var _this$options_2;
		if (isGenerator(descriptor.value)) {
			var _this$options_;
			const flowAnnotation2 =
				(_this$options_ = this.options_) != null && _this$options_.autoBind ? flowBound : flow;
			return flowAnnotation2.make_(adm, key, descriptor, source);
		}
		const actionAnnotation2 =
			(_this$options_2 = this.options_) != null && _this$options_2.autoBind
				? autoActionBound
				: autoAction;
		return actionAnnotation2.make_(adm, key, descriptor, source);
	}
	let observableAnnotation2 =
		((_this$options_3 = this.options_) == null ? void 0 : _this$options_3.deep) === false
			? observableRef
			: observable;
	if (
		typeof descriptor.value === "function" &&
		(_this$options_4 = this.options_) != null &&
		_this$options_4.autoBind
	) {
		var _adm$proxy_;
		descriptor.value = descriptor.value.bind(
			(_adm$proxy_ = adm.proxy_) != null ? _adm$proxy_ : adm.target_,
		);
	}
	return observableAnnotation2.make_(adm, key, descriptor, source);
});
/** @line 849 */
(function gs(t, e, n, s) {
	var i, r;
	if (n.get) return Ue.make_(t, e, n, s);
	if (n.set) {
		let _ = re(n.set) ? n.set : Y(e.toString(), n.set);
		return s === t.target_
			? t.defineProperty_(e, {
					configurable: a.safeDescriptors ? t.isPlainObject_ : !0,
					set: _,
				}) === null
				? 0
				: 2
			: (k(s, e, { configurable: !0, set: _ }), 2);
	}
	if (s !== t.target_ && typeof n.value == "function") {
		var o;
		if (Nt(n.value)) {
			var l;
			return ((l = this.options_) != null && l.autoBind ? wn : Ae).make_(t, e, n, s);
		}
		return ((o = this.options_) != null && o.autoBind ? On : ke).make_(t, e, n, s);
	}
	let c = ((i = this.options_) == null ? void 0 : i.deep) === !1 ? _t : m;
	if (typeof n.value == "function" && (r = this.options_) != null && r.autoBind) {
		var u;
		n.value = n.value.bind((u = t.proxy_) != null ? u : t.target_);
	}
	return c.make_(t, e, n, s);
});
/** @line 849 */
(function ef(e, t, n, r) {
	var i, s, a, o, l;
	if (n.get) return eV.make_(e, t, n, r);
	if (n.set) {
		let i = tE(n.set) ? n.set : eN(t.toString(), n.set);
		return r === e.target_
			? 2 *
					(null !==
						e.defineProperty_(t, { configurable: !e5.safeDescriptors || e.isPlainObject_, set: i }))
			: (c(r, t, { configurable: !0, set: i }), 2);
	}
	if (r !== e.target_ && "function" == typeof n.value)
		return x(n.value)
			? (null != (o = this.options_) && o.autoBind ? tW : tH).make_(e, t, n, r)
			: (null != (a = this.options_) && a.autoBind ? tj : tA).make_(e, t, n, r);
	let u = (null == (i = this.options_) ? void 0 : i.deep) === !1 ? eS : ek;
	return (
		"function" == typeof n.value &&
			null != (s = this.options_) &&
			s.autoBind &&
			(n.value = n.value.bind(null != (l = e.proxy_) ? l : e.target_)),
		u.make_(e, t, n, r)
	);
});
/** @line 896 */
(function extend_(adm, key, descriptor, proxyTrap) {
	var _this$options_5, _this$options_6;
	if (descriptor.get) {
		return computed.extend_(adm, key, descriptor, proxyTrap);
	}
	if (descriptor.set) {
		return adm.defineProperty_(
			key,
			{
				configurable: globalState.safeDescriptors ? adm.isPlainObject_ : true,
				set: createAction(key.toString(), descriptor.set),
			},
			proxyTrap,
		);
	}
	if (
		typeof descriptor.value === "function" &&
		(_this$options_5 = this.options_) != null &&
		_this$options_5.autoBind
	) {
		var _adm$proxy_2;
		descriptor.value = descriptor.value.bind(
			(_adm$proxy_2 = adm.proxy_) != null ? _adm$proxy_2 : adm.target_,
		);
	}
	let observableAnnotation2 =
		((_this$options_6 = this.options_) == null ? void 0 : _this$options_6.deep) === false
			? observableRef
			: observable;
	return observableAnnotation2.extend_(adm, key, descriptor, proxyTrap);
});
/** @line 896 */
(function vs(t, e, n, s) {
	var i, r;
	if (n.get) return Ue.extend_(t, e, n, s);
	if (n.set)
		return t.defineProperty_(
			e,
			{ configurable: a.safeDescriptors ? t.isPlainObject_ : !0, set: Y(e.toString(), n.set) },
			s,
		);
	if (typeof n.value == "function" && (i = this.options_) != null && i.autoBind) {
		var o;
		n.value = n.value.bind((o = t.proxy_) != null ? o : t.target_);
	}
	return (((r = this.options_) == null ? void 0 : r.deep) === !1 ? _t : m).extend_(t, e, n, s);
});
/** @line 896 */
(function ev(e, t, n, r) {
	var i, s, a;
	return n.get
		? eV.extend_(e, t, n, r)
		: n.set
			? e.defineProperty_(
					t,
					{ configurable: !e5.safeDescriptors || e.isPlainObject_, set: eN(t.toString(), n.set) },
					r,
				)
			: ("function" == typeof n.value &&
					null != (i = this.options_) &&
					i.autoBind &&
					(n.value = n.value.bind(null != (a = e.proxy_) ? a : e.target_)),
				((null == (s = this.options_) ? void 0 : s.deep) === !1 ? eS : ek).extend_(e, t, n, r));
});
/** @line 920 */
(function createDecoratorAnnotation(annotation, decorate) {
	return assign(function decoratorAnnotation(value, context) {
		if (context && typeof context.kind === "string") {
			return decorate(annotation, value, context);
		}
		if (__MOBX_DEV__) {
			die(`Invalid arguments for \`${annotation.annotationType_}\``);
		}
		return void 0;
	}, annotation);
});
/** @line 921 */
(function decoratorAnnotation(value, context) {
	if (context && typeof context.kind === "string") {
		return decorate(annotation, value, context);
	}
	if (__MOBX_DEV__) {
		die(`Invalid arguments for \`${annotation.annotationType_}\``);
	}
	return void 0;
});
/** @line 960 */
(function ew(e) {
	var t, n, r;
	return !0 === e.deep
		? G
		: !1 === e.deep
			? H
			: (t = e.defaultDecorator) && null != (n = null == (r = t.options_) ? void 0 : r.enhancer_)
				? n
				: G;
});
/** @line 967 */
(function getEnhancerFromAnnotation(annotation) {
	var _annotation$options_$, _annotation$options_;
	return !annotation
		? deepEnhancer
		: (_annotation$options_$ =
					(_annotation$options_ = annotation.options_) == null
						? void 0
						: _annotation$options_.enhancer_) != null
			? _annotation$options_$
			: deepEnhancer;
});
/** @line 967 */
(function Bs(t) {
	var e, n;
	return t && (e = (n = t.options_) == null ? void 0 : n.enhancer_) != null ? e : se;
});
/** @line 975 */
(function createObservable(v, arg2, arg3) {
	if (arg2 && typeof arg2.kind === "string") {
		return decorateObservable20223_(observableAnnotation, v, arg2);
	}
	if (isObservable(v)) {
		return v;
	}
	if (isPlainObject(v)) {
		return observable.object(v, arg2, arg3);
	}
	if (isArray(v)) {
		return observable.array(v, arg2);
	}
	if (isES6Map(v)) {
		return observable.map(v, arg2);
	}
	if (isES6Set(v)) {
		return observable.set(v, arg2);
	}
	if (typeof v === "object" && v !== null) {
		return v;
	}
	return observable.box(v, arg2);
});
/** @line 975 */
(function Ms(t, e, n) {
	return e && typeof e.kind == "string"
		? Ht(ct, t, e)
		: Fe(t)
			? t
			: q(t)
				? m.object(t, e, n)
				: pe(t)
					? m.array(t, e)
					: be(t)
						? m.map(t, e)
						: _e(t)
							? m.set(t, e)
							: typeof t == "object" && t !== null
								? t
								: m.box(t, e);
});
/** @line 975 */
(function (e, t, n) {
	return t && "string" == typeof t.kind
		? eh(eg, e, t)
		: (function (e) {
					return t1(e);
			  })(e)
			? e
			: A(e)
				? ek.object(e, t, n)
				: v(e)
					? ek.array(e, t)
					: E(e)
						? ek.map(e, t)
						: C(e)
							? ek.set(e, t)
							: "object" == typeof e && null !== e
								? e
								: ek.box(e, t);
});
/** @line 1044 */
(function computed2(arg1, arg2) {
	if (arg2 && typeof arg2.kind === "string") {
		return decorateComputed20223_(computedAnnotation, arg1, arg2);
	}
	if (isPlainObject(arg1)) {
		return createComputedDecoratorAnnotation(createComputedAnnotation(COMPUTED, arg1));
	}
	if (__MOBX_DEV__) {
		if (!isFunction(arg1)) {
			die("First argument to `computed` should be an expression.");
		}
		if (isFunction(arg2)) {
			die("A setter as second argument is no longer supported, use `{ set: fn }` option instead");
		}
	}
	const opts = isPlainObject(arg2) ? arg2 : {};
	opts.get = arg1;
	opts.name || (opts.name = arg1.name || "");
	return new ComputedValue(opts);
});
/** @line 1044 */
(function (e, n) {
	if (n && typeof n.kind == "string") return Gt(en, e, n);
	if (q(e)) return Qt(ut(Zt, e));
	let s = q(n) ? n : {};
	return ((s.get = e), s.name || (s.name = e.name || ""), new z(s));
});
/** @line 1044 */
(function (e, t) {
	if (t && "string" == typeof t.kind) return ea(eC, e, t);
	if (A(e)) return eb(er(eE, e), ea);
	let n = A(t) ? t : {};
	return ((n.get = e), n.name || (n.name = e.name || ""), new eq(n));
});
/** @line 1081 */
(function createAction(actionName, fn, autoAction2 = false, ref) {
	if (__MOBX_DEV__) {
		if (!isFunction(fn)) {
			die("`action` can only be invoked on functions");
		}
		if (typeof actionName !== "string" || !actionName) {
			die(`actions should have valid names, got: '${actionName}'`);
		}
	}
	function res() {
		return executeAction(actionName, autoAction2, fn, ref || this, arguments);
	}
	res.isMobxAction = true;
	res.toString = () => fn.toString();
	if (isFunctionNameConfigurable) {
		tmpNameDescriptor.value = actionName;
		defineProperty(res, "name", tmpNameDescriptor);
	}
	return res;
});
/** @line 1081 */
(function Y(t, e, n = !1, s) {
	function i() {
		return tn(t, n, e, s || this, arguments);
	}
	return (
		(i.isMobxAction = !0),
		(i.toString = () => e.toString()),
		Ns && ((Dt.value = t), k(i, "name", Dt)),
		i
	);
});
/** @line 1101 */
(function executeAction(actionName, canRunAsDerivation, fn, scope, args) {
	const runInfo = _startAction(actionName, canRunAsDerivation, scope, args);
	try {
		return fn.apply(scope, args);
	} catch (err) {
		runInfo.error_ = err;
		throw err;
	} finally {
		_endAction(runInfo);
	}
});
/** @line 1101 */
(function tn(t, e, n, s, i) {
	let r = nn(t, e, s, i);
	try {
		return n.apply(s, i);
	} catch (o) {
		throw ((r.error_ = o), o);
	} finally {
		sn(r);
	}
});
/** @line 1112 */
(function _startAction(actionName, canRunAsDerivation, scope, args) {
	const notifySpy_ = __MOBX_DEV__ && isSpyEnabled() && !!actionName;
	let startTime_ = 0;
	if (notifySpy_) {
		startTime_ = Date.now();
		const flattenedArgs = args ? arrayFrom(args) : EMPTY_ARRAY;
		spyReportStart({
			type: ACTION,
			name: actionName,
			object: scope,
			arguments: flattenedArgs,
		});
	}
	const prevDerivation_ = globalState.trackingDerivation;
	const runAsAction = !canRunAsDerivation || !prevDerivation_;
	startBatch();
	let prevAllowStateChanges_ = globalState.allowStateChanges;
	if (runAsAction) {
		untrackedStart();
		if (__MOBX_DEV__) {
			prevAllowStateChanges_ = allowStateChangesStart(true);
		}
	}
	const prevAllowStateReads_ = globalState.allowStateReads;
	if (__MOBX_DEV__) {
		allowStateReadsStart(true);
	}
	const runInfo = {
		runAsAction_: runAsAction,
		prevDerivation_,
		prevAllowStateChanges_,
		prevAllowStateReads_,
		notifySpy_,
		startTime_,
		actionId_: nextActionId++,
		parentActionId_: currentActionId,
	};
	currentActionId = runInfo.actionId_;
	return runInfo;
});
/** @line 1112 */
(function nn(t, e, n, s) {
	let r = 0,
		o = a.trackingDerivation,
		l = !e || !o;
	E();
	let c = a.allowStateChanges;
	l && oe();
	let u = a.allowStateReads,
		_ = {
			runAsAction_: l,
			prevDerivation_: o,
			prevAllowStateChanges_: c,
			prevAllowStateReads_: u,
			notifySpy_: !1,
			startTime_: r,
			actionId_: Ts++,
			parentActionId_: xe,
		};
	return ((xe = _.actionId_), _);
});
/** @line 1112 */
(function eK(e, t, n, r) {
	let i = 0;
	let s = e5.trackingDerivation,
		a = !t || !s;
	tr();
	let o = e5.allowStateChanges;
	a && eZ();
	let l = {
		runAsAction_: a,
		prevDerivation_: s,
		prevAllowStateChanges_: o,
		prevAllowStateReads_: e5.allowStateReads,
		notifySpy_: !1,
		startTime_: i,
		actionId_: eD++,
		parentActionId_: eB,
	};
	return ((eB = l.actionId_), l);
});
/** @line 1154 */
(function _endAction(runInfo) {
	if (currentActionId !== runInfo.actionId_) {
		die(30);
	}
	currentActionId = runInfo.parentActionId_;
	if (runInfo.error_ !== void 0) {
		globalState.suppressReactionErrors = true;
	}
	if (__MOBX_DEV__) {
		allowStateChangesEnd(runInfo.prevAllowStateChanges_);
		allowStateReadsEnd(runInfo.prevAllowStateReads_);
	}
	endBatch();
	if (runInfo.runAsAction_) {
		untrackedEnd(runInfo.prevDerivation_);
	}
	if (__MOBX_DEV__ && runInfo.notifySpy_) {
		spyReportEnd({
			time: Date.now() - runInfo.startTime_,
		});
	}
	globalState.suppressReactionErrors = false;
});
/** @line 1154 */
(function sn(t) {
	(xe !== t.actionId_ && h(30),
		(xe = t.parentActionId_),
		t.error_ !== void 0 && (a.suppressReactionErrors = !0),
		S(),
		t.runAsAction_ && F(t.prevDerivation_),
		(a.suppressReactionErrors = !1));
});
/** @line 1154 */
(function eM(e) {
	(eB !== e.actionId_ && l(30),
		(eB = e.parentActionId_),
		void 0 !== e.error_ && (e5.suppressReactionErrors = !0),
		ti(),
		e.runAsAction_ && e0(e.prevDerivation_),
		(e5.suppressReactionErrors = !1));
});
/** @line 1177 */
(function eI(e, t) {
	let n = (function (e) {
		let t = e5.allowStateChanges;
		return ((e5.allowStateChanges = e), t);
	})(e);
	try {
		return t();
	} finally {
		(function (e) {
			e5.allowStateChanges = e;
		})(n);
	}
});
/** @line 1196 */
(class extends Object {
	constructor(
		value,
		enhancer_,
		name_ = __MOBX_DEV__ ? "ObservableValue@" + getNextId() : "ObservableValue",
		notifySpy = true,
		equals_ = compareDefault,
	) {
		super(name_);
		this.enhancer_ = void 0;
		this.name_ = void 0;
		this.equals_ = void 0;
		this.interceptors_ = void 0;
		this.changeListeners_ = void 0;
		this.value_ = void 0;
		this.dehancer = void 0;
		this.enhancer_ = enhancer_;
		this.name_ = name_;
		this.equals_ = equals_;
		this.value_ = enhancer_(value, void 0, name_);
		if (__MOBX_DEV__ && notifySpy && isSpyEnabled()) {
			spyReport({
				type: CREATE,
				object: this,
				observableKind: "value",
				debugObjectName: this.name_,
				newValue: this.value_,
			});
		}
	}
});
/** @line 1196 */
(class extends Object {
	constructor(e, n, s = "ObservableValue", i = !0, r = Ie) {
		(super(s),
			(this.enhancer_ = void 0),
			(this.name_ = void 0),
			(this.equals_ = void 0),
			(this.interceptors_ = void 0),
			(this.changeListeners_ = void 0),
			(this.value_ = void 0),
			(this.dehancer = void 0),
			(this.enhancer_ = n),
			(this.name_ = s),
			(this.equals_ = r),
			(this.value_ = n(e, void 0, s)));
	}
});
/** @line 1226 */
({
	method(newValue) {
		const oldValue = this.value_;
		newValue = this.prepareNewValue_(newValue);
		if (newValue !== globalState.UNCHANGED) {
			const notifySpy = __MOBX_DEV__ && isSpyEnabled();
			if (__MOBX_DEV__ && notifySpy) {
				spyReportStart({
					type: UPDATE,
					object: this,
					observableKind: "value",
					debugObjectName: this.name_,
					newValue,
					oldValue,
				});
			}
			this.setNewValue_(newValue);
			if (__MOBX_DEV__ && notifySpy) {
				spyReportEnd();
			}
		}
	},
});
/** @line 1247 */
({
	method(newValue) {
		checkIfStateModificationsAreAllowed(this);
		if (hasInterceptors(this)) {
			const change = interceptChange(this, {
				object: this,
				type: UPDATE,
				newValue,
			});
			if (!change) {
				return globalState.UNCHANGED;
			}
			newValue = change.newValue;
		}
		newValue = this.enhancer_(newValue, this.value_, this.name_);
		return this.equals_(this.value_, newValue) ? globalState.UNCHANGED : newValue;
	},
});
/** @line 1247 */
({
	method(e) {
		if (M(this)) {
			let n = V(this, { object: this, type: K, newValue: e });
			if (!n) return a.UNCHANGED;
			e = n.newValue;
		}
		return (
			(e = this.enhancer_(e, this.value_, this.name_)),
			this.equals_(this.value_, e) ? a.UNCHANGED : e
		);
	},
});
/** @line 1247 */
({
	method(e) {
		if ((eX(this), nh(this))) {
			let t = nd(this, { object: this, type: nO, newValue: e });
			if (!t) return e5.UNCHANGED;
			e = t.newValue;
		}
		return (
			(e = this.enhancer_(e, this.value_, this.name_)),
			this.equals_(this.value_, e) ? e5.UNCHANGED : e
		);
	},
});
/** @line 1264 */
({
	method(newValue) {
		const oldValue = this.value_;
		this.value_ = newValue;
		this.reportChanged();
		if (hasListeners(this)) {
			notifyListeners(this, {
				observableKind: "value",
				debugObjectName: this.name_,
				type: UPDATE,
				object: this,
				newValue,
				oldValue,
			});
		}
	},
});
/** @line 1264 */
({
	method(e) {
		let n = this.value_;
		((this.value_ = e),
			this.reportChanged(),
			x(this) &&
				X(this, {
					observableKind: "value",
					debugObjectName: this.name_,
					type: K,
					object: this,
					newValue: e,
					oldValue: n,
				}));
	},
});
/** @line 1313 */
({
	method(options) {
		this.dependenciesState_ = -1;
		this.observing_ = [];
		this.newObserving_ = null;
		this.observers_ = null;
		this.runId_ = 0;
		this.lastAccessedBy_ = 0;
		this.lowestObserverState_ = 0;
		this.unboundDepsCount_ = 0;
		this.value_ = new CaughtException(null);
		this.name_ = void 0;
		this.flags_ = 0;
		this.derivation = void 0;
		this.setter_ = void 0;
		this.scope_ = void 0;
		this.equals_ = void 0;
		this.requiresReaction_ = void 0;
		this.keepAlive_ = void 0;
		this.onBOL = void 0;
		this.onBUOL = void 0;
		if (!options.get) {
			die(31);
		}
		this.derivation = options.get;
		this.name_ = options.name || (__MOBX_DEV__ ? "ComputedValue@" + getNextId() : "ComputedValue");
		if (options.set) {
			this.setter_ = createAction(
				__MOBX_DEV__ ? this.name_ + "-setter" : "ComputedValue-setter",
				options.set,
			);
		}
		this.equals_ = options.equals || compareDefault;
		this.scope_ = options.context;
		this.requiresReaction_ = options.requiresReaction;
		this.keepAlive_ = !!options.keepAlive;
	},
});
/** @line 1313 */
({
	method(e) {
		((this.dependenciesState_ = -1),
			(this.observing_ = []),
			(this.newObserving_ = null),
			(this.observers_ = null),
			(this.runId_ = 0),
			(this.lastAccessedBy_ = 0),
			(this.lowestObserverState_ = 0),
			(this.unboundDepsCount_ = 0),
			(this.value_ = new fe(null)),
			(this.name_ = void 0),
			(this.flags_ = 0),
			(this.derivation = void 0),
			(this.setter_ = void 0),
			(this.scope_ = void 0),
			(this.equals_ = void 0),
			(this.requiresReaction_ = void 0),
			(this.keepAlive_ = void 0),
			(this.onBOL = void 0),
			(this.onBUOL = void 0),
			e.get || h(31),
			(this.derivation = e.get),
			(this.name_ = e.name || "ComputedValue"),
			e.set && (this.setter_ = Y("ComputedValue-setter", e.set)),
			(this.equals_ = e.equals || Ie),
			(this.scope_ = e.context),
			(this.requiresReaction_ = e.requiresReaction),
			(this.keepAlive_ = !!e.keepAlive));
	},
});
/** @line 1398 */
({
	method() {
		if (this.isComputing) {
			die(32, this.name_, this.derivation);
		}
		if (
			globalState.inBatch === 0 && // !globalState.trackingDerivatpion &&
			(!this.observers_ || this.observers_.size === 0) &&
			!this.keepAlive_
		) {
			if (shouldCompute(this)) {
				this.warnAboutUntrackedRead_();
				startBatch();
				this.value_ = this.computeValue_(false);
				endBatch();
			}
		} else {
			const wasBeingObserved = this.isBeingObserved;
			reportObserved(this);
			if (shouldCompute(this)) {
				let prevTrackingContext = globalState.trackingContext;
				if (!prevTrackingContext && (this.keepAlive_ || this.isBeingObserved)) {
					globalState.trackingContext = this;
				}
				if (this.trackAndCompute()) {
					propagateChangeConfirmed(this);
				}
				globalState.trackingContext = prevTrackingContext;
			} else if (!wasBeingObserved && this.isBeingObserved) {
				this.observing_.forEach(markObserved);
			}
		}
		const result = this.value_;
		if (isCaughtException(result)) {
			throw result.cause;
		}
		return result;
	},
});
/** @line 1398 */
({
	method() {
		if (
			(this.isComputing && h(32, this.name_, this.derivation),
			a.inBatch === 0 && (!this.observers_ || this.observers_.size === 0) && !this.keepAlive_)
		)
			Qe(this) &&
				(this.warnAboutUntrackedRead_(), E(), (this.value_ = this.computeValue_(!1)), S());
		else {
			let n = this.isBeingObserved;
			if ((fn(this), Qe(this))) {
				let s = a.trackingContext;
				(!s && (this.keepAlive_ || this.isBeingObserved) && (a.trackingContext = this),
					this.trackAndCompute() && Zs(this),
					(a.trackingContext = s));
			} else !n && this.isBeingObserved && this.observing_.forEach(_n);
		}
		let e = this.value_;
		if (Re(e)) throw e.cause;
		return e;
	},
});
/** @line 1438 */
({
	method(value) {
		if (this.setter_) {
			if (this.isRunningSetter) {
				die(33, this.name_);
			}
			this.isRunningSetter = true;
			try {
				this.setter_.call(this.scope_, value);
			} finally {
				this.isRunningSetter = false;
			}
		} else {
			die(34, this.name_);
		}
	},
});
/** @line 1438 */
({
	method(e) {
		if (this.setter_) {
			(this.isRunningSetter && h(33, this.name_), (this.isRunningSetter = !0));
			try {
				this.setter_.call(this.scope_, e);
			} finally {
				this.isRunningSetter = !1;
			}
		} else h(34, this.name_);
	},
});
/** @line 1453 */
({
	method() {
		const oldValue = this.value_;
		const wasSuspended =
			/* see #1208 */
			this.dependenciesState_ === -1;
		const newValue = this.computeValue_(true);
		const changed =
			wasSuspended ||
			isCaughtException(oldValue) ||
			isCaughtException(newValue) ||
			!this.equals_(oldValue, newValue);
		if (changed) {
			this.value_ = newValue;
			if (__MOBX_DEV__ && isSpyEnabled()) {
				spyReport({
					observableKind: "computed",
					debugObjectName: this.name_,
					object: this.scope_,
					type: "update",
					oldValue,
					newValue,
				});
			}
		}
		return changed;
	},
});
/** @line 1453 */
({
	method() {
		let e = this.value_,
			n = this.dependenciesState_ === -1,
			s = this.computeValue_(!0),
			i = n || Re(e) || Re(s) || !this.equals_(e, s);
		return (i && (this.value_ = s), i);
	},
});
/** @line 1453 */
({
	method() {
		let e = this.value_,
			t = -1 === this.dependenciesState_,
			n = this.computeValue_(!0),
			r = t || eW(e) || eW(n) || !this.equals_(e, n);
		return (r && (this.value_ = n), r);
	},
});
/** @line 1474 */
({
	method(track) {
		this.isComputing = true;
		const prev = __MOBX_DEV__ ? allowStateChangesStart(false) : false;
		let res;
		if (track) {
			res = trackDerivedFunction(this, this.derivation, this.scope_);
		} else {
			if (globalState.disableErrorBoundaries === true) {
				res = this.derivation.call(this.scope_);
			} else {
				try {
					res = this.derivation.call(this.scope_);
				} catch (e) {
					res = new CaughtException(e);
				}
			}
		}
		if (__MOBX_DEV__) {
			allowStateChangesEnd(prev);
		}
		this.isComputing = false;
		return res;
	},
});
/** @line 1474 */
({
	method(e) {
		this.isComputing = !0;
		let n = !1,
			s;
		if (e) s = rn(this, this.derivation, this.scope_);
		else if (a.disableErrorBoundaries === !0) s = this.derivation.call(this.scope_);
		else
			try {
				s = this.derivation.call(this.scope_);
			} catch (i) {
				s = new fe(i);
			}
		return ((this.isComputing = !1), s);
	},
});
/** @line 1474 */
({
	method(e) {
		let t;
		this.isComputing = !0;
		if (e) t = eJ(this, this.derivation, this.scope_);
		else if (!0 === e5.disableErrorBoundaries) t = this.derivation.call(this.scope_);
		else
			try {
				t = this.derivation.call(this.scope_);
			} catch (e) {
				t = new eH(e);
			}
		return ((this.isComputing = !1), t);
	},
});
/** @line 1504 */
({
	method() {
		if (!__MOBX_DEV__) {
			return;
		}
		if (
			typeof this.requiresReaction_ === "boolean"
				? this.requiresReaction_
				: globalState.computedRequiresReaction
		) {
			console.warn(
				`[mobx] Computed value '${this.name_}' is being read outside a reactive context. Doing a full recompute.`,
			);
		}
	},
});
/** @line 1545 */
(function shouldCompute(derivation) {
	switch (derivation.dependenciesState_) {
		case 0:
			return false;
		case -1:
		case 2:
			return true;
		case 1: {
			const prevAllowStateReads = __MOBX_DEV__ ? allowStateReadsStart(true) : true;
			const prevUntracked = untrackedStart();
			const obs = derivation.observing_,
				l = obs.length;
			for (let i = 0; i < l; i++) {
				const obj = obs[i];
				if (isComputedValue(obj)) {
					if (globalState.disableErrorBoundaries) {
						obj.get();
					} else {
						try {
							obj.get();
						} catch (e) {
							untrackedEnd(prevUntracked);
							if (__MOBX_DEV__) {
								allowStateReadsEnd(prevAllowStateReads);
							}
							return true;
						}
					}
					if (derivation.dependenciesState_ === 2) {
						untrackedEnd(prevUntracked);
						if (__MOBX_DEV__) {
							allowStateReadsEnd(prevAllowStateReads);
						}
						return true;
					}
				}
			}
			changeDependenciesStateTo0(derivation);
			untrackedEnd(prevUntracked);
			if (__MOBX_DEV__) {
				allowStateReadsEnd(prevAllowStateReads);
			}
			return false;
		}
	}
});
/** @line 1545 */
(function Qe(t) {
	switch (t.dependenciesState_) {
		case 0:
			return !1;
		case -1:
		case 2:
			return !0;
		case 1: {
			let n = oe(),
				s = t.observing_,
				i = s.length;
			for (let r = 0; r < i; r++) {
				let o = s[r];
				if (Z(o)) {
					if (a.disableErrorBoundaries) o.get();
					else
						try {
							o.get();
						} catch {
							return (F(n), !0);
						}
					if (t.dependenciesState_ === 2) return (F(n), !0);
				}
			}
			return (on(t), F(n), !1);
		}
	}
});
/** @line 1545 */
(function e$(e) {
	switch (e.dependenciesState_) {
		case 0:
			return !1;
		case -1:
		case 2:
			return !0;
		case 1: {
			let t = eZ(),
				n = e.observing_,
				r = n.length;
			for (let i = 0; i < r; i++) {
				let r = n[i];
				if (eG(r)) {
					if (e5.disableErrorBoundaries) r.get();
					else
						try {
							r.get();
						} catch (e) {
							return (e0(t), !0);
						}
					if (2 === e.dependenciesState_) return (e0(t), !0);
				}
			}
			return (e4(e), e0(t), !1);
		}
	}
});
/** @line 1600 */
(function checkIfStateModificationsAreAllowed(atom) {
	if (!__MOBX_DEV__) {
		return;
	}
	const hasObservers2 = !!atom.observers_ && atom.observers_.size > 0;
	if (
		!globalState.allowStateChanges &&
		(hasObservers2 || globalState.enforceActions === "always")
	) {
		console.warn(
			"[MobX] " +
				(globalState.enforceActions
					? "Since strict-mode is enabled, changing (observed) observable values without using an action is not allowed. Tried to modify: "
					: "Side effects like changing state are not allowed at this point. Are you trying to modify state from, for example, a computed value or the render function of a React component? You can wrap side effects in 'runInAction' (or decorate functions with 'action') if needed. Tried to modify: ") +
				atom.name_,
		);
	}
});
/** @line 1620 */
(function trackDerivedFunction(derivation, f, context) {
	const prevAllowStateReads = __MOBX_DEV__ ? allowStateReadsStart(true) : true;
	changeDependenciesStateTo0(derivation);
	derivation.newObserving_ = new Array(
		// Reserve constant space for initial dependencies, dynamic space otherwise.
		// See https://github.com/mobxjs/mobx/pull/3833
		derivation.runId_ === 0 ? 100 : derivation.observing_.length,
	);
	derivation.unboundDepsCount_ = 0;
	derivation.runId_ = ++globalState.runId;
	const prevTracking = globalState.trackingDerivation;
	globalState.trackingDerivation = derivation;
	globalState.inBatch++;
	let result;
	if (globalState.disableErrorBoundaries === true) {
		result = f.call(context);
	} else {
		try {
			result = f.call(context);
		} catch (e) {
			result = new CaughtException(e);
		}
	}
	globalState.inBatch--;
	globalState.trackingDerivation = prevTracking;
	bindDependencies(derivation);
	warnAboutDerivationWithoutDependencies(derivation);
	if (__MOBX_DEV__) {
		allowStateReadsEnd(prevAllowStateReads);
	}
	return result;
});
/** @line 1620 */
(function rn(t, e, n) {
	(on(t),
		(t.newObserving_ = new Array(t.runId_ === 0 ? 100 : t.observing_.length)),
		(t.unboundDepsCount_ = 0),
		(t.runId_ = ++a.runId));
	let i = a.trackingDerivation;
	((a.trackingDerivation = t), a.inBatch++);
	let r;
	if (a.disableErrorBoundaries === !0) r = e.call(n);
	else
		try {
			r = e.call(n);
		} catch (o) {
			r = new fe(o);
		}
	return (a.inBatch--, (a.trackingDerivation = i), zs(t), r);
});
/** @line 1620 */
(function eJ(e, t, n) {
	let r;
	(e4(e),
		(e.newObserving_ = Array(0 === e.runId_ ? 100 : e.observing_.length)),
		(e.unboundDepsCount_ = 0),
		(e.runId_ = ++e5.runId));
	let i = e5.trackingDerivation;
	if (((e5.trackingDerivation = e), e5.inBatch++, !0 === e5.disableErrorBoundaries)) r = t.call(n);
	else
		try {
			r = t.call(n);
		} catch (e) {
			r = new eH(e);
		}
	return (
		e5.inBatch--,
		(e5.trackingDerivation = i),
		(function (e) {
			let t = e.observing_,
				n = (e.observing_ = e.newObserving_),
				r = 0,
				i = 0,
				s = e.unboundDepsCount_;
			for (let e = 0; e < s; e++) {
				let t = n[e];
				(0 === t.diffValue && ((t.diffValue = 1), i !== e && (n[i] = t), i++),
					t.dependenciesState_ > r && (r = t.dependenciesState_));
			}
			for (n.length = i, e.newObserving_ = null, s = t.length; s--;) {
				let n = t[s];
				(0 === n.diffValue && tt(n, e), (n.diffValue = 0));
			}
			for (; i--;) {
				let t = n[i];
				1 === t.diffValue &&
					((t.diffValue = 0),
					(function (e, t) {
						var n;
						((null != (n = e.observers_) ? n : (e.observers_ = new Set())).add(t),
							e.lowestObserverState_ > t.dependenciesState_ &&
								(e.lowestObserverState_ = t.dependenciesState_));
					})(t, e));
			}
			0 !== r && ((e.dependenciesState_ = r), e.onBecomeStale_());
		})(e),
		r
	);
});
/** @line 1652 */
(function warnAboutDerivationWithoutDependencies(derivation) {
	if (!__MOBX_DEV__) {
		return;
	}
	if (derivation.observing_.length !== 0) {
		return;
	}
	if (
		typeof derivation.requiresObservable_ === "boolean"
			? derivation.requiresObservable_
			: globalState.reactionRequiresObservable
	) {
		console.warn(
			`[mobx] Derivation '${derivation.name_}' is created/updated without reading any observable value.`,
		);
	}
});
/** @line 1668 */
(function bindDependencies(derivation) {
	const prevObserving = derivation.observing_;
	const observing = (derivation.observing_ = derivation.newObserving_);
	let lowestNewObservingDerivationState = 0;
	let i0 = 0,
		l = derivation.unboundDepsCount_;
	for (let i = 0; i < l; i++) {
		const dep = observing[i];
		if (dep.diffValue === 0) {
			dep.diffValue = 1;
			if (i0 !== i) {
				observing[i0] = dep;
			}
			i0++;
		}
		if (dep.dependenciesState_ > lowestNewObservingDerivationState) {
			lowestNewObservingDerivationState = dep.dependenciesState_;
		}
	}
	observing.length = i0;
	derivation.newObserving_ = null;
	l = prevObserving.length;
	while (l--) {
		const dep = prevObserving[l];
		if (dep.diffValue === 0) {
			removeObserver(dep, derivation);
		}
		dep.diffValue = 0;
	}
	while (i0--) {
		const dep = observing[i0];
		if (dep.diffValue === 1) {
			dep.diffValue = 0;
			addObserver(dep, derivation);
		}
	}
	if (lowestNewObservingDerivationState !== 0) {
		derivation.dependenciesState_ = lowestNewObservingDerivationState;
		derivation.onBecomeStale_();
	}
});
/** @line 1668 */
(function zs(t) {
	let e = t.observing_,
		n = (t.observing_ = t.newObserving_),
		s = 0,
		i = 0,
		r = t.unboundDepsCount_;
	for (let o = 0; o < r; o++) {
		let l = n[o];
		(l.diffValue === 0 && ((l.diffValue = 1), i !== o && (n[i] = l), i++),
			l.dependenciesState_ > s && (s = l.dependenciesState_));
	}
	for (n.length = i, t.newObserving_ = null, r = e.length; r--;) {
		let o = e[r];
		(o.diffValue === 0 && un(o, t), (o.diffValue = 0));
	}
	for (; i--;) {
		let o = n[i];
		o.diffValue === 1 && ((o.diffValue = 0), Js(o, t));
	}
	s !== 0 && ((t.dependenciesState_ = s), t.onBecomeStale_());
});
/** @line 1723 */
(function clearObserving(derivation) {
	const obs = derivation.observing_;
	derivation.observing_ = [];
	let i = obs.length;
	while (i--) {
		removeObserver(obs[i], derivation);
	}
	derivation.dependenciesState_ = -1;
});
/** @line 1723 */
(function et(t) {
	let e = t.observing_;
	t.observing_ = [];
	let n = e.length;
	for (; n--;) un(e[n], t);
	t.dependenciesState_ = -1;
});
/** @line 1761 */
(function changeDependenciesStateTo0(derivation) {
	if (derivation.dependenciesState_ === 0) {
		return;
	}
	derivation.dependenciesState_ = 0;
	const obs = derivation.observing_;
	let i = obs.length;
	while (i--) {
		obs[i].lowestObserverState_ = 0;
	}
});
/** @line 1761 */
(function on(t) {
	if (t.dependenciesState_ === 0) return;
	t.dependenciesState_ = 0;
	let e = t.observing_,
		n = e.length;
	for (; n--;) e[n].lowestObserverState_ = 0;
});
/** @line 1761 */
(function e4(e) {
	if (0 === e.dependenciesState_) return;
	e.dependenciesState_ = 0;
	let t = e.observing_,
		n = t.length;
	for (; n--;) t[n].lowestObserverState_ = 0;
});
/** @line 1779 */
({
	method() {
		this.version = MOBX_GLOBALS_VERSION;
		this.UNCHANGED = {};
		this.trackingDerivation = null;
		this.trackingContext = null;
		this.runId = 0;
		this.mobxGuid = 0;
		this.inBatch = 0;
		this.pendingUnobservations = [];
		this.pendingReactions = [];
		this.isRunningReactions = false;
		this.isRunningUnobservations = false;
		this.allowStateChanges = false;
		this.allowStateReads = true;
		this.enforceActions = true;
		this.spyListeners = [];
		this.globalReactionErrorHandlers = [];
		this.computedRequiresReaction = false;
		this.reactionRequiresObservable = false;
		this.observableRequiresReaction = false;
		this.disableErrorBoundaries = false;
		this.suppressReactionErrors = false;
		this.safeDescriptors = true;
	},
});
/** @line 1779 */
({
	method() {
		((this.version = an),
			(this.UNCHANGED = {}),
			(this.trackingDerivation = null),
			(this.trackingContext = null),
			(this.runId = 0),
			(this.mobxGuid = 0),
			(this.inBatch = 0),
			(this.pendingUnobservations = []),
			(this.pendingReactions = []),
			(this.isRunningReactions = !1),
			(this.isRunningUnobservations = !1),
			(this.allowStateChanges = !1),
			(this.allowStateReads = !0),
			(this.enforceActions = !0),
			(this.spyListeners = []),
			(this.globalReactionErrorHandlers = []),
			(this.computedRequiresReaction = !1),
			(this.reactionRequiresObservable = !1),
			(this.observableRequiresReaction = !1),
			(this.disableErrorBoundaries = !1),
			(this.suppressReactionErrors = !1),
			(this.safeDescriptors = !0));
	},
});
/** @line 1894 */
(function () {
	let global = globalThis;
	if (global.__mobxInstanceCount > 0 && !global.__mobxGlobals) {
		canMergeGlobalState = false;
	}
	if (global.__mobxGlobals && global.__mobxGlobals.version !== MOBX_GLOBALS_VERSION) {
		canMergeGlobalState = false;
	}
	if (!canMergeGlobalState) {
		setTimeout(() => {
			if (!isolateCalled) {
				die(35);
			}
		}, 1);
		return new MobXGlobals();
	} else if (global.__mobxGlobals) {
		global.__mobxInstanceCount += 1;
		if (!global.__mobxGlobals.UNCHANGED) {
			global.__mobxGlobals.UNCHANGED = {};
		}
		return global.__mobxGlobals;
	} else {
		global.__mobxInstanceCount = 1;
		return (global.__mobxGlobals = /* @__PURE__ */ new MobXGlobals());
	}
});
/** @line 1894 */
(function () {
	let t = globalThis;
	return (
		t.__mobxInstanceCount > 0 && !t.__mobxGlobals && ($e = !1),
		t.__mobxGlobals && t.__mobxGlobals.version !== an && ($e = !1),
		$e
			? t.__mobxGlobals
				? ((t.__mobxInstanceCount += 1),
					t.__mobxGlobals.UNCHANGED || (t.__mobxGlobals.UNCHANGED = {}),
					t.__mobxGlobals)
				: ((t.__mobxInstanceCount = 1), (t.__mobxGlobals = new de()))
			: (setTimeout(() => {
					ln || h(35);
				}, 1),
				new de())
	);
});
/** @line 1922 */
(function isolateGlobalState() {
	if (
		globalState.pendingReactions.length ||
		globalState.inBatch ||
		globalState.isRunningReactions
	) {
		die(36);
	}
	isolateCalled = true;
	if (canMergeGlobalState) {
		let global = globalThis;
		if (--global.__mobxInstanceCount === 0) {
			global.__mobxGlobals = void 0;
		}
		globalState = new MobXGlobals();
	}
});
/** @line 1922 */
(function Fs() {
	if (((a.pendingReactions.length || a.inBatch || a.isRunningReactions) && h(36), (ln = !0), $e)) {
		let t = globalThis;
		(--t.__mobxInstanceCount === 0 && (t.__mobxGlobals = void 0), (a = new de()));
	}
});
/** @line 1942 */
(function resetGlobalState() {
	const defaultGlobals = new MobXGlobals();
	for (let key in defaultGlobals) {
		if (persistentKeys.indexOf(key) === -1) {
			globalState[key] = defaultGlobals[key];
		}
	}
	globalState.allowStateChanges = !globalState.enforceActions;
});
/** @line 1942 */
(function Gs() {
	let t = new de();
	for (let e in t) ks.indexOf(e) === -1 && (a[e] = t[e]);
	a.allowStateChanges = !a.enforceActions;
});
/** @line 1942 */
(function te() {
	let e = new e6();
	for (let t in e) -1 === e3.indexOf(t) && (e5[t] = e[t]);
	e5.allowStateChanges = !e5.enforceActions;
});
/** @line 1976 */
(function addObserver(observable2, node) {
	var _observable$observers2;
	((_observable$observers2 = observable2.observers_) != null
		? _observable$observers2
		: (observable2.observers_ = /* @__PURE__ */ new Set())
	).add(node);
	if (observable2.lowestObserverState_ > node.dependenciesState_) {
		observable2.lowestObserverState_ = node.dependenciesState_;
	}
});
/** @line 1976 */
(function Js(t, e) {
	var n;
	(((n = t.observers_) != null ? n : (t.observers_ = new Set())).add(e),
		t.lowestObserverState_ > e.dependenciesState_ &&
			(t.lowestObserverState_ = e.dependenciesState_));
});
/** @line 1985 */
(function removeObserver(observable2, node) {
	const observers = observable2.observers_;
	if (!observers) {
		return;
	}
	observers.delete(node);
	if (observers.size === 0) {
		queueForUnobservation(observable2);
	}
});
/** @line 2016 */
(function endBatch() {
	if (--globalState.inBatch === 0) {
		runReactions();
		if (!globalState.isRunningUnobservations && globalState.pendingUnobservations.length > 0) {
			runPendingUnobservations();
		}
	}
});
/** @line 2016 */
(function ti() {
	0 == --e5.inBatch &&
		(tc(),
		!e5.isRunningUnobservations &&
			e5.pendingUnobservations.length > 0 &&
			(function () {
				e5.isRunningUnobservations = !0;
				try {
					let e = e5.pendingUnobservations;
					for (let t = 0; t < e.length; t++) {
						let n = e[t];
						((n.isPendingUnobservation = !1),
							(!n.observers_ || 0 === n.observers_.size) &&
								((n.observers_ = null),
								n.isBeingObserved && ((n.isBeingObserved = !1), n.onBUO()),
								n instanceof eq && n.suspend_()));
					}
					e5.pendingUnobservations = [];
				} finally {
					e5.isRunningUnobservations = !1;
				}
			})());
});
/** @line 2032 */
(function runPendingUnobservations() {
	globalState.isRunningUnobservations = true;
	try {
		const list = globalState.pendingUnobservations;
		for (let i = 0; i < list.length; i++) {
			const observable2 = list[i];
			observable2.isPendingUnobservation = false;
			if (!observable2.observers_ || observable2.observers_.size === 0) {
				observable2.observers_ = null;
				if (observable2.isBeingObserved) {
					observable2.isBeingObserved = false;
					observable2.onBUO();
				}
				if (observable2 instanceof ComputedValue) {
					observable2.suspend_();
				}
			}
		}
		globalState.pendingUnobservations = [];
	} finally {
		globalState.isRunningUnobservations = false;
	}
});
/** @line 2032 */
(function Ys() {
	a.isRunningUnobservations = !0;
	try {
		let t = a.pendingUnobservations;
		for (let e = 0; e < t.length; e++) {
			let n = t[e];
			((n.isPendingUnobservation = !1),
				(!n.observers_ || n.observers_.size === 0) &&
					((n.observers_ = null),
					n.isBeingObserved && ((n.isBeingObserved = !1), n.onBUO()),
					n instanceof z && n.suspend_()));
		}
		a.pendingUnobservations = [];
	} finally {
		a.isRunningUnobservations = !1;
	}
});
/** @line 2069 */
(function markObserved(observable2) {
	var _observable$observing;
	if (observable2.isBeingObserved) {
		return;
	}
	observable2.isBeingObserved = true;
	observable2.onBO();
	(_observable$observing = observable2.observing_) == null ||
		_observable$observing.forEach(markObserved);
});
/** @line 2069 */
(function _n(t) {
	var e;
	t.isBeingObserved ||
		((t.isBeingObserved = !0), t.onBO(), (e = t.observing_) == null || e.forEach(_n));
});
/** @line 2069 */
(function ts(e) {
	var t;
	e.isBeingObserved ||
		((e.isBeingObserved = !0), e.onBO(), null == (t = e.observing_) || t.forEach(ts));
});
/** @line 2080 */
(function reportObserved(observable2) {
	checkIfStateReadsAreAllowed(observable2);
	const derivation = globalState.trackingDerivation;
	if (derivation !== null) {
		if (derivation.runId_ !== observable2.lastAccessedBy_) {
			observable2.lastAccessedBy_ = derivation.runId_;
			derivation.newObserving_[derivation.unboundDepsCount_++] = observable2;
			if (!observable2.isBeingObserved && globalState.trackingContext) {
				observable2.isBeingObserved = true;
				observable2.onBO();
			}
		}
		return observable2.isBeingObserved;
	} else if (
		(!observable2.observers_ || observable2.observers_.size === 0) &&
		globalState.inBatch > 0
	) {
		queueForUnobservation(observable2);
	}
	return false;
});
/** @line 2080 */
(function fn(t) {
	let e = a.trackingDerivation;
	return e !== null
		? (e.runId_ !== t.lastAccessedBy_ &&
				((t.lastAccessedBy_ = e.runId_),
				(e.newObserving_[e.unboundDepsCount_++] = t),
				!t.isBeingObserved && a.trackingContext && ((t.isBeingObserved = !0), t.onBO())),
			t.isBeingObserved)
		: ((!t.observers_ || t.observers_.size === 0) && a.inBatch > 0 && cn(t), !1);
});
/** @line 2080 */
(function ta(e) {
	let t = e5.trackingDerivation;
	return null !== t
		? (t.runId_ !== e.lastAccessedBy_ &&
				((e.lastAccessedBy_ = t.runId_),
				(t.newObserving_[t.unboundDepsCount_++] = e),
				!e.isBeingObserved && e5.trackingContext && ((e.isBeingObserved = !0), e.onBO())),
			e.isBeingObserved)
		: ((!e.observers_ || 0 === e.observers_.size) && e5.inBatch > 0 && tn(e), !1);
});
/** @line 2125 */
(function propagateChanged(observable2) {
	var _observable$observers3;
	if (observable2.lowestObserverState_ === 2) {
		return;
	}
	observable2.lowestObserverState_ = 2;
	(_observable$observers3 = observable2.observers_) == null ||
		_observable$observers3.forEach((d) => {
			if (d.dependenciesState_ === 0) {
				d.onBecomeStale_();
			}
			d.dependenciesState_ = 2;
		});
});
/** @line 2125 */
(function dn(t) {
	var e;
	t.lowestObserverState_ !== 2 &&
		((t.lowestObserverState_ = 2),
		(e = t.observers_) == null ||
			e.forEach((n) => {
				(n.dependenciesState_ === 0 && n.onBecomeStale_(), (n.dependenciesState_ = 2));
			}));
});
/** @line 2125 */
(function to(e) {
	var t;
	2 !== e.lowestObserverState_ &&
		((e.lowestObserverState_ = 2),
		null == (t = e.observers_) ||
			t.forEach((e) => {
				(0 === e.dependenciesState_ && e.onBecomeStale_(), (e.dependenciesState_ = 2));
			}));
});
/** @line 2142 */
(function propagateChangeConfirmed(observable2) {
	var _observable$observers4;
	if (observable2.lowestObserverState_ === 2) {
		return;
	}
	observable2.lowestObserverState_ = 2;
	(_observable$observers4 = observable2.observers_) == null ||
		_observable$observers4.forEach((d) => {
			if (d.dependenciesState_ === 1) {
				d.dependenciesState_ = 2;
			} else if (d.dependenciesState_ === 0) {
				observable2.lowestObserverState_ = 0;
			}
		});
});
/** @line 2142 */
(function Zs(t) {
	var e;
	t.lowestObserverState_ !== 2 &&
		((t.lowestObserverState_ = 2),
		(e = t.observers_) == null ||
			e.forEach((n) => {
				n.dependenciesState_ === 1
					? (n.dependenciesState_ = 2)
					: n.dependenciesState_ === 0 && (t.lowestObserverState_ = 0);
			}));
});
/** @line 2160 */
(function propagateMaybeChanged(observable2) {
	var _observable$observers5;
	if (observable2.lowestObserverState_ !== 0) {
		return;
	}
	observable2.lowestObserverState_ = 1;
	(_observable$observers5 = observable2.observers_) == null ||
		_observable$observers5.forEach((d) => {
			if (d.dependenciesState_ === 0) {
				d.dependenciesState_ = 1;
				d.onBecomeStale_();
			}
		});
});
/** @line 2160 */
(function Qs(t) {
	var e;
	t.lowestObserverState_ === 0 &&
		((t.lowestObserverState_ = 1),
		(e = t.observers_) == null ||
			e.forEach((n) => {
				n.dependenciesState_ === 0 && ((n.dependenciesState_ = 1), n.onBecomeStale_());
			}));
});
/** @line 2177 */
({
	method(
		name_ = __MOBX_DEV__ ? "Reaction@" + getNextId() : "Reaction",
		onInvalidate_,
		errorHandler_,
		requiresObservable_,
	) {
		this.name_ = void 0;
		this.onInvalidate_ = void 0;
		this.errorHandler_ = void 0;
		this.requiresObservable_ = void 0;
		this.observing_ = [];
		this.newObserving_ = [];
		this.dependenciesState_ = -1;
		this.runId_ = 0;
		this.unboundDepsCount_ = 0;
		this.flags_ = 0;
		this.removeAbortListener_ = void 0;
		this.name_ = name_;
		this.onInvalidate_ = onInvalidate_;
		this.errorHandler_ = errorHandler_;
		this.requiresObservable_ = requiresObservable_;
	},
});
/** @line 2177 */
({
	method(e = "Reaction", n, s, i) {
		((this.name_ = void 0),
			(this.onInvalidate_ = void 0),
			(this.errorHandler_ = void 0),
			(this.requiresObservable_ = void 0),
			(this.observing_ = []),
			(this.newObserving_ = []),
			(this.dependenciesState_ = -1),
			(this.runId_ = 0),
			(this.unboundDepsCount_ = 0),
			(this.flags_ = 0),
			(this.removeAbortListener_ = void 0),
			(this.name_ = e),
			(this.onInvalidate_ = n),
			(this.errorHandler_ = s),
			(this.requiresObservable_ = i));
	},
});
/** @line 2238 */
({
	method() {
		if (!this.isDisposed) {
			startBatch();
			this.isScheduled = false;
			const prev = globalState.trackingContext;
			globalState.trackingContext = this;
			if (shouldCompute(this)) {
				this.isTrackPending = true;
				try {
					this.onInvalidate_();
					if (__MOBX_DEV__ && this.isTrackPending && isSpyEnabled()) {
						spyReport({
							name: this.name_,
							type: "scheduled-reaction",
						});
					}
				} catch (e) {
					this.reportExceptionInDerivation_(e);
				}
			}
			globalState.trackingContext = prev;
			endBatch();
		}
	},
});
/** @line 2238 */
({
	method() {
		if (!this.isDisposed) {
			(E(), (this.isScheduled = !1));
			let e = a.trackingContext;
			if (((a.trackingContext = this), Qe(this))) {
				this.isTrackPending = !0;
				try {
					this.onInvalidate_();
				} catch (n) {
					this.reportExceptionInDerivation_(n);
				}
			}
			((a.trackingContext = e), S());
		}
	},
});
/** @line 2263 */
({
	method(fn) {
		if (this.isDisposed) {
			return;
		}
		startBatch();
		const notify = __MOBX_DEV__ && isSpyEnabled();
		let startTime;
		if (__MOBX_DEV__ && notify) {
			startTime = Date.now();
			spyReportStart({
				name: this.name_,
				type: "reaction",
			});
		}
		this.isRunning = true;
		const prevReaction = globalState.trackingContext;
		globalState.trackingContext = this;
		const result = trackDerivedFunction(this, fn, void 0);
		globalState.trackingContext = prevReaction;
		this.isRunning = false;
		this.isTrackPending = false;
		if (this.isDisposed) {
			clearObserving(this);
		}
		if (isCaughtException(result)) {
			this.reportExceptionInDerivation_(result.cause);
		}
		if (__MOBX_DEV__ && notify) {
			spyReportEnd({
				time: Date.now() - startTime,
			});
		}
		endBatch();
	},
});
/** @line 2263 */
({
	method(e) {
		if (this.isDisposed) return;
		E();
		let n = !1,
			s;
		this.isRunning = !0;
		let i = a.trackingContext;
		a.trackingContext = this;
		let r = rn(this, e, void 0);
		((a.trackingContext = i),
			(this.isRunning = !1),
			(this.isTrackPending = !1),
			this.isDisposed && et(this),
			Re(r) && this.reportExceptionInDerivation_(r.cause),
			S());
	},
});
/** @line 2263 */
({
	method(e) {
		if (this.isDisposed) return;
		tr();
		this.isRunning = !0;
		let t = e5.trackingContext;
		e5.trackingContext = this;
		let n = eJ(this, e, void 0);
		((e5.trackingContext = t),
			(this.isRunning = !1),
			(this.isTrackPending = !1),
			this.isDisposed && eQ(this),
			eW(n) && this.reportExceptionInDerivation_(n.cause),
			ti());
	},
});
/** @line 2299 */
({
	method(error) {
		if (this.errorHandler_) {
			this.errorHandler_(error, this);
			return;
		}
		if (globalState.disableErrorBoundaries) {
			throw error;
		}
		const message = __MOBX_DEV__
			? `[mobx] Encountered an uncaught exception that was thrown by a reaction or observer component, in: '${this}'`
			: `[mobx] uncaught error in '${this}'`;
		if (!globalState.suppressReactionErrors) {
			console.error(message, error);
		} else if (__MOBX_DEV__) {
			console.warn(
				`[mobx] (error in reaction '${this.name_}' suppressed, fix error of causing action below)`,
			);
		}
		if (__MOBX_DEV__ && isSpyEnabled()) {
			spyReport({
				type: "error",
				name: this.name_,
				message,
				error: "" + error,
			});
		}
		globalState.globalReactionErrorHandlers.forEach((f) => f(error, this));
	},
});
/** @line 2299 */
({
	method(e) {
		if (this.errorHandler_) {
			this.errorHandler_(e, this);
			return;
		}
		if (a.disableErrorBoundaries) throw e;
		let n = `[mobx] uncaught error in '${this}'`;
		(a.suppressReactionErrors || console.error(n, e),
			a.globalReactionErrorHandlers.forEach((s) => s(e, this)));
	},
});
/** @line 2299 */
({
	method(e) {
		if (this.errorHandler_) return void this.errorHandler_(e, this);
		if (e5.disableErrorBoundaries) throw e;
		let t = `[mobx] uncaught error in '${this}'`;
		(e5.suppressReactionErrors || console.error(t, e),
			e5.globalReactionErrorHandlers.forEach((t) => t(e, this)));
	},
});
/** @line 2324 */
({
	method() {
		if (!this.isDisposed) {
			var _this$removeAbortList;
			this.isDisposed = true;
			(_this$removeAbortList = this.removeAbortListener_) == null ||
				_this$removeAbortList.call(this);
			if (!this.isRunning) {
				startBatch();
				clearObserving(this);
				endBatch();
			}
		}
	},
});
/** @line 2324 */
({
	method() {
		if (!this.isDisposed) {
			var e;
			((this.isDisposed = !0),
				(e = this.removeAbortListener_) == null || e.call(this),
				this.isRunning || (E(), et(this), S()));
		}
	},
});
/** @line 2324 */
({
	method() {
		if (!this.isDisposed) {
			var e;
			((this.isDisposed = !0),
				null == (e = this.removeAbortListener_) || e.call(this),
				this.isRunning || (tr(), eQ(this), ti()));
		}
	},
});
/** @line 2338 */
({
	method(abortSignal) {
		const dispose = () => this.dispose();
		if (abortSignal != null && abortSignal.aborted) {
			this.dispose();
		} else if (abortSignal != null && abortSignal.addEventListener && !this.isDisposed) {
			abortSignal.addEventListener("abort", dispose);
			this.removeAbortListener_ = () =>
				abortSignal.removeEventListener == null
					? void 0
					: abortSignal.removeEventListener("abort", dispose);
		}
		dispose[$mobx] = this;
		if ("dispose" in Symbol && typeof Symbol.dispose === "symbol") {
			dispose[Symbol.dispose] = dispose;
		}
		return dispose;
	},
});
/** @line 2338 */
({
	method(e) {
		let n = () => this.dispose();
		return (
			e != null && e.aborted
				? this.dispose()
				: e != null &&
					e.addEventListener &&
					!this.isDisposed &&
					(e.addEventListener("abort", n),
					(this.removeAbortListener_ = () =>
						e.removeEventListener == null ? void 0 : e.removeEventListener("abort", n))),
			(n[f] = this),
			"dispose" in Symbol && typeof Symbol.dispose == "symbol" && (n[Symbol.dispose] = n),
			n
		);
	},
});
/** @line 2338 */
({
	method(e) {
		let t = () => this.dispose();
		return (
			null != e && e.aborted
				? this.dispose()
				: null != e &&
					e.addEventListener &&
					!this.isDisposed &&
					(e.addEventListener("abort", t),
					(this.removeAbortListener_ = () =>
						null == e.removeEventListener ? void 0 : e.removeEventListener("abort", t))),
			(t[N] = this),
			"dispose" in Symbol && "symbol" == typeof Symbol.dispose && (t[Symbol.dispose] = t),
			t
		);
	},
});
/** @line 2357 */
(function onReactionError(handler) {
	globalState.globalReactionErrorHandlers.push(handler);
	return () => {
		const idx = globalState.globalReactionErrorHandlers.indexOf(handler);
		if (idx >= 0) {
			globalState.globalReactionErrorHandlers.splice(idx, 1);
		}
	};
});
/** @line 2357 */
(function ei(t) {
	return (
		a.globalReactionErrorHandlers.push(t),
		() => {
			let e = a.globalReactionErrorHandlers.indexOf(t);
			e >= 0 && a.globalReactionErrorHandlers.splice(e, 1);
		}
	);
});
/** @line 2380 */
(function runReactionsHelper() {
	globalState.isRunningReactions = true;
	const allReactions = globalState.pendingReactions;
	let iterations = 0;
	while (allReactions.length > 0) {
		if (++iterations === MAX_REACTION_ITERATIONS) {
			console.error(
				__MOBX_DEV__
					? `Reaction doesn't converge to a stable state after ${MAX_REACTION_ITERATIONS} iterations. Probably there is a cycle in the reactive function: ${allReactions[0]}`
					: `[mobx] cycle in reaction: ${allReactions[0]}`,
			);
			allReactions.splice(0);
		}
		let remainingReactions = allReactions.splice(0);
		for (let i = 0, l = remainingReactions.length; i < l; i++) {
			remainingReactions[i].runReaction_();
		}
	}
	globalState.isRunningReactions = false;
});
/** @line 2380 */
(function ni() {
	a.isRunningReactions = !0;
	let t = a.pendingReactions,
		e = 0;
	for (; t.length > 0;) {
		++e === ti && (console.error(`[mobx] cycle in reaction: ${t[0]}`), t.splice(0));
		let n = t.splice(0);
		for (let s = 0, i = n.length; s < i; s++) n[s].runReaction_();
	}
	a.isRunningReactions = !1;
});
/** @line 2380 */
(function td() {
	e5.isRunningReactions = !0;
	let e = e5.pendingReactions,
		t = 0;
	for (; e.length > 0;) {
		100 == ++t && (console.error(`[mobx] cycle in reaction: ${e[0]}`), e.splice(0));
		let n = e.splice(0);
		for (let e = 0, t = n.length; e < t; e++) n[e].runReaction_();
	}
	e5.isRunningReactions = !1;
});
/** @line 2408 */
(function spyReport(event) {
	if (!__MOBX_DEV__) {
		return;
	}
	if (!globalState.spyListeners.length) {
		return;
	}
	const listeners = globalState.spyListeners;
	for (let i = 0, l = listeners.length; i < l; i++) {
		listeners[i](event);
	}
});
/** @line 2433 */
(function spyReportEnd(change) {
	if (!__MOBX_DEV__) {
		return;
	}
	if (change) {
		spyReport(
			assign({}, change, {
				type: "report-end",
				spyReportEnd: true,
			}),
		);
	} else {
		spyReport(END_EVENT);
	}
});
/** @line 2446 */
(function spy(listener) {
	if (!__MOBX_DEV__) {
		console.warn(`[mobx.spy] Is a no-op in production builds`);
		return function () {};
	} else {
		globalState.spyListeners.push(listener);
		return once(() => {
			globalState.spyListeners = globalState.spyListeners.filter((l) => l !== listener);
		});
	}
});
/** @line 2477 */
(function createActionFactory(autoAction2) {
	const res = function action2(arg1, arg2) {
		if (arg2 && typeof arg2.kind === "string") {
			return decorateAction20223_(
				autoAction2 ? autoActionAnnotation : actionAnnotation,
				arg1,
				arg2,
			);
		}
		if (isFunction(arg1)) {
			return createAction(arg1.name || DEFAULT_ACTION_NAME, arg1, autoAction2);
		}
		if (isFunction(arg2)) {
			return createAction(arg1, arg2, autoAction2);
		}
		if (isStringish(arg1)) {
			return createActionDecoratorAnnotation(
				createActionAnnotation(autoAction2 ? AUTOACTION : ACTION, {
					name: arg1,
					autoAction: autoAction2,
				}),
			);
		}
		if (__MOBX_DEV__) {
			die("Invalid arguments for `action`");
		}
	};
	return res;
});
/** @line 2477 */
(function mn(t) {
	return function (s, i) {
		if (i && typeof i.kind == "string") return Kt(t ? yn : vn, s, i);
		if (P(s)) return Y(s.name || gn, s, t);
		if (P(i)) return Y(s, i, t);
		if (Ze(s)) return pt(De(t ? bn : pn, { name: s, autoAction: t }));
	};
});
/** @line 2477 */
(function tw(e) {
	return function (t, n) {
		return n && "string" == typeof n.kind
			? J(e ? tm : tg, t, n)
			: O(t)
				? eN(t.name || tp, t, e)
				: O(n)
					? eN(t, n, e)
					: w(t)
						? eb($(e ? tb : tv, { name: t, autoAction: e }), J)
						: void 0;
	};
});
/** @line 2478 */
(function action2(arg1, arg2) {
	if (arg2 && typeof arg2.kind === "string") {
		return decorateAction20223_(autoAction2 ? autoActionAnnotation : actionAnnotation, arg1, arg2);
	}
	if (isFunction(arg1)) {
		return createAction(arg1.name || DEFAULT_ACTION_NAME, arg1, autoAction2);
	}
	if (isFunction(arg2)) {
		return createAction(arg1, arg2, autoAction2);
	}
	if (isStringish(arg1)) {
		return createActionDecoratorAnnotation(
			createActionAnnotation(autoAction2 ? AUTOACTION : ACTION, {
				name: arg1,
				autoAction: autoAction2,
			}),
		);
	}
	if (__MOBX_DEV__) {
		die("Invalid arguments for `action`");
	}
});
/** @line 2478 */
(function (s, i) {
	if (i && typeof i.kind == "string") return Kt(t ? yn : vn, s, i);
	if (P(s)) return Y(s.name || gn, s, t);
	if (P(i)) return Y(s, i, t);
	if (Ze(s)) return pt(De(t ? bn : pn, { name: s, autoAction: t }));
});
/** @line 2478 */
(function (t, n) {
	return n && "string" == typeof n.kind
		? J(e ? tm : tg, t, n)
		: O(t)
			? eN(t.name || tp, t, e)
			: O(n)
				? eN(t, n, e)
				: w(t)
					? eb($(e ? tb : tv, { name: t, autoAction: e }), J)
					: void 0;
});
/** @line 2522 */
(function autorun(view, opts = EMPTY_OBJECT) {
	var _opts$name, _opts$signal;
	if (__MOBX_DEV__) {
		if (!isFunction(view)) {
			die("Autorun expects a function as first argument");
		}
		if (isAction(view)) {
			die("Autorun does not accept actions since actions are untrackable");
		}
	}
	const name =
		(_opts$name = opts == null ? void 0 : opts.name) != null
			? _opts$name
			: __MOBX_DEV__
				? view.name || "Autorun@" + getNextId()
				: "Autorun";
	const runSync = !opts.scheduler && !opts.delay;
	let reaction2;
	if (runSync) {
		reaction2 = new Reaction(
			name,
			function () {
				this.track(reactionRunner);
			},
			opts.onError,
			opts.requiresObservable,
		);
	} else {
		const scheduler = createSchedulerFromOptions(opts);
		let isScheduled = false;
		reaction2 = new Reaction(
			name,
			() => {
				if (!isScheduled) {
					isScheduled = true;
					scheduler(() => {
						isScheduled = false;
						if (!reaction2.isDisposed) {
							reaction2.track(reactionRunner);
						}
					});
				}
			},
			opts.onError,
			opts.requiresObservable,
		);
	}
	function reactionRunner() {
		view(reaction2);
	}
	if (!(opts != null && (_opts$signal = opts.signal) != null && _opts$signal.aborted)) {
		reaction2.schedule_();
	}
	return reaction2.getDisposer_(opts == null ? void 0 : opts.signal);
});
/** @line 2522 */
(function bt(t, e = ot) {
	var n, s;
	let i = (n = e?.name) != null ? n : "Autorun",
		r = !e.scheduler && !e.delay,
		o;
	if (r)
		o = new ie(
			i,
			function () {
				this.track(l);
			},
			e.onError,
			e.requiresObservable,
		);
	else {
		let c = En(e),
			u = !1;
		o = new ie(
			i,
			() => {
				u ||
					((u = !0),
					c(() => {
						((u = !1), o.isDisposed || o.track(l));
					}));
			},
			e.onError,
			e.requiresObservable,
		);
	}
	function l() {
		t(o);
	}
	return (
		(e != null && (s = e.signal) != null && s.aborted) || o.schedule_(), o.getDisposer_(e?.signal)
	);
});
/** @line 2522 */
(function tC(e, t = p) {
	var n, r;
	let i,
		s = null != (n = null == t ? void 0 : t.name) ? n : "Autorun";
	if (t.scheduler || t.delay) {
		let e = tV(t),
			n = !1;
		i = new tl(
			s,
			() => {
				n ||
					((n = !0),
					e(() => {
						((n = !1), i.isDisposed || i.track(a));
					}));
			},
			t.onError,
			t.requiresObservable,
		);
	} else
		i = new tl(
			s,
			function () {
				this.track(a);
			},
			t.onError,
			t.requiresObservable,
		);
	function a() {
		e(i);
	}
	return (
		(null != t && null != (r = t.signal) && r.aborted) || i.schedule_(),
		i.getDisposer_(null == t ? void 0 : t.signal)
	);
});
/** @line 2544 */
() => {
	if (!isScheduled) {
		isScheduled = true;
		scheduler(() => {
			isScheduled = false;
			if (!reaction2.isDisposed) {
				reaction2.track(reactionRunner);
			}
		});
	}
};
/** @line 2544 */
() => {
	u ||
		((u = !0),
		c(() => {
			((u = !1), o.isDisposed || o.track(l));
		}));
};
/** @line 2568 */
(function reaction(expression, effect, opts = EMPTY_OBJECT) {
	var _opts$name2, _opts$signal2;
	if (__MOBX_DEV__) {
		if (!isFunction(expression) || !isFunction(effect)) {
			die("First and second argument to reaction should be functions");
		}
		if (!isPlainObject(opts)) {
			die("Third argument of reactions should be an object");
		}
	}
	const name =
		(_opts$name2 = opts.name) != null
			? _opts$name2
			: __MOBX_DEV__
				? "Reaction@" + getNextId()
				: "Reaction";
	const effectAction = action(name, opts.onError ? wrapErrorHandler(opts.onError, effect) : effect);
	const runSync = !opts.scheduler && !opts.delay;
	const scheduler = createSchedulerFromOptions(opts);
	let firstTime = true;
	let isScheduled = false;
	let value;
	const equals = opts.equals || compareDefault;
	const r = new Reaction(
		name,
		() => {
			if (firstTime || runSync) {
				reactionRunner();
			} else if (!isScheduled) {
				isScheduled = true;
				scheduler(reactionRunner);
			}
		},
		opts.onError,
		opts.requiresObservable,
	);
	function reactionRunner() {
		isScheduled = false;
		if (r.isDisposed) {
			return;
		}
		let changed = false;
		const oldValue = value;
		r.track(() => {
			const nextValue = allowStateChanges(false, () => expression(r));
			changed = firstTime || !equals(value, nextValue);
			value = nextValue;
		});
		if (firstTime && opts.fireImmediately) {
			effectAction(value, oldValue, r);
		} else if (!firstTime && changed) {
			effectAction(value, oldValue, r);
		}
		firstTime = false;
	}
	if (!(opts != null && (_opts$signal2 = opts.signal) != null && _opts$signal2.aborted)) {
		r.schedule_();
	}
	return r.getDisposer_(opts == null ? void 0 : opts.signal);
});
/** @line 2568 */
(function fi(t, e, n = ot) {
	var s, i;
	let r = (s = n.name) != null ? s : "Reaction",
		o = te(r, n.onError ? di(n.onError, e) : e),
		l = !n.scheduler && !n.delay,
		c = En(n),
		u = !0,
		_ = !1,
		d,
		p = n.equals || Ie,
		y = new ie(
			r,
			() => {
				u || l ? we() : _ || ((_ = !0), c(we));
			},
			n.onError,
			n.requiresObservable,
		);
	function we() {
		if (((_ = !1), y.isDisposed)) return;
		let H = !1,
			N = d;
		(y.track(() => {
			let qe = ft(!1, () => t(y));
			((H = u || !p(d, qe)), (d = qe));
		}),
			((u && n.fireImmediately) || (!u && H)) && o(d, N, y),
			(u = !1));
	}
	return (
		(n != null && (i = n.signal) != null && i.aborted) || y.schedule_(), y.getDisposer_(n?.signal)
	);
});
/** @line 2568 */
(function tB(e, t, n = p) {
	var r, i, s, a;
	let o,
		l = null != (r = n.name) ? r : "Reaction",
		u = tS(
			l,
			n.onError
				? ((s = n.onError),
					(a = t),
					function () {
						try {
							return a.apply(this, arguments);
						} catch (e) {
							s.call(this, e);
						}
					})
				: t,
		),
		h = !n.scheduler && !n.delay,
		c = tV(n),
		d = !0,
		_ = !1,
		f = n.equals || q,
		v = new tl(
			l,
			() => {
				d || h ? b() : _ || ((_ = !0), c(b));
			},
			n.onError,
			n.requiresObservable,
		);
	function b() {
		if (((_ = !1), v.isDisposed)) return;
		let t = !1,
			r = o;
		(v.track(() => {
			let n = eI(!1, () => e(v));
			((t = d || !f(o, n)), (o = n));
		}),
			d && n.fireImmediately ? u(o, r, v) : !d && t && u(o, r, v),
			(d = !1));
	}
	return (
		(null != n && null != (i = n.signal) && i.aborted) || v.schedule_(),
		v.getDisposer_(null == n ? void 0 : n.signal)
	);
});
/** @line 2594 */
(function reactionRunner() {
	isScheduled = false;
	if (r.isDisposed) {
		return;
	}
	let changed = false;
	const oldValue = value;
	r.track(() => {
		const nextValue = allowStateChanges(false, () => expression(r));
		changed = firstTime || !equals(value, nextValue);
		value = nextValue;
	});
	if (firstTime && opts.fireImmediately) {
		effectAction(value, oldValue, r);
	} else if (!firstTime && changed) {
		effectAction(value, oldValue, r);
	}
	firstTime = false;
});
/** @line 2594 */
(function we() {
	if (((_ = !1), y.isDisposed)) return;
	let H = !1,
		N = d;
	(y.track(() => {
		let qe = ft(!1, () => t(y));
		((H = u || !p(d, qe)), (d = qe));
	}),
		((u && n.fireImmediately) || (!u && H)) && o(d, N, y),
		(u = !1));
});
/** @line 2594 */
(function b() {
	if (((_ = !1), v.isDisposed)) return;
	let t = !1,
		r = o;
	(v.track(() => {
		let n = eI(!1, () => e(v));
		((t = d || !f(o, n)), (o = n));
	}),
		d && n.fireImmediately ? u(o, r, v) : !d && t && u(o, r, v),
		(d = !1));
});
/** @line 2601 */
() => {
	const nextValue = allowStateChanges(false, () => expression(r));
	changed = firstTime || !equals(value, nextValue);
	value = nextValue;
};
/** @line 2601 */
() => {
	let qe = ft(!1, () => t(y));
	((H = u || !p(d, qe)), (d = qe));
};
/** @line 2636 */
(function interceptHook(hook, thing, arg2, arg3) {
	const atom = typeof arg3 === "function" ? getAtom(thing, arg2) : getAtom(thing);
	const cb = isFunction(arg3) ? arg3 : arg2;
	const listenersKey = `${hook}L`;
	if (atom[listenersKey]) {
		atom[listenersKey].add(cb);
	} else {
		atom[listenersKey] = /* @__PURE__ */ new Set([cb]);
	}
	return function () {
		const hookListeners = atom[listenersKey];
		if (hookListeners) {
			hookListeners.delete(cb);
			if (hookListeners.size === 0) {
				delete atom[listenersKey];
			}
		}
	};
});
/** @line 2636 */
(function Sn(t, e, n, s) {
	let i = typeof s == "function" ? U(e, n) : U(e),
		r = P(s) ? s : n,
		o = `${t}L`;
	return (
		i[o] ? i[o].add(r) : (i[o] = new Set([r])),
		function () {
			let l = i[o];
			l && (l.delete(r), l.size === 0 && delete i[o]);
		}
	);
});
/** @line 2636 */
(function tL(e, t, n, r) {
	let i = "function" == typeof r ? nX(t, n) : nX(t),
		s = O(r) ? r : n,
		a = `${e}L`;
	return (
		i[a] ? i[a].add(s) : (i[a] = new Set([s])),
		function () {
			let e = i[a];
			e && (e.delete(s), 0 === e.size && delete i[a]);
		}
	);
});
/** @line 2645 */
(function () {
	const hookListeners = atom[listenersKey];
	if (hookListeners) {
		hookListeners.delete(cb);
		if (hookListeners.size === 0) {
			delete atom[listenersKey];
		}
	}
});
/** @line 2645 */
(function () {
	let l = i[o];
	l && (l.delete(r), l.size === 0 && delete i[o]);
});
/** @line 2645 */
(function () {
	let e = i[a];
	e && (e.delete(s), 0 === e.size && delete i[a]);
});
/** @line 2658 */
(function configure(options) {
	if (options.isolateGlobalState === true) {
		isolateGlobalState();
	}
	const { enforceActions } = options;
	if (enforceActions !== void 0) {
		const ea = enforceActions === ALWAYS ? ALWAYS : enforceActions === OBSERVED;
		globalState.enforceActions = ea;
		globalState.allowStateChanges = ea === true || ea === ALWAYS ? false : true;
	}
	[
		"computedRequiresReaction",
		"reactionRequiresObservable",
		"observableRequiresReaction",
		"disableErrorBoundaries",
		"safeDescriptors",
	].forEach((key) => {
		if (key in options) {
			globalState[key] = !!options[key];
		}
	});
	globalState.allowStateReads = !globalState.observableRequiresReaction;
	if (__MOBX_DEV__ && globalState.disableErrorBoundaries === true) {
		console.warn(
			"WARNING: Debug feature only. MobX will NOT recover from errors when `disableErrorBoundaries` is enabled.",
		);
	}
	if (options.reactionScheduler) {
		setReactionScheduler(options.reactionScheduler);
	}
});
/** @line 2658 */
(function yi(t) {
	t.isolateGlobalState === !0 && Fs();
	let { enforceActions: e } = t;
	if (e !== void 0) {
		let n = e === We ? We : e === vi;
		((a.enforceActions = n), (a.allowStateChanges = !(n === !0 || n === We)));
	}
	([
		"computedRequiresReaction",
		"reactionRequiresObservable",
		"observableRequiresReaction",
		"disableErrorBoundaries",
		"safeDescriptors",
	].forEach((n) => {
		n in t && (a[n] = !!t[n]);
	}),
		(a.allowStateReads = !a.observableRequiresReaction),
		t.reactionScheduler && si(t.reactionScheduler));
});
/** @line 2658 */
(function tz(e) {
	var t;
	let n;
	!0 === e.isolateGlobalState &&
		(function () {
			if (
				((e5.pendingReactions.length || e5.inBatch || e5.isRunningReactions) && l(36),
				(e7 = !0),
				e8)
			) {
				let e = globalThis;
				(0 == --e.__mobxInstanceCount && (e.__mobxGlobals = void 0), (e5 = new e6()));
			}
		})();
	let { enforceActions: r } = e;
	if (void 0 !== r) {
		let e = r === tN ? tN : "observed" === r;
		((e5.enforceActions = e), (e5.allowStateChanges = !0 !== e && e !== tN));
	}
	([
		"computedRequiresReaction",
		"reactionRequiresObservable",
		"observableRequiresReaction",
		"disableErrorBoundaries",
		"safeDescriptors",
	].forEach((t) => {
		t in e && (e5[t] = !!e[t]);
	}),
		(e5.allowStateReads = !e5.observableRequiresReaction),
		e.reactionScheduler && ((t = e.reactionScheduler), (n = th), (th = (e) => t(() => n(e)))));
});
/** @line 2684 */
(function extendObservable(target, properties, annotations, options) {
	if (__MOBX_DEV__) {
		if (arguments.length > 4) {
			die("'extendObservable' expected 2-4 arguments");
		}
		if (typeof target !== "object") {
			die("'extendObservable' expects an object as first argument");
		}
		if (isObservableMap(target)) {
			die("'extendObservable' should not be used on maps, use map.merge instead");
		}
		if (!isPlainObject(properties)) {
			die(`'extendObservable' only accepts plain objects as second argument`);
		}
		if (isObservable(properties) || isObservable(annotations)) {
			die(`Extending an object with another observable (object) is not supported`);
		}
	}
	const descriptors = getOwnPropertyDescriptors(properties);
	initObservable(() => {
		const adm = asObservableObject(target, options)[$mobx];
		ownKeys(descriptors).forEach((key) => {
			adm.extend_(
				key,
				descriptors[key],
				// must pass "undefined" for { key: undefined }
				!annotations ? true : hasProp(annotations, key) ? annotations[key] : true,
			);
		});
	});
	return target;
});
/** @line 2684 */
(function gt(t, e, n, s) {
	let i = Hn(e);
	return (
		ae(() => {
			let r = ge(t, s)[f];
			ye(i).forEach((o) => {
				r.extend_(o, i[o], n && R(n, o) ? n[o] : !0);
			});
		}),
		t
	);
});
/** @line 2684 */
(function tK(e, t, n, r) {
	let i = D(t);
	return (
		nY(() => {
			let t = nq(e, r)[N];
			R(i).forEach((e) => {
				t.extend_(e, i[e], !n || !B(n, e) || n[e]);
			});
		}),
		e
	);
});
/** @line 2704 */
() => {
	const adm = asObservableObject(target, options)[$mobx];
	ownKeys(descriptors).forEach((key) => {
		adm.extend_(
			key,
			descriptors[key],
			// must pass "undefined" for { key: undefined }
			!annotations ? true : hasProp(annotations, key) ? annotations[key] : true,
		);
	});
};
/** @line 2704 */
() => {
	let r = ge(t, s)[f];
	ye(i).forEach((o) => {
		r.extend_(o, i[o], n && R(n, o) ? n[o] : !0);
	});
};
/** @line 2704 */
() => {
	let t = nq(e, r)[N];
	R(i).forEach((e) => {
		t.extend_(e, i[e], !n || !B(n, e) || n[e]);
	});
};
/** @line 2715 */
(function tM(e, t) {
	return (function e(t) {
		let n = { name: t.name_ };
		return (
			t.observing_ && t.observing_.length > 0 && (n.dependencies = f(new Set(t.observing_)).map(e)),
			n
		);
	})(nX(e, t));
});
/** @line 2718 */
(function nodeToDependencyTree(node) {
	const result = {
		name: node.name_,
	};
	if (node.observing_ && node.observing_.length > 0) {
		result.dependencies = unique(node.observing_).map(nodeToDependencyTree);
	}
	return result;
});
/** @line 2718 */
(function Dn(t) {
	let e = { name: t.name_ };
	return (
		t.observing_ && t.observing_.length > 0 && (e.dependencies = Ei(t.observing_).map(Dn)), e
	);
});
/** @line 2727 */
(function tI(e, t) {
	return (function e(t) {
		var n;
		let r = { name: t.name_ };
		return (
			t.observers_ &&
				t.observers_.size > 0 &&
				(r.observers = f(null != (n = t.observers_) ? n : new Set(), e)),
			r
		);
	})(nX(e, t));
});
/** @line 2730 */
(function nodeToObserverTree(node) {
	const result = {
		name: node.name_,
	};
	if (hasObservers(node)) {
		result.observers = arrayFrom(getObservers(node), nodeToObserverTree);
	}
	return result;
});
/** @line 2730 */
(function An(t) {
	let e = { name: t.name_ };
	return (Hs(t) && (e.observers = C(Ws(t), An)), e);
});
/** @line 2764 */
(function flow2(arg1, arg2) {
	if (arg2 && typeof arg2.kind === "string") {
		return decorateFlow20223_(flowAnnotation, arg1, arg2);
	}
	if (__MOBX_DEV__ && arguments.length !== 1) {
		die(`Flow expects single argument with generator function`);
	}
	const generator = arg1;
	const name = generator.name || (__MOBX_DEV__ ? "<unnamed flow>" : "flow");
	const res = function res2() {
		const ctx = this;
		const args = arguments;
		const runId = __MOBX_DEV__ ? ++generatorId : 0;
		const gen = action(__MOBX_DEV__ ? `${name} - runid: ${runId} - init` : name, generator).apply(
			ctx,
			args,
		);
		let rejector;
		let pendingPromise = void 0;
		const promise = new Promise(function (resolve, reject) {
			let stepId = 0;
			rejector = reject;
			function onFulfilled(res3) {
				pendingPromise = void 0;
				let ret;
				try {
					ret = action(
						__MOBX_DEV__ ? `${name} - runid: ${runId} - yield ${stepId++}` : name,
						gen.next,
					).call(gen, res3);
				} catch (e) {
					return reject(e);
				}
				next(ret);
			}
			function onRejected(err) {
				pendingPromise = void 0;
				let ret;
				try {
					ret = action(
						__MOBX_DEV__ ? `${name} - runid: ${runId} - yield ${stepId++}` : name,
						gen.throw,
					).call(gen, err);
				} catch (e) {
					return reject(e);
				}
				next(ret);
			}
			function next(ret) {
				if (isFunction(ret == null ? void 0 : ret.then)) {
					ret.then(next, reject);
					return;
				}
				if (ret.done) {
					return resolve(ret.value);
				}
				pendingPromise = Promise.resolve(ret.value);
				return pendingPromise.then(onFulfilled, onRejected);
			}
			onFulfilled(void 0);
		});
		const cancelActionName = __MOBX_DEV__ ? `${name} - runid: ${runId} - cancel` : name;
		promise.cancel = action(cancelActionName, function () {
			try {
				if (pendingPromise) {
					cancelPromise(pendingPromise);
				}
				const res3 = gen.return(void 0);
				const yieldedPromise = Promise.resolve(res3.value);
				yieldedPromise.then(noop, noop);
				cancelPromise(yieldedPromise);
				rejector(new FlowCancellationError());
			} catch (e) {
				rejector(e);
			}
		});
		return promise;
	};
	res.isMobXFlow = true;
	return res;
});
/** @line 2764 */
(function (e, n) {
	if (n && typeof n.kind == "string") return Ft(At, e, n);
	let s = e,
		i = s.name || "flow",
		r = function () {
			let l = this,
				c = arguments,
				u = 0,
				_ = te(i, s).apply(l, c),
				d,
				p,
				y = new Promise(function (H, N) {
					let qe = 0;
					d = N;
					function mt(I) {
						p = void 0;
						let ve;
						try {
							ve = te(i, _.next).call(_, I);
						} catch (He) {
							return N(He);
						}
						Ge(ve);
					}
					function zn(I) {
						p = void 0;
						let ve;
						try {
							ve = te(i, _.throw).call(_, I);
						} catch (He) {
							return N(He);
						}
						Ge(ve);
					}
					function Ge(I) {
						if (P(I?.then)) {
							I.then(Ge, N);
							return;
						}
						return I.done ? H(I.value) : ((p = Promise.resolve(I.value)), p.then(mt, zn));
					}
					mt(void 0);
				}),
				we = i;
			return (
				(y.cancel = te(we, function () {
					try {
						p && wt(p);
						let H = _.return(void 0),
							N = Promise.resolve(H.value);
						(N.then(ue, ue), wt(N), d(new me()));
					} catch (H) {
						d(H);
					}
				})),
				y
			);
		};
	return ((r.isMobXFlow = !0), r);
});
/** @line 2764 */
(function (e, t) {
	if (t && "string" == typeof t.kind) return et(tq, e, t);
	let n = e.name || "flow",
		r = function () {
			let t,
				r,
				i = arguments,
				s = tS(n, e).apply(this, i),
				a = new Promise(function (e, i) {
					function a(e) {
						let t;
						r = void 0;
						try {
							t = tS(n, s.next).call(s, e);
						} catch (e) {
							return i(e);
						}
						l(t);
					}
					function o(e) {
						let t;
						r = void 0;
						try {
							t = tS(n, s.throw).call(s, e);
						} catch (e) {
							return i(e);
						}
						l(t);
					}
					function l(t) {
						return O(null == t ? void 0 : t.then)
							? void t.then(l, i)
							: t.done
								? e(t.value)
								: (r = Promise.resolve(t.value)).then(a, o);
					}
					((t = i), a(void 0));
				});
			return (
				(a.cancel = tS(n, function () {
					try {
						r && t$(r);
						let e = s.return(void 0),
							n = Promise.resolve(e.value);
						(n.then(m, m), t$(n), t(new tU()));
					} catch (e) {
						t(e);
					}
				})),
				a
			);
		};
	return ((r.isMobXFlow = !0), r);
});
/** @line 2775 */
(function res2() {
	const ctx = this;
	const args = arguments;
	const runId = __MOBX_DEV__ ? ++generatorId : 0;
	const gen = action(__MOBX_DEV__ ? `${name} - runid: ${runId} - init` : name, generator).apply(
		ctx,
		args,
	);
	let rejector;
	let pendingPromise = void 0;
	const promise = new Promise(function (resolve, reject) {
		let stepId = 0;
		rejector = reject;
		function onFulfilled(res3) {
			pendingPromise = void 0;
			let ret;
			try {
				ret = action(
					__MOBX_DEV__ ? `${name} - runid: ${runId} - yield ${stepId++}` : name,
					gen.next,
				).call(gen, res3);
			} catch (e) {
				return reject(e);
			}
			next(ret);
		}
		function onRejected(err) {
			pendingPromise = void 0;
			let ret;
			try {
				ret = action(
					__MOBX_DEV__ ? `${name} - runid: ${runId} - yield ${stepId++}` : name,
					gen.throw,
				).call(gen, err);
			} catch (e) {
				return reject(e);
			}
			next(ret);
		}
		function next(ret) {
			if (isFunction(ret == null ? void 0 : ret.then)) {
				ret.then(next, reject);
				return;
			}
			if (ret.done) {
				return resolve(ret.value);
			}
			pendingPromise = Promise.resolve(ret.value);
			return pendingPromise.then(onFulfilled, onRejected);
		}
		onFulfilled(void 0);
	});
	const cancelActionName = __MOBX_DEV__ ? `${name} - runid: ${runId} - cancel` : name;
	promise.cancel = action(cancelActionName, function () {
		try {
			if (pendingPromise) {
				cancelPromise(pendingPromise);
			}
			const res3 = gen.return(void 0);
			const yieldedPromise = Promise.resolve(res3.value);
			yieldedPromise.then(noop, noop);
			cancelPromise(yieldedPromise);
			rejector(new FlowCancellationError());
		} catch (e) {
			rejector(e);
		}
	});
	return promise;
});
/** @line 2775 */
(function () {
	let l = this,
		c = arguments,
		u = 0,
		_ = te(i, s).apply(l, c),
		d,
		p,
		y = new Promise(function (H, N) {
			let qe = 0;
			d = N;
			function mt(I) {
				p = void 0;
				let ve;
				try {
					ve = te(i, _.next).call(_, I);
				} catch (He) {
					return N(He);
				}
				Ge(ve);
			}
			function zn(I) {
				p = void 0;
				let ve;
				try {
					ve = te(i, _.throw).call(_, I);
				} catch (He) {
					return N(He);
				}
				Ge(ve);
			}
			function Ge(I) {
				if (P(I?.then)) {
					I.then(Ge, N);
					return;
				}
				return I.done ? H(I.value) : ((p = Promise.resolve(I.value)), p.then(mt, zn));
			}
			mt(void 0);
		}),
		we = i;
	return (
		(y.cancel = te(we, function () {
			try {
				p && wt(p);
				let H = _.return(void 0),
					N = Promise.resolve(H.value);
				(N.then(ue, ue), wt(N), d(new me()));
			} catch (H) {
				d(H);
			}
		})),
		y
	);
});
/** @line 2775 */
(function () {
	let t,
		r,
		i = arguments,
		s = tS(n, e).apply(this, i),
		a = new Promise(function (e, i) {
			function a(e) {
				let t;
				r = void 0;
				try {
					t = tS(n, s.next).call(s, e);
				} catch (e) {
					return i(e);
				}
				l(t);
			}
			function o(e) {
				let t;
				r = void 0;
				try {
					t = tS(n, s.throw).call(s, e);
				} catch (e) {
					return i(e);
				}
				l(t);
			}
			function l(t) {
				return O(null == t ? void 0 : t.then)
					? void t.then(l, i)
					: t.done
						? e(t.value)
						: (r = Promise.resolve(t.value)).then(a, o);
			}
			((t = i), a(void 0));
		});
	return (
		(a.cancel = tS(n, function () {
			try {
				r && t$(r);
				let e = s.return(void 0),
					n = Promise.resolve(e.value);
				(n.then(m, m), t$(n), t(new tU()));
			} catch (e) {
				t(e);
			}
		})),
		a
	);
});
/** @line 2782 */
(function (resolve, reject) {
	let stepId = 0;
	rejector = reject;
	function onFulfilled(res3) {
		pendingPromise = void 0;
		let ret;
		try {
			ret = action(
				__MOBX_DEV__ ? `${name} - runid: ${runId} - yield ${stepId++}` : name,
				gen.next,
			).call(gen, res3);
		} catch (e) {
			return reject(e);
		}
		next(ret);
	}
	function onRejected(err) {
		pendingPromise = void 0;
		let ret;
		try {
			ret = action(
				__MOBX_DEV__ ? `${name} - runid: ${runId} - yield ${stepId++}` : name,
				gen.throw,
			).call(gen, err);
		} catch (e) {
			return reject(e);
		}
		next(ret);
	}
	function next(ret) {
		if (isFunction(ret == null ? void 0 : ret.then)) {
			ret.then(next, reject);
			return;
		}
		if (ret.done) {
			return resolve(ret.value);
		}
		pendingPromise = Promise.resolve(ret.value);
		return pendingPromise.then(onFulfilled, onRejected);
	}
	onFulfilled(void 0);
});
/** @line 2782 */
(function (H, N) {
	let qe = 0;
	d = N;
	function mt(I) {
		p = void 0;
		let ve;
		try {
			ve = te(i, _.next).call(_, I);
		} catch (He) {
			return N(He);
		}
		Ge(ve);
	}
	function zn(I) {
		p = void 0;
		let ve;
		try {
			ve = te(i, _.throw).call(_, I);
		} catch (He) {
			return N(He);
		}
		Ge(ve);
	}
	function Ge(I) {
		if (P(I?.then)) {
			I.then(Ge, N);
			return;
		}
		return I.done ? H(I.value) : ((p = Promise.resolve(I.value)), p.then(mt, zn));
	}
	mt(void 0);
});
/** @line 2782 */
(function (e, i) {
	function a(e) {
		let t;
		r = void 0;
		try {
			t = tS(n, s.next).call(s, e);
		} catch (e) {
			return i(e);
		}
		l(t);
	}
	function o(e) {
		let t;
		r = void 0;
		try {
			t = tS(n, s.throw).call(s, e);
		} catch (e) {
			return i(e);
		}
		l(t);
	}
	function l(t) {
		return O(null == t ? void 0 : t.then)
			? void t.then(l, i)
			: t.done
				? e(t.value)
				: (r = Promise.resolve(t.value)).then(a, o);
	}
	((t = i), a(void 0));
});
/** @line 2785 */
(function onFulfilled(res3) {
	pendingPromise = void 0;
	let ret;
	try {
		ret = action(
			__MOBX_DEV__ ? `${name} - runid: ${runId} - yield ${stepId++}` : name,
			gen.next,
		).call(gen, res3);
	} catch (e) {
		return reject(e);
	}
	next(ret);
});
/** @line 2785 */
(function mt(I) {
	p = void 0;
	let ve;
	try {
		ve = te(i, _.next).call(_, I);
	} catch (He) {
		return N(He);
	}
	Ge(ve);
});
/** @line 2785 */
(function a(e) {
	let t;
	r = void 0;
	try {
		t = tS(n, s.next).call(s, e);
	} catch (e) {
		return i(e);
	}
	l(t);
});
/** @line 2795 */
(function onRejected(err) {
	pendingPromise = void 0;
	let ret;
	try {
		ret = action(
			__MOBX_DEV__ ? `${name} - runid: ${runId} - yield ${stepId++}` : name,
			gen.throw,
		).call(gen, err);
	} catch (e) {
		return reject(e);
	}
	next(ret);
});
/** @line 2795 */
(function zn(I) {
	p = void 0;
	let ve;
	try {
		ve = te(i, _.throw).call(_, I);
	} catch (He) {
		return N(He);
	}
	Ge(ve);
});
/** @line 2795 */
(function o(e) {
	let t;
	r = void 0;
	try {
		t = tS(n, s.throw).call(s, e);
	} catch (e) {
		return i(e);
	}
	l(t);
});
/** @line 2805 */
(function next(ret) {
	if (isFunction(ret == null ? void 0 : ret.then)) {
		ret.then(next, reject);
		return;
	}
	if (ret.done) {
		return resolve(ret.value);
	}
	pendingPromise = Promise.resolve(ret.value);
	return pendingPromise.then(onFulfilled, onRejected);
});
/** @line 2805 */
(function Ge(I) {
	if (P(I?.then)) {
		I.then(Ge, N);
		return;
	}
	return I.done ? H(I.value) : ((p = Promise.resolve(I.value)), p.then(mt, zn));
});
/** @line 2805 */
(function l(t) {
	return O(null == t ? void 0 : t.then)
		? void t.then(l, i)
		: t.done
			? e(t.value)
			: (r = Promise.resolve(t.value)).then(a, o);
});
/** @line 2820 */
(function () {
	try {
		if (pendingPromise) {
			cancelPromise(pendingPromise);
		}
		const res3 = gen.return(void 0);
		const yieldedPromise = Promise.resolve(res3.value);
		yieldedPromise.then(noop, noop);
		cancelPromise(yieldedPromise);
		rejector(new FlowCancellationError());
	} catch (e) {
		rejector(e);
	}
});
/** @line 2820 */
(function () {
	try {
		p && wt(p);
		let H = _.return(void 0),
			N = Promise.resolve(H.value);
		(N.then(ue, ue), wt(N), d(new me()));
	} catch (H) {
		d(H);
	}
});
/** @line 2855 */
(function interceptReads(thing, propOrHandler, handler) {
	let target;
	if (isObservableMap(thing) || isObservableArray(thing) || isObservableValue(thing)) {
		target = getAdministration(thing);
	} else if (isObservableObject(thing)) {
		if (__MOBX_DEV__ && !isStringish(propOrHandler)) {
			return die(
				`InterceptReads can only be used with a specific property, not with an object in general`,
			);
		}
		target = getAdministration(thing, propOrHandler);
	} else if (__MOBX_DEV__) {
		return die(`Expected observable map, object or array as first array`);
	}
	if (__MOBX_DEV__ && target.dehancer !== void 0) {
		return die(`An intercept reader was already established`);
	}
	target.dehancer = typeof propOrHandler === "function" ? propOrHandler : handler;
	return () => {
		target.dehancer = void 0;
	};
});
/** @line 2855 */
(function Bi(t, e, n) {
	let s;
	return (
		v(t) || B(t) || dt(t) ? (s = G(t)) : g(t) && (s = G(t, e)),
		(s.dehancer = typeof e == "function" ? e : n),
		() => {
			s.dehancer = void 0;
		}
	);
});
/** @line 2855 */
(function tJ(e, t, n) {
	let r;
	if (nP(e) || nR(e) || eT(e)) r = nJ(e);
	else if (nW(e)) r = nJ(e, t);
	else if (0) return l("Expected observable map, object or array as first array");
	return (
		(r.dehancer = "function" == typeof t ? t : n),
		() => {
			r.dehancer = void 0;
		}
	);
});
/** @line 2876 */
(function tQ(e, t, n) {
	var r, i, s, a, o;
	return O(n) ? ((r = e), (i = t), (s = n), nc(nJ(r, i), s)) : ((a = e), (o = t), nc(nJ(a), o));
});
/** @line 2890 */
(function _isComputed(value, property) {
	var _adm$lazyComputedKeys;
	if (property === void 0) {
		return isComputedValue(value);
	}
	if (isObservableObject(value) === false) {
		return false;
	}
	const adm = value[$mobx];
	if (
		(_adm$lazyComputedKeys = adm.lazyComputedKeys_) != null &&
		_adm$lazyComputedKeys.has(property)
	) {
		return true;
	}
	if (!adm.values_.has(property)) {
		return false;
	}
	const atom = getAtom(value, property);
	return isComputedValue(atom);
});
/** @line 2890 */
(function Bn(t, e) {
	var n;
	if (e === void 0) return Z(t);
	if (g(t) === !1) return !1;
	let s = t[f];
	if ((n = s.lazyComputedKeys_) != null && n.has(e)) return !0;
	if (!s.values_.has(e)) return !1;
	let i = U(t, e);
	return Z(i);
});
/** @line 2890 */
(function tY(e, t) {
	var n;
	if (void 0 === t) return eG(e);
	if (!1 === nW(e)) return !1;
	let r = e[N];
	return !!(null != (n = r.lazyComputedKeys_) && n.has(t)) || (!!r.values_.has(t) && eG(nX(e, t)));
});
/** @line 2921 */
(function _isObservable(value, property) {
	if (!value) {
		return false;
	}
	if (property !== void 0) {
		if (__MOBX_DEV__ && (isObservableMap(value) || isObservableArray(value))) {
			return die(
				"isObservable(object, propertyName) is not supported for arrays and maps. Use map.has or array.length instead.",
			);
		}
		if (isObservableObject(value)) {
			var _adm$lazyComputedKeys, _adm$lazyObservableKe;
			const adm = value[$mobx];
			return (
				adm.values_.has(property) ||
				!!(
					(_adm$lazyComputedKeys = adm.lazyComputedKeys_) != null &&
					_adm$lazyComputedKeys.has(property)
				) ||
				!!(
					(_adm$lazyObservableKe = adm.lazyObservableKeys_) != null &&
					_adm$lazyObservableKe.has(property)
				)
			);
		}
		return false;
	}
	return (
		isObservableObject(value) ||
		!!value[$mobx] ||
		isAtom(value) ||
		isReaction(value) ||
		isComputedValue(value)
	);
});
/** @line 2921 */
(function Mn(t, e) {
	if (!t) return !1;
	if (e !== void 0) {
		if (g(t)) {
			var n, s;
			let i = t[f];
			return (
				i.values_.has(e) ||
				!!((n = i.lazyComputedKeys_) != null && n.has(e)) ||
				!!((s = i.lazyObservableKeys_) != null && s.has(e))
			);
		}
		return !1;
	}
	return g(t) || !!t[f] || at(t) || Xe(t) || Z(t);
});
/** @line 2921 */
(function t1(e, t) {
	if (!e) return !1;
	if (void 0 !== t) {
		if (nW(e)) {
			var n, r;
			let i = e[N];
			return (
				i.values_.has(t) ||
				!!(null != (n = i.lazyComputedKeys_) && n.has(t)) ||
				!!(null != (r = i.lazyObservableKeys_) && r.has(t))
			);
		}
		return !1;
	}
	return nW(e) || !!e[N] || K(e) || t_(e) || eG(e);
});
/** @line 2952 */
(function keys(obj) {
	if (isObservableObject(obj)) {
		return obj[$mobx].keys_();
	}
	if (isObservableMap(obj) || isObservableSet(obj)) {
		return arrayFrom(obj.keys());
	}
	if (isObservableArray(obj)) {
		return obj.map((_, index) => index);
	}
	die(5);
});
/** @line 2952 */
(function Oe(t) {
	if (g(t)) return t[f].keys_();
	if (v(t) || O(t)) return C(t.keys());
	if (B(t)) return t.map((e, n) => n);
	h(5);
});
/** @line 2952 */
(function t3(e) {
	return nW(e)
		? e[N].keys_()
		: nP(e) || nK(e)
			? f(e.keys())
			: nR(e)
				? e.map((e, t) => t)
				: void l(5);
});
/** @line 2964 */
(function values(obj) {
	if (isObservableObject(obj)) {
		return keys(obj).map((key) => obj[key]);
	}
	if (isObservableMap(obj)) {
		return keys(obj).map((key) => obj.get(key));
	}
	if (isObservableSet(obj)) {
		return arrayFrom(obj.values());
	}
	if (isObservableArray(obj)) {
		return obj.slice();
	}
	die(6);
});
/** @line 2964 */
(function Ci(t) {
	if (g(t)) return Oe(t).map((e) => t[e]);
	if (v(t)) return Oe(t).map((e) => t.get(e));
	if (O(t)) return C(t.values());
	if (B(t)) return t.slice();
	h(6);
});
/** @line 2964 */
(function t6(e) {
	return nW(e)
		? t3(e).map((t) => e[t])
		: nP(e)
			? t3(e).map((t) => e.get(t))
			: nK(e)
				? f(e.values())
				: nR(e)
					? e.slice()
					: void l(6);
});
/** @line 2979 */
(function entries(obj) {
	if (isObservableObject(obj)) {
		return keys(obj).map((key) => [key, obj[key]]);
	}
	if (isObservableMap(obj)) {
		return keys(obj).map((key) => [key, obj.get(key)]);
	}
	if (isObservableSet(obj)) {
		return arrayFrom(obj.entries());
	}
	if (isObservableArray(obj)) {
		return obj.map((key, index) => [index, key]);
	}
	die(7);
});
/** @line 2979 */
(function Pi(t) {
	if (g(t)) return Oe(t).map((e) => [e, t[e]]);
	if (v(t)) return Oe(t).map((e) => [e, t.get(e)]);
	if (O(t)) return C(t.entries());
	if (B(t)) return t.map((e, n) => [n, e]);
	h(7);
});
/** @line 2979 */
(function t8(e) {
	return nW(e)
		? t3(e).map((t) => [t, e[t]])
		: nP(e)
			? t3(e).map((t) => [t, e.get(t)])
			: nK(e)
				? f(e.entries())
				: nR(e)
					? e.map((e, t) => [t, e])
					: void l(7);
});
/** @line 2994 */
(function set(obj, key, value) {
	if (arguments.length === 2 && !isObservableSet(obj)) {
		startBatch();
		const values2 = key;
		try {
			for (let _key in values2) {
				set(obj, _key, values2[_key]);
			}
		} finally {
			endBatch();
		}
		return;
	}
	if (isObservableObject(obj)) {
		obj[$mobx].set_(key, value);
	} else if (isObservableMap(obj)) {
		obj.set(key, value);
	} else if (isObservableSet(obj)) {
		obj.add(key);
	} else if (isObservableArray(obj)) {
		if (typeof key !== "number") {
			key = parseInt(key, 10);
		}
		if (key < 0) {
			die(42, key);
		}
		startBatch();
		if (key >= obj.length) {
			obj.length = key + 1;
		}
		obj[key] = value;
		endBatch();
	} else {
		die(8);
	}
});
/** @line 2994 */
(function Vn(t, e, n) {
	if (arguments.length === 2 && !O(t)) {
		E();
		let s = e;
		try {
			for (let i in s) Vn(t, i, s[i]);
		} finally {
			S();
		}
		return;
	}
	g(t)
		? t[f].set_(e, n)
		: v(t)
			? t.set(e, n)
			: O(t)
				? t.add(e)
				: B(t)
					? (typeof e != "number" && (e = parseInt(e, 10)),
						e < 0 && h(42, e),
						E(),
						e >= t.length && (t.length = e + 1),
						(t[e] = n),
						S())
					: h(8);
});
/** @line 2994 */
(function e(t, n, r) {
	if (2 == arguments.length && !nK(t)) {
		tr();
		let r = n;
		try {
			for (let n in r) e(t, n, r[n]);
		} finally {
			ti();
		}
		return;
	}
	nW(t)
		? t[N].set_(n, r)
		: nP(t)
			? t.set(n, r)
			: nK(t)
				? t.add(n)
				: nR(t)
					? ("number" != typeof n && (n = parseInt(n, 10)),
						n < 0 && l(42, n),
						tr(),
						n >= t.length && (t.length = n + 1),
						(t[n] = r),
						ti())
					: l(8);
});
/** @line 3030 */
(function remove(obj, key) {
	if (isObservableObject(obj)) {
		obj[$mobx].delete_(key);
	} else if (isObservableMap(obj)) {
		obj.delete(key);
	} else if (isObservableSet(obj)) {
		obj.delete(key);
	} else if (isObservableArray(obj)) {
		if (typeof key !== "number") {
			key = parseInt(key, 10);
		}
		obj.splice(key, 1);
	} else {
		die(9);
	}
});
/** @line 3030 */
(function Ti(t, e) {
	g(t)
		? t[f].delete_(e)
		: v(t) || O(t)
			? t.delete(e)
			: B(t)
				? (typeof e != "number" && (e = parseInt(e, 10)), t.splice(e, 1))
				: h(9);
});
/** @line 3030 */
(function t7(e, t) {
	nW(e)
		? e[N].delete_(t)
		: nP(e) || nK(e)
			? e.delete(t)
			: nR(e)
				? ("number" != typeof t && (t = parseInt(t, 10)), e.splice(t, 1))
				: l(9);
});
/** @line 3046 */
(function has(obj, key) {
	if (isObservableObject(obj)) {
		return obj[$mobx].has_(key);
	} else if (isObservableMap(obj)) {
		return obj.has(key);
	} else if (isObservableSet(obj)) {
		return obj.has(key);
	} else if (isObservableArray(obj)) {
		return key >= 0 && key < obj.length;
	}
	die(10);
});
/** @line 3046 */
(function Rn(t, e) {
	if (g(t)) return t[f].has_(e);
	if (v(t)) return t.has(e);
	if (O(t)) return t.has(e);
	if (B(t)) return e >= 0 && e < t.length;
	h(10);
});
/** @line 3046 */
(function t5(e, t) {
	return nW(e)
		? e[N].has_(t)
		: nP(e)
			? e.has(t)
			: nK(e)
				? e.has(t)
				: nR(e)
					? t >= 0 && t < e.length
					: void l(10);
});
/** @line 3058 */
(function get(obj, key) {
	if (!has(obj, key)) {
		return void 0;
	}
	if (isObservableObject(obj)) {
		return obj[$mobx].get_(key);
	} else if (isObservableMap(obj)) {
		return obj.get(key);
	} else if (isObservableArray(obj)) {
		return obj[key];
	}
	die(11);
});
/** @line 3058 */
(function Ni(t, e) {
	if (Rn(t, e)) {
		if (g(t)) return t[f].get_(e);
		if (v(t)) return t.get(e);
		if (B(t)) return t[e];
		h(11);
	}
});
/** @line 3084 */
(function nn(e, t, n, r) {
	var i, s, a, o;
	return O(n)
		? ((i = e), (s = t), (a = n), (o = r), nr(nJ(i, s), a, o))
		: (function (e, t, n) {
				let r = nJ(e);
				if (nR(e))
					n &&
						t({
							observableKind: "array",
							object: r.proxy_,
							debugObjectName: r.atom_.name_,
							type: "splice",
							index: 0,
							added: r.values_.slice(),
							addedCount: r.values_.length,
							removed: [],
							removedCount: 0,
						});
				else if (nP(e));
				else if (nK(e));
				else if (!nW(e)) return nr(r, t, n);
				return nf(r, t);
			})(e, t, n);
});
/** @line 3091 */
(function observeObservable(thing, listener, fireImmediately) {
	const adm = getAdministration(thing);
	if (isObservableArray(thing)) {
		if (fireImmediately) {
			listener({
				observableKind: "array",
				object: adm.proxy_,
				debugObjectName: adm.atom_.name_,
				type: "splice",
				index: 0,
				added: adm.values_.slice(),
				addedCount: adm.values_.length,
				removed: [],
				removedCount: 0,
			});
		}
	} else if (isObservableMap(thing)) {
		if (__MOBX_DEV__ && fireImmediately === true) {
			die("`observe` doesn't support fireImmediately=true in combination with maps.");
		}
	} else if (isObservableSet(thing)) {
		if (__MOBX_DEV__ && fireImmediately === true) {
			die("`observe` doesn't support fireImmediately=true in combination with sets.");
		}
	} else if (isObservableObject(thing)) {
		if (__MOBX_DEV__ && fireImmediately === true) {
			die("`observe` doesn't support the fire immediately property for observable objects.");
		}
	} else {
		return observeValue(adm, listener, fireImmediately);
	}
	return registerListener(adm, listener);
});
/** @line 3091 */
(function Li(t, e, n) {
	let s = G(t);
	if (B(t))
		n &&
			e({
				observableKind: "array",
				object: s.proxy_,
				debugObjectName: s.atom_.name_,
				type: "splice",
				index: 0,
				added: s.values_.slice(),
				addedCount: s.values_.length,
				removed: [],
				removedCount: 0,
			});
	else if (!v(t)) {
		if (!O(t)) {
			if (!g(t)) return xn(s, e, n);
		}
	}
	return Pn(s, e);
});
/** @line 3127 */
(function observeValue(adm, listener, fireImmediately) {
	if (isComputedValue(adm)) {
		let firstTime = true;
		let prevValue = void 0;
		return autorun(() => {
			const newValue = adm.get();
			if (!firstTime || fireImmediately) {
				const prevU = untrackedStart();
				listener({
					observableKind: "computed",
					debugObjectName: adm.name_,
					type: UPDATE,
					object: adm,
					newValue,
					oldValue: prevValue,
				});
				untrackedEnd(prevU);
			}
			firstTime = false;
			prevValue = newValue;
		});
	}
	if (fireImmediately) {
		listener({
			observableKind: "value",
			debugObjectName: adm.name_,
			object: adm,
			type: UPDATE,
			newValue: adm.value_,
			oldValue: void 0,
		});
	}
	return registerListener(adm, listener);
});
/** @line 3127 */
(function xn(t, e, n) {
	if (Z(t)) {
		let s = !0,
			i;
		return bt(() => {
			let r = t.get();
			if (!s || n) {
				let o = oe();
				(e({
					observableKind: "computed",
					debugObjectName: t.name_,
					type: K,
					object: t,
					newValue: r,
					oldValue: i,
				}),
					F(o));
			}
			((s = !1), (i = r));
		});
	}
	return (
		n &&
			e({
				observableKind: "value",
				debugObjectName: t.name_,
				object: t,
				type: K,
				newValue: t.value_,
				oldValue: void 0,
			}),
		Pn(t, e)
	);
});
/** @line 3127 */
(function nr(e, t, n) {
	if (eG(e)) {
		let r,
			i = !0;
		return tC(() => {
			let s = e.get();
			if (!i || n) {
				let n = eZ();
				(t({
					observableKind: "computed",
					debugObjectName: e.name_,
					type: nO,
					object: e,
					newValue: s,
					oldValue: r,
				}),
					e0(n));
			}
			((i = !1), (r = s));
		});
	}
	return (
		n &&
			t({
				observableKind: "value",
				debugObjectName: e.name_,
				object: e,
				type: nO,
				newValue: e.value_,
				oldValue: void 0,
			}),
		nf(e, t)
	);
});
/** @line 3131 */
() => {
	const newValue = adm.get();
	if (!firstTime || fireImmediately) {
		const prevU = untrackedStart();
		listener({
			observableKind: "computed",
			debugObjectName: adm.name_,
			type: UPDATE,
			object: adm,
			newValue,
			oldValue: prevValue,
		});
		untrackedEnd(prevU);
	}
	firstTime = false;
	prevValue = newValue;
};
/** @line 3131 */
() => {
	let r = t.get();
	if (!s || n) {
		let o = oe();
		(e({
			observableKind: "computed",
			debugObjectName: t.name_,
			type: K,
			object: t,
			newValue: r,
			oldValue: i,
		}),
			F(o));
	}
	((s = !1), (i = r));
};
/** @line 3166 */
(function toJSHelper(source, __alreadySeen) {
	if (
		source == null ||
		typeof source !== "object" ||
		source instanceof Date ||
		!isObservable(source)
	) {
		return source;
	}
	if (isObservableValue(source) || isComputedValue(source)) {
		return toJSHelper(source.get(), __alreadySeen);
	}
	if (__alreadySeen.has(source)) {
		return __alreadySeen.get(source);
	}
	if (isObservableArray(source)) {
		const res = cache(__alreadySeen, source, new Array(source.length));
		source.forEach((value, idx) => {
			res[idx] = toJSHelper(value, __alreadySeen);
		});
		return res;
	}
	if (isObservableSet(source)) {
		const res = cache(__alreadySeen, source, /* @__PURE__ */ new Set());
		source.forEach((value) => {
			res.add(toJSHelper(value, __alreadySeen));
		});
		return res;
	}
	if (isObservableMap(source)) {
		const res = cache(__alreadySeen, source, /* @__PURE__ */ new Map());
		source.forEach((value, key) => {
			res.set(key, toJSHelper(value, __alreadySeen));
		});
		return res;
	} else {
		const res = cache(__alreadySeen, source, {});
		apiOwnKeys(source).forEach((key) => {
			if (objectPrototype.propertyIsEnumerable.call(source, key)) {
				res[key] = toJSHelper(source[key], __alreadySeen);
			}
		});
		copyObservableAccessors(source, res, __alreadySeen);
		return res;
	}
});
/** @line 3166 */
(function W(t, e) {
	if (t == null || typeof t != "object" || t instanceof Date || !Fe(t)) return t;
	if (dt(t) || Z(t)) return W(t.get(), e);
	if (e.has(t)) return e.get(t);
	if (B(t)) {
		let n = Ve(e, t, new Array(t.length));
		return (
			t.forEach((s, i) => {
				n[i] = W(s, e);
			}),
			n
		);
	}
	if (O(t)) {
		let n = Ve(e, t, new Set());
		return (
			t.forEach((s) => {
				n.add(W(s, e));
			}),
			n
		);
	}
	if (v(t)) {
		let n = Ve(e, t, new Map());
		return (
			t.forEach((s, i) => {
				n.set(i, W(s, e));
			}),
			n
		);
	} else {
		let n = Ve(e, t, {});
		return (
			$n(t).forEach((s) => {
				Q.propertyIsEnumerable.call(t, s) && (n[s] = W(t[s], e));
			}),
			Ki(t, n, e),
			n
		);
	}
});
/** @line 3214 */
(function copyObservableAccessors(source, res, __alreadySeen) {
	const adm = source[$mobx];
	if (adm.lazyObservableKeys_ === void 0) {
		return;
	}
	const target = adm.target_;
	for (const [key, value] of adm.values_) {
		if (!hasProp(target, key) && !(value instanceof ComputedValue) && key in target) {
			res[key] = toJSHelper(source[key], __alreadySeen);
		}
	}
	if (adm.lazyObservableKeys_) {
		for (const key of adm.lazyObservableKeys_.keys()) {
			if (!adm.values_.has(key) && !hasProp(target, key) && key in target) {
				res[key] = toJSHelper(source[key], __alreadySeen);
			}
		}
	}
});
/** @line 3214 */
(function Ki(t, e, n) {
	let s = t[f];
	if (s.lazyObservableKeys_ === void 0) return;
	let i = s.target_;
	for (let [r, o] of s.values_) !R(i, r) && !(o instanceof z) && r in i && (e[r] = W(t[r], n));
	if (s.lazyObservableKeys_)
		for (let r of s.lazyObservableKeys_.keys())
			!s.values_.has(r) && !R(i, r) && r in i && (e[r] = W(t[r], n));
});
/** @line 3242 */
(function ns(e, t) {
	return (function e(t, n) {
		if (null == t || "object" != typeof t || t instanceof Date || !t1(t)) return t;
		if (eT(t) || eG(t)) return e(t.get(), n);
		if (n.has(t)) return n.get(t);
		if (nR(t)) {
			let r = ni(n, t, Array(t.length));
			return (
				t.forEach((t, i) => {
					r[i] = e(t, n);
				}),
				r
			);
		}
		if (nK(t)) {
			let r = ni(n, t, new Set());
			return (
				t.forEach((t) => {
					r.add(e(t, n));
				}),
				r
			);
		}
		if (nP(t)) {
			let r = ni(n, t, new Map());
			return (
				t.forEach((t, i) => {
					r.set(i, e(t, n));
				}),
				r
			);
		}
		{
			let r = ni(n, t, {});
			return (
				nt(t).forEach((i) => {
					d.propertyIsEnumerable.call(t, i) && (r[i] = e(t[i], n));
				}),
				(function (t, n, r) {
					let i = t[N];
					if (void 0 === i.lazyObservableKeys_) return;
					let s = i.target_;
					for (let [a, o] of i.values_)
						B(s, a) || o instanceof eq || !(a in s) || (n[a] = e(t[a], r));
					if (i.lazyObservableKeys_)
						for (let a of i.lazyObservableKeys_.keys())
							!i.values_.has(a) && !B(s, a) && a in s && (n[a] = e(t[a], r));
				})(t, r, n),
				r
			);
		}
	})(e, new Map());
});
/** @line 3265 */
(function when(predicate, arg1, arg2) {
	if (arguments.length === 1 || (arg1 && typeof arg1 === "object")) {
		return whenPromise(predicate, arg1);
	}
	return _when(predicate, arg1, arg2 || {});
});
/** @line 3265 */
(function ki(t, e, n) {
	return arguments.length === 1 || (e && typeof e == "object") ? Fi(t, e) : Xn(t, e, n || {});
});
/** @line 3265 */
(function no(e, t, n) {
	return 1 == arguments.length || (t && "object" == typeof t)
		? (function (e, t) {
				var n;
				let r, i;
				if (null != t && null != (n = t.signal) && n.aborted)
					return u(Promise.reject(Error("WHEN_ABORTED")), { cancel: () => null });
				let s = new Promise((n, s) => {
					var a, o;
					let l = nl(e, n, u({}, t, { onError: s }));
					((r = () => {
						(l(), s(Error("WHEN_CANCELLED")));
					}),
						(i = () => {
							(l(), s(Error("WHEN_ABORTED")));
						}),
						null == t ||
							null == (a = t.signal) ||
							null == a.addEventListener ||
							a.addEventListener("abort", i),
						null != t && null != (o = t.signal) && o.aborted && i());
				}).finally(() => {
					var e;
					return null == t || null == (e = t.signal) || null == e.removeEventListener
						? void 0
						: e.removeEventListener("abort", i);
				});
				return ((s.cancel = r), s);
			})(e, t)
		: nl(e, t, n || {});
});
/** @line 3271 */
(function _when(predicate, effect, opts) {
	let timeoutHandle;
	if (typeof opts.timeout === "number") {
		const error = new Error("WHEN_TIMEOUT");
		timeoutHandle = setTimeout(() => {
			if (!disposer[$mobx].isDisposed) {
				disposer();
				if (opts.onError) {
					opts.onError(error);
				} else {
					throw error;
				}
			}
		}, opts.timeout);
	}
	opts.name = __MOBX_DEV__ ? opts.name || "When@" + getNextId() : "When";
	const effectAction = createAction(__MOBX_DEV__ ? opts.name + "-effect" : "When-effect", effect);
	var disposer = autorun((r) => {
		let cond = allowStateChanges(false, predicate);
		if (cond) {
			r.dispose();
			if (timeoutHandle) {
				clearTimeout(timeoutHandle);
			}
			effectAction();
		}
	}, opts);
	return disposer;
});
/** @line 3271 */
(function Xn(t, e, n) {
	let s;
	if (typeof n.timeout == "number") {
		let o = new Error("WHEN_TIMEOUT");
		s = setTimeout(() => {
			if (!r[f].isDisposed)
				if ((r(), n.onError)) n.onError(o);
				else throw o;
		}, n.timeout);
	}
	n.name = "When";
	let i = Y("When-effect", e);
	var r = bt((o) => {
		ft(!1, t) && (o.dispose(), s && clearTimeout(s), i());
	}, n);
	return r;
});
/** @line 3271 */
(function nl(e, t, n) {
	let r;
	if ("number" == typeof n.timeout) {
		let e = Error("WHEN_TIMEOUT");
		r = setTimeout(() => {
			if (!s[N].isDisposed)
				if ((s(), n.onError)) n.onError(e);
				else throw e;
		}, n.timeout);
	}
	n.name = "When";
	let i = eN("When-effect", t);
	var s = tC((t) => {
		eI(!1, e) && (t.dispose(), r && clearTimeout(r), i());
	}, n);
	return s;
});
/** @line 3289 */
(r) => {
	let cond = allowStateChanges(false, predicate);
	if (cond) {
		r.dispose();
		if (timeoutHandle) {
			clearTimeout(timeoutHandle);
		}
		effectAction();
	}
};
/** @line 3302 */
(function whenPromise(predicate, opts) {
	var _opts$signal;
	if (__MOBX_DEV__ && opts && opts.onError) {
		return die(`the options 'onError' and 'promise' cannot be combined`);
	}
	if (opts != null && (_opts$signal = opts.signal) != null && _opts$signal.aborted) {
		return assign(Promise.reject(new Error("WHEN_ABORTED")), {
			cancel: () => null,
		});
	}
	let cancel;
	let abort;
	const res = new Promise((resolve, reject) => {
		var _opts$signal2, _opts$signal3;
		let disposer = _when(
			predicate,
			resolve,
			assign({}, opts, {
				onError: reject,
			}),
		);
		cancel = () => {
			disposer();
			reject(new Error("WHEN_CANCELLED"));
		};
		abort = () => {
			disposer();
			reject(new Error("WHEN_ABORTED"));
		};
		opts == null ||
			(_opts$signal2 = opts.signal) == null ||
			_opts$signal2.addEventListener == null ||
			_opts$signal2.addEventListener("abort", abort);
		if (opts != null && (_opts$signal3 = opts.signal) != null && _opts$signal3.aborted) {
			abort();
		}
	}).finally(() => {
		var _opts$signal4;
		return opts == null ||
			(_opts$signal4 = opts.signal) == null ||
			_opts$signal4.removeEventListener == null
			? void 0
			: _opts$signal4.removeEventListener("abort", abort);
	});
	res.cancel = cancel;
	return res;
});
/** @line 3302 */
(function Fi(t, e) {
	var n;
	if (e != null && (n = e.signal) != null && n.aborted)
		return $(Promise.reject(new Error("WHEN_ABORTED")), { cancel: () => null });
	let s,
		i,
		r = new Promise((o, l) => {
			var c, u;
			let _ = Xn(t, o, $({}, e, { onError: l }));
			((s = () => {
				(_(), l(new Error("WHEN_CANCELLED")));
			}),
				(i = () => {
					(_(), l(new Error("WHEN_ABORTED")));
				}),
				e == null ||
					(c = e.signal) == null ||
					c.addEventListener == null ||
					c.addEventListener("abort", i),
				e != null && (u = e.signal) != null && u.aborted && i());
		}).finally(() => {
			var o;
			return e == null || (o = e.signal) == null || o.removeEventListener == null
				? void 0
				: o.removeEventListener("abort", i);
		});
	return ((r.cancel = s), r);
});
/** @line 3314 */
(resolve, reject) => {
	var _opts$signal2, _opts$signal3;
	let disposer = _when(
		predicate,
		resolve,
		assign({}, opts, {
			onError: reject,
		}),
	);
	cancel = () => {
		disposer();
		reject(new Error("WHEN_CANCELLED"));
	};
	abort = () => {
		disposer();
		reject(new Error("WHEN_ABORTED"));
	};
	opts == null ||
		(_opts$signal2 = opts.signal) == null ||
		_opts$signal2.addEventListener == null ||
		_opts$signal2.addEventListener("abort", abort);
	if (opts != null && (_opts$signal3 = opts.signal) != null && _opts$signal3.aborted) {
		abort();
	}
};
/** @line 3314 */
(o, l) => {
	var c, u;
	let _ = Xn(t, o, $({}, e, { onError: l }));
	((s = () => {
		(_(), l(new Error("WHEN_CANCELLED")));
	}),
		(i = () => {
			(_(), l(new Error("WHEN_ABORTED")));
		}),
		e == null ||
			(c = e.signal) == null ||
			c.addEventListener == null ||
			c.addEventListener("abort", i),
		e != null && (u = e.signal) != null && u.aborted && i());
};
/** @line 3314 */
(n, s) => {
	var a, o;
	let l = nl(e, n, u({}, t, { onError: s }));
	((r = () => {
		(l(), s(Error("WHEN_CANCELLED")));
	}),
		(i = () => {
			(l(), s(Error("WHEN_ABORTED")));
		}),
		null == t ||
			null == (a = t.signal) ||
			null == a.addEventListener ||
			a.addEventListener("abort", i),
		null != t && null != (o = t.signal) && o.aborted && i());
};
/** @line 3331 */
() => {
	var _opts$signal4;
	return opts == null ||
		(_opts$signal4 = opts.signal) == null ||
		_opts$signal4.removeEventListener == null
		? void 0
		: _opts$signal4.removeEventListener("abort", abort);
};
/** @line 3331 */
() => {
	var e;
	return null == t || null == (e = t.signal) || null == e.removeEventListener
		? void 0
		: e.removeEventListener("abort", i);
};
/** @line 3351 */
({
	method(target, name, value) {
		var _getAdm$set_;
		if (!isStringish(name)) {
			return false;
		}
		return (_getAdm$set_ = getAdm(target).set_(name, value, true)) != null ? _getAdm$set_ : true;
	},
});
/** @line 3351 */
({
	method(t, e, n) {
		var s;
		return Ze(e) ? ((s = le(t).set_(e, n, !0)) != null ? s : !0) : !1;
	},
});
/** @line 3359 */
({
	method(target, name) {
		var _getAdm$delete_;
		if (!isStringish(name)) {
			return false;
		}
		return (_getAdm$delete_ = getAdm(target).delete_(name, true)) != null ? _getAdm$delete_ : true;
	},
});
/** @line 3359 */
({
	method(t, e) {
		var n;
		return Ze(e) ? ((n = le(t).delete_(e, !0)) != null ? n : !0) : !1;
	},
});
/** @line 3379 */
(function asDynamicObservableObject(target, options) {
	var _target$$mobx, _target$$mobx$proxy_;
	target = asObservableObject(target, options);
	return (_target$$mobx$proxy_ = (_target$$mobx = target[$mobx]).proxy_) != null
		? _target$$mobx$proxy_
		: (_target$$mobx.proxy_ = new Proxy(target, objectProxyTraps));
});
/** @line 3379 */
(function Gi(t, e) {
	var n, s;
	return ((t = ge(t, e)), (s = (n = t[f]).proxy_) != null ? s : (n.proxy_ = new Proxy(t, qi)));
});
/** @line 3388 */
(function registerInterceptor(interceptable, handler) {
	let interceptors = interceptable.interceptors_;
	if (interceptors) {
		interceptors.push(handler);
	} else {
		interceptors = interceptable.interceptors_ = [handler];
	}
	return once(() => {
		const idx = interceptors.indexOf(handler);
		if (idx !== -1) {
			interceptors.splice(idx, 1);
		}
	});
});
/** @line 3388 */
(function Cn(t, e) {
	let n = t.interceptors_;
	return (
		n ? n.push(e) : (n = t.interceptors_ = [e]),
		Tt(() => {
			let s = n.indexOf(e);
			s !== -1 && n.splice(s, 1);
		})
	);
});
/** @line 3388 */
(function nc(e, t) {
	let n = e.interceptors_;
	return (
		n ? n.push(t) : (n = e.interceptors_ = [t]),
		y(() => {
			let e = n.indexOf(t);
			-1 !== e && n.splice(e, 1);
		})
	);
});
/** @line 3403 */
(function interceptChange(interceptable, change) {
	const prevU = untrackedStart();
	try {
		const interceptors = [...(interceptable.interceptors_ || [])];
		for (let i = 0, l = interceptors.length; i < l; i++) {
			change = interceptors[i](change);
			if (change && !change.type) {
				die(14);
			}
			if (!change) {
				break;
			}
		}
		return change;
	} finally {
		untrackedEnd(prevU);
	}
});
/** @line 3403 */
(function V(t, e) {
	let n = oe();
	try {
		let s = [...(t.interceptors_ || [])];
		for (let i = 0, r = s.length; i < r && ((e = s[i](e)), e && !e.type && h(14), !!e); i++);
		return e;
	} finally {
		F(n);
	}
});
/** @line 3403 */
(function nd(e, t) {
	let n = eZ();
	try {
		let n = [...(e.interceptors_ || [])];
		for (let e = 0, r = n.length; e < r && ((t = n[e](t)) && !t.type && l(14), t); e++);
		return t;
	} finally {
		e0(n);
	}
});
/** @line 3426 */
(function registerListener(listenable, handler) {
	let listeners = listenable.changeListeners_;
	if (listeners) {
		listeners.push(handler);
	} else {
		listeners = listenable.changeListeners_ = [handler];
	}
	return once(() => {
		const idx = listeners.indexOf(handler);
		if (idx !== -1) {
			listeners.splice(idx, 1);
		}
	});
});
/** @line 3426 */
(function Pn(t, e) {
	let n = t.changeListeners_;
	return (
		n ? n.push(e) : (n = t.changeListeners_ = [e]),
		Tt(() => {
			let s = n.indexOf(e);
			s !== -1 && n.splice(s, 1);
		})
	);
});
/** @line 3426 */
(function nf(e, t) {
	let n = e.changeListeners_;
	return (
		n ? n.push(t) : (n = e.changeListeners_ = [t]),
		y(() => {
			let e = n.indexOf(t);
			-1 !== e && n.splice(e, 1);
		})
	);
});
/** @line 3441 */
(function notifyListeners(listenable, change) {
	const prevU = untrackedStart();
	let listeners = listenable.changeListeners_;
	if (!listeners) {
		return;
	}
	listeners = listeners.slice();
	for (let i = 0, l = listeners.length; i < l; i++) {
		listeners[i](change);
	}
	untrackedEnd(prevU);
});
/** @line 3441 */
(function X(t, e) {
	let n = oe(),
		s = t.changeListeners_;
	if (s) {
		s = s.slice();
		for (let i = 0, r = s.length; i < r; i++) s[i](e);
		F(n);
	}
});
/** @line 3454 */
(function makeObservable(target, annotations, options) {
	initObservable(() => {
		const adm = asObservableObject(target, options)[$mobx];
		ownKeys(annotations).forEach((key) => make_(adm, key, annotations[key]));
	});
	return target;
});
/** @line 3454 */
(function Hi(t, e, n) {
	return (
		ae(() => {
			let s = ge(t, n)[f];
			ye(e).forEach((i) => Tn(s, i, e[i]));
		}),
		t
	);
});
/** @line 3455 */
() => {
	const adm = asObservableObject(target, options)[$mobx];
	ownKeys(annotations).forEach((key) => make_(adm, key, annotations[key]));
};
/** @line 3464 */
(function makeAutoObservable(target, overrides, options) {
	if (__MOBX_DEV__) {
		if (!isPlainObject(target) && !isPlainObject(getPrototypeOf(target))) {
			die(`'makeAutoObservable' can only be used for classes that don't have a superclass`);
		}
		if (isObservableObject(target)) {
			die(`makeAutoObservable can only be used on objects not already made observable`);
		}
	}
	if (isPlainObject(target)) {
		return extendObservable(target, target, overrides, options);
	}
	initObservable(() => {
		const adm = asObservableObject(target, options)[$mobx];
		if (!target[keysSymbol]) {
			const proto = getPrototypeOf(target);
			const keys2 = /* @__PURE__ */ new Set([...ownKeys(target), ...ownKeys(proto)]);
			keys2.delete("constructor");
			keys2.delete($mobx);
			addHiddenProp(proto, keysSymbol, keys2);
		}
		target[keysSymbol].forEach((key) =>
			make_(
				adm,
				key,
				// must pass "undefined" for { key: undefined }
				!overrides ? true : hasProp(overrides, key) ? overrides[key] : true,
			),
		);
	});
	return target;
});
/** @line 3464 */
(function Wi(t, e, n) {
	return q(t)
		? gt(t, t, e, n)
		: (ae(() => {
				let s = ge(t, n)[f];
				if (!t[Je]) {
					let i = ce(t),
						r = new Set([...ye(t), ...ye(i)]);
					(r.delete("constructor"), r.delete(f), It(i, Je, r));
				}
				t[Je].forEach((i) => Tn(s, i, e && R(e, i) ? e[i] : !0));
			}),
			t);
});
/** @line 3464 */
(function ng(e, t, n) {
	return A(e)
		? tK(e, e, t, n)
		: (nY(() => {
				let r = nq(e, n)[N];
				if (!e[np]) {
					let t = _(e),
						n = new Set([...R(e), ...R(t)]);
					(n.delete("constructor"), n.delete(N), j(t, np, n));
				}
				e[np].forEach((e) => ny(r, e, !t || !B(t, e) || t[e]));
			}),
			e);
});
/** @line 3478 */
() => {
	const adm = asObservableObject(target, options)[$mobx];
	if (!target[keysSymbol]) {
		const proto = getPrototypeOf(target);
		const keys2 = /* @__PURE__ */ new Set([...ownKeys(target), ...ownKeys(proto)]);
		keys2.delete("constructor");
		keys2.delete($mobx);
		addHiddenProp(proto, keysSymbol, keys2);
	}
	target[keysSymbol].forEach((key) =>
		make_(
			adm,
			key,
			// must pass "undefined" for { key: undefined }
			!overrides ? true : hasProp(overrides, key) ? overrides[key] : true,
		),
	);
};
/** @line 3478 */
() => {
	let s = ge(t, n)[f];
	if (!t[Je]) {
		let i = ce(t),
			r = new Set([...ye(t), ...ye(i)]);
		(r.delete("constructor"), r.delete(f), It(i, Je, r));
	}
	t[Je].forEach((i) => Tn(s, i, e && R(e, i) ? e[i] : !0));
};
/** @line 3478 */
() => {
	let r = nq(e, n)[N];
	if (!e[np]) {
		let t = _(e),
			n = new Set([...R(e), ...R(t)]);
		(n.delete("constructor"), n.delete(N), j(t, np, n));
	}
	e[np].forEach((e) => ny(r, e, !t || !B(t, e) || t[e]));
};
/** @line 3495 */
(function make_(adm, key, annotation) {
	if (annotation === true) {
		annotation = adm.defaultAnnotation_;
	}
	if (annotation === false) {
		return;
	}
	assertAnnotable(adm, annotation, key);
	if (!(key in adm.target_)) {
		die(1, annotation.annotationType_, `${adm.name_}.${key.toString()}`);
	}
	let source = adm.target_;
	while (source && source !== objectPrototype) {
		const descriptor = getDescriptor(source, key);
		if (descriptor) {
			const outcome = annotation.make_(adm, key, descriptor, source);
			if (outcome === 0) {
				return;
			}
			if (outcome === 1) {
				break;
			}
		}
		source = getPrototypeOf(source);
	}
	recordAnnotationApplied(adm, annotation, key);
});
/** @line 3495 */
(function Tn(t, e, n) {
	if ((n === !0 && (n = t.defaultAnnotation_), n === !1)) return;
	e in t.target_ || h(1, n.annotationType_, `${t.name_}.${e.toString()}`);
	let s = t.target_;
	for (; s && s !== Q;) {
		let i = rt(s, e);
		if (i) {
			let r = n.make_(t, e, i, s);
			if (r === 0) return;
			if (r === 1) break;
		}
		s = ce(s);
	}
});
/** @line 3495 */
(function ny(e, t, n) {
	if ((!0 === n && (n = e.defaultAnnotation_), !1 === n)) return;
	(nF(e, n, t), t in e.target_ || l(1, n.annotationType_, `${e.name_}.${t.toString()}`));
	let r = e.target_;
	for (; r && r !== d;) {
		let i = h(r, t);
		if (i) {
			let s = n.make_(e, t, i, r);
			if (0 === s) return;
			if (1 === s) break;
		}
		r = _(r);
	}
});
/** @line 3527 */
({
	method(target, name) {
		const adm = target[$mobx];
		if (name === $mobx) {
			return adm;
		}
		if (name === "length") {
			return adm.getArrayLength_();
		}
		if (typeof name === "string" && !isNaN(name)) {
			return adm.get_(parseInt(name));
		}
		if (hasProp(arrayExtensions, name)) {
			return arrayExtensions[name];
		}
		return target[name];
	},
});
/** @line 3527 */
({
	method(t, e) {
		let n = t[f];
		return e === f
			? n
			: e === "length"
				? n.getArrayLength_()
				: typeof e == "string" && !isNaN(e)
					? n.get_(parseInt(e))
					: R(nt, e)
						? nt[e]
						: t[e];
	},
});
/** @line 3527 */
({
	method(e, t) {
		let n = e[N];
		return t === N
			? n
			: "length" === t
				? n.getArrayLength_()
				: "string" != typeof t || isNaN(t)
					? B(nA, t)
						? nA[t]
						: e[t]
					: n.get_(parseInt(t));
	},
});
/** @line 3543 */
({
	method(target, name, value) {
		const adm = target[$mobx];
		if (name === "length") {
			adm.setArrayLength_(value);
		} else if (typeof name === "symbol" || isNaN(name)) {
			target[name] = value;
		} else {
			adm.set_(parseInt(name), value);
		}
		return true;
	},
});
/** @line 3543 */
({
	method(t, e, n) {
		let s = t[f];
		return (
			e === "length"
				? s.setArrayLength_(n)
				: typeof e == "symbol" || isNaN(e)
					? (t[e] = n)
					: s.set_(parseInt(e), n),
			!0
		);
	},
});
/** @line 3543 */
({
	method(e, t, n) {
		let r = e[N];
		return (
			"length" === t
				? r.setArrayLength_(n)
				: "symbol" == typeof t || isNaN(t)
					? (e[t] = n)
					: r.set_(parseInt(t), n),
			!0
		);
	},
});
/** @line 3560 */
({
	method(
		name = __MOBX_DEV__ ? "ObservableArray@" + getNextId() : "ObservableArray",
		enhancer,
		owned_,
	) {
		this.owned_ = void 0;
		this.atom_ = void 0;
		this.values_ = [];
		this.interceptors_ = void 0;
		this.changeListeners_ = void 0;
		this.enhancer_ = void 0;
		this.dehancer = void 0;
		this.proxy_ = void 0;
		this.lastKnownLength_ = 0;
		this.owned_ = owned_;
		this.atom_ = new Atom(name);
		this.enhancer_ = (newV, oldV) =>
			enhancer(newV, oldV, __MOBX_DEV__ ? name + "[..]" : "ObservableArray[..]");
	},
});
/** @line 3560 */
({
	method(e = "ObservableArray", n, s) {
		((this.owned_ = void 0),
			(this.atom_ = void 0),
			(this.values_ = []),
			(this.interceptors_ = void 0),
			(this.changeListeners_ = void 0),
			(this.enhancer_ = void 0),
			(this.dehancer = void 0),
			(this.proxy_ = void 0),
			(this.lastKnownLength_ = 0),
			(this.owned_ = s),
			(this.atom_ = new ne(e)),
			(this.enhancer_ = (i, r) => n(i, r, "ObservableArray[..]")));
	},
});
/** @line 3591 */
({
	method(newLength) {
		if (!Number.isInteger(newLength) || newLength < 0) {
			die(40, newLength);
		}
		let currentLength = this.values_.length;
		if (newLength === currentLength) {
			return;
		} else if (newLength > currentLength) {
			const newItems = arrayFrom({
				length: newLength - currentLength,
			});
			this.spliceWithArray_(currentLength, 0, newItems);
		} else {
			this.spliceWithArray_(newLength, currentLength - newLength);
		}
	},
});
/** @line 3591 */
({
	method(e) {
		(!Number.isInteger(e) || e < 0) && h(40, e);
		let n = this.values_.length;
		if (e !== n)
			if (e > n) {
				let s = C({ length: e - n });
				this.spliceWithArray_(n, 0, s);
			} else this.spliceWithArray_(e, n - e);
	},
});
/** @line 3613 */
({
	method(index, deleteCount, newItems) {
		checkIfStateModificationsAreAllowed(this.atom_);
		const length = this.values_.length;
		if (index === void 0) {
			index = 0;
		} else if (index > length) {
			index = length;
		} else if (index < 0) {
			index = Math.max(0, length + index);
		}
		if (arguments.length === 1) {
			deleteCount = length - index;
		} else if (deleteCount === void 0 || deleteCount === null) {
			deleteCount = 0;
		} else {
			deleteCount = Math.max(0, Math.min(deleteCount, length - index));
		}
		if (newItems === void 0) {
			newItems = EMPTY_ARRAY;
		}
		if (hasInterceptors(this)) {
			const change = interceptChange(this, {
				object: this.proxy_,
				type: SPLICE,
				index,
				removedCount: deleteCount,
				added: newItems,
			});
			if (!change) {
				return EMPTY_ARRAY;
			}
			deleteCount = change.removedCount;
			newItems = change.added;
		}
		newItems = newItems.length === 0 ? newItems : newItems.map((v) => this.enhancer_(v, void 0));
		if (__MOBX_DEV__) {
			const lengthDelta = newItems.length - deleteCount;
			this.updateArrayLength_(length, lengthDelta);
		}
		const res = this.spliceItemsIntoValues_(index, deleteCount, newItems);
		if (deleteCount !== 0 || newItems.length !== 0) {
			this.notifyArraySplice_(index, newItems, res);
		}
		return this.dehanceValues_(res);
	},
});
/** @line 3613 */
({
	method(e, n, s) {
		this.atom_;
		let i = this.values_.length;
		if (
			(e === void 0 ? (e = 0) : e > i ? (e = i) : e < 0 && (e = Math.max(0, i + e)),
			arguments.length === 1
				? (n = i - e)
				: n == null
					? (n = 0)
					: (n = Math.max(0, Math.min(n, i - e))),
			s === void 0 && (s = Ye),
			M(this))
		) {
			let o = V(this, { object: this.proxy_, type: Bt, index: e, removedCount: n, added: s });
			if (!o) return Ye;
			((n = o.removedCount), (s = o.added));
		}
		s = s.length === 0 ? s : s.map((o) => this.enhancer_(o, void 0));
		let r = this.spliceItemsIntoValues_(e, n, s);
		return (
			(n !== 0 || s.length !== 0) && this.notifyArraySplice_(e, s, r), this.dehanceValues_(r)
		);
	},
});
/** @line 3613 */
({
	method(e, t, n) {
		eX(this.atom_);
		let r = this.values_.length;
		if (
			(void 0 === e ? (e = 0) : e > r ? (e = r) : e < 0 && (e = Math.max(0, r + e)),
			(t = 1 == arguments.length ? r - e : null == t ? 0 : Math.max(0, Math.min(t, r - e))),
			void 0 === n && (n = b),
			nh(this))
		) {
			let r = nd(this, { object: this.proxy_, type: nm, index: e, removedCount: t, added: n });
			if (!r) return b;
			((t = r.removedCount), (n = r.added));
		}
		n = 0 === n.length ? n : n.map((e) => this.enhancer_(e, void 0));
		let i = this.spliceItemsIntoValues_(e, t, n);
		return (
			(0 !== t || 0 !== n.length) && this.notifyArraySplice_(e, n, i), this.dehanceValues_(i)
		);
	},
});
/** @line 3658 */
({
	method(index, deleteCount, newItems) {
		if (newItems.length < MAX_SPLICE_SIZE) {
			return this.values_.splice(index, deleteCount, ...newItems);
		} else {
			const res = this.values_.slice(index, index + deleteCount);
			let oldItems = this.values_.slice(index + deleteCount);
			this.values_.length += newItems.length - deleteCount;
			for (let i = 0; i < newItems.length; i++) {
				this.values_[index + i] = newItems[i];
			}
			for (let i = 0; i < oldItems.length; i++) {
				this.values_[index + newItems.length + i] = oldItems[i];
			}
			return res;
		}
	},
});
/** @line 3658 */
({
	method(e, n, s) {
		if (s.length < Ji) return this.values_.splice(e, n, ...s);
		{
			let i = this.values_.slice(e, e + n),
				r = this.values_.slice(e + n);
			this.values_.length += s.length - n;
			for (let o = 0; o < s.length; o++) this.values_[e + o] = s[o];
			for (let o = 0; o < r.length; o++) this.values_[e + s.length + o] = r[o];
			return i;
		}
	},
});
/** @line 3677 */
({
	method(index, newValue, oldValue) {
		const notifySpy = __MOBX_DEV__ && !this.owned_ && isSpyEnabled();
		const notify = hasListeners(this);
		const change =
			notify || notifySpy
				? {
						observableKind: "array",
						object: this.proxy_,
						type: UPDATE,
						debugObjectName: this.atom_.name_,
						index,
						newValue,
						oldValue,
					}
				: null;
		if (__MOBX_DEV__ && notifySpy) {
			spyReportStart(change);
		}
		this.atom_.reportChanged();
		if (notify) {
			notifyListeners(this, change);
		}
		if (__MOBX_DEV__ && notifySpy) {
			spyReportEnd();
		}
	},
});
/** @line 3677 */
({
	method(e, n, s) {
		let r = x(this),
			o = r
				? {
						observableKind: "array",
						object: this.proxy_,
						type: K,
						debugObjectName: this.atom_.name_,
						index: e,
						newValue: n,
						oldValue: s,
					}
				: null;
		(this.atom_.reportChanged(), r && X(this, o));
	},
});
/** @line 3702 */
({
	method(index, added, removed) {
		const notifySpy = __MOBX_DEV__ && !this.owned_ && isSpyEnabled();
		const notify = hasListeners(this);
		const change =
			notify || notifySpy
				? {
						observableKind: "array",
						object: this.proxy_,
						debugObjectName: this.atom_.name_,
						type: SPLICE,
						index,
						removed,
						added,
						removedCount: removed.length,
						addedCount: added.length,
					}
				: null;
		if (__MOBX_DEV__ && notifySpy) {
			spyReportStart(change);
		}
		this.atom_.reportChanged();
		if (notify) {
			notifyListeners(this, change);
		}
		if (__MOBX_DEV__ && notifySpy) {
			spyReportEnd();
		}
	},
});
/** @line 3702 */
({
	method(e, n, s) {
		let r = x(this),
			o = r
				? {
						observableKind: "array",
						object: this.proxy_,
						debugObjectName: this.atom_.name_,
						type: Bt,
						index: e,
						removed: s,
						added: n,
						removedCount: s.length,
						addedCount: n.length,
					}
				: null;
		(this.atom_.reportChanged(), r && X(this, o));
	},
});
/** @line 3732 */
({
	method(index, newValue) {
		const values2 = this.values_;
		if (index < values2.length) {
			checkIfStateModificationsAreAllowed(this.atom_);
			const oldValue = values2[index];
			if (hasInterceptors(this)) {
				const change = interceptChange(this, {
					type: UPDATE,
					object: this.proxy_,
					// since "this" is the real array we need to pass its proxy
					index,
					newValue,
				});
				if (!change) {
					return;
				}
				newValue = change.newValue;
			}
			newValue = this.enhancer_(newValue, oldValue);
			const changed = newValue !== oldValue;
			if (changed) {
				values2[index] = newValue;
				this.notifyArrayChildUpdate_(index, newValue, oldValue);
			}
		} else {
			const newItems = arrayFrom({
				length: index + 1 - values2.length,
			});
			newItems[newItems.length - 1] = newValue;
			this.spliceWithArray_(values2.length, 0, newItems);
		}
	},
});
/** @line 3732 */
({
	method(e, n) {
		let s = this.values_;
		if (e < s.length) {
			this.atom_;
			let i = s[e];
			if (M(this)) {
				let o = V(this, { type: K, object: this.proxy_, index: e, newValue: n });
				if (!o) return;
				n = o.newValue;
			}
			((n = this.enhancer_(n, i)), n !== i && ((s[e] = n), this.notifyArrayChildUpdate_(e, n, i)));
		} else {
			let i = C({ length: e + 1 - s.length });
			((i[i.length - 1] = n), this.spliceWithArray_(s.length, 0, i));
		}
	},
});
/** @line 3732 */
({
	method(e, t) {
		let n = this.values_;
		if (e < n.length) {
			eX(this.atom_);
			let r = n[e];
			if (nh(this)) {
				let n = nd(this, { type: nO, object: this.proxy_, index: e, newValue: t });
				if (!n) return;
				t = n.newValue;
			}
			(t = this.enhancer_(t, r)) !== r && ((n[e] = t), this.notifyArrayChildUpdate_(e, t, r));
		} else {
			let r = f({ length: e + 1 - n.length });
			((r[r.length - 1] = t), this.spliceWithArray_(n.length, 0, r));
		}
	},
});
/** @line 3769 */
(function createObservableArray(
	initialValues,
	enhancer,
	name = __MOBX_DEV__ ? "ObservableArray@" + getNextId() : "ObservableArray",
	owned = false,
) {
	return initObservable(() => {
		const adm = new ObservableArrayAdministration(name, enhancer, owned);
		addHiddenFinalProp(adm.values_, $mobx, adm);
		const proxy = new Proxy(adm.values_, arrayTraps);
		adm.proxy_ = proxy;
		if (initialValues && initialValues.length) {
			adm.spliceWithArray_(0, 0, initialValues);
		}
		return proxy;
	});
});
/** @line 3769 */
(function Zi(t, e, n = "ObservableArray", s = !1) {
	return ae(() => {
		let i = new Ce(n, e, s);
		Fn(i.values_, f, i);
		let r = new Proxy(i.values_, Yi);
		return ((i.proxy_ = r), t && t.length && i.spliceWithArray_(0, 0, t), r);
	});
});
/** @line 3770 */
() => {
	const adm = new ObservableArrayAdministration(name, enhancer, owned);
	addHiddenFinalProp(adm.values_, $mobx, adm);
	const proxy = new Proxy(adm.values_, arrayTraps);
	adm.proxy_ = proxy;
	if (initialValues && initialValues.length) {
		adm.spliceWithArray_(0, 0, initialValues);
	}
	return proxy;
};
/** @line 3770 */
() => {
	let i = new Ce(n, e, s);
	Fn(i.values_, f, i);
	let r = new Proxy(i.values_, Yi);
	return ((i.proxy_ = r), t && t.length && i.spliceWithArray_(0, 0, t), r);
};
/** @line 3770 */
() => {
	let i = new nS(n, t, r);
	c(i.values_, N, { enumerable: !1, writable: !1, configurable: !0, value: i });
	let s = new Proxy(i.values_, nw);
	return ((i.proxy_ = s), e && e.length && i.spliceWithArray_(0, 0, e), s);
};
/** @line 3800 */
({
	method(index, deleteCount, ...newItems) {
		const adm = this[$mobx];
		switch (arguments.length) {
			case 0:
				return [];
			case 1:
				return adm.spliceWithArray_(index);
			case 2:
				return adm.spliceWithArray_(index, deleteCount);
		}
		return adm.spliceWithArray_(index, deleteCount, newItems);
	},
});
/** @line 3840 */
({
	method() {
		if (globalState.trackingDerivation) {
			die(37, "sort");
		}
		const copy = this.slice();
		copy.sort.apply(copy, arguments);
		this.replace(copy);
		return this;
	},
});
/** @line 3840 */
({
	method() {
		a.trackingDerivation && h(37, "sort");
		let t = this.slice();
		return (t.sort.apply(t, arguments), this.replace(t), this);
	},
});
/** @line 3851 */
({
	method(value) {
		const adm = this[$mobx];
		const idx = adm.dehanceValues_(adm.values_).indexOf(value);
		if (idx > -1) {
			this.splice(idx, 1);
			return true;
		}
		return false;
	},
});
/** @line 3851 */
({
	method(t) {
		let e = this[f],
			n = e.dehanceValues_(e.values_).indexOf(t);
		return n > -1 ? (this.splice(n, 1), !0) : !1;
	},
});
/** @line 3851 */
({
	method(e) {
		let t = this[N],
			n = t.dehanceValues_(t.values_).indexOf(e);
		return n > -1 && (this.splice(n, 1), !0);
	},
});
/** @line 3900 */
(function simpleFunc(funcName) {
	return function () {
		const adm = this[$mobx];
		adm.atom_.reportObserved();
		const dehancedValues = adm.dehanceValues_(adm.values_);
		return dehancedValues[funcName].apply(dehancedValues, arguments);
	};
});
/** @line 3901 */
(function () {
	const adm = this[$mobx];
	adm.atom_.reportObserved();
	const dehancedValues = adm.dehanceValues_(adm.values_);
	return dehancedValues[funcName].apply(dehancedValues, arguments);
});
/** @line 3909 */
(function mapLikeFunc(funcName) {
	return function (callback, thisArg) {
		const adm = this[$mobx];
		adm.atom_.reportObserved();
		const dehancedValues = adm.dehanceValues_(adm.values_);
		return dehancedValues[funcName]((element, index) => {
			return callback.call(thisArg, element, index, this);
		});
	};
});
/** @line 3909 */
(function T(t) {
	return function (e, n) {
		let s = this[f];
		return (
			s.atom_.reportObserved(), s.dehanceValues_(s.values_)[t]((r, o) => e.call(n, r, o, this))
		);
	};
});
/** @line 3910 */
(function (callback, thisArg) {
	const adm = this[$mobx];
	adm.atom_.reportObserved();
	const dehancedValues = adm.dehanceValues_(adm.values_);
	return dehancedValues[funcName]((element, index) => {
		return callback.call(thisArg, element, index, this);
	});
});
/** @line 3910 */
(function (e, n) {
	let s = this[f];
	return (
		s.atom_.reportObserved(), s.dehanceValues_(s.values_)[t]((r, o) => e.call(n, r, o, this))
	);
});
/** @line 3920 */
(function reduceLikeFunc(funcName) {
	return function () {
		const adm = this[$mobx];
		adm.atom_.reportObserved();
		const dehancedValues = adm.dehanceValues_(adm.values_);
		const callback = arguments[0];
		arguments[0] = (accumulator, currentValue, index) => {
			return callback(accumulator, currentValue, index, this);
		};
		return dehancedValues[funcName].apply(dehancedValues, arguments);
	};
});
/** @line 3920 */
(function Nn(t) {
	return function () {
		let e = this[f];
		e.atom_.reportObserved();
		let n = e.dehanceValues_(e.values_),
			s = arguments[0];
		return ((arguments[0] = (i, r, o) => s(i, r, o, this)), n[t].apply(n, arguments));
	};
});
/** @line 3921 */
(function () {
	const adm = this[$mobx];
	adm.atom_.reportObserved();
	const dehancedValues = adm.dehanceValues_(adm.values_);
	const callback = arguments[0];
	arguments[0] = (accumulator, currentValue, index) => {
		return callback(accumulator, currentValue, index, this);
	};
	return dehancedValues[funcName].apply(dehancedValues, arguments);
});
/** @line 3921 */
(function () {
	let e = this[f];
	e.atom_.reportObserved();
	let n = e.dehanceValues_(e.values_),
		s = arguments[0];
	return ((arguments[0] = (i, r, o) => s(i, r, o, this)), n[t].apply(n, arguments));
});
/** @line 3944 */
({
	method(
		initialData,
		enhancer_ = deepEnhancer,
		name_ = __MOBX_DEV__ ? "ObservableMap@" + getNextId() : "ObservableMap",
	) {
		this.enhancer_ = void 0;
		this.name_ = void 0;
		this[$mobx] = ObservableMapMarker;
		this.data_ = void 0;
		this.hasMap_ = void 0;
		this.keysAtom_ = void 0;
		this.interceptors_ = void 0;
		this.changeListeners_ = void 0;
		this.dehancer = void 0;
		this.enhancer_ = enhancer_;
		this.name_ = name_;
		initObservable(() => {
			this.keysAtom_ = createAtom(__MOBX_DEV__ ? `${this.name_}.keys()` : "ObservableMap.keys()");
			this.data_ = /* @__PURE__ */ new Map();
			this.hasMap_ = /* @__PURE__ */ new Map();
			if (initialData) {
				this.merge(initialData);
			}
		});
	},
});
/** @line 3944 */
({
	method(e, n = se, s = "ObservableMap") {
		((this.enhancer_ = void 0),
			(this.name_ = void 0),
			(this[f] = Qi),
			(this.data_ = void 0),
			(this.hasMap_ = void 0),
			(this.keysAtom_ = void 0),
			(this.interceptors_ = void 0),
			(this.changeListeners_ = void 0),
			(this.dehancer = void 0),
			(this.enhancer_ = n),
			(this.name_ = s),
			ae(() => {
				((this.keysAtom_ = lt("ObservableMap.keys()")),
					(this.data_ = new Map()),
					(this.hasMap_ = new Map()),
					e && this.merge(e));
			}));
	},
});
/** @line 3957 */
() => {
	this.keysAtom_ = createAtom(__MOBX_DEV__ ? `${this.name_}.keys()` : "ObservableMap.keys()");
	this.data_ = /* @__PURE__ */ new Map();
	this.hasMap_ = /* @__PURE__ */ new Map();
	if (initialData) {
		this.merge(initialData);
	}
};
/** @line 3957 */
() => {
	((this.keysAtom_ = lt("ObservableMap.keys()")),
		(this.data_ = new Map()),
		(this.hasMap_ = new Map()),
		e && this.merge(e));
};
/** @line 3969 */
({
	method(key) {
		if (!globalState.trackingDerivation) {
			return this.has_(key);
		}
		let entry = this.hasMap_.get(key);
		if (!entry) {
			const newEntry = (entry = new ObservableValue(
				this.has_(key),
				referenceEnhancer,
				__MOBX_DEV__ ? `${this.name_}.${stringifyKey(key)}?` : "ObservableMap.key?",
				false,
			));
			this.hasMap_.set(key, newEntry);
			newEntry.onBUOL = /* @__PURE__ */ new Set([() => this.hasMap_.delete(key)]);
		}
		return entry.get();
	},
});
/** @line 3969 */
({
	method(e) {
		if (!a.trackingDerivation) return this.has_(e);
		let n = this.hasMap_.get(e);
		if (!n) {
			let s = (n = new L(this.has_(e), je, "ObservableMap.key?", !1));
			(this.hasMap_.set(e, s), (s.onBUOL = new Set([() => this.hasMap_.delete(e)])));
		}
		return n.get();
	},
});
/** @line 3981 */
({
	method(key, value) {
		const hasKey = this.has_(key);
		if (hasInterceptors(this)) {
			const change = interceptChange(this, {
				type: hasKey ? UPDATE : ADD,
				object: this,
				newValue: value,
				name: key,
			});
			if (!change) {
				return this;
			}
			value = change.newValue;
		}
		if (hasKey) {
			this.updateValue_(key, value);
		} else {
			this.addValue_(key, value);
		}
		return this;
	},
});
/** @line 3981 */
({
	method(e, n) {
		let s = this.has_(e);
		if (M(this)) {
			let i = V(this, { type: s ? K : J, object: this, newValue: n, name: e });
			if (!i) return this;
			n = i.newValue;
		}
		return (s ? this.updateValue_(e, n) : this.addValue_(e, n), this);
	},
});
/** @line 4002 */
({
	method(key) {
		checkIfStateModificationsAreAllowed(this.keysAtom_);
		if (hasInterceptors(this)) {
			const change = interceptChange(this, {
				type: DELETE,
				object: this,
				name: key,
			});
			if (!change) {
				return false;
			}
		}
		if (this.has_(key)) {
			const notifySpy = __MOBX_DEV__ && isSpyEnabled();
			const notify = hasListeners(this);
			const change =
				notify || notifySpy
					? {
							observableKind: "map",
							debugObjectName: this.name_,
							type: DELETE,
							object: this,
							oldValue: this.data_.get(key).value_,
							name: key,
						}
					: null;
			if (__MOBX_DEV__ && notifySpy) {
				spyReportStart(change);
			}
			transaction(() => {
				var _this$hasMap_$get;
				this.keysAtom_.reportChanged();
				(_this$hasMap_$get = this.hasMap_.get(key)) == null || _this$hasMap_$get.set(false);
				const observable2 = this.data_.get(key);
				observable2.setNewValue_(void 0);
				this.data_.delete(key);
			});
			if (notify) {
				notifyListeners(this, change);
			}
			if (__MOBX_DEV__ && notifySpy) {
				spyReportEnd();
			}
			return true;
		}
		return false;
	},
});
/** @line 4002 */
({
	method(e) {
		if ((this.keysAtom_, M(this) && !V(this, { type: Pe, object: this, name: e }))) return !1;
		if (this.has_(e)) {
			let s = x(this),
				i = s
					? {
							observableKind: "map",
							debugObjectName: this.name_,
							type: Pe,
							object: this,
							oldValue: this.data_.get(e).value_,
							name: e,
						}
					: null;
			return (
				j(() => {
					var r;
					(this.keysAtom_.reportChanged(),
						(r = this.hasMap_.get(e)) == null || r.set(!1),
						this.data_.get(e).setNewValue_(void 0),
						this.data_.delete(e));
				}),
				s && X(this, i),
				!0
			);
		}
		return !1;
	},
});
/** @line 4002 */
({
	method(e) {
		if ((eX(this.keysAtom_), nh(this) && !nd(this, { type: nB, object: this, name: e }))) return !1;
		if (this.has_(e)) {
			let t = n_(this),
				n = t
					? {
							observableKind: "map",
							debugObjectName: this.name_,
							type: nB,
							object: this,
							oldValue: this.data_.get(e).value_,
							name: e,
						}
					: null;
			return (
				na(() => {
					var t;
					(this.keysAtom_.reportChanged(),
						null == (t = this.hasMap_.get(e)) || t.set(!1),
						this.data_.get(e).setNewValue_(void 0),
						this.data_.delete(e));
				}),
				t && nv(this, n),
				!0
			);
		}
		return !1;
	},
});
/** @line 4028 */
() => {
	var _this$hasMap_$get;
	this.keysAtom_.reportChanged();
	(_this$hasMap_$get = this.hasMap_.get(key)) == null || _this$hasMap_$get.set(false);
	const observable2 = this.data_.get(key);
	observable2.setNewValue_(void 0);
	this.data_.delete(key);
};
/** @line 4028 */
() => {
	var r;
	(this.keysAtom_.reportChanged(),
		(r = this.hasMap_.get(e)) == null || r.set(!1),
		this.data_.get(e).setNewValue_(void 0),
		this.data_.delete(e));
};
/** @line 4028 */
() => {
	var t;
	(this.keysAtom_.reportChanged(),
		null == (t = this.hasMap_.get(e)) || t.set(!1),
		this.data_.get(e).setNewValue_(void 0),
		this.data_.delete(e));
};
/** @line 4046 */
({
	method(key, newValue) {
		const observable2 = this.data_.get(key);
		newValue = observable2.prepareNewValue_(newValue);
		if (newValue !== globalState.UNCHANGED) {
			const notifySpy = __MOBX_DEV__ && isSpyEnabled();
			const notify = hasListeners(this);
			const change =
				notify || notifySpy
					? {
							observableKind: "map",
							debugObjectName: this.name_,
							type: UPDATE,
							object: this,
							oldValue: observable2.value_,
							name: key,
							newValue,
						}
					: null;
			if (__MOBX_DEV__ && notifySpy) {
				spyReportStart(change);
			}
			observable2.setNewValue_(newValue);
			if (notify) {
				notifyListeners(this, change);
			}
			if (__MOBX_DEV__ && notifySpy) {
				spyReportEnd();
			}
		}
	},
});
/** @line 4046 */
({
	method(e, n) {
		let s = this.data_.get(e);
		if (((n = s.prepareNewValue_(n)), n !== a.UNCHANGED)) {
			let r = x(this),
				o = r
					? {
							observableKind: "map",
							debugObjectName: this.name_,
							type: K,
							object: this,
							oldValue: s.value_,
							name: e,
							newValue: n,
						}
					: null;
			(s.setNewValue_(n), r && X(this, o));
		}
	},
});
/** @line 4046 */
({
	method(e, t) {
		let n = this.data_.get(e);
		if ((t = n.prepareNewValue_(t)) !== e5.UNCHANGED) {
			let r = n_(this),
				i = r
					? {
							observableKind: "map",
							debugObjectName: this.name_,
							type: nO,
							object: this,
							oldValue: n.value_,
							name: e,
							newValue: t,
						}
					: null;
			(n.setNewValue_(t), r && nv(this, i));
		}
	},
});
/** @line 4073 */
({
	method(key, newValue) {
		checkIfStateModificationsAreAllowed(this.keysAtom_);
		transaction(() => {
			var _this$hasMap_$get2;
			const observable2 = new ObservableValue(
				newValue,
				this.enhancer_,
				__MOBX_DEV__ ? `${this.name_}.${stringifyKey(key)}` : "ObservableMap.key",
				false,
			);
			this.data_.set(key, observable2);
			newValue = observable2.value_;
			(_this$hasMap_$get2 = this.hasMap_.get(key)) == null || _this$hasMap_$get2.set(true);
			this.keysAtom_.reportChanged();
		});
		const notifySpy = __MOBX_DEV__ && isSpyEnabled();
		const notify = hasListeners(this);
		const change =
			notify || notifySpy
				? {
						observableKind: "map",
						debugObjectName: this.name_,
						type: ADD,
						object: this,
						name: key,
						newValue,
					}
				: null;
		if (__MOBX_DEV__ && notifySpy) {
			spyReportStart(change);
		}
		if (notify) {
			notifyListeners(this, change);
		}
		if (__MOBX_DEV__ && notifySpy) {
			spyReportEnd();
		}
	},
});
/** @line 4073 */
({
	method(e, n) {
		(this.keysAtom_,
			j(() => {
				var o;
				let l = new L(n, this.enhancer_, "ObservableMap.key", !1);
				(this.data_.set(e, l),
					(n = l.value_),
					(o = this.hasMap_.get(e)) == null || o.set(!0),
					this.keysAtom_.reportChanged());
			}));
		let s = !1,
			i = x(this),
			r =
				i || s
					? {
							observableKind: "map",
							debugObjectName: this.name_,
							type: J,
							object: this,
							name: e,
							newValue: n,
						}
					: null;
		i && X(this, r);
	},
});
/** @line 4075 */
() => {
	var _this$hasMap_$get2;
	const observable2 = new ObservableValue(
		newValue,
		this.enhancer_,
		__MOBX_DEV__ ? `${this.name_}.${stringifyKey(key)}` : "ObservableMap.key",
		false,
	);
	this.data_.set(key, observable2);
	newValue = observable2.value_;
	(_this$hasMap_$get2 = this.hasMap_.get(key)) == null || _this$hasMap_$get2.set(true);
	this.keysAtom_.reportChanged();
};
/** @line 4075 */
() => {
	var o;
	let l = new L(n, this.enhancer_, "ObservableMap.key", !1);
	(this.data_.set(e, l),
		(n = l.value_),
		(o = this.hasMap_.get(e)) == null || o.set(!0),
		this.keysAtom_.reportChanged());
};
/** @line 4075 */
() => {
	var n;
	let r = new eU(t, this.enhancer_, "ObservableMap.key", !1);
	(this.data_.set(e, r),
		(t = r.value_),
		null == (n = this.hasMap_.get(e)) || n.set(!0),
		this.keysAtom_.reportChanged());
};
/** @line 4103 */
({
	method(key) {
		if (this.has(key)) {
			return this.dehanceValue_(this.data_.get(key).get());
		}
		return this.dehanceValue_(void 0);
	},
});
/** @line 4131 */
({
	method() {
		const self = this;
		const keys2 = this.keys();
		return makeIterableForMap({
			next() {
				const { done, value } = keys2.next();
				return {
					done,
					value: done ? void 0 : self.get(value),
				};
			},
		});
	},
});
/** @line 4131 */
({
	method() {
		let e = this,
			n = this.keys();
		return Mt({
			next() {
				let { done: s, value: i } = n.next();
				return { done: s, value: s ? void 0 : e.get(i) };
			},
		});
	},
});
/** @line 4147 */
({
	method() {
		const self = this;
		const keys2 = this.keys();
		return makeIterableForMap({
			next() {
				const { done, value } = keys2.next();
				return {
					done,
					value: done ? void 0 : [value, self.get(value)],
				};
			},
		});
	},
});
/** @line 4147 */
({
	method() {
		let e = this,
			n = this.keys();
		return Mt({
			next() {
				let { done: s, value: i } = n.next();
				return { done: s, value: s ? void 0 : [i, e.get(i)] };
			},
		});
	},
});
/** @line 4151 */
({
	method() {
		const { done, value } = keys2.next();
		return {
			done,
			value: done ? void 0 : [value, self.get(value)],
		};
	},
});
/** @line 4172 */
({
	method(other) {
		if (isObservableMap(other)) {
			other = new Map(other);
		}
		transaction(() => {
			if (isPlainObject(other)) {
				getPlainObjectKeys(other).forEach((key) => this.set(key, other[key]));
			} else if (isArray(other)) {
				other.forEach(([key, value]) => this.set(key, value));
			} else if (isES6Map(other)) {
				if (!isPlainES6Map(other)) {
					die(19, other);
				}
				other.forEach((value, key) => this.set(key, value));
			} else if (other !== null && other !== void 0) {
				die(20, other);
			}
		});
		return this;
	},
});
/** @line 4172 */
({
	method(e) {
		return (
			v(e) && (e = new Map(e)),
			j(() => {
				q(e)
					? Gn(e).forEach((n) => this.set(n, e[n]))
					: pe(e)
						? e.forEach(([n, s]) => this.set(n, s))
						: be(e)
							? (qn(e) || h(19, e), e.forEach((n, s) => this.set(s, n)))
							: e != null && h(20, e);
			}),
			this
		);
	},
});
/** @line 4176 */
() => {
	if (isPlainObject(other)) {
		getPlainObjectKeys(other).forEach((key) => this.set(key, other[key]));
	} else if (isArray(other)) {
		other.forEach(([key, value]) => this.set(key, value));
	} else if (isES6Map(other)) {
		if (!isPlainES6Map(other)) {
			die(19, other);
		}
		other.forEach((value, key) => this.set(key, value));
	} else if (other !== null && other !== void 0) {
		die(20, other);
	}
};
/** @line 4176 */
() => {
	q(e)
		? Gn(e).forEach((n) => this.set(n, e[n]))
		: pe(e)
			? e.forEach(([n, s]) => this.set(n, s))
			: be(e)
				? (qn(e) || h(19, e), e.forEach((n, s) => this.set(s, n)))
				: e != null && h(20, e);
};
/** @line 4176 */
() => {
	if (A(e)) {
		var t;
		let n, r;
		((n = Object.keys((t = e))),
		!(r = Object.getOwnPropertySymbols(t)).length
			? n
			: [...n, ...r.filter((e) => d.propertyIsEnumerable.call(t, e))]).forEach((t) =>
			this.set(t, e[t]),
		);
	} else if (v(e)) e.forEach(([e, t]) => this.set(e, t));
	else if (E(e)) {
		let t, n;
		((t = _(e)), (n = _(t)), null !== _(n) && l(19, e), e.forEach((e, t) => this.set(t, e)));
	} else null != e && l(20, e);
};
/** @line 4192 */
({
	method() {
		transaction(() => {
			untracked(() => {
				for (const key of this.keys()) {
					this.delete(key);
				}
			});
		});
	},
});
/** @line 4201 */
({
	method(values2) {
		transaction(() => {
			const replacementMap = convertToMap(values2);
			const orderedData = /* @__PURE__ */ new Map();
			let keysReportChangedCalled = false;
			for (const key of this.data_.keys()) {
				if (!replacementMap.has(key)) {
					const deleted = this.delete(key);
					if (deleted) {
						keysReportChangedCalled = true;
					} else {
						const value = this.data_.get(key);
						orderedData.set(key, value);
					}
				}
			}
			for (const [key, value] of replacementMap.entries()) {
				const keyExisted = this.data_.has(key);
				this.set(key, value);
				if (this.data_.has(key)) {
					const _value = this.data_.get(key);
					orderedData.set(key, _value);
					if (!keyExisted) {
						keysReportChangedCalled = true;
					}
				}
			}
			if (!keysReportChangedCalled) {
				if (this.data_.size !== orderedData.size) {
					this.keysAtom_.reportChanged();
				} else {
					const iter1 = this.data_.keys();
					const iter2 = orderedData.keys();
					let next1 = iter1.next();
					let next2 = iter2.next();
					while (!next1.done) {
						if (next1.value !== next2.value) {
							this.keysAtom_.reportChanged();
							break;
						}
						next1 = iter1.next();
						next2 = iter2.next();
					}
				}
			}
			this.data_ = orderedData;
		});
		return this;
	},
});
/** @line 4201 */
({
	method(e) {
		return (
			j(() => {
				let n = er(e),
					s = new Map(),
					i = !1;
				for (let r of this.data_.keys())
					if (!n.has(r))
						if (this.delete(r)) i = !0;
						else {
							let l = this.data_.get(r);
							s.set(r, l);
						}
				for (let [r, o] of n.entries()) {
					let l = this.data_.has(r);
					if ((this.set(r, o), this.data_.has(r))) {
						let c = this.data_.get(r);
						(s.set(r, c), l || (i = !0));
					}
				}
				if (!i)
					if (this.data_.size !== s.size) this.keysAtom_.reportChanged();
					else {
						let r = this.data_.keys(),
							o = s.keys(),
							l = r.next(),
							c = o.next();
						for (; !l.done;) {
							if (l.value !== c.value) {
								this.keysAtom_.reportChanged();
								break;
							}
							((l = r.next()), (c = o.next()));
						}
					}
				this.data_ = s;
			}),
			this
		);
	},
});
/** @line 4208 */
() => {
	const replacementMap = convertToMap(values2);
	const orderedData = /* @__PURE__ */ new Map();
	let keysReportChangedCalled = false;
	for (const key of this.data_.keys()) {
		if (!replacementMap.has(key)) {
			const deleted = this.delete(key);
			if (deleted) {
				keysReportChangedCalled = true;
			} else {
				const value = this.data_.get(key);
				orderedData.set(key, value);
			}
		}
	}
	for (const [key, value] of replacementMap.entries()) {
		const keyExisted = this.data_.has(key);
		this.set(key, value);
		if (this.data_.has(key)) {
			const _value = this.data_.get(key);
			orderedData.set(key, _value);
			if (!keyExisted) {
				keysReportChangedCalled = true;
			}
		}
	}
	if (!keysReportChangedCalled) {
		if (this.data_.size !== orderedData.size) {
			this.keysAtom_.reportChanged();
		} else {
			const iter1 = this.data_.keys();
			const iter2 = orderedData.keys();
			let next1 = iter1.next();
			let next2 = iter2.next();
			while (!next1.done) {
				if (next1.value !== next2.value) {
					this.keysAtom_.reportChanged();
					break;
				}
				next1 = iter1.next();
				next2 = iter2.next();
			}
		}
	}
	this.data_ = orderedData;
};
/** @line 4208 */
() => {
	let n = er(e),
		s = new Map(),
		i = !1;
	for (let r of this.data_.keys())
		if (!n.has(r))
			if (this.delete(r)) i = !0;
			else {
				let l = this.data_.get(r);
				s.set(r, l);
			}
	for (let [r, o] of n.entries()) {
		let l = this.data_.has(r);
		if ((this.set(r, o), this.data_.has(r))) {
			let c = this.data_.get(r);
			(s.set(r, c), l || (i = !0));
		}
	}
	if (!i)
		if (this.data_.size !== s.size) this.keysAtom_.reportChanged();
		else {
			let r = this.data_.keys(),
				o = s.keys(),
				l = r.next(),
				c = o.next();
			for (; !l.done;) {
				if (l.value !== c.value) {
					this.keysAtom_.reportChanged();
					break;
				}
				((l = r.next()), (c = o.next()));
			}
		}
	this.data_ = s;
};
/** @line 4208 */
() => {
	let t = (function (e) {
			if (E(e) || nP(e)) return e;
			if (v(e)) return new Map(e);
			if (!A(e)) return l(21, e);
			{
				let t = new Map();
				for (let n in e) t.set(n, e[n]);
				return t;
			}
		})(e),
		n = new Map(),
		r = !1;
	for (let e of this.data_.keys())
		if (!t.has(e))
			if (this.delete(e)) r = !0;
			else {
				let t = this.data_.get(e);
				n.set(e, t);
			}
	for (let [e, i] of t.entries()) {
		let t = this.data_.has(e);
		if ((this.set(e, i), this.data_.has(e))) {
			let i = this.data_.get(e);
			(n.set(e, i), t || (r = !0));
		}
	}
	if (!r)
		if (this.data_.size !== n.size) this.keysAtom_.reportChanged();
		else {
			let e = this.data_.keys(),
				t = n.keys(),
				r = e.next(),
				i = t.next();
			for (; !r.done;) {
				if (r.value !== i.value) {
					this.keysAtom_.reportChanged();
					break;
				}
				((r = e.next()), (i = t.next()));
			}
		}
	this.data_ = n;
};
/** @line 4298 */
(function convertToMap(dataStructure) {
	if (isES6Map(dataStructure) || isObservableMap(dataStructure)) {
		return dataStructure;
	} else if (isArray(dataStructure)) {
		return new Map(dataStructure);
	} else if (isPlainObject(dataStructure)) {
		const map = /* @__PURE__ */ new Map();
		for (const key in dataStructure) {
			map.set(key, dataStructure[key]);
		}
		return map;
	} else {
		return die(21, dataStructure);
	}
});
/** @line 4298 */
(function er(t) {
	if (be(t) || v(t)) return t;
	if (pe(t)) return new Map(t);
	if (q(t)) {
		let e = new Map();
		for (let n in t) e.set(n, t[n]);
		return e;
	} else return h(21, t);
});
/** @line 4316 */
({
	method(
		initialData,
		enhancer = deepEnhancer,
		name_ = __MOBX_DEV__ ? "ObservableSet@" + getNextId() : "ObservableSet",
	) {
		this.name_ = void 0;
		this[$mobx] = ObservableSetMarker;
		this.data_ = /* @__PURE__ */ new Set();
		this.atom_ = void 0;
		this.changeListeners_ = void 0;
		this.interceptors_ = void 0;
		this.dehancer = void 0;
		this.enhancer_ = void 0;
		this.name_ = name_;
		this.enhancer_ = (newV, oldV) => enhancer(newV, oldV, name_);
		initObservable(() => {
			this.atom_ = createAtom(this.name_);
			if (initialData) {
				this.replace(initialData);
			}
		});
	},
});
/** @line 4316 */
({
	method(e, n = se, s = "ObservableSet") {
		((this.name_ = void 0),
			(this[f] = tr),
			(this.data_ = new Set()),
			(this.atom_ = void 0),
			(this.changeListeners_ = void 0),
			(this.interceptors_ = void 0),
			(this.dehancer = void 0),
			(this.enhancer_ = void 0),
			(this.name_ = s),
			(this.enhancer_ = (i, r) => n(i, r, s)),
			ae(() => {
				((this.atom_ = lt(this.name_)), e && this.replace(e));
			}));
	},
});
/** @line 4340 */
({
	method() {
		transaction(() => {
			untracked(() => {
				for (const value of this.data_.values()) {
					this.delete(value);
				}
			});
		});
	},
});
/** @line 4340 */
({
	method() {
		j(() => {
			ht(() => {
				for (let e of this.data_.values()) this.delete(e);
			});
		});
	},
});
/** @line 4358 */
({
	method(value) {
		checkIfStateModificationsAreAllowed(this.atom_);
		if (hasInterceptors(this)) {
			const change = interceptChange(this, {
				type: ADD,
				object: this,
				newValue: value,
			});
			if (!change) {
				return this;
			}
			value = change.newValue;
		}
		if (!this.has_(value)) {
			transaction(() => {
				value = this.enhancer_(value, void 0);
				this.data_.add(value);
				this.atom_.reportChanged();
			});
			const notifySpy = __MOBX_DEV__ && isSpyEnabled();
			const notify = hasListeners(this);
			const change =
				notify || notifySpy
					? {
							observableKind: "set",
							debugObjectName: this.name_,
							type: ADD,
							object: this,
							newValue: value,
						}
					: null;
			if (notifySpy && __MOBX_DEV__) {
				spyReportStart(change);
			}
			if (notify) {
				notifyListeners(this, change);
			}
			if (notifySpy && __MOBX_DEV__) {
				spyReportEnd();
			}
		}
		return this;
	},
});
/** @line 4358 */
({
	method(e) {
		if ((this.atom_, M(this))) {
			let n = V(this, { type: J, object: this, newValue: e });
			if (!n) return this;
			e = n.newValue;
		}
		if (!this.has_(e)) {
			j(() => {
				((e = this.enhancer_(e, void 0)), this.data_.add(e), this.atom_.reportChanged());
			});
			let n = !1,
				s = x(this),
				i =
					s || n
						? {
								observableKind: "set",
								debugObjectName: this.name_,
								type: J,
								object: this,
								newValue: e,
							}
						: null;
			s && X(this, i);
		}
		return this;
	},
});
/** @line 4399 */
({
	method(value) {
		checkIfStateModificationsAreAllowed(this.atom_);
		if (hasInterceptors(this)) {
			const change = interceptChange(this, {
				type: DELETE,
				object: this,
				oldValue: value,
			});
			if (!change) {
				return false;
			}
		}
		if (this.has_(value)) {
			const notifySpy = __MOBX_DEV__ && isSpyEnabled();
			const notify = hasListeners(this);
			const change =
				notify || notifySpy
					? {
							observableKind: "set",
							debugObjectName: this.name_,
							type: DELETE,
							object: this,
							oldValue: value,
						}
					: null;
			if (notifySpy && __MOBX_DEV__) {
				spyReportStart(change);
			}
			transaction(() => {
				this.atom_.reportChanged();
				this.data_.delete(value);
			});
			if (notify) {
				notifyListeners(this, change);
			}
			if (notifySpy && __MOBX_DEV__) {
				spyReportEnd();
			}
			return true;
		}
		return false;
	},
});
/** @line 4399 */
({
	method(e) {
		if ((this.atom_, M(this) && !V(this, { type: Pe, object: this, oldValue: e }))) return !1;
		if (this.has_(e)) {
			let s = x(this),
				i = s
					? {
							observableKind: "set",
							debugObjectName: this.name_,
							type: Pe,
							object: this,
							oldValue: e,
						}
					: null;
			return (
				j(() => {
					(this.atom_.reportChanged(), this.data_.delete(e));
				}),
				s && X(this, i),
				!0
			);
		}
		return !1;
	},
});
/** @line 4399 */
({
	method(e) {
		if ((eX(this.atom_), nh(this) && !nd(this, { type: nB, object: this, oldValue: e }))) return !1;
		if (this.has_(e)) {
			let t = n_(this),
				n = t
					? {
							observableKind: "set",
							debugObjectName: this.name_,
							type: nB,
							object: this,
							oldValue: e,
						}
					: null;
			return (
				na(() => {
					(this.atom_.reportChanged(), this.data_.delete(e));
				}),
				t && nv(this, n),
				!0
			);
		}
		return !1;
	},
});
/** @line 4445 */
({
	method() {
		const values2 = this.values();
		return makeIterableForSet({
			next() {
				const { value, done } = values2.next();
				return !done
					? {
							value: [value, value],
							done,
						}
					: {
							value: void 0,
							done,
						};
			},
		});
	},
});
/** @line 4445 */
({
	method() {
		let e = this.values();
		return Vt({
			next() {
				let { value: n, done: s } = e.next();
				return s ? { value: void 0, done: s } : { value: [n, n], done: s };
			},
		});
	},
});
/** @line 4448 */
({
	method() {
		const { value, done } = values2.next();
		return !done
			? {
					value: [value, value],
					done,
				}
			: {
					value: void 0,
					done,
				};
	},
});
/** @line 4448 */
({
	method() {
		let { value: n, done: s } = e.next();
		return s ? { value: void 0, done: s } : { value: [n, n], done: s };
	},
});
/** @line 4466 */
({
	method() {
		this.atom_.reportObserved();
		const self = this;
		const values2 = this.data_.values();
		return makeIterableForSet({
			next() {
				const { value, done } = values2.next();
				return !done
					? {
							value: self.dehanceValue_(value),
							done,
						}
					: {
							value: void 0,
							done,
						};
			},
		});
	},
});
/** @line 4466 */
({
	method() {
		this.atom_.reportObserved();
		let e = this,
			n = this.data_.values();
		return Vt({
			next() {
				let { value: s, done: i } = n.next();
				return i ? { value: void 0, done: i } : { value: e.dehanceValue_(s), done: i };
			},
		});
	},
});
/** @line 4471 */
({
	method() {
		const { value, done } = values2.next();
		return !done
			? {
					value: self.dehanceValue_(value),
					done,
				}
			: {
					value: void 0,
					done,
				};
	},
});
/** @line 4471 */
({
	method() {
		let { value: s, done: i } = n.next();
		return i ? { value: void 0, done: i } : { value: e.dehanceValue_(s), done: i };
	},
});
/** @line 4507 */
({
	method(other) {
		if (isObservableSet(other)) {
			other = new Set(other);
		}
		if (isArray(other) || isES6Set(other)) {
			transaction(() => {
				const replacementValues = isES6Set(other) ? other : new Set(other);
				if (replacementValues.size === 0) {
					this.clear();
					return;
				}
				if (this.data_.size === 0) {
					replacementValues.forEach((value) => this.add(value));
					return;
				}
				for (const value of this.data_.values()) {
					if (!replacementValues.has(this.dehanceValue_(value))) {
						this.delete(value);
					}
				}
				replacementValues.forEach((value) => this.add(value));
			});
		} else if (other !== null && other !== void 0) {
			die(41, other);
		}
		return this;
	},
});
/** @line 4507 */
({
	method(e) {
		return (
			O(e) && (e = new Set(e)),
			pe(e) || _e(e)
				? j(() => {
						let n = _e(e) ? e : new Set(e);
						if (n.size === 0) {
							this.clear();
							return;
						}
						if (this.data_.size === 0) {
							n.forEach((s) => this.add(s));
							return;
						}
						for (let s of this.data_.values()) n.has(this.dehanceValue_(s)) || this.delete(s);
						n.forEach((s) => this.add(s));
					})
				: e != null && h(41, e),
			this
		);
	},
});
/** @line 4507 */
({
	method(e) {
		return (
			nK(e) && (e = new Set(e)),
			v(e) || C(e)
				? na(() => {
						let t = C(e) ? e : new Set(e);
						if (0 === t.size) return void this.clear();
						if (0 === this.data_.size) return void t.forEach((e) => this.add(e));
						for (let e of this.data_.values()) t.has(this.dehanceValue_(e)) || this.delete(e);
						t.forEach((e) => this.add(e));
					})
				: null != e && l(41, e),
			this
		);
	},
});
/** @line 4517 */
() => {
	const replacementValues = isES6Set(other) ? other : new Set(other);
	if (replacementValues.size === 0) {
		this.clear();
		return;
	}
	if (this.data_.size === 0) {
		replacementValues.forEach((value) => this.add(value));
		return;
	}
	for (const value of this.data_.values()) {
		if (!replacementValues.has(this.dehanceValue_(value))) {
			this.delete(value);
		}
	}
	replacementValues.forEach((value) => this.add(value));
};
/** @line 4517 */
() => {
	let n = _e(e) ? e : new Set(e);
	if (n.size === 0) {
		this.clear();
		return;
	}
	if (this.data_.size === 0) {
		n.forEach((s) => this.add(s));
		return;
	}
	for (let s of this.data_.values()) n.has(this.dehanceValue_(s)) || this.delete(s);
	n.forEach((s) => this.add(s));
};
/** @line 4517 */
() => {
	let t = C(e) ? e : new Set(e);
	if (0 === t.size) return void this.clear();
	if (0 === this.data_.size) return void t.forEach((e) => this.add(e));
	for (let e of this.data_.values()) t.has(this.dehanceValue_(e)) || this.delete(e);
	t.forEach((e) => this.add(e));
};
/** @line 4570 */
({
	method(target_, values_ = /* @__PURE__ */ new Map(), name_, defaultAnnotation_ = autoAnnotation) {
		this.target_ = void 0;
		this.values_ = void 0;
		this.name_ = void 0;
		this.defaultAnnotation_ = void 0;
		this.keysAtom_ = void 0;
		this.changeListeners_ = void 0;
		this.interceptors_ = void 0;
		this.proxy_ = void 0;
		this.isPlainObject_ = void 0;
		this.appliedAnnotations_ = void 0;
		this.pendingKeys_ = void 0;
		this.lazyComputedKeys_ = void 0;
		this.lazyObservableKeys_ = void 0;
		this.target_ = target_;
		this.values_ = values_;
		this.name_ = name_;
		this.defaultAnnotation_ = defaultAnnotation_;
		this.keysAtom_ = new Atom(__MOBX_DEV__ ? `${this.name_}.keys` : "ObservableObject.keys");
		this.isPlainObject_ = isPlainObject(this.target_);
		if (__MOBX_DEV__ && !isAnnotation(this.defaultAnnotation_)) {
			die(`defaultAnnotation must be valid annotation`);
		}
		if (__MOBX_DEV__) {
			this.appliedAnnotations_ = {};
		}
	},
});
/** @line 4570 */
({
	method(e, n = new Map(), s, i = Wt) {
		((this.target_ = void 0),
			(this.values_ = void 0),
			(this.name_ = void 0),
			(this.defaultAnnotation_ = void 0),
			(this.keysAtom_ = void 0),
			(this.changeListeners_ = void 0),
			(this.interceptors_ = void 0),
			(this.proxy_ = void 0),
			(this.isPlainObject_ = void 0),
			(this.appliedAnnotations_ = void 0),
			(this.pendingKeys_ = void 0),
			(this.lazyComputedKeys_ = void 0),
			(this.lazyObservableKeys_ = void 0),
			(this.target_ = e),
			(this.values_ = n),
			(this.name_ = s),
			(this.defaultAnnotation_ = i),
			(this.keysAtom_ = new ne("ObservableObject.keys")),
			(this.isPlainObject_ = q(this.target_)));
	},
});
/** @line 4602 */
({
	method(key) {
		var _ref, _this$values_$get;
		const observable2 =
			(_ref =
				(_this$values_$get = this.values_.get(key)) != null
					? _this$values_$get
					: this.materializeLazyComputed_(key)) != null
				? _ref
				: this.materializeLazyObservable_(key);
		return observable2.get();
	},
});
/** @line 4602 */
({
	method(e) {
		var n, s;
		return (
			(n = (s = this.values_.get(e)) != null ? s : this.materializeLazyComputed_(e)) != null
				? n
				: this.materializeLazyObservable_(e)
		).get();
	},
});
/** @line 4602 */
({
	method(e) {
		var t, n;
		return (
			null != (t = null != (n = this.values_.get(e)) ? n : this.materializeLazyComputed_(e))
				? t
				: this.materializeLazyObservable_(e)
		).get();
	},
});
/** @line 4608 */
({
	method(key) {
		var _this$lazyComputedKey;
		const factory =
			(_this$lazyComputedKey = this.lazyComputedKeys_) == null
				? void 0
				: _this$lazyComputedKey.get(key);
		if (!factory) {
			return void 0;
		}
		this.lazyComputedKeys_.delete(key);
		if (this.lazyComputedKeys_.size === 0) {
			this.lazyComputedKeys_ = void 0;
		}
		const computed3 = factory();
		this.values_.set(key, computed3);
		return computed3;
	},
});
/** @line 4608 */
({
	method(e) {
		var n;
		let s = (n = this.lazyComputedKeys_) == null ? void 0 : n.get(e);
		if (!s) return;
		(this.lazyComputedKeys_.delete(e),
			this.lazyComputedKeys_.size === 0 && (this.lazyComputedKeys_ = void 0));
		let i = s();
		return (this.values_.set(e, i), i);
	},
});
/** @line 4608 */
({
	method(e) {
		var t;
		let n = null == (t = this.lazyComputedKeys_) ? void 0 : t.get(e);
		if (!n) return;
		(this.lazyComputedKeys_.delete(e),
			0 === this.lazyComputedKeys_.size && (this.lazyComputedKeys_ = void 0));
		let r = n();
		return (this.values_.set(e, r), r);
	},
});
/** @line 4622 */
({
	method(key) {
		var _this$lazyObservableK;
		const factory =
			(_this$lazyObservableK = this.lazyObservableKeys_) == null
				? void 0
				: _this$lazyObservableK.get(key);
		if (!factory) {
			return void 0;
		}
		this.lazyObservableKeys_.delete(key);
		if (this.lazyObservableKeys_.size === 0) {
			this.lazyObservableKeys_ = null;
		}
		const observable2 = factory();
		this.values_.set(key, observable2);
		return observable2;
	},
});
/** @line 4622 */
({
	method(e) {
		var n;
		let s = (n = this.lazyObservableKeys_) == null ? void 0 : n.get(e);
		if (!s) return;
		(this.lazyObservableKeys_.delete(e),
			this.lazyObservableKeys_.size === 0 && (this.lazyObservableKeys_ = null));
		let i = s();
		return (this.values_.set(e, i), i);
	},
});
/** @line 4622 */
({
	method(e) {
		var t;
		let n = null == (t = this.lazyObservableKeys_) ? void 0 : t.get(e);
		if (!n) return;
		(this.lazyObservableKeys_.delete(e),
			0 === this.lazyObservableKeys_.size && (this.lazyObservableKeys_ = null));
		let r = n();
		return (this.values_.set(e, r), r);
	},
});
/** @line 4636 */
({
	method(key, newValue) {
		var _ref2, _this$values_$get2;
		const observable2 =
			(_ref2 =
				(_this$values_$get2 = this.values_.get(key)) != null
					? _this$values_$get2
					: this.materializeLazyComputed_(key)) != null
				? _ref2
				: this.materializeLazyObservable_(key);
		if (observable2 instanceof ComputedValue) {
			observable2.set(newValue);
			return true;
		}
		if (hasInterceptors(this)) {
			const change = interceptChange(this, {
				type: UPDATE,
				object: this.proxy_ || this.target_,
				name: key,
				newValue,
			});
			if (!change) {
				return null;
			}
			newValue = change.newValue;
		}
		newValue = observable2.prepareNewValue_(newValue);
		if (newValue !== globalState.UNCHANGED) {
			const notify = hasListeners(this);
			const notifySpy = __MOBX_DEV__ && isSpyEnabled();
			const change =
				notify || notifySpy
					? {
							type: UPDATE,
							observableKind: "object",
							debugObjectName: this.name_,
							object: this.proxy_ || this.target_,
							oldValue: observable2.value_,
							name: key,
							newValue,
						}
					: null;
			if (__MOBX_DEV__ && notifySpy) {
				spyReportStart(change);
			}
			observable2.setNewValue_(newValue);
			if (notify) {
				notifyListeners(this, change);
			}
			if (__MOBX_DEV__ && notifySpy) {
				spyReportEnd();
			}
		}
		return true;
	},
});
/** @line 4636 */
({
	method(e, n) {
		var s, i;
		let r =
			(s = (i = this.values_.get(e)) != null ? i : this.materializeLazyComputed_(e)) != null
				? s
				: this.materializeLazyObservable_(e);
		if (r instanceof z) return (r.set(n), !0);
		if (M(this)) {
			let o = V(this, { type: K, object: this.proxy_ || this.target_, name: e, newValue: n });
			if (!o) return null;
			n = o.newValue;
		}
		if (((n = r.prepareNewValue_(n)), n !== a.UNCHANGED)) {
			let o = x(this),
				c =
					o || !1
						? {
								type: K,
								observableKind: "object",
								debugObjectName: this.name_,
								object: this.proxy_ || this.target_,
								oldValue: r.value_,
								name: e,
								newValue: n,
							}
						: null;
			(r.setNewValue_(n), o && X(this, c));
		}
		return !0;
	},
});
/** @line 4636 */
({
	method(e, t) {
		var n, r;
		let i =
			null != (n = null != (r = this.values_.get(e)) ? r : this.materializeLazyComputed_(e))
				? n
				: this.materializeLazyObservable_(e);
		if (i instanceof eq) return (i.set(t), !0);
		if (nh(this)) {
			let n = nd(this, { type: nO, object: this.proxy_ || this.target_, name: e, newValue: t });
			if (!n) return null;
			t = n.newValue;
		}
		if ((t = i.prepareNewValue_(t)) !== e5.UNCHANGED) {
			let n = n_(this),
				r = n
					? {
							type: nO,
							observableKind: "object",
							debugObjectName: this.name_,
							object: this.proxy_ || this.target_,
							oldValue: i.value_,
							name: e,
							newValue: t,
						}
					: null;
			(i.setNewValue_(t), n && nv(this, r));
		}
		return !0;
	},
});
/** @line 4697 */
({
	method(key, value, proxyTrap = false) {
		if (hasProp(this.target_, key)) {
			if (this.values_.has(key)) {
				return this.setObservablePropValue_(key, value);
			} else if (proxyTrap) {
				return Reflect.set(this.target_, key, value);
			} else {
				this.target_[key] = value;
				return true;
			}
		} else {
			return this.extend_(
				key,
				{
					value,
					enumerable: true,
					writable: true,
					configurable: true,
				},
				this.defaultAnnotation_,
				proxyTrap,
			);
		}
	},
});
/** @line 4697 */
({
	method(e, n, s = !1) {
		return R(this.target_, e)
			? this.values_.has(e)
				? this.setObservablePropValue_(e, n)
				: s
					? Reflect.set(this.target_, e, n)
					: ((this.target_[e] = n), !0)
			: this.extend_(
					e,
					{ value: n, enumerable: !0, writable: !0, configurable: !0 },
					this.defaultAnnotation_,
					s,
				);
	},
});
/** @line 4723 */
({
	method(key) {
		if (!globalState.trackingDerivation) {
			return key in this.target_;
		}
		this.pendingKeys_ || (this.pendingKeys_ = /* @__PURE__ */ new Map());
		let entry = this.pendingKeys_.get(key);
		if (!entry) {
			entry = new ObservableValue(
				key in this.target_,
				referenceEnhancer,
				__MOBX_DEV__ ? `${this.name_}.${stringifyKey(key)}?` : "ObservableObject.key?",
				false,
			);
			this.pendingKeys_.set(key, entry);
			entry.onBUOL = /* @__PURE__ */ new Set([
				() => {
					var _this$pendingKeys_;
					return (_this$pendingKeys_ = this.pendingKeys_) == null
						? void 0
						: _this$pendingKeys_.delete(key);
				},
			]);
		}
		return entry.get();
	},
});
/** @line 4723 */
({
	method(e) {
		if (!a.trackingDerivation) return e in this.target_;
		this.pendingKeys_ || (this.pendingKeys_ = new Map());
		let n = this.pendingKeys_.get(e);
		return (
			n ||
				((n = new L(e in this.target_, je, "ObservableObject.key?", !1)),
				this.pendingKeys_.set(e, n),
				(n.onBUOL = new Set([
					() => {
						var s;
						return (s = this.pendingKeys_) == null ? void 0 : s.delete(e);
					},
				]))),
			n.get()
		);
	},
});
/** @line 4723 */
({
	method(e) {
		if (!e5.trackingDerivation) return e in this.target_;
		this.pendingKeys_ || (this.pendingKeys_ = new Map());
		let t = this.pendingKeys_.get(e);
		return (
			t ||
				((t = new eU(e in this.target_, H, "ObservableObject.key?", !1)),
				this.pendingKeys_.set(e, t),
				(t.onBUOL = new Set([
					() => {
						var t;
						return null == (t = this.pendingKeys_) ? void 0 : t.delete(e);
					},
				]))),
			t.get()
		);
	},
});
/** @line 4747 */
({
	method(key, descriptor, annotation, proxyTrap = false) {
		if (annotation === true) {
			annotation = this.defaultAnnotation_;
		}
		if (annotation === false) {
			return this.defineProperty_(key, descriptor, proxyTrap);
		}
		assertAnnotable(this, annotation, key);
		const outcome = annotation.extend_(this, key, descriptor, proxyTrap);
		if (outcome) {
			recordAnnotationApplied(this, annotation, key);
		}
		return outcome;
	},
});
/** @line 4747 */
({
	method(e, n, s, i = !1) {
		if ((s === !0 && (s = this.defaultAnnotation_), s === !1)) return this.defineProperty_(e, n, i);
		let r = s.extend_(this, e, n, i);
		return (r && void 0, r);
	},
});
/** @line 4747 */
({
	method(e, t, n, r = !1) {
		if ((!0 === n && (n = this.defaultAnnotation_), !1 === n)) return this.defineProperty_(e, t, r);
		nF(this, n, e);
		let i = n.extend_(this, e, t, r);
		return (i && n$(this, n, e), i);
	},
});
/** @line 4767 */
({
	method(key, descriptor, proxyTrap = false) {
		checkIfStateModificationsAreAllowed(this.keysAtom_);
		try {
			startBatch();
			const deleteOutcome = this.delete_(key);
			if (!deleteOutcome) {
				return deleteOutcome;
			}
			if (hasInterceptors(this)) {
				const change = interceptChange(this, {
					object: this.proxy_ || this.target_,
					name: key,
					type: ADD,
					newValue: descriptor.value,
				});
				if (!change) {
					return null;
				}
				const { newValue } = change;
				if (descriptor.value !== newValue) {
					descriptor = assign({}, descriptor, {
						value: newValue,
					});
				}
			}
			if (proxyTrap) {
				if (!Reflect.defineProperty(this.target_, key, descriptor)) {
					return false;
				}
			} else {
				defineProperty(this.target_, key, descriptor);
			}
			this.notifyPropertyAddition_(key, descriptor.value);
		} finally {
			endBatch();
		}
		return true;
	},
});
/** @line 4767 */
({
	method(e, n, s = !1) {
		this.keysAtom_;
		try {
			E();
			let i = this.delete_(e);
			if (!i) return i;
			if (M(this)) {
				let r = V(this, {
					object: this.proxy_ || this.target_,
					name: e,
					type: J,
					newValue: n.value,
				});
				if (!r) return null;
				let { newValue: o } = r;
				n.value !== o && (n = $({}, n, { value: o }));
			}
			if (s) {
				if (!Reflect.defineProperty(this.target_, e, n)) return !1;
			} else k(this.target_, e, n);
			this.notifyPropertyAddition_(e, n.value);
		} finally {
			S();
		}
		return !0;
	},
});
/** @line 4813 */
({
	method(key, value, enhancer, proxyTrap = false) {
		checkIfStateModificationsAreAllowed(this.keysAtom_);
		try {
			startBatch();
			const deleteOutcome = this.delete_(key);
			if (!deleteOutcome) {
				return deleteOutcome;
			}
			if (hasInterceptors(this)) {
				const change = interceptChange(this, {
					object: this.proxy_ || this.target_,
					name: key,
					type: ADD,
					newValue: value,
				});
				if (!change) {
					return null;
				}
				value = change.newValue;
			}
			const cachedDescriptor = getCachedObservablePropDescriptor(key);
			const descriptor = {
				configurable: globalState.safeDescriptors ? this.isPlainObject_ : true,
				enumerable: true,
				get: cachedDescriptor.get,
				set: cachedDescriptor.set,
			};
			if (proxyTrap) {
				if (!Reflect.defineProperty(this.target_, key, descriptor)) {
					return false;
				}
			} else {
				defineProperty(this.target_, key, descriptor);
			}
			const observable2 = new ObservableValue(
				value,
				enhancer,
				__MOBX_DEV__ ? `${this.name_}.${key.toString()}` : "ObservableObject.key",
				false,
			);
			this.values_.set(key, observable2);
			this.notifyPropertyAddition_(key, observable2.value_);
		} finally {
			endBatch();
		}
		return true;
	},
});
/** @line 4813 */
({
	method(e, n, s, i = !1) {
		this.keysAtom_;
		try {
			E();
			let r = this.delete_(e);
			if (!r) return r;
			if (M(this)) {
				let u = V(this, { object: this.proxy_ || this.target_, name: e, type: J, newValue: n });
				if (!u) return null;
				n = u.newValue;
			}
			let o = xt(e),
				l = {
					configurable: a.safeDescriptors ? this.isPlainObject_ : !0,
					enumerable: !0,
					get: o.get,
					set: o.set,
				};
			if (i) {
				if (!Reflect.defineProperty(this.target_, e, l)) return !1;
			} else k(this.target_, e, l);
			let c = new L(n, s, "ObservableObject.key", !1);
			(this.values_.set(e, c), this.notifyPropertyAddition_(e, c.value_));
		} finally {
			S();
		}
		return !0;
	},
});
/** @line 4861 */
({
	method(key, options, proxyTrap = false) {
		checkIfStateModificationsAreAllowed(this.keysAtom_);
		try {
			startBatch();
			const deleteOutcome = this.delete_(key);
			if (!deleteOutcome) {
				return deleteOutcome;
			}
			if (hasInterceptors(this)) {
				const change = interceptChange(this, {
					object: this.proxy_ || this.target_,
					name: key,
					type: ADD,
					newValue: void 0,
				});
				if (!change) {
					return null;
				}
			}
			options.name ||
				(options.name = __MOBX_DEV__ ? `${this.name_}.${key.toString()}` : "ObservableObject.key");
			options.context = this.proxy_ || this.target_;
			const cachedDescriptor = getCachedObservablePropDescriptor(key);
			const descriptor = {
				configurable: globalState.safeDescriptors ? this.isPlainObject_ : true,
				enumerable: false,
				get: cachedDescriptor.get,
				set: cachedDescriptor.set,
			};
			if (proxyTrap) {
				if (!Reflect.defineProperty(this.target_, key, descriptor)) {
					return false;
				}
			} else {
				defineProperty(this.target_, key, descriptor);
			}
			this.values_.set(key, new ComputedValue(options));
			this.notifyPropertyAddition_(key, void 0);
		} finally {
			endBatch();
		}
		return true;
	},
});
/** @line 4861 */
({
	method(e, n, s = !1) {
		this.keysAtom_;
		try {
			E();
			let i = this.delete_(e);
			if (!i) return i;
			if (
				M(this) &&
				!V(this, { object: this.proxy_ || this.target_, name: e, type: J, newValue: void 0 })
			)
				return null;
			(n.name || (n.name = "ObservableObject.key"), (n.context = this.proxy_ || this.target_));
			let r = xt(e),
				o = {
					configurable: a.safeDescriptors ? this.isPlainObject_ : !0,
					enumerable: !1,
					get: r.get,
					set: r.set,
				};
			if (s) {
				if (!Reflect.defineProperty(this.target_, e, o)) return !1;
			} else k(this.target_, e, o);
			(this.values_.set(e, new z(n)), this.notifyPropertyAddition_(e, void 0));
		} finally {
			S();
		}
		return !0;
	},
});
/** @line 4914 */
({
	method(key, proxyTrap = false) {
		checkIfStateModificationsAreAllowed(this.keysAtom_);
		if (!hasProp(this.target_, key)) {
			return true;
		}
		if (hasInterceptors(this)) {
			const change = interceptChange(this, {
				object: this.proxy_ || this.target_,
				name: key,
				type: REMOVE,
			});
			if (!change) {
				return null;
			}
		}
		try {
			var _this$pendingKeys_2;
			startBatch();
			const notify = hasListeners(this);
			const notifySpy = __MOBX_DEV__ && isSpyEnabled();
			const observable2 = this.values_.get(key);
			let value = void 0;
			if (!observable2 && (notify || notifySpy)) {
				var _getDescriptor2;
				value =
					(_getDescriptor2 = getDescriptor(this.target_, key)) == null
						? void 0
						: _getDescriptor2.value;
			}
			if (proxyTrap) {
				if (!Reflect.deleteProperty(this.target_, key)) {
					return false;
				}
			} else {
				delete this.target_[key];
			}
			if (__MOBX_DEV__) {
				delete this.appliedAnnotations_[key];
			}
			if (observable2) {
				this.values_.delete(key);
				if (observable2 instanceof ObservableValue) {
					value = observable2.value_;
				}
				propagateChanged(observable2);
			}
			this.keysAtom_.reportChanged();
			(_this$pendingKeys_2 = this.pendingKeys_) == null ||
				(_this$pendingKeys_2 = _this$pendingKeys_2.get(key)) == null ||
				_this$pendingKeys_2.set(key in this.target_);
			if (notify || notifySpy) {
				const change = {
					type: REMOVE,
					observableKind: "object",
					object: this.proxy_ || this.target_,
					debugObjectName: this.name_,
					oldValue: value,
					name: key,
				};
				if (__MOBX_DEV__ && notifySpy) {
					spyReportStart(change);
				}
				if (notify) {
					notifyListeners(this, change);
				}
				if (__MOBX_DEV__ && notifySpy) {
					spyReportEnd();
				}
			}
		} finally {
			endBatch();
		}
		return true;
	},
});
/** @line 4914 */
({
	method(e, n = !1) {
		if ((this.keysAtom_, !R(this.target_, e))) return !0;
		if (M(this) && !V(this, { object: this.proxy_ || this.target_, name: e, type: $t }))
			return null;
		try {
			var s;
			E();
			let r = x(this),
				o = !1,
				l = this.values_.get(e),
				c;
			if (!l && (r || o)) {
				var i;
				c = (i = rt(this.target_, e)) == null ? void 0 : i.value;
			}
			if (n) {
				if (!Reflect.deleteProperty(this.target_, e)) return !1;
			} else delete this.target_[e];
			if (
				(l && (this.values_.delete(e), l instanceof L && (c = l.value_), dn(l)),
				this.keysAtom_.reportChanged(),
				(s = this.pendingKeys_) == null || (s = s.get(e)) == null || s.set(e in this.target_),
				r || o)
			) {
				let u = {
					type: $t,
					observableKind: "object",
					object: this.proxy_ || this.target_,
					debugObjectName: this.name_,
					oldValue: c,
					name: e,
				};
				r && X(this, u);
			}
		} finally {
			S();
		}
		return !0;
	},
});
/** @line 4998 */
({
	method(key, value) {
		var _this$pendingKeys_3;
		const notify = hasListeners(this);
		const notifySpy = __MOBX_DEV__ && isSpyEnabled();
		if (notify || notifySpy) {
			const change =
				notify || notifySpy
					? {
							type: ADD,
							observableKind: "object",
							debugObjectName: this.name_,
							object: this.proxy_ || this.target_,
							name: key,
							newValue: value,
						}
					: null;
			if (__MOBX_DEV__ && notifySpy) {
				spyReportStart(change);
			}
			if (notify) {
				notifyListeners(this, change);
			}
			if (__MOBX_DEV__ && notifySpy) {
				spyReportEnd();
			}
		}
		(_this$pendingKeys_3 = this.pendingKeys_) == null ||
			(_this$pendingKeys_3 = _this$pendingKeys_3.get(key)) == null ||
			_this$pendingKeys_3.set(true);
		this.keysAtom_.reportChanged();
	},
});
/** @line 4998 */
({
	method(e, n) {
		var s;
		let i = x(this),
			r = !1;
		if (i || r) {
			let o =
				i || r
					? {
							type: J,
							observableKind: "object",
							debugObjectName: this.name_,
							object: this.proxy_ || this.target_,
							name: e,
							newValue: n,
						}
					: null;
			i && X(this, o);
		}
		((s = this.pendingKeys_) == null || (s = s.get(e)) == null || s.set(!0),
			this.keysAtom_.reportChanged());
	},
});
/** @line 5040 */
(function asObservableObject(target, options) {
	var _options$name;
	if (__MOBX_DEV__ && options && isObservableObject(target)) {
		die(`Options can't be provided for already observable objects.`);
	}
	if (hasProp(target, $mobx)) {
		if (__MOBX_DEV__ && !(getAdministration(target) instanceof ObservableObjectAdministration)) {
			die(`Cannot convert '${getDebugName(target)}' into observable object:
The target is already observable of different type.
Extending builtins is not supported.`);
		}
		return target;
	}
	if (__MOBX_DEV__ && !Object.isExtensible(target)) {
		die("Cannot make the designated object observable; it is not extensible");
	}
	const name =
		(_options$name = options == null ? void 0 : options.name) != null
			? _options$name
			: __MOBX_DEV__
				? `${isPlainObject(target) ? "ObservableObject" : target.constructor.name}@${getNextId()}`
				: "ObservableObject";
	const adm = new ObservableObjectAdministration(
		target,
		/* @__PURE__ */ new Map(),
		String(name),
		getAnnotationFromOptions(options),
	);
	addHiddenProp(target, $mobx, adm);
	return target;
});
/** @line 5040 */
(function ge(t, e) {
	var n;
	if (R(t, f)) return t;
	let s = (n = e?.name) != null ? n : "ObservableObject",
		i = new Te(t, new Map(), String(s), ws(e));
	return (It(t, f, i), t);
});
/** @line 5040 */
(function nq(e, t) {
	var n, r, i;
	let s, a, o;
	if (B(e, N)) return e;
	let l = null != (n = null == t ? void 0 : t.name) ? n : "ObservableObject",
		u = new nT(
			e,
			new Map(),
			String(l),
			t
				? null != (r = t.defaultDecorator)
					? r
					: ((s = !1 !== t.deep),
						null != (i = e_[(o = !s | (2 * !!(a = !!t.autoBind)))])
							? i
							: (e_[o] = ed({ deep: s, autoBind: a })))
				: void 0,
		);
	return (j(e, N, u), e);
});
/** @line 5060 */
(function getCachedObservablePropDescriptor(key) {
	return (
		descriptorCache[key] ||
		(descriptorCache[key] = {
			get() {
				return this[$mobx].getObservablePropValue_(key);
			},
			set(value) {
				return this[$mobx].setObservablePropValue_(key, value);
			},
		})
	);
});
/** @line 5081 */
(function assertAnnotable(adm, annotation, key) {
	if (__MOBX_DEV__ && !isAnnotation(annotation)) {
		die(`Cannot annotate '${adm.name_}.${key.toString()}': Invalid annotation.`);
	}
	if (__MOBX_DEV__ && !isOverride(annotation) && hasProp(adm.appliedAnnotations_, key)) {
		const fieldName = `${adm.name_}.${key.toString()}`;
		const currentAnnotationType = adm.appliedAnnotations_[key].annotationType_;
		const requestedAnnotationType = annotation.annotationType_;
		die(`Cannot apply '${requestedAnnotationType}' to '${fieldName}':
The field is already annotated with '${currentAnnotationType}'.
Re-annotating fields is not allowed.
Use 'override' annotation for methods overridden by subclass.`);
	}
});
/** @line 5125 */
(function getAtom(thing, property) {
	if (typeof thing === "object" && thing !== null) {
		const adm = thing[$mobx];
		if (isObservableObjectAdministration(adm)) {
			var _ref, _adm$values_$get;
			if (!property) {
				return die(26);
			}
			const observable2 =
				(_ref =
					(_adm$values_$get = adm.values_.get(property)) != null
						? _adm$values_$get
						: adm.materializeLazyComputed_(property)) != null
					? _ref
					: adm.materializeLazyObservable_(property);
			if (!observable2) {
				die(27, property, getDebugName(thing));
			}
			return observable2;
		}
		if (isObservableArrayAdministration(adm)) {
			if (property !== void 0) {
				die(23);
			}
			return adm.atom_;
		}
		if (isObservableSet(thing)) {
			return thing.atom_;
		}
		if (isObservableMap(thing)) {
			if (property === void 0) {
				return thing.keysAtom_;
			}
			const observable2 = thing.data_.get(property) || thing.hasMap_.get(property);
			if (!observable2) {
				die(25, property, getDebugName(thing));
			}
			return observable2;
		}
		if (isObservableObject(thing)) {
			return getAtom(thing, property);
		}
		if (isAtom(thing) || isComputedValue(thing) || isReaction(thing)) {
			return thing;
		}
	} else if (isFunction(thing)) {
		if (isReaction(thing[$mobx])) {
			return thing[$mobx];
		}
	}
	die(28);
});
/** @line 5125 */
(function U(t, e) {
	if (typeof t == "object" && t !== null) {
		let i = t[f];
		if (jn(i)) {
			var n, s;
			if (!e) return h(26);
			let r =
				(n = (s = i.values_.get(e)) != null ? s : i.materializeLazyComputed_(e)) != null
					? n
					: i.materializeLazyObservable_(e);
			return (r || h(27, e, st(t)), r);
		}
		if (In(i)) return (e !== void 0 && h(23), i.atom_);
		if (O(t)) return t.atom_;
		if (v(t)) {
			if (e === void 0) return t.keysAtom_;
			let r = t.data_.get(e) || t.hasMap_.get(e);
			return (r || h(25, e, st(t)), r);
		}
		if (g(t)) return U(t, e);
		if (at(t) || Z(t) || Xe(t)) return t;
	} else if (P(t) && Xe(t[f])) return t[f];
	h(28);
});
/** @line 5125 */
(function nX(e, t) {
	if ("object" == typeof e && null !== e) {
		let i = e[N];
		if (nG(i)) {
			var n, r;
			if (!t) return l(26);
			let s =
				null != (n = null != (r = i.values_.get(t)) ? r : i.materializeLazyComputed_(t))
					? n
					: i.materializeLazyObservable_(t);
			return (s || l(27, t, nQ(e)), s);
		}
		if (nC(i)) return (void 0 !== t && l(23), i.atom_);
		if (nK(e)) return e.atom_;
		if (nP(e)) {
			if (void 0 === t) return e.keysAtom_;
			let n = e.data_.get(t) || e.hasMap_.get(t);
			return (n || l(25, t, nQ(e)), n);
		}
		if (nW(e)) return nX(e, t);
		if (K(e) || eG(e) || t_(e)) return e;
	} else if (O(e) && t_(e[N])) return e[N];
	l(28);
});
/** @line 5173 */
(function getAdministration(thing, property) {
	if (!thing) {
		die(29);
	}
	if (property !== void 0) {
		return getAdministration(getAtom(thing, property));
	}
	if (isAtom(thing) || isComputedValue(thing) || isReaction(thing)) {
		return thing;
	}
	if (isObservableMap(thing) || isObservableSet(thing)) {
		return thing;
	}
	if (thing[$mobx]) {
		return thing[$mobx];
	}
	die(24, thing);
});
/** @line 5173 */
(function G(t, e) {
	if ((t || h(29), e !== void 0)) return G(U(t, e));
	if (at(t) || Z(t) || Xe(t) || v(t) || O(t)) return t;
	if (t[f]) return t[f];
	h(24, t);
});
/** @line 5173 */
(function nJ(e, t) {
	return (e || l(29), void 0 !== t)
		? nJ(nX(e, t))
		: K(e) || eG(e) || t_(e) || nP(e) || nK(e)
			? e
			: e[N]
				? e[N]
				: void l(24, e);
});
/** @line 5191 */
(function getDebugName(thing, property) {
	let named;
	if (property !== void 0) {
		named = getAtom(thing, property);
	} else if (isAction(thing)) {
		return thing.name;
	} else if (isObservableObject(thing) || isObservableMap(thing) || isObservableSet(thing)) {
		named = getAdministration(thing);
	} else {
		named = getAtom(thing);
	}
	return named.name_;
});
/** @line 5191 */
(function st(t, e) {
	let n;
	if (e !== void 0) n = U(t, e);
	else {
		if (re(t)) return t.name;
		g(t) || v(t) || O(t) ? (n = G(t)) : (n = U(t));
	}
	return n.name_;
});
/** @line 5191 */
(function nQ(e, t) {
	let n;
	if (void 0 !== t) n = nX(e, t);
	else {
		if (tE(e)) return e.name;
		n = nW(e) || nP(e) || nK(e) ? nJ(e) : nX(e);
	}
	return n.name_;
});
/** @line 5211 */
(function initObservable(cb) {
	const derivation = untrackedStart();
	const allowStateChanges2 = __MOBX_DEV__ ? allowStateChangesStart(true) : true;
	startBatch();
	try {
		return cb();
	} finally {
		endBatch();
		if (__MOBX_DEV__) {
			allowStateChangesEnd(allowStateChanges2);
		}
		untrackedEnd(derivation);
	}
});
/** @line 5211 */
(function ae(t) {
	let e = oe(),
		n = !0;
	E();
	try {
		return t();
	} finally {
		(S(), F(e));
	}
});
/** @line 5227 */
(function n0(e, t, n = -1) {
	return (function e(t, n, r, i, s) {
		if (t === n) return 0 !== t || 1 / t == 1 / n;
		if (null == t || null == n) return !1;
		if (t != t) return n != n;
		let a = typeof t;
		if ("function" !== a && "object" !== a && "object" != typeof n) return !1;
		let o = nZ.call(t);
		if (o !== nZ.call(n)) return !1;
		switch (o) {
			case "[object RegExp]":
			case "[object String]":
				return "" + t == "" + n;
			case "[object Number]":
				if (+t != +t) return +n != +n;
				return 0 == +t ? 1 / t == 1 / n : +t == +n;
			case "[object Date]":
			case "[object Boolean]":
				return +t == +n;
			case "[object Symbol]":
				return "u" > typeof Symbol && Symbol.valueOf.call(t) === Symbol.valueOf.call(n);
			case "[object Map]":
			case "[object Set]":
				r >= 0 && r++;
		}
		((t = n1(t)), (n = n1(n)));
		let l = "[object Array]" === o;
		if (!l) {
			if ("object" != typeof t || "object" != typeof n) return !1;
			let e = t.constructor,
				r = n.constructor;
			if (
				e !== r &&
				!(O(e) && e instanceof e && O(r) && r instanceof r) &&
				"constructor" in t &&
				"constructor" in n
			)
				return !1;
		}
		if (0 === r) return !1;
		(r < 0 && (r = -1), (s = s || []));
		let u = (i = i || []).length;
		for (; u--;) if (i[u] === t) return s[u] === n;
		if ((i.push(t), s.push(n), l)) {
			if ((u = t.length) !== n.length) return !1;
			for (; u--;) if (!e(t[u], n[u], r - 1, i, s)) return !1;
		} else {
			let a = Object.keys(t),
				o = a.length;
			if (Object.keys(n).length !== o) return !1;
			for (let l = 0; l < o; l++) {
				let o = a[l];
				if (!(B(n, o) && e(t[o], n[o], r - 1, i, s))) return !1;
			}
		}
		return (i.pop(), s.pop(), !0);
	})(e, t, n);
});
/** @line 5234 */
(function eq(a, b, depth, aStack, bStack) {
	if (a === b) {
		return a !== 0 || 1 / a === 1 / b;
	}
	if (a == null || b == null) {
		return false;
	}
	if (a !== a) {
		return b !== b;
	}
	const type = typeof a;
	if (type !== "function" && type !== "object" && typeof b != "object") {
		return false;
	}
	const className = toString.call(a);
	if (className !== toString.call(b)) {
		return false;
	}
	switch (className) {
		// Strings, numbers, regular expressions, dates, and booleans are compared by value.
		case "[object RegExp]":
		// RegExps are coerced to strings for comparison (Note: '' + /a/i === '/a/i')
		case "[object String]":
			return "" + a === "" + b;
		case "[object Number]":
			if (+a !== +a) {
				return +b !== +b;
			}
			return +a === 0 ? 1 / +a === 1 / b : +a === +b;
		case "[object Date]":
		case "[object Boolean]":
			return +a === +b;
		case "[object Symbol]":
			return typeof Symbol !== "undefined" && Symbol.valueOf.call(a) === Symbol.valueOf.call(b);
		case "[object Map]":
		case "[object Set]":
			if (depth >= 0) {
				depth++;
			}
			break;
	}
	a = unwrap(a);
	b = unwrap(b);
	const areArrays = className === "[object Array]";
	if (!areArrays) {
		if (typeof a != "object" || typeof b != "object") {
			return false;
		}
		const aCtor = a.constructor,
			bCtor = b.constructor;
		if (
			aCtor !== bCtor &&
			!(
				isFunction(aCtor) &&
				aCtor instanceof aCtor &&
				isFunction(bCtor) &&
				bCtor instanceof bCtor
			) &&
			"constructor" in a &&
			"constructor" in b
		) {
			return false;
		}
	}
	if (depth === 0) {
		return false;
	} else if (depth < 0) {
		depth = -1;
	}
	aStack = aStack || [];
	bStack = bStack || [];
	let length = aStack.length;
	while (length--) {
		if (aStack[length] === a) {
			return bStack[length] === b;
		}
	}
	aStack.push(a);
	bStack.push(b);
	if (areArrays) {
		length = a.length;
		if (length !== b.length) {
			return false;
		}
		while (length--) {
			if (!eq(a[length], b[length], depth - 1, aStack, bStack)) {
				return false;
			}
		}
	} else {
		const keys2 = Object.keys(a);
		const _length = keys2.length;
		if (Object.keys(b).length !== _length) {
			return false;
		}
		for (let i = 0; i < _length; i++) {
			const key = keys2[i];
			if (!(hasProp(b, key) && eq(a[key], b[key], depth - 1, aStack, bStack))) {
				return false;
			}
		}
	}
	aStack.pop();
	bStack.pop();
	return true;
});
/** @line 5234 */
(function it(t, e, n, s, i) {
	if (t === e) return t !== 0 || 1 / t === 1 / e;
	if (t == null || e == null) return !1;
	if (t !== t) return e !== e;
	let r = typeof t;
	if (r !== "function" && r !== "object" && typeof e != "object") return !1;
	let o = Xt.call(t);
	if (o !== Xt.call(e)) return !1;
	switch (o) {
		case "[object RegExp]":
		case "[object String]":
			return "" + t == "" + e;
		case "[object Number]":
			return +t != +t ? +e != +e : +t == 0 ? 1 / +t === 1 / e : +t == +e;
		case "[object Date]":
		case "[object Boolean]":
			return +t == +e;
		case "[object Symbol]":
			return typeof Symbol < "u" && Symbol.valueOf.call(t) === Symbol.valueOf.call(e);
		case "[object Map]":
		case "[object Set]":
			n >= 0 && n++;
			break;
	}
	((t = Ct(t)), (e = Ct(e)));
	let l = o === "[object Array]";
	if (!l) {
		if (typeof t != "object" || typeof e != "object") return !1;
		let u = t.constructor,
			_ = e.constructor;
		if (
			u !== _ &&
			!(P(u) && u instanceof u && P(_) && _ instanceof _) &&
			"constructor" in t &&
			"constructor" in e
		)
			return !1;
	}
	if (n === 0) return !1;
	(n < 0 && (n = -1), (s = s || []), (i = i || []));
	let c = s.length;
	for (; c--;) if (s[c] === t) return i[c] === e;
	if ((s.push(t), i.push(e), l)) {
		if (((c = t.length), c !== e.length)) return !1;
		for (; c--;) if (!it(t[c], e[c], n - 1, s, i)) return !1;
	} else {
		let u = Object.keys(t),
			_ = u.length;
		if (Object.keys(e).length !== _) return !1;
		for (let d = 0; d < _; d++) {
			let p = u[d];
			if (!(R(e, p) && it(t[p], e[p], n - 1, s, i))) return !1;
		}
	}
	return (s.pop(), i.pop(), !0);
});
/** @line 5363 */
(function unwrap(a) {
	if (isObservableArray(a)) {
		return a.slice();
	}
	if (isES6Map(a) || isObservableMap(a)) {
		return arrayFrom(a.entries());
	}
	if (isES6Set(a) || isObservableSet(a)) {
		return arrayFrom(a.entries());
	}
	return a;
});
/** @line 5363 */
(function Ct(t) {
	return B(t) ? t.slice() : be(t) || v(t) || _e(t) || O(t) ? C(t.entries()) : t;
});
