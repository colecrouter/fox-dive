// Reference data only. Adapted from readable and minified builds, with isolated function wrappers and formatting.
// See REFERENCES-LICENSE.txt for upstream notices.
/**
 * @package immer
 * @version 11.2.15
 * @source https://unpkg.com/immer@11.2.15/dist/immer.mjs
 * @license MIT
 */
/** @line 38 */
(function die(error, ...args) {
	if (false) {
		const e = errors[error];
		const msg = isFunction(e) ? e.apply(null, args) : e;
		throw new Error(`[Immer] ${msg}`);
	}
	throw new Error(`[Immer] minified error nr: ${error}. Full error at: https://bit.ly/3cXEKWf`);
});
/** @line 64 */
(function isDraftable(value) {
	if (!value || (typeof value !== "object" && typeof value !== "function")) return false;
	return (
		isArray(value) ||
		isPlainObject(value) ||
		!!value[DRAFTABLE] ||
		!!value[CONSTRUCTOR]?.[DRAFTABLE] ||
		isMap(value) ||
		isSet(value)
	);
});
/** @line 64 */
(function R(e) {
	return !e || (typeof e != "object" && typeof e != "function")
		? !1
		: G(e) || Le(e) || !!e[Y] || !!e[ie]?.[Y] || ae(e) || Z(e);
});
/** @line 64 */
(function v(e) {
	return (
		!!e &&
		("object" == typeof e || "function" == typeof e) &&
		(D(e) || w(e) || !!e[a] || !!e[f]?.[a] || j(e) || x(e))
	);
});
/** @line 71 */
(function isPlainObject(value) {
	if (!value || !isObjectish(value)) return false;
	const proto = getPrototypeOf(value);
	if (proto === null || proto === O[PROTOTYPE]) return true;
	const Ctor = O.hasOwnProperty.call(proto, CONSTRUCTOR) && proto[CONSTRUCTOR];
	if (Ctor === Object) return true;
	if (!isFunction(Ctor)) return false;
	let ctorString = cachedCtorStrings.get(Ctor);
	if (ctorString === void 0) {
		ctorString = Function.toString.call(Ctor);
		cachedCtorStrings.set(Ctor, ctorString);
	}
	return ctorString === objectCtorString;
});
/** @line 71 */
(function Le(e) {
	if (!e || !Q(e)) return !1;
	let t = V(e);
	if (t === null || t === A[K]) return !0;
	let n = A.hasOwnProperty.call(t, ie) && t[ie];
	if (n === Object) return !0;
	if (!W(n)) return !1;
	let r = Fe.get(n);
	return (r === void 0 && ((r = Function.toString.call(n)), Fe.set(n, r)), r === et);
});
/** @line 71 */
(function w(e) {
	if (!e || !F(e)) return !1;
	let t = _(e);
	if (null === t || t === c[u]) return !0;
	let r = c.hasOwnProperty.call(t, f) && t[f];
	if (r === Object) return !0;
	if (!A(r)) return !1;
	let n = S.get(r);
	return (void 0 === n && ((n = Function.toString.call(r)), S.set(r, n)), n === m);
});
/** @line 94 */
(function each(obj, iter, strict = true) {
	const type = getArchtype(obj);
	if (type === 0) {
		const keys = strict ? Reflect.ownKeys(obj) : O.keys(obj);
		for (let i = 0; i < keys.length; i++) {
			const key = keys[i];
			iter(key, obj[key], obj);
		}
	} else if (type === 1) {
		for (let i = 0; i < obj.length; i++) iter(i, obj[i], obj);
	} else {
		obj.forEach((entry, index) => iter(index, entry, obj));
	}
});
/** @line 94 */
(function fe(e, t, n = !0) {
	let r = B(e);
	if (r === 0) {
		let c = n ? Reflect.ownKeys(e) : A.keys(e);
		for (let o = 0; o < c.length; o++) {
			let a = c[o];
			t(a, e[a], e);
		}
	} else if (r === 1) for (let c = 0; c < e.length; c++) t(c, e[c], e);
	else e.forEach((c, o) => t(o, c, e));
});
/** @line 94 */
(function z(e, t, r = !0) {
	let n = M(e);
	if (0 === n) {
		let n = r ? Reflect.ownKeys(e) : c.keys(e);
		for (let r = 0; r < n.length; r++) {
			let i = n[r];
			t(i, e[i], e);
		}
	} else if (1 === n) for (let r = 0; r < e.length; r++) t(r, e[r], e);
	else e.forEach((r, n) => t(n, r, e));
});
/** @line 109 */
(function getArchtype(thing) {
	const state = thing[DRAFT_STATE];
	return state ? state.type_ : isArray(thing) ? 1 : isMap(thing) ? 2 : isSet(thing) ? 3 : 0;
});
/** @line 109 */
(function M(e) {
	let t = e[s];
	return t ? t.type_ : D(e) ? 1 : j(e) ? 2 : 3 * !!x(e);
});
/** @line 118 */
(thing, propOrOldValue, value, type = getArchtype(thing)) => {
	if (type === 2) thing.set(propOrOldValue, value);
	else if (type === 3) {
		thing.add(value);
	} else thing[propOrOldValue] = value;
};
/** @line 118 */
(e, t, n, r = B(e)) => {
	r === 2 ? e.set(t, n) : r === 3 ? e.add(n) : (e[t] = n);
};
/** @line 118 */
(e, t, r, n = M(e)) => {
	2 === n ? e.set(t, r) : 3 === n ? e.add(r) : (e[t] = r);
};
/** @line 155 */
(function shallowCopy(base, strict) {
	if (isMap(base)) {
		return new Map(base);
	}
	if (isSet(base)) {
		return new Set(base);
	}
	if (isArray(base)) {
		if (
			O.isFrozen(base) &&
			O.getPrototypeOf(base) === Array[PROTOTYPE] &&
			base[Symbol.iterator] === arrayValues &&
			(strict !== true || !base.includes(void 0))
		) {
			return [...base];
		}
		return Array[PROTOTYPE].slice.call(base);
	}
	const isPlain = isPlainObject(base);
	if (strict === true || (strict === "class_only" && !isPlain)) {
		const proto = getPrototypeOf(base);
		const isSafeProto = proto === O[PROTOTYPE] || proto === null;
		const keys = Reflect.ownKeys(base);
		const copy = proto === O[PROTOTYPE] ? {} : O.create(proto);
		for (let i = 0; i < keys.length; i++) {
			const key = keys[i];
			if (key === DRAFT_STATE) continue;
			const desc = O.getOwnPropertyDescriptor(base, key);
			if (desc.get || desc.set) {
				O.defineProperty(copy, key, {
					[CONFIGURABLE]: true,
					[WRITABLE]: true,
					// could live with !!desc.set as well here...
					[ENUMERABLE]: desc[ENUMERABLE],
					[VALUE]: base[key],
				});
			} else if (
				isSafeProto &&
				desc[ENUMERABLE] &&
				(desc[CONFIGURABLE] || desc[WRITABLE] === false) &&
				key !== "__proto__"
			) {
				copy[key] = desc[VALUE];
			} else {
				if (desc[WRITABLE] === false) {
					desc[WRITABLE] = true;
					desc[CONFIGURABLE] = true;
				}
				O.defineProperty(copy, key, desc);
			}
		}
		return copy;
	} else {
		const proto = getPrototypeOf(base);
		if (proto !== null && isPlain) {
			return { ...base };
		}
		const obj = O.create(proto);
		return O.assign(obj, base);
	}
});
/** @line 155 */
(function Ie(e, t) {
	if (ae(e)) return new Map(e);
	if (Z(e)) return new Set(e);
	if (G(e))
		return A.isFrozen(e) &&
			A.getPrototypeOf(e) === Array[K] &&
			e[Symbol.iterator] === ot &&
			(t !== !0 || !e.includes(void 0))
			? [...e]
			: Array[K].slice.call(e);
	let n = Le(e);
	if (t === !0 || (t === "class_only" && !n)) {
		let r = V(e),
			c = r === A[K] || r === null,
			o = Reflect.ownKeys(e),
			a = r === A[K] ? {} : A.create(r);
		for (let u = 0; u < o.length; u++) {
			let w = o[u];
			if (w === v) continue;
			let l = A.getOwnPropertyDescriptor(e, w);
			l.get || l.set
				? A.defineProperty(a, w, { [le]: !0, [te]: !0, [ne]: l[ne], [J]: e[w] })
				: c && l[ne] && (l[le] || l[te] === !1) && w !== "__proto__"
					? (a[w] = l[J])
					: (l[te] === !1 && ((l[te] = !0), (l[le] = !0)), A.defineProperty(a, w, l));
		}
		return a;
	} else {
		let r = V(e);
		if (r !== null && n) return { ...e };
		let c = A.create(r);
		return A.assign(c, e);
	}
});
/** @line 155 */
(function U(e, t) {
	if (j(e)) return new Map(e);
	if (x(e)) return new Set(e);
	if (D(e))
		return c.isFrozen(e) &&
			c.getPrototypeOf(e) === Array[u] &&
			e[Symbol.iterator] === C &&
			(!0 !== t || !e.includes(void 0))
			? [...e]
			: Array[u].slice.call(e);
	let r = w(e);
	if (!0 !== t && ("class_only" !== t || r)) {
		let t = _(e);
		if (null !== t && r) return { ...e };
		let n = c.create(t);
		return c.assign(n, e);
	}
	{
		let t = _(e),
			r = t === c[u] || null === t,
			n = Reflect.ownKeys(e),
			i = t === c[u] ? {} : c.create(t);
		for (let t = 0; t < n.length; t++) {
			let o = n[t];
			if (o === s) continue;
			let a = c.getOwnPropertyDescriptor(e, o);
			a.get || a.set
				? c.defineProperty(i, o, { [p]: !0, [h]: !0, [d]: a[d], [y]: e[o] })
				: r && a[d] && (a[p] || !1 === a[h]) && "__proto__" !== o
					? (i[o] = a[y])
					: (!1 === a[h] && ((a[h] = !0), (a[p] = !0)), c.defineProperty(i, o, a));
		}
		return i;
	}
});
/** @line 207 */
(function freeze(obj, deep = false) {
	if (!freezeShallow(obj) || !deep) return obj;
	const stack = [obj];
	while (stack.length) {
		const cur = stack.pop();
		const type = getArchtype(cur);
		if (type < 2) {
			const keys = type === 0 ? O.keys(cur) : void 0;
			const length = keys ? keys.length : cur.length;
			for (let i = 0; i < length; i++) {
				const value = cur[keys ? keys[i] : i];
				if (
					value !== null &&
					(typeof value === "object" || typeof value === "function") &&
					freezeShallow(value)
				)
					stack.push(value);
			}
		} else {
			cur.forEach((value) => {
				if (
					value !== null &&
					(typeof value === "object" || typeof value === "function") &&
					freezeShallow(value)
				)
					stack.push(value);
			});
		}
	}
	return obj;
});
/** @line 207 */
(function H(e, t = !1) {
	if (!we(e) || !t) return e;
	let n = [e];
	for (; n.length;) {
		let r = n.pop(),
			c = B(r);
		if (c < 2) {
			let o = c === 0 ? A.keys(r) : void 0,
				a = o ? o.length : r.length;
			for (let u = 0; u < a; u++) {
				let w = r[o ? o[u] : u];
				w !== null && (typeof w == "object" || typeof w == "function") && we(w) && n.push(w);
			}
		} else
			r.forEach((o) => {
				o !== null && (typeof o == "object" || typeof o == "function") && we(o) && n.push(o);
			});
	}
	return e;
});
/** @line 207 */
(function L(e, t = !1) {
	if (!N(e) || !t) return e;
	let r = [e];
	for (; r.length;) {
		let e = r.pop(),
			t = M(e);
		if (t < 2) {
			let n = 0 === t ? c.keys(e) : void 0,
				i = n ? n.length : e.length;
			for (let t = 0; t < i; t++) {
				let i = e[n ? n[t] : t];
				null !== i && ("object" == typeof i || "function" == typeof i) && N(i) && r.push(i);
			}
		} else
			e.forEach((e) => {
				null !== e && ("object" == typeof e || "function" == typeof e) && N(e) && r.push(e);
			});
	}
	return e;
});
/** @line 223 */
(value) => {
	if (
		value !== null &&
		(typeof value === "object" || typeof value === "function") &&
		freezeShallow(value)
	)
		stack.push(value);
};
/** @line 223 */
(o) => {
	o !== null && (typeof o == "object" || typeof o == "function") && we(o) && n.push(o);
};
/** @line 223 */
(e) => {
	null !== e && ("object" == typeof e || "function" == typeof e) && N(e) && r.push(e);
};
/** @line 231 */
(function freezeShallow(obj) {
	if (isFrozen(obj) || isDraft(obj) || !isDraftable(obj)) return false;
	if (getArchtype(obj) > 1) {
		O.defineProperties(obj, {
			set: dontMutateMethodOverride,
			add: dontMutateMethodOverride,
			clear: dontMutateMethodOverride,
			delete: dontMutateMethodOverride,
		});
	}
	O.freeze(obj);
	return true;
});
/** @line 231 */
(function we(e) {
	return X(e) || k(e) || !R(e)
		? !1
		: (B(e) > 1 && A.defineProperties(e, { set: ue, add: ue, clear: ue, delete: ue }),
			A.freeze(e),
			!0);
});
/** @line 231 */
(function N(e) {
	return (
		!(T(e) || g(e)) &&
		!!v(e) &&
		(M(e) > 1 && c.defineProperties(e, { set: W, add: W, clear: W, delete: W }), c.freeze(e), !0)
	);
});
/** @line 278 */
(parent_, immer_) => ({
	drafts_: [],
	parent_,
	immer_,
	// Whenever the modified draft contains a draft from another scope, we
	// need to prevent auto-freezing so the unowned draft can be finalized.
	canAutoFreeze_: true,
	unfinalizedDrafts_: 0,
	handledSet_: void 0,
	processedForPatches_: void 0,
	mapSetPlugin_: isPluginLoaded(PluginMapSet) ? getPlugin(PluginMapSet) : void 0,
	arrayMethodsPlugin_: isPluginLoaded(PluginArrayMethods) ? getPlugin(PluginArrayMethods) : void 0,
});
/** @line 278 */
(e, t) => ({
	drafts_: [],
	parent_: e,
	immer_: t,
	canAutoFreeze_: !0,
	unfinalizedDrafts_: 0,
	handledSet_: void 0,
	processedForPatches_: void 0,
	mapSetPlugin_: Ne(se) ? $(se) : void 0,
	arrayMethodsPlugin_: Ne(Me) ? $(Me) : void 0,
});
/** @line 291 */
(function usePatchesInScope(scope, patchListener) {
	if (patchListener) {
		scope.patchPlugin_ = getPlugin(PluginPatches);
		scope.patches_ = [];
		scope.inversePatches_ = [];
		scope.patchListener_ = patchListener;
	}
});
/** @line 318 */
(function processResult(result, scope) {
	scope.unfinalizedDrafts_ = scope.drafts_.length;
	const baseDraft = scope.drafts_[0].draft_;
	const isReplaced = result !== void 0 && result !== baseDraft;
	if (isReplaced) {
		if (baseDraft[DRAFT_STATE].modified_) {
			revokeScope(scope);
			die(4);
		}
		if (isDraftable(result)) {
			result = finalize(scope, result);
		}
		const { patchPlugin_ } = scope;
		if (patchPlugin_) {
			patchPlugin_.generateReplacementPatches_(baseDraft[DRAFT_STATE].base_, result, scope);
		}
	} else {
		result = finalize(scope, baseDraft);
	}
	if (shouldAutoFreeze(scope)) {
		freezeDraftCopies(scope);
		freeze(result, true);
	}
	revokeScope(scope);
	if (scope.patches_) {
		scope.patchListener_(scope.patches_, scope.inversePatches_);
	}
	return result !== NOTHING ? result : void 0;
});
/** @line 318 */
(function Te(e, t) {
	t.unfinalizedDrafts_ = t.drafts_.length;
	let n = t.drafts_[0].draft_;
	if (e !== void 0 && e !== n) {
		(n[v].modified_ && (De(t), z(4)), R(e) && (e = Ue(t, e)));
		let { patchPlugin_: c } = t;
		c && c.generateReplacementPatches_(n[v].base_, e, t);
	} else e = Ue(t, n);
	return (
		Be(t) && (at(t), H(e, !0)),
		De(t),
		t.patches_ && t.patchListener_(t.patches_, t.inversePatches_),
		e !== ve ? e : void 0
	);
});
/** @line 318 */
(function et(e, t) {
	t.unfinalizedDrafts_ = t.drafts_.length;
	let r = t.drafts_[0].draft_;
	if (void 0 !== e && e !== r) {
		(r[s].modified_ && (V(t), l(4)), v(e) && (e = er(t, e)));
		let { patchPlugin_: n } = t;
		n && n.generateReplacementPatches_(r[s].base_, e, t);
	} else e = er(t, r);
	return (
		en(t) &&
			((function (e) {
				let t = e.drafts_;
				for (let e = t.length - 1; e >= 0; e--) {
					let r = t[e],
						{ copy_: n } = r;
					if (!r.modified_ || !n || T(n)) continue;
					if (!T(r.base_) || 3 === r.type_) {
						L(n, !0);
						continue;
					}
					let { assigned_: i } = r;
					if (1 === r.type_ && r.allIndicesReassigned_) {
						if (
							(function (e) {
								for (let [t, r] of e) if (r && "length" !== t) return !0;
								return !1;
							})(i)
						) {
							L(n, !0);
							continue;
						}
					} else
						i &&
							i.forEach((e, t) => {
								e && ei(r, n, t) && L(O(n, t, r.type_), !0);
							});
					L(n);
				}
			})(t),
			L(e, !0)),
		V(t),
		t.patches_ && t.patchListener_(t.patches_, t.inversePatches_),
		e !== o ? e : void 0
	);
});
/** @line 351 */
(function finalize(rootScope, value) {
	if (isFrozen(value)) return value;
	const state = value[DRAFT_STATE];
	if (!state) {
		return handleValue(value, rootScope);
	}
	if (!isSameScope(state, rootScope)) {
		return value;
	}
	if (!state.modified_) {
		return state.base_;
	}
	if (!state.finalized_) {
		finalizeDrafts(rootScope, state.callbacks_);
		generatePatchesAndFinalize(state, rootScope);
	}
	return state.copy_;
});
/** @line 351 */
(function Ue(e, t) {
	if (X(t)) return t;
	let n = t[v];
	return n
		? ye(n, e)
			? n.modified_
				? (n.finalized_ || (_t(e, n.callbacks_), Ge(n, e)), n.copy_)
				: n.base_
			: t
		: Ae(t, e);
});
/** @line 351 */
(function er(e, t) {
	if (T(t)) return t;
	let r = t[s];
	return r
		? ea(r, e)
			? r.modified_
				? (r.finalized_ ||
						((function (e, t) {
							let r = e.drafts_,
								n = e.mapSetPlugin_;
							for (let e = r.length - 1; e >= 0; e--) {
								let t = r[e];
								n?.fixSetContents(t);
								let i = t.parent_;
								i?.copy_ && void 0 !== t.key_ && el(i, t.draft_, K(t), t.key_);
							}
							for (; t.length > 0;) t.pop()(e);
							let { patchPlugin_: i } = e;
							for (let t = r.length - 1; t >= 0; t--) {
								let n = r[t];
								n.parent_ && void 0 !== n.key_
									? ec(n, e)
									: n.modified_ && i && i.generatePatches_(n, [], e);
							}
						})(e, r.callbacks_),
						ec(r, e)),
					r.copy_)
				: r.base_
			: t
		: ef(t, e);
});
/** @line 371 */
(function freezeDraftCopies(scope) {
	const drafts = scope.drafts_;
	for (let i = drafts.length - 1; i >= 0; i--) {
		const state = drafts[i];
		const { copy_ } = state;
		if (!state.modified_ || !copy_ || isFrozen(copy_)) continue;
		if (!isFrozen(state.base_) || state.type_ === 3) {
			freeze(copy_, true);
			continue;
		}
		const { assigned_ } = state;
		if (state.type_ === 1 && state.allIndicesReassigned_) {
			if (hasAssignedIndex(assigned_)) {
				freeze(copy_, true);
				continue;
			}
		} else if (assigned_) {
			assigned_.forEach((isAssigned, key) => {
				if (isAssigned && isWalkedByFreeze(state, copy_, key))
					freeze(get(copy_, key, state.type_), true);
			});
		}
		freeze(copy_);
	}
});
/** @line 371 */
(function at(e) {
	let t = e.drafts_;
	for (let n = t.length - 1; n >= 0; n--) {
		let r = t[n],
			{ copy_: c } = r;
		if (!r.modified_ || !c || X(c)) continue;
		if (!X(r.base_) || r.type_ === 3) {
			H(c, !0);
			continue;
		}
		let { assigned_: o } = r;
		if (r.type_ === 1 && r.allIndicesReassigned_) {
			if (ut(o)) {
				H(c, !0);
				continue;
			}
		} else
			o &&
				o.forEach((a, u) => {
					a && He(r, c, u) && H(x(c, u, r.type_), !0);
				});
		H(c);
	}
});
/** @line 404 */
(function isWalkedByFreeze(state, copy, key) {
	switch (state.type_) {
		case 2:
			return true;
		case 1:
			return isArrayIndex2(key);
		default:
			return typeof key === "string" && Object.prototype.propertyIsEnumerable.call(copy, key);
	}
});
/** @line 404 */
(function He(e, t, n) {
	switch (e.type_) {
		case 2:
			return !0;
		case 1:
			return lt(n);
		default:
			return typeof n == "string" && Object.prototype.propertyIsEnumerable.call(t, n);
	}
});
/** @line 404 */
(function ei(e, t, r) {
	switch (e.type_) {
		case 2:
			return !0;
		case 1:
			var n;
			let i;
			return (i = +(n = r)) >>> 0 === i && "" + i == "" + n;
		default:
			return "string" == typeof r && Object.prototype.propertyIsEnumerable.call(t, r);
	}
});
/** @line 424 */
(function updateDraftInParent(parent, draftValue, finalizedValue, originalKey) {
	const parentCopy = latest(parent);
	const parentType = parent.type_;
	if (originalKey !== void 0) {
		const currentValue = get(parentCopy, originalKey, parentType);
		if (currentValue === draftValue) {
			set(parentCopy, originalKey, finalizedValue, parentType);
			return;
		}
	}
	if (!parent.draftLocations_) {
		const draftLocations = (parent.draftLocations_ = /* @__PURE__ */ new Map());
		each(parentCopy, (key, value) => {
			if (isDraft(value)) {
				const keys = draftLocations.get(value) || [];
				keys.push(key);
				draftLocations.set(value, keys);
			}
		});
	}
	const locations = parent.draftLocations_.get(draftValue) ?? EMPTY_LOCATIONS_RESULT;
	for (const location of locations) {
		set(parentCopy, location, finalizedValue, parentType);
	}
});
/** @line 424 */
(function We(e, t, n, r) {
	let c = D(e),
		o = e.type_;
	if (r !== void 0 && x(c, r, o) === t) {
		de(c, r, n, o);
		return;
	}
	if (!e.draftLocations_) {
		let u = (e.draftLocations_ = new Map());
		fe(c, (w, l) => {
			if (k(l)) {
				let i = u.get(l) || [];
				(i.push(w), u.set(l, i));
			}
		});
	}
	let a = e.draftLocations_.get(t) ?? dt;
	for (let u of a) de(c, u, n, o);
});
/** @line 424 */
(function el(e, t, r, n) {
	let i = e.copy_ || e.base_,
		o = e.type_;
	if (void 0 !== n && O(i, n, o) === t) return void I(i, n, r, o);
	if (!e.draftLocations_) {
		let t = (e.draftLocations_ = new Map());
		z(i, (e, r) => {
			if (g(r)) {
				let n = t.get(r) || [];
				(n.push(e), t.set(r, n));
			}
		});
	}
	for (let n of e.draftLocations_.get(t) ?? es) I(i, n, r, o);
});
/** @line 436 */
(key, value) => {
	if (isDraft(value)) {
		const keys = draftLocations.get(value) || [];
		keys.push(key);
		draftLocations.set(value, keys);
	}
};
/** @line 436 */
(w, l) => {
	if (k(l)) {
		let i = u.get(l) || [];
		(i.push(w), u.set(l, i));
	}
};
/** @line 449 */
(function finalizeDrafts(rootScope, callbacks) {
	const drafts = rootScope.drafts_;
	const mapSetPlugin = rootScope.mapSetPlugin_;
	for (let i = drafts.length - 1; i >= 0; i--) {
		const state = drafts[i];
		mapSetPlugin?.fixSetContents(state);
		const parent = state.parent_;
		if (parent?.copy_ && state.key_ !== void 0) {
			updateDraftInParent(parent, state.draft_, getFinalValue(state), state.key_);
		}
	}
	while (callbacks.length > 0) {
		callbacks.pop()(rootScope);
	}
	const { patchPlugin_ } = rootScope;
	for (let i = drafts.length - 1; i >= 0; i--) {
		const state = drafts[i];
		if (state.parent_ && state.key_ !== void 0) {
			generatePatchesAndFinalize(state, rootScope);
		} else if (state.modified_ && patchPlugin_) {
			patchPlugin_.generatePatches_(state, [], rootScope);
		}
	}
});
/** @line 449 */
(function _t(e, t) {
	let n = e.drafts_,
		r = e.mapSetPlugin_;
	for (let o = n.length - 1; o >= 0; o--) {
		let a = n[o];
		r?.fixSetContents(a);
		let u = a.parent_;
		u?.copy_ && a.key_ !== void 0 && We(u, a.draft_, oe(a), a.key_);
	}
	for (; t.length > 0;) t.pop()(e);
	let { patchPlugin_: c } = e;
	for (let o = n.length - 1; o >= 0; o--) {
		let a = n[o];
		a.parent_ && a.key_ !== void 0 ? Ge(a, e) : a.modified_ && c && c.generatePatches_(a, [], e);
	}
});
/** @line 478 */
(function generatePatchesAndFinalize(state, rootScope) {
	const shouldFinalize =
		state.modified_ &&
		!state.finalized_ &&
		(state.type_ === 3 ||
			(state.type_ === 1 && state.allIndicesReassigned_) ||
			(state.assigned_?.size ?? 0) > 0);
	if (shouldFinalize) {
		const { patchPlugin_ } = rootScope;
		if (patchPlugin_) {
			const basePath = patchPlugin_.getPath(state);
			if (basePath) {
				patchPlugin_.generatePatches_(state, basePath, rootScope);
			}
		}
		markStateFinalized(state);
	}
});
/** @line 478 */
(function Ge(e, t) {
	if (
		e.modified_ &&
		!e.finalized_ &&
		(e.type_ === 3 || (e.type_ === 1 && e.allIndicesReassigned_) || (e.assigned_?.size ?? 0) > 0)
	) {
		let { patchPlugin_: r } = t;
		if (r) {
			let c = r.getPath(e);
			c && r.generatePatches_(e, c, t);
		}
		Ee(e);
	}
});
/** @line 478 */
(function ec(e, t) {
	if (
		e.modified_ &&
		!e.finalized_ &&
		(3 === e.type_ || (1 === e.type_ && e.allIndicesReassigned_) || (e.assigned_?.size ?? 0) > 0)
	) {
		let { patchPlugin_: r } = t;
		if (r) {
			let n = r.getPath(e);
			n && r.generatePatches_(e, n, t);
		}
		eo(e);
	}
});
/** @line 491 */
(function handleCrossReference(target, key, value) {
	const { scope_ } = target;
	if (isDraft(value)) {
		const state = value[DRAFT_STATE];
		if (isSameScope(state, scope_)) {
			state.callbacks_.push(function crossReferenceCleanup() {
				prepareCopy(target);
				const finalizedValue = getFinalValue(state);
				updateDraftInParent(target, value, finalizedValue, key);
			});
		}
	} else if (isDraftable(value)) {
		target.callbacks_.push(function nestedDraftCleanup() {
			const targetCopy = latest(target);
			if (target.type_ === 3) {
				if (targetCopy.has(value)) {
					handleValue(value, scope_);
				}
			} else {
				if (get(targetCopy, key, target.type_) === value) {
					if (
						scope_.drafts_.length > 1 &&
						(target.assigned_.get(key) ?? false) === true &&
						target.copy_
					) {
						handleValue(
							get(target.copy_, key, target.type_),
							scope_,
							isWalkedByFreeze(target, target.copy_, key),
						);
					}
				}
			}
		});
	}
});
/** @line 491 */
(function ge(e, t, n) {
	let { scope_: r } = e;
	if (k(n)) {
		let c = n[v];
		ye(c, r) &&
			c.callbacks_.push(function () {
				U(e);
				let a = oe(c);
				We(e, n, a, t);
			});
	} else
		R(n) &&
			e.callbacks_.push(function () {
				let o = D(e);
				e.type_ === 3
					? o.has(n) && Ae(n, r)
					: x(o, t, e.type_) === n &&
						r.drafts_.length > 1 &&
						(e.assigned_.get(t) ?? !1) === !0 &&
						e.copy_ &&
						Ae(x(e.copy_, t, e.type_), r, He(e, e.copy_, t));
			});
});
/** @line 491 */
(function e_(e, t, r) {
	let { scope_: n } = e;
	if (g(r)) {
		let i = r[s];
		ea(i, n) &&
			i.callbacks_.push(function () {
				(ev(e), el(e, r, K(i), t));
			});
	} else
		v(r) &&
			e.callbacks_.push(function () {
				let i = e.copy_ || e.base_;
				3 === e.type_
					? i.has(r) && ef(r, n)
					: O(i, t, e.type_) === r &&
						n.drafts_.length > 1 &&
						(e.assigned_.get(t) ?? !1) === !0 &&
						e.copy_ &&
						ef(O(e.copy_, t, e.type_), n, ei(e, e.copy_, t));
			});
});
/** @line 503 */
(function nestedDraftCleanup() {
	const targetCopy = latest(target);
	if (target.type_ === 3) {
		if (targetCopy.has(value)) {
			handleValue(value, scope_);
		}
	} else {
		if (get(targetCopy, key, target.type_) === value) {
			if (
				scope_.drafts_.length > 1 &&
				(target.assigned_.get(key) ?? false) === true &&
				target.copy_
			) {
				handleValue(
					get(target.copy_, key, target.type_),
					scope_,
					isWalkedByFreeze(target, target.copy_, key),
				);
			}
		}
	}
});
/** @line 503 */
(function () {
	let o = D(e);
	e.type_ === 3
		? o.has(n) && Ae(n, r)
		: x(o, t, e.type_) === n &&
			r.drafts_.length > 1 &&
			(e.assigned_.get(t) ?? !1) === !0 &&
			e.copy_ &&
			Ae(x(e.copy_, t, e.type_), r, He(e, e.copy_, t));
});
/** @line 503 */
(function () {
	let i = e.copy_ || e.base_;
	3 === e.type_
		? i.has(r) && ef(r, n)
		: O(i, t, e.type_) === r &&
			n.drafts_.length > 1 &&
			(e.assigned_.get(t) ?? !1) === !0 &&
			e.copy_ &&
			ef(O(e.copy_, t, e.type_), n, ei(e, e.copy_, t));
});
/** @line 523 */
(function handleValue(target, rootScope, freezable = true) {
	if (!rootScope.immer_.autoFreeze_ && rootScope.unfinalizedDrafts_ < 1) {
		return target;
	}
	if (!isDraft(target) && isDraftable(target)) {
		const strict = rootScope.immer_.shouldUseStrictIteration();
		const doFreeze = freezable && !strict && shouldAutoFreeze(rootScope);
		walkValue(
			target,
			rootScope,
			doFreeze
				? void 0
				: (rootScope.handledSet_ ?? (rootScope.handledSet_ = /* @__PURE__ */ new Set())),
			strict,
			doFreeze,
		);
	}
	return target;
});
/** @line 523 */
(function Ae(e, t, n = !0) {
	if (!t.immer_.autoFreeze_ && t.unfinalizedDrafts_ < 1) return e;
	if (!k(e) && R(e)) {
		let r = t.immer_.shouldUseStrictIteration(),
			c = n && !r && Be(t);
		pt(e, t, c ? void 0 : (t.handledSet_ ?? (t.handledSet_ = new Set())), r, c);
	}
	return e;
});
/** @line 523 */
(function ef(e, t, r = !0) {
	if (!t.immer_.autoFreeze_ && t.unfinalizedDrafts_ < 1) return e;
	if (!g(e) && v(e)) {
		let n = t.immer_.shouldUseStrictIteration(),
			i = r && !n && en(t);
		!(function (e, t, r, n, i) {
			let o = [e];
			for (; o.length;) {
				let e = o.pop();
				if (T(e) || r?.has(e)) continue;
				let a = D(e) ? 1 : _(e) === Object.prototype ? 0 : M(e);
				if (!n && a < 2) {
					let n = 0 === a ? Object.keys(e) : void 0,
						l = n ? n.length : e.length,
						c = !1;
					for (let r = 0; r < l; r++) {
						let a = n ? n[r] : r,
							l = e[a];
						if (null === l || ("object" != typeof l && "function" != typeof l)) continue;
						c = !0;
						let f = l[s];
						if (f) {
							if (ea(f, t)) {
								let t = K(f);
								((e[a] = t), eo(f), i && !f.modified_ && o.push(t));
							}
						} else (D(l) || _(l) === Object.prototype || v(l)) && o.push(l);
					}
					(r && (c || l > 8) && r.add(e), i && Object.freeze(e));
					continue;
				}
				r?.add(e);
				let l = 3 === a ? new Set(e) : e;
				(3 === a && e.clear(),
					z(
						l,
						(r, n) => {
							if (null === n || ("object" != typeof n && "function" != typeof n))
								3 === a && e.add(n);
							else if (g(n)) {
								let l = n[s];
								if (ea(l, t)) {
									let t = K(l);
									(I(e, r, t, a), eo(l), i && !l.modified_ && o.push(t));
								} else 3 === a && e.add(n);
							} else (v(n) && o.push(n), 3 === a && e.add(n));
						},
						n,
					),
					i && L(e));
			}
		})(e, t, i ? void 0 : (t.handledSet_ ?? (t.handledSet_ = new Set())), n, i);
	}
	return e;
});
/** @line 540 */
(function walkValue(root, rootScope, handledSet, strict, doFreeze) {
	const stack = [root];
	while (stack.length) {
		const target = stack.pop();
		if (isFrozen(target) || handledSet?.has(target)) continue;
		const targetType = isArray(target)
			? 1
			: getPrototypeOf(target) === Object.prototype
				? 0
				: getArchtype(target);
		if (!strict && targetType < 2) {
			const keys = targetType === 0 ? Object.keys(target) : void 0;
			const length = keys ? keys.length : target.length;
			let hasObjects = false;
			for (let i = 0; i < length; i++) {
				const key = keys ? keys[i] : i;
				const value = target[key];
				if (value === null || (typeof value !== "object" && typeof value !== "function")) continue;
				hasObjects = true;
				const state = value[DRAFT_STATE];
				if (state) {
					if (isSameScope(state, rootScope)) {
						const finalValue = getFinalValue(state);
						target[key] = finalValue;
						markStateFinalized(state);
						if (doFreeze && !state.modified_) stack.push(finalValue);
					}
				} else if (
					isArray(value) ||
					getPrototypeOf(value) === Object.prototype ||
					isDraftable(value)
				) {
					stack.push(value);
				}
			}
			if (handledSet && (hasObjects || length > 8)) handledSet.add(target);
			if (doFreeze) Object.freeze(target);
			continue;
		}
		handledSet?.add(target);
		const entries = targetType === 3 ? new Set(target) : target;
		if (targetType === 3) target.clear();
		each(
			entries,
			(key, value) => {
				if (value === null || (typeof value !== "object" && typeof value !== "function")) {
					if (targetType === 3) target.add(value);
				} else if (isDraft(value)) {
					const state = value[DRAFT_STATE];
					if (isSameScope(state, rootScope)) {
						const updatedValue = getFinalValue(state);
						set(target, key, updatedValue, targetType);
						markStateFinalized(state);
						if (doFreeze && !state.modified_) stack.push(updatedValue);
					} else if (targetType === 3) {
						target.add(value);
					}
				} else {
					if (isDraftable(value)) stack.push(value);
					if (targetType === 3) target.add(value);
				}
			},
			strict,
		);
		if (doFreeze) freeze(target);
	}
});
/** @line 540 */
(function pt(e, t, n, r, c) {
	let o = [e];
	for (; o.length;) {
		let a = o.pop();
		if (X(a) || n?.has(a)) continue;
		let u = G(a) ? 1 : V(a) === Object.prototype ? 0 : B(a);
		if (!r && u < 2) {
			let l = u === 0 ? Object.keys(a) : void 0,
				i = l ? l.length : a.length,
				s = !1;
			for (let m = 0; m < i; m++) {
				let E = l ? l[m] : m,
					d = a[E];
				if (d === null || (typeof d != "object" && typeof d != "function")) continue;
				s = !0;
				let S = d[v];
				if (S) {
					if (ye(S, t)) {
						let y = oe(S);
						((a[E] = y), Ee(S), c && !S.modified_ && o.push(y));
					}
				} else (G(d) || V(d) === Object.prototype || R(d)) && o.push(d);
			}
			(n && (s || i > 8) && n.add(a), c && Object.freeze(a));
			continue;
		}
		n?.add(a);
		let w = u === 3 ? new Set(a) : a;
		(u === 3 && a.clear(),
			fe(
				w,
				(l, i) => {
					if (i === null || (typeof i != "object" && typeof i != "function")) u === 3 && a.add(i);
					else if (k(i)) {
						let s = i[v];
						if (ye(s, t)) {
							let m = oe(s);
							(de(a, l, m, u), Ee(s), c && !s.modified_ && o.push(m));
						} else u === 3 && a.add(i);
					} else (R(i) && o.push(i), u === 3 && a.add(i));
				},
				r,
			),
			c && H(a));
	}
});
/** @line 582 */
(key, value) => {
	if (value === null || (typeof value !== "object" && typeof value !== "function")) {
		if (targetType === 3) target.add(value);
	} else if (isDraft(value)) {
		const state = value[DRAFT_STATE];
		if (isSameScope(state, rootScope)) {
			const updatedValue = getFinalValue(state);
			set(target, key, updatedValue, targetType);
			markStateFinalized(state);
			if (doFreeze && !state.modified_) stack.push(updatedValue);
		} else if (targetType === 3) {
			target.add(value);
		}
	} else {
		if (isDraftable(value)) stack.push(value);
		if (targetType === 3) target.add(value);
	}
};
/** @line 582 */
(l, i) => {
	if (i === null || (typeof i != "object" && typeof i != "function")) u === 3 && a.add(i);
	else if (k(i)) {
		let s = i[v];
		if (ye(s, t)) {
			let m = oe(s);
			(de(a, l, m, u), Ee(s), c && !s.modified_ && o.push(m));
		} else u === 3 && a.add(i);
	} else (R(i) && o.push(i), u === 3 && a.add(i));
};
/** @line 582 */
(r, n) => {
	if (null === n || ("object" != typeof n && "function" != typeof n)) 3 === a && e.add(n);
	else if (g(n)) {
		let l = n[s];
		if (ea(l, t)) {
			let t = K(l);
			(I(e, r, t, a), eo(l), i && !l.modified_ && o.push(t));
		} else 3 === a && e.add(n);
	} else (v(n) && o.push(n), 3 === a && e.add(n));
};
/** @line 612 */
(function createProxyProxy(base, parent) {
	const baseIsArray = isArray(base);
	const state = {
		type_: baseIsArray ? 1 : 0,
		// Track which produce call this is associated with.
		scope_: parent ? parent.scope_ : getCurrentScope(),
		// True for both shallow and deep changes.
		modified_: false,
		// Used during finalization.
		finalized_: false,
		// Track which properties have been assigned (true) or deleted (false).
		// actually instantiated in `prepareCopy()`
		assigned_: void 0,
		// The parent draft state.
		parent_: parent,
		// The base state.
		base_: base,
		// The base proxy.
		draft_: null,
		// set below
		// The base copy with any updated values.
		copy_: null,
		// Called by the `produce` function.
		revoke_: null,
		isManual_: false,
		// `callbacks` actually gets assigned in `createProxy`
		callbacks_: void 0,
		childKey_: void 0,
		childDraft_: void 0,
	};
	let target = state;
	let traps = objectTraps;
	if (baseIsArray) {
		target = [state];
		traps = arrayTraps;
	}
	const { revoke, proxy } = Proxy.revocable(target, traps);
	state.draft_ = proxy;
	state.revoke_ = revoke;
	return [proxy, state];
});
/** @line 612 */
(function ht(e, t) {
	let n = G(e),
		r = {
			type_: n ? 1 : 0,
			scope_: t ? t.scope_ : he(),
			modified_: !1,
			finalized_: !1,
			assigned_: void 0,
			parent_: t,
			base_: e,
			draft_: null,
			copy_: null,
			revoke_: null,
			isManual_: !1,
			callbacks_: void 0,
			childKey_: void 0,
			childDraft_: void 0,
		},
		c = r,
		o = me;
	n && ((c = [r]), (o = Se));
	let { revoke: a, proxy: u } = Proxy.revocable(c, o);
	return ((r.draft_ = u), (r.revoke_ = a), [u, r]);
});
/** @line 655 */
({
	method(state, prop) {
		if (prop === DRAFT_STATE) return state;
		let arrayPlugin = state.scope_.arrayMethodsPlugin_;
		const isArrayWithStringProp = state.type_ === 1 && typeof prop === "string";
		if (isArrayWithStringProp) {
			if (arrayPlugin?.isArrayOperationMethod(prop)) {
				return arrayPlugin.createMethodInterceptor(state, prop);
			}
		}
		const source = latest(state);
		if (!hasOwn.call(source, prop)) {
			return readPropFromProto(state, source, prop);
		}
		const value = source[prop];
		if (
			state.finalized_ ||
			value === null ||
			(typeof value !== "object" && typeof value !== "function") ||
			!isDraftable(value)
		) {
			return value;
		}
		if (
			isArrayWithStringProp &&
			state.operationMethod &&
			arrayPlugin?.isMutatingArrayMethod(state.operationMethod) &&
			isArrayIndex(prop)
		) {
			return value;
		}
		if (value === peek(state.base_, prop) || isRelocatedBaseRef(state, prop, value)) {
			const childKey = state.type_ === 1 ? +prop : prop;
			if (!state.copy_) {
				if (state.childDraft_ === void 0) {
					state.childKey_ = childKey;
					return (state.childDraft_ = createProxy(state.scope_, value, state, childKey));
				}
				if (state.childKey_ === childKey) return state.childDraft_;
			}
			prepareCopy(state);
			const childDraft = createProxy(state.scope_, value, state, childKey);
			return (state.copy_[childKey] = childDraft);
		}
		return value;
	},
});
/** @line 655 */
({
	method(e, t) {
		if (t === v) return e;
		let n = e.scope_.arrayMethodsPlugin_,
			r = e.type_ === 1 && typeof t == "string";
		if (r && n?.isArrayOperationMethod(t)) return n.createMethodInterceptor(e, t);
		let c = D(e);
		if (!Ve.call(c, t)) return gt(e, c, t);
		let o = c[t];
		if (
			e.finalized_ ||
			o === null ||
			(typeof o != "object" && typeof o != "function") ||
			!R(o) ||
			(r && e.operationMethod && n?.isMutatingArrayMethod(e.operationMethod) && rt(t))
		)
			return o;
		if (o === Oe(e.base_, t) || yt(e, t, o)) {
			let a = e.type_ === 1 ? +t : t;
			if (!e.copy_) {
				if (e.childDraft_ === void 0)
					return ((e.childKey_ = a), (e.childDraft_ = q(e.scope_, o, e, a)));
				if (e.childKey_ === a) return e.childDraft_;
			}
			U(e);
			let u = q(e.scope_, o, e, a);
			return (e.copy_[a] = u);
		}
		return o;
	},
});
/** @line 705 */
({
	method(state, prop, value) {
		const source = latest(state);
		const desc = hasOwn.call(source, prop) ? void 0 : getDescriptorFromProto(source, prop);
		if (desc?.set) {
			desc.set.call(state.draft_, value);
			return true;
		}
		if (!state.modified_) {
			const current2 = cachedChild(state, prop) ?? peek(latest(state), prop);
			const currentState = current2?.[DRAFT_STATE];
			if (currentState && currentState.base_ === value) {
				prepareCopy(state);
				state.copy_[prop] = value;
				state.assigned_.delete(prop);
				return true;
			}
			if (is(value, current2) && (value !== void 0 || has(state.base_, prop, state.type_)))
				return true;
			prepareCopy(state);
			markChanged(state);
		}
		if (
			(state.copy_[prop] === value && // special case: handle new props with value 'undefined'
				(value !== void 0 || has(state.copy_, prop, state.type_))) || // special case: NaN
			(Number.isNaN(value) && Number.isNaN(state.copy_[prop]))
		)
			return true;
		state.copy_[prop] = value;
		state.assigned_.set(prop, true);
		handleCrossReference(state, prop, value);
		return true;
	},
});
/** @line 705 */
({
	method(e, t, n) {
		let r = D(e),
			c = Ve.call(r, t) ? void 0 : $e(r, t);
		if (c?.set) return (c.set.call(e.draft_, n), !0);
		if (!e.modified_) {
			let o = ze(e, t) ?? Oe(D(e), t),
				a = o?.[v];
			if (a && a.base_ === n) return (U(e), (e.copy_[t] = n), e.assigned_.delete(t), !0);
			if (nt(n, o) && (n !== void 0 || re(e.base_, t, e.type_))) return !0;
			(U(e), L(e));
		}
		return (
			(e.copy_[t] === n && (n !== void 0 || re(e.copy_, t, e.type_))) ||
				(Number.isNaN(n) && Number.isNaN(e.copy_[t])) ||
				((e.copy_[t] = n), e.assigned_.set(t, !0), ge(e, t, n)),
			!0
		);
	},
});
/** @line 735 */
({
	method(state, prop) {
		prepareCopy(state);
		if (peek(state.base_, prop) !== void 0 || prop in state.base_) {
			state.assigned_.set(prop, false);
			markChanged(state);
		} else {
			state.assigned_.delete(prop);
		}
		if (state.copy_) {
			delete state.copy_[prop];
		}
		return true;
	},
});
/** @line 735 */
({
	method(e, t) {
		return (
			U(e),
			Oe(e.base_, t) !== void 0 || t in e.base_
				? (e.assigned_.set(t, !1), L(e))
				: e.assigned_.delete(t),
			e.copy_ && delete e.copy_[t],
			!0
		);
	},
});
/** @line 735 */
(e, t) => (
	ev(e),
	void 0 !== ey(e.base_, t) || t in e.base_
		? (e.assigned_.set(t, !1), eb(e))
		: e.assigned_.delete(t),
	e.copy_ && delete e.copy_[t],
	!0
);
/** @line 750 */
({
	method(state, prop) {
		const owner = latest(state);
		const desc = Reflect.getOwnPropertyDescriptor(owner, prop);
		if (!desc) return desc;
		return {
			[WRITABLE]: true,
			[CONFIGURABLE]: state.type_ !== 1 || prop !== "length",
			[ENUMERABLE]: desc[ENUMERABLE],
			[VALUE]: cachedChild(state, prop) ?? owner[prop],
		};
	},
});
/** @line 750 */
({
	method(e, t) {
		let n = D(e),
			r = Reflect.getOwnPropertyDescriptor(n, t);
		return (
			r && { [te]: !0, [le]: e.type_ !== 1 || t !== "length", [ne]: r[ne], [J]: ze(e, t) ?? n[t] }
		);
	},
});
/** @line 805 */
(function cachedChild(state, prop) {
	if (state.copy_ || state.childDraft_ === void 0) return void 0;
	const key = state.type_ === 1 ? +prop : prop;
	return state.childKey_ === key ? state.childDraft_ : void 0;
});
/** @line 805 */
(function ze(e, t) {
	if (e.copy_ || e.childDraft_ === void 0) return;
	let n = e.type_ === 1 ? +t : t;
	return e.childKey_ === n ? e.childDraft_ : void 0;
});
/** @line 805 */
(function eh(e, t) {
	if (e.copy_ || void 0 === e.childDraft_) return;
	let r = 1 === e.type_ ? +t : t;
	return e.childKey_ === r ? e.childDraft_ : void 0;
});
/** @line 811 */
(function peek(draft, prop) {
	const state = draft[DRAFT_STATE];
	if (!state) return draft[prop];
	return cachedChild(state, prop) ?? latest(state)[prop];
});
/** @line 811 */
(function ey(e, t) {
	let r = e[s];
	return r ? (eh(r, t) ?? (r.copy_ || r.base_)[t]) : e[t];
});
/** @line 817 */
(function isRelocatedBaseRef(state, prop, value) {
	if (
		state.type_ !== 1 ||
		!state.allIndicesReassigned_ ||
		!isDraftable(value) ||
		value[DRAFT_STATE]
	) {
		return false;
	}
	const arrayState = state;
	return (arrayState.baseRefs_ ?? (arrayState.baseRefs_ = new Set(arrayState.base_))).has(value);
});
/** @line 817 */
(function yt(e, t, n) {
	if (e.type_ !== 1 || !e.allIndicesReassigned_ || !R(n) || n[v]) return !1;
	let r = e;
	return (r.baseRefs_ ?? (r.baseRefs_ = new Set(r.base_))).has(n);
});
/** @line 824 */
(function readPropFromProto(state, source, prop) {
	const desc = getDescriptorFromProto(source, prop);
	return desc
		? VALUE in desc
			? desc[VALUE]
			: // This is a very special case, if the prop is a getter defined by the
				// prototype, we should invoke it with the draft as context!
				desc.get?.call(state.draft_)
		: void 0;
});
/** @line 832 */
(function getDescriptorFromProto(source, prop) {
	if (!(prop in source)) return void 0;
	let proto = getPrototypeOf(source);
	while (proto) {
		const desc = Object.getOwnPropertyDescriptor(proto, prop);
		if (desc) return desc;
		proto = getPrototypeOf(proto);
	}
	return void 0;
});
/** @line 832 */
(function $e(e, t) {
	if (!(t in e)) return;
	let n = V(e);
	for (; n;) {
		let r = Object.getOwnPropertyDescriptor(n, t);
		if (r) return r;
		n = V(n);
	}
});
/** @line 844 */
(function markChanged(state) {
	let current2 = state;
	while (current2 && !current2.modified_) {
		current2.modified_ = true;
		const parent = current2.parent_;
		if (parent && !parent.copy_ && parent.type_ < 2) prepareCopy(parent);
		current2 = parent;
	}
});
/** @line 844 */
(function L(e) {
	let t = e;
	for (; t && !t.modified_;) {
		t.modified_ = !0;
		let n = t.parent_;
		(n && !n.copy_ && n.type_ < 2 && U(n), (t = n));
	}
});
/** @line 854 */
(function prepareCopy(state) {
	if (!state.copy_) {
		state.assigned_ = /* @__PURE__ */ new Map();
		state.copy_ = shallowCopy(state.base_, state.scope_.immer_.useStrictShallowCopy_);
		const childDraft = state.childDraft_;
		if (childDraft !== void 0) {
			const proxyState = state;
			state.copy_[proxyState.childKey_] = childDraft;
			proxyState.childKey_ = proxyState.childDraft_ = void 0;
		}
	}
});
/** @line 854 */
(function U(e) {
	if (!e.copy_) {
		((e.assigned_ = new Map()), (e.copy_ = Ie(e.base_, e.scope_.immer_.useStrictShallowCopy_)));
		let t = e.childDraft_;
		if (t !== void 0) {
			let n = e;
			((e.copy_[n.childKey_] = t), (n.childKey_ = n.childDraft_ = void 0));
		}
	}
});
/** @line 854 */
(function ev(e) {
	if (!e.copy_) {
		((e.assigned_ = new Map()), (e.copy_ = U(e.base_, e.scope_.immer_.useStrictShallowCopy_)));
		let t = e.childDraft_;
		void 0 !== t && ((e.copy_[e.childKey_] = t), (e.childKey_ = e.childDraft_ = void 0));
	}
});
/** @line 872 */
({
	method(config) {
		this.autoFreeze_ = true;
		this.useStrictShallowCopy_ = false;
		this.useStrictIteration_ = false;
		this.produce = (base, recipe, patchListener) => {
			if (isFunction(base) && !isFunction(recipe)) {
				const defaultBase = recipe;
				recipe = base;
				const self = this;
				return function curriedProduce(base2 = defaultBase, ...args) {
					return self.produce(base2, (draft) => recipe.call(this, draft, ...args));
				};
			}
			if (!isFunction(recipe)) die(6);
			if (patchListener !== void 0 && !isFunction(patchListener)) die(7);
			let result;
			if (isDraftable(base)) {
				const scope = enterScope(this);
				const proxy = createProxy(scope, base, void 0);
				let hasError = true;
				try {
					result = recipe(proxy);
					hasError = false;
				} finally {
					if (hasError) revokeScope(scope);
					else leaveScope(scope);
				}
				usePatchesInScope(scope, patchListener);
				return processResult(result, scope);
			} else if (!base || !isObjectish(base)) {
				result = recipe(base);
				if (result === void 0) result = base;
				if (result === NOTHING) result = void 0;
				if (this.autoFreeze_) freeze(result, true);
				if (patchListener) {
					const p = [];
					const ip = [];
					getPlugin(PluginPatches).generateReplacementPatches_(base, result, {
						patches_: p,
						inversePatches_: ip,
					});
					patchListener(p, ip);
				}
				return result;
			} else die(1, base);
		};
		this.produceWithPatches = (base, recipe) => {
			if (isFunction(base)) {
				return (state, ...args) => this.produceWithPatches(state, (draft) => base(draft, ...args));
			}
			let patches, inversePatches;
			const result = this.produce(base, recipe, (p, ip) => {
				patches = p;
				inversePatches = ip;
			});
			return [result, patches, inversePatches];
		};
		if (isBoolean(config?.autoFreeze)) this.setAutoFreeze(config.autoFreeze);
		const strictShallowCopy = config?.useStrictShallowCopy;
		if (isBoolean(strictShallowCopy) || strictShallowCopy === "class_only")
			this.setUseStrictShallowCopy(strictShallowCopy);
		if (isBoolean(config?.useStrictIteration))
			this.setUseStrictIteration(config.useStrictIteration);
	},
});
/** @line 872 */
({
	method(e) {
		((this.autoFreeze_ = !0),
			(this.useStrictShallowCopy_ = !1),
			(this.useStrictIteration_ = !1),
			(this.produce = (n, r, c) => {
				if (W(n) && !W(r)) {
					let a = r;
					r = n;
					let u = this;
					return function (l = a, ...i) {
						return u.produce(l, (s) => r.call(this, s, ...i));
					};
				}
				(W(r) || z(6), c !== void 0 && !W(c) && z(7));
				let o;
				if (R(n)) {
					let a = xe(this),
						u = q(a, n, void 0),
						w = !0;
					try {
						((o = r(u)), (w = !1));
					} finally {
						w ? De(a) : be(a);
					}
					return (ke(a, c), Te(o, a));
				} else if (!n || !Q(n)) {
					if (
						((o = r(n)),
						o === void 0 && (o = n),
						o === ve && (o = void 0),
						this.autoFreeze_ && H(o, !0),
						c)
					) {
						let a = [],
							u = [];
						($(_e).generateReplacementPatches_(n, o, { patches_: a, inversePatches_: u }), c(a, u));
					}
					return o;
				} else z(1, n);
			}),
			(this.produceWithPatches = (n, r) => {
				if (W(n)) return (u, ...w) => this.produceWithPatches(u, (l) => n(l, ...w));
				let c, o;
				return [
					this.produce(n, r, (u, w) => {
						((c = u), (o = w));
					}),
					c,
					o,
				];
			}),
			Pe(e?.autoFreeze) && this.setAutoFreeze(e.autoFreeze));
		let t = e?.useStrictShallowCopy;
		((Pe(t) || t === "class_only") && this.setUseStrictShallowCopy(t),
			Pe(e?.useStrictIteration) && this.setUseStrictIteration(e.useStrictIteration));
	},
});
/** @line 872 */
({
	method(e) {
		((this.autoFreeze_ = !0),
			(this.useStrictShallowCopy_ = !1),
			(this.useStrictIteration_ = !1),
			(this.produce = (e, t, r) => {
				let n;
				if (A(e) && !A(t)) {
					let r = t;
					t = e;
					let n = this;
					return function (e = r, ...i) {
						return n.produce(e, (e) => t.call(this, e, ...i));
					};
				}
				if ((A(t) || l(6), void 0 === r || A(r) || l(7), v(e))) {
					let i = Z(this),
						o = eS(i, e, void 0),
						a = !0;
					try {
						((n = t(o)), (a = !1));
					} finally {
						a ? V(i) : Y(i);
					}
					return (Q(i, r), et(n, i));
				}
				if (e && F(e)) l(1);
				else {
					if (
						(void 0 === (n = t(e)) && (n = e),
						n === o && (n = void 0),
						this.autoFreeze_ && L(n, !0),
						r)
					) {
						let t = [],
							i = [];
						(B(J).generateReplacementPatches_(e, n, { patches_: t, inversePatches_: i }), r(t, i));
					}
					return n;
				}
			}),
			(this.produceWithPatches = (e, t) => {
				let r, n;
				return A(e)
					? (t, ...r) => this.produceWithPatches(t, (t) => e(t, ...r))
					: [
							this.produce(e, t, (e, t) => {
								((r = e), (n = t));
							}),
							r,
							n,
						];
			}),
			E(e?.autoFreeze) && this.setAutoFreeze(e.autoFreeze));
		let t = e?.useStrictShallowCopy;
		((E(t) || "class_only" === t) && this.setUseStrictShallowCopy(t),
			E(e?.useStrictIteration) && this.setUseStrictIteration(e.useStrictIteration));
	},
});
/** @line 895 */
(base, recipe, patchListener) => {
	if (isFunction(base) && !isFunction(recipe)) {
		const defaultBase = recipe;
		recipe = base;
		const self = this;
		return function curriedProduce(base2 = defaultBase, ...args) {
			return self.produce(base2, (draft) => recipe.call(this, draft, ...args));
		};
	}
	if (!isFunction(recipe)) die(6);
	if (patchListener !== void 0 && !isFunction(patchListener)) die(7);
	let result;
	if (isDraftable(base)) {
		const scope = enterScope(this);
		const proxy = createProxy(scope, base, void 0);
		let hasError = true;
		try {
			result = recipe(proxy);
			hasError = false;
		} finally {
			if (hasError) revokeScope(scope);
			else leaveScope(scope);
		}
		usePatchesInScope(scope, patchListener);
		return processResult(result, scope);
	} else if (!base || !isObjectish(base)) {
		result = recipe(base);
		if (result === void 0) result = base;
		if (result === NOTHING) result = void 0;
		if (this.autoFreeze_) freeze(result, true);
		if (patchListener) {
			const p = [];
			const ip = [];
			getPlugin(PluginPatches).generateReplacementPatches_(base, result, {
				patches_: p,
				inversePatches_: ip,
			});
			patchListener(p, ip);
		}
		return result;
	} else die(1, base);
};
/** @line 895 */
(n, r, c) => {
	if (W(n) && !W(r)) {
		let a = r;
		r = n;
		let u = this;
		return function (l = a, ...i) {
			return u.produce(l, (s) => r.call(this, s, ...i));
		};
	}
	(W(r) || z(6), c !== void 0 && !W(c) && z(7));
	let o;
	if (R(n)) {
		let a = xe(this),
			u = q(a, n, void 0),
			w = !0;
		try {
			((o = r(u)), (w = !1));
		} finally {
			w ? De(a) : be(a);
		}
		return (ke(a, c), Te(o, a));
	} else if (!n || !Q(n)) {
		if (
			((o = r(n)),
			o === void 0 && (o = n),
			o === ve && (o = void 0),
			this.autoFreeze_ && H(o, !0),
			c)
		) {
			let a = [],
				u = [];
			($(_e).generateReplacementPatches_(n, o, { patches_: a, inversePatches_: u }), c(a, u));
		}
		return o;
	} else z(1, n);
};
/** @line 895 */
(e, t, r) => {
	let n;
	if (A(e) && !A(t)) {
		let r = t;
		t = e;
		let n = this;
		return function (e = r, ...i) {
			return n.produce(e, (e) => t.call(this, e, ...i));
		};
	}
	if ((A(t) || l(6), void 0 === r || A(r) || l(7), v(e))) {
		let i = Z(this),
			o = eS(i, e, void 0),
			a = !0;
		try {
			((n = t(o)), (a = !1));
		} finally {
			a ? V(i) : Y(i);
		}
		return (Q(i, r), et(n, i));
	}
	if (e && F(e)) l(1);
	else {
		if (
			(void 0 === (n = t(e)) && (n = e), n === o && (n = void 0), this.autoFreeze_ && L(n, !0), r)
		) {
			let t = [],
				i = [];
			(B(J).generateReplacementPatches_(e, n, { patches_: t, inversePatches_: i }), r(t, i));
		}
		return n;
	}
};
/** @line 945 */
(base, recipe) => {
	if (isFunction(base)) {
		return (state, ...args) => this.produceWithPatches(state, (draft) => base(draft, ...args));
	}
	let patches, inversePatches;
	const result = this.produce(base, recipe, (p, ip) => {
		patches = p;
		inversePatches = ip;
	});
	return [result, patches, inversePatches];
};
/** @line 945 */
(n, r) => {
	if (W(n)) return (u, ...w) => this.produceWithPatches(u, (l) => n(l, ...w));
	let c, o;
	return [
		this.produce(n, r, (u, w) => {
			((c = u), (o = w));
		}),
		c,
		o,
	];
};
/** @line 945 */
(e, t) => {
	let r, n;
	return A(e)
		? (t, ...r) => this.produceWithPatches(t, (t) => e(t, ...r))
		: [
				this.produce(e, t, (e, t) => {
					((r = e), (n = t));
				}),
				r,
				n,
			];
};
/** @line 964 */
({
	method(base) {
		if (!isDraftable(base)) die(8);
		if (isDraft(base)) base = current(base);
		const scope = enterScope(this);
		const proxy = createProxy(scope, base, void 0);
		proxy[DRAFT_STATE].isManual_ = true;
		leaveScope(scope);
		return proxy;
	},
});
/** @line 964 */
({
	method(e) {
		(R(e) || z(8), k(e) && (e = Ye(e)));
		let t = xe(this),
			n = q(t, e, void 0);
		return ((n[v].isManual_ = !0), be(t), n);
	},
});
/** @line 975 */
({
	method(draft, patchListener) {
		const state = draft && draft[DRAFT_STATE];
		if (!state || !state.isManual_) die(9);
		const { scope_: scope } = state;
		usePatchesInScope(scope, patchListener);
		return processResult(void 0, scope);
	},
});
/** @line 975 */
({
	method(e, t) {
		let n = e && e[v];
		(!n || !n.isManual_) && z(9);
		let { scope_: r } = n;
		return (ke(r, t), Te(void 0, r));
	},
});
/** @line 975 */
({
	method(e, t) {
		let r = e && e[s];
		(r && r.isManual_) || l(9);
		let { scope_: n } = r;
		return (Q(n, t), et(void 0, n));
	},
});
/** @line 1011 */
({
	method(base, patches) {
		let i;
		for (i = patches.length - 1; i >= 0; i--) {
			const patch = patches[i];
			if (patch.path.length === 0 && patch.op === "replace") {
				base = patch.value;
				break;
			}
		}
		if (i > -1) {
			patches = patches.slice(i + 1);
		}
		const applyPatchesImpl = getPlugin(PluginPatches).applyPatches_;
		if (isDraft(base)) {
			return applyPatchesImpl(base, patches);
		}
		return this.produce(base, (draft) => applyPatchesImpl(draft, patches));
	},
});
/** @line 1011 */
({
	method(e, t) {
		let n;
		for (n = t.length - 1; n >= 0; n--) {
			let c = t[n];
			if (c.path.length === 0 && c.op === "replace") {
				e = c.value;
				break;
			}
		}
		n > -1 && (t = t.slice(n + 1));
		let r = $(_e).applyPatches_;
		return k(e) ? r(e, t) : this.produce(e, (c) => r(c, t));
	},
});
/** @line 1011 */
({
	method(e, t) {
		let r;
		for (r = t.length - 1; r >= 0; r--) {
			let n = t[r];
			if (0 === n.path.length && "replace" === n.op) {
				e = n.value;
				break;
			}
		}
		r > -1 && (t = t.slice(r + 1));
		let n = B(J).applyPatches_;
		return g(e) ? n(e, t) : this.produce(e, (e) => n(e, t));
	},
});
/** @line 1033 */
(function createProxy(rootScope, value, parent, key) {
	const [draft, state] = isMap(value)
		? getPlugin(PluginMapSet).proxyMap_(value, parent)
		: isSet(value)
			? getPlugin(PluginMapSet).proxySet_(value, parent)
			: createProxyProxy(value, parent);
	const scope = parent?.scope_ ?? getCurrentScope();
	scope.drafts_.push(state);
	state.callbacks_ = parent?.callbacks_ ?? [];
	state.key_ = key;
	return draft;
});
/** @line 1033 */
(function q(e, t, n, r) {
	let [c, o] = ae(t) ? $(se).proxyMap_(t, n) : Z(t) ? $(se).proxySet_(t, n) : ht(t, n);
	return (
		(n?.scope_ ?? he()).drafts_.push(o), (o.callbacks_ = n?.callbacks_ ?? []), (o.key_ = r), c
	);
});
/** @line 1033 */
(function eS(t, r, n, i) {
	let [o, a] = j(r)
		? B($).proxyMap_(r, n)
		: x(r)
			? B($).proxySet_(r, n)
			: (function (t, r) {
					let n = D(t),
						i = {
							type_: +!!n,
							scope_: r ? r.scope_ : e,
							modified_: !1,
							finalized_: !1,
							assigned_: void 0,
							parent_: r,
							base_: t,
							draft_: null,
							copy_: null,
							revoke_: null,
							isManual_: !1,
							callbacks_: void 0,
							childKey_: void 0,
							childDraft_: void 0,
						},
						o = i,
						a = ep;
					n && ((o = [i]), (a = ed));
					let { revoke: s, proxy: l } = Proxy.revocable(o, a);
					return ((i.draft_ = l), (i.revoke_ = s), [l, i]);
				})(r, n);
	return ((n?.scope_ ?? e).drafts_.push(a), (a.callbacks_ = n?.callbacks_ ?? []), (a.key_ = i), o);
});
/** @line 1043 */
(function ew(e) {
	return (
		g(e) || l(10),
		(function e(t) {
			let r;
			if (!v(t) || T(t)) return t;
			let n = t[s],
				i = !0;
			if (n) {
				if (!n.modified_) return n.base_;
				((n.finalized_ = !0),
					(r = U(3 === n.type_ ? t : n.copy_, n.scope_.immer_.useStrictShallowCopy_)),
					(i = n.scope_.immer_.shouldUseStrictIteration()));
			} else r = U(t, !0);
			let o = r,
				a = x(r);
			a && (r = new Set());
			let l = n && !a ? n.base_ : void 0;
			return (
				z(
					o,
					(t, i) => {
						if (void 0 !== l && i === O(l, t, n.type_)) return;
						let o = e(i);
						(a || o !== i) && I(r, t, o);
					},
					i,
				),
				n && (n.finalized_ = !1),
				r
			);
		})(e)
	);
});
/** @line 1048 */
(function currentImpl(value) {
	if (!isDraftable(value) || isFrozen(value)) return value;
	const state = value[DRAFT_STATE];
	let copy;
	let strict = true;
	if (state) {
		if (!state.modified_) return state.base_;
		state.finalized_ = true;
		copy = shallowCopy(
			state.type_ === 3 ? value : state.copy_,
			state.scope_.immer_.useStrictShallowCopy_,
		);
		strict = state.scope_.immer_.shouldUseStrictIteration();
	} else {
		copy = shallowCopy(value, true);
	}
	const source = copy;
	const setCopy = isSet(copy);
	if (setCopy) copy = /* @__PURE__ */ new Set();
	const base = state && !setCopy ? state.base_ : void 0;
	each(
		source,
		(key, childValue) => {
			if (base !== void 0 && childValue === get(base, key, state.type_)) return;
			const childCopy = currentImpl(childValue);
			if (setCopy || childCopy !== childValue) set(copy, key, childCopy);
		},
		strict,
	);
	if (state) {
		state.finalized_ = false;
	}
	return copy;
});
/** @line 1048 */
(function Je(e) {
	if (!R(e) || X(e)) return e;
	let t = e[v],
		n,
		r = !0;
	if (t) {
		if (!t.modified_) return t.base_;
		((t.finalized_ = !0),
			(n = Ie(t.type_ === 3 ? e : t.copy_, t.scope_.immer_.useStrictShallowCopy_)),
			(r = t.scope_.immer_.shouldUseStrictIteration()));
	} else n = Ie(e, !0);
	let c = n,
		o = Z(n);
	o && (n = new Set());
	let a = t && !o ? t.base_ : void 0;
	return (
		fe(
			c,
			(u, w) => {
				if (a !== void 0 && w === x(a, u, t.type_)) return;
				let l = Je(w);
				(o || l !== w) && de(n, u, l);
			},
			r,
		),
		t && (t.finalized_ = !1),
		n
	);
});
/** @line 1073 */
(key, childValue) => {
	if (base !== void 0 && childValue === get(base, key, state.type_)) return;
	const childCopy = currentImpl(childValue);
	if (setCopy || childCopy !== childValue) set(copy, key, childCopy);
};
/** @line 1073 */
(u, w) => {
	if (a !== void 0 && w === x(a, u, t.type_)) return;
	let l = Je(w);
	(o || l !== w) && de(n, u, l);
};
/** @line 1073 */
(t, i) => {
	if (void 0 !== l && i === O(l, t, n.type_)) return;
	let o = e(i);
	(a || o !== i) && I(r, t, o);
};
/** @line 1089 */
(function enablePatches() {
    const errorOffset = 16;
    if (false) {
      errors.push(
        'Sets cannot have "replace" patches.',
        function(op) {
          return "Unsupported patch operation: " + op;
        },
        function(path) {
          return "Cannot apply patch, path doesn't resolve: " + path;
        },
        "Patching reserved attributes like __proto__, prototype and constructor is not allowed"
      );
    }
    function getPath(target, path = []) {
      let state = target;
      while (true) {
        if (state.key_ !== void 0) {
          const parentCopy = state.parent_.copy_ ?? state.parent_.base_;
          const proxyDraft = getProxyDraft(get(parentCopy, state.key_));
          const valueAtKey = get(parentCopy, state.key_);
          if (valueAtKey === void 0) {
            return null;
          }
          if (valueAtKey !== state.draft_ && valueAtKey !== state.copy_) {
            return null;
          }
          if (proxyDraft != null && proxyDraft.base_ !== state.base_) {
            return null;
          }
          const isSet2 = state.parent_.type_ === 3;
          let key;
          if (isSet2) {
            const setParent = state.parent_;
            key = Array.from(setParent.drafts_.keys()).indexOf(state.key_);
          } else {
            key = state.key_;
          }
          if (!(isSet2 && parentCopy.size > key || has(parentCopy, key))) {
            return null;
          }
          if (state.parent_.type_ === 1 && state.parent_.allIndicesReassigned_) {
            return null;
          }
          path.push(key);
        }
        if (!state.parent_)
          break;
        state = state.parent_;
      }
      path.reverse();
      try {
        resolvePath(state.copy_, path);
      } catch (e) {
        return null;
      }
      return path;
    }
    function resolvePath(base, path) {
      let current2 = base;
      for (let i = 0; i < path.length - 1; i++) {
        const key = path[i];
        current2 = get(current2, key);
        if (!isObjectish(current2) || current2 === null) {
          throw new Error(`Cannot resolve path at '${path.join("/")}'`);
        }
      }
      return current2;
    }
    const REPLACE = "replace";
    const ADD = "add";
    const REMOVE = "remove";
    function generatePatches_(state, basePath, scope) {
      var _a;
      const processed = (_a = state.scope_).processedForPatches_ ?? (_a.processedForPatches_ = /* @__PURE__ */ new Set());
      if (processed.has(state)) {
        return;
      }
      processed.add(state);
      const { patches_, inversePatches_ } = scope;
      switch (state.type_) {
        case 0:
        case 2:
          return generatePatchesFromAssigned(
            state,
            basePath,
            patches_,
            inversePatches_
          );
        case 1:
          return generateArrayPatches(
            state,
            basePath,
            patches_,
            inversePatches_
          );
        case 3:
          return generateSetPatches(
            state,
            basePath,
            patches_,
            inversePatches_
          );
      }
    }
    function generateArrayPatches(state, basePath, patches, inversePatches) {
      let { base_, assigned_ } = state;
      let copy_ = state.copy_;
      if (copy_.length < base_.length) {
        ;
        [base_, copy_] = [copy_, base_];
        [patches, inversePatches] = [inversePatches, patches];
      }
      const baseLength = base_.length;
      const pushReplace = (i) => {
        const copiedItem = copy_[i];
        const baseItem = base_[i];
        if (copiedItem === baseItem)
          return;
        const childState = copiedItem?.[DRAFT_STATE];
        if (childState && childState.modified_) {
          return;
        }
        const path = basePath.concat([i]);
        patches.push({
          op: REPLACE,
          path,
          // Need to maybe clone it, as it can in fact be the original value
          // due to the base/copy inversion at the start of this function
          value: clonePatchValueIfNeeded(copiedItem)
        });
        inversePatches.push({
          op: REPLACE,
          path,
          value: clonePatchValueIfNeeded(baseItem)
        });
      };
      if (state.allIndicesReassigned_ === true) {
        for (let i = 0; i < baseLength; i++)
          pushReplace(i);
      } else if (assigned_) {
        const indices = [];
        assigned_.forEach((isAssigned, key) => {
          const i = +key;
          if (isAssigned && i < baseLength && "" + i === key)
            indices.push(i);
        });
        if (indices.length > 1)
          indices.sort((x, y) => x - y);
        for (let j = 0; j < indices.length; j++)
          pushReplace(indices[j]);
      }
      for (let i = base_.length; i < copy_.length; i++) {
        const path = basePath.concat([i]);
        patches.push({
          op: ADD,
          path,
          // Need to maybe clone it, as it can in fact be the original value
          // due to the base/copy inversion at the start of this function
          value: clonePatchValueIfNeeded(copy_[i])
        });
      }
      for (let i = copy_.length - 1; base_.length <= i; --i) {
        const path = basePath.concat([i]);
        inversePatches.push({
          op: REMOVE,
          path
        });
      }
    }
    function generatePatchesFromAssigned(state, basePath, patches, inversePatches) {
      const { base_, copy_, type_ } = state;
      each(state.assigned_, (key, assignedValue) => {
        const origValue = get(base_, key, type_);
        const value = get(copy_, key, type_);
        const op = !assignedValue ? REMOVE : has(base_, key) ? REPLACE : ADD;
        if (origValue === value && op === REPLACE)
          return;
        const path = basePath.concat(key);
        patches.push(
          op === REMOVE ? { op, path } : { op, path, value: clonePatchValueIfNeeded(value) }
        );
        inversePatches.push(
          op === ADD ? { op: REMOVE, path } : op === REMOVE ? { op: ADD, path, value: clonePatchValueIfNeeded(origValue) } : { op: REPLACE, path, value: clonePatchValueIfNeeded(origValue) }
        );
      });
    }
    function generateSetPatches(state, basePath, patches, inversePatches) {
      let { base_, copy_ } = state;
      const newInverse = [];
      let i = 0;
      base_.forEach((value) => {
        if (!copy_.has(value)) {
          const path = basePath.concat([i]);
          patches.push({
            op: REMOVE,
            path,
            value
          });
          newInverse.push({
            op: ADD,
            path,
            value
          });
        }
        i++;
      });
      i = 0;
      copy_.forEach((value) => {
        if (!base_.has(value)) {
          const path = basePath.concat([i]);
          patches.push({
            op: ADD,
            path,
            value
          });
          newInverse.push({
            op: REMOVE,
            path,
            value
          });
        }
        i++;
      });
      for (let j = newInverse.length - 1; j >= 0; j--)
        inversePatches.push(newInverse[j]);
    }
    function generateReplacementPatches_(baseValue, replacement, scope) {
      const { patches_, inversePatches_ } = scope;
      patches_.push({
        op: REPLACE,
        path: [],
        value: replacement === NOTHING ? void 0 : replacement
      });
      inversePatches_.push({
        op: REPLACE,
        path: [],
        value: baseValue
      });
    }
    function applyPatches_(draft, patches) {
      patches.forEach((patch) => {
        const { path, op } = patch;
        let base = draft;
        for (let i = 0; i < path.length - 1; i++) {
          const parentType = getArchtype(base);
          let p = path[i];
          if (typeof p !== "string" && typeof p !== "number" && typeof p !== "symbol") {
            p = "" + p;
          }
          if ((parentType === 0 || parentType === 1) && (p === "__proto__" || p === CONSTRUCTOR))
            die(errorOffset + 3);
          if (isFunction(base) && p === PROTOTYPE)
            die(errorOffset + 3);
          base = get(base, p);
          if (base === null || !isObjectish(base))
            die(errorOffset + 2, path.join("/"));
        }
        const type = getArchtype(base);
        const value = deepClonePatchValue(patch.value);
        const key = path[path.length - 1];
        switch (op) {
          case REPLACE:
            switch (type) {
              case 2:
                return base.set(key, value);
              case 3:
                die(errorOffset);
              default:
                return base[key] = value;
            }
          case ADD:
            switch (type) {
              case 1:
                return key === "-" ? base.push(value) : base.splice(key, 0, value);
              case 2:
                return base.set(key, value);
              case 3:
                return base.add(value);
              default:
                return base[key] = value;
            }
          case REMOVE:
            switch (type) {
              case 1:
                return base.splice(key, 1);
              case 2:
                return base.delete(key);
              case 3:
                return base.delete(patch.value);
              default:
                return delete base[key];
            }
          default:
            die(errorOffset + 1, op);
        }
      });
      return draft;
    }
    function deepClonePatchValue(obj) {
      if (!isDraftable(obj))
        return obj;
      if (isArray(obj))
        return obj.map(deepClonePatchValue);
      if (isMap(obj))
        return new Map(
          Array.from(obj.entries()).map(([k, v]) => [k, deepClonePatchValue(v)])
        );
      if (isSet(obj))
        return new Set(Array.from(obj).map(deepClonePatchValue));
      const cloned = Object.create(getPrototypeOf(obj));
      for (const key in obj)
        cloned[key] = deepClonePatchValue(obj[key]);
      if (has(obj, DRAFTABLE))
        cloned[DRAFTABLE] = obj[DRAFTABLE];
      return cloned;
    }
    function clonePatchValueIfNeeded(obj) {
      if (isDraft(obj)) {
        return deepClonePatchValue(obj);
      } else
        return obj;
    }
    loadPlugin(PluginPatches, {
      applyPatches_,
      generatePatches_,
      generateReplacementPatches_,
      getPath
    });
  });
/** @line 1089 */
(function mt() {
	function t(d, S = []) {
		let y = d;
		for (;;) {
			if (y.key_ !== void 0) {
				let O = y.parent_.copy_ ?? y.parent_.base_,
					I = Ke(x(O, y.key_)),
					P = x(O, y.key_);
				if (P === void 0 || (P !== y.draft_ && P !== y.copy_) || (I != null && I.base_ !== y.base_))
					return null;
				let M = y.parent_.type_ === 3,
					f;
				if (M) {
					let _ = y.parent_;
					f = Array.from(_.drafts_.keys()).indexOf(y.key_);
				} else f = y.key_;
				if (
					!((M && O.size > f) || re(O, f)) ||
					(y.parent_.type_ === 1 && y.parent_.allIndicesReassigned_)
				)
					return null;
				S.push(f);
			}
			if (!y.parent_) break;
			y = y.parent_;
		}
		S.reverse();
		try {
			n(y.copy_, S);
		} catch {
			return null;
		}
		return S;
	}
	function n(d, S) {
		let y = d;
		for (let O = 0; O < S.length - 1; O++) {
			let I = S[O];
			if (((y = x(y, I)), !Q(y) || y === null))
				throw new Error(`Cannot resolve path at '${S.join("/")}'`);
		}
		return y;
	}
	let r = "replace",
		c = "add",
		o = "remove";
	function a(d, S, y) {
		var O;
		let I = (O = d.scope_).processedForPatches_ ?? (O.processedForPatches_ = new Set());
		if (I.has(d)) return;
		I.add(d);
		let { patches_: P, inversePatches_: M } = y;
		switch (d.type_) {
			case 0:
			case 2:
				return w(d, S, P, M);
			case 1:
				return u(d, S, P, M);
			case 3:
				return l(d, S, P, M);
		}
	}
	function u(d, S, y, O) {
		let { base_: I, assigned_: P } = d,
			M = d.copy_;
		M.length < I.length && (([I, M] = [M, I]), ([y, O] = [O, y]));
		let f = I.length,
			_ = (p) => {
				let h = M[p],
					g = I[p];
				if (h === g) return;
				let b = h?.[v];
				if (b && b.modified_) return;
				let N = S.concat([p]);
				(y.push({ op: r, path: N, value: E(h) }), O.push({ op: r, path: N, value: E(g) }));
			};
		if (d.allIndicesReassigned_ === !0) for (let p = 0; p < f; p++) _(p);
		else if (P) {
			let p = [];
			(P.forEach((h, g) => {
				let b = +g;
				h && b < f && "" + b === g && p.push(b);
			}),
				p.length > 1 && p.sort((h, g) => h - g));
			for (let h = 0; h < p.length; h++) _(p[h]);
		}
		for (let p = I.length; p < M.length; p++) {
			let h = S.concat([p]);
			y.push({ op: c, path: h, value: E(M[p]) });
		}
		for (let p = M.length - 1; I.length <= p; --p) {
			let h = S.concat([p]);
			O.push({ op: o, path: h });
		}
	}
	function w(d, S, y, O) {
		let { base_: I, copy_: P, type_: M } = d;
		fe(d.assigned_, (f, _) => {
			let p = x(I, f, M),
				h = x(P, f, M),
				g = _ ? (re(I, f) ? r : c) : o;
			if (p === h && g === r) return;
			let b = S.concat(f);
			(y.push(g === o ? { op: g, path: b } : { op: g, path: b, value: E(h) }),
				O.push(
					g === c
						? { op: o, path: b }
						: g === o
							? { op: c, path: b, value: E(p) }
							: { op: r, path: b, value: E(p) },
				));
		});
	}
	function l(d, S, y, O) {
		let { base_: I, copy_: P } = d,
			M = [],
			f = 0;
		(I.forEach((_) => {
			if (!P.has(_)) {
				let p = S.concat([f]);
				(y.push({ op: o, path: p, value: _ }), M.push({ op: c, path: p, value: _ }));
			}
			f++;
		}),
			(f = 0),
			P.forEach((_) => {
				if (!I.has(_)) {
					let p = S.concat([f]);
					(y.push({ op: c, path: p, value: _ }), M.push({ op: o, path: p, value: _ }));
				}
				f++;
			}));
		for (let _ = M.length - 1; _ >= 0; _--) O.push(M[_]);
	}
	function i(d, S, y) {
		let { patches_: O, inversePatches_: I } = y;
		(O.push({ op: r, path: [], value: S === ve ? void 0 : S }),
			I.push({ op: r, path: [], value: d }));
	}
	function s(d, S) {
		return (
			S.forEach((y) => {
				let { path: O, op: I } = y,
					P = d;
				for (let p = 0; p < O.length - 1; p++) {
					let h = B(P),
						g = O[p];
					(typeof g != "string" && typeof g != "number" && typeof g != "symbol" && (g = "" + g),
						(h === 0 || h === 1) && (g === "__proto__" || g === ie) && z(19),
						W(P) && g === K && z(19),
						(P = x(P, g)),
						(P === null || !Q(P)) && z(18, O.join("/")));
				}
				let M = B(P),
					f = m(y.value),
					_ = O[O.length - 1];
				switch (I) {
					case r:
						switch (M) {
							case 2:
								return P.set(_, f);
							case 3:
								z(16);
							default:
								return (P[_] = f);
						}
					case c:
						switch (M) {
							case 1:
								return _ === "-" ? P.push(f) : P.splice(_, 0, f);
							case 2:
								return P.set(_, f);
							case 3:
								return P.add(f);
							default:
								return (P[_] = f);
						}
					case o:
						switch (M) {
							case 1:
								return P.splice(_, 1);
							case 2:
								return P.delete(_);
							case 3:
								return P.delete(y.value);
							default:
								return delete P[_];
						}
					default:
						z(17, I);
				}
			}),
			d
		);
	}
	function m(d) {
		if (!R(d)) return d;
		if (G(d)) return d.map(m);
		if (ae(d)) return new Map(Array.from(d.entries()).map(([y, O]) => [y, m(O)]));
		if (Z(d)) return new Set(Array.from(d).map(m));
		let S = Object.create(V(d));
		for (let y in d) S[y] = m(d[y]);
		return (re(d, Y) && (S[Y] = d[Y]), S);
	}
	function E(d) {
		return k(d) ? m(d) : d;
	}
	Ce(_e, { applyPatches_: s, generatePatches_: a, generateReplacementPatches_: i, getPath: t });
});
/** @line 1089 */
(function eP() {
	let e = "replace",
		t = "remove";
	function r(e) {
		if (!v(e)) return e;
		if (D(e)) return e.map(r);
		if (j(e)) return new Map(Array.from(e.entries()).map(([e, t]) => [e, r(t)]));
		if (x(e)) return new Set(Array.from(e).map(r));
		let t = Object.create(_(e));
		for (let n in e) t[n] = r(e[n]);
		return (k(e, a) && (t[a] = e[a]), t);
	}
	function n(e) {
		return g(e) ? r(e) : e;
	}
	H(J, {
		applyPatches_: function (n, i) {
			return (
				i.forEach((i) => {
					let { path: o, op: a } = i,
						s = n;
					for (let e = 0; e < o.length - 1; e++) {
						let t = M(s),
							r = o[e];
						("string" != typeof r && "number" != typeof r && "symbol" != typeof r && (r = "" + r),
							(0 === t || 1 === t) && ("__proto__" === r || r === f) && l(19),
							A(s) && r === u && l(19),
							(null !== (s = O(s, r)) && F(s)) || l(18, o.join("/")));
					}
					let c = M(s),
						_ = r(i.value),
						p = o[o.length - 1];
					switch (a) {
						case e:
							switch (c) {
								case 2:
									return s.set(p, _);
								case 3:
									l(16);
								default:
									return (s[p] = _);
							}
						case "add":
							switch (c) {
								case 1:
									return "-" === p ? s.push(_) : s.splice(p, 0, _);
								case 2:
									return s.set(p, _);
								case 3:
									return s.add(_);
								default:
									return (s[p] = _);
							}
						case t:
							switch (c) {
								case 1:
									return s.splice(p, 1);
								case 2:
									return s.delete(p);
								case 3:
									return s.delete(i.value);
								default:
									return delete s[p];
							}
						default:
							l(17);
					}
				}),
				n
			);
		},
		generatePatches_: function (r, i, o) {
			var a;
			let l = (a = r.scope_).processedForPatches_ ?? (a.processedForPatches_ = new Set());
			if (l.has(r)) return;
			l.add(r);
			let { patches_: c, inversePatches_: _ } = o;
			switch (r.type_) {
				case 0:
				case 2:
					return (function (r, i, o, a) {
						let { base_: s, copy_: l, type_: c } = r;
						z(r.assigned_, (r, _) => {
							let f = O(s, r, c),
								u = O(l, r, c),
								p = _ ? (k(s, r) ? e : "add") : t;
							if (f === u && p === e) return;
							let d = i.concat(r);
							(o.push(p === t ? { op: p, path: d } : { op: p, path: d, value: n(u) }),
								a.push(
									"add" === p
										? { op: t, path: d }
										: p === t
											? { op: "add", path: d, value: n(f) }
											: { op: e, path: d, value: n(f) },
								));
						});
					})(r, i, c, _);
				case 1:
					return (function (r, i, o, a) {
						let { base_: l, assigned_: c } = r,
							_ = r.copy_;
						_.length < l.length && (([l, _] = [_, l]), ([o, a] = [a, o]));
						let f = l.length,
							u = (t) => {
								let r = _[t],
									c = l[t];
								if (r === c) return;
								let f = r?.[s];
								if (f && f.modified_) return;
								let u = i.concat([t]);
								(o.push({ op: e, path: u, value: n(r) }), a.push({ op: e, path: u, value: n(c) }));
							};
						if (!0 === r.allIndicesReassigned_) for (let e = 0; e < f; e++) u(e);
						else if (c) {
							let e = [];
							(c.forEach((t, r) => {
								let n = +r;
								t && n < f && "" + n === r && e.push(n);
							}),
								e.length > 1 && e.sort((e, t) => e - t));
							for (let t = 0; t < e.length; t++) u(e[t]);
						}
						for (let e = l.length; e < _.length; e++) {
							let t = i.concat([e]);
							o.push({ op: "add", path: t, value: n(_[e]) });
						}
						for (let e = _.length - 1; l.length <= e; --e) {
							let r = i.concat([e]);
							a.push({ op: t, path: r });
						}
					})(r, i, c, _);
				case 3:
					return (function (e, r, n, i) {
						let { base_: o, copy_: a } = e,
							s = [],
							l = 0;
						(o.forEach((e) => {
							if (!a.has(e)) {
								let i = r.concat([l]);
								(n.push({ op: t, path: i, value: e }), s.push({ op: "add", path: i, value: e }));
							}
							l++;
						}),
							(l = 0),
							a.forEach((e) => {
								if (!o.has(e)) {
									let i = r.concat([l]);
									(n.push({ op: "add", path: i, value: e }), s.push({ op: t, path: i, value: e }));
								}
								l++;
							}));
						for (let e = s.length - 1; e >= 0; e--) i.push(s[e]);
					})(r, i, c, _);
			}
		},
		generateReplacementPatches_: function (t, r, n) {
			let { patches_: i, inversePatches_: a } = n;
			(i.push({ op: e, path: [], value: r === o ? void 0 : r }),
				a.push({ op: e, path: [], value: t }));
		},
		getPath: function (e, t = []) {
			let r = e;
			for (;;) {
				if (void 0 !== r.key_) {
					let e,
						n = r.parent_.copy_ ?? r.parent_.base_,
						i = R(O(n, r.key_)),
						o = O(n, r.key_);
					if (
						void 0 === o ||
						(o !== r.draft_ && o !== r.copy_) ||
						(null != i && i.base_ !== r.base_)
					)
						return null;
					let a = 3 === r.parent_.type_;
					if (
						((e = a ? Array.from(r.parent_.drafts_.keys()).indexOf(r.key_) : r.key_),
						!((a && n.size > e) || k(n, e)) ||
							(1 === r.parent_.type_ && r.parent_.allIndicesReassigned_))
					)
						return null;
					t.push(e);
				}
				if (!r.parent_) break;
				r = r.parent_;
			}
			t.reverse();
			try {
				var n = r.copy_,
					i = t;
				let e = n;
				for (let t = 0; t < i.length - 1; t++)
					if (!F((e = O(e, i[t]))) || null === e)
						throw Error(`Cannot resolve path at '${i.join("/")}'`);
			} catch (e) {
				return null;
			}
			return t;
		},
	});
});
/** @line 1089 */
(function (r, i, o, a) {
	let { base_: s, copy_: l, type_: c } = r;
	z(r.assigned_, (r, _) => {
		let f = O(s, r, c),
			u = O(l, r, c),
			p = _ ? (k(s, r) ? e : "add") : t;
		if (f === u && p === e) return;
		let d = i.concat(r);
		(o.push(p === t ? { op: p, path: d } : { op: p, path: d, value: n(u) }),
			a.push(
				"add" === p
					? { op: t, path: d }
					: p === t
						? { op: "add", path: d, value: n(f) }
						: { op: e, path: d, value: n(f) },
			));
	});
});
/** @line 1089 */
(function (r, i, o, a) {
	let { base_: l, assigned_: c } = r,
		_ = r.copy_;
	_.length < l.length && (([l, _] = [_, l]), ([o, a] = [a, o]));
	let f = l.length,
		u = (t) => {
			let r = _[t],
				c = l[t];
			if (r === c) return;
			let f = r?.[s];
			if (f && f.modified_) return;
			let u = i.concat([t]);
			(o.push({ op: e, path: u, value: n(r) }), a.push({ op: e, path: u, value: n(c) }));
		};
	if (!0 === r.allIndicesReassigned_) for (let e = 0; e < f; e++) u(e);
	else if (c) {
		let e = [];
		(c.forEach((t, r) => {
			let n = +r;
			t && n < f && "" + n === r && e.push(n);
		}),
			e.length > 1 && e.sort((e, t) => e - t));
		for (let t = 0; t < e.length; t++) u(e[t]);
	}
	for (let e = l.length; e < _.length; e++) {
		let t = i.concat([e]);
		o.push({ op: "add", path: t, value: n(_[e]) });
	}
	for (let e = _.length - 1; l.length <= e; --e) {
		let r = i.concat([e]);
		a.push({ op: t, path: r });
	}
});
/** @line 1089 */
(function (e, r, n, i) {
	let { base_: o, copy_: a } = e,
		s = [],
		l = 0;
	(o.forEach((e) => {
		if (!a.has(e)) {
			let i = r.concat([l]);
			(n.push({ op: t, path: i, value: e }), s.push({ op: "add", path: i, value: e }));
		}
		l++;
	}),
		(l = 0),
		a.forEach((e) => {
			if (!o.has(e)) {
				let i = r.concat([l]);
				(n.push({ op: "add", path: i, value: e }), s.push({ op: t, path: i, value: e }));
			}
			l++;
		}));
	for (let e = s.length - 1; e >= 0; e--) i.push(s[e]);
});
/** @line 1103 */
(function getPath(target, path = []) {
	let state = target;
	while (true) {
		if (state.key_ !== void 0) {
			const parentCopy = state.parent_.copy_ ?? state.parent_.base_;
			const proxyDraft = getProxyDraft(get(parentCopy, state.key_));
			const valueAtKey = get(parentCopy, state.key_);
			if (valueAtKey === void 0) {
				return null;
			}
			if (valueAtKey !== state.draft_ && valueAtKey !== state.copy_) {
				return null;
			}
			if (proxyDraft != null && proxyDraft.base_ !== state.base_) {
				return null;
			}
			const isSet2 = state.parent_.type_ === 3;
			let key;
			if (isSet2) {
				const setParent = state.parent_;
				key = Array.from(setParent.drafts_.keys()).indexOf(state.key_);
			} else {
				key = state.key_;
			}
			if (!((isSet2 && parentCopy.size > key) || has(parentCopy, key))) {
				return null;
			}
			if (state.parent_.type_ === 1 && state.parent_.allIndicesReassigned_) {
				return null;
			}
			path.push(key);
		}
		if (!state.parent_) break;
		state = state.parent_;
	}
	path.reverse();
	try {
		resolvePath(state.copy_, path);
	} catch (e) {
		return null;
	}
	return path;
});
/** @line 1103 */
(function t(d, S = []) {
	let y = d;
	for (;;) {
		if (y.key_ !== void 0) {
			let O = y.parent_.copy_ ?? y.parent_.base_,
				I = Ke(x(O, y.key_)),
				P = x(O, y.key_);
			if (P === void 0 || (P !== y.draft_ && P !== y.copy_) || (I != null && I.base_ !== y.base_))
				return null;
			let M = y.parent_.type_ === 3,
				f;
			if (M) {
				let _ = y.parent_;
				f = Array.from(_.drafts_.keys()).indexOf(y.key_);
			} else f = y.key_;
			if (
				!((M && O.size > f) || re(O, f)) ||
				(y.parent_.type_ === 1 && y.parent_.allIndicesReassigned_)
			)
				return null;
			S.push(f);
		}
		if (!y.parent_) break;
		y = y.parent_;
	}
	S.reverse();
	try {
		n(y.copy_, S);
	} catch {
		return null;
	}
	return S;
});
/** @line 1103 */
(function (e, t = []) {
	let r = e;
	for (;;) {
		if (void 0 !== r.key_) {
			let e,
				n = r.parent_.copy_ ?? r.parent_.base_,
				i = R(O(n, r.key_)),
				o = O(n, r.key_);
			if (void 0 === o || (o !== r.draft_ && o !== r.copy_) || (null != i && i.base_ !== r.base_))
				return null;
			let a = 3 === r.parent_.type_;
			if (
				((e = a ? Array.from(r.parent_.drafts_.keys()).indexOf(r.key_) : r.key_),
				!((a && n.size > e) || k(n, e)) ||
					(1 === r.parent_.type_ && r.parent_.allIndicesReassigned_))
			)
				return null;
			t.push(e);
		}
		if (!r.parent_) break;
		r = r.parent_;
	}
	t.reverse();
	try {
		var n = r.copy_,
			i = t;
		let e = n;
		for (let t = 0; t < i.length - 1; t++)
			if (!F((e = O(e, i[t]))) || null === e)
				throw Error(`Cannot resolve path at '${i.join("/")}'`);
	} catch (e) {
		return null;
	}
	return t;
});
/** @line 1147 */
(function resolvePath(base, path) {
	let current2 = base;
	for (let i = 0; i < path.length - 1; i++) {
		const key = path[i];
		current2 = get(current2, key);
		if (!isObjectish(current2) || current2 === null) {
			throw new Error(`Cannot resolve path at '${path.join("/")}'`);
		}
	}
	return current2;
});
/** @line 1147 */
(function n(d, S) {
	let y = d;
	for (let O = 0; O < S.length - 1; O++) {
		let I = S[O];
		if (((y = x(y, I)), !Q(y) || y === null))
			throw new Error(`Cannot resolve path at '${S.join("/")}'`);
	}
	return y;
});
/** @line 1161 */
(function generatePatches_(state, basePath, scope) {
	var _a;
	const processed =
		(_a = state.scope_).processedForPatches_ ??
		(_a.processedForPatches_ = /* @__PURE__ */ new Set());
	if (processed.has(state)) {
		return;
	}
	processed.add(state);
	const { patches_, inversePatches_ } = scope;
	switch (state.type_) {
		case 0:
		case 2:
			return generatePatchesFromAssigned(state, basePath, patches_, inversePatches_);
		case 1:
			return generateArrayPatches(state, basePath, patches_, inversePatches_);
		case 3:
			return generateSetPatches(state, basePath, patches_, inversePatches_);
	}
});
/** @line 1161 */
(function a(d, S, y) {
	var O;
	let I = (O = d.scope_).processedForPatches_ ?? (O.processedForPatches_ = new Set());
	if (I.has(d)) return;
	I.add(d);
	let { patches_: P, inversePatches_: M } = y;
	switch (d.type_) {
		case 0:
		case 2:
			return w(d, S, P, M);
		case 1:
			return u(d, S, P, M);
		case 3:
			return l(d, S, P, M);
	}
});
/** @line 1161 */
(function (r, i, o) {
	var a;
	let l = (a = r.scope_).processedForPatches_ ?? (a.processedForPatches_ = new Set());
	if (l.has(r)) return;
	l.add(r);
	let { patches_: c, inversePatches_: _ } = o;
	switch (r.type_) {
		case 0:
		case 2:
			return (function (r, i, o, a) {
				let { base_: s, copy_: l, type_: c } = r;
				z(r.assigned_, (r, _) => {
					let f = O(s, r, c),
						u = O(l, r, c),
						p = _ ? (k(s, r) ? e : "add") : t;
					if (f === u && p === e) return;
					let d = i.concat(r);
					(o.push(p === t ? { op: p, path: d } : { op: p, path: d, value: n(u) }),
						a.push(
							"add" === p
								? { op: t, path: d }
								: p === t
									? { op: "add", path: d, value: n(f) }
									: { op: e, path: d, value: n(f) },
						));
				});
			})(r, i, c, _);
		case 1:
			return (function (r, i, o, a) {
				let { base_: l, assigned_: c } = r,
					_ = r.copy_;
				_.length < l.length && (([l, _] = [_, l]), ([o, a] = [a, o]));
				let f = l.length,
					u = (t) => {
						let r = _[t],
							c = l[t];
						if (r === c) return;
						let f = r?.[s];
						if (f && f.modified_) return;
						let u = i.concat([t]);
						(o.push({ op: e, path: u, value: n(r) }), a.push({ op: e, path: u, value: n(c) }));
					};
				if (!0 === r.allIndicesReassigned_) for (let e = 0; e < f; e++) u(e);
				else if (c) {
					let e = [];
					(c.forEach((t, r) => {
						let n = +r;
						t && n < f && "" + n === r && e.push(n);
					}),
						e.length > 1 && e.sort((e, t) => e - t));
					for (let t = 0; t < e.length; t++) u(e[t]);
				}
				for (let e = l.length; e < _.length; e++) {
					let t = i.concat([e]);
					o.push({ op: "add", path: t, value: n(_[e]) });
				}
				for (let e = _.length - 1; l.length <= e; --e) {
					let r = i.concat([e]);
					a.push({ op: t, path: r });
				}
			})(r, i, c, _);
		case 3:
			return (function (e, r, n, i) {
				let { base_: o, copy_: a } = e,
					s = [],
					l = 0;
				(o.forEach((e) => {
					if (!a.has(e)) {
						let i = r.concat([l]);
						(n.push({ op: t, path: i, value: e }), s.push({ op: "add", path: i, value: e }));
					}
					l++;
				}),
					(l = 0),
					a.forEach((e) => {
						if (!o.has(e)) {
							let i = r.concat([l]);
							(n.push({ op: "add", path: i, value: e }), s.push({ op: t, path: i, value: e }));
						}
						l++;
					}));
				for (let e = s.length - 1; e >= 0; e--) i.push(s[e]);
			})(r, i, c, _);
	}
});
/** @line 1194 */
(function generateArrayPatches(state, basePath, patches, inversePatches) {
      let { base_, assigned_ } = state;
      let copy_ = state.copy_;
      if (copy_.length < base_.length) {
        ;
        [base_, copy_] = [copy_, base_];
        [patches, inversePatches] = [inversePatches, patches];
      }
      const baseLength = base_.length;
      const pushReplace = (i) => {
        const copiedItem = copy_[i];
        const baseItem = base_[i];
        if (copiedItem === baseItem)
          return;
        const childState = copiedItem?.[DRAFT_STATE];
        if (childState && childState.modified_) {
          return;
        }
        const path = basePath.concat([i]);
        patches.push({
          op: REPLACE,
          path,
          // Need to maybe clone it, as it can in fact be the original value
          // due to the base/copy inversion at the start of this function
          value: clonePatchValueIfNeeded(copiedItem)
        });
        inversePatches.push({
          op: REPLACE,
          path,
          value: clonePatchValueIfNeeded(baseItem)
        });
      };
      if (state.allIndicesReassigned_ === true) {
        for (let i = 0; i < baseLength; i++)
          pushReplace(i);
      } else if (assigned_) {
        const indices = [];
        assigned_.forEach((isAssigned, key) => {
          const i = +key;
          if (isAssigned && i < baseLength && "" + i === key)
            indices.push(i);
        });
        if (indices.length > 1)
          indices.sort((x, y) => x - y);
        for (let j = 0; j < indices.length; j++)
          pushReplace(indices[j]);
      }
      for (let i = base_.length; i < copy_.length; i++) {
        const path = basePath.concat([i]);
        patches.push({
          op: ADD,
          path,
          // Need to maybe clone it, as it can in fact be the original value
          // due to the base/copy inversion at the start of this function
          value: clonePatchValueIfNeeded(copy_[i])
        });
      }
      for (let i = copy_.length - 1; base_.length <= i; --i) {
        const path = basePath.concat([i]);
        inversePatches.push({
          op: REMOVE,
          path
        });
      }
    });
/** @line 1194 */
(function u(d, S, y, O) {
	let { base_: I, assigned_: P } = d,
		M = d.copy_;
	M.length < I.length && (([I, M] = [M, I]), ([y, O] = [O, y]));
	let f = I.length,
		_ = (p) => {
			let h = M[p],
				g = I[p];
			if (h === g) return;
			let b = h?.[v];
			if (b && b.modified_) return;
			let N = S.concat([p]);
			(y.push({ op: r, path: N, value: E(h) }), O.push({ op: r, path: N, value: E(g) }));
		};
	if (d.allIndicesReassigned_ === !0) for (let p = 0; p < f; p++) _(p);
	else if (P) {
		let p = [];
		(P.forEach((h, g) => {
			let b = +g;
			h && b < f && "" + b === g && p.push(b);
		}),
			p.length > 1 && p.sort((h, g) => h - g));
		for (let h = 0; h < p.length; h++) _(p[h]);
	}
	for (let p = I.length; p < M.length; p++) {
		let h = S.concat([p]);
		y.push({ op: c, path: h, value: E(M[p]) });
	}
	for (let p = M.length - 1; I.length <= p; --p) {
		let h = S.concat([p]);
		O.push({ op: o, path: h });
	}
});
/** @line 1203 */
(i) => {
	const copiedItem = copy_[i];
	const baseItem = base_[i];
	if (copiedItem === baseItem) return;
	const childState = copiedItem?.[DRAFT_STATE];
	if (childState && childState.modified_) {
		return;
	}
	const path = basePath.concat([i]);
	patches.push({
		op: REPLACE,
		path,
		// Need to maybe clone it, as it can in fact be the original value
		// due to the base/copy inversion at the start of this function
		value: clonePatchValueIfNeeded(copiedItem),
	});
	inversePatches.push({
		op: REPLACE,
		path,
		value: clonePatchValueIfNeeded(baseItem),
	});
};
/** @line 1203 */
(p) => {
	let h = M[p],
		g = I[p];
	if (h === g) return;
	let b = h?.[v];
	if (b && b.modified_) return;
	let N = S.concat([p]);
	(y.push({ op: r, path: N, value: E(h) }), O.push({ op: r, path: N, value: E(g) }));
};
/** @line 1259 */
(function generatePatchesFromAssigned(state, basePath, patches, inversePatches) {
	const { base_, copy_, type_ } = state;
	each(state.assigned_, (key, assignedValue) => {
		const origValue = get(base_, key, type_);
		const value = get(copy_, key, type_);
		const op = !assignedValue ? REMOVE : has(base_, key) ? REPLACE : ADD;
		if (origValue === value && op === REPLACE) return;
		const path = basePath.concat(key);
		patches.push(
			op === REMOVE ? { op, path } : { op, path, value: clonePatchValueIfNeeded(value) },
		);
		inversePatches.push(
			op === ADD
				? { op: REMOVE, path }
				: op === REMOVE
					? { op: ADD, path, value: clonePatchValueIfNeeded(origValue) }
					: { op: REPLACE, path, value: clonePatchValueIfNeeded(origValue) },
		);
	});
});
/** @line 1259 */
(function w(d, S, y, O) {
	let { base_: I, copy_: P, type_: M } = d;
	fe(d.assigned_, (f, _) => {
		let p = x(I, f, M),
			h = x(P, f, M),
			g = _ ? (re(I, f) ? r : c) : o;
		if (p === h && g === r) return;
		let b = S.concat(f);
		(y.push(g === o ? { op: g, path: b } : { op: g, path: b, value: E(h) }),
			O.push(
				g === c
					? { op: o, path: b }
					: g === o
						? { op: c, path: b, value: E(p) }
						: { op: r, path: b, value: E(p) },
			));
	});
});
/** @line 1261 */
(key, assignedValue) => {
	const origValue = get(base_, key, type_);
	const value = get(copy_, key, type_);
	const op = !assignedValue ? REMOVE : has(base_, key) ? REPLACE : ADD;
	if (origValue === value && op === REPLACE) return;
	const path = basePath.concat(key);
	patches.push(op === REMOVE ? { op, path } : { op, path, value: clonePatchValueIfNeeded(value) });
	inversePatches.push(
		op === ADD
			? { op: REMOVE, path }
			: op === REMOVE
				? { op: ADD, path, value: clonePatchValueIfNeeded(origValue) }
				: { op: REPLACE, path, value: clonePatchValueIfNeeded(origValue) },
	);
};
/** @line 1261 */
(f, _) => {
	let p = x(I, f, M),
		h = x(P, f, M),
		g = _ ? (re(I, f) ? r : c) : o;
	if (p === h && g === r) return;
	let b = S.concat(f);
	(y.push(g === o ? { op: g, path: b } : { op: g, path: b, value: E(h) }),
		O.push(
			g === c
				? { op: o, path: b }
				: g === o
					? { op: c, path: b, value: E(p) }
					: { op: r, path: b, value: E(p) },
		));
};
/** @line 1261 */
(r, _) => {
	let f = O(s, r, c),
		u = O(l, r, c),
		p = _ ? (k(s, r) ? e : "add") : t;
	if (f === u && p === e) return;
	let d = i.concat(r);
	(o.push(p === t ? { op: p, path: d } : { op: p, path: d, value: n(u) }),
		a.push(
			"add" === p
				? { op: t, path: d }
				: p === t
					? { op: "add", path: d, value: n(f) }
					: { op: e, path: d, value: n(f) },
		));
};
/** @line 1276 */
(function generateSetPatches(state, basePath, patches, inversePatches) {
	let { base_, copy_ } = state;
	const newInverse = [];
	let i = 0;
	base_.forEach((value) => {
		if (!copy_.has(value)) {
			const path = basePath.concat([i]);
			patches.push({
				op: REMOVE,
				path,
				value,
			});
			newInverse.push({
				op: ADD,
				path,
				value,
			});
		}
		i++;
	});
	i = 0;
	copy_.forEach((value) => {
		if (!base_.has(value)) {
			const path = basePath.concat([i]);
			patches.push({
				op: ADD,
				path,
				value,
			});
			newInverse.push({
				op: REMOVE,
				path,
				value,
			});
		}
		i++;
	});
	for (let j = newInverse.length - 1; j >= 0; j--) inversePatches.push(newInverse[j]);
});
/** @line 1276 */
(function l(d, S, y, O) {
	let { base_: I, copy_: P } = d,
		M = [],
		f = 0;
	(I.forEach((_) => {
		if (!P.has(_)) {
			let p = S.concat([f]);
			(y.push({ op: o, path: p, value: _ }), M.push({ op: c, path: p, value: _ }));
		}
		f++;
	}),
		(f = 0),
		P.forEach((_) => {
			if (!I.has(_)) {
				let p = S.concat([f]);
				(y.push({ op: c, path: p, value: _ }), M.push({ op: o, path: p, value: _ }));
			}
			f++;
		}));
	for (let _ = M.length - 1; _ >= 0; _--) O.push(M[_]);
});
/** @line 1280 */
(value) => {
	if (!copy_.has(value)) {
		const path = basePath.concat([i]);
		patches.push({
			op: REMOVE,
			path,
			value,
		});
		newInverse.push({
			op: ADD,
			path,
			value,
		});
	}
	i++;
};
/** @line 1280 */
(_) => {
	if (!P.has(_)) {
		let p = S.concat([f]);
		(y.push({ op: o, path: p, value: _ }), M.push({ op: c, path: p, value: _ }));
	}
	f++;
};
/** @line 1280 */
(e) => {
	if (!a.has(e)) {
		let i = r.concat([l]);
		(n.push({ op: t, path: i, value: e }), s.push({ op: "add", path: i, value: e }));
	}
	l++;
};
/** @line 1297 */
(e) => {
	if (!o.has(e)) {
		let i = r.concat([l]);
		(n.push({ op: "add", path: i, value: e }), s.push({ op: t, path: i, value: e }));
	}
	l++;
};
/** @line 1316 */
(function generateReplacementPatches_(baseValue, replacement, scope) {
	const { patches_, inversePatches_ } = scope;
	patches_.push({
		op: REPLACE,
		path: [],
		value: replacement === NOTHING ? void 0 : replacement,
	});
	inversePatches_.push({
		op: REPLACE,
		path: [],
		value: baseValue,
	});
});
/** @line 1316 */
(function i(d, S, y) {
	let { patches_: O, inversePatches_: I } = y;
	(O.push({ op: r, path: [], value: S === ve ? void 0 : S }),
		I.push({ op: r, path: [], value: d }));
});
/** @line 1329 */
(function applyPatches_(draft, patches) {
	patches.forEach((patch) => {
		const { path, op } = patch;
		let base = draft;
		for (let i = 0; i < path.length - 1; i++) {
			const parentType = getArchtype(base);
			let p = path[i];
			if (typeof p !== "string" && typeof p !== "number" && typeof p !== "symbol") {
				p = "" + p;
			}
			if ((parentType === 0 || parentType === 1) && (p === "__proto__" || p === CONSTRUCTOR))
				die(errorOffset + 3);
			if (isFunction(base) && p === PROTOTYPE) die(errorOffset + 3);
			base = get(base, p);
			if (base === null || !isObjectish(base)) die(errorOffset + 2, path.join("/"));
		}
		const type = getArchtype(base);
		const value = deepClonePatchValue(patch.value);
		const key = path[path.length - 1];
		switch (op) {
			case REPLACE:
				switch (type) {
					case 2:
						return base.set(key, value);
					case 3:
						die(errorOffset);
					default:
						return (base[key] = value);
				}
			case ADD:
				switch (type) {
					case 1:
						return key === "-" ? base.push(value) : base.splice(key, 0, value);
					case 2:
						return base.set(key, value);
					case 3:
						return base.add(value);
					default:
						return (base[key] = value);
				}
			case REMOVE:
				switch (type) {
					case 1:
						return base.splice(key, 1);
					case 2:
						return base.delete(key);
					case 3:
						return base.delete(patch.value);
					default:
						return delete base[key];
				}
			default:
				die(errorOffset + 1, op);
		}
	});
	return draft;
});
/** @line 1329 */
(function s(d, S) {
	return (
		S.forEach((y) => {
			let { path: O, op: I } = y,
				P = d;
			for (let p = 0; p < O.length - 1; p++) {
				let h = B(P),
					g = O[p];
				(typeof g != "string" && typeof g != "number" && typeof g != "symbol" && (g = "" + g),
					(h === 0 || h === 1) && (g === "__proto__" || g === ie) && z(19),
					W(P) && g === K && z(19),
					(P = x(P, g)),
					(P === null || !Q(P)) && z(18, O.join("/")));
			}
			let M = B(P),
				f = m(y.value),
				_ = O[O.length - 1];
			switch (I) {
				case r:
					switch (M) {
						case 2:
							return P.set(_, f);
						case 3:
							z(16);
						default:
							return (P[_] = f);
					}
				case c:
					switch (M) {
						case 1:
							return _ === "-" ? P.push(f) : P.splice(_, 0, f);
						case 2:
							return P.set(_, f);
						case 3:
							return P.add(f);
						default:
							return (P[_] = f);
					}
				case o:
					switch (M) {
						case 1:
							return P.splice(_, 1);
						case 2:
							return P.delete(_);
						case 3:
							return P.delete(y.value);
						default:
							return delete P[_];
					}
				default:
					z(17, I);
			}
		}),
		d
	);
});
/** @line 1329 */
(function (n, i) {
	return (
		i.forEach((i) => {
			let { path: o, op: a } = i,
				s = n;
			for (let e = 0; e < o.length - 1; e++) {
				let t = M(s),
					r = o[e];
				("string" != typeof r && "number" != typeof r && "symbol" != typeof r && (r = "" + r),
					(0 === t || 1 === t) && ("__proto__" === r || r === f) && l(19),
					A(s) && r === u && l(19),
					(null !== (s = O(s, r)) && F(s)) || l(18, o.join("/")));
			}
			let c = M(s),
				_ = r(i.value),
				p = o[o.length - 1];
			switch (a) {
				case e:
					switch (c) {
						case 2:
							return s.set(p, _);
						case 3:
							l(16);
						default:
							return (s[p] = _);
					}
				case "add":
					switch (c) {
						case 1:
							return "-" === p ? s.push(_) : s.splice(p, 0, _);
						case 2:
							return s.set(p, _);
						case 3:
							return s.add(_);
						default:
							return (s[p] = _);
					}
				case t:
					switch (c) {
						case 1:
							return s.splice(p, 1);
						case 2:
							return s.delete(p);
						case 3:
							return s.delete(i.value);
						default:
							return delete s[p];
					}
				default:
					l(17);
			}
		}),
		n
	);
});
/** @line 1330 */
(patch) => {
	const { path, op } = patch;
	let base = draft;
	for (let i = 0; i < path.length - 1; i++) {
		const parentType = getArchtype(base);
		let p = path[i];
		if (typeof p !== "string" && typeof p !== "number" && typeof p !== "symbol") {
			p = "" + p;
		}
		if ((parentType === 0 || parentType === 1) && (p === "__proto__" || p === CONSTRUCTOR))
			die(errorOffset + 3);
		if (isFunction(base) && p === PROTOTYPE) die(errorOffset + 3);
		base = get(base, p);
		if (base === null || !isObjectish(base)) die(errorOffset + 2, path.join("/"));
	}
	const type = getArchtype(base);
	const value = deepClonePatchValue(patch.value);
	const key = path[path.length - 1];
	switch (op) {
		case REPLACE:
			switch (type) {
				case 2:
					return base.set(key, value);
				case 3:
					die(errorOffset);
				default:
					return (base[key] = value);
			}
		case ADD:
			switch (type) {
				case 1:
					return key === "-" ? base.push(value) : base.splice(key, 0, value);
				case 2:
					return base.set(key, value);
				case 3:
					return base.add(value);
				default:
					return (base[key] = value);
			}
		case REMOVE:
			switch (type) {
				case 1:
					return base.splice(key, 1);
				case 2:
					return base.delete(key);
				case 3:
					return base.delete(patch.value);
				default:
					return delete base[key];
			}
		default:
			die(errorOffset + 1, op);
	}
};
/** @line 1330 */
(y) => {
	let { path: O, op: I } = y,
		P = d;
	for (let p = 0; p < O.length - 1; p++) {
		let h = B(P),
			g = O[p];
		(typeof g != "string" && typeof g != "number" && typeof g != "symbol" && (g = "" + g),
			(h === 0 || h === 1) && (g === "__proto__" || g === ie) && z(19),
			W(P) && g === K && z(19),
			(P = x(P, g)),
			(P === null || !Q(P)) && z(18, O.join("/")));
	}
	let M = B(P),
		f = m(y.value),
		_ = O[O.length - 1];
	switch (I) {
		case r:
			switch (M) {
				case 2:
					return P.set(_, f);
				case 3:
					z(16);
				default:
					return (P[_] = f);
			}
		case c:
			switch (M) {
				case 1:
					return _ === "-" ? P.push(f) : P.splice(_, 0, f);
				case 2:
					return P.set(_, f);
				case 3:
					return P.add(f);
				default:
					return (P[_] = f);
			}
		case o:
			switch (M) {
				case 1:
					return P.splice(_, 1);
				case 2:
					return P.delete(_);
				case 3:
					return P.delete(y.value);
				default:
					return delete P[_];
			}
		default:
			z(17, I);
	}
};
/** @line 1330 */
(i) => {
	let { path: o, op: a } = i,
		s = n;
	for (let e = 0; e < o.length - 1; e++) {
		let t = M(s),
			r = o[e];
		("string" != typeof r && "number" != typeof r && "symbol" != typeof r && (r = "" + r),
			(0 === t || 1 === t) && ("__proto__" === r || r === f) && l(19),
			A(s) && r === u && l(19),
			(null !== (s = O(s, r)) && F(s)) || l(18, o.join("/")));
	}
	let c = M(s),
		_ = r(i.value),
		p = o[o.length - 1];
	switch (a) {
		case e:
			switch (c) {
				case 2:
					return s.set(p, _);
				case 3:
					l(16);
				default:
					return (s[p] = _);
			}
		case "add":
			switch (c) {
				case 1:
					return "-" === p ? s.push(_) : s.splice(p, 0, _);
				case 2:
					return s.set(p, _);
				case 3:
					return s.add(_);
				default:
					return (s[p] = _);
			}
		case t:
			switch (c) {
				case 1:
					return s.splice(p, 1);
				case 2:
					return s.delete(p);
				case 3:
					return s.delete(i.value);
				default:
					return delete s[p];
			}
		default:
			l(17);
	}
};
/** @line 1388 */
(function deepClonePatchValue(obj) {
	if (!isDraftable(obj)) return obj;
	if (isArray(obj)) return obj.map(deepClonePatchValue);
	if (isMap(obj))
		return new Map(Array.from(obj.entries()).map(([k, v]) => [k, deepClonePatchValue(v)]));
	if (isSet(obj)) return new Set(Array.from(obj).map(deepClonePatchValue));
	const cloned = Object.create(getPrototypeOf(obj));
	for (const key in obj) cloned[key] = deepClonePatchValue(obj[key]);
	if (has(obj, DRAFTABLE)) cloned[DRAFTABLE] = obj[DRAFTABLE];
	return cloned;
});
/** @line 1388 */
(function m(d) {
	if (!R(d)) return d;
	if (G(d)) return d.map(m);
	if (ae(d)) return new Map(Array.from(d.entries()).map(([y, O]) => [y, m(O)]));
	if (Z(d)) return new Set(Array.from(d).map(m));
	let S = Object.create(V(d));
	for (let y in d) S[y] = m(d[y]);
	return (re(d, Y) && (S[Y] = d[Y]), S);
});
/** @line 1423 */
(function enableMapSet() {
	class DraftMap extends Map {
		constructor(target, parent) {
			super();
			this[DRAFT_STATE] = {
				type_: 2,
				parent_: parent,
				scope_: parent ? parent.scope_ : getCurrentScope(),
				modified_: false,
				finalized_: false,
				copy_: void 0,
				assigned_: void 0,
				base_: target,
				draft_: this,
				isManual_: false,
				revoked_: false,
				callbacks_: [],
			};
		}
		get size() {
			const state = this[DRAFT_STATE];
			assertUnrevoked(state);
			return latest(state).size;
		}
		has(key) {
			const state = this[DRAFT_STATE];
			assertUnrevoked(state);
			return latest(state).has(key);
		}
		set(key, value) {
			const state = this[DRAFT_STATE];
			assertUnrevoked(state);
			if (!latest(state).has(key) || latest(state).get(key) !== value) {
				prepareMapCopy(state);
				markChanged(state);
				state.assigned_.set(key, true);
				state.copy_.set(key, value);
				state.assigned_.set(key, true);
				handleCrossReference(state, key, value);
			}
			return this;
		}
		delete(key) {
			if (!this.has(key)) {
				return false;
			}
			const state = this[DRAFT_STATE];
			assertUnrevoked(state);
			prepareMapCopy(state);
			markChanged(state);
			if (state.base_.has(key)) {
				state.assigned_.set(key, false);
			} else {
				state.assigned_.delete(key);
			}
			state.copy_.delete(key);
			return true;
		}
		clear() {
			const state = this[DRAFT_STATE];
			assertUnrevoked(state);
			if (latest(state).size) {
				prepareMapCopy(state);
				markChanged(state);
				state.assigned_ = /* @__PURE__ */ new Map();
				each(state.base_, (key) => {
					state.assigned_.set(key, false);
				});
				state.copy_.clear();
			}
		}
		forEach(cb, thisArg) {
			const state = this[DRAFT_STATE];
			assertUnrevoked(state);
			prepareMapCopy(state);
			latest(state).forEach((_value, key, _map) => {
				cb.call(thisArg, this.get(key), key, this);
			});
		}
		get(key) {
			const state = this[DRAFT_STATE];
			assertUnrevoked(state);
			const value = latest(state).get(key);
			if (state.finalized_ || !isDraftable(value)) {
				return value;
			}
			if (value !== state.base_.get(key)) {
				return value;
			}
			const draft = createProxy(state.scope_, value, state, key);
			prepareMapCopy(state);
			state.copy_.set(key, draft);
			return draft;
		}
		keys() {
			const state = this[DRAFT_STATE];
			assertUnrevoked(state);
			prepareMapCopy(state);
			return latest(state).keys();
		}
		values() {
			const iterator = this.keys();
			return iteratorFrom({
				next: () => {
					const r = iterator.next();
					if (r.done) return r;
					const value = this.get(r.value);
					return {
						done: false,
						value,
					};
				},
			});
		}
		entries() {
			const iterator = this.keys();
			return iteratorFrom({
				next: () => {
					const r = iterator.next();
					if (r.done) return r;
					const value = this.get(r.value);
					return {
						done: false,
						value: [r.value, value],
					};
				},
			});
		}
		[(DRAFT_STATE, Symbol.iterator)]() {
			return this.entries();
		}
	}
	function iteratorFrom(iterable) {
		if (hasIteratorFrom) {
			return _globalIterator.from(iterable);
		}
		const iterator = {
			...iterable,
			[Symbol.iterator]: () => iterator,
		};
		return iterator;
	}
	function proxyMap_(target, parent) {
		const map = new DraftMap(target, parent);
		return [map, map[DRAFT_STATE]];
	}
	function prepareMapCopy(state) {
		if (!state.copy_) {
			state.assigned_ = /* @__PURE__ */ new Map();
			state.copy_ = new Map(state.base_);
		}
	}
	class DraftSet extends Set {
		constructor(target, parent) {
			super();
			this[DRAFT_STATE] = {
				type_: 3,
				parent_: parent,
				scope_: parent ? parent.scope_ : getCurrentScope(),
				modified_: false,
				finalized_: false,
				copy_: void 0,
				base_: target,
				draft_: this,
				drafts_: /* @__PURE__ */ new Map(),
				revoked_: false,
				isManual_: false,
				assigned_: void 0,
				callbacks_: [],
			};
		}
		get size() {
			const state = this[DRAFT_STATE];
			assertUnrevoked(state);
			return latest(state).size;
		}
		has(value) {
			const state = this[DRAFT_STATE];
			assertUnrevoked(state);
			if (!state.copy_) {
				return state.base_.has(value);
			}
			if (state.copy_.has(value)) return true;
			if (state.drafts_.has(value) && state.copy_.has(state.drafts_.get(value))) return true;
			return false;
		}
		add(value) {
			const state = this[DRAFT_STATE];
			assertUnrevoked(state);
			if (!this.has(value)) {
				prepareSetCopy(state);
				markChanged(state);
				state.copy_.add(value);
				handleCrossReference(state, value, value);
			}
			return this;
		}
		delete(value) {
			if (!this.has(value)) {
				return false;
			}
			const state = this[DRAFT_STATE];
			assertUnrevoked(state);
			prepareSetCopy(state);
			markChanged(state);
			return (
				state.copy_.delete(value) ||
				(state.drafts_.has(value)
					? state.copy_.delete(state.drafts_.get(value))
					: /* istanbul ignore next */
						false)
			);
		}
		clear() {
			const state = this[DRAFT_STATE];
			assertUnrevoked(state);
			if (latest(state).size) {
				prepareSetCopy(state);
				markChanged(state);
				state.copy_.clear();
			}
		}
		values() {
			const state = this[DRAFT_STATE];
			assertUnrevoked(state);
			prepareSetCopy(state);
			return state.copy_.values();
		}
		entries() {
			const state = this[DRAFT_STATE];
			assertUnrevoked(state);
			prepareSetCopy(state);
			return state.copy_.entries();
		}
		keys() {
			return this.values();
		}
		[(DRAFT_STATE, Symbol.iterator)]() {
			return this.values();
		}
		forEach(cb, thisArg) {
			const iterator = this.values();
			let result = iterator.next();
			while (!result.done) {
				cb.call(thisArg, result.value, result.value, this);
				result = iterator.next();
			}
		}
	}
	function proxySet_(target, parent) {
		const set2 = new DraftSet(target, parent);
		return [set2, set2[DRAFT_STATE]];
	}
	function prepareSetCopy(state) {
		if (!state.copy_) {
			state.copy_ = /* @__PURE__ */ new Set();
			state.base_.forEach((value) => {
				if (isDraftable(value)) {
					const draft = createProxy(state.scope_, value, state, value);
					state.drafts_.set(value, draft);
					state.copy_.add(draft);
				} else {
					state.copy_.add(value);
				}
			});
		}
	}
	function assertUnrevoked(state) {
		if (state.revoked_) die(3, JSON.stringify(latest(state)));
	}
	function fixSetContents(target) {
		if (target.type_ === 3 && target.copy_) {
			const copy = new Set(target.copy_);
			target.copy_.clear();
			copy.forEach((value) => {
				target.copy_.add(getValue(value));
			});
		}
	}
	loadPlugin(PluginMapSet, { proxyMap_, proxySet_, fixSetContents });
});
/** @line 1423 */
(function vt() {
	class e extends Map {
		constructor(i, s) {
			(super(),
				(this[v] = {
					type_: 2,
					parent_: s,
					scope_: s ? s.scope_ : he(),
					modified_: !1,
					finalized_: !1,
					copy_: void 0,
					assigned_: void 0,
					base_: i,
					draft_: this,
					isManual_: !1,
					revoked_: !1,
					callbacks_: [],
				}));
		}
		get size() {
			let i = this[v];
			return (u(i), D(i).size);
		}
		has(i) {
			let s = this[v];
			return (u(s), D(s).has(i));
		}
		set(i, s) {
			let m = this[v];
			return (
				u(m),
				(!D(m).has(i) || D(m).get(i) !== s) &&
					(r(m),
					L(m),
					m.assigned_.set(i, !0),
					m.copy_.set(i, s),
					m.assigned_.set(i, !0),
					ge(m, i, s)),
				this
			);
		}
		delete(i) {
			if (!this.has(i)) return !1;
			let s = this[v];
			return (
				u(s),
				r(s),
				L(s),
				s.base_.has(i) ? s.assigned_.set(i, !1) : s.assigned_.delete(i),
				s.copy_.delete(i),
				!0
			);
		}
		clear() {
			let i = this[v];
			(u(i),
				D(i).size &&
					(r(i),
					L(i),
					(i.assigned_ = new Map()),
					fe(i.base_, (s) => {
						i.assigned_.set(s, !1);
					}),
					i.copy_.clear()));
		}
		forEach(i, s) {
			let m = this[v];
			(u(m),
				r(m),
				D(m).forEach((E, d, S) => {
					i.call(s, this.get(d), d, this);
				}));
		}
		get(i) {
			let s = this[v];
			u(s);
			let m = D(s).get(i);
			if (s.finalized_ || !R(m) || m !== s.base_.get(i)) return m;
			let E = q(s.scope_, m, s, i);
			return (r(s), s.copy_.set(i, E), E);
		}
		keys() {
			let i = this[v];
			return (u(i), r(i), D(i).keys());
		}
		values() {
			let i = this.keys();
			return t({
				next: () => {
					let s = i.next();
					return s.done ? s : { done: !1, value: this.get(s.value) };
				},
			});
		}
		entries() {
			let i = this.keys();
			return t({
				next: () => {
					let s = i.next();
					if (s.done) return s;
					let m = this.get(s.value);
					return { done: !1, value: [s.value, m] };
				},
			});
		}
		[Symbol.iterator]() {
			return this.entries();
		}
	}
	function t(l) {
		if (St) return Qe.from(l);
		let i = { ...l, [Symbol.iterator]: () => i };
		return i;
	}
	function n(l, i) {
		let s = new e(l, i);
		return [s, s[v]];
	}
	function r(l) {
		l.copy_ || ((l.assigned_ = new Map()), (l.copy_ = new Map(l.base_)));
	}
	class c extends Set {
		constructor(i, s) {
			(super(),
				(this[v] = {
					type_: 3,
					parent_: s,
					scope_: s ? s.scope_ : he(),
					modified_: !1,
					finalized_: !1,
					copy_: void 0,
					base_: i,
					draft_: this,
					drafts_: new Map(),
					revoked_: !1,
					isManual_: !1,
					assigned_: void 0,
					callbacks_: [],
				}));
		}
		get size() {
			let i = this[v];
			return (u(i), D(i).size);
		}
		has(i) {
			let s = this[v];
			return (
				u(s),
				s.copy_
					? !!(s.copy_.has(i) || (s.drafts_.has(i) && s.copy_.has(s.drafts_.get(i))))
					: s.base_.has(i)
			);
		}
		add(i) {
			let s = this[v];
			return (u(s), this.has(i) || (a(s), L(s), s.copy_.add(i), ge(s, i, i)), this);
		}
		delete(i) {
			if (!this.has(i)) return !1;
			let s = this[v];
			return (
				u(s),
				a(s),
				L(s),
				s.copy_.delete(i) || (s.drafts_.has(i) ? s.copy_.delete(s.drafts_.get(i)) : !1)
			);
		}
		clear() {
			let i = this[v];
			(u(i), D(i).size && (a(i), L(i), i.copy_.clear()));
		}
		values() {
			let i = this[v];
			return (u(i), a(i), i.copy_.values());
		}
		entries() {
			let i = this[v];
			return (u(i), a(i), i.copy_.entries());
		}
		keys() {
			return this.values();
		}
		[Symbol.iterator]() {
			return this.values();
		}
		forEach(i, s) {
			let m = this.values(),
				E = m.next();
			for (; !E.done;) (i.call(s, E.value, E.value, this), (E = m.next()));
		}
	}
	function o(l, i) {
		let s = new c(l, i);
		return [s, s[v]];
	}
	function a(l) {
		l.copy_ ||
			((l.copy_ = new Set()),
			l.base_.forEach((i) => {
				if (R(i)) {
					let s = q(l.scope_, i, l, i);
					(l.drafts_.set(i, s), l.copy_.add(s));
				} else l.copy_.add(i);
			}));
	}
	function u(l) {
		l.revoked_ && z(3, JSON.stringify(D(l)));
	}
	function w(l) {
		if (l.type_ === 3 && l.copy_) {
			let i = new Set(l.copy_);
			(l.copy_.clear(),
				i.forEach((s) => {
					l.copy_.add(it(s));
				}));
		}
	}
	Ce(se, { proxyMap_: n, proxySet_: o, fixSetContents: w });
});
/** @line 1423 */
(function ek() {
	class t extends Map {
		constructor(t, r) {
			(super(),
				(this[s] = {
					type_: 2,
					parent_: r,
					scope_: r ? r.scope_ : e,
					modified_: !1,
					finalized_: !1,
					copy_: void 0,
					assigned_: void 0,
					base_: t,
					draft_: this,
					isManual_: !1,
					revoked_: !1,
					callbacks_: [],
				}));
		}
		get size() {
			let e = this[s];
			return (a(e), (e.copy_ || e.base_).size);
		}
		has(e) {
			let t = this[s];
			return (a(t), (t.copy_ || t.base_).has(e));
		}
		set(e, t) {
			let r = this[s];
			return (
				a(r),
				((r.copy_ || r.base_).has(e) && (r.copy_ || r.base_).get(e) === t) ||
					(n(r),
					eb(r),
					r.assigned_.set(e, !0),
					r.copy_.set(e, t),
					r.assigned_.set(e, !0),
					e_(r, e, t)),
				this
			);
		}
		delete(e) {
			if (!this.has(e)) return !1;
			let t = this[s];
			return (
				a(t),
				n(t),
				eb(t),
				t.base_.has(e) ? t.assigned_.set(e, !1) : t.assigned_.delete(e),
				t.copy_.delete(e),
				!0
			);
		}
		clear() {
			let e = this[s];
			(a(e),
				(e.copy_ || e.base_).size &&
					(n(e),
					eb(e),
					(e.assigned_ = new Map()),
					z(e.base_, (t) => {
						e.assigned_.set(t, !1);
					}),
					e.copy_.clear()));
		}
		forEach(e, t) {
			let r = this[s];
			(a(r),
				n(r),
				(r.copy_ || r.base_).forEach((r, n, i) => {
					e.call(t, this.get(n), n, this);
				}));
		}
		get(e) {
			let t = this[s];
			a(t);
			let r = (t.copy_ || t.base_).get(e);
			if (t.finalized_ || !v(r) || r !== t.base_.get(e)) return r;
			let i = eS(t.scope_, r, t, e);
			return (n(t), t.copy_.set(e, i), i);
		}
		keys() {
			let e = this[s];
			return (a(e), n(e), (e.copy_ || e.base_).keys());
		}
		values() {
			let e = this.keys();
			return r({
				next: () => {
					let t = e.next();
					return t.done ? t : { done: !1, value: this.get(t.value) };
				},
			});
		}
		entries() {
			let e = this.keys();
			return r({
				next: () => {
					let t = e.next();
					if (t.done) return t;
					let r = this.get(t.value);
					return { done: !1, value: [t.value, r] };
				},
			});
		}
		[Symbol.iterator]() {
			return this.entries();
		}
	}
	function r(e) {
		if (eM) return ez.from(e);
		let t = { ...e, [Symbol.iterator]: () => t };
		return t;
	}
	function n(e) {
		e.copy_ || ((e.assigned_ = new Map()), (e.copy_ = new Map(e.base_)));
	}
	class i extends Set {
		constructor(t, r) {
			(super(),
				(this[s] = {
					type_: 3,
					parent_: r,
					scope_: r ? r.scope_ : e,
					modified_: !1,
					finalized_: !1,
					copy_: void 0,
					base_: t,
					draft_: this,
					drafts_: new Map(),
					revoked_: !1,
					isManual_: !1,
					assigned_: void 0,
					callbacks_: [],
				}));
		}
		get size() {
			let e = this[s];
			return (a(e), (e.copy_ || e.base_).size);
		}
		has(e) {
			let t = this[s];
			return (a(t), t.copy_)
				? !!(t.copy_.has(e) || (t.drafts_.has(e) && t.copy_.has(t.drafts_.get(e))))
				: t.base_.has(e);
		}
		add(e) {
			let t = this[s];
			return (a(t), this.has(e) || (o(t), eb(t), t.copy_.add(e), e_(t, e, e)), this);
		}
		delete(e) {
			if (!this.has(e)) return !1;
			let t = this[s];
			return (
				a(t),
				o(t),
				eb(t),
				t.copy_.delete(e) || (!!t.drafts_.has(e) && t.copy_.delete(t.drafts_.get(e)))
			);
		}
		clear() {
			let e = this[s];
			(a(e), (e.copy_ || e.base_).size && (o(e), eb(e), e.copy_.clear()));
		}
		values() {
			let e = this[s];
			return (a(e), o(e), e.copy_.values());
		}
		entries() {
			let e = this[s];
			return (a(e), o(e), e.copy_.entries());
		}
		keys() {
			return this.values();
		}
		[Symbol.iterator]() {
			return this.values();
		}
		forEach(e, t) {
			let r = this.values(),
				n = r.next();
			for (; !n.done;) (e.call(t, n.value, n.value, this), (n = r.next()));
		}
	}
	function o(e) {
		e.copy_ ||
			((e.copy_ = new Set()),
			e.base_.forEach((t) => {
				if (v(t)) {
					let r = eS(e.scope_, t, e, t);
					(e.drafts_.set(t, r), e.copy_.add(r));
				} else e.copy_.add(t);
			}));
	}
	function a(e) {
		e.revoked_ && l(3, JSON.stringify(e.copy_ || e.base_));
	}
	H($, {
		proxyMap_: function (e, r) {
			let n = new t(e, r);
			return [n, n[s]];
		},
		proxySet_: function (e, t) {
			let r = new i(e, t);
			return [r, r[s]];
		},
		fixSetContents: function (e) {
			if (3 === e.type_ && e.copy_) {
				let t = new Set(e.copy_);
				(e.copy_.clear(),
					t.forEach((t) => {
						let r;
						e.copy_.add((r = R(t)) ? K(r) : t);
					}));
			}
		},
	});
});
/** @line 1425 */
(class extends Object {
	constructor(target, parent) {
		super();
		this[DRAFT_STATE] = {
			type_: 2,
			parent_: parent,
			scope_: parent ? parent.scope_ : getCurrentScope(),
			modified_: false,
			finalized_: false,
			copy_: void 0,
			assigned_: void 0,
			base_: target,
			draft_: this,
			isManual_: false,
			revoked_: false,
			callbacks_: [],
		};
	}
});
/** @line 1425 */
(class extends Object {
	constructor(i, s) {
		(super(),
			(this[v] = {
				type_: 2,
				parent_: s,
				scope_: s ? s.scope_ : he(),
				modified_: !1,
				finalized_: !1,
				copy_: void 0,
				assigned_: void 0,
				base_: i,
				draft_: this,
				isManual_: !1,
				revoked_: !1,
				callbacks_: [],
			}));
	}
});
/** @line 1452 */
({
	method(key, value) {
		const state = this[DRAFT_STATE];
		assertUnrevoked(state);
		if (!latest(state).has(key) || latest(state).get(key) !== value) {
			prepareMapCopy(state);
			markChanged(state);
			state.assigned_.set(key, true);
			state.copy_.set(key, value);
			state.assigned_.set(key, true);
			handleCrossReference(state, key, value);
		}
		return this;
	},
});
/** @line 1452 */
({
	method(i, s) {
		let m = this[v];
		return (
			u(m),
			(!D(m).has(i) || D(m).get(i) !== s) &&
				(r(m),
				L(m),
				m.assigned_.set(i, !0),
				m.copy_.set(i, s),
				m.assigned_.set(i, !0),
				ge(m, i, s)),
			this
		);
	},
});
/** @line 1465 */
({
	method(key) {
		if (!this.has(key)) {
			return false;
		}
		const state = this[DRAFT_STATE];
		assertUnrevoked(state);
		prepareMapCopy(state);
		markChanged(state);
		if (state.base_.has(key)) {
			state.assigned_.set(key, false);
		} else {
			state.assigned_.delete(key);
		}
		state.copy_.delete(key);
		return true;
	},
});
/** @line 1465 */
({
	method(i) {
		if (!this.has(i)) return !1;
		let s = this[v];
		return (
			u(s),
			r(s),
			L(s),
			s.base_.has(i) ? s.assigned_.set(i, !1) : s.assigned_.delete(i),
			s.copy_.delete(i),
			!0
		);
	},
});
/** @line 1481 */
({
	method() {
		const state = this[DRAFT_STATE];
		assertUnrevoked(state);
		if (latest(state).size) {
			prepareMapCopy(state);
			markChanged(state);
			state.assigned_ = /* @__PURE__ */ new Map();
			each(state.base_, (key) => {
				state.assigned_.set(key, false);
			});
			state.copy_.clear();
		}
	},
});
/** @line 1481 */
({
	method() {
		let i = this[v];
		(u(i),
			D(i).size &&
				(r(i),
				L(i),
				(i.assigned_ = new Map()),
				fe(i.base_, (s) => {
					i.assigned_.set(s, !1);
				}),
				i.copy_.clear()));
	},
});
/** @line 1494 */
({
	method(cb, thisArg) {
		const state = this[DRAFT_STATE];
		assertUnrevoked(state);
		prepareMapCopy(state);
		latest(state).forEach((_value, key, _map) => {
			cb.call(thisArg, this.get(key), key, this);
		});
	},
});
/** @line 1494 */
({
	method(i, s) {
		let m = this[v];
		(u(m),
			r(m),
			D(m).forEach((E, d, S) => {
				i.call(s, this.get(d), d, this);
			}));
	},
});
/** @line 1502 */
({
	method(key) {
		const state = this[DRAFT_STATE];
		assertUnrevoked(state);
		const value = latest(state).get(key);
		if (state.finalized_ || !isDraftable(value)) {
			return value;
		}
		if (value !== state.base_.get(key)) {
			return value;
		}
		const draft = createProxy(state.scope_, value, state, key);
		prepareMapCopy(state);
		state.copy_.set(key, draft);
		return draft;
	},
});
/** @line 1502 */
({
	method(i) {
		let s = this[v];
		u(s);
		let m = D(s).get(i);
		if (s.finalized_ || !R(m) || m !== s.base_.get(i)) return m;
		let E = q(s.scope_, m, s, i);
		return (r(s), s.copy_.set(i, E), E);
	},
});
/** @line 1523 */
({
	method() {
		const iterator = this.keys();
		return iteratorFrom({
			next: () => {
				const r = iterator.next();
				if (r.done) return r;
				const value = this.get(r.value);
				return {
					done: false,
					value,
				};
			},
		});
	},
});
/** @line 1523 */
({
	method() {
		let i = this.keys();
		return t({
			next: () => {
				let s = i.next();
				return s.done ? s : { done: !1, value: this.get(s.value) };
			},
		});
	},
});
/** @line 1526 */
() => {
	const r = iterator.next();
	if (r.done) return r;
	const value = this.get(r.value);
	return {
		done: false,
		value,
	};
};
/** @line 1538 */
({
	method() {
		const iterator = this.keys();
		return iteratorFrom({
			next: () => {
				const r = iterator.next();
				if (r.done) return r;
				const value = this.get(r.value);
				return {
					done: false,
					value: [r.value, value],
				};
			},
		});
	},
});
/** @line 1538 */
({
	method() {
		let i = this.keys();
		return t({
			next: () => {
				let s = i.next();
				if (s.done) return s;
				let m = this.get(s.value);
				return { done: !1, value: [s.value, m] };
			},
		});
	},
});
/** @line 1541 */
() => {
	const r = iterator.next();
	if (r.done) return r;
	const value = this.get(r.value);
	return {
		done: false,
		value: [r.value, value],
	};
};
/** @line 1541 */
() => {
	let s = i.next();
	if (s.done) return s;
	let m = this.get(s.value);
	return { done: !1, value: [s.value, m] };
};
/** @line 1578 */
(class extends Object {
	constructor(target, parent) {
		super();
		this[DRAFT_STATE] = {
			type_: 3,
			parent_: parent,
			scope_: parent ? parent.scope_ : getCurrentScope(),
			modified_: false,
			finalized_: false,
			copy_: void 0,
			base_: target,
			draft_: this,
			drafts_: /* @__PURE__ */ new Map(),
			revoked_: false,
			isManual_: false,
			assigned_: void 0,
			callbacks_: [],
		};
	}
});
/** @line 1578 */
(class extends Object {
	constructor(i, s) {
		(super(),
			(this[v] = {
				type_: 3,
				parent_: s,
				scope_: s ? s.scope_ : he(),
				modified_: !1,
				finalized_: !1,
				copy_: void 0,
				base_: i,
				draft_: this,
				drafts_: new Map(),
				revoked_: !1,
				isManual_: !1,
				assigned_: void 0,
				callbacks_: [],
			}));
	}
});
/** @line 1601 */
({
	method(value) {
		const state = this[DRAFT_STATE];
		assertUnrevoked(state);
		if (!state.copy_) {
			return state.base_.has(value);
		}
		if (state.copy_.has(value)) return true;
		if (state.drafts_.has(value) && state.copy_.has(state.drafts_.get(value))) return true;
		return false;
	},
});
/** @line 1601 */
({
	method(i) {
		let s = this[v];
		return (
			u(s),
			s.copy_
				? !!(s.copy_.has(i) || (s.drafts_.has(i) && s.copy_.has(s.drafts_.get(i))))
				: s.base_.has(i)
		);
	},
});
/** @line 1601 */
({
	method(e) {
		let t = this[s];
		return (a(t), t.copy_)
			? !!(t.copy_.has(e) || (t.drafts_.has(e) && t.copy_.has(t.drafts_.get(e))))
			: t.base_.has(e);
	},
});
/** @line 1613 */
({
	method(value) {
		const state = this[DRAFT_STATE];
		assertUnrevoked(state);
		if (!this.has(value)) {
			prepareSetCopy(state);
			markChanged(state);
			state.copy_.add(value);
			handleCrossReference(state, value, value);
		}
		return this;
	},
});
/** @line 1613 */
({
	method(i) {
		let s = this[v];
		return (u(s), this.has(i) || (a(s), L(s), s.copy_.add(i), ge(s, i, i)), this);
	},
});
/** @line 1624 */
({
	method(value) {
		if (!this.has(value)) {
			return false;
		}
		const state = this[DRAFT_STATE];
		assertUnrevoked(state);
		prepareSetCopy(state);
		markChanged(state);
		return (
			state.copy_.delete(value) ||
			(state.drafts_.has(value)
				? state.copy_.delete(state.drafts_.get(value))
				: /* istanbul ignore next */
					false)
		);
	},
});
/** @line 1624 */
({
	method(i) {
		if (!this.has(i)) return !1;
		let s = this[v];
		return (
			u(s),
			a(s),
			L(s),
			s.copy_.delete(i) || (s.drafts_.has(i) ? s.copy_.delete(s.drafts_.get(i)) : !1)
		);
	},
});
/** @line 1624 */
({
	method(e) {
		if (!this.has(e)) return !1;
		let t = this[s];
		return (
			a(t),
			o(t),
			eb(t),
			t.copy_.delete(e) || (!!t.drafts_.has(e) && t.copy_.delete(t.drafts_.get(e)))
		);
	},
});
/** @line 1637 */
({
	method() {
		const state = this[DRAFT_STATE];
		assertUnrevoked(state);
		if (latest(state).size) {
			prepareSetCopy(state);
			markChanged(state);
			state.copy_.clear();
		}
	},
});
/** @line 1637 */
({
	method() {
		let i = this[v];
		(u(i), D(i).size && (a(i), L(i), i.copy_.clear()));
	},
});
/** @line 1664 */
({
	method(cb, thisArg) {
		const iterator = this.values();
		let result = iterator.next();
		while (!result.done) {
			cb.call(thisArg, result.value, result.value, this);
			result = iterator.next();
		}
	},
});
/** @line 1664 */
({
	method(i, s) {
		let m = this.values(),
			E = m.next();
		for (; !E.done;) (i.call(s, E.value, E.value, this), (E = m.next()));
	},
});
/** @line 1677 */
(function prepareSetCopy(state) {
	if (!state.copy_) {
		state.copy_ = /* @__PURE__ */ new Set();
		state.base_.forEach((value) => {
			if (isDraftable(value)) {
				const draft = createProxy(state.scope_, value, state, value);
				state.drafts_.set(value, draft);
				state.copy_.add(draft);
			} else {
				state.copy_.add(value);
			}
		});
	}
});
/** @line 1677 */
(function a(l) {
	l.copy_ ||
		((l.copy_ = new Set()),
		l.base_.forEach((i) => {
			if (R(i)) {
				let s = q(l.scope_, i, l, i);
				(l.drafts_.set(i, s), l.copy_.add(s));
			} else l.copy_.add(i);
		}));
});
/** @line 1680 */
(value) => {
	if (isDraftable(value)) {
		const draft = createProxy(state.scope_, value, state, value);
		state.drafts_.set(value, draft);
		state.copy_.add(draft);
	} else {
		state.copy_.add(value);
	}
};
/** @line 1680 */
(i) => {
	if (R(i)) {
		let s = q(l.scope_, i, l, i);
		(l.drafts_.set(i, s), l.copy_.add(s));
	} else l.copy_.add(i);
};
/** @line 1695 */
(function fixSetContents(target) {
	if (target.type_ === 3 && target.copy_) {
		const copy = new Set(target.copy_);
		target.copy_.clear();
		copy.forEach((value) => {
			target.copy_.add(getValue(value));
		});
	}
});
/** @line 1695 */
(function w(l) {
	if (l.type_ === 3 && l.copy_) {
		let i = new Set(l.copy_);
		(l.copy_.clear(),
			i.forEach((s) => {
				l.copy_.add(it(s));
			}));
	}
});
/** @line 1695 */
(function (e) {
	if (3 === e.type_ && e.copy_) {
		let t = new Set(e.copy_);
		(e.copy_.clear(),
			t.forEach((t) => {
				let r;
				e.copy_.add((r = R(t)) ? K(r) : t);
			}));
	}
});
/** @line 1708 */
(function enableArrayMethods() {
    const SHIFTING_METHODS = /* @__PURE__ */ new Set(["shift", "unshift"]);
    const QUEUE_METHODS = /* @__PURE__ */ new Set(["push", "pop"]);
    const RESULT_RETURNING_METHODS = /* @__PURE__ */ new Set([
      ...QUEUE_METHODS,
      ...SHIFTING_METHODS
    ]);
    const REORDERING_METHODS = /* @__PURE__ */ new Set(["reverse", "sort"]);
    const MUTATING_METHODS = /* @__PURE__ */ new Set([
      ...RESULT_RETURNING_METHODS,
      ...REORDERING_METHODS,
      "splice"
    ]);
    const FIND_METHODS = /* @__PURE__ */ new Set(["find", "findLast"]);
    const NON_MUTATING_METHODS = /* @__PURE__ */ new Set([
      "filter",
      "slice",
      "concat",
      "flat",
      ...FIND_METHODS,
      "findIndex",
      "findLastIndex",
      "some",
      "every",
      "indexOf",
      "lastIndexOf",
      "includes",
      "join",
      "toString",
      "toLocaleString"
    ]);
    function isMutatingArrayMethod(method) {
      return MUTATING_METHODS.has(method);
    }
    function isNonMutatingArrayMethod(method) {
      return NON_MUTATING_METHODS.has(method);
    }
    function isArrayOperationMethod(method) {
      return isMutatingArrayMethod(method) || isNonMutatingArrayMethod(method);
    }
    function enterOperation(state, method) {
      state.operationMethod = method;
    }
    function exitOperation(state) {
      state.operationMethod = void 0;
    }
    function executeArrayMethod(state, operation, markLength = true) {
      prepareCopy(state);
      const result = operation();
      markArrayChanged(state, markLength);
      return result;
    }
    function markArrayChanged(state, markLength = true) {
      markChanged(state);
      if (markLength)
        state.assigned_.set("length", true);
    }
    function markAllIndicesReassigned(state) {
      state.allIndicesReassigned_ = true;
    }
    function normalizeSliceIndex(index, length) {
      if (index < 0) {
        return Math.max(length + index, 0);
      }
      return Math.min(index, length);
    }
    function handleInsertedValues(state, startIndex, values) {
      for (let i = 0; i < values.length; i++) {
        const index = "" + (startIndex + i);
        state.assigned_.set(index, true);
        handleCrossReference(state, index, values[i]);
      }
    }
    function handleSimpleOperation(state, method, args) {
      const isInsert = method === "push" || method === "unshift";
      if (isInsert ? args.length === 0 : latest(state).length === 0) {
        return isInsert ? latest(state).length : void 0;
      }
      prepareCopy(state);
      const lengthBefore = state.copy_.length;
      const result = state.copy_[method](...args);
      markArrayChanged(state);
      if (SHIFTING_METHODS.has(method)) {
        markAllIndicesReassigned(state);
      }
      if (method === "push") {
        handleInsertedValues(state, lengthBefore, args);
      } else if (method === "unshift") {
        handleInsertedValues(state, 0, args);
      }
      return RESULT_RETURNING_METHODS.has(method) ? result : state.draft_;
    }
    function handleReorderingOperation(state, method, args) {
      if (latest(state).length <= 1)
        return state.draft_;
      return executeArrayMethod(
        state,
        () => {
          ;
          state.copy_[method](...args);
          markAllIndicesReassigned(state);
          return state.draft_;
        },
        false
      );
    }
    function createMethodInterceptor(state, originalMethod) {
      return function interceptedMethod(...args) {
        const method = originalMethod;
        enterOperation(state, method);
        try {
          if (isMutatingArrayMethod(method)) {
            if (RESULT_RETURNING_METHODS.has(method)) {
              return handleSimpleOperation(state, method, args);
            }
            if (REORDERING_METHODS.has(method)) {
              return handleReorderingOperation(state, method, args);
            }
            if (method === "splice") {
              const insertCount = args.length > 2 ? args.length - 2 : 0;
              if (insertCount === 0) {
                const length = latest(state).length;
                if (args.length === 0 || normalizeSliceIndex(args[0] ?? 0, length) === length || args.length > 1 && !(args[1] >= 1)) {
                  return [];
                }
              }
              prepareCopy(state);
              const lengthBefore = state.copy_.length;
              const res = state.copy_.splice(
                ...args
              );
              if (res.length === 0 && insertCount === 0) {
                return res;
              }
              markArrayChanged(state);
              markAllIndicesReassigned(state);
              if (insertCount > 0) {
                const startIndex = normalizeSliceIndex(args[0] ?? 0, lengthBefore);
                handleInsertedValues(state, startIndex, args.slice(2));
              }
              return res;
            }
          } else {
            return handleNonMutatingOperation(state, method, args);
          }
        } finally {
          exitOperation(state);
        }
      };
    }
    function handleNonMutatingOperation(state, method, args) {
      if (state.childDraft_ !== void 0)
        prepareCopy(state);
      const source = latest(state);
      if (method === "filter") {
        const predicate = args[0];
        const thisArg = args[1];
        const result = [];
        const length = source.length;
        for (let i = 0; i < length; i++) {
          if (predicate.call(thisArg, source[i], i, source)) {
            result.push(state.draft_[i]);
          }
        }
        return result;
      }
      if (FIND_METHODS.has(method)) {
        const predicate = args[0];
        const thisArg = args[1];
        const length = source.length;
        const isForward = method === "find";
        const step = isForward ? 1 : -1;
        const start = isForward ? 0 : length - 1;
        for (let i = start; i >= 0 && i < length; i += step) {
          if (predicate.call(thisArg, source[i], i, source)) {
            return state.draft_[i];
          }
        }
        return void 0;
      }
      if (method === "slice") {
        const rawStart = args[0] ?? 0;
        const rawEnd = args[1] ?? source.length;
        const start = normalizeSliceIndex(rawStart, source.length);
        const end = normalizeSliceIndex(rawEnd, source.length);
        const result = [];
        for (let i = start; i < end; i++) {
          result.push(state.draft_[i]);
        }
        return result;
      }
      return source[method](...args);
    }
    loadPlugin(PluginArrayMethods, {
      createMethodInterceptor,
      isArrayOperationMethod,
      isMutatingArrayMethod
    });
  });
/** @line 1708 */
(function Pt() {
	let e = new Set(["shift", "unshift"]),
		t = new Set(["push", "pop"]),
		n = new Set([...t, ...e]),
		r = new Set(["reverse", "sort"]),
		c = new Set([...n, ...r, "splice"]),
		o = new Set(["find", "findLast"]),
		a = new Set([
			"filter",
			"slice",
			"concat",
			"flat",
			...o,
			"findIndex",
			"findLastIndex",
			"some",
			"every",
			"indexOf",
			"lastIndexOf",
			"includes",
			"join",
			"toString",
			"toLocaleString",
		]);
	function u(f) {
		return c.has(f);
	}
	function w(f) {
		return a.has(f);
	}
	function l(f) {
		return u(f) || w(f);
	}
	function i(f, _) {
		f.operationMethod = _;
	}
	function s(f) {
		f.operationMethod = void 0;
	}
	function m(f, _, p = !0) {
		U(f);
		let h = _();
		return (E(f, p), h);
	}
	function E(f, _ = !0) {
		(L(f), _ && f.assigned_.set("length", !0));
	}
	function d(f) {
		f.allIndicesReassigned_ = !0;
	}
	function S(f, _) {
		return f < 0 ? Math.max(_ + f, 0) : Math.min(f, _);
	}
	function y(f, _, p) {
		for (let h = 0; h < p.length; h++) {
			let g = "" + (_ + h);
			(f.assigned_.set(g, !0), ge(f, g, p[h]));
		}
	}
	function O(f, _, p) {
		let h = _ === "push" || _ === "unshift";
		if (h ? p.length === 0 : D(f).length === 0) return h ? D(f).length : void 0;
		U(f);
		let g = f.copy_.length,
			b = f.copy_[_](...p);
		return (
			E(f),
			e.has(_) && d(f),
			_ === "push" ? y(f, g, p) : _ === "unshift" && y(f, 0, p),
			n.has(_) ? b : f.draft_
		);
	}
	function I(f, _, p) {
		return D(f).length <= 1 ? f.draft_ : m(f, () => (f.copy_[_](...p), d(f), f.draft_), !1);
	}
	function P(f, _) {
		return function (...h) {
			let g = _;
			i(f, g);
			try {
				if (u(g)) {
					if (n.has(g)) return O(f, g, h);
					if (r.has(g)) return I(f, g, h);
					if (g === "splice") {
						let b = h.length > 2 ? h.length - 2 : 0;
						if (b === 0) {
							let C = D(f).length;
							if (h.length === 0 || S(h[0] ?? 0, C) === C || (h.length > 1 && !(h[1] >= 1)))
								return [];
						}
						U(f);
						let N = f.copy_.length,
							T = f.copy_.splice(...h);
						if (T.length === 0 && b === 0) return T;
						if ((E(f), d(f), b > 0)) {
							let C = S(h[0] ?? 0, N);
							y(f, C, h.slice(2));
						}
						return T;
					}
				} else return M(f, g, h);
			} finally {
				s(f);
			}
		};
	}
	function M(f, _, p) {
		f.childDraft_ !== void 0 && U(f);
		let h = D(f);
		if (_ === "filter") {
			let g = p[0],
				b = p[1],
				N = [],
				T = h.length;
			for (let C = 0; C < T; C++) g.call(b, h[C], C, h) && N.push(f.draft_[C]);
			return N;
		}
		if (o.has(_)) {
			let g = p[0],
				b = p[1],
				N = h.length,
				T = _ === "find",
				C = T ? 1 : -1,
				ee = T ? 0 : N - 1;
			for (let j = ee; j >= 0 && j < N; j += C) if (g.call(b, h[j], j, h)) return f.draft_[j];
			return;
		}
		if (_ === "slice") {
			let g = p[0] ?? 0,
				b = p[1] ?? h.length,
				N = S(g, h.length),
				T = S(b, h.length),
				C = [];
			for (let ee = N; ee < T; ee++) C.push(f.draft_[ee]);
			return C;
		}
		return h[_](...p);
	}
	Ce(Me, { createMethodInterceptor: P, isArrayOperationMethod: l, isMutatingArrayMethod: u });
});
/** @line 1708 */
(function eO() {
	let e = new Set(["shift", "unshift"]),
		t = new Set([...new Set(["push", "pop"]), ...e]),
		r = new Set(["reverse", "sort"]),
		n = new Set([...t, ...r, "splice"]),
		i = new Set(["find", "findLast"]),
		o = new Set([
			"filter",
			"slice",
			"concat",
			"flat",
			...i,
			"findIndex",
			"findLastIndex",
			"some",
			"every",
			"indexOf",
			"lastIndexOf",
			"includes",
			"join",
			"toString",
			"toLocaleString",
		]);
	function a(e) {
		return n.has(e);
	}
	function s(e, t = !0) {
		(eb(e), t && e.assigned_.set("length", !0));
	}
	function l(e) {
		e.allIndicesReassigned_ = !0;
	}
	function c(e, t) {
		return e < 0 ? Math.max(t + e, 0) : Math.min(e, t);
	}
	function _(e, t, r) {
		for (let n = 0; n < r.length; n++) {
			let i = "" + (t + n);
			(e.assigned_.set(i, !0), e_(e, i, r[n]));
		}
	}
	H(X, {
		createMethodInterceptor: function (n, o) {
			return function (...f) {
				n.operationMethod = o;
				try {
					if (!a(o))
						return (function (e, t, r) {
							void 0 !== e.childDraft_ && ev(e);
							let n = e.copy_ || e.base_;
							if ("filter" === t) {
								let t = r[0],
									i = r[1],
									o = [],
									a = n.length;
								for (let r = 0; r < a; r++) t.call(i, n[r], r, n) && o.push(e.draft_[r]);
								return o;
							}
							if (i.has(t)) {
								let i = r[0],
									o = r[1],
									a = n.length,
									s = "find" === t,
									l = s ? 1 : -1,
									c = s ? 0 : a - 1;
								for (let t = c; t >= 0 && t < a; t += l)
									if (i.call(o, n[t], t, n)) return e.draft_[t];
								return;
							}
							if ("slice" === t) {
								let t = r[0] ?? 0,
									i = r[1] ?? n.length,
									o = c(t, n.length),
									a = c(i, n.length),
									s = [];
								for (let t = o; t < a; t++) s.push(e.draft_[t]);
								return s;
							}
							return n[t](...r);
						})(n, o, f);
					if (t.has(o)) {
						let r = "push" === o || "unshift" === o;
						if (r ? 0 === f.length : 0 === (n.copy_ || n.base_).length)
							return r ? (n.copy_ || n.base_).length : void 0;
						ev(n);
						let i = n.copy_.length,
							a = n.copy_[o](...f);
						return (
							s(n),
							e.has(o) && l(n),
							"push" === o ? _(n, i, f) : "unshift" === o && _(n, 0, f),
							t.has(o) ? a : n.draft_
						);
					}
					if (r.has(o))
						return (n.copy_ || n.base_).length <= 1
							? n.draft_
							: (function (e, t, r = !0) {
									ev(e);
									let n = t();
									return (s(e, r), n);
								})(n, () => (n.copy_[o](...f), l(n), n.draft_), !1);
					if ("splice" === o) {
						let e = f.length > 2 ? f.length - 2 : 0;
						if (0 === e) {
							let e = (n.copy_ || n.base_).length;
							if (0 === f.length || c(f[0] ?? 0, e) === e || (f.length > 1 && !(f[1] >= 1)))
								return [];
						}
						ev(n);
						let t = n.copy_.length,
							r = n.copy_.splice(...f);
						if (0 === r.length && 0 === e) return r;
						if ((s(n), l(n), e > 0)) {
							let e = c(f[0] ?? 0, t);
							_(n, e, f.slice(2));
						}
						return r;
					}
				} finally {
					n.operationMethod = void 0;
				}
			};
		},
		isArrayOperationMethod: function (e) {
			return a(e) || o.has(e);
		},
		isMutatingArrayMethod: a,
	});
});
/** @line 1774 */
(function handleInsertedValues(state, startIndex, values) {
	for (let i = 0; i < values.length; i++) {
		const index = "" + (startIndex + i);
		state.assigned_.set(index, true);
		handleCrossReference(state, index, values[i]);
	}
});
/** @line 1774 */
(function y(f, _, p) {
	for (let h = 0; h < p.length; h++) {
		let g = "" + (_ + h);
		(f.assigned_.set(g, !0), ge(f, g, p[h]));
	}
});
/** @line 1781 */
(function handleSimpleOperation(state, method, args) {
	const isInsert = method === "push" || method === "unshift";
	if (isInsert ? args.length === 0 : latest(state).length === 0) {
		return isInsert ? latest(state).length : void 0;
	}
	prepareCopy(state);
	const lengthBefore = state.copy_.length;
	const result = state.copy_[method](...args);
	markArrayChanged(state);
	if (SHIFTING_METHODS.has(method)) {
		markAllIndicesReassigned(state);
	}
	if (method === "push") {
		handleInsertedValues(state, lengthBefore, args);
	} else if (method === "unshift") {
		handleInsertedValues(state, 0, args);
	}
	return RESULT_RETURNING_METHODS.has(method) ? result : state.draft_;
});
/** @line 1781 */
(function O(f, _, p) {
	let h = _ === "push" || _ === "unshift";
	if (h ? p.length === 0 : D(f).length === 0) return h ? D(f).length : void 0;
	U(f);
	let g = f.copy_.length,
		b = f.copy_[_](...p);
	return (
		E(f),
		e.has(_) && d(f),
		_ === "push" ? y(f, g, p) : _ === "unshift" && y(f, 0, p),
		n.has(_) ? b : f.draft_
	);
});
/** @line 1800 */
(function handleReorderingOperation(state, method, args) {
      if (latest(state).length <= 1)
        return state.draft_;
      return executeArrayMethod(
        state,
        () => {
          ;
          state.copy_[method](...args);
          markAllIndicesReassigned(state);
          return state.draft_;
        },
        false
      );
    });
/** @line 1800 */
(function I(f, _, p) {
	return D(f).length <= 1 ? f.draft_ : m(f, () => (f.copy_[_](...p), d(f), f.draft_), !1);
});
/** @line 1814 */
(function createMethodInterceptor(state, originalMethod) {
	return function interceptedMethod(...args) {
		const method = originalMethod;
		enterOperation(state, method);
		try {
			if (isMutatingArrayMethod(method)) {
				if (RESULT_RETURNING_METHODS.has(method)) {
					return handleSimpleOperation(state, method, args);
				}
				if (REORDERING_METHODS.has(method)) {
					return handleReorderingOperation(state, method, args);
				}
				if (method === "splice") {
					const insertCount = args.length > 2 ? args.length - 2 : 0;
					if (insertCount === 0) {
						const length = latest(state).length;
						if (
							args.length === 0 ||
							normalizeSliceIndex(args[0] ?? 0, length) === length ||
							(args.length > 1 && !(args[1] >= 1))
						) {
							return [];
						}
					}
					prepareCopy(state);
					const lengthBefore = state.copy_.length;
					const res = state.copy_.splice(...args);
					if (res.length === 0 && insertCount === 0) {
						return res;
					}
					markArrayChanged(state);
					markAllIndicesReassigned(state);
					if (insertCount > 0) {
						const startIndex = normalizeSliceIndex(args[0] ?? 0, lengthBefore);
						handleInsertedValues(state, startIndex, args.slice(2));
					}
					return res;
				}
			} else {
				return handleNonMutatingOperation(state, method, args);
			}
		} finally {
			exitOperation(state);
		}
	};
});
/** @line 1814 */
(function P(f, _) {
	return function (...h) {
		let g = _;
		i(f, g);
		try {
			if (u(g)) {
				if (n.has(g)) return O(f, g, h);
				if (r.has(g)) return I(f, g, h);
				if (g === "splice") {
					let b = h.length > 2 ? h.length - 2 : 0;
					if (b === 0) {
						let C = D(f).length;
						if (h.length === 0 || S(h[0] ?? 0, C) === C || (h.length > 1 && !(h[1] >= 1)))
							return [];
					}
					U(f);
					let N = f.copy_.length,
						T = f.copy_.splice(...h);
					if (T.length === 0 && b === 0) return T;
					if ((E(f), d(f), b > 0)) {
						let C = S(h[0] ?? 0, N);
						y(f, C, h.slice(2));
					}
					return T;
				}
			} else return M(f, g, h);
		} finally {
			s(f);
		}
	};
});
/** @line 1814 */
(function (n, o) {
	return function (...f) {
		n.operationMethod = o;
		try {
			if (!a(o))
				return (function (e, t, r) {
					void 0 !== e.childDraft_ && ev(e);
					let n = e.copy_ || e.base_;
					if ("filter" === t) {
						let t = r[0],
							i = r[1],
							o = [],
							a = n.length;
						for (let r = 0; r < a; r++) t.call(i, n[r], r, n) && o.push(e.draft_[r]);
						return o;
					}
					if (i.has(t)) {
						let i = r[0],
							o = r[1],
							a = n.length,
							s = "find" === t,
							l = s ? 1 : -1,
							c = s ? 0 : a - 1;
						for (let t = c; t >= 0 && t < a; t += l) if (i.call(o, n[t], t, n)) return e.draft_[t];
						return;
					}
					if ("slice" === t) {
						let t = r[0] ?? 0,
							i = r[1] ?? n.length,
							o = c(t, n.length),
							a = c(i, n.length),
							s = [];
						for (let t = o; t < a; t++) s.push(e.draft_[t]);
						return s;
					}
					return n[t](...r);
				})(n, o, f);
			if (t.has(o)) {
				let r = "push" === o || "unshift" === o;
				if (r ? 0 === f.length : 0 === (n.copy_ || n.base_).length)
					return r ? (n.copy_ || n.base_).length : void 0;
				ev(n);
				let i = n.copy_.length,
					a = n.copy_[o](...f);
				return (
					s(n),
					e.has(o) && l(n),
					"push" === o ? _(n, i, f) : "unshift" === o && _(n, 0, f),
					t.has(o) ? a : n.draft_
				);
			}
			if (r.has(o))
				return (n.copy_ || n.base_).length <= 1
					? n.draft_
					: (function (e, t, r = !0) {
							ev(e);
							let n = t();
							return (s(e, r), n);
						})(n, () => (n.copy_[o](...f), l(n), n.draft_), !1);
			if ("splice" === o) {
				let e = f.length > 2 ? f.length - 2 : 0;
				if (0 === e) {
					let e = (n.copy_ || n.base_).length;
					if (0 === f.length || c(f[0] ?? 0, e) === e || (f.length > 1 && !(f[1] >= 1))) return [];
				}
				ev(n);
				let t = n.copy_.length,
					r = n.copy_.splice(...f);
				if (0 === r.length && 0 === e) return r;
				if ((s(n), l(n), e > 0)) {
					let e = c(f[0] ?? 0, t);
					_(n, e, f.slice(2));
				}
				return r;
			}
		} finally {
			n.operationMethod = void 0;
		}
	};
});
/** @line 1815 */
(function interceptedMethod(...args) {
	const method = originalMethod;
	enterOperation(state, method);
	try {
		if (isMutatingArrayMethod(method)) {
			if (RESULT_RETURNING_METHODS.has(method)) {
				return handleSimpleOperation(state, method, args);
			}
			if (REORDERING_METHODS.has(method)) {
				return handleReorderingOperation(state, method, args);
			}
			if (method === "splice") {
				const insertCount = args.length > 2 ? args.length - 2 : 0;
				if (insertCount === 0) {
					const length = latest(state).length;
					if (
						args.length === 0 ||
						normalizeSliceIndex(args[0] ?? 0, length) === length ||
						(args.length > 1 && !(args[1] >= 1))
					) {
						return [];
					}
				}
				prepareCopy(state);
				const lengthBefore = state.copy_.length;
				const res = state.copy_.splice(...args);
				if (res.length === 0 && insertCount === 0) {
					return res;
				}
				markArrayChanged(state);
				markAllIndicesReassigned(state);
				if (insertCount > 0) {
					const startIndex = normalizeSliceIndex(args[0] ?? 0, lengthBefore);
					handleInsertedValues(state, startIndex, args.slice(2));
				}
				return res;
			}
		} else {
			return handleNonMutatingOperation(state, method, args);
		}
	} finally {
		exitOperation(state);
	}
});
/** @line 1815 */
(function (...h) {
	let g = _;
	i(f, g);
	try {
		if (u(g)) {
			if (n.has(g)) return O(f, g, h);
			if (r.has(g)) return I(f, g, h);
			if (g === "splice") {
				let b = h.length > 2 ? h.length - 2 : 0;
				if (b === 0) {
					let C = D(f).length;
					if (h.length === 0 || S(h[0] ?? 0, C) === C || (h.length > 1 && !(h[1] >= 1))) return [];
				}
				U(f);
				let N = f.copy_.length,
					T = f.copy_.splice(...h);
				if (T.length === 0 && b === 0) return T;
				if ((E(f), d(f), b > 0)) {
					let C = S(h[0] ?? 0, N);
					y(f, C, h.slice(2));
				}
				return T;
			}
		} else return M(f, g, h);
	} finally {
		s(f);
	}
});
/** @line 1815 */
(function (...f) {
	n.operationMethod = o;
	try {
		if (!a(o))
			return (function (e, t, r) {
				void 0 !== e.childDraft_ && ev(e);
				let n = e.copy_ || e.base_;
				if ("filter" === t) {
					let t = r[0],
						i = r[1],
						o = [],
						a = n.length;
					for (let r = 0; r < a; r++) t.call(i, n[r], r, n) && o.push(e.draft_[r]);
					return o;
				}
				if (i.has(t)) {
					let i = r[0],
						o = r[1],
						a = n.length,
						s = "find" === t,
						l = s ? 1 : -1,
						c = s ? 0 : a - 1;
					for (let t = c; t >= 0 && t < a; t += l) if (i.call(o, n[t], t, n)) return e.draft_[t];
					return;
				}
				if ("slice" === t) {
					let t = r[0] ?? 0,
						i = r[1] ?? n.length,
						o = c(t, n.length),
						a = c(i, n.length),
						s = [];
					for (let t = o; t < a; t++) s.push(e.draft_[t]);
					return s;
				}
				return n[t](...r);
			})(n, o, f);
		if (t.has(o)) {
			let r = "push" === o || "unshift" === o;
			if (r ? 0 === f.length : 0 === (n.copy_ || n.base_).length)
				return r ? (n.copy_ || n.base_).length : void 0;
			ev(n);
			let i = n.copy_.length,
				a = n.copy_[o](...f);
			return (
				s(n),
				e.has(o) && l(n),
				"push" === o ? _(n, i, f) : "unshift" === o && _(n, 0, f),
				t.has(o) ? a : n.draft_
			);
		}
		if (r.has(o))
			return (n.copy_ || n.base_).length <= 1
				? n.draft_
				: (function (e, t, r = !0) {
						ev(e);
						let n = t();
						return (s(e, r), n);
					})(n, () => (n.copy_[o](...f), l(n), n.draft_), !1);
		if ("splice" === o) {
			let e = f.length > 2 ? f.length - 2 : 0;
			if (0 === e) {
				let e = (n.copy_ || n.base_).length;
				if (0 === f.length || c(f[0] ?? 0, e) === e || (f.length > 1 && !(f[1] >= 1))) return [];
			}
			ev(n);
			let t = n.copy_.length,
				r = n.copy_.splice(...f);
			if (0 === r.length && 0 === e) return r;
			if ((s(n), l(n), e > 0)) {
				let e = c(f[0] ?? 0, t);
				_(n, e, f.slice(2));
			}
			return r;
		}
	} finally {
		n.operationMethod = void 0;
	}
});
/** @line 1858 */
(function handleNonMutatingOperation(state, method, args) {
	if (state.childDraft_ !== void 0) prepareCopy(state);
	const source = latest(state);
	if (method === "filter") {
		const predicate = args[0];
		const thisArg = args[1];
		const result = [];
		const length = source.length;
		for (let i = 0; i < length; i++) {
			if (predicate.call(thisArg, source[i], i, source)) {
				result.push(state.draft_[i]);
			}
		}
		return result;
	}
	if (FIND_METHODS.has(method)) {
		const predicate = args[0];
		const thisArg = args[1];
		const length = source.length;
		const isForward = method === "find";
		const step = isForward ? 1 : -1;
		const start = isForward ? 0 : length - 1;
		for (let i = start; i >= 0 && i < length; i += step) {
			if (predicate.call(thisArg, source[i], i, source)) {
				return state.draft_[i];
			}
		}
		return void 0;
	}
	if (method === "slice") {
		const rawStart = args[0] ?? 0;
		const rawEnd = args[1] ?? source.length;
		const start = normalizeSliceIndex(rawStart, source.length);
		const end = normalizeSliceIndex(rawEnd, source.length);
		const result = [];
		for (let i = start; i < end; i++) {
			result.push(state.draft_[i]);
		}
		return result;
	}
	return source[method](...args);
});
/** @line 1858 */
(function M(f, _, p) {
	f.childDraft_ !== void 0 && U(f);
	let h = D(f);
	if (_ === "filter") {
		let g = p[0],
			b = p[1],
			N = [],
			T = h.length;
		for (let C = 0; C < T; C++) g.call(b, h[C], C, h) && N.push(f.draft_[C]);
		return N;
	}
	if (o.has(_)) {
		let g = p[0],
			b = p[1],
			N = h.length,
			T = _ === "find",
			C = T ? 1 : -1,
			ee = T ? 0 : N - 1;
		for (let j = ee; j >= 0 && j < N; j += C) if (g.call(b, h[j], j, h)) return f.draft_[j];
		return;
	}
	if (_ === "slice") {
		let g = p[0] ?? 0,
			b = p[1] ?? h.length,
			N = S(g, h.length),
			T = S(b, h.length),
			C = [];
		for (let ee = N; ee < T; ee++) C.push(f.draft_[ee]);
		return C;
	}
	return h[_](...p);
});
